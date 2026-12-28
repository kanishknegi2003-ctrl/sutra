(() => {
  const { escape: x } = window.SutraKit;
  const WORD = { live: 'Live', waiting: 'Reconnecting', over: 'Ended' };
  const html = v => `<span class="su-live"${v.tone === 'error' ? '' : ` data-tone="${v.tone}"`}${v.boxed ? ' data-boxed' : ''}${v.state && v.state !== 'live' && v.state !== 'default' ? ` data-state="${v.state}"` : ''}>${v.mark === 'bars' ? '<span class="su-live-bars" aria-hidden="true"><em></em><em></em><em></em></span>' : '<i></i>'}<b>${x(v.word)}</b>${v.more ? `<span>${x(v.note)}</span>` : ''}</span>`;
  const NOTE = v => ({ live: '1,204 watching the naan rise', waiting: 'blame the Wi-Fi', over: 'the naan has been eaten' })[v.state] || '';
  const base = { tone: 'error', mark: 'dot', note: '1,204 watching' };
  const col = list => `<div style="display:grid;justify-items:start;gap:8px">${list.map(v => html({ ...base, state: 'live', word: WORD[v.state || 'live'], ...v })).join('')}</div>`;
  window.SutraPage({
    controls: [
      { kind: 'state', options: ['live', 'waiting', 'over'] }, { kind: 'tone', label: 'Colour', value: 'error' },
      { kind: 'seg', id: 'mark', label: 'Mark', options: ['dot', 'bars'] },
      { kind: 'toggle', id: 'boxed', label: 'In a box' }, { kind: 'toggle', id: 'more', label: 'Second part' },
      { kind: 'text', id: 'word', label: 'Word', hint: v => WORD[v.state], max: 20 }, { kind: 'text', id: 'note', label: 'Second part', hint: NOTE },
    ],
    html, keep: ['waiting', 'over'], hero: col([{ boxed: true }, { more: true }]),
    examples: {
      all: [['Live', col([{}, { boxed: true }])], ['Waiting', col([{ state: 'waiting' }, { state: 'waiting', boxed: true }])], ['Over', col([{ state: 'over' }, { state: 'over', boxed: true }])]],
      ways: [['How many are watching', col([{ more: true }])], ['Rider on the way', col([{ tone: 'info', word: 'Moving', more: true, note: '2 km away, lost once' }])], ['Kitchen at work', col([{ mark: 'bars', tone: 'brand', word: 'Cooking', more: true, note: 'your biryani' }])]],
    },
  });
})();
