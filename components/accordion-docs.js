(() => {
  const { icon, state } = window.SutraKit;
  const Q = [['two_wheeler', 'Where is my food?', 'Two streets away. Your rider is arguing with a cow, and the cow is winning.'], ['close', 'Can I cancel?', 'Yes, until the chef starts chopping. After that it’s yours, with love.'], ['takeout_dining', 'Why do I pay ₹5 for packing?', 'So the soup stays in the soup.'], ['warning', 'Is the biryani really that spicy?', 'The chef laughed when we asked. Take that as a yes.']];
  const html = (v, id) => `<div class="su-acc"${v.look === 'apart' ? ' data-apart' : ''}${v.one ? ' data-one' : ''}${v.icons ? ' data-icons' : ''}>
${Q.slice(0, v.many || 4).map(([i, q, a], k) => `  <div class="su-acc-part">
    <h3><button type="button" class="su-acc-top" data-fold aria-expanded="${v.open.includes(k)}" aria-controls="${id}-${k}"${k === 0 ? state(v.state) : ''}>${v.icons ? icon(i, '') : ''}<span>${q}</span>${icon('expand_more', 'su-turn')}</button></h3>
    <div class="su-fold" id="${id}-${k}"><div class="su-acc-say"><p>${a}</p></div></div>
  </div>`).join('\n')}
</div>`;
  const shut = { open: [], many: 2 };
  window.SutraPage({
    base: { open: [0] },
    controls: [
      { kind: 'state', options: ['default', 'hover', 'focused'] }, { kind: 'seg', id: 'look', label: 'Look', options: ['together', 'apart'] },
      { kind: 'toggle', id: 'one', label: 'One at a time', value: true }, { kind: 'toggle', id: 'icons', label: 'Icons' },
    ],
    html, keep: [],
    events: { 'fold:change': (e, set, v) => setTimeout(() => { v.open = [...document.querySelectorAll('#live .su-acc-top')].flatMap((b, i) => b.getAttribute('aria-expanded') === 'true' ? [i] : []); set({ state: 'default' }); }) },
    hero: `<div class="mini" style="transform:scale(.56);margin-block:-120px"><div style="width:320px">${html({ open: [0], many: 3 }, 'h')}</div></div>`,
    examples: { all: [['Closed', shut], ['Open', { open: [0], many: 2 }], ['Hover', { ...shut, state: 'hover' }], ['Focused', { ...shut, state: 'focused' }]], ways: [['Together', { icons: true, open: [2] }], ['Apart', { look: 'apart', open: [1], many: 3 }]] },
  });
})();
