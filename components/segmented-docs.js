(() => {
  const { escape: x, icon, lines, state } = window.SutraKit;
  const ICONS = ['two_wheeler', 'takeout_dining', 'restaurant', 'schedule', 'star'];
  const html = (v, id) => {
    const names = lines(v.names).slice(0, 5), at = Math.min(v.at || 0, names.length - 1);
    return `<div class="su-segments" role="radiogroup" aria-label="How would you like it?"${v.size === 'small' ? ' data-size="small"' : ''}${v.wide ? ' data-wide' : ''}>
${names.map((n, i) => `  <label class="su-segment"${i === (at + 1) % names.length && v.state === 'hover' || i === at && v.state === 'focused' ? state(v.state) : ''}><input type="radio" name="${id}" value="${x(n)}"${i === at ? ' checked' : ''}${v.state === 'disabled' || v.off === n ? ' disabled' : ''}>${v.icons ? icon(ICONS[i], '') : ''}<span>${x(n)}</span></label>`).join('\n')}
</div>`;
  };
  window.SutraPage({
    controls: [
      { kind: 'state', options: ['default', 'hover', 'focused', 'disabled'] },
      { kind: 'seg', id: 'size', label: 'Size', options: ['small', 'medium'], value: 'medium' },
      { kind: 'toggle', id: 'icons', label: 'Icons' }, { kind: 'toggle', id: 'wide', label: 'Full width' },
      { kind: 'area', id: 'names', label: 'Choices, two to five, one on each line', hint: 'Delivery\nPickup\nDine in' },
    ],
    html, keep: ['disabled'],
    events: { change: (e, set) => set({ at: [...e.currentTarget.querySelectorAll('input')].indexOf(e.target), state: 'default' }) },
    hero: { names: 'Delivery\nPickup', at: 0 },
    examples: {
      all: [['Default', {}], ['Hover', { state: 'hover' }], ['Focused', { state: 'focused' }], ['Disabled', { state: 'disabled' }], ['One switched off', { off: 'Dine in' }], ['Small', { size: 'small' }]],
      ways: [['Two choices', { names: 'Veg\nNon veg', at: 0 }], ['With icons', { icons: true, names: 'Delivery\nPickup', at: 1 }], ['Full width', { wide: true, names: 'Day\nWeek\nMonth\nRegret', at: 3 }]],
    },
  });
})();
