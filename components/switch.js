/* Switch behaviour. Runs on every .field[data-flips], with one switch or a list.
   Event: "flips:change" with { name, on, wait }. If the change has to be saved, pass the promise to wait:
     field.addEventListener('flips:change', e => e.detail.wait(save(e.detail.name, e.detail.on)));
   The switch shows it is loading until then. If saving fails it goes back and shows the error.
   data-disabled on the field switches everything off. */
(() => {
  function flips(root) {
    const inputs = () => [...root.querySelectorAll('.flip input')], error = root.querySelector('.field-error');
    const find = name => inputs().find(i => i.name === name) || inputs()[0];
    const load = (yes, name) => { const i = find(name); if (yes) i.setAttribute('aria-busy', 'true'); else i.removeAttribute('aria-busy'); };
    const mark = (bad, name) => {
      const i = find(name);
      i.setAttribute('aria-invalid', bad);
      if (bad && error?.id) i.setAttribute('aria-describedby', error.id); else i.removeAttribute('aria-describedby');
    };
    if (error) error.setAttribute('aria-live', 'polite');
    // A switch that is loading can't be pressed again.
    root.addEventListener('click', e => { if (e.target.getAttribute?.('aria-busy') === 'true') e.preventDefault(); });
    root.addEventListener('change', e => {
      const input = e.target, on = input.checked;
      if (!input.closest('.flip')) return;
      mark(false, input.name);
      const wait = async job => {
        load(true, input.name);
        try { await job; } catch { input.checked = !on; mark(true, input.name); } finally { load(false, input.name); }
      };
      root.dispatchEvent(new CustomEvent('flips:change', { bubbles: true, detail: { name: input.name, on, wait } }));
    });
    if (root.hasAttribute('data-disabled')) inputs().forEach(i => { i.disabled = true; });
    return root.field = { mark, load, set: (on, name) => { find(name).checked = on; }, get value() { return Object.fromEntries(inputs().map(i => [i.name, i.checked])); } };
  }
  document.querySelectorAll('.field[data-flips]').forEach(flips);
  window.SutraFlips = flips; // For fields added later.
})();
