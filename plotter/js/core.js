/* PL-1 core: random numbers, noise, line geometry, path ordering and
   exporters. No DOM here, so it runs in the page, in the worker and in
   Node for tests. A path is { layer, pts } where pts is a flat array
   [x0, y0, x1, y1, ...] in millimetres from the top-left of the paper. */
(function (root) {
  'use strict';
  const TAU = Math.PI * 2;

  /* ---------------- random ---------------- */
  function rng(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /* ---------------- simplex noise (2D) ---------------- */
  const GRAD = [1,1, -1,1, 1,-1, -1,-1, 1,0, -1,0, 0,1, 0,-1, 1,1, -1,1, 1,-1, -1,-1];
  function makeNoise(rand) {
    const p = new Uint8Array(256);
    for (let i = 0; i < 256; i++) p[i] = i;
    for (let i = 255; i > 0; i--) { const j = (rand() * (i + 1)) | 0; const t = p[i]; p[i] = p[j]; p[j] = t; }
    const perm = new Uint8Array(512), pm = new Uint8Array(512);
    for (let i = 0; i < 512; i++) { perm[i] = p[i & 255]; pm[i] = (perm[i] % 12) * 2; }
    const F2 = 0.5 * (Math.sqrt(3) - 1), G2 = (3 - Math.sqrt(3)) / 6;
    return function (xin, yin) {
      let n0 = 0, n1 = 0, n2 = 0;
      const s = (xin + yin) * F2;
      const i = Math.floor(xin + s), j = Math.floor(yin + s);
      const t = (i + j) * G2;
      const x0 = xin - (i - t), y0 = yin - (j - t);
      const i1 = x0 > y0 ? 1 : 0, j1 = 1 - i1;
      const x1 = x0 - i1 + G2, y1 = y0 - j1 + G2, x2 = x0 - 1 + 2 * G2, y2 = y0 - 1 + 2 * G2;
      const ii = i & 255, jj = j & 255;
      let t0 = 0.5 - x0 * x0 - y0 * y0;
      if (t0 > 0) { const g = pm[ii + perm[jj]]; t0 *= t0; n0 = t0 * t0 * (GRAD[g] * x0 + GRAD[g + 1] * y0); }
      let t1 = 0.5 - x1 * x1 - y1 * y1;
      if (t1 > 0) { const g = pm[ii + i1 + perm[jj + j1]]; t1 *= t1; n1 = t1 * t1 * (GRAD[g] * x1 + GRAD[g + 1] * y1); }
      let t2 = 0.5 - x2 * x2 - y2 * y2;
      if (t2 > 0) { const g = pm[ii + 1 + perm[jj + 1]]; t2 *= t2; n2 = t2 * t2 * (GRAD[g] * x2 + GRAD[g + 1] * y2); }
      return 70 * (n0 + n1 + n2);
    };
  }
  function fbm(noise, x, y, oct, gain) {
    let a = 1, f = 1, s = 0, n = 0;
    for (let o = 0; o < oct; o++) { s += a * noise(x * f, y * f); n += a; a *= gain; f *= 2.03; }
    return s / n;
  }

  /* ---------------- geometry ---------------- */
  // clip a polyline to a rectangle; returns a list of flat polylines
  function clipRect(pts, x0, y0, x1, y1) {
    const out = [];
    let cur = null;
    const inside = (x, y) => x >= x0 && x <= x1 && y >= y0 && y <= y1;
    for (let i = 0; i + 3 < pts.length; i += 2) {
      let ax = pts[i], ay = pts[i + 1], bx = pts[i + 2], by = pts[i + 3];
      // Liang-Barsky
      const dx = bx - ax, dy = by - ay;
      let t0 = 0, t1 = 1, ok = true;
      const p = [-dx, dx, -dy, dy], q = [ax - x0, x1 - ax, ay - y0, y1 - ay];
      for (let k = 0; k < 4; k++) {
        if (p[k] === 0) { if (q[k] < 0) { ok = false; break; } }
        else {
          const r = q[k] / p[k];
          if (p[k] < 0) { if (r > t1) { ok = false; break; } if (r > t0) t0 = r; }
          else { if (r < t0) { ok = false; break; } if (r < t1) t1 = r; }
        }
      }
      if (!ok) { if (cur) { out.push(cur); cur = null; } continue; }
      const cx = ax + dx * t0, cy = ay + dy * t0, ex = ax + dx * t1, ey = ay + dy * t1;
      if (!cur || t0 > 0) { if (cur) out.push(cur); cur = [cx, cy]; }
      cur.push(ex, ey);
      if (t1 < 1) { out.push(cur); cur = null; }
    }
    if (cur) out.push(cur);
    if (pts.length === 2 && inside(pts[0], pts[1])) out.push([pts[0], pts[1]]);
    return out.filter(p => p.length >= 4);
  }

  // Ramer-Douglas-Peucker, iterative, on a flat array
  function simplify(pts, eps) {
    const n = pts.length >> 1;
    if (n < 3) return pts;
    const keep = new Uint8Array(n); keep[0] = keep[n - 1] = 1;
    const stack = [0, n - 1], e2 = eps * eps;
    while (stack.length) {
      const b = stack.pop(), a = stack.pop();
      const ax = pts[a * 2], ay = pts[a * 2 + 1], bx = pts[b * 2], by = pts[b * 2 + 1];
      const dx = bx - ax, dy = by - ay, L = dx * dx + dy * dy;
      let md = -1, mi = -1;
      for (let i = a + 1; i < b; i++) {
        const px = pts[i * 2] - ax, py = pts[i * 2 + 1] - ay;
        let d;
        if (L === 0) d = px * px + py * py;
        else { const c = px * dy - py * dx; d = c * c / L; const t = (px * dx + py * dy) / L; if (t < 0) d = px * px + py * py; else if (t > 1) { const qx = px - dx, qy = py - dy; d = qx * qx + qy * qy; } }
        if (d > md) { md = d; mi = i; }
      }
      if (md > e2) { keep[mi] = 1; stack.push(a, mi, mi, b); }
    }
    const out = [];
    for (let i = 0; i < n; i++) if (keep[i]) out.push(pts[i * 2], pts[i * 2 + 1]);
    return out;
  }

  function pathLength(pts) {
    let L = 0;
    for (let i = 2; i < pts.length; i += 2) L += Math.hypot(pts[i] - pts[i - 2], pts[i + 1] - pts[i - 1]);
    return L;
  }

  function bbox(paths) {
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const p of paths) for (let i = 0; i < p.pts.length; i += 2) {
      const x = p.pts[i], y = p.pts[i + 1];
      if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
    }
    return { x0, y0, x1, y1 };
  }

  // scale paths uniformly to fit a W x H box, centred
  function fit(paths, W, H, pad) {
    pad = pad || 0;
    const b = bbox(paths);
    const bw = b.x1 - b.x0 || 1, bh = b.y1 - b.y0 || 1;
    const s = Math.min((W - pad * 2) / bw, (H - pad * 2) / bh);
    const ox = (W - bw * s) / 2 - b.x0 * s, oy = (H - bh * s) / 2 - b.y0 * s;
    for (const p of paths) for (let i = 0; i < p.pts.length; i += 2) { p.pts[i] = p.pts[i] * s + ox; p.pts[i + 1] = p.pts[i + 1] * s + oy; }
    return paths;
  }

  /* ---------------- ordering for the plotter ---------------- */
  // greedy nearest neighbour per layer, paths may be reversed; then
  // joins paths whose ends touch so the pen does not lift between them
  function optimize(paths) {
    const layers = [...new Set(paths.map(p => p.layer))].sort((a, b) => a - b);
    const out = [];
    let cx = 0, cy = 0;
    for (const L of layers) {
      const list = paths.filter(p => p.layer === L && p.pts.length >= 4);
      const n = list.length;
      const used = new Uint8Array(n);
      const sx = new Float64Array(n), sy = new Float64Array(n), ex = new Float64Array(n), ey = new Float64Array(n);
      list.forEach((p, i) => { sx[i] = p.pts[0]; sy[i] = p.pts[1]; ex[i] = p.pts[p.pts.length - 2]; ey[i] = p.pts[p.pts.length - 1]; });
      // coarse grid to keep this fast for thousands of paths
      const cell = 12, grid = new Map();
      const key = (x, y) => ((Math.floor(x / cell) + 1000) * 4096 + (Math.floor(y / cell) + 1000));
      const add = (x, y, i) => { const k = key(x, y); let a = grid.get(k); if (!a) grid.set(k, a = []); a.push(i); };
      for (let i = 0; i < n; i++) { add(sx[i], sy[i], i); add(ex[i], ey[i], i); }
      let left = n;
      let prev = null;
      while (left) {
        let best = -1, bd = Infinity, rev = false;
        const gx = Math.floor(cx / cell), gy = Math.floor(cy / cell);
        for (let r = 0; r < 60 && best < 0; r++) {
          for (let ix = gx - r; ix <= gx + r; ix++) for (let iy = gy - r; iy <= gy + r; iy++) {
            if (r && ix > gx - r && ix < gx + r && iy > gy - r && iy < gy + r) continue;
            const a = grid.get((ix + 1000) * 4096 + (iy + 1000));
            if (!a) continue;
            for (const i of a) {
              if (used[i]) continue;
              const d1 = (sx[i] - cx) ** 2 + (sy[i] - cy) ** 2, d2 = (ex[i] - cx) ** 2 + (ey[i] - cy) ** 2;
              if (d1 < bd) { bd = d1; best = i; rev = false; }
              if (d2 < bd) { bd = d2; best = i; rev = true; }
            }
          }
          // a hit at ring r may still lose to ring r+1; check one more ring
          if (best >= 0 && r < 59) {
            const r2 = r + 1;
            for (let ix = gx - r2; ix <= gx + r2; ix++) for (let iy = gy - r2; iy <= gy + r2; iy++) {
              if (ix > gx - r2 && ix < gx + r2 && iy > gy - r2 && iy < gy + r2) continue;
              const a = grid.get((ix + 1000) * 4096 + (iy + 1000));
              if (!a) continue;
              for (const i of a) {
                if (used[i]) continue;
                const d1 = (sx[i] - cx) ** 2 + (sy[i] - cy) ** 2, d2 = (ex[i] - cx) ** 2 + (ey[i] - cy) ** 2;
                if (d1 < bd) { bd = d1; best = i; rev = false; }
                if (d2 < bd) { bd = d2; best = i; rev = true; }
              }
            }
          }
        }
        if (best < 0) { // fall back to a full scan (far away leftovers)
          for (let i = 0; i < n; i++) if (!used[i]) {
            const d1 = (sx[i] - cx) ** 2 + (sy[i] - cy) ** 2, d2 = (ex[i] - cx) ** 2 + (ey[i] - cy) ** 2;
            if (d1 < bd) { bd = d1; best = i; rev = false; }
            if (d2 < bd) { bd = d2; best = i; rev = true; }
          }
        }
        used[best] = 1; left--;
        let pts = list[best].pts;
        if (rev) { const r = new Array(pts.length); for (let i = 0; i < pts.length; i += 2) { r[pts.length - 2 - i] = pts[i]; r[pts.length - 1 - i] = pts[i + 1]; } pts = r; }
        if (prev && bd < 0.0004) { for (let i = 2; i < pts.length; i++) prev.pts.push(pts[i]); }
        else { prev = { layer: L, pts: Array.from(pts) }; out.push(prev); }
        cx = pts[pts.length - 2]; cy = pts[pts.length - 1];
      }
    }
    return out;
  }

  function stats(paths, W, H) {
    let draw = 0, travel = 0, x = 0, y = 0, pts = 0;
    for (const p of paths) {
      travel += Math.hypot(p.pts[0] - x, p.pts[1] - y);
      draw += pathLength(p.pts);
      x = p.pts[p.pts.length - 2]; y = p.pts[p.pts.length - 1];
      pts += p.pts.length >> 1;
    }
    travel += Math.hypot(x, y);
    const layers = new Set(paths.map(p => p.layer)).size;
    // a typical small pen plotter: 25 mm/s drawing, 70 mm/s travel, 0.25 s per lift
    const seconds = draw / MOTION.draw + travel / MOTION.travel + paths.length * (MOTION.lift * 2);
    return { draw, travel, paths: paths.length, points: pts, layers, seconds };
  }
  const MOTION = { draw: 25, travel: 70, lift: 0.12 };

  /* ---------------- export ---------------- */
  const r2 = v => (Math.round(v * 100) / 100).toString();
  function toSVG(paths, o) {
    // o: { W, H, pens: [{name, hex, w}], title, paper }
    const by = new Map();
    for (const p of paths) { if (!by.has(p.layer)) by.set(p.layer, []); by.get(p.layer).push(p); }
    let s = '<?xml version="1.0" encoding="UTF-8"?>\n';
    s += `<svg xmlns="http://www.w3.org/2000/svg" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" width="${o.W}mm" height="${o.H}mm" viewBox="0 0 ${o.W} ${o.H}">\n`;
    s += `<title>${o.title || 'PL-1 plot'}</title>\n<desc>Made with PL-1 on hammi.ca/plotter. Units are millimetres. One layer per pen, paths already ordered for plotting.</desc>\n`;
    if (o.paperFill) s += `<rect width="${o.W}" height="${o.H}" fill="${o.paperFill}" inkscape:label="paper (hide before plotting)"/>\n`;
    for (const [L, list] of [...by.entries()].sort((a, b) => a[0] - b[0])) {
      const pen = o.pens[L] || o.pens[0];
      s += `<g inkscape:groupmode="layer" inkscape:label="${L + 1} ${pen.name}" id="pen${L + 1}" fill="none" stroke="${pen.hex}" stroke-width="${pen.w}" stroke-linecap="round" stroke-linejoin="round">\n`;
      for (const p of list) {
        let d = 'M' + r2(p.pts[0]) + ' ' + r2(p.pts[1]) + 'L';
        const parts = [];
        for (let i = 2; i < p.pts.length; i += 2) parts.push(r2(p.pts[i]) + ' ' + r2(p.pts[i + 1]));
        s += `<path d="${d}${parts.join(' ')}"/>\n`;
      }
      s += '</g>\n';
    }
    return s + '</svg>\n';
  }

  function toGcode(paths, o) {
    const f = v => (Math.round(v * 1000) / 1000).toFixed(3).replace(/\.?0+$/, '') || '0';
    const L = [];
    L.push('; PL-1 plot from hammi.ca/plotter', `; paper ${o.W} x ${o.H} mm, origin bottom-left, units mm`, `; ${paths.length} strokes`, '; pen up = Z' + o.zUp + ', pen down = Z' + o.zDown + '. Change these to suit your machine.', 'G21 ; mm', 'G90 ; absolute', 'G0 Z' + o.zUp);
    let layer = -1;
    for (const p of paths) {
      if (p.layer !== layer) {
        if (layer >= 0) L.push('G0 Z' + o.zUp, 'G0 X0 Y0', `M0 ; change to pen ${p.layer + 1} (${(o.pens[p.layer] || o.pens[0]).name}) and resume`);
        else L.push(`; pen ${p.layer + 1} (${(o.pens[p.layer] || o.pens[0]).name})`);
        layer = p.layer;
      }
      L.push(`G0 X${f(p.pts[0])} Y${f(o.H - p.pts[1])}`, `G1 Z${o.zDown} F${o.feedZ}`);
      for (let i = 2; i < p.pts.length; i += 2) L.push(`G1 X${f(p.pts[i])} Y${f(o.H - p.pts[i + 1])}${i === 2 ? ' F' + o.feed : ''}`);
      L.push('G0 Z' + o.zUp);
    }
    L.push('G0 X0 Y0', 'M2');
    return L.join('\n') + '\n';
  }

  function toHPGL(paths, o) {
    // 40 plotter units per millimetre, origin bottom-left
    const u = v => Math.round(v * 40);
    let s = 'IN;IP;SC;\n';
    let layer = -1;
    for (const p of paths) {
      if (p.layer !== layer) { s += `PU;SP${p.layer + 1};\n`; layer = p.layer; }
      s += `PU${u(p.pts[0])},${u(o.H - p.pts[1])};PD`;
      const c = [];
      for (let i = 2; i < p.pts.length; i += 2) c.push(u(p.pts[i]) + ',' + u(o.H - p.pts[i + 1]));
      s += c.join(',') + ';\n';
    }
    return s + 'PU;SP0;\n';
  }

  const api = { TAU, rng, makeNoise, fbm, clipRect, simplify, pathLength, bbox, fit, optimize, stats, MOTION, toSVG, toGcode, toHPGL };
  root.PL = Object.assign(root.PL || {}, api);
  if (typeof module !== 'undefined') module.exports = root.PL;
})(typeof self !== 'undefined' ? self : globalThis);

/* ---------------- single-stroke lettering ----------------
   A small plotter font on a 4 x 6 grid, one pen line per stroke. */
(function (root) {
  'use strict';
  const O = [1,0,3,0,4,1,4,5,3,6,1,6,0,5,0,1,1,0];
  const G = {
    A: [[0,6,0,2,2,0,4,2,4,6],[0,4,4,4]], B: [[0,3,3,3,4,4,4,5,3,6,0,6,0,0,3,0,4,1,4,2,3,3]],
    C: [[4,1,3,0,1,0,0,1,0,5,1,6,3,6,4,5]], D: [[0,0,0,6,2,6,4,4,4,2,2,0,0,0]],
    E: [[4,0,0,0,0,6,4,6],[0,3,3,3]], F: [[4,0,0,0,0,6],[0,3,3,3]],
    G: [[4,1,3,0,1,0,0,1,0,5,1,6,3,6,4,5,4,3,2,3]], H: [[0,0,0,6],[4,0,4,6],[0,3,4,3]],
    I: [[1,0,3,0],[2,0,2,6],[1,6,3,6]], J: [[4,0,4,5,3,6,1,6,0,5]],
    K: [[0,0,0,6],[4,0,0,4],[1,3,4,6]], L: [[0,0,0,6,4,6]],
    M: [[0,6,0,0,2,3,4,0,4,6]], N: [[0,6,0,0,4,6,4,0]], O: [O],
    P: [[0,6,0,0,3,0,4,1,4,2,3,3,0,3]], Q: [O,[2,4,4,6]], R: [[0,6,0,0,3,0,4,1,4,2,3,3,0,3],[2,3,4,6]],
    S: [[4,1,3,0,1,0,0,1,0,2,1,3,3,3,4,4,4,5,3,6,1,6,0,5]], T: [[0,0,4,0],[2,0,2,6]],
    U: [[0,0,0,5,1,6,3,6,4,5,4,0]], V: [[0,0,2,6,4,0]], W: [[0,0,1,6,2,3,3,6,4,0]],
    X: [[0,0,4,6],[4,0,0,6]], Y: [[0,0,2,3,4,0],[2,3,2,6]], Z: [[0,0,4,0,0,6,4,6]],
    0: [O,[4,1,0,5]], 1: [[1,1,2,0,2,6],[1,6,3,6]], 2: [[0,1,1,0,3,0,4,1,4,2,0,6,4,6]],
    3: [[0,0,4,0,2,2,3,2,4,3,4,5,3,6,1,6,0,5]], 4: [[3,6,3,0,0,4,4,4]],
    5: [[4,0,0,0,0,3,3,3,4,4,4,5,3,6,1,6,0,5]], 6: [[3,0,1,0,0,1,0,5,1,6,3,6,4,5,4,4,3,3,0,3]],
    7: [[0,0,4,0,1,6]], 8: [[3,3,1,3,0,2,0,1,1,0,3,0,4,1,4,2,3,3,4,4,4,5,3,6,1,6,0,5,0,4,1,3]],
    9: [[4,3,1,3,0,2,0,1,1,0,3,0,4,1,4,5,3,6,1,6]],
    '-': [[1,3,3,3]], '.': [[1.7,6,2.3,6]], '·': [[1.7,3,2.3,3]], ':': [[1.7,1.5,2.3,1.5],[1.7,4.5,2.3,4.5]],
    '/': [[0,6,4,0]], '×': [[1,2,3,4],[3,2,1,4]], '#': [[1,0,1,6],[3,0,3,6],[0,2,4,2],[0,4,4,4]], ' ': []
  };
  const ADV = 6;
  function textWidth(str, h) { return Math.max(0, str.length * ADV - 2) * h / 6; }
  // returns flat polylines; (x, y) is the left of the baseline
  function text(str, x, y, h) {
    const u = h / 6, out = [];
    let cx = x;
    for (const ch of String(str).toUpperCase()) {
      const g = G[ch] || G[' '];
      for (const s of g) { const pts = []; for (let i = 0; i < s.length; i += 2) pts.push(cx + s[i] * u, y - 6 * u + s[i + 1] * u); out.push(pts); }
      cx += ADV * u;
    }
    return out;
  }
  root.PL.text = text; root.PL.textWidth = textWidth;
})(typeof self !== 'undefined' ? self : globalThis);
