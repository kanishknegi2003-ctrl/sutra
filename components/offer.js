/* Coupon behaviour: pressing a .su-ticket copies its data-code, says Copied for three seconds and sends "ticket:copy" with { code, copied }. */
document.addEventListener('click', async e => {
  const el = e.target.closest?.('.su-ticket[data-code]');
  if (!el) return;
  let copied = true;
  try { await navigator.clipboard.writeText(el.dataset.code); } catch { copied = false; }
  el.dispatchEvent(new CustomEvent('ticket:copy', { bubbles: true, detail: { code: el.dataset.code, copied } }));
  if (!copied) return;
  el.dataset.copied = '';
  const live = el.querySelector('[role=status]');
  if (live) live.textContent = `Copied ${el.dataset.code}`;
  clearTimeout(el.back);
  el.back = setTimeout(() => { delete el.dataset.copied; if (live) live.textContent = ''; }, 3000);
});
