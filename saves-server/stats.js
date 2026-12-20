/* hammi.ca traffic stats: how many people came to hammi.ca each day, and who, when they were signed in.
 * Loaded by server.js:  const stats = require('./stats');  and routed before the generic /api/<app> route:
 *   if (url.pathname === '/api/stats' || url.pathname.startsWith('/api/stats/')) return await stats.route(req, res, url, origin, { account, send, readJson, ORIGINS });
 *
 * POST /api/stats/hit {app, ref}  one page view, sent by /pets/ping.js on every hammi.ca page.
 *        A visitor is a hash of (address + browser + a salt that changes every day), so nobody can be
 *        followed from one day to the next and no address is stored. Signed-in people are stored by name.
 * GET  /api/stats?days=30&me=0    owner only: days, and the detail of ?day=YYYY-MM-DD (default today).
 *        me=0 leaves the owner's own signed-in visits out.
 * GET  /api/stats/public           anyone: visitors today, yesterday and the last 14 days, as counts only
 *        (no names), without the owner. For the Android widget.
 * Days follow STATS_TZ (default America/Toronto). Data: DATA_DIR/stats/<day>.json, kept STATS_KEEP_DAYS (120). */
'use strict';
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, 'data');
const DIR = path.join(DATA_DIR, 'stats');
const TZ = process.env.STATS_TZ || 'America/Toronto';
const KEEP = Number(process.env.STATS_KEEP_DAYS || 120);
const MAX_VISITORS = 20000, MAX_KEYS = 200;
const BOT = /bot|crawl|spider|slurp|headless|lighthouse|preview|facebookexternalhit|embedly|monitor|curl|wget|python|node-fetch/i;
fs.mkdirSync(DIR, { recursive: true, mode: 0o700 });

const fmt = new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' });
const hourFmt = new Intl.DateTimeFormat('en-GB', { timeZone: TZ, hour: '2-digit', hourCycle: 'h23' });
const dayOf = (t = Date.now()) => fmt.format(new Date(t));
const DAY_RE = /^\d{4}-\d{2}-\d{2}$/;
const isOwner = (a) => !!a && (a.owner === true || String(a.username || '').toLowerCase() === 'dipish');

// ---- one file per day, the current one kept in memory ----
const days = new Map(); // day -> { doc, dirty }
const fileOf = (d) => path.join(DIR, d + '.json');
function load(d) {
  let c = days.get(d);
  if (c) return c;
  let doc = null;
  try { doc = JSON.parse(fs.readFileSync(fileOf(d), 'utf8')); } catch (e) { /* none yet */ }
  if (!doc || typeof doc !== 'object') doc = { day: d, views: 0, visitors: {} };
  if (!doc.salt) doc.salt = crypto.randomBytes(16).toString('hex');
  c = { doc, dirty: false };
  days.set(d, c);
  if (days.size > 6) for (const k of days.keys()) { if (k !== d && !days.get(k).dirty) { days.delete(k); break; } }
  return c;
}
function writeDay(d) {
  const c = days.get(d); if (!c || !c.dirty) return;
  const tmp = fileOf(d) + '.tmp' + process.pid;
  fs.writeFileSync(tmp, JSON.stringify(c.doc), { mode: 0o600 });
  fs.renameSync(tmp, fileOf(d));
  c.dirty = false;
}
function flush() { for (const d of days.keys()) { try { writeDay(d); } catch (e) { console.error('stats write failed', e.message); } } }
setInterval(flush, 5000).unref();
for (const sig of ['SIGINT', 'SIGTERM']) process.on(sig, flush);
// old days go
function sweep() {
  const cut = dayOf(Date.now() - KEEP * 864e5);
  try { for (const f of fs.readdirSync(DIR)) if (/^\d{4}-\d{2}-\d{2}\.json$/.test(f) && f.slice(0, 10) < cut) fs.unlinkSync(path.join(DIR, f)); } catch (e) { /* fine */ }
}
sweep(); setInterval(sweep, 6 * 3600e3).unref();

const clip = (s, n) => String(s == null ? '' : s).replace(/[\u0000-\u001f]/g, '').slice(0, n);
function refHost(ref) {
  try { const u = new URL(String(ref)); if (!/^https?:$/.test(u.protocol)) return ''; const h = u.hostname.replace(/^www\./, '').toLowerCase(); return /(^|\.)hammi\.ca$/.test(h) ? '' : h.slice(0, 80); } catch (e) { return ''; }
}
function device(ua) {
  if (/iPad|Tablet|Android(?!.*Mobile)/i.test(ua)) return 'tablet';
  if (/Mobi|iPhone|Android/i.test(ua)) return 'phone';
  return 'computer';
}
const bump = (o, k, n = 1) => { if (!k) return; if (!Object.hasOwn(o, k) && Object.keys(o).length >= MAX_KEYS) k = 'other'; o[k] = (o[k] || 0) + n; };

async function hit(req, res, origin, h) {
  if (req.method !== 'POST') return h.send(res, 405, { error: 'method' });
  if (!origin || !h.ORIGINS.has(origin)) return h.send(res, 403, { error: 'origin' });
  const b = await h.readJson(req, 2048);
  const ua = String(req.headers['user-agent'] || '');
  if (!ua || BOT.test(ua)) return h.send(res, 200, { ok: true, counted: false });
  let a = null;
  try { a = await h.account(req); } catch (e) { /* accounts down: count as a guest */ }
  const now = Date.now(), d = dayOf(now), c = load(d), doc = c.doc;
  const ip = String(req.headers['cf-connecting-ip'] || req.socket.remoteAddress || '');
  const anon = crypto.createHash('sha256').update(doc.salt + '|' + ip + '|' + ua).digest('hex').slice(0, 16);
  const user = a && a.username ? String(a.username).toLowerCase() : null;
  const id = user ? 'u:' + user : 'a:' + anon;
  let v = doc.visitors[id];
  if (!v) {
    if (Object.keys(doc.visitors).length >= MAX_VISITORS) return h.send(res, 200, { ok: true, counted: false });
    v = doc.visitors[id] = { f: now, l: now, n: 0, apps: {}, dev: device(ua), cc: clip(req.headers['cf-ipcountry'], 2).toUpperCase() };
    if (user) { v.u = user; v.name = clip(a.display_name || a.displayName || a.name || '', 40); if (isOwner(a)) v.own = true; }
    // the same browser was a guest earlier today and has now signed in: fold the guest into the person
    const was = doc.visitors['a:' + anon];
    if (user && was) { v.f = was.f; v.n = was.n; for (const [k, n] of Object.entries(was.apps)) bump(v.apps, k, n); v.ref = was.ref; delete doc.visitors['a:' + anon]; }
  }
  const app = clip(b.app, 24).toLowerCase().replace(/[^a-z0-9_-]/g, '') || 'hub';
  v.l = now; v.n += 1; bump(v.apps, app);
  const r = refHost(b.ref); if (r && !v.ref) v.ref = r;
  doc.views += 1;
  doc.hours = doc.hours || new Array(24).fill(0); doc.hours[Number(hourFmt.format(new Date(now))) % 24] += 1;
  c.dirty = true;
  return h.send(res, 200, { ok: true, counted: true });
}

function summary(doc, withMe) {
  let visitors = 0, views = 0, signed = 0;
  for (const v of Object.values(doc.visitors || {})) { if (v.own && !withMe) continue; visitors++; views += v.n; if (v.u) signed++; }
  return { day: doc.day, visitors, views, signedIn: signed };
}
function readDay(d) {
  if (days.has(d)) return days.get(d).doc;
  try { return JSON.parse(fs.readFileSync(fileOf(d), 'utf8')); } catch (e) { return { day: d, views: 0, visitors: {} }; }
}
function lastDays(n) { const out = []; for (let i = n - 1; i >= 0; i--) out.push(dayOf(Date.now() - i * 864e5)); return [...new Set(out)]; }

function detail(doc, withMe) {
  const apps = {}, refs = {}, countries = {}, devices = {}, people = [];
  for (const v of Object.values(doc.visitors || {})) {
    if (v.own && !withMe) continue;
    for (const [k, n] of Object.entries(v.apps || {})) bump(apps, k, n);
    if (v.ref) bump(refs, v.ref); bump(countries, v.cc || '??'); bump(devices, v.dev || 'computer');
    if (v.u) people.push({ user: v.u, name: v.name || '', owner: !!v.own, first: v.f, last: v.l, views: v.n, apps: v.apps, device: v.dev, country: v.cc || '' });
  }
  people.sort((x, y) => y.last - x.last);
  return { ...summary(doc, withMe), hours: doc.hours || new Array(24).fill(0), apps, refs, countries, devices, people };
}

let pubCache = { at: 0, body: null };
async function route(req, res, url, origin, h) {
  const sub = url.pathname.replace(/^\/api\/stats\/?/, '');
  if (sub === 'hit') return hit(req, res, origin, h);
  if (sub === 'public') {
    if (req.method !== 'GET') return h.send(res, 405, { error: 'method' });
    res.setHeader('Access-Control-Allow-Origin', '*');
    if (Date.now() - pubCache.at > 60e3) {
      const list = lastDays(14).map((d) => { const s = summary(readDay(d), false); return { day: d, visitors: s.visitors, views: s.views }; });
      const today = list[list.length - 1], yesterday = list[list.length - 2] || { visitors: 0, views: 0 };
      pubCache = { at: Date.now(), body: { site: 'hammi.ca', tz: TZ, today, yesterday, days: list, at: Date.now() } };
    }
    return h.send(res, 200, pubCache.body);
  }
  if (sub !== '') return h.send(res, 404, { error: 'not_found' });
  if (req.method !== 'GET') return h.send(res, 405, { error: 'method' });
  const a = await h.account(req);
  if (!a) return h.send(res, 401, { error: 'signed_out' });
  if (!isOwner(a)) return h.send(res, 403, { error: 'owner_only' });
  const n = Math.max(1, Math.min(KEEP, Number(url.searchParams.get('days')) || 30));
  const withMe = url.searchParams.get('me') === '1';
  const pick = url.searchParams.get('day');
  const d = pick && DAY_RE.test(pick) ? pick : dayOf();
  const list = lastDays(n).map((x) => summary(readDay(x), withMe));
  // everyone signed in over the period
  const who = {};
  for (const x of lastDays(n)) for (const v of Object.values(readDay(x).visitors || {})) {
    if (!v.u || (v.own && !withMe)) continue;
    const w = who[v.u] || (who[v.u] = { user: v.u, name: v.name || '', days: 0, views: 0, last: 0 });
    w.days++; w.views += v.n; if (v.l > w.last) { w.last = v.l; if (v.name) w.name = v.name; }
  }
  return h.send(res, 200, { tz: TZ, today: dayOf(), days: list, day: detail(readDay(d), withMe), people: Object.values(who).sort((x, y) => y.last - x.last) });
}

module.exports = { route };
