(() => {
  const { $, $$, say, copy, choose } = window.Sutra;
  const STATES = ['default', 'hover', 'filled', 'open', 'error', 'disabled'];
  const ONE = { label: 'How spicy?', help: 'You can change it later', hint: 'Choose one', wrong: 'Choose how spicy', options: ['Mild', 'Medium', 'Spicy', 'Extra spicy', 'Surprise me'], picked: ['Medium'] };
  const MANY = { label: 'Add extras', help: 'Choose as many as you like', hint: 'Choose extras', wrong: 'Choose at least one', options: ['Raita', 'Extra butter', 'Green chutney', 'Pickled onion', 'Papad'], picked: ['Raita', 'Extra butter'] };
  const title = s => s[0].toUpperCase() + s.slice(1);
  const escape = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const item = (o, picked, off) => `<li${picked.includes(o) ? ' aria-selected="true"' : ''}${off === o ? ' aria-disabled="true"' : ''}>${escape(o)}</li>`;
  const field = ({ id, state, many, icon, label, help, hint, wrong, options, picked = [], off }) => `<div class="field" data-select${many ? ' data-many-choices' : ''} data-required${state === 'hover' ? ' data-state="hover"' : ''}>
  <label class="field-label" for="${id}" id="${id}-label">${escape(label)}</label>
  <div class="field-box">${icon ? '\n    <svg class="field-icon" aria-hidden="true"><use href="#icon-food"/></svg>' : ''}
    <button type="button" class="field-input field-pick" id="${id}" role="combobox" aria-haspopup="listbox" aria-expanded="false"
      aria-controls="${id}-list" aria-labelledby="${id}-label ${id}-value" aria-describedby="${id}-help"${state === 'error' ? ' aria-invalid="true"' : ''}${state === 'disabled' ? ' disabled' : ''}><span class="field-value" id="${id}-value">${hint}</span></button>
    <svg class="field-arrow" aria-hidden="true"><use href="#icon-down"/></svg>
    <ul class="field-list" id="${id}-list" role="listbox" aria-labelledby="${id}-label">
      ${options.map(o => item(o, picked, off)).join('\n      ')}
    </ul>
    <input type="hidden" name="${id}">
  </div>
  <div class="field-foot">
    <span class="field-help" id="${id}-help">${escape(help)}</span>
    <span class="field-error" id="${id}-error"><svg aria-hidden="true"><use href="#icon-info"/></svg>${wrong}</span>
  </div>
</div>`;

  const peek = el => { el.setAttribute('data-open', ''); $$('li', el)[1].classList.add('at'); };
  const ALL = STATES.filter(s => s !== 'open').map(s => [title(s), field({ ...ONE, id: `all-${s}`, state: s, picked: s === 'filled' ? ONE.picked : [] })]);
  const OPEN = [['Choose one', { ...ONE }], ['Choose many', { ...MANY, many: true, off: 'Papad' }]].map(([n, o], i) => [n, field({ ...o, id: `open-${i}` })]);
  // Storybook makes its stories from this line, and stops here.
  if (window.SutraStory) return window.SutraStory({ controls: [
    { kind: 'state', options: STATES }, { kind: 'toggle', id: 'many', label: 'Many' }, { kind: 'toggle', id: 'left', label: 'Left icon' },
    { kind: 'text', id: 'label', label: 'Label', hint: v => (v.many ? MANY : ONE).label }, { kind: 'text', id: 'help', label: 'Help text', hint: v => (v.many ? MANY : ONE).help }, { kind: 'area', id: 'own', label: 'Options, one on each line', hint: v => (v.many ? MANY : ONE).options.join('\n') },
  ], html: (v, id) => { const k = v.many ? MANY : ONE, options = window.SutraKit.lines(v.own), known = k.picked.filter(p => options.includes(p)); return field({ ...k, id, state: v.state, many: v.many, icon: v.left, label: v.label, help: v.help, options, picked: v.state === 'filled' ? (known.length ? known : options.slice(0, 1)) : [] }); },
  start: (root, v, part) => $$('.field', root).forEach(el => { window.SutraSelect(el); if (part === 'open') peek(el); else if (v.state === 'open') el.field.open(true); }), examples: { all: ALL, open: OPEN } });

  // An empty box means its example text is used.
  const words = el => el.value.trim() || el.placeholder;
  const label = $('#label'), help = $('#help'), own = $('#own'), many = $('#many'), left = $('#left'), code = $('#code code');
  const kind = () => many.checked ? MANY : ONE;
  const options = () => [...new Set(words(own).split('\n').map(s => s.trim()).filter(Boolean))];
  const hints = () => { label.placeholder = kind().label; help.placeholder = kind().help; own.placeholder = kind().options.join('\n'); };
  hints();
  $('#live').innerHTML = field({ ...ONE, id: 'choice', icon: true });
  const live = $('#live .field'), button = $('#choice'), list = $('.field-list', live), icon = $('.field-icon', live);
  window.SutraSelect(live);
  let now = 'default';
  const choice = choose($('#state'), 'State', STATES.map(title), i => pick(STATES[i]), STATES.map(s => `<i class="dot" aria-hidden="true" data-dot="${s}"></i>`));
  const picked = () => $$('[aria-selected=true]', list).map(li => $('span', li).textContent);

  function show(state) {
    now = state;
    choice(STATES.indexOf(state));
    $('.field-label', live).textContent = words(label);
    $('.field-help', live).textContent = words(help);
    $('.field-error', live).lastChild.textContent = kind().wrong;
    icon.classList.toggle('off', !left.checked);
    // Hover and an open list happen by themselves, so the code to copy leaves them out.
    code.textContent = field({ ...kind(), id: 'choice', state: ['error', 'disabled'].includes(state) ? state : '', many: many.checked, icon: left.checked, label: words(label), help: words(help), options: options(), picked: picked() });
  }
  function pick(state) {
    if (state === 'hover') live.dataset.state = state; else delete live.dataset.state;
    button.disabled = state === 'disabled';
    const all = options(), wanted = kind().picked.filter(p => all.includes(p));
    live.field.set(state === 'filled' ? (wanted.length ? wanted : all.slice(0, 1)) : []);
    live.field.mark(state === 'error');
    if (state === 'open') { button.focus({ preventScroll: true }); live.field.open(true); } else live.field.open(false);
    show(state);
  }
  // Using the preview moves the dropdown along with it.
  const follow = () => { delete live.dataset.state; show(button.disabled ? 'disabled' : live.hasAttribute('data-open') ? 'open' : button.getAttribute('aria-invalid') === 'true' ? 'error' : picked().length ? 'filled' : 'default'); };
  live.addEventListener('select:open', follow);
  live.addEventListener('select:change', follow);
  const fill = () => { list.innerHTML = options().map(o => item(o, [])).join(''); live.field.start(); };
  many.addEventListener('input', () => {
    live.toggleAttribute('data-many-choices', many.checked);
    live.dataset.hint = kind().hint;
    hints();
    fill();
    pick(now === 'open' ? 'default' : now);
  });
  own.addEventListener('input', () => { fill(); pick(now === 'filled' ? now : 'default'); });
  [label, help, left].forEach(el => el.addEventListener('input', () => show(now)));
  $('#code').addEventListener('click', async () => say(await copy(code.textContent) ? 'Copied the code' : 'Copy was blocked. Select the text and copy it instead.'));
  pick('default');

  $('#all').innerHTML = ALL.map(([n, el]) => `<div><span>${n}</span>${el}</div>`).join('');
  $('#open').innerHTML = OPEN.map(([n, el]) => `<div class="held"><span>${n}</span>${el}</div>`).join('');
  $$('#all .field, #open .field').forEach(window.SutraSelect);
  $$('#open .field').forEach(peek);
})();
