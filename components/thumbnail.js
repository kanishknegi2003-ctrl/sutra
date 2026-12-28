/* Thumbnail behaviour: shows that a picture is loading, and says so if it can't load. The remove button closes smoothly with shared.js. */
(() => {
  const set = (img, state) => { const el = img.closest('.su-thumb'); if (!el || el.closest('[data-hold]')) return; if (state) el.dataset.state = state; else if (['loading', 'failed'].includes(el.dataset.state)) delete el.dataset.state; };
  for (const type of ['load', 'error']) document.addEventListener(type, e => { if (e.target.matches?.('.su-thumb img')) set(e.target, type === 'error' ? 'failed' : ''); }, true);
  document.querySelectorAll('.su-thumb img').forEach(img => { if (!img.complete) set(img, 'loading'); else if (!img.naturalWidth) set(img, 'failed'); });
})();
