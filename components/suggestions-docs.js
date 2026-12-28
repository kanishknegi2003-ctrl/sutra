(() => {
  const { icon, state } = window.SutraKit, { arrow } = window.SutraPrompt;
  const I = [['restaurant', 'Dinner for six', 'One is vegan, one is picky'], ['cash', 'Feed me for ₹150', 'Dignity included'], ['favorite', 'Something like Mum’s', 'She must not find out'], ['two_wheeler', 'Where is my food?', 'And why is it in Goa?']];
  const FEW = ['Something light', 'Under ₹150', 'Cheer me up', 'Same as last Friday'];
  const small = v => `<div class="su-ideas" data-look="small"${v.busy ? ' data-away' : ''} role="group" aria-label="Things to ask">
  <div>
${FEW.map((n, k) => `    <button type="button" class="su-chip" data-size="small"${k ? '' : state(v.state)}><span>${n}</span></button>`).join('\n')}
  </div>
</div>`;
  const ask = v => `<form class="su-ai su-prompt" aria-label="Ask the kitchen"${v.busy ? ' data-busy' : ''}>
  <div class="field" data-text data-many data-max-rows="6"><div class="field-box"><textarea class="field-input" rows="1" aria-label="Your question" placeholder="Ask about dinner"></textarea></div></div>
  <div class="su-prompt-foot"><span class="su-prompt-end"><button class="btn su-prompt-send" data-type="secondary" aria-label="${v.busy ? 'Stop' : 'Send'}">${arrow}</button></span></div>
</form>`;
  const html = v => v.look === 'small' ? `<div class="su-ask">
${small(v)}
${ask(v)}
</div>` : `<section class="su-ideas"${v.look === 'list' ? ' data-look="list"' : ''} aria-label="Things to ask">${v.title ? `
  <h3>What are we eating?</h3>` : ''}
  <div>
${I.slice(0, +v.many || 4).map(([i, n, more], k) => `    <button type="button" class="su-ai su-idea"${k ? '' : state(v.state)}>${icon(i, '')}<span>${n}${v.more ? `<small>${more}</small>` : ''}</span></button>`).join('\n')}
  </div>
</section>`;
  // Stands in for the AI: the row goes away while it answers.
  let clock;
  const answer = set => { set({ busy: true, state: 'default' }); clearTimeout(clock); clock = setTimeout(() => set({ busy: false }), 3000); };
  window.SutraPage({
    controls: [{ kind: 'state', options: ['default', 'hover', 'focused'] }, { kind: 'seg', id: 'look', label: 'Look', options: ['cards', 'list', 'small'] }, { kind: 'toggle', id: 'title', label: 'Title', value: true, when: v => v.look !== 'small' }, { kind: 'toggle', id: 'more', label: 'Second line', value: true, when: v => v.look !== 'small' }],
    html,
    start: root => root.querySelectorAll('.su-prompt .field').forEach(f => { if (!f.field) window.SutraText(f); }),
    events: {
      click: (e, set) => { const b = e.target.closest('.su-idea,.su-chip'); if (!b) return; window.Sutra.say(`This asks “${b.querySelector('span').firstChild.textContent}”`); if (b.matches('.su-chip')) answer(set); },
      'prompt:send': (e, set) => answer(set), 'prompt:stop': (e, set) => { clearTimeout(clock); set({ busy: false }); },
    },
    hero: `<div class="mini" style="margin-block:-120px"><div style="width:360px">${html({ look: 'cards', more: true, many: 2, title: true })}</div></div>`,
    examples: { all: [['Default', { many: 2, title: false }], ['Hover', { many: 2, title: false, state: 'hover' }], ['Focused', { many: 2, title: false, state: 'focused' }]], ways: [['Small, above the prompt input', { look: 'small' }], ['In a list', { look: 'list', title: false, more: false }], ['Only the words', { more: false, title: false }]] },
  });
})();
