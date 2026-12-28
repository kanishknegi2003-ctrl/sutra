(() => {
  const { escape: x, icon } = window.SutraKit;
  const btn = (words, type, shut = words.toLowerCase()) => `<button type="button" class="btn" data-type="${type}" data-size="md" data-shut="${shut}"><span class="lab">${words}</span></button>`;
  const SET = {
    question: ['Leave your biryani behind?', 'It’s still hot, and it has done nothing wrong.', 'Stay', 'Leave'],
    delete: ['Delete this address?', 'Riders will have to find you by smell.', 'Keep it', 'Delete'],
    form: ['Name this place', 'So you don’t send lunch to your ex again.', 'Cancel', 'Save'],
    picture: ['Dessert is on us', 'You’ve ordered ten times. We’re a little worried, but also proud.', 'Later', 'Pick a cake'],
    icon: ['We’re out of biryani', 'The last plate just left. We watched it go.', 'I’ll wait', 'See the rest'],
  };
  const panel = (v, id) => { const s = SET[v.type]; return `<div class="su-panel" data-kind="dialog"${v.size === 'large' ? ' data-wide' : ''}>${v.type === 'picture' ? '\n    <img class="su-panel-pic" src="../assets/samples/cake.svg" alt="">' : ''}${v.type === 'icon' ? `\n    <span class="su-panel-icon">${icon('sad', '')}</span>` : ''}
    <div class="su-panel-top"><h2 class="su-panel-title" id="${id}-title">${x(v.title || s[0])}</h2>${v.close ? `<button type="button" class="su-x" data-shut="close" aria-label="Close">${icon('close', '')}</button>` : ''}</div>
    <div class="su-panel-body"><p id="${id}-text">${x(v.text || s[1])}</p>${v.type === 'form' ? `
      <div class="field" data-text><label class="field-label" for="${id}-name">Name</label><div class="field-box"><input class="field-input" id="${id}-name" type="text" placeholder="Home, work, mum’s" autocomplete="off"></div></div>` : ''}</div>
    <div class="su-panel-foot"${v.wide ? ' data-wide' : ''}>${btn(s[2], 'primary')}${btn(s[3], v.type === 'delete' ? 'error' : 'secondary')}</div>
  </div>`; };
  const code = (v, id = 'my-dialog') => `<button type="button" class="btn" data-type="secondary" data-size="md" data-opens="${id}"><span class="lab">Open dialog</span></button>

<dialog class="su-over" data-kind="dialog" id="${id}" aria-labelledby="${id}-title" aria-describedby="${id}-text"${v.stay ? ' data-stay' : ''}>
  ${panel(v, id)}
</dialog>`;
  window.SutraOverlayPage('Open dialog', { code, panel, controls: [
    { kind: 'pick', id: 'type', label: 'Type', options: Object.keys(SET) }, { kind: 'seg', id: 'size', label: 'Size', options: ['medium', 'large'] },
    { kind: 'toggle', id: 'close', label: 'Close', value: true }, { kind: 'toggle', id: 'wide', label: 'Wide buttons' }, { kind: 'toggle', id: 'stay', label: 'Must choose' },
    { kind: 'text', id: 'title', label: 'Title', hint: v => SET[v.type][0], max: 60 }, { kind: 'text', id: 'text', label: 'Words', hint: v => SET[v.type][1], max: 160 },
  ], all: Object.keys(SET).map(t => [t[0].toUpperCase() + t.slice(1), { type: t, title: '', text: '' }]), ways: [['Without a close button', { close: false, title: '', text: '' }], ['Wide buttons', { wide: true, title: '', text: '' }]], hero: { type: 'question', title: 'Leave?', text: 'It’s still hot.', close: false } });
})();
