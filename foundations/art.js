/* The nine Foundations pictures. Each is drawn from a list of numbers that glide towards where the pointer is,
   so nothing snaps, and glide back to the resting picture when it leaves. Layout and Motion play by themselves on hover. Artwork: "Foundations 1 · Specimens". */
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const MONO = 'Menlo,ui-monospace,monospace';
  const mix = (a, b, t) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('');
  const text = (x, y, s, fill, o = 1, size = 11, anchor = 'middle') => o < .01 ? '' : `<text x="${x}" y="${y}" fill="${fill}" font-size="${size}" font-family="${MONO}" text-anchor="${anchor}" opacity="${o}">${s}</text>`;
  const rect = (x, y, w, h, r, attrs) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" ${attrs}/>`;
  const only = (n, i) => Array.from({ length: n }, (_, k) => +(k === i));
  const smooth = k => k * k * (3 - 2 * k);
  const nearest = (list, v) => list.reduce((best, c, i) => Math.abs(c - v) < Math.abs(list[best] - v) ? i : best, 0);
  // A corner of radius q around 146, 114 with 100% corner smoothing: it starts twice as far from the tip, and its middle stays where the round one has it.
  const BEND = 2 ** 2.13, CURVE = Array.from({ length: 41 }, (_, i) => { const a = i / 40 * Math.PI / 2; return [Math.sin(a) ** (2 / BEND), Math.cos(a) ** (2 / BEND)]; });
  const corner = q => `M40 ${114 - q}H${146 - q}` + CURVE.map(([x, y]) => `L${(146 - q + 2 * q * x).toFixed(2)} ${(114 + q - 2 * q * y).toFixed(2)}`).join('') + 'V180';
  // Which of those corners runs through this point. u and w: how far right of and above the middle.
  const cornerAt = (u, w) => {
    let low = .1, high = 300;
    for (let i = 0; i < 20; i++) {
      const q = (low + high) / 2, part = n => Math.max(0, (n + q) / (2 * q)) ** BEND;
      if (part(u) + part(w) > 1) low = q; else high = q;
    }
    return high;
  };
  const gap = (x, y, [a, b, w, h]) => Math.hypot(Math.max(a - x, 0, x - a - w), Math.max(b - y, 0, y - b - h));

  // rest(): the picture as designed. at(x, y): where the numbers head for. The last number, e, is 0 at rest and 1 in use.
  // play/back replace at() for pictures that run on their own: run(ms, k => numbers, done) steps k from 0 to 1.
  const ART = {
    palette: (() => {
      const X = [48, 71, 94, 117, 140, 163, 186, 209, 232], N = [50, 100, 200, 300, 500, 600, 700, 800, 900];
      const C = ['#FDF2E2', '#FADDB7', '#F7CB91', '#F5B767', '#F2A541', '#C38538', '#94662F', '#694926', '#43301F'];
      const dot = (i, r, w, o = 1) => `<circle cx="${X[i]}" cy="76" r="${r}" fill="${C[i]}" stroke="#000" stroke-width="${w}" opacity="${o}"/>`;
      return {
        rest: only(9, 4), at: x => only(9, nearest(X, x)),
        draw: v => X.map((_, i) => dot(i, 24, 2)).join('')
          + X.map((_, i) => i).filter(i => v[i] > .01).sort((a, b) => v[a] - v[b]).map(i => dot(i, 24 + 9 * v[i], 2 + v[i], Math.min(1, v[i] * 2.5))).join('')
          + X.map((x, i) => v[i] < .01 ? '' : `<path d="M${x} 113V126" stroke="#F2A541" stroke-width="1.2" opacity="${v[i]}"/>` + text(x, 141, `saffron.${N[i]}`, '#F2A541', v[i])).join('')
          + text(48, 141, 50, '#999999', 1 - Math.min(1, v[0] + v[1] + v[2])) + text(232, 141, 900, '#999999', 1 - Math.min(1, v[6] + v[7] + v[8]))
      };
    })(),

    roles: {
      rest: [0, 0, 0, 0, 0],
      at(x, y) {
        const inside = Math.min(x - 82, 198 - x, y - 34, 138 - y);
        const d = [Math.min(Math.abs(inside) < 6 ? 0 : 99, gap(x, y, [12, 36, 48, 16])), Math.min(gap(x, y, [98, 46, 40, 24]), gap(x, y, [24, 64, 36, 16])),
          Math.min(inside > 0 ? 5 : 99, gap(x, y, [222, 62, 50, 18])), Math.min(gap(x, y, [98, 100, 84, 24]), gap(x, y, [222, 108, 50, 16]))];
        return [...only(4, d.indexOf(Math.min(...d))), 1];
      },
      draw([b, t, s, a, e]) {
        const tag = (w, c, name, d, cx, cy, x, y, end) => `<g opacity="${1 - .7 * e * (1 - w)}"><path d="${d}" stroke="${c}" stroke-width="${1 + w}"/><circle cx="${cx}" cy="${cy}" r="${2.5 + w}" fill="${c}"/>${text(x, y, name, c, 1, 11, end)}</g>`;
        return rect(82, 34, 116, 104, 16, `fill="${mix('#212932', '#46566A', s)}" stroke="#7FA0F0" stroke-width="${1.5 + 2.5 * b}"`)
          + `<text x="106" y="66" fill="#fff" font-size="${20 + 5 * t}" font-family="'Space Grotesk',sans-serif" font-weight="500">Aa</text>`
          + rect(98, 78, 60, 5, 2.5, 'fill="#5A6B7D"') + rect(98 - 3 * a, 100 - 3 * a, 84 + 6 * a, 24 + 6 * a, 8 + 2 * a, 'fill="#F2A541"')
          + tag(b, '#7FA0F0', 'border', 'M82 48L60 44', 82, 48, 55, 48, 'end') + tag(t, '#FFFFFF', 'text', 'M100 60L60 72', 100, 60, 55, 76, 'end')
          + tag(s, mix('#999999', '#FFFFFF', s), 'surface', 'M190 90L220 72', 190, 90, 225, 76, 'start') + tag(a, '#F2A541', 'accent', 'M182 112L220 116', 182, 112, 225, 120, 'start');
      }
    },

    type: (() => {
      const Y = [48, 69, 113, 134], N = ['cap height', 'x-height', 'baseline', 'descender'];
      return {
        rest: [0, 0, 0, 0, 0, 0, 0], at: (x, y) => [...only(4, nearest(Y, y)), +(x < 140), +(x >= 140), 1],
        draw(v) {
          const e = v[6];
          return Y.map((y, i) => `<path d="M20 ${y}H260" stroke="${mix('#313D49', '#7FA0F0', v[i])}" stroke-width="${1 + .6 * v[i]}" stroke-dasharray="3 4"/>`).join('')
            + `<text x="80" y="113" fill="#F2A541" font-size="88" font-family="'Laila',serif" font-weight="600" text-anchor="middle" opacity="${1 - .6 * e * (1 - v[4])}">Ag</text><text x="200" y="113" fill="#fff" font-size="82" font-family="'Space Grotesk',sans-serif" font-weight="500" text-anchor="middle" opacity="${1 - .6 * e * (1 - v[5])}">Ag</text>`
            + N.map((n, i) => text(20, 30, n, '#7FA0F0', v[i], 11, 'start')).join('') + text(80, 156, 'Laila', '#F2A541', v[4]) + text(200, 156, 'Space Grotesk', '#FFFFFF', v[5]);
        }
      };
    })(),

    spacing: (() => {
      const S = [4, 8, 12, 16, 24, 32];
      let at = 38;
      const X = S.map(s => { const x = at + 10; at = x + s * 1.4; return x; }), MID = X.map((x, i) => x + S[i] * .7);
      return {
        rest: only(7, 9), at: x => [...only(6, nearest(MID, x)), 1],
        draw: v => S.map((s, i) => { const h = 60 + 20 * v[i]; return rect(X[i], 80 - h / 2, s * 1.4, h, 0, `fill="#F2A541" opacity="${.9 - .6 * v[6] * (1 - v[i])}"`); }).join('')
          + [38, ...X.map((x, i) => x + S[i] * 1.4)].map(x => rect(x, 50, 10, 60, 3, 'fill="#5A6B7D"')).join('')
          + S.map((s, i) => text(MID[i], 132 + 4 * v[i], s, mix('#999999', '#F2A541', v[i]), 1, 10 + 3 * v[i])).join('')
      };
    })(),

    layout: (() => {
      const L = [
        [[103, 24, 74, 12], [103, 42, 74, 20], [103, 68, 74, 44], [103, 118, 34, 30], [143, 118, 34, 30]],
        [[63, 24, 154, 18], [63, 50, 54, 98], [123, 50, 94, 60], [123, 118, 34, 30], [163, 118, 54, 30]],
        [[23, 24, 234, 18], [23, 50, 54, 98], [83, 50, 174, 60], [83, 118, 94, 30], [183, 118, 74, 30]]
      ];
      return {
        rest: [0, 0, 1, 0],
        // Desktop, tablet, phone and round again. Each layout rests for 400ms before the next.
        play({ run, now }) {
          const next = i => {
            run(400, k => [...now().slice(0, 3), Math.max(now()[3], k)], () => {
              const from = now(), to = [...only(3, i), 1];
              run(450, k => from.map((n, j) => n + (to[j] - n) * smooth(k)), () => next((i + 2) % 3));
            });
          };
          next(1);
        },
        draw(v) {
          const sum = v[0] + v[1] + v[2] || 1;
          return Array.from({ length: 12 }, (_, i) => rect(23 + 20 * i, 0, 14, 172, 0, `fill="#1B2436" opacity="${i > 3 && i < 8 ? 1 : i > 1 && i < 10 ? 1 - v[0] : v[2]}"`)).join('')
            + L[0].map((_, b) => rect(...[0, 1, 2, 3].map(k => L.reduce((n, l, i) => n + l[b][k] * v[i], 0) / sum), 5, 'fill="#7FA0F0" stroke="#7FA0F0" stroke-width="1.2" fill-opacity=".22"')).join('')
            + `<g stroke="#000" stroke-width="5" stroke-linejoin="round" paint-order="stroke">${[4, 8, 12].map((n, i) => text(140, 164, `${n} columns`, '#A9BFF6', v[i] * v[3], 10)).join('')}</g>`;
        }
      };
    })(),

    radius: (() => {
      const R = [84, 64, 44, 24, 6], N = [24, 16, 12, 8, 4], DIM = ['#A06D2C', '#7E5622', '#5E4019', '#3F2B11', '#2A1D0B'], LINES = R.map(corner);
      return {
        rest: [1, 0, 0, 0, 0, 0], at: (x, y) => [...only(5, nearest(R, cornerAt(x - 146, 114 - y))), 1],
        draw(v) {
          const r = R.reduce((n, q, i) => n + q * v[i], 0) / (v.slice(0, 5).reduce((a, b) => a + b) || 1), d = r * Math.SQRT1_2;
          return R.map((_, i) => `<path d="${LINES[i]}" stroke-linejoin="round" stroke="${mix(DIM[i], '#F2A541', v[i])}" stroke-width="${1.5 + v[i]}"/>`).join('')
            + `<path d="M146 114L${146 + d} ${114 - d}" stroke="#fff" stroke-dasharray="3 3"/><circle cx="146" cy="114" r="3" fill="#fff"/><circle cx="${146 + d}" cy="${114 - d}" r="4" fill="#fff"/>`
            + N.map((n, i) => text(136, 132, `${n}px`, '#FFFFFF', v[i] * v[5], 11, 'end')).join('');
        }
      };
    })(),

    elevation: {
      rest: [0, 0, 1, 0], at: (x, y) => [...only(3, nearest([122, 88, 52], y)), 1],
      draw(v) {
        const e = v[3], up = [v[0] * 6, v[1] * 6 + v[0] * 14, v[2] * 8 + (v[0] + v[1]) * 14].map(n => n * e);
        return [['#1A2028', 120], ['#313D49', 88], ['#5A6B7D', 56]].map(([fill, y], i) => {
          const c = y - up[i], ink = v[i];
          return (i ? `<ellipse cx="140" cy="${y + 26 - up[i - 1]}" rx="${40 + 10 * ink * e}" ry="${14 + 3 * ink * e}" fill="#000" opacity=".6"/>` : '')
            + `<path d="M140 ${c - 32}L216 ${c}L140 ${c + 32}L64 ${c}Z" fill="${fill}" stroke="${mix('#605784', '#AE9EF0', ink)}" stroke-width="${1.2 + .8 * ink * e}" stroke-linejoin="round"/>`
            + text(236, c + 4, i, mix('#999999', '#AE9EF0', ink));
        }).join('');
      }
    },

    motion: (() => {
      const FADE = [.1, .13, .18, .26, .35, .45, .57, .7, .85, 1], place = t => 1 - (1 - t) ** 3;
      return {
        rest: [0, 0],
        // One run, slowed down to be seen, that stops at the end. Leaving takes the ball back to the start.
        play({ run, now }) {
          const [f, e] = now(), t = 1 - Math.cbrt(1 - f);
          run(1200 * (1 - t), k => [place(t + (1 - t) * k), Math.min(1, e + 5 * k)]);
        },
        back({ run, now }) {
          const [f, e] = now();
          run(300 + 400 * f, k => [f * (1 - smooth(k)), e * (1 - k)]);
        },
        draw([f, e]) {
          const t = 1 - Math.cbrt(1 - Math.min(1, Math.max(0, f)));
          const ghost = i => { const k = 9 * (1 - (t - i / 9)); if (k > 9) return FADE[0]; const a = Math.floor(k); return FADE[a] + (FADE[Math.min(9, a + 1)] - FADE[a]) * (k - a); };
          return '<path d="M40 106H240" stroke="#313D49"/>' + FADE.map((_, i) => { const x = 40 + 200 * place(i / 9); return `<circle cx="${x}" cy="78" r="13" fill="#55C6CF" opacity="${ghost(i)}"/><path d="M${x} 102V110" stroke="${i % 9 ? '#5A6B7D' : '#55C6CF'}"/>`; }).join('')
            + `<circle cx="${40 + 200 * f}" cy="78" r="13" fill="#55C6CF"/>` + text(40 + 200 * f, 52, `${Math.round(t * 240)} ms`, '#55C6CF', e) + text(40, 128, 0, '#999999') + text(240, 128, '240 ms', '#999999');
        }
      };
    })(),

    sizing: (() => {
      const B = [[16, 28, 20], [54, 33, 24], [97, 43, 32], [149, 50, 40], [208, 56, 44]], MID = B.map(b => b[0] + b[1] / 2);
      return {
        rest: [0, 0, 0, 1, 0, 0], at: x => [...only(5, nearest(MID, x)), 1],
        draw: v => B.map(([x, w, h], i) => rect(x, 110 - h, w, h, h * .3, `fill="${mix('#1C2A26', '#5CC08F', v[i])}" stroke="#5CC08F" stroke-width="1.2"`)
          + (v[i] * v[5] < .01 ? '' : `<text x="${MID[i]}" y="${110 - h / 2 + h * .12}" fill="#0D0E12" font-size="${h * .36}" font-family="'Space Grotesk',sans-serif" font-weight="500" text-anchor="middle" opacity="${v[i] * v[5]}">Save</text>`)
          + text(MID[i], 132, h, mix('#999999', '#5CC08F', v[i]))).join('') + '<path d="M14 110.5H266" stroke="#313D49"/>'
      };
    })()
  };

  document.querySelectorAll('[data-art]').forEach(panel => {
    const { rest, at, draw, play, back } = ART[panel.dataset.art];
    const area = panel.closest('.card') || panel; // the whole card is live, not only the picture
    panel.innerHTML = '<svg viewBox="0 0 280 172" fill="none" aria-hidden="true"></svg>';
    const svg = panel.firstChild;
    let v = [...rest], to = rest, frame = 0, last = 0;
    const paint = () => { svg.innerHTML = draw(v); };
    const step = now => {
      const k = 1 - Math.exp(-Math.min(50, now - last) / 85);
      last = now;
      v = v.map((n, i) => n + (to[i] - n) * k);
      const moving = v.some((n, i) => Math.abs(to[i] - n) > .002);
      if (!moving) v = [...to];
      paint();
      frame = moving ? requestAnimationFrame(step) : 0;
    };
    const go = next => {
      to = next;
      if (still.matches) { v = [...to]; return paint(); }
      if (!frame) { last = performance.now(); frame = requestAnimationFrame(step); }
    };
    const run = (ms, at, done) => {
      const t0 = performance.now();
      const tick = now => {
        const k = ms > 0 ? Math.min(1, Math.max(0, (now - t0) / ms)) : 1;
        v = at(k);
        paint();
        frame = 0;
        if (k < 1) frame = requestAnimationFrame(tick); else done?.();
      };
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(tick);
    };
    const stop = () => { cancelAnimationFrame(frame); frame = 0; };
    const self = { run, now: () => v };
    if (play) {
      let on = false;
      const start = () => { if (!on && !still.matches) { on = true; stop(); play(self); } };
      const end = () => { if (on) { on = false; stop(); back ? back(self) : go(rest); } };
      area.addEventListener('pointerenter', start);
      area.addEventListener('focus', () => { if (area.matches(':focus-visible')) start(); });
      ['pointerleave', 'pointercancel', 'blur'].forEach(n => area.addEventListener(n, end));
    } else {
      const follow = e => { const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse()); go(at(p.x, p.y)); };
      ['pointerenter', 'pointerdown', 'pointermove'].forEach(n => area.addEventListener(n, follow));
      ['pointerleave', 'pointercancel'].forEach(n => area.addEventListener(n, () => go(rest)));
    }
    paint();
  });
})();
