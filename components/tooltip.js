/* Tooltip behaviour. Needs float.js. Add data-tip="Words" to a button, a link or anything you can tab to.
   data-tip-title adds a first line, data-tip-side picks "top", "bottom", "left" or "right".
   It waits a moment before it shows, and not at all when you go straight to the next one. Escape hides it. On touch it shows on a long press.
   data-tip-press shows it on a press instead, for a button that has nothing else to do. It stays until the next press, or until the focus leaves. */
(() => {
  const tip = document.createElement('div');
  tip.className = 'su-tip'; tip.id = 'su-tip'; tip.popover = 'manual';
  tip.setAttribute('role', 'tooltip'); tip.toggleAttribute('data-corners', true);
  document.body.append(tip);
  let by, clock, free, last = 0;
  const pressed = el => !!el?.hasAttribute('data-tip-press');
  function show(el) {
    clearTimeout(clock);
    if (by === el) return;
    if (by) hide(true);
    by = el;
    const { tip: words, tipTitle: title, tipSide: side = 'top' } = el.dataset;
    const press = pressed(el);
    tip.setAttribute('role', press ? 'status' : 'tooltip'); // What comes after a press is read out.
    tip.hidePopover(); // Shown again, so it also lies above a dialog.
    tip.showPopover();
    tip.replaceChildren(...(title ? [Object.assign(document.createElement('b'), { textContent: title })] : []), Object.assign(document.createElement('span'), { textContent: words }), document.createElement('i'));
    el.setAttribute('aria-describedby', 'su-tip');
    free = window.SutraFloat(tip, el, { side, gap: 8 });
    tip.getBoundingClientRect();
    tip.dataset.seen = '';
  }
  function hide(now) {
    clearTimeout(clock);
    if (!by) return;
    by.removeAttribute('aria-describedby');
    by = null; last = Date.now(); free?.();
    delete tip.dataset.seen;
    if (now !== true) setTimeout(() => { if (!by) tip.hidePopover(); }, 160);
  }
  const of = e => { const el = e.target.closest?.('[data-tip]'); return el && !el.closest('[inert]') ? el : null; };
  const at = e => { const el = of(e); return pressed(el) ? null : el; }; // Those that open by pointing.
  document.addEventListener('click', e => { const el = of(e); if (pressed(el)) el === by ? hide() : show(el); });
  document.addEventListener('pointerover', e => {
    if (e.pointerType === 'touch') return;
    const el = at(e);
    if (!el && pressed(by)) return;
    if (el && el !== by) { clearTimeout(clock); clock = setTimeout(show, Date.now() - last < 300 || by ? 0 : 350, el); }
    if (!el && by !== document.activeElement) hide(); else if (!el) clearTimeout(clock);
  });
  document.addEventListener('focusin', e => { const el = at(e); if (el?.matches(':focus-visible')) show(el); else if (!pressed(by) || of(e) !== by) hide(); });
  document.addEventListener('focusout', () => hide());
  document.addEventListener('keydown', e => { if (e.key === 'Escape') hide(); });
  document.addEventListener('pointerdown', e => { if (pressed(by) && of(e) === by) return; if (e.pointerType === 'touch') { hide(); const el = at(e); if (el) clock = setTimeout(show, 450, el); } else hide(); });
  document.addEventListener('pointercancel', () => clearTimeout(clock));
  document.addEventListener('pointerup', e => { if (e.pointerType === 'touch') { clearTimeout(clock); if (by && !pressed(by)) clock = setTimeout(hide, 2500); } });
})();
