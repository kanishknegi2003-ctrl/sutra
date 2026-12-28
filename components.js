/* The search on the Components overview. It looks at the names, other names for the same thing (data-words) and the groups.
   Only when that finds nothing, it looks at the descriptions. Enter opens the first one. */
(() => {
  const { $, $$, swap, still } = window.Sutra;
  const field = $('.finder .field'), input = $('#find'), found = $('#found'), none = $('#none'), kinds = $$('.kind');
  if (!field) return;
  const words = s => s.toLowerCase().normalize('NFKD').split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  const cards = kinds.flatMap(kind => $$('.card', kind).map(el => {
    const names = words(`${$('.body h3', el).textContent} ${el.dataset.words} ${$('h2', kind).textContent}`);
    return { el, kind, title: words($('.body h3', el).textContent), names, all: [...names, ...words($('.body p', el).textContent)] };
  }));
  const fits = (list, ask) => ask.every(a => list.some(w => w.startsWith(a)));
  let shown = cards, last = '';
  function find(text) {
    const ask = words(text), key = ask.join(' ');
    if (key === last) return;
    last = key;
    shown = cards.filter(c => fits(c.names, ask));
    if (!shown.length) shown = cards.filter(c => fits(c.all, ask));
    // Everything in view slides from where it was to where it is now, and what is new fades in.
    const moving = [...cards.map(c => c.el), ...kinds.map(k => $('h2', k))], inView = r => r.height && r.bottom > 0 && r.top < innerHeight;
    const was = still.matches ? null : new Map(moving.map(el => [el, el.getBoundingClientRect()]));
    cards.forEach(c => { c.el.hidden = !shown.includes(c); });
    kinds.forEach(k => { k.hidden = !shown.some(c => c.kind === k); });
    none.hidden = shown.length > 0;
    if (!shown.length) $('p', none).textContent = `We don’t serve “${text.trim()}” yet. Try another word.`;
    swap(found, !key ? `${cards.length} components` : shown.length === 1 ? '1 component' : `${shown.length} components`);
    if (!was) return;
    moving.map(el => [el, was.get(el), el.getBoundingClientRect()]).forEach(([el, a, b]) => {
      if (!inView(b)) return;
      if (!inView(a)) el.animate({ opacity: [0, 1], transform: ['translateY(8px)', 'none'] }, { duration: 300, easing: 'ease-out' });
      else if (a.left !== b.left || a.top !== b.top) el.animate({ transform: [`translate(${a.left - b.left}px,${a.top - b.top}px)`, 'none'] }, { duration: 400, easing: 'cubic-bezier(.3,.9,.3,1)' });
    });
    if (!shown.length) none.animate({ opacity: [0, 1] }, { duration: 300 });
  }
  input.addEventListener('input', () => find(input.value));
  field.addEventListener('search:go', () => {
    // A name that starts with what was typed comes before other matches.
    const ask = words(input.value), best = shown.find(c => ask.every((a, i) => c.title[i]?.startsWith(a))) || shown[0];
    if (words(input.value).join(' ') !== last) return find(input.value); // a suggestion was taken
    if (best) $('.cover', best.el).click();
  });
  input.addEventListener('keydown', e => { if (e.key === 'Escape' && input.value) { e.preventDefault(); $('.field-clear', field).click(); } });
  $('button', none).addEventListener('click', () => { input.value = ''; input.dispatchEvent(new Event('input', { bubbles: true })); input.focus(); });
  // The words stay with this step of the browser's history, so Back from a component shows the same search again.
  input.addEventListener('input', () => { try { history.replaceState({ ...history.state, find: input.value }, ''); } catch {} });
  const before = history.state?.find;
  if (before && !input.value) input.value = before;
  if (input.value) input.dispatchEvent(new Event('input', { bubbles: true }));
})();
