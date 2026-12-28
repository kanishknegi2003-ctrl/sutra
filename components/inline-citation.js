/* Sources behaviour. Needs float.js. A number is <button class="su-cite" data-source="ID">, and ID is the id of that source in the list. The box shows the same words, with the quote.
   It opens when you point at the number, tab to it or press it, and stays while you are in it. Escape closes it. */
(() => {
  const pop = document.createElement('div');
  pop.className = 'su-source-pop'; pop.popover = 'manual'; pop.id = 'su-source-pop';
  document.body.append(pop);
  let by, free, clock;
  function show(b) {
    clearTimeout(clock);
    if (by === b) return;
    const link = document.getElementById(b.dataset.source)?.querySelector('a');
    if (!link) return;
    if (by) by.setAttribute('aria-expanded', 'false');
    by = b;
    const a = document.createElement('a'), top = document.createElement('span');
    a.href = link.href; a.target = '_blank'; a.rel = 'noopener';
    top.append(link.querySelector('.su-source-mark').cloneNode(true), link.querySelector('.su-item-words').cloneNode(true));
    const q = link.parentElement.querySelector('q')?.cloneNode(true);
    a.append(top); if (q) a.append(q);
    pop.replaceChildren(a);
    b.setAttribute('aria-expanded', 'true');
    if (!pop.matches(':popover-open')) pop.showPopover();
    free?.(); free = window.SutraFloat(pop, b, { side: 'top', gap: 8 });
    pop.getBoundingClientRect(); pop.dataset.seen = '';
  }
  function hide() { clearTimeout(clock); if (!by) return; by.setAttribute('aria-expanded', 'false'); by = null; free?.(); free = null; delete pop.dataset.seen; setTimeout(() => { if (!by && pop.matches(':popover-open')) pop.hidePopover(); }, 160); }
  const later = (f, ms, x) => { clearTimeout(clock); clock = setTimeout(f, ms, x); }, cite = e => { const b = e.target.closest?.('.su-cite'); return b && !b.closest('[inert]') ? b : null; };
  document.addEventListener('pointerover', e => { if (e.pointerType === 'touch') return; const b = cite(e); if (b) { if (b !== by) later(show, by ? 80 : 200, b); else clearTimeout(clock); } else if (pop.contains(e.target)) clearTimeout(clock); else if (by && document.activeElement !== by) later(hide, 250); else if (!by) clearTimeout(clock); });
  document.addEventListener('focusin', e => { const b = cite(e); if (b?.matches(':focus-visible')) show(b); else if (by && !b && !pop.contains(e.target)) hide(); });
  document.addEventListener('click', e => { const b = cite(e); if (b) show(b); else if (by && !pop.contains(e.target)) hide(); });
  document.addEventListener('keydown', e => {
    if (!by) return;
    if (e.key === 'Escape') { by.focus({ preventScroll: true }); hide(); }
    if (e.key === 'Tab' && !e.shiftKey && e.target === by) { e.preventDefault(); pop.querySelector('a').focus(); }
    else if (e.key === 'Tab' && pop.contains(e.target)) { const b = by; if (e.shiftKey) e.preventDefault(); b.focus({ preventScroll: true }); if (!e.shiftKey) hide(); }
  });
})();
