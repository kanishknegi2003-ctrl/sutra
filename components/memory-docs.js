(() => {
  const { icon } = window.SutraKit;
  const M = [['raita', 'favorite', 'Wants extra raita, always', 'You said so eleven times'], ['peanut', 'warning', 'Allergic to peanuts', 'Since June'], ['gate', 'home', 'Lives behind the blue gate', 'The rider told me'], ['diet', 'schedule', 'Starts a diet on Monday', 'Every Monday']];
  const row = ([id, i, n, more]) => `<li data-id="${id}"><div>${icon(i, '')}<span>${n}<small>${more}</small></span><button type="button" class="su-x" data-forget aria-label="Forget: ${n}">${icon('delete')}</button></div><div><span>Forgotten. What was it again?</span><button type="button" class="btn" data-type="primary" data-size="sm" data-keep><span class="lab">Undo</span></button></div></li>`;
  const html = v => `<section class="su-ai su-memory" aria-label="Memory">
  <div class="su-ai-top"><span>Memory<small role="status" data-count>${v.n ? `${v.n} thing${v.n === 1 ? '' : 's'} I know about you` : 'We have just met'}</small></span><label class="flip"><input type="checkbox" role="switch" aria-label="Remember things"${v.on === false ? '' : ' checked'}><span class="flip-track"><span class="flip-knob"></span></span></label></div>
  <ul class="su-memory-list"${v.on === false ? ' inert' : ''}>
${M.slice(0, v.n).map(m => '    ' + (v.gone === m[0] ? row(m).replace('<li', '<li data-gone') : row(m))).join('\n')}
  </ul>
</section>`;
  window.SutraPage({
    controls: [{ kind: 'range', id: 'n', label: 'How much it knows', min: 0, max: 4, value: 4 }, { kind: 'toggle', id: 'on', label: 'Turned on', value: true }],
    html, own: '.su-memory-list,[data-count]',
    start: (root, v) => root.querySelectorAll('.su-memory').forEach(el => { const l = el.querySelector('.su-memory-list'); if (el.closest('#live')) l.inert = !v.on; if (el.closest('#live') && el.n !== undefined && el.n !== v.n) { l.innerHTML = M.slice(0, v.n).map(row).join(''); window.SutraMemory.count(el); } el.n = v.n; }),
    events: { 'memory:on': (e, set) => set({ on: e.detail.on }) },
    hero: `<div class="mini" style="margin-block:-140px"><div style="width:320px">${html({ n: 3 })}</div></div>`,
    examples: { all: [['On', { n: 3 }], ['Just forgotten', { n: 2, gone: 'peanut' }], ['Off', { n: 2, on: false }], ['Nothing yet', { n: 0 }]] },
  });
})();
