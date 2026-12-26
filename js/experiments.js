(() => {
  'use strict';
  const t = (zh, en) => document.documentElement.lang === 'en' ? en : zh;
  const $ = selector => document.querySelector(selector);
  function switches(update) {
    const buttons = [...document.querySelectorAll('.switches button')];
    buttons.forEach((button, index) => button.addEventListener('click', () => {
      buttons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
      update(index);
    }));
    update(0);
  }
  if ($('.packet-demo')) {
    // Condensed labels for the synthetic demo.pcap in joigy/lab1a.
    const rows = [
      ['IPv4','HTTP','GET /experiment1a','TCP'],
      ['IPv4','HTTP','200 OK','TCP'],
      ['IPv4','DNS',t('域名查询','DNS query'),'UDP'],
      ['IPv4','ICMP',t('回显请求','Echo request'),'ICMP'],
      ['IPv6','ICMPv6',t('回显请求','Echo request'),'ICMPv6'],
      ['IPv6','UDP','IPv6 UDP','UDP'],
      ['IPv4','TLS',t('加密记录','TLS record'),'TCP'],
      ['IPv4','TCP',t('后续数据','Stream tail'),'TCP'],
      ['IPv4','HTTP','GET /experiment1a','TCP']
    ];
    const body = $('tbody');
    const input = $('#keyword');
    let filter = 0;
    function show() {
      const protocol = ['', 'UDP', 'HTTP', 'ICMP', 'IPv6'][filter];
      const query = input.value.trim().toLowerCase();
      body.replaceChildren();
      rows.forEach(([ip, name, summary, transport], i) => {
        if (protocol && ![ip,name,transport].includes(protocol)) return;
        if (![ip, name, summary, transport].join(' ').toLowerCase().includes(query)) return;
        const row = body.insertRow();
        for (const value of [i+1, ip, name, summary]) row.insertCell().textContent = value;
      });
      const n = body.rows.length;
      $('#packet-count').textContent = t('显示 '+n+' 条 · 共 9 条', 'Showing '+n+' of 9');
      if (!n) {
        const empty = body.insertRow().insertCell();
        empty.colSpan = 4;
        empty.textContent = t('没有匹配记录，试试清空条件。','No matches. Try clearing the filters.');
      }
    }
    switches(i => { filter = i; show(); });
    input.addEventListener('input',show);
    $('#clear').addEventListener('click', () => { input.value = ''; $('.switches button').click(); });
  }
  if ($('.replay-demo')) {
    const steps = [...document.querySelectorAll('.steps li')];
    const outcomes = [t('通过','Pass'),t('失败','Fail'),t('证据不足','Inconclusive')];
    const results = [
      t('保存后数量为 2，总价为 50 元，符合两个检查点。','The saved cart shows two items and ¥50. Both checkpoints match.'),
      t('保存后只剩 1 本、25 元，页面给出了与预期相反的证据。','The saved cart shows one item and ¥25, contradicting the expected state.'),
      t('未获取保存后的购物车，无法确定操作是否生效。','There is no post-save observation to verify the change.')
    ];
    let step = 0, mode = 0;
    function update() {
      const saved = step >= 2;
      const missing = mode === 2 && saved;
      const units = step === 0 || (saved && mode === 1) ? 1 : 2;
      $('#quantity').textContent = missing ? '× —' : '× ' + units;
      $('#amount').textContent = missing ? '—' : '¥' + (units * 25).toFixed(2);
      steps.forEach((s,i) => {
        s.classList.toggle('done',i<=step);
        if (i===step) s.setAttribute('aria-current','step');
        else s.removeAttribute('aria-current');
      });
      $('#outcome').textContent = [t('初始状态','Initial state'),t('尚未保存','Unsaved edit'),t('观察结果','Observation'),outcomes[mode]][step];
      $('#evidence').textContent = [
        t('初始数量为 1，总价 25 元。目标是保存后显示 2 本、50 元。','Start with one item at ¥25. Expect two items at ¥50 after saving.'),
        t('输入框和金额已更新，但还没有提交。','Both the field and the total have changed. The edit has not been submitted.'),
        [t('新页面显示 2 本，总价 50 元。','The page now shows two items at ¥50.'),t('数量回到 1，总价回到 25 元。','The cart reverted to one item at ¥25.'),t('保存请求已发出，未收到新页面。','The save request was sent, but no new page arrived.')][mode],
        results[mode]
      ][step];
      $('#previous').disabled = !step;
      $('#next').textContent = [t('编辑数量','Edit quantity'),t('保存修改','Save changes'),t('验证结果','Verify result'),t('重新回放','Restart')][step];
    }
    switches(i => { mode=i; step=0; update(); });
    $('#next').addEventListener('click',()=>{step=(step+1)%4;update();});
    $('#previous').addEventListener('click',()=>{step=Math.max(0,step-1);update();});
  }
})();
