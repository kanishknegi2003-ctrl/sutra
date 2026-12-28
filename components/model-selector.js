/* Model selector behaviour. Needs float.js. The button opens the list, a press or Enter picks, and Escape or a press outside closes it.
   Event: "model:change" with { value }. */
(() => {
  let free;
  const btn = list => list.closest('.su-model').querySelector('.btn');
  const of = e => e.target.closest?.('.su-model');
  document.addEventListener('click', e => {
    const b = e.target.closest?.('.su-model>.btn');
    if (b) { const list = b.parentElement.querySelector('.su-model-list'); if (b.wasOpen) list.hidePopover?.(); else list.showPopover(); return; }
    // A mouse press picks and closes. The arrow keys only pick, and they have no pointer.
    if (e.target.matches?.('.su-model-list input') && e.detail) setTimeout(() => e.target.closest('.su-model-list').hidePopover(), 180);
  });
  // A press on the button closes the list by itself first, so remember how it was.
  document.addEventListener('pointerdown', e => { const b = e.target.closest?.('.su-model>.btn'); if (b) b.wasOpen = b.getAttribute('aria-expanded') === 'true'; }, true);
  document.addEventListener('keydown', e => {
    const el = of(e);
    if (!el) return;
    if (e.target.matches('.btn')) e.target.wasOpen = e.target.getAttribute('aria-expanded') === 'true';
    if (e.target.matches('.btn') && e.key === 'ArrowDown') { e.preventDefault(); el.querySelector('.su-model-list').showPopover(); }
    if (e.target.matches('input') && e.key === 'Enter') { e.preventDefault(); el.querySelector('.su-model-list').hidePopover(); btn(e.target).focus(); }
  });
  document.addEventListener('toggle', e => {
    const list = e.target;
    if (!list.matches?.('.su-model-list')) return;
    const open = e.newState === 'open', b = btn(list);
    b.setAttribute('aria-expanded', open);
    free?.(); free = null;
    if (open) { free = window.SutraFloat(list, b, { side: 'bottom', align: 'start', gap: 8 }); (list.querySelector(':checked') || list.querySelector('input')).focus({ preventScroll: true }); }
  }, true);
  document.addEventListener('change', e => {
    const el = of(e);
    if (!el || !e.target.matches('.su-model-list input')) return;
    el.querySelector('.btn .lab').textContent = e.target.closest('.su-item').querySelector('[data-name]').textContent;
    el.dispatchEvent(new CustomEvent('model:change', { bubbles: true, detail: { value: e.target.value } }));
  });
})();
