/* Rating behaviour. Needs shared.js. When someone gives stars it writes the data-say of that star under them.
   Event: "rating:change" with { value }, from 1 to 5. */
(() => {
  document.addEventListener('change', e => {
    const box = e.target.closest?.('.su-rate');
    if (!box) return;
    const say = box.querySelector('.su-rate-say'), words = e.target.dataset.say;
    box.removeAttribute('data-wrong');
    if (say && words && say.textContent !== words) {
      say.textContent = words;
      if (!window.SutraParts.calm.matches) say.animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 280, easing: 'cubic-bezier(.3,.9,.3,1)' });
    }
    box.dispatchEvent(new CustomEvent('rating:change', { bubbles: true, detail: { value: +e.target.value } }));
  });
})();
