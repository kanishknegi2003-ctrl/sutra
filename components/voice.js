/* Voice input behaviour: opens the row, moves the bars and counts the time. Needs ai.js. It never turns on the microphone or listens by itself; that is up to you.
   Writing down: "voice:write" when someone starts, "voice:cancel", and "voice:done" when they are finished. Answer "voice:done" with SutraVoice.put(el, 'the words').
   They are added to what was already written, and nothing is sent yet.
   Talking with the AI: "voice:talk" when it starts, "voice:mute" with { muted }, and "voice:end". Set data-voice="answering" while the AI speaks, and "talking" when it is your turn again.
   SutraVoice.level(el, 0.7) sets how loud it is now, from 0 to 1. Without it the bars move as if someone is talking. */
(() => {
  const { icon, calm } = window.SutraAI, loud = new WeakMap(), waves = new WeakMap(), STEP = 60;
  const buttons = `<button type="button" class="su-x" data-write aria-label="Say it and I write it down">${icon('mic')}</button><button type="button" class="su-x" data-talk aria-label="Talk with the AI">${icon('audio_wave')}</button>`;
  const wave = '<span class="su-voice-wave" aria-hidden="true"></span>';
  const rows = `<div class="su-voice" data-for="write" role="group" aria-label="Voice input"><button type="button" class="su-x" data-cancel aria-label="Never mind">${icon('close')}</button>${wave}<span class="su-voice-time">0:00</span><button type="button" class="btn" data-type="secondary" data-done aria-label="Write it down">${icon('check')}</button></div>
    <div class="su-voice" data-for="talk" role="group" aria-label="Talking with the AI"><button type="button" class="su-x" data-mute aria-label="Mute" aria-pressed="false">${icon('mic')}${icon('mic_off')}</button>${wave}<span class="su-voice-turn" role="status"><span data-turn="you">Your turn</span><span data-turn="ai">Talking</span><span data-turn="muted">Muted</span></span><button type="button" class="btn" data-type="secondary" data-end><span class="lab">End</span></button></div>`;
  const WRITE = ':is([data-voice=listening],[data-voice=thinking])', TALK = ':is([data-voice=talking],[data-voice=answering])', ON = `.su-prompt${WRITE} [data-for=write] .su-voice-wave,.su-prompt${TALK} [data-for=talk] .su-voice-wave`;
  const talk = t => .15 + .85 * Math.abs(Math.sin(t * 5.3) * Math.sin(t * 2.1 + 1)) * (Math.sin(t * .9) > -.7 ? 1 : .1);
  let running = false;
  function frame(ms) {
    const open = [...document.querySelectorAll(ON)];
    running = open.length > 0;
    if (!running) return;
    open.forEach(wave => {
      const el = wave.closest('.su-prompt'), quiet = el.dataset.voice === 'talking' && el.hasAttribute('data-muted'), many = Math.max(1, Math.floor((wave.clientWidth + 2) / 5));
      let w = waves.get(wave);
      // Shown in the docs, it starts with some sound in it.
      if (!w || w.closed) { w = { from: ms, last: ms, now: [], sound: wave.closest('[inert]') ? Array.from({ length: 200 }, (_, i) => quiet ? 0 : talk(9 - i * STEP / 1000)) : [] }; waves.set(wave, w); }
      while (wave.children.length < many) wave.append(document.createElement('i'));
      while (wave.children.length > many) wave.lastChild.remove();
      const hears = el.dataset.voice !== 'thinking', still = !!wave.closest('[inert]') || calm.matches;
      if (hears && !wave.closest('[inert]')) {
        while (ms - w.last >= STEP) { w.last += STEP; w.sound.unshift(quiet ? 0 : loud.get(el) ?? talk(w.last / 1000)); }
        w.sound.length = Math.min(w.sound.length, 400);
        const s = Math.floor((ms - w.from) / 1000), time = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`, clock = el.querySelector('.su-voice-time');
        if (clock.textContent !== time) clock.textContent = time;
      }
      const part = still ? 0 : Math.min(1, (ms - w.last) / STEP);
      [...wave.children].forEach((b, i) => {
        const j = many - 1 - i, a = w.sound[j] ?? 0, before = j ? w.sound[j - 1] ?? 0 : a;
        const aim = hears ? before * part + a * (1 - part) : .35 * Math.max(0, Math.sin(ms / 1000 * (still ? 0 : 5) - i * .3)) ** 2;
        // Between listening and thinking the bars travel to their new height.
        w.now[i] = hears && w.hears ? aim : (w.now[i] ?? 0) + (aim - (w.now[i] ?? 0)) * .2;
        b.style.height = `${(3 + w.now[i] * 19).toFixed(1)}px`;
      });
      w.hears = hears;
    });
    requestAnimationFrame(frame);
  }
  const start = () => {
    document.querySelectorAll('.su-voice-wave').forEach(wave => { if (wave.matches(ON)) return; const w = waves.get(wave); if (w) w.closed = true; });
    if (!running && document.querySelector(ON)) { running = true; requestAnimationFrame(frame); }
  };
  start();
  new MutationObserver(start).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-voice'] });
  const tell = (el, type, detail = {}) => el.dispatchEvent(new CustomEvent(type, { bubbles: true, detail }));
  const mute = (el, on) => { el.toggleAttribute('data-muted', on); el.querySelector('[data-mute]').setAttribute('aria-pressed', on); };
  function close(el, to) { delete el.dataset.voice; if (to) el.querySelector(to).focus({ preventScroll: true }); }
  document.addEventListener('click', e => {
    const b = e.target.closest?.('.su-prompt:not([data-state=disabled]) :is([data-write],[data-cancel],[data-done],[data-talk],[data-mute],[data-end])'), el = b?.closest('.su-prompt'), keys = b?.matches(':focus-visible');
    if (!el || (b.matches('[data-done]') && el.dataset.voice !== 'listening')) return;
    if (b.matches('[data-write]')) { el.querySelector('.su-voice-time').textContent = '0:00'; el.dataset.voice = 'listening'; if (keys) el.querySelector('[data-done]').focus({ preventScroll: true }); tell(el, 'voice:write'); }
    else if (b.matches('[data-talk]')) { mute(el, false); el.dataset.voice = 'talking'; if (keys) el.querySelector('[data-end]').focus({ preventScroll: true }); tell(el, 'voice:talk'); }
    else if (b.matches('[data-mute]')) { mute(el, !el.hasAttribute('data-muted')); tell(el, 'voice:mute', { muted: el.hasAttribute('data-muted') }); }
    else if (b.matches('[data-end]')) { close(el, keys && '[data-talk]'); tell(el, 'voice:end'); }
    else if (b.matches('[data-cancel]')) { close(el, keys && '[data-write]'); tell(el, 'voice:cancel'); }
    else { el.dataset.voice = 'thinking'; tell(el, 'voice:done'); }
  });
  document.addEventListener('keydown', e => { const el = e.key === 'Escape' && e.target.closest?.('.su-prompt[data-voice]'); if (!el) return; const talks = el.matches(TALK); close(el, e.target.matches('textarea') ? '' : talks ? '[data-talk]' : '[data-write]'); tell(el, talks ? 'voice:end' : 'voice:cancel'); });
  function put(el, words) {
    if (el.dataset.voice !== 'thinking') return; // Cancelled in the meantime.
    const input = el.querySelector('textarea'), list = words.trim().split(/\s+/);
    close(el, 'textarea');
    const add = () => { const w = list.shift(); if (!w || !input.isConnected) return; input.value += (input.value && !/\s$/.test(input.value) ? ' ' : '') + w; input.dispatchEvent(new Event('input', { bubbles: true })); if (calm.matches) add(); else setTimeout(add, 45); };
    add();
  }
  window.SutraVoice = { buttons, rows, put, level: (el, l) => loud.set(el, Math.max(0, Math.min(1, l))) };
})();
