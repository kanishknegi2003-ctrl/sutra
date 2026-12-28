(() => {
  const { icon } = window.SutraKit;
  const SET = {
    cart: ['shopping_bag', 'burger', 'Your cart is on a diet', 'Add something it will regret in the morning.', 'Feed it', 'See offers', 'brand'],
    search: ['search', 'chai', 'No sushi in this street', 'Check the spelling, or lower your standards a little.', 'Clear the search', 'Try biryani', 'neutral'],
    orders: ['receipt_long', 'ramen', 'No orders yet', 'Your kitchen thanks you. Your stomach has questions.', 'Order something', 'Ask a friend', 'brand'],
    saved: ['bookmark', 'cake', 'Nothing saved', 'Save a dish and it waits for you here.', 'Find a crush', 'See bestsellers', 'brand'],
    offline: ['cloud_off', 'pizza', 'The internet went out to eat', 'Your cart is safe. We’ll be back when it is.', 'Try again', 'Call instead', 'warning'],
    failed: ['error', 'biryani', 'The kitchen dropped a plate', 'It’s us, not you. Try once more.', 'Try again', 'Get help', 'error'],
  };
  const btn = (w, t, s) => `<button type="button" class="btn" data-type="${t}" data-size="${s}"><span class="lab">${w}</span></button>`;
  const html = v => { const [i, p, title, say, a, b, tone] = SET[v.type], s = v.size === 'small' ? 'sm' : 'md'; return `<div class="su-empty"${v.size === 'small' ? ' data-size="small"' : ''}${v.boxed ? ' data-boxed' : ''}>
  ${v.pic ? `<img src="../assets/samples/${p}.svg" alt="">` : `<span class="su-empty-icon" data-tone="${tone}">${icon(i, '')}</span>`}
  <h3>${title}</h3>${v.say ? `\n  <p>${say}</p>` : ''}${v.button ? `\n  <div class="su-empty-do">${v.two ? btn(b, 'primary', s) : ''}${btn(a, 'secondary', s)}</div>` : ''}
</div>`; };
  const title = s => s[0].toUpperCase() + s.slice(1);
  window.SutraPage({
    controls: [
      { kind: 'pick', id: 'type', label: 'Type', options: Object.keys(SET) }, { kind: 'seg', id: 'size', label: 'Size', options: ['small', 'medium'], value: 'medium' },
      { kind: 'toggle', id: 'say', label: 'Second line', value: true }, { kind: 'toggle', id: 'pic', label: 'Picture' }, { kind: 'toggle', id: 'button', label: 'Button', value: true }, { kind: 'toggle', id: 'two', label: 'Second button', when: v => v.button }, { kind: 'toggle', id: 'boxed', label: 'Frame' },
    ],
    html, hero: `<div class="mini" style="transform:scale(.7);margin-block:-120px"><div style="width:300px">${html({ type: 'cart', say: true })}</div></div>`,
    examples: { all: Object.keys(SET).map(type => [title(type), { type, boxed: true }]), ways: [['Small, inside a list', { type: 'search', size: 'small', boxed: true }], ['With a picture', { type: 'orders', pic: true, boxed: true }], ['Two buttons', { type: 'offline', two: true, boxed: true }], ['Words only', { type: 'saved', button: false, boxed: true }]] },
  });
})();
