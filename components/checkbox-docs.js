(() => {
  const { $, $$, say, copy, choose, segment } = window.Sutra;
  const STATES = ['default', 'hover', 'focused', 'error', 'disabled'], BOX = ['empty', 'ticked', 'some'];
  const ONE = { label: 'Save this card for next time', more: 'You can remove it at any time', wrong: 'Tick the box to continue' };
  const GROUP = { title: 'Send order updates by', label: 'All of these', more: 'You can change this later', wrong: 'Choose at least one', options: ['WhatsApp', 'SMS', 'Email', 'App notification'] };
  const title = s => s[0].toUpperCase() + s.slice(1);
  const escape = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const row = ({ text, more, attrs = '', pad = '  ', state }) => `${pad}<label class="tick"${state ? ` data-state="${state}"` : ''}>
${pad}  <input type="checkbox"${attrs}>
${pad}  <span class="tick-box"><svg viewBox="0 0 20 20" aria-hidden="true"><path class="yes" pathLength="1" d="m5 10.5 3.5 3.5L15 6.5"/><path class="some" pathLength="1" d="M5.5 10h9"/></svg></span>
${pad}  <span class="tick-text">${escape(text)}${more ? `<small>${escape(more)}</small>` : ''}</span>
${pad}</label>`;
  const foot = (id, wrong) => `  <div class="field-foot">
    <span class="field-error" id="${id}-error"><svg aria-hidden="true"><use href="#icon-info"/></svg>${wrong}</span>
  </div>`;
  const open = (state, more = '') => `<div class="field" data-ticks data-required${state === 'disabled' ? ' data-disabled' : ''}${more}>`;
  const sample = state => ['hover', 'focused'].includes(state) ? state : '';
  const one = ({ id, state, box = 'empty', label, more, wrong = ONE.wrong }) => `${open(state)}
${row({ text: label, more, state: sample(state), attrs: ` id="${id}" name="${id}" value="yes"${box === 'ticked' ? ' checked' : ''}${box === 'some' ? ' data-some' : ''}${state === 'error' ? ' aria-invalid="true"' : ''}` })}
${foot(id, wrong)}
</div>`;
  const group = ({ id, state, title: name, label, more, options, picked = [], off, wrong = GROUP.wrong }) => `${open(state)}
  <span class="field-label" id="${id}-label">${escape(name)}</span>
  <div class="ticks" role="group" aria-labelledby="${id}-label">
${[...(label ? [row({ pad: '    ', text: label, more, state: sample(state), attrs: ' data-all' })] : []), ...options.map((o, i) => row({ pad: '    ', text: o, state: !label && !i ? sample(state) : '', attrs: ` name="${id}" value="${escape(o)}"${picked.includes(o) ? ' checked' : ''}${o === off ? ' disabled' : ''}${state === 'error' ? ' aria-invalid="true"' : ''}` }))].join('\n')}
  </div>
${foot(id, wrong)}
</div>`;

  const ALL = [['Empty'], ['Hover', 'hover'], ['Focused', 'focused'], ['Ticked', '', 'ticked'], ['Some', '', 'some'], ['Error', 'error', 'empty', '', 'I agree to the terms', 'Agree to the terms to continue'], ['Disabled', 'disabled'], ['Disabled and ticked', 'disabled', 'ticked'], ['With a second line', '', 'ticked', ONE.more]]
    .map(([n, s, b, m, l, w], i) => [n, one({ id: `all-${i}`, state: s, box: b, label: l || ONE.label, more: m, wrong: w })]);
  const WAYS = [['With a tick all row', { ...GROUP, more: '', picked: GROUP.options.slice(0, 2) }], ['A plain list, one switched off', { ...GROUP, label: '', picked: ['WhatsApp'], off: 'App notification' }], ['Nothing chosen yet', { ...GROUP, label: '', state: 'error' }]].map(([n, o], i) => [n, group({ ...o, id: `way-${i}` })]);
  // Storybook makes its stories from this line, and stops here.
  if (window.SutraStory) return window.SutraStory({ controls: [
    { kind: 'state', options: STATES }, { kind: 'seg', id: 'box', label: 'Box', options: BOX }, { kind: 'toggle', id: 'many', label: 'Group' }, { kind: 'toggle', id: 'extra', label: 'Second line' },
    { kind: 'text', id: 'label', label: 'Label', hint: v => (v.many ? GROUP : ONE).label }, { kind: 'text', id: 'more', label: 'Second line’s words', hint: v => (v.many ? GROUP : ONE).more }, { kind: 'area', id: 'own', label: 'Group options, one on each line', hint: GROUP.options.join('\n') },
  ], html: (v, id) => { const all = window.SutraKit.lines(v.own), n = { empty: 0, ticked: all.length, some: Math.max(1, Math.floor(all.length / 2)) }[v.box], o = { id, state: v.state, label: v.label, more: v.extra && v.more }; return v.many ? group({ ...GROUP, ...o, options: all, picked: all.slice(0, n) }) : one({ ...o, box: v.box }); },
  start: root => $$('.field', root).forEach(window.SutraTicks), examples: { all: ALL, ways: WAYS } });

  // An empty box means its example text is used.
  const words = el => el.value.trim() || el.placeholder;
  const label = $('#label'), more = $('#more'), own = $('#own'), many = $('#many'), extra = $('#extra'), code = $('#code code'), stage = $('#live');
  let state = 'default', box = 'empty', live, built = '';
  const names = () => [...new Set(words(own).split('\n').map(s => s.trim()).filter(Boolean))];
  const hints = () => { const k = many.checked ? GROUP : ONE; label.placeholder = k.label; more.placeholder = k.more; };
  own.placeholder = GROUP.options.join('\n');
  hints();
  const choice = choose($('#state'), 'State', STATES.map(title), i => { state = STATES[i]; apply(); }, STATES.map(s => `<i class="dot" aria-hidden="true" data-dot="${s}"></i>`));
  const html = (s, picked) => many.checked
    ? group({ ...GROUP, id: 'updates', state: s, label: words(label), more: extra.checked && words(more), options: names(), picked })
    : one({ id: 'save-card', state: s, box, label: words(label), more: extra.checked && words(more) });
  const picked = () => many.checked ? live.field.value : [];
  const write = () => { code.textContent = html(['error', 'disabled'].includes(state) ? state : '', picked()); }; // Hover and focus happen by themselves.

  // Rebuilds only when the rows change, so states and ticks move smoothly.
  function build() {
    const shape = JSON.stringify([many.checked, names()]), before = stage.offsetHeight;
    if (built && shape === built) return;
    const first = !built;
    built = shape;
    stage.innerHTML = html('', []);
    live = $('.field', stage);
    window.SutraTicks(live);
    live.addEventListener('ticks:change', () => {
      const top = $('.tick input', live);
      state = 'default';
      if (live.field.value.length === 0 && $('[aria-invalid=true]', live)) state = 'error';
      box = top.indeterminate ? 'some' : top.checked ? 'ticked' : 'empty';
      slide(BOX.indexOf(box));
      sampleRow();
      choice(STATES.indexOf(state));
      write();
    });
    if (!first && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      stage.animate([{ height: `${before}px` }, { height: `${stage.offsetHeight}px` }], { duration: 300, easing: 'cubic-bezier(.3,.9,.3,1)' });
      stage.animate([{ opacity: .2 }, { opacity: 1 }], { duration: 250, easing: 'ease-out' });
    }
  }
  const sampleRow = () => { const r = $('.tick', live); if (sample(state)) r.dataset.state = state; else delete r.dataset.state; };
  function apply() {
    const inputs = $$('.tick input', live), all = names();
    live.toggleAttribute('data-disabled', state === 'disabled');
    if (many.checked) live.field.set(box === 'ticked' ? all : box === 'some' ? all.slice(0, Math.max(1, Math.floor(all.length / 2))) : []);
    else { inputs[0].checked = box === 'ticked'; inputs[0].indeterminate = box === 'some'; }
    inputs.forEach(i => { i.disabled = state === 'disabled'; });
    live.field.mark(state === 'error');
    sampleRow();
    text();
    choice(STATES.indexOf(state));
  }
  function text() {
    const span = $('.tick-text', live);
    span.innerHTML = `${escape(words(label))}${extra.checked ? `<small>${escape(words(more))}</small>` : ''}`;
    write();
  }
  segment($('#box'), BOX.map(title), null, i => { box = BOX[i]; if (box !== 'empty' && state === 'error') state = 'default'; if (live) apply(); });
  // Shows a choice made in the preview.
  function slide(i) { $$('#box input')[i].checked = true; }
  many.addEventListener('input', () => { hints(); build(); apply(); });
  own.addEventListener('input', () => { build(); apply(); });
  [label, more, extra].forEach(el => el.addEventListener('input', text));
  $('#code').addEventListener('click', async () => say(await copy(code.textContent) ? 'Copied the code' : 'Copy was blocked. Select the text and copy it instead.'));
  build();
  apply();

  $('#all').innerHTML = ALL.map(([n, el]) => `<div><span>${n}</span>${el}</div>`).join('');
  $('#ways').innerHTML = WAYS.map(([n, el]) => `<div><span>${n}</span>${el}</div>`).join('');
  $$('#all .field, #ways .field').forEach(window.SutraTicks);
})();
