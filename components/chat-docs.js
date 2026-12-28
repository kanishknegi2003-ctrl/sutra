(() => {
  const { icon, escape: x } = window.SutraKit, { add, mark, quick, message } = window.SutraChat;
  const IS = { online: 'online', typing: 'typing', 'last seen': 'away' }, SENT = { 'not sent': 'failed' };
  const REPLIES = ['Coming down', 'Leave it at the door', 'Run', 'Give the cat a hug'];
  const BACK = [['The cat is in the lift now', ['Take the stairs', 'Offer it a fry']], ['Two minutes. Maybe three.', ['No hurry', 'I am very hungry']], ['Done. The cat got a fry.', ['Fair', 'Thank you']]];
  const TYPING = `    <div class="su-msg" data-typing aria-hidden="true"><div class="su-msg-box" data-corners><span class="su-msg-dots"><i></i><i></i><i></i></span></div></div>`;
  const chat = (v, list) => `<section class="su-chat" data-is="${IS[v.is] || 'online'}"${v.horn === 'bottom' ? ' data-horn="bottom"' : ''} aria-label="Chat with Arjun">${v.top ? `
  <header class="su-chat-top">
    <span class="su-avatar" data-size="40" data-tone="brand"><span>A</span><img src="../assets/samples/face-1.svg" alt=""><span class="su-avatar-mark"></span></span>
    <div class="su-chat-who"><b>Arjun Rao</b><small class="su-chat-is" role="status"><span data-when="online">Online</span><span data-when="typing">Typing…</span><span data-when="away">Last seen at 1:20 am</span></small></div>
    <button type="button" class="su-x" aria-label="Call Arjun">${icon('call')}</button>
  </header>` : ''}
  <div class="su-chat-list" role="log" aria-label="Messages" tabindex="0">
${list.map(m => typeof m === 'string' ? `    <div class="su-chat-day">${m}</div>` : '    ' + message(m)).join('\n')}
${TYPING}
  </div>${v.quick || v.write ? `
  <div class="su-chat-foot">
    <div class="su-chat-quick"${v.quick && !v.used ? '' : ' data-away'} role="group" aria-label="Quick replies"><div>${(v.replies || REPLIES).map(r => `<button type="button" class="su-chip" data-reply><span>${x(r)}</span></button>`).join('')}</div></div>${v.write ? `
    <form class="su-chat-write">
      <div class="field" data-text data-many data-max-rows="4"><div class="field-box"><textarea class="field-input" rows="1" aria-label="Message" placeholder="Message Arjun" autocomplete="off"></textarea></div></div>
      <button class="btn" data-type="primary" aria-label="Send">${icon('send', '')}</button>
    </form>` : ''}
  </div>` : ''}
</section>`;
  const html = (v, id) => chat(v, ['Today', { text: 'I have your biryani', time: '1:17 am' }, { text: 'It smells unfair. Which gate?', time: '1:18 am' }, { text: v.text, mine: true, time: '1:19 am', state: SENT[v.sent] || v.sent }, { text: 'Reached. The cat has seen me.', time: '1:21 am' }, ...(id === 'preview' ? v.log : [])]);
  const plain = { is: 'online', horn: 'top', top: false, quick: false, write: false, log: [] };
  const mine = (state, text) => chat(plain, [{ text, mine: true, time: '1:19 am', state }]);
  const talk = (patch, list) => chat({ ...plain, ...patch }, list);
  const SHORT = [{ text: 'Which gate?', time: '1:18 am' }, { text: 'The blue one', mine: true, time: '1:19 am', state: 'read' }];
  let turn = 0;
  // Stands in for Arjun. Someone who was last seen a while ago doesn't answer.
  function answer(box, el, note, v) {
    const later = (ms, f) => setTimeout(() => { if (box.isConnected) f(); }, ms);
    const to = state => { note.state = state; if (el.isConnected) mark(el, state); };
    later(500, () => to('sent'));
    later(1000, () => to('delivered'));
    if (v.is === 'last seen') return;
    later(1700, () => to('read'));
    later(2200, () => { box.dataset.is = 'typing'; });
    later(4200, () => {
      const [text, replies] = BACK[turn++ % BACK.length], m = { text, time: add(box, { text }).querySelector('time').textContent };
      box.dataset.is = IS[v.is];
      v.log.push(m);
      Object.assign(v, { replies, used: false });
      if (v.quick) quick(box, replies);
    });
  }
  window.SutraPage({
    base: { log: [], used: false, replies: REPLIES },
    controls: [
      { kind: 'pick', id: 'is', label: 'Arjun is', options: ['online', 'typing', 'last seen'] }, { kind: 'pick', id: 'sent', label: 'Your message is', options: ['sending', 'sent', 'delivered', 'read', 'not sent'], value: 'read' },
      { kind: 'seg', id: 'horn', label: 'Horn', options: ['top', 'bottom'] },
      { kind: 'toggle', id: 'quick', label: 'Quick replies', value: true }, { kind: 'toggle', id: 'top', label: 'Top bar', value: true }, { kind: 'toggle', id: 'write', label: 'Text box', value: true },
      { kind: 'text', id: 'text', label: 'Your message', max: 120, hint: 'The blue one. Mind the cat.' },
    ],
    html,
    start: root => root.querySelectorAll('.su-chat .field[data-text]').forEach(f => { if (!f.field) window.SutraText(f); }),
    events: {
      'chat:send': (e, set, v) => { const { text, message: el } = e.detail, note = { text, mine: true, state: 'sending', time: el.querySelector('time').textContent }; v.log.push(note); v.used = true; answer(e.target, el, note, v); },
      'chat:retry': (e, set, v) => { const el = e.detail.message; setTimeout(() => { if (el.isConnected) { mark(el, 'delivered'); set({ sent: 'delivered' }); } }, 900); },
      click: e => { if (e.target.closest('.su-chat-top .su-x')) window.Sutra.say('This calls Arjun'); },
    },
    hero: `<div class="mini" style="margin-block:-120px"><div style="width:300px">${talk({ top: true }, SHORT)}</div></div>`,
    examples: {
      all: [['Online', talk({ top: true }, SHORT)], ['Typing', talk({ top: true, is: 'typing' }, SHORT)], ['Last seen', talk({ top: true, is: 'last seen' }, [SHORT[0], { ...SHORT[1], state: 'delivered' }])], ['Sending', mine('sending', 'Is it far?')], ['Sent', mine('sent', 'Hello?')], ['Delivered', mine('delivered', 'I can hear your scooter')], ['Read', mine('read', 'I can see your scooter')], ['Not sent', mine('failed', 'I am in the lift')]],
      ways: [['Horn at the bottom', talk({ horn: 'bottom' }, [{ text: 'I have your biryani', time: '1:17 am' }, { text: 'It smells unfair', time: '1:18 am' }, { text: 'Don’t open it', mine: true, time: '1:19 am', state: 'read' }])], ['With quick replies', talk({ quick: true }, [{ text: 'Reached. The cat has seen me.', time: '1:21 am' }])], ['With what happened', talk({}, ['Yesterday', { text: 'No onions, please', mine: true, time: '9:40 pm', state: 'read' }, 'Arjun picked up your order', { text: 'There were onions. I had a word with the chef, and there are none now.', time: '9:52 pm' }])]],
    },
  });
})();
