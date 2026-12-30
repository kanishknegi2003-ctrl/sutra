(() => {
  const { $, $$, swap, say, copy, segment, choose } = window.Sutra;
  const TYPES = ['primary', 'secondary', 'outline', 'ghost', 'error', 'success', 'disabled'];
  const SIZES = [['sm', 'Small', 29, 6, 8], ['md', 'Medium', 37, 12, 8], ['lg', 'Large', 45, 16, 12]]; // id, name, height, side padding, radius
  const STATES = ['default', 'hover', 'pressed', 'focused'];
  const BOUNCE = ' data-press="bounce"';
  const name = s => s[0].toUpperCase() + s.slice(1);
  const icon = id => `<svg aria-hidden="true"><use href="#icon-${id}"/></svg>`;
  const attrs = (type, size) => type === 'disabled' ? `data-type="primary" data-size="${size}" disabled` : `data-type="${type}" data-size="${size}"`;

  const escape = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);
  const markup = (attrs, words, left, right, slide) => `<button type="button" class="btn" ${attrs}${slide ? ' data-motion="slide-arrow"' : ''}>\n${left || slide ? `  ${icon('wallet')}\n` : ''}  ${slide ? `<span class="lab">${escape(words)}</span>` : escape(words)}\n${right || slide ? `  ${icon(slide ? 'arrow_forward' : 'check')}\n` : ''}</button>`;
  // Storybook makes its stories from this line, and stops here.
  if (window.SutraStory) return window.SutraStory({ controls: [
    { kind: 'pick', id: 'type', label: 'Type', options: TYPES }, { kind: 'seg', id: 'size', label: 'Size', options: SIZES.map(s => s[0]), value: 'md' }, { kind: 'state', options: STATES }, { kind: 'seg', id: 'press', label: 'Press', options: ['normal', 'bouncy'], value: 'normal' }, { kind: 'toggle', id: 'left', label: 'Left icon' }, { kind: 'toggle', id: 'right', label: 'Right icon' }, { kind: 'toggle', id: 'slide', label: 'Slide arrow' }, { kind: 'text', id: 'label', label: 'Label', hint: 'Pay ₹200' },
  ], html: v => markup(attrs(v.type, v.size) + (v.state === 'default' || v.type === 'disabled' ? '' : ` data-state="${v.state}"`) + (v.press === 'bouncy' ? BOUNCE : ''), v.label, v.left, v.right, v.slide),
  examples: { all: TYPES.map(t => [name(t), { type: t }]), ways: [...SIZES.map(s => [s[1], { size: s[0] }]), ['Hover', { state: 'hover' }], ['Pressed', { state: 'pressed' }], ['Focused', { state: 'focused' }], ['Left icon', { left: true }], ['Right icon', { right: true }], ['Slide arrow', { slide: true }], ['Bouncy press', { press: 'bouncy' }]] } });

  const live = $('#live'), label = $('#label'), left = $('#left'), right = $('#right'), slide = $('#slide'), code = $('#code code');
  live.innerHTML = `${icon('wallet')}<span class="lab"></span>${icon('check')}`;
  const [first, last] = $$('svg', live), text = $('.lab', live);
  const dot = (type, state) => `<i class="dot btn" aria-hidden="true" data-type="${type}"${state && state !== 'default' ? ` data-state="${state}"` : ''}></i>`; // Takes its colours from button.css.
  const now = { type: 'primary', size: 1, state: 0, bouncy: false };

  function show() {
    const [size, , h, side, r] = SIZES[now.size], off = now.type === 'disabled', words = label.value.trim() || label.placeholder;
    live.dataset.type = off ? 'primary' : now.type;
    live.dataset.size = size;
    live.disabled = off;
    if (now.state && !off) live.dataset.state = STATES[now.state]; else delete live.dataset.state;
    if (slide.checked) live.dataset.motion = 'slide-arrow'; else delete live.dataset.motion;
    if (now.bouncy) live.dataset.press = 'bounce'; else delete live.dataset.press;
    $('use', last).setAttribute('href', slide.checked ? '#icon-arrow_forward' : '#icon-check');
    text.textContent = words;
    first.classList.toggle('off', !left.checked);
    last.classList.toggle('off', !right.checked);
    $$('#state .dot').forEach(d => { d.dataset.type = now.type; }); // The states show the chosen type's colours.
    $('#state button').disabled = off; // A disabled button has no hover or focus.
    swap($('#spec'), `${h}px tall, ${side}px left and right, ${r}px corners`);
    code.textContent = markup(attrs(now.type, size) + (now.bouncy ? BOUNCE : ''), words, left.checked, right.checked, slide.checked);
  }
  choose($('#type'), 'Type', TYPES.map(name), i => { now.type = TYPES[i]; show(); }, TYPES.map(t => dot(t)));
  segment($('#size'), SIZES.map(s => s[1]), null, i => { now.size = i; show(); });
  choose($('#state'), 'State', STATES.map(name), i => { now.state = i; show(); }, STATES.map(s => dot('primary', s)));
  segment($('#press'), ['Normal', 'Bouncy'], null, i => {
    now.bouncy = i === 1;
    show();
    if (!now.bouncy) return;
    live.dataset.pressed = ''; // Shows the bounce once, so you see what you chose.
    setTimeout(() => delete live.dataset.pressed, 170);
  });
  // Slide arrow needs both icons: it switches them on, and taking one away switches it off.
  slide.addEventListener('input', () => { if (slide.checked) left.checked = right.checked = true; });
  [left, right].forEach(el => el.addEventListener('input', () => { if (!el.checked) slide.checked = false; }));
  [label, left, right, slide].forEach(el => el.addEventListener('input', show));
  $('#code').addEventListener('click', async () => say(await copy(code.textContent) ? 'Copied the code' : 'Copy was blocked. Select the text and copy it instead.'));
  const medium = $$('#size input')[1];
  medium.checked = true;
  medium.dispatchEvent(new Event('input', { bubbles: true }));

  $('#matrix').innerHTML = `<span class="head"></span>${SIZES.map(s => `<span class="head">${s[1]}, ${s[2]}px</span>`).join('')}`
    + TYPES.map(t => `<span>${name(t)}</span>${SIZES.map(s => `<button type="button" class="btn" ${attrs(t, s[0])}>Pay ₹200</button>`).join('')}`).join('');
})();
