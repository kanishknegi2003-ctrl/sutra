/* Counter behaviour. Needs shared.js. It works for counters added later too.
   SutraCount(element, 12) rolls to a new number. data-most="99" shows 99+ above it. At 0 it shrinks away. */
(() => {
  const { roll } = window.SutraParts;
  function count(el, n = +el.dataset.value) {
    const old = +(el.dataset.shown ?? n), most = +el.dataset.most || Infinity;
    el.dataset.value = n;
    el.dataset.shown = n;
    if (n || !old) roll(el, n > most ? `${most}+` : n, n >= old ? 1 : -1);
  }
  const ready = root => root.querySelectorAll('.su-count[data-value]').forEach(el => count(el));
  ready(document);
  window.SutraCount = count;
  window.SutraCounters = ready;
})();
