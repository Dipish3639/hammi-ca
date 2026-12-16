// World generator. Pure: the same (seed, cx, cz) always gives the same chunk, in any visiting order.
// A chunk is N x N cells of S metres. Cell value: 0 solid, 1 corridor, 2+ room index.
// Kept in one function so index.html can hand its source to a worker, even when opened from disk.
function world(root) {
  const N = 16, S = 2, H = 2.8, SIZE = N * S;
  const DIRS = [[-1, 0], [1, 0], [0, -1], [0, 1]]; // west, east, north, south
  const clamp = (v, a, b) => v < a ? a : v > b ? b : v;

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

  // Materials, matched by number in render.js
  const PAINT = 0, GLOW = 1, TERRAZZO = 2, CARPET = 3, WATER = 4, BLINK = 5, WOOD = 6, METAL = 7, CEILING = 8, PLASTIC = 9,
    FABRIC = 10, LEAF = 11, PAPER = 12, SCREEN = 13, PRINT = 14, SLATS = 15;
  const hex = h => [h >> 16, h >> 8 & 255, h & 255];
  const WHITE = hex(0xeeece6), CREAM = hex(0xd9d0b8), OAK = hex(0xa8713f), DARK = hex(0x26282b), STEEL = hex(0xa9adb0), RED = hex(0xb3261e), SHADOW = hex(0x55534f);

  const DEPTS = [
    { name: 'Interior Weather', trim: hex(0x4f7f9c), carpet: hex(0x2f5870) },
    { name: 'Lost Minutes', trim: hex(0xc79a4b), carpet: hex(0x8a6630) },
    { name: 'Provisional Affairs', trim: hex(0xa8423a), carpet: hex(0x6d3230) },
    { name: 'Quiet Records', trim: hex(0x6f6598), carpet: hex(0x494268) },
    { name: 'Second Opinions', trim: hex(0xc8714d), carpet: hex(0x954b33) },
  ];
  // Departments cover 3 x 3 chunks.
  const deptAt = (seed, cx, cz) => DEPTS[hash(seed, 7, Math.floor(cx / 3), Math.floor(cz / 3)) % DEPTS.length];

  // The opening on a chunk's west (axis 0) or north (axis 1) edge depends only on that edge, so both neighbours agree.
  const opening = (seed, axis, cx, cz) => 2 + hash(seed, 11 + axis, cx, cz) % (N - 4);
  // One key per boundary between two cells, the same from either side.
  const edgeKey = (x, z, d) => d < 2 ? (z * 32 + x + d) : 1024 + (z + d - 2) * 32 + x;
  const KINDS = 10, LIFT = 10; // ten kinds of room, and the elevator, which is a room one cell big
  const PHONES = 11, MEADOW = 12, UPSIDE = 13, PARTY = 14, RARE = [PHONES, MEADOW, UPSIDE, PARTY];
  const SKY = 15, ENDLESS = 16, SHAFT = 17, SHRINK = 18, WATCH = 19, IMPOSSIBLE = [SKY, ENDLESS, SHAFT, SHRINK, WATCH]; // rooms that do not make sense; each has a single door
  const HOLES = { [SKY]: 23, [ENDLESS]: 24, [SHAFT]: 25 }; // their surfaces are windows on a space worked out in render.js, under these material numbers, and are kept apart as region 12
  const RULES = ['float', 'dark', 'shift', 'small']; // about half the floors break one; floor 1, where everybody starts, does not
  const ruleOf = text => text === '1' ? '' : RULES[hash(seedFrom(text), 50) % 8] || '';
  function floorAfter(text) { // where the way out leads: the same for everyone, and never anywhere ordinary
    for (let i = 0; ; i++) { const to = String(1 + hash(seedFrom(text), 41, i) % 999999), rule = ruleOf(to); if (rule && rule !== ruleOf(text)) return to; }
  }
  // Its buttons, left to right and top to bottom, and where their faces and the floor display sit in the picture sheet (pixels of 2048)
  const PANEL = { keys: ['7', '8', '9', '4', '5', '6', '1', '2', '3', 'ANY', '0', '⌫', 'GO'], cell: 110, go: 200, y: 1885, show: [1536, 1878, 512, 168], out: [0, 1997, 256, 50] };

  function plain(seed, cx, cz, turn) { // turn: which rearrangement of the halls; the openings never move, so everything still joins up
    const r = rng(hash(seed, turn ? 1000 + turn : 1, cx, cz)), int = (a, b) => a + Math.floor(r() * (b - a + 1));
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
    // An elevator opens wherever the view down the corridor is longest: always in the first chunk, now and then elsewhere.
    if ((cx === 0 && cz === 0) || hash(seed, 12, cx, cz) % 6 === 0) {
      let best = null, far = 0;
      for (let z = 1; z < N - 1; z++) for (let x = 1; x < N - 1; x++) if (!at(x, z)) DIRS.forEach(([dx, dz], d) => {
        let k = 0; while (x + dx * (k + 1) >= 0 && x + dx * (k + 1) < N && z + dz * (k + 1) >= 0 && z + dz * (k + 1) < N && at(x + dx * (k + 1), z + dz * (k + 1)) === 1) k++;
        if (k > far) { far = k; best = [x, z, d]; }
      });
      const [x, z, d] = best; // there is always one: the corridors never fill a chunk
      cells[z * N + x] = 2; doors.add(edgeKey(x, z, d)); rooms.push({ x, z, w: 1, h: 1, kind: LIFT, phone: -1, slats: true, cool: false });
    }
    for (let t = 0; t < 120 && rooms.length < 8; t++) {
      const big = t < 50 ? 2 : 0, rw = int(3 + big, 5 + big), rh = int(3 + big, 5 + big);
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
      rooms.push({ x, z, w: rw, h: rh, kind: int(0, KINDS - 1), phone: r() < .3 ? int(0, 3) : -1, slats: r() < .45, cool: r() < .5 });
    }
    return { cells, rooms, doors, hub: [hx, hz], openings: { w, e, n, s } };
  }
  const biggest = rooms => rooms.reduce((a, b) => b.kind !== LIFT && (!a || b.w * b.h > a.w * a.h) ? b : a, null);
  function doorsOf(q, doors) { // [x, z, side] of each
    const out = []; for (let z = q.z; z < q.z + q.h; z++) for (let x = q.x; x < q.x + q.w; x++) for (let d = 0; d < 4; d++) if (doors.has(edgeKey(x, z, d)) && (d === 0 ? x === q.x : d === 1 ? x === q.x + q.w - 1 : d === 2 ? z === q.z : z === q.z + q.h - 1)) out.push([x, z, d]); return out;
  }
  // a place to stand something .5 m wide, .1 m off both walls of a room's corner
  const cornerOf = (q, i) => [i % 2 ? (q.x + q.w) * S - .35 : q.x * S + .35, i > 1 ? (q.z + q.h) * S - .35 : q.z * S + .35];
  let asked = null;
  function quest(seed) { // three key cards, each in a rare room, and the way out, all in different chunks around the first
    if (asked?.seed === seed) return asked;
    const r = rng(hash(seed, 40)), mix = list => { for (let i = list.length - 1; i; i--) { const j = Math.floor(r() * (i + 1)); [list[i], list[j]] = [list[j], list[i]]; } return list; };
    const around = []; for (let z = -2; z <= 2; z++) for (let x = -2; x <= 2; x++) if (x || z) around.push([x, z]);
    const kinds = mix([...mix([...IMPOSSIBLE]).slice(0, 2), mix([...RARE])[0]]), cards = []; let exit = null;
    for (const [cx, cz] of mix(around)) {
      const { cells, rooms, doors } = plain(seed, cx, cz, 0), room = biggest(rooms);
      if (!exit && Math.max(Math.abs(cx), Math.abs(cz)) === 2) {
        const walls = []; for (let z = 1; z < N - 1; z++) for (let x = 1; x < N - 1; x++) if (cells[z * N + x] === 1) DIRS.forEach(([dx, dz], d) => { if (!cells[(z + dz) * N + x + dx]) walls.push([x, z, d]); });
        if (walls.length) { const [x, z, d] = walls[Math.floor(r() * walls.length)]; exit = { cx, cz, at: [x, z, d], x: cx * SIZE + x * S + 1, z: cz * SIZE + z * S + 1, key: `${cx},${cz},9009` }; continue; }
      }
      if (cards.length < 3 && room) { const n = cards.length, side = doorsOf(room, doors)[0][2], far = Math.floor(r() * 2), corner = [far * 2 + 1, far * 2, 2 + far, far][side], [x, z] = cornerOf(room, corner); cards.push({ cx, cz, n, corner, kind: kinds[n], x: cx * SIZE + x, z: cz * SIZE + z, key: `${cx},${cz},${9000 + n}` }); }
      if (exit && cards.length === 3) break;
    }
    return asked = { seed, cards, exit };
  }
  function layout(seed, cx, cz, turn = 0) {
    const plan = plain(seed, cx, cz, turn), room = biggest(plan.rooms), { cards, exit } = quest(seed), here = p => p.cx === cx && p.cz === cz, card = cards.find(here);
    if (here(exit)) plan.exit = exit;
    if (room && (card || hash(seed, 13, cx, cz, turn) % 4 === 0)) {
      const odd = [...IMPOSSIBLE, ...RARE], mine = doorsOf(room, plan.doors); Object.assign(room, { kind: card ? card.kind : odd[hash(seed, 14, cx, cz, turn) % odd.length], phone: -1, slats: false, card, door: mine[0] });
      if (IMPOSSIBLE.includes(room.kind)) for (const [x, z, d] of mine.slice(1)) plan.doors.delete(edgeKey(x, z, d));
    }
    return plan;
  }

  // ---------- shapes ----------
  // shade(x,y,z, nx,ny,nz, reg) gives the light baked into each corner. Triangles are grouped by region,
  // so a room behind a closed door can be skipped when drawing.
  function mesher(shade) {
    const V = [], tris = []; let count = 0, over = null;
    function grid(nu, nv, at, col, mat, reg, light, twoSided) { // at(i, j) -> [x,y,z, nx,ny,nz], with u x v facing out
      const base = count, out = tris[reg] || (tris[reg] = []);
      for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
        let p = at(i, j); if (over !== null) p = [p[0], H - p[1], over - p[2], p[3], -p[4], -p[5]];
        const tone = typeof col === 'function' ? col(i, j) : col, l = typeof light === 'function' ? light(i, j) : light || shade(p[0], p[1], p[2], p[3], p[4], p[5], reg);
        V.push(p[0], p[1], p[2], p[3], p[4], p[5], reg, tone[0], tone[1], tone[2], mat, l[0], l[1], l[2]); count++;
      }
      for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
        const a = base + j * (nu + 1) + i, b = a + nu + 1;
        out.push(a, a + 1, b + 1, a, b + 1, b);
        if (twoSided) out.push(a, b + 1, a + 1, a, b, b + 1);
      }
    }
    // d: 0 +x, 1 -x, 2 +z, 3 -z, 4 +y, 5 -y  ->  origin, u axis, v axis (0 x, 1 y, 2 z), normal
    const basis = (d, x0, y0, z0, x1, y1, z1) => [
      [[x1, y0, z0], 1, 2, [1, 0, 0]], [[x0, y0, z0], 2, 1, [-1, 0, 0]], [[x0, y0, z1], 0, 1, [0, 0, 1]],
      [[x0, y0, z0], 1, 0, [0, 0, -1]], [[x0, y1, z0], 2, 0, [0, 1, 0]], [[x0, y0, z0], 0, 2, [0, -1, 0]]][d];
    function face(d, x0, y0, z0, x1, y1, z1, col, mat, reg, step = .5, light) {
      const [o, u, v, n] = basis(d, x0, y0, z0, x1, y1, z1), size = [x1 - x0, y1 - y0, z1 - z0];
      const nu = Math.max(1, Math.round(size[u] / step)), nv = Math.max(1, Math.round(size[v] / step));
      grid(nu, nv, (i, j) => { const p = [...o, ...n]; p[u] += size[u] * i / nu; p[v] += size[v] * j / nv; return p; }, col, mat, reg, light);
    }
    function box(x0, y0, z0, x1, y1, z1, col, mat, reg, light) {
      for (let d = 0; d < 6; d++) if (d !== 5 || y0 > 0) face(d, x0, y0, z0, x1, y1, z1, col, mat, reg, 1, light);
    }
    function rbox(x0, y0, z0, x1, y1, z1, b, col, mat, reg, light) { // box with rounded edges of radius b
      const lo = [x0 + b, y0 + b, z0 + b], hi = [x1 - b, y1 - b, z1 - b], size = [x1 - x0, y1 - y0, z1 - z0];
      for (let d = 0; d < 6; d++) {
        if (d === 5 && y0 === 0) continue;
        const [o, u, v] = basis(d, x0, y0, z0, x1, y1, z1), k = (s, i) => [0, b, s - b, s][i];
        grid(3, 3, (i, j) => {
          const p = [...o]; p[u] += k(size[u], i); p[v] += k(size[v], j);
          const q = p.map((c, a) => clamp(c, lo[a], hi[a])), n = p.map((c, a) => c - q[a]), l = Math.hypot(...n);
          return [...q.map((c, a) => c + n[a] / l * b), ...n.map(c => c / l)];
        }, col, mat, reg, light);
      }
    }
    function lathe(x, y, z, prof, col, mat, reg, seg = 16, light) { // prof: [radius, height] from bottom to top, outside on the right
      const ns = prof.slice(1).map(([r, h], k) => { const a = h - prof[k][1], b = prof[k][0] - r, l = Math.hypot(a, b) || 1; return [a / l, b / l]; });
      ns.forEach((n, k) => {
        const join = m => { if (!m || m[0] * n[0] + m[1] * n[1] < .6) return n; const l = Math.hypot(m[0] + n[0], m[1] + n[1]); return [(m[0] + n[0]) / l, (m[1] + n[1]) / l]; };
        const ends = [join(ns[k - 1]), join(ns[k + 1])];
        grid(1, seg, (i, j) => {
          const a = j / seg * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), [r, h] = prof[k + i];
          return [x + c * r, y + h, z + s * r, c * ends[i][0], ends[i][1], s * ends[i][0]];
        }, col, mat, reg, light);
      });
    }
    // flat picture facing n (a unit vector on x or z); light carries the picture coordinates and a brightness
    function decal(x, y, z, n, w, h, col, mat, reg, [u0, v0, u1, v1], bright) {
      grid(1, 1, (i, j) => [x + n[1] * w * (i - .5), y + h * (j - .5), z - n[0] * w * (i - .5), n[0], 0, n[1]], col, mat, reg,
        (i, j) => [i ? u1 : u0, j ? v0 : v1, bright]);
    }
    function leaf(x, y, z, a, len, wide, lift, droop, col, reg, light) {
      const c = Math.cos(a), s = Math.sin(a);
      grid(8, 2, (i, j) => {
        const t = i / 8, w = wide * Math.sin(Math.PI * Math.pow(t * .94 + .03, .8)) * (j - 1), slope = lift - 2 * droop * t, l = Math.hypot(1, slope);
        return [x + c * len * t - s * w, Math.max(.01, y + len * (lift * t - droop * t * t) + Math.abs(j - 1) * wide * .25), z + s * len * t + c * w, -c * slope / l, 1 / l, -s * slope / l];
      }, col, LEAF, reg, light, true);
    }
    function pack() { // 28 bytes a corner: position, normal + region, colour + material, light
      const buf = new ArrayBuffer(count * 28), f = new Float32Array(buf), i8 = new Int8Array(buf), u8 = new Uint8Array(buf), u16 = new Uint16Array(buf);
      for (let i = 0; i < count; i++) {
        const v = i * 14, b = i * 28;
        for (let k = 0; k < 3; k++) {
          f[i * 7 + k] = V[v + k]; i8[b + 12 + k] = Math.round(V[v + 3 + k] * 127); u8[b + 16 + k] = V[v + 7 + k];
          u16[i * 14 + 10 + k] = clamp(V[v + 11 + k] / 4, 0, 1) * 65535;
        }
        i8[b + 15] = V[v + 6]; u8[b + 19] = V[v + 10];
      }
      const ranges = []; let at = 0;
      const index = new Uint32Array(tris.reduce((n, t) => n + t.length, 0));
      tris.forEach((t, reg) => { index.set(t, at); ranges[reg] = [at, t.length]; at += t.length; });
      return { buf, index, ranges };
    }
    return { grid, face, box, rbox, lathe, decal, leaf, pack, flip(z) { over = z; } }; // flip: hang what follows from the ceiling, turned about the line z / 2
  }

  // ---------- things that move, modelled once around their own origin ----------
  const PROPS = ['mug', 'stapler', 'cactus', 'paperweight', 'ball of paper', 'rubber stamp', 'alarm clock'];
  function models() {
    const one = [1, 1, 1], make = fn => { const m = mesher(() => one); fn(m); return m.pack(); };
    const out = {
      phone: make(m => {
        m.rbox(-.13, 0, -.11, .13, .07, .11, .025, RED, PLASTIC, 0); m.rbox(-.1, .05, -.08, .1, .1, .04, .02, RED, PLASTIC, 0);
        m.lathe(0, .07, .055, [[.055, 0], [.055, .03], [.045, .036], [0, .036]], CREAM, PLASTIC, 0, 20);
        m.lathe(0, .1, .055, [[.018, 0], [.018, .012], [0, .012]], DARK, PLASTIC, 0, 12);
      }),
      handset: make(m => {
        m.rbox(-.12, .02, -.018, .12, .048, .018, .012, RED, PLASTIC, 0);
        for (const x of [-.1, .1]) m.lathe(x, -.015, 0, [[.024, 0], [.032, .012], [.026, .045], [0, .05]], RED, PLASTIC, 0, 14);
      }),
      lamp: make(m => m.lathe(0, 0, 0, [[.014, 0], [.014, .008], [.008, .016], [0, .018]], hex(0xff9a3c), BLINK, 0, 10, [3, 3, 3])),
    };
    ['c8352b', '2c6fb5', 'e0ab2a'].forEach((col, i) => { out['card' + i] = make(m => { // upright, facing +z
      m.rbox(-.08, -.05, -.004, .08, .05, .004, .003, hex(parseInt(col, 16)), PLASTIC, 0);
      for (const s of [-1, 1]) { m.box(-.08, .02, s < 0 ? -.005 : .004, .08, .036, s < 0 ? -.004 : .005, DARK, PLASTIC, 0); m.box(-.06, -.032, s < 0 ? -.005 : .004, -.022, .006, s < 0 ? -.004 : .005, CREAM, PAPER, 0); }
    }); });
    out.watcher = make(m => { // a chair, facing -z
      m.lathe(0, 0, 0, [[.23, 0], [.23, .015], [.05, .04], [.022, .06], [.022, .4]], STEEL, METAL, 0, 14);
      m.rbox(-.24, .4, -.24, .24, .49, .24, .04, hex(0x6d2a2a), FABRIC, 0); m.rbox(-.22, .6, .2, .22, 1.02, .27, .033, hex(0x6d2a2a), FABRIC, 0); m.box(-.02, .42, .235, .02, .65, .25, STEEL, METAL, 0);
    });
    out.sign = make(m => { // the way out, hung square to its wall so it can be seen from along the hall
      const [u, v, w, h] = PANEL.out.map(c => c / 2048); m.box(-.03, 2.4, .12, .03, 2.64, 1.24, DARK, PLASTIC, 0);
      for (const s of [-1, 1]) m.decal(s * .032, 2.52, .68, [s, 0], 1.08, .21, WHITE, PRINT, 0, [u + .001, v + .001, u + w - .001, v + h - .001], 1.9);
      for (const z of [.3, 1.06]) m.box(-.008, 2.64, z - .008, .008, H, z + .008, STEEL, METAL, 0);
    });
    out.leaf = make(m => { // half of the elevator doors
      m.box(-.275, .01, -.018, .275, 2.19, .018, STEEL, METAL, 0);
      for (const x of [-.14, .14]) m.box(x - .004, .01, -.02, x + .004, 2.19, .02, SHADOW, PAINT, 0);
    });
    for (const d of DEPTS) out['door' + d.name] = make(m => { // hinge at the origin, closed along +x
      m.box(.005, .01, -.022, 1.095, 2.19, .022, d.trim, PLASTIC, 0);
      for (const s of [-1, 1]) {
        const z0 = s < 0 ? -.03 : .022, z1 = s < 0 ? -.022 : .03;
        m.box(.1, .06, z0, 1, .24, z1, STEEL, METAL, 0); m.box(.95, .93, z0, 1.02, 1.13, z1, STEEL, METAL, 0);
        m.rbox(.87, 1.02, s < 0 ? -.075 : .055, 1.01, 1.045, s < 0 ? -.055 : .075, .008, STEEL, METAL, 0);
        m.box(.975, 1.022, s < 0 ? -.06 : .022, .995, 1.042, s < 0 ? -.022 : .06, STEEL, METAL, 0);
      }
    });
    [m => { // mug
      m.lathe(0, 0, 0, [[0, 0], [.036, 0], [.041, .012], [.041, .095], [.036, .095], [.034, .075], [0, .074]], hex(0xe6e2d6), PLASTIC, 0, 20);
      m.rbox(.038, .022, -.007, .07, .034, .007, .005, hex(0xe6e2d6), PLASTIC, 0); m.rbox(.038, .068, -.007, .07, .08, .007, .005, hex(0xe6e2d6), PLASTIC, 0);
      m.rbox(.06, .022, -.007, .072, .08, .007, .005, hex(0xe6e2d6), PLASTIC, 0);
      m.lathe(0, .0745, 0, [[.034, 0], [0, .001]], hex(0x3a2115), PLASTIC, 0, 16);
    }, m => { // stapler
      m.rbox(-.085, 0, -.02, .085, .014, .02, .006, DARK, PLASTIC, 0); m.rbox(-.08, .03, -.017, .085, .058, .017, .012, RED, PLASTIC, 0);
      m.rbox(-.08, .01, -.014, -.04, .04, .014, .006, STEEL, METAL, 0);
    }, m => { // cactus
      m.lathe(0, 0, 0, [[0, 0], [.035, 0], [.048, .07], [.05, .075], [.04, .075], [0, .07]], hex(0xb9603c), PAINT, 0, 18);
      m.lathe(0, .065, 0, [[.022, 0], [.034, .03], [.034, .07], [.022, .1], [0, .112]], hex(0x4f7a4a), FABRIC, 0, 12);
      m.lathe(0, .175, 0, [[.01, 0], [.014, .008], [0, .018]], hex(0xe8799a), PAINT, 0, 8);
    }, m => { // paperweight: a little building under glass
      m.lathe(0, 0, 0, [[0, 0], [.048, 0], [.05, .018], [.04, .024], [0, .024]], OAK, WOOD, 0, 20);
      m.lathe(0, .02, 0, [[.03, 0], [.043, .015], [.048, .036], [.043, .058], [.026, .076], [0, .083]], hex(0x9fc4d2), PLASTIC, 0, 20);
    }, m => { // crumpled paper
      const r = rng(5), bump = Array.from({ length: 99 }, () => .032 + r() * .014);
      m.grid(8, 10, (i, j) => {
        const t = i / 8 * Math.PI, a = (j % 10) / 10 * Math.PI * 2, k = bump[i % 8 ? i * 10 + j % 10 : i], n = [Math.sin(t) * Math.cos(a), -Math.cos(t), Math.sin(t) * Math.sin(a)];
        return [n[0] * k, n[1] * k + .04, n[2] * k, ...n];
      }, hex(0xe9e6dc), PAPER, 0);
    }, m => { // rubber stamp
      m.rbox(-.035, 0, -.02, .035, .022, .02, .004, DARK, PLASTIC, 0);
      m.lathe(0, .022, 0, [[.016, 0], [.01, .02], [.012, .045], [.021, .062], [.018, .08], [0, .088]], OAK, WOOD, 0, 16);
    }, m => { // alarm clock
      m.rbox(-.055, .008, -.028, .055, .1, .028, .022, hex(0xd8a53c), PLASTIC, 0); m.rbox(-.043, .018, .024, .043, .09, .03, .003, hex(0xf2eee0), PAINT, 0);
      m.box(-.002, .054, .03, .002, .083, .032, DARK, PAINT, 0); m.box(-.002, .052, .03, .022, .056, .032, RED, PAINT, 0);
      for (const x of [-.035, .035]) m.lathe(x, 0, 0, [[.006, 0], [.006, .012]], STEEL, METAL, 0, 8);
    }].forEach((fn, i) => { out['prop' + i] = make(fn); });
    return out;
  }

  // ---------- one chunk ----------
  function build(seed, cx, cz, turn = 0) {
    const plan = layout(seed, cx, cz, turn), { cells, rooms, doors, openings: o } = plan;
    const r = rng(hash(seed, 2, cx, cz)), dept = deptAt(seed, cx, cz);
    const solids = [], items = [], props = [], lights = [], segs = [], shadows = [];
    const at = (x, z) => x < 0 ? +(z === o.w) : x >= N ? +(z === o.e) : z < 0 ? +(x === o.n) : z >= N ? +(x === o.s) : cells[z * N + x];
    const liftDoor = rooms[0]?.kind === LIFT ? [...doors][0] : -1;
    const startsOpen = edge => edge !== liftDoor && hash(seed, 6, cx, cz, edge) % 100 < 40;
    const bins = [];

    // Which cells have a light slot. Corridors go by world position, so neighbouring chunks agree at the seam.
    const DIM = [4, 5, 9, LIFT, MEADOW, UPSIDE, SKY, ENDLESS, SHAFT]; // rooms lit by their own furniture
    const slot = (x, z) => {
      const reg = at(x, z); if (!reg) return false;
      if (reg === 1) return hash(seed, 5, cx * N + x, cz * N + z) % 24 !== 0;
      const q = rooms[reg - 2]; return !DIM.includes(q.kind) && Math.abs(2 * (z - q.z) - (q.h - 1)) % 4 === (q.h % 2 ? 0 : 3);
    };
    const lamp = (x, y, z, c, reg) => lights.push({ x, y, z, c, reg });
    const addSlot = (x, z) => {
      const reg = at(x, z), k = reg === 1 ? 1.5 : 2.5;
      if (!slot(x, z)) return;
      const c = (reg === 1 || rooms[reg - 2].cool ? [.95, 1, 1.03] : [1.05, 1, .88]).map(v => v * k / 2);
      for (const e of [-.5, .5]) lamp(x * S + 1 + (reg === 1 ? 0 : e), H, z * S + 1, c, reg); // two along a room's light slot, for an even wall
    };
    for (let z = 0; z < N; z++) for (let x = 0; x < N; x++) {
      const reg = at(x, z); if (!reg) continue;
      addSlot(x, z);
      DIRS.forEach(([dx, dz], d) => {
        if (at(x + dx, z + dz) === reg) return;
        const X = (x + (d === 1)) * S, Z = (z + (d === 3)) * S;
        (segs[reg] || (segs[reg] = [])).push(d < 2 ? { x0: X, x1: X, z0: Z, z1: Z + S } : { x0: X, x1: X + S, z0: Z, z1: Z });
      });
    }
    // corridors next door always run straight for at least three cells past the opening
    for (let k = 1; k <= 3; k++) { addSlot(-k, o.w); addSlot(N - 1 + k, o.e); addSlot(o.n, -k); addSlot(o.s, N - 1 + k); }

    const rectDist = (b, x, z) => Math.hypot(Math.max(b.x0 - x, 0, x - b.x1), Math.max(b.z0 - z, 0, z - b.z1));
    // How much of a lamp reaches a point: walks the cells between them, stopping at walls and squeezing through open doors.
    function reach(px, py, pz, l) {
      let x = Math.floor(px / S), z = Math.floor(pz / S), k = 1;
      const X = Math.floor(l.x / S), Z = Math.floor(l.z / S), dx = l.x - px, dz = l.z - pz, sx = Math.sign(X - x), sz = Math.sign(Z - z);
      while (x !== X || z !== Z) {
        const tx = x !== X ? ((x + (sx > 0)) * S - px) / dx : 9, tz = z !== Z ? ((z + (sz > 0)) * S - pz) / dz : 9, byX = tx < tz, t = byX ? tx : tz;
        const nx = byX ? x + sx : x, nz = byX ? z : z + sz, a = at(x, z), b = at(nx, nz);
        if (a !== b) {
          const edge = edgeKey(x, z, byX ? (sx > 0 ? 1 : 0) : (sz > 0 ? 3 : 2));
          if (!a || !b || !doors.has(edge) || !startsOpen(edge) || py + (l.y - py) * t > 2.2) return 0;
          k *= clamp((.6 - Math.abs((byX ? pz + dz * t - z * S : px + dx * t - x * S) - 1)) / .15, 0, 1);
          if (!k) return 0;
        }
        x = nx; z = nz;
      }
      return k;
    }
    function blocked(px, py, pz, l, boxes) {
      const d = [l.x - px, l.y - py, l.z - pz], p = [px, py, pz];
      for (const b of boxes) {
        let a = .001, e = .999;
        for (let k = 0; k < 3 && a < e; k++) {
          const lo = k === 0 ? b.x0 : k === 1 ? 0 : b.z0, hi = k === 0 ? b.x1 : k === 1 ? b.y1 : b.z1, inv = 1 / (d[k] || 1e-9);
          const t0 = (lo - p[k]) * inv, t1 = (hi - p[k]) * inv;
          a = Math.max(a, Math.min(t0, t1)); e = Math.min(e, Math.max(t0, t1));
        }
        if (a < e) return true;
      }
      return false;
    }
    const near = new Map(); // lamps worth asking about, by cell
    function lampsNear(x, z) {
      const key = z * 64 + x; let list = near.get(key);
      if (!list) near.set(key, list = lights.filter(l => Math.hypot(l.x - x * S - 1, l.z - z * S - 1) < 9));
      return list;
    }
    const tint = dept.carpet.map(c => .88 + .12 * c / 110);
    let cast = false; // only floors and walls receive furniture shadows
    function shade(x, y, z, nx, ny, nz, reg) {
      const px = x + nx * .02, pz = z + nz * .02, py = clamp(y + ny * .02, 0, H - .01), kind = reg > 1 ? rooms[reg - 2].kind : -1;
      const base = kind === LIFT ? .3 : HOLES[kind] ? .8 : kind === MEADOW || kind === UPSIDE ? .5 : DIM.includes(kind) ? .07 : reg === 1 ? .36 : .3, bounce = ny < -.5 ? 1.5 : 1;
      const out = [base * bounce, base * bounce, base * bounce];
      if (reg > 1) for (let k = 0; k < 3; k++) out[k] *= tint[k]; // a little carpet colour in the shadows
      let cellX = Math.floor(px / S), cellZ = Math.floor(pz / S);
      const boxes = cast && shadows[reg];
      if (at(cellX, cellZ)) for (const l of lampsNear(cellX, cellZ)) {
        const dx = l.x - px, dy = l.y - py, dz = l.z - pz, d2 = dx * dx + dy * dy + dz * dz;
        if (d2 > 56) continue;
        const d = Math.sqrt(d2) + .01, c = (dx * nx + dy * ny + dz * nz) / d;
        if (c < -.3) continue;
        let k = (Math.max(c, 0) * .85 + .15 * (c + .3)) * (l.y === H ? Math.max(dy / d, .04) : .7) / (d2 * .8 + .9) * (1 - d2 / 56) * 2.1;
        if (k < .002 || !(k *= reach(px, py, pz, l))) continue;
        if (boxes && l.reg === reg && blocked(px, py, pz, l, boxes)) k *= .22;
        for (let i = 0; i < 3; i++) out[i] += l.c[i] * k;
      }
      let gap = 1, f = 1; // darker towards corners, the floor line and the ceiling line
      if (segs[reg]) for (const s of segs[reg]) {
        if (Math.abs(ny) < .5 && ((s.x0 + s.x1) / 2 - x) * nx + ((s.z0 + s.z1) / 2 - z) * nz < .1) continue;
        gap = Math.min(gap, rectDist(s, x, z));
      }
      f *= .66 + .34 * Math.sqrt(gap);
      if (Math.abs(ny) < .5) f *= .74 + .26 * Math.min(1, Math.sqrt(y / .6), Math.sqrt(Math.max(0, H - y) / .4) + .4);
      return out.map(c => c * f);
    }

    const M = mesher(shade), { face, box, rbox, lathe, decal, leaf } = M;
    let hung = false; // while furnishing the ceiling: nothing to bump into or pick up
    const block = (x0, z0, x1, z1, y1, reg) => { if (hung) return; const b = { x0, z0, x1, z1, y1 }; solids.push(b); (shadows[reg] || (shadows[reg] = [])).push(b); };
    const item = (t, x, y, z, extra) => hung || items.push({ t, key: `${cx},${cz},${items.length}`, x, y, z, ...extra });
    const prop = (x, y, z, kind = Math.floor(r() * PROPS.length)) => hung || props.push({ kind, x, y, z, yaw: r() * 6.28 });

    function furnish(room, reg) {
      const x0 = room.x * S + 1, z0 = room.z * S + 1, x1 = (room.x + room.w) * S - 1, z1 = (room.z + room.h) * S - 1;
      const mx = (x0 + x1) / 2, mz = (z0 + z1) / 2;
      // Furniture stays 1 m off the walls: that ring is what keeps every door and phone reachable.
      const spread = (w, d, gx, gz, fn) => {
        const nx = Math.floor((x1 - x0 + gx) / (w + gx)), nz = Math.floor((z1 - z0 + gz) / (d + gz));
        const ox = (x0 + x1 - nx * w - (nx - 1) * gx) / 2, oz = (z0 + z1 - nz * d - (nz - 1) * gz) / 2;
        for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) fn(ox + i * (w + gx), oz + j * (d + gz));
      };
      const chair = (x, z, col, k = 1) => { // faces north; x, z is the middle; k times the proper size
        block(x - .25 * k, z - .25 * k, x + .25 * k, z + .25 * k, .5 * k, reg);
        lathe(x, 0, z, [[.23, 0], [.23, .015], [.05, .04], [.022, .06], [.022, .4]].map(p => p.map(v => v * k)), STEEL, METAL, reg, 14);
        rbox(x - .24 * k, .4 * k, z - .24 * k, x + .24 * k, .49 * k, z + .24 * k, .04 * k, col, FABRIC, reg); rbox(x - .22 * k, .6 * k, z + .2 * k, x + .22 * k, .95 * k, z + .27 * k, .033 * k, col, FABRIC, reg);
        box(x - .02 * k, .42 * k, z + .235 * k, x + .02 * k, .65 * k, z + .25 * k, STEEL, METAL, reg);
        if (k === 1) item('chair', x, .5, z);
      };
      const plant = (x, y, z, size) => {
        const n = 7 + Math.floor(r() * 5), g = r(), col = [52 + g * 40, 96 + g * 34, 62 + g * 16], a0 = r() * 6;
        for (let i = 0; i < n; i++) leaf(x, y, z, a0 + i * 2.4, size * (.7 + r() * .5), size * .13, 1.5 - i / n * .9, .75 + r() * .3, col.map(c => c * (.85 + r() * .3)), reg);
      };
      const pot = (x, z) => {
        block(x - .2, z - .2, x + .2, z + .2, .45, reg);
        lathe(x, 0, z, [[.15, 0], [.2, .42], [.2, .45], [.17, .45], [.165, .4], [0, .4]], WHITE, PLASTIC, reg, 20);
        plant(x, .4, z, .75);
      };
      const stand = (x, z) => {
        block(x - .25, z - .25, x + .25, z + .25, .85, reg);
        lathe(x, 0, z, [[.2, 0], [.19, .02], [.03, .06], [.025, .78], [.1, .82], [.24, .825], [.24, .85], [0, .85]], OAK, WOOD, reg, 24);
      };
      const fill = [
        () => spread(1.5, 1.6, 1.3, 1, (x, z) => { // typing pool
          block(x, z, x + 1.5, z + .75, .75, reg);
          rbox(x, .71, z, x + 1.5, .75, z + .75, .012, OAK, WOOD, reg);
          rbox(x + .04, .12, z + .05, x + .44, .71, z + .7, .015, WHITE, PLASTIC, reg);
          for (const y of [.3, .5]) { box(x + .05, y, z + .7, x + .43, y + .008, z + .703, SHADOW, PAINT, reg); box(x + .18, y + .09, z + .7, x + .3, y + .105, z + .72, STEEL, METAL, reg); }
          for (const [a, b] of [[.08, .1], [.08, .65], [.4, .1], [.4, .65], [1.42, .1], [1.42, .65]]) lathe(x + a, 0, z + b, [[.012, 0], [.02, a > 1 ? .71 : .12]], STEEL, METAL, reg, 8);
          const tx = x + .86; // the terminal
          lathe(tx, .75, z + .3, [[.13, 0], [.13, .015], [.05, .03], [.05, .05]], CREAM, PLASTIC, reg, 16);
          rbox(tx - .2, .8, z + .16, tx + .2, 1.14, z + .5, .035, CREAM, PLASTIC, reg); rbox(tx - .14, .85, z + .04, tx + .14, 1.08, z + .2, .04, CREAM, PLASTIC, reg);
          rbox(tx - .172, .842, z + .48, tx + .172, 1.112, z + .507, .012, DARK, PLASTIC, reg);
          decal(tx, .977, z + .509, [0, 1], .3, .225, hex(0xffa94a), SCREEN, reg, [0, 0, 1, 1], r());
          rbox(tx - .2, .75, z + .55, tx + .2, .772, z + .7, .008, CREAM, PLASTIC, reg);
          for (let k = 0; k < 4; k++) box(tx - .18, .772, z + .565 + k * .031, tx + .18, .781, z + .588 + k * .031, k === 1 ? dept.trim : hex(0x6e6a60), PLASTIC, reg);
          item('terminal', tx, .97, z + .5);
          chair(tx, z + 1.2, dept.trim);
          if (r() < .5) { box(x + .1, .75, z + .35, x + .31, .754, z + .65, hex(0xf4f1e6), PAPER, reg); item('memo', x + .2, .76, z + .5); }
          if (r() < .6) prop(x + 1.28, .75, z + .2 + r() * .35);
          if (r() < .5) { const bx = x + 1.75, bz = z + .35; lathe(bx, 0, bz, [[.12, 0], [.15, .32], [.14, .32], [.11, .015], [0, .015]], DARK, METAL, reg, 16); if (!hung) bins.push({ x: bx, z: bz }); }
        }),
        () => spread(x1 - x0, .5, 0, 1.2, (x, z) => { // archive
          block(x, z, x1, z + .5, 2.2, reg);
          box(x, 0, z + .24, x1, 2.2, z + .26, STEEL, METAL, reg);
          for (let a = x; a <= x1 + .01; a += (x1 - x0) / Math.round((x1 - x0) / 1.1)) for (const b of [z, z + .47]) box(a - .015, 0, b, a + .015, 2.22, b + .03, STEEL, METAL, reg);
          for (let y = .1; y < 2.2; y += .55) {
            box(x, y - .03, z, x1, y, z + .5, STEEL, METAL, reg);
            for (let i = x + .05; i < x1 - .45; i += .46) if (r() < .82) {
              const h = .27 + r() * .08, col = r() < .15 ? dept.trim : hex(0xc3ab85);
              box(i, y, z + .02, i + .4, y + h, z + .48, col, PAPER, reg); box(i - .005, y + h - .07, z + .012, i + .405, y + h + .005, z + .488, col, PAPER, reg);
              for (const s of [-1, 1]) box(i + .12, y + .08, s < 0 ? z + .017 : z + .48, i + .28, y + .16, s < 0 ? z + .02 : z + .483, WHITE, PAPER, reg);
            }
          }
        }),
        () => { // waiting room, every chair facing the same way
          let odd = r() < .5;
          spread(.5, .5, .2, 1.1, (x, z) => { const o2 = odd && r() < .08; if (o2) odd = false; chair(x + .25, z + .25, o2 ? hex(0xd9a441) : dept.trim); });
        },
        () => { // indoor garden
          block(x0, z0, x1, z1, .5, reg);
          rbox(x0, 0, z0, x1, .45, z1, .05, WHITE, PAINT, reg); box(x0 + .12, .45, z0 + .12, x1 - .12, .456, z1 - .12, hex(0x3d2b1f), CARPET, reg);
          for (let i = 0; i < (x1 - x0) * (z1 - z0) * 1.1; i++) plant(x0 + .6 + r() * (x1 - x0 - 1.2), .45, z0 + .6 + r() * (z1 - z0 - 1.2), .4 + r() * r() * 1.1);
        },
        () => { // one chair, one screen
          lamp(mx, 1.4, mz - 1.2, [.75, .95, 1.15], reg);
          chair(mx, mz + .9, hex(0xd9a441));
          block(mx - 1, mz - 1.7, mx + 1, mz - 1.55, 2.1, reg);
          rbox(mx - 1, .35, mz - 1.7, mx + 1, 1.95, mz - 1.55, .04, DARK, PLASTIC, reg);
          for (const s of [-.7, .7]) box(mx + s - .03, 0, mz - 1.66, mx + s + .03, .4, mz - 1.6, STEEL, METAL, reg);
          face(2, mx - .92, .43, mz - 1.56, mx + .92, 1.87, mz - 1.545, hex(0xbfe0f2), GLOW, reg, 2, [1.6, 1.6, 1.6]);
        },
        () => { // floor lamps
          const spots = [];
          spread(.36, .36, 1.9, 1.9, (x, z) => { spots.push([x + .18, z + .18]); lamp(x + .18, 1.45, z + .18, [.95, .62, .32], reg); });
          for (const [x, z] of spots) {
            block(x - .18, z - .18, x + .18, z + .18, 1.5, reg);
            lathe(x, 0, z, [[.17, 0], [.17, .02], [.03, .05], [.014, .1], [.014, 1.36]], STEEL, METAL, reg, 16);
            lathe(x, 1.3, z, [[.2, 0], [.212, .015], [.205, .06], [.18, .12], [.14, .17], [.08, .21], [0, .228]], hex(0xffc888), GLOW, reg, 22, [2.4, 2.4, 2.4]);
          }
        },
        () => { // still pool
          block(x0, z0, x1, z1, .4, reg);
          for (const b of [[x0, z0, x1, z0 + .3], [x0, z1 - .3, x1, z1], [x0, z0 + .25, x0 + .3, z1 - .25], [x1 - .3, z0 + .25, x1, z1 - .25]]) rbox(b[0], 0, b[1], b[2], .38, b[3], .04, WHITE, PAINT, reg);
          face(4, x0 + .28, 0, z0 + .28, x1 - .28, .02, z1 - .28, hex(0x2f7f8c), WATER, reg, 1);
        },
        () => spread(.45, .6, .55, .8, (x, z) => { // paper stacks
          if (r() < .25) return;
          const h = .25 + r() * r() * 1.9; block(x, z, x + .45, z + .6, h, reg);
          for (let y = 0; y < h; y += .11) { const j = () => (r() - .5) * .035, a = j(), b = j(); box(x + .03 + a, y, z + .03 + b, x + .42 + a, Math.min(y + .107, h), z + .57 + b, hex(0xe8e3d3), PAPER, reg); }
          if (h < 1.3 && r() < .35) prop(x + .22, h, z + .3);
        }),
        () => spread(2, 2, .9, .9, (x, z) => { // canteen
          const tx = x + 1, tz = z + 1;
          block(tx - .42, tz - .42, tx + .42, tz + .42, .74, reg);
          lathe(tx, 0, tz, [[.3, 0], [.28, .02], [.06, .06], [.035, .2], [.035, .6], [.12, .7], [.52, .705], [.53, .72], [.52, .74], [0, .74]], WHITE, PLASTIC, reg, 28);
          for (const [a, b] of [[-.8, 0], [.8, 0], [0, -.8], [0, .8]]) {
            block(tx + a - .17, tz + b - .17, tx + a + .17, tz + b + .17, .46, reg);
            lathe(tx + a, 0, tz + b, [[.16, 0], [.15, .015], [.03, .05], [.03, .38], [.17, .4]], STEEL, METAL, reg, 14);
            lathe(tx + a, .4, tz + b, [[.17, 0], [.18, .025], [.17, .055], [0, .065]], dept.trim, FABRIC, reg, 18);
            item('chair', tx + a, .46, tz + b, { yaw: Math.atan2(a, b) });
          }
          if (r() < .7) prop(tx - .2, .74, tz + .15, r() < .6 ? 0 : undefined);
          if (r() < .3) { box(tx + .05, .74, tz - .1, tx + .26, .744, tz + .2, hex(0xf4f1e6), PAPER, reg); item('memo', tx + .15, .75, tz + .05); }
        }),
        () => spread(.5, .5, 1.8, 1.8, (x, z) => { // a gallery of ordinary things
          lamp(x + .25, 2.3, z + .25, [1.15, 1.05, .9], reg);
          block(x, z, x + .5, z + .5, 1.02, reg);
          rbox(x, 0, z, x + .5, 1.02, z + .5, .012, WHITE, PAINT, reg); prop(x + .25, 1.02, z + .25);
          box(x + .15, .8, z + .5, x + .35, .86, z + .504, STEEL, METAL, reg);
          lathe(x + .25, H - .18, z + .25, [[.07, 0], [.07, .18]], DARK, METAL, reg, 14); face(5, x + .2, H - .179, z + .2, x + .3, H - .17, z + .3, WHITE, GLOW, reg, 1, [3, 3, 3]);
        }),
        () => { // elevator
          lamp(mx, 2.35, mz, [1.25, 1.12, .92], reg);
          box(mx - .62, H - .06, mz - .62, mx + .62, H, mz + .62, STEEL, METAL, reg); face(5, mx - .56, H - .062, mz - .56, mx + .56, H - .06, mz + .56, hex(0xfff0d2), GLOW, reg, 2, [2, 2, 2]);
        },
        () => { let n = 0; spread(.5, .5, 1.3, 1.3, (x, z) => { if (n++ < 20) { stand(x + .25, z + .25); item('phone', x + .25, .85, z + .25, { yaw: r() * 6.28 }); } }); }, // every phone at once
        () => { // a meadow
          for (let z = room.z; z < room.z + room.h; z++) for (let x = room.x; x < room.x + room.w; x++) if ((x + z) % 2) lamp(x * S + 1, H - .25, z * S + 1, [1.15, 1.08, .85], reg);
          block(mx - .25, mz - .25, mx + .25, mz + .25, 2.2, reg);
          lathe(mx, 0, mz, [[.26, 0], [.15, .12], [.11, .6], [.1, 1.5], [.06, 2]], hex(0x6b4a30), WOOD, reg, 14);
          for (let i = 0; i < 5; i++) plant(mx + Math.cos(i * 1.26) * .2, 1.7 + (i % 2) * .15, mz + Math.sin(i * 1.26) * .2, .8);
          for (let i = 0; i < room.w * room.h * 2.5; i++) {
            const x = x0 - .7 + r() * (x1 - x0 + 1.4), z = z0 - .7 + r() * (z1 - z0 + 1.4);
            if (i % 3) plant(x, .01, z, .16 + r() * .14); else { lathe(x, 0, z, [[.005, 0], [.005, .2]], hex(0x5c8a3c), PAINT, reg, 6); lathe(x, .2, z, [[0, 0], [.035, .012], [.02, .03], [0, .032]], [hex(0xf4f0e4), hex(0xe8b93a), hex(0xd9607a)][Math.floor(r() * 3)], PAINT, reg, 8); }
          }
        },
        () => { // the typing pool again, on the ceiling
          for (let z = room.z; z < room.z + room.h; z++) for (let x = room.x; x < room.x + room.w; x++) if ((x + z) % 2) lamp(x * S + 1, .1, z * S + 1, [.95, 1, 1.03], reg);
          hung = true; M.flip(z0 + z1); fill[0](); hung = false; M.flip(null);
        },
        () => { // somebody's birthday
          const a = Math.min(1.7, (x1 - x0) / 2); block(mx - a, mz - .45, mx + a, mz + .45, .75, reg);
          rbox(mx - a, .7, mz - .45, mx + a, .75, mz + .45, .012, WHITE, PAINT, reg); for (const s of [-1, 1]) { box(mx - a, .42, mz + s * .445 - .005, mx + a, .72, mz + s * .445 + .005, WHITE, FABRIC, reg); box(mx + s * (a - .25) - .04, 0, mz - .3, mx + s * (a - .25) + .04, .7, mz + .3, STEEL, METAL, reg); }
          lathe(mx, .75, mz, [[.24, 0], [.24, .012], [.2, .014], [.2, .13], [.19, .14], [.13, .14], [.13, .24], [.12, .25], [0, .25]], hex(0xf3d9dc), PLASTIC, reg, 28);
          for (let i = 0; i < 7; i++) { const x = mx + Math.cos(i * .9) * .09, z = mz + Math.sin(i * .9) * .09; lathe(x, 1, z, [[.006, 0], [.006, .07]], RED, PLASTIC, reg, 6); lathe(x, 1.072, z, [[0, 0], [.008, .012], [0, .035]], hex(0xffb347), GLOW, reg, 6, [3, 3, 3]); }
          item('cake', mx, 1, mz);
          for (let x = mx - a + .4; x < mx + a - .2; x += .8) {
            chair(x, mz + .85, dept.trim);
            lathe(x, .75, mz + .28, [[.11, 0], [.12, .012], [.08, .008], [0, .008]], CREAM, PLASTIC, reg, 18);
            if (Math.abs(x - mx) > .35) lathe(x, .75, mz - .15, [[.07, 0], [.004, .2], [0, .2]], [RED, dept.trim, hex(0xe0ab2a)][Math.floor(r() * 3)], PAPER, reg, 16);
          }
          for (let i = 0; i < 14; i++) { // balloons
            const x = x0 - .5 + r() * (x1 - x0 + 1), z = z0 - .5 + r() * (z1 - z0 + 1), y = 2.36 + r() * .08;
            lathe(x, y, z, [[0, 0], [.02, .01], [.1, .12], [.145, .23], [.13, .31], [.07, .365], [0, .38]], [RED, hex(0x2c6fb5), hex(0xe0ab2a), hex(0x4f9a6a), WHITE][i % 5], PLASTIC, reg, 16); box(x - .002, y - .7 - r() * .4, z - .002, x + .002, y, z + .002, WHITE, PAINT, reg);
          }
        },
        () => {}, () => {}, () => {}, // sky, endless, shaft: nothing at all
        () => { // chairs that grow as you go in (and you shrink: see game.js)
          const d = room.door[2], deep = d < 2 ? x1 - x0 : z1 - z0, wide = d < 2 ? z1 - z0 : x1 - x0;
          for (let s = .5, n = 0; s < deep - .6; n++) { const k = 1.01 + 1.55 * s / deep, a = (n % 2 ? 1 : -1) * wide / 4, p = d % 2 ? -s : s; d < 2 ? chair((d ? x1 : x0) + p, mz + a, dept.trim, k) : chair(mx + a, (d === 3 ? z1 : z0) + p, dept.trim, k); s += .6 * k + .4; }
        },
        () => { let n = 0; spread(.5, .5, 1.2, 1.2, (x, z) => { if (n++ < 16) { block(x, z, x + .5, z + .5, .9, reg); item('watcher', x + .25, .5, z + .25); } }); },
      ];
      fill[room.kind]();
      if (room.kind === LIFT) return;

      const corner = i => cornerOf(room, i);
      if (room.card) { const { n, key, corner: i } = room.card, [x, z] = corner(i); stand(x, z); lamp(x, 2.3, z, [1.2, 1.1, .9], reg); item('card', x, 1, z, { n, key }); }
      if (room.kind >= PHONES) return;
      if (room.phone >= 0) {
        const [x, z] = corner(room.phone);
        stand(x, z);
        item('phone', x, .85, z, { yaw: room.phone > 1 ? Math.PI : 0 });
      }
      if (r() < .4) {
        const i = room.phone < 0 ? Math.floor(r() * 4) : (room.phone + 2) % 4, [x, z] = corner(i);
        if (r() < .5) pot(x, z);
        else {
          block(x - .17, z - .17, x + .17, z + .17, 1.3, reg);
          rbox(x - .17, 0, z - .17, x + .17, .92, z + .17, .03, WHITE, PLASTIC, reg);
          rbox(x - .1, .6, i > 1 ? z - .19 : z + .15, x + .1, .82, i > 1 ? z - .15 : z + .19, .015, DARK, PLASTIC, reg);
          lathe(x, .9, z, [[.06, 0], [.07, .04], [.14, .1], [.145, .38], [.12, .42], [0, .43]], hex(0x8fb9d0), PLASTIC, reg, 22);
          item('cooler', x, .9, z);
        }
      }
    }
    rooms.forEach((room, i) => furnish(room, i + 2)); // before the floors, which take furniture shadows

    cast = true;
    for (let z = 0; z < N; z++) for (let x = 0; x < N; x++) {
      const reg = at(x, z); if (!reg) continue;
      const X = x * S, Z = z * S, hall = reg === 1, room = rooms[reg - 2], hard = hall || [3, 6, 8, LIFT].includes(room.kind);
      const sky = room?.kind === MEADOW, over = room?.kind === UPSIDE;
      // What a window needs to know, sent in place of its light: the room's sides, and where its door is (or the time of day)
      const hole = HOLES[room?.kind], about = hole && [(room.x * 32 + room.x + room.w) / 256, (room.z * 32 + room.z + room.h) / 256, (room.kind === SKY ? hash(seed, 15, cx, cz) % 3 : room.door[2] * 16 + room.door[room.door[2] < 2 ? 1 : 0]) / 256];
      if (hole) { face(4, X, 0, Z, X + S, 0, Z + S, dept.trim, hole, 12, 2, about); face(5, X, H, Z, X + S, H, Z + S, dept.trim, hole, 12, 2, about); }
      else if (over) { face(4, X, 0, Z, X + S, 0, Z + S, WHITE, CEILING, reg); if ((x + z) % 2) face(4, X + .6, 0, Z + .6, X + 1.4, .004, Z + 1.4, hex(0xf4fbff), GLOW, reg, 2, [1.6, 1.6, 1.6]); }
      else face(4, X, 0, Z, X + S, 0, Z + S, sky ? hex(0x5d9440) : hard ? hex(0xd6d2c8) : dept.carpet, hard ? TERRAZZO : CARPET, reg, shadows[reg] ? .25 : .5);

      // Ceiling in 3 x 3 pieces; lit cells have a recessed slot that runs on into lit neighbours
      const a = hall ? .82 : .7, cut = [0, a, S - a, S], on = slot(x, z);
      const arm = d => on && at(x + DIRS[d][0], z + DIRS[d][1]) === reg && slot(x + DIRS[d][0], z + DIRS[d][1]) && (hall || d < 2);
      if (sky) face(5, X, H, Z, X + S, H, Z + S, hex(0x8cc4ee), GLOW, reg, 2, [1.3, 1.3, 1.3]);
      if (over) face(5, X, H, Z, X + S, H, Z + S, dept.carpet, CARPET, reg);
      const open = [[0, arm(2), 0], [arm(0), on, arm(1)], [0, arm(3), 0]]; // [row z][column x]
      if (!sky && !over && !hole) for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) {
        const c = [X + cut[i], Z + cut[j], X + cut[i + 1], Z + cut[j + 1]];
        if (!open[j][i]) { face(5, c[0], H, c[1], c[2], H, c[3], WHITE, CEILING, reg); continue; }
        face(5, c[0], H + .07, c[1], c[2], H + .07, c[3], hall || room.cool ? hex(0xf4fbff) : hex(0xfff3dc), GLOW, reg, 2, [2.6, 2.6, 2.6]);
        DIRS.forEach(([dx, dz], d) => {
          const edge = i + dx < 0 || i + dx > 2 || j + dz < 0 || j + dz > 2; if (edge || open[j + dz][i + dx]) return;
          const w = d < 2 ? [c[d ? 2 : 0], H, c[1], c[d ? 2 : 0], H + .07, c[3]] : [c[0], H, c[d === 3 ? 3 : 1], c[2], H + .07, c[d === 3 ? 3 : 1]];
          face(d, ...w, WHITE, PAINT, reg, 2, [1.3, 1.3, 1.3]);
        });
      }

      DIRS.forEach(([dx, dz], d) => {
        const other = at(x + dx, z + dz); if (other === reg) return;
        const PX = X + (d === 1) * S, PZ = Z + (d === 3) * S, n = [-dx, -dz];
        // a..b along this wall, y0..y1 up, sticking out by t
        const strip = (p, q, y0, y1, t, col, mat = PAINT) => {
          const c = d < 2 ? [PX - (d === 1) * t, y0, Z + p, PX + (d === 0) * t, y1, Z + q] : [X + p, y0, PZ - (d === 3) * t, X + q, y1, PZ + (d === 2) * t];
          if (!t) return face(d, ...c, col, mat, reg);
          for (let k = 0; k < 6; k++) if (k !== (d ^ 1)) face(k, ...c, col, mat, reg, 1); // no back: it would show through in the next room
        };
        const spot = (p, t) => d < 2 ? [PX + n[0] * t, Z + p] : [X + p, PZ + n[1] * t]; // a place on this wall, t out from it
        const slats = !hall && room.slats && (room.kind === LIFT || d === (room.w > room.h ? 2 : 0));
        const open = hole && !(room.kind === ENDLESS && d === room.door[2]); // the endless hall does have one end
        const wall = (p, q, y) => open ? face(d, ...(d < 2 ? [PX, y, Z + p, PX, H, Z + q] : [X + p, y, PZ, X + q, H, PZ]), dept.trim, hole, 12, 2, about) : strip(p, q, y, H, 0, WHITE);
        const panel = (p, q) => {
          if (open) wall(p, q, 0); else strip(p, q, 0, .07, 0, SHADOW);
          if (open); else if (hall) { strip(p, q, .07, 1, 0, WHITE); strip(p, q, 1, 1.06, 0, dept.trim); strip(p, q, 1.06, H, 0, WHITE); }
          else strip(p, q, .07, H, 0, slats ? OAK : sky ? hex(0xa9d4ee) : WHITE, slats ? SLATS : PAINT);
          const w = .05; // half wall thickness, for walking and throwing only
          solids.push(d < 2 ? { x0: PX - w, x1: PX + w, z0: Z + p, z1: Z + q, y1: H, wall: 1 } : { x0: X + p, x1: X + q, z0: PZ - w, z1: PZ + w, y1: H, wall: 1 });
        };
        const frame = () => { strip(.38, .45, 0, 2.27, .045, STEEL, METAL); strip(1.55, 1.62, 0, 2.27, .045, STEEL, METAL); strip(.45, 1.55, 2.2, 2.27, .045, STEEL, METAL); };
        const plate = () => { const [px, pz] = spot(1.8, .012), k = Math.floor(r() * 48); strip(1.68, 1.92, 1.5, 1.6, .01, DARK, PLASTIC); decal(px, 1.55, pz, n, .23, .085, WHITE, PRINT, reg, [k % 8 / 8, 2 / 3 + Math.floor(k / 8) / 24, (k % 8 + 1) / 8, 2 / 3 + (Math.floor(k / 8) + 1) / 24], .9); };

        const edge = edgeKey(x, z, d);
        if (doors.has(edge)) {
          panel(0, .45); panel(1.55, 2); wall(.45, 1.55, 2.2); frame();
          const show = (p, y, t, w, h, bright) => { const [a, b] = spot(p, t), [u, v, s, q] = PANEL.show.map(c => c / 2048); decal(a, y, b, n, w, h, WHITE, PRINT, reg, [u + .004, v + .004, u + s - .004, v + q - .004], bright); };
          if (edge === liftDoor) {
            if (hall) { strip(.76, 1.24, 2.34, 2.52, .03, DARK, PLASTIC); show(1, 2.43, .032, .42, .138, 2.4); strip(1.74, 1.86, 1.05, 1.25, .012, STEEL, METAL); strip(1.77, 1.83, 1.12, 1.18, .02, hex(0xffb057), PLASTIC); return; }
            for (const [p, q] of [[0, .45], [1.55, 2]]) { // hollow returns that the doors slide into
              strip(p, q, 0, H, .12, STEEL, METAL);
              const [a, b] = spot(p, 0), [a1, b1] = spot(q, .12); solids.push({ x0: Math.min(a, a1), x1: Math.max(a, a1), z0: Math.min(b, b1), z1: Math.max(b, b1), y1: H, wall: 1 });
            }
            strip(.45, 1.55, 2.2, H, .12, STEEL, METAL);
            const side = d === 0 || d === 3 ? -1 : 1, across = c => 1 + side * c; // c: metres to the right of the doors, for someone facing them
            const on = (c, w, y, h, t, col, mat) => strip(across(c) - w / 2, across(c) + w / 2, y - h / 2, y + h / 2, t, col, mat);
            on(.785, .34, 1.4, .72, .126, DARK, PLASTIC); show(across(.785), 1.68, .128, .3, .098, 2.4);
            PANEL.keys.forEach((k, i) => {
              const c = k === 'GO' ? .785 : .785 + (i % 3 - 1) * .1, y = 1.53 - Math.floor(i / 3) * .1, [a, b] = spot(across(c), .142), [u, v] = [i * PANEL.cell / 2048, PANEL.y / 2048], wide = k === 'GO', s = PANEL.cell / 2048, e = .002;
              on(c, k === 'GO' ? .28 : .08, y, .08, .14, k === 'GO' ? RED : CREAM, PLASTIC); decal(a, y, b, n, wide ? .28 : .072, wide ? .08 : .072, WHITE, PRINT, reg, [u + e, v + e, u + (wide ? PANEL.go / 2048 : s) - e, v + s - e], 1);
              item('button', a, y, b, { k, v: n, reg });
            });
            const [a, b] = spot(1, 0), [lx, lz] = spot(1, .06), w = .06;
            item('lift', a, 1.1, b, {
              hx: lx, hz: lz, u: d < 2 ? [0, 1] : [1, 0], v: n, reg, open: false, cx: room.x * S + 1, cz: room.z * S + 1,
              solid: d < 2 ? { x0: Math.min(a, a + n[0] * .1), x1: Math.max(a, a + n[0] * .1), z0: b - .55, z1: b + .55, y1: 2.2, wall: 1 } : { x0: a - .55, x1: a + .55, z0: Math.min(b, b + n[1] * .1), z1: Math.max(b, b + n[1] * .1), y1: 2.2, wall: 1 },
            });
            return;
          }
          if (hall) return plate();
          // Hinged on the side away from a room corner, swinging into the room
          const first = d < 2 ? z === room.z : x === room.x, h0 = first ? 1.55 : .45, [hx, hz] = spot(h0, 0), [mx, mz] = spot(1, 0), along = first ? -1 : 1, w = .05;
          item('door', mx, 1.1, mz, {
            hx, hz, u: d < 2 ? [0, along] : [along, 0], v: n, reg, open: startsOpen(edge), model: 'door' + dept.name,
            solid: d < 2 ? { x0: PX - w, x1: PX + w, z0: mz - .55, z1: mz + .55, y1: 2.2, wall: 1 } : { x0: mx - .55, x1: mx + .55, z0: PZ - w, z1: PZ + w, y1: 2.2, wall: 1 },
          });
          if (hole) return; // no lights to switch
          const s = first ? .22 : 1.78, [sx, sz] = spot(s, .01);
          strip(s - .04, s + .04, 1.14, 1.26, .008, WHITE, PLASTIC); strip(s - .015, s + .015, 1.18, 1.22, .016, CREAM, PLASTIC);
          item('switch', sx, 1.2, sz, { reg, v: n });
          return;
        }
        panel(0, 2);
        const q = r(), out = hall && plan.exit;
        if (out && out.at[0] === x && out.at[1] === z && out.at[2] === d) { // the way out, with a holder for the three cards
          frame(); strip(.45, 1.55, .01, 2.2, .02, hex(0x1f7a4a), PLASTIC); strip(.55, 1.45, .06, .24, .026, STEEL, METAL); strip(.5, 1.5, 1, 1.05, .07, STEEL, METAL);
          strip(1.7, 1.94, 1, 1.5, .02, DARK, PLASTIC);
          const [lx, lz] = spot(1, .02), [sx, sz] = spot(1.82, .03); item('exit', lx, 1.1, lz, { key: out.key, v: n, slot: [sx, sz] }); return;
        }
        if (hall && !other && q < .13) { // a door that does not open
          frame(); strip(.45, 1.55, .01, 2.2, .02, dept.trim, PLASTIC); strip(.55, 1.45, .06, .24, .026, STEEL, METAL);
          strip(1.4, 1.47, .93, 1.13, .026, STEEL, METAL); strip(1.32, 1.46, 1.02, 1.045, .06, STEEL, METAL); plate();
          const [lx, lz] = spot(1, .02); item('locked', lx, 1.1, lz);
        } else if (q > (hall ? .93 : .88) && !slats && !hole) { // a poster
          const k = Math.floor(r() * 8), [px, pz] = spot(1, .035);
          strip(.63, 1.37, 1.12, 2.1, .03, OAK, WOOD);
          decal(px, 1.61, pz, n, .69, .92, WHITE, PRINT, reg, [k % 4 / 4, Math.floor(k / 4) / 3, (k % 4 + 1) / 4, (Math.floor(k / 4) + 1) / 3], shade(px, 1.6, pz, n[0], 0, n[1], reg)[1]);
        }
      });
    }

    // Light at standing height in each cell, for things that move
    cast = false;
    const glow = new Float32Array(N * N * 3);
    for (let i = 0; i < N * N; i++) if (cells[i]) glow.set(shade(i % N * S + 1, 1, Math.floor(i / N) * S + 1, 0, 1, 0, cells[i]), i * 3);
    return { cells, rooms, dept: dept.name, ...M.pack(), solids, items, props, bins, glow };
  }

  const api = { N, S, H, SIZE, PROPS, LIFT, UPSIDE, SKY, ENDLESS, SHAFT, SHRINK, WATCH, IMPOSSIBLE, PANEL, quest, ruleOf, floorAfter, hash, seedFrom, rng, opening, layout, mesher, models, build };
  if (typeof module !== 'undefined') module.exports = api; else root.Gen = api;
}
world(globalThis);
