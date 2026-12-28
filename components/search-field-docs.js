(() => {
  const { $, $$, say, copy, choose, segment } = window.Sutra;
  const STATES = ['default', 'hover', 'filled', 'focused', 'disabled'];
  // What people read, and what is searched if they press Enter on it.
  const DISHES = [['Want to try chole bhature?', 'chole bhature'], ['Craving paneer tikka?', 'paneer tikka'], ['Masala dosa for breakfast', 'masala dosa'],
    ['Biryani for two tonight', 'biryani'], ['Gulab jamun for dessert', 'gulab jamun'], ['Chai and samosa, anyone?', 'chai and samosa']];
  const WAITS = [2, 3, 4];
  const title = s => s[0].toUpperCase() + s.slice(1);
  const escape = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const items = list => list.map(([say, find]) => `<li${find && find !== say ? ` data-search="${escape(find)}"` : ''}>${escape(say)}</li>`).join('\n      ');
  const field = ({ id, state, value = '', every, list = DISHES }) => `<div class="field" data-search data-every="${every}"${['hover', 'focused'].includes(state) ? ` data-state="${state}"` : ''} role="search">
  <label class="field-label quiet" for="${id}">Search for food</label>
  <div class="field-box">
    <svg class="field-icon" aria-hidden="true"><use href="#icon-search"/></svg>
    <input class="field-input" id="${id}" type="search" enterkeyhint="search" autocomplete="off" placeholder="Search for food"${value ? ` value="${escape(value)}"` : ''}${state === 'disabled' ? ' disabled' : ''}>
    <ul class="field-rolls" aria-hidden="true">
      ${items(list)}
    </ul>
    <button type="button" class="field-clear" aria-label="Clear the search"><svg aria-hidden="true"><use href="#icon-close"/></svg></button>
  </div>
</div>`;

  const ALL = STATES.map(s => [title(s), field({ id: `all-${s}`, state: s, every: 0, value: s === 'filled' ? 'paneer tikka' : '' })]);
  // Storybook makes its stories from this line, and stops here.
  if (window.SutraStory) return window.SutraStory({ controls: [
    { kind: 'state', options: STATES }, { kind: 'seg', id: 'every', label: 'Seconds between suggestions', options: WAITS, value: 3 }, { kind: 'area', id: 'own', label: 'Suggestions, one on each line', hint: DISHES.map(d => d[0]).join('\n') },
  ], html: (v, id) => field({ id, state: v.state, every: v.every, value: v.state === 'filled' ? 'paneer tikka' : '', list: window.SutraKit.lines(v.own).map(s => DISHES.find(d => d[0] === s) || [s]) }), start: root => $$('.field', root).forEach(window.SutraSearch), examples: { all: ALL } });

  const own = $('#own'), code = $('#code code');
  own.placeholder = DISHES.map(d => d[0]).join('\n');
  let every = 3, now = 'default';
  const list = () => { const mine = own.value.split('\n').map(s => s.trim()).filter(Boolean); return mine.length ? mine.map(s => [s]) : DISHES; };
  $('#live').innerHTML = field({ id: 'find', every });
  const live = $('#live .field'), input = $('#find'), rolls = $('.field-rolls', live);
  window.SutraSearch(live);
  const choice = choose($('#state'), 'State', STATES.map(title), i => pick(STATES[i]), STATES.map(s => `<i class="dot" aria-hidden="true" data-dot="${s}"></i>`));

  function show(state) {
    now = state;
    choice(STATES.indexOf(state));
    // Hover and focus happen by themselves, so the code to copy leaves them out.
    code.textContent = field({ id: 'find', every, state: state === 'disabled' ? state : '', value: input.value, list: list() });
  }
  function pick(state) {
    if (['hover', 'focused'].includes(state)) live.dataset.state = state; else delete live.dataset.state;
    input.value = state === 'filled' ? 'paneer tikka' : '';
    input.disabled = state === 'disabled';
    live.field.show();
    show(state);
  }
  // Using the preview moves the dropdown along with it.
  const follow = () => { delete live.dataset.state; show(document.activeElement === input ? 'focused' : input.value ? 'filled' : 'default'); };
  ['focus', 'blur', 'input'].forEach(n => input.addEventListener(n, follow));
  live.addEventListener('search:go', e => { follow(); say(`Searching for ${e.detail.query}`); });
  segment($('#wait'), WAITS.map(n => `${n} seconds`), null, i => { every = live.dataset.every = WAITS[i]; live.field.show(); show(now); });
  own.addEventListener('input', () => { rolls.innerHTML = items(list()); live.field.start(); show(now); });
  $('#code').addEventListener('click', async () => say(await copy(code.textContent) ? 'Copied the code' : 'Copy was blocked. Select the text and copy it instead.'));
  pick('default');
  const three = $$('#wait input')[1];
  three.checked = true;
  three.dispatchEvent(new Event('input', { bubbles: true }));

  $('#all').innerHTML = ALL.map(([n, el]) => `<div><span>${n}</span>${el}</div>`).join('');
  $$('#all .field').forEach(window.SutraSearch);
})();
