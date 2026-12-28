(() => {
  const { icon } = window.SutraKit;
  const TEXT = 'Dear kitchen, the soup was quite cold, which is somewhat unusual for a soup. I would be very greatful if you could kindly send me another one that is warm.';
  // Stands in for the AI.
  const NEW = { short: t => t.length > 60 ? 'the soup was cold. Please send a warm one.' : t.split(' ').slice(0, Math.ceil(t.split(' ').length / 2)).join(' '), kind: t => `${t.trim().replace(/[.]$/, '')}, and thank you for the lovely spoon`, fix: t => t.replace('greatful', 'grateful') };
  const bar = done => `<div class="su-rewrite"${done ? ' data-is="done"' : ''}><div data-before>${['Shorter', 'Friendlier', 'Fix spelling'].map(n => `<button type="button" class="su-chip" data-size="small"><span>${n}</span></button>`).join('')}</div><div data-after><span class="su-rewrite-note">Better?</span><button type="button" class="btn" data-type="primary" data-size="sm"><span class="lab">Undo</span></button><button type="button" class="btn" data-type="secondary" data-size="sm"><span class="lab">Keep it</span></button></div></div>`;
  const html = (v, id) => `<div class="su-ai"><p class="su-rewrite-text" data-rewrite tabindex="0"${v.edit ? ' contenteditable="true" role="textbox" aria-multiline="true" aria-label="Your message" spellcheck="false"' : ''}>${TEXT}</p>${id === "preview" ? '<small style="margin-top:12px">Select a few words to try it</small>' : ""}</div>`;
  window.SutraPage({
    controls: [{ kind: 'toggle', id: 'edit', label: 'Can be edited', value: true }],
    html, own: '[data-rewrite]',
    events: { 'rewrite:ask': e => { const { text, how, put } = e.detail; setTimeout(() => put(NEW[how](text)), 1100); } },
    hero: `<div data-ground="dark">${bar()}</div>`,
    examples: { all: [['Words selected', bar()], ['When it is done', bar(true)]], ways: [['While it writes', `<div class="su-ai"><p class="su-rewrite-text">Dear kitchen, <span class="su-rewrite-part su-ai-shine">the soup was quite cold, which is somewhat unusual for a soup.</span></p></div>`], ['The new words', `<div class="su-ai"><p class="su-rewrite-text">Dear kitchen, <span class="su-rewrite-part" data-new>the soup was cold.</span> I would like a warm one.</p></div>`]] },
  });
})();
