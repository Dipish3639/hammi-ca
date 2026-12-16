// hammi.ca saves: small per-account storage for the site's games and tools (first user: CW-1 crossword).
// Who you are comes from the accounts server (cookie hammi_session -> /internal/whoami); this server
// never sees a password. No dependencies: Node 18 or newer.
'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = Number(process.env.PORT || 3240);
const HOST = process.env.HOST || '127.0.0.1';
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, 'data');
const ACCOUNTS_URL = (process.env.ACCOUNTS_URL || 'http://127.0.0.1:3220').replace(/\/+$/, '');
const ACCOUNTS_KEY_FILE = process.env.ACCOUNTS_KEY_FILE || '/root/accounts/data/.internal-key';
const ORIGINS = new Set(['https://hammi.ca', 'https://www.hammi.ca', ...(process.env.EXTRA_ORIGINS || '').split(',').map((s) => s.trim()).filter(Boolean)]);
// Which apps may store things, and how much each may keep per account.
const APPS = { cw1: { maxKeys: 400, maxBytes: 16384 } };

let ACCOUNTS_KEY = process.env.ACCOUNTS_KEY || '';
try { if (!ACCOUNTS_KEY) ACCOUNTS_KEY = fs.readFileSync(ACCOUNTS_KEY_FILE, 'utf8').trim(); } catch (e) { /* below */ }
if (!ACCOUNTS_KEY) { console.error('No accounts key: set ACCOUNTS_KEY or ACCOUNTS_KEY_FILE.'); process.exit(1); }

fs.mkdirSync(DATA_DIR, { recursive: true, mode: 0o700 });

// ---- storage: one JSON file per account, written atomically ----
const cache = new Map(); // id -> { doc, timer }
const fileOf = (id) => path.join(DATA_DIR, id.replace(/[^A-Za-z0-9_-]/g, '_') + '.json');
function docOf(id) {
  let c = cache.get(id);
  if (!c) {
    let doc = {};
    try { doc = JSON.parse(fs.readFileSync(fileOf(id), 'utf8')); } catch (e) { /* new */ }
    c = { doc, timer: null }; cache.set(id, c);
  }
  return c;
}
function writeNow(id) {
  const c = cache.get(id); if (!c) return;
  clearTimeout(c.timer); c.timer = null;
  const f = fileOf(id), tmp = f + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(c.doc), { mode: 0o600 });
  fs.renameSync(tmp, f);
}
function writeSoon(id) { const c = cache.get(id); if (!c.timer) c.timer = setTimeout(() => { try { writeNow(id); } catch (e) { console.error('write failed', e.message); } }, 600); }
function flushAll() { for (const id of cache.keys()) { try { writeNow(id); } catch (e) { /* keep going */ } } }
for (const sig of ['SIGINT', 'SIGTERM']) process.on(sig, () => { flushAll(); process.exit(0); });
setInterval(() => { for (const [id, c] of cache) if (!c.timer && cache.size > 500) cache.delete(id); }, 60000).unref();

// ---- who is this ----
const who = new Map(); // cookie -> { account, until }
async function account(req) {
  const cookie = req.headers.cookie || '';
  if (!/(^|;\s*)hammi_session=/.test(cookie)) return null;
  const hit = who.get(cookie);
  if (hit && hit.until > Date.now()) return hit.account;
  try {
    const r = await fetch(ACCOUNTS_URL + '/internal/whoami', { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-internal-key': ACCOUNTS_KEY }, body: JSON.stringify({ cookie }), signal: AbortSignal.timeout(4000) });
    const d = await r.json();
    const a = r.ok && d && d.account ? d.account : null;
    if (who.size > 2000) who.clear();
    who.set(cookie, { account: a, until: Date.now() + 60000 });
    return a;
  } catch (e) { throw Object.assign(new Error('accounts_down'), { code: 503 }); }
}
const idOf = (a) => String(a.id || a.username);

// ---- rate limit per address ----
const hits = new Map();
function limited(ip) {
  const now = Date.now(), h = hits.get(ip) || { n: 0, t: now };
  if (now - h.t > 60000) { h.n = 0; h.t = now; }
  h.n++; hits.set(ip, h);
  if (hits.size > 5000) hits.clear();
  return h.n > 240;
}

function send(res, code, body) {
  res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
  res.end(JSON.stringify(body));
}
function readJson(req, max) {
  return new Promise((ok, bad) => {
    let size = 0; const parts = [];
    req.on('data', (c) => { size += c.length; if (size > max) { bad(Object.assign(new Error('too_big'), { code: 413 })); req.destroy(); } else parts.push(c); });
    req.on('end', () => { try { ok(JSON.parse(Buffer.concat(parts).toString('utf8') || '{}')); } catch (e) { bad(Object.assign(new Error('bad_json'), { code: 400 })); } });
    req.on('error', bad);
  });
}
const KEY_RE = /^[A-Za-z0-9_.:-]{1,64}$/;
const BAD_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x');
  const origin = req.headers.origin;
  try {
    if (url.pathname === '/health') return send(res, 200, { ok: true });
    if (origin && ORIGINS.has(origin)) {
      res.setHeader('Access-Control-Allow-Origin', origin);
      res.setHeader('Access-Control-Allow-Credentials', 'true');
      res.setHeader('Access-Control-Allow-Methods', 'GET, PUT, OPTIONS');
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
      res.setHeader('Access-Control-Max-Age', '600');
    }
    res.setHeader('Vary', 'Origin');
    if (req.method === 'OPTIONS') { res.writeHead(204); return res.end(); }
    const ip = req.headers['cf-connecting-ip'] || req.socket.remoteAddress || '';
    if (limited(ip)) return send(res, 429, { error: 'slow_down' });

    // /api/<app>            GET: every key with its time (and data when ?data=1)
    // /api/<app>/<key>      GET: one value   PUT {data, at}: store it (newer "at" wins)
    const m = url.pathname.match(/^\/api\/([a-z0-9]{1,16})(?:\/([^/]+))?$/);
    if (!m || !Object.hasOwn(APPS, m[1])) return send(res, 404, { error: 'not_found' });
    const app = m[1], cfg = APPS[app], key = m[2] ? decodeURIComponent(m[2]) : null;
    if (key !== null && (!KEY_RE.test(key) || BAD_KEYS.has(key))) return send(res, 400, { error: 'bad_key' });
    if (req.method !== 'GET' && req.method !== 'PUT') return send(res, 405, { error: 'method' });
    if (req.method === 'PUT') {
      if (!origin || !ORIGINS.has(origin)) return send(res, 403, { error: 'origin' });
      if (!/^application\/json/.test(req.headers['content-type'] || '')) return send(res, 415, { error: 'json_only' });
      if (key === null) return send(res, 400, { error: 'no_key' });
    }
    const a = await account(req);
    if (!a) return send(res, 401, { error: 'signed_out' });
    const id = idOf(a), c = docOf(id);
    if (!Object.hasOwn(c.doc, app)) c.doc[app] = Object.create(null);
    const box = c.doc[app];

    if (req.method === 'GET' && key === null) {
      const withData = url.searchParams.get('data') === '1';
      const out = {};
      for (const [k, v] of Object.entries(box)) out[k] = withData ? v : { at: v.at };
      return send(res, 200, { user: a.username, items: out });
    }
    if (req.method === 'GET') return send(res, 200, { user: a.username, item: Object.hasOwn(box, key) ? box[key] : null });

    const b = await readJson(req, cfg.maxBytes + 512);
    const at = Number(b.at);
    if (!Number.isFinite(at) || at <= 0) return send(res, 400, { error: 'bad_at' });
    const data = JSON.stringify(b.data === undefined ? null : b.data);
    if (data.length > cfg.maxBytes) return send(res, 413, { error: 'too_big' });
    const old = Object.hasOwn(box, key) ? box[key] : null;
    if (old && old.at > at) return send(res, 409, { error: 'older', item: old });
    box[key] = { at: Math.min(at, Date.now() + 60000), data: JSON.parse(data) };
    const keys = Object.keys(box);
    if (keys.length > cfg.maxKeys) keys.sort((x, y) => box[x].at - box[y].at).slice(0, keys.length - cfg.maxKeys).forEach((k) => { delete box[k]; });
    writeSoon(id);
    return send(res, 200, { ok: true, at: box[key].at });
  } catch (e) {
    const code = e.code && Number.isInteger(e.code) ? e.code : 500;
    if (code === 500) console.error('error', req.method, url.pathname, e.message);
    return send(res, code, { error: e.message || 'error' });
  }
});
server.listen(PORT, HOST, () => console.log('hammi saves on', HOST + ':' + PORT));
