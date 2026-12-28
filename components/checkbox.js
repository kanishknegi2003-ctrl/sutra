/* Checkbox behaviour. Runs on every .field[data-ticks], with one checkbox or a group.
   An input with data-all ticks and clears the others, and shows a short line when only some are ticked. It is never sent with a form.
   data-some on an input shows the short line from the start. data-required on the field: at least one must be ticked.
   Event: "ticks:change" with { value }, a list of what is ticked. Before sending a form, call element.field.check(). */
(() => {
  function ticks(root) {
    const all = root.querySelector('[data-all]'), help = root.querySelector('.field-help'), error = root.querySelector('.field-error');
    const inputs = () => [...root.querySelectorAll('.tick input:not([data-all])')];
    const value = () => inputs().filter(i => i.checked).map(i => i.value);
    function sync() {
      if (!all) return;
      const list = inputs(), on = list.filter(i => i.checked).length;
      all.checked = on > 0 && on === list.length;
      all.indeterminate = on > 0 && on < list.length;
    }
    const mark = bad => [...inputs(), ...(all ? [all] : [])].forEach(i => {
      i.setAttribute('aria-invalid', bad);
      const by = bad ? error : help;
      if (by?.id) i.setAttribute('aria-describedby', by.id);
    });
    const wrong = () => inputs().some(i => i.getAttribute('aria-invalid') === 'true');
    const check = () => { mark(root.hasAttribute('data-required') && !value().length); return !wrong(); };
    const set = v => { const list = [].concat(v || []); inputs().forEach(i => { i.indeterminate = false; i.checked = list.includes(i.value); }); sync(); };
    root.addEventListener('change', e => {
      if (e.target === all) {
        // Ones that are switched off keep their choice.
        const open = inputs().filter(i => !i.disabled), on = !open.every(i => i.checked);
        open.forEach(i => { i.checked = on; });
      }
      sync();
      check();
      root.dispatchEvent(new CustomEvent('ticks:change', { bubbles: true, detail: { value: value() } }));
    });
    root.querySelectorAll('[data-some]').forEach(i => { i.indeterminate = true; });
    if (root.hasAttribute('data-disabled')) root.querySelectorAll('.tick input').forEach(i => { i.disabled = true; });
    mark(wrong());
    sync();
    return root.field = { check, mark, set, sync, get value() { return value(); } };
  }
  document.querySelectorAll('.field[data-ticks]').forEach(ticks);
  window.SutraTicks = ticks; // For fields added later.
})();
