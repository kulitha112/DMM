const menu = document.querySelector('#menu');
const nav = document.querySelector('nav');
function closeMenus(except) {
  for (const button of nav.querySelectorAll('button')) {
    if (!button.parentElement.contains(except)) button.setAttribute('aria-expanded','false');
  }
}
menu.onclick = () => menu.setAttribute('aria-expanded', menu.getAttribute('aria-expanded') !== 'true');
for (const button of nav.querySelectorAll('button')) {
  const item = button.parentElement;
  button.onclick = () => {
    closeMenus(button);
    button.setAttribute('aria-expanded', button.getAttribute('aria-expanded') !== 'true');
  };
  item.onmouseenter = () => {
    if (matchMedia('(min-width:1101px) and (hover:hover)').matches) {
      closeMenus(button);
      button.setAttribute('aria-expanded','true');
    }
  };
  item.onmouseleave = () => {
    if (matchMedia('(min-width:1101px)').matches) button.setAttribute('aria-expanded','false');
  };
}
function dismiss() {
  closeMenus(null);
  menu.setAttribute('aria-expanded','false');
}
document.addEventListener('click', e => {
  if (!e.target.closest('header') || e.target.closest('a')) dismiss();
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') dismiss(); });

const lines = document.querySelector('.ribbons g');
for (let i = 0; i < 60; i++) {
  const t = i / 59;
  const path = document.createElementNS(lines.namespaceURI, 'path');
  path.setAttribute('d',`M 0 ${540+200*t} C 560 ${380+450*t} 760 ${890-560*t} 1030 ${340+170*t} S 1320 ${-250+900*t} 1580 ${155+85*t}`);
  lines.append(path);
}

const title = document.querySelector('#title');
const control = document.querySelector('#pause');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const cycle = {duration: 8500, iterations: Infinity, easing:'linear'};
const animations = [];
let paused = false;
let letter = 0;
for (const row of title.children) {
  const ink = getComputedStyle(row).color;
  const chars = [...row.textContent];
  row.replaceChildren();
  for (const char of chars) {
    const glyph = document.createElement('i');
    glyph.textContent = char;
    glyph.style.webkitTextStrokeColor = ink;
    row.append(glyph);
    if (char === ' ') continue;
    const start = letter * .008;
    const fill = .28 + letter * .0045;
    animations.push(glyph.animate([
      {offset:0,opacity:0,transform:'translateY(.12em)',color:'transparent'},
      {offset:start,opacity:0,transform:'translateY(.12em)',color:'transparent',easing:'ease-out'},
      {offset:start+.064,opacity:1,transform:'none',color:'transparent'},
      {offset:fill,color:'transparent',easing:'ease-in-out'},
      {offset:fill+.09,color:ink},
      {offset:1,opacity:1,color:ink}
    ],cycle));
    letter++;
  }
}
animations.push(title.animate([
  {offset:0,opacity:1,transform:'none'},
  {offset:.56,transform:'none',easing:'ease-in-out'},
  {offset:.9,opacity:1,transform:'scale(1.045)'},
  {offset:.985,opacity:0,transform:'scale(1.055)'},
  {offset:1,opacity:0,transform:'none'}
],cycle));
function sync() {
  control.hidden = motion.matches;
  for (const animation of animations) {
    if (motion.matches || paused) { animation.pause(); animation.currentTime = 4600; }
    else if (document.hidden) animation.pause();
    else animation.play();
  }
  control.setAttribute('aria-label', paused ? 'Resume animation' : 'Pause animation');
  control.querySelector('path').setAttribute('d', paused ? 'M7 5L18 12 7 19Z' : 'M9 6v12m6-12v12');
}
control.onclick = () => { paused = !paused; sync(); };
motion.addEventListener('change',sync);
document.addEventListener('visibilitychange',sync);
sync();

if ('IntersectionObserver' in window) {
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.closest('.competencies, .track').classList.add('reveal');
      reveal.unobserve(entry.target);
    }
  }, { threshold: 0.3 });
  document.querySelectorAll('.medallion, .track').forEach(el => reveal.observe(el));
}
