(() => {
  const { $, $$, say, copy, choose } = window.Sutra;
  const STATES = ['default', 'hover', 'filled', 'open', 'error', 'disabled'];
  const ONE = { label: 'When are you coming?', help: 'We keep your table for 15 minutes', hint: 'Choose a day', wrong: 'Choose a day' };
  const RANGE = { label: 'How long are you staying?', help: 'Breakfast is on us', hint: 'Choose your days', wrong: 'Choose your days' };
  const title = s => s[0].toUpperCase() + s.slice(1);
  const escape = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  // A day some days from now, written 2026-12-26.
  const day = n => { const d = new Date(); d.setDate(d.getDate() + n); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const month = n => { const d = new Date(); const m = new Date(d.getFullYear(), d.getMonth() + 1, 1); return `${m.getFullYear()}-${String(m.getMonth() + 1).padStart(2, '0')}-${String(n).padStart(2, '0')}`; };
  const field = ({ id, state, range, min, label, help, hint, wrong, value = '' }) => `<div class="field" data-date${range ? ' data-range' : ''}${min ? ' data-min="today"' : ''} data-required${state === 'hover' ? ' data-state="hover"' : ''}>
  <label class="field-label" for="${id}" id="${id}-label">${escape(label)}</label>
  <div class="field-box">
    <button type="button" class="field-input field-pick" id="${id}" aria-haspopup="dialog" aria-expanded="false"
      aria-labelledby="${id}-label ${id}-value" aria-describedby="${id}-help"${state === 'error' ? ' aria-invalid="true"' : ''}${state === 'disabled' ? ' disabled' : ''}><span class="field-value" id="${id}-value">${escape(hint)}</span></button>
    <svg class="field-icon" aria-hidden="true"><use href="#icon-calendar"/></svg>
    <input type="hidden" name="${id}"${value ? ` value="${value}"` : ''}>
  </div>
  <div class="field-foot">
    <span class="field-help" id="${id}-help">${escape(help)}</span>
    <span class="field-error" id="${id}-error"><svg aria-hidden="true"><use href="#icon-info"/></svg>${wrong}</span>
  </div>
</div>`;

  const peek = (el, years) => { el.field.open(true, true); if (years) el.field.look('years'); };
  const ALL = STATES.filter(s => s !== 'open').map(s => [title(s), field({ ...ONE, id: `all-${s}`, state: s, value: s === 'filled' ? day(2) : '' })]);
  const OPEN = [['One day, with past days blocked', { ...ONE, min: true, value: day(2) }], ['First and last day', { ...RANGE, range: true, value: `${month(9)}/${month(17)}` }], ['Choosing a year', { ...ONE, value: day(2) }]].map(([n, o], i) => [n, field({ ...o, id: `open-${i}` })]);
  // Storybook makes its stories from this line, and stops here.
  if (window.SutraStory) return window.SutraStory({ controls: [
    { kind: 'state', options: STATES }, { kind: 'toggle', id: 'range', label: 'Range' }, { kind: 'toggle', id: 'past', label: 'Block past' },
    { kind: 'text', id: 'label', label: 'Label', hint: v => (v.range ? RANGE : ONE).label }, { kind: 'text', id: 'help', label: 'Help text', hint: v => (v.range ? RANGE : ONE).help }, { kind: 'text', id: 'hint', label: 'Example text', hint: v => (v.range ? RANGE : ONE).hint },
  ], html: (v, id) => field({ ...v, id, min: v.past, wrong: (v.range ? RANGE : ONE).wrong, value: v.state !== 'filled' ? '' : v.range ? `${day(2)}/${day(6)}` : day(2) }),
  start: (root, v, part, name) => $$('.field', root).forEach(el => { window.SutraDate(el); if (part === 'open') peek(el, name === 'Choosing a year'); else if (v.state === 'open') el.field.open(true); }), examples: { all: ALL, open: OPEN } });

  // An empty box means its example text is used.
  const words = el => el.value.trim() || el.placeholder;
  const label = $('#label'), help = $('#help'), hint = $('#hint'), range = $('#range'), past = $('#past'), code = $('#code code');
  const kind = () => range.checked ? RANGE : ONE;
  const hints = () => { label.placeholder = kind().label; help.placeholder = kind().help; hint.placeholder = kind().hint; };
  hints();
  $('#live').innerHTML = field({ ...ONE, id: 'day' });
  const live = $('#live .field'), button = $('#day'), store = $('input[type=hidden]', live);
  window.SutraDate(live);
  let now = 'default';
  const choice = choose($('#state'), 'State', STATES.map(title), i => pick(STATES[i]), STATES.map(s => `<i class="dot" aria-hidden="true" data-dot="${s}"></i>`));

  function show(state) {
    now = state;
    choice(STATES.indexOf(state));
    $('.field-label', live).textContent = words(label);
    $('.field-help', live).textContent = words(help);
    $('.field-error', live).lastChild.textContent = kind().wrong;
    // Hover and an open calendar happen by themselves, so the code to copy leaves them out.
    code.textContent = field({ wrong: kind().wrong, id: 'day', state: ['error', 'disabled'].includes(state) ? state : '', range: range.checked, min: past.checked, label: words(label), help: words(help), hint: words(hint), value: store.value });
  }
  function pick(state) {
    if (state === 'hover') live.dataset.state = state; else delete live.dataset.state;
    live.field.open(false);
    button.disabled = state === 'disabled';
    live.field.set(state !== 'filled' ? [] : range.checked ? [day(2), day(6)] : day(2));
    live.field.mark(state === 'error');
    if (state === 'open') live.field.open(true);
    show(state);
  }
  // Using the preview moves the dropdown along with it.
  const follow = () => { delete live.dataset.state; show(button.disabled ? 'disabled' : live.hasAttribute('data-open') ? 'open' : button.getAttribute('aria-invalid') === 'true' ? 'error' : store.value ? 'filled' : 'default'); };
  live.addEventListener('date:open', follow);
  live.addEventListener('date:change', follow);
  const change = () => {
    live.toggleAttribute('data-range', range.checked);
    if (past.checked) live.dataset.min = 'today'; else delete live.dataset.min;
    hints();
    live.dataset.hint = words(hint);
    live.field.start();
    pick(now === 'open' ? 'default' : now);
  };
  [range, past].forEach(el => el.addEventListener('input', change));
  hint.addEventListener('input', () => { live.dataset.hint = words(hint); if (now === 'filled') pick('default'); else { live.field.start(); show(now); } });
  [label, help].forEach(el => el.addEventListener('input', () => show(now)));
  $('#code').addEventListener('click', async () => say(await copy(code.textContent) ? 'Copied the code' : 'Copy was blocked. Select the text and copy it instead.'));
  pick('default');

  $('#all').innerHTML = ALL.map(([n, el]) => `<div><span>${n}</span>${el}</div>`).join('');
  $('#open').innerHTML = OPEN.map(([n, el]) => `<div class="held tall"><span>${n}</span>${el}</div>`).join('');
  $$('#all .field, #open .field').forEach(window.SutraDate);
  $$('#open .field').forEach((el, i) => peek(el, i === 2));
})();
