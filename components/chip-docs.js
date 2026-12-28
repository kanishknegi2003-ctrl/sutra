(() => {
  const { escape: x, icon, lines, state } = window.SutraKit;
  const HINT = { choice: 'Pure veg\nUnder 30 min\nExtra spicy\nOffers', remove: 'Paneer\nExtra cheese\nNo onions', action: 'Track order\nReorder\nGet help' };
  const COUNT = [24, 18, 7, 12], ICON = { choice: ['restaurant', 'schedule', 'bolt', 'local_offer'], remove: ['restaurant'], action: ['two_wheeler', 'replay', 'chat'] };
  const html = (v, id) => {
    const size = v.size === 'small' ? ' data-size="small"' : '', off = v.state === 'disabled';
    const chips = lines(v.names).map((n, i) => {
      const s = i ? '' : state(v.state), pic = v.icons ? icon(ICON[v.type][i % ICON[v.type].length], '') : '';
      if (v.type === 'choice') return `  <label class="su-chip"${size}${s}>
    <input type="checkbox" name="${id}" value="${x(n)}"${(v.on || []).includes(n) ? ' checked' : ''}${off ? ' disabled' : ''}>
    ${icon('check', 'su-chip-tick')}${pic}<span>${x(n)}</span>${v.counts ? `<small>${COUNT[i % 4]}</small>` : ''}
  </label>`;
      if (v.type === 'remove') return `  <button type="button" class="su-chip"${size}${s} data-remove="${x(n)}" aria-label="Remove ${x(n)}"${off ? ' disabled' : ''}>${pic}<span>${x(n)}</span>${icon('close', '')}</button>`;
      return `  <button type="button" class="su-chip"${size}${s}${off ? ' disabled' : ''}>${pic}<span>${x(n)}</span></button>`;
    });
    return `<div class="su-chips" role="group" aria-label="${{ choice: 'Filters', remove: 'Your extras', action: 'Shortcuts' }[v.type]}">\n${chips.join('\n')}\n</div>`;
  };
  const one = (patch) => ({ type: 'choice', names: 'Pure veg', ...patch });
  let back;
  const page = window.SutraPage({
    controls: [
      { kind: 'state', options: ['default', 'hover', 'chosen', 'focused', 'disabled'] },
      { kind: 'seg', id: 'type', label: 'Type', options: ['choice', 'remove', 'action'] },
      { kind: 'seg', id: 'size', label: 'Size', options: ['small', 'medium'], value: 'medium' },
      { kind: 'toggle', id: 'icons', label: 'Icons' }, { kind: 'toggle', id: 'counts', label: 'Counts' },
      { kind: 'area', id: 'names', label: 'Chips, one on each line', hint: v => HINT[v.type] },
    ],
    html: (v, id) => html({ ...v, on: v.on ?? (v.state === 'chosen' ? lines(v.names).slice(0, 1) : v.picked) }, id),
    keep: ['disabled', 'chosen'],
    events: {
      change: (e, set) => { const on = [...e.currentTarget.querySelectorAll(':checked')].map(i => i.value); set({ picked: on, state: 'default' }); },
      'chip:remove': (e, set) => { clearTimeout(back); back = setTimeout(() => page.render(), 2500); }, // They come back, so you can try again.
    },
    hero: { names: 'Pure veg\nOffers', on: ['Pure veg'] },
    examples: {
      all: [['Default', one({ state: 'default' })], ['Hover', one({ state: 'hover' })], ['Chosen', one({ on: ['Pure veg'] })], ['Focused', one({ state: 'focused' })], ['Disabled', one({ state: 'disabled' })], ['Disabled and chosen', one({ state: 'disabled', on: ['Pure veg'] })]],
      ways: [['Filters with counts', { type: 'choice', names: HINT.choice, counts: true, on: ['Under 30 min', 'Offers'] }], ['Press to remove', { type: 'remove', names: HINT.remove }], ['Shortcuts with icons', { type: 'action', names: HINT.action, icons: true }], ['Small', { type: 'choice', size: 'small', names: HINT.choice, on: ['Extra spicy'] }]],
    },
  });
})();
