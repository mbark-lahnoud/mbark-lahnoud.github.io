/* Initial portfolio splash: a fixed 0–100% animation capped at four seconds.
   Images and other assets continue loading independently underneath it. */
(() => {
  'use strict';
  const overlay = document.getElementById('portfolio-preloader');
  if (!overlay) return;

  const storageKey = 'mbark-portfolio-preloader-v5';
  const root = document.documentElement;
  const body = document.body;
  const $ = (selector) => overlay.querySelector(selector);
  const bar = $('[data-preloader-bar]');
  const percent = $('[data-preloader-percent]');
  const time = $('[data-preloader-time]');
  const title = $('[data-preloader-title]');
  const subtitle = $('[data-preloader-subtitle]');
  const logo = $('[data-preloader-logo]');
  let alreadySeen = false;
  try { alreadySeen = sessionStorage.getItem(storageKey) === 'seen'; } catch (_) {}

  const hide = () => {
    if (overlay.classList.contains('is-hidden')) return;
    overlay.classList.add('is-hidden');
    root.classList.remove('is-preloading');
    window.setTimeout(() => overlay.remove(), 210);
  };

  if (alreadySeen) {
    overlay.classList.add('is-hidden');
    root.classList.remove('is-preloading');
    window.setTimeout(() => overlay.remove(), 210);
    return;
  }
  try { sessionStorage.setItem(storageKey, 'seen'); } catch (_) {}
  root.classList.add('is-preloading');

  const language = (() => {
    try {
      const saved = localStorage.getItem('mbark-portfolio-language');
      if (['fr', 'en', 'ar'].includes(saved)) return saved;
    } catch (_) {}
    const detected = (navigator.language || 'fr').toLowerCase();
    return detected.startsWith('ar') ? 'ar' : detected.startsWith('en') ? 'en' : 'fr';
  })();
  const theme = root.dataset.theme === 'light' ? 'light' : 'dark';
  const rootPath = body.dataset.root || '';
  const copy = {
    fr: ['Bienvenue sur mon portfolio', 'Préparation de votre expérience…', 'Chargement'],
    en: ['Welcome to my portfolio', 'Preparing your experience…', 'Loading'],
    ar: ['مرحباً بكم في معرض أعمالي', 'جارٍ تجهيز تجربتك…', 'جارٍ التحميل']
  }[language];
  title.textContent = copy[0];
  subtitle.textContent = copy[1];
  overlay.dir = language === 'ar' ? 'rtl' : 'ltr';
  if (logo) {
    logo.src = `${rootPath}assets/images/logo/logo-${theme}.webp`;
    logo.alt = language === 'ar' ? 'شعار مبارك لهنود' : 'M’bark LAHNOUD — logo';
    logo.addEventListener('error', () => {
      if (logo.dataset.fallback !== '1') {
        logo.dataset.fallback = '1';
        logo.src = `${rootPath}assets/images/logo/logo-dark.webp`;
      }
    }, { once: true });
  }

  const duration = 3800;
  const started = performance.now();
  let raf = 0;
  let finished = false;
  const setProgress = value => {
    const safe = Math.max(0, Math.min(100, Math.round(value)));
    if (bar) bar.style.width = `${safe}%`;
    if (percent) percent.textContent = `${safe}%`;
    const progress = overlay.querySelector('[role="progressbar"]');
    if (progress) progress.setAttribute('aria-valuenow', String(safe));
    if (time) {
      const remaining = Math.max(0, Math.ceil((duration - (performance.now() - started)) / 1000));
      time.textContent = `00:0${remaining}`;
    }
  };
  const finish = () => {
    if (finished) return;
    finished = true;
    cancelAnimationFrame(raf);
    setProgress(100);
    if (time) time.textContent = '00:00';
    // Hide immediately after the four-second animation. Asset loading is never awaited.
    hide();
  };
  const tick = now => {
    if (finished) return;
    const elapsed = Math.max(0, now - started);
    const progress = Math.min(100, elapsed / duration * 100);
    setProgress(progress);
    if (elapsed >= duration) finish();
    else raf = requestAnimationFrame(tick);
  };
  setProgress(0);
  raf = requestAnimationFrame(tick);
  // Fallback for browsers that throttle animation frames in background tabs.
  window.setTimeout(finish, duration);
})();
