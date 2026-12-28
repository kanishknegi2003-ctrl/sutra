(() => {
  const { icon, state } = window.SutraKit;
  const SET = {
    dish: { pic: 'ramen', tag: ['brand', 'Bestseller'], name: 'Midnight ramen', say: 'Spicy enough to text your ex.', by: '4.6' },
    place: { pic: 'biryani', tag: ['error', '50% off'], name: 'Biryani Before Bed', say: 'Biryani, kebabs, bad decisions', by: '4.8' },
    order: { pic: 'burger', tag: ['success', 'Delivered'], name: 'Double trouble burger', say: 'Delivered at 1:12 am. We don’t judge.' },
  };
  const btn = (w, t) => `<button type="button" class="btn" data-type="${t}" data-size="md"><span class="lab">${w}</span></button>`;
  const step = (id, n = 0) => `<div class="su-stepper" role="group" aria-label="Midnight ramen" data-value="${n}" data-min="0" data-max="10">
        <button type="button" data-by="-1" aria-label="One less">${icon('remove', '')}</button>
        <output aria-live="polite">${n}</output>
        <button type="button" data-by="1" aria-label="One more">${icon('add', '')}</button>
        <input type="hidden" name="${id}" value="${n}">
        <button type="button" class="su-stepper-add" data-by="1">${icon('add', '')}Add</button>
      </div>`;
  const foot = (v, id) => ({
    dish: `<div class="su-card-foot"><div class="su-price"><b>₹320</b></div>${v.state === 'sold out' ? '<span class="su-badge" data-tone="neutral"><span>Sold out</span></span>' : step(id, v.n)}</div>`,
    place: `<div class="su-card-foot"><p>${v.state === 'sold out' ? 'Asleep. Opens at 6 pm' : '25 min, 2 km away'}</p><p>₹300 for one</p></div>`,
    order: `<div class="su-card-foot" data-wide>${btn('Help', 'primary')}${btn('Order again', 'secondary')}</div>`,
  })[v.type];
  const html = (v, id) => { const s = SET[v.type]; return `<article class="su-card"${v.way === 'side' ? ' data-way="side"' : ''}${v.state === 'sold out' ? ' data-off' : state(v.state)}>${v.pic ? `
  <div class="su-card-pic"><img src="../assets/samples/${s.pic}.svg" alt="">${v.tag && v.way !== 'side' ? `<span class="su-badge su-card-tag" data-tone="${s.tag[0]}" data-look="solid"><span>${s.tag[1]}</span></span>` : ''}</div>` : ''}
  <div class="su-card-in">
    <div class="su-card-top">${v.type === 'dish' ? '<span class="su-veg" data-is="nonveg" data-size="small" role="img" aria-label="Non-veg"></span>' : ''}<button type="button" class="su-card-link">${s.name}</button>${s.by && !(v.save && !v.pic) ? `<span class="su-rating" data-size="small"><span class="su-badge" data-tone="neutral" data-look="outline" data-size="small" role="img" aria-label="${s.by} of 5"><span class="su-star"></span><span>${s.by}</span></span></span>` : ''}</div>
    <p>${s.say}</p>
    ${foot(v, id)}
  </div>${v.save && v.pic && v.way !== 'side' ? `
  <label class="su-x su-card-save"><input type="checkbox" aria-label="Save ${s.name}"${v.saved ? ' checked' : ''}>${icon('bookmark', '')}</label>` : ''}
</article>`; };
  window.SutraPage({
    base: { n: 0, saved: false },
    controls: [
      { kind: 'pick', id: 'type', label: 'Type', options: ['dish', 'place', 'order'] }, { kind: 'state', options: ['default', 'hover', 'focused', 'sold out'] },
      { kind: 'seg', id: 'way', label: 'Picture', options: ['top', 'side'], when: v => v.pic },
      { kind: 'toggle', id: 'pic', label: 'Picture', value: true }, { kind: 'toggle', id: 'tag', label: 'Tag', value: true, when: v => v.pic && v.way !== 'side' }, { kind: 'toggle', id: 'save', label: 'Save button', value: true, when: v => v.pic && v.way !== 'side' },
    ],
    html, keep: ['sold out'], own: 'output', events: { 'stepper:change': (e, set) => set({ n: e.detail.value }), change: (e, set) => { if (e.target.closest('.su-card-save')) set({ saved: e.target.checked }); } }, start: root => window.SutraSteppers(root),
    hero: `<div class="mini" style="transform:scale(.46);margin-block:-120px"><div style="width:300px">${html({ type: 'dish', way: 'top', pic: true, tag: true, save: true }, 'h')}</div></div>`,
    examples: {
      all: [['Default', {}], ['Hover', { state: 'hover' }], ['Focused', { state: 'focused' }], ['Sold out', { state: 'sold out' }]],
      ways: [['A place', { type: 'place' }], ['An old order', { type: 'order', save: false }], ['Picture at the side', { way: 'side' }], ['Without a picture', { type: 'order', pic: false }]],
    },
  });
})();
