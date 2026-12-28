(() => {
  const { icon } = window.SutraKit;
  const M = [['snack', 'Sutra Snack', 'Quick answers, few crumbs', 3, 1], ['meal', 'Sutra Meal', 'Good at almost everything', 2, 2], ['feast', 'Sutra Feast', 'Thinks long. Brings dessert.', 1, 3], ['gran', 'Sutra Gran', 'Only for members. Knows best.', 1, 3, true]];
  const bars = n => [1, 2, 3].map(i => `<i${i <= n ? ' data-on' : ''}></i>`).join('');
  const list = (v, id, pop) => `<div class="su-model-list"${pop ? ' popover' : ''}>
    <div role="radiogroup" aria-label="Which AI answers">
${M.map(([k, n, more, fast, wise, off]) => `      <label class="su-item su-pick"${v.at === k && v.state && v.state !== 'default' ? ` data-state="${v.state}"` : ''}><input type="radio" name="${id}-model" value="${k}"${v.at === k ? ' checked' : ''}${off ? ' disabled' : ''}><span class="su-item-words"><span data-name>${n}</span><small>${more}</small>${v.how ? `<span class="su-model-how"><span>Fast ${bars(fast)}</span><span>Clever ${bars(wise)}</span></span>` : ''}</span><span class="radio-dot"></span></label>`).join('\n')}
    </div>
  </div>`;
  const button = (v, open) => `<button type="button" class="btn" data-type="${v.type}" data-size="${v.size}" aria-haspopup="true" aria-expanded="${!!open}">${icon('sparkles', '')}<span class="lab">${M.find(m => m[0] === v.at)[1]}</span>${icon('expand_more', 'su-turn')}</button>`;
  const html = (v, id) => `<div class="su-model">
  ${button(v)}
  ${list(v, id, true)}
</div>`;
  const plain = { at: 'meal', type: 'primary', size: 'md', how: true };
  window.SutraPage({
    base: { at: 'meal' },
    controls: [{ kind: 'pick', id: 'type', label: 'Button', options: ['primary', 'secondary', 'outline'] }, { kind: 'seg', id: 'size', label: 'Size', options: ['sm', 'md', 'lg'], value: 'md' }, { kind: 'toggle', id: 'how', label: 'Fast and clever', value: true }],
    html, events: { 'model:change': (e, set) => set({ at: e.detail.value }) },
    hero: `<div class="mini" style="margin-block:-120px"><div style="width:min(320px,calc(100vw - 16px))">${list({ ...plain, how: false }, 'hero')}</div></div>`,
    examples: { all: [['Closed', `<div class="su-model">${button(plain)}</div>`], ['Open', list(plain, 'open')]], ways: [['Small, in a bar', `<div class="su-model">${button({ ...plain, size: 'sm', at: 'snack' })}</div>`], ['Only the names', list({ ...plain, how: false }, 'names')]] },
  });
})();
