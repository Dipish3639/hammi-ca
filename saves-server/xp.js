/* hammi XP: account-wide experience points for hammi.ca, earned only by actually using the site.
 * Loaded by server.js:  const xp = require('./xp');  and routed before the generic /api/<app> route:
 *   if (url.pathname === '/api/xp' || url.pathname.startsWith('/api/xp/')) return await xp.route(req, res, url, origin, { account, send, readJson, ORIGINS });
 *
 * POST /api/xp/beat {app}   one active minute in an app (the page checks you were really using it).
 *                           Counted at most once per 50 s per account, whatever app or tab sends it,
 *                           so several open tabs earn no more than one. First active minute of an app
 *                           each day: +10. Then +1 a minute, up to 30 minutes an app a day. 200 a day at most.
 * GET  /api/xp              your total, level and today (signed in).
 * GET  /api/xp/u/<name>     anyone's total and level (public, for profiles).
 * Data: DATA_DIR/xp.json. Days are UTC. */
'use strict';
const fs = require('fs');
const path = require('path');

const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, 'data');
const FILE = path.join(DATA_DIR, 'xp.json');
const APPS = new Set(['chat', 'guestbook', 'account', 'wiki', 'plotter', 'pm-1', 'loopsprout', 'bu-1', 'studio', 'pcb', 'vibed-slots', 'sy-1', 'synth',
  'orbit-climb', 'loose-thread', 'swipe', 'long-floor', 'crossword', 'pets', ...(process.env.XP_APPS || '').split(',').map((s) => s.trim()).filter(Boolean)]);
const GAP = Number(process.env.XP_GAP_MS || 50e3), VISIT = 10, PER_APP = 30, PER_DAY = 200;

let db = { users: {} };
try { db = JSON.parse(fs.readFileSync(FILE, 'utf8')); if (!db.users) db.users = {}; } catch (e) { /* new */ }
let timer = 0;
function writeNow() {
  clearTimeout(timer); timer = 0;
  fs.mkdirSync(DATA_DIR, { recursive: true, mode: 0o700 });
  const tmp = FILE + '.tmp' + process.pid;
  fs.writeFileSync(tmp, JSON.stringify(db), { mode: 0o600 });
  fs.renameSync(tmp, FILE);
}
const writeSoon = () => { if (!timer) timer = setTimeout(() => { try { writeNow(); } catch (e) { console.error('xp write failed', e.message); } }, 1500); };
for (const sig of ['SIGINT', 'SIGTERM']) process.on(sig, () => { try { if (timer) writeNow(); } catch (e) { /* exiting */ } });

const level = (t) => Math.floor(Math.sqrt(Math.max(0, t) / 25)) + 1;
const nextAt = (l) => 25 * l * l; // total needed for level l + 1
const day = () => new Date().toISOString().slice(0, 10);
function userOf(a) {
  const id = String(a.id || a.username);
  const u = db.users[id] || (db.users[id] = { user: '', total: 0, last: 0, days: {} });
  u.user = String(a.username || '').toLowerCase();
  return u;
}
function today(u) {
  const d = day();
  for (const k of Object.keys(u.days)) if (k !== d) delete u.days[k]; // only today is kept; the total stays
  return (u.days[d] = u.days[d] || { sum: 0, apps: {} });
}
const view = (u) => ({ user: u.user, total: u.total, level: level(u.total), next: nextAt(level(u.total)), today: today(u) });

async function route(req, res, url, origin, h) {
  const m = url.pathname.match(/^\/api\/xp(?:\/(beat|u)(?:\/([^/]+))?)?$/);
  if (!m) return h.send(res, 404, { error: 'not_found' });
  if (m[1] === 'u') {
    if (req.method !== 'GET' || !m[2]) return h.send(res, 405, { error: 'method' });
    const name = decodeURIComponent(m[2]).toLowerCase();
    const u = Object.values(db.users).find((x) => x.user === name);
    return h.send(res, 200, { user: name, total: u ? u.total : 0, level: level(u ? u.total : 0) });
  }
  const a = await h.account(req);
  if (!a) return h.send(res, 401, { error: 'signed_out' });
  const u = userOf(a);
  if (!m[1]) { if (req.method !== 'GET') return h.send(res, 405, { error: 'method' }); return h.send(res, 200, view(u)); }
  // a beat
  if (req.method !== 'POST') return h.send(res, 405, { error: 'method' });
  if (!origin || !h.ORIGINS.has(origin)) return h.send(res, 403, { error: 'origin' });
  if (!/^application\/json/.test(req.headers['content-type'] || '')) return h.send(res, 415, { error: 'json_only' });
  const b = await h.readJson(req, 512);
  const app = String(b.app || '').toLowerCase();
  if (!APPS.has(app)) return h.send(res, 400, { error: 'unknown_app' });
  const now = Date.now();
  if (now - u.last < GAP) return h.send(res, 200, { ok: true, got: 0, why: 'too_soon', ...view(u) });
  u.last = now;
  const t = today(u), ap = (t.apps[app] = t.apps[app] || { m: 0 });
  let got = 0;
  if (ap.m === 0) got += VISIT;
  if (ap.m < PER_APP) got += 1;
  ap.m += 1;
  got = Math.max(0, Math.min(got, PER_DAY - t.sum));
  t.sum += got; u.total += got;
  writeSoon();
  return h.send(res, 200, { ok: true, got, ...view(u) });
}

module.exports = { route, level };
