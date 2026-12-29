(() => {
  const { icon } = window.SutraKit;
  const T = ['Count the guests', 'Count them again, Dev moved', 'Order six biryanis', 'Ask for seven spoons', 'Light one candle'];
  const TICK = '<svg class="su-tasks-tick" viewBox="0 0 20 20"><path pathLength="1" d="m6 10.5 2.8 2.8L14 7.5"/></svg>', ARROW = '<svg><use href="#icon-arrow_forward"/></svg>';
  const html = v => { const now = v.n < 5 ? v.now : 0; return `<section class="su-ai su-tasks" data-plain aria-label="Tasks">
  <button type="button" class="su-tasks-top" data-fold aria-expanded="${!!v.open}"><span class="su-tasks-ring" style="--p:${+((v.n + now / 100) / 5).toFixed(3)}" aria-hidden="true">${TICK}</span><span>Getting dinner ready</span><small><span data-roll="${v.n}">${v.n}</span> of 5</small>${icon('expand_more', 'su-icon su-turn')}</button>
  <div class="su-fold"><div><ul>
${T.map((t, i) => `    <li data-state="${i < v.n ? 'done' : i === v.n ? 'running' : 'waiting'}"${i === v.n ? ` data-now="${now}"` : ''}><span class="su-tasks-mark" aria-hidden="true">${ARROW}${TICK}</span><span><span>${t}</span></span></li>`).join('\n')}
  </ul><span class="su-tasks-now su-badge" data-tone="neutral" data-size="small" aria-hidden="true"><span data-roll="${now}">${now}</span>%</span></div></div>
</section>`; };
  const page = window.SutraPage({
    controls: [{ kind: 'range', id: 'n', label: 'Finished', min: 0, max: 5, value: 2 }, { kind: 'range', id: 'now', label: 'How far the next one is', min: 0, max: 100, value: 20, when: v => v.n < 5 }, { kind: 'toggle', id: 'open', label: 'Open', value: true }, { kind: 'toggle', id: 'play', label: 'Playing', value: true }],
    html, own: '[data-roll]', start: r => r.querySelectorAll('.su-tasks').forEach(window.SutraTasks), events: { 'fold:change': (e, set) => set({ open: e.detail.open }) },
    hero: `<div data-ground="dark" class="mini" style="margin-block:-60px"><div style="width:300px">${html({ n: 2, now: 45, open: true })}</div></div>`,
    examples: { all: [['Just started', { n: 0, now: 8 }], ['Halfway', { n: 3, now: 60 }], ['All done', { n: 5 }], ['Closed', { n: 3, open: false }]] },
  });
  // The preview works through the list by itself, waits a moment and starts over.
  let rest = 0;
  setInterval(() => {
    const v = page.v;
    if (!v.play || !document.querySelector('#live .su-tasks') || document.querySelector('.panel input[type=range]:active')) return;
    if (v.n >= 5) { if (++rest > 6) { rest = 0; page.set({ n: 0, now: 0 }); } return; }
    rest = 0;
    if (v.now >= 100) page.set({ n: v.n + 1, now: 0 }); else page.set({ now: Math.min(100, v.now + 14 + Math.round(Math.random() * 18)) });
  }, 600);
})();
