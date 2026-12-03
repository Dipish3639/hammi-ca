// hammi.ca accounts: one sign-in for hammi.ca, the guest book and Hammi Chat.
// People make an account with a username and password, or sign in with Nookara. A hammi.ca account can
// link one Nookara account; Hammi Chat then signs in to Nookara straight from the hammi.ca session.
// Served at https://accounts.hammi.ca behind the Cloudflare tunnel. No dependencies: needs Node 18 or newer.
'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

// ---- config ------------------------------------------------------------------
const die = (m) => { console.error(m); process.exit(1); };
const PORT = Number(process.env.PORT || 3220);
const HOST = process.env.HOST || '127.0.0.1';
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, 'data');
const COOKIE_SECURE = process.env.COOKIE_SECURE !== '0';            // 0 only for local http tests
const COOKIE_DOMAIN = (process.env.COOKIE_DOMAIN ?? 'hammi.ca').trim(); // shared by hammi.ca and its subdomains
const SITE = (process.env.SITE_ORIGIN || 'https://hammi.ca').trim();    // the site; Nookara app tokens are bound to it
const ORIGINS = new Set([SITE, 'https://www.hammi.ca', ...(process.env.EXTRA_ORIGINS || '').split(',').map((s) => s.trim()).filter(Boolean)]);
const NOOKARA = (process.env.NOOKARA_URL || 'https://nookara.cc').replace(/\/+$/, '');
const OWNER = (process.env.OWNER || 'Dipish').trim();               // Nookara username of the site owner
const SIGNUPS = (process.env.SIGNUPS || 'open').trim();              // open | closed
const SESSION_DAYS = 60;
if (!['open', 'closed'].includes(SIGNUPS)) die('SIGNUPS must be open or closed.');

// ---- state -------------------------------------------------------------------
fs.mkdirSync(DATA_DIR, { recursive: true, mode: 0o700 });
const FILE = path.join(DATA_DIR, 'accounts.json');
const KEY_FILE = path.join(DATA_DIR, '.token-key');
// Linked Nookara tokens are stored encrypted with a key that lives only in this file.
if (!fs.existsSync(KEY_FILE)) fs.writeFileSync(KEY_FILE, crypto.randomBytes(32).toString('base64'), { mode: 0o600 });
const TOKEN_KEY = Buffer.from(fs.readFileSync(KEY_FILE, 'utf8').trim(), 'base64');
if (TOKEN_KEY.length !== 32) die('.token-key is broken.');

// Keys made on first start and kept in DATA_DIR (env vars win when set):
//  .internal-key: other hammi.ca servers on this box (the guest book) ask "who is this?" with it
//  .admin-key:    curl admin routes (list / delete accounts)
function keyFile(name) {
  const f = path.join(DATA_DIR, name);
  if (!fs.existsSync(f)) fs.writeFileSync(f, crypto.randomBytes(32).toString('hex'), { mode: 0o600 });
  return fs.readFileSync(f, 'utf8').trim();
}
const INTERNAL_KEY = process.env.INTERNAL_KEY || keyFile('.internal-key');
const ADMIN_KEY = process.env.ADMIN_KEY || keyFile('.admin-key');

let db = { next: 1, accounts: [], sessions: {}, secret: crypto.randomBytes(32).toString('hex') };
if (fs.existsSync(FILE)) db = { ...db, ...JSON.parse(fs.readFileSync(FILE, 'utf8')) };
// account: { id, username (lowercase), display, pw: 'scrypt$N$r$p$salt$hash' | null, created, seen,
//            nk: { id, username, tok (encrypted) | null, at } | null, owner: bool }
// sessions: { sha256(sid): { uid, created, seen } }  (the cookie holds sid; the file never does)

let saveTimer = null;
function saveNow() {
  clearTimeout(saveTimer); saveTimer = null;
  const tmp = FILE + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(db), { mode: 0o600 });
  fs.renameSync(tmp, FILE);
}
function saveSoon() { if (!saveTimer) saveTimer = setTimeout(() => { try { saveNow(); } catch (e) { console.error('save failed', e.message); } }, 500); }
if (!fs.existsSync(FILE)) saveNow();
for (const sig of ['SIGINT', 'SIGTERM']) process.on(sig, () => { try { saveNow(); } catch {} process.exit(0); });

const byId = (id) => db.accounts.find((a) => a.id === id);
const byName = (u) => db.accounts.find((a) => a.username === String(u || '').toLowerCase());
const byNookara = (nk) => db.accounts.find((a) => a.nk && ((nk.id && a.nk.id === nk.id) || a.nk.username.toLowerCase() === nk.username.toLowerCase()));

// ---- passwords ------------------------------------------------------------------
const SCRYPT = { N: 32768, r: 8, p: 1 };
const scrypt = (pw, salt, o) => new Promise((ok, no) => crypto.scrypt(pw, salt, 32, { ...o, maxmem: 128 * o.N * o.r * 2 }, (e, k) => (e ? no(e) : ok(k))));
async function hashPw(pw) {
  const salt = crypto.randomBytes(16);
  const k = await scrypt(pw.normalize('NFKC'), salt, SCRYPT);
  return ['scrypt', SCRYPT.N, SCRYPT.r, SCRYPT.p, salt.toString('base64'), k.toString('base64')].join('$');
}
async function checkPw(pw, stored) {
  const parts = String(stored || '').split('$');
  if (parts.length !== 6 || parts[0] !== 'scrypt') { await hashPw('x'); return false; } // same time either way
  const [, N, r, p, salt, want] = parts;
  const k = await scrypt(pw.normalize('NFKC'), Buffer.from(salt, 'base64'), { N: +N, r: +r, p: +p });
  const w = Buffer.from(want, 'base64');
  return w.length === k.length && crypto.timingSafeEqual(w, k);
}
const DUMMY = hashPw('not a real password');

// ---- Nookara tokens at rest -----------------------------------------------------------
function seal(token) {
  const iv = crypto.randomBytes(12);
  const c = crypto.createCipheriv('aes-256-gcm', TOKEN_KEY, iv);
  const body = Buffer.concat([c.update(token, 'utf8'), c.final()]);
  return [iv, c.getAuthTag(), body].map((b) => b.toString('base64url')).join('.');
}
function unseal(s) {
  try {
    const [iv, tag, body] = String(s).split('.').map((x) => Buffer.from(x, 'base64url'));
    const d = crypto.createDecipheriv('aes-256-gcm', TOKEN_KEY, iv);
    d.setAuthTag(tag);
    return Buffer.concat([d.update(body), d.final()]).toString('utf8');
  } catch { return null; }
}

// ---- Nookara -------------------------------------------------------------------------
// The Hammi Chat app's tokens only work from https://hammi.ca, which Nookara checks with Origin.
async function nookara(method, route, { token, body } = {}) {
  const headers = { Accept: 'application/json', Origin: SITE };
  if (token) headers.Authorization = 'Bearer ' + token;
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  const res = await fetch(NOOKARA + route, { method, headers, body: body === undefined ? undefined : JSON.stringify(body), redirect: 'error', signal: AbortSignal.timeout(15000) });
  const text = await res.text();
  let data = null;
  try { data = text ? JSON.parse(text) : null; } catch { data = null; }
  return { status: res.status, ok: res.ok, data };
}
const fail = (msg, code = 400) => Object.assign(new Error(msg), { code });
// Who does this Nookara token belong to? Asked of Nookara itself, never taken from the browser.
async function nookaraUser(token) {
  if (typeof token !== 'string' || !/^[A-Za-z0-9_.~+/=-]{16,4096}$/.test(token)) throw fail('bad_token');
  let r;
  try { r = await nookara('POST', '/auth/validate', { token, body: {} }); } catch { throw fail('nookara_unreachable', 502); }
  if (r.status >= 500) throw fail('nookara_unreachable', 502);
  const u = r.ok && r.data && r.data.valid !== false && (r.data.user || r.data.account || r.data);
  const username = u && (u.username || u.name);
  if (typeof username !== 'string' || !/^[A-Za-z0-9_.-]{1,32}$/.test(username)) throw fail('token_rejected');
  const id = u.id != null ? String(u.id).slice(0, 80) : null;
  return { id, username, display: typeof u.display_name === 'string' ? u.display_name.slice(0, 40) : null };
}

// ---- names -------------------------------------------------------------------------
const USER_RE = /^[a-z0-9_]{3,20}$/;
const RESERVED = new Set(['admin', 'administrator', 'root', 'hammi', 'hammica', 'owner', 'mod', 'moderator', 'support', 'system', 'nookara', 'staff', 'help', 'api', 'www', 'null', 'undefined', 'anonymous', 'guest']);
// The owner's Nookara name is kept for the owner: only signing in with that Nookara account gets it.
const reservedName = (u) => RESERVED.has(u) || u === OWNER.toLowerCase();
function cleanDisplay(v) {
  if (v == null || v === '') return '';
  if (typeof v !== 'string') return null;
  const t = v.normalize('NFC').replace(/[\u0000-\u001F\u007F-\u009F​-‏‪-‮⁠-⁩﻿]/g, '').replace(/\s+/g, ' ').trim();
  if ([...t].length > 32) return null;
  if (t && !/^[\p{L}\p{N}][\p{L}\p{N}\p{M} ._'’-]*$/u.test(t)) return null;
  return t;
}
function freeNameFrom(base) {
  let b = String(base || '').toLowerCase().replace(/[^a-z0-9_]/g, '_').replace(/_+/g, '_').replace(/^_|_$/g, '').slice(0, 16);
  if (b.length < 3) b = (b + 'user').slice(0, 16);
  for (let i = 0; i < 1000; i++) {
    const n = i ? (b + '_' + (i + 1)).slice(0, 20) : b;
    if (!byName(n) && !reservedName(n)) return n;
  }
  return 'user_' + crypto.randomBytes(4).toString('hex');
}

// ---- rate limits -------------------------------------------------------------------
const rate = new Map();
function limited(key, max, windowMs) {
  const now = Date.now();
  let r = rate.get(key);
  if (!r || now > r.reset) { r = { n: 0, reset: now + windowMs }; rate.set(key, r); }
  r.n += 1;
  return r.n > max;
}
setInterval(() => {
  const now = Date.now();
  for (const [k, r] of rate) if (now > r.reset) rate.delete(k);
  let n = 0;
  for (const [h, s] of Object.entries(db.sessions)) if (now - s.seen > SESSION_DAYS * 864e5 || !byId(s.uid)) { delete db.sessions[h]; n++; }
  if (n) saveSoon();
}, 60 * 1000).unref();

// ---- sessions --------------------------------------------------------------------
const sidHash = (sid) => crypto.createHash('sha256').update(String(sid)).digest('base64url');
function parseCookies(req) {
  const out = {};
  for (const part of (req.headers.cookie || '').split(';')) { const i = part.indexOf('='); if (i > 0) out[part.slice(0, i).trim()] = part.slice(i + 1).trim(); }
  return out;
}
function cookie(value, maxAge) {
  const flags = ['Path=/', 'HttpOnly', 'SameSite=Lax', 'Max-Age=' + maxAge];
  if (COOKIE_DOMAIN) flags.push('Domain=' + COOKIE_DOMAIN);
  if (COOKIE_SECURE) flags.push('Secure');
  return `hammi_session=${value}; ${flags.join('; ')}`;
}
function sessionOf(cookieHeader) {
  const sid = parseCookies({ headers: { cookie: cookieHeader } }).hammi_session;
  if (!sid || !/^[A-Za-z0-9_-]{30,60}$/.test(sid)) return null;
  const s = db.sessions[sidHash(sid)];
  if (!s || Date.now() - s.seen > SESSION_DAYS * 864e5) return null;
  const a = byId(s.uid);
  if (!a) return null;
  if (Date.now() - s.seen > 3600e3) { s.seen = Date.now(); a.seen = s.seen; saveSoon(); }
  return { s, a, h: sidHash(sid) };
}
function startSession(res, a) {
  const sid = crypto.randomBytes(32).toString('base64url');
  db.sessions[sidHash(sid)] = { uid: a.id, created: Date.now(), seen: Date.now() };
  // at most 20 signed-in devices per account: the oldest one is signed out
  const mine = Object.entries(db.sessions).filter(([, s]) => s.uid === a.id).sort((x, y) => x[1].seen - y[1].seen);
  while (mine.length > 20) delete db.sessions[mine.shift()[0]];
  a.seen = Date.now();
  saveSoon();
  res.setHeader('Set-Cookie', cookie(sid, SESSION_DAYS * 86400));
}
function endSessions(a, except) {
  for (const [h, s] of Object.entries(db.sessions)) if (s.uid === a.id && h !== except) delete db.sessions[h];
  saveSoon();
}

// ---- profile -------------------------------------------------------------------------
// The avatar is drawn by the page from a mark and a key colour: nothing is uploaded.
const COLORS = ['orange', 'blue', 'yellow', 'green', 'red', 'purple', 'grey', 'black'];
const MARKS = ['initials', 'dot', 'ring', 'bars', 'cross', 'pill', 'grid', 'wave'];
// only the owner's account can pick these
const OWNER_COLORS = ['hazard', 'ink'];
const OWNER_MARKS = ['logo', 'live'];
const PROFILE_DEFAULT = { color: 'orange', mark: 'initials', title: '', pronouns: '', status: '', location: '', link: '', bio: '', show_nookara: false, prefs: null };
const profileOf = (a) => ({ ...PROFILE_DEFAULT, ...(a.profile || {}) });
function cleanText(v, max, multiline) {
  if (v == null) return '';
  if (typeof v !== 'string') return null;
  let t = v.normalize('NFC').replace(/\r\n?/g, '\n').replace(/[\u0000-\u0009\u000B-\u001F\u007F-\u009F\u200B-\u200F\u202A-\u202E\u2060-\u2069\uFEFF]/g, '');
  t = multiline ? t.split('\n').map((l) => l.replace(/[ \t]+/g, ' ').trimEnd()).join('\n').replace(/\n{3,}/g, '\n\n').trim() : t.replace(/\s+/g, ' ').trim();
  return [...t].length > max ? null : t;
}
function cleanLink(v) {
  if (v == null || v === '') return '';
  if (typeof v !== 'string' || v.length > 120) return null;
  let s = v.trim();
  if (!/^https?:\/\//i.test(s)) s = 'https://' + s;
  try {
    const u = new URL(s);
    if (u.protocol !== 'https:' || u.username || u.password || !/\./.test(u.hostname)) return null;
    return u.href.length > 120 ? null : u.href;
  } catch { return null; }
}
// the parts of an account anyone may see, at hammi.ca/account/?u=name
const publicView = (a) => {
  const pr = profileOf(a);
  return {
    username: a.username, display: a.display || a.username, created: a.created, owner: !!a.owner, no: a.id,
    color: pr.color, mark: pr.mark, title: a.owner ? pr.title : '', pronouns: pr.pronouns, status: pr.status, location: pr.location, link: pr.link, bio: pr.bio,
    nookara: pr.show_nookara && a.nk ? a.nk.username : null,
  };
};

// ---- views -------------------------------------------------------------------------
const pub = (a) => ({
  id: a.id, username: a.username, display: a.display || a.username, created: a.created, owner: !!a.owner,
  has_password: !!a.pw,
  nookara: a.nk ? { username: a.nk.username, linked: a.nk.at, chat: !!a.nk.tok } : null,
  profile: profileOf(a),
});

// ---- http helpers ------------------------------------------------------------------
function send(res, status, obj) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
  res.end(JSON.stringify(obj));
}
function readJson(req, limit = 8 * 1024) {
  return new Promise((resolve, reject) => {
    let size = 0; const chunks = [];
    req.on('data', (c) => { size += c.length; if (size > limit) { reject(fail('too_large', 413)); req.destroy(); return; } chunks.push(c); });
    req.on('end', () => {
      if (!chunks.length) return resolve({});
      try { const v = JSON.parse(Buffer.concat(chunks).toString('utf8')); resolve(v && typeof v === 'object' && !Array.isArray(v) ? v : {}); } catch { reject(fail('bad_json')); }
    });
    req.on('error', reject);
  });
}
const keyOk = (given, want) => { if (!want) return false; const g = Buffer.from(String(given || '')), w = Buffer.from(want); return g.length === w.length && crypto.timingSafeEqual(g, w); };
const str = (v, max) => (typeof v === 'string' && v.length <= max ? v : null);

// Form tokens: issued with /api/me, must be at least 2 seconds old. Stops the simplest sign-up bots.
const formToken = () => { const t = Date.now().toString(36); return t + '.' + crypto.createHmac('sha256', db.secret).update('form:' + t).digest('base64url').slice(0, 22); };
function formOk(tok) {
  if (typeof tok !== 'string') return false;
  const [t, mac] = tok.split('.');
  if (!t || !mac) return false;
  const want = crypto.createHmac('sha256', db.secret).update('form:' + t).digest('base64url').slice(0, 22);
  if (mac.length !== want.length || !crypto.timingSafeEqual(Buffer.from(mac), Buffer.from(want))) return false;
  const age = Date.now() - parseInt(t, 36);
  return age >= 2000 && age <= 24 * 3600 * 1000;
}

// Nookara sign-in or link: the browser did the Nookara pop-up on hammi.ca and hands over the token.
async function linkNookara(a, token) {
  const nk = await nookaraUser(token);
  const other = byNookara(nk);
  if (other && other.id !== a.id) throw fail('nookara_taken', 409);
  a.nk = { id: nk.id, username: nk.username, tok: seal(token), at: (a.nk && a.nk.at) || Date.now() };
  if (nk.username.toLowerCase() === OWNER.toLowerCase()) a.owner = true;
  saveSoon();
  return nk;
}

// ---- API -------------------------------------------------------------------------
async function api(req, res, url) {
  const ip = String(req.headers['cf-connecting-ip'] || req.socket.remoteAddress || '?');
  const origin = req.headers.origin;
  const p = url.pathname;

  // ---- other hammi.ca servers on this box (guest book): "who owns this cookie?" ----
  if (p === '/internal/whoami') {
    if (!keyOk(req.headers['x-internal-key'], INTERNAL_KEY)) return send(res, 403, { error: 'forbidden' });
    const b = req.method === 'POST' ? await readJson(req) : {};
    const x = sessionOf(String(b.cookie || ''));
    return send(res, 200, { account: x ? pub(x.a) : null });
  }
  if (p.startsWith('/api/admin/')) {
    if (!keyOk(req.headers['x-admin-key'], ADMIN_KEY)) return send(res, 403, { error: 'forbidden' });
    if (req.method === 'GET' && p === '/api/admin/list') return send(res, 200, { accounts: db.accounts.map((a) => ({ ...pub(a), seen: a.seen })) });
    if (req.method === 'POST' && p === '/api/admin/delete') {
      const b = await readJson(req);
      const a = byName(b.username);
      if (!a) return send(res, 404, { error: 'not_found' });
      endSessions(a); db.accounts.splice(db.accounts.indexOf(a), 1); saveSoon();
      console.log('admin deleted account', a.id);
      return send(res, 200, { ok: true });
    }
    return send(res, 404, { error: 'not_found' });
  }

  if (origin && ORIGINS.has(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Access-Control-Allow-Credentials', 'true');
  }
  res.setHeader('Vary', 'Origin');
  if (req.method === 'OPTIONS') {
    if (!origin || !ORIGINS.has(origin)) { res.writeHead(403); return res.end(); }
    res.writeHead(204, { 'Access-Control-Allow-Methods': 'GET, POST', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '600' });
    return res.end();
  }
  if (limited('all:' + ip, 240, 60 * 1000)) return send(res, 429, { error: 'slow_down' });
  // Everything but GET /api/me needs the hammi.ca page as its Origin, and JSON. That's the CSRF guard.
  if (!origin || !ORIGINS.has(origin)) { if (!(req.method === 'GET' && (p === '/api/me' || p.startsWith('/api/u/')))) return send(res, 403, { error: 'bad_origin' }); }
  if (req.method === 'POST' && !(req.headers['content-type'] || '').startsWith('application/json')) return send(res, 415, { error: 'json_only' });

  const x = sessionOf(req.headers.cookie);
  const a = x && x.a;

  if (req.method === 'GET' && p === '/api/me') return send(res, 200, { account: a ? pub(a) : null, signups: SIGNUPS, form: formToken() });
  // a public profile
  if (req.method === 'GET' && p.startsWith('/api/u/')) {
    const u = byName(decodeURIComponent(p.slice(7)));
    return u ? send(res, 200, { profile: publicView(u) }) : send(res, 404, { error: 'not_found' });
  }

  if (req.method === 'POST' && p === '/api/signup') {
    if (SIGNUPS !== 'open') return send(res, 403, { error: 'signups_closed' });
    const b = await readJson(req);
    if (typeof b.website === 'string' && b.website.trim()) return send(res, 400, { error: 'form_expired' }); // honeypot
    if (!formOk(b.form)) return send(res, 400, { error: 'form_expired' });
    const username = String(b.username || '').trim().toLowerCase();
    const pw = str(b.password, 200);
    const display = cleanDisplay(b.display);
    if (!USER_RE.test(username)) return send(res, 400, { error: 'bad_username' });
    if (reservedName(username)) return send(res, 409, { error: 'username_taken' });
    if (!pw || pw.length < 8) return send(res, 400, { error: 'weak_password' });
    if (pw.toLowerCase().includes(username) && pw.length < 14) return send(res, 400, { error: 'weak_password' });
    if (display === null) return send(res, 400, { error: 'bad_display' });
    if (limited('signup:' + ip, 3, 3600e3) || limited('signup-day:' + ip, 6, 864e5)) return send(res, 429, { error: 'slow_down' });
    if (limited('signup-all', 60, 3600e3)) return send(res, 429, { error: 'busy' });
    if (byName(username)) return send(res, 409, { error: 'username_taken' });
    const pwh = await hashPw(pw);
    if (byName(username)) return send(res, 409, { error: 'username_taken' });
    const acc = { id: db.next++, username, display: display || '', pw: pwh, created: Date.now(), seen: Date.now(), nk: null, owner: false };
    db.accounts.push(acc);
    if (x) delete db.sessions[x.h];
    startSession(res, acc);
    console.log('new account', acc.id, username);
    return send(res, 200, { account: pub(acc) });
  }

  if (req.method === 'POST' && p === '/api/login') {
    const b = await readJson(req);
    const username = String(b.username || '').trim().toLowerCase();
    const pw = str(b.password, 200) || '';
    if (limited('login:' + ip, 12, 15 * 60e3) || limited('login-u:' + username, 10, 15 * 60e3)) return send(res, 429, { error: 'slow_down' });
    const acc = USER_RE.test(username) ? byName(username) : null;
    const ok = acc && acc.pw ? await checkPw(pw, acc.pw) : (await checkPw(pw, await DUMMY), false);
    if (!ok) return send(res, 401, { error: acc && !acc.pw ? 'use_nookara' : 'invalid_credentials' });
    if (x) delete db.sessions[x.h];
    startSession(res, acc);
    return send(res, 200, { account: pub(acc) });
  }

  // Sign in with Nookara: finds the hammi.ca account linked to that Nookara account, or makes one.
  if (req.method === 'POST' && p === '/api/nookara/signin') {
    if (limited('nk:' + ip, 15, 15 * 60e3)) return send(res, 429, { error: 'slow_down' });
    const b = await readJson(req);
    const nk = await nookaraUser(b.token);
    let acc = byNookara(nk);
    if (!acc) {
      if (SIGNUPS !== 'open' && nk.username.toLowerCase() !== OWNER.toLowerCase()) return send(res, 403, { error: 'signups_closed' });
      if (limited('signup:' + ip, 3, 3600e3)) return send(res, 429, { error: 'slow_down' });
      const isOwner = nk.username.toLowerCase() === OWNER.toLowerCase();
      const username = isOwner && !byName(OWNER.toLowerCase()) ? OWNER.toLowerCase() : freeNameFrom(nk.username);
      acc = { id: db.next++, username, display: cleanDisplay(nk.display) || nk.username, pw: null, created: Date.now(), seen: Date.now(), nk: null, owner: isOwner };
      db.accounts.push(acc);
      console.log('new account from nookara', acc.id, username);
    }
    await linkNookara(acc, b.token);
    if (x) delete db.sessions[x.h];
    startSession(res, acc);
    return send(res, 200, { account: pub(acc) });
  }

  if (!a) return send(res, 401, { error: 'signed_out' });

  if (req.method === 'POST' && p === '/api/logout') {
    delete db.sessions[x.h]; saveSoon();
    res.setHeader('Set-Cookie', cookie('', 0));
    return send(res, 200, { account: null });
  }
  if (req.method === 'POST' && p === '/api/logout-everywhere') {
    endSessions(a);
    res.setHeader('Set-Cookie', cookie('', 0));
    return send(res, 200, { account: null });
  }
  // profile: send only the fields that change
  if (req.method === 'POST' && p === '/api/profile') {
    const b = await readJson(req);
    if (limited('profile:' + a.id, 60, 15 * 60e3)) return send(res, 429, { error: 'slow_down' });
    const pr = profileOf(a);
    if ('display' in b) { const d = cleanDisplay(b.display); if (d === null) return send(res, 400, { error: 'bad_display' }); a.display = d; }
    if ('color' in b) {
      if (OWNER_COLORS.includes(b.color) && !a.owner) return send(res, 403, { error: 'owner_only' });
      if (!COLORS.includes(b.color) && !OWNER_COLORS.includes(b.color)) return send(res, 400, { error: 'bad_color' });
      pr.color = b.color;
    }
    if ('mark' in b) {
      if (OWNER_MARKS.includes(b.mark) && !a.owner) return send(res, 403, { error: 'owner_only' });
      if (!MARKS.includes(b.mark) && !OWNER_MARKS.includes(b.mark)) return send(res, 400, { error: 'bad_mark' });
      pr.mark = b.mark;
    }
    if ('title' in b && b.title) {
      if (!a.owner) return send(res, 403, { error: 'owner_only' });
      const v = cleanText(b.title, 24); if (v === null) return send(res, 400, { error: 'bad_title' }); pr.title = v;
    } else if ('title' in b) pr.title = '';
    for (const [k, max, ml] of [['pronouns', 24], ['status', 60], ['location', 32], ['bio', 280, true]]) {
      if (!(k in b)) continue;
      const v = cleanText(b[k], max, ml);
      if (v === null) return send(res, 400, { error: 'bad_' + k });
      if (ml && v.split('\n').length > 6) return send(res, 400, { error: 'bad_' + k });
      pr[k] = v;
    }
    if ('link' in b) { const l = cleanLink(b.link); if (l === null) return send(res, 400, { error: 'bad_link' }); pr.link = l; }
    if ('show_nookara' in b) pr.show_nookara = b.show_nookara === true;
    // site settings that follow you to every device: light/dark/auto and the accent
    if ('prefs' in b) {
      const q = b.prefs || {};
      if (!['light', 'dark', 'auto'].includes(q.theme) || !['orange', 'blue'].includes(q.accent)) return send(res, 400, { error: 'bad_prefs' });
      pr.prefs = { theme: q.theme, accent: q.accent };
    }
    a.profile = pr; saveSoon();
    return send(res, 200, { account: pub(a) });
  }
  if (req.method === 'POST' && p === '/api/password') {
    const b = await readJson(req);
    if (limited('pw:' + a.id, 8, 15 * 60e3)) return send(res, 429, { error: 'slow_down' });
    const next = str(b.password, 200);
    if (!next || next.length < 8) return send(res, 400, { error: 'weak_password' });
    if (a.pw && !(await checkPw(str(b.current, 200) || '', a.pw))) return send(res, 401, { error: 'wrong_password' });
    a.pw = await hashPw(next);
    endSessions(a, x.h); // a new password signs out every other device
    return send(res, 200, { account: pub(a) });
  }
  if (req.method === 'POST' && p === '/api/delete') {
    const b = await readJson(req);
    if (limited('pw:' + a.id, 8, 15 * 60e3)) return send(res, 429, { error: 'slow_down' });
    if (a.pw && !(await checkPw(str(b.password, 200) || '', a.pw))) return send(res, 401, { error: 'wrong_password' });
    if (!a.pw && b.confirm !== a.username) return send(res, 400, { error: 'confirm_name' });
    endSessions(a); db.accounts.splice(db.accounts.indexOf(a), 1); saveSoon();
    res.setHeader('Set-Cookie', cookie('', 0));
    console.log('account deleted', a.id);
    return send(res, 200, { account: null });
  }

  // ---- the linked Nookara account ----
  if (req.method === 'POST' && p === '/api/nookara/link') {
    if (limited('nk:' + ip, 15, 15 * 60e3)) return send(res, 429, { error: 'slow_down' });
    const b = await readJson(req);
    await linkNookara(a, b.token);
    return send(res, 200, { account: pub(a) });
  }
  if (req.method === 'POST' && p === '/api/nookara/unlink') {
    if (!a.pw) return send(res, 400, { error: 'set_password_first' }); // or they could never sign in again
    a.nk = null; saveSoon();
    return send(res, 200, { account: pub(a) });
  }
  // Hammi Chat asks for the linked Nookara token, so it can sign in without the Nookara pop-up.
  if (req.method === 'POST' && p === '/api/nookara/token') {
    if (!a.nk || !a.nk.tok) return send(res, 404, { error: 'not_linked' });
    const token = unseal(a.nk.tok);
    if (!token) { a.nk.tok = null; saveSoon(); return send(res, 404, { error: 'not_linked' }); }
    return send(res, 200, { token, username: a.nk.username });
  }
  // Hammi Chat found the token dead: forget it (the link itself stays, so signing in with Nookara still finds this account).
  if (req.method === 'POST' && p === '/api/nookara/forget') {
    if (a.nk) { a.nk.tok = null; saveSoon(); }
    return send(res, 200, { account: pub(a) });
  }

  return send(res, 404, { error: 'not_found' });
}

const server = http.createServer(async (req, res) => {
  let url;
  try { url = new URL(req.url, 'http://x'); } catch { res.writeHead(400); return res.end(); }
  res.setHeader('Referrer-Policy', 'no-referrer');
  try {
    if (url.pathname === '/' || url.pathname === '/health') {
      if (url.pathname === '/health') return send(res, 200, { ok: true, accounts: db.accounts.length });
      res.writeHead(302, { Location: SITE + '/account/' }); return res.end();
    }
    return await api(req, res, url);
  } catch (e) {
    const code = Number.isInteger(e.code) ? e.code : 500;
    if (code === 500) console.error('error', req.method, url.pathname, e.message);
    if (!res.headersSent) send(res, code, { error: code === 500 ? 'server_error' : e.message });
  }
});
server.listen(PORT, HOST, () => console.log(`hammi accounts on http://${HOST}:${PORT} (signups ${SIGNUPS})`));
