(() => {
  const { icon, state } = window.SutraKit;
  const ROWS = {
    icon: [['receipt_long', 'Your orders', '23 of them, no regrets', '23'], ['credit_card', 'Payment', 'Your bank is watching', 'UPI'], ['location_on', 'Addresses', 'Home, mind the cat', '2'], ['notifications', 'Order updates', 'Only the tasty ones', 'On']],
    picture: [['ramen', 'Midnight ramen', 'Eaten 12 times', '₹320'], ['burger', 'Double trouble burger', 'Eaten in 4 minutes', '₹260'], ['cake', 'Emergency cake', 'It was Tuesday', '₹180'], ['biryani', 'Biryani Before Bed', 'You know why', '₹340']],
    person: [['face-1', 'Arjun Rao', 'Never gets lost', '4.9'], ['face-2', 'Meera Shah', 'Knows every shortcut', '4.8'], ['face-3', 'Dev Singh', 'Rings the bell once', '4.7'], ['face-4', 'Tara Bose', 'Faster than the rain', '4.9']],
  };
  ROWS.nothing = ROWS.icon;
  const front = (k, f, n) => k === 'icon' ? icon(f, '') : k === 'picture' ? `<img src="../assets/samples/${f}.svg" alt="">` : k === 'person' ? `<span class="su-avatar" data-size="40" data-tone="brand"><span>${n[0]}</span><img src="../assets/samples/${f}.svg" alt=""></span>` : '';
  const end = (k, r, on, off) => ({ arrow: `<span class="su-item-end" data-go>${icon('chevron_right', '')}</span>`, words: `<span class="su-item-end">${r[3]}</span>`, tick: `<span class="su-item-end" data-tick>${icon('check', '')}</span>`, switch: `<span class="flip"><input type="checkbox" role="switch" aria-label="${r[1]}"${on ? ' checked' : ''}${off ? ' disabled' : ''}><span class="flip-track"><span class="flip-knob"></span></span></span>`, nothing: '' })[k];
  const row = (v, r, i) => { const off = i === 0 && v.state === 'disabled', on = v.on.includes(i), tag = v.end === 'switch' ? 'label' : 'button';
    return `  <li><${tag} class="su-item"${tag === 'button' ? ' type="button"' : ''}${v.end === 'tick' ? ` aria-pressed="${v.at === i}"` : ''}${i === 0 ? state(v.state) : ''}${off && tag === 'button' ? ' disabled' : ''}>${front(v.front, r[0], r[1])}<span class="su-item-words">${r[1]}${v.more ? `<small>${r[2]}</small>` : ''}</span>${end(v.end, r, on, off)}</${tag}></li>`; };
  const html = v => `<ul class="su-list"${v.frame ? ' data-corners' : ' data-plain'}${v.lines ? ' data-lines' : ''}${v.size === 'large' ? ' data-size="large"' : ''}>
${ROWS[v.front].slice(0, v.many || 4).map((r, i) => row(v, r, i)).join('\n')}
</ul>`;
  const one = { many: 1, lines: false };
  window.SutraPage({
    base: { on: [0, 3], at: 1 },
    controls: [
      { kind: 'pick', id: 'front', label: 'In front', options: ['icon', 'picture', 'person', 'nothing'] }, { kind: 'pick', id: 'end', label: 'At the end', options: ['arrow', 'words', 'tick', 'switch', 'nothing'] },
      { kind: 'state', options: ['default', 'hover', 'focused', 'disabled'] }, { kind: 'seg', id: 'size', label: 'Size', options: ['medium', 'large'] },
      { kind: 'toggle', id: 'more', label: 'Second line', value: true }, { kind: 'toggle', id: 'lines', label: 'Lines' }, { kind: 'toggle', id: 'frame', label: 'Frame', value: true },
    ],
    html,
    events: {
      click: (e, set, v) => { const b = e.target.closest('button.su-item'); if (b && v.end === 'tick') set({ at: [...b.closest('ul').children].indexOf(b.parentNode) }); },
      change: (e, set, v) => { const i = [...e.target.closest('ul').children].indexOf(e.target.closest('li')); v.on = e.target.checked ? [...v.on, i] : v.on.filter(n => n !== i); },
    },
    keep: ['disabled'],
    hero: `<div class="mini" style="margin-block:-120px"><div style="width:280px">${html({ front: 'picture', end: 'words', more: true, frame: true, many: 3, on: [], at: 0 })}</div></div>`,
    examples: {
      all: [['Default', one], ['Hover', { ...one, state: 'hover' }], ['Focused', { ...one, state: 'focused' }], ['Disabled', { ...one, state: 'disabled' }]],
      ways: [['Where to go', { more: false }], ['One of them', { front: 'nothing', end: 'tick', more: false }], ['On and off', { end: 'switch', lines: true }], ['Dishes', { front: 'picture', end: 'words' }], ['People', { front: 'person', end: 'words' }], ['Without a frame', { frame: false, lines: true, more: false, size: 'large' }],
        ['Something risky', `<ul class="su-list" data-corners><li><button type="button" class="su-item">${icon('help', '')}<span class="su-item-words">Get help</span><span class="su-item-end" data-go>${icon('chevron_right', '')}</span></button></li><li><button type="button" class="su-item" data-danger>${icon('logout', '')}<span class="su-item-words">Log out and cook</span></button></li></ul>`]],
    },
  });
})();
