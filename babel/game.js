const $ = id => document.getElementById(id), canvas = $('c'), calm = matchMedia('(prefers-reduced-motion: reduce)');

// ---------- what is remembered between visits: where you were, and the disks you kept ----------
const ints = (a, n) => Array.isArray(a) && a.length === n && a.every(Number.isInteger), nums = a => Array.isArray(a) && a.length === 3 && a.every(Number.isFinite);
let saved = {}; try { saved = JSON.parse(localStorage.getItem('babel')) || {}; } catch { /* nothing readable: start afresh */ }
const kept = new Map((Array.isArray(saved.kept) ? saved.kept : []).filter(id => ints(id, 6) && sounds.KINDS[id[5]]).map(id => [id.join(), id]));
let home = ints(saved.home, 3) ? saved.home : [0, 0, 0].map(() => Math.floor((Math.random() - .5) * 2e6));
let world = babel(home); const pen = makeRenderer(canvas);
const me = { p: saved.p, u: saved.u, f: saved.f, v: [0, 0, 0], pitch: 0, head: 1.2 };
if (!nums(me.p) || !nums(me.u) || !nums(me.f) || !world.free(me.p) || Math.abs(Math.hypot(...me.u) - 1) > .01 || Math.abs(dot(me.u, me.f)) > .01) Object.assign(me, { p: world.wake(), u: [0, 1, 0], f: [1, 0, 0] });
function save() {
  const c = world.cellOf(me.p);
  try { localStorage.setItem('babel', JSON.stringify({ home: world.abs(c), p: sub(me.p, mul(c, S)), u: me.u, f: me.f, turn: +$('turn').value, kept: [...kept.values()] })); return true; } catch { return false; }
}
if (Number.isFinite(saved.turn)) $('turn').value = saved.turn;
const keptIn = o => [...kept.values()].filter(id => id[0] === o.abs[0] && id[1] === o.abs[1] && id[2] === o.abs[2]).map(id => [id[3], id[4]]);

// ---------- sound ----------
let audio, dry, wet, wind;
const jobs = new Map(); let worker, job = 0;
try { worker = new Worker('sounds.js?v=1'); worker.onmessage = e => { jobs.get(e.data.job)?.(e.data.y); jobs.delete(e.data.job); }; } catch { /* opened from disk: work the sounds out here instead */ }
const made = new Map();
function buffer(id) {
  const key = id.join(); let b = made.get(key);
  if (!b) {
    b = new Promise(done => { if (worker) { jobs.set(++job, done); worker.postMessage({ job, id }); } else done(sounds.render(id)); }).then(y => { const a = audio.createBuffer(1, y.length, sounds.RATE); a.copyToChannel(y, 0); return a; });
    made.set(key, b); if (made.size > 40) made.delete(made.keys().next().value);
  }
  return b;
}
function startAudio() {
  if (audio) return audio.resume();
  audio = new AudioContext(); const squash = audio.createDynamicsCompressor(); squash.connect(audio.destination);
  dry = audio.createGain(); dry.connect(squash); wet = audio.createConvolver(); const back = audio.createGain(); back.gain.value = .35; wet.connect(back).connect(squash);
  const n = audio.sampleRate * 2.4, echo = audio.createBuffer(2, n, audio.sampleRate); for (const k of [0, 1]) { const y = echo.getChannelData(k); for (let i = 0; i < n; i++) y[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 3; } wet.buffer = echo;
  const hiss = audio.createBufferSource(); hiss.buffer = echo; hiss.loop = true; hiss.loopEnd = .8; const low = audio.createBiquadFilter(); low.type = 'lowpass'; low.frequency.value = 500; wind = audio.createGain(); wind.gain.value = 0; hiss.connect(low).connect(wind).connect(dry); hiss.start();
}
const singing = []; let current = 0;
async function play(id, volume, where) { // where: { room, panel, slot }, or nothing for a disk from the collection
  const b = await buffer(id), from = audio.createBufferSource(), gain = audio.createGain(); from.buffer = b; gain.gain.value = volume; from.connect(gain);
  if (where) {
    const p = audio.createPanner(), at = world.middle(where.room, where.panel, where.slot); p.panningModel = 'HRTF'; p.refDistance = 1.6; p.rolloffFactor = 1.1; p.positionX.value = at[0]; p.positionY.value = at[1]; p.positionZ.value = at[2];
    gain.connect(p); p.connect(dry); p.connect(wet); const s = { ...where, volume, from: audio.currentTime, until: audio.currentTime + b.duration }; singing.push(s); if (singing.length > 4) singing.shift();
  } else gain.connect(dry);
  from.start(); return from;
}
function thud(hz, loud, long = .12) { if (!audio) return; const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime; o.frequency.setValueAtTime(hz, t); o.frequency.exponentialRampToValueAtTime(hz * .45, t + long); g.gain.setValueAtTime(loud, t); g.gain.exponentialRampToValueAtTime(1e-4, t + long); o.connect(g); g.connect(dry); g.connect(wet); o.start(); o.stop(t + long); }
function ears(cam) {
  const l = audio.listener, t = audio.currentTime;
  if (l.positionX) [['positionX', cam.eye[0]], ['positionY', cam.eye[1]], ['positionZ', cam.eye[2]], ['forwardX', cam.look[0]], ['forwardY', cam.look[1]], ['forwardZ', cam.look[2]], ['upX', cam.up[0]], ['upY', cam.up[1]], ['upZ', cam.up[2]]].forEach(([k, v]) => l[k].setTargetAtTime(v, t, .015));
  else { l.setPosition(...cam.eye); l.setOrientation(...cam.look, ...cam.up); }
}

// ---------- disks ----------
let target = null;
const idAt = t => { const id = t && world.disk(t.room, t.panel, t.slot); return id && !kept.has(id.join()) ? id : null; };
function listen() { const id = idAt(target); if (id) { quiet = 5; play(id, .9, target); shareDisk(target.room, target.panel, target.slot); } }
function keep() {
  const id = idAt(target); if (!id) return;
  kept.set(id.join(), id); pen.setGaps(target.room, world.gaps(target.room, keptIn(target.room))); quiet = 5; play(id, .8); shareDisk(target.room, target.panel, target.slot);
  thud(900, .12, .03); setTimeout(() => thud(240, .25, .06), 90);
  say(save() ? `Kept: ${sounds.name(id)}` : 'Kept for now, but this browser will not let the game save.'); count();
}
const kindsKept = () => new Set([...kept.values()].map(id => id[5])).size;
function count() { const n = present().length; $('hud').textContent = [kept.size && `${kept.size} ${kept.size === 1 ? 'disk' : 'disks'}, ${kindsKept()} of ${sounds.KINDS.length} kinds`, n && `${n} ${n === 1 ? 'other' : 'others'} here`].filter(Boolean).join('\n'); }
let sayUntil = 0; function say(text) { $('say').textContent = text; sayUntil = performance.now() + 3500; }

let solo = null, soloJob = 0;
function showKept() {
  $('kept').replaceChildren(...sounds.KINDS.flatMap((kind, k) => {
    const mine = [...kept.values()].filter(id => id[5] === k); if (!mine.length) return [];
    const head = document.createElement('h3'), list = document.createElement('ul'); head.textContent = `${kind.name} (${mine.length})`;
    list.append(...mine.map(id => { const li = document.createElement('li'), b = document.createElement('button'); b.type = 'button'; b.textContent = sounds.name(id); b.style.setProperty('--kind', '#' + kind.col.toString(16).padStart(6, '0'));
      b.onclick = async () => { startAudio(); solo?.stop(); solo = null; const mineNow = ++soloJob, s = await play(id, .9); if (mineNow === soloJob) solo = s; else s.stop(); }; li.append(b); return li; }));
    return [head, list];
  }));
  $('tally').textContent = kept.size ? `Your disks: ${kept.size}, from ${kindsKept()} of ${sounds.KINDS.length} kinds` : 'You have no disks yet.';
}

// ---------- controls ----------
const keys = new Set(); let playing = false, leap = -1;
function pause() { if (!playing) return; playing = false; keys.clear(); leap = -1; save(); showKept(); $('go').textContent = 'Carry on'; $('menu').hidden = false; $('go').focus(); if (wind) wind.gain.value = 0; if (document.pointerLockElement) document.exitPointerLock(); }
async function lock() { try { await canvas.requestPointerLock(); } catch { /* the arrow keys still turn the view */ } }
let settled = ints(saved.home, 3); // someone new starts beside another person, if there is one
$('form').onsubmit = e => { e.preventDefault(); if (e.submitter === $('others') || !settled) arrive(); settled = true; document.activeElement.blur(); solo?.stop(); solo = null; soloJob++; $('menu').hidden = true; playing = true; startAudio(); lock(); };
document.addEventListener('pointerlockchange', () => { if (!document.pointerLockElement) pause(); });
canvas.addEventListener('webglcontextlost', () => { pause(); $('form').textContent = 'The graphics card has stopped drawing. Wait two minutes, then refresh this page.'; });
canvas.onclick = () => { if (!playing) return; if (!document.pointerLockElement) lock(); listen(); };
function look(x, y) { me.f = norm(qrot(qaxis(me.u, -x), me.f)); me.pitch = Math.max(-1.5, Math.min(1.5, me.pitch - y)); }
addEventListener('mousemove', e => { if (playing && (document.pointerLockElement || e.buttons)) look(e.movementX * .0021, e.movementY * .0021); });
addEventListener('keydown', e => {
  if (!playing) return;
  if (e.code === 'Escape' || e.code === 'Tab') { e.preventDefault(); return pause(); }
  if (e.code.startsWith('Arrow') || e.code === 'Space') e.preventDefault();
  if (e.repeat) return;
  if (e.code === 'KeyE') return keep();
  if (e.code === 'KeyQ') return listen();
  if (e.code === 'Space') { leap = 0; if (me.ground) { me.v = add(me.v, mul(me.u, 4.2)); me.ground = false; } }
  keys.add(e.code);
});
addEventListener('keyup', e => { keys.delete(e.code); if (e.code === 'Space') leap = -1; });
addEventListener('blur', pause); addEventListener('pagehide', () => { if (settled) save(); });

// ---------- frame ----------
const STILL = [0, 0, 0, 1]; let blend = STILL, rate = 0, last = 0, steps = 0, quiet = 3, mood = 12, falling = 0, spin = 1, scale = Math.min(devicePixelRatio, 1.5), slow = 0, frames = 0, lastRoom = '';
function ease(dt) { // the view catches up with gravity: gently away, gently home
  if (me.turned) { blend = qmul(blend, [-me.turned[0], -me.turned[1], -me.turned[2], me.turned[3]]); me.turned = null; }
  if (blend[3] < 0) blend = blend.map(v => -v);
  const s = Math.hypot(blend[0], blend[1], blend[2]), angle = 2 * Math.atan2(s, blend[3]), k = +$('turn').value; if (angle < 1e-3) { blend = STILL; rate = 0; return; }
  rate = Math.min(rate + k * k * 1.3 * dt, k * angle + .25); blend = qaxis(mul(blend, 1 / s), Math.max(0, angle - rate * dt));
}
function step(dt) {
  const on = (...c) => c.some(k => keys.has(k)), turnBy = dt * 2.1; look(((on('ArrowRight') - on('ArrowLeft'))) * turnBy, (on('ArrowDown') - on('ArrowUp')) * turnBy);
  const side = cross(me.f, me.u), x = on('KeyD') - on('KeyA'), y = on('KeyW') - on('KeyS'), pace = (on('ShiftLeft', 'ShiftRight') ? 6.6 : 4) / (Math.hypot(x, y) || 1);
  if (leap >= 0 && (leap += dt) > .28) { leap = -1; world.turn(me, mul(me.u, -1)); me.ground = false; thud(70, .3, .4); } // held on: drop the other way
  const was = me.ground, down = -dot(me.v, me.u), before = me.p;
  world.walk(me, add(mul(side, x * pace), mul(me.f, y * pace)), dt);
  if (me.ground) { if (!was && down > 2.5) thud(95, Math.min(.7, down * .05), .2); steps += Math.hypot(...sub(me.p, before)); if (steps > 1.7) { steps = 0; thud(120 + Math.random() * 40, .09, .07); } falling = 0; }
  else { falling += dt; if (falling > .7) me.f = norm(qrot(qaxis(me.u, spin * dt * (calm.matches ? 0 : 1.1)), me.f)); else spin = Math.random() < .5 ? -1 : 1; } // a long fall turns you round a little
  const o = world.room(world.cellOf(me.p)); if (o.key !== lastRoom) { lastRoom = o.key; mood = 7 + Math.random() * 8; }
  if (o.restless && me.ground && (mood -= dt) < 0) { // some rooms change their mind about which way is down
    mood = 8 + Math.random() * 10; const other = o.planes.filter(p => dot(p.n, me.u) < .8); world.turn(me, other[Math.floor(Math.random() * other.length)].n); me.ground = false; me.v = mul(me.u, -1); thud(48, .8, .9); say('The room has changed its mind.');
  }
  wind.gain.setTargetAtTime(me.ground ? 0 : Math.min(.5, Math.max(0, down - 5) * .025), audio.currentTime, .12);
  if ((quiet -= dt) < 0 && o.panels) { // now and then a disk nearby plays by itself
    quiet = 3 + Math.random() * 5; const panel = Math.floor(Math.random() * o.panels.length), p = o.panels[panel];
    if (p) { const where = { room: o, panel, slot: Math.floor(Math.random() * p.rows) * 64 + Math.floor(Math.random() * p.cols) }, id = idAt(where); if (id && Math.hypot(...sub(world.middle(o, panel, where.slot), me.p)) < 11) play(id, .5, where); }
  }
}
function view(dt) {
  const up = qrot(blend, me.u), f = qrot(blend, me.f), room = world.headroom(me.p, up, 1.2); me.head = room < me.head ? room : me.head + (room - me.head) * Math.min(1, dt * 8);
  const eye = add(me.p, mul(up, me.head)), c = Math.cos(me.pitch), s = Math.sin(me.pitch); return { eye, right: cross(f, up), look: add(mul(f, c), mul(up, s)), up: sub(mul(up, c), mul(f, s)) };
}
function frame(now) {
  requestAnimationFrame(frame);
  const gone = (now - last) / 1000, dt = Math.min(.05, gone); last = now;
  if (playing) { step(dt); sendPlace(now); } else if (!calm.matches) look(dt * .04, 0);
  ease(dt); follow(dt);
  const cam = view(dt), hot = [];
  target = playing ? world.aim(cam.eye, cam.look) : null; const id = idAt(target);
  if (audio) { ears(cam); const t = audio.currentTime; for (const s of singing) if (t < s.until) hot.push({ ...s, glow: (.5 + s.volume) * (.75 + .25 * Math.sin(t * 9)) * Math.min(1, (s.until - t) * 2) }); }
  if (id) hot.unshift({ ...target, glow: .45 });
  const o = world.room(world.cellOf(me.p)), began = performance.now(), drawn = pen.draw(world, cam, hot, now / 1000, scale, present().map(p => { const room = world.room(world.cellOf(p.p)); return { room, data: body(p, room) }; }));
  for (const r of [o, target?.room]) if (r && r.vao && !r.checked) { r.checked = true; const g = keptIn(r); if (g.length) pen.setGaps(r, world.gaps(r, g)); }
  const who = playing && !id && lookedAt(cam.eye, cam.look);
  $('hint').textContent = who ? nameOf(who) : id ? `${sounds.name(id)}\nClick to listen, E to keep` : ''; $('dot').className = id ? 'on' : ''; if (now > sayUntil) $('say').textContent = '';
  if (playing && !drawn.waiting && ++frames % 40 === 0) { pen.finish(); slow = performance.now() - began > 20 ? slow + 1 : 0; if (slow > 2 && scale > .5) { scale *= .8; slow = 0; } } // draw fewer dots if the graphics card cannot keep up
}
count(); showKept();
if (pen) { connect(); requestAnimationFrame(frame); } else $('form').textContent = 'This game needs WebGL 2, which this browser has turned off or does not have.';
