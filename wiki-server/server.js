// Hammi Wiki API (wiki.hammi.ca): pages for hammi.ca's projects that signed-in hammi.ca accounts can edit.
// Who you are comes from the accounts server (cookie hammi_session -> /internal/whoami), so this server
// never sees a password. Every save keeps the old text, so any edit can be looked at and undone.
// No dependencies: Node 18 or newer.
'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = Number(process.env.PORT || 3270);
const HOST = process.env.HOST || '127.0.0.1';
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, 'data');
const ACCOUNTS_URL = (process.env.ACCOUNTS_URL || 'http://127.0.0.1:3220').replace(/\/+$/, '');
const ACCOUNTS_KEY_FILE = process.env.ACCOUNTS_KEY_FILE || '/root/accounts/data/.internal-key';
const ORIGINS = new Set(['https://hammi.ca', 'https://www.hammi.ca', ...(process.env.EXTRA_ORIGINS || '').split(',').map((s) => s.trim()).filter(Boolean)]);
const OWNER_NAME = (process.env.OWNER_USERNAME || 'dipish').toLowerCase();

const LIMITS = { title: 80, body: 60000, summary: 140, revsPerPage: 1000, recent: 400, editsPer10Min: 30, newPagesPerHour: 10 };
const CATS = ['start', 'games', 'tools', 'music', 'builds', 'server', 'site', 'people', 'misc'];

let ACCOUNTS_KEY = process.env.ACCOUNTS_KEY || '';
try { if (!ACCOUNTS_KEY) ACCOUNTS_KEY = fs.readFileSync(ACCOUNTS_KEY_FILE, 'utf8').trim(); } catch (e) { /* below */ }
if (!ACCOUNTS_KEY) { console.error('No accounts key: set ACCOUNTS_KEY or ACCOUNTS_KEY_FILE.'); process.exit(1); }

fs.mkdirSync(path.join(DATA_DIR, 'pages'), { recursive: true, mode: 0o700 });

// ---- storage ----
// DATA_DIR/wiki.json        { pages: {slug: meta}, recent: [...], settings, bans }
// DATA_DIR/pages/<slug>.json { revs: [{ n, title, cat, body, by, display, at, summary, hidden }] }
function atomic(file, text) { const tmp = file + '.tmp' + process.pid; fs.writeFileSync(tmp, text, { mode: 0o600 }); fs.renameSync(tmp, file); }
const INDEX = path.join(DATA_DIR, 'wiki.json');
let db;
try { db = JSON.parse(fs.readFileSync(INDEX, 'utf8')); } catch (e) { db = null; }
if (!db) db = { pages: {}, recent: [], settings: { edit: 'members' }, bans: [] };
db.pages = Object.assign(Object.create(null), db.pages);
let dbTimer = null;
const saveDb = () => { if (!dbTimer) dbTimer = setTimeout(() => { dbTimer = null; atomic(INDEX, JSON.stringify(db)); }, 300); };
const flush = () => { clearTimeout(dbTimer); dbTimer = null; atomic(INDEX, JSON.stringify(db)); };
for (const sig of ['SIGINT', 'SIGTERM']) process.on(sig, () => { try { flush(); } catch (e) { /* */ } process.exit(0); });

const SLUG_RE = /^[a-z0-9](?:[a-z0-9-]{0,58}[a-z0-9])?$/;
const BAD = new Set(['__proto__', 'constructor', 'prototype']);
const pageFile = (slug) => path.join(DATA_DIR, 'pages', slug + '.json');
const revCache = new Map();
function revsOf(slug) {
  let r = revCache.get(slug);
  if (!r) {
    try { r = JSON.parse(fs.readFileSync(pageFile(slug), 'utf8')).revs; } catch (e) { r = []; }
    revCache.set(slug, r); if (revCache.size > 200) revCache.delete(revCache.keys().next().value);
  }
  return r;
}
const saveRevs = (slug, revs) => { revCache.set(slug, revs); atomic(pageFile(slug), JSON.stringify({ revs })); };
const slugify = (t) => String(t || '').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60).replace(/-+$/, '');
const clean = (s, max) => String(s == null ? '' : s).replace(/\r\n?/g, '\n').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '').slice(0, max);
const oneLine = (s, max) => clean(s, max).replace(/\s+/g, ' ').trim();

function addRecent(e) { db.recent.unshift(e); if (db.recent.length > LIMITS.recent) db.recent.length = LIMITS.recent; }

// write one revision (used by edits, restores, rollbacks and the seed)
function commit(slug, { title, cat, body, summary, kind }, who) {
  const revs = revsOf(slug).slice();
  const prev = revs[revs.length - 1];
  const rev = { n: (prev ? prev.n : 0) + 1, title, cat, body, by: who.username, display: who.display, at: Date.now(), summary: summary || '' };
  revs.push(rev);
  if (revs.length > LIMITS.revsPerPage) revs.splice(1, revs.length - LIMITS.revsPerPage); // keep the first one
  saveRevs(slug, revs);
  const m = db.pages[slug] || { created: rev.at, createdBy: who.username, locked: false, deleted: false };
  Object.assign(m, { title, cat, rev: rev.n, updated: rev.at, by: who.username, display: who.display, size: body.length, links: linksIn(body) });
  if (kind !== 'move') delete m.redirect;
  if (kind === 'create') { m.created = rev.at; m.createdBy = who.username; }
  db.pages[slug] = m;
  addRecent({ slug, title, rev: rev.n, by: who.username, display: who.display, at: rev.at, summary: rev.summary, size: body.length, delta: body.length - (prev ? prev.body.length : 0), kind: kind || 'edit' });
  saveDb();
  return rev;
}
function linksIn(body) { const out = new Set(); const re = /\[\[([^\]|#\n]{1,80})(?:[#|][^\]\n]*)?\]\]/g; let m; while ((m = re.exec(body)) && out.size < 200) { const s = slugify(m[1]); if (s) out.add(s); } return [...out]; }

// first start: put the starter pages in
if (!Object.keys(db.pages).length) {
  try {
    const seed = require('./seed.js');
    for (const p of seed) commit(p.slug, { title: p.title, cat: p.cat, body: p.body.trim() + '\n', summary: 'Starter page', kind: 'create' }, { username: 'hammi.ca', display: 'hammi.ca' });
    flush();
    console.log('seeded', seed.length, 'pages');
  } catch (e) { console.error('seed failed', e.message); }
}

// ---- who is this ----
const who = new Map();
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
    who.set(cookie, { account: a, until: Date.now() + 30000 });
    return a;
  } catch (e) { throw Object.assign(new Error('accounts_down'), { code: 503 }); }
}
const isOwner = (a) => !!a && (a.owner === true || String(a.username).toLowerCase() === OWNER_NAME);
const banned = (a) => !!a && db.bans.includes(String(a.username).toLowerCase());
function canEdit(a, meta) {
  if (!a) return 'signed_out';
  if (isOwner(a)) return null;
  if (banned(a)) return 'banned';
  if (db.settings.edit === 'owner') return 'owner_only';
  if (meta && meta.locked) return 'locked';
  return null;
}
const whoOf = (a) => ({ username: String(a.username), display: oneLine(a.display || a.username, 40) });

// ---- rate limits ----
const hits = new Map();
function limited(key, max, ms) {
  const now = Date.now(); let h = hits.get(key);
  if (!h || now - h.t > ms) { h = { n: 0, t: now }; hits.set(key, h); }
  h.n++;
  if (hits.size > 10000) hits.clear();
  return h.n > max;
}

// ---- http ----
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
const metaOut = (slug, m) => ({ slug, title: m.title, cat: m.cat, rev: m.rev, updated: m.updated, by: m.by, display: m.display, size: m.size, locked: !!m.locked, deleted: !!m.deleted, redirect: m.redirect || undefined, created: m.created });
const revOut = (r, owner) => (r.hidden && !owner ? { n: r.n, title: r.title, cat: r.cat, by: r.by, display: r.display, at: r.at, summary: '', hidden: true, body: null } : { n: r.n, title: r.title, cat: r.cat, by: r.by, display: r.display, at: r.at, summary: r.summary, hidden: !!r.hidden, body: r.body });
const live = (slug) => (Object.hasOwn(db.pages, slug) && !BAD.has(slug) ? db.pages[slug] : null);
// newest revision everyone may see
const shownRev = (revs, owner) => { for (let i = revs.length - 1; i >= 0; i--) if (owner || !revs[i].hidden) return revs[i]; return null; };

async function route(req, res, url, origin, ip) {
  const p = url.pathname;
  const M = req.method;
  if (M === 'GET' && p === '/health') return send(res, 200, { ok: true, pages: Object.keys(db.pages).length });

  const write = M === 'POST';
  if (write) {
    if (!origin || !ORIGINS.has(origin)) return send(res, 403, { error: 'origin' });
    if (!/^application\/json/.test(req.headers['content-type'] || '')) return send(res, 415, { error: 'json_only' });
  } else if (M !== 'GET') return send(res, 405, { error: 'method' });

  const a = await account(req);
  const owner = isOwner(a);

  if (M === 'GET' && p === '/api/me') {
    return send(res, 200, { account: a ? { username: a.username, display: a.display, owner } : null, edit: db.settings.edit, banned: banned(a), cats: CATS, bans: owner ? db.bans : undefined });
  }
  if (M === 'GET' && p === '/api/pages') {
    const pages = [];
    for (const [slug, m] of Object.entries(db.pages)) if (!m.deleted || owner) pages.push(metaOut(slug, m));
    return send(res, 200, { pages });
  }
  if (M === 'GET' && p === '/api/recent') {
    const n = Math.min(200, Math.max(1, Number(url.searchParams.get('limit')) || 50));
    const by = (url.searchParams.get('by') || '').toLowerCase();
    const out = db.recent.filter((e) => (!by || e.by.toLowerCase() === by) && (owner || !(live(e.slug) || {}).deleted)).slice(0, n);
    return send(res, 200, { recent: out });
  }
  if (M === 'GET' && p === '/api/search') {
    const q = oneLine(url.searchParams.get('q'), 80).toLowerCase();
    if (q.length < 2) return send(res, 200, { results: [] });
    const words = q.split(' ').filter(Boolean).slice(0, 6);
    const results = [];
    for (const [slug, m] of Object.entries(db.pages)) {
      if ((m.deleted && !owner) || m.redirect) continue;
      const r = shownRev(revsOf(slug), owner); if (!r) continue;
      const t = m.title.toLowerCase(), b = r.body.toLowerCase();
      let score = 0, ok = true;
      for (const w of words) { const inT = t.includes(w), inB = b.includes(w); if (!inT && !inB) { ok = false; break; } score += (inT ? 10 : 0) + (inB ? 1 : 0); }
      if (!ok) continue;
      if (t === q) score += 50;
      const i = b.indexOf(words[0]);
      const snip = i < 0 ? r.body.slice(0, 140) : r.body.slice(Math.max(0, i - 60), i + 100);
      results.push({ slug, title: m.title, cat: m.cat, score, snip: snip.replace(/\s+/g, ' ') });
    }
    results.sort((x, y) => y.score - x.score);
    return send(res, 200, { results: results.slice(0, 30) });
  }

  // owner tools
  if (p.startsWith('/api/owner/')) {
    if (!write) return send(res, 405, { error: 'method' });
    if (!owner) return send(res, 403, { error: 'owner_only' });
    const b = await readJson(req, 4096);
    if (p === '/api/owner/settings') {
      if (!['members', 'owner'].includes(b.edit)) return send(res, 400, { error: 'bad_mode' });
      db.settings.edit = b.edit; saveDb();
      return send(res, 200, { ok: true, edit: db.settings.edit });
    }
    if (p === '/api/owner/ban' || p === '/api/owner/unban') {
      const u = oneLine(b.username, 40).toLowerCase();
      if (!u || u === OWNER_NAME) return send(res, 400, { error: 'bad_user' });
      db.bans = db.bans.filter((x) => x !== u); if (p === '/api/owner/ban') db.bans.push(u);
      saveDb(); return send(res, 200, { ok: true, bans: db.bans });
    }
    if (p === '/api/owner/rollback') {
      // undo everything one person did in the last `hours` hours: each page goes back to its last revision by someone else
      const u = oneLine(b.username, 40).toLowerCase(); const since = Date.now() - Math.min(720, Math.max(1, Number(b.hours) || 24)) * 3600000;
      if (!u) return send(res, 400, { error: 'bad_user' });
      const done = [];
      for (const [slug, m] of Object.entries(db.pages)) {
        const revs = revsOf(slug); const last = revs[revs.length - 1];
        if (!last || last.by.toLowerCase() !== u || last.at < since) continue;
        let good = null; for (let i = revs.length - 1; i >= 0; i--) if (revs[i].by.toLowerCase() !== u || revs[i].at < since) { good = revs[i]; break; }
        if (good) { commit(slug, { title: good.title, cat: good.cat, body: good.body, summary: `Rolled back edits by ${u}`, kind: 'rollback' }, whoOf(a)); done.push(slug); }
        else { m.deleted = true; addRecent({ slug, title: m.title, rev: m.rev, by: a.username, display: a.display, at: Date.now(), summary: `Removed page made by ${u}`, size: 0, delta: 0, kind: 'delete' }); saveDb(); done.push(slug); }
      }
      return send(res, 200, { ok: true, pages: done });
    }
    return send(res, 404, { error: 'not_found' });
  }

  const m = p.match(/^\/api\/page\/([^/]+)(?:\/(history|rev|save|restore|lock|delete|undelete|hide|rename))?(?:\/(\d+))?$/);
  if (!m) return send(res, 404, { error: 'not_found' });
  let slug; try { slug = decodeURIComponent(m[1]); } catch (e) { return send(res, 400, { error: 'bad_slug' }); }
  if (!SLUG_RE.test(slug) || BAD.has(slug)) return send(res, 400, { error: 'bad_slug' });
  const action = m[2] || '', num = m[3] ? Number(m[3]) : null;
  const meta = live(slug);
  const gone = !meta || (meta.deleted && !owner);

  if (M === 'GET') {
    if (!action) {
      if (gone) return send(res, 404, { error: 'no_page', deleted: !!(meta && meta.deleted), can: canEdit(a, null) === null });
      const r = shownRev(revsOf(slug), owner);
      if (!r) return send(res, 404, { error: 'no_page' });
      const backlinks = [];
      for (const [s, x] of Object.entries(db.pages)) if (s !== slug && !x.deleted && (x.links || []).includes(slug)) backlinks.push({ slug: s, title: x.title });
      return send(res, 200, { page: { ...metaOut(slug, meta), created: meta.created, createdBy: meta.createdBy }, rev: revOut(r, owner), backlinks, can: canEdit(a, meta) === null, why: canEdit(a, meta) });
    }
    if (gone) return send(res, 404, { error: 'no_page' });
    if (action === 'history') {
      const revs = revsOf(slug);
      const list = revs.map((r, i) => ({ n: r.n, by: r.by, display: r.display, at: r.at, summary: r.hidden && !owner ? '' : r.summary, size: r.body.length, delta: r.body.length - (i ? revs[i - 1].body.length : 0), hidden: !!r.hidden })).reverse();
      return send(res, 200, { page: metaOut(slug, meta), history: list });
    }
    if (action === 'rev' && num) {
      const r = revsOf(slug).find((x) => x.n === num);
      if (!r) return send(res, 404, { error: 'no_rev' });
      return send(res, 200, { page: metaOut(slug, meta), rev: revOut(r, owner) });
    }
    return send(res, 405, { error: 'method' });
  }

  // ---- writes ----
  if (action === 'save' || action === 'restore') {
    const why = canEdit(a, meta && !meta.deleted ? meta : null);
    if (why) return send(res, why === 'signed_out' ? 401 : 403, { error: why });
    const b = await readJson(req, LIMITS.body * 4 + 4096);
    let title, cat, body, summary = oneLine(b.summary, LIMITS.summary), kind;
    if (action === 'restore') {
      if (gone) return send(res, 404, { error: 'no_page' });
      const r = revsOf(slug).find((x) => x.n === Number(b.rev));
      if (!r || (r.hidden && !owner)) return send(res, 404, { error: 'no_rev' });
      ({ title, cat, body } = r); summary = summary || `Went back to version ${r.n}`; kind = 'restore';
    } else {
      title = oneLine(b.title, LIMITS.title); body = clean(b.body, LIMITS.body + 1); cat = CATS.includes(b.cat) ? b.cat : 'misc';
      if (!title) return send(res, 400, { error: 'no_title' });
      if (body.length > LIMITS.body) return send(res, 413, { error: 'too_long' });
      if (!body.trim()) return send(res, 400, { error: 'empty' });
      if (body && !body.endsWith('\n')) body += '\n';
      const creating = !meta || meta.deleted;
      if (creating && b.base) return send(res, 409, { error: 'gone' });
      if (!creating && Number(b.base) !== meta.rev) {
        const cur = shownRev(revsOf(slug), owner);
        return send(res, 409, { error: 'conflict', rev: cur ? revOut(cur, owner) : null });
      }
      if (!creating) { const cur = revsOf(slug).at(-1); if (cur && cur.body === body && cur.title === title && cur.cat === cat) return send(res, 200, { ok: true, same: true, rev: cur.n }); }
      if (meta && meta.locked && !owner) return send(res, 403, { error: 'locked' });
      kind = creating ? 'create' : 'edit';
      if (creating && !owner && limited('new:' + a.username, LIMITS.newPagesPerHour, 3600000)) return send(res, 429, { error: 'slow_down' });
      if (creating && meta && meta.deleted) { meta.deleted = false; }
    }
    if (!owner && limited('edit:' + a.username, LIMITS.editsPer10Min, 600000)) return send(res, 429, { error: 'slow_down' });
    const rev = commit(slug, { title, cat, body, summary, kind }, whoOf(a));
    return send(res, 200, { ok: true, rev: rev.n, slug });
  }

  if (!owner) return send(res, a ? 403 : 401, { error: a ? 'owner_only' : 'signed_out' });
  if (!meta) return send(res, 404, { error: 'no_page' });
  const b = await readJson(req, 4096);
  const note = (summary, kind) => { addRecent({ slug, title: meta.title, rev: meta.rev, by: a.username, display: a.display, at: Date.now(), summary, size: meta.size, delta: 0, kind }); saveDb(); };
  if (action === 'lock') { meta.locked = !!b.locked; note(meta.locked ? 'Locked (only the owner can edit)' : 'Unlocked', 'lock'); return send(res, 200, { ok: true, locked: meta.locked }); }
  if (action === 'delete') { meta.deleted = true; note('Deleted the page', 'delete'); return send(res, 200, { ok: true }); }
  if (action === 'undelete') { meta.deleted = false; note('Brought the page back', 'undelete'); return send(res, 200, { ok: true }); }
  if (action === 'hide') {
    const revs = revsOf(slug).slice(); const r = revs.find((x) => x.n === Number(b.rev));
    if (!r) return send(res, 404, { error: 'no_rev' });
    if (r === revs[revs.length - 1] && b.hidden) return send(res, 400, { error: 'hide_latest' }); // restore an older one first
    r.hidden = !!b.hidden; saveRevs(slug, revs);
    return send(res, 200, { ok: true });
  }
  if (action === 'rename') {
    // b.to is the new title (or address). The page and all its versions move; the old address forwards to it.
    const to = slugify(b.to), newTitle = oneLine(b.to, LIMITS.title);
    if (!SLUG_RE.test(to) || BAD.has(to) || to === slug) return send(res, 400, { error: 'bad_slug' });
    if (live(to) && !live(to).deleted) return send(res, 409, { error: 'taken' });
    if (meta.redirect) return send(res, 400, { error: 'is_redirect' });
    const revs = revsOf(slug), last = revs[revs.length - 1];
    saveRevs(to, revs.slice());
    db.pages[to] = { ...meta, deleted: false, links: (meta.links || []).slice() };
    const title = /[A-Z\s]/.test(newTitle) ? newTitle : meta.title;
    if (title !== last.title) commit(to, { title, cat: last.cat, body: last.body, summary: `Moved from ${slug}`, kind: 'move' }, whoOf(a));
    else addRecent({ slug: to, title, rev: last.n, by: a.username, display: a.display, at: Date.now(), summary: `Moved from ${slug}`, size: last.body.length, delta: 0, kind: 'move' });
    commit(slug, { title: meta.title, cat: meta.cat, body: `This page moved to [[${to}|${title}]].\n`, summary: `Moved to ${to}`, kind: 'move' }, whoOf(a));
    Object.assign(meta, { redirect: to, locked: false });
    saveDb();
    return send(res, 200, { ok: true, slug: to });
  }
  return send(res, 405, { error: 'method' });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x');
  try {
    const origin = req.headers.origin;
    if (origin && ORIGINS.has(origin)) {
      res.setHeader('Access-Control-Allow-Origin', origin);
      res.setHeader('Access-Control-Allow-Credentials', 'true');
      res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
      res.setHeader('Access-Control-Max-Age', '600');
    }
    res.setHeader('Vary', 'Origin');
    if (req.method === 'OPTIONS') { res.writeHead(204); return res.end(); }
    const ip = String(req.headers['cf-connecting-ip'] || req.socket.remoteAddress || '');
    if (limited('ip:' + ip, 300, 60000)) return send(res, 429, { error: 'slow_down' });
    return await route(req, res, url, origin, ip);
  } catch (e) {
    const code = e.code && Number.isInteger(e.code) ? e.code : 500;
    if (code === 500) console.error('error', req.method, url.pathname, e.stack || e.message);
    return send(res, code, { error: code === 500 ? 'error' : e.message });
  }
});
server.listen(PORT, HOST, () => console.log('hammi wiki on', HOST + ':' + PORT));
