const formula = document.querySelector('#cpmg .formula');
if ('IntersectionObserver' in window) {
  const reveal = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    formula.classList.add('revealed');
    reveal.disconnect();
  }, {threshold: 0.2});
  reveal.observe(formula);
}
