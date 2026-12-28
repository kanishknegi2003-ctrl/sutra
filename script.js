(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const root = document.documentElement;
  let accent = '#F2A541';

  /* ---------- Intro: the thread weaves the logo, which then flies to the navigation bar ---------- */
  const HOLD = 500, FLIGHT = 1100; // ms: rest on the finished logo, then travel
  const revealed = new Promise(show => {
    const intro = $('#intro');
    if (!intro) return show();
    const veil = $('#intro-veil'), mark = $('#intro-mark'), behind = $$('.skip, #top, #side, #main');
    let player, done = false, woven = false, waited = 0, limit;
    const clean = () => {
      root.classList.remove('intro', 'intro-out', 'intro-fly');
      player?.destroy();
      intro.remove();
      veil.remove();
    };
    function leave(state) {
      done = true;
      clearInterval(limit);
      removeEventListener('keydown', onKey);
      behind.forEach(el => { el.inert = false; });
      root.classList.replace('intro', state);
    }
    // Skipped before the logo is finished: just fade.
    function fade() {
      if (done) return;
      leave('intro-out');
      show();
      setTimeout(clean, 800);
    }
    function fly() {
      if (done) return;
      const logo = $$('.brand img').find(el => el.offsetWidth);
      if (!logo || !mark.naturalWidth) return fade();
      const W = intro.clientWidth, H = intro.clientHeight, big = Math.min(H * .56, W * .72);
      const to = logo.getBoundingClientRect();
      const path = `translate(${to.left + to.width / 2 - W / 2}px, ${to.top + to.height / 2 - H / 2}px) scale(${to.width / big})`;
      const move = { duration: FLIGHT, easing: 'cubic-bezier(.6,0,.15,1)', fill: 'forwards' };
      Object.assign(mark.style, { width: `${big}px`, height: `${big}px`, margin: `${-big / 2}px` });
      leave('intro-fly');
      // The threads melt into the plain mark on the way, so it lands as the same logo.
      const threads = $('canvas, svg', intro);
      threads?.animate([{ transform: 'none' }, { transform: path }], move);
      threads?.animate([{ opacity: 1 }, { opacity: 1, offset: .3 }, { opacity: 0, offset: .55 }, { opacity: 0 }], { duration: FLIGHT, fill: 'forwards' });
      mark.animate([{ opacity: 0 }, { opacity: 1, offset: .3 }, { opacity: 1 }], { duration: FLIGHT, fill: 'forwards' });
      // Clear the background before the logo gets to the light part of the page, whichever side that is.
      const late = root.dataset.theme === 'light';
      veil.animate([{ opacity: 1 }, { opacity: 0 }], { duration: FLIGHT * (late ? .55 : .5), delay: late ? FLIGHT * .42 : 0, easing: 'ease-in-out', fill: 'both' });
      setTimeout(show, FLIGHT * .45);
      mark.animate([{ transform: 'none' }, { transform: path }], move).finished.then(clean, clean);
    }
    const onKey = e => { if (e.key === 'Escape') woven ? fly() : fade(); };
    if (!root.classList.contains('intro') || !window.SutraIntro) { clean(); return show(); }
    try {
      player = SutraIntro.mount(intro, { onComplete: () => { woven = true; setTimeout(fly, HOLD); } });
    } catch {
      return fade();
    }
    try { sessionStorage.setItem('sutra-intro', 'seen'); } catch {}
    behind.forEach(el => { el.inert = true; });
    intro.addEventListener('click', () => woven ? fly() : fade());
    // Never hold the page back: on a very slow device, move on after 9 seconds on screen.
    limit = setInterval(() => { if (!document.hidden && ++waited > 8) woven ? fly() : fade(); }, 1000);
    addEventListener('keydown', onKey);
  });

  /* ---------- Text never snaps: it fades out, changes, fades back in ---------- */
  const swaps = new WeakMap();
  function swap(el, text) {
    const s = swaps.get(el) || { next: el.textContent, out: null };
    swaps.set(el, s);
    if (s.next === text) return;
    s.next = text;
    if (still.matches) { el.textContent = text; return; }
    if (s.out) return;
    const from = getComputedStyle(el).opacity;
    s.out = el.animate([{ opacity: from }, { opacity: 0 }], { duration: 110, easing: 'ease-out', fill: 'forwards' });
    s.out.onfinish = () => {
      const side = el.nextElementSibling, x = side?.getBoundingClientRect().left;
      el.textContent = s.next;
      const dx = side ? x - side.getBoundingClientRect().left : 0;
      if (dx) side.animate([{ translate: `${dx}px 0` }, { translate: '0 0' }], { duration: 260, easing: 'cubic-bezier(.3,.9,.3,1)' });
      el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: 'ease-in' });
      s.out.cancel();
      s.out = null;
    };
  }
  function setNow(el, text) {
    const s = swaps.get(el);
    if (s) s.next = text;
    if (!s?.out) el.textContent = text;
  }

  /* ---------- Toast, copy, links without a page yet ---------- */
  const toast = $('#toast');
  let toastTimer;
  function say(msg) {
    clearTimeout(toastTimer);
    const show = () => {
      toast.textContent = msg;
      toast.classList.add('show');
      toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
    };
    // A different message lets the old one leave first, so the box never changes size in view.
    if (toast.textContent === msg || getComputedStyle(toast).visibility === 'hidden') return show();
    toast.classList.remove('show');
    toastTimer = setTimeout(show, 220);
  }

  async function copy(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch {}
    const active = document.activeElement;
    const t = document.createElement('textarea');
    t.value = text;
    t.style.cssText = 'position:fixed;top:0;opacity:0';
    document.body.append(t);
    t.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch {}
    t.remove();
    active?.focus({ preventScroll: true });
    return ok;
  }

  const ICON_COPY = '<svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><rect x="4.5" y="4.5" width="8" height="8" rx="2" stroke="currentColor" stroke-width="1.3"/><path d="M9.5 2.5v-.5a1.5 1.5 0 0 0-1.5-1.5H3A1.5 1.5 0 0 0 1.5 2v5A1.5 1.5 0 0 0 3 8.5h.5" stroke="currentColor" stroke-width="1.3"/></svg>';
  const ICON_DONE = '<svg width="14" height="14" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2.5 6.5l2.2 2L9.5 3.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
  // Runs again for every page that comes in, see the end of this file.
  const wire = box => {
  $$('.copy', box).forEach(b => {
    let timer;
    b.innerHTML = ICON_COPY + ICON_DONE;
    b.addEventListener('click', async () => {
      if (!await copy(b.dataset.copy)) return say('Copy was blocked. Select the text and copy it instead.');
      say('Copied');
      b.classList.add('done');
      clearTimeout(timer);
      timer = setTimeout(() => b.classList.remove('done'), 1600);
    });
  });

  $$('[data-soon]', box).forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    say(`${a.dataset.soon} isn't linked yet`);
  }));
  };
  wire(document);

  /* ---------- Theme: one button, one wave, remembered for next time ---------- */
  const theme = $('#theme');
  const isLight = () => root.dataset.theme === 'light';
  const labelTheme = () => { $('span', theme).textContent = isLight() ? 'Dark mode' : 'Light mode'; };
  let waving = false, repaint = () => {};
  function setTheme(light) {
    if (light) root.dataset.theme = 'light'; else delete root.dataset.theme;
    labelTheme();
    try { localStorage.setItem('sutra-theme', light ? 'light' : 'dark'); } catch {}
    repaint();
  }
  // Light mode isn't made yet, so everyone gets dark, also who chose light before. The button in the top bar only opens this popup, which says so.
  // It is a dark room with a torch, and light mode is hidden in the dark. The popup is our Dialog. Only the torch is its own: .torch in styles.css.
  // When light mode is there: take this dialog away, and give that button id="theme" instead of data-opens, on every page.
  if (!theme) {
    document.body.insertAdjacentHTML('beforeend', `<dialog class="su-over" data-kind="dialog" id="light-mode" aria-labelledby="light-mode-title" aria-describedby="light-mode-text">
    <div class="su-panel" data-kind="dialog">
      <div class="torch" aria-hidden="true"><svg class="torch-beam"><polygon/></svg><svg class="torch-page" viewBox="0 0 384 224" preserveAspectRatio="xMinYMid slice"><path fill="#fff" d="M0 0h384v224H0z"/><path fill="#060713" d="M0 0h96v224H0z"/><text x="14" y="27" font-size="14" fill="#fff">Sutra</text><path d="M14 50h48M14 66h36M14 82h52M14 98h40" stroke="#8D909B" stroke-width="3"/><g fill="#14151A"><text x="116" y="38" font-size="20">The thread every</text><text x="116" y="62" font-size="20">interface is strung on</text><path d="M116 80.5h196M116 88.5h140" stroke="#8D909B" stroke-width="2"/><g transform="translate(116 108)"><rect x=".5" y=".5" width="79" height="87" rx="12" fill="#fff" stroke="#CDD6DF"/><rect x="4" y="4" width="72" height="50" rx="9" fill="#F0F2F5"/><g fill="#F2A541"><circle cx="16" cy="18" r="4"/><circle cx="16" cy="29" r="4"/></g><circle cx="16" cy="40" r="3.5" fill="none" stroke="#3EC78A"/><path d="M26 18h34M26 29h24M26 40h30" stroke="#91A3B5" stroke-width="2"/><text x="8" y="68" font-size="9">Getting started</text><path d="M8 75.5h56M8 80.5h40" stroke="#B4BEC8" stroke-width="2"/></g><g transform="translate(204 108)"><rect x=".5" y=".5" width="79" height="87" rx="12" fill="#fff" stroke="#CDD6DF"/><rect x="4" y="4" width="72" height="50" rx="9" fill="#F0F2F5"/><path d="M12 12C30 12 32 29 48 29" fill="none" stroke="#F2A541"/><path d="M12 19C30 19 32 29 48 29" fill="none" stroke="#8AA7F5"/><path d="M12 26C30 26 32 29 48 29" fill="none" stroke="#5EC79A"/><path d="M12 33C30 33 32 29 48 29" fill="none" stroke="#EF7A6D"/><path d="M12 40C30 40 32 29 48 29" fill="none" stroke="#A99BF2"/><path d="M12 47C30 47 32 29 48 29" fill="none" stroke="#58C4CF"/><circle cx="48" cy="29" r="2.5" fill="#14151A"/><path d="M48 29h20" stroke="#14151A" stroke-width="1.5"/><text x="8" y="68" font-size="9">Foundations</text><path d="M8 75.5h56M8 80.5h40" stroke="#B4BEC8" stroke-width="2"/></g><g transform="translate(292 108)"><rect x=".5" y=".5" width="79" height="87" rx="12" fill="#fff" stroke="#CDD6DF"/><rect x="4" y="4" width="72" height="50" rx="9" fill="#F0F2F5"/><path d="M40 18v10M40 28c-14 0-20 2-20 8M40 28c14 0 20 2 20 8M40 28v8" fill="none" stroke="#52667A"/><rect x="24" y="10" width="32" height="10" rx="5" fill="#fff" stroke="#F2A541"/><rect x="11" y="36" width="18" height="10" rx="3" fill="#F2A541"/><path d="M32 42h16" stroke="#F2A541" stroke-width="2"/><rect x="51.5" y="36.5" width="17" height="9" rx="3" fill="none" stroke="#F2A541"/><text x="8" y="68" font-size="9">Tokens</text><path d="M8 75.5h56M8 80.5h40" stroke="#B4BEC8" stroke-width="2"/></g></g></svg><svg class="torch-lamp"><defs><linearGradient id="torch-steel" x1="0" y1="0" x2="0" y2="1"><stop/><stop offset="1"/></linearGradient></defs><g><path d="M-42 -4a3 3 0 0 1 3-3H-14L0 -11V11L-14 7H-39a3 3 0 0 1-3-3z" fill="url(#torch-steel)"/><rect x="-1" y="-11.5" width="4" height="23" rx="2"/><rect x="-31" y="-2" width="10" height="4" rx="2"/></g></svg></div>
      <div class="su-panel-top"><h2 class="su-panel-title" id="light-mode-title">Light mode is still asleep</h2></div>
      <div class="su-panel-body"><p id="light-mode-text">Kanishk was too lazy to make it. It will come one day, or you can add it to your own product.</p></div>
      <div class="su-panel-foot"><button type="button" class="btn" data-type="primary" data-size="md" data-shut="fine"><span class="lab">Fine, I’ll stay in the dark</span></button></div>
    </div>
  </dialog>`);
    // The torch: the lit circle follows the pointer, and the lamp and its beam turn to it.
    const room = $('#light-mode .torch'), beam = $('polygon', room), lamp = $('.torch-lamp g', room);
    const X = 54, Y = 190, LIT = 62, LENS = 10; // The lamp turns around X, Y. LIT is the radius of the circle, LENS half the width of the lamp.
    const shine = (x, y) => {
      x = Math.max(120, Math.min(room.clientWidth || 384, x)); y = Math.max(0, Math.min(200, y));
      const far = Math.hypot(x - X, y - Y), turn = Math.atan2(y - Y, x - X), side = Math.PI / 2 + Math.asin((LIT - LENS) / far);
      // The beam's two edges touch the lens and the circle.
      const at = (cx, cy, r, a) => `${cx + r * Math.cos(turn + a)},${cy + r * Math.sin(turn + a)}`;
      beam.setAttribute('points', [at(X, Y, LENS, side), at(x, y, LIT, side), at(x, y, LIT, -side), at(X, Y, LENS, -side)].join(' '));
      lamp.setAttribute('transform', `translate(${X} ${Y}) rotate(${turn * 180 / Math.PI})`);
      room.style.setProperty('--x', `${x}px`); room.style.setProperty('--y', `${y}px`);
    };
    const follow = e => { const r = room.getBoundingClientRect(); shine(e.clientX - r.left, e.clientY - r.top); };
    room.addEventListener('pointerdown', follow);
    room.addEventListener('pointermove', follow);
    $('#light-mode').addEventListener('over:open', () => shine(Math.min(262, room.clientWidth - 70), 128));
  }
  if (!theme) { delete root.dataset.theme; try { localStorage.removeItem('sutra-theme'); } catch {} }
  else labelTheme();
  theme?.addEventListener('click', () => {
    if (waving) return;
    const light = !isLight();
    if (!document.startViewTransition || still.matches) return setTheme(light);
    const b = $('.sky', theme).getBoundingClientRect(), x = b.left + b.width / 2, y = b.top + b.height / 2;
    const reach = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 70;
    root.style.setProperty('--wave-x', `${x}px`);
    root.style.setProperty('--wave-y', `${y}px`);
    root.style.setProperty('--wave-end', `${reach}px`);
    waving = true;
    root.classList.add('theming');
    document.startViewTransition(() => setTheme(light)).finished.finally(() => {
      waving = false;
      root.classList.remove('theming');
    });
  });

  /* ---------- Mobile menu ---------- */
  const side = $('#side'), bar = $('#top'), menu = $('.menu');
  // On phones the parts of the website are in the menu too.
  const parts = $('.parts', bar), copyOf = document.createElement('div');
  copyOf.className = 'parts';
  copyOf.append(...[...parts.children].map(a => a.cloneNode(true)));
  $('.side-panel').prepend(copyOf);
  const away = $('.links', bar).cloneNode(true);
  wire(away);
  $('.side-foot').prepend(away);
  const setMenu = open => {
    side.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', open);
    swap(menu, open ? 'Close' : 'Menu');
  };
  menu.addEventListener('click', () => setMenu(!side.classList.contains('open')));
  side.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('click', e => { if (!side.contains(e.target) && !menu.contains(e.target) && !e.target.closest?.('.su-over')) setMenu(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && side.classList.contains('open') && !$('.su-over[open]')) { setMenu(false); menu.focus(); }
  });

  /* ---------- Top bar: marks the open part, and slides the line there ---------- */
  function mark(url = new URL(location.href)) {
    const path = url.pathname, now = /\/getting-started(\.html|\/)/.test(path) ? 'getting-started' : /\/components(\.html|\/)/.test(path) ? 'components' : /\/foundations(\.html|\/)/.test(path) ? 'foundations' : /\/tokens(\.html|\/)/.test(path) ? 'tokens' : url.hash.slice(1);
    const old = $('[aria-current]', parts), here = $(`[data-part="${CSS.escape(now)}"]`, parts);
    if (old === here) return;
    const box = old && parseFloat(getComputedStyle(old, '::after').width) && [old.offsetLeft, old.offsetWidth - 24];
    [parts, copyOf].forEach(el => $$('a', el).forEach(a => { if (a.dataset.part === now) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); }));
    if (!here || still.matches) return;
    here.animate(box ? { transform: [`translateX(${box[0] - here.offsetLeft}px) scaleX(${box[1] / (here.offsetWidth - 24)})`, 'none'] } : { transform: ['scaleX(0)', 'none'] }, { duration: 450, easing: 'cubic-bezier(.45,.05,.2,1)', pseudoElement: '::after' });
  }
  mark();
  addEventListener('hashchange', () => mark());

  /* ---------- The left menu stays where you left it, and the selected link slides to its new place ---------- */
  const nav = $('.side nav'), panel = $('.side-panel'), SLIDE = { duration: 450, easing: 'cubic-bezier(.45,.05,.2,1)' };
  const roll = () => getComputedStyle(nav).overflowY === 'auto' ? nav : panel; // on phones the whole panel scrolls
  const kept = key => { try { return JSON.parse(sessionStorage.getItem(key)); } catch { return null; } };
  const keep = (key, value) => { try { sessionStorage.setItem(key, JSON.stringify(value)); } catch {} };
  let clamped = -1; // a shorter menu can't scroll as far: remember the longer way until someone scrolls it
  // Where the selected background is right now, also halfway through a slide.
  function spot() {
    const here = $('[aria-current]', nav);
    if (!here) return null;
    const r = here.getBoundingClientRect(), n = nav.getBoundingClientRect(), m = new DOMMatrix(getComputedStyle(here, '::before').transform);
    return { x: r.left - n.left + m.e, y: r.top - n.top + m.f, w: r.width * m.a, h: r.height * m.d, line: !!here.closest('.sub') };
  }
  const save = () => {
    const el = roll();
    if (el.scrollTop !== clamped) { clamped = -1; keep('sutra-side', el.scrollTop); }
    keep('sutra-here', spot());
  };
  // Only transforms move, so the slide stays smooth while the rest of the page is busy.
  function slide(old, moved = 0) {
    const here = $('[aria-current]', nav), now = spot();
    if (!old || !now || still.matches) return;
    const dx = old.x - now.x, dy = old.y - now.y - moved, line = $('.sub i', nav);
    if (!dx && !dy) return;
    here.animate({ transform: [`translate(${dx}px,${dy}px) scale(${old.w / now.w},${old.h / now.h})`, 'translate(0,0) scale(1,1)'] }, { ...SLIDE, pseudoElement: '::before' });
    line?.animate(old.line ? { translate: [`0 ${dy}px`, '0 0'] } : { scale: ['1 0', '1 1'] }, SLIDE);
  }
  // Arrived another way, such as Next: scroll only as far as needed.
  function reveal() {
    const here = $('[aria-current]', nav), el = roll();
    if (!here) return;
    const r = here.getBoundingClientRect(), v = el.getBoundingClientRect(), middle = r.top + r.height / 2;
    if (middle < v.top || middle > v.bottom) el.scrollBy({ top: middle < v.top ? r.top - v.top - 40 : r.bottom - v.bottom + 40, behavior: still.matches ? 'auto' : 'smooth' });
  }
  function place() {
    const el = roll(), y = kept('sutra-side'), here = $('[aria-current]', nav);
    if (y !== null) { el.scrollTop = y; clamped = Math.abs(el.scrollTop - y) > 1 ? el.scrollTop : -1; return true; }
    if (here) el.scrollTop += here.getBoundingClientRect().top - el.getBoundingClientRect().top - el.clientHeight / 2; // the first visit
  }
  function settle() {
    const old = kept('sutra-here');
    if (place()) reveal();
    slide(old);
  }
  settle();
  [nav, panel].forEach(el => el.addEventListener('scroll', save, { passive: true }));
  addEventListener('pagehide', save);
  addEventListener('pageshow', e => { if (e.persisted) settle(); });

  window.Sutra = { $, $$, swap, say, copy, still };

  /* ---------- The home page ---------- */
  function home() {
  if (!$('#hero')) return;
  accent = '#F2A541';

  /* ---------- Hero threads: cross one with the pointer to pluck it ---------- */
  const hero = $('#hero'), canvas = $('#threads'), ctx = canvas.getContext('2d');
  const OPACITY = [.65, .61, .56, .52, .47, .43, .38, .34, .29, .25, .20, .16, .11, .08, .08];
  const LIFE = 2.2, STEPS = 120;
  const plucks = OPACITY.map(() => []);
  let tintUntil = 0;
  let W = 0, scale = 1, frame = 0, lastR = null;

  function size() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = canvas.clientWidth;
    scale = Math.max(W / 1440, 1);
    canvas.width = W * dpr;
    canvas.height = 440 * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw(performance.now());
  }

  function draw(now) {
    ctx.clearRect(0, 0, W, 440);
    ctx.strokeStyle = getComputedStyle(canvas).color;
    const cx = W / 2, cy = -40 * scale;
    let live = now < tintUntil;
    OPACITY.forEach((alpha, i) => {
      const n = i + 1, rx = 70 * n * scale, ry = 30 * n * scale;
      plucks[i] = plucks[i].filter(p => now - p.t < LIFE * 1000);
      if (plucks[i].length) live = true;
      const on = plucks[i].filter(p => now > p.t).map(p => ({ ...p, s: (now - p.t) / 1000 }));
      ctx.lineWidth = 1;
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      if (!on.length) {
        ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI);
        ctx.stroke();
        return;
      }
      const pts = [];
      for (let k = 0; k <= STEPS; k++) {
        const a = Math.PI * k / STEPS;
        let bump = 0;
        for (const p of on) {
          const d = (a - p.a) / (.16 + p.s * .5);
          bump += p.amp * Math.exp(-2.4 * p.s) * Math.sin(p.s * (34 - n)) * Math.exp(-d * d);
        }
        const x = cx + Math.cos(a) * (rx + bump), y = cy + Math.sin(a) * (ry + bump);
        pts.push([x, y, a]);
        k ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
      }
      ctx.stroke();
      // Light runs outward along the thread from where it was plucked.
      ctx.lineWidth = 1.8;
      for (let k = 1; k <= STEPS; k++) {
        let glow = 0;
        for (const p of on) {
          const d = (Math.abs(pts[k][2] - p.a) - p.s * 1.5) / .13;
          glow += Math.exp(-d * d) * Math.exp(-1.3 * p.s) * Math.min(p.s / .15, 1) * (1 - p.s / LIFE) * p.light;
        }
        if (glow < .01) continue;
        ctx.globalAlpha = Math.min(glow, 1);
        ctx.beginPath();
        ctx.moveTo(pts[k - 1][0], pts[k - 1][1]);
        ctx.lineTo(pts[k][0], pts[k][1]);
        ctx.stroke();
      }
    });
    ctx.globalAlpha = 1;
    return live;
  }
  function tick(now) { frame = draw(now) ? requestAnimationFrame(tick) : 0; }
  function pluck(i, a, amp, light = 1, delay = 0) {
    if (still.matches || i < 0 || i >= plucks.length) return;
    const t = performance.now() + delay, last = plucks[i].at(-1);
    if (plucks[i].length > 3 || (last && t - last.t < 120)) return;
    plucks[i].push({ t, a, amp, light });
    frame ||= requestAnimationFrame(tick);
  }
  function locate(e) {
    const b = canvas.getBoundingClientRect();
    const x = (e.clientX - b.left - W / 2) / (70 * scale), y = (e.clientY - b.top + 40 * scale) / (30 * scale);
    return { r: Math.hypot(x, y), a: Math.min(Math.PI, Math.max(0, Math.atan2(y, x))) };
  }
  hero.addEventListener('pointermove', e => {
    const { r, a } = locate(e);
    if (lastR !== null) {
      const lo = Math.min(lastR, r), hi = Math.max(lastR, r);
      const amp = Math.min(4 + (hi - lo) * 8, 11);
      for (let n = Math.ceil(lo); n <= hi; n++) if (n !== lo) pluck(n - 1, a, amp);
    }
    lastR = r;
  });
  hero.addEventListener('pointerleave', () => { lastR = null; });
  hero.addEventListener('pointerdown', e => {
    const { r, a } = locate(e), c = Math.round(r) - 1;
    [0, 1, 2].forEach(d => { pluck(c - d, a, 9 - d * 2, 1, d * 70); if (d) pluck(c + d, a, 9 - d * 2, 1, d * 70); });
  });
  repaint = () => draw(performance.now());
  new ResizeObserver(size).observe(canvas);
  size();
  revealed.then(() => OPACITY.forEach((_, i) => pluck(i, Math.PI / 2, 5, .8, 250 + i * 70)));

  /* ---------- Getting started ---------- */
  const steps = $$('button.step'), STEP_RESET = 3000; // ms after the last copy
  let stepTimer;
  function showSteps() {
    const n = steps.filter(s => s.classList.contains('done')).length;
    steps.forEach(s => { swap($('em', s), s.classList.contains('done') ? 'Copied' : 'Copy'); });
    $('#ship').classList.toggle('done', n === steps.length);
    swap($('#step-meta'), !n ? '2 lines of code' : n === steps.length ? 'Ready to ship' : `${n} of 3 done`);
  }
  steps.forEach(s => s.addEventListener('click', async () => {
    if (!await copy(s.dataset.copy)) return say('Copy was blocked. Select the text and copy it instead.');
    s.classList.add('done');
    showSteps();
    say('Copied');
    clearTimeout(stepTimer);
    stepTimer = setTimeout(() => { steps.forEach(x => x.classList.remove('done')); showSteps(); }, STEP_RESET);
  }));

  /* ---------- Foundations ---------- */
  const strands = $('#strands');
  const FOUNDATIONS = [
    ['colour', '#F2A541', '<rect x="236" y="106" width="16" height="48" fill="#F2A541"/><rect x="252" y="106" width="16" height="48" fill="#7FA0F0"/><rect x="268" y="106" width="16" height="48" fill="#5CC08F"/>'],
    ['type', '#7FA0F0', '<text x="260" y="144" text-anchor="middle" font-size="42" font-family="Yatra One" fill="#7FA0F0">Aa</text>'],
    ['spacing', '#5CC08F', '<path d="M236 108v44M241 108v44M251 108v44M271 108v44" stroke="#5CC08F" stroke-width="3" stroke-linecap="round"/>'],
    ['radius', '#EC7F6A', '<path d="M238.0 154.0L238.0 140.8L238.2 135.9L238.4 132.2L238.7 129.2L239.1 126.6L239.6 124.3L240.2 122.3L240.9 120.5L241.7 118.8L242.6 117.3L243.6 116.0L244.7 114.7L246.0 113.6L247.3 112.6L248.8 111.7L250.5 110.9L252.3 110.2L254.3 109.6L256.6 109.1L259.2 108.7L262.2 108.4L265.9 108.2L270.8 108.0L284.0 108.0" stroke="#EC7F6A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'],
    ['elevation', '#AE9EF0', '<rect x="250" y="122" width="34" height="34" rx="7" fill="#AE9EF0" opacity=".2"/><rect x="243" y="114" width="34" height="34" rx="7" fill="#AE9EF0" opacity=".4"/><rect x="236" y="106" width="34" height="34" rx="7" fill="#AE9EF0"/>'],
    ['motion', '#55C6CF', '<path d="M240 130h38" stroke="#24474C" stroke-width="2" stroke-linecap="round"/><circle class="ball" cx="240" cy="130" r="8" fill="#55C6CF"/>']
  ];
  strands.innerHTML = FOUNDATIONS.map(([name, c], i) => {
    const y = 40 + i * 36, d = `M84 ${y}C150 ${y} 170 130 214 130`;
    return `<g class="strand" role="img" tabindex="0" aria-label="${name}"><rect x="12" y="${y - 16}" width="100" height="34" fill="transparent"/><text x="20" y="${y + 4}" fill="${c}">${name}</text><path class="line" d="${d}" stroke="${c}"/></g>`;
  }).join('')
    + '<path class="rope" d="M214 130H284" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="214" cy="130" r="7" fill="#fff" pointer-events="none"/>'
    + FOUNDATIONS.map(f => `<g class="spec" pointer-events="none">${f[2]}</g>`).join('');
  const strandEls = $$('.strand', strands), specs = $$('.spec', strands);
  // The lines answer to the pointer, but a press anywhere on the picture opens the card.
  strands.addEventListener('click', e => $('.cover', strands.closest('.card')).dispatchEvent(new MouseEvent('click', e)));
  function showStrand(i) {
    strands.toggleAttribute('data-on', i >= 0);
    strandEls.forEach((g, k) => g.classList.toggle('on', k === i));
    specs.forEach((g, k) => g.classList.toggle('on', k === i));
    swap($('#strand-meta'), i < 0 ? '6 foundations' : `${i + 1} of 6: ${FOUNDATIONS[i][0]}`);
  }
  strandEls.forEach((g, i) => {
    // Hover only: nothing stays selected. Keyboard focus shows the same preview.
    g.addEventListener('pointerenter', () => showStrand(i));
    g.addEventListener('pointerleave', () => showStrand(-1));
    g.addEventListener('focus', () => { if (g.matches(':focus-visible')) showStrand(i); });
    g.addEventListener('blur', () => showStrand(-1));
  });

  /* ---------- Tokens: one value, whole page follows ---------- */
  const PRIMITIVES = [['color.brand.yellow', '#F2A541'], ['color.blue.400', '#75A0F0'], ['color.green.500', '#5CD662'], ['color.red.400', '#EA5F53'], ['color.violet.400', '#9875F0'], ['color.cyan.500', '#4DDEE5']];
  let prim = 0;
  $('#primitive').addEventListener('click', () => {
    prim = (prim + 1) % PRIMITIVES.length;
    const [name, hex] = PRIMITIVES[prim], tree = $('#tree');
    accent = hex;
    root.style.setProperty('--accent', hex);
    swap($('#primitive span'), name);
    tree.classList.add('run');
    tintUntil = still.matches ? 0 : performance.now() + 500;
    frame ||= requestAnimationFrame(tick);
    if (!typing) swap(answer, answerText());
  });

  $('#tree').addEventListener('animationend', () => $('#tree').classList.remove('run'));

  /* ---------- Components: touch one, get its code ---------- */
  const kit = $('#kit'), tile = c => $(`[data-c=${c}]`, kit);
  const VARIANTS = ['New', 'Beta', 'Hot'];
  // The part of the HTML that this press changes.
  const part = {
    avatar: t => t.getAttribute('aria-pressed') === 'true' ? '<i class="su-avatar-mark"></i>' : '<span class="su-avatar">',
    badge: t => `data-tone="${['success', 'info', 'error'][t.dataset.i]}"`,
    checkbox: t => `<input type="checkbox"${$('input', t).checked ? ' checked' : ''}>`,
    slider: t => `<input type="range" value="${$('input', t).value}">`,
    dots: t => [0, 1, 2].map(i => i === +t.dataset.i ? '<i data-on></i>' : '<i></i>').join(''),
    tabs: t => `<input type="radio" value="${+t.dataset.i + 1}" checked>`,
    switch: t => `<input role="switch"${$('input', t).checked ? ' checked' : ''}>`
  };
  function touch(t) {
    const same = t.classList.contains('on'), code = part[t.dataset.c](t);
    $$('.tile', kit).forEach(x => x.classList.toggle('on', x === t));
    $('#snippet-copy').dataset.copy = code;
    // The number tracks the slider live while it is dragged.
    (same && t.dataset.c === 'slider' ? setNow : swap)($('#snippet'), code);
  }
  const next = t => t.dataset.i = (+t.dataset.i + 1) % 3;
  tile('avatar').addEventListener('click', e => { const t = e.currentTarget; t.setAttribute('aria-pressed', t.getAttribute('aria-pressed') !== 'true'); touch(t); });
  tile('badge').addEventListener('click', e => { const t = e.currentTarget; t.setAttribute('aria-label', `Badge: ${VARIANTS[next(t)]}. Next variant`); $('.su-badge', t).dataset.tone = ['success', 'info', 'error'][t.dataset.i]; touch(t); });
  tile('dots').addEventListener('click', e => { const t = e.currentTarget; t.setAttribute('aria-label', `Page ${next(t) + 1} of 3. Next page`); $$('.su-dots i', t).forEach((d, i) => d.toggleAttribute('data-on', i === +t.dataset.i)); touch(t); });
  kit.addEventListener('input', e => {
    const t = e.target.closest('.tile');
    if (t.dataset.c === 'tabs') t.dataset.i = e.target.value - 1;
    touch(t);
  });

  /* ---------- Agent terminal ---------- */
  const QUERIES = [['chip.fill.chosen', 'chosen'], ['switch.fill.on', 'on'], ['checkbox.box.fill.ticked', 'ticked'], ['segmented.part.fill.chosen', 'chosen']];
  const ask = $('#ask'), answer = $('#answer');
  let query = 0, typing = 0;
  const answerText = () => `← ${accent} · ${QUERIES[query][1]}`;
  // Deletes back to the opening quote, then types the next name.
  function run() {
    clearInterval(typing);
    const q = `"${QUERIES[query][0]}"`;
    ask.setAttribute('aria-label', `Ask for another token. Current: ${QUERIES[query][0]}`);
    if (still.matches) { ask.textContent = q; answer.textContent = answerText(); return; }
    let pause = 8;
    swap(answer, '');
    typing = setInterval(() => {
      const now = ask.textContent;
      if (now === q) { if (!pause--) { clearInterval(typing); typing = 0; swap(answer, answerText()); } }
      else ask.textContent = q.startsWith(now) ? q.slice(0, now.length + 1) : now.slice(0, -1);
    }, 28);
  }
  ask.addEventListener('click', () => { query = (query + 1) % QUERIES.length; run(); });
  if (!still.matches) { ask.textContent = '"'; answer.textContent = ''; }
  const seen = new IntersectionObserver(([e]) => { if (e.isIntersecting) { seen.disconnect(); run(); } }, { threshold: .8 });
  revealed.then(() => seen.observe($('#term')));
  }

  /* ---------- Going to another page changes only the content. The left menu is never loaded again ----------
     The new page is fetched, its content and styles take the place of the old ones, and its scripts start fresh.
     Opened straight from the folder a page can't be fetched, so there links work the normal way. */
  if (!/^http/.test(location.protocol) || !window.DOMParser) return home();
  const main = $('#main'), icons = $('body > svg'), base = new Set(document.body.children);
  const full = (href, from = location.href) => new URL(href, from);
  const file = url => url.pathname.replace(/\/$/, '/index.html') + url.search;
  const mine = url => url.origin === location.origin && /\.html$/.test(file(url).split('?')[0]);
  const sheets = () => $$('link[rel=stylesheet]', document.head);
  // The address changes without a load, so what stays needs its whole address.
  [...sheets(), ...$$('link[rel=icon]', document.head)].forEach(l => l.setAttribute('href', l.href));
  $$('#top a, #top img, #side a').forEach(el => { const k = el.matches('a') ? 'href' : 'src'; if (el.getAttribute(k) !== '#') el.setAttribute(k, el[k]); });

  // What a page's scripts attach outside the content is let go when the page leaves.
  let page = new AbortController(), clocks = [];
  for (const target of [window, document, MediaQueryList.prototype]) {
    const add = target.addEventListener;
    target.addEventListener = function (type, fn, o) {
      const options = typeof o === 'object' && o ? o : { capture: !!o };
      return add.call(this ?? window, type, fn, options.signal ? options : { ...options, signal: page.signal });
    };
  }
  const every = window.setInterval;
  window.setInterval = (...a) => { const id = every(...a); clocks.push(() => clearInterval(id)); return id; };
  for (const name of ['MutationObserver', 'ResizeObserver', 'IntersectionObserver'])
    window[name] = class extends window[name] { constructor(...a) { super(...a); clocks.push(() => this.disconnect()); } };
  const forever = new AbortController().signal; // for the listeners below, which stay
  function leave() {
    page.abort();
    page = new AbortController();
    clocks.splice(0).forEach(stop => stop());
    [...document.body.children].forEach(el => { if (!base.has(el)) el.remove(); });
    delete root.dataset.held;
    root.style.removeProperty('--accent');
    repaint = () => {};
  }

  const texts = new Map();
  function get(url) {
    const key = file(url), had = texts.get(key);
    if (had && performance.now() - had.at < 20000) return had.text;
    const text = fetch(key, { signal: AbortSignal.timeout?.(8000) }).then(a => { if (!a.ok) throw 0; return a.text(); });
    text.catch(() => texts.delete(key));
    texts.set(key, { at: performance.now(), text });
    return text;
  }
  const links = (box, from) => $$('a', box).map(a => { const u = full(a.getAttribute('href'), from); return file(u) + (u.hash === '#main' ? '' : u.hash); });

  // The same menu: move the selected state. Another part of the website: its links open up and the others slide along.
  function pick(url) {
    const at = links(nav).indexOf(file(url)), next = $$('a', nav).filter((a, i) => links(nav)[i] === file(url)).at(-1);
    if (at < 0 || next.hasAttribute('aria-current') || next.matches('.parent')) return;
    const old = spot(), sub = next.closest('.sub'), line = $('.sub i', nav);
    $$('[aria-current]', nav).forEach(a => a.removeAttribute('aria-current'));
    next.setAttribute('aria-current', 'page');
    if (sub && line) { if (sub.style.getPropertyValue('--i')) sub.style.setProperty('--i', $$('a', sub).indexOf(next)); else next.prepend(line); }
    slide(old);
    reveal();
    save();
  }
  function menuFrom(doc, url) {
    const fresh = $('.side nav', doc), empty = $('#side', doc).hasAttribute('data-empty');
    side.toggleAttribute('data-empty', empty);
    // The links stay until the bar has slid out. On phones they go right away.
    if (empty) { if (roll() === panel) nav.replaceChildren(); return; }
    nav.setAttribute('aria-label', fresh.getAttribute('aria-label'));
    if (links(fresh, url).join() === links(nav).join()) return pick(url);
    const items = () => $$('.group > a, .group > .label', nav), top = el => el.getBoundingClientRect().top;
    const old = spot(), was = new Map(items().map(el => [el.textContent, top(el)])), focus = nav.contains(document.activeElement);
    const sub = $('.sub', nav), box = nav.getBoundingClientRect(), s = sub?.getBoundingClientRect();
    $$('a', fresh).forEach(a => a.setAttribute('href', full(a.getAttribute('href'), url)));
    nav.replaceChildren(...[...fresh.childNodes].map(n => document.adoptNode(n)));
    place();
    if (focus) $('[aria-current]', nav)?.focus({ preventScroll: true });
    if (!still.matches) {
      const moved = new Map(items().map(el => [el, (was.get(el.textContent) ?? top(el)) - top(el)]));
      moved.forEach((d, el) => { if (d) el.animate({ transform: [`translateY(${d}px)`, 'none'] }, SLIDE); });
      $('.sub', nav)?.animate({ opacity: [0, 1] }, { duration: 300, easing: 'ease-out' });
      if (sub) { // the old links fade where they were
        sub.inert = true;
        sub.removeAttribute('id');
        sub.style.cssText += `;position:absolute;margin:0;top:${s.top - box.top + nav.scrollTop}px;left:${s.left - box.left}px;width:${s.width}px;max-height:${nav.scrollHeight - (s.top - box.top + nav.scrollTop)}px;overflow:hidden`;
        $$('[aria-current]', sub).forEach(a => a.removeAttribute('aria-current'));
        $('i', sub)?.remove();
        nav.append(sub);
        sub.animate({ opacity: [1, 0] }, { duration: 180, easing: 'ease-out', fill: 'forwards' }).onfinish = () => sub.remove();
      }
      slide(old, moved.get($('[aria-current]', nav)) || 0);
    }
    reveal();
    save();
  }

  // What is still coming for a page. Removed when someone changes their mind, so it doesn't hold up the page they do want.
  const coming = new Set();
  const drop = () => { coming.forEach(l => l.remove()); coming.clear(); };
  const loaded = el => new Promise(done => { el.onload = el.onerror = done; setTimeout(done, 4000); });
  // Styles that both pages start with stay. The rest load unseen, then all change at once.
  async function styles(doc, url) {
    const now = sheets().filter(l => l.media !== 'not all'), want = $$('link[rel=stylesheet]', doc.head).map(l => full(l.getAttribute('href'), url).href);
    let same = 0;
    while (now[same] && now[same].href === want[same]) same++;
    const fresh = want.slice(same).map(href => { const l = document.createElement('link'); l.rel = 'stylesheet'; l.media = 'not all'; l.href = href; coming.add(l); return l; });
    const ready = Promise.all(fresh.map(loaded)), last = now.at(-1);
    last.after(...fresh);
    await ready;
    return { use() { fresh.forEach(l => { l.media = 'all'; }); now.slice(same).forEach(l => l.remove()); }, drop() { fresh.forEach(l => l.remove()); } };
  }
  const scriptsOf = (doc, url) => $$('script[src]', doc.head).map(s => full(s.getAttribute('src'), url).href).filter(src => !/\/(script|sutra-intro)\.js/.test(src));
  // Fetched while the old page is still there, so the new one never waits for them on an empty screen.
  const warm = (doc, url) => Promise.all(scriptsOf(doc, url).map(src => {
    const l = document.createElement('link'), done = loaded(l);
    l.rel = 'preload';
    l.as = 'script';
    l.href = src;
    coming.add(l);
    document.head.append(l);
    return done.then(() => l.remove());
  }));
  const scripts = (doc, url) => Promise.all(scriptsOf(doc, url).map(src => {
    const s = document.createElement('script'), done = loaded(s);
    s.async = false; // in the order of the page
    s.src = src;
    document.head.append(s);
    return done.then(() => s.remove());
  }));

  let turn = 0, changing = Promise.resolve(), shown = file(location), aim = shown, swapping = false, entry = history.state?.sutra ?? 0;
  let slow;
  const heights = new Map();
  const settled = () => { clearTimeout(slow); delete root.dataset.busy; };
  // Pressed the page that is still open while another one is on its way: stay here after all.
  function stay() { turn++; drop(); aim = shown; settled(); mark(); pick(full(location.href)); }
  history.scrollRestoration = 'manual';
  if (history.state?.y) scrollTo({ top: history.state.y, behavior: 'instant' });
  history.replaceState({ sutra: entry, find: history.state?.find }, '');
  const note = () => { if (aim === shown) heights.set(entry, scrollY); };
  const jump = (url, y) => { const el = url.hash.length > 1 && document.getElementById(url.hash.slice(1)); y === undefined && el && el !== main ? el.scrollIntoView({ behavior: 'instant' }) : scrollTo({ top: y ?? 0, behavior: 'instant' }); };

  async function go(url, back) {
    const me = ++turn, inMenu = side.contains(document.activeElement) || bar.contains(document.activeElement);
    if (!swapping) drop();
    aim = file(url);
    mark(url);
    pick(url);
    clearTimeout(slow);
    slow = setTimeout(() => { if (me === turn && aim !== shown) root.dataset.busy = ''; }, 250); // it takes a while: the page dims, so you see that your press worked
    let doc, css;
    try {
      doc = new DOMParser().parseFromString(await get(url), 'text/html');
      if (me !== turn) return;
      if (!$('#main', doc)) throw 0;
      await changing.catch(() => {}); // the styles are compared with what is really on the page
      if (me !== turn) return;
      [css] = await Promise.all([styles(doc, url), warm(doc, url)]);
      await changing;
      if (me !== turn) return css.drop();
    } catch { css?.drop(); if (me === turn) back ? location.reload() : location.assign(url); return; }
    swapping = true;
    coming.clear();
    const from = shown, card = path => { const [, part, id] = path.match(/(foundations|components)\/([\w-]+)\.html/) || [], el = id && $('.overview') && (part === 'components' ? $(`[data-card="${id}"]`) : document.getElementById(id)); return el && [[$('.demo', el), 'panel'], [$('.body h2,.body h3', el), 'title']]; };
    const name = parts => parts?.forEach(([el, n]) => { el.style.viewTransitionName = n; });
    async function change() {
      // Back, pressed just while another page came in: the address has moved on, so it needs its own again.
      if (!back || file(location) !== file(url)) { entry = Date.now(); history.pushState({ sutra: entry }, '', url); }
      shown = file(url);
      swapping = false;
      if (aim === shown) settled();
      leave();
      document.title = doc.title;
      css.use();
      $$('body > svg symbol', doc).forEach(s => { if (!document.getElementById(s.id)) icons.append(document.adoptNode(s)); });
      menuFrom(doc, url);
      main.replaceChildren(...[...$('#main', doc).childNodes].map(n => document.adoptNode(n)));
      wire(main);
      home();
      await scripts(doc, url);
      jump(url, back ? heights.get(entry) ?? 0 : undefined);
      if (!inMenu) main.focus({ preventScroll: true });
    }
    const small = card(file(url)); // a card on the Foundations or Components page grows into its page, and shrinks back
    const grows = document.startViewTransition && !still.matches && !waving && (small || /(foundations|components)\.html$/.test(shown === from && file(url)) && from.startsWith(file(url).replace('.html', '/')));
    if (grows) {
      name(small);
      const vt = document.startViewTransition(async () => { await change(); name(card(from)); });
      changing = vt.updateCallbackDone.catch(() => {});
      vt.ready.catch(() => {});
      vt.finished.catch(() => {}).finally(() => card(from)?.forEach(([el]) => { el.style.viewTransitionName = ''; }));
      return;
    }
    changing = (async () => {
      const fade = (to, ms) => still.matches ? null : main.animate({ opacity: [to ? 0 : getComputedStyle(main).opacity, to] }, { duration: ms, easing: 'ease-out', fill: 'forwards' });
      const out = fade(0, 110);
      await out?.finished;
      try { await change(); } finally { fade(1, 220)?.finished.then(a => a.cancel()); out?.cancel(); }
    })();
  }

  // After Back the address changes at once, but the old page is still there. Its links count from its own address.
  const hit = e => { const a = e.target.closest?.('a[href]'); if (!a || a.target || a.hasAttribute('download') || a.dataset.soon) return null; const url = full(a.getAttribute('href'), location.origin + shown); return mine(url) ? url : null; };
  const stays = { signal: forever };
  document.addEventListener('click', e => {
    const url = hit(e);
    if (!url || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (file(url) === aim && aim !== shown) return e.preventDefault(); // already on its way
    if (file(url) === shown && file(location) === shown && !swapping) { if (aim !== shown) stay(); if (!url.hash) { e.preventDefault(); if (location.hash) history.replaceState(history.state, '', url); mark(); scrollTo({ top: 0 }); } return; }
    e.preventDefault();
    go(url);
  }, stays);
  for (const type of ['pointerover', 'focusin']) document.addEventListener(type, e => { const url = hit(e); if (url && file(url) !== shown) get(url); }, stays); // fetched while you point, so it's there when you press
  addEventListener('scroll', note, { passive: true, ...stays });
  addEventListener('popstate', e => {
    entry = e.state?.sutra ?? 0;
    const url = full(location.href);
    if (file(url) === shown && !swapping) { stay(); return jump(url, heights.get(entry)); }
    go(url, true);
  }, stays);
  addEventListener('pagehide', () => { try { history.replaceState({ ...history.state, sutra: entry, y: scrollY }, ''); } catch {} }, stays);
  home();
})();
