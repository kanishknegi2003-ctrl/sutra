/* Selection toolbar behaviour. Needs float.js and ai.js. Event: "rewrite:ask" with { text, how, put }: how is the data-how of the button, and put('new words') answers.
   "rewrite:keep" with { text } and "rewrite:undo" tell what happened next. Escape closes it. */
(() => {
  const { make, write } = window.SutraAI;
  const bar = make(`<div class="su-rewrite" popover="manual" role="toolbar" aria-label="Rewrite"><div data-before>${[['short', 'Shorter'], ['kind', 'Friendlier'], ['fix', 'Fix spelling']].map(([k, n]) => `<button type="button" class="su-chip" data-size="small" data-how="${k}"><span>${n}</span></button>`).join('')}</div><div data-after><span class="su-rewrite-note" role="status">Better?</span><button type="button" class="btn" data-type="primary" data-size="sm" data-undo><span class="lab">Undo</span></button><button type="button" class="btn" data-type="secondary" data-size="sm" data-keep><span class="lab">Keep it</span></button></div></div>`);
  document.body.append(bar);
  let host, range, part, old, free;
  const by = () => ({ getBoundingClientRect: () => (part || range).getBoundingClientRect() });
  function open() { bar.dataset.is = part ? 'done' : ''; if (!bar.matches(':popover-open')) bar.showPopover(); free?.(); free = window.SutraFloat(bar, by(), { side: 'top', gap: 8 }); bar.getBoundingClientRect(); bar.dataset.seen = ''; }
  function close() { free?.(); free = null; delete bar.dataset.seen; setTimeout(() => { if (!bar.dataset.hasOwnProperty('seen') && bar.matches(':popover-open')) bar.hidePopover(); }, 160); }
  const tell = (type, detail = {}) => host.dispatchEvent(new CustomEvent(type, { bubbles: true, detail }));
  function settle(keep) {
    if (!part) return;
    part.writing?.stop();
    const text = keep ? part.textContent : old, p = part;
    part = null; close();
    p.replaceChildren(text);
    delete p.dataset.new;
    setTimeout(() => { if (p.isConnected) { const around = p.parentNode; p.replaceWith(...p.childNodes); around.normalize(); } }, 300);
    tell(keep ? 'rewrite:keep' : 'rewrite:undo', { text });
    host.focus({ preventScroll: true });
  }
  function look() {
    if (part) return;
    const s = getSelection(), r = s.rangeCount && s.getRangeAt(0), at = r && !s.isCollapsed && (r.commonAncestorContainer.nodeType === 1 ? r.commonAncestorContainer : r.commonAncestorContainer.parentElement).closest('[data-rewrite]');
    if (!at || !s.toString().trim()) { if (!bar.contains(document.activeElement)) close(); return; }
    host = at; range = r.cloneRange(); open();
  }
  document.addEventListener('pointerup', e => { if (!bar.contains(e.target)) setTimeout(look); });
  document.addEventListener('keyup', e => { if (e.key === 'Shift' || (e.shiftKey && e.key.startsWith('Arrow')) || (e.key === 'a' && (e.metaKey || e.ctrlKey))) look(); });
  document.addEventListener('keydown', e => {
    if (!bar.matches(':popover-open')) return;
    if (e.key === 'Escape') { if (part) settle(false); else { close(); host?.focus({ preventScroll: true }); } }
    if (e.key === 'Tab' && !bar.contains(e.target) && !e.shiftKey) { e.preventDefault(); bar.querySelector('button:is([data-is=done] [data-undo],:not([data-is=done]) > [data-before] button)')?.focus(); }
  });
  bar.addEventListener('pointerdown', e => e.preventDefault()); // The words stay selected.
  bar.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.keep !== undefined || b.dataset.undo !== undefined) return settle(b.dataset.keep !== undefined);
    old = range.toString();
    part = document.createElement('span');
    part.className = 'su-rewrite-part su-ai-shine';
    part.textContent = old;
    range.deleteContents(); range.insertNode(part);
    getSelection().removeAllRanges();
    close();
    const mine = part;
    tell('rewrite:ask', { text: old, how: b.dataset.how, put: async words => {
      if (part !== mine || !part.isConnected) return;
      mine.classList.remove('su-ai-shine'); mine.dataset.new = '';
      await write(mine, window.SutraAI.safe(words)).done;
      if (part === mine) { open(); bar.querySelector('[data-keep]').focus({ preventScroll: true }); }
    } });
  });
})();
