/* Shared by the AI components: writes words one after the other, the way an answer comes in.
   const writing = SutraAI.write(box, html, { speed }) clears the box and writes html into it. writing.stop() stops, and writing.done tells when it ends, with true if it was finished.
   Something with data-whole, such as the number of a source, comes in one piece. */
(() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const safe = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const make = html => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const icon = id => `<svg class="su-icon" aria-hidden="true"><use href="#icon-${id}"/></svg>`;
  // The mark at the start of a row. skip adds the line for something that was left out.
  const mark = skip => `<span class="su-ai-mark" aria-hidden="true"><span class="su-spin"><i></i></span>${['check yes', 'close no', ...(skip ? ['remove skip'] : [])].map(m => { const [i, k] = m.split(' '); return `<svg data-${k}><use href="#icon-${i}"/></svg>`; }).join('')}</span>`;
  function* parts(from, to) {
    for (const n of [...from.childNodes]) {
      if (n.nodeType === 3) for (const w of n.data.split(/(?<=\s)/)) { if (w.trim()) { const s = document.createElement('span'); s.className = 'su-ai-word'; s.textContent = w; to.append(s); yield to; } else to.append(w); }
      else if (n.nodeType === 1) { const c = n.cloneNode(n.matches('[data-whole],svg')); to.append(c); if (n.matches('[data-whole],svg')) yield to; else yield* parts(n, c); }
    }
  }
  function write(box, html, { speed = 45 } = {}) {
    box.writing?.stop();
    const t = document.createElement('template'), caret = make('<span class="su-ai-caret" aria-hidden="true"></span>');
    t.innerHTML = html;
    box.replaceChildren();
    box.setAttribute('aria-busy', 'true'); // Screen readers wait for the whole answer.
    let clock, finish;
    const done = new Promise(r => { finish = r; }), steps = parts(t.content, box);
    const end = all => { clearTimeout(clock); caret.remove(); box.setAttribute('aria-busy', 'false'); if (all) box.innerHTML = html; if (box.writing === me) box.writing = null; finish(all); };
    const me = { done, stop: () => end(false) };
    box.writing = me;
    const step = () => {
      if (!box.isConnected) return end(false);
      const s = steps.next();
      if (s.done) return setTimeout(() => { if (box.writing === me) end(true); }, 500); // The last word has faded to its own colour by then.
      s.value.append(caret);
      clock = setTimeout(step, speed * (.6 + Math.random() * .8));
    };
    if (calm.matches) end(true); else step();
    return me;
  }
  window.SutraAI = { write, safe, make, icon, mark, calm };
})();
