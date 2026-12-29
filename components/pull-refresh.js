/* Pull to refresh behaviour. Needs shared.js. It works for every .su-pull, also ones added later: run SutraPull(element) for those.
   When it is pulled far enough and let go, or its button is pressed, it sends "pull:refresh". Fetch what is new, then call element.pull.done(), or element.pull.done('3 new') to say what came.
   element.pull.start() does the same from code. The words are in data-words, with a comma between them: while pulling, when it is enough, while fetching, and at the end. */
(() => {
  const made = new WeakMap(), ENOUGH = 64;
  function pull(root) {
    const list = root.querySelector('.su-pull-list'), say = root.querySelector('.su-pull-words'), button = root.querySelector(':scope>.btn');
    const words = () => { const w = (root.dataset.words || '').split(',').map(s => s.trim()); return { pull: w[0] || 'Pull to refresh', ready: w[1] || 'Let go', busy: w[2] || 'Fetching', done: w[3] || 'All fresh' }; };
    let held, closing;
    const state = (s, text) => { if (s) root.dataset.state = s; else delete root.dataset.state; if (s && say) { const t = text || words()[s]; if (say.textContent !== t) say.textContent = t; } };
    const put = y => { root.style.setProperty('--y', `${y}px`); root.style.setProperty('--p', Math.min(1, y / ENOUGH)); };
    const waiting = () => ['busy', 'done'].includes(root.dataset.state);
    function start() {
      if (waiting()) return;
      clearTimeout(closing);
      list.scrollTo({ top: 0 });
      state('busy'); put(ENOUGH);
      say?.setAttribute('role', 'status');
      root.dispatchEvent(new CustomEvent('pull:refresh', { bubbles: true }));
    }
    function done(text) { if (root.dataset.state !== 'busy') return; state('done', text); closing = setTimeout(() => { put(0); closing = setTimeout(() => state(''), 300); }, 900); }
    const down = (x, y) => { if (!waiting() && list.scrollTop <= 0) held = { x, y, on: false }; };
    // It follows the finger and gets heavier the further it goes.
    function move(x, y) {
      if (!held) return false;
      const d = y - held.y;
      if (!held.on) { if (d < 6 || Math.abs(x - held.x) > d || list.scrollTop > 0) { if (d < -6 || Math.abs(x - held.x) > 10) held = null; return false; } held.on = true; held.y += 6; root.dataset.held = ''; clearTimeout(closing); }
      const far = Math.max(0, y - held.y), at = far < ENOUGH * 1.5 ? far / 1.5 : ENOUGH + Math.sqrt(far - ENOUGH * 1.5) * 4;
      put(at); state(at >= ENOUGH ? 'ready' : 'pull');
      return true;
    }
    function up(gone) {
      if (!held?.on) { held = null; return; }
      held = null;
      const go = root.dataset.state === 'ready' && !gone;
      delete root.dataset.held;
      if (go) { state(''); start(); } else { put(0); closing = setTimeout(() => state(''), 300); }
    }
    // Fingers: only when the list is at its top does the pull take over from scrolling.
    list.addEventListener('touchstart', e => { if (e.touches.length === 1) down(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
    list.addEventListener('touchmove', e => { if (move(e.touches[0].clientX, e.touches[0].clientY) && e.cancelable) e.preventDefault(); }, { passive: false });
    list.addEventListener('touchend', () => up()); list.addEventListener('touchcancel', () => up(true));
    // A mouse can pull too.
    list.addEventListener('pointerdown', e => {
      if (e.pointerType !== 'mouse' || e.button) return;
      down(e.clientX, e.clientY);
      const m = n => move(n.clientX, n.clientY), stop = n => { const on = held?.on; for (const [t, f] of [['pointermove', m], ['pointerup', stop], ['pointercancel', stop]]) removeEventListener(t, f); up(n.type === 'pointercancel'); if (on) { const no = c => { c.preventDefault(); c.stopPropagation(); }; addEventListener('click', no, { capture: true, once: true }); setTimeout(() => removeEventListener('click', no, true)); } };
      addEventListener('pointermove', m); addEventListener('pointerup', stop); addEventListener('pointercancel', stop);
    });
    list.addEventListener('dragstart', e => e.preventDefault());
    button?.addEventListener('click', start);
    return root.pull = { start, done };
  }
  window.SutraPull = root => { let p = made.get(root); if (!p) made.set(root, p = pull(root)); return p; };
  document.querySelectorAll('.su-pull').forEach(window.SutraPull);
})();
