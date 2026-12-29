/* File upload behaviour. Needs shared.js. Runs on every .field[data-upload]. For one added later, run SutraUpload(element).
   In a normal form the chosen files go along with it, and there is nothing else to do.
   With data-send your own code sends them. Listen for "upload:add" with { file, row }, then call element.upload.progress(row, 0.4), element.upload.done(row) or element.upload.fail(row, 'No internet'). "upload:again" with { file, row } asks to try once more.
   "upload:remove" with { file } comes when one is taken away.
   data-most="4" is how many files, data-max="5" how many MB each may be. The accept attribute of the input says which kinds. What doesn't fit is not added, and the help line says why. */
(() => {
  const { leave } = window.SutraParts, made = new WeakMap();
  const size = n => n >= 1048576 ? `${(n / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`;
  const icon = (id, cls = '') => `<svg${cls ? ` class="${cls}"` : ''} aria-hidden="true"><use href="#icon-${id}"/></svg>`;
  const fits = (file, accept) => !accept || accept.split(',').map(a => a.trim().toLowerCase()).some(a => a.startsWith('.') ? file.name.toLowerCase().endsWith(a) : a.endsWith('/*') ? file.type.startsWith(a.slice(0, -1)) : file.type === a);
  function upload(root) {
    const input = root.querySelector('input[type=file]'), list = root.querySelector('.su-upload-list'), help = root.querySelector('.field-help'), error = root.querySelector('.field-error');
    const files = new Map(); // Each row and its file.
    let deep = 0;
    const tell = (name, detail) => root.dispatchEvent(new CustomEvent(name, { bubbles: true, detail }));
    const mark = words => { input.setAttribute('aria-invalid', !!words); if (words && error) error.lastChild.textContent = words; const by = words ? error : help; if (by?.id) input.setAttribute('aria-describedby', by.id); };
    const note = (row, words) => { row.querySelector('small').textContent = words; };
    // The input holds the same files as the rows, so a form sends the right ones.
    function keep() { try { const all = new DataTransfer(); files.forEach(f => all.items.add(f)); input.files = all.files; } catch {} }
    function add(chosen) {
      const most = input.multiple ? Number(root.dataset.most || Infinity) : 1, max = Number(root.dataset.max || Infinity);
      let wrong = '';
      if (!input.multiple && chosen.length) files.forEach((_, row) => remove(row, true));
      for (const file of chosen) {
        if (!fits(file, input.accept)) { wrong = `${file.name} is another kind of file`; continue; }
        if (file.size > max * 1048576) { wrong = `${file.name} is ${size(file.size)}. The most is ${max} MB`; continue; }
        if (files.size >= most) { wrong = `${most} ${most === 1 ? 'file is' : 'files are'} the most`; break; }
        const row = document.createElement('li');
        row.className = 'su-upload-file';
        row.innerHTML = `<span class="su-upload-pic">${icon(file.type.startsWith('image/') ? 'image' : 'file')}</span><span class="su-upload-words"><span></span><small></small></span>${icon('check_circle', 'su-upload-mark')}<button type="button" class="su-x" data-again aria-label="Try again">${icon('replay')}</button><button type="button" class="su-x" data-drop>${icon('close')}</button><span class="su-upload-bar"></span>`;
        row.querySelector('.su-upload-words span').textContent = file.name;
        row.querySelector('[data-drop]').setAttribute('aria-label', `Remove ${file.name}`);
        if (/^image\//.test(file.type)) { const img = new Image(), url = URL.createObjectURL(file); img.alt = ''; img.onload = img.onerror = e => { URL.revokeObjectURL(url); if (e.type === 'error') img.remove(); }; img.src = url; row.firstChild.append(img); }
        files.set(row, file);
        list.append(row);
        row.animate?.([{ opacity: 0, transform: 'translateY(-6px)' }, { opacity: 1, transform: 'none' }], { duration: 300, easing: 'cubic-bezier(.3,.9,.3,1)' });
        if (root.hasAttribute('data-send')) { progress(row, 0); tell('upload:add', { file, row }); } else done(row);
      }
      keep(); mark(wrong);
    }
    function remove(row, quiet) { const file = files.get(row); files.delete(row); keep(); leave(row); if (!quiet) { mark(''); tell('upload:remove', { file }); input.focus({ preventScroll: true }); } }
    const progress = (row, p) => { const f = files.get(row); if (!f) return; row.dataset.state = 'busy'; row.style.setProperty('--p', p); note(row, `${Math.round(p * 100)}% of ${size(f.size)}`); };
    const done = row => { const f = files.get(row); if (!f) return; row.style.setProperty('--p', 1); row.dataset.state = 'done'; note(row, size(f.size)); };
    const fail = (row, words = 'It didn’t get through') => { if (!files.has(row)) return; row.dataset.state = 'failed'; note(row, words); };
    input.addEventListener('change', () => add([...input.files].filter(f => ![...files.values()].includes(f))));
    list.addEventListener('click', e => {
      const row = e.target.closest('.su-upload-file');
      if (e.target.closest('[data-drop]')) { if (files.has(row)) remove(row); else leave(row); }
      if (e.target.closest('[data-again]') && files.has(row)) { progress(row, 0); tell('upload:again', { file: files.get(row), row }); }
    });
    // Files from the desktop can be let go anywhere on the box.
    root.addEventListener('dragenter', e => { if (input.disabled || !e.dataTransfer?.types.includes('Files')) return; deep++; root.toggleAttribute('data-over', true); });
    root.addEventListener('dragleave', () => { deep = Math.max(0, deep - 1); if (!deep) root.removeAttribute('data-over'); });
    root.addEventListener('dragover', e => { if (e.dataTransfer?.types.includes('Files')) { e.preventDefault(); e.dataTransfer.dropEffect = input.disabled ? 'none' : 'copy'; } });
    root.addEventListener('drop', e => { e.preventDefault(); deep = 0; root.removeAttribute('data-over'); if (!input.disabled) add([...e.dataTransfer.files]); });
    const check = () => { const empty = root.hasAttribute('data-required') && !files.size; mark(empty ? root.dataset.wrong || 'Choose a file' : ''); return !empty; };
    return root.upload = { add, progress, done, fail, check, get files() { return [...files.values()]; } };
  }
  window.SutraUpload = root => { let u = made.get(root); if (!u) made.set(root, u = upload(root)); return u; };
  document.querySelectorAll('.field[data-upload]').forEach(window.SutraUpload);
})();
