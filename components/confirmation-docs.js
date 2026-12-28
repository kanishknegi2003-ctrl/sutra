(() => {
  const { icon } = window.SutraKit;
  const BOX = '<span class="tick-box"><svg viewBox="0 0 20 20" aria-hidden="true"><path class="yes" pathLength="1" d="m5 10.5 3.5 3.5L15 6.5"/></svg></span>';
  const K = { pay: ['shopping_bag', 'Order dinner for six?', 'This spends your money', [['Where', 'Biryani House'], ['Pays with', 'UPI, asha@okbank'], ['Total', '₹840']], 'Don’t ask again under ₹500', 'Allow'], delete: ['delete', 'Delete your diet plan?', 'This can’t be undone', [['File', 'new-me.pdf'], ['Opened', 'Once, in January']], '', 'Delete'] };
  const html = v => { const [pic, title, why, rows, always, yes] = K[v.type], s = v.state, say = (k, t) => `<small data-for="${k}"${k === s ? '' : ' data-off'}>${t}</small>`; return `<section class="su-ai su-confirm" data-plain data-state="${s}"${v.type === 'delete' ? ' data-tone="error"' : ''} role="group" aria-label="${title}">
  <div class="su-ai-top"><span class="su-confirm-icon" aria-hidden="true">${icon(pic, 'su-icon" data-ask="')}${icon('check', 'su-icon" data-yes="')}${icon('close', 'su-icon" data-no="')}</span><span>${title}<span class="su-ai-swap" role="status">${say('asking', why)}${say('allowed', 'You said yes')}${say('refused', 'You said no')}</span></span><button type="button" class="btn" data-type="primary" data-size="sm" data-undo><span class="lab">Undo</span></button></div>
  <div class="su-confirm-more"><div>
    <dl>${rows.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>${always && v.always ? `
    <div class="field"><label class="tick"><input type="checkbox">${BOX}<span class="tick-text">${always}</span></label></div>` : ''}
    <div class="su-confirm-foot"><button type="button" class="btn" data-type="${v.type === 'delete' ? 'error' : 'secondary'}" data-size="sm" data-allow><span class="lab">${yes}</span></button><button type="button" class="btn" data-type="primary" data-size="sm" data-refuse><span class="lab">No</span></button></div>
  </div></div>
</section>`; };
  window.SutraPage({
    controls: [{ kind: 'pick', id: 'type', label: 'What it wants', options: ['pay', 'delete'] }, { kind: 'pick', id: 'state', label: 'State', options: ['asking', 'allowed', 'refused'] }, { kind: 'toggle', id: 'always', label: 'Don’t ask again', value: true, when: v => v.type === 'pay' }],
    html, keep: ['asking', 'allowed', 'refused'],
    events: { 'confirm:answer': (e, set) => { const state = e.detail.allow ? 'allowed' : 'refused'; setTimeout(() => set({ state })); }, 'confirm:undo': (e, set) => setTimeout(() => set({ state: 'asking' })) },
    hero: `<div data-ground="dark"><div style="width:250px">${html({ type: 'pay', state: 'asking' })}</div></div>`,
    examples: { all: [['Asking', { always: false }], ['Allowed', { state: 'allowed' }], ['Refused', { state: 'refused' }]], ways: [['Can’t be undone', { type: 'delete' }], ['With “Don’t ask again”', {}]] },
  });
})();
