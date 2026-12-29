(() => {
  const { icon } = window.SutraKit;
  const NEWS = [['record', 'Aisha made a playlist', 'Songs to avoid emails to'], ['sneakers', 'Your sneakers left the shop', 'They’re faster than you'], ['beach', 'Goa is ₹800 cheaper', 'So is your self-control'], ['biryani', 'Biryani is on its way', 'Act natural'], ['mountains', 'Dev added 41 photos', 'All of the same mountain'], ['chai', 'Chai at five?', 'Meera is asking. Say yes']];
  const FRESH = [['cake', 'It’s somebody’s birthday', 'You have four minutes to remember whose'], ['pizza', 'Half off pizza', 'Science can’t explain it'], ['ramen', 'Your ramen misses you', 'It told us so']];
  const row = ([pic, t, s]) => `<li><button type="button" class="su-item"><img src="../assets/samples/${pic}.svg" alt="" draggable="false"><span class="su-item-words">${t}<small>${s}</small></span></button></li>`;
  const WORDS = { pull: 'Pull for gossip', ready: 'Let go', busy: 'Asking around', done: '1 new thing' };
  const html = v => { const s = v.state && v.state !== 'default' ? v.state : ''; return `<div class="su-pull"${s ? ` data-state="${s}" style="--y:${s === 'pull' ? 36 : 64}px;--p:${s === 'pull' ? .55 : 1}"` : ''} data-words="${Object.values(WORDS).join(', ')}">
  <button type="button" class="btn" data-type="secondary" data-size="sm"><span class="lab">Refresh</span></button>
  <div class="su-pull-mark">
    <span class="su-pull-ring"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.5" pathLength="100"/><circle cx="12" cy="12" r="10.5" pathLength="100"/></svg>${icon('arrow_down', 'su-pull-way')}${icon('check', 'su-pull-tick')}</span>
    <span class="su-pull-words">${WORDS[s] || WORDS.pull}</span>
  </div>
  <div class="su-pull-list">
    <ul class="su-list" data-plain>
      ${NEWS.map(row).join('\n      ')}
    </ul>
  </div>
</div>`; };
  const phone = v => `<div class="phone"><div class="phone-in">${html(v)}</div></div>`, short = v => `<div class="pull-short">${html(v)}</div>`;
  let n = 0;
  window.SutraPage({
    controls: [{ kind: 'state', options: ['default', 'pull', 'ready', 'busy', 'done'] }],
    html: (v, id) => id === 'preview' ? phone(v) : short(v), code: v => html({ ...v, state: 'default' }), own: '.su-pull-list',
    // The list on this page makes up its own news.
    start: root => { if (root.id === 'live') root.querySelectorAll('.su-pull').forEach(el => window.SutraPull(el)); },
    events: { 'pull:refresh': e => { const el = e.target; setTimeout(() => {
      if (!el.isConnected) return;
      const list = el.querySelector('.su-list'), hold = document.createElement('ul');
      hold.innerHTML = row(FRESH[n++ % FRESH.length]);
      const li = hold.firstElementChild;
      list.prepend(li);
      li.animate([{ height: '0px', opacity: 0, overflow: 'hidden' }, { height: `${li.offsetHeight}px`, opacity: 1, overflow: 'hidden' }], { duration: 300, easing: 'cubic-bezier(.3,.9,.3,1)' });
      if (list.children.length > 9) list.lastElementChild.remove();
      el.pull.done();
    }, 1500); } },
    hero: `<div class="pull-short" style="width:280px;height:190px">${html({ state: 'ready' })}</div>`,
    examples: { all: [['Pulling', { state: 'pull' }], ['Enough, let go', { state: 'ready' }], ['Fetching', { state: 'busy' }], ['Done', { state: 'done' }]] },
  });
})();
