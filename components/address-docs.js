(() => {
  const { icon, state } = window.SutraKit;
  const PLACES = [['home', 'home', 'Home', '12, Church Street. Mind the cat.'], ['work', 'work', 'Work', '4th floor, next to the sad plant'], ['mum', 'favorite', 'Mum', 'She has already cooked'], ['far', 'location_on', 'Goa', 'Too far. The food would get a tan.', true]];
  const row = (v, id, [key, pic, name, more, far], first) => { const no = v.state === 'disabled' || far; return `    <li role="none"><label class="su-item su-pick"${first && ['hover', 'focused'].includes(v.state) ? state(v.state) : ''}><input type="radio" name="${id}" value="${key}"${v.at === key ? ' checked' : ''}${no ? ' disabled' : ''}><span class="su-pick-pic">${icon(pic, '')}</span><span class="su-item-words"><b>${name}</b><small>${more}</small></span><span class="radio-dot"></span></label>${v.edit ? `<button type="button" class="su-x" data-edit aria-label="Change ${name}"${v.state === 'disabled' ? ' disabled' : ''}>${icon('edit')}</button>` : ''}</li>`; };
  const html = (v, id) => {
    const here = PLACES.find(p => p[0] === v.at) || ['', 'my_location', 'Where I am', v.place || ''], off = v.state === 'disabled' ? ' disabled' : '';
    const find = v.locate ? `<button type="button" class="su-item" data-locate aria-pressed="${v.at === 'here'}"${off}><span class="su-pick-pic">${icon('my_location', '')}</span><span class="su-item-words"><b>Use where I am</b><small>${v.place || 'So we find the right gate'}</small></span></button>` : '';
    const list = `${find}${find ? '\n  <hr>' : ''}
  <ul class="su-list" data-plain role="radiogroup" aria-label="Your addresses">
${PLACES.slice(0, v.many || 4).map((p, i) => row(v, id, p, !i)).join('\n')}
  </ul>${v.add ? `
  <hr>
  <button type="button" class="su-item" data-new${off}><span class="su-pick-pic">${icon('add', '')}</span><span class="su-item-words"><b>Add a new address</b></span></button>` : ''}`;
    return v.way === 'list' ? `<div class="su-address">
  ${list}
</div>` : `<div class="su-address" data-short>
  <button type="button" class="su-item" data-fold aria-expanded="${!!v.open}" aria-controls="${id}-list"${off}><span class="su-pick-pic">${icon(here[1], '')}</span><span class="su-item-words"><b>${here[2]}</b><small>${here[3]}</small></span><span class="su-item-end su-turn">${icon('expand_more', '')}</span></button>
  <div class="su-fold" id="${id}-list"><div>
  <hr>
  ${list}
  </div></div>
</div>`; };
  const few = { way: 'list', many: 2, locate: false, add: false, edit: false };
  window.SutraPage({
    base: { at: 'home', open: false, place: '' },
    controls: [
      { kind: 'state', options: ['default', 'hover', 'focused', 'disabled'], when: v => v.way === 'list' }, { kind: 'seg', id: 'way', label: 'Look', options: ['list', 'short'] },
      { kind: 'toggle', id: 'locate', label: 'Location', value: true }, { kind: 'toggle', id: 'add', label: 'Add new', value: true }, { kind: 'toggle', id: 'edit', label: 'Edit buttons', value: false },
    ],
    html,
    events: {
      'address:change': (e, set, v) => { const known = PLACES.some(p => p[0] === e.detail.value); set({ at: known ? e.detail.value : 'here', place: known ? '' : e.detail.value, open: v.way === 'short' && !!e.currentTarget.querySelector('[data-fold][aria-expanded=true]') }); },
      'fold:change': (e, set) => set({ open: e.detail.open }),
      'address:locate': e => { const box = e.target.closest('.su-address'); setTimeout(() => { if (box.isConnected) window.SutraAddress.found(box, 'Under the big tree, Church Street'); }, 1600); }, // Stands in for the phone's location.
      click: e => { const b = e.target.closest('[data-edit],[data-new]'); if (b) window.Sutra.say(b.matches('[data-new]') ? 'This opens a page to add an address' : 'This opens the address to change it'); },
    },
    hero: `<div class="mini" style="margin-block:-120px"><div style="width:300px">${html({ ...few, many: 3, at: 'home' }, 'hero')}</div></div>`,
    examples: {
      all: [['Chosen', { ...few }], ['Hover', { ...few, at: 'work', state: 'hover' }], ['Focused', { ...few, at: 'work', state: 'focused' }], ['Disabled', { ...few, state: 'disabled' }]],
      ways: [['Short, closed', { way: 'short' }], ['Short, open', { ...few, way: 'short', open: true, at: 'work' }], ['Too far away', { ...few, many: 4 }], ['Where I am, found', { ...few, locate: true, at: 'here', place: 'Under the big tree, Church Street' }]],
    },
  });
})();
