/* Text field behaviour. It changes no styles: it grows a many-line field with its text, keeps the count, and sets aria-invalid.
   Runs on every .field[data-text]. A textarea makes it many lines: rows is the smallest height, data-max-rows the largest (6 if left out).
   A .field-eye button hides and shows the text. Start hidden with type="password", or data-hidden on the field for a textarea.
   Events: "text:change" with { value, invalid }.
   A required field is only marked wrong if the person typed something, then left it empty. Before sending a form, call element.field.check(). */
(() => {
  const LINE = 21, PAD = 16;
  // Sutra's radius rule: the shorter side decides. A many-line field keeps the corner of its smallest height while it grows.
  const radius = side => side <= 24 ? 4 : side <= 40 ? 8 : side <= 64 ? 12 : side <= 80 ? 16 : 24;
  function text(root) {
    const box = root.querySelector('.field-box'), help = root.querySelector('.field-help'), error = root.querySelector('.field-error'), count = root.querySelector('.field-count'), eye = root.querySelector('.field-eye');
    const still = matchMedia('(prefers-reduced-motion: reduce)');
    let input, touched = false, width = 0;
    const bad = () => input.getAttribute('aria-invalid') === 'true';
    const tell = () => root.dispatchEvent(new CustomEvent('text:change', { bubbles: true, detail: { value: input.value, invalid: bad() } }));
    const mark = on => {
      input.setAttribute('aria-invalid', on);
      const by = on ? error : help;
      if (by) input.setAttribute('aria-describedby', by.id);
    };
    function fit() {
      const many = input.tagName === 'TEXTAREA';
      root.toggleAttribute('data-many', many);
      if (many) {
        const max = +(root.dataset.maxRows || 6) * LINE + PAD;
        input.style.height = '0';
        const need = input.scrollHeight;
        input.style.height = '';
        input.style.overflowY = need > max ? 'auto' : 'hidden';
        const tall = Math.min(max, Math.max(input.rows * LINE + PAD, need));
        box.style.setProperty('--field-h', `${tall}px`);
        box.style.setProperty('--field-r', `${radius(Math.min(input.rows * LINE + PAD, root.clientWidth))}px`);
      } else box.style.removeProperty('--field-r');
      if (count) {
        count.textContent = `${input.value.length}/${input.maxLength}`;
        count.classList.toggle('full', input.value.length >= input.maxLength);
      }
    }
    // Hides or shows the text. The words fade through the change, and the cursor stays where it was.
    function hide(on, now) {
      const swap = () => {
        const at = [input.selectionStart, input.selectionEnd], here = document.activeElement === input;
        if (input.tagName === 'INPUT') input.type = root.hasAttribute('data-hidden') ? 'password' : 'text';
        else input.spellcheck = !root.hasAttribute('data-hidden');
        if (here) input.setSelectionRange(...at);
      };
      root.toggleAttribute('data-hidden', on);
      if (eye) eye.setAttribute('aria-label', on ? 'Show text' : 'Hide text');
      if (now || still.matches || !input.value) return swap();
      input.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 90, easing: 'ease-out' }).onfinish = () => { swap(); input.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 180, easing: 'ease-out' }); };
    }
    const check = () => { mark(input.required && !input.value.trim()); return !bad(); };
    function start() {
      input = root.querySelector('.field-input');
      input.addEventListener('input', () => { touched = true; if (input.value.trim()) mark(false); fit(); tell(); });
      input.addEventListener('blur', () => { if (touched) check(); tell(); });
      if (eye) { eye.disabled = input.disabled; hide(input.type === 'password' || root.hasAttribute('data-hidden'), true); }
      mark(bad());
      fit();
      size.observe(input);
    }
    // A narrower field wraps into more lines.
    const size = new ResizeObserver(() => { if (width !== input.clientWidth) { width = input.clientWidth; fit(); } });
    start();
    eye?.addEventListener('pointerdown', e => e.preventDefault()); // The cursor stays in the field.
    eye?.addEventListener('click', () => hide(!root.hasAttribute('data-hidden')));
    document.fonts?.ready.then(fit);
    return root.field = { start, fit, check, mark, hide };
  }
  document.querySelectorAll('.field[data-text]').forEach(text);
  window.SutraText = text; // For fields added later.
})();
