/* PM-1 analysis: finds the notes in a mono signal.
   For every 20 ms frame: FFT, harmonic sum per semitone (A1..C7), then
   pick the strongest note, cancel its harmonics, and pick again (up to 4).
   Runs as a Web Worker in the page and as a plain module in Node for tests. */
(function (root) {
  'use strict';
  const LO = 28, HI = 96;            // A1 .. C7
  const mtof = m => 440 * Math.pow(2, (m - 69) / 12);

  function fft(re, im) {
    const n = re.length;
    for (let i = 1, j = 0; i < n; i++) {
      let bit = n >> 1;
      for (; j & bit; bit >>= 1) j ^= bit;
      j ^= bit;
      if (i < j) { let t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; }
    }
    for (let len = 2; len <= n; len <<= 1) {
      const ang = -2 * Math.PI / len, wr = Math.cos(ang), wi = Math.sin(ang), h = len >> 1;
      for (let i = 0; i < n; i += len) {
        let cr = 1, ci = 0;
        for (let k = 0; k < h; k++) {
          const a = i + k, b = a + h;
          const tr = re[b] * cr - im[b] * ci, ti = re[b] * ci + im[b] * cr;
          re[b] = re[a] - tr; im[b] = im[a] - ti; re[a] += tr; im[a] += ti;
          const nr = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = nr;
        }
      }
    }
  }

  // One pass over the signal: FFT of size N, harmonic sum for notes lo..hi, up to `picks`
  // notes per frame (strongest first, each one's harmonics cancelled before the next).
  // whiten: divide by the local spectral average so drums and loud low end count less.
  function pass(x0, sr, N, lo, hi, picks, whiten, hop, prog, flux) {
    const half = N / 2, binHz = sr / N;
    const x = new Float32Array(x0.length + half); x.set(x0, half);       // frame i is centred on i * hop
    const fTop = Math.min(sr / 2 * 0.92, 4500);
    const win = new Float32Array(N);
    for (let i = 0; i < N; i++) win[i] = 0.5 - 0.5 * Math.cos(2 * Math.PI * i / (N - 1));
    const notes = [];
    for (let m = lo; m <= hi; m++) {
      const f = mtof(m), hs = [];
      for (let h = 1; h <= 10 && h * f < fTop; h++) {
        const c = h * f;
        let a = Math.floor(c * Math.pow(2, -0.4 / 12) / binHz), b = Math.ceil(c * Math.pow(2, 0.4 / 12) / binHz);
        a = Math.max(1, Math.min(a, Math.round(c / binHz))); b = Math.min(half - 1, Math.max(b, Math.round(c / binHz)));
        hs.push([a, b, (f + 27) / (h * f + 320)]);
      }
      notes.push(hs);
    }
    const nN = notes.length;
    const nFrames = Math.max(0, Math.floor(x0.length / hop));
    const frames = new Array(nFrames), rms = new Float32Array(nFrames);
    const re = new Float32Array(N), im = new Float32Array(N), mag = new Float32Array(half), sal = new Float32Array(nN);
    const env = new Float32Array(half), cs = new Float64Array(half + 1), prevLog = new Float32Array(half);
    const salOf = j => { let s = 0; for (const [a, b, w] of notes[j]) { let mx = 0; for (let k = a; k <= b; k++) if (mag[k] > mx) mx = mag[k]; s += w * mx; } return s; };
    for (let fi = 0; fi < nFrames; fi++) {
      const o = fi * hop;
      let e = 0;
      for (let i = 0; i < N; i++) { const v = o + i < x.length ? x[o + i] : 0; e += v * v; re[i] = v * win[i]; im[i] = 0; }
      rms[fi] = Math.sqrt(e / N);
      fft(re, im);
      for (let k = 0; k < half; k++) mag[k] = Math.sqrt(re[k] * re[k] + im[k] * im[k]);
      if (flux) {   // onset strength: how much the log spectrum rose since the last frame (200 Hz - 4 kHz)
        let fl = 0; const k0 = Math.round(200 / binHz), k1 = Math.min(half, Math.round(4000 / binHz));
        for (let k = k0; k < k1; k++) { const l = Math.log(1 + 100 * mag[k]); const d = l - prevLog[k]; if (d > 0) fl += d; prevLog[k] = l; }
        flux[fi] = fl;
      }
      if (whiten) {
        cs[0] = 0; for (let k = 0; k < half; k++) cs[k + 1] = cs[k] + mag[k];
        for (let k = 0; k < half; k++) { const w = Math.max(2, Math.round(k * 0.09)); const a = Math.max(0, k - w), b = Math.min(half, k + w + 1); env[k] = (cs[b] - cs[a]) / (b - a); }
        let me = 0; for (let k = 0; k < half; k++) me += env[k]; me = me / half + 1e-9;
        for (let k = 0; k < half; k++) mag[k] = mag[k] / Math.pow(env[k] + me * 0.05, 0.75);
      } else for (let k = 0; k < half; k++) mag[k] = Math.sqrt(mag[k]);
      for (let j = 0; j < nN; j++) sal[j] = salOf(j);
      const out = [];
      let s0 = 0;
      for (let it = 0; it < picks; it++) {
        let bj = -1, bs = 0;
        for (let j = 0; j < nN; j++) if (sal[j] > bs && !out.some(p => Math.abs(p[0] - (j + lo)) <= 1)) { bs = sal[j]; bj = j; }
        if (bj < 0 || bs <= 1e-9) break;
        if (it === 0) s0 = bs; else if (bs < 0.2 * s0) break;
        out.push([bj + lo, +(bs / (s0 || 1)).toFixed(3), +bs.toPrecision(4)]);
        for (const [a, b] of notes[bj]) for (let k = Math.max(1, a - 1); k <= Math.min(half - 1, b + 1); k++) mag[k] *= 0.1;
        for (let j = 0; j < nN; j++) sal[j] = salOf(j);
      }
      frames[fi] = out;
      if (prog && fi % 300 === 0) prog(fi / nFrames);
    }
    return { frames, rms };
  }

  // x: Float32Array mono, sr: sample rate (about 11 kHz is plenty)
  function analyze(x, sr, progress) {
    const hop = Math.max(1, Math.round(sr * 0.02));
    const n = Math.max(0, Math.floor(x.length / hop));
    const flux = new Float32Array(n);
    const mel = pass(x, sr, 2048, 45, HI, 5, false, hop, p => progress && progress(p * 0.6), flux);
    const bass = pass(x, sr, 4096, 28, 62, 3, false, hop, p => progress && progress(0.6 + p * 0.4));
    return { hop: hop / sr, frames: mel.frames, bass: bass.frames, rms: Array.from(mel.rms), flux: Array.from(flux), midi: false, v: 2 };
  }

  const api = { analyze, fft, mtof, LO, HI };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.PMA = api;

  // worker mode
  if (typeof WorkerGlobalScope !== 'undefined' && root instanceof WorkerGlobalScope) {
    root.onmessage = e => {
      const { samples, sr } = e.data;
      try {
        const r = analyze(samples, sr, p => root.postMessage({ progress: p }));
        root.postMessage({ done: r });
      } catch (err) { root.postMessage({ error: String(err && err.message || err) }); }
    };
  }
})(typeof self !== 'undefined' ? self : this);
