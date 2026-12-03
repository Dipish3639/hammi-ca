/* PM-1 core: printer profiles, MIDI reading, voice picking and G-code.
   No DOM here, so it runs in Node for tests. */
(function (root) {
  'use strict';
  const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
  const NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
  const noteName = m => NAMES[((m % 12) + 12) % 12] + (Math.floor(m / 12) - 1);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  /* ---------- printers ----------
     spm: steps per mm (X/A, Y/B, Z), vmax: firmware max speed mm/s, bed: travel mm.
     These are the usual factory values. Printers get changed, so the page lets you edit them
     and asks you to check with M503 (Marlin) or printer.cfg (Klipper). */
  const PROFILES = [
    { id: 'ender3',  name: 'Ender 3',      make: 'creality', kin: 'cart',   fw: 'marlin', spm: [80, 80, 400],  vmax: [500, 500, 5],  bed: [220, 220, 250] },
    { id: 'ender3s1',name: 'Ender 3 S1',   make: 'creality', kin: 'cart',   fw: 'marlin', spm: [80, 80, 400],  vmax: [500, 500, 5],  bed: [220, 220, 270] },
    { id: 'ender5',  name: 'Ender 5',      make: 'creality', kin: 'cart',   fw: 'marlin', spm: [80, 80, 400],  vmax: [500, 500, 5],  bed: [220, 220, 300] },
    { id: 'mk3s',    name: 'MK3S+',        make: 'prusa',    kin: 'cart',   fw: 'marlin', spm: [100, 100, 400], vmax: [200, 200, 12], bed: [250, 210, 210] },
    { id: 'mk4',     name: 'MK4 / MK4S',   make: 'prusa',    kin: 'cart',   fw: 'marlin', spm: [100, 100, 400], vmax: [200, 200, 12], bed: [250, 210, 220], check: true },
    { id: 'mini',    name: 'MINI+',        make: 'prusa',    kin: 'cart',   fw: 'marlin', spm: [100, 100, 400], vmax: [180, 180, 12], bed: [180, 180, 180] },
    { id: 'a1',      name: 'A1 / A1 mini', make: 'bambu',    kin: 'cart',   fw: 'bambu',  spm: [80, 80, 400],  vmax: [500, 500, 20], bed: [180, 180, 180], check: true },
    { id: 'x1',      name: 'X1 / P1',      make: 'bambu',    kin: 'corexy', fw: 'bambu',  spm: [80, 80, 400],  vmax: [500, 500, 20], bed: [256, 256, 250], check: true },
    { id: 'voron',   name: 'Voron 2.4',    make: 'klipper',  kin: 'corexy', fw: 'klipper',spm: [80, 80, 400],  vmax: [300, 300, 15], bed: [300, 300, 280] },
    { id: 'marlin',  name: 'Marlin',       make: 'generic',  kin: 'cart',   fw: 'marlin', spm: [80, 80, 400],  vmax: [300, 300, 5],  bed: [200, 200, 200] },
    { id: 'klipper', name: 'Klipper',      make: 'generic',  kin: 'cart',   fw: 'klipper',spm: [80, 80, 400],  vmax: [300, 300, 10], bed: [220, 220, 250] },
    { id: 'corexy',  name: 'CoreXY',       make: 'generic',  kin: 'corexy', fw: 'klipper',spm: [80, 80, 400],  vmax: [300, 300, 10], bed: [250, 250, 250] },
  ];

  /* ---------- MIDI (format 0 and 1) to notes ---------- */
  function parseMidi(buf) {
    const d = new Uint8Array(buf);
    let p = 0;
    const str = n => { let s = ''; for (let i = 0; i < n; i++) s += String.fromCharCode(d[p + i]); p += n; return s; };
    const u32 = () => { const v = (d[p] << 24 | d[p + 1] << 16 | d[p + 2] << 8 | d[p + 3]) >>> 0; p += 4; return v; };
    const u16 = () => { const v = d[p] << 8 | d[p + 1]; p += 2; return v; };
    const vlq = () => { let v = 0, b; do { b = d[p++]; v = (v << 7) | (b & 127); } while (b & 128 && p < d.length); return v; };
    if (str(4) !== 'MThd') throw new Error('not a MIDI file');
    const hl = u32(); u16(); const nt = u16(), div = u16(); p = 8 + hl;
    if (div & 0x8000) throw new Error('SMPTE timed MIDI is not supported');
    const evs = [], tempos = [[0, 500000]];
    for (let t = 0; t < nt && p < d.length; t++) {
      if (str(4) !== 'MTrk') break;
      const len = u32(), end = p + len;
      let tick = 0, run = 0;
      while (p < end) {
        tick += vlq();
        let st = d[p];
        if (st & 128) p++; else st = run;
        if (st === 0xff) { const ty = d[p++], l = vlq(); if (ty === 0x51 && l === 3) tempos.push([tick, d[p] << 16 | d[p + 1] << 8 | d[p + 2]]); p += l; continue; }
        if (st === 0xf0 || st === 0xf7) { p += vlq(); continue; }
        run = st;
        const ty = st & 0xf0, ch = st & 15;
        if (ty === 0xc0 || ty === 0xd0) { p += 1; continue; }
        const a = d[p++], b = d[p++];
        if (ty === 0x90 && b > 0) evs.push({ tick, on: true, ch, n: a, v: b });
        else if (ty === 0x80 || (ty === 0x90 && b === 0)) evs.push({ tick, on: false, ch, n: a });
      }
      p = end;
    }
    tempos.sort((a, b) => a[0] - b[0]);
    const sec = tick => { let s = 0, lt = 0, us = 500000; for (const [tt, u] of tempos) { if (tt >= tick) break; s += (tt - lt) * us / div / 1e6; lt = tt; us = u; } return s + (tick - lt) * us / div / 1e6; };
    evs.sort((a, b) => a.tick - b.tick || (a.on ? 1 : 0) - (b.on ? 1 : 0));
    const open = new Map(), notes = [];
    for (const e of evs) {
      if (e.ch === 9) continue;               // drums
      const k = e.ch * 128 + e.n;
      if (e.on) { if (open.has(k)) { const o = open.get(k); notes.push({ t: o.t, e: sec(e.tick), m: e.n, v: o.v }); } open.set(k, { t: sec(e.tick), v: e.v / 127 }); }
      else if (open.has(k)) { const o = open.get(k); open.delete(k); notes.push({ t: o.t, e: sec(e.tick), m: e.n, v: o.v }); }
    }
    return notes.filter(n => n.e > n.t + 0.005).sort((a, b) => a.t - b.t);
  }

  // notes [{t,e,m,v}] to the same frame form the audio analysis makes
  function framesFromNotes(notes, hop = 0.02) {
    const dur = notes.reduce((a, n) => Math.max(a, n.e), 0) + 0.5;
    const n = Math.ceil(dur / hop), frames = Array.from({ length: n }, () => []);
    for (const nt of notes) {
      const a = Math.round(nt.t / hop);
      let b = Math.round(nt.e / hop);
      if (b - a > 2) b -= 1;                  // leave a gap so repeated notes stay separate
      for (let i = a; i < Math.min(b, n); i++) frames[i].push([nt.m, nt.v, nt.v, a]);
    }
    for (const f of frames) { f.sort((x, y) => y[1] - x[1]); if (f.length) { const top = f[0][1]; for (const c of f) c[1] = +(c[1] / top).toFixed(3); } }
    return { hop, frames, rms: frames.map(f => f.length ? 1 : 0), midi: true };
  }

  // A tune to try with no file: Ode to Joy (Beethoven, public domain), with a bass line
  function demoNotes() {
    const q = 0.42, out = [];
    const mel = 'E4 1,E4 1,F4 1,G4 1,G4 1,F4 1,E4 1,D4 1,C4 1,C4 1,D4 1,E4 1,E4 1.5,D4 .5,D4 2,' +
      'E4 1,E4 1,F4 1,G4 1,G4 1,F4 1,E4 1,D4 1,C4 1,C4 1,D4 1,E4 1,D4 1.5,C4 .5,C4 2,' +
      'D4 1,D4 1,E4 1,C4 1,D4 1,E4 .5,F4 .5,E4 1,C4 1,D4 1,E4 .5,F4 .5,E4 1,D4 1,C4 1,D4 1,G3 2,' +
      'E4 1,E4 1,F4 1,G4 1,G4 1,F4 1,E4 1,D4 1,C4 1,C4 1,D4 1,E4 1,D4 1.5,C4 .5,C4 2';
    const bass = 'C3 4,G2 4,C3 4,G2 2,G2 2,C3 4,G2 4,C3 2,G2 2,C3 4,G2 4,C3 4,G2 4,G2 4,C3 4,G2 4,C3 2,G2 2,C3 4';
    const third = 'G3 4,B3 4,G3 4,B3 2,B3 2,G3 4,B3 4,G3 2,B3 2,G3 4,B3 4,G3 4,B3 4,B3 4,G3 4,B3 4,G3 2,B3 2,G3 4';
    const parse = (s, v) => { let t = 0; for (const tok of s.split(',')) { const [nm, b] = tok.trim().split(' '); const mm = /^([A-G]#?)(-?\d)$/.exec(nm); const m = NAMES.indexOf(mm[1]) + (+mm[2] + 1) * 12; out.push({ t: t * q, e: (t + +b) * q - 0.03, m, v }); t += +b; } };
    parse(mel, 1); parse(bass, 0.8); parse(third, 0.6);
    return out.sort((a, b) => a.t - b.t);
  }

  /* ---------- pick voices from frames ----------
     o: { voices 1..3, detail 0..1, start s, len s } */
  function pickVoices(an, o) {
    if (!an.midi && an.bass) return pickAudio(an, o);
    const hop = an.hop, F = an.frames;
    const i0 = clamp(Math.floor(o.start / hop), 0, F.length), i1 = clamp(Math.ceil((o.start + o.len) / hop), i0, F.length);
    const n = i1 - i0, det = clamp(o.detail, 0, 1);
    // loudness gate from the whole song
    const sorted = an.rms.filter(v => v > 0).sort((a, b) => a - b);
    const ref = sorted.length ? sorted[Math.floor(sorted.length * 0.95)] : 1;
    const gate = an.midi ? 0.5 : ref * (0.03 + (1 - det) * 0.22);
    const rel = an.midi ? 0 : 0.62 - det * 0.34;
    const tr = [new Int16Array(n).fill(-1), new Int16Array(n).fill(-1), new Int16Array(n).fill(-1)];
    let prev = -1, melStart = -1, idle = 0;
    for (let i = 0; i < n; i++) {
      const c = F[i0 + i];
      if (!c || !c.length || an.rms[i0 + i] < gate) { prev = -1; melStart = -1; continue; }
      const cand = c.filter(x => x[1] >= rel);
      let mel = -1;
      if (an.midi) {
        // highest note, but a note held from before the last melody note started is accompaniment, not melody
        const ok = cand.filter(x => melStart < 0 || x[3] > melStart || (x[3] === melStart && x[0] === prev));
        if (ok.length) { const b = ok.reduce((a, x) => x[0] > a[0] ? x : a); mel = b[0]; melStart = b[3]; idle = 0; }
        else if (++idle > 12) melStart = -1;
      }
      else {
        let best = -1;
        for (const x of cand) { if (x[0] < 50) continue; const s = x[1] * (prev >= 0 && Math.abs(x[0] - prev) <= 2 ? 1.3 : 1); if (s > best) { best = s; mel = x[0]; } }
        if (mel < 0) mel = cand[0][0];
      }
      tr[0][i] = mel; prev = mel;
      if (o.voices >= 2) {
        const lows = cand.filter(x => x[0] <= (mel >= 0 ? Math.min(59, mel - 5) : 59));
        if (lows.length) tr[1][i] = an.midi ? lows.reduce((a, x) => Math.min(a, x[0]), 999) : lows.reduce((a, x) => x[1] > a[1] ? x : a)[0];
      }
      if (o.voices >= 3) {
        const used = [tr[0][i], tr[1][i]];
        const rest = cand.filter(x => mel < 0 || x[0] < mel).filter(x => used.every(u => u < 0 || Math.abs(x[0] - u) > 1));
        if (rest.length) tr[2][i] = (an.midi ? rest.reduce((a, x) => x[0] > a[0] ? x : a) : rest[0])[0];
      }
    }
    const minLen = an.midi ? 0.03 : 0.05 + (1 - det) * 0.07;
    if (an.midi) return tr.slice(0, o.voices).map(t => segment(t, hop, minLen, 0));
    // onsets: a jump in loudness re-strikes a held note, so repeated notes stay separate
    const on = new Uint8Array(n), R = an.rms;
    for (let i = 1; i < n; i++) {
      const k = i0 + i; let mn = Infinity;
      for (let j = Math.max(0, k - 4); j < k; j++) mn = Math.min(mn, R[j]);
      if (R[k] > gate && R[k] > mn * 1.45 && R[k] >= R[k - 1]) on[i] = 1;
    }
    for (let i = 1; i < n; i++) if (on[i] && on[i - 1]) on[i] = 0;
    return tr.slice(0, o.voices).map(t => {
      const m = median(t, 5);
      for (let i = 1; i < n; i++) if (on[i] && m[i] >= 0 && m[i] === m[i - 1]) m[i - 1] = -1;   // one frame gap
      return segment(m, hop, minLen, 0.01);
    });
  }
  /* ---------- audio: follow each voice with a Viterbi path ----------
     Every frame offers a few candidate notes (plus "silent"). The path that scores best
     over time wins: strong notes score well, jumps cost a little, big jumps cost more.
     That keeps the tune on the singer instead of hopping onto chords and drums. */
  function viterbi(n, cands, emit, rest, jumpCost) {
    let prevS = [-1], prevV = new Float64Array([0]);
    const back = new Array(n);
    for (let i = 0; i < n; i++) {
      const c = cands(i), st = [-1, ...c.map(x => x[0])], em = [rest(i), ...c.map(x => emit(i, x))];
      const v = new Float64Array(st.length), bk = new Int16Array(st.length);
      for (let a = 0; a < st.length; a++) {
        let best = -Infinity, bi = 0;
        for (let b = 0; b < prevS.length; b++) {
          const pa = st[a], pb = prevS[b];
          const tc = pa === pb ? 0 : (pa < 0 || pb < 0) ? jumpCost[0] : jumpCost[1] + jumpCost[2] * Math.min(12, Math.abs(pa - pb)) + (Math.abs(pa - pb) % 12 === 0 ? jumpCost[3] : 0);
          const sc = prevV[b] - tc;
          if (sc > best) { best = sc; bi = b; }
        }
        v[a] = best + em[a]; bk[a] = bi;
      }
      back[i] = { st, bk }; prevS = st; prevV = v;
    }
    const out = new Int16Array(n).fill(-1);
    let a = 0; for (let k = 1; k < prevV.length; k++) if (prevV[k] > prevV[a]) a = k;
    for (let i = n - 1; i >= 0; i--) { out[i] = back[i].st[a]; a = back[i].bk[a]; }
    return out;
  }
  const pct = (arr, q) => { const s = arr.filter(v => v > 0).sort((a, b) => a - b); return s.length ? s[Math.min(s.length - 1, Math.floor(s.length * q))] : 1; };
  function pickAudio(an, o) {
    const hop = an.hop, F = an.frames, B = an.bass;
    const i0 = clamp(Math.floor(o.start / hop), 0, F.length), i1 = clamp(Math.ceil((o.start + o.len) / hop), i0, F.length);
    const n = i1 - i0, det = clamp(o.detail, 0, 1);
    const gate = pct(an.rms, 0.95) * (0.02 + (1 - det) * 0.12);
    const quiet = i => an.rms[i0 + i] < gate;
    const refM = pct(F.map(f => f[0] ? f[0][2] : 0), 0.8), refB = pct(B.map(f => f[0] ? f[0][2] : 0), 0.8);
    const voiceRest = Math.log(0.5 - det * 0.36);     // detail 0.6: a note must reach about 30% of a strong one
    const restAt = i => quiet(i) ? 5 : voiceRest;
    const JUMP = [0.8, 0.5, 0.07, 0.5];
    const lead = viterbi(n, i => quiet(i) ? [] : F[i0 + i], (i, x) => Math.log(x[2] / refM) - (x[0] < 52 ? 0.5 : 0) - Math.max(0, x[0] - 86) * 0.1, restAt, JUMP);
    const tr = [lead];
    if (o.voices >= 2) tr.push(viterbi(n, i => quiet(i) ? [] : (B[i0 + i] || []).filter(x => x[0] <= 55 && (lead[i] < 0 || x[0] <= lead[i] - 5)),
      (i, x) => Math.log(x[2] / refB) - Math.max(0, x[0] - 45) * 0.06, restAt, JUMP));
    if (o.voices >= 3) {
      const bass = tr[1];
      tr.push(viterbi(n, i => quiet(i) ? [] : F[i0 + i].filter(x => (lead[i] < 0 || (x[0] < lead[i] - 1 && (lead[i] - x[0]) % 12 !== 0)) && (bass[i] < 0 || (x[0] > bass[i] + 4 && (x[0] - bass[i]) % 12 !== 0))),
        (i, x) => Math.log(x[2] / refM) + 0.2, restAt, JUMP));
    }
    // a held note starts again when its own strength jumps (a re-strike), not when a drum hits
    const salAt = (src, i, m) => { const c = src[i0 + i]; if (!c) return 0; for (const x of c) if (x[0] === m) return x[2]; return 0; };
    const restrike = (t, src) => {
      const k = 2.0 - det * 0.3;
      for (let i = 3; i < n; i++) {
        const m = t[i]; if (m < 0 || t[i - 1] !== m) continue;
        const s = salAt(src, i, m); let mn = Infinity;
        for (let j = i - 3; j < i; j++) mn = Math.min(mn, salAt(src, j, m));
        if (s > mn * k && s > salAt(src, i + 1, m) * 0.8) { t[i - 1] = -1; i += 3; }
      }
    };
    const minLen = 0.05 + (1 - det) * 0.06;
    return tr.map((t, v) => {
      const m = median(t, 3);
      if (v !== 1) restrike(m, F);   // the bass window is too long to hear re-strikes reliably
      return segment(m, hop, v === 1 ? minLen * 2 : minLen, 0.01).map(x => ({ ...x, t: x.t + i0 * hop - o.start }));
    });
  }
  function median(t, w) {
    const out = new Int16Array(t.length), h = w >> 1, buf = [];
    for (let i = 0; i < t.length; i++) {
      buf.length = 0;
      for (let k = i - h; k <= i + h; k++) buf.push(t[clamp(k, 0, t.length - 1)]);
      buf.sort((a, b) => a - b); out[i] = buf[h];
    }
    return out;
  }
  function segment(t, hop, minLen, join) {
    let notes = [], s = 0;
    for (let i = 1; i <= t.length; i++) if (i === t.length || t[i] !== t[s]) { if (t[s] >= 0) notes.push({ t: s * hop, d: (i - s) * hop, m: t[s] }); s = i; }
    notes = notes.filter(n => n.d >= minLen - 1e-9);
    // close tiny gaps between notes of the same pitch
    const out = [];
    for (const n of notes) { const l = out[out.length - 1]; if (l && l.m === n.m && n.t - (l.t + l.d) < join) l.d = n.t + n.d - l.t; else out.push({ ...n }); }
    return out;
  }

  /* ---------- fit pitches to each motor ----------
     Moves a whole voice by octaves into a band that sounds good on steppers,
     then drops any single note that is too fast for the axis by octaves. */
  const BANDS = [[60, 79], [43, 58], [52, 70]];
  function fitVoices(voices, prof, o) {
    const motors = voiceMotors(voices.length);
    return voices.map((v, i) => {
      const ax = motors[i], fmax = prof.vmax[ax] * prof.spm[ax] * 0.92, fmin = 35;
      let shift = o.shift | 0;
      if (o.fit && v.length) {
        const ms = v.map(n => n.m).sort((a, b) => a - b), med = ms[ms.length >> 1];
        const [lo, hi] = BANDS[i];
        while (med + shift > hi) shift -= 12;
        while (med + shift < lo) shift += 12;
      }
      return v.map(n => {
        let m = n.m + shift;
        while (mtof(m) > fmax && m > 0) m -= 12;
        while (mtof(m) < fmin) m += 12;
        return { t: n.t, d: n.d, m, f: mtof(m) };
      });
    });
  }
  // voice 1 on X (or motor A), 2 on Y (B), 3 on Z
  const voiceMotors = n => [0, 1, 2].slice(0, n);

  /* ---------- G-code ---------- */
  function buildGcode(fitted, prof, o) {
    o = Object.assign({ margin: 15, z0: 10, zRange: 30, home: 'all', title: 'song', minSeg: 0.03 }, o);
    const motors = voiceMotors(fitted.length);
    const lo = [o.margin, o.margin, o.z0], hi = [prof.bed[0] - o.margin, prof.bed[1] - o.margin, Math.min(o.z0 + o.zRange, prof.bed[2] - 10)];
    if (hi[2] <= lo[2]) hi[2] = lo[2] + 5;
    // timeline of intervals with a frequency per motor
    const cuts = new Set([0]);
    for (const v of fitted) for (const n of v) { cuts.add(+n.t.toFixed(4)); cuts.add(+(n.t + n.d).toFixed(4)); }
    const ts = [...cuts].sort((a, b) => a - b);
    const idx = fitted.map(() => 0);
    const freqAt = (i, t) => { const v = fitted[i]; while (idx[i] < v.length && v[idx[i]].t + v[idx[i]].d - 1e-6 <= t) idx[i]++; const n = v[idx[i]]; return n && n.t <= t + 1e-6 ? n.f : 0; };
    let iv = [];
    for (let k = 0; k < ts.length - 1; k++) {
      const a = ts[k], b = ts[k + 1], mid = (a + b) / 2;
      const f = [0, 0, 0];
      fitted.forEach((v, i) => { f[motors[i]] = freqAt(i, mid); });
      const last = iv[iv.length - 1];
      if (last && last.f.every((x, j) => x === f[j])) last.d += b - a;
      else iv.push({ t: a, d: b - a, f });
    }
    // fold intervals shorter than minSeg into the one before (firmware drops tiny moves)
    const merged = [];
    for (const it of iv) { const l = merged[merged.length - 1]; if (l && it.d < o.minSeg) l.d += it.d; else merged.push(it); }
    iv = merged;

    const pos = [(lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, lo[2]];
    const sgn = [1, 1, 1];
    const corexy = prof.kin === 'corexy';
    const velOf = (spd, s) => {             // motor speeds (mm/s along each motor) to axis velocities
      const a = spd[0] * s[0], b = spd[1] * s[1], z = spd[2] * s[2];
      return corexy ? [(a + b) / 2, (a - b) / 2, z] : [a, b, z];
    };
    const tBound = v => { let t = Infinity; for (let j = 0; j < 3; j++) { if (v[j] > 1e-9) t = Math.min(t, (hi[j] - pos[j]) / v[j]); else if (v[j] < -1e-9) t = Math.min(t, (pos[j] - lo[j]) / -v[j]); } return Math.max(0, t); };
    const fx = (v, d) => (+v.toFixed(d)).toString();
    const L = [], path = [{ t: 0, p: pos.slice() }];
    let moves = 0, dwells = 0, resets = 0, clock = 0, maxV = [0, 0, 0], maxF = [0, 0, 0];
    const body = [];
    for (const it of iv) {
      const spd = it.f.map((f, j) => f / prof.spm[j]);
      if (spd.every(s => s === 0)) {
        body.push(`G4 P${Math.max(1, Math.round(it.d * 1000))}`); dwells++; clock += it.d; path.push({ t: clock, p: pos.slice(), rest: true }); continue;
      }
      it.f.forEach((f, j) => { if (f > maxF[j]) maxF[j] = f; });
      let left = it.d;
      body.push(`; ${it.t.toFixed(2)}s ${it.f.map((f, j) => f ? (corexy ? 'ABZ' : 'XYZ')[j] + Math.round(f) + 'hz' : '').filter(Boolean).join(' ')}`);
      let guard = 0;
      while (left > 1e-4 && guard++ < 1000) {
        let tb = tBound(velOf(spd, sgn));
        if (tb < left) {
          // try every sign combination of the moving motors and keep the one with the most room
          let best = sgn.slice(), bt = tb;
          for (let c = 0; c < 8; c++) {
            const s = [c & 1 ? -1 : 1, c & 2 ? -1 : 1, c & 4 ? -1 : 1].map((x, j) => spd[j] ? x : sgn[j]);
            const t = tBound(velOf(spd, s));
            if (t > bt + 1e-9) { bt = t; best = s; }
          }
          sgn.splice(0, 3, ...best); tb = bt;
        }
        if (tb < 0.004) {                    // boxed in: hop back to the middle and carry on
          pos[0] = (lo[0] + hi[0]) / 2; pos[1] = (lo[1] + hi[1]) / 2; pos[2] = (lo[2] + hi[2]) / 2;
          body.push(`G0 X${fx(pos[0], 3)} Y${fx(pos[1], 3)} Z${fx(pos[2], 3)} F3000 ; back to the middle`); resets++;
          continue;
        }
        const dt = Math.min(left, tb * 0.999);
        const v = velOf(spd, sgn);
        const np = pos.map((p, j) => +(clamp(p + v[j] * dt, lo[j], hi[j])).toFixed(4));
        const dd = np.map((p, j) => p - pos[j]);
        const dist = Math.hypot(dd[0], dd[1], dd[2]);
        if (dist < 1e-5) { left -= dt; clock += dt; continue; }
        const F = dist / dt * 60;
        for (let j = 0; j < 3; j++) maxV[j] = Math.max(maxV[j], Math.abs(dd[j]) / dt);
        let line = 'G1';
        if (Math.abs(dd[0]) > 0) line += ' X' + fx(np[0], 4);
        if (Math.abs(dd[1]) > 0) line += ' Y' + fx(np[1], 4);
        if (Math.abs(dd[2]) > 0) line += ' Z' + fx(np[2], 4);
        body.push(line + ' F' + fx(F, 2));
        pos.splice(0, 3, ...np); moves++; left -= dt; clock += dt;
        path.push({ t: clock, p: pos.slice() });
      }
    }
    const sec = s => Math.floor(s / 60) + ':' + String(Math.round(s % 60)).padStart(2, '0');
    const ax = corexy ? ['A (x+y)', 'B (x-y)', 'Z'] : ['X', 'Y', 'Z'];
    L.push('; PM-1 printer music · made at hammi.ca/pm-1/');
    L.push(`; song: ${o.title.replace(/[\r\n]/g, ' ')}`);
    L.push(`; printer: ${prof.name} · ${corexy ? 'corexy' : 'cartesian'} · ${prof.fw}`);
    L.push(`; steps/mm X${prof.spm[0]} Y${prof.spm[1]} Z${prof.spm[2]} · max mm/s X${prof.vmax[0]} Y${prof.vmax[1]} Z${prof.vmax[2]}`);
    L.push(`; stays inside X${lo[0]}-${hi[0]} Y${lo[1]}-${hi[1]} Z${lo[2]}-${hi[2]} mm`);
    fitted.forEach((v, i) => L.push(`; voice ${i + 1} on ${ax[motors[i]]}: ${v.length} notes`));
    L.push(`; length ${sec(clock)} · ${moves} moves`);
    L.push(';');
    L.push('; SAFETY: stay with the printer while it plays. Hotend, bed and fan stay off.');
    L.push('; Clear the bed. If anything grinds or hits an end, switch the printer off.');
    L.push(';');
    L.push('G21 ; millimetres');
    L.push('G90 ; absolute positions');
    L.push('M104 S0 ; hotend off');
    L.push('M140 S0 ; bed off');
    L.push('M107 ; fan off');
    if (o.home === 'all') L.push('G28 ; home all axes');
    else L.push('G28 X Y ; home X and Y (Z must already be homed or safe)');
    L.push(`G1 Z${lo[2]} F600 ; lift`);
    L.push(`G1 X${(lo[0] + hi[0]) / 2} Y${(lo[1] + hi[1]) / 2} F3000 ; to the middle`);
    L.push('M400 ; wait');
    L.push('G4 P600');
    L.push(...body);
    L.push('M400');
    L.push(`G1 Z${fx(Math.min(hi[2] + 5, prof.bed[2] - 5), 1)} F600 ; lift a little`);
    L.push('M84 ; motors off');
    L.push('; end');
    return { text: L.join('\n') + '\n', lines: L.length, moves, dwells, resets, dur: clock, path, maxV, maxF, lo, hi, motors };
  }

  const api = { PROFILES, parseMidi, framesFromNotes, demoNotes, pickVoices, fitVoices, buildGcode, mtof, noteName, voiceMotors };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.PM = api;
})(typeof self !== 'undefined' ? self : this);
