/* Builds a component page from a short description: the control panel, the preview, the code and the examples. Only for these pages. */
window.SutraPage = ({ controls, html, code: write, keep = ['disabled', 'error'], own, start, events = {}, examples = {}, hero, base = {} }) => {
  const { $, $$, say, copy, choose, segment } = window.Sutra;
  const TONES = { neutral: '#B3BFCC', brand: '#F2A541', info: '#75A0F0', success: '#5CD662', warning: '#CDA70E', error: '#EA5F53' };
  const title = s => s[0].toUpperCase() + s.slice(1);
  const v = { ...base }, sets = {}, texts = [], when = [], panel = $('.panel'), live = $('#live'), code = $('#code code');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  let ready = false, pair;
  const on = (id, value) => { v[id] = value; if (ready) render(); };
  const slot = markup => { const d = document.createElement('div'); d.innerHTML = markup; return d.firstElementChild; };

  controls.forEach(c => {
    let el;
    if (c.kind !== 'toggle') pair = null;
    if (c.kind === 'state' || c.kind === 'tone' || c.kind === 'pick') {
      const id = c.id || c.kind, options = c.options || Object.keys(TONES);
      el = slot(`<div class="field" id="${id}"></div>`);
      panel.append(el);
      const dots = c.kind === 'state' ? options.map(o => `<i class="dot" aria-hidden="true" data-dot="${o}"></i>`) : c.kind === 'tone' ? options.map(o => `<i class="dot" aria-hidden="true" style="background:${TONES[o]};box-shadow:none"></i>`) : [];
      const show = choose(el, c.label || title(c.kind), options.map(title), i => on(id, options[i]), dots);
      v[id] = c.value || options[0];
      show(options.indexOf(v[id]));
      sets[id] = value => show(options.indexOf(value));
    } else if (c.kind === 'seg') {
      el = slot(`<div class="field"><span class="field-label" id="${c.id}-name">${c.label}</span><div class="su-segments" data-wide id="${c.id}" role="radiogroup" aria-labelledby="${c.id}-name"></div></div>`);
      panel.append(el);
      const seg = $('.su-segments', el);
      segment(seg, c.options.map(title), null, i => on(c.id, c.options[i]));
      sets[c.id] = value => { $$('input', seg)[c.options.indexOf(value)].checked = true; };
      v[c.id] = c.value || c.options[0];
      sets[c.id](v[c.id]);
    } else if (c.kind === 'toggle') {
      el = slot(`<div class="field" data-flips data-cards><div class="flips"><label class="flip"><input type="checkbox" role="switch" id="${c.id}"${c.value ? ' checked' : ''}><span class="flip-text">${c.label}</span><span class="flip-track"><span class="flip-knob"></span></span></label></div></div>`);
      if (!pair) { pair = slot('<div class="pair"></div>'); panel.append(pair); }
      pair.append(el);
      if (pair.children.length === 2) pair = null;
      v[c.id] = !!c.value;
      $('input', el).addEventListener('input', e => on(c.id, e.target.checked));
      sets[c.id] = value => { $('input', el).checked = value; };
    } else if (c.kind === 'range') {
      el = slot(`<div class="field" data-slide><div class="su-slide-top"><label class="field-label" for="${c.id}">${c.label}</label><output for="${c.id}"></output></div>
        <div class="su-slide"><div class="su-slide-track"></div><input type="range" id="${c.id}" min="${c.min ?? 0}" max="${c.max ?? 100}" step="${c.step || 1}"><span class="su-slide-knob"></span></div></div>`);
      panel.append(el);
      const input = $('input', el);
      sets[c.id] = value => { input.value = value; window.SutraSlide(el); };
      input.addEventListener('input', () => on(c.id, +input.value));
      v[c.id] = c.value ?? 0;
      sets[c.id](v[c.id]);
    } else {
      el = slot(`<div class="field" data-text data-max-rows="8"><label class="field-label" for="${c.id}">${c.label}</label><div class="field-box">${c.kind === 'area' ? `<textarea class="field-input" id="${c.id}" rows="${c.rows || 4}" autocomplete="off" spellcheck="false"></textarea>` : `<input class="field-input" id="${c.id}" type="text" maxlength="${c.max || 48}" autocomplete="off" spellcheck="false">`}</div></div>`);
      panel.append(el);
      window.SutraText(el);
      const input = $('input,textarea', el);
      texts.push([c.id, input, typeof c.hint === 'function' ? c.hint : () => c.hint]);
      input.addEventListener('input', () => ready && render());
    }
    if (c.when) when.push([el, c.when]);
  });
  // An empty box means its example text is used.
  const read = () => texts.forEach(([id, input, hint]) => { input.placeholder = hint(v); v[id] = input.value.trim() || input.placeholder; });

  const morph = (from, to) => window.SutraKit.morph(from, to, own);
  function render(first) {
    read();
    when.forEach(([el, test]) => { const yes = !!test(v); el.inert = !yes; el.style.transition = 'opacity .25s'; el.style.opacity = yes ? 1 : .4; });
    const next = document.createElement('div');
    next.innerHTML = html(v, 'preview');
    const a = [...live.childNodes], b = [...next.childNodes];
    let changed = a.length !== b.length;
    b.forEach((n, i) => { if (a[i]) changed = morph(a[i], n) || changed; else live.append(n); });
    a.slice(b.length).forEach(n => n.remove());
    start?.(live, v);
    if (changed && !first && !calm.matches) live.animate([{ opacity: .35 }, { opacity: 1 }], { duration: 250, easing: 'ease-out' });
    // Hover and focus happen by themselves, so the code to copy leaves them out.
    const clean = { ...v, state: keep.includes(v.state) ? v.state : 'default' };
    code.textContent = (write || html)(clean, 'example').trim();
  }
  const set = patch => { for (const k in patch) { v[k] = patch[k]; sets[k]?.(patch[k]); } render(); };
  for (const type in events) live.addEventListener(type, e => events[type](e, set, v));
  $('#code').addEventListener('click', async () => say(await copy(code.textContent) ? 'Copied the code' : 'Copy was blocked. Select the text and copy it instead.'));
  ready = true;
  render(true);

  const plain = { ...v }, first = structuredClone(v);
  let touched = false;
  ['pointerdown', 'keydown'].forEach(t => live.addEventListener(t, () => { touched = true; }, true));
  window.Sutra.reset = () => {
    texts.forEach(([, input]) => { if (input.value) { input.value = ''; input.dispatchEvent(new Event('input', { bubbles: true })); } });
    for (const k in v) if (!(k in first)) delete v[k];
    if (touched) live.replaceChildren(); // What was pressed in the preview starts over too.
    touched = false;
    set(structuredClone(first));
  };
  for (const id in examples) {
    const box = $(`#${id}`);
    box.innerHTML = examples[id].map(([n, patch], i) => `<div><span>${n}</span>${typeof patch === 'string' ? patch : html({ ...plain, ...patch }, `${id}-${i}`)}</div>`).join('');
    start?.(box, plain);
  }
  const art = $('.hero-btn');
  if (hero) { art.innerHTML = typeof hero === 'string' ? hero : html({ ...plain, ...hero }, 'hero'); art.inert = true; start?.(art, plain); }
  return { set, render, v };
};
window.SutraKit = {
  escape: s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]),
  icon: (id, cls = 'su-icon') => `<svg${cls ? ` class="${cls}"` : ""} aria-hidden="true"><use href="#icon-${id}"/></svg>`,
  lines: s => [...new Set(s.split('\n').map(x => x.trim()).filter(Boolean))],
  state: s => ['hover', 'focused'].includes(s) ? ` data-state="${s}"` : '',
  // Changes only what differs, so colours, sizes and marks move instead of jumping.
  morph(from, to, own) {
    if (from.nodeType !== to.nodeType || from.nodeName !== to.nodeName) { from.replaceWith(to); return true; }
    if (from.nodeType === 3) { if (from.data !== to.data) from.data = to.data; return false; }
    [...from.attributes].forEach(a => { if (!to.hasAttribute(a.name) && a.name !== 'style') from.removeAttribute(a.name); });
    [...to.attributes].forEach(a => { if (a.name === 'style') { [...to.style].forEach(p => from.style.setProperty(p, to.style.getPropertyValue(p))); } else if (from.getAttribute(a.name) !== a.value) from.setAttribute(a.name, a.value); });
    if (from.nodeName === 'INPUT') { from.checked = to.hasAttribute('checked'); if (to.hasAttribute('value')) from.value = to.getAttribute('value'); }
    if (own && from.matches(own)) return false;
    let changed = false;
    const a = [...from.childNodes], b = [...to.childNodes];
    b.forEach((n, i) => { if (a[i]) changed = this.morph(a[i], n, own) || changed; else { from.append(n); changed = true; } });
    a.slice(b.length).forEach(n => { n.remove(); changed = true; });
    return changed;
  },
};
