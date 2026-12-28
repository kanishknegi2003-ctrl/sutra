/* Radio behaviour. Runs on every .field[data-radios]. The browser already handles choosing and the arrow keys; this adds checking and the error.
   data-required on the field: one must be chosen. data-disabled switches everything off.
   Event: "radios:change" with { value }. Before sending a form, call element.field.check(). */
(() => {
  function radios(root) {
    const list = root.querySelector('.radios'), help = root.querySelector('.field-help'), error = root.querySelector('.field-error');
    const inputs = () => [...root.querySelectorAll('.radio input, .su-pick > input')], value = () => inputs().find(i => i.checked)?.value || '';
    const mark = bad => {
      list.setAttribute('aria-invalid', bad);
      const by = bad ? error : help;
      if (by?.id) list.setAttribute('aria-describedby', by.id);
    };
    const check = () => { mark(root.hasAttribute('data-required') && !value()); return list.getAttribute('aria-invalid') !== 'true'; };
    list.addEventListener('change', e => {
      if (e.target.type !== 'radio') return; // Such as the CVV in payment method.
      check();
      root.dispatchEvent(new CustomEvent('radios:change', { bubbles: true, detail: { value: value() } }));
    });
    if (root.hasAttribute('data-disabled')) inputs().forEach(i => { i.disabled = true; });
    mark(list.getAttribute('aria-invalid') === 'true');
    return root.field = { check, mark, set: v => inputs().forEach(i => { i.checked = i.value === v; }), get value() { return value(); } };
  }
  document.querySelectorAll('.field[data-radios]').forEach(radios);
  window.SutraRadios = radios; // For fields added later.
})();
