/* Prompt input behaviour. Enter sends, Shift and Enter starts a new line, and Escape stops an answer. Files can be picked or dropped on the box.
   Events: "prompt:send" with { text, uses } where uses are the chips that are on, "prompt:stop", and "prompt:files" with { files, added } when files change.
   Put data-busy on the box while the answer is coming. */
(() => {
  const { make, safe, icon } = window.SutraAI, box = e => e.target.closest?.('.su-prompt:not([data-state=disabled])');
  const tell = (el, type, detail = {}) => el.dispatchEvent(new CustomEvent(type, { bubbles: true, detail }));
  const size = n => n < 1e6 ? `${Math.max(1, Math.round(n / 1e3))} KB` : `${(n / 1e6).toFixed(1)} MB`;
  const file = ({ name, note, src }) => `<span class="su-prompt-file" data-closable>${src ? `<img src="${safe(src)}" alt="">` : `<span class="su-prompt-kind">${icon('file')}</span>`}<span>${safe(name)}<small>${safe(note)}</small></span><button type="button" class="su-x" data-close aria-label="Remove ${safe(name)}">${icon('close')}</button></span>`;
  function add(el, list) {
    const row = el.querySelector('.su-prompt-files'), added = [...list].map(f => ({ name: f.name, note: size(f.size), src: f.type.startsWith('image/') ? URL.createObjectURL(f) : '', file: f }));
    added.forEach(f => { const chip = make(file(f)); row.append(chip); if (!window.SutraAI.calm.matches) chip.animate([{ opacity: 0, transform: 'scale(.9)' }, {}], { duration: 250, easing: 'ease-out' }); });
    if (added.length) tell(el, 'prompt:files', { added });
  }
  function send(el) {
    const input = el.querySelector('textarea'), text = input.value.trim();
    if (el.hasAttribute('data-busy')) return tell(el, 'prompt:stop');
    input.focus();
    if (!text) return;
    input.value = '';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    tell(el, 'prompt:send', { text, uses: [...el.querySelectorAll('.su-chip :checked')].map(i => i.value) });
  }
  document.addEventListener('submit', e => { const el = box(e); if (el) { e.preventDefault(); send(el); } });
  document.addEventListener('keydown', e => {
    const el = box(e);
    if (!el) return;
    if (e.key === 'Escape' && el.hasAttribute('data-busy')) tell(el, 'prompt:stop');
    if (e.key === 'Enter' && !e.shiftKey && !e.isComposing && e.target.matches('textarea')) { e.preventDefault(); if (!el.hasAttribute('data-busy')) send(el); }
  });
  document.addEventListener('click', e => { const el = box(e); if (el && !e.target.closest('button,label,input,textarea,.su-prompt-file')) el.querySelector('textarea').focus(); });
  document.addEventListener('change', e => { const el = box(e); if (el && e.target.type === 'file') { add(el, e.target.files); e.target.value = ''; } });
  document.addEventListener('su:close', e => { const el = box(e); if (el) tell(el, 'prompt:files', { added: [], removed: [...el.querySelectorAll('.su-prompt-file')].indexOf(e.target) }); });
  // Dropping a file.
  document.addEventListener('dragover', e => { const el = box(e); document.querySelectorAll('.su-prompt[data-drop]').forEach(o => { if (o !== el) delete o.dataset.drop; }); if (el && e.dataTransfer?.types.includes('Files')) { e.preventDefault(); el.dataset.drop = ''; } });
  document.addEventListener('dragleave', e => { const el = box(e); if (el && !el.contains(e.relatedTarget)) delete el.dataset.drop; });
  document.addEventListener('drop', e => { const el = box(e); if (el && e.dataTransfer.files.length) { e.preventDefault(); delete el.dataset.drop; add(el, e.dataTransfer.files); } });
  window.SutraPrompt = { file, arrow: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 11C6 11 10.42 5 12 5C13.58 5 18 11 18 11M12 5.5V19"/></svg>` };
})();
