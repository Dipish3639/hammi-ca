// SY-1 modular synth engine. A patch is a list of modules and the cables between them.
// Every note builds its own copy of the "voice" modules (oscillators, filters, envelopes...),
// while effects and OUT are shared by all notes of one output (a "bus").
// Used by /sy-1/ itself and by ST-1 Studio (/studio/), which plays patches as instruments.
// Works on AudioContext and OfflineAudioContext. Nothing is downloaded.
'use strict';
(function () {
  const SY = window.SY || (window.SY = {});
  const C4 = 261.6256;

  // ---------------------------------------------------------------- module definitions
  // knob: id, label, min, max, default, extra { log, sq, step, u (unit), bip }
  const K = (id, label, min, max, def, x) => Object.assign({ id, label, min, max, def }, x || {});
  const S = (id, label, opts, def) => ({ id, label, opts, def: def ?? opts[0], sel: true });
  const DEFS = {
    keys:   { name: 'Keys',   about: 'the notes you play', w: 4, ins: [], outs: ['pitch', 'gate', 'vel'],
              knobs: [K('oct', 'oct', -3, 3, 0, { step: 1, u: 'oct', bip: 1 })] },
    vco:    { name: 'VCO',    about: 'oscillator', w: 5, ins: ['pitch', 'fm'], outs: ['out'],
              knobs: [S('wave', 'wave', ['sine', 'tri', 'saw', 'square', 'pulse', 'thin'], 'saw'),
                K('oct', 'oct', -3, 3, 0, { step: 1, u: 'oct', bip: 1 }), K('semi', 'semi', -12, 12, 0, { step: 1, u: 'st', bip: 1 }),
                K('fine', 'fine', -50, 50, 0, { u: 'ct', bip: 1 }), K('fm', 'fm amt', 0, 4800, 0, { sq: 1, u: 'ct' }), K('lvl', 'level', 0, 1, 0.8)] },
    lfo:    { name: 'LFO',    about: 'slow wobble', w: 5, ins: [], outs: ['out'],
              knobs: [S('wave', 'wave', ['sine', 'tri', 'saw', 'ramp', 'square', 'random']),
                K('rate', 'rate', 0.05, 40, 4, { log: 1, u: 'Hz' }), K('amt', 'amount', 0, 1, 1), K('fade', 'fade in', 0, 4, 0, { sq: 1, u: 's' })] },
    env:    { name: 'ENV',    about: 'envelope, a d s r', w: 5, ins: [], outs: ['out', 'inv'],
              knobs: [K('a', 'attack', 0.001, 5, 0.005, { log: 1, u: 's' }), K('d', 'decay', 0.005, 5, 0.3, { log: 1, u: 's' }),
                K('s', 'sustain', 0, 1, 0.6), K('r', 'release', 0.005, 8, 0.3, { log: 1, u: 's' }), K('vel', 'velocity', 0, 1, 0.5)] },
    noise:  { name: 'Noise',  about: 'hiss, for drums and air', w: 4, ins: [], outs: ['out'],
              knobs: [S('color', 'color', ['white', 'pink', 'brown']), K('lvl', 'level', 0, 1, 0.8)] },
    mix:    { name: 'Mix',    about: 'adds signals together', w: 5, ins: ['a', 'b', 'c', 'd'], outs: ['out'],
              knobs: [K('a', 'a', -1, 1, 0.8, { bip: 1 }), K('b', 'b', -1, 1, 0.8, { bip: 1 }), K('c', 'c', -1, 1, 0.8, { bip: 1 }), K('d', 'd', -1, 1, 0.8, { bip: 1 })] },
    vcf:    { name: 'VCF',    about: 'filter', w: 7, ins: ['in', 'cv1', 'cv2'], outs: ['out'],
              knobs: [S('type', 'type', ['lp', 'hp', 'bp', 'notch']), S('slope', 'slope', ['12', '24'], '24'),
                K('freq', 'cutoff', 20, 18000, 1200, { log: 1, u: 'Hz' }), K('res', 'reso', 0, 1, 0.2), K('track', 'key trk', 0, 1, 0.5),
                K('amt1', 'cv1 amt', -1, 1, 0.5, { bip: 1 }), K('amt2', 'cv2 amt', -1, 1, 0, { bip: 1 })] },
    vca:    { name: 'VCA',    about: 'volume, opened by cv', w: 4, ins: ['in', 'cv'], outs: ['out'],
              knobs: [K('lvl', 'level', 0, 1, 1)] },
    ring:   { name: 'Ring',   about: 'multiplies a by b', w: 4, ins: ['a', 'b'], outs: ['out'],
              knobs: [K('lvl', 'level', 0, 1, 0.8)] },
    fold:   { name: 'Fold',   about: 'wavefolder', w: 5, ins: ['in', 'cv'], outs: ['out'],
              knobs: [K('fold', 'fold', 0, 1, 0.3), K('amt', 'cv amt', 0, 1, 0.5), K('lvl', 'level', 0, 1, 0.7)] },
    drive:  { name: 'Drive',  about: 'saturation', w: 5, ins: ['in'], outs: ['out'],
              knobs: [K('drive', 'drive', 0, 1, 0.4), K('tone', 'tone', 200, 18000, 6000, { log: 1, u: 'Hz' }), K('lvl', 'level', 0, 1, 0.6)] },
    delay:  { name: 'Delay',  about: 'echo · shared', w: 5, fx: 1, ins: ['in'], outs: ['out'],
              knobs: [K('time', 'time', 0.02, 1.5, 0.3, { log: 1, u: 's' }), K('fb', 'feedback', 0, 0.92, 0.4), K('tone', 'tone', 300, 12000, 3500, { log: 1, u: 'Hz' }), K('mix', 'mix', 0, 1, 0.3)] },
    chorus: { name: 'Chorus', about: 'width · shared', w: 5, fx: 1, ins: ['in'], outs: ['out'],
              knobs: [K('rate', 'rate', 0.05, 5, 0.6, { log: 1, u: 'Hz' }), K('depth', 'depth', 0, 1, 0.5), K('mix', 'mix', 0, 1, 0.5)] },
    verb:   { name: 'Verb',   about: 'reverb · shared', w: 5, fx: 1, ins: ['in'], outs: ['out'],
              knobs: [K('size', 'size', 0.3, 8, 2.2, { log: 1, u: 's' }), K('tone', 'tone', 500, 16000, 6000, { log: 1, u: 'Hz' }), K('mix', 'mix', 0, 1, 0.3)] },
    out:    { name: 'Out',    about: 'to your speakers', w: 4, fx: 1, ins: ['in'], outs: [],
              knobs: [K('lvl', 'volume', 0, 1.5, 0.7)] }
  };
  for (const t in DEFS) DEFS[t].type = t;
  SY.DEFS = DEFS;
  SY.ORDER = ['keys', 'vco', 'lfo', 'env', 'noise', 'mix', 'vcf', 'vca', 'ring', 'fold', 'drive', 'delay', 'chorus', 'verb', 'out'];
  SY.ONE = { keys: 1, out: 1 }; // only one of these per patch
  SY.isFx = type => !!(DEFS[type] && DEFS[type].fx);

  // knob position (0..1) <-> value
  SY.toPos = (d, v) => { if (d.log) return Math.log(v / d.min) / Math.log(d.max / d.min); const x = (v - d.min) / (d.max - d.min); return d.sq ? Math.sqrt(Math.max(0, x)) : x; };
  SY.fromPos = (d, x) => { x = Math.min(1, Math.max(0, x)); let v = d.log ? d.min * Math.pow(d.max / d.min, x) : d.min + (d.max - d.min) * (d.sq ? x * x : x); if (d.step) v = Math.round(v / d.step) * d.step; return v; };

  // fill in missing knob values, drop unknown modules and broken cables
  SY.norm = function (P) {
    P.v = 1; P.modules = (P.modules || []).filter(m => DEFS[m.type]);
    for (const m of P.modules) { m.k ||= {}; for (const d of DEFS[m.type].knobs) { if (d.sel ? !d.opts.includes(m.k[d.id]) : typeof m.k[d.id] !== 'number' || !isFinite(m.k[d.id])) m.k[d.id] = d.def; } }
    const ids = new Map(P.modules.map(m => [m.id, m]));
    P.cables = (P.cables || []).filter(c => { const a = ids.get(c.from[0]), b = ids.get(c.to[0]); return a && b && DEFS[a.type].outs.includes(c.from[1]) && DEFS[b.type].ins.includes(c.to[1]) && !(SY.isFx(a.type) && !SY.isFx(b.type)); });
    P.rev ||= 1; P.name ||= 'Untitled patch';
    return P;
  };

  // ---------------------------------------------------------------- small helpers
  const gain = (ctx, v) => { const n = ctx.createGain(); n.gain.value = v; return n; };
  const tgt = (ctx, param, v) => { const t = ctx.currentTime; param.cancelScheduledValues(t); param.setTargetAtTime(v, t, 0.012); };
  const perCtx = new WeakMap();
  const cacheOf = ctx => { let m = perCtx.get(ctx); if (!m) perCtx.set(ctx, m = new Map()); return m; };
  function pulseWave(ctx, w) {
    const m = cacheOf(ctx), key = 'pw' + w; if (m.has(key)) return m.get(key);
    const N = 128, re = new Float32Array(N), im = new Float32Array(N);
    for (let n = 1; n < N; n++) re[n] = 2 * Math.sin(n * Math.PI * w) / (n * Math.PI);
    const p = ctx.createPeriodicWave(re, im); m.set(key, p); return p;
  }
  function setWave(ctx, os, w) {
    if (w === 'tri') os.type = 'triangle'; else if (w === 'saw' || w === 'ramp') os.type = 'sawtooth';
    else if (w === 'pulse') os.setPeriodicWave(pulseWave(ctx, 0.25)); else if (w === 'thin') os.setPeriodicWave(pulseWave(ctx, 0.1));
    else if (w === 'square' || w === 'sine') os.type = w; else os.type = 'sine';
  }
  function noiseBuf(ctx, color) {
    const m = cacheOf(ctx), key = 'n' + color; if (m.has(key)) return m.get(key);
    const sr = ctx.sampleRate, b = ctx.createBuffer(1, sr * 2, sr), d = b.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0, last = 0;
    for (let i = 0; i < d.length; i++) {
      const w = Math.random() * 2 - 1;
      if (color === 'pink') { b0 = 0.99886 * b0 + w * 0.0555179; b1 = 0.99332 * b1 + w * 0.0750759; b2 = 0.969 * b2 + w * 0.153852; b3 = 0.8665 * b3 + w * 0.3104856; b4 = 0.55 * b4 + w * 0.5329522; b5 = -0.7616 * b5 - w * 0.016898; d[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362; b6 = w * 0.115926; }
      else if (color === 'brown') { last = (last + 0.02 * w) / 1.02; d[i] = last; }
      else d[i] = w;
    }
    let s = 0; for (let i = 0; i < d.length; i++) s += d[i] * d[i];
    const k = 0.33 / Math.sqrt(s / d.length); for (let i = 0; i < d.length; i++) d[i] *= k; // same loudness for every colour
    m.set(key, b); return b;
  }
  function randBuf(ctx) { // 16 random steps over one second, looped (sample and hold)
    const m = cacheOf(ctx); if (m.has('rnd')) return m.get('rnd');
    const sr = ctx.sampleRate, b = ctx.createBuffer(1, sr, sr), d = b.getChannelData(0), n = Math.floor(sr / 16);
    for (let s = 0; s < 16; s++) { const v = Math.random() * 2 - 1; for (let i = s * n; i < Math.min(sr, (s + 1) * n); i++) d[i] = v; }
    m.set('rnd', b); return b;
  }
  const curves = new Map();
  function driveCurve(x) {
    const key = 'd' + Math.round(x * 100); if (curves.has(key)) return curves.get(key);
    const k = 1 + x * 30, N = 2048, c = new Float32Array(N), n = Math.tanh(k);
    for (let i = 0; i < N; i++) { const v = i / (N - 1) * 2 - 1; c[i] = Math.tanh(k * v) / n; }
    curves.set(key, c); return c;
  }
  const FOLD = 16; // the folder's input is scaled down by this, so loud signals still fit the curve
  function foldCurve() {
    if (curves.has('fold')) return curves.get('fold');
    const N = 8192, c = new Float32Array(N);
    for (let i = 0; i < N; i++) { const v = i / (N - 1) * 2 - 1; c[i] = Math.sin(v * FOLD * Math.PI / 2); }
    curves.set('fold', c); return c;
  }
  function irBuf(ctx, size) {
    size = Math.round(Math.max(0.3, size) * 10) / 10;
    const m = cacheOf(ctx), key = 'ir' + size; if (m.has(key)) return m.get(key);
    const sr = ctx.sampleRate, n = Math.floor(sr * size), b = ctx.createBuffer(2, n, sr);
    for (let ch = 0; ch < 2; ch++) {
      const d = b.getChannelData(ch); let lp = 0;
      for (let i = 0; i < n; i++) { const t = i / sr, w = Math.random() * 2 - 1; lp += (w - lp) * (0.25 + 0.7 * Math.exp(-t * 3 / size)); d[i] = lp * Math.exp(-6.9 * t / size) * (t < 0.004 ? t / 0.004 : 1); }
    }
    m.set(key, b); return b;
  }
  const mixDry = x => x < 0.5 ? 1 : 2 - 2 * x, mixWet = x => x < 0.5 ? 2 * x : 1;

  // envelope with an analytic value so the release can start from wherever it is
  function Env(param, t, peak, a, d, s) {
    a = Math.max(a, 0.001); const tau = Math.max(d, 0.005) / 3;
    param.setValueAtTime(0, t); param.linearRampToValueAtTime(peak, t + a); param.setTargetAtTime(peak * s, t + a, tau);
    return {
      at(t2) { const dt = t2 - t; if (dt <= 0) return 0; if (dt < a) return peak * dt / a; return peak * s + (peak - peak * s) * Math.exp(-(dt - a) / tau); },
      release(t2, r) {
        const v = this.at(t2);
        if (t2 < t + a) { param.cancelScheduledValues(t); param.setValueAtTime(0, t); param.linearRampToValueAtTime(v, t2); }
        else { param.cancelScheduledValues(t2); param.setValueAtTime(v, t2); }
        param.setTargetAtTime(0, t2, Math.max(r, 0.005) / 4);
      }
    };
  }

  // ---------------------------------------------------------------- module builders
  // each returns { ins: {jack: AudioNode|AudioParam}, outs: {jack: AudioNode}, set: {knob: fn(v, k)} }
  // X (voice): ctx, t, vel, pitch (cents from C4), src [], rel [], gates [] ; conn: Set of connected input jacks
  const MAKE = {
    keys(ctx, k, X) {
      const gate = ctx.createConstantSource(), vel = ctx.createConstantSource(); gate.offset.value = 1; vel.offset.value = X.vel;
      X.src.push(gate, vel); X.gates.push(t2 => gate.offset.setValueAtTime(0, t2));
      return { ins: {}, outs: { pitch: X.pitch, gate, vel }, set: {} };
    },
    vco(ctx, k, X) {
      const os = ctx.createOscillator(); X.src.push(os); setWave(ctx, os, k.wave);
      const base = () => C4 * Math.pow(2, k.oct + k.semi / 12);
      os.frequency.value = base(); os.detune.value = k.fine;
      const fm = gain(ctx, k.fm), out = gain(ctx, k.lvl); fm.connect(os.detune); os.connect(out);
      return { ins: { pitch: os.detune, fm }, outs: { out }, set: {
        wave: v => setWave(ctx, os, v), oct: () => tgt(ctx, os.frequency, base()), semi: () => tgt(ctx, os.frequency, base()),
        fine: v => tgt(ctx, os.detune, v), fm: v => tgt(ctx, fm.gain, v), lvl: v => tgt(ctx, out.gain, v) } };
    },
    lfo(ctx, k, X) {
      let src;
      if (k.wave === 'random') { src = ctx.createBufferSource(); src.buffer = randBuf(ctx); src.loop = true; src.playbackRate.value = k.rate / 16; src._off = Math.random(); }
      else { src = ctx.createOscillator(); setWave(ctx, src, k.wave); src.frequency.value = k.rate; }
      X.src.push(src);
      const fade = gain(ctx, 1), out = gain(ctx, k.amt * (k.wave === 'ramp' ? -1 : 1));
      if (k.fade > 0.01) { fade.gain.setValueAtTime(0, X.t); fade.gain.linearRampToValueAtTime(1, X.t + k.fade); }
      src.connect(fade); fade.connect(out);
      return { ins: {}, outs: { out }, set: {
        rate: v => src.frequency ? tgt(ctx, src.frequency, v) : tgt(ctx, src.playbackRate, v / 16),
        amt: (v, kk) => tgt(ctx, out.gain, v * (kk.wave === 'ramp' ? -1 : 1)),
        wave: v => { if (src.frequency && v !== 'random') setWave(ctx, src, v); } } };
    },
    env(ctx, k, X) {
      const c = ctx.createConstantSource(); c.offset.value = 0; X.src.push(c);
      const e = Env(c.offset, X.t, 1 - k.vel + k.vel * X.vel, k.a, k.d, k.s);
      X.rel.push(t2 => { e.release(t2, k.r); return k.r; });
      const inv = gain(ctx, -1); c.connect(inv);
      return { ins: {}, outs: { out: c, inv }, set: {} };
    },
    noise(ctx, k, X) {
      const s = ctx.createBufferSource(); s.buffer = noiseBuf(ctx, k.color); s.loop = true; s._off = Math.random() * 1.8; X.src.push(s);
      const out = gain(ctx, k.lvl); s.connect(out);
      return { ins: {}, outs: { out }, set: { lvl: v => tgt(ctx, out.gain, v) } };
    },
    mix(ctx, k) {
      const out = gain(ctx, 1), ins = {}, set = {};
      for (const j of ['a', 'b', 'c', 'd']) { const n = gain(ctx, k[j]); n.connect(out); ins[j] = n; set[j] = v => tgt(ctx, n.gain, v); }
      return { ins, outs: { out }, set };
    },
    vcf(ctx, k, X) {
      const T = { lp: 'lowpass', hp: 'highpass', bp: 'bandpass', notch: 'notch' };
      const q = (kk, i) => (kk.type === 'lp' || kk.type === 'hp') ? (i ? -3 : -3 + kk.res * 30) : 0.6 + kk.res * 22;
      const fs = [], n = k.slope === '24' ? 2 : 1;
      for (let i = 0; i < n; i++) { const f = ctx.createBiquadFilter(); f.type = T[k.type]; f.frequency.value = k.freq; f.Q.value = q(k, i); if (i) fs[i - 1].connect(f); fs.push(f); }
      const cv1 = gain(ctx, k.amt1 * 6000), cv2 = gain(ctx, k.amt2 * 6000), tr = gain(ctx, k.track);
      X.pitch.connect(tr);
      for (const f of fs) { cv1.connect(f.detune); cv2.connect(f.detune); tr.connect(f.detune); }
      return { ins: { in: fs[0], cv1, cv2 }, outs: { out: fs[n - 1] }, set: {
        type: v => fs.forEach((f, i) => { f.type = T[v]; f.Q.value = q(Object.assign({}, k, { type: v }), i); }),
        freq: v => fs.forEach(f => tgt(ctx, f.frequency, v)), res: (v, kk) => fs.forEach((f, i) => tgt(ctx, f.Q, q(kk, i))),
        amt1: v => tgt(ctx, cv1.gain, v * 6000), amt2: v => tgt(ctx, cv2.gain, v * 6000), track: v => tgt(ctx, tr.gain, v) } };
    },
    vca(ctx, k, X, conn) {
      const a = gain(ctx, conn.has('cv') ? 0 : k.lvl), cv = gain(ctx, k.lvl); cv.connect(a.gain);
      return { ins: { in: a, cv }, outs: { out: a }, set: { lvl: v => tgt(ctx, conn.has('cv') ? cv.gain : a.gain, v) } };
    },
    ring(ctx, k) {
      const m = gain(ctx, 0), out = gain(ctx, k.lvl); m.connect(out);
      return { ins: { a: m, b: m.gain }, outs: { out }, set: { lvl: v => tgt(ctx, out.gain, v) } };
    },
    fold(ctx, k) {
      const pre = gain(ctx, (1 + k.fold * 7) / FOLD), cv = gain(ctx, k.amt * 6 / FOLD), ws = ctx.createWaveShaper(), out = gain(ctx, k.lvl);
      ws.curve = foldCurve(); ws.oversample = '2x'; pre.connect(ws); cv.connect(pre.gain); ws.connect(out);
      return { ins: { in: pre, cv }, outs: { out }, set: { fold: v => tgt(ctx, pre.gain, (1 + v * 7) / FOLD), amt: v => tgt(ctx, cv.gain, v * 6 / FOLD), lvl: v => tgt(ctx, out.gain, v) } };
    },
    drive(ctx, k) {
      const ws = ctx.createWaveShaper(), lp = ctx.createBiquadFilter(), out = gain(ctx, k.lvl);
      ws.curve = driveCurve(k.drive); ws.oversample = '2x'; lp.type = 'lowpass'; lp.frequency.value = k.tone; lp.Q.value = -3;
      ws.connect(lp); lp.connect(out);
      return { ins: { in: ws }, outs: { out }, set: { drive: v => { ws.curve = driveCurve(v); }, tone: v => tgt(ctx, lp.frequency, v), lvl: v => tgt(ctx, out.gain, v) } };
    },
    // shared (bus) modules below: X = { ctx, dest, src [] }
    delay(ctx, k, X) {
      const inp = gain(ctx, 1), out = gain(ctx, 1), dry = gain(ctx, mixDry(k.mix)), wet = gain(ctx, mixWet(k.mix));
      const d = ctx.createDelay(2), lp = ctx.createBiquadFilter(), fb = gain(ctx, k.fb);
      d.delayTime.value = k.time; lp.type = 'lowpass'; lp.frequency.value = k.tone; lp.Q.value = -3;
      inp.connect(dry); dry.connect(out); inp.connect(d); d.connect(lp); lp.connect(fb); fb.connect(d); lp.connect(wet); wet.connect(out);
      return { ins: { in: inp }, outs: { out }, set: { time: v => tgt(ctx, d.delayTime, v), fb: v => tgt(ctx, fb.gain, v), tone: v => tgt(ctx, lp.frequency, v),
        mix: v => { tgt(ctx, dry.gain, mixDry(v)); tgt(ctx, wet.gain, mixWet(v)); } } };
    },
    chorus(ctx, k, X) {
      const inp = gain(ctx, 1), out = gain(ctx, 1), dry = gain(ctx, mixDry(k.mix)), wet = gain(ctx, mixWet(k.mix) * 0.8);
      inp.connect(dry); dry.connect(out); wet.connect(out);
      const lfos = [], depths = [];
      [[0.013, -0.8, 1], [0.019, 0.8, 1.13]].forEach(([base, pan, rm]) => {
        const d = ctx.createDelay(0.1), l = ctx.createOscillator(), lg = gain(ctx, k.depth * 0.006), p = ctx.createStereoPanner();
        d.delayTime.value = base; l.frequency.value = k.rate * rm; l.connect(lg); lg.connect(d.delayTime); p.pan.value = pan;
        inp.connect(d); d.connect(p); p.connect(wet); X.src.push(l); lfos.push([l, rm]); depths.push(lg);
      });
      return { ins: { in: inp }, outs: { out }, set: { rate: v => lfos.forEach(([l, rm]) => tgt(ctx, l.frequency, v * rm)), depth: v => depths.forEach(g => tgt(ctx, g.gain, v * 0.006)),
        mix: v => { tgt(ctx, dry.gain, mixDry(v)); tgt(ctx, wet.gain, mixWet(v) * 0.8); } } };
    },
    verb(ctx, k, X) {
      const inp = gain(ctx, 1), out = gain(ctx, 1), dry = gain(ctx, mixDry(k.mix)), wet = gain(ctx, mixWet(k.mix));
      const cv = ctx.createConvolver(), lp = ctx.createBiquadFilter(); cv.buffer = irBuf(ctx, k.size); lp.type = 'lowpass'; lp.frequency.value = k.tone; lp.Q.value = -3;
      inp.connect(dry); dry.connect(out); inp.connect(cv); cv.connect(lp); lp.connect(wet); wet.connect(out);
      let tm = 0;
      return { ins: { in: inp }, outs: { out }, set: { size: v => { clearTimeout(tm); tm = setTimeout(() => { cv.buffer = irBuf(ctx, v); }, 120); }, tone: v => tgt(ctx, lp.frequency, v),
        mix: v => { tgt(ctx, dry.gain, mixDry(v)); tgt(ctx, wet.gain, mixWet(v)); } } };
    },
    out(ctx, k, X) { // 0.4: a patch at volume 70% sits about as loud as ST-1's own instruments
      const pre = gain(ctx, 0.25), ws = ctx.createWaveShaper(), n = gain(ctx, k.lvl * 0.4);
      ws.curve = outCurve(); pre.connect(ws); ws.connect(n); n.connect(X.dest);
      return { ins: { in: pre }, outs: {}, set: { lvl: v => tgt(ctx, n.gain, v * 0.4) } };
    }
  };

  // ---------------------------------------------------------------- graph analysis (cached per patch + rev)
  const graphCache = new WeakMap();
  function graph(P) {
    const c = graphCache.get(P); if (c && c.rev === P.rev && c.n === P.cables.length && c.m === P.modules.length) return c;
    const byId = new Map(P.modules.map(m => [m.id, m]));
    const fx = m => SY.isFx(m.type);
    // voice modules that can reach a shared module (anything else would never be heard)
    const into = new Map(); for (const cb of P.cables) { if (!into.has(cb.to[0])) into.set(cb.to[0], []); into.get(cb.to[0]).push(cb.from[0]); }
    const reach = new Set(), stack = P.modules.filter(fx).map(m => m.id);
    while (stack.length) { const id = stack.pop(); for (const f of into.get(id) || []) if (!reach.has(f)) { reach.add(f); stack.push(f); } }
    const voice = P.modules.filter(m => !fx(m) && reach.has(m.id)).map(m => m.id);
    const shared = P.modules.filter(fx).map(m => m.id);
    // cables that close a loop get a tiny delay, or Web Audio would silence the loop
    const back = new Set(), outsOf = new Map();
    P.cables.forEach((cb, i) => { if (!outsOf.has(cb.from[0])) outsOf.set(cb.from[0], []); outsOf.get(cb.from[0]).push([cb.to[0], i]); });
    const state = new Map();
    const dfs = id => { state.set(id, 1); for (const [to, i] of outsOf.get(id) || []) { if (!byId.has(to)) continue; const s = state.get(to); if (s === 1) back.add(i); else if (!s) dfs(to); } state.set(id, 2); };
    for (const m of P.modules) if (!state.get(m.id)) dfs(m.id);
    const conn = new Map(); for (const cb of P.cables) { if (!conn.has(cb.to[0])) conn.set(cb.to[0], new Set()); conn.get(cb.to[0]).add(cb.to[1]); }
    const g = { rev: P.rev, n: P.cables.length, m: P.modules.length, voice, shared, back, conn, byId };
    graphCache.set(P, g); return g;
  }
  // a cable that closes a loop: one block of delay (Web Audio needs it) and a soft clip so feedback can't run away
  function loopLink(ctx, o, n) {
    const d = ctx.createDelay(0.01), ws = ctx.createWaveShaper(); d.delayTime.value = 0; ws.curve = softCurve();
    o.connect(d); d.connect(ws); ws.connect(n);
  }
  function softCurve() {
    if (curves.has('soft')) return curves.get('soft');
    const N = 2048, c = new Float32Array(N); for (let i = 0; i < N; i++) { const v = (i / (N - 1) * 2 - 1) * 3; c[i] = Math.tanh(v); }
    curves.set('soft', c); return c;
  }
  function outCurve() { // clean up to 2, then rounds off, never past 3
    if (curves.has('out')) return curves.get('out');
    const N = 4096, c = new Float32Array(N); for (let i = 0; i < N; i++) { const r = (i / (N - 1) * 2 - 1) * 4, a = Math.abs(r); c[i] = Math.sign(r) * (a < 2 ? a : 2 + Math.tanh(a - 2)); }
    curves.set('out', c); return c;
  }

  // ---------------------------------------------------------------- shared bus (effects + out), one per output node and patch
  const buses = new WeakMap();
  const sigCache = new WeakMap();
  function sigOf(P) {
    const c = sigCache.get(P); if (c && c.rev === P.rev) return c.sig;
    const sig = JSON.stringify([P.modules.map(m => [m.id, m.type, SY.isFx(m.type) ? m.k : 0]), P.cables.map(c => [c.from, c.to])]);
    sigCache.set(P, { rev: P.rev, sig }); return sig;
  }
  SY.bus = function (ctx, dest, P) {
    let m = buses.get(dest); if (!m) buses.set(dest, m = new Map());
    const key = P.id + '|' + sigOf(P); let b = m.get(P.id);
    if (b && b.key === key) return b;
    if (b) b.dispose();
    b = buildBus(ctx, dest, P); b.key = key; b.users = 0; b.home = m; b.pid = P.id; m.set(P.id, b); return b;
  };
  // a bus with no notes for a while is taken down (ST-1 can give every faded note its own output node)
  const isOffline = ctx => typeof OfflineAudioContext !== 'undefined' && ctx instanceof OfflineAudioContext;
  function busUse(ctx, b) { b.users++; clearTimeout(b.idle); }
  function busFree(ctx, b) {
    b.users = Math.max(0, b.users - 1); if (b.users || isOffline(ctx)) return;
    clearTimeout(b.idle); b.idle = setTimeout(() => { if (!b.users && b.home.get(b.pid) === b) { b.dispose(); b.home.delete(b.pid); } }, 15000);
  }
  function buildBus(ctx, dest, P) {
    const G = graph(P), X = { ctx, dest, src: [] }, mods = new Map();
    for (const id of G.shared) { const md = G.byId.get(id); mods.set(id, MAKE[md.type](ctx, md.k, X, G.conn.get(id) || new Set())); }
    P.cables.forEach((cb, i) => {
      const a = mods.get(cb.from[0]), b = mods.get(cb.to[0]); if (!a || !b) return;
      const o = a.outs[cb.from[1]], n = b.ins[cb.to[1]]; if (!o || !n) return;
      if (G.back.has(i)) loopLink(ctx, o, n); else o.connect(n);
    });
    const t = ctx.currentTime; for (const s of X.src) s.start(t);
    return { mods, set(mid, kid, v, k) { const i = mods.get(mid); if (i && i.set[kid]) i.set[kid](v, k); },
      dispose() { for (const i of mods.values()) for (const n of Object.values(i.ins)) { if (n && n.gain) try { tgt(ctx, n.gain, 0); } catch (e) {} }
        setTimeout(() => { for (const s of X.src) try { s.stop(); } catch (e) {} for (const i of mods.values()) for (const n of Object.values(i.ins).concat(Object.values(i.outs))) try { n.disconnect && n.disconnect(); } catch (e) {} }, 300); } };
  }
  SY.dropBus = function (dest, id) { const m = buses.get(dest); if (m && m.has(id)) { m.get(id).dispose(); m.delete(id); } };

  // ---------------------------------------------------------------- one note
  // returns { stop(t), kill(t), nodes, set(mid, kid, v, k), endAt }
  SY.voice = function (ctx, dest, P, p, vel, t) {
    const bus = SY.bus(ctx, dest, P), G = graph(P);
    const keys = P.modules.find(m => m.type === 'keys'), oct = keys ? keys.k.oct || 0 : 0;
    const X = { t, vel, src: [], rel: [], gates: [] };
    const pc = ctx.createConstantSource(); pc.offset.value = (p - 60 + 12 * oct) * 100; X.src.push(pc); X.pitch = pc;
    const inst = new Map();
    for (const id of G.voice) { const md = G.byId.get(id); inst.set(id, MAKE[md.type](ctx, md.k, X, G.conn.get(id) || new Set())); }
    const gates = new Map();
    P.cables.forEach((cb, i) => {
      const a = inst.get(cb.from[0]); if (!a) return; const o = a.outs[cb.from[1]]; if (!o) return;
      const b = inst.get(cb.to[0]);
      if (b) { const n = b.ins[cb.to[1]]; if (!n) return; if (G.back.has(i)) loopLink(ctx, o, n); else o.connect(n); return; }
      const s = bus.mods.get(cb.to[0]); if (!s) return; const n = s.ins[cb.to[1]]; if (!n) return;
      const key = cb.to.join('.'); let gg = gates.get(key);
      if (!gg) { gg = ctx.createGain(); gg.gain.value = 0; gg.gain.setValueAtTime(0, t); gg.gain.linearRampToValueAtTime(1, t + 0.004); gg.connect(n); gates.set(key, gg); }
      o.connect(gg);
    });
    for (const s of X.src) s.start(t, s._off || 0);
    busUse(ctx, bus);
    const cleanup = () => { for (const gg of gates.values()) try { gg.disconnect(); } catch (e) {} busFree(ctx, bus); };
    X.src[0].onended = cleanup;
    let stopped = false;
    const v = {
      nodes: X.src, endAt: Infinity, t0: t, p,
      stop(t2) {
        if (stopped) return; stopped = true; t2 = Math.max(t2, t + 0.005);
        let tail = 0; for (const r of X.rel) tail = Math.max(tail, r(t2)); for (const g of X.gates) g(t2);
        const close = t2 + tail * 1.15;
        for (const gg of gates.values()) { gg.gain.setValueAtTime(1, close); gg.gain.linearRampToValueAtTime(0, close + 0.012); }
        v.endAt = close + 0.04; for (const s of X.src) try { s.stop(v.endAt); } catch (e) {}
      },
      kill(t2) {
        t2 = Math.max(t2, t + 0.005); stopped = true;
        for (const gg of gates.values()) { gg.gain.cancelScheduledValues(t2); gg.gain.setValueAtTime(gg.gain.value, t2); gg.gain.linearRampToValueAtTime(0, t2 + 0.01); }
        v.endAt = Math.min(v.endAt, t2 + 0.02); for (const s of X.src) try { s.stop(t2 + 0.02); } catch (e) {}
      },
      set(mid, kid, val, k) { const i = inst.get(mid); if (i && i.set[kid]) i.set[kid](val, k); }
    };
    return v;
  };

  // ---------------------------------------------------------------- saved patches (shared with ST-1 through localStorage)
  SY.LIB = 'sy1-patches';
  SY.lib = function () { try { const o = JSON.parse(localStorage.getItem(SY.LIB) || '{}'); return o && typeof o === 'object' ? o : {}; } catch (e) { return {}; } };
  SY.saveLib = function (o) { try { localStorage.setItem(SY.LIB, JSON.stringify(o)); return true; } catch (e) { return false; } };
  SY.find = function (id) { const l = SY.lib(); if (l[id]) return SY.norm(l[id]); const f = (SY.FACTORY || []).find(p => p.id === id); return f ? SY.norm(JSON.parse(JSON.stringify(f))) : null; };

  // ---------------------------------------------------------------- ST-1 Studio hookup
  // Patches show up in the sound tab as instruments 'sy:<patch id>'. A song keeps its own copy in song.sy,
  // so it still plays on another device, and that copy follows newer edits made in SY-1.
  SY.GROUP = 'SY-1 patches';
  SY.stRegister = function (ST, P, mine) {
    SY.norm(P);
    ST.INST['sy:' + P.id] = { id: 'sy:' + P.id, name: P.name, group: SY.GROUP, kind: 'sy', patch: P, mine: !!mine };
  };
  SY.stSync = function (ST, song) {
    if (!ST.INST_GROUPS.includes(SY.GROUP)) ST.INST_GROUPS.push(SY.GROUP);
    for (const id in ST.INST) if (ST.INST[id].kind === 'sy') delete ST.INST[id];
    const lib = SY.lib();
    // newest first for your own, then the factory ones
    Object.values(lib).sort((a, b) => (b.upd || 0) - (a.upd || 0)).forEach(p => SY.stRegister(ST, JSON.parse(JSON.stringify(p)), true));
    for (const p of SY.FACTORY || []) if (!ST.INST['sy:' + p.id]) SY.stRegister(ST, JSON.parse(JSON.stringify(p)), false);
    let changed = false;
    if (song && song.sy) for (const id in song.sy) {
      const mine = lib[id];
      if (mine && (mine.upd || 0) > (song.sy[id].upd || 0)) { song.sy[id] = JSON.parse(JSON.stringify(mine)); changed = true; }
      SY.stRegister(ST, song.sy[id], !!mine);
    }
    return changed;
  };
  SY.stPick = function (ST, song, instId) { // copy a patch into the song when a track starts using it
    if (!instId || !instId.startsWith('sy:')) return;
    const D = ST.INST[instId]; if (!D || !D.patch) return;
    song.sy ||= {}; song.sy[D.patch.id] = JSON.parse(JSON.stringify(D.patch));
    SY.stRegister(ST, song.sy[D.patch.id], D.mine);
  };
})();
