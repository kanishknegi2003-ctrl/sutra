/* Side navigation behaviour: a button with data-narrower makes the .su-side around it narrow and wide again. Event: "side:change" with { narrow }. Folding parts use shared.js. */
document.addEventListener('click', e => {
  const b = e.target.closest?.('[data-narrower]');
  if (!b) return;
  const side = b.closest('.su-side'), narrow = side.toggleAttribute('data-narrow');
  b.setAttribute('aria-expanded', !narrow);
  side.dispatchEvent(new CustomEvent('side:change', { bubbles: true, detail: { narrow } }));
});
