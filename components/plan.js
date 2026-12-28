/* Plan behaviour. Event: "plan:start" with { steps }, the values that are still ticked, and "plan:change" when someone wants to talk about it first. It can't start with nothing to do. */
document.addEventListener('click', e => {
  const b = e.target.closest?.('.su-plan :is([data-start],[data-change])'), el = b?.closest('.su-plan');
  if (!el) return;
  const steps = [...el.querySelectorAll('.su-plan-steps :checked')].map(i => i.value);
  if (b.matches('[data-change]')) return el.dispatchEvent(new CustomEvent('plan:change', { bubbles: true }));
  if (!steps.length) return el.querySelector('.su-plan-steps input')?.focus();
  if (el.dispatchEvent(new CustomEvent('plan:start', { bubbles: true, cancelable: true, detail: { steps } }))) el.dataset.state = 'started';
});
