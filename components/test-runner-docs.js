(() => {
  const { icon } = window.SutraKit, { mark } = window.SutraAI;
  const T = [['Rice is hot', '12 ms'], ['Raita is cold', '8 ms'], ['Enough spoons', '31 ms', ['7 spoons', '6 spoons and a fork']], ['Doorbell works', '204 ms'], ['Dev has eaten', '1.2 s']];
  const get = (v, i) => i > v.n || (v.n === i && v.n < 5 && v.is !== 'running') ? 'waiting' : i === v.n ? 'running' : v.bad && T[i][2] ? 'failed' : 'done';
  const html = v => { const s = T.map((_, i) => v.is === 'finished' ? (v.bad && T[i][2] ? 'failed' : 'done') : get(v, i)), good = s.filter(x => x === 'done').length, bad = s.filter(x => x === 'failed').length, run = v.is === 'running'; return `<section class="su-ai su-tests" aria-label="Tests">
  <div class="su-ai-top"><span>Dinner tests<small role="status" data-count>${run ? `${good + bad} of 5 checked` : bad ? `${good} passed, ${bad} didn’t` : `All ${good} passed`}</small></span><button type="button" class="btn" data-type="primary" data-size="sm" data-run>${icon('replay', '')}<span class="lab">Run again</span></button></div>
  <div class="su-tests-bar" aria-hidden="true"><i style="--n:${good * 20}"></i><i style="--n:${bad * 20}"></i></div>${v.only ? `
  <label class="su-chip" data-size="small"><input type="checkbox" data-only><span>Only what failed</span></label>` : ''}
  <ul class="su-tests-list">
${T.map(([n, ms, why], i) => { const f = s[i] === 'failed', tag = f ? 'button' : 'div'; return `    <li data-state="${s[i]}"><div data-state="${s[i]}"><${tag} class="su-item"${f ? ` type="button" data-fold aria-expanded="${!!v.open}"` : ''}>${mark()}<span class="su-item-words">${n}</span><span class="su-item-end">${['waiting', 'running'].includes(s[i]) ? '' : ms}${f ? icon('expand_more', 'su-turn') : ''}</span></${tag}>${f ? `<div class="su-fold"><div><dl class="su-tests-why"><dt>Expected</dt><dd>${why[0]}</dd><dt>Got</dt><dd>${why[1]}</dd></dl></div></div>` : ''}</div></li>`; }).join('\n')}
  </ul>
</section>`; };
  const page = window.SutraPage({
    base: { n: 5, open: true },
    controls: [{ kind: 'pick', id: 'is', label: 'State', options: ['finished', 'running'] }, { kind: 'toggle', id: 'bad', label: 'One fails', value: true }, { kind: 'toggle', id: 'only', label: 'Filter', value: true }],
    html, own: '.su-chip', events: { 'tests:run': (e, set) => set({ is: 'running', n: 0 }), 'fold:change': (e, set, v) => { v.open = e.detail.open; } },
    hero: `<div class="mini" style="margin-block:-140px;transform:scale(.56)"><div style="width:320px">${html({ is: 'finished', bad: true })}</div></div>`,
    examples: { all: [['Running', { is: 'running', n: 3, only: false, open: false }], ['One failed', { only: false }], ['All passed', { bad: false, only: false }]] },
  });
  setInterval(() => { const v = page.v; if (v.is !== 'running') return; if (v.n >= 5) v.n = -1; if (v.n >= 4) page.set({ is: 'finished', n: 5 }); else page.set({ n: v.n + 1 }); }, 700);
})();
