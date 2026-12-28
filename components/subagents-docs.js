(() => {
  const { icon } = window.SutraKit;
  const A = [['Menu reader', 'M', 'brand', 'Reading page 9 of Dosa Dosa', 'Found 38 dishes'], ['Price hunter', 'P', 'info', 'Arguing about delivery fees', 'Saved you ₹120'], ['Taste checker', 'T', 'success', 'Asking 200 strangers', 'They all cried, happily']];
  const st = (v, i) => { const p = Math.max(0, Math.min(100, v.p * 1.6 - i * 30)); return p >= 100 ? ['done', 100] : p <= 0 ? ['waiting', 0] : v.bad && i === 1 ? ['failed', p] : ['running', p]; };
  const html = v => { const s = A.map((_, i) => st(v, i)), n = s.filter(x => x[0] === 'done').length; return `<section class="su-ai su-crew" data-plain aria-label="Helpers">
  <div class="su-ai-top"><span>Three helpers<small role="status">${n === 3 ? 'All back with answers' : `${n} of 3 are back`}</small></span></div>
  <ul>
${A.map(([name, l, tone, now, end], i) => `    <li data-state="${s[i][0]}"><span class="su-avatar" data-size="24" data-tone="${tone}" aria-hidden="true"><span>${l}</span></span><span>${name}<small${s[i][0] === 'running' ? ' class="su-ai-shine"' : ''}>${{ waiting: 'Waiting for the others', running: now, done: end, failed: 'Lost the argument' }[s[i][0]]}</small></span>${window.SutraAI.mark()}<div class="su-progress" data-size="small"${s[i][0] === 'done' ? ' data-state="done"' : s[i][0] === 'failed' ? ' data-state="error"' : ''} role="progressbar" aria-label="${name}" aria-valuenow="${Math.round(s[i][1])}" style="--p:${(s[i][1] / 100).toFixed(2)}"><div class="su-progress-track"></div></div></li>`).join('\n')}
  </ul>
</section>`; };
  const page = window.SutraPage({
    controls: [{ kind: 'range', id: 'p', label: 'How far', min: 0, max: 100, step: 5, value: 50 }, { kind: 'toggle', id: 'bad', label: 'One fails' }],
    html,
    hero: `<div data-ground="dark"><div style="width:250px">${html({ p: 60 })}</div></div>`,
    examples: { all: [['Just sent', { p: 15 }], ['Working', { p: 60 }], ['One failed', { p: 65, bad: true }], ['All back', { p: 100 }]] },
  });
})();
