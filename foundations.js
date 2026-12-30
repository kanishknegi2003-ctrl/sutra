/* Values are read from the Sutra Figma file: collection "Base" and its text styles.
   The semantic colours are not the ones in Figma: they are what the components use.
   Shared by every page in foundations/: each part runs only where its markup is. */
(() => {
  const { $, $$, swap, say, copy, still } = window.Sutra;
  const STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900];
  const RAMPS = {
    red: 'fdf2f1 fdd9d8 f8c2bf ee928b ea5f53 d93526 c32b1d a12217 81180e 620c04',
    orange: 'fff2eb fee6d7 fcd7c0 f6bf9c efa476 e98649 df6920 cb5810 af4808 853300',
    yellow: 'fffceb fcf6d9 f9f0c3 f5e79e efdb76 ead04d e0c01f cda70e b38d05 856800',
    green: 'edfded dafbdc c3f8c6 9ff4a3 7bea80 5cd662 33cc3b 2caf32 25932a 0d7713',
    cyan: 'ebfeff d6fdff c3f6f8 9ff0f4 75eaf0 4ddee5 20d6df 1bb3bb 0c9097 03686d',
    'sky-blue': 'ebf7ff d6efff c3e4f8 9fd3f4 75c1f0 4dabe5 2096df 1b7ebb 0c6297 03446d',
    blue: 'ebf2ff d6e7ff c3d9f8 9fc2f4 75a0f0 4876ea 2056df 1b4ac0 0e3aaa 042781',
    violet: 'f0ebff e1d6ff d1c3f8 b49ff4 9875f0 7a43ef 6920df 5915c6 4b12a5 360d77',
    purple: 'f9ebff f3d7fe ebbefd df97fc cf70f5 be43ef ab1ce3 9114c2 700c97 4b0368',
    pink: 'ffebf9 fed7f2 f8c3e8 f49fdb f075cb eb47ba df20a6 c0168d 9c0d71 6d034d',
    crimson: 'fff0f4 ffdbe5 f8c3d2 f49fb7 f07598 ed4575 df2056 bb1b48 970c34 6d0321',
    neutral: 'f6f7f9 eceff3 d8e0e8 ced6de b3bfcc 91a3b5 7289a1 52667a 313d49 1d242b'
  };
  const BASE = { white: '#ffffff', grey: '#999999', black: '#000000' };
  for (const r in RAMPS) RAMPS[r].split(' ').forEach((h, i) => { BASE[`${r}-${STEPS[i]}`] = `#${h}`; });

  /* Semantic colours, for dark. The ones with a use are in tokens/semantic.css, made by tools/tokens.py.
     The names are those of the variables in the Figma file: extralight and light are lighter than primary, bold and extrabold darker.
     "red-400 15%" is that colour mixed into neutral-900. The last part says what uses it. Empty: nothing yet. */
  const SEMANTIC = {
    text: [
      ['default', 'neutral-50', 'Main words and values'],
      ['heading', 'neutral-50', 'Titles'],
      ['sub-heading', 'neutral-100', 'The name above a field'],
      ['body-1', 'neutral-300', 'Second lines, menu items and chips'],
      ['body-2', 'neutral-400', 'Help text, times and quiet icons'],
      ['muted', 'neutral-500', 'Placeholders, old prices, steps not reached yet'],
      ['subtle', 'neutral-600', 'Suggestions waiting in the search field'],
      ['on-surface', 'white', 'On solid blue and red, and on pictures'],
      ['on-surface-dark', 'neutral-900', 'On solid green, yellow and grey'],
      ['on-brand-primary', 'brand-ink', 'On brand yellow'],
      ['brand-primary-extralight', 'brand-pale', ''],
      ['brand-primary-light', 'brand-hover', ''],
      ['brand-primary', 'brand-yellow', 'Icons that are on, a code to copy, someone typing'],
      ['brand-primary-bold', 'brand-yellow 70%', ''],
      ['brand-primary-extrabold', 'brand-yellow 45%', ''],
      ['error-extralight', 'red-200', ''],
      ['error-light', 'red-300', 'Words taken out in a diff'],
      ['error-primary', 'red-400', 'Something went wrong, or can’t be undone'],
      ['error-bold', 'red-500', ''],
      ['error-extrabold', 'red-600', ''],
      ['warning-extralight', 'yellow-300', ''],
      ['warning-light', 'yellow-500', ''],
      ['warning-primary', 'yellow-700', 'Look out: running late, nearly full'],
      ['warning-bold', 'yellow-800', ''],
      ['warning-extrabold', 'yellow-900', ''],
      ['info-extralight', 'blue-200', ''],
      ['info-light', 'blue-300', 'A link inside text'],
      ['info-primary', 'blue-400', 'Good to know'],
      ['info-bold', 'blue-500', ''],
      ['info-extrabold', 'blue-700', 'The read ticks on a chat bubble'],
      ['success-extralight', 'green-200', ''],
      ['success-light', 'green-300', 'Words added in a diff'],
      ['success-primary', 'green-500', 'It worked, or you saved money'],
      ['success-bold', 'green-600', ''],
      ['success-extrabold', 'green-700', ''],
      ['disabled-extralight', 'neutral-500', ''],
      ['disabled-light', 'neutral-600', 'The label and help of a disabled field'],
      ['disabled-primary', 'neutral-700', 'Words and icons inside something disabled'],
      ['disabled-bold', 'neutral-800', ''],
      ['disabled-extrabold', 'neutral-900', '']
    ],
    surface: [
      ['default', 'neutral-900', 'Fields, panels, menus, lists and chips'],
      ['subtle', 'neutral-50', 'The outline button, and the caret of the OTP'],
      ['light', 'neutral-100', 'The outline and ghost button under the mouse'],
      ['muted', 'neutral-300', 'The knob of a switch under the mouse'],
      ['medium', 'neutral-400', 'The dots while someone is typing'],
      ['semi-bold', 'neutral-500', 'Small dots, and the knob of a switch that is off'],
      ['bold', 'neutral-700', 'A sheet’s grip, empty stars, small picture boxes'],
      ['extra-bold', 'neutral-800', 'Under the mouse. Also chat bubbles, rails and lines between rows'],
      ['dark', 'level-card', 'Cards and boxed empty states'],
      ['extra-dark', 'level-page', 'The page, under everything'],
      ['on-surface', 'white', ''],
      ['brand-primary-extralight', 'brand-pale', 'Where the slider’s fill starts'],
      ['brand-primary-light', 'brand-hover', 'Brand yellow under the mouse'],
      ['brand-primary', 'brand-yellow', 'Chosen, on, or the one thing to press'],
      ['brand-primary-bold', 'brand-yellow 45%', ''],
      ['brand-primary-extrabold', 'brand-yellow 15%', 'Behind a quiet brand message'],
      ['error-extralight', 'red-300', ''],
      ['error-light', 'red-400', 'Dots, and bars that failed'],
      ['error-primary', 'red-600', 'Loud problems and unread counts'],
      ['error-bold', 'red-700', 'The error button under the mouse'],
      ['error-extrabold', 'red-400 15%', 'Behind a quiet error'],
      ['warning-extralight', 'yellow-500', 'The egg mark'],
      ['warning-light', 'yellow-600', ''],
      ['warning-primary', 'yellow-700', 'Loud warnings, and the away dot'],
      ['warning-bold', 'yellow-800', ''],
      ['warning-extrabold', 'yellow-700 15%', 'Behind a quiet warning'],
      ['info-extralight', 'blue-300', ''],
      ['info-light', 'blue-400', 'Dots, and today in the calendar'],
      ['info-primary', 'blue-700', 'Loud news'],
      ['info-bold', 'blue-800', ''],
      ['info-extrabold', 'blue-400 15%', 'Behind quiet news'],
      ['success-extralight', 'green-300', ''],
      ['success-light', 'green-500', 'Dots, and the discount tag'],
      ['success-primary', 'green-600', 'Done and paid. Finished progress'],
      ['success-bold', 'green-700', 'The middle of the success button'],
      ['success-extrabold', 'green-500 15%', 'Behind quiet good news'],
      ['disabled-extralight', 'neutral-700', 'The knob of a disabled slider or switch'],
      ['disabled-light', 'neutral-800', 'Chosen, but can’t be changed'],
      ['disabled-primary', 'neutral-900', 'Anything that can’t be used'],
      ['disabled-bold', 'level-card', ''],
      ['disabled-extrabold', 'level-page', '']
    ],
    border: [
      ['default', 'neutral-700', 'Panels, menus, lists, chips and the search field'],
      ['subtle', 'neutral-50', ''],
      ['light', 'neutral-100', ''],
      ['muted', 'neutral-300', ''],
      ['medium', 'neutral-400', 'Fields, checkboxes and switches under the mouse'],
      ['semi-bold', 'neutral-500', 'The primary button'],
      ['bold', 'neutral-600', 'Fields. Chips and cards under the mouse'],
      ['extra-bold', 'neutral-700', ''],
      ['dark', 'neutral-800', 'Between the parts of one panel'],
      ['extra-dark', 'neutral-900', 'The gap between something chosen and its focus ring'],
      ['focus-primary', 'blue-500', 'Reached with the keyboard, or being typed in'],
      ['focus-bold', 'blue-700', 'The same, on brand yellow'],
      ['brand-primary-extralight', 'brand-pale', ''],
      ['brand-primary-light', 'brand-hover', ''],
      ['brand-primary', 'brand-yellow', 'Chosen'],
      ['brand-primary-bold', 'brand-yellow 45%', 'Around a quiet brand message'],
      ['brand-primary-extrabold', 'brand-yellow 25%', ''],
      ['error-extralight', 'red-300', ''],
      ['error-light', 'red-400', ''],
      ['error-primary', 'red-500', 'A wrong answer, 2px wide'],
      ['error-bold', 'red-400 45%', 'Around a quiet error'],
      ['error-extrabold', 'red-400 25%', ''],
      ['warning-extralight', 'yellow-500', ''],
      ['warning-light', 'yellow-600', ''],
      ['warning-primary', 'yellow-700', ''],
      ['warning-bold', 'yellow-700 45%', 'Around a quiet warning'],
      ['warning-extrabold', 'yellow-700 25%', ''],
      ['info-extralight', 'blue-300', ''],
      ['info-light', 'blue-400', 'Around a button or a calendar day reached with the keyboard'],
      ['info-primary', 'blue-500', ''],
      ['info-bold', 'blue-400 45%', 'Around quiet news'],
      ['info-extrabold', 'blue-400 25%', ''],
      ['success-extralight', 'green-300', ''],
      ['success-light', 'green-500', ''],
      ['success-primary', 'green-600', 'The veg mark'],
      ['success-bold', 'green-500 45%', 'Around quiet good news'],
      ['success-extrabold', 'green-500 25%', ''],
      ['disabled-extralight', 'neutral-600', ''],
      ['disabled-light', 'neutral-700', ''],
      ['disabled-primary', 'neutral-800', 'Anything that can’t be used'],
      ['disabled-bold', 'neutral-900', ''],
      ['disabled-extrabold', 'level-card', '']
    ]
  };
  // The three steps of a button, from top to bottom.
  const BUTTONS = [
    ['Primary', 'neutral-700 neutral-800 neutral-900', 'White words, neutral-500 border'],
    ['Secondary', 'neutral-100 neutral-200 neutral-300', 'Black words'],
    ['Outline', 'neutral-50 neutral-50 neutral-50', 'Black words, 2px neutral-700 border'],
    ['Error', 'red-400 red-500 red-600', 'White words'],
    ['Success', 'green-600 green-700 green-800', 'White words']
  ];
  Object.assign(BASE, { 'brand-yellow': '#f2a541', 'brand-ink': '#0d0e12', 'brand-hover': '#f6bf72', 'brand-pale': '#f9d29b', 'level-page': '#060713', 'level-card': '#12161a' });
  const usedBy = {};
  const use = (base, token) => (usedBy[base] ??= []).push(token);
  for (const kind in SEMANTIC) for (const [name, base, why] of SEMANTIC[kind]) if (why) use(base.split(' ')[0], `${kind}-${name}`);
  for (const [name, steps] of BUTTONS) new Set(steps.split(' ')).forEach(b => use(b, `${name.toLowerCase()} button`));

  const TYPE = [
    ['Display D1', 'Laila', 600, 48, 1, '-.01em'], ['Display D2', 'Laila', 600, 40, 1, '-.01em'],
    ['Heading H1', 'Laila', 500, 28, 1.3, '.01em'], ['Heading H2', 'Laila', 500, 23, 1.3, '.01em'],
    ['Body B1', 'Space Grotesk', 400, 16, 1.3], ['Body B1 bold', 'Space Grotesk', 500, 16, 1.3],
    ['Label L1', 'Space Grotesk', 400, 13, 1.3], ['Label L1 bold', 'Space Grotesk', 500, 13, 1.3], ['Label L1 mono', 'Menlo', 400, 13, 1.3]
  ];
  const SPACE = [
    ['Mobile', [2, 4, 6, 8, 12, 16, 20, 24, 32, 40, 48, 64]],
    ['Web', [4, 8, 16, 20, 24, 32, 48, 64, 80, 96]],
    ['Marketing<span> website</span>', [4, 8, 16, 24, 48, 64, 80, 96, 128, 160, 256]]
  ];
  const RADIUS = [[4, 0, 24], [8, 25, 40], [12, 41, 64], [16, 65, 80], [24, 81, Infinity]];
  /* Layout, elevation and sizing are not in the Figma file. Layout and elevation are what this site itself uses;
     the sizing heights were chosen for Sutra, with the radius from the rule above. */
  const GUTTER = 24, CONTENT = 1040; // px
  const GRID = [['Phone', 0, 620, 4, 20], ['Tablet', 621, 860, 8, 20], ['Desktop', 861, Infinity, 12, 48]];
  const LEVEL = [
    ['Page', 'The ground everything sits on', 'background: #060713;'],
    ['Card', 'Lighter than the page, with a thin border', 'background: #12161A; border: 1px solid #313D49;'],
    ['Pop-up', 'Frosted, with a soft shadow', 'background: linear-gradient(180deg, rgba(58,70,84,.74), rgba(27,33,40,.8)); border: 1px solid rgba(255,255,255,.14); backdrop-filter: blur(12px) saturate(1.3); box-shadow: 0 10px 30px rgba(0,0,0,.35);']
  ];
  // height, use, radius, text, icon
  const SIZE = [[20, 'Tags and badges', 4, 11, 12], [24, 'Icons inside other controls', 4, 12, 14], [32, 'Toolbars and dense tables', 8, 13, 16], [40, 'The default for buttons and fields', 8, 14, 18], [44, 'Anything used by thumb', 12, 15, 20]];
  const SHAKE = `animation: sutra-shake .55s ease-in-out;

@keyframes sutra-shake {
  0%, 100% { transform: none; }
  14% { transform: translateX(-6px); }
  32% { transform: translateX(6px); }
  50% { transform: translateX(-4px); }
  68% { transform: translateX(3px); }
  84% { transform: translateX(-1.5px); }
}`;
  // name, where, timing, the small picture on its track, and the whole CSS when a timing alone isn't enough
  const loop = (name, time, frames) => `animation: ${name} ${time} infinite;\n\n@keyframes ${name} {\n${frames.map(f => `  ${f}`).join('\n')}\n}`;
  const MOTION = [
    ['When something changes', [
      ['Quick', 'Colour, hover, borders', '.2s ease'],
      ['Fade', 'Coming into view and leaving it', '.25s ease', 'fade'],
      ['Expand', 'Folding open, growing, small moves', '.3s cubic-bezier(.3,.9,.3,1)', 'expand'],
      ['Roll', 'Numbers, like a quantity or a total', '.28s cubic-bezier(.3,.9,.3,1)', 'roll'],
      ['Slide', 'Tabs, anything that travels', '.4s cubic-bezier(.3,.9,.3,1)'],
      ['Spring', 'The switch: a little too far, then it settles', '.52s cubic-bezier(.5,1.55,.5,1)', 'spring'],
      ['Bounce', 'A button that bounces when you press it', '.5s cubic-bezier(.34,2.2,.5,1)', 'bounce'],
      ['Enter', 'Dialogs and sheets coming in', '.45s cubic-bezier(.2,.9,.25,1)'],
      ['Exit', 'Dialogs and sheets going away', '.28s cubic-bezier(.4,0,.7,.3)'],
      ['Wave', 'The theme change', '1.1s cubic-bezier(.45,.05,.35,1)']
    ]],
    ['When something needs you', [
      ['Shake', 'Something is wrong, like a wrong code', '.55s ease-in-out', 'shake', SHAKE],
      ['Pulse', 'Happening right now, like your order', '1.8s ease-out', 'pulse', loop('pulse', '1.8s ease-out', ['0% { transform: scale(1); opacity: .8; }', '70%, 100% { transform: scale(1.4); opacity: 0; }'])],
      ['Blink', 'The caret: type here', '1.1s ease-in-out', 'blink', loop('blink', '1.1s ease-in-out', ['0%, 45% { opacity: 1; }', '60%, 85% { opacity: 0; }', '100% { opacity: 1; }'])]
    ]],
    ['While you wait', [
      ['Spin', 'Spinner, and a switch that is saving', '.8s linear', 'spin', loop('spin', '.8s linear', ['to { transform: rotate(1turn); }'])],
      ['Shimmer', 'Skeletons, light passing over grey', '1.8s linear', 'shimmer', loop('shimmer', '1.8s linear', ['from { background-position: 100vw 0; }', 'to { background-position: -100vw 0; }'])],
      ['Loading', 'A progress bar that can’t say how long', '1.4s cubic-bezier(.5,.1,.4,1)', 'loading', loop('loading', '1.4s cubic-bezier(.5,.1,.4,1)', ['from { transform: translateX(-100%); }', 'to { transform: translateX(250%); }'])],
      ['Typing', 'Someone is writing back', '1.2s ease-in-out', 'typing', loop('typing', '1.2s ease-in-out', ['0%, 60%, 100% { transform: none; opacity: .5; }', '30% { transform: translateY(-4px); opacity: 1; }'])]
    ]]
  ];

  /* ---------- helpers ---------- */
  const lum = hex => {
    const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4);
    return .2126 * r + .7152 * g + .0722 * b;
  };
  const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
  const inkOn = hex => contrast(hex, '#000000') >= contrast(hex, '#ffffff') ? '#000000' : '#ffffff';
  const title = s => s.replace(/^./, c => c.toUpperCase()).replace('-', ' ');
  const copyOn = (el, text, name = text) => el.addEventListener('click', async () => say(await copy(text) ? `Copied ${name}` : 'Copy was blocked. Select the text and copy it instead.'));

  // A row of choices over a stack of panels: the marker slides, the panels cross-fade.
  function segment(seg, labels, stack, onPick) { // The segmented control from the components.
    seg.insertAdjacentHTML('beforeend', labels.map((l, i) => `<label class="su-segment"><input type="radio" name="${seg.id}" value="${i}"${i ? '' : ' checked'}><span>${l}</span></label>`).join(''));
    seg.addEventListener('input', e => {
      const i = +e.target.value;
      if (stack) [...stack.children].forEach((el, k) => el.classList.toggle('on', k === i));
      onPick?.(i);
    });
  }

  // A dropdown: turns an empty .field into the Select from the components. Needs select.js.
  const picks = []; // every Select in the panel, for Reset
  function choose(el, label, options, onPick, dots = []) { // dots: one small picture for each option.
    const id = el.id;
    el.dataset.select = '';
    el.innerHTML = `<label class="field-label" for="${id}-pick" id="${id}-name">${label}</label>
      <div class="field-box">${dots.length ? `<span class="pick-dots" aria-hidden="true">${dots.join('')}</span>` : ''}
        <button type="button" class="field-input field-pick" id="${id}-pick" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="${id}-list" aria-labelledby="${id}-name ${id}-now"><span class="field-value" id="${id}-now">${options[0]}</span></button>
        <svg class="field-arrow" aria-hidden="true"><use href="#icon-down"/></svg>
        <ul class="field-list" id="${id}-list" role="listbox" aria-labelledby="${id}-name">${options.map((o, i) => `<li data-value="${i}" aria-selected="${!i}"><i class="field-tick"><svg aria-hidden="true"><use href="#icon-check"/></svg></i>${dots[i] || ''}<span>${o}</span></li>`).join('')}</ul>
      </div>`;
    const field = window.SutraSelect(el), shown = $$('.pick-dots > *', el);
    const mark = i => shown.forEach((d, k) => d.classList.toggle('on', k === i));
    mark(0);
    el.addEventListener('select:change', e => { mark(+e.detail.value); onPick(+e.detail.value); });
    const show = i => { field.set([String(i)]); mark(i); };
    picks.push({ now: () => $$('li', el).findIndex(li => li.getAttribute('aria-selected') === 'true'), set: i => { show(i); onPick(i); } });
    return show; // Shows a choice made somewhere else, without calling onPick.
  }

  Object.assign(window.Sutra, { segment, choose, copyOn, reset: null });

  /* ---------- Reset, next to "Try it": every control and the preview go back to how the page opened ---------- */
  const again = $('#reset');
  if (again) {
    const inputs = () => $$('.panel input, .panel textarea'), tick = el => ['checkbox', 'radio'].includes(el.type);
    let start;
    // Remembered just before the first touch, when the page has set everything up.
    const look = () => { start ??= { inputs: inputs().map(el => [el, tick(el) ? el.checked : el.value]), picks: picks.map(p => p.now()) }; };
    ['pointerdown', 'keydown', 'focusin'].forEach(t => $('.play').addEventListener(t, look, true));
    again.addEventListener('click', () => {
      if (!still.matches) $('svg', again).animate({ rotate: ['0deg', '360deg'] }, { duration: 500, easing: 'cubic-bezier(.3,.9,.3,1)' });
      say('Back to how it was');
      if (window.Sutra.reset) return window.Sutra.reset(); // pages made by docs-kit.js
      look();
      start.inputs.forEach(([el, was]) => {
        const key = tick(el) ? 'checked' : 'value';
        if (el[key] === was) return;
        el[key] = was;
        if (was || el.type !== 'radio') el.dispatchEvent(new Event('input', { bubbles: true }));
      });
      picks.forEach((p, i) => p.set(start.picks[i])); // last, because this also empties the preview
    });
  }

  /* ---------- colour ramps ---------- */
  if ($('#ramps')) {
    const ramps = $('#ramps');
    ramps.innerHTML = Object.keys(RAMPS).map(r => `<div class="ramp"><span>${title(r)}</span><div class="thread">${STEPS.map(s => {
      const n = `${r}-${s}`;
      return `<button type="button" tabindex="-1" data-n="${n}" aria-label="${title(r)} ${s}, ${BASE[n]}" style="--c:${BASE[n]};--on:${inkOn(BASE[n])}"></button>`;
    }).join('')}</div></div>`).join('');
    const swatches = $$('button', ramps);
    const grade = c => `${c.toFixed(1)} ${c >= 4.5 ? 'passes' : c >= 3 ? 'large only' : 'fails'}`;
    let current;
    function inspect(b) {
      if (b === current) return;
      current?.classList.remove('on');
      if (current) current.tabIndex = -1;
      current = b;
      b.classList.add('on');
      b.tabIndex = 0;
      const n = b.dataset.n, hex = BASE[n], used = usedBy[n] || [];
      $('#chip').style.background = hex;
      $('#chip').style.color = inkOn(hex);
      swap($('#i-name'), title(n));
      swap($('#i-hex'), hex.toUpperCase());
      swap($('#i-white'), grade(contrast(hex, '#ffffff')));
      swap($('#i-black'), grade(contrast(hex, '#000000')));
      swap($('#i-used'), used.length ? `Used by ${used.slice(0, 3).join(', ')}${used.length > 3 ? ` and ${used.length - 3} more` : ''}` : 'Not used by a semantic colour');
    }
    swatches.forEach(b => {
      b.addEventListener('pointerenter', () => inspect(b));
      b.addEventListener('focus', () => inspect(b));
      copyOn(b, BASE[b.dataset.n].toUpperCase());
    });
    ramps.addEventListener('keydown', e => {
      const d = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 10, ArrowUp: -10 }[e.key];
      if (!d) return;
      e.preventDefault();
      swatches[swatches.indexOf(current) + d]?.focus();
    });
    inspect(swatches.find(b => b.dataset.n === 'blue-500'));
  }

  /* ---------- semantic colours ---------- */
  if ($('#semantic')) {
    const box = $('#semantic'), hex = c => BASE[c].toUpperCase();
    const mix = (c, part) => '#' + [1, 3, 5].map(i => Math.round(parseInt(BASE[c].slice(i, i + 2), 16) * part + parseInt(BASE['neutral-900'].slice(i, i + 2), 16) * (1 - part)).toString(16).padStart(2, '0')).join('').toUpperCase();
    // These are not steps of the base palette.
    const MADE = { 'brand-yellow': 'Brand yellow, our own', 'brand-hover': 'Brand yellow, 11% lighter', 'brand-pale': 'Brand yellow, 19% lighter', 'brand-ink': 'Brand ink, our own', 'level-card': 'Card black, our own', 'level-page': 'Page black, our own', white: 'Plain white' };
    const soft = name => name.replaceAll('-', '-<wbr>'); // Long names break after a hyphen instead of being cut.
    const card = (name, fill, value, from, why, text) => `<button type="button" class="sem" data-t="${text}"><i style="--c:${fill}" aria-hidden="true"></i><span><b>${soft(name)}</b><code>${value}</code><code>${from}</code><small${why ? '' : ' data-free'}>${why || 'Not used yet'}</small></span></button>`;
    const part = (id, list) => `<div role="group" aria-labelledby="sem-${id}"><h3 id="sem-${id}">${title(id)} <span>(${list.length})</span></h3><div class="sems">${list.join('')}</div></div>`;
    box.innerHTML = Object.entries(SEMANTIC).map(([kind, list]) => part(kind, list.map(([n, base, why]) => {
      const [c, much] = base.split(' '), value = much ? mix(c, parseInt(much) / 100) : hex(c);
      return card(`${kind}-${n}`, value, value, much ? `<span>${much} ${c}</span> <span>+ ${100 - parseInt(much)}% neutral-900</span>` : MADE[c] || c, why, why ? `var(--su-color-${kind}-${n})` : value);
    }))).join('') + part('buttons', BUTTONS.map(([n, list, why]) => {
      const steps = list.split(' '), [top, mid, low] = steps, fade = c => `linear-gradient(to top, ${c(low)} 21.6%, ${c(mid)} 60.8%, ${c(top)})`, own = [...new Set(steps)];
      return card(`button-${n.toLowerCase()}`, fade(hex), own.map(hex).filter((h, i, all) => !i || i === all.length - 1).join(' to '), own.length > 1 ? `Fades from ${own[0]} to ${own.at(-1).split('-').pop()}` : own[0], why, fade(c => `var(--su-color-${c})`));
    }));
    $$('.sem', box).forEach(b => copyOn(b, b.dataset.t, $('b', b).textContent));
  }

  /* ---------- type ---------- */
  if ($('#types')) {
    const types = $('#types'), input = $('#try'), START = input.value;
    types.innerHTML = TYPE.map(([n, f, w, s, l, t]) => `<button type="button" class="type"><span>${n}<code>${f} ${s}/${Math.round(l * 100)}%</code></span><span class="say" style="font:${w} ${s}px/${l} '${f}',${f === 'Menlo' ? 'ui-monospace,monospace' : 'sans-serif'};letter-spacing:${t || 0}"></span></button>`).join('');
    $$('.type', types).forEach((b, i) => { const [, f, w, s, l, t] = TYPE[i]; copyOn(b, `font: ${w} ${s}px/${l} '${f}';${t ? ` letter-spacing: ${t};` : ''}`); });
    const speak = () => $$('.say', types).forEach(el => { el.textContent = input.value || START; });
    input.addEventListener('input', speak);
    speak();
  }

  /* ---------- lists whose hovered row drives a stage ---------- */
  function list(el, rows, onPick) {
    const all = $$('.row', el);
    const pick = i => { all.forEach((r, k) => r.classList.toggle('on', k === i)); onPick(i); };
    all.forEach((r, i) => {
      r.addEventListener('pointerenter', () => pick(i));
      r.addEventListener('focus', () => pick(i));
      copyOn(r, `${rows[i]}px`);
    });
    return pick;
  }
  if ($('#spaces')) {
    const scales = $('#spaces');
    scales.innerHTML = SPACE.map(([, steps], i) => `<div class="steps-list${i ? '' : ' on'}">${steps.map(s => `<button type="button" class="row"><span>${s}px</span><i style="width:${s * 100 / steps.at(-1)}%"></i></button>`).join('')}</div>`).join('');
    let px = 16;
    const picks = SPACE.map(([, steps], k) => list(scales.children[k], steps, i => {
      px = steps[i];
      $('#gap').style.setProperty('--gap', `${px}px`);
      swap($('#gap-n'), `${px}px`);
    }));
    // Changing the scale keeps the same step, or the closest one it has.
    const keep = k => { const steps = SPACE[k][1]; picks[k](steps.reduce((best, s, i) => Math.abs(s - px) < Math.abs(steps[best] - px) ? i : best, 0)); };
    segment($('#scale'), SPACE.map(s => s[0]), scales, keep);
    keep(0);
  }

  /* ---------- a slider that rows can move: they glide the value there instead of jumping ---------- */
  function dial(range, set) {
    const slide = $('input', range);
    let frame = 0;
    const put = (v, row) => {
      slide.value = v;
      window.SutraSlide(range);
      set(v, row);
    };
    slide.addEventListener('input', () => { cancelAnimationFrame(frame); put(+slide.value); });
    put(+slide.value);
    return (to, row) => {
      cancelAnimationFrame(frame);
      const from = +slide.value, t0 = performance.now();
      if (still.matches) return put(to, row);
      const step = now => {
        const t = Math.min(1, (now - t0) / 350);
        put(Math.round(from + (to - from) * (1 - (1 - t) ** 3)), row);
        if (t < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    };
  }
  const lead = (rows, glide, to) => rows.forEach((r, i) => ['pointerenter', 'focus'].forEach(n => r.addEventListener(n, () => glide(to[i], i))));
  const row = (a, b) => `<button type="button" class="row"><span>${a}</span><span>${b}</span></button>`;

  /* ---------- radius ---------- */
  if ($('#radii')) {
    const shape = $('#shape'), size = { w: 200, h: 48 };
    const rule = side => RADIUS.findIndex(([, a, b]) => side >= a && side <= b);
    // Figma's smoothing: 100% needs twice the radius of straight edge, and drops when the element is too short for that.
    const round = (el, w, h, r) => {
      const side = Math.min(w, h), c = Math.min(r, side / 2), smooth = Math.min(1, side / 2 / c - 1);
      Object.entries({ '--w': `${w}px`, '--h': `${h}px`, '--r': `${c}px`, '--reach': `${c * (1 + smooth)}px`, '--bend': Math.log2(-Math.LN2 / Math.log(1 - (1 - Math.SQRT1_2) / (1 + smooth))).toFixed(3) }).forEach(([k, v]) => el.style.setProperty(k, v));
      return Math.round(smooth * 100);
    };
    $('#radii').innerHTML = RADIUS.map(([r, a, b]) => row(`${r}px`, b === Infinity ? 'Over 80px' : a ? `${a} to ${b}px` : `Up to ${b}px`)).join('') + row('9999px', 'Pills, any size');
    const rows = $$('#radii .row');
    const draw = on => {
      const { w, h } = size, side = Math.min(w, h);
      on ??= rule(side);
      const r = on === 5 ? side / 2 : RADIUS[on][0], smooth = round(shape, w, h, r);
      $('#shape-n').textContent = side < 20 || w < 44 ? '' : on === 5 ? 'pill' : w >= 150 && CSS.supports('corner-shape', 'superellipse(2)') ? `${r}px, ${smooth}% smooth` : `${r}px`;
      $('#side-n').textContent = on === 5 ? 'Pills are always fully round' : w === h ? `Both sides are ${w}px` : `The ${w < h ? 'width' : 'height'} is shorter: ${side}px`;
      rows.forEach((el, k) => el.classList.toggle('on', k === on));
    };
    const tall = dial($('#h-range'), (v, on) => { size.h = v; draw(on); }), wide = dial($('#w-range'), (v, on) => { size.w = v; draw(on); });
    lead(rows, (to, i) => { tall(to, i); wide(200, i); }, [20, 32, 48, 72, 112, 48]);
    rows.forEach((r, i) => copyOn(r, `${i === 5 ? 9999 : RADIUS[i][0]}px`));
    $('#sides').innerHTML = [[90, 70], [56, 120], [200, 37]].map(([w, h]) => `<figure><div class="shape ${w < h ? 'by-w' : 'by-h'}"></div><figcaption><b>${w} by ${h}px</b>${Math.min(w, h)}px is shorter, so ${RADIUS[rule(Math.min(w, h))][0]}px</figcaption></figure>`).join('');
    $$('#sides .shape').forEach((el, i) => { const [w, h] = [[90, 70], [56, 120], [200, 37]][i]; round(el, w, h, RADIUS[rule(Math.min(w, h))][0]); });
  }

  /* ---------- layout ---------- */
  if ($('#grids')) {
    const frame = $('#frame');
    $('#grids').innerHTML = GRID.map(([n, a, b, cols, margin]) => row(n, `${b === Infinity ? `Wider than ${a - 1}px` : a ? `${a} to ${b}px` : `Up to ${b}px`}<br>${cols} columns, ${GUTTER}px gutter, ${margin}px margin`)).join('');
    frame.innerHTML = '<i></i>'.repeat(12);
    const rows = $$('#grids .row');
    const glide = dial($('#w-range'), w => {
      const on = GRID.findIndex(([, a, b]) => w >= a && w <= b), [, , , cols, margin] = GRID[on];
      frame.style.setProperty('--w', w);
      frame.style.setProperty('--m', Math.max(margin, (w - CONTENT) / 2));
      [...frame.children].forEach((c, k) => c.classList.toggle('off', k >= cols));
      rows.forEach((el, k) => el.classList.toggle('on', k === on));
    });
    lead(rows, glide, [390, 760, 1280]);
    rows.forEach((r, i) => copyOn(r, `grid-template-columns: repeat(${GRID[i][3]}, minmax(0, 1fr)); gap: ${GUTTER}px;`, 'the grid CSS'));
  }

  /* ---------- elevation ---------- */
  if ($('#levels')) {
    $('#levels').innerHTML = LEVEL.map(([n, what], i) => row(i, `<b>${n}</b><br>${what}`)).join('');
    const rows = $$('#levels .row'), lift = $('#lift');
    const pick = i => { lift.dataset.on = i; rows.forEach((r, k) => r.classList.toggle('on', k === i)); };
    rows.forEach((r, i) => { ['pointerenter', 'focus'].forEach(n => r.addEventListener(n, () => pick(i))); copyOn(r, LEVEL[i][2], `the ${LEVEL[i][0].toLowerCase()} CSS`); });
    pick(2);
  }

  /* ---------- sizing ---------- */
  if ($('#heights')) {
    $('#heights').innerHTML = SIZE.map(([h, what]) => row(`${h}px`, what)).join('');
    const c = $('#controls');
    list($('#heights'), SIZE.map(s => s[0]), i => {
      const [h, , r, font, icon] = SIZE[i];
      Object.entries({ h, r, font, icon }).forEach(([k, v]) => c.style.setProperty(`--${k}`, `${v}px`));
      c.classList.toggle('roomy', h >= 44);
      swap($('#touch-n'), h < 44 ? 'The dashed line is the 44px touch area' : 'Large enough to touch as it is');
    })(3);
  }

  /* ---------- motion ---------- */
  if ($('#moves')) {
    const inside = { roll: '<b>1</b><b>2</b>', typing: '<i></i><i></i><i></i>' };
    $('#moves').innerHTML = MOTION.map(([title, list], k) => `<section aria-labelledby="moves-${k}"><h2 id="moves-${k}">${title}</h2><div class="moves">${list.map(([n, what, t, kind = 'move']) => `<button type="button" class="move" data-kind="${kind}"><span><b>${n}</b>${what}</span><code>${t}</code><span class="track" style="--t:${t}" aria-hidden="true"><span>${inside[kind] || '<i></i>'}</span></span></button>`).join('')}</div></section>`).join('');
    const all = MOTION.flatMap(([, list]) => list);
    $$('.move').forEach((b, i) => {
      const [name, , time, , css] = all[i];
      copyOn(b, css || time, css ? `the ${name.toLowerCase()} CSS` : time);
      // The ones that go round finish their round before they stop, so nothing jumps.
      const first = $('.track i', b);
      const on = () => { b.toggleAttribute('data-play', true); b.toggleAttribute('data-last', false); };
      const off = () => b.toggleAttribute('data-last', true);
      b.addEventListener('pointerenter', on);
      b.addEventListener('focus', () => { if (b.matches(':focus-visible')) on(); });
      b.addEventListener('pointerleave', off);
      b.addEventListener('blur', off);
      // Shake plays once and ends by itself, so it is ready for the next time.
      const round = e => { if (e.target === first && (e.type === 'animationend' || b.hasAttribute('data-last'))) { b.removeAttribute('data-play'); b.removeAttribute('data-last'); } };
      b.addEventListener('animationiteration', round);
      b.addEventListener('animationend', round);
    });
  }
})();
