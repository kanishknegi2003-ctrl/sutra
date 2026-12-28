/* Queue behaviour. SutraQueue.add(el, 'More raita') puts something at the end, and SutraQueue.next(el) takes the first one out and gives you its words.
   Event: "queue:change" with { items } after every change. */
(() => {
  const { make, safe, icon, calm } = window.SutraAI, EASE = 'cubic-bezier(.3,.9,.3,1)';
  const row = t => `<li><i></i><span>${safe(t)}</span><button type="button" class="su-x" data-first aria-label="Do this next">${icon('up')}</button><button type="button" class="su-x" data-out aria-label="Take it out">${icon('close')}</button></li>`;
  const live = el => [...el.querySelectorAll('li:not([inert])')], words = li => li.querySelector('span').textContent;
  function changed(el) { const items = live(el).map(words); el.querySelector('[data-count]').textContent = items.length ? `${items.length} waiting` : 'Nothing waiting'; el.dispatchEvent(new CustomEvent('queue:change', { bubbles: true, detail: { items } })); }
  // Everything slides from where it was to where it is now.
  function move(el, change) { const was = new Map(live(el).map(li => [li, li.offsetTop])); change(); if (!calm.matches) live(el).forEach(li => { const by = (was.get(li) ?? li.offsetTop) - li.offsetTop; if (by) li.animate([{ transform: `translateY(${by}px)` }, { transform: 'none' }], { duration: 350, easing: EASE }); }); }
  const out = li => { const el = li.closest('.su-queue'), t = words(li); window.SutraParts.leave(li); li.inert = true; changed(el); return t; };
  document.addEventListener('click', e => {
    const b = e.target.closest?.('.su-queue :is([data-first],[data-out])'), li = b?.closest('li');
    if (!li) return;
    const el = li.closest('.su-queue'), next = li.nextElementSibling || li.previousElementSibling;
    if (b.matches('[data-out]')) { out(li); if (b.matches(':focus-visible')) next?.querySelector('[data-out]').focus(); }
    else { move(el, () => li.parentElement.prepend(li)); li.querySelector('[data-out]').focus({ preventScroll: true }); changed(el); }
  });
  window.SutraQueue = { row, next: el => { const li = live(el)[0]; return li && out(li); }, add(el, t) { const li = make(row(t)); el.querySelector('ol').append(li); if (!calm.matches) li.animate([{ height: 0, paddingBlock: 0, opacity: 0, overflow: 'hidden' }, { height: `${li.offsetHeight}px`, overflow: 'hidden' }], { duration: 300, easing: EASE }); changed(el); } };
})();
