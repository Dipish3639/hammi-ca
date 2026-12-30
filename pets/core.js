/* HP-1 Hammi Pets: the pet itself. State, time passing, growth from using hammi.ca, and the pixel drawing.
 * Shared by /pets/ and the hub tile. Nothing here talks to a server. */
(() => {
  'use strict';
  const H = 3600e3, DAY = 24 * H;
  const KEY = 'hp1-pet', LOG = 'hp1-log';

  // every app on the site, the hub group it sits in, and its name
  const APPS = {
    hub: ['talk', 'hammi.ca'], chat: ['talk', 'Hammi Chat'], guestbook: ['talk', 'Guest book'], account: ['talk', 'Account'],
    wall: ['talk', 'Pixel Wall'], race: ['talk', 'Hammi 24'], wiki: ['talk', 'Wiki'],
    plotter: ['make', 'PL-1 plotter'], 'pm-1': ['make', 'PM-1'], loopsprout: ['make', 'Loopsprout'], 'bu-1': ['make', 'BU-1'],
    studio: ['make', 'ST-1 Studio'], pcb: ['make', 'PCB'], 'vibed-slots': ['make', 'SL-1 slots'], synth: ['make', 'SY-1 synth'], 'sy-1': ['make', 'SY-1 synth'],
    'orbit-climb': ['play', 'Orbit Climb'], 'loose-thread': ['play', 'Loose Thread'], swipe: ['play', 'Swipe'],
    saltwater: ['play', 'Saltwater'], switchback: ['play', 'Switchback'], babel: ['play', 'Babel'], 'long-floor': ['play', 'The Long Floor'], crossword: ['play', 'CW-1 crossword'],
  };
  const appInfo = (a) => APPS[a] || ['make', a];

  const STAGES = [
    { name: 'egg', xp: 0 }, { name: 'sprout', xp: 15 }, { name: 'kid', xp: 140 }, { name: 'grown', xp: 450 }, { name: 'elder', xp: 1400 },
  ];
  const stageOf = (xp) => { let s = 0; STAGES.forEach((t, i) => { if (xp >= t.xp) s = i; }); return s; };

  const clamp = (v) => Math.max(0, Math.min(100, v));
  const dayKey = (t) => { const d = new Date(t); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* full or blocked */ } },
  };
  function device() {
    let d = null; try { d = localStorage.getItem('hp1-dev'); } catch (e) { /* none */ }
    if (!d) { d = Math.random().toString(36).slice(2, 10); try { localStorage.setItem('hp1-dev', d); } catch (e) { /* none */ } }
    return d;
  }

  function create(name, now = Date.now()) {
    return {
      v: 1, name: String(name || 'pet').slice(0, 14), born: now, t: now, at: now, owner: null,
      food: 80, mood: 70, energy: 90, clean: 100, xp: 0, asleep: false,
      lastActive: now, groups: { talk: 0, make: 0, play: 0 }, seen: {},
      care: { day: '', xp: 0 }, count: { fed: 0, played: 0, cleaned: 0, wins: 0 }, lit: 0,
    };
  }

  // time passes: 10 minute steps from s.t to now
  function tick(s, now = Date.now()) {
    if (!s) return s;
    let t = Math.max(s.t || now, now - 45 * DAY);
    const stage = stageOf(s.xp);
    while (t < now) {
      const step = Math.min(10 * 60e3, now - t), h = step / H;
      t += step;
      if (stage === 0) { s.t = t; continue; } // an egg only waits
      const lonely = (t - (s.lastActive || t)) / H;
      s.food = clamp(s.food - (s.asleep ? 2 : 4) * h);
      s.clean = clamp(s.clean - 2.5 * h);
      s.energy = clamp(s.energy + (s.asleep ? 15 : -4) * h);
      let m = -2.5;
      if (s.food < 20) m -= 3;
      if (s.clean < 25) m -= 2;
      if (s.energy < 15) m -= 2;
      if (lonely > 24) m -= 2;
      if (s.asleep) m *= 0.4;
      s.mood = clamp(s.mood + m * h);
      if (!s.asleep && s.energy < 8) { s.asleep = true; s.auto = true; }
      if (s.asleep && s.energy >= 100) { s.asleep = false; s.auto = false; }
      s.t = t;
    }
    return s;
  }

  // what you did on the site since this device last told the pet. Only minutes of real use count (see ping.js):
  // +10 for the first minute in an app each day, then +1 a minute, up to 30 minutes an app a day.
  // award=false (signed in): xp comes from the account's hammi XP instead; this only keeps looks and mood.
  const NO_XP = new Set(['hub', 'wall', 'race', 'pets']);
  function absorb(s, now = Date.now(), award = true) {
    const log = store.get(LOG, { days: {} }), dev = device(), seen = (s.seen[dev] = s.seen[dev] || {});
    const gained = [];
    let total = 0;
    for (const [day, apps] of Object.entries(log.days || {})) {
      if (now - new Date(day + 'T12:00').getTime() > 10 * DAY) continue;
      const sd = (seen[day] = seen[day] || {});
      for (const [app, a] of Object.entries(apps)) {
        const was = sd[app] || { v: 0, m: 0 }, info = appInfo(app);
        sd[app] = { v: a.v || 0, m: a.m || 0 };
        if (NO_XP.has(app)) continue;
        let xp = 0, mood = 0;
        if ((a.m || 0) > 0 && !(was.m > 0)) { xp += 10; mood += 4; }
        const mins = Math.min(30, a.m || 0) - Math.min(30, was.m || 0);
        if (mins > 0) { xp += mins; mood += mins * 0.4; }
        if (!xp) continue;
        if (s.mood < 30) xp = Math.ceil(xp / 2); // a sad pet grows slower
        s.mood = clamp(s.mood + mood);
        s.groups[info[0]] = (s.groups[info[0]] || 0) + xp;
        if (award) total += xp;
        gained.push({ app, name: info[1], xp, day });
      }
    }
    for (const d of Object.keys(seen)) if (now - new Date(d + 'T12:00').getTime() > 12 * DAY) delete seen[d];
    if (log.last && log.last > (s.lastActive || 0)) s.lastActive = Math.min(log.last, now);
    if (total) s.xp += total;
    if (gained.length) s.at = now;
    return gained;
  }

  // signed in: the pet grows from the account's hammi XP earned since it was adopted (s.acct = last total seen)
  function absorbAccount(s, total) {
    if (typeof total !== 'number') return 0;
    if (s.acct == null || total < s.acct) { s.acct = total; s.at = Date.now(); return 0; }
    let d = total - s.acct;
    s.acct = total;
    if (!d) return 0;
    if (s.mood < 30) d = Math.ceil(d / 2);
    s.xp += d; s.at = Date.now();
    return d;
  }

  // the hatch: an egg cracks once someone has used the site a little
  const mood = (s) => s.mood > 70 ? 'happy' : s.mood > 40 ? 'fine' : s.mood > 15 ? 'meh' : 'sad';
  function status(s, now = Date.now()) {
    const st = stageOf(s.xp);
    if (st === 0) return { stage: st, mood: 'egg', faded: false, needs: [] };
    const faded = (now - (s.lastActive || now)) > 3 * DAY;
    const needs = [];
    if (s.food < 25) needs.push('hungry');
    if (s.clean < 35) needs.push('dusty');
    if (s.energy < 20 && !s.asleep) needs.push('tired');
    if (faded) needs.push('lonely');
    return { stage: st, mood: faded ? 'sad' : mood(s), faded, needs };
  }

  function traits(s) {
    const g = s.groups || {};
    return ['talk', 'make', 'play'].filter((k) => (g[k] || 0) > 0).sort((a, b) => (g[b] || 0) - (g[a] || 0));
  }

  /* ---------- drawing on a black LCD ---------- */
  const W = 48, HT = 30, FLOOR = 25;
  function screen(canvas) {
    const ctx = canvas.getContext('2d');
    let on = new Map();
    const api = {
      W, H: HT, FLOOR,
      clear() { on = new Map(); },
      px(x, y, c = 1) { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < W && y < HT) { if (c) on.set(y * W + x, c); else on.delete(y * W + x); } },
      get(x, y) { return on.get(y * W + x) || 0; },
      render(opts = {}) {
        const r = canvas.getBoundingClientRect(), dpr = Math.min(3, window.devicePixelRatio || 1);
        const cw = Math.max(1, Math.round(r.width * dpr)), ch = Math.max(1, Math.round(r.height * dpr));
        if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; }
        const p = Math.max(1, Math.floor(Math.min(cw / W, ch / HT))), ox = Math.floor((cw - p * W) / 2), oy = Math.floor((ch - p * HT) / 2);
        const gap = p >= 6 ? Math.max(1, Math.round(p * 0.14)) : 0;
        ctx.clearRect(0, 0, cw, ch);
        const css = getComputedStyle(canvas);
        const ink = css.getPropertyValue('--g-ink').trim() || '#e9e9e6', acc = css.getPropertyValue('--orange').trim() || '#ff5a1f';
        const off = 'rgba(255,255,255,.035)', dim = 'rgba(233,233,230,.38)';
        if (!opts.noGhost) { ctx.fillStyle = off; for (let y = 0; y < HT; y++) for (let x = 0; x < W; x++) ctx.fillRect(ox + x * p, oy + y * p, p - gap, p - gap); }
        for (const [i, c] of on) {
          ctx.fillStyle = c === 2 ? acc : c === 3 ? dim : (opts.faded ? dim : ink);
          ctx.fillRect(ox + (i % W) * p, oy + Math.floor(i / W) * p, p - gap, p - gap);
        }
      },
    };
    return api;
  }

  // body sizes per stage: [width, height] of a rounded key shape (egg: radii of an oval)
  const SIZE = [[4, 5], [9, 7], [13, 10], [17, 12], [17, 12]];
  // a: { s, st, frame, x, look (-1|0|1), mouthOpen, blink, wipe, shake, play }
  function drawPet(sc, a) {
    const s = a.s, st = a.st, stage = st.stage, f = a.frame || 0;
    const cx = a.x != null ? a.x : W / 2;
    for (let x = 2; x < W - 2; x += 2) sc.px(x, FLOOR + 1, 3); // the floor, dotted

    if (stage === 0) {
      const [rx, ry] = SIZE[0], cy = FLOOR - ry, sx = a.shake ? (f % 2 ? 1 : -1) : (f % 20 === 0 ? 1 : 0);
      blob(sc, cx + sx, cy, rx, ry, true);
      const p = Math.min(1, s.xp / STAGES[1].xp);
      if (p > 0.3) { sc.px(cx - 2 + sx, cy - 1); sc.px(cx - 1 + sx, cy); sc.px(cx + sx, cy - 1); }
      if (p > 0.65) { sc.px(cx + 1 + sx, cy); sc.px(cx + 2 + sx, cy - 1); }
      sc.px(cx + sx, cy + 2, 2);
      return;
    }

    const tr = traits(s), shown = tr.slice(0, stage >= 4 ? 3 : stage >= 3 ? 2 : stage >= 2 ? 1 : 0);
    const feet = shown.includes('play');
    const [w, h0] = SIZE[stage];
    const squash = !s.asleep && f % 12 >= 10 ? 1 : 0; // a slow breath: the top dips one pixel
    const h = h0 - squash - (s.asleep ? 1 : 0);
    const base = FLOOR - (feet ? 2 : 0), x0 = Math.round(cx - w / 2), y1 = base, y0 = base - h + 1;
    const r = stage === 1 ? 2 : 3;
    keyShape(sc, x0, y0, w, h, r, st.faded);
    const mid = x0 + Math.floor(w / 2);

    if (shown.includes('make')) { // a knob on a stalk
      sc.px(mid, y0 - 1); sc.px(mid, y0 - 2);
      for (const [dx, dy] of [[-1, -4], [0, -4], [-1, -3], [0, -3], [1, -4], [1, -3]].slice(0, stage >= 3 ? 6 : 4)) sc.px(mid + dx, y0 + dy, 2);
    }
    if (shown.includes('talk')) { // two ear pills
      for (const ex of [x0 + r, x0 + w - 1 - r]) { sc.px(ex, y0 - 1); sc.px(ex, y0 - 2); if (stage >= 3) sc.px(ex, y0 - 3); }
    }
    if (feet) {
      const step = !s.asleep && !a.play && a.walking && f % 4 < 2 ? 1 : 0;
      for (const fx of [x0 + 2, x0 + w - 4]) { sc.px(fx, y1 + 1); sc.px(fx + 1, y1 + 1); sc.px(fx + (fx < mid ? -step : step), y1 + 2); sc.px(fx + 1 + (fx < mid ? -step : step), y1 + 2); }
      const tx = x0 + w; sc.px(tx, y1 - 2); sc.px(tx + 1, y1 - 3); sc.px(tx + 1, y1 - 4);
    }
    if (stage >= 4) { sc.px(x0 + w - 3, y1 - 2, 2); } // elder: a lit LED on its corner

    // face
    const look = a.look || 0, big = stage >= 2;
    const ey = y0 + Math.max(2, Math.round(h * 0.35)), gap = big ? Math.round(w * 0.2) + 1 : 2;
    const eye = (ex, side) => {
      if (s.asleep || a.blink) { sc.px(ex - 1, ey + 1); sc.px(ex, ey + 1); if (big) sc.px(ex + 1, ey + 1); return; }
      if (st.mood === 'happy' && !a.play) { sc.px(ex - 1, ey + 1); sc.px(ex, ey); sc.px(ex + 1, ey + 1); return; }
      const lx = ex + look;
      sc.px(lx, ey); if (big) { sc.px(lx + 1, ey); sc.px(lx, ey + 1); sc.px(lx + 1, ey + 1); }
      if (st.mood === 'sad') { sc.px(side < 0 ? lx - 1 : lx + (big ? 2 : 1), ey - 1); }
    };
    const exL = mid - gap - (big ? 1 : 0), exR = mid + gap;
    eye(exL, -1); eye(exR, 1);
    const my = ey + (stage >= 3 ? 4 : big ? 3 : 2), mx = mid;
    if (a.mouthOpen) { sc.px(mx - 1, my); sc.px(mx, my); sc.px(mx + 1, my); sc.px(mx - 1, my + 1); sc.px(mx + 1, my + 1); sc.px(mx, my + 1, 0); }
    else if (s.asleep) { /* quiet */ }
    else if (st.mood === 'happy') { sc.px(mx - 2, my); sc.px(mx - 1, my + 1); sc.px(mx, my + 1); sc.px(mx + 1, my + 1); sc.px(mx + 2, my); }
    else if (st.mood === 'fine') { sc.px(mx - 1, my); sc.px(mx, my + 1); sc.px(mx + 1, my); }
    else if (st.mood === 'meh') { sc.px(mx - 1, my); sc.px(mx, my); sc.px(mx + 1, my); }
    else { sc.px(mx - 2, my + 1); sc.px(mx - 1, my); sc.px(mx, my); sc.px(mx + 1, my); sc.px(mx + 2, my + 1); }

    if (s.asleep) { // z
      const zx = x0 + w + 2, zy = y0 - 4 - (Math.floor(f / 6) % 3);
      if (zx < W - 3) { sc.px(zx, zy, 3); sc.px(zx + 1, zy, 3); sc.px(zx + 2, zy, 3); sc.px(zx + 1, zy + 1, 3); sc.px(zx, zy + 2, 3); sc.px(zx + 1, zy + 2, 3); sc.px(zx + 2, zy + 2, 3); }
    }
    // dust on the floor
    const dust = Math.floor((100 - s.clean) / 22), spots = [38, 7, 43, 3, 33];
    for (let i = 0; i < Math.min(dust, spots.length); i++) {
      const x = spots[i];
      if (a.wipe != null && x < a.wipe) continue;
      if (Math.abs(x - cx) < w / 2 + 2) continue;
      sc.px(x, FLOOR, 3); sc.px(x + 1, FLOOR, 3); sc.px(x + 1, FLOOR - 1, 3); sc.px(x + 2, FLOOR, 3);
    }
  }

  // a rounded key outline, corners cut on a small circle
  function keyShape(sc, x0, y0, w, h, r, faded) {
    const cut = r === 2 ? [1, 0] : [2, 1, 0];
    const dot = (x, y) => { if (faded && (x + y) % 2) return; sc.px(x, y); };
    for (let y = 0; y < h; y++) {
      const i = y < cut.length ? cut[y] : (h - 1 - y < cut.length ? cut[h - 1 - y] : 0);
      if (y === 0 || y === h - 1) { for (let x = i; x < w - i; x++) dot(x0 + x, y0 + y); continue; }
      dot(x0 + i, y0 + y); dot(x0 + w - 1 - i, y0 + y);
      // fill the stair between corner rows
      const pi = (y - 1 < cut.length) ? cut[y - 1] : (h - y < cut.length ? cut[h - y] : 0);
      if (pi > i + 1) for (let k = i + 1; k < pi; k++) { dot(x0 + k, y0 + y); dot(x0 + w - 1 - k, y0 + y); }
    }
  }

  // an outline blob: pixels inside the ellipse with a neighbour outside
  function blob(sc, cx, cy, rx, ry, egg) {
    const inside = (x, y) => { const dx = (x - cx) / (rx + 0.35), dy = (y - cy) / (ry + 0.35); const k = egg && y < cy ? 1.18 : 1; return dx * dx * k + dy * dy <= 1; };
    for (let y = cy - ry - 1; y <= cy + ry + 1; y++) for (let x = cx - rx - 2; x <= cx + rx + 2; x++) {
      if (!inside(x, y)) continue;
      if (!inside(x - 1, y) || !inside(x + 1, y) || !inside(x, y - 1) || !inside(x, y + 1)) {
        sc.px(x, y);
      }
    }
  }

  function load() { return store.get(KEY, null); }
  function save(s) { store.set(KEY, s); }

  window.HammiPetCore = { W, HT, FLOOR, APPS, appInfo, STAGES, stageOf, create, tick, absorb, absorbAccount, status, traits, screen, drawPet, load, save, store, dayKey, device, KEY, LOG, DAY, H };
})();
