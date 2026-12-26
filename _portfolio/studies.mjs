// Interface copy is part of the static HTML in both languages.
export function study(key, t) {
  const choices = (items,label) => `<div class="switches" role="group" aria-label="${label}">
    ${items.map((item,i)=>`<button type="button" aria-pressed="${i===0}">${item}</button>`).join('')}
  </div>`;
  const caption = (index,text) => `<div class="example-id mono"><span>${t('交互示例','Illustration')} / 0${index}</span>${text}</div>`;
  const chart = (box,title) => `<svg class="diagram" viewBox="${box}" role="img" aria-label="${title}"></svg>`;
  if (key==='reasoning') return `<div class="lab-demo study reasoning-demo">
    ${caption(1,t('虚构数据','Fictional data'))}
    <h3>${t('林的合作者中，谁符合条件？','Which of Lin’s collaborators qualify?')}</h3>
    ${choices([t('全部通过','All pass'),t('至少一项','Any pass'),t('全部未过','None pass')],t('通过条件','Pass condition'))}
    <div class="predicate"><code>worksWith(x, Lin) ∧ </code><code class="quantifier"></code></div>
    ${chart('0 0 440 213',t('从林出发，沿实线找到合作者，右侧列出两项测试的结果。','Solid lines show Lin’s collaborators. The last two columns show their test results.'))}
    <div class="logic-toggle"><input type="checkbox" id="add-edge"><label for="add-edge">${t('在林和方之间加一条合作关系','Connect Lin and Fang')}</label></div>
    <div class="study-result" role="status"><strong></strong><p></p></div>
    <p class="micro">${t('切换量词或添加一条边，观察答案如何变化。示例在浏览器里按规则计算，不调用大模型。','Change a quantifier or add an edge. This example evaluates rules locally without calling a language model.')}</p>
  </div>`;
  if (key==='sampling') return `<div class="lab-demo study sampling-demo">
    ${caption(2,t('二维示意','2D illustration'))}
    <h3>${t('下一个点选在哪里？','Which point should we sample next?')}</h3>
    ${chart('0 0 440 242',t('候选点、已选点、采样中心和下一点的示意图','Candidate points, measured points, sample center and next choice'))}
    <div class="legend">
      <span class="measured">${t('已选','Selected')}</span>
      <span class="centre">${t('中心','Center')}</span>
      <span class="next">${t('下一点','Next')}</span>
    </div>
    <div class="study-result" role="status"><strong></strong><p></p></div>
    <div class="sample-actions">
      <button class="inline" id="sample-reset" type="button">${t('重置','Reset')}</button>
      <button id="sample-prev" type="button">${t('上一步','Back')}</button>
      <button id="sample-next" type="button" class="next-step">${t('加入下一点','Add next point')}</button>
    </div>
    <p class="micro">${t('用 32 个二维示例点演示按中心距离选点。这里的坐标和距离只用于解释采样思路，论文在真实软件配置上评测。','This 32-point illustration uses two-dimensional distances to explain the sampling idea. The paper evaluates real software configurations.')}</p>
  </div>`;
  if (key==='gpu') return `<div class="lab-demo study gpu-demo">
    ${caption(3,t('合成时序','Synthetic trace'))}
    <h3>${t('为同一条曲线切换参考线','One signal, two references')}</h3>
    ${choices([t('统一参考值','One reference'),t('按工况区分','By workload')],t('参考值的选取','Reference method'))}
    ${chart('0 0 440 216',t('合成时序和参考线。圆圈标记偏差过大的采样点。','Synthetic signal and reference. Circles mark points with a large deviation.'))}
    <div class="legend">
      <span class="measured">${t('观测值','Signal')}</span>
      <span class="reference">${t('参考值','Reference')}</span>
      <span class="next">${t('偏差超限','Flagged')}</span>
    </div>
    <div class="study-result" role="status"><strong></strong><p></p></div>
    <p class="micro">${t('用预设参考值演示绝对偏差大于 15 时的标记规则。所有数据均为合成值，未使用企业数据或模型实测结果。','This illustration flags absolute errors above 15 against preset references. It uses synthetic values only, with no company data or measured model results.')}</p>
  </div>`;
  throw Error('No illustration for '+key);
}
