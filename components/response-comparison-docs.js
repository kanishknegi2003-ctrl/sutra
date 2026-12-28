(() => {
  const { state } = window.SutraKit;
  const A = ['Order the biryani. It feeds six, costs ₹840 and nobody has ever been sad about biryani.', 'You could cook. You have rice, one egg and four hours. You also have a phone. Order the biryani.'];
  const html = (v, id) => `<fieldset class="su-compare">
  <legend>Which one is better?</legend>
  <div class="su-compare-two">
${A.map((t, i) => `    <label class="su-ai su-pick su-compare-one"${i ? '' : state(v.state)}><input type="radio" name="${id}-best" value="${'ab'[i]}"${v.at === 'ab'[i] ? ' checked' : ''}><span>Answer ${i + 1}<span class="radio-dot"></span></span><p>${t}</p></label>`).join('\n')}
  </div>${v.same ? `
  <div class="su-compare-foot"><label class="su-chip"><input type="radio" name="${id}-best" value="same"${v.at === 'same' ? ' checked' : ''}><span>Both are good</span></label><label class="su-chip"><input type="radio" name="${id}-best" value="none"${v.at === 'none' ? ' checked' : ''}><span>Both are bad</span></label></div>` : ''}
</fieldset>`;
  window.SutraPage({
    base: { at: '' },
    controls: [{ kind: 'state', options: ['default', 'hover'] }, { kind: 'toggle', id: 'same', label: 'Both', value: true }],
    html, events: { change: (e, set) => set({ at: e.target.value }) },
    hero: `<div class="mini" style="margin-block:-160px"><div style="width:360px">${html({ at: 'a' }, 'hero')}</div></div>`,
    examples: { all: [['Not chosen', { same: false }], ['Hover', { same: false, state: 'hover' }], ['Chosen', { same: false, at: 'a' }]], ways: [['With “both”', { at: 'same' }]] },
  });
})();
