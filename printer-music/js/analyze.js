/* PM-1 analysis: finds the notes in a mono signal.
   For every 20 ms frame: FFT, harmonic sum per semitone (A1..C7), then
   pick the strongest note, cancel its harmonics, and pick again (up to 4).
   Runs as a Web Worker in the page and as a plain module in Node for tests. */
(function (root) {
  'use strict';
  const LO = 33, HI = 96;            // A1 .. C7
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

  // x: Float32Array mono, sr: sample rate (about 11 kHz is plenty)
  function analyze(x, sr, progress) {
    const N = 2048, hop = Math.max(1, Math.round(sr * 0.02)), half = N / 2, binHz = sr / N;
    const fTop = Math.min(sr / 2 * 0.92, 4200);
    const win = new Float32Array(N);
    for (let i = 0; i < N; i++) win[i] = 0.5 - 0.5 * Math.cos(2 * Math.PI * i / (N - 1));
    // harmonic bin windows per note: [lo, hi, weight] x H
    const notes = [];
    for (let m = LO; m <= HI; m++) {
      const f = mtof(m), hs = [];
      for (let h = 1; h <= 8 && h * f < fTop; h++) {
        const c = h * f;
        let lo = Math.floor(c * Math.pow(2, -0.45 / 12) / binHz), hi = Math.ceil(c * Math.pow(2, 0.45 / 12) / binHz);
        lo = Math.max(1, Math.min(lo, Math.round(c / binHz))); hi = Math.min(half - 1, Math.max(hi, Math.round(c / binHz)));
        hs.push([lo, hi, (f + 27) / (h * f + 320)]);
      }
      notes.push(hs);
    }
    const nN = notes.length;
    const nFrames = x.length >= N ? Math.floor((x.length - N) / hop) + 1 : 0;
    const frames = new Array(nFrames), rms = new Float32Array(nFrames);
    const re = new Float32Array(N), im = new Float32Array(N), mag = new Float32Array(half), sal = new Float32Array(nN);
    const salOf = j => { let s = 0; for (const [lo, hi, w] of notes[j]) { let mx = 0; for (let k = lo; k <= hi; k++) if (mag[k] > mx) mx = mag[k]; s += w * mx; } return s; };
    for (let fi = 0; fi < nFrames; fi++) {
      const o = fi * hop;
      let e = 0;
      for (let i = 0; i < N; i++) { const v = x[o + i]; e += v * v; re[i] = v * win[i]; im[i] = 0; }
      rms[fi] = Math.sqrt(e / N);
      fft(re, im);
      for (let k = 0; k < half; k++) mag[k] = Math.sqrt(Math.sqrt(re[k] * re[k] + im[k] * im[k]));   // magnitude ^ 0.5
      for (let j = 0; j < nN; j++) sal[j] = salOf(j);
      const picks = [];
      let s0 = 0;
      for (let it = 0; it < 4; it++) {
        let bj = -1, bs = 0;
        for (let j = 0; j < nN; j++) if (sal[j] > bs && !picks.some(p => Math.abs(p[0] - (j + LO)) <= 1)) { bs = sal[j]; bj = j; }
        if (bj < 0 || bs <= 1e-6) break;
        if (it === 0) s0 = bs; else if (bs < 0.28 * s0) break;
        picks.push([bj + LO, +(bs / (s0 || 1)).toFixed(3), +bs.toFixed(4)]);
        // cancel this note's harmonics, then rescore
        for (const [lo, hi] of notes[bj]) for (let k = Math.max(1, lo - 1); k <= Math.min(half - 1, hi + 1); k++) mag[k] *= 0.12;
        for (let j = 0; j < nN; j++) sal[j] = salOf(j);
      }
      frames[fi] = picks;
      if (progress && fi % 300 === 0) progress(fi / nFrames);
    }
    return { hop: hop / sr, frames, rms: Array.from(rms), midi: false };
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
