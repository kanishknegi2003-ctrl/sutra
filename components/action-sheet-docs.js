(() => {
  const { escape: x, icon, lines } = window.SutraKit, PIC = ['replay', 'receipt_long', 'chat', 'share', 'star'];
  const panel = (v, id) => { const L = lines(v.names).slice(0, 5); return `<div class="su-panel" data-kind="action">
    <div class="su-act">${v.named ? `
      <div class="su-act-title" id="${id}-title" data-pull>${x(v.title)}</div>` : ''}
${L.map((n, i) => `      <button type="button" data-shut="${x(n)}"${i === 0 && v.state && v.state !== 'default' ? ` data-state="${v.state}"` : ''}>${v.icons ? icon(PIC[i], '') : ''}${x(n)}</button>`).join('\n')}${v.danger ? `
      <button type="button" data-danger data-shut="cancel order">${v.icons ? icon('delete', '') : ''}Cancel the order</button>` : ''}
    </div>
    <div class="su-act"><button type="button" data-shut="close">Never mind</button></div>
  </div>`; };
  const code = (v, id) => { const i = id || 'my-actions'; return `${id ? '' : `<button type="button" class="btn" data-type="secondary" data-size="md" data-opens="${i}"><span class="lab">Open action sheet</span></button>\n\n`}<dialog class="su-over" data-kind="action" id="${i}" ${v.named ? `aria-labelledby="${i}-title"` : 'aria-label="What next?"'}>\n  ${panel(v, i)}\n</dialog>`; };
  window.SutraOverlayPage('Open action sheet', { code, panel, controls: [
    { kind: 'toggle', id: 'icons', label: 'Icons', value: true }, { kind: 'toggle', id: 'named', label: 'Title', value: true }, { kind: 'toggle', id: 'danger', label: 'Risky action', value: true },
    { kind: 'text', id: 'title', label: 'Title', hint: 'Biryani Before Bed, ₹340', max: 50, when: v => v.named }, { kind: 'area', id: 'names', label: 'Actions, up to five, one on each line', hint: 'Order it again\nSee the bill\nComplain nicely' },
  ], all: [['Default', { state: 'default' }], ['Hover', { state: 'hover' }], ['Focused', { state: 'focused' }]], ways: [['Only words', { icons: false }], ['Without a title', { named: false, danger: false }]], hero: { icons: true, named: false, names: 'Order it again\nSee the bill' } });
})();
