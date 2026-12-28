/* Toast behaviour. Needs shared.js.
   SutraToast('Added to cart')
   SutraToast({ title, text, tone, icon, action: 'Undo', onAction() {}, time: 5000, place: 'top' }) gives back a function that closes it.
   It waits 5 seconds, or 8 with a button. time: 0 keeps it until it is closed. Pointing at it or tabbing to it stops the clock. At most three show at once. */
(() => {
  const { leave, calm } = window.SutraParts, places = {};
  const ICON = { neutral: 'info', brand: 'star', info: 'info', success: 'check_circle', warning: 'warning', error: 'error' };
  const make = (tag, cls, text) => { const el = document.createElement(tag); if (cls) el.className = cls; if (text) el.textContent = text; return el; };
  // The places are ready from the start, so screen readers notice what is added.
  for (const place of ['bottom', 'top']) { const el = places[place] = make('div', 'su-toasts'); el.dataset.place = place; el.setAttribute('role', 'status'); document.body.append(el); }
  function build({ title, text, tone = 'success', icon = ICON[tone], action, close = true }) {
    const el = make('div', 'su-toast'), words = make('div', 'su-toast-text', title);
    el.dataset.tone = tone;
    el.toggleAttribute('data-corners', true);
    el.toggleAttribute('data-closable', true);
    if (tone === 'error') el.setAttribute('role', 'alert');
    el.insertAdjacentHTML('beforeend', `<svg class="su-icon" aria-hidden="true"><use href="#icon-${icon}"/></svg>`);
    if (text) words.append(make('small', '', text));
    el.append(words);
    if (action) { const b = make('button', 'btn'); b.type = 'button'; b.dataset.type = 'secondary'; b.dataset.size = 'sm'; b.append(make('span', 'lab', action)); el.append(b); }
    if (close) el.insertAdjacentHTML('beforeend', '<button type="button" class="su-x" data-close aria-label="Close"><svg aria-hidden="true"><use href="#icon-close"/></svg></button>');
    return el;
  }
  window.SutraToast = options => {
    const o = typeof options === 'string' ? { title: options } : options, box = places[o.place === 'top' ? 'top' : 'bottom'], el = build(o);
    let left = o.time ?? (o.action ? 8000 : 5000), clock, since, gone = false;
    const end = () => { if (gone) return; gone = true; clearTimeout(clock); el.dataset.leaving = ''; leave(el); };
    const stop = () => { clearTimeout(clock); if (since) left -= Date.now() - since; since = 0; };
    const go = () => { if (gone || !left || since || el.matches(':hover,:focus-within') || document.hidden) return; since = Date.now(); clock = setTimeout(end, Math.max(left, 1000)); };
    el.addEventListener('pointerenter', stop); el.addEventListener('pointerleave', go);
    el.addEventListener('focusin', stop); el.addEventListener('focusout', () => setTimeout(go));
    el.addEventListener('su:close', e => { e.preventDefault(); end(); });
    el.addEventListener('keydown', e => { if (e.key === 'Escape') end(); });
    el.querySelector('.btn')?.addEventListener('click', () => { if (gone) return; o.onAction?.(); end(); });
    el.close = end;
    document.addEventListener('visibilitychange', () => document.hidden ? stop() : go());
    box.append(el);
    const now = [...box.children].filter(t => !('leaving' in t.dataset));
    if (now.length > 3) now[0].close();
    if (!calm.matches) {
      // Opens its own space, so the ones already there move over smoothly.
      const h = el.offsetHeight, way = box === places.top ? -1 : 1;
      el.animate([{ marginTop: way > 0 ? `${-h - 8}px` : 0, marginBottom: way < 0 ? `${-h - 8}px` : 0, transform: `translateY(${way * (h + 24)}px) scale(.96)`, opacity: 0 }, { marginTop: 0, marginBottom: 0, transform: 'none', opacity: 1 }], { duration: 400, easing: 'cubic-bezier(.3,.9,.3,1)' });
    }
    go();
    return end;
  };
  window.SutraToast.build = build;
})();
