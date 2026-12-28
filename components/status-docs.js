(() => {
  const { escape: x, icon } = window.SutraKit;
  const WORD = { neutral: 'Kitchen closed', brand: 'Being cooked', info: 'On the way', success: 'Delivered', warning: 'Running late', error: 'Cancelled' };
  const NOTE = { neutral: 'opens at 11', brand: '12 min', info: '5 min away', success: '8:42 PM', warning: 'blame traffic', error: 'refund sent' };
  const ICON = { neutral: 'schedule', brand: 'restaurant', info: 'two_wheeler', success: 'check_circle', warning: 'warning', error: 'error' };
  const html = v => `<span class="su-status" data-tone="${v.tone}"${v.boxed ? ' data-boxed' : ''}>${v.icon ? icon(ICON[v.tone], '') : '<i></i>'}<span>${x(v.word)}</span>${v.more ? `<small>${x(NOTE[v.tone])}</small>` : ''}</span>`;
  const col = patch => `<div style="display:grid;justify-items:start;gap:${patch?.boxed ? 6 : 0}px">${Object.keys(WORD).map(t => html({ tone: t, word: WORD[t], ...patch })).join('')}</div>`;
  window.SutraPage({
    controls: [
      { kind: 'tone', label: 'Status', value: 'success' },
      { kind: 'toggle', id: 'boxed', label: 'In a box' }, { kind: 'toggle', id: 'icon', label: 'Icon' }, { kind: 'toggle', id: 'more', label: 'Second part' },
      { kind: 'text', id: 'word', label: 'Words', hint: v => WORD[v.tone], max: 24 },
    ],
    html, hero: `<div style="display:grid">${['info', 'success', 'warning'].map(t => html({ tone: t, word: WORD[t] })).join('')}</div>`,
    examples: { all: [['With a dot', col()], ['With an icon', col({ icon: true })], ['In a box', col({ boxed: true })]], ways: [['Dot and time', col({ more: true })], ['Icon and time', col({ icon: true, more: true })], ['Box, icon and time', col({ boxed: true, icon: true, more: true })]] },
  });
})();
