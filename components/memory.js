/* Memory behaviour. A button with data-forget takes a row away. For five seconds it can be undone, and then "memory:forget" with { id } tells you to delete it for real.
   "memory:on" with { on } when remembering is turned on or off. SutraMemory.add(el, html) puts something new on top. */
(() => {
  const clocks = new WeakMap(), tell = (el, type, detail) => el.dispatchEvent(new CustomEvent(type, { bubbles: true, detail }));
  const count = el => { const n = el.querySelectorAll('.su-memory-list li:not([data-gone])').length, s = el.querySelector('[data-count]'); if (s) s.textContent = n ? `${n} thing${n === 1 ? '' : 's'} I know about you` : 'We have just met'; };
  function wait(li) { clearTimeout(clocks.get(li)); clocks.set(li, setTimeout(() => { if (li.matches(':focus-within,:hover')) return wait(li); const el = li.closest('.su-memory'); if (!el) return; tell(el, 'memory:forget', { id: li.dataset.id }); window.SutraParts.leave(li); }, 5000)); }
  document.addEventListener('click', e => {
    const b = e.target.closest?.('.su-memory :is([data-forget],[data-keep])'), li = b?.closest('li');
    if (!li) return;
    const gone = b.matches('[data-forget]'), key = b.matches(':focus-visible');
    li.toggleAttribute('data-gone', gone);
    if (gone) wait(li); else clearTimeout(clocks.get(li));
    count(li.closest('.su-memory'));
    if (key) requestAnimationFrame(() => li.querySelector(gone ? '[data-keep]' : '[data-forget]').focus());
  });
  document.addEventListener('change', e => { const el = e.target.closest?.('.su-memory'); if (!el || !e.target.matches('.flip input')) return; el.querySelector('.su-memory-list').inert = !e.target.checked; tell(el, 'memory:on', { on: e.target.checked }); });
  window.SutraMemory = { count, add(el, html) { const li = window.SutraAI.make(html), list = el.querySelector('.su-memory-list'); li.dataset.new = ''; list.prepend(li); if (!window.SutraAI.calm.matches) li.animate([{ height: 0, opacity: 0, overflow: 'hidden' }, { height: `${li.offsetHeight}px`, opacity: 1, overflow: 'hidden' }], { duration: 350, easing: 'cubic-bezier(.3,.9,.3,1)' }); count(el); } };
})();
