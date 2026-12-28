(() => {
  const { icon, state } = window.SutraKit, { say, done } = window.SutraReasoning;
  const T = ['You said “something light”', 'You also said “butter chicken”', 'Comparing 14 butter chickens', 'One of them comes with a salad', 'The salad makes it light'];
  const html = v => { const busy = v.is === 'thinking'; return `<div class="su-reasoning"${busy ? ' data-busy' : ''}>
  <button type="button" class="su-reasoning-top" data-fold aria-expanded="${!!v.open}"${state(v.state)}>${icon('sparkles')}<span class="su-reasoning-now" role="status"><span${busy ? ' class="su-ai-shine"' : ''}>${busy ? T[v.n - 1] : 'Thought for 8 seconds'}</span></span>${icon('expand_more', 'su-icon su-turn')}</button>
  <div class="su-fold"><ol class="su-reasoning-list">
${T.slice(0, busy ? v.n : 5).map(t => `    <li>${t}</li>`).join('\n')}
  </ol></div>
</div>`; };
  const page = window.SutraPage({
    base: { n: 1 },
    controls: [{ kind: 'pick', id: 'is', label: 'The AI', options: ['thinking', 'done'] }, { kind: 'state', options: ['default', 'hover', 'focused'] }, { kind: 'toggle', id: 'open', label: 'Open', value: true }],
    html, keep: [], own: '.su-reasoning-now,.su-reasoning-list',
    start: (root, v) => { const el = root.id === 'live' && root.querySelector('.su-reasoning'); if (!el) return; if (el.is && el.is !== v.is) { if (v.is === 'done') { T.slice(el.querySelectorAll('li').length).forEach(t => say(el, t)); done(el, 'Thought for 8 seconds'); } else { v.n = 1; el.querySelector('ol').replaceChildren(); say(el, T[0]); } } el.is = v.is; },
    events: { 'fold:change': (e, set) => set({ open: e.detail.open, state: 'default' }) },
    hero: `<div data-ground="dark" style="width:280px">${html({ is: 'thinking', n: 3, open: true })}</div>`,
    examples: { all: [['Thinking', { n: 3, open: false }], ['Done', { is: 'done', open: false }], ['Hover', { is: 'done', open: false, state: 'hover' }], ['Focused', { is: 'done', open: false, state: 'focused' }]], ways: [['Open while it thinks', { n: 3 }], ['Open when it is done', { is: 'done' }]] },
  });
  setInterval(() => { const v = page.v, el = document.querySelector('#live .su-reasoning'); if (!el || v.is !== 'thinking') return; if (v.n < T.length) say(el, T[v.n++]); else page.set({ is: 'done' }); }, 1900);
})();
