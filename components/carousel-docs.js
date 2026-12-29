(() => {
  const { icon } = window.SutraKit;
  const SET = {
    trips: [['beach', 'Goa, again', 'From ₹4,200. Sand included'], ['mountains', 'Manali, in socks', 'From ₹3,100. Bring a jumper'], ['chai', 'Your own balcony', 'Free. Nobody will ask for photos']],
    music: [['record', 'Songs to do dishes to', '42 songs, 1 plate washed'], ['mountains', 'Long drive, no signal', '3 hours of the same chorus'], ['cake', 'It’s my birthday', 'On repeat until somebody notices']],
    offers: [['biryani', 'Half off biryani', 'Until midnight, or until it’s gone'], ['sneakers', 'Run, they’re ₹1,999', 'Also good for walking slowly'], ['pizza', 'Buy one, share none', 'We won’t tell anyone']],
  };
  const words = ([, t, s]) => `<div class="su-carousel-words"><strong>${t}</strong><span>${s}</span></div>`;
  const slide = ([pic, ...w], v) => `<div class="su-carousel-slide"><a class="su-carousel-pic" href="#" aria-label="${w.join('. ')}"><img src="../assets/samples/${pic}.svg" alt="" draggable="false">${v.words === false ? '' : words([pic, ...w])}</a></div>`;
  const card = ([pic, t, s]) => `<div class="su-carousel-slide"><article class="su-card"><div class="su-card-pic"><img src="../assets/samples/${pic}.svg" alt="" draggable="false"></div><div class="su-card-in"><div class="su-card-top"><button type="button" class="su-card-link">${t}</button></div><p>${s}</p></div></article></div>`;
  const CARDS = [['sneakers', 'Fast feet', '₹1,999'], ['record', 'Old songs', '₹899'], ['beach', 'A weekend', '₹4,200'], ['chai', 'The good chai', '₹40'], ['cake', 'Regret, sliced', '₹350'], ['mountains', 'Fresh air', 'Free']];
  const html = v => `<section class="su-carousel" aria-roledescription="carousel" aria-label="${v.label || 'Picked for you'}"${v.show !== 'one' ? ` data-show="${v.show}"` : ''}${v.ratio && v.ratio !== '16:9' ? ` data-ratio="${v.ratio.replace(':', '/')}"` : ''}${v.auto ? ' data-auto="5"' : ''}${v.slide ? ` style="--slide:${v.slide}px"` : ''}>
  <div class="su-carousel-in">
    <div class="su-carousel-rail" tabindex="0">
      ${(v.show === 'many' ? CARDS.map(card) : SET[v.what || 'trips'].map(s => slide(s, v))).join('\n      ')}
    </div>${v.arrows === false ? '' : `
    <button type="button" class="su-carousel-go" data-go="-1" aria-label="Previous" aria-disabled="true">${icon('left', '')}</button>
    <button type="button" class="su-carousel-go" data-go="1" aria-label="Next">${icon('right', '')}</button>`}
  </div>${v.dots === false && !v.auto ? '' : `
  <div class="su-carousel-foot">${v.dots === false ? '' : '<div class="su-dots" aria-hidden="true"></div>'}${v.auto ? `<button type="button" class="su-x" data-pause aria-label="Pause">${icon('pause', '')}</button>` : ''}</div>`}
</section>`;
  const start = root => root.querySelectorAll('.su-carousel').forEach(el => window.SutraCarousel(el));
  window.SutraPage({
    controls: [
      { kind: 'seg', id: 'show', label: 'In view', options: ['one', 'peek', 'many'], value: 'peek' },
      { kind: 'seg', id: 'ratio', label: 'Shape', options: ['16:9', '4:3', '1:1'], when: v => v.show !== 'many' },
      { kind: 'pick', id: 'what', label: 'Pictures', options: Object.keys(SET), when: v => v.show !== 'many' },
      { kind: 'toggle', id: 'arrows', label: 'Arrows', value: true }, { kind: 'toggle', id: 'dots', label: 'Dots', value: true }, { kind: 'toggle', id: 'words', label: 'Words', value: true, when: v => v.show !== 'many' }, { kind: 'toggle', id: 'auto', label: 'By itself' },
    ],
    html, start, own: '.su-dots,.su-carousel-go,[data-pause]',
    events: { click: e => { if (e.target.closest('.su-carousel-pic')) e.preventDefault(); } },
    hero: `<div style="width:280px">${html({ show: 'peek', what: 'trips', ratio: '16:9', arrows: false })}</div>`,
    examples: {
      all: [['One at a time', { show: 'one' }], ['A peek at the next', { show: 'peek' }], ['As many as fit', { show: 'many', auto: false }], ['Moves by itself', { show: 'one', auto: true, what: 'offers' }]],
      ways: [['Playlists', { show: 'peek', what: 'music', ratio: '1:1', arrows: false }], ['Only pictures', { show: 'one', words: false, ratio: '4:3' }], ['Things to buy', { show: 'many', dots: false }]],
    },
  });
})();
