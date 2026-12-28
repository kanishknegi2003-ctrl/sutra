(() => {
  const { escape: x, icon } = window.SutraKit;
  const code = v => `<button type="button" class="btn" data-type="secondary" data-size="md" data-tip="${x(v.words)}"${v.more ? ` data-tip-title="${x(v.title)}"` : ''}${v.from === 'top' ? '' : ` data-tip-side="${v.from}"`}${v.press ? ' data-tip-press' : ''}><span class="lab">${v.press ? 'Press me' : 'Point at me'}</span></button>`;
  const still = v => `<div class="su-tip" data-corners data-at="${v.from}">${v.more ? `<b>${x(v.title)}</b>` : ''}<span>${x(v.words)}</span><i></i></div>`;
  const say = (side, words = 'It’s just water and optimism') => still({ from: side, words });
  window.SutraPage({
    controls: [
      { kind: 'pick', id: 'from', label: 'Side', options: ['top', 'bottom', 'left', 'right'] }, { kind: 'toggle', id: 'more', label: 'Title' }, { kind: 'toggle', id: 'press', label: 'On a press' },
      { kind: 'text', id: 'words', label: 'Words', hint: 'It’s just water and optimism', max: 100 }, { kind: 'text', id: 'title', label: 'Title', hint: 'Packing, ₹5', max: 30, when: v => v.more },
    ],
    html: (v, id) => id === 'preview' ? code(v).replace('data-size="md"', 'data-size="lg"') : still(v), code,
    hero: say('top', 'Extra spicy'),
    examples: { all: [['Above', say('top')], ['Below', say('bottom')], ['On the left', say('left')], ['On the right', say('right')]], ways: [['With a title', { more: true, from: 'top', title: 'Packing, ₹5', words: 'So the soup stays in the soup' }], ['Longer', say('bottom', 'Taxes go to the government. We asked if they take biryani instead. They don’t.')]] },
  });
})();
