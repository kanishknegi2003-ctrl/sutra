/* Message behaviour. SutraAnswer.write(el, html) writes an answer word by word and shows the buttons when it is done. SutraAnswer.stop(el) stops it.
   Events: "answer:rate" with { rate, why }, where rate is "good", "bad" or "", "answer:again", and "answer:older" with { step }, -1 or 1. */
(() => {
  const tell = (el, type, detail = {}) => el.dispatchEvent(new CustomEvent(type, { bubbles: true, detail })), text = el => el.querySelector('.su-answer-text');
  async function write(el, html) {
    el.dataset.state = 'writing';
    const all = await window.SutraAI.write(text(el), html).done;
    if (all) el.dataset.state = 'done';
    return all;
  }
  const stop = el => { if (!text(el).writing) return; text(el).writing.stop(); el.dataset.state = 'stopped'; };
  const off = (el, thanks) => el.querySelectorAll('.su-answer-why [data-for]').forEach(s => s.toggleAttribute('data-off', (s.dataset.for === 'thanks') !== thanks));
  async function copy(b, words) {
    try { await navigator.clipboard.writeText(words); } catch { const t = Object.assign(document.createElement('textarea'), { value: words }); document.body.append(t); t.select(); document.execCommand('copy'); t.remove(); b.focus(); }
    b.dataset.copied = ''; b.setAttribute('aria-label', 'Copied');
    clearTimeout(b.clock);
    b.clock = setTimeout(() => { delete b.dataset.copied; b.setAttribute('aria-label', 'Copy the answer'); }, 2000);
  }
  document.addEventListener('click', e => {
    const b = e.target.closest?.('.su-answer :is([data-copy],[data-rate],[data-again],[data-step],[data-why])'), el = b?.closest('.su-answer');
    if (!el) return;
    const d = b.dataset, why = el.querySelector('.su-answer-why');
    if (d.copy !== undefined) copy(b, text(el).innerText);
    if (d.again !== undefined) tell(el, 'answer:again');
    if (d.step) tell(el, 'answer:older', { step: +d.step });
    if (d.rate) {
      const on = b.getAttribute('aria-pressed') !== 'true';
      el.querySelectorAll('[data-rate]').forEach(o => o.setAttribute('aria-pressed', o === b && on));
      off(el, false);
      why?.toggleAttribute('data-open', on && d.rate === 'bad');
      tell(el, 'answer:rate', { rate: on ? d.rate : '', why: '' });
    }
    if (d.why) { off(el, true); tell(el, 'answer:rate', { rate: 'bad', why: d.why }); setTimeout(() => why.removeAttribute('data-open'), 1800); if (b.matches(':focus-visible')) el.querySelector('[data-rate=bad]').focus(); }
  });
  window.SutraAnswer = { write, stop };
})();
