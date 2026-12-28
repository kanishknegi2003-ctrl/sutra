/* OTP behaviour. Runs on every .otp. The number of boxes is the input's maxlength.
   Events: "otp:change" and "otp:complete" with { value }, "otp:edit", "otp:resend".
   When the server says a code is wrong, call element.otp.fail(): the boxes turn red and shake, and the next digit starts over.
   data-resend on .otp is the wait in seconds before a new code can be asked for. */
(() => {
  function otp(root) {
    const input = root.querySelector('.otp-input'), row = root.querySelector('.otp-boxes'), again = root.querySelector('.otp-resend'), error = root.querySelector('.otp-error b');
    let boxes = [], size = 0, last = '', end = 0, timer, wrong = false;
    const send = (name, detail) => root.dispatchEvent(new CustomEvent(`otp:${name}`, { bubbles: true, detail }));

    function build() {
      size = input.maxLength;
      boxes.forEach(b => b.remove());
      boxes = Array.from({ length: size }, () => {
        const b = document.createElement('span');
        b.className = 'otp-box'; b.ariaHidden = 'true'; b.append(document.createElement('b'));
        row.append(b);
        return b;
      });
      row.style.setProperty('--otp-n', size);
      draw();
    }
    function draw() {
      const v = input.value, here = document.activeElement === input || root.dataset.state === 'focused';
      const at = Math.min(document.activeElement === input ? input.selectionStart : v.length, size - 1);
      boxes.forEach((b, i) => {
        if (v[i]) b.firstChild.textContent = v[i]; // A removed digit stays while it fades out.
        b.classList.toggle('full', !!v[i]);
        b.classList.toggle('now', here && i === at && !wrong);
      });
    }
    function clear() {
      if (!wrong) return;
      wrong = false;
      root.classList.remove('wrong');
      input.removeAttribute('aria-invalid');
    }
    function fail(message) {
      wrong = true;
      root.classList.add('wrong');
      input.setAttribute('aria-invalid', 'true');
      if (error) { const text = message || error.textContent; error.textContent = ''; error.textContent = text; } // Written again so screen readers say it every time.
      row.classList.remove('shake');
      void row.offsetWidth; // Lets the shake play again from the start.
      row.classList.add('shake');
      draw();
    }
    row.addEventListener('animationend', e => { if (e.target === row) row.classList.remove('shake'); });
    // After a wrong code, typing a digit starts a new one.
    input.addEventListener('beforeinput', e => { if (wrong && /^\d$/.test(e.data || '')) input.value = ''; });
    // Going to a box that has a digit selects it, so typing replaces it.
    const go = i => { i = Math.max(0, Math.min(i, input.value.length)); input.setSelectionRange(i, Math.min(i + 1, input.value.length)); draw(); };

    input.addEventListener('input', () => {
      clear();
      const at = input.value.slice(0, input.selectionStart).replace(/\D/g, '').length, v = input.value.replace(/\D/g, '').slice(0, size);
      input.value = v;
      go(at);
      if (v !== last) { last = v; send('change', { value: v }); if (v.length === size) send('complete', { value: v }); }
    });
    // The browser cuts a paste at maxlength before spaces and dashes are removed, so handle it here.
    input.addEventListener('paste', e => {
      const v = e.clipboardData.getData('text').replace(/\D/g, '');
      e.preventDefault();
      if (!v) return;
      input.value = v.length >= size ? v.slice(0, size) : (input.value.slice(0, input.selectionStart) + v + input.value.slice(input.selectionEnd)).slice(0, size);
      input.setSelectionRange(input.value.length, input.value.length);
      input.dispatchEvent(new Event('input', { bubbles: true }));
    });
    input.addEventListener('keydown', e => {
      const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
      if (step && !e.shiftKey && !e.metaKey && !e.ctrlKey && !e.altKey) { e.preventDefault(); clear(); go(Math.min(input.selectionStart, size - 1) + step); }
    });
    input.addEventListener('pointerdown', e => {
      e.preventDefault();
      const r = row.getBoundingClientRect();
      input.focus({ preventScroll: true });
      clear();
      go(Math.floor((e.clientX - r.left) / r.width * size));
    });
    input.addEventListener('focus', draw);
    input.addEventListener('blur', draw);
    document.addEventListener('selectionchange', () => { if (document.activeElement === input) draw(); });
    root.querySelector('.otp-edit')?.addEventListener('click', () => send('edit'));

    function wait() {
      if (!again) return;
      end = Date.now() + (+root.dataset.resend || 30) * 1000;
      clearInterval(timer);
      const tick = () => {
        const s = Math.max(0, Math.ceil((end - Date.now()) / 1000));
        again.disabled = s > 0;
        again.textContent = s ? `Resend in ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}` : 'Resend code';
        if (!s) clearInterval(timer);
      };
      timer = setInterval(tick, 250);
      tick();
    }
    again?.addEventListener('click', () => { clear(); input.value = last = ''; send('resend'); wait(); input.focus(); });

    build();
    wait();
    last = input.value;
    return { build, draw, fail, set(v) { clear(); input.value = last = v; draw(); } };
  }
  window.SutraOtp = otp;
  document.querySelectorAll('.otp').forEach(el => { el.otp = otp(el); });
})();
