(() => {
  const { icon, state } = window.SutraKit, FREE = 500, EACH = 160;
  const html = v => { const total = v.n * EACH, left = FREE - total; return `<div class="su-cart"${v.n ? '' : ' data-empty'}>${v.more ? `
  <div class="su-cart-more"${left > 0 ? '' : ' data-done'} style="--p:${Math.min(1, total / FREE)}"><span>${left > 0 ? `₹${left} more and delivery is free` : 'Delivery is free. You earned it.'}</span><i></i></div>` : ''}
  <button type="button" class="su-cart-go"${state(v.state)}>${v.pics ? `
    <span class="su-cart-pics">${['ramen', 'burger', 'cake'].slice(0, Math.max(1, Math.min(3, v.n))).map(p => `<img src="../assets/samples/${p}.svg" alt="">`).join('')}</span>` : ''}
    <span>${v.n} item${v.n === 1 ? '' : 's'}${v.saved ? `<small>You saved ₹${v.n * 20}</small>` : ''}</span>
    <span class="su-cart-view"><span data-roll="₹${total}">₹${total}</span></span>
    <span class="su-cart-view">View cart${icon('arrow_forward', '')}</span>
  </button>
</div>`; };
  const rolls = r => window.SutraParts.rolls(r);
  const phone = v => `<div class="phone"><div class="phone-in">${[['Midnight ramen', 'ramen'], ['Double trouble burger', 'burger'], ['Emergency cake', 'cake'], ['Biryani Before Bed', 'biryani']].map(([n, p]) => `<div class="dish"><img src="../assets/samples/${p}.svg" alt=""><div>${n}<small>₹${EACH}</small></div></div>`).join('')}</div><div class="phone-foot">${html(v)}</div></div>`;
  window.SutraPage({
    controls: [
      { kind: 'state', options: ['default', 'hover', 'focused'] }, { kind: 'range', id: 'n', label: 'Items in the cart', max: 9, value: 2 },
      { kind: 'toggle', id: 'pics', label: 'Pictures' }, { kind: 'toggle', id: 'saved', label: 'Money saved' }, { kind: 'toggle', id: 'more', label: 'Free delivery bar', value: true },
    ],
    html: (v, id) => id === 'preview' ? phone(v) : html(v), code: html, keep: [], own: '[data-roll]', start: rolls,
    hero: `<div style="width:240px">${html({ n: 3, saved: false }).replace(/<span class="su-cart-view">View.*?<\/span>/, `<span class="su-cart-view">${icon('arrow_forward', '')}</span>`)}</div>`,
    examples: { all: [['Default', { n: 2, more: false }], ['Hover', { n: 2, more: false, state: 'hover' }], ['Focused', { n: 2, more: false, state: 'focused' }]], ways: [['With pictures', { n: 3, pics: true, more: false }], ['Money saved', { n: 3, saved: true, more: false }], ['Almost free delivery', { n: 2 }], ['Free delivery', { n: 4 }]] },
  });
})();
