(() => {
  const { escape: x, icon } = window.SutraKit;
  const WORD = { default: 'Baking your pizza', done: 'Out of the oven', error: 'The oven gave up' };
  const NOTE = { default: 'Nobody open the oven', done: 'Careful, it’s hot', error: 'We’re calling another one' };
  const STAGES = [['Placed', 'receipt_long'], ['Cooking', 'restaurant'], ['On the way', 'two_wheeler'], ['Delivered', 'home']];
  const html = (v, id) => {
    const p = v.state === 'done' ? 100 : v.value, st = v.state === 'default' ? '' : ` data-state="${v.state}"`, size = v.size === 'medium' ? '' : ` data-size="${v.size}"`;
    const bar = `role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${p}"`, name = x(v.word);
    const note = v.note ? `\n  <small>${NOTE[v.state]}</small>` : '', busy = v.type === 'loading' && v.state === 'default';
    if (v.type === 'bar' || v.type === 'loading') return `<div class="su-progress"${size}${st}${busy ? ' data-busy' : ''} style="--p:${v.type === 'loading' ? 1 : p / 100}">
  <div class="su-progress-top"><span id="${id}-name">${name}</span>${v.type === 'bar' ? `<b class="su-progress-now">${p}%</b>` : ''}</div>
  <div class="su-progress-track" ${v.type === 'bar' ? bar : 'role="progressbar"'} aria-labelledby="${id}-name"></div>${note}
</div>`;
    if (v.type === 'steps') { const n = Math.round(p / 20); return `<div class="su-steps"${size}${st}>
  <div class="su-progress-top"><span id="${id}-name">${name}</span><b>${n} of 5</b></div>
  <div class="su-steps-row" ${bar} aria-valuetext="${n} of 5" aria-labelledby="${id}-name">${[1, 2, 3, 4, 5].map(i => `<i${i <= n ? ' data-on' : ''}></i>`).join('')}</div>${note}
</div>`; }
    if (v.type === 'ring') return `<div class="su-ring"${size}${st} ${bar} aria-label="${name}" style="--p:${p / 100}">
  <svg viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="25" pathLength="100"/><circle cx="28" cy="28" r="25" pathLength="100"/></svg>
  ${v.state === 'default' ? `<span class="su-progress-now">${p}%</span>` : icon(v.state === 'done' ? 'check' : 'close')}
</div>`;
    if (v.type === 'tracker') { const at = p >= 100 ? 3 : Math.floor(p / 100 * 3); return `<ol class="su-track"${st} aria-label="${name}">
${STAGES.map(([n, i], k) => `  <li${k <= at ? ' data-on' : ''}${k === at ? ' aria-current="step"' : ''}><span>${icon(v.state === 'error' && k === at ? 'close' : i, '')}</span>${n}</li>`).join('\n')}
</ol>`; }
    if (v.type === 'dots') { const at = Math.min(4, Math.floor(p / 20)); return `<div class="su-dots"${size}${st} role="img" aria-label="Page ${at + 1} of 5">${[0, 1, 2, 3, 4].map(i => `<i${i === at ? ' data-on' : ''}></i>`).join('')}</div>`; }
    return `<span class="su-spin"${size}${st} role="status"><i></i>${name}</span>`;
  };
  const TYPES = ['bar', 'steps', 'ring', 'tracker', 'dots', 'loading', 'spinner'], at = { value: 65, size: 'medium', state: 'default', word: WORD.default };
  const put = patch => { const v = { ...at, ...patch, word: patch.word || WORD[patch.state || 'default'] }; return html(v, `x${Math.random().toString(36).slice(2, 7)}`); };
  const row = list => `<div class="in-row" style="gap:20px;align-items:center">${list.map(put).join('')}</div>`, col = list => `<div style="display:grid;gap:20px">${list.map(put).join('')}</div>`;
  const has = (...t) => v => t.includes(v.type);
  window.SutraPage({
    controls: [
      { kind: 'pick', id: 'type', label: 'Type', options: TYPES }, { kind: 'state', options: ['default', 'done', 'error'] },
      { kind: 'range', id: 'value', label: 'How far', value: 65, when: v => v.state !== 'done' && has('bar', 'steps', 'ring', 'tracker', 'dots')(v) },
      { kind: 'seg', id: 'size', label: 'Size', options: ['small', 'medium', 'large'], value: 'medium', when: v => v.type !== 'tracker' },
      { kind: 'toggle', id: 'note', label: 'Second line', when: has('bar', 'steps', 'loading') },
      { kind: 'text', id: 'word', label: 'Words', hint: v => WORD[v.state], max: 32, when: v => v.type !== 'dots' && v.type !== 'tracker' && v.type !== 'ring' },
    ],
    html, keep: ['done', 'error'],
    hero: `<div style="display:grid;justify-items:center;gap:20px;width:200px">${put({ type: 'ring', size: 'large' })}${put({ type: 'bar', word: 'Pizza', value: 65 })}</div>`,
    examples: {
      all: [['Bar', col([{ type: 'bar' }])], ['Steps', col([{ type: 'steps', word: 'Setting up your kitchen', value: 60 }])], ['Ring', row([{ type: 'ring', size: 'small', value: 25 }, { type: 'ring' }, { type: 'ring', size: 'large', value: 80 }])], ['Order tracker', col([{ type: 'tracker', value: 70 }])], ['Dots', row([{ type: 'dots', value: 45 }])], ['Loading, no end in sight', col([{ type: 'loading', word: 'Finding a rider' }])], ['Spinner', col([{ type: 'spinner', word: 'Checking the coupon' }])]],
      ways: [['Bar, done', col([{ type: 'bar', state: 'done', note: true }])], ['Bar, error', col([{ type: 'bar', state: 'error', note: true, value: 40 }])], ['Tracker, delivered', col([{ type: 'tracker', state: 'done' }])], ['Tracker, cancelled', col([{ type: 'tracker', state: 'error', value: 40 }])], ['Ring, done and error', row([{ type: 'ring', state: 'done' }, { type: 'ring', state: 'error', value: 40 }])], ['Steps, error', col([{ type: 'steps', state: 'error', value: 40, word: 'Card not accepted' }])]],
    },
  });
})();
