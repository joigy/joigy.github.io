// Original vector covers. These are illustrations, independent of the example datasets.
const paper = '#f6f5f0', ink = '#171715', red = '#ff5121';
const range = (n, fn) => Array.from({length:n}, (_,i)=>fn(i)).join('');
const circle = (x,y,r,fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const cross = (x,y,r) => `M${x-r} ${y}h${r*2}M${x} ${y-r}v${r*2}`;
const canvas = (background,art) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 484" width="600" height="484">
  <path fill="${background}" d="M0 0h600v484H0z"/>
  ${art}
</svg>`;

function graph() {
  const blue = '#264ace';
  const nodes = [[58,400],[161,173],[240,306],[353,117],[436,267],[542,82],[358,448]];
  return canvas(blue,`<defs>
    <pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse">
      <circle cx="1" cy="1" r="1.2" fill="#b2bde8" opacity=".6"/>
    </pattern>
  </defs>
  <path fill="url(#dots)" d="M0 0h600v484H0z"/>
  <g fill="none" stroke="#91aafa" stroke-width="2" stroke-dasharray="4 6">
    <path d="M-10 73 161 173 118 -20M161 173 353 117 456 -30M240 306 58 400 358 448 436 267 625 349M240 306 225 520M436 267 630 33M542 82 630 130M-20 237 161 173"/>
  </g>
  <g fill="none" stroke="${paper}" stroke-width="7" stroke-linecap="round">
    <path d="M-20 453 58 400 161 173 240 306 353 117 436 267 542 82 604 -38"/>
    <path d="M240 306 358 448 406 514M240 306 436 267 640 208"/>
  </g>
  <g fill="none" stroke="${paper}" stroke-width="1.25">
    <circle cx="240" cy="306" r="75"/><circle cx="240" cy="306" r="86"/>
    <circle cx="436" cy="267" r="50"/><circle cx="353" cy="117" r="53"/>
  </g>
  ${nodes.map(([x,y],i)=>circle(x,y,[21,34,62,40,37,26,22][i], i===2?red:paper)+circle(x,y,[9,15,22,19,14,13,9][i],i===2?paper:blue)).join('\n  ')}
  <path d="M41 40h58m-58 9h36m-36 9h20" stroke="${paper}" stroke-width="4"/>`);
}

function halftone() {
  const marks = [[88,84],[285,348],[449,142],[134,311],[519,303]];
  // A modulated dot screen saved as one path per radius.
  const layers = Array.from({length:15},()=>[]);
  for(let y=-130;y<620;y+=18) for(let x=-110;x<=715;x+=18) {
    const phase = .035*Math.hypot(x-180,y-100)+.016*y+.009*x+1.6*Math.sin(x*.015+y*.011);
    const level = Math.round(7+7*Math.cos(phase));
    layers[level].push(`M${x} ${y}h0`);
  }
  return canvas('#e7e4d9',`<g stroke="${ink}" stroke-linecap="round" transform="rotate(-17 300 242)">
    ${layers.map((values,i)=>`<path d="${values.join('')}" stroke-width="${(1.25+1.12*i).toFixed(2)}"/>`).join('\n    ')}
  </g>
  <g stroke="#f34616" fill="none" stroke-width="2">
    <path d="M88 84 134 311 285 348 519 303 449 142 88 84 285 348 449 142" stroke-width="2.5"/>
    <path d="M449 0v484M0 142h600" stroke-dasharray="5 5"/>
    <circle cx="449" cy="142" r="52"/>
  </g>
  ${marks.map(([x,y])=>circle(x,y,23,'#f94615')+`<path d="${cross(x,y,11)}" stroke="${paper}" stroke-width="3"/>`).join('\n  ')}`);
}

function signals() {
  // Overlapping traces, with one emphasized sample and the rest receding behind it.
  const offset = (x,i) => {
    const p = (x-285-i*2)/62;
    return 130*Math.exp(-p*p*.56)*(1+.26*Math.cos(i*.33+p*4))+
      63*Math.exp(-((p+1.9)**2)*1.6)+21*Math.sin(.024*x-.25*i)+8*Math.cos(.06*x+i*.38);
  };
  return canvas('#171917',`<defs>
    <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
      <path d="M30 0H0v30" stroke="#373932" stroke-width="1" fill="none"/>
    </pattern>
  </defs>
  <path fill="url(#grid)" d="M0 0h600v484H0z"/>
  <g fill="#171917" stroke-linejoin="round">
    ${range(30,i=>{
      const x0=62-i*4, y0=168+i*10;
      const path=range(76,j=>{const x=x0+8*j;return (j?'L':'M')+x+' '+Math.round(y0-offset(8*j,i));});
      return `<path d="${path}v90H${x0}" stroke="${i>=11&&i<=15?red:paper}" stroke-width="${i>=11&&i<=15?4:1.9}"/>\n    `;
    })}
  </g>
  <path d="M495 0v484" stroke="${red}" stroke-dasharray="6 6" stroke-width="2"/>
  ${circle(495,285-offset(485,12),10,red)}
  <path d="${cross(47,48,10)}${cross(554,48,10)}" stroke="${paper}" stroke-width="1.5"/>`);
}

export function createPrints(save) {
  for(const [name,graphic] of Object.entries({reasoning:graph, sampling:halftone, gpu:signals})) {
    save('img/'+name+'.svg',graphic());
  }
}
