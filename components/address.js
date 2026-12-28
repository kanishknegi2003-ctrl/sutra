/* Address picker behaviour. The browser handles choosing and the arrow keys.
   Event: "address:change" with { value }. When data-short, the button at the top shows the new address and the list closes, unless the arrow keys are still moving through it.
   A button with data-locate sends "address:locate" and waits. Then call SutraAddress.found(picker, 'Church Street') or SutraAddress.found(picker) when it didn't work. */
(() => {
  let keys = false;
  document.addEventListener('keydown', () => { keys = true; }, true);
  document.addEventListener('pointerdown', () => { keys = false; }, true);
  const say = (row, more) => { const s = row.querySelector('small'); if (s && more) s.textContent = more; };
  function show(box, name, more, pic) {
    const top = box.querySelector(':scope > [data-fold]');
    if (!top) return;
    top.querySelector('b').textContent = name;
    say(top, more);
    if (pic) top.querySelector('.su-pick-pic').innerHTML = pic;
    if (!keys && top.getAttribute('aria-expanded') === 'true') top.click();
  }
  document.addEventListener('change', e => {
    const box = e.target.closest?.('.su-address');
    if (!box || e.target.type !== 'radio') return;
    const row = e.target.closest('.su-item');
    box.querySelector('[data-locate]')?.setAttribute('aria-pressed', false);
    show(box, row.querySelector('b').textContent, row.querySelector('small')?.textContent, row.querySelector('.su-pick-pic').innerHTML);
    box.dispatchEvent(new CustomEvent('address:change', { bubbles: true, detail: { value: e.target.value } }));
  });
  document.addEventListener('click', e => {
    const b = e.target.closest?.('.su-address [data-locate]');
    if (!b || 'busy' in b.dataset) return;
    b.dataset.busy = '';
    b.dataset.was = b.querySelector('small').textContent;
    say(b, 'Looking for you…');
    b.dispatchEvent(new CustomEvent('address:locate', { bubbles: true }));
  });
  function found(box, place) {
    const b = box.querySelector('[data-locate]');
    if (!b || !('busy' in b.dataset)) return;
    delete b.dataset.busy;
    say(b, place || 'Couldn’t find you. Pick one instead.');
    if (!place) return;
    box.querySelectorAll('input[type=radio]').forEach(i => { i.checked = false; });
    b.setAttribute('aria-pressed', true);
    show(box, 'Where I am', place, b.querySelector('.su-pick-pic').innerHTML);
    box.dispatchEvent(new CustomEvent('address:change', { bubbles: true, detail: { value: place } }));
  }
  window.SutraAddress = { found };
})();
