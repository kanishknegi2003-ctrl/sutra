(() => {
  const { icon, state } = window.SutraKit, T = [['Home', 'home'], ['Search', 'search'], ['Cart', 'shopping_bag'], ['Orders', 'receipt_long'], ['You', 'person']];
  const html = v => { const list = T.slice(0, +v.many), at = Math.min(v.at || 0, list.length - 1); return `<nav class="su-tabs" data-corners aria-label="Main"${v.look === 'words' ? '' : ` data-look="${v.look}"`}>
${list.map(([n, i], k) => `  <a class="su-tab" href="#${n.toLowerCase()}"${k === at ? ' aria-current="page"' : ''}${v.state === 'hover' && k === (at + 1) % list.length || v.state === 'focused' && k === at ? state(v.state) : ''}><span class="su-tab-pic">${icon(i, '')}${v.count && n === 'Cart' ? '<span class="su-count" data-tone="brand">3</span>' : ''}</span><span>${n}</span></a>`).join('\n')}
</nav>`; };
  window.SutraPage({
    controls: [
      { kind: 'state', options: ['default', 'hover', 'focused'] }, { kind: 'seg', id: 'look', label: 'Look', options: ['words', 'pill', 'icons'] }, { kind: 'seg', id: 'many', label: 'How many', options: ['3', '4', '5'], value: '5' },
      { kind: 'toggle', id: 'count', label: 'Number on the cart', value: true },
    ],
    html: (v, id) => id === 'preview' ? `<div class="phone"><div class="phone-in"><div class="phone-hint">${['Home', 'Search', 'Cart', 'Orders', 'You'][Math.min(v.at || 0, v.many - 1)]}</div></div><div class="phone-foot">${html(v)}</div></div>` : html(v), code: html, keep: [],
    events: { click: (e, set) => { const a = e.target.closest('.su-tab'); if (a) { e.preventDefault(); set({ at: [...a.parentNode.children].indexOf(a), state: 'default' }); } } },
    hero: `<div style="width:220px">${html({ look: 'icons', many: 4, count: true })}</div>`,
    examples: { all: [['Default', { state: 'default' }], ['Hover', { state: 'hover' }], ['Focused', { state: 'focused' }]], ways: [['Icon and word', { look: 'words', many: 4, at: 1 }], ['Only the current word', { look: 'pill', at: 2 }], ['Only icons', { look: 'icons', at: 3 }]] },
  });
})();
