/* Shared by the small components. It also works for things added to the page later.
   data-corners: follows Sutra's radius rule, where the shorter side decides.
   data-close: a button that closes the data-closable around it. Listen for "su:close"; preventDefault() keeps it open. */
(() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const radius = side => side <= 24 ? 4 : side <= 40 ? 8 : side <= 64 ? 12 : side <= 80 ? 16 : 24;
  const sizes = new ResizeObserver(list => list.forEach(({ target: el }) => el.style.setProperty('--r', `${radius(Math.min(el.offsetWidth, el.offsetHeight))}px`)));
  const watch = root => { if (root.nodeType !== 1) return; if (root.matches('[data-corners]')) sizes.observe(root); root.querySelectorAll('[data-corners]').forEach(el => sizes.observe(el)); };
  watch(document.body);
  // data-corners can also be added or taken away later.
  const swap = el => { if (el.hasAttribute('data-corners')) sizes.observe(el); else { sizes.unobserve(el); el.style.removeProperty('--r'); } };
  new MutationObserver(list => list.forEach(m => m.type === 'attributes' ? swap(m.target) : m.addedNodes.forEach(watch))).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-corners'] });

  // Fades something out and closes the space it took, then removes it.
  function leave(el, way = 'height') {
    if (calm.matches) { el.remove(); return Promise.resolve(); }
    const c = getComputedStyle(el), box = el.getBoundingClientRect(), wide = way === 'width';
    const gap = parseFloat(getComputedStyle(el.parentElement)[wide ? 'columnGap' : 'rowGap']) || 0;
    el.inert = true;
    const from = wide ? { width: `${box.width}px`, paddingLeft: c.paddingLeft, paddingRight: c.paddingRight, marginRight: '0px' } : { height: `${box.height}px`, paddingTop: c.paddingTop, paddingBottom: c.paddingBottom, marginBottom: '0px' };
    const to = wide ? { width: '0px', paddingLeft: 0, paddingRight: 0, marginRight: `${-gap}px` } : { height: '0px', paddingTop: 0, paddingBottom: 0, marginBottom: `${-gap}px` };
    return el.animate([{ ...from, opacity: 1, overflow: 'hidden', boxSizing: 'border-box', minWidth: 0 }, { opacity: 0, offset: .5 }, { ...to, opacity: 0, overflow: 'hidden', boxSizing: 'border-box', minWidth: 0 }], { duration: 300, easing: 'cubic-bezier(.3,.9,.3,1)', fill: 'forwards' }).finished.then(() => el.remove());
  }
  // Rolls from one number to the next: up when it grows, down when it shrinks.
  function roll(el, text, way = 1) {
    if (el.textContent === String(text)) return;
    const old = el.textContent;
    el.textContent = text;
    if (calm.matches || !old) return;
    const ghost = document.createElement('span');
    ghost.textContent = old;
    ghost.setAttribute('aria-hidden', 'true');
    ghost.style.cssText = 'position:absolute;inset:0;display:grid;place-items:center';
    const now = document.createElement('span');
    now.textContent = text;
    now.style.display = 'inline-block';
    el.replaceChildren(now, ghost);
    const o = { duration: 280, easing: 'cubic-bezier(.3,.9,.3,1)' };
    now.animate([{ transform: `translateY(${way * 100}%)`, opacity: 0 }, { transform: 'none', opacity: 1 }], o);
    ghost.animate([{ transform: 'none', opacity: 1 }, { transform: `translateY(${way * -100}%)`, opacity: 0 }], o).onfinish = () => { if (now.isConnected) el.textContent = el.firstChild.textContent; };
  }
  document.addEventListener('click', e => {
    const box = e.target.closest?.('[data-close]')?.closest('[data-closable]');
    if (box && box.dispatchEvent(new CustomEvent('su:close', { bubbles: true, cancelable: true }))) leave(box);
  });
  // A button stays pressed just long enough to be seen, also after a quick tap or the Enter key. A longer press is up to :active.
  const press = e => {
    const b = e.target.closest?.('.btn:not(:disabled)');
    if (!b) return;
    b.dataset.pressed = '';
    clearTimeout(pressed.get(b));
    pressed.set(b, setTimeout(() => delete b.dataset.pressed, 170));
  }, pressed = new WeakMap();
  document.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' && !e.button) press(e); });
  document.addEventListener('click', e => { if (e.pointerType !== 'mouse') press(e); }); // A finger may still start to scroll, so it waits for the tap.
  // Rolls every [data-roll] inside root to the value it now has.
  function rolls(root) {
    root.querySelectorAll('[data-roll]').forEach(el => {
      const n = s => +String(s).replace(/[^\d.]/g, '') || 0, old = el.dataset.was, now = el.dataset.roll;
      el.dataset.was = now;
      if (old === undefined) el.textContent = now; else if (old !== now) roll(el, now, n(now) >= n(old) ? 1 : -1);
    });
  }
  rolls(document);
  document.addEventListener('click', e => {
    const b = e.target.closest?.('[data-fold]');
    if (!b) return;
    const open = b.getAttribute('aria-expanded') !== 'true';
    b.setAttribute('aria-expanded', open);
    b.dispatchEvent(new CustomEvent('fold:change', { bubbles: true, detail: { open } }));
  });
  window.SutraParts = { rolls, leave, roll, radius, calm };
})();
