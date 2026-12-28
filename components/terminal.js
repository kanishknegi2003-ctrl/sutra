/* Terminal behaviour. SutraTerminal.add(el, 'Found 3 onions', 'good') puts a line at the end. SutraTerminal.run(el, [[words, kind], …], { speed }) types a list of them, and commands letter by letter.
   The view follows the newest line, unless someone scrolled up. */
(() => {
  const { calm } = window.SutraAI, box = el => el.querySelector('.su-term-lines'), runs = new WeakMap(), wait = ms => new Promise(r => setTimeout(r, calm.matches ? 0 : ms));
  const near = b => b.scrollHeight - b.clientHeight - b.scrollTop < 30;
  function add(el, words, kind = '') {
    const b = box(el), p = document.createElement('p'), stay = near(b);
    if (kind) p.dataset.kind = kind;
    p.textContent = words;
    b.append(p);
    if (stay) b.scrollTo({ top: b.scrollHeight, behavior: calm.matches ? 'auto' : 'smooth' });
    return p;
  }
  async function run(el, lines, { speed = 380 } = {}) {
    const me = {};
    runs.set(el, me); el.dataset.busy = '';
    const on = () => runs.get(el) === me && el.isConnected;
    for (const [words, kind] of lines) {
      if (!on()) return false;
      if (kind === 'run') { const p = add(el, '', kind); for (const c of words) { if (!on()) return false; p.textContent += c; await wait(28); } await wait(speed); }
      else { add(el, words, kind); await wait(speed * (.5 + Math.random())); }
    }
    if (!on()) return false;
    delete el.dataset.busy;
    return true;
  }
  const stop = el => { runs.delete(el); delete el.dataset.busy; };
  document.querySelectorAll('.su-term-lines').forEach(b => { b.scrollTop = b.scrollHeight; });
  window.SutraTerminal = { add, run, stop };
})();
