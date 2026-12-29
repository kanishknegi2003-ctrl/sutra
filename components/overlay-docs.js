/* The filters of the bottom sheet and the side sheet: the lists, the sheet itself and the button that opens it. */
window.SutraFilterDocs = (() => {
  const { escape: x, icon } = window.SutraKit;
  const part = (title, name, kind, list) => `<fieldset class="su-filter-part"><legend>${title}</legend><div class="su-chips">${list.map((n, i) => `<label class="su-chip"><input type="${kind}" name="${name}" value="${n}"${kind === 'radio' && !i ? ' checked' : ''}>${icon('check', 'su-chip-tick')}<span>${n}</span></label>`).join('')}</div></fieldset>`;
  const slide = (title, max) => `<fieldset class="su-filter-part"><div class="field" data-slide data-before="₹"><div class="su-slide-top"><span class="field-label">${title}</span><output></output></div><div class="su-slide"><div class="su-slide-track"></div><input type="range" name="price" min="0" max="${max}" step="${max / 20}" value="${max}" aria-label="${title}"><span class="su-slide-knob"></span></div></div></fieldset>`;
  const LISTS = {
    places: ['Narrow it down', 'places', 24, part('Sort by', 'sort', 'radio', ['For you', 'Nearest', 'Cheapest']) + part('Mood', 'mood', 'checkbox', ['Comfort', 'Healthy-ish', 'Cheat day', 'Broke']) + slide('At most, for one', 1000) + part('Time', 'time', 'checkbox', ['Under 30 min', 'I can wait'])],
    clothes: ['What fits?', 'things', 312, part('Size', 'size', 'checkbox', ['XS', 'S', 'M', 'L', 'XL', 'After lunch']) + part('For', 'for', 'checkbox', ['Work', 'A wedding', 'The sofa']) + slide('At most', 10000)],
    payments: ['Find a payment', 'payments', 86, part('Way', 'way', 'radio', ['All', 'In', 'Out']) + part('Kind', 'kind', 'checkbox', ['Food', 'Rent', 'Friends', 'Regret']) + part('When', 'when', 'radio', ['Any time', 'This week', 'This month'])],
    short: ['Narrow it down', 'places', 24, part('Mood', 'mood', 'checkbox', ['Comfort', 'Healthy-ish', 'Cheat day', 'Broke']) + part('Time', 'time', 'checkbox', ['Under 30 min', 'I can wait'])],
  };
  const list = v => LISTS[v.list || 'places'];
  const panel = (v, id, kind) => { const [title, what, n, parts] = list(v), pull = kind === 'bottom' && v.grip === false ? '' : ' data-pull'; return `<form class="su-panel su-filter" data-kind="${kind}"${kind === 'side' && v.from === 'left' ? ' data-side="left"' : ''}>
    ${kind === 'bottom' && v.grip !== false ? '<div class="su-panel-grip" data-pull></div>\n    ' : ''}<div class="su-panel-top"${pull}><h2 class="su-panel-title" id="${id}-title">${x(v.title || title)}</h2><button type="button" class="su-x" data-shut="close" aria-label="Close">${icon('close', '')}</button></div>
    <div class="su-panel-body">
      ${parts.replace(/<\/fieldset>(?=<)/g, '</fieldset>\n      ')}
    </div>
    <div class="su-panel-foot" data-wide><button type="button" class="btn" data-type="primary" data-size="md" data-wipe><span class="lab">Clear all</span></button><button type="submit" class="btn" data-type="secondary" data-size="md"><span class="lab">Show <span data-total data-roll="${n}">${n}</span> ${what}</span></button></div>
  </form>`; };
  const button = (id, n = 0) => `<button type="button" class="btn su-filter-open" data-type="secondary" data-size="md" data-opens="${id}" aria-haspopup="dialog">${icon('tune', '')}<span class="lab">Filters</span><span class="su-count" data-tone="brand" data-value="${n}">${n}</span></button>`;
  const row = n => `<div class="in-row" data-ground="dark">${button('none', n)}</div>`;
  // The page has no real list, so it guesses how many would be left.
  const guess = (form, v) => form.filter.total(Math.max(1, Math.round(list(v)[2] * .68 ** form.filter.count)));
  // A picture of the sheet shows some that are chosen.
  const start = root => root.querySelectorAll('.su-filter').forEach(f => {
    f.querySelectorAll('[data-slide]').forEach(s => window.SutraSlide(s));
    window.SutraFilter(f);
    if (f.closest('.su-over')) return;
    f.filter.set({ mood: ['Cheat day'], size: ['M', 'After lunch'], kind: ['Regret'] });
    const total = f.querySelector('[data-total]'); // Without rolling there.
    total.textContent = total.dataset.roll = total.dataset.was = Math.round(total.dataset.roll * .68 ** f.filter.count);
  });
  const controls = [{ kind: 'pick', id: 'list', label: 'List', options: ['places', 'clothes', 'payments'], when: v => v.type === 'filters' }];
  return { panel, button, start, guess, controls, title: v => list(v)[0], ways: [['Some filters are on', row(3)], ['No filter is on', row(0)]] };
})();

/* The pages for the dialog and the sheets: a button in the preview opens the real thing over the whole website. */
window.SutraOverlayPage = (name, { code, panel, controls, all, ways, hero, start, events }) => {
  const markup = code, filters = window.SutraFilterDocs;
  // The sheet with filters stays on the page while its settings are the same, so it remembers what you chose.
  const key = v => v.type === 'filters' ? [v.list, v.from, v.grip, v.title].join() : '';
  const kept = v => { const el = document.querySelector('#shown[data-key]'); if (el && (el.dataset.key !== key(v) || !document.querySelector('#live .su-filter-open'))) { if (!el.open) el.remove(); return; } return el; };
  window.SutraPage({
    controls, code: v => code(v), hero: null,
    own: '.su-count',
    html: (v, id) => id === 'preview' ? v.type === 'filters' ? filters.button('shown', kept(v)?.querySelector('form').filter.count || 0) : `<button type="button" class="btn" data-type="secondary" data-size="lg" data-try aria-haspopup="dialog"><span class="lab">${name}</span></button>` : panel(v, id),
    examples: { all, ways }, start: (root, v) => { if (root.id !== 'live') return start?.(root); kept(v); root.querySelectorAll('.su-count').forEach(c => window.SutraCount?.(c)); },
    events: { ...events, click: (e, set, v) => {
      if (!e.target.closest('[data-try],[data-opens]') || (v.type === 'filters' && kept(v))) return;
      document.getElementById('shown')?.remove();
      const box = document.createElement('div');
      box.innerHTML = markup(v, 'shown');
      const el = box.querySelector('.su-over');
      document.body.append(el);
      start?.(el);
      if (v.type === 'filters') { // Its button opens it.
        el.dataset.key = key(v);
        const form = el.querySelector('form');
        form.addEventListener('filter:input', () => filters.guess(form, v));
        return;
      }
      window.SutraOpen(el);
      el.addEventListener('close', () => el.remove());
    } },
  });
  const art = document.querySelector('.hero-btn');
  if (hero && art) { art.innerHTML = `<div class="mini">${panel(Object.assign({ size: 'medium', from: 'right' }, hero), 'hero')}</div>`; art.inert = true; start?.(art); }
};
