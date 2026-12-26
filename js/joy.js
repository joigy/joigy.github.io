(() => {
  'use strict';
  const lab = document.getElementById('lab');
  const title = document.getElementById('lab-title');
  const type = document.getElementById('lab-type');
  const demo = document.getElementById('experiment');

  function switches(onChange) {
    const buttons = [...demo.querySelectorAll('.switches button')];
    buttons.forEach((button, index) => button.addEventListener('click', () => {
      buttons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
      onChange(index);
    }));
    onChange(buttons.findIndex(b => b.getAttribute('aria-pressed') === 'true'));
  }

  function tokens() {
    // tiktoken 0.14.0, cl100k_base, text: name + " = 3\n" + name + " + 2 = ?"
    // The other nine tokens are identical across these four inputs.
    const variants = [
      [['x', 87]],
      [['zx', 67800], ['q', 80]],
      [['k', 74], ['9', 24], ['x', 87]],
      [['q', 80], ['z', 89], ['v', 85], ['ax', 710]]
    ];
    const equation = demo.querySelector('.equation');
    const counts = demo.querySelector('#counts');
    switches(index => {
      const name = variants[index];
      equation.replaceChildren();
      for (const expression of [' = 3', ' + 2 = ?']) {
        const row = document.createElement('div');
        name.forEach(([str, id]) => {
          const tile = document.createElement('span');
          tile.textContent = str;
          tile.title = 'Token ID ' + id;
          row.append(tile);
        });
        row.append(expression);
        equation.append(row);
      }
      counts.textContent = '变量名 ' + name.length + ' 个 · 全题 ' + (9 + name.length * 2) + ' 个 token';
    });
  }

  function packets() {
    const rows = [
      ['TCP', '发起连接', 74], ['TCP', '确认连接', 74],
      ['TCP', '连接建立', 66], ['UDP', '域名查询', 78],
      ['UDP', '查询响应', 110], ['ICMP', '回显请求', 98],
      ['ICMP', '回显应答', 98]
    ];
    const tbody = demo.querySelector('tbody');
    const count = demo.querySelector('#packet-count');
    switches(index => {
      const protocol = ['', 'TCP', 'UDP', 'ICMP'][index];
      tbody.replaceChildren();
      rows.forEach(([kind, label, size], i) => {
        if (protocol && protocol !== kind) return;
        const row = tbody.insertRow();
        for (const text of ['0' + (i + 1), kind, label, size + ' B']) row.insertCell().textContent = text;
      });
      count.textContent = '显示 ' + tbody.rows.length + ' 条 · 原始记录 ' + rows.length + ' 条';
    });
  }

  function replay() {
    const steps = [...demo.querySelectorAll('.steps span')];
    const button = demo.querySelector('#next');
    const amount = demo.querySelector('#amount');
    const qty = demo.querySelector('#quantity');
    const note = demo.querySelector('#evidence');
    const results = [
      '通过。保存后数量为 2，总价为 50 元，两个条件都满足。',
      '失败。保存后数量回到 1，总价仍是 25 元。',
      '证据不足。没有拿到保存后的页面，暂时不能判断结果。'
    ];
    let step, mode;
    function update() {
      const committed = step > 1;
      const missing = mode === 2 && committed;
      const units = step === 0 || (committed && mode === 1) ? 1 : 2;
      qty.textContent = missing ? '× —' : '× ' + units;
      amount.textContent = missing ? '—' : '¥' + (units * 25).toFixed(2);
      steps.forEach((s, i) => s.classList.toggle('done', i <= step));
      const messages = [
        '初始数量为 1，总价是 25 元。',
        '已把数量改为 2，目前看到的只是编辑中的金额。',
        ['已保存，页面重新显示了购物车。','保存未生效，页面重新显示了原来的购物车。','发出了保存请求，未收到新页面。'][mode],
        results[mode]
      ];
      note.textContent = messages[step];
      button.textContent = ['编辑数量', '保存修改', '验证结果', '重新回放'][step];
    }
    switches(i => { mode = i; step = 0; update(); });
    button.addEventListener('click', () => { step = (step + 1) % 4; update(); });
  }

  const experiments = {tokens, packets, replay};
  const gallery = [...document.querySelectorAll('[data-open]')];
  let opener;
  function showWork(trigger) {
    const key = trigger.dataset.open;
    title.textContent = trigger.querySelector('h3').textContent;
    type.textContent = trigger.querySelector('.mono').textContent;
    demo.replaceChildren(document.getElementById(key).content.cloneNode(true));
    experiments[key]();
    opener = trigger;
    lab.showModal();
    lab.scrollTop = 0;
    document.documentElement.classList.add('with-dialog');
  }
  function followLink() {
    const target = gallery.find(link => link.hash === location.hash);
    if (target) {
      if (!lab.open) target.scrollIntoView({block:'center', behavior:'instant'});
      showWork(target);
    } else if (lab.open) {
      lab.close();
    }
  }
  for (const trigger of gallery) {
    trigger.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button) return;
      event.preventDefault();
      history.pushState({fromGallery:true}, '', trigger.hash);
      showWork(trigger);
    });
  }
  window.addEventListener('hashchange', followLink);
  followLink();
  lab.querySelector('.close').addEventListener('click', () => lab.close());
  lab.addEventListener('click', event => {
    if (event.target !== lab) return;
    const {left, right, top, bottom} = lab.getBoundingClientRect();
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) lab.close();
  });
  lab.addEventListener('close', () => {
    document.documentElement.classList.remove('with-dialog');
    if (opener?.hash === location.hash) {
      if (history.state?.fromGallery) history.back();
      else history.replaceState(null, '', '#work');
    }
    opener?.focus({preventScroll:true});
  });
})();
