(() => {
  const { escape: x, icon } = window.SutraKit;
  const SAY = {
    info: ['info', 'Your order is a big one', 'Two riders are bringing it. Look hungry.', 'See the order'],
    success: ['check_circle', 'Table booked for eight', 'We told them you’re the fun ones.', 'Add to calendar'],
    warning: ['warning', 'It’s raining on your biryani', 'Riders are going slowly. Add 15 minutes.', 'Change time'],
    error: ['error', 'Your card said no', 'Try another one, or check the number.', 'Try another card'],
    brand: ['star', 'Free dessert today', 'Calories don’t count when it’s free.', 'Pick a dessert'],
    neutral: ['schedule', 'The kitchen is closed', 'It opens at 11. Be strong.', 'Remind me'],
  };
  const html = v => { const s = SAY[v.tone]; return `<div class="su-alert" data-tone="${v.tone}"${v.look === 'solid' ? ' data-look="solid"' : ''} data-corners data-closable role="${v.tone === 'error' || v.tone === 'warning' ? 'alert' : 'status'}">
  ${icon(s[0])}
  <div class="su-alert-text">
    <div>${x(v.title || s[1])}</div>${v.more ? `\n    <p>${x(v.text || s[2])}</p>` : ''}${v.action ? `\n    <button type="button" class="btn" data-type="${v.look === 'solid' ? 'primary' : 'secondary'}" data-size="sm"><span class="lab">${s[3]}</span></button>` : ''}
  </div>${v.close ? `\n  <button type="button" class="su-x" data-close aria-label="Close">${icon('close', '')}</button>` : ''}
</div>`; };
  let back;
  const page = window.SutraPage({
    controls: [
      { kind: 'tone', label: 'Type', options: ['info', 'success', 'warning', 'error', 'brand', 'neutral'], value: 'warning' },
      { kind: 'seg', id: 'look', label: 'Look', options: ['soft', 'solid'] },
      { kind: 'toggle', id: 'more', label: 'Second line', value: true }, { kind: 'toggle', id: 'action', label: 'Button' }, { kind: 'toggle', id: 'close', label: 'Close', value: true },
      { kind: 'text', id: 'title', label: 'Title', hint: v => SAY[v.tone][1], max: 60 }, { kind: 'text', id: 'text', label: 'Second line', hint: v => SAY[v.tone][2], max: 120, when: v => v.more },
    ],
    html, events: { 'su:close': () => { clearTimeout(back); back = setTimeout(() => page.render(), 1500); } }, // It comes back, so you can try again.
    hero: `<div style="width:220px">${html({ tone: 'error', look: 'soft', more: true })}</div>`,
    examples: { all: Object.keys(SAY).map(t => [t[0].toUpperCase() + t.slice(1), { tone: t, title: '', text: '' }]), ways: [['One line', { tone: 'success', more: false, title: '' }], ['With a button', { tone: 'error', action: true, title: '', text: '' }], ['Solid', { tone: 'warning', look: 'solid', title: '', text: '', action: true }]] },
  });
})();
