(() => {
  const WORD = { veg: 'Veg', nonveg: 'Non-veg', egg: 'Has egg' }, IS = { veg: 'veg', 'non-veg': 'nonveg', egg: 'egg' };
  const mark = (is, size, named = true, off) => `<span class="su-veg" data-is="${is}"${size === 'medium' ? '' : ` data-size="${size}"`}${off ? ' data-off' : ''}${named ? ` role="img" aria-label="${WORD[is]}"` : ''}></span>`;
  const html = v => { const is = IS[v.type]; return v.words ? `<span class="su-veg-row"${v.size === 'small' ? ' data-size="small"' : ''}>${mark(is, v.size, false, v.off)}${WORD[is]}</span>` : mark(is, v.size, true, v.off); };
  const row = p => `<div class="in-row" style="gap:16px">${Object.keys(IS).map(type => html({ type, size: 'medium', ...p })).join('')}</div>`;
  const dish = (t, n, pic, price) => `<div class="dish"><img src="../assets/samples/${pic}.svg" alt=""><div><span class="dish-name">${mark(t, 'small')}${n}</span><small>${price}</small></div></div>`;
  window.SutraPage({
    controls: [
      { kind: 'seg', id: 'type', label: 'Type', options: ['veg', 'non-veg', 'egg'] }, { kind: 'seg', id: 'size', label: 'Size', options: ['small', 'medium', 'large'], value: 'large' },
      { kind: 'toggle', id: 'words', label: 'Words' }, { kind: 'toggle', id: 'off', label: 'Sold out' },
    ],
    html, hero: row({ size: 'large' }),
    examples: {
      all: [['Medium', row()], ['Small', row({ size: 'small' })], ['Large', row({ size: 'large' })], ['With words', `<div style="display:grid;gap:8px">${Object.keys(IS).map(type => html({ type, size: 'medium', words: true })).join('')}</div>`], ['Sold out', row({ off: true })]],
      ways: [['In a menu', `<div>${dish('nonveg', 'Double trouble burger', 'burger', '₹260')}${dish('veg', 'Pizza, no regrets', 'pizza', '₹340')}${dish('egg', 'Emergency cake', 'cake', '₹180')}</div>`]],
    },
  });
})();
