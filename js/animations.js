/* Reveal effects are shared by the original layout and the Pro interaction layer. */
window.PortfolioAnimations = {
  init: function () {
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const elements = [...document.querySelectorAll('.reveal')];
    if (reduced || !('IntersectionObserver' in window)) {
      elements.forEach(el => el.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    elements.forEach(el => {
      if (!el.classList.contains('is-visible')) io.observe(el);
    });
  }
};
