// ST-1 studio: state, audio engine, transport, timeline, piano roll, panels, saving, export.
'use strict';
(function () {
  const ST = window.ST;
  const $ = s => document.querySelector(s);
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const uid = () => Math.random().toString(36).slice(2, 10);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const COLORS = ['#ff5a1f', '#e6e5e0', '#3c9eff', '#c9b48a', '#8a9bb0', '#f0a830', '#b98ad6', '#7fb08a'];
  const KEYS = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];
  const NOTE = p => KEYS[((p % 12) + 12) % 12] + (Math.floor(p / 12) - 1);
  const RH = 76;

  // ---------------------------------------------------------------- state
  let P = null;                 // the song
  const audio = new Map();      // audio id -> AudioBuffer
  const peaks = new Map();      // audio id -> Float32Array min/max pairs
  const UI = { ppb: 28, snap: 1, sel: new Set(), track: null, clip: null, tab: 'keys', loopsOpen: false, dockH: 300 };
  function newSong(empty) {
    return { v: 1, id: uid(), name: 'Untitled song', bpm: 100, sig: 4, key: 0, mode: 'minor', bars: 64, loop: { on: false, s: 0, e: 16 }, metro: false, count: true, mvol: 0.9, created: Date.now(), tracks: empty ? [] : [] };
  }
  const track = id => P.tracks.find(t => t.id === id);
  const clipOf = id => { for (const t of P.tracks) { const c = t.clips.find(c => c.id === id); if (c) return [t, c]; } return [null, null]; };
  const instName = id => !id ? '' : id.startsWith('kit:') ? ST.KITS[id.slice(4)] : (ST.INST[id] || {}).name || id;
  const spb = () => 60 / P.bpm;

  // ---------------------------------------------------------------- history + autosave
  const H = { list: [], i: -1, v: 0 };
  function commit(noSave) {
    const s = JSON.stringify(P);
    if (H.list[H.i] === s) return;
    H.list = H.list.slice(0, H.i + 1); H.list.push(s); if (H.list.length > 100) H.list.shift(); H.i = H.list.length - 1; H.v++;
    if (!noSave) save();
  }
  function undo() { if (H.i <= 0) return toast('Nothing to undo'); H.i--; restore(); }
  function redo() { if (H.i >= H.list.length - 1) return; H.i++; restore(); }
  function restore() { const sel = UI.clip; P = JSON.parse(H.list[H.i]); H.v++; UI.sel.clear(); if (!clipOf(sel)[1]) UI.clip = null; if (!track(UI.track)) UI.track = P.tracks[0]?.id || null; syncAll(); save(); }

  // IndexedDB
  let dbp = null;
  function db() {
    if (!dbp) dbp = new Promise((res, rej) => { const r = indexedDB.open('hammi-st1', 1); r.onupgradeneeded = () => { r.result.createObjectStore('songs', { keyPath: 'id' }); r.result.createObjectStore('audio', { keyPath: 'id' }); }; r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
    return dbp;
  }
  async function idb(store, mode, fn) { const d = await db(); return new Promise((res, rej) => { const tx = d.transaction(store, mode), s = tx.objectStore(store); const r = fn(s); tx.oncomplete = () => res(r && r.result); tx.onerror = () => rej(tx.error); tx.onabort = () => rej(tx.error || new Error('aborted')); }); }
  let saveT = 0;
  function save() {
    LS = 'saving'; label();
    clearTimeout(saveT);
    saveT = setTimeout(async () => {
      try { P.updated = Date.now(); if (CL.user && !P.owner) P.owner = CL.user; await idb('songs', 'readwrite', s => s.put(JSON.parse(JSON.stringify(P)))); localStorage.setItem('st1-last', P.id); LS = 'saved'; cloudQueue(P.id); }
      catch (e) { LS = 'not saved'; }
      label();
    }, 600);
  }
  async function saveAudio(id, buf) {
    const ch = []; for (let i = 0; i < buf.numberOfChannels; i++) ch.push(buf.getChannelData(i).slice());
    try { await idb('audio', 'readwrite', s => s.put({ id, sr: buf.sampleRate, ch })); } catch (e) { toast('Could not store the recording in this browser'); }
  }
  async function loadAudio(ids) {
    for (const id of ids) {
      if (audio.has(id)) continue;
      try {
        const r = await idb('audio', 'readonly', s => s.get(id)).catch(() => null);
        if (!r || !r.ch || !r.ch.length) continue;
        let b; try { b = new AudioBuffer({ numberOfChannels: r.ch.length, length: r.ch[0].length, sampleRate: r.sr }); } catch (e) { b = ensureCtx(true).createBuffer(r.ch.length, r.ch[0].length, r.sr); }
        r.ch.forEach((d, i) => b.copyToChannel(d instanceof Float32Array ? d : new Float32Array(d), i));
        audio.set(id, b); makePeaks(id);
      } catch (e) { console.warn('ST-1: could not load recording', id, e); }
    }
  }
  function makePeaks(id) {
    const b = audio.get(id); if (!b) return; const n = Math.ceil(b.duration * 200), d = b.getChannelData(0), per = Math.max(1, Math.floor(d.length / n)), out = new Float32Array(n * 2);
    for (let i = 0; i < n; i++) { let lo = 0, hi = 0; for (let j = i * per, e = Math.min(d.length, j + per); j < e; j++) { const v = d[j]; if (v < lo) lo = v; if (v > hi) hi = v; } out[i * 2] = lo; out[i * 2 + 1] = hi; }
    peaks.set(id, out);
  }

  // ---------------------------------------------------------------- audio engine
  let ctx = null, master = null; const strips = new Map(); const env = { bpm: 100 };
  function ensureCtx(quiet) {
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive' });
      master = buildMaster(ctx, ctx.destination);
      syncStrips();
    }
    if (!quiet && ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  function buildMaster(c, dest) {
    const input = c.createGain(), comp = c.createDynamicsCompressor(), vol = c.createGain(), sp = c.createChannelSplitter(2), aL = c.createAnalyser(), aR = c.createAnalyser();
    comp.threshold.value = -2; comp.knee.value = 2; comp.ratio.value = 20; comp.attack.value = 0.002; comp.release.value = 0.1;
    input.connect(comp); comp.connect(vol); vol.connect(dest); vol.connect(sp); sp.connect(aL, 0); sp.connect(aR, 1); aL.fftSize = aR.fftSize = 512;
    vol.gain.value = P ? P.mvol : 0.9;
    return { input, vol, aL, aR };
  }
  function buildStrip(c, t, dest, envx) {
    const input = c.createGain(), pan = c.createStereoPanner(), auto = c.createGain(), vol = c.createGain(), an = c.createAnalyser(); an.fftSize = 256;
    pan.connect(auto); auto.connect(vol); vol.connect(dest); vol.connect(an); // auto = the track's volume line
    const s = { input, pan, auto, vol, an, fx: [], sig: '', voices: [], src: [] };
    wireFx(c, s, t, envx);
    return s;
  }
  function wireFx(c, s, t, envx) {
    try { s.input.disconnect(); } catch (e) {}
    for (const n of s.fx) { try { n.output.disconnect(); } catch (e) {} for (const l of n.lfos || []) try { l.stop(); } catch (e) {} }
    s.fx = []; let prev = s.input;
    for (const f of t.fx) { if (!f.on) { s.fx.push(null); continue; } const n = ST.buildFx(c, f, envx); prev.connect(n.input); prev = n.output; s.fx.push(n); }
    prev.connect(s.pan); s.sig = t.fx.map(f => f.type + (f.on ? 1 : 0) + f.id).join(',');
    s.fx = s.fx.filter((n, i) => (n && (n._fid = t.fx[i].id), true));
  }
  function audible(t) { const solo = P.tracks.some(x => x.solo); return !t.mute && (!solo || t.solo); }
  function syncStrips() {
    if (!ctx || !P) return;
    env.bpm = P.bpm;
    for (const [id, s] of strips) if (!id.startsWith('__') && !track(id)) { try { s.vol.disconnect(); } catch (e) {} strips.delete(id); }
    if (MIC.mon && !track(MIC.mon)) setMonitor(null);
    for (const t of P.tracks) {
      let s = strips.get(t.id);
      if (!s) { s = buildStrip(ctx, t, master.input, env); strips.set(t.id, s); }
      const sig = t.fx.map(f => f.type + (f.on ? 1 : 0) + f.id).join(',');
      if (sig !== s.sig) wireFx(ctx, s, t, env);
      s.pan.pan.value = t.pan; s.vol.gain.setTargetAtTime(audible(t) ? t.vol : 0, ctx.currentTime, 0.01);
      for (const n of s.fx) if (n && n.tempo) n.tempo();
    }
    master.vol.gain.value = P.mvol;
  }
  function setFxParam(t, f, k, v) { f.p[k] = v; const s = strips.get(t.id); if (!s) return; const n = s.fx.find(n => n && n._fid === f.id); if (n) n.set(k, v); }

  // metronome
  function click(c, dest, t, accent) { const o = c.createOscillator(), g = c.createGain(); o.frequency.value = accent ? 1760 : 1175; g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(accent ? 0.35 : 0.22, t + 0.001); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05); o.connect(g); g.connect(dest); o.start(t); o.stop(t + 0.06); }

  // region fades: fi / fo are beats at the start / end of a region; gain is linear from 0
  function fadeLens(c) { const fi = clamp(c.fi || 0, 0, c.len), fo = clamp(c.fo || 0, 0, c.len - fi); return [fi, fo]; }
  function fadeAt(c, x) { const [fi, fo] = fadeLens(c); let g = 1; if (fi > 0 && x < fi) g *= Math.max(0, x / fi); if (fo > 0 && x > c.len - fo) g *= Math.max(0, (c.len - x) / fo); return g; }
  // the volume line: points {b, v} (v 0..1 of the fader), straight lines between them
  function envAt(A, b) {
    if (!A || !A.length) return 1; if (b <= A[0].b) return A[0].v; const L = A[A.length - 1]; if (b >= L.b) return L.v;
    for (let i = 1; i < A.length; i++) if (b <= A[i].b) { const a = A[i - 1], z = A[i]; return z.b - a.b < 1e-9 ? z.v : a.v + (z.v - a.v) * (b - a.b) / (z.b - a.b); }
    return L.v;
  }
  // each region plays through its own volume node on the track's strip, so the volume can change while it plays
  function clipVol(c, s, cl) {
    const m = s.cv || (s.cv = new Map()); let n = m.get(cl.id); const g = cl.gain ?? 1;
    if (!n) { n = c.createGain(); n.gain.value = g; n._g = g; n.connect(s.input); m.set(cl.id, n); }
    else if (Math.abs(n._g - g) > 1e-6) { n.gain.setTargetAtTime(g, c.currentTime, 0.015); n._g = g; } // undo, redo, song load
    return n;
  }
  function setClipGain(cl, g) {
    cl.gain = g;
    for (const s of strips.values()) { const n = s.cv && s.cv.get(cl.id); if (n && ctx) { n.gain.setTargetAtTime(g, ctx.currentTime, 0.015); n._g = g; } }
  }
  // schedule everything between beats b0 and b1. b2t maps beat -> context time.
  function scheduleRange(c, S, b0, b1, b2t, opt) {
    const sp = 60 / P.bpm;
    for (const t of P.tracks) { // volume lines, as ramps that join up window to window
      const s = S.get(t.id); if (!s || !s.auto) continue; const A = t.auto, g = s.auto.gain;
      if (!A || !A.length) { if (opt.fresh) g.setValueAtTime(1, Math.max(b2t(b0), c.currentTime)); continue; }
      if (opt.fresh) g.setValueAtTime(envAt(A, b0), Math.max(b2t(b0), c.currentTime));
      for (const p of A) if (p.b > b0 && p.b < b1) g.linearRampToValueAtTime(p.v, b2t(p.b));
      g.linearRampToValueAtTime(envAt(A, b1), b2t(b1));
    }
    for (const t of P.tracks) {
      const s = S.get(t.id); if (!s) continue;
      for (const cl of t.clips) {
        const ce = cl.start + cl.len; if (ce <= b0 || cl.start >= b1) continue;
        if (cl.audio) {
          const buf = audio.get(cl.audio); if (!buf) continue;
          let from = null;
          if (cl.start >= b0 && cl.start < b1) from = cl.start; else if (opt.fresh && cl.start < b0 && ce > b0) from = b0;
          if (from == null) continue;
          const off = (cl.off || 0) * sp + (from - cl.start) * sp; if (off >= buf.duration) continue;
          const end = Math.min(ce, opt.until ?? ce);
          const src = c.createBufferSource(); src.buffer = buf; const g = c.createGain(), base = 1; src.connect(g); g.connect(clipVol(c, s, cl));
          const when = b2t(from), dur = Math.max(0.01, (end - from) * sp);
          { const [fi, fo] = fadeLens(cl), x0 = from - cl.start, x1 = end - cl.start, tt = x => Math.max(b2t(cl.start + x), c.currentTime);
            g.gain.setValueAtTime(base * fadeAt(cl, x0), tt(x0));
            for (const x of [fi, cl.len - fo].filter(x => x > x0 && x < x1).sort((a, b) => a - b)) g.gain.linearRampToValueAtTime(base * fadeAt(cl, x), tt(x));
            if (fi > 0 || fo > 0) g.gain.linearRampToValueAtTime(base * fadeAt(cl, x1), tt(x1)); }
          src.start(Math.max(when, c.currentTime), off, Math.min(dur, buf.duration - off)); s.src.push(src);
          continue;
        }
        const clen = cl.clen || cl.len, off = cl.off || 0;
        for (const n of cl.notes) {
          const base = cl.start + n.t - off;
          let k = Math.max(Math.ceil((cl.start - base) / clen - 1e-9), Math.ceil((b0 - base) / clen - 1e-9));
          for (; ; k++) {
            const pos = base + k * clen;
            if (pos >= b1 || pos >= ce) break;
            if (pos < b0 || pos < cl.start) continue;
            const d = Math.min(n.d, ce - pos, (opt.until ?? 1e9) - pos);
            if (d <= 0) continue;
            const when = b2t(pos);
            if (when < c.currentTime - 0.01) continue;
            const cvn = clipVol(c, s, cl); let out = cvn;
            if (cl.fi || cl.fo) { // a note inside a fade gets its own gain that follows the fade while it rings
              const [fi, fo] = fadeLens(cl), x0 = pos - cl.start, x1 = x0 + d;
              if (x0 < fi || x1 > cl.len - fo) {
                const fg = c.createGain(), tt = x => Math.max(b2t(cl.start + x), c.currentTime); fg.connect(cvn); out = fg;
                fg.gain.setValueAtTime(fadeAt(cl, x0), tt(x0));
                for (const x of [fi, cl.len - fo].filter(x => x > x0 && x < x1).sort((a, b) => a - b)) fg.gain.linearRampToValueAtTime(fadeAt(cl, x), tt(x));
                fg.gain.linearRampToValueAtTime(fadeAt(cl, x1), tt(x1));
              }
            }
            const v = ST.play(c, out, t.inst, n.p, n.v, Math.max(when, c.currentTime));
            const off2 = when + d * sp; v.stop(off2);
            s.voices.push({ v, end: off2 + 2 });
          }
        }
      }
    }
    if (opt.metro) for (let b = Math.ceil(b0 - 1e-9); b < b1; b++) { const sig = P.sig; click(c, opt.metroDest, b2t(b), ((b % sig) + sig) % sig === 0); }
  }

  // ---------------------------------------------------------------- transport
  const T = { playing: false, rec: false, hum: null, counting: false, pos: 0, a: null, prevA: null, sched: 0, timer: 0, fresh: false, countEnd: 0 };
  const b2t = b => T.a.t + (b - T.a.b) * spb();
  function curBeat() {
    if (!T.playing) return T.pos;
    const now = ctx.currentTime; const A = (T.prevA && now < T.a.t) ? T.prevA : T.a;
    return A.b + (now - A.t) / spb();
  }
  function play(mode) {
    ensureCtx(); syncStrips();
    if (T.playing) return;
    warmAll();
    let start = T.pos;
    const lead = 0.08;
    T.countEnd = start;
    T.counting = mode === 'rec' && P.count;
    if (T.counting) start -= P.sig;
    for (const s of strips.values()) if (s.auto) { s.auto.gain.cancelScheduledValues(0); s.auto.gain.setValueAtTime(1, ctx.currentTime); }
    T.a = { t: ctx.currentTime + lead, b: start }; T.prevA = null; T.sched = start; T.fresh = true; T.playing = true;
    document.body.classList.add('playing');
    tick(); T.timer = setInterval(tick, 25);
    requestAnimationFrame(frame);
  }
  function tick() {
    if (!T.playing) return;
    const horizon = ctx.currentTime + 0.14;
    const L = P.loop; const looping = L.on && L.e > L.s && !T.rec;
    let guard = 0;
    while (guard++ < 4) {
      const endB = T.a.b + (horizon - T.a.t) / spb();
      if (endB <= T.sched) break;
      const metro = P.metro || (T.counting && T.sched < T.countEnd);
      if (looping && T.sched < L.e && endB >= L.e) {
        scheduleRange(ctx, strips, T.sched, L.e, b2t, { fresh: T.fresh, until: L.e, metro, metroDest: ctx.destination });
        T.prevA = T.a; T.a = { t: b2t(L.e), b: L.s }; T.sched = L.s; T.fresh = true; continue;
      }
      const to = endB;
      if (T.counting && T.sched < T.countEnd && to > T.countEnd && !P.metro) {
        scheduleRange(ctx, strips, T.sched, T.countEnd, b2t, { fresh: T.fresh, metro: true, metroDest: ctx.destination });
        T.sched = T.countEnd; T.fresh = true; continue;
      }
      scheduleRange(ctx, strips, T.sched, to, b2t, { fresh: T.fresh, until: looping ? L.e : undefined, metro, metroDest: ctx.destination });
      T.sched = to; T.fresh = false;
    }
    // drop finished voices
    const now = ctx.currentTime;
    for (const s of strips.values()) { if (s.voices.length > 64) s.voices = s.voices.filter(x => x.end > now); }
    // song end
    if (!looping && !T.rec && curBeat() > songEnd() + 1 && songEnd() > 0) { stop(); T.pos = 0; drawPlayhead(); }
  }
  function stop() {
    if (!T.playing) return;
    const b = curBeat();
    T.playing = false; clearInterval(T.timer);
    const now = ctx.currentTime;
    for (const s of strips.values()) { for (const x of s.voices) x.v.kill ? x.v.kill(now) : x.v.stop(now); s.voices = []; for (const src of s.src) try { src.stop(now); } catch (e) {} s.src = []; if (s.auto) { s.auto.gain.cancelScheduledValues(0); s.auto.gain.setTargetAtTime(1, now, 0.02); } }
    if (T.rec) finishRec();
    T.pos = Math.max(0, b);
    document.body.classList.remove('playing');
    drawPlayhead(); updLcd();
  }
  function toggle() { T.playing ? stop() : play(); }
  function seek(b) { const was = T.playing; if (was) stop(); T.pos = Math.max(0, b); drawPlayhead(); updLcd(); if (was) play(); }
  function songEnd() { let e = 0; for (const t of P.tracks) for (const c of t.clips) e = Math.max(e, c.start + c.len); return e; }
  function frame() {
    drawPlayhead(); updLcd(); meters();
    if (UI.tab === 'notes' && UI.clip) drawRoll();
    if (T.playing) requestAnimationFrame(frame); else meters(true);
  }
  function updLcd() {
    const b = curBeat(), sig = P.sig, neg = b < 0;
    const bb = Math.max(0, b), bar = Math.floor(bb / sig) + 1, beat = Math.floor(bb % sig) + 1, six = Math.floor((bb % 1) * 4) + 1;
    $('#pos').textContent = neg ? 'count ' + Math.ceil(-b) : String(bar).padStart(3, '0') + '.' + beat + '.' + six;
    const s = bb * spb(); $('#ptime').textContent = Math.floor(s / 60) + ':' + (s % 60).toFixed(1).padStart(4, '0');
  }
  const lbufs = new WeakMap();
  function level(an) { let d = lbufs.get(an); if (!d) { d = new Float32Array(an.fftSize); lbufs.set(an, d); } an.getFloatTimeDomainData(d); let m = 0; for (let i = 0; i < d.length; i++) { const v = Math.abs(d[i]); if (v > m) m = v; } return m; }
  function meters(off) {
    if (!ctx) return;
    $('#mmL').style.setProperty('--m', off ? 0 : Math.min(1, level(master.aL)).toFixed(3));
    $('#mmR').style.setProperty('--m', off ? 0 : Math.min(1, level(master.aR)).toFixed(3));
    for (const [id, s] of strips) { const m = document.querySelector(`.tmeter[data-t="${id}"] i`); if (m) m.style.setProperty('--m', off ? 0 : Math.min(1, level(s.an) * 1.2).toFixed(3)); }
  }
  let warmed = new Set();
  function warmAll() {
    for (const t of P.tracks) { if (t.kind === 'audio') continue; const ps = new Set(); for (const c of t.clips) for (const n of c.notes || []) ps.add(n.p); const key = t.inst + [...ps].join(','); if (warmed.has(key)) continue; warmed.add(key); ST.warm(ctx, t.inst, ps); }
  }

  // ---------------------------------------------------------------- live play + recording
  const live = new Map();
  const R = { tid: null, kind: null, notes: [], stream: null, proc: null, chunks: [], t0: 0 };
  function noteOn(p, vel, key) {
    const t = track(UI.track); if (!t || t.kind === 'audio') return;
    ensureCtx(); syncStrips(); const s = strips.get(t.id); if (!s) return;
    if (live.has(key)) noteOff(key);
    const ps = chordOf(t, p);
    const vs = ps.map(x => ST.play(ctx, s.input, t.inst, x, vel, ctx.currentTime));
    live.set(key, { vs, ps, vel, b: T.playing ? curBeat() : null, tid: t.id });
    ps.forEach(x => kbLight(x, true));
    if (ps.length > 1) { const n = $('#k-chn'); if (n) n.textContent = chordName(ps); }
  }
  function noteOff(key) {
    const x = live.get(key); if (!x) return; live.delete(key);
    for (const v of x.vs) v.stop(ctx.currentTime); x.ps.forEach(p => kbLight(p, false));
    if (T.rec && R.kind === 'midi' && x.tid === R.tid && x.b != null) {
      let b = x.b; const e = curBeat();
      if (b < T.countEnd) { if (T.countEnd - b < 0.5) b = T.countEnd; else return; }
      for (const p of x.ps) R.notes.push({ p, t: b, d: Math.max(0.06, e - b), v: x.vel });
    }
  }
  // ---------------- mic: one shared input for recording and live monitoring
  // Monitoring sends the mic through the track's own strip, so you hear its effects live.
  // Recording always taps the dry mic, so the effects stay editable afterwards.
  const MIC = { stream: null, src: null, mono: null, meter: null, mon: null, monNode: null, dev: localStorage.getItem('st1-mic') || '', hot: 0, opening: null };
  const HP = '<svg viewBox="0 0 16 16" width="11" height="11" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M2.5 11V8a5.5 5.5 0 0 1 11 0v3"/><rect x="2" y="9.5" width="3" height="4.5" rx="1"/><rect x="11" y="9.5" width="3" height="4.5" rx="1"/></svg>';
  async function micOpen() {
    if (MIC.stream && MIC.stream.active) return true;
    if (MIC.opening) return MIC.opening;
    if (!navigator.mediaDevices?.getUserMedia) { toast('This browser can’t use the microphone here'); return false; }
    ensureCtx();
    MIC.opening = (async () => {
      const want = dev => ({ audio: Object.assign({ echoCancellation: false, noiseSuppression: false, autoGainControl: false, latency: { ideal: 0 }, channelCount: { ideal: 1 } }, dev ? { deviceId: { exact: dev } } : {}) });
      try { MIC.stream = await navigator.mediaDevices.getUserMedia(want(MIC.dev)); }
      catch (e) {
        if (MIC.dev) { try { MIC.stream = await navigator.mediaDevices.getUserMedia(want('')); MIC.dev = ''; } catch (e2) { MIC.stream = null; } }
        if (!MIC.stream) { toast('No microphone. Allow the mic in your browser to record.'); return false; }
      }
      MIC.src = ctx.createMediaStreamSource(MIC.stream);
      MIC.mono = ctx.createGain(); MIC.mono.channelCount = 1; MIC.mono.channelCountMode = 'explicit'; MIC.mono.channelInterpretation = 'speakers';
      MIC.meter = ctx.createAnalyser(); MIC.meter.fftSize = 1024;
      MIC.src.connect(MIC.mono); MIC.mono.connect(MIC.meter);
      MIC.stream.getAudioTracks()[0]?.addEventListener('ended', () => { setMonitor(null); toast('The microphone was disconnected'); });
      micLoop(); return true;
    })();
    const ok = await MIC.opening; MIC.opening = null; return ok;
  }
  function micClose(force) {
    if (!force && (MIC.mon || (T.rec && R.kind === 'audio'))) return;
    try { MIC.src && MIC.src.disconnect(); MIC.mono && MIC.mono.disconnect(); } catch (e) {}
    MIC.stream && MIC.stream.getTracks().forEach(x => x.stop());
    MIC.stream = MIC.src = MIC.mono = MIC.meter = null; cancelAnimationFrame(micRaf); if (!T.playing) requestAnimationFrame(() => meters(true));
    if (UI.tab === 'sound') renderSound();
  }
  function micLatency() {
    if (!ctx) return 0;
    const st = MIC.stream?.getAudioTracks()[0]?.getSettings?.() || {};
    return ((ctx.baseLatency || 0) + (ctx.outputLatency || 0) + (st.latency || 0)) * 1000;
  }
  async function setMonitor(id) {
    if (MIC.monNode) { const n = MIC.monNode; MIC.monNode = null; try { n.gain.setTargetAtTime(0, ctx.currentTime, 0.01); setTimeout(() => { try { n.disconnect(); } catch (e) {} }, 80); } catch (e) {} }
    const was = MIC.mon; MIC.mon = null;
    if (id && track(id)) {
      if (!(await micOpen())) { monUi(); return; }
      syncStrips(); const s = strips.get(id); if (!s) { monUi(); return; }
      const g = ctx.createGain(); g.gain.setValueAtTime(0, ctx.currentTime); g.gain.setTargetAtTime(1, ctx.currentTime, 0.02);
      MIC.mono.connect(g); g.connect(s.input); MIC.monNode = g; MIC.mon = id; MIC.hot = 0;
      toast('You’ll hear yourself with this track’s effects. Use headphones, speakers will squeal.');
    } else { micClose(); if (was && !id) toast('Monitor off'); }
    monUi();
  }
  function monUi() {
    document.querySelectorAll('.head').forEach(h => { const b = h.querySelector('.hbtn.i'); if (b) b.classList.toggle('on', MIC.mon === h.dataset.t); });
    if (UI.tab === 'sound') renderSound();
  }
  const MIC_PRE = ['', 'Clean vocal', 'Pop vocal', 'Rap vocal', 'Warm vocal', 'Doubled', 'Slapback', 'Cathedral', 'Space echo', 'Dreamy', 'Radio voice', 'Telephone', 'Megaphone', 'Robot', 'Haunted', 'Underwater', 'Lo-fi tape', 'Crunch amp', 'Tame Impala vocal'];
  const preOn = (t, n) => n === '' ? !t.fx.length : !!FX_PRE[n] && t.fx.length === FX_PRE[n].length && FX_PRE[n].every(([k, p], i) => t.fx[i].type === k && Object.entries(p).every(([a, v]) => t.fx[i].p[a] === v));
  let micRaf = 0;
  function micLoop() {
    cancelAnimationFrame(micRaf);
    const step = () => {
      if (!MIC.meter) return;
      const lv = level(MIC.meter);
      // feedback guard: a sustained, near-full-scale input while monitoring is almost always speakers feeding back
      if (MIC.mon) { MIC.hot = lv > 0.92 ? MIC.hot + 1 : Math.max(0, MIC.hot - 2); if (MIC.hot > 45) { setMonitor(null); toast('That sounded like feedback, so I turned the monitor off. Put headphones on and try again.'); } }
      const m = document.getElementById('micm'); if (m) { m.style.setProperty('--m', Math.min(1, lv * 1.1).toFixed(3)); m.classList.toggle('clip', lv > 0.98); }
      if (!T.playing) meters();
      micRaf = requestAnimationFrame(step);
    };
    micRaf = requestAnimationFrame(step);
  }
  async function micDevices() {
    try { return (await navigator.mediaDevices.enumerateDevices()).filter(d => d.kind === 'audioinput'); } catch (e) { return []; }
  }
  async function renderMicPanel(box, t) {
    const on = MIC.mon === t.id, open = !!(MIC.stream && MIC.stream.active);
    const fx = t.fx.filter(f => f.on).map(f => ST.FX[f.type]?.name || f.type);
    box.innerHTML = `<div class="micp">
      <div class="display micd">
        <div class="mrow"><div class="tabk"><span class="led ${on ? 'on' : ''}"></span><button class="k ${on ? 'orange' : 'grey'}" id="mic-mon">${HP} ${on ? 'monitor on' : 'hear myself'}</button></div>
          <div class="mlv"><label>mic level</label><span id="micm" class="mmeter"><i></i></span></div></div>
        <div class="mrow"><label for="mic-dev">input</label><select id="mic-dev"><option value="">default mic</option></select></div>
        <div><label>try a sound, live</label><div class="mpre">${MIC_PRE.map(n => `<button class="chip ${preOn(t, n) ? 'on' : ''}" data-pre="${esc(n)}">${esc(n === '' ? 'Dry' : n)}</button>`).join('')}</div></div>
        <p class="mnote">${on ? `Live through ${fx.length ? esc(fx.join(' → ')) : 'no effects yet'}${open ? ` · delay about ${Math.round(micLatency())} ms` : ''}` : open ? 'Mic is on. Press hear myself to listen through this track’s effects.' : 'Press hear myself to listen to your mic live, with this track’s effects.'}</p>
      </div>
      <div class="minfo">
        <p><b>Use headphones.</b> With speakers the mic hears itself and squeals. If that happens the monitor switches itself off.</p>
        <p><b>Wired is best.</b> Bluetooth headphones add a delay you can hear (often 150 ms or more).</p>
        <p><b>Recordings stay clean.</b> You hear the effects while you sing, but the take is saved dry, so you can still change the effects afterwards.</p>
        <p><button class="k grey sm" id="mic-fx">edit effects</button></p>
      </div></div>`;
    const sel = box.querySelector('#mic-dev');
    for (const d of await micDevices()) if (d.deviceId && d.deviceId !== 'default') { const o = document.createElement('option'); o.value = d.deviceId; o.textContent = d.label || 'Microphone ' + (sel.options.length); sel.appendChild(o); }
    sel.value = [...sel.options].some(o => o.value === MIC.dev) ? MIC.dev : '';
    sel.onchange = async () => { MIC.dev = sel.value; localStorage.setItem('st1-mic', MIC.dev); const m = MIC.mon; if (MIC.stream) { await setMonitor(null); micClose(true); } if (m) setMonitor(m); else renderSound(); };
    box.querySelector('#mic-mon').onclick = () => setMonitor(on ? null : t.id);
    box.querySelector('#mic-fx').onclick = () => setTab('fx');
    box.querySelector('.mpre').onclick = e => {
      const b = e.target.closest('[data-pre]'); if (!b) return; const n = b.dataset.pre;
      t.fx = []; if (n) for (const [k, p] of FX_PRE[n]) addFx(t, k, p);
      syncStrips(); commit(); renderSound(); if (!on) toast((n || 'Dry') + ' on ' + t.name + '. Press hear myself to try it live.');
    };
  }
  async function record() {
    if (T.rec) { stop(); return; }
    if (T.playing) stop();
    let t = P.tracks.find(t => t.arm) || track(UI.track);
    if (!t) { toast('Add a track first'); return; }
    ensureCtx();
    R.tid = t.id; R.kind = t.kind === 'audio' ? 'audio' : 'midi'; R.notes = []; R.chunks = [];
    if (R.kind === 'audio') {
      if (!(await micOpen())) return;
      const proc = ctx.createScriptProcessor(4096, 1, 1), z = ctx.createGain(); z.gain.value = 0;
      proc.onaudioprocess = e => { if (!T.rec) return; const ib = e.inputBuffer; R.chunks.push({ t: e.playbackTime - ib.length / ctx.sampleRate, l: ib.getChannelData(0).slice(), r: null }); };
      MIC.mono.connect(proc); proc.connect(z); z.connect(ctx.destination); R.proc = proc; R.src = MIC.mono; // dry mic, before any effects
    }
    T.rec = true; document.body.classList.add('recording');
    play('rec');
    R.t0 = b2t(T.countEnd);
  }
  function finishRec() {
    T.rec = false; document.body.classList.remove('recording');
    const t = track(R.tid); const sig = P.sig;
    for (const k of [...live.keys()]) noteOff(k);
    if (R.kind === 'midi' && t && R.notes.length) {
      const s0 = Math.floor(Math.min(...R.notes.map(n => n.t)) / sig) * sig, e0 = Math.max(s0 + sig, Math.ceil(Math.max(...R.notes.map(n => n.t + n.d)) / sig) * sig);
      const c = { id: uid(), start: s0, len: e0 - s0, clen: e0 - s0, off: 0, name: 'Recording', notes: R.notes.map(n => ({ p: n.p, t: +(n.t - s0).toFixed(4), d: +n.d.toFixed(4), v: +n.v.toFixed(2) })) };
      t.clips.push(c); fixOverlaps(t, c); UI.clip = c.id; UI.sel = new Set([c.id]);
      commit(); renderArrange(); openEditor(); toast(R.notes.length + ' notes recorded');
    }
    if (R.kind === 'audio') {
      try { R.src && R.src.disconnect(R.proc); R.proc.disconnect(); } catch (e) {}
      micClose(); // keeps the mic open while monitoring
      const ch = R.chunks; R.chunks = [];
      if (t && ch.length) {
        const sr = ctx.sampleRate, total = ch.reduce((a, c) => a + c.l.length, 0);
        let skip = Math.round((R.t0 - ch[0].t) * sr); if (skip < 0) skip = 0;
        const n = total - skip;
        if (n > sr * 0.2) {
          const buf = ctx.createBuffer(2, n, sr), L = buf.getChannelData(0), Rr = buf.getChannelData(1); let i = 0;
          for (const c of ch) for (let j = 0; j < c.l.length; j++, i++) { if (i < skip) continue; L[i - skip] = c.l[j]; Rr[i - skip] = c.r ? c.r[j] : c.l[j]; }
          addAudioClip(t, buf, T.countEnd, 'Recording');
        }
      }
    }
  }
  function addAudioClip(t, buf, at, name) {
    const id = uid(); audio.set(id, buf); makePeaks(id); saveAudio(id, buf);
    const len = buf.duration / spb();
    const c = { id: uid(), start: at, len, audio: id, dur: buf.duration, off: 0, name, gain: 1 };
    t.clips.push(c); fixOverlaps(t, c); UI.sel = new Set([c.id]); UI.clip = c.id;
    extendBars(); commit(); renderArrange(); syncDock();
  }
  // a clip dropped on another one cuts the one underneath
  function fixOverlaps(t, c) {
    const s = c.start, e = c.start + c.len; const out = [];
    for (const o of t.clips) {
      if (o === c) { out.push(o); continue; }
      const os = o.start, oe = o.start + o.len;
      if (oe <= s || os >= e) { out.push(o); continue; }
      if (os < s) { const a = Object.assign({}, o, { len: s - os }); out.push(a); }
      if (oe > e) { const b = JSON.parse(JSON.stringify(o)); b.id = uid(); b.off = (o.off || 0) + (e - os); b.start = e; b.len = oe - e; out.push(b); }
    }
    t.clips = out;
  }
  function extendBars() { const need = Math.ceil(songEnd() / P.sig) + 16; if (need > P.bars) P.bars = need; }

  // ---------------------------------------------------------------- arrange view
  const snap = (b, unit = UI.snap) => unit ? Math.round(b / unit) * unit : b;
  const beatW = () => UI.ppb, barW = () => UI.ppb * P.sig;
  function setGrid() {
    const a = $('#arr'); const tw = P.bars * barW();
    a.style.setProperty('--tw', tw + 'px');
    const bw = barW(), qw = beatW();
    const lines = qw >= 10 ? `linear-gradient(90deg, #262628 1px, transparent 1px), linear-gradient(90deg, #1b1b1c 1px, transparent 1px)` : `linear-gradient(90deg, #262628 1px, transparent 1px)`;
    a.style.setProperty('--gridimg', lines);
    a.style.setProperty('--gridsz', qw >= 10 ? `${bw}px 100%, ${qw}px 100%` : `${bw * (bw < 30 ? 4 : 1)}px 100%`);
  }
  function renderArrange() {
    setGrid();
    const rows = $('#rows'); rows.innerHTML = '';
    P.tracks.forEach((t, i) => {
      const row = el('div', 'row'); row.dataset.t = t.id;
      const h = el('div', 'head' + (UI.track === t.id ? ' sel' : '')); h.dataset.t = t.id; h.style.setProperty('--c', t.color);
      const kindI = t.kind === 'audio' ? 'mic · audio' : instName(t.inst);
      h.innerHTML = `<div class="col"></div><div class="hb">
        <div class="hr1"><span class="tn" title="Double-click to rename">${esc(t.name)}</span><button class="more" data-a="more" title="Track menu">⋯</button></div>
        <button class="ti" data-a="inst" title="Change sound">${esc(kindI)}</button>
        <div class="hr3"><button class="hbtn m ${t.mute ? 'on' : ''}" data-a="mute" title="Mute">M</button><button class="hbtn s ${t.solo ? 'on' : ''}" data-a="solo" title="Solo">S</button><button class="hbtn r ${t.arm ? 'on' : ''}" data-a="arm" title="Arm for recording">●</button>${t.kind === 'audio' ? `<button class="hbtn i ${MIC.mon === t.id ? 'on' : ''}" data-a="mon" title="Hear yourself live with this track’s effects (use headphones)">${HP}</button>` : ''}
          <input type="range" min="0" max="1.2" step="0.01" value="${t.vol}" data-a="vol" title="Volume" aria-label="Volume"><span class="pan" data-a="pan" title="Pan (drag up or down, double-click centre)" style="--a:${t.pan * 135}deg"></span><span class="tmeter" data-t="${t.id}"><i></i></span></div></div>`;
      const lane = el('div', 'lane' + (UI.track === t.id ? ' sel' : '')); lane.dataset.t = t.id;
      for (const c of t.clips) lane.appendChild(clipEl(t, c));
      if (t.showAuto || (t.auto && t.auto.length)) lane.appendChild(autoEl(t));
      row.append(h, lane); rows.appendChild(row);
    });
    $('#dropzone').querySelector('span').innerHTML = P.tracks.length ? 'Drop a loop here for a new track, or <button id="b-add2">add a track</button>' : '<b style="color:var(--g-ink);font-weight:400">An empty song.</b>&nbsp; Add a track, or drag a loop in from the right.&nbsp; <button id="b-add2">add a track</button>';
    drawRuler(); drawPlayhead();
  }
  function clipEl(t, c) {
    const d = el('div', 'clip' + (UI.sel.has(c.id) ? ' sel' : '')); d.dataset.c = c.id;
    d.style.left = c.start * beatW() + 'px'; d.style.width = Math.max(4, c.len * beatW()) + 'px'; d.style.setProperty('--c', t.color);
    d.innerHTML = `<span class="cn">${cnHtml(t, c)}</span><canvas></canvas><span class="fade i"></span><span class="fade o"></span><span class="eh l" data-h="l"></span><span class="eh r" data-h="r"></span><span class="fh i" data-f="fi" title="Drag to fade in · double-click to remove"></span><span class="fh o" data-f="fo" title="Drag to fade out · double-click to remove"></span>`;
    fadeCss(d, c);
    requestAnimationFrame(() => drawClip(d, t, c));
    return d;
  }
  function drawClip(d, t, c) {
    const cv = d.querySelector('canvas'); if (!cv) return;
    const w = Math.min(4000, Math.max(4, c.len * beatW())), h = RH - 8 - 15, dpr = Math.min(2, devicePixelRatio || 1);
    cv.width = w * dpr; cv.height = h * dpr; cv.style.width = w + 'px';
    const g = cv.getContext('2d'); g.scale(dpr, dpr); const sx = w / (c.len * beatW()) * beatW();
    g.fillStyle = 'rgba(0,0,0,.72)';
    if (c.audio) {
      const pk = peaks.get(c.audio); if (!pk) return; const per = 200 * spb(); // peaks per beat
      const mid = h / 2;
      g.beginPath();
      for (let x = 0; x < w; x++) { const b = (c.off || 0) + x / sx; const i = Math.floor(b * per) * 2; if (i >= pk.length) break; const cg = Math.min(c.gain ?? 1, 2), lo = Math.max(-1, pk[i] * cg), hi = Math.min(1, pk[i + 1] * cg); g.rect(x, mid - hi * mid * 0.95, 1, Math.max(1, (hi - lo) * mid * 0.95)); }
      g.fill(); return;
    }
    const notes = c.notes; const clen = c.clen || c.len;
    if (!notes.length) { g.fillStyle = 'rgba(0,0,0,.35)'; g.font = '9px IBM Plex Mono, monospace'; g.fillText('empty · double-click', 6, h / 2 + 3); }
    else {
      let lo = 127, hi = 0; for (const n of notes) { lo = Math.min(lo, n.p); hi = Math.max(hi, n.p); }
      const drum = t.kind === 'drums';
      let rowsP = null;
      if (drum) { rowsP = [...new Set(notes.map(n => n.p))].sort((a, b) => a - b); }
      const span = drum ? rowsP.length : Math.max(8, hi - lo + 1), nh = Math.max(1.5, Math.min(5, (h - 6) / span));
      const y = p => drum ? h - 3 - (rowsP.indexOf(p) + 1) * ((h - 6) / span) : h - 3 - (p - lo + 1) * ((h - 6) / span) - ((h - 6) - span * ((h - 6) / span)) / 2;
      const off = c.off || 0;
      const firstK = Math.floor(off / clen) - 1;
      for (let k = firstK; ; k++) {
        const o = k * clen - off; if (o >= c.len) break;
        for (const n of notes) { const x0 = (o + n.t), x1 = Math.min(c.len, x0 + n.d); if (x1 <= 0 || x0 >= c.len) continue; g.fillRect(Math.max(0, x0) * sx, y(n.p), Math.max(1.5, (x1 - Math.max(0, x0)) * sx - 1), nh); }
      }
    }
    if (clen < c.len) { g.fillStyle = 'rgba(0,0,0,.28)'; for (let b = clen - (c.off || 0) % clen; b < c.len; b += clen) if (b > 0.01) g.fillRect(b * sx, 0, 1, h); }
  }
  const dbTxt = g => { if (g <= 0.001) return 'muted'; const db = 20 * Math.log10(g); return Math.abs(db) < 0.05 ? '0 dB' : (db > 0 ? '+' : '−') + Math.abs(db).toFixed(1) + ' dB'; };
  function cnHtml(t, c) { const g = c.gain ?? 1; return esc(c.name || t.name) + (Math.abs(g - 1) > 0.004 ? `<em>${dbTxt(g)}</em>` : ''); }
  function fadeCss(d, c) { const [fi, fo] = fadeLens(c), W = beatW(); d.style.setProperty('--fi', fi * W + 'px'); d.style.setProperty('--fo', fo * W + 'px'); d.classList.toggle('faded', fi > 0 || fo > 0); }
  function redrawClip(id) { const [t, c] = clipOf(id); const d = document.querySelector(`.clip[data-c="${id}"]`); if (t && d) { d.querySelector('.cn').innerHTML = cnHtml(t, c); drawClip(d, t, c); } }
  function drawRuler() {
    const cv = $('#ruler'), w = P.bars * barW(), dpr = Math.min(2, devicePixelRatio || 1), h = 34;
    const vis = Math.min(w, 16000);
    cv.width = vis * dpr; cv.height = h * dpr; cv.style.width = vis + 'px';
    const g = cv.getContext('2d'); g.scale(dpr, dpr); g.clearRect(0, 0, vis, h);
    const L = P.loop;
    if (L.e > L.s) { g.fillStyle = L.on ? 'rgba(255,90,31,.32)' : 'rgba(255,255,255,.08)'; g.fillRect(L.s * beatW(), 0, (L.e - L.s) * beatW(), 11); g.fillStyle = L.on ? '#ff5a1f' : '#555'; g.fillRect(L.s * beatW(), 0, 2, 11); g.fillRect(L.e * beatW() - 2, 0, 2, 11); const lw = (L.e - L.s) * beatW(); if (lw > 54) { g.font = '400 8.5px "IBM Plex Mono", monospace'; g.textBaseline = 'middle'; g.fillStyle = L.on ? '#fff' : '#8d8d8a'; const tx = lenName(L.e - L.s); if (g.measureText(tx).width < lw - 10) g.fillText(tx, L.s * beatW() + 6, 6); } }
    g.font = '400 10px "IBM Plex Mono", monospace'; g.textBaseline = 'middle';
    const step = barW() < 22 ? 8 : barW() < 44 ? 4 : barW() < 80 ? 2 : 1;
    for (let b = 0; b < P.bars; b++) {
      const x = b * barW();
      g.fillStyle = b % step === 0 ? '#5a5a58' : '#2e2e30'; g.fillRect(x, b % step === 0 ? 14 : 24, 1, h);
      if (b % step === 0) { g.fillStyle = '#8d8d8a'; g.fillText(String(b + 1), x + 4, 21); }
      if (beatW() >= 10) for (let q = 1; q < P.sig; q++) { g.fillStyle = '#29292b'; g.fillRect(x + q * beatW(), 28, 1, 6); }
    }
    g.fillStyle = '#5a5a58'; g.fillRect(0, 11, vis, 1);
  }
  function drawPlayhead() {
    const ph = $('#ph'); const b = Math.max(0, curBeat());
    ph.style.transform = `translateX(${b * beatW()}px)`;
    if (T.playing && b >= 0) { // follow
      const a = $('#arr'), x = b * beatW(), hw = a.querySelector('.corner').offsetWidth, view = a.clientWidth - hw;
      if (x > a.scrollLeft + view - 40 || x < a.scrollLeft) a.scrollLeft = Math.max(0, x - 40);
    }
  }
  function zoom(f) {
    const a = $('#arr'), hw = a.querySelector('.corner').offsetWidth; const centerB = (a.scrollLeft + (a.clientWidth - hw) / 2) / UI.ppb;
    UI.ppb = clamp(UI.ppb * f, 5, 200); renderArrange();
    a.scrollLeft = centerB * UI.ppb - (a.clientWidth - hw) / 2;
    try { localStorage.setItem('st1-zoom', UI.ppb); } catch (e) {}
  }

  // ---------------------------------------------------------------- selection
  function selectTrack(id) {
    if (UI.track === id) return;
    UI.track = id;
    document.querySelectorAll('.head, .lane').forEach(e => e.classList.toggle('sel', e.dataset.t === id));
    syncDock();
  }
  function selectClip(id, add) {
    if (!add) UI.sel.clear(); if (id) UI.sel.add(id);
    UI.clip = id || null;
    document.querySelectorAll('.clip').forEach(e => e.classList.toggle('sel', UI.sel.has(e.dataset.c)));
    if (id) { const [t] = clipOf(id); if (t) selectTrack(t.id); }
    if (UI.tab === 'notes') drawRoll(true);
    syncRollTools();
  }

  // ---------------------------------------------------------------- arrange interactions
  function laneAt(clientY) { for (const l of document.querySelectorAll('.lane')) { const r = l.getBoundingClientRect(); if (clientY >= r.top && clientY < r.bottom) return l; } return null; }
  function beatAtX(clientX) { const lr = $('#rulerwrap').getBoundingClientRect(); return (clientX - lr.left) / beatW(); }
  function compatible(t, c) { return c.audio ? t.kind === 'audio' : t.kind !== 'audio'; }
  function bindArrange() {
    const rows = $('#rows');
    rows.addEventListener('pointerdown', e => {
      const head = e.target.closest('.head');
      if (head) return headDown(e, head);
      const lane = e.target.closest('.lane'); if (!lane) return;
      hideMenu();
      if (e.target.closest('.autol') && e.button === 0) return autoDown(e, track(lane.dataset.t), lane);
      if (e.target.dataset?.f && e.button === 0) return fadeDrag(e, e.target.closest('.clip'), e.target.dataset.f);
      const cd = e.target.closest('.clip');
      if (e.button === 2) { if (cd) { if (!UI.sel.has(cd.dataset.c)) selectClip(cd.dataset.c); clipMenu(e); } return; }
      if (!cd) { selectTrack(lane.dataset.t); selectClip(null); seek(snap(beatAtX(e.clientX))); return; }
      clipDrag(e, cd);
    });
    rows.addEventListener('dblclick', e => {
      const lane = e.target.closest('.lane'); if (!lane) return;
      if (e.target.dataset?.f) { const [, c] = clipOf(e.target.closest('.clip').dataset.c); c[e.target.dataset.f] = 0; commit(); fadeCss(e.target.closest('.clip'), c); return; }
      if (e.target.closest('.autol')) { const ai = e.target.closest('[data-ai]'); if (ai) { const t = track(lane.dataset.t); t.auto.splice(+ai.dataset.ai, 1); commit(); renderAuto(t); } return; }
      if (Date.now() - (UI.autoT || 0) < 700) return;
      const cd = e.target.closest('.clip');
      if (cd) { selectClip(cd.dataset.c); openEditor(); return; }
      const t = track(lane.dataset.t); if (!t || t.kind === 'audio') return;
      const b = Math.floor(beatAtX(e.clientX) / P.sig) * P.sig;
      const c = { id: uid(), start: b, len: P.sig, clen: P.sig, off: 0, name: '', notes: [] };
      t.clips.push(c); fixOverlaps(t, c); extendBars(); commit(); renderArrange(); selectClip(c.id); openEditor();
    });
    rows.addEventListener('contextmenu', e => { if (e.target.closest('.lane')) e.preventDefault(); const ai = e.target.closest('.autol [data-ai]'); if (ai) { const t = track(e.target.closest('.lane').dataset.t); t.auto.splice(+ai.dataset.ai, 1); commit(); renderAuto(t); } });
    rows.addEventListener('input', e => { if (e.target.dataset.a === 'vol') { const t = track(e.target.closest('.head').dataset.t); t.vol = +e.target.value; syncStrips(); } });
    rows.addEventListener('change', e => { if (e.target.dataset.a === 'vol') commit(); });
    rows.addEventListener('dblclick', e => {
      const tn = e.target.closest('.tn'); if (!tn || tn.tagName === 'INPUT') return;
      const t = track(tn.closest('.head').dataset.t); renameTrack(t, tn);
    });
    // ruler: top strip = loop range, rest = seek + scrub
    $('#rulerwrap').addEventListener('pointerdown', e => {
      if (e.button === 2) return;
      const r = $('#rulerwrap').getBoundingClientRect(); const y = e.clientY - r.top; const b0 = beatAtX(e.clientX);
      e.currentTarget.setPointerCapture(e.pointerId);
      if (y < 12) {
        const L = P.loop; const near = Math.abs(b0 - L.s) * beatW() < 6 ? 's' : Math.abs(b0 - L.e) * beatW() < 6 ? 'e' : null;
        const inside = !near && L.e > L.s && b0 > L.s && b0 < L.e;
        const startB = snap(b0, UI.snap || 1), len0 = L.e - L.s;
        const mv = ev => {
          const b = snap(beatAtX(ev.clientX), UI.snap || 1);
          if (near === 's') L.s = Math.min(b, L.e - 1); else if (near === 'e') L.e = Math.max(b, L.s + 1);
          else if (inside) { const d = b - startB; L.s = Math.max(0, snap(L.s0 + d, UI.snap || 1)); L.e = L.s + len0; }
          else { L.s = Math.max(0, Math.min(startB, b)); L.e = Math.max(startB, b); }
          L.on = L.e > L.s; drawRuler(); updLoop();
        };
        L.s0 = L.s;
        const up = () => { removeEventListener('pointermove', mv); removeEventListener('pointerup', up); delete L.s0; if (L.e - L.s < 0.25) { L.on = false; } commit(); drawRuler(); updLoop(); };
        addEventListener('pointermove', mv); addEventListener('pointerup', up);
        if (!near && !inside) { L.s = startB; L.e = startB; }
        return;
      }
      seek(Math.max(0, snap(b0)));
      const mv = ev => { T.pos = Math.max(0, snap(beatAtX(ev.clientX))); if (!T.playing) { drawPlayhead(); updLcd(); } };
      const up = () => { removeEventListener('pointermove', mv); removeEventListener('pointerup', up); if (T.playing) seek(T.pos); };
      addEventListener('pointermove', mv); addEventListener('pointerup', up);
    });
    // drag & drop audio files on the arrange window
    const arr = $('#arr');
    arr.addEventListener('dragover', e => { if ([...e.dataTransfer.types].includes('Files')) { e.preventDefault(); } });
    arr.addEventListener('drop', e => { if (!e.dataTransfer.files.length) return; e.preventDefault(); const lane = laneAt(e.clientY); importFiles(e.dataTransfer.files, lane ? track(lane.dataset.t) : null, Math.max(0, snap(beatAtX(e.clientX), P.sig))); });
    arr.addEventListener('wheel', e => { if (e.ctrlKey || e.metaKey) { e.preventDefault(); zoom(e.deltaY < 0 ? 1.15 : 1 / 1.15); } }, { passive: false });
  }
  function clipDrag(e, cd) {
    const id = cd.dataset.c; const mode = e.target.dataset.h || 'move';
    if (!UI.sel.has(id)) selectClip(id, e.shiftKey); else { UI.clip = id; const [t] = clipOf(id); selectTrack(t.id); if (UI.tab === 'notes') drawRoll(true); syncRollTools(); }
    const copy = e.altKey;
    const x0 = e.clientX, lanes = [...document.querySelectorAll('.lane')], li0 = lanes.indexOf(cd.closest('.lane'));
    const items = [...UI.sel].map(cid => { const [t, c] = clipOf(cid); const d = document.querySelector(`.clip[data-c="${cid}"]`); return { t, c, d, s: c.start, len: c.len, off: c.off || 0, ti: P.tracks.indexOf(t) }; }).filter(x => x.c);
    const main = items.find(x => x.c.id === id);
    let moved = false, dRow = 0, dB = 0;
    cd.setPointerCapture(e.pointerId);
    const unit = UI.snap || 0.0625;
    const mv = ev => {
      const dx = (ev.clientX - x0) / beatW();
      if (!moved && Math.abs(ev.clientX - x0) < 3 && Math.abs(ev.clientY - e.clientY) < 3) return;
      moved = true;
      if (mode === 'move') {
        dB = snap(main.s + dx, unit) - main.s; dB = Math.max(dB, -Math.min(...items.map(x => x.s)));
        const l = laneAt(ev.clientY); const li = l ? lanes.indexOf(l) : li0; dRow = li - li0;
        dRow = clamp(dRow, -Math.min(...items.map(x => x.ti)), P.tracks.length - 1 - Math.max(...items.map(x => x.ti)));
        if (items.some(x => !compatible(P.tracks[x.ti + dRow], x.c))) dRow = 0;
        for (const x of items) { x.d.style.left = (x.s + dB) * beatW() + 'px'; const tl = lanes[x.ti + dRow]; if (tl && x.d.parentNode !== tl) tl.appendChild(x.d); }
      } else if (mode === 'r') {
        for (const x of items) {
          let L = snap(x.s + x.len + dx, unit) - x.s; L = Math.max(unit, L);
          if (x.c.audio) L = Math.min(L, (x.c.dur / spb()) - x.off);
          x.c.len = L; x.d.style.width = L * beatW() + 'px'; drawClip(x.d, x.t, x.c);
        }
      } else if (mode === 'l') {
        for (const x of items) {
          let ns = snap(x.s + dx, unit); ns = Math.min(ns, x.s + x.len - unit); ns = Math.max(0, ns);
          if (x.c.audio) ns = Math.max(ns, x.s - x.off);
          x.c.start = ns; x.c.len = x.s + x.len - ns; x.c.off = x.off + (ns - x.s);
          x.d.style.left = ns * beatW() + 'px'; x.d.style.width = x.c.len * beatW() + 'px'; drawClip(x.d, x.t, x.c);
        }
      }
    };
    const up = () => {
      cd.removeEventListener('pointermove', mv); cd.removeEventListener('pointerup', up);
      if (!moved) return;
      if (mode === 'move' && (dB || dRow)) {
        const newSel = new Set();
        for (const x of items) {
          const to = P.tracks[x.ti + dRow];
          let c = x.c;
          if (copy) { c = JSON.parse(JSON.stringify(x.c)); c.id = uid(); } else x.t.clips = x.t.clips.filter(o => o !== x.c);
          c.start = x.s + dB; to.clips.push(c); fixOverlaps(to, c); newSel.add(c.id);
        }
        UI.sel = newSel; UI.clip = [...newSel][items.indexOf(main)] || [...newSel][0];
      } else if (mode !== 'move') for (const x of items) fixOverlaps(x.t, x.c);
      extendBars(); commit(); renderArrange(); if (UI.tab === 'notes') drawRoll(true); syncRollTools();
    };
    cd.addEventListener('pointermove', mv); cd.addEventListener('pointerup', up);
  }
  function headDown(e, head) {
    const t = track(head.dataset.t); const a = e.target.closest('[data-a]')?.dataset.a;
    selectTrack(t.id);
    if (a === 'mute' || a === 'solo' || a === 'arm') {
      if (a === 'arm') { const v = !t.arm; P.tracks.forEach(x => x.arm = false); t.arm = v; } else t[a] = !t[a];
      syncStrips(); commit(); document.querySelectorAll('.head').forEach(h => { const x = track(h.dataset.t); h.querySelector('.hbtn.m').classList.toggle('on', x.mute); h.querySelector('.hbtn.s').classList.toggle('on', x.solo); h.querySelector('.hbtn.r').classList.toggle('on', x.arm); });
      e.preventDefault(); return;
    }
    if (a === 'mon') { setMonitor(MIC.mon === t.id ? null : t.id); e.preventDefault(); return; }
    if (a === 'inst') { setTab('sound'); return; }
    if (a === 'more') { trackMenu(e, t); return; }
    if (a === 'pan') {
      const kn = e.target, y0 = e.clientY, p0 = t.pan; kn.setPointerCapture(e.pointerId);
      const mv = ev => { t.pan = clamp(+(p0 + (y0 - ev.clientY) / 80).toFixed(2), -1, 1); if (Math.abs(t.pan) < 0.04) t.pan = 0; kn.style.setProperty('--a', t.pan * 135 + 'deg'); kn.title = 'Pan ' + (t.pan === 0 ? 'centre' : (t.pan < 0 ? 'L ' : 'R ') + Math.round(Math.abs(t.pan) * 100)); syncStrips(); };
      const up = () => { kn.removeEventListener('pointermove', mv); kn.removeEventListener('pointerup', up); commit(); };
      kn.addEventListener('pointermove', mv); kn.addEventListener('pointerup', up);
      kn.ondblclick = () => { t.pan = 0; kn.style.setProperty('--a', '0deg'); syncStrips(); commit(); };
      e.preventDefault(); return;
    }
    if (e.button === 2) { e.preventDefault(); trackMenu(e, t); }
  }
  function renameTrack(t, tn) {
    const inp = el('input', 'tn'); inp.value = t.name; tn.replaceWith(inp); inp.focus(); inp.select();
    const done = ok => { if (ok && inp.value.trim()) { t.name = inp.value.trim().slice(0, 40); commit(); } renderArrange(); syncDock(); };
    inp.onkeydown = ev => { ev.stopPropagation(); if (ev.key === 'Enter') inp.blur(); if (ev.key === 'Escape') { inp.onblur = null; done(false); } };
    inp.onblur = () => done(true);
  }
  const plural = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');
  function lenName(v) { const sig = P.sig, b = Math.floor(v / sig + 1e-6), r = +(v - b * sig).toFixed(3); return [b ? plural(b, 'bar') : '', r > 1e-3 ? plural(r, 'beat') : ''].filter(Boolean).join(' ') || '0 beats'; }
  function setLoop(s, e, keep) { // keep = live preview while typing, no undo step
    const L = P.loop; L.s = Math.max(0, +s.toFixed(4)); L.e = Math.max(L.s + 0.25, +e.toFixed(4)); L.on = true;
    const need = Math.ceil(L.e / P.sig) + 4; if (need > P.bars) { P.bars = need; renderArrange(); }
    if (T.playing && (curBeat() >= L.e || curBeat() < L.s)) seek(L.s);
    if (!keep) commit(); updLoop(); drawRuler();
  }
  function loopMenu(x, y) {
    const L = P.loop, sig = P.sig, has = L.e > L.s, cur = has ? L.e - L.s : 0;
    const start = has ? L.s : Math.floor(T.pos / sig) * sig;
    const sel = [...UI.sel].map(id => { for (const t of P.tracks) { const c = t.clips.find(c => c.id === id); if (c) return c; } }).filter(Boolean);
    const end = songEnd();
    const pick = n => [plural(n, 'bar'), () => setLoop(start, start + n * sig), false, Math.abs(cur - n * sig) < 1e-6 ? 'on' : ''];
    const sb = Math.floor(start / sig), sbeat = +(start - sb * sig).toFixed(3), lb = Math.floor(cur / sig + 1e-6), lr = +(cur - lb * sig).toFixed(3);
    showMenu(x, y, [
      ['mh', 'loop length'],
      ...[1, 2, 4, 8, 16].map(pick),
      ['mh', 'custom'],
      ['html', `<div class="mlg"><label>start</label><span>bar</span><input type="number" data-l="bar" min="1" step="1" value="${sb + 1}" aria-label="start bar"><span>beat</span><input type="number" data-l="beat" min="1" max="${sig + 0.75}" step="0.25" value="${sbeat + 1}" aria-label="start beat">
        <label>length</label><span>bars</span><input type="number" data-l="bars" min="0" step="1" value="${has ? lb : 4}" aria-label="length in bars"><span>beats</span><input type="number" data-l="beats" min="0" max="${sig - 0.25}" step="0.25" value="${has ? lr : 0}" aria-label="extra beats">
</div><small>Type any length, or drag in the top strip of the ruler.</small>`, row => {
        const v = k => +row.querySelector(`[data-l=${k}]`).value || 0;
        const apply = keep => {
          const s0 = (Math.max(1, v('bar')) - 1) * sig + clamp(v('beat') - 1, 0, sig - 0.25), len = Math.max(0, v('bars')) * sig + clamp(v('beats'), 0, sig - 0.25); if (len < 0.25) return;
          setLoop(s0, s0 + len, keep);
          for (const b of $('#menu').querySelectorAll('button')) { const m = /^(\d+) bars?$/.exec(b.textContent); if (m) b.classList.toggle('on', Math.abs(+m[1] * sig - len) < 1e-6); if (/^Turn loop/.test(b.textContent)) b.firstChild.nodeValue = 'Turn loop off'; }
        };
        row.querySelectorAll('input').forEach(i => { i.oninput = () => apply(true); i.onchange = () => apply(false); i.onkeydown = e => { e.stopPropagation(); if (e.key === 'Enter') { apply(false); hideMenu(); } if (e.key === 'Escape') hideMenu(); }; });
      }, 'mloop'],
      ['hr'],
      ['Loop the selected region' + (sel.length > 1 ? 's' : ''), () => { const s0 = Math.min(...sel.map(c => c.start)), e0 = Math.max(...sel.map(c => c.start + c.len)); setLoop(s0, e0); }, !sel.length],
      ['Loop the whole song', () => setLoop(0, Math.max(sig, Math.ceil(end / sig) * sig)), end <= 0],
      ['hr'],
      [L.on ? 'Turn loop off' : 'Turn loop on', () => $('#t-loop').click(), false, '', 'L'],
    ]);
  }
  function updLoop() { $('#loop-led').classList.toggle('on', P.loop.on); $('#t-loop').classList.toggle('on', P.loop.on); }

  // clip + track operations
  function delSel() {
    if (!UI.sel.size) return;
    for (const t of P.tracks) t.clips = t.clips.filter(c => !UI.sel.has(c.id));
    UI.sel.clear(); UI.clip = null; commit(); renderArrange(); syncDock();
  }
  function dupSel() {
    if (!UI.sel.size) return; const ns = new Set();
    const items = [...UI.sel].map(id => clipOf(id)).filter(x => x[1]);
    const s0 = Math.min(...items.map(x => x[1].start)), e0 = Math.max(...items.map(x => x[1].start + x[1].len)); const shift = Math.ceil((e0 - s0) / P.sig - 1e-6) * P.sig || P.sig;
    for (const [t, c] of items) { const n = JSON.parse(JSON.stringify(c)); n.id = uid(); n.start = c.start + shift; t.clips.push(n); fixOverlaps(t, n); ns.add(n.id); }
    UI.sel = ns; UI.clip = [...ns][0]; extendBars(); commit(); renderArrange(); syncDock();
  }
  function splitAt(b) {
    let did = 0; const ns = new Set();
    const targets = UI.sel.size ? [...UI.sel].map(id => clipOf(id)) : P.tracks.flatMap(t => t.clips.map(c => [t, c]));
    for (const [t, c] of targets) {
      if (!c || b <= c.start + 0.01 || b >= c.start + c.len - 0.01) continue;
      const r = JSON.parse(JSON.stringify(c)); r.id = uid(); r.start = b; r.len = c.start + c.len - b; r.off = (c.off || 0) + (b - c.start);
      c.len = b - c.start; r.fi = 0; c.fo = 0; t.clips.push(r); ns.add(r.id); did++;
    }
    if (did) { UI.sel = ns; commit(); renderArrange(); toast('Split ' + did + (did > 1 ? ' regions' : ' region')); } else toast('Put the playhead over a region to split it');
  }
  // merge a looped region into plain notes so you can edit every repeat
  function unloop(t, c) {
    const notes = []; const clen = c.clen || c.len, off = c.off || 0;
    for (let k = Math.floor(off / clen) - 1; ; k++) { const o = k * clen - off; if (o >= c.len) break; for (const n of c.notes) { const s = o + n.t; if (s < 0 || s >= c.len) continue; notes.push({ p: n.p, t: +s.toFixed(4), d: Math.min(n.d, c.len - s), v: n.v }); } }
    c.notes = notes; c.clen = c.len; c.off = 0;
  }
  const clipboard = { items: [] };
  function copySel() { const items = [...UI.sel].map(id => clipOf(id)).filter(x => x[1]); if (!items.length) return; const s0 = Math.min(...items.map(x => x[1].start)); clipboard.items = items.map(([t, c]) => ({ ti: P.tracks.indexOf(t), c: JSON.parse(JSON.stringify(c)), rel: c.start - s0 })); toast('Copied'); }
  function paste() {
    if (!clipboard.items.length) return; const at = snap(T.playing ? curBeat() : T.pos, UI.snap || 1); const ns = new Set();
    const selT = track(UI.track); const t0 = Math.min(...clipboard.items.map(x => x.ti)); const shiftT = selT ? P.tracks.indexOf(selT) - t0 : 0;
    for (const x of clipboard.items) { let t = P.tracks[x.ti + shiftT] || P.tracks[x.ti]; if (!t || !compatible(t, x.c)) t = P.tracks[x.ti]; if (!t) continue; const c = JSON.parse(JSON.stringify(x.c)); c.id = uid(); c.start = at + x.rel; t.clips.push(c); fixOverlaps(t, c); ns.add(c.id); }
    UI.sel = ns; extendBars(); commit(); renderArrange();
  }
  function addTrack(kind, inst, name) {
    const n = P.tracks.length;
    const t = { id: uid(), name: name || (kind === 'audio' ? 'Voice' : kind === 'drums' ? 'Drums' : instName(inst)), kind, inst: kind === 'audio' ? null : inst, color: COLORS[n % COLORS.length], vol: 0.8, pan: 0, mute: false, solo: false, arm: false, fx: [], clips: [] };
    if (kind === 'audio') t.fx = [{ id: uid(), type: 'compressor', on: true, p: ST.fxDefaults('compressor') }, { id: uid(), type: 'reverb', on: true, p: Object.assign(ST.fxDefaults('reverb'), { size: 'Studio', mix: 0.18 }) }];
    P.tracks.push(t); UI.track = t.id; return t;
  }
  // ---------------- fades on regions
  function fadeDrag(e, cd, which) {
    const [t, c] = clipOf(cd.dataset.c); if (!c) return; e.preventDefault(); e.stopPropagation();
    if (!UI.sel.has(c.id)) selectClip(c.id);
    cd = document.querySelector(`.clip[data-c="${c.id}"]`) || cd; const h = cd.querySelector(`[data-f="${which}"]`) || e.target;
    h.setPointerCapture(e.pointerId); const r0 = cd.getBoundingClientRect(), W = beatW(); cd.classList.add('fading');
    const mv = ev => {
      const x = which === 'fi' ? (ev.clientX - r0.left) / W : (r0.right - ev.clientX) / W;
      const other = which === 'fi' ? (c.fo || 0) : (c.fi || 0);
      c[which] = clamp(ev.altKey ? x : Math.round(x * 4) / 4, 0, Math.max(0, c.len - other));
      fadeCss(cd, c); showGhost(ev, c[which] ? (which === 'fi' ? 'fade in ' : 'fade out ') + fmtBeats(c[which]) : 'no fade');
    };
    const up = () => { h.removeEventListener('pointermove', mv); h.removeEventListener('pointerup', up); cd.classList.remove('fading'); hideGhost(); commit(); };
    h.addEventListener('pointermove', mv); h.addEventListener('pointerup', up);
  }
  function quickFade(which) {
    for (const id of UI.sel) { const [, c] = clipOf(id); if (!c) continue; if (!which) { c.fi = 0; c.fo = 0; continue; } const other = which === 'fi' ? (c.fo || 0) : (c.fi || 0); c[which] = Math.max(0, Math.min(P.sig, c.len / 2, c.len - other)); }
    commit(); renderArrange(); toast(which ? 'Faded. Drag the little square on the top corner to make it longer or shorter.' : 'Fades removed');
  }
  const fmtBeats = b => { const bars = Math.floor(b / P.sig + 1e-6), beats = +(b - bars * P.sig).toFixed(2); return (bars ? bars + (bars > 1 ? ' bars' : ' bar') : '') + (beats ? (bars ? ' ' : '') + beats + (beats === 1 ? ' beat' : ' beats') : '') || '0'; };
  function showGhost(ev, text) { const g = $('#ghost'); g.textContent = text; g.hidden = false; g.classList.add('tip'); g.style.left = ev.clientX + 14 + 'px'; g.style.top = ev.clientY - 26 + 'px'; }
  function hideGhost() { const g = $('#ghost'); g.hidden = true; g.classList.remove('tip'); }

  // ---------------- volume line per track
  const AUTO_PAD = 7;
  function autoEl(t) { const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'autol' + (t.showAuto ? ' edit' : '')); svg.dataset.t = t.id; drawAuto(svg, t); return svg; }
  function renderAuto(t) { const lane = document.querySelector(`.lane[data-t="${t.id}"]`); if (!lane) return; let svg = lane.querySelector('.autol'); if (!svg) { svg = autoEl(t); lane.appendChild(svg); } else drawAuto(svg, t); }
  function drawAuto(svg, t) {
    const W = beatW(), H = RH - 1, w = Math.max(P.bars * P.sig, songEnd() + 64) * W, Y = v => AUTO_PAD + (1 - v) * (H - 2 * AUTO_PAD);
    const A = t.auto && t.auto.length ? t.auto : [{ b: 0, v: 1 }];
    const pts = [[0, Y(A[0].v)], ...A.map(p => [p.b * W, Y(p.v)]), [w, Y(A[A.length - 1].v)]].map(([x, y]) => x.toFixed(1) + ',' + y.toFixed(1)).join(' ');
    svg.setAttribute('width', w); svg.setAttribute('height', H);
    svg.innerHTML = `<polygon class="af" points="0,${H} ${pts} ${w},${H}"/><polyline class="al" points="${pts}"/>` + (t.showAuto ? `<polyline class="ah" points="${pts}"/>` + (t.auto || []).map((p, i) => `<circle class="ap" data-ai="${i}" cx="${(p.b * W).toFixed(1)}" cy="${Y(p.v).toFixed(1)}" r="4.5"><title>${Math.round(p.v * 100)}%</title></circle>`).join('') : '');
  }
  function autoDown(e, t, lane) {
    if (!t.showAuto) return; e.preventDefault(); e.stopPropagation(); selectTrack(t.id);
    t.auto ||= []; const W = beatW(), H = RH - 1, r = lane.getBoundingClientRect();
    const toV = cy => clamp(1 - (cy - r.top - AUTO_PAD) / (H - 2 * AUTO_PAD), 0, 1);
    const toB = cx => Math.max(0, (cx - r.left) / W);
    let i; const ai = e.target.closest('[data-ai]');
    if (ai) i = +ai.dataset.ai;
    else { const b = snap(toB(e.clientX), (UI.snap || 1) / 4); const p = { b, v: +envAt(t.auto, b).toFixed(3) }; t.auto.push(p); t.auto.sort((a, z) => a.b - z.b); i = t.auto.indexOf(p); drawAuto(lane.querySelector('.autol'), t); }
    const p = t.auto[i], b0 = p.b, x0 = e.clientX, y0 = e.clientY; let moved = false; UI.autoT = Date.now();
    const mv = ev => {
      if (!moved && Math.abs(ev.clientX - x0) + Math.abs(ev.clientY - y0) < 3) return; moved = true;
      const lo = i > 0 ? t.auto[i - 1].b : 0, hi = i < t.auto.length - 1 ? t.auto[i + 1].b : 1e9;
      p.b = clamp(ev.shiftKey ? b0 : snap(toB(ev.clientX), (UI.snap || 1) / 4), lo, hi); p.v = +toV(ev.clientY).toFixed(3);
      drawAuto(lane.querySelector('.autol'), t); showGhost(ev, Math.round(p.v * 100) + '%' + (p.v > 0 ? ' · ' + (20 * Math.log10(p.v)).toFixed(1) + ' dB' : ' · silent'));
    };
    const up = () => { removeEventListener('pointermove', mv); removeEventListener('pointerup', up); hideGhost(); UI.autoT = Date.now(); commit(); };
    addEventListener('pointermove', mv); addEventListener('pointerup', up);
  }
  function fadeOutEnd(t) {
    const end = Math.max(...t.clips.map(c => c.start + c.len)), len = Math.min(2 * P.sig, end), s0 = end - len;
    t.auto = (t.auto || []).filter(p => p.b < s0 - 1e-6);
    t.auto.push({ b: s0, v: +envAt(t.auto, s0).toFixed(3) }, { b: end, v: 0 }); t.auto.sort((a, z) => a.b - z.b);
    t.showAuto = true; commit(); renderArrange(); toast('Fades out over the last 2 bars. Drag the points to change it.');
  }
  function trackMenu(e, t) {
    const i = P.tracks.indexOf(t);
    showMenu(e.clientX, e.clientY, [
      ['Rename', () => { const tn = document.querySelector(`.head[data-t="${t.id}"] .tn`); renameTrack(t, tn); }],
      ['Duplicate track', () => { const n = JSON.parse(JSON.stringify(t)); n.id = uid(); n.name = t.name + ' copy'; n.arm = false; n.clips.forEach(c => c.id = uid()); n.fx.forEach(f => f.id = uid()); P.tracks.splice(i + 1, 0, n); commit(); syncAll(); }],
      ['Move up', () => { if (i > 0) { P.tracks.splice(i - 1, 0, P.tracks.splice(i, 1)[0]); commit(); renderArrange(); } }, i === 0],
      ['Move down', () => { if (i < P.tracks.length - 1) { P.tracks.splice(i + 1, 0, P.tracks.splice(i, 1)[0]); commit(); renderArrange(); } }, i === P.tracks.length - 1],
      ['hr'],
      ['mh', 'volume line'],
      [t.showAuto ? 'Hide volume line' : 'Show volume line', () => { t.showAuto = !t.showAuto; commit(); renderArrange(); if (t.showAuto) toast('Click the line to add a point, drag points up or down. Double-click a point to remove it.'); }],
      ['Fade out the end', () => fadeOutEnd(t), !t.clips.length],
      ['Clear volume line', () => { t.auto = []; commit(); renderArrange(); toast('Volume line cleared'); }, !(t.auto && t.auto.length)],
      ['hr'],
      ['mh', 'colour'],
      ['colors', t],
      ['hr'],
      ['Delete track', () => { P.tracks.splice(i, 1); if (UI.track === t.id) UI.track = P.tracks[Math.max(0, i - 1)]?.id || null; UI.sel.clear(); UI.clip = null; commit(); syncAll(); }, false, 'danger']
    ]);
  }
  function clipMenu(e) {
    const one = UI.sel.size === 1 ? clipOf([...UI.sel][0]) : [null, null];
    const [t, c] = one;
    const sel = [...UI.sel].map(id => clipOf(id)).filter(([x]) => x), v0 = sel.length ? (sel[0][1].gain ?? 1) : 1;
    const volFmt = v => Math.round(v * 100) + '% · ' + dbTxt(v);
    const volIn = v => { for (const [x, cl] of sel) { setClipGain(cl, v); const d = document.querySelector(`.clip[data-c="${cl.id}"]`); if (d) { d.querySelector('.cn').innerHTML = cnHtml(x, cl); if (cl.audio) drawClip(d, x, cl); } } };
    showMenu(e.clientX, e.clientY, [
      ['slider', sel.length > 1 ? 'volume · ' + sel.length + ' regions' : 'region volume', v0, volIn, () => commit(), volFmt],
      ['hr'],
      ['Edit notes', () => openEditor(), !c || !!c.audio, '', 'Dbl-click'],
      ['Split at playhead', () => splitAt(T.playing ? curBeat() : T.pos), false, '', 'S'],
      ['Duplicate', dupSel, false, '', 'Ctrl+D'],
      ['Copy', copySel, false, '', 'Ctrl+C'],
      ['Make repeats editable', () => { unloop(t, c); commit(); renderArrange(); drawRoll(true); syncRollTools(); }, !c || !!c.audio || (c.clen || c.len) >= c.len],
      ['Rename region', () => { const n = prompt('Region name', c.name || ''); if (n != null) { c.name = n.slice(0, 40); commit(); redrawClip(c.id); } }, !c],
      ['hr'],
      ['Fade in', () => quickFade('fi'), false, '', 'drag ◤'],
      ['Fade out', () => quickFade('fo'), false, '', 'drag ◥'],
      ['Remove fades', () => quickFade(null), ![...UI.sel].some(id => { const [, x] = clipOf(id); return x && (x.fi || x.fo); })],
      ['hr'],
      ['Delete', delSel, false, 'danger', 'Del']
    ]);
  }

  // ---------------------------------------------------------------- piano roll
  const PR = { sx: 0, sy: -1, ppb: 64, sel: new Set(), drag: null, lastLen: 0.5, band: null, hover: null, forClip: null };
  const TOP = 18, VH = 46;
  const gridV = () => +$('#ngrid').value;
  function rollGeom(t) {
    const drum = t.kind === 'drums';
    return drum ? { drum, KW: 104, rh: 20, rows: ST.DRUMS.map(d => d.p), nrows: ST.DRUMS.length } : { drum, KW: 52, rh: 12, rows: null, nrows: 128 };
  }
  const rowOf = (G, p) => G.drum ? G.rows.indexOf(p) : 127 - p;
  const pOfRow = (G, r) => G.drum ? G.rows[r] : 127 - r;
  function curClip() { if (!UI.clip) return [null, null]; const [t, c] = clipOf(UI.clip); if (!c || c.audio) return [null, null]; return [t, c]; }
  function drawRoll(full) {
    const box = $('#roll'), cv = $('#rollc'), [t, c] = curClip();
    $('#rollempty').hidden = !!c;
    if (!c) return;
    const w = box.clientWidth, h = box.clientHeight; if (!w || !h) return;
    const dpr = Math.min(2, devicePixelRatio || 1);
    if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
    const G = rollGeom(t), g = cv.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const gridH = h - TOP - VH;
    if (PR.forClip !== c.id) {
      PR.forClip = c.id; PR.sel.clear(); PR.sx = 0;
      const clen = c.clen || c.len; PR.ppb = clamp((w - G.KW - 20) / Math.max(4, clen), 14, 160);
      if (G.drum) PR.sy = 0; else { const ps = c.notes.map(n => n.p); const mid = ps.length ? (Math.max(...ps) + Math.min(...ps)) / 2 : 60; PR.sy = clamp(rowOf(G, Math.round(mid)) * G.rh - gridH / 2, 0, 128 * G.rh - gridH); }
    }
    PR.sy = clamp(PR.sy, 0, Math.max(0, G.nrows * G.rh - gridH));
    const X = b => G.KW + (b - PR.sx) * PR.ppb, Y = r => TOP + r * G.rh - PR.sy;
    const clen = c.clen || c.len, showLen = Math.max(clen, c.len), sig = P.sig, grid = gridV();
    g.fillStyle = '#0b0b0c'; g.fillRect(0, 0, w, h);
    // rows
    const r0 = Math.max(0, Math.floor(PR.sy / G.rh)), r1 = Math.min(G.nrows, Math.ceil((PR.sy + gridH) / G.rh) + 1);
    const AN = (!G.drum && UI.fits) ? analysis(t.id) : null;
    g.save(); g.beginPath(); g.rect(G.KW, TOP, w - G.KW, gridH); g.clip();
    for (let r = r0; r < r1; r++) {
      const p = pOfRow(G, r), y = Y(r);
      const black = !G.drum && [1, 3, 6, 8, 10].includes(p % 12);
      const inScale = !G.drum && ST.SCALES[(AN ? AN.mode : P.mode) === 'major' ? 'major' : 'minor'].includes(((p - (AN ? AN.key : P.key)) % 12 + 12) % 12);
      g.fillStyle = black ? '#0e0e0f' : (r % 2 && G.drum) ? '#141415' : '#121213'; g.fillRect(G.KW, y, w, G.rh);
      if (inScale && !black) { g.fillStyle = 'rgba(255,255,255,.012)'; g.fillRect(G.KW, y, w, G.rh); }
      g.fillStyle = (!G.drum && p % 12 === 0) ? '#2a2a2c' : '#18181a'; g.fillRect(G.KW, y + G.rh - 1, w, 1);
    }
    // beats + grid
    const b0 = Math.max(0, Math.floor(PR.sx)), b1 = PR.sx + (w - G.KW) / PR.ppb;
    if (AN && AN.bars.length) { // notes that fit the rest of the song glow
      const absStart = c.start - (c.off || 0);
      for (let bb = Math.floor(PR.sx / sig) * sig; bb < Math.min(b1, showLen); bb += sig) {
        // past the end of the other parts, the chords carry on as a loop (most songs repeat their progression)
        const i = Math.floor((absStart + bb) / sig), n = AN.bars.length; let ch = AN.bars[i]; const rep = !ch; if (rep) ch = AN.bars[((i % n) + n) % n]; if (!ch) continue;
        const x0 = X(bb), x1 = X(Math.min(bb + sig, showLen));
        for (let r = r0; r < r1; r++) { const pc = ((pOfRow(G, r) % 12) + 12) % 12; if (!ch.pcs.includes(pc)) continue; g.fillStyle = pc === ch.root ? 'rgba(255,90,31,.30)' : 'rgba(255,90,31,.19)'; g.fillRect(x0 + 1, Y(r) + 1, x1 - x0 - 2, G.rh - 2); }
        g.fillStyle = rep ? 'rgba(255,106,51,.45)' : 'rgba(255,106,51,.75)'; g.font = '400 9px "IBM Plex Mono", monospace'; g.textBaseline = 'top'; g.fillText(ch.label, x0 + 4, TOP + 3);
      }
    } else if (AN) { // nothing with notes to listen to yet: light up the notes of the song's key instead
      const sc = ST.SCALES[AN.mode === 'major' ? 'major' : 'minor'].map(x => (x + AN.key) % 12), x0 = X(Math.max(0, PR.sx)), x1 = X(Math.min(b1, showLen));
      if (x1 > x0) for (let r = r0; r < r1; r++) { const pc = ((pOfRow(G, r) % 12) + 12) % 12; if (!sc.includes(pc)) continue; g.fillStyle = pc === AN.key ? 'rgba(255,90,31,.24)' : 'rgba(255,90,31,.12)'; g.fillRect(x0, Y(r) + 1, x1 - x0, G.rh - 2); }
      g.fillStyle = 'rgba(255,106,51,.75)'; g.font = '400 9px "IBM Plex Mono", monospace'; g.textBaseline = 'top'; g.fillText(keyName(AN.key, AN.mode) + ' · notes in the key', X(Math.max(0, Math.floor(PR.sx))) + 4, TOP + 3);
    }
    if (grid * PR.ppb >= 6) for (let b = Math.floor(PR.sx / grid) * grid; b < b1; b += grid) { g.fillStyle = '#19191b'; g.fillRect(Math.round(X(b)), TOP, 1, gridH); }
    for (let b = b0; b < b1; b++) { g.fillStyle = b % sig === 0 ? '#3a3a3c' : '#242426'; g.fillRect(Math.round(X(b)), TOP, 1, gridH); }
    // past the loop part
    if (showLen > clen || true) { g.fillStyle = 'rgba(0,0,0,.55)'; g.fillRect(X(clen), TOP, w, gridH); }
    // ghost repeats
    if (c.len > clen) { g.fillStyle = 'rgba(255,255,255,.08)'; for (let k = 1; k * clen < c.len; k++) for (const n of c.notes) { const s = n.t + k * clen; if (s >= c.len) continue; const r = rowOf(G, n.p); if (r < 0) continue; g.fillRect(X(s), Y(r) + 1, Math.max(2, n.d * PR.ppb - 1), G.rh - 2); } }
    // notes
    const col = t.color;
    for (const n of c.notes) {
      const r = rowOf(G, n.p); if (r < r0 - 1 || r > r1 || r < 0) continue;
      const x = X(n.t), y = Y(r), nw = Math.max(3, n.d * PR.ppb - 1);
      const sel = PR.sel.has(n);
      g.fillStyle = sel ? '#ffffff' : col; g.globalAlpha = 0.45 + n.v * 0.55; g.fillRect(x, y + 1, nw, G.rh - 2); g.globalAlpha = 1;
      g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(x + nw - 2, y + 1, 2, G.rh - 2);
      if (sel) { g.strokeStyle = col; g.lineWidth = 1; g.strokeRect(x + 0.5, y + 1.5, nw - 1, G.rh - 3); }
    }
    if (PR.band) { const B = PR.band; g.fillStyle = 'rgba(255,90,31,.12)'; g.strokeStyle = '#ff5a1f'; const x = Math.min(B.x0, B.x1), y = Math.min(B.y0, B.y1); g.fillRect(x, y, Math.abs(B.x1 - B.x0), Math.abs(B.y1 - B.y0)); g.strokeRect(x + .5, y + .5, Math.abs(B.x1 - B.x0), Math.abs(B.y1 - B.y0)); }
    // playhead
    const rel = curBeat() - c.start;
    if ((T.playing || T.pos > 0) && rel >= 0 && rel < c.len) { const ct = ((rel + (c.off || 0)) % clen + clen) % clen; g.fillStyle = '#ff5a1f'; g.fillRect(X(ct), TOP, 1.5, gridH); }
    g.restore();
    // keys
    g.save(); g.beginPath(); g.rect(0, TOP, G.KW, gridH); g.clip();
    for (let r = r0; r < r1; r++) {
      const p = pOfRow(G, r), y = Y(r);
      if (G.drum) { g.fillStyle = r % 2 ? '#1a1a1b' : '#1d1d1f'; g.fillRect(0, y, G.KW, G.rh); g.fillStyle = PR.hover === p ? '#ff5a1f' : '#b9b9b5'; g.font = '400 10.5px Inter, sans-serif'; g.textBaseline = 'middle'; g.fillText(ST.DRUMS[r].n, 10, y + G.rh / 2); g.fillStyle = '#000'; g.fillRect(0, y + G.rh - 1, G.KW, 1); continue; }
      const black = [1, 3, 6, 8, 10].includes(p % 12);
      g.fillStyle = PR.hover === p ? '#ff5a1f' : black ? '#1a1a1a' : '#e6e5e0'; g.fillRect(0, y, black ? G.KW * 0.62 : G.KW, G.rh);
      if (!black) { g.fillStyle = '#b9b9b5'; g.fillRect(0, y + G.rh - 1, G.KW, 1); }
      if (p % 12 === 0) { g.fillStyle = '#555'; g.font = '400 9px "IBM Plex Mono", monospace'; g.textBaseline = 'middle'; g.fillText(NOTE(p), G.KW - 26, y + G.rh / 2); }
    }
    g.restore();
    // top ruler
    g.fillStyle = '#111112'; g.fillRect(0, 0, w, TOP); g.fillStyle = '#2a2a2c'; g.fillRect(0, TOP - 1, w, 1);
    g.font = '400 9.5px "IBM Plex Mono", monospace'; g.textBaseline = 'middle';
    for (let b = b0; b < b1; b++) if (b % sig === 0) { g.fillStyle = b < clen ? '#8d8d8a' : '#4a4a48'; g.fillText(String(b / sig + 1), X(b) + 4, TOP / 2); g.fillRect(X(b), 4, 1, TOP - 4); }
    g.fillStyle = '#ff5a1f'; g.fillRect(X(clen) - 1, 0, 2, TOP);
    g.fillStyle = '#111112'; g.fillRect(0, 0, G.KW, TOP); g.fillStyle = '#6d6d6a'; g.fillText(G.drum ? 'drums' : 'notes', 8, TOP / 2);
    // velocity lane
    const vy = h - VH; g.fillStyle = '#0e0e0f'; g.fillRect(0, vy, w, VH); g.fillStyle = '#2a2a2c'; g.fillRect(0, vy, w, 1);
    g.fillStyle = '#6d6d6a'; g.fillText('velocity', 8, vy + 12);
    g.save(); g.beginPath(); g.rect(G.KW, vy, w - G.KW, VH); g.clip();
    for (const n of c.notes) { const x = X(n.t), hh = (VH - 8) * n.v; g.fillStyle = PR.sel.has(n) ? '#fff' : col; g.fillRect(x, h - 3 - hh, 3, hh); g.fillRect(x, h - 3 - hh, 8, 2); }
    g.restore();
  }
  let rollRaf = 0; const reqRoll = () => { if (!rollRaf) rollRaf = requestAnimationFrame(() => { rollRaf = 0; drawRoll(); }); };
  function previewNote(t, p, v = 0.8) { ensureCtx(); syncStrips(); const s = strips.get(t.id); if (!s) return; const vo = ST.play(ctx, s.input, t.inst, p, v, ctx.currentTime); vo.stop(ctx.currentTime + 0.25); }
  function bindRoll() {
    const cv = $('#rollc');
    const pos = e => { const r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top, h: r.height, w: r.width }; };
    cv.addEventListener('contextmenu', e => e.preventDefault());
    cv.addEventListener('pointerdown', e => {
      const [t, c] = curClip(); if (!c) return; const G = rollGeom(t); const q = pos(e); const grid = gridV();
      const toB = x => PR.sx + (x - G.KW) / PR.ppb, toR = y => Math.floor((y - TOP + PR.sy) / G.rh);
      cv.setPointerCapture(e.pointerId); cv.focus();
      if (q.y < TOP) return;
      if (q.y > q.h - VH) { // velocity
        const set = ev => { const p = pos(ev); const v = clamp((q.h - 3 - p.y) / (VH - 8), 0.05, 1); const b = toB(p.x);
          const targets = PR.sel.size ? [...PR.sel].filter(n => Math.abs(n.t - b) * PR.ppb < 8) : c.notes.filter(n => Math.abs(n.t - b) * PR.ppb < 8);
          for (const n of targets) n.v = +v.toFixed(2); reqRoll(); };
        set(e); const mv = ev => set(ev); const up = () => { cv.removeEventListener('pointermove', mv); cv.removeEventListener('pointerup', up); commit(); redrawClip(c.id); };
        cv.addEventListener('pointermove', mv); cv.addEventListener('pointerup', up); return;
      }
      if (q.x < G.KW) { const p = pOfRow(G, toR(q.y)); if (p != null && p >= 0) { previewNote(t, p); PR.hover = p; reqRoll(); setTimeout(() => { PR.hover = null; reqRoll(); }, 200); } return; }
      const b = toB(q.x), r = toR(q.y), p = pOfRow(G, r);
      const hit = [...c.notes].reverse().find(n => rowOf(G, n.p) === r && b >= n.t && b <= n.t + n.d + 2 / PR.ppb);
      if (e.button === 2) { if (hit) { c.notes = c.notes.filter(n => n !== hit); PR.sel.delete(hit); commit(); reqRoll(); redrawClip(c.id); }
        const mv = ev => { const p2 = pos(ev); const bb = toB(p2.x), rr = toR(p2.y); const h2 = c.notes.find(n => rowOf(G, n.p) === rr && bb >= n.t && bb <= n.t + n.d); if (h2) { c.notes = c.notes.filter(n => n !== h2); reqRoll(); } };
        const up = () => { cv.removeEventListener('pointermove', mv); cv.removeEventListener('pointerup', up); commit(); redrawClip(c.id); };
        cv.addEventListener('pointermove', mv); cv.addEventListener('pointerup', up); return; }
      if (!hit && e.shiftKey) { PR.band = { x0: q.x, y0: q.y, x1: q.x, y1: q.y };
        const mv = ev => { const p2 = pos(ev); PR.band.x1 = p2.x; PR.band.y1 = p2.y; const B = PR.band; const ba = toB(Math.min(B.x0, B.x1)), bb = toB(Math.max(B.x0, B.x1)), ra = toR(Math.min(B.y0, B.y1)), rb = toR(Math.max(B.y0, B.y1)); PR.sel = new Set(c.notes.filter(n => { const rr = rowOf(G, n.p); return rr >= ra && rr <= rb && n.t + n.d > ba && n.t < bb; })); reqRoll(); };
        const up = () => { PR.band = null; cv.removeEventListener('pointermove', mv); cv.removeEventListener('pointerup', up); reqRoll(); };
        cv.addEventListener('pointermove', mv); cv.addEventListener('pointerup', up); return; }
      let mode, notes, made = null;
      if (hit) {
        if (e.shiftKey) { PR.sel.has(hit) ? PR.sel.delete(hit) : PR.sel.add(hit); reqRoll(); return; }
        if (!PR.sel.has(hit)) PR.sel = new Set([hit]);
        mode = (q.x > G.KW + (hit.t + hit.d - PR.sx) * PR.ppb - 7) ? 'len' : 'move';
        if (e.altKey && mode === 'move') { const copies = [...PR.sel].map(n => Object.assign({}, n)); c.notes.push(...copies); PR.sel = new Set(copies); }
        notes = [...PR.sel].map(n => ({ n, t: n.t, p: n.p, d: n.d }));
        previewNote(t, hit.p, hit.v);
      } else {
        if (p == null || p < 0) return;
        const st = Math.max(0, Math.floor(b / grid) * grid);
        if (st >= (c.clen || c.len)) return;
        const mades = chordOf(t, p).map(x => ({ p: x, t: +st.toFixed(4), d: G.drum ? Math.min(grid, 0.25) : PR.lastLen, v: 0.8 }));
        made = mades[0];
        c.notes.push(...mades); PR.sel = new Set(mades); mode = G.drum ? 'move' : 'len'; notes = mades.map(n => ({ n, t: n.t, p: n.p, d: n.d }));
        for (const n of mades) previewNote(t, n.p);
      }
      const hitN = hit || made; const b00 = b, r00 = r; let lastP = hitN.p;
      const mv = ev => {
        const p2 = pos(ev), db = toB(p2.x) - b00, dr = toR(p2.y) - r00;
        if (mode === 'move') {
          const sdb = Math.round(db / grid) * grid;
          for (const x of notes) {
            x.n.t = +clamp(x.t + sdb, 0, (c.clen || c.len) - 0.01).toFixed(4);
            if (G.drum) { const nr = clamp(rowOf(G, x.p) + dr, 0, G.nrows - 1); x.n.p = G.rows[nr]; } else x.n.p = clamp(x.p - dr, 0, 127);
          }
          if (hitN.p !== lastP) { lastP = hitN.p; previewNote(t, hitN.p, hitN.v); }
        } else { for (const x of notes) { x.n.d = +Math.max(grid / 2, Math.round((x.d + db) / grid) * grid || grid).toFixed(4); } }
        reqRoll();
      };
      const up = () => { cv.removeEventListener('pointermove', mv); cv.removeEventListener('pointerup', up); if (mode === 'len' || made) PR.lastLen = hitN.d; commit(); redrawClip(c.id); reqRoll(); };
      cv.addEventListener('pointermove', mv); cv.addEventListener('pointerup', up);
    });
    cv.addEventListener('pointermove', e => { if (e.buttons) return; const [t, c] = curClip(); if (!c) return; const G = rollGeom(t); const q = pos(e); const b = PR.sx + (q.x - G.KW) / PR.ppb, r = Math.floor((q.y - TOP + PR.sy) / G.rh);
      const hit = q.y > TOP && q.y < q.h - VH && q.x > G.KW && c.notes.find(n => rowOf(G, n.p) === r && b >= n.t && b <= n.t + n.d);
      cv.style.cursor = q.y >= q.h - VH ? 'ns-resize' : q.x < G.KW ? 'pointer' : hit ? ((G.KW + (hit.t + hit.d - PR.sx) * PR.ppb) - q.x < 7 ? 'ew-resize' : 'grab') : 'crosshair'; });
    cv.addEventListener('wheel', e => {
      e.preventDefault(); const [t, c] = curClip(); if (!c) return; const G = rollGeom(t);
      if (e.ctrlKey || e.metaKey) { const q = pos(e); const b = PR.sx + (q.x - G.KW) / PR.ppb; PR.ppb = clamp(PR.ppb * (e.deltaY < 0 ? 1.15 : 1 / 1.15), 8, 400); PR.sx = Math.max(0, b - (q.x - G.KW) / PR.ppb); }
      else if (e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) PR.sx = Math.max(0, PR.sx + (e.deltaX || e.deltaY) / PR.ppb);
      else PR.sy += e.deltaY;
      reqRoll();
    }, { passive: false });
    cv.tabIndex = 0;
    new ResizeObserver(() => reqRoll()).observe($('#roll'));
    const withSel = fn => { const [t, c] = curClip(); if (!c) return; const S = PR.sel.size ? [...PR.sel] : c.notes; fn(S, c, t); commit(); reqRoll(); redrawClip(c.id); };
    $('#n-quant').onclick = () => withSel(S => { const g = gridV(); for (const n of S) { n.t = +(Math.round(n.t / g) * g).toFixed(4); n.d = +Math.max(g, Math.round(n.d / g) * g).toFixed(4); } toast('Quantized ' + S.length + ' notes'); });
    const tr = d => withSel((S, c, t) => { if (t.kind === 'drums') return; for (const n of S) n.p = clamp(n.p + d, 0, 127); });
    $('#n-up').onclick = () => tr(1); $('#n-down').onclick = () => tr(-1); $('#n-oct-u').onclick = () => tr(12); $('#n-oct-d').onclick = () => tr(-12);
    $('#n-del').onclick = () => { const [t, c] = curClip(); if (!c || !PR.sel.size) return toast('Select notes first (click, or shift-drag a box)'); c.notes = c.notes.filter(n => !PR.sel.has(n)); PR.sel.clear(); commit(); reqRoll(); redrawClip(c.id); };
    $('#n-dup').onclick = () => { const [t, c] = curClip(); if (!c) return; const L = c.clen || c.len; c.notes.push(...c.notes.map(n => Object.assign({}, n, { t: n.t + L }))); c.clen = L * 2; if (c.len < c.clen) c.len = c.clen; extendBars(); commit(); renderArrange(); syncRollTools(); reqRoll(); };
    $('#nclen').onchange = e => { const [t, c] = curClip(); if (!c) return; if (e.target.value === 'custom') { syncRollTools(); return partLenModal(c); } setPartLen(c, +e.target.value); };
    function setPartLen(c, v) { c.clen = v; c.notes = c.notes.filter(n => n.t < v); for (const n of c.notes) n.d = Math.min(n.d, v - n.t); if (c.len < v) c.len = v; extendBars(); commit(); renderArrange(); syncRollTools(); reqRoll(); }
    function partLenModal(c) {
      const sig = P.sig, cur = c.clen || c.len, b = Math.floor(cur / sig + 1e-6), r = +(cur - b * sig).toFixed(3);
      modal(`<h2>Loop part length</h2><p>How long this part is before it repeats. Any length works, like 3 bars or 2 bars and 2 beats. Notes past the new end are cut (undo brings them back).</p>
        <div class="lenm"><label>bars</label><input type="number" min="0" max="256" step="1" data-l="bars" value="${b}"><label>+ beats</label><input type="number" min="0" max="${sig - 0.25}" step="0.25" data-l="beats" value="${r}"></div>
        <div class="mfoot"><button class="k orange" data-ok>set length</button><button class="k grey" data-close>cancel</button></div>`, m => {
        const go = () => { const v = clamp(Math.floor(+m.querySelector('[data-l=bars]').value || 0), 0, 256) * sig + clamp(+m.querySelector('[data-l=beats]').value || 0, 0, sig - 0.25); if (v < 0.25) return toast('Make it at least a quarter of a beat'); closeModal(); setPartLen(c, +v.toFixed(4)); toast('Loop part is now ' + lenName(v)); };
        m.querySelector('[data-ok]').onclick = go;
        m.querySelectorAll('input').forEach(i => { i.onkeydown = e => { e.stopPropagation(); if (e.key === 'Enter') go(); if (e.key === 'Escape') closeModal(); }; });
        const i0 = m.querySelector('input'); i0.focus(); i0.select();
      });
    }
    $('#ngrid').onchange = () => reqRoll();
    UI.fits = localStorage.getItem('st1-fits') !== '0'; $('#n-fits').classList.toggle('on', UI.fits);
    $('#n-fits').onclick = () => { UI.fits = !UI.fits; $('#n-fits').classList.toggle('on', UI.fits); try { localStorage.setItem('st1-fits', UI.fits ? '1' : '0'); } catch (e) {} reqRoll(); };
  }
  function syncRollTools() {
    const [t, c] = curClip(); const sel = $('#nclen');
    $('#ntools').classList.toggle('off', !c);
    if (!c) { sel.innerHTML = ''; return; }
    const cur = c.clen || c.len; const opts = [...new Set([1, 2, 4, 8, 16, 32, 64].map(b => b * P.sig / 4).concat([P.sig, P.sig * 2, P.sig * 4, P.sig * 8, P.sig * 16, cur]))].sort((a, b) => a - b);
    sel.innerHTML = opts.map(v => `<option value="${v}" ${Math.abs(v - cur) < 1e-6 ? 'selected' : ''}>${lenName(v)}</option>`).join('') + '<option value="custom">custom…</option>';
  }
  function openEditor() { setTab('notes'); PR.forClip = null; drawRoll(true); syncRollTools(); }

  // ---------------------------------------------------------------- dock: tabs, sound, effects, keys
  function setTab(tab) {
    UI.tab = tab; document.getElementById('studio').classList.remove('nodock');
    document.querySelectorAll('.tabk').forEach(k => { const on = k.querySelector('button').dataset.tab === tab; k.querySelector('.led').classList.toggle('on', on); k.querySelector('button').classList.toggle('on', on); });
    document.querySelectorAll('.pane').forEach(p => p.classList.toggle('on', p.id === 'p-' + tab));
    syncDock();
  }
  function syncDock() {
    const t = track(UI.track);
    $('#tc-name').textContent = t ? t.name : 'No track yet'; $('#tc-inst').textContent = t ? (t.kind === 'audio' ? 'audio' : instName(t.inst)) : '';
    $('#tcard').style.setProperty('--c', t ? t.color : 'var(--rule)');
    syncChordSel();
    if (UI.tab === 'sound') renderSound(); else if (UI.tab === 'fx') renderRack(); else if (UI.tab === 'keys') renderKb(); else if (UI.tab === 'notes') { drawRoll(true); syncRollTools(); }
  }
  function renderSound() {
    const box = $('#soundlist'), t = track(UI.track); box.innerHTML = '';
    if (!t) { box.innerHTML = '<p class="info">Add a track to pick its sound.</p>'; return; }
    if (t.kind === 'audio') { renderMicPanel(box, t); return; }
    const groups = t.kind === 'drums' ? [['Drum kits', Object.entries(ST.KITS).map(([k, n]) => ['kit:' + k, n])]] : ST.INST_GROUPS.map(g => [g, Object.values(ST.INST).filter(i => i.group === g).map(i => [i.id, i.name])]);
    if (t.kind === 'drums') box.insertAdjacentHTML('beforeend', '<p class="info">Each kit is built from scratch by the studio. Pick one and the pads in the notes tab play it.</p>');
    else {
      const total = groups.reduce((n, g) => n + g[1].length, 0);
      const f = el('div', 'sfind', `<input type="search" placeholder="find a sound… (try bass, pad, flute)" aria-label="Find a sound" spellcheck="false"><span class="dim">${total} sounds</span>`);
      const inp = f.querySelector('input'); inp.value = UI.sfind || '';
      inp.oninput = () => { UI.sfind = inp.value; findSound(box); };
      inp.onkeydown = e => { if (e.key === 'Escape') { inp.value = ''; inp.oninput(); } if (e.key === 'Enter') { const b = box.querySelector('.sopt:not([hidden])'); if (b) b.click(); } };
      box.appendChild(f);
    }
    for (const [g, list] of groups) {
      const d = el('div', 'sgrp'); d.innerHTML = `<h3 class="legend"><span>${esc(g)}</span><span class="ln"></span><span class="dim">${list.length}</span></h3><div class="opts"></div>`;
      for (const [id, n] of list) { const b = el('button', 'sopt' + (t.inst === id ? ' on' : ''), `<span class="led"></span>${esc(n)}`); b.dataset.s = (n + ' ' + g).toLowerCase(); b.onclick = () => {
        const old = instName(t.inst); t.inst = id; if (t.name === old || t.name === 'Drums') t.name = instName(id);
        commit(); renderArrange(); syncDock(); ensureCtx(); ST.warm(ctx, id, [48, 55, 60, 64, 67, 72]);
        setTimeout(() => { if (t.kind === 'drums') { [36, 42, 38, 42].forEach((p, i) => setTimeout(() => previewNote(t, p), i * 160)); } else { [60, 64, 67].forEach((p, i) => setTimeout(() => previewNote(t, p, 0.7), i * 140)); } }, 30);
      }; d.querySelector('.opts').appendChild(b); }
      box.appendChild(d);
    }
    if (UI.sfind && t.kind !== 'drums') findSound(box);
  }
  function findSound(box) {
    const q = (UI.sfind || '').trim().toLowerCase().split(/\s+/).filter(Boolean); let shown = 0;
    box.querySelectorAll('.sgrp').forEach(g => { let n = 0; const all = g.querySelectorAll('.sopt'); all.forEach(b => { const ok = q.every(w => b.dataset.s.includes(w)); b.hidden = !ok; n += ok; }); g.hidden = !n; shown += n; g.querySelector('h3 .dim').textContent = q.length ? n + '/' + all.length : all.length; });
    const tot = box.querySelectorAll('.sopt').length, c = box.querySelector('.sfind .dim'); if (c) c.textContent = q.length ? shown + ' of ' + tot + ' sounds' : tot + ' sounds';
    let none = box.querySelector('.snone'); if (!shown && !none) box.appendChild(none = el('p', 'info snone', 'No sound by that name. Try a simpler word.')); if (none) none.hidden = !!shown;
  }
  function fmtVal(d, v) {
    if (d.opts) return v;
    if (d.u === 'Hz') return v >= 1000 ? (v / 1000).toFixed(v >= 10000 ? 0 : 1) + 'k' : v < 10 ? (+v).toFixed(v < 1 ? 2 : 1) : Math.round(v) + '';
    if (d.u === 's') return v < 1 ? Math.round(v * 1000) + 'ms' : v.toFixed(2) + 's';
    if (d.u === 'dB') return (v > 0 ? '+' : '') + v.toFixed(1);
    if (d.k === 'ratio') return v.toFixed(1) + ':1';
    if (d.step === 1) return Math.round(v) + '';
    if (d.max <= 1 && d.min >= 0) return Math.round(v * 100) + '%';
    return (+v).toFixed(2);
  }
  function arcPath(a0, a1, r = 17, c = 20) { const p = a => [c + r * Math.sin(a * Math.PI / 180), c - r * Math.cos(a * Math.PI / 180)]; const [x0, y0] = p(a0), [x1, y1] = p(a1); return `M${x0.toFixed(2)} ${y0.toFixed(2)}A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`; }
  function knob(d, val, onChange, onDone) {
    const w = el('div', 'kn');
    const norm = v => d.log ? Math.log(v / d.min) / Math.log(d.max / d.min) : (v - d.min) / (d.max - d.min);
    const den = n => { let v = d.log ? d.min * Math.pow(d.max / d.min, n) : d.min + n * (d.max - d.min); if (d.step) v = Math.round(v / d.step) * d.step; return v; };
    w.innerHTML = `<div class="dial" tabindex="0" role="slider" aria-label="${esc(d.n)}"><svg viewBox="0 0 40 40"><path d="${arcPath(-135, 135)}" fill="none" stroke="var(--rule)" stroke-width="2"/><path class="v" fill="none" stroke="var(--orange)" stroke-width="2"/></svg><div class="cap"></div></div><output></output><span>${esc(d.n)}</span>`;
    const dial = w.querySelector('.dial'), out = w.querySelector('output'), arc = w.querySelector('path.v'), cap = w.querySelector('.cap');
    let v = val;
    const show = () => { const n = clamp(norm(v), 0, 1), a = -135 + n * 270; arc.setAttribute('d', n > 0.003 ? arcPath(-135, a) : ''); cap.style.setProperty('--a', a + 'deg'); out.textContent = fmtVal(d, v); dial.setAttribute('aria-valuetext', out.textContent); };
    show();
    dial.addEventListener('pointerdown', e => { dial.setPointerCapture(e.pointerId); const y0 = e.clientY, n0 = norm(v);
      const mv = ev => { v = den(clamp(n0 + (y0 - ev.clientY) / (ev.shiftKey ? 600 : 160), 0, 1)); show(); onChange(v); };
      const up = () => { dial.removeEventListener('pointermove', mv); dial.removeEventListener('pointerup', up); onDone && onDone(); };
      dial.addEventListener('pointermove', mv); dial.addEventListener('pointerup', up); });
    dial.addEventListener('dblclick', () => { v = d.def; show(); onChange(v); onDone && onDone(); });
    dial.addEventListener('wheel', e => { e.preventDefault(); v = den(clamp(norm(v) - Math.sign(e.deltaY) * 0.03, 0, 1)); show(); onChange(v); clearTimeout(w._t); w._t = setTimeout(() => onDone && onDone(), 400); }, { passive: false });
    dial.addEventListener('keydown', e => { const st = e.key === 'ArrowUp' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowDown' || e.key === 'ArrowLeft' ? -1 : 0; if (!st) return; e.preventDefault(); e.stopPropagation(); v = den(clamp(norm(v) + st * 0.02, 0, 1)); show(); onChange(v); onDone && onDone(); });
    return w;
  }
  // effect presets: name -> chain. Groups only decide how the picker lists them.
  const FX_PRE_GROUPS = [
    ['Vocals', {
      'Clean vocal': [['eq', { low: -3, high: 3 }], ['compressor', { thr: -22, ratio: 3, gain: 5 }], ['reverb', { size: 'Studio', mix: 0.2 }]],
      'Warm vocal': [['eq', { low: 2, mid: -2, mf: 450, high: 1 }], ['compressor', { thr: -20, ratio: 3, gain: 4 }], ['reverb', { size: 'Plate', tone: 0.4, mix: 0.18 }]],
      'Pop vocal': [['eq', { low: -4, mid: 2, mf: 3000, high: 5 }], ['compressor', { thr: -24, ratio: 4, att: 0.005, gain: 7 }], ['delay', { time: '1/8', fb: 0.2, mix: 0.12 }], ['reverb', { size: 'Plate', mix: 0.2 }]],
      'Rap vocal': [['eq', { low: -4, mid: 2, mf: 2500, high: 3 }], ['compressor', { thr: -26, ratio: 6, att: 0.003, rel: 0.1, gain: 9 }], ['reverb', { size: 'Room', mix: 0.08 }]],
      'Breathy': [['eq', { low: -6, high: 8 }], ['compressor', { thr: -30, ratio: 3, gain: 8 }], ['reverb', { size: 'Studio', mix: 0.25 }]],
      'Doubled': [['chorus', { rate: 0.4, depth: 0.25, mix: 0.35 }], ['width', { w: 0.9 }], ['reverb', { size: 'Studio', mix: 0.15 }]],
      'Slapback': [['delay', { time: '1/16', fb: 0.1, ping: 'off', mix: 0.3 }], ['reverb', { size: 'Room', mix: 0.12 }]],
      'Ad-lib throw': [['delay', { time: '1/4', fb: 0.55, tone: 2500, mix: 0.45 }], ['reverb', { size: 'Hall', mix: 0.3 }]],
      'Cathedral': [['compressor', { thr: -20, ratio: 3, gain: 4 }], ['reverb', { size: 'Church', pre: 0.06, mix: 0.5 }]],
      'Haunted': [['filter', { type: 'highpass', freq: 400 }], ['delay', { time: '1/4', fb: 0.6, mix: 0.4 }], ['reverb', { size: 'Huge', mix: 0.6 }]],
      'Radio voice': [['filter', { type: 'bandpass', freq: 1600, q: 1.2 }], ['distortion', { drive: 4, mix: 0.5, out: -3 }]],
      'Telephone': [['filter', { type: 'bandpass', freq: 1800, q: 3 }], ['eq', { mid: 8, mf: 1800 }], ['bitcrusher', { bits: 7, mix: 0.5 }]],
      'Megaphone': [['filter', { type: 'bandpass', freq: 1500, q: 2.5 }], ['distortion', { kind: 'hard', drive: 8, out: -6, mix: 0.8 }], ['eq', { mid: 6, mf: 2000 }]],
      'Robot': [['bitcrusher', { bits: 5, mix: 0.6 }], ['flanger', { rate: 2, depth: 0.15, fb: 0.85, mix: 0.55 }], ['tremolo', { rate: '1/16', depth: 0.3, shape: 'square' }]],
      'Walkie-talkie': [['filter', { type: 'bandpass', freq: 2200, q: 4 }], ['distortion', { kind: 'hard', drive: 15, out: -10, mix: 0.7 }], ['bitcrusher', { bits: 6, mix: 0.4 }]],
    }],
    ['Guitar & bass', {
      'Clean guitar': [['compressor', { thr: -18, ratio: 3 }], ['eq', { low: -2, mid: 2, mf: 800, high: 3 }], ['chorus', { mix: 0.3 }], ['reverb', { size: 'Room', mix: 0.15 }]],
      'Blues amp': [['distortion', { drive: 5, tone: 3500, out: -4 }], ['eq', { mid: 3, mf: 700 }], ['reverb', { size: 'Room', mix: 0.2 }]],
      'Crunch amp': [['distortion', { drive: 12, tone: 4500 }], ['eq', { mid: 4, mf: 900 }], ['reverb', { size: 'Room', mix: 0.15 }]],
      'Metal amp': [['filter', { type: 'highpass', freq: 80 }], ['distortion', { kind: 'hard', drive: 30, tone: 5000, out: -12 }], ['eq', { low: 4, mid: -6, mf: 700, high: 4 }], ['compressor', { thr: -14, ratio: 4, gain: 2 }]],
      'Fuzz box': [['distortion', { kind: 'fuzz', drive: 20, tone: 3000, out: -10 }], ['reverb', { size: 'Room', mix: 0.1 }]],
      'Surf spring': [['tremolo', { rate: '1/8', depth: 0.5 }], ['reverb', { size: 'Plate', tone: 0.7, mix: 0.45 }]],
      'Funk wah': [['compressor', { thr: -24, ratio: 6, att: 0.002 }], ['filter', { type: 'bandpass', freq: 1000, q: 3, rate: '1/16', depth: 0.6 }]],
      'Shoegaze wall': [['distortion', { kind: 'fuzz', drive: 14, tone: 4000, out: -10 }], ['chorus', { depth: 0.7, mix: 0.5 }], ['reverb', { size: 'Huge', mix: 0.55 }], ['width', { w: 1 }]],
      'Bass tight': [['compressor', { thr: -22, ratio: 4, att: 0.01, gain: 4 }], ['eq', { low: 3, mid: -2, mf: 500, high: -2 }]],
      'Bass drive': [['distortion', { drive: 6, tone: 2500, mix: 0.5 }], ['compressor', { thr: -20, ratio: 4, gain: 3 }]],
      'Sub boost': [['eq', { low: 8, mid: -3, mf: 300, high: -4 }], ['limiter', { thr: -4 }]],
    }],
    ['Keys & synths', {
      'Vintage keys': [['tremolo', { rate: '1/8', depth: 0.35 }], ['chorus', { mix: 0.3 }], ['reverb', { size: 'Room', mix: 0.2 }]],
      'Dusty keys': [['tape', { wow: 0.7, sat: 3, tone: 3500 }], ['bitcrusher', { bits: 10, mix: 0.3 }], ['filter', { freq: 3000 }]],
      'Phaser keys': [['phaser', { rate: 0.5, depth: 0.7, fb: 0.5, mix: 0.5 }], ['reverb', { size: 'Studio', mix: 0.15 }]],
      'Spinning speaker': [['distortion', { drive: 2, mix: 0.3, out: -2 }], ['chorus', { rate: 4, depth: 0.3, mix: 0.5 }], ['autopan', { rate: '1/8', depth: 0.4 }]],
      'Wide synth': [['chorus', { depth: 0.6, mix: 0.5 }], ['width', { w: 1 }], ['delay', { time: '1/8d', mix: 0.15 }]],
      'Pad heaven': [['chorus', { mix: 0.4 }], ['reverb', { size: 'Huge', pre: 0.04, mix: 0.55 }], ['width', { w: 0.9 }]],
      'Trance gate': [['tremolo', { rate: '1/16', depth: 1, shape: 'square' }], ['delay', { time: '1/8d', fb: 0.4, mix: 0.25 }], ['reverb', { size: 'Hall', mix: 0.25 }]],
      'Pump': [['tremolo', { rate: '1/4', depth: 0.8, shape: 'triangle' }]],
      'Filter sweep': [['filter', { freq: 1200, q: 6, rate: '4 bars', depth: 0.8 }]],
      'Acid squelch': [['filter', { freq: 700, q: 14, rate: '1/8', depth: 0.6 }], ['distortion', { drive: 4, mix: 0.5 }]],
      'Arp echo': [['delay', { time: '1/8d', fb: 0.55, mix: 0.35 }], ['reverb', { size: 'Hall', mix: 0.2 }]],
      '8-bit': [['bitcrusher', { bits: 4, tone: 6000, mix: 0.8 }]],
    }],
    ['Drums', {
      'Punchy drums': [['compressor', { thr: -20, ratio: 4, att: 0.02, gain: 5 }], ['eq', { low: 3, high: 2 }]],
      'Roomy drums': [['compressor', { thr: -18, ratio: 4, gain: 3 }], ['reverb', { size: 'Room', mix: 0.25 }]],
      'Smashed drums': [['compressor', { thr: -35, ratio: 12, att: 0.001, rel: 0.08, gain: 12 }], ['distortion', { drive: 3, mix: 0.4 }]],
      'Dusty drums': [['bitcrusher', { bits: 8, mix: 0.4 }], ['filter', { freq: 3500 }], ['tape', { wow: 0.2, sat: 3 }]],
      '80s drums': [['compressor', { thr: -30, ratio: 10, rel: 0.05, gain: 8 }], ['reverb', { size: 'Plate', tone: 0.7, mix: 0.35 }]],
      'Tight and loud': [['eq', { low: 3, high: 3 }], ['compressor', { thr: -22, ratio: 5, att: 0.005, gain: 6 }], ['limiter', { thr: -6 }]],
      'Dub echo': [['delay', { time: '1/4d', fb: 0.6, tone: 2000, mix: 0.35 }], ['reverb', { size: 'Hall', mix: 0.3 }]],
    }],
    ['Space & weird', {
      'Small room': [['reverb', { size: 'Room', mix: 0.2 }]],
      'Plate shine': [['reverb', { size: 'Plate', tone: 0.8, mix: 0.3 }]],
      'Big hall': [['reverb', { size: 'Church', mix: 0.45 }]],
      'Cave': [['reverb', { size: 'Huge', tone: 0.2, pre: 0.1, mix: 0.5 }]],
      'Space echo': [['delay', { time: '1/4d', fb: 0.5, mix: 0.3 }], ['reverb', { size: 'Hall', mix: 0.3 }]],
      'Ping-pong': [['delay', { time: '1/8', fb: 0.5, ping: 'on', mix: 0.35 }]],
      'Tape echo': [['delay', { time: '1/4d', fb: 0.6, tone: 2500, mix: 0.3 }], ['tape', { wow: 0.5, sat: 2 }]],
      'Dreamy': [['chorus', { mix: 0.4 }], ['delay', { time: '1/8d', fb: 0.45, mix: 0.25 }], ['reverb', { size: 'Huge', mix: 0.4 }]],
      'Wide chorus': [['chorus', { mix: 0.5 }], ['width', { w: 0.8 }]],
      'Swirl': [['phaser', { rate: 0.2, fb: 0.7, mix: 0.6 }], ['autopan', { rate: '1 bar', depth: 0.7 }], ['reverb', { size: 'Hall', mix: 0.25 }]],
      'Jet': [['flanger', { rate: 0.15, fb: 0.75, mix: 0.6 }]],
      'Alien': [['flanger', { rate: 3, fb: 0.85, mix: 0.5 }], ['phaser', { rate: 2, mix: 0.5 }], ['bitcrusher', { bits: 7, mix: 0.3 }]],
      'Stutter': [['tremolo', { rate: '1/16', depth: 1, shape: 'square' }]],
      'Underwater': [['filter', { freq: 450, q: 6 }], ['chorus', { rate: 0.3, depth: 0.9, mix: 0.6 }]],
      'Next room': [['filter', { freq: 600, q: 0.7 }], ['reverb', { size: 'Room', mix: 0.2 }]],
      'Lo-fi tape': [['tape', { wow: 0.5, sat: 2.5 }], ['bitcrusher', { bits: 9, mix: 0.35 }], ['filter', { freq: 4500 }]],
      'Old record': [['tape', { wow: 0.3, sat: 2, tone: 5000 }], ['eq', { low: -4, high: -6 }], ['bitcrusher', { bits: 11, mix: 0.2 }]],
      'AM radio': [['filter', { type: 'bandpass', freq: 1200, q: 1 }], ['distortion', { drive: 3, mix: 0.3, out: -3 }], ['tape', { wow: 0.2 }]],
    }],
    ['Tame Impala vibe', {
      'Tame Impala vocal': [['compressor', { thr: -26, ratio: 6, att: 0.005, rel: 0.15, gain: 6 }], ['phaser', { rate: 0.3, depth: 0.7, fb: 0.5, mix: 0.5 }], ['tape', { wow: 0.4, sat: 3, tone: 6000 }], ['delay', { time: '1/4d', fb: 0.55, tone: 2200, mix: 0.35 }], ['reverb', { size: 'Plate', tone: 0.5, mix: 0.3 }]],
      'Tame Impala drums': [['filter', { freq: 3200, q: 0.9 }], ['compressor', { thr: -34, ratio: 10, att: 0.003, rel: 0.12, gain: 13 }], ['tape', { wow: 0.1, sat: 4, tone: 5000 }], ['reverb', { size: 'Room', mix: 0.12 }]],
      'Tame Impala synth': [['chorus', { rate: 0.6, depth: 0.6, mix: 0.5 }], ['phaser', { rate: 0.15, depth: 0.8, fb: 0.6, mix: 0.55 }], ['tape', { wow: 0.3, sat: 3.5, tone: 7000 }], ['delay', { time: '1/8d', fb: 0.45, tone: 3000, mix: 0.25 }], ['reverb', { size: 'Hall', mix: 0.3 }], ['width', { w: 0.9 }]],
    }],
    ['Mix', {
      'Glue': [['compressor', { thr: -16, ratio: 2, att: 0.03, rel: 0.3, gain: 2 }], ['eq', { high: 1 }], ['limiter', {}]],
      'Loud and proud': [['eq', { low: 2, high: 2 }], ['compressor', { thr: -20, ratio: 3, gain: 4 }], ['limiter', { thr: -6, ceil: -0.5 }]],
      'Extra wide': [['width', { w: 1 }], ['chorus', { depth: 0.3, mix: 0.2 }]],
      'Warm it up': [['tape', { wow: 0.05, sat: 2.5, tone: 9000 }], ['eq', { low: 1.5, high: -1.5 }]],
      'Brighten': [['eq', { low: -1, mid: 1, mf: 3500, high: 5 }]],
    }],
  ];
  const FX_PRE = Object.assign({}, ...FX_PRE_GROUPS.map(g => g[1]));
  function renderRack() {
    const rack = $('#rack'), t = track(UI.track); rack.innerHTML = '';
    const pre = $('#fx-pre'); if (!pre.options.length) pre.innerHTML = '<option value="">pick…</option>' + FX_PRE_GROUPS.map(([g, o]) => `<optgroup label="${esc(g)}">${Object.keys(o).map(k => `<option>${esc(k)}</option>`).join('')}</optgroup>`).join('');
    if (!t) { rack.innerHTML = '<p class="empty">Add a track first.</p>'; return; }
    if (!t.fx.length) { rack.innerHTML = '<p class="empty">No effects on this track yet. Press “+ add effect”, or pick a preset.</p>'; return; }
    t.fx.forEach((f, i) => {
      const D = ST.FX[f.type]; if (!D) return;
      const u = el('div', 'unit' + (f.on ? '' : ' off'));
      u.innerHTML = `<header><button class="ledb" title="On / off"><span class="led ${f.on ? 'on' : ''}"></span></button><b>${esc(D.name)}</b><small>${String(i + 1).padStart(2, '0')}</small><button data-m="-1" title="Move left">‹</button><button data-m="1" title="Move right">›</button><button data-x title="Remove">×</button></header><div class="ps"></div>`;
      const ps = u.querySelector('.ps');
      for (const d of D.params) {
        if (d.opts) { const o = el('label', 'opt', `<span>${esc(d.n)}</span><select>${d.opts.map(x => `<option ${x === f.p[d.k] ? 'selected' : ''}>${x}</option>`).join('')}</select>`); o.querySelector('select').onchange = e => { setFxParam(t, f, d.k, e.target.value); commit(); }; ps.appendChild(o); }
        else ps.appendChild(knob(d, f.p[d.k] ?? d.def, v => setFxParam(t, f, d.k, v), () => commit()));
      }
      u.querySelector('.ledb').onclick = () => { f.on = !f.on; syncStrips(); commit(); renderRack(); };
      u.querySelector('[data-x]').onclick = () => { t.fx.splice(i, 1); syncStrips(); commit(); renderRack(); };
      u.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { const j = i + +b.dataset.m; if (j < 0 || j >= t.fx.length) return; t.fx.splice(j, 0, t.fx.splice(i, 1)[0]); syncStrips(); commit(); renderRack(); });
      rack.appendChild(u);
    });
  }
  function addFx(t, type, p) { t.fx.push({ id: uid(), type, on: true, p: Object.assign(ST.fxDefaults(type), p || {}) }); }
  function bindFx() {
    $('#fx-add').onclick = e => { const t = track(UI.track); if (!t) return toast('Add a track first'); const r = e.currentTarget.getBoundingClientRect();
      const items = []; for (const g of ST.FX_GROUPS) { items.push(['mh', g]); for (const [k, D] of Object.entries(ST.FX)) if (D.group === g) items.push([D.name, () => { addFx(t, k); syncStrips(); commit(); renderRack(); $('#rack').scrollLeft = 1e6; }]); }
      showMenu(r.left, r.bottom + 4, items); };
    $('#fx-pre').onchange = e => { const t = track(UI.track); const v = e.target.value; e.target.value = ''; if (!t || !v) return; t.fx = []; for (const [k, p] of FX_PRE[v]) addFx(t, k, p); syncStrips(); commit(); renderRack(); toast(v + ' on ' + t.name); };
  }
  // on-screen keyboard
  UI.oct = 4;
  const QW = 'awsedftgyhujkolp;\''.split('');
  function renderKb() {
    const kb = $('#kb'); kb.innerHTML = ''; const base = 12 * (UI.oct + 1); $('#k-oct').textContent = 'C' + UI.oct;
    const t = track(UI.track);
    if (!t || t.kind === 'audio') { kb.innerHTML = '<p class="empty" style="margin:auto;color:var(--print-dim);font:400 12px var(--mono)">Pick an instrument or drum track to play it here.</p>'; return; }
    const n = innerWidth < 700 ? 15 : 29; let wi = 0; const whites = [];
    for (let i = 0; i < n; i++) { const p = base + i; if ([1, 3, 6, 8, 10].includes(p % 12)) continue; const k = el('div', 'wk', (QW[i] ? `<span>${QW[i].toUpperCase()}</span>` : '') + (p % 12 === 0 ? `<b style="position:absolute;top:8px;font-weight:400">${t.kind === 'drums' ? '' : NOTE(p)}</b>` : '')); k.dataset.p = p; kb.appendChild(k); whites.push(k); wi++; }
    const ww = 100 / wi;
    let idx = 0;
    for (let i = 0; i < n; i++) { const p = base + i; if ([1, 3, 6, 8, 10].includes(p % 12)) { const k = el('div', 'bk', QW[i] ? QW[i].toUpperCase() : ''); k.dataset.p = p; k.style.left = `calc(${idx * ww}% - ${ww * 0.3}%)`; k.style.width = ww * 0.6 + '%'; kb.appendChild(k); } else idx++; }
    if (t.kind === 'drums') kb.querySelectorAll('.wk,.bk').forEach(k => { const d = ST.DRUMS.find(d => d.p === +k.dataset.p); if (d) k.insertAdjacentHTML('beforeend', `<b style="position:absolute;top:8px;font-weight:400;font-size:8px">${d.n}</b>`); });
  }
  function kbLight(p, on) { const k = document.querySelector(`#kb [data-p="${p}"]`); if (k) k.classList.toggle('on', on); }
  function bindKb() {
    const kb = $('#kb'); const down = new Map();
    kb.addEventListener('pointerdown', e => { const k = e.target.closest('[data-p]'); if (!k) return; kb.setPointerCapture(e.pointerId); const p = +k.dataset.p; down.set(e.pointerId, p); noteOn(p, +$('#k-vel').value, 'm' + e.pointerId); });
    kb.addEventListener('pointermove', e => { if (!down.has(e.pointerId)) return; const k = document.elementFromPoint(e.clientX, e.clientY)?.closest?.('#kb [data-p]'); if (!k) return; const p = +k.dataset.p; if (p !== down.get(e.pointerId)) { noteOff('m' + e.pointerId); down.set(e.pointerId, p); noteOn(p, +$('#k-vel').value, 'm' + e.pointerId); } });
    const up = e => { if (!down.has(e.pointerId)) return; down.delete(e.pointerId); noteOff('m' + e.pointerId); };
    kb.addEventListener('pointerup', up); kb.addEventListener('pointercancel', up);
    $('#k-oct-d').onclick = () => { UI.oct = Math.max(0, UI.oct - 1); renderKb(); };
    $('#k-oct-u').onclick = () => { UI.oct = Math.min(7, UI.oct + 1); renderKb(); };
  }
  // MIDI keyboards
  function midiInit(ask) {
    if (!navigator.requestMIDIAccess) { if (ask) toast('This browser has no Web MIDI. Try Chrome or Edge.'); return; }
    navigator.requestMIDIAccess().then(m => {
      const hook = () => { let n = 0; m.inputs.forEach(i => { n++; i.onmidimessage = ev => { const [st, d1, d2] = ev.data; const cmd = st & 0xf0; if (cmd === 0x90 && d2 > 0) noteOn(d1, d2 / 127, 'midi' + d1); else if (cmd === 0x80 || (cmd === 0x90 && d2 === 0)) noteOff('midi' + d1); }; }); if (ask) toast(n ? n + ' MIDI input' + (n > 1 ? 's' : '') + ' connected' : 'No MIDI keyboard found. Plug one in and try again.'); };
      hook(); m.onstatechange = () => hook();
    }).catch(() => { if (ask) toast('MIDI was blocked by the browser'); });
  }

  // ---------------------------------------------------------------- song listener (drives the orange "fits" glow in the piano roll)
  const KK_MAJ = [6.35, 2.23, 3.48, 2.33, 4.38, 4.09, 2.52, 5.19, 2.39, 3.66, 2.29, 2.88], KK_MIN = [6.33, 2.68, 3.52, 5.38, 2.60, 3.53, 2.54, 4.75, 3.98, 2.69, 3.34, 3.17];
  const CH_T = [['maj', [0, 4, 7], ''], ['min', [0, 3, 7], 'm'], ['7', [0, 4, 7, 10], '7'], ['m7', [0, 3, 7, 10], 'm7'], ['maj7', [0, 4, 7, 11], 'maj7'], ['sus4', [0, 5, 7], 'sus4'], ['sus2', [0, 2, 7], 'sus2'], ['dim', [0, 3, 6], '°']];
  const QMAP = { maj: 'M', min: 'm', '7': '7', m7: 'm7', maj7: 'M7', sus4: 'sus4', sus2: 'sus2', dim: 'dim' };
  const anCache = new Map();
  function songNotes(exclude) {
    const out = [];
    for (const t of P.tracks) {
      if (t.kind !== 'inst' || t.id === exclude || !audible(t)) continue;
      for (const c of t.clips) { if (c.audio) continue; const clen = c.clen || c.len, off = c.off || 0, ce = c.start + c.len;
        for (const n of c.notes) { const base = c.start + n.t - off; for (let k = Math.ceil((c.start - base) / clen - 1e-9); ; k++) { const pos = base + k * clen; if (pos >= ce) break; out.push({ p: n.p, s: pos, e: Math.min(pos + n.d, ce), v: n.v }); } } }
    }
    return out;
  }
  function corr(a, b) { const ma = a.reduce((x, y) => x + y, 0) / a.length, mb = b.reduce((x, y) => x + y, 0) / b.length; let x = 0, ya = 0, yb = 0; for (let i = 0; i < a.length; i++) { x += (a[i] - ma) * (b[i] - mb); ya += (a[i] - ma) ** 2; yb += (b[i] - mb) ** 2; } return ya && yb ? x / Math.sqrt(ya * yb) : 0; }
  function songRoles() {
    const r = { drums: false, bass: false, chords: false, melody: false, audio: false };
    for (const t of P.tracks) {
      if (!audible(t) || !t.clips.some(c => c.audio || (c.notes && c.notes.length))) continue;
      if (t.kind === 'drums') { r.drums = true; continue; } if (t.kind === 'audio') { r.audio = true; continue; }
      const ns = []; const starts = new Set(); for (const c of t.clips) for (const n of c.notes) { ns.push(n.p); starts.add(c.id + ':' + Math.round(n.t * 8)); }
      ns.sort((a, b) => a - b); const med = ns[ns.length >> 1], poly = ns.length / starts.size;
      if (med < 50) r.bass = true; else if (poly >= 2.2) r.chords = true; else r.melody = true;
    }
    return r;
  }
  function analyze(notes) {
    const sig = P.sig, res = { empty: !notes.length, key: P.key, mode: P.mode, conf: 0, bars: [], roles: songRoles() };
    if (!notes.length) return res;
    const hist = new Array(12).fill(0); let end = 0;
    for (const n of notes) { hist[((n.p % 12) + 12) % 12] += (n.e - n.s) * (0.5 + n.v); end = Math.max(end, n.e); }
    let best = { r: -2, k: 0, mode: 'major' }, mine = -2;
    for (let k = 0; k < 12; k++) for (const [mode, prof] of [['major', KK_MAJ], ['minor', KK_MIN]]) { const rot = hist.map((_, i) => prof[((i - k) % 12 + 12) % 12]); const r = corr(hist, rot); if (r > best.r) best = { r, k, mode }; if (k === P.key && mode === P.mode) mine = r; }
    if (best.r - mine < 0.06) best = { r: mine, k: P.key, mode: P.mode }; // a near tie (e.g. only a few notes): trust the key the song is set to
    res.key = best.k; res.mode = best.mode; res.conf = best.r;
    const scale = ST.SCALES[best.mode].map(x => (x + best.k) % 12), nb = Math.min(256, Math.ceil(end / sig - 1e-6));
    const bh = Array.from({ length: nb }, () => new Array(12).fill(0)), low = Array.from({ length: nb }, () => ({ p: 999, w: 0 }));
    for (const n of notes) {
      const pc = ((n.p % 12) + 12) % 12, b0 = Math.floor(n.s / sig), b1 = Math.min(nb - 1, Math.floor((n.e - 1e-6) / sig));
      for (let b = b0; b <= b1; b++) { const ov = Math.min(n.e, (b + 1) * sig) - Math.max(n.s, b * sig); if (ov <= 0) continue; const w = ov * (0.5 + n.v); bh[b][pc] += w; if (n.p < low[b].p) low[b] = { p: n.p, w }; }
    }
    for (let b = 0; b < nb; b++) {
      const h = bh[b].slice(); if (low[b].p < 999) h[((low[b].p % 12) + 12) % 12] += low[b].w * 0.8; // the lowest note counts extra
      const tot = h.reduce((a, x) => a + x, 0); if (tot < 0.05) { res.bars.push(null); continue; }
      let bc = null;
      for (let root = 0; root < 12; root++) for (const [q, iv, suf] of CH_T) {
        const pcs = iv.map(i => (root + i) % 12); let sc = 0;
        for (let pc = 0; pc < 12; pc++) sc += pcs.includes(pc) ? h[pc] : -0.6 * h[pc];
        sc -= 0.3 * tot * pcs.filter(pc => h[pc] < 0.08 * tot).length;
        sc += 0.35 * h[root];
        if (pcs.every(pc => scale.includes(pc))) sc += 0.12 * tot;
        if (q !== 'maj' && q !== 'min') sc -= 0.04 * tot;
        if (!bc || sc > bc.sc) bc = { sc, root, q, pcs, label: KEYS[root] + suf };
      }
      res.bars.push(bc);
    }
    for (let b = 0; b < nb; b++) if (!res.bars[b]) res.bars[b] = res.bars[b - 1] || res.bars.find(x => x) || null;
    return res;
  }
  function analysis(exclude) {
    const k = H.v + '|' + (exclude || '');
    if (anCache.has(k)) return anCache.get(k);
    let notes = songNotes(exclude), self = false;
    if (!notes.length && exclude) { notes = songNotes(null); self = true; }
    const res = analyze(notes); res.self = self;
    if (anCache.size > 24) anCache.clear(); anCache.set(k, res); return res;
  }
  const keyName = (k, m) => KEYS[k] + ' ' + m;
  // ---------------------------------------------------------------- auto chords: one key plays a whole chord in the song's key, plus a chord part maker
  const CHORD_TYPES = [['', 'off'], ['tri', 'fit the key'], ['7', '7ths'], ['sus', 'sus'], ['add9', 'add 9'], ['pow', 'power']];
  function degreeOf(p) { // the scale step at or just below p
    const sc = ST.SCALES[P.mode].map(x => (x + P.key) % 12);
    for (let q = p; q > p - 12; q--) { const d = sc.indexOf(((q % 12) + 12) % 12); if (d >= 0) return { root: q, d }; }
    return { root: p, d: 0 };
  }
  function chordFor(p, type, key, mode) {
    if (type === 'pow') return [p, p + 7, p + 12];
    const k0 = P.key, m0 = P.mode; if (key != null) { P.key = key; P.mode = mode; }
    const { root, d } = degreeOf(p), sc = ST.SCALES[P.mode], L = sc.length;
    if (key != null) { P.key = k0; P.mode = m0; }
    const s = n => root - sc[d] + sc[(d + n) % L] + 12 * Math.floor((d + n) / L);
    const tri = [root, s(2), s(4)];
    if (type === '7') return [...tri, s(6)];
    if (type === 'sus') return s(3) - root === 5 ? [root, s(3), s(4)] : s(1) - root === 2 ? [root, s(1), s(4)] : tri;
    if (type === 'add9') return s(8) - root === 14 ? [...tri, s(8)] : [...tri, root + 12];
    return tri;
  }
  const chordOf = (t, p) => (t && t.kind === 'inst' && t.chord ? chordFor(p, t.chord) : [p]).filter(x => x >= 0 && x <= 127);
  function chordName(ps) {
    const r = ps[0], set = [...new Set(ps.map(x => ((x - r) % 12 + 12) % 12))].sort((a, b) => a - b).join();
    if (set === '0,7') return KEYS[((r % 12) + 12) % 12] + '5';
    for (const [, iv, suf] of CH_T) if (iv.join() === set) return KEYS[((r % 12) + 12) % 12] + suf;
    const tri = CH_T.find(([, iv]) => set.startsWith(iv.join()) && set.split(',').length === 4 && set.endsWith(',2'));
    const add = set.split(',').includes('2') && set.split(',').length === 4 ? CH_T.find(([, iv]) => iv.length === 3 && iv.every(x => set.split(',').includes(String(x)))) : null;
    return KEYS[((r % 12) + 12) % 12] + (add ? add[2] + 'add9' : tri ? tri[2] + 'add9' : '');
  }
  function syncChordSel() {
    const t = track(UI.track), ok = t && t.kind === 'inst';
    for (const id of ['#k-chord', '#n-chord']) { const sl = $(id); if (!sl) continue; if (!sl.options.length) sl.innerHTML = CHORD_TYPES.map(([v, n]) => `<option value="${v}">${n}</option>`).join(''); sl.value = ok ? t.chord || '' : ''; sl.disabled = !ok; }
    const n = $('#k-chn'); if (n) n.textContent = ok && t.chord ? 'one key = one chord in ' + keyName(P.key, P.mode) : '';
  }
  function bindChords() {
    for (const id of ['#k-chord', '#n-chord']) $(id).onchange = e => { const t = track(UI.track); if (!t || t.kind !== 'inst') return; t.chord = e.target.value; commit(); syncChordSel(); toast(t.chord ? 'Chords on for ' + t.name + ': one key plays a whole chord' : 'Chords off for ' + t.name); };
    $('#n-auto').onclick = () => chordMaker();
  }
  // chord part maker: progressions are scale steps (0 = the key's first chord)
  const PROG = {
    major: [['Pop', [0, 4, 5, 3]], ['Sad pop', [5, 3, 0, 4]], ['Fifties', [0, 5, 3, 4]], ['Rock', [0, 3, 4, 3]], ['Royal road', [3, 4, 2, 5]], ['Jazz ii–V–I', [1, 4, 0, 0]], ['Canon', [0, 4, 5, 2, 3, 0, 3, 4]], ['Uplifting', [3, 0, 4, 5]]],
    minor: [['Epic', [0, 5, 2, 6]], ['Dark', [0, 3, 4, 0]], ['Lo-fi', [0, 6, 5, 6]], ['Drama', [0, 5, 3, 'V']], ['Trap', [0, 5, 6, 4]], ['Flamenco', [0, 6, 5, 'V']], ['Dreamy', [0, 2, 6, 5]], ['Ballad', [0, 3, 5, 6]]],
  };
  const RHYTHMS = [['held', 'held'], ['half', 'two hits a bar'], ['pulse', 'every beat'], ['off', 'offbeat stabs'], ['arp', 'arpeggio up'], ['arp2', 'arpeggio up and down'], ['broken', 'bass then chord']];
  const CM = { prog: 0, rhythm: 'held', type: 'tri', per: 1, bars: 8, bass: true, inst: 'warmpad', where: 'new' };
  function voicing(pcs, prev) { // closest inversion to the last chord, kept around middle C
    const cands = [];
    for (let inv = 0; inv < pcs.length; inv++) for (const base of [48, 60]) {
      const v = []; let last = -1; for (let i = 0; i < pcs.length; i++) { let x = base + pcs[(i + inv) % pcs.length]; while (x <= last) x += 12; v.push(x); last = x; }
      if (v[0] >= 50 && v[v.length - 1] <= 79) cands.push(v);
    }
    const centre = v => v.reduce((a, x) => a + x, 0) / v.length;
    const cost = v => prev ? v.reduce((a, x, i) => a + Math.abs(x - (prev[Math.min(i, prev.length - 1)])), 0) : Math.abs(centre(v) - 62);
    return cands.sort((a, b) => cost(a) - cost(b))[0] || pcs.map(x => 60 + x);
  }
  function progChord(deg, type) { // pitches near middle C for a progression step
    const sc = ST.SCALES[P.mode];
    if (deg === 'V') { const r = (P.key + 7) % 12, p = 60 + r - (r > 6 ? 12 : 0); return type === 'pow' ? [p, p + 7, p + 12] : type === '7' ? [p, p + 4, p + 7, p + 10] : type === 'sus' ? [p, p + 5, p + 7] : type === 'add9' ? [p, p + 4, p + 7, p + 14] : [p, p + 4, p + 7]; }
    const r = (P.key + sc[deg]) % 12; return chordFor(60 + r - (r > 6 ? 12 : 0), type);
  }
  function chordPlan(o) {
    const sig = P.sig, list = PROG[P.mode][o.prog] ? PROG[P.mode][o.prog][1] : null, plan = [];
    const span = o.per * sig, n = Math.round(o.bars * sig / span);
    if (o.prog === 'song') { const an = analysis(o.target || null), bars = an.bars || []; for (let i = 0; i < n; i++) { const bc = bars[Math.floor(i * span / sig) % Math.max(1, bars.length)]; plan.push(bc ? { root: bc.root, pcs: bc.pcs } : null); } return plan; }
    for (let i = 0; i < n; i++) { const ps = progChord(list[i % list.length], o.type); plan.push({ root: ((ps[0] % 12) + 12) % 12, pcs: [...new Set(ps.map(x => ((x % 12) + 12) % 12))] }); }
    return plan;
  }
  function chordNotes(o) {
    const sig = P.sig, span = o.per * sig, out = []; let prev = null;
    chordPlan(o).forEach((ch, i) => {
      if (!ch) return;
      const pcs = o.type === 'pow' ? [ch.root, (ch.root + 7) % 12] : [ch.root, ...ch.pcs.filter(x => x !== ch.root)].map((x, j, a) => x);
      const ordered = [0, ...[...new Set(ch.pcs.map(x => (x - ch.root + 12) % 12))].filter(x => x).sort((a, b) => a - b)].map(x => (ch.root + x) % 12);
      const v = voicing(o.type === 'pow' ? pcs : ordered, prev); prev = v;
      const t0 = i * span, bassP = 36 + ((ch.root - 0 + 12) % 12) + (ch.root < 4 ? 12 : 0), add = (p, t, d, vel) => { if (t < t0 + span - 1e-6) out.push({ p, t: +t.toFixed(4), d: +Math.min(d, t0 + span - t).toFixed(4), v: vel }); };
      const all = (t, d, vel) => v.forEach(p => add(p, t, d, vel));
      if (o.bass && o.rhythm !== 'broken') add(bassP, t0, span, 0.75);
      if (o.rhythm === 'held') all(t0, span, 0.7);
      else if (o.rhythm === 'half') for (let b = 0; b < span; b += sig / 2) all(t0 + b, sig / 2 - 0.05, b % sig ? 0.6 : 0.72);
      else if (o.rhythm === 'pulse') for (let b = 0; b < span; b += 1) all(t0 + b, 0.9, b % sig ? 0.58 : 0.72);
      else if (o.rhythm === 'off') for (let b = 0.5; b < span; b += 1) all(t0 + b, 0.35, 0.66);
      else if (o.rhythm === 'arp' || o.rhythm === 'arp2') { const seq = o.rhythm === 'arp' ? [...v, v[0] + 12] : [...v, v[0] + 12, ...v.slice(1).reverse()]; let k = 0; for (let b = 0; b < span; b += 0.5, k++) add(seq[k % seq.length], t0 + b, 0.5, k % 2 ? 0.58 : 0.7); }
      else if (o.rhythm === 'broken') { for (let b = 0; b < span; b += sig) { add(bassP, t0 + b, 1, 0.78); all(t0 + b + 1, sig - 1.1, 0.62); } }
    });
    return out;
  }
  const CHORD_INST = ['warmpad', 'grand', 'epiano', 'strings', 'poly', 'nylon', 'organ', 'stab', 'synthstr', 'suitcase', 'harpsi', 'accordion'];
  let cmPrev = null;
  function chordMaker() {
    const cur = track(UI.track), into = cur && cur.kind === 'inst' ? cur : null;
    if (!into && CM.where === 'this') CM.where = 'new';
    const progs = PROG[P.mode], an = analysis(into ? into.id : null), canSong = !an.empty && !an.self && an.bars.some(Boolean);
    if (CM.prog === 'song' && !canSong) CM.prog = 0;
    const progName = list => list.slice(0, 4).map(dg => chordName(progChord(dg, CM.type))).join(' · ') + (list.length > 4 ? ' …' : '');
    const opts = (arr, v) => arr.map(([k, n]) => `<option value="${k}" ${String(k) === String(v) ? 'selected' : ''}>${n}</option>`).join('');
    modal(`<h2>Auto chords</h2><p>Makes a chord part in your song's key (${esc(keyName(P.key, P.mode))}). Pick a progression and a rhythm, hear it, then add it at the playhead.</p>
      <div class="chm">
        <div class="chp">${canSong ? `<button class="chip ${CM.prog === 'song' ? 'on' : ''}" data-p="song"><b>Match my song</b><small>the chords your other parts already play</small></button>` : ''}${progs.map(([n, l], i) => `<button class="chip ${CM.prog === i ? 'on' : ''}" data-p="${i}"><b>${esc(n)}</b><small>${esc(progName(l))}</small></button>`).join('')}</div>
        <div class="chrow"><label>rhythm<select data-o="rhythm">${opts(RHYTHMS, CM.rhythm)}</select></label><label>chords<select data-o="type">${opts(CHORD_TYPES.slice(1), CM.type)}</select></label>
          <label>speed<select data-o="per">${opts([[2, 'one chord per 2 bars'], [1, 'one chord per bar'], [0.5, 'two chords per bar']], CM.per)}</select></label><label>length<select data-o="bars">${opts([[4, '4 bars'], [8, '8 bars'], [16, '16 bars']], CM.bars)}</select></label></div>
        <div class="chrow"><label>put it on<select data-o="where">${into ? `<option value="this" ${CM.where === 'this' ? 'selected' : ''}>this track (${esc(into.name)})</option>` : ''}<option value="new" ${CM.where === 'new' ? 'selected' : ''}>a new chords track</option></select></label>
          <label class="ci">sound<select data-o="inst">${CHORD_INST.map(id => `<option value="${id}" ${CM.inst === id ? 'selected' : ''}>${esc(instName(id))}</option>`).join('')}</select></label><label class="cb"><input type="checkbox" data-o="bass" ${CM.bass ? 'checked' : ''}> low root note</label></div>
      </div>
      <div class="mfoot"><button class="k grey" data-hear>hear it</button><button class="k orange" data-add>add chords</button><button class="k grey" data-close>cancel</button></div>`, m => {
      const sync = () => { m.querySelector('.ci').style.display = CM.where === 'new' ? '' : 'none'; };
      sync();
      m.querySelectorAll('.chp .chip').forEach(b => b.onclick = () => { CM.prog = b.dataset.p === 'song' ? 'song' : +b.dataset.p; m.querySelectorAll('.chp .chip').forEach(x => x.classList.toggle('on', x === b)); hearChords(true); });
      m.querySelectorAll('[data-o]').forEach(x => x.onchange = () => { const k = x.dataset.o; CM[k] = x.type === 'checkbox' ? x.checked : (k === 'per' || k === 'bars') ? +x.value : x.value; if (k === 'type') chordMaker(); sync(); });
      m.querySelector('[data-hear]').onclick = () => hearChords();
      m.querySelector('[data-add]').onclick = () => { stopChordPreview(); closeModal(); addChords(into); };
      const close = m.querySelector('[data-close]'); close.addEventListener('click', stopChordPreview);
    });
  }
  function stopChordPreview() { if (!cmPrev) return; clearTimeout(cmPrev.timer); const now = ctx.currentTime; for (const v of cmPrev.voices) try { v.kill ? v.kill(now) : v.stop(now); } catch (e) {} try { cmPrev.g.disconnect(); } catch (e) {} cmPrev = null; }
  function hearChords(restart) {
    ensureCtx(); const was = !!cmPrev; stopChordPreview(); if (was && !restart) return;
    const into = track(UI.track), inst = CM.where === 'this' && into && into.kind === 'inst' ? into.inst : CM.inst;
    const notes = chordNotes(Object.assign({}, CM, { target: into && into.id })).filter(n => n.t < P.sig * 4 * Math.max(1, CM.per));
    const g = ctx.createGain(); g.gain.value = 0.8; g.connect(master.input); const sp = spb(), t0 = ctx.currentTime + 0.08, voices = [];
    ST.warm(ctx, inst, new Set(notes.map(n => n.p)));
    for (const n of notes) { const t = t0 + n.t * sp; const v = ST.play(ctx, g, inst, n.p, n.v, t); v.stop(t + n.d * sp); voices.push(v); }
    const end = notes.reduce((a, n) => Math.max(a, n.t + n.d), 0);
    cmPrev = { voices, g, timer: setTimeout(stopChordPreview, (end * sp + 2) * 1000) };
  }
  function addChords(into) {
    const notes = chordNotes(Object.assign({}, CM, { target: into && into.id }));
    if (!notes.length) return toast('No chords to add yet. Add some notes to other tracks, or pick a progression.');
    let t = CM.where === 'this' && into ? into : null;
    if (!t) t = addTrack('inst', CM.inst, 'Chords');
    const at = Math.floor((T.playing ? curBeat() : T.pos) / P.sig) * P.sig, len = CM.bars * P.sig;
    const c = { id: uid(), start: at, len, clen: len, off: 0, name: 'Auto chords', notes };
    t.clips.push(c); fixOverlaps(t, c); UI.sel = new Set([c.id]); UI.clip = c.id; UI.track = t.id;
    extendBars(); commit(); syncStrips(); renderArrange(); syncDock(); setTab('notes');
    ensureCtx(true); if (ctx) ST.warm(ctx, t.inst, new Set(notes.map(n => n.p)));
    toast('Added ' + CM.bars + ' bars of chords');
  }
  // ---------------------------------------------------------------- loops browser
  const LB = { g: 'all', ty: 'all', q: '', prev: null };
  function loopShift(l) {
    if (l.type === 'Drums') return 0;
    const G = ST.GENRES.find(g => g.id === l.genre);
    let k = P.key + (P.mode === 'major' && G.mode === 'minor' ? 9 : P.mode === 'minor' && G.mode === 'major' ? 3 : 0);
    k = ((k % 12) + 12) % 12; if (k > 6) k -= 12; return k;
  }
  function renderLoops() {
    const gb = $('#lgenres'), tb = $('#ltypes');
    if (!gb.children.length) {
      gb.innerHTML = [['all', 'All']].concat(ST.GENRES.map(g => [g.id, g.name])).map(([k, n]) => `<button class="chip" data-g="${k}">${n}</button>`).join('');
      tb.innerHTML = [['all', 'Any type']].concat(ST.LOOP_TYPES.map(t => [t, t])).map(([k, n]) => `<button class="chip" data-ty="${k}">${n}</button>`).join('');
      gb.onclick = e => { const b = e.target.closest('[data-g]'); if (b) { LB.g = b.dataset.g; renderLoops(); } };
      tb.onclick = e => { const b = e.target.closest('[data-ty]'); if (b) { LB.ty = b.dataset.ty; renderLoops(); } };
      $('#lsearch').oninput = e => { LB.q = e.target.value.trim().toLowerCase(); renderLoops(); };
    }
    gb.querySelectorAll('.chip').forEach(c => c.classList.toggle('on', c.dataset.g === LB.g));
    tb.querySelectorAll('.chip').forEach(c => c.classList.toggle('on', c.dataset.ty === LB.ty));
    const list = ST.LOOPS.filter(l => (LB.g === 'all' || l.genre === LB.g) && (LB.ty === 'all' || l.type === LB.ty) && (!LB.q || (l.name + ' ' + l.genre + ' ' + l.type + ' ' + instName(l.inst)).toLowerCase().includes(LB.q)));
    $('#lcount').textContent = list.length;
    $('#llist').innerHTML = list.map(l => { const G = ST.GENRES.find(g => g.id === l.genre); return `<li class="li ${LB.prev && LB.prev.id === l.id ? 'playing' : ''}" data-l="${l.id}"><button class="pv" title="Listen"><svg viewBox="0 0 16 16"><path d="${LB.prev && LB.prev.id === l.id ? 'M4 3h8v10H4z' : 'M4 2.5v11l9.5-5.5z'}"/></svg></button><div><b>${esc(l.name)}</b><small>${G.name} · ${l.type.toLowerCase()} · ${l.beats / 4} bars · ${esc(instName(l.inst))}</small></div><button class="ad" title="Add as a new track">+</button></li>`; }).join('') || '<li class="lnote lb" style="padding:12px 0">No loops match.</li>';
  }
  function stopPreview() { if (!LB.prev) return; const now = ctx.currentTime; for (const v of LB.prev.voices) v.kill ? v.kill(now) : v.stop(now); clearTimeout(LB.prev.timer); try { LB.prev.g.disconnect(); } catch (e) {} LB.prev = null; renderLoops(); }
  function previewLoop(l) {
    ensureCtx(); const was = LB.prev && LB.prev.id; if (LB.prev) stopPreview(); if (was === l.id) return;
    const g = ctx.createGain(); g.gain.value = 0.8; g.connect(master.input); const sp = spb(), t0 = ctx.currentTime + 0.08, sh = loopShift(l), voices = [];
    ST.warm(ctx, l.inst, new Set(l.notes.map(n => n.p + sh)));
    const reps = l.beats < 16 ? 2 : 1;
    for (let r = 0; r < reps; r++) for (const n of l.notes) { const t = t0 + (n.t + r * l.beats) * sp; const v = ST.play(ctx, g, l.inst, n.p + sh, n.v, t); v.stop(t + n.d * sp); voices.push(v); }
    LB.prev = { id: l.id, voices, g, timer: setTimeout(stopPreview, (l.beats * reps * sp + 1.5) * 1000) };
    renderLoops();
  }
  function insertLoop(l, t, at) {
    const sh = loopShift(l);
    if (!t) { t = addTrack(l.type === 'Drums' ? 'drums' : 'inst', l.inst, l.name); }
    if (t.kind === 'audio') return toast('Loops go on instrument or drum tracks');
    const c = { id: uid(), start: at, len: l.beats, clen: l.beats, off: 0, name: l.name, notes: l.notes.map(n => ({ p: n.p + sh, t: n.t, d: n.d, v: n.v })) };
    if (l.beats < 16 && !t.clips.length) c.len = 16;
    t.clips.push(c); fixOverlaps(t, c); UI.sel = new Set([c.id]); UI.clip = c.id; UI.track = t.id;
    extendBars(); commit(); renderArrange(); syncDock();
    ensureCtx(true); if (ctx) ST.warm(ctx, t.inst, new Set(c.notes.map(n => n.p)));
  }
  function bindLoops() {
    const list = $('#llist');
    list.addEventListener('click', e => { const li = e.target.closest('.li'); if (!li) return; const l = ST.LOOPS.find(x => x.id === li.dataset.l);
      if (e.target.closest('.pv')) previewLoop(l);
      else if (e.target.closest('.ad')) { insertLoop(l, null, Math.floor((T.playing ? curBeat() : T.pos) / P.sig) * P.sig); toast('Added “' + l.name + '”'); } });
    list.addEventListener('pointerdown', e => {
      const li = e.target.closest('.li'); if (!li || e.target.closest('button') || e.button !== 0) return;
      const l = ST.LOOPS.find(x => x.id === li.dataset.l); const x0 = e.clientX, y0 = e.clientY; let drag = false; const gh = $('#ghost'); let target = null;
      e.preventDefault(); document.activeElement && document.activeElement.blur && document.activeElement.blur();
      const mv = ev => {
        if (!drag && Math.hypot(ev.clientX - x0, ev.clientY - y0) < 5) return;
        drag = true; gh.hidden = false; gh.textContent = l.name; gh.style.left = ev.clientX + 'px'; gh.style.top = ev.clientY + 'px';
        document.querySelectorAll('.lane.drop, .dropzone.drop').forEach(x => x.classList.remove('drop'));
        const ar = $('#arr').getBoundingClientRect(); target = null;
        if (ev.clientX > ar.left && ev.clientX < ar.right && ev.clientY > ar.top && ev.clientY < ar.bottom) {
          const lane = laneAt(ev.clientY); const t = lane && track(lane.dataset.t);
          if (lane && t.kind !== 'audio') { lane.classList.add('drop'); target = { t, b: Math.max(0, snap(beatAtX(ev.clientX), P.sig)) }; }
          else if (!lane) { $('#dropzone').classList.add('drop'); target = { t: null, b: Math.max(0, snap(beatAtX(ev.clientX), P.sig)) }; }
          gh.textContent = l.name + (target ? ' → bar ' + (target.b / P.sig + 1) : '');
        }
      };
      const up = () => { removeEventListener('pointermove', mv); removeEventListener('pointerup', up); gh.hidden = true; document.querySelectorAll('.lane.drop, .dropzone.drop').forEach(x => x.classList.remove('drop'));
        if (drag && target) insertLoop(l, target.t, target.b); };
      addEventListener('pointermove', mv); addEventListener('pointerup', up);
    });
  }
  function toggleLoops(v) { UI.loopsOpen = v ?? !UI.loopsOpen; $('#loops').hidden = !UI.loopsOpen; $('#loops-led').classList.toggle('on', UI.loopsOpen); $('#b-loops').classList.toggle('on', UI.loopsOpen); if (UI.loopsOpen) renderLoops(); try { localStorage.setItem('st1-loops', UI.loopsOpen ? '1' : '0'); } catch (e) {} }

  // ---------------------------------------------------------------- menus, modal, toast
  function showMenu(x, y, items) {
    const m = $('#menu'); m.innerHTML = '';
    for (const it of items) {
      if (it[0] === 'hr') { m.appendChild(el('hr')); continue; }
      if (it[0] === 'mh') { m.appendChild(el('div', 'mh', esc(it[1]))); continue; }
      if (it[0] === 'html') { const row = el('div', it[3] || '', it[1]); m.appendChild(row); it[2] && it[2](row); continue; }
      if (it[0] === 'colors') { const t = it[1]; const row = el('div', '', ''); row.style.cssText = 'display:flex;gap:6px;padding:4px 10px 8px'; for (const c of COLORS) { const b = el('button'); b.style.cssText = `width:18px;height:18px;padding:0;border-radius:3px;background:${c};box-shadow:${t.color === c ? '0 0 0 2px #fff' : 'none'}`; b.onclick = () => { t.color = c; commit(); renderArrange(); syncDock(); hideMenu(); }; row.appendChild(b); } m.appendChild(row); continue; }
      if (it[0] === 'slider') { const [, label, val, onIn, onDone, fmt] = it; const row = el('div', 'msl', `<label>${esc(label)}</label><input type="range" min="0" max="2" step="0.01" value="${val}" aria-label="${esc(label)}"><output>${fmt(val)}</output>`); const r = row.querySelector('input'), o = row.querySelector('output');
        r.oninput = () => { o.textContent = fmt(+r.value); onIn(+r.value); }; r.onchange = () => onDone(+r.value);
        r.ondblclick = () => { r.value = 1; o.textContent = fmt(1); onIn(1); onDone(1); }; m.appendChild(row); continue; }
      const [label, fn, dis, cls, sc] = it; const b = el('button', cls || '', esc(label) + (sc ? `<small>${esc(sc)}</small>` : '')); if (dis) { b.disabled = true; b.style.opacity = .4; }
      b.onclick = () => { hideMenu(); fn(); }; m.appendChild(b);
    }
    m.hidden = false; const r = m.getBoundingClientRect();
    m.style.left = Math.min(x, innerWidth - r.width - 8) + 'px'; m.style.top = Math.min(y, innerHeight - r.height - 8) + 'px';
    setTimeout(() => addEventListener('pointerdown', menuAway, true), 0);
  }
  function menuAway(e) { if (!e.target.closest('#menu')) hideMenu(); }
  function hideMenu() { const ae = document.activeElement; if (ae && ae.closest && ae.closest('#menu')) ae.blur(); $('#menu').hidden = true; removeEventListener('pointerdown', menuAway, true); }
  function modal(html, bind) { const m = $('#modal'); $('#msheet').innerHTML = html; m.hidden = false; m.onclick = e => { if (e.target === m || e.target.closest('[data-close]')) closeModal(); }; bind && bind($('#msheet')); }
  function closeModal() { $('#modal').hidden = true; }
  let toastT = 0; function toast(s) { const t = $('#toast'); t.textContent = s; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => t.hidden = true, 2600); }
  function busy(on, msg) { let b = document.querySelector('.busy'); if (on) { if (!b) { b = el('div', 'busy'); document.body.appendChild(b); } b.textContent = msg; } else if (b) b.remove(); }

  const ICON = {
    inst: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="6" y="18" width="52" height="30" rx="2"/><path d="M14 18v30M22 18v30M30 18v30M38 18v30M46 18v30M54 18v30"/><path d="M12 18h4v18h-4zM20 18h4v18h-4zM36 18h4v18h-4zM44 18h4v18h-4z" fill="currentColor"/></svg>',
    drums: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="8" y="8" width="22" height="22" rx="2"/><rect x="34" y="8" width="22" height="22" rx="2"/><rect x="8" y="34" width="22" height="22" rx="2"/><rect x="34" y="34" width="22" height="22" rx="2" fill="currentColor" fill-opacity=".25"/></svg>',
    mic: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="24" y="6" width="16" height="32" rx="8"/><path d="M16 30c0 9 7 16 16 16s16-7 16-16M32 46v10M22 56h20"/></svg>',
    file: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M16 6h22l10 10v42H16z"/><path d="M38 6v10h10"/><path d="M22 40h2v-6h2v12h2v-16h2v10h2v-4h2v8h2v-6h2v2h2"/></svg>',
    chords: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 54h52M6 10v44"/><rect x="12" y="36" width="12" height="5" fill="currentColor"/><rect x="12" y="28" width="12" height="5" fill="currentColor"/><rect x="12" y="20" width="12" height="5" fill="currentColor"/><rect x="28" y="32" width="12" height="5"/><rect x="28" y="24" width="12" height="5"/><rect x="28" y="16" width="12" height="5"/><rect x="44" y="40" width="12" height="5" fill="currentColor" fill-opacity=".35"/><rect x="44" y="32" width="12" height="5" fill="currentColor" fill-opacity=".35"/><rect x="44" y="24" width="12" height="5" fill="currentColor" fill-opacity=".35"/></svg>'
  };
  function addTrackModal() {
    modal(`<h2>Add a track</h2><p>Pick what you want to make. You can change the sound any time.</p>
      <div class="types">
        <button class="type" data-k="inst"><span class="display">${ICON.inst}</span><b>Instrument</b><small>Piano, synths, strings, guitars…</small></button>
        <button class="type" data-k="drums"><span class="display">${ICON.drums}</span><b>Drums &amp; beats</b><small>17 kits with a beat grid</small></button>
        <button class="type" data-k="audio"><span class="display">${ICON.mic}</span><b>Voice &amp; mic</b><small>Record singing, rapping, guitar</small></button>
        <button class="type" data-k="file"><span class="display">${ICON.file}</span><b>Import a file</b><small>MP3, WAV, OGG, M4A</small></button>
        <button class="type" data-k="chords"><span class="display">${ICON.chords}</span><b>Auto chords</b><small>A chord part that fits your key</small></button>
      </div><div class="mfoot"><button class="k grey" data-loops>browse loops</button><button class="k grey" data-close>cancel</button></div>`, s => {
      s.querySelector('[data-loops]').onclick = () => { closeModal(); toggleLoops(true); };
      s.querySelectorAll('.type').forEach(b => b.onclick = () => {
        const k = b.dataset.k; closeModal();
        if (k === 'file') return pickFile();
        if (k === 'chords') { CM.where = 'new'; return chordMaker(); }
        const t = addTrack(k, k === 'drums' ? 'kit:k808' : k === 'inst' ? 'grand' : null);
        if (k === 'audio') { P.tracks.forEach(x => x.arm = false); t.arm = true; }
        if (k !== 'audio') { const c = { id: uid(), start: Math.floor(T.pos / P.sig) * P.sig, len: P.sig * 2, clen: P.sig * 2, off: 0, name: '', notes: [] }; t.clips.push(c); UI.sel = new Set([c.id]); UI.clip = c.id; }
        extendBars(); commit(); syncStrips(); renderArrange();
        setTab(k === 'audio' || k === 'inst' ? 'sound' : 'notes');
        if (k === 'audio') toast('Armed for recording. Press the red button to record.');
        $('#arr').scrollTop = 1e6;
      });
    });
  }
  function pickFile() { const i = el('input'); i.type = 'file'; i.accept = 'audio/*,.mp3,.wav,.ogg,.m4a,.flac'; i.multiple = true; i.onchange = () => importFiles(i.files, null, Math.floor(T.pos / P.sig) * P.sig); i.click(); }
  async function importFiles(files, t, at) {
    ensureCtx();
    for (const f of files) {
      if (/\.st1(\.json)?$|\.json$/i.test(f.name)) { openSongFile(f); return; }
      busy(true, 'Reading ' + f.name + '…');
      try {
        const buf = await ctx.decodeAudioData(await f.arrayBuffer());
        const tt = (t && t.kind === 'audio') ? t : addTrack('audio', null, f.name.replace(/\.[^.]+$/, '').slice(0, 30));
        addAudioClip(tt, buf, at, f.name.replace(/\.[^.]+$/, '').slice(0, 30));
      } catch (e) { toast('Could not read ' + f.name); }
      busy(false);
    }
  }

  // ---------------------------------------------------------------- songs: new, open, files, export
  function fileMenu(e) {
    const r = e.currentTarget.getBoundingClientRect();
    showMenu(r.left, r.bottom + 4, [
      ['New song', () => { stop(); loadSong(newSong(true)); toast('New song'); }],
      ['Open a song…', openModal],
      ['Save a copy', () => { const c = JSON.parse(JSON.stringify(P)); c.id = uid(); c.name = P.name + ' copy'; c.created = Date.now(); loadSong(c); toast('Saved as “' + c.name + '”'); }],
      ['hr'],
      ['Import audio file…', pickFile],
      ['Export audio…', exportModal, false, '', 'MP3 · WAV · FLAC · OGG'],
      ['Download song file', downloadSong, false, '', '.st1'],
      ['Open song file…', () => { const i = el('input'); i.type = 'file'; i.accept = '.st1,.json'; i.onchange = () => i.files[0] && openSongFile(i.files[0]); i.click(); }],
      ['hr'],
      ['Keyboard shortcuts', keysModal],
      ['hr'],
      CL.user ? ['Your account', () => { location.href = '/account/'; }, false, '', '@' + CL.user] : ['Save songs to your account…', () => { location.href = '/account/?back=/studio/'; }, false, '', 'sign in'],
      ['Delete this song', async () => { if (!confirm(delAsk(P))) return; const id = P.id; await idb('songs', 'readwrite', s => s.delete(id)).catch(() => {}); await cloudDelete(id); const all = await listSongs(); stop(); if (all.length) openSong(all[0].id); else loadSong(newSong(true)); toast('Deleted'); }, false, 'danger']
    ]);
  }
  async function listSongs() { const all = await idb('songs', 'readonly', s => s.getAll()).catch(() => []) || []; return all.sort((a, b) => (b.updated || 0) - (a.updated || 0)); }
  async function openModal() {
    if (CL.user && !CL.running) await cloudRefresh().catch(() => {});
    const local = await listSongs(), here = new Set(local.map(s => s.id));
    const rows = local.map(s => ({ id: s.id, name: s.name, tracks: s.tracks.length, bpm: s.bpm, at: Math.max(s.updated || 0, (CL.remote.get(s.id) || {}).at || 0), where: !CL.user ? '' : CL.remote.has(s.id) ? 'here + account' : s.owner && s.owner !== CL.user ? 'this browser only' : 'this browser · going up' }));
    for (const r of CL.user ? CL.remote.values() : []) if (!here.has(r.id)) rows.push({ id: r.id, name: r.name, tracks: r.tracks, bpm: r.bpm, at: r.at, where: 'in your account' });
    rows.sort((a, b) => b.at - a.at);
    const when = t => t ? new Date(t).toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : '';
    const mb = n => (n / 1048576).toFixed(n < 10485760 ? 1 : 0) + ' MB';
    const intro = !CL.user ? 'Songs are kept in this browser. <a href="/account/?back=/studio/">Sign in to your hammi.ca account</a> to keep them in your account too and open them on any device.'
      : CL.up ? `Signed in as <b>@${esc(CL.user)}</b>. Songs save here and to your account, recordings included, so they open on any device. Using ${mb(CL.used)} of ${mb(CL.quota)}.`
        : `Signed in as <b>@${esc(CL.user)}</b>, but your account’s song storage can’t be reached right now. Songs are safe in this browser and go up as soon as it’s back.`;
    modal(`<h2>Your songs</h2><p>${intro}</p>
      <div class="songs">${rows.map(s => `<div class="song ${s.id === P.id ? 'cur' : ''}"><div><b>${esc(s.name)}</b><br><small>${s.tracks} tracks · ${s.bpm} bpm · ${when(s.at)}${s.where ? ' · <span class="' + (s.where === 'in your account' ? 'acc' : '') + '">' + s.where + '</span>' : ''}</small></div><button class="k grey sm" data-o="${esc(s.id)}">open</button><button class="k grey sm" data-d="${esc(s.id)}">delete</button></div>`).join('') || '<p>No songs yet.</p>'}</div>
      <div class="mfoot"><button class="k orange" data-new>new song</button><button class="k grey" data-close>close</button></div>`, s => {
      s.querySelector('[data-new]').onclick = () => { closeModal(); stop(); loadSong(newSong(true)); };
      s.querySelectorAll('[data-o]').forEach(b => b.onclick = () => { closeModal(); stop(); openSong(b.dataset.o); });
      s.querySelectorAll('[data-d]').forEach(b => b.onclick = async () => { const so = rows.find(x => x.id === b.dataset.d); if (!confirm(delAsk(so))) return; await idb('songs', 'readwrite', st => st.delete(so.id)).catch(() => {}); await cloudDelete(so.id); if (so.id === P.id) loadSong(newSong(true)); openModal(); });
    });
  }
  const delAsk = so => 'Delete “' + so.name + '”' + (CL.user && CL.remote.has(so.id) ? ' from this browser and from your account' : '') + '? This cannot be undone.';
  async function openSong(id, why) {
    let s = await idb('songs', 'readonly', st => st.get(id)).catch(() => null);
    const rm = CL.user && CL.remote.get(id), base = CL.user ? synced.get(id) : 0;
    if (rm && (!s || rm.at > Math.max(s.updated || 0, base))) {
      busy(true, 'Getting “' + rm.name + '” from your account…');
      try {
        if (s && (s.updated || 0) > base) await keepCopy(s); // changed here too: keep this device's version as well
        s = await pullSong(id);
        if (why) toast(why);
      } catch (e) { if (!s) { busy(false); return toast('Could not get that song from your account. Try again in a bit.'); } toast('Your account can’t be reached, so this is the copy saved in this browser'); }
      busy(false);
    }
    if (!s) return toast('Could not open that song');
    await loadAudio(refsOf(s)); loadSong(s, true);
  }
  function loadSong(s, existing) {
    if (MIC.mon) setMonitor(null);
    P = s; migrate(P); UI.sel.clear(); UI.clip = null; UI.track = P.tracks[0]?.id || null; T.pos = 0; PR.forClip = null;
    for (const [id, st] of strips) { try { st.vol.disconnect(); } catch (e) {} } strips.clear();
    H.list = []; H.i = -1; commit(existing); if (!existing) save(); else localStorage.setItem('st1-last', P.id);
    syncAll(); $('#arr').scrollLeft = 0;
  }
  function migrate(s) { s.loop ||= { on: false, s: 0, e: 16 }; s.sig ||= 4; s.bars ||= 64; s.mode ||= 'minor'; s.key ??= 0; s.mvol ??= 0.9; s.count ??= true; s.sprout ||= { mood: s.mode === 'major' ? 'dreamy' : 'sad', chords: [0, 5, 3, 4] }; for (const t of s.tracks) { t.fx ||= []; t.clips ||= []; t.auto ||= []; for (const c of t.clips) { c.off ||= 0; if (!c.audio) { c.notes ||= []; c.clen ||= c.len; } } } }
  // ---------------------------------------------------------------- hammi.ca account: songs follow you to any device (saves.hammi.ca)
  let SAVES = 'https://saves.hammi.ca';
  try { const q = new URLSearchParams(location.search).get('saves'); if (q && /^(localhost|127\.0\.0\.1)$/.test(location.hostname)) SAVES = q.replace(/\/+$/, ''); } catch (e) {}
  const CL = { user: null, up: false, state: '', remote: new Map(), audio: new Set(), queue: [], running: false, timer: 0, retry: 0, used: 0, quota: 0 };
  let LS = 'saved';
  const refsOf = s => [...new Set(s.tracks.flatMap(t => t.clips.filter(c => c.audio).map(c => c.audio)))];
  const synced = { // per account: the account's time for each song when this browser last matched it
    all() { try { return JSON.parse(localStorage.getItem('st1-synced') || '{}'); } catch (e) { return {}; } },
    get(id) { return this.all()[CL.user + '|' + id] || 0; },
    set(id, at) { try { const m = this.all(); if (at) m[CL.user + '|' + id] = at; else delete m[CL.user + '|' + id]; localStorage.setItem('st1-synced', JSON.stringify(m)); } catch (e) {} }
  };
  function label() {
    const e = $('#saved'); if (!e) return;
    let t = LS, tip = 'Songs save in this browser by themselves';
    if (CL.user && LS === 'saved') {
      if (CL.state === 'up') { t = 'uploading'; tip = 'Saving to your hammi.ca account…'; }
      else if (CL.state === 'off') { t = 'saved here'; tip = 'Your account can’t be reached right now. The song is safe in this browser and goes up to your account later.'; }
      else if (CL.state === 'full') { t = 'saved here'; tip = 'Your account’s song storage is full, so this song is only in this browser. Delete old songs to make room.'; }
      else if (CL.state === 'ok') { t = 'saved · account'; tip = 'Saved in this browser and to your hammi.ca account @' + CL.user; }
    }
    e.textContent = t; e.title = tip; e.classList.toggle('acc', !!CL.user && LS === 'saved' && CL.state === 'ok');
  }
  async function creq(method, path, body, type) {
    const headers = {}; let b;
    if (type) { headers['Content-Type'] = type; b = body; } else if (body !== undefined) { headers['Content-Type'] = 'application/json'; b = JSON.stringify(body); }
    const r = await fetch(SAVES + '/api/st1' + path, { method, credentials: 'include', cache: 'no-store', headers, body: b });
    if (r.status === 401) { CL.user = null; CL.up = false; label(); throw Object.assign(new Error('signed_out'), { status: 401 }); }
    return r;
  }
  async function cloudRefresh() {
    const r = await creq('GET', ''); if (!r.ok) throw new Error('down');
    const d = await r.json(); CL.remote = new Map(d.songs.map(x => [x.id, x])); CL.audio = new Set(d.audio); CL.used = d.used; CL.quota = d.quota; CL.up = true;
  }
  async function cloudStart() {
    if (!window.HammiAccount) return;
    let a = null; try { a = (await HammiAccount.me()).account; } catch (e) { return; }
    if (!a) return;
    CL.user = a.username; CL.state = 'up'; label();
    try { await cloudRefresh(); CL.state = 'ok'; } catch (e) { CL.state = 'off'; label(); if (CL.user) retrySoon(); return; }
    label();
    await checkCurrent();
    for (const s of await listSongs()) cloudQueue(s.id, true);
    runQueue();
  }
  async function checkCurrent() { // the song on screen was changed on another device: open the newer one
    const rm = CL.remote.get(P.id);
    if (rm && rm.at > Math.max(P.updated || 0, synced.get(P.id)) && !T.playing && !T.rec) { stop(); await openSong(P.id, 'Opened the newer version of “' + rm.name + '” from your account'); }
  }
  function retrySoon() { clearTimeout(CL.timer); CL.retry = Math.min(600000, (CL.retry || 30000) * 2); CL.timer = setTimeout(async () => { if (!CL.user) return; if (!CL.up) { try { await cloudRefresh(); CL.state = 'ok'; CL.retry = 0; label(); for (const s of await listSongs()) cloudQueue(s.id, true); } catch (e) { CL.state = 'off'; label(); return retrySoon(); } } runQueue(); }, CL.retry); }
  function cloudQueue(id, quiet) {
    if (!CL.user) return;
    if (!CL.queue.includes(id)) CL.queue.push(id);
    if (!quiet && CL.up) { clearTimeout(CL.timer); CL.timer = setTimeout(runQueue, 1500); }
  }
  async function runQueue() {
    if (CL.running || !CL.user || !CL.up) return; CL.running = true;
    let stopped = '';
    try {
      while (CL.queue.length && CL.user) {
        const id = CL.queue[0], r = await pushSong(id);
        if (r === 'off' || r === 'full') { stopped = r; break; }
        CL.queue.shift();
      }
    } catch (e) { stopped = 'off'; }
    CL.running = false;
    if (!CL.user) return label();
    CL.state = stopped || 'ok'; label();
    if (stopped === 'off') { CL.up = false; retrySoon(); } else CL.retry = 0;
  }
  async function pushSong(id, force) {
    const s = await idb('songs', 'readonly', st => st.get(id)).catch(() => null);
    if (!s || (s.owner && s.owner !== CL.user)) return 'skip';
    const at = s.updated || s.created || 1, base = synced.get(id), rm = CL.remote.get(id);
    if (!force && rm && rm.at === at) { synced.set(id, at); return 'same'; }
    if (!force && base && base >= at) return 'same';
    if (!force && rm && !base && rm.at > at) return 'older'; // the account has a newer one: it opens when you pick it
    CL.state = 'up'; label();
    if (!s.owner) { s.owner = CL.user; await idb('songs', 'readwrite', st => st.put(s)).catch(() => {}); if (P.id === id) P.owner = CL.user; }
    for (const ref of refsOf(s)) if (!CL.audio.has(ref)) { const r = await pushAudio(ref); if (r === 'off' || r === 'full') return r; }
    let r; try { r = await creq('PUT', '/songs/' + encodeURIComponent(id), { at, base: base || undefined, force: !!force, song: s }); } catch (e) { return e.status === 401 ? 'skip' : 'off'; }
    const d = await r.json().catch(() => ({}));
    if (r.status === 409) { if (id === P.id) conflict(s, d.at); return 'older'; }
    if (r.status === 413) return d.error === 'quota' ? 'full' : 'skip';
    if (!r.ok) return 'off';
    synced.set(id, d.at); CL.remote.set(id, { id, name: s.name, at: d.at, tracks: s.tracks.length, bpm: s.bpm, refs: refsOf(s) });
    for (const ref of d.missing || []) { const x = await pushAudio(ref); if (x === 'off' || x === 'full') return x; }
    return 'ok';
  }
  async function pushAudio(ref) {
    let b = audio.get(ref); if (!b) { await loadAudio([ref]); b = audio.get(ref); }
    if (!b) return 'none';
    const ch = []; for (let i = 0; i < b.numberOfChannels; i++) ch.push(b.getChannelData(i).slice());
    let blob; try { blob = await encode('flac', ch, b.sampleRate, {}); } catch (e) { return 'none'; }
    let r; try { r = await creq('PUT', '/audio/' + encodeURIComponent(ref), blob, 'audio/flac'); } catch (e) { return 'off'; }
    if (r.status === 413) { const d = await r.json().catch(() => ({})); return d.error === 'quota' ? 'full' : 'none'; }
    if (!r.ok) return 'off';
    CL.audio.add(ref); CL.used += blob.size; return 'ok';
  }
  async function pullSong(id) {
    const r = await creq('GET', '/songs/' + encodeURIComponent(id)); if (!r.ok) throw new Error('no_song');
    const d = await r.json(), s = d.song; migrate(s);
    await loadAudio(refsOf(s));
    for (const ref of refsOf(s)) {
      if (audio.has(ref) || !CL.audio.has(ref)) continue;
      const a = await creq('GET', '/audio/' + encodeURIComponent(ref)); if (!a.ok) continue;
      try { const buf = await ensureCtx(true).decodeAudioData(await a.arrayBuffer()); audio.set(ref, buf); makePeaks(ref); await saveAudio(ref, buf); } catch (e) { console.warn('ST-1: could not decode recording', ref, e); }
    }
    s.updated = d.at; s.owner = CL.user;
    await idb('songs', 'readwrite', st => st.put(s));
    synced.set(id, d.at);
    return s;
  }
  async function keepCopy(s) { const c = JSON.parse(JSON.stringify(s)); c.id = uid(); c.name = (s.name + ' (this device)').slice(0, 60); c.updated = Date.now(); await idb('songs', 'readwrite', st => st.put(c)); cloudQueue(c.id); return c; }
  async function cloudDelete(id) {
    if (!CL.user || !CL.remote.has(id)) return;
    try { const r = await creq('DELETE', '/songs/' + encodeURIComponent(id)); if (r.ok) { CL.remote.delete(id); synced.set(id, 0); } } catch (e) { toast('Deleted here, but your account can’t be reached. Delete it there later.'); }
  }
  function conflict(s, remoteAt) {
    modal(`<h2>Changed on another device</h2><p>“${esc(s.name)}” was saved from another device after you opened it here. Which one do you want to keep working on?</p>
      <div class="mfoot"><button class="k orange" data-mine>keep this one</button><button class="k grey" data-theirs>open the other one</button></div>`, m => {
      m.querySelector('[data-mine]').onclick = async () => { closeModal(); CL.queue = CL.queue.filter(x => x !== s.id); CL.state = 'up'; label(); const r = await pushSong(s.id, true); CL.state = r === 'ok' ? 'ok' : r; label(); };
      m.querySelector('[data-theirs]').onclick = async () => { closeModal(); stop(); CL.queue = CL.queue.filter(x => x !== s.id); busy(true, 'Getting the other version…');
        try { await keepCopy(s); const o = await pullSong(s.id); await loadAudio(refsOf(o)); loadSong(o, true); toast('Opened the other version. Yours is kept as “' + s.name + ' (this device)”'); } catch (e) { toast('Could not get the other version. Try again in a bit.'); }
        busy(false); };
    });
  }
  document.addEventListener('visibilitychange', async () => {
    if (document.hidden || !CL.user || CL.running) return;
    try { await cloudRefresh(); CL.state = 'ok'; label(); await checkCurrent(); runQueue(); } catch (e) { /* stays as it is */ }
  });
  function b64(u8) { let s = ''; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000)); return btoa(s); }
  function unb64(s) { const b = atob(s), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }
  function downloadSong() {
    const ids = new Set(P.tracks.flatMap(t => t.clips.filter(c => c.audio).map(c => c.audio))); const A = {};
    for (const id of ids) { const b = audio.get(id); if (!b) continue; A[id] = { sr: b.sampleRate, ch: [] }; for (let c = 0; c < b.numberOfChannels; c++) { const d = b.getChannelData(c), i16 = new Int16Array(d.length); for (let i = 0; i < d.length; i++) i16[i] = clamp(d[i], -1, 1) * 32767; A[id].ch.push(b64(new Uint8Array(i16.buffer))); } }
    const blob = new Blob([JSON.stringify({ st1: 1, song: P, audio: A })], { type: 'application/json' });
    dl(blob, safeName() + '.st1');
  }
  async function openSongFile(f) {
    try {
      const j = JSON.parse(await f.text()); if (!j.st1 || !j.song) throw 0; ensureCtx(true);
      for (const [id, a] of Object.entries(j.audio || {})) { const chs = a.ch.map(s => new Int16Array(unb64(s).buffer)); const b = ctx.createBuffer(chs.length, chs[0].length, a.sr); chs.forEach((d, c) => { const f32 = b.getChannelData(c); for (let i = 0; i < d.length; i++) f32[i] = d[i] / 32767; }); audio.set(id, b); makePeaks(id); saveAudio(id, b); }
      const s = j.song; const ex = await idb('songs', 'readonly', st => st.get(s.id)).catch(() => null); if (ex) { s.id = uid(); s.name += ' (opened)'; }
      stop(); loadSong(s); toast('Opened “' + s.name + '”');
    } catch (e) { toast('That is not an ST-1 song file'); }
  }
  const safeName = () => (P.name || 'song').replace(/[^\w\- ]+/g, '').trim().replace(/\s+/g, '-').toLowerCase() || 'song';
  function dl(blob, name) { const a = el('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 2000); }
  // o: { from, to (beats), sr, exact (cut notes at `to`), tail (s) }. The result starts with 0.05 s of lead-in.
  async function renderMix(o = {}) {
    const from = o.from ?? 0, end = o.to ?? songEnd(); if (!(end > from)) return null;
    ensureCtx(true); const sr = o.sr || ctx.sampleRate, sp = spb(), len = (end - from) * sp + (o.tail ?? 3) + 0.05;
    const oc = new OfflineAudioContext(2, Math.ceil(len * sr), sr);
    const M = buildMaster(oc, oc.destination); M.vol.gain.value = P.mvol;
    const S = new Map(), envx = { bpm: P.bpm };
    for (const t of P.tracks) { const s = buildStrip(oc, t, M.input, envx); s.pan.pan.value = t.pan; s.vol.gain.value = audible(t) ? t.vol : 0; for (const n of s.fx) if (n && n.tempo) n.tempo(); S.set(t.id, s); }
    scheduleRange(oc, S, from, end + 0.001, b => 0.05 + (b - from) * sp, { fresh: true, until: o.exact ? end : undefined });
    if (o.onProgress && typeof oc.suspend === 'function') for (let t = 1; t < len - 0.5; t += 1) oc.suspend(t).then(() => { o.onProgress(t / len); oc.resume(); }).catch(() => {});
    return oc.startRendering();
  }
  // ---------------- export: MP3, WAV, FLAC, OGG (encoders run in js/enc.js, a worker)
  const EXPORT = {
    mp3: { name: 'MP3', ext: 'mp3', blurb: 'small, plays everywhere', q: [['128', '128 kbps'], ['192', '192 kbps'], ['320', '320 kbps']], def: '192' },
    wav: { name: 'WAV', ext: 'wav', blurb: 'full quality, big file', q: [['16', '16-bit'], ['24', '24-bit']], def: '16' },
    flac: { name: 'FLAC', ext: 'flac', blurb: 'full quality, about half the size of WAV', q: [['16', '16-bit']], def: '16' },
    ogg: { name: 'OGG', ext: 'ogg', blurb: 'Opus: small and great sounding', q: [['96', '96 kbps'], ['160', '160 kbps'], ['256', '256 kbps']], def: '160' },
  };
  const canOgg = () => typeof AudioEncoder !== 'undefined' && typeof AudioData !== 'undefined';
  function exportModal() {
    stop(); if (!songEnd()) return toast('Nothing to export yet');
    let st = {}; try { st = JSON.parse(localStorage.getItem('st1-export') || '{}'); } catch (e) {}
    const L = P.loop, hasLoop = L.e > L.s;
    let fmt = EXPORT[st.fmt] && (st.fmt !== 'ogg' || canOgg()) ? st.fmt : 'mp3', q = st.q || {}, what = st.what === 'loop' && hasLoop ? 'loop' : 'song';
    modal(`<h2>Export audio</h2><p>Mix your song down to a file you can play, share or upload.</p>
      <div class="exp">
        <div class="exrow"><label>format</label><div class="exfmt">${Object.entries(EXPORT).map(([k, f]) => `<button class="exf" data-f="${k}" ${k === 'ogg' && !canOgg() ? 'disabled title="This browser can’t make OGG files"' : ''}><b>${f.name}</b><small>${k === 'ogg' && !canOgg() ? 'not in this browser' : f.blurb}</small></button>`).join('')}</div></div>
        <div class="exrow"><label>quality</label><div class="chips" id="ex-q"></div></div>
        <div class="exrow"><label>what</label><div class="chips" id="ex-what"><button class="chip" data-w="song">whole song</button>${hasLoop ? `<button class="chip" data-w="loop">loop range · bars ${Math.floor(L.s / P.sig) + 1}–${Math.ceil(L.e / P.sig)}</button>` : ''}</div></div>
        <div class="exrow"><label for="ex-name">file name</label><div class="exname"><input id="ex-name" value="${esc(safeName())}" spellcheck="false"><span id="ex-ext"></span></div></div>
        <div class="exgo"><span class="hint" id="ex-note"></span><button class="k orange" id="ex-go">export</button></div>
      </div>`, sh => {
      const sync = () => {
        const f = EXPORT[fmt]; if (!f.q.some(([k]) => k === q[fmt])) q[fmt] = f.def;
        sh.querySelectorAll('.exf').forEach(b => b.classList.toggle('on', b.dataset.f === fmt));
        sh.querySelector('#ex-q').innerHTML = f.q.map(([k, n]) => `<button class="chip ${q[fmt] === k ? 'on' : ''}" data-q="${k}">${n}</button>`).join('');
        sh.querySelectorAll('#ex-what .chip').forEach(b => b.classList.toggle('on', b.dataset.w === what));
        sh.querySelector('#ex-ext').textContent = '.' + f.ext;
        sh.querySelector('#ex-note').textContent = what === 'loop' ? 'Cut to the exact loop length, with the echo tail wrapped to the start so it loops cleanly.' + (fmt === 'mp3' || fmt === 'ogg' ? ' For a perfectly seamless loop pick WAV or FLAC: ' + f.name + ' adds a few ms of silence.' : '') : 'Includes the reverb tail after the last note.';
      };
      sh.querySelector('.exfmt').onclick = e => { const b = e.target.closest('.exf'); if (b && !b.disabled) { fmt = b.dataset.f; sync(); } };
      sh.querySelector('#ex-q').onclick = e => { const b = e.target.closest('[data-q]'); if (b) { q[fmt] = b.dataset.q; sync(); } };
      sh.querySelector('#ex-what').onclick = e => { const b = e.target.closest('[data-w]'); if (b) { what = b.dataset.w; sync(); } };
      sh.querySelector('#ex-go').onclick = () => {
        const name = (sh.querySelector('#ex-name').value.trim() || safeName()).replace(/[\\/:*?"<>|]+/g, '-').slice(0, 80);
        localStorage.setItem('st1-export', JSON.stringify({ fmt, q, what })); closeModal();
        exportAudio(fmt, q[fmt], what, name);
      };
      sync();
    });
  }
  async function exportAudio(fmt, qual, what, name) {
    const f = EXPORT[fmt], L = P.loop, loop = what === 'loop' && L.e > L.s;
    busy(true, 'Mixing down “' + P.name + '”…');
    try {
      ensureCtx(true);
      let sr = ctx.sampleRate; if (fmt === 'ogg') sr = 48000; else if (fmt === 'mp3' && ![32000, 44100, 48000].includes(sr)) sr = 44100;
      const onProgress = p => busy(true, 'Mixing down “' + P.name + '”… ' + Math.round(p * 100) + '%');
      const buf = await renderMix(loop ? { from: L.s, to: L.e, exact: true, sr, onProgress } : { sr, onProgress });
      const lead = Math.round(0.05 * buf.sampleRate), src = [buf.getChannelData(0), buf.getChannelData(buf.numberOfChannels > 1 ? 1 : 0)];
      let ch;
      if (loop) { // exact length, with whatever rings past the end folded back onto the start
        const n = Math.round((L.e - L.s) * spb() * buf.sampleRate); ch = src.map(d => { const o = d.slice(lead, lead + n); for (let i = lead + n, j = 0; i < d.length; i++, j++) o[j % n] += d[i]; return o; });
      } else { // drop the silent tail, keep 0.1 s after the last sound
        let end = src[0].length; while (end > lead + buf.sampleRate && Math.abs(src[0][end - 1]) < 1e-4 && Math.abs(src[1][end - 1]) < 1e-4) end--;
        end = Math.min(src[0].length, end + Math.floor(buf.sampleRate * 0.1)); ch = src.map(d => d.slice(lead, end));
      }
      const blob = await encode(fmt, ch, buf.sampleRate, { bits: +qual, kbps: +qual, title: P.name }, p => busy(true, 'Making ' + f.name + '… ' + Math.round(p * 100) + '%'));
      dl(blob, name + '.' + f.ext); toast(f.name + ' saved · ' + (blob.size / 1048576).toFixed(1) + ' MB');
    } catch (e) { console.error(e); toast('Export failed: ' + e.message); }
    busy(false);
  }
  function encode(fmt, ch, sr, opt, onProgress) {
    return new Promise((res, rej) => {
      const w = new Worker('js/enc.js?v=1');
      w.onmessage = e => { const m = e.data; if (m.progress != null) onProgress && onProgress(m.progress); else { w.terminate(); m.error ? rej(new Error(m.error)) : res(m.done); } };
      w.onerror = e => { w.terminate(); rej(new Error(e.message || 'encoder failed')); };
      w.postMessage({ fmt, ch, sr, opt }, ch.map(c => c.buffer));
    });
  }
  function keysModal() {
    modal(`<h2>Keyboard shortcuts</h2><p>Musical typing (A W S E D…) works while the keys tab is open.</p><ul class="keyhelp">
      <li><b>Space</b>play / pause</li><li><b>R</b>record</li><li><b>Home</b>back to start</li><li><b>L</b>loop on / off, ▾ next to it sets the length</li><li><b>C</b>metronome</li><li><b>B</b>loops panel</li>
      <li><b>S</b>split at playhead</li><li><b>Del</b>delete selected</li><li><b>Ctrl+D</b>duplicate</li><li><b>Ctrl+C / V</b>copy / paste at playhead</li><li><b>Ctrl+Z</b>undo</li><li><b>Ctrl+Shift+Z</b>redo</li>
      <li><b>+ / −</b>zoom</li><li><b>Ctrl+wheel</b>zoom</li><li><b>Alt+drag</b>copy a region or note</li><li><b>Shift+drag</b>select notes (piano roll)</li><li><b>Arrows</b>move selected notes</li><li><b>Q</b>quantize notes</li><li><b>Ctrl+A</b>select all</li><li><b>Z / X</b>octave down / up</li></ul>
      <div class="mfoot"><button class="k grey" data-close>close</button></div>`);
  }
  function settingsModal() {
    const th = localStorage.getItem('hammi-theme') || 'auto', ac = localStorage.getItem('hammi-accent') || 'orange';
    modal(`<h2>Settings</h2><p>Mode and accent are shared with the rest of hammi.ca.</p>
      <div class="setrow"><div>Mode<small>light or dark</small></div><div class="opts" data-set="theme">${['light', 'dark', 'auto'].map(v => `<button class="k grey sm ${th === v ? 'on' : ''}" data-v="${v}">${v}</button>`).join('')}</div></div>
      <div class="setrow"><div>Accent<small>key and light colour</small></div><div class="opts" data-set="accent">${['orange', 'blue'].map(v => `<button class="k grey sm ${ac === v ? 'on' : ''}" data-v="${v}">${v}</button>`).join('')}</div></div>
      <div class="setrow"><div>MIDI keyboard<small>play and record from a USB keyboard (Chrome, Edge)</small></div><div class="opts"><button class="k grey sm" data-midi>connect</button></div></div>
      <div class="setrow"><div>Count-in<small>one bar of clicks before recording</small></div><div class="opts"><button class="k grey sm ${P.count ? 'on' : ''}" data-count>${P.count ? 'on' : 'off'}</button></div></div>
      <div class="mfoot"><button class="k grey" data-close>close</button></div>`, s => {
      s.querySelectorAll('[data-set] button').forEach(b => b.onclick = () => { const k = b.parentNode.dataset.set, v = b.dataset.v;
        if (k === 'theme') { if (v === 'auto') { localStorage.removeItem('hammi-theme'); delete document.documentElement.dataset.theme; } else { localStorage.setItem('hammi-theme', v); document.documentElement.dataset.theme = v; } }
        else { localStorage.setItem('hammi-accent', v); document.documentElement.classList.toggle('accent-blue', v === 'blue'); }
        settingsModal(); });
      s.querySelector('[data-midi]').onclick = () => midiInit(true);
      s.querySelector('[data-count]').onclick = () => { P.count = !P.count; commit(); syncTop(); settingsModal(); };
    });
  }

  // ---------------------------------------------------------------- top bar + keys
  function syncTop() {
    $('#pname').value = P.name; $('#bpm').value = P.bpm; $('#key').value = P.key + ':' + P.mode; $('#mvol').value = P.mvol;
    $('#metro-led').classList.toggle('on', P.metro); $('#t-metro').classList.toggle('on', P.metro);
    $('#count-led').classList.toggle('on', P.count); $('#t-count').classList.toggle('on', P.count);
    $('#sig').textContent = P.sig + '/4'; updLoop(); updLcd();
    document.title = (P.name || 'Untitled') + ' · ST-1 studio · hammi.ca';
  }
  function syncAll() { syncTop(); if (ctx) syncStrips(); renderArrange(); syncDock(); }
  function setBpm(v) {
    v = clamp(Math.round(v) || 100, 40, 240); if (v === P.bpm) { $('#bpm').value = v; return; }
    const was = T.playing; if (was) stop();
    const f = v / P.bpm; for (const t of P.tracks) for (const c of t.clips) if (c.audio) { c.len *= f; c.off = (c.off || 0) * f; }
    P.bpm = v; env.bpm = v; commit(); syncAll(); if (was) play();
  }
  function bindTop() {
    $('#t-play').onclick = toggle; $('#t-start').onclick = () => seek(0); $('#t-rec').onclick = record;
    $('#t-loopm').onclick = e => { const r = e.currentTarget.getBoundingClientRect(); loopMenu(r.left - 40, r.bottom + 4); };
    $('#t-loop').oncontextmenu = e => { e.preventDefault(); loopMenu(e.clientX, e.clientY + 6); };
    $('#rulerwrap').addEventListener('contextmenu', e => { e.preventDefault(); loopMenu(e.clientX, e.clientY + 6); });
    $('#t-loop').onclick = () => { if (P.loop.e <= P.loop.s) { const b = Math.floor(T.pos / P.sig) * P.sig; P.loop.s = b; P.loop.e = b + P.sig * 4; } P.loop.on = !P.loop.on; commit(); updLoop(); drawRuler(); };
    $('#t-metro').onclick = () => { P.metro = !P.metro; commit(); syncTop(); };
    $('#t-count').onclick = () => { P.count = !P.count; commit(); syncTop(); };
    $('#bpm').onchange = e => setBpm(+e.target.value);
    $('#bpm').onkeydown = e => { e.stopPropagation(); if (e.key === 'Enter') e.target.blur(); };
    $('#key').innerHTML = ['minor', 'major'].map(m => KEYS.map((k, i) => `<option value="${i}:${m}">${k} ${m === 'major' ? 'maj' : 'min'}</option>`).join('')).join('');
    $('#key').onchange = e => { const [k, m] = e.target.value.split(':'); P.key = +k; P.mode = m; commit(); drawRoll(); };
    $('#pname').onchange = e => { P.name = e.target.value.trim().slice(0, 60) || 'Untitled song'; commit(); syncTop(); };
    $('#pname').onkeydown = e => { e.stopPropagation(); if (e.key === 'Enter') e.target.blur(); };
    $('#mvol').oninput = e => { P.mvol = +e.target.value; if (master) master.vol.gain.value = P.mvol; };
    $('#mvol').onchange = () => commit();
    $('#b-file').onclick = fileMenu; $('#b-undo').onclick = undo; $('#b-redo').onclick = redo; $('#b-loops').onclick = () => toggleLoops(); $('#b-set').onclick = settingsModal;
    $('#b-add').onclick = addTrackModal; document.addEventListener('click', e => { if (e.target.id === 'b-add2') addTrackModal(); });
    $('#snap').onchange = e => { UI.snap = +e.target.value; };
    $('#z-in').onclick = () => zoom(1.25); $('#z-out').onclick = () => zoom(0.8);
    $('#tabs').addEventListener('click', e => { const b = e.target.closest('[data-tab]'); if (b) setTab(b.dataset.tab); });
    $('#b-dock').onclick = () => { $('#studio').classList.toggle('nodock'); };
    // dock size
    const sp = $('#split'); sp.addEventListener('pointerdown', e => { sp.setPointerCapture(e.pointerId); const y0 = e.clientY, h0 = UI.dockH; $('#studio').classList.remove('nodock');
      const mv = ev => { UI.dockH = clamp(h0 + (y0 - ev.clientY), 150, innerHeight * 0.72); $('#studio').style.setProperty('--dock', UI.dockH + 'px'); };
      const up = () => { sp.removeEventListener('pointermove', mv); sp.removeEventListener('pointerup', up); try { localStorage.setItem('st1-dock', UI.dockH); } catch (e) {} };
      sp.addEventListener('pointermove', mv); sp.addEventListener('pointerup', up); });
    document.addEventListener('pointerdown', e => { UI.focus = e.target.closest('#roll') ? 'roll' : e.target.closest('#arr') ? 'arr' : UI.focus; }, true);
    addEventListener('keydown', onKey); addEventListener('keyup', onKeyUp);
    addEventListener('beforeunload', () => { if (saveT) { clearTimeout(saveT); } });
    addEventListener('resize', () => { if (UI.tab === 'keys') renderKb(); });
  }
  const typing = new Set();
  function onKey(e) {
    const tg = e.target; if (tg.closest && tg.closest('input, select, textarea, [contenteditable]') && tg.type !== 'range') return;
    if (tg.closest && tg.closest('#menu') && e.key !== 'Escape') return; // the region volume slider owns its arrow keys
    if (!$('#modal').hidden) { if (e.key === 'Escape') closeModal(); return; }
    const k = e.key.toLowerCase(), mod = e.ctrlKey || e.metaKey;
    if (mod && k === 'z') { e.preventDefault(); e.shiftKey ? redo() : undo(); return; }
    if (mod && k === 'y') { e.preventDefault(); redo(); return; }
    if (mod && k === 's') { e.preventDefault(); save(); toast('Saved in this browser'); return; }
    const inRoll = UI.tab === 'notes' && UI.focus === 'roll' && curClip()[1];
    if (mod && k === 'a') { e.preventDefault(); if (inRoll) { PR.sel = new Set(curClip()[1].notes); reqRoll(); } else { UI.sel = new Set(P.tracks.flatMap(t => t.clips.map(c => c.id))); renderArrange(); } return; }
    if (mod && k === 'd') { e.preventDefault(); if (inRoll && PR.sel.size) { const [, c] = curClip(); const S = [...PR.sel]; const s0 = Math.min(...S.map(n => n.t)), e0 = Math.max(...S.map(n => n.t + n.d)); const cp = S.map(n => Object.assign({}, n, { t: n.t + (e0 - s0) })).filter(n => n.t < (c.clen || c.len)); c.notes.push(...cp); PR.sel = new Set(cp); commit(); reqRoll(); redrawClip(c.id); } else dupSel(); return; }
    if (mod && k === 'c') { if (!inRoll) copySel(); return; }
    if (mod && k === 'v') { if (!inRoll) paste(); return; }
    if (mod) return;
    if (e.code === 'Space') { e.preventDefault(); toggle(); return; }
    if (k === 'escape') { hideMenu(); if (inRoll) { PR.sel.clear(); reqRoll(); } else selectClip(null); return; }
    if (k === 'delete' || k === 'backspace') { e.preventDefault(); if (inRoll && PR.sel.size) $('#n-del').click(); else delSel(); return; }
    if (inRoll && PR.sel.size && e.key.startsWith('Arrow')) {
      e.preventDefault(); const [t, c] = curClip(); const g = gridV(); const G = rollGeom(t);
      for (const n of PR.sel) { if (e.key === 'ArrowLeft') n.t = Math.max(0, +(n.t - g).toFixed(4)); if (e.key === 'ArrowRight') n.t = Math.min((c.clen || c.len) - g, +(n.t + g).toFixed(4));
        if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { const d = e.key === 'ArrowUp' ? 1 : -1; if (G.drum) { const r = clamp(rowOf(G, n.p) - d, 0, G.nrows - 1); n.p = G.rows[r]; } else n.p = clamp(n.p + d * (e.shiftKey ? 12 : 1), 0, 127); } }
      commit(); reqRoll(); redrawClip(c.id); return;
    }
    // musical typing while the keys tab is open
    if (UI.tab === 'keys' && !$('#studio').classList.contains('nodock')) {
      const i = QW.indexOf(k);
      if (i >= 0) { e.preventDefault(); if (e.repeat || typing.has(k)) return; typing.add(k); noteOn(12 * (UI.oct + 1) + i, +$('#k-vel').value, 'q' + k); return; }
      if (k === 'z') { UI.oct = Math.max(0, UI.oct - 1); renderKb(); return; }
      if (k === 'x') { UI.oct = Math.min(7, UI.oct + 1); renderKb(); return; }
    }
    if (e.repeat) return;
    if (k === 'r') record();
    else if (k === 'home' || k === 'enter') seek(0);
    else if (k === 'l') $('#t-loop').click();
    else if (k === 'c') $('#t-metro').click();
    else if (k === 'b') toggleLoops();
    else if (k === 's') splitAt(T.playing ? curBeat() : T.pos);
    else if (k === 'q' && inRoll) $('#n-quant').click();
    else if (k === '=' || k === '+') zoom(1.25);
    else if (k === '-') zoom(0.8);
    else if (k === '?') keysModal();
  }
  function onKeyUp(e) { const k = e.key.toLowerCase(); if (typing.has(k)) { typing.delete(k); noteOff('q' + k); } }

  // ---------------------------------------------------------------- first song
  function demoSong() {
    const s = newSong(); s.name = 'First song'; s.bpm = 90; s.key = 0; s.mode = 'minor';
    P = s;
    const L = id => ST.LOOPS.find(l => l.id === id);
    const put = (lid, kind, start, len, name, color) => { const l = L(lid); const t = addTrack(kind, l.inst, name); t.color = color; const c = { id: uid(), start, len, clen: l.beats, off: 0, name: l.name, notes: l.notes.map(n => Object.assign({}, n)) }; t.clips.push(c); return t; };
    put('hiphop-d0', 'drums', 0, 32, 'Drums', COLORS[0]);
    put('hiphop-b0', 'inst', 0, 32, 'Bass', COLORS[3]);
    const k = put('hiphop-c0', 'inst', 0, 32, 'Keys', COLORS[1]); k.vol = 0.65; k.fx.push({ id: uid(), type: 'tape', on: true, p: ST.fxDefaults('tape') }, { id: uid(), type: 'reverb', on: true, p: Object.assign(ST.fxDefaults('reverb'), { size: 'Room', mix: 0.2 }) });
    const m = put('hiphop-m0', 'inst', 16, 16, 'Vibes', COLORS[2]); m.vol = 0.8; m.fx.push({ id: uid(), type: 'delay', on: true, p: Object.assign(ST.fxDefaults('delay'), { mix: 0.2 }) });
    UI.track = s.tracks[0].id; return s;
  }

  // ---------------------------------------------------------------- start
  async function init() {
    try { UI.ppb = +localStorage.getItem('st1-zoom') || 28; UI.dockH = +localStorage.getItem('st1-dock') || 300; } catch (e) {}
    $('#studio').style.setProperty('--dock', UI.dockH + 'px');
    bindTop(); bindArrange(); bindRoll(); bindFx(); bindKb(); bindLoops(); bindChords();
    let s = null;
    try { const last = localStorage.getItem('st1-last'); if (last) s = await idb('songs', 'readonly', st => st.get(last)); if (!s) { const all = await listSongs(); s = all[0]; } } catch (e) {}
    if (s) { migrate(s); const ids = s.tracks.flatMap(t => t.clips.filter(c => c.audio).map(c => c.audio)); await loadAudio(ids).catch(() => {}); loadSong(s, true);
      if (ids.some(id => !audio.has(id))) loadAudio(ids).then(() => { renderArrange(); if (ids.some(id => !audio.has(id))) toast('Some recordings in this song could not be loaded'); }).catch(() => {}); }
    else { loadSong(demoSong()); }
    toggleLoops(localStorage.getItem('st1-loops') !== '0' && innerWidth > 1180);
    setTab(UI.clip ? 'notes' : 'keys');
    if (navigator.permissions && navigator.permissions.query) navigator.permissions.query({ name: 'midi' }).then(r => { if (r.state === 'granted') midiInit(false); }).catch(() => {});
    cloudStart();
    window.__st1 = { CL, cloudRefresh, runQueue, pullSong, exportAudio, encode, get P() { return P; }, MIC, audio, strips, renderArrange, analysis: () => analysis(null), T, UI, PR, play, stop, renderMix, insertLoop, addTrack, curBeat, commit, syncAll };
  }
  init();
})();
