// SY-1 modular synth: the rack, cables, knobs, keyboard, sequencer and patch library.
'use strict';
(function () {
  const $ = id => document.getElementById(id);
  const D = SY.DEFS, U = 24, ROWS = 12;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const clone = o => JSON.parse(JSON.stringify(o));
  const uid = () => 'u' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const NN = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
  const nname = p => NN[((p % 12) + 12) % 12] + (Math.floor(p / 12) - 1);
  const COLS = ['or', 'bk', 'gy', 'wh'], COLNAME = { or: 'orange', bk: 'black', gy: 'grey', wh: 'white' };
  const STRUCT_SEL = { slope: 1 };
  const RATES = [4, 2, 1, 0.5, 0.25], RATE_NAME = { 4: '1/16', 2: '1/8', 1: '1/4', 0.5: '1/2', 0.25: '1 bar' };

  let P = null;                 // the patch on the rack
  const UI = { oct: 3, rec: false, cur: 0 };

  // ---------------------------------------------------------------- toast + menu
  let toastT = 0;
  function toast(html, ms = 2600) { const t = $('toast'); t.innerHTML = html; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { t.hidden = true; }, ms); }
  function menu(x, y, items) {
    const m = $('menu'); m.innerHTML = '';
    for (const it of items) {
      if (it.title) { const d = document.createElement('div'); d.className = 'mt'; d.textContent = it.title; m.appendChild(d); continue; }
      const b = document.createElement('button'); b.innerHTML = (it.col ? `<i style="background:var(--c-${it.col})"></i>` : '') + esc(it.label);
      b.onclick = () => { closeMenu(); it.fn(); }; m.appendChild(b);
    }
    m.hidden = false; const r = m.getBoundingClientRect();
    m.style.left = Math.min(x, innerWidth - r.width - 8) + 'px'; m.style.top = Math.min(y, innerHeight - r.height - 8) + 'px';
  }
  function closeMenu() { $('menu').hidden = true; }
  document.addEventListener('pointerdown', e => { if (!e.target.closest('#menu')) closeMenu(); }, true);

  // ---------------------------------------------------------------- audio
  let ctx = null, master = null, analyser = null;
  const voices = [];            // every sounding voice
  const held = new Map();       // key -> voice (keyboard, MIDI)
  function ensureCtx() {
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive' });
      master = ctx.createGain(); master.gain.value = 1.5;
      const lim = ctx.createDynamicsCompressor(); lim.threshold.value = -3; lim.knee.value = 4; lim.ratio.value = 14; lim.attack.value = 0.002; lim.release.value = 0.15;
      analyser = ctx.createAnalyser(); analyser.fftSize = 2048;
      master.connect(lim); lim.connect(analyser); analyser.connect(ctx.destination);
      requestAnimationFrame(scope);
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  function prune() { const now = ctx ? ctx.currentTime : 0; for (let i = voices.length - 1; i >= 0; i--) if (voices[i].endAt < now) voices.splice(i, 1); }
  function play(p, vel, t, dur) {
    ensureCtx(); prune();
    const live = voices.filter(v => v.endAt === Infinity || v.endAt > ctx.currentTime);
    if (live.length >= 16) { const old = live[0]; old.kill(ctx.currentTime); }
    let v;
    try { v = SY.voice(ctx, master, P, p, vel, t ?? ctx.currentTime); } catch (e) { console.error(e); return null; }
    voices.push(v); if (dur) v.stop((t ?? ctx.currentTime) + dur);
    return v;
  }
  function noteOn(key, p, vel = 0.8) {
    if (held.has(key)) noteOff(key);
    const v = play(p, vel); if (!v) return; held.set(key, v); kbLight(p, true);
    readout(`note <b>${nname(p)}</b> · velocity ${Math.round(vel * 100)}`);
    if (UI.rec) recNote(p);
  }
  function noteOff(key) { const v = held.get(key); if (!v) return; held.delete(key); v.stop(ctx.currentTime); if (![...held.values()].some(o => o.p === v.p)) kbLight(v.p, false); }
  function allOff() { for (const k of [...held.keys()]) noteOff(k); }
  function liveSet(m, d, val) {
    if (!ctx) return;
    if (SY.isFx(m.type)) { const b = SY.bus(ctx, master, P); b.set(m.id, d.id, val, m.k); return; }
    for (const v of voices) if (v.endAt > ctx.currentTime) v.set(m.id, d.id, val, m.k);
  }

  // scope + meter + voice count
  let scopeBuf = null;
  function scope() {
    requestAnimationFrame(scope);
    if (!analyser || document.hidden) return;
    const c = $('scope'), g = c.getContext('2d'), W = c.width, H = c.height;
    scopeBuf ||= new Float32Array(analyser.fftSize); analyser.getFloatTimeDomainData(scopeBuf);
    let start = 0; for (let i = 1; i < scopeBuf.length / 2; i++) if (scopeBuf[i - 1] < 0 && scopeBuf[i] >= 0) { start = i; break; }
    const n = 900; let pk = 0, ss = 0;
    g.clearRect(0, 0, W, H);
    g.strokeStyle = 'rgba(255,255,255,.07)'; g.lineWidth = 1; g.beginPath(); g.moveTo(0, H / 2); g.lineTo(W, H / 2); g.stroke();
    g.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--orange').trim() || '#ff5a1f'; g.lineWidth = 2.5; g.beginPath();
    for (let i = 0; i < n; i++) { const s = scopeBuf[start + i] || 0; const x = i / (n - 1) * W, y = H / 2 - s * H * 0.45; i ? g.lineTo(x, y) : g.moveTo(x, y); }
    g.stroke();
    for (let i = 0; i < scopeBuf.length; i++) { const a = Math.abs(scopeBuf[i]); if (a > pk) pk = a; ss += scopeBuf[i] * scopeBuf[i]; }
    const m = $('meter'); m.style.width = Math.min(100, Math.sqrt(ss / scopeBuf.length) * 250) + '%'; m.classList.toggle('hot', pk > 0.95);
    prune(); const nv = voices.filter(v => v.endAt === Infinity || v.endAt > ctx.currentTime).length;
    $('scr-voices').textContent = nv + (nv === 1 ? ' voice' : ' voices'); $('scr-led').style.opacity = nv ? 1 : 0.35;
  }
  let readT = 0;
  function readout(html) { const r = $('scr-read'); r.innerHTML = html; clearTimeout(readT); readT = setTimeout(() => { r.textContent = 'ready · press a key'; }, 2600); }

  // ---------------------------------------------------------------- history + saving
  const H = { list: [], i: -1 };
  const snap = () => JSON.stringify({ name: P.name, modules: P.modules, cables: P.cables, seq: P.seq });
  function commit() {
    const s = snap(); if (H.list[H.i] === s) return;
    H.list = H.list.slice(0, H.i + 1); H.list.push(s); if (H.list.length > 120) H.list.shift(); H.i = H.list.length - 1;
    $('undo-led').classList.toggle('on', H.i > 0);
    if (H.list.length > 1) { fork(); save(); }
  }
  function restore(i) {
    H.i = i; const o = JSON.parse(H.list[i]); Object.assign(P, o); P.rev++;
    $('undo-led').classList.toggle('on', H.i > 0); renderAll(); fork(); save();
  }
  function undo() { if (H.i <= 0) return toast('Nothing to undo'); restore(H.i - 1); }
  function redo() { if (H.i >= H.list.length - 1) return; restore(H.i + 1); }
  function resetHistory() { H.list = []; H.i = -1; commit(); }
  function uniqueName(n) { const names = new Set(Object.values(SY.lib()).map(p => p.name)); if (!names.has(n)) return n; let i = 2; while (names.has(n + ' ' + i)) i++; return n + ' ' + i; }
  function fork() { // the first change to a factory patch turns it into your own copy
    if (!P.factory) return;
    const was = P.name; P.factory = false; P.from = P.id; P.id = uid(); if (SY.FACTORY.some(f => f.name === P.name)) P.name = uniqueName('My ' + (/^.[A-Z]/.test(was) ? was : was[0].toLowerCase() + was.slice(1))); $('pname').value = P.name; $('scr-name').textContent = P.name;
    toast(`Saved as your own patch, <b>${esc(P.name)}</b>`); renderList();
  }
  let saveT = 0;
  function save(now) {
    clearTimeout(saveT);
    const go = () => { if (P.factory) return; P.upd = Date.now(); const lib = SY.lib(); lib[P.id] = clone(P); if (!SY.saveLib(lib)) toast('Could not save, browser storage is full'); try { localStorage.setItem('sy1-cur', P.id); } catch (e) {} renderList(); };
    if (now) go(); else saveT = setTimeout(go, 350);
  }
  function loadPatch(p) {
    allOff(); P = SY.norm(p); P.rev = (P.rev || 1) + 1; P.seq = normSeq(P.seq);
    try { localStorage.setItem('sy1-cur', P.id); } catch (e) {}
    $('pname').value = P.name; $('scr-name').textContent = P.name;
    UI.cur = 0; renderAll(); resetHistory(); renderList(); renderSeq();
  }
  function normSeq(s) {
    s ||= {}; s.bpm = Math.min(240, Math.max(40, Math.round(s.bpm || 120))); s.len = Math.min(16, Math.max(1, s.len || 16)); s.gate = Math.min(1, Math.max(0.05, s.gate || 0.5)); if (!RATES.includes(s.rate)) s.rate = 4;
    s.steps ||= []; for (let i = 0; i < 16; i++) { const o = s.steps[i] ||= { p: 48, on: false, acc: false }; o.p = Math.min(108, Math.max(12, o.p | 0)); o.on = !!o.on; o.acc = !!o.acc; }
    s.steps.length = 16; return s;
  }

  // ---------------------------------------------------------------- rack
  const sheet = $('sheet'), svg = $('cables'), rack = $('rack');
  const modEl = new Map();
  function renderAll() {
    for (const el of modEl.values()) el.remove(); modEl.clear();
    P.modules.forEach((m, i) => { const el = mkMod(m, i); sheet.appendChild(el); modEl.set(m.id, el); });
    sizeSheet(); drawCables(); stat();
  }
  function stat() { $('pstat').textContent = `${P.modules.length} module${P.modules.length === 1 ? '' : 's'} · ${P.cables.length} cable${P.cables.length === 1 ? '' : 's'}`; }
  function sizeSheet() {
    let w = 0, h = 0; for (const m of P.modules) { w = Math.max(w, (m.x + D[m.type].w + 6) * U); h = Math.max(h, (m.y + ROWS + 2) * U); }
    sheet.style.width = Math.max(w, rack.clientWidth) + 'px'; sheet.style.height = Math.max(h, rack.clientHeight) + 'px';
    svg.setAttribute('width', sheet.offsetWidth); svg.setAttribute('height', sheet.offsetHeight);
  }
  function mkMod(m, idx) {
    const d = D[m.type], el = document.createElement('div');
    el.className = 'mod t-' + m.type; el.dataset.m = m.id;
    el.style.left = m.x * U + 'px'; el.style.top = m.y * U + 'px'; el.style.width = d.w * U + 'px';
    const inner = d.w * U - 12;
    el.style.setProperty('--kc', Math.max(1, Math.floor(inner / 52))); el.style.setProperty('--jc', Math.max(2, Math.floor(inner / 36)));
    el.innerHTML = `<div class="mh"><span>${esc(d.name)}</span><span class="no">${String(idx + 1).padStart(2, '0')}</span>${d.fx ? '<span class="fxdot" title="Shared by all notes"></span>' : ''}<button class="x" title="Remove module" aria-label="Remove ${esc(d.name)}">×</button></div><div class="mb"><div class="mabout">${esc(d.about)}</div></div>`;
    const mb = el.querySelector('.mb');
    const sels = d.knobs.filter(k => k.sel), knobs = d.knobs.filter(k => !k.sel);
    for (const kd of sels) mb.appendChild(mkSel(m, kd));
    if (knobs.length) { const g = document.createElement('div'); g.className = 'knobs'; for (const kd of knobs) g.appendChild(mkKnob(m, kd)); mb.appendChild(g); }
    const sp = document.createElement('div'); sp.className = 'grow'; mb.appendChild(sp);
    const js = document.createElement('div'); js.className = 'jacks';
    for (const j of d.ins) js.appendChild(mkJack(m, j, 'i'));
    for (const j of d.outs) js.appendChild(mkJack(m, j, 'o'));
    mb.appendChild(js);
    el.querySelector('.mh').addEventListener('pointerdown', e => { if (!e.target.closest('.x')) dragMod(e, m, el); });
    el.querySelector('.x').addEventListener('click', () => removeMod(m.id));
    return el;
  }
  function mkJack(m, j, dir) {
    const el = document.createElement('div'); el.className = 'jk ' + dir; el.dataset.m = m.id; el.dataset.j = j; el.dataset.d = dir;
    el.title = (dir === 'o' ? 'output: ' : 'input: ') + j;
    el.innerHTML = dir === 'o' ? `<span class="hole"></span><span class="jl">${esc(j)}</span>` : `<span class="jl">${esc(j)}</span><span class="hole"></span>`;
    el.addEventListener('pointerdown', e => startPatch(e, el));
    return el;
  }
  function fmt(d, v) {
    if (d.sel) return v;
    if (d.u === 'Hz') return (v >= 1000 ? (v / 1000).toFixed(v >= 10000 ? 0 : 1) + 'k' : v < 10 ? v.toFixed(2) : Math.round(v)) + ' Hz';
    if (d.u === 's') return v < 1 ? Math.round(v * 1000) + ' ms' : v.toFixed(2) + ' s';
    if (d.u === 'oct') return (v > 0 ? '+' : '') + v + ' oct';
    if (d.u === 'st') return (v > 0 ? '+' : '') + v + ' st';
    if (d.u === 'ct') return (v > 0 && d.bip ? '+' : '') + Math.round(v) + ' ct';
    return (d.bip && v > 0.004 ? '+' : '') + Math.round(v * 100) + '%';
  }
  const arcPt = (a, r) => [22 + r * Math.cos(a), 22 + r * Math.sin(a)];
  function arc(a0, a1, r) { if (Math.abs(a1 - a0) < 1e-3) return ''; const [x0, y0] = arcPt(a0, r), [x1, y1] = arcPt(a1, r); return `M${x0.toFixed(2)},${y0.toFixed(2)} A${r},${r} 0 ${Math.abs(a1 - a0) > Math.PI ? 1 : 0} ${a1 > a0 ? 1 : 0} ${x1.toFixed(2)},${y1.toFixed(2)}`; }
  const A0 = Math.PI * 0.75, SWEEP = Math.PI * 1.5;
  function mkKnob(m, d) {
    const el = document.createElement('div'); el.className = 'kn';
    el.innerHTML = `<span class="kv"></span><div class="dial" tabindex="0" role="slider" aria-label="${esc(D[m.type].name + ' ' + d.label)}"><svg viewBox="0 0 44 44"><path class="trk" d="${arc(A0, A0 + SWEEP, 20)}"/><path class="val"/></svg><span class="cap"><i></i></span></div><span class="kl">${esc(d.label)}</span>`;
    const dial = el.querySelector('.dial'), val = el.querySelector('.val'), cap = el.querySelector('.cap'), kv = el.querySelector('.kv');
    const show = () => {
      const v = m.k[d.id], x = SY.toPos(d, v), a = A0 + SWEEP * x;
      const from = d.bip ? A0 + SWEEP * SY.toPos(d, 0) : A0;
      val.setAttribute('d', a >= from ? arc(from, a, 20) : arc(a, from, 20));
      cap.style.transform = `rotate(${(-135 + 270 * x).toFixed(1)}deg)`; kv.textContent = fmt(d, v); dial.setAttribute('aria-valuetext', fmt(d, v));
    };
    el._show = show; show();
    const set = (v, quiet) => { v = Math.min(d.max, Math.max(d.min, v)); if (d.step) v = Math.round(v / d.step) * d.step; if (v === m.k[d.id]) return; m.k[d.id] = v; show(); liveSet(m, d, v); if (!quiet) readout(`${esc(D[m.type].name)} ${idxOf(m)} · ${esc(d.label)} · <b>${esc(fmt(d, v))}</b>`); };
    dial.addEventListener('pointerdown', e => {
      if (e.button !== 0) return; e.preventDefault(); dial.focus({ preventScroll: true }); dial.setPointerCapture(e.pointerId); el.classList.add('on');
      let y0 = e.clientY, x0 = SY.toPos(d, m.k[d.id]); const range = d.step ? Math.max(90, (d.max - d.min) / d.step * 12) : 200;
      const mv = ev => { const sc = ev.shiftKey ? range * 5 : range; set(SY.fromPos(d, x0 + (y0 - ev.clientY) / sc)); };
      const up = () => { el.classList.remove('on'); dial.removeEventListener('pointermove', mv); dial.removeEventListener('pointerup', up); dial.removeEventListener('pointercancel', up); commit(); };
      dial.addEventListener('pointermove', mv); dial.addEventListener('pointerup', up); dial.addEventListener('pointercancel', up);
    });
    let wT = 0;
    dial.addEventListener('wheel', e => { e.preventDefault(); const dir = e.deltaY < 0 ? 1 : -1; if (d.step) set(m.k[d.id] + dir * d.step); else set(SY.fromPos(d, SY.toPos(d, m.k[d.id]) + dir * (e.shiftKey ? 0.005 : 0.025))); clearTimeout(wT); wT = setTimeout(commit, 400); }, { passive: false });
    dial.addEventListener('dblclick', () => { set(d.def); commit(); });
    dial.addEventListener('keydown', e => { const dir = e.key === 'ArrowUp' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowDown' || e.key === 'ArrowLeft' ? -1 : 0; if (!dir) return; e.preventDefault(); e.stopPropagation(); if (d.step) set(m.k[d.id] + dir * d.step); else set(SY.fromPos(d, SY.toPos(d, m.k[d.id]) + dir * 0.02)); clearTimeout(wT); wT = setTimeout(commit, 400); });
    return el;
  }
  function mkSel(m, d) {
    const el = document.createElement('div'); el.className = 'sel';
    el.innerHTML = `<span class="lb">${esc(d.label)}</span><button class="sv" title="Click for the next choice, right-click for the one before">${esc(m.k[d.id])}</button>`;
    const b = el.querySelector('.sv');
    const step = dir => {
      const i = d.opts.indexOf(m.k[d.id]), old = m.k[d.id], v = d.opts[(i + dir + d.opts.length) % d.opts.length]; m.k[d.id] = v; b.textContent = v;
      if (STRUCT_SEL[d.id] || (m.type === 'lfo' && (v === 'random' || old === 'random'))) P.rev++; else liveSet(m, d, v);
      readout(`${esc(D[m.type].name)} ${idxOf(m)} · ${esc(d.label)} · <b>${esc(v)}</b>`); commit();
    };
    b.addEventListener('click', e => step(e.shiftKey ? -1 : 1));
    b.addEventListener('contextmenu', e => { e.preventDefault(); step(-1); });
    b.addEventListener('wheel', e => { e.preventDefault(); step(e.deltaY < 0 ? 1 : -1); }, { passive: false });
    return el;
  }
  const idxOf = m => String(P.modules.indexOf(m) + 1).padStart(2, '0');

  // dragging modules around
  function dragMod(e, m, el) {
    if (e.button !== 0) return; e.preventDefault();
    const h = el.querySelector('.mh'); h.setPointerCapture(e.pointerId); el.classList.add('drag');
    const sx = e.clientX, sy = e.clientY, x0 = m.x, y0 = m.y; let moved = false;
    const mv = ev => {
      const nx = Math.max(0, Math.round(x0 + (ev.clientX - sx) / U)), ny = Math.max(0, Math.round(y0 + (ev.clientY - sy) / U));
      if (nx === m.x && ny === m.y) return; m.x = nx; m.y = ny; moved = true;
      el.style.left = nx * U + 'px'; el.style.top = ny * U + 'px'; sizeSheet(); drawCables();
    };
    const up = () => { el.classList.remove('drag'); h.removeEventListener('pointermove', mv); h.removeEventListener('pointerup', up); h.removeEventListener('pointercancel', up); if (moved) commit(); };
    h.addEventListener('pointermove', mv); h.addEventListener('pointerup', up); h.addEventListener('pointercancel', up);
  }
  function removeMod(id) {
    const m = P.modules.find(x => x.id === id); if (!m) return;
    P.modules = P.modules.filter(x => x.id !== id); P.cables = P.cables.filter(c => c.from[0] !== id && c.to[0] !== id); P.rev++;
    renderAll(); commit(); toast(`Removed ${esc(D[m.type].name)} · <b>undo</b> with Ctrl+Z`);
  }
  function overlaps(x, y, w) { return P.modules.some(m => x < m.x + D[m.type].w + 1 && m.x < x + w + 1 && y < m.y + ROWS && m.y < y + ROWS); }
  function addMod(type) {
    const d = D[type];
    if (SY.ONE[type]) { const ex = P.modules.find(m => m.type === type); if (ex) { toast(`A patch has one ${d.name} module. It is already on the rack.`); flash(ex.id); return; } }
    const visCols = Math.max(d.w + 2, Math.floor(rack.clientWidth / U) - 1);
    const startRow = Math.max(0, Math.floor(rack.scrollTop / U / (ROWS + 1)));
    let spot = null;
    for (let r = startRow; r < startRow + 40 && !spot; r++) { const y = 1 + r * (ROWS + 1); for (let x = 1; x + d.w <= visCols && !spot; x++) if (!overlaps(x, y, d.w)) spot = [x, y]; }
    if (!spot) { let maxY = 0; for (const m of P.modules) maxY = Math.max(maxY, m.y + ROWS + 1); spot = [1, maxY]; }
    let n = 1; while (P.modules.some(m => m.id === type + n)) n++;
    const m = { id: type + n, type, x: spot[0], y: spot[1], k: {} }; P.modules.push(m); SY.norm(P); P.rev++;
    renderAll(); commit(); flash(m.id);
  }
  function flash(id) {
    const el = modEl.get(id); if (!el) return;
    const r = rack.getBoundingClientRect(), b = el.getBoundingClientRect();
    if (b.top < r.top || b.bottom > r.bottom || b.left < r.left || b.right > r.right) rack.scrollTo({ left: rack.scrollLeft + b.left - r.left - 24, top: rack.scrollTop + b.top - r.top - 24, behavior: 'smooth' });
    el.classList.add('drag'); setTimeout(() => el.classList.remove('drag'), 500);
  }

  // ---------------------------------------------------------------- cables
  function jackEl(mid, j, dir) { return sheet.querySelector(`.jk[data-m="${CSS.escape(mid)}"][data-j="${CSS.escape(j)}"][data-d="${dir}"]`); }
  function center(el) { const s = sheet.getBoundingClientRect(), h = el.querySelector('.hole').getBoundingClientRect(); return { x: h.left - s.left + h.width / 2, y: h.top - s.top + h.height / 2 }; }
  function ctrl(a, b) { const dx = b.x - a.x, dy = b.y - a.y, sag = Math.min(150, 18 + Math.hypot(dx, dy) * 0.32); return [a, { x: a.x + dx * 0.2, y: a.y + sag + dy * 0.15 }, { x: b.x - dx * 0.2, y: b.y + sag - dy * 0.15 }, b]; }
  function cpath(a, b) { const [, c1, c2] = ctrl(a, b); return `M${a.x.toFixed(1)},${a.y.toFixed(1)} C${c1.x.toFixed(1)},${c1.y.toFixed(1)} ${c2.x.toFixed(1)},${c2.y.toFixed(1)} ${b.x.toFixed(1)},${b.y.toFixed(1)}`; }
  function hitPath(a, b) { // the clickable part of a cable stops short of its plugs, so the jacks stay easy to grab
    const [p0, p1, p2, p3] = ctrl(a, b), len = Math.hypot(b.x - a.x, b.y - a.y) + 40, t0 = Math.min(0.3, 16 / len), pts = [];
    for (let i = 0; i <= 24; i++) { const t = t0 + (1 - 2 * t0) * i / 24, u = 1 - t; pts.push(`${(u * u * u * p0.x + 3 * u * u * t * p1.x + 3 * u * t * t * p2.x + t * t * t * p3.x).toFixed(1)},${(u * u * u * p0.y + 3 * u * u * t * p1.y + 3 * u * t * t * p2.y + t * t * t * p3.y).toFixed(1)}`); }
    return 'M' + pts.join(' L');
  }
  const NS = 'http://www.w3.org/2000/svg';
  function cableG(a, b, col) {
    const g = document.createElementNS(NS, 'g'); g.setAttribute('class', 'cb c-' + col); const d = cpath(a, b);
    g.innerHTML = `<path class="ol" d="${d}"/><path class="cr" d="${d}"/><circle class="plug" cx="${a.x}" cy="${a.y}" r="5.5"/><circle class="plug" cx="${b.x}" cy="${b.y}" r="5.5"/><path class="hit" d="${hitPath(a, b)}"/>`;
    return g;
  }
  function drawCables() {
    svg.innerHTML = '';
    for (const c of P.cables) {
      const a = jackEl(c.from[0], c.from[1], 'o'), b = jackEl(c.to[0], c.to[1], 'i'); if (!a || !b) continue;
      const g = cableG(center(a), center(b), c.col || 'or'); g._c = c; svg.appendChild(g);
      const hit = g.querySelector('.hit');
      hit.addEventListener('dblclick', () => unplug(c));
      hit.addEventListener('click', e => { if (e.detail > 1) return; cableMenu(e, c); });
      hit.addEventListener('contextmenu', e => { e.preventDefault(); cableMenu(e, c); });
    }
    stat();
  }
  function cableMenu(e, c) {
    const a = P.modules.find(m => m.id === c.from[0]), b = P.modules.find(m => m.id === c.to[0]);
    menu(e.clientX + 4, e.clientY + 4, [{ title: `${D[a.type].name} ${c.from[1]} → ${D[b.type].name} ${c.to[1]}` },
      ...COLS.map(col => ({ label: COLNAME[col], col, fn: () => { c.col = col; drawCables(); commit(); } })),
      { label: 'Remove cable', fn: () => unplug(c) }]);
  }
  function unplug(c) { P.cables = P.cables.filter(x => x !== c); P.rev++; drawCables(); commit(); }
  function canLink(outM, inM) { return !(SY.isFx(outM.type) && !SY.isFx(inM.type)); }
  function startPatch(e, el) {
    if (e.button !== 0) return; e.preventDefault(); e.stopPropagation(); closeMenu();
    const mid = el.dataset.m, j = el.dataset.j, dir = el.dataset.d;
    let fixed = { mid, j, dir }, picked = null;
    if (dir === 'i' && !e.altKey) { // grab the newest cable on this input and carry its other end
      const list = P.cables.filter(c => c.to[0] === mid && c.to[1] === j);
      if (list.length) { picked = list[list.length - 1]; P.cables = P.cables.filter(c => c !== picked); fixed = { mid: picked.from[0], j: picked.from[1], dir: 'o' }; drawCables(); }
    }
    const fixedEl = jackEl(fixed.mid, fixed.j, fixed.dir), fixedM = P.modules.find(m => m.id === fixed.mid);
    const col = picked ? picked.col : COLS[P.cables.length % 4];
    document.body.classList.add('patching');
    // grey out jacks that can't take this cable
    sheet.querySelectorAll('.jk').forEach(x => { const om = P.modules.find(m => m.id === x.dataset.m); const ok = x.dataset.d !== fixed.dir && (fixed.dir === 'o' ? canLink(fixedM, om) : canLink(om, fixedM)); x.classList.toggle('bad', !ok); });
    const a = center(fixedEl); let ghost = null, hot = null;
    const pt = ev => { const s = sheet.getBoundingClientRect(); return { x: ev.clientX - s.left, y: ev.clientY - s.top }; };
    const mv = ev => {
      const t = document.elementFromPoint(ev.clientX, ev.clientY); const tj = t && t.closest('.jk:not(.bad)');
      if (hot !== tj) { if (hot) hot.classList.remove('hot'); hot = tj; if (hot) hot.classList.add('hot'); }
      const b = hot ? center(hot) : pt(ev);
      if (ghost) ghost.remove(); ghost = fixed.dir === 'o' ? cableG(a, b, col) : cableG(b, a, col); ghost.classList.add('ghost'); svg.appendChild(ghost);
      autoScroll(ev);
    };
    const up = ev => {
      removeEventListener('pointermove', mv); removeEventListener('pointerup', up); removeEventListener('pointercancel', up);
      document.body.classList.remove('patching'); if (ghost) ghost.remove(); if (hot) hot.classList.remove('hot');
      sheet.querySelectorAll('.jk.bad').forEach(x => x.classList.remove('bad'));
      const t = ev.type === 'pointerup' && document.elementFromPoint(ev.clientX, ev.clientY), tj = t && t.closest('.jk');
      if (tj && tj.dataset.d !== fixed.dir) {
        const o = fixed.dir === 'o' ? fixed : { mid: tj.dataset.m, j: tj.dataset.j }, i = fixed.dir === 'o' ? { mid: tj.dataset.m, j: tj.dataset.j } : fixed;
        const om = P.modules.find(m => m.id === o.mid), im = P.modules.find(m => m.id === i.mid);
        if (!canLink(om, im)) { toast(`${D[om.type].name} is shared by all notes, so it can only feed other effects or Out.`, 3600); if (picked) { P.rev++; drawCables(); commit(); } return; }
        if (!P.cables.some(c => c.from[0] === o.mid && c.from[1] === o.j && c.to[0] === i.mid && c.to[1] === i.j)) P.cables.push({ from: [o.mid, o.j], to: [i.mid, i.j], col });
        P.rev++; drawCables(); commit();
        readout(`${esc(D[om.type].name)} ${esc(o.j)} → ${esc(D[im.type].name)} ${esc(i.j)}`);
      } else if (picked) { P.rev++; drawCables(); commit(); readout('cable unplugged'); }
      else if (tj === el) { /* a click on a jack */ }
    };
    addEventListener('pointermove', mv); addEventListener('pointerup', up); addEventListener('pointercancel', up);
    mv(e);
  }
  function autoScroll(ev) {
    const r = rack.getBoundingClientRect(), m = 30;
    if (ev.clientX > r.right - m) rack.scrollLeft += 12; else if (ev.clientX < r.left + m) rack.scrollLeft -= 12;
    if (ev.clientY > r.bottom - m) rack.scrollTop += 12; else if (ev.clientY < r.top + m) rack.scrollTop -= 12;
  }

  // ---------------------------------------------------------------- palette + patch list
  function buildPalette() {
    const box = $('palette');
    for (const t of SY.ORDER) {
      const d = D[t], b = document.createElement('button'); b.className = 'k ' + (d.fx ? 'black' : 'grey'); b.title = d.name + ': ' + d.about;
      b.innerHTML = `${esc(d.name)}<small>${esc(d.about.split(' · ')[0])}</small>`;
      b.addEventListener('click', () => addMod(t)); box.appendChild(b);
    }
  }
  function renderList() {
    const ul = $('plist'), lib = SY.lib(), mine = Object.values(lib).sort((a, b) => (b.upd || 0) - (a.upd || 0));
    ul.innerHTML = '';
    const row = (p, tag) => {
      const li = document.createElement('li'), b = document.createElement('button'); b.className = p.id === P.id ? 'on' : '';
      b.innerHTML = `<span class="led${p.id === P.id ? ' on' : ''}"></span><span>${esc(p.name)}</span><small>${esc(tag)}</small>`;
      b.title = p.about || ''; b.addEventListener('click', () => { if (p.id !== P.id) loadPatch(p.factory ? clone(p) : SY.norm(clone(lib[p.id] || p))); });
      li.appendChild(b); ul.appendChild(li);
    };
    const sep = t => { const li = document.createElement('li'); li.className = 'sep'; li.textContent = t; ul.appendChild(li); };
    if (mine.length) { sep('your patches'); mine.forEach(p => row(p, new Date(p.upd || Date.now()).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }))); }
    sep('factory'); SY.FACTORY.forEach((p, i) => row(p, String(i + 1).padStart(2, '0')));
    $('pcount').textContent = mine.length + SY.FACTORY.length;
    $('p-del').disabled = !!P.factory;
  }
  $('pname').addEventListener('input', () => { P.name = $('pname').value.trim() || 'Untitled patch'; $('scr-name').textContent = P.name; });
  $('pname').addEventListener('change', () => { P.name = $('pname').value.trim() || 'Untitled patch'; $('pname').value = P.name; commit(); });
  $('pname').addEventListener('keydown', e => { if (e.key === 'Enter') $('pname').blur(); });
  $('p-new').addEventListener('click', () => {
    const p = clone(SY.FACTORY[0]); p.factory = false; p.id = uid(); p.name = uniqueName('New patch'); p.upd = Date.now(); p.about = '';
    loadPatch(p); save(true); toast('New patch. It starts as a plain saw synth, so there is something to hear.');
  });
  $('p-copy').addEventListener('click', () => {
    const p = clone(P); p.factory = false; p.from = P.id; p.id = uid(); p.name = uniqueName(P.name + ' copy'); p.upd = Date.now();
    loadPatch(p); save(true); toast(`Copied as <b>${esc(p.name)}</b>`);
  });
  $('p-del').addEventListener('click', e => {
    if (P.factory) return;
    const r = e.target.getBoundingClientRect();
    menu(r.left, r.bottom + 6, [{ title: `delete “${P.name}”?` }, { label: 'Yes, delete it', fn: () => {
      const lib = SY.lib(); delete lib[P.id]; SY.saveLib(lib); const next = Object.values(lib).sort((a, b) => (b.upd || 0) - (a.upd || 0))[0];
      toast(`Deleted <b>${esc(P.name)}</b>`); loadPatch(next ? SY.norm(next) : clone(SY.FACTORY[0]));
    } }, { label: 'Keep it', fn: () => {} }]);
  });
  $('p-file').addEventListener('click', e => {
    const r = e.target.getBoundingClientRect();
    menu(r.left, r.bottom + 6, [{ label: 'Save patch file (.sy1)', fn: exportPatch }, { label: 'Open patch file…', fn: () => $('p-import').click() }]);
  });
  function exportPatch() {
    const o = clone(P); delete o.factory; o.app = 'SY-1'; const blob = new Blob([JSON.stringify(o, null, 1)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = (P.name.replace(/[^\w\- ]+/g, '').trim() || 'patch') + '.sy1'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }
  $('p-import').addEventListener('change', async () => {
    const f = $('p-import').files[0]; $('p-import').value = ''; if (!f) return;
    try {
      const o = JSON.parse(await f.text()); if (!o || !Array.isArray(o.modules)) throw new Error('not a patch');
      o.id = uid(); o.factory = false; o.name = uniqueName(String(o.name || f.name.replace(/\.\w+$/, '')).slice(0, 40)); o.upd = Date.now();
      loadPatch(o); save(true); toast(`Opened <b>${esc(o.name)}</b>`);
    } catch (e) { toast('That file is not an SY-1 patch'); }
  });
  $('p-send').addEventListener('click', () => {
    if (!P.factory) save(true);
    const w = window.open('/studio/?sy=' + encodeURIComponent(P.id), '_blank');
    if (!w) location.href = '/studio/?sy=' + encodeURIComponent(P.id);
    else toast(`Opening ST-1 Studio with <b>${esc(P.name)}</b> on a new track`);
  });

  // ---------------------------------------------------------------- sequencer
  const SQ = { on: false, step: 0, next: 0, timer: 0 };
  const stepEls = [];
  function renderSeq() {
    const box = $('steps'), s = P.seq;
    if (!stepEls.length) for (let i = 0; i < 16; i++) {
      const el = document.createElement('div'); el.className = 'stp';
      el.innerHTML = `<button class="sl" aria-label="Step ${i + 1} on/off"><span class="led"></span></button><div class="sn" title="Drag or scroll to change the note"><span class="nt"></span></div><span class="no">${String(i + 1).padStart(2, '0')}</span>`;
      const sl = el.querySelector('.sl'), sn = el.querySelector('.sn');
      sl.addEventListener('click', e => { const st = P.seq.steps[i]; if (e.shiftKey) { st.acc = !st.acc; if (st.acc) st.on = true; } else st.on = !st.on; UI.cur = i; renderSeq(); commit(); if (st.on && !SQ.on) play(st.p, st.acc ? 1 : 0.7, undefined, 0.18); });
      sn.addEventListener('pointerdown', e => {
        e.preventDefault(); sn.setPointerCapture(e.pointerId); UI.cur = i; renderSeq();
        const st = P.seq.steps[i], y0 = e.clientY, p0 = st.p; let last = p0;
        const mv = ev => { const p = Math.min(96, Math.max(24, p0 + Math.round((y0 - ev.clientY) / 7))); if (p !== last) { last = p; st.p = p; st.on = true; renderSeq(); if (!SQ.on) play(p, 0.7, undefined, 0.12); } };
        const up = () => { sn.removeEventListener('pointermove', mv); sn.removeEventListener('pointerup', up); sn.removeEventListener('pointercancel', up); commit(); };
        sn.addEventListener('pointermove', mv); sn.addEventListener('pointerup', up); sn.addEventListener('pointercancel', up);
      });
      let wT = 0;
      sn.addEventListener('wheel', e => { e.preventDefault(); const st = P.seq.steps[i]; st.p = Math.min(96, Math.max(24, st.p + (e.deltaY < 0 ? 1 : -1))); st.on = true; renderSeq(); if (!SQ.on) play(st.p, 0.7, undefined, 0.12); clearTimeout(wT); wT = setTimeout(commit, 400); }, { passive: false });
      box.appendChild(el); stepEls.push(el);
    }
    stepEls.forEach((el, i) => {
      const st = s.steps[i]; el.classList.toggle('on', st.on); el.classList.toggle('acc', st.acc && st.on); el.classList.toggle('off', i >= s.len); el.classList.toggle('cur', i === UI.cur && UI.rec);
      el.querySelector('.led').classList.toggle('on', st.on); el.querySelector('.nt').textContent = st.on ? nname(st.p) : '·';
    });
    $('s-bpm').textContent = s.bpm; $('s-len').textContent = s.len; $('s-gate').textContent = Math.round(s.gate * 100) + '%'; $('s-rate').textContent = RATE_NAME[s.rate];
    $('seqstat').textContent = `${s.steps.slice(0, s.len).filter(x => x.on).length} of ${s.len} steps · ${s.bpm} bpm`;
  }
  function seqTick() {
    const s = P.seq, dur = 60 / s.bpm / s.rate;
    while (SQ.next < ctx.currentTime + 0.12) {
      const i = SQ.step % s.len, st = s.steps[i], t = Math.max(SQ.next, ctx.currentTime);
      if (st.on) play(st.p, st.acc ? 1 : 0.72, t, Math.max(0.02, dur * s.gate));
      const ms = Math.max(0, (t - ctx.currentTime) * 1000);
      setTimeout(() => { if (!SQ.on) return; stepEls.forEach((el, k) => el.classList.toggle('now', k === i)); }, ms);
      SQ.step = (SQ.step + 1) % s.len; SQ.next += dur;
    }
  }
  function seqPlay(on) {
    on = on ?? !SQ.on;
    if (on) { ensureCtx(); SQ.on = true; SQ.step = 0; SQ.next = ctx.currentTime + 0.05; seqTick(); SQ.timer = setInterval(seqTick, 25); }
    else { SQ.on = false; clearInterval(SQ.timer); stepEls.forEach(el => el.classList.remove('now')); if (ctx) for (const v of voices) if (v.endAt === Infinity || v.endAt > ctx.currentTime) { if (![...held.values()].includes(v)) v.stop(ctx.currentTime); } }
    $('play-led').classList.toggle('on', SQ.on); $('s-play').textContent = SQ.on ? 'stop' : 'play';
  }
  function recNote(p) { const s = P.seq, st = s.steps[UI.cur % s.len]; st.p = p; st.on = true; UI.cur = (UI.cur + 1) % s.len; renderSeq(); commit(); }
  $('s-play').addEventListener('click', () => seqPlay());
  $('s-rec').addEventListener('click', () => { UI.rec = !UI.rec; $('rec-led').classList.toggle('on', UI.rec); $('rec-led').classList.toggle('blink', UI.rec); renderSeq(); if (UI.rec) toast(`Rec: play keys to fill steps from step ${UI.cur + 1}. Click a step to start somewhere else.`); });
  $('s-dice').addEventListener('click', () => {
    const s = P.seq, base = s.steps.find(x => x.on)?.p ?? 48, sc = [0, 3, 5, 7, 10, 12, 15]; // minor pentatonic from the first note
    for (let i = 0; i < 16; i++) { const st = s.steps[i]; st.on = i === 0 || Math.random() < 0.62; st.p = base + sc[Math.floor(Math.random() * (Math.random() < 0.7 ? 5 : sc.length))] - (Math.random() < 0.18 ? 12 : 0); st.acc = Math.random() < 0.22; }
    renderSeq(); commit(); readout('new pattern · <b>dice</b>');
  });
  function numBox(id, get, setv) {
    const b = $(id);
    b.addEventListener('pointerdown', e => {
      e.preventDefault(); b.setPointerCapture(e.pointerId); const y0 = e.clientY, v0 = get();
      const mv = ev => { setv(v0 + Math.round((y0 - ev.clientY) / 6)); renderSeq(); };
      const up = () => { b.removeEventListener('pointermove', mv); b.removeEventListener('pointerup', up); commit(); };
      b.addEventListener('pointermove', mv); b.addEventListener('pointerup', up);
    });
    let wT = 0;
    b.addEventListener('wheel', e => { e.preventDefault(); setv(get() + (e.deltaY < 0 ? 1 : -1)); renderSeq(); clearTimeout(wT); wT = setTimeout(commit, 400); }, { passive: false });
  }
  numBox('s-bpm', () => P.seq.bpm, v => { P.seq.bpm = Math.min(240, Math.max(40, v)); });
  numBox('s-len', () => P.seq.len, v => { P.seq.len = Math.min(16, Math.max(1, v)); });
  numBox('s-gate', () => Math.round(P.seq.gate * 20), v => { P.seq.gate = Math.min(20, Math.max(1, v)) / 20; });
  numBox('s-rate', () => -RATES.indexOf(P.seq.rate), v => { P.seq.rate = RATES[Math.min(RATES.length - 1, Math.max(0, -v))]; });

  // ---------------------------------------------------------------- keyboard
  const KEYMAP = { a: 0, w: 1, s: 2, e: 3, d: 4, f: 5, t: 6, g: 7, y: 8, h: 9, u: 10, j: 11, k: 12, o: 13, l: 14, p: 15, ';': 16 };
  function buildKb() {
    const kb = $('kb'); kb.innerHTML = ''; const base = UI.oct * 12 + 12, whites = [];
    for (let i = 0; i <= 24; i++) { const p = base + i, black = [1, 3, 6, 8, 10].includes(i % 12); if (!black) whites.push(p); }
    whites.forEach(p => { const k = document.createElement('div'); k.className = 'w'; k.dataset.p = p; k.textContent = p % 12 === 0 ? nname(p) : ''; kb.appendChild(k); });
    const ww = 100 / whites.length;
    for (let i = 0; i <= 24; i++) { const p = base + i; if (![1, 3, 6, 8, 10].includes(i % 12)) continue; const wi = whites.indexOf(p - 1); const k = document.createElement('div'); k.className = 'b'; k.dataset.p = p; k.style.left = `calc(${(wi + 1) * ww}% - ${ww * 0.32}%)`; k.style.width = ww * 0.62 + '%'; kb.appendChild(k); }
    $('oct-v').textContent = nname(base);
    for (const v of held.values()) kbLight(v.p, true);
  }
  function kbLight(p, on) { const k = $('kb').querySelector(`[data-p="${p}"]`); if (k) k.classList.toggle('on', on); }
  (function bindKb() {
    const kb = $('kb'); const ptr = new Map();
    const at = (x, y) => { const el = document.elementFromPoint(x, y); return el && el.closest('#kb [data-p]'); };
    kb.addEventListener('pointerdown', e => {
      e.preventDefault(); kb.setPointerCapture(e.pointerId); const k = at(e.clientX, e.clientY); if (!k) return;
      const r = k.getBoundingClientRect(), vel = Math.min(1, 0.45 + 0.6 * (e.clientY - r.top) / r.height);
      ptr.set(e.pointerId, k.dataset.p); noteOn('m' + e.pointerId, +k.dataset.p, vel);
    });
    kb.addEventListener('pointermove', e => { if (!ptr.has(e.pointerId)) return; const k = at(e.clientX, e.clientY); if (k && k.dataset.p !== ptr.get(e.pointerId)) { ptr.set(e.pointerId, k.dataset.p); noteOn('m' + e.pointerId, +k.dataset.p, 0.75); } });
    const up = e => { if (!ptr.has(e.pointerId)) return; ptr.delete(e.pointerId); noteOff('m' + e.pointerId); };
    kb.addEventListener('pointerup', up); kb.addEventListener('pointercancel', up);
  })();
  $('oct-d').addEventListener('click', () => { UI.oct = Math.max(0, UI.oct - 1); buildKb(); });
  $('oct-u').addEventListener('click', () => { UI.oct = Math.min(6, UI.oct + 1); buildKb(); });
  addEventListener('keydown', e => {
    if (e.target.closest('input, textarea, select')) return;
    const k = e.key.toLowerCase();
    if ((e.ctrlKey || e.metaKey) && k === 'z') { e.preventDefault(); e.shiftKey ? redo() : undo(); return; }
    if ((e.ctrlKey || e.metaKey) && k === 'y') { e.preventDefault(); redo(); return; }
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (k === 'escape') { closeMenu(); toggleHelp(false); return; }
    if (k === ' ') { if (e.target.closest('button') && !e.target.closest('.dial')) return; e.preventDefault(); seqPlay(); return; }
    if (e.repeat) return;
    if (k in KEYMAP) { noteOn('q' + k, UI.oct * 12 + 12 + KEYMAP[k], 0.8); return; }
    if (k === 'z') { UI.oct = Math.max(0, UI.oct - 1); buildKb(); } else if (k === 'x') { UI.oct = Math.min(6, UI.oct + 1); buildKb(); }
  });
  addEventListener('keyup', e => { const k = e.key.toLowerCase(); if (k in KEYMAP) noteOff('q' + k); });
  addEventListener('blur', allOff);

  // MIDI
  let midiOn = false;
  $('midi-key').addEventListener('click', async () => {
    if (midiOn) return toast('MIDI is on. Plug in a keyboard and play.');
    if (!navigator.requestMIDIAccess) return toast('This browser has no MIDI. Chrome and Edge do.');
    try {
      const acc = await navigator.requestMIDIAccess(); midiOn = true; $('midi-led').classList.add('on');
      const hook = () => { let n = 0; acc.inputs.forEach(inp => { n++; inp.onmidimessage = onMidi; }); return n; };
      const n = hook(); acc.onstatechange = hook; toast(n ? `MIDI on · ${n} input${n > 1 ? 's' : ''}` : 'MIDI on. No keyboard found yet, plug one in.');
    } catch (e) { toast('MIDI was not allowed'); }
  });
  function onMidi(ev) {
    const [st, a, b] = ev.data, cmd = st & 0xf0;
    if (cmd === 0x90 && b > 0) noteOn('x' + a, a, b / 127); else if (cmd === 0x80 || (cmd === 0x90 && b === 0)) noteOff('x' + a);
  }

  // ---------------------------------------------------------------- theme, help, keys that press
  let theme = 'auto';
  try { const t = localStorage.getItem('hammi-theme'); if (t === 'light' || t === 'dark') theme = t; } catch (e) {}
  function applyTheme() {
    if (theme === 'auto') delete document.documentElement.dataset.theme; else document.documentElement.dataset.theme = theme;
    $('theme-val').textContent = theme; $('theme-led').classList.toggle('on', theme !== 'auto');
    try { if (theme === 'auto') localStorage.removeItem('hammi-theme'); else localStorage.setItem('hammi-theme', theme); } catch (e) {}
  }
  $('theme-key').addEventListener('click', () => { const l = ['auto', 'light', 'dark']; theme = l[(l.indexOf(theme) + 1) % 3]; applyTheme(); });
  function toggleHelp(on) { const h = $('help'); on = on === undefined ? h.hidden : on; h.hidden = !on; $('help-led').classList.toggle('on', on); $('help-key').setAttribute('aria-expanded', on); requestAnimationFrame(() => { sizeSheet(); drawCables(); }); }
  $('help-key').addEventListener('click', () => toggleHelp());
  $('help-close').addEventListener('click', () => toggleHelp(false));
  $('undo-key').addEventListener('click', undo);
  document.addEventListener('pointerdown', e => { const k = e.target.closest('.k'); if (k) { k.classList.add('press'); const up = () => { k.classList.remove('press'); removeEventListener('pointerup', up); }; addEventListener('pointerup', up); } });
  let rzT = 0;
  addEventListener('resize', () => { clearTimeout(rzT); rzT = setTimeout(() => { sizeSheet(); drawCables(); }, 60); });
  // another tab (or ST-1) changed the library
  addEventListener('storage', e => { if (e.key === SY.LIB) renderList(); });

  // ---------------------------------------------------------------- start
  function start() {
    applyTheme(); buildPalette(); buildKb();
    let first = null;
    try {
      const q = new URLSearchParams(location.search).get('p'); if (q) first = SY.find(q);
      if (!first) { const cur = localStorage.getItem('sy1-cur'); if (cur) first = SY.find(cur); }
    } catch (e) {}
    loadPatch(first ? (first.factory ? clone(first) : first) : clone(SY.FACTORY[0]));
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { sizeSheet(); drawCables(); });
    window.__sy1 = { get P() { return P; }, play, noteOn, noteOff, seqPlay, addMod, loadPatch, voices, get ctx() { return ctx; }, commit, undo, drawCables, SQ };
  }
  start();
})();
