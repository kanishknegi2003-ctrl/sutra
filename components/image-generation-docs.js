(() => {
  const { icon } = window.SutraKit;
  const SAY = p => p < 25 ? 'Finding a big enough plate' : p < 50 ? 'Painting every grain of rice' : p < 75 ? 'Adding too much raita' : 'Wiping the edge of the plate';
  const html = v => { const p = v.state === 'done' ? 100 : v.state === 'waiting' ? 0 : v.p; return `<figure class="su-picture" data-state="${v.state}" style="--made:${p / 100};--ratio:${v.ratio || '4/3'}">
  <div class="su-picture-in">
  <img src="../assets/samples/${v.pic || 'biryani'}.svg" alt="${v.state === 'done' ? 'A plate of biryani, painted by the AI' : ''}">
  <span class="su-picture-dots" aria-hidden="true"></span>
  <div class="su-picture-acts"><button type="button" class="su-x" data-again aria-label="Make another one">${icon('replay')}</button><button type="button" class="su-x" data-share aria-label="Share it">${icon('share')}</button></div>
  <div class="su-picture-sad"><span>The paint ran out</span><button type="button" class="btn" data-type="primary" data-size="sm" data-again><span class="lab">Try again</span></button></div>
  </div>
  <figcaption class="su-picture-note"><span>${{ waiting: 'Waiting for a clean brush', done: 'Dinner, but prettier', failed: 'It was going so well' }[v.state] || SAY(p)}</span><span data-roll="${p}%">${p}%</span></figcaption>
</figure>`; };
  const page = window.SutraPage({
    controls: [{ kind: 'pick', id: 'state', label: 'State', options: ['waiting', 'making', 'done', 'failed'], value: 'making' }, { kind: 'pick', id: 'ratio', label: 'Ratio', options: ['4/3', '1/1', '16/9'] }, { kind: 'range', id: 'p', label: 'How far', min: 0, max: 100, step: 1, value: 12, when: v => v.state === 'making' }],
    html, keep: ['waiting', 'making', 'done', 'failed'], own: '[data-roll]', start: r => window.SutraParts.rolls(r),
    events: { click: (e, set) => { if (e.target.closest('[data-again]')) set({ state: 'making', p: 0 }); if (e.target.closest('[data-share]')) window.Sutra.say('This shares the picture'); } },
    hero: `<div class="mini" data-ground="dark" style="margin-block:-60px"><div style="width:240px">${html({ state: 'making', p: 62 })}</div></div>`,
    examples: { all: [['Waiting', { state: 'waiting' }], ['Making', { p: 45 }], ['Done', { state: 'done' }], ['Failed', { state: 'failed' }]], ways: [['Square', { ratio: '1/1', p: 70, pic: 'ramen' }], ['Wide', { ratio: '16/9', state: 'done', pic: 'pizza' }]] },
  });
  setInterval(() => { const v = page.v; if (v.state !== 'making' || !document.querySelector('#live .su-picture') || document.querySelector('#p:active')) return; if (v.p >= 100) page.set({ state: 'done' }); else page.set({ p: Math.min(100, v.p + 7) }); }, 700);
})();
