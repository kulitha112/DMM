(() => {
  const banner = document.querySelector('#diplomas');
  const links = [...banner.querySelectorAll('a')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0;

  function select(next) {
    if (next === current) return;
    const outgoing = links[current], incoming = links[next];
    current = next;
    const focused = document.activeElement === outgoing;
    outgoing.inert = true;
    incoming.inert = false;
    if (focused) incoming.focus({preventScroll:true});
    if (reduced.matches) return;
    for (const link of links) link.getAnimations({subtree:true}).forEach(a => a.cancel());
    outgoing.animate([{visibility:'visible',transform:'translateY(0)'},{visibility:'visible',transform:'translateY(-105%)'}],280);
    incoming.querySelectorAll('.letter').forEach((letter,i) => {
      letter.animate([{transform:'translateY(150%)',opacity:0},{transform:'none',opacity:1}],
        {duration:400,delay:135+i*10,easing:'cubic-bezier(.2,.75,.2,1)',fill:'backwards'});
    });
  }

  links.forEach((link) => {
    const label = link.textContent;
    link.setAttribute('aria-label',label);
    link.replaceChildren();
    label.split(' ').forEach((word,index) => {
      const group = document.createElement('span');
      group.className = 'word';
      for (const char of word) {
        const letter = document.createElement('span');
        letter.className = 'letter';
        letter.textContent = char;
        group.append(letter);
      }
      link.append(index ? ' ' : '',group);
    });
    link.onclick = event => {
      event.preventDefault();
      const detail = document.querySelector(link.hash);
      if (detail.matches('details')) detail.open = true;
      detail.querySelector('summary, h2').focus({preventScroll:true});
      detail.scrollIntoView({behavior:reduced.matches ? 'instant' : 'smooth'});
    };
  });
  setInterval(() => select(1 - current), 2100);
})();

const previewImage = document.querySelector('.erp-film img');
function revealPreview() {
  if (previewImage.naturalWidth > 120) previewImage.classList.add('loaded');
}
previewImage.addEventListener('load', revealPreview);
if (previewImage.complete) revealPreview();
const partnerLink = document.querySelector('.erp-partners');
partnerLink.addEventListener('click', () => {
  partnerLink.href = partnerLink.querySelector('img').currentSrc;
});
