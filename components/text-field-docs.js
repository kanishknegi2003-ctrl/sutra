(() => {
  const { $, $$, say, copy, choose } = window.Sutra;
  const STATES = ['default', 'hover', 'filled', 'focused', 'error', 'disabled'];
  const NAME = 'Asha Rao', WRONG = 'Enter your full name';
  const title = s => s[0].toUpperCase() + s.slice(1);
  const escape = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const control = ({ id, state, value = '', many, max, secret, hint = NAME, auto = ' autocomplete="name"' }) => {
    const rest = `id="${id}"${many ? ' rows="3"' : ` type="${secret ? 'password' : 'text'}"${auto}`} placeholder="${escape(hint)}"${max ? ` maxlength="${max}"` : ''}
      aria-describedby="${id}-${state === 'error' ? 'error' : 'help'}"${state === 'error' ? ' aria-invalid="true"' : ''} required${state === 'disabled' ? ' disabled' : ''}`;
    return many ? `<textarea class="field-input" ${rest}>${escape(value)}</textarea>` : `<input class="field-input" ${rest}${value ? ` value="${escape(value)}"` : ''}>`;
  };
  const field = o => `<div class="field" data-text${['hover', 'focused'].includes(o.state) ? ` data-state="${o.state}"` : ''}>
  <label class="field-label" for="${o.id}">${escape(o.label)}</label>
  <div class="field-box">${o.left ? '\n    <svg class="field-icon" aria-hidden="true"><use href="#icon-person"/></svg>' : ''}
    ${control(o)}${o.right ? '\n    <button type="button" class="field-eye" aria-label="Hide text"><svg aria-hidden="true"><use href="#icon-eye"/></svg></button>' : ''}
  </div>
  <div class="field-foot">
    <span class="field-help" id="${o.id}-help">${escape(o.help)}</span>
    <span class="field-error" id="${o.id}-error"><svg aria-hidden="true"><use href="#icon-info"/></svg>${WRONG}</span>${o.count ? '\n    <span class="field-count" aria-hidden="true"></span>' : ''}
  </div>
</div>`;

  const note = { many: true, label: 'Delivery note', help: 'Anything the rider should know', hint: 'Leave it with the guard', max: 120, count: true };
  const ALL = STATES.map(s => [title(s), field({ id: `all-${s}`, label: 'Your full name', help: 'The name on your coffee', state: s, value: s === 'filled' ? NAME : '' })]);
  const LINES = [['Empty', ''], ['Filled', 'Please leave it with the guard at gate 2.'], ['Grown', 'Please leave it with the guard at gate 2. The lift is being repaired, so call me if the stairs are closed too.']]
    .map(([n, value], i) => [n, field({ ...note, id: `lines-${i}`, value })]);
  const ICONS = [
    ['Left icon', { label: 'Your full name', help: 'The name on your coffee', value: NAME, left: true }],
    ['Right icon', { label: 'Password', help: 'At least 8 characters', value: 'chai-at-4pm', hint: 'Password', auto: ' autocomplete="off"', secret: true, right: true }],
    ['Both', { label: 'Username', help: 'Only you can see this', value: 'asha.rao', auto: ' autocomplete="off"', left: true, right: true }]
  ].map(([n, o], i) => [n, field({ ...o, id: `icons-${i}` })]);
  // Storybook makes its stories from this line, and stops here.
  if (window.SutraStory) return window.SutraStory({ controls: [
    { kind: 'state', options: STATES }, { kind: 'toggle', id: 'many', label: 'Many lines' }, { kind: 'toggle', id: 'count', label: 'Count' }, { kind: 'toggle', id: 'left', label: 'Left icon' }, { kind: 'toggle', id: 'right', label: 'Right icon' },
    { kind: 'text', id: 'label', label: 'Label', hint: 'Your full name' }, { kind: 'text', id: 'help', label: 'Help text', hint: 'The name on your coffee' },
  ], html: (v, id) => field({ ...v, id, max: v.count && (v.many ? 120 : 40), value: v.state === 'filled' ? NAME : '' }), start: root => $$('.field', root).forEach(window.SutraText), examples: { all: ALL, lines: LINES, icons: ICONS } });

  // An empty box means its example text is used.
  const words = el => el.value.trim() || el.placeholder;
  const label = $('#label'), help = $('#help'), many = $('#many'), counted = $('#counted'), left = $('#left'), right = $('#right'), code = $('#code code');
  const max = () => many.checked ? 120 : 40;
  $('#live').innerHTML = field({ id: 'name', label: words(label), help: words(help), max: 40, count: true, left: true, right: true });
  const live = $('#live .field'), count = $('.field-count', live), person = $('.field-icon', live), eye = $('.field-eye', live);
  window.SutraText(live);
  let input = $('#name'), now = 'default';
  const choice = choose($('#state'), 'State', STATES.map(title), i => pick(STATES[i]), STATES.map(s => `<i class="dot" aria-hidden="true" data-dot="${s}"></i>`));

  function show(state) {
    now = state;
    choice(STATES.indexOf(state));
    $('.field-label', live).textContent = words(label);
    $('.field-help', live).textContent = words(help);
    count.classList.toggle('off', !counted.checked);
    person.classList.toggle('off', !left.checked);
    eye.classList.toggle('off', !right.checked);
    // Hover and focus happen by themselves, so the code to copy leaves them out.
    code.textContent = field({ id: 'name', label: words(label), help: words(help), state: ['hover', 'focused'].includes(state) ? 'default' : state, value: many.checked ? '' : input.value, many: many.checked, max: counted.checked && max(), count: counted.checked, left: left.checked, right: right.checked });
  }
  function pick(state) {
    if (['hover', 'focused'].includes(state)) live.dataset.state = state; else delete live.dataset.state;
    input.value = state === 'filled' ? NAME : '';
    input.disabled = eye.disabled = state === 'disabled';
    live.field.mark(state === 'error');
    live.field.fit();
    show(state);
  }
  // Typing in the preview moves the dropdown along with it.
  const follow = () => {
    delete live.dataset.state;
    show(input.getAttribute('aria-invalid') === 'true' ? 'error' : document.activeElement === input ? 'focused' : input.value ? 'filled' : 'default');
  };
  const listen = () => input.addEventListener('focus', follow);
  // The text stays when the field changes between one line and many.
  many.addEventListener('input', () => {
    const old = input, value = many.checked ? old.value : old.value.replace(/\s*\n\s*/g, ' ').slice(0, 40);
    old.insertAdjacentHTML('afterend', control({ id: 'name', state: now, many: many.checked, max: max() }));
    old.remove();
    input = $('#name');
    input.value = value;
    live.field.start();
    listen();
    show(now);
  });
  live.addEventListener('text:change', follow);
  listen();
  // With nothing typed there is nothing to hide, so the eye arrives with a name in the field.
  right.addEventListener('input', () => { if (!right.checked) live.field.hide(false); else if (!input.value && ['default', 'hover'].includes(now)) pick('filled'); });
  [label, help, counted, left, right].forEach(el => el.addEventListener('input', () => show(now)));
  $('#code').addEventListener('click', async () => say(await copy(code.textContent) ? 'Copied the code' : 'Copy was blocked. Select the text and copy it instead.'));
  pick('default');

  $('#all').innerHTML = ALL.map(([n, el]) => `<div><span>${n}</span>${el}</div>`).join('');
  $('#lines').innerHTML = LINES.map(([n, el]) => `<div><span>${n}</span>${el}</div>`).join('');
  $('#icons').innerHTML = ICONS.map(([n, el]) => `<div><span>${n}</span>${el}</div>`).join('');
  $$('#all .field, #lines .field, #icons .field').forEach(window.SutraText);
})();
