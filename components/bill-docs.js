(() => {
  const { icon, state } = window.SutraKit, r = n => `₹${n.toLocaleString('en-IN')}`;
  const html = v => {
    const tax = Math.round(v.items * .05), del = v.free ? 0 : 40, off = v.coupon ? 100 : 0, tip = v.tip ? 30 : 0, total = v.items + tax + del + 5 + tip - off, saved = off + (v.free ? 40 : 0);
    return `<section class="su-bill" aria-label="Bill">
  <button type="button" class="su-bill-top" data-fold aria-expanded="${!!v.open}"${state(v.state)}><span>The damage</span>${icon('expand_more', 'su-turn')}</button>
  <div class="su-fold"><dl>
    <div><dt>Food</dt><dd data-roll="${r(v.items)}">${r(v.items)}</dd></div>
    <div><dt>Delivery</dt><dd>${v.free ? '<s>₹40</s><em>Free</em>' : '₹40'}</dd></div>
    <div><dt>Packing<small>So the soup stays in</small></dt><dd>₹5</dd></div>
    <div><dt>Taxes</dt><dd>${r(tax)}</dd></div>${v.tip ? '\n    <div><dt>Tip for your rider</dt><dd>₹30</dd></div>' : ''}${v.coupon ? '\n    <div data-good><dt>Coupon HUNGRY</dt><dd>−₹100</dd></div>' : ''}
  </dl></div>
  <div class="su-bill-pay"><span>To pay</span><span data-roll="${r(total)}">${r(total)}</span></div>${saved ? `\n  <div class="su-bill-saved">You saved ${r(saved)}. Buy yourself something nice.</div>` : ''}
</section>`;
  };
  window.SutraPage({
    controls: [
      { kind: 'state', options: ['default', 'hover', 'focused'] }, { kind: 'range', id: 'items', label: 'Price of the food', min: 100, max: 2000, step: 20, value: 640 },
      { kind: 'toggle', id: 'open', label: 'Open', value: true }, { kind: 'toggle', id: 'coupon', label: 'Coupon', value: true }, { kind: 'toggle', id: 'free', label: 'Free delivery', value: true }, { kind: 'toggle', id: 'tip', label: 'Tip' },
    ],
    html, keep: [], own: '[data-roll]', start: root => window.SutraParts.rolls(root), events: { 'fold:change': (e, set) => set({ open: e.detail.open, state: 'default' }) },
    hero: `<div style="width:220px">${html({ items: 640, open: false, coupon: true })}</div>`,
    examples: { all: [['Open', {}], ['Closed', { open: false }], ['Hover', { open: false, state: 'hover' }], ['Focused', { open: false, state: 'focused' }]], ways: [['No savings', { coupon: false, free: false }], ['With a tip', { tip: true, coupon: false }]] },
  });
})();
