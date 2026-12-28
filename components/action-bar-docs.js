(() => {
  const { escape: x, icon, state } = window.SutraKit;
  const WORD = { one: 'Place order', two: 'Place order', total: 'Pay now', icons: 'Add to cart' };
  const html = v => {
    const busy = v.state === 'loading', off = v.state === 'disabled', words = x(v.word);
    const main = `<button type="button" class="btn" data-type="secondary" data-size="lg" data-main${busy ? ' aria-busy="true"' : ''}${off ? ' disabled' : ''}${['hover', 'focused'].includes(v.state) ? state(v.state) : ''}>${busy ? '<span class="su-spin"><i></i></span><span class="lab">One moment</span>' : `<span class="lab">${words}</span>`}</button>`;
    const front = { one: '', two: '<button type="button" class="btn" data-type="primary" data-size="lg"><span class="lab">Add more</span></button>', total: '<span class="su-actions-sum"><small>To pay</small><b>₹540</b></span>', icons: ['bookmark:Save', 'share:Share'].map(s => { const [i, n] = s.split(':'); return `<button type="button" class="btn" data-type="primary" data-size="lg" data-icon aria-label="${n}">${icon(i, '')}</button>`; }).join('') }[v.type];
    return `<div class="su-actions" role="group" aria-label="What next"${v.hides ? ' data-hides' : ''}>${v.note ? `
  <div class="su-actions-note" data-tone="${off ? 'warning' : 'success'}">${icon(off ? 'schedule' : 'local_offer', '')}<span>${off ? 'The kitchen opens at 6 pm' : 'You save ₹80. That’s a chai and a half.'}</span></div>` : ''}
  <div class="su-actions-row">${front}${main}</div>
</div>`; };
  const phone = v => `<div class="phone"><div class="phone-scroll" tabindex="0" role="region" aria-label="A pretend menu"><div class="phone-in" style="padding-bottom:120px">${[['Midnight ramen', 'ramen'], ['Double trouble burger', 'burger'], ['Emergency cake', 'cake'], ['Biryani Before Bed', 'biryani'], ['Pizza for one', 'pizza'], ['Gossip chai', 'chai'], ['Second ramen', 'ramen'], ['Regret burger', 'burger'], ['Apology cake', 'cake']].map(([n, p]) => `<div class="dish"><img src="../assets/samples/${p}.svg" alt=""><div>${n}<small>₹160</small></div></div>`).join('')}</div></div>${html(v)}</div>`;
  let back;
  const page = window.SutraPage({
    controls: [
      { kind: 'pick', id: 'type', label: 'Type', options: ['one', 'two', 'total', 'icons'], value: 'total' }, { kind: 'state', options: ['default', 'hover', 'focused', 'loading', 'disabled'] },
      { kind: 'toggle', id: 'note', label: 'Line above' }, { kind: 'toggle', id: 'hides', label: 'Hide on scroll' },
      { kind: 'text', id: 'word', label: 'Words', hint: v => WORD[v.type], max: 24 },
    ],
    html: (v, id) => id === 'preview' ? phone(v) : html(v), code: html, keep: ['loading', 'disabled'],
    events: { click: (e, set) => { if (!e.target.closest('[data-main]')) return; const live = e.currentTarget; set({ state: 'loading' }); clearTimeout(back); back = setTimeout(() => { if (page.v.state === 'loading' && live.isConnected) { page.set({ state: 'default' }); window.Sutra.say('Done. The kitchen knows.'); } }, 1800); } },
    hero: `<div class="mini" style="margin-block:-120px"><div style="width:340px">${html({ type: 'total', word: 'Pay now', state: 'default' })}</div></div>`,
    examples: {
      all: [['Default', {}], ['Hover', { state: 'hover' }], ['Focused', { state: 'focused' }], ['Loading', { state: 'loading' }], ['Disabled', { state: 'disabled' }]],
      ways: [['One thing to do', { type: 'one', word: WORD.one }], ['Two', { type: 'two', word: WORD.two }], ['With icons', { type: 'icons', word: WORD.icons }], ['Good news above it', { note: true }], ['Why it is off', { note: true, state: 'disabled' }]],
    },
  });
})();
