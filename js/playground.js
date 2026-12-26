(() => {
  'use strict';
  const field = document.querySelector('#seed');
  const plot = document.querySelector('#wave');
  const en = document.documentElement.lang === 'en';
  const ns = 'http://www.w3.org/2000/svg';
  function element(tag, props, parent) {
    const node = document.createElementNS(ns,tag);
    for (const [key,value] of Object.entries(props)) node.setAttribute(key,value);
    parent.append(node);
    return node;
  }
  // A stable, text-seeded set of phase offsets. The exported SVG contains
  // only paths and text nodes, so the on-screen artwork is the print.
  function draw() {
    const word = field.value.trim() || 'JOY PAN';
    let seed = 237;
    for (const ch of word) seed = (Math.imul(seed,31) + ch.codePointAt(0)) >>> 0;
    const random = () => ((seed = (Math.imul(seed,1664525)+1013904223) >>> 0) / 4294967296);
    const phase = random()*6.28, warp = random()*2.7+2, tilt = random()-.5;
    const frequency = 4.8+random()*3, offset = random()*6.28;
    const fragment = document.createDocumentFragment();
    const svg = element('svg',{viewBox:'0 0 800 530',width:800,height:530,role:'img','aria-label':(en?'A line print for ':'线条图案 · ')+word},fragment);
    element('rect',{width:800,height:530,fill:'#161715'},svg);
    const lines = element('g',{'stroke-width':2,fill:'none','stroke-linecap':'round'},svg);
    const {sin,cos,PI} = Math;
    for (let row=0;row<=60;row++) {
      const v=(row-30)/30;
      let d='';
      for(let col=0;col<=180;col++) {
        const u=col/180, curve=sin(PI*u);
        const x=38+724*u+(48*tilt*v+35*cos(offset+v*warp+u*4))*curve;
        const y=246 + 132*v + curve*(86*sin(frequency*u+v*warp+phase)+40*cos(u*11-v*2+offset)-16*v);
        d+=(col?'L':'M')+x.toFixed(1)+' '+y.toFixed(1);
      }
      element('path',{d,stroke:row>=25&&row<=36?'#ff5726':'#f5f4ec',opacity:(.78+.22*cos(v*2)).toFixed(2)},lines);
    }
    const label = element('g',{fill:'#f6f5f0','font-family':'Arial,sans-serif','font-size':21,'font-weight':600},svg);
    element('text',{x:38,y:497},label).textContent=word;
    element('text',{x:762,y:497,'text-anchor':'end',fill:'#ff5929','font-size':19},label).textContent='JOIGY';
    const caption = label.firstElementChild;
    if([...word].length>23){caption.setAttribute('textLength',560);caption.setAttribute('lengthAdjust','spacingAndGlyphs');}
    plot.replaceChildren(fragment);
  }
  field.addEventListener('input',draw);
  draw();
  document.querySelector('#save-plot').addEventListener('click', () => {
    const data = new XMLSerializer().serializeToString(plot.firstElementChild);
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([data],{type:'image/svg+xml;charset=utf-8'}));
    link.download = 'joy-pan-line-study.svg';
    link.click();
    setTimeout(()=>URL.revokeObjectURL(link.href),30000);
  });
})();
