(() => {
  const { icon, state } = window.SutraKit;
  const item = (n, i, o = '', end = '') => `  <button type="button" class="su-menu-item" role="menuitem"${o}>${i ? icon(i, '') : ''}<span>${n}</span>${end}</button>`;
  const tick = (n, on) => `  <button type="button" class="su-menu-item" role="menuitemcheckbox" aria-checked="${on}"><span>${n}</span>${icon('check', 'su-menu-tick')}</button>`;
  const inside = v => { const I = n => v.icons ? n : '', k = t => v.keys ? `<small>${t}</small>` : ''; return v.type === 'choices' ? [tick('Hide spicy things', true), tick('Only places nearby', false), tick('Pretend I’m on a diet', false)].join('\n') : [item('Order it again', I('replay'), state(v.state), k('R')), item('Share with friends', I('share'), '', k('S')), item('Get help', I('help'), '', k('H')), item('Rate it later', I('star'), ' aria-disabled="true"'), ...(v.danger ? ['  <hr>', item('Forget I ate this', I('delete'), ' data-danger')] : [])].join('\n'); };
  const code = (v, id = 'my-menu') => `<button type="button" class="btn" data-type="secondary" data-size="${id === 'preview-menu' ? 'lg' : 'md'}" popovertarget="${id}" aria-haspopup="menu" aria-expanded="false"><span class="lab">Open menu</span></button>
<div class="su-menu" id="${id}" popover role="menu" data-corners${v.from === 'bottom' ? '' : ` data-side="${v.from}"`}${v.align === 'start' ? '' : ` data-align="${v.align}"`}>
${inside(v)}
</div>`;
  const base = { type: 'actions', icons: true, danger: true, state: 'default' };
  window.SutraPage({
    controls: [
      { kind: 'seg', id: 'type', label: 'Type', options: ['actions', 'choices'] }, { kind: 'pick', id: 'from', label: 'Opens', options: ['bottom', 'top', 'left', 'right'] }, { kind: 'seg', id: 'align', label: 'Lined up with the button', options: ['start', 'middle', 'end'] },
      { kind: 'toggle', id: 'icons', label: 'Icons', value: true, when: v => v.type === 'actions' }, { kind: 'toggle', id: 'danger', label: 'Risky action', value: true, when: v => v.type === 'actions' }, { kind: 'toggle', id: 'keys', label: 'Keys', when: v => v.type === 'actions' },
    ],
    html: (v, id) => id === 'preview' ? code(v, 'preview-menu') : `<div class="su-menu" role="menu" data-corners>\n${inside(v)}\n</div>`, code: v => code(v), keep: [],
    hero: `<div class="mini"><div class="su-menu" data-corners>${inside({ ...base, danger: false })}</div></div>`,
    examples: { all: [['Default', { state: 'default' }], ['Hover', { state: 'hover' }], ['Focused', { state: 'focused' }]], ways: [['Only words', { icons: false, danger: false }], ['With keys', { keys: true, danger: false }], ['Choices', { type: 'choices' }]] },
  });
})();
