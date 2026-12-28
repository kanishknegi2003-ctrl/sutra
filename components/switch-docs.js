(() => {
  const { $, $$, say, copy, choose, segment } = window.Sutra;
  const STATES = ['default', 'hover', 'focused', 'loading', 'error', 'disabled'];
  const ONE = { label: 'Do not disturb', more: 'Except for food deliveries', wrong: 'That didn’t save. Try again' };
  const LIST = { title: 'Notifications', wrong: ONE.wrong, rows: [['Order updates', 'Where is my food?', true], ['Offers and discounts', 'Bad news for your savings', false], ['Live rider location', 'Watch the scooter get lost', true]] };
  const title = s => s[0].toUpperCase() + s.slice(1);
  const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const escape = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const row = ({ name, label, more, on, state, pad = '  ' }) => `${pad}<label class="flip"${['hover', 'focused'].includes(state) ? ` data-state="${state}"` : ''}>
${pad}  <input type="checkbox" role="switch" name="${name}"${on ? ' checked' : ''}${state === 'error' ? ' aria-invalid="true"' : ''}${state === 'loading' ? ' aria-busy="true"' : ''}${state === 'off' ? ' disabled' : ''}>
${pad}  <span class="flip-text">${escape(label)}${more ? `<small>${escape(more)}</small>` : ''}</span>
${pad}  <span class="flip-track"><span class="flip-knob"></span></span>
${pad}</label>`;
  const foot = (id, wrong) => `  <div class="field-foot">
    <span class="field-error" id="${id}-error"><svg aria-hidden="true"><use href="#icon-info"/></svg>${wrong}</span>
  </div>`;
  const open = ({ cards, first, state }) => `<div class="field" data-flips${cards ? ' data-cards' : ''}${first ? ' data-first' : ''}${state === 'disabled' ? ' data-disabled' : ''}>`;
  const one = o => `${open(o)}
  <div class="flips">
${row({ name: o.id, pad: '    ', ...o })}
  </div>
${foot(o.id, ONE.wrong)}
</div>`;
  const list = o => `${open(o)}
  <span class="field-label" id="${o.id}-label">${escape(LIST.title)}</span>
  <div class="flips" role="group" aria-labelledby="${o.id}-label">
${LIST.rows.map(([label, more, on], i) => row({ pad: '    ', name: `${o.id}-${slug(label)}`, label, more: o.more && more, on, state: o.states?.[i] })).join('\n')}
  </div>
${foot(o.id, LIST.wrong)}
</div>`;

  const ALL = [['Off', ''], ['On', '', true], ['Hover', 'hover'], ['Focused', 'focused'], ['Loading', 'loading', true], ['Error', 'error'], ['Disabled', 'disabled'], ['Disabled and on', 'disabled', true], ['With a second line', '', true, ONE.more]]
    .map(([n, s, v, m], i) => [n, one({ id: `all-${i}`, state: s, on: v, label: ONE.label, more: m })]);
  const WAYS = [['Rows', { more: true }], ['Cards', { more: true, cards: true }], ['Switch first', { first: true }], ['Cards, one loading', { cards: true, states: ['', '', 'loading'] }], ['Cards, one not saved', { more: true, cards: true, states: ['', 'error'] }], ['Cards, disabled', { more: true, cards: true, state: 'disabled' }]].map(([n, o], i) => [n, list({ ...o, id: `way-${i}` })]);
  // Storybook makes its stories from this line, and stops here.
  if (window.SutraStory) return window.SutraStory({ controls: [
    { kind: 'state', options: STATES }, { kind: 'toggle', id: 'on', label: 'On' }, { kind: 'toggle', id: 'cards', label: 'Card' }, { kind: 'toggle', id: 'extra', label: 'Second line' }, { kind: 'toggle', id: 'first', label: 'Switch first' },
    { kind: 'text', id: 'label', label: 'Label', hint: ONE.label }, { kind: 'text', id: 'more', label: 'Second line’s words', hint: ONE.more },
  ], html: (v, id) => one({ ...v, id, more: v.extra && v.more }), start: root => $$('.field', root).forEach(window.SutraFlips), examples: { all: ALL, ways: WAYS } });

  // An empty box means its example text is used.
  const words = el => el.value.trim() || el.placeholder;
  const label = $('#label'), more = $('#more'), extra = $('#extra'), cards = $('#cards'), first = $('#first'), code = $('#code code'), stage = $('#live');
  label.placeholder = ONE.label;
  more.placeholder = ONE.more;
  let state = 'default', on = false, ready = false;
  const html = s => one({ id: 'quiet', state: s, on, cards: cards.checked, first: first.checked, label: words(label), more: extra.checked && words(more) });
  stage.innerHTML = html('');
  const live = $('.field', stage), input = $('input', live);
  window.SutraFlips(live);
  const choice = choose($('#state'), 'State', STATES.map(title), i => { state = STATES[i]; apply(); }, STATES.map(s => `<i class="dot" aria-hidden="true" data-dot="${s}"></i>`));
  function apply() {
    const box = $('.flip', live);
    if (['hover', 'focused'].includes(state)) box.dataset.state = state; else delete box.dataset.state;
    live.toggleAttribute('data-disabled', state === 'disabled');
    input.disabled = state === 'disabled';
    input.checked = on;
    live.field.load(state === 'loading');
    live.field.mark(state === 'error');
    text();
    choice(STATES.indexOf(state));
  }
  function text() {
    $('.flip-text', live).innerHTML = `${escape(words(label))}${extra.checked ? `<small>${escape(words(more))}</small>` : ''}`;
    code.textContent = html(state === 'disabled' ? state : ''); // The other states happen by themselves.
  }
  // Moves the preview smoothly when its layout changes.
  function shape(change) {
    const before = stage.offsetHeight;
    change();
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    stage.animate([{ height: `${before}px` }, { height: `${stage.offsetHeight}px` }], { duration: 300, easing: 'cubic-bezier(.3,.9,.3,1)' });
    stage.animate([{ opacity: .2 }, { opacity: 1 }], { duration: 250, easing: 'ease-out' });
  }
  segment($('#on'), ['Off', 'On'], null, i => { on = !!i; if (ready) apply(); });
  ready = true;
  live.addEventListener('flips:change', e => {
    on = e.detail.on;
    state = 'default';
    $$('#on input')[+on].checked = true;
    apply();
  });
  [cards, first, extra].forEach(el => el.addEventListener('input', () => shape(() => {
    live.toggleAttribute('data-cards', cards.checked);
    live.toggleAttribute('data-first', first.checked);
    text();
  })));
  [label, more].forEach(el => el.addEventListener('input', text));
  $('#code').addEventListener('click', async () => say(await copy(code.textContent) ? 'Copied the code' : 'Copy was blocked. Select the text and copy it instead.'));
  apply();

  $('#all').innerHTML = ALL.map(([n, el]) => `<div><span>${n}</span>${el}</div>`).join('');
  $('#ways').innerHTML = WAYS.map(([n, el]) => `<div><span>${n}</span>${el}</div>`).join('');
  $$('#all .field, #ways .field').forEach(window.SutraFlips);
})();
