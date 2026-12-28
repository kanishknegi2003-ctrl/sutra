(() => {
  const line = (w, s = 'line') => `<span class="su-bone" data-shape="${s}" style="width:${w}%"></span>`, bone = '<span class="su-bone"></span>', pic = n => `<img src="../assets/samples/${n}.svg" alt="">`;
  const FOOD = [['burger', 'Double trouble burger', 'Bring napkins'], ['ramen', 'Midnight ramen', 'Slurping allowed'], ['cake', 'Emergency cake', 'No questions asked']];
  const SET = {
    text: ['<div class="eg">' + line(100) + line(92) + line(60) + '</div>', '<p class="eg">Our chef has gone to argue with a tomato supplier. Dinner will be along shortly.</p>'],
    card: [`<div class="eg eg-card"><div class="eg-pic">${bone}</div><div>${line(62)}${line(44, 'small')}</div></div>`, `<div class="eg eg-card"><div class="eg-pic">${pic('biryani')}</div><div>Biryani Before Bed<small>25 min, ₹400 for two</small></div></div>`],
    list: ['<div class="eg">' + [70, 54, 62].map(w => `<div class="eg-row"><div class="eg-small">${bone}</div><div>${line(w)}${line(w - 24, 'small')}</div></div>`).join('') + '</div>', '<div class="eg">' + FOOD.map(([i, a, b]) => `<div class="eg-row"><div class="eg-small">${pic(i)}</div><div>${a}<small>${b}</small></div></div>`).join('') + '</div>'],
    profile: [`<div class="eg eg-row wide"><div class="eg-face">${bone}</div><div>${line(56)}${line(38, 'small')}</div></div>`, `<div class="eg eg-row wide"><div class="eg-face">${pic('face-2')}</div><div>Meera<small>212 orders, zero regrets</small></div></div>`],
  };
  const html = v => `<div class="su-load" aria-busy="${!v.loaded}"${v.look === 'shine' ? '' : ` data-look="${v.look}"`}>
  <div class="su-bones" aria-hidden="true">${SET[v.type][0]}</div>
  <div>${SET[v.type][1]}</div>
</div>`;
  const plain = v => `<div class="su-load" aria-busy="${!v.loaded}"${v.look === 'shine' ? '' : ` data-look="${v.look}"`}>
  <div class="su-bones" aria-hidden="true">
    ${v.type === 'profile' ? '<span class="su-bone" data-shape="round" style="width:56px;height:56px"></span>\n    ' : ''}<span class="su-bone" data-shape="line" style="width:62%"></span>
    <span class="su-bone" data-shape="small" style="width:44%"></span>
  </div>
  <div>The real thing goes here</div>
</div>`;
  window.SutraPage({
    controls: [
      { kind: 'pick', id: 'type', label: 'Type', options: ['card', 'list', 'profile', 'text'] },
      { kind: 'seg', id: 'look', label: 'Movement', options: ['shine', 'pulse', 'still'] },
      { kind: 'toggle', id: 'loaded', label: 'Loaded' },
    ],
    html, code: plain,
    hero: `<div style="width:200px;margin-right:-58px">${html({ type: 'profile', look: 'shine' })}</div>`,
    examples: { all: ['card', 'list', 'profile', 'text'].map(t => [t[0].toUpperCase() + t.slice(1), { type: t }]), ways: ['shine', 'pulse', 'still'].map(l => [l[0].toUpperCase() + l.slice(1), { type: 'profile', look: l }]).concat([['Loaded', { type: 'profile', loaded: true }]]) },
  });
})();
