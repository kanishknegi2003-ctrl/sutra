(() => {
  const { escape: x, state } = window.SutraKit;
  const SET = {
    one: { label: 'How much will you spend?', help: 'Your bank is watching', wrong: 'That won’t even cover delivery', min: 0, max: 2000, step: 50, at: [650], attrs: ' data-before="₹"', marks: ['₹0', '₹2,000'] },
    range: { label: 'Price for two', help: 'Dessert not included', wrong: 'Nothing nearby costs this little', min: 0, max: 3000, step: 100, at: [400, 1500], attrs: ' data-before="₹"', marks: ['₹0', '₹3,000'] },
    steps: { label: 'How spicy?', help: 'Water is on the house', wrong: 'The chef says no', min: 0, max: 4, step: 1, at: [2], attrs: ' data-words="None,Mild,Medium,Hot,Call an ambulance"', marks: ['None', 'Mild', 'Medium', 'Hot', 'Help'] },
  };
  const html = (v, id) => {
    const s = SET[v.type], at = v.at || s.at, off = v.state === 'disabled', two = at.length > 1;
    const input = (n, i) => `    <input type="range" id="${id}${i ? '-to' : ''}" name="${id}${i ? '-to' : ''}" min="${s.min}" max="${s.max}" step="${s.step}" value="${n}"${two ? ` aria-label="${i ? 'To' : 'From'}"` : ''} aria-describedby="${id}-help"${v.state === 'error' ? ' aria-invalid="true"' : ''}${off ? ' disabled' : ''}>`;
    return `<div class="field" data-slide${!v.size || v.size === 'medium' ? '' : ` data-size="${v.size}"`}${s.attrs}${off ? ' data-disabled' : ''}${state(v.state)}>
  <div class="su-slide-top"><label class="field-label" for="${id}">${x(v.label)}</label><output for="${id}"></output></div>
  <div class="su-slide"${two ? ` role="group" aria-label="${x(v.label)}"` : ''}>
    <div class="su-slide-track"></div>
${at.map(input).join('\n')}
${two ? '    <span class="su-slide-knob first"></span>\n' : ''}    <span class="su-slide-knob"></span>
  </div>${v.marks ? `\n  <div class="su-slide-marks" aria-hidden="true">${s.marks.map(m => `<span>${m}</span>`).join('')}</div>` : ''}
  <div class="field-foot">
    <span class="field-help" id="${id}-help">${x(v.help)}</span>
    <span class="field-error"><svg aria-hidden="true"><use href="#icon-info"/></svg>${s.wrong}</span>
  </div>
</div>`;
  };
  const words = t => ({ type: t, label: SET[t].label, help: SET[t].help });
  window.SutraPage({
    controls: [
      { kind: 'state', options: ['default', 'hover', 'focused', 'error', 'disabled'] },
      { kind: 'seg', id: 'type', label: 'Type', options: ['one', 'range', 'steps'] },
      { kind: 'seg', id: 'size', label: 'Size', options: ['small', 'medium', 'large'], value: 'medium' },
      { kind: 'toggle', id: 'marks', label: 'Marks' },
      { kind: 'text', id: 'label', label: 'Label', hint: v => SET[v.type].label, max: 32 }, { kind: 'text', id: 'help', label: 'Help text', hint: v => SET[v.type].help },
    ],
    html: (v, id) => html({ ...v, at: v.of === v.type ? v.at : null }, id), own: 'output',
    start: root => root.querySelectorAll('[data-slide]').forEach(window.SutraSlide),
    events: { 'slide:change': (e, set, v) => set({ at: [].concat(e.detail.value), of: v.type, state: 'default' }) },
    hero: `<div class="field" data-slide data-before="₹" style="width:216px"><div class="su-slide-top"><b>Budget</b><output></output></div><div class="su-slide"><div class="su-slide-track"></div><input type="range" min="0" max="2000" value="1200" aria-label="Budget"><span class="su-slide-knob"></span></div></div>`,
    examples: {
      all: [['Default', {}], ['Hover', { state: 'hover' }], ['Focused', { state: 'focused' }], ['Error', { state: 'error', at: [50], of: 'one' }], ['Disabled', { state: 'disabled' }]],
      sizes: [['Small', { size: 'small' }], ['Medium', {}], ['Large', { size: 'large' }]],
      ways: [['One value, with ends', { marks: true }], ['From and to', { ...words('range'), marks: true }], ['A word for each step', { ...words('steps'), marks: true, at: [4], of: 'steps' }]],
    },
  });
})();
