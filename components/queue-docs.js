(() => {
  const { row, add, next } = window.SutraQueue;
  const Q = ['Add more raita', 'And a spoon this time', 'What goes with regret?'];
  const html = v => `<section class="su-queue" aria-label="What comes next">
  <div class="su-queue-top"><span>Up next</span><small role="status" data-count>${v.n ? `${v.n} waiting` : 'Nothing waiting'}</small></div>
  <ol>
${Q.slice(0, v.n).map(t => '    ' + row(t)).join('\n')}
  </ol>
</section>`;
  const page = window.SutraPage({
    controls: [{ kind: 'range', id: 'n', label: 'How many', min: 0, max: 3, value: 3 }, { kind: 'text', id: 'more', label: 'Ask something else', max: 60, hint: 'Press Enter to add it' }],
    html, own: '.su-queue ol', start: (root, v) => root.querySelectorAll('.su-queue').forEach(el => { if (el.n !== v.n && el.closest('#live')) { if (el.n !== undefined) el.querySelector('ol').innerHTML = Q.slice(0, v.n).map(row).join(''); el.n = v.n; } el.querySelector('[data-count]').textContent = (n => n ? `${n} waiting` : 'Nothing waiting')(el.querySelectorAll('li:not([inert])').length); }),
    hero: `<div data-ground="dark"><div style="width:260px">${html({ n: 3 })}</div></div>`,
    examples: { all: [['Three waiting', { n: 3 }], ['One waiting', { n: 1 }], ['Nothing waiting', { n: 0 }]] },
  });
  document.querySelector('#more')?.addEventListener('keydown', e => { const t = e.target.value.trim(); if (e.key === 'Enter' && t) { e.target.value = ''; add(document.querySelector('#live .su-queue'), t); } });
  // The AI takes the first one every now and then.
  let busy = false;
  document.addEventListener('queue:change', () => { busy = true; });
  setInterval(() => { const el = document.querySelector('#live .su-queue'); if (el && !busy && !el.matches(':hover,:focus-within') && page.v.auto) next(el); busy = false; }, 5000);
})();
