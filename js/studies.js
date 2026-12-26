(() => {
  'use strict';
  const en = document.documentElement.lang === 'en';
  const t = (zh, english) => en ? english : zh;
  const study = document.querySelector('.study');
  const svg = study.querySelector('.diagram');
  const controls = [...study.querySelectorAll('.switches button')];
  const status = (headline, caption) => {
    study.querySelector('.study-result strong').textContent = headline;
    study.querySelector('.study-result p').textContent = caption;
  };
  function plot(tag,attrs,value) {
    const node = document.createElementNS('http://www.w3.org/2000/svg',tag);
    for(const [key,attr] of Object.entries(attrs)) node.setAttribute(key,attr);
    if(value!==undefined) node.textContent = value;
    svg.append(node);
    return node;
  }
  const text = (x,y,label,cls='') => plot('text',{x,y,class:cls,'text-anchor':'middle'},label);
  const path = (d,cls) => plot('path',{d,class:cls,fill:'none'});
  const dot = (cx,cy,r,cls) => plot('circle',{cx,cy,r,class:cls});
  function choose(draw) {
    controls.forEach((b,i) => b.addEventListener('click',()=>{
      controls.forEach(other=>other.setAttribute('aria-pressed',String(other===b)));
      draw(i);
    }));
    draw(0);
  }

  if (study.classList.contains('reasoning-demo')) {
    const edge = study.querySelector('#add-edge');
    const names = en ? ['Xia','Qiao','Zhou','Fang'] : ['夏','乔','周','方'];
    const scores = [[1,1],[1,0],[0,0],[1,1]];
    const rules = [pair=>pair.every(Boolean), pair=>pair.some(Boolean), pair=>!pair.some(Boolean)];
    const quantifiers = ['∀t ∈ {A,B} Pass(x,t)', '∃t ∈ {A,B} Pass(x,t)', '¬∃t ∈ {A,B} Pass(x,t)'];
    let rule = 0;
    function draw() {
      const candidates = edge.checked ? 4 : 3;
      const list = names.slice(0,candidates);
      const qualified = list.filter((_,i)=>rules[rule](scores[i]));
      study.querySelector('.quantifier').textContent = quantifiers[rule];
      const join = en ? ', ' : '、';
      svg.replaceChildren();
      text(209,17,t('候选人','Person'),'caption');
      for(const [i,label] of ['A','B'].entries()) text(310+i*84,17,label,'caption');
      names.forEach((name,i)=>{
        const y = 47+i*46;
        const connected = i<candidates;
        const selected = qualified.includes(name);
        if (connected) path(`M41 116C100 116 105 ${y} 173 ${y}`,selected?'chosen':'edge');
        plot('rect',{x:173,y:y-18,width:72,height:36,rx:18,class:selected?'qualified':connected?'person':'unlinked'});
        text(209,y+6,name,selected?'inverse':connected?'':'faded');
        scores[i].forEach((pass,j)=>{
          const x=310+84*j;
          dot(x,y,15,pass?'pass':'miss');
          path(pass?`M${x-7} ${y}l5 5 10-11`:`M${x-5} ${y-5}l10 10m0-10-10 10`,pass?'yes':'no');
        });
      });
      dot(41,116,30,'source');
      text(41,122,t('林','Lin'),'inverse');
      status(t('符合条件的合作者','Qualifying collaborators')+' · '+qualified.join(join),
        t('先沿合作关系找到'+list.join(join)+'，再检查每个人的 A、B 两项记录。','Follow the links to '+list.join(join)+', then check their results for A and B.'));
      svg.setAttribute('aria-label', t('夏和方通过两项，乔只通过 A，周两项都未通过。','Xia and Fang passed both tests, Qiao passed A only and Zhou passed neither.'));
    }
    edge.addEventListener('change',draw);
    choose(i=>{rule=i;draw();});
  }

  if (study.classList.contains('sampling-demo')) {
    // Synthetic coordinates in a square metric. The visible plot has equal scales on both axes.
    const points = [[159,114],[228,85],[252,161],[44,30],[26,179],[48,102],[101,211],[113,89],
      [182,63],[317,61],[369,82],[99,149],[282,79],[197,175],[145,202],[312,138],
      [379,189],[397,43],[288,197],[70,70],[340,211],[256,31],[83,114],[383,137],
      [156,23],[278,131],[314,24],[220,138],[193,213],[224,27],[68,170],[412,112]];
    const initial = 3;
    const picked = points.slice(0,initial);
    const reset = study.querySelector('#sample-reset');
    const prev = study.querySelector('#sample-prev');
    const next = study.querySelector('#sample-next');
    let candidate;
    function draw() {
      const n = picked.length;
      const cx = picked.reduce((sum,p)=>sum+p[0],0)/n;
      const cy = picked.reduce((sum,p)=>sum+p[1],0)/n;
      const distance = p => Math.hypot(p[0]-cx,p[1]-cy);
      const left = points.filter(p=>!picked.includes(p));
      candidate = left.reduce((a,b)=>!a || distance(b)>distance(a) ? b : a, null);
      svg.replaceChildren();
      for(let row=1;row<=5;row++) path(`M8 ${row*40}h424`,'grid');
      for(let col=1;col<=10;col++) path(`M${col*40} 8v226`,'grid');
      for(const p of left) dot(...p,4.5,'unused');
      for(const p of picked) dot(...p,6,'used');
      if(candidate) {
        path(`M${cx} ${cy}L${candidate[0]} ${candidate[1]}`,'distance');
        dot(...candidate,11,'target');
      }
      path(`M${cx-9} ${cy}h18M${cx} ${cy-9}v18`,'centroid');
      status(t('已选配置','Selected')+` · ${n} / ${points.length}`,candidate ?
        t('橙圈标记当前最远的候选点。添加后，蓝色十字会移到新的采样中心。','The orange ring marks the farthest candidate. Add it to recalculate the center, shown by the blue cross.') :
        t('全部示例点已选完，可以重置后再试。','Every point is selected. Reset to try again.'));
      prev.disabled = reset.disabled = n===initial;
      next.disabled = !candidate;
    }
    next.addEventListener('click',()=>{if(candidate) picked.push(candidate);draw();});
    prev.addEventListener('click',()=>{if(picked.length>initial) picked.pop();draw();});
    reset.addEventListener('click',()=>{picked.length=initial;draw();});
    draw();
  }

  if (study.classList.contains('gpu-demo')) {
    const signal = [31,30,36,33,28,34,32,35,29,31,30,34,66,70,69,73,72,68,71,95,67,70,71,69];
    const x = i => 46+i*16, y = value => 201-value*1.65;
    function draw(byWorkload) {
      svg.replaceChildren();
      text(128,18,t('低负载','Low load'),'caption');
      text(322,18,t('高负载','High load'),'caption');
      path('M230 31V203','divider');
      for (const v of [0,25,50,75,100]) {
        path(`M38 ${y(v)}H424`,'grid');
        text(16,y(v)+5,v,'axis');
      }
      const ref = i => byWorkload ? (i<12?32:70) : 51;
      path(`M38 ${y(ref(0))}H230V${y(ref(12))}H424`,'reference-line');
      path(signal.map((v,i)=>(i?'L':'M')+x(i)+' '+y(v)).join(''),'actual');
      let count=0;
      signal.forEach((v,i)=>{
        dot(x(i),y(v),3,'used');
        if(Math.abs(v-ref(i))>15) {
          dot(x(i),y(v),6.4,'target');
          count++;
        }
      });
      status(t('偏差超限','Flagged samples')+` · ${count} / ${signal.length}`,byWorkload ?
        t('按负载分别参考 32 和 70，只有高负载时的一个尖峰超限。','With references of 32 and 70, only the high-load spike exceeds the threshold.') :
        t('用 51 作为统一参考值，两段本来平稳的曲线也频繁超限。','With a single reference of 51, even stable stretches repeatedly cross the threshold.'));
    }
    choose(draw);
  }
})();
