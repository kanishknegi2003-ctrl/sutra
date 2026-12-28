/* Puts a small box beside something and keeps it there while the page scrolls. Used by the menu and the tooltip.
   It turns to the other side when there is no room, and never leaves the screen. */
window.SutraFloat = (box, by, { side = 'bottom', align = 'middle', gap = 8 } = {}) => {
  const put = () => {
    const a = by.getBoundingClientRect(), w = box.offsetWidth, h = box.offsetHeight, W = document.documentElement.clientWidth, H = innerHeight, edge = 8;
    const room = { bottom: H - a.bottom, top: a.top, right: W - a.right, left: a.left }, need = s => (s === 'top' || s === 'bottom' ? h : w) + gap + edge, over = { top: 'bottom', bottom: 'top', left: 'right', right: 'left' };
    let s = side;
    if (room[s] < need(s)) s = room[over[s]] >= need(over[s]) ? over[s] : room.bottom >= room.top ? 'bottom' : 'top';
    const line = (from, size, own) => align === 'start' ? from : align === 'end' ? from + size - own : from + (size - own) / 2, keep = (v, own, all) => Math.max(edge, Math.min(v, all - own - edge));
    const flat = s === 'top' || s === 'bottom';
    const x = flat ? keep(line(a.left, a.width, w), w, W) : s === 'left' ? a.left - w - gap : a.right + gap;
    const y = flat ? (s === 'top' ? a.top - h - gap : a.bottom + gap) : keep(line(a.top, a.height, h), h, H);
    box.style.left = `${x}px`;
    box.style.top = `${y}px`;
    box.dataset.at = s;
    // Where the point goes: the middle of the thing it belongs to.
    box.style.setProperty('--point', `${flat ? Math.max(14, Math.min(w - 14, a.left + a.width / 2 - x)) : Math.max(12, Math.min(h - 12, a.top + a.height / 2 - y))}px`);
  };
  put();
  addEventListener('scroll', put, { capture: true, passive: true });
  addEventListener('resize', put);
  return () => { removeEventListener('scroll', put, { capture: true }); removeEventListener('resize', put); };
};
