/* HP-1 Hammi Pets: tells your pet you were here. Add to any hammi.ca page:
 *   <script src="/pets/ping.js" data-app="crossword" defer></script>
 * It counts one visit per app per day and the minutes you spend with the page open and in use.
 * Only kept in this browser (localStorage "hp1-log"); /pets/ reads it and turns it into growth. */
(() => {
  'use strict';
  const me = document.currentScript;
  const app = ((me && me.dataset.app) || location.pathname.split('/')[1] || 'hub').toLowerCase().slice(0, 24);
  const KEY = 'hp1-log';
  const day = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  function bump(name, visit, mins) {
    let log;
    try { log = JSON.parse(localStorage.getItem(KEY) || 'null') || { days: {} }; } catch (e) { log = { days: {} }; }
    if (!log.days || typeof log.days !== 'object') log.days = {};
    const d = day(), box = (log.days[d] = log.days[d] || {}), a = (box[name] = box[name] || { v: 0, m: 0 });
    if (visit) a.v += 1;
    if (mins) a.m = Math.min(600, a.m + mins);
    log.last = Date.now();
    // keep two weeks
    const keys = Object.keys(log.days).sort();
    while (keys.length > 14) delete log.days[keys.shift()];
    try { localStorage.setItem(KEY, JSON.stringify(log)); } catch (e) { /* full or blocked */ }
  }
  if (app !== 'pets') bump(app, true, 0);
  // a minute counts when the page is visible and you touched it in the last two minutes
  let touched = Date.now();
  for (const ev of ['pointerdown', 'keydown', 'wheel', 'touchstart']) addEventListener(ev, () => { touched = Date.now(); }, { passive: true, capture: true });
  if (app !== 'pets' && app !== 'hub') setInterval(() => { if (document.visibilityState === 'visible' && Date.now() - touched < 120e3) bump(app, false, 1); }, 60e3);
  window.HammiPetPing = (name) => bump(String(name).toLowerCase().slice(0, 24), true, 0);
})();
