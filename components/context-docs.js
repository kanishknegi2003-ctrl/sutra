(() => {
  const P = ['This chat', 'Menus', 'Memory'];
  const html = v => { const chat = v.chat, n = [chat, Math.min(v.menus ? 28 : 0, 100 - chat), Math.min(6, 100 - chat - Math.min(v.menus ? 28 : 0, 100 - chat))].map(x => Math.max(0, x)), all = Math.min(100, n.reduce((a, b) => a + b)), tone = all >= 100 ? 'error' : all >= 80 ? 'warning' : ''; return `<section class="su-ai su-context"${tone ? ` data-tone="${tone}"` : ''} aria-label="Context">
  <div class="su-context-top"><span><span data-roll="${all}%">${all}%</span> full<small role="status">${tone === 'error' ? 'I will forget how this began' : tone ? 'I can hold a little more' : 'Plenty of room for dessert'}</small></span>${v.tidy ? '<button type="button" class="btn" data-type="primary" data-size="sm" data-tidy><span class="lab">Tidy up</span></button>' : ''}</div>
  <div class="su-context-bar" role="img" aria-label="${all}% full">${P.map((_, i) => `<i style="--n:${n[i]}"></i>`).join('')}</div>${v.parts ? `
  <ul>
${P.map((t, i) => `    <li><i></i><span>${t}</span><b data-roll="${n[i]}%">${n[i]}%</b></li>`).join('\n')}
  </ul>` : ''}
</section>`; };
  window.SutraPage({
    controls: [{ kind: 'range', id: 'chat', label: 'This chat', min: 0, max: 100, value: 34 }, { kind: 'toggle', id: 'menus', label: 'Menus', value: true }, { kind: 'toggle', id: 'parts', label: 'Parts', value: true }, { kind: 'toggle', id: 'tidy', label: 'Tidy up', value: true }],
    html, own: '[data-roll]', start: r => window.SutraParts.rolls(r), events: { click: (e, set) => { if (e.target.closest('[data-tidy]')) set({ chat: 8 }); } },
    hero: `<div class="mini" style="margin-block:-100px"><div style="width:320px">${html({ chat: 40, menus: true, parts: true })}</div></div>`,
    examples: { all: [['Room left', { tidy: false }], ['Nearly full', { chat: 52 }], ['Full', { chat: 70 }]], ways: [['Only the bar', { parts: false, tidy: false }]] },
  });
})();
