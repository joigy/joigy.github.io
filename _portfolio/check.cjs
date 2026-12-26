// Run against the site served at http://127.0.0.1:8765/. See README.md.
const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const {mkdirSync} = require('node:fs');
const {join} = require('node:path');
const {chromium} = require('playwright');

const home = 'http://127.0.0.1:8765/';

async function tokens(page) {
  const reference = JSON.parse(execFileSync('python3', [join(__dirname, 'reference.py')]));
  const names = Object.keys(reference.cl100k_base);
  await page.goto(home+'work/tokens/');
  const observed = await page.evaluate(names => {
    const field = document.querySelector('#var-name');
    const labs = document.querySelectorAll('[data-encoding]');
    const results = {cl100k_base:{}, o200k_base:{}};
    for (const name of names) {
      field.value = name;
      field.dispatchEvent(new Event('input'));
      for (const lab of labs) {
        const rows = [...lab.querySelectorAll('.equation > div')];
        const pieces = rows.map(row => [...row.querySelectorAll('span')].map(el => el.textContent));
        if (rows.length !== 2 || rows[0].textContent !== name+' = 3' ||
            rows[1].textContent !== name+' + 2 = ?' || pieces[0].join('|') !== pieces[1].join('|')) {
          throw Error('Assignment and use should match for ' + name);
        }
        const count = parseInt(lab.querySelector('.total').textContent, 10);
        results[lab.dataset.encoding][name] = [pieces[0], count];
      }
    }
    return results;
  }, names);
  assert.deepStrictEqual(observed, reference);
  for (const bad of ['', '9abc', 'LaB', 'x_y', '符号']) {
    await page.fill('#var-name', bad);
    assert(await page.isVisible('#token-error'));
    assert(await page.isHidden('.token-output'));
  }
  await page.click('[data-name="x"]');
  assert(await page.isVisible('.token-output'));
  console.log(names.length, 'names x 2 encodings agree with tiktoken. Invalid input handled.');
}

async function packets(page, root) {
  await page.goto(root+'work/packets/');
  const switches = page.locator('.switches button');
  const rows = page.locator('tbody tr');
  for (const [index,count] of [[1,2],[2,3],[0,9],[3,1],[4,2],[0,9]]) {
    await switches.nth(index).click();
    assert.equal(await rows.count(),count);
  }
  await page.fill('#keyword','experiment1a');
  assert.deepStrictEqual(await page.locator('tbody td:first-child').allTextContents(),['1','9']);
  await page.fill('#keyword','');
  assert.equal(await rows.count(),9);
  await switches.nth(1).click();
  await page.fill('#keyword','experiment1a');
  assert.equal(await page.locator('tbody [colspan]').count(),1);
  await page.click('#clear');
  assert.equal(await rows.count(),9);
  assert.equal(await page.inputValue('#keyword'),'');
  console.log('Packet filter transitions, search and reset passed.');
}

async function replay(page, root, english) {
  await page.goto(root+'work/replay/');
  const outcomes = english ? ['Pass','Fail','Inconclusive'] : ['通过','失败','证据不足'];
  for (const [i,result] of outcomes.entries()) {
    await page.locator('.switches button').nth(i).click();
    assert(await page.isDisabled('#previous'));
    await page.click('#next');
    assert.equal(await page.textContent('#amount'),'¥50.00');
    await page.click('#next');
    assert.equal(await page.textContent('#amount'),['¥50.00','¥25.00','—'][i]);
    await page.click('#previous');
    assert.equal(await page.textContent('#quantity'),'× 2');
    await page.click('#next');
    await page.click('#next');
    assert.equal(await page.textContent('#outcome'),result);
    await page.click('#next');
    assert.equal(await page.textContent('#quantity'),'× 1');
  }
  console.log('Three replay outcomes, back and restart passed.');
}

async function printResume(page, root, lang) {
  await page.goto(root+'resume/');
  await page.evaluate(() => document.fonts.ready);
  const folder = join(__dirname, '../output/pdf');
  mkdirSync(folder,{recursive:true});
  await page.pdf({
    path:join(folder,'joy-pan-'+lang+'.pdf'), format:'A4', printBackground:true,
    preferCSSPageSize:true, displayHeaderFooter:false, tagged:true
  });
}

async function main() {
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH || undefined});
  try {
    const page = await browser.newPage({reducedMotion:'reduce',viewport:{width:1440,height:960}});
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('response', r => { if (r.status()>=400) errors.push(r.url()); });
    await tokens(page);
    for (const lang of ['zh','en']) {
      const root = lang==='zh' ? home : home+'en/';
      await packets(page, root);
      await replay(page, root, lang==='en');
      if (process.argv.includes('--pdf')) await printResume(page, root, lang);
    }
    assert.deepStrictEqual(errors, []);
  } finally {
    await browser.close();
  }
}
main().catch(e => { console.error(e); process.exitCode = 1; });
