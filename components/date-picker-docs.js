(() => {
  const { escape: x, icon } = window.SutraKit;
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  // A day some days from now, and a day of next month, written 2026-12-26.
  const day = n => { const d = new Date(); d.setDate(d.getDate() + n); return iso(d); };
  const next = n => { const d = new Date(); return iso(new Date(d.getFullYear(), d.getMonth() + 1, n, 12)); };
  const ONE = { label: 'When are you coming?', help: 'We keep your table for 15 minutes', wrong: 'Choose a day' };
  const RANGE = { label: 'When are you escaping?', help: 'Free cancellation, if your boss says no', wrong: 'Choose both days', ends: ['Check in', 'Check out'], hint: 'Add a day', quick: 'weekend next-week' };
  const STATEMENT = { label: 'Which days?', help: 'We won’t judge the 2 am orders', wrong: 'Choose both days', ends: ['From', 'To'], hint: 'Choose a day', quick: 'last-7 last-30', rules: ' data-max="today" data-unit="day"' };
  const set = v => v.set || (v.type === 'range' ? RANGE : ONE);

  const html = (v, id) => {
    const s = set(v), two = !!s.ends, off = v.state === 'disabled' ? ' disabled' : '', bad = v.state === 'error' ? ' aria-invalid="true"' : '';
    const own = v.value && v.value.includes('/') === two ? v.value : '';
    const value = v.state === 'filled' ? own || (two ? `${next(9)}/${next(13)}` : day(2)) : v.state === 'open' ? own : '';
    // The preview is written again after every choice, and an open calendar stays open.
    const live = id === 'preview' && document.querySelector('#live .field'), stay = live ? ['data-open', 'data-up'].filter(a => live.hasAttribute(a)).map(a => ` ${a}`).join('') : '';
    const half = (name, n) => `<button type="button" class="su-date-half" id="${id}-${n}" aria-haspopup="dialog" aria-expanded="false" aria-describedby="${id}-help"${bad}${off}><small>${name}</small><span>${s.hint}</span></button>`;
    const rules = `${v.past ? ' data-min="today"' : ''}${s.rules || ''}${two && v.quick ? ` data-quick="${s.quick}"` : ''}${v.taken ? ` data-taken="${[17, 18, 19].map(next).join(' ')}"` : ''}`;
    return `<div class="field" data-date${two ? ' data-range' : ''}${stay}${value ? ' data-filled' : ''}${rules} data-required${v.state === 'hover' ? ' data-state="hover"' : ''}${two ? ` role="group" aria-labelledby="${id}-label"` : ''}>
  ${two ? `<span class="field-label" id="${id}-label">${x(v.label || s.label)}</span>` : `<label class="field-label" for="${id}" id="${id}-label">${x(v.label || s.label)}</label>`}
  <div class="field-box">
    ${two ? `${half(s.ends[0], 'from')}
    ${icon('arrow_forward', '')}
    ${half(s.ends[1], 'to')}` : `<button type="button" class="field-input field-pick" id="${id}" aria-haspopup="dialog" aria-expanded="false"
      aria-labelledby="${id}-label ${id}-value" aria-describedby="${id}-help"${bad}${off}><span class="field-value" id="${id}-value">Choose a day</span></button>
    ${icon('calendar', 'field-icon')}`}
    <input type="hidden" name="${id}"${value ? ` value="${value}"` : ''}>
  </div>
  <div class="field-foot">
    <span class="field-help" id="${id}-help">${x(v.help || s.help)}</span>
    <span class="field-error" id="${id}-error">${icon('info', '')}${s.wrong}</span>
  </div>
</div>`;
  };

  let last;
  const follow = (e, change, v) => {
    const el = e.target.closest('.field'), store = el.querySelector('input[type=hidden]').value;
    v.quiet = true;
    change({ value: store, state: el.hasAttribute('data-open') ? 'open' : el.querySelector('[aria-invalid=true]') ? 'error' : store ? 'filled' : 'default' });
  };
  const open = (o, look = '') => `<div class="open-now"${look ? ` data-look="${look}"` : ''}>${html({ state: 'filled', ...o }, `open-${look || o.set?.ends[0] || o.type || 'one'}`.toLowerCase().replace(' ', '-'))}</div>`;
  window.SutraPage({
    controls: [
      { kind: 'state', options: ['default', 'hover', 'filled', 'open', 'error', 'disabled'] },
      { kind: 'seg', id: 'type', label: 'Type', options: ['one day', 'range'], value: 'range' },
      { kind: 'toggle', id: 'past', label: 'Block past', value: true }, { kind: 'toggle', id: 'taken', label: 'Taken days' },
      { kind: 'toggle', id: 'quick', label: 'Quick picks', when: v => v.type === 'range' },
      { kind: 'text', id: 'label', label: 'Label', hint: v => set(v).label, max: 32 }, { kind: 'text', id: 'help', label: 'Help text', hint: v => set(v).help, max: 40 },
    ],
    html, keep: ['filled', 'error', 'disabled'], own: '.field-box',
    // The box is the picker's own, so it is made anew when a control changes, not when a day is chosen.
    start: (root, v) => root.querySelectorAll('.field[data-date]').forEach(el => {
      const key = [v.type, v.state, v.past, v.taken, v.quick].join(), live = root.id === 'live', quiet = v.quiet;
      if (live) {
        if (el.field && last !== key && !quiet) { const fresh = document.createElement('div'); el.removeAttribute('data-open'); fresh.innerHTML = html(v, 'preview'); el.replaceWith(fresh.firstElementChild); el = root.querySelector('.field'); }
        last = key; v.quiet = false;
      }
      window.SutraDate(el);
      const shown = el.closest('.open-now');
      if (shown) { el.field.open(true, true); if (shown.dataset.look) el.field.look(shown.dataset.look); } else if (live && v.state === 'open' && !quiet) el.field.open(true);
    }),
    events: { 'date:open': follow, 'date:change': follow },
    hero: `<div style="width:273px">${html({ type: 'range', state: 'filled', help: 'Four nights of nothing' }, 'hero')}</div>`,
    examples: {
      all: ['one day', 'range'].flatMap(type => ['default', 'hover', 'filled', 'error', 'disabled'].map(state => [`${type === 'range' ? 'Range' : 'One day'}, ${state}`, { type, state, label: '', help: '' }])),
      open: [['One day, with past days blocked', open({ type: 'one day', past: true })], ['Check in and check out, with nights that are taken', open({ type: 'range', taken: true })], ['A bank statement, with quick picks', open({ set: STATEMENT, quick: true, value: `${day(-6)}/${day(0)}` })], ['Choosing a year', open({ type: 'one day' }, 'years')]],
    },
  });
})();
