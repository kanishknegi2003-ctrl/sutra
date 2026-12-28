/* Coupon card behaviour. A button with data-apply uses the coupon, and pressing it again takes it off.
   Event: "coupon:change" with { code, applied }. preventDefault() stops it, for when your server says no. */
document.addEventListener('click', e => {
  const b = e.target.closest?.('.su-coupon [data-apply]'), el = b?.closest('.su-coupon');
  if (!el) return;
  const applied = el.dataset.state !== 'applied';
  if (!el.dispatchEvent(new CustomEvent('coupon:change', { bubbles: true, cancelable: true, detail: { code: el.dataset.code, applied } }))) return;
  if (applied) el.dataset.state = 'applied'; else delete el.dataset.state;
  (b.querySelector('.lab') || b).textContent = applied ? 'Remove' : 'Apply';
});
