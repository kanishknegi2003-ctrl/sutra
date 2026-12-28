/* Quantity stepper behaviour. Needs shared.js. It works for steppers added later too.
   The buttons have data-by. data-min and data-max on the .su-stepper set the limits. It keeps a hidden input up to date.
   SutraStepper(element, 3) sets it from code. Event: "stepper:change" with { value }. */
(() => {
  const { roll } = window.SutraParts;
  function step(el, n = +el.dataset.value, tell) {
    const min = +(el.dataset.min ?? 0), max = +(el.dataset.max ?? 99), old = +(el.dataset.shown ?? n), off = el.hasAttribute('data-disabled');
    n = Math.min(max, Math.max(min, n));
    const add = el.querySelector('.su-stepper-add'), held = document.activeElement;
    el.dataset.value = n;
    el.dataset.shown = n;
    roll(el.querySelector('output'), n, n >= old ? 1 : -1);
    const input = el.querySelector('input');
    if (input) input.value = n;
    el.querySelectorAll('[data-by]').forEach(b => {
      const stop = off || (b === add ? false : +b.dataset.by < 0 ? n <= min : n >= max);
      if (stop) b.setAttribute('aria-disabled', 'true'); else b.removeAttribute('aria-disabled');
      if (add && b !== add) b.tabIndex = n ? 0 : -1;
    });
    // The focus follows when Add turns into the stepper, and back.
    if (add && held === add && n) el.querySelector('[data-by="1"]:not(.su-stepper-add)').focus({ preventScroll: true });
    if (add && !n && el.contains(held) && held !== add) add.focus({ preventScroll: true });
    if (tell && n !== old) el.dispatchEvent(new CustomEvent('stepper:change', { bubbles: true, detail: { value: n } }));
  }
  document.addEventListener('click', e => {
    const b = e.target.closest?.('.su-stepper [data-by]');
    if (b && b.getAttribute('aria-disabled') !== 'true') { const el = b.closest('.su-stepper'); step(el, +el.dataset.value + +b.dataset.by, true); }
  });
  const ready = root => root.querySelectorAll('.su-stepper').forEach(el => step(el));
  ready(document);
  window.SutraStepper = step;
  window.SutraSteppers = ready;
})();
