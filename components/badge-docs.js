(() => {
  const { escape: x, icon } = window.SutraKit;
  const WORD = { neutral: 'Sold out', brand: 'Bestseller', info: 'New', success: 'Pure veg', warning: 'Few left', error: 'Very spicy' };
  const ICON = { neutral: 'schedule', brand: 'star', info: 'bolt', success: 'check', warning: 'warning', error: 'error' };
  const html = v => `<span class="su-badge" data-tone="${v.tone}"${v.look === 'soft' ? '' : ` data-look="${v.look}"`}${v.size === 'medium' ? '' : ` data-size="${v.size}"`}>${v.icon ? icon(ICON[v.tone], '') : ''}<span>${x(v.word)}</span></span>`;
  const row = (list, patch) => `<div class="in-row">${list.map(t => html({ tone: t, look: 'soft', size: 'medium', word: WORD[t], ...patch })).join('')}</div>`, ALL = Object.keys(WORD);
  window.SutraPage({
    controls: [
      { kind: 'tone', label: 'Colour', value: 'brand' },
      { kind: 'seg', id: 'look', label: 'Look', options: ['soft', 'solid', 'outline'] },
      { kind: 'seg', id: 'size', label: 'Size', options: ['small', 'medium', 'large'], value: 'medium' },
      { kind: 'toggle', id: 'icon', label: 'Icon' },
      { kind: 'text', id: 'word', label: 'Words', hint: v => WORD[v.tone], max: 20 },
    ],
    html, hero: row(['brand', 'success', 'error'], { look: 'solid' }),
    examples: {
      all: [['Soft', row(ALL)], ['Solid', row(ALL, { look: 'solid' })], ['Outline', row(ALL, { look: 'outline' })]],
      ways: [['With icons', row(ALL, { icon: true })], ['Small', row(ALL, { size: 'small' })], ['Large', row(['brand', 'info', 'success'], { size: 'large' })]],
    },
  });
})();
