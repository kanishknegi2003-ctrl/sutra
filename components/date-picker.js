/* Date picker behaviour. Runs on every .field[data-date].
   data-range: choose a first and a last day. data-min and data-max: "2026-12-26" or "today". data-week-start: 0 for Sunday, 1 for Monday (the default).
   Event: "date:change" with { value }: "2026-12-26", or ["2026-12-26", "2026-12-30"] for a range. It is empty after Clear.
   A hidden input in the field is kept up to date for forms. A range is written "2026-12-26/2026-12-30".
   Before sending a form, call element.field.check(). */
(() => {
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const two = n => String(n).padStart(2, '0');
  const iso = d => `${String(d.getFullYear()).padStart(4, '0')}-${two(d.getMonth() + 1)}-${two(d.getDate())}`;
  const date = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d, 12); }; // Noon, so clock changes never move the day.
  const today = () => iso(new Date());
  const addDays = (s, n) => { const d = date(s); d.setDate(d.getDate() + n); return iso(d); };
  const addMonths = (s, n) => { const d = date(s), day = d.getDate(); d.setDate(1); d.setMonth(d.getMonth() + n); d.setDate(Math.min(day, new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate())); return iso(d); };
  const short = (s, year = true) => { const d = date(s); return `${d.getDate()} ${MONTHS[d.getMonth()].slice(0, 3)}${year ? ` ${d.getFullYear()}` : ''}`; };
  const span = (a, b) => a === b ? short(a) : a.slice(0, 7) === b.slice(0, 7) ? `${date(a).getDate()} to ${short(b)}` : `${short(a, a.slice(0, 4) !== b.slice(0, 4))} to ${short(b)}`;
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const icon = id => `<svg aria-hidden="true"><use href="#icon-${id}"/></svg>`;

  // Swaps words with a short fade.
  function say(el, text, now) {
    if (el.dataset.next === text) return;
    el.dataset.next = text;
    if (now || calm.matches) { el.textContent = text; return; }
    if (el.fading) return;
    el.fading = el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 90, easing: 'ease-out' });
    el.fading.onfinish = () => { el.fading = null; el.textContent = el.dataset.next; el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 180, easing: 'ease-out' }); };
  }

  function picker(root) {
    const button = root.querySelector('.field-pick'), shown = root.querySelector('.field-value'), store = root.querySelector('input[type=hidden]');
    const help = root.querySelector('.field-help'), error = root.querySelector('.field-error'), hint = shown.textContent;
    const pop = document.createElement('div');
    pop.className = 'date-pop';
    pop.id = `${button.id}-calendar`;
    pop.setAttribute('role', 'dialog');
    pop.innerHTML = `<div class="date-head"><button type="button" class="date-title"><span aria-live="polite"></span>${icon('down')}</button><button type="button" data-go="-1">${icon('left')}</button><button type="button" data-go="1">${icon('right')}</button></div><div class="date-week" aria-hidden="true"></div><div class="date-body"></div><div class="date-end"><button type="button" data-do="clear">Clear</button><button type="button" data-do="today">Today</button></div>`;
    root.querySelector('.field-box').append(pop);
    button.setAttribute('aria-controls', pop.id);
    const title = pop.querySelector('.date-title'), words = title.firstChild, body = pop.querySelector('.date-body'), week = pop.querySelector('.date-week');
    const [back, on] = pop.querySelectorAll('[data-go]'), clear = pop.querySelector('[data-do=clear]'), now = pop.querySelector('[data-do=today]');
    let value = [], first = '', over = '', at = today(), view = 'days', page, key;

    const range = () => root.hasAttribute('data-range'), isOpen = () => root.hasAttribute('data-open');
    const edge = name => { const v = root.dataset[name]; return v === 'today' ? today() : v || ''; };
    const starts = () => Number(root.dataset.weekStart ?? 1);
    const off = s => (edge('min') && s < edge('min')) || (edge('max') && s > edge('max')); // Works for days, and for months and years below.
    const offPart = s => (edge('min') && s < edge('min').slice(0, s.length)) || (edge('max') && s > edge('max').slice(0, s.length));
    const keep = s => edge('min') && s < edge('min') ? edge('min') : edge('max') && s > edge('max') ? edge('max') : s;
    const block = (el, yes) => { if (yes) el.setAttribute('aria-disabled', 'true'); else el.removeAttribute('aria-disabled'); };
    const blocked = el => el.getAttribute('aria-disabled') === 'true';
    const decade = s => Math.floor(Number(s.slice(0, 4)) / 12) * 12; // Years are shown twelve at a time.
    const place = s => view === 'days' ? s.slice(0, 7) : view === 'months' ? s.slice(0, 4) : String(decade(s));
    const part = s => view === 'days' ? s : view === 'months' ? s.slice(0, 7) : s.slice(0, 4);
    const step = (s, n) => view === 'days' ? addDays(s, n) : addMonths(s, view === 'months' ? n : n * 12);
    const turn = (s, n) => addMonths(s, n * { days: 1, months: 12, years: 144 }[view]);

    function show(quick) {
      const text = first ? `${short(first)} to …` : !value.length ? root.dataset.hint || hint : range() ? span(...value) : `${DAYS[date(value[0]).getDay()].slice(0, 3)}, ${short(value[0])}`;
      say(shown, text, quick);
      root.toggleAttribute('data-filled', !!(first || value.length));
      if (store) store.value = value.join('/');
      block(clear, !first && !value.length);
      block(now, off(today()));
    }
    const mark = bad => {
      button.setAttribute('aria-invalid', bad);
      const by = bad ? error : help;
      if (by) button.setAttribute('aria-describedby', by.id);
    };
    const check = () => { mark(root.hasAttribute('data-required') && !value.length); return button.getAttribute('aria-invalid') !== 'true'; };

    // Colours the days already in view, so choosing and hovering move smoothly.
    function paint() {
      const [a, b] = first ? [first, over || first].sort() : [value[0], value[1] || value[0]];
      page.querySelectorAll('.date-row > span').forEach(cell => {
        const b1 = cell.firstElementChild;
        if (!b1) return;
        const k = b1.dataset.k, from = a && k === part(a), to = b && k === part(b), days = view === 'days';
        const chosen = days ? from || to : [a, b].some(s => s && part(s) === k);
        cell.classList.toggle('on', !!chosen);
        cell.classList.toggle('in', !!(days && range() && a !== b && k >= a && k <= b));
        cell.classList.toggle('from', !!from);
        cell.classList.toggle('to', !!to);
        cell.setAttribute('aria-selected', !!(chosen || cell.classList.contains('in')));
        b1.tabIndex = k === part(at) ? 0 : -1;
      });
    }
    function cells() {
      const [y, m] = at.split('-').map(Number), t = today();
      const cell = (k, text, label, stop) => `<span role="gridcell"${k === part(t) ? ' class="now"' : ''}><button type="button" tabindex="-1" data-k="${k}"${label ? ` aria-label="${label}${k === t ? ', today' : ''}"` : ''}${stop ? ' aria-disabled="true"' : ''}>${text}</button></span>`;
      if (view === 'months') return MONTHS.map((n, i) => { const k = `${at.slice(0, 4)}-${two(i + 1)}`; return cell(k, n.slice(0, 3), `${n} ${y}`, offPart(k)); });
      if (view === 'years') return Array.from({ length: 12 }, (_, i) => { const k = String(decade(at) + i).padStart(4, '0'); return cell(k, k, '', offPart(k)); });
      const lead = (new Date(y, m - 1, 1, 12).getDay() - starts() + 7) % 7, count = new Date(y, m, 0).getDate();
      return [...Array(lead).fill('<span></span>'), ...Array.from({ length: count }, (_, i) => { const k = `${at.slice(0, 7)}-${two(i + 1)}`; return cell(k, i + 1, `${DAYS[date(k).getDay()]}, ${i + 1} ${MONTHS[m - 1]} ${y}`, off(k)); })];
    }
    // Draws a month, the months of a year, or twelve years. The old page slides out as the new one slides in.
    function draw(way = 0) {
      const old = page, held = body.contains(document.activeElement), columns = view === 'days' ? 7 : 3, all = cells();
      const rows = [];
      while (all.length) { const r = all.splice(0, columns); while (r.length < columns) r.push('<span></span>'); rows.push(`<div class="date-row" role="row">${r.join('')}</div>`); }
      page = document.createElement('div');
      page.className = 'date-page';
      page.setAttribute('role', 'grid');
      page.style.setProperty('--cols', columns);
      page.innerHTML = rows.join('');
      if (view === 'days') { // The band is also rounded beside the empty places of a month.
        const days = [...page.querySelectorAll('[data-k]')];
        days[0].parentNode.classList.add('lead');
        days.at(-1).parentNode.classList.add('tail');
      }
      body.append(page);
      body.style.setProperty('--rows', rows.length);
      key = place(at);
      pop.dataset.view = view;
      const d = date(at), from = decade(at), text = view === 'days' ? `${MONTHS[d.getMonth()]} ${d.getFullYear()}` : view === 'months' ? String(d.getFullYear()) : `${from} to ${from + 11}`;
      page.setAttribute('aria-label', text);
      say(words, text, !way);
      title.setAttribute('aria-label', view === 'years' ? `${text}, back to days` : `${text}, choose a year`);
      const unit = { days: 'month', months: 'year', years: '12 years' }[view];
      back.setAttribute('aria-label', `Previous ${unit}`);
      on.setAttribute('aria-label', `Next ${unit}`);
      const a = page.querySelector('[data-k]').dataset.k, z = [...page.querySelectorAll('[data-k]')].at(-1).dataset.k;
      block(back, edge('min') && a <= edge('min').slice(0, a.length));
      block(on, edge('max') && z >= edge('max').slice(0, z.length));
      paint();
      if (held) focus();
      if (!old) return;
      [...body.children].forEach(p => { if (p !== page && p !== old) p.remove(); });
      if (!way || calm.matches) return old.remove();
      old.inert = true;
      const move = way === 'up' ? ['scale(.94)', 'scale(1.06)'] : way === 'down' ? ['scale(1.06)', 'scale(.94)'] : [`translateX(${way * 40}px)`, `translateX(${way * -40}px)`];
      page.animate([{ opacity: 0, transform: move[0] }, { opacity: 1, transform: 'none' }], { duration: 300, easing: 'cubic-bezier(.3,.9,.3,1)' });
      old.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: move[1] }], { duration: 200, easing: 'ease-out', fill: 'forwards' }).onfinish = () => old.remove();
    }
    const focus = () => page.querySelector('[tabindex="0"]')?.focus({ preventScroll: true });
    function go(to) {
      at = keep(to);
      if (place(at) !== key) draw(place(at) > key ? 1 : -1); else paint();
    }
    function look(next, way) { view = next; draw(way); }

    function open(yes, quiet) {
      if (yes === isOpen() || (yes && button.disabled)) return;
      if (yes) {
        at = keep(value[0] || today());
        view = 'days';
        draw();
        // Opens upwards when there is more room there.
        const r = button.getBoundingClientRect(), below = innerHeight - r.bottom;
        root.toggleAttribute('data-up', !quiet && below < pop.offsetHeight + 12 && r.top > below);
      }
      const held = pop.contains(document.activeElement);
      root.toggleAttribute('data-open', yes);
      button.setAttribute('aria-expanded', yes);
      if (yes && !quiet) focus();
      if (!yes) { first = over = ''; show(); if (held) button.focus({ preventScroll: true }); } // A range with no last day is dropped.
      root.dispatchEvent(new CustomEvent('date:open', { bubbles: true, detail: { open: yes } }));
    }
    const tell = () => { check(); show(); root.dispatchEvent(new CustomEvent('date:change', { bubbles: true, detail: { value: range() ? [...value] : value[0] || '' } })); };
    function choose(s) {
      if (off(s)) return;
      at = s;
      if (range() && !first) { first = s; over = ''; show(); paint(); return; }
      value = range() ? [first, s].sort() : [s];
      first = over = '';
      paint();
      tell();
      open(false);
    }
    function press(k) {
      if (view === 'days') return choose(k);
      at = keep(k + at.slice(k.length));
      if (view === 'years') return look('months', 'down');
      // The day may not exist in the new month, such as 31 February.
      const [y, m] = k.split('-').map(Number);
      at = keep(`${k}-${two(Math.min(Number(at.slice(8)), new Date(y, m, 0).getDate()))}`);
      look('days', 'down');
    }

    button.addEventListener('click', () => open(!isOpen()));
    button.addEventListener('keydown', e => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); open(true); } });
    pop.addEventListener('mousedown', e => e.preventDefault()); // Pressing inside the calendar never drops the focus.
    pop.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b || blocked(b)) return;
      if (b === title) return view === 'years' ? look('days', 'down') : look('years', 'up');
      if (b.dataset.go) return go(turn(at, Number(b.dataset.go)));
      if (b.dataset.do === 'today') { if (place(today()) !== key || view !== 'days') { at = today(); look('days', 'down'); } return choose(today()); }
      if (b.dataset.do === 'clear') { value = []; first = over = ''; paint(); tell(); if (document.activeElement === clear) focus(); return; }
      press(b.dataset.k);
    });
    // While choosing a range, the band follows the pointer or the arrow keys.
    pop.addEventListener('pointermove', e => { const k = e.target.closest('.date-page [data-k]')?.dataset.k; if (first && view === 'days' && k && k !== over && !off(k)) { over = k; paint(); } });
    body.addEventListener('keydown', e => {
      const wide = view === 'days' ? 7 : 3, by = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -wide, ArrowDown: wide }[e.key];
      const day = (date(at).getDay() - starts() + 7) % 7;
      const to = by ? step(at, by) : e.key === 'PageUp' ? turn(at, e.shiftKey && view === 'days' ? -12 : -1) : e.key === 'PageDown' ? turn(at, e.shiftKey && view === 'days' ? 12 : 1)
        : view === 'days' && e.key === 'Home' ? addDays(at, -day) : view === 'days' && e.key === 'End' ? addDays(at, 6 - day) : '';
      if (!to) return;
      e.preventDefault();
      if (first && view === 'days') over = keep(to);
      go(to);
      focus();
    });
    root.addEventListener('keydown', e => { if (e.key === 'Escape' && isOpen()) { e.preventDefault(); e.stopPropagation(); open(false); } });
    root.addEventListener('focusout', e => { if (isOpen() && !root.closest('[inert]') && e.relatedTarget && !root.contains(e.relatedTarget)) open(false); });
    document.addEventListener('pointerdown', e => { if (isOpen() && !root.closest('[inert]') && !root.contains(e.target)) open(false); });

    // Reads the settings again, after they change.
    function start() {
      pop.setAttribute('aria-label', range() ? 'Choose the first and last day' : 'Choose a day');
      week.innerHTML = Array.from({ length: 7 }, (_, i) => `<span>${DAYS[(i + starts()) % 7].slice(0, 2)}</span>`).join('');
      first = over = '';
      if (value.some(off) || value.length !== (value.length && range() ? 2 : value.length && 1)) value = [];
      at = keep(value[0] || today());
      view = 'days';
      draw();
      show(true);
    }
    function set(v) { value = [].concat(v || []).slice(0, range() ? 2 : 1).sort(); if (range() && value.length === 1) value.push(value[0]); first = over = ''; at = keep(value[0] || today()); view = 'days'; draw(); show(); }
    mark(button.getAttribute('aria-invalid') === 'true');
    if (store?.value) value = store.value.split('/');
    start();
    return root.field = { start, open, check, mark, set, look: v => look(v) };
  }
  document.querySelectorAll('.field[data-date]').forEach(picker);
  window.SutraDate = picker; // For fields added later.
})();
