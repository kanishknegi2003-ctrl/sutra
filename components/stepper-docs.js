(() => {
  const { icon, state } = window.SutraKit;
  const html = (v, id) => `<div class="su-stepper" role="group" aria-label="Butter naan" data-value="${v.n}" data-min="${v.add ? 0 : 1}" data-max="${v.max || 10}"${v.size === 'small' ? ' data-size="small"' : ''}${v.state === 'disabled' ? ' data-disabled' : ''}${v.state === 'focused' ? state(v.state) : ''}>
  <button type="button" data-by="-1" aria-label="One less">${icon('remove', '')}</button>
  <output aria-live="polite">${v.n}</output>
  <button type="button" data-by="1" aria-label="One more"${v.state === 'hover' ? state(v.state) : ''}>${icon('add', '')}</button>
  <input type="hidden" name="${id}" value="${v.n}">${v.add ? `\n  <button type="button" class="su-stepper-add" data-by="1"${v.state === 'hover' ? state(v.state) : ''}>${icon('add', '')}Add</button>` : ''}
</div>`;
  const dish = (n, pic, extra) => `<div class="dish"><img src="../assets/samples/${pic}.svg" alt=""><div>${n}<small>${extra}</small></div>`;
  window.SutraPage({
    controls: [
      { kind: 'state', options: ['default', 'hover', 'focused', 'disabled'] }, { kind: 'seg', id: 'size', label: 'Size', options: ['small', 'medium'], value: 'medium' },
      { kind: 'range', id: 'n', label: 'How many', max: 10, value: 0 }, { kind: 'toggle', id: 'add', label: 'Add button at zero', value: true },
    ],
    html: (v, id) => html({ ...v, n: v.add ? v.n : Math.max(1, v.n) }, id), keep: ['disabled'], own: 'output', start: root => window.SutraSteppers(root),
    events: { 'stepper:change': (e, set) => set({ n: e.detail.value, state: 'default' }) },
    hero: { n: 0 },
    examples: {
      all: [['Default', { n: 0 }], ['Hover', { n: 0, state: 'hover' }], ['Focused', { n: 0, state: 'focused' }], ['Disabled', { n: 0, state: 'disabled' }], ['Small', { n: 0, size: 'small' }]],
      ways: [['Added', { n: 2 }], ['Hover', { n: 2, state: 'hover' }], ['Focused', { n: 2, state: 'focused' }], ['As many as allowed', { n: 10 }], ['Disabled', { n: 2, state: 'disabled' }], ['Small', { n: 2, size: 'small' }], ['Without the Add button', { n: 1, add: false }], ['In a menu', `<div>${dish('Midnight ramen', 'ramen', '₹320')}${html({ n: 0, add: true, size: 'small' }, 'a')}</div>${dish('Emergency cake', 'cake', '₹180')}${html({ n: 2, add: true, size: 'small' }, 'b')}</div></div>`]],
    },
  });
})();
