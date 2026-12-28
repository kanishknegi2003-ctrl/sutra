(() => {
  const { icon, state } = window.SutraKit;
  const FOOD = [['Pizza', 'pizza'], ['Burger', 'burger'], ['Biryani', 'biryani'], ['Ramen', 'ramen'], ['Cake', 'cake'], ['Chai', 'chai']];
  const one = (v, [name, file] = FOOD[['pizza', 'burger', 'biryani', 'ramen', 'cake', 'chai'].indexOf(v.dish || 'pizza')], on = v.state === 'chosen' || v.picked) => { const s = v.state || 'default'; return `<div class="su-thumb"${v.size && v.size !== 'medium' ? ` data-size="${v.size}"` : ''}${v.ratio && v.ratio !== '1:1' ? ` data-ratio="${v.ratio.replace(':', '/')}"` : ''}${['loading', 'failed'].includes(s) ? ` data-state="${s}"` : state(s)}${v.remove ? ' data-closable' : ''}>
  <div class="su-thumb-pic"><img src="../assets/samples/${file}.svg" alt=""><div class="su-thumb-note">${icon('broken_image', '')}<span>No picture</span></div></div>
  <input type="checkbox" aria-label="${name}"${on ? ' checked' : ''}${s === 'disabled' ? ' disabled' : ''}>
  <span class="su-thumb-tick">${icon('check', '')}</span>${v.video ? `\n  <span class="su-thumb-play">${icon('play_arrow', '')}</span><span class="su-thumb-time">0:42</span>` : ''}${v.remove ? `\n  <button type="button" class="su-x" data-close aria-label="Remove ${name}">${icon('close', '')}</button>` : ''}
</div>`; };
  const row = (list, patch) => `<div class="su-thumbs">${list.map((p, i) => one({ ...patch, ...p }, FOOD[p.f ?? i])).join('')}</div>`;
  let back;
  const page = window.SutraPage({
    controls: [
      { kind: 'state', options: ['default', 'hover', 'chosen', 'focused', 'loading', 'failed', 'disabled'] },
      { kind: 'seg', id: 'size', label: 'Size', options: ['small', 'medium', 'large'], value: 'large' }, { kind: 'seg', id: 'ratio', label: 'Shape', options: ['1:1', '4:3', '16:9', '3:4'], value: '4:3' },
      { kind: 'pick', id: 'dish', label: 'Picture', options: FOOD.map(f => f[1]) },
      { kind: 'toggle', id: 'video', label: 'Video' }, { kind: 'toggle', id: 'remove', label: 'Remove' },
    ],
    html: v => one(v), keep: ['chosen', 'loading', 'failed', 'disabled'],
    events: { change: (e, set) => set({ state: e.target.checked ? 'chosen' : 'default' }), 'su:close': () => { clearTimeout(back); back = setTimeout(() => page.render(), 1500); } },
    hero: row([{ picked: true }, {}, { f: 4 }], { size: 'medium' }),
    examples: {
      all: [['Default', { state: 'default' }], ['Hover', { state: 'hover' }], ['Chosen', { state: 'chosen' }], ['Focused', { state: 'focused' }], ['Loading', { state: 'loading' }], ['Didn’t load', { state: 'failed' }], ['Disabled', { state: 'disabled' }]],
      ways: [['Pick your cravings', row([{ picked: true }, {}, { picked: true }, {}, {}, {}])], ['Photos for a review', row([{ remove: true }, { remove: true, f: 5 }, { remove: true, f: 3 }])], ['Video', row([{ video: true, ratio: '16:9', size: 'large', f: 3 }])], ['Four shapes', row([{ size: 'medium' }, { ratio: '4:3' }, { ratio: '16:9' }, { ratio: '3:4' }])], ['Three sizes', row([{ size: 'small' }, { size: 'medium' }, { size: 'large' }])]],
    },
  });
})();
