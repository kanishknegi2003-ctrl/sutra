/* Slider behaviour. It works for any .field[data-slide], also ones added later. Run SutraSlide(field) after changing a value from code.
   data-before and data-after add words around the number, such as ₹ or km. data-words="Mild,Medium,Spicy" shows a word for each step instead.
   Event: "slide:change" with { value }: a number, or [from, to] with two inputs. */
(() => {
  const inputs = root => [...root.querySelectorAll('.su-slide input')];
  function show(root) {
    const list = inputs(root), box = root.querySelector('.su-slide'), out = root.querySelector('output');
    if (!list.length) return;
    const { before = '', after = '', words } = root.dataset, names = words?.split(',');
    const say = i => names ? names[Math.round((i.value - i.min) / (i.step || 1))].trim() : `${before}${Number(i.value).toLocaleString('en-IN')}${after}`;
    const part = i => (i.value - i.min) / (i.max - i.min);
    const last = list.at(-1);
    box.style.setProperty('--a', list.length > 1 ? part(list[0]) : 0);
    box.style.setProperty('--b', part(last));
    list.forEach(i => i.setAttribute('aria-valuetext', say(i)));
    if (out) out.textContent = list.length > 1 ? `${say(list[0])} to ${say(last)}` : say(last);
  }
  const tell = root => { const v = inputs(root).map(i => +i.value); root.dispatchEvent(new CustomEvent('slide:change', { bubbles: true, detail: { value: v.length > 1 ? v : v[0] } })); };
  function moved(input) {
    const root = input.closest('.field[data-slide]');
    if (!root) return;
    const [a, b] = inputs(root);
    // The two ends of a range never cross.
    if (b) { if (input === a && +a.value > +b.value) a.value = b.value; if (input === b && +b.value < +a.value) b.value = a.value; }
    inputs(root).forEach(i => i.removeAttribute('aria-invalid'));
    show(root);
    tell(root);
    if (held) held.dataset.held = ''; // The page may have redrawn the slider.
  }
  document.addEventListener('input', e => { if (e.target.matches?.('.su-slide input')) moved(e.target); });
  let held; // The knob being pressed.
  ['pointerup', 'pointercancel'].forEach(t => document.addEventListener(t, () => { held?.removeAttribute('data-held'); held = null; }));
  // A range: pressing anywhere moves the nearer end, which then follows the pointer.
  document.addEventListener('pointerdown', e => {
    const box = e.target.closest?.('.su-slide');
    if (!box || box.closest('[inert]')) return;
    const list = [...box.querySelectorAll('input')], knobs = box.querySelectorAll('.su-slide-knob');
    if (list[0].disabled || e.button) return;
    const at = x => { const r = box.getBoundingClientRect(), k = knobs[0].offsetWidth; return Math.min(1, Math.max(0, (x - r.left - k / 2) / (r.width - k))); };
    let i = 0;
    if (list.length > 1) {
      const p = at(e.clientX), d = list.map(n => Math.abs((n.value - n.min) / (n.max - n.min) - p));
      i = d[0] === d[1] ? (p > (list[0].value - list[0].min) / (list[0].max - list[0].min) ? 1 : 0) : d[0] < d[1] ? 0 : 1;
      const put = x => { const n = list[i], before = n.value; n.value = +n.min + at(x) * (n.max - n.min); if (n.value !== before) moved(n); };
      e.preventDefault();
      list[i].focus({ preventScroll: true });
      put(e.clientX);
      const go = m => put(m.clientX);
      document.addEventListener('pointermove', go);
      ['pointerup', 'pointercancel'].forEach(t => document.addEventListener(t, () => document.removeEventListener('pointermove', go), { once: true }));
    }
    held?.removeAttribute('data-held');
    held = knobs[i];
    held.dataset.held = '';
  });
  document.querySelectorAll('.field[data-slide]').forEach(show);
  window.SutraSlide = show;
})();
