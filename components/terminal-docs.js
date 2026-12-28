(() => {
  const { icon } = window.SutraKit, { run, stop } = window.SutraTerminal;
  const OK = [['npm install dinner', 'run'], ['added 6 biryanis and 1 raita in 3s', ''], ['npm test', 'run'], ['✓ rice is hot', 'good'], ['✓ raita is cold', 'good'], ['Everything tastes fine.', 'note']], BAD = [['npm run cook', 'run'], ['Heating the oven to 200°', ''], ['Error: the oven is full of pans', 'bad'], ['Take out the pans and try again.', 'note']];
  const badge = (tone, t) => `<span class="su-badge" data-tone="${tone}" role="status"><span>${t}</span></span>`;
  const LINES = v => v.state === 'failed' ? BAD : OK;
  const html = v => `<section class="su-ai su-term"${v.state === 'running' ? ' data-busy' : ''} aria-label="Terminal">
  <div class="su-ai-top">${icon('terminal', '')}<span>Kitchen</span>${v.state === 'running' ? badge('neutral', 'Running') : v.state === 'failed' ? badge('error', 'Failed') : badge('success', 'Done')}</div>
  <div class="su-term-lines" tabindex="0" role="log" aria-label="What it says">${(v.state === 'running' ? OK.slice(0, 3) : LINES(v)).map(([t, k]) => `<p${k ? ` data-kind="${k}"` : ''}>${t}</p>`).join('')}</div>
</section>`;
  const page = window.SutraPage({
    controls: [{ kind: 'pick', id: 'state', label: 'State', options: ['running', 'done', 'failed'] }],
    html, keep: ['done', 'failed'], own: '.su-term-lines',
    start: (root, v) => {
      const el = root.id === 'live' && root.querySelector('.su-term');
      if (!el || el.is === v.state) return;
      el.is = v.state;
      const box = el.querySelector('.su-term-lines');
      box.replaceChildren();
      if (v.state !== 'running') { stop(el); LINES(v).forEach(l => window.SutraTerminal.add(el, ...l)); return; }
      run(el, OK).then(all => { if (all) { el.is = 'done'; page.set({ state: 'done' }); } });
    },
    hero: `<div class="mini" style="margin-block:-120px"><div style="width:340px">${html({ state: 'done' })}</div></div>`,
    examples: { all: [['Running', {}], ['Done', { state: 'done' }], ['Failed', { state: 'failed' }]] },
  });
})();
