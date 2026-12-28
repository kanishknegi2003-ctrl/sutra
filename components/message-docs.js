(() => {
  const { icon } = window.SutraKit, { write, stop } = window.SutraAnswer;
  const A = ['<p><b>Yes, you can eat it.</b> Rice is safe for a day in the fridge if you put it there within an hour.</p><ul><li>Heat it until it steams</li><li>Add a spoon of water first</li><li>Don’t heat it twice</li></ul><p>If it smells like regret, order a new one.</p>', '<p><b>Probably.</b> When did it go into the fridge? Before midnight is fine. After the film is not.</p>', '<p><b>Smell it first.</b> Then heat it once, until it is hot all the way through. And next time, order less. Or invite me.</p>'];
  const rate = (k, n, v) => `<button type="button" class="su-x" data-rate="${k}" aria-label="${n}" aria-pressed="${v.rate === k}">${icon(k === 'good' ? 'thumb_up' : 'thumb_down')}</button>`;
  const html = (v, id) => `<article class="su-answer" data-state="${v.state}" aria-label="Answer">
  <div class="su-answer-text" aria-live="polite">${id === 'preview' && v.state === 'writing' ? '' : v.state === 'writing' || v.state === 'stopped' ? `<p><b>Yes, you can eat it.</b> Rice is safe for a day in${v.state === 'writing' ? ' <span class="su-ai-caret"></span>' : ''}</p>` : v.state === 'failed' ? '' : A[v.n || 0]}</div>
  <div class="su-answer-note" role="status"><span>${v.state === 'failed' ? 'The kitchen lost the thread. Ask again?' : 'You stopped it here'}</span></div>
  <div class="su-answer-foot">
    <button type="button" class="su-x" data-copy aria-label="Copy the answer">${icon('content_copy')}${icon('check')}</button>${rate('good', 'Good answer', v)}${rate('bad', 'Bad answer', v)}<button type="button" class="su-x" data-again aria-label="Ask again">${icon('replay')}</button>${v.older ? `
    <span class="su-answer-older"><button type="button" class="su-x" data-step="-1" aria-label="The answer before"${v.n ? '' : ' disabled'}>${icon('chevron_left')}</button><span data-roll="${v.n + 1} of 3">${v.n + 1} of 3</span><button type="button" class="su-x" data-step="1" aria-label="The next answer"${v.n === 2 ? ' disabled' : ''}>${icon('chevron_right')}</button></span>` : ''}
  </div>
  <div class="su-answer-why"${v.rate === 'bad' && v.why ? ' data-open' : ''}><div><div class="su-ai-swap"><div data-for="why">What was wrong with it?<div class="su-chips">${[['wrong', 'Not true'], ['long', 'Too long'], ['rude', 'A bit rude']].map(([k, n]) => `<button type="button" class="su-chip" data-size="small" data-why="${k}"><span>${n}</span></button>`).join('')}</div></div><div data-for="thanks" data-off>Thank you. I will tell the chef.</div></div></div></div>
</article>`;
  let shown;
  const page = window.SutraPage({
    base: { n: 0 },
    controls: [{ kind: 'pick', id: 'state', label: 'State', options: ['writing', 'done', 'stopped', 'failed'] }, { kind: 'toggle', id: 'older', label: 'Older answers', value: true }],
    html, code: v => html({ ...v, state: v.state === 'default' ? 'done' : v.state }, 'example'), keep: ['done', 'stopped', 'failed'], own: '.su-answer-text,[data-roll],.su-answer-why',
    start: (root, v) => {
      window.SutraParts.rolls(root);
      const el = root.id === 'live' && root.querySelector('.su-answer');
      if (!el) return;
      const box = el.querySelector('.su-answer-text'), key = `${v.state} ${v.n}`;
      el.querySelectorAll('[data-rate]').forEach(b => b.setAttribute('aria-pressed', b.dataset.rate === v.rate));
      if (el.shown === key) return;
      const first = el.shown === undefined; el.shown = key;
      if (v.state === 'writing') write(el, A[v.n]).then(all => { if (all && page.v.state === 'writing') { el.shown = `done ${page.v.n}`; page.set({ state: 'done' }); } });
      else if (v.state === 'stopped' && box.writing) stop(el);
      else { box.writing?.stop(); el.dataset.state = v.state; if (!first) box.innerHTML = v.state === 'failed' ? '' : v.state === 'stopped' ? '<p><b>Yes, you can eat it.</b> Rice is safe for a day in</p>' : A[v.n]; box.animate([{ opacity: 0 }, { opacity: 1 }], 250); }
    },
    events: { 'answer:again': (e, set, v) => { v.rate = ''; e.target.shown = ''; set({ state: 'writing', n: (v.n + 1) % 3 }); }, 'answer:older': (e, set, v) => { v.rate = ''; set({ state: 'done', n: v.n + e.detail.step }); }, 'answer:rate': (e, set, v) => { v.rate = e.detail.rate; } },
    hero: `<div data-ground="dark" class="mini" style="margin-block:-120px"><div style="width:320px">${html({ state: 'done', n: 1, rate: 'good' })}</div></div>`,
    examples: { all: [['Writing', {}], ['Done', { state: 'done', n: 1, older: false }], ['Stopped', { state: 'stopped', older: false }], ['Failed', { state: 'failed', older: false }]], ways: [['With older answers', { state: 'done', n: 1 }], ['A bad one', { state: 'done', n: 2, older: false, rate: 'bad', why: true }]] },
  });
})();
