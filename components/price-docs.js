(() => {
  const r = n => `₹${Math.round(n).toLocaleString('en-IN')}`, num = s => +String(s).replace(/[^\d.]/g, '') || 0;
  const now = n => `<b><span class="su-hide">Now </span>${r(n)}</b>`, was = n => `<s><span class="su-hide">Was </span>${r(n)}</s>`;
  const TYPES = ['percent off', 'was and now', 'money saved', 'with a coupon', 'for members', 'free', 'plain', 'from', 'for each', 'sold out'];
  const inside = (t, a, b) => ({ plain: `<b>${r(a)}</b>`, 'was and now': `${now(a)}${was(b)}`, 'percent off': `${now(a)}${was(b)}<em data-tag>${Math.round((1 - a / b) * 100)}% off</em>`, 'money saved': `${now(a)}${was(b)}<em>You save ${r(b - a)}</em>`, 'with a coupon': `<b>${r(b)}</b><span>${r(a)} with</span><em data-code>HUNGRY</em>`, 'for members': `${now(a)}${was(b)}<em data-tag="brand">Members</em>`, free: `<b>Free</b>${was(b)}`, from: `<span>From</span><b>${r(a)}</b>`, 'for each': `<b>${r(a)}</b><span>for each plate</span>`, 'sold out': `<b>${r(a)}</b><span>Sold out</span>` })[t];
  const html = v => { const b = num(v.before), a = Math.min(num(v.price), b || Infinity); return `<div class="su-price"${v.size === 'medium' ? '' : ` data-size="${v.size}"`}${v.stack ? ' data-stack' : ''}${v.type === 'sold out' ? ' data-off' : ''}>${inside(v.type, a, b || a)}</div>`; };
  const two = v => !['plain', 'from', 'for each', 'sold out'].includes(v.type);
  window.SutraPage({
    controls: [
      { kind: 'pick', id: 'type', label: 'Type', options: TYPES }, { kind: 'seg', id: 'size', label: 'Size', options: ['small', 'medium', 'large'], value: 'large' },
      { kind: 'toggle', id: 'stack', label: 'One under the other' },
      { kind: 'text', id: 'price', label: 'Price now', hint: '299', max: 7, when: v => v.type !== 'free' }, { kind: 'text', id: 'before', label: 'Price before', hint: '399', max: 7, when: two },
    ],
    html, hero: { type: 'percent off', size: 'large' },
    examples: { all: TYPES.map(t => [t[0].toUpperCase() + t.slice(1), { type: t, size: 'medium' }]), ways: [['Small, in a list', { size: 'small' }], ['Large, on its own page', { size: 'large' }], ['One under the other', { size: 'medium', type: 'money saved', stack: true }]] },
  });
})();
