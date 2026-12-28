/* Pagination behaviour. <nav class="su-pages" data-page="3" data-total="12"> fills itself. data-look="short" shows "3 of 12".
   SutraPages(element, 5) goes to a page from code. Event: "page:change" with { page }. Below 330px wide it shows five numbers instead of seven. */
(() => {
  const pic = id => `<svg aria-hidden="true"><use href="#icon-${id}"/></svg>`;
  const slots = (n, at, many) => {
    if (n <= many) return Array.from({ length: n }, (_, i) => i + 1);
    const edge = many - 2, side = (many - 5) / 2;
    if (at < edge) return [...Array.from({ length: edge }, (_, i) => i + 1), 0, n];
    if (at > n - edge + 1) return [1, 0, ...Array.from({ length: edge }, (_, i) => n - edge + 1 + i)];
    return [1, 0, ...Array.from({ length: side * 2 + 1 }, (_, i) => at - side + i), 0, n];
  };
  function draw(el, page = +el.dataset.page || 1) {
    const total = +el.dataset.total || 1, st = el.dataset.show;
    page = Math.min(total, Math.max(1, page));
    el.dataset.page = page;
    if (!el.hasAttribute('aria-label')) el.setAttribute('aria-label', 'Pages');
    const held = el.contains(document.activeElement) && document.activeElement.dataset.go;
    const arrow = (go, name, icon, off) => `<button type="button" class="su-page" data-go="${go}" aria-label="${name}"${off ? ' aria-disabled="true"' : ''}>${pic(icon)}</button>`;
    const next = document.createElement('div');
    next.innerHTML = arrow('back', 'Previous page', 'chevron_left', page === 1) + (el.dataset.look === 'short' ? `<span aria-live="polite">${page} of ${total}</span>` : slots(total, page, el.clientWidth && el.clientWidth < 330 ? 5 : 7).map((n, i) => n ? `<button type="button" class="su-page" data-go="${n}" aria-label="Page ${n}"${n === page ? ' aria-current="page"' : ''}${st && n === page + (st === 'hover') ? ` data-state="${st}"` : ''}>${n}</button>` : '<i aria-hidden="true">…</i>').join('')) + arrow('on', 'Next page', 'chevron_right', page === total);
    // Boxes that stay keep their place, so the colour fades from one number to the next.
    const a = [...el.children], b = [...next.children];
    if (a.length === b.length) a.forEach((n, i) => { if (n.nodeName !== b[i].nodeName) n.replaceWith(b[i]); else { [...n.attributes].forEach(t => b[i].hasAttribute(t.name) || n.removeAttribute(t.name)); [...b[i].attributes].forEach(t => n.setAttribute(t.name, t.value)); if (n.innerHTML !== b[i].innerHTML) n.innerHTML = b[i].innerHTML; } });
    else el.replaceChildren(...b);
    // The focus stays on the page you chose, even if it moved to another box.
    if (held && !['back', 'on'].includes(held)) el.querySelector('[aria-current]')?.focus({ preventScroll: true });
  }
  document.addEventListener('click', e => {
    const b = e.target.closest?.('.su-pages [data-go]');
    if (!b || b.getAttribute('aria-disabled') === 'true') return;
    const el = b.closest('.su-pages'), old = +el.dataset.page, go = b.dataset.go;
    b.focus({ preventScroll: true });
    draw(el, go === 'back' ? old - 1 : go === 'on' ? old + 1 : +go);
    if (+el.dataset.page !== old) el.dispatchEvent(new CustomEvent('page:change', { bubbles: true, detail: { page: +el.dataset.page } }));
  });
  const all = root => root.querySelectorAll('.su-pages').forEach(el => draw(el));
  all(document);
  addEventListener('resize', () => all(document));
  window.SutraPages = draw;
  window.SutraPagesAll = all;
})();
