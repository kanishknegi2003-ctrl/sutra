(() => {
  const { icon, state } = window.SutraKit;
  const WAYS = [['upi', 'smartphone', 'UPI', 'asha@okbank'], ['card', 'credit_card', 'Card ending in 4242', 'Your bank is watching'], ['wallet', 'wallet', 'Wallet', '₹84 left. Be brave.'], ['bank', 'bank', 'Net banking', 'The bank is asleep until 6 am', true], ['cash', 'cash', 'Cash on delivery', 'Exact change makes friends']];
  const way = (v, id, [key, pic, name, more, off], first) => { const no = v.state === 'disabled' || (off && v.asleep), on = v.at === key && !(v.state === 'error'); return `    <div class="su-pay-way"><label class="su-pick"${first && ['hover', 'focused'].includes(v.state) ? state(v.state) : ''}><input type="radio" name="${id}" value="${key}"${on ? ' checked' : ''}${no ? ' disabled' : ''}><span class="su-pick-pic">${icon(pic, '')}</span><span class="radio-text">${name}${v.more ? `<small>${off && !v.asleep ? 'All the big ones' : more}</small>` : ''}</span><span class="radio-dot"></span></label>${key === 'card' ? `
      <div class="su-fold"><div><div class="su-pay-more"><div class="field" data-text><div class="field-box"><input class="field-input" type="text" inputmode="numeric" maxlength="3" placeholder="CVV" aria-label="CVV" autocomplete="cc-csc"></div></div><span>The 3 digits on the back</span></div></div></div>` : ''}</div>`; };
  const html = (v, id) => `<div class="field su-pay" data-radios data-required${v.state === 'disabled' ? ' data-disabled' : ''}>
  <span class="field-label" id="${id}-label">How would you like to pay?</span>
  <div class="radios" role="radiogroup" aria-labelledby="${id}-label"${v.state === 'error' ? ' aria-invalid="true"' : ''}>
${WAYS.slice(0, v.many || 5).map((w, i) => way(v, id, w, !i)).join('\n')}${v.add ? `
    <button type="button" class="su-pay-way su-pay-add" data-add${v.state === 'disabled' ? ' disabled' : ''}><span class="su-pick-pic">${icon('add', '')}</span><span>Add a new card</span></button>` : ''}
  </div>
  <div class="field-foot"><span class="field-help" id="${id}-help">We never keep your CVV</span><span class="field-error" id="${id}-error">${icon('info', '')}Pick one. The food can’t pay for itself.</span></div>
</div>`;
  const few = { many: 2, add: false };
  window.SutraPage({
    base: { at: 'card' },
    controls: [
      { kind: 'state', options: ['default', 'hover', 'focused', 'error', 'disabled'] },
      { kind: 'toggle', id: 'more', label: 'Second line', value: true }, { kind: 'toggle', id: 'asleep', label: 'Bank asleep', value: true }, { kind: 'toggle', id: 'add', label: 'Add a card', value: true },
    ],
    html, start: root => root.querySelectorAll('.su-pay').forEach(el => { if (!el.field) window.SutraRadios(el); }),
    events: { 'radios:change': (e, set, v) => { if (e.detail.value !== v.at || v.state !== 'default') set({ at: e.detail.value, state: 'default' }); }, click: e => { if (e.target.closest('[data-add]')) window.Sutra.say('This opens a page to add a card'); } },
    hero: `<div class="mini" style="margin-block:-120px"><div style="width:300px" data-ground="dark">${html({ state: 'default', at: 'upi', many: 3, more: true }, 'hero')}</div></div>`,
    examples: {
      all: [['Chosen', { ...few, at: 'upi' }], ['Hover', { ...few, at: '', state: 'hover' }], ['Focused', { ...few, at: '', state: 'focused' }], ['Error', { ...few, state: 'error' }], ['Disabled', { ...few, at: 'upi', state: 'disabled' }]],
      ways: [['A card needs its CVV', { ...few, at: 'card' }], ['One that doesn’t work now', { many: 4, at: 'wallet', add: false }], ['Only names', { many: 3, at: 'upi', more: false }]],
    },
  });
})();
