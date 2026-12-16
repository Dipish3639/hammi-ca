// Everyone else on this floor. The server (server/) only passes on where people are and what they change.
const SERVER = { 'hammi.ca': 'wss://floor.hammi.ca', 'www.hammi.ca': 'wss://floor.hammi.ca', localhost: 'ws://localhost:3230' }[location.hostname];
const others = new Map(), bag = `c${Math.floor(Math.random() * 1e9)}-`; // bag: names for things carried from another floor
let line = null, myId = 0, myName = '', arrived = false, bagged = 0, sent = '', nextSend = 0, retry = 2000, man = null;

const tell = m => { if (myName && line?.readyState === 1) line.send(JSON.stringify({ floor: seedText, ...m })); };
const share = (key, value) => tell({ t: 'set', k: key, v: value });
const shareThing = p => share('o:' + p.id, [p.kind, p.x, p.y, p.z, p.yaw, ...(p.v || [0, 0, 0])]);
function clearPeople() { for (const p of others.values()) p.tag.free(); others.clear(); for (const t of props.values()) t.by = 0; }
function joinFloor() { clearPeople(); arrived = false; sent = ''; tell({ t: 'join' }); } // until the answer comes, anything heard is about the floor we left
function sendPlace(now) {
  if (!arrived || now < nextSend) return;
  const n = v => Math.round(v * 1000) / 1000, at = [n(me.x), n(eye), n(me.z), n(me.yaw), n(me.pitch), seat ? 1 : 0, held ? held.id : '', held ? held.kind : 0], text = at.join();
  if (text !== sent) { sent = text; nextSend = now + 100; tell({ t: 'at', at }); }
}

function status(text, link) { $('who').textContent = text + ' '; if (link) { const a = document.createElement('a'); a.href = 'https://hammi.ca/account/'; a.textContent = link; $('who').append(a); } }
function connect() {
  if (!SERVER || line) return;
  let why = ''; line = new WebSocket(SERVER);
  line.onmessage = ({ data }) => { const m = JSON.parse(data); if (m.t === 'no') why = m.why; else if (m.t === 'hello' || m.t === 'floor' || arrived) HEAR[m.t]?.(m); };
  line.onclose = () => {
    line = null; myName = ''; arrived = false; clearPeople();
    if (why === 'signed_out') return status('You are walking alone. To meet the others,', 'sign in to hammi.ca, then come back.');
    if (why === 'elsewhere') { status('You are already here, in another window. This one is walking alone.'); return say('You have arrived somewhere else. This one of you is alone now.', 6); }
    status('The others cannot be reached just now. Still trying.'); setTimeout(connect, retry); retry = Math.min(60000, retry * 2);
  };
}
const HEAR = {
  hello(m) { myId = m.id; myName = m.name; retry = 2000; status(`You are signed in as ${m.name}. People on the same floor can see you.`); tailorMan(); joinFloor(); },
  floor(m) { if (m.floor !== seedText) return; arrived = true; m.people.forEach(p => { meet(p); if (p.at) place(others.get(p.id), p.at); }); m.state.forEach(([k, v]) => change(k, v)); },
  full() { say('This floor is full. You are somewhere very like it, alone.', 6); },
  in(m) { meet(m); },
  out(m) { const p = others.get(m.id); if (p) { drop(p); p.tag.free(); others.delete(m.id); } },
  at(m) { for (const [id, ...at] of m.at) if (id !== myId && others.has(id)) place(others.get(id), at); },
  set(m) { const n = quest.cards.findIndex(q => m.k === 't:' + q.key && !levelled.has(q.key)); change(m.k, m.v); if (n >= 0) say(`Somebody has found the ${COLOURS[n]} key card.`, 5); },
  ride(m) { const lift = liftHere(); if (lift && lift.c.key === m.c && !ride && clear(lift)) { ride = { to: m.to, t: 0, tick: 0, swapped: false }; lift.open = false; typed = ''; } }, // somebody else pressed GO
};
function change(k, v) {
  const id = k.slice(2);
  if (k[0] === 'd') {
    doorState.set(id, !!v); const i = chunks.get(id.slice(0, id.lastIndexOf(',')))?.items.find(i => i.key === id);
    if (i?.solid && !(ride && i === liftHere())) i.open = !!v; // not while we are between floors behind it
  } else if (k[0] === 'l') v ? dark.add(id) : dark.delete(id);
  else if (k[0] === 'p') { answered.add(id); if (call?.i.key === id) call = null; }
  else if (k[0] === 't') levelled.add(id);
  else { const p = props.get(id) || { t: 'prop', id }; if (p !== held) props.set(id, Object.assign(p, { kind: v[0], x: v[1], y: v[2], z: v[3], yaw: v[4], roll: 0, v: v.slice(5), bounced: 0, by: 0, mine: false })); }
}

// ---------- their looks, drawn from their names (colours are linear light) ----------
const SUITS = [[.034, .036, .042], [.016, .021, .042], [.013, .013, .015], [.085, .088, .094], [.055, .042, .032], [.024, .031, .029]], SHIRTS = [[.78, .78, .77], [.78, .78, .77], [.5, .6, .74]];
const TIES = [[.23, .018, .02], [.02, .045, .13], [.03, .09, .055], [.28, .15, .03], [.11, .03, .09], [.05, .05, .055]], SHOES = [[.011, .01, .009], [.011, .01, .009], [.045, .019, .01]];
const SKINS = [[.62, .39, .29], [.53, .32, .23], [.4, .23, .15], [.24, .13, .08], [.12, .064, .043], [.075, .042, .03]], HAIRS = [[.009, .008, .008], [.022, .014, .009], [.055, .031, .017], [.2, .2, .21], [.24, .16, .075]];
function meet({ id, name }) {
  const k = n => hash(seedFrom(name), n), from = (list, n) => list[k(n) % list.length];
  others.get(id)?.tag.free();
  others.set(id, { id, name, at: null, x: 0, z: 0, yaw: 0, pitch: 0, body: 0, phase: 0, pace: 0, sit: 0, hold: 0, up: 0, thing: '', kind: 0, since: 0, odd: k(1) % 1000, bones: new Float32Array(240), hand: [0, 0, 0],
    full: (.955 + k(2) % 100 / 1100) * (rule === 'small' ? .36 : 1), size: 1, regs: [true, ...[0, 1, 2].map(s => s === k(3) % 3)], cut: [k(4) % 3 ? 0 : 1, k(5) % 2], dye: new Float32Array([SUITS, SHIRTS, TIES, SKINS, HAIRS, SHOES].flatMap((l, n) => from(l, 6 + n))), tag: R3.tag(nameTag(name)) });
}
function nameTag(name) { // in the manner of the door plates
  const c = document.createElement('canvas'), g = c.getContext('2d'), font = '500 52px Georgia, serif'; g.font = font;
  c.width = Math.ceil(g.measureText(name).width) + 56; c.height = 84; g.font = font; g.textBaseline = 'middle'; g.textAlign = 'center';
  g.fillStyle = '#26282b'; g.beginPath(); g.roundRect(2, 2, c.width - 4, 80, 10); g.fill(); g.fillStyle = '#fff'; g.fillText(name, c.width / 2, 42); return c;
}
function tailorMan() { // modelled once, away from the main thread
  if (man) return; man = {};
  const wear = m => { man = R3.mesh(m); };
  try {
    const w = new Worker(URL.createObjectURL(new Blob([`(${world})(self); ${tailor}; const m = tailor(Gen); postMessage(m, [m.buf, m.index.buffer]);`])));
    w.onmessage = e => { wear(e.data); w.terminate(); };
  } catch { wear(tailor(Gen)); }
}

// ---------- their movements ----------
const drop = p => { const t = props.get(p.thing); if (t?.by === p.id) t.by = 0; p.thing = ''; };
function place(p, [x, y, z, yaw, pitch, sits, thing, kind]) {
  const jump = !p.at || Math.hypot(x - p.x, z - p.z) > 6;
  const up = rule === 'float' ? Math.max(0, y - 1.62) : 0;
  if (jump) { p.x = x; p.z = z; p.yaw = p.body = yaw; p.pitch = pitch; p.up = up; }
  p.from = [p.x, p.z, p.yaw, p.pitch, p.up]; p.at = [x, z, yaw, pitch, up]; p.since = 0; p.sits = sits;
  if (thing !== p.thing) { drop(p); p.thing = thing; } p.kind = kind;
}
function moveOthers(dt, now) {
  for (const p of others.values()) {
    if (!p.at) continue;
    p.since += dt; const k = Math.min(1, p.since / .13), ox = p.x, oz = p.z; [p.x, p.z, p.yaw, p.pitch, p.up] = p.from.map((v, i) => v + (p.at[i] - v) * k); p.size = p.full * shrinkAt(p.x, p.z);
    const dx = p.x - ox, dz = p.z - oz, gone = Math.hypot(dx, dz), speed = gone / Math.max(dt, .001), near = (v, to, rate) => v + (to - v) * Math.min(1, dt * rate);
    p.pace = near(p.pace, speed < .15 || p.sits ? 0 : Math.min(1.5, .35 + speed / 3.8), 8); p.sit = near(p.sit, p.sits, 6); p.hold = near(p.hold, p.thing ? 1 : 0, 9);
    p.phase += gone / p.size / (1.5 + .7 * Math.max(0, p.pace - 1)) * Math.PI * 2 * (-dx * Math.sin(p.body) - dz * Math.cos(p.body) < -gone * .3 ? -1 : 1); // backwards when he steps back
    const off = p.yaw - p.body; p.turning = Math.abs(off) > (p.turning ? .05 : .8) || p.pace > .1 || p.sits; if (p.turning) p.body += off * Math.min(1, dt * 7);
    const t = props.get(p.thing); if (t && t !== held) t.by = p.id;

    const a = p.pace, run = Math.max(0, a - 1), S = p.sit, H = p.hold, s = Math.sin(p.phase), c = Math.cos(p.phase), slow = now / 1000 + p.odd, mix = (u, v, w) => u + (v - u) * w;
    const leg = (s, c) => { const hip = mix(a * .44 * s + .04 * a, 1.46, S), knee = mix(-.04 - a * (.1 + (.85 + run) * Math.pow(Math.max(0, c), 1.4)), -1.48, S); return [[hip, 0, 0], [knee, 0, 0], [mix(-(hip + knee) * .8 - a * .25 * Math.max(0, -s) * Math.max(0, c + .6), .02, S), 0, 0]]; };
    const [r1, r2, r3] = leg(s, c), [l1, l2, l3] = leg(-s, -c), look = Math.max(-1.1, Math.min(1.1, p.yaw - p.body));
    const right = mix(mix(.03 - a * .36 * s, .4, S), .55 + a * .04 * s, H), left = mix(.03 + a * .36 * s, .4, S);
    p.hand = bend([[0, a * .07 * s, .012 * Math.sin(slow * .6) * (1 - a * .6)], [-.025 * a - .18 * run + .05 * S + .008 * Math.sin(slow * 1.5) + p.pitch * .12, -a * .13 * s + look * .2, -.01 * Math.sin(slow * .6)], [p.pitch * .65 + .02 * a + .1 * run, look * .8, .03 * Math.sin(slow * .37)],
      [right, 0, -.09 + .05 * S], [mix(mix(.14 + a * .22 + .9 * run + a * .16 * Math.max(0, -s), .85, S), 1.15, H), 0, mix(0, -.25, S)], [0, 0, 0], [left, 0, .09 - .05 * S], [mix(.14 + a * .22 + .9 * run + a * .16 * Math.max(0, s), .85, S), 0, mix(0, .25, S)], [0, 0, 0], r1, r2, r3, l1, l2, l3], p.bones);
  }
}
// a point on somebody, from his own measure to the world, with the floor at 0
function pointOn(p, [x, y, z]) { const c = Math.cos(p.body), s = Math.sin(p.body), k = p.size; return [p.x + (x * c + z * s) * k, p.up + y * k, p.z + (z * c - x * s) * k]; }
const headOf = p => pointOn(p, [0, 1, 2].map(r => p.bones[36 + r] * 1.665 + p.bones[40 + r] * -.01 + p.bones[44 + r]));
