(() => {
  'use strict';
  const en = document.documentElement.lang === 'en';
  const field = document.querySelector('#var-name');
  // Only the four public examples from the research chart travel in a URL.
  const preset = new URLSearchParams(location.search).get('preset');
  if (['x','zxq','k9x','qzvax'].includes(preset)) {
    field.value = preset;
    document.querySelector('.language').search = '?preset=' + preset;
  }
  const error = document.querySelector('#token-error');
  const output = document.querySelector('.token-output');
  const labs = [...document.querySelectorAll('[data-encoding]')].map(section => {
    const vocabulary = window.joyRanks[section.dataset.encoding].split(' ');
    const ranks = new Map(vocabulary.map((piece, i) => [piece, i]));
    return {section, ranks};
  });
  // Both encodings separate lowercase runs and 1–3 digit groups in this
  // domain. Repeatedly merge the earliest pair with the lowest BPE rank.
  function splitPiece(input, ranks) {
    const pieces = [...input];
    while (pieces.length > 1) {
      let best = Infinity;
      let at = -1;
      for (let i=0; i<pieces.length-1; i++) {
        const score = ranks.get(pieces[i] + pieces[i+1]);
        if (score !== undefined && score < best) { best = score; at = i; }
      }
      if (at < 0) break;
      pieces.splice(at, 2, pieces[at]+pieces[at+1]);
    }
    return pieces;
  }

  function update() {
    const name = field.value;
    const valid = /^[a-z][a-z0-9]{0,15}$/.test(name);
    error.hidden = valid;
    output.hidden = !valid;
    field.setAttribute('aria-invalid',String(!valid));
    document.querySelectorAll('[data-name]').forEach(b => b.setAttribute('aria-pressed',String(b.dataset.name===name)));
    if (!valid) {
      error.textContent = en ? 'Enter a lowercase name such as x or k9x.' : '请使用小写字母开头的变量名，例如 x 或 k9x。';
      return;
    }
    for (const {section, ranks} of labs) {
      const tokens = name.match(/[a-z]+|[0-9]{1,3}/g).flatMap(s => splitPiece(s, ranks));
      const equation = section.querySelector('.equation');
      equation.replaceChildren();
      for (const tail of [' = 3',' + 2 = ?']) {
        const row = document.createElement('div');
        for (const token of tokens) {
          const span = document.createElement('span');
          span.textContent = token;
          row.append(span);
        }
        const expression = document.createElement('code');
        expression.textContent = tail;
        row.append(expression);
        equation.append(row);
      }
      // tiktoken encodes the template's fixed suffixes (including the
      // newline) as nine tokens with both encodings.
      section.querySelector('.total').textContent = (9 + 2*tokens.length) + ' tokens';
    }
  }
  field.addEventListener('input', update);
  document.querySelectorAll('[data-name]').forEach(button => {
    button.addEventListener('click', () => { field.value = button.dataset.name; update(); });
  });
  update();
})();
