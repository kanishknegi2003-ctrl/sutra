(() => {
  const { icon } = window.SutraKit, { mark } = window.SutraAI;
  const OUT = { done: '{ "name": "Biryani House",\n  "stars": 4.6, "open": true }', failed: 'The kitchen didn’t answer in 10 seconds' };
  const html = v => { const s = v.state; return `<section class="su-ai su-tool" data-plain data-state="${s}" aria-label="Tool: find_biryani">
  <button type="button" class="su-item" data-fold aria-expanded="${!!v.open}">${mark()}<span class="su-item-words su-tool-name">find_biryani</span><span class="su-item-end" role="status">${{ waiting: 'Waiting', running: 'Running', done: '0.8s', failed: 'Failed' }[s]}${icon('expand_more', 'su-turn')}</span></button>
  <div class="su-fold"><div><div class="su-tool-in">
    <div><h4>What it sent</h4><pre><i>near:</i> "Church Street"
<i>spicy:</i> true</pre></div>${OUT[s] ? `
    <div><h4>What came back</h4><pre>${OUT[s]}</pre></div>` : ''}
  </div></div></div>
</section>`; };
  window.SutraPage({
    controls: [{ kind: 'pick', id: 'state', label: 'State', options: ['waiting', 'running', 'done', 'failed'], value: 'done' }, { kind: 'toggle', id: 'open', label: 'Open', value: true }],
    html, keep: ['waiting', 'running', 'done', 'failed'], events: { 'fold:change': (e, set) => set({ open: e.detail.open }) },
    hero: `<div class="mini" style="margin-block:-80px"><div style="width:320px">${html({ state: 'done', open: true })}</div></div>`,
    examples: { all: ['waiting', 'running', 'done', 'failed'].map(state => [state[0].toUpperCase() + state.slice(1), { state, open: false }]), ways: [['What it sent and got', { state: 'done' }], ['Why it failed', { state: 'failed' }]] },
  });
})();
