/* Tabs behaviour. Needs shared.js. It works for every .su-tabset, also ones added later: run SutraTabs(element) for those, and SutraTabs(element, 1) to open the second tab.
   Arrow keys, Home and End move between the tabs. The panels follow aria-controls.
   Event: "tabs:change" with { index, id }, the id of the panel that is now open. */
(() => {
  const { calm } = window.SutraParts, seen = new WeakSet();
  const all = root => [...root.querySelectorAll('.su-tabset-tab')].filter(t => t.closest('.su-tabset') === root);
  const panel = tab => document.getElementById(tab.getAttribute('aria-controls'));
  // Where the line is, and which ends of the list fade because there is more.
  function line(root) {
    const list = root.querySelector('.su-tabset-list'), on = list?.querySelector('[aria-selected=true]');
    if (!list?.offsetWidth) return;
    if (on) { list.style.setProperty('--x', `${on.offsetLeft}px`); list.style.setProperty('--w', `${on.offsetWidth}px`); }
    edges(list);
    if (!root.hasAttribute('data-ready')) { list.getBoundingClientRect(); requestAnimationFrame(() => root.toggleAttribute('data-ready', true)); }
  }
  function edges(list) {
    const rest = list.scrollWidth - list.clientWidth - list.scrollLeft;
    list.style.setProperty('--from', `${Math.min(24, list.scrollLeft)}px`);
    list.style.setProperty('--to', `${Math.max(0, Math.min(24, rest))}px`);
  }
  const reach = tab => { const list = tab.parentElement, to = tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2; if (list.scrollWidth > list.clientWidth) list.scrollTo({ left: to, behavior: calm.matches ? 'auto' : 'smooth' }); };
  const sizes = new ResizeObserver(list => list.forEach(({ target }) => target.isConnected && line(target)));

  function start(root) {
    if (!seen.has(root)) {
      seen.add(root);
      sizes.observe(root);
      const list = root.querySelector('.su-tabset-list');
      list.addEventListener('scroll', () => edges(list), { passive: true });
      document.fonts?.ready.then(() => line(root));
    }
    all(root).forEach(t => { t.tabIndex = t.getAttribute('aria-selected') === 'true' ? 0 : -1; });
    line(root);
  }
  function open(root, i) {
    const tabs = all(root), next = tabs[i], was = tabs.findIndex(t => t.getAttribute('aria-selected') === 'true');
    if (!next || next.disabled || i === was) return;
    tabs.forEach((t, n) => { t.setAttribute('aria-selected', n === i); t.tabIndex = n === i ? 0 : -1; });
    line(root);
    reach(next);
    const old = tabs[was] && panel(tabs[was]), now = panel(next), box = now?.parentElement;
    if (now) {
      const from = box.offsetHeight;
      if (old) old.hidden = true;
      now.hidden = false;
      if (!calm.matches && !root.closest('[inert]')) {
        const o = { duration: 300, easing: 'cubic-bezier(.3,.9,.3,1)' }, way = i > was ? 1 : -1;
        box.toggleAttribute('data-moving', true);
        now.animate([{ opacity: 0, transform: `translateX(${way * 24}px)` }, { opacity: 1, transform: 'none' }], o);
        const grow = box.animate([{ height: `${from}px` }, { height: `${box.offsetHeight}px` }], o);
        grow.onfinish = grow.oncancel = () => box.removeAttribute('data-moving');
      }
    }
    root.dispatchEvent(new CustomEvent('tabs:change', { bubbles: true, detail: { index: i, id: now?.id || '' } }));
  }
  document.addEventListener('click', e => { const t = e.target.closest?.('.su-tabset-tab'); if (t) { const root = t.closest('.su-tabset'); open(root, all(root).indexOf(t)); } });
  document.addEventListener('keydown', e => {
    const t = e.target.closest?.('.su-tabset-tab'), way = { ArrowRight: 1, ArrowLeft: -1, Home: 0, End: 0 }[e.key];
    if (!t || way === undefined) return;
    e.preventDefault();
    const root = t.closest('.su-tabset'), tabs = all(root).filter(x => !x.disabled);
    const to = e.key === 'Home' ? tabs[0] : e.key === 'End' ? tabs.at(-1) : tabs[(tabs.indexOf(t) + way + tabs.length) % tabs.length];
    to.focus({ preventScroll: true });
    open(root, all(root).indexOf(to));
  });
  window.SutraTabs = (root, i) => { start(root); if (i !== undefined) open(root, i); };
  document.querySelectorAll('.su-tabset').forEach(start);
})();
