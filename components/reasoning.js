/* Reasoning behaviour. SutraReasoning.say(el, 'Comparing 14 biryanis') adds a thought and shows it in the line.
   SutraReasoning.done(el, 'Thought for 8 seconds') ends it. The opening and closing comes from shared.js. */
(() => {
  const { calm } = window.SutraAI, EASE = 'cubic-bezier(.3,.9,.3,1)';
  function line(el, words, shine) {
    const box = el.querySelector('.su-reasoning-now'), now = document.createElement('span'), was = box.lastElementChild;
    now.textContent = words;
    if (shine) now.className = 'su-ai-shine';
    if (!was || calm.matches) return box.replaceChildren(now);
    const from = box.offsetWidth;
    was.dataset.old = ''; was.setAttribute('aria-hidden', 'true');
    box.replaceChildren(was, now);
    const to = box.offsetWidth, o = { duration: 320, easing: EASE };
    box.animate([{ width: `${from}px` }, { width: `${to}px` }], o);
    now.animate([{ transform: 'translateY(100%)', opacity: 0 }, { transform: 'none', opacity: 1 }], o);
    was.animate([{ transform: 'none', opacity: 1 }, { transform: 'translateY(-100%)', opacity: 0 }], o).onfinish = () => was.remove();
  }
  function say(el, words) {
    const li = document.createElement('li'), list = el.querySelector('.su-reasoning-list');
    li.textContent = words;
    el.dataset.busy = '';
    list.append(li);
    if (!calm.matches && list.offsetHeight) li.animate([{ height: 0, paddingBlock: 0, opacity: 0 }, {}], { duration: 300, easing: EASE });
    line(el, words, true);
  }
  window.SutraReasoning = { say, done: (el, words) => { delete el.dataset.busy; line(el, words); } };
})();
