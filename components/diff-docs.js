(() => {
  const { icon } = window.SutraKit;
  const P = ['Dear neighbour, ', ['we would like to inform you', 'just so you know'], ' that your cat ', ['has been observed eating', 'ate'], ' our biryani. ', ['Compensation is expected.', 'Come over, there is more.']];
  const html = v => { let k = 0; const n = 3, left = v.is ? 0 : n; return `<section class="su-ai su-changes" aria-label="Changes to your message">
  <p class="su-changes-text">${P.map(p => typeof p === 'string' ? p : `<span class="su-change" role="button" tabindex="${v.is ? -1 : 0}"${v.is ? ` data-is="${v.is}"` : ''} aria-current="${!k++ && !v.is}"><del>${p[0]}</del> <ins>${p[1]}</ins></span>`).join('')}</p>
  <div class="su-changes-foot"><div class="su-ai-swap">
    <div data-for="open"${left ? '' : ' data-off'}><button type="button" class="su-x" data-step="-1" aria-label="The change before">${icon('chevron_left')}</button><span data-roll="1 of 3">1 of 3</span><button type="button" class="su-x" data-step="1" aria-label="The next change">${icon('chevron_right')}</button><button type="button" class="btn su-push" data-type="primary" data-size="sm" data-no><span class="lab">No</span></button><button type="button" class="btn" data-type="secondary" data-size="sm" data-yes><span class="lab">Yes</span></button>${v.every ? '<button type="button" class="btn" data-type="secondary" data-size="sm" data-all><span class="lab">Yes to all</span></button>' : ''}</div>
    <div data-for="done"${left ? ' data-off' : ''}><small role="status">All done. The cat agrees.</small><button type="button" class="btn su-push" data-type="primary" data-size="sm" data-back><span class="lab">Start over</span></button></div>
  </div></div>
</section>`; };
  window.SutraPage({
    controls: [{ kind: 'toggle', id: 'every', label: 'Yes to all', value: true }],
    html, own: '.su-changes-text,.su-changes-foot [data-roll]',
    start: root => window.SutraParts.rolls(root),
    hero: `<div class="mini" style="margin-block:-120px"><div style="width:340px">${html({})}</div></div>`,
    examples: { all: [['Suggested', { every: false }], ['Accepted', { every: false, is: 'yes' }], ['Turned down', { every: false, is: 'no' }]] },
  });
})();
