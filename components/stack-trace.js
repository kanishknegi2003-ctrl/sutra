/* Stack trace behaviour. Events: "trace:open" with { at }, such as "kitchen.js:42", and "trace:fix". Copy takes the whole trace, also what is folded. */
document.addEventListener('click', async e => {
  const b = e.target.closest?.('.su-trace :is([data-copy],[data-at],[data-fix])'), el = b?.closest('.su-trace');
  if (!el) return;
  const tell = (type, detail = {}) => el.dispatchEvent(new CustomEvent(type, { bubbles: true, detail }));
  if (b.dataset.at) return tell('trace:open', { at: b.dataset.at });
  if (b.matches('[data-fix]')) return tell('trace:fix');
  const words = [`${el.querySelector('.su-trace-name').textContent}: ${el.querySelector('.su-trace-says').textContent}`, ...[...el.querySelectorAll('[data-at]')].map(l => `    at ${l.firstElementChild.textContent} (${l.dataset.at})`)].join('\n');
  try { await navigator.clipboard.writeText(words); } catch { const t = Object.assign(document.createElement('textarea'), { value: words }); document.body.append(t); t.select(); document.execCommand('copy'); t.remove(); }
  b.dataset.copied = ''; b.setAttribute('aria-label', 'Copied');
  clearTimeout(b.clock);
  b.clock = setTimeout(() => { delete b.dataset.copied; b.setAttribute('aria-label', 'Copy the error'); }, 2000);
});
