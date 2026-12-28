/* Opens the dialog and the sheets. They cover the whole website, wherever they are in the page.
   A button with data-opens="id" opens the <dialog class="su-over" id="id">. Buttons inside with data-shut close it; data-shut="yes" says what was pressed.
   Escape, pressing outside and pulling the sheet away also close it. data-stay on the dialog turns those off.
   From code: SutraOpen(dialog) and SutraClose(dialog, 'why'). Events: "over:open" and "over:close" with { why }; preventDefault() on the second keeps it open. */
(() => {
  const root = document.documentElement;
  const hold = () => {
    const open = document.querySelector('.su-over[open]');
    if (open && !root.hasAttribute('data-held')) { root.style.setProperty('--su-bar', `${innerWidth - root.clientWidth}px`); root.dataset.held = ''; }
    if (!open) delete root.dataset.held;
  };
  function open(el) {
    if (!el.open) { el.showModal(); hold(); el.getBoundingClientRect(); }
    el.dataset.open = '';
    el.dispatchEvent(new CustomEvent('over:open', { bubbles: true }));
  }
  function close(el, why = '') {
    if (!el.open || !('open' in el.dataset)) return;
    if (!el.dispatchEvent(new CustomEvent('over:close', { bubbles: true, cancelable: true, detail: { why } }))) return;
    delete el.dataset.open;
    const panel = el.querySelector('.su-panel');
    Promise.allSettled(panel.getAnimations().map(a => a.finished)).then(() => { if (!('open' in el.dataset)) el.close(why); }); // It may have been opened again meanwhile.
  }
  document.addEventListener('close', e => { if (e.target.matches?.('.su-over')) { delete e.target.dataset.open; hold(); } }, true);
  document.addEventListener('cancel', e => { if (e.target.matches?.('.su-over')) { e.preventDefault(); if (!e.target.hasAttribute('data-stay')) close(e.target, 'escape'); } }, true);
  let down;
  document.addEventListener('pointerdown', e => { down = e.target; pull(e); });
  document.addEventListener('click', e => {
    const b = e.target.closest?.('[data-opens],[data-shut]');
    if (b?.dataset.opens) return open(document.getElementById(b.dataset.opens));
    if (b) { const el = b.closest('.su-over'); return el && close(el, b.dataset.shut || 'button'); }
    if (e.target.matches?.('.su-over') && down === e.target && !e.target.hasAttribute('data-stay')) close(e.target, 'outside');
  });

  // Pulling: the sheet follows the finger, resists the wrong way, and leaves if it was thrown or pulled far enough.
  function pull(e) {
    const grip = e.target.closest?.('[data-pull]'), el = grip?.closest('.su-over');
    if (!el || e.button || e.target.closest('button') || el.hasAttribute('data-stay')) return;
    const panel = el.querySelector('.su-panel'), side = el.dataset.kind === 'side', way = side && el.dataset.side === 'left' ? -1 : 1, size = side ? panel.offsetWidth : panel.offsetHeight;
    const at = m => (side ? m.clientX : m.clientY), from = at(e), path = [[from, performance.now()]];
    let off = 0;
    const move = m => {
      const d = (at(m) - from) * way;
      off = d > 0 ? d : -Math.sqrt(-d) * 2;
      el.dataset.pulled = '';
      el.style.setProperty('--drag', Math.max(0, off / size));
      panel.style.transform = `translate${side ? 'X' : 'Y'}(${off * way}px)`;
      path.push([at(m), performance.now()]);
      if (path.length > 5) path.shift();
    };
    const up = m => {
      document.removeEventListener('pointermove', move);
      for (const t of ['pointerup', 'pointercancel']) document.removeEventListener(t, up);
      if (!('pulled' in el.dataset)) return;
      const [x, t] = path[0], speed = (path.at(-1)[0] - x) * way / Math.max(1, performance.now() - t);
      delete el.dataset.pulled;
      panel.getBoundingClientRect(); // Starts the next movement from where the finger left it.
      const go = m.type === 'pointerup' && (speed > .5 || (off > size * .35 && speed > -.2));
      if (go) close(el, 'pulled');
      panel.style.transform = '';
      el.style.removeProperty('--drag');
    };
    document.addEventListener('pointermove', move);
    for (const t of ['pointerup', 'pointercancel']) document.addEventListener(t, up);
  }
  window.SutraOpen = open;
  window.SutraClose = close;
})();
