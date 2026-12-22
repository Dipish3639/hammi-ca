// Everyone else in the library. The server (server/) only passes on where people are and which disks they play.
// Places are sent as the room's absolute numbers plus metres within it, because everybody measures from a home of their own.
const SERVER = { 'hammi.ca': 'wss://babel.hammi.ca', 'www.hammi.ca': 'wss://babel.hammi.ca', localhost: 'ws://127.0.0.1:3280', '127.0.0.1': 'ws://127.0.0.1:3280' }[location.hostname];
const others = new Map(); let line = null, myId = 0, sent = '', nextSend = 0, retry = 2000;

const tell = m => { if (myId && line?.readyState === 1) line.send(JSON.stringify(m)); };
const present = () => [...others.values()].filter(o => o.at); // the rest are still reading the card
function sendPlace(now) {
  if (!myId || now < nextSend) return;
  const c = world.cellOf(me.p), at = [...world.abs(c), ...[...sub(me.p, mul(c, S)), ...me.u, ...me.f].map(v => Math.round(v * 1000) / 1000)], text = at.join();
  if (text !== sent) { sent = text; nextSend = now + 100; tell({ t: 'at', at }); }
}
const shareDisk = (o, panel, slot) => tell({ t: 'play', disk: [...o.abs, panel, slot] });

const hereOf = at => add(mul(sub(at.slice(0, 3), home), S), at.slice(3, 6)); // their place, measured from our home
function place(o, at) {
  o.at = at; const p = hereOf(at); o.to = { p, u: norm(at.slice(6, 9)), f: at.slice(9, 12) };
  if (!o.p || Math.hypot(...sub(p, o.p)) > 6) Object.assign(o, { p, u: o.to.u, f: o.to.f });
}
function rehome() { for (const o of present()) { o.p = null; place(o, o.at); } } // our home moved: measure everybody again

function follow(dt) { // others glide to where they were last heard of, and swing round to their own idea of up
  const k = 1 - Math.exp(-dt * 12);
  for (const o of present()) {
    const move = mul(sub(o.to.p, o.p), k); o.p = add(o.p, move); o.stride = (o.stride || 0) + Math.hypot(...move) * 4;
    const across = cross(o.u, o.to.u), s = Math.hypot(...across), q = qaxis(s > 1e-3 ? mul(across, 1 / s) : norm(cross(o.f, o.u)), Math.atan2(s, dot(o.u, o.to.u)) * k); o.u = norm(qrot(q, o.u)); o.f = qrot(q, o.f);
    const level = v => sub(v, mul(o.u, dot(v, o.u))), want = level(o.to.f); o.f = norm(level(o.f));
    if (Math.hypot(...want) > .1) o.f = qrot(qaxis(o.u, Math.atan2(dot(cross(o.f, want), o.u), dot(o.f, want)) * k), o.f);
  }
}

// A person: a coat, two legs, and a floppy disk for a head. In the same form as a room's triangles, so the room's lamps light them.
function body(o, room) {
  const out = [], side = cross(o.f, o.u), ax = [side, o.u, o.f], base = sub(o.p, room.at), col = hex(sounds.KINDS[o.id % sounds.KINDS.length].col), swing = Math.sin(o.stride || 0) * .13;
  const box = (x, y, z, w, h, d, c, mat) => { const mid = add(base, add(mul(side, x), add(mul(o.u, y), mul(o.f, z)))), s = [w, h, d];
    for (let k = 0; k < 3; k++) for (const e of [-1, 1]) { const a = (k + 1) % 3, b = (k + 2) % 3;
      for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]]) out.push(...add(mid, add(mul(ax[k], e * s[k]), add(mul(ax[a], i * s[a]), mul(ax[b], j * s[b])))), ...mul(ax[k], e), ...ax[a], (i + 1) * s[a], (j + 1) * s[b], 2 * s[a], 2 * s[b], ...c, mat, 0); } };
  const dark = col.map(v => v * .25 + .01);
  box(-.1, -.12, swing, .07, .28, .08, dark, PLASTER); box(.1, -.12, -swing, .07, .28, .08, dark, PLASTER);
  box(0, .5, 0, .23, .38, .13, col.map(v => v * .6 + .02), VELVET);
  box(0, 1.17, 0, .23, .23, .03, dark, PLASTER);                    // the disk,
  box(0, 1.07, .031, .17, .11, .003, [.8, .77, .68], PLASTER);      // its label, on the side they face,
  box(.02, 1.32, 0, .1, .07, .034, [.55, .57, .6], METAL);          // and its shutter
  return new Float32Array(out);
}
function lookedAt(eye, dir) { // the person in front of us, if they are near and in this room
  const room = world.cellOf(eye).join();
  return present().find(o => { const to = sub(add(o.p, mul(o.u, .6)), eye), far = Math.hypot(...to); return far < 9 && world.cellOf(o.p).join() === room && dot(to, dir) / far > Math.cos(Math.min(.5, .5 / far)); });
}
const nameOf = o => o.name || 'A stranger';

function arrive() { // to somebody else's side, standing the way they stand
  const them = present().sort((a, b) => b.heard - a.heard)[0]; if (!them) return false;
  const at = them.at; home = at.slice(0, 3); world.forget(); world = babel(home); rehome(); singing.length = 0; target = null;
  const u = them.to.u, side = norm(cross(them.to.f, u)); let spot = null;
  for (let i = 0; i < 60 && !spot; i++) { const a = Math.random() * 7, q = add(add(them.p, mul(u, .1)), add(mul(side, Math.cos(a) * (1.2 + i * .03)), mul(them.to.f, Math.sin(a) * (1.2 + i * .03)))); if (world.free(q, .45)) spot = q; }
  spot ||= them.p; const to = sub(them.p, spot), flat = sub(to, mul(u, dot(to, u)));
  Object.assign(me, { p: spot, u, f: Math.hypot(...flat) > .1 ? norm(flat) : side, v: [0, 0, 0], pitch: 0, ground: false, turned: null }); blend = STILL; save(); return true;
}

function people() { // the words on the card and in the corner
  const all = present(), n = all.length; $('others').hidden = !n; count();
  $('who').textContent = !myId ? 'You have the library to yourself: the others cannot be reached.' : !n ? 'Nobody else is in the library just now.' : `${n === 1 ? 'One other person is' : n + ' other people are'} in the library: ${all.slice(0, 8).map(nameOf).join(', ')}${n > 8 ? '...' : ''}.`;
}
const HEAR = {
  hello(m) { myId = m.id; retry = 2000; sent = ''; for (const p of m.people) HEAR.in(p); },
  in(m) { const o = { id: m.id, name: m.name, at: null, heard: 0 }; others.set(m.id, o); if (m.at) place(o, m.at); },
  out(m) { others.delete(m.id); },
  at(m) { for (const [id, ...at] of m.at) { const o = others.get(id); if (o) { if (!o.at) say(`${nameOf(o)} has come into the library.`); place(o, at); o.heard = performance.now(); } } },
  play(m) { // a disk somebody else is playing, if it is close enough to hear
    const c = sub(m.disk.slice(0, 3), home), [panel, slot] = m.disk.slice(3); if (!audio || !playing || Math.max(...sub(c, world.cellOf(me.p)).map(Math.abs)) > 1) return;
    const room = world.furnish(world.room(c)), p = room.panels[panel]; if (!p || slot % 64 >= p.cols || slot >> 6 >= p.rows) return;
    const id = world.disk(room, panel, slot); if (id) play(id, .8, { room, panel, slot });
  },
};
function connect() {
  if (!SERVER) return people();
  line = new WebSocket(SERVER);
  line.onmessage = e => { const m = JSON.parse(e.data), before = present().length; HEAR[m.t]?.(m); if (m.t === 'hello' || present().length !== before) people(); };
  line.onclose = () => { line = null; myId = 0; others.clear(); people(); setTimeout(connect, retry); retry = Math.min(60000, retry * 2); };
}
