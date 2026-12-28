/* Confirmation behaviour. Event: "confirm:answer" with { allow, always }. preventDefault() stops it, for example when a fingerprint comes first.
   "confirm:undo" when someone changes their mind. */
document.addEventListener('click', e => {
  const b = e.target.closest?.('.su-confirm :is([data-allow],[data-refuse],[data-undo])'), el = b?.closest('.su-confirm');
  if (!el) return;
  const undo = b.matches('[data-undo]'), allow = b.matches('[data-allow]');
  const ok = el.dispatchEvent(new CustomEvent(undo ? 'confirm:undo' : 'confirm:answer', { bubbles: true, cancelable: true, detail: undo ? {} : { allow, always: !!el.querySelector('.tick input')?.checked } }));
  if (!ok) return;
  el.dataset.state = undo ? 'asking' : allow ? 'allowed' : 'refused';
  el.querySelectorAll('.su-ai-swap>[data-for]').forEach(s => s.toggleAttribute('data-off', s.dataset.for !== el.dataset.state));
  // The button that was pressed goes away, so the keyboard moves on.
  if (b.matches(':focus-visible')) requestAnimationFrame(() => el.querySelector(undo ? '[data-allow]' : '[data-undo]')?.focus());
});
