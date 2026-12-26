// Run against the site served at http://127.0.0.1:8765/. See README.md.
const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const {mkdirSync} = require('node:fs');
const {join} = require('node:path');
const {chromium} = require('playwright');

const home = process.env.PORTFOLIO_URL || 'http://127.0.0.1:8765/';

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

async function studies(page, root, en) {
  await page.goto(root);
  assert.deepEqual(await page.locator('.works .work-link').evaluateAll(a=>a.map(x=>x.href)),
      ['reasoning','sampling','gpu'].map(k=>root+'work/'+k+'/'));
  assert.equal(await page.locator('.more-work .work-link').count(),3);
  assert.equal(await page.locator('.findings dd').last().textContent(),'79%');
  assert.match(await page.locator('.paper-record a').first().getAttribute('href'), /doi.org\/10.1109\/APSEC66846.2025.00058$/);
  assert.equal(await page.locator('.skill-panel:visible').first().getAttribute('id'),'skill-reasoning');
  for (const distance of [100,400]) {
    await page.locator('[data-distance="'+distance+'"]').click();
    assert.equal(await page.locator('.track text').textContent(),distance+' m');
    const proportion=parseFloat(await page.locator('.lap').getAttribute('stroke-dasharray'));
    assert(distance===400 ? proportion===100 : proportion>23 && proportion<26);
  }

  await page.goto(root+'work/reasoning/');
  const switches=page.locator('.switches button');
  const names = en ? ['Xia','Qiao','Zhou','Fang'] : ['夏','乔','周','方'];
  for(const extra of [false,true]){
    await page.locator('#add-edge').setChecked(extra);
    for (const [i,pass] of [[0,[0]],[1,[0,1]],[2,[2]]]){
      await switches.nth(i).click();
      const result = extra && i!==2 ? [...pass,3] : pass;
      assert.equal(await page.locator('.qualified').count(),result.length);
      assert.equal(await page.locator('.study-result strong').textContent(),
        (en?'Qualifying collaborators':'符合条件的合作者')+' · '+result.map(i=>names[i]).join(en?', ':'、'));
      assert((await page.locator('.quantifier').textContent()).startsWith(['∀','∃','¬∃'][i]));
    }
  }

  await page.goto(root+'work/sampling/');
  const initial=await page.locator('.diagram').innerHTML();
  assert(await page.isDisabled('#sample-prev'));
  // Verify each next point from the coordinates shown to the visitor.
  const order=await page.evaluate(()=>{
    const point = c => [+c.getAttribute('cx'),+c.getAttribute('cy')];
    const positions = selector => [...document.querySelectorAll(selector)].map(point);
    const steps=[];
    for(let n=3;n<32;n++) {
      const measured=positions('.used');
      const candidates=positions('.unused');
      const x=measured.reduce((sum,p)=>sum+p[0],0)/n;
      const y=measured.reduce((sum,p)=>sum+p[1],0)/n;
      const squared=([px,py])=>(px-x)**2+(py-y)**2;
      const target=point(document.querySelector('.target'));
      if(measured.length!==n || candidates.length!==32-n ||
        squared(target)!==Math.max(...candidates.map(squared))) throw Error('Sampling error at '+n);
      steps.push(target);
      document.querySelector('#sample-next').click();
      if(!positions('.used').some(p=>p[0]===target[0] && p[1]===target[1])) throw Error('Wrong new point');
    }
    return steps;
  });
  assert.equal(new Set(order.map(String)).size,29);
  assert(await page.isDisabled('#sample-next'));
  await page.click('#sample-prev');
  assert.equal(await page.locator('.used').count(),31);
  await page.click('#sample-reset');
  assert.equal(await page.locator('.diagram').innerHTML(),initial);

  await page.goto(root+'work/gpu/');
  const signal=await page.locator('.actual').getAttribute('d');
  for(const [i,count] of [[0,22],[1,1],[0,22]]){
    await switches.nth(i).click();
    assert.equal(await page.locator('.actual').getAttribute('d'),signal);
    assert.equal(await page.locator('.target').count(),count);
    assert((await page.locator('.study-result strong').textContent()).endsWith(count+' / 24'));
  }
  console.log('Profile, sprint distances, logic, sampling and synthetic GPU trace passed.');
}

async function shareImage(browser, root, lang) {
  const page=await browser.newPage({viewport:{width:1200,height:800},reducedMotion:'reduce',deviceScaleFactor:2});
  try {
    await page.goto(root);
    await page.addStyleTag({content:`
      html{scrollbar-gutter:auto}
      .header,.art-controls,.actions,.footer,.highlights,main>:not(.hero),.corner{display:none!important}
      .portfolio .hero{height:630px;padding-block:0;grid-template-columns:46fr 54fr}
      .portfolio .wordmark{width:405px}
      .home .artboard{height:505px}
      .portfolio .bio{margin:28px 0 0;max-width:none}
      .bio p.role{font-size:${lang==='zh'?25:20}px}
      .home .bio p+p{font-size:20px;line-height:1.5;max-width:450px}
    `});
    await page.evaluate(async()=>{
      await document.fonts.ready;
      await new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)));
    });
    assert(await page.locator('#sculpture').isVisible());
    const filename=lang==='zh'?'cover.jpg':'cover-en.jpg';
    await page.screenshot({type:'jpeg',quality:92,clip:{x:0,y:0,width:1200,height:630},
      path:join(__dirname,'../img',filename),scale:'css'});
  } finally {
    await page.close();
  }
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
      await studies(page, root, lang==="en");
      await packets(page, root);
      await replay(page, root, lang==='en');
      if (process.argv.includes('--covers')) await shareImage(browser, root, lang);
      if (process.argv.includes('--pdf')) await printResume(page, root, lang);
    }
    assert.deepStrictEqual(errors, []);
  } finally {
    await browser.close();
  }
}
main().catch(e => { console.error(e); process.exitCode = 1; });
