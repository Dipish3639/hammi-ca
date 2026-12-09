// Static Shift: tower defense where towers change shape and static charge chains between enemies.
(() => {
'use strict';
const $ = s => document.querySelector(s);
const TS = 64, COLS = 14, ROWS = 8, W = COLS * TS, H = ROWS * TS, STEP = 1 / 60;
const WIN_WAVE = 12, START_CR = 150, BASE_HP = 20, SHIFT_LOCK = 1.4;
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};

// ---- Map: waypoints in tile coords; the last one is the antenna. ----
const WP = [[-1, 1], [3, 1], [3, 5], [6, 5], [6, 2], [9, 2], [9, 6], [12, 6], [12, 3], [13, 3]];
const PTS = WP.map(([x, y]) => ({ x: (x + .5) * TS, y: (y + .5) * TS }));
const SEG0 = [], SEGL = []; let PLEN = 0;
for (let i = 1; i < PTS.length; i++) { const l = Math.hypot(PTS[i].x - PTS[i - 1].x, PTS[i].y - PTS[i - 1].y); SEG0.push(PLEN); SEGL.push(l); PLEN += l; }
const blocked = new Set();
for (let i = 1; i < WP.length; i++) {
  let [x, y] = WP[i - 1]; const [x1, y1] = WP[i], sx = Math.sign(x1 - x), sy = Math.sign(y1 - y);
  for (;;) { if (x >= 0) blocked.add(y * COLS + x); if (x === x1 && y === y1) break; x += sx; y += sy; }
}
const BASE = PTS[PTS.length - 1];
function posAt(d) {
  let i = SEG0.length - 1; while (i > 0 && SEG0[i] > d) i--;
  const a = PTS[i], b = PTS[i + 1], t = Math.min(1, Math.max(0, (d - SEG0[i]) / SEGL[i]));
  return [a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t];
}

// ---- Content ----
const FORMS = {
  tri: { name: 'Prism', g: '▲', c: '#f2efe6', cost: 60, range: 200, dmg: 26, cd: 1.15, desc: 'Long piercing beam: hits everything in a line. ×2 damage to stunned enemies.' },
  sq:  { name: 'Pulse', g: '■', c: '#3ec6e0', cost: 55, range: 105, dmg: 14, cd: 1.3, desc: 'Short range. Hits every enemy around it at once and slows them.' },
  cir: { name: 'Arc',   g: '●', c: '#ffd23f', cost: 50, range: 150, dmg: 7, cd: .55, desc: 'Chains static to 2 more enemies. 3 charges = discharge: stun + the spark jumps on.' },
};
const ORDER = ['tri', 'sq', 'cir'];
const BEATS = { tri: 'cir', cir: 'sq', sq: 'tri' }; // tower form -> morpher form it counters
const UPC = [0, 45, 85]; // cost to go from level n to n+1
const shiftCost = t => 15 + 10 * t.lv;
const ET = {
  drift:  { name: 'Drifter', hp: 40,  sp: 56,  rw: 5,  dm: 1, r: 9 },
  glitch: { name: 'Glitch',  hp: 24,  sp: 110, rw: 4,  dm: 1, r: 7 },
  morph:  { name: 'Morpher', hp: 75,  sp: 62,  rw: 9,  dm: 1, r: 10 },
  brick:  { name: 'Brick',   hp: 160, sp: 38,  rw: 13, dm: 2, r: 13 },
  boss:   { name: 'Carrier', hp: 1100, sp: 30, rw: 90, dm: 6, r: 22 },
};
const INTRO = {
  glitch: 'New: Glitch. Fast and fragile.',
  morph: 'New: Morpher. It changes shape: ▲ beats ●, ● beats ■, ■ beats ▲.',
  brick: 'New: Brick. Slow and heavy. Costs 2 signal if it gets through.',
  boss: 'Carrier incoming. It drops Glitches as it walks. Stuns only half work on it.',
};
const hpScale = n => Math.pow(1.28, n - 1);
function counts(n) {
  const c = { drift: 5 + 2 * n };
  if (n >= 2) c.glitch = 2 + n;
  if (n >= 3) c.morph = Math.floor(n * .6);
  if (n >= 4) c.brick = Math.floor((n - 2) / 1.7);
  if (n % 6 === 0) c.boss = 1;
  return c;
}
function waveList(n) {
  const c = counts(n), a = [];
  for (const k in c) if (k !== 'boss') for (let i = 0; i < c[k]; i++) a.push(k);
  for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; }
  if (c.boss) a.splice(Math.floor(a.length * .4), 0, 'boss');
  return a;
}

// ---- Audio: everything synthesized; nothing starts before the first click. ----
const Snd = {
  ctx: null, muted: store.get('ss-muted', false), last: {}, bedT: 0,
  init() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
    const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
    try {
      const c = this.ctx = new A();
      this.out = c.createGain(); this.out.gain.value = this.muted ? 0 : .45; this.out.connect(c.destination);
      const len = c.sampleRate * 2, b = c.createBuffer(1, len, c.sampleRate), d = b.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      this.nb = b;
      const s = c.createBufferSource(), f = c.createBiquadFilter();
      s.buffer = b; s.loop = true; f.type = 'bandpass'; f.frequency.value = 2400; f.Q.value = .5;
      this.bed = c.createGain(); this.bed.gain.value = 0;
      s.connect(f); f.connect(this.bed); this.bed.connect(this.out); s.start();
    } catch { this.ctx = null; }
  },
  setMuted(m) { this.muted = m; store.set('ss-muted', m); if (this.ctx) this.out.gain.setTargetAtTime(m ? 0 : .45, this.ctx.currentTime, .03); },
  ok(key, ms) { const n = performance.now(); if (n - (this.last[key] || 0) < ms) return false; this.last[key] = n; return true; },
  tone(f, type, d, v = .12, to, delay = 0) {
    if (!this.ctx || this.muted) return;
    const c = this.ctx, t = c.currentTime + delay, o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + d);
    g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d);
    o.connect(g); g.connect(this.out); o.start(t); o.stop(t + d + .02);
  },
  noise(d, v = .12, f = 3000, to, q = 1) {
    if (!this.ctx || this.muted) return;
    const c = this.ctx, t = c.currentTime, s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain();
    s.buffer = this.nb; fl.type = 'bandpass'; fl.Q.value = q; fl.frequency.setValueAtTime(f, t);
    if (to) fl.frequency.exponentialRampToValueAtTime(to, t + d);
    g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d);
    s.connect(fl); fl.connect(g); g.connect(this.out); s.start(t, Math.random()); s.stop(t + d + .02);
  },
  bedLevel(x) { const n = performance.now(); if (!this.ctx || n - this.bedT < 100) return; this.bedT = n; this.bed.gain.setTargetAtTime(x, this.ctx.currentTime, .15); },
};
const sfx = {
  place() { Snd.tone(330, 'square', .09, .06, 660); Snd.tone(990, 'sine', .12, .05, 0, .05); },
  up() { [440, 554, 660].forEach((f, i) => Snd.tone(f, 'triangle', .12, .08, 0, i * .06)); },
  shift() { Snd.noise(.5, .16, 500, 6000, .7); Snd.tone(200, 'sawtooth', .35, .04, 800); },
  sell() { Snd.tone(660, 'square', .1, .05, 220); },
  err() { if (Snd.ok('err', 120)) Snd.tone(110, 'square', .15, .07, 90); },
  tri() { if (Snd.ok('tri', 60)) Snd.tone(1200, 'sawtooth', .14, .035, 240); },
  sq() { if (Snd.ok('sq', 70)) { Snd.tone(140, 'sine', .22, .16, 45); Snd.noise(.08, .05, 900); } },
  cir() { if (Snd.ok('cir', 50)) Snd.noise(.07, .07, 5200, 2500, 3); },
  zap() { if (Snd.ok('zap', 60)) { Snd.noise(.22, .12, 7000, 800, 2); Snd.tone(1800, 'square', .08, .025, 300); } },
  kill() { if (Snd.ok('kill', 35)) Snd.tone(880 + Math.random() * 300, 'triangle', .06, .05, 1600); },
  leak() { Snd.noise(.6, .22, 1200, 200, .6); Snd.tone(90, 'sawtooth', .5, .08, 40); },
  surge() { Snd.noise(1.2, .25, 9000, 300, .4); Snd.tone(60, 'sine', 1, .25, 30); },
  wave() { Snd.tone(220, 'square', .15, .05); Snd.tone(330, 'square', .2, .05, 0, .15); },
  clear() { [523, 659, 784].forEach((f, i) => Snd.tone(f, 'triangle', .25, .07, 0, i * .09)); },
  lose() { Snd.noise(2, .3, 3000, 100, .3); Snd.tone(220, 'sawtooth', 1.6, .08, 30); },
  win() { [392, 523, 659, 784, 1047].forEach((f, i) => Snd.tone(f, 'triangle', .4, .08, 0, i * .12)); },
};

// ---- State ----
let S, nid = 1, hover = null, hoverForm = null, K = 1;
function newGame() {
  S = { mode: 'play', paused: false, cr: START_CR, hp: BASE_HP, wave: 0, phase: 'prep', queue: [], spawnT: 0, gap: 1,
    enemies: [], towers: [], grid: new Array(COLS * ROWS).fill(null), fx: [], parts: [], texts: [],
    sel: null, armed: null, surge: 0, score: 0, kills: 0, speed: 1, shake: 0, spike: 0, t: 0, endless: false, endT: 0, bestSaved: false };
}
newGame(); S.mode = 'title';

const stats = t => {
  const F = FORMS[t.f], l = t.lv - 1;
  return { dmg: F.dmg * (1 + .6 * l), range: F.range * (1 + .08 * l), cd: F.cd * (1 - .1 * l) };
};

// ---- Actions ----
function toastMsg(m) {
  const el = $('#toast'); el.textContent = m; el.classList.add('show');
  clearTimeout(toastMsg.t); toastMsg.t = setTimeout(() => el.classList.remove('show'), 2200);
}
function canAct() { return S.mode === 'play' && !S.paused; }
function arm(f) {
  if (!canAct()) return;
  S.armed = S.armed === f ? null : f; S.sel = null;
}
function build(f, c, r) {
  const i = r * COLS + c, F = FORMS[f];
  if (blocked.has(i) || (c === 13 && r === 3)) { toastMsg('That is the signal path. Build beside it.'); sfx.err(); return; }
  if (S.cr < F.cost) { toastMsg(`${F.name} needs ¤${F.cost}. You have ¤${S.cr}.`); sfx.err(); bump(); return; }
  S.cr -= F.cost;
  const t = { id: nid++, f, c, r, x: (c + .5) * TS, y: (r + .5) * TS, lv: 1, cool: .2, lock: 0, spent: F.cost, ang: -Math.PI / 2, flash: 0 };
  S.towers.push(t); S.grid[i] = t;
  burst(t.x, t.y, 14, F.c, 120); sfx.place();
}
function upgrade(t = S.sel) {
  if (!t || !canAct()) return;
  if (t.lv >= 3) { toastMsg('Already at max level.'); sfx.err(); return; }
  const cost = UPC[t.lv];
  if (S.cr < cost) { toastMsg(`Upgrade needs ¤${cost}.`); sfx.err(); bump(); return; }
  S.cr -= cost; t.spent += cost; t.lv++; t.flash = 1;
  burst(t.x, t.y, 18, FORMS[t.f].c, 160); sfx.up();
}
function shift(t, f) {
  if (!t || !canAct() || f === t.f) return;
  if (t.lock > 0) { toastMsg('Still shifting.'); sfx.err(); return; }
  const cost = shiftCost(t);
  if (S.cr < cost) { toastMsg(`Shifting needs ¤${cost}.`); sfx.err(); bump(); return; }
  S.cr -= cost; t.f = f; t.lock = SHIFT_LOCK; t.cool = Math.max(t.cool, .2);
  burst(t.x, t.y, 22, '#bbb', 140); S.spike = Math.max(S.spike, .12); sfx.shift();
}
function sell(t = S.sel) {
  if (!t || !canAct()) return;
  const v = Math.floor(t.spent * .7);
  S.cr += v; S.grid[t.r * COLS + t.c] = null; S.towers.splice(S.towers.indexOf(t), 1); S.sel = null;
  text(t.x, t.y, `+${v}`, '#ff5a1f'); burst(t.x, t.y, 12, '#777', 100); sfx.sell();
}
function sendWave() {
  if (!canAct() || S.phase !== 'prep') return;
  S.wave++; S.phase = 'wave'; S.queue = waveList(S.wave); S.gap = Math.max(.38, 1.05 - S.wave * .05); S.spawnT = .3;
  const c = counts(S.wave);
  for (const k in INTRO) if (c[k] && !(S.wave > 1 && counts(S.wave - 1)[k]) && !(k === 'boss' && S.wave > 6)) { toastMsg(INTRO[k]); break; }
  sfx.wave();
}
function surge() {
  if (!canAct() || S.surge < 100 || !S.enemies.length) { if (canAct() && S.surge < 100) { toastMsg('Surge charges from discharges and kills.'); sfx.err(); } return; }
  S.surge = 0;
  for (const e of S.enemies) e.stun = Math.max(e.stun, e.type === 'boss' ? 1 : 2.4), e.ch = 0;
  S.fx.push({ k: 'ring', x: BASE.x, y: BASE.y, r0: 10, r1: 1000, t: 0, life: .6, c: '#ffd23f' });
  S.spike = .9; S.shake = 10; sfx.surge();
}
function bump() { const b = $('#hCr'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); setTimeout(() => b.classList.remove('bump'), 400); }
function setPaused(p) {
  if (S.mode !== 'play' || S.paused === p) return;
  S.paused = p; $('#oPause').hidden = !p || !$('#oHelp').hidden;
}

// ---- Effects ----
function burst(x, y, n, c, sp) {
  for (let i = 0; i < n && S.parts.length < 500; i++) {
    const a = Math.random() * 6.283, v = sp * (.3 + Math.random() * .7);
    S.parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: 0, life: .35 + Math.random() * .35, c, s: 2 + Math.random() * 2.5 });
  }
}
function text(x, y, s, c) { if (S.texts.length < 40) S.texts.push({ x, y, s, c, t: 0, life: .9 }); }
function bolt(x1, y1, x2, y2, c = '#ffd23f') {
  if (S.fx.length > 160) return;
  const pts = [x1, y1], n = 6;
  for (let i = 1; i < n; i++) pts.push(x1 + (x2 - x1) * i / n + (Math.random() - .5) * 14, y1 + (y2 - y1) * i / n + (Math.random() - .5) * 14);
  pts.push(x2, y2);
  S.fx.push({ k: 'bolt', pts, t: 0, life: .16, c });
}

// ---- Combat ----
function near(x, y, rad, ex) {
  const r2 = rad * rad, o = [];
  for (const e of S.enemies) { if (e.dead || e === ex || e.d < 0) continue; const dx = e.x - x, dy = e.y - y; if (dx * dx + dy * dy <= r2) o.push(e); }
  return o;
}
const first = l => l.reduce((a, e) => (!a || e.d > a.d ? e : a), null);
function segDist(px, py, x1, y1, x2, y2) {
  const dx = x2 - x1, dy = y2 - y1, t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / (dx * dx + dy * dy)));
  return Math.hypot(px - x1 - dx * t, py - y1 - dy * t);
}
function hurt(e, d, f) {
  if (e.dead) return;
  let m = 1;
  if (e.type === 'morph') m = BEATS[f] === e.form ? 1.8 : f === e.form ? .5 : 1;
  if (f === 'tri' && e.stun > 0) m *= 2;
  e.hp -= d * m; e.flash = .07;
  if (m >= 1.8 && e.tt <= 0) { text(e.x, e.y - e.r - 6, `×${+m.toFixed(1)}`, '#ffd23f'); e.tt = .45; }
  else if (m <= .5 && e.tt <= 0) { text(e.x, e.y - e.r - 6, 'resist', '#888'); e.tt = .6; }
  if (e.hp <= 0) kill(e);
}
function kill(e) {
  e.dead = true; S.cr += e.rw; S.score += e.type === 'boss' ? 500 : 10; S.kills++;
  S.surge = Math.min(100, S.surge + 1.5);
  burst(e.x, e.y, e.type === 'boss' ? 60 : 10, e.type === 'morph' ? '#ff3d8b' : '#ff5a1f', e.type === 'boss' ? 260 : 130);
  text(e.x, e.y, `+${e.rw}`, '#ff5a1f');
  if (e.type === 'boss') { S.shake = 12; S.spike = .5; sfx.leak(); } else sfx.kill();
}
function charge(e, n) {
  if (e.dead || e.stun > 0) return;
  e.ch += n; e.ct = 3;
  if (e.ch < 3) return;
  e.ch = 0; e.stun = e.type === 'boss' ? .55 : 1.1;
  S.surge = Math.min(100, S.surge + 5);
  burst(e.x, e.y, 8, '#ffd23f', 160); sfx.zap();
  hurt(e, 12 * hpScale(S.wave) ** .5, 'cir');
  for (const o of near(e.x, e.y, 100, e).slice(0, 3)) { bolt(e.x, e.y, o.x, o.y); hurt(o, 6, 'cir'); charge(o, 1); }
}
function fire(t) {
  const s = stats(t), inR = near(t.x, t.y, s.range);
  if (!inR.length) return false;
  if (t.f === 'tri') {
    const tg = first(inR), a = Math.atan2(tg.y - t.y, tg.x - t.x); t.ang = a;
    const x2 = t.x + Math.cos(a) * s.range * 1.15, y2 = t.y + Math.sin(a) * s.range * 1.15;
    for (const e of S.enemies) if (!e.dead && e.d >= 0 && segDist(e.x, e.y, t.x, t.y, x2, y2) < e.r + 5) hurt(e, s.dmg, 'tri');
    if (S.fx.length < 160) S.fx.push({ k: 'beam', x1: t.x, y1: t.y, x2, y2, t: 0, life: .18, c: '#f2efe6', w: 2 + t.lv });
    sfx.tri();
  } else if (t.f === 'sq') {
    for (const e of inR) { hurt(e, s.dmg, 'sq'); e.slow = .9; }
    if (S.fx.length < 160) S.fx.push({ k: 'ring', x: t.x, y: t.y, r0: 12, r1: s.range, t: 0, life: .3, c: '#3ec6e0' });
    sfx.sq();
  } else {
    const tg = first(inR);
    bolt(t.x, t.y, tg.x, tg.y); hurt(tg, s.dmg, 'cir'); charge(tg, 1);
    const ch = near(tg.x, tg.y, 90, tg).sort((a, b) => Math.hypot(a.x - tg.x, a.y - tg.y) - Math.hypot(b.x - tg.x, b.y - tg.y)).slice(0, 2);
    for (const o of ch) { bolt(tg.x, tg.y, o.x, o.y); hurt(o, s.dmg * .6, 'cir'); charge(o, 1); }
    sfx.cir();
  }
  t.flash = 1; t.cool = s.cd;
  return true;
}
function spawn(type, d = 0) {
  const B = ET[type], m = hpScale(S.wave);
  const e = { type, hp: B.hp * m, sp: B.sp * (1 + Math.min(.25, S.wave * .015)), rw: B.rw, dm: B.dm, r: B.r,
    d, x: 0, y: 0, stun: 0, slow: 0, ch: 0, ct: 0, flash: 0, tt: 0, dead: false, form: ORDER[Math.random() * 3 | 0], mt: 2 + Math.random(), bt: 3, ph: Math.random() * 6 };
  e.max = e.hp; [e.x, e.y] = posAt(Math.max(0, d)); S.enemies.push(e);
}
function leak(e) {
  e.dead = true; S.hp = Math.max(0, S.hp - e.dm);
  S.shake = Math.max(S.shake, 6 + e.dm * 2); S.spike = Math.min(1, S.spike + .35 + e.dm * .1);
  text(BASE.x, BASE.y - 30, `-${e.dm}`, '#ff4d4d'); burst(BASE.x, BASE.y, 16, '#ff4d4d', 180); sfx.leak();
  if (S.hp <= 0) end(false);
}
function end(win) {
  if (win) { S.score += S.hp * 50; S.mode = 'win'; sfx.win(); } else { S.mode = 'over'; S.spike = 1; sfx.lose(); }
  S.endT = win ? .5 : 1.3; S.sel = S.armed = null;
  saveBest();
}
function saveBest() {
  if (S.wave === 0) return;
  const b = store.get('ss-best', { score: 0, wave: 0 });
  S.newBest = S.score > b.score;
  store.set('ss-best', { score: Math.max(b.score, S.score), wave: Math.max(b.wave, S.wave - (S.phase === 'wave' ? 1 : 0)) });
}

// ---- Simulation ----
function step(dt) {
  S.t += dt;
  S.shake = Math.max(0, S.shake - dt * 30); S.spike = Math.max(0, S.spike - dt * 1.4);
  for (const f of S.fx) f.t += dt;
  for (const p of S.parts) { p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= .92; p.vy *= .92; }
  for (const x of S.texts) { x.t += dt; x.y -= 28 * dt; }
  S.fx = S.fx.filter(f => f.t < f.life); S.parts = S.parts.filter(p => p.t < p.life); S.texts = S.texts.filter(x => x.t < x.life);
  if (S.mode === 'over' || S.mode === 'win') {
    if (S.endT > 0 && (S.endT -= dt) <= 0) showEnd();
    return;
  }
  if (S.mode !== 'play') return;

  if (S.phase === 'wave' && S.queue.length && (S.spawnT -= dt) <= 0) { spawn(S.queue.shift()); S.spawnT += S.gap; }
  for (const e of S.enemies) {
    if (e.dead) continue;
    e.flash -= dt; e.tt -= dt; e.slow -= dt;
    if ((e.ct -= dt) <= 0) e.ch = 0;
    if (e.stun > 0) e.stun -= dt;
    else e.d += e.sp * (e.slow > 0 ? .6 : 1) * dt;
    if (e.type === 'morph' && (e.mt -= dt) <= 0) {
      e.form = ORDER[(ORDER.indexOf(e.form) + 1 + (Math.random() * 2 | 0)) % 3]; e.mt = 2.6;
      burst(e.x, e.y, 6, '#ff3d8b', 80);
    }
    if (e.type === 'boss' && (e.bt -= dt) <= 0) { e.bt = 4.5; spawn('glitch', e.d - 4); spawn('glitch', e.d - 20); }
    [e.x, e.y] = posAt(e.d);
    if (e.d >= PLEN) leak(e);
  }
  if (S.mode !== 'play') return; // leak may have ended the game
  for (const t of S.towers) {
    t.flash = Math.max(0, t.flash - dt * 4);
    if (t.lock > 0) { t.lock -= dt; continue; }
    if ((t.cool -= dt) <= 0 && !fire(t)) t.cool = 0;
  }
  S.enemies = S.enemies.filter(e => !e.dead);
  if (S.phase === 'wave' && !S.queue.length && !S.enemies.length) {
    const bonus = 20 + 4 * S.wave;
    S.cr += bonus; S.score += 100 * S.wave; S.phase = 'prep';
    if (S.wave >= WIN_WAVE && !S.endless) { end(true); return; }
    toastMsg(`Wave ${S.wave} cleared. +¤${bonus}`); sfx.clear();
    if (S.endless) saveBest();
  }
}

// ---- Rendering ----
const cv = $('#cv'), ctx = cv.getContext('2d');
const mapCv = document.createElement('canvas'), mctx = mapCv.getContext('2d');
const nCv = document.createElement('canvas'), nctx = nCv.getContext('2d');
nCv.width = 224; nCv.height = 128;
const nImg = nctx.createImageData(224, 128);
function drawMap() {
  mapCv.width = cv.width; mapCv.height = cv.height;
  const c = mctx; c.setTransform(K, 0, 0, K, 0, 0);
  c.fillStyle = '#0d0e11'; c.fillRect(0, 0, W, H);
  for (let r = 0; r < ROWS; r++) for (let q = 0; q < COLS; q++) {
    if (blocked.has(r * COLS + q)) continue;
    c.fillStyle = (q + r) % 2 ? '#111317' : '#121418'; c.fillRect(q * TS + 1, r * TS + 1, TS - 2, TS - 2);
    c.fillStyle = '#23262c'; c.fillRect(q * TS + TS / 2 - 1, r * TS + TS / 2, 3, 1); c.fillRect(q * TS + TS / 2, r * TS + TS / 2 - 1, 1, 3);
  }
  c.lineCap = 'square'; c.lineJoin = 'miter';
  c.strokeStyle = '#1d2025'; c.lineWidth = 52; tracePath(c); c.stroke();
  c.strokeStyle = '#25282e'; c.lineWidth = 44; tracePath(c); c.stroke();
  c.strokeStyle = '#3a2418'; c.lineWidth = 2; c.setLineDash([6, 10]); tracePath(c); c.stroke(); c.setLineDash([]);
  // the antenna
  c.fillStyle = '#16181c'; c.fillRect(BASE.x - 28, BASE.y - 28, 56, 56);
  c.strokeStyle = '#ebe8e1'; c.lineWidth = 3; c.beginPath();
  c.moveTo(BASE.x, BASE.y + 22); c.lineTo(BASE.x, BASE.y - 14); c.moveTo(BASE.x - 12, BASE.y + 22); c.lineTo(BASE.x, BASE.y - 4); c.lineTo(BASE.x + 12, BASE.y + 22); c.stroke();
}
function tracePath(c) { c.beginPath(); c.moveTo(PTS[0].x, PTS[0].y); for (let i = 1; i < PTS.length; i++) c.lineTo(PTS[i].x, PTS[i].y); }
function shape(c, f, x, y, r) {
  c.beginPath();
  if (f === 'tri') { c.moveTo(x, y - r); c.lineTo(x + r * .95, y + r * .72); c.lineTo(x - r * .95, y + r * .72); c.closePath(); }
  else if (f === 'sq') c.rect(x - r * .78, y - r * .78, r * 1.56, r * 1.56);
  else c.arc(x, y, r * .88, 0, 6.2832);
}
function glitchLevel() {
  if (S.mode === 'title') return .22;
  if (S.mode === 'over') return 1;
  return Math.min(1, Math.pow(1 - S.hp / BASE_HP, 1.3) * .85 + S.spike);
}
function render() {
  const g = glitchLevel(), sh = RM ? 0 : S.shake;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.drawImage(mapCv, 0, 0);
  ctx.setTransform(K, 0, 0, K, sh ? (Math.random() - .5) * sh * K : 0, sh ? (Math.random() - .5) * sh * K : 0);

  // antenna pulse rings
  const ph = (S.t * .6) % 1;
  ctx.strokeStyle = `rgba(235,232,225,${.35 * (1 - ph) * (S.hp / BASE_HP)})`; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(BASE.x, BASE.y - 14, 8 + ph * 26, -2.4, -.74); ctx.stroke();

  // placement ghost / selection
  if (S.mode === 'play' && hover && S.armed) {
    const [c, r] = hover, i = r * COLS + c, F = FORMS[S.armed];
    const bad = blocked.has(i) || S.grid[i] || (c === 13 && r === 3), poor = S.cr < F.cost;
    const x = (c + .5) * TS, y = (r + .5) * TS;
    ctx.fillStyle = bad ? 'rgba(255,60,60,.18)' : 'rgba(255,255,255,.06)'; ctx.fillRect(c * TS, r * TS, TS, TS);
    if (!bad) {
      ctx.strokeStyle = poor ? 'rgba(255,90,31,.5)' : 'rgba(255,255,255,.35)'; ctx.setLineDash([4, 6]); ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(x, y, F.range, 0, 6.2832); ctx.stroke(); ctx.setLineDash([]);
      ctx.globalAlpha = .45; shape(ctx, S.armed, x, y, 15); ctx.fillStyle = F.c; ctx.fill(); ctx.globalAlpha = 1;
    }
  }
  if (S.sel) {
    const t = S.sel, s = stats(t);
    ctx.fillStyle = 'rgba(255,255,255,.04)'; ctx.beginPath(); ctx.arc(t.x, t.y, s.range, 0, 6.2832); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.strokeStyle = '#ff5a1f'; ctx.lineWidth = 2; ctx.strokeRect(t.c * TS + 2, t.r * TS + 2, TS - 4, TS - 4);
  }

  for (const t of S.towers) drawTower(t);
  for (const e of S.enemies) drawEnemy(e);

  for (const f of S.fx) {
    const p = f.t / f.life; ctx.globalAlpha = 1 - p;
    if (f.k === 'beam') { ctx.strokeStyle = f.c; ctx.lineWidth = f.w * (1 - p); ctx.beginPath(); ctx.moveTo(f.x1, f.y1); ctx.lineTo(f.x2, f.y2); ctx.stroke(); }
    else if (f.k === 'ring') { ctx.strokeStyle = f.c; ctx.lineWidth = 3 * (1 - p) + .5; ctx.beginPath(); ctx.arc(f.x, f.y, f.r0 + (f.r1 - f.r0) * p, 0, 6.2832); ctx.stroke(); }
    else { ctx.strokeStyle = f.c; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(f.pts[0], f.pts[1]); for (let i = 2; i < f.pts.length; i += 2) ctx.lineTo(f.pts[i], f.pts[i + 1]); ctx.stroke(); }
  }
  for (const p of S.parts) { ctx.globalAlpha = 1 - p.t / p.life; ctx.fillStyle = p.c; ctx.fillRect(p.x - p.s / 2, p.y - p.s / 2, p.s, p.s); }
  ctx.globalAlpha = 1;
  ctx.font = '600 13px ui-monospace, Consolas, monospace'; ctx.textAlign = 'center';
  for (const x of S.texts) { ctx.globalAlpha = 1 - x.t / x.life; ctx.fillStyle = x.c; ctx.fillText(x.s, x.x, x.y); }
  ctx.globalAlpha = 1;

  // Static: tearing slices, then a noise layer. Both grow as the signal drops.
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const gg = RM ? g * .35 : g;
  if (gg > .06) {
    const n = 1 + (gg * 7 | 0);
    for (let i = 0; i < n; i++) {
      if (Math.random() > .35 + gg * .5) continue;
      const y = Math.random() * cv.height | 0, h = (4 + Math.random() * 26 * gg) * K | 0, dx = (Math.random() - .5) * 50 * gg * K;
      ctx.drawImage(cv, 0, y, cv.width, h, dx, y, cv.width, h);
    }
  }
  if ((S.t * 60 | 0) % 2 === 0) {
    const d = nImg.data;
    for (let i = 0; i < d.length; i += 4) { const v = Math.random() * 255 | 0; d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255; }
    nctx.putImageData(nImg, 0, 0);
  }
  ctx.imageSmoothingEnabled = false;
  ctx.globalAlpha = .035 + gg * .32; ctx.drawImage(nCv, 0, 0, cv.width, cv.height);
  ctx.globalAlpha = 1; ctx.imageSmoothingEnabled = true;
  if (S.mode === 'play' && S.hp / BASE_HP < .5) {
    const a = (.5 - S.hp / BASE_HP) * (.5 + .25 * Math.sin(S.t * 5));
    const gr = ctx.createRadialGradient(cv.width / 2, cv.height / 2, cv.height * .35, cv.width / 2, cv.height / 2, cv.width * .7);
    gr.addColorStop(0, 'rgba(255,40,20,0)'); gr.addColorStop(1, `rgba(255,40,20,${a})`);
    ctx.fillStyle = gr; ctx.fillRect(0, 0, cv.width, cv.height);
  }
  Snd.bedLevel(S.mode === 'play' && !S.paused ? .012 + .12 * g * g : S.mode === 'over' ? .08 : 0);
}
function drawTower(t) {
  const F = FORMS[t.f], x = t.x, y = t.y;
  ctx.fillStyle = '#17191e'; ctx.fillRect(t.c * TS + 6, t.r * TS + 6, TS - 12, TS - 12);
  ctx.strokeStyle = '#2c3037'; ctx.lineWidth = 1; ctx.strokeRect(t.c * TS + 6.5, t.r * TS + 6.5, TS - 13, TS - 13);
  ctx.save(); ctx.translate(x, y);
  if (t.f === 'tri') ctx.rotate(t.ang + Math.PI / 2);
  const s = 1 + t.flash * .18; ctx.scale(s, s);
  shape(ctx, t.f, 0, 0, 16); ctx.fillStyle = t.lock > 0 ? '#555' : F.c; ctx.fill();
  shape(ctx, t.f, 0, t.f === 'tri' ? 2 : 0, 7); ctx.fillStyle = '#17191e'; ctx.fill();
  ctx.restore();
  ctx.fillStyle = '#ff5a1f';
  for (let i = 0; i < t.lv; i++) ctx.fillRect(x - 9 + i * 7, t.r * TS + TS - 13, 4, 3);
  if (t.lock > 0) { // frozen in static while it shifts
    for (let i = 0; i < 22; i++) { const v = Math.random() * 255 | 0; ctx.fillStyle = `rgba(${v},${v},${v},.8)`; ctx.fillRect(t.c * TS + 6 + Math.random() * 48, t.r * TS + 6 + Math.random() * 48, 3 + Math.random() * 6, 2); }
    ctx.fillStyle = '#ff5a1f'; ctx.fillRect(t.c * TS + 6, t.r * TS + TS - 8, (TS - 12) * (1 - t.lock / SHIFT_LOCK), 2);
  }
}
function drawEnemy(e) {
  if (e.d < -10) return;
  const j = e.stun > 0 ? 3.5 : 1.2, ox = (Math.random() - .5) * j, oy = (Math.random() - .5) * j;
  const col = e.flash > 0 ? '#ffffff' : e.stun > 0 ? '#cfd6e2' : '#ff5a1f';
  ctx.save(); ctx.translate(e.x + ox, e.y + oy);
  if (e.type === 'drift') {
    ctx.fillStyle = col; ctx.fillRect(-9, -9, 18, 18);
    ctx.fillStyle = '#4a1a08'; for (let i = 0; i < 3; i++) ctx.fillRect(-7 + Math.random() * 10, -7 + Math.random() * 10, 4, 4);
  } else if (e.type === 'glitch') {
    ctx.globalAlpha = .5; ctx.fillStyle = '#3ec6e0'; ctx.fillRect(-9, -9, 6, 18); ctx.fillStyle = '#ff3d3d'; ctx.fillRect(3, -9, 6, 18);
    ctx.globalAlpha = 1; ctx.fillStyle = col; ctx.fillRect(-3, -10, 6, 20);
  } else if (e.type === 'brick') {
    ctx.fillStyle = '#2a160d'; ctx.fillRect(-13, -13, 26, 26);
    ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.strokeRect(-11.5, -11.5, 23, 23); ctx.fillStyle = col; ctx.fillRect(-4, -4, 8, 8);
  } else if (e.type === 'morph') {
    shape(ctx, e.form, 0, 0, 13); ctx.fillStyle = e.flash > 0 ? '#fff' : '#ff3d8b'; ctx.fill();
    ctx.strokeStyle = FORMS[e.form].c; ctx.lineWidth = 2; ctx.stroke();
  } else {
    ctx.rotate(S.t * .6);
    ctx.fillStyle = '#2a160d'; ctx.fillRect(-22, -22, 44, 44);
    ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.strokeRect(-20, -20, 40, 40); ctx.strokeRect(-11, -11, 22, 22);
    ctx.fillStyle = col; for (let i = 0; i < 5; i++) ctx.fillRect(-18 + Math.random() * 32, -18 + Math.random() * 32, 4, 4);
  }
  ctx.restore();
  if (e.stun > 0) {
    ctx.fillStyle = '#ffd23f';
    for (let i = 0; i < 4; i++) ctx.fillRect(e.x - e.r - 3 + Math.random() * (e.r * 2 + 6), e.y - e.r - 3 + Math.random() * (e.r * 2 + 6), 2, 2);
  }
  if (e.hp < e.max) {
    const w = e.type === 'boss' ? 44 : 22;
    ctx.fillStyle = '#000'; ctx.fillRect(e.x - w / 2, e.y - e.r - 8, w, 3);
    ctx.fillStyle = '#ebe8e1'; ctx.fillRect(e.x - w / 2, e.y - e.r - 8, w * e.hp / e.max, 3);
  }
  ctx.fillStyle = '#ffd23f';
  for (let i = 0; i < e.ch; i++) ctx.fillRect(e.x - 6 + i * 5, e.y - e.r - 14, 3, 3);
}

// ---- Layout ----
function fit() {
  const st = $('#stage'), w = st.clientWidth - 12, h = st.clientHeight - 12;
  const cw = Math.max(160, Math.min(w, h * W / H)), fr = $('#frame');
  fr.style.width = cw + 'px'; fr.style.height = cw * H / W + 'px';
  const k = Math.min(2, Math.max(1, cw * (window.devicePixelRatio || 1) / W));
  if (Math.abs(k - K) > .01 || mapCv.width !== Math.round(W * k)) { K = k; cv.width = Math.round(W * k); cv.height = Math.round(H * k); drawMap(); }
}
new ResizeObserver(fit).observe($('#stage'));
window.addEventListener('resize', fit);

// ---- UI ----
const ui$ = { wave: $('#hWave'), cr: $('#hCr'), hp: $('#hHp'), bar: $('#hHpBar'), info: $('#info'), send: $('#send'), next: $('#next'), surge: $('#surge'), sf: $('#surgeFill'),
  speed: $('#bSpeed'), pause: $('#bPause'), mute: $('#bMute'), bts: [...document.querySelectorAll('.bt')] };
const cache = {};
function put(k, el, v, prop = 'textContent') { if (cache[k] !== v) { cache[k] = v; el[prop] = v; } }
function fmtCounts(c) { return Object.entries(c).map(([k, v]) => `${v} ${ET[k].name}${v > 1 ? 's' : ''}`).join(' · '); }
function ui() {
  put('wave', ui$.wave, S.endless || S.wave > WIN_WAVE ? `${S.wave} ∞` : `${S.wave}/${WIN_WAVE}`);
  put('cr', ui$.cr, String(S.cr));
  put('hp', ui$.hp, String(S.hp));
  put('bar', ui$.bar.style, (100 * S.hp / BASE_HP) + '%', 'width');
  ui$.bar.classList.toggle('low', S.hp <= BASE_HP * .3);
  ui$.bts.forEach(b => { const f = b.dataset.f; b.classList.toggle('on', S.armed === f); b.classList.toggle('poor', S.cr < FORMS[f].cost); });
  const prep = S.phase === 'prep';
  put('send', ui$.send, prep ? `Send wave ${S.wave + 1} ▸` : `Wave ${S.wave}: ${S.queue.length + S.enemies.length} left`);
  ui$.send.disabled = !prep || S.mode !== 'play';
  put('next', ui$.next, prep ? 'Next: ' + fmtCounts(counts(S.wave + 1)) : 'Hold the line.');
  put('sf', ui$.sf.style, S.surge + '%', 'width');
  ui$.surge.classList.toggle('ready', S.surge >= 100);
  put('speed', ui$.speed, S.speed + '×');
  put('pause', ui$.pause, S.paused ? '▶' : '❚❚');
  ui$.mute.classList.toggle('off', Snd.muted);

  const t = S.sel;
  let sig;
  if (t) sig = `t${t.id}|${t.f}|${t.lv}|${t.lock > 0}|${S.cr >= UPC[t.lv]}|${S.cr >= shiftCost(t)}`;
  else sig = `f${S.armed || hoverForm || ''}`;
  if (cache.info === sig) return;
  cache.info = sig;
  if (t) {
    const F = FORMS[t.f], s = stats(t), sc = shiftCost(t), locked = t.lock > 0;
    const others = ORDER.filter(f => f !== t.f).map(f => `<button class="btn${S.cr < sc || locked ? ' dis' : ''}" data-act="shift" data-f="${f}"><span class="${f}">${FORMS[f].g}</span> ${FORMS[f].name}</button>`).join('');
    ui$.info.innerHTML = `<h3><span class="${t.f}">${F.g}</span> ${F.name} · Lv ${t.lv}${locked ? ' · shifting…' : ''}</h3>
      <div class="st">Dmg ${Math.round(s.dmg)} · Range ${(s.range / TS).toFixed(1)} · ${(1 / s.cd).toFixed(1)}/s</div>
      <p>${F.desc}</p>
      <div class="row">${t.lv < 3 ? `<button class="btn${S.cr < UPC[t.lv] ? ' dis' : ''}" data-act="up">Upgrade ¤${UPC[t.lv]}</button>` : '<button class="btn dis">Max level</button>'}
      <button class="btn" data-act="sell">Sell +¤${Math.floor(t.spent * .7)}</button></div>
      <p style="margin:6px 0 4px">Shift for ¤${sc} (frozen ${SHIFT_LOCK}s):</p><div class="row">${others}</div>`;
  } else {
    const f = S.armed || hoverForm;
    ui$.info.innerHTML = f
      ? `<h3><span class="${f}">${FORMS[f].g}</span> ${FORMS[f].name} · ¤${FORMS[f].cost}</h3><p>${FORMS[f].desc}</p><p>${S.armed ? 'Tap a free tile to build. Tap the button again to stop.' : ''}</p>`
      : `<h3>Build</h3><p>Pick a shape, then tap a free tile beside the path. Tap a tower to upgrade it or shift its shape.</p>`;
  }
}
ui$.info.addEventListener('click', e => {
  const b = e.target.closest('button[data-act]'); if (!b || !S.sel) return;
  if (b.dataset.act === 'up') upgrade(); else if (b.dataset.act === 'sell') sell(); else shift(S.sel, b.dataset.f);
});
ui$.bts.forEach(b => {
  b.addEventListener('click', () => { Snd.init(); arm(b.dataset.f); });
  b.addEventListener('pointerenter', () => { hoverForm = b.dataset.f; });
  b.addEventListener('pointerleave', () => { hoverForm = null; });
});
ui$.send.addEventListener('click', sendWave);
ui$.surge.addEventListener('click', surge);
ui$.speed.addEventListener('click', () => { S.speed = S.speed === 1 ? 2 : S.speed === 2 ? 3 : 1; });
ui$.pause.addEventListener('click', () => setPaused(!S.paused));
ui$.mute.addEventListener('click', () => { Snd.init(); Snd.setMuted(!Snd.muted); });

function showOv(id, on) { $(id).hidden = !on; }
function openHelp() { if (S.mode === 'play') S.paused = true; showOv('#oPause', false); showOv('#oHelp', true); }
$('#bHelp').addEventListener('click', openHelp);
$('#bHow').addEventListener('click', openHelp);
$('#bGotIt').addEventListener('click', () => { store.set('ss-help', 1); showOv('#oHelp', false); if (S.mode === 'play') S.paused = false; });
function start() {
  Snd.init(); newGame(); fit(); drawMap();
  ['#oTitle', '#oEnd', '#oPause'].forEach(id => showOv(id, false));
  if (!store.get('ss-help', 0)) openHelp();
}
$('#bStart').addEventListener('click', start);
$('#bAgain').addEventListener('click', start);
$('#bRestart').addEventListener('click', () => { saveBest(); start(); });
function toTitle() { if (S.mode === 'play') saveBest(); newGame(); S.mode = 'title'; ['#oEnd', '#oPause', '#oHelp'].forEach(id => showOv(id, false)); showOv('#oTitle', true); showBest(); }
$('#bQuit').addEventListener('click', toTitle);
$('#bTitle').addEventListener('click', toTitle);
$('#bResume').addEventListener('click', () => setPaused(false));
$('#bMore').addEventListener('click', () => { S.endless = true; S.mode = 'play'; showOv('#oEnd', false); toastMsg('Endless mode. How long can you hold it?'); });
function showEnd() {
  const win = S.mode === 'win', b = store.get('ss-best', { score: 0, wave: 0 });
  $('#endT').textContent = win ? 'SIGNAL HELD' : 'SIGNAL LOST'; $('#endT').dataset.text = $('#endT').textContent;
  $('#endS').textContent = `${win ? 'All 12 waves cleared.' : `Lost on wave ${S.wave}.`} Score ${S.score} · ${S.kills} noise cleared.${S.newBest ? ' New best!' : ` Best ${b.score}.`}`;
  $('#bMore').hidden = !win;
  showOv('#oEnd', true);
}
function showBest() {
  const b = store.get('ss-best', null);
  $('#best').textContent = b ? `Best: ${b.score} points · cleared wave ${b.wave}` : '';
}
showBest();

// ---- Input ----
function tileAt(ev) {
  const r = cv.getBoundingClientRect();
  return [Math.floor((ev.clientX - r.left) / r.width * COLS), Math.floor((ev.clientY - r.top) / r.height * ROWS)];
}
cv.addEventListener('pointerdown', ev => {
  if (!canAct()) return;
  Snd.init();
  if (ev.button === 2) { S.armed = S.sel = null; return; }
  const [c, r] = tileAt(ev);
  if (c < 0 || r < 0 || c >= COLS || r >= ROWS) return;
  hover = [c, r];
  const i = r * COLS + c, t = S.grid[i];
  if (t) { S.sel = t; S.armed = null; return; }
  if (S.armed) { build(S.armed, c, r); return; }
  if (S.sel) { S.sel = null; return; }
  if (blocked.has(i)) toastMsg('Pick a shape below, then tap a tile beside the path.');
});
cv.addEventListener('pointermove', ev => { if (ev.pointerType === 'mouse') { const h = tileAt(ev); hover = h; } });
cv.addEventListener('pointerup', ev => { if (ev.pointerType !== 'mouse') hover = null; });
cv.addEventListener('pointerleave', () => { hover = null; });
cv.addEventListener('contextmenu', ev => ev.preventDefault());
window.addEventListener('keydown', ev => {
  if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
  const k = ev.key.toLowerCase();
  if (k === 'escape') {
    if (!$('#oHelp').hidden) return $('#bGotIt').click();
    if (S.armed || S.sel) { S.armed = S.sel = null; return; }
    return setPaused(!S.paused);
  }
  if (k === 'p') return setPaused(!S.paused);
  if (k === 'm') return ui$.mute.click();
  if (!canAct()) return;
  if ('123'.includes(k) && k.length === 1) { const f = ORDER[+k - 1]; if (S.sel) shift(S.sel, f); else arm(f); }
  else if (k === 'u') upgrade();
  else if (k === 'x' || k === 'delete') sell();
  else if (k === ' ') { ev.preventDefault(); sendWave(); }
  else if (k === 's') surge();
});
document.addEventListener('visibilitychange', () => { if (document.hidden) setPaused(true); });
window.addEventListener('blur', () => setPaused(true));

// ---- Loop ----
let last = 0, acc = 0;
function frame(ts) {
  requestAnimationFrame(frame);
  const dt = Math.min(.1, Math.max(0, (ts - last) / 1000)); last = ts;
  if (!S.paused) {
    acc += dt * (S.mode === 'play' ? S.speed : 1);
    let n = 0;
    while (acc >= STEP && n < 12) { step(STEP); acc -= STEP; n++; }
    if (n === 12) acc = 0;
  }
  render(); ui();
}
fit(); drawMap(); requestAnimationFrame(frame);

// Test hook for automated play-throughs.
window.__ss = { get S() { return S; }, build, upgrade, shift, sell, sendWave, surge, step, start, blocked };
})();
