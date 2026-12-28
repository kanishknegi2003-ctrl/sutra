/* Avatar behaviour: a picture that can't load fades away and shows the initials under it. */
(() => {
  const fail = img => { img.dataset.failed = ''; };
  document.addEventListener('error', e => { if (e.target.matches?.('.su-avatar img')) fail(e.target); }, true);
  document.addEventListener('load', e => { if (e.target.matches?.('.su-avatar img')) delete e.target.dataset.failed; }, true);
  document.querySelectorAll('.su-avatar img').forEach(img => { if (img.complete && !img.naturalWidth) fail(img); });
})();
