/* Chart behaviour. Needs shared.js. It works for every .su-chart, also ones added later: run SutraChart(element) for those, or after changing its table or attributes. The drawing moves to the new numbers.
   Point at it, press it or use the arrow keys to read one place. Event: "chart:point" with { index, label, values }, and index -1 when nothing is pointed at. */
(() => {
  const { calm } = window.SutraParts, made = new WeakMap(), NS = 'http://www.w3.org/2000/svg';
  const num = s => Number(String(s).replace(/[^\d.-]/g, '')) || 0;
  const el = (tag, at = {}, text) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); if (text !== undefined) e.textContent = text; return e; };
  const tag = (name, cls, text) => { const e = document.createElement(name); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; };
  const color = i => `var(--chart-${Math.min(i, 4) + 1})`;
  // Round steps for the lines behind: 0, 500, 1,000.
  function ladder(top) { const raw = top / 3 || 1, p = 10 ** Math.floor(Math.log10(raw)), step = [1, 2, 2.5, 5, 10].find(s => s * p >= raw) * p, out = []; for (let v = 0; v < top + step * .999; v += step) out.push(v); return out; }

  function chart(root) {
    let data, now = [], goal, rafs, on = -1, plot, svg, tip, names, middle, seen = false, high = 0;
    const kind = () => root.dataset.kind || 'bar', say = v => `${root.dataset.before || ''}${Number(v.toFixed(2)).toLocaleString('en-IN')}${root.dataset.after || ''}`;
    const few = v => `${root.dataset.before || ''}${v >= 1e7 ? `${+(v / 1e7).toFixed(1)} Cr` : v >= 1e5 ? `${+(v / 1e5).toFixed(1)} L` : v >= 1e4 ? `${+(v / 1e3).toFixed(1)}K` : v.toLocaleString('en-IN')}${root.dataset.after || ''}`;
    function read() {
      const heads = [...root.querySelectorAll('thead th')].slice(1).map(t => t.textContent.trim()), rows = [...root.querySelectorAll('tbody tr')];
      return { heads, labels: rows.map(r => r.children[0].textContent.trim()), values: rows.map(r => [...r.children].slice(1).map(c => num(c.textContent))) };
    }
    function build() {
      plot = tag('div', 'su-chart-plot');
      svg = el('svg', { 'aria-hidden': 'true' });
      tip = tag('div', 'su-chart-tip'); tip.setAttribute('aria-live', 'polite');
      names = tag('ul', 'su-chart-names');
      plot.append(svg);
      if (kind() === 'donut') { const box = tag('div', 'su-chart-round'); middle = tag('div', 'su-chart-middle'); plot.append(middle); box.append(plot, names); root.append(box); }
      else { plot.append(tip); root.append(plot, names); }
      if (kind() !== 'spark') { plot.tabIndex = 0; plot.setAttribute('role', 'group'); plot.setAttribute('aria-label', `${root.querySelector('caption')?.textContent || 'Chart'}. Use the arrow keys to read it`); }
      plot.addEventListener('pointermove', e => point(near(e))); plot.addEventListener('pointerdown', e => point(near(e)));
      plot.addEventListener('pointerleave', () => { if (document.activeElement !== plot || !plot.matches(':focus-visible')) point(-1); });
      plot.addEventListener('blur', () => point(-1));
      plot.addEventListener('keydown', e => {
        const n = data.labels.length, to = { ArrowRight: on + 1, ArrowDown: on + 1, ArrowLeft: on < 0 ? n - 1 : on - 1, ArrowUp: on < 0 ? n - 1 : on - 1, Home: 0, End: n - 1 }[e.key];
        if (e.key === 'Escape') return point(-1);
        if (to === undefined || kind() === 'spark') return;
        e.preventDefault(); point(Math.max(0, Math.min(n - 1, to)));
      });
    }
    let area = {};
    function near(e) {
      const r = plot.getBoundingClientRect(), n = data.labels.length;
      if (kind() === 'spark') return -1;
      if (kind() === 'donut') {
        const x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2, far = Math.hypot(x, y);
        if (far > r.width / 2 + 4 || far < r.width / 2 - 34) return -1;
        const turn = (Math.atan2(x, -y) / (2 * Math.PI) + 1) % 1, all = now.reduce((s, v) => s + v[0], 0);
        let sum = 0;
        return now.findIndex(v => (sum += v[0] / all) >= turn);
      }
      const x = e.clientX - r.left - area.x, w = area.w;
      return Math.max(0, Math.min(n - 1, kind() === 'bar' ? Math.floor(x / (w / n)) : Math.round(x / (w / Math.max(1, n - 1)))));
    }
    function point(i) {
      if (i === on) return;
      on = i;
      draw();
      root.dispatchEvent(new CustomEvent('chart:point', { bubbles: true, detail: { index: i, label: data.labels[i] || '', values: data.values[i] || [] } }));
    }
    // One drawing for a moment: "now" holds the numbers on their way to the new ones.
    function draw() {
      const W = plot.clientWidth, H = plot.clientHeight, k = kind(), n = now.length;
      if (!W || !n) return;
      const out = [];
      if (k === 'donut') {
        const all = now.reduce((s, v) => s + v[0], 0) || 1, R = W / 2 - 2, wide = 20, r = R - wide / 2, round = 2 * Math.PI * r, g = el('g', on >= 0 ? { 'data-on': '' } : {});
        let sum = 0;
        now.forEach(([v], i) => {
          const part = v / all * round, gap = n > 1 ? 2 : 0;
          if (part > gap) g.append(el('circle', { class: 'su-chart-slice', cx: W / 2, cy: H / 2, r, fill: 'none', stroke: color(i), 'stroke-width': wide, 'stroke-dasharray': `${part - gap} ${round}`, 'stroke-dashoffset': -(sum + gap / 2), transform: `rotate(-90 ${W / 2} ${H / 2})`, ...(i === on ? { 'data-on': '' } : {}) }));
          sum += part;
        });
        const total = data.values.reduce((s, v) => s + v[0], 0);
        middle.replaceChildren(tag('b', '', on >= 0 ? say(data.values[on][0]) : few(total)), tag('span', '', on >= 0 ? data.labels[on] : root.dataset.total || 'In all'));
        return svg.replaceChildren(g);
      }
      const spark = k === 'spark', ticks = ladder(high), top = spark ? high || 1 : ticks.at(-1), left = spark ? 4 : 8 + Math.max(...ticks.map(t => few(t).length)) * 6.6, foot = spark ? 4 : 24, head = spark ? 4 : 8;
      const w = W - left - (spark ? 6 : 2), h = H - foot - head, y = v => head + h - v / top * h;
      area = k === 'line' ? { x: left + 14, w: w - 28 } : { x: left, w };
      const base = spark ? Math.min(...now.flat()) : 0, ys = v => spark ? head + h - (v - base) / (Math.max(...now.flat()) - base || 1) * h : y(v);
      if (!spark) ticks.forEach(t => out.push(el('line', { class: 'su-chart-grid', x1: left, x2: W, y1: Math.round(y(t)) + .5, y2: Math.round(y(t)) + .5 }), el('text', { x: left - 8, y: y(t) + 4, 'text-anchor': 'end' }, few(t))));
      const side = k === 'line' ? 14 : 0, x = i => k === 'bar' ? left + w / n * (i + .5) : left + side + (n > 1 ? (w - side * 2) / (n - 1) * i : w / 2 - side), many = now[0].length;
      if (!spark) { // Names under the drawing. When they don't all fit, some are left out.
        const longest = Math.max(...data.labels.map(l => l.length)) * 7 + 10, skip = Math.max(1, Math.ceil(longest / (w / (k === 'bar' ? n : Math.max(1, n - 1)))));
        data.labels.forEach((l, i) => { if (i % skip && i !== on || on >= 0 && i !== on && Math.abs(i - on) < skip) return; out.push(el('text', { x: x(i), y: H - 4, 'text-anchor': 'middle', ...(i === on ? { 'data-on': '' } : {}) }, l)); });
      }
      if (k === 'bar') {
        const thick = Math.min(24, (w / n * .7 - (many - 1) * 2) / many), g = el('g', on >= 0 ? { 'data-on': '' } : {});
        now.forEach((row, i) => row.forEach((v, s) => {
          const x0 = x(i) - (thick * many + (many - 1) * 2) / 2 + s * (thick + 2), y0 = y(v), r = Math.min(4, thick / 2, y(0) - y0);
          if (v > 0) g.append(el('path', { class: 'su-chart-bar', fill: color(s), d: `M${x0} ${y(0)}V${y0 + r}Q${x0} ${y0} ${x0 + r} ${y0}H${x0 + thick - r}Q${x0 + thick} ${y0} ${x0 + thick} ${y0 + r}V${y(0)}Z`, ...(i === on ? { 'data-on': '' } : {}) }));
        }));
        out.push(g);
      } else {
        for (let s = 0; s < many; s++) {
          const p = now.map((row, i) => `${x(i).toFixed(1)} ${ys(row[s]).toFixed(1)}`).join('L');
          if (many === 1) out.push(el('path', { d: `M${p}L${x(n - 1)} ${H - foot}L${x(0)} ${H - foot}Z`, fill: color(s), 'fill-opacity': .1 }));
          out.push(el('path', { class: 'su-chart-line', d: `M${p}`, stroke: color(s) }));
        }
        if (on >= 0) out.unshift(el('line', { class: 'su-chart-hair', 'data-on': '', x1: x(on), x2: x(on), y1: head, y2: head + h }));
        now[on >= 0 ? on : n - 1].forEach((v, s) => out.push(el('circle', { class: 'su-chart-dot', cx: x(on >= 0 ? on : n - 1), cy: ys(v), r: spark ? 4 : 5, fill: color(s) })));
      }
      if (goal && !spark) { const g = Math.round(y(goal)) + .5, t = `${root.dataset.goalName || 'Goal'} ${say(goal)}`, long = t.length * 6.2 + 12, most = (a, b) => Math.max(0, ...now.filter((_, i) => x(i) >= a && x(i) <= b).flat()), start = most(left, left + long) <= most(W - long, W); // It stands where there is most room.
        out.push(el('line', { class: 'su-chart-goal', x1: left, x2: W, y1: g, y2: g }), el('text', { x: start ? left + 2 : W, y: g - 6, 'text-anchor': start ? 'start' : 'end', style: 'paint-order:stroke;stroke:var(--su-ground,var(--su-chart-fill));stroke-width:4px' }, t)); }
      svg.replaceChildren(...out);
      if (on < 0 || spark) return tip.removeAttribute('data-on');
      const first = !tip.hasAttribute('data-on');
      tip.replaceChildren(tag('div', '', data.labels[on]), ...data.values[on].map((v, s) => { const row = tag('span'); if (many > 1) { const key = tag('i'); key.style.setProperty('--c', color(s)); row.append(key); } row.append(tag('b', '', say(v))); if (many > 1) row.append(data.heads[s]); return row; }));
      const tw = tip.offsetWidth, peak = Math.min(...now[on].map(ys)), beside = x(on) + 14 + tw > W ? x(on) - 14 - tw : x(on) + 14;
      const tx = k === 'bar' ? Math.max(0, Math.min(W - tw, x(on) - tw / 2)) : Math.max(0, beside), ty = k === 'bar' ? peak - tip.offsetHeight - 8 : Math.max(0, peak - tip.offsetHeight / 2);
      if (first) tip.style.transition = 'opacity .2s'; else tip.style.transition = '';
      tip.style.transform = `translate(${Math.round(tx)}px,${Math.round(ty)}px)`;
      tip.toggleAttribute('data-on', true);
    }
    function legend() {
      const donut = kind() === 'donut', list = donut ? data.labels : data.heads, show = donut || (list.length > 1 && kind() !== 'spark'), all = donut && data.values.reduce((s, v) => s + v[0], 0);
      names.hidden = !show; names.style.display = show ? '' : 'none';
      names.replaceChildren(...(show ? list : []).map((n, i) => { const li = tag('li'), key = tag('i'); key.style.setProperty('--c', color(i)); li.append(key, tag('span', '', n)); if (donut) li.append(tag('b', '', (p => p && p < .5 ? '<1%' : `${Math.round(p)}%`)(data.values[i][0] / (all || 1) * 100))); return li; }));
    }
    function go() {
      cancelAnimationFrame(rafs);
      const same = now.length === data.values.length && now[0]?.length === data.values[0]?.length, from = same ? now.map(r => [...r]) : data.values.map(r => r.map(() => 0)), was = same ? high : 0;
      const to = Math.max(goal * 1.1 || 0, ...data.values.flat()), t0 = performance.now(), time = same ? 400 : 600;
      if (JSON.stringify(from) === JSON.stringify(data.values) && was === to) return draw();
      if (calm.matches || !seen || root.closest('[inert]')) { now = data.values; high = to; return draw(); }
      const step = t => {
        const p = Math.min(1, Math.max(0, t - t0) / time), e = 1 - (1 - p) ** 3;
        now = data.values.map((r, i) => r.map((v, s) => from[i][s] + (v - from[i][s]) * e));
        high = was ? was + (to - was) * e : to;
        draw();
        if (p < 1 && root.isConnected) rafs = requestAnimationFrame(step);
      };
      step(t0);
    }
    let was;
    function start() {
      data = read();
      if (!data.values.length) return;
      if (!plot?.isConnected || was !== kind()) { root.querySelectorAll('.su-chart-plot,.su-chart-names,.su-chart-round').forEach(e => e.remove()); now = []; build(); was = kind(); size.disconnect(); size.observe(plot); }
      on = Math.min(on, data.labels.length - 1);
      goal = num(root.dataset.goal || 0);
      legend(); go();
    }
    const size = new ResizeObserver(() => data && draw());
    // It grows the first time it comes into view.
    new IntersectionObserver(([e], me) => { if (e.isIntersecting) { me.disconnect(); if (!seen) { seen = true; if (!root.closest('[inert]')) { now = []; go(); } } } }, { threshold: .3 }).observe(root);
    return { start };
  }
  window.SutraChart = root => { let c = made.get(root); if (!c) made.set(root, c = chart(root)); c.start(); return c; };
  document.querySelectorAll('.su-chart').forEach(window.SutraChart);
})();
