(() => {
  const { escape: x, icon } = window.SutraKit;
  const RULES = ['On orders over ₹299', 'Once per person, even if you ask nicely', 'Not together with other coupons'];
  const html = (v, id) => {
    const s = v.state, words = { default: 'On orders over ₹299', applied: 'You save ₹120', locked: 'Add ₹80 more to use it', over: 'It ended on Sunday. So did the diet.' }[s];
    const main = x(v.big), [first, ...rest] = main.split(' ');
    return `<article class="su-coupon" data-tone="${v.tone}" data-code="${x(v.word)}"${s === 'default' ? '' : ` data-state="${s}"`}>
  <div class="su-coupon-side"><b>${first}</b>${rest.join(' ')}</div>
  <div class="su-coupon-in">
    <div class="su-coupon-top"><span>${x(v.name)}<small role="status">${words}</small>${s === 'locked' ? '<i class="su-coupon-bar" style="--p:.73"></i>' : ''}</span>${['default', 'applied'].includes(s) ? `<button type="button" class="btn" data-type="${s === 'applied' ? 'primary' : 'secondary'}" data-size="sm" data-apply><span class="lab">${s === 'applied' ? 'Remove' : 'Apply'}</span></button>` : ''}</div>
    <div class="su-coupon-foot"><span class="su-coupon-code">${x(v.word)}</span>${v.rules ? `<button type="button" class="su-coupon-more" data-fold aria-expanded="${!!v.open}" aria-controls="${id}-rules">Small print${icon('expand_more', '')}</button>` : ''}</div>${v.rules ? `
    <div class="su-fold" id="${id}-rules"><ul>${RULES.map(r => `<li>${r}</li>`).join('')}</ul></div>` : ''}
  </div>
</article>`; };
  window.SutraPage({
    base: { open: false },
    controls: [
      { kind: 'state', options: ['default', 'applied', 'locked', 'over'] }, { kind: 'tone', label: 'Colour', value: 'brand', when: v => v.state === 'default' },
      { kind: 'toggle', id: 'rules', label: 'Small print', value: true },
      { kind: 'text', id: 'big', label: 'What you get', hint: '50% off', max: 14 }, { kind: 'text', id: 'name', label: 'In words', hint: 'Up to ₹120 off dinner', max: 40 }, { kind: 'text', id: 'word', label: 'Code', hint: 'HUNGRY', max: 12 },
    ],
    html, keep: ['applied', 'locked', 'over'],
    events: { 'coupon:change': (e, set) => { e.preventDefault(); set({ state: e.detail.applied ? 'applied' : 'default' }); }, 'fold:change': (e, set) => set({ open: e.detail.open }) },
    hero: `<div class="mini" style="margin-block:-120px"><div style="width:320px">${html({ state: 'default', tone: 'brand', big: '50% off', name: 'Up to ₹120 off dinner', word: 'HUNGRY' }, 'hero')}</div></div>`,
    examples: {
      all: [['Default', {}], ['Applied', { state: 'applied' }], ['Locked', { state: 'locked' }], ['Over', { state: 'over' }]],
      ways: [['Small print open', { open: true }], ['Free delivery', { tone: 'success', big: 'Free delivery', name: 'The rider still gets paid', word: 'NOFEES', rules: false }], ['Money back', { tone: 'info', big: '₹50 back', name: 'In your wallet by tomorrow', word: 'BOOMERANG', rules: false }]],
    },
  });
})();
