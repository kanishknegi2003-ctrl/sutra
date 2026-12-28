(() => {
  const { icon } = window.SutraKit, { arrow } = window.SutraPrompt, { buttons, rows, put } = window.SutraVoice;
  const html = v => { const on = v.state !== 'idle', muted = v.muted && v.state === 'talking'; return `<form class="su-ai su-prompt" aria-label="Ask the kitchen"${on ? ` data-voice="${v.state}"` : ''}${muted ? ' data-muted' : ''}>
  <div class="field" data-text data-many data-max-rows="6"><div class="field-box"><textarea class="field-input" rows="1" aria-label="Your question" placeholder="Ask with your mouth full"></textarea></div></div>
  <div class="su-prompt-foot">
    <label class="su-x">${icon('attach')}<input type="file" multiple aria-label="Add files"></label>
    <span class="su-prompt-end">${buttons}<button class="btn su-prompt-send" data-type="secondary" aria-label="Send">${arrow}</button></span>
    ${(on ? rows.replace('0:00', '0:12') : rows).replace('aria-pressed="false"', `aria-pressed="${!!muted}"`)}
  </div>
</form>`; };
  let clock;
  const quiet = () => clearTimeout(clock);
  // Stands in for the AI: you both get a turn, until someone ends it.
  const turn = (set, v) => { quiet(); clock = setTimeout(() => { if (v.state === 'talking' && !v.muted) set({ state: 'answering' }); else if (v.state === 'answering') set({ state: 'talking' }); if (['talking', 'answering'].includes(v.state)) turn(set, v); }, 3200); };
  window.SutraPage({
    controls: [{ kind: 'pick', id: 'state', label: 'State', options: ['idle', 'listening', 'thinking', 'talking', 'answering'] }],
    html, keep: ['idle', 'listening', 'thinking', 'talking', 'answering'], own: '.su-voice-wave,.su-voice-time',
    start: root => root.querySelectorAll('.su-prompt .field').forEach(f => { if (!f.field) window.SutraText(f); }),
    events: {
      'voice:write': (e, set) => { quiet(); set({ state: 'listening' }); },
      'voice:cancel': (e, set) => { quiet(); set({ state: 'idle' }); },
      'voice:done': (e, set) => { const el = e.target; quiet(); set({ state: 'thinking' }); clock = setTimeout(() => { put(el, 'One masala dosa, and make it bigger than last time'); set({ state: 'idle' }); }, 1100); },
      'voice:talk': (e, set, v) => { set({ state: 'talking', muted: false }); turn(set, v); },
      'voice:mute': (e, set) => set({ muted: e.detail.muted }),
      'voice:end': (e, set) => { quiet(); set({ state: 'idle', muted: false }); },
      'prompt:send': () => window.Sutra.say('Sent. The kitchen heard you.'),
    },
    hero: `<div class="mini" style="margin-block:-80px"><div style="width:320px">${html({ state: 'talking' })}</div></div>`,
    examples: { all: [['Idle', { state: 'idle' }], ['Listening', { state: 'listening' }], ['Thinking', { state: 'thinking' }], ['Your turn to talk', { state: 'talking' }], ['The AI talks', { state: 'answering' }], ['Muted', { state: 'talking', muted: true }]] },
  });
})();
