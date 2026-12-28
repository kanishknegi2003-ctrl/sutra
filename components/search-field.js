/* Search field behaviour. Runs on every .field[data-search].
   The suggestions in .field-rolls take turns: the next one rises from below as the last one leaves upwards.
   data-every on the field is the wait between them in seconds (3 if left out, 0 to stand still).
   They stop when the field is in use, disabled or off screen, and for people who turn off motion.
   Pressing Enter in an empty field searches for the suggestion in view: its data-search, or its words.
   Event: "search:go" with { query }. */
(() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  function search(root) {
    const input = root.querySelector('.field-input'), list = root.querySelector('.field-rolls'), clear = root.querySelector('.field-clear');
    let items = [], at = 0, timer, seen = true;
    const roll = () => {
      if (items.length < 2) return;
      items.forEach(li => li.classList.remove('gone'));
      items[at].classList.replace('now', 'gone');
      at = (at + 1) % items.length;
      void list.offsetWidth; // The next one starts from below, even if it left upwards last time.
      items[at].classList.add('now');
    };
    const run = () => {
      clearInterval(timer);
      const every = +(root.dataset.every ?? 3);
      if (every && seen && !calm.matches && !document.hidden && !input.value && !input.disabled && document.activeElement !== input) timer = setInterval(roll, every * 1000);
    };
    const show = () => {
      root.toggleAttribute('data-filled', !!input.value);
      clear.tabIndex = input.value ? 0 : -1;
      run();
    };
    const start = () => { items = [...list.children]; at = 0; items.forEach((li, i) => li.className = i ? '' : 'now'); show(); };
    const go = () => {
      const pick = items[at];
      if (!input.value.trim() && pick) { input.value = pick.dataset.search || pick.textContent; show(); }
      if (input.value.trim()) root.dispatchEvent(new CustomEvent('search:go', { bubbles: true, detail: { query: input.value.trim() } }));
    };
    input.placeholder = ''; // The suggestions take its place.
    input.addEventListener('input', show);
    input.addEventListener('focus', run);
    input.addEventListener('blur', run);
    input.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); go(); } });
    clear.addEventListener('pointerdown', e => e.preventDefault());
    clear.addEventListener('click', () => { input.value = ''; input.dispatchEvent(new Event('input', { bubbles: true })); input.focus(); });
    root.querySelector('.field-box').addEventListener('pointerdown', e => { if (e.target !== input && !clear.contains(e.target) && !input.disabled) { e.preventDefault(); input.focus(); } });
    document.addEventListener('visibilitychange', run);
    calm.addEventListener('change', run);
    new IntersectionObserver(([e]) => { seen = e.isIntersecting; run(); }).observe(root);
    start();
    return root.field = { start, show, go };
  }
  document.querySelectorAll('.field[data-search]').forEach(search);
  window.SutraSearch = search; // For fields added later.
})();
