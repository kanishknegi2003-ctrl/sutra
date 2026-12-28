/* Ghost text behaviour. When someone stops typing it asks for the rest of the sentence with the event "ghost:ask" and { value }.
   Answer with SutraGhost.show(field, ' and extra raita'). Words that come too late are ignored when you pass { for: value }.
   "ghost:take" with { value, added } tells that it was used. Escape sends it away, and then Tab goes to the next field as always. */
(() => {
  const of = e => e.target.closest?.('.su-ghost'), clocks = new WeakMap(), rest = new WeakMap(), input = el => el.querySelector('.field-input');
  const hide = el => { clearTimeout(clocks.get(el)); rest.delete(el); delete el.dataset.ghost; };
  function show(el, words, { for: value } = {}) {
    const box = input(el);
    if (!words || (value !== undefined && value !== box.value) || box.scrollWidth > box.clientWidth) return;
    const typed = document.createElement('i');
    typed.textContent = box.value;
    el.querySelector('.su-ghost-rest').replaceChildren(typed, words);
    rest.set(el, words);
    el.dataset.ghost = '';
    el.querySelector('[role=status]').textContent = `Suggestion: ${words.trim()}. Press Tab to use it.`;
  }
  function take(el) {
    const added = rest.get(el), box = input(el);
    if (!added) return;
    hide(el);
    el.querySelector('.su-ghost-rest').replaceChildren();
    box.focus();
    box.setRangeText(added, box.value.length, box.value.length, 'end');
    box.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new CustomEvent('ghost:take', { bubbles: true, detail: { value: box.value, added } }));
  }
  document.addEventListener('input', e => {
    const el = of(e);
    if (!el) return;
    const box = input(el), was = rest.get(el), typed = el.querySelector('.su-ghost-rest i')?.textContent ?? '';
    // Typing what the ghost says keeps it.
    if (was && box.value.startsWith(typed) && was.startsWith(box.value.slice(typed.length)) && was.length > box.value.length - typed.length) return show(el, was.slice(box.value.length - typed.length));
    hide(el);
    if (box.value.trim()) clocks.set(el, setTimeout(() => el.dispatchEvent(new CustomEvent('ghost:ask', { bubbles: true, detail: { value: box.value } })), 300));
  });
  document.addEventListener('keydown', e => {
    const el = of(e);
    if (!el || !rest.has(el) || e.target !== input(el)) return;
    const end = e.target.selectionStart === e.target.value.length;
    if ((e.key === 'Tab' && !e.shiftKey) || (e.key === 'ArrowRight' && end)) { e.preventDefault(); take(el); }
    if (e.key === 'Escape') { e.stopPropagation(); hide(el); }
  });
  document.addEventListener('pointerdown', e => { if (e.target.closest?.('.su-ghost-key')) e.preventDefault(); }); // The cursor stays in the field.
  document.addEventListener('click', e => { if (e.target.closest?.('.su-ghost-key')) take(of(e)); });
  document.addEventListener('focusout', e => { const el = of(e); if (el) hide(el); });
  window.SutraGhost = { show, hide, take };
})();
