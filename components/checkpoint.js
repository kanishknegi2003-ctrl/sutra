/* Checkpoint behaviour. The button goes back, and pressing it again undoes that. What comes after it in the same parent gets data-undone and can't be pressed.
   Event: "checkpoint:restore" with { id, back }. */
document.addEventListener('click', e => {
  const el = e.target.closest?.('.su-checkpoint button')?.closest('.su-checkpoint');
  if (!el) return;
  const back = el.dataset.state !== 'restored';
  if (!el.dispatchEvent(new CustomEvent('checkpoint:restore', { bubbles: true, cancelable: true, detail: { id: el.dataset.id, back } }))) return;
  if (back) el.dataset.state = 'restored'; else delete el.dataset.state;
  el.querySelectorAll('[data-for]').forEach(s => s.toggleAttribute('data-off', (s.dataset.for === 'restored') !== back));
  for (let n = el.nextElementSibling; n; n = n.nextElementSibling) { n.toggleAttribute('data-undone', back); n.inert = back; }
});
