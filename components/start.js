/* Starts components that are added after the page has loaded, such as by React, Vue or your own code. Load it after all the others.
   Each one starts once, also when you call SutraSelect(element) or one of the others yourself. */
(() => {
  const FIELDS = { SutraSelect: '.field[data-select]', SutraDate: '.field[data-date]', SutraTicks: '.field[data-ticks]', SutraRadios: '.field[data-radios]', SutraFlips: '.field[data-flips]',
    SutraSearch: '.field[data-search]', SutraText: '.field[data-text]', SutraPhone: '.field[data-phone]', SutraSlots: '.field[data-slots]', SutraOtp: '.otp' };
  const starts = [], add = (query, start) => starts.push([query, start]);
  for (const name in FIELDS) {
    const start = window[name], done = new WeakSet(document.querySelectorAll(FIELDS[name])); // These started with the page.
    if (!start) continue;
    window[name] = el => {
      if (!done.has(el)) { done.add(el); const made = start(el); if (name === 'SutraOtp') el.otp = made; }
      return name === 'SutraOtp' ? el.otp : el.field;
    };
    add(FIELDS[name], window[name]);
  }
  // These fill themselves in from their attributes.
  add('.field[data-slide]', el => window.SutraSlide?.(el));
  add('.su-stepper', el => { if (!('shown' in el.dataset)) window.SutraStepper?.(el); });
  add('.su-count[data-value]', el => { if (!('shown' in el.dataset)) window.SutraCount?.(el); });
  add('.su-pages', el => { if (!el.children.length) window.SutraPages?.(el); });
  add('.su-tasks', el => window.SutraTasks?.(el));
  add('.su-tabset', el => window.SutraTabs?.(el));
  add('.su-carousel', el => window.SutraCarousel?.(el));
  add('.su-chart', el => window.SutraChart?.(el));
  add('.su-pull', el => window.SutraPull?.(el));
  add('.su-filter', el => window.SutraFilter?.(el));
  add('.field[data-upload]', el => window.SutraUpload?.(el));
  add('.su-term-lines', el => { el.scrollTop = el.scrollHeight; });
  add('.su-thumb img', img => { if (!img.complete && !img.closest('[data-hold]')) img.closest('.su-thumb').dataset.state = 'loading'; });

  const look = root => {
    if (root.nodeType !== 1 || !root.isConnected) return;
    for (const [query, start] of starts) { if (root.matches(query)) start(root); root.querySelectorAll(query).forEach(start); }
  };
  new MutationObserver(list => list.forEach(m => m.addedNodes.forEach(look))).observe(document.body, { childList: true, subtree: true });
})();
