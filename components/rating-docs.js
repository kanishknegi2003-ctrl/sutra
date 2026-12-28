(() => {
  const { icon } = window.SutraKit;
  const SAY = ['Crime scene', 'I’ve had better', 'It was food', 'Would eat again', 'Marry the chef'], MANY = '2,104';
  const size = v => v.size === 'medium' ? '' : ` data-size="${v.size}"`;
  const give = (v, id) => { const n = v.state === 'error' ? 0 : v.given; return `<fieldset class="su-rate"${size(v)}${v.state === 'error' ? ' data-wrong' : ''}${v.state === 'disabled' ? ' disabled' : ''}>
  <legend>How was the ramen?</legend>
  <div class="su-rate-row">
${SAY.map((s, i) => `    <label${v.state === 'focused' && i === Math.max(0, n - 1) ? ' data-state="focused"' : ''}><input type="radio" name="${id}" value="${i + 1}" data-say="${s}" aria-label="${i + 1} star${i ? 's' : ''}: ${s}"${n === i + 1 ? ' checked' : ''}><i></i></label>`).join('\n')}
  </div>
  <output class="su-rate-say">${v.state === 'error' ? 'Pick a star. The chef is waiting.' : n ? SAY[n - 1] : 'Be honest. The chef can take it.'}</output>
</fieldset>`; };
  const html = (v, id) => { const n = (+v.value).toFixed(1), of = `role="img" aria-label="${n} of 5"`;
    if (v.type === 'give') return give(v, id);
    if (v.type === 'stars') return `<span class="su-rating"${size(v)}><span class="su-stars" style="--value:${n}" ${of}></span><b aria-hidden="true">${n}</b><span>${MANY}</span></span>`;
    if (v.type === 'short') return `<span class="su-rating"${size(v)}><span class="su-badge" data-tone="neutral" data-look="outline"${size(v)} ${of}><span class="su-star"></span><span>${n}</span></span><span>${MANY}</span></span>`;
    if (v.type === 'tag') return `<span class="su-badge" data-tone="brand" data-look="solid"${size(v)} ${of}><span class="su-star"></span><span>${n}</span></span>`;
    const w = [5, 4, 3, 2, 1].map(s => Math.exp(-((s - n) ** 2) / 1.1)), t = w.reduce((a, b) => a + b);
    return `<div class="su-rating-all">
  <div class="su-rating-sum"><b>${n}</b><span class="su-stars" style="--value:${n}" ${of}></span><span>${MANY} opinions</span></div>
  <ul class="su-rating-rows">
${w.map((x, i) => { const p = Math.round(x / t * 100); return `    <li><span>${5 - i}</span><i style="--p:${p / 100}"></i><span>${p}%</span></li>`; }).join('\n')}
  </ul>
</div>`; };
  const col = list => `<div style="display:grid;justify-items:start;gap:12px">${list.map((v, i) => html({ value: 4.6, size: 'medium', ...v }, `c${i}`)).join('')}</div>`;
  window.SutraPage({
    base: { given: 0 },
    controls: [
      { kind: 'pick', id: 'type', label: 'Type', options: ['give', 'stars', 'short', 'tag', 'overview'] }, { kind: 'state', options: ['default', 'focused', 'error', 'disabled'], when: v => v.type === 'give' },
      { kind: 'seg', id: 'size', label: 'Size', options: ['small', 'medium', 'large'], value: 'medium', when: v => v.type !== 'overview' },
      { kind: 'range', id: 'value', label: 'How many stars', max: 5, step: .1, value: 4.6, when: v => v.type !== 'give' },
    ],
    html, events: { 'rating:change': (e, set, v) => { v.given = e.detail.value; set({ state: 'default' }); } },
    hero: `<div style="display:grid;justify-items:center;gap:16px">${html({ type: 'stars', value: 4.6, size: 'large' })}${html({ type: 'tag', value: 4.6, size: 'large' })}</div>`,
    examples: {
      all: [['Nothing yet', { type: 'give' }], ['Given', { type: 'give', given: 4 }], ['Focused', { type: 'give', given: 3, state: 'focused' }], ['Error', { type: 'give', state: 'error' }], ['Disabled', { type: 'give', given: 5, state: 'disabled' }], ['Small', { type: 'give', given: 2, size: 'small' }]],
      ways: [['Stars', col([{ type: 'stars', size: 'small' }, { type: 'stars', value: 3.5 }, { type: 'stars', size: 'large', value: 1.8 }])], ['Short, in a list', col([{ type: 'short', size: 'small' }, { type: 'short' }, { type: 'short', size: 'large' }])], ['Tag', `<div class="in-row">${[4.6, 3.4, 1.9].map(value => html({ type: 'tag', size: 'medium', value })).join('')}</div>`], ['Overview', { type: 'overview' }]],
    },
  });
})();
