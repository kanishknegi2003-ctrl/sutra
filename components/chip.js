/* Chip behaviour. Choosing works without this file. It removes a chip with data-remove when it is pressed, and moves the focus to the next one.
   Event: "chip:remove" with { value }. Call preventDefault() to keep the chip. Needs shared.js. */
document.addEventListener('click', e => {
  const chip = e.target.closest?.('.su-chip[data-remove]');
  if (!chip || !chip.dispatchEvent(new CustomEvent('chip:remove', { bubbles: true, cancelable: true, detail: { value: chip.dataset.remove } }))) return;
  const next = chip.nextElementSibling || chip.previousElementSibling;
  if (document.activeElement === chip) next?.focus();
  window.SutraParts.leave(chip, 'width');
});
