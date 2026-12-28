(() => {
  const { icon } = window.SutraKit;
  const count = v => `<span class="su-count" data-tone="${v.tone}" data-value="${v.n}" data-most="${v.most || 99}"${v.size === 'large' ? ' data-size="large"' : ''}${v.dot ? ' data-dot' : ''}>${v.dot ? '' : v.n > (v.most || 99) ? `${v.most || 99}+` : v.n}</span>`;
  const html = v => v.on ? `<span class="su-count-on"${v.pixels && v.pixels !== '24' ? ` data-icon="${v.pixels}"` : ''} role="img" aria-label="${v.n} ${v.pic === 'shopping_bag' ? 'in your cart' : 'unread'}">${icon(v.pic || 'notifications', '')}${count(v)}</span>` : count(v);
  const row = list => `<div class="in-row" style="gap:16px;align-items:center">${list.map(v => html({ tone: 'brand', n: 3, ...v })).join('')}</div>`;
  window.SutraPage({
    controls: [
      { kind: 'tone', label: 'Colour', value: 'brand' }, { kind: 'range', id: 'n', label: 'How many', max: 120, value: 3 },
      { kind: 'seg', id: 'size', label: 'Counter size', options: ['medium', 'large'], when: v => !v.dot },
      { kind: 'seg', id: 'pixels', label: 'Icon size', options: ['16', '20', '24'], value: '24', when: v => v.on },
      { kind: 'toggle', id: 'on', label: 'On an icon', value: true }, { kind: 'toggle', id: 'dot', label: 'Only a dot' },
    ],
    html, own: '.su-count', start: root => window.SutraCounters(root),
    hero: row([{ on: true, n: 3 }, { on: true, pic: 'shopping_bag', n: 12 }, { on: true, dot: true, tone: 'error' }]),
    examples: {
      all: [['Colours', row(['brand', 'error', 'info', 'success', 'neutral'].map(tone => ({ tone, n: 8 })))], ['One, two and many digits', row([{ n: 3 }, { n: 24 }, { n: 120 }])], ['Large', row([3, 24, 120].map(n => ({ n, size: 'large' })))]],
      ways: [['On an icon', row([{ on: true }, { on: true, pic: 'shopping_bag', n: 12 }])], ['Icons of 16, 20 and 24px', row(['16', '20', '24'].map(pixels => ({ on: true, pixels })))], ['Only a dot', row([{ on: true, dot: true }, { on: true, dot: true, tone: 'error', pic: 'chat' }])]],
    },
  });
})();
