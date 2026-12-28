(() => {
  const { escape: x } = window.SutraKit, { show } = window.SutraGhost;
  const KNOWN = ['Please make it extra spicy', 'No onions, I have a date', 'Leave it with the neighbour who smiles', 'Extra raita and no questions', 'Can you cut the pizza into 7 slices?', 'The bell is broken, please sing'];
  // Stands in for the AI: the rest of a sentence it knows, or a friendly end.
  const rest = t => { const k = KNOWN.find(s => s.toLowerCase().startsWith(t.toLowerCase()) && s.length > t.length); return k ? k.slice(t.length) : /\s$/.test(t) ? 'and extra raita' : t.length > 4 && !/[.!?]$/.test(t) ? ', please' : ''; };
  const html = (v, id) => { const err = v.state === 'error'; return `<div class="field su-ghost" data-text${v.typed ? ' data-ghost' : ''}${v.state === 'focused' ? ' data-state="focused"' : ''}>
  <label class="field-label" for="${id}-note">${x(v.label)}</label>
  <div class="field-box"><span class="su-ghost-rest" aria-hidden="true">${v.typed ? `<i>${x(v.typed)}</i>${x(v.rest)}` : ''}</span><input class="field-input" id="${id}-note" type="text" autocomplete="off" placeholder="Start with “No”"${v.typed ? ` value="${x(v.typed)}"` : ''}${v.state === 'disabled' ? ' disabled' : ''}><button type="button" class="su-ghost-key" tabindex="-1" aria-label="Use the suggestion">Tab</button></div>
  <div class="field-foot"><span class="field-help">${x(v.help)}</span></div>
  <span class="su-hide" role="status"></span>
</div>`; };
  window.SutraPage({
    controls: [{ kind: 'state', options: ['default', 'focused', 'disabled'] }, { kind: 'text', id: 'label', label: 'Label', hint: 'Note for the kitchen' }, { kind: 'text', id: 'help', label: 'Help text', hint: 'Tab finishes your sentence' }],
    html, keep: ['disabled'], own: '.su-ghost-rest,[role=status]',
    start: root => root.querySelectorAll('.su-ghost').forEach(f => { if (!f.field) window.SutraText(f); }),
    events: { 'ghost:ask': e => { const el = e.target, value = e.detail.value; setTimeout(() => show(el, rest(value), { for: value }), 150); } },
    hero: `<div data-ground="dark">${html({ label: 'Note for the kitchen', typed: 'No onions', rest: ', I have a date', help: 'Tab finishes your sentence' }, 'hero')}</div>`,
    examples: { all: [['Empty', {}], ['With a suggestion', { typed: 'No onions', rest: ', I have a date' }], ['Disabled', { state: 'disabled' }]] , ways: [['For an address', { label: 'How do we find you?', typed: 'Behind the', rest: ' blue gate', help: 'We know your street already' }], ['For a review', { label: 'How was it?', typed: 'I cried', rest: ', in a good way', help: 'The chef reads all of them' }]] },
  });
})();
