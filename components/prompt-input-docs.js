(() => {
  const { icon, escape: x } = window.SutraKit, { file, arrow } = window.SutraPrompt, { buttons, rows, put } = window.SutraVoice;
  const FILES = [{ name: 'fridge.jpg', note: '1.2 MB', src: '../assets/samples/ramen.svg' }, { name: 'allergies.pdf', note: '84 KB', src: '' }];
  const html = v => { const off = v.state === 'disabled' ? ' disabled' : ''; return `<form class="su-ai su-prompt" aria-label="Ask the kitchen"${v.state === 'working' ? ' data-busy' : ''}${['focused', 'disabled'].includes(v.state) ? ` data-state="${v.state}"` : ''}>
  <div class="su-prompt-files">${v.files ? v.list.map(file).join('') : ''}</div>
  <div class="field" data-text data-many data-max-rows="6"><div class="field-box"><textarea class="field-input" rows="${v.rows || 2}" aria-label="Your question" placeholder="${x(v.hint)}"${off}></textarea></div></div>
  <div class="su-prompt-foot">
    <label class="su-x">${icon('attach')}<input type="file" multiple aria-label="Add files"${off}></label>${v.tools ? `
    <label class="su-chip" data-size="small"><input type="checkbox" value="web"${off}>${icon('globe', '')}<span>Search</span></label>
    <label class="su-chip" data-size="small"><input type="checkbox" value="think"${off}>${icon('brain', '')}<span>Think hard</span></label>` : ''}
    <span class="su-prompt-end">${v.voice ? `${off ? buttons.replaceAll('class="su-x"', 'class="su-x" disabled') : buttons}` : ''}<button class="btn su-prompt-send" data-type="secondary" aria-label="${v.state === 'working' ? 'Stop' : 'Send'}"${off}>${arrow}</button></span>${v.voice ? `
    ${rows}` : ''}
  </div>
</form>`; };
  let clock, turns;
  window.SutraPage({
    base: { list: FILES, hint: 'What can I cook with one egg and regret?' },
    controls: [{ kind: 'pick', id: 'state', label: 'State', options: ['default', 'focused', 'working', 'disabled'] }, { kind: 'toggle', id: 'files', label: 'Files', value: true }, { kind: 'toggle', id: 'tools', label: 'Tools', value: true }, { kind: 'toggle', id: 'voice', label: 'Voice', value: true }, { kind: 'text', id: 'hint', label: 'Placeholder', hint: 'What can I cook with one egg and regret?' }],
    html, keep: ['working', 'disabled'], own: '.su-chip,.su-voice-wave,.su-voice-time',
    start: root => root.querySelectorAll('.su-prompt .field').forEach(f => { if (!f.field) window.SutraText(f); else f.field.fit(); }),
    events: {
      'prompt:send': (e, set) => { set({ state: 'working' }); clearTimeout(clock); clock = setTimeout(() => { set({ state: 'default' }); }, 3500); },
      'voice:talk': e => { const el = e.target; clearInterval(turns); turns = setInterval(() => { if (el.dataset.voice === 'talking' && !el.hasAttribute('data-muted')) el.dataset.voice = 'answering'; else if (el.dataset.voice === 'answering') el.dataset.voice = 'talking'; }, 3000); },
      'voice:end': () => clearInterval(turns),
      'voice:done': e => { const el = e.target; setTimeout(() => put(el, 'One egg, and some regret'), 1100); },
      'prompt:stop': (e, set) => { clearTimeout(clock); set({ state: 'default' }); window.Sutra.say('Stopped. The egg is safe.'); },
      'prompt:files': (e, set, v) => { const { added, removed } = e.detail; if (removed >= 0) v.list = v.list.filter((_, i) => i !== removed); else v.list = [...v.list, ...added.map(({ name, note, src }) => ({ name, note, src }))]; },
    },
    hero: `<div class="mini" style="margin-block:-80px"><div style="width:380px">${html({ list: [FILES[0]], files: true, tools: true, voice: true, hint: 'What can I cook with this?' })}</div></div>`,
    examples: { all: [['Default', { files: false }], ['Focused', { files: false, state: 'focused' }], ['Working', { files: false, state: 'working' }], ['Disabled', { files: false, state: 'disabled' }]], ways: [['With files', { tools: false }], ['Small', { files: false, tools: false, voice: false, rows: 1, hint: 'Ask about the menu' }]] },
  });
})();
