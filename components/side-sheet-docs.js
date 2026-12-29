(() => {
  const { escape: x, icon } = window.SutraKit, filters = window.SutraFilterDocs;
  const step = (id, n) => `<div class="su-stepper" data-size="small" role="group" aria-label="How many" data-value="${n}" data-min="1" data-max="10"><button type="button" data-by="-1" aria-label="One less">${icon('remove', '')}</button><output aria-live="polite">${n}</output><button type="button" data-by="1" aria-label="One more">${icon('add', '')}</button><input type="hidden" name="${id}" value="${n}"></div>`;
  const dish = (n, p, r, end) => `<div class="dish"><img src="../assets/samples/${p}.svg" alt=""><div>${n}<small>${r}</small></div>${end}</div>`;
  const go = (w, t = 'secondary') => `<button type="button" class="btn" data-type="${t}" data-size="md" data-shut="done"><span class="lab">${w}</span></button>`;
  const SET = {
    cart: ['Your cart', id => dish('Midnight ramen', 'ramen', '₹320', step(`${id}-a`, 1)) + dish('Double trouble burger', 'burger', '₹260', step(`${id}-b`, 2)) + dish('Emergency cake', 'cake', '₹180', step(`${id}-c`, 1)), () => go('Pay ₹1,020')],
    news: ['What you missed', () => dish('Meera sent you ₹250', 'chai', '2 min ago', '') + dish('Your ramen is on the way', 'ramen', '8 min ago', '') + dish('Rate last night’s pizza', 'pizza', 'Yesterday', ''), () => go('Mark all as read', 'primary')],
  };
  const inside = (v, id, body) => { if (v.type === 'filters') return filters.panel(v, id, 'side'); const s = SET[v.type]; return `<div class="su-panel" data-kind="side"${v.from === 'left' ? ' data-side="left"' : ''}>
    <div class="su-panel-top" data-pull><h2 class="su-panel-title" id="${id}-title">${x(v.title || s[0])}</h2><button type="button" class="su-x" data-shut="close" aria-label="Close">${icon('close', '')}</button></div>
    <div class="su-panel-body">${body || s[1](id)}</div>${v.foot === false ? '' : `\n    <div class="su-panel-foot" data-wide>${s[2]()}</div>`}
  </div>`; };
  const wrap = (v, id, inner) => `<dialog class="su-over" data-kind="side"${v.from === 'left' ? ' data-side="left"' : ''} id="${id}" aria-labelledby="${id}-title">\n  ${inner}\n</dialog>`;
  const code = (v, id) => id ? wrap(v, id, inside(v, id)) : v.type === 'filters' ? `${filters.button('my-sheet')}\n\n${wrap(v, 'my-sheet', inside(v, 'my-sheet'))}` : `<button type="button" class="btn" data-type="secondary" data-size="md" data-opens="my-sheet"><span class="lab">Open side sheet</span></button>\n\n${wrap(v, 'my-sheet', inside(v, 'my-sheet', 'What goes in the sheet'))}`;
  window.SutraOverlayPage('Open side sheet', { code, panel: inside, start: root => { window.SutraSteppers(root); filters.start(root); }, controls: [
    { kind: 'seg', id: 'type', label: 'Type', options: ['cart', 'news', 'filters'] }, ...filters.controls, { kind: 'seg', id: 'from', label: 'Side', options: ['left', 'right'], value: 'right' }, { kind: 'toggle', id: 'foot', label: 'Button at the bottom', value: true, when: v => v.type !== 'filters' }, { kind: 'text', id: 'title', label: 'Title', hint: v => v.type === 'filters' ? filters.title(v) : SET[v.type][0], max: 40 },
  ], all: [['From the right', { type: 'cart', from: 'right', title: '' }], ['From the left', { type: 'news', from: 'left', title: '' }], ['Filters', { type: 'filters', list: 'clothes', from: 'right', title: '' }]], ways: [['Without a button', { type: 'news', foot: false, title: '' }], ...filters.ways], hero: { type: 'news', foot: false } });
})();
