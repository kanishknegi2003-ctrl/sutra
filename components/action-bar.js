/* Bottom action bar behaviour, only for bars with data-hides. Scrolling down hides the bar, and scrolling up or reaching the end brings it back.
   It stays when something in it has the keyboard focus. */
(() => {
  const last = new WeakMap();
  document.addEventListener('scroll', e => {
    const page = e.target === document, box = page ? document.documentElement : e.target, now = box.scrollTop, was = last.get(box) ?? 0;
    const bar = page ? document.querySelector('body > .su-actions[data-hides]') : box.parentElement?.querySelector(':scope > .su-actions[data-hides]');
    if (!bar || Math.abs(now - was) < 6) return;
    last.set(box, now);
    const end = now + box.clientHeight >= box.scrollHeight - 8;
    bar.toggleAttribute('data-away', now > was && now > 24 && !end && !bar.querySelector(':focus-visible'));
  }, { capture: true, passive: true });
})();
