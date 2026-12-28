/* Test runner behaviour. After you change data-state on a test, call SutraTests.count(el): it fills the bar and writes how it went.
   Event: "tests:run" when someone presses the button. */
(() => {
  function count(el) {
    const all = [...el.querySelectorAll('.su-tests-list>li')], n = s => all.filter(t => t.dataset.state === s).length, good = n('done'), bad = n('failed'), left = n('waiting') + n('running'), bar = el.querySelectorAll('.su-tests-bar i');
    [good, bad].forEach((x, i) => bar[i].style.setProperty('--n', x / all.length * 100));
    el.querySelector('[data-count]').textContent = left ? `${good + bad} of ${all.length} checked` : bad ? `${good} passed, ${bad} didn’t` : `All ${good} passed`;
  }
  document.addEventListener('click', e => { const el = e.target.closest?.('.su-tests [data-run]')?.closest('.su-tests'); if (el) el.dispatchEvent(new CustomEvent('tests:run', { bubbles: true })); });
  window.SutraTests = { count };
})();
