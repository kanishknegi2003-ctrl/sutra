(() => {
  const { icon } = window.SutraKit, { mark } = window.SutraAI;
  const STEPS = [['Reading what you like', 'No mushrooms. Never again.', '1s', [['Vegan', 'Asha'], ['Picky', 'Dev'], ['Eats anything', 'You']]], ['Searching 14 restaurants', 'Six are open and awake', '3s', [['Biryani House', '4.6'], ['The Slow Noodle', '4.4'], ['Dosa Dosa', '4.8']]], ['Comparing the prices', 'The noodles come with regret', '2s', [['Biryani for six', '₹840'], ['Noodles for six', '₹1,120']]], ['Checking the weather', 'Rain at eight, so order at seven', '1s', [['19:00', 'Dry'], ['20:00', 'Very wet']]], ['Writing the list', 'Six people, one bill', '1s', [['Biryani', '4'], ['Dosa', '2'], ['Raita', '6']]]];
  const is = (v, i) => v.is === 'done' ? 'done' : i < v.at ? 'done' : i > v.at ? 'waiting' : v.is === 'failed' ? 'failed' : v.is === 'stopped' ? 'skipped' : 'running';
  const html = v => { const n = STEPS.filter((_, i) => is(v, i) === 'done').length; return `<section class="su-ai su-chain" data-plain aria-label="Dinner for six">
  <div class="su-ai-top"><span>Dinner for six<small role="status">${v.is === 'done' ? 'Done in 8 seconds' : v.is === 'failed' ? 'Something went wrong' : v.is === 'stopped' ? 'You stopped it' : `Step ${n + 1} of 5`}</small></span>${v.is === 'done' ? '' : `<button type="button" class="btn" data-type="primary" data-size="sm" data-go><span class="lab">${v.is === 'working' ? 'Stop' : 'Go on'}</span></button>`}</div>
  <ol class="su-chain-steps">
${STEPS.slice(0, v.many || 5).map(([name, more, time, found], i) => { const s = is(v, i); return `    <li data-state="${s}"><button type="button" class="su-item" data-fold aria-expanded="${v.open === i && s !== 'waiting'}"${s === 'waiting' ? ' tabindex="-1" aria-disabled="true"' : ''}>${mark(true)}<span class="su-item-words">${name}${s === 'waiting' || s === 'done' ? '' : `<small class="su-chain-now">${s === 'failed' ? 'The restaurant hung up on us' : s === 'running' ? 'Working on it' : 'Not finished'}</small>`}</span><span class="su-item-end">${s === 'done' ? time : ''}${icon('expand_more', 'su-turn')}</span></button><div class="su-fold"><div><div class="su-chain-more"><p>${more}</p><ul>${found.map(([a, b]) => `<li><span>${a}</span><span>${b}</span></li>`).join('')}</ul></div></div></div></li>`; }).join('\n')}
  </ol>
</section>`; };
  const page = window.SutraPage({
    base: { open: 1 },
    controls: [{ kind: 'pick', id: 'is', label: 'The AI is', options: ['working', 'done', 'stopped', 'failed'] }, { kind: 'range', id: 'at', label: 'Steps finished', min: 0, max: 4, value: 2 }],
    html,
    events: { click: (e, set, v) => { if (e.target.closest('[data-go]')) set({ is: v.is === 'working' ? 'stopped' : 'working' }); if (e.target.closest('[aria-disabled]')) { e.stopPropagation(); } }, 'fold:change': (e, set, v) => { const i = [...e.currentTarget.querySelectorAll('.su-chain-steps>li')].indexOf(e.target.closest('li')); if (e.target.getAttribute('aria-disabled')) e.target.setAttribute('aria-expanded', 'false'); else v.open = e.detail.open ? i : -1; } },
    hero: `<div data-ground="dark"><div style="width:250px">${html({ is: 'working', at: 2, open: -1, many: 3 })}</div></div>`,
    examples: { all: [['Working', { open: -1 }], ['Done', { is: 'done', open: -1 }], ['Stopped', { is: 'stopped', open: -1 }], ['Failed', { is: 'failed', open: -1 }]], ways: [['One step open', { many: 3, open: 1 }]] },
  });
  setInterval(() => { const v = page.v; if (v.is !== 'working' || !document.querySelector('#live .su-chain')) return; if (v.at < 4) page.set({ at: v.at + 1 }); else page.set({ is: 'done' }); }, 2600);
})();
