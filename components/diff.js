/* Diff behaviour. Each .su-change holds a <del> with the old words and an <ins> with the new ones. Press one to go to it, then say yes or no.
   Events: "changes:answer" with { yes, change } for each one, and "changes:done" with { text } when all have an answer. */
(() => {
  const all = el => [...el.querySelectorAll('.su-change')], open = el => all(el).filter(c => !c.dataset.is), tell = (el, type, detail) => el.dispatchEvent(new CustomEvent(type, { bubbles: true, detail }));
  const text = el => { const c = el.querySelector('.su-changes-text').cloneNode(true); c.querySelectorAll('.su-change').forEach(x => x.replaceWith(x.querySelector(x.dataset.is === 'no' ? 'del' : 'ins')?.textContent ?? '')); return c.textContent.replace(/ {2,}/g, ' ').trim(); };
  function go(el, to) {
    const list = all(el), left = open(el), n = el.querySelector('[data-roll]');
    list.forEach(c => c.setAttribute('aria-current', c === to));
    if (to) { n.dataset.roll = `${list.indexOf(to) + 1} of ${list.length}`; window.SutraParts.rolls(el); }
    el.querySelectorAll('.su-changes-foot [data-for]').forEach(s => s.toggleAttribute('data-off', (s.dataset.for === 'done') !== !left.length));
  }
  const now = el => el.querySelector('.su-change[aria-current=true]:not([data-is])') || open(el)[0];
  function answer(el, list, yes) {
    const last = list.at(-1);
    list.forEach(c => { c.dataset.is = yes ? 'yes' : 'no'; c.tabIndex = -1; tell(el, 'changes:answer', { yes, change: c }); });
    const left = open(el), next = left.find(c => last.compareDocumentPosition(c) & 4) || left[0];
    go(el, next);
    if (!next) { tell(el, 'changes:done', { text: text(el) }); if (document.activeElement?.closest('.su-changes') === el) requestAnimationFrame(() => el.querySelector('[data-back]').focus({ preventScroll: true })); }
  }
  document.addEventListener('click', e => {
    const el = e.target.closest?.('.su-changes'), c = e.target.closest?.('.su-change'), b = e.target.closest?.('button');
    if (!el) return;
    if (c && !c.dataset.is) go(el, c);
    if (!b) return;
    const d = b.dataset, left = open(el);
    if (d.step) go(el, left[(left.indexOf(now(el)) + +d.step + left.length) % left.length]);
    if (d.yes !== undefined) answer(el, [now(el)], true);
    if (d.no !== undefined) answer(el, [now(el)], false);
    if (d.all !== undefined) answer(el, left, true);
    if (d.back !== undefined) { all(el).forEach(x => { delete x.dataset.is; x.tabIndex = 0; }); go(el, all(el)[0]); if (b.matches(':focus-visible')) el.querySelector('[data-yes]').focus(); }
  });
  document.addEventListener('keydown', e => { const c = e.target.closest?.('.su-change'); if (c && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); go(c.closest('.su-changes'), c); c.closest('.su-changes').querySelector('[data-yes]').focus(); } });
  window.SutraChanges = { text };
})();
