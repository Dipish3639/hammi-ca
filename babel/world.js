// The library: an endless 3D grid of rooms. Pure: the same cell always gives the same room, in any visiting order.
// A room is a box with slices taken off it, so every surface is a flat face at some angle, and every face can be walked on.
// Nothing in here knows which way is up. Positions are metres from the middle of the home cell.
const { hash, rng } = typeof module === 'undefined' ? sounds : require('./sounds.js');

const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], mul = (a, s) => [a[0] * s, a[1] * s, a[2] * s];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = a => mul(a, 1 / Math.hypot(...a)), unit = (k, s = 1) => [0, 1, 2].map(i => i === k ? s : 0);
// Rotations, as quaternions [x, y, z, w]
const qmul = (a, b) => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]];
const qaxis = (n, angle) => [...mul(n, Math.sin(angle / 2)), Math.cos(angle / 2)];
const qrot = (q, v) => { const t = mul(cross(q, v), 2); return add(add(v, mul(t, q[3])), cross(q, t)); };

const S = 18, R = .4;                          // metres between room centres; radius of the ball at the player's feet
const DW = .17, DH = .19, EDGE = .07;          // one slot on a shelf, and the shelf's frame
const HALF = [3, 4.5, 6, 7.5];                 // rooms are 6 to 15 metres across, separately in each direction
const FLOATS = 18;                             // per corner: position, normal, tangent, uv and size, colour, material and panel

// Materials, matched by number in render.js
const SHELF = 0, PLANKS = 1, STONE = 2, DAMASK = 3, CHECKER = 4, PLASTER = 5, VELVET = 6, METAL = 7, LAMP = 8, WOOD = 9, PARQUET = 10, NEON = 11, RUG = 12, GAP = 13, BRASS = 14;
const hex = h => [h >> 16, h >> 8 & 255, h & 255].map(v => (v / 255) ** 2.2);

// Looks come in three groups, and neighbouring rooms are always from different groups. kinds: which sounds are shelved there.
const LOOKS = [
  { name: 'walnut', walls: [[PLANKS, 0x7a4a2a], [VELVET, 0x1f5a41]], frame: 0x4a2a17, lamp: 0xffc27a, form: 0, light: 1, fog: 0x1a0f08, full: .85, kinds: [1, 6, 7] },
  { name: 'marble', walls: [[CHECKER, 0xe4e0d8], [STONE, 0xcfc8ba]], frame: 0x8b7a5e, lamp: 0xfff1dc, form: 2, light: 1.15, fog: 0x8c8a86, full: .5, kinds: [2, 3, 10] },
  { name: 'foundry', walls: [[STONE, 0x5a4840], [METAL, 0x8a4a2c]], frame: 0x2f2a28, lamp: 0xff8a3c, form: 1, light: .8, fog: 0x1c0d06, full: .6, kinds: [11, 5, 4] },
  { name: 'crimson', walls: [[DAMASK, 0x9c2230], [PARQUET, 0x9a6236]], frame: 0x35160f, lamp: 0xffb08a, form: 2, light: 1, fog: 0x22080a, full: .75, kinds: [1, 10, 5] },
  { name: 'neon', walls: [[NEON, 0xff3fb4], [NEON, 0x2fd6ff]], frame: 0x1b1b26, lamp: 0xb48cff, form: 3, light: .6, fog: 0x0c0618, full: .55, kinds: [0, 4, 11] },
  { name: 'plaster', walls: [[PLASTER, 0xe9e4da], [PLASTER, 0x9fc4d4]], frame: 0xd8cdb8, lamp: 0xfffaf0, form: 3, light: 1.3, fog: 0xb4c2c6, full: .35, kinds: [7, 2, 0] },
  { name: 'cellar', walls: [[STONE, 0x5f7050], [PLANKS, 0x4c4a33]], frame: 0x2d3020, lamp: 0xc6e87a, form: 1, light: .8, fog: 0x0b1408, full: .7, kinds: [9, 8, 7] },
  { name: 'night', walls: [[DAMASK, 0x27407e], [CHECKER, 0x3a4a78]], frame: 0x18203c, lamp: 0x9fc0ff, form: 0, light: .85, fog: 0x060b1c, full: .65, kinds: [3, 8, 10] },
  { name: 'gilt', walls: [[DAMASK, 0xb98a2e], [PARQUET, 0x6e4424]], frame: 0x6b4a1a, lamp: 0xffd98a, form: 2, light: 1.05, fog: 0x231804, full: .8, kinds: [6, 9, 5] },
].map(l => ({ ...l, walls: l.walls.map(([m, c]) => [m, hex(c)]), frame: hex(l.frame), lamp: hex(l.lamp).map(v => .4 + v * .6), fog: hex(l.fog) }));

const clip = (poly, x, y, d) => poly.flatMap((p, i) => { // keep the part of a flat polygon where x*a + y*b >= d
  const q = poly[(i + 1) % poly.length], u = x * p[0] + y * p[1] - d, v = x * q[0] + y * q[1] - d, t = u / (u - v), cut = [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
  return u >= 0 ? v >= 0 ? [p] : [p, cut] : v >= 0 ? [cut] : [];
});
const area = poly => Math.abs(poly.reduce((s, p, i) => { const q = poly[(i + 1) % poly.length]; return s + p[0] * q[1] - p[1] * q[0]; }, 0)) / 2;
const boxed = (s, p, r) => { const q = sub(p, s.c); return s.ax.every((a, i) => Math.abs(dot(q, a)) < s.h[i] + r); };
// The end faces of a passage reach a little into the rooms, so that a ball can pass from one to the other.
const clear = (plane, p, r) => dot(plane.n, p) - plane.d - (plane.end ? -r - .02 : r);
const inside = (region, p, r) => region.planes.every(pl => clear(pl, p, r) >= -1e-4);

function babel(home = [0, 0, 0]) {
  const cache = new Map();
  const abs = c => add(c, home), cellOf = p => p.map(v => Math.round(v / S) + 0);
  const half = (a, k) => HALF[hash(1, k, ...a) % 4];
  const lookOf = a => LOOKS[(((a[0] + a[1] + a[2]) % 3 + 3) % 3) * 3 + hash(4, ...a) % 3];

  // The doorway between cell a and the next one along axis k, worked out from that pair alone so both rooms agree.
  function doorway(a, k) {
    const r = rng(hash(2, k, ...a)), sure = hash(3, ...a) % 3 === k; // every room opens at least one way along the grid, so none is sealed
    if (r() > .45 && !sure) return null;
    const b = add(a, unit(k)), w = [0, 0, 0], at = [0, 0, 0], sides = [0, 1, 2].filter(i => i !== k), flush = r() < .6 ? sides[Math.floor(r() * 2)] : -1;
    for (const i of sides) { w[i] = .9 + r() * .9; const most = Math.min(half(a, i), half(b, i)) - w[i], t = r() * 2 - 1; at[i] = i === flush ? most * Math.sign(t) : most * t * .5; }
    return { k, at, w };
  }

  function room(c) {
    const key = c.join(), old = cache.get(key);
    if (old) { cache.delete(key); cache.set(key, old); return old; }
    const a = abs(c), r = rng(hash(5, ...a)), h = [0, 1, 2].map(k => half(a, k)), look = lookOf(a), doors = [];
    for (const k of [0, 1, 2]) for (const side of [-1, 1]) { const d = doorway(side > 0 ? a : sub(a, unit(k)), k); if (d) doors.push({ ...d, side, far: half(add(a, unit(k, side)), k), look: lookOf(add(a, unit(k, side))) }); }

    // The shape
    const planes = [0, 1, 2].flatMap(k => [-1, 1].map(s => ({ n: unit(k, -s), d: -h[k], door: doors.find(d => d.k === k && d.side === s) })));
    const corners = doors.flatMap(d => { const [i, j] = [0, 1, 2].filter(i => i !== d.k); return [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([x, y]) => { const p = d.at.slice(); p[d.k] = d.side * h[d.k]; p[i] += x * d.w[i]; p[j] += y * d.w[j]; return p; }); });
    const slice = (n, depth) => { // as deep as asked, but never into a doorway or too near the middle
      n = norm(n); const reach = n.reduce((s, v, i) => s + Math.abs(v) * h[i], 0), d = Math.min(-reach * (1 - depth), -1.8, ...corners.map(p => dot(n, p) - .15));
      if (d + reach > .8 && planes.length < 14 && !planes.some(p => dot(p.n, n) > .97)) planes.push({ n, d });
    };
    const k = Math.floor(r() * 3), i = (k + 1) % 3, j = (k + 2) % 3, shape = r(), x = .4 + r() * .6, y = .4 + r() * .6, side = r() < .5 ? -1 : 1;
    const shard = n => { while (n--) slice([r() - .5, r() - .5, r() - .5], .25 + r() * .3); };
    if (shape < .22) for (const s of [-1, 1]) for (const t of [-1, 1]) { const n = [0, 0, 0]; n[i] = s * x; n[j] = t * y; slice(n, .2 + r() * .2); } // a long prism
    else if (shape < .4) for (const s of [-1, 1]) { const n = [0, 0, 0]; n[i] = s * (.6 + x / 2); n[j] = side * y; slice(n, .3 + r() * .2); } // a tent
    else if (shape < .55) { shard(1); slice([r() - .5, r() - .5, side * .3], .4 + r() * .25); } // one or two great slopes
    else if (shape < .72) for (const s of [-1, 1]) for (const t of [-1, 1]) for (const u of [-1, 1]) slice([s * x, t * y, u * .8], .25 + r() * .2); // a cut gem
    else if (shape < .93) shard(6); // no sense at all
    for (let tries = 0; planes.length === 6 && shape < .93 && tries < 12; tries++) shard(1);

    const nearDoor = (p, gap) => doors.some(d => Math.hypot(...[0, 1, 2].map(i => i === d.k ? Math.max(0, h[i] - 2 - d.side * p[i]) : Math.max(0, Math.abs(p[i] - d.at[i]) - d.w[i]))) < gap);

    // Beams right across the room, and bookcases hanging in the middle of it
    const solids = [];
    if (Math.min(...h) > 4) for (let n = Math.floor(r() * 4), tries = 0; solids.length < n && tries < 24; tries++) {
      const beam = r() < .6, n = r() < .45 ? unit(Math.floor(r() * 3)) : norm([r() - .5, r() - .5, r() - .5]), t = norm(cross(n, unit(n.map(Math.abs).indexOf(Math.min(...n.map(Math.abs)))))), ax = [t, cross(n, t), n], q = h.map(v => (r() - .5) * v * (beam ? .9 : .7));
      if (beam) {
        const w = [.35 + r() * .5, .35 + r() * .5]; let lo = -40, hi = 40;
        for (const p of planes) { const v = dot(p.n, n), s = (p.d - dot(p.n, q)) / v; if (v < -1e-6) hi = Math.min(hi, s); else if (v > 1e-6) lo = Math.max(lo, s); }
        if (hi < 1 || lo > -1) continue;
        lo -= 1.1; hi += 1.1;
        let ok = true; for (let s = lo; s <= hi; s += .4) if (nearDoor(add(q, mul(n, s)), Math.hypot(...w) + .4)) ok = false;
        if (ok) solids.push({ c: add(q, mul(n, (lo + hi) / 2)), ax, h: [...w, (hi - lo) / 2] });
      } else {
        const w = [1 + r() * .9, .24, .9 + r() * .8], s = { c: q, ax, h: w }, ends = [1, -1].flatMap(x => [1, -1].flatMap(y => [1, 0, -1].map(z => add(q, add(mul(t, w[0] * x), add(mul(ax[1], w[1] * y), mul(n, w[2] * z)))))));
        if (ends.every(p => planes.every(pl => dot(pl.n, p) - pl.d > 1) && !nearDoor(p, .7))) solids.push(s);
      }
    }

    // Where the player's ball may be: this room, or one of the passages leading out of it
    const regions = [{ planes }, ...doors.map(d => ({ tunnel: true, planes: [
      { n: unit(d.k, d.side), d: h[d.k], end: true }, { n: unit(d.k, -d.side), d: d.far - S, end: true },
      ...[0, 1, 2].filter(i => i !== d.k).flatMap(i => [-1, 1].map(s => ({ n: unit(i, -s), d: -s * d.at[i] - d.w[i] }))),
    ] }))];

    const made = { key, c, at: mul(c, S), id: hash(6, ...a), abs: a, h, look, doors, planes, corners, solids, regions, nearDoor, restless: hash(7, ...a) % 6 === 0 };
    cache.set(key, made);
    if (cache.size > 220) { const [oldKey, gone] = cache.entries().next().value; cache.delete(oldKey); gone.free?.(); }
    return made;
  }

  // Everything that hangs, stands or is shelved in a room, and the triangles for all of it. Done the first time a room is seen.
  function furnish(o) {
    if (o.mesh) return o;
    const { planes, solids, doors, h, look, nearDoor } = o, r = rng(hash(8, ...o.abs)), out = [], between = (a, b) => a + (b - a) * r();
    const tint = [0, 1, 2].map(() => between(.75, 1.25)), dye = c => c.map((v, i) => v * tint[i]), walls = look.walls.map(([m, c]) => [m, dye(c)]), frame = look.frame, wood = dye(look.frame).map(v => v * 1.6 + .01);
    const face = (pts, n, t, uv, size, col, mat, id = 0) => { for (let i = 2; i < pts.length; i++) for (const k of [0, i - 1, i]) out.push(...pts[k], ...(n.length === 3 ? n : n[k]), ...t, ...uv[k], ...size, ...col, mat, id); };
    const quad = (p, t, b, n, w, l, col, mat, id) => face([p, add(p, mul(t, w)), add(add(p, mul(t, w)), mul(b, l)), add(p, mul(b, l))], n, t, [[0, 0], [w, 0], [w, l], [0, l]], [w, l], col, mat, id);
    const box = (c, ax, s, col, mat) => { for (let k = 0; k < 3; k++) for (const e of [-1, 1]) { const t = ax[(k + 1) % 3], b = mul(ax[(k + 2) % 3], e), w = s[(k + 1) % 3], l = s[(k + 2) % 3]; quad(add(c, add(mul(ax[k], e * s[k]), add(mul(t, -w), mul(b, -l)))), t, b, mul(ax[k], e), 2 * w, 2 * l, col, mat); } };
    const lathe = (c, ax, profile, col, mat, seg = 14) => { // profile: [radius, height along ax[2]] pairs
      const at = (i, [q, z]) => { const a = i / seg * Math.PI * 2, d = add(mul(ax[0], Math.cos(a)), mul(ax[1], Math.sin(a))); return [add(add(c, mul(d, q)), mul(ax[2], z)), d]; };
      for (let j = 1; j < profile.length; j++) { const p = profile[j - 1], q = profile[j], slope = norm([q[1] - p[1], p[0] - q[0], 0]); for (let i = 0; i < seg; i++) {
        const [a, da] = at(i, p), [b, db] = at(i + 1, p), [e] = at(i + 1, q), [f] = at(i, q), bent = d => add(mul(d, slope[0]), mul(ax[2], slope[1])), u = i / seg, v = (i + 1) / seg;
        face([a, b, e, f], [bent(da), bent(db), bent(db), bent(da)], cross(ax[2], da), [[u, p[1]], [v, p[1]], [v, q[1]], [u, q[1]]], [1, 1], col, mat);
      } }
    };
    const ball = (c, ax, q, col, mat) => lathe(c, ax, Array.from({ length: 9 }, (_, i) => [q * Math.sin(i / 8 * Math.PI) + 1e-4, -q * Math.cos(i / 8 * Math.PI)]), col, mat, 16);

    o.panels = []; o.lamps = []; o.soft = [];
    const roomy = (p, gap, but) => planes.every(pl => pl === but || dot(pl.n, p) - pl.d >= gap);
    // Covers part of a flat surface in shelves. They are turned any of four ways, so a shelf is no help in telling which way is up.
    const shelve = (p0, t, b, n, poly, amount, own, busy, small) => {
      const turn = Math.floor(r() * 4), cols = small || 6 + Math.floor(r() * 9), rows = small ? Math.max(3, small - 1) : 5 + Math.floor(r() * 8), w = cols * DW + 2 * EDGE, l = rows * DH + 2 * EDGE, gap = .1 + r() * r() * .8;
      const [T, B] = [[t, b], [b, mul(t, -1)], [mul(t, -1), mul(b, -1)], [mul(b, -1), t]][turn], [W, L] = turn % 2 ? [l, w] : [w, l];
      const xs = poly.map(p => p[0]), ys = poly.map(p => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), nx = Math.floor((x1 - x0 - .1 + gap) / (W + gap)), ny = Math.floor((y1 - y0 - .1 + gap) / (L + gap));
      for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
        if (r() > amount) continue;
        const x = (x0 + x1) / 2 + (i + .5 - nx / 2) * (W + gap), y = (y0 + y1) / 2 + (j + .5 - ny / 2) * (L + gap);
        if (busy.some(([a, b, u, v]) => Math.abs(x - a) < W / 2 + u && Math.abs(y - b) < L / 2 + v)) continue;
        let ok = true;
        for (let u = -2; ok && u < 3; u++) for (let v = -2; ok && v < 3; v++) { const p = add(p0, add(mul(t, x + u * W / 4), mul(b, y + v * L / 4))); ok = roomy(p, .08, own) && !solids.some(s => s !== own && boxed(s, p, .05)); }
        if (!ok) continue;
        const mid = add(p0, add(mul(t, x), mul(b, y))), low = add(mid, add(mul(T, -w / 2), mul(B, -l / 2))), id = o.panels.length, top = add(low, mul(n, .06));
        o.panels.push({ o: top, t: T, b: B, n, cols, rows, w, l }); busy.push([x, y, W / 2 + .1, L / 2 + .1]);
        quad(top, T, B, n, w, l, frame, SHELF, id);
        quad(low, T, n, mul(B, -1), w, .06, frame, WOOD); quad(add(low, mul(B, l)), T, n, B, w, .06, frame, WOOD);
        quad(low, B, n, mul(T, -1), l, .06, frame, WOOD); quad(add(low, mul(T, w)), B, n, T, l, .06, frame, WOOD);
      }
    };

    const faces = planes.map(own => {
      const n = own.n, k = n.findIndex(v => Math.abs(v) > .999), small = n.map(Math.abs).indexOf(Math.min(...n.map(Math.abs)));
      let t = k < 0 ? norm(cross(n, unit(small))) : unit((k + 1) % 3), b = cross(n, t); if (r() < .5) [t, b] = [b, mul(t, -1)];
      const p0 = mul(n, own.d); let poly = [[-40, -40], [40, -40], [40, 40], [-40, 40]];
      for (const q of planes) if (q !== own) poly = clip(poly, dot(q.n, t), dot(q.n, b), q.d - dot(q.n, p0));
      const d = own.door, hole = d && [dot(sub(d.at, p0), t), dot(sub(d.at, p0), b), Math.abs(dot(d.w, t)), Math.abs(dot(d.w, b))];
      return { own, n, t, b, p0, poly, hole, busy: hole ? [[hole[0], hole[1], hole[2] + .2, hole[3] + .2]] : [], at: (x, y, z = 0) => add(p0, add(add(mul(t, x), mul(b, y)), mul(n, z))) };
    }).filter(f => f.poly.length > 2 && area(f.poly) > .01);
    const spot = f => { const xs = f.poly.map(p => p[0]), ys = f.poly.map(p => p[1]); return [between(Math.min(...xs), Math.max(...xs)), between(Math.min(...ys), Math.max(...ys))]; };

    // Lamps grow out of any face. Light comes from every side, so it does not say which way is up either.
    const size = Math.cbrt(h[0] * h[1] * h[2]), wanted = 2 + Math.floor(r() * 3), glow = dye(look.lamp);
    for (let tries = 0; o.lamps.length < wanted && tries < 60; tries++) {
      const f = faces[Math.floor(r() * faces.length)], [x, y] = spot(f), len = look.form === 3 ? .35 : between(.6, 2.6), p = f.at(x, y, len), ax = [f.t, f.b, f.n], foot = f.at(x, y);
      if (!roomy(p, look.form === 3 ? .3 : .6) || !roomy(foot, .3, f.own) || nearDoor(p, .5) || solids.some(s => boxed(s, p, .5) || boxed(s, foot, .3)) || o.lamps.some(l => Math.hypot(...sub(l.p, p)) < size * .6)) continue;
      o.lamps.push({ p, col: glow, w: size * size * .62 * look.light * between(.7, 1.25) });
      f.busy.push([x, y, .15, .15]);
      if (look.form === 3) { box(p, ax, [.9, .05, .05], glow, LAMP); for (const e of [-.7, .7]) box(add(p, add(mul(f.t, e), mul(f.n, -.17))), ax, [.02, .02, .17], frame, METAL); f.busy.push([x, y, 1, .2]); continue; }
      lathe(foot, ax, [[.001, .05], [.12, .04], [.14, 0]].reverse(), frame, BRASS); box(f.at(x, y, len / 2), ax, [.015, .015, len / 2], wood, BRASS);
      if (look.form === 0) ball(p, ax, .2, glow, LAMP);
      else if (look.form === 1) { box(p, ax, [.13, .13, .17], glow, LAMP); for (const e of [-1, 1]) box(add(p, mul(f.n, e * .19)), ax, [.17, .17, .02], frame, METAL); }
      else { lathe(p, ax, [[.5, -.03], [.54, 0], [.5, .03], [.46, 0], [.5, -.03]], wood, BRASS, 24); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3, d = add(mul(f.t, Math.cos(a)), mul(f.b, Math.sin(a))); ball(add(p, add(mul(d, .5), mul(f.n, .1))), ax, .07, glow, LAMP); box(add(p, mul(d, .25)), [d, cross(f.n, d), f.n], [.25, .01, .01], wood, BRASS); } }
    }

    // Furniture, on whichever face it likes
    const plain = (f, rad) => { for (let i = 0; i < 8; i++) { const [x, y] = spot(f), p = f.at(x, y); if ([[1, 0], [-1, 0], [0, 1], [0, -1], [.7, .7], [-.7, .7], [.7, -.7], [-.7, -.7]].every(([u, v]) => roomy(f.at(x + u * rad, y + v * rad), .1, f.own)) && !nearDoor(p, rad + .5) && !solids.some(s => boxed(s, p, rad)) && !f.busy.some(b => Math.abs(b[0] - x) < b[2] + rad && Math.abs(b[1] - y) < b[3] + rad)) { f.busy.push([x, y, rad, rad]); return [x, y]; } } };
    const accent = dye(walls[1][1]).map(v => v * .8 + .02);
    const PIECES = [
      [1.7, put => { put([0, 0, .012], [1.6, 1.1, .012], accent, RUG); }],
      [1.1, (put, turnAt) => { put([0, 0, .75], [.8, .4, .03], wood, WOOD, [.8, .4, .39]); for (const x of [-.72, .72]) for (const y of [-.32, .32]) put([x, y, .36], [.03, .03, .36], wood, WOOD); put([.1, .75, .44], [.22, .22, .025], wood, WOOD, [.22, .22, .45]); put([.1, .95, .75], [.22, .02, .25], wood, WOOD); for (const x of [-.09, .29]) for (const y of [.56, .94]) put([x, y, .21], [.02, .02, .21], wood, WOOD); }],
      [.6, (put, turnAt) => { put([0, 0, .4], [.3, .3, .4], wood, WOOD, [.3, .3, .5]); const [c, ax] = turnAt([0, 0, .8]); lathe(c, ax, [[.24, 0], [.24, .03], [.001, .031]], [.01, .01, .012], BRASS, 20); const [e, bx] = turnAt([.2, .2, .82], .5); lathe(e, bx, [[.03, 0], [.04, .35], [.1, .55], [.22, .72], [.4, .8]], hex(0xd8a23c), BRASS, 18); }],
      [.5, (put, turnAt) => { put([0, 0, 1.05], [.27, .18, 1.05], wood, WOOD, [.27, .18, 1.05]); put([0, .19, 1.75], [.19, .012, .19], glow, LAMP); put([0, .195, 1.8], [.008, .012, .07], [0, 0, 0], WOOD); put([.04, .195, 1.75], [.05, .012, .008], [0, 0, 0], WOOD); put([0, .19, .9], [.15, .01, .4], frame, METAL); }],
      [.7, put => { put([0, 0, .28], [.4, .4, .16], accent, VELVET, [.42, .42, .45]); put([0, -.36, .7], [.4, .1, .42], accent, VELVET); for (const x of [-.42, .42]) put([x, 0, .42], [.09, .4, .2], accent, VELVET); }],
      [.8, put => { put([-.3, 0, .3], [.3, .3, .3], wood, PLANKS, [.3, .3, .3]); put([.35, .1, .22], [.24, .3, .22], wood, PLANKS, [.24, .3, .22]); put([-.2, .05, .76], [.22, .2, .16], wood, PLANKS); }],
    ];
    for (const f of faces) for (let i = 0; i < 2; i++) {
      if (area(f.poly) < 14 || r() < .55) continue;
      const [rad, make] = PIECES[Math.floor(r() * PIECES.length)], spotted = plain(f, rad); if (!spotted) continue;
      const a = r() < .6 ? Math.floor(r() * 4) * Math.PI / 2 : r() * 7, t = add(mul(f.t, Math.cos(a)), mul(f.b, Math.sin(a))), b = cross(f.n, t), ax = [t, b, f.n], where = ([x, y, z]) => add(f.at(...spotted, z), add(mul(t, x), mul(b, y)));
      make((c, s, col, mat, block) => { box(where(c), ax, s, col, mat); if (block) o.soft.push({ c: where([c[0], c[1], block[2]]), ax, h: block, soft: true }); },
        (c, lean = 0) => { const n = norm(add(f.n, mul(t, lean))), u = norm(cross(b, n)); return [where(c), [u, cross(n, u), n]]; });
    }

    // Walls, with any doorway cut out of them
    for (const f of faces) {
      const [mat, col] = walls[r() < .5 ? 0 : 1], q = f.hole, tone = between(.85, 1.15);
      let parts = [f.poly];
      if (q) { const mid = clip(clip(f.poly, 1, 0, q[0] - q[2]), -1, 0, -q[0] - q[2]); parts = [clip(f.poly, -1, 0, q[2] - q[0]), clip(f.poly, 1, 0, q[0] + q[2]), clip(mid, 0, -1, q[3] - q[1]), clip(mid, 0, 1, q[1] + q[3])]; }
      for (const p of parts) if (p.length > 2) face(p.map(v => f.at(...v)), f.n, f.t, p, [1, 1], col.map(v => v * tone), mat);
      const amount = r() < .12 ? 0 : Math.min(1, look.full * between(.6, 1.4)); for (const small of [0, 5]) shelve(f.p0, f.t, f.b, f.n, f.poly, amount, f.own, f.busy, small); // small shelves fill what the large ones leave
    }
    for (const s of solids) {
      box(s.c, s.ax, s.h, walls[1][1], walls[1][0] === NEON ? METAL : walls[1][0]);
      for (let k = 0; k < 3; k++) for (const e of [-1, 1]) { const n = mul(s.ax[k], e), t = s.ax[(k + 1) % 3], w = s.h[(k + 1) % 3], l = s.h[(k + 2) % 3]; const busy = []; for (const small of [0, 5, 3]) shelve(add(s.c, mul(n, s.h[k])), t, cross(n, t), n, [[-w, -l], [w, -l], [w, l], [-w, l]], .9, s, busy, small); }
    }

    // Passages, as far as the middle, where the neighbour's half begins
    for (const d of doors) {
      const n = unit(d.k, d.side), from = h[d.k], long = S / 2 - from, [i, j] = [0, 1, 2].filter(i => i !== d.k), at = (x, y, z) => { const p = d.at.slice(); p[i] += x; p[j] += y; p[d.k] = d.side * z; return p; };
      const [mat, col] = walls[0], ring = (z, deep, thick, c, m) => { for (const [e, u, v] of [[i, d.w[i], d.w[j]], [j, d.w[j], d.w[i]]]) for (const s of [-1, 1]) { const o = e === i, q = (u - thick - (thick < 0 ? .012 : 0)) * s; box(at(o ? q : 0, o ? 0 : q, z), [unit(i), unit(j), unit(d.k)], o ? [Math.abs(thick), v + Math.max(0, -2 * thick), deep] : [v, Math.abs(thick), deep], c, m); } };
      for (const s of [-1, 1]) { quad(at(s * d.w[i], -d.w[j], from), unit(j), n, unit(i, -s), 2 * d.w[j], long, col, mat); quad(at(-d.w[i], s * d.w[j], from), unit(i), n, unit(j, -s), 2 * d.w[i], long, col, mat); }
      ring(from - .02, .06, -.07, wood, BRASS); ring(S / 2 - .09, .09, .04, frame, METAL); ring(S / 2 - .035, .035, .05, look.lamp.map((v, i) => (v + d.look.lamp[i]) * .3), LAMP);
      o.lamps.push({ p: at(0, 0, S / 2), col: look.lamp.map((v, i) => (v + d.look.lamp[i]) / 2), w: 2.2, door: true });
    }
    o.mesh = new Float32Array(out);
    return o;
  }

  // ---------- disks ----------
  const slotHash = (o, panel, slot) => hash(o.id, panel, slot); // render.js works out the same number to draw the disk
  const disk = (o, panel, slot) => { const n = slotHash(o, panel, slot); return (n >>> 8) % 11 ? [...o.abs, panel, slot, o.look.kinds[n % 3]] : null; }; // some slots are bare
  const middle = (o, panel, slot) => { const p = o.panels[panel]; return add(o.at, add(p.o, add(mul(p.t, EDGE + (slot % 64 + .5) * DW), mul(p.b, EDGE + (Math.floor(slot / 64) + .5) * DH)))); };
  function aim(eye, dir, reach = 3.6) { // the slot being looked at
    const o = furnish(room(cellOf(eye))), q = sub(eye, o.at); let best = null, far = reach;
    o.panels.forEach((p, panel) => {
      const v = dot(dir, p.n); if (v > -.05) return;
      const s = (dot(sub(p.o, q), p.n) - .04) / v; if (s < 0 || s > far) return;
      const on = sub(add(q, mul(dir, s)), p.o), x = Math.floor((dot(on, p.t) - EDGE) / DW), y = Math.floor((dot(on, p.b) - EDGE) / DH);
      if (x >= 0 && y >= 0 && x < p.cols && y < p.rows) { far = s; best = { room: o, panel, slot: y * 64 + x }; }
    });
    for (let s = 0; best && s < far - .15; s += .1) if ([...o.solids, ...o.soft].some(b => boxed(b, add(q, mul(dir, s)), 0))) return null;
    return best;
  }
  function gaps(o, list) { // dark holes over the disks that have been taken
    const out = [];
    for (const [panel, slot] of list) { const p = furnish(o).panels[panel]; if (!p) continue;
      const at = (x, y) => add(add(p.o, mul(p.n, .003)), add(mul(p.t, EDGE + (slot % 64 + x) * DW), mul(p.b, EDGE + Math.floor(slot / 64) * DH + y)));
      for (const [x, y] of [[0, 0], [1, 0], [1, 1], [0, 0], [1, 1], [0, 1]]) out.push(...at(x, .022 + y * (DH - .022)), ...p.n, ...p.t, x, y, 1, 1, 0, 0, 0, GAP, 0); }
    return new Float32Array(out);
  }

  // ---------- moving ----------
  function free(p, r = R) { const o = furnish(room(cellOf(p))), q = sub(p, o.at); return o.regions.some(g => inside(g, q, r)) && ![...o.solids, ...o.soft].some(s => boxed(s, q, r - 1e-3)); }

  function slide(p, delta) { // moves the ball, stopping at surfaces, and says which ones it touched
    const o = furnish(room(cellOf(p))), q = sub(p, o.at), hits = []; let t = add(q, delta);
    let here = o.regions.filter(g => inside(g, q, R)); if (!here.length) here = o.regions;
    if (!o.regions.some(g => inside(g, t, R))) {
      let best = null;
      for (const g of here) {
        let v = t; const met = new Map();
        for (let n = 0; n < 24 && !inside(g, v, R); n++) for (const pl of g.planes) { const gone = clear(pl, v, R); if (gone < 0) { v = sub(v, mul(pl.n, gone)); if (!pl.end) met.set(pl, { n: pl.n, tunnel: g.tunnel }); } }
        const off = Math.hypot(...sub(v, t)); if (inside(g, v, R) && (!best || off < best.off)) best = { v, off, met };
      }
      if (!best) return { p, hits };
      t = best.v; hits.push(...best.met.values());
    }
    const all = [...o.solids, ...o.soft];
    for (const s of all) if (boxed(s, t, R)) {
      const v = sub(t, s.c), deep = s.ax.map((a, i) => s.h[i] + R - Math.abs(dot(v, a))), k = deep.indexOf(Math.min(...deep)), n = mul(s.ax[k], Math.sign(dot(v, s.ax[k])) || 1);
      t = add(t, mul(n, deep[k])); hits.push({ n, soft: s.soft });
    }
    if (!o.regions.some(g => inside(g, t, R)) || all.some(s => boxed(s, t, R - 1e-3) && !boxed(s, q, R - 1e-3))) return { p, hits };
    return { p: add(t, o.at), hits };
  }

  // me: p ball centre, u which way is up for now, f heading (square to u), v velocity, ground, turned (the last turn, for the camera)
  function turn(me, n) { // n becomes up
    const c = Math.max(-1, Math.min(1, dot(me.u, n))), q = qaxis(c < -.999 ? me.f : c > .99999 ? me.u : norm(cross(me.u, n)), c < -.999 ? Math.PI : Math.acos(c));
    me.u = n; const f = qrot(q, me.f); me.f = norm(sub(f, mul(n, dot(f, n)))); me.turned = me.turned ? qmul(q, me.turned) : q;
    return q;
  }
  function land(me, n) { const flat = sub(me.v, mul(me.u, dot(me.v, me.u))), q = turn(me, n); me.v = qrot(q, flat); me.ground = true; }

  function walk(me, wish, dt) { // wish: the velocity the player is asking for, along the surface underfoot
    const { u } = me, was = me.ground, pace = Math.hypot(...wish), rise = Math.max(-26, dot(me.v, u) - 11 * dt), flat = sub(me.v, mul(u, dot(me.v, u)));
    me.v = add(add(flat, mul(sub(wish, flat), 1 - Math.exp(-dt * (was ? 12 : 2.2)))), mul(u, rise)); me.ground = false;
    const go = mul(me.v, dt), n = Math.ceil(Math.hypot(...go) / .15), start = me.p; let lean = null;
    for (let i = 0; i < n; i++) {
      const res = slide(me.p, mul(me.v, dt / n)); me.p = res.p;
      for (const hit of res.hits) {
        const up = dot(hit.n, u), push = pace > .1 ? -dot(wish, hit.n) / pace : 0;
        if (up > .95) { me.ground = true; me.v = sub(me.v, mul(u, Math.min(0, dot(me.v, u)))); continue; }
        if (!lean || up > lean.up) lean = { up, n: hit.n };
        // Walk into a surface, or come down on one, and it is the floor now
        if (!hit.soft && (up > .3 && !was || push > (hit.tunnel ? .75 : .35) && (was || !hit.tunnel && Math.abs(rise) < 6))) { land(me, hit.n); return; }
        me.v = sub(me.v, mul(hit.n, Math.min(0, dot(me.v, hit.n))));
      }
    }
    // Wedged in a narrow corner that is nobody's floor: settle on whichever side is nearest to being one
    me.stuck = !me.ground && Math.hypot(...sub(me.p, start)) < .2 * Math.abs(rise) * dt ? (me.stuck || 0) + dt : 0;
    if (me.stuck > .25 && lean) { me.stuck = 0; land(me, lean.n); }
  }

  function headroom(p, up, most) { // how high the eyes can be before something is in the way
    const ok = k => free(add(p, mul(up, k)), .13); let k = 0; while (k < most && ok(k + .1)) k += .1;
    for (let s = .05; s > .003; s /= 2) if (k + s <= most && ok(k + s)) k += s;
    return Math.min(k, most);
  }

  function wake() { // a clear place to start
    for (let n = 0; ; n++) { const o = furnish(room([n, 0, 0])), r = rng(hash(9, n, ...o.abs)); for (let i = 0; i < 40; i++) { const p = add(o.at, o.h.map(v => (r() * 2 - 1) * v * .5)); if (o.panels.length > 20 && free(p, .6)) return p; } }
  }

  const forget = () => { for (const o of cache.values()) o.free?.(); cache.clear(); };

  return { forget, room, furnish, cellOf, abs, disk, middle, aim, gaps, free, walk, turn, headroom, wake };
}

if (typeof module !== 'undefined') module.exports = { babel, S, R, FLOATS, LOOKS, add, sub, mul, dot, cross, norm, qmul, qaxis, qrot, inside };
