/* Swipe actions behaviour. Needs shared.js. It works for every .su-swipe on the page, also ones added later. Only one row is open at a time.
   Swipe with a finger or a mouse. With a keyboard, Tab goes from the row to its buttons and opens it, and Escape closes it.
   Event: "swipe:action" with { name, full }: the data-do of the button, and whether it was a full swipe. A button with data-gone also takes the row away; preventDefault() keeps it.
   From code: SutraSwipe(row, 'right') opens a side, SutraSwipe(row) closes it. */
(() => {
  const { leave } = window.SutraParts, WIDE = 72;
  let now, drag;
  const acts = (row, side) => row.querySelector(`.su-swipe-acts[data-side=${side}]`), gap = 2;
  const room = (row, side) => { const n = acts(row, side)?.children.length || 0; return n ? n * WIDE + n * gap : 0; };
  const put = (row, x) => row.style.setProperty('--x', `${x}px`), at = row => parseFloat(row.style.getPropertyValue('--x')) || 0;
  function open(row, side) {
    if (now && now !== row) { put(now, 0); now.removeAttribute('data-open'); }
    row.removeAttribute('data-far');
    const x = side ? room(row, side) * (side === 'left' ? 1 : -1) : 0;
    put(row, x);
    if (x) row.dataset.open = side; else row.removeAttribute('data-open');
    now = x ? row : now === row ? null : now;
  }
  function act(row, b, full) {
    const go = row.dispatchEvent(new CustomEvent('swipe:action', { bubbles: true, cancelable: true, detail: { name: b.dataset.do || '', full } }));
    if (go && b.hasAttribute('data-gone')) { put(row, (b.parentElement.dataset.side === 'left' ? 1 : -1) * row.offsetWidth); if (now === row) now = null; leave(row); } else open(row);
  }
  document.addEventListener('pointerdown', e => {
    const row = e.target.closest?.('.su-swipe');
    if (now && row !== now) open(now);
    if (!row || e.button || e.target.closest('.su-swipe-acts') || row.closest('[inert]')) return;
    drag = { row, id: e.pointerId, x: e.clientX, y: e.clientY, from: at(row), path: [[e.clientX, e.timeStamp]] };
  });
  document.addEventListener('pointermove', e => {
    if (!drag || e.pointerId !== drag.id) return;
    const d = e.clientX - drag.x, { row } = drag;
    if (!drag.on) {
      if (Math.abs(e.clientY - drag.y) > 10 && Math.abs(e.clientY - drag.y) > Math.abs(d)) { drag = null; return; }
      if (Math.abs(d) < 7) return;
      drag.on = true; drag.x += Math.sign(d) * 7; row.dataset.held = '';
    }
    let x = drag.from + e.clientX - drag.x;
    const side = x > 0 ? 'left' : 'right', all = room(row, side), full = acts(row, side)?.hasAttribute('data-full');
    // Without anything there, or past the last button, it gets heavier.
    if (!all) x = Math.sign(x) * Math.sqrt(Math.abs(x)) * 2; else if (!full && Math.abs(x) > all) x = Math.sign(x) * (all + Math.sqrt(Math.abs(x) - all) * 3);
    put(row, x);
    row.toggleAttribute('data-far', !!full && Math.abs(x) > Math.max(all + 24, row.offsetWidth * .6));
    drag.path.push([e.clientX, e.timeStamp]); if (drag.path.length > 5) drag.path.shift();
  });
  const stop = e => { e.preventDefault(); e.stopPropagation(); };
  const up = e => {
    if (!drag || e.pointerId !== drag.id) return;
    const { row, on, path, from } = drag;
    drag = null;
    if (!on) { // A press on an open row only closes it.
      if (from && e.type === 'pointerup') { open(row); addEventListener('click', stop, { capture: true, once: true }); setTimeout(() => removeEventListener('click', stop, true), 50); }
      return;
    }
    delete row.dataset.held;
    row.getBoundingClientRect();
    addEventListener('click', stop, { capture: true, once: true }); setTimeout(() => removeEventListener('click', stop, true), 50);
    const x = at(row), side = x > 0 ? 'left' : 'right', box = acts(row, side), speed = (e.clientX - path[0][0]) / Math.max(1, e.timeStamp - path[0][1]);
    if (e.type === 'pointerup' && row.hasAttribute('data-far')) return act(row, side === 'left' ? box.firstElementChild : box.lastElementChild, true);
    const out = side === 'left' ? speed : -speed;
    open(row, room(row, side) && (out > .3 || (Math.abs(x) > room(row, side) * .5 && out > -.3)) ? side : '');
  };
  document.addEventListener('pointerup', up); document.addEventListener('pointercancel', up);
  document.addEventListener('dragstart', e => { if (e.target.closest?.('.su-swipe')) e.preventDefault(); });
  document.addEventListener('click', e => { const b = e.target.closest?.('.su-swipe-acts button'); if (b) act(b.closest('.su-swipe'), b, false); });
  document.addEventListener('focusin', e => { const b = e.target.closest?.('.su-swipe-acts button'); if (b && b.matches(':focus-visible')) { const box = b.parentElement; box.scrollLeft = 0; open(b.closest('.su-swipe'), box.dataset.side); } else if (now && !now.contains(e.target)) open(now); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && now && now.contains(document.activeElement)) { const row = now; open(row); row.querySelector('.su-swipe-row :is(a,button,input)')?.focus({ preventScroll: true }); } });
  window.SutraSwipe = (row, side = '') => open(row, side);
})();
