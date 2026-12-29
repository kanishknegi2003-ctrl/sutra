(() => {
  const SET = {
    spending: { title: 'Spent this week', total: '₹4,820', badge: ['success', '12% less'], heads: ['Spent'], before: '₹', goal: [800, 'Budget'],
      rows: [['Mon', 320], ['Tue', 540], ['Wed', 210], ['Thu', 690], ['Fri', 1240], ['Sat', 1430], ['Sun', 390]], other: [['Mon', 410], ['Tue', 380], ['Wed', 640], ['Thu', 450], ['Fri', 980], ['Sat', 1720], ['Sun', 610]] },
    steps: { title: 'Steps, mostly to the fridge', total: '42,300', badge: ['info', '3 days in a row'], heads: ['Steps'], goal: [8000, 'Goal'],
      rows: [['Mon', 5200], ['Tue', 6100], ['Wed', 4300], ['Thu', 7400], ['Fri', 3900], ['Sat', 9800], ['Sun', 5600]], other: [['Mon', 6300], ['Tue', 5000], ['Wed', 7100], ['Thu', 6600], ['Fri', 4800], ['Sat', 8700], ['Sun', 7200]] },
  };
  const SPLIT = [['Food', 8400], ['Rent', 14000], ['Trips', 5200], ['Songs', 119], ['No idea', 3100]];
  const table = (title, first, heads, rows) => `<table>
    <caption>${title}</caption>
    <thead><tr><th>${first}</th>${heads.map(h => `<th>${h}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(r => `<tr><td>${r[0]}</td>${r.slice(1).map(n => `<td>${n}</td>`).join('')}</tr>`).join('')}</tbody>
  </table>`;
  const html = v => {
    const s = SET[v.what || 'spending'], donut = v.kind === 'donut', two = v.compare && !donut && v.kind !== 'spark';
    const rows = donut ? SPLIT : s.rows.map((r, i) => two ? [...r, s.other[i][1]] : r), heads = donut ? ['Spent'] : two ? ['This week', 'Last week'] : s.heads;
    const top = v.top === false ? '' : donut ? '<figcaption><span>Where it went</span><strong>₹30,819</strong></figcaption>' : `<figcaption><span>${s.title}</span><strong>${s.total}</strong><span class="su-badge" data-tone="${s.badge[0]}"><span>${s.badge[1]}</span></span></figcaption>`;
    return `<figure class="su-chart" data-kind="${v.kind}"${v.boxed ? ' data-boxed' : ''}${donut || s.before ? ' data-before="₹"' : ''}${v.goal && !donut && v.kind !== 'spark' ? ` data-goal="${s.goal[0]}" data-goal-name="${s.goal[1]}"` : ''}${v.tall ? ` style="--tall:${v.tall}px"` : ''}>
  ${top ? `${top}\n  ` : ''}${table(donut ? 'Where it went' : s.title, donut ? 'What' : 'Day', heads, rows)}
</figure>`;
  };
  window.SutraPage({
    controls: [
      { kind: 'pick', id: 'kind', label: 'Type', options: ['bar', 'line', 'donut', 'spark'] },
      { kind: 'seg', id: 'what', label: 'Numbers', options: Object.keys(SET), when: v => v.kind !== 'donut' },
      { kind: 'toggle', id: 'compare', label: 'Two weeks', when: v => ['bar', 'line'].includes(v.kind) }, { kind: 'toggle', id: 'goal', label: 'Goal line', when: v => ['bar', 'line'].includes(v.kind) },
      { kind: 'toggle', id: 'top', label: 'Total', value: true }, { kind: 'toggle', id: 'boxed', label: 'On a card', value: true },
    ],
    html, own: '.su-chart-plot,.su-chart-names,.su-chart-round',
    // The drawing is the chart's own. It is put back after each change of the HTML around it.
    start: root => root.querySelectorAll('.su-chart').forEach(el => window.SutraChart(el)),
    hero: `<div style="width:260px">${html({ kind: 'bar', top: false, tall: 150 })}</div>`,
    examples: {
      all: [['Bars', { kind: 'bar' }], ['Bars, two side by side', { kind: 'bar', compare: true, top: false }], ['Line', { kind: 'line' }], ['Two lines', { kind: 'line', compare: true, top: false }], ['Donut', { kind: 'donut', top: false }], ['Spark', { kind: 'spark' }]],
      ways: [['Staying under a budget', { kind: 'bar', goal: true }], ['Reaching a goal', { kind: 'line', what: 'steps', goal: true }]],
    },
  });
})();
