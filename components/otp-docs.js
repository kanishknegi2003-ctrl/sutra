(() => {
  const { $, $$, swap, say, copy, segment, choose } = window.Sutra;
  const STATES = [['Empty', 0], ['Typing', 2], ['Complete', 9], ['Error', 9]];
  const DIGITS = '882417', WRONG = '881305', SIZES = [4, 6];
  const field = (n, id = 'code') => `<div class="otp" role="group" aria-labelledby="${id}-title" data-resend="24">
  <span class="otp-title" id="${id}-title">Enter verification code</span>
  <span class="otp-sent">Sent to <button type="button" class="otp-edit" aria-label="Change the number 2382173212">2382173212<svg aria-hidden="true"><use href="#icon-edit"/></svg></button></span>
  <div class="otp-boxes"><input class="otp-input" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="${n}" aria-label="${n}-digit code"></div>
  <div class="otp-error" role="alert"><span><svg aria-hidden="true"><use href="#icon-info"/></svg><b>That code isn’t right. Try again.</b></span></div>
  <button type="button" class="otp-resend"></button>
</div>`;
  const fill = (el, k) => { const n = $('.otp-input', el).maxLength; if (k === 1) el.dataset.state = 'focused'; el.otp.set((k === 3 ? WRONG : DIGITS).slice(0, Math.min(STATES[k][1], n))); if (k === 3) el.otp.fail(); };
  // Storybook makes its stories from this line, and stops here.
  if (window.SutraStory) return window.SutraStory({ controls: [{ kind: 'state', options: STATES.map(s => s[0].toLowerCase()), value: 'typing' }, { kind: 'seg', id: 'count', label: 'Digits', options: SIZES }],
    html: (v, id) => field(v.count, id), start: (root, v) => $$('.otp', root).forEach(el => { el.otp = window.SutraOtp(el); fill(el, STATES.findIndex(s => s[0].toLowerCase() === v.state)); }),
    events: { 'otp:complete': e => { const el = e.target, ok = e.detail.value === DIGITS.slice(0, e.detail.value.length); setTimeout(() => ok ? say('That’s the right code') : el.otp.fail(), 350); }, 'otp:edit': () => say('This takes people back to change their number'), 'otp:resend': e => { e.target.otp.set(''); say('This sends a new code'); } },
    examples: { all: STATES.map(s => [s[0], { state: s[0].toLowerCase() }]), ways: [['Six digits', { count: 6 }]] } });

  const live = $('#live .otp'), input = $('.otp-input', live), code = $('#code code');
  const choice = choose($('#state'), 'State', STATES.map(s => s[0]), i => pick(i), STATES.map(s => `<i class="dot" aria-hidden="true" data-dot="${s[0].toLowerCase()}"></i>`));
  let now = 0;
  const mark = k => { now = k; choice(k); };
  const right = () => DIGITS.slice(0, input.maxLength);
  let check;
  const follow = () => { delete live.dataset.state; live.otp.draw(); mark(!input.value ? 0 : input.value.length < input.maxLength ? 1 : 2); };
  function pick(k) {
    clearTimeout(check);
    if (k === 1) live.dataset.state = 'focused'; else delete live.dataset.state;
    live.otp.set((k === 3 ? WRONG : DIGITS).slice(0, Math.min(STATES[k][1], input.maxLength)));
    if (k === 3) live.otp.fail();
    mark(k);
  }
  const write = () => {
    code.textContent = field(input.maxLength);
  };
  segment($('#count'), SIZES.map(n => `${n} digits`), null, i => {
    input.maxLength = SIZES[i];
    input.ariaLabel = `${SIZES[i]}-digit code`;
    live.otp.build();
    swap($('#right'), right());
    pick(now);
    write();
  });
  live.addEventListener('otp:change', () => { clearTimeout(check); follow(); });
  input.addEventListener('focus', follow);
  // Stands in for the server. The short wait lets the last digit land first.
  live.addEventListener('otp:complete', e => {
    check = setTimeout(() => { if (e.detail.value === right()) say('That’s the right code'); else { live.otp.fail(); mark(3); } }, 350);
  });
  live.addEventListener('otp:edit', () => say('This takes people back to change their number'));
  live.addEventListener('otp:resend', () => { live.otp.set(''); follow(); say('This sends a new code'); });
  $('#code').addEventListener('click', async () => say(await copy(code.textContent) ? 'Copied the code' : 'Copy was blocked. Select the text and copy it instead.'));
  pick(1);
  write();
})();
