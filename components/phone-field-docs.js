(() => {
  const { $, $$, say, copy, choose } = window.Sutra;
  const STATES = ['default', 'hover', 'filled', 'focused', 'error', 'disabled'];
  const NUMBER = '8882388628';
  const name = s => s[0].toUpperCase() + s.slice(1);
  const escape = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const field = (id, label, help, state, value = '') => `<div class="field" data-phone="+91"${['hover', 'focused'].includes(state) ? ` data-state="${state}"` : ''}>
  <label class="field-label" for="${id}">${escape(label)}</label>
  <div class="field-box">
    <span class="field-prefix">+91</span>
    <input class="field-input" id="${id}" type="tel" inputmode="numeric" autocomplete="tel-national"
      placeholder="${NUMBER}"${value ? ` value="${value}"` : ''} aria-describedby="${id}-${state === 'error' ? 'error' : 'help'}"${state === 'error' ? ' aria-invalid="true"' : ''}${state === 'disabled' ? ' disabled' : ''}>
  </div>
  <div class="field-foot">
    <span class="field-help" id="${id}-help">${escape(help)}</span>
    <span class="field-error" id="${id}-error"><svg aria-hidden="true"><use href="#icon-info"/></svg>Enter a 10-digit mobile number</span>
  </div>
</div>`;

  const ALL = STATES.map(s => [name(s), field(`all-${s}`, 'Mobile number', 'Your trusty number', s, s === 'filled' ? NUMBER : '')]);
  // Storybook makes its stories from this line, and stops here.
  if (window.SutraStory) return window.SutraStory({ controls: [
    { kind: 'state', options: STATES }, { kind: 'text', id: 'label', label: 'Label', hint: 'Mobile number' }, { kind: 'text', id: 'help', label: 'Help text', hint: 'Your trusty number' },
  ], html: (v, id) => field(id, v.label, v.help, v.state, v.state === 'filled' ? NUMBER : ''), start: root => $$('.field', root).forEach(window.SutraPhone), examples: { all: ALL } });

  // An empty box means its example text is used.
  const words = el => el.value.trim() || el.placeholder;
  const label = $('#label'), help = $('#help'), code = $('#code code');
  $('#live').innerHTML = field('mobile', words(label), words(help), 'default');
  const live = $('#live .field'), input = $('#mobile');
  window.SutraPhone(live);
  const choice = choose($('#state'), 'State', STATES.map(name), i => pick(STATES[i]), STATES.map(s => `<i class="dot" aria-hidden="true" data-dot="${s}"></i>`));

  function show(state) {
    choice(STATES.indexOf(state));
    $('.field-label', live).textContent = words(label);
    $('.field-help', live).textContent = words(help);
    // Hover and focus happen by themselves, so the code to copy leaves them out.
    code.textContent = field('mobile', words(label), words(help), ['hover', 'focused'].includes(state) ? 'default' : state, input.value);
  }
  let now = 'default';
  const pick = state => {
    now = state;
    if (['hover', 'focused'].includes(state)) live.dataset.state = state; else delete live.dataset.state;
    input.value = state === 'filled' ? NUMBER : '';
    input.disabled = state === 'disabled';
    input.setAttribute('aria-invalid', state === 'error');
    input.setAttribute('aria-describedby', state === 'error' ? 'mobile-error' : 'mobile-help');
    show(state);
  };
  // Typing in the preview moves the dropdown along with it.
  const follow = () => {
    delete live.dataset.state;
    now = input.getAttribute('aria-invalid') === 'true' ? 'error' : document.activeElement === input ? 'focused' : input.value ? 'filled' : 'default';
    show(now);
  };
  live.addEventListener('phone:change', follow);
  input.addEventListener('focus', follow);
  [label, help].forEach(el => el.addEventListener('input', () => show(now)));
  $('#code').addEventListener('click', async () => say(await copy(code.textContent) ? 'Copied the code' : 'Copy was blocked. Select the text and copy it instead.'));
  pick('default');

  $('#all').innerHTML = ALL.map(([n, el]) => `<div><span>${n}</span>${el}</div>`).join('');
  $$('#all .field').forEach(window.SutraPhone);
})();
