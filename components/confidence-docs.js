(() => {
  const { icon, state } = window.SutraKit;
  const L = { low: ['Just a guess', ['I have never seen your fridge', 'You said “it’s probably fine”']], medium: ['Quite sure', ['Two sources say the same', 'One of them is your cousin']], high: ['Very sure', ['Four sources say the same', 'I checked the menu a minute ago']] };
  const html = v => `<div class="su-sure" data-level="${['low', 'medium', 'high'].indexOf(v.level) + 1}">
  <button type="button" class="su-sure-top" data-fold aria-expanded="${!!v.open}"${state(v.state)}><span class="su-sure-bars" aria-hidden="true"><i></i><i></i><i></i></span><span role="status">${L[v.level][0]}</span>${icon('expand_more', 'su-icon su-turn')}</button>
  <div class="su-fold"><div><div class="su-sure-why"><ul>${L[v.level][1].map(t => `<li>${t}</li>`).join('')}</ul></div></div></div>
</div>`;
  window.SutraPage({
    controls: [{ kind: 'seg', id: 'level', label: 'How sure', options: ['low', 'medium', 'high'], value: 'medium' }, { kind: 'state', options: ['default', 'hover', 'focused'] }, { kind: 'toggle', id: 'open', label: 'Open', value: true }],
    html, keep: [], events: { 'fold:change': (e, set) => set({ open: e.detail.open, state: 'default' }) },
    hero: `<div data-ground="dark" style="width:250px">${html({ level: 'high', open: true })}</div>`,
    examples: { all: [['Low', { level: 'low', open: false }], ['Medium', { level: 'medium', open: false }], ['High', { level: 'high', open: false }], ['Hover', { open: false, state: 'hover' }], ['Focused', { open: false, state: 'focused' }]], ways: [['It says why', { level: 'low' }]] },
  });
})();
