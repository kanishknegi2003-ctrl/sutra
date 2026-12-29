/* Carousel behaviour. Needs shared.js. It works for every .su-carousel, also ones added later: run SutraCarousel(element) for those, or after adding slides.
   Swipe on a phone, drag with a mouse, press the arrows, or use the arrow keys. The empty .su-dots fills itself with a dot for each slide.
   data-auto="5" moves on every 5 seconds and starts again after the last. It waits while someone points at it, tabs into it or presses pause, when it is out of view, and for people who want less movement.
   SutraCarousel(element).go(2) shows the third slide. Event: "carousel:change" with { index }. */
(() => {
  const { calm } = window.SutraParts, made = new WeakMap();
  function carousel(root) {
    const rail = root.querySelector('.su-carousel-rail'), dots = root.querySelector('.su-dots'), pause = root.querySelector('[data-pause]');
    const slides = () => [...rail.querySelectorAll('.su-carousel-slide')], arrows = () => root.querySelectorAll('.su-carousel-go');
    const end = () => rail.scrollWidth - rail.clientWidth;
    const left = el => Math.min(end(), el.offsetLeft - slides()[0].offsetLeft);
    // The last slides can share the same place, when many are in view. Then the dots only count the places.
    const places = () => { const list = slides(), max = end(); let n = list.findIndex(s => left(s) >= max - 2) + 1; return n || list.length || 1; };
    let at = 0, paused = false, over = false, seen = false, spent = 0, last = 0, drag, freeing;
    function mark(quiet) {
      const list = slides(), n = places();
      if (!list.length || !rail.clientWidth) return;
      const x = rail.scrollLeft, near = list.slice(0, n).reduce((best, s, i) => Math.abs(left(s) - x) < Math.abs(left(list[best]) - x) ? i : best, 0);
      if (dots) {
        while (dots.children.length > n) dots.lastChild.remove();
        while (dots.children.length < n) dots.append(document.createElement('i'));
        [...dots.children].forEach((d, i) => d.toggleAttribute('data-on', i === near));
        dots.hidden = n < 2;
      }
      arrows().forEach(b => b.setAttribute('aria-disabled', b.dataset.go === '-1' ? near === 0 : near >= n - 1));
      list.forEach(s => { const a = s.offsetLeft - list[0].offsetLeft; s.inert = a + s.offsetWidth < x + 8 || a > x + rail.clientWidth - 8; });
      if (near !== at) { at = near; spent = 0; if (!quiet) root.dispatchEvent(new CustomEvent('carousel:change', { bubbles: true, detail: { index: at } })); }
    }
    // Without the snapping while it travels, so the two don't fight.
    const free = () => { rail.dataset.free = ''; clearTimeout(freeing); freeing = setTimeout(() => { if (!drag) delete rail.dataset.free; }, 700); };
    function go(i) { const list = slides(), to = Math.max(0, Math.min(places() - 1, i)); if (list[to]) { free(); rail.scrollTo({ left: left(list[to]), behavior: calm.matches ? 'auto' : 'smooth' }); } }
    rail.addEventListener('scroll', () => mark(), { passive: true });
    rail.addEventListener('scrollend', () => { if (!drag) delete rail.dataset.free; });
    root.addEventListener('click', e => {
      const b = e.target.closest('.su-carousel-go');
      if (b && b.getAttribute('aria-disabled') !== 'true') { spent = 0; go(at + Number(b.dataset.go)); }
      if (pause && pause.contains(e.target)) { paused = !paused; show(); }
    });
    rail.addEventListener('keydown', e => { const by = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (by) { e.preventDefault(); go(at + by); } });

    // A mouse can pull it like a finger does. A quick throw goes one further.
    rail.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' && !e.button) drag = { x: e.clientX, from: rail.scrollLeft, at, path: [[e.clientX, e.timeStamp]] }; });
    const move = e => {
      if (!drag) return;
      if (!rail.isConnected) { drag = null; return; }
      const d = e.clientX - drag.x;
      if (!drag.on && Math.abs(d) < 5) return;
      if (!drag.on) { drag.on = true; rail.dataset.held = ''; rail.dataset.free = ''; clearTimeout(freeing); }
      rail.scrollLeft = drag.from - d;
      drag.path.push([e.clientX, e.timeStamp]);
      if (drag.path.length > 5) drag.path.shift();
    };
    const up = e => {
      if (!drag) return;
      const { on, path, at: from } = drag;
      drag = null;
      if (!on) return;
      const speed = (e.clientX - path[0][0]) / Math.max(1, e.timeStamp - path[0][1]);
      setTimeout(() => { delete rail.dataset.held; });
      go(Math.abs(speed) > .4 && at === from ? from + (speed < 0 ? 1 : -1) : at);
      addEventListener('click', stop, { capture: true, once: true }); // Letting go is not a press.
      setTimeout(() => removeEventListener('click', stop, true));
    };
    const stop = e => { e.preventDefault(); e.stopPropagation(); };
    addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up);
    rail.addEventListener('dragstart', e => e.preventDefault());

    // Moving by itself.
    function show() {
      if (!pause) return;
      pause.setAttribute('aria-label', paused ? 'Play' : 'Pause');
      pause.querySelector('use')?.setAttribute('href', paused ? '#icon-play_arrow' : '#icon-pause');
    }
    root.addEventListener('pointerenter', () => { over = true; }); root.addEventListener('pointerleave', () => { over = false; });
    const tick = now => {
      if (!root.isConnected) { ticking = false; return; }
      const time = Number(root.dataset.auto) * 1000, by = Math.min(100, now - last);
      last = now;
      if (time && seen && !paused && !over && !drag && !document.hidden && !root.closest('[inert]') && !root.contains(document.activeElement)) {
        spent += by;
        if (spent >= time) { spent = 0; go(at >= places() - 1 ? 0 : at + 1); }
      }
      if (time) dots?.style.setProperty('--wait', Math.min(1, spent / time));
      if (time && seen) requestAnimationFrame(tick); else ticking = false;
    };
    let ticking = false;
    const run = () => { if (ticking || !root.dataset.auto || calm.matches) return; ticking = true; last = performance.now(); requestAnimationFrame(tick); };
    new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) run(); }, { threshold: .4 }).observe(root);
    new ResizeObserver(() => mark(true)).observe(rail);
    const start = () => { if (calm.matches && root.dataset.auto) paused = true; if (seen) run(); mark(true); show(); };
    return { go, start };
  }
  window.SutraCarousel = root => { let c = made.get(root); if (!c) made.set(root, c = carousel(root)); c.start(); return c; };
  document.querySelectorAll('.su-carousel').forEach(window.SutraCarousel);
})();
