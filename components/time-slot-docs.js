(() => {
  const { $, $$, say, copy, choose, segment } = window.Sutra;
  const STATES = ['default', 'hover', 'chosen', 'focused', 'error', 'disabled'], EVERY = [15, 30, 60];
  const ONE = { label: 'What time?', help: 'Crossed out times are full', wrong: 'Choose a time' };
  const MANY = { label: 'When are you free?', help: 'Choose as many as you like', wrong: 'Choose at least one time' };
  const title = s => s[0].toUpperCase() + s.slice(1);
  const escape = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const field = ({ id, state, many, clock, every = 30, hours, full = '', extra = '', length = '', value = '', label, help, wrong }) => `<div class="field" data-slots data-name="${id}" data-required
  data-hours="${escape(hours)}" data-every="${every}"${full ? ` data-full="${escape(full)}"` : ''}${length ? ` data-length="${length}"` : ''}${extra ? `\n  data-extra="${escape(extra)}"` : ''}${clock ? ' data-clock="24"' : ''}${many ? ' data-many' : ''}${value ? ` data-value="${value}"` : ''}${state === 'disabled' ? ' data-disabled' : ''}>
  <span class="field-label" id="${id}-label">${escape(label)}</span>
  <div class="slots" aria-labelledby="${id}-label" aria-describedby="${id}-help"${state === 'error' ? ' aria-invalid="true"' : ''}></div>
  <div class="field-foot">
    <span class="field-help" id="${id}-help">${escape(help)}</span>
    <span class="field-error" id="${id}-error"><svg aria-hidden="true"><use href="#icon-info"/></svg>${wrong}</span>
  </div>
</div>`;

  // A day some days from now, written 2026-11-25.
  const day = n => { const d = new Date(); d.setDate(d.getDate() + n); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const sample = (root, state) => $$('.slot', root).forEach((s, i, all) => { if (['hover', 'focused'].includes(state) && s === all.find(x => !('full' in x.dataset))) s.dataset.state = state; else delete s.dataset.state; });
  const SMALL = { ...ONE, hours: '19:00-20:00' };
  const ALL = STATES.map(s => [title(s), field({ ...SMALL, id: `all-${s}`, state: s, full: s === 'default' ? '20:00' : '', help: s === 'default' ? ONE.help : 'We keep your table for 15 minutes', value: s === 'chosen' ? '19:30' : '' })]);
  const WAYS = [['Choose one', { ...ONE, hours: 'Lunch 12:00-14:00, Dinner 19:00-21:30', full: '12:30, 20:00, 20:30', value: '19:30' }], ['Extra cost at busy times', { ...ONE, hours: 'Dinner 18:00-21:30', full: '18:30', extra: '19:30-20:30 ₹100', value: '20:00' }], ['With dates and minutes', { ...ONE, label: 'Book a tasting', length: 25, hours: `${day(1)} 17:00-18:30, ${day(2)} 17:00-18:00`, full: `${day(1)} 17:30`, value: `${day(2)}T17:30` }], ['Choose many, 24 hour clock', { ...MANY, many: true, clock: true, every: 60, hours: 'Morning 09:00-11:00, Evening 17:00-20:00', value: '10:00, 11:00, 18:00' }], ['No names, every 15 minutes', { ...ONE, every: 15, hours: '18:00-20:00', full: '18:15, 18:30, 19:45', value: '19:00' }]].map(([n, o], i) => [n, field({ ...o, id: `way-${i}` })]);
  // Storybook makes its stories from this line, and stops here.
  if (window.SutraStory) return window.SutraStory({ controls: [
    { kind: 'state', options: STATES }, { kind: 'toggle', id: 'many', label: 'Many' }, { kind: 'toggle', id: 'clock', label: '24 hour' }, { kind: 'toggle', id: 'dates', label: 'Dates' }, { kind: 'toggle', id: 'long', label: 'Minutes' }, { kind: 'toggle', id: 'paid', label: 'Extra cost' },
    { kind: 'seg', id: 'every', label: 'Minutes between slots', options: EVERY, value: 30 }, { kind: 'text', id: 'label', label: 'Label', hint: v => (v.many ? MANY : ONE).label }, { kind: 'text', id: 'help', label: 'Help text', hint: v => (v.many ? MANY : ONE).help },
    { kind: 'text', id: 'hours', label: 'Hours', hint: 'Lunch 12:00-14:00, Dinner 19:00-21:30' }, { kind: 'text', id: 'full', label: 'Full times', hint: '12:30, 20:00, 20:30' }, { kind: 'text', id: 'extra', label: 'Extra cost on', hint: '19:30-21:00 ₹100' },
  ], html: (v, id) => { const last = v.hours.split(',').at(-1).trim(); return field({ ...v, id, wrong: (v.many ? MANY : ONE).wrong, hours: v.dates ? [1, 2].map(n => `${day(n)} ${last}`).join(', ') : v.hours, extra: v.paid ? v.extra : '', length: v.long ? 25 : '' }); },
  start: (root, v, part, name) => $$('.field', root).forEach(el => { window.SutraSlots(el); const state = part === 'all' ? name.toLowerCase() : part ? '' : v.state, free = $$('.slot:not([data-full]) input', el).map(i => i.value); if (state === 'chosen' && !part) el.field.set(free.slice(1, v.many ? 4 : 2)); sample(el, state); }), examples: { all: ALL, ways: WAYS } });

  // An empty box means its example text is used.
  const words = el => el.value.trim() || el.placeholder;
  const label = $('#label'), help = $('#help'), hours = $('#hours'), full = $('#full'), extra = $('#extra'), dates = $('#dates'), long = $('#long'), paid = $('#paid'), many = $('#many'), clock = $('#clock'), code = $('#code code');
  const kind = () => many.checked ? MANY : ONE;
  const hints = () => { label.placeholder = kind().label; help.placeholder = kind().help; };
  hints();
  $('#live').innerHTML = field({ ...ONE, id: 'time', hours: hours.placeholder, full: full.placeholder });
  const live = $('#live .field'), box = $('.slots', live);
  window.SutraSlots(live);
  let now = 'default', every = 30, ready = false;
  const picked = () => [].concat(live.field.value || []);
  const choice = choose($('#state'), 'State', STATES.map(title), i => pick(STATES[i]), STATES.map(s => `<i class="dot" aria-hidden="true" data-dot="${s}"></i>`));

  function show(state) {
    now = state;
    choice(STATES.indexOf(state));
    $('.field-label', live).textContent = words(label);
    live.dataset.help = words(help);
    live.field.say();
    $('.field-error', live).lastChild.textContent = kind().wrong;
    // Hover and focus happen by themselves, so the code to copy leaves them out.
    code.textContent = field({ wrong: kind().wrong, id: 'time', state: ['error', 'disabled'].includes(state) ? state : '', many: many.checked, clock: clock.checked, every, hours: live.dataset.hours, full: live.dataset.full, extra: live.dataset.extra, length: live.dataset.length, label: words(label), help: words(help), value: picked().join(', ') });
  }
  const free = () => $$('.slot:not([data-full]) input', live).map(i => i.value);
  function pick(state) {
    live.field.disable(state === 'disabled');
    live.field.set(state !== 'chosen' ? [] : many.checked ? free().slice(1, 4) : free().slice(1, 2));
    live.field.mark(state === 'error');
    sample(live, state);
    show(state);
  }
  // Using the preview moves the dropdown along with it.
  live.addEventListener('slots:change', () => { sample(live); show(box.getAttribute('aria-invalid') === 'true' ? 'error' : picked().length ? 'chosen' : 'default'); });
  function build() {
    live.toggleAttribute('data-many', many.checked);
    if (clock.checked) live.dataset.clock = '24'; else delete live.dataset.clock;
    live.dataset.every = every;
    live.dataset.hours = /\d:\d\d\s*[-–]\s*\d/.test(hours.value) ? hours.value.trim() : hours.placeholder; // Half typed hours keep the example.
    if (dates.checked) { const last = live.dataset.hours.split(',').at(-1).trim(); live.dataset.hours = [1, 2].map(n => `${day(n)} ${last}`).join(', '); } // The last hours, on the next two days.
    if (long.checked) live.dataset.length = '25'; else delete live.dataset.length;
    if (paid.checked) live.dataset.extra = words(extra); else delete live.dataset.extra;
    live.dataset.full = words(full);
    live.field.start();
    sample(live, now);
    show(now === 'chosen' && !picked().length ? 'default' : now);
  }
  many.addEventListener('input', () => { hints(); build(); if (now === 'chosen') pick(now); });
  [clock, hours, full, extra, dates, long, paid].forEach(el => el.addEventListener('input', build));
  [label, help].forEach(el => el.addEventListener('input', () => show(now)));
  segment($('#every'), EVERY.map(n => `${n} min`), null, i => { every = EVERY[i]; if (ready) build(); });
  const half = $$('#every input')[1];
  half.checked = true;
  half.dispatchEvent(new Event('input', { bubbles: true }));
  ready = true;
  $('#code').addEventListener('click', async () => say(await copy(code.textContent) ? 'Copied the code' : 'Copy was blocked. Select the text and copy it instead.'));
  pick('default');

  $('#all').innerHTML = ALL.map(([n, el]) => `<div><span>${n}</span>${el}</div>`).join('');
  $('#ways').innerHTML = WAYS.map(([n, el]) => `<div><span>${n}</span>${el}</div>`).join('');
  $$('#all .field, #ways .field').forEach(window.SutraSlots);
  STATES.forEach(s => sample($(`[data-name=all-${s}]`), s));
})();
