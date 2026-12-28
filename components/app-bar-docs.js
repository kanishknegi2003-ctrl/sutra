(() => {
  const { escape: x, icon } = window.SutraKit, b = (i, n) => `<button type="button" class="su-x" aria-label="${n}">${icon(i, '')}</button>`;
  const html = v => {
    const back = v.back ? b('arrow_back', 'Back') : '', acts = v.actions ? b('favorite', 'Save') + b('share', 'Share') : '';
    const row = { title: `${back}<div class="su-appbar-title">${x(v.title)}${v.more ? '<small>25 min, ₹400 for two</small>' : ''}</div>${acts}`, large: `${back}<div class="su-appbar-title" aria-hidden="true">${x(v.title)}</div>${acts}`, place: `<button type="button" class="su-appbar-place">${icon('location_on', '')}<span><b>Home${icon('expand_more', '')}</b><small>3rd floor, mind the cat</small></span></button>${b('person', 'You')}`, search: `${back}<button type="button" class="su-appbar-find">${icon('search', '')}<span>What are you craving?</span></button>${v.actions ? b('tune', 'Filters') : ''}` }[v.type];
    return `<header class="su-appbar"${v.middle ? ' data-middle' : ''}>
  <div class="su-appbar-row">${row}</div>${v.type === 'large' ? `\n  <div class="su-appbar-big"><span role="heading" aria-level="1">${x(v.title)}</span></div>` : ''}
</header>`;
  };
  const dishes = [['Midnight ramen', 'ramen'], ['Double trouble burger', 'burger'], ['Emergency cake', 'cake'], ['Biryani Before Bed', 'biryani'], ['Pizza, no regrets', 'pizza'], ['Chai, extra gossip', 'chai'], ['Second ramen', 'ramen'], ['Second cake', 'cake']].map(([n, p]) => `<div class="dish"><img src="../assets/samples/${p}.svg" alt=""><div>${n}<small>Scroll to see the bar change</small></div></div>`).join('');
  const base = { title: 'Biryani Before Bed', type: 'title', back: true, actions: true };
  window.SutraPage({
    controls: [
      { kind: 'seg', id: 'type', label: 'Type', options: ['title', 'large', 'place', 'search'] },
      { kind: 'toggle', id: 'back', label: 'Back', value: true, when: v => v.type !== 'place' }, { kind: 'toggle', id: 'actions', label: 'Actions', value: true, when: v => v.type !== 'place' }, { kind: 'toggle', id: 'more', label: 'Second line', when: v => v.type === 'title' }, { kind: 'toggle', id: 'middle', label: 'Middle', when: v => v.type === 'title' },
      { kind: 'text', id: 'title', label: 'Title', hint: 'Biryani Before Bed', max: 40, when: v => v.type === 'title' || v.type === 'large' },
    ],
    html: (v, id) => id === 'preview' ? `<div class="phone"><div class="phone-scroll" tabindex="0" role="region" aria-label="A menu that scrolls">${html(v)}<div class="phone-in">${dishes}</div></div></div>` : html(v), code: html,
    hero: `<div style="width:240px;overflow:hidden;border-radius:12px">${html({ ...base, title: 'Your cart', actions: false })}${html({ type: 'place' })}</div>`,
    examples: { all: [['Title', base], ['Title and second line', { ...base, more: true }], ['In the middle', { ...base, middle: true, title: 'Your cart' }], ['Large title', { ...base, type: 'large' }], ['Place', { ...base, type: 'place' }], ['Search', { ...base, type: 'search' }]], ways: [['Only a title', { ...base, back: false, actions: false }], ['After scrolling', html(base).replace('<header', '<header data-scrolled')]] },
  });
})();
