// The men with briefcases. Nobody knows their names. They walk their rounds, and stop to stare at whoever comes close.
// Where they are follows from the floor and the clock, so everybody on a floor meets the same men and nothing about them is sent.
const PACE = 1.15, NOTICE = 2.6, FORGET = 3.4; // metres a second; how near you must be for him to stop, and how far away for him to walk on

function rounds(c) { // the longest walk through this chunk's corridors, out and back on the right-hand side: [[x, z, metres from the start]]
  const free = (x, z) => !c.solids.some(b => Math.hypot(Math.max(b.x0 - x, 0, x - b.x1), Math.max(b.z0 - z, 0, z - b.z1)) < .3);
  const leg = (a, b) => { const ax = a % N, az = Math.floor(a / N), dx = b % N - ax, dz = Math.floor(b / N) - az; return [.25, .75].map(t => [(ax + .5 + dx * t) * S - dz * .4, (az + .5 + dz * t) * S + dx * .4]); };
  const open = (a, b) => { const [p, q] = leg(a, b), [r, s] = leg(b, a); return [[s, p], [p, q], [q, r], [r, s]].every(([m, n]) => [0, .25, .5, .75, 1].every(t => free(m[0] + (n[0] - m[0]) * t, m[1] + (n[1] - m[1]) * t))); };
  const far = from => { // every corridor cell that can be walked to; the last one found is the furthest
    const back = new Map([[from, -1]]), queue = [from];
    for (const a of queue) for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const x = a % N + dx, z = Math.floor(a / N) + dz, b = z * N + x; if (x >= 0 && z >= 0 && x < N && z < N && c.cells[b] === 1 && !back.has(b) && open(a, b)) { back.set(b, a); queue.push(b); } }
    return [queue, back];
  };
  let best = []; const tried = new Set();
  c.cells.forEach((v, i) => { if (v !== 1 || tried.has(i)) return; const [all] = far(i); all.forEach(a => tried.add(a)); if (all.length > best.length) best = all; });
  if (best.length < 5) return [];
  const [queue, back] = far(best.at(-1)), cells = []; for (let a = queue.at(-1); a >= 0; a = back.get(a)) cells.push(a);
  const there = cells.slice(1).map((b, i) => leg(cells[i], b)), home = cells.slice(1).map((b, i) => leg(b, cells[i])).reverse(), way = [...there, ...home].flat(); way.push(way[0]);
  let gone = 0; return way.map(([x, z], i) => [x, z, i ? gone += Math.hypot(x - way[i - 1][0], z - way[i - 1][1]) : 0]);
}
function hire(c) {
  const way = rounds(c), long = way.at(-1)?.[2] || 0, count = long < 14 ? 0 : Math.min(3, Math.ceil(long / 22));
  c.staff = Array.from({ length: count }, (_, i) => ({ ...figure(hash(seed, 31, c.cx, c.cz, i)), load: 1, way, long, shift: long * i / count, u: null, trod: 0 }));
}
function between(ax, az, bx, bz) { // is there a wall or a shut door on the line?
  const near = [...solidsNear(ax, az), ...solidsNear(bx, bz)].filter(([b]) => b.wall), n = Math.ceil(Math.hypot(bx - ax, bz - az) / .06);
  for (let i = 1; i < n; i++) { const x = ax + (bx - ax) * i / n, z = az + (bz - az) * i / n; if (near.some(([b, c]) => x > b.x0 + c.ox && x < b.x1 + c.ox && z > b.z0 + c.oz && z < b.z1 + c.oz)) return true; }
  return false;
}
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), over = (a, n) => ((a % n) + n) % n;
function patrol(dt, now, clock = Date.now() / 1000) {
  const guests = [me, ...[...others.values()].filter(p => p.at)];
  for (const c of chunks.values()) for (const p of c.staff) {
    const due = over(clock * PACE + p.shift, p.long), start = p.u === null; if (start) { p.u = due; p.at = true; }
    let guest = null, close = p.guest ? FORGET : NOTICE;
    if (!start) for (const g of guests) { const d = Math.hypot(g.x - p.x, g.z - p.z); if (d < close && !between(p.x, p.z, g.x, g.z)) { close = d; guest = g; } }
    p.guest = guest;
    const blocked = c.staff.some(q => q !== p && q.u !== null && over(q.u - p.u, p.long) < 1.1); // one of them has stopped in front of him
    if (!guest && !blocked) { const late = over(due - p.u, p.long); if (late < p.long - 1) p.u = over(p.u + Math.min(late, 1.6 * PACE * dt), p.long); } // he makes up the time he lost staring
    let k = 1; while (k < p.way.length - 1 && p.way[k][2] < p.u) k++;
    const [ax, az, a] = p.way[k - 1], [bx, bz, b] = p.way[k], t = (p.u - a) / (b - a || 1), ox = start ? ax + (bx - ax) * t + c.ox : p.x, oz = start ? az + (bz - az) * t + c.oz : p.z;
    p.x = ax + (bx - ax) * t + c.ox; p.z = az + (bz - az) * t + c.oz;
    const look = guest ? Math.atan2(p.x - guest.x, p.z - guest.z) : Math.atan2(ax - bx, az - bz); if (start) p.body = look;
    p.yaw = p.body + wrap(look - p.body); p.pitch = 0;
    const far = Math.hypot(p.x - me.x, p.z - me.z); if (far > 45) continue;
    const was = Math.floor(p.trod / .75); p.trod += Math.hypot(p.x - ox, p.z - oz); if (Math.floor(p.trod / .75) > was && far < 14) thud(900, .05, .3, 1, 'lowpass', from(p.x, p.z));
    stride(p, ox, oz, dt, now);
  }
}
