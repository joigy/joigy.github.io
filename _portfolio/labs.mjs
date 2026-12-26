// Plain HTML keeps the controls readable and the captions localizable.
export function lab(key, t) {
  const choices = (items,label) => `<div class="switches" role="group" aria-label="${label}">
    ${items.map((item,i)=>`<button type="button" aria-pressed="${i===0}">${item}</button>`).join('')}
  </div>`;
  if(key==='tokens') return `<div class="lab-demo token-demo">
    <label for="var-name">${t('变量名','Variable name')}</label>
    <input id="var-name" type="text" value="tokenizer" maxlength="16" autocomplete="off" spellcheck="false" autocapitalize="none" aria-describedby="syntax token-error">
    <p id="syntax">${t('小写字母开头，可含数字，最长 16 位。','Start with a lowercase letter. Use a–z and 0–9, up to 16 characters.')}</p>
    <div class="presets">
      ${['x','zxq','k9x','qzvax','tokenizer'].map(name=>`<button type="button" data-name="${name}">${name}</button>`).join('')}
    </div>
    <p id="token-error" role="alert" hidden></p>
    <div class="token-output" aria-live="polite">
      ${['cl100k_base','o200k_base'].map(name=>`<section data-encoding="${name}">
        <h3>${name}<span class="total"></span></h3><div class="equation"></div>
      </section>`).join('')}
    </div>
    <p class="micro">${t('每块颜色代表一个变量片段。右侧计数含整道题的空格、数字、运算符和换行。','Each colored tile is one piece of the name. Totals include both lines, spaces, digits, operators and the line break.')}</p>
  </div>`;
  if(key==='packets') return `<div class="lab-demo packet-demo">
    <h3>${t('用同一组记录切换视图','Filter a single set of records')}</h3>
    ${choices([t('全部','All'),'UDP','HTTP','ICMP','IPv6'],t('显示协议','Display protocol'))}
    <div class="query">
      <label class="sr-only" for="keyword">${t('搜索样本','Search sample')}</label>
      <input id="keyword" type="search" placeholder="${t('试试 experiment1a','Try experiment1a')}" autocomplete="off">
      <button id="clear" type="button">${t('重置','Reset')}</button>
    </div>
    <div class="readout"><span id="packet-count" role="status"></span><span>${t('模拟样本','Synthetic data')}</span></div>
    <table><caption class="sr-only">${t('记录列表','Packets')}</caption><thead><tr><th>#</th><th>IP</th><th>${t('协议','Protocol')}</th><th>${t('摘要','Summary')}</th></tr></thead><tbody></tbody></table>
    <p class="micro">${t('按原项目的 9 条离线样本整理，省略无关字段。筛选只改变可见记录。','A condensed view of the nine synthetic records from the original project. Filters change only the visible rows.')}</p>
  </div>`;
  return `<div class="lab-demo replay-demo">
    <h3>${t('把数量改为 2，保存后验证总价','Save two notebooks and verify the total')}</h3>
    ${choices([t('正常保存','Saved'),t('保存失败','Save failed'),t('缺少回执','No response')],t('回放情景','Scenario'))}
    <div id="shop"><div><span class="notebook" aria-hidden="true"></span><span>${t('笔记本','Notebook')}<small>¥25 / ${t('本','item')}</small></span></div><span id="quantity"></span><strong id="amount"></strong></div>
    <ol class="steps">${[['Planner','计划','Plan'],['Actor','编辑','Edit'],['Actor','保存','Save'],['Verifier','验证','Verify']].map(([actor,zh,en])=>`<li><span>${actor}</span>${t(zh,en)}</li>`).join('')}</ol>
    <div class="observations" role="status"><strong id="outcome"></strong><p id="evidence"></p></div>
    <div class="replay-actions"><button id="previous" type="button">${t('上一步','Back')}</button><button type="button" id="next" class="next-step"></button></div>
  </div>`;
}
