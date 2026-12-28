/* Menu behaviour. Needs float.js.
   <button popovertarget="more">…</button> <div class="su-menu" id="more" popover role="menu"> with .su-menu-item buttons inside.
   data-side ("bottom", "top", "left", "right") and data-align ("start", "middle", "end") on the menu say where it goes.
   Items with role="menuitemcheckbox" stay open and get a tick. Event: "menu:pick" with { item, checked }. */
(() => {
  const items = m => [...m.querySelectorAll('.su-menu-item:not([aria-disabled=true])')], button = m => document.querySelector(`[popovertarget="${m.id}"]`);
  let free, typed = '', clock;
  document.addEventListener('beforetoggle', e => {
    const m = e.target, by = m.matches?.('.su-menu') && button(m);
    if (!by) return;
    by.setAttribute('aria-expanded', e.newState === 'open');
    if (e.newState === 'closed') { free?.(); free = null; }
  }, true);
  document.addEventListener('toggle', e => {
    const m = e.target;
    if (!m.matches?.('.su-menu') || e.newState !== 'open' || !button(m)) return;
    if (m.dataset.first !== 'none') (m.dataset.first === 'last' ? items(m).at(-1) : items(m)[0])?.focus({ preventScroll: true });
    delete m.dataset.first;
  }, true);
  // It is placed right after it opens and before it is drawn, so it never shows in the wrong place.
  document.addEventListener('click', e => {
    const by = e.target.closest?.('[popovertarget]'), m = by && document.getElementById(by.getAttribute('popovertarget'));
    if (m?.matches('.su-menu')) requestAnimationFrame(() => { if (m.matches(':popover-open')) { free?.(); free = window.SutraFloat(m, by, { side: m.dataset.side, align: m.dataset.align || 'start', gap: parseFloat(getComputedStyle(m).getPropertyValue('--menu-gap')) }); } });
    const item = e.target.closest?.('.su-menu-item'), menu = item?.closest('.su-menu');
    if (!menu || item.closest('[inert]')) return;
    if (item.getAttribute('aria-disabled') === 'true') return e.preventDefault();
    const tick = item.getAttribute('role') === 'menuitemcheckbox';
    if (tick) item.setAttribute('aria-checked', item.getAttribute('aria-checked') !== 'true');
    menu.dispatchEvent(new CustomEvent('menu:pick', { bubbles: true, detail: { item, checked: tick ? item.getAttribute('aria-checked') === 'true' : undefined } }));
    if (!tick && menu.popover) { menu.hidePopover(); button(menu)?.focus({ preventScroll: true }); }
  });
  document.addEventListener('keydown', e => {
    const by = e.target.closest?.('[popovertarget]'), m = e.target.closest?.('.su-menu');
    if (by && !m && ['ArrowDown', 'ArrowUp'].includes(e.key) && document.getElementById(by.getAttribute('popovertarget'))?.matches('.su-menu:not(:popover-open)')) { e.preventDefault(); document.getElementById(by.getAttribute('popovertarget')).dataset.first = e.key === 'ArrowUp' ? 'last' : ''; by.click(); return; }
    if (!m) return;
    const list = items(m), at = list.indexOf(document.activeElement), to = i => { e.preventDefault(); list[(i + list.length) % list.length]?.focus(); };
    if (e.key === 'ArrowDown') to(at + 1); else if (e.key === 'ArrowUp') to(at < 0 ? -1 : at - 1); else if (e.key === 'Home') to(0); else if (e.key === 'End') to(-1);
    else if (e.key === 'Tab') m.hidePopover();
    else if (e.key.length === 1 && /\S/.test(e.key) && !e.metaKey && !e.ctrlKey) {
      clearTimeout(clock); typed += e.key.toLowerCase(); clock = setTimeout(() => { typed = ''; }, 600);
      const hit = list.findIndex(i => i.textContent.trim().toLowerCase().startsWith(typed));
      if (hit >= 0) to(hit);
    }
  });
})();
