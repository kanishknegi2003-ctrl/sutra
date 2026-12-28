/* The pages for the dialog and the sheets: a button in the preview opens the real thing over the whole website. */
window.SutraOverlayPage = (name, { code, panel, controls, all, ways, hero, start, events }) => {
  const markup = code;
  window.SutraPage({
    controls, code: v => code(v), hero: null,
    html: (v, id) => id === 'preview' ? `<button type="button" class="btn" data-type="secondary" data-size="lg" data-try aria-haspopup="dialog"><span class="lab">${name}</span></button>` : panel(v, id),
    examples: { all, ways }, start: root => { if (root.id !== 'live') start?.(root); },
    events: { ...events, click: (e, set, v) => {
      if (!e.target.closest('[data-try]')) return;
      document.getElementById('shown')?.remove();
      const box = document.createElement('div');
      box.innerHTML = markup(v, 'shown');
      const el = box.querySelector('.su-over');
      document.body.append(el);
      start?.(el);
      window.SutraOpen(el);
      el.addEventListener('close', () => el.remove());
    } },
  });
  const art = document.querySelector('.hero-btn');
  if (hero && art) { art.innerHTML = `<div class="mini">${panel(Object.assign({ size: 'medium', from: 'right' }, hero), 'hero')}</div>`; art.inert = true; start?.(art); }
};
