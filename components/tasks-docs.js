(() => {
  const { icon } = window.SutraKit, { mark } = window.SutraAI;
  const T = ['Count the guests', 'Count them again, Dev moved', 'Order six biryanis', 'Ask for seven spoons', 'Light one candle'];
  const html = v => `<section class="su-ai su-tasks" data-plain aria-label="Tasks">
  <button type="button" class="su-tasks-top" data-fold aria-expanded="${!!v.open}"><span>Getting dinner ready</span><small data-roll="${v.n} of 5">${v.n} of 5</small>${icon('expand_more', 'su-icon su-turn')}</button>
  <div class="su-fold"><div><ul>
${T.map((t, i) => `    <li data-state="${i < v.n ? 'done' : i === v.n ? 'running' : 'waiting'}">${mark()}<span><span>${t}</span></span></li>`).join('\n')}
  </ul></div></div>
</section>`;
  const page = window.SutraPage({
    controls: [{ kind: 'range', id: 'n', label: 'Finished', min: 0, max: 5, value: 2 }, { kind: 'toggle', id: 'open', label: 'Open', value: true }],
    html, own: '[data-roll]', start: r => window.SutraParts.rolls(r), events: { 'fold:change': (e, set) => set({ open: e.detail.open }) },
    hero: `<div data-ground="dark"><div style="width:250px">${html({ n: 2, open: true })}</div></div>`,
    examples: { all: [['Just started', { n: 0 }], ['Halfway', { n: 3 }], ['All done', { n: 5 }], ['Closed', { n: 3, open: false }]] },
  });
})();
