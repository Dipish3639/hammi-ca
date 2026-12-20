/* hammi XP + HP-1 pets: notices when you are actually using a hammi.ca app. Add to any hammi.ca page:
 *   <script src="/pets/ping.js?v=3" data-app="crossword" defer></script>
 * A minute only counts when this tab is the one in front (visible and focused) AND you used it during that
 * minute: input in at least two of its four 15 second parts, and a click, key, scroll or tap in the last
 * three minutes. Leaving a tab open earns nothing, and two open tabs earn no more than one.
 * Each counted minute goes to localStorage "hp1-log" (for the pet) and, when signed in, to your hammi.ca
 * account's hammi XP (saves.hammi.ca/api/xp/beat, which also caps it per app and per day). */
(() => {
  'use strict';
  const me = document.currentScript;
  const app = ((me && me.dataset.app) || location.pathname.split('/')[1] || 'hub').toLowerCase().slice(0, 24);
  const KEY = 'hp1-log';
  let SAVES = 'https://saves.hammi.ca';
  try { const q = new URLSearchParams(location.search).get('saves'); if (q && /^(localhost|127\.0\.0\.1)$/.test(location.hostname)) SAVES = q.replace(/\/+$/, ''); } catch (e) { /* fine */ }
  const day = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  function bump(name, visit, mins) {
    let log;
    try { log = JSON.parse(localStorage.getItem(KEY) || 'null') || { days: {} }; } catch (e) { log = { days: {} }; }
    if (!log.days || typeof log.days !== 'object') log.days = {};
    const d = day(), box = (log.days[d] = log.days[d] || {}), a = (box[name] = box[name] || { v: 0, m: 0 });
    if (visit) a.v += 1;
    if (mins) a.m = Math.min(600, a.m + mins);
    log.last = Date.now();
    const keys = Object.keys(log.days).sort();
    while (keys.length > 14) delete log.days[keys.shift()];
    try { localStorage.setItem(KEY, JSON.stringify(log)); } catch (e) { /* full or blocked */ }
  }
  if (app !== 'pets') bump(app, true, 0);
  // site traffic stats (owner page hammi.ca/stats/): one page view; no address is stored, signed-in people by name
  if (/(^|\.)hammi\.ca$/.test(location.hostname)) {
    try { fetch(SAVES + '/api/stats/hit', { method: 'POST', credentials: 'include', keepalive: true, cache: 'no-store', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ app, ref: document.referrer || '' }) }).catch(() => {}); } catch (e) { /* fine */ }
  }
  if (app === 'hub') { window.HammiPetPing = () => bump('hub', false, 0); return; }

  // what you did, in 15 second parts
  const SLICE = 15e3, parts = new Set();
  let hard = 0, lastMove = 0;
  const slice = () => Math.floor(Date.now() / SLICE);
  const real = () => { hard = Date.now(); parts.add(slice()); };
  for (const ev of ['pointerdown', 'keydown', 'wheel', 'touchstart']) addEventListener(ev, real, { passive: true, capture: true });
  addEventListener('pointermove', () => { const t = Date.now(); if (t - lastMove > 2000) { lastMove = t; parts.add(slice()); } }, { passive: true, capture: true });

  let signedOut = false, busy = false;
  async function beat() {
    if (signedOut || busy) return;
    busy = true;
    try {
      const r = await fetch(SAVES + '/api/xp/beat', { method: 'POST', credentials: 'include', cache: 'no-store', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ app }) });
      if (r.status === 401) signedOut = true;
      else if (r.ok) {
        const d = await r.json().catch(() => null);
        if (d && typeof d.total === 'number') {
          try { localStorage.setItem('hammi-xp', JSON.stringify({ user: d.user, total: d.total, level: d.level, at: Date.now() })); } catch (e) { /* fine */ }
          dispatchEvent(new CustomEvent('hammi-xp', { detail: d }));
        }
      }
    } catch (e) { /* offline: the local minute still counts for the pet */ }
    busy = false;
  }
  setInterval(() => {
    const now = slice();
    let n = 0; for (const p of parts) { if (p > now - 4) n++; else parts.delete(p); }
    const used = document.visibilityState === 'visible' && document.hasFocus() && n >= 2 && Date.now() - hard < 180e3;
    if (!used) return;
    bump(app, false, 1);
    beat();
  }, 60e3);
  window.HammiPetPing = (name) => bump(String(name).toLowerCase().slice(0, 24), true, 0);
})();
