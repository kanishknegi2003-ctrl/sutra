/* Chat behaviour. Enter or the button sends, Shift and Enter starts a new line, and a quick reply sends itself.
   Events: "chat:send" with { text, message }, after the message is in the list as "sending", and "chat:retry" with { message }.
   SutraChat.add(chat, { text, mine, time, state })   puts a message in the list
   SutraChat.mark(message, 'read')                    sending, sent, delivered, read or failed
   SutraChat.quick(chat, ['On my way', 'Two minutes']) shows new quick replies, and none without a list
   chat.dataset.is = 'typing'                         or online, or away for last seen */
(() => {
  const STATE = { sending: ['schedule', 'Sending'], sent: ['check', 'Sent'], delivered: ['done_all', 'Delivered'], read: ['done_all', 'Read'], failed: ['error', 'Not sent'] };
  const calm = matchMedia('(prefers-reduced-motion: reduce)'), EASE = 'cubic-bezier(.3,.9,.3,1)';
  const safe = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const AGAIN = '<button type="button" class="su-msg-again">Not sent. Try again</button>';
  const now = () => new Date().toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' });
  const make = html => { const d = document.createElement('div'); d.innerHTML = html; return d.firstElementChild; };
  const message = ({ text, mine, time = now(), state = 'sent' }) => `<div class="su-msg"${mine ? ` data-mine data-state="${state}"` : ''}><div class="su-msg-box" data-corners><p>${safe(text)}<span class="su-msg-meta"><time>${safe(time)}</time>${mine ? `<svg aria-hidden="true"><use href="#icon-${STATE[state][0]}"/></svg><span class="su-hide">${STATE[state][1]}</span>` : ''}</span></p></div>${mine && state === 'failed' ? AGAIN : ''}</div>`;

  // The list stays at the newest message, unless someone scrolled up to read.
  const away = new WeakSet(), busy = new WeakMap();
  const end = list => list.scrollHeight - list.clientHeight;
  function follow(list, now) {
    if (away.has(list)) return;
    cancelAnimationFrame(busy.get(list));
    if (now || calm.matches) { list.scrollTop = end(list); return; }
    const t0 = performance.now();
    let at = list.scrollTop;
    const step = t => {
      at += (end(list) - at) * .22;
      const done = t - t0 > 600;
      list.scrollTop = done ? end(list) : at;
      if (done) busy.delete(list); else busy.set(list, requestAnimationFrame(step));
    };
    busy.set(list, requestAnimationFrame(step));
  }
  const stop = e => { const list = e.target.closest?.('.su-chat-list'); if (list && busy.has(list)) { cancelAnimationFrame(busy.get(list)); busy.delete(list); } };
  document.addEventListener('wheel', stop, { passive: true });
  document.addEventListener('touchstart', stop, { passive: true });
  document.addEventListener('scroll', e => { const list = e.target; if (list.matches?.('.su-chat-list') && !busy.has(list)) away[end(list) - list.scrollTop > 20 ? 'add' : 'delete'](list); }, { capture: true, passive: true });

  function add(chat, what) {
    const list = chat.querySelector('.su-chat-list'), el = make(message(what));
    if (what.mine) away.delete(list);
    list.insertBefore(el, list.querySelector('[data-typing]'));
    // It grows out of the corner with the horn.
    if (!calm.matches) el.firstElementChild.animate([{ transform: 'scale(.6)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 320, easing: EASE });
    if (!calm.matches) el.firstElementChild.style.transformOrigin = `${what.mine ? '100%' : '0'} ${chat.dataset.horn === 'bottom' ? '100%' : '0'}`;
    follow(list);
    return el;
  }
  function mark(el, state) {
    if (el.dataset.state === state) return;
    el.dataset.state = state;
    el.querySelector('.su-msg-meta use').setAttribute('href', `#icon-${STATE[state][0]}`);
    el.querySelector('.su-msg-meta .su-hide').textContent = STATE[state][1];
    const again = el.querySelector('.su-msg-again');
    if (state === 'failed' && !again) {
      const b = make(AGAIN);
      el.append(b);
      if (!calm.matches) b.animate([{ height: 0, opacity: 0 }, {}], { duration: 300, easing: EASE });
      follow(el.parentElement);
    } else if (state !== 'failed' && again) window.SutraParts.leave(again);
  }
  function quick(chat, words) {
    const box = chat.querySelector('.su-chat-quick');
    if (!box) return;
    if (words?.length) box.firstElementChild.innerHTML = words.map(w => `<button type="button" class="su-chip" data-reply><span>${safe(w)}</span></button>`).join('');
    box.toggleAttribute('data-away', !words?.length);
  }
  function send(chat, text) {
    const el = add(chat, { text, mine: true, state: 'sending' });
    quick(chat);
    chat.dispatchEvent(new CustomEvent('chat:send', { bubbles: true, detail: { text, message: el } }));
  }

  document.addEventListener('submit', e => {
    if (!e.target.matches('.su-chat-write')) return;
    e.preventDefault();
    const input = e.target.querySelector('.field-input'), text = input.value.trim();
    input.focus();
    if (!text) return;
    input.value = '';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    send(e.target.closest('.su-chat'), text);
  });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Enter' || e.shiftKey || e.isComposing || !e.target.matches?.('.su-chat-write .field-input')) return;
    e.preventDefault();
    e.target.form.requestSubmit();
  });
  document.addEventListener('click', e => {
    const reply = e.target.closest?.('.su-chat [data-reply]'), again = e.target.closest?.('.su-msg-again');
    if (reply) {
      const chat = reply.closest('.su-chat');
      if (reply.matches(':focus-visible')) chat.querySelector('.field-input')?.focus(); // The reply goes away, so the keyboard needs a new place.
      send(chat, reply.textContent.trim());
    }
    if (again) {
      const el = again.closest('.su-msg');
      mark(el, 'sending');
      el.dispatchEvent(new CustomEvent('chat:retry', { bubbles: true, detail: { message: el } }));
    }
  });

  // The ticks fade into each other, and the list follows when someone starts typing or the space for it changes.
  const sizes = new ResizeObserver(all => all.forEach(({ target }) => { if (!busy.has(target)) follow(target, true); }));
  const watch = root => { if (root.nodeType !== 1) return; (root.matches('.su-chat-list') ? [root] : root.querySelectorAll('.su-chat-list')).forEach(l => sizes.observe(l)); };
  watch(document.body);
  new MutationObserver(all => all.forEach(m => {
    if (m.type === 'childList') return m.addedNodes.forEach(watch);
    if (m.attributeName === 'data-is' && m.target.matches('.su-chat')) follow(m.target.querySelector('.su-chat-list'));
    if (m.attributeName === 'href' && !calm.matches) m.target.closest('.su-msg-meta svg')?.animate([{ opacity: 0, transform: 'scale(.6)' }, { opacity: 1, transform: 'none' }], { duration: 250, easing: EASE });
  })).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-is', 'href'] });

  window.SutraChat = { add, mark, quick, message };
})();
