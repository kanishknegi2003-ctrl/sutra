(() => {
  const { escape: x, icon, lines, state } = window.SutraKit;
  const html = v => { const L = lines(v.names), cut = v.short && L.length > 4; return `<nav class="su-crumbs" aria-label="Where you are"${v.look === 'slash' ? ' data-look="slash"' : ''}><ol>
${L.map((n, i) => { const last = i === L.length - 1, hid = cut && i > 0 && i < L.length - 2; return `${cut && i === 1 ? `  <li><button type="button" class="su-crumb" data-more aria-label="Show ${L.length - 3} more">${icon('more_horiz', '')}</button></li>\n` : ''}  <li${hid ? ' hidden' : ''}>${last ? `<span aria-current="page">${x(n)}</span>` : `<a class="su-crumb" href="#${encodeURIComponent(n.toLowerCase())}"${i === 1 ? state(v.state) : ''}>${i === 0 && v.home ? icon('home', '') : ''}${x(n)}</a>`}</li>`; }).join('\n')}
</ol></nav>`; };
  const page = window.SutraPage({
    controls: [
      { kind: 'state', options: ['default', 'hover', 'focused'] }, { kind: 'seg', id: 'look', label: 'Between them', options: ['arrow', 'slash'] },
      { kind: 'toggle', id: 'home', label: 'Home icon', value: true }, { kind: 'toggle', id: 'short', label: 'Shorten' },
      { kind: 'area', id: 'names', label: 'Steps, one on each line', rows: 5, hint: 'Home\nBengaluru\nIndiranagar\nBiryani\nBiryani Before Bed' },
    ],
    html, keep: [], events: { click: e => { if (e.target.closest('a')) e.preventDefault(); } },
    hero: { names: 'Home\nPizza', home: true },
    examples: { all: [['Default', { names: 'Home\nBiryani\nYour order', state: 'default' }], ['Hover', { names: 'Home\nBiryani\nYour order', state: 'hover' }], ['Focused', { names: 'Home\nBiryani\nYour order', state: 'focused' }]], ways: [['Slashes', { names: 'Home\nBiryani\nYour order', look: 'slash', home: false }], ['Shortened', { short: true, names: 'Home\nBengaluru\nIndiranagar\nBiryani\nExtra raita' }]] },
  });
})();
