(() => {
  const { escape: x, icon, state } = window.SutraKit;
  const WORD = { tag: '20% off', ribbon: 'Buy 1 get 1', strip: '60% off up to ₹120', coupon: '₹100 off' };
  const html = v => {
    if (v.type === 'coupon') return `<button type="button" class="su-ticket" data-tone="${v.tone}" data-code="${x(v.coupon)}"${state(v.state)}>
  <span><b>${x(v.words)}</b><small>With code ${x(v.coupon)}</small></span>
  <span class="su-ticket-copy"><span>Copy</span><span aria-hidden="true">Copied</span></span><span class="su-hide" role="status"></span>
</button>`;
    const tag = `<span class="su-offer" data-tone="${v.tone}"${v.type === 'tag' ? '' : ` data-shape="${v.type}"`}>${v.icon ? icon('bolt', '') : ''}${x(v.words)}</span>`;
    return v.type === 'tag' ? tag : `<div class="su-offer-on">
  <img src="../assets/samples/${v.pic || 'biryani'}.svg" alt="Biryani">
  ${tag}
</div>`;
  };
  const say = (type, tone, words) => html({ type, tone, words, coupon: 'HUNGRY' }), row = l => `<div class="in-row" style="gap:12px">${l.join('')}</div>`;
  window.SutraPage({
    controls: [
      { kind: 'seg', id: 'type', label: 'Type', options: ['tag', 'ribbon', 'strip', 'coupon'] }, { kind: 'state', options: ['default', 'hover', 'focused'], when: v => v.type === 'coupon' },
      { kind: 'tone', label: 'Colour', value: 'brand', when: v => v.type !== 'strip' }, { kind: 'toggle', id: 'icon', label: 'Icon', when: v => v.type !== 'coupon' },
      { kind: 'text', id: 'words', label: 'Words', hint: v => WORD[v.type], max: 24 }, { kind: 'text', id: 'coupon', label: 'Code', hint: 'HUNGRY', max: 10, when: v => v.type === 'coupon' },
    ],
    html, keep: [], hero: `<div style="display:grid;gap:16px;justify-items:center">${say('tag', 'brand', '20% off')}${say('coupon', 'brand', '₹100 off')}</div>`,
    examples: {
      all: [['Tag', row([say('tag', 'brand', '20% off'), say('tag', 'success', 'Free delivery'), say('tag', 'error', 'Last day')])], ['Ribbon', say('ribbon', 'brand', 'Buy 1 get 1')], ['Strip', say('strip', 'brand', '60% off up to ₹120')]],
      ways: [['Default', say('coupon', 'brand', '₹100 off')], ['Hover', html({ type: 'coupon', tone: 'brand', words: '₹100 off', coupon: 'HUNGRY', state: 'hover' })], ['Focused', html({ type: 'coupon', tone: 'brand', words: '₹100 off', coupon: 'HUNGRY', state: 'focused' })], ['Copied', say('coupon', 'brand', '₹100 off').replace('<button', '<button data-copied')], ['Other colours', `<div style="display:grid;gap:8px;justify-items:start">${say('coupon', 'success', 'Free delivery')}${say('coupon', 'info', '₹50 back')}</div>`]],
    },
  });
})();
