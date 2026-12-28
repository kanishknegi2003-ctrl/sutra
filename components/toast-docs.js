(() => {
  const SAY = {
    success: ['Added to cart', 'Your diet will understand', 'View cart'], neutral: ['Paneer removed', 'It didn’t take it well', 'Undo'], brand: ['Coupon found', '₹100 off, just for looking', 'Use it'],
    info: ['Your rider is Dev', 'He knows a shortcut', 'Track'], warning: ['You’re offline', 'The food isn’t', 'Try again'], error: ['Payment didn’t go through', 'No money was taken', 'Try again'],
  };
  const opts = v => ({ title: v.title || SAY[v.tone][0], text: v.more ? v.text || SAY[v.tone][1] : '', tone: v.tone, action: v.action ? SAY[v.tone][2] : '' });
  const html = v => window.SutraToast.build(opts(v)).outerHTML;
  const button = '<button type="button" class="btn" data-type="secondary" data-size="md" data-show><span class="lab">Show toast</span></button>';
  const code = v => { const o = opts(v), q = s => `'${s.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`; return `SutraToast({
  title: ${q(o.title)},${o.text ? `\n  text: ${q(o.text)},` : ''}
  tone: '${o.tone}',${o.action ? `\n  action: ${q(o.action)},\n  onAction() { /* what the button does */ },` : ''}${v.place === 'top' ? "\n  place: 'top'," : ''}
});`; };
  const page = window.SutraPage({
    controls: [
      { kind: 'tone', label: 'Type', options: ['success', 'neutral', 'brand', 'info', 'warning', 'error'] },
      { kind: 'seg', id: 'place', label: 'Place', options: ['bottom', 'top'] },
      { kind: 'toggle', id: 'more', label: 'Second line', value: true }, { kind: 'toggle', id: 'action', label: 'Button', value: true },
      { kind: 'text', id: 'title', label: 'Title', hint: v => SAY[v.tone][0], max: 40 }, { kind: 'text', id: 'text', label: 'Second line', hint: v => SAY[v.tone][1], max: 70, when: v => v.more },
    ],
    html: (v, id) => id === 'preview' ? `<div class="toast-try"><div inert>${html(v)}</div>${button}</div>` : html(v), code,
    events: { click: (e, set, v) => { if (e.target.closest('[data-show]')) window.SutraToast({ ...opts(v), place: v.place }); } },
    hero: `<div style="width:220px">${html({ tone: 'success', more: true })}</div>`,
    examples: { all: Object.keys(SAY).map(t => [t[0].toUpperCase() + t.slice(1), { tone: t, title: '', text: '', more: false, action: false }]), ways: [['With a second line', { tone: 'brand', title: '', text: '', action: false }], ['With a button', { tone: 'neutral', title: '', text: '', more: false }], ['With both', { tone: 'error', title: '', text: '' }]] },
  });
})();
