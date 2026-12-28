(() => {
  const { icon } = window.SutraKit;
  const STEPS = [['Order placed', 'No going back now', '1:02 am', 'receipt_long', 'Placed'], ['Cooking', 'The chef is humming', '1:05 am', 'restaurant', 'Cooking'], ['On the way', 'Two streets and one cow away', '1:21 am', 'two_wheeler', 'On the way'], ['Delivered', 'Eat it while it’s hot', '1:33 am', 'home', 'Delivered']];
  const LEFT = [31, 28, 12, 0], NAME = ['placed', 'cooking', 'on the way', 'delivered'];
  const badge = (tone, words) => `<span class="su-badge" data-tone="${tone}"><span>${words}</span></span>`;
  const html = v => {
    const off = v.state === 'cancelled', at = v.state === 'delivered' ? 3 : off ? Math.min(1, NAME.indexOf(v.at)) : NAME.indexOf(v.at), done = at === 3, late = v.state === 'late' && !done;
    const top = off ? ['Your money is on its way back', 'Cancelled'] : done ? ['Arrived at', '1:33 am'] : ['Arriving in', `${LEFT[at] + (late ? 9 : 0)} min`];
    const list = v.way === 'list' ? `  <ol class="su-order-steps">
${STEPS.map(([n, more, time, i], k) => { const on = k <= at, here = k === at; return `    <li${on ? ' data-on' : ''}${here ? ' aria-current="step"' : ''}><span class="su-order-mark">${icon(off && here ? 'close' : i, '')}</span><span>${off && here ? 'Cancelled' : n}${v.more && here ? `<small>${off ? 'The kitchen ran out of noodles' : late ? 'Rain. The rider is singing.' : more}</small>` : ''}</span>${v.times && (on || !off) ? `<time>${on ? time : k === 3 ? (late ? '1:42 am' : time) : ''}</time>` : ''}</li>`; }).join('\n')}
  </ol>` : `  <ol class="su-track"${done ? ' data-state="done"' : off ? ' data-state="error"' : ''} aria-label="Your order">
${STEPS.map(([, , , i, n], k) => `    <li${k <= at ? ' data-on' : ''}${k === at ? ' aria-current="step"' : ''}><span>${icon(off && k === at ? 'close' : i, '')}</span>${n}</li>`).join('\n')}
  </ol>`;
    return `<section class="su-order" aria-label="Your order"${done ? ' data-state="done"' : off ? ' data-state="error"' : ''}>
  <div class="su-order-top"><div role="status"><small>${top[0]}</small><b data-roll="${top[1]}">${top[1]}</b></div>${off ? badge('error', 'Cancelled') : done ? badge('success', 'Delivered') : late ? badge('warning', '9 min late') : badge('success', 'On time')}</div>
${list}${v.rider && !off ? `
  <div class="su-order-who"><span class="su-avatar" data-size="40" data-tone="brand"><span>A</span><img src="../assets/samples/face-1.svg" alt=""></span><span>Arjun Rao<small>Never gets lost</small></span><button type="button" class="su-x" aria-label="Write to Arjun">${icon('chat')}</button><button type="button" class="su-x" aria-label="Call Arjun">${icon('call')}</button></div>` : ''}
</section>`; };
  const plain = { at: 'on the way', way: 'list', more: true, times: true, rider: false };
  window.SutraPage({
    controls: [
      { kind: 'pick', id: 'at', label: 'Where it is', options: NAME, value: 'on the way', when: v => !['delivered', 'cancelled'].includes(v.state) }, { kind: 'state', options: ['on time', 'late', 'delivered', 'cancelled'] },
      { kind: 'seg', id: 'way', label: 'Look', options: ['list', 'row'] },
      { kind: 'toggle', id: 'more', label: 'Second line', value: true, when: v => v.way === 'list' }, { kind: 'toggle', id: 'times', label: 'Times', value: true, when: v => v.way === 'list' }, { kind: 'toggle', id: 'rider', label: 'Rider', value: true, when: v => v.state !== 'cancelled' },
    ],
    html, keep: ['on time', 'late', 'delivered', 'cancelled'], own: '[data-roll]', start: r => window.SutraParts.rolls(r),
    hero: `<div class="mini" style="margin-block:-120px"><div style="width:320px">${html({ ...plain, way: 'row', state: 'on time' })}</div></div>`,
    examples: {
      all: [['On time', plain], ['Late', { ...plain, state: 'late' }], ['Delivered', { ...plain, state: 'delivered' }], ['Cancelled', { ...plain, state: 'cancelled' }]],
      ways: [['In a row', { ...plain, way: 'row' }], ['In a row, with the rider', { ...plain, way: 'row', rider: true }], ['Only the steps', { ...plain, at: 'cooking', more: false, times: false }]],
    },
  });
})();
