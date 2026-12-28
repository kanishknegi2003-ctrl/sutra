(() => {
  const html = v => `<nav class="su-pages" data-page="${Math.min(v.page, v.total)}" data-total="${v.total}"${v.look === 'short' ? ' data-look="short"' : ''}${v.size === 'small' ? ' data-size="small"' : ''}${v.state && v.state !== 'default' ? ` data-show="${v.state}"` : ''} aria-label="Pages"></nav>`;
  window.SutraPage({
    controls: [
      { kind: 'state', options: ['default', 'hover', 'focused'] }, { kind: 'seg', id: 'look', label: 'Look', options: ['numbers', 'short'] }, { kind: 'seg', id: 'size', label: 'Size', options: ['small', 'medium'], value: 'medium' },
      { kind: 'range', id: 'total', label: 'How many pages', min: 1, max: 40, value: 12 },
    ],
    html: v => html({ ...v, page: v.page || 1 }), code: v => html({ ...v, state: 'default', page: v.page || 1 }), keep: [], own: '.su-pages', start: root => window.SutraPagesAll(root),
    events: { 'page:change': (e, set) => set({ page: e.detail.page, state: 'default' }) },
    hero: { look: 'short', page: 3, total: 12 },
    examples: { all: [['Default', { page: 1, total: 4, state: 'default' }], ['Hover', { page: 1, total: 4, state: 'hover' }], ['Focused', { page: 1, total: 4, state: 'focused' }]], ways: [['In the middle', { page: 6 }], ['At the end', { page: 12 }], ['Short', { look: 'short', page: 6 }], ['Small', { size: 'small', page: 3 }]] },
  });
})();
