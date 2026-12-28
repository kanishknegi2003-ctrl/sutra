(() => {
  const { escape: x, icon } = window.SutraKit;
  const chip = (n, on, id, kind = 'checkbox') => `<label class="su-chip"><input type="${kind}" name="${id}" value="${n}"${on ? ' checked' : ''}>${icon('check', 'su-chip-tick')}<span>${n}</span></label>`;
  const step = id => `<div class="su-stepper" role="group" aria-label="How many" data-value="1" data-min="1" data-max="10"><button type="button" data-by="-1" aria-label="One less">${icon('remove', '')}</button><output aria-live="polite">1</output><button type="button" data-by="1" aria-label="One more">${icon('add', '')}</button><input type="hidden" name="${id}-n" value="1"></div>`;
  const go = (w, s = 'done') => `<button type="button" class="btn" data-type="secondary" data-size="md" data-shut="${s}"><span class="lab">${w}</span></button>`;
  const group = (t, inner) => `<div class="sheet-part"><span>${t}</span><div class="su-chips">${inner}</div></div>`;
  const SET = {
    customise: ['Make it yours', id => group('How spicy?', ['Shy', 'Brave', 'Call mum'].map((n, i) => chip(n, i === 1, `${id}-hot`, 'radio')).join('')) + group('Extras', ['Raita', 'Boiled egg', 'More rice', 'Papad'].map((n, i) => chip(n, !i, `${id}-more`)).join('')), id => step(id) + go('Add for ₹340', 'added')],
    filters: ['Narrow it down', id => group('Mood', ['Comfort', 'Healthy-ish', 'Cheat day', 'Broke'].map((n, i) => chip(n, i === 2, `${id}-mood`)).join('')) + group('Time', ['Under 30 min', 'I can wait'].map((n, i) => chip(n, !i, `${id}-time`)).join('')), () => go('Clear all').replace('secondary', 'primary') + go('Show 24 places')],
    details: ['Biryani Before Bed', () => '<img class="sheet-pic" src="../assets/samples/biryani.svg" alt=""><p>Slow-cooked rice, soft potatoes and a boiled egg hiding at the bottom. Serves two, or one with a long day behind them.</p>', () => go('Add for ₹340', 'added')],
  };
  const LONG = ['Basmati rice', 'Potatoes', 'Fried onions', 'Mint', 'Saffron', 'Ghee', 'Curd', 'Cardamom', 'Cloves', 'Bay leaf', 'Love', 'More ghee'].map(n => `<div class="sheet-line">${n}</div>`).join('');
  const panel = (v, id) => { const s = SET[v.type]; return `<div class="su-panel" data-kind="bottom">
    ${v.grip === false ? '' : '<div class="su-panel-grip" data-pull></div>\n    '}<div class="su-panel-top" data-pull><h2 class="su-panel-title" id="${id}-title">${x(v.title || s[0])}</h2><button type="button" class="su-x" data-shut="close" aria-label="Close">${icon('close', '')}</button></div>
    <div class="su-panel-body">${s[1](id)}${v.long ? `<div class="sheet-part"><span>What’s in it</span>${LONG}</div>` : ''}</div>
    <div class="su-panel-foot" data-wide>${s[2](id)}</div>
  </div>`; };
  const wrap = (v, id, inner) => `<dialog class="su-over" data-kind="bottom" id="${id}" aria-labelledby="${id}-title">\n  ${inner}\n</dialog>`;
  const short = (v, id) => `<div class="su-panel" data-kind="bottom">
    ${v.grip === false ? '' : '<div class="su-panel-grip" data-pull></div>\n    '}<div class="su-panel-top" data-pull>
      <h2 class="su-panel-title" id="${id}-title">${x(v.title || SET[v.type][0])}</h2>
      <button type="button" class="su-x" data-shut="close" aria-label="Close">${icon('close', '')}</button>
    </div>
    <div class="su-panel-body">What goes in the sheet</div>
    <div class="su-panel-foot" data-wide>${SET[v.type][2](id)}</div>
  </div>`;
  const code = (v, id) => id ? wrap(v, id, panel(v, id)) : `<button type="button" class="btn" data-type="secondary" data-size="md" data-opens="my-sheet"><span class="lab">Open bottom sheet</span></button>\n\n${wrap(v, 'my-sheet', short(v, 'my-sheet'))}`;
  window.SutraOverlayPage('Open bottom sheet', { code, panel, start: root => window.SutraSteppers(root), controls: [
    { kind: 'seg', id: 'type', label: 'Type', options: Object.keys(SET) }, { kind: 'toggle', id: 'grip', label: 'Handle', value: true }, { kind: 'toggle', id: 'long', label: 'Long list' }, { kind: 'text', id: 'title', label: 'Title', hint: v => SET[v.type][0], max: 50 },
  ], all: Object.keys(SET).map(t => [t[0].toUpperCase() + t.slice(1), { type: t, title: '' }]), ways: [['Without a handle', { grip: false, title: '' }]], hero: { type: 'filters' } });
})();
