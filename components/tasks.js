/* Tasks behaviour. Change data-state on a row, and data-now for how far the running one is, from 0 to 100. This file does the rest: the ring and the count at the top, and the badge with the percentage, which glides to the row that is running.
   Tasks on the page start by themselves. Call SutraTasks(element) for one you add later. */
(() => {
  const all = new WeakMap();
  function start(el) {
    const $ = s => el.querySelector(s), list = $('ul'), now = $('.su-tasks-now'), ring = $('.su-tasks-ring'), count = $('.su-tasks-top small [data-roll]');
    if (!list) return () => {};
    let at;
    function place() {
      const row = [...list.children].find(r => r.dataset.state === 'running' && r.dataset.now);
      if (!now) return;
      if (row) {
        now.style.setProperty('--y', `${row.offsetTop}px`);
        const n = now.querySelector('[data-roll]');
        n.dataset.roll = row.dataset.now;
        n.style.setProperty('--n', row.dataset.now.length);
        // It only glides from one row to the next. When it comes back into view it is already in its place.
        if (!at) { now.style.transition = 'none'; now.offsetWidth; now.style.transition = ''; }
      }
      at = row;
    }
    function show() {
      const rows = [...list.children], done = rows.filter(r => ['done', 'skipped'].includes(r.dataset.state)).length, part = rows.find(r => r.dataset.state === 'running')?.dataset.now || 0;
      ring?.style.setProperty('--p', rows.length ? (done + part / 100) / rows.length : 0);
      if (count) count.dataset.roll = done;
      place();
      window.SutraParts.rolls(el);
    }
    new MutationObserver(show).observe(list, { subtree: true, childList: true, attributes: true, attributeFilter: ['data-state', 'data-now'] });
    new ResizeObserver(place).observe(list);
    show();
    return show;
  }
  window.SutraTasks = el => { if (all.has(el)) all.get(el)(); else all.set(el, start(el)); };
  document.querySelectorAll('.su-tasks').forEach(window.SutraTasks);
})();
