/* Final interaction layer: compact custom cursor, timeline focus and subtle click feedback. */
(function () {
  'use strict';
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches && window.matchMedia('(hover: hover)').matches;
  let cursorDot, cursorRing, targetX = -100, targetY = -100, raf = 0;
  let cursorBound = false, timelineBound = false, progressBound = false, galleryBound = false;
  function setupCursor() { /* Replaced by js/cursor-v4.js. */ return; }
  let timelineFrame = 0;
  function updateTimelineFocus() {
    timelineFrame = 0;
    const cards = [...document.querySelectorAll('[data-timeline-focus]')];
    if (!cards.length) return;
    const centre = window.innerHeight * 0.50;
    let closest = null, best = Infinity;
    cards.forEach(card => {
      const rect = card.getBoundingClientRect();
      const intersects = rect.bottom > 80 && rect.top < window.innerHeight - 70;
      if (!intersects) return;
      const d = Math.abs((rect.top + rect.bottom) / 2 - centre);
      if (d < best) { best = d; closest = card; }
    });
    cards.forEach(card => card.classList.toggle('is-focus', card === closest));
  }
  function setupTimeline() {
    if (!document.querySelector('[data-timeline-focus]')) return;
    const schedule = () => { if (!timelineFrame) timelineFrame = requestAnimationFrame(updateTimelineFocus); };
    if (!timelineBound) {
      timelineBound = true;
      window.addEventListener('scroll', schedule, { passive: true });
      window.addEventListener('resize', schedule, { passive: true });
    }
    schedule();
    setTimeout(schedule, 120);
  }
  function setupClickFeedback() {
    if (document.body.dataset.finalClickEvents === '1') return;
    document.body.dataset.finalClickEvents = '1';
    document.addEventListener('click', event => {
      const target = event.target.closest('.skill-tech-card,.tool-card,.language-card,.footer-social-icon,.event-card,.project-gallery-item');
      if (!target || reduced) return;
      target.classList.remove('is-clicked');
      void target.offsetWidth;
      target.classList.add('is-clicked');
      window.setTimeout(() => target.classList.remove('is-clicked'), 520);
    });
  }
  function setupScrollProgress() {
    const bar = document.querySelector('#pro-scroll-progress span');
    if (!bar) return;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.max(0, Math.min(1, window.scrollY / max)) : 0;
      bar.style.transform = `scaleX(${progress})`;
    };
    if (!progressBound) {
      progressBound = true;
      window.addEventListener('scroll', update, { passive: true });
      window.addEventListener('resize', update, { passive: true });
    }
    update();
  }

  function setupGalleryLightbox() {
    if (galleryBound) return;
    galleryBound = true;
    document.body.insertAdjacentHTML('beforeend', '<div class="portfolio-lightbox" id="portfolio-lightbox" aria-hidden="true"><button type="button" class="lightbox-close" aria-label="Close image">×</button><div class="lightbox-backdrop" data-lightbox-close></div><figure class="lightbox-figure"><img src="" alt=""><figcaption></figcaption></figure></div>');
    const lightbox = document.getElementById('portfolio-lightbox');
    const close = () => { lightbox.classList.remove('is-open'); lightbox.setAttribute('aria-hidden','true'); document.body.classList.remove('lightbox-open'); };
    document.addEventListener('click', event => {
      const item = event.target.closest('[data-gallery-image]');
      if (item) {
        const img = lightbox.querySelector('img');
        img.src = item.dataset.galleryImage;
        img.alt = item.dataset.galleryAlt || '';
        lightbox.querySelector('figcaption').textContent = item.dataset.galleryAlt || '';
        lightbox.classList.add('is-open'); lightbox.setAttribute('aria-hidden','false'); document.body.classList.add('lightbox-open');
        lightbox.querySelector('.lightbox-close').focus();
        return;
      }
      if (event.target.closest('[data-lightbox-close],.lightbox-close')) close();
    });
    document.addEventListener('keydown', event => { if (event.key === 'Escape' && lightbox.classList.contains('is-open')) close(); });
  }

  function refresh() {
    setupGalleryLightbox();
    setupCursor();
    setupTimeline();
    setupClickFeedback();
    setupScrollProgress();
  }
  window.MbarkFinalInteractions = { refresh };
  window.addEventListener('portfolio:language', () => requestAnimationFrame(refresh));
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', refresh, { once: true });
  else requestAnimationFrame(refresh);
})();
