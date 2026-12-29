/* Filters in a bottom or side sheet. Needs shared.js and overlay.js. It works for every .su-filter, also ones added later: run SutraFilter(form) for those.
   What is in the HTML at first is what "Clear all" goes back to. Closing the sheet without pressing Show puts the old choices back.
   Events on the form: "filter:input" with { value, count } at every change, to look up how many are left, and "filter:change" with the same when Show is pressed.
   Say how many are left with form.filter.total(24): it goes into [data-total] on the button. form.filter.set({ mood: ['Cheat day'] }) chooses from code.
   A .su-count in the button with data-opens, or in anything with data-filter-for="the id of the sheet", shows how many filters are on. */
(() => {
  const { rolls } = window.SutraParts, made = new WeakMap();
  function filter(form) {
    const sheet = form.closest('.su-over'), wipe = form.querySelector('[data-wipe]'), fields = () => [...form.elements].filter(e => e.name && !e.disabled && e.type !== 'submit' && e.type !== 'button');
    const box = e => e.type === 'checkbox' || e.type === 'radio', changed = e => box(e) ? e.checked !== e.defaultChecked : e.value !== e.defaultValue;
    let shown = snap();
    function snap() { return fields().map(e => box(e) ? e.checked : e.value); }
    function put(list) { fields().forEach((e, i) => { if (box(e)) e.checked = list[i]; else e.value = list[i]; }); slides(); }
    const slides = () => form.querySelectorAll('.field[data-slide]').forEach(f => window.SutraSlide?.(f));
    function read() {
      const value = {};
      fields().forEach(e => { if (!box(e)) value[e.name] = e.type === 'range' ? +e.value : e.value; else if (e.type === 'radio') { if (e.checked) value[e.name] = e.value; } else { value[e.name] ||= []; if (e.checked) value[e.name].push(e.value); } });
      return value;
    }
    // One for each box that is on, and one for each group or slider that was changed.
    function count(root = form) {
      const list = fields().filter(e => root.contains(e) && changed(e));
      return list.filter(e => e.type === 'checkbox').length + new Set(list.filter(e => e.type !== 'checkbox').map(e => e.name)).size;
    }
    function show() {
      form.querySelectorAll('.su-filter-part').forEach(p => {
        const legend = p.querySelector('legend'), n = count(p);
        if (!legend) return;
        const small = legend.querySelector('small') || legend.appendChild(document.createElement('small'));
        small.textContent = n && p.querySelector('[type=checkbox]') ? `${n} chosen` : '';
      });
      if (wipe) wipe.disabled = !count();
    }
    // The number outside only changes when the choices count.
    function badge() {
      if (!sheet?.id) return;
      const n = count();
      document.querySelectorAll(`[data-opens="${sheet.id}"] .su-count,[data-filter-for="${sheet.id}"] .su-count`).forEach(c => { c.dataset.value = n; if (window.SutraCount) window.SutraCount(c); else c.textContent = n; });
    }
    const tell = name => form.dispatchEvent(new CustomEvent(name, { bubbles: true, detail: { value: read(), count: count() } }));
    const input = () => { show(); tell('filter:input'); };
    form.addEventListener('input', input);
    form.addEventListener('submit', e => { e.preventDefault(); if (sheet) window.SutraClose(sheet, 'show'); else done(); });
    form.addEventListener('click', e => { if (e.target.closest('[data-wipe]')) { form.reset(); slides(); input(); } });
    const done = () => { shown = snap(); badge(); tell('filter:change'); };
    sheet?.addEventListener('over:open', e => { if (e.target === sheet) { shown = snap(); show(); tell('filter:input'); } });
    sheet?.addEventListener('over:close', e => { if (e.target !== sheet || e.defaultPrevented) return; if (e.detail.why === 'show') return done(); put(shown); show(); });
    const total = n => { const t = form.querySelector('[data-total]'); if (t) { t.dataset.roll = Number(n).toLocaleString('en-IN'); rolls(form); } };
    function set(value) {
      fields().forEach(e => { if (!(e.name in value)) return; const v = [].concat(value[e.name]).map(String); if (box(e)) e.checked = v.includes(e.value); else e.value = v[0]; });
      slides(); show(); shown = snap(); badge();
    }
    show(); badge(); rolls(form);
    return form.filter = { total, set, show, get value() { return read(); }, get count() { return count(); } };
  }
  window.SutraFilter = form => { let f = made.get(form); if (!f) made.set(form, f = filter(form)); return f; };
  document.querySelectorAll('.su-filter').forEach(window.SutraFilter);
})();
