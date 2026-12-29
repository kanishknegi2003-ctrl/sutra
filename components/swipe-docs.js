(() => {
  const { icon } = window.SutraKit;
  const ACT = { read: ['info', 'done_all', 'Read'], pin: ['brand', 'pin', 'Pin'], archive: ['neutral', 'archive', 'Archive'], delete: ['error', 'delete', 'Delete'], later: ['info', 'schedule', 'Later'], done: ['success', 'check', 'Done'] };
  const button = (n, gone) => `<button type="button" data-do="${n}" data-tone="${ACT[n][0]}"${gone ? ' data-gone' : ''}>${icon(ACT[n][1], '')}<span>${ACT[n][2]}</span></button>`;
  const ROWS = [['face-2', 'Meera', 'Did you eat? Call me', '9:41'], ['face-1', 'Arjun', 'I’m outside. I’m not outside', '9:12'], ['face-4', 'Tara', 'Sent you a song. Cry later', 'Sun'], ['face-3', 'Dev', 'Who has my charger', 'Sat']];
  const LISTS = { left: ['read', 'pin'], right: ['archive', 'delete'] };
  const row = ([pic, name, say, time], v) => `  <li class="su-swipe"${v.open ? ` data-open="${v.open}" style="--x:${(v.open === 'left' ? 1 : -1) * (v.far ? 250 : (v.acts || LISTS[v.open]).length * 74)}px"${v.far ? ' data-far' : ''}` : ''}>
    <div class="su-swipe-row"><button type="button" class="su-item"><span class="su-avatar" data-size="40" aria-hidden="true"><img src="../assets/samples/${pic}.svg" alt="" draggable="false"></span><span class="su-item-words">${name}<small>${say}</small></span><span class="su-item-end">${time}</span></button></div>${v.left === false ? '' : `
    <div class="su-swipe-acts" data-side="left"${v.full === false ? '' : ' data-full'}>${LISTS.left.map(n => button(n)).join('')}</div>`}${v.right === false ? '' : `
    <div class="su-swipe-acts" data-side="right"${v.full === false ? '' : ' data-full'}>${(v.acts || LISTS.right).map(n => button(n, ['archive', 'delete', 'done'].includes(n))).join('')}</div>`}
  </li>`;
  const html = (v, id) => `<ul class="su-list" data-corners>\n${ROWS.slice(0, id === 'example' ? 1 : v.n || 4).map((r, i) => row(r, i === (v.at || 0) ? v : { ...v, open: '' })).join('\n')}\n</ul>`;
  let back;
  const page = window.SutraPage({
    controls: [{ kind: 'toggle', id: 'left', label: 'Left side', value: true }, { kind: 'toggle', id: 'right', label: 'Right side', value: true }, { kind: 'toggle', id: 'full', label: 'Full swipe', value: true }],
    html,
    events: { 'swipe:action': e => {
      const words = { read: 'Read. They can tell', pin: 'Pinned on top', archive: 'Archived, not forgotten', delete: 'Gone' }[e.detail.name];
      window.Sutra.say(words);
      if (['archive', 'delete'].includes(e.detail.name)) { clearTimeout(back); back = setTimeout(() => { const live = document.getElementById('live'); if (live && !live.querySelector('.su-swipe')) page.render(); }, 1200); }
    } },
    hero: `<div style="width:290px">${html({ n: 2, open: 'right', at: 0 })}</div>`,
    examples: {
      all: [['Closed', { n: 1 }], ['Open to the left', { n: 1, open: 'right' }], ['Open to the right', { n: 1, open: 'left' }], ['Swiped all the way', { n: 1, open: 'right', far: true }]],
      ways: [['One thing to do', { n: 2, left: false, acts: ['done'], open: 'right' }], ['Later, or never', { n: 2, left: false, acts: ['later', 'delete'], open: 'right', at: 1 }]],
    },
  });
})();
