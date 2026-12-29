/* Image viewer behaviour. Needs shared.js and overlay.js.
   Swipe or use the arrow keys for the next picture. Double press, pinch, + and - zoom in; then drag to look around. Pull down or press Escape to close.
   From code: SutraView(dialog, 2) opens the third picture. Event: "view:change" with { index }. */
(() => {
  const { calm } = window.SutraParts, MOST = 4, state = new WeakMap();
  let from; // The button that opened it.
  const part = (el, s) => el.querySelector(s), pictures = el => [...el.querySelectorAll('.su-viewer-pic img')];
  const of = el => { let s = state.get(el); if (!s) state.set(el, s = { i: 0, zoom: 1, x: 0, y: 0, fingers: new Map() }); return s; };
  const fit = img => { // How large the picture itself is in its place.
    const w = img.clientWidth, h = img.clientHeight, r = img.naturalWidth && img.naturalHeight ? img.naturalWidth / img.naturalHeight : w / h;
    return w / h > r ? [h * r, h] : [w, w / r];
  };
  function paint(el) {
    const s = of(el), img = pictures(el)[s.i];
    if (!img) return;
    for (const [k, v] of [['--zoom', s.zoom], ['--px', `${s.x}px`], ['--py', `${s.y}px`]]) img.style.setProperty(k, v);
    el.toggleAttribute('data-zoomed', s.zoom > 1.01);
    const [out, into] = [part(el, '[data-zoom="-1"]'), part(el, '[data-zoom="1"]')];
    out?.setAttribute('aria-disabled', s.zoom <= 1.01);
    into?.setAttribute('aria-disabled', s.zoom >= MOST - .01);
  }
  // Never further than the edge of the picture.
  function hold(el) {
    const s = of(el), img = pictures(el)[s.i], [w, h] = fit(img), X = Math.max(0, (w * s.zoom - img.clientWidth) / 2), Y = Math.max(0, (h * s.zoom - img.clientHeight) / 2);
    s.x = Math.max(-X, Math.min(X, s.x)); s.y = Math.max(-Y, Math.min(Y, s.y));
  }
  function zoom(el, to, cx, cy) {
    const s = of(el), box = part(el, '.su-viewer-stage').getBoundingClientRect(), img = pictures(el)[s.i], r = img.parentElement.getBoundingClientRect();
    const z = Math.max(1, Math.min(MOST, to)), px = (cx ?? box.left + box.width / 2) - (r.left + r.width / 2), py = (cy ?? box.top + box.height / 2) - (r.top + r.height / 2), k = z / s.zoom;
    s.x = px - (px - s.x) * k; s.y = py - (py - s.y) * k; s.zoom = z;
    if (z === 1) s.x = s.y = 0;
    hold(el); paint(el);
  }
  function go(el, i, quiet) {
    const s = of(el), n = pictures(el).length, to = Math.max(0, Math.min(n - 1, i)), was = s.i;
    if (to !== was) { s.zoom = 1; s.x = s.y = 0; paint(el); }
    s.i = to;
    const track = part(el, '.su-viewer-track');
    track.style.setProperty('--i', to); track.style.setProperty('--dx', '0px');
    [...track.children].forEach((f, k) => { f.inert = k !== to; });
    const count = part(el, '.su-viewer-count');
    if (count) count.textContent = `${to + 1} of ${n}`;
    el.querySelectorAll('.su-viewer-go').forEach(b => b.setAttribute('aria-disabled', b.dataset.go === '-1' ? to === 0 : to === n - 1));
    const small = el.querySelectorAll('.su-viewer-foot input')[to];
    if (small) { small.checked = true; const t = small.parentElement, list = t.parentElement; list.scrollTo({ left: t.offsetLeft - (list.clientWidth - t.offsetWidth) / 2, behavior: quiet || calm.matches ? 'auto' : 'smooth' }); }
    paint(el);
    if (to !== was && !quiet) el.dispatchEvent(new CustomEvent('view:change', { bubbles: true, detail: { index: to } }));
  }
  // Grows from the small picture, or shrinks back into it.
  function fly(el, small, back) {
    const s = of(el), img = pictures(el)[s.i], pic = small?.querySelector('img') || small;
    if (calm.matches || !img || !pic?.isConnected) return;
    const a = pic.getBoundingClientRect(), b = img.getBoundingClientRect(), [w] = fit(img);
    if (!a.width || !b.width || a.bottom < 0 || a.top > innerHeight) return;
    const away = { transform: `translate(${a.left + a.width / 2 - b.left - b.width / 2}px,${a.top + a.height / 2 - b.top - b.height / 2}px) scale(${a.width / w})` };
    const now = { transform: getComputedStyle(img).transform };
    img.animate(back ? [now, away] : [away, now], { duration: back ? 260 : 420, easing: back ? 'cubic-bezier(.4,0,.6,1)' : 'cubic-bezier(.3,.9,.3,1)', fill: back ? 'forwards' : 'none' });
  }
  const opener = (el, i) => [...document.querySelectorAll('[data-opens][data-at]')].find(b => b.dataset.opens === el.id && Number(b.dataset.at) === i);
  const viewer = t => t?.closest?.('.su-over[data-kind=viewer]');

  document.addEventListener('click', e => { from = e.target.closest?.('[data-opens]'); }, true);
  document.addEventListener('over:open', e => {
    const el = viewer(e.target);
    if (!el) return;
    const s = of(el);
    pictures(el).forEach(i => i.getAnimations().forEach(a => a.cancel()));
    const by = s.by || (from?.dataset.opens === el.id ? from : null), track = part(el, '.su-viewer-track');
    s.zoom = 1; s.x = s.y = 0;
    track.style.transition = 'none';
    go(el, s.next ?? Number(by?.dataset.at || 0), true);
    track.getBoundingClientRect();
    track.style.transition = '';
    delete s.next; delete s.by;
    fly(el, by);
    part(el, '.su-panel').focus?.({ preventScroll: true });
  });
  document.addEventListener('over:close', e => { const el = viewer(e.target); if (el && !e.defaultPrevented) fly(el, opener(el, of(el).i), true); });
  document.addEventListener('click', e => {
    const el = viewer(e.target), b = el && e.target.closest('.su-viewer-go,[data-zoom]');
    if (!b || b.getAttribute('aria-disabled') === 'true') return;
    const s = of(el);
    if (b.dataset.go) go(el, s.i + Number(b.dataset.go)); else zoom(el, b.dataset.zoom === '1' ? s.zoom * 1.6 : s.zoom / 1.6 < 1.1 ? 1 : s.zoom / 1.6);
  });
  document.addEventListener('change', e => { const el = viewer(e.target); if (el && e.target.closest('.su-viewer-foot')) go(el, [...el.querySelectorAll('.su-viewer-foot input')].indexOf(e.target)); });
  document.addEventListener('keydown', e => {
    const el = viewer(e.target);
    if (!el) return;
    const s = of(el), n = pictures(el).length, step = 60;
    const act = { '+': () => zoom(el, s.zoom * 1.6), '=': () => zoom(el, s.zoom * 1.6), '-': () => zoom(el, s.zoom / 1.6), 0: () => zoom(el, 1), Home: () => go(el, 0), End: () => go(el, n - 1) };
    const by = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (by && s.zoom > 1.01) act[e.key] = () => { s.x -= by[0] * step; s.y -= by[1] * step; hold(el); paint(el); };
    else if (by?.[0]) act[e.key] = () => go(el, s.i + by[0]);
    if (act[e.key] && !e.metaKey && !e.ctrlKey) { e.preventDefault(); act[e.key](); }
  });

  // One finger swipes, pulls away or looks around. Two fingers zoom.
  document.addEventListener('pointerdown', e => {
    const stage = e.target.closest?.('.su-viewer-stage'), el = viewer(stage);
    if (!el || e.button || e.target.closest('button')) return;
    const s = of(el);
    s.fingers.set(e.pointerId, [e.clientX, e.clientY]);
    begin(el);
  });
  function begin(el) {
    const s = of(el), list = [...s.fingers.values()];
    s.start = { x: s.x, y: s.y, zoom: s.zoom, a: list[0], b: list[1], time: performance.now(), way: list[1] ? 'pinch' : s.zoom > 1.01 ? 'pan' : '', moved: s.start?.moved && list.length < 2 ? s.start.moved : false, path: [] };
    active = el;
  }
  let active, tap;
  document.addEventListener('pointermove', e => {
    const el = active, s = el && of(el);
    if (!s?.fingers.has(e.pointerId)) return;
    s.fingers.set(e.pointerId, [e.clientX, e.clientY]);
    const g = s.start, [a, b] = [...s.fingers.values()], dx = a[0] - g.a[0], dy = a[1] - g.a[1], panel = part(el, '.su-panel');
    if (!g.moved && Math.hypot(dx, dy) < 6 && !b) return;
    g.moved = true;
    el.dataset.moving = '';
    if (!g.way) g.way = Math.abs(dx) >= Math.abs(dy) ? 'swipe' : 'pull';
    g.path.push([e.clientX, e.clientY, e.timeStamp]); if (g.path.length > 5) g.path.shift();
    if (g.way === 'pinch' && b) {
      const far = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]), mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], was = [(g.a[0] + g.b[0]) / 2, (g.a[1] + g.b[1]) / 2];
      s.zoom = g.zoom; s.x = g.x; s.y = g.y;
      zoom(el, g.zoom * far(a, b) / Math.max(1, far(g.a, g.b)), ...was);
      s.x += mid[0] - was[0]; s.y += mid[1] - was[1]; hold(el); paint(el);
    } else if (g.way === 'pan') { s.x = g.x + dx; s.y = g.y + dy; hold(el); paint(el); }
    else if (g.way === 'swipe') {
      const last = pictures(el).length - 1, wall = (s.i === 0 && dx > 0) || (s.i === last && dx < 0);
      part(el, '.su-viewer-track').style.setProperty('--dx', `${wall ? Math.sign(dx) * Math.sqrt(Math.abs(dx)) * 3 : dx}px`);
    } else if (g.way === 'pull') {
      const p = Math.min(1, Math.abs(dy) / (panel.offsetHeight * .6));
      el.dataset.pulled = '';
      el.style.setProperty('--drag', p);
      s.x = dx; s.y = dy; s.zoom = 1 - p * .3;
      paint(el);
    }
  });
  const up = e => {
    const el = active, s = el && of(el);
    if (!s?.fingers.has(e.pointerId)) return;
    s.fingers.delete(e.pointerId);
    if (s.fingers.size) return begin(el);
    const g = s.start, path = g.path, end = path.at(-1), t = Math.max(1, end ? e.timeStamp - path[0][2] : 1), vx = end ? (end[0] - path[0][0]) / t : 0, vy = end ? (end[1] - path[0][1]) / t : 0;
    delete el.dataset.moving;
    active = null;
    if (!g.moved && e.type === 'pointerup') { // Twice quickly zooms in there, and out again.
      if (tap && e.timeStamp - tap.time < 320 && Math.hypot(e.clientX - tap.x, e.clientY - tap.y) < 30) { tap = null; zoom(el, s.zoom > 1.01 ? 1 : 2.5, e.clientX, e.clientY); } else tap = { time: e.timeStamp, x: e.clientX, y: e.clientY };
      return;
    }
    if (g.way === 'swipe') {
      const d = end ? end[0] - g.a[0] : 0, wide = part(el, '.su-viewer-stage').offsetWidth;
      go(el, e.type === 'pointerup' && (Math.abs(vx) > .4 || Math.abs(d) > wide * .35) ? s.i - Math.sign(d) : s.i);
    } else if (g.way === 'pull') {
      const d = Math.abs(end[1] - g.a[1]), leave = e.type === 'pointerup' && (Math.abs(vy) > .6 || d > 140);
      if (leave) window.SutraClose(el, 'pulled');
      if (!leave || el.hasAttribute('data-open')) { s.zoom = 1; s.x = s.y = 0; paint(el); }
      delete el.dataset.pulled;
      el.style.removeProperty('--drag');
    } else if (s.zoom < 1.05) zoom(el, 1);
  };
  document.addEventListener('pointerup', up); document.addEventListener('pointercancel', up);
  document.addEventListener('wheel', e => {
    const el = viewer(e.target), s = el && of(el);
    if (!el || !e.target.closest('.su-viewer-stage')) return;
    e.preventDefault();
    if (e.ctrlKey) zoom(el, s.zoom * Math.exp(-e.deltaY / 120), e.clientX, e.clientY);
    else if (s.zoom > 1.01) { s.x -= e.deltaX; s.y -= e.deltaY; hold(el); paint(el); }
  }, { passive: false });
  document.addEventListener('dragstart', e => { if (e.target.closest?.('.su-viewer-stage')) e.preventDefault(); });

  window.SutraView = (el, i = 0, by = opener(el, i)) => { const s = of(el); if (el.open) return go(el, i); s.next = i; s.by = by; window.SutraOpen(el); };
})();
