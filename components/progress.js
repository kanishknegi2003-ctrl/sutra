/* Progress behaviour. SutraProgress(element, 65) moves any kind that has a number to 65 out of 100, and updates what screen readers hear.
   SutraProgress(element, 40, 'error') also sets the state. At 100 the state becomes "done". */
window.SutraProgress = (el, value, state = value >= 100 ? 'done' : '') => {
  value = Math.min(100, Math.max(0, value));
  el.style.setProperty('--p', value / 100);
  if (state) el.dataset.state = state; else delete el.dataset.state;
  const bar = el.matches('[role=progressbar]') ? el : el.querySelector('[role=progressbar]');
  bar?.setAttribute('aria-valuenow', Math.round(value));
  const now = el.querySelector('.su-progress-now');
  if (now) now.textContent = `${Math.round(value)}%`;
  const row = [...el.querySelectorAll('.su-steps-row i')];
  row.forEach((i, k) => i.toggleAttribute('data-on', k < Math.round(value / 100 * row.length)));
  // The tracker: the last step is only on when everything is done.
  const list = el.matches('.su-track') ? [...el.children] : [], at = value >= 100 ? list.length - 1 : Math.floor(value / 100 * (list.length - 1));
  list.forEach((li, k) => { li.toggleAttribute('data-on', k <= at); if (k === at) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current'); });
};
