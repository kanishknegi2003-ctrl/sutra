/* File tree behaviour, with the keys people know: up and down, right opens a folder, left closes it, Home and End, Enter picks. Typing a letter goes to the next name with it.
   Event: "tree:pick" with { path }. */
(() => {
  const items = tree => [...tree.querySelectorAll('li')].filter(li => !li.parentElement.closest('li[aria-expanded=false]')), name = li => li.querySelector(':scope > .su-tree-row > span').textContent;
  const path = li => { const out = []; for (let x = li; x; x = x.parentElement.closest('li')) out.unshift(name(x)); return out.join('/'); };
  const focus = (tree, li) => { if (!li) return; tree.querySelectorAll('li').forEach(x => { x.tabIndex = x === li ? 0 : -1; }); li.focus({ preventScroll: false }); };
  const fold = (li, open) => li.setAttribute('aria-expanded', open);
  function press(tree, li) {
    if (li.hasAttribute('aria-expanded')) return fold(li, li.getAttribute('aria-expanded') !== 'true');
    tree.querySelectorAll('[aria-selected=true]').forEach(x => x.setAttribute('aria-selected', 'false'));
    li.setAttribute('aria-selected', 'true');
    tree.dispatchEvent(new CustomEvent('tree:pick', { bubbles: true, detail: { path: path(li) } }));
  }
  document.addEventListener('click', e => { const row = e.target.closest?.('.su-tree-row'), tree = row?.closest('.su-tree'); if (tree) { focus(tree, row.parentElement); press(tree, row.parentElement); } });
  document.addEventListener('keydown', e => {
    const li = e.target.closest?.('.su-tree li'), tree = li?.closest('.su-tree');
    if (!tree || e.metaKey || e.ctrlKey || e.altKey) return;
    const all = items(tree), i = all.indexOf(li), open = li.getAttribute('aria-expanded');
    const to = { ArrowDown: () => focus(tree, all[i + 1]), ArrowUp: () => focus(tree, all[i - 1]), Home: () => focus(tree, all[0]), End: () => focus(tree, all.at(-1)), Enter: () => press(tree, li), ' ': () => press(tree, li),
      ArrowRight: () => open === 'false' ? fold(li, true) : open && focus(tree, li.querySelector('li')), ArrowLeft: () => open === 'true' ? fold(li, false) : focus(tree, li.parentElement.closest('li')) }[e.key];
    if (to) { e.preventDefault(); to(); }
    else if (e.key.length === 1) focus(tree, [...all.slice(i + 1), ...all.slice(0, i)].find(x => name(x).toLowerCase().startsWith(e.key.toLowerCase())));
  });
})();
