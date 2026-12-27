window.PortfolioSkills = {
  init: function () {
    const filters = document.querySelector('[data-skill-filters]');
    const panels = [...document.querySelectorAll('[data-skill-group]')];
    if (filters && filters.dataset.bound !== '1') {
      filters.dataset.bound = '1';
      filters.addEventListener('click', event => {
        const button = event.target.closest('[data-skill-filter]');
        if (!button) return;
        filters.querySelectorAll('[data-skill-filter]').forEach(item => item.classList.toggle('active', item === button));
        const filter = button.dataset.skillFilter;
        panels.forEach(panel => { panel.hidden = !(filter === 'all' || panel.dataset.skillGroup === filter); });
        if (window.MbarkFinalInteractions) window.MbarkFinalInteractions.refresh();
      });
    }
    const fill = element => {
      const level = Math.max(0, Math.min(100, Number(element.dataset.level) || 0));
      element.style.width = level + '%';
    };
    const targets = [...document.querySelectorAll('.skill-fill')];
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      targets.forEach(fill);
    } else if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(entries => entries.forEach(entry => {
        if (entry.isIntersecting) { fill(entry.target); observer.unobserve(entry.target); }
      }), { threshold: 0.18, rootMargin: '0px 0px -30px 0px' });
      targets.forEach(element => { if (element.dataset.animated !== '1') observer.observe(element); });
    } else targets.forEach(fill);
  }
};
