(() => {
  const { $, $$, say, copy, choose } = window.Sutra;
  const STATES = ['default', 'hover', 'chosen', 'focused', 'error', 'disabled'];
  const PAY = { label: 'How would you like to lose money?', help: 'Your wallet is safe for now', wrong: 'Pick one, it won’t lose itself', options: [['UPI', 'Gone in one tap'], ['Credit or debit card', 'Future you will pay'], ['Net banking', 'If you remember the password'], ['Cash on delivery', 'Say goodbye in person']] };
  const SHIP = { label: 'Delivery speed', help: 'Delivery days don’t include Sunday', wrong: 'Choose a delivery speed', options: [['Standard', '3 to 5 days', 'Free'], ['Express', '1 to 2 days', '₹99'], ['Same day', 'Order before noon', '₹199']] };
  const title = s => s[0].toUpperCase() + s.slice(1);
  const escape = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const field = ({ id, state, cards, more, label, help, wrong, options, picked, off }) => `<div class="field" data-radios data-required${cards ? ' data-cards' : ''}${state === 'disabled' ? ' data-disabled' : ''}>
  <span class="field-label" id="${id}-label">${escape(label)}</span>
  <div class="radios" role="radiogroup" aria-labelledby="${id}-label" aria-describedby="${id}-help"${state === 'error' ? ' aria-invalid="true"' : ''}>
${options.map(([name, second, end], i) => `    <label class="radio"${!i && ['hover', 'focused'].includes(state) ? ` data-state="${state}"` : ''}>
      <input type="radio" name="${id}" value="${escape(name)}"${picked === name ? ' checked' : ''}${off === name ? ' disabled' : ''}>
      <span class="radio-dot"></span>
      <span class="radio-text">${escape(name)}${more && second ? `<small>${escape(second)}</small>` : ''}</span>${end ? `\n      <span class="radio-end">${escape(end)}</span>` : ''}
    </label>`).join('\n')}
  </div>
  <div class="field-foot">
    <span class="field-help" id="${id}-help">${escape(help)}</span>
    <span class="field-error" id="${id}-error"><svg aria-hidden="true"><use href="#icon-info"/></svg>${escape(wrong)}</span>
  </div>
</div>`;

  const SMALL = { ...PAY, options: PAY.options.slice(0, 2) };
  const ALL = [...STATES.map(s => [title(s), { ...SMALL, state: s, picked: s === 'chosen' ? 'UPI' : '' }]), ['Disabled and chosen', { ...SMALL, state: 'disabled', picked: 'UPI' }], ['With second lines', { ...SMALL, more: true, picked: 'UPI' }], ['One switched off', { ...PAY, options: PAY.options.slice(2), picked: 'Net banking', off: 'Cash on delivery', help: 'Your cash gets to stay home' }]]
    .map(([n, o], i) => [n, field({ ...o, id: `all-${i}` })]);
  const WAYS = [['With a price', { ...SHIP, more: true, picked: 'Express' }], ['Only names', { ...PAY, picked: 'UPI' }], ['Nothing chosen yet', { ...SHIP, more: true, state: 'error' }], ['Hover', { ...SHIP, more: true, state: 'hover' }], ['Focused', { ...SHIP, more: true, state: 'focused' }], ['Disabled', { ...SHIP, more: true, state: 'disabled', picked: 'Standard' }]].map(([n, o], i) => [n, field({ ...o, cards: true, id: `way-${i}` })]);
  // Storybook makes its stories from this line, and stops here.
  if (window.SutraStory) return window.SutraStory({ controls: [
    { kind: 'state', options: STATES }, { kind: 'toggle', id: 'cards', label: 'Cards' }, { kind: 'toggle', id: 'more', label: 'Second line' },
    { kind: 'text', id: 'label', label: 'Label', hint: PAY.label }, { kind: 'text', id: 'help', label: 'Help text', hint: PAY.help }, { kind: 'area', id: 'own', label: 'Options, one on each line, as name: second line', hint: PAY.options.map(o => `${o[0]}: ${o[1]}`).join('\n') },
  ], html: (v, id) => { const options = window.SutraKit.lines(v.own).map(s => { const [name, ...rest] = s.split(':').map(x => x.trim()); return [name, rest.join(': ')]; }); return field({ ...v, id, wrong: PAY.wrong, options, picked: v.state === 'chosen' ? options[0]?.[0] : '' }); },
  start: root => $$('.field', root).forEach(window.SutraRadios), examples: { all: ALL, ways: WAYS } });

  // An empty box means its example text is used.
  const words = el => el.value.trim() || el.placeholder;
  const label = $('#label'), help = $('#help'), own = $('#own'), cards = $('#cards'), more = $('#more'), code = $('#code code'), stage = $('#live');
  label.placeholder = PAY.label;
  help.placeholder = PAY.help;
  own.placeholder = PAY.options.map(o => `${o[0]}: ${o[1]}`).join('\n');
  // "UPI: Google Pay" is a name and its second line.
  const options = () => { const seen = new Set(); return words(own).split('\n').map(s => s.split(':').map(x => x.trim())).map(([name, ...rest]) => [name, rest.join(': ')]).filter(([name]) => name && !seen.has(name) && seen.add(name)); };
  let state = 'default', live, built = '';
  const choice = choose($('#state'), 'State', STATES.map(title), i => { state = STATES[i]; apply(true); }, STATES.map(s => `<i class="dot" aria-hidden="true" data-dot="${s}"></i>`));
  const html = (s, picked) => field({ id: 'payment', state: s, cards: cards.checked, more: more.checked, label: words(label), help: words(help), wrong: PAY.wrong, options: options(), picked });
  const write = () => { code.textContent = html(['error', 'disabled'].includes(state) ? state : '', live.field.value); }; // Hover and focus happen by themselves.
  const sample = () => $$('.radio', live).forEach((r, i) => { if (!i && ['hover', 'focused'].includes(state)) r.dataset.state = state; else delete r.dataset.state; });

  // Rebuilds only when the rows change, so states and choices move smoothly.
  function build() {
    const shape = JSON.stringify([options(), more.checked, cards.checked]);
    if (shape === built) return;
    const first = !built, before = stage.offsetHeight, kept = live?.field.value;
    built = shape;
    stage.innerHTML = html('', kept);
    live = $('.field', stage);
    window.SutraRadios(live);
    live.addEventListener('radios:change', () => { state = 'chosen'; sample(); choice(STATES.indexOf(state)); write(); });
    if (first || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    stage.animate([{ height: `${before}px` }, { height: `${stage.offsetHeight}px` }], { duration: 300, easing: 'cubic-bezier(.3,.9,.3,1)' });
    stage.animate([{ opacity: .2 }, { opacity: 1 }], { duration: 250, easing: 'ease-out' });
  }
  function apply(pick) {
    if (pick) live.field.set(state === 'chosen' ? options()[0][0] : '');
    else if (state === 'chosen' && !live.field.value) state = 'default';
    live.toggleAttribute('data-disabled', state === 'disabled');
    $$('.radio input', live).forEach(i => { i.disabled = state === 'disabled'; });
    live.field.mark(state === 'error');
    sample();
    $('.field-label', live).textContent = words(label);
    $('.field-help', live).textContent = words(help);
    choice(STATES.indexOf(state));
    write();
  }
  [cards, more, own].forEach(el => el.addEventListener('input', () => { build(); apply(); }));
  [label, help].forEach(el => el.addEventListener('input', () => apply()));
  $('#code').addEventListener('click', async () => say(await copy(code.textContent) ? 'Copied the code' : 'Copy was blocked. Select the text and copy it instead.'));
  build();
  apply(true);

  $('#all').innerHTML = ALL.map(([n, el]) => `<div><span>${n}</span>${el}</div>`).join('');
  $('#ways').innerHTML = WAYS.map(([n, el]) => `<div><span>${n}</span>${el}</div>`).join('');
  $$('#all .field, #ways .field').forEach(window.SutraRadios);
})();
