/* Breadcrumbs behaviour: the button with three dots shows the steps that were hidden, and the focus moves to the first of them. */
document.addEventListener('click', e => {
  const more = e.target.closest?.('.su-crumbs [data-more]');
  if (!more) return;
  const list = [...more.closest('ol').querySelectorAll('li[hidden]')];
  list.forEach(li => { li.hidden = false; li.dataset.in = ''; });
  more.closest('li').remove();
  list[0]?.querySelector('a')?.focus({ preventScroll: true });
});
