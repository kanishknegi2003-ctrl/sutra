(() => {
  const { icon } = window.SutraKit;
  const mark = (v, name = 'Before the onions') => { const r = v.state === 'restored'; return `<div class="su-checkpoint" data-id="onions"${r ? ' data-state="restored"' : ''} role="group" aria-label="Checkpoint: ${name}"><span class="su-checkpoint-in">${icon('flag', '')}<span>${name}</span><button type="button" class="btn" data-type="primary" data-size="sm"><span class="lab su-ai-swap"><span data-for="now"${r ? ' data-off' : ''}>Go back</span><span data-for="restored"${r ? '' : ' data-off'}>Undo</span></span></button></span></div>`; };
  const msg = (text, mine, un) => window.SutraChat.message({ text, mine, time: '1:19 am', state: 'read' }).replace('class="su-msg"', `class="su-msg"${un ? ' data-undone inert' : ''}`);
  const html = v => { const un = v.state === 'restored'; return `<div>
  ${msg('Make me a soup recipe', true)}
  ${msg('Tomatoes, water, patience.')}
  ${mark(v)}
  ${msg('Add twelve onions', true, un)}
  ${msg('Are you all right?', false, un)}
</div>`; };
  window.SutraPage({
    controls: [{ kind: 'pick', id: 'state', label: 'State', options: ['default', 'restored'] }],
    html, code: v => mark(v), keep: ['restored'],
    events: { 'checkpoint:restore': (e, set) => { const state = e.detail.back ? 'restored' : 'default'; setTimeout(() => set({ state })); } },
    hero: `<div data-ground="dark" style="width:290px">${mark({})}</div>`,
    examples: { all: [['Default', mark({})], ['Restored', mark({ state: 'restored' })]], ways: [['In a conversation', { state: 'restored' }]] },
  });
})();
