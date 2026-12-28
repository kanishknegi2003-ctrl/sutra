/* The Getting started pages: a press copies a code box, the examples are drawn from the very code beside them with the real package, and the choices fold open. */
(() => {
  const { $, $$, say, copy } = window.Sutra;
  if (!$('.learn')) return;
  const take = async (text, what) => say(await copy(text) ? `Copied ${what}` : 'Copy was blocked. Select the text and copy it instead.');
  $$('[data-code]').forEach(el => el.addEventListener('click', () => take($('code', el).textContent, 'the code')));

  /* ---------- Examples ---------- */
  const files = new URL('package/dist/', $('.top .brand').href).href;
  function draw(frame, html) {
    const fit = () => {
      const box = frame.contentDocument?.getElementById('example-box');
      if (box) frame.style.height = `${Math.ceil(box.getBoundingClientRect().height)}px`;
    };
    frame.addEventListener('load', () => {
      const box = frame.contentDocument?.getElementById('example-box');
      if (box) { new frame.contentWindow.ResizeObserver(fit).observe(box); fit(); }
      frame.contentDocument?.fonts.ready.then(fit);
      frame.dataset.ready = '';
    });
    frame.srcdoc = `<!doctype html><html lang="en"><head><meta name="color-scheme" content="dark"><base href="${files}"><link rel="stylesheet" href="sutra.css"><script src="sutra.js" defer><\/script><style>html{color-scheme:dark}html,body{margin:0;overflow:hidden}body{color:var(--su-color-text-default);font:16px/21px var(--su-font-component-family)}#example-box{box-sizing:border-box;display:grid;grid-template-columns:minmax(0,1fr);justify-items:center;padding:32px 20px}#example-box>:is(main,.note){box-sizing:border-box;width:100%}form{display:grid;gap:20px;justify-items:start;max-width:100%}.field{max-width:calc(100vw - 40px)}p{margin:16px 0 0;text-align:center}</style></head><body><div id="example-box">${html}</div></body></html>`;
  }
  $$('[data-example]').forEach(el => draw(el, $('.example code', el.closest('section')) && $('code', el.closest('.example')).textContent));

  // The page that is in the zip. tools/package.py puts it in the template.
  $$('[data-shown]').forEach(el => draw(el, $('template', el.parentElement).innerHTML));

  /* ---------- Your own colour ---------- */
  const brand = $('#brand'), look = $('#own-try'), own = $('#own-code code');
  if (brand) {
    draw(look, `<div style="display:grid;gap:20px;justify-items:start"><div class="su-chips" role="group" aria-label="Filters">${['Pure veg', 'Offers', 'Fast'].map((w, i) => `<label class="su-chip"><input type="checkbox"${i < 2 ? ' checked' : ''}><svg class="su-chip-tick" aria-hidden="true"><use href="#icon-check"/></svg><span>${w}</span></label>`).join('')}</div><div class="field" data-flips><label class="flip"><input type="checkbox" role="switch" checked><span class="flip-track"><span class="flip-knob"></span></span><span class="flip-text">No onions</span></label></div><span class="su-badge" data-tone="brand" data-look="solid"><span>New</span></span></div>`);
    // The same colour with more lightness, as brand-hover and brand-pale are made.
    const lighter = (hex, by) => {
      const [r, g, b] = [0, 2, 4].map(i => parseInt(hex.slice(i, i + 2), 16) / 255), max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min, l = (max + min) / 2, s = d / (1 - Math.abs(2 * l - 1));
      const h = max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4, to = Math.min(1, l + by), a = s * Math.min(to, 1 - to);
      return `#${[0, 8, 4].map(n => { const k = (n + h * 2) % 12; return Math.round((to - a * Math.max(-1, Math.min(k - 3, 9 - k, 1))) * 255).toString(16).padStart(2, '0'); }).join('')}`.toUpperCase();
    };
    brand.addEventListener('input', e => {
      const c = e.target.value, set = { yellow: `#${c}`, ink: '#0D0E12', hover: c === 'F2A541' ? '#F6BF72' : lighter(c, .11), pale: c === 'F2A541' ? '#F9D29B' : lighter(c, .19) };
      window.Sutra.swap(own, `:root {\n${Object.entries(set).map(([k, v]) => `  --su-color-brand-${k}: ${v};`).join('\n')}\n}`);
      for (const [k, v] of Object.entries(set)) look.contentDocument?.documentElement.style.setProperty(`--su-color-brand-${k}`, v);
    });
  }

  /* ---------- Ways to install, and which AI ---------- */
  $$('#way,#tool').forEach(box => box.addEventListener('input', e => {
    $$('.way', box.closest('section')).forEach(el => el.toggleAttribute('data-away', el.dataset.way !== e.target.value));
  }));

  /* ---------- Icons ---------- */
  const tiles = $('#icon-tiles');
  if (tiles) {
    const names = $$('body > svg symbol[id^="icon-"]').map(s => s.id.slice(5)).sort();
    tiles.innerHTML = names.map(n => `<button type="button" data-icon-name="${n}"><svg aria-hidden="true"><use href="#icon-${n}"/></svg><span>${n}</span></button>`).join('');
    tiles.addEventListener('click', e => {
      const name = e.target.closest('button')?.dataset.iconName;
      if (name) take(`<svg aria-hidden="true"><use href="#icon-${name}"/></svg>`, name);
    });
  }

  /* ---------- CLAUDE.md ---------- */
  const guide = $('#guide');
  if (guide) {
    $('#guide-size').textContent = `${Math.round(new Blob([guide.textContent]).size / 1024)} KB`;
    $('#guide-copy').addEventListener('click', () => take(guide.textContent, 'CLAUDE.md'));
  }
})();
