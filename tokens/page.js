/* The Tokens page: a press on a row copies that token, the button copies the whole file. On Component tokens there is a search, and a button that copies one component. The rows and files are made by tools/tokens.py. */
(() => {
  const { $, $$, say, copy, swap, still } = window.Sutra, list = $('#token-list'), files = $('#token-files');
  if (!list) return;
  const blocked = 'Copy was blocked. Select the text and copy it instead.';
  // One component out of the file that is chosen above: its part of the CSS, or its part of the JSON.
  const one = id => {
    if (now()) return JSON.stringify({ [id]: JSON.parse(panels[1].textContent)[id] }, null, 2);
    return `:root {\n${$$(`#list-${id} .token code`).map(el => panels[0].textContent.match(new RegExp(`^  --su-${el.textContent.replaceAll('.', '-')}: .+$`, 'm'))[0]).join('\n')}\n}`;
  };
  list.addEventListener('click', async e => {
    const id = e.target.closest('[data-one]')?.dataset.one;
    if (id) return say(await copy(one(id)) ? `Copied the ${['CSS', 'JSON'][now()]} of ${$(`[aria-controls=list-${id}] > span`).firstChild.textContent.trim()}` : blocked);
    const row = e.target.closest('.token');
    if (row) say(await copy(row.dataset.token) ? `Copied ${row.dataset.token}` : blocked);
  });
  const panels = $$('.token-code pre'), now = () => +$('input:checked', files).value;
  const show = () => panels.forEach((el, i) => el.classList.toggle('on', i === now()));
  files.addEventListener('input', show);
  show();
  $('#token-copy').addEventListener('click', async () => say(await copy(panels[now()].textContent) ? `Copied the ${['CSS', 'JSON'][now()]}` : blocked));

  // The search of Component tokens: names, other names for the same thing, and the groups.
  const input = $('#find'), none = $('#none'), found = $('#found');
  if (!input) return;
  const words = s => s.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean), kinds = $$('.token-kind', list);
  const parts = $$('[data-name]', list).map(el => ({ el, words: words(el.dataset.name) }));
  let last = '';
  function find() {
    const ask = words(input.value), key = ask.join(' ');
    if (key === last) return;
    last = key;
    const moving = [...parts.map(p => p.el), ...kinds.map(k => $('h2', k))], was = moving.map(el => el.getBoundingClientRect()), inView = r => r.height && r.bottom > 0 && r.top < innerHeight;
    let shown = 0;
    parts.forEach(p => { p.el.hidden = !ask.every(a => p.words.some(w => w.startsWith(a))); shown += !p.el.hidden; });
    kinds.forEach(k => { k.hidden = !$('[data-name]:not([hidden])', k); });
    none.hidden = shown > 0;
    if (!shown) $('p', none).textContent = `We don’t serve “${input.value.trim()}” yet. Try another word.`;
    swap(found, shown === 1 ? '1 component' : `${shown} components`);
    if (still.matches) return;
    // What stays slides to its place, and what is new fades in.
    moving.forEach((el, i) => {
      const a = was[i], b = el.getBoundingClientRect();
      if (!inView(b)) return;
      if (!inView(a)) el.animate({ opacity: [0, 1] }, { duration: 250, easing: 'ease' });
      else if (a.top !== b.top) el.animate({ transform: [`translateY(${a.top - b.top}px)`, 'none'] }, { duration: 400, easing: 'cubic-bezier(.3,.9,.3,1)' });
    });
    if (!shown) none.animate({ opacity: [0, 1] }, { duration: 250 });
  }
  input.addEventListener('input', find);
  $('button', none).addEventListener('click', () => { input.value = ''; input.dispatchEvent(new Event('input', { bubbles: true })); input.focus(); });
  if (input.value) find();
})();
