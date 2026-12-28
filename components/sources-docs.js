(() => {
  const { icon } = window.SutraKit;
  const S = [['F', '#1B7EBB', 'fssai.gov.in', 'How to keep cooked rice'], ['L', '#BE43EF', 'leftoverclub.in', 'Day-old biryani, ranked'], ['A', '#CB5810', 'ashaskitchen.in', 'Water is the secret'], ['R', '#25932A', 'ricelab.org', 'What rice does at night'], ['D', '#1B4AC0', 'devcooks.blog', 'I ate it. I am fine.']];
  const mark = ([l, c]) => `<span class="su-source-mark" style="--mark:${c}" aria-hidden="true">${l}</span>`;
  const html = v => `<section class="su-sources" aria-label="Sources">
  <button type="button" class="su-sources-top" data-fold aria-expanded="${!!v.open}"><span class="su-sources-marks">${S.slice(0, Math.min(3, v.many)).map(mark).join('')}</span><span>${v.many} source${v.many === 1 ? '' : 's'}</span>${icon('expand_more', 'su-icon su-turn')}</button>
  <div class="su-fold"><div><ol>
${S.slice(0, v.many).map(s => `    <li><a class="su-item" href="https://example.com/" target="_blank" rel="noopener">${mark(s)}<span class="su-item-words">${s[3]}<small>${s[2]}</small></span></a></li>`).join('\n')}
  </ol></div></div>
</section>`;
  window.SutraPage({
    controls: [{ kind: 'range', id: 'many', label: 'How many', min: 1, max: 5, value: 3 }, { kind: 'toggle', id: 'open', label: 'Open', value: true }],
    html, events: { 'fold:change': (e, set) => set({ open: e.detail.open }) },
    hero: `<div data-ground="dark" style="width:260px">${html({ many: 1, open: true })}</div>`,
    examples: { all: [['Closed', { open: false }], ['Open', {}]], ways: [['Only one', { many: 1, open: false }]] },
  });
})();
