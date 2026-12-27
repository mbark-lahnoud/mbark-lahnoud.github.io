/* Smooth theme-coloured cursor: the dot/ring morph into a familiar hand at the same hotspot. */
(() => {
  'use strict';

  let layer = null;
  let dot = null;
  let ring = null;
  let handWrap = null;
  let active = false;
  let hover = false;
  let x = -120;
  let y = -120;

  const interactive = [
    'a', 'button', '[role="button"]', '[role="link"]',
    '[data-project-card]', '[data-tech]', '.skill-tech-card', '.tool-card',
    '.language-card', '.event-card', '.project-story-visual',
    '.project-gallery-item', '.footer-social-icon', '.filter-btn',
    '.pro-tech-tile', '[data-copy-email]', '[data-back-top]'
  ].join(',');
  const textInput = 'input:not([type="button"]):not([type="submit"]):not([type="checkbox"]):not([type="radio"]),textarea,[contenteditable="true"]';

  const closestInteractive = node => node instanceof Element ? node.closest(interactive) : null;

  function create() {
    if (layer) return;

    layer = document.createElement('div');
    layer.className = 'ml-cursor-layer';
    layer.setAttribute('aria-hidden', 'true');
    layer.innerHTML = `
      <span class="ml-cursor-ring"></span>
      <span class="ml-cursor-dot"></span>
      <span class="ml-cursor-hand-wrap">
        <svg class="ml-cursor-hand" viewBox="0 0 28 32" focusable="false" aria-hidden="true">
          <path d="M10.95 2.1c-1.18 0-2.14.96-2.14 2.14v8.1l-1.67-1.28a2.32 2.32 0 0 0-3.18.28 2.24 2.24 0 0 0 .2 3.18l5.2 4.72a5.1 5.1 0 0 0 3.42 1.32h2.36a5.04 5.04 0 0 0 5.04-5.04V9.26a2.05 2.05 0 0 0-3.77-1.12 2.06 2.06 0 0 0-3.38-1.42V4.24a2.1 2.1 0 0 0-2.08-2.14Z" />
          <path d="M8.8 12.34V4.24a2.15 2.15 0 0 1 4.3 0v5.1m0-.9a2.08 2.08 0 0 1 4.16 0v1.14m0-.08a2.04 2.04 0 0 1 4.08 0v5.97" class="ml-cursor-hand-detail" />
        </svg>
      </span>`;

    document.body.appendChild(layer);
    dot = layer.querySelector('.ml-cursor-dot');
    ring = layer.querySelector('.ml-cursor-ring');
    handWrap = layer.querySelector('.ml-cursor-hand-wrap');

    // Commit the initial hidden state before the first pointer event can set
    // is-hover. Without this layout read, the first hover would skip its fade-in.
    void window.getComputedStyle(handWrap).opacity;
    void layer.offsetWidth;
  }

  function activate() {
    if (active) return;
    create();
    active = true;
    layer.classList.add('is-active');
    document.documentElement.classList.add('ml-cursor-active');
  }

  function setHover(next) {
    const value = Boolean(next);
    if (value === hover) return;
    hover = value;
    layer?.classList.toggle('is-hover', hover);
  }

  function place(node, px, py) {
    if (node) node.style.transform = `translate3d(${px}px,${py}px,0) translate(-50%,-50%)`;
  }

  function moveCursor(event) {
    x = event.clientX;
    y = event.clientY;

    // Keep the dot and ring centred exactly on the pointer. This shared hotspot
    // prevents any lateral/vertical jump when the hand fades in over a link.
    place(dot, x, y);
    place(ring, x, y);

    // The SVG's index-finger tip is at (11, 2), so align it to the same hotspot.
    if (handWrap) handWrap.style.transform = `translate3d(${x - 11}px,${y - 2}px,0)`;
  }

  function deactivate() {
    hover = false;
    active = false;
    layer?.classList.remove('is-active', 'is-hover', 'is-down');
    document.documentElement.classList.remove('ml-cursor-active', 'ml-cursor-text');
  }

  document.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse') return;
    activate();
    moveCursor(event);

    const target = event.target instanceof Element ? event.target : null;
    document.documentElement.classList.toggle('ml-cursor-text', !!target?.closest(textInput));
    // Resolve the target here as well: on the first entry, pointerover can fire
    // before activation. This guarantees the smooth morph on the very first hover.
    setHover(!!closestInteractive(target));
  }, { passive: true });

  document.addEventListener('pointerover', event => {
    if (!active) return;
    if (closestInteractive(event.target)) setHover(true);
  }, { passive: true });

  document.addEventListener('pointerout', event => {
    if (!active) return;
    const from = closestInteractive(event.target);
    const to = closestInteractive(event.relatedTarget);

    // Compare interactive regions, not their child icons/text. Moving within a
    // button or link therefore doesn't flicker the hand state.
    if (from && from !== to) setHover(Boolean(to));
    if (!event.relatedTarget) deactivate();
  }, { passive: true });

  document.addEventListener('pointerdown', event => {
    if (event.pointerType === 'mouse') layer?.classList.add('is-down');
  }, { passive: true });

  const release = () => layer?.classList.remove('is-down');
  document.addEventListener('pointerup', release, { passive: true });
  document.addEventListener('pointercancel', release, { passive: true });

  window.addEventListener('blur', deactivate);
  window.addEventListener('focus', () => {
    if (layer && x >= 0 && y >= 0) {
      active = true;
      layer.classList.add('is-active');
      document.documentElement.classList.add('ml-cursor-active');
      const target = document.elementFromPoint(x, y);
      setHover(!!closestInteractive(target));
    }
  });
})();
