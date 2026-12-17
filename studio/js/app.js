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
    $('#saved').textContent = 'saving';
    clearTimeout(saveT);
    saveT = setTimeout(async () => {
      try { P.updated = Date.now(); await idb('songs', 'readwrite', s => s.put(JSON.parse(JSON.stringify(P)))); localStorage.setItem('st1-last', P.id); $('#saved').textContent = 'saved'; }
      catch (e) { $('#saved').textContent = 'not saved'; }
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
    for (const t of (opt.aud ? P.tracks.concat([opt.aud]) : P.tracks)) {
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
          const src = c.createBufferSource(); src.buffer = buf; const g = c.createGain(), base = cl.gain ?? 1; src.connect(g); g.connect(s.input);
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
            let out = s.input;
            if (cl.fi || cl.fo) { // a note inside a fade gets its own gain that follows the fade while it rings
              const [fi, fo] = fadeLens(cl), x0 = pos - cl.start, x1 = x0 + d;
              if (x0 < fi || x1 > cl.len - fo) {
                const fg = c.createGain(), tt = x => Math.max(b2t(cl.start + x), c.currentTime); fg.connect(s.input); out = fg;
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
    T.counting = mode === 'hum' || (mode === 'rec' && P.count);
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
    const L = P.loop; const looping = L.on && L.e > L.s && !T.rec && !T.hum;
    let guard = 0;
    while (guard++ < 4) {
      const endB = T.a.b + (horizon - T.a.t) / spb();
      if (endB <= T.sched) break;
      const metro = P.metro || (T.counting && T.sched < T.countEnd);
      if (looping && T.sched < L.e && endB >= L.e) {
        scheduleRange(ctx, strips, T.sched, L.e, b2t, { fresh: T.fresh, until: L.e, metro, metroDest: ctx.destination, aud: T.aud });
        T.prevA = T.a; T.a = { t: b2t(L.e), b: L.s }; T.sched = L.s; T.fresh = true; continue;
      }
      const to = endB;
      if (T.counting && T.sched < T.countEnd && to > T.countEnd && !P.metro) {
        scheduleRange(ctx, strips, T.sched, T.countEnd, b2t, { fresh: T.fresh, metro: true, metroDest: ctx.destination, aud: T.aud });
        T.sched = T.countEnd; T.fresh = true; continue;
      }
      scheduleRange(ctx, strips, T.sched, to, b2t, { fresh: T.fresh, until: looping ? L.e : undefined, metro, metroDest: ctx.destination, aud: T.aud });
      T.sched = to; T.fresh = false;
    }
    // drop finished voices
    const now = ctx.currentTime;
    for (const s of strips.values()) { if (s.voices.length > 64) s.voices = s.voices.filter(x => x.end > now); }
    // song end
    if (T.hum) { if (curBeat() >= T.hum.end) humFinish(); return; }
    if (!looping && !T.rec && curBeat() > songEnd() + 1 && songEnd() > 0) { stop(); T.pos = 0; drawPlayhead(); }
  }
  function stop() {
    if (!T.playing) return;
    const b = curBeat();
    T.playing = false; clearInterval(T.timer);
    const now = ctx.currentTime;
    for (const s of strips.values()) { for (const x of s.voices) x.v.kill ? x.v.kill(now) : x.v.stop(now); s.voices = []; for (const src of s.src) try { src.stop(now); } catch (e) {} s.src = []; if (s.auto) { s.auto.gain.cancelScheduledValues(0); s.auto.gain.setTargetAtTime(1, now, 0.02); } }
    if (T.rec) finishRec();
    if (T.hum) humFinish(true);
    if (T.aud) { T.aud = null; audUi(); }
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
    if (UI.tab === 'sprout' && UI.clip) drawSprout();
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
    const v = ST.play(ctx, s.input, t.inst, p, vel, ctx.currentTime);
    live.set(key, { v, p, vel, b: T.playing ? curBeat() : null, tid: t.id });
    kbLight(p, true);
  }
  function noteOff(key) {
    const x = live.get(key); if (!x) return; live.delete(key);
    x.v.stop(ctx.currentTime); kbLight(x.p, false);
    if (T.rec && R.kind === 'midi' && x.tid === R.tid && x.b != null) {
      let b = x.b; const e = curBeat();
      if (b < T.countEnd) { if (T.countEnd - b < 0.5) b = T.countEnd; else return; }
      R.notes.push({ p: x.p, t: b, d: Math.max(0.06, e - b), v: x.vel });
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
  const MIC_PRE = ['', 'Clean vocal', 'Radio voice', 'Telephone', 'Space echo', 'Big hall', 'Dreamy', 'Underwater', 'Lo-fi tape', 'Crunch amp'];
  const preOn = (t, n) => n === '' ? !t.fx.length : !!FX_PRE[n] && t.fx.length === FX_PRE[n].length && FX_PRE[n].every(([k], i) => t.fx[i].type === k);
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
    d.innerHTML = `<span class="cn">${esc(c.name || t.name)}</span><canvas></canvas><span class="fade i"></span><span class="fade o"></span><span class="eh l" data-h="l"></span><span class="eh r" data-h="r"></span><span class="fh i" data-f="fi" title="Drag to fade in · double-click to remove"></span><span class="fh o" data-f="fo" title="Drag to fade out · double-click to remove"></span>`;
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
      for (let x = 0; x < w; x++) { const b = (c.off || 0) + x / sx; const i = Math.floor(b * per) * 2; if (i >= pk.length) break; const lo = pk[i], hi = pk[i + 1]; g.rect(x, mid - hi * mid * 0.95, 1, Math.max(1, (hi - lo) * mid * 0.95)); }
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
  function fadeCss(d, c) { const [fi, fo] = fadeLens(c), W = beatW(); d.style.setProperty('--fi', fi * W + 'px'); d.style.setProperty('--fo', fo * W + 'px'); d.classList.toggle('faded', fi > 0 || fo > 0); }
  function redrawClip(id) { const [t, c] = clipOf(id); const d = document.querySelector(`.clip[data-c="${id}"]`); if (t && d) { d.querySelector('.cn').textContent = c.name || t.name; drawClip(d, t, c); } }
  function drawRuler() {
    const cv = $('#ruler'), w = P.bars * barW(), dpr = Math.min(2, devicePixelRatio || 1), h = 34;
    const vis = Math.min(w, 16000);
    cv.width = vis * dpr; cv.height = h * dpr; cv.style.width = vis + 'px';
    const g = cv.getContext('2d'); g.scale(dpr, dpr); g.clearRect(0, 0, vis, h);
    const L = P.loop;
    if (L.e > L.s) { g.fillStyle = L.on ? 'rgba(255,90,31,.32)' : 'rgba(255,255,255,.08)'; g.fillRect(L.s * beatW(), 0, (L.e - L.s) * beatW(), 11); g.fillStyle = L.on ? '#ff5a1f' : '#555'; g.fillRect(L.s * beatW(), 0, 2, 11); g.fillRect(L.e * beatW() - 2, 0, 2, 11); }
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
    if (UI.tab === 'sprout') drawSprout();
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
    showMenu(e.clientX, e.clientY, [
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
        made = { p, t: +st.toFixed(4), d: G.drum ? Math.min(grid, 0.25) : PR.lastLen, v: 0.8 };
        c.notes.push(made); PR.sel = new Set([made]); mode = G.drum ? 'move' : 'len'; notes = [{ n: made, t: made.t, p: made.p, d: made.d }];
        previewNote(t, p);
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
    $('#nclen').onchange = e => { const [t, c] = curClip(); if (!c) return; const v = +e.target.value; c.clen = v; c.notes = c.notes.filter(n => n.t < v); for (const n of c.notes) n.d = Math.min(n.d, v - n.t); if (c.len < v) c.len = v; extendBars(); commit(); renderArrange(); reqRoll(); };
    $('#ngrid').onchange = () => reqRoll();
    UI.fits = localStorage.getItem('st1-fits') !== '0'; $('#n-fits').classList.toggle('on', UI.fits);
    $('#n-fits').onclick = () => { UI.fits = !UI.fits; $('#n-fits').classList.toggle('on', UI.fits); try { localStorage.setItem('st1-fits', UI.fits ? '1' : '0'); } catch (e) {} reqRoll(); };
  }
  function syncRollTools() {
    const [t, c] = curClip(); const sel = $('#nclen');
    $('#ntools').classList.toggle('off', !c);
    if (!c) { sel.innerHTML = ''; return; }
    const cur = c.clen || c.len; const opts = [...new Set([1, 2, 4, 8, 16, 32, 64].map(b => b * P.sig / 4).concat([P.sig, P.sig * 2, P.sig * 4, P.sig * 8, P.sig * 16, cur]))].sort((a, b) => a - b);
    sel.innerHTML = opts.map(v => `<option value="${v}" ${Math.abs(v - cur) < 1e-6 ? 'selected' : ''}>${v % P.sig === 0 ? (v / P.sig) + (v === P.sig ? ' bar' : ' bars') : v + ' beats'}</option>`).join('');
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
    if (UI.tab === 'sound') renderSound(); else if (UI.tab === 'fx') renderRack(); else if (UI.tab === 'keys') renderKb(); else if (UI.tab === 'notes') { drawRoll(true); syncRollTools(); } else if (UI.tab === 'sprout') drawSprout(); else if (UI.tab === 'ideas') renderIdeas();
  }
  function renderSound() {
    const box = $('#soundlist'), t = track(UI.track); box.innerHTML = '';
    if (!t) { box.innerHTML = '<p class="info">Add a track to pick its sound.</p>'; return; }
    if (t.kind === 'audio') { renderMicPanel(box, t); return; }
    const groups = t.kind === 'drums' ? [['Drum kits', Object.entries(ST.KITS).map(([k, n]) => ['kit:' + k, n])]] : ST.INST_GROUPS.map(g => [g, Object.values(ST.INST).filter(i => i.group === g).map(i => [i.id, i.name])]);
    if (t.kind === 'drums') box.insertAdjacentHTML('beforeend', '<p class="info">Each kit is built from scratch by the studio. Pick one and the pads in the notes tab play it.</p>');
    for (const [g, list] of groups) {
      const d = el('div', 'sgrp'); d.innerHTML = `<h3 class="legend"><span>${esc(g)}</span><span class="ln"></span><span class="dim">${list.length}</span></h3><div class="opts"></div>`;
      for (const [id, n] of list) { const b = el('button', 'sopt' + (t.inst === id ? ' on' : ''), `<span class="led"></span>${esc(n)}`); b.onclick = () => {
        const old = instName(t.inst); t.inst = id; if (t.name === old || t.name === 'Drums') t.name = instName(id);
        commit(); renderArrange(); syncDock(); ensureCtx(); ST.warm(ctx, id, [48, 55, 60, 64, 67, 72]);
        setTimeout(() => { if (t.kind === 'drums') { [36, 42, 38, 42].forEach((p, i) => setTimeout(() => previewNote(t, p), i * 160)); } else { [60, 64, 67].forEach((p, i) => setTimeout(() => previewNote(t, p, 0.7), i * 140)); } }, 30);
      }; d.querySelector('.opts').appendChild(b); }
      box.appendChild(d);
    }
  }
  function fmtVal(d, v) {
    if (d.opts) return v;
    if (d.u === 'Hz') return v >= 1000 ? (v / 1000).toFixed(v >= 10000 ? 0 : 1) + 'k' : Math.round(v) + '';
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
  const FX_PRE = {
    'Clean vocal': [['eq', { low: -3, high: 3 }], ['compressor', { thr: -22, ratio: 3, gain: 5 }], ['reverb', { size: 'Studio', mix: 0.2 }]],
    'Radio voice': [['filter', { type: 'bandpass', freq: 1600, q: 1.2 }], ['distortion', { drive: 4, mix: 0.5, out: -3 }]],
    'Telephone': [['filter', { type: 'bandpass', freq: 1800, q: 3 }], ['eq', { mid: 8, mf: 1800 }], ['bitcrusher', { bits: 7, mix: 0.5 }]],
    'Lo-fi tape': [['tape', { wow: 0.5, sat: 2.5 }], ['bitcrusher', { bits: 9, mix: 0.35 }], ['filter', { freq: 4500 }]],
    'Space echo': [['delay', { time: '1/4d', fb: 0.5, mix: 0.3 }], ['reverb', { size: 'Hall', mix: 0.3 }]],
    'Big hall': [['reverb', { size: 'Church', mix: 0.45 }]],
    'Wide chorus': [['chorus', { mix: 0.5 }], ['width', { w: 0.8 }]],
    'Crunch amp': [['distortion', { drive: 12, tone: 4500 }], ['eq', { mid: 4, mf: 900 }], ['reverb', { size: 'Room', mix: 0.15 }]],
    'Punchy drums': [['compressor', { thr: -20, ratio: 4, att: 0.02, gain: 5 }], ['eq', { low: 3, high: 2 }]],
    'Auto-wah': [['filter', { type: 'bandpass', freq: 900, q: 4, rate: '1/8', depth: 0.7 }]],
    'Underwater': [['filter', { freq: 450, q: 6 }], ['chorus', { rate: 0.3, depth: 0.9, mix: 0.6 }]],
    'Dreamy': [['chorus', { mix: 0.4 }], ['delay', { time: '1/8d', fb: 0.45, mix: 0.25 }], ['reverb', { size: 'Huge', mix: 0.4 }]],
    'Stutter': [['tremolo', { rate: '1/16', depth: 1, shape: 'square' }]],
    'Jet': [['flanger', { rate: 0.15, fb: 0.75, mix: 0.6 }]],
  };
  function renderRack() {
    const rack = $('#rack'), t = track(UI.track); rack.innerHTML = '';
    const pre = $('#fx-pre'); if (!pre.options.length) pre.innerHTML = '<option value="">pick…</option>' + Object.keys(FX_PRE).map(k => `<option>${k}</option>`).join('');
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

  // ---------------------------------------------------------------- sprout (Loopsprout, built in)
  // Loopsprout's way of making music: a mood, four chords, a scale grid where cells that fit the chord glow,
  // spark buttons, and humming a tune into notes. It edits the selected region, so everything stays in the song.
  const MAJ = [0, 2, 4, 5, 7, 9, 11], MIN = [0, 2, 3, 5, 7, 8, 10], DOR = [0, 2, 3, 5, 7, 9, 10], ALL7 = [0, 1, 2, 3, 4, 5, 6];
  const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];
  const MOODS = {
    dreamy: { name: 'Dreamy', mode: MAJ, mel: [0, 1, 2, 4, 5], bpm: 92, inst: 'bright', pad: 'glasspad', bass: 'subbass', kit: 'kit:lofi', beat: 'soft', bassPat: [0, 4] },
    chill: { name: 'Lo-fi chill', mode: DOR, mel: [0, 2, 3, 4, 6], bpm: 80, inst: 'epiano', pad: 'warmpad', bass: 'fingerbass', kit: 'kit:lofi', beat: 'lofi', bassPat: [0, 3, 6] },
    hype: { name: 'Hype', mode: MIN, mel: [0, 2, 3, 4, 6], bpm: 140, inst: 'pluck', pad: 'strings', bass: '808', kit: 'kit:trap', beat: 'trap', bassPat: [0, 2, 3, 6] },
    sad: { name: 'Rainy', mode: MIN, mel: ALL7, bpm: 72, inst: 'upright', pad: 'airpad', bass: 'subbass', kit: 'kit:acoustic', beat: 'soft', bassPat: [0] },
    retro: { name: '8-bit', mode: MAJ, mel: ALL7, bpm: 120, inst: 'chip', pad: 'square', bass: 'chip', kit: 'kit:electro', beat: 'disco', bassPat: [0, 2, 4, 6] }
  };
  const SBEATS = { soft: ['x.....x.', '....x...', '........', 'x.x.x.x.'], lofi: ['x....x..', '..x...x.', '........', 'xxxxxxxx'], trap: ['x..x....', '........', '....x...', 'xxxxxxxx'], disco: ['x.x.x.x.', '..x...x.', '..x...x.', '.x.x.x.x'] };
  const PROGS = [[0, 5, 3, 4], [0, 4, 5, 3], [5, 3, 0, 4], [0, 3, 4, 3], [0, 5, 2, 6], [0, 2, 3, 4], [0, 6, 5, 4], [3, 4, 0, 5], [0, 3, 0, 4], [5, 6, 0, 0], [0, 4, 3, 4], [0, 3, 5, 4], [5, 4, 3, 4], [0, 2, 5, 3]];
  const BASS_PATS = [[0, 4], [0, 3, 6], [0, 2, 4, 6], [0, 3, 4, 7], [0, 6], [0, 1, 4, 5]];
  const FLAV = [[0, 2, 4], [0, 2, 4, 6], [0, 1, 4], [0, 3, 4], [0, 2, 4, 8]];
  const SDRUMS = [36, 38, 39, 42, 46, 37, 45, 49];
  const SP = { busy: false };
  const mood = () => MOODS[P.sprout.mood] || MOODS.dreamy;
  const degSemi = (m, i) => m.mode[((i % 7) + 7) % 7] + 12 * Math.floor(i / 7);
  const chordSemis = (m, c) => FLAV[(c / 7) | 0].map(k => degSemi(m, c % 7 + k));
  const chordTones = c => FLAV[(c / 7) | 0].map(k => (c % 7 + k) % 7);
  function quality(m, d) { const x = chordSemis(m, d % 7); return x[2] - x[0] === 6 ? 'dim' : x[1] - x[0] === 3 ? 'min' : 'maj'; }
  function chordLabel(m, c) { const d = c % 7, f = (c / 7) | 0, q = quality(m, d), x = chordSemis(m, c); let suf = ['', '7', 'sus2', 'sus4', 'add9'][f];
    if (f === 0) suf = q === 'min' ? 'm' : q === 'dim' ? '°' : ''; else if (f === 1) suf = x[3] - x[0] === 11 ? 'maj7' : q === 'min' ? 'm7' : q === 'dim' ? 'm7♭5' : '7'; else if (f === 4 && q === 'min') suf = 'madd9';
    return KEYS[(P.key + m.mode[d]) % 12] + suf + ' · ' + (q === 'maj' ? ROMAN[d] : ROMAN[d].toLowerCase()); }
  const chordAt = beatAbs => P.sprout.chords[((Math.floor(beatAbs / P.sig) % 4) + 4) % 4];
  const isBassTrack = t => t.kind === 'inst' && (ST.INST[t.inst] || {}).group === 'Bass';
  function sRows(t) {
    if (t.kind === 'drums') return SDRUMS.map(p => ({ p, name: ST.DRUMS.find(d => d.p === p).n }));
    const m = mood(), bass = isBassTrack(t), scale = bass ? ALL7 : m.mel;
    let base = (bass ? 36 : 60) + P.key; if (P.key > 7) base -= 12;
    const out = []; for (let o = 0; out.length < 15; o++) for (const d of scale) if (out.length < 15) out.push({ deg: d, p: base + 12 * o + m.mode[d] });
    return out;
  }
  const sStep = t => t.kind === 'drums' ? 0.25 : 0.5;
  // which grid cells are on, from the region's notes (notes that don't sit on the grid are left alone)
  function sCells(t, c, rows, step, steps) {
    const cells = rows.map(() => new Array(steps).fill(false)), byP = new Map(rows.map((r, i) => [r.p, i])); let off = 0;
    for (const n of c.notes) {
      const r = byP.get(n.p), a = n.t / step, l = n.d / step;
      const aligned = r != null && Math.abs(a - Math.round(a)) < 0.02;
      if (!aligned) { off++; continue; }
      const s0 = Math.round(a), len = t.kind === 'drums' ? 1 : Math.max(1, Math.round(l));
      for (let k = 0; k < len && s0 + k < steps; k++) cells[r][s0 + k] = true;
    }
    return { cells, off };
  }
  function sWriteRow(t, c, rows, step, r, row) {
    const p = rows[r].p;
    c.notes = c.notes.filter(n => { if (n.p !== p) return true; const a = n.t / step; return !(Math.abs(a - Math.round(a)) < 0.02); });
    for (let s = 0; s < row.length; s++) {
      if (!row[s]) continue;
      if (t.kind === 'drums') { c.notes.push({ p, t: +(s * step).toFixed(4), d: step, v: (s * step) % 1 === 0 ? 0.9 : 0.7 }); continue; }
      let e = s; while (e + 1 < row.length && row[e + 1]) e++;
      c.notes.push({ p, t: +(s * step).toFixed(4), d: +((e - s + 1) * step).toFixed(4), v: s % 2 === 0 ? 0.82 : 0.7 }); s = e;
    }
  }
  function sGeom() {
    const [t, c] = curClip(); if (!c) return null;
    const box = $('#sgrid'), w = box.clientWidth, h = box.clientHeight; if (!w || !h) return null;
    const rows = sRows(t), step = sStep(t), clen = c.clen || c.len, steps = Math.max(1, Math.min(Math.round(clen / step), Math.round(8 * P.sig / step)));
    const LW = t.kind === 'drums' ? 92 : 54, TOPS = 26, cw = (w - LW - 8) / steps, rh = (h - TOPS - 6) / rows.length;
    return { t, c, rows, step, steps, LW, TOPS, cw, rh, w, h };
  }
  function drawSprout() {
    const G = sGeom(); const [, c] = curClip();
    $('#sgempty').hidden = !!c; renderMoods();
    $('#sp-mel').disabled = !c || G?.t.kind === 'drums'; $('#sp-beat').disabled = !c || G?.t.kind !== 'drums'; $('#sp-hum').disabled = (!c || G?.t.kind === 'drums') && !T.hum; $('#sp-clr').disabled = !c;
    if (!G) return;
    const { t, rows, step, steps, LW, TOPS, cw, rh, w, h } = G;
    const cv = $('#sgc'), dpr = Math.min(2, devicePixelRatio || 1);
    if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
    const g = cv.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.fillStyle = '#0b0b0c'; g.fillRect(0, 0, w, h);
    const { cells, off } = sCells(t, G.c, rows, step, steps); G.cells = cells; SP.geom = G;
    const m = mood(), perBar = P.sig / step, absStart = G.c.start - (G.c.off || 0);
    const rel = curBeat() - G.c.start, clen = G.c.clen || G.c.len;
    const nowS = (T.playing && rel >= 0 && rel < G.c.len) ? Math.floor((((rel + (G.c.off || 0)) % clen) + clen) % clen / step) : -1;
    // chord strip
    g.font = '400 10.5px "IBM Plex Mono", monospace'; g.textBaseline = 'middle';
    for (let b = 0; b * perBar < steps; b++) {
      const x = LW + b * perBar * cw, bw = Math.min(perBar, steps - b * perBar) * cw - 3, ch = chordAt(absStart + b * P.sig);
      g.fillStyle = SP.hoverBar === b ? '#262628' : '#18181a'; g.fillRect(x, 4, bw, TOPS - 9);
      g.fillStyle = t.kind === 'drums' ? '#5a5a58' : '#ff6a33'; g.fillText(chordLabel(m, ch), x + 7, 4 + (TOPS - 9) / 2, bw - 10);
    }
    g.fillStyle = '#6d6d6a'; g.fillText(t.kind === 'drums' ? 'beat' : 'chord', 8, 4 + (TOPS - 9) / 2);
    // rows (high notes on top)
    for (let i = 0; i < rows.length; i++) {
      const r = t.kind === 'drums' ? i : rows.length - 1 - i, y = TOPS + i * rh;
      g.fillStyle = '#8d8d8a'; g.fillText(t.kind === 'drums' ? rows[r].name : NOTE(rows[r].p), 8, y + rh / 2);
      for (let s = 0; s < steps; s++) {
        const x = LW + s * cw, beatAbs = absStart + s * step;
        const fits = t.kind !== 'drums' && chordTones(chordAt(beatAbs)).includes(rows[r].deg);
        const on = cells[r][s], cont = on && s > 0 && cells[r][s - 1] && t.kind !== 'drums';
        const gx = cont ? x - 2 : x + 1, gw = cont ? cw + 1 : cw - 2;
        if (on) { g.fillStyle = t.color; g.fillRect(gx, y + 1.5, gw, rh - 3); }
        else { g.fillStyle = s === nowS ? '#2a2a2c' : fits ? 'rgba(255,90,31,.16)' : (s % perBar === 0 ? '#1a1a1c' : '#141415'); g.fillRect(x + 1, y + 1.5, cw - 2, rh - 3); }
        if (on && s === nowS) { g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(gx, y + 1.5, gw, rh - 3); }
      }
    }
    for (let b = 1; b * perBar < steps; b++) { g.fillStyle = '#3a3a3c'; g.fillRect(LW + b * perBar * cw - 1, TOPS, 1, h - TOPS); }
    $('#sp-hint').textContent = SP.msg || (off ? off + ' note' + (off > 1 ? 's' : '') + ' in this region sit off the sprout grid. They stay as they are; edit them in the notes tab.' : t.kind === 'drums' ? 'Click a cell for a hit. Drag to paint. Spark a beat for a pattern that fits the mood.' : 'Glowing cells fit the chord. Drag across a row for a long note. Click a chord to change it, shift-click for 7ths and sus.');
  }
  let sRaf = 0; const reqSprout = () => { if (!sRaf) sRaf = requestAnimationFrame(() => { sRaf = 0; drawSprout(); }); };
  function renderMoods() {
    const box = $('#moods'); if (box.children.length !== 5) box.innerHTML = Object.entries(MOODS).map(([k, m]) => `<button class="chip" data-m="${k}" title="${m.bpm} bpm feel">${m.name}</button>`).join('');
    box.querySelectorAll('.chip').forEach(b => b.classList.toggle('on', b.dataset.m === P.sprout.mood));
  }
  function sparkMelodyInto(t, c) {
    const m = mood(), rows = sRows(t), step = 0.5, clen = c.clen || c.len, steps = Math.round(clen / step), absStart = c.start - (c.off || 0);
    const cells = rows.map(() => new Array(steps).fill(false));
    if (isBassTrack(t)) {
      const pat = Math.random() < 0.5 ? m.bassPat : BASS_PATS[Math.floor(Math.random() * BASS_PATS.length)], per = P.sig * 2;
      for (let b = 0; b * per < steps; b++) { const d = chordAt(absStart + b * P.sig) % 7; pat.forEach((o, i) => { const next = pat[i + 1] ?? per, len = Math.max(1, Math.min(next - o, 3)), r = d + (Math.random() < 0.3 && i > 0 ? 7 : 0); for (let k = 0; k < len && b * per + o + k < steps; k++) cells[r][b * per + o + k] = true; }); }
    } else {
      let prev = 6 + Math.floor(Math.random() * 3), s = 0; const per = P.sig * 2;
      while (s < steps) {
        const tones = chordTones(chordAt(absStart + s * step)), pr = s % per === 0 ? 0.95 : s % 2 === 0 ? 0.6 : 0.22;
        if (Math.random() < pr) {
          const fit = Math.random() < 0.8, ok = r => !fit || tones.includes(rows[r].deg);
          let cands = []; for (let r = 0; r < rows.length; r++) if (Math.abs(r - prev) <= 3 && ok(r)) cands.push(r);
          if (!cands.length) { for (let r = 0; r < rows.length; r++) if (ok(r)) cands.push(r); cands.sort((a, b) => Math.abs(a - prev) - Math.abs(b - prev)); cands = cands.slice(0, 1); }
          const r = cands.length ? cands[Math.floor(Math.random() * cands.length)] : prev; let len = Math.random() < 0.35 ? 2 : 1; if (s % per === per - 2 && Math.random() < 0.5) len = 2;
          for (let i = 0; i < len && s < steps; i++, s++) cells[r][s] = true; prev = r; if (Math.random() < 0.3) s++;
        } else s++;
      }
    }
    c.notes = []; cells.forEach((row, r) => sWriteRow(t, c, rows, step, r, row));
  }
  function sparkBeatInto(t, c) {
    const m = mood(), styles = Object.keys(SBEATS), pick = Math.random() < 0.6 ? m.beat : styles[Math.floor(Math.random() * styles.length)], pat = SBEATS[pick];
    const step = 0.25, steps = Math.round((c.clen || c.len) / step), lanes = [36, 38, 39, 42]; c.notes = [];
    for (let s = 0; s < steps; s += 2) { const i8 = (s / 2) % 8; pat.forEach((p, li) => { if (p[i8] === 'x') c.notes.push({ p: lanes[li], t: s * step, d: step, v: li === 3 && i8 % 2 ? 0.6 : 0.9 }); }); }
    const bars = steps / (P.sig * 4);
    for (let s = 0; s < steps; s++) {
      const t0 = s * step;
      if (s % 8 === 7 && Math.random() < 0.3) c.notes.push({ p: 36, t: t0, d: step, v: 0.7 });
      if (pick === 'trap' && s % 2 === 1 && Math.random() < 0.25) c.notes.push({ p: 42, t: t0, d: step, v: 0.55 });
      if (s % 16 === 14 && Math.random() < 0.25) c.notes.push({ p: 46, t: t0, d: step, v: 0.6 });
    }
    if (Math.random() < 0.6) for (let s = steps - 4; s < steps; s++) if (Math.random() < 0.7) c.notes.push({ p: 38, t: s * step, d: step, v: 0.5 + 0.1 * (s - steps + 4) });
    if (bars >= 1 && Math.random() < 0.4) c.notes.push({ p: 49, t: 0, d: step, v: 0.7 });
    // drop exact duplicates
    const seen = new Set(); c.notes = c.notes.filter(n => { const k = n.p + ':' + n.t; if (seen.has(k)) return false; seen.add(k); return true; });
  }
  function chordNotes(beats, start) {
    const m = mood(), notes = [];
    for (let b = 0; b * P.sig < beats; b++) { const ch = chordAt(start + b * P.sig); const vs = chordSemis(m, ch).map(x => { let p = 55 + ((P.key + x) % 12 + 12) % 12; if (p >= 67) p -= 12; return p; }).sort((a, z) => a - z);
      for (const p of [...new Set(vs)]) notes.push({ p, t: b * P.sig, d: P.sig - 0.05, v: 0.62 }); }
    return notes;
  }
  function sTarget() { const [t, c] = curClip(); if (c) return { at: c.start, len: c.len, clen: c.clen || c.len }; const at = Math.floor(T.pos / P.sig) * P.sig; return { at, len: P.sig * 4, clen: P.sig * 4 }; }
  function sNewTrack(kind, inst, name, notes, X) { const t = addTrack(kind, inst, name); const c = { id: uid(), start: X.at, len: X.len, clen: X.clen, off: 0, name, notes }; t.clips.push(c); return [t, c]; }
  function startSprout() {
    const m = mood(), empty = !songEnd(), X = sTarget();
    if (empty && P.bpm !== m.bpm) { P.bpm = m.bpm; env.bpm = m.bpm; }
    P.mode = m.mode === MAJ ? 'major' : 'minor';
    const [lt, lc] = sNewTrack('inst', m.inst, 'Sprout melody', [], X); sparkMelodyInto(lt, lc);
    const [bt, bc] = sNewTrack('inst', m.bass, 'Sprout bass', [], X); sparkMelodyInto(bt, bc);
    const [dt, dc] = sNewTrack('drums', m.kit, 'Sprout beat', [], X); sparkBeatInto(dt, dc);
    lt.fx.push({ id: uid(), type: 'delay', on: true, p: Object.assign(ST.fxDefaults('delay'), { mix: 0.18 }) });
    UI.track = lt.id; UI.clip = lc.id; UI.sel = new Set([lc.id]);
    extendBars(); commit(); syncAll(); setTab('sprout'); toast('A ' + m.name.toLowerCase() + ' sprout: melody, bass and beat. Press play.');
  }
  // hum a tune: count in a bar, record the region while the song plays, turn the pitch into notes on the grid
  function yin(y, p, W, minLag, maxLag, sr) {
    const d = new Float32Array(maxLag + 2); let run = 0;
    for (let tau = 1; tau <= maxLag + 1; tau++) { let s = 0; for (let i = 0; i < W; i++) { const v = y[p + i] - y[p + i + tau]; s += v * v; } run += s; d[tau] = run ? s * tau / run : 1; }
    for (let tau = minLag; tau <= maxLag; tau++) if (d[tau] < 0.15) { while (tau < maxLag && d[tau + 1] < d[tau]) tau++; const a = d[tau - 1], b = d[tau], cc = d[tau + 1], den = a - 2 * b + cc, sh = den ? (a - cc) / (2 * den) : 0; return sr / (tau + (Math.abs(sh) < 1 ? sh : 0)); }
    return null;
  }
  function pitchSteps(x, srIn, sd, steps) {
    const q = srIn > 32000 ? 2 : 1, sr = srIn / q, y = new Float32Array(Math.floor(x.length / q));
    for (let i = 0; i < y.length; i++) y[i] = q === 2 ? (x[2 * i] + x[2 * i + 1]) / 2 : x[i];
    const W = Math.round(sr * 0.025), minLag = Math.round(sr / 1000), maxLag = Math.round(sr / 65), hop = Math.round(sr * 0.01);
    const frames = []; let maxR = 0;
    for (let p = 0; p + W + maxLag + 2 < y.length; p += hop) { let s = 0; for (let i = 0; i < W; i++) s += y[p + i] * y[p + i]; const r = Math.sqrt(s / W); frames.push({ p, r }); maxR = Math.max(maxR, r); }
    const thr = Math.max(0.008, maxR * 0.18), per = Array.from({ length: steps }, () => ({ v: [], n: 0 }));
    for (const f of frames) { const st = Math.floor((f.p + W / 2) / sr / sd); if (st >= steps) break; per[st].n++; if (f.r > thr) { const hz = yin(y, f.p, W, minLag, maxLag, sr); if (hz && hz > 65 && hz < 1000) per[st].v.push(69 + 12 * Math.log2(hz / 440)); } }
    return per.map(o => o.n && o.v.length >= o.n * 0.4 ? o.v.sort((a, b) => a - b)[o.v.length >> 1] : null);
  }
  async function humStart() {
    if (T.hum) { stop(); return; }
    const [t, c] = curClip(); if (!c || t.kind === 'drums') return toast('Pick an instrument region to hum into');
    if (!navigator.mediaDevices?.getUserMedia) return toast('This browser can’t use the microphone here');
    ensureCtx();
    let stream; try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: false, autoGainControl: true } }); }
    catch (e) { return toast('The microphone is blocked. Allow it in the address bar and try again.'); }
    if (T.playing) stop();
    const src = ctx.createMediaStreamSource(stream), proc = ctx.createScriptProcessor(4096, 1, 1), z = ctx.createGain(); z.gain.value = 0;
    const chunks = []; proc.onaudioprocess = e => { if (T.hum) chunks.push({ t: e.playbackTime - e.inputBuffer.length / ctx.sampleRate, d: e.inputBuffer.getChannelData(0).slice() }); };
    src.connect(proc); proc.connect(z); z.connect(ctx.destination);
    const clen = c.clen || c.len; T.pos = c.start;
    const s = strips.get(t.id); if (s) { s.vol.gain.cancelScheduledValues(ctx.currentTime); s.vol.gain.setValueAtTime(0, ctx.currentTime); } // don't play the old notes while humming
    T.hum = { tid: t.id, cid: c.id, stream, src, proc, z, chunks, end: c.start + clen, clen };
    $('#sp-hum').classList.add('live'); $('#sp-hum').textContent = '■ stop';
    SP.msg = 'One bar of clicks, then hum along. Clear “doo doo” notes work best.'; drawSprout();
    play('hum'); T.hum.t0 = b2t(c.start);
  }
  function humFinish() {
    const h = T.hum; if (!h) return; T.hum = null;
    try { h.src.disconnect(); h.proc.disconnect(); h.z.disconnect(); } catch (e) {}
    h.stream.getTracks().forEach(x => x.stop());
    $('#sp-hum').classList.remove('live'); $('#sp-hum').textContent = 'hum a tune';
    if (T.playing) stop();
    syncStrips();
    const [t, c] = clipOf(h.cid); SP.msg = '';
    if (!c) return drawSprout();
    const sr = ctx.sampleRate, len = Math.round(h.clen * spb() * sr), out = new Float32Array(len);
    for (const ch of h.chunks) { const o = Math.round((ch.t - h.t0) * sr); for (let i = 0; i < ch.d.length; i++) { const j = o + i; if (j >= 0 && j < len) out[j] = ch.d[i]; } }
    let pk = 0; for (let i = 0; i < len; i += 32) pk = Math.max(pk, Math.abs(out[i]));
    if (pk < 0.01) { toast('I couldn’t hear anything. Check your mic and try again.'); return drawSprout(); }
    const step = 0.5, steps = Math.round(h.clen / step), notes = pitchSteps(out, sr, step * spb(), steps), voiced = notes.filter(n => n !== null);
    if (voiced.length < 2) { toast('I couldn’t pick out a tune. Hum louder and closer to the mic.'); return drawSprout(); }
    const rows = sRows(t), med = [...voiced].sort((a, b) => a - b)[voiced.length >> 1], shift = Math.round((rows[7].p - med) / 12) * 12;
    const idx = notes.map(n => { if (n === null) return -1; const v = n + shift; let best = 0; rows.forEach((r, i) => { if (Math.abs(r.p - v) < Math.abs(rows[best].p - v)) best = i; }); return best; });
    for (let s = 1; s < steps - 1; s++) if (idx[s] < 0 && idx[s - 1] >= 0 && idx[s - 1] === idx[s + 1]) idx[s] = idx[s - 1];
    const cells = rows.map(() => new Array(steps).fill(false)); idx.forEach((r, s) => { if (r >= 0) cells[r][s] = true; });
    c.notes = []; cells.forEach((row, r) => sWriteRow(t, c, rows, step, r, row));
    commit(); redrawClip(c.id); drawSprout(); toast('Made ' + c.notes.length + ' notes from your humming');
  }
  function bindSprout() {
    $('#moods').addEventListener('click', e => { const b = e.target.closest('[data-m]'); if (!b) return; P.sprout.mood = b.dataset.m; const m = mood(); P.mode = m.mode === MAJ ? 'major' : 'minor';
      if (P.sprout.chords.some(c => quality(m, c % 7) === 'dim')) { const ok = PROGS.filter(p => p.every(d => quality(m, d) !== 'dim')); P.sprout.chords = ok[Math.floor(Math.random() * ok.length)].slice(); } commit(); syncTop(); drawSprout(); toast(m.name + ' · ' + KEYS[P.key] + ' ' + P.mode + (songEnd() ? '' : ' · ' + m.bpm + ' bpm when you start a sprout')); });
    $('#sp-start').onclick = startSprout;
    $('#sp-mel').onclick = () => { const [t, c] = curClip(); if (!c) return; sparkMelodyInto(t, c); commit(); redrawClip(c.id); drawSprout(); };
    $('#sp-beat').onclick = () => { const [t, c] = curClip(); if (!c) return; sparkBeatInto(t, c); commit(); redrawClip(c.id); drawSprout(); };
    $('#sp-chords').onclick = () => { const m = mood(), ok = PROGS.filter(p => p.every(d => quality(m, d) !== 'dim') && p.join() !== P.sprout.chords.map(c => c % 7).join()); P.sprout.chords = ok[Math.floor(Math.random() * ok.length)].map(d => Math.random() < 0.3 ? d + 7 * (1 + Math.floor(Math.random() * 4)) : d); commit(); drawSprout(); toast(P.sprout.chords.map(c => chordLabel(m, c).split(' ·')[0]).join(' – ')); };
    $('#sp-hum').onclick = humStart;
    $('#sp-pad').onclick = () => { const X = sTarget(), m = mood(); const [t, c] = sNewTrack('inst', m.pad, 'Sprout chords', chordNotes(X.clen, X.at), X); t.vol = 0.6; UI.track = t.id; UI.clip = c.id; UI.sel = new Set([c.id]); extendBars(); commit(); syncAll(); toast('Chords on ' + instName(m.pad)); };
    $('#sp-bass').onclick = () => { const X = sTarget(), m = mood(); const [t, c] = sNewTrack('inst', m.bass, 'Sprout bass', [], X); sparkMelodyInto(t, c); UI.track = t.id; UI.clip = c.id; UI.sel = new Set([c.id]); extendBars(); commit(); syncAll(); toast('Bass on ' + instName(m.bass)); };
    $('#sp-clr').onclick = () => { const [, c] = curClip(); if (!c) return; c.notes = []; commit(); redrawClip(c.id); drawSprout(); };
    const cv = $('#sgc'); let paint = null;
    const hit = e => { const G = SP.geom; if (!G) return null; const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      if (y < G.TOPS) { const b = Math.floor((x - G.LW) / (G.cw * P.sig / G.step)); return x >= G.LW ? { bar: b } : null; }
      const s = Math.floor((x - G.LW) / G.cw), i = Math.floor((y - G.TOPS) / G.rh); if (s < 0 || s >= G.steps || i < 0 || i >= G.rows.length) return null;
      return { r: G.t.kind === 'drums' ? i : G.rows.length - 1 - i, s }; };
    const set = (h, val) => { const G = SP.geom; if (G.cells[h.r][h.s] === val) return; G.cells[h.r][h.s] = val; sWriteRow(G.t, G.c, G.rows, G.step, h.r, G.cells[h.r]); if (val && (G.t.kind === 'drums' || !paint.moved)) previewNote(G.t, G.rows[h.r].p); reqSprout(); };
    cv.addEventListener('pointerdown', e => {
      const h = hit(e); if (!h) return; const G = SP.geom;
      if (h.bar != null) { if (G.t.kind === 'drums') return; const absBar = Math.floor((G.c.start - (G.c.off || 0)) / P.sig) + h.bar, i = ((absBar % 4) + 4) % 4, m = mood(); let c = P.sprout.chords[i];
        if (e.shiftKey) { let f = (c / 7) | 0; f = (f + 1) % 5; c = c % 7 + 7 * f; } else { let d = c % 7; do d = (d + 1) % 7; while (quality(m, d) === 'dim'); c = d + 7 * ((c / 7) | 0); }
        P.sprout.chords[i] = c; commit(); drawSprout(); const tr = track(UI.track); if (tr && tr.kind !== 'drums') chordSemis(m, c).forEach((x, k) => setTimeout(() => previewNote(tr, 60 + P.key + x - (P.key > 7 ? 12 : 0), 0.6), k * 40)); return; }
      e.preventDefault(); cv.setPointerCapture(e.pointerId);
      paint = { val: !G.cells[h.r][h.s], r: h.r, moved: false }; set(h, paint.val);
    });
    cv.addEventListener('pointermove', e => { const h = hit(e);
      if (!paint) { SP.hoverBar = h && h.bar != null ? h.bar : null; cv.style.cursor = h ? 'pointer' : 'default'; reqSprout(); return; }
      if (h && h.r != null && (SP.geom.t.kind === 'drums' || h.r === paint.r)) { paint.moved = true; set(h, paint.val); } });
    const up = () => { if (!paint) return; paint = null; const G = SP.geom; commit(); if (G) redrawClip(G.c.id); };
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    new ResizeObserver(() => { if (UI.tab === 'sprout') reqSprout(); }).observe($('#sgrid'));
  }

  // ---------------------------------------------------------------- ideas: listen to the song, suggest what fits
  // Reads the notes already in the song, works out the key and the chord in each bar and which parts are there,
  // then offers parts and loops that fit, each one playable on top of the song before you add it.
  const KK_MAJ = [6.35, 2.23, 3.48, 2.33, 4.38, 4.09, 2.52, 5.19, 2.39, 3.66, 2.29, 2.88], KK_MIN = [6.33, 2.68, 3.52, 5.38, 2.60, 3.53, 2.54, 4.75, 3.98, 2.69, 3.34, 3.17];
  const CH_T = [['maj', [0, 4, 7], ''], ['min', [0, 3, 7], 'm'], ['7', [0, 4, 7, 10], '7'], ['m7', [0, 3, 7, 10], 'm7'], ['maj7', [0, 4, 7, 11], 'maj7'], ['sus4', [0, 5, 7], 'sus4'], ['sus2', [0, 2, 7], 'sus2'], ['dim', [0, 3, 6], '°']];
  const QMAP = { maj: 'M', min: 'm', '7': '7', m7: 'm7', maj7: 'M7', sus4: 'sus4', sus2: 'sus2', dim: 'dim' };
  const anCache = new Map(); UI.seeds = {};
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
  function progFor(an, nb) {
    if (!an.bars.length) { const d = an.mode === 'major' ? [[0, 'M'], [7, 'M'], [9, 'm'], [5, 'M']] : [[0, 'm'], [8, 'M'], [3, 'M'], [10, 'M']]; return Array.from({ length: nb }, (_, b) => [(d[b % 4][0] + an.key) % 12, d[b % 4][1]]); }
    return Array.from({ length: nb }, (_, b) => { const x = an.bars[b] || an.bars[b % an.bars.length]; return [x.root, QMAP[x.q]]; });
  }
  const shiftNotes = (ns, k) => ns.map(n => Object.assign({}, n, { p: n.p + k }));
  function shiftFor(l, key, mode) {
    if (l.type === 'Drums') return 0;
    const G = ST.GENRES.find(g => g.id === l.genre);
    let k = key + (mode === 'major' && G.mode === 'minor' ? 9 : mode === 'minor' && G.mode === 'major' ? 3 : 0);
    k = ((k % 12) + 12) % 12; if (k > 6) k -= 12; return k;
  }
  function buildIdeas(an) {
    const R = an.roles, sig = P.sig, bpm = P.bpm, GEN = ST.GEN;
    const nb = Math.max(4, Math.min(64, an.bars.length || Math.ceil(songEnd() / sig) || 4)), prog = progFor(an, nb);
    const kk = an.key > 6 ? an.key - 12 : an.key, rel = prog.map(([r, q]) => [((r - an.key) % 12 + 12) % 12, q]);
    const pick = (id, arr) => arr[((UI.seeds[id] || 0) % arr.length + arr.length) % arr.length];
    const seed = id => 1009 + (UI.seeds[id] || 0) * 7919 + an.key * 31;
    const names = [...new Set(prog.slice(0, 8).map(([r, q]) => KEYS[r] + ({ M: '', m: 'm', M7: 'maj7', dim: '°' }[q] ?? q)))].slice(0, 4).join(' – ');
    const list = [], mk = (o) => list.push(Object.assign({ kind: 'inst', at: 0, len: nb * sig, clen: nb * sig }, o));
    const slow = bpm < 86, fast = bpm >= 118;
    if (!R.bass) {
      const rh = pick('bass', slow ? ['boom', 'half', 'walk'] : fast ? (bpm > 150 ? ['dnb', 'roots', 'octave'] : ['offbeat', 'octave', 'eighths']) : ['eighths', 'boom', 'funk']);
      mk({ id: 'bass', name: 'Bass line', inst: pick('bass', fast ? ['synthbass', 'acid', 'reesebass'] : ['fingerbass', 'synthbass', 'fmbass']), notes: GEN.bass(prog, rh, 36), why: 'Your song has no bass yet. This one follows the root of each chord.', miss: 1, reroll: 1 });
      if (!fast || bpm > 125) mk({ id: '808', name: '808 bass', inst: '808', notes: GEN.bass(prog, pick('808', ['trap', 'roots', 'dembow']), 36), why: 'Long, low 808 notes on your chord roots.', miss: 1, reroll: 1 });
    }
    if (!R.chords) {
      mk({ id: 'pad', name: 'Chord pad', inst: pick('pad', ['warmpad', 'glasspad', 'airpad', 'strings']), notes: GEN.chords(prog, 'whole', 55), why: 'Soft held chords under everything: ' + names + '.', miss: 1, reroll: 1 });
      mk({ id: 'keys', name: 'Keys', inst: pick('keys', ['grand', 'epiano', 'upright', 'organ']), notes: GEN.chords(prog, pick('keysr', slow ? ['lazy', 'half', 'push'] : ['push', 'stab', 'quarters', 'pump']), 55), why: 'Your chords played on keys, with a little rhythm.', miss: 1, reroll: 1 });
    }
    const scale = an.mode === 'major' ? 'majpent' : 'minpent';
    if (!R.melody) mk({ id: 'mel', name: 'Melody', inst: pick('mel', ['vibes', 'pluck', 'flute', 'kalimba', 'bell', 'saw']), notes: shiftNotes(GEN.melody(rel, scale, seed('mel'), 67, 1), kk), why: 'A tune that lands on your chord notes on the strong beats.', miss: 1, reroll: 1 });
    else mk({ id: 'answer', name: 'Answer melody', inst: pick('answer', ['bell', 'flute', 'celesta', 'square']), notes: shiftNotes(GEN.melody(rel, an.mode === 'major' ? 'major' : 'minor', seed('answer'), 74, 0.7), kk), why: 'A higher, lighter line in ' + keyName(an.key, an.mode) + ' to answer your melody.', reroll: 1 });
    if (!R.drums) {
      const dl = ST.LOOPS.filter(l => l.type === 'Drums').map(l => ({ l, d: Math.abs(ST.GENRES.find(g => g.id === l.genre).bpm - bpm) })).sort((a, b) => a.d - b.d);
      const L = dl[(UI.seeds.beat || 0) % Math.min(6, dl.length)].l, G = ST.GENRES.find(g => g.id === L.genre);
      mk({ id: 'beat', name: 'Beat', kind: 'drums', inst: L.inst, notes: L.notes.map(n => Object.assign({}, n)), clen: L.beats, why: 'No drums yet. A ' + G.name.toLowerCase() + ' beat (“' + L.name + '”) that suits ' + bpm + ' bpm.', miss: 1, reroll: 1 });
    }
    mk({ id: 'arp', name: 'Arpeggio', inst: pick('arp', ['arp', 'pluck', 'harp', 'chip']), notes: GEN.arp(prog, bpm > 140 ? 0.5 : 0.25, 60, pick('arps', ['up', 'updown'])), why: 'Your chords broken into a moving pattern, for energy.', reroll: 1 });
    if (R.chords) mk({ id: 'strings', name: 'Strings', inst: 'strings', notes: GEN.chords(prog, 'whole', 64), why: 'Long string chords up high, to make it sound bigger.' });
    if (R.bass && R.chords && R.melody) mk({ id: 'counterbass', name: 'Sub layer', inst: 'subbass', notes: GEN.bass(prog, 'roots', 28), why: 'A deep sub under your bass for more weight.' });
    list.sort((a, b) => (b.miss || 0) - (a.miss || 0));
    for (const x of list) { x.key = 'part:' + x.id + ':' + (UI.seeds[x.id] || 0); x.chords = names; }
    return list.slice(0, 6);
  }
  function loopFits(an) {
    const sc = ST.SCALES[an.mode].map(x => (x + an.key) % 12), out = [];
    const span = Math.min((an.bars.length || 4) * P.sig, 32);
    const have = new Set(); P.tracks.forEach(t => t.clips.forEach(c => c.name && have.add(c.name)));
    for (const l of ST.LOOPS) {
      if (have.has(l.name)) continue;
      const G = ST.GENRES.find(g => g.id === l.genre), role = { Drums: 'drums', Bass: 'bass', Chords: 'chords', Melody: 'melody', Arp: 'melody' }[l.type];
      const sh = shiftFor(l, an.key, an.mode); let fit;
      if (l.type === 'Drums') fit = 0.72;
      else if (!an.bars.length) fit = 0.6;
      else { let good = 0, tot = 0;
        for (let rep = 0; rep * l.beats < span; rep++) for (const n of l.notes) { const t = n.t + rep * l.beats; if (t >= span) continue; const ch = an.bars[Math.floor(t / P.sig)]; const pc = ((n.p + sh) % 12 + 12) % 12; tot += n.d; good += n.d * (ch && ch.pcs.includes(pc) ? 1 : sc.includes(pc) ? 0.45 : -0.6); }
        fit = tot ? Math.max(0, good / tot) : 0; }
      fit += an.roles[role] ? -0.12 : 0.15;
      fit -= Math.min(0.25, Math.abs(G.bpm - P.bpm) / 160);
      out.push({ l, fit, sh, G });
    }
    return out.sort((a, b) => b.fit - a.fit);
  }
  let IDEAS = [];
  function renderIdeas() {
    const box = $('#ideas'), an = analysis(null);
    if (an.empty && !an.roles.drums && !an.roles.audio) { box.innerHTML = '<p class="emptyi">Nothing to listen to yet. Add some notes, a loop or a sprout, then come back here: I’ll show you what would sound good with it.</p>'; IDEAS = []; $('#id-hint').textContent = 'Listens to your song and suggests parts that fit.'; return; }
    const differs = !an.empty && (an.key !== P.key || an.mode !== P.mode);
    const sure = Math.round(clamp((an.conf - 0.3) / 0.55, 0.05, 0.95) * 100);
    const bars = an.bars.slice(0, 16).map((b, i) => `<span class="${b ? '' : 'none'}"><i>${i + 1}</i>${b ? esc(b.label) : '–'}</span>`).join('') + (an.bars.length > 16 ? `<span class="none"><i>…</i>+${an.bars.length - 16}</span>` : '');
    const R = an.roles, dot = on => `<span class="led ${on ? 'on' : ''}"></span>`;
    const ideas = buildIdeas(an), loops = loopFits(an).slice(0, 8);
    IDEAS = ideas.concat(loops.map(({ l, sh, fit, G }) => {
      const span = Math.max(l.beats, Math.ceil(Math.min((an.bars.length || 4) * P.sig, 64 * P.sig) / l.beats) * l.beats);
      return { key: 'loop:' + l.id, loop: 1, name: l.name, kind: l.type === 'Drums' ? 'drums' : 'inst', inst: l.inst, notes: l.notes.map(n => Object.assign({}, n, { p: n.p + sh })), at: 0, len: span, clen: l.beats, fit, why: G.name + ' · ' + l.type.toLowerCase() + ' · ' + instName(l.inst) };
    }));
    const card = (x, i) => `<div class="idea"><b>${esc(x.name)}${x.fit != null ? `<em>fits ${clamp(Math.round(x.fit * 100), 1, 99)}%</em>` : x.miss ? '<em>missing</em>' : ''}</b><small>${esc(x.why)}</small><div class="row"><button class="k grey sm" data-try="${i}">▶ with my song</button><button class="k orange sm" data-add="${i}">+ add</button>${x.reroll ? `<button class="k grey sm" data-re="${i}" title="Another idea">↻</button>` : ''}</div></div>`;
    box.innerHTML = `<div class="display an">
        <div><label>your song sounds like</label><div class="big">${an.empty ? 'no notes yet' : esc(keyName(an.key, an.mode))}${an.empty ? '' : `<small>${sure}% sure</small>`}</div></div>
        ${differs ? `<p class="note">The song is set to ${esc(keyName(P.key, P.mode))}. <button data-usekey>Use ${esc(keyName(an.key, an.mode))}</button> so loops and the sprout grid match.</p>` : ''}
        ${an.bars.length ? `<div><label>chords, bar by bar</label><div class="bars">${bars}</div></div>` : `<p class="note">No chords to hear yet, so these ideas use a starting progression in ${esc(keyName(an.key, an.mode))}.</p>`}
        <div><label>parts you have</label><div class="parts"><span>${dot(R.drums)}drums</span><span>${dot(R.bass)}bass</span><span>${dot(R.chords)}chords</span><span>${dot(R.melody)}melody</span>${R.audio ? `<span>${dot(1)}audio</span>` : ''}</div></div>
        ${an.bars.length ? '<button class="k grey sm" data-sprout title="Set the sprout tab to your key and first four chords">use these chords in sprout</button>' : ''}
      </div>
      <div class="sug">
        <h3 class="legend"><span>parts that would fit</span><span class="ln"></span><span class="dim">made from your chords</span></h3>
        <div class="cards">${ideas.map((x, i) => card(x, i)).join('')}</div>
        <h3 class="legend"><span>loops that fit</span><span class="ln"></span><span class="dim">moved to your key</span></h3>
        <div class="cards">${loops.map((x, i) => card(IDEAS[ideas.length + i], ideas.length + i)).join('')}</div>
      </div>`;
    $('#id-hint').textContent = an.empty ? 'Only drums or audio so far. Ideas use the song key setting.' : an.self ? 'Only one part so far, so ideas follow that part.' : 'Press ▶ to hear an idea on top of your song, then + to keep it.';
    audUi();
  }
  function audUi() { document.querySelectorAll('[data-try]').forEach(b => { const x = IDEAS[+b.dataset.try]; const on = !!(T.aud && x && T.aud.__key === x.key); b.classList.toggle('playing', on); b.textContent = on ? '■ stop' : '▶ with my song'; }); }
  function audition(x) {
    const same = T.aud && T.aud.__key === x.key; stop(); if (same) return;
    ensureCtx(); syncStrips();
    let s = strips.get('__aud'); if (!s) { s = buildStrip(ctx, { fx: [{ id: 'aud-rv', type: 'reverb', on: true, p: Object.assign(ST.fxDefaults('reverb'), { size: 'Room', mix: 0.15 }) }] }, master.input, env); strips.set('__aud', s); }
    s.vol.gain.cancelScheduledValues(ctx.currentTime); s.vol.gain.setValueAtTime(0.8, ctx.currentTime);
    ST.warm(ctx, x.inst, new Set(x.notes.map(n => n.p)));
    T.aud = { id: '__aud', kind: x.kind, inst: x.inst, clips: [{ id: '__audc', start: x.at, len: x.len, clen: x.clen, off: 0, notes: x.notes }], __key: x.key };
    T.pos = x.at; play(); audUi();
  }
  function addIdea(x) {
    stop();
    const t = addTrack(x.kind, x.inst, x.name); const c = { id: uid(), start: x.at, len: x.len, clen: x.clen, off: 0, name: x.name, notes: x.notes.map(n => Object.assign({}, n)) };
    t.clips.push(c); fixOverlaps(t, c); UI.sel = new Set([c.id]); UI.clip = c.id; UI.track = t.id;
    if (!x.loop) { const id = x.key.split(':')[1]; UI.seeds[id] = (UI.seeds[id] || 0) + 1; }
    extendBars(); commit(); renderArrange(); syncDock(); toast('Added “' + x.name + '” as a new track');
  }
  function bindIdeas() {
    $('#id-listen').onclick = () => { anCache.clear(); renderIdeas(); toast('Listened again'); };
    $('#ideas').addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return; const an = analysis(null);
      if (b.dataset.try != null) return audition(IDEAS[+b.dataset.try]);
      if (b.dataset.add != null) return addIdea(IDEAS[+b.dataset.add]);
      if (b.dataset.re != null) { const x = IDEAS[+b.dataset.re]; const id = x.key.split(':')[1]; UI.seeds[id] = (UI.seeds[id] || 0) + 1; if (id === 'bass' || id === 'keys' || id === 'arp') { UI.seeds[id + 'r'] = UI.seeds[id]; UI.seeds[id + 's'] = UI.seeds[id]; } stop(); renderIdeas(); return; }
      if (b.hasAttribute('data-usekey')) { P.key = an.key; P.mode = an.mode; commit(); syncTop(); renderIdeas(); toast('Song key set to ' + keyName(an.key, an.mode)); return; }
      if (b.hasAttribute('data-sprout')) {
        P.key = an.key; P.mode = an.mode;
        const want = an.mode === 'major' ? ['dreamy', 'retro'] : ['sad', 'hype']; if (!want.includes(P.sprout.mood)) P.sprout.mood = want[0];
        const m = mood(); P.sprout.chords = P.sprout.chords.map((old, i) => { const b4 = an.bars[i % an.bars.length]; if (!b4) return old; const d = m.mode.indexOf(((b4.root - an.key) % 12 + 12) % 12); if (d < 0) return old; const f = /7/.test(b4.q) ? 1 : b4.q === 'sus2' ? 2 : b4.q === 'sus4' ? 3 : 0; return d + 7 * f; });
        commit(); syncTop(); toast('Sprout now uses ' + keyName(an.key, an.mode) + ' and your first four chords'); setTab('sprout'); return;
      }
    });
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
      if (it[0] === 'colors') { const t = it[1]; const row = el('div', '', ''); row.style.cssText = 'display:flex;gap:6px;padding:4px 10px 8px'; for (const c of COLORS) { const b = el('button'); b.style.cssText = `width:18px;height:18px;padding:0;border-radius:3px;background:${c};box-shadow:${t.color === c ? '0 0 0 2px #fff' : 'none'}`; b.onclick = () => { t.color = c; commit(); renderArrange(); syncDock(); hideMenu(); }; row.appendChild(b); } m.appendChild(row); continue; }
      const [label, fn, dis, cls, sc] = it; const b = el('button', cls || '', esc(label) + (sc ? `<small>${esc(sc)}</small>` : '')); if (dis) { b.disabled = true; b.style.opacity = .4; }
      b.onclick = () => { hideMenu(); fn(); }; m.appendChild(b);
    }
    m.hidden = false; const r = m.getBoundingClientRect();
    m.style.left = Math.min(x, innerWidth - r.width - 8) + 'px'; m.style.top = Math.min(y, innerHeight - r.height - 8) + 'px';
    setTimeout(() => addEventListener('pointerdown', menuAway, true), 0);
  }
  function menuAway(e) { if (!e.target.closest('#menu')) hideMenu(); }
  function hideMenu() { $('#menu').hidden = true; removeEventListener('pointerdown', menuAway, true); }
  function modal(html, bind) { const m = $('#modal'); $('#msheet').innerHTML = html; m.hidden = false; m.onclick = e => { if (e.target === m || e.target.closest('[data-close]')) closeModal(); }; bind && bind($('#msheet')); }
  function closeModal() { $('#modal').hidden = true; }
  let toastT = 0; function toast(s) { const t = $('#toast'); t.textContent = s; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => t.hidden = true, 2600); }
  function busy(on, msg) { let b = document.querySelector('.busy'); if (on) { if (!b) { b = el('div', 'busy'); document.body.appendChild(b); } b.textContent = msg; } else if (b) b.remove(); }

  const ICON = {
    inst: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="6" y="18" width="52" height="30" rx="2"/><path d="M14 18v30M22 18v30M30 18v30M38 18v30M46 18v30M54 18v30"/><path d="M12 18h4v18h-4zM20 18h4v18h-4zM36 18h4v18h-4zM44 18h4v18h-4z" fill="currentColor"/></svg>',
    drums: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="8" y="8" width="22" height="22" rx="2"/><rect x="34" y="8" width="22" height="22" rx="2"/><rect x="8" y="34" width="22" height="22" rx="2"/><rect x="34" y="34" width="22" height="22" rx="2" fill="currentColor" fill-opacity=".25"/></svg>',
    mic: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="24" y="6" width="16" height="32" rx="8"/><path d="M16 30c0 9 7 16 16 16s16-7 16-16M32 46v10M22 56h20"/></svg>',
    file: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M16 6h22l10 10v42H16z"/><path d="M38 6v10h10"/><path d="M22 40h2v-6h2v12h2v-16h2v10h2v-4h2v8h2v-6h2v2h2"/></svg>'
  };
  function addTrackModal() {
    modal(`<h2>Add a track</h2><p>Pick what you want to make. You can change the sound any time.</p>
      <div class="types">
        <button class="type" data-k="inst"><span class="display">${ICON.inst}</span><b>Instrument</b><small>Piano, synths, strings, guitars…</small></button>
        <button class="type" data-k="drums"><span class="display">${ICON.drums}</span><b>Drums &amp; beats</b><small>Six kits with a beat grid</small></button>
        <button class="type" data-k="audio"><span class="display">${ICON.mic}</span><b>Voice &amp; mic</b><small>Record singing, rapping, guitar</small></button>
        <button class="type" data-k="file"><span class="display">${ICON.file}</span><b>Import a file</b><small>MP3, WAV, OGG, M4A</small></button>
      </div><div class="mfoot"><button class="k grey" data-loops>browse loops</button><button class="k grey" data-close>cancel</button></div>`, s => {
      s.querySelector('[data-loops]').onclick = () => { closeModal(); toggleLoops(true); };
      s.querySelectorAll('.type').forEach(b => b.onclick = () => {
        const k = b.dataset.k; closeModal();
        if (k === 'file') return pickFile();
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
      ['Export WAV', exportWav, false, '', 'mix down'],
      ['Download song file', downloadSong, false, '', '.st1'],
      ['Open song file…', () => { const i = el('input'); i.type = 'file'; i.accept = '.st1,.json'; i.onchange = () => i.files[0] && openSongFile(i.files[0]); i.click(); }],
      ['hr'],
      ['Keyboard shortcuts', keysModal],
      ['Delete this song', async () => { if (!confirm('Delete “' + P.name + '”? This cannot be undone.')) return; await idb('songs', 'readwrite', s => s.delete(P.id)).catch(() => {}); const all = await listSongs(); stop(); if (all.length) openSong(all[0].id); else loadSong(newSong(true)); toast('Deleted'); }, false, 'danger']
    ]);
  }
  async function listSongs() { const all = await idb('songs', 'readonly', s => s.getAll()).catch(() => []) || []; return all.sort((a, b) => (b.updated || 0) - (a.updated || 0)); }
  async function openModal() {
    const all = await listSongs();
    const when = t => t ? new Date(t).toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : '';
    modal(`<h2>Your songs</h2><p>Songs are kept in this browser on this computer. Download a song file to move it somewhere else.</p>
      <div class="songs">${all.map(s => `<div class="song ${s.id === P.id ? 'cur' : ''}"><div><b>${esc(s.name)}</b><br><small>${s.tracks.length} tracks · ${s.bpm} bpm · ${when(s.updated)}</small></div><button class="k grey sm" data-o="${s.id}">open</button><button class="k grey sm" data-d="${s.id}">delete</button></div>`).join('') || '<p>No songs yet.</p>'}</div>
      <div class="mfoot"><button class="k orange" data-new>new song</button><button class="k grey" data-close>close</button></div>`, s => {
      s.querySelector('[data-new]').onclick = () => { closeModal(); stop(); loadSong(newSong(true)); };
      s.querySelectorAll('[data-o]').forEach(b => b.onclick = () => { closeModal(); stop(); openSong(b.dataset.o); });
      s.querySelectorAll('[data-d]').forEach(b => b.onclick = async () => { const so = all.find(x => x.id === b.dataset.d); if (!confirm('Delete “' + so.name + '”?')) return; await idb('songs', 'readwrite', st => st.delete(so.id)); if (so.id === P.id) loadSong(newSong(true)); openModal(); });
    });
  }
  async function openSong(id) { const s = await idb('songs', 'readonly', st => st.get(id)).catch(() => null); if (!s) return toast('Could not open that song'); await loadAudio(s.tracks.flatMap(t => t.clips.filter(c => c.audio).map(c => c.audio))); loadSong(s, true); }
  function loadSong(s, existing) {
    if (MIC.mon) setMonitor(null);
    P = s; migrate(P); UI.sel.clear(); UI.clip = null; UI.track = P.tracks[0]?.id || null; T.pos = 0; PR.forClip = null;
    for (const [id, st] of strips) { try { st.vol.disconnect(); } catch (e) {} } strips.clear();
    H.list = []; H.i = -1; commit(existing); if (!existing) save(); else localStorage.setItem('st1-last', P.id);
    syncAll(); $('#arr').scrollLeft = 0;
  }
  function migrate(s) { s.loop ||= { on: false, s: 0, e: 16 }; s.sig ||= 4; s.bars ||= 64; s.mode ||= 'minor'; s.key ??= 0; s.mvol ??= 0.9; s.count ??= true; s.sprout ||= { mood: s.mode === 'major' ? 'dreamy' : 'sad', chords: [0, 5, 3, 4] }; for (const t of s.tracks) { t.fx ||= []; t.clips ||= []; t.auto ||= []; for (const c of t.clips) { c.off ||= 0; if (!c.audio) { c.notes ||= []; c.clen ||= c.len; } } } }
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
  async function renderMix() {
    const end = songEnd(); if (!end) return null;
    ensureCtx(true); const sr = ctx.sampleRate, sp = spb(), len = end * sp + 3;
    const oc = new OfflineAudioContext(2, Math.ceil(len * sr), sr);
    const M = buildMaster(oc, oc.destination); M.vol.gain.value = P.mvol;
    const S = new Map(), envx = { bpm: P.bpm };
    for (const t of P.tracks) { const s = buildStrip(oc, t, M.input, envx); s.pan.pan.value = t.pan; s.vol.gain.value = audible(t) ? t.vol : 0; for (const n of s.fx) if (n && n.tempo) n.tempo(); S.set(t.id, s); }
    scheduleRange(oc, S, 0, end + 0.001, b => 0.05 + b * sp, { fresh: true });
    return oc.startRendering();
  }
  async function exportWav() {
    stop(); if (!songEnd()) return toast('Nothing to export yet');
    busy(true, 'Mixing down “' + P.name + '”…');
    try { const buf = await renderMix(); dl(wav(buf), safeName() + '.wav'); toast('WAV saved'); }
    catch (e) { console.error(e); toast('Export failed: ' + e.message); }
    busy(false);
  }
  function wav(b) {
    const n = b.length, ch = 2, out = new DataView(new ArrayBuffer(44 + n * ch * 2)); const L = b.getChannelData(0), Rr = b.numberOfChannels > 1 ? b.getChannelData(1) : L;
    // trim the silent tail
    let end = n; while (end > b.sampleRate && Math.abs(L[end - 1]) < 1e-4 && Math.abs(Rr[end - 1]) < 1e-4) end--;
    const len = Math.min(n, end + Math.floor(b.sampleRate * 0.1));
    const ws = (o, s) => { for (let i = 0; i < s.length; i++) out.setUint8(o + i, s.charCodeAt(i)); };
    ws(0, 'RIFF'); out.setUint32(4, 36 + len * 4, true); ws(8, 'WAVEfmt '); out.setUint32(16, 16, true); out.setUint16(20, 1, true); out.setUint16(22, ch, true); out.setUint32(24, b.sampleRate, true); out.setUint32(28, b.sampleRate * 4, true); out.setUint16(32, 4, true); out.setUint16(34, 16, true); ws(36, 'data'); out.setUint32(40, len * 4, true);
    for (let i = 0, o = 44; i < len; i++, o += 4) { out.setInt16(o, clamp(L[i], -1, 1) * 32767, true); out.setInt16(o + 2, clamp(Rr[i], -1, 1) * 32767, true); }
    return new Blob([new DataView(out.buffer, 0, 44 + len * 4)], { type: 'audio/wav' });
  }
  function keysModal() {
    modal(`<h2>Keyboard shortcuts</h2><p>Musical typing (A W S E D…) works while the keys tab is open.</p><ul class="keyhelp">
      <li><b>Space</b>play / pause</li><li><b>R</b>record</li><li><b>Home</b>back to start</li><li><b>L</b>loop on / off</li><li><b>C</b>metronome</li><li><b>B</b>loops panel</li>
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
    bindTop(); bindArrange(); bindRoll(); bindFx(); bindKb(); bindLoops(); bindSprout(); bindIdeas();
    let s = null;
    try { const last = localStorage.getItem('st1-last'); if (last) s = await idb('songs', 'readonly', st => st.get(last)); if (!s) { const all = await listSongs(); s = all[0]; } } catch (e) {}
    if (s) { migrate(s); const ids = s.tracks.flatMap(t => t.clips.filter(c => c.audio).map(c => c.audio)); await loadAudio(ids).catch(() => {}); loadSong(s, true);
      if (ids.some(id => !audio.has(id))) loadAudio(ids).then(() => { renderArrange(); if (ids.some(id => !audio.has(id))) toast('Some recordings in this song could not be loaded'); }).catch(() => {}); }
    else { loadSong(demoSong()); }
    toggleLoops(localStorage.getItem('st1-loops') !== '0' && innerWidth > 1180);
    setTab(UI.clip ? 'notes' : 'keys');
    if (navigator.permissions && navigator.permissions.query) navigator.permissions.query({ name: 'midi' }).then(r => { if (r.state === 'granted') midiInit(false); }).catch(() => {});
    window.__st1 = { get P() { return P; }, MIC, audio, strips, renderArrange, get ideas() { return IDEAS; }, analysis: () => analysis(null), T, UI, PR, play, stop, renderMix, insertLoop, addTrack, curBeat, commit, syncAll, wav };
  }
  init();
})();
