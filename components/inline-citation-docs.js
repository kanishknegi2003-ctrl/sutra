(() => {
  const { icon } = window.SutraKit;
  const S = [['Food Safety India', 'F', '#1B7EBB', 'fssai.gov.in', 'How to keep cooked rice', 'Cooked rice should be cooled and put in the fridge within one hour.'], ['The Leftover Club', 'L', '#BE43EF', 'leftoverclub.in', 'Day-old biryani, ranked', 'It tastes better the next day. We asked 400 people and one cat.'], ['Asha’s Kitchen', 'A', '#CB5810', 'ashaskitchen.in', 'Water is the secret', 'One spoon of water, a lid and three minutes.']];
  const cite = (id, i) => `<button type="button" class="su-cite" data-source="${id}-${i}" aria-label="Source ${i + 1}: ${S[i][0]}" aria-expanded="false">${i + 1}</button>`;
  const row = (id, i) => { const [n, l, c, site, t, q] = S[i]; return `<li id="${id}-${i}"><a class="su-item" href="https://example.com/" target="_blank" rel="noopener"><span class="su-source-mark" style="--mark:${c}" aria-hidden="true">${l}</span><span class="su-item-words">${t}<small>${site}</small></span></a><q>${q}</q></li>`; };
  const html = (v, id) => `<div class="su-sources"><p style="margin:0">Yes, if it went into the fridge within an <span class="su-cited">hour.${cite(id, 0)}</span> Many say it even tastes <span class="su-cited">better.${v.many > 1 ? cite(id, 1) : ''}</span>${v.many > 2 ? ` Add a spoon of water when you heat <span class="su-cited">it.${cite(id, 2)}</span>` : ''}</p>
  <ol hidden>${S.slice(0, v.many).map((_, i) => row(id, i)).join('')}</ol>
</div>`;
  const card = i => { const [n, l, c, site, t, q] = S[i]; return `<div class="su-source-pop" style="position:relative;display:block;opacity:1;transform:none;filter:none"><a><span><span class="su-source-mark" style="--mark:${c}">${l}</span><span class="su-item-words">${t}<small>${site}</small></span></span><q>${q}</q></a></div>`; };
  window.SutraPage({
    controls: [{ kind: 'range', id: 'many', label: 'Sources', min: 1, max: 3, value: 3 }],
    html,
    hero: `<div data-ground="dark" class="mini" style="margin-block:-80px"><div style="width:300px">${card(0)}</div></div>`,
    examples: { all: [['In the words', { many: 1 }], ['Its card', card(1)]], ways: [['Three of them', { many: 3 }]] },
  });
})();
