// World generator. Pure: the same (seed, cx, cz) always gives the same chunk, in any visiting order.
// A chunk is N x N cells of S metres. Cell value: 0 solid, 1 corridor, 2+ room index.
(function (root) {
  const N = 16, S = 2, H = 2.8, SIZE = N * S;
  const DIRS = [[-1, 0], [1, 0], [0, -1], [0, 1]]; // west, east, north, south

  function hash(...ns) {
    let h = 0x2f6e2b1;
    for (const n of ns) {
      h = Math.imul(h ^ (n | 0), 0x9e3779b1); h ^= h >>> 15;
      h = Math.imul(h, 0x85ebca6b); h ^= h >>> 13;
    }
    return h >>> 0;
  }
  const seedFrom = text => hash(...Array.from(text, c => c.codePointAt(0)));
  function rng(a) {
    return () => {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const DEPTS = [
    { name: 'Interior Weather', trim: [.36, .47, .60], carpet: [.20, .28, .40] },
    { name: 'Lost Minutes', trim: [.66, .48, .24], carpet: [.42, .28, .13] },
    { name: 'Provisional Affairs', trim: [.50, .24, .25], carpet: [.34, .13, .15] },
    { name: 'Quiet Records', trim: [.43, .38, .52], carpet: [.25, .21, .34] },
    { name: 'Second Opinions', trim: [.60, .40, .34], carpet: [.38, .22, .18] },
  ];
  // Departments cover 3 x 3 chunks.
  const deptAt = (seed, cx, cz) => DEPTS[hash(seed, 7, Math.floor(cx / 3), Math.floor(cz / 3)) % DEPTS.length];

  // The opening on a chunk's west (axis 0) or north (axis 1) edge depends only on that edge, so both neighbours agree.
  const opening = (seed, axis, cx, cz) => 2 + hash(seed, 11 + axis, cx, cz) % (N - 4);

  function layout(seed, cx, cz) {
    const r = rng(hash(seed, 1, cx, cz)), int = (a, b) => a + Math.floor(r() * (b - a + 1));
    const cells = new Uint8Array(N * N), at = (x, z) => cells[z * N + x];
    const lineX = (a, b, z) => { for (let x = Math.min(a, b); x <= Math.max(a, b); x++) cells[z * N + x] = 1; };
    const lineZ = (a, b, x) => { for (let z = Math.min(a, b); z <= Math.max(a, b); z++) cells[z * N + x] = 1; };

    // Every edge opening is joined to one hub, so the whole infinite floor is connected.
    const hx = int(4, 11), hz = int(4, 11);
    const w = opening(seed, 0, cx, cz), e = opening(seed, 0, cx + 1, cz);
    const n = opening(seed, 1, cx, cz), s = opening(seed, 1, cx, cz + 1);
    lineX(0, hx, w); lineZ(w, hz, hx); lineX(hx, N - 1, e); lineZ(e, hz, hx);
    lineZ(0, hz, n); lineX(n, hx, hz); lineZ(hz, N - 1, s); lineX(s, hx, hz);
    if (r() < .5) { // a loop, so it is easy to come back to where you were
      const lx = int(1, 14), lz = int(1, 14);
      lineX(hx, lx, hz); lineZ(hz, lz, lx); lineX(lx, hx, lz); lineZ(lz, hz, hx);
    }

    const rooms = [], doors = new Set();
    for (let t = 0; t < 90 && rooms.length < 8; t++) {
      const big = t < 30 ? 2 : 0, rw = int(3 + big, 5 + big), rh = int(3 + big, 5 + big);
      const x = int(1, N - 1 - rw), z = int(1, N - 1 - rh), exits = [];
      let free = true;
      for (let j = z; j < z + rh; j++) for (let i = x; i < x + rw; i++) if (at(i, j)) free = false;
      if (!free) continue;
      for (let j = z; j < z + rh; j++) for (let i = x; i < x + rw; i++) DIRS.forEach(([dx, dz], d) => {
        if (at(i + dx, j + dz) === 1) exits.push(edgeKey(i, j, d));
      });
      if (!exits.length) continue;
      const id = rooms.length + 2;
      for (let j = z; j < z + rh; j++) for (let i = x; i < x + rw; i++) cells[j * N + i] = id;
      doors.add(exits[int(0, exits.length - 1)]);
      if (r() < .4) doors.add(exits[int(0, exits.length - 1)]);
      rooms.push({ x, z, w: rw, h: rh, kind: int(0, 7), phone: r() < .3 ? int(0, 3) : -1 });
    }
    return { cells, rooms, doors, hub: [hx, hz], openings: { w, e, n, s } };
  }
  // One key per boundary between two cells, the same from either side.
  const edgeKey = (x, z, d) => d < 2 ? (z * 32 + x + d) : 1024 + (z + d - 2) * 32 + x;

  // mat: 0 matte, 1 glowing, 2 polished tile, 3 carpet, 4 water, 5 blinking
  function build(seed, cx, cz, isAnswered = () => false) {
    const plan = layout(seed, cx, cz), { cells, rooms, doors } = plan;
    const r = rng(hash(seed, 2, cx, cz)), dept = deptAt(seed, cx, cz);
    const verts = [], index = [], solids = [], phones = [], lights = [], segs = [], furniture = [];
    const at = (x, z) => x < 0 || z < 0 || x >= N || z >= N ? 1 : cells[z * N + x]; // only corridor touches a chunk edge
    const IVORY = [.91, .89, .83], WOOD = [.36, .24, .16], DARK = [.13, .13, .15], STEEL = [.55, .56, .57];

    for (let z = 0; z < N; z++) for (let x = 0; x < N; x++) {
      const reg = at(x, z); if (!reg) continue;
      const dim = reg > 1 && [4, 5].includes(rooms[reg - 2].kind);
      const lit = reg === 1 ? r() > .05 : !dim && (x + z) % 2 === 0;
      if (lit) lights.push({ x: x * S + 1, y: H, z: z * S + 1, reg, i: reg === 1 ? 1.5 : 2.4 });
      DIRS.forEach(([dx, dz], d) => {
        if (at(x + dx, z + dz) === reg) return;
        const X = (x + (d === 1)) * S, Z = (z + (d === 3)) * S;
        segs.push(d < 2 ? { reg, x0: X, x1: X, z0: Z, z1: Z + S } : { reg, x0: X, x1: X + S, z0: Z, z1: Z });
      });
    }

    const rectDist = (b, x, z) => Math.hypot(Math.max(b.x0 - x, 0, x - b.x1), Math.max(b.z0 - z, 0, z - b.z1));
    function shade(x, y, z, n, reg) { // baked light: lamps of the same room, darkened towards corners and furniture
      let l = .34;
      for (const p of lights) {
        if (p.reg !== reg) continue;
        const dx = p.x - x, dy = p.y - y, dz = p.z - z, d2 = dx * dx + dy * dy + dz * dz;
        if (d2 > 36) continue;
        const d = Math.sqrt(d2) + .01, c = Math.max(0, (dx * n[0] + dy * n[1] + dz * n[2]) / d);
        l += p.i * (c * .8 + .2) * (p.y === H ? Math.max(dy / d, .05) : .6) / (d2 + 1.2) * (1 - d2 / 36);
      }
      if (n[1] < 0) l += .22;
      let near = .9;
      for (const s of segs) {
        if (s.reg !== reg) continue;
        if (!n[1] && ((s.x0 + s.x1) / 2 - x) * n[0] + ((s.z0 + s.z1) / 2 - z) * n[2] < .1) continue;
        near = Math.min(near, rectDist(s, x, z));
      }
      l *= .7 + .3 * near / .9;
      if (n[1] > 0 && y === 0) for (const b of furniture) if (b.reg === reg) l *= .55 + .45 * Math.min(1, rectDist(b, x, z) / .5);
      if (!n[1]) l *= .8 + .2 * Math.min(1, y / .4, (H - y) / .4 + .3);
      return l;
    }

    // d: 0 +x, 1 -x, 2 +z, 3 -z, 4 +y, 5 -y
    function face(d, x0, y0, z0, x1, y1, z1, col, mat, reg, step = .67) {
      const X = [x1 - x0, 0, 0], Y = [0, y1 - y0, 0], Z = [0, 0, z1 - z0];
      const [o, u, v, n] = [
        [[x1, y0, z0], Y, Z, [1, 0, 0]], [[x0, y0, z0], Z, Y, [-1, 0, 0]],
        [[x0, y0, z1], X, Y, [0, 0, 1]], [[x0, y0, z0], Y, X, [0, 0, -1]],
        [[x0, y1, z0], Z, X, [0, 1, 0]], [[x0, y0, z0], X, Z, [0, -1, 0]],
      ][d];
      const nu = Math.max(1, Math.round((u[0] + u[1] + u[2]) / step)), nv = Math.max(1, Math.round((v[0] + v[1] + v[2]) / step));
      const base = verts.length / 11;
      for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
        const p = o.map((c, k) => c + u[k] * i / nu + v[k] * j / nv);
        verts.push(...p, ...n, ...col, mat === 1 || mat === 5 ? 1 : shade(...p, n, reg), mat);
      }
      for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
        const a = base + j * (nu + 1) + i, b = a + nu + 1;
        index.push(a, a + 1, b + 1, a, b + 1, b);
      }
    }
    function box(x0, y0, z0, x1, y1, z1, col, reg, mat = 0) {
      for (let d = 0; d < 6; d++) if (d !== 5 || y0 > 0) face(d, x0, y0, z0, x1, y1, z1, col, mat, reg);
    }
    const block = (x0, z0, x1, z1, reg) => { const b = { x0, z0, x1, z1, reg }; solids.push(b); furniture.push(b); };

    function furnish(room, reg) {
      const x0 = room.x * S + 1, z0 = room.z * S + 1, x1 = (room.x + room.w) * S - 1, z1 = (room.z + room.h) * S - 1;
      // Furniture stays 1 m off the walls: that ring is what keeps every door and phone reachable.
      const grid = (w, d, gx, gz, fn) => {
        const nx = Math.floor((x1 - x0 + gx) / (w + gx)), nz = Math.floor((z1 - z0 + gz) / (d + gz));
        const ox = (x0 + x1 - nx * w - (nx - 1) * gx) / 2, oz = (z0 + z1 - nz * d - (nz - 1) * gz) / 2;
        for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) fn(ox + i * (w + gx), oz + j * (d + gz));
      };
      const chair = (x, z, col) => {
        block(x, z, x + .5, z + .5, reg);
        box(x + .2, 0, z + .2, x + .3, .42, z + .3, STEEL, reg);
        box(x, .42, z, x + .5, .5, z + .5, col, reg);
        box(x, .5, z + .44, x + .5, 1, z + .5, col, reg);
      };
      const mx = (x0 + x1) / 2, mz = (z0 + z1) / 2;
      [
        () => grid(1.4, 1.5, .9, .7, (x, z) => { // typing pool
          block(x, z, x + 1.4, z + .7, reg);
          box(x, .7, z, x + 1.4, .76, z + .7, WOOD, reg);
          box(x + .05, 0, z + .05, x + .12, .7, z + .65, STEEL, reg);
          box(x + 1.28, 0, z + .05, x + 1.35, .7, z + .65, STEEL, reg);
          box(x + .45, .76, z + .12, x + .95, 1.18, z + .5, [.78, .74, .65], reg);
          const on = r() < .7;
          face(2, x + .5, .84, z + .5, x + .9, 1.12, z + .505, on ? [.95, .58, .2] : DARK, on ? 1 : 0, reg);
          box(x + .48, .76, z + .54, x + .92, .79, z + .67, [.7, .66, .58], reg);
          chair(x + .45, z + .95, dept.trim);
        }),
        () => grid(x1 - x0, .5, 0, 1.1, (x, z) => { // archive
          block(x, z, x1, z + .5, reg);
          box(x, 0, z + .23, x1, 2.25, z + .27, STEEL, reg);
          for (let y = .1; y < 2.2; y += .55) {
            box(x, y - .04, z, x1, y, z + .5, STEEL, reg);
            for (let i = x + .05; i < x1 - .5; i += .55) if (r() < .8)
              box(i, y, z + .03, i + .45, y + .25 + r() * .15, z + .47, r() < .12 ? dept.trim : [.72, .64, .5], reg);
          }
        }),
        () => { // waiting room, all chairs facing the same way
          grid(.5, .5, .12, 1, (x, z) => chair(x, z, r() < .06 ? [.8, .62, .2] : dept.trim));
        },
        () => { // indoor garden
          block(x0, z0, x1, z1, reg);
          box(x0, 0, z0, x1, .45, z1, IVORY, reg);
          box(x0 + .1, .45, z0 + .1, x1 - .1, .48, z1 - .1, [.2, .14, .1], reg);
          for (let i = 0; i < (x1 - x0) * (z1 - z0) * .5; i++) {
            const x = x0 + .6 + r() * (x1 - x0 - 1.2), z = z0 + .6 + r() * (z1 - z0 - 1.2), h = .7 + r() * 1.3, g = .25 + r() * .2;
            box(x - .03, .48, z - .03, x + .03, h, z + .03, WOOD, reg);
            box(x - .3, h, z - .12, x + .3, h + .3, z + .12, [g * .6, g, g * .55], reg);
            box(x - .12, h - .15, z - .3, x + .12, h + .18, z + .3, [g * .5, g * .9, g * .6], reg);
          }
        },
        () => { // one chair, one screen
          lights.push({ x: mx, y: 1.5, z: mz - .6, reg, i: 2.5 });
          chair(mx - .25, mz + .3, [.8, .62, .2]);
          block(mx - .9, mz - 1, mx + .9, mz - .9, reg);
          box(mx - .9, 0, mz - 1, mx + .9, 2, mz - .9, DARK, reg);
          face(2, mx - .8, .5, mz - .9, mx + .8, 1.9, mz - .895, [.75, .85, .95], 1, reg);
        },
        () => { // floor lamps
          const spots = [];
          grid(.36, .36, 1.9, 1.9, (x, z) => { spots.push([x, z]); lights.push({ x: x + .18, y: 1.6, z: z + .18, reg, i: 1 }); });
          for (const [x, z] of spots) {
            block(x, z, x + .36, z + .36, reg);
            box(x + .05, 0, z + .05, x + .31, .04, z + .31, DARK, reg);
            box(x + .16, .04, z + .16, x + .2, 1.4, z + .2, DARK, reg);
            box(x, 1.4, z, x + .36, 1.75, z + .36, [1, .83, .58], reg, 1);
          }
        },
        () => { // still pool
          block(x0, z0, x1, z1, reg);
          box(x0, 0, z0, x1, .5, z0 + .25, IVORY, reg); box(x0, 0, z1 - .25, x1, .5, z1, IVORY, reg);
          box(x0, 0, z0 + .25, x0 + .25, .5, z1 - .25, IVORY, reg); box(x1 - .25, 0, z0 + .25, x1, .5, z1 - .25, IVORY, reg);
          face(4, x0 + .25, .4, z0 + .25, x1 - .25, .4, z1 - .25, [.16, .36, .42], 4, reg);
        },
        () => grid(.45, .6, .5, .8, (x, z) => { // paper stacks
          if (r() < .2) return;
          const h = .3 + r() * r() * 2, k = r() * .08;
          block(x, z, x + .45, z + .6, reg);
          for (let y = 0; y < h; y += .3) box(x + r() * k, y, z + r() * k, x + .45 - r() * k, Math.min(y + .3, h), z + .6 - r() * k, [.88 - k, .86 - k, .8 - k], reg);
        }),
      ][room.kind]();

      if (room.phone < 0) return;
      const px = room.phone % 2 ? x1 + .4 : x0 - .9, pz = room.phone > 1 ? z1 + .4 : z0 - .9; // .5 m stand, .1 m off the corner
      const key = `${cx},${cz},${reg}`, done = isAnswered(key);
      block(px, pz, px + .5, pz + .5, reg);
      box(px, 0, pz, px + .5, .9, pz + .5, WOOD, reg);
      box(px + .12, .9, pz + .1, px + .38, 1, pz + .4, [.72, .1, .08], reg);
      box(px + .06, 1.03, pz + .2, px + .44, 1.09, pz + .28, [.72, .1, .08], reg);
      box(px + .22, 1.09, pz + .22, px + .28, 1.13, pz + .26, done ? DARK : [1, .5, .2], reg, done ? 0 : 5);
      phones.push({ key, x: px + .25, y: 1, z: pz + .25 });
    }
    rooms.forEach((room, i) => furnish(room, i + 2)); // before the floors, which take furniture shadows

    for (let z = 0; z < N; z++) for (let x = 0; x < N; x++) {
      const reg = at(x, z); if (!reg) continue;
      const X = x * S, Z = z * S, hall = reg === 1;
      face(4, X, 0, Z, X + S, 0, Z + S, hall ? [.80, .77, .70] : dept.carpet, hall ? 2 : 3, reg, .5);
      face(5, X, H, Z, X + S, H, Z + S, IVORY, 0, reg);
      if (lights.some(l => l.y === H && l.x === X + 1 && l.z === Z + 1)) face(5, X + .45, H - .01, Z + .45, X + 1.55, H - .01, Z + 1.55, [1, .98, .92], 1, reg);

      DIRS.forEach(([dx, dz], d) => {
        const other = at(x + dx, z + dz); if (other === reg) return;
        const D = [0, 1, 2, 3][d], PX = X + (d === 1) * S, PZ = Z + (d === 3) * S;
        // strip of this wall: a..b along it, y0..y1 up, sticking out by t
        const strip = (a, b, y0, y1, t, col, mat = 0) => {
          const c = d < 2 ? [PX - (d === 1) * t, y0, Z + a, PX + (d === 0) * t, y1, Z + b] : [X + a, y0, PZ - (d === 3) * t, X + b, y1, PZ + (d === 2) * t];
          if (t) box(...c, col, reg, mat); else face(D, ...c, col, mat, reg);
        };
        const panel = (a, b) => {
          strip(a, b, 0, .95, 0, hall ? dept.trim : IVORY); strip(a, b, .95, H, 0, IVORY);
          if (hall) strip(a, b, .93, .98, .03, WOOD);
          strip(a, b, 0, .09, .015, hall ? WOOD : dept.trim);
          const w = .05; // half wall thickness, for walking only
          solids.push(d < 2 ? { x0: PX - w, x1: PX + w, z0: Z + a, z1: Z + b } : { x0: X + a, x1: X + b, z0: PZ - w, z1: PZ + w });
        };
        if (doors.has(edgeKey(x, z, d))) {
          panel(0, .45); panel(1.55, 2);
          strip(.45, 1.55, 2.2, H, 0, IVORY);
          strip(.37, .45, 0, 2.28, .06, WOOD); strip(1.55, 1.63, 0, 2.28, .06, WOOD); strip(.37, 1.63, 2.2, 2.28, .06, WOOD);
          return;
        }
        panel(0, 2);
        const q = r();
        if (hall && !other && q < .13) { // a door that does not open
          strip(.5, 1.5, 0, 2.2, .04, WOOD); strip(.57, 1.43, .02, 2.13, .06, dept.trim); strip(1.3, 1.37, 1, 1.05, .11, [.75, .6, .3]);
        } else if (q > .9) { // a framed print
          const c = () => { const k = r(); return k < .3 ? dept.trim : k < .6 ? [.8, .62, .3] : k < .8 ? DARK : [.75, .7, .62]; }, m = 1.35 + r() * .5;
          strip(.5, 1.5, 1.2, 2, .03, WOOD); strip(.56, 1.44, 1.26, m, .035, c()); strip(.56, 1.44, m, 1.94, .035, c());
        }
      });
    }
    return { plan, dept: dept.name, verts: new Float32Array(verts), index: new Uint32Array(index), solids, phones };
  }

  const api = { N, S, SIZE, hash, seedFrom, rng, opening, layout, build };
  if (typeof module !== 'undefined') module.exports = api; else root.Gen = api;
})(this);
