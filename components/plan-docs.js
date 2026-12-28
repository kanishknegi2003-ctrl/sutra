(() => {
  const { mark } = window.SutraAI;
  const BOX = '<span class="tick-box"><svg viewBox="0 0 20 20" aria-hidden="true"><path class="yes" pathLength="1" d="m5 10.5 3.5 3.5L15 6.5"/></svg></span>';
  const S = [['invite', 'Ask everyone what they don’t eat'], ['find', 'Find a place that can handle Dev'], ['order', 'Order for eight o’clock'], ['hide', 'Hide the boxes and say you cooked']];
  const html = v => { const s = v.state; return `<section class="su-ai su-plan" data-plain data-state="${s}" aria-label="The plan">
  <div class="su-ai-top"><span><span${s === 'planning' ? ' class="su-ai-shine"' : ''}>${s === 'planning' ? 'Making a plan' : 'Dinner for six'}</span><small>${s === 'planning' ? 'With napkins and everything' : 'Tonight, at yours, without panic'}</small></span></div>
  <div class="field"><ol class="su-plan-steps">
${S.slice(0, s === 'planning' ? 2 : 4).map(([k, n]) => `    <li><label class="tick"><input type="checkbox" value="${k}"${v.out?.includes(k) ? '' : ' checked'}${s === 'ready' ? '' : ' disabled'}>${BOX}<span class="tick-text">${n}</span></label></li>`).join('\n')}
  </ol></div>
  <div class="su-plan-foot"><small role="status">${s === 'started' ? 'On it. Put on a nice shirt.' : ''}</small><div><button type="button" class="btn" data-type="secondary" data-size="sm" data-start><span class="lab">Start</span></button><button type="button" class="btn" data-type="primary" data-size="sm" data-change><span class="lab">Change it</span></button></div></div>
</section>`; };
  window.SutraPage({
    base: { out: [] },
    controls: [{ kind: 'pick', id: 'state', label: 'State', options: ['planning', 'ready', 'started'], value: 'ready' }],
    html, keep: ['planning', 'ready', 'started'],
    events: { 'plan:start': (e, set, v) => { e.preventDefault(); set({ state: 'started' }); }, 'plan:change': () => window.Sutra.say('This goes back to the prompt input'), change: (e, set, v) => { v.out = [...e.currentTarget.querySelectorAll('.su-plan-steps input:not(:checked)')].map(i => i.value); } },
    hero: `<div class="mini" style="margin-block:-120px"><div style="width:320px">${html({ state: 'ready', out: ['hide'] })}</div></div>`,
    examples: { all: [['Planning', { state: 'planning' }], ['Ready', { state: 'ready' }], ['Started', { state: 'started' }]], ways: [['One step taken out', { state: 'ready', out: ['hide'] }]] },
  });
})();
