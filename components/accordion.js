/* Accordion behaviour. Needs shared.js, which does the folding. With data-one on the .su-acc, opening one question closes the others.
   Arrow up and down, Home and End move between the questions. */
(() => {
  const tops = acc => [...acc.querySelectorAll('.su-acc-top')];
  document.addEventListener('fold:change', e => {
    const acc = e.target.closest?.('.su-acc[data-one]');
    if (acc && e.detail.open) tops(acc).forEach(b => { if (b !== e.target) b.setAttribute('aria-expanded', 'false'); });
  });
  document.addEventListener('keydown', e => {
    const b = e.target.closest?.('.su-acc-top');
    if (!b || !['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) return;
    const all = tops(b.closest('.su-acc')), i = all.indexOf(b), n = all.length;
    e.preventDefault();
    all[{ ArrowDown: (i + 1) % n, ArrowUp: (i + n - 1) % n, Home: 0, End: n - 1 }[e.key]].focus();
  });
})();
