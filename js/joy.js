(() => {
  'use strict';
  const en = document.documentElement.lang === 'en';
  const root = en ? '/en/' : '/';
  const header = document.querySelector('header.header');
  const menu = header.querySelector('.menu');
  const nav = header.querySelector('nav');
  header.classList.add('collapsible');
  function setMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    header.classList.toggle('expanded', open);
  }
  menu.addEventListener('click', () => setMenu(!header.classList.contains('expanded')));
  nav.addEventListener('click', () => setMenu(false));
  document.addEventListener('click', e => {
    if (!header.contains(e.target)) setMenu(false);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && header.classList.contains('expanded')) {
      setMenu(false);
      menu.focus();
    }
  });
  document.addEventListener('focusin', e => {
    if (!header.contains(e.target)) setMenu(false);
  });
  matchMedia('(max-width: 1050px)').addEventListener('change', () => setMenu(false));
  // Keep shared links from the earlier, modal-based portfolio useful.
  const lang = header.querySelector('.language');
  function syncLocation() {
    const old = /^#work\/(tokens|packets|replay|reasoning|sampling|gpu)\/?$/.exec(location.hash);
    if (old && document.body.classList.contains('home')) {
      location.replace(root + 'work/' + old[1] + '/');
      return;
    }
    if (location.hash === '#explore') location.replace('#work');
    if (location.hash === '#notes') location.replace('#writing');
    lang.hash = location.hash;
  }
  window.addEventListener('hashchange', syncLocation);
  syncLocation();
  document.querySelector('.print-cv')?.addEventListener('click', () => window.print());
  const track = document.querySelector('.track');
  if (track) {
    const distances = [...track.querySelectorAll('[data-distance]')];
    const line = track.querySelector('.lap');
    distances.forEach(button => button.addEventListener('click', () => {
      const distance = button.dataset.distance;
      distances.forEach(b => b.setAttribute('aria-pressed',String(b===button)));
      track.querySelector('text').textContent = distance+' m';
      // On the schematic oval the 100 m event follows just the straight.
      const length = distance==='100' ? 200 / line.getTotalLength() * 100 : 100;
      line.setAttribute('stroke-dasharray', length+' 100');
    }));
  }
  // Observe the chart in its companion article as well as the print on the homepage.
  if ('IntersectionObserver' in window && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
    const intro = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('in-view');
        intro.unobserve(entry.target);
      }
    }, {threshold: .16});
    document.querySelectorAll('.comparison, .plot, .track, .findings').forEach(el => intro.observe(el));
  }
  const branches = document.querySelector('.branches');
  if (!branches) return;
  const buttons = [...branches.querySelectorAll('button')];
  const wires = branches.querySelectorAll('[data-wire]');
  function activate(key) {
    buttons.forEach(button => {
      const active = button.dataset.skill === key;
      button.setAttribute('aria-pressed', String(active));
      document.getElementById(button.getAttribute('aria-controls')).hidden = !active;
    });
    wires.forEach(path => path.classList.toggle('live', path.dataset.wire === key));
  }
  buttons.forEach((button,i) => {
    button.addEventListener('click', () => activate(button.dataset.skill));
    button.addEventListener('keydown', e => {
      const delta = {ArrowRight:1, ArrowDown:1, ArrowLeft:-1, ArrowUp:-1}[e.key];
      if (!delta) return;
      e.preventDefault();
      const next = buttons[(i+delta+buttons.length)%buttons.length];
      next.focus();
      next.click();
    });
  });
  activate(buttons[0].dataset.skill);
})();
