/* Phone field behaviour. It changes no styles: it keeps the value to digits and sets aria-invalid.
   Runs on every .field[data-phone]. The field sends "phone:change" with { value, complete, invalid }.
   An unfinished number is only marked wrong after the person leaves the field, and is cleared once it is complete. */
(() => {
  function phone(root) {
    const input = root.querySelector('input'), help = root.querySelector('.field-help'), error = root.querySelector('.field-error');
    const code = root.dataset.phone.replace(/\D/g, ''), size = +(root.dataset.digits || 10);
    // Pasted or autofilled numbers often carry the country code or a leading 0.
    const tidy = s => {
      let d = s.replace(/\D/g, '');
      if (d.length > size && d.startsWith(code)) d = d.slice(code.length);
      if (d.length > size) d = d.replace(/^0+/, '');
      return d.slice(0, size);
    };
    const mark = bad => {
      input.setAttribute('aria-invalid', bad);
      input.setAttribute('aria-describedby', (bad ? error : help).id);
    };
    const tell = () => root.dispatchEvent(new CustomEvent('phone:change', { bubbles: true, detail: { value: input.value, complete: input.value.length === size, invalid: input.getAttribute('aria-invalid') === 'true' } }));
    input.addEventListener('input', () => {
      const clean = tidy(input.value);
      if (clean !== input.value) {
        const at = input.value.slice(0, input.selectionStart).replace(/\D/g, '').length;
        input.value = clean;
        input.setSelectionRange(at, at);
      }
      if (clean.length === size || !clean) mark(false);
      tell();
    });
    input.addEventListener('blur', () => { mark(input.value.length > 0 && input.value.length < size); tell(); });
    root.querySelector('.field-box').addEventListener('pointerdown', e => { if (e.target !== input && !input.disabled) { e.preventDefault(); input.focus(); } });
    mark(input.getAttribute('aria-invalid') === 'true');
  }
  document.querySelectorAll('.field[data-phone]').forEach(phone);
  window.SutraPhone = phone; // For fields added later.
})();
