(() => {
  const { escape: x, icon, lines, state } = window.SutraKit;
  const ICONS = ['info', 'star', 'image', 'location_on', 'schedule', 'help'];
  const SAY = ['Two beds, one balcony, and a neighbour with strong opinions about your music.', 'People love the sofa. One person married it.', 'Twelve photos. The cat is in eleven of them.', 'Five minutes from the sea, or fifteen if you stop for ice cream.', 'Come in after 2 pm. Leave before 11 am. Nap in between.', 'No parties, no shoes on the bed, no singing after ten.'];
  const html = (v, id) => {
    const names = lines(v.names).slice(0, 8), at = Math.min(v.at || 0, names.length - 1), off = v.state === 'disabled';
    return `<div class="su-tabset"${v.size === 'small' ? ' data-size="small"' : ''}${v.wide ? ' data-wide' : ''}>
  <div class="su-tabset-list" role="tablist" aria-label="${v.label || 'About this flat'}">
${names.map((n, i) => `    <button type="button" class="su-tabset-tab" role="tab" id="${id}-tab-${i + 1}" aria-controls="${id}-${i + 1}" aria-selected="${i === at}"${i === (at + 1) % names.length && v.state === 'hover' || i === at && v.state === 'focused' ? state(v.state) : ''}${off || v.off === n ? ' disabled' : ''}>${v.icons ? icon(ICONS[i % 6], '') : ''}<span>${x(n)}</span>${v.counts && i ? `<span class="su-count" data-tone="${i === 1 ? 'brand' : 'neutral'}">${[0, 48, 12, 3, 5, 2, 7, 9][i]}</span>` : ''}</button>`).join('\n')}
  </div>
  <div class="su-tabset-panels">
${names.map((n, i) => `    <div class="su-tabset-panel" role="tabpanel" id="${id}-${i + 1}" aria-labelledby="${id}-tab-${i + 1}" tabindex="0"${i === at ? '' : ' hidden'}>${(v.say || SAY)[i % 6]}</div>`).join('\n')}
  </div>
</div>`;
  };
  window.SutraPage({
    controls: [
      { kind: 'state', options: ['default', 'hover', 'focused', 'disabled'] },
      { kind: 'seg', id: 'size', label: 'Size', options: ['small', 'medium'], value: 'medium' },
      { kind: 'toggle', id: 'icons', label: 'Icons' }, { kind: 'toggle', id: 'counts', label: 'Numbers', value: true }, { kind: 'toggle', id: 'wide', label: 'Full width' },
      { kind: 'area', id: 'names', label: 'Tabs, one on each line', hint: 'About\nReviews\nPhotos' },
    ],
    html, keep: ['disabled'], start: root => root.querySelectorAll('.su-tabset').forEach(el => window.SutraTabs(el)),
    events: { 'tabs:change': (e, set) => set({ at: e.detail.index, state: 'default' }) },
    hero: `<div style="width:260px">${html({ names: 'About\nReviews\nPhotos', at: 1, counts: false }, 'hero')}</div>`,
    examples: {
      all: [['Default', {}], ['Hover', { state: 'hover' }], ['Focused', { state: 'focused' }], ['Disabled', { state: 'disabled' }], ['One switched off', { off: 'Photos', counts: false }], ['Small', { size: 'small' }]],
      ways: [['Money in, money out', { names: 'All\nIn\nOut', counts: false, wide: true, at: 2, label: 'Your account', say: ['Everything that moved this month.', 'Your salary came, and waved.', 'It left again by Tuesday.'] }], ['With icons', { names: 'About\nReviews', icons: true, counts: false }], ['More than fit', { names: 'About\nReviews\nPhotos\nLocation\nCheck-in\nHouse rules', counts: false, at: 1 }]],
    },
  });
})();
