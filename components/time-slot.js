/* Time slot behaviour. Runs on every .field[data-slots] and fills its .slots with times.
   data-hours: "Lunch 12:00-14:30, Dinner 19:00-22:00". Each part has the first and last slot; the name can be left out.
   A part can start with a date: "2026-11-25 19:00-21:00". The date is shown above its slots, and the value becomes "2026-11-25T19:00".
   data-length: how many minutes each slot lasts, shown once above the slots.
   data-extra: "19:00-20:00 ₹100, 21:30 ₹50" shows an extra cost on those slots. data-full and data-extra can start with a date too.
   data-every: minutes between slots, 30 if left out. data-full: "19:30, 20:00" can't be chosen. data-min="now" also blocks times that have passed.
   data-clock="24" shows 19:30 instead of 7:30 PM. data-many lets people choose several. data-disabled switches everything off.
   Event: "slots:change" with { value }: "19:30", or a list with data-many. Forms receive the same under data-name.
   Before sending a form, call element.field.check(). */
(() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const two = n => String(n).padStart(2, '0');
  const minutes = s => { const [h, m] = s.split(':').map(Number); return h * 60 + m; };
  const clock = n => `${two(Math.floor(n / 60) % 24)}:${two(n % 60)}`;
  const twelve = s => { const [h, m] = s.split(':').map(Number); return `${h % 12 || 12}:${two(m)} ${h < 12 ? 'AM' : 'PM'}`; };
  const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const noon = d => { const [y, m, n] = d.split('-').map(Number); return new Date(y, m - 1, n, 12); };
  const iso = d => `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`;
  const next = d => { const n = noon(d); n.setDate(n.getDate() + 1); return iso(n); };
  const say = (d, short) => { const n = noon(d), m = MONTHS[n.getMonth()]; return `${DAYS[n.getDay()]}, ${n.getDate()} ${short ? m.slice(0, 3) : m}`; };
  // Splits at commas, but not inside a price such as ₹1,000.
  const parts = text => (text || '').split(/,(?!\d{3}(?!\d|:|-))/).map(s => s.trim()).filter(Boolean);
  // Reads "Lunch 12:00-14:30, Dinner 19:00-22:00" into names and times. Parts it can't read are left out.
  function read(text, every) {
    return parts(text).map(part => {
      const m = part.match(/^(?:(\d{4}-\d\d-\d\d)\s+)?(.*?)\s*([01]?\d|2[0-3]):([0-5]\d)\s*[-–]\s*([01]?\d|2[0-3]):([0-5]\d)$/);
      if (!m) return null;
      const [, day, name] = m, from = m[3] * 60 + +m[4];
      let to = m[5] * 60 + +m[6];
      if (to < from) to += 1440; // Past midnight.
      const times = Array.from({ length: Math.floor((to - from) / every) + 1 }, (_, i) => { const n = from + i * every; return { time: clock(n), day: day && n >= 1440 ? next(day) : day }; });
      return { name: [day && say(day), name].filter(Boolean).join(', '), times };
    }).filter(Boolean);
  }
  // Reads "2026-11-25 19:00-20:00 ₹100": the date, the last time and the words are optional.
  const rules = text => parts(text).map(s => s.match(/^(?:(\d{4}-\d\d-\d\d)\s+)?(\d{1,2}:\d\d)(?:\s*[-–]\s*(\d{1,2}:\d\d))?\s*(.*)$/)).filter(Boolean)
    .map(([, day, from, to, words]) => ({ day, from: minutes(from), to: minutes(to || from), words: words.replace(/^\+\s*/, '') }));
  const covers = (r, { time, day }) => { const n = minutes(time); return (!r.day || r.day === day) && (r.to < r.from ? n >= r.from || n <= r.to : n >= r.from && n <= r.to); };
  // Adds up costs written the same way, such as ₹100 and ₹1,000. Gives nothing if they can't be added.
  function total(list) {
    const read = list.map(s => s.match(/^(\D*)([\d,]+(?:\.\d+)?)(\D*)$/));
    if (!list.length || read.some(m => !m || m[1] !== read[0][1] || m[3] !== read[0][3])) return list.length === 1 ? list[0] : '';
    return read[0][1] + read.reduce((n, m) => n + Number(m[2].replace(/,/g, '')), 0).toLocaleString('en-IN') + read[0][3];
  }
  let count = 0;
  function slots(root) {
    const box = root.querySelector('.slots'), help = root.querySelector('.field-help'), error = root.querySelector('.field-error');
    const name = root.dataset.name || `slots-${++count}`;
    const inputs = () => [...box.querySelectorAll('input')], many = () => root.hasAttribute('data-many');
    const chosen = () => inputs().filter(i => i.checked).map(i => i.value);
    const hint = help?.textContent;
    let fade;
    if (help) help.setAttribute('aria-live', 'polite');
    // The help line sums up the choice when there is a date, a length or a cost to know about.
    function tell(quick) {
      if (!help) return;
      const on = inputs().filter(i => i.checked), long = root.dataset.length, first = on[0];
      const cost = total(on.map(i => i.dataset.extra).filter(Boolean)), about = [];
      if (on.length && (cost || long || first.dataset.day)) {
        if (on.length > 1) about.push(`${on.length} times`);
        else about.push(...[first.dataset.day && say(first.dataset.day, true), first.dataset.words].filter(Boolean));
        if (long) about.push(`${long} min${on.length > 1 ? ' each' : ''}`);
        if (cost) about.push(`${cost} extra`);
      }
      const text = about.join(', ') || root.dataset.help || hint;
      if (help.dataset.next === text) return;
      help.dataset.next = text;
      if (quick || calm.matches) { help.textContent = text; return; }
      if (fade) return;
      fade = help.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 90, easing: 'ease-out' });
      fade.onfinish = () => { fade = null; help.textContent = help.dataset.next; help.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 180, easing: 'ease-out' }); };
    }
    const mark = bad => {
      box.setAttribute('aria-invalid', bad);
      const by = bad ? error : help;
      if (by) box.setAttribute('aria-describedby', by.id);
    };
    const check = () => { mark(root.hasAttribute('data-required') && !chosen().length); return box.getAttribute('aria-invalid') !== 'true'; };
    // Builds the slots. Run it again after changing any setting; choices that still exist are kept.
    function start(keep = chosen()) {
      const before = box.offsetHeight, every = Math.max(5, Number(root.dataset.every) || 30), off = root.hasAttribute('data-disabled');
      const full = rules(root.dataset.full), extra = rules(root.dataset.extra), long = root.dataset.length;
      const now = new Date(), today = iso(now), late = now.getHours() * 60 + now.getMinutes();
      const passed = t => root.dataset.min === 'now' && (t.day && t.day !== today ? t.day < today : minutes(t.time) <= late);
      box.toggleAttribute('data-tall', extra.length > 0);
      if (!many()) keep = keep.slice(0, 1);
      box.setAttribute('role', many() ? 'group' : 'radiogroup');
      box.replaceChildren(...read(root.dataset.hours || '', every).map(({ name: title, times }) => {
        const set = document.createElement('div'), row = document.createElement('div');
        set.className = 'slot-set';
        row.className = 'slot-row';
        if (title || long) {
          const head = document.createElement('span');
          head.className = 'slot-name';
          head.append(...[title, long && `${long} min`].filter(Boolean).map(s => Object.assign(document.createElement('span'), { textContent: s })));
          head.setAttribute('aria-hidden', 'true');
          set.setAttribute('role', 'group');
          set.setAttribute('aria-label', [title, long && `${long} minutes each`].filter(Boolean).join(', '));
          set.append(head);
        }
        times.forEach(t => {
          const slot = document.createElement('label'), input = document.createElement('input'), gone = full.some(r => covers(r, t)) || passed(t);
          const words = root.dataset.clock === '24' ? t.time : twelve(t.time), cost = !gone && extra.find(r => r.words && covers(r, t))?.words;
          slot.className = 'slot';
          input.type = many() ? 'checkbox' : 'radio';
          input.name = name;
          input.value = t.day ? `${t.day}T${t.time}` : t.time;
          input.dataset.words = words;
          if (t.day) input.dataset.day = t.day;
          input.checked = !gone && keep.includes(input.value);
          input.disabled = off || gone;
          if (gone) { slot.dataset.full = ''; input.setAttribute('aria-label', `${words}, not available`); }
          slot.append(input, words);
          if (cost) {
            input.dataset.extra = cost;
            input.setAttribute('aria-label', `${words}, ${cost} extra`);
            slot.append(Object.assign(document.createElement('small'), { textContent: `+${cost}` }));
          }
          row.append(slot);
        });
        set.append(row);
        return set;
      }));
      tell(!before);
      const after = box.offsetHeight;
      if (!before || before === after || calm.matches) return;
      box.animate([{ height: `${before}px`, overflow: 'clip', overflowClipMargin: '4px' }, { height: `${after}px`, overflow: 'clip', overflowClipMargin: '4px' }], { duration: 300, easing: 'cubic-bezier(.3,.9,.3,1)' });
      box.animate([{ opacity: .3 }, { opacity: 1 }], { duration: 250, easing: 'ease-out' });
    }
    box.addEventListener('change', () => {
      check();
      tell();
      const v = chosen();
      root.dispatchEvent(new CustomEvent('slots:change', { bubbles: true, detail: { value: many() ? v : v[0] || '' } }));
    });
    mark(box.getAttribute('aria-invalid') === 'true');
    start((root.dataset.value || '').split(',').map(s => s.trim()).filter(Boolean));
    return root.field = {
      start: () => start(), check, mark,
      set: v => { const list = [].concat(v || []); inputs().forEach(i => { i.checked = !i.parentNode.hasAttribute('data-full') && list.includes(i.value); }); tell(); },
      say: () => tell(),
      disable: yes => { root.toggleAttribute('data-disabled', yes); inputs().forEach(i => { i.disabled = yes || i.parentNode.hasAttribute('data-full'); }); },
      get value() { const v = chosen(); return many() ? v : v[0] || ''; },
    };
  }
  document.querySelectorAll('.field[data-slots]').forEach(slots);
  window.SutraSlots = slots; // For fields added later.
})();
