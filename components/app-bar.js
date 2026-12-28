/* App bar behaviour: adds data-scrolled once the page, or the part that scrolls, has moved. */
document.addEventListener('scroll', e => {
  const box = e.target === document ? document.documentElement : e.target, bar = (e.target === document ? document.body : box).querySelector(':scope > .su-appbar');
  if (!bar) return;
  // Two limits, so a title that gets shorter can't make it flicker.
  if (box.scrollTop > 24) bar.dataset.scrolled = ''; else if (box.scrollTop < 4) delete bar.dataset.scrolled;
}, { capture: true, passive: true });
