/* PL-1 plotter: the page. Knobs, keys, the bed, the plotting run,
   the tape of recent drawings, variations and exports. */
(function () {
  'use strict';
  const PL = window.PL, SND = window.PLSound;
  const $ = id => document.getElementById(id);
  const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
  const DPR = () => Math.min(window.devicePixelRatio || 1, 2.5);

  /* ---------------- tables ---------------- */
  const INKS = [
    { id: 'black', name: 'black', hex: '#1d1d1f' },
    { id: 'graphite', name: 'graphite', hex: '#717176' },
    { id: 'orange', name: 'orange', hex: '#ff5a1f' },
    { id: 'blue', name: 'blue', hex: '#2552c4' },
    { id: 'red', name: 'red', hex: '#cc2f2b' },
    { id: 'green', name: 'green', hex: '#1f7048' },
    { id: 'white', name: 'white gel', hex: '#f3f2ec' },
    { id: 'gold', name: 'gold gel', hex: '#caa452' }
  ];
  const WIDTHS = [0.2, 0.35, 0.5, 0.8, 1.2];
  const SIZES = { a5: [148, 210], a4: [210, 297], a3: [297, 420], sq: [200, 200], ltr: [216, 279] };
  const SIZE_ORDER = ['a5', 'a4', 'a3', 'sq', 'ltr'];
  const PAPERS = [
    { id: 'white', hex: '#f8f7f3' }, { id: 'cream', hex: '#f1e9d5' }, { id: 'kraft', hex: '#c7a980' }, { id: 'black', hex: '#1b1b1c', dark: true }
  ];
  const MARGINS = [5, 10, 15, 20, 30];
  const SPEEDS = [1, 10, 50, 250, 0];
  const KNOB_COLOURS = ['grey', 'grey', 'black', 'orange'];
  const progs = PL.programs;
  const ink = id => INKS.find(i => i.id === id) || INKS[0];
  const paperOf = id => PAPERS.find(p => p.id === id) || PAPERS[0];

  /* ---------------- state ---------------- */
  const newSeed = () => (Math.random() * 4294967296) >>> 0;
  function defaults() {
    const params = {};
    progs.forEach(p => { params[p.id] = {}; p.params.forEach(d => params[p.id][d.id] = d.def); });
    return {
      prog: 'topo', seed: 2718, params, size: 'a4', land: false, paper: 'white', margin: 15,
      pens: [{ ink: 'black', w: 0.35 }, { ink: 'orange', w: 0.5 }, { ink: 'blue', w: 0.35 }],
      speed: 50, sound: true, loupe: false, sign: true
    };
  }
  const S = defaults();
  function sane() {
    if (!progs.some(p => p.id === S.prog)) S.prog = 'topo';
    S.seed = (S.seed >>> 0) || 1;
    progs.forEach(p => {
      const o = S.params[p.id] = Object.assign({}, S.params[p.id] || {});
      p.params.forEach(d => { const v = +o[d.id]; o[d.id] = isFinite(v) ? clamp(v, d.min, d.max) : d.def; });
    });
    if (!SIZES[S.size]) S.size = 'a4';
    if (!PAPERS.some(p => p.id === S.paper)) S.paper = 'white';
    if (!MARGINS.includes(+S.margin)) S.margin = 15;
    S.margin = +S.margin;
    if (!Array.isArray(S.pens) || S.pens.length !== 3) S.pens = defaults().pens;
    S.pens = S.pens.map((p, i) => ({ ink: INKS.some(k => k.id === (p && p.ink)) ? p.ink : defaults().pens[i].ink, w: WIDTHS.includes(+(p && p.w)) ? +p.w : 0.35 }));
    if (!SPEEDS.includes(S.speed)) S.speed = 50;
    S.land = !!S.land; S.sound = S.sound !== false; S.sign = S.sign !== false; S.loupe = !!S.loupe;
  }
  function load() {
    try { const j = JSON.parse(localStorage.getItem('hammi-plotter') || 'null'); if (j) Object.assign(S, j); } catch (e) {}
    readHash();
    sane();
  }
  function save() {
    try { const o = Object.assign({}, S); localStorage.setItem('hammi-plotter', JSON.stringify(o)); } catch (e) {}
    clearTimeout(save.t); save.t = setTimeout(writeHash, 250);
  }
  function hashOf(s) {
    const pr = progs.find(p => p.id === s.prog);
    const k = pr.params.map(d => +(+s.params[s.prog][d.id]).toFixed(4)).join(',');
    const pen = s.pens.map(p => p.ink + ':' + p.w).join(',');
    return `#p=${s.prog}&s=${s.seed}&k=${k}&sz=${s.size}&o=${s.land ? 'w' : 't'}&pa=${s.paper}&m=${s.margin}&pen=${pen}${s.sign ? '' : '&sign=0'}`;
  }
  function writeHash() { try { history.replaceState(null, '', location.pathname + location.search + hashOf(S)); } catch (e) {} }
  function readHash() {
    if (!location.hash || location.hash.length < 4) return;
    const q = new URLSearchParams(location.hash.slice(1));
    const pid = q.get('p'); const pr = progs.find(p => p.id === pid);
    if (!pr) return;
    S.prog = pid;
    if (q.get('s')) S.seed = (+q.get('s')) >>> 0;
    const k = (q.get('k') || '').split(',').map(Number);
    S.params = S.params || {};
    S.params[pid] = Object.assign({}, S.params[pid]);
    pr.params.forEach((d, i) => { if (isFinite(k[i]) && k[i] !== null && q.get('k')) S.params[pid][d.id] = k[i]; });
    if (q.get('sz')) S.size = q.get('sz');
    if (q.get('o')) S.land = q.get('o') === 'w';
    if (q.get('pa')) S.paper = q.get('pa');
    if (q.get('m')) S.margin = +q.get('m');
    S.sign = q.get('sign') !== '0';
    if (q.get('pen')) S.pens = q.get('pen').split(',').map(t => { const [a, b] = t.split(':'); return { ink: a, w: +b }; });
  }
  const dims = (s = S) => { const [w, h] = SIZES[s.size]; return s.land ? [h, w] : [w, h]; };
  const prog = () => progs.find(p => p.id === S.prog);

  /* ---------------- worker ---------------- */
  let worker = null, jobN = 0;
  const waiting = new Map();
  try {
    worker = new Worker('js/worker.js?v=1');
    worker.onmessage = e => { const w = waiting.get(e.data.id); if (!w) return; waiting.delete(e.data.id); e.data.error ? w.rej(new Error(e.data.error)) : w.res(e.data); };
    worker.onerror = () => { worker = null; for (const [, w] of waiting) w.retry(); waiting.clear(); };
  } catch (e) { worker = null; }
  function run(job) {
    return new Promise((res, rej) => {
      job.id = ++jobN;
      const local = () => setTimeout(() => { try { res(PL.generate(job)); } catch (err) { rej(err); } }, 0);
      if (!worker) return local();
      waiting.set(job.id, { res, rej, retry: local });
      worker.postMessage(job);
    });
  }
  function jobOf(s) {
    const [W, H] = dims(s);
    const label = s.sign ? `PL-1 · ${s.prog} · ${seedTxt(s.seed)}` : '';
    return { prog: s.prog, seed: s.seed, params: s.params[s.prog], W, H, margin: s.margin, img: s.prog === 'photo' ? photo : null, label };
  }

  /* ---------------- photo source ---------------- */
  let photo = null, photoIsDefault = true;
  function toDarkness(src, sw, sh) {
    const max = 360, sc = Math.min(1, max / Math.max(sw, sh));
    const w = Math.max(8, Math.round(sw * sc)), h = Math.max(8, Math.round(sh * sc));
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const x = c.getContext('2d', { willReadFrequently: true });
    x.drawImage(src, 0, 0, w, h);
    const d = x.getImageData(0, 0, w, h).data, out = new Float32Array(w * h);
    for (let i = 0; i < w * h; i++) {
      const lin = v => { v /= 255; return v <= 0.04 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
      const L = 0.2126 * lin(d[i * 4]) + 0.7152 * lin(d[i * 4 + 1]) + 0.0722 * lin(d[i * 4 + 2]);
      out[i] = 1 - Math.pow(L, 1 / 2.2) * (d[i * 4 + 3] / 255) - (1 - d[i * 4 + 3] / 255) * 0;
    }
    // stretch levels, 1% to 99%
    const sorted = Float32Array.from(out).sort();
    const lo = sorted[Math.floor(sorted.length * 0.01)], hi = sorted[Math.floor(sorted.length * 0.99)];
    const r = Math.max(0.05, hi - lo);
    for (let i = 0; i < out.length; i++) out[i] = clamp((out[i] - lo) / r, 0, 1);
    return { w, h, data: out };
  }
  function defaultPhoto() {
    // a lit sphere and a ring on a floor, drawn here so there is always something to trace
    const w = 300, h = 400, c = document.createElement('canvas'); c.width = w; c.height = h;
    const x = c.getContext('2d');
    const bg = x.createLinearGradient(0, 0, 0, h); bg.addColorStop(0, '#f4f4f2'); bg.addColorStop(0.62, '#c9c9c6'); bg.addColorStop(0.621, '#9a9a97'); bg.addColorStop(1, '#e6e6e3');
    x.fillStyle = bg; x.fillRect(0, 0, w, h);
    const sh = x.createRadialGradient(170, 300, 4, 170, 300, 110); sh.addColorStop(0, 'rgba(0,0,0,.75)'); sh.addColorStop(1, 'rgba(0,0,0,0)');
    x.save(); x.translate(170, 300); x.scale(1, 0.28); x.translate(-170, -300); x.fillStyle = sh; x.beginPath(); x.arc(170, 300, 110, 0, Math.PI * 2); x.fill(); x.restore();
    const g = x.createRadialGradient(118, 150, 6, 150, 190, 105); g.addColorStop(0, '#ffffff'); g.addColorStop(0.45, '#9d9d9b'); g.addColorStop(0.85, '#262626'); g.addColorStop(1, '#3a3a3a');
    x.fillStyle = g; x.beginPath(); x.arc(150, 190, 100, 0, Math.PI * 2); x.fill();
    x.lineWidth = 16; x.strokeStyle = '#2a2a2a'; x.beginPath(); x.ellipse(150, 190, 132, 30, -0.32, Math.PI * 0.08, Math.PI * 0.92); x.stroke();
    x.lineWidth = 5; x.strokeStyle = '#8a8a88'; x.beginPath(); x.ellipse(150, 190, 132, 30, -0.32, Math.PI * 0.12, Math.PI * 0.88); x.stroke();
    return toDarkness(c, w, h);
  }
  function setPhotoFrom(src, sw, sh, keep) {
    photo = toDarkness(src, sw, sh); photoIsDefault = false;
    if (keep !== false) {
      try {
        const c = document.createElement('canvas'); c.width = photo.w; c.height = photo.h;
        const x = c.getContext('2d'), im = x.createImageData(photo.w, photo.h);
        for (let i = 0; i < photo.data.length; i++) { const v = 255 - Math.round(photo.data[i] * 255); im.data[i * 4] = im.data[i * 4 + 1] = im.data[i * 4 + 2] = v; im.data[i * 4 + 3] = 255; }
        x.putImageData(im, 0, 0);
        localStorage.setItem('hammi-plotter-photo', c.toDataURL('image/jpeg', 0.85));
      } catch (e) {}
    }
    if (S.prog !== 'photo') selectProg('photo'); else regen(true);
  }
  function loadImage(url, keep) {
    return new Promise((res, rej) => { const im = new Image(); im.onload = () => { setPhotoFrom(im, im.naturalWidth, im.naturalHeight, keep); res(); }; im.onerror = rej; im.src = url; });
  }

  /* ---------------- drawing a sheet ---------------- */
  let grain = null;
  function grainPattern(ctx) {
    if (!grain) {
      grain = document.createElement('canvas'); grain.width = grain.height = 160;
      const g = grain.getContext('2d'), im = g.createImageData(160, 160), r = PL.rng(7);
      for (let i = 0; i < 160 * 160; i++) { const v = r() < 0.5 ? 0 : 255; im.data[i * 4] = im.data[i * 4 + 1] = im.data[i * 4 + 2] = v; im.data[i * 4 + 3] = Math.floor(r() * 22); }
      g.putImageData(im, 0, 0);
    }
    return ctx.createPattern(grain, 'repeat');
  }
  // o: { scale (px per mm), ox, oy (px offset), paths, s (state), grain, upto: {i, k, x, y}, view: {x0,y0,x1,y1} in mm }
  function drawSheet(ctx, o) {
    const s = o.s, [W, H] = dims(s), pap = paperOf(s.paper);
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = pap.hex; ctx.fillRect(o.ox, o.oy, W * o.scale, H * o.scale);
    if (o.grain) { ctx.globalAlpha = pap.dark ? 0.5 : 0.8; ctx.fillStyle = grainPattern(ctx); ctx.fillRect(o.ox, o.oy, W * o.scale, H * o.scale); ctx.globalAlpha = 1; }
    ctx.setTransform(o.scale, 0, 0, o.scale, o.ox, o.oy);
    drawPaths(ctx, o.paths, s, o.scale, o.upto, o.view);
    ctx.restore();
  }
  function drawPaths(ctx, paths, s, scale, upto, view) {
    const dark = paperOf(s.paper).dark;
    ctx.globalCompositeOperation = dark ? 'source-over' : 'multiply';
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const n = upto ? Math.min(upto.i + 1, paths.length) : paths.length;
    let layer = -1;
    for (let j = 0; j < n; j++) {
      const p = paths[j];
      if (view && p.bb && (p.bb[2] < view.x0 || p.bb[0] > view.x1 || p.bb[3] < view.y0 || p.bb[1] > view.y1)) continue;
      if (p.layer !== layer) {
        layer = p.layer;
        const pen = s.pens[layer] || s.pens[0];
        ctx.strokeStyle = ink(pen.ink).hex;
        // thinner than a device pixel: keep the width, fade the ink instead
        const px = pen.w * scale;
        ctx.lineWidth = Math.max(pen.w, 0.7 / scale);
        ctx.globalAlpha = px < 0.7 ? Math.max(0.35, px / 0.7) : 1;
      }
      const pts = p.pts;
      let last = pts.length;
      if (upto && j === upto.i) { if (upto.k < 0) continue; last = (upto.k + 1) * 2; }
      ctx.beginPath(); ctx.moveTo(pts[0], pts[1]);
      for (let i = 2; i < last; i += 2) ctx.lineTo(pts[i], pts[i + 1]);
      if (upto && j === upto.i) ctx.lineTo(upto.x, upto.y);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
  }

  /* ---------------- bed layout ---------------- */
  const bed = $('bed'), paperEl = $('paper'), inkC = $('ink'), overC = $('over'), rulC = $('rulers'), loupeC = $('loupe');
  const L = { s: 1, x: 0, y: 0, w: 0, h: 0, bw: 0, bh: 0 };
  function css(name) { return getComputedStyle(document.documentElement).getPropertyValue(name).trim(); }
  function layout() {
    const r = bed.getBoundingClientRect();
    const [W, H] = dims();
    const R = 30, pad = 14;
    L.bw = r.width; L.bh = r.height;
    L.s = Math.max(0.2, Math.min((r.width - R - pad) / W, (r.height - R - pad) / H));
    L.w = W * L.s; L.h = H * L.s;
    L.x = Math.round(R + (r.width - R - pad - L.w) / 2); L.y = Math.round(R + (r.height - R - pad - L.h) / 2);
    Object.assign(paperEl.style, { left: L.x + 'px', top: L.y + 'px', width: L.w + 'px', height: L.h + 'px' });
    const d = DPR();
    inkC.width = Math.round(L.w * d); inkC.height = Math.round(L.h * d);
    for (const c of [overC, rulC]) { c.width = Math.round(L.bw * d); c.height = Math.round(L.bh * d); }
    $('bed-label').textContent = `${S.size === 'sq' ? 'square' : S.size} · ${W} × ${H} mm · ${S.land ? 'wide' : 'tall'} · margin ${S.margin}`;
    drawRulers(); renderInk(); drawOver();
  }
  function drawRulers() {
    const c = rulC.getContext('2d'), d = DPR();
    c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, L.bw, L.bh);
    const [W, H] = dims();
    const col = css('--print-dim'), ink2 = css('--print');
    c.strokeStyle = col; c.fillStyle = col; c.lineWidth = 1; c.font = '400 9px "IBM Plex Mono", monospace';
    const every = L.s >= 2.4 ? 1 : L.s >= 1 ? 2 : 5;
    const labelEvery = L.s * 10 >= 30 ? 10 : L.s * 50 >= 34 ? 50 : 100;
    c.beginPath();
    const ty = L.y - 6, lx = L.x - 6;
    for (let mm = 0; mm <= W; mm += every) {
      const x = Math.round(L.x + mm * L.s) + 0.5, len = mm % 10 === 0 ? 8 : mm % 5 === 0 ? 5 : 3;
      c.moveTo(x, ty); c.lineTo(x, ty - len);
    }
    for (let mm = 0; mm <= H; mm += every) {
      const y = Math.round(L.y + mm * L.s) + 0.5, len = mm % 10 === 0 ? 8 : mm % 5 === 0 ? 5 : 3;
      c.moveTo(lx, y); c.lineTo(lx - len, y);
    }
    c.globalAlpha = 0.7; c.stroke(); c.globalAlpha = 1;
    c.textBaseline = 'alphabetic'; c.textAlign = 'left';
    for (let mm = 0; mm <= W; mm += labelEvery) c.fillText(String(mm), Math.round(L.x + mm * L.s) + 3, ty - 9);
    c.save();
    for (let mm = labelEvery; mm <= H; mm += labelEvery) { c.save(); c.translate(lx - 11, Math.round(L.y + mm * L.s) - 3); c.rotate(-Math.PI / 2); c.fillText(String(mm), 0, 0); c.restore(); }
    c.restore();
    // crop marks
    c.strokeStyle = ink2; c.globalAlpha = 0.5; c.beginPath();
    const cm = (x, y, sx, sy) => { c.moveTo(x + sx * 4, y + 0.5); c.lineTo(x + sx * 14, y + 0.5); c.moveTo(x + 0.5, y + sy * 4); c.lineTo(x + 0.5, y + sy * 14); };
    cm(Math.round(L.x + L.w), Math.round(L.y + L.h), 1, 1);
    cm(Math.round(L.x + L.w), Math.round(L.y), 1, 0); cm(Math.round(L.x), Math.round(L.y + L.h), 0, 1);
    c.stroke(); c.globalAlpha = 1;
    c.fillStyle = ink2; c.font = '400 9px "IBM Plex Mono", monospace'; c.globalAlpha = 0.6;
    c.fillText('0,0', L.x - 26, L.y - 9);
    c.globalAlpha = 1;
  }
  function renderInk() {
    if (plot.active) return;
    const c = inkC.getContext('2d');
    drawSheet(c, { scale: inkC.width / dims()[0], ox: 0, oy: 0, paths: cur.paths, s: S, grain: true });
  }

  /* ---------------- overlay: hover cross, margin, plotter head ---------------- */
  let hover = null; // {x, y} in mm
  function drawOver() {
    const c = overC.getContext('2d'), d = DPR();
    c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, L.bw, L.bh);
    const [W, H] = dims();
    const toX = mm => L.x + mm * L.s, toY = mm => L.y + mm * L.s;
    const orange = css('--orange'), print = css('--print'), dim = css('--print-dim');
    c.font = '400 9.5px "IBM Plex Mono", monospace';
    if (hover && !plot.active) {
      // margin guide, like a light pencil box
      c.save(); c.strokeStyle = paperOf(S.paper).dark ? 'rgba(255,255,255,.18)' : 'rgba(0,0,0,.16)'; c.setLineDash([3, 4]);
      c.strokeRect(Math.round(toX(S.margin)) + 0.5, Math.round(toY(S.margin)) + 0.5, Math.round((W - S.margin * 2) * L.s), Math.round((H - S.margin * 2) * L.s));
      c.restore();
      marker(c, toX(hover.x), toY(hover.y), dim, false);
    }
    if (plot.active || plot.doneShow) {
      const x = toX(plot.x), y = toY(plot.y);
      // gantry: a rail across at y and the carriage line at x
      c.save();
      c.strokeStyle = print; c.globalAlpha = 0.22; c.lineWidth = 1;
      c.beginPath(); c.moveTo(L.x - 6, Math.round(y) + 0.5); c.lineTo(L.x + L.w + 6, Math.round(y) + 0.5); c.stroke();
      c.globalAlpha = 0.5; c.setLineDash([2, 3]);
      c.beginPath(); c.moveTo(Math.round(x) + 0.5, L.y - 6); c.lineTo(Math.round(x) + 0.5, L.y + L.h + 6); c.stroke();
      c.restore();
      marker(c, x, y, orange, true);
      // head
      c.save(); c.strokeStyle = orange; c.fillStyle = orange; c.lineWidth = 1.5;
      c.beginPath(); c.arc(x, y, plot.down ? 4 : 7, 0, Math.PI * 2);
      plot.down ? c.fill() : c.stroke();
      c.beginPath(); c.moveTo(x - 14, y); c.lineTo(x - 9, y); c.moveTo(x + 9, y); c.lineTo(x + 14, y); c.moveTo(x, y - 14); c.lineTo(x, y - 9); c.moveTo(x, y + 9); c.lineTo(x, y + 14); c.lineWidth = 1; c.stroke();
      c.restore();
    }
  }
  function marker(c, x, y, col, solid) {
    // small triangles on the rulers and a readout
    c.save(); c.fillStyle = col; c.strokeStyle = col;
    c.beginPath(); c.moveTo(x, L.y - 4); c.lineTo(x - 4, L.y - 11); c.lineTo(x + 4, L.y - 11); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(L.x - 4, y); c.lineTo(L.x - 11, y - 4); c.lineTo(L.x - 11, y + 4); c.closePath(); c.fill();
    if (!solid) {
      c.globalAlpha = 0.55; c.lineWidth = 1;
      c.beginPath(); c.moveTo(Math.round(x) + 0.5, L.y - 4); c.lineTo(Math.round(x) + 0.5, L.y + L.h); c.moveTo(L.x - 4, Math.round(y) + 0.5); c.lineTo(L.x + L.w, Math.round(y) + 0.5);
      c.setLineDash([1, 3]); c.stroke();
    }
    c.restore();
  }

  /* ---------------- loupe ---------------- */
  function drawLoupe(px, py) {
    // px, py: pointer in bed pixels; mm under it is the loupe centre
    if (!S.loupe) { loupeC.hidden = true; return; }
    let cx, cy;
    if (plot.active) { cx = plot.x; cy = plot.y; }
    else if (hover) { cx = hover.x; cy = hover.y; }
    else { loupeC.hidden = true; return; }
    loupeC.hidden = false;
    const size = 220, d = DPR();
    if (loupeC.width !== size * d) { loupeC.width = loupeC.height = size * d; }
    // place it beside the pointer (or pen), inside the bed
    const ax = L.x + cx * L.s, ay = L.y + cy * L.s;
    let lx = ax + 28, ly = ay + 28;
    if (lx + size > L.bw) lx = ax - 28 - size;
    if (ly + size > L.bh) ly = ay - 28 - size;
    loupeC.style.left = Math.max(0, lx) + 'px'; loupeC.style.top = Math.max(0, ly) + 'px';
    const mag = Math.max(14, L.s * 5);
    const c = loupeC.getContext('2d');
    const sc = mag * d, half = size / 2 / mag;
    const [W, H] = dims();
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.fillStyle = css('--surface'); c.fillRect(0, 0, loupeC.width, loupeC.height);
    const ox = (size / 2 - cx * mag) * d, oy = (size / 2 - cy * mag) * d;
    c.save(); c.beginPath(); c.rect(ox, oy, W * sc, H * sc); c.clip();
    drawSheet(c, { scale: sc, ox, oy, paths: cur.paths, s: S, grain: false, upto: plot.active ? { i: plot.i, k: plot.phase === 'draw' ? plot.k : -1, x: plot.x, y: plot.y } : null, view: { x0: cx - half, y0: cy - half, x1: cx + half, y1: cy + half } });
    c.restore();
    // reticle and scale
    c.setTransform(d, 0, 0, d, 0, 0);
    c.strokeStyle = css('--orange'); c.lineWidth = 1; c.globalAlpha = 0.9;
    c.beginPath(); c.moveTo(size / 2 - 10, size / 2 + 0.5); c.lineTo(size / 2 - 4, size / 2 + 0.5); c.moveTo(size / 2 + 4, size / 2 + 0.5); c.lineTo(size / 2 + 10, size / 2 + 0.5);
    c.moveTo(size / 2 + 0.5, size / 2 - 10); c.lineTo(size / 2 + 0.5, size / 2 - 4); c.moveTo(size / 2 + 0.5, size / 2 + 4); c.lineTo(size / 2 + 0.5, size / 2 + 10); c.stroke();
    c.globalAlpha = 1;
    c.fillStyle = 'rgba(11,11,12,.86)'; c.fillRect(0, size - 22, size, 22);
    c.fillStyle = '#e9e9e6'; c.font = '400 9.5px "IBM Plex Mono", monospace';
    c.fillText(`×${(mag / L.s).toFixed(1)}`, 8, size - 8);
    c.fillStyle = css('--orange'); c.fillRect(size - 8 - 5 * mag, size - 12, 5 * mag, 2);
    c.fillStyle = '#8d8d8a'; c.textAlign = 'right'; c.fillText('5 mm', size - 12 - 5 * mag, size - 8); c.textAlign = 'left';
  }

  /* ---------------- generating ---------------- */
  let cur = { paths: [], stats: null };
  let inflight = false, dirty = false, tapeMode = 'auto';
  function busy(on) { $('busy-led').classList.toggle('on', on); }
  function regen(now) {
    dirty = true; save();
    if (!inflight) kick();
  }
  function kick() {
    dirty = false; inflight = true; busy(true); setState('calc');
    const t0 = performance.now();
    run(jobOf(S)).then(r => {
      inflight = false;
      if (dirty) { kick(); return; }
      busy(false);
      apply(r, performance.now() - t0);
    }).catch(err => { inflight = false; busy(false); msg('error: ' + err.message); });
  }
  function apply(r, ms) {
    const paths = r.paths.map(p => {
      const pts = p.pts; let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      for (let i = 0; i < pts.length; i += 2) { const x = pts[i], y = pts[i + 1]; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
      return { layer: p.layer, pts, bb: [x0, y0, x1, y1] };
    });
    if (plot.active) stopPlot(true);
    plot.doneShow = false;
    cur = { paths, stats: r.stats, ms };
    renderInk(); drawOver(); screenStats(); penLeds(); setState('ready');
    scheduleTape();
  }

  /* ---------------- screen ---------------- */
  const fmtTime = s => { s = Math.max(0, Math.round(s)); const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, ss = s % 60; return (h ? h + ':' + String(m).padStart(2, '0') : String(m).padStart(2, '0')) + ':' + String(ss).padStart(2, '0'); };
  const seedTxt = s => { const h = (s >>> 0).toString(16).toUpperCase().padStart(8, '0'); return h.slice(0, 4) + ' ' + h.slice(4); };
  function setState(t) {
    const el = $('s-state'); el.textContent = t; el.classList.toggle('lit', t !== 'ready');
  }
  function screenProg() {
    const p = prog(), i = progs.indexOf(p);
    $('s-prog').textContent = `prog ${String(i + 1).padStart(2, '0')}/${String(progs.length).padStart(2, '0')} · ${p.short}`;
    $('s-name').textContent = p.name;
    $('s-about').textContent = p.about;
    $('s-seed').textContent = 'seed ' + seedTxt(S.seed);
    $('s-params').innerHTML = p.params.map((d, k) => `<div class="sp" data-k="${k}"><div class="l"><span>${d.label}</span><b>${k + 1}</b></div><div class="v"></div><div class="bar"><i></i></div></div>`).join('');
    screenParams();
  }
  function screenParams() {
    const p = prog(), vals = S.params[p.id];
    p.params.forEach((d, k) => {
      const el = $('s-params').children[k]; if (!el) return;
      const v = vals[d.id];
      el.querySelector('.v').textContent = d.fmt(v);
      el.querySelector('.bar i').style.width = ((v - d.min) / (d.max - d.min) * 100).toFixed(1) + '%';
    });
    $('s-seed').textContent = 'seed ' + seedTxt(S.seed);
  }
  function hot(k) {
    const el = $('s-params').children[k]; if (!el) return;
    el.classList.add('hot'); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('hot'), 700);
  }
  function screenStats() {
    const st = cur.stats;
    if (!st) { $('s-stats').innerHTML = ''; return; }
    const m = v => v >= 1000 ? [(v / 1000).toFixed(v >= 10000 ? 1 : 2), 'm'] : [v.toFixed(0), 'mm'];
    const a = m(st.draw), b = m(st.travel);
    $('s-stats').innerHTML = [
      ['ink', a[0], a[1]], ['travel', b[0], b[1]], ['strokes', st.paths.toLocaleString('en'), ''], ['plot time', fmtTime(st.seconds), '']
    ].map(r => `<div class="st"><div class="l">${r[0]}</div><div class="v">${r[1]}<small>${r[2]}</small></div></div>`).join('');
  }
  function screenPens() {
    $('s-pens').innerHTML = S.pens.map((p, i) => `<span><i style="background:${ink(p.ink).hex}"></i>p${i + 1} ${p.w.toFixed(2).replace(/^0/, '')}</span>`).join('');
  }
  let msgT = 0;
  function msg(t) { $('s-msg').textContent = t; clearTimeout(msgT); msgT = setTimeout(() => $('s-msg').textContent = '', 2600); }
  function flashLed(el) { if (!el) return; el.classList.add('on'); setTimeout(() => el.classList.remove('on'), 220); }

  /* ---------------- knobs ---------------- */
  const knobsEl = $('knobs');
  function arcPath(r, a0, a1) {
    const p = a => [50 + r * Math.sin(a), 50 - r * Math.cos(a)];
    const [x0, y0] = p(a0), [x1, y1] = p(a1);
    return `M${x0.toFixed(2)} ${y0.toFixed(2)}A${r} ${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`;
  }
  const A0 = -Math.PI * 0.75, A1 = Math.PI * 0.75;
  function buildKnobs() {
    const p = prog();
    knobsEl.innerHTML = '';
    p.params.forEach((d, k) => {
      const el = document.createElement('div');
      el.className = 'knob c-' + KNOB_COLOURS[k];
      let ticks = '';
      const nt = d.step ? Math.min(d.max - d.min, 20) : 10;
      for (let i = 0; i <= nt; i++) {
        const a = A0 + (A1 - A0) * i / nt, big = i === 0 || i === nt || (!d.step && i === nt / 2);
        const r0 = 44, r1 = big ? 49 : 47;
        ticks += `<line x1="${(50 + r0 * Math.sin(a)).toFixed(2)}" y1="${(50 - r0 * Math.cos(a)).toFixed(2)}" x2="${(50 + r1 * Math.sin(a)).toFixed(2)}" y2="${(50 - r1 * Math.cos(a)).toFixed(2)}" stroke="currentColor" stroke-width="${big ? 1.2 : 0.8}"/>`;
      }
      const len = 41 * (A1 - A0);
      el.innerHTML = `<div class="dial" tabindex="0" role="slider" aria-label="${d.label}" aria-valuemin="${d.min}" aria-valuemax="${d.max}">
        <svg class="scale" viewBox="0 0 100 100" aria-hidden="true">${ticks}<path d="${arcPath(41, A0, A1)}" fill="none" stroke="currentColor" stroke-opacity=".25" stroke-width="1.2"/><path class="arc" d="${arcPath(41, A0, A1)}" fill="none" stroke="var(--orange)" stroke-width="2" stroke-dasharray="${len.toFixed(2)}" stroke-dashoffset="${len.toFixed(2)}"/></svg>
        <div class="cap"></div></div><div class="name"><b>${k + 1}</b>${d.label}</div>`;
      knobsEl.appendChild(el);
      const dial = el.querySelector('.dial'), cap = el.querySelector('.cap'), arc = el.querySelector('.arc');
      let raw = S.params[p.id][d.id];
      const show = () => {
        const v = S.params[p.id][d.id], t = (v - d.min) / (d.max - d.min);
        cap.style.transform = `rotate(${(A0 + (A1 - A0) * t) * 180 / Math.PI}deg)`;
        arc.style.strokeDashoffset = (len * (1 - t)).toFixed(2);
        dial.setAttribute('aria-valuenow', v); dial.setAttribute('aria-valuetext', d.fmt(v));
      };
      el._show = () => { raw = S.params[p.id][d.id]; show(); };
      const set = (v, fromRaw) => {
        raw = clamp(v, d.min, d.max);
        let nv = d.step ? Math.round(raw / d.step) * d.step : raw;
        nv = clamp(nv, d.min, d.max);
        if (nv === S.params[p.id][d.id]) { if (fromRaw) show(); return; }
        S.params[p.id][d.id] = nv;
        show(); screenParams(); hot(k); tick(d.step ? 0.7 : 0.25);
        regen();
      };
      show();
      let drag = null;
      dial.addEventListener('pointerdown', e => { e.preventDefault(); SND.on = S.sound; SND.wake(); dial.focus(); dial.setPointerCapture(e.pointerId); drag = { y: e.clientY, x: e.clientX, v: raw }; });
      dial.addEventListener('pointermove', e => {
        if (!drag) return;
        const fine = e.shiftKey ? 0.2 : 1;
        const dv = ((drag.y - e.clientY) + (e.clientX - drag.x) * 0.5) / 200 * (d.max - d.min) * fine;
        set(drag.v + dv, true);
      });
      const end = () => { drag = null; };
      dial.addEventListener('pointerup', end); dial.addEventListener('pointercancel', end);
      dial.addEventListener('wheel', e => { e.preventDefault(); const st = d.step || (d.max - d.min) / 100; set(raw - Math.sign(e.deltaY) * st * (e.shiftKey ? 0.25 : 1) * (d.step ? 1 : 2)); }, { passive: false });
      dial.addEventListener('keydown', e => {
        const st = d.step || (d.max - d.min) / 100;
        const m = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1, PageUp: 10, PageDown: -10 }[e.key];
        if (m) { e.preventDefault(); e.stopPropagation(); set(raw + m * st * (e.shiftKey ? 0.2 : 1)); }
        if (e.key === 'Home') { e.preventDefault(); set(d.min); } if (e.key === 'End') { e.preventDefault(); set(d.max); }
      });
      dial.addEventListener('dblclick', () => set(d.def));
    });
  }
  function showKnobs() { [...knobsEl.children].forEach(k => k._show && k._show()); }
  // detent feel: a very short click from the motor speaker
  let lastTick = 0;
  function tick(vol) { const n = performance.now(); if (n - lastTick < 40) return; lastTick = n; SND.detent(vol); }

  /* ---------------- programs ---------------- */
  function buildProgs() {
    $('progs').innerHTML = progs.map((p, i) => `<div class="kk"><span class="led"></span><button class="k grey" data-p="${p.id}"><small>${String(i + 1).padStart(2, '0')}</small>${p.short}</button></div>`).join('');
    $('progs').querySelectorAll('button').forEach(b => b.addEventListener('click', () => selectProg(b.dataset.p)));
  }
  function progKeys() {
    $('progs').querySelectorAll('.kk').forEach(kk => {
      const on = kk.querySelector('button').dataset.p === S.prog;
      kk.querySelector('button').classList.toggle('sel', on); kk.querySelector('.led').classList.toggle('on', on);
    });
    $('photo-keys').hidden = S.prog !== 'photo';
  }
  function selectProg(id) {
    if (!progs.some(p => p.id === id)) return;
    S.prog = id; tapeMode = 'push';
    buildKnobs(); screenProg(); progKeys(); regen();
  }

  /* ---------------- pens ---------------- */
  function buildPens() {
    $('pens').innerHTML = S.pens.map((p, i) => `<div class="pen" data-i="${i}"><span class="led"></span><span class="no">p${i + 1}</span>
      <button class="k grey ink" title="Change ink (shift-click goes back)"><i></i><span class="nm"></span><small>ink</small></button>
      <button class="k black tip" title="Change pen width"></button></div>`).join('');
    $('pens').querySelectorAll('.pen').forEach(row => {
      const i = +row.dataset.i;
      row.querySelector('.ink').addEventListener('click', e => {
        const n = INKS.findIndex(k => k.id === S.pens[i].ink);
        S.pens[i].ink = INKS[(n + (e.shiftKey ? -1 : 1) + INKS.length) % INKS.length].id;
        penUI(); renderInk(); save(); scheduleTape();
      });
      row.querySelector('.tip').addEventListener('click', e => {
        const n = WIDTHS.indexOf(S.pens[i].w);
        S.pens[i].w = WIDTHS[(n + (e.shiftKey ? -1 : 1) + WIDTHS.length) % WIDTHS.length];
        penUI(); renderInk(); save(); scheduleTape();
      });
    });
    penUI();
  }
  function penUI() {
    $('pens').querySelectorAll('.pen').forEach(row => {
      const p = S.pens[+row.dataset.i], k = ink(p.ink);
      row.querySelector('.ink i').style.background = k.hex;
      row.querySelector('.nm').textContent = k.name;
      row.querySelector('.tip').textContent = p.w.toFixed(2) + ' mm';
    });
    screenPens(); penLeds();
  }
  function penLeds() {
    const used = new Set(cur.paths.map(p => p.layer));
    $('pens').querySelectorAll('.pen').forEach(row => {
      const i = +row.dataset.i;
      row.classList.toggle('unused', !used.has(i));
      row.querySelector('.led').classList.toggle('on', used.has(i) && (!plot.active || plot.layer === i));
    });
  }

  /* ---------------- paper keys ---------------- */
  function paperUI() {
    $('v-size').textContent = S.size === 'sq' ? 'square' : S.size;
    $('v-orient').textContent = S.land ? 'wide' : 'tall';
    $('v-paper').textContent = S.paper;
    $('v-margin').textContent = S.margin + ' mm';
    $('v-sign').textContent = S.sign ? 'on' : 'off'; $('k-sign').classList.toggle('on', S.sign);
    $('v-speed').textContent = S.speed ? S.speed + '×' : 'max';
    $('v-snd').textContent = S.sound ? 'on' : 'off';
    $('snd-led').classList.toggle('on', S.sound);
    $('k-snd').classList.toggle('on', S.sound);
    $('k-loupe').setAttribute('aria-pressed', S.loupe); $('loupe-led').classList.toggle('on', S.loupe);
  }
  const cycle = (arr, v, back) => arr[(arr.indexOf(v) + (back ? -1 : 1) + arr.length) % arr.length];
  $('k-size').addEventListener('click', e => { S.size = cycle(SIZE_ORDER, S.size, e.shiftKey); paperChanged(); });
  $('k-sign').addEventListener('click', () => { S.sign = !S.sign; paperUI(); regen(); });
  $('k-orient').addEventListener('click', () => { S.land = !S.land; paperChanged(); });
  $('k-margin').addEventListener('click', e => { S.margin = cycle(MARGINS, S.margin, e.shiftKey); paperChanged(); });
  $('k-paper').addEventListener('click', e => {
    const was = paperOf(S.paper).dark;
    S.paper = cycle(PAPERS.map(p => p.id), S.paper, e.shiftKey);
    const now = paperOf(S.paper).dark;
    // swap pens that would vanish on the new paper
    if (now && !was) S.pens.forEach(p => { if (p.ink === 'black' || p.ink === 'graphite') p.ink = 'white'; });
    if (!now && was) S.pens.forEach(p => { if (p.ink === 'white') p.ink = 'black'; });
    penUI(); paperUI(); renderInk(); drawOver(); save(); scheduleTape();
  });
  function paperChanged() { paperUI(); layout(); regen(); }

  /* ---------------- plotting run ---------------- */
  const plot = { active: false, paused: false, i: 0, k: 0, phase: 'travel', x: 0, y: 0, wait: 0, simT: 0, down: false, layer: 0, raf: 0, last: 0, doneShow: false };
  function startPlot() {
    if (!cur.paths.length) return;
    if (plot.active) { plot.paused = !plot.paused; $('plot-led').classList.toggle('blink', plot.paused); setState(plot.paused ? 'paused' : 'plotting'); $('k-plot').textContent = plot.paused ? 'resume' : 'pause'; if (plot.paused) SND.idle(); plot.last = performance.now(); return; }
    if (!S.speed) { plot.doneShow = false; renderInk(); msg('plotted instantly'); scheduleTape(); return; }
    // clean sheet
    const c = inkC.getContext('2d');
    drawSheet(c, { scale: inkC.width / dims()[0], ox: 0, oy: 0, paths: [], s: S, grain: true });
    Object.assign(plot, { active: true, paused: false, i: 0, k: 0, phase: 'travel', x: 0, y: 0, wait: 0, simT: 0, down: false, layer: cur.paths[0].layer, last: performance.now(), doneShow: false });
    $('plot-led').classList.add('on'); $('plot-led').classList.remove('blink'); $('k-plot').textContent = 'pause';
    $('s-progress').hidden = false; $('s-stats').hidden = true; setState('plotting');
    SND.on = S.sound; SND.wake();
    penLeds();
    cancelAnimationFrame(plot.raf); plot.raf = requestAnimationFrame(frame);
  }
  function stopPlot(silent) {
    if (!plot.active) return;
    plot.active = false; plot.paused = false; cancelAnimationFrame(plot.raf);
    $('plot-led').classList.remove('on', 'blink'); $('k-plot').textContent = 'plot';
    $('s-progress').hidden = true; $('s-stats').hidden = false; setState('ready');
    SND.sleep(); penLeds();
    if (!silent) { renderInk(); drawOver(); msg('stopped'); }
  }
  function finishPlot() {
    plot.active = false; plot.doneShow = true; cancelAnimationFrame(plot.raf);
    $('plot-led').classList.remove('on', 'blink'); $('k-plot').textContent = 'plot';
    $('s-progress').hidden = true; $('s-stats').hidden = false; setState('done');
    SND.click(false); SND.sleep(); penLeds();
    plot.x = 0; plot.y = 0; plot.down = false;
    renderInk(); drawOver(); msg('done · ' + fmtTime(plot.simT) + ' machine time');
    setTimeout(() => { if (!plot.active) { plot.doneShow = false; drawOver(); } }, 1600);
    scheduleTape();
  }
  let stroke = null;
  function inkCtx() {
    const c = inkC.getContext('2d'), sc = inkC.width / dims()[0];
    c.setTransform(sc, 0, 0, sc, 0, 0);
    c.globalCompositeOperation = paperOf(S.paper).dark ? 'source-over' : 'multiply';
    c.lineCap = 'butt'; c.lineJoin = 'round';
    return [c, sc];
  }
  function flush() {
    if (!stroke || stroke.length < 4) return;
    const [c, sc] = inkCtx();
    const pen = S.pens[plot.layer] || S.pens[0];
    c.strokeStyle = ink(pen.ink).hex; c.lineWidth = Math.max(pen.w, 0.55 / sc);
    c.beginPath(); c.moveTo(stroke[0], stroke[1]);
    for (let i = 2; i < stroke.length; i += 2) c.lineTo(stroke[i], stroke[i + 1]);
    c.stroke();
    c.globalCompositeOperation = 'source-over';
    stroke = [stroke[stroke.length - 2], stroke[stroke.length - 1]];
  }
  function advance(t) {
    const M = PL.MOTION, paths = cur.paths;
    let guard = 0;
    while (t > 0 && plot.active && guard++ < 200000) {
      const p = paths[plot.i];
      if (plot.phase === 'travel') {
        const tx = p.pts[0], ty = p.pts[1], d = Math.hypot(tx - plot.x, ty - plot.y), need = d / M.travel;
        if (t >= need) { t -= need; plot.simT += need; plot.x = tx; plot.y = ty; plot.phase = 'down'; plot.wait = M.lift; plot.layer = p.layer; }
        else { const f = t / need; plot.x += (tx - plot.x) * f; plot.y += (ty - plot.y) * f; plot.simT += t; t = 0; }
      } else if (plot.phase === 'down' || plot.phase === 'up') {
        if (t >= plot.wait) {
          t -= plot.wait; plot.simT += plot.wait;
          if (plot.phase === 'down') { plot.phase = 'draw'; plot.k = 0; plot.down = true; stroke = [plot.x, plot.y]; SND.click(true); }
          else {
            plot.i++;
            if (plot.i >= paths.length) { plot.active = false; plot.done = true; return; }
            plot.phase = 'travel';
            if (paths[plot.i].layer !== p.layer) penLeds();
          }
        } else { plot.wait -= t; plot.simT += t; t = 0; }
      } else { // draw
        const pts = p.pts, n = pts.length >> 1;
        if (plot.k >= n - 1) { flush(); stroke = null; plot.phase = 'up'; plot.wait = M.lift; plot.down = false; SND.click(false); continue; }
        const tx = pts[(plot.k + 1) * 2], ty = pts[(plot.k + 1) * 2 + 1];
        const d = Math.hypot(tx - plot.x, ty - plot.y), need = d / M.draw;
        if (t >= need) { t -= need; plot.simT += need; plot.x = tx; plot.y = ty; plot.k++; stroke.push(tx, ty); }
        else { const f = t / need; plot.x += (tx - plot.x) * f; plot.y += (ty - plot.y) * f; plot.simT += t; t = 0; stroke.push(plot.x, plot.y); }
      }
    }
  }
  function frame(now) {
    const dt = Math.min(0.05, (now - plot.last) / 1000); plot.last = now;
    if (!plot.paused) {
      const x0 = plot.x, y0 = plot.y;
      advance(dt * S.speed);
      flush();
      if (dt > 0) SND.move((plot.x - x0) / dt, (plot.y - y0) / dt);
      if (plot.done) { plot.done = false; finishPlot(); return; }
      const tot = cur.stats.seconds, f = clamp(plot.simT / tot, 0, 1);
      $('s-bar').style.width = (f * 100).toFixed(2) + '%';
      $('s-pct').textContent = (f * 100).toFixed(0) + '% · stroke ' + Math.min(plot.i + 1, cur.paths.length).toLocaleString('en') + '/' + cur.paths.length.toLocaleString('en');
      $('s-el').textContent = fmtTime(plot.simT);
      $('s-left').textContent = fmtTime(tot - plot.simT) + ' left';
    }
    drawOver(); if (S.loupe) drawLoupe();
    plot.raf = requestAnimationFrame(frame);
  }
  $('k-plot').addEventListener('click', startPlot);
  $('k-stop').addEventListener('click', () => stopPlot(false));
  $('k-speed').addEventListener('click', e => { S.speed = cycle(SPEEDS, S.speed, e.shiftKey); paperUI(); save(); flashLed($('speed-led')); });
  $('k-snd').addEventListener('click', () => { S.sound = !S.sound; SND.on = S.sound; if (S.sound && plot.active) SND.wake(); paperUI(); save(); });

  /* ---------------- seed keys ---------------- */
  function newSeedKey() { S.seed = newSeed(); tapeMode = 'push'; screenParams(); regen(); }
  function mutate() {
    const p = prog(), r = PL.rng(newSeed());
    p.params.forEach(d => {
      const span = d.max - d.min;
      let v = S.params[p.id][d.id] + (r() - 0.5) * span * 0.3;
      if (d.step) v = Math.round(v / d.step) * d.step;
      S.params[p.id][d.id] = clamp(v, d.min, d.max);
    });
    if (r() < 0.4) S.seed = newSeed();
    tapeMode = 'push'; showKnobs(); screenParams(); regen();
  }
  $('k-new').addEventListener('click', newSeedKey);
  $('k-mutate').addEventListener('click', mutate);
  $('k-loupe').addEventListener('click', () => { S.loupe = !S.loupe; paperUI(); save(); drawLoupe(); });

  /* ---------------- pointer on the bed ---------------- */
  paperEl.addEventListener('pointermove', e => {
    const r = paperEl.getBoundingClientRect();
    hover = { x: (e.clientX - r.left) / L.s, y: (e.clientY - r.top) / L.s };
    $('pos').textContent = `x ${hover.x.toFixed(1)} · y ${hover.y.toFixed(1)} mm`;
    if (!plot.active) { drawOver(); drawLoupe(); }
  });
  paperEl.addEventListener('pointerleave', () => { hover = null; $('pos').textContent = 'x — · y —'; if (!plot.active) { drawOver(); drawLoupe(); } });

  /* ---------------- tape ---------------- */
  let tape = [], tapeCur = 0, tapeT = 0;
  try { tape = JSON.parse(localStorage.getItem('hammi-plotter-tape') || '[]'); if (!Array.isArray(tape)) tape = []; } catch (e) { tape = []; }
  const snap = () => ({ sign: S.sign, prog: S.prog, seed: S.seed, params: { [S.prog]: Object.assign({}, S.params[S.prog]) }, size: S.size, land: S.land, paper: S.paper, margin: S.margin, pens: S.pens.map(p => Object.assign({}, p)) });
  function thumb() {
    const [W, H] = dims(), th = 128, sc = Math.min(th / W, th * 1.2 / H);
    const c = document.createElement('canvas'); c.width = Math.round(W * sc); c.height = Math.round(H * sc);
    drawSheet(c.getContext('2d'), { scale: sc, ox: 0, oy: 0, paths: cur.paths, s: S, grain: false });
    return c.toDataURL('image/webp', 0.8).startsWith('data:image/webp') ? c.toDataURL('image/webp', 0.8) : c.toDataURL('image/png');
  }
  function scheduleTape() { clearTimeout(tapeT); tapeT = setTimeout(recordTape, 600); }
  function recordTape() {
    if (!cur.paths.length && S.prog !== 'photo') return;
    const s = snap(), img = thumb();
    if (tapeMode === 'restore') { tapeMode = 'auto'; return; }
    const top = tape[tapeCur];
    if (tapeMode === 'auto' && top && top.s.prog === s.prog && top.s.seed === s.seed) { top.s = s; top.img = img; top.t = Date.now(); }
    else { tape.unshift({ s, img, t: Date.now(), n: (tape[0] ? tape[0].n : 0) + 1 }); tapeCur = 0; }
    tapeMode = 'auto';
    if (tape.length > 18) tape.length = 18;
    try { localStorage.setItem('hammi-plotter-tape', JSON.stringify(tape)); } catch (e) { tape.length = Math.min(tape.length, 8); try { localStorage.setItem('hammi-plotter-tape', JSON.stringify(tape)); } catch (e2) {} }
    drawTape();
  }
  function drawTape() {
    const el = $('tape');
    $('tape-count').textContent = `${tape.length} / 18`;
    if (!tape.length) { el.innerHTML = '<li class="empty">your drawings land here</li>'; return; }
    el.innerHTML = tape.map((t, i) => `<li class="${i === tapeCur ? 'cur' : ''}"><button data-i="${i}" title="${t.s.prog} · seed ${seedTxt(t.s.seed)}"><span class="th"><img alt="" src="${t.img}"></span><span class="no">${String(t.n).padStart(3, '0')} ${t.s.prog}</span></button></li>`).join('');
    el.querySelectorAll('button').forEach(b => b.addEventListener('click', () => restore(+b.dataset.i)));
  }
  function restore(i) {
    const t = tape[i]; if (!t) return;
    tapeCur = i; tapeMode = 'restore';
    const s = t.s;
    S.prog = s.prog; S.seed = s.seed; S.params[s.prog] = Object.assign({}, S.params[s.prog], s.params[s.prog]);
    S.size = s.size; S.land = s.land; S.paper = s.paper; if (s.sign !== undefined) S.sign = s.sign; S.margin = s.margin; S.pens = s.pens.map(p => Object.assign({}, p));
    sane(); buildKnobs(); screenProg(); progKeys(); penUI(); paperUI(); layout(); regen(); drawTape();
  }

  /* ---------------- variations ---------------- */
  let varOpen = false, varSeq = 0;
  function openVariations() {
    if (plot.active) stopPlot(false);
    varOpen = true; const my = ++varSeq;
    $('variations').hidden = false; flashLed($('k-var').previousElementSibling);
    const grid = $('v-grid'); grid.innerHTML = '';
    const base = JSON.parse(JSON.stringify(S));
    const p = prog(), r = PL.rng(newSeed());
    const list = [];
    for (let i = 0; i < 9; i++) {
      const v = JSON.parse(JSON.stringify(base));
      let kind = 'now';
      if (i !== 4) {
        if (i % 2 === 0) { v.seed = (r() * 4294967296) >>> 0; kind = 'new seed'; }
        else {
          kind = 'tweak';
          p.params.forEach(d => { let x = v.params[p.id][d.id] + (r() - 0.5) * (d.max - d.min) * 0.45; if (d.step) x = Math.round(x / d.step) * d.step; v.params[p.id][d.id] = clamp(x, d.min, d.max); });
        }
      }
      list.push({ v, kind });
      const cell = document.createElement('button');
      cell.className = 'v-cell' + (i === 4 ? ' now' : '');
      cell.innerHTML = `<span class="pv"></span><span class="cap"><span>${String(i + 1).padStart(2, '0')} · ${kind}</span><span>${seedTxt(v.seed)}</span></span>`;
      cell.addEventListener('click', () => {
        Object.assign(S, { seed: v.seed }); S.params[p.id] = Object.assign({}, v.params[p.id]);
        closeVariations(); tapeMode = i === 4 ? 'auto' : 'push'; showKnobs(); screenParams(); regen();
      });
      grid.appendChild(cell);
    }
    // render one at a time so the first ones show quickly
    (async () => {
      for (let i = 0; i < 9; i++) {
        const { v } = list[i];
        const r2 = i === 4 && cur.paths.length ? { paths: cur.paths } : await run(jobOf(v));
        if (my !== varSeq || !varOpen) return;
        const holder = grid.children[i].querySelector('.pv');
        const box = holder.getBoundingClientRect();
        const [W, H] = dims(v);
        const sc = Math.min(box.width / W, box.height / H), d = DPR();
        const c = document.createElement('canvas'); c.width = Math.round(W * sc * d); c.height = Math.round(H * sc * d);
        c.style.width = W * sc + 'px'; c.style.height = H * sc + 'px';
        drawSheet(c.getContext('2d'), { scale: sc * d, ox: 0, oy: 0, paths: r2.paths, s: v, grain: false });
        holder.appendChild(c);
      }
    })();
  }
  function closeVariations() { varOpen = false; varSeq++; $('variations').hidden = true; }
  $('k-var').addEventListener('click', () => varOpen ? closeVariations() : openVariations());

  /* ---------------- photo input ---------------- */
  $('k-load').addEventListener('click', () => $('file').click());
  $('file').addEventListener('change', () => { const f = $('file').files[0]; if (f) readFile(f); $('file').value = ''; });
  function readFile(f) {
    if (!f || !/^image\//.test(f.type)) { msg('that is not a picture'); return; }
    const url = URL.createObjectURL(f);
    loadImage(url).then(() => { URL.revokeObjectURL(url); msg('picture loaded'); tapeMode = 'push'; }).catch(() => msg('could not read that picture'));
  }
  let dragN = 0;
  bed.addEventListener('dragenter', e => { if ([...e.dataTransfer.types].includes('Files')) { e.preventDefault(); dragN++; $('dropzone').hidden = false; } });
  bed.addEventListener('dragover', e => { if ([...e.dataTransfer.types].includes('Files')) e.preventDefault(); });
  bed.addEventListener('dragleave', () => { if (--dragN <= 0) { dragN = 0; $('dropzone').hidden = true; } });
  bed.addEventListener('drop', e => { e.preventDefault(); dragN = 0; $('dropzone').hidden = true; const f = e.dataTransfer.files[0]; if (f) readFile(f); });
  let camStream = null;
  $('k-cam').addEventListener('click', async () => {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { msg('no camera here'); return; }
    try {
      camStream = await navigator.mediaDevices.getUserMedia({ video: { width: { ideal: 960 }, height: { ideal: 720 }, facingMode: 'user' }, audio: false });
      const v = $('video'); v.srcObject = camStream; await v.play();
      $('cam').hidden = false; $('cam-led').classList.add('on');
    } catch (e) { msg('camera blocked'); }
  });
  function closeCam() { $('cam').hidden = true; $('cam-led').classList.remove('on'); if (camStream) camStream.getTracks().forEach(t => t.stop()); camStream = null; }
  $('cam-cancel').addEventListener('click', closeCam);
  $('cam-snap').addEventListener('click', () => {
    const v = $('video'), w = v.videoWidth, h = v.videoHeight;
    if (!w) return;
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const x = c.getContext('2d'); x.translate(w, 0); x.scale(-1, 1); x.drawImage(v, 0, 0);
    closeCam(); setPhotoFrom(c, w, h); msg('picture taken'); tapeMode = 'push';
  });

  /* ---------------- export ---------------- */
  const fileBase = () => `pl1-${S.prog}-${seedTxt(S.seed).replace(' ', '')}`;
  function download(name, data, type) {
    const blob = data instanceof Blob ? data : new Blob([data], { type });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  }
  const penInfo = () => S.pens.map(p => ({ name: ink(p.ink).name + ' ' + p.w + 'mm', hex: ink(p.ink).hex, w: p.w }));
  function exportSVG() {
    const [W, H] = dims();
    download(fileBase() + '.svg', PL.toSVG(cur.paths, { W, H, pens: penInfo(), title: `PL-1 ${prog().name}, seed ${seedTxt(S.seed)}` }), 'image/svg+xml');
    msg('saved svg'); flashLed($('x-svg').previousElementSibling);
  }
  $('x-svg').addEventListener('click', exportSVG);
  $('x-png').addEventListener('click', () => {
    const [W, H] = dims(), dpi = Math.min(300, 5200 / (Math.max(W, H) / 25.4)), sc = dpi / 25.4;
    const c = document.createElement('canvas'); c.width = Math.round(W * sc); c.height = Math.round(H * sc);
    drawSheet(c.getContext('2d'), { scale: sc, ox: 0, oy: 0, paths: cur.paths, s: S, grain: true });
    c.toBlob(b => { download(fileBase() + '.png', b); msg(`saved png · ${Math.round(dpi)} dpi`); }, 'image/png');
    flashLed($('x-png').previousElementSibling);
  });
  $('x-gcode').addEventListener('click', () => {
    const [W, H] = dims();
    download(fileBase() + '.gcode', PL.toGcode(cur.paths, { W, H, pens: penInfo(), zUp: 5, zDown: 0, feed: 1500, feedZ: 1000 }), 'text/plain');
    msg('saved g-code'); flashLed($('x-gcode').previousElementSibling);
  });
  $('x-hpgl').addEventListener('click', () => {
    const [W, H] = dims();
    download(fileBase() + '.hpgl', PL.toHPGL(cur.paths, { W, H }), 'text/plain');
    msg('saved hpgl'); flashLed($('x-hpgl').previousElementSibling);
  });
  $('x-link').addEventListener('click', async () => {
    writeHash();
    const url = location.origin + location.pathname + hashOf(S);
    try { await navigator.clipboard.writeText(url); msg('link copied'); } catch (e) { msg('link is in the address bar'); }
    flashLed($('x-link').previousElementSibling);
  });

  /* ---------------- theme and help ---------------- */
  const themes = ['auto', 'light', 'dark'];
  let theme = 'auto';
  try { const t = localStorage.getItem('hammi-theme'); if (t === 'light' || t === 'dark') theme = t; } catch (e) {}
  function applyTheme() {
    if (theme === 'auto') delete document.documentElement.dataset.theme; else document.documentElement.dataset.theme = theme;
    $('theme-val').textContent = theme; $('theme-led').classList.toggle('on', theme !== 'auto');
    try { if (theme === 'auto') localStorage.removeItem('hammi-theme'); else localStorage.setItem('hammi-theme', theme); } catch (e) {}
    requestAnimationFrame(() => { drawRulers(); drawOver(); });
  }
  $('theme-key').addEventListener('click', () => { theme = cycle(themes, theme); applyTheme(); });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { drawRulers(); drawOver(); });
  function toggleHelp(on) {
    const h = $('help'); on = on === undefined ? h.hidden : on;
    h.hidden = !on; $('help-led').classList.toggle('on', on); $('help-key').setAttribute('aria-expanded', on);
    requestAnimationFrame(layout);
  }
  $('help-key').addEventListener('click', () => toggleHelp());
  $('help-close').addEventListener('click', () => toggleHelp(false));

  /* ---------------- keyboard ---------------- */
  const press = id => { const b = $(id); if (!b) return; b.classList.add('press'); setTimeout(() => b.classList.remove('press'), 110); b.click(); };
  document.addEventListener('keydown', e => {
    if (e.target.closest && e.target.closest('input, textarea, select')) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const k = e.key.toLowerCase();
    if (k === ' ') { e.preventDefault(); press('k-plot'); return; }
    if (k === 'escape') {
      if (!$('cam').hidden) closeCam(); else if (varOpen) closeVariations(); else if (!$('help').hidden) toggleHelp(false); else if (plot.active) press('k-stop');
      return;
    }
    if (/^[1-6]$/.test(k) && !(document.activeElement && document.activeElement.classList.contains('dial'))) { const p = progs[+k - 1]; if (p) { const b = $('progs').querySelector(`[data-p="${p.id}"]`); b.classList.add('press'); setTimeout(() => b.classList.remove('press'), 110); selectProg(p.id); } return; }
    const map = { n: 'k-new', m: 'k-mutate', v: 'k-var', l: 'k-loupe', s: 'x-svg', '?': 'help-key', h: 'help-key' };
    if (map[k]) { e.preventDefault(); press(map[k]); return; }
    if (k === 'z' && tapeCur + 1 < tape.length) restore(tapeCur + 1);
    if (k === 'x' && tapeCur > 0) restore(tapeCur - 1);
  });

  /* ---------------- start ---------------- */
  load();
  photo = defaultPhoto();
  try {
    const saved = localStorage.getItem('hammi-plotter-photo');
    if (saved) { const im = new Image(); im.onload = () => { photo = toDarkness(im, im.naturalWidth, im.naturalHeight); photoIsDefault = false; if (S.prog === 'photo') regen(); }; im.src = saved; }
  } catch (e) {}
  buildProgs(); buildKnobs(); screenProg(); progKeys(); buildPens(); paperUI(); applyTheme(); drawTape();
  SND.on = S.sound;
  new ResizeObserver(() => layout()).observe(bed);
  layout();
  regen();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { drawRulers(); });
  window.PL1 = { S, get cur() { return cur; }, plot, startPlot, openVariations, selectProg, restore };
})();
