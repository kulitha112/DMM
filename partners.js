(() => {
  const ring = document.querySelector('.partner-ring');
  const logos = [...ring.children];
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let centre = 0;
  let timer;

  function positionLogos() {
    const radius = Math.floor(logos.length / 2);
    logos.forEach((logo, index) => {
      // Both ends of the circular sequence wrap outside the visible arc.
      const offset = (index - centre + radius + logos.length) % logos.length - radius;
      const distance = Math.abs(offset);
      logo.style.setProperty('--x', offset * 108 + '%');
      logo.style.setProperty('--y', 16 - distance * 15 + 'px');
      logo.style.setProperty('--z', -distance * 80 + 'px');
      logo.style.setProperty('--angle', -offset * 13 + 'deg');
      logo.style.setProperty('--alpha', [1, 1, .9, .45, 0][distance]);
      logo.style.zIndex = radius - distance;
    });
  }

  function syncRotation() {
    clearInterval(timer);
    if (document.hidden || reducedMotion.matches) return;
    timer = setInterval(() => {
      centre = (centre + 1) % logos.length;
      positionLogos();
    }, 2100);
  }

  positionLogos();
  requestAnimationFrame(() => requestAnimationFrame(() => ring.classList.add('ready')));
  document.addEventListener('visibilitychange', syncRotation);
  reducedMotion.addEventListener('change', syncRotation);
  syncRotation();
})();
