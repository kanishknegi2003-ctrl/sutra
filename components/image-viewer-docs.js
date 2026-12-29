(() => {
  const { icon } = window.SutraKit;
  const SET = {
    trip: [['beach', 'Day one', 'Nobody has a sunburn yet.'], ['mountains', 'Day three', 'We took a wrong turn. A good one.'], ['chai', 'Day four', 'The best thing we did all week.'], ['ramen', 'Day five', 'Yes, again.']],
    shoes: [['sneakers', 'From the side', 'The good side.'], ['record', 'In the box', 'Not included. We just like it.'], ['mountains', 'Outdoors', 'They claim to be waterproof.']],
    dinner: [['biryani', 'Before', 'So much hope.'], ['pizza', 'Also before', 'We were hungry.'], ['cake', 'After', 'No regrets. One regret.']],
  };
  const src = f => `../assets/samples/${f}.svg`;
  const panel = (v, id) => { const list = SET[v.type || 'trip'], at = v.at || 0; return `<div class="su-panel" data-kind="viewer" tabindex="-1">
    <div class="su-viewer-top">
      <span class="su-viewer-count" aria-live="polite">${at + 1} of ${list.length}</span>${v.zoom === false ? '' : `
      <button type="button" class="su-x" data-zoom="-1" aria-label="Zoom out" aria-disabled="${!v.near}">${icon('remove', '')}</button>
      <button type="button" class="su-x" data-zoom="1" aria-label="Zoom in">${icon('add', '')}</button>`}
      <button type="button" class="su-x" data-shut="close" aria-label="Close">${icon('close', '')}</button>
    </div>
    <div class="su-viewer-stage">
      <div class="su-viewer-track"${at ? ` style="--i:${at}"` : ''}>
${list.map(([f, t, s], i) => `        <figure class="su-viewer-slide"><div class="su-viewer-pic"><img src="${src(f)}" alt="${t}"${v.near && i === at ? ' style="--zoom:2.4"' : ''}></div>${v.words === false ? '' : `<figcaption><strong>${t}</strong>${s}</figcaption>`}</figure>`).join('\n')}
      </div>
      <button type="button" class="su-viewer-go" data-go="-1" aria-label="Previous"${at ? '' : ' aria-disabled="true"'}>${icon('left', '')}</button>
      <button type="button" class="su-viewer-go" data-go="1" aria-label="Next"${at === list.length - 1 ? ' aria-disabled="true"' : ''}>${icon('right', '')}</button>
    </div>${v.thumbs === false ? '' : `
    <div class="su-viewer-foot"><div class="su-thumbs" role="radiogroup" aria-label="Pictures">
${list.map(([f, t], i) => `      <div class="su-thumb" data-size="small"><div class="su-thumb-pic"><img src="${src(f)}" alt=""></div><input type="radio" name="${id}-at" aria-label="${t}"${i === at ? ' checked' : ''}></div>`).join('\n')}
    </div></div>`}
  </div>`; };
  const dialog = (v, id) => `<dialog class="su-over" data-kind="viewer" id="${id}" aria-label="Pictures">\n  ${panel(v, id)}\n</dialog>`;
  const row = (v, id) => `<div class="su-thumbs">
${SET[v.type || 'trip'].map(([f, t], i) => `  <button type="button" class="su-thumb" data-size="large" data-opens="${id}" data-at="${i}" aria-label="${t}, open"><span class="su-thumb-pic"><img src="${src(f)}" alt=""></span></button>`).join('\n')}
</div>`;
  const box = (v, id) => `<div class="view-box">${panel(v, id)}</div>`;
  window.SutraPage({
    controls: [
      { kind: 'seg', id: 'type', label: 'Pictures', options: Object.keys(SET) },
      { kind: 'toggle', id: 'thumbs', label: 'Thumbnails', value: true }, { kind: 'toggle', id: 'words', label: 'Words', value: true }, { kind: 'toggle', id: 'zoom', label: 'Zoom buttons', value: true },
    ],
    html: (v, id) => id === 'preview' ? row(v, 'shown') : box(v, id),
    code: v => `${row(v, 'my-pictures')}\n\n${dialog(v, 'my-pictures')}`,
    // The dialog is made when a picture is pressed, so it covers the whole website.
    events: { click: (e, set, v) => {
      const b = e.target.closest('[data-opens]');
      if (!b) return;
      document.getElementById('shown')?.remove();
      const hold = document.createElement('div');
      hold.innerHTML = dialog(v, 'shown');
      const el = hold.firstElementChild;
      document.body.append(el);
      el.addEventListener('close', () => el.remove());
    } },
    hero: `<div class="mini">${box({ at: 0, zoom: false, thumbs: true }, 'hero')}</div>`,
    examples: {
      all: [['Open', { at: 0 }], ['Zoomed in', { near: true, at: 1, thumbs: false, words: false }], ['The last one', { at: 3 }]],
      ways: [['Photos of something to buy', { type: 'shoes', at: 0 }], ['Only the picture', { type: 'dinner', at: 2, thumbs: false, words: false, zoom: false }]],
    },
  });
})();
