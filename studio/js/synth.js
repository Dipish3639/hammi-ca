// ST-1 sound engine: every instrument and drum kit is made from Web Audio nodes or from
// buffers we compute here, so nothing is downloaded. Works on AudioContext and OfflineAudioContext.
'use strict';
const ST = window.ST || (window.ST = {});
(function () {
  const mtof = p => 440 * Math.pow(2, (p - 69) / 12);
  const bufCache = new Map();      // key -> AudioBuffer (shared, same sample rate)
  const noiseCache = new Map();
  function noiseBuf(ctx) {
    const k = ctx.sampleRate;
    if (!noiseCache.has(k)) {
      const b = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate), d = b.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      noiseCache.set(k, b);
    }
    return noiseCache.get(k);
  }
  function noise(ctx, t) { const s = ctx.createBufferSource(); s.buffer = noiseBuf(ctx); s.loop = true; s.start(t, Math.random() * 1.5); return s; }
  // custom oscillator shapes: pulse of any width, or a list of harmonic levels
  const waveCache = new WeakMap();
  function wave(ctx, key, build) { let m = waveCache.get(ctx); if (!m) waveCache.set(ctx, m = new Map()); if (!m.has(key)) { const [re, im] = build(); m.set(key, ctx.createPeriodicWave(re, im)); } return m.get(key); }
  const pulseWave = (ctx, w) => wave(ctx, 'pw' + w, () => { const N = 96, re = new Float32Array(N), im = new Float32Array(N); for (let n = 1; n < N; n++) re[n] = 2 * Math.sin(n * Math.PI * w) / (n * Math.PI); return [re, im]; });
  const harmWave = (ctx, h) => wave(ctx, 'h' + h.join(','), () => { const N = h.length + 1, re = new Float32Array(N), im = new Float32Array(N); h.forEach((a, i) => { im[i + 1] = a; }); return [re, im]; });
  function shape(ctx, os, o) { if (o.type === 'pulse') os.setPeriodicWave(pulseWave(ctx, o.pw || 0.25)); else if (o.harm) os.setPeriodicWave(harmWave(ctx, o.harm)); else os.type = o.type || 'sawtooth'; }
  // amplitude wobble (tremolo) after a voice; returns the node the voice should feed
  function tremOut(ctx, out, I, t, list) {
    const tr = I.trem; if (!tr || typeof tr !== 'object') return out;
    const g = ctx.createGain(), l = ctx.createOscillator(), lg = ctx.createGain();
    g.gain.value = 1 - tr.depth / 2; l.type = tr.shape || 'sine'; l.frequency.value = tr.rate || 5; lg.gain.value = tr.depth / 2;
    l.connect(lg); lg.connect(g.gain); l.start(t); list.push(l); g.connect(out); return g;
  }
  function vibLfo(ctx, V, t, list) { // pitch wobble in cents, fades in after V.delay
    const l = ctx.createOscillator(), lg = ctx.createGain(); l.frequency.value = V.rate || 5;
    lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(V.depth || 10, t + (V.delay ?? 0.3) + 0.001);
    l.connect(lg); l.start(t); list.push(l); return lg;
  }

  // ---------- envelope helper (analytic value so a release can start anywhere) ----------
  function Env(param, t, peak, a, d, s, floor = 0) {
    a = Math.max(a, 0.002);
    param.cancelScheduledValues(t);
    param.setValueAtTime(floor, t);
    param.linearRampToValueAtTime(peak, t + a);
    const tau = Math.max(d, 0.005) / 3;
    param.setTargetAtTime(peak * s, t + a, tau);
    return {
      at(t2) { const dt = t2 - t; if (dt <= 0) return floor; if (dt < a) return floor + (peak - floor) * dt / a; return peak * s + (peak - peak * s) * Math.exp(-(dt - a) / tau); },
      release(t2, r, to = 0) {
        const v = this.at(t2);
        if (t2 < t + a + 1e-4) { param.cancelScheduledValues(t); param.setValueAtTime(floor, t); param.linearRampToValueAtTime(v, Math.max(t2, t + 0.001)); }
        else { param.cancelScheduledValues(t2); param.setValueAtTime(v, t2); }
        param.setTargetAtTime(to, t2, Math.max(r, 0.005) / 4);
      }
    };
  }

  // ---------- computed buffers: piano, plucked strings ----------
  function pianoBuf(ctx, p, layer, bright) {
    const key = 'pi' + ctx.sampleRate + '|' + p + '|' + layer + '|' + bright;
    if (bufCache.has(key)) return bufCache.get(key);
    const sr = ctx.sampleRate, f = mtof(p);
    const dur = Math.min(6, Math.max(1.4, 5.5 * Math.pow(220 / f, 0.45)));
    const n = Math.floor(sr * dur), L = ctx.createBuffer(2, n, sr), a = L.getChannelData(0), b = L.getChannelData(1);
    const B = 0.00012 * Math.pow(f / 110, 1.2);
    const base = Math.min(7, 3.2 * Math.pow(261 / f, 0.55));
    const maxN = Math.min(28, Math.floor(11000 / f));
    const tilt = layer === 0 ? 1.9 : layer === 1 ? 1.35 : 1.0;
    for (let k = 1; k <= maxN; k++) {
      const fk = k * f * Math.sqrt(1 + B * k * k);
      if (fk > sr * 0.45) break;
      let amp = Math.pow(k, -tilt) * (bright ? 1 + 0.25 * Math.min(k, 6) / 6 : 1);
      if (k % 7 === 0) amp *= 0.3; // hammer position notch
      const tau = base / (1 + 0.35 * (k - 1) * (layer === 2 ? 0.8 : 1.15));
      const det = 1 + (0.00045 + 0.0002 * Math.sin(k)) ;
      const w1 = 2 * Math.PI * fk / sr, w2 = 2 * Math.PI * fk * det / sr, ph = Math.random() * 6.28;
      const len = Math.min(n, Math.floor(tau * 7 * sr));
      for (let i = 0; i < len; i++) {
        const e = amp * Math.exp(-i / (tau * sr));
        const v1 = Math.sin(w1 * i + ph), v2 = Math.sin(w2 * i);
        a[i] += e * (0.62 * v1 + 0.38 * v2); b[i] += e * (0.38 * v1 + 0.62 * v2);
      }
    }
    // hammer thump
    const hl = Math.floor(sr * 0.025); let lp = 0;
    for (let i = 0; i < hl; i++) { lp += 0.25 * ((Math.random() * 2 - 1) - lp); const e = (1 - i / hl) ** 2 * 0.35 * (layer + 1) / 3; a[i] += lp * e; b[i] += lp * e; }
    const at = Math.floor(sr * 0.0015);
    let mx = 0; for (let i = 0; i < n; i++) { if (i < at) { a[i] *= i / at; b[i] *= i / at; } mx = Math.max(mx, Math.abs(a[i]), Math.abs(b[i])); }
    const g = 0.5 / (mx || 1); for (let i = 0; i < n; i++) { a[i] *= g; b[i] *= g; }
    bufCache.set(key, L); return L;
  }
  function pluckBuf(ctx, p, o) {
    const key = 'ks' + ctx.sampleRate + '|' + p + '|' + o.id;
    if (bufCache.has(key)) return bufCache.get(key);
    const sr = ctx.sampleRate, f = mtof(p);
    const dur = Math.min(o.len || 4, Math.max(0.8, (o.len || 4) * Math.pow(110 / f, 0.35)));
    const n = Math.floor(sr * dur), buf = ctx.createBuffer(1, n, sr), y = buf.getChannelData(0);
    const N = sr / f - 0.5, decay = o.decay ?? 0.996, br = o.bright ?? 0.5;
    const Ni = Math.ceil(N) + 2;
    // excitation: filtered noise burst (pick)
    let lp = 0;
    for (let i = 0; i < Ni && i < n; i++) { lp += br * ((Math.random() * 2 - 1) - lp); y[i] = lp; }
    // pick position comb
    const pp = Math.max(1, Math.floor(N * (o.pick ?? 0.15)));
    for (let i = Ni - 1; i >= pp; i--) y[i] -= 0.6 * y[i - pp];
    const fr = N - Math.floor(N), Nf = Math.floor(N);
    const stretch = o.stretch ?? 0.5;
    for (let i = Ni; i < n; i++) {
      const j = i - Nf; const x0 = y[j] * (1 - fr) + y[j - 1] * fr, x1 = y[j - 1] * (1 - fr) + y[j - 2] * fr;
      y[i] = decay * ((1 - stretch) * x0 + stretch * x1);
    }
    let mx = 0; for (let i = 0; i < n; i++) mx = Math.max(mx, Math.abs(y[i]));
    const g = 0.6 / (mx || 1); const fadeN = Math.floor(sr * 0.05);
    for (let i = 0; i < n; i++) { y[i] *= g; if (i > n - fadeN) y[i] *= (n - i) / fadeN; }
    bufCache.set(key, buf); return buf;
  }

  // ---------- voices ----------
  function bufVoice(ctx, out, buf, vel, t, o = {}) {
    const s = ctx.createBufferSource(); s.buffer = buf; if (o.rate) s.playbackRate.value = o.rate;
    const g = ctx.createGain(); let node = s;
    if (o.lp) { const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = o.lp; f.Q.value = 0.3; node.connect(f); node = f; }
    if (o.hp) { const f = ctx.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = o.hp; f.Q.value = 0.5; node.connect(f); node = f; }
    if (o.body) { const f = ctx.createBiquadFilter(); f.type = 'peaking'; f.frequency.value = o.body; f.Q.value = 1.2; f.gain.value = 6; node.connect(f); node = f; }
    node.connect(g); g.connect(out);
    const peak = o.gain * vel;
    g.gain.setValueAtTime(peak, t);
    s.start(t);
    return { stop(t2) { const r = o.rel || 0.25; g.gain.cancelScheduledValues(t2); g.gain.setValueAtTime(peak, t2); g.gain.setTargetAtTime(0, t2, r / 4); try { s.stop(t2 + r + 0.1); } catch (e) {} }, nodes: [s] };
  }

  function subVoice(ctx, out, I, p, vel, t) {
    const f = mtof(p + (I.trans || 0));
    const amp = ctx.createGain(); amp.gain.value = 0;
    let head = amp, filt = null;
    if (I.filter) {
      filt = ctx.createBiquadFilter(); filt.type = I.filter.type || 'lowpass'; filt.Q.value = I.filter.q ?? 1;
      const base = Math.min(18000, (I.filter.freq || 1000) * (I.filter.track ? Math.pow(f / 261, I.filter.track) : 1));
      const top = Math.min(18000, base * (1 + (I.filter.env || 0) * (0.5 + vel * 0.5)));
      const fe = Env(filt.frequency, t, top, I.filter.a ?? 0.005, I.filter.d ?? 0.3, base / top, base);
      filt.connect(amp); head = filt; filt._env = fe;
      if (I.flfo) { const l = ctx.createOscillator(), lg = ctx.createGain(); l.type = I.flfo.shape || 'sine'; l.frequency.value = I.flfo.rate || 2; lg.gain.value = base * (I.flfo.depth ?? 0.6); l.connect(lg); lg.connect(filt.frequency); l.start(t); filt._lfo = l; }
    }
    const oscs = [];
    if (filt && filt._lfo) oscs.push(filt._lfo);
    let lfo = null;
    if (I.vib) { lfo = ctx.createOscillator(); lfo.frequency.value = I.vib.rate || 5; const lg = ctx.createGain(); lg.gain.value = 0; lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(I.vib.depth || 10, t + (I.vib.delay || 0.3)); lfo.connect(lg); lfo._g = lg; lfo.start(t); oscs.push(lfo); }
    for (const o of I.osc) {
      const g = ctx.createGain(); g.gain.value = o.g ?? 0.3;
      if (o.type === 'noise') { const n = noise(ctx, t); let nn = n; if (o.hp) { const h = ctx.createBiquadFilter(); h.type = 'highpass'; h.frequency.value = o.hp; n.connect(h); nn = h; } nn.connect(g); g.connect(head); oscs.push(n); if (o.dec) { g.gain.setValueAtTime(o.g, t); g.gain.setTargetAtTime(o.sus || 0, t, o.dec / 3); } continue; }
      const voices = o.uni || 1;
      for (let u = 0; u < voices; u++) {
        const os = ctx.createOscillator(); shape(ctx, os, o);
        const spread = voices > 1 ? ((u / (voices - 1)) - 0.5) * (o.spread || 30) : 0;
        os.frequency.value = f * Math.pow(2, o.oct || 0);
        os.detune.value = (o.det || 0) + spread;
        if (I.glide && I._last) { os.frequency.setValueAtTime(mtof(I._last + (I.trans || 0)) * Math.pow(2, o.oct || 0), t); os.frequency.exponentialRampToValueAtTime(f * Math.pow(2, o.oct || 0), t + I.glide); }
        if (o.pitchEnv) { os.frequency.setValueAtTime(f * Math.pow(2, o.oct || 0) * o.pitchEnv, t); os.frequency.exponentialRampToValueAtTime(f * Math.pow(2, o.oct || 0), t + (o.pitchDec || 0.05)); }
        if (lfo) lfo._g.connect(os.detune);
        const ug = voices > 1 ? ctx.createGain() : null;
        if (ug) { ug.gain.value = 1 / Math.sqrt(voices); os.connect(ug); ug.connect(g); } else os.connect(g);
        os.start(t); oscs.push(os);
      }
      g.connect(head);
    }
    if (I.glide) I._last = p;
    let post = amp;
    if (I.drive) { const ws = ctx.createWaveShaper(); ws.curve = ST.fx.driveCurve(I.drive); amp.connect(ws); post = ws; }
    if (I.drive && I.post) { const l = ctx.createBiquadFilter(); l.type = 'lowpass'; l.frequency.value = I.post; post.connect(l); post = l; }
    if (I.out) { const g = ctx.createGain(); g.gain.value = I.out; post.connect(g); post = g; }
    post.connect(tremOut(ctx, out, I, t, oscs));
    const A = I.amp; const peak = (I.gain ?? 0.5) * (0.35 + 0.65 * vel);
    const env = Env(amp.gain, t, peak, A.a, A.d, A.s);
    return {
      stop(t2) { const r = A.r; env.release(t2, r); if (filt && I.filter.rel) filt._env.release(t2, r, I.filter.freq || 500); for (const o of oscs) try { o.stop(t2 + r + 0.1); } catch (e) {} },
      nodes: oscs
    };
  }

  function fmVoice(ctx, out, I, p, vel, t) {
    const f = mtof(p + (I.trans || 0));
    const car = ctx.createOscillator(), mod = ctx.createOscillator(), mg = ctx.createGain(), amp = ctx.createGain();
    car.type = I.car || 'sine'; mod.type = 'sine';
    car.frequency.value = f; mod.frequency.value = f * I.ratio; if (I.mdet) mod.detune.value = I.mdet;
    const idx = I.index * f * (0.4 + 0.6 * vel);
    Env(mg.gain, t, idx, I.ma || 0.002, I.md || 0.5, I.ms ?? 0.1);
    mod.connect(mg); mg.connect(car.frequency); car.connect(amp);
    let m2 = null;
    if (I.ratio2) { m2 = ctx.createOscillator(); const g2 = ctx.createGain(); m2.frequency.value = f * I.ratio2; Env(g2.gain, t, I.index2 * f, 0.001, I.md2 || 0.1, 0); m2.connect(g2); g2.connect(car.frequency); m2.start(t); }
    const list = [car, mod]; if (m2) list.push(m2);
    if (I.vib) { const vg = vibLfo(ctx, I.vib, t, list); vg.connect(car.detune); vg.connect(mod.detune); }
    let post = amp;
    if (I.lp) { const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = I.lp; amp.connect(lp); post = lp; }
    post.connect(tremOut(ctx, out, I, t, list));
    const A = I.amp, peak = (I.gain ?? 0.4) * (0.3 + 0.7 * vel);
    const env = Env(amp.gain, t, peak, A.a, A.d, A.s);
    car.start(t); mod.start(t);
    return { stop(t2) { env.release(t2, A.r); for (const o of list) try { o.stop(t2 + A.r + 0.1); } catch (e) {} }, nodes: list };
  }

  function organVoice(ctx, out, I, p, vel, t) {
    const f = mtof(p + (I.trans || 0));
    const amp = ctx.createGain(); amp.gain.value = 0;
    const ratios = [0.5, 1.5, 1, 2, 3, 4, 5, 6, 8];
    const oscs = [];
    const vg = I.vib ? vibLfo(ctx, I.vib, t, oscs) : null;
    I.bars.forEach((lv, i) => {
      if (!lv) return; const fr = f * ratios[i]; if (fr > 16000) return;
      const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = fr; if (vg) vg.connect(o.detune);
      const g = ctx.createGain(); g.gain.value = lv / 8 / 4; o.connect(g); g.connect(amp); o.start(t); oscs.push(o);
    });
    if (I.perc) { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = f * I.perc.r; g.gain.setValueAtTime(I.perc.g * 0.25, t); g.gain.setTargetAtTime(0, t, I.perc.d / 3); o.connect(g); g.connect(amp); o.start(t); oscs.push(o); }
    if (I.click) { const n = noise(ctx, t); const h = ctx.createBiquadFilter(); h.type = 'bandpass'; h.frequency.value = 3000; const g = ctx.createGain(); g.gain.setValueAtTime(0.08, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.012); n.connect(h); h.connect(g); g.connect(amp); oscs.push(n); }
    let post = amp;
    if (I.drive) { const ws = ctx.createWaveShaper(); ws.curve = ST.fx.driveCurve(I.drive); amp.connect(ws); post = ws; }
    if (I.out) { const g = ctx.createGain(); g.gain.value = I.out; post.connect(g); post = g; }
    post.connect(tremOut(ctx, out, I, t, oscs));
    const A = I.amp, env = Env(amp.gain, t, (I.gain ?? 0.5) * (0.6 + 0.4 * vel), A.a, A.d, A.s);
    return { stop(t2) { env.release(t2, A.r); for (const o of oscs) try { o.stop(t2 + A.r + 0.1); } catch (e) {} }, nodes: oscs };
  }

  // ---------- drum kits ----------
  const DRUMS = [
    { p: 36, n: 'Kick' }, { p: 38, n: 'Snare' }, { p: 39, n: 'Clap' }, { p: 37, n: 'Rim' },
    { p: 42, n: 'Closed hat' }, { p: 46, n: 'Open hat' }, { p: 41, n: 'Low tom' }, { p: 45, n: 'Mid tom' },
    { p: 48, n: 'High tom' }, { p: 49, n: 'Crash' }, { p: 51, n: 'Ride' }, { p: 70, n: 'Shaker' }, { p: 56, n: 'Cowbell' }, { p: 75, n: 'Clave' }
  ];
  const KITS = {
    k808: { kick: { f0: 160, f1: 46, pd: 0.08, dec: 0.9, click: 0.15, drive: 1.5 }, snare: { tone: 185, td: 0.12, nd: 0.18, nf: 1800, mix: 0.55 }, clap: { f: 1100, d: 0.25 }, hat: { hp: 7000, cd: 0.05, od: 0.4, metal: 1 }, tom: { base: 90, dec: 0.4 }, cym: { d: 1.6 }, cow: 1 },
    k909: { kick: { f0: 230, f1: 52, pd: 0.035, dec: 0.45, click: 0.5, drive: 2.5 }, snare: { tone: 200, td: 0.08, nd: 0.2, nf: 3500, mix: 0.75 }, clap: { f: 1300, d: 0.2 }, hat: { hp: 8500, cd: 0.04, od: 0.32, metal: 0.6 }, tom: { base: 110, dec: 0.3 }, cym: { d: 1.4 }, cow: 1 },
    acoustic: { kick: { f0: 120, f1: 55, pd: 0.03, dec: 0.32, click: 0.7, drive: 1.2, thud: 1 }, snare: { tone: 210, td: 0.07, nd: 0.22, nf: 2600, mix: 0.82, wires: 1 }, clap: { f: 1200, d: 0.18 }, hat: { hp: 6500, cd: 0.06, od: 0.55, metal: 0.25 }, tom: { base: 95, dec: 0.5 }, cym: { d: 2.2 }, cow: 0.8 },
    lofi: { kick: { f0: 140, f1: 50, pd: 0.05, dec: 0.4, click: 0.3, drive: 3 }, snare: { tone: 190, td: 0.09, nd: 0.16, nf: 1500, mix: 0.7 }, clap: { f: 900, d: 0.2 }, hat: { hp: 5500, cd: 0.05, od: 0.3, metal: 0.4 }, tom: { base: 100, dec: 0.3 }, cym: { d: 1.2 }, cow: 0.6, lp: 6500 },
    trap: { kick: { f0: 200, f1: 42, pd: 0.06, dec: 1.4, click: 0.25, drive: 2.2 }, snare: { tone: 220, td: 0.06, nd: 0.15, nf: 2800, mix: 0.8 }, clap: { f: 1500, d: 0.18 }, hat: { hp: 9000, cd: 0.03, od: 0.25, metal: 0.9 }, tom: { base: 85, dec: 0.5 }, cym: { d: 1.5 }, cow: 1 },
    electro: { kick: { f0: 300, f1: 60, pd: 0.02, dec: 0.3, click: 0.8, drive: 4 }, snare: { tone: 240, td: 0.05, nd: 0.12, nf: 4500, mix: 0.6 }, clap: { f: 1600, d: 0.14 }, hat: { hp: 10000, cd: 0.025, od: 0.2, metal: 0.8 }, tom: { base: 130, dec: 0.25 }, cym: { d: 1 }, cow: 1.2 },
    house: { kick: { f0: 180, f1: 50, pd: 0.045, dec: 0.5, click: 0.4, drive: 2 }, snare: { tone: 195, td: 0.08, nd: 0.18, nf: 3000, mix: 0.75 }, clap: { f: 1250, d: 0.24 }, hat: { hp: 8000, cd: 0.045, od: 0.35, metal: 0.7 }, tom: { base: 105, dec: 0.3 }, cym: { d: 1.5 }, cow: 1 },
    techno: { vol: 0.79, kick: { f0: 150, f1: 45, pd: 0.05, dec: 0.6, click: 0.35, drive: 5 }, snare: { tone: 180, td: 0.06, nd: 0.2, nf: 4000, mix: 0.85 }, clap: { f: 1000, d: 0.3 }, hat: { hp: 9500, cd: 0.03, od: 0.28, metal: 1 }, tom: { base: 80, dec: 0.4 }, cym: { d: 1.2 }, cow: 0.9, hp: 30 },
    boombap: { vol: 1.1, kick: { f0: 130, f1: 52, pd: 0.04, dec: 0.38, click: 0.6, drive: 2.5, thud: 1 }, snare: { tone: 185, td: 0.1, nd: 0.2, nf: 2000, mix: 0.75, wires: 1 }, clap: { f: 1000, d: 0.2 }, hat: { hp: 6000, cd: 0.06, od: 0.35, metal: 0.3 }, tom: { base: 95, dec: 0.35 }, cym: { d: 1.3 }, cow: 0.7, lp: 7500, crush: 10 },
    jazz: { vol: 0.92, kick: { f0: 110, f1: 60, pd: 0.03, dec: 0.28, click: 0.4, drive: 1, thud: 1 }, snare: { tone: 200, td: 0.05, nd: 0.45, nf: 1800, mix: 0.95, att: 0.04 }, clap: { f: 1100, d: 0.16 }, hat: { hp: 6000, cd: 0.08, od: 0.6, metal: 0.2 }, tom: { base: 100, dec: 0.55 }, cym: { d: 2.6 }, cow: 0.8, lp: 9000 },
    rock: { vol: 0.86, kick: { f0: 125, f1: 50, pd: 0.03, dec: 0.4, click: 0.9, drive: 2, thud: 1 }, snare: { tone: 190, td: 0.12, nd: 0.3, nf: 2400, mix: 0.75, wires: 1 }, clap: { f: 1200, d: 0.2 }, hat: { hp: 6500, cd: 0.07, od: 0.6, metal: 0.3 }, tom: { base: 85, dec: 0.65 }, cym: { d: 2.4 }, cow: 0.8, drive: 1.6 },
    k707: { kick: { f0: 200, f1: 55, pd: 0.03, dec: 0.35, click: 0.6, drive: 2 }, snare: { tone: 230, td: 0.07, nd: 0.15, nf: 3800, mix: 0.7 }, clap: { f: 1400, d: 0.18 }, hat: { hp: 8500, cd: 0.035, od: 0.3, metal: 0.5 }, tom: { base: 120, dec: 0.3 }, cym: { d: 1.3 }, cow: 1.1, lp: 11000 },
    vintage: { vol: 1.44, kick: { f0: 95, f1: 60, pd: 0.03, dec: 0.25, click: 0.1, drive: 1 }, snare: { tone: 260, td: 0.05, nd: 0.08, nf: 5000, mix: 0.6 }, clap: { f: 1500, d: 0.1 }, hat: { hp: 9000, cd: 0.02, od: 0.12, metal: 0.1 }, tom: { base: 150, dec: 0.2, bend: 1.1 }, cym: { d: 0.8 }, cow: 1.3, lp: 8000 },
    chip: { vol: 0.85, kick: { f0: 220, f1: 50, pd: 0.06, dec: 0.25, click: 0, drive: 8, type: 'square' }, snare: { tone: 300, td: 0.04, nd: 0.14, nf: 3000, mix: 0.9 }, clap: { f: 2000, d: 0.12 }, hat: { hp: 7000, cd: 0.03, od: 0.18, metal: 0 }, tom: { base: 120, dec: 0.18, type: 'square', bend: 2 }, cym: { d: 0.6 }, cow: 1.5, crush: 4, lp: 10000 },
    dnb: { kick: { f0: 210, f1: 55, pd: 0.03, dec: 0.3, click: 0.7, drive: 3 }, snare: { tone: 230, td: 0.07, nd: 0.16, nf: 3500, mix: 0.7 }, clap: { f: 1500, d: 0.16 }, hat: { hp: 9000, cd: 0.025, od: 0.22, metal: 0.6 }, tom: { base: 120, dec: 0.28 }, cym: { d: 1.4 }, cow: 1.1, hp: 25 },
    industrial: { vol: 0.52, kick: { f0: 160, f1: 40, pd: 0.06, dec: 0.5, click: 0.8, drive: 9 }, snare: { tone: 170, td: 0.1, nd: 0.25, nf: 2500, mix: 0.85 }, clap: { f: 900, d: 0.3 }, hat: { hp: 6000, cd: 0.05, od: 0.4, metal: 1 }, tom: { base: 70, dec: 0.45 }, cym: { d: 1.8 }, cow: 0.6, drive: 3.5 },
    perc: { vol: 1.33, kick: { f0: 90, f1: 65, pd: 0.02, dec: 0.3, click: 0.3, drive: 1, thud: 1 }, snare: { tone: 330, td: 0.05, nd: 0.06, nf: 5000, mix: 0.4 }, clap: { f: 1300, d: 0.12 }, hat: { hp: 7500, cd: 0.04, od: 0.25, metal: 0 }, tom: { base: 190, dec: 0.22, bend: 1.12 }, cym: { d: 1 }, cow: 1, lp: 12000 },
  };
  function drumHit(ctx, out, kit, p, vel, t) {
    const K = KITS[kit] || KITS.k808; const nodes = [];
    let dest = out;
    const pre = n => { n.connect(dest); dest = n; };
    if (K.vol) { const g = ctx.createGain(); g.gain.value = K.vol; pre(g); }
    if (K.crush) { const w = ctx.createWaveShaper(); w.curve = ST.fx.crushCurve(K.crush); pre(w); }
    if (K.drive) { const w = ctx.createWaveShaper(); w.curve = ST.fx.driveCurve(K.drive); const g = ctx.createGain(); g.gain.value = 0.8; g.connect(dest); dest = g; pre(w); }
    if (K.hp) { const h = ctx.createBiquadFilter(); h.type = 'highpass'; h.frequency.value = K.hp; pre(h); }
    if (K.lp) { const l = ctx.createBiquadFilter(); l.type = 'lowpass'; l.frequency.value = K.lp; pre(l); }
    const v = 0.25 + 0.75 * vel;
    const env = (g, peak, d, at = 0.001) => { g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(peak, t + at); g.gain.exponentialRampToValueAtTime(0.0001, t + at + d); };
    const osc = (type, f) => { const o = ctx.createOscillator(); o.type = type; o.frequency.value = f; o.start(t); nodes.push(o); return o; };
    const nz = () => { const n = noise(ctx, t); nodes.push(n); return n; };
    const filt = (type, f, q = 0.7) => { const b = ctx.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; return b; };
    const gain = () => ctx.createGain();
    let end = 0.5;
    if (p === 36 || p === 35) {
      const k = K.kick, o = osc(k.type || 'sine', k.f0), g = gain();
      o.frequency.setValueAtTime(k.f0, t); o.frequency.exponentialRampToValueAtTime(k.f1, t + k.pd);
      env(g, 0.9 * v, k.dec, 0.002);
      const ws = ctx.createWaveShaper(); ws.curve = ST.fx.driveCurve(k.drive); o.connect(ws); ws.connect(g); g.connect(dest);
      if (k.click) { const c = nz(), cf = filt('highpass', 1500), cg = gain(); env(cg, k.click * 0.5 * v, 0.008); c.connect(cf); cf.connect(cg); cg.connect(dest); }
      if (k.thud) { const n = nz(), lf = filt('lowpass', 300), ng = gain(); env(ng, 0.4 * v, 0.06); n.connect(lf); lf.connect(ng); ng.connect(dest); }
      end = k.dec + 0.1;
    } else if (p === 38 || p === 40) {
      const s = K.snare, o = osc('triangle', s.tone), og = gain(); o.frequency.exponentialRampToValueAtTime(s.tone * 0.75, t + 0.04);
      env(og, (1 - s.mix) * 0.9 * v, s.td); o.connect(og); og.connect(dest);
      const o2 = osc('sine', s.tone * 1.6), o2g = gain(); env(o2g, (1 - s.mix) * 0.4 * v, s.td * 0.7); o2.connect(o2g); o2g.connect(dest);
      const n = nz(), hf = filt('highpass', s.nf * 0.5), bf = filt('peaking', s.nf, 1); bf.gain.value = 6; const ng = gain(); env(ng, s.mix * 0.8 * v, s.nd, s.att || 0.001);
      n.connect(hf); hf.connect(bf); bf.connect(ng); ng.connect(dest); end = s.nd + 0.1;
    } else if (p === 39) {
      const c = K.clap, n = nz(), bf = filt('bandpass', c.f, 1.4), g = gain();
      g.gain.setValueAtTime(0, t);
      for (let i = 0; i < 3; i++) { g.gain.setValueAtTime(0.9 * v, t + i * 0.011); g.gain.exponentialRampToValueAtTime(0.05, t + i * 0.011 + 0.009); }
      g.gain.setValueAtTime(0.8 * v, t + 0.034); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.034 + c.d);
      n.connect(bf); bf.connect(g); g.connect(dest); end = c.d + 0.1;
    } else if (p === 37) {
      const o = osc('triangle', 820), g = gain(), hf = filt('highpass', 600); env(g, 0.6 * v, 0.03); o.connect(hf); hf.connect(g); g.connect(dest);
      const n = nz(), nf = filt('bandpass', 4000, 2), ng = gain(); env(ng, 0.3 * v, 0.02); n.connect(nf); nf.connect(ng); ng.connect(dest); end = 0.1;
    } else if (p === 42 || p === 44 || p === 46 || p === 51) {
      const h = K.hat, open = p === 46, ride = p === 51; const g = gain(); const hp = filt('highpass', ride ? h.hp * 0.7 : h.hp), bp = filt('bandpass', ride ? 6000 : 10000, 0.6);
      const d = ride ? 1.2 : open ? h.od : h.cd;
      if (h.metal > 0.3) { [263, 400, 421, 474, 587, 845].forEach(fr => { const o = osc('square', fr * (ride ? 1.5 : 2)); const og = gain(); og.gain.value = h.metal / 6; o.connect(og); og.connect(bp); }); }
      const n = nz(), ng = gain(); ng.gain.value = 1 - h.metal * 0.6; n.connect(ng); ng.connect(bp);
      bp.connect(hp); hp.connect(g); env(g, (ride ? 0.35 : 0.55) * v, d); g.connect(dest); end = d + 0.1;
      if (ride) { const o = osc('sine', 5200), og = gain(); env(og, 0.06 * v, 0.6); o.connect(og); og.connect(dest); }
    } else if (p === 41 || p === 43 || p === 45 || p === 47 || p === 48 || p === 50) {
      const T = K.tom, mul = p <= 43 ? 1 : p <= 47 ? 1.35 : 1.8, f = T.base * mul;
      const o = osc(T.type || 'sine', f * (T.bend || 1.6)), g = gain(); o.frequency.exponentialRampToValueAtTime(f, t + 0.06); env(g, 0.8 * v, T.dec); o.connect(g); g.connect(dest);
      const n = nz(), lf = filt('lowpass', 2500), ng = gain(); env(ng, 0.12 * v, 0.04); n.connect(lf); lf.connect(ng); ng.connect(dest); end = T.dec + 0.1;
    } else if (p === 49 || p === 57) {
      const d = K.cym.d, n = nz(), hp = filt('highpass', 4000), g = gain(); env(g, 0.45 * v, d, 0.003);
      [340, 525, 610, 790, 1020].forEach(fr => { const o = osc('square', fr * 3.1); const og = gain(); og.gain.value = 0.04; o.connect(og); og.connect(hp); });
      n.connect(hp); hp.connect(g); g.connect(dest); end = d + 0.1;
    } else if (p === 70 || p === 69) {
      const n = nz(), bp = filt('bandpass', 7000, 1.5), g = gain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.35 * v, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.08);
      n.connect(bp); bp.connect(g); g.connect(dest); end = 0.15;
    } else if (p === 56) {
      const g = gain(), bp = filt('bandpass', 2600, 1.2); [540, 800].forEach(fr => { const o = osc('square', fr * K.cow); o.connect(bp); }); env(g, 0.35 * v, 0.28); bp.connect(g); g.connect(dest); end = 0.35;
    } else if (p === 75 || p === 76) {
      const o = osc('sine', 2500), g = gain(); env(g, 0.5 * v, 0.04); o.connect(g); g.connect(dest); end = 0.08;
    } else {
      const o = osc('sine', mtof(p)), g = gain(); env(g, 0.4 * v, 0.2); o.connect(g); g.connect(dest);
    }
    for (const n of nodes) try { n.stop(t + end + 0.05); } catch (e) {}
    return { stop() {}, nodes, kill(t2) { for (const n of nodes) try { n.stop(t2); } catch (e) {} } };
  }

  // ---------- instrument list ----------
  const I = {};
  const add = (id, name, group, def) => { I[id] = Object.assign({ id, name, group }, def); };
  // keys
  add('grand', 'Grand piano', 'Keys', { kind: 'piano', bright: 0, gain: 0.9 });
  add('bright', 'Bright piano', 'Keys', { kind: 'piano', bright: 1, gain: 0.85 });
  add('upright', 'Felt piano', 'Keys', { kind: 'piano', bright: 0, felt: 1, gain: 1 });
  add('epiano', 'Electric piano', 'Keys', { kind: 'fm', ratio: 1, index: 1.6, md: 1.2, ms: 0.05, ratio2: 14, index2: 0.25, md2: 0.03, amp: { a: 0.002, d: 2.2, s: 0.15, r: 0.35 }, gain: 0.45 });
  add('reed', 'Reed piano', 'Keys', { kind: 'fm', ratio: 1, index: 3, md: 0.5, ms: 0.25, car: 'triangle', amp: { a: 0.003, d: 1.4, s: 0.2, r: 0.25 }, gain: 0.35 });
  add('organ', 'Drawbar organ', 'Keys', { kind: 'organ', bars: [8, 8, 8, 0, 0, 0, 0, 0, 0], click: 1, amp: { a: 0.005, d: 0.1, s: 1, r: 0.06 }, gain: 0.45 });
  add('jazzorgan', 'Jazz organ', 'Keys', { kind: 'organ', bars: [8, 8, 8, 8, 0, 0, 0, 0, 8], click: 1, amp: { a: 0.005, d: 0.1, s: 1, r: 0.06 }, gain: 0.35 });
  add('church', 'Pipe organ', 'Keys', { kind: 'organ', bars: [6, 0, 8, 6, 4, 5, 0, 3, 4], amp: { a: 0.06, d: 0.1, s: 1, r: 0.4 }, gain: 0.38 });
  add('clav', 'Clav', 'Keys', { kind: 'pluck', bright: 0.95, decay: 0.993, pick: 0.06, len: 1.6, gain: 0.7, rel: 0.08 });
  add('musicbox', 'Music box', 'Keys', { kind: 'fm', ratio: 5.07, index: 0.9, md: 0.6, ms: 0, amp: { a: 0.001, d: 1.6, s: 0, r: 0.6 }, gain: 0.35, trans: 12 });
  add('celesta', 'Celesta', 'Keys', { kind: 'fm', ratio: 4, index: 0.6, md: 0.4, ms: 0, amp: { a: 0.001, d: 1.8, s: 0, r: 0.5 }, gain: 0.4 });
  // mallets & bells
  add('marimba', 'Marimba', 'Mallets', { kind: 'fm', ratio: 4, index: 1.2, md: 0.08, ms: 0, amp: { a: 0.001, d: 0.55, s: 0, r: 0.2 }, gain: 0.55 });
  add('vibes', 'Vibraphone', 'Mallets', { kind: 'fm', ratio: 3.5, index: 0.5, md: 0.3, ms: 0, amp: { a: 0.002, d: 2.8, s: 0, r: 0.6 }, gain: 0.4, trem: 1 });
  add('kalimba', 'Kalimba', 'Mallets', { kind: 'fm', ratio: 6.3, index: 1.4, md: 0.04, ms: 0, amp: { a: 0.001, d: 0.9, s: 0, r: 0.3 }, gain: 0.5 });
  add('bell', 'Bell', 'Mallets', { kind: 'fm', ratio: 3.5, index: 2.5, md: 2.5, ms: 0, amp: { a: 0.001, d: 3.5, s: 0, r: 1.2 }, gain: 0.3 });
  add('steeldrum', 'Steel drum', 'Mallets', { kind: 'fm', ratio: 2.4, index: 1.5, md: 0.2, ms: 0.1, amp: { a: 0.002, d: 0.6, s: 0.05, r: 0.3 }, gain: 0.4 });
  add('glock', 'Glockenspiel', 'Mallets', { kind: 'fm', ratio: 2.76, index: 0.7, md: 0.15, ms: 0, amp: { a: 0.001, d: 1.5, s: 0, r: 0.6 }, gain: 0.35, trans: 12 });
  // guitars & plucked
  add('nylon', 'Nylon guitar', 'Guitars', { kind: 'pluck', bright: 0.45, decay: 0.997, pick: 0.18, len: 4, gain: 0.8, lp: 4500 });
  add('steel', 'Steel guitar', 'Guitars', { kind: 'pluck', bright: 0.75, decay: 0.998, pick: 0.12, len: 5, gain: 0.75 });
  add('electric', 'Clean electric', 'Guitars', { kind: 'pluck', bright: 0.6, decay: 0.999, pick: 0.2, len: 5, gain: 0.7, lp: 3500 });
  add('dirty', 'Crunch guitar', 'Guitars', { kind: 'pluck', bright: 0.7, decay: 0.9993, pick: 0.15, len: 5, gain: 0.5, dist: 6, lp: 4000 });
  add('harp', 'Harp', 'Guitars', { kind: 'pluck', bright: 0.35, decay: 0.998, pick: 0.5, len: 5, gain: 0.8 });
  add('koto', 'Koto', 'World', { kind: 'pluck', bright: 0.8, decay: 0.997, pick: 0.08, len: 3, gain: 0.7, stretch: 0.3 });
  add('banjo', 'Banjo', 'Guitars', { kind: 'pluck', bright: 0.9, decay: 0.993, pick: 0.1, len: 2, gain: 0.7 });
  // bass
  add('fingerbass', 'Finger bass', 'Bass', { kind: 'pluck', bright: 0.3, decay: 0.998, pick: 0.25, len: 3, gain: 1, lp: 1800, rel: 0.08 });
  add('synthbass', 'Synth bass', 'Bass', { kind: 'sub', osc: [{ type: 'sawtooth', g: 0.3 }, { type: 'square', oct: -1, g: 0.25 }], filter: { freq: 300, q: 4, env: 6, d: 0.25 }, amp: { a: 0.003, d: 0.4, s: 0.7, r: 0.08 }, gain: 0.6 });
  add('subbass', 'Sub bass', 'Bass', { kind: 'sub', osc: [{ type: 'sine', g: 0.6 }, { type: 'triangle', g: 0.15 }], amp: { a: 0.005, d: 0.2, s: 0.9, r: 0.1 }, gain: 0.7 });
  add('808', '808 bass', 'Bass', { kind: 'sub', osc: [{ type: 'sine', g: 0.7, pitchEnv: 2, pitchDec: 0.04 }], drive: 3, amp: { a: 0.002, d: 1.5, s: 0.5, r: 0.3 }, gain: 0.6, glide: 0.06 });
  add('acid', 'Acid bass', 'Bass', { kind: 'sub', osc: [{ type: 'sawtooth', g: 0.35 }], filter: { freq: 260, q: 14, env: 10, d: 0.18 }, amp: { a: 0.002, d: 0.3, s: 0.6, r: 0.05 }, gain: 0.5, glide: 0.05 });
  add('reesebass', 'Reese bass', 'Bass', { kind: 'sub', osc: [{ type: 'sawtooth', g: 0.3, uni: 3, spread: 40 }], filter: { freq: 500, q: 2, env: 1, d: 0.5 }, amp: { a: 0.005, d: 0.3, s: 0.9, r: 0.12 }, gain: 0.5 });
  add('fmbass', 'FM bass', 'Bass', { kind: 'fm', ratio: 1, index: 2.5, md: 0.2, ms: 0.15, amp: { a: 0.002, d: 0.5, s: 0.6, r: 0.08 }, gain: 0.55 });
  // synths
  add('saw', 'Saw lead', 'Synths', { kind: 'sub', osc: [{ type: 'sawtooth', g: 0.3 }, { type: 'sawtooth', det: 8, g: 0.3 }], filter: { freq: 2500, q: 2, env: 1.5, d: 0.3, track: 0.5 }, amp: { a: 0.005, d: 0.2, s: 0.8, r: 0.15 }, gain: 0.35, vib: { rate: 5.5, depth: 12, delay: 0.4 } });
  add('square', 'Square lead', 'Synths', { kind: 'sub', osc: [{ type: 'square', g: 0.35 }], filter: { freq: 3000, q: 1, env: 0.5, d: 0.2 }, amp: { a: 0.004, d: 0.1, s: 0.85, r: 0.1 }, gain: 0.32, vib: { rate: 6, depth: 15, delay: 0.3 } });
  add('supersaw', 'Supersaw', 'Synths', { kind: 'sub', osc: [{ type: 'sawtooth', g: 0.35, uni: 7, spread: 45 }], filter: { freq: 5000, q: 0.7, track: 0.3 }, amp: { a: 0.01, d: 0.3, s: 0.85, r: 0.3 }, gain: 0.3 });
  add('pluck', 'Synth pluck', 'Synths', { kind: 'sub', osc: [{ type: 'sawtooth', g: 0.3 }, { type: 'square', det: 7, g: 0.2 }], filter: { freq: 400, q: 3, env: 12, d: 0.18, track: 0.6 }, amp: { a: 0.002, d: 0.35, s: 0, r: 0.2 }, gain: 0.45 });
  add('arp', 'Arp synth', 'Synths', { kind: 'sub', osc: [{ type: 'square', g: 0.3 }, { type: 'sawtooth', oct: 1, g: 0.1 }], filter: { freq: 900, q: 6, env: 5, d: 0.12, track: 0.5 }, amp: { a: 0.002, d: 0.2, s: 0.2, r: 0.1 }, gain: 0.4 });
  add('chip', 'Chiptune', 'Synths', { kind: 'sub', osc: [{ type: 'square', g: 0.3 }], amp: { a: 0.001, d: 0.05, s: 0.9, r: 0.02 }, gain: 0.25, vib: { rate: 7, depth: 20, delay: 0.25 } });
  add('wobble', 'Wobble', 'Synths', { kind: 'sub', osc: [{ type: 'sawtooth', g: 0.3, uni: 2, spread: 20 }, { type: 'square', oct: -1, g: 0.2 }], filter: { freq: 700, q: 8, env: 3, d: 0.4 }, amp: { a: 0.01, d: 0.2, s: 0.9, r: 0.1 }, gain: 0.45 });
  add('brass', 'Synth brass', 'Synths', { kind: 'sub', osc: [{ type: 'sawtooth', g: 0.3 }, { type: 'sawtooth', det: -6, g: 0.3 }], filter: { freq: 700, q: 1.5, env: 4, a: 0.08, d: 0.4, track: 0.6 }, amp: { a: 0.04, d: 0.3, s: 0.8, r: 0.2 }, gain: 0.35 });
  // pads & strings
  add('strings', 'String section', 'Pads & strings', { kind: 'sub', osc: [{ type: 'sawtooth', g: 0.25, uni: 4, spread: 18 }], filter: { freq: 2200, q: 0.5, track: 0.4 }, amp: { a: 0.25, d: 0.5, s: 0.9, r: 0.6 }, gain: 0.32, vib: { rate: 5, depth: 8, delay: 0.5 } });
  add('pizz', 'Pizzicato', 'Pads & strings', { kind: 'pluck', bright: 0.4, decay: 0.994, pick: 0.3, len: 1.2, gain: 0.75, lp: 3000 });
  add('cello', 'Cello', 'Pads & strings', { kind: 'sub', osc: [{ type: 'sawtooth', g: 0.3 }, { type: 'sawtooth', det: 5, g: 0.2 }], filter: { freq: 1200, q: 1.2, track: 0.5 }, amp: { a: 0.12, d: 0.3, s: 0.9, r: 0.3 }, gain: 0.4, vib: { rate: 5.2, depth: 14, delay: 0.35 } });
  add('warmpad', 'Warm pad', 'Pads & strings', { kind: 'sub', osc: [{ type: 'sawtooth', g: 0.2, uni: 3, spread: 22 }, { type: 'triangle', oct: -1, g: 0.25 }], filter: { freq: 900, q: 1, env: 1.2, a: 0.8, d: 1.5 }, amp: { a: 0.8, d: 1, s: 0.9, r: 1.2 }, gain: 0.35 });
  add('glasspad', 'Glass pad', 'Pads & strings', { kind: 'fm', ratio: 2, index: 1.2, ma: 0.6, md: 2, ms: 0.6, amp: { a: 0.6, d: 1, s: 0.85, r: 1.5 }, gain: 0.3 });
  add('choir', 'Choir', 'Pads & strings', { kind: 'sub', osc: [{ type: 'sawtooth', g: 0.25, uni: 3, spread: 15 }], filter: { type: 'bandpass', freq: 800, q: 1.5 }, amp: { a: 0.35, d: 0.5, s: 0.9, r: 0.7 }, gain: 0.7, vib: { rate: 4.8, depth: 10, delay: 0.4 } });
  add('airpad', 'Air pad', 'Pads & strings', { kind: 'sub', osc: [{ type: 'triangle', g: 0.3, uni: 2, spread: 12 }, { type: 'noise', g: 0.04, hp: 4000 }], filter: { freq: 2500, q: 0.5 }, amp: { a: 1.2, d: 1, s: 0.9, r: 2 }, gain: 0.35 });
  // winds
  add('flute', 'Flute', 'Winds', { kind: 'sub', osc: [{ type: 'sine', g: 0.5 }, { type: 'triangle', oct: 1, g: 0.06 }, { type: 'noise', g: 0.1, hp: 2000, dec: 0.15, sus: 0.025 }], amp: { a: 0.06, d: 0.2, s: 0.85, r: 0.12 }, gain: 0.45, vib: { rate: 5, depth: 12, delay: 0.35 } });
  add('pan', 'Pan flute', 'Winds', { kind: 'sub', osc: [{ type: 'sine', g: 0.5 }, { type: 'noise', g: 0.18, hp: 1500, dec: 0.1, sus: 0.04 }], amp: { a: 0.03, d: 0.3, s: 0.7, r: 0.2 }, gain: 0.45 });
  add('clarinet', 'Clarinet', 'Winds', { kind: 'sub', osc: [{ type: 'square', g: 0.3 }], filter: { freq: 1400, q: 0.7, track: 0.6 }, amp: { a: 0.04, d: 0.2, s: 0.85, r: 0.1 }, gain: 0.35, vib: { rate: 5, depth: 6, delay: 0.5 } });
  add('trumpet', 'Trumpet', 'Brass', { kind: 'sub', osc: [{ type: 'sawtooth', g: 0.35 }], filter: { freq: 900, q: 2, env: 3, a: 0.04, d: 0.2, track: 0.7 }, amp: { a: 0.03, d: 0.2, s: 0.8, r: 0.1 }, gain: 0.35, vib: { rate: 5.5, depth: 10, delay: 0.4 } });
  add('sax', 'Sax', 'Winds', { kind: 'fm', ratio: 1, index: 2.2, ma: 0.05, md: 0.3, ms: 0.6, car: 'sawtooth', lp: 2500, amp: { a: 0.04, d: 0.2, s: 0.8, r: 0.12 }, gain: 0.25 });

  // ---------- added 2026-12-18: way more sounds ----------
  const ORG = { a: 0.005, d: 0.1, s: 1, r: 0.06 };
  // keys
  add('honky', 'Honky-tonk piano', 'Keys', { kind: 'piano', bright: 1, honky: 16, gain: 0.7 });
  add('lofipiano', 'Lo-fi piano', 'Keys', { kind: 'piano', bright: 0, honky: 6, lp: 950, gain: 1 });
  add('toypiano', 'Toy piano', 'Keys', { kind: 'fm', ratio: 4.2, index: 1.5, md: 0.15, ms: 0, amp: { a: 0.001, d: 1, s: 0, r: 0.2 }, gain: 0.4, trans: 12 });
  add('suitcase', 'Suitcase keys', 'Keys', { kind: 'fm', ratio: 1, index: 1.3, md: 1, ms: 0.08, ratio2: 14, index2: 0.2, md2: 0.03, amp: { a: 0.002, d: 2.4, s: 0.15, r: 0.35 }, gain: 0.45, trem: { rate: 4.5, depth: 0.45 } });
  add('dxkeys', 'FM keys', 'Keys', { kind: 'fm', ratio: 1, index: 1.1, md: 0.8, ms: 0.1, ratio2: 14, index2: 0.7, md2: 0.06, amp: { a: 0.001, d: 2.5, s: 0.1, r: 0.4 }, gain: 0.4 });
  add('rockorgan', 'Rock organ', 'Keys', { kind: 'organ', bars: [8, 8, 8, 6, 0, 4, 0, 0, 0], click: 1, drive: 2.5, vib: { rate: 6.5, depth: 9, delay: 0 }, amp: ORG, gain: 0.4 });
  add('gospel', 'Gospel organ', 'Keys', { kind: 'organ', bars: [8, 8, 8, 8, 6, 6, 4, 4, 8], click: 1, perc: { r: 3, g: 0.6, d: 0.3 }, vib: { rate: 6.8, depth: 11, delay: 0 }, amp: ORG, gain: 0.3 });
  add('combo', 'Combo organ', 'Keys', { kind: 'sub', osc: [{ type: 'pulse', pw: 0.3, g: 0.3 }, { type: 'pulse', pw: 0.5, oct: 1, g: 0.08 }], filter: { freq: 3200, q: 0.7 }, amp: { a: 0.004, d: 0.1, s: 1, r: 0.05 }, gain: 0.32, vib: { rate: 6.5, depth: 10, delay: 0 } });
  add('harpsi', 'Harpsichord', 'Keys', { kind: 'pluck', bright: 0.97, decay: 0.997, pick: 0.07, len: 3, gain: 0.6, dbl: { semi: 12, g: 0.4 }, hp: 120, rel: 0.15 });
  const REED = [1, 0.8, 0.62, 0.5, 0.44, 0.35, 0.3, 0.22, 0.18, 0.12, 0.1, 0.08];
  add('accordion', 'Accordion', 'Keys', { kind: 'sub', osc: [{ harm: REED, g: 0.3, det: -9 }, { harm: REED, g: 0.3, det: 9 }], filter: { freq: 3000, q: 0.7, track: 0.3 }, amp: { a: 0.04, d: 0.2, s: 0.9, r: 0.12 }, gain: 0.35 });
  add('harmonium', 'Harmonium', 'Keys', { kind: 'sub', osc: [{ harm: [1, 0.6, 0.5, 0.3, 0.25, 0.2, 0.12, 0.1], g: 0.35 }, { harm: [1, 0.6, 0.5, 0.3, 0.25, 0.2], oct: -1, g: 0.15 }], filter: { freq: 2200, q: 0.6, track: 0.4 }, amp: { a: 0.12, d: 0.2, s: 0.95, r: 0.25 }, gain: 0.35 });
  // mallets
  add('xylo', 'Xylophone', 'Mallets', { kind: 'fm', ratio: 3, index: 1.8, md: 0.05, ms: 0, amp: { a: 0.001, d: 0.35, s: 0, r: 0.12 }, gain: 0.5, trans: 12 });
  add('tubular', 'Tubular bells', 'Mallets', { kind: 'fm', ratio: 2.01, mdet: 12, index: 1.6, md: 4, ms: 0.2, amp: { a: 0.001, d: 4.5, s: 0, r: 1.5 }, gain: 0.3 });
  add('handpan', 'Handpan', 'Mallets', { kind: 'fm', ratio: 2, index: 0.8, ma: 0.01, md: 0.4, ms: 0.05, lp: 2600, amp: { a: 0.004, d: 2.2, s: 0, r: 0.6 }, gain: 0.45 });
  add('crystal', 'Crystal', 'Mallets', { kind: 'fm', ratio: 7, index: 0.5, md: 1.5, ms: 0, amp: { a: 0.001, d: 2.5, s: 0, r: 1 }, gain: 0.3, trans: 12 });
  add('gamelan', 'Gamelan', 'Mallets', { kind: 'fm', ratio: 2.4, mdet: 30, index: 1.4, md: 1.2, ms: 0, amp: { a: 0.001, d: 3, s: 0, r: 1 }, gain: 0.35 });
  add('bowl', 'Singing bowl', 'Mallets', { kind: 'fm', ratio: 2.71, index: 0.6, ma: 0.3, md: 6, ms: 0.4, amp: { a: 0.02, d: 6, s: 0.2, r: 2.5 }, gain: 0.3, trem: { rate: 3, depth: 0.3 } });
  add('logdrum', 'Log drum', 'Mallets', { kind: 'sub', osc: [{ type: 'sine', g: 0.6, pitchEnv: 1.6, pitchDec: 0.05 }, { type: 'triangle', oct: 1, g: 0.12, pitchEnv: 1.6, pitchDec: 0.05 }], drive: 2, amp: { a: 0.002, d: 0.45, s: 0, r: 0.12 }, gain: 0.55 });
  // guitars
  add('twelve', 'Twelve-string', 'Guitars', { kind: 'pluck', bright: 0.8, decay: 0.998, pick: 0.12, len: 5, gain: 0.6, dbl: { semi: 12, g: 0.45, delay: 0.008 } });
  add('muted', 'Muted guitar', 'Guitars', { kind: 'pluck', bright: 0.5, decay: 0.985, pick: 0.2, len: 0.8, gain: 0.9, lp: 2500, rel: 0.05 });
  add('jazzgtr', 'Jazz guitar', 'Guitars', { kind: 'pluck', bright: 0.35, decay: 0.998, pick: 0.3, len: 3, gain: 0.9, lp: 1600, body: 250 });
  add('funkgtr', 'Funk guitar', 'Guitars', { kind: 'pluck', bright: 0.9, decay: 0.992, pick: 0.08, len: 1, gain: 0.7, hp: 300, rel: 0.05 });
  add('metal', 'Metal guitar', 'Guitars', { kind: 'pluck', bright: 0.8, decay: 0.9995, pick: 0.12, len: 4, gain: 0.4, dist: 20, post: 3800, hp: 90 });
  add('power', 'Power chords', 'Guitars', { kind: 'pluck', bright: 0.75, decay: 0.9993, pick: 0.13, len: 4, gain: 0.4, dist: 14, post: 3500, hp: 80, dbl: [{ semi: 7, g: 0.8 }, { semi: 12, g: 0.5 }] });
  add('leadgtr', 'Lead guitar', 'Guitars', { kind: 'pluck', bright: 0.75, decay: 0.9998, pick: 0.14, len: 6, gain: 0.45, dist: 12, post: 4000 });
  add('mandolin', 'Mandolin', 'Guitars', { kind: 'pluck', bright: 0.85, decay: 0.995, pick: 0.1, len: 2, gain: 0.55, dbl: { cents: 9, g: 0.9, delay: 0.004 } });
  add('uke', 'Ukulele', 'Guitars', { kind: 'pluck', bright: 0.55, decay: 0.994, pick: 0.2, len: 1.6, gain: 0.8, lp: 5000, body: 400 });
  // bass
  add('uprightbass', 'Upright bass', 'Bass', { kind: 'pluck', bright: 0.25, decay: 0.996, pick: 0.3, len: 2, gain: 1, lp: 1200, body: 120, rel: 0.1 });
  add('slap', 'Slap bass', 'Bass', { kind: 'pluck', bright: 0.95, decay: 0.997, pick: 0.04, len: 2.2, gain: 0.8, dist: 1.5, body: 90, rel: 0.08 });
  add('pickbass', 'Pick bass', 'Bass', { kind: 'pluck', bright: 0.7, decay: 0.998, pick: 0.1, len: 3, gain: 0.9, lp: 2800, rel: 0.08 });
  add('fatbass', 'Fat synth bass', 'Bass', { kind: 'sub', osc: [{ type: 'sawtooth', g: 0.3 }, { type: 'sawtooth', det: 10, g: 0.3 }, { type: 'square', oct: -1, g: 0.2 }], filter: { freq: 180, q: 3, env: 8, d: 0.35 }, amp: { a: 0.002, d: 0.5, s: 0.8, r: 0.08 }, gain: 0.5, glide: 0.04 });
  add('wobblebass', 'Wobble bass', 'Bass', { kind: 'sub', osc: [{ type: 'sawtooth', g: 0.3, uni: 3, spread: 25 }, { type: 'square', oct: -1, g: 0.25 }], filter: { freq: 320, q: 9 }, flfo: { rate: 3, depth: 3 }, amp: { a: 0.005, d: 0.2, s: 1, r: 0.08 }, gain: 0.5 });
  add('dirty808', 'Distorted 808', 'Bass', { kind: 'sub', osc: [{ type: 'sine', g: 0.7, pitchEnv: 2.5, pitchDec: 0.05 }], drive: 12, post: 2500, amp: { a: 0.002, d: 2, s: 0.6, r: 0.35 }, gain: 0.4, glide: 0.08 });
  add('dubbass', 'Dub bass', 'Bass', { kind: 'sub', osc: [{ type: 'sine', g: 0.6 }, { type: 'triangle', g: 0.2 }], filter: { freq: 400, q: 1.2 }, amp: { a: 0.01, d: 0.3, s: 0.9, r: 0.15 }, gain: 0.6 });
  add('growl', 'Growl bass', 'Bass', { kind: 'fm', ratio: 1, index: 4, md: 0.4, ms: 0.6, car: 'sawtooth', lp: 1500, amp: { a: 0.005, d: 0.3, s: 0.9, r: 0.1 }, gain: 0.3, trem: { rate: 6, depth: 0.5, shape: 'triangle' } });
  add('rubber', 'Rubber bass', 'Bass', { kind: 'sub', osc: [{ type: 'triangle', g: 0.4 }, { type: 'square', oct: -1, g: 0.1 }], filter: { freq: 250, q: 6, env: 4, d: 0.12 }, amp: { a: 0.002, d: 0.25, s: 0.5, r: 0.06 }, gain: 0.55, glide: 0.03 });
  add('pluckbass', 'Pluck bass', 'Bass', { kind: 'sub', osc: [{ type: 'sawtooth', g: 0.35 }, { type: 'sine', oct: -1, g: 0.2 }], filter: { freq: 150, q: 2, env: 10, d: 0.1 }, amp: { a: 0.002, d: 0.3, s: 0, r: 0.08 }, gain: 0.55 });
  // synths
  add('pwm', 'Pulse lead', 'Synths', { kind: 'sub', osc: [{ type: 'pulse', pw: 0.25, g: 0.3 }, { type: 'pulse', pw: 0.25, det: 7, g: 0.2 }], filter: { freq: 3000, q: 1, track: 0.4 }, amp: { a: 0.004, d: 0.2, s: 0.85, r: 0.12 }, gain: 0.35, vib: { rate: 5.5, depth: 12, delay: 0.3 } });
  add('screamer', 'Screamer lead', 'Synths', { kind: 'sub', osc: [{ type: 'sawtooth', g: 0.3 }, { type: 'square', oct: 1, det: 3, g: 0.2 }], filter: { freq: 1500, q: 9, env: 3, d: 0.25, track: 0.6 }, amp: { a: 0.003, d: 0.2, s: 0.85, r: 0.12 }, gain: 0.35, vib: { rate: 6, depth: 14, delay: 0.35 } });
  add('hoover', 'Rave hoover', 'Synths', { kind: 'sub', osc: [{ type: 'sawtooth', g: 0.3, uni: 5, spread: 60, pitchEnv: 0.5, pitchDec: 0.15 }, { type: 'sawtooth', oct: -1, g: 0.2, uni: 3, spread: 40, pitchEnv: 0.5, pitchDec: 0.15 }], filter: { freq: 3000, q: 1 }, amp: { a: 0.02, d: 0.3, s: 0.9, r: 0.3 }, gain: 0.3 });
  add('stab', 'House stab', 'Synths', { kind: 'sub', osc: [{ type: 'sawtooth', g: 0.3, uni: 3, spread: 20 }, { type: 'square', det: -5, g: 0.2 }], filter: { freq: 600, q: 3, env: 6, d: 0.1 }, amp: { a: 0.002, d: 0.25, s: 0, r: 0.1 }, gain: 0.45 });
  add('poly', 'Poly synth', 'Synths', { kind: 'sub', osc: [{ type: 'sawtooth', g: 0.25 }, { type: 'sawtooth', det: -10, g: 0.25 }, { type: 'square', oct: -1, g: 0.1 }], filter: { freq: 1200, q: 2, env: 2.5, a: 0.01, d: 0.6, track: 0.5 }, amp: { a: 0.01, d: 0.6, s: 0.7, r: 0.4 }, gain: 0.35 });
  add('tranceld', 'Trance lead', 'Synths', { kind: 'sub', osc: [{ type: 'sawtooth', g: 0.3, uni: 5, spread: 30 }, { type: 'sawtooth', oct: 1, g: 0.08 }], filter: { freq: 1800, q: 3, env: 3, d: 0.2, track: 0.5 }, amp: { a: 0.003, d: 0.3, s: 0.7, r: 0.25 }, gain: 0.3 });
  add('fifths', 'Fifths lead', 'Synths', { kind: 'sub', osc: [{ type: 'sawtooth', g: 0.3 }, { type: 'sawtooth', det: 702, g: 0.25 }], filter: { freq: 2200, q: 1.5, env: 1, d: 0.3, track: 0.5 }, amp: { a: 0.005, d: 0.2, s: 0.85, r: 0.15 }, gain: 0.3, vib: { rate: 5.5, depth: 10, delay: 0.4 } });
  add('sinelead', 'Sine lead', 'Synths', { kind: 'sub', osc: [{ type: 'sine', g: 0.5 }, { type: 'sine', oct: 1, g: 0.05 }], amp: { a: 0.01, d: 0.2, s: 0.9, r: 0.15 }, gain: 0.45, glide: 0.05, vib: { rate: 5.5, depth: 18, delay: 0.25 } });
  add('glidelead', 'Glide lead', 'Synths', { kind: 'sub', osc: [{ type: 'sawtooth', g: 0.3 }, { type: 'square', oct: -1, g: 0.2 }], filter: { freq: 1400, q: 4, env: 2, d: 0.25, track: 0.5 }, amp: { a: 0.004, d: 0.2, s: 0.85, r: 0.1 }, gain: 0.35, glide: 0.09 });
  add('wahlead', 'Wah lead', 'Synths', { kind: 'sub', osc: [{ type: 'sawtooth', g: 0.3 }, { type: 'square', det: 5, g: 0.2 }], filter: { type: 'bandpass', freq: 900, q: 5 }, flfo: { rate: 4, depth: 0.7 }, amp: { a: 0.005, d: 0.2, s: 0.9, r: 0.12 }, gain: 0.7 });
  add('fmpluck', 'Bell pluck', 'Synths', { kind: 'fm', ratio: 3, index: 1.8, md: 0.25, ms: 0, amp: { a: 0.001, d: 0.7, s: 0, r: 0.3 }, gain: 0.4 });
  add('laser', 'Laser zap', 'Synths', { kind: 'sub', osc: [{ type: 'sawtooth', g: 0.3, pitchEnv: 8, pitchDec: 0.12 }], filter: { freq: 2000, q: 4, env: 3, d: 0.1 }, amp: { a: 0.001, d: 0.25, s: 0, r: 0.1 }, gain: 0.4 });
  add('chip25', 'Chip pulse', 'Synths', { kind: 'sub', osc: [{ type: 'pulse', pw: 0.25, g: 0.3 }], amp: { a: 0.001, d: 0.05, s: 0.9, r: 0.02 }, gain: 0.25, vib: { rate: 7, depth: 20, delay: 0.25 } });
  add('chip12', 'Chip thin', 'Synths', { kind: 'sub', osc: [{ type: 'pulse', pw: 0.125, g: 0.3 }], amp: { a: 0.001, d: 0.05, s: 0.9, r: 0.02 }, gain: 0.25, vib: { rate: 7, depth: 20, delay: 0.25 } });
  add('chiptri', 'Chip triangle', 'Synths', { kind: 'sub', osc: [{ harm: [1, 0, -0.111, 0, 0.04, 0, -0.0204, 0, 0.0123, 0, -0.0083, 0, 0.006, 0, -0.0044, 0, 0.0035, 0, -0.0028, 0, 0.0023, 0, -0.0019, 0, 0.0016], g: 0.5 }], amp: { a: 0.001, d: 0.05, s: 0.95, r: 0.02 }, gain: 0.4 });
  // pads & strings
  add('violin', 'Violin', 'Pads & strings', { kind: 'sub', osc: [{ type: 'sawtooth', g: 0.3 }, { type: 'sawtooth', det: 4, g: 0.15 }], filter: { freq: 2200, q: 1.5, track: 0.7 }, amp: { a: 0.08, d: 0.3, s: 0.9, r: 0.25 }, gain: 0.4, vib: { rate: 5.8, depth: 16, delay: 0.3 } });
  add('contrabass', 'Bowed bass', 'Pads & strings', { kind: 'sub', osc: [{ type: 'sawtooth', g: 0.35 }], filter: { freq: 600, q: 1, track: 0.3 }, amp: { a: 0.12, d: 0.3, s: 0.9, r: 0.3 }, gain: 0.5, vib: { rate: 5, depth: 10, delay: 0.4 } });
  add('slowstr', 'Slow strings', 'Pads & strings', { kind: 'sub', osc: [{ type: 'sawtooth', g: 0.25, uni: 4, spread: 18 }], filter: { freq: 1800, q: 0.5, track: 0.4 }, amp: { a: 0.9, d: 0.5, s: 0.9, r: 1.2 }, gain: 0.32, vib: { rate: 5, depth: 8, delay: 0.8 } });
  add('stacc', 'Staccato strings', 'Pads & strings', { kind: 'sub', osc: [{ type: 'sawtooth', g: 0.25, uni: 4, spread: 18 }], filter: { freq: 1800, q: 0.7, env: 1, d: 0.1, track: 0.4 }, amp: { a: 0.01, d: 0.18, s: 0, r: 0.1 }, gain: 0.4 });
  add('tremstr', 'Tremolo strings', 'Pads & strings', { kind: 'sub', osc: [{ type: 'sawtooth', g: 0.25, uni: 4, spread: 18 }], filter: { freq: 2200, q: 0.5, track: 0.4 }, amp: { a: 0.1, d: 0.5, s: 0.9, r: 0.5 }, gain: 0.32, trem: { rate: 9, depth: 0.7 } });
  add('synthstr', 'Synth strings', 'Pads & strings', { kind: 'sub', osc: [{ type: 'sawtooth', g: 0.25, uni: 6, spread: 30 }], filter: { freq: 1500, q: 0.8 }, amp: { a: 0.15, d: 0.5, s: 0.9, r: 0.6 }, gain: 0.3 });
  add('darkpad', 'Dark pad', 'Pads & strings', { kind: 'sub', osc: [{ type: 'sawtooth', g: 0.25, uni: 3, spread: 20 }, { type: 'sine', oct: -1, g: 0.3 }], filter: { freq: 500, q: 1.5, env: 0.5, a: 1.5, d: 2 }, amp: { a: 1, d: 1, s: 0.9, r: 1.8 }, gain: 0.4 });
  add('sweeppad', 'Sweep pad', 'Pads & strings', { kind: 'sub', osc: [{ type: 'sawtooth', g: 0.25, uni: 4, spread: 25 }], filter: { freq: 900, q: 5 }, flfo: { rate: 0.15, depth: 0.8 }, amp: { a: 0.9, d: 1, s: 0.9, r: 1.5 }, gain: 0.35 });
  add('ooh', 'Choir ooh', 'Pads & strings', { kind: 'sub', osc: [{ type: 'sawtooth', g: 0.25, uni: 3, spread: 12 }], filter: { type: 'bandpass', freq: 450, q: 2 }, amp: { a: 0.4, d: 0.5, s: 0.9, r: 0.8 }, gain: 0.8, vib: { rate: 4.5, depth: 9, delay: 0.45 } });
  add('voxpad', 'Vox pad', 'Pads & strings', { kind: 'sub', osc: [{ harm: [1, 0.5, 0.9, 0.3, 0.6, 0.2, 0.1, 0.15, 0.05], g: 0.3, uni: 3, spread: 18 }], filter: { freq: 1600, q: 0.7 }, amp: { a: 0.5, d: 0.5, s: 0.9, r: 1 }, gain: 0.35, vib: { rate: 4.8, depth: 8, delay: 0.5 } });
  add('spacepad', 'Space pad', 'Pads & strings', { kind: 'fm', ratio: 1.5, index: 0.8, ma: 1.2, md: 2.5, ms: 0.5, amp: { a: 1.2, d: 1, s: 0.9, r: 2 }, gain: 0.3, vib: { rate: 0.4, depth: 6, delay: 0 } });
  add('shimmer', 'Shimmer pad', 'Pads & strings', { kind: 'sub', osc: [{ type: 'triangle', g: 0.3, uni: 2, spread: 10 }, { type: 'sine', oct: 1, g: 0.12 }, { type: 'sine', oct: 2, g: 0.05 }], amp: { a: 1, d: 1, s: 0.9, r: 2.2 }, gain: 0.4, trem: { rate: 6, depth: 0.15 } });
  add('orchhit', 'Orchestra hit', 'Pads & strings', { kind: 'sub', osc: [{ type: 'sawtooth', g: 0.3, uni: 5, spread: 25 }, { type: 'sawtooth', oct: -1, g: 0.2 }, { type: 'sawtooth', oct: 1, g: 0.15 }, { type: 'noise', g: 0.1, hp: 1500, dec: 0.1, sus: 0 }], filter: { freq: 2000, q: 1, env: 2, d: 0.2 }, amp: { a: 0.002, d: 0.35, s: 0, r: 0.2 }, gain: 0.4 });
  // winds
  add('oboe', 'Oboe', 'Winds', { kind: 'sub', osc: [{ type: 'pulse', pw: 0.15, g: 0.3 }], filter: { freq: 2000, q: 2, track: 0.5 }, amp: { a: 0.05, d: 0.2, s: 0.85, r: 0.1 }, gain: 0.35, vib: { rate: 5.2, depth: 9, delay: 0.4 } });
  add('bassoon', 'Bassoon', 'Winds', { kind: 'sub', osc: [{ type: 'pulse', pw: 0.2, g: 0.3 }], filter: { freq: 800, q: 1.5, track: 0.4 }, amp: { a: 0.05, d: 0.2, s: 0.85, r: 0.1 }, gain: 0.4, vib: { rate: 5, depth: 6, delay: 0.5 } });
  add('recorder', 'Recorder', 'Winds', { kind: 'sub', osc: [{ type: 'sine', g: 0.45 }, { type: 'triangle', oct: 1, g: 0.08 }, { type: 'noise', g: 0.06, hp: 3000, dec: 0.08, sus: 0.01 }], amp: { a: 0.03, d: 0.1, s: 0.9, r: 0.06 }, gain: 0.45 });
  add('piccolo', 'Piccolo', 'Winds', { kind: 'sub', osc: [{ type: 'sine', g: 0.5 }, { type: 'triangle', oct: 1, g: 0.04 }, { type: 'noise', g: 0.08, hp: 3000, dec: 0.12, sus: 0.02 }], amp: { a: 0.04, d: 0.2, s: 0.85, r: 0.1 }, gain: 0.4, trans: 12, vib: { rate: 5.5, depth: 10, delay: 0.3 } });
  add('ocarina', 'Ocarina', 'Winds', { kind: 'sub', osc: [{ type: 'sine', g: 0.5 }, { type: 'sine', oct: 1, g: 0.02 }, { type: 'noise', g: 0.04, hp: 2500, dec: 0.1, sus: 0.015 }], amp: { a: 0.05, d: 0.2, s: 0.9, r: 0.1 }, gain: 0.45, vib: { rate: 5, depth: 8, delay: 0.3 } });
  add('whistle', 'Whistle', 'Winds', { kind: 'sub', osc: [{ type: 'sine', g: 0.5 }], amp: { a: 0.03, d: 0.1, s: 0.9, r: 0.08 }, gain: 0.4, trans: 12, glide: 0.06, vib: { rate: 6, depth: 25, delay: 0.15 } });
  add('harmonica', 'Harmonica', 'Winds', { kind: 'sub', osc: [{ harm: [1, 0.9, 0.7, 0.6, 0.5, 0.4, 0.3, 0.25, 0.2, 0.15], g: 0.3, det: -6 }, { harm: [1, 0.9, 0.7, 0.6, 0.5, 0.4, 0.3, 0.25, 0.2, 0.15], g: 0.2, det: 6 }], filter: { freq: 2400, q: 1.5, env: 1, a: 0.05, d: 0.3, track: 0.5 }, amp: { a: 0.03, d: 0.2, s: 0.85, r: 0.1 }, gain: 0.35, vib: { rate: 6, depth: 14, delay: 0.3 } });
  add('tenorsax', 'Tenor sax', 'Winds', { kind: 'fm', ratio: 1, index: 2.6, ma: 0.05, md: 0.35, ms: 0.7, car: 'sawtooth', lp: 1700, amp: { a: 0.05, d: 0.2, s: 0.8, r: 0.12 }, gain: 0.25, vib: { rate: 5, depth: 10, delay: 0.35 } });
  // brass
  add('mutetpt', 'Muted trumpet', 'Brass', { kind: 'sub', osc: [{ type: 'sawtooth', g: 0.35 }], filter: { type: 'bandpass', freq: 1400, q: 3, track: 0.5 }, amp: { a: 0.03, d: 0.2, s: 0.8, r: 0.1 }, gain: 0.6, vib: { rate: 5.5, depth: 8, delay: 0.4 } });
  add('flugel', 'Flugelhorn', 'Brass', { kind: 'sub', osc: [{ type: 'sawtooth', g: 0.25 }, { type: 'sine', g: 0.25 }], filter: { freq: 700, q: 0.7, env: 1.2, a: 0.06, d: 0.3, track: 0.6 }, amp: { a: 0.05, d: 0.2, s: 0.85, r: 0.12 }, gain: 0.45, vib: { rate: 5.2, depth: 8, delay: 0.45 } });
  add('trombone', 'Trombone', 'Brass', { kind: 'sub', osc: [{ type: 'sawtooth', g: 0.35 }], filter: { freq: 500, q: 1.5, env: 2.5, a: 0.06, d: 0.3, track: 0.6 }, amp: { a: 0.05, d: 0.2, s: 0.85, r: 0.12 }, gain: 0.4, glide: 0.08, vib: { rate: 5, depth: 8, delay: 0.5 } });
  add('horn', 'French horn', 'Brass', { kind: 'sub', osc: [{ type: 'sawtooth', g: 0.3 }, { type: 'triangle', g: 0.2 }], filter: { freq: 450, q: 0.8, env: 1.2, a: 0.1, d: 0.4, track: 0.5 }, amp: { a: 0.07, d: 0.3, s: 0.9, r: 0.25 }, gain: 0.45, vib: { rate: 5, depth: 6, delay: 0.5 } });
  add('tuba', 'Tuba', 'Brass', { kind: 'sub', osc: [{ type: 'sawtooth', g: 0.3 }, { type: 'sine', g: 0.2 }], filter: { freq: 300, q: 1, env: 1.5, a: 0.06, d: 0.3, track: 0.3 }, amp: { a: 0.05, d: 0.2, s: 0.9, r: 0.12 }, gain: 0.5 });
  add('brasssec', 'Brass section', 'Brass', { kind: 'sub', osc: [{ type: 'sawtooth', g: 0.3, uni: 4, spread: 20 }], filter: { freq: 800, q: 1.2, env: 3, a: 0.06, d: 0.35, track: 0.6 }, amp: { a: 0.04, d: 0.3, s: 0.85, r: 0.2 }, gain: 0.35, vib: { rate: 5.3, depth: 8, delay: 0.45 } });
  // world
  add('sitar', 'Sitar', 'World', { kind: 'pluck', bright: 0.95, decay: 0.9985, pick: 0.06, len: 4, stretch: 0.1, gain: 0.55, dist: 1.8, body: 1200, dbl: [{ semi: 12, g: 0.15, delay: 0.02 }, { semi: 19, g: 0.1, delay: 0.035 }] });
  add('shamisen', 'Shamisen', 'World', { kind: 'pluck', bright: 1, decay: 0.99, pick: 0.05, len: 1.4, gain: 0.6, hp: 200, body: 900 });
  add('oud', 'Oud', 'World', { kind: 'pluck', bright: 0.4, decay: 0.996, pick: 0.22, len: 2.5, gain: 0.9, lp: 2200, body: 180 });
  add('guzheng', 'Guzheng', 'World', { kind: 'pluck', bright: 0.75, decay: 0.9985, pick: 0.1, len: 5, stretch: 0.25, gain: 0.65, dbl: { cents: 5, g: 0.3, delay: 0.01 } });
  add('erhu', 'Erhu', 'World', { kind: 'sub', osc: [{ type: 'sawtooth', g: 0.3 }], filter: { type: 'bandpass', freq: 1100, q: 1.4, track: 0.5 }, amp: { a: 0.08, d: 0.2, s: 0.9, r: 0.2 }, gain: 0.6, glide: 0.09, vib: { rate: 6, depth: 25, delay: 0.2 } });
  add('balafon', 'Balafon', 'World', { kind: 'fm', ratio: 3.9, index: 1.2, md: 0.08, ms: 0, amp: { a: 0.001, d: 0.4, s: 0, r: 0.12 }, gain: 0.5, trem: { rate: 28, depth: 0.3 } });
  add('tabla', 'Tabla tone', 'World', { kind: 'sub', osc: [{ type: 'sine', g: 0.6, pitchEnv: 1.3, pitchDec: 0.08 }, { type: 'triangle', oct: 1, g: 0.1 }], amp: { a: 0.001, d: 0.35, s: 0, r: 0.1 }, gain: 0.55 });
  add('didgeridoo', 'Didgeridoo', 'World', { kind: 'sub', osc: [{ type: 'sawtooth', g: 0.35 }], filter: { type: 'bandpass', freq: 400, q: 4 }, flfo: { rate: 1.2, depth: 0.5 }, amp: { a: 0.08, d: 0.2, s: 0.9, r: 0.2 }, gain: 0.9 });
  add('shakuhachi', 'Shakuhachi', 'World', { kind: 'sub', osc: [{ type: 'sine', g: 0.45 }, { type: 'triangle', oct: 1, g: 0.05 }, { type: 'noise', g: 0.2, hp: 1200, dec: 0.25, sus: 0.05 }], amp: { a: 0.1, d: 0.3, s: 0.8, r: 0.2 }, gain: 0.45, glide: 0.05, vib: { rate: 4.5, depth: 18, delay: 0.5 } });
  add('bansuri', 'Bansuri', 'World', { kind: 'sub', osc: [{ type: 'sine', g: 0.5 }, { type: 'sine', oct: 1, g: 0.04 }, { type: 'noise', g: 0.1, hp: 2000, dec: 0.2, sus: 0.03 }], amp: { a: 0.06, d: 0.2, s: 0.85, r: 0.15 }, gain: 0.45, glide: 0.07, vib: { rate: 5.5, depth: 14, delay: 0.3 } });
  // loudness levelling, measured per instrument (single notes at C3, C4, C5, velocity 0.8)
  const NORM = {"808":0.25,"grand":0.82,"bright":0.99,"upright":0.72,"epiano":0.42,"reed":0.75,"organ":0.67,"jazzorgan":0.67,"church":0.79,"clav":1.44,"musicbox":0.71,"celesta":0.59,"marimba":0.75,"vibes":0.51,"kalimba":0.65,"bell":0.63,"steeldrum":0.94,"glock":0.73,"nylon":1.28,"steel":1.34,"electric":1.79,"dirty":0.53,"harp":1.26,"koto":1.44,"banjo":1.44,"fingerbass":1.35,"synthbass":0.74,"subbass":0.3,"acid":0.86,"reesebass":1.39,"fmbass":0.36,"saw":1.61,"square":1.19,"supersaw":1.88,"pluck":1.65,"arp":2.41,"chip":1.71,"wobble":0.91,"brass":1.6,"strings":2.5,"pizz":1.82,"cello":1.54,"warmpad":2.5,"glasspad":0.68,"choir":2.5,"airpad":2.5,"flute":0.72,"pan":0.83,"clarinet":1.28,"trumpet":1.93,"sax":1.06};
  Object.assign(NORM, {"honky":0.65,"lofipiano":0.53,"toypiano":0.59,"suitcase":0.5,"dxkeys":0.47,"gospel":0.71,"combo":1.57,"harpsi":1.83,"accordion":1.78,"harmonium":1.47,"xylo":0.73,"tubular":0.58,"handpan":0.43,"crystal":0.64,"gamelan":0.53,"bowl":0.66,"twelve":2.12,"muted":1.58,"jazzgtr":1.03,"funkgtr":1.93,"mandolin":1.8,"uke":1.34,"uprightbass":1.05,"pickbass":1.4,"fatbass":0.85,"wobblebass":0.82,"dubbass":0.36,"growl":1.26,"rubber":0.98,"pluckbass":2.19,"pwm":1.64,"screamer":1.2,"hoover":1.97,"stab":1.47,"poly":1.72,"tranceld":2.34,"fifths":2.15,"sinelead":0.76,"glidelead":1.5,"wahlead":2.46,"fmpluck":0.67,"laser":3.68,"chip25":3.07,"chip12":4.44,"chiptri":1.0,"violin":1.49,"contrabass":1.4,"slowstr":3.11,"stacc":3.18,"tremstr":3.74,"synthstr":2.98,"darkpad":1.22,"sweeppad":2.37,"ooh":2.03,"voxpad":2.36,"spacepad":0.71,"shimmer":1.65,"orchhit":2.05,"oboe":2.86,"bassoon":2.25,"recorder":0.85,"piccolo":0.9,"ocarina":0.76,"whistle":0.88,"harmonica":2.23,"tenorsax":1.38,"mutetpt":4.51,"flugel":0.95,"trombone":1.78,"horn":1.01,"tuba":0.82,"brasssec":1.89,"shamisen":2.06,"oud":1.11,"guzheng":1.78,"erhu":3.2,"balafon":0.78,"tabla":1.09,"didgeridoo":1.56,"shakuhachi":0.89,"bansuri":0.79}); // 2026-12-18 sounds, same measurement
  for (const k in NORM) if (I[k]) I[k].gain = (I[k].gain ?? 0.5) * NORM[k];
  const OUT = {"rockorgan":0.32,"logdrum":0.48,"metal":0.17,"power":0.22,"leadgtr":0.24,"slap":1,"dirty808":0.11,"sitar":0.77}; // driven sounds: level set after the drive
  for (const k in OUT) if (I[k]) I[k].out = OUT[k];
  ST.INST = I;
  ST.DRUMS = DRUMS;
  ST.KITS = { k808: '808 kit', k909: '909 kit', acoustic: 'Acoustic kit', lofi: 'Lo-fi kit', trap: 'Trap kit', electro: 'Electro kit',
    house: 'House kit', techno: 'Techno kit', boombap: 'Boom bap kit', jazz: 'Jazz brushes', rock: 'Rock kit', k707: '707 kit', vintage: 'Rhythm box', chip: '8-bit kit', dnb: 'Drum & bass kit', industrial: 'Industrial kit', perc: 'Hand percussion' };
  ST.INST_GROUPS = ['Keys', 'Mallets', 'Guitars', 'Bass', 'Synths', 'Pads & strings', 'Winds', 'Brass', 'World'];

  const both = (a, b) => ({ stop(t2) { a.stop(t2); b.stop(t2); }, nodes: a.nodes.concat(b.nodes) });
  // play one note. returns {stop(t), kill(t)}
  ST.play = function (ctx, out, instId, p, vel, t) {
    if (instId && instId.startsWith('kit:')) return drumHit(ctx, out, instId.slice(4), p, vel, t);
    if (instId && instId.startsWith('sy:')) { const S = I[instId]; if (S && S.patch && window.SY) return SY.voice(ctx, out, S.patch, p, vel, t); instId = 'grand'; } // SY-1 patch (/sy-1/)
    const D = I[instId] || I.grand;
    let v;
    if (D.kind === 'piano') {
      const layer = vel < 0.4 ? 0 : vel < 0.78 ? 1 : 2, buf = pianoBuf(ctx, p, layer, D.bright);
      const o = { gain: D.gain * (0.4 + 0.6 * vel), rel: 0.35, lp: D.lp || (D.felt ? 1400 : 0) };
      v = bufVoice(ctx, out, buf, vel, t, o);
      if (D.honky) v = both(v, bufVoice(ctx, out, buf, vel, t + 0.003, Object.assign({}, o, { rate: Math.pow(2, D.honky / 1200) })));
    } else if (D.kind === 'pluck') {
      let o2 = out;
      if (D.dist) { const ws = ctx.createWaveShaper(); ws.curve = ST.fx.driveCurve(D.dist); o2 = ws; let tail = ws;
        if (D.post) { const l = ctx.createBiquadFilter(); l.type = 'lowpass'; l.frequency.value = D.post; tail.connect(l); tail = l; }
        if (D.out) { const g = ctx.createGain(); g.gain.value = D.out; tail.connect(g); tail = g; }
        tail.connect(out); }
      const o = { gain: D.gain * (0.35 + 0.65 * vel), rel: D.rel || 0.2, lp: D.lp, hp: D.hp, body: D.body };
      v = bufVoice(ctx, o2, pluckBuf(ctx, p, D), vel, t, o);
      if (D.dbl) for (const d of [].concat(D.dbl)) if (p + (d.semi || 0) <= 120) v = both(v, bufVoice(ctx, o2, pluckBuf(ctx, p + (d.semi || 0), D), vel, t + (d.delay || 0), Object.assign({}, o, { gain: o.gain * (d.g ?? 0.5), rate: d.cents ? Math.pow(2, d.cents / 1200) : 0 })));
    } else if (D.kind === 'fm') v = fmVoice(ctx, out, D, p, vel, t);
    else if (D.kind === 'organ') v = organVoice(ctx, out, D, p, vel, t);
    else v = subVoice(ctx, out, D, p, vel, t);
    v.kill = t2 => { for (const n of v.nodes) try { n.stop(t2 + 0.02); } catch (e) {} };
    return v;
  };
  ST.warm = function (ctx, instId, pitches) { // precompute buffers so the first note isn't late
    const D = I[instId]; if (!D) return;
    for (const p of pitches) { if (D.kind === 'piano') { pianoBuf(ctx, p, 1, D.bright); } else if (D.kind === 'pluck') { pluckBuf(ctx, p, D); if (D.dbl) for (const d of [].concat(D.dbl)) if (d.semi) pluckBuf(ctx, p + d.semi, D); } }
  };
  ST.mtof = mtof;
  ST.noise = noise;
})();
