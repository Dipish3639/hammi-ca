const $ = id => document.getElementById(id), canvas = $('c');
const R3 = makeRenderer(canvas);
if (!R3) { $('form').textContent = 'This needs a browser with WebGL2 turned on.'; throw new Error('no WebGL2'); }
const { SIZE, S, N, H, PROPS, seedFrom, hash, build } = Gen;
const models = Object.fromEntries(Object.entries(Gen.models()).map(([k, m]) => [k, R3.mesh(m)]));

// ---------- posters and door plates, drawn once ----------
function drawPrints() {
  const c = document.createElement('canvas'), g = c.getContext('2d'); c.width = c.height = 2048;
  const W = 512, HH = 2048 / 3;
  const disc = (x, y, r, col) => { g.fillStyle = col; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
  const bar = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(x, y, w, h); };
  const sheets = [
    ['#e9e2cf', '#a8423a', ['WALK AS IF', 'EXPECTED'], () => { for (let i = 0; i < 7; i++) bar(70 + i * 54, 420 - i * 46, 48, 40 + i * 46, i === 4 ? '#c99235' : '#a8423a'); }],
    ['#4f7f9c', '#f1ead8', ['THE WEATHER', 'IS HANDLED'], () => { for (let i = 5; i; i--) disc(256, 300, i * 38, i % 2 ? '#f1ead8' : '#2f5870'); bar(0, 300, 512, 190, '#4f7f9c'); for (let i = 0; i < 4; i++) bar(60 + i * 20, 330 + i * 34, 392 - i * 40, 12, '#f1ead8'); }],
    ['#c99235', '#26282b', ['NOTHING', 'IS LATE'], () => { disc(256, 270, 165, '#f1ead8'); for (let i = 0; i < 12; i++) disc(256 + Math.sin(i * Math.PI / 6) * 135, 270 - Math.cos(i * Math.PI / 6) * 135, 9, '#26282b'); disc(256, 270, 16, '#a8423a'); }],
    ['#f1ead8', '#494268', ['YOUR CHAIR', 'IS PROUD OF YOU'], () => { bar(170, 110, 36, 320, '#6f6598'); bar(170, 265, 180, 36, '#6f6598'); bar(314, 265, 36, 165, '#6f6598'); disc(390, 140, 44, '#c99235'); }],
    ['#26282b', '#e9e2cf', ['LEAVE THE', 'WINDOW TO US'], () => { for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) bar(110 + i * 102, 90 + j * 118, 88, 104, i === 1 && j === 1 ? '#c8714d' : '#4d5256'); }],
    ['#a8423a', '#f1ead8', ['SMILE', 'INWARD'], () => { g.lineWidth = 26; g.strokeStyle = '#f1ead8'; for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(256, 190 + i * 6, 60 + i * 46, .35, Math.PI - .35); g.stroke(); } }],
    ['#dfe5e4', '#2f5870', ['WE KEEP YOUR', 'MINUTES WARM'], () => { for (let i = 0; i < 60; i++) disc(100 + i % 10 * 35, 130 + Math.floor(i / 10) * 55, 11, i === 37 ? '#c8714d' : '#4f7f9c'); }],
    ['#c8714d', '#26282b', ['THANK', 'THE CARPET'], () => { for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) bar(96 + i * 40, 100 + j * 40, 40, 40, (i + j) % 2 ? '#954b33' : '#f1ead8'); }],
  ];
  g.textAlign = 'center';
  sheets.forEach(([bg, ink, words, art], i) => {
    g.save(); g.translate(i % 4 * W, Math.floor(i / 4) * HH); g.beginPath(); g.rect(0, 0, W, HH); g.clip(); bar(0, 0, W, HH + 1, bg); art();
    g.fillStyle = ink; g.font = 'bold 44px Georgia, serif'; words.forEach((w, k) => g.fillText(w, 256, 556 + k * 48));
    g.font = '17px Georgia, serif'; g.fillText('HARROW & LULL  ·  STAFF COMFORT', 256, 656); g.restore();
  });
  const r = Gen.rng(9);
  for (let i = 0; i < 48; i++) {
    const x = i % 8 * 256, y = HH * 2 + Math.floor(i / 8) * HH / 8;
    bar(x, y, 256, 86, '#26282b'); g.fillStyle = '#eeece6'; g.font = 'bold 52px Georgia, serif'; g.fillText(`${1 + Math.floor(r() * 9)}–${100 + Math.floor(r() * 900)}`, x + 128, y + 61);
  }
  const { keys: labels, cell, go, y } = Gen.PANEL; // faces of the elevator buttons
  labels.forEach((k, i) => { if (k === 'GO') { bar(i * cell, y, go, cell, '#b3261e'); g.save(); g.translate(i * cell + go / 2, y + 76); g.scale(.52, 1); g.fillStyle = '#fff'; g.font = 'bold 64px Georgia, serif'; g.fillText(k, 0, 0); g.restore(); return; } // drawn narrow: its button is wide
    bar(i * cell, y, cell, cell, '#d9d0b8'); g.fillStyle = '#26282b'; g.font = `bold ${k.length > 2 ? 44 : 76}px Georgia, 'Segoe UI Symbol', serif`; g.fillText(k, (i + .5) * cell, y + cell * (k.length > 1 ? .68 : .74)); });
  const [ox, oy, ow, oh] = Gen.PANEL.out; bar(ox, oy, ow, oh, '#1f7a4a'); g.fillStyle = '#fff'; g.font = 'bold 38px Georgia, serif'; g.fillText('WAY OUT', ox + ow / 2, oy + 38);
  R3.setPrints(c);
}
const readout = document.createElement('canvas'), ink = readout.getContext('2d', { willReadFrequently: true }); [readout.width, readout.height] = Gen.PANEL.show.slice(2);
let shown = null;
function showFloor(text) { // the amber display, inside every elevator and above its doors
  if (text === shown) return; shown = text;
  ink.fillStyle = '#160d04'; ink.fillRect(0, 0, 512, 168); ink.fillStyle = '#ffa63d'; ink.textAlign = 'center'; ink.textBaseline = 'middle';
  ink.font = `bold ${Math.min(130, 800 / Math.max(1, [...text].length))}px Consolas, 'Courier New', monospace`; ink.fillText(text, 256, 90, 470);
  R3.patchPrints(readout, Gen.PANEL.show[0], Gen.PANEL.show[1]);
}
drawPrints();

// ---------- world ----------
const VIEW = 2; // chunks each way; the haze is solid before the edge
// shortcut: chunk numbers hash as 32-bit, so the floor repeats after 4 billion chunks (137 million km)
let seed = 0, seedText = '', chunks = new Map(), me = { x: 0, z: 0, yaw: 0, pitch: 0 };
const answered = new Set(), levelled = new Set(), doorState = new Map(), dark = new Set(), props = new Map(); // what you changed, kept until a new seed
let held = null, seat = null, term = null, call = null, aim = null, drinks = 0, eye = 1.62, calls = 0, days = 0;
// Finding the way out, and what is wrong with this floor. Cards are shared by everyone on it (they travel as levelled keys, which the server already passes on).
let quest = null, rule = '', turn = 0, warned = 0, outUntil = 0, leaving = false, spent = 0, escaped = 0, tall = 1.62, up = 0, rise = 0;
const COLOURS = ['red', 'blue', 'yellow'], TURN = 75; // seconds between rearrangements, by the clock, so that everyone sees the same halls
const ODD = { float: ['Things weigh less here', 'Things weigh less here. Press Space.'], dark: ['The lights are out', 'The lights are out. You have been lent a torch.'], shift: ['The halls move', 'The halls on this floor do not keep still.'], small: ['You are smaller', 'You are smaller here. It suits you.'] };
const found = () => quest.cards.filter(q => levelled.has(q.key)).length;
const turnOf = key => rule !== 'shift' || key === '0,0' || [...quest.cards, quest.exit].some(q => ck(q.cx, q.cz) === key) ? 0 : turn;
const clockTurn = () => Math.floor(Date.now() / 1000 / TURN) % 1e6 + 1;
const lit = (c, q) => performance.now() < outUntil || (c.rooms[q - 2]?.kind !== Gen.LIFT && dark.has(c.key + ',' + q) !== (rule === 'dark')) ? .03 : 1; // in the dark, a light switch turns a room on
const order = [];
for (let z = -VIEW; z <= VIEW; z++) for (let x = -VIEW; x <= VIEW; x++) order.push([x, z]);
order.sort((a, b) => Math.hypot(...a) - Math.hypot(...b));
const ck = (cx, cz) => cx + ',' + cz, here = v => Math.floor(v / SIZE);
const numbers = key => key.split(',').map(Number);

function adopt(cx, cz, data) {
  const old = chunks.get(ck(cx, cz)); if (old) { // these halls have moved: what lay in them is gone
    old.mesh.free(); for (const s of [answered, dark, doorState]) for (const k of [...s.keys()]) if (k.startsWith(old.key + ',')) s.delete(k);
    for (const [id, p] of props) if (p !== held && !p.by && chunkAt(p.x, p.z) === old) props.delete(id);
  }
  const key = ck(cx, cz), { buf, index, ranges, ...c } = data, ox = cx * SIZE, oz = cz * SIZE;
  Object.assign(c, { key, cx, cz, ox, oz, mesh: R3.mesh({ buf, index, ranges }), turn: turnOf(key), drift: [0, 0], lv: new Float32Array(13).fill(1), flicker: hash(seed, 8, cx, cz) % 3 ? 0 : 2 + hash(seed, 9, cx, cz) % 8 });
  for (const i of c.items) {
    i.c = c;
    if (i.solid) { i.open = doorState.get(i.key) ?? i.open; i.a = i.open ? 1 : 0; }
  }
  for (let r = 1; r < 12; r++) c.lv[r] = lit(c, r);
  c.props.forEach((p, i) => {
    const id = `${key},${i}`;
    if (!props.has(id)) props.set(id, { t: 'prop', id, kind: p.kind, x: p.x + ox, y: p.y, z: p.z + oz, yaw: p.yaw, roll: 0, v: null });
  });
  chunks.set(key, c);
  if (old && here(me.x) === cx && here(me.z) === cz && (!regionAt(me.x, me.z) || hits(me.x, me.z))) { // and you with them: to the nearest hall
    let best = 1e9; const { x, z } = me; seat = null; closeTerminal();
    c.cells.forEach((v, i) => { const X = ox + i % N * S + 1, Z = oz + Math.floor(i / N) * S + 1, d = Math.hypot(X - x, Z - z); if (v === 1 && d < best) { best = d; me.x = X; me.z = Z; } });
  }
}
// Chunks are built in workers so walking never waits for them.
let workers = [], job = 0;
try {
  const url = URL.createObjectURL(new Blob([`(${world})(self); onmessage = e => { const [job, seed, cx, cz, turn] = e.data, c = Gen.build(seed, cx, cz, turn); postMessage({ job, cx, cz, turn, c }, [c.buf, c.index.buffer]); };`]));
  for (let i = Math.max(1, Math.min(3, (navigator.hardwareConcurrency || 2) - 1)); i; i--) {
    const w = { w: new Worker(url), busy: null };
    w.w.onmessage = ({ data }) => { w.busy = null; const k = ck(data.cx, data.cz); if (data.job === job && data.turn === turnOf(k) && chunks.get(k)?.turn !== data.turn) adopt(data.cx, data.cz, data.c); stream(); };
    workers.push(w);
  }
} catch { workers = []; } // no workers: stream() builds here instead
function stream() {
  const cx = here(me.x), cz = here(me.z);
  for (const [k, c] of chunks) if (Math.max(Math.abs(c.cx - cx), Math.abs(c.cz - cz)) > VIEW + 1) { c.mesh.free(); chunks.delete(k); }
  for (const [x, z] of order) {
    const k = ck(cx + x, cz + z); if (chunks.get(k)?.turn === turnOf(k) || workers.some(w => w.busy === k)) continue;
    if (!workers.length) return adopt(cx + x, cz + z, build(seed, cx + x, cz + z, turnOf(k)));
    const w = workers.find(w => w.busy === null); if (!w) return;
    w.busy = k; w.w.postMessage([job, seed, cx + x, cz + z, turnOf(k)]);
  }
}
function enter(text, from = [.0, .35, -.42]) {
  for (const c of chunks.values()) c.mesh.free();
  for (const kept of [chunks, answered, levelled, doorState, dark, props, told]) kept.clear();
  seat = call = aim = motif = null; phrase = calls = days = 0; job++;
  if (held) props.set(held.id = bag + ++bagged, held); // what is in your hand rides along
  seedText = text; seed = seedFrom(text); quest = Gen.quest(seed); rule = Gen.ruleOf(text); turn = warned = clockTurn(); outUntil = spent = up = rise = 0; history.replaceState(null, '', '#' + encodeURIComponent(text));
  adopt(0, 0, build(seed, 0, 0)); // the first chunk always has an elevator
  const lift = chunks.get('0,0').items.find(i => i.t === 'lift'), [a, b, yaw] = from; // a to the right of its middle, b towards the back, turned yaw from its doors
  me = { x: lift.cx - lift.v[1] * -a + lift.v[0] * b, z: lift.cz - lift.v[0] * a + lift.v[1] * b, yaw: Math.atan2(lift.v[0], lift.v[1]) + yaw, pitch: me.pitch };
  showFloor(text); stream(); joinFloor();
}
// ---------- the elevator ----------
let typed = '', ride = null;
const liftHere = () => { const c = chunkAt(me.x, me.z); return c && c.rooms[c.cells[cellOf(c, me.x, me.z)] - 2]?.kind === Gen.LIFT ? c.items.find(i => i.t === 'lift') : null; };
const clear = lift => (me.x - lift.c.ox - lift.x) * lift.v[0] + (me.z - lift.c.oz - lift.z) * lift.v[1] >= .4; // of the doors
function press(k) {
  const lift = liftHere(); if (!lift || ride) return;
  thud(1900, .05, .35); tone(k === 'GO' ? 520 : 700, .08, .06, 0, 'triangle');
  if (k === 'ANY') typed = randomSeed();
  else if (k === '⌫') typed = typed.slice(0, -1);
  else if (k !== 'GO') typed = (typed + k).slice(-9);
  else if (!typed || typed === seedText) { typed = ''; lift.open = !lift.open; share('d:' + lift.key, +lift.open); }
  else {
    if (!clear(lift)) return say('Please stand clear of the doors.', 3);
    ride = { to: typed, t: 0, tick: 0, swapped: false }; lift.open = false; tell({ t: 'ride', c: lift.c.key, to: typed }); share('d:' + lift.key, 0); typed = '';
  }
  showFloor(typed || seedText);
}
function travel(dt) {
  const lift = liftHere(); if (!lift || lift.a > 0) return; // wait for the doors
  if (!ride.t) rumble(4.6);
  ride.t += dt;
  if (!ride.swapped && (ride.tick -= dt) < 0) { ride.tick = .12; showFloor(String(Math.floor(Math.random() * 10 ** Math.min(9, ride.to.length)))); }
  if (!ride.swapped && ride.t > 2.2) { // every elevator is the same inside, so the new floor can be put around you while you stand in it
    const [vx, vz] = lift.v, x = me.x - lift.c.ox - lift.cx, z = me.z - lift.c.oz - lift.cz, to = ride.to;
    enter(to, [x * vz - z * vx, x * vx + z * vz, me.yaw - Math.atan2(vx, vz)]); ride.swapped = true;
  }
  if (ride.t > 4.8) { ride = null; tone(1047, 1.4, .16); tone(784, 1.8, .14, .35); const here = liftHere(); here.open = true; share('d:' + here.key, 1); say(`Floor ${seedText}. ${ODD[rule]?.[1] || ''}`, rule ? 6 : 3); }
}
// ---------- the way out ----------
function leaveFloor() {
  const m = Math.floor(spent / 60), s = String(Math.floor(spent % 60)).padStart(2, '0'), was = seedText; leaving = true; escaped++;
  thud(1100, .08, .4); [392, 523, 659, 784, 1047].forEach((f, k) => tone(f, 2.2, .1, k * .16)); $('white').className = 'on';
  setTimeout(() => {
    enter(Gen.floorAfter(was)); leaving = false; $('white').className = '';
    say(`You found the way out of floor ${was} in ${m}:${s}. It leads to floor ${seedText}. ${ODD[rule][1]}`, 10);
  }, 1800);
}
function rearrange(now) { // on some floors, every so often, the lights go out and the halls are somewhere else when they return
  const t = Date.now() / 1000 / TURN, next = clockTurn();
  if (1 - t % 1 < 4 / TURN && warned === next) { warned = next + 1; rumble(5); say('The building is about to change its mind.', 4); }
  if (next !== turn && !ride && !leaving) { turn = next; warned = next; outUntil = now + 1500; thud(120, .9, .6); }
  const x = here(me.x), z = here(me.z); if (now > outUntil - 300 && [...chunks.values()].some(c => Math.abs(c.cx - x) < 2 && Math.abs(c.cz - z) < 2 && c.turn !== turnOf(c.key))) outUntil = now + 300; // not until it has finished around you
}
const chunkAt = (x, z) => chunks.get(ck(here(x), here(z)));
const cellOf = (c, x, z) => Math.floor((z - c.oz) / S) * N + Math.floor((x - c.ox) / S);
const regionAt = (x, z) => { const c = chunkAt(x, z); return c ? c.cells[cellOf(c, x, z)] : 0; };
// ---------- rooms that do not make sense ----------
const { SKY, ENDLESS, SHAFT, SHRINK, WATCH } = Gen, told = new Set();
const ENTER = { [SKY]: 'There is no floor here. It is holding you anyway.', [SHAFT]: 'It is the same room, all the way down. Try not to wave.', [WATCH]: 'You were expected.' };
function roomAt(x, z) { // the room, its chunk, the way in from its door, and how deep into it this is
  const c = chunkAt(x, z), q = c?.rooms[c.cells[cellOf(c, x, z)] - 2]; if (!q?.door) return null;
  const d = q.door[2], long = (d < 2 ? q.w : q.h) * S, at = d < 2 ? x - c.ox - q.x * S : z - c.oz - q.z * S;
  return { c, q, v: [[1, 0], [-1, 0], [0, 1], [0, -1]][d], long, deep: d % 2 ? long - at : at };
}
const shrinkAt = (x, z) => { const r = roomAt(x, z); return r?.q.kind === SHRINK ? 1 - .7 * Math.max(0, Math.min(1, (r.deep - 1) / (r.long - 2))) : 1; };
function strange(now) { // what to say, and chairs that turn when nobody is looking
  const r = roomAt(me.x, me.z), id = r && r.c.key + r.q.kind;
  if (r && ENTER[r.q.kind] && r.deep > .8 && !told.has(id)) { told.add(id); say(ENTER[r.q.kind], 5); }
  if (r?.q.kind === SHRINK && r.deep > r.long * .7 && !told.has(id)) { told.add(id); say('Nothing in here has grown. Look at your hands.', 5); }
  if (gust) gust.gain.setTargetAtTime(r?.q.kind === SKY ? .11 : r?.q.kind === SHAFT ? .04 : 0, audio.currentTime, .5);
  const edge = Math.cos(Math.atan(.58 * innerWidth / innerHeight) + .15), sy = Math.sin(me.yaw), cy = Math.cos(me.yaw); if (Math.abs(me.pitch) > .7) return; // looking down, you see all round you
  for (const c of chunks.values()) for (const i of c.items) if (i.t === 'watcher') {
    const dx = i.x + c.ox - me.x, dz = i.z + c.oz - me.z, d = Math.hypot(dx, dz), seen = c.regs?.[c.cells[cellOf(c, i.x + c.ox, i.z + c.oz)]] && (-dx * sy - dz * cy) / d > edge; if (seen && i.w !== undefined) continue;
    const w = Math.atan2(dx, dz), turned = Math.abs(Math.sin((w - (i.w ?? w)) / 2)); if (turned < .12 && i.w !== undefined) continue; i.w = w;
    if (r?.c === c && d < 7 && now > creak) { creak = now + 1400; thud(520, .16, .16, 9, 'bandpass'); }
  }
}
let gust = null, creak = 0;
function walk(mx, mz) { // one step; gives the distance you seem to have gone
  let slid = 0;
  const r = roomAt(me.x, me.z), kind = r?.q.kind, [vx, vz] = r?.v || [0, 0], slip = (x, z) => {
    slid += Math.hypot(x, z);
    const was = Math.hypot(...r.c.drift); r.c.drift[0] += x; r.c.drift[1] += z; const is = Math.hypot(...r.c.drift);
    if (kind === ENDLESS && Math.floor((was + 8) / 20) < Math.floor((is + 8) / 20)) say(r.q.card && !levelled.has(r.q.card.key) ? 'The key card is no closer. Perhaps it does not like being looked at.' : 'You have been walking for some time. Turn around.', 6);
  };
  if (kind === ENDLESS) { // go in as far as you like while you look where you are going: the hall moves, you do not. With your back to it, you do.
    const deep = mx * vx + mz * vz; if (deep > 0 && r.deep > 2.6 && -Math.sin(me.yaw) * vx - Math.cos(me.yaw) * vz > 0) { mx -= vx * deep; mz -= vz * deep; slip(vx * deep, vz * deep); }
  }
  const x = me.x + mx, z = me.z + mz, ox = me.x, oz = me.z;
  if (!hits(x, me.z)) me.x = x; else if (kind === SKY) slip(mx, 0); // nothing there to show that you have stopped
  if (!hits(me.x, z)) me.z = z; else if (kind === SKY) slip(0, mz);
  return slid + Math.hypot(me.x - ox, me.z - oz);
}
function lightAt(x, z) {
  const c = chunkAt(x, z); if (!c) return [.5, .5, .5];
  const i = cellOf(c, x, z), k = c.lv[c.cells[i]];
  return [c.glow[i * 3] * k, c.glow[i * 3 + 1] * k, c.glow[i * 3 + 2] * k];
}
function solidsNear(x, z) { // [box, chunk] for every chunk within a metre, closed doors included
  const out = [], near = new Set([chunkAt(x - 1, z - 1), chunkAt(x + 1, z - 1), chunkAt(x - 1, z + 1), chunkAt(x + 1, z + 1)]);
  for (const c of near) {
    if (!c) continue;
    const lx = x - c.ox, lz = z - c.oz, close = b => lx > b.x0 - 1 && lx < b.x1 + 1 && lz > b.z0 - 1 && lz < b.z1 + 1;
    for (const b of c.solids) if (close(b)) out.push([b, c]);
    for (const i of c.items) if (i.solid && i.a < (i.t === 'lift' ? .8 : .25) && close(i.solid)) out.push([i.solid, c, i]);
  }
  return out;
}

// ---------- sound ----------
let audio, master, noise, nextRing = 0;
function startAudio() {
  if (audio) return audio.resume();
  audio = new AudioContext(); master = audio.createGain(); master.gain.value = .5; master.connect(audio.destination);
  noise = audio.createBuffer(1, audio.sampleRate, audio.sampleRate);
  const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  // an echo for long hard corridors
  const room = audio.createConvolver(), tail = audio.createBuffer(2, audio.sampleRate * 1.4, audio.sampleRate), wet = audio.createGain();
  for (let ch = 0; ch < 2; ch++) { const t = tail.getChannelData(ch); for (let i = 0; i < t.length; i++) t[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / t.length, 4); }
  room.buffer = tail; wet.gain.value = .35; master.connect(room).connect(wet).connect(audio.destination);
  const hum = (node, gain) => { const g = audio.createGain(); g.gain.value = gain; node.connect(g).connect(audio.destination); };
  [[60, .022], [120, .012], [241, .003]].forEach(([f, g]) => { const o = audio.createOscillator(); o.frequency.value = f; o.start(); hum(o, g); });
  const air = audio.createBufferSource(), low = audio.createBiquadFilter(); air.buffer = noise; air.loop = true; low.frequency.value = 260; air.connect(low); air.start(); hum(low, .03);
  const wind = audio.createBufferSource(), soft = audio.createBiquadFilter(); gust = audio.createGain(); wind.buffer = noise; wind.loop = true; wind.playbackRate.value = .6; soft.frequency.value = 420; gust.gain.value = 0; wind.connect(soft).connect(gust).connect(audio.destination); wind.start();
  startMusic();
}
function thud(freq, dur, gain, q = 1, type = 'lowpass') { // shaped noise: steps, clicks, latches
  const s = audio.createBufferSource(), f = audio.createBiquadFilter(), g = audio.createGain(), t = audio.currentTime;
  s.buffer = noise; f.type = type; f.Q.value = q; f.frequency.value = freq; g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(.001, t + dur);
  s.connect(f).connect(g).connect(master); s.start(t, Math.random() * .4, dur);
}
function tone(freq, dur, gain, at = 0, type = 'sine') {
  const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + at; o.type = type; o.frequency.value = freq;
  g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(.001, t + dur); o.connect(g).connect(master); o.start(t); o.stop(t + dur);
}
function rumble(secs) { // the elevator's motor, starting and stopping
  const t = audio.currentTime, g = audio.createGain(), f = audio.createBiquadFilter(), s = audio.createBufferSource(), o = audio.createOscillator();
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.3, t + .7); g.gain.setValueAtTime(.3, t + secs - .9); g.gain.linearRampToValueAtTime(0, t + secs);
  f.frequency.value = 170; s.buffer = noise; s.loop = true; o.type = 'sawtooth'; o.frequency.setValueAtTime(34, t); o.frequency.linearRampToValueAtTime(52, t + 1.2); o.frequency.setValueAtTime(52, t + secs - 1.2); o.frequency.linearRampToValueAtTime(30, t + secs);
  s.connect(f); o.connect(f); f.connect(g).connect(master); for (const n of [s, o]) { n.start(t); n.stop(t + secs); }
}
function ring(p, wait = 0) { // an electric bell, heard from where the phone stands
  const dx = p.x - me.x, dz = p.z - me.z, c = Math.cos(me.yaw), s = Math.sin(me.yaw), t = audio.currentTime + wait;
  const pan = new PannerNode(audio, { panningModel: 'HRTF', refDistance: 4, rolloffFactor: 1.3, positionX: dx * c - dz * s, positionZ: dx * s + dz * c }), g = audio.createGain();
  g.gain.value = 0;
  for (const at of [0, .6]) for (let i = 0; i < 9; i++) { g.gain.setValueAtTime(.14, t + at + i * .045); g.gain.exponentialRampToValueAtTime(.02, t + at + i * .045 + .04); }
  g.gain.setValueAtTime(0, t + 1.05);
  for (const f of [1180, 1490]) { const o = audio.createOscillator(); o.type = 'triangle'; o.frequency.value = f; o.connect(g); o.start(t); o.stop(t + 1.1); }
  g.connect(pan).connect(master);
}

// ---------- music: made up as you walk, its tune and key drawn from the seed and the department ----------
let score, wobble, motif, nextPhrase = 0, phrase = 0, musicOn = true;
const MUSIC = .55, hz = n => 55 * Math.pow(2, n / 12);
function startMusic() {
  score = audio.createGain(); score.gain.value = musicOn ? MUSIC : 0;
  const hall = audio.createConvolver(), tail = audio.createBuffer(2, audio.sampleRate * 5, audio.sampleRate), wet = audio.createGain();
  for (let ch = 0; ch < 2; ch++) { const t = tail.getChannelData(ch); let low = 0; for (let i = 0; i < t.length; i++) t[i] = (low += (Math.random() * 2 - 1 - low) * .25) * Math.pow(1 - i / t.length, 3); }
  hall.buffer = tail; wet.gain.value = .8; score.connect(audio.destination); score.connect(hall).connect(wet).connect(audio.destination);
  const lfo = audio.createOscillator(); wobble = audio.createGain(); lfo.frequency.value = .17; wobble.gain.value = 9; lfo.connect(wobble); lfo.start(); // a worn tape, in cents
}
function voice(type, freq, cents, at, rise, dur, gain, out) {
  const o = audio.createOscillator(), g = audio.createGain(); o.type = type; o.frequency.value = freq; o.detune.value = cents; wobble.connect(o.detune);
  g.gain.setValueAtTime(.0001, at); g.gain.linearRampToValueAtTime(gain, at + rise); g.gain.setTargetAtTime(0, at + rise + (dur - rise) * .4, (dur - rise) / 6);
  o.connect(g).connect(out); o.start(at); o.stop(at + dur); o.onended = () => wobble.disconnect(o.detune);
}
function playPhrase() {
  const r = Gen.rng(hash(seed, 21)), scale = [0, 2, 3, 6, 7, 10, 11], t = audio.currentTime + .1, key = [0, 3, -2, 5, 1][chunkAt(me.x, me.z).dept.length % 5];
  motif ||= Array.from({ length: 5 }, () => [scale[Math.floor(r() * 7)] + (r() < .3 ? 12 : 0), .8 + Math.floor(r() * 3) * .6]);
  const chord = [[0, 7, 15, 18], [-4, 8, 15, 19], [1, 8, 13, 20], [-2, 5, 14, 17]][(phrase + hash(seed, 22, phrase >> 2)) % 4], soft = audio.createBiquadFilter();
  soft.frequency.setValueAtTime(260, t); soft.frequency.linearRampToValueAtTime(620, t + 8); soft.frequency.linearRampToValueAtTime(300, t + 22); soft.connect(score);
  chord.forEach((n, i) => { for (const cents of [-8, 7]) voice(i ? 'sawtooth' : 'triangle', hz(n + key + (i ? 12 : 0)), cents + i, t + i * .7, 5, 25, i ? .028 : .09, soft); });
  if (phrase % 4 !== 3) { // bells: the same five notes, some forgotten, and the last one slightly wrong
    const notes = phrase % 3 === 2 ? [...motif].reverse() : motif; let at = t + 3;
    notes.forEach(([n, gap], i) => {
      if (Math.random() > .28) for (const [k, g, d] of [[1, .07, 5], [2.76, .02, 2.6], [5.4, .007, 1.2]]) voice('sine', hz(n + key + 36) * k, i === 4 ? -38 : 0, at, .012, d, g, score);
      at += gap;
    });
  } else voice('sine', hz(key - 12), 0, t + 4, 6, 15, .16, score); // now and then, only something large breathing below
  phrase++; nextPhrase = t + 14;
}
function toggleMusic() { musicOn = !musicOn; score.gain.setTargetAtTime(musicOn ? MUSIC : 0, audio.currentTime, .4); say(musicOn ? 'The music resumes. It had not stopped.' : 'The music stops. The building continues.', 3); }

// ---------- words ----------
const WHO = ['Good morning. This is upstairs.', 'Please do not give your name.', 'You are speaking to a recording of you.', 'Thank you for holding.', 'This call was placed in advance.', 'Is this the other office?'];
const WHAT = ['The chair has been counted again and there is one more of it', 'Your lunch has been taken on your behalf', 'Someone has returned your umbrella, dry', 'The carpet remembers the meeting differently', 'We found the corridor you reported missing', 'Your replacement speaks very highly of you', 'The clocks have agreed on a time'];
const THEN = ['Kindly keep walking.', 'No action is required, and it is overdue.', 'Please act surprised.', 'We will ring again from the next room.', 'You may feel proud for up to one minute.', 'Do not turn this into a conversation.'];
const MEMOS = [
  'MEMO: The plant on this floor is to be addressed as a colleague until further notice.', 'MEMO: Will whoever is finishing my sentences please',
  'MEMO: Tuesday has been moved. If you find it, do not open it.', 'MEMO: Lost: one shadow, medium. Reward: the same shadow.',
  'MEMO: The echo in the east corridor has been promoted. Congratulate it quietly.', 'MEMO: You wrote this. You asked us to remind you that you wrote this.',
  'MEMO: The door count is final. Please stop counting doors.', 'MEMO: A birthday was observed. It was nobody’s. There is cake.', 'MEMO: Staff may look at the pool. The pool may not be told.',
];
const SIT = ['You sit. Somewhere, a form is completed.', 'The chair was already warm.', 'It is the correct height. It is always the correct height.', 'You rest. This has been noted, warmly.'];
const LOCKED = ['Locked. Something on the other side stops typing.', 'Locked. The handle is warm.', 'Locked. It was never really a door.', 'Locked, and politely so.'];
const CAKE = ['It tastes of somebody else’s childhood.', 'The slice you took is still there.', 'Happy birthday. It is not your birthday.'];
const DRINK = ['The water tastes of Wednesday.', 'Cold. Correct.', 'You feel hydrated and slightly observed.'];
let sayUntil = 0;
const say = (text, secs) => { $('say').textContent = text; sayUntil = performance.now() + secs * 1000; };
const pick = (list, key) => list[hash(seed, ...numbers(key)) % list.length];

// ---------- using things ----------
const USE = { // radius of the target, lowest and highest point (0, 0: just where it lies), what E will do
  phone: [.22, .8, 1.05, i => answered.has(i.key) ? '' : 'Answer'], door: [.5, .2, 2, i => i.open ? 'Close' : 'Open'],
  locked: [.45, .2, 2, () => 'Try the handle'], switch: [.1, 1.15, 1.25, () => 'Light switch'],
  terminal: [.24, .85, 1.1, i => levelled.has(i.key) ? '' : 'Level the day'], memo: [.13, 0, 0, () => 'Read'],
  cooler: [.22, .3, 1.3, () => 'Have some water'], chair: [.28, .4, .8, i => [...others.values()].some(p => p.sits && Math.hypot(p.x - i.x - i.c.ox, p.z - i.z - i.c.oz) < .5) ? '' : 'Sit down'], prop: [.1, 0, 0, i => i.by ? '' : 'Pick up the ' + PROPS[i.kind]],
  card: [.22, 0, 0, i => levelled.has(i.key) ? '' : `Take the ${COLOURS[i.n]} key card`], exit: [.5, .2, 2, () => leaving ? '' : found() < 3 ? 'Try the way out' : 'Leave this floor'], cake: [.25, 0, 0, () => 'Have some cake'], watcher: [.28, .4, .9, () => 'Sit down'],
  lift: [.5, .2, 2, i => i.open || ride || liftHere() ? '' : 'Call the elevator'],
  button: [.034, 0, 0, i => ride || !liftHere() ? '' : i.k === 'GO' ? (typed && typed !== seedText ? 'Go to floor ' + typed : liftHere().open ? 'Close the doors' : 'Open the doors') : i.k === 'ANY' ? 'Any floor at all' : i.k === '⌫' ? 'Take one back' : i.k],
};
const forward = () => { const c = Math.cos(me.pitch); return [-Math.sin(me.yaw) * c, Math.sin(me.pitch), -Math.cos(me.yaw) * c]; };
function wallBetween(x, z, skip) { // is a wall or closed door in the way?
  const n = Math.ceil(Math.hypot(x - me.x, z - me.z) / .06), near = [...solidsNear(me.x, me.z), ...solidsNear(x, z)].filter(([b]) => b.wall && b !== skip);
  for (let i = 1; i < n; i++) {
    const px = me.x + (x - me.x) * i / n, pz = me.z + (z - me.z) * i / n;
    for (const [b, c] of near) if (px > b.x0 + c.ox && px < b.x1 + c.ox && pz > b.z0 + c.oz && pz < b.z1 + c.oz) return true;
  }
  return false;
}
function findAim() {
  const f = forward(), fh = Math.hypot(f[0], f[2]) || 1e-6; let best = null, score = 0;
  const test = (i, x, z, y) => {
    const dx = x - me.x, dz = z - me.z, flat = Math.hypot(dx, dz); if (flat > 2.1 || ((i.t === 'switch' || i.t === 'button') && dx * i.v[0] + dz * i.v[1] > 0)) return; // a switch works only from its own side of the wall
    const [r, y0, y1, label] = USE[i.t], text = label(i); if (!text) return;
    const dy = (y1 ? Math.max(y0, Math.min(y1, eye + f[1] / fh * flat)) : y) - eye, d = Math.hypot(flat, dy) || .01;
    const off = Math.acos(Math.min(1, (dx * f[0] + dy * f[1] + dz * f[2]) / d)), room = Math.atan(r / d) + .05; if (off > room || d > 2.4) return;
    const s = (1 - off / room) * .5 + .3 / (r + .3) + .4 / (d + 1); // centred, small and close things win
    // things fixed to a wall sit inside its thickness, so look from just in front of them
    const k = ['door', 'locked', 'switch', 'lift', 'button', 'exit'].includes(i.t) ? Math.max(0, 1 - .15 / (flat || 1)) : 1;
    if (s > score && !wallBetween(me.x + dx * k, me.z + dz * k, i.solid)) { score = s; best = { i, text, x, z }; }
  };
  for (const c of chunks.values()) if (Math.abs(c.ox + SIZE / 2 - me.x) < SIZE / 2 + 3 && Math.abs(c.oz + SIZE / 2 - me.z) < SIZE / 2 + 3) for (const i of c.items) test(i, i.x + c.ox, i.z + c.oz, i.y);
  for (const p of props.values()) test(p, p.x, p.z, p.y + .05);
  return best;
}
function use() {
  if (held) return release(0);
  if (seat) return stand();
  if (!aim) return;
  const { i, x, z } = aim;
  if (i.t === 'prop') { held = i; i.v = null; i.roll = 0; thud(900, .06, .15); }
  else if (i.t === 'phone') {
    const k = hash(seed, ...numbers(i.key)); answered.add(i.key); calls++; share('p:' + i.key, 1); call = { i, until: performance.now() + 9000 }; thud(1800, .05, .3);
    say(`${WHO[k % WHO.length]} ${WHAT[(k >>> 8) % WHAT.length]}. ${THEN[(k >>> 16) % THEN.length]}`, 9);
  } else if (i.t === 'door') {
    if (i.open && Math.hypot(x - me.x, z - me.z) < .75) return say('You are standing in it.', 2);
    i.open = !i.open; doorState.set(i.key, i.open); share('d:' + i.key, +i.open); thud(1400, .05, .3); if (i.open) thud(300, .5, .06, 6, 'bandpass');
  } else if (i.t === 'button') press(i.k);
  else if (i.t === 'lift') { i.open = true; share('d:' + i.key, 1); thud(1900, .05, .35); tone(1047, 1.2, .12, .2); }
  else if (i.t === 'locked') { thud(1100, .06, .35); setTimeout(() => thud(1000, .06, .3), 120); say(pick(LOCKED, i.key), 4); }
  else if (i.t === 'switch') { const k = i.c.key + ',' + i.reg; if (!dark.delete(k)) dark.add(k); share('l:' + k, +dark.has(k)); thud(2600, .03, .4); }
  else if (i.t === 'card') {
    levelled.add(i.key); share('t:' + i.key, 1); [659, 880, 1319].forEach((f, k) => tone(f, .7, .12, k * .1)); const n = found();
    say(n < 3 ? `The ${COLOURS[i.n]} key card. ${3 - n} to go.` : 'That is all three. Now find the way out.', 6);
  } else if (i.t === 'exit') { if (found() === 3) leaveFloor(); else { thud(1100, .06, .35); tone(180, .35, .12, .1, 'square'); say(`It wants three key cards. ${found() ? `It has ${found()}.` : 'You have none.'}`, 5); } }
  else if (i.t === 'watcher') say('It would rather you stood.', 3);
  else if (i.t === 'cake') { thud(500, .12, .2); say(CAKE[drinks++ % CAKE.length], 4); }
  else if (i.t === 'memo') { thud(5000, .18, .1, 1, 'highpass'); say(pick(MEMOS, i.key), 8); }
  else if (i.t === 'cooler') { for (let k = 0; k < 4; k++) tone(170 + k * 45 + Math.random() * 30, .14, .16, k * .16); say(DRINK[drinks++ % DRINK.length], 4); }
  else if (i.t === 'chair') { seat = { x: me.x, z: me.z }; me.x = x; me.z = z; me.yaw = i.yaw || 0; me.pitch = 0; thud(240, .2, .35); say(pick(SIT, i.key), 4); }
  else if (i.t === 'terminal') openTerminal(i);
}
function stand() { me.x = seat.x; me.z = seat.z; seat = null; thud(300, .12, .2); }
function release(speed) {
  const p = held, f = forward(); held = null;
  if (inside(p.x, p.y, p.z) || wallBetween(p.x, p.z)) { p.x = me.x; p.z = me.z; p.y = Math.max(p.y, .9); } // never let go of it inside something
  p.v = [f[0] * speed, f[1] * speed + (speed ? 1.2 : 0), f[2] * speed]; p.bounced = 0; p.mine = true; sent = ''; nextSend = 0; sendPlace(performance.now()); shareThing(p);
}
function inside(x, y, z) {
  if (y < 0 || y > H - .1) return true;
  return solidsNear(x, z).some(([b, c]) => y < b.y1 && x > b.x0 + c.ox - .04 && x < b.x1 + c.ox + .04 && z > b.z0 + c.oz - .04 && z < b.z1 + c.oz + .04);
}
function fly(p, dt) { // gravity and bounces, one axis at a time
  for (let n = 0; n < 3 && p.v; n++) {
    const c = chunkAt(p.x, p.z), h = dt / 3, v = p.v; if (!c) return;
    v[1] -= (rule === 'float' ? 1.3 : 9.8) * h;
    ['x', 'y', 'z'].forEach((axis, k) => {
      const was = p[axis]; p[axis] += v[k] * h; if (!inside(p.x, p.y, p.z)) return;
      p[axis] = was; const hit = Math.abs(v[k]); v[k] *= -.35;
      if (k === 1) { v[0] *= .7; v[2] *= .7; if (hit < .8) v[1] = 0; }
      if (hit > 1 && p.bounced++ < 6) thud(p.kind === 4 ? 2500 : 700, .07, Math.min(.4, hit * .07));
    });
    p.roll += Math.hypot(v[0], v[2]) * h * 5;
    for (const b of c.bins) if (p.y < .3 && Math.hypot(b.x + c.ox - p.x, b.z + c.oz - p.z) < .16) {
      p.x = b.x + c.ox; p.z = b.z + c.oz; p.y = .02; p.v = null; tone(880, .3, .15); tone(1320, .5, .12, .12); if (p.mine) { say('Filed.', 2); shareThing(p); } return;
    }
    if (Math.hypot(...v) < .12 && inside(p.x, p.y - .02, p.z)) { p.v = null; p.roll = 0; if (p.mine) shareThing(p); } // where it really came to rest
  }
}

// ---------- the terminal: level the day, one hour at a time ----------
function openTerminal(i) {
  const r = Gen.rng(hash(seed, 3, ...numbers(i.key)));
  term = { i, at: 4, h: Array.from({ length: 9 }, () => Math.floor(r() * 7) - 3), slip: 5 }; term.h[0] ||= 2;
  keys.clear(); thud(2200, .04, .3); showTerminal();
}
function showTerminal() {
  const rows = [];
  for (let y = 3; y >= -3; y--) rows.push(term.h.map((h, k) => h === y ? (k === term.at ? '[██]' : ' ██ ') : y === 0 ? ' ·· ' : k === term.at ? ' :: ' : '    ').join(' '));
  $('term').hidden = false;
  $('term').textContent = `HARROW & LULL     ${term.i.c.dept.toUpperCase()}\nThe day is uneven. Please level it.\n\n${rows.join('\n')}\n\n${term.h.map((_, k) => ` ${String(k + 9).padStart(2, '0')} `).join(' ')}\n\nA D  choose an hour\nW S  raise or lower it\nE    walk away from the day`;
}
function closeTerminal() { term = null; $('term').hidden = true; }
function termKey(code) {
  if (code === 'KeyE') return closeTerminal();
  const move = { KeyA: [-1, 0], ArrowLeft: [-1, 0], KeyD: [1, 0], ArrowRight: [1, 0], KeyW: [0, 1], ArrowUp: [0, 1], KeyS: [0, -1], ArrowDown: [0, -1] }[code];
  if (!move) return;
  term.at = (term.at + move[0] + 9) % 9; term.h[term.at] = Math.max(-3, Math.min(3, term.h[term.at] + move[1]));
  tone(move[1] ? 440 + term.h[term.at] * 60 : 300, .06, .1, 0, 'square');
  if (term.h.some(h => h)) return showTerminal();
  levelled.add(term.i.key); days++; share('t:' + term.i.key, 1); closeTerminal(); [523, 659, 784].forEach((f, k) => tone(f, .5, .12, k * .13));
  say('The day is level. Nobody will notice, which is how they will know.', 6);
}

// ---------- controls ----------
const keys = new Set(); let playing = false;
const calm = matchMedia('(prefers-reduced-motion: reduce)');
function pause() { playing = false; keys.clear(); closeTerminal(); $('menu').hidden = false; audio?.suspend(); if (document.pointerLockElement) document.exitPointerLock(); }
async function lock() { try { await canvas.requestPointerLock(); } catch { /* arrow keys still turn the view */ } }
const randomSeed = () => String(1 + Math.floor(Math.random() * 999999));
$('form').onsubmit = e => {
  e.preventDefault();
  document.activeElement.blur(); $('menu').hidden = true; playing = true; startAudio(); lock(); connect();
};
document.addEventListener('pointerlockchange', () => { if (!document.pointerLockElement && playing) pause(); });
canvas.addEventListener('webglcontextlost', () => { pause(); $('form').textContent = 'The graphics card has stopped drawing. Wait two minutes, then refresh this page.'; }); // browsers refuse to draw again any sooner
canvas.onclick = () => {
  if (!playing || term) return;
  if (!document.pointerLockElement) lock(); else if (held) release(7); else use();
};
addEventListener('mousemove', e => { if (playing && !term && document.pointerLockElement) look(e.movementX * .0021, e.movementY * .0021); });
function look(x, y) { me.yaw -= x; me.pitch = Math.max(-1.45, Math.min(1.45, me.pitch - y)); }
addEventListener('keydown', e => {
  if (!playing) return;
  if (e.code === 'Escape') return pause();
  if (e.code.startsWith('Arrow') || e.code === 'Space') e.preventDefault();
  if (term) return termKey(e.code);
  if (e.code === 'KeyE') { if (!e.repeat) use(); return; }
  const digit = /^(?:Digit|Numpad)(\d)$/.exec(e.code); // the keyboard works the elevator buttons too
  if (digit || ['Backspace', 'Enter', 'NumpadEnter'].includes(e.code)) { if (!e.repeat) press(digit ? digit[1] : e.code === 'Backspace' ? '⌫' : 'GO'); return; }
  if (e.code === 'KeyM') { if (!e.repeat) toggleMusic(); return; }
  if (e.code === 'KeyF') { if (held) release(7); return; }
  keys.add(e.code);
});
addEventListener('keyup', e => keys.delete(e.code));
addEventListener('blur', () => { if (playing) pause(); });

const R = .3; // player radius, also in test.js
function hits(x, z) {
  if (!chunkAt(x, z)) return true; // not built yet
  const touch = (b, c, x, z) => Math.hypot(Math.max(b.x0 + c.ox - x, 0, x - c.ox - b.x1), Math.max(b.z0 + c.oz - z, 0, z - c.oz - b.z1)) < R;
  return solidsNear(x, z).some(([b, c, door]) => touch(b, c, x, z) && !(door && touch(b, c, me.x, me.z))); // if somebody shuts a door on you, you can still step out of it
}

// ---------- frame ----------
let last = 0, walked = 0, swing = 0, scale = 1, slow = 0;
function update(dt, now) {
  const k = (...c) => c.some(x => keys.has(x)) ? 1 : 0;
  look((k('ArrowRight') - k('ArrowLeft')) * dt * 2, (k('ArrowDown') - k('ArrowUp')) * dt * 1.5);
  const f = k('KeyW') - k('KeyS'), r = k('KeyD') - k('KeyA');
  if ((f || r) && seat) stand();
  if (f || r) {
    const v = (k('ShiftLeft', 'ShiftRight') ? 4.8 : 2.5) * (rule === 'small' ? .6 : 1) * (.35 + .65 * shrinkAt(me.x, me.z)) * dt / Math.hypot(f, r), s = Math.sin(me.yaw), c = Math.cos(me.yaw);
    const before = Math.floor(walked / .8); walked += walk((r * c - f * s) * v, -(f * c + r * s) * v);
    if (Math.floor(walked / .8) > before && !up) {
      const reg = regionAt(me.x, me.z), kind = reg > 1 && chunkAt(me.x, me.z).rooms[reg - 2].kind;
      if (kind === SKY); else if (kind === SHAFT) tone(1900 + Math.random() * 200, .09, .05); // nothing underfoot; glass
      else if (reg > 1 && ![3, 6, 8, Gen.UPSIDE, ENDLESS].includes(kind)) thud(260, .1, .22); // carpet
      else { thud(1500 + Math.random() * 500, .05, .13); thud(320, .1, .22); }
    }
    swing = Math.min(1, swing + dt * 5);
  } else swing = Math.max(0, swing - dt * 5);
  if (!seat) for (const p of others.values()) { // two people cannot quite stand in one place: you are eased apart
    const dx = me.x - p.x, dz = me.z - p.z, d = Math.hypot(dx, dz), push = (.6 - d) * dt * 5; if (!p.at || push <= 0) continue;
    const x = me.x + (d ? dx / d : 1) * push, z = me.z + (d ? dz / d : 0) * push; if (!hits(x, me.z)) me.x = x; if (!hits(me.x, z)) me.z = z;
  }
  tall += ((seat ? 1.15 : 1.62) * Math.max(.25, (rule === 'small' ? .36 : 1) * shrinkAt(me.x, me.z)) - tall) * Math.min(1, dt * 7);
  if (rule === 'float' && k('Space') && !up && !seat) { rise = 1.85; thud(300, .15, .2); }
  if (up || rise) { rise -= 1.6 * dt; up += rise * dt; if (up > .98) { up = .98; rise = Math.min(rise, 0); } if (up <= 0 || seat) { up = rise = 0; thud(240, .15, .25); } } // up to the ceiling, slowly
  eye = tall + up; spent += dt;
  if (rule === 'shift') rearrange(now);
  strange(now);

  for (const c of chunks.values()) {
    for (const i of c.items) if (i.solid && i.a !== +i.open) { i.a = i.open ? Math.min(1, i.a + dt * 1.6) : Math.max(0, i.a - dt * 1.9); if (!i.a) thud(180, .18, .5); }
    for (let q = 1; q < 12; q++) {
      const tired = q === c.flicker && !calm.matches && Math.sin(now * .0011) + Math.sin(now * .0037) > 1.5 ? .85 + .15 * Math.sin(now * .015) : 1; // one room per few chunks, gently
      c.lv[q] += (Math.min(lit(c, q), tired) - c.lv[q]) * Math.min(1, dt * 18);
    }
  }
  if (ride) travel(dt);
  if (held) {
    const d = forward(), s = Math.sin(me.yaw), c = Math.cos(me.yaw); let reach = .6;
    while (reach > .2 && wallBetween(me.x + d[0] * (reach + .1), me.z + d[2] * (reach + .1))) reach -= .1;
    held.x = me.x + d[0] * reach + c * .2; held.z = me.z + d[2] * reach - s * .2; held.y = Math.max(.02, eye - .27 + d[1] * reach); held.yaw = me.yaw + .4;
  }
  for (const p of props.values()) if (p.v) fly(p, dt);
  if (term && !calm.matches && (term.slip -= dt) < 0) {
    term.slip = 5; const q = Math.floor(Math.random() * 9);
    if (q !== term.at) { term.h[q] = Math.max(-3, Math.min(3, term.h[q] + (Math.random() < .5 ? 1 : -1))); showTerminal(); }
  }
  if (call && now > call.until) { call = null; thud(1500, .06, .3); }

  if (audio.currentTime > nextPhrase) playPhrase();
  if (audio.currentTime > nextRing) {
    const bells = [];
    for (const c of chunks.values()) for (const i of c.items) if (i.t === 'phone' && !answered.has(i.key)) {
      const x = i.x + c.ox, z = i.z + c.oz, d = Math.hypot(x - me.x, z - me.z); if (d < 45) bells.push({ x, z, d });
    }
    bells.sort((a, b) => a.d - b.d);
    if (bells.length) { bells.slice(0, 5).forEach((b, n) => { if (!n || b.d < 9) ring(b, n * .37); }); nextRing = audio.currentTime + 3.2; }
  }

  aim = held || seat || term ? null : findAim();
  const hint = term ? '' : held ? 'E  put down    F  throw' : seat ? 'E  stand up' : aim ? 'E  ' + aim.text : '';
  if ($('hint').textContent !== hint) { $('hint').textContent = hint; $('dot').className = aim ? 'on' : ''; }
  if (now > sayUntil && $('say').textContent) $('say').textContent = '';
  const have = found(), far = Math.round(Math.min(...(have < 3 ? quest.cards.filter(q => !levelled.has(q.key)) : [quest.exit]).map(q => Math.hypot(q.x - me.x, q.z - me.z))));
  const hud = `Floor ${ride ? '...' : seedText}\n${chunkAt(me.x, me.z).dept}${rule ? '\n' + ODD[rule][0] : ''}\n\nKey cards: ${have} of 3\n${have < 3 ? 'Nearest card' : 'Way out'}: ${far} m${escaped ? '\nFloors escaped: ' + escaped : ''}\n\nCalls answered: ${calls}\nDays levelled: ${days}${others.size ? '\nWith you: ' + [...others.values()].slice(0, 5).map(p => p.name).join(', ') + (others.size > 5 ? ` and ${others.size - 5} more` : '') : ''}`;
  if ($('hud').textContent !== hud) $('hud').textContent = hud;
}
const spin = (yaw, roll = 0) => { const c = Math.cos(yaw), s = Math.sin(yaw), a = Math.cos(roll), b = Math.sin(roll); return [c, 0, -s, s * b, a, c * b, s * a, -b, c * a]; };
function draw(now) {
  const dpr = Math.min(devicePixelRatio, 1.5) * scale, view = eye + (calm.matches ? 0 : Math.sin(walked / .8 * Math.PI * 2) * .022 * swing + (ride?.t ? Math.sin(now * .045) * .004 * Math.min(1, ride.t, Math.max(0, 4.6 - ride.t)) : 0));
  const things = [], w = innerWidth, h = innerHeight, edge = Math.atan(.58 * w / h), sy = Math.sin(me.yaw), cy = Math.cos(me.yaw), home = chunkAt(me.x, me.z);
  const add = (model, x, y, z, rot, tint, far) => things.push({ mesh: models[model], off: [x - me.x, y - view, z - me.z], rot, tint, far });
  for (const c of chunks.values()) {
    const x = c.ox + SIZE / 2 - me.x, z = c.oz + SIZE / 2 - me.z, ahead = -x * sy - z * cy, side = Math.abs(x * cy - z * sy), far = Math.hypot(x, z) > SIZE * 1.5;
    c.regs = null;
    if (Math.abs(me.pitch) < .7 ? side * Math.cos(edge) - ahead * Math.sin(edge) > 23 : far) continue; // outside the view
    const regs = c.regs = [false, true];
    for (const i of c.items) if (i.solid && i.a > 0) regs[i.reg] = true; // a shut room cannot be seen
    if (c === home) regs[regionAt(me.x, me.z)] = true;
    regs[12] = c.rooms.some((q, i) => q.kind >= SKY && q.kind <= SHAFT && regs[i + 2]); c.lv[12] = c.lv[1]; // surfaces that are holes
    things.push({ mesh: c.mesh, off: [c.ox - me.x, -view, c.oz - me.z], lv: c.lv, drift: c.drift, regs, far });
    for (const i of c.items) {
      if (!i.solid && !['phone', 'card', 'exit', 'watcher'].includes(i.t)) continue;
      const ix = i.x + c.ox, iz = i.z + c.oz; if (Math.hypot(ix - me.x, iz - me.z) > 40) continue;
      if (i.t === 'lift') {
        const [x1, z1] = i.u, a = i.a * i.a * (3 - 2 * i.a) * .46, light = lightAt(i.cx + c.ox, i.cz + c.oz).map(v => v * .8);
        for (const s of [-1, 1]) add('leaf', i.hx + c.ox + x1 * s * (.276 + a), 0, i.hz + c.oz + z1 * s * (.276 + a), [x1, 0, z1, 0, 1, 0, -z1, 0, x1], light, far);
      } else if (i.t === 'door') {
        const a = i.a * i.a * (3 - 2 * i.a) * 2, ca = Math.cos(a), sa = Math.sin(a), X = i.u[0] * ca + i.v[0] * sa, Z = i.u[1] * ca + i.v[1] * sa;
        add(i.model, i.hx + c.ox, 0, i.hz + c.oz, [X, 0, Z, 0, 1, 0, -Z, 0, X], lightAt(ix - i.v[0], iz - i.v[1]), far);
      } else if (i.t === 'exit') {
        const face = Math.atan2(i.v[0], i.v[1]), rot = spin(face); add('sign', ix, 0, iz, rot, null, far); // untinted: it shines by itself
        for (const q of quest.cards) if (levelled.has(q.key)) add('card' + q.n, i.slot[0] + c.ox, 1.11 + q.n * .14, i.slot[1] + c.oz, rot, lightAt(ix + i.v[0], iz + i.v[1]), far);
      } else if (i.t === 'watcher') { if (regs[c.cells[cellOf(c, ix, iz)]]) add('watcher', ix, 0, iz, spin(i.w || 0), lightAt(ix, iz), far); }
      else if (i.t === 'card') { if (regs[c.cells[cellOf(c, ix, iz)]] && !levelled.has(i.key)) add('card' + i.n, ix, i.y + (calm.matches ? 0 : Math.sin(now * .002) * .015), iz, spin(calm.matches ? 0 : now * .001 % 6.2832), lightAt(ix, iz), far); }
      else if (regs[c.cells[cellOf(c, ix, iz)]]) {
        const rot = spin(i.yaw), light = lightAt(ix, iz), k = Math.cos(i.yaw); add('phone', ix, i.y, iz, rot, light, far);
        if (call?.i !== i) add('handset', ix, i.y + .1, iz - k * .035, rot, light, far);
        if (!answered.has(i.key)) add('lamp', ix + .09 * k, i.y + .07, iz + .09 * k, rot, light, far);
      }
    }
  }
  const people = [];
  for (const p of others.values()) {
    const dx = p.x - me.x, dz = p.z - me.z, far = Math.hypot(dx, dz), c = chunkAt(p.x, p.z);
    if (!p.at || !man.vao || far < .3 || far > 45 || -dx * sy - dz * cy < -1.5 || !c?.regs?.[c.cells[cellOf(c, p.x, p.z)]]) continue;
    const light = lightAt(p.x, p.z), [hx, hy, hz] = headOf(p);
    things.push({ mesh: man, off: [dx, p.up - view, dz], rot: spin(p.body).map(v => v * p.size), tint: light, regs: p.regs, bones: p.bones, dye: p.dye, cut: p.cut, far: far > SIZE });
    if (p.thing) { const [x, y, z] = pointOn(p, p.hand); add('prop' + p.kind, x, y - .03, z, spin(p.body + .4), light); }
    people.push({ far, size: p.size, head: [hx - me.x, hy - view, hz - me.z], feet: [dx, dz], tag: p.tag });
  }
  people.sort((a, b) => a.far - b.far);
  for (const p of props.values()) {
    if (p.by || Math.hypot(p.x - me.x, p.z - me.z) > 22) continue;
    const c = chunkAt(p.x, p.z); if (p === held || c?.regs?.[c.cells[cellOf(c, p.x, p.z)]]) add('prop' + p.kind, p.x, p.y, p.z, spin(p.yaw, p.roll), lightAt(p.x, p.z));
  }
  const gloom = home ? 1 - home.lv[1] : 0;
  R3.draw({ torch: rule === 'dark', gloom, things, people, beat: now / (calm.matches ? 12000 : 1000) % 3600, yaw: me.yaw, pitch: me.pitch, eye: view, time: now / 1000 % 3600, width: Math.max(2, Math.round(w * dpr)), height: Math.max(2, Math.round(h * dpr)) });
}
function frame(now) {
  const real = now - last, dt = Math.min(.05, real / 1000); last = now;
  if (playing) {
    update(dt, now); stream();
    if (real < 200) slow = slow * .97 + real * .03;
    if (slow > 26 && scale > .55) { scale -= .1; slow = 16; } // drop resolution rather than stutter
  }
  if (arrived) { moveOthers(dt, now); sendPlace(now); }
  draw(now); requestAnimationFrame(frame);
}
let first = ''; try { first = decodeURIComponent(location.hash.slice(1)).slice(0, 60); } catch { /* malformed link: use a random seed */ }
enter(first || '1', [Math.random() - .5, Math.random() * .8 - .25, -.42]); // everyone arrives in the same elevator
requestAnimationFrame(frame);
