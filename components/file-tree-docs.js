(() => {
  const { icon } = window.SutraKit;
  const F = [['kitchen', [['recipes', [['biryani.js', 'changed'], ['raita.js', 'new'], ['kale-soup.js', 'gone']]], ['oven.js', ''], ['spoons.css', '']]], ['menu.html', 'changed'], ['README.md', '']];
  const SAY = { new: 'New', changed: 'Changed', gone: 'Deleted' };
  let first;
  const node = (v, [name, kids], lvl, pad) => { const t = first ? -1 : 0; first = true; const p = '  '.repeat(pad); return typeof kids !== 'string' ? `${p}<li role="treeitem" aria-expanded="${v.open !== false}" tabindex="${t}"><div class="su-tree-row">${icon('chevron_right', '')}${icon('folder', '')}<span>${name}</span></div><div class="su-tree-in"><ul role="group">
${kids.map(k => node(v, k, lvl + 1, pad + 1)).join('\n')}
${p}</ul></div></li>` : `${p}<li role="treeitem" aria-selected="${v.at === name}" tabindex="${t}"${kids && v.marks ? ` data-change="${kids}"` : ''}><div class="su-tree-row">${icon('file', '')}<span>${name}</span>${kids && v.marks ? `<b>${SAY[kids]}</b>` : ''}</div></li>`; };
  const html = v => { first = false; return `<nav class="su-ai su-tree" aria-label="Files"><ul role="tree" aria-label="Files">
${F.map(f => node(v, f, 1, 1)).join('\n')}
</ul></nav>`; };
  window.SutraPage({
    base: { at: 'raita.js' },
    controls: [{ kind: 'toggle', id: 'marks', label: 'What changed', value: true }, { kind: 'toggle', id: 'open', label: 'Folders open', value: true }],
    html, events: { 'tree:pick': (e, set, v) => { v.at = e.detail.path.split('/').pop(); } },
    hero: `<div class="mini" style="margin-block:-160px"><div style="width:300px">${html({ marks: true, at: 'menu.html', open: false })}</div></div>`,
    examples: { all: [['Folders open', { at: '' }], ['Folders closed', { open: false, at: '' }], ['One chosen', { at: 'menu.html', open: false }]], ways: [['Only the files', { marks: false, at: '' }]] },
  });
})();
