(() => {
  const { icon } = window.SutraKit;
  const MINE = [['addSpice', 'kitchen/spice.js:42'], ['cookBiryani', 'kitchen/biryani.js:17'], ['makeDinner', 'dinner.js:8']], FAR = [['Oven.emit', 'node:events:519'], ['Oven.heat', 'oven-core/index.js:203']];
  const line = ([f, at]) => `<li><button type="button" class="su-trace-line" data-at="${at}"><span>${f}</span><span>${at}</span></button></li>`;
  const html = v => `<section class="su-ai su-trace" aria-label="Error">
  <div class="su-ai-top"><span><span class="su-trace-name">TooSpicyError</span><span class="su-trace-says">Can’t add chilli to a dish that is already on fire</span></span><button type="button" class="su-x" data-copy aria-label="Copy the error">${icon('content_copy')}${icon('check')}</button></div>
  <ol>
${MINE.slice(0, v.many || 3).map(l => '    ' + line(l)).join('\n')}${v.far ? `
    <li data-far><button type="button" class="su-trace-line su-trace-more" data-fold aria-expanded="${!!v.open}"><span>2 more from elsewhere</span>${icon('expand_more', 'su-turn')}</button><div class="su-fold"><ol>${FAR.map(line).join('')}</ol></div></li>` : ''}
  </ol>${v.fix ? `
  <div class="su-trace-foot"><button type="button" class="btn" data-type="secondary" data-fix>${icon('sparkles', '')}<span class="lab">Fix it</span></button></div>` : ''}
</section>`;
  window.SutraPage({
    controls: [{ kind: 'toggle', id: 'far', label: 'Other code', value: true }, { kind: 'toggle', id: 'open', label: 'Open', when: v => v.far }, { kind: 'toggle', id: 'fix', label: 'Fix button', value: true }],
    html, events: { 'fold:change': (e, set) => set({ open: e.detail.open }), 'trace:open': e => window.Sutra.say(`This opens ${e.detail.at}`), 'trace:fix': () => window.Sutra.say('This asks the AI to fix it') },
    hero: `<div class="mini" style="margin-block:-120px"><div style="width:350px">${html({ far: true })}</div></div>`,
    examples: { all: [['Folded', { fix: false }], ['Open', { open: true, fix: false }]], ways: [['One line', { many: 1, far: false }]] },
  });
})();
