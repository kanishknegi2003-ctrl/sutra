/* Select behaviour. Runs on every .field[data-select]. With data-many-choices, people can choose more than one.
   Each option is an <li>: its words are shown, and data-value is what is sent (its words if left out). aria-disabled="true" switches one off.
   Event: "select:change" with { value }: one value, or a list when many can be chosen. A hidden input in the field is kept up to date for forms.
   Before sending a form, call element.field.check(). */
(() => {
  const radius = side => side <= 24 ? 4 : side <= 40 ? 8 : side <= 64 ? 12 : side <= 80 ? 16 : 24; // Sutra's radius rule.
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  function select(root) {
    const button = root.querySelector('.field-pick'), shown = root.querySelector('.field-value'), list = root.querySelector('.field-list');
    const help = root.querySelector('.field-help'), error = root.querySelector('.field-error'), store = root.querySelector('input[type=hidden]');
    const hint = shown.textContent;
    let items = [], at = -1, typed = '', timer, fade;
    const many = () => root.hasAttribute('data-many-choices'), isOpen = () => root.hasAttribute('data-open');
    const off = li => li.getAttribute('aria-disabled') === 'true', on = li => li.getAttribute('aria-selected') === 'true';
    const words = li => li.querySelector('span').textContent, value = li => li.dataset.value ?? words(li);
    const chosen = () => items.filter(on);

    // The words fade through a change.
    function say(text, now) {
      if (shown.dataset.next === text) return;
      shown.dataset.next = text;
      const put = () => { shown.textContent = shown.dataset.next; root.toggleAttribute('data-filled', chosen().length > 0); };
      if (now || calm.matches) return put();
      if (fade) return;
      fade = shown.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 90, easing: 'ease-out' });
      fade.onfinish = () => { fade = null; put(); shown.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 180, easing: 'ease-out' }); };
    }
    function show(now) {
      const c = chosen();
      say(c.length ? c.map(words).join(', ') : root.dataset.hint || hint, now);
      if (store) store.value = c.map(value).join(',');
    }
    const mark = bad => {
      button.setAttribute('aria-invalid', bad);
      const by = bad ? error : help;
      if (by) button.setAttribute('aria-describedby', by.id);
    };
    const check = () => { mark(root.hasAttribute('data-required') && !chosen().length); return button.getAttribute('aria-invalid') !== 'true'; };

    function point(i, scroll = true) {
      at = i;
      items.forEach((li, k) => li.classList.toggle('at', k === i));
      if (i < 0) return button.removeAttribute('aria-activedescendant');
      button.setAttribute('aria-activedescendant', items[i].id);
      if (!scroll) return;
      const li = items[i], pad = 6;
      if (li.offsetTop - pad < list.scrollTop) list.scrollTop = li.offsetTop - pad;
      else if (li.offsetTop + li.offsetHeight + pad > list.scrollTop + list.clientHeight) list.scrollTop = li.offsetTop + li.offsetHeight + pad - list.clientHeight;
    }
    const step = (from, by) => { for (let n = 0, i = from; n < items.length; n++) { i = (i + by + items.length) % items.length; if (!off(items[i])) return i; } return -1; };
    function open(yes) {
      if (yes === isOpen() || (yes && button.disabled)) return;
      if (yes) {
        // Opens upwards when there is more room there.
        const r = button.getBoundingClientRect(), below = innerHeight - r.bottom, need = list.offsetHeight + 12;
        root.toggleAttribute('data-up', below < need && r.top > below);
        list.style.setProperty('--list-r', `${radius(Math.min(list.offsetHeight, list.offsetWidth))}px`);
      }
      root.toggleAttribute('data-open', yes);
      button.setAttribute('aria-expanded', yes);
      const first = items.findIndex(on);
      point(yes ? (first >= 0 ? first : step(-1, 1)) : -1);
      root.dispatchEvent(new CustomEvent('select:open', { bubbles: true, detail: { open: yes } }));
    }
    function pick(i) {
      const li = items[i];
      if (!li || off(li)) return;
      if (many()) li.setAttribute('aria-selected', !on(li)); else items.forEach(x => x.setAttribute('aria-selected', x === li));
      check();
      show();
      if (!many()) open(false);
      const v = chosen().map(value);
      root.dispatchEvent(new CustomEvent('select:change', { bubbles: true, detail: { value: many() ? v : v[0] } }));
    }
    // Reads the options again, after they change.
    function start() {
      items = [...list.children];
      list.setAttribute('aria-multiselectable', many());
      items.forEach((li, i) => {
        li.id ||= `${list.id}-${i}`;
        li.setAttribute('role', 'option');
        li.setAttribute('aria-selected', on(li));
        if (!li.querySelector('.field-tick')) {
          const text = li.textContent.trim();
          li.innerHTML = '<i class="field-tick"><svg aria-hidden="true"><use href="#icon-check"/></svg></i><span></span>';
          li.lastChild.textContent = text;
        }
      });
      show(true);
    }
    const index = e => items.indexOf(e.target.closest('li'));
    button.addEventListener('click', () => open(!isOpen()));
    list.addEventListener('pointerdown', e => e.preventDefault()); // The field keeps the focus.
    list.addEventListener('pointermove', e => { const i = index(e); if (i >= 0 && i !== at && !off(items[i])) point(i, false); });
    list.addEventListener('click', e => pick(index(e)));
    button.addEventListener('blur', () => open(false));
    document.addEventListener('pointerdown', e => { if (isOpen() && !root.closest('[inert]') && !root.contains(e.target)) open(false); });
    button.addEventListener('keydown', e => {
      const by = { ArrowDown: 1, ArrowUp: -1 }[e.key];
      if (by) { e.preventDefault(); isOpen() ? point(step(at, by)) : open(true); }
      else if (e.key === 'Escape' && isOpen()) { e.preventDefault(); open(false); }
      else if ((e.key === 'Enter' || e.key === ' ') && isOpen()) { e.preventDefault(); pick(at); }
      else if ((e.key === 'Home' || e.key === 'End') && isOpen()) { e.preventDefault(); point(e.key === 'Home' ? step(-1, 1) : step(0, -1)); }
      else if (e.key.length === 1 && e.key !== ' ' && !e.metaKey && !e.ctrlKey && !e.altKey) {
        // Typing the first letters goes to that option.
        clearTimeout(timer);
        timer = setTimeout(() => { typed = ''; }, 600);
        typed += e.key.toLowerCase();
        const i = items.findIndex(li => !off(li) && words(li).toLowerCase().startsWith(typed));
        if (i >= 0) { open(true); point(i); }
      }
    });
    mark(button.getAttribute('aria-invalid') === 'true');
    start();
    return root.field = { start, open, check, mark, show, set(list) { items.forEach(li => li.setAttribute('aria-selected', list.includes(value(li)))); show(); } };
  }
  document.querySelectorAll('.field[data-select]').forEach(select);
  window.SutraSelect = select; // For fields added later.
})();
