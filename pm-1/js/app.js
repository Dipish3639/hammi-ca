/* PM-1 printer music: page wiring. Song in, notes found, G-code out. */
(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const cycle = (arr, v) => arr[(arr.indexOf(v) + 1) % arr.length];
  const mmss = s => { s = Math.max(0, s); const m = Math.floor(s / 60), r = s - m * 60; return m + ':' + String(Math.floor(r)).padStart(2, '0'); };
  const css = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
  const VCOL = ['#ff5a1f', '#e9e9e6', '#8d8d8a'];
  const SR = 11025, MAXLEN = 180;

  /* ---------------- state ---------------- */
  const S = { voices: 2, blend: false, start: 0, len: 30, shift: 0, detail: 60, prof: 'ender3', m: null, home: 'all', fit: true };
  try { const j = JSON.parse(localStorage.getItem('hammi-pm') || 'null'); if (j) Object.assign(S, { voices: j.voices || 2, prof: j.prof || 'ender3', m: j.m || null, home: j.home || 'all', fit: j.fit !== false, detail: j.detail ?? 60 }); } catch (e) {}
  const save = () => { try { localStorage.setItem('hammi-pm', JSON.stringify({ voices: S.voices, prof: S.prof, m: S.m, home: S.home, fit: S.fit, detail: S.detail })); } catch (e) {} };
  const baseProf = () => PM.PROFILES.find(p => p.id === S.prof) || PM.PROFILES[0];
  function machine() {
    const b = baseProf();
    if (!S.m || S.m.id !== b.id) S.m = { id: b.id, spm: b.spm.slice(), vmax: b.vmax.slice(), bed: b.bed.slice(), kin: b.kin, fw: b.fw };
    return S.m;
  }
  const prof = () => { const b = baseProf(), m = machine(); return { id: b.id, name: b.name, check: b.check, make: b.make, spm: m.spm, vmax: m.vmax, bed: m.bed, kin: m.kin, fw: m.fw }; };
  const edited = () => { const b = baseProf(), m = machine(); return m.kin !== b.kin || m.fw !== b.fw || ['spm', 'vmax', 'bed'].some(f => m[f].some((v, i) => v !== b[f][i])); };

  let song = null;            // { name, kind, dur, an, buffer, peaks, notes }
  let V = null, FIT = null, G = null;

  /* ---------------- screen ---------------- */
  let msgT = 0;
  function msg(t) { $('s-msg').textContent = t; clearTimeout(msgT); msgT = setTimeout(() => $('s-msg').textContent = '', 2800); }
  function flash(el) { if (!el) return; el.classList.add('on'); setTimeout(() => el.classList.remove('on'), 220); }
  function state(t, lit) { $('s-state').textContent = t; $('s-state').classList.toggle('lit', !!lit); }
  const KN = [
    { id: 'start', label: 'start', min: 0, max: 60, step: 0.5, def: 0, fmt: v => mmss(v), unit: '' },
    { id: 'len', label: 'length', min: 3, max: 60, step: 1, def: 30, fmt: v => Math.round(v) + '<small>s</small>' },
    { id: 'shift', label: 'shift', min: -12, max: 12, step: 1, def: 0, fmt: v => (v > 0 ? '+' : '') + v + '<small>st</small>' },
    { id: 'detail', label: 'detail', min: 0, max: 100, step: 1, def: 60, fmt: v => Math.round(v) + '<small>%</small>' },
  ];
  function screenParams() {
    $('s-params').innerHTML = KN.map(d => { const v = S[d.id], t = (v - d.min) / (d.max - d.min || 1); return `<div class="sp" data-k="${d.id}"><div class="l"><span>${d.label}</span></div><div class="v">${d.fmt(v)}</div><div class="bar"><i style="width:${(clamp(t, 0, 1) * 100).toFixed(1)}%"></i></div></div>`; }).join('');
  }
  function screenStats() {
    const notes = FIT ? FIT.reduce((a, v) => a + v.length, 0) : 0;
    const top = G ? Math.max(...G.maxV) : 0, kb = G ? G.text.length / 1024 : 0;
    const st = [['notes', notes, ''], ['moves', G ? G.moves : 0, ''], ['plays', G ? mmss(G.dur) : '0:00', ''], ['top speed', top.toFixed(top < 10 ? 1 : 0), 'mm/s']];
    $('s-stats').innerHTML = st.map(([l, v, u]) => `<div class="st"><div class="l">${l}</div><div class="v">${v}${u ? `<small>${u}</small>` : ''}</div></div>`).join('');
    const p = prof(), axn = p.kin === 'corexy' ? ['a', 'b', 'z'] : ['x', 'y', 'z'];
    $('s-voices').innerHTML = FIT ? FIT.map((v, i) => { if (!v.length) return `<span>v${i + 1} ${axn[i]} —</span>`; const fs = v.map(n => n.f); return `<span><i style="background:${VCOL[i]}"></i>v${i + 1} ${axn[i]} ${Math.round(Math.min(...fs))}–${Math.round(Math.max(...fs))}hz</span>`; }).join('') : '';
    $('s-prof').textContent = `${p.name} · ${p.kin === 'corexy' ? 'corexy' : 'cartesian'}${edited() ? ' · edited' : ''}`;
    $('s-fw').textContent = p.fw;
    $('code-info').textContent = G ? `${G.lines} lines · ${kb < 1000 ? kb.toFixed(0) + ' kb' : (kb / 1024).toFixed(1) + ' mb'}` : '—';
    $('vleg').innerHTML = FIT ? FIT.map((v, i) => `<span><i style="background:${VCOL[i]}"></i>${['tune', 'bass', 'middle'][i]}</span>`).join('') : '';
  }

  /* ---------------- knobs ---------------- */
  const A0 = -Math.PI * 0.75, A1 = Math.PI * 0.75;
  function arcPath(r, a0, a1) {
    const p = a => [50 + r * Math.sin(a), 50 - r * Math.cos(a)];
    const [x0, y0] = p(a0), [x1, y1] = p(a1);
    return `M${x0.toFixed(2)} ${y0.toFixed(2)}A${r} ${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`;
  }
  const COLS = ['grey', 'grey', 'black', 'orange'];
  function buildKnobs() {
    const el0 = $('knobs'); el0.innerHTML = '';
    KN.forEach((d, k) => {
      const el = document.createElement('div');
      el.className = 'knob c-' + COLS[k];
      let ticks = '';
      for (let i = 0; i <= 10; i++) {
        const a = A0 + (A1 - A0) * i / 10, big = i === 0 || i === 10 || i === 5, r0 = 44, r1 = big ? 49 : 47;
        ticks += `<line x1="${(50 + r0 * Math.sin(a)).toFixed(2)}" y1="${(50 - r0 * Math.cos(a)).toFixed(2)}" x2="${(50 + r1 * Math.sin(a)).toFixed(2)}" y2="${(50 - r1 * Math.cos(a)).toFixed(2)}" stroke="currentColor" stroke-width="${big ? 1.2 : 0.8}"/>`;
      }
      const len = 41 * (A1 - A0);
      el.innerHTML = `<div class="dial" tabindex="0" role="slider" aria-label="${d.label}"><svg class="scale" viewBox="0 0 100 100" aria-hidden="true">${ticks}<path d="${arcPath(41, A0, A1)}" fill="none" stroke="currentColor" stroke-opacity=".25" stroke-width="1.2"/><path class="arc" d="${arcPath(41, A0, A1)}" fill="none" stroke="var(--orange)" stroke-width="2" stroke-dasharray="${len.toFixed(2)}" stroke-dashoffset="${len.toFixed(2)}"/></svg><div class="cap"></div></div><div class="name"><b>${k + 1}</b>${d.label}</div>`;
      el0.appendChild(el);
      const dial = el.querySelector('.dial'), cap = el.querySelector('.cap'), arc = el.querySelector('.arc');
      let raw = S[d.id];
      const show = () => {
        const t = clamp((S[d.id] - d.min) / (d.max - d.min || 1), 0, 1);
        cap.style.transform = `rotate(${(A0 + (A1 - A0) * t) * 180 / Math.PI}deg)`;
        arc.style.strokeDashoffset = (len * (1 - t)).toFixed(2);
        dial.setAttribute('aria-valuemin', d.min); dial.setAttribute('aria-valuemax', d.max);
        dial.setAttribute('aria-valuenow', S[d.id]); dial.setAttribute('aria-valuetext', d.fmt(S[d.id]).replace(/<[^>]+>/g, ''));
      };
      el._show = () => { raw = S[d.id]; show(); };
      const set = v => {
        raw = clamp(v, d.min, d.max);
        const nv = clamp(Math.round(raw / d.step) * d.step, d.min, d.max);
        if (nv === S[d.id]) return;
        S[d.id] = nv;
        if (d.id === 'start' || d.id === 'len') clipFix(d.id);
        show(); screenParams(); stopAll(); recompute();
      };
      show();
      let drag = null;
      dial.addEventListener('pointerdown', e => { e.preventDefault(); dial.focus(); dial.setPointerCapture(e.pointerId); drag = { y: e.clientY, x: e.clientX, v: raw }; });
      dial.addEventListener('pointermove', e => { if (!drag) return; const fine = e.shiftKey ? 0.2 : 1; set(drag.v + ((drag.y - e.clientY) + (e.clientX - drag.x) * 0.5) / 200 * (d.max - d.min) * fine); });
      const end = () => { drag = null; };
      dial.addEventListener('pointerup', end); dial.addEventListener('pointercancel', end);
      dial.addEventListener('wheel', e => { e.preventDefault(); set(raw - Math.sign(e.deltaY) * d.step); }, { passive: false });
      dial.addEventListener('keydown', e => {
        const m = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1, PageUp: 10, PageDown: -10 }[e.key];
        if (m) { e.preventDefault(); e.stopPropagation(); set(raw + m * d.step); }
        if (e.key === 'Home') { e.preventDefault(); set(d.min); } if (e.key === 'End') { e.preventDefault(); set(d.max); }
      });
      dial.addEventListener('dblclick', () => set(d.def));
    });
  }
  const showKnobs = () => [...$('knobs').children].forEach(k => k._show && k._show());
  function clipFix(which) {
    const dur = song ? song.dur : 60;
    if (which === 'start' && S.start + S.len > dur) S.len = Math.max(3, Math.floor(dur - S.start));
    if (S.start + S.len > dur) S.start = Math.max(0, dur - S.len);
    showKnobs();
  }
  function setRanges() {
    const dur = song ? song.dur : 60;
    KN[0].max = Math.max(0.5, Math.floor((dur - 3) * 2) / 2);
    KN[1].max = Math.max(3, Math.min(MAXLEN, Math.floor(dur)));
    KN[1].def = Math.min(30, KN[1].max);
  }

  /* ---------------- printers ---------------- */
  function buildPrinters() {
    $('printers').innerHTML = PM.PROFILES.map(p => `<div class="kk"><span class="led"></span><button class="k grey" data-p="${p.id}"><small>${p.make}</small>${p.name}</button></div>`).join('');
    $('printers').addEventListener('click', e => {
      const b = e.target.closest('button[data-p]'); if (!b) return;
      S.prof = b.dataset.p; S.m = null; showMachine(); stopAll(); recompute(); save();
    });
    $('machine').addEventListener('input', e => {
      const inp = e.target.closest('input'); if (!inp) return;
      const v = parseFloat(inp.value), f = inp.dataset.f, i = +inp.dataset.i;
      const ok = isFinite(v) && v > 0 && v < 100000;
      inp.classList.toggle('bad', !ok);
      if (!ok) return;
      machine()[f][i] = v; showMachine(true); stopAll(); recompute(); save();
    });
  }
  function showMachine(keepInputs) {
    const m = machine(), b = baseProf();
    document.querySelectorAll('#printers button').forEach(x => { const on = x.dataset.p === S.prof; x.classList.toggle('sel', on); });
    if (!keepInputs) document.querySelectorAll('#machine input').forEach(inp => { inp.value = m[inp.dataset.f][+inp.dataset.i]; inp.classList.remove('bad'); });
    $('v-kin').textContent = m.kin === 'corexy' ? 'corexy' : 'cart';
    $('v-fw').textContent = m.fw; $('v-home').textContent = S.home === 'all' ? 'all' : 'x y';
    $('v-fit').textContent = S.fit ? 'on' : 'off'; $('k-fit').classList.toggle('on', S.fit);
    $('mh-a').textContent = m.kin === 'corexy' ? 'a / x' : 'x'; $('mh-b').textContent = m.kin === 'corexy' ? 'b / y' : 'y';
    let note = '';
    if (b.make === 'bambu') note = '<b>Unverified.</b> Bambu does not publish steps per mm, so these are a guess, and its firmware may handle plain G-code differently. Open the file in Bambu Studio to send it, and watch the first seconds closely.';
    else if (b.check) note = '<b>Check these.</b> These are the usual factory values. Send M503 to see your printer\'s real ones.';
    if (m.kin === 'corexy') note += (note ? ' ' : '') + 'CoreXY: voice 1 drives motor A and voice 2 motor B, so the head moves diagonally.';
    if (S.voices === 3 && m.vmax[2] < 8) note += (note ? ' ' : '') + 'Z is slow on this printer, so the middle voice may drop an octave.';
    $('mnote').innerHTML = note;
  }
  $('k-kin').addEventListener('click', () => { const m = machine(); m.kin = m.kin === 'corexy' ? 'cart' : 'corexy'; showMachine(true); stopAll(); recompute(); save(); });
  $('k-fw').addEventListener('click', () => { const m = machine(); m.fw = cycle(['marlin', 'klipper', 'bambu'], m.fw); showMachine(true); recompute(); save(); });
  $('k-home').addEventListener('click', () => { S.home = S.home === 'all' ? 'xy' : 'all'; showMachine(true); recompute(); save(); });
  $('k-fit').addEventListener('click', () => { S.fit = !S.fit; showMachine(true); stopAll(); recompute(); save(); });

  function setVoices(n) {
    S.voices = n;
    document.querySelectorAll('#voices button').forEach(b => { const on = +b.dataset.v === n; b.classList.toggle('sel', on); b.previousElementSibling.classList.toggle('on', on); });
    showMachine(true); stopAll(); recompute(); save();
  }
  $('voices').addEventListener('click', e => { const b = e.target.closest('button[data-v]'); if (b) setVoices(+b.dataset.v); });

  /* ---------------- pipeline ---------------- */
  let rcT = 0;
  function recompute() { clearTimeout(rcT); rcT = setTimeout(recomputeNow, 40); }
  function recomputeNow() {
    if (!song) { V = FIT = G = null; drawAll(); screenStats(); return; }
    const p = prof();
    V = PM.pickVoices(song.an, { voices: S.voices, detail: S.detail / 100, start: S.start, len: S.len });
    FIT = PM.fitVoices(V, p, { shift: S.shift, fit: S.fit });
    G = PM.buildGcode(FIT, p, { title: song.name, home: S.home });
    const n = FIT.reduce((a, v) => a + v.length, 0);
    $('s-about').textContent = n ? `${FIT[0].length} notes in the tune${FIT.length > 1 ? ', ' + FIT.slice(1).map((v, i) => v.length + (i ? ' in the middle' : ' in the bass')).join(', ') : ''}. Press play motors to hear roughly what the printer will sound like.${song.kind === 'audio' ? ' Turn on + song to hear what is missing.' : ''}` : 'No notes found here. Turn up detail, or move the start to a louder part.';
    screenStats(); drawAll(); showCode();
  }

  /* ---------------- loading ---------------- */
  let AC = null;
  const ac = () => { if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)(); return AC; };
  async function loadFile(file) {
    if (!file) return;
    stopAll();
    const name = file.name.replace(/\.[^.]+$/, '');
    const buf = await file.arrayBuffer();
    if (/\.midi?$/i.test(file.name) || (new Uint8Array(buf.slice(0, 4))).join() === '77,84,104,100') {
      try { const notes = PM.parseMidi(buf); if (!notes.length) throw new Error('no notes in this MIDI file'); useNotes(name, notes, 'midi'); }
      catch (e) { state('error', true); msg(String(e.message || e)); }
      return;
    }
    busy(true); state('decoding', true); progress(0, 'decoding');
    let audio;
    try { audio = await new Promise((res, rej) => { const p = ac().decodeAudioData(buf.slice(0), res, rej); if (p && p.catch) p.catch(rej); }); }
    catch (e) { busy(false); hideProgress(); state('error', true); msg('could not read that file'); $('s-about').textContent = 'Your browser could not decode that file. Try an MP3, WAV or OGG.'; return; }
    // mono at 11 kHz is enough to hear the notes
    const len = Math.ceil(audio.duration * SR);
    const off = new OfflineAudioContext(1, len, SR);
    const s = off.createBufferSource(); s.buffer = audio; s.connect(off.destination); s.start();
    const mono = (await off.startRendering()).getChannelData(0);
    const peaks = makePeaks(mono);
    state('listening', true); progress(0, 'listening');
    const an = await analyzeInWorker(mono);
    busy(false); hideProgress();
    song = { name, kind: 'audio', dur: audio.duration, an, buffer: audio, peaks };
    afterLoad();
  }
  function useNotes(name, notes, kind) {
    const an = PM.framesFromNotes(notes);
    const dur = notes.reduce((a, n) => Math.max(a, n.e), 0) + 0.3;
    song = { name, kind, dur, an, notes, peaks: notePeaks(notes, dur) };
    afterLoad();
  }
  function afterLoad() {
    setRanges();
    // start where the sound starts
    let first = song.an.frames.findIndex(f => f && f.length);
    if (song.kind === 'audio') { const r = song.an.rms, mx = Math.max(...r); first = r.findIndex(v => v > mx * 0.1); }
    S.start = clamp(Math.floor(Math.max(0, first * song.an.hop - 0.2) * 2) / 2, 0, KN[0].max);
    S.len = Math.min(KN[1].def, Math.floor(song.dur - S.start) || 3);
    S.shift = 0;
    $('empty').hidden = true;
    $('src-name').textContent = song.name + (song.kind === 'midi' ? ' · midi' : song.kind === 'demo' ? ' · built in' : '');
    $('src-len').textContent = mmss(song.dur);
    $('s-name').textContent = song.name;
    $('src-led').classList.add('on');
    state('ready'); buildKnobs(); screenParams(); recompute();
  }
  let worker = null;
  function analyzeInWorker(mono) {
    return new Promise((res, rej) => {
      if (worker) worker.terminate();
      try { worker = new Worker('js/analyze.js?v=2'); } catch (e) { rej(e); return; }
      worker.onmessage = e => {
        if (e.data.progress !== undefined) progress(e.data.progress, 'listening');
        else if (e.data.done) { res(e.data.done); worker.terminate(); worker = null; }
        else if (e.data.error) { rej(new Error(e.data.error)); }
      };
      worker.onerror = e => rej(e);
      const copy = new Float32Array(mono);
      worker.postMessage({ samples: copy, sr: SR }, [copy.buffer]);
    });
  }
  function makePeaks(x) {
    const n = 1200, out = new Float32Array(n), w = Math.max(1, Math.floor(x.length / n));
    for (let i = 0; i < n; i++) { let m = 0; for (let k = i * w, e = Math.min(x.length, k + w); k < e; k++) { const v = Math.abs(x[k]); if (v > m) m = v; } out[i] = m; }
    const mx = Math.max(...out) || 1; return out.map(v => v / mx);
  }
  function notePeaks(notes, dur) {
    const n = 1200, out = new Float32Array(n);
    for (const nt of notes) for (let i = Math.floor(nt.t / dur * n); i < Math.min(n, Math.ceil(nt.e / dur * n)); i++) out[i] = Math.min(1, out[i] + 0.25 * nt.v);
    const mx = Math.max(...out) || 1; return out.map(v => v / mx);
  }
  function busy(on) { $('busy-led').classList.toggle('on', on); $('busy-led').classList.toggle('blink', on); }
  function progress(p, label) { $('s-progress').hidden = false; $('s-bar').style.width = (p * 100).toFixed(1) + '%'; $('s-pct').textContent = Math.round(p * 100) + '%'; $('s-el').textContent = label; $('s-left').textContent = ''; }
  function hideProgress() { $('s-progress').hidden = true; }

  $('file').addEventListener('change', e => { loadFile(e.target.files[0]); e.target.value = ''; });
  ['e-load', 'x-load'].forEach(id => $(id).addEventListener('click', () => $('file').click()));
  $('e-demo').addEventListener('click', () => useNotes('Ode to Joy', PM.demoNotes(), 'demo'));
  let dragN = 0;
  addEventListener('dragenter', e => { if ([...(e.dataTransfer?.types || [])].includes('Files')) { e.preventDefault(); dragN++; $('dropzone').hidden = false; } });
  addEventListener('dragover', e => { if ([...(e.dataTransfer?.types || [])].includes('Files')) e.preventDefault(); });
  addEventListener('dragleave', () => { if (--dragN <= 0) { dragN = 0; $('dropzone').hidden = true; } });
  addEventListener('drop', e => { e.preventDefault(); dragN = 0; $('dropzone').hidden = true; const f = e.dataTransfer?.files?.[0]; if (f) loadFile(f); });

  /* ---------------- drawing ---------------- */
  function fitCanvas(c) {
    const r = c.getBoundingClientRect(), d = devicePixelRatio || 1;
    const w = Math.max(1, Math.round(r.width * d)), h = Math.max(1, Math.round(r.height * d));
    if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
    const g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); return [g, r.width, r.height];
  }
  let playT = -1;      // playhead in clip seconds, -1 when stopped
  function drawAll() { drawWave(); drawRoll(); drawBed(); }
  function drawWave() {
    const [g, w, h] = fitCanvas($('wave'));
    g.clearRect(0, 0, w, h);
    if (!song) return;
    const P = song.peaks, n = P.length, mid = h / 2, x0 = S.start / song.dur * w, x1 = (S.start + S.len) / song.dur * w;
    g.fillStyle = '#161617'; g.fillRect(x0, 0, x1 - x0, h);
    if (song.notes) {          // midi and demo: a tiny piano roll of the whole song
      let lo = 127, hi = 0; for (const nt of song.notes) { lo = Math.min(lo, nt.m); hi = Math.max(hi, nt.m); }
      const rh = (h - 24) / Math.max(12, hi - lo + 1);
      for (const nt of song.notes) {
        const x = nt.t / song.dur * w, inClip = nt.e > S.start && nt.t < S.start + S.len;
        g.fillStyle = inClip ? '#e9e9e6' : '#4a4a4b';
        g.fillRect(x, 10 + (hi - nt.m) * rh, Math.max(1, (nt.e - nt.t) / song.dur * w - 0.5), Math.max(1, rh - 0.5));
      }
    } else for (let i = 0; i < n; i++) {
      const x = i / n * w, a = P[i] * (h / 2 - 12), inClip = x >= x0 && x <= x1;
      g.fillStyle = inClip ? '#e9e9e6' : '#4a4a4b';
      g.fillRect(x, mid - a, Math.max(1, w / n - 0.4), a * 2 || 1);
    }
    g.strokeStyle = css('--orange') || '#ff5a1f'; g.lineWidth = 1.5;
    g.beginPath(); g.moveTo(x0 + .5, 0); g.lineTo(x0 + .5, h); g.moveTo(x1 - .5, 0); g.lineTo(x1 - .5, h); g.stroke();
    g.fillStyle = css('--orange') || '#ff5a1f'; g.fillRect(x0, 0, x1 - x0, 3);
    g.font = '400 10px "IBM Plex Mono", monospace'; g.fillStyle = '#8d8d8a';
    g.fillText(mmss(S.start), Math.min(x0 + 6, w - 40), h - 8);
    if (playT >= 0 && playMode) { const x = (S.start + playT) / song.dur * w; g.fillStyle = '#fff'; g.fillRect(x, 0, 1, h); }
  }
  function drawRoll() {
    const c = $('roll'), [g, w, h] = fitCanvas(c);
    g.clearRect(0, 0, w, h);
    const padL = 40, padR = 12, padT = 10, padB = 22, iw = w - padL - padR, ih = h - padT - padB;
    g.font = '400 9.5px "IBM Plex Mono", monospace';
    if (!FIT) {
      g.fillStyle = '#5a5a58'; g.fillText('NOTES SHOW UP HERE', padL, padT + ih / 2); return;
    }
    let lo = 999, hi = -999;
    FIT.forEach(v => v.forEach(n => { lo = Math.min(lo, n.m); hi = Math.max(hi, n.m); }));
    if (lo > hi) { lo = 48; hi = 72; }
    lo -= 2; hi += 2; if (hi - lo < 18) { const c2 = (hi + lo) / 2; lo = Math.floor(c2 - 9); hi = Math.ceil(c2 + 9); }
    const rows = hi - lo + 1, rh = ih / rows, X = t => padL + t / S.len * iw, Y = m => padT + (hi - m) * rh;
    // rows and octave lines
    for (let m = lo; m <= hi; m++) {
      const black = [1, 3, 6, 8, 10].includes(((m % 12) + 12) % 12);
      if (black) { g.fillStyle = '#101011'; g.fillRect(padL, Y(m), iw, rh); }
      if (m % 12 === 0) { g.fillStyle = '#262627'; g.fillRect(padL, Y(m) + rh, iw, 1); g.fillStyle = '#5a5a58'; g.fillText(PM.noteName(m), 6, Y(m) + rh / 2 + 3); }
    }
    // time grid
    const step = [1, 2, 5, 10, 15, 30, 60].find(st => iw / (S.len / st) >= 52) || 60;
    for (let t = 0; t <= S.len + 1e-6; t += step) { const x = X(t); g.fillStyle = '#1c1c1d'; g.fillRect(x, padT, 1, ih); g.fillStyle = '#5a5a58'; g.fillText(mmss(S.start + t), x + 3, h - 7); }
    // notes, voice 3 first so the tune sits on top
    for (let i = FIT.length - 1; i >= 0; i--) {
      g.fillStyle = VCOL[i];
      for (const n of FIT[i]) {
        const x = X(n.t), ww = Math.max(1.5, n.d / S.len * iw - 1);
        const on = playT >= n.t && playT < n.t + n.d && playMode === 'motors';
        g.globalAlpha = on ? 1 : 0.85;
        g.fillRect(x, Y(n.m) + 1, ww, Math.max(1.5, rh - 2));
        if (on) { g.fillStyle = '#fff'; g.fillRect(x, Y(n.m) + 1, 2, Math.max(1.5, rh - 2)); g.fillStyle = VCOL[i]; }
      }
    }
    g.globalAlpha = 1;
    if (playT >= 0) { const x = X(playT); g.fillStyle = playMode === 'orig' ? '#8d8d8a' : (css('--orange') || '#ff5a1f'); g.fillRect(x, padT, 1.5, ih); }
  }
  function headAt(t) {
    if (!G || !G.path.length) return null;
    const P = G.path;
    let a = 0, b = P.length - 1;
    while (b - a > 1) { const m = (a + b) >> 1; if (P[m].t <= t) a = m; else b = m; }
    const p0 = P[a], p1 = P[b], k = p1.t > p0.t ? clamp((t - p0.t) / (p1.t - p0.t), 0, 1) : 1;
    return p0.p.map((v, j) => v + (p1.p[j] - v) * k);
  }
  function drawBed() {
    const [g, w, h] = fitCanvas($('bedmap'));
    g.clearRect(0, 0, w, h);
    const p = prof(), bx = p.bed[0], by = p.bed[1];
    const zw = 26, pad = 18, sc = Math.min((w - pad * 2 - zw - 10) / bx, (h - pad * 2) / by);
    const ox = pad + ((w - pad * 2 - zw - 10) - bx * sc) / 2, oy = pad + ((h - pad * 2) - by * sc) / 2;
    const X = x => ox + x * sc, Y = y => oy + (by - y) * sc;
    g.strokeStyle = '#2a2a2b'; g.lineWidth = 1; g.strokeRect(X(0) + .5, Y(by) + .5, bx * sc, by * sc);
    g.fillStyle = '#1a1a1b'; for (let gx = 0; gx <= bx; gx += 10) for (let gy = 0; gy <= by; gy += 10) g.fillRect(X(gx), Y(gy), 1, 1);
    g.font = '400 9px "IBM Plex Mono", monospace'; g.fillStyle = '#5a5a58';
    g.fillText(`${bx} × ${by}`, X(0), Y(0) + 13);
    if (!G) return;
    g.setLineDash([3, 3]); g.strokeStyle = '#3a3a3b'; g.strokeRect(X(G.lo[0]), Y(G.hi[1]), (G.hi[0] - G.lo[0]) * sc, (G.hi[1] - G.lo[1]) * sc); g.setLineDash([]);
    g.strokeStyle = 'rgba(233,233,230,.35)'; g.lineWidth = 1; g.beginPath();
    G.path.forEach((q, i) => { const x = X(q.p[0]), y = Y(q.p[1]); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.stroke();
    // z gauge
    const zx = w - pad - zw, zt = oy, zb = oy + by * sc, zr = v => zb - (v - G.lo[2]) / (G.hi[2] - G.lo[2] || 1) * (zb - zt);
    g.strokeStyle = '#2a2a2b'; g.strokeRect(zx + .5, zt + .5, zw - 8, zb - zt);
    g.fillStyle = '#5a5a58'; g.fillText('Z', zx + 4, zb + 13);
    const hp = playT >= 0 && playMode === 'motors' ? headAt(playT) : G.path[G.path.length - 1].p;
    if (hp) {
      if (playT >= 0 && playMode === 'motors') {
        g.strokeStyle = css('--orange') || '#ff5a1f'; g.lineWidth = 1.5; g.beginPath();
        let started = false;
        for (const q of G.path) { if (q.t > playT) break; const x = X(q.p[0]), y = Y(q.p[1]); started ? g.lineTo(x, y) : (g.moveTo(x, y), started = true); }
        g.lineTo(X(hp[0]), Y(hp[1])); g.stroke();
      }
      g.fillStyle = css('--orange') || '#ff5a1f';
      g.beginPath(); g.arc(X(hp[0]), Y(hp[1]), 4, 0, 7); g.fill();
      g.fillStyle = '#e9e9e6'; g.fillRect(zx + 2, zr(hp[2]) - 1, zw - 11, 3);
      $('bed-pos').textContent = `x ${hp[0].toFixed(1)} y ${hp[1].toFixed(1)} z ${hp[2].toFixed(2)}`;
    }
  }
  // click the overview to move the clip
  $('wave').addEventListener('pointerdown', e => {
    if (!song) return;
    const r = $('wave').getBoundingClientRect();
    const t = (e.clientX - r.left) / r.width * song.dur;
    S.start = clamp(Math.round((t - S.len / 2) * 2) / 2, 0, KN[0].max); clipFix('start');
    stopAll(); screenParams(); recompute();
  });

  /* ---------------- g-code view ---------------- */
  const SHOW_LINES = 1500;
  let codeTimes = [];
  function showCode() {
    if (!G) { $('code').textContent = ''; return; }
    const lines = G.text.split('\n'), out = [];
    codeTimes = [];
    const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
    for (let i = 0; i < Math.min(lines.length, SHOW_LINES); i++) {
      const l = lines[i], m = /^; (\d+\.\d+)s /.exec(l);
      if (m) codeTimes.push([+m[1], i]);
      out.push(`<span data-i="${i}" class="${l.startsWith(';') ? 'c' : l.startsWith('G1') ? 'g' : ''}">${esc(l)}</span>`);
    }
    if (lines.length > SHOW_LINES) out.push(`<span class="c">; … ${lines.length - SHOW_LINES} more lines in the file</span>`);
    $('code').innerHTML = out.join('\n');
    lastCode = -1;
  }
  let lastCode = -1;
  function codeAt(t) {
    let li = -1;
    for (const [ct, i] of codeTimes) { if (ct <= t + 1e-3) li = i; else break; }
    if (li === lastCode) return;
    const pre = $('code');
    pre.querySelectorAll('.now').forEach(x => x.classList.remove('now'));
    lastCode = li; if (li < 0) return;
    const el = pre.querySelector(`[data-i="${li}"]`), nx = pre.querySelector(`[data-i="${li + 1}"]`);
    if (el) { el.classList.add('now'); nx && nx.classList.add('now'); pre.scrollTop = el.offsetTop - pre.clientHeight / 3; }
  }

  /* ---------------- sound ---------------- */
  let playMode = null, playSrc = [], raf = 0, t0 = 0, schedIdx = null, schedTimer = 0, master = null;
  let wave = null;
  function stepperWave(c) {
    // thin, buzzy: a pulse train softened at the top, close to how a stepper sings
    if (wave) return wave;
    const n = 24, re = new Float32Array(n), im = new Float32Array(n);
    for (let k = 1; k < n; k++) im[k] = Math.sin(Math.PI * k * 0.3) / k * Math.exp(-k / 7);
    return (wave = c.createPeriodicWave(re, im));
  }
  function playMotors() {
    if (!FIT || !G) { msg('load a song first'); return; }
    stopAll();
    const c = ac(); c.resume();
    master = c.createGain(); master.gain.value = 0.22;
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2600; lp.Q.value = 0.5;
    master.connect(lp); lp.connect(c.destination);
    playMode = 'motors'; t0 = c.currentTime + 0.08; schedIdx = FIT.map(() => 0);
    const pw = stepperWave(c), vg = [1, 0.8, 0.6];
    const sched = () => {
      const now = c.currentTime - t0, until = now + 0.4;
      FIT.forEach((v, i) => {
        while (schedIdx[i] < v.length && v[schedIdx[i]].t < until) {
          const n = v[schedIdx[i]++]; if (n.t + n.d < now) continue;
          const o = c.createOscillator(), gn = c.createGain();
          o.setPeriodicWave(pw); o.frequency.value = n.f;
          const a = t0 + Math.max(n.t, now), e = t0 + n.t + n.d;
          gn.gain.setValueAtTime(0, a); gn.gain.linearRampToValueAtTime(vg[i], a + 0.006);
          gn.gain.setValueAtTime(vg[i], Math.max(a + 0.007, e - 0.012)); gn.gain.linearRampToValueAtTime(0, e);
          o.connect(gn); gn.connect(master); o.start(a); o.stop(e + 0.02);
          playSrc.push(o);
        }
      });
      if (playSrc.length > 400) playSrc = playSrc.slice(-200);
    };
    sched(); schedTimer = setInterval(sched, 120);
    if (S.blend) { const bl = c.createGain(); bl.gain.value = 1; bl.connect(c.destination); playSrc.push({ stop() { bl.disconnect(); } }); origInto(c, bl, t0, 0.3); }
    $('play-led').classList.add('on'); state('playing', true); startClock(G.dur);
  }
  // the original clip into `out`, starting at audio time `at`
  function origInto(c, out, at, vol) {
    if (song.kind === 'audio') {
      const g = c.createGain(); g.gain.value = vol; g.connect(out);
      const s = c.createBufferSource(); s.buffer = song.buffer; s.connect(g);
      s.start(at, S.start, S.len); playSrc.push(s);
    } else {
      for (const n of song.notes) {
        if (n.e < S.start || n.t > S.start + S.len) continue;
        const o = c.createOscillator(), gn = c.createGain(); o.type = 'triangle'; o.frequency.value = PM.mtof(n.m);
        const a = at + Math.max(0, n.t - S.start), e = at + Math.min(S.len, n.e - S.start);
        gn.gain.setValueAtTime(0, a); gn.gain.linearRampToValueAtTime(0.09 * n.v * vol, a + 0.01); gn.gain.setTargetAtTime(0, e - 0.02, 0.02);
        o.connect(gn); gn.connect(out); o.start(a); o.stop(e + 0.15); playSrc.push(o);
      }
    }
  }
  function playOrig() {
    if (!song) { msg('load a song first'); return; }
    stopAll();
    const c = ac(); c.resume();
    master = c.createGain(); master.gain.value = 1; master.connect(c.destination);
    playMode = 'orig'; t0 = c.currentTime + 0.05;
    origInto(c, master, t0, 0.9);
    $('orig-led').classList.add('on'); state('original', true); startClock(S.len);
  }
  function startClock(total) {
    $('s-progress').hidden = false;
    const c = ac();
    const frame = () => {
      playT = c.currentTime - t0;
      if (playT >= total) { stopAll(); return; }
      const t = Math.max(0, playT);
      $('s-bar').style.width = (t / total * 100).toFixed(2) + '%';
      $('s-el').textContent = mmss(t); $('s-pct').textContent = Math.round(t / total * 100) + '%'; $('s-left').textContent = mmss(total - t) + ' left';
      $('roll-time').textContent = mmss(S.start + t) + '.' + Math.floor((t * 10) % 10);
      drawRoll(); drawWave(); if (playMode === 'motors') { drawBed(); codeAt(t); }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
  }
  function stopAll() {
    cancelAnimationFrame(raf); clearInterval(schedTimer);
    playSrc.forEach(s => { try { s.stop(); } catch (e) {} }); playSrc = [];
    if (master) { try { master.disconnect(); } catch (e) {} master = null; }
    const was = playMode; playMode = null; playT = -1;
    $('play-led').classList.remove('on'); $('orig-led').classList.remove('on');
    if (was) { hideProgress(); state('ready'); drawAll(); $('code').querySelectorAll('.now').forEach(x => x.classList.remove('now')); lastCode = -1; }
  }
  $('k-play').addEventListener('click', () => playMode === 'motors' ? stopAll() : playMotors());
  $('k-orig').addEventListener('click', () => playMode === 'orig' ? stopAll() : playOrig());
  $('k-stop').addEventListener('click', stopAll);
  $('k-blend').addEventListener('click', () => { S.blend = !S.blend; $('v-blend').textContent = S.blend ? 'on' : 'off'; $('k-blend').classList.toggle('on', S.blend); if (playMode === 'motors') playMotors(); });

  /* ---------------- out ---------------- */
  const fileName = () => (song ? song.name : 'song').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) + '-' + prof().id + '.gcode';
  function saveGcode() {
    if (!G) { msg('load a song first'); return; }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([G.text], { type: 'text/plain' }));
    a.download = fileName(); document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    flash($('save-led')); msg('saved ' + a.download);
  }
  $('x-gcode').addEventListener('click', saveGcode);
  $('x-copy').addEventListener('click', async () => {
    if (!G) { msg('load a song first'); return; }
    try { await navigator.clipboard.writeText(G.text); msg('g-code copied'); } catch (e) { msg('copy did not work, use save'); }
  });

  /* ---------------- theme and help ---------------- */
  let theme = 'auto';
  try { const t = localStorage.getItem('hammi-theme'); if (t === 'light' || t === 'dark') theme = t; } catch (e) {}
  function applyTheme() {
    if (theme === 'auto') delete document.documentElement.dataset.theme; else document.documentElement.dataset.theme = theme;
    $('theme-val').textContent = theme; $('theme-led').classList.toggle('on', theme !== 'auto');
    try { if (theme === 'auto') localStorage.removeItem('hammi-theme'); else localStorage.setItem('hammi-theme', theme); } catch (e) {}
  }
  $('theme-key').addEventListener('click', () => { theme = cycle(['auto', 'light', 'dark'], theme); applyTheme(); });
  function toggleHelp(on) { const h = $('help'); on = on === undefined ? h.hidden : on; h.hidden = !on; $('help-led').classList.toggle('on', on); $('help-key').setAttribute('aria-expanded', on); requestAnimationFrame(drawAll); }
  $('help-key').addEventListener('click', () => toggleHelp());
  $('help-close').addEventListener('click', () => toggleHelp(false));

  addEventListener('keydown', e => {
    if (e.target.closest('input, textarea') || e.metaKey || e.ctrlKey || e.altKey) return;
    const k = e.key.toLowerCase();
    if (k === ' ' && !e.target.closest('button')) { e.preventDefault(); playMode ? stopAll() : playMotors(); }
    else if (k === 'o') playMode === 'orig' ? stopAll() : playOrig();
    else if (k === 's') { e.preventDefault(); saveGcode(); }
    else if (k === '1' || k === '2' || k === '3') setVoices(+k);
    else if (k === 'escape') { stopAll(); toggleHelp(false); }
  });
  // keys look pressed while held
  document.addEventListener('pointerdown', e => { const k = e.target.closest('.k'); if (k) { k.classList.add('press'); const up = () => { k.classList.remove('press'); removeEventListener('pointerup', up); }; addEventListener('pointerup', up); } });

  let rzT = 0;
  addEventListener('resize', () => { clearTimeout(rzT); rzT = setTimeout(drawAll, 60); });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', drawAll);

  /* ---------------- start ---------------- */
  applyTheme(); buildPrinters(); showMachine(); buildKnobs(); screenParams(); setVoices(S.voices); screenStats();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(drawAll);
  window.PM1 = { S, get G() { return G; }, get FIT() { return FIT; }, get song() { return song; }, loadFile, useNotes };
})();
