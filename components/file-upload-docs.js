(() => {
  const { escape: x, icon } = window.SutraKit;
  const ROWS = { busy: ['resume-final-final-2.pdf', '62% of 1.4 MB', 'file', .62], done: ['proof-of-lunch.jpg', '840 KB', 'image', 1, 'ramen'], failed: ['whole-holiday.zip', 'It didn’t get through', 'folder', .3] };
  const file = s => { const [n, t, i, p, pic] = ROWS[s]; return `<li class="su-upload-file" data-state="${s}" style="--p:${p}">
      <span class="su-upload-pic">${icon(i, '')}${pic ? `<img src="../assets/samples/${pic}.svg" alt="">` : ''}</span>
      <span class="su-upload-words"><span>${n}</span><small>${t}</small></span>
      ${icon('check_circle', 'su-upload-mark')}
      <button type="button" class="su-x" data-again aria-label="Try again">${icon('replay', '')}</button>
      <button type="button" class="su-x" data-drop aria-label="Remove ${n}">${icon('close', '')}</button>
      <span class="su-upload-bar"></span>
    </li>`; };
  const SET = { photos: ['Show us the damage', 'Up to 4 photos', 'JPG or PNG, up to 5 MB each', 'image/*', 'Add photos'], papers: ['Your resume', 'One file is enough. We believe in you', 'PDF, up to 5 MB', '.pdf', 'Choose a file'] };
  const html = (v, id) => { const s = SET[v.type || 'photos'], many = v.type !== 'papers', st = v.state; return `<div class="field su-upload" data-upload data-send data-max="5"${many ? ' data-most="4"' : ''} data-required${v.look === 'row' ? ' data-look="row"' : ''}${st === 'disabled' ? ' data-disabled' : ''}${['hover', 'focused', 'over'].includes(st) ? ` data-state="${st}"` : ''}>
  <label class="field-label" for="${id}">${x(v.label || s[0])}</label>
  <div class="su-upload-drop">
    ${icon('upload', '')}
    <span><b>${s[4]}</b> or drop ${many ? 'them' : 'it'} here</span>
    <small>${s[2]}</small>
    <input type="file" id="${id}" name="${id}" accept="${s[3]}"${many ? ' multiple' : ''} aria-describedby="${id}-${st === 'error' ? 'error' : 'help'}"${st === 'error' ? ' aria-invalid="true"' : ''}${st === 'disabled' ? ' disabled' : ''}>
  </div>
  <ul class="su-upload-list" aria-label="Your files">${v.rows ? `\n    ${v.rows.map(file).join('\n    ')}\n  ` : ''}</ul>
  <div class="field-foot">
    <span class="field-help" id="${id}-help">${x(v.help || s[1])}</span>
    <span class="field-error" id="${id}-error">${icon('info', '')}${many ? 'Add at least one photo' : 'Add your resume'}</span>
  </div>
</div>`; };
  // The page has nowhere to send files, so it only pretends to. Nothing leaves the computer.
  const pretend = e => {
    const up = e.target.closest('.su-upload').upload, { row } = e.detail, breaks = e.type === 'upload:add' && document.getElementById('breaks')?.checked;
    let p = 0;
    const step = () => { if (!row.isConnected) return; p += .06 + Math.random() * .12; if (breaks && p > .5) return up.fail(row); if (p >= 1) return up.done(row); up.progress(row, p); setTimeout(step, 180); };
    setTimeout(step, 200);
  };
  window.SutraPage({
    controls: [
      { kind: 'state', options: ['default', 'hover', 'focused', 'over', 'error', 'disabled'] },
      { kind: 'seg', id: 'type', label: 'Type', options: Object.keys(SET) }, { kind: 'seg', id: 'look', label: 'Look', options: ['box', 'row'] },
      { kind: 'toggle', id: 'breaks', label: 'Bad internet' },
      { kind: 'text', id: 'label', label: 'Label', hint: v => SET[v.type][0] }, { kind: 'text', id: 'help', label: 'Help text', hint: v => SET[v.type][1] },
    ],
    html, own: '.su-upload-list', start: root => root.querySelectorAll('.su-upload').forEach(el => window.SutraUpload(el)),
    events: { 'upload:add': pretend, 'upload:again': pretend },
    hero: `<div style="width:284px">${html({ look: 'box' }, 'hero').replace(/\s*<div class="field-foot">[^]*<\/div>(?=\s*<\/div>$)/, '').replace(/\s*<label[^]*?<\/label>/, '')}</div>`,
    examples: {
      all: [['Default', {}], ['Hover', { state: 'hover' }], ['Focused', { state: 'focused' }], ['Files hang above it', { state: 'over' }], ['Error', { state: 'error' }], ['Disabled', { state: 'disabled' }]],
      ways: [['Files on their way, there, and lost', { rows: ['busy', 'done', 'failed'] }], ['One line', { look: 'row', type: 'papers', rows: ['busy'], label: '', help: '' }]],
    },
  });
})();
