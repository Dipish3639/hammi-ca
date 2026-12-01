/* PL-1 programs. Each one turns four knob values and a seed into pen
   paths inside a W x H millimetre drawing area. No DOM. */
(function (root) {
  'use strict';
  const PL = root.PL;
  const { TAU, fbm, clipRect, fit } = PL;
  const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
  const lerp = (a, b, t) => a + (b - a) * t;

  const P = [];

  /* ---------------- 01 HARM: harmonograph ---------------- */
  const RATIOS = [[1, 1], [1, 2], [2, 3], [3, 4], [1, 3], [3, 5], [2, 5], [4, 5], [3, 2], [5, 6]];
  P.push({
    id: 'harm', name: 'Harmonograph', short: 'harm',
    about: 'Three swinging pendulums move the pen and the paper. The swing dies down slowly, so the drawing spirals in on itself.',
    params: [
      { id: 'ratio', label: 'ratio', min: 0, max: RATIOS.length - 1, step: 1, def: 2, fmt: v => RATIOS[Math.round(v)].join(':') },
      { id: 'drift', label: 'drift', min: 0, max: 1, def: 0.5, fmt: v => (v * 2).toFixed(2) + '%' },
      { id: 'decay', label: 'decay', min: 0, max: 1, def: 0.3, fmt: v => (v * 100).toFixed(0) },
      { id: 'phase', label: 'phase', min: 0, max: 360, def: 90, fmt: v => v.toFixed(0) + '°' }
    ],
    gen(c) {
      const { rand, W, H } = c, p = c.p;
      const [a, b] = RATIOS[Math.round(p.ratio)];
      const dr = p.drift * 0.02;
      const f1 = a * (1 + (rand() - 0.5) * dr * 2), f2 = b * (1 + (rand() - 0.5) * dr * 2);
      const f3 = (rand() < 0.5 ? a : b) * (1 + dr * (0.5 + rand())), f4 = f3;
      const ph = p.phase * Math.PI / 180;
      const p1 = rand() * TAU, p2 = p1 + ph, p3 = rand() * TAU, p4 = p3 + Math.PI / 2;
      const A3 = 0.25 + rand() * 0.45;
      const d = lerp(0.004, 0.045, p.decay);
      const T = Math.log(9) / d;
      const fm = Math.max(a, b, f3);
      const dt = 0.028 / fm;
      const pts = [];
      let split = -1;
      for (let t = 0; t < T; t += dt) {
        const e = Math.exp(-d * t), e2 = Math.exp(-d * 1.15 * t);
        const x = Math.sin(f1 * t + p1) * e + A3 * Math.sin(f3 * t + p3) * e2;
        const y = Math.sin(f2 * t + p2) * e + A3 * Math.sin(f4 * t + p4) * e2;
        if (split < 0 && e < 0.32) split = pts.length;
        pts.push(x, y);
      }
      // stretch each axis to the same size so the figure fills a square
      let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
      for (let i = 0; i < pts.length; i += 2) { const x = pts[i], y = pts[i + 1]; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
      const kx = 2 / (x1 - x0 || 1), ky = 2 / (y1 - y0 || 1);
      for (let i = 0; i < pts.length; i += 2) { pts[i] = (pts[i] - x0) * kx; pts[i + 1] = (pts[i + 1] - y0) * ky; }
      // the inner, later swings go to pen 2
      const p0 = { layer: 0, pts: pts.slice(0, split + 2) }, pB = { layer: 1, pts: pts.slice(split) };
      fit([p0, pB], W, H, 2);
      return [p0, pB];
    }
  });

  /* ---------------- 02 FLOW: evenly spaced streamlines ---------------- */
  P.push({
    id: 'flow', name: 'Flow field', short: 'flow',
    about: 'Lines follow an invisible wind and never touch each other. Like hair, wood grain or water around stones.',
    params: [
      { id: 'scale', label: 'scale', min: 0, max: 1, def: 0.4, fmt: v => (v * 100).toFixed(0) },
      { id: 'curl', label: 'curl', min: 0, max: 1, def: 0.45, fmt: v => (v * 100).toFixed(0) },
      { id: 'space', label: 'space', min: 0.8, max: 8, def: 2.4, fmt: v => v.toFixed(1) + 'mm' },
      { id: 'length', label: 'length', min: 0, max: 1, def: 0.55, fmt: v => v >= 0.99 ? 'free' : Math.round(lerp(8, 320, v * v)) + 'mm' }
    ],
    gen(c) {
      const { rand, noise, W, H } = c, p = c.p;
      const sc = lerp(0.002, 0.03, p.scale * p.scale);
      const amt = lerp(0.6, 5, p.curl);
      const dsep = p.space, dtest = dsep * 0.55, step = Math.min(0.5, dsep * 0.3);
      const maxLen = p.length >= 0.99 ? 1e9 : lerp(8, 320, p.length * p.length);
      const minLen = Math.max(dsep * 2, 3);
      const ang = (x, y) => fbm(noise, x * sc + 17.3, y * sc - 4.1, 3, 0.5) * amt * Math.PI + c.bias;
      const cs = dtest, gw = Math.ceil(W / cs) + 1, gh = Math.ceil(H / cs) + 1;
      const cells = new Array(gw * gh);
      const dead = new Set();
      const near = (x, y, id, k, lag) => {
        const gx = (x / cs) | 0, gy = (y / cs) | 0, d2 = dtest * dtest;
        for (let ix = gx - 1; ix <= gx + 1; ix++) for (let iy = gy - 1; iy <= gy + 1; iy++) {
          if (ix < 0 || iy < 0 || ix >= gw || iy >= gh) continue;
          const a = cells[iy * gw + ix]; if (!a) continue;
          for (let i = 0; i < a.length; i += 4) {
            if (dead.has(a[i + 2])) continue;
            if (a[i + 2] === id && Math.abs(a[i + 3] - k) < lag) continue;
            const dx = a[i] - x, dy = a[i + 1] - y;
            if (dx * dx + dy * dy < d2) return true;
          }
        }
        return false;
      };
      const put = (x, y, id, k) => { const i = ((y / cs) | 0) * gw + ((x / cs) | 0); (cells[i] || (cells[i] = [])).push(x, y, id, k); };
      const lag = Math.ceil(dtest * 3 / step);
      const region = (x, y) => c.noise2(x * 0.006, y * 0.006);
      const out = [];
      // candidate starts on a jittered grid, visited in random order
      const seeds = [];
      for (let y = dsep / 2; y < H; y += dsep) for (let x = dsep / 2; x < W; x += dsep) seeds.push(x + (rand() - 0.5) * dsep * 0.8, y + (rand() - 0.5) * dsep * 0.8);
      const order = new Uint32Array(seeds.length / 2);
      for (let i = 0; i < order.length; i++) order[i] = i;
      for (let i = order.length - 1; i > 0; i--) { const j = (rand() * (i + 1)) | 0; const t = order[i]; order[i] = order[j]; order[j] = t; }
      let id = 0;
      for (const oi of order) {
        const sx = seeds[oi * 2], sy = seeds[oi * 2 + 1];
        if (sx < 0 || sy < 0 || sx > W || sy > H) continue;
        if (near(sx, sy, -1, 0, 0)) continue;
        id++;
        const fwd = [], back = [];
        let len = 0;
        for (const dir of [1, -1]) {
          const arr = dir > 0 ? fwd : back;
          let x = sx, y = sy, k = 0;
          while (len < maxLen) {
            // midpoint step for smoother curves
            const a1 = ang(x, y);
            const mx = x + Math.cos(a1) * step * 0.5 * dir, my = y + Math.sin(a1) * step * 0.5 * dir;
            const a2 = ang(mx, my);
            const nx = x + Math.cos(a2) * step * dir, ny = y + Math.sin(a2) * step * dir;
            if (nx < 0 || ny < 0 || nx >= W || ny >= H) break;
            const kk = dir > 0 ? 100000 + k : 100000 - k;
            if (near(nx, ny, id, kk, lag)) break;
            arr.push(nx, ny); put(nx, ny, id, kk);
            x = nx; y = ny; k++; len += step;
          }
        }
        if (len < minLen) { dead.add(id); continue; }
        put(sx, sy, id, 100000);
        const pts = [];
        for (let i = back.length - 2; i >= 0; i -= 2) pts.push(back[i], back[i + 1]);
        pts.push(sx, sy);
        for (let i = 0; i < fwd.length; i++) pts.push(fwd[i]);
        out.push({ layer: region(sx, sy) > 0.32 ? 1 : 0, pts });
      }
      return out;
    }
  });

  /* ---------------- 03 TOPO: contour map ---------------- */
  function contours(field, nx, ny, level, cell) {
    // marching squares with edge ids so the pieces join into long lines
    const segs = new Map(); // edge id -> [other edge, ...]
    const pos = new Map();
    const v = (i, j) => field[j * nx + i];
    const H = (i, j) => (j * nx + i) * 2, V = (i, j) => (j * nx + i) * 2 + 1;
    const point = (e) => {
      if (pos.has(e)) return;
      const k = e >> 1, i = k % nx, j = (k / nx) | 0;
      let a, b, x, y;
      if (e & 1) { a = v(i, j); b = v(i, j + 1); const t = (level - a) / (b - a); x = i; y = j + t; }
      else { a = v(i, j); b = v(i + 1, j); const t = (level - a) / (b - a); x = i + t; y = j; }
      pos.set(e, [x * cell, y * cell]);
    };
    const link = (a, b) => { point(a); point(b); (segs.get(a) || segs.set(a, []).get(a)).push(b); (segs.get(b) || segs.set(b, []).get(b)).push(a); };
    for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
      const a = v(i, j) > level, b = v(i + 1, j) > level, cc = v(i + 1, j + 1) > level, d = v(i, j + 1) > level;
      const code = (a ? 8 : 0) | (b ? 4 : 0) | (cc ? 2 : 0) | (d ? 1 : 0);
      if (code === 0 || code === 15) continue;
      const T = H(i, j), R = V(i + 1, j), B = H(i, j + 1), L = V(i, j);
      switch (code) {
        case 1: case 14: link(L, B); break;
        case 2: case 13: link(B, R); break;
        case 3: case 12: link(L, R); break;
        case 4: case 11: link(T, R); break;
        case 6: case 9: link(T, B); break;
        case 7: case 8: link(T, L); break;
        case 5: case 10: {
          const centre = (v(i, j) + v(i + 1, j) + v(i + 1, j + 1) + v(i, j + 1)) / 4 > level;
          if ((code === 5) === centre) { link(T, L); link(B, R); } else { link(T, R); link(L, B); }
        }
      }
    }
    // walk chains
    const out = [], seen = new Set();
    const walk = (start) => {
      const chain = [start]; seen.add(start);
      let cur = start;
      for (;;) {
        const nb = segs.get(cur).find(e => !seen.has(e));
        if (nb === undefined) break;
        seen.add(nb); chain.push(nb); cur = nb;
      }
      return chain;
    };
    // open chains start at edges with one neighbour
    for (const [e, nb] of segs) if (nb.length === 1 && !seen.has(e)) out.push(walk(e));
    for (const [e] of segs) if (!seen.has(e)) { const ch = walk(e); ch.push(ch[0]); out.push(ch); }
    return out.map(ch => { const pts = []; for (const e of ch) { const q = pos.get(e); pts.push(q[0], q[1]); } return pts; });
  }
  P.push({
    id: 'topo', name: 'Contour map', short: 'topo',
    about: 'A made-up landscape drawn as height lines, like a hiking map. Every fifth line is an index line in pen 2.',
    params: [
      { id: 'scale', label: 'scale', min: 0, max: 1, def: 0.36, fmt: v => (v * 100).toFixed(0) },
      { id: 'levels', label: 'levels', min: 6, max: 70, step: 1, def: 24, fmt: v => Math.round(v) },
      { id: 'rugged', label: 'rugged', min: 0, max: 1, def: 0.4, fmt: v => (v * 100).toFixed(0) },
      { id: 'island', label: 'island', min: 0, max: 1, def: 0.55, fmt: v => (v * 100).toFixed(0) }
    ],
    gen(c) {
      const { noise, W, H } = c, p = c.p;
      const cell = Math.max(0.7, Math.max(W, H) / 330);
      const nx = Math.ceil(W / cell) + 1, ny = Math.ceil(H / cell) + 1;
      const sc = lerp(0.003, 0.028, p.scale * p.scale);
      const oct = Math.round(lerp(2, 7, p.rugged)), gain = lerp(0.35, 0.62, p.rugged);
      const f = new Float32Array(nx * ny);
      const cx = W / 2 + (c.rand() - 0.5) * W * 0.2, cy = H / 2 + (c.rand() - 0.5) * H * 0.2;
      let mn = Infinity, mx = -Infinity;
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
        const x = i * cell, y = j * cell;
        // domain warp for less blobby land
        const wx = x + 18 * noise(x * sc * 0.7 + 40, y * sc * 0.7), wy = y + 18 * noise(x * sc * 0.7, y * sc * 0.7 - 40);
        let h = fbm(noise, wx * sc, wy * sc, oct, gain);
        const r = Math.hypot((x - cx) / (W * 0.5), (y - cy) / (H * 0.5));
        h += p.island * (0.55 - 1.5 * r * r);
        f[j * nx + i] = h; if (h < mn) mn = h; if (h > mx) mx = h;
      }
      const n = Math.round(p.levels);
      // sea level: a share of the sheet stays empty water
      let lo = mn;
      if (p.island > 0.02) { const srt = Float32Array.from(f).sort(); lo = srt[Math.floor(srt.length * (0.2 + 0.45 * p.island))]; }
      const hi = mx;
      const out = [];
      for (let k = 0; k < n; k++) {
        const lv = lo + (hi - lo) * (k + (p.island > 0.02 ? 0 : 1)) / (n + 1);
        for (const pts of contours(f, nx, ny, lv, cell)) if (pts.length >= 6) out.push({ layer: k % 5 === 0 ? 1 : 0, pts });
      }
      return out;
    }
  });

  /* ---------------- 04 RIDGE: hidden-line ridges ---------------- */
  P.push({
    id: 'ridge', name: 'Ridgelines', short: 'ridge',
    about: 'Rows of mountain lines from the front to the back. Lines behind a ridge are hidden, so the hills look solid. Pen 2 draws the sun.',
    params: [
      { id: 'lines', label: 'lines', min: 12, max: 140, step: 1, def: 64, fmt: v => Math.round(v) },
      { id: 'height', label: 'height', min: 0, max: 1, def: 0.36, fmt: v => (v * 100).toFixed(0) },
      { id: 'detail', label: 'detail', min: 0, max: 1, def: 0.3, fmt: v => (v * 100).toFixed(0) },
      { id: 'sun', label: 'sun', min: 0, max: 1, def: 0.5, fmt: v => v < 0.03 ? 'off' : (v * 100).toFixed(0) }
    ],
    gen(c) {
      const { noise, rand, W, H } = c, p = c.p;
      const n = Math.round(p.lines), dx = 0.5, nx = Math.ceil(W / dx) + 1;
      const top = H * 0.28, bot = H * 0.98;
      const amp = lerp(4, H * 0.55, p.height);
      const fq = lerp(0.004, 0.034, p.detail);
      const pk = [];
      for (let i = 0; i < 3; i++) pk.push({ x: W * (0.15 + rand() * 0.7), w: W * (0.1 + rand() * 0.22), h: 0.4 + rand() * 0.6 });
      const hor = new Float64Array(nx).fill(Infinity);
      const out = [];
      for (let li = n - 1; li >= 0; li--) {
        const t = li / Math.max(1, n - 1);              // 0 = back, 1 = front
        const base = lerp(top, bot, Math.pow(t, 1.15));
        const depth = lerp(0.45, 1, t);
        const ys = new Float64Array(nx);
        for (let i = 0; i < nx; i++) {
          const x = i * dx;
          let env = 0.12;
          for (const k of pk) env += k.h * Math.exp(-(((x - k.x) / k.w) ** 2));
          const h = (fbm(noise, x * fq, li * 0.11 + 9, 4, 0.5) + 0.55) * env;
          ys[i] = base - Math.max(0, h) * amp * depth;
        }
        // visible where above the current horizon
        let cur = null;
        for (let i = 0; i < nx; i++) {
          const vis = ys[i] < hor[i] - 0.05;
          if (vis) {
            if (!cur) {
              cur = [];
              if (i > 0 && isFinite(hor[i - 1])) { // start exactly at the crossing
                const a = ys[i - 1] - hor[i - 1], b = ys[i] - hor[i], tt = a / (a - b);
                cur.push((i - 1 + tt) * dx, lerp(ys[i - 1], ys[i], tt));
              }
            }
            cur.push(i * dx, ys[i]);
          } else if (cur) {
            const a = ys[i - 1] - hor[i - 1], b = ys[i] - hor[i], tt = isFinite(a) && a !== b ? a / (a - b) : 0;
            cur.push((i - 1 + tt) * dx, lerp(ys[i - 1], ys[i], tt));
            if (cur.length >= 4) out.push({ layer: 0, pts: cur });
            cur = null;
          }
        }
        if (cur && cur.length >= 4) out.push({ layer: 0, pts: cur });
        for (let i = 0; i < nx; i++) if (ys[i] < hor[i]) hor[i] = ys[i];
      }
      // sun: hatched circle behind all the ridges
      if (p.sun >= 0.03) {
        const r = lerp(W * 0.06, W * 0.24, p.sun);
        const sx = W * (0.25 + rand() * 0.5);
        let hmin = Infinity;
        for (let x = sx - r; x <= sx + r; x += dx) { const i = Math.round(x / dx); if (i >= 0 && i < nx && hor[i] < hmin) hmin = hor[i]; }
        const sy = Math.max(r + 2, (isFinite(hmin) ? hmin : top) - r * (0.15 + rand() * 0.4));
        const gap = Math.max(1.1, r / 22);
        for (let y = sy - r + gap / 2, row = 0; y < sy + r; y += gap, row++) {
          const hw = Math.sqrt(Math.max(0, r * r - (y - sy) ** 2));
          let cur = null;
          const runs = [];
          for (let x = sx - hw; x <= sx + hw; x += dx) {
            const i = Math.round(x / dx);
            const vis = i >= 0 && i < nx && y < hor[i] - 0.4;
            if (vis) { if (!cur) cur = [x, y]; else { cur[2] = x; cur[3] = y; } }
            else if (cur) { if (cur.length === 4) runs.push(cur); cur = null; }
          }
          if (cur && cur.length === 4) runs.push(cur);
          if (row % 2) runs.reverse().forEach(r => { const t = r[0]; r[0] = r[2]; r[2] = t; });
          for (const rr of runs) out.push({ layer: 1, pts: rr });
        }
        // outline, also hidden behind the hills
        let cur = null;
        for (let a = 0; a <= 361; a += 1) {
          const x = sx + Math.cos(a * Math.PI / 180) * r, y = sy + Math.sin(a * Math.PI / 180) * r;
          const i = Math.round(x / dx);
          if (i >= 0 && i < nx && y < hor[i] - 0.4) { (cur || (cur = [])).push(x, y); }
          else if (cur) { if (cur.length >= 4) out.push({ layer: 1, pts: cur }); cur = null; }
        }
        if (cur && cur.length >= 4) out.push({ layer: 1, pts: cur });
      }
      return out;
    }
  });

  /* ---------------- 05 SPIRO: geared curves ---------------- */
  const gcd = (a, b) => b ? gcd(b, a % b) : a;
  P.push({
    id: 'spiro', name: 'Gear curves', short: 'spiro',
    about: 'A toothed wheel rolls inside a ring with the pen in one of its holes. More rings stack copies in two pens.',
    params: [
      { id: 'ring', label: 'ring', min: 40, max: 160, step: 1, def: 96, fmt: v => Math.round(v) + 't' },
      { id: 'wheel', label: 'wheel', min: 8, max: 150, step: 1, def: 52, fmt: v => Math.round(v) + 't' },
      { id: 'hole', label: 'hole', min: 0.1, max: 1.6, def: 0.8, fmt: v => (v * 100).toFixed(0) + '%' },
      { id: 'rings', label: 'copies', min: 1, max: 8, step: 1, def: 3, fmt: v => Math.round(v) + '×' }
    ],
    gen(c) {
      const { W, H } = c, p = c.p;
      const R = Math.round(p.ring);
      let r = Math.round(p.wheel);
      if (r >= R) r = R - 1;
      if (r === R / 2) r -= 1;
      const g = gcd(R, r), turns = r / g;
      const out = [];
      const n = Math.round(p.rings);
      const perTurn = 720;
      const steps = Math.min(240000 / n, turns * perTurn);
      for (let k = 0; k < n; k++) {
        const d = r * p.hole * (1 - k * (0.07 + c.rand() * 0.08));
        const rot = k * (TAU / n) / ((R - r) / g || 1) + c.rand() * 0.02;
        const pts = [];
        const T = turns * TAU;
        for (let s = 0; s <= steps; s++) {
          const t = T * s / steps;
          const x = (R - r) * Math.cos(t) + d * Math.cos((R - r) / r * t);
          const y = (R - r) * Math.sin(t) - d * Math.sin((R - r) / r * t);
          const cr = Math.cos(rot), sr = Math.sin(rot);
          pts.push(x * cr - y * sr, x * sr + y * cr);
        }
        out.push({ layer: k % 2, pts });
      }
      // one shared scale so the copies stay nested
      fit(out, W, H, 2);
      return out;
    }
  });

  /* ---------------- 06 PHOTO: picture to lines ---------------- */
  P.push({
    id: 'photo', name: 'Photo lines', short: 'photo',
    about: 'Turns a picture into one long line. Load a photo, drop one on the paper, or take one with your camera.',
    params: [
      { id: 'style', label: 'style', min: 0, max: 2, step: 1, def: 0, fmt: v => ['spiral', 'waves', 'hatch'][Math.round(v)] },
      { id: 'space', label: 'space', min: 1, max: 6, def: 2, fmt: v => v.toFixed(1) + 'mm' },
      { id: 'contrast', label: 'contrast', min: 0.4, max: 3, def: 1.3, fmt: v => v.toFixed(2) },
      { id: 'ink', label: 'ink', min: 0.2, max: 1.6, def: 1, fmt: v => (v * 100).toFixed(0) + '%' }
    ],
    gen(c) {
      const { W, H } = c, p = c.p, img = c.img;
      if (!img) return [];
      // contain the image in the area
      const s = Math.min(W / img.w, H / img.h);
      const iw = img.w * s, ih = img.h * s, ox = (W - iw) / 2, oy = (H - ih) / 2;
      const dark = (x, y) => {
        const u = (x - ox) / s - 0.5, v = (y - oy) / s - 0.5;
        if (u < 0 || v < 0 || u > img.w - 1 || v > img.h - 1) return 0;
        const i = u | 0, j = v | 0, fu = u - i, fv = v - j, i2 = Math.min(i + 1, img.w - 1), j2 = Math.min(j + 1, img.h - 1);
        const d = img.data;
        const a = d[j * img.w + i] * (1 - fu) + d[j * img.w + i2] * fu, b = d[j2 * img.w + i] * (1 - fu) + d[j2 * img.w + i2] * fu;
        return clamp((a * (1 - fv) + b * fv - 0.5) * p.contrast + 0.5, 0, 1);
      };
      const sp = p.space, style = Math.round(p.style), out = [];
      const box = pts => clipRect(pts, ox, oy, ox + iw, oy + ih).map(q => ({ layer: 0, pts: q }));
      if (style === 0) {
        const cx = W / 2, cy = H / 2, Rm = Math.hypot(iw, ih) / 2;
        const pts = [];
        let th = 0, ph = c.rand() * TAU;
        const wl = Math.max(0.55, sp * 0.42);
        for (;;) {
          const r = sp * th / TAU;
          if (r > Rm) break;
          const ca = Math.cos(th), sa = Math.sin(th);
          const x0 = cx + ca * r, y0 = cy + sa * r;
          const v = Math.pow(dark(x0, y0), 1.1);
          const a = Math.min(v * p.ink, 1) * sp * 0.5;
          const step = 0.32;
          ph += TAU * step / wl * (0.35 + v * 0.65);
          const rr = r + a * Math.sin(ph);
          pts.push(cx + ca * rr, cy + sa * rr);
          th += step / Math.max(r, 1.5);
        }
        out.push(...box(pts));
      } else if (style === 1) {
        let row = 0;
        for (let y = oy + sp / 2; y < oy + ih; y += sp, row++) {
          const pts = [];
          let ph = 0;
          const wl = Math.max(0.6, sp * 0.5);
          for (let x = ox; x <= ox + iw; x += 0.3) {
            const v = dark(x, y);
            ph += TAU * 0.3 / wl * (0.15 + v);
            pts.push(x, y + Math.min(v * p.ink, 1) * sp * 0.48 * Math.sin(ph));
          }
          if (row % 2) { const r = []; for (let i = pts.length - 2; i >= 0; i -= 2) r.push(pts[i], pts[i + 1]); out.push(...box(r)); }
          else out.push(...box(pts));
        }
      } else {
        const angles = [45, -45, 0, 90], th = [0.16, 0.36, 0.56, 0.76].map(t => t / Math.max(0.3, p.ink));
        const cx = ox + iw / 2, cy = oy + ih / 2, Rm = Math.hypot(iw, ih) / 2;
        angles.forEach((deg, k) => {
          const a = deg * Math.PI / 180, ux = Math.cos(a), uy = Math.sin(a), vx = -uy, vy = ux;
          const gap = sp * (k < 2 ? 1 : 1.2);
          let row = 0;
          for (let o = -Rm; o <= Rm; o += gap, row++) {
            let cur = null;
            const runs = [];
            for (let t = -Rm; t <= Rm; t += 0.4) {
              const x = cx + ux * t + vx * o, y = cy + uy * t + vy * o;
              const on = x >= ox && y >= oy && x <= ox + iw && y <= oy + ih && dark(x, y) > th[k];
              if (on) { if (!cur) cur = [x, y, x, y]; else { cur[2] = x; cur[3] = y; } }
              else if (cur) { runs.push(cur); cur = null; }
            }
            if (cur) runs.push(cur);
            for (const r of runs) if (Math.hypot(r[2] - r[0], r[3] - r[1]) > 0.6) out.push({ layer: 0, pts: row % 2 ? [r[2], r[3], r[0], r[1]] : r });
          }
        });
      }
      return out;
    }
  });

  /* ---------------- run one program ---------------- */
  function generate(job) {
    // job: { prog, seed, params, W, H, margin, img }
    const prog = P.find(q => q.id === job.prog) || P[0];
    const rand = PL.rng(job.seed);
    const noise = PL.makeNoise(PL.rng(job.seed ^ 0x9e3779b9));
    const noise2 = PL.makeNoise(PL.rng(job.seed ^ 0x85ebca6b));
    const aw = job.W - job.margin * 2, ah = job.H - job.margin * 2;
    const p = {};
    prog.params.forEach(d => { const v = job.params && job.params[d.id]; p[d.id] = typeof v === 'number' && isFinite(v) ? clamp(v, d.min, d.max) : d.def; });
    const ctx = { rand, noise, noise2, W: aw, H: ah, p, img: job.img, bias: rand() * TAU };
    let paths = prog.gen(ctx);
    // into paper coordinates, clipped to the drawing area, simplified
    const m = job.margin, res = [];
    for (const q of paths) {
      for (let i = 0; i < q.pts.length; i += 2) { q.pts[i] += m; q.pts[i + 1] += m; }
      for (const piece of clipRect(q.pts, m, m, job.W - m, job.H - m)) {
        const s = PL.simplify(piece, 0.025);
        if (s.length >= 4) res.push({ layer: q.layer, pts: s });
      }
    }
    // signature in the bottom margin, plotted with pen 1
    if (job.label) {
      const h = clamp(m * 0.2, 1.6, 2.6), w = PL.textWidth(job.label, h);
      const y = job.H - Math.max(1.5, (m - h) / 2), x = job.W - Math.max(m, 4) - w;
      if (m >= 4) for (const q of PL.text(job.label, x, y, h)) if (q.length >= 4) res.push({ layer: 0, pts: q });
    }
    const ordered = PL.optimize(res);
    return { paths: ordered, stats: PL.stats(ordered, job.W, job.H) };
  }

  root.PL.programs = P;
  root.PL.generate = generate;
})(typeof self !== 'undefined' ? self : globalThis);
