// hammi.ca saves: per-account storage for the site's games and tools (CW-1 crossword, ST-1 studio songs).
// Who you are comes from the accounts server (cookie hammi_session -> /internal/whoami); this server
// never sees a password. No dependencies: Node 18 or newer.
'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');
const xp = require('./xp');
const stats = require('./stats');

const PORT = Number(process.env.PORT || 3240);
const HOST = process.env.HOST || '127.0.0.1';
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, 'data');
const ACCOUNTS_URL = (process.env.ACCOUNTS_URL || 'http://127.0.0.1:3220').replace(/\/+$/, '');
const ACCOUNTS_KEY_FILE = process.env.ACCOUNTS_KEY_FILE || '/root/accounts/data/.internal-key';
const ORIGINS = new Set(['https://hammi.ca', 'https://www.hammi.ca', ...(process.env.EXTRA_ORIGINS || '').split(',').map((s) => s.trim()).filter(Boolean)]);
// Which apps may store things, and how much each may keep per account.
const APPS = { hp1: { maxKeys: 8, maxBytes: 16384 }, cw1: { maxKeys: 400, maxBytes: 16384 } };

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
function readRaw(req, max) {
  return new Promise((ok, bad) => {
    let size = 0; const parts = [];
    req.on('data', (c) => { size += c.length; if (size > max) { bad(Object.assign(new Error('too_big'), { code: 413 })); req.destroy(); } else parts.push(c); });
    req.on('end', () => ok(Buffer.concat(parts)));
    req.on('error', bad);
  });
}
const KEY_RE = /^[A-Za-z0-9_.:-]{1,64}$/;

// ---- ST-1 studio: songs (JSON) and their recordings (FLAC), as files per account ----
// DATA_DIR/st1/<account>/index.json  songs/<id>.json  audio/<id>.flac
const MB = 1024 * 1024;
const ST1 = { maxSongs: 300, maxSong: 4 * MB, maxAudio: 80 * MB, quota: Number(process.env.ST1_QUOTA_MB || 1024) * MB, ownerQuota: Number(process.env.ST1_OWNER_QUOTA_MB || 8192) * MB, grace: Number(process.env.ST1_GRACE_MS || 30 * 60000) };
const ST1_ID = /^[A-Za-z0-9_-]{1,40}$/;
const st1Cache = new Map(); // account id -> { dir, idx: { songs: {}, audio: {} } }
function st1(aid) {
  let c = st1Cache.get(aid); if (c) return c;
  const dir = path.join(DATA_DIR, 'st1', aid.replace(/[^A-Za-z0-9_-]/g, '_'));
  let idx = { songs: {}, audio: {} };
  try { idx = JSON.parse(fs.readFileSync(path.join(dir, 'index.json'), 'utf8')); } catch (e) { /* new */ }
  idx.songs = Object.assign(Object.create(null), idx.songs); idx.audio = Object.assign(Object.create(null), idx.audio);
  c = { dir, idx }; st1Cache.set(aid, c); if (st1Cache.size > 300) st1Cache.delete(st1Cache.keys().next().value);
  return c;
}
function atomic(file, buf) { fs.mkdirSync(path.dirname(file), { recursive: true, mode: 0o700 }); const tmp = file + '.tmp' + process.pid; fs.writeFileSync(tmp, buf, { mode: 0o600 }); fs.renameSync(tmp, file); }
const st1Save = (c) => atomic(path.join(c.dir, 'index.json'), JSON.stringify(c.idx));
const st1Used = (c) => { let n = 0; for (const v of Object.values(c.idx.songs)) n += v.bytes || 0; for (const v of Object.values(c.idx.audio)) n += v.bytes || 0; return n; };
const st1Quota = (a) => (a.owner === true || a.username === 'dipish' ? ST1.ownerQuota : ST1.quota);
// recordings no song points at any more go away (new uploads get a grace period, the song may not be saved yet)
function st1Sweep(c) {
  const used = new Set(); for (const v of Object.values(c.idx.songs)) for (const r of v.refs || []) used.add(r);
  let gone = 0;
  for (const [id, v] of Object.entries(c.idx.audio)) if (!used.has(id) && Date.now() - (v.at || 0) > ST1.grace) { try { fs.unlinkSync(path.join(c.dir, 'audio', id + '.flac')); } catch (e) { /* already gone */ } delete c.idx.audio[id]; gone++; }
  return gone;
}
async function st1Route(req, res, url, a, origin) {
  const m = url.pathname.match(/^\/api\/st1(?:\/(songs|audio)\/([^/]+))?$/);
  if (!m) return send(res, 404, { error: 'not_found' });
  const kind = m[1], id = m[2] ? decodeURIComponent(m[2]) : null;
  if (id !== null && (!ST1_ID.test(id) || BAD_KEYS.has(id))) return send(res, 400, { error: 'bad_id' });
  const write = req.method === 'PUT' || req.method === 'DELETE';
  if (write && (!origin || !ORIGINS.has(origin))) return send(res, 403, { error: 'origin' });
  if (!['GET', 'PUT', 'DELETE'].includes(req.method) || (!kind && req.method !== 'GET')) return send(res, 405, { error: 'method' });
  const c = st1(idOf(a)), quota = st1Quota(a);
  if (!kind) {
    const songs = Object.entries(c.idx.songs).map(([k, v]) => ({ id: k, name: v.name, at: v.at, bytes: v.bytes, tracks: v.tracks, bpm: v.bpm, refs: v.refs }));
    return send(res, 200, { user: a.username, songs, audio: Object.keys(c.idx.audio), used: st1Used(c), quota });
  }
  if (kind === 'songs') {
    const file = path.join(c.dir, 'songs', id + '.json'), have = Object.hasOwn(c.idx.songs, id) ? c.idx.songs[id] : null;
    if (req.method === 'GET') {
      if (!have) return send(res, 404, { error: 'no_song' });
      let song; try { song = JSON.parse(fs.readFileSync(file, 'utf8')); } catch (e) { return send(res, 404, { error: 'no_song' }); }
      return send(res, 200, { at: have.at, song });
    }
    if (req.method === 'DELETE') {
      if (have) { try { fs.unlinkSync(file); } catch (e) { /* fine */ } delete c.idx.songs[id]; st1Sweep(c); st1Save(c); }
      return send(res, 200, { ok: true });
    }
    if (!/^application\/json/.test(req.headers['content-type'] || '')) return send(res, 415, { error: 'json_only' });
    const b = await readJson(req, ST1.maxSong + 1024), at = Number(b.at), song = b.song;
    if (!Number.isFinite(at) || at <= 0) return send(res, 400, { error: 'bad_at' });
    if (!song || typeof song !== 'object' || Array.isArray(song) || !Array.isArray(song.tracks) || song.id !== id) return send(res, 400, { error: 'bad_song' });
    // newer one stored, or someone saved after the version this one started from ("base"): ask instead of overwriting
    const base = Number(b.base);
    if (have && b.force !== true && (have.at > at || (Number.isFinite(base) && base > 0 && have.at > base))) return send(res, 409, { error: 'older', at: have.at });
    if (!have && Object.keys(c.idx.songs).length >= ST1.maxSongs) return send(res, 413, { error: 'too_many_songs' });
    const text = JSON.stringify(song);
    if (text.length > ST1.maxSong) return send(res, 413, { error: 'too_big' });
    if (st1Used(c) - (have ? have.bytes : 0) + text.length > quota) return send(res, 413, { error: 'quota', used: st1Used(c), quota });
    const refs = [...new Set(song.tracks.flatMap((t) => (Array.isArray(t && t.clips) ? t.clips : []).map((k) => k && k.audio).filter((r) => typeof r === 'string' && ST1_ID.test(r))))];
    atomic(file, text);
    c.idx.songs[id] = { name: String(song.name || 'Untitled song').slice(0, 80), at: Math.min(at, Date.now() + 60000), bytes: text.length, tracks: song.tracks.length, bpm: Number(song.bpm) || 0, refs };
    st1Sweep(c); st1Save(c);
    return send(res, 200, { ok: true, at: c.idx.songs[id].at, missing: refs.filter((r) => !Object.hasOwn(c.idx.audio, r)) });
  }
  // recordings
  const file = path.join(c.dir, 'audio', id + '.flac'), have = Object.hasOwn(c.idx.audio, id) ? c.idx.audio[id] : null;
  if (req.method === 'GET') {
    if (!have) return send(res, 404, { error: 'no_audio' });
    let buf; try { buf = fs.readFileSync(file); } catch (e) { return send(res, 404, { error: 'no_audio' }); }
    res.writeHead(200, { 'Content-Type': 'audio/flac', 'Content-Length': buf.length, 'Cache-Control': 'private, max-age=31536000, immutable', 'X-Content-Type-Options': 'nosniff' });
    return res.end(buf);
  }
  if (req.method === 'DELETE') return send(res, 405, { error: 'method' });
  if ((req.headers['content-type'] || '') !== 'audio/flac') return send(res, 415, { error: 'flac_only' });
  const len = Number(req.headers['content-length'] || 0);
  if (len > ST1.maxAudio) return send(res, 413, { error: 'too_big' });
  if (st1Used(c) - (have ? have.bytes : 0) + len > quota) return send(res, 413, { error: 'quota', used: st1Used(c), quota });
  const buf = await readRaw(req, ST1.maxAudio);
  if (buf.length < 42 || buf.toString('latin1', 0, 4) !== 'fLaC') return send(res, 400, { error: 'not_flac' });
  if (st1Used(c) - (have ? have.bytes : 0) + buf.length > quota) return send(res, 413, { error: 'quota', used: st1Used(c), quota });
  atomic(file, buf);
  c.idx.audio[id] = { bytes: buf.length, at: Date.now() };
  st1Save(c);
  return send(res, 200, { ok: true, bytes: buf.length });
}
const BAD_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x');
  const origin = req.headers.origin;
  try {
    if (url.pathname === '/health') return send(res, 200, { ok: true });
    if (origin && ORIGINS.has(origin)) {
      res.setHeader('Access-Control-Allow-Origin', origin);
      res.setHeader('Access-Control-Allow-Credentials', 'true');
      res.setHeader('Access-Control-Allow-Methods', 'GET, PUT, POST, DELETE, OPTIONS');
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
      res.setHeader('Access-Control-Max-Age', '600');
    }
    res.setHeader('Vary', 'Origin');
    if (req.method === 'OPTIONS') { res.writeHead(204); return res.end(); }
    const ip = req.headers['cf-connecting-ip'] || req.socket.remoteAddress || '';
    if (limited(ip)) return send(res, 429, { error: 'slow_down' });

    if (url.pathname === '/api/st1' || url.pathname.startsWith('/api/st1/')) {
      const a = await account(req);
      if (!a) return send(res, 401, { error: 'signed_out' });
      return await st1Route(req, res, url, a, origin);
    }
    if (url.pathname === '/api/stats' || url.pathname.startsWith('/api/stats/')) return await stats.route(req, res, url, origin, { account, send, readJson, ORIGINS });
    if (url.pathname === '/api/xp' || url.pathname.startsWith('/api/xp/')) return await xp.route(req, res, url, origin, { account, send, readJson, ORIGINS });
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
