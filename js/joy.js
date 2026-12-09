(() => {
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const toggle = document.querySelector('.motion-toggle');
  let stored;
  try { stored = localStorage.getItem('joy-motion'); } catch (_) {}
  let motion = stored ? stored === 'on' : !preference.matches;
  const applyMotion = () => {
    document.body.classList.toggle('motion-off', !motion);
    document.body.classList.toggle('js-motion', motion);
    toggle.textContent = `动画 · ${motion ? '开' : '关'}`;
    toggle.setAttribute('aria-pressed', String(!motion));
    toggle.setAttribute('aria-label', motion ? '关闭动画' : '开启动画');
  };
  applyMotion();
  toggle.addEventListener('click', () => {
    motion = !motion;
    applyMotion();
    try { localStorage.setItem('joy-motion', motion ? 'on' : 'off'); } catch (_) {}
  });
  preference.addEventListener('change', event => { motion = !event.matches; applyMotion(); });
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
  } else {
    document.querySelectorAll('.reveal').forEach(element => element.classList.add('visible'));
  }
  document.getElementById('year').textContent = new Date().getFullYear();
  const messages = ['今天也给好奇心放个小假 ☼', '你的小小想法，也值得被实现。', '慢慢来，有趣的事正在发生。', '送你一朵好心情 ✿'];
  let messageIndex = 0;
  const joyButton = document.getElementById('joy-button');
  joyButton.addEventListener('click', () => {
    document.getElementById('joy-message').textContent = messages[messageIndex++ % messages.length];
    if (!motion || preference.matches) return;
    const rect = joyButton.getBoundingClientRect();
    const colors = ['#a38ac8', '#e8bb73', '#98b69a', '#e5aa99'];
    for (let i = 0; i < 24; i++) {
      const particle = document.createElement('span');
      particle.className = 'confetti';
      particle.style.cssText = `left:${rect.left + rect.width / 2}px;top:${rect.top}px;background:${colors[i % colors.length]};--dx:${(Math.random() - .5) * 380}px;--dy:${-40 - Math.random() * 210}px;--rot:${Math.random() * 720}deg`;
      document.body.appendChild(particle);
      particle.addEventListener('animationend', () => particle.remove(), { once: true });
      setTimeout(() => particle.remove(), 1500);
    }
  });
})();
