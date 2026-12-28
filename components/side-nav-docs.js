(() => {
  const { icon, state } = window.SutraKit;
  const count = n => `<span class="su-count" data-tone="brand">${n}</span>`;
  const NAV = [['Home', 'home'], ['Orders', 'receipt_long', 4], ['Menu', 'restaurant', ['Starters', 'Mains', 'Desserts']], ['Riders', 'two_wheeler'], ['Reviews', 'star', 12]];
  const html = (v, id) => { const link = (n, i, end = '') => `<a class="su-side-item" href="#${n.toLowerCase()}"${v.at === n ? ' aria-current="page"' : ''}${n === 'Riders' ? state(v.state) : ''}${v.narrow ? ` title="${n}"` : ''}>${i ? icon(i, '') : ''}<span>${n}</span>${end}</a>`; return `<nav class="su-side" aria-label="Main"${v.narrow ? ' data-narrow' : ''}>${v.names ? '\n  <div class="su-side-name">Kitchen</div>' : ''}
${NAV.map(([n, i, more]) => Array.isArray(more) ? `  <button type="button" class="su-side-item" data-fold aria-expanded="${!!v.open}">${icon(i, '')}<span>${n}</span>${icon('expand_more', 'su-turn')}</button>
  <div class="su-fold"><div class="su-side-sub">
${more.map(m => `    ${link(m)}`).join('\n')}
  </div></div>` : `  ${link(n, i, more && v.count ? count(more) : '')}`).join('\n')}
  <div class="su-side-end">${v.drawer ? link('Settings', 'settings') : `<button type="button" class="su-side-item su-side-close" data-narrower aria-expanded="${!v.narrow}">${icon('chevron_left', '')}<span>Make it narrow</span></button>`}</div>
</nav>`; };
  const base = { at: 'Orders', open: true, count: true, names: true };
  const drawer = v => `<dialog class="su-over" data-kind="side" data-side="left" aria-label="Main">
  <div class="su-panel" data-kind="side" data-side="left" style="max-width:280px">${html({ ...v, narrow: false, drawer: true })}</div>
</dialog>`;
  const pick = (e, set) => { const a = e.target.closest('a.su-side-item'); if (a) { e.preventDefault(); set({ at: a.querySelector('span').textContent, state: 'default' }); } return a; };
  window.SutraPage({
    controls: [
      { kind: 'state', options: ['default', 'hover', 'focused'] }, { kind: 'toggle', id: 'narrow', label: 'Narrow' }, { kind: 'toggle', id: 'open', label: 'Menu open', value: true }, { kind: 'toggle', id: 'count', label: 'Numbers', value: true }, { kind: 'toggle', id: 'names', label: 'Heading', value: true },
    ],
    base: { at: 'Orders' }, keep: [], code: html,
    html: (v, id) => id === 'preview' ? `<div class="side-try">${html(v)}<button type="button" class="btn" data-type="secondary" data-size="md" data-drawer aria-haspopup="dialog"><span class="lab">Open as a drawer</span></button></div>` : html(v),
    events: {
      click: (e, set, v) => {
        pick(e, set);
        if (!e.target.closest('[data-drawer]')) return;
        const box = document.createElement('div');
        box.innerHTML = drawer(v);
        const el = box.firstElementChild;
        document.body.append(el);
        el.addEventListener('click', c => { if (pick(c, set)) { el.querySelector('[aria-current]')?.removeAttribute('aria-current'); c.target.closest('a').setAttribute('aria-current', 'page'); setTimeout(window.SutraClose, 200, el, 'picked'); } });
        el.addEventListener('close', () => el.remove());
        window.SutraOpen(el);
      },
      'fold:change': (e, set) => set({ open: e.detail.open }), 'side:change': (e, set) => set({ narrow: e.detail.narrow }),
    },
    hero: `<div class="mini">${html({ ...base, open: false, names: false })}</div>`,
    examples: { all: [['Default', { state: 'default', open: false }], ['Hover', { state: 'hover', open: false }], ['Focused', { state: 'focused', open: false }]], ways: [['With a part open', { at: 'Mains' }], ['Narrow', { narrow: true }]] },
  });
})();
