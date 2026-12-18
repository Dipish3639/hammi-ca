// ST-1 effects. Each effect: build(ctx, params, env) -> { input, output, set(key, value), lfos }
'use strict';
(function () {
  const ST = window.ST;
  const curveCache = new Map();
  function driveCurve(amt, kind = 'soft') {
    const k = kind + amt; if (curveCache.has(k)) return curveCache.get(k);
    const n = 2048, c = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const x = i * 2 / (n - 1) - 1;
      if (kind === 'hard') c[i] = Math.max(-1, Math.min(1, x * amt)) ;
      else if (kind === 'fuzz') c[i] = Math.sign(x) * (1 - Math.exp(-Math.abs(x) * amt * 2));
      else c[i] = Math.tanh(x * amt) / Math.tanh(amt);
    }
    curveCache.set(k, c); return c;
  }
  function crushCurve(bits) {
    const k = 'cr' + bits; if (curveCache.has(k)) return curveCache.get(k);
    const n = 4096, c = new Float32Array(n), steps = Math.pow(2, bits);
    for (let i = 0; i < n; i++) { const x = i * 2 / (n - 1) - 1; c[i] = Math.round(x * steps / 2) / (steps / 2); }
    curveCache.set(k, c); return c;
  }
  const irCache = new Map();
  function impulse(ctx, secs, decay, pre, bright) {
    const k = ctx.sampleRate + '|' + secs + '|' + decay + '|' + bright; if (irCache.has(k)) return irCache.get(k);
    const sr = ctx.sampleRate, n = Math.max(1, Math.floor(sr * secs)), b = ctx.createBuffer(2, n, sr);
    for (let ch = 0; ch < 2; ch++) {
      const d = b.getChannelData(ch); let lp = 0;
      const a = 0.08 + bright * 0.9;
      for (let i = 0; i < n; i++) { const t = i / n; lp += a * ((Math.random() * 2 - 1) - lp); d[i] = lp * Math.pow(1 - t, decay) * (i < sr * 0.004 ? i / (sr * 0.004) : 1); }
      // early reflections
      for (let e = 0; e < 8; e++) { const at = Math.floor(sr * (0.007 + Math.random() * 0.05 * secs)); if (at < n) d[at] += (Math.random() - 0.5) * 0.9 * (1 - e / 8); }
    }
    irCache.set(k, b); return b;
  }
  const div = { '1/2': 2, '1/4': 1, '1/4d': 1.5, '1/8': 0.5, '1/8d': 0.75, '1/8t': 1 / 3, '1/16': 0.25, '1/16d': 0.375 };
  const lfoRates = { 'free': 0, '4 bars': 16, '2 bars': 8, '1 bar': 4, '1/2': 2, '1/4': 1, '1/8': 0.5, '1/16': 0.25 };
  function lfoOsc(ctx, type = 'sine') { const o = ctx.createOscillator(); o.type = type; o.start(0); return o; }
  function wetDry(ctx) { const input = ctx.createGain(), output = ctx.createGain(), dry = ctx.createGain(), wet = ctx.createGain(); input.connect(dry); dry.connect(output); wet.connect(output); return { input, output, dry, wet, mix(v) { dry.gain.value = Math.cos(v * Math.PI / 2); wet.gain.value = Math.sin(v * Math.PI / 2); } }; }
  const dB = v => Math.pow(10, v / 20);

  const FX = {
    eq: { name: 'Equalizer', group: 'Tone', params: [
      { k: 'low', n: 'Low', min: -15, max: 15, def: 0, u: 'dB' }, { k: 'mid', n: 'Mid', min: -15, max: 15, def: 0, u: 'dB' }, { k: 'mf', n: 'Mid freq', min: 200, max: 5000, def: 1000, u: 'Hz', log: 1 }, { k: 'high', n: 'High', min: -15, max: 15, def: 0, u: 'dB' }],
      build(ctx) { const l = ctx.createBiquadFilter(), m = ctx.createBiquadFilter(), h = ctx.createBiquadFilter(); l.type = 'lowshelf'; l.frequency.value = 120; m.type = 'peaking'; m.Q.value = 0.9; h.type = 'highshelf'; h.frequency.value = 7000; l.connect(m); m.connect(h);
        return { input: l, output: h, set(k, v) { if (k === 'low') l.gain.value = v; if (k === 'mid') m.gain.value = v; if (k === 'mf') m.frequency.value = v; if (k === 'high') h.gain.value = v; } }; } },
    filter: { name: 'Filter', group: 'Tone', params: [
      { k: 'type', n: 'Type', opts: ['lowpass', 'highpass', 'bandpass'], def: 'lowpass' }, { k: 'freq', n: 'Cutoff', min: 40, max: 18000, def: 2000, u: 'Hz', log: 1 }, { k: 'q', n: 'Reso', min: 0.1, max: 20, def: 1, log: 1 }, { k: 'rate', n: 'LFO', opts: Object.keys(lfoRates), def: 'free' }, { k: 'depth', n: 'Depth', min: 0, max: 1, def: 0 }],
      build(ctx, p, env) { const f = ctx.createBiquadFilter(), lfo = lfoOsc(ctx), lg = ctx.createGain(); lg.gain.value = 0; lfo.connect(lg); lg.connect(f.detune); let rate = 'free';
        const upd = () => { const beats = lfoRates[rate]; lfo.frequency.value = beats ? env.bpm / 60 / beats : 0.5; };
        return { input: f, output: f, lfos: [lfo], tempo: upd, set(k, v) { if (k === 'type') f.type = v; if (k === 'freq') f.frequency.value = v; if (k === 'q') f.Q.value = v; if (k === 'rate') { rate = v; upd(); } if (k === 'depth') lg.gain.value = v * 2400; } }; } },
    compressor: { name: 'Compressor', group: 'Dynamics', params: [
      { k: 'thr', n: 'Threshold', min: -60, max: 0, def: -18, u: 'dB' }, { k: 'ratio', n: 'Ratio', min: 1, max: 20, def: 4, log: 1 }, { k: 'att', n: 'Attack', min: 0.001, max: 0.3, def: 0.01, u: 's', log: 1 }, { k: 'rel', n: 'Release', min: 0.02, max: 1, def: 0.2, u: 's', log: 1 }, { k: 'gain', n: 'Makeup', min: 0, max: 24, def: 4, u: 'dB' }],
      build(ctx) { const c = ctx.createDynamicsCompressor(), g = ctx.createGain(); c.knee.value = 6; c.connect(g);
        return { input: c, output: g, comp: c, set(k, v) { if (k === 'thr') c.threshold.value = v; if (k === 'ratio') c.ratio.value = v; if (k === 'att') c.attack.value = v; if (k === 'rel') c.release.value = v; if (k === 'gain') g.gain.value = dB(v); } }; } },
    limiter: { name: 'Limiter', group: 'Dynamics', params: [{ k: 'thr', n: 'Threshold', min: -24, max: 0, def: -3, u: 'dB' }, { k: 'ceil', n: 'Ceiling', min: -12, max: 0, def: -0.3, u: 'dB' }],
      build(ctx) { const pre = ctx.createGain(), c = ctx.createDynamicsCompressor(), g = ctx.createGain(); c.knee.value = 0; c.ratio.value = 20; c.attack.value = 0.002; c.release.value = 0.08; pre.connect(c); c.connect(g); let thr = -3, ceil = -0.3;
        const upd = () => { c.threshold.value = thr; g.gain.value = dB(ceil - thr * 0.5); };
        return { input: pre, output: g, set(k, v) { if (k === 'thr') thr = v; if (k === 'ceil') ceil = v; upd(); } }; } },
    gate: { name: 'Noise gate', group: 'Dynamics', params: [{ k: 'thr', n: 'Threshold', min: -80, max: -10, def: -50, u: 'dB' }],
      build(ctx) { const c = ctx.createDynamicsCompressor(); c.ratio.value = 1; return { input: c, output: c, set() {} }; } },
    reverb: { name: 'Reverb', group: 'Space', params: [
      { k: 'size', n: 'Size', opts: ['Room', 'Studio', 'Hall', 'Church', 'Plate', 'Huge'], def: 'Hall' }, { k: 'tone', n: 'Tone', min: 0, max: 1, def: 0.5 }, { k: 'pre', n: 'Pre-delay', min: 0, max: 0.2, def: 0.02, u: 's' }, { k: 'mix', n: 'Mix', min: 0, max: 1, def: 0.3 }],
      build(ctx) { const w = wetDry(ctx), pd = ctx.createDelay(1), cv = ctx.createConvolver(), hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 120;
        w.input.connect(hp); hp.connect(pd); pd.connect(cv); cv.connect(w.wet); let size = 'Hall', tone = 0.5, t = null;
        const S = { Room: [0.8, 4], Studio: [1.3, 3.5], Hall: [2.6, 3], Church: [4.5, 2.4], Plate: [1.8, 2], Huge: [7, 2] };
        const upd = () => { const s = S[size] || S.Hall; cv.buffer = impulse(ctx, s[0], s[1], 0, Math.round(tone * 4) / 4); };
        return { input: w.input, output: w.output, set(k, v) { if (k === 'size') { size = v; upd(); } if (k === 'tone') { tone = v; upd(); } if (k === 'pre') pd.delayTime.value = v; if (k === 'mix') w.mix(v); } }; } },
    delay: { name: 'Echo', group: 'Space', params: [
      { k: 'time', n: 'Time', opts: Object.keys(div), def: '1/8d' }, { k: 'fb', n: 'Feedback', min: 0, max: 0.92, def: 0.35 }, { k: 'tone', n: 'Tone', min: 500, max: 16000, def: 4500, u: 'Hz', log: 1 }, { k: 'ping', n: 'Ping-pong', opts: ['on', 'off'], def: 'on' }, { k: 'mix', n: 'Mix', min: 0, max: 1, def: 0.25 }],
      build(ctx, p, env) { const w = wetDry(ctx), dl = ctx.createDelay(4), dr = ctx.createDelay(4), fb = ctx.createGain(), lp = ctx.createBiquadFilter(), mL = ctx.createGain(), mR = ctx.createGain(), mg = ctx.createChannelMerger(2), sum = ctx.createGain();
        lp.type = 'lowpass'; let time = '1/8d', ping = 'on';
        w.input.connect(sum); sum.channelCount = 1; sum.channelCountMode = 'explicit'; sum.connect(dl); dl.connect(lp); lp.connect(mL); mL.connect(mg, 0, 0);
        lp.connect(dr); dr.connect(mR); mR.connect(mg, 0, 1); dr.connect(fb); fb.connect(dl); mg.connect(w.wet);
        const upd = () => { const s = (div[time] || 0.5) * 60 / env.bpm; dl.delayTime.value = s; dr.delayTime.value = ping === 'on' ? s : 0.0001; mL.gain.value = 1; mR.gain.value = 1; };
        return { input: w.input, output: w.output, tempo: upd, set(k, v) { if (k === 'time') { time = v; upd(); } if (k === 'ping') { ping = v; upd(); } if (k === 'fb') fb.gain.value = v; if (k === 'tone') lp.frequency.value = v; if (k === 'mix') w.mix(v); } }; } },
    chorus: { name: 'Chorus', group: 'Modulation', params: [{ k: 'rate', n: 'Rate', min: 0.05, max: 5, def: 0.8, u: 'Hz', log: 1 }, { k: 'depth', n: 'Depth', min: 0, max: 1, def: 0.5 }, { k: 'mix', n: 'Mix', min: 0, max: 1, def: 0.5 }],
      build(ctx) { const w = wetDry(ctx), mg = ctx.createChannelMerger(2), lfos = []; const lines = [];
        for (let i = 0; i < 2; i++) { const d = ctx.createDelay(0.1); d.delayTime.value = 0.018 + i * 0.006; const l = lfoOsc(ctx); const lg = ctx.createGain(); l.connect(lg); lg.connect(d.delayTime); w.input.connect(d); d.connect(mg, 0, i); lfos.push(l); lines.push({ d, l, lg, i }); }
        mg.connect(w.wet);
        return { input: w.input, output: w.output, lfos, set(k, v) { if (k === 'rate') lines.forEach(L => L.l.frequency.value = v * (L.i ? 1.13 : 1)); if (k === 'depth') lines.forEach(L => L.lg.gain.value = v * 0.006); if (k === 'mix') w.mix(v); } }; } },
    flanger: { name: 'Flanger', group: 'Modulation', params: [{ k: 'rate', n: 'Rate', min: 0.05, max: 5, def: 0.25, u: 'Hz', log: 1 }, { k: 'depth', n: 'Depth', min: 0, max: 1, def: 0.6 }, { k: 'fb', n: 'Feedback', min: 0, max: 0.9, def: 0.6 }, { k: 'mix', n: 'Mix', min: 0, max: 1, def: 0.5 }],
      build(ctx) { const w = wetDry(ctx), d = ctx.createDelay(0.05), fb = ctx.createGain(), l = lfoOsc(ctx), lg = ctx.createGain(); d.delayTime.value = 0.004; l.connect(lg); lg.connect(d.delayTime); w.input.connect(d); d.connect(fb); fb.connect(d); d.connect(w.wet);
        return { input: w.input, output: w.output, lfos: [l], set(k, v) { if (k === 'rate') l.frequency.value = v; if (k === 'depth') lg.gain.value = v * 0.0035; if (k === 'fb') fb.gain.value = v; if (k === 'mix') w.mix(v); } }; } },
    phaser: { name: 'Phaser', group: 'Modulation', params: [{ k: 'rate', n: 'Rate', min: 0.05, max: 5, def: 0.4, u: 'Hz', log: 1 }, { k: 'depth', n: 'Depth', min: 0, max: 1, def: 0.7 }, { k: 'fb', n: 'Feedback', min: 0, max: 0.85, def: 0.4 }, { k: 'mix', n: 'Mix', min: 0, max: 1, def: 0.5 }],
      build(ctx) { const w = wetDry(ctx), l = lfoOsc(ctx), lg = ctx.createGain(), fb = ctx.createGain(); l.connect(lg); let prev = w.input; const aps = [];
        for (let i = 0; i < 6; i++) { const a = ctx.createBiquadFilter(); a.type = 'allpass'; a.frequency.value = 400 + i * 350; a.Q.value = 0.6; lg.connect(a.detune); prev.connect(a); prev = a; aps.push(a); }
        prev.connect(fb); fb.connect(aps[0]); prev.connect(w.wet);
        return { input: w.input, output: w.output, lfos: [l], set(k, v) { if (k === 'rate') l.frequency.value = v; if (k === 'depth') lg.gain.value = v * 2000; if (k === 'fb') fb.gain.value = v; if (k === 'mix') w.mix(v); } }; } },
    tremolo: { name: 'Tremolo', group: 'Modulation', params: [{ k: 'rate', n: 'Rate', opts: ['1/4', '1/8', '1/16', '1/8t', '1/2'], def: '1/8' }, { k: 'depth', n: 'Depth', min: 0, max: 1, def: 0.6 }, { k: 'shape', n: 'Shape', opts: ['sine', 'square', 'triangle'], def: 'sine' }],
      build(ctx, p, env) { const g = ctx.createGain(), l = lfoOsc(ctx), lg = ctx.createGain(); l.connect(lg); lg.connect(g.gain); let rate = '1/8', depth = 0.6;
        const upd = () => { l.frequency.value = env.bpm / 60 / (div[rate] || 0.5); lg.gain.value = depth / 2; g.gain.value = 1 - depth / 2; };
        return { input: g, output: g, lfos: [l], tempo: upd, set(k, v) { if (k === 'rate') rate = v; if (k === 'depth') depth = v; if (k === 'shape') l.type = v; upd(); } }; } },
    autopan: { name: 'Auto-pan', group: 'Modulation', params: [{ k: 'rate', n: 'Rate', opts: ['1/4', '1/2', '1 bar', '1/8', '2 bars'], def: '1/2' }, { k: 'depth', n: 'Width', min: 0, max: 1, def: 0.8 }],
      build(ctx, p, env) { const pn = ctx.createStereoPanner(), l = lfoOsc(ctx), lg = ctx.createGain(); l.connect(lg); lg.connect(pn.pan); let rate = '1/2';
        const upd = () => { l.frequency.value = env.bpm / 60 / (lfoRates[rate] || div[rate] || 2); };
        return { input: pn, output: pn, lfos: [l], tempo: upd, set(k, v) { if (k === 'rate') { rate = v; upd(); } if (k === 'depth') lg.gain.value = v; } }; } },
    distortion: { name: 'Distortion', group: 'Drive', params: [{ k: 'kind', n: 'Kind', opts: ['soft', 'hard', 'fuzz'], def: 'soft' }, { k: 'drive', n: 'Drive', min: 1, max: 40, def: 6, log: 1 }, { k: 'tone', n: 'Tone', min: 500, max: 16000, def: 6000, u: 'Hz', log: 1 }, { k: 'out', n: 'Output', min: -24, max: 6, def: -6, u: 'dB' }, { k: 'mix', n: 'Mix', min: 0, max: 1, def: 1 }],
      build(ctx) { const w = wetDry(ctx), ws = ctx.createWaveShaper(), lp = ctx.createBiquadFilter(), og = ctx.createGain(); ws.oversample = '4x'; lp.type = 'lowpass'; w.input.connect(ws); ws.connect(lp); lp.connect(og); og.connect(w.wet); let kind = 'soft', drive = 6;
        return { input: w.input, output: w.output, set(k, v) { if (k === 'kind') kind = v; if (k === 'drive') drive = v; if (k === 'kind' || k === 'drive') ws.curve = driveCurve(Math.round(drive * 10) / 10, kind); if (k === 'tone') lp.frequency.value = v; if (k === 'out') og.gain.value = dB(v); if (k === 'mix') w.mix(v); } }; } },
    bitcrusher: { name: 'Bitcrusher', group: 'Drive', params: [{ k: 'bits', n: 'Bits', min: 2, max: 12, def: 6, step: 1 }, { k: 'tone', n: 'Tone', min: 500, max: 16000, def: 9000, u: 'Hz', log: 1 }, { k: 'mix', n: 'Mix', min: 0, max: 1, def: 0.7 }],
      build(ctx) { const w = wetDry(ctx), ws = ctx.createWaveShaper(), lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; w.input.connect(ws); ws.connect(lp); lp.connect(w.wet);
        return { input: w.input, output: w.output, set(k, v) { if (k === 'bits') ws.curve = crushCurve(Math.round(v)); if (k === 'tone') lp.frequency.value = v; if (k === 'mix') w.mix(v); } }; } },
    tape: { name: 'Tape', group: 'Drive', params: [{ k: 'wow', n: 'Wobble', min: 0, max: 1, def: 0.35 }, { k: 'sat', n: 'Saturation', min: 1, max: 8, def: 2 }, { k: 'tone', n: 'Tone', min: 1500, max: 16000, def: 7000, u: 'Hz', log: 1 }],
      build(ctx) { const d = ctx.createDelay(0.1), l = lfoOsc(ctx), lg = ctx.createGain(), ws = ctx.createWaveShaper(), lp = ctx.createBiquadFilter(), og = ctx.createGain(); d.delayTime.value = 0.012; l.frequency.value = 0.7; l.connect(lg); lg.connect(d.delayTime); lp.type = 'lowpass'; d.connect(ws); ws.connect(lp); lp.connect(og);
        return { input: d, output: og, lfos: [l], set(k, v) { if (k === 'wow') lg.gain.value = v * 0.0025; if (k === 'sat') { const a = Math.round(v * 4) / 4; ws.curve = driveCurve(a); og.gain.value = Math.tanh(a) / a * 1.15; } if (k === 'tone') lp.frequency.value = v; } }; } },
    width: { name: 'Stereo width', group: 'Space', params: [{ k: 'w', n: 'Width', min: 0, max: 1, def: 0.6 }],
      build(ctx) { const input = ctx.createGain(), output = ctx.createGain(), sp = ctx.createChannelSplitter(2), mg = ctx.createChannelMerger(2), dL = ctx.createDelay(0.05), g = ctx.createGain(); input.connect(output); input.connect(sp); sp.connect(dL, 1); dL.delayTime.value = 0.013; dL.connect(g); g.connect(mg, 0, 1); const inv = ctx.createGain(); inv.gain.value = -1; g.connect(inv); inv.connect(mg, 0, 0); mg.connect(output);
        return { input, output, set(k, v) { g.gain.value = v * 0.5; } }; } },
    pitch: { name: 'Octaver', group: 'Drive', params: [{ k: 'mix', n: 'Sub mix', min: 0, max: 1, def: 0.4 }],
      build(ctx) { const w = wetDry(ctx), ws = ctx.createWaveShaper(), lp = ctx.createBiquadFilter(); const c = new Float32Array(1025); for (let i = 0; i < 1025; i++) { const x = i / 512 - 1; c[i] = Math.abs(x) * 2 - 0.5; } ws.curve = c; lp.type = 'lowpass'; lp.frequency.value = 1500; w.input.connect(ws); ws.connect(lp); lp.connect(w.wet);
        return { input: w.input, output: w.output, set(k, v) { if (k === 'mix') { w.dry.gain.value = 1; w.wet.gain.value = v * 0.6; } } }; } },
  };
  delete FX.gate; delete FX.pitch; // not good enough to ship
  ST.FX = FX;
  ST.FX_GROUPS = ['Tone', 'Dynamics', 'Space', 'Modulation', 'Drive'];
  ST.fx = { driveCurve, crushCurve, impulse, dB };
  ST.fxDefaults = type => { const o = {}; for (const p of FX[type].params) o[p.k] = p.def; return o; };
  ST.buildFx = function (ctx, f, env) { const D = FX[f.type]; const node = D.build(ctx, f.p, env); for (const p of D.params) node.set(p.k, f.p[p.k] ?? p.def); return node; };
})();
