/* Hammi Chat: a small chat client for Ember servers, made for hammi.ca, written from scratch.
 * Talks to Nookara (sign-in, the saved server list, DMs) and straight to each Ember server (instance) the
 * account is in: REST at <instance>/api/v1, live events on <instance>/gateway. Nothing goes through hammi.ca. */
(() => {
'use strict';

const NOOKARA = 'https://nookara.cc';
const NOOKARA_WS = 'wss://nookara.cc';
const APP_ID = 'app_8df4644bb50d66f71773'; // the Nookara app this client signs in with (My Account > Apps on nookara.cc)
const CLIENT = { name: 'Hammi Chat', version: '0.11.1' };
const LS = { token: 'hammichat_token', user: 'hammichat_user', sessions: 'hammichat_sessions', last: 'hammichat_last', extra: 'hammichat_extra_instances' };

// ───────────────────────── small helpers ─────────────────────────
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const store = {
  get(k, d = null) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); } catch { /* private mode */ } },
};
const SET = Object.assign({ theme: 'auto', accent: 'orange', fs: 14, ts: true, compact: false, click: false, blink: true, sign: true, notify: false, prev: true, mdprev: true, ping: true, pingon: 'mentions', push: false }, store.get('hammichat_settings', {}));
const COLORS = ['#ff4f97', '#57d6e8', '#a184ff', '#f7a6cf', '#ff7ab0', '#8fdcf0', '#c3adff'];
const nameColor = n => COLORS[[...String(n || '?').toLowerCase()].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7) % COLORS.length];
const hostOf = o => { try { return new URL(o).host; } catch { return String(o); } };
const normOrigin = u => {
  let s = String(u || '').trim();
  if (!s) return null;
  if (!/^https?:\/\//i.test(s)) s = 'https://' + s;
  try { const x = new URL(s); return x.protocol === 'https:' || /^(localhost|127\.)/.test(x.hostname) ? x.origin : null; } catch { return null; }
};
const toMs = t => (typeof t === 'number' ? (t < 1e12 ? t * 1000 : t) : Date.parse(t) || Date.now());
const hhmm = t => { const d = new Date(toMs(t)); return d.getHours() + ':' + String(d.getMinutes()).padStart(2, '0'); };
const dayOf = t => new Date(toMs(t)).toDateString();
const nonce = () => Math.random().toString(36).slice(2) + Date.now().toString(36);
const sleep = ms => new Promise(r => setTimeout(r, ms));
const backoff = n => Math.min(30000, 1000 * 2 ** Math.min(n, 5)) + Math.random() * 1000;

// ───────────────────────── state ─────────────────────────
const S = {
  token: store.get(LS.token), me: store.get(LS.user), demo: false,
  insts: new Map(),          // origin -> { origin, info, session, user, ws, status, servers: [], retry, timer, acks: Map }
  detail: {},                // skey -> { server, categories, channels }
  members: {},               // skey -> [member]
  msgs: {},                  // vkey -> { list, hasMore, loading, loaded }
  unread: {}, mentions: {},  // vkey -> bool / count
  dms: [],                   // [{ username, unread, last_message }]
  typing: {},                // vkey -> { name: until }
  view: { kind: 'home' },
  replyTo: null,             // { id, who, text }
  editing: null,             // { id, vkey }
  home: { ws: null, status: 'closed', retry: 0 },
  lastSent: {},              // vkey -> message id (for ↑ edit)
  presence: {},              // username -> { status, ... } from Nookara
  emojiUrls: {},             // eid -> url
  session: null,             // GET /bonfire/session
  sigs: {},                  // message key -> 'ok' | 'bad'
  sdms: [],                  // DMs hosted on Ember homeservers (people on other homeservers), as Nookara's /api/v2/social/dms points at them
  far: { friends: [], incoming: [], outgoing: [], blocked: [] }, // friends on other homeservers (/api/v2/social/friends)
  nkf: { friends: [], incoming: [], outgoing: [] },              // Nookara friends (/friends, /friends/requests)
  farPresence: {},           // stable id -> status, for friends on other homeservers
  dmReq: {},
  faces: {},                 // Nookara id -> their public face with name look (null: none)
  dyn: {},                   // origin|cid -> a dynamic channel's view, plugin, logs
  cmds: {},                  // origin|sid -> the bots' slash commands                 // lower-case username -> a message request between us: { incoming, id } | { outgoing, left }
};
const HC = window.HammiCrypto;
const skey = (origin, sid) => origin + '|' + sid;
const vkeyOf = v => v.kind === 'forum' ? `f|${v.origin}|${v.cid}` : v.kind === 'channel' ? `c|${v.origin}|${v.cid}` : v.kind === 'dm' ? `d|${String(v.user).toLowerCase()}` : 'home';

// ───────────────────────── Nookara REST ─────────────────────────
async function nk(path, opts = {}) {
  if (S.demo) throw Object.assign(new Error('demo'), { status: 0 });
  const headers = { ...(typeof opts.body === 'string' ? { 'Content-Type': 'application/json' } : {}), ...(S.token ? { Authorization: `Bearer ${S.token}` } : {}), ...(opts.headers || {}) };
  let res;
  try { res = await fetch(NOOKARA + path, { ...opts, headers }); } catch { throw Object.assign(new Error('nookara_unreachable'), { status: 0 }); }
  HC?.noteClock(res.headers.get('date'));
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    // only the sign-in check itself ends the session: a 401 from any other route (a permission this app doesn't have,
    // a route apps can't use) is just that request failing
    if (res.status === 401 || res.status === 403) console.warn('Hammi Chat: Nookara refused', path, res.status, data.error);
    throw Object.assign(new Error(data.error || 'request_failed'), { status: res.status, data });
  }
  return data;
}

// ───────────────────────── sign-in (Nookara app popup) ─────────────────────────
function bootLine(text, cls = '') { const d = document.createElement('div'); if (cls) d.className = cls; d.textContent = text; $('boot-lines').appendChild(d); }
function showLogin(note) {
  $('boot-lines').innerHTML = '';
  bootLine('HAMMI CHAT v' + CLIENT.version);
  bootLine('> an open chat protocol client for hammi.ca');
  if (note) bootLine('! ' + note, 'bad');
  if (!APP_ID) bootLine('! sign-in is not set up yet (no Nookara app id)', 'bad');
  bootLine('> waiting for sign-in_');
  $('signin').disabled = !APP_ID;
  $('login').hidden = false;
  $('signin').focus();
  hammiMe().then(hammiLine);
}
// ───────────────────────── hammi.ca account ─────────────────────────
// A hammi.ca account can keep a linked Nookara sign-in. Then this page signs in from it, with no pop-up.
const HA = window.HammiAccount || null;
let hammiAcct = null;
async function hammiMe() { try { hammiAcct = HA ? (await HA.me(true)).account : null; } catch { hammiAcct = null; } return hammiAcct; }
async function tokenFromHammi() {
  if (!HA || !(await hammiMe())?.nookara?.chat) return false;
  const t = await HA.chatToken();
  if (!t?.token) return false;
  S.token = t.token; S.fromHammi = true; store.set(LS.token, t.token); store.set('hammichat_from_hammi', true);
  return true;
}
async function linkToHammi(token) {
  if (!HA || !hammiAcct) return;
  try { await HA.linkNookara(token); store.set('hammichat_from_hammi', true); bootLine(`> linked to your hammi.ca account @${hammiAcct.username}`, 'ok'); }
  catch (e) { if (e.message === 'nookara_taken') bootLine('! this Nookara account is linked to a different hammi.ca account', 'bad'); }
}
function hammiLine() {
  const el = $('hammi-line');
  if (!el) return;
  el.replaceChildren();
  const a = document.createElement('a');
  if (hammiAcct) {
    el.append(`hammi.ca: signed in as @${hammiAcct.username}. `);
    if (!hammiAcct.nookara?.chat) el.append('Sign in with Nookara once and it is linked to your account, so next time this happens by itself.');
  } else {
    a.href = '/account/?back=/chat/'; a.textContent = 'Sign in to your hammi.ca account';
    el.append(a, ' to skip this step next time. Link Nookara to it once, and Hammi Chat signs in from it on any device.');
  }
}
async function signIn() {
  if (!APP_ID) return;
  const btn = $('signin');
  btn.disabled = true;
  const win = window.open('about:blank', 'nookara-signin', 'popup=yes,width=480,height=680');
  try {
    bootLine('> asking Nookara for a sign-in code...');
    const { code } = await nk('/auth/ext-code', { method: 'POST', body: JSON.stringify({ app_id: APP_ID }) });
    if (!code) throw new Error('no_code');
    const url = `${NOOKARA}/login?code=${encodeURIComponent(code)}`;
    if (win && !win.closed) win.location.href = url;
    else { bootLine('! pop-up blocked: allow pop-ups for hammi.ca, or use this link', 'bad'); const a = document.createElement('a'); a.href = url; a.target = '_blank'; a.rel = 'opener'; a.textContent = '> open Nookara sign-in'; $('boot-lines').appendChild(a); }
    bootLine('> approve Hammi Chat in the Nookara window');
    const grant = await waitForGrant(code, win);
    bootLine('> exchanging the grant for a token...');
    const r = await nk('/auth/ext-code/exchange', { method: 'POST', body: JSON.stringify({ code, grant }) });
    if (!r.token) throw new Error('no_token');
    S.token = r.token; store.set(LS.token, r.token);
    bootLine('> signed in', 'ok');
    await linkToHammi(r.token);
    await start();
  } catch (e) {
    try { win?.close(); } catch { /* fine */ }
    bootLine('! sign-in failed: ' + (e.message === 'declined' ? 'cancelled' : e.message === 'origin_not_authorized' ? 'this site is not an authorized URL of the app' : e.message), 'bad');
    btn.disabled = false;
  }
}
function waitForGrant(code, win) {
  return new Promise((resolve, reject) => {
    let done = false;
    const finish = (fn, v) => { if (done) return; done = true; removeEventListener('message', onMsg); clearInterval(poll); fn(v); };
    const onMsg = ev => {
      if (ev.origin !== NOOKARA) return;
      const d = ev.data;
      if (!d || typeof d !== 'object') return;
      if (d.type === 'nookara_app_grant' && d.grant && (!d.code || d.code === code)) finish(resolve, d.grant);
      if (d.type === 'nookara_app_declined' || d.error === 'declined') finish(reject, new Error('declined'));
    };
    addEventListener('message', onMsg);
    // the window was closed without an answer: /auth/ext-code/status says whether it was approved (it never returns the token)
    const poll = setInterval(async () => {
      if (!win || !win.closed) return;
      await sleep(800);
      if (!done) finish(reject, new Error('declined'));
    }, 1000);
  });
}
function signedOut(note) {
  for (const c of S.insts.values()) { try { c.ws?.close(); } catch { /* gone */ } clearTimeout(c.timer); }
  try { S.home.ws?.close(); } catch { /* gone */ }
  if (S.fromHammi || store.get('hammichat_from_hammi')) { HA?.forgetChatToken(); S.fromHammi = false; store.set('hammichat_from_hammi', null); }
  S.insts.clear(); S.token = null; S.me = null;
  store.set(LS.token, null); store.set(LS.user, null); store.set(LS.sessions, null);
  render();
  showLogin(note);
}
async function signOut() {
  if (S.demo) { location.href = location.pathname; return; }
  for (const c of S.insts.values()) if (c.session) fetch(`${c.origin}/api/v1/auth/logout`, { method: 'POST', headers: { Authorization: `Bearer ${c.session}` }, keepalive: true }).catch(() => {});
  if (S.token) await fetch(NOOKARA + '/bonfire/sign-out', { method: 'POST', headers: { Authorization: `Bearer ${S.token}` } }).catch(() => {});
  signedOut('Signed out.');
}

// ───────────────────────── instances ─────────────────────────
const sessions = () => store.get(LS.sessions, {}) || {};
const saveSession = (origin, s) => { const all = sessions(); if (s) all[origin] = s; else delete all[origin]; store.set(LS.sessions, all); };

async function plain(origin, path, body) {
  let res;
  try { res = await fetch(origin + path, { method: body ? 'POST' : 'GET', headers: body ? { 'Content-Type': 'application/json' } : {}, body: body ? JSON.stringify(body) : undefined }); }
  catch { throw Object.assign(new Error('server_unreachable'), { status: 0 }); }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error(data.error || 'request_failed'), { status: res.status, data });
  return data;
}
async function api(c, path, opts = {}, retry = true) {
  if (S.demo) return demoApi(c, path, opts);
  if (!c.session) throw Object.assign(new Error('not_connected'), { status: 401 });
  let res;
  try {
    res = await fetch(c.origin + '/api/v1' + path, { ...opts, headers: { ...(typeof opts.body === 'string' ? { 'Content-Type': 'application/json' } : {}), Authorization: `Bearer ${c.session}`, ...(opts.headers || {}) } });
  } catch { throw Object.assign(new Error('server_unreachable'), { status: 0 }); }
  if (res.status === 401 && retry && await newSession(c).then(() => true, () => false)) return api(c, path, opts, false);
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error(data.error || 'request_failed'), { status: res.status, data });
  return data;
}
// Ember protocol v2: /.well-known/ember (the old /.well-known/bonfire as a fallback), old and new names both accepted
const isEmberSoftware = s => s === 'ember-server' || s === 'bonfire-server';
const isNookaraMode = v => v === 'nookara' || v === 'velora';
async function discover(origin) {
  let info = null, reached = false;
  for (const path of ['/.well-known/ember', '/.well-known/bonfire']) {
    let res;
    try { res = await fetch(origin + path, { cache: 'no-store' }); } catch { continue; }
    reached = true;
    const d = await res.json().catch(() => null);
    if (res.ok && d && isEmberSoftware(d.software)) { info = d; break; }
  }
  if (!info) throw new Error(reached ? 'not_an_ember_server' : 'server_unreachable');
  return info;
}
// how this account signs in there:
//  'nookara' = a server whose accounts are Nookara accounts (Nookara signs an instance token),
//  'remote'  = a v2 homeserver with its own accounts that lets other homeservers in (Nookara signs a remote token),
//  'local'   = an account of that server itself (username + password, asked in a window)
function signInKind(info) {
  if (isNookaraMode(info?.accounts_mode) || info?.accounts?.nookara_identity === true) return 'nookara';
  const acc = info?.federation?.accepts_remote ?? info?.accounts?.remote_accounts?.mode;
  if (S.token && acc && acc !== 'none') return 'remote';
  return 'local';
}
async function newSession(c, { tryRemote = true } = {}) {
  c.session = null; saveSession(c.origin, null);
  const kind = signInKind(c.info);
  if (kind === 'nookara') {
    const t = await nk('/bonfire/instance-token', { method: 'POST', body: JSON.stringify({ instance: c.origin }) });
    const r = await plain(c.origin, '/api/v1/auth/nookara', { token: t.token }).catch(e => (e.status === 404 ? plain(c.origin, '/api/v1/auth/velora', { token: t.token }) : Promise.reject(e)));
    c.session = r.session; c.user = r.user || c.user; c.how = 'nookara'; saveSession(c.origin, r.session);
    return;
  }
  if (kind === 'remote' && tryRemote) {
    try {
      const t = await nk('/api/v2/auth/remote-token', { method: 'POST', body: JSON.stringify({ audience: c.origin }) });
      const url = /^https:\/\//.test(c.info?.federation?.remote_url || '') && new URL(c.info.federation.remote_url).origin === c.origin ? c.info.federation.remote_url : c.origin + '/api/v2/auth/remote';
      const r = await plainUrl(url, { token: t.token });
      c.session = r.access_token; c.user = r.account ? { id: r.account.id, username: r.account.handle || r.account.username, display_name: r.account.display_name, remote: true } : c.user; c.how = 'remote';
      saveSession(c.origin, c.session); // (an hour: a 401 asks Nookara for a fresh one)
      return;
    } catch (e) {
      // this server doesn't take Nookara accounts: fall back to an account of its own
      if (!(e.status >= 400 && e.status < 500)) throw e;
      c.remoteRefused = e.message;
    }
  }
  if (!c.info?.accounts?.hosts_accounts && !c.info?.login && c.info?.accounts_mode !== 'local') throw new Error('no_way_to_sign_in');
  throw new Error('login_needed');
}
// a domain may hand its homeserver to another address ("homeserver": "https://hs.example" in its /.well-known/ember): one step only
async function homeOf(origin) {
  try {
    const d = await (await fetch(origin + '/.well-known/ember', { cache: 'no-store' })).json();
    if (typeof d?.homeserver === 'string') { const o = normOrigin(d.homeserver); if (o && /^https:/.test(o)) return o; }
  } catch { /* not a v2 domain */ }
  return origin;
}
async function plainUrl(url, body) {
  let res;
  try { res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }); }
  catch { throw Object.assign(new Error('server_unreachable'), { status: 0 }); }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error(data.error || 'request_failed'), { status: res.status, data });
  return data;
}
// a server with its own accounts: sign in with a username and password there (never sent anywhere else)
const LOGIN_ERR = { invalid_credentials: 'Wrong username or password.', account_pending: 'That account is still waiting for an admin to approve it.', password_login_disabled: 'This server only signs in through its own web page.', rate_limited: 'Too many tries. Wait a bit.', banned: 'That account is banned here.' };
async function localLogin(c, note = '') {
  if (c.asking) return;
  c.asking = true;
  try {
    const name = c.info?.homeserver?.name || c.info?.name || hostOf(c.origin);
    const v = await ask({ title: 'sign in', tag: hostOf(c.origin), text: `${name} uses its own accounts.`, hint: note || (c.remoteRefused ? "It doesn't let Nookara accounts in, so sign in with an account made there." : 'Sign in with an account made on that server.'), placeholder: 'username', password: true, ok: 'sign in', check: x => (/^[A-Za-z0-9_.@-]{2,64}$/.test(x) ? '' : 'that is not a username') });
    if (!v) { setStatus(c, 'login'); return; }
    try {
      const r = await plain(c.origin, '/api/v1/auth/login', { username: v.user.replace(/@.*$/, ''), password: v.pass });
      c.session = r.session; c.user = r.user || c.user; c.how = 'local'; saveSession(c.origin, r.session);
      c.asking = false; openGateway(c);
    } catch (e) { c.asking = false; localLogin(c, LOGIN_ERR[e.message] || 'Sign-in failed: ' + e.message); return; }
  } finally { c.asking = false; }
}
// hidden: a homeserver that only hosts a DM I'm in (not in my server list, not in the rail)
function addInstance(origin, { hidden = false } = {}) {
  let c = S.insts.get(origin);
  if (c) return c;
  c = { origin, hidden, info: null, session: sessions()[origin] || null, user: null, ws: null, status: 'connecting', servers: [], retry: 0, timer: null, acks: new Map() };
  S.insts.set(origin, c);
  connect(c);
  return c;
}
async function connect(c) {
  if (S.demo || c.busy) return;
  c.busy = true; clearTimeout(c.timer);
  try {
    setStatus(c, 'connecting');
    if (!c.info) c.info = await discover(c.origin);
    if (!c.session) await newSession(c);
    openGateway(c);
  } catch (e) {
    if (e.message === 'login_needed') { setStatus(c, 'login'); localLogin(c); return; }
    setStatus(c, 'error', e.message);
    if (!['not_an_ember_server', 'no_way_to_sign_in'].includes(e.message) && !(e.status >= 400 && e.status < 500 && e.status !== 429)) retryLater(c);
  } finally { c.busy = false; }
}
function retryLater(c, min = 0) {
  clearTimeout(c.timer);
  if (!S.insts.has(c.origin)) return;
  c.timer = setTimeout(() => connect(c), Math.max(min, backoff(c.retry++)));
}
function setStatus(c, status, error = null) { c.status = status; c.error = error; renderLeft(); renderStatus(); }
function openGateway(c) {
  if (c.ws && c.ws.readyState <= 1) return;
  const ws = new WebSocket(c.origin.replace(/^http/, 'ws') + '/gateway');
  c.ws = ws;
  ws.onopen = () => ws.send(JSON.stringify({ type: 'auth', session: c.session, client: CLIENT }));
  ws.onmessage = e => { if (c.ws !== ws || typeof e.data !== 'string') return; let m; try { m = JSON.parse(e.data); } catch { return; } onInstFrame(c, m); };
  ws.onclose = ev => {
    if (c.ws !== ws) return;
    c.ws = null;
    if (!S.insts.has(c.origin)) return;
    if (ev.code === 4003) { setStatus(c, 'banned'); return; }
    if (ev.code === 4001) { newSession(c).then(() => openGateway(c), err => { if (err.message === 'login_needed') { setStatus(c, 'login'); localLogin(c); return; } setStatus(c, 'error', err.message); retryLater(c); }); return; }
    setStatus(c, 'closed');
    retryLater(c, ev.code === 4010 ? 3000 : ev.code === 4008 ? 15000 : 0);
  };
}
// a homeserver connection, made when needed (a DM it hosts): -> the instance once it is signed in and live, or null
async function ensureHost(origin) {
  const o = normOrigin(origin);
  if (!o || S.demo) return null;
  const c = S.insts.get(o) || addInstance(o, { hidden: true });
  for (let i = 0; i < 50 && !(c.session && c.ws?.readyState === 1 && c.status === 'open'); i++) {
    if (['error', 'banned', 'restricted'].includes(c.status) && i > 5) break;
    await sleep(200);
  }
  return c.session ? c : null;
}
const sendInst = (c, obj) => { if (c?.ws?.readyState === 1) { c.ws.send(JSON.stringify(obj)); return true; } return false; };
setInterval(() => { for (const c of S.insts.values()) sendInst(c, { type: 'ping' }); if (S.home.ws?.readyState === 1) S.home.ws.send('{"type":"ping"}'); }, 25000);

async function loadServers(c) {
  const d = await api(c, '/servers');
  c.servers = d.servers || [];
  await Promise.all(c.servers.map(s => loadDetail(c, s.sid).catch(() => null)));
  renderLeft();
  restoreView();
}
async function loadDetail(c, sid) {
  const d = await api(c, `/servers/${encodeURIComponent(sid)}`);
  S.detail[skey(c.origin, sid)] = { server: d.server || c.servers.find(s => s.sid === sid) || { sid }, categories: d.categories || [], channels: d.channels || [], roles: d.roles || [] };
  for (const ch of d.channels || []) if (ch.unread) S.unread[`c|${c.origin}|${ch.cid}`] = true;
  return d;
}
async function loadMembers(c, sid) {
  const d = await api(c, `/servers/${encodeURIComponent(sid)}/members`);
  S.members[skey(c.origin, sid)] = d.members || [];
  watchPresence((d.members || []).filter(m => !m.bot && (isNookaraMode(m.kind) || m.nookara_id || m.velora_id)).slice(0, 400).map(m => m.username));
  renderRight();
}

// ───────────────────────── DMs on homeservers (Ember protocol v2, people on other homeservers) ─────────────────────────
// Such a DM lives on one homeserver (its host) as a hidden one-channel community. Nookara keeps a pointer to it; this client
// signs in to the host (a cross-homeserver token) and reads and writes its channel like any other. Every message is sealed.
const sdmAt = (origin, cid) => S.sdms.find(d => d.host_origin === origin && d.channel === cid) || null;
const sdmById = id => S.sdms.find(d => d.id === id) || null;
// the stable id of a message's author: the host's own accounts go by their short id there (l:5), everyone else in full
function senderOf(author, dm) {
  const raw = author?.account ?? author?.id;
  if (raw == null || raw === '') return null;
  const s = String(raw);
  return s.includes('@') ? HC.normId(s) : `${s}@${dm.host}`;
}
// a message as the log shows it: a homeserver DM's envelope opened on this device
async function prep(c, m) {
  const dm = m && sdmAt(c.origin, m.channel);
  if (!dm || !m.enc || !HC) return m;
  const o = await HC.openHs(m, dm, senderOf(m.author, dm));
  const open = o.state === 'open';
  const rp = m.reply || (m.reply_to && typeof m.reply_to === 'object' ? m.reply_to : null);
  return { ...m, body: open ? o.text : null, sealed: o.state, encFiles: open ? o.files : [], dmSig: open ? o.signature : null, quote: open ? o.quote : null,
    ...(rp ? { reply: { ...rp, body: rp.gone ? '' : (open && o.quote?.s) || rp.body } } : {}) };
}
// display names: a DM's title is the other people in it
const farName = p => String(p?.display_name || '').trim() || String(p?.handle || '').replace(/@/, '~') || String(p?.id || '?');
function dmTitle(dm) {
  if (dm?.name) return dm.name;
  const mine = HC?.myStable();
  const others = (dm?.members || []).filter(x => HC.normId(x.id) !== mine);
  return others.length ? others.map(farName).join(', ') : dm?.group ? 'group' : 'just you';
}

function onInstFrame(c, m) {
  switch (m.type) {
    case 'pong': return;
    case 'chat_read_sync': { const cid = m.cid || m.channel; if (cid) { S.unread[`c|${c.origin}|${cid}`] = false; renderLeft(); } return; }
    case 'auth_success': c.user = m.user || c.user; c.isAdmin = !!m.instance_admin; sendInst(c, { type: 'chat_hello' }); return;
    case 'chat_ready':
      c.retry = 0; setStatus(c, 'open');
      loadServers(c).then(() => { loadEmojis().then(() => renderLog()); const v = S.view; for (const k of Object.keys(S.dyn)) if (k.startsWith(c.origin + '|')) loadDyn(c.origin, k.slice(c.origin.length + 1)); if (v.kind === 'channel' && v.origin === c.origin && !(isDyn(v) && showsPage(chanOf(v.origin, v.sid, v.cid), dynOf(v)))) { S.msgs[vkeyOf(v)] = null; loadMessages(v); } }).catch(e => sys('could not load servers on ' + hostOf(c.origin) + ': ' + e.message, 'err'));
      return;
    case 'instance_restarting': sys(hostOf(c.origin) + ' is restarting...'); return;
    case 'account_restricted': setStatus(c, 'restricted', m.message || 'Ember is switched off for this account.'); return;
    case 'chat_message': if (sdmAt(c.origin, m.message?.channel)) prep(c, m.message).then(x => addMessage(c, x)); else addMessage(c, m.message); return;
    case 'chat_message_update': prep(c, m.message).then(nm => updateMessage(`c|${c.origin}|${m.message?.channel}`, m.message?.id, x => ({ ...x, ...nm, reactions: nm.reactions || x.reactions, poll: nm.poll ? { ...nm.poll, mine: nm.poll.mine ?? x.poll?.mine ?? [] } : x.poll, captcha: nm.captcha ? { ...nm.captcha, mine: nm.captcha.mine ?? x.captcha?.mine } : x.captcha }))); return;
    case 'chat_message_delete': removeMessage(`c|${c.origin}|${m.channel}`, m.id); return;
    case 'chat_poll': if (m.poll) updateMessage(`c|${c.origin}|${m.channel}`, m.id, x => ({ ...x, poll: { ...m.poll, mine: m.poll.mine ?? x.poll?.mine ?? [] } })); return;
    case 'chat_captcha': if (m.captcha) updateMessage(`c|${c.origin}|${m.channel}`, m.id, x => ({ ...x, captcha: { ...m.captcha, mine: m.captcha.mine ?? x.captcha?.mine } })); return;
    case 'chat_forum_post': case 'chat_forum_post_delete': {
      const k = skey(c.origin, m.server), d = S.detail[k];
      if (!d) return;
      const rest = d.channels.filter(ch => ch.cid !== (m.post?.cid || m.cid));
      S.detail[k] = { ...d, channels: m.type === 'chat_forum_post' && m.post ? [...rest, { ...(d.channels.find(ch => ch.cid === m.post.cid) || {}), ...m.post, forum: m.channel }] : rest };
      if (S.view.kind === 'forum' && S.view.cid === m.channel) renderLog();
      renderLeft();
      return;
    }
    case 'dynamic_view': case 'dynamic_log': case 'dynamic_status': case 'dynamic_refresh': onDyn(c, m); return;
    case 'chat_interaction_modal': openModal(c, m); return;
    case 'chat_commands_update': delete S.cmds[skey(c.origin, m.server)]; return;
    case 'chat_interaction_message': {
      const x = m.message; if (!x) return;
      if (m.op === 'delete') removeMessage(`c|${c.origin}|${m.channel}`, x.id);
      else if (m.op === 'update') updateMessage(`c|${c.origin}|${m.channel}`, x.id, y => ({ ...y, ...x, ephemeral: true }));
      else addMessage(c, { ...x, channel: m.channel, ephemeral: true });
      return;
    }
    case 'chat_message_pinned': updateMessage(`c|${c.origin}|${m.channel}`, m.id || m.message?.id, x => ({ ...x, pinned: m.pinned !== false })); return;
    case 'chat_stickers_update': if (m.server) { STK.srv[skey(c.origin, m.server)] = { list: (m.stickers || []).map(x => ({ ...x, url: iconOf(c.origin, x.url) })).filter(x => x.url), max: STK.srv[skey(c.origin, m.server)]?.max || 30 }; if (!$('gifs').hidden && P.tab === 'stk') drawStickers(); } return;
    case 'chat_reactions': updateMessage(`c|${c.origin}|${m.channel}`, m.id, x => ({ ...x, reactions: m.reactions })); return;
    case 'chat_typing': setTyping(`c|${c.origin}|${m.channel}`, m.username, m.typing !== false); return;
    case 'chat_ack': if (m.message && sdmAt(c.origin, m.message.channel)) prep(c, m.message).then(x => settle(c, m.nonce, x)); else settle(c, m.nonce, m.message); return;
    case 'chat_error': {
      const p = c.acks.get(m.nonce);
      if (p && p.resend && (p.resendOn || SIGN_REFUSED).has(m.error)) { c.acks.delete(m.nonce); p.resend(); return; }
      if (p) { c.acks.delete(m.nonce); updateMessage(p.vkey, p.id, x => ({ ...x, pending: false, failed: m.error || 'failed' })); }
      if (!['chat_typing', 'chat_read'].includes(m.request)) sys(`${hostOf(c.origin)}: ${m.message || m.error}`, 'err');
      return;
    }
    case 'chat_ephemeral': if (m.message) addMessage(c, { ...m.message, ephemeral: true }); return;
    case 'chat_channels_update': {
      const k = skey(c.origin, m.server), d = S.detail[k];
      // (an update has no forum posts: the ones already here stay)
      if (d && m.channels) { S.detail[k] = { ...d, categories: m.categories ?? d.categories, channels: [...m.channels.map(ch => ({ ...(d.channels.find(x => x.cid === ch.cid) || {}), ...ch })), ...d.channels.filter(x => x.forum && !m.channels.some(ch => ch.cid === x.cid))] }; renderLeft(); }
      else if (m.server) loadDetail(c, m.server).then(renderLeft, () => {});
      return;
    }
    case 'chat_server_update': if (m.server) loadDetail(c, m.server.sid || m.server).then(renderLeft, () => {}); return;
    case 'chat_server_added': case 'chat_server_removed': case 'chat_perms_changed': case 'chat_roles_update': loadServers(c).catch(() => {}); return;
    case 'chat_member_update': case 'chat_members_stale': { const v = S.view; if (v.kind === 'channel' && v.origin === c.origin) loadMembers(c, v.sid).catch(() => {}); return; }
    case 'chat_timeout': sys(m.until ? `You are timed out on ${hostOf(c.origin)} until ${new Date(toMs(m.until)).toLocaleTimeString()}.` : 'Your timeout ended.'); return;
    default: return;
  }
}

// ───────────────────────── Nookara home socket (DMs) ─────────────────────────
function openHome() {
  if (S.demo || !S.token || (S.home.ws && S.home.ws.readyState <= 1)) return;
  const ws = new WebSocket(NOOKARA_WS);
  S.home.ws = ws; S.home.status = 'connecting'; renderStatus();
  ws.onopen = () => ws.send(JSON.stringify({ type: 'auth_token', token: S.token, client: CLIENT }));
  ws.onmessage = e => { if (typeof e.data !== 'string') return; let m; try { m = JSON.parse(e.data); } catch { return; } onHomeFrame(m); };
  ws.onclose = () => {
    if (S.home.ws !== ws) return;
    S.home.ws = null; S.home.status = 'closed'; renderStatus();
    if (S.token && !S.home.noRetry) setTimeout(openHome, backoff(S.home.retry++));
  };
}
// a raw /im message -> what the log shows. Encrypted ones are opened with this device's keys (e2ee.js)
async function imToMsg(m) {
  const o = m.enc && HC ? await HC.openDm(m) : { state: m.enc ? 'locked' : 'plain' };
  const open = o.state === 'open';
  return {
    id: 'im' + m.id, imId: m.id, raw: m, created_at: toMs(m.sent_at || m.created_at), edited_at: m.edited_at ? toMs(m.edited_at) : null,
    author: m.from_system ? null : { username: m.from }, system: !!m.from_system, reactions: m.reactions,
    body: m.enc ? (open ? o.text : null) : m.body, sealed: m.enc ? o.state : null, encFiles: open ? o.files : [], dmSig: open ? o.signature : null, quote: open ? o.quote : null,
    reply: m.reply ? { author: { username: m.reply.from }, body: m.reply.gone ? 'deleted message' : (open && o.quote?.s) || m.reply.body } : null,
  };
}
function onHomeFrame(m) {
  switch (m.type) {
    case 'auth_success': S.home.retry = 0; S.home.ws?.send(JSON.stringify({ type: 'chat_hello' })); return;
    case 'chat_ready': case 'ready':
      S.home.status = 'open'; S.home.retry = 0;
      if (m.you?.username) { S.me = m.you.username; store.set(LS.user, S.me); if (m.you.presence) S.presence[S.me] = m.you.presence; }
      lastActive = 0; noteActive();
      renderStatus(); loadDMs(); rewatchPresence();
      return;
    case 'presence_bulk': for (const x of m.presences || []) S.presence[x.username] = x.presence; renderRight(); renderLeft(); return;
    case 'presence_update': if (m.username) { S.presence[m.username] = m.presence; renderRight(); renderLeft(); } return;
    case 'e2ee_keys_changed': if (m.username) HC?.forgetBundle(m.username); return;
    case 'e2ee_link_request': sys('A device or app is asking to read your DMs. Approve it in the Ember app (Settings > Privacy) only if you started it.'); return;
    case 'auth_error': case 'auth_failed':
      if (['invalid_token', 'token_expired', 'banned'].includes(m.error)) signedOut('Your Nookara sign-in ended. Sign in again.');
      else if (m.error === 'maintenance') { S.home.retry = 4; } // (closes; tried again with the slow backoff)
      else { console.warn('Hammi Chat: Nookara socket said', m.error); sys('Live DMs are unavailable: ' + (m.message || m.error || 'Nookara refused the connection')); S.home.noRetry = true; }
      return;
    case 'im_received': case 'im_sent': { (async () => {
      const msg = m.message; if (!msg) return;
      const other = m.type === 'im_sent' || msg.from === S.me ? msg.to : msg.from;
      const vk = `d|${String(other).toLowerCase()}`;
      const nm = await imToMsg(msg);
      const n = m.nonce || msg.nonce;
      if (n && settleDm(n, nm)) return;
      pushMsg(vk, nm);
      if (m.type === 'im_received') { setTyping(vk, other, false); if (vkeyOf(S.view) !== vk || document.hidden) { S.unread[vk] = true; ping('dm'); notify(other, nm.body || 'sent a message'); } else markDmRead(other); }
      loadDMs();
    })(); return; }
    case 'im_ack': if (m.message) imToMsg(m.message).then(nm => settleDm(m.nonce, nm)); return;
    case 'im_error': { const p = dmAcks.get(m.nonce); if (p) { dmAcks.delete(m.nonce); updateMessage(p.vkey, p.id, x => ({ ...x, pending: false, failed: m.error })); } sys('DM failed: ' + (m.message || m.error), 'err'); return; }
    case 'im_deleted': { const u = String(m.with || '').toLowerCase(); removeMessage(`d|${u}`, 'im' + m.id); return; }
    case 'im_edited': { const u = String(m.with || '').toLowerCase(); if (m.message) imToMsg(m.message).then(nm => updateMessage(`d|${u}`, nm.id, () => nm)); return; }
    case 'dm_typing': setTyping(`d|${String(m.from).toLowerCase()}`, m.from, m.typing !== false); return;
    case 'im_read_sync': if (m.with) { S.unread[`d|${String(m.with).toLowerCase()}`] = false; renderLeft(); } return;
    case 'friend_request': sys(`${m.from || m.from_username || 'Someone'} sent you a friend request. Type /friends to answer it.`); loadSocialSoon(); return;
    case 'friend_request_accepted': loadSocialSoon(); return;
    // friends and DMs on other homeservers (Nookara's /api/v2/social speaks through this socket too)
    case 'social_friends_update': case 'social_dm_update': case 'social_dm_remove': loadSocialSoon(); return;
    case 'social_presence': if (m.id) { S.farPresence[HC.normId(m.id)] = m.status; renderLeft(); if (S.view.dm) renderRight(); if (!$('friends').hidden) renderFriends(); } return;
    case 'social_dm_activity': {
      const id = typeof m.dm === 'string' ? m.dm : m.dm?.id, dm = sdmById(id);
      if (!dm) { loadSocialSoon(); return; }
      dm.updated_at = Date.now();
      if (S.view.dm !== id || document.hidden) { dm.unread = (dm.unread || 0) + Math.max(1, Number(m.count) || 1); dm.mention ||= !!m.mention; ping('dm'); notify(dmTitle(dm), `${m.sender?.display_name ? m.sender.display_name + ' ' : ''}sent a message`); }
      renderLeft();
      return;
    }
    case 'dm_request': case 'dm_request_update': loadSocialSoon(); if (m.username || m.from) loadMessagesFresh(m.username || m.from); return;
    default: return;
  }
}
// a Nookara DM's request state changed: fetch it again if it's open
function loadMessagesFresh(u) { const v = S.view; if (v.kind === 'dm' && String(v.user).toLowerCase() === String(u).toLowerCase()) { S.msgs[vkeyOf(v)] = null; loadMessages(v); } }
async function loadDMs() {
  const d = await nk('/im/conversations').catch(() => null);
  if (!d) return;
  S.dms = (d.conversations || []).filter(c => c.username);
  watchPresence(S.dms.map(c => c.username).filter(u => u !== 'System'));
  for (const c of S.dms) if (c.unread && vkeyOf(S.view) !== `d|${c.username.toLowerCase()}`) S.unread[`d|${c.username.toLowerCase()}`] = true;
  renderLeft();
}
let dmReadT = null;
function markDmRead(u) { clearTimeout(dmReadT); dmReadT = setTimeout(() => nk(`/im/with/${encodeURIComponent(u)}/read`, { method: 'POST' }).catch(() => {}), 400); }

// ───────────────────────── messages ─────────────────────────
function bucket(vk) { return (S.msgs[vk] ||= { list: [], hasMore: false, loading: false, loaded: false }); }
function sortList(list) {
  const seen = new Set(), out = [];
  for (const m of list) { if (!m.pending && seen.has(m.id)) continue; seen.add(m.id); out.push(m); }
  const done = out.filter(m => !m.pending && !m.failed).sort((a, b) => toMs(a.created_at) - toMs(b.created_at));
  return [...done, ...out.filter(m => m.pending || m.failed)];
}
function pushMsg(vk, m) {
  const b = S.msgs[vk];
  if (b && b.loaded) b.list = sortList([...b.list, m]);
  if (vk === vkeyOf(S.view)) renderLog(true);
}
function addMessage(c, m) {
  if (!m) return;
  const vk = `c|${c.origin}|${m.channel}`;
  if (m.nonce && settle(c, m.nonce, m)) return;
  pushMsg(vk, m);
  const mine = m.author && c.user && (m.author.id === c.user.id || m.author.username === c.user.username);
  setTyping(vk, m.author?.username, false);
  if (mine) return;
  const here = vk === vkeyOf(S.view) && !document.hidden;
  ping(mentionsMe(c, m) ? 'mention' : 'msg', here);
  if (here) { sendInst(c, { type: 'chat_read', channel: m.channel, message_id: m.id }); return; }
  S.unread[vk] = true;
  if (mentionsMe(c, m)) { S.mentions[vk] = (S.mentions[vk] || 0) + 1; notify(`${m.author?.username} in #${chanName(c.origin, m.channel)}`, m.body); }
  renderLeft();
}
function mentionsMe(c, m) {
  const names = [c.user?.username, S.me].filter(Boolean).map(n => n.toLowerCase());
  const b = String(m.body || '').toLowerCase();
  const rp = m.reply || (m.reply_to && typeof m.reply_to === 'object' ? m.reply_to : null);
  return names.some(n => b.includes('@' + n)) || /@everyone|@here/.test(b) || (m.mentions || []).some(x => names.includes(String(x.username || x).toLowerCase())) || (!!rp && names.includes(String(rp.author?.username || rp.username || '').toLowerCase()));
}
function updateMessage(vk, id, fn) {
  const b = S.msgs[vk]; if (!b) return;
  let hit = false;
  b.list = b.list.map(x => (x.id === id ? (hit = true, fn(x)) : x));
  if (hit && vk === vkeyOf(S.view)) renderLog();
}
function removeMessage(vk, id) {
  const b = S.msgs[vk]; if (!b) return;
  const gone = r => (r && typeof r === 'object' && String(r.id) === String(id) ? { ...r, gone: true } : r);
  b.list = b.list.filter(x => x.id !== id).map(x => (x.reply?.id === id || x.reply_to?.id === id ? { ...x, reply: gone(x.reply), reply_to: gone(x.reply_to) } : x));
  if (vk === vkeyOf(S.view)) renderLog();
}
function settle(c, n, msg) {
  const p = c.acks.get(n); if (!p) return false;
  c.acks.delete(n);
  const b = S.msgs[p.vkey];
  if (b) b.list = sortList(b.list.filter(x => x.id !== p.id && x.id !== msg?.id).concat(msg ? [msg] : []));
  if (msg) S.lastSent[p.vkey] = msg.id;
  if (p.vkey === vkeyOf(S.view)) renderLog(true);
  return true;
}
const dmAcks = new Map();
function settleDm(n, msg) {
  const p = dmAcks.get(n); if (!p) return false;
  dmAcks.delete(n);
  const b = S.msgs[p.vkey];
  if (b) b.list = sortList(b.list.filter(x => x.id !== p.id && x.id !== msg.id).concat([msg]));
  S.lastSent[p.vkey] = msg.id;
  if (p.vkey === vkeyOf(S.view)) renderLog(true);
  return true;
}

async function loadMessages(v, older = false) {
  const vk = vkeyOf(v), b = bucket(vk);
  if (b.loading || (older && !b.hasMore) || (!older && b.loaded)) return;
  b.loading = true;
  try {
    const first = older ? b.list.find(x => !x.pending) : null;
    let list = [], more = false;
    if (v.kind === 'channel') {
      const c = S.insts.get(v.origin);
      const d = await api(c, `/channels/${encodeURIComponent(v.cid)}/messages?limit=50${first ? `&before=${encodeURIComponent(first.id)}` : ''}${v.dm && HC?.status() === 'ready' && HC.myKid?.() ? `&kids=${encodeURIComponent(HC.myKid())}` : ''}`);
      list = v.dm ? await Promise.all((d.messages || []).map(x => prep(c, x))) : d.messages || []; more = !!d.has_more;
    } else if (v.kind === 'dm') {
      const d = S.demo ? demoDm(v.user) : await nk(`/im/with/${encodeURIComponent(v.user)}?limit=50${first ? `&before=${encodeURIComponent(first.imId)}` : ''}`);
      list = await Promise.all((d.messages || []).map(imToMsg)); more = !!d.has_more;
      if (!older && !S.demo) { const k = String(v.user).toLowerCase(), had = S.dmReq[k]; if (d.request) S.dmReq[k] = d.request; else delete S.dmReq[k]; if (!!had !== !!d.request && vkeyOf(S.view) === vk) renderReq(); }
    }
    b.list = sortList([...list, ...b.list]); b.hasMore = more; b.loaded = true;
  } catch (e) {
    sys('could not load messages: ' + e.message, 'err');
  } finally { b.loading = false; }
  if (vk === vkeyOf(S.view)) renderLog(!older);
}

// atts: uploaded files / picked GIFs, [{ url, type, name, size, width, height, sha256, enc }]
async function send(text, atts = []) {
  const v = S.view;
  const vk = vkeyOf(v);
  if (S.editing && !atts.length) return saveEdit(text);
  const id = 'pending-' + nonce(), n = nonce();
  const reply = S.replyTo;
  const chAtts = atts.map(({ enc, ...a }) => a);
  const dmLines = atts.map(a => a.url);
  if (v.dm) return sendSdm(v, text, atts, id, n, reply);
  const local = { id, nonce: n, pending: true, body: v.kind === 'dm' ? [text, ...atts.filter(a => !a.enc).map(a => a.url)].filter(Boolean).join('\n') : text, encFiles: atts.filter(a => a.enc).map(a => a.url), attachments: v.kind === 'channel' ? atts.map(a => ({ ...a, url: a.preview || a.url })) : [], created_at: Date.now(), author: { username: v.kind === 'channel' ? (S.insts.get(v.origin)?.user?.username || S.me) : S.me }, reply: reply ? { author: { username: reply.who }, body: reply.text } : null };
  setReply(null);
  const b = bucket(vk); b.list = sortList([...b.list, local]); renderLog(true);
  if (S.demo) { setTimeout(() => updateMessage(vk, id, x => ({ ...x, id: 'demo' + n, pending: false })), 250); return; }
  if (v.kind === 'channel') {
    const c = S.insts.get(v.origin);
    const body = text.replace(/\r\n/g, '\n');
    const signature = await signFor(c, v, body, { reply_to: reply ? reply.id : null, attachments: chAtts });
    const withAtts = chAtts.length ? { attachments: chAtts } : {};
    const frame = sig => ({ type: 'chat_send', nonce: n, channel: v.cid, message: body, ...withAtts, ...(reply ? { reply_to: reply.id } : {}), ...(sig ? { signature: sig } : {}) });
    // the server turned the signature down: once more without it (and say so)
    const resend = signature ? () => { sys('This server did not accept the signature, so the message was sent unsigned.', 'err'); c.acks.set(n, { vkey: vk, id }); sendInst(c, frame(null)); } : null;
    c.acks.set(n, { vkey: vk, id, resend });
    if (!sendInst(c, frame(signature))) {
      const post = sig => api(c, `/channels/${encodeURIComponent(v.cid)}/messages`, { method: 'POST', body: JSON.stringify({ message: body, ...withAtts, ...(reply ? { reply_to: reply.id } : {}), ...(sig ? { signature: sig } : {}) }) });
      try { const r = await post(signature).catch(e => (signature && SIGN_REFUSED.has(e.message) ? post(null) : Promise.reject(e))); settle(c, n, r.message || r); }
      catch (e) { c.acks.delete(n); updateMessage(vk, id, x => ({ ...x, pending: false, failed: e.message })); }
    }
  } else if (v.kind === 'dm') {
    dmAcks.set(n, { vkey: vk, id });
    const replyTo = reply ? { reply_to: String(reply.id).replace(/^im/, '') } : {};
    let frame;
    try {
      const quote = reply ? { from: reply.who, s: String(reply.text || '').slice(0, 200) } : null;
      const wire = [text, ...dmLines].filter(Boolean).join('\n');
      frame = { type: 'im_send', to: v.user, enc: await HC.sealDm(v.user, wire, quote), nonce: n, ...replyTo };
    } catch (e) {
      if (e.message === 'no_keys' && !atts.some(a => a.enc)) { frame = { type: 'im_send', to: v.user, message: [text, ...dmLines].filter(Boolean).join('\n'), nonce: n, ...replyTo }; sys(`${v.user} hasn't set up encrypted DMs, so this one went unencrypted.`); }
      else {
        dmAcks.delete(n);
        updateMessage(vk, id, x => ({ ...x, pending: false, failed: e.message === 'e2ee_locked' ? 'unlock encrypted DMs first: /unlock' : e.message }));
        if (e.message === 'e2ee_locked') e2eeHint();
        return;
      }
    }
    if (S.home.ws?.readyState === 1) S.home.ws.send(JSON.stringify(frame));
    else { dmAcks.delete(n); updateMessage(vk, id, x => ({ ...x, pending: false, failed: 'offline' })); }
  }
}
const SIGN_REFUSED = new Set(['bad_signature', 'signing_unavailable']);
const STALE = new Set(['stale_keys']);
const DM_ERR = { e2ee_locked: 'unlock encrypted DMs first: /unlock', not_a_member: "you're not in this conversation any more", dm_members_changed: 'the people in this DM changed, so nothing was sent (open it again)', plain_files: "files can't go unencrypted here", host_unreachable: "couldn't reach the server this DM is on" };
// a message in a homeserver DM: sealed to everyone in it. Unencrypted only where someone has no keys yet and the host allows that
async function sendSdm(v, text, atts, id, n, reply) {
  const vk = vkeyOf(v), dm = sdmById(v.dm);
  const wire = [text, ...atts.map(a => a.url)].filter(Boolean).join('\n');
  const local = { id, nonce: n, pending: true, body: [text, ...atts.filter(a => !a.enc).map(a => a.url)].filter(Boolean).join('\n'), encFiles: atts.filter(a => a.enc).map(a => a.url), attachments: [], created_at: Date.now(), author: { username: S.insts.get(v.origin)?.user?.username || S.me, id: S.insts.get(v.origin)?.user?.id }, reply: reply ? { author: { username: reply.who }, body: reply.text } : null };
  setReply(null);
  const b = bucket(vk); b.list = sortList([...b.list, local]); renderLog(true);
  if (S.demo) { setTimeout(() => updateMessage(vk, id, x => ({ ...x, id: 'demo' + n, pending: false, sealed: 'open' })), 250); return; }
  const fail = why => { updateMessage(vk, id, x => ({ ...x, pending: false, failed: DM_ERR[why] || why })); if (why === 'e2ee_locked') e2eeHint(true); };
  const c = await ensureHost(v.origin);
  if (!c || !dm) return fail('host_unreachable');
  const quote = reply ? { from: reply.who, s: String(reply.text || '').slice(0, 200) } : null;
  const base = { type: 'chat_send', nonce: n, channel: v.cid, ...(reply ? { reply_to: reply.id } : {}) };
  const frameFor = async fresh => {
    try { return { ...base, enc: await HC.sealHs(dm, wire, quote, 0, fresh) }; }
    catch (e) {
      const plainOk = c.info?.dms?.require_encryption === false;
      // someone in it (or I) has no keys yet: the host may take it unencrypted, and it says so in the log
      if ((e.message === 'no_keys' || (e.message === 'e2ee_locked' && HC.status() === 'none')) && plainOk) {
        if (atts.some(a => a.enc)) throw new Error('plain_files');
        if (!S.plainSaid?.[dm.id]) { (S.plainSaid ||= {})[dm.id] = true; sys(e.message === 'no_keys' ? 'Someone in this DM has not set up encrypted DMs, so it goes unencrypted for now.' : 'You have not set up encrypted DMs, so this goes unencrypted. Type /unlock to set them up.'); }
        return { ...base, message: wire };
      }
      if (e.message === 'no_keys') throw new Error(`waiting for ${(e.missing || []).map(id => farName(dm.members.find(m => HC.normId(m.id) === id))).join(', ')} to set up encrypted DMs`);
      throw e;
    }
  };
  let frame;
  try { frame = await frameFor(false); } catch (e) { return fail(e.message); }
  // the host says someone's keys changed: once more with fresh copies of everyone's
  const resend = async () => { try { const f = await frameFor(true); c.acks.set(n, { vkey: vk, id }); if (!sendInst(c, f)) fail('offline'); } catch (e) { fail(e.message); } };
  c.acks.set(n, { vkey: vk, id, resend, resendOn: STALE });
  if (!sendInst(c, frame)) { c.acks.delete(n); fail('offline'); }
}
// a signature for a message to an Ember server, when this account can sign there (null otherwise: it goes unsigned)
async function signFor(c, v, body, { reply_to = null, edit_of = null, attachments = [], sticker = null } = {}) {
  if (!SET.sign) return null;
  const nid = c.user?.nookara_id || c.user?.velora_id;
  if (!HC?.canSign() || !nid || !(c.info?.features?.signing ?? isNookaraMode(c.info?.accounts_mode))) return null;
  // each file is signed by its sha256, a Klipy GIF by its address; anything else can't be signed
  const refs = attachments.map(a => (/^[0-9a-f]{64}$/.test(String(a.sha256 || '')) ? a.sha256 : /^https:\/\/([a-z0-9-]+\.)*klipy\.com\//i.test(a.url || '') ? `url:${a.url.slice(0, 512)}` : null));
  if (refs.includes(null)) return null;
  try { return await HC.signMessage({ instance: c.origin, community: v.sid, channel: v.cid, author: nid, body, attachments: refs, reply_to, edit_of, sticker }, c.info); }
  catch { return null; }
}
async function saveEdit(text) {
  const { id, vkey: vk } = S.editing; S.editing = null; setPromptLabel();
  const v = S.view;
  try {
    if (v.dm) {
      const c = S.insts.get(v.origin), m = findMsg(id), dm = sdmById(v.dm);
      const body = m?.raw?.enc || m?.enc ? { enc: await HC.sealHs(dm, [text, ...(m.encFiles || [])].filter(Boolean).join('\n'), m.quote, id, true) } : { message: text };
      await api(c, `/messages/${encodeURIComponent(id)}`, { method: 'PATCH', body: JSON.stringify(body) });
    } else if (v.kind === 'channel') {
      const c = S.insts.get(v.origin), m = findMsg(id);
      const reply_to = m?.reply_to && typeof m.reply_to === 'object' ? m.reply_to.id : (m?.reply_to ?? m?.reply?.id ?? null);
      const sig = (m?.attachments || []).length ? null : await signFor(c, v, text, { reply_to, edit_of: id });
      const patch = sg => api(c, `/messages/${encodeURIComponent(id)}`, { method: 'PATCH', body: JSON.stringify({ message: text, ...(sg ? { signature: sg } : {}) }) });
      await patch(sig).catch(e => (sig && SIGN_REFUSED.has(e.message) ? patch(null) : Promise.reject(e)));
    } else if (v.kind === 'dm') {
      const m = findMsg(id), raw = m?.raw || {};
      const path = `/im/${encodeURIComponent(String(id).replace(/^im/, ''))}/edit`;
      if (!raw.enc) await nk(path, { method: 'PATCH', body: JSON.stringify({ body: text }) });
      else {
        const wire = [text, ...(m.encFiles || [])].filter(Boolean).join('\n');
        await nk(path, { method: 'PATCH', body: JSON.stringify({ enc: await HC.sealEdit({ id: raw.id, from_id: raw.from_id, to_id: raw.to_id, quote: m.quote }, v.user, wire) }) });
      }
    }
    updateMessage(vk, id, x => ({ ...x, body: text, edited_at: Date.now() }));
  } catch (e) { sys('edit failed: ' + e.message, 'err'); }
}
async function deleteMsg(id) {
  const v = S.view;
  if (!(await ask({ title: 'delete message', tag: 'del', text: 'Delete this message? This cannot be undone.', input: false, ok: 'delete' }))) return;
  try {
    if (S.demo) { /* nothing to tell */ }
    else if (v.kind === 'channel') await api(S.insts.get(v.origin), `/messages/${encodeURIComponent(id)}`, { method: 'DELETE' });
    else if (v.kind === 'dm') await nk(`/im/${encodeURIComponent(String(id).replace(/^im/, ''))}`, { method: 'DELETE' });
    removeMessage(vkeyOf(v), id);
  } catch (e) { sys('delete failed: ' + e.message, 'err'); }
}
// reactions: PUT adds, DELETE takes away, keyed by the emoji (custom emoji as c:<eid>)
const RX_CUSTOM = /^<(a?):(\w{1,32}):(e[0-9a-f]{10})>$/;
const rxKey = e => { const m = RX_CUSTOM.exec(e); return m ? 'c:' + m[3] : e; };
function rxEmoji(r) {
  let e = typeof r.emoji === 'string' ? r.emoji : r.emoji?.id ? `<${r.emoji.animated ? 'a' : ''}:${r.emoji.name || 'emoji'}:${r.emoji.id}>` : (r.emoji?.name || '?');
  const eid = r.emoji_id || (/^c:(e[0-9a-f]{10})$/.exec(e) || [])[1];
  if (eid && !RX_CUSTOM.test(e)) e = `<:${String(e).replace(/^c:.*$/, '').replace(/[^\w]/g, '') || 'emoji'}:${eid}>`;
  return e;
}
const rxMine = (r, origin) => !!r.me || (r.users || []).some(u => [S.insts.get(origin)?.user?.username, S.insts.get(origin)?.user?.id, S.me].filter(Boolean).map(String).includes(String(u?.username ?? u?.id ?? u)));
// one emoji as html: the character, or the custom emoji's picture
function emoHtml(e, origin, cls = 'emo') {
  const m = RX_CUSTOM.exec(e);
  if (!m) return esc(e);
  return `<img class="${cls}" src="${esc(emojiSrc(m[3], m[1], origin))}" alt=":${esc(m[2])}:" title=":${esc(m[2])}:" referrerpolicy="no-referrer" onerror="this.replaceWith(this.alt)">`;
}
async function react(id, emoji) {
  const v = S.view; if (v.kind !== 'channel') return;
  const vk = vkeyOf(v), msg = S.msgs[vk]?.list.find(x => x.id === id); if (!msg) return;
  const key = rxKey(emoji), before = msg.reactions || [];
  const cur = before.find(r => rxKey(rxEmoji(r)) === key), on = !(cur && rxMine(cur, v.origin));
  if (on && !cur && before.length >= 20) { toast('20 different reactions is the most a message can have', false); return; }
  const me = S.insts.get(v.origin)?.user?.username || S.me || 'you';
  const after = cur ? before.map(r => r === cur ? { ...r, emoji: rxEmoji(r), me: on, count: Math.max(0, (r.count ?? (r.users || []).length) + (on ? 1 : -1)), users: on ? [...(r.users || []), me] : (r.users || []).filter(u => !rxMine({ users: [u] }, v.origin)) } : r).filter(r => r.count > 0) : [...before, { emoji, count: 1, users: [me], me: true }];
  updateMessage(vk, id, x => ({ ...x, reactions: after }));
  if (S.demo) return;
  try { await api(S.insts.get(v.origin), `/messages/${encodeURIComponent(id)}/reactions/${encodeURIComponent(key)}`, { method: on ? 'PUT' : 'DELETE' }); }
  catch (e) {
    updateMessage(vk, id, x => ({ ...x, reactions: before }));
    sys(e.message === 'too_many_reactions' ? 'That message already has 20 different reactions.' : 'reaction failed: ' + e.message, 'err');
  }
}

// typing
function setTyping(vk, name, on) {
  if (!name) return;
  const t = (S.typing[vk] ||= {});
  if (on) t[name] = Date.now() + 8000; else delete t[name];
  if (vk === vkeyOf(S.view)) renderTyping();
}
setInterval(renderTyping, 2000);
let typingSentAt = 0;
function sendTyping() {
  const v = S.view, now = Date.now();
  if (now - typingSentAt < 3000 || S.demo) return;
  typingSentAt = now;
  if (v.kind === 'channel') sendInst(S.insts.get(v.origin), { type: 'chat_typing', channel: v.cid, typing: true });
  else if (v.kind === 'dm' && S.home.ws?.readyState === 1) S.home.ws.send(JSON.stringify({ type: 'dm_typing', to: v.user, typing: true }));
}

// ───────────────────────── views ─────────────────────────
function chanName(origin, cid) {
  for (const [k, d] of Object.entries(S.detail)) if (k.startsWith(origin + '|')) { const ch = d.channels.find(x => x.cid === cid); if (ch) return ch.name; }
  return cid;
}
function go(v, { save = true } = {}) {
  S.view = v; S.editing = null; setReply(null);
  const vk = vkeyOf(v);
  S.unread[vk] = false; S.mentions[vk] = 0;
  if (save && !['home', 'discover'].includes(v.kind)) store.set(LS.last, v);
  closeDrawers();
  if (v.kind === 'channel') {
    const c = S.insts.get(v.origin);
    if (c && !v.dm && !S.members[skey(v.origin, v.sid)]) loadMembers(c, v.sid).catch(() => {});
    const dch = !v.dm && chanOf(v.origin, v.sid, v.cid);
    if (dch?.type === 'dynamic') loadDyn(v.origin, v.cid);
    if (!(dch?.type === 'dynamic' && showsPage(dch, S.dyn[`${v.origin}|${v.cid}`]))) loadMessages(v).then(() => { const b = S.msgs[vk]; const last = b?.list.filter(x => !x.pending).pop(); if (last) sendInst(c, { type: 'chat_read', channel: v.cid, message_id: last.id }); });
    if (v.dm) { const dm = sdmById(v.dm); if (dm?.unread || dm?.mention) { dm.unread = 0; dm.mention = false; nk(`/api/v2/social/dms/${encodeURIComponent(v.dm)}/read`, { method: 'POST' }).catch(() => {}); } if (HC.status() !== 'ready' && HC.status() !== 'loading') e2eeHint(); }
  } else if (v.kind === 'forum') loadPosts(v); else if (v.kind === 'dm') { loadMessages(v); if (!S.demo) { markDmRead(v.user); if (HC.status() !== 'ready' && HC.status() !== 'loading') e2eeHint(); } }
  render(); renderReq();
  if (!isPlace()) $('input').focus({ preventScroll: true });
}
async function openSdm(id) {
  const dm = sdmById(id);
  if (!dm?.host_origin || !dm.channel) { sys("can't open that conversation: its homeserver didn't say where it is", 'err'); return; }
  const v = { kind: 'channel', origin: dm.host_origin, sid: dm.sid, cid: dm.channel, dm: dm.id };
  if (!S.insts.get(dm.host_origin)?.session) sys(`connecting to ${hostOf(dm.host_origin)}, where this DM lives…`);
  const c = S.demo ? S.insts.get(dm.host_origin) : await ensureHost(dm.host_origin);
  if (!c) { sys(`couldn't sign in to ${hostOf(dm.host_origin)}: ${S.insts.get(dm.host_origin)?.error || 'no answer'}`, 'err'); return; }
  S.msgs[vkeyOf(v)] = S.msgs[vkeyOf(v)]?.loaded ? S.msgs[vkeyOf(v)] : null;
  go(v);
}
// ───────────────────────── forums: a channel of posts, each post a text channel of its own ─────────────────────────
const postsOf = (origin, sid, cid) => (S.detail[skey(origin, sid)]?.channels || []).filter(ch => ch.forum === cid).sort((a, b) => (b.post?.pinned ? 1 : 0) - (a.post?.pinned ? 1 : 0) || toMs(b.post?.active_at || 0) - toMs(a.post?.active_at || 0));
async function loadPosts(v, older = false) {
  const c = S.insts.get(v.origin), k = skey(v.origin, v.sid), d = S.detail[k];
  if (!c || !d) return;
  const have = postsOf(v.origin, v.sid, v.cid), last = older ? have[have.length - 1] : null;
  try {
    const r = await api(c, `/channels/${encodeURIComponent(v.cid)}/posts${last ? `?before=${encodeURIComponent(last.last_message_id || '')}` : ''}`);
    const fresh = (r.posts || []).map(p => ({ ...p, forum: v.cid }));
    S.detail[k] = { ...d, channels: [...d.channels.filter(ch => !fresh.some(p => p.cid === ch.cid)), ...fresh] };
    (S.forumMore ||= {})[v.cid] = !!r.more;
  } catch (e) { sys('could not load posts: ' + e.message, 'err'); }
  if (vkeyOf(S.view) === vkeyOf(v)) renderLog(!older);
}
async function newPost(v) {
  const title = await ask({ title: 'new post', tag: 'forum', text: 'Title of your post', placeholder: 'title', ok: 'next', check: x => (x.length > 100 ? 'at most 100 characters' : '') });
  if (!title) return;
  const msg = await ask({ title: 'new post', tag: title.slice(0, 24), text: 'The first message of the post', placeholder: 'message', ok: 'post' });
  if (!msg) return;
  const d = S.detail[skey(v.origin, v.sid)], f = d?.channels.find(ch => ch.cid === v.cid);
  let tags;
  if (f?.config?.tags?.length || f?.tags?.length) {
    const all = f.config?.tags || f.tags;
    const t = await ask({ title: 'tags', tag: 'optional', text: 'Tags, separated by commas (or leave it and press skip)', hint: all.map(x => x.name).join(', '), placeholder: 'tags', ok: 'post', cancel: 'skip' });
    if (t) tags = t.split(',').map(x => all.find(y => y.name.toLowerCase() === x.trim().toLowerCase())?.id).filter(Boolean).slice(0, 5);
  }
  try {
    const r = await api(S.insts.get(v.origin), `/channels/${encodeURIComponent(v.cid)}/posts`, { method: 'POST', body: JSON.stringify({ name: title, message: msg, ...(tags?.length ? { tags } : {}) }) });
    const post = r.channel || { cid: r.cid, name: title };
    const k = skey(v.origin, v.sid); S.detail[k] = { ...S.detail[k], channels: [...S.detail[k].channels.filter(ch => ch.cid !== post.cid), { ...post, forum: v.cid }] };
    go({ kind: 'channel', origin: v.origin, sid: v.sid, cid: post.cid || r.cid });
  } catch (e) { sys('could not post: ' + (POST_ERR[e.message] || e.data?.message || e.message), 'err'); }
}
const POST_ERR = { name_required: 'a post needs a title', empty_message: 'a post needs a first message', rate_limited: 'too many new posts, wait a few minutes', too_many_posts: 'this forum is full' };

function restoreView() {
  if (S.view.kind !== 'home') return;
  const last = store.get(LS.last);
  if (last?.kind === 'channel' && S.detail[skey(last.origin, last.sid)]?.channels.some(ch => ch.cid === last.cid)) go(last, { save: false });
  else if (last?.kind === 'dm' && !S.demo) go(last, { save: false });
  else {
    const first = [...S.insts.values()].flatMap(c => c.servers.map(s => ({ c, s })))[0];
    const ch = first && textChannels(skey(first.c.origin, first.s.sid))[0];
    if (ch) go({ kind: 'channel', origin: first.c.origin, sid: first.s.sid, cid: ch.cid }, { save: false });
  }
}
const textChannels = k => (S.detail[k]?.channels || []).filter(ch => !ch.forum && (!ch.type || ch.type === 'text' || ch.type === 'announcement' || ch.type === 'news'));
function orderedChannels(d) {
  const cats = ['', ...(d.categories || []).map(c => (typeof c === 'string' ? c : c.name))];
  const groups = cats.map(name => ({ name, list: [] }));
  for (const ch of [...d.channels].filter(x => !x.forum).sort((a, b) => (a.position ?? 0) - (b.position ?? 0))) (groups.find(g => g.name === (ch.category || '')) || groups[0]).list.push(ch);
  return groups.filter(g => g.list.length);
}

// ───────────────────────── rendering ─────────────────────────
function render() { renderStatus(); renderLeft(); renderRight(); renderLog(true); renderTyping(); setPromptLabel(); }

function renderStatus() {
  const v = S.view;
  let server = S.me ? 'home' : 'not connected', channel = '', count = '';
  if (v.dm) { const dm = sdmById(v.dm); channel = '@ ' + dmTitle(dm); server = `direct message on ${dm?.host || hostOf(v.origin)}`; count = dm?.group ? `${dm.members.length} people` : ''; }
  else if (v.kind === 'forum') { const d = S.detail[skey(v.origin, v.sid)]; channel = '▤ ' + chanName(v.origin, v.cid); server = 'forum · ' + (d?.server?.name || hostOf(v.origin)); }
  else if (v.kind === 'channel') {
    const d = S.detail[skey(v.origin, v.sid)];
    const ch = d?.channels.find(c => c.cid === v.cid);
    const parent = ch?.forum ? d.channels.find(x => x.cid === ch.forum) : null;
    channel = (parent ? '▤ ' : '# ') + (ch?.name || '?');
    server = parent ? `post in ${parent.name}` : ch?.topic || d?.server?.name || hostOf(v.origin);
    const mem = S.members[skey(v.origin, v.sid)];
    if (mem) count = `${mem.filter(m => isOnline(m)).length || mem.length} ${mem.some(isOnline) ? 'online' : 'members'}`;
  } else if (v.kind === 'dm') { server = 'direct message'; channel = '@ ' + v.user; }
  $('st-server').textContent = server;
  $('st-channel').textContent = channel;
  $('st-count').textContent = count;
  const st = S.demo ? 'ready' : HC?.status();
  $('st-sign').textContent = v.kind === 'channel' && !v.dm && SET.sign && (S.demo || HC?.canSign()) ? '● signed' : '';
  $('st-e2ee').textContent = (v.kind === 'dm' || v.dm) && st === 'ready' ? 'e2ee' : '';
  const reqs = S.nkf.incoming.length + S.far.incoming.length;
  $('fr-state').textContent = reqs ? `${reqs} new` : String(S.nkf.friends.length + S.far.friends.length || '·');
  $('btn-friends').classList.toggle('on', !!reqs); $('fr-led').classList.toggle('on', !!reqs);
  $('dm-state').textContent = { ready: 'open', locked: 'locked', none: 'set up' }[st] || '…';
  $('btn-dms').classList.toggle('on', st === 'ready'); $('dm-led').classList.toggle('on', st === 'ready');
  const anyOpen = [...S.insts.values()].some(c => c.status === 'open') || S.home.status === 'open' || S.demo;
  $('me-name').textContent = S.me || 'sign in';
  $('me-av').outerHTML = avHtml(S.myInfo || S.insts.values().next().value?.user || {}, S.me || '?', 'me', '', 'me-av');
  $('me-state').textContent = S.me ? (S.myStatus && S.myStatus !== 'online' ? ({ idle: 'idle', dnd: 'dnd', invisible: 'hidden' })[S.myStatus] : S.demo ? 'demo' : anyOpen ? 'online' : 'connecting') : (S.token ? 'connecting' : 'offline');
  $('me-led').classList.toggle('on', !!S.me && anyOpen);
  if (v.kind === 'home') { channel = 'friends'; $('st-channel').innerHTML = `${ic('users', 18)} friends`; $('st-server').textContent = ''; $('st-count').textContent = ''; }
  if (v.kind === 'discover') { channel = 'discover'; $('st-channel').innerHTML = `${ic('compass', 18)} discover`; $('st-server').textContent = 'ember servers'; $('st-count').textContent = ''; }
  const app = $('app'); app.classList.toggle('nochat', isPlace()); app.classList.toggle('noright', v.kind === 'discover');
  $('dh-tabs').innerHTML = v.kind === 'home' ? homeTabs() : '';
  $('btn-pins').hidden = $('hsearch').hidden = !(v.kind === 'channel' && !v.dm);
  $('btn-right').hidden = isPlace();
  $('tb-title').textContent = v.kind === 'channel' && !v.dm ? (S.detail[skey(v.origin, v.sid)]?.server?.name || hostOf(v.origin)) : v.kind === 'discover' ? 'discover' : v.kind === 'home' ? 'friends' : 'direct messages';
  document.title = (Object.values(S.unread).some(Boolean) ? '* ' : '') + (channel ? channel.replace(' ', '') + ' · ' : '') + 'Hammi Chat';
}
const presenceOf = name => { const p = S.presence[name]; return p && p.chat === false ? null : p; };
const isOnline = m => m.online === true || ['online', 'idle', 'dnd'].includes(presenceOf(m.username)?.status || m.presence?.status || m.status);
const watched = new Set();
function watchPresence(names) {
  const fresh = [...new Set(names.filter(Boolean))].filter(n => !watched.has(n));
  fresh.forEach(n => watched.add(n));
  if (S.home.ws?.readyState !== 1) return;
  for (let i = 0; i < fresh.length; i += 200) S.home.ws.send(JSON.stringify({ type: 'chat_presence_watch', usernames: fresh.slice(i, i + 200) }));
}
function rewatchPresence() {
  const names = [...watched, ...S.dms.map(d => d.username)].filter(n => n && n !== S.me);
  watched.clear(); watchPresence(names);
}

const initials = n => { const w = String(n || '?').replace(/[^\p{L}\p{N} ]/gu, ' ').trim().split(/\s+/); return (w.length > 1 ? w[0][0] + w[1][0] : (w[0] || '?').slice(0, 2)).toLowerCase(); };
const prevLit = new Set();
// a server's (or homeserver's) picture: absolute https only, relative paths are on the server itself
const iconOf = (origin, ...urls) => { for (const u of urls) { if (typeof u !== 'string' || !u) continue; if (/^https:\/\//i.test(u) || /^http:\/\/localhost[:/]/.test(u)) return u; if (u.startsWith('/') && !u.startsWith('//')) return origin + u; } return ''; };
// the key's face: the picture when there is one (initials stay underneath if it can't load)
// a person's picture, or their initials on a key colour
const AV_TONES = [['#2d2d2d', '#eaeae6'], ['#4a4a4c', '#eaeae6'], ['#ff5a1f', '#fff'], ['#c9c9c5', '#2b2b2a'], ['#3c9eff', '#fff'], ['#8d8d8a', '#161616']];
const picUrl = (x, origin) => (typeof x !== 'string' || !x ? '' : /^(https:\/\/|blob:)/i.test(x) ? x : x.startsWith('/') && !x.startsWith('//') ? (origin || NOOKARA) + x : '');
function avHtml(u, name, cls = '', origin = '', id = '') {
  const f = u ? S.faces[String(u.nookara_id || u.velora_id || '')] : null;
  const src = u ? [u.pfp_url, u.pfp, u.avatar_url, u.avatar, u.icon_url, f?.pfp_url, f?.pfp, f?.avatar_url].map(x => picUrl(x, origin)).find(Boolean) : '';
  let h = 0; for (const ch of String(name || '?')) h = (h * 31 + ch.codePointAt(0)) >>> 0;
  const [bg, ink] = AV_TONES[h % AV_TONES.length];
  return `<span class="av ${cls}"${id ? ` id="${id}"` : ''} style="--av:${bg};--avi:${ink}" aria-hidden="true">${src ? `<img src="${esc(src)}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">` : ''}<i>${esc(initials(name))}</i></span>`;
}
const keyFace = (icon, nm) => (icon ? `<img src="${esc(icon)}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.parentElement.classList.remove('img');this.remove()"><span class="ini">${esc(initials(nm))}</span>` : esc(initials(nm)));
function renderLeft() {
  const keys = [], out = [];
  let here = null;
  for (const c of S.insts.values()) {
    if (c.hidden) continue; // (a homeserver that only hosts a DM)
    if (c.status !== 'open' && !c.servers.length) {
      const label = { connecting: 'connecting', closed: 'reconnecting', error: c.error || 'error', banned: 'banned', restricted: 'restricted', login: 'sign in' }[c.status] || c.status;
      const nm = c.info?.homeserver?.name || c.info?.community?.name || c.info?.name || hostOf(c.origin);
      if (c.status === 'login') {
        keys.push(`<div class="pad"><button class="k grey${iconOf(c.origin, c.info?.icon_url) ? ' img' : ''}" data-act="srvlogin" data-o="${esc(c.origin)}" title="${esc(nm)}: sign in">${keyFace(iconOf(c.origin, c.info?.icon_url), nm)}</button><span class="led"></span></div>`);
        out.push(`<button class="row" data-act="srvlogin" data-o="${esc(c.origin)}"><span class="led"></span><span class="nm">${esc(nm)}</span><small>sign in</small></button>`);
        continue;
      }
      keys.push(`<div class="pad"><button class="k grey${iconOf(c.origin, c.info?.icon_url) ? ' img' : ''}" title="${esc(nm)}: ${esc(label)}">${keyFace(iconOf(c.origin, c.info?.icon_url), nm)}</button><span class="led"></span></div>`);
      out.push(`<div class="row static ${c.status === 'error' || c.status === 'banned' ? 'warn' : ''}" title="${esc(c.error || '')}"><span class="led"></span><span class="nm">${esc(nm)}</span><small>${esc(label)}</small></div>`);
      continue;
    }
    for (const s of c.servers) {
      const k = skey(c.origin, s.sid), d = S.detail[k];
      const on = (S.view.kind === 'channel' || S.view.kind === 'forum') && !S.view.dm && S.view.origin === c.origin && S.view.sid === s.sid;
      const un = (d?.channels || []).filter(ch => S.unread[`c|${c.origin}|${ch.cid}`]).length;
      const men = (d?.channels || []).reduce((a, ch) => a + (S.mentions[`c|${c.origin}|${ch.cid}`] || 0), 0);
      const nm = d?.server?.name || s.name || s.sid;
      const lit = !on && (un || men), lk = 's|' + k, fresh = lit && !prevLit.has(lk);
      if (lit) prevLit.add(lk); else prevLit.delete(lk);
      const icon = iconOf(c.origin, d?.server?.icon_url, d?.server?.icon, s.icon_url, s.icon);
      keys.push(`<div class="pad"><button class="k ${on ? 'orange' : 'black'}${icon ? ' img' : ''}${on && icon ? ' sel' : ''}" data-act="server" data-o="${esc(c.origin)}" data-s="${esc(s.sid)}" title="${esc(nm)}${c.status !== 'open' ? ' (reconnecting)' : ''}">${keyFace(icon, nm)}${men ? `<span class="men">@${men}</span>` : ''}</button><span class="led${lit ? ' on' : ''}${fresh ? ' new' : ''}"></span></div>`);
      if (on) here = { c, s, d, nm };
    }
  }
  keys.push(`<div class="pad"><button class="k grey" data-act="add" title="Add an Ember server">+</button></div>`);
  if (here) {
    const { c, s, d, nm } = here;
    out.push(`<h3 class="shead"><span class="ttl">${esc(nm)}</span><span class="n">${hostOf(c.origin)}</span></h3>`);
    if (d) for (const g of orderedChannels(d)) {
      if (g.name) out.push(`<div class="grp">${esc(g.name)}</div>`);
      for (const ch of g.list) {
        const vk = `c|${c.origin}|${ch.cid}`, on = vkeyOf(S.view) === vk;
        const voice = ch.type === 'voice', link = ch.type === 'link';
        if (link && /^https?:\/\//i.test(ch.config?.url || '')) { out.push(`<a class="row" href="${esc(ch.config.url)}" target="_blank" rel="noopener noreferrer" title="${esc(ch.config.url)}"><span class="led"></span><span class="hs0">↗</span><span class="nm">${esc(ch.name)}</span></a>`); continue; }
        if (voice || link || ch.type === 'roles') { out.push(`<div class="row static" title="${voice ? 'Voice channels need the full Ember app' : 'This kind of channel needs the full Ember app'}"><span class="led"></span><span class="hs0">${voice ? '◖' : '◇'}</span><span class="nm">${esc(ch.name)}</span></div>`); continue; }
        if (ch.type === 'forum') {
          const fk = `f|${c.origin}|${ch.cid}`, fon = vkeyOf(S.view) === fk || (S.view.kind === 'channel' && d.channels.find(x => x.cid === S.view.cid)?.forum === ch.cid);
          const hot = postsOf(c.origin, s.sid, ch.cid).some(p => S.unread[`c|${c.origin}|${p.cid}`] || p.unread);
          out.push(`<button class="row ${fon ? 'on' : hot ? 'hot' : ''}" data-act="forum" data-o="${esc(c.origin)}" data-s="${esc(s.sid)}" data-c="${esc(ch.cid)}" title="Forum: posts"><span class="led${fon || hot ? ' on' : ''}"></span><span class="hs0">▤</span><span class="nm">${esc(ch.name)}</span></button>`);
          continue;
        }
        out.push(`<button class="row ${on ? 'on' : S.unread[vk] ? 'hot' : ''}" data-act="channel" data-o="${esc(c.origin)}" data-s="${esc(s.sid)}" data-c="${esc(ch.cid)}"><span class="led${on || S.unread[vk] ? ' on' : ''}"></span><span class="hs0">${ch.type === 'dynamic' ? '◇' : '#'}</span><span class="nm">${esc(ch.name)}</span>${S.mentions[vk] ? `<span class="men">@${S.mentions[vk]}</span>` : ''}</button>`);
      }
    }
    out.push('<div class="gap"></div>');
  }
  if (!here && S.view.kind !== 'discover') {
  out.push(homeSide());
  out.push(`<h3 class="legend"><span class="ttl">direct messages</span><span class="line"></span><button class="add" data-act="newdm" title="Message someone">+</button></h3>`);
  if (!S.dms.length && !S.sdms.length) out.push(`<div class="empty">No DMs yet. Type /dm &lt;name&gt;, or name@their.homeserver for someone on another one.</div>`);
  // Nookara DMs and DMs on other homeservers, newest first
  const at = x => toMs(x.updated_at || x.last_message?.sent_at || x.last_message?.created_at || 0);
  const rows = [...S.dms.map(d => ({ d, t: at(d) })), ...S.sdms.map(d => ({ sdm: d, t: at(d) }))].sort((a, b) => b.t - a.t).slice(0, 50);
  for (const { d, sdm } of rows) {
    if (sdm) {
      const vk = `c|${sdm.host_origin}|${sdm.channel}`, on = vkeyOf(S.view) === vk, un = !on && (sdm.unread || S.unread[vk]);
      const other = sdm.group ? null : (sdm.members || []).find(m => HC.normId(m.id) !== HC.myStable());
      const lit = other && ['online', 'idle', 'dnd', 'blue'].includes(S.farPresence[HC.normId(other.id)]);
      const flag = (sdm.members || []).some(m => m.flag && HC.normId(m.id) !== HC.myStable());
      out.push(`<button class="row ${on ? 'on' : un ? 'hot' : ''}" data-act="sdm" data-id="${esc(sdm.id)}" title="${esc((sdm.members || []).map(m => m.handle || m.id).join(', '))} · on ${esc(sdm.host)}">${avHtml(other, dmTitle(sdm), 'sm')}<span class="led dot${lit ? ' on blue' : ''}"></span><span class="nm">${esc(dmTitle(sdm))}</span>${flag ? '<span class="flag">!</span>' : ''}<small class="hs">${esc(sdm.host)}</small>${un ? `<span class="men">${sdm.mention ? '@' : '●'}</span>` : ''}</button>`);
      continue;
    }
    const vk = `d|${d.username.toLowerCase()}`, on = vkeyOf(S.view) === vk;
    out.push(`<button class="row ${on ? 'on' : S.unread[vk] ? 'hot' : ''}" data-act="dm" data-u="${esc(d.username)}" title="${esc(d.username)} is ${isOnline(d) ? 'online' : 'offline'}">${avHtml(d, d.username, 'sm')}<span class="led dot${isOnline(d) ? ' on blue' : ''}"></span><span class="nm">${esc(d.username)}</span>${S.unread[vk] && !on ? '<span class="men">●</span>' : ''}</button>`);
  }
  } else if (S.view.kind === 'discover') out.push(discoverSide());
  $('dmrail').innerHTML = railDms();
  document.querySelector('.home').classList.toggle('on', !here);
  document.querySelector('.disc').classList.toggle('orange', S.view.kind === 'discover'); document.querySelector('.disc').classList.toggle('grey', S.view.kind !== 'discover');
  $('home-led').classList.toggle('on', S.dms.some(d => S.unread[`d|${d.username.toLowerCase()}`]) || S.sdms.some(d => d.unread) || !!(S.nkf.incoming.length + S.far.incoming.length));
  $('rail').innerHTML = keys.join('');
  $('left').innerHTML = out.join('');
  renderStatus();
}

// a server tag (the server's icon + up to 6 letters a Nookara member chose to show) and a warning flag, next to a name
const okTag = t => t && typeof t === 'object' && /^[A-Z0-9]{1,6}$/.test(String(t.tag || ''));
const tagOf = u => (u && !u.bot && !u.webhook ? [u.server_tag, presenceOf(u.username)?.server_tag].find(okTag) || null : null);
const tagChip = u => { const t = tagOf(u); if (!t) return ''; const ic = /^https:\/\//.test(t.icon_url || '') ? `<img src="${esc(t.icon_url)}" alt="" referrerpolicy="no-referrer" onerror="this.remove()">` : ''; return `<span class="stag" title="Server tag: ${esc(t.tag)}">${ic}${esc(t.tag)}</span>`; };
const FLAGS = { spam: 'Spam', scam: 'Potential scammer', impersonation: 'Impersonating someone' };
const flagChip = f => (f && typeof f === 'object' ? `<span class="flag" title="${esc((f.label || FLAGS[f.type] || 'Flagged') + (f.domain ? ` (flagged by ${f.domain})` : '') + (f.reason ? ': ' + f.reason : ''))}">! ${esc(f.label || FLAGS[f.type] || 'flagged')}</span>` : '');
function renderRight() {
  const v = S.view, out = [];
  if (v.kind === 'home') { $('right').innerHTML = activeNow(); return; }
  if (v.kind === 'discover') { $('right').innerHTML = ''; return; }
  if (v.dm) {
    const dm = sdmById(v.dm), mine = HC.myStable();
    const other = dm?.group ? null : (dm?.members || []).find(m => HC.normId(m.id) !== mine);
    if (other) out.push(dmPanel(String(other.handle || '').endsWith('@nookara.cc') ? String(other.handle).split('@')[0] : other.handle || farName(other), other));
    out.push(`<h3 class="legend"><span class="ttl">${dm?.group ? 'people' : 'talking to'}</span><span class="line"></span></h3>`);
    for (const m of dm?.members || []) {
      const me = HC.normId(m.id) === mine, st = me ? 'online' : S.farPresence[HC.normId(m.id)];
      out.push(`<div class="row static mrow" title="${esc(m.handle || m.id)}">${avHtml(m, farName(m), 'sm')}<span class="led dot${['online', 'idle', 'dnd', 'blue'].includes(st) ? ' on blue' : ''}"></span><span class="who2"><span>${esc(farName(m))}${me ? ' <small class="role">you</small>' : ''}</span><small>${esc(String(m.handle || m.id).replace('@', '~'))}</small>${me ? '' : flagChip(m.flag)}</span></div>`);
    }
    if ((dm?.members || []).some(m => m.flag && HC.normId(m.id) !== mine)) out.push('<div class="empty warnbox">Someone here has a warning flag. Check everything they tell you, or don\'t talk to them.</div>');
    const st = S.demo ? "ready" : HC?.status();
    out.push(`<div class="gap"></div><h3 class="legend"><span class="ttl">encryption</span><span class="line"></span></h3><div class="empty">${st === 'ready' ? `End-to-end encrypted. ${esc(dm?.host || 'The host')} only keeps sealed messages.` : st === 'locked' ? 'Locked here. Type /unlock to read this DM.' : st === 'none' ? 'Not set up yet. Type /unlock.' : 'checking…'}</div>`);
    out.push(`<div class="gap"></div><button class="row" data-act="sdm-leave" data-id="${esc(v.dm)}"><span class="led"></span><span class="nm">leave this DM</span></button>`);
  } else if (v.kind === 'forum') {
    out.push(`<h3 class="legend"><span class="ttl">forum</span><span class="line"></span></h3><div class="empty">Each post is its own conversation. Pick one, or start a new post.</div><div class="gap"></div><button class="row" data-act="newpost"><span class="led on"></span><span class="nm">+ new post</span></button>`);
  } else if (v.kind === 'channel') {
    const mem = S.members[skey(v.origin, v.sid)];
    if (!mem) out.push('<h3 class="legend"><span class="ttl">members</span><span class="line"></span></h3><div class="empty">loading…</div>');
    else {
      const name = m => m.nick || m.display_name || m.username;
      const role = m => (m.owner || m.is_owner ? 'owner' : m.admin || m.is_admin ? 'admin' : m.moderator || m.is_mod ? 'mod' : m.bot ? 'bot' : '');
      const hasPresence = mem.some(m => 'online' in m || m.presence || m.status);
      const on = hasPresence ? mem.filter(isOnline) : mem, off = hasPresence ? mem.filter(m => !isOnline(m)) : [];
      const roleCol = m => { const rs = S.detail[skey(v.origin, v.sid)]?.roles || [], mine = (m.roles || []).map(r => (typeof r === 'object' ? r.rid || r.id : r)); return rs.filter(r => mine.includes(r.rid) && /^#[0-9a-f]{6}$/i.test(r.color || '')).sort((a, b) => (b.position ?? 0) - (a.position ?? 0))[0]?.color; };
      const row = (m, lit) => { const act = presenceOf(m.username)?.activity?.name || presenceOf(m.username)?.custom_status || ''; return `<button class="row mrow${lit || !hasPresence ? '' : ' off'}" data-act="pcardm" data-u="${esc(m.remote || String(m.username).includes('@') ? m.handle || m.username : m.username)}" title="Message ${esc(m.username)}">${avHtml(m, name(m), 'sm', v.origin)}<span class="led dot${lit ? ' on' : ''}"></span><span class="who2"><span>${nameHtml(m, name(m), m.color || roleCol(m))} ${tagChip(m)}${role(m) ? `<small class="role">${role(m)}</small>` : ''}</span>${flagChip(m.flag)}${act && lit ? `<small>${esc(String(act).slice(0, 40))}</small>` : ''}</span></button>`; };
      // members grouped under their highest role that is shown apart (hoisted), then the rest
      const roles = (S.detail[skey(v.origin, v.sid)]?.roles || []).filter(r => r.hoist || r.hoisted || r.separate).sort((a, b) => (b.position ?? 0) - (a.position ?? 0));
      const rolesOf = m => (m.roles || []).map(r => (typeof r === 'object' ? r.rid || r.id : r));
      const groups = roles.map(r => ({ r, list: [] })), rest = [];
      for (const m of on.slice(0, 300)) { const g = groups.find(x => rolesOf(m).includes(x.r.rid)); (g ? g.list : rest).push(m); }
      for (const g of groups.filter(x => x.list.length)) { out.push(`<h3 class="legend"><span class="ttl"${/^#[0-9a-f]{6}$/i.test(g.r.color || '') ? ` style="color:${g.r.color}"` : ''}>${esc(g.r.name)} — ${g.list.length}</span><span class="line"></span></h3>`); for (const m of g.list) out.push(row(m, hasPresence)); out.push('<div class="gap"></div>'); }
      if (rest.length) out.push(`<h3 class="legend"><span class="ttl">${hasPresence ? 'online' : 'members'} — ${rest.length}</span><span class="line"></span></h3>`);
      for (const m of rest) out.push(row(m, hasPresence));
      if (off.length) { out.push(`<div class="gap"></div><h3 class="legend"><span class="ttl">offline — ${off.length}</span><span class="line"></span></h3>`); for (const m of off.slice(0, 300)) out.push(row(m, false)); }
    }
  } else if (v.kind === 'dm') {
    out.push(dmPanel(v.user, S.dms.find(d => d.username === v.user) || { username: v.user }));
    const st = S.demo ? "ready" : HC?.status();
    out.push(`<h3 class="legend"><span class="ttl">encryption</span><span class="line"></span></h3><div class="empty">${st === 'ready' ? 'DMs are end-to-end encrypted on this device.' : st === 'locked' ? 'Locked here. Press DMS or type /unlock to read encrypted DMs.' : st === 'none' ? 'Not set up yet. Press DMS or type /unlock.' : 'checking…'}</div>`);
  } else out.push('<h3 class="legend"><span class="ttl">members</span><span class="line"></span></h3><div class="empty">pick a channel</div>');
  $('right').innerHTML = out.join('');
}

// message text: escaped, then links, @mentions and `code`
// UTF-8 file names that were read as Latin-1 somewhere on the way ("â¯" for a narrow space): put them back
const fixName = n => { const t = String(n || ''); if (!/[\u00c2-\u00f4][\u0080-\u00bf]/.test(t)) return t; try { return decodeURIComponent(escape(t)); } catch { return t; } };
const emojiSrc = (eid, animated, origin) => S.emojiUrls[eid] || `${NOOKARA}/uploads/emojis/${eid}.${animated ? 'gif' : 'png'}`;
// who <@v:223> / <@123> is: the server's member list first, then anyone seen in this conversation
function personById(id, ctx) {
  const mem = ctx?.sid ? S.members[skey(ctx.origin, ctx.sid)] : null;
  const nid = x => String(x.nookara_id || x.velora_id);
  const u = mem?.find(x => String(x.id) === id || (/^\d+$/.test(id) && nid(x) === id) || (/^v:\d+$/.test(id) && nid(x) === id.slice(2)));
  return u ? (u.nick || u.display_name || u.username) : null;
}
function channelByCid(cid, ctx) {
  for (const [k, d] of Object.entries(S.detail)) if (!ctx?.origin || k.startsWith(ctx.origin + '|')) { const ch = d.channels.find(x => x.cid === cid); if (ch) return { ch, sid: k.split('|').pop(), origin: k.slice(0, k.lastIndexOf('|')) }; }
  return null;
}
function stamp(sec, style) {
  const d = new Date(Number(sec) * 1000);
  if (Number.isNaN(d.getTime())) return null;
  if (style === 'R') { const diff = (d - Date.now()) / 1000, a = Math.abs(diff); const [n, u] = a < 60 ? [diff, 'second'] : a < 3600 ? [diff / 60, 'minute'] : a < 86400 ? [diff / 3600, 'hour'] : [diff / 86400, 'day']; return new Intl.RelativeTimeFormat(undefined, { numeric: 'auto' }).format(Math.round(n), u); }
  const o = { t: { timeStyle: 'short' }, T: { timeStyle: 'medium' }, d: { dateStyle: 'short' }, D: { dateStyle: 'long' }, f: { dateStyle: 'long', timeStyle: 'short' }, F: { dateStyle: 'full', timeStyle: 'short' } };
  return new Intl.DateTimeFormat(undefined, o[style] || o.f).format(d);
}
function fmt(body, myNames, ctx) {
  let s = esc(body);
  // markdown: code blocks and inline code first (nothing inside them is formatted), then masked links
  s = s.replace(/```(?:[a-z0-9+#-]{1,20}\n)?([\s\S]{1,8000}?)```/gi, (all, code) => `<pre class="cb">${code.replace(/^\n|\n$/g, '')}</pre>`);
  s = s.split(/(<pre class="cb">[\s\S]*?<\/pre>)/).map(part => part.startsWith('<pre') ? part : part.replace(/`([^`\n]{1,400})`/g, '<span class="code">$1</span>')).join('');
  s = s.replace(/\[([^\]\n<>]{1,200})\]\((https?:\/\/[^\s<>()]{1,2000})\)/g, (all, t, u) => `<a href="${u}" target="_blank" rel="noopener noreferrer nofollow" title="${u}">${t}</a>`);
  // custom emoji <:name:eid> / <a:name:eid>: Nookara's copy first, the server's own if that fails
  s = s.replace(/&lt;(a?):([A-Za-z0-9_]{1,32}):(e[0-9a-f]{10})&gt;/g, (all, a, name, eid) => `<img class="emo" src="${esc(emojiSrc(eid, a, ctx?.origin))}" alt=":${name}:" title=":${name}:" data-alt="${ctx?.origin ? esc(`${ctx.origin}/uploads/emojis/${eid}.${a ? 'gif' : 'png'}`) : ''}" onerror="this.dataset.alt?(this.src=this.dataset.alt,this.dataset.alt=''):this.replaceWith(this.alt)">`);
  // an originChats emoji, <emoji:chats.mistium.com/45>: that server's /emojis/<id>, through Nookara's proxy if it won't load direct
  s = s.replace(/&lt;emoji:((?:[a-z0-9-]+\.)+[a-z]{2,})\/([A-Za-z0-9_-]{1,64})&gt;/gi, (all, host, id) => { const u = `https://${host.toLowerCase()}/emojis/${id}`; return `<img class="emo" src="${esc(u)}" alt=":emoji:" title="emoji from ${esc(host.toLowerCase())}" referrerpolicy="no-referrer" data-alt="${esc(`${NOOKARA}/media-proxy?u=${encodeURIComponent(u)}`)}" onerror="this.dataset.alt?(this.src=this.dataset.alt,this.dataset.alt=''):this.replaceWith(this.alt)">`; });
  s = s.replace(/&lt;@!?((?:[vlb]:)?\d{1,20}(?:@[a-z0-9.-]{1,253})?)&gt;/g, (all, id) => { const n = personById(id, ctx); return n ? `<span class="${myNames.includes(n.toLowerCase()) ? 'mention-tx' : 're'}">@${esc(n)}</span>` : '<span class="re">@unknown</span>'; });
  s = s.replace(/&lt;@&amp;(r[0-9a-f]{10})&gt;/g, (all, rid) => { const r = (S.detail[skey(ctx?.origin, ctx?.sid)]?.roles || []).find(x => x.rid === rid); return `<span class="re">@${esc(r?.name || 'role')}</span>`; });
  s = s.replace(/&lt;#(c[0-9a-f]{10})&gt;/g, (all, cid) => { const f = channelByCid(cid, ctx); return f ? `<button class="chlink" data-act="channel" data-o="${esc(f.origin)}" data-s="${esc(f.sid)}" data-c="${esc(cid)}">#${esc(f.ch.name)}</button>` : '<span class="re">#unknown</span>'; });
  s = s.replace(/&lt;t:(-?\d{1,13})(?::([tTdDfFR]))?&gt;/g, (all, t, st) => { const x = stamp(t, st || 'f'); return x ? `<span class="code" title="${esc(new Date(t * 1000).toLocaleString())}">${esc(x)}</span>` : all; });
  // links and @names only in the text between tags, never inside the emoji/mention markup made above
  let inA = false, inPre = false;
  s = s.split(/(<[^>]*>)/).map(part => {
    if (part[0] === '<') { if (/^<a\b/.test(part)) inA = true; else if (part === '</a>') inA = false; if (/^<(pre|span class="code")/.test(part)) inPre = true; else if (part === '</pre>' || (inPre && part === '</span>')) inPre = false; return part; }
    if (inA || inPre) return part;
    return part
    .replace(/\*\*([^*\n]{1,800}?)\*\*/g, '<b>$1</b>').replace(/__([^_\n]{1,800}?)__/g, '<u>$1</u>').replace(/~~([^~\n]{1,800}?)~~/g, '<s>$1</s>')
    .replace(/(^|[^*\w])\*([^*\s][^*\n]{0,800}?)\*(?!\w)/g, '$1<i>$2</i>').replace(/(^|[^_\w])_([^_\s][^_\n]{0,800}?)_(?![\w])/g, '$1<i>$2</i>')
    .replace(/\|\|([^|\n]{1,800}?)\|\|/g, '<span class="spoiler" data-act="spoiler" title="spoiler: click to show">$1</span>')
    .replace(/\bhttps?:\/\/[^\s<]+[^\s<.,:;!?)\]'"]/g, u => `<a href="${u}" target="_blank" rel="noopener noreferrer">${u}</a>`)
    .replace(/(^|[\s(])@([A-Za-z0-9_.-]{2,32})/g, (all, pre, n) => `${pre}<span class="${myNames.includes(n.toLowerCase()) ? 'mention-tx' : 're'}">@${n}</span>`);
  }).join('');
  // line starts: headings, small print, quotes
  s = s.split(/(<pre class="cb">[\s\S]*?<\/pre>)/).map(seg => seg.startsWith('<pre') ? seg : seg.split('\n').map(l => l.replace(/^(#{1,3}) (.+)$/, (a, h, t) => `<b class="mh h${h.length}">${t}</b>`).replace(/^-# (.+)$/, '<small class="msub">$1</small>').replace(/^&gt; ?(.*)$/, '<span class="mq">$1</span>')).join('\n')).join('');
  return s;
}
// https links to images and GIFs (any .gif/.png/.jpg/.webp, plus Klipy/Tenor/Giphy media links), at most 3 per message
const PIC_HOSTS = /^(static\.klipy\.com|media\d*\.tenor\.com|c\.tenor\.com|media\d*\.giphy\.com|i\.giphy\.com)$/i;
function inlinePics(body) {
  const out = [];
  for (const raw of body.match(/https:\/\/[^\s<>"']+/g) || []) {
    const u = raw.replace(/[.,:;!?)\]]+$/, '');
    let x; try { x = new URL(u); } catch { continue; }
    if (x.protocol !== 'https:') continue;
    // originChats GIFs: gifs.originchats.com/api/gif/<id> is the GIF itself (no file ending), /gif/<id> its page
    const oc = /^gifs\.originchats\.com$/i.test(x.hostname) && /^\/(?:api\/)?gif\/([\w-]{1,80})\/?$/.exec(x.pathname);
    if (oc) { const g = `https://gifs.originchats.com/api/gif/${oc[1]}`; if (!out.includes(g)) out.push(g); if (out.length === 3) break; continue; }
    if (/\.(gif|png|jpe?g|webp|avif)$/i.test(x.pathname) || (PIC_HOSTS.test(x.hostname) && !/\.(mp4|webm)$/i.test(x.pathname))) if (!out.includes(u)) out.push(u);
    if (out.length === 3) break;
  }
  return out;
}
const isImage = a => /^image\//.test(a.type || a.content_type || a.mime || '') || /\.(png|jpe?g|gif|webp|avif)(\?|$)/i.test(a.url || a.name || '');
const size = n => (n > 1048576 ? (n / 1048576).toFixed(1) + ' MB' : n > 1024 ? Math.round(n / 1024) + ' KB' : n ? n + ' B' : '');
let sysLines = [];
function sys(text, cls = 'sys') { sysLines.push({ id: 'sys' + nonce(), created_at: Date.now(), sysText: text, cls, view: vkeyOf(S.view) }); sysLines = sysLines.slice(-30); renderLog(true); }

// video and sound links play in the log, through Nookara's media proxy (so the site doesn't see who watched)
const PROXY = `${NOOKARA}/media-proxy/stream?u=`;
const GIF_VID = /^https:\/\/(?:rpc\.gifbox\.me\/media\/post\/[\w-]{1,40}\/(?:mp4|webm)|media\d?\.tenor\.com\/(?:m\/)?[\w-]{1,40}\/[\w.-]{1,200}\.(?:mp4|webm))$/i;
function inlineMedia(body) {
  const out = [];
  for (const raw of String(body).match(/https:\/\/[^\s<>"']+/g) || []) {
    const u = raw.replace(/[.,:;!?)\]]+$/, '');
    if (/#nke=/.test(u) || out.some(x => x.url === u)) continue;
    let path; try { path = new URL(u).pathname; } catch { continue; }
    // Nookara's own files load straight from its CDN; other sites stream through Nookara so they never see who watched
    const via = isNkUrl(u) ? u : PROXY + encodeURIComponent(u);
    if (GIF_VID.test(u)) out.push({ url: u, kind: 'video', gif: true, src: PROXY + encodeURIComponent(u) });
    else if (/\.(mp4|m4v|webm|mov|mkv)$/i.test(path)) out.push({ url: u, kind: 'video', src: via });
    else if (/\.(mp3|ogg|oga|opus|wav|m4a|flac|aac)$/i.test(path)) out.push({ url: u, kind: 'audio', src: via });
    if (out.length === 2) break;
  }
  return out;
}
// a video or sound this browser can't play (its format, or the host said no): a card to open or download it instead
window.hcMediaFail = el => {
  const url = el.dataset.url || el.src; if (!/^https:\/\//i.test(url)) return;
  if (el.dataset.tried !== '1' && el.src !== url && isNkUrl(url)) { el.dataset.tried = '1'; el.src = url; return; }
  const name = (() => { try { return decodeURIComponent(new URL(url).pathname.split('/').pop()) || 'file'; } catch { return 'file'; } })();
  const box = document.createElement('div'); box.className = 'mfail';
  box.innerHTML = `${DynUI.icon(el.tagName === 'AUDIO' ? 'music' : 'video', 22)}<span><b>${esc(name)}</b><small>can't play here: open it or download it</small></span><a class="k black sm" href="${esc(url)}" target="_blank" rel="noopener noreferrer">open ↗</a>`;
  el.replaceWith(box);
};
// Nookara Pro gift links: a card with what it is and a claim key
const giftCodes = body => [...new Set([...String(body).matchAll(/https:\/\/nookara\.cc\/gift\/([A-Za-z0-9_-]{4,64})/g)].map(x => x[1]))].slice(0, 2);
const gifts = {};
function giftCard(code) {
  const g = gifts[code];
  if (g === undefined && !S.demo) { gifts[code] = null; nk(`/gifts/${encodeURIComponent(code)}`).then(d => { gifts[code] = d || false; renderLog(); }, () => { gifts[code] = false; renderLog(); }); }
  const weeks = Number(g?.weeks) || 0, len = !weeks ? '' : weeks % 52 === 0 ? `${weeks / 52} year${weeks === 52 ? '' : 's'}` : `${weeks} week${weeks === 1 ? '' : 's'}`;
  const state = g === false ? "this gift link doesn't work" : !g ? 'loading…' : g.redeemed_by_you ? 'you claimed it' : g.status && g.status !== 'active' && g.status !== 'unclaimed' ? String(g.status).replace(/_/g, ' ') : '';
  return `<div class="card"><span class="ch">nookara pro gift</span><span>${len ? `Nookara Pro for ${esc(len)}` : 'Nookara Pro'}${g?.from ? ` from ${esc(g.from.username || g.from)}` : ''}</span>${state ? `<small>${esc(state)}</small>` : `<button class="cbtn" data-act="gift" data-code="${esc(code)}">claim</button>`}</div>`;
}
// polls (the message's text is the question)
function pollHtml(m) {
  const p = m.poll, n = p.voters || 0, mine = p.mine || [];
  const over = !!p.closed_at || (!!p.ends_at && toMs(p.ends_at) <= Date.now());
  const ctx = S.view.kind === 'channel' ? { origin: S.view.origin, sid: S.view.sid } : null;
  const rows = (p.answers || []).map(a => {
    const pct = n ? Math.round((a.votes || 0) / n * 100) : 0;
    return `<button class="pa${mine.includes(a.id) ? ' mine' : ''}" data-act="vote" data-id="${esc(m.id)}" data-a="${esc(a.id)}"${over ? ' disabled' : ''}><span class="bar" style="width:${pct}%"></span><span class="at">${mine.includes(a.id) ? '● ' : ''}${fmt(String(a.text || ''), [], ctx)}</span><span class="pc">${a.votes || 0} · ${pct}%</span></button>`;
  }).join('');
  const left = over ? 'ended' : p.ends_at ? (() => { const mm = Math.ceil((toMs(p.ends_at) - Date.now()) / 60000); return mm < 60 ? `${mm} min left` : mm < 2880 ? `${Math.round(mm / 60)} h left` : `${Math.round(mm / 1440)} days left`; })() : 'open';
  const mineMsg = m.author && S.view.kind === 'channel' && m.author.id === S.insts.get(S.view.origin)?.user?.id;
  return `<div class="poll">${rows}<div class="pf">${n} ${n === 1 ? 'vote' : 'votes'} · ${p.multiple ? 'pick any' : 'pick one'}${p.anonymous ? ' · anonymous' : ''} · ${left}${mineMsg && !over ? ` <button class="cbtn" data-act="pollend" data-id="${esc(m.id)}">end now</button>` : ''}</div></div>`;
}
// a bot's "prove you're human" box (Cap); solved in a window
function captchaHtml(m) {
  const k = m.captcha, over = !!k.closed_at || (!!k.ends_at && toMs(k.ends_at) <= Date.now());
  const who = k.user ? ` for ${esc(k.user.display_name || k.user.username)}` : '';
  const st = k.mine ? 'you solved it' : over ? (k.outcome === 'solved' ? 'solved' : 'closed') : '';
  return `<div class="card"><span class="ch">captcha${who}</span><span>${k.solved ? `${k.solved} solved` : 'prove you are human'}</span>${st ? `<small>${esc(st)}</small>` : `<button class="cbtn" data-act="captcha" data-id="${esc(m.id)}">solve</button>`}</div>`;
}
// buttons a bot put under its message: Discord-style components, or Ember's own parts (app.ui)
function partsHtml(m) {
  const out = [];
  for (const row of m.components || []) for (const c of row?.components || []) {
    if ([3, 5, 6, 7, 8].includes(c.type)) { out.push(menuHtml(m, c)); continue; }
    if (c.type !== 2) continue;
    const label = esc(c.label || c.emoji?.name || '·');
    if (c.style === 5 && /^https?:\/\//i.test(c.url || '')) out.push(`<a class="pb" href="${esc(c.url)}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`);
    else out.push(`<button class="pb${c.style === 1 ? ' pri' : c.style === 4 ? ' red' : ''}" data-act="comp" data-id="${esc(m.id)}" data-cid="${esc(c.custom_id || '')}"${c.disabled ? ' disabled' : ''}>${label}</button>`);
  }
  const ui = Array.isArray(m.app?.ui) && m.app.ui.length ? `<div class="dymsg">${DynUI.html(m.app.ui, `msg|${S.view.origin || ''}|${m.id}`, msgPartsCtx(m))}</div>` : '';
  return (out.length ? `<div class="parts">${out.join('')}</div>` : '') + ui;
}

// only touch the log when it changed, and give a typing field its focus back
function setLog(log, html) {
  if (log._html === html) return;
  const f = DynUI.focused();
  log._html = html; log.innerHTML = html;
  DynUI.after(log, f);
}
function renderLog(stick) {
  const log = $('log');
  const atBottom = log.scrollHeight - log.scrollTop - log.clientHeight < 60;
  const vk = vkeyOf(S.view), b = S.msgs[vk];
  const c = S.view.kind === 'channel' ? S.insts.get(S.view.origin) : null;
  const myNames = [S.me, c?.user?.username].filter(Boolean).map(n => n.toLowerCase());
  const meIds = [c?.user?.id, S.me].filter(Boolean);
  const out = [];
  if (S.view.kind === 'forum') { renderForum(log); return; }
  if (S.view.kind === 'home') { setLog(log, homePageHtml()); log.scrollTop = 0; $('jumpdown').hidden = true; return; }
  if (S.view.kind === 'discover') { setLog(log, discoverHtml()); $('jumpdown').hidden = true; return; }
  const dch = isDyn(S.view) ? chanOf(S.view.origin, S.view.sid, S.view.cid) : null, dyn = dch ? dynOf(S.view) : null;
  if (dch && showsPage(dch, dyn)) { setLog(log, dynPageHtml(S.view, dch, dyn)); $('jumpdown').hidden = true; return; }
  if (dyn) out.push(dynStripHtml(S.view, dyn));
  if (S.view.kind === 'home') {
    out.push(line('sys', `Welcome to Hammi Chat${S.me ? ', ' + esc(S.me) : ''}. Pick a channel on the left, or press Ctrl+K.`));
    out.push(line('sys', '/help lists the commands. /add &lt;address&gt; adds an Ember server, /join &lt;invite&gt; joins one, /friends shows your friends on every homeserver.'));
  } else if (b?.hasMore) out.push(`<button class="more" data-act="older">load older messages</button>`);
  else if (b?.loaded) {
    const v = S.view;
    if (v.dm || v.kind === 'dm') { const nm = v.dm ? dmTitle(sdmById(v.dm)) : v.user; out.push(`<div class="welcome">${avHtml(v.kind === 'dm' ? S.dms.find(d => d.username === v.user) || { username: v.user } : null, nm)}<h2>${esc(nm)}</h2><p>This is the beginning of your direct messages with <b>${esc(nm)}</b>.</p></div>`); }
    else { const nm = chanName(v.origin, v.cid); out.push(`<div class="welcome"><span class="wic">#</span><h2>welcome to #${esc(nm)}</h2><p>This is the start of the #${esc(nm)} channel.</p></div>`); }
  }
  if (b?.loading && !b.list.length) out.push(line('sys', 'Loading…'));
  const all = [...(b?.list || []), ...sysLines.filter(x => x.view === vk)].sort((x, y) => (x.pending || x.failed ? 1 : 0) - (y.pending || y.failed ? 1 : 0) || toMs(x.created_at) - toMs(y.created_at));
  let lastDay = null, prev = null;
  for (const m of all) {
    const day = dayOf(m.created_at);
    if (lastDay && day !== lastDay) out.push(`<div class="day">${esc(new Date(toMs(m.created_at)).toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' }))}</div>`);
    if (lastDay !== day) prev = null;
    lastDay = day;
    if (m.sysText || m.system || m.app?.style === 'event') prev = null;
    if (m.sysText) { out.push(line(m.cls, esc(m.sysText), m.created_at)); continue; }
    if (m.system) { out.push(line('sys', esc(m.body || ''), m.created_at)); continue; }
    if (m.app?.style === 'event') { out.push(line('sys', `${DynUI.icon(m.app.icon || 'circle', 12)} ${esc(m.body || '')}`, m.created_at)); continue; }
    const who = m.alias?.name || m.author?.nick || m.author?.display_name || m.author?.username || 'unknown';
    const mine = (m.author && (meIds.includes(m.author.id) || myNames.includes(String(m.author.username || '').toLowerCase())));
    const rpTo = m.reply || (m.reply_to && typeof m.reply_to === 'object' ? m.reply_to : null);
    const mention = !mine && ((m.body && myNames.some(n => String(m.body).toLowerCase().includes('@' + n))) || (!!rpTo && myNames.includes(String(rpTo.author?.username || rpTo.username || '').toLowerCase())));
    let tx = '';
    const rp = m.reply || (m.reply_to && typeof m.reply_to === 'object' ? m.reply_to : null);
    if (rp) { const rb = rp.gone ? 'Deleted message' : String(rp.body || rp.message || '') || (rp.attachments?.length || rp.has_attachments ? 'Attachment' : ''); tx += `<span class="rp${rp.gone ? ' gone' : ''}">↱ ${esc(rp.author?.display_name || rp.author?.username || rp.username || '?')}: ${esc(rb.slice(0, 140))}</span>`; }
    const ctx = S.view.kind === 'channel' ? { origin: S.view.origin, sid: S.view.sid } : null;
    if (m.interaction?.name) tx += `<span class="rp">${esc(m.interaction.user?.username || '?')} used /${esc(m.interaction.name)}</span>`;
    if (m.sealed === 'locked') tx += '<span class="rx">[locked: an encrypted DM. Type /unlock to read your DMs here]</span>';
    else if (m.sealed === 'failed') tx += '<span class="rx">[encrypted for a key this device doesn\'t have]</span>';
    else {
      const body = String(m.body || ''), stk = !m.sticker && stickerOfBody(body), pics = stk ? [] : inlinePics(body);
      // a sticker: a server one (m.sticker) or a personal one (the whole text is its picture link)
      if (m.sticker) { if (body.trim()) tx += fmt(body, myNames, ctx); tx += stickerHtml(m.sticker, 'srv'); }
      else if (stk) tx += stickerHtml(stk, 'mine');
      // a message that is only a GIF/image link shows just the picture
      else if (!(pics.length === 1 && body.trim() === pics[0])) tx += fmt(body, myNames, ctx);
      for (const u of pics) tx += `<a class="att pic" href="${esc(u)}" target="_blank" rel="noopener noreferrer"><img src="${esc(u)}" alt="" loading="lazy" referrerpolicy="no-referrer"></a>`;
      for (const x of inlineMedia(body)) tx += x.kind === 'audio' ? `<audio class="att media" controls preload="none" src="${esc(x.src)}" data-url="${esc(x.url)}" onerror="hcMediaFail(this)"></audio>` : `<video class="att media" ${x.gif ? 'autoplay loop muted playsinline' : 'controls playsinline preload="metadata"'} src="${esc(x.src)}" data-url="${esc(x.url)}" onerror="hcMediaFail(this)"></video>`;
      for (const code of giftCodes(body)) tx += giftCard(code);
      if (m.embeds?.length) tx += embedsHtml(m.embeds, ctx);
      if (!stk) tx += linkCards(m, body, new Set([...pics, ...inlineMedia(body).map(x => x.url)]));
    }
    if (m.thinking || m.interaction?.thinking) tx += '<span class="ed">thinking…</span>';
    if (m.poll) tx += pollHtml(m);
    if (m.captcha) tx += captchaHtml(m);
    tx += partsHtml(m);
    for (const link of m.encFiles || []) {
      const f = HC.parseFileLink(link); if (!f) continue;
      const img = /^image\//.test(f.mime || '');
      tx += `<button class="att efile" data-act="efile" data-link="${esc(link)}" data-img="${img ? 1 : ''}">[${img ? 'image' : 'file'}, encrypted] ${esc(fixName(f.name))}</button>`;
    }
    // encrypted DMs are the normal case (the header says e2ee), so only the exceptions get a label
    if (m.dmSig === 'invalid') tx += ' <span class="sig bad" title="The signature on this encrypted message does not match the sender\'s key">[signature mismatch]</span>';
    else if ((S.view.kind === 'dm' || S.view.dm) && !S.demo && !m.sealed && m.body && !m.sysText && !m.pending) tx += ' <span class="sig" title="This message was sent without encryption">not encrypted</span>';
    // a Nookara account's message on a server that supports signing, sent without a signature (not bots, hooks or local accounts)
    if (!m.signature && S.view.kind === 'channel' && !S.view.dm && !S.demo && !m.pending && !m.sysText && !m.system && !m.author?.bot && !m.author?.webhook && (m.author?.nookara_id || m.author?.velora_id) && (S.insts.get(S.view.origin)?.info?.features?.signing ?? isNookaraMode(S.insts.get(S.view.origin)?.info?.accounts_mode))) tx += ' <span class="sig" title="This message has no signature, so it can\'t be proven it came from this account">unsigned</span>';
    if (m.signature && S.view.kind === 'channel') {
      const sk = `${S.view.origin}|${m.id}|${m.signature.sig}`, vd = S.sigs[sk];
      // a good signature is the normal case: only the exceptions get a label
      if (vd === 'bad') tx += ' <span class="sig bad" title="This message\'s signature does not check out. It may have been changed or faked.">[bad signature]</span>';
      else if (vd === undefined) { S.sigs[sk] = null; const c = S.insts.get(S.view.origin); HC.checkMessage({ ...m, origin: S.view.origin }, c?.info).then(r => { S.sigs[sk] = r || 'none'; if (r) renderLog(); }); }
    }
    if (m.edited_at) tx += ' <span class="ed">(edited)</span>';
    if (m.pinned) tx += ' <span class="ed">(pinned)</span>';
    for (const a of m.attachments || []) {
      const url = typeof a === 'string' ? a : a.url;
      if (!url || !(/^https?:\/\//i.test(url) || url.startsWith('blob:'))) continue;
      let name = a.name || a.filename; if (!name) { name = url.split('/').pop().split('?')[0] || 'file'; try { name = decodeURIComponent(name); } catch { /* keep */ } }
      name = fixName(name);
      tx += isImage(a) ? `<a class="att" href="${esc(url)}" target="_blank" rel="noopener noreferrer"><img src="${esc(url)}" alt="${esc(name)}" loading="lazy">${esc(name)} ${size(a.size)}</a>` : `<a class="att" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(name)} · ${size(a.size)}</a>`;
    }
    const rxs = (m.reactions || []).filter(r => (r.count ?? (r.users || []).length) > 0);
    const rxHtml = !rxs.length ? '' : `<div class="rxs">${rxs.map(r => { const e = rxEmoji(r), n = r.count ?? (r.users || []).length, who = (r.users || []).map(u => u?.username || u).filter(u => typeof u === 'string'), nm = RX_CUSTOM.exec(e)?.[2] || (window.EMOJI_NAMES || {})[e] || e; return `<button type="button" class="rxc${rxMine(r, S.view.origin) ? ' on' : ''}" data-act="qreact" data-id="${esc(m.id)}" data-e="${esc(e)}" title="${esc((who.length ? who.slice(0, 8).join(', ') + (who.length > 8 ? ` and ${who.length - 8} more` : '') : n + (n === 1 ? ' person' : ' people')) + ' reacted with :' + String(nm).replace(/ /g, '_') + ':')}">${emoHtml(e, S.view.origin, 'rxe')}<b>${n}</b></button>`; }).join('')}${S.view.kind === 'channel' && !m.pending ? `<button type="button" class="rxc add" data-act="react" data-id="${esc(m.id)}" title="Add reaction">${ic('smile-plus', 15)}</button>` : ''}</div>`;
    if (m.ephemeral) tx += ' <span class="ed">(only you can see this)</span>';
    if (m.failed) tx += ` <span class="ed">[not sent: ${esc(m.failed)}]</span>`;
    const tag = (m.author?.bot ? '<span class="tag">bot</span>' : m.author?.webhook ? '<span class="tag">hook</span>' : m.author?.system ? '<span class="tag">server</span>' : '') + tagChip(m.author);
    const chan = S.view.kind === 'channel';
    const acts = m.pending || m.failed || m.ephemeral ? '' : `<span class="acts">${chan ? recentEmo().slice(0, 3).map(x => `<button data-act="qreact" data-id="${esc(m.id)}" data-e="${esc(x)}" title="React">${emoHtml(x, S.view.origin, 'rxe')}</button>`).join('') + `<button data-act="react" data-id="${esc(m.id)}" title="Add reaction">${ic('smile-plus')}</button>` : ''}<button data-act="reply" data-id="${esc(m.id)}" title="Reply">${ic('reply')}</button>${chan ? `<button data-act="pin" data-id="${esc(m.id)}" title="${m.pinned ? 'Unpin' : 'Pin'}">${ic('pin')}</button>` : ''}${mine ? `<button data-act="edit" data-id="${esc(m.id)}" title="Edit">${ic('pencil')}</button><button class="warn" data-act="del" data-id="${esc(m.id)}" title="Delete">${ic('trash-2')}</button>` : ''}</span>`;
    // messages from the same person close together share one header, as in most chat apps
    const ak = m.alias?.name ? 'a:' + m.alias.name : String(m.author?.id ?? m.author?.username ?? '?');
    const t = toMs(m.created_at), cont = !!prev && prev.ak === ak && t - prev.t < 7 * 60000 && !rp && !m.interaction?.name;
    prev = { ak, t };
    const nmBtn = `<button class="nk" data-act="pcard" data-id="${esc(m.id)}" data-u="${esc(m.author?.remote ? m.author.handle || m.author.username || '' : m.author?.username || '')}" title="${esc(String(m.author?.handle || m.author?.username || '').replace('@', '~'))}">${nameHtml(m.author, who, m.author?.color)}</button>`;
    const left = cont ? `<span class="ts">${hhmm(m.created_at)}</span>` : `<button class="avb" data-act="pcard" data-id="${esc(m.id)}" tabindex="-1" aria-hidden="true">${avHtml(m.alias?.avatar ? { avatar: m.alias.avatar } : m.author, who, '', S.view.origin)}</button>`;
    const head = cont ? '' : `<div class="mh">${nmBtn}${tag}<span class="ts">${todayStamp(m.created_at)}</span></div>`;
    out.push(`<div class="l msg${cont ? ' cont' : ''}${mine ? ' self' : ''}${m.pending ? ' pending' : ''}${m.failed ? ' failed' : ''}${mention ? ' mention' : ''}" data-id="${esc(m.id)}">${left}<div class="mb">${head}<span class="tx">${tx}</span>${rxHtml}</div>${acts}</div>`);
  }
  if (dyn?.plugin && !dyn.online) out.push(line('sys', `${esc(dyn.plugin.name)} is offline, so it won't see what you write now.${dyn.last_seen ? ` Last here ${esc(ago(dyn.last_seen))}.` : ''}`));
  setLog(log, out.join(''));
  if (stick || atBottom) { log.scrollTop = log.scrollHeight; S.below = 0; }
  else if (!stick && b?.list.length > (S.lastCount || 0) && S.lastView === vk) S.below = (S.below || 0) + (b.list.length - S.lastCount);
  S.lastCount = b?.list.length || 0; S.lastView = vk;
  drawJumpDown();
}
// a "jump to the newest" key when scrolled up, with how many came in meanwhile
function drawJumpDown() {
  const log = $('log'), el = $('jumpdown');
  const up = log.scrollHeight - log.scrollTop - log.clientHeight > 300;
  if (!up) S.below = 0;
  el.hidden = !up;
  el.textContent = S.below ? `${S.below} new ↓` : 'newest ↓';
}
// a forum: its posts, newest activity first
function renderForum(log) {
  const v = S.view, posts = postsOf(v.origin, v.sid, v.cid);
  const f = S.detail[skey(v.origin, v.sid)]?.channels.find(ch => ch.cid === v.cid);
  const tags = f?.config?.tags || f?.tags || [];
  const out = [`<div class="forumhead"><span>${esc(f?.name || 'forum')}</span><button class="more" data-act="newpost">+ new post</button></div>`];
  if (!posts.length) out.push(line('sys', 'No posts yet. Start the first one.'));
  for (const p of posts) {
    const meta = p.post || {}, un = S.unread[`c|${v.origin}|${p.cid}`] || p.unread;
    const tg = (meta.tags || []).map(t => (typeof t === 'string' ? tags.find(x => x.id === t) : t)).filter(Boolean).map(t => `<span class="ptag">${esc(t.name)}</span>`).join('');
    out.push(`<button class="post${un ? ' hot' : ''}" data-act="channel" data-o="${esc(v.origin)}" data-s="${esc(v.sid)}" data-c="${esc(p.cid)}"><span class="pt">${meta.pinned ? '<b>pinned</b> ' : ''}${meta.locked ? '<b>locked</b> ' : ''}${esc(p.name)}</span><span class="pm">${tg}<span>${esc(meta.by?.display_name || meta.by?.username || '')}</span><span>${meta.count ? `${meta.count} ${meta.count === 1 ? 'message' : 'messages'}` : ''}</span><span>${meta.active_at ? esc(new Date(toMs(meta.active_at)).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })) : ''}</span></span></button>`);
  }
  if (S.forumMore?.[v.cid]) out.push('<button class="more" data-act="olderposts">older posts</button>');
  setLog(log, out.join(''));
  $('jumpdown').hidden = true;
}
const line = (cls, html, t = Date.now()) => `<div class="l ${cls}"><span class="ts">${hhmm(t)}</span><span class="tx">${html}</span></div>`;

function renderTyping() {
  const t = S.typing[vkeyOf(S.view)] || {}, now = Date.now();
  const names = Object.entries(t).filter(([, u]) => u > now).map(([n]) => n).filter(n => n !== S.me);
  const v = S.view, mem = v.kind === 'channel' ? S.members[skey(v.origin, v.sid)] || [] : [];
  const who = n => mem.find(m => m.username === n) || S.dms.find(d => d.username === n) || { username: n };
  const el = $('typing');
  el.classList.toggle('on', !!names.length);
  el.innerHTML = !names.length ? '' : `<span class="tyav">${names.slice(0, 3).map(n => avHtml(who(n), n, 'xs', v.origin)).join('')}</span><span class="tydots"><i></i><i></i><i></i></span><span class="tyt">${names.length > 3 ? '<b>several people</b> are typing' : `${names.map(n => `<b>${esc(n)}</b>`).join(', ')} ${names.length > 1 ? 'are' : 'is'} typing`}</span>`;
}
function setPromptLabel() {
  const v = S.view;
  const l = S.editing ? 'editing' : v.dm ? `@${dmTitle(sdmById(v.dm))}` : v.kind === 'forum' ? `▤${chanName(v.origin, v.cid)}` : v.kind === 'channel' ? `#${chanName(v.origin, v.cid)}` : v.kind === 'dm' ? `@${v.user}` : 'hammi';
  $('prompt-label').textContent = l;
  const ch = isDyn(v) && chanOf(v.origin, v.sid, v.cid), d = ch && dynOf(v);
  $('input').placeholder = ch && showsPage(ch, d) ? 'this channel is a page: use what is on it above · /help for commands' : d?.view?.readonly ? `only ${d.plugin?.name || 'the plugin'} writes here` : d?.view?.placeholder || 'message · /help for commands';
}
function setReply(r) {
  S.replyTo = r;
  const bar = $('replybar');
  bar.hidden = !r;
  if (r) { bar.innerHTML = `<span>↱ replying to ${esc(r.who)}: ${esc(r.text.slice(0, 120))}</span><button type="button" data-act="noreply">[x]</button>`; $('input').focus(); }
}
function findMsg(id) { return S.msgs[vkeyOf(S.view)]?.list.find(x => x.id === id); }

// ───────────────────────── commands ─────────────────────────
const HELP = [
  '/help ................ this list',
  '/add <address> ....... add an Ember server (e.g. /add e-myserver.nookara.cc)',
  '/join <invite link> .. join a server from an invite',
  '/remove <address> .... remove a server from your list',
  '/dm <name> [text] .... message someone (name@homeserver for someone on another homeserver)',
  '/friends ............. friends and requests, on Nookara and other homeservers',
  '/friend <name> ....... send a friend request (name or name@homeserver)',
  '/poll Question | A | B  make a poll (add | 2h or | 3d for how long it runs)',
  '/post ................ start a post in this forum',
  '/search <words> ...... search this server (from:name in:channel has:image|video|file|link)',
  '/pins ................ pinned messages in this channel',
  '/commands ............ the bots\' slash commands here (run one with /name, or /run name if Hammi Chat has one too)',
  '/tag [off] ........... wear this server\'s tag on your Nookara profile (or take it off)',
  '/me <action> ......... say something in third person',
  '/shrug [text] ........ ¯\\_(ツ)_/¯',
  '/reload .............. reload this channel',
  '/unlock .............. read your encrypted DMs on this device',
  '/lock ................ forget your DM keys on this device',
  '/logout .............. sign out of Nookara on this device',
  'Ctrl+K jumps anywhere, Alt+↑/↓ moves between channels, ↑ in an empty box edits your last message, Shift+Enter makes a new line.',
];
async function command(raw) {
  const [cmd, ...rest] = raw.slice(1).split(' ');
  const arg = rest.join(' ').trim();
  switch (cmd.toLowerCase()) {
    case 'help': case '?': HELP.forEach(h => sys(h)); return;
    case 'add': {
      const o = normOrigin(arg);
      if (!o) { sys('usage: /add <server address>', 'err'); return; }
      await addServer(o); return;
    }
    case 'remove': {
      const o = normOrigin(arg);
      if (!o || !S.insts.has(o)) { sys('no such server in your list', 'err'); return; }
      const c = S.insts.get(o); S.insts.delete(o); try { c.ws?.close(); } catch { /* gone */ } clearTimeout(c.timer);
      await saveList(); sys('removed ' + hostOf(o)); renderLeft(); return;
    }
    case 'join': await joinInvite(arg); return;
    case 'commands': case 'cmds': await listCmds(); return;
    case 'search': case 'find': await searchCmd(arg); return;
    case 'pins': case 'pinned': await pinsCmd(); return;
    case 'run': if (!arg || !(await runBotCommand(arg))) sys('no bot command like that here. /commands lists them.', 'err'); return;
    case 'dm': case 'msg': case 'query': {
      const [u, ...m] = arg.split(' ');
      if (!u) { sys('usage: /dm <name> [message]', 'err'); return; }
      if (await openDmWith(u) && m.length) send(m.join(' '));
      return;
    }
    case 'friends': openFriends(); return;
    case 'friend': case 'addfriend': if (!arg) { openFriends(); return; } await addFriend(arg); return;
    case 'poll': await makePoll(arg); return;
    case 'post': if (S.view.kind === 'forum') newPost(S.view); else { const d = S.view.kind === 'channel' && S.detail[skey(S.view.origin, S.view.sid)]; const ch = d && d.channels.find(x => x.cid === S.view.cid); if (ch?.forum) newPost({ kind: 'forum', origin: S.view.origin, sid: S.view.sid, cid: ch.forum }); else sys('open a forum first', 'err'); } return;
    case 'tag': {
      if (/^(off|remove|none)$/i.test(arg)) { try { await nk('/account/server-tag', { method: 'DELETE' }); sys('Server tag taken off your profile.'); } catch (e) { sys('could not take it off: ' + e.message, 'err'); } return; }
      const v = S.view; if (v.kind !== 'channel' || v.dm) { sys('open a channel of the server whose tag you want to wear', 'err'); return; }
      try { const r = await api(S.insts.get(v.origin), `/servers/${encodeURIComponent(v.sid)}/tag/wear`, { method: 'POST', body: '{}' }); sys(`You wear the ${r.server_tag?.tag || ''} tag on your Nookara profile now.`); }
      catch (e) { sys({ no_tag: "this server has no tag", tag_revoked: "Nookara's staff took this server's tags away", nookara_account_needed: 'only Nookara accounts can wear server tags' }[e.message] || 'could not wear the tag: ' + e.message, 'err'); }
      return;
    }
    case 'me': if (arg) send(`_${arg}_`); return;
    case 'shrug': send(`${arg ? arg + ' ' : ''}¯\\_(ツ)_/¯`); return;
    case 'reload': if (S.view.kind !== 'home') { S.msgs[vkeyOf(S.view)] = null; loadMessages(S.view); } return;
    case 'logout': case 'signout': signOut(); return;
    case 'unlock': case 'e2ee': case 'keys': openKeys(); return;
    case 'lock': await HC.forget(); sys('Encrypted DMs are locked again on this device.'); return;
    case 'clear': sysLines = sysLines.filter(x => x.view !== vkeyOf(S.view)); renderLog(true); return;
    default: if (!(await runBotCommand(raw.slice(1)))) sys(`unknown command /${cmd}. Try /help or /commands.`, 'err');
  }
}
async function saveList() {
  if (S.demo || !S.token) return;
  await nk('/bonfire/instances', { method: 'PUT', body: JSON.stringify({ instances: [...S.insts.values()].filter(c => !c.hidden).map(c => ({ url: c.origin })) }) }).catch(e => sys('could not save your server list on Nookara: ' + e.message, 'err'));
}
async function addServer(origin) {
  const had = S.insts.get(origin);
  if (had?.hidden) { had.hidden = false; await saveList(); loadServers(had).catch(() => {}); renderLeft(); return had; }
  if (had) { sys(hostOf(origin) + ' is already in your list'); return had; }
  sys('connecting to ' + hostOf(origin) + '...');
  try { await discover(origin); } catch (e) { sys(`${hostOf(origin)}: ${e.message}`, 'err'); return null; }
  const c = addInstance(origin);
  await saveList();
  return c;
}
// invite links: https://<server>/invite/<code>, https://ember.nookara.cc/#/i/<server>/invite/<code>, or "<server> <code>"
async function joinInvite(arg) {
  let origin = null, code = null;
  // protocol v2 invite links: https://<homeserver>/i/<code> (Nookara's /i/<code> redirects to the homeserver)
  try {
    const u = new URL(arg);
    if (/^https:$/.test(u.protocol) && /^\/i\/[A-Za-z0-9_.-]{2,64}(\/[A-Za-z0-9]{4,32})?\/?$/.test(u.pathname)) {
      const res = await fetch(u.href, { headers: { Accept: 'application/json' } });
      const d = await res.json().catch(() => null);
      if (res.ok && d?.code) { origin = normOrigin(new URL(res.url).origin); code = String(d.code); }
      else { sys('that invite link is not valid (or has expired)', 'err'); return; }
    }
  } catch { /* not a v2 link */ }
  if (!origin) try {
    const u = new URL(arg);
    const h = /#\/i\/([^/]+)\/invite\/([A-Za-z0-9]{4,32})/.exec(u.hash);
    if (h) { origin = normOrigin(decodeURIComponent(h[1])); code = h[2]; }
    else { const p = /\/invite\/([A-Za-z0-9]{4,32})\/?$/.exec(u.pathname); if (p && !/nookara\.cc$/i.test(u.hostname)) { origin = u.origin; code = p[1]; } }
  } catch { const [a, b] = arg.split(/\s+/); if (b) { origin = normOrigin(a); code = b; } }
  if (!origin || !code) { sys('usage: /join <invite link>  (links on the main Nookara chat need the full Ember app)', 'err'); return; }
  const c = S.insts.get(origin) || await addServer(origin);
  if (!c) return;
  for (let i = 0; i < 20 && !c.session; i++) await sleep(300);
  const join = extra => api(c, `/join/${encodeURIComponent(code)}`, { method: 'POST', body: JSON.stringify(extra || {}) });
  try {
    try { await join(); }
    catch (e) {
      if (e.message !== 'captcha_required') throw e;
      // this server asks everyone who joins to prove they are human first
      const token = await askCaptcha(e.data?.captcha || c.info?.features?.captcha, 'This server asks everyone who joins to do this first.');
      if (!token) { sys('join cancelled'); return; }
      await join({ captcha_token: token });
    }
    sys('joined! loading channels...'); await loadServers(c);
  } catch (e) { sys('join failed: ' + ({ captcha_failed: "the captcha didn't pass, try again", homeserver_too_new: 'this server only lets in accounts from homeservers it has known for a few days', remote_not_allowed: "this server doesn't let in accounts from your homeserver" }[e.message] || e.data?.message || e.message), 'err'); }
}

// ───────────────────────── friends and DMs across homeservers (Nookara's /api/v2/social) ─────────────────────────
// Nookara keeps the friends, blocks and DM pointers of a Nookara account, also with people on other Ember homeservers
// (alice@chat.example). Its own friends and DMs stay on its older routes (/friends, /im), which this client already used.
const SOCIAL_ERR = { user_not_found: 'nobody by that name there', wrong_homeserver: "that homeserver doesn't know that name", homeserver_unreachable: "couldn't reach that homeserver", homeserver_denied: 'that homeserver is blocked', homeserver_not_allowed: "Nookara doesn't let that homeserver in", remote_accounts_off: "that homeserver doesn't talk to other homeservers", blocked: "they don't take requests from you", user_blocked: 'you blocked them (unblock them first)', dm_not_allowed: "they only take DMs from friends (send a friend request first)", too_many_friends: 'too many friends', cannot_friend_yourself: "that's you", rate_limited: 'too many tries, wait a bit', insufficient_scope: 'Hammi Chat needs the friends permission on Nookara for this (sign out and in again)', host_unreachable: "couldn't reach the server that DM is on", not_friends: 'not friends', no_request: 'that request is gone' };
const socialErr = e => SOCIAL_ERR[e?.message] || e?.data?.message || e?.message || 'failed';
const nkDomain = () => S.nkDomain || 'nookara.cc';
const isNkId = id => { const t = String(id || ''), at = t.lastIndexOf('@'); return /^v:\d+$/.test(at > 0 ? t.slice(0, at) : t) && (at < 0 || t.slice(at + 1).toLowerCase() === nkDomain()); };
function cleanDm(raw, from = null) {
  if (!raw || typeof raw.id !== 'string') return null;
  let host_origin = null;
  try { host_origin = raw.host_origin ? new URL(raw.host_origin).origin : raw.hosted_here && from ? from : null; } catch { /* none */ }
  if (host_origin && !/^https:\/\//.test(host_origin)) host_origin = null;
  const host = String(raw.host || raw.id.split('@').pop() || '').toLowerCase();
  const members = (Array.isArray(raw.members) ? raw.members : []).filter(m => m && m.id != null).map(m => ({ ...m, id: String(m.id).includes('@') ? String(m.id) : `${m.id}@${host}` }));
  return { id: raw.id, host, host_origin, group: !!raw.group, name: typeof raw.name === 'string' && raw.name.trim() ? raw.name.trim() : null, owner: raw.owner ?? null,
    sid: raw.sid != null ? String(raw.sid) : null, channel: raw.channel != null ? String(raw.channel) : null, members,
    updated_at: Number(raw.updated_at || raw.created_at || 0), unread: Math.max(0, Number(raw.unread) || 0), mention: !!raw.mention };
}
let socT = 0;
const loadSocialSoon = () => { clearTimeout(socT); socT = setTimeout(loadSocial, 400); };
async function loadSocial() {
  if (S.demo || !S.token) return;
  const soft = p => nk(p).catch(e => e);
  const [f, d, nf, nr, dr] = await Promise.all([soft('/api/v2/social/friends'), soft('/api/v2/social/dms'), soft('/friends'), soft('/friends/requests'), soft('/account/dm-requests')]);
  if (!(f instanceof Error)) {
    const far = x => (Array.isArray(x) ? x : []).filter(p => p?.id != null && !isNkId(p.id));
    S.far = { friends: far(f.friends), incoming: far(f.incoming), outgoing: far(f.outgoing), blocked: far(f.blocked) };
    for (const p of S.far.friends) if (p.presence?.status) S.farPresence[HC.normId(p.id)] = p.presence.status;
  } else if (!S.socialSaid && f.status !== 404) { S.socialSaid = true; console.warn('Hammi Chat: /api/v2/social/friends', f.message); }
  if (!(d instanceof Error)) {
    const open = S.view.dm;
    S.sdms = (d.dms || []).filter(x => x && !x.nookara && x.hosted_here !== true).map(x => cleanDm(x)).filter(Boolean).map(x => (x.id === open ? { ...x, unread: 0, mention: false } : x));
  }
  if (!(nf instanceof Error)) S.nkf.friends = nf.friends || [];
  if (!(nr instanceof Error)) { S.nkf.incoming = nr.incoming || []; S.nkf.outgoing = nr.outgoing || []; }
  if (!(dr instanceof Error)) S.dmRequests = dr.requests || [];
  watchPresence(S.nkf.friends.map(x => x.friend_username));
  renderLeft(); renderStatus();
  if (!$('friends').hidden) renderFriends();
  if (S.view.dm) { renderRight(); renderStatus(); }
}
// my own stable id (v:<n>@nookara.cc), which DMs on homeservers are sealed and signed with
async function findMyId() {
  if (S.demo || !S.me) return;
  try {
    const d = await nk(`/api/v2/users/lookup?handle=${encodeURIComponent(S.me)}`);
    const id = String(d?.id || ''), at = id.lastIndexOf('@');
    if (/^v:\d+@/.test(id)) { HC.setMyStable(id); S.nkDomain = id.slice(at + 1).toLowerCase(); return; }
  } catch { /* fall back below */ }
  if (HC.myId()) HC.setMyStable(`v:${HC.myId()}@${nkDomain()}`);
}
// "alice", "@alice", "alice@chat.example" or "alice~chat.example" -> a Nookara DM, or a DM on another homeserver
async function openDmWith(raw) {
  const t = String(raw || '').trim().replace(/^@/, '').replace('~', '@');
  const at = t.lastIndexOf('@');
  if (at > 0) {
    const name = t.slice(0, at), domain = t.slice(at + 1).toLowerCase();
    if (!/^[a-z0-9.-]+(:\d+)?$/.test(domain)) { sys("that doesn't look like name@homeserver", 'err'); return false; }
    if (domain === nkDomain()) { go({ kind: 'dm', user: name }); return true; }
    return startFarDm(`${name}@${domain}`);
  }
  if (!t) return false;
  go({ kind: 'dm', user: t });
  return true;
}
async function startFarDm(handle) {
  const h = handle.toLowerCase();
  const have = S.sdms.find(d => !d.group && d.members.length === 2 && d.members.some(m => String(m.handle || '').toLowerCase() === h));
  if (have) { await openSdm(have.id); return true; }
  if (S.demo) { sys('DMs on other homeservers need a real sign-in.'); return false; }
  sys(`starting a DM with ${handle.replace('@', '~')}…`);
  const body = JSON.stringify({ members: [handle] });
  try {
    let r;
    try { r = await nk('/api/v2/social/dms', { method: 'POST', body }); }
    catch (e) {
      // it has someone from another homeserver in it, so it is made on nookara.cc's homeserver, with my session there
      if (e.status !== 409 || e.message !== 'create_on_homeserver' || typeof e.data?.url !== 'string') throw e;
      const u = new URL(e.data.url);
      if (u.protocol !== 'https:' || u.pathname !== '/api/v2/social/dms' || u.search) throw e;
      const c = await ensureHost(u.origin);
      if (!c) throw new Error('host_unreachable');
      const res = await fetch(u.href, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${c.session}` }, body });
      const d = await res.json().catch(() => ({}));
      if (!res.ok) throw Object.assign(new Error(d.error || 'request_failed'), { status: res.status, data: d });
      r = { ...d, from: u.origin };
    }
    if (r.dm?.nookara?.kind === 'im' && r.dm.nookara.username) { go({ kind: 'dm', user: r.dm.nookara.username }); return true; }
    const dm = cleanDm(r.dm, r.from);
    if (!dm) throw new Error('request_failed');
    S.sdms = [dm, ...S.sdms.filter(x => x.id !== dm.id)];
    await openSdm(dm.id);
    loadSocialSoon();
    return true;
  } catch (e) { sys(`couldn't start that DM: ${socialErr(e)}`, 'err'); return false; }
}
async function leaveSdm(id) {
  const dm = sdmById(id);
  if (!dm || !(await ask({ title: 'leave dm', tag: dm.host, text: `Leave ${dmTitle(dm)}? It goes from your list${dm.group ? ' and you stop getting its messages' : ''}.`, input: false, ok: 'leave' }))) return;
  try { await nk(`/api/v2/social/dms/${encodeURIComponent(id)}/leave`, { method: 'POST' }); S.sdms = S.sdms.filter(x => x.id !== id); go({ kind: 'home' }); }
  catch (e) { sys('could not leave: ' + socialErr(e), 'err'); }
}

// the friends window
async function addFriend(raw) {
  const t = String(raw || '').trim().replace(/^@/, '').replace('~', '@');
  const at = t.lastIndexOf('@'), far = at > 0 && t.slice(at + 1).toLowerCase() !== nkDomain();
  const name = at > 0 && !far ? t.slice(0, at) : t;
  if (!name || (far && !/^[^\s@/]{1,64}@[a-z0-9.-]+(:\d+)?$/i.test(name))) { friendMsg('type a name, or name@homeserver'); return false; }
  try {
    if (far) { const r = await nk('/api/v2/social/friends', { method: 'POST', body: JSON.stringify({ handle: name }) }); friendMsg(r.status === 'friends' ? `you and ${name.replace('@', '~')} are friends now` : `request sent to ${name.replace('@', '~')}`, true); }
    else { await nk('/friends/request', { method: 'POST', body: JSON.stringify({ username: name }) }); friendMsg(`request sent to ${name}`, true); }
    loadSocialSoon();
    return true;
  } catch (e) { friendMsg(`couldn't send it: ${socialErr(e)}`); return false; }
}
function friendMsg(t, ok) { const e = $('fr-msg'); if (!e) { if (t) toast(t, !!ok); return; } e.textContent = t || ''; e.classList.toggle('pf-ok', !!ok); }
function openFriends() { S.ftab = S.nkf.incoming.length + S.far.incoming.length ? 'pending' : 'online'; go({ kind: 'home' }); loadSocial(); }
function closeFriends() { /* the friends list is a page now */ }
function renderFriends() { if (S.view.kind !== 'home') { renderLeft(); return; } const keep = $('fr-add')?.value || '', msg = $('fr-msg')?.textContent || '', ok = $('fr-msg')?.classList.contains('pf-ok'); renderStatus(); renderLog(); renderRight(); renderLeft(); if ($('fr-add')) $('fr-add').value = keep; friendMsg(msg, ok); }
async function friendAct(a, d) {
  const enc = encodeURIComponent;
  try {
    if (a === 'fr-acc' || a === 'fr-dec') await nk(`/friends/request/${enc(d.id)}/${a === 'fr-acc' ? 'accept' : 'decline'}`, { method: 'PATCH' });
    else if (a === 'fr-cancel') await nk(`/friends/request/${enc(d.id)}`, { method: 'DELETE' });
    else if (a === 'fr-rm') { if (!(await ask({ title: 'remove friend', tag: d.u, text: `Remove ${d.u} from your friends?`, input: false, ok: 'remove' }))) return; await nk(`/friends/${enc(d.u)}`, { method: 'DELETE' }); }
    else if (a === 'far-acc') await nk(`/api/v2/social/friends/${enc(d.id)}/accept`, { method: 'POST' });
    else if (a === 'far-del') await nk(`/api/v2/social/friends/${enc(d.id)}`, { method: 'DELETE' });
    else if (a === 'far-block') { if (!(await ask({ title: 'block', tag: 'friends', text: 'Block them? Their requests and DMs stop. They are not told.', input: false, ok: 'block' }))) return; await nk(`/api/v2/social/blocks/${enc(d.id)}`, { method: 'POST' }); }
    else if (a === 'far-unblock') await nk(`/api/v2/social/blocks/${enc(d.id)}`, { method: 'DELETE' });
    else if (a === 'dmr-yes' || a === 'dmr-no') { await nk(`/account/dm-requests/${enc(d.id)}/${a === 'dmr-yes' ? 'accept' : 'decline'}`, { method: 'POST' }); delete S.dmReq[String(d.u).toLowerCase()]; renderReq(); }
  } catch (e) { friendMsg(socialErr(e)); return; }
  friendMsg('');
  await loadSocial();
}
// a message request in a Nookara DM: they can send a few messages before I answer (and I see how many I have left)
function renderReq() {
  const v = S.view, el = $('reqbar'), r = v.kind === 'dm' ? S.dmReq[String(v.user).toLowerCase()] : null;
  el.hidden = !r;
  if (!r) return;
  if (r.incoming) el.innerHTML = `<span><b>${esc(v.user)}</b> wants to message you. They can't see if you read this until you accept.</span><button type="button" data-act="dmr-no" data-id="${esc(r.id)}" data-u="${esc(v.user)}">decline</button><button type="button" class="hot" data-act="dmr-yes" data-id="${esc(r.id)}" data-u="${esc(v.user)}">accept</button>`;
  else el.innerHTML = `<span>${Number(r.left) > 0 ? `Message request: they see your messages once they accept. You can send ${Number(r.left)} more.` : 'Message request sent. You can send more once they accept.'}</span>`;
}

// polls: /poll Question | A | B [| 2h]
async function makePoll(arg) {
  const v = S.view;
  if (v.kind !== 'channel' || v.dm) { sys('polls go in a server channel', 'err'); return; }
  const parts = String(arg || '').split('|').map(x => x.trim()).filter(Boolean);
  let duration = 1440;
  const last = parts[parts.length - 1];
  const dm = /^(\d+)\s*(m|min|h|d)$/i.exec(last || '');
  if (dm) { parts.pop(); duration = Number(dm[1]) * ({ m: 1, min: 1, h: 60, d: 1440 }[dm[2].toLowerCase()]); }
  const multiple = parts[0]?.startsWith('+');
  if (multiple) parts[0] = parts[0].slice(1).trim();
  const [q, ...answers] = parts;
  if (!q || answers.length < 2 || answers.length > 10) { sys('usage: /poll Question | answer | answer [| more answers] [| 2h]   (start with + to let people pick several)', 'err'); return; }
  try { await api(S.insts.get(v.origin), `/channels/${encodeURIComponent(v.cid)}/messages`, { method: 'POST', body: JSON.stringify({ message: q, poll: { answers, multiple, anonymous: false, duration: Math.max(5, Math.min(44640, duration)) } }) }); }
  catch (e) { sys('could not make the poll: ' + (e.data?.message || e.message), 'err'); }
}
async function vote(id, aid) {
  const v = S.view, m = findMsg(id); if (!m?.poll) return;
  const mine = m.poll.mine || [], had = mine.includes(aid);
  const next = m.poll.multiple ? (had ? mine.filter(x => x !== aid) : [...mine, aid]) : had ? [] : [aid];
  try { const r = await api(S.insts.get(v.origin), `/messages/${encodeURIComponent(id)}/poll/vote`, { method: 'PUT', body: JSON.stringify({ answers: next }) }); if (r.poll) updateMessage(vkeyOf(v), id, x => ({ ...x, poll: { ...r.poll, mine: r.poll.mine ?? next } })); }
  catch (e) { sys({ poll_closed: 'that poll is over' }[e.message] || 'vote failed: ' + e.message, 'err'); }
}
// captchas: Cap's widget (https://trycap.dev), loaded from where the homeserver says (Nookara's by default)
const CAP_DEFAULT = { endpoint: 'https://nookara.cc/ember/captcha/', assets: 'https://nookara.cc/cap/assets/' };
let capLoad = null;
function loadCap(assets) {
  if (customElements.get('cap-widget')) return Promise.resolve();
  return (capLoad ||= new Promise((ok, no) => {
    window.CAP_CUSTOM_WASM_URL ||= assets + 'cap_wasm_bg.wasm';
    window.CAP_CUSTOM_HASHWX_URL ||= assets + 'hashwx.wasm';
    const el = document.createElement('script');
    el.src = assets + 'widget.js'; el.async = true;
    el.onload = () => customElements.whenDefined('cap-widget').then(ok);
    el.onerror = () => { capLoad = null; no(new Error('captcha_unavailable')); };
    document.head.appendChild(el);
  }));
}
// -> the token, or null when closed
async function askCaptcha(svc, text) {
  const conf = { ...CAP_DEFAULT, ...(svc || {}) };
  if (!/^https:\/\//.test(conf.endpoint) || !/^https:\/\//.test(conf.assets)) return null;
  $('cap').hidden = false; $('cap-text').textContent = text || 'Press the box to prove you are human.'; $('cap-slot').innerHTML = '<div class="empty">loading…</div>';
  try { await loadCap(conf.assets); } catch { $('cap-slot').innerHTML = '<div class="empty">The captcha could not load.</div>'; }
  return new Promise(res => {
    const done = t => { $('cap').hidden = true; capDone = null; res(t); };
    capDone = done;
    if (!customElements.get('cap-widget')) return;
    const w = document.createElement('cap-widget');
    w.setAttribute('data-cap-api-endpoint', conf.endpoint);
    w.addEventListener('solve', e => done(e.detail?.token || null));
    $('cap-slot').replaceChildren(w);
  });
}
let capDone = null;
async function solveCaptcha(id) {
  const v = S.view, c = S.insts.get(v.origin), m = findMsg(id);
  if (!c || !m) return;
  const token = await askCaptcha(c.info?.features?.captcha, m.captcha?.user ? `This one is for ${m.captcha.user.display_name || m.captcha.user.username}.` : '');
  if (!token) return;
  try { const r = await api(c, `/messages/${encodeURIComponent(id)}/captcha`, { method: 'POST', body: JSON.stringify({ token }) }); if (r.captcha) updateMessage(vkeyOf(v), id, x => ({ ...x, captcha: r.captcha })); sys('Captcha solved.'); }
  catch (e) { sys({ captcha_not_for_you: 'that captcha is for someone else', captcha_closed: 'that captcha is closed', captcha_failed: "that didn't pass, try again" }[e.message] || 'captcha failed: ' + e.message, 'err'); }
}
// pressing a bot's button
async function pressPart(kind, id, key, selected) {
  const v = S.view, c = S.insts.get(v.origin);
  try {
    if (kind === 'comp') await api(c, `/servers/${encodeURIComponent(v.sid)}/interactions`, { method: 'POST', body: JSON.stringify({ type: 3, channel: v.cid, message: id, custom_id: key, ...(selected ? { selected } : {}) }) });
    else { const r = await api(c, `/dynamic/messages/${encodeURIComponent(id)}/action`, { method: 'POST', body: JSON.stringify({ id: key }) }); const t = typeof r?.toast === 'string' ? r.toast : r?.toast?.text; if (t) sys(t); }
  } catch (e) { sys({ bot_offline: 'that bot is offline', bot_timeout: "the bot didn't answer in time" }[e.message] || 'that did not work: ' + e.message, 'err'); }
}

// ───────────────────────── dynamic channels (a plugin or bot draws them) ─────────────────────────
const MANAGE_SERVER = 4;
const chanOf = (origin, sid, cid) => (S.detail[skey(origin, sid)]?.channels || []).find(x => x.cid === cid);
const isDyn = v => v.kind === 'channel' && !v.dm && chanOf(v.origin, v.sid, v.cid)?.type === 'dynamic';
const dynOf = v => (isDyn(v) ? S.dyn[`${v.origin}|${v.cid}`] || null : null);
// a page instead of messages? (until the view is here, what the channel list says)
const showsPage = (ch, d) => d?.personal?.view?.mode === 'ui' || (d?.view?.mode || ch?.config?.mode || 'ui') !== 'chat';
const isManager = v => { const s = S.detail[skey(v.origin, v.sid)]?.server; return !s || s.perms == null || s.owner === true || ((Number(s.perms) || 0) & MANAGE_SERVER) === MANAGE_SERVER; };
async function loadDyn(origin, cid) {
  const c = S.insts.get(origin), k = `${origin}|${cid}`;
  if (!c) return;
  const e = S.dyn[k] || (S.dyn[k] = { logs: {} });
  if (e.loading) { e.again = true; return; }
  e.loading = true; e.again = false;
  try {
    const d = S.demo ? demoDyn(cid) : await api(c, `/dynamic/channels/${encodeURIComponent(cid)}`);
    Object.assign(e, { view: d.view || null, rev: d.rev || 0, personal: d.personal || null, plugin: d.plugin || null, online: !!d.online, last_seen: d.last_seen || null, logs: d.logs || {}, ready: true, error: null });
  } catch (x) { Object.assign(e, { ready: true, error: x.message }); }
  e.loading = false;
  if (e.again) { loadDyn(origin, cid); return; }
  dynChanged(origin, cid);
}
function dynChanged(origin, cid) {
  const v = S.view;
  if (v.kind !== 'channel' || v.origin !== origin || v.cid !== cid) return;
  const d = dynOf(v);
  if (d && !showsPage(chanOf(v.origin, v.sid, v.cid), d) && !S.msgs[vkeyOf(v)]?.loaded) loadMessages(v);
  renderLog(); setPromptLabel();
}
// a log line whose seq is there already takes its place; the newest 3000 are kept
function addLines(have, lines, clear) {
  const out = clear ? [] : [...(have || [])];
  for (const l of lines || []) {
    let i = out.length - 1;
    while (i >= 0 && out[i].seq > l.seq) i--;
    if (i >= 0 && out[i].seq === l.seq) out[i] = l; else out.splice(i + 1, 0, l);
  }
  return out.slice(-3000);
}
function onDyn(c, m) {
  const e = S.dyn[`${c.origin}|${m.channel}`];
  if (!e) return;
  if (e.loading || m.type === 'dynamic_refresh') { if (e.loading) e.again = true; else loadDyn(c.origin, m.channel); return; }
  if (m.type === 'dynamic_status') { e.online = !!m.online; e.last_seen = m.last_seen || e.last_seen; }
  if (m.type === 'dynamic_view') {
    if (m.personal) e.personal = m.view ? { view: m.view, rev: m.rev } : null;
    else if (!e.rev || m.rev > e.rev) { e.view = m.view; e.rev = m.rev; }
  }
  if (m.type === 'dynamic_log') { const l = e.logs[m.id]; e.logs = { ...e.logs, [m.id]: { has_more: m.clear ? false : !!l?.has_more, lines: addLines(l?.lines, m.lines, m.clear) } }; }
  dynChanged(c.origin, m.channel);
}
async function olderLines(v, id) {
  const e = dynOf(v), l = e?.logs[id];
  if (!l?.lines?.length) return;
  const d = await api(S.insts.get(v.origin), `/dynamic/channels/${encodeURIComponent(v.cid)}/logs/${encodeURIComponent(id)}?before=${l.lines[0].seq}`);
  e.logs = { ...e.logs, [id]: { lines: [...(d.lines || []), ...e.logs[id].lines], has_more: !!d.has_more } };
  renderLog();
}
const confirmAsk = o => ask({ title: o.title, text: o.text, hint: o.hint, ok: o.ok || 'yes', input: false }).then(Boolean);
function dynCtx(v, d) {
  const c = S.insts.get(v.origin);
  return {
    act: body => (S.demo ? demoAct(body) : api(c, `/dynamic/channels/${encodeURIComponent(v.cid)}/action`, { method: 'POST', body: JSON.stringify(body) })),
    older: id => olderLines(v, id), logs: d.logs, offline: !d.online, pluginIcon: d.plugin?.icon, toast, confirm: confirmAsk, redraw: () => renderLog(),
  };
}
const ago = t => { const s = (Date.now() - toMs(t)) / 1000; return s < 90 ? 'just now' : s < 5400 ? `${Math.round(s / 60)} min ago` : s < 129600 ? `${Math.round(s / 3600)} h ago` : `${Math.round(s / 86400)} days ago`; };
// who draws the channel, whether it's here, and its settings key
function dynBar(v, d, mine) {
  if (mine) return `<div class="dybar mine"><button class="cbtn" data-act="dynback">← back</button><b>${mine.title ? DynUI.rich(mine.title) : esc(d.plugin?.name || '')}</b><span class="grow"></span><small>only you see this</small></div>`;
  if (!d.plugin) return '';
  const face = /^https?:\/\//i.test(d.plugin.icon || '') ? `<img src="${esc(d.plugin.icon)}" alt="" referrerpolicy="no-referrer" onerror="this.remove()">` : DynUI.icon('puzzle', 16);
  return `<div class="dybar">${face}<b title="${esc(`Drawn by ${d.plugin.name}${d.plugin.app?.name ? ` (${d.plugin.app.name})` : ''}`)}">${esc(d.plugin.name)}</b><span class="dyon${d.online ? ' on' : ''}" title="${d.online ? 'connected' : d.last_seen ? `last here ${ago(d.last_seen)}` : ''}"><i></i>${d.online ? 'connected' : 'offline'}</span><span class="grow"></span>${d.view?.access === 'managers' ? '<small>managers only</small>' : ''}${d.view?.settings && isManager(v) ? `<button class="cbtn" data-act="dynset"${d.online ? '' : ' disabled'}>settings</button>` : ''}</div>`;
}
function dynPageHtml(v, ch, d) {
  if (!d?.ready) return '<div class="dypage"><p class="dyempty">loading…</p></div>';
  if (!d.view) return `<div class="dypage"><p class="dyempty">${esc(d.error ? `This page could not be loaded (${d.error}).` : 'Nothing is drawn here yet.')}</p><button class="cbtn" data-act="dynretry">try again</button></div>`;
  const mine = d.personal?.view?.mode === 'ui' ? d.personal.view : null, view = mine || d.view;
  const full = (view.body || []).some(n => n?.type === 'log' && n.tall);
  return `<div class="dypage${full ? ' full' : ''}">${dynBar(v, d, mine)}${!mine && view.title ? `<h1 class="dytitle">${DynUI.rich(view.title)}</h1>` : ''}${DynUI.html(view.body || [], `dyn|${v.origin}|${v.cid}|${mine ? 'mine' : 'all'}`, dynCtx(v, d))}</div>`;
}
// above the messages of a plugin's chat
function dynStripHtml(v, d) {
  if (!d?.view) return '';
  const nt = d.view.notice ? `<div class="dynote t-${esc(d.view.notice.tone || 'neutral')}">${DynUI.rich(d.view.notice.text)}</div>` : '';
  const hd = d.view.header?.length ? DynUI.html(d.view.header, `dyn|${v.origin}|${v.cid}|head`, { ...dynCtx(v, d), gap: 'small' }) : '';
  return `<div class="dystrip">${dynBar(v, d)}${nt}${hd}</div>`;
}
async function dynAction(a) {
  const v = S.view, c = S.insts.get(v.origin);
  if (a === 'dynretry') { loadDyn(v.origin, v.cid); return; }
  if (a === 'dynback') { const e = dynOf(v); if (e) { e.personal = null; renderLog(); } if (!S.demo) api(c, `/dynamic/channels/${encodeURIComponent(v.cid)}/personal`, { method: 'DELETE' }).catch(() => {}); return; }
  if (a === 'dynset') {
    try { const r = await (S.demo ? demoAct({ id: '$settings' }) : api(c, `/dynamic/channels/${encodeURIComponent(v.cid)}/action`, { method: 'POST', body: JSON.stringify({ id: '$settings', values: {} }) })); const t = typeof r?.toast === 'string' ? r.toast : r?.toast?.text; if (t) toast(t, r.ok !== false); }
    catch (e) { toast(DynUI.errText(e), false); }
  }
}

// a short note at the bottom of the screen
let toastT = 0;
function toast(text, ok = true) {
  const el = $('toast');
  el.textContent = text; el.className = ok ? '' : 'bad'; el.hidden = false;
  clearTimeout(toastT); toastT = setTimeout(() => { el.hidden = true; }, 3800);
}

// ───────────────────────── bots: parts under messages, menus, forms, slash commands, embeds ─────────────────────────
function msgPartsCtx(m) {
  const v = S.view, c = S.insts.get(v.origin);
  return { act: body => (S.demo ? demoAct(body) : api(c, `/dynamic/messages/${encodeURIComponent(m.id)}/action`, { method: 'POST', body: JSON.stringify(body) })), toast, confirm: confirmAsk, redraw: () => renderLog(), pluginIcon: m.author?.pfp || m.author?.avatar, gap: 'small' };
}
// what a bot's pick list offers: its own options, or the server's members, roles or channels
function menuOptions(c) {
  const v = S.view, k = skey(v.origin, v.sid);
  const members = (S.members[k] || []).filter(x => !x.bot).slice(0, 100).map(x => ({ value: x.principal || x.id || x.username, label: x.display_name || x.username }));
  const roles = (S.detail[k]?.roles || []).filter(r => r.name !== '@everyone').map(r => ({ value: r.rid, label: '@' + r.name }));
  if (c.type === 3) return (c.options || []).map(o => ({ value: o.value, label: o.label || o.value, def: !!o.default }));
  if (c.type === 5) return members;
  if (c.type === 6) return roles;
  if (c.type === 7) return [...members, ...roles];
  if (c.type === 8) return textChannels(k).map(ch => ({ value: ch.cid, label: '#' + ch.name }));
  return [];
}
function menuHtml(m, c) {
  const list = menuOptions(c), max = Math.max(1, Number(c.max_values) || 1), multi = max > 1;
  return `<span class="dsel"><select data-menu="1" data-id="${esc(m.id)}" data-cid="${esc(c.custom_id || '')}"${multi ? ` multiple size="${Math.min(6, Math.max(2, list.length))}"` : ''}${c.disabled ? ' disabled' : ''}>${multi ? '' : `<option value="" selected disabled>${esc(c.placeholder || 'pick one')}</option>`}${list.map(o => `<option value="${esc(o.value)}"${multi && o.def ? ' selected' : ''}>${esc(o.label)}</option>`).join('')}</select>${multi ? `<button class="pb" data-act="menu" data-id="${esc(m.id)}" data-cid="${esc(c.custom_id || '')}" data-min="${Number(c.min_values) || 0}" data-max="${max}">${esc(c.placeholder ? 'send' : 'pick')}</button>` : ''}</span>`;
}
// Discord-style embeds a bot or webhook sent
function embedsHtml(list, ctx) {
  return (list || []).slice(0, 10).map(e => {
    if (e.link) return linkCardHtml(e.link);
    const col = Number.isFinite(Number(e.color)) && e.color !== null ? `#${Number(e.color).toString(16).padStart(6, '0')}` : '';
    const img = u => (/^https?:\/\//i.test(u || '') ? esc(u) : '');
    const au = e.author?.name ? `<div class="emb-au">${img(e.author.icon_url) ? `<img src="${img(e.author.icon_url)}" alt="" referrerpolicy="no-referrer">` : ''}${img(e.author.url) ? `<a href="${img(e.author.url)}" target="_blank" rel="noopener noreferrer nofollow">${esc(e.author.name)}</a>` : esc(e.author.name)}</div>` : '';
    const ti = e.title ? (img(e.url) ? `<a class="emb-t" href="${img(e.url)}" target="_blank" rel="noopener noreferrer nofollow">${esc(e.title)}</a>` : `<div class="emb-t">${esc(e.title)}</div>`) : '';
    const fields = e.fields?.length ? `<div class="emb-f">${e.fields.slice(0, 25).map(f => `<div class="${f.inline ? 'in' : ''}"><b>${esc(f.name)}</b><div>${fmt(String(f.value || ''), [], ctx)}</div></div>`).join('')}</div>` : '';
    const foot = e.footer?.text || e.timestamp ? `<div class="emb-ft">${img(e.footer?.icon_url) ? `<img src="${img(e.footer.icon_url)}" alt="" referrerpolicy="no-referrer">` : ''}${esc([e.footer?.text, e.timestamp && new Date(e.timestamp).toLocaleString()].filter(Boolean).join(' · '))}</div>` : '';
    return `<div class="emb"${col ? ` style="--ec:${col}"` : ''}><div class="emb-m">${au}${ti}${e.description ? `<div class="emb-d">${fmt(String(e.description), [], ctx)}</div>` : ''}${fields}${img(e.image?.url) ? `<a href="${img(e.image.url)}" target="_blank" rel="noopener noreferrer"><img class="emb-i" src="${img(e.image.url)}" alt="" loading="lazy" referrerpolicy="no-referrer"></a>` : ''}${foot}</div>${img(e.thumbnail?.url) ? `<img class="emb-th" src="${img(e.thumbnail.url)}" alt="" loading="lazy" referrerpolicy="no-referrer">` : ''}</div>`;
  }).join('');
}

// a window drawn with the same parts: a bot's form (modal), or the options of a slash command
let panel = null;
function openPanel(p) { panel = p; $('dyov').hidden = false; drawPanel(); setTimeout(() => $('dyov-body').querySelector('input,textarea,select,button')?.focus(), 0); }
function drawPanel() {
  if (!panel) return;
  $('dyov-title').textContent = panel.title || '';
  $('dyov-tag').textContent = panel.tag || '';
  const f = DynUI.focused();
  $('dyov-body').innerHTML = DynUI.html(panel.nodes, panel.scope, { ...panel.ctx, toast, confirm: confirmAsk, redraw: drawPanel });
  DynUI.after($('dyov-body'), f);
}
function closePanel() { if (panel) DynUI.forget(panel.scope); panel = null; $('dyov').hidden = true; $('input').focus(); }
function openModal(c, m) {
  const md = m.modal || {}, fields = [];
  for (const row of md.components || []) for (const x of row.type === 18 ? [{ ...row.component, label: row.label ?? row.component?.label }] : row.components || []) {
    if (x?.type === 4) fields.push({ type: 'input', id: String(x.custom_id), label: x.label || '', placeholder: x.placeholder || '', min_length: x.min_length, max_length: x.max_length || 4000, required: x.required !== false, value: x.value || '', multiline: x.style === 2 });
  }
  openPanel({
    title: md.title || 'form', tag: 'bot', scope: `modal|${m.interaction}`,
    nodes: [{ type: 'form', id: 'f', children: [...fields, { type: 'row', justify: 'end', children: [{ type: 'button', id: 'submit', label: 'submit', style: 'primary' }] }] }],
    ctx: { act: async body => { if (!S.demo) await api(c, `/servers/${encodeURIComponent(m.server)}/interactions`, { method: 'POST', body: JSON.stringify({ type: 5, channel: m.channel, source: m.interaction, fields: body.values }) }); closePanel(); return {}; } },
  });
}

// slash commands of the bots in a server (and its system bot)
async function loadCmds(v, fresh) {
  const k = skey(v.origin, v.sid);
  if (S.cmds[k] && !fresh) return S.cmds[k];
  const d = S.demo ? demoCmds() : await api(S.insts.get(v.origin), `/servers/${encodeURIComponent(v.sid)}/commands?channel=${encodeURIComponent(v.cid)}`);
  return (S.cmds[k] = { bots: d.bots || [], commands: d.commands || [] });
}
// a command's runnable forms: /name, /name sub, /name group sub, each with its own options
function flatCmds(cmds) {
  const out = [];
  for (const c of cmds.commands.filter(x => (x.type ?? 1) === 1)) {
    const subs = (c.options || []).filter(o => o.type === 1 || o.type === 2);
    if (!subs.length) { out.push({ c, path: [], name: c.name, description: c.description, options: c.options || [] }); continue; }
    for (const s of subs) {
      if (s.type === 1) out.push({ c, path: [s.name], name: `${c.name} ${s.name}`, description: s.description, options: s.options || [] });
      else for (const t of (s.options || []).filter(o => o.type === 1)) out.push({ c, path: [s.name, t.name], name: `${c.name} ${s.name} ${t.name}`, description: t.description, options: t.options || [] });
    }
  }
  return out;
}
function botName(cmds, id) { const b = cmds.bots.find(x => x.id === id); return b ? b.username : 'bot'; }
async function listCmds() {
  const v = S.view;
  if (v.kind !== 'channel' || v.dm) { sys('open a server channel first', 'err'); return; }
  try {
    const cmds = await loadCmds(v, true), list = flatCmds(cmds);
    if (!list.length) { sys('no bot commands here'); return; }
    sys(`bot commands in ${S.detail[skey(v.origin, v.sid)]?.server?.name || 'this server'} (run one like /name option:value, or just /name to fill a form):`);
    for (const x of list) sys(`/${x.name}${x.options.length ? ' ' + x.options.map(o => (o.required ? `${o.name}:` : `[${o.name}:]`)).join(' ') : ''} ... ${x.description || ''} (${botName(cmds, x.c.bot)})`);
  } catch (e) { sys('could not load the commands: ' + e.message, 'err'); }
}
// -> true when a bot command had that name
async function runBotCommand(raw) {
  const v = S.view;
  if (v.kind !== 'channel' || v.dm) return false;
  let cmds; try { cmds = await loadCmds(v); } catch { return false; }
  const words = raw.trim().split(/\s+/), list = flatCmds(cmds);
  // the longest matching name wins (/name sub over /name)
  let hit = null, used = 0;
  for (const x of list) { const parts = x.name.split(' '); if (parts.length <= words.length && parts.every((p, i) => p.toLowerCase() === words[i].toLowerCase()) && parts.length > used) { hit = x; used = parts.length; } }
  if (!hit) return false;
  const rest = raw.trim().split(/\s+/).slice(used).join(' '), values = parseOpts(rest, hit.options);
  const missing = hit.options.filter(o => o.required && values[o.name] === undefined);
  if (missing.length || (!rest && hit.options.length)) openCmdForm(hit, values, cmds); else await sendCmd(hit, values);
  return true;
}
// name:value pairs (a value runs to the next name:), or the whole text for a command with one text option
function parseOpts(text, options) {
  const out = {}, names = options.map(o => o.name), re = new RegExp(`(?:^|\\s)(${names.map(n => n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')}):`, 'gi');
  const marks = names.length ? [...text.matchAll(re)] : [];
  if (!marks.length) { const one = options.filter(o => [3].includes(o.type)); if (text && one.length === 1 && options.filter(o => o.required).length <= 1) out[one[0].name] = text; return coerce(out, options); }
  marks.forEach((m, i) => { const name = names.find(n => n.toLowerCase() === m[1].toLowerCase()); out[name] = text.slice(m.index + m[0].length, i + 1 < marks.length ? marks[i + 1].index : undefined).trim(); });
  return coerce(out, options);
}
function coerce(vals, options) {
  const v = S.view, k = skey(v.origin, v.sid), members = S.members[k] || [], roles = S.detail[k]?.roles || [];
  const who = t => { const n = String(t).replace(/^@/, '').toLowerCase(); const m = members.find(x => String(x.username).toLowerCase() === n || String(x.display_name || '').toLowerCase() === n); return m ? m.principal || m.id || m.username : t; };
  const role = t => roles.find(r => r.name.toLowerCase() === String(t).replace(/^@/, '').toLowerCase())?.rid || t;
  const chan = t => textChannels(k).find(ch => ch.name.toLowerCase() === String(t).replace(/^#/, '').toLowerCase())?.cid || t;
  for (const o of options) {
    const t = vals[o.name];
    if (t === undefined || t === '') { delete vals[o.name]; continue; }
    if (typeof t !== 'string') continue;
    vals[o.name] = o.type === 4 ? parseInt(t, 10) : o.type === 10 ? Number(t) : o.type === 5 ? /^(true|yes|on|1)$/i.test(t) : o.type === 6 ? who(t) : o.type === 8 ? role(t) : o.type === 7 ? chan(t) : o.type === 9 ? (roles.some(r => r.name.toLowerCase() === t.replace(/^@/, '').toLowerCase()) ? role(t) : who(t)) : t;
  }
  return vals;
}
async function sendCmd(x, values) {
  const v = S.view, c = S.insts.get(v.origin);
  try {
    if (S.demo) { sys(`(demo) ran /${x.name}${Object.keys(values).length ? ' with ' + JSON.stringify(values) : ''}`); return; }
    await api(c, `/servers/${encodeURIComponent(v.sid)}/interactions`, { method: 'POST', body: JSON.stringify({ type: 2, channel: v.cid, command: x.c.id, ...(x.path.length ? { path: x.path } : {}), values }) });
  } catch (e) {
    sys({ bot_offline: 'that bot is offline', unknown_command: 'that command is gone (try /commands)', bad_option: `option ${e.data?.option || ''} is not right${e.data?.reason ? ': ' + e.data.reason : ''}`, rate_limited: 'slow down a little', no_send_permission: "you can't send messages here", timed_out: 'you are timed out' }[e.message] || 'that did not work: ' + e.message, 'err');
  }
}
// a form for the options, made of dynamic UI parts
function openCmdForm(x, values, cmds) {
  const v = S.view, k = skey(v.origin, v.sid);
  const members = (S.members[k] || []).filter(m => !m.bot).slice(0, 100).map(m => ({ value: m.principal || m.id || m.username, label: m.display_name || m.username }));
  const roles = (S.detail[k]?.roles || []).filter(r => r.name !== '@everyone').map(r => ({ value: r.rid, label: '@' + r.name }));
  const chans = textChannels(k).map(ch => ({ value: ch.cid, label: '#' + ch.name }));
  const fields = x.options.filter(o => o.type !== 11).map(o => {
    const base = { id: o.name, label: o.name, hint: o.description || '', required: !!o.required };
    if (o.choices?.length) return { ...base, type: 'select', options: o.choices.map(ch => ({ value: ch.value, label: ch.name })), value: values[o.name] ?? '' };
    if (o.type === 5) return { ...base, type: 'toggle', value: values[o.name] === true };
    if (o.type === 4 || o.type === 10) return { ...base, type: 'number', min: o.min_value, max: o.max_value, step: o.type === 4 ? 1 : undefined, value: values[o.name] ?? '' };
    if (o.type === 6 || o.type === 7 || o.type === 8 || o.type === 9) return { ...base, type: 'select', options: o.type === 6 ? members : o.type === 8 ? roles : o.type === 7 ? chans : [...members, ...roles], value: values[o.name] ?? '' };
    return { ...base, type: 'input', min_length: o.min_length, max_length: o.max_length || 4000, value: values[o.name] ?? '' };
  });
  const files = x.options.some(o => o.type === 11) ? [{ type: 'notice', tone: 'warning', text: 'This command takes a file, which Hammi Chat cannot send yet.' }] : [];
  openPanel({
    title: `/${x.name}`, tag: botName(cmds, x.c.bot), scope: `cmd|${x.c.id}|${x.name}`,
    nodes: [...(x.description ? [{ type: 'text', tone: 'muted', text: x.description }] : []), ...files, { type: 'form', id: 'f', children: [...fields, { type: 'row', justify: 'end', children: [{ type: 'button', id: 'run', label: 'run', style: 'primary' }] }] }],
    ctx: { act: async body => { const vals = {}; for (const [n, val] of Object.entries(body.values || {})) if (val !== '' && val != null) vals[n] = typeof val === 'string' && x.options.find(o => o.name === n)?.type === 4 ? parseInt(val, 10) : val; closePanel(); await sendCmd(x, vals); return {}; } },
  });
}

// ───────────────────────── search and pins (shown in a window made of parts) ─────────────────────────
function msgItems(list, v) {
  const d = S.detail[skey(v.origin, v.sid)];
  return (list || []).slice(0, 100).map((m, i) => {
    const ch = (d?.channels || []).find(x => x.cid === (m.channel || m.cid));
    const when = new Date(toMs(m.created_at)).toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
    const att = m.attachments?.length ? ` [${m.attachments.length} file${m.attachments.length === 1 ? '' : 's'}]` : '';
    return { value: String(i), title: `${m.author?.display_name || m.author?.username || '?'}${ch ? ` · #${ch.name}` : ''} · ${when}`, text: (String(m.body || '').slice(0, 300) || (m.embeds?.length ? '[embed]' : '')) + att, cid: m.channel || m.cid };
  });
}
function openMsgList(title, tag, items, v, empty) {
  openPanel({
    title, tag, scope: `list|${title}|${Date.now()}`,
    nodes: [{ type: 'list', id: 'go', items: items.map(({ value, title: t, text }) => ({ value, title: t, text })), empty }],
    ctx: { act: async b => { const it = items[Number(b.value)]; closePanel(); if (it?.cid && it.cid !== v.cid) go({ kind: 'channel', origin: v.origin, sid: v.sid, cid: it.cid }); return {}; } },
  });
}
async function searchCmd(q) {
  const v = S.view;
  if (v.kind !== 'channel' || v.dm) { sys('search works in a server: open one of its channels first', 'err'); return; }
  if (!q) { sys('usage: /search words [from:name] [in:channel] [has:image|video|file|link|embed|sound]', 'err'); return; }
  try {
    const d = S.demo ? { messages: (S.msgs[vkeyOf(v)]?.list || []).filter(m => String(m.body || '').toLowerCase().includes(q.toLowerCase())) } : await api(S.insts.get(v.origin), `/servers/${encodeURIComponent(v.sid)}/search?q=${encodeURIComponent(q)}`);
    openMsgList(`"${q}"`, 'search', msgItems(d.messages || d.results || [], v), v, 'Nothing found.');
  } catch (e) { sys('search failed: ' + e.message, 'err'); }
}
async function pinsCmd() {
  const v = S.view;
  if (v.kind !== 'channel') { sys('open a channel first', 'err'); return; }
  try {
    const d = S.demo ? { messages: (S.msgs[vkeyOf(v)]?.list || []).filter(m => m.pinned) } : await api(S.insts.get(v.origin), `/channels/${encodeURIComponent(v.cid)}/pins`);
    openMsgList(`#${chanName(v.origin, v.cid)}`, 'pins', msgItems(d.messages || d.pins || [], v), v, 'No pinned messages here.');
  } catch (e) { sys('could not load the pins: ' + e.message, 'err'); }
}
async function pinMsg(id) {
  const v = S.view, vk = vkeyOf(v), m = (S.msgs[vk]?.list || []).find(x => String(x.id) === String(id));
  if (!m) return;
  try {
    if (!S.demo) await api(S.insts.get(v.origin), `/messages/${encodeURIComponent(id)}/pin`, { method: m.pinned ? 'DELETE' : 'PUT' });
    updateMessage(vk, m.id, x => ({ ...x, pinned: !m.pinned }));
    toast(m.pinned ? 'unpinned' : 'pinned');
  } catch (e) { toast(e.message === 'forbidden' || e.status === 403 ? 'you need Manage messages to pin here' : 'that did not work: ' + e.message, false); }
}

// ───────────────────────── link widgets: what a link is, shown as a card ─────────────────────────
// Nookara makes the cards for its own services (invites, payments, Glint clips, Drive, Forums, Sites) and for Nookara DMs;
// any other link's preview comes from the server the message is on. Homeserver DMs fetch nothing (privacy).
const NK_HOST = /^(www\.)?((?:ember\.)?nookara\.cc|velora\.ikelene\.net)$/i;
const urlOf = h => { try { const u = new URL(h); return /^https?:$/.test(u.protocol) ? u : null; } catch { return null; } };
function giftRefOf(h) {
  const u = urlOf(h); if (!u || u.protocol !== 'https:' || u.port || u.username || !NK_HOST.test(u.hostname)) return null;
  let m = /^\/gift\/([A-Za-z0-9]{16})\/?$/.exec(u.pathname); if (m && !u.hash && !u.search) return m[1];
  if (/^\/(chat\/?)?$/.test(u.pathname) && (m = /^#\/gift\/([A-Za-z0-9]{16})\/?$/.exec(u.hash))) return m[1];
  return null;
}
function linkKind(h) {
  const u = urlOf(h); if (!u) return null;
  const host = u.hostname.toLowerCase(), path = u.pathname.replace(/\/+$/, '');
  if (u.protocol === 'https:' && !u.port && !u.username) {
    if (NK_HOST.test(host) && (/^\/invite\/[A-Za-z0-9]{4,32}$/.test(path) || /^#\/(i\/[^/]+\/)?invite\/[A-Za-z0-9]{4,32}\/?$/.test(u.hash))) return 'nk';
    if (/(^|\.)(ikelene\.net|nookara\.cc)$/i.test(host) && /^\/invite\/[A-Za-z0-9]{4,32}$/.test(path)) return 'nk';
    if (NK_HOST.test(host) && !u.hash && (/^\/payment\/[a-f0-9]{32}$/.test(path) || /^\/pay\/(bp_[a-f0-9]{32}|[A-Za-z0-9_.-]{2,32})$/.test(path))) return 'nk';
    if ((host === 'clips.nookara.cc' && /^\/c\/[A-Za-z0-9]{10}$/.test(path)) || (/^(www\.)?ikelene\.net$/.test(host) && /^\/glint\/c\/[A-Za-z0-9]{10}$/.test(path))) return 'nk';
    if (host === 'drive.nookara.cc' && u.pathname === '/' && /^#\/(s\/[0-9a-f]{32}(\/[0-9a-f]{20})?|drive\/[0-9a-f]{20})\/?$/.test(u.hash)) return 'nk';
    if (host === 'forums.nookara.cc' && /^\/(t\/[1-9][0-9]{0,18}|c\/[^/]+|u\/[^/]+)$/.test(path)) return 'nk';
    if (/^s-[a-z0-9](?:[a-z0-9-]{0,59}[a-z0-9])?\.nookara\.cc$/.test(host) && !/--/.test(host)) return 'nk';
  }
  if (/^\/i\/[A-Za-z0-9_.-]{2,64}\/[A-Za-z0-9]{4,32}$/.test(path) && u.protocol === 'https:') return 'addr';
  return 'web';
}
const ytId = h => { const u = urlOf(h); if (!u) return null; const host = u.hostname.replace(/^(www\.|m\.|music\.)/, ''); const m = host === 'youtu.be' ? /^\/([\w-]{11})/.exec(u.pathname) : host === 'youtube.com' ? (u.pathname === '/watch' ? [0, u.searchParams.get('v')] : /^\/(?:shorts|live|embed)\/([\w-]{11})/.exec(u.pathname)) : null; return m && /^[\w-]{11}$/.test(m[1] || '') ? m[1] : null; };
const cards = new Map(); // key -> null (asking) | false (none) | card
function cardFor(url, priv) {
  const v = S.view, kind = linkKind(url), inst = kind === 'web' && v.kind === 'channel' && !priv ? v.origin : null, k = `${inst || ''}|${url}`;
  if (cards.has(k)) return cards.get(k);
  cards.set(k, null);
  if (S.demo) { cards.set(k, demoCard(url) || false); return cards.get(k); }
  const ask2 = inst ? api(S.insts.get(inst), `/unfurl?url=${encodeURIComponent(url)}`) : nk('/chat/unfurl', { method: 'POST', body: JSON.stringify({ url, private: !!priv }) });
  ask2.then(d => d?.embed || false, () => false).then(e => { cards.set(k, e || (ytId(url) ? { type: 'youtube', id: ytId(url), url } : false)); renderLog(); });
  return null;
}
// an invite by a server's address: its homeserver is asked only when this client already uses that homeserver
const addrCards = new Map();
function addrCardHtml(url) {
  const u = urlOf(url), known = [...S.insts.values()].find(c => c.origin === u.origin);
  const code = u.pathname.split('/').filter(Boolean).pop();
  let d = addrCards.get(url);
  if (known && d === undefined && !S.demo) { addrCards.set(url, null); fetch(`${u.origin}/api/v1/invite/${encodeURIComponent(code)}`, { credentials: 'omit', headers: { Accept: 'application/json' } }).then(r => (r.ok ? r.json() : r.status === 404 ? { invalid: true } : null)).catch(() => null).then(x => { addrCards.set(url, x || false); renderLog(); }); }
  if (d?.invalid) return '<div class="lc bad"><span class="lck">server invite</span><b>Invalid invite</b><small>This invite link does not work any more.</small></div>';
  const s = d?.server, abs = p => { try { return p ? new URL(p, u.origin).href : ''; } catch { return ''; } };
  return inviteCard({ name: s?.name || u.pathname.split('/')[2] || 'a server', icon: abs(s?.icon), banner: abs(s?.banner), members: s?.member_count, host: u.host }, url);
}
function inviteCard(s, url, joined) {
  const ico = /^https?:\/\//i.test(s.icon || '') ? `<img src="${esc(s.icon)}" alt="" referrerpolicy="no-referrer" onerror="this.remove()">` : `<span>${esc(String(s.name || '?').slice(0, 2).toUpperCase())}</span>`;
  const line = [s.online != null && `● ${s.online} online`, s.members != null && `${s.members} member${s.members === 1 ? '' : 's'}`, s.host].filter(Boolean).join(' · ');
  return `<div class="lc inv">${/^https?:\/\//i.test(s.banner || '') ? `<div class="lcban" style="background-image:url('${esc(s.banner)}')"></div>` : ''}<span class="lck">you've been invited to join a server</span><div class="lcrow"><span class="lcico">${ico}</span><span class="lci"><b>${esc(s.name)}</b><small>${esc(line)}</small>${s.people ? `<small>${esc(s.people)}</small>` : ''}</span><button class="cbtn" data-act="lcjoin" data-url="${esc(url)}">${joined ? 'open' : 'join'}</button></div></div>`;
}
const cnum = n => (n >= 1e6 ? `${+(n / 1e6).toFixed(1)}M` : n >= 1e3 ? `${+(n / 1e3).toFixed(1)}K` : String(n || 0));
const mmss = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const safeImg = u => (/^https:\/\//i.test(u || '') ? esc(u) : '');
const ext = n => (/\.([a-z0-9]{1,10})$/i.exec(n || '')?.[1] || '').toLowerCase();
function linkCardHtml(e, url = e.url) {
  const open = h => `<a class="cbtn" href="${esc(h)}" target="_blank" rel="noopener noreferrer nofollow">open ↗</a>`;
  const gone = (svc, text) => `<div class="lc bad"><span class="lck">${esc(svc)}</span><b>Not available</b><small>${esc(text)}</small></div>`;
  switch (e.type) {
    case 'youtube': {
      const id = /^[\w-]{11}$/.test(e.id || '') ? e.id : ytId(url); if (!id) break;
      return `<div class="lc yt"><span class="lck">youtube${e.channel ? ` · ${esc(e.channel)}` : ''}</span>${e.title ? `<a class="lct" href="${esc(url)}" target="_blank" rel="noopener noreferrer nofollow">${esc(e.title)}</a>` : ''}<div class="lcstage" data-yt="${id}"><img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" loading="lazy" referrerpolicy="no-referrer"><button class="lcplay" data-act="ytplay" data-id="${id}" title="Play">▶</button></div></div>`;
    }
    case 'glint': {
      const video = /^https:\/\/((?:(?:ember\.)?nookara\.cc|velora\.ikelene\.net)|(www\.)?ikelene\.net)\//i.test(e.video || '') ? e.video : '';
      const ratio = e.width && e.height ? Math.min(2.4, Math.max(0.5, e.width / e.height)) : 16 / 9;
      const meta = [e.game, e.duration != null && mmss(e.duration), e.views != null && `${cnum(e.views)} views`, e.likes != null && `♥ ${cnum(e.likes)}`].filter(Boolean).join(' · ');
      return `<div class="lc clip"><span class="lck">glint clip</span><div class="lcrow">${safeImg(e.avatar) ? `<img class="lcav" src="${safeImg(e.avatar)}" alt="" referrerpolicy="no-referrer" onerror="this.remove()">` : ''}<span class="lci"><b>${e.user ? `${esc(e.user)} shared ${esc(e.title || 'a clip')}` : esc(e.title || 'a clip')}</b><small>${esc(meta)}</small></span>${open(e.url || url)}</div><div class="lcstage" style="aspect-ratio:${ratio}">${safeImg(e.thumb) ? `<img src="${safeImg(e.thumb)}" alt="" loading="lazy" referrerpolicy="no-referrer">` : ''}${video ? `<button class="lcplay" data-act="clipplay" data-src="${esc(video)}" data-poster="${safeImg(e.thumb)}" title="Play clip">▶</button>` : ''}${e.duration != null ? `<span class="lclen">${mmss(e.duration)}</span>` : ''}</div></div>`;
    }
    case 'invite': {
      if (e.invalid) return '<div class="lc bad"><span class="lck">server invite</span><b>Invalid invite</b><small>This invite link does not work any more.</small></div>';
      const s = e.server || {}, names = (e.people || []).map(p => p.username), others = Math.max(0, (s.member_count || 0) - names.length);
      const people = names.length ? `join ${names.join(', ')}${others ? ` and ${others} other${others === 1 ? '' : 's'}` : ''}` : '';
      const mine = e.inst && [...S.insts.values()].some(c => c.origin === e.inst && c.servers.some(x => x.sid === s.sid));
      return inviteCard({ name: s.name || 'a server', icon: s.icon, banner: s.banner, online: s.online, members: s.member_count, host: e.inst ? hostOf(e.inst) : '', people }, url, e.joined || mine);
    }
    case 'profile': return `<a class="lc prof" href="https://nookara.cc/u/${encodeURIComponent(e.username || '')}" target="_blank" rel="noopener noreferrer">${safeImg(e.banner) ? `<div class="lcban" style="background-image:url('${safeImg(e.banner)}')"></div>` : ''}<span class="lck">nookara profile</span><div class="lcrow">${safeImg(e.pfp) ? `<img class="lcav" src="${safeImg(e.pfp)}" alt="" referrerpolicy="no-referrer">` : ''}<span class="lci"><b${/^#[0-9a-f]{6}$/i.test(e.color || '') ? ` style="color:${e.color}"` : ''}>${esc(e.username)}</b><small>${esc(e.bio || '')}</small></span></div></a>`;
    case 'payment': {
      if (e.invalid) return '<div class="lc bad"><span class="lck">payment</span><b>Payment link</b><small>This payment link does not work any more.</small></div>';
      const cr = n => `${Number(n).toLocaleString()} credits`, ST = { pending: 'waiting for payment', paid: 'paid', cancelled: 'cancelled', expired: 'expired', failed: 'failed' };
      const title = e.kind === 'user' ? `Pay ${e.username}` : e.kind === 'bot' ? `${cr(e.amount)} to ${e.bot}` : `${cr(e.amount)} to ${e.to}`;
      const sub = e.kind === 'user' ? 'Send Nookara credits to this person.' : e.kind === 'bot' ? e.description || 'A payment request from a bot.' : `Requested by ${e.project}.`;
      return `<div class="lc pay"><span class="lck">${e.kind === 'user' ? 'payment link' : 'payment request'}</span><div class="lcrow">${safeImg(e.pfp) ? `<img class="lcav" src="${safeImg(e.pfp)}" alt="" referrerpolicy="no-referrer">` : '<span class="lcico"><span>¢</span></span>'}<span class="lci"><b>${esc(title)}</b><small>${esc(sub)}${e.status ? ` · ${esc(ST[e.status] || e.status)}` : ''}</small></span><a class="cbtn" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${e.kind === 'user' ? 'pay' : e.status && e.status !== 'pending' ? 'view' : 'review'} ↗</a></div></div>`;
    }
    case 'drive': {
      if (e.unavailable) return gone('nookara drive', 'This item is private, or its link was turned off or removed.');
      const folder = e.kind === 'folder', x = ext(e.name);
      const meta = folder ? `folder · ${e.items || 0} item${e.items === 1 ? '' : 's'}` : [x && `${x.toUpperCase()} file`, size(e.size)].filter(Boolean).join(' · ');
      return `<div class="lc"><span class="lck">nookara drive</span><div class="lcrow"><span class="lcico">${safeImg(e.thumb) ? `<img src="${safeImg(e.thumb)}" alt="" referrerpolicy="no-referrer" onerror="this.remove()">` : `<span>${folder ? '▤' : x.slice(0, 3).toUpperCase() || '▢'}</span>`}</span><span class="lci"><b>${esc(e.name)}</b><small>${esc(meta)}${e.owner?.username ? ` · shared by ${esc(e.owner.username)}` : ''}</small></span>${open(url)}</div></div>`;
    }
    case 'forum': {
      if (e.unavailable) return gone('nookara forums', "This was removed, is waiting for review, or isn't visible to you.");
      if (e.kind === 'community') return `<div class="lc"><span class="lck">nookara forums community</span><div class="lcrow">${safeImg(e.icon) ? `<span class="lcico"><img src="${safeImg(e.icon)}" alt="" referrerpolicy="no-referrer"></span>` : ''}<span class="lci"><b>${esc(e.name)}</b><small>${esc([e.description, `${e.topics || 0} topics · ${e.posts || 0} posts`].filter(Boolean).join(' · '))}</small></span>${open(url)}</div></div>`;
      if (e.kind === 'user') return `<div class="lc"><span class="lck">nookara forums profile</span><div class="lcrow">${safeImg(e.pfp) ? `<img class="lcav" src="${safeImg(e.pfp)}" alt="" referrerpolicy="no-referrer">` : ''}<span class="lci"><b>${esc(e.username)}</b><small>${esc(`${e.posts || 0} posts${e.rank_label && e.rank_label !== 'Member' ? ` · ${e.rank_label}` : ''}`)}</small></span>${open(url)}</div></div>`;
      return `<div class="lc"><span class="lck">${esc(e.community?.name || 'nookara forums')}${e.pinned ? ' · pinned' : ''}${e.locked ? ' · locked' : ''}</span><a class="lct" href="${esc(url)}" target="_blank" rel="noopener noreferrer nofollow">${esc(e.title)}</a>${e.excerpt ? `<span class="lcd">${esc(e.excerpt)}</span>` : ''}<small class="lcf">${esc([e.author?.username, `${cnum(e.replies || 0)} replies`, `▲ ${cnum(e.score || 0)}`].filter(Boolean).join(' · '))}</small></div>`;
    }
    case 'site': {
      if (e.unavailable) return gone(e.host || 'nookara sites', "There's no site here, or it's turned off or taken down.");
      const ACC = { signed_in: 'only for people signed in to Nookara', people: 'only for people its owner picked', password: 'needs a password', private: 'private' };
      if (e.kind === 'closed') return `<div class="lc"><span class="lck">${esc(e.host)}</span><div class="lcrow"><span class="lcico"><span>⌂</span></span><span class="lci"><b>${esc(e.host)}</b><small>${esc(ACC[e.access] || 'not public')}</small></span>${open(url)}</div></div>`;
      if (e.kind === 'missing' || e.kind === 'file') return `<div class="lc"><span class="lck">${esc(e.host)}</span><div class="lcrow"><span class="lci"><b>${esc(e.kind === 'file' ? e.name : 'Page not found')}</b><small>${esc(e.kind === 'file' ? size(e.size) : `nothing at ${e.path} on ${e.host}`)}</small></span>${open(url)}</div></div>`;
      return `<div class="lc"${/^#[0-9a-f]{6}$/i.test(e.color || '') ? ` style="--ec:${e.color}"` : ''}><span class="lck">${esc(e.host)}</span>${safeImg(e.image) ? `<img class="lcimg" src="${safeImg(e.image)}" alt="" loading="lazy" referrerpolicy="no-referrer">` : ''}<a class="lct" href="${esc(url)}" target="_blank" rel="noopener noreferrer nofollow">${esc(e.title || e.heading || e.host)}</a>${e.description || e.excerpt ? `<span class="lcd">${esc(e.description || e.excerpt)}</span>` : ''}<small class="lcf">${esc([e.owner?.username && `by ${e.owner.username}`, `${e.pages || 0} pages`].filter(Boolean).join(' · '))}</small></div>`;
    }
  }
  // any page: { site, title, url, description, color, image, large }
  if (!e.title && !e.description && !e.image) return '';
  const col = e.color != null && Number.isFinite(Number(e.color)) ? `#${Number(e.color).toString(16).padStart(6, '0')}` : '';
  const img = /^https?:\/\//i.test(e.image || '') ? esc(e.image) : '';
  return `<div class="lc web${e.large ? ' large' : ''}"${col ? ` style="--ec:${col}"` : ''}><div class="lcw">${e.site ? `<span class="lck">${esc(e.site)}</span>` : ''}${e.title ? `<a class="lct" href="${esc(e.url || url)}" target="_blank" rel="noopener noreferrer nofollow">${esc(e.title)}</a>` : ''}${e.description ? `<span class="lcd">${esc(String(e.description).slice(0, 350))}</span>` : ''}${img && e.large ? `<img class="lcimg" src="${img}" alt="" loading="lazy" referrerpolicy="no-referrer">` : ''}</div>${img && !e.large ? `<img class="lcth" src="${img}" alt="" loading="lazy" referrerpolicy="no-referrer">` : ''}</div>`;
}
// the cards under a message (at most 3 links); links a card replaces don't need to show twice, but stay in the text
function linkCards(m, body, skip) {
  if (S.view.dm || m.pending || m.suppress_embeds || m.embeds?.length || SET.prev === false) return '';
  const priv = S.view.kind === 'dm';
  const urls = [...new Set((String(body).match(/https?:\/\/[^\s<>"']+/g) || []).map(u => u.replace(/[.,:;!?)\]]+$/, '')))].filter(u => !skip.has(u) && !/#nke=/.test(u) && !giftRefOf(u)).slice(0, 3);
  let out = '';
  for (const u of urls) {
    if (linkKind(u) === 'addr') { out += addrCardHtml(u); continue; }
    const e = cardFor(u, priv);
    if (e) out += linkCardHtml(e, u);
  }
  return out;
}

// ───────────────────────── encrypted DM keys (/unlock) ─────────────────────────
let hinted = false;
function e2eeHint() {
  if (hinted || S.demo) return; hinted = true;
  const st = HC.status();
  if (st === 'locked') sys('Your encrypted DMs are locked on this device. Type /unlock to read them.');
  else if (st === 'none') sys('You have not set up encrypted DMs yet. Type /unlock to set them up.');
}
let linkReq = null;
function openKeys(note = '') {
  const st = HC.status(), box = $('keys-body');
  const t = HC.passcodeType();
  let html = `<div class="h">ENCRYPTED DMS</div>`;
  if (note) html += `<p class="${/fail|wrong|error|denied|expired/i.test(note) ? 'bad' : 'ok'}">${esc(note)}</p>`;
  if (st === 'ready') html += `<p>Unlocked on this device. Your DMs are end-to-end encrypted: Nookara only ever sees scrambled text.</p><div class="login-actions"><button class="kbtn" data-act="e2ee-close">Done</button></div>`;
  else if (st === 'locked') html += `<p>Your DMs are encrypted. To read them here, unlock with the ${t === 'pin' ? 'PIN' : 'password'} you chose in the Ember app, your recovery code, or approve this browser from another device.</p>
    <label>${t === 'pin' ? 'PIN' : 'Password'}<input id="k-pass" type="password" autocomplete="off" ${t === 'pin' ? 'inputmode="numeric"' : ''}></label>
    <div class="login-actions"><button class="kbtn" data-act="e2ee-pass">Unlock</button></div>
    ${HC.hasRecovery() ? `<label>Recovery code<input id="k-rec" autocomplete="off" placeholder="XXXX-XXXX-XXXX-XXXX-XXXX-XXXX-XX"></label><div class="login-actions"><button class="kbtn alt" data-act="e2ee-rec">Use recovery code</button></div>` : ''}
    <div class="login-actions"><button class="kbtn alt" data-act="e2ee-link">Approve from another device</button><button class="kbtn alt" data-act="e2ee-close">Later</button></div>
    <div id="k-link"></div>`;
  else if (st === 'none') html += `<p>Encrypted DMs are not set up for your account yet. Pick a password of 10 or more characters. It locks a backup of your keys on Nookara, so you can read your DMs on other devices.</p>
    <label>Password<input id="k-new" type="password" autocomplete="new-password"></label><label>Type it again<input id="k-new2" type="password" autocomplete="new-password"></label>
    <div class="login-actions"><button class="kbtn" data-act="e2ee-setup">Set up</button><button class="kbtn alt" data-act="e2ee-close">Later</button></div>`;
  else html += `<p>Still checking your keys with Nookara...</p><div class="login-actions"><button class="kbtn alt" data-act="e2ee-close">Close</button></div>`;
  box.innerHTML = html;
  $('keydlg').hidden = false;
  box.querySelector('input')?.focus();
}
function closeKeys() { linkReq?.cancel(); linkReq = null; $('keydlg').hidden = true; $('input').focus(); }
const E2EE_ERR = { wrong_passcode: 'That PIN or password is wrong.', invalid_auth: 'That did not match.', rate_limited: 'Too many tries. Wait a bit and try again.', locked_out: 'Too many wrong tries. Wait a while, or use your recovery code.', argon2_unreachable: 'Could not load the unlock code. Check your connection.', link_denied: 'The other device said no.', link_expired: 'That request expired. Try again.', link_mismatch: 'Nookara handed back a different key than this browser made, so this was stopped.' };
async function unlockWith(kind) {
  const val = id => ($(id)?.value || '').trim();
  try {
    // read the PIN before openKeys() redraws the window (the redraw empties the field)
    if (kind === 'pass') { const pass = $('k-pass')?.value || ''; if (!pass.trim()) return; openKeys('Unlocking... (this takes a few seconds)'); await HC.unlockPasscode(pass); }
    else if (kind === 'rec') { const v = val('k-rec'); if (!v) return; openKeys('Unlocking...'); await HC.unlockRecovery(v); }
    else if (kind === 'setup') {
      const a = $('k-new').value, b2 = $('k-new2').value;
      const type = 'password'; // (PINs are no longer offered for new keys; old PIN accounts unlock with it as their password)
      if (a !== b2) { openKeys('Those two did not match.'); return; }
      if (a.length < 10 || /^\d+$/.test(a)) { openKeys('Use a password of 10 or more characters (not only digits).'); return; }
      openKeys('Setting up... (this takes a few seconds)');
      const code = await HC.setup(type, a);
      $('keys-body').innerHTML = `<div class="h">SAVE YOUR RECOVERY CODE</div><p>If you forget your password, this is the only other way to read your DMs. Write it down somewhere safe. It is shown only once.</p><pre class="code big">${esc(code)}</pre><div class="login-actions"><button class="kbtn" data-act="e2ee-close">I saved it</button></div>`;
      afterUnlock(); return;
    } else if (kind === 'link') {
      linkReq?.cancel();
      linkReq = await HC.startLink('Hammi Chat on ' + (navigator.userAgentData?.platform || navigator.platform || 'a browser'));
      $('k-link').innerHTML = `<p>On a device where your DMs are already unlocked, open the Ember app, go to Settings > Privacy and enter this code:</p><pre class="code big">${esc(linkReq.code)}</pre><p class="fine">Waiting for approval... It expires in 10 minutes.</p>`;
      await linkReq.wait;
    }
    afterUnlock(); openKeys('Unlocked! Your encrypted DMs can be read here now.');
  } catch (e) { openKeys(E2EE_ERR[e.message] || E2EE_ERR[e.data?.error] || 'That did not work: ' + e.message); }
}
function afterUnlock() {
  for (const k of Object.keys(S.msgs)) if (k.startsWith('d|') || S.sdms.some(d => k === `c|${d.host_origin}|${d.channel}`)) S.msgs[k] = null;
  if (S.view.kind === 'dm' || S.view.dm) loadMessages(S.view);
  loadDMs();
}
$('keydlg').addEventListener('keydown', e => {
  if (e.key === 'Escape') closeKeys();
  if (e.key === 'Enter' && e.target.id === 'k-pass') unlockWith('pass');
  if (e.key === 'Enter' && e.target.id === 'k-rec') unlockWith('rec');
});

// custom emoji: the lists from Nookara and every connected server, for their picture addresses
async function loadEmojis() {
  const lists = await Promise.all([nk('/chat/emojis').catch(() => null), ...[...S.insts.values()].filter(c => c.status === 'open').map(c => api(c, '/emojis').catch(() => null))]);
  for (const d of lists) for (const sv of d?.servers || []) for (const e of sv.emojis || []) if (e.url && !S.emojiUrls[e.eid]) S.emojiUrls[e.eid] = e.url;
  S.emojiSets = lists.flatMap(d => (d?.servers || []).map(sv => ({ name: String(sv.name || 'server'), icon: /^https:\/\//.test(sv.icon_url || '') ? sv.icon_url : '', emojis: (sv.emojis || []).filter(e => e.url && e.name && e.eid) })));
}

// ───────────────────────── jump (Ctrl+K) ─────────────────────────
function jumpItems() {
  const items = [];
  for (const c of S.insts.values()) for (const s of c.servers) {
    const d = S.detail[skey(c.origin, s.sid)];
    for (const ch of textChannels(skey(c.origin, s.sid))) items.push({ label: `#${ch.name}`, sub: d?.server?.name || s.name || '', v: { kind: 'channel', origin: c.origin, sid: s.sid, cid: ch.cid } });
  }
  for (const d of S.dms) items.push({ label: `@${d.username}`, sub: 'direct', v: { kind: 'dm', user: d.username } });
  for (const d of S.sdms) if (d.host_origin && d.channel) items.push({ label: `@${dmTitle(d)}`, sub: `direct · ${d.host}`, v: { kind: 'channel', origin: d.host_origin, sid: d.sid, cid: d.channel, dm: d.id } });
  return items;
}
let jumpSel = 0;
function openJump() { $('jump').hidden = false; $('jump-input').value = ''; jumpSel = 0; renderJump(); $('jump-input').focus(); }
function closeJump() { $('jump').hidden = true; $('input').focus(); }
function jumpMatches() {
  const q = $('jump-input').value.trim().toLowerCase().replace(/^[#@]/, '');
  const all = jumpItems();
  if (!q) return all.slice(0, 30);
  return all.filter(x => (x.label + ' ' + x.sub).toLowerCase().includes(q)).slice(0, 30);
}
function renderJump() {
  const list = jumpMatches();
  jumpSel = Math.max(0, Math.min(jumpSel, list.length - 1));
  $('jump-list').innerHTML = list.length ? list.map((x, i) => `<button class="ln ${i === jumpSel ? 'on' : ''}" data-i="${i}">${esc(x.label)} <small>${esc(x.sub)}</small></button>`).join('') : '<div class="empty">nothing found. Type a name and press Enter to DM them.</div>';
}
$('jump-input').addEventListener('input', () => { jumpSel = 0; renderJump(); });
$('jump-input').addEventListener('keydown', e => {
  const list = jumpMatches();
  if (e.key === 'ArrowDown') { jumpSel++; renderJump(); e.preventDefault(); }
  else if (e.key === 'ArrowUp') { jumpSel--; renderJump(); e.preventDefault(); }
  else if (e.key === 'Enter') { e.preventDefault(); const x = list[jumpSel]; const q = $('jump-input').value.trim(); closeJump(); if (x) (x.v.dm ? openSdm(x.v.dm) : go(x.v)); else if (q) openDmWith(q); }
  else if (e.key === 'Escape') closeJump();
});
$('jump-list').addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (!b) return; const x = jumpMatches()[+b.dataset.i]; closeJump(); if (x) (x.v.dm ? openSdm(x.v.dm) : go(x.v)); });
$('jump').addEventListener('click', e => { if (e.target === $('jump')) closeJump(); });

// ───────────────────────── input + clicks ─────────────────────────
const input = $('input');
function autosize() { input.style.height = 'auto'; input.style.height = Math.min(input.scrollHeight, 180) + 'px'; }
input.addEventListener('input', () => { autosize(); if (input.value && !input.value.startsWith('/')) sendTyping(); });
input.addEventListener('keydown', e => {
  if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); $('prompt').requestSubmit(); }
  else if (e.key === 'Escape') { if (S.editing) { S.editing = null; input.value = ''; setPromptLabel(); } setReply(null); }
  else if (e.key === 'ArrowUp' && !input.value) {
    const vk = vkeyOf(S.view), id = S.lastSent[vk];
    const m = id ? findMsg(id) : null;
    if (m && !m.pending) { e.preventDefault(); S.editing = { id: m.id, vkey: vk }; input.value = m.body || ''; setPromptLabel(); autosize(); }
  }
});
// ───────────────────────── profile (your Nookara profile, status) ─────────────────────────
const prof = { base: null, media: {}, status: 'online', picFor: null, color: null };
const absUrl = u => (!u ? '' : /^https:\/\//.test(u) ? u : u.startsWith('/') ? NOOKARA + u : '');
const PROF_ERR = { insufficient_scope: 'Hammi Chat needs the "edit profile" permission on Nookara for this. Add it to the app, then sign out and in again.', display_name_too_long: 'Display names are at most 32 characters.', display_name_at: "Display names can't start with @.", display_name_reserved: 'That name is reserved, pick another.', invalid_display_name: "That display name can't be used.", display_name_bad_characters: 'Display names can only use letters, numbers, symbols and single spaces.', bio_too_long: 'Your bio is too long.', invalid_website: 'Website links look like https://your-site.com', gif_pro_only: 'Animated pictures need Nookara Pro.', file_too_large: 'That picture is too big.', upload_suspended: 'Uploads are suspended on your account.' };
function profMsg(t, ok) { const e = $('pf-msg'); e.textContent = t || ''; e.classList.toggle('pf-ok', !!ok); }
function drawPics() {
  const pick = t => prof.media[t] === 'remove' ? '' : prof.media[t]?.preview || absUrl(prof.base?.[t]);
  const pf = pick('pfp'), bn = pick('banner');
  $('prof-pfp').style.backgroundImage = pf ? `url("${pf.replace(/"/g, '%22')}")` : '';
  $('prof-pfp').textContent = pf ? '' : initials(S.me || '?');
  $('prof-banner').style.backgroundImage = bn ? `url("${bn.replace(/"/g, '%22')}")` : '';
}
function drawStatus() { document.querySelectorAll('#pf-status [data-st]').forEach(b => { b.parentElement.querySelector('.led').classList.toggle('on', b.dataset.st === prof.status); b.classList.toggle('orange', b.dataset.st === prof.status); b.classList.toggle('black', b.dataset.st !== prof.status); }); }
function drawColor() { $('pf-color').parentElement.classList.toggle('none', !prof.color); if (prof.color) $('pf-color').value = prof.color; }
const bioLimit = () => prof.base?.bio_limit || 200;
function bioCount() { const n = [...$('pf-bio').value].length; $('pf-bio-n').textContent = `${n} / ${bioLimit()}`; }
async function openProfile() {
  profOpen = true; if ($('sheet').hidden || S.page !== 'profile') openSettings('profile');
  $('prof-user').textContent = S.me || ''; profMsg('loading…');
  prof.media = {};
  let d;
  try { d = S.demo ? { account: { username: S.me, display_name: 'Dipish' }, profile: { bio: 'I make hammi.ca and its games.', pronouns: '', website: 'https://hammi.ca', color: '#ff5a1f', name_font: { name: 'Space Mono' }, name_effect: 'shimmer' }, pro: true } : await nk('/account/me'); }
  catch (e) { profMsg("Couldn't load your profile: " + (PROF_ERR[e.message] || e.message)); return; }
  const a = d.account || d.user || d, p = d.profile || {};
  prof.base = { display_name: a.display_name || '', bio: p.bio || '', pronouns: p.pronouns || '', website: p.website || '', color: p.color || '', pfp: p.pfp || '', banner: p.banner || '', bio_limit: p.bio_limit || a.bio_limit || d.bio_limit };
  if (prof.base.pfp) { S.myInfo = { ...(S.myInfo || {}), pfp: prof.base.pfp }; renderStatus(); }
  $('pf-name').value = prof.base.display_name; $('pf-pronouns').value = prof.base.pronouns; $('pf-bio').value = prof.base.bio; $('pf-web').value = prof.base.website;
  prof.color = /^#[0-9a-f]{6}$/i.test(prof.base.color) ? prof.base.color : null;
  prof.status = S.myStatus || 'online';
  $('pf-custom').value = S.myCustom || '';
  const fn = p.name_font && typeof p.name_font === 'object' ? p.name_font.name : p.name_font;
  prof.pro = !!(a.supporter || a.pro || d.pro || p.supporter);
  prof.lookBase = { name_font: fn || null, name_effect: p.name_effect || null, color_gradient: p.color_gradient && !p.color_gradient.locked ? { angle: p.color_gradient.angle ?? 90, stops: [...p.color_gradient.stops] } : null };
  prof.look = JSON.parse(JSON.stringify(prof.lookBase));
  prof.video = p.video_bg || null; prof.videoBusy = false;
  drawPics(); drawStatus(); drawColor(); bioCount(); drawLook(); profMsg(''); drawProfPreview();
  $('pf-name').focus();
}
function closeProfile() { Object.values(prof.media).forEach(m => m?.preview && URL.revokeObjectURL(m.preview)); prof.media = {}; profOpen = false; toggleSettings(false); }
async function saveProfile() {
  const name = $('pf-name').value.trim(), bio = $('pf-bio').value, web = $('pf-web').value.trim();
  if ([...bio].length > bioLimit()) { profMsg(`Your bio can be at most ${bioLimit()} characters.`); return; }
  if (web && !/^https?:\/\/\S+\.\S+/.test(web)) { profMsg(PROF_ERR.invalid_website); return; }
  $('pf-save').disabled = true; profMsg('saving…');
  try {
    if (!S.demo) {
      const b = prof.base;
      const fields = { display_name: name || null, bio, pronouns: $('pf-pronouns').value.trim(), website: web, color: prof.color || null };
      const L = prof.look, LB = prof.lookBase, lookCh = {};
      if (L.name_font !== LB.name_font) lookCh.name_font = L.name_font;
      if (L.name_effect !== LB.name_effect) lookCh.name_effect = L.name_effect;
      if (JSON.stringify(L.color_gradient) !== JSON.stringify(LB.color_gradient)) lookCh.color_gradient = L.color_gradient ? { angle: L.color_gradient.angle, stops: L.color_gradient.stops } : null;
      if (lookCh.color_gradient) fields.color = lookCh.color_gradient.stops[0]; // (older apps show the first colour)
      if (Object.keys(lookCh).length || name !== b.display_name || bio !== b.bio || fields.pronouns !== b.pronouns || web !== b.website || (fields.color || '') !== (b.color || '')) await nk('/account/update', { method: 'PATCH', body: JSON.stringify({ ...fields, ...lookCh }) });
      for (const t of ['pfp', 'banner']) {
        const m = prof.media[t]; if (!m) continue;
        if (m === 'remove') await nk(`/media/${t}`, { method: 'DELETE' });
        else { const fd = new FormData(); fd.append('file', m.file); await nk(`/media/${t}`, { method: 'POST', body: fd }); }
      }
      const custom = $('pf-custom').value.trim();
      if (custom !== (S.myCustom || '')) { await nk('/chat/presence/custom', { method: 'POST', body: JSON.stringify({ text: custom }) }); S.myCustom = custom; }
      if (prof.status !== (S.myStatus || 'online')) { S.home.ws?.readyState === 1 && S.home.ws.send(JSON.stringify({ type: 'set_status', status: prof.status, persist: true })); S.myStatus = prof.status; }
    } else { S.myStatus = prof.status; S.myCustom = $('pf-custom').value.trim(); }
    profMsg(S.demo ? 'Demo mode: nothing was saved.' : 'Saved.', true);
    if (!S.demo) setTimeout(() => { if (!$('sheet').hidden && S.page === 'profile') openProfile(); }, 600);
  } catch (e) { profMsg("Couldn't save: " + (PROF_ERR[e.message] || e.message)); }
  finally { $('pf-save').disabled = false; renderStatus(); }
}
$('prof-form').addEventListener('submit', e => { e.preventDefault(); saveProfile(); });
$('pf-close').addEventListener('click', closeProfile);
$('prof-form').addEventListener('input', () => setTimeout(drawProfPreview)); $('prof-form').addEventListener('click', () => setTimeout(drawProfPreview));
$('profile').addEventListener('keydown', e => { if (e.key === 'Escape') { e.stopPropagation(); closeProfile(); } });
$('pf-signout').addEventListener('click', () => ask({ title: 'account', tag: S.me, text: `Signed in as ${S.me}. Sign out?`, input: false, ok: 'sign out' }).then(y => { if (y) { closeProfile(); signOut(); } }));
$('pf-status').addEventListener('click', e => { const b = e.target.closest('[data-st]'); if (b) { prof.status = b.dataset.st; drawStatus(); } });
$('pf-color').addEventListener('input', e => { prof.color = e.target.value; drawColor(); });
$('pf-color-clear').addEventListener('click', () => { prof.color = null; drawColor(); });
$('pf-bio').addEventListener('input', bioCount);
document.querySelectorAll('[data-pic]').forEach(b => b.addEventListener('click', () => { prof.picFor = b.dataset.pic; $('prof-file').click(); }));
document.querySelectorAll('[data-pic-del]').forEach(b => b.addEventListener('click', () => { prof.media[b.dataset.picDel] = 'remove'; drawPics(); }));
$('prof-file').addEventListener('change', e => {
  const f = e.target.files[0]; e.target.value = ''; if (!f || !prof.picFor) return;
  if (!/^image\/(png|jpeg|gif|webp)$/.test(f.type)) { profMsg('Pick a PNG, JPG, GIF or WebP picture.'); return; }
  if (f.size > 10 * 1048576) { profMsg(PROF_ERR.file_too_large); return; }
  prof.media[prof.picFor] = { file: f, preview: URL.createObjectURL(f) }; drawPics(); profMsg('');
});

// ───────────────────────── name looks: a Nookara account's name font, gradient (Pro) and hover animation ─────────────────────────
// Fonts only ever load from Nookara's own hosts. Names on Ember servers get their look from Nookara (/chat/identities).
const NAME_FONTS = { // name -> [file, size against a normal name, weight]
  'Fredoka': ['fredoka', 1.0, 600], 'Comfortaa': ['comfortaa', 0.98, 700], 'Space Mono': ['space-mono', 0.92, 700],
  'Pacifico': ['pacifico', 0.92, 400], 'Press Start 2P': ['press-start-2p', 0.62, 400], 'Orbitron': ['orbitron', 0.9, 700],
  'Righteous': ['righteous', 1.0, 400], 'Bungee': ['bungee', 0.86, 400], 'Caveat': ['caveat', 1.25, 700], 'Lobster': ['lobster', 1.02, 400],
  'Silkscreen': ['silkscreen', 0.9, 400], 'Audiowide': ['audiowide', 0.9, 400], 'Permanent Marker': ['permanent-marker', 0.98, 400],
  'Major Mono Display': ['major-mono-display', 0.88, 400], 'Rubik Glitch': ['rubik-glitch', 0.94, 400], 'Cinzel': ['cinzel', 0.98, 700],
  'Satisfy': ['satisfy', 1.12, 400], 'VT323': ['vt323', 1.3, 400], 'Bangers': ['bangers', 1.08, 400], 'Creepster': ['creepster', 1.05, 400],
  'Unbounded': ['unbounded', 0.85, 600], 'Grenze Gotisch': ['grenze-gotisch', 1.08, 600], 'Monoton': ['monoton', 0.82, 400], 'Syne': ['syne', 1.0, 700],
};
const FREE_FONTS = new Set(['Fredoka', 'Comfortaa', 'Space Mono']);
const NAME_FX = { shimmer: 'shimmer', wave: 'wave', glow: 'glow pulse', bounce: 'bounce', slide: 'gradient slide' };
const isNkUrl = u => { try { const x = new URL(u); return x.protocol === 'https:' && (x.hostname === 'nookara.cc' || x.hostname.endsWith('.nookara.cc')); } catch { return false; } };
const fontLoads = new Map();
function nameFont(v) {
  if (v && typeof v === 'object' && v.locked) return null;
  const name = v && typeof v === 'object' ? v.name : v, f = typeof name === 'string' ? NAME_FONTS[name] : null;
  if (!f) return null;
  const family = `nk-name-${f[0]}`;
  if (!fontLoads.has(family) && typeof FontFace === 'function') {
    const file = v && typeof v.file === 'string' && isNkUrl(v.file) ? v.file : `https://cdn.nookara.cc/uploads/fonts/names/${f[0]}.woff2`;
    fontLoads.set(family, new FontFace(family, `url("${file}") format("woff2")`, { weight: String(f[2]), display: 'swap' }).load().then(x => { document.fonts.add(x); return true; }, () => false));
  }
  return { name, family, scale: f[1], weight: f[2] };
}
const cleanGrad = g => (g && !g.locked && Array.isArray(g.stops) && g.stops.length >= 2 && g.stops.length <= 5 && g.stops.every(s => /^#[0-9a-f]{6}$/i.test(s)) ? { angle: Number.isFinite(+g.angle) ? Math.round(+g.angle) : 90, stops: g.stops } : null);
const gradCss = g => `linear-gradient(${g.angle}deg, ${g.stops.join(', ')})`;
const LOOK_KEYS = ['name_font', 'name_effect', 'color_gradient'];
const hasLook = x => !!x && LOOK_KEYS.some(k => x[k]);
function lookOf(u) {
  if (!u) return null;
  const font = nameFont(u.name_font), grad = cleanGrad(u.color_gradient), fx = NAME_FX[u.name_effect] ? u.name_effect : null;
  return font || grad || fx ? { font, grad, fx } : null;
}
// whose look goes on a name: the person object when it has one, else their Nookara face (asked for in batches)
const faceAsked = new Map();
let faceQ = new Set(), faceT = 0;
function lookSrc(u) {
  if (!u || u.webhook || u.bridge || u.bot) return null;
  if (hasLook(u)) return u;
  const id = String(u.nookara_id || u.velora_id || '');
  if (!/^[1-9]\d{0,19}$/.test(id)) return null;
  const f = S.faces[id];
  if (f === undefined && !S.demo && S.token && Date.now() - (faceAsked.get(id) || 0) > 300000) { faceAsked.set(id, Date.now()); faceQ.add(id); if (!faceT) faceT = setTimeout(flushFaces, 80); }
  return hasLook(f) ? f : null;
}
async function flushFaces() {
  const ids = [...faceQ]; faceQ = new Set(); faceT = 0;
  for (let i = 0; i < ids.length; i += 200) {
    const r = await nk(`/chat/identities?ids=${ids.slice(i, i + 200).join(',')}`).catch(() => null);
    for (const u of r?.users || []) if (u?.id != null) S.faces[String(u.id)] = u;
  }
  for (const id of ids) if (!S.faces[id]) S.faces[id] = null;
  renderLog(); renderRight();
}
// a name as HTML with its look; color: the colour it has anyway. The animation plays while the line or row is hovered
function nameHtml(u, text, color, look = lookOf(lookSrc(u))) {
  const col = /^#[0-9a-f]{6}$/i.test(color || '') ? color : '';
  if (!look) return col ? `<span style="color:${col}">${esc(text)}</span>` : esc(text);
  const st = [];
  if (col) st.push(`--nk-ink:${col}`, `--nk-glow:${col}`);
  if (col && !look.grad) st.push(`color:${col}`);
  if (look.font) st.push(`font-family:'${look.font.family}',var(--sans)`, `font-weight:${look.font.weight}`, `--nk-scale:${look.font.scale}`);
  if (look.grad) { const s = look.grad.stops; st.push(`--nk-bg:${gradCss(look.grad)}`, `--nk-glow:${s[0]}`, `--nk-glow2:${s[s.length - 1]}`, `--nk-slide:linear-gradient(90deg, ${[...s, ...s, s[0]].join(', ')})`); }
  const body = look.fx === 'wave' ? [...String(text)].map((ch, i) => `<span class="nk-ch" style="--nk-i:${i}">${esc(ch)}</span>`).join('') : esc(text);
  return `<span class="nk-name${look.font ? ' nk-font' : ''}${look.grad ? ' nk-grad' : ''}${look.fx ? ` nk-fx-${look.fx}` : ''}" style="${st.join(';')}"${look.fx === 'wave' ? ` aria-label="${esc(text)}"` : ''}>${body}</span>`;
}

// the name style part of the profile window
const GRAD_PRESETS = [['#ff7ac6', '#8a7dff'], ['#ffb86b', '#ff5f6d'], ['#4facfe', '#00f2fe'], ['#43e97b', '#38f9d7'], ['#f83600', '#f9d423'], ['#30cfd0', '#330867'], ['#ff5a1f', '#ffb86b'], ['#e0c3fc', '#8ec5fc']];
function drawLook() {
  const L = prof.look, pro = prof.pro, name = $('pf-name').value.trim() || S.me || 'your name';
  $('pf-look-prev').innerHTML = nameHtml(null, name, prof.color || '#e9e9e6', lookOf({ name_font: L.name_font, name_effect: L.name_effect, color_gradient: L.color_gradient }));
  $('pf-fonts').innerHTML = `<button type="button" class="fo${!L.name_font ? ' on' : ''}" data-font=""><span>Aa</span><small>default</small></button>` + Object.keys(NAME_FONTS).map(n => {
    const shut = !pro && !FREE_FONTS.has(n);
    return `<button type="button" class="fo${L.name_font === n ? ' on' : ''}${shut ? ' shut' : ''}" data-font="${esc(n)}" title="${shut ? `${esc(n)} comes with Nookara Pro` : esc(n)}">${nameHtml(null, name.slice(0, 10), '', lookOf({ name_font: n }))}<small>${shut ? '🔒 ' : ''}${esc(n)}</small></button>`;
  }).join('');
  $('pf-fx').innerHTML = `<button type="button" class="chip${!L.name_effect ? ' on' : ''}" data-fx="">none</button>` + Object.entries(NAME_FX).map(([k, lab]) => `<button type="button" class="chip nk-play${L.name_effect === k ? ' on' : ''}" data-fx="${k}">${nameHtml(null, lab, '', lookOf({ name_effect: k }))}</button>`).join('');
  const g = L.color_gradient;
  $('pf-grad-on').innerHTML = `<button type="button" class="chip${!g ? ' on' : ''}" data-grad="off">solid colour</button><button type="button" class="chip${g ? ' on' : ''}" data-grad="on"${pro ? '' : ' disabled title="Gradient names come with Nookara Pro"'}>gradient</button>${pro ? '' : '<small class="pro">pro</small>'}`;
  $('pf-grad').hidden = !g;
  if (g) {
    $('pf-grad-bar').style.background = gradCss({ angle: 90, stops: g.stops });
    $('pf-stops').innerHTML = g.stops.map((s, i) => `<label class="stop" style="background:${s}" title="${s}"><input type="color" value="${s}" data-stop="${i}"></label>`).join('') + `<button type="button" class="chip" data-stopadd${g.stops.length >= 5 ? ' disabled' : ''}>+</button><button type="button" class="chip" data-stoprm${g.stops.length <= 2 ? ' disabled' : ''}>−</button>`;
    $('pf-angle').value = g.angle; $('pf-angle-v').textContent = `${g.angle}°`;
    $('pf-presets').innerHTML = GRAD_PRESETS.map((p, i) => `<button type="button" class="preset" data-preset="${i}" style="background:${gradCss({ angle: 90, stops: p })}" aria-label="${p.join(' to ')}"></button>`).join('');
  }
  const v = prof.video;
  $('pf-video-st').textContent = prof.videoBusy ? 'working… (videos are made smaller first)' : v?.locked ? 'locked: hidden while you don’t have Nookara Pro' : v ? 'set: plays muted behind your profile' : pro ? 'none. MP4, WebM or GIF, up to 60 MB; the first 15 s are kept' : 'video backgrounds come with Nookara Pro';
  $('pf-video-up').disabled = !pro || prof.videoBusy; $('pf-video-rm').hidden = !v; $('pf-video-rm').disabled = prof.videoBusy;
}
$('pf-fonts').addEventListener('click', e => { const b = e.target.closest('[data-font]'); if (!b || b.classList.contains('shut')) return; prof.look.name_font = b.dataset.font || null; drawLook(); });
$('pf-fx').addEventListener('click', e => { const b = e.target.closest('[data-fx]'); if (b) { prof.look.name_effect = b.dataset.fx || null; drawLook(); } });
$('pf-grad-on').addEventListener('click', e => { const b = e.target.closest('[data-grad]'); if (!b || b.disabled) return; prof.look.color_gradient = b.dataset.grad === 'on' ? prof.look.color_gradient || { angle: 90, stops: ['#ff5a1f', '#ffb86b'] } : null; drawLook(); });
$('pf-grad').addEventListener('input', e => {
  const g = prof.look.color_gradient; if (!g) return;
  if (e.target.dataset.stop !== undefined) g.stops = g.stops.map((x, i) => (i === Number(e.target.dataset.stop) ? e.target.value.toLowerCase() : x));
  else if (e.target.id === 'pf-angle') g.angle = Number(e.target.value);
  prof.look.color_gradient = { ...g }; drawLook();
});
$('pf-grad').addEventListener('click', e => {
  const g = prof.look.color_gradient; if (!g) return;
  if (e.target.closest('[data-stopadd]') && g.stops.length < 5) g.stops = [...g.stops, g.stops[g.stops.length - 1]];
  else if (e.target.closest('[data-stoprm]') && g.stops.length > 2) g.stops = g.stops.slice(0, -1);
  else if (e.target.closest('[data-preset]')) g.stops = [...GRAD_PRESETS[Number(e.target.closest('[data-preset]').dataset.preset)]];
  else return;
  prof.look.color_gradient = { ...g }; drawLook();
});
$('pf-name').addEventListener('input', () => { if (prof.look) drawLook(); });
const VIDEO_ERR = { pro_only: 'Video backgrounds come with Nookara Pro.', bad_video: 'That video couldn’t be read. Try an MP4 or WebM.', file_too_large: 'That video is over 60 MB.', unsupported_type: 'Pick a video or a GIF.', busy: 'Lots of videos are being made right now. Try again in a minute.', upload_suspended: 'Uploads are paused on your account.' };
$('pf-video-up').addEventListener('click', () => $('pf-video-file').click());
$('pf-video-file').addEventListener('change', async e => {
  const f = e.target.files[0]; e.target.value = ''; if (!f) return;
  if (f.size > 60 * 1048576) { profMsg(VIDEO_ERR.file_too_large); return; }
  if (S.demo) { profMsg('Demo mode: nothing was uploaded.'); return; }
  prof.videoBusy = true; drawLook();
  try { const fd = new FormData(); fd.append('file', f); await nk('/media/video-bg', { method: 'POST', body: fd }); prof.video = { url: 'set' }; profMsg('Video background saved.', true); }
  catch (x) { profMsg(VIDEO_ERR[x.message] || PROF_ERR[x.message] || "That didn't upload: " + x.message); }
  prof.videoBusy = false; drawLook();
});
$('pf-video-rm').addEventListener('click', async () => {
  if (S.demo) { prof.video = null; drawLook(); return; }
  prof.videoBusy = true; drawLook();
  try { await nk('/media/video-bg', { method: 'DELETE' }); prof.video = null; } catch (x) { profMsg("Couldn't remove it: " + x.message); }
  prof.videoBusy = false; drawLook();
});

// ───────────────────────── profile cards: who someone is (banner, picture, name look, badges, bio, connections) ─────────────────────────
const cardCache = new Map();
const PLATFORM = { discord: 'Discord', fluxer: 'Fluxer', github: 'GitHub', rotur: 'Rotur', spotify: 'Spotify', matrix: 'Matrix', youtube: 'YouTube', twitch: 'Twitch', steam: 'Steam' };
const ACT = { playing: 'playing', listening: 'listening to', watching: 'watching', competing: 'competing in', streaming: 'streaming' };
function localTime(off) { if (!Number.isFinite(Number(off))) return ''; const d = new Date(Date.now() + (Number(off) + new Date().getTimezoneOffset()) * 60000); return d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }); }
const isNkPerson = (who, dmView) => !!(who && !who.bot && !who.webhook && (who.nookara_id || who.velora_id || isNookaraMode(who.kind) || dmView));
async function openCard(who, { dmView = false, origin = null } = {}) {
  if (!who) return;
  const name = String(who.username || '').trim();
  S.card = { who, dmView, origin, p: null, loading: false };
  $('pcard').hidden = false; drawCard(); $('pcard-body').tabIndex = -1; $('pcard-body').focus({ preventScroll: true });
  if (S.demo) { S.card.p = demoProfile(name); drawCard(); return; }
  if (!isNkPerson(who, dmView) || !name || name.includes('@')) return;
  S.card.loading = true; drawCard();
  const k = name.toLowerCase();
  let p = cardCache.get(k);
  if (!p || Date.now() - p.at > 300000) { p = { at: Date.now(), d: await nk(`/account/lookup/${encodeURIComponent(name)}`).catch(() => null) }; cardCache.set(k, p); }
  const id = String(who.nookara_id || who.velora_id || '');
  if (S.card?.who !== who) return;
  S.card.loading = false;
  S.card.p = p.d && (!id || String(p.d.id) === id) ? p.d : null;
  drawCard();
}
function closeCard() { S.card = null; $('pcard').hidden = true; $('pcard-body').innerHTML = ''; }
function drawCard() {
  const c = S.card; if (!c) return;
  const w = c.who, p = c.p || {}, priv = !!p.private;
  const handle = (w.handle || w.username || '').replace('@', '~');
  const big = p.display_name || w.display_name || w.nick || w.username || '?';
  const color = /^#[0-9a-f]{6}$/i.test(p.color || w.color || '') ? p.color || w.color : '';
  const look = priv ? null : lookOf(hasLook(p) ? p : lookSrc(w));
  const pfp = [p.pfp_url, p.pfp, w.pfp, w.avatar_url, w.avatar].map(absUrl).find(Boolean) || '';
  const banner = absUrl(p.banner_url || p.banner || '');
  const vid = !priv && p.video_bg && !p.video_bg.locked && isNkUrl(p.video_bg.url) ? p.video_bg : null;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pres = presenceOf(w.username) || {};
  const badges = (p.badges || []).filter(b => /^https:\/\//.test(b.icon_url || '')).slice(0, 12);
  const conns = (p.connections || p.linked_accounts || []).filter(x => x && x.name).slice(0, 8);
  const fields = Array.isArray(p.fields) ? p.fields.filter(f => f && (f.label || f.key) && f.value != null && f.value !== '' && !f.hidden).slice(0, 12) : [];
  const meta = [!priv && p.pronouns, !priv && localTime(p.tz_offset_min) && `${localTime(p.tz_offset_min)} local time`].filter(Boolean);
  const acts = (pres.activities || (pres.activity ? [pres.activity] : [])).filter(a => a?.name).slice(0, 3);
  const since = !priv && p.created_at ? new Date(toMs(p.created_at)).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' }) : '';
  const sec = (t, body) => `<section class="pcsec"><h5>${t}</h5>${body}</section>`;
  const bioHtml = t => fmt(String(t || '').slice(0, 2000), [], null);
  $('pcard-body').innerHTML = `
    <div class="pcbanner"${color ? ` style="background:${color}"` : ''}>${banner ? `<img src="${esc(banner)}" alt="" referrerpolicy="no-referrer" onerror="this.remove()">` : ''}${vid ? `<video src="${esc(vid.url)}"${vid.poster && isNkUrl(vid.poster) ? ` poster="${esc(vid.poster)}"` : ''} muted loop playsinline${still ? '' : ' autoplay'} aria-hidden="true"></video>` : ''}</div>
    <div class="pcmain">
      <div class="pcav">${pfp ? `<img src="${esc(pfp)}" alt="" referrerpolicy="no-referrer" onerror="this.remove()">` : `<span>${esc(initials(big))}</span>`}<i class="st ${esc(pres.status || '')}"></i></div>
      ${pres.custom_status ? `<div class="pcbubble">${esc(String(pres.custom_status).slice(0, 128))}</div>` : ''}
      <div class="pcname nk-always">${nameHtml(null, big, color, look)}${tagChip(p.server_tag ? p : w)}</div>
      <div class="pchandle">${esc(handle)}${c.loading ? ' · loading…' : ''}</div>
      ${meta.length ? `<div class="pcmeta">${meta.map(esc).join(' · ')}</div>` : ''}
      ${w.flag || p.flag ? `<div class="pcflag">${flagChip(w.flag || p.flag)}</div>` : ''}
      ${badges.length ? sec('badges', `<div class="pcbadges">${badges.map(b => `<img src="${esc(b.icon_url)}" alt="${esc(b.name)}" title="${esc(b.name + (b.description ? ': ' + b.description : ''))}" referrerpolicy="no-referrer">`).join('')}</div>`) : ''}
      ${priv ? '<div class="pcpriv"><b>This profile is private.</b> Only their friends can see it.</div>' : ''}
      ${!priv && (p.bio || (w.bot && w.description)) ? sec('about me', `<div class="pcbio">${bioHtml(p.bio || w.description)}</div>`) : ''}
      ${acts.length ? sec('activity', acts.map(a => `<div class="pcact"><small>${esc(ACT[a.type] || 'playing')}</small><b>${esc(a.name)}</b>${a.details || a.state ? `<span>${esc([a.details, a.state].filter(Boolean).join(' · '))}</span>` : ''}</div>`).join('')) : ''}
      ${!priv && fields.length ? sec('more', `<dl class="pcfields">${fields.map(f => `<div><dt>${esc(f.label || f.key)}</dt><dd>${esc(typeof f.value === 'object' ? f.value.text || JSON.stringify(f.value) : f.value)}</dd></div>`).join('')}</dl>`) : ''}
      ${!priv && (conns.length || /^https?:\/\//i.test(p.website || '')) ? sec('connections', `<div class="pcconns">${/^https?:\/\//i.test(p.website || '') ? `<a class="chip" href="${esc(p.website)}" target="_blank" rel="noopener noreferrer nofollow">↗ ${esc(p.website.replace(/^https?:\/\//, '').slice(0, 40))}</a>` : ''}${conns.map(x => (/^https?:\/\//i.test(x.url || '') ? `<a class="chip" href="${esc(x.url)}" target="_blank" rel="noopener noreferrer nofollow" title="${esc(PLATFORM[x.provider] || x.provider || '')}">${esc(PLATFORM[x.provider] || x.provider || '')} · ${esc(x.name)}</a>` : `<span class="chip">${esc(PLATFORM[x.provider] || x.provider || '')} · ${esc(x.name)}</span>`)).join('')}</div>`) : ''}
      <div class="pcfoot">${[since && `on Nookara since ${since}`, !priv && /^\d{1,9}$/.test(String(p.id ?? '')) && `No.${String(p.id).padStart(4, '0')}`, w.bot && 'bot', !isNkPerson(w, c.dmView) && !w.bot && c.origin && `account on ${hostOf(c.origin)}`].filter(Boolean).map(esc).join(' · ')}</div>
      <div class="ask-actions">${w.username && w.username !== S.me ? `<button type="button" class="k orange" data-act="carddm">message</button>` : `<button type="button" class="k black" data-act="cardme">edit profile</button>`}<span class="grow"></span><button type="button" class="k grey" data-act="cardclose">close</button></div>
    </div>`;
}
$('pcard').addEventListener('click', e => {
  if (e.target.id === 'pcard') { closeCard(); return; }
  const b = e.target.closest('[data-act]'); if (!b) return;
  if (b.dataset.act === 'cardclose') closeCard();
  else if (b.dataset.act === 'carddm') { const w = S.card.who; closeCard(); if (!$('friends').hidden) closeFriends(); openDmWith(w.remote || String(w.username).includes('@') ? w.handle || w.username : w.username); }
  else if (b.dataset.act === 'cardme') { closeCard(); openProfile(); }
});
$('pcard').addEventListener('keydown', e => { if (e.key === 'Escape') { e.stopPropagation(); closeCard(); } });
function demoProfile(name) {
  const base = { username: name, created_at: '2025-03-14', id: name === 'Dipish' ? 1 : 42, tz_offset_min: 60 };
  if (name === 'starbyte') return { ...base, display_name: 'starbyte', pronouns: 'they/them', color: '#ff5a1f', bio: 'pixel art, synths and **very** small games', name_font: { name: 'Orbitron' }, name_effect: 'wave', color_gradient: { angle: 90, stops: ['#ff5a1f', '#ffb86b'] }, badges: [{ name: 'Early supporter', icon_url: 'https://nookara.cc/assets/badges/early.png' }], connections: [{ provider: 'github', name: 'starbyte', url: 'https://github.com/' }], website: 'https://hammi.ca' };
  return { ...base, bio: name === 'Dipish' ? 'I make hammi.ca and its games.' : '', color: name === 'Dipish' ? '#ff5a1f' : '' };
}

// ───────────────────────── in-app windows (instead of the browser's prompt / confirm) ─────────────────────────
// ask({ title, tag, text, hint, value, placeholder, ok, cancel, input: false = a yes/no question, check(v) -> error text or '' })
// resolves with the typed text (or true for a question), or null when cancelled
let askDone = null;
function ask(o) {
  if (askDone) askDone(null);
  const inp = $('ask-input'), withInput = o.input !== false;
  $('ask-title').textContent = o.title || '';
  $('ask-tag').textContent = o.tag || '';
  $('ask-text').innerHTML = esc(o.text || '') + (o.hint ? `<small>${esc(o.hint)}</small>` : '');
  $('ask-err').textContent = '';
  $('ask-ok').textContent = o.ok || 'ok';
  $('ask-cancel').textContent = o.cancel || 'cancel';
  inp.hidden = !withInput; inp.value = o.value || ''; inp.placeholder = o.placeholder || '';
  const pw = $('ask-pass'); pw.hidden = !o.password; pw.value = '';
  $('ask').hidden = false;
  setTimeout(() => (withInput ? (inp.focus(), inp.select()) : $('ask-ok').focus()), 0);
  return new Promise(res => {
    askDone = v => { askDone = null; $('ask').hidden = true; res(v); };
    $('ask-form').onsubmit = e => {
      e.preventDefault();
      if (!withInput) return askDone(true);
      const v = inp.value.trim();
      const err = !v ? 'type something first' : o.check ? o.check(v) : o.password && !pw.value ? 'type your password' : '';
      if (err) { $('ask-err').textContent = err; (o.password && v ? pw : inp).focus(); return; }
      const pass = pw.value; pw.value = '';
      askDone(o.password ? { user: v, pass } : v);
    };
  });
}
$('ask-cancel').addEventListener('click', () => askDone?.(null));
$('ask').addEventListener('click', e => { if (e.target.id === 'ask') askDone?.(null); });
$('ask').addEventListener('keydown', e => { if (e.key === 'Escape') { e.stopPropagation(); askDone?.(null); } });

// ───────────────────────── files and GIFs ─────────────────────────
let staged = []; // [{ file, preview }]
const MAX_FILES = 10, MAX_MB = 100;
function stage(files) {
  if (S.view.kind === 'home') { sys('pick a channel or DM first, then attach files', 'err'); return; }
  for (const file of [...files]) {
    if (staged.length >= MAX_FILES) { sys(`at most ${MAX_FILES} files in one message`, 'err'); break; }
    if (file.size > MAX_MB * 1048576) { sys(`${file.name} is too big (the limit is ${MAX_MB} MB)`, 'err'); continue; }
    staged.push({ file, preview: /^image\//.test(file.type) ? URL.createObjectURL(file) : null });
  }
  renderTray(); input.focus();
}
function unstage(i) { const [x] = staged.splice(i, 1); if (x?.preview) URL.revokeObjectURL(x.preview); renderTray(); }
function renderTray() {
  const t = $('tray');
  t.hidden = !staged.length;
  t.innerHTML = staged.map((x, i) => `<div class="chip">${x.preview ? `<img src="${esc(x.preview)}" alt="">` : `<span class="ic">${esc((x.file.name.split('.').pop() || 'file').slice(0, 4))}</span>`}<span>${esc(x.file.name)}</span><small>${size(x.file.size)}</small><button type="button" data-unstage="${i}" title="Remove" aria-label="Remove ${esc(x.file.name)}">×</button></div>`).join('');
}
const fileKind = f => (/^image\/gif$/.test(f.type) ? 'gif' : /^image\//.test(f.type) ? 'image' : /^video\//.test(f.type) ? 'video' : /^audio\//.test(f.type) ? 'audio' : 'file');
// one file -> where it lives now: the Ember server for a channel, Nookara's temporary storage for a DM (encrypted first when they have keys)
async function uploadOne(v, file) {
  const fd = new FormData();
  if (v.dm && HC.status() === 'ready') { // a homeserver DM: encrypted here, the host keeps bytes it can't open
    const c = S.insts.get(v.origin), { upload, key, iv } = await HC.sealFile(file);
    fd.append('file', upload);
    const d = await api(c, `/media/upload?sid=${encodeURIComponent(v.sid)}&cid=${encodeURIComponent(v.cid)}&sealed=1`, { method: 'POST', body: fd });
    const url = iconOf(c.origin, d.url);
    if (!url) throw new Error('upload_failed');
    return { url: HC.fileLink(url, { key, iv, name: file.name, mime: file.type }), enc: true, type: fileKind(file), name: file.name, size: file.size };
  }
  if (v.kind === 'channel') {
    fd.append('file', file);
    const d = await api(S.insts.get(v.origin), `/media/upload?sid=${encodeURIComponent(v.sid)}&cid=${encodeURIComponent(v.cid)}`, { method: 'POST', body: fd });
    return { url: d.url, type: d.type || fileKind(file), name: d.name || file.name, size: d.size ?? file.size, width: d.width, height: d.height, sha256: d.sha256 };
  }
  const theirs = await HC.bundleFor(v.user).catch(() => ({ none: true }));
  if (!theirs.none) {
    const { upload, key, iv } = await HC.sealFile(file);
    fd.append('file', upload);
    const d = await nk('/chat/media/temp', { method: 'POST', body: fd });
    return { url: HC.fileLink(d.attachment.url, { key, iv, name: file.name, mime: file.type }), enc: true, type: fileKind(file), name: file.name, size: file.size };
  }
  fd.append('file', file);
  const d = await nk('/chat/media/temp', { method: 'POST', body: fd });
  return { ...d.attachment, name: d.attachment.name || file.name };
}
const UPLOAD_ERR = { file_too_large: 'that file is too big for this server', storage_limit_exceeded: "that doesn't fit in your Nookara storage", insufficient_scope: 'Hammi Chat is missing the upload permission (sign out and in again)' };
async function sendFiles(text) {
  const v = S.view, files = staged; staged = []; renderTray();
  if (S.demo) { send(text, files.map(x => ({ url: x.preview || 'blob:', preview: x.preview, type: fileKind(x.file), name: x.file.name, size: x.file.size }))); return; }
  sys(`uploading ${files.length === 1 ? files[0].file.name : files.length + ' files'}…`);
  try {
    const atts = [];
    for (const x of files) atts.push(await uploadOne(v, x.file));
    files.forEach(x => x.preview && URL.revokeObjectURL(x.preview));
    if (vkeyOf(v) !== vkeyOf(S.view)) go(v);
    send(text, atts);
  } catch (e) {
    sys('upload failed: ' + (UPLOAD_ERR[e.message] || e.message), 'err');
    staged = files; renderTray(); if (text) { input.value = text; autosize(); }
  }
}
$('btn-attach').addEventListener('click', () => $('file-input').click());
$('file-input').addEventListener('change', e => { stage(e.target.files); e.target.value = ''; });
$('tray').addEventListener('click', e => { const b = e.target.closest('[data-unstage]'); if (b) unstage(Number(b.dataset.unstage)); });
input.addEventListener('paste', e => { const f = [...(e.clipboardData?.files || [])]; if (f.length) { e.preventDefault(); stage(f); } });
{
  const disp = document.querySelector('.display'); let depth = 0;
  const hasFiles = e => [...(e.dataTransfer?.types || [])].includes('Files');
  disp.addEventListener('dragenter', e => { if (!hasFiles(e)) return; e.preventDefault(); depth++; disp.classList.add('drop'); });
  disp.addEventListener('dragover', e => { if (hasFiles(e)) e.preventDefault(); });
  disp.addEventListener('dragleave', () => { if (--depth <= 0) { depth = 0; disp.classList.remove('drop'); } });
  disp.addEventListener('drop', e => { if (!hasFiles(e)) return; e.preventDefault(); depth = 0; disp.classList.remove('drop'); stage(e.dataTransfer.files); });
}
// GIF search (Klipy, through Nookara)
const gif = { q: null, page: 1, more: false, busy: false, timer: 0, list: [] };
function openGifs() { if (!$('gifs').hidden && P.tab === 'gif' && P.mode === 'compose') { closePop(); return; } openPop('gif'); }
function closeGifs() { closePop(); input.focus(); }
async function searchGifs(q, next = false) {
  if (gif.busy && next) return;
  const page = next ? gif.page + 1 : 1;
  gif.busy = true; gif.q = q; $('gif-tiles').hidden = true;
  const note = $('gif-note');
  if (S.demo) { $('gif-grid').innerHTML = ''; note.textContent = 'GIF search needs a real sign-in.'; gif.busy = false; return; }
  if (!next) note.textContent = 'loading…';
  try {
    const d = await nk(`/chat/gifs?q=${encodeURIComponent(q)}&page=${page}`);
    if (gif.q !== q) return;
    const fresh = (d.gifs || []).filter(g => /^https:\/\//.test(g.url || ''));
    gif.list = next ? [...gif.list, ...fresh.filter(g => !gif.list.some(x => x.id === g.id))] : fresh;
    gif.page = page; gif.more = !!d.has_more;
    $('gif-grid').innerHTML = gif.list.map((g, i) => `<button type="button" data-gif="${i}" title="${esc(g.title || '')}"${g.width && g.height ? ` style="aspect-ratio:${Number(g.width)}/${Number(g.height)}"` : ''}><img src="${esc(/^https:\/\//.test(g.preview || '') ? g.preview : g.url)}" alt="${esc(g.title || 'GIF')}" loading="lazy" referrerpolicy="no-referrer"></button>`).join('');
    note.textContent = gif.list.length ? '' : 'No GIFs found.';
  } catch (e) {
    note.textContent = e.message === 'gifs_not_configured' ? "GIF search isn't set up on Nookara yet." : e.message === 'insufficient_scope' ? 'Hammi Chat is missing the permission for GIF search.' : "Couldn't load GIFs right now.";
  } finally { gif.busy = false; }
}
$('btn-gif').addEventListener('click', openGifs);
$('gif-input').addEventListener('input', e => { clearTimeout(gif.timer); const q = e.target.value.trim(); if (!q) { gif.q = null; drawTiles(); return; } gif.timer = setTimeout(() => searchGifs(q), 300); });
$('gif-input').addEventListener('keydown', e => { if (e.key === 'Escape') closeGifs(); });
$('gif-grid').addEventListener('scroll', e => { const el = e.currentTarget; if (gif.more && el.scrollHeight - el.scrollTop - el.clientHeight < 200) searchGifs(gif.q, true); });
$('gif-grid').addEventListener('click', e => {
  const b = e.target.closest('[data-gif]'); if (!b) return;
  const g = gif.list[Number(b.dataset.gif)]; if (!g) return;
  closeGifs();
  send('', [{ url: g.url, type: 'gif', name: g.title || 'GIF', width: g.width, height: g.height }]);
});
$('gifs').addEventListener('click', e => { if (e.target.id === 'gifs') closeGifs(); });

$('prompt').addEventListener('submit', e => {
  e.preventDefault();
  const text = input.value.replace(/\s+$/, '');
  if (!text && !staged.length) return;
  if (text.startsWith('/') && !text.startsWith('//') && !staged.length) { input.value = ''; autosize(); command(text); return; }
  if (S.view.kind === 'home') { sys('pick a channel or DM first (Ctrl+K)', 'err'); return; }
  if (S.view.kind === 'forum') { sys('open a post to write in it, or start one with /post', 'err'); return; }
  if (isDyn(S.view)) { const ch = chanOf(S.view.origin, S.view.sid, S.view.cid), d = dynOf(S.view); if (showsPage(ch, d)) { toast('this channel is a page, not a chat', false); return; } if (d?.view?.readonly) { toast(`only ${d.plugin?.name || 'the plugin'} writes here`, false); return; } }
  if (text.length > 4000) { sys('messages can be at most 4000 characters', 'err'); return; }
  input.value = ''; autosize(); S.pinned = true; requestAnimationFrame(keepDown);
  const body = text.startsWith('//') ? text.slice(1) : text;
  if (staged.length) sendFiles(body); else send(body);
});
document.addEventListener('click', e => {
  const b = e.target.closest('[data-act]');
  if (!b) return;
  const a = b.dataset.act;
  if (a === 'channel') go({ kind: 'channel', origin: b.dataset.o, sid: b.dataset.s, cid: b.dataset.c });
  else if (a === 'server') {
    const k = skey(b.dataset.o, b.dataset.s);
    const last = store.get('hammichat_lastch:' + k);
    const ch = (S.detail[k]?.channels || []).find(x => x.cid === last && !x.forum) || textChannels(k)[0];
    const forum = !ch && (S.detail[k]?.channels || []).find(x => x.type === 'forum');
    if (ch) go({ kind: 'channel', origin: b.dataset.o, sid: b.dataset.s, cid: ch.cid });
    else if (forum) go({ kind: 'forum', origin: b.dataset.o, sid: b.dataset.s, cid: forum.cid });
  }
  else if (a === 'pcard') { const m = (S.msgs[vkeyOf(S.view)]?.list || []).find(x => String(x.id) === b.dataset.id); if (m?.author) openCard(m.author, { dmView: S.view.kind === 'dm', origin: S.view.origin }); }
  else if (a === 'pcardm') { const v = S.view, mem = (S.members[skey(v.origin, v.sid)] || []).find(x => (x.remote || String(x.username).includes('@') ? x.handle || x.username : x.username) === b.dataset.u); openCard(mem || { username: b.dataset.u }, { origin: v.origin }); }
  else if (a === 'dm' && b.dataset.u && b.dataset.u !== S.me) { if (!$('friends').hidden) closeFriends(); openDmWith(b.dataset.u); }
  else if (a === 'sdm') openSdm(b.dataset.id);
  else if (a === 'friends') { closeDrawers(); openFriends(); }
  else if (a === 'sdm-leave') leaveSdm(b.dataset.id);
  else if (a === 'forum') go({ kind: 'forum', origin: b.dataset.o, sid: b.dataset.s, cid: b.dataset.c });
  else if (a === 'newpost') { const v = S.view; if (v.kind === 'forum') newPost(v); }
  else if (a === 'olderposts') loadPosts(S.view, true);
  else if (/^(fr|far|dmr)-/.test(a) && a !== 'fr-close') friendAct(a, b.dataset);
  else if (a === 'fr-close') closeFriends();
  else if (a === 'vote') vote(b.dataset.id, Number(b.dataset.a));
  else if (a === 'pollend') { const v = S.view; api(S.insts.get(v.origin), `/messages/${encodeURIComponent(b.dataset.id)}/poll/end`, { method: 'POST', body: '{}' }).catch(e => sys('could not end it: ' + e.message, 'err')); }
  else if (a === 'captcha') solveCaptcha(b.dataset.id);
  else if (a === 'comp') { b.disabled = true; pressPart(a, b.dataset.id, b.dataset.cid).finally(() => { b.disabled = false; }); }
  else if (a === 'menu') {
    const sel = b.parentNode.querySelector('select'), picked = [...sel.selectedOptions].map(o => o.value), min = Number(b.dataset.min) || 0, max = Number(b.dataset.max) || 1;
    if (picked.length < min || picked.length > max) { toast(min === max ? `pick ${min}` : `pick ${min} to ${max}`, false); return; }
    b.disabled = true; pressPart('comp', b.dataset.id, b.dataset.cid, picked).finally(() => { b.disabled = false; });
  }
  else if (a === 'dynretry' || a === 'dynback' || a === 'dynset') dynAction(a);
  else if (a === 'spoiler') b.classList.add('shown');
  else if (a === 'pin') pinMsg(b.dataset.id);
  else if (a === 'ytplay') { const st = b.closest('.lcstage'); st.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(b.dataset.id)}?autoplay=1&rel=0" title="YouTube" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`; }
  else if (a === 'clipplay') { const st = b.closest('.lcstage'); st.innerHTML = `<video src="${esc(b.dataset.src)}" ${b.dataset.poster ? `poster="${esc(b.dataset.poster)}" ` : ''}controls autoplay playsinline></video>`; }
  else if (a === 'lcjoin') { b.disabled = true; joinInvite(b.dataset.url).finally(() => { b.disabled = false; }); }
  else if (a === 'gift') { const code = b.dataset.code; ask({ title: 'nookara pro gift', tag: 'gift', text: 'Claim this gift for your Nookara account?', input: false, ok: 'claim' }).then(async y => { if (!y) return; try { await nk(`/gifts/${encodeURIComponent(code)}/redeem`, { method: 'POST', body: '{}' }); gifts[code] = undefined; sys('Claimed! Nookara Pro is on your account.'); renderLog(); } catch (e) { sys({ already_redeemed: 'someone already claimed it', already_redeemed_by_you: 'you already claimed it', gift_revoked: 'this gift no longer works', not_found: "that gift link doesn't work" }[e.message] || 'could not claim it: ' + e.message, 'err'); } }); }
  else if (a === 'jumpdown') { const l = $('log'); l.scrollTop = l.scrollHeight; S.below = 0; drawJumpDown(); }
  else if (a === 'add') ask({ title: 'add server', tag: 'ember', text: 'Ember server address', hint: 'a homeserver like chat.example.com, a server address like camp@chat.example.com, or an invite link', placeholder: 'server address', ok: 'add', check: v => (normOrigin(v.replace(/^[^@/]*@/, '')) ? '' : "that doesn't look like a server address") }).then(async v => { if (!v) return; if (/^https:\/\/[^/]+\/i\//.test(v)) { joinInvite(v); return; } const o = normOrigin(v.replace(/^[^@/]*@/, '')); if (o) addServer(await homeOf(o)); });
  else if (a === 'srvlogin') { const c = S.insts.get(b.dataset.o); if (c) localLogin(c); }
  else if (a === 'newdm') ask({ title: 'new message', tag: 'dm', text: 'Who do you want to message?', hint: 'a Nookara username, or name@homeserver for someone on another Ember homeserver', placeholder: 'username', ok: 'open', check: v => (/^@?[A-Za-z0-9_.-]{1,32}([@~][a-z0-9.-]+(:\d+)?)?$/i.test(v) ? '' : 'that is not a username (name, or name@homeserver)') }).then(v => { if (v) openDmWith(v); });
  else if (a === 'older') loadMessages(S.view, true);
  else if (a === 'noreply') setReply(null);
  else if (a === 'reply') { const m = findMsg(b.dataset.id); if (m) setReply({ id: m.id, who: m.author?.display_name || m.author?.username || '?', text: m.sticker ? `[sticker ${m.sticker.name || ''}]`.replace(' ]', ']') : stickerOfBody(m.body) ? `[sticker ${stickerOfBody(m.body).name}]` : m.body || (m.attachments?.length || m.encFiles?.length ? 'Attachment' : '') }); }
  else if (a === 'edit') { const m = findMsg(b.dataset.id); if (m) { S.editing = { id: m.id, vkey: vkeyOf(S.view) }; input.value = m.body || ''; setPromptLabel(); autosize(); input.focus(); } }
  else if (a === 'del') deleteMsg(b.dataset.id);
  else if (a === 'stkinfo') stickerInfo(b);
  else if (a === 'efile') {
    b.disabled = true; b.textContent += ' (opening...)';
    HC.openFile(b.dataset.link).then(url => {
      if (b.dataset.img) { const img = document.createElement('img'); img.src = url; img.alt = ''; b.replaceWith(Object.assign(document.createElement('a'), { href: url, target: '_blank', className: 'att' }), img); img.previousSibling.textContent = 'open full size'; }
      else { window.open(url, '_blank'); b.textContent = b.textContent.replace(' (opening...)', ''); b.disabled = false; }
    }, e => { b.textContent = b.textContent.replace(' (opening...)', ` (${e.message === 'gone' ? 'deleted' : 'could not open'})`); });
  }
  else if (a === 'e2ee-pass') unlockWith('pass');
  else if (a === 'e2ee-rec') unlockWith('rec');
  else if (a === 'e2ee-link') unlockWith('link');
  else if (a === 'e2ee-setup') unlockWith('setup');
  else if (a === 'e2ee-close') closeKeys();
  else if (a === 'react') openPop('emoji', 'react', b, b.dataset.id);
  else if (a === 'qreact') { if (!b.classList.contains('on')) useEmo(b.dataset.e); react(b.dataset.id, b.dataset.e); }
  else if (a === 'home') go({ kind: 'home' });
  else if (a === 'discover') { go({ kind: 'discover' }); if (!S.disc.d) loadDiscover(S.disc.q); }
  else if (a === 'jump') openJump();
  else if (a === 'ftab') { S.ftab = b.dataset.t; renderStatus(); renderLog(); if (S.ftab === 'add') $('fr-add')?.focus(); }
  else if (a === 'djoin') joinListed(S.disc.idx?.[Number(b.dataset.i)]);
  else if (a === 'dmcard') { const u = b.dataset.u; openCard(S.dms.find(d => d.username === u) || { username: u }, { dmView: true }); }
  else if (a === 'openkeys') { if (S.demo) toast('DM keys need a real sign-in', false); else openKeys(); }
  else if (a === 'setout') { toggleSettings(false); if (S.demo) location.search = ''; else signOut(); }
  else if (a === 'setclose') toggleSettings(false);
  else if (a === 'install') { if (installEvt) { installEvt.prompt(); installEvt.userChoice.finally(() => { installEvt = null; drawInstall(); }); } }
  else if (a === 'pins') pinsCmd();
});
// remember the last channel per server
addEventListener('beforeunload', () => { const v = S.view; if (v.kind === 'channel') store.set('hammichat_lastch:' + skey(v.origin, v.sid), v.cid); });

document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); $('jump').hidden ? openJump() : closeJump(); }
  else if (e.altKey && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
    e.preventDefault();
    const list = jumpItems().map(x => x.v);
    const i = list.findIndex(v => vkeyOf(v) === vkeyOf(S.view));
    const next = list[(i + (e.key === 'ArrowDown' ? 1 : -1) + list.length) % list.length];
    if (next) (next.dm ? openSdm(next.dm) : go(next));
  }
  // typing a letter while nothing has focus puts it in the message box (not shortcuts, not while a window is open)
  else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey && !e.target.closest?.('input, textarea, select, [contenteditable]') && [...document.querySelectorAll('.overlay, .sheet')].every(o => o.hidden)) input.focus();
});
$('log').addEventListener('scroll', drawJumpDown);
// stay pinned to the newest message while pictures, videos and cards finish loading (only when already at the bottom)
S.pinned = true;
$('log').addEventListener('scroll', () => { const l = $('log'); S.pinned = l.scrollHeight - l.scrollTop - l.clientHeight < 80; }, { passive: true });
const keepDown = () => { if (S.pinned && !isPlace()) { const l = $('log'); l.scrollTop = l.scrollHeight; } };
$('log').addEventListener('load', keepDown, true);
$('log').addEventListener('loadedmetadata', keepDown, true);
if ('ResizeObserver' in window) { new ResizeObserver(keepDown).observe($('log')); new MutationObserver(() => requestAnimationFrame(keepDown)).observe($('log'), { childList: true, subtree: true }); }
$('btn-friends').addEventListener('click', openFriends);
$('friends').addEventListener('click', e => { if (e.target.id === 'friends') closeFriends(); });
$('friends').addEventListener('keydown', e => { if (e.key === 'Escape') { e.stopPropagation(); closeFriends(); } });
$('cap-close').addEventListener('click', () => capDone?.(null));
$('cap').addEventListener('keydown', e => { if (e.key === 'Escape') capDone?.(null); });
$('log').addEventListener('scroll', () => { if ($('log').scrollTop < 40 && S.msgs[vkeyOf(S.view)]?.hasMore) loadMessages(S.view, true); });

// phone drawers
function closeDrawers() { $('navw').classList.remove('open'); $('right').classList.remove('open'); }
const phoneSize = () => matchMedia('(max-width: 820px)').matches;
$('btn-left').addEventListener('click', () => { $('right').classList.remove('open'); $('navw').classList.toggle('open'); });
// the member list: a drawer on phones, a column that can be put away on wider screens
$('btn-right').addEventListener('click', () => {
  if (phoneSize()) { $('navw').classList.remove('open'); $('right').classList.toggle('open'); return; }
  SET.mem = !(SET.mem ?? !matchMedia('(max-width: 1100px)').matches); applySettings();
});
$('navw').addEventListener('click', e => { if (e.target.closest('[data-act="channel"], [data-act="dm"], [data-act="sdm"], [data-act="forum"]')) setTimeout(closeDrawers, 0); });
$('prompt').addEventListener('mousedown', e => { if (e.target.classList.contains('slot')) { e.preventDefault(); $('input').focus(); } });
$('btn-dms').addEventListener('click', () => { if (S.demo) { sys('Encrypted DMs need a real sign-in.'); return; } openKeys(); });
$('st-me').addEventListener('click', () => { if (!S.me) { showLogin(); return; } openProfile(); });
$('log').addEventListener('click', closeDrawers);
// a bot's pick list with one choice sends as soon as something is picked
$('log').addEventListener('change', e => { const el = e.target; if (el.dataset?.menu && !el.multiple && el.value) { el.disabled = true; pressPart('comp', el.dataset.id, el.dataset.cid, [el.value]).finally(() => { el.disabled = false; }); } });
$('dyov-close').addEventListener('click', closePanel);
$('dyov').addEventListener('click', e => { if (e.target.id === 'dyov') closePanel(); });
$('dyov').addEventListener('keydown', e => { if (e.key === 'Escape') { e.stopPropagation(); closePanel(); } });
$('signin').addEventListener('click', signIn);
$('demo').addEventListener('click', () => { location.search = '?demo'; });

// settings: theme, accent, text size, display toggles, key clicks, signing, notifications
function applySettings() {
  const root = document.documentElement;
  if (SET.theme === 'light' || SET.theme === 'dark') root.dataset.theme = SET.theme; else delete root.dataset.theme;
  root.classList.toggle('blue', SET.accent === 'blue');
  root.style.setProperty('--fs', SET.fs + 'px'); $('fs').value = SET.fs; $('fs-val').textContent = SET.fs + ' px';
  const app = $('app'); app.classList.toggle('no-ts', !SET.ts); app.classList.toggle('compact', SET.compact); app.classList.toggle('blinky', SET.blink);
  const mem = SET.mem ?? !matchMedia('(max-width: 1100px)').matches; app.classList.toggle('nomem', !mem); $('btn-right').classList.toggle('on', mem);
  document.querySelectorAll('[data-set] .sk').forEach(el => { const g = el.closest('[data-set]').dataset.set, v = el.querySelector('button').dataset.v; el.querySelector('.led').classList.toggle('on', (SET[g] || 'auto') === v); });
  document.querySelectorAll('[data-tog]').forEach(b => b.previousElementSibling.classList.toggle('on', !!SET[b.dataset.tog]));
  store.set('hammichat_settings', SET);
}
function toggleSettings(open = $('sheet').hidden) {
  if (!open) profOpen = false; else if (!$('sheet').hidden === open) return;
  $('sheet').hidden = !open; $('btn-settings').classList.toggle('on', open); $('set-led').classList.toggle('on', open); $('btn-settings').setAttribute('aria-expanded', open);
}
$('btn-settings').addEventListener('click', () => ($('sheet').hidden ? openSettings(S.page === 'profile' ? 'account' : S.page) : toggleSettings(false)));
$('setnav').addEventListener('click', e => { const b = e.target.closest('[data-page]'); if (b) showPage(b.dataset.page); });
$('set-q').addEventListener('input', e => { const q = e.target.value.trim().toLowerCase(); document.querySelectorAll('#setnav > [data-page]').forEach(b => { b.hidden = !!q && !b.textContent.toLowerCase().includes(q) && !document.querySelector(`#sheet .spage[data-p="${b.dataset.page}"]`)?.textContent.toLowerCase().includes(q); }); });
// the GIF / emoji popover
$('btn-emo').addEventListener('click', e => { if (!$('gifs').hidden && P.tab === 'emoji' && P.mode === 'compose') { closePop(); return; } openPop('emoji'); });
$('pop-tabs').addEventListener('click', e => { const b = e.target.closest('[data-ptab]'); if (b) showTab(b.dataset.ptab); });
$('gif-tiles').addEventListener('click', e => { const b = e.target.closest('[data-gtile]'); if (!b) return; const q = b.dataset.gtile === 'trending' ? '' : b.dataset.gtile; $('gif-input').value = q; searchGifs(q); });
$('emo-input').addEventListener('input', e => { P.q = e.target.value; drawEmoji(); });
$('emo-cats').addEventListener('click', e => { const b = e.target.closest('[data-ecat]'); if (!b) return; P.q = ''; $('emo-input').value = ''; drawEmoji(); const h = document.getElementById('ec-' + b.dataset.ecat.replace(/\W/g, '_')); if (h) $('emo-grid').scrollTop = h.offsetTop - $('emo-grid').offsetTop; });
$('emo-grid').addEventListener('click', e => { const b = e.target.closest('[data-emo]'); if (b) pickEmoji(b.dataset.emo); });
$('btn-stk').addEventListener('click', () => { if (!$('gifs').hidden && P.tab === 'stk' && P.mode === 'compose') { closePop(); return; } openPop('stk'); });
$('stk-input').addEventListener('input', e => { P.q = e.target.value; drawStickers(); });
$('stk-edit').addEventListener('click', () => { STK.edit = !STK.edit; drawStickers(); });
let stkAddKind = 'mine';
$('stk-file').addEventListener('change', e => { const f = e.target.files?.[0]; e.target.value = ''; addSticker(stkAddKind, f); });
$('stk-grid').addEventListener('click', e => {
  const b = e.target.closest('[data-stk], [data-stkadd], [data-stkren], [data-stkdel]'); if (!b) return;
  if (b.dataset.stkadd) { stkAddKind = b.dataset.stkadd; $('stk-file').click(); }
  else if (b.dataset.stkren) renameSticker(b.dataset.stkren, b.dataset.id);
  else if (b.dataset.stkdel) deleteSticker(b.dataset.stkdel, b.dataset.id);
  else if (STK.edit) renameSticker(b.dataset.stk, b.dataset.id);
  else pickSticker(b.dataset.stk, b.dataset.id);
});
$('emo-grid').addEventListener('mouseover', e => { const b = e.target.closest('[data-emo]'); if (b) $('emo-foot').innerHTML = `<span class="big">${b.innerHTML}</span><b>:${esc(b.dataset.n.replace(/ /g, '_'))}:</b>`; });
$('gifs').addEventListener('keydown', e => { if (e.key === 'Escape') { e.stopPropagation(); closePop(); input.focus(); } if (e.key === 'Enter' && e.target.id === 'emo-input') { const b = $('emo-grid').querySelector('[data-emo]'); if (b) { e.preventDefault(); pickEmoji(b.dataset.emo); } } });
document.addEventListener('pointerdown', e => { if (!$('gifs').hidden && !e.target.closest('#gifs, #btn-gif, #btn-emo, #btn-stk, [data-act="react"], #ask')) closePop(); });
// header search, friends search and add, directory search
$('hsearch').addEventListener('submit', e => { e.preventDefault(); const q = $('hs-input').value.trim(); if (q) searchCmd(q); });
document.addEventListener('submit', e => {
  if (e.target.id === 'fr-form') { e.preventDefault(); const v = $('fr-add').value.trim(); if (v) addFriend(v).then(ok => { if (ok && $('fr-add')) $('fr-add').value = ''; }); }
  if (e.target.id === 'disc-form') { e.preventDefault(); loadDiscover($('disc-q').value.trim()); }
});
let discT = 0;
document.addEventListener('input', e => {
  if (e.target.id === 'fr-q') { const q = e.target.value.trim().toLowerCase(); document.querySelectorAll('.frow2').forEach(r => { r.hidden = !!q && !r.dataset.name.includes(q); }); }
  if (e.target.id === 'disc-q') { S.disc.q = e.target.value; renderLog(); clearTimeout(discT); discT = setTimeout(() => loadDiscover(S.disc.q.trim()), 500); }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('sheet').hidden) toggleSettings(false); });

$('sheet').addEventListener('click', async e => {
  const b = e.target.closest('button'); if (!b) return;
  const grp = b.closest('[data-set]');
  if (grp) SET[grp.dataset.set] = b.dataset.v;
  else if (b.dataset.tog) {
    SET[b.dataset.tog] = !SET[b.dataset.tog];
    if (b.dataset.tog === 'notify' && SET.notify && 'Notification' in window && Notification.permission !== 'granted') { const p = await Notification.requestPermission().catch(() => 'denied'); if (p !== 'granted') { SET.notify = false; sys('Notifications are blocked in this browser.', 'err'); } }
  }
  if (b.dataset.tog === 'push') { drawPushNote(SET.push ? 'turning on…' : ''); setPush(SET.push).then(() => drawPushNote(), x => { SET.push = false; applySettings(); drawPushNote(`Couldn't turn it on: ${x.message}`); }); }
  if (b.dataset.page) showPage(b.dataset.page);
  applySettings(); renderStatus(); if (['ts', 'compact', 'prev'].includes(b.dataset.tog)) renderLog();
});
$('fs').addEventListener('input', e => { SET.fs = +e.target.value; applySettings(); });
matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', applySettings);
let audio;
document.addEventListener('pointerdown', e => {
  if (!SET.click || !e.target.closest('.k')) return;
  try { audio = audio || new AudioContext(); const t = audio.currentTime, o = audio.createOscillator(), g = audio.createGain(), f = audio.createBiquadFilter();
    o.type = 'square'; o.frequency.setValueAtTime(1800, t); o.frequency.exponentialRampToValueAtTime(300, t + .02);
    f.type = 'highpass'; f.frequency.value = 900; g.gain.setValueAtTime(.1, t); g.gain.exponentialRampToValueAtTime(.001, t + .04);
    o.connect(f).connect(g).connect(audio.destination); o.start(t); o.stop(t + .05); } catch { /* no audio */ }
});
$('input').addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { const s = document.querySelector('.send'); s.classList.add('press'); setTimeout(() => s.classList.remove('press'), 120); } });
const tick = () => { const d = new Date(), t = d.toTimeString(); $('clock').innerHTML = t.slice(0, 2) + (d.getSeconds() % 2 ? '<s>:</s>' : ':') + t.slice(3, 5); };
tick(); setInterval(tick, 1000);
applySettings();

// notifications for mentions and DMs while the tab is in the background
function notify(title, body) {
  if (!SET.notify || !document.hidden || !('Notification' in window) || Notification.permission !== 'granted') return;
  const o = { body: String(body || '').slice(0, 140), tag: 'hammi-chat', icon: 'icon.png' };
  swReady.then(r => (r ? r.showNotification(title, o) : new Notification(title, o))).catch(() => {});
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden) return;
  const v = S.view; S.unread[vkeyOf(v)] = false; renderLeft();
  for (const c of S.insts.values()) if (!c.ws && c.status !== 'banned') { c.retry = 0; connect(c); }
  if (S.token && !S.home.ws) openHome();
});
addEventListener('online', () => { for (const c of S.insts.values()) if (!c.ws) { c.retry = 0; connect(c); } openHome(); });

// ───────────────────────── start ─────────────────────────
async function start() {
  $('login').hidden = true;
  try {
    const d = await nk('/bonfire/session');
    S.session = d;
    S.me = d.username || d.user?.username || d.account?.username || S.me;
    S.myInfo = d.user || d.account || d;
  } catch (e) {
    if (!S.token) return;
    // the token is only treated as dead when Nookara rejects it everywhere, not when one route says no
    if (e.status === 401) {
      const a = await nk('/account/me').catch(x => x);
      if (a instanceof Error && a.status === 401) { signedOut(`Your Nookara sign-in ended (${e.message}). Sign in again.`); return; }
      if (!(a instanceof Error)) S.me = a.username || a.account?.username || a.user?.username || S.me;
    }
    // Nookara is down for maintenance (or unreachable): say it once and try the whole start again in a bit
    if (e.message === 'maintenance' || e.status === 503 || e.status === 0) {
      if (!S.waitingNookara) sys(e.message === 'maintenance' ? 'Nookara is down for maintenance right now. Hammi Chat will connect by itself when it is back.' : 'Nookara is not answering. Hammi Chat will keep trying.', 'err');
      S.waitingNookara = true; render();
      setTimeout(start, 30000);
      return;
    }
    sys('Nookara did not answer the session check (' + e.message + '). Some things may not work.', 'err');
  }
  if (S.waitingNookara) { S.waitingNookara = false; sys('Nookara is back. Connecting...'); }
  if (S.started) return; // (a retry after maintenance: the rest already ran... only once)
  S.started = true;
  if (!S.me) { const a = await nk('/account/me').catch(() => null); S.me = a?.username || a?.account?.username || a?.user?.username || S.me; }
  store.set(LS.user, S.me);
  HC.use(nk);
  HC.onChange(st => { renderStatus(); if (st === 'locked' || st === 'none') { if (S.view.kind === 'dm') e2eeHint(); } });
  HC.init().then(st => { if (st === 'ready') afterUnlock(); if (!HC.myStable()) findMyId(); });
  HC.setupSigning(S.session).then(st => { if (st === 'no_scope' && S.session) sys('Message signing is off: sign out and back in to give Hammi Chat the new "Sign Messages" permission.'); else if (st === 'unsupported') sys('This browser cannot sign messages (no Ed25519). Messages go out unsigned.'); });
  render();
  openHome();
  loadDMs();
  findMyId().then(loadSocial);
  const d = await nk('/bonfire/instances').catch(e => { sys('could not load your server list: ' + e.message, 'err'); return null; });
  const urls = (d?.instances || []).map(x => normOrigin(typeof x === 'string' ? x : x.url)).filter(Boolean);
  for (const o of urls) addInstance(o);
  render();
  if (!urls.length) sys('You are not in any Ember servers yet. Use /add <address> or /join <invite link>.');
  if ('Notification' in window && Notification.permission === 'default') sys('Tip: allow notifications to hear about mentions and DMs while this tab is in the background. Type /notify.');
}

// ───────────────────────── demo mode (no account needed) ─────────────────────────
const DEMO_ORIGIN = 'https://demo.hammichat.invalid';
const demoNames = ['nova', 'pixelfox', 'mothwing', 'starbyte', 'quietcomet', 'lumen'];
function demoData() {
  const t0 = Date.now() - 14 * 60000;
  const mk = (i, who, body, extra = {}) => ({ id: 'd' + i, channel: 'general', created_at: t0 + i * 120000, author: { id: who, username: who }, body, ...extra });
  return {
    servers: [{ sid: 'hc', name: 'hammi.ca hangout', icon_url: location.origin + '/img/logo/hammi-icon.svg' }, { sid: 'px', name: 'Pixel Wall' }, { sid: 'ls', name: 'Loopsprout jams' }],
    channels: {
      hc: [{ cid: 'general', name: 'general' }, { cid: 'whats-new', name: 'whats-new', unread: true }, { cid: 'game-ideas', name: 'game-ideas', type: 'forum', config: { tags: [{ id: 't1', name: 'game' }, { id: 't2', name: 'tool' }] } },
        { cid: 'p1', name: 'A rhythm game in Loopsprout?', type: 'text', forum: 'game-ideas', post: { by: { username: 'nova' }, count: 12, pinned: true, tags: [{ id: 't1', name: 'game' }], active_at: t0 + 600000 } },
        { cid: 'p2', name: 'Pixel Wall timelapse export', type: 'text', forum: 'game-ideas', unread: true, post: { by: { username: 'mothwing' }, count: 4, tags: [{ id: 't2', name: 'tool' }], active_at: t0 + 300000 } },
        { cid: 'p3', name: 'Orbit Climb level editor', type: 'text', forum: 'game-ideas', post: { by: { username: 'starbyte' }, count: 1, active_at: t0 - 86400000 } }, { cid: 'art', name: 'art-and-sprites', unread: true }, { cid: 'bugs', name: 'bug-reports' }, { cid: 'lounge', name: 'Lounge', type: 'voice', category: 'Voice' }],
      px: [{ cid: 'px-general', name: 'general' }, { cid: 'px-art', name: 'pixel-art' }, { cid: 'px-status', name: 'wall-status', type: 'dynamic', config: { mode: 'ui' } }, { cid: 'px-feed', name: 'wall-feed', type: 'dynamic', config: { mode: 'chat' } }],
      ls: [{ cid: 'ls-general', name: 'general' }, { cid: 'ls-share', name: 'share-your-loops', unread: true }],
    },
    messages: [
      { id: 'd0', channel: 'general', created_at: t0 - 60000, system: true, body: 'pixelfox joined the server' },
      mk(1, 'nova', 'ok Orbit Climb split-screen is so good, me and my brother played for an hour'),
      mk(2, 'nova', 'the floating rings level is mean though'),
      mk(3, 'Dipish', 'haha yeah that one is on purpose. there is a shortcut on the left side', { reply: { author: { username: 'nova' }, body: 'the floating rings level is mean though' } }),
      mk(4, 'pixelfox', 'made new sprites for Loose Thread, tell me what you think', { attachments: [{ url: 'https://hammi.ca/img/', name: 'sprites.png', size: 43008 }], reactions: [{ emoji: '✨', count: 4 }, { emoji: '🧵', count: 2, me: true }] }),
      mk(5, 'mothwing', 'the moth one is my favourite obviously'),
      mk(6, 'Dipish', 'these are great, I will put them in tonight. also working on a new chat client for this server :)', { reactions: [{ emoji: '👀', count: 3 }] }),
      mk(7, 'starbyte', '@Dipish is this the new look? try `/help` in it', { author: { id: 'starbyte', username: 'starbyte', name_font: { name: 'Orbitron' }, name_effect: 'wave', color_gradient: { angle: 90, stops: ['#ff5a1f', '#ffb86b'] }, server_tag: { id: 'hc', tag: 'HAMMI', icon_url: location.origin + '/img/logo/hammi-icon.svg' } } }),
      mk(8, 'nova', 'What should the next hammi.ca thing be?', { poll: { answers: [{ id: 1, text: 'A rhythm game', votes: 5 }, { id: 2, text: 'More Pixel Wall tools', votes: 3 }, { id: 3, text: 'Orbit Climb levels', votes: 2 }], voters: 10, multiple: false, anonymous: false, ends_at: Date.now() + 5 * 3600000, closed_at: null, mine: [1] } }),
      mk(9, 'helperbot', 'Welcome! Press the box to get in, then pick a role.', { author: { id: 'b:1', username: 'helperbot', bot: true }, captcha: { user: null, ends_at: null, closed_at: null, outcome: null, solved: 14, mine: false }, components: [{ type: 1, components: [{ type: 2, style: 1, label: 'Games', custom_id: 'r1' }, { type: 2, style: 2, label: 'Art', custom_id: 'r2' }, { type: 2, style: 5, label: 'Rules', url: 'https://hammi.ca/' }] }] }),
      mk(10, 'pixelfox', 'that shortcut is wild', { reply_to: { id: 'gone', author: { username: 'nova' }, body: '', gone: true } }),
      mk(11, 'nova', 'found the shortcut, took me 20 tries', { reply: { author: { username: 'Dipish' }, body: 'haha yeah that one is on purpose. there is a shortcut on the left side' } }),
      mk(12, 'pixelfox', 'https://nookara.cc/uploads/stickers/s0000000002.png#gg'),
    ],
  };
}
function demoApi(c, path) {
  const D = demoData();
  if (path === '/servers') return { servers: D.servers };
  let m = /^\/servers\/([^/]+)$/.exec(path);
  if (m) return { server: D.servers.find(s => s.sid === m[1]), categories: ['Text channels', 'Voice'], channels: D.channels[m[1]] || [], roles: [{ rid: 'r1', name: 'founders', hoist: true, color: '#ff5a1f', position: 3 }, { rid: 'r2', name: 'crew', hoist: true, color: '#3c9eff', position: 2 }] };
  m = /^\/servers\/([^/]+)\/members$/.exec(path);
  if (m) return { members: [{ username: 'Dipish', owner: true, online: true, roles: ['r1'] }, { username: 'nova', moderator: true, online: true, roles: ['r2'] }, { username: 'pixelfox', online: true }, { username: 'starbyte', online: true }, { username: 'helperbot', bot: true, online: true }, { username: 'mothwing', online: false }, { username: 'quietcomet', online: false }, { username: 'lumen', online: false }] };
  if (/\/posts/.test(path)) return { posts: [], more: false };
  m = /^\/channels\/([^/?]+)\/messages/.exec(path);
  if (m && m[1] === 'farchan') return { messages: [
    { id: 'f1', channel: 'farchan', created_at: Date.now() - 50 * 60000, author: { id: 'l:4@chat.camp.example', username: 'robin@chat.camp.example', display_name: 'Robin', remote: true }, body: 'hi from my own homeserver! this DM lives on chat.camp.example, end-to-end encrypted' },
    { id: 'f2', channel: 'farchan', created_at: Date.now() - 48 * 60000, author: { id: 'Dipish', username: 'Dipish' }, body: 'it works from Hammi Chat too :)' },
  ], has_more: false };
  if (m && m[1] === 'whats-new') return { messages: demoWhatsNew(), has_more: false };
  if (m && m[1] === 'px-feed') return { messages: [
    { id: 'pf1', channel: 'px-feed', created_at: Date.now() - 9 * 60000, author: { username: 'Pixel Wall', webhook: true, bridge: 'pixelwall' }, app: { plugin: true, style: 'event' }, body: 'nova painted 25 pixels near the top left' },
    { id: 'pf2', channel: 'px-feed', created_at: Date.now() - 4 * 60000, author: { username: 'Pixel Wall', webhook: true }, body: 'Someone bought a pack of 100.', app: { ui: [{ type: 'row', children: [{ type: 'badge', text: 'pack 100', tone: 'accent', icon: 'package' }, { type: 'time', at: Date.now() - 4 * 60000, style: 'relative' }] }] } },
  ], has_more: false };
  if (m) return { messages: m[1] === 'general' ? D.messages : [{ id: 'x' + m[1], channel: m[1], created_at: Date.now() - 3600000, author: { username: 'nova' }, body: 'this is a demo channel. sign in with Nookara to see real servers.' }], has_more: false };
  return {};
}
function demoWhatsNew() {
  const t = Date.now() - 40 * 60000, mk = (i, who, body, extra = {}) => ({ id: 'w' + i, channel: 'whats-new', created_at: t + i * 180000, author: { id: who, username: who }, body, ...extra });
  return [
    mk(1, 'nova', 'look at this clip from last night https://clips.nookara.cc/c/a1B2c3D4e5'),
    mk(2, 'pixelfox', 'new devlog is up https://www.youtube.com/watch?v=dQw4w9WgXcQ'),
    mk(3, 'starbyte', 'come hang out on my server too https://ember.nookara.cc/invite/campfire9'),
    mk(4, 'mothwing', 'the Loopsprout page has a new demo https://hammi.ca/loopsprout/'),
    mk(5, 'helperbot', '', { author: { id: 'b:1', username: 'helperbot', bot: true }, embeds: [{ title: 'Server rules', color: 0xff5a1f, description: 'Be kind, no spam, and keep game spoilers in **#spoilers**.', fields: [{ name: 'Moderators', value: 'nova, Dipish', inline: true }, { name: 'Since', value: '2026', inline: true }], footer: { text: 'helperbot' } }] }),
    mk(6, 'helperbot', 'Pizza night on Friday! What do you want?', { author: { id: 'b:1', username: 'helperbot', bot: true }, app: { bot: true, ui: [
      { type: 'radio', id: 'size', label: 'Size', required: true, options: [{ value: 's', label: 'Small' }, { value: 'l', label: 'Large', hint: 'for two' }] },
      { type: 'checkboxes', id: 'top', label: 'Toppings', max: 3, options: ['Cheese', 'Mushrooms', 'Olives', 'Pineapple'] },
      { type: 'row', children: [{ type: 'button', id: 'order', label: 'Order', icon: 'check', style: 'primary' }, { type: 'button', url: 'https://hammi.ca', label: 'Menu' }] },
    ] } }),
    mk(7, 'helperbot', 'Pick your roles:', { author: { id: 'b:1', username: 'helperbot', bot: true }, components: [{ type: 1, components: [{ type: 3, custom_id: 'roles', placeholder: 'pick a role', options: [{ label: 'Artist', value: 'art' }, { label: 'Musician', value: 'music' }, { label: 'Coder', value: 'code' }] }] }] }),
  ];
}
// a plugin page and its answers, for the demo
function demoDyn(cid) {
  const now = Date.now(), plugin = { iid: 'g1', name: 'Pixel Wall', icon: location.origin + '/img/logo/hammi-icon.svg', app: { id: 'pixelwall', name: 'Pixel Wall plugin' } };
  if (cid === 'px-feed') return { rev: 3, plugin, online: true, view: { mode: 'chat', readonly: true, notice: { tone: 'accent', text: 'Live from wall.hammi.ca. Only the plugin writes here.' }, header: [{ type: 'row', children: [{ type: 'stat', label: 'pixels today', value: '1,204', delta: '+18%', tone: 'success' }, { type: 'stat', label: 'painters', value: '37' }] }] }, logs: {} };
  const lines = ['started', 'canvas loaded (128x64)', 'nova bought 25', 'snapshot saved', 'mothwing bought 5'].map((text, i) => ({ seq: i + 1, t: now - (5 - i) * 61000, text, label: i === 3 ? 'SAVE' : 'INFO', tone: i === 3 ? 'success' : undefined }));
  return { rev: 7, plugin, online: true, logs: { events: { lines, has_more: true } }, view: { mode: 'ui', settings: true, title: 'Pixel Wall status', body: [
    { type: 'grid', columns: 3, children: [
      { type: 'stat', label: 'pixels painted', value: '8,192', delta: '+4.2%', tone: 'success', icon: 'palette', values: [3, 5, 4, 7, 6, 9, 12, 11, 14] },
      { type: 'stat', label: 'painters online', value: '12', icon: 'users', values: [4, 6, 9, 8, 12, 10, 12] },
      { type: 'stat', label: 'uptime', value: '14 d', icon: 'server' },
    ] },
    { type: 'card', title: 'Pixels per hour', icon: 'bar-chart', children: [{ type: 'chart', kind: 'bar', labels: ['18', '19', '20', '21', '22', '23'], series: [{ name: 'painted', values: [40, 85, 120, 96, 150, 70] }, { name: 'bought', values: [10, 25, 30, 22, 50, 15], tone: 'neutral' }] }] },
    { type: 'grid', columns: 2, children: [
      { type: 'card', title: 'Colours used', children: [{ type: 'chart', kind: 'pie', height: 'small', labels: ['orange', 'grey', 'white', 'blue'], series: [{ name: 'share', values: [42, 25, 20, 13] }] }] },
      { type: 'card', title: 'Server', badges: [{ text: 'online', tone: 'success' }], children: [
        { type: 'fields', items: [{ label: 'Canvas', value: '128 × 64', icon: 'image' }, { label: 'Price', value: '1 credit / pixel', icon: 'coins' }, { label: 'Started', value: [{ text: '14 days ago' }] }] },
        { type: 'progress', label: 'Wall filled', value: 61, max: 100 },
        { type: 'time', label: 'Next snapshot', at: now + 7 * 60000 + 12000, style: 'countdown', icon: 'timer' },
      ] },
    ] },
    { type: 'card', title: 'Give free pixels', icon: 'gift', children: [{ type: 'form', id: 'grant', children: [
      { type: 'row', align: 'start', children: [
        { type: 'select', id: 'who', label: 'Who', required: true, source: 'members', options: [{ value: 'v:2', label: 'nova' }, { value: 'v:3', label: 'pixelfox' }, { value: 'v:4', label: 'mothwing' }] },
        { type: 'number', id: 'n', label: 'Pixels', min: 1, max: 500, value: 25 },
      ] },
      { type: 'input', id: 'note', label: 'Note', placeholder: 'optional, shown to them', max_length: 120 },
      { type: 'toggle', id: 'dm', label: 'Tell them in a DM', value: true },
      { type: 'row', justify: 'end', children: [{ type: 'button', id: 'give', label: 'Give', style: 'primary', icon: 'send', confirm: { title: 'Give pixels?', text: 'They can paint them right away.' } }] },
    ] }] },
    { type: 'heading', text: 'Events', level: 3 },
    { type: 'log', id: 'events' },
  ] } };
}
async function demoAct(body) {
  await new Promise(r => setTimeout(r, 400));
  if (body.id === '$settings') return { ok: true, toast: 'The plugin would open its settings for you here.' };
  if (body.id === 'order' && !(body.values?.top || []).length) return { ok: false, errors: { top: 'Pick at least one topping.' } };
  return { ok: true, toast: { text: `Done (demo): ${body.id}`, tone: 'success' }, reset: true };
}
function demoCmds() {
  return { bots: [{ id: 'b:1', username: 'helperbot', online: true }], commands: [
    { id: '1', bot: 'b:1', type: 1, name: 'remind', description: 'Remind you of something', options: [{ type: 3, name: 'what', description: 'What to remind you of', required: true }, { type: 4, name: 'minutes', description: 'In how many minutes', required: true, min_value: 1 }, { type: 5, name: 'dm', description: 'Remind me in a DM' }] },
    { id: '2', bot: 'b:1', type: 1, name: 'role', description: 'Roles', options: [{ type: 1, name: 'give', description: 'Give someone a role', options: [{ type: 6, name: 'user', description: 'Who', required: true }, { type: 3, name: 'role', description: 'Which role', required: true, choices: [{ name: 'Artist', value: 'art' }, { name: 'Coder', value: 'code' }] }] }] },
  ] };
}
function demoCard(url) {
  if (/clips\.nookara\.cc/.test(url)) return { type: 'glint', url, title: 'Orbit Climb speedrun', user: 'nova', game: 'Orbit Climb', duration: 47, views: 1830, likes: 212, thumb: location.origin + '/img/orbit-climb.png', video: '', width: 16, height: 9 };
  if (/youtube\.com/.test(url)) return { type: 'youtube', id: 'dQw4w9WgXcQ', url, title: 'Loose Thread devlog #4', channel: 'pixelfox' };
  if (/invite\//.test(url)) return { type: 'invite', code: 'campfire9', server: { sid: 'cf', name: 'Campfire', member_count: 128, online: 14 }, people: [{ username: 'starbyte' }, { username: 'lumen' }] };
  if (/hammi\.ca\/loopsprout/.test(url)) return { site: 'hammi.ca', title: 'Loopsprout: make loops in your browser', description: 'A little music maker: drums, bass and melody in a grid, right in the browser.', url, color: 0xff5a1f };
  return null;
}
function demoDm(user) {
  const t = Date.now() - 30 * 60000;
  return { messages: [
    { id: 1, from: user, to: 'Dipish', body: `hey! it's ${user}. this is a demo DM`, sent_at: t },
    { id: 2, from: 'Dipish', to: user, body: 'nice, the new look is clean', sent_at: t + 60000 },
    { id: 3, from: user, to: 'Dipish', enc: true, sent_at: t + 120000 },
  ] };
}
function startDemo() {
  S.demo = true; S.me = 'Dipish';
  const c = { origin: DEMO_ORIGIN, info: { name: 'demo' }, session: 'demo', user: { id: 'Dipish', username: 'Dipish' }, ws: null, status: 'open', servers: [], retry: 0, acks: new Map() };
  S.insts.set(DEMO_ORIGIN, c);
  S.dms = [{ username: 'nova', online: true }, { username: 'pixelfox', online: true, unread: 1 }, { username: 'mothwing' }];
  HC.setMyStable('v:1@nookara.cc');
  S.sdms = [{ id: 'dfar@chat.camp.example', host: 'chat.camp.example', host_origin: DEMO_ORIGIN, group: false, name: null, sid: 'fardm', channel: 'farchan', updated_at: Date.now(), unread: 1, mention: false, members: [{ id: 'v:1@nookara.cc', handle: 'Dipish@nookara.cc', display_name: 'Dipish' }, { id: 'l:4@chat.camp.example', handle: 'robin@chat.camp.example', display_name: 'Robin' }] }];
  S.farPresence['l:4@chat.camp.example'] = 'online';
  S.nkf = { friends: [{ friend_username: 'nova' }, { friend_username: 'mothwing' }], incoming: [{ id: 1, from_username: 'lumen' }], outgoing: [] };
  S.far = { friends: [{ id: 'l:4@chat.camp.example', handle: 'robin@chat.camp.example', display_name: 'Robin' }], incoming: [{ id: 'l:9@sketchy.example', handle: 'freegems@sketchy.example', display_name: 'FREE GEMS', message: 'click my link', flag: { type: 'scam', label: 'Potential scammer', domain: 'nookara.cc' } }], outgoing: [], blocked: [] };
  S.unread['d|pixelfox'] = true;
  S.presence.nova = { status: 'online', activity: { name: 'Orbit Climb' } };
  loadServers(c).then(() => {
    go({ kind: 'channel', origin: DEMO_ORIGIN, sid: 'hc', cid: 'general' }, { save: false });
    setTimeout(() => setTyping(`c|${DEMO_ORIGIN}|general`, 'nova', true), 600);
    sys('Demo mode: nothing you type leaves this page. Sign in with Nookara for the real thing.');
  });
}


// ───────────────────────── 0.10: home, friends page, discover, pickers, settings pages, ping, app install, push ─────────────────────────
Object.assign(DY_ICONS, {
  smile: '<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><path d="M9 9h.01M15 9h.01"/>',
  'smile-plus': '<path d="M22 11v1a10 10 0 1 1-9-10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><path d="M9 9h.01M15 9h.01"/><path d="M16 5h6M19 2v6"/>',
  reply: '<path d="m9 17-5-5 5-5"/><path d="M20 18v-2a4 4 0 0 0-4-4H4"/>',
  compass: '<circle cx="12" cy="12" r="10"/><path d="m16.24 7.76-2.12 6.36-6.36 2.12 2.12-6.36z"/>',
  'more-vertical': '<circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/>',
  leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
  apple: '<path d="M12 20.94c1.5 0 2.75 1.06 4 1.06 3 0 6-8 6-12.22A4.91 4.91 0 0 0 17 5c-2.22 0-4 1.44-5 2-1-.56-2.78-2-5-2a4.9 4.9 0 0 0-5 4.78C2 14 5 22 8 22c1.25 0 2.5-1.06 4-1.06Z"/><path d="M10 2c1 .5 2 2 2 5"/>',
  check2: '<path d="M20 6 9 17l-5-5"/>',
});
const ic = (n, s = 16) => DynUI.icon(n, s);
const todayStamp = t => { const d = new Date(toMs(t)), now = new Date(), y = new Date(now - 86400000); const hm = hhmm(t); if (d.toDateString() === now.toDateString()) return `today ${hm}`; if (d.toDateString() === y.toDateString()) return `yesterday ${hm}`; return `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getFullYear()).slice(2)} ${hm}`; };
const isPlace = k => ['home', 'discover'].includes(S.view.kind);

// ── the rail: unread DMs under the home key, as the sender's picture ──
function railDms() {
  const out = [];
  for (const d of S.dms) { const vk = `d|${d.username.toLowerCase()}`; if (S.unread[vk] && vkeyOf(S.view) !== vk) out.push(`<div class="pad"><button class="k black img dmk" data-act="dm" data-u="${esc(d.username)}" title="${esc(d.username)}">${avHtml(d, d.username)}<span class="men">${Number(d.unread) > 1 ? d.unread : '●'}</span></button></div>`); }
  for (const dm of S.sdms) { const vk = `c|${dm.host_origin}|${dm.channel}`; if ((dm.unread || S.unread[vk]) && vkeyOf(S.view) !== vk) { const other = dm.group ? null : (dm.members || []).find(m => HC.normId(m.id) !== HC.myStable()); out.push(`<div class="pad"><button class="k black img dmk" data-act="sdm" data-id="${esc(dm.id)}" title="${esc(dmTitle(dm))}">${avHtml(other, dmTitle(dm))}<span class="men">${dm.mention ? '@' : Number(dm.unread) > 1 ? dm.unread : '●'}</span></button></div>`); } }
  return out.slice(0, 8).join('');
}
// the channel pane when no server is open: friends, discover, and the DMs
function homeSide() {
  const v = S.view, reqN = S.nkf.incoming.length + S.far.incoming.length + (S.dmRequests || []).length;
  const out = [`<button class="findc" data-act="jump">find or start a conversation</button>`];
  out.push(`<button class="row big ${v.kind === 'home' ? 'on' : ''}" data-act="home">${ic('users', 18)}<span class="nm">friends</span>${reqN ? `<span class="cnt">${reqN}</span>` : ''}</button>`);
  out.push(`<button class="row big ${v.kind === 'discover' ? 'on' : ''}" data-act="discover">${ic('compass', 18)}<span class="nm">discover</span></button>`);
  out.push('<div class="gap"></div>');
  return out.join('');
}
function discoverSide() {
  return `<h3 class="shead"><span class="ttl">discover</span><span class="n">ember servers</span></h3><button class="row big on" data-act="discover">${ic('globe', 18)}<span class="nm">servers</span></button><button class="row big" data-act="home">${ic('users', 18)}<span class="nm">friends</span></button>`;
}

// ── home: the friends page ──
S.ftab = 'online';
function friendRows() {
  const handle = p => String(p.handle || p.id || '').replace('@', '~');
  const on = st => ['online', 'idle', 'dnd', 'blue'].includes(st);
  const I = (act, icon, title, data, cls = '') => `<button class="fib ${cls}" data-act="${act}" title="${title}" ${Object.entries(data).map(([k, x]) => `data-${k}="${esc(x)}"`).join(' ')}>${ic(icon, 18)}</button>`;
  const fr = [...S.nkf.friends.map(f => { const u = f.friend_username, p = presenceOf(u) || {}; return { name: u, on: isOnline({ username: u }), sub: isOnline({ username: u }) ? (p.custom_status || p.activity?.name || ({ idle: 'idle', dnd: 'do not disturb' })[p.status] || 'online') : 'offline', av: avHtml({ username: u }, u), btns: I('dm', 'message-circle', 'Message', { u }) + I('fr-rm', 'x', 'Remove friend', { u }, 'warn') }; }),
    ...S.far.friends.map(p => { const o = on(S.farPresence[HC.normId(p.id)]); return { name: farName(p), on: o, sub: `${o ? 'online' : 'offline'} · ${handle(p)}`, av: avHtml(p, farName(p)), flag: p.flag, btns: I('dm', 'message-circle', 'Message', { u: p.handle || '' }) + I('far-block', 'shield', 'Block', { id: p.id }) + I('far-del', 'x', 'Remove friend', { id: p.id }, 'warn') }; })].sort((x, y) => y.on - x.on || x.name.localeCompare(y.name));
  const pend = [...S.nkf.incoming.map(r => { const u = r.from_username || r.username || '?'; return { name: u, sub: 'incoming friend request', av: avHtml({ username: u }, u), btns: I('fr-acc', 'check2', 'Accept', { id: r.id }, 'ok') + I('fr-dec', 'x', 'Decline', { id: r.id }, 'warn') }; }),
    ...S.far.incoming.map(p => ({ name: farName(p), sub: `incoming · ${handle(p)}${p.message ? ` · "${p.message}"` : ''}`, av: avHtml(p, farName(p)), flag: p.flag, btns: I('far-acc', 'check2', 'Accept', { id: p.id }, 'ok') + I('far-del', 'x', 'Decline', { id: p.id }, 'warn') })),
    ...(S.dmRequests || []).map(r => ({ name: r.username, sub: Number(r.messages) ? `wants to message you (${r.messages})` : 'wants to message you', av: avHtml({ username: r.username }, r.username), btns: I('dm', 'message-circle', 'Read', { u: r.username }) + I('dmr-yes', 'check2', 'Accept', { id: r.id, u: r.username }, 'ok') + I('dmr-no', 'x', 'Decline', { id: r.id, u: r.username }, 'warn') })),
    ...S.nkf.outgoing.map(r => { const u = r.to_username || r.username || '?'; return { name: u, sub: 'outgoing friend request', av: avHtml({ username: u }, u), btns: I('fr-cancel', 'x', 'Cancel', { id: r.id }, 'warn') }; }),
    ...S.far.outgoing.map(p => ({ name: farName(p), sub: `outgoing · ${handle(p)}`, av: avHtml(p, farName(p)), btns: I('far-del', 'x', 'Cancel', { id: p.id }, 'warn') }))];
  const blocked = S.far.blocked.map(p => ({ name: farName(p), sub: handle(p), av: avHtml(p, farName(p)), btns: I('far-unblock', 'unlock', 'Unblock', { id: p.id }) }));
  return { fr, pend, blocked };
}
function homeTabs() {
  const { pend, blocked } = friendRows();
  const t = (k, label, n) => `<button class="htab${S.ftab === k ? ' on' : ''}" data-act="ftab" data-t="${k}">${label}${n ? `<span class="cnt">${n}</span>` : ''}</button>`;
  return `<span class="dhsep"></span>${t('online', 'online')}${t('all', 'all')}${t('pending', 'pending', pend.filter(x => /incoming|wants/.test(x.sub)).length)}${blocked.length ? t('blocked', 'blocked') : ''}<button class="htab add${S.ftab === 'add' ? ' on' : ''}" data-act="ftab" data-t="add">add friend</button>`;
}
function homePageHtml() {
  if (S.ftab === 'add') return `<div class="fpage"><h2 class="fh">add friend</h2><p class="fsub">Add someone by their Nookara name, or name@homeserver for someone on another Ember homeserver.</p><form class="fadd" id="fr-form"><input id="fr-add" data-key="fr-add" placeholder="name, or name@homeserver" autocomplete="off" spellcheck="false"><button type="submit" class="k orange">send request</button></form><p class="ask-err" id="fr-msg"></p></div>`;
  const { fr, pend, blocked } = friendRows();
  const list = S.ftab === 'online' ? fr.filter(x => x.on) : S.ftab === 'all' ? fr : S.ftab === 'pending' ? pend : blocked;
  const label = { online: 'online', all: 'all friends', pending: 'pending', blocked: 'blocked' }[S.ftab];
  const empty = { online: "No one's around to play with right now.", all: 'No friends yet. Press ADD FRIEND to find someone.', pending: 'No pending requests.', blocked: 'No one is blocked.' }[S.ftab];
  return `<div class="fpage"><label class="psearch big">${ic('search', 15)}<input id="fr-q" placeholder="search" autocomplete="off"></label><p class="ask-err" id="fr-msg"></p>
    <h4 class="fcount">${label} — ${list.length}</h4>
    ${list.length ? list.map(x => `<div class="frow2" data-name="${esc(x.name.toLowerCase())}"><span class="fav">${x.av}${x.on ? '<span class="led on dot"></span>' : ''}</span><span class="who2"><b>${esc(x.name)}</b>${flagChip(x.flag)}<small>${esc(x.sub)}</small></span><span class="fbtns">${x.btns}</span></div>`).join('') : `<div class="fempty">${DynUI.icon('users', 40)}<p>${empty}</p></div>`}</div>`;
}
function activeNow() {
  const live = S.nkf.friends.map(f => f.friend_username).filter(u => isOnline({ username: u })).map(u => ({ u, p: presenceOf(u) || {} })).filter(x => x.p.activity?.name || x.p.custom_status);
  return `<h3 class="anh">active now</h3>${live.length ? live.map(({ u, p }) => `<div class="anc">${avHtml({ username: u }, u, 'sm')}<span><b>${esc(u)}</b><small>${esc(p.activity?.name || p.custom_status)}</small></span></div>`).join('') : '<div class="anc quiet"><b>It\'s quiet for now…</b><small>When a friend starts an activity, like playing a game or listening to music, it shows here.</small></div>'}`;
}

// ── DMs: the other person's profile beside the conversation ──
const dmCard = new Map();
function dmPanel(name, who) {
  const k = String(name || '').toLowerCase();
  let p = dmCard.get(k);
  if (!p && !S.demo && name && !name.includes('@')) { dmCard.set(k, { loading: true }); nk(`/account/lookup/${encodeURIComponent(name)}`).then(d => { dmCard.set(k, d || {}); renderRight(); }, () => dmCard.set(k, {})); p = { loading: true }; }
  if (S.demo && !p) { p = demoProfile(name); dmCard.set(k, p); }
  p ||= {};
  const big = p.display_name || who?.display_name || name;
  const color = /^#[0-9a-f]{6}$/i.test(p.color || '') ? p.color : '';
  const banner = absUrl(p.banner_url || p.banner || '');
  const since = p.created_at ? new Date(toMs(p.created_at)).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' }) : '';
  const look = p.private ? null : lookOf(hasLook(p) ? p : null);
  return `<div class="dmp"><div class="dmpban"${color ? ` style="background:${color}"` : ''}>${banner ? `<img src="${esc(banner)}" alt="" referrerpolicy="no-referrer" onerror="this.remove()">` : ''}</div>
    <div class="dmpav">${avHtml({ ...(who || {}), pfp_url: p.pfp_url || p.pfp }, big)}<span class="led dot${isOnline({ username: name }) || ['online', 'idle', 'dnd', 'blue'].includes(S.farPresence[HC.normId(who?.id || '')]) ? ' on' : ''}"></span></div>
    <div class="dmpb"><div class="dmpn">${nameHtml(null, big, color, look)}</div><div class="dmph">${esc(String(who?.handle || name).replace('@', '~'))}${p.pronouns ? ` · ${esc(p.pronouns)}` : ''}</div>
    ${p.bio ? `<h5>about me</h5><div class="dmpbio">${fmt(String(p.bio).slice(0, 600), [], null)}</div>` : ''}
    ${since ? `<h5>on nookara since</h5><div>${esc(since)}</div>` : ''}${p.loading ? '<div class="empty">loading…</div>' : ''}
    <button class="k black kb" data-act="dmcard" data-u="${esc(name)}">view full profile</button></div></div>`;
}

// ── discover: Nookara's server directory ──
S.disc = { q: '', d: null, err: false, busy: false };
async function loadDiscover(q = '') {
  S.disc.q = q; S.disc.busy = true; S.disc.err = false;
  if (S.demo) { S.disc.d = { groups: [{ domain: 'nookara.cc', name: 'Nookara', communities: [{ name: 'hammi.ca hangout', description: 'Games, Pixel Wall and everything hammi.ca.', member_count: 128, tags: ['games', 'art'], address: 'hammi@nookara.cc' }, { name: 'Loopsprout jams', description: 'Share loops you made in Loopsprout.', member_count: 64, tags: ['music'] }, { name: 'Pixel artists', description: 'Sprites, tiles and palettes.', member_count: 412, tags: ['art'] }, { name: 'Ember dev', description: 'Building bots, plugins and clients for Ember.', member_count: 230, tags: ['code'] }] }, { domain: 'chat.camp.example', name: 'Camp', communities: [{ name: 'Campfire', description: 'A small homeserver for friends.', member_count: 12 }] }] }; S.disc.busy = false; renderLog(); return; }
  const get = path => fetch(NOOKARA + path).then(r => (r.ok ? r.json() : Promise.reject(new Error(r.status))));
  try {
    let d = await get(`/bonfire/directory?group=homeserver&q=${encodeURIComponent(q)}&page=1`).catch(() => null);
    const grouped = Array.isArray(d) ? d : Array.isArray(d?.groups) ? d.groups : null;
    if (grouped) S.disc.d = { groups: grouped.filter(g => g?.homeserver && Array.isArray(g.communities)).map(g => ({ domain: String(g.homeserver.domain || ''), name: String(g.homeserver.name || g.homeserver.domain || ''), url: g.homeserver.url, icon_url: g.homeserver.icon_url, communities: g.communities.map(c => ({ ...c, url: c.url || g.homeserver.url })) })) };
    else {
      d = await get(`/bonfire/directory?q=${encodeURIComponent(q)}&page=1`);
      const by = new Map();
      for (const r of d?.results || []) { const h = hostOf(r.url || ''); if (!by.has(h)) by.set(h, { domain: h, name: h, communities: [] }); by.get(h).communities.push(r); }
      S.disc.d = { groups: [...by.values()] };
    }
  } catch { S.disc.err = true; }
  S.disc.busy = false; if (S.view.kind === 'discover') renderLog();
}
function discoverHtml() {
  const D = S.disc, img = u => /^https:\/\//i.test(u || '');
  let hue = s => { let h = 0; for (const ch of String(s)) h = (h * 31 + ch.codePointAt(0)) >>> 0; return h % 4; };
  const groups = (D.d?.groups || []).map(g => ({ ...g, communities: g.communities.filter(c => !D.q || `${c.name} ${c.description} ${(c.tags || []).join(' ')}`.toLowerCase().includes(D.q.toLowerCase())) })).filter(g => g.communities.length);
  let i = 0;
  const cards = groups.map(g => `<section class="dsec"><h4 class="fcount">${esc(g.name)}${g.name !== g.domain ? ` · ${esc(g.domain)}` : ''} — ${g.communities.length}</h4><div class="dgrid">${g.communities.map(c => { const n = i++; S.disc.idx ||= []; S.disc.idx[n] = c; return `<div class="dcard"><div class="dban t${hue(c.name)}">${img(c.banner_url) ? `<img src="${esc(c.banner_url)}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">` : ''}<span class="dico">${img(c.icon_url) ? `<img src="${esc(c.icon_url)}" alt="" referrerpolicy="no-referrer" onerror="this.remove()">` : ''}<i>${esc(initials(c.name))}</i></span></div><div class="dbody"><b>${esc(c.name)}</b><p>${esc(String(c.description || '').slice(0, 180))}</p>${(c.tags || []).length ? `<div class="dtags">${c.tags.slice(0, 4).map(t => `<span>${esc(t)}</span>`).join('')}</div>` : ''}<div class="dfoot"><span><span class="led on"></span>${Number(c.member_count) || 0} members</span><button class="k orange sm" data-act="djoin" data-i="${n}">${c.join_policy === 'request' ? 'ask to join' : 'join'}</button></div></div></div>`; }).join('')}</div></section>`).join('');
  return `<div class="dpage"><div class="dhero"><svg class="dh-h" viewBox="0 0 100 100" aria-hidden="true"><rect x="20" y="18" width="16" height="64" rx="8" fill="none" stroke="currentColor" stroke-width=".6"/><rect x="64" y="18" width="16" height="64" rx="8" fill="none" stroke="currentColor" stroke-width=".6"/><circle cx="50" cy="50" r="9" fill="none" stroke="currentColor" stroke-width=".6"/></svg><span class="dk">directory · ember</span><h1>find your server<br>on ember</h1><p>Servers that list themselves on Nookara, grouped by the homeserver they live on.</p>
    <form class="dsearch" id="disc-form"><label class="psearch big">${ic('search', 15)}<input id="disc-q" data-key="disc-q" placeholder="search servers" value="${esc(D.q)}" autocomplete="off"></label><button type="button" class="k grey" data-act="add">join by address or invite</button></form></div>
    ${D.busy && !D.d ? '<div class="fempty"><p>loading the directory…</p></div>' : D.err ? '<div class="fempty"><p>Couldn\'t load the directory. Try again in a bit.</p></div>' : groups.length ? cards : '<div class="fempty"><p>No servers match that.</p></div>'}</div>`;
}
async function joinListed(c) {
  if (!c) return;
  if (c.invite_url) { joinInvite(c.invite_url); return; }
  if (c.address && !c.url) { command('/add ' + c.address); return; }
  const origin = (() => { try { return new URL(c.url).origin; } catch { return ''; } })();
  if (!origin) { toast("that listing doesn't say where the server is", false); return; }
  if (S.demo) { toast('joining needs a real sign-in', false); return; }
  await addServer(origin);
}

// ── stickers ──
// Personal stickers live on the Nookara account (/chat/personal-stickers) and go anywhere (channels, DMs) as a message whose
// whole text is the picture link, https://nookara.cc/uploads/stickers/s<10 hex>.png#name, which other apps show as a picture.
// Server stickers belong to one Ember server (/servers/:sid/stickers, 30 each), can only be sent there, and travel as
// `sticker: "<tid>"` on the message (signed with it); messages carry them back as sticker: { tid, name, url, animated }.
const STICKER_LINK = /^https:\/\/(?:(?:cdn\.)?nookara\.cc|velora\.ikelene\.net)\/uploads\/stickers\/(s[0-9a-f]{10})\.(png|gif)(?:#(\w{1,32}))?$/;
function stickerOfBody(body) { const t = String(body || '').trim(), m = STICKER_LINK.exec(t); return m ? { psid: m[1], name: m[3] || 'sticker', url: t.split('#')[0], animated: m[2] === 'gif' } : null; }
const STK = { mine: null, srv: {}, edit: false, busy: false }; // mine: { list, max }; srv: origin|sid -> { list, max }
const stkName = s => String(s || '').replace(/\.[^.]+$/, '').replace(/[^A-Za-z0-9_]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 32) || 'sticker';
const STK_ERR = { too_many_stickers: 'That is as many stickers as fit there.', file_too_large: 'Stickers can be up to 512 KB.', images_only: 'Stickers can be PNG, GIF or WebP pictures.', invalid_sticker: "That picture couldn't be read. Try a PNG, GIF or WebP.", no_file: 'Pick a picture first.', forbidden: 'You need the Manage server permission to add stickers here.', missing_permission: 'You need the Manage server permission to add stickers here.', clone_locked: "Its owner doesn't let it be copied.", cloning_disabled: "That server doesn't let its stickers be copied.", unknown_sticker: 'That sticker is gone.', insufficient_scope: 'Hammi Chat is missing the permission for stickers. Sign out and in again.' };
const stkErr = e => STK_ERR[e?.message] || (e?.status === 403 ? STK_ERR.forbidden : 'could not do that: ' + (e?.message || 'error'));
const nkUrl = u => (/^https:\/\//.test(u || '') ? u : String(u || '').startsWith('/') ? NOOKARA + u : '');
const myStkLink = s => (STICKER_LINK.test(s.send || '') ? s.send : `${nkUrl(s.url).split('#')[0]}#${stkName(s.name)}`);
const DEMO_STK = [['s0000000001', 'wave', '#ff5a1f'], ['s0000000002', 'gg', '#3c9eff'], ['s0000000003', 'lol', '#8d8d8a']].map(([sid, name, col]) => ({ sid, name, url: 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160"><rect x="8" y="8" width="144" height="144" rx="28" fill="${col}"/><rect x="8" y="8" width="144" height="144" rx="28" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="2 10"/><text x="80" y="98" font-family="Inter,Arial" font-weight="700" font-size="44" fill="#fff" text-anchor="middle">${name}</text></svg>`), send: `https://nookara.cc/uploads/stickers/${sid}.png#${name}` }));
async function loadMyStickers(force = false) {
  if (STK.mine && !force) return;
  if (S.demo) { STK.mine = { list: STK.mine?.list || DEMO_STK.slice(), max: 10 }; return; }
  const d = await nk('/chat/personal-stickers').catch(e => ({ error: e }));
  STK.mine = d.error ? { list: STK.mine?.list || [], max: 10, err: d.error } : { list: d.stickers || [], max: d.max || 10 };
}
async function loadSrvStickers(origin, sid, force = false) {
  const k = skey(origin, sid);
  if (STK.srv[k] && !force) return;
  if (S.demo) { STK.srv[k] = { list: STK.srv[k]?.list || [{ tid: 't0000000001', name: 'campfire', url: DEMO_STK[0].url.replace('%23ff5a1f', '%23b8370b').replace('wave', 'fire'), animated: false }], max: 30 }; return; }
  const c = S.insts.get(origin);
  const d = c ? await api(c, `/servers/${encodeURIComponent(sid)}/stickers`).catch(() => null) : null;
  STK.srv[k] = { list: (d?.stickers || []).map(s => ({ ...s, url: iconOf(origin, s.url) })).filter(s => s.url), max: d?.max || 30 };
}
async function drawStickers() {
  const v = S.view, chan = v.kind === 'channel' && !v.dm, grid = $('stk-grid');
  if (!STK.mine || (chan && !STK.srv[skey(v.origin, v.sid)])) grid.innerHTML = '<div class="fempty"><p>loading stickers…</p></div>';
  await Promise.all([loadMyStickers(), chan ? loadSrvStickers(v.origin, v.sid) : null]);
  if ($('gifs').hidden || P.tab !== 'stk') return;
  const q = P.q.toLowerCase().trim(), hit = s => !q || String(s.name || '').toLowerCase().includes(q);
  const tile = (s, kind) => `<div class="stk"><button type="button" class="stkb" data-stk="${kind}" data-id="${esc(kind === 'srv' ? s.tid : s.sid)}" title="${esc(s.name)}"><img src="${esc(kind === 'srv' ? s.url : nkUrl(s.url) || s.url)}" alt="${esc(s.name)}" loading="lazy" referrerpolicy="no-referrer"></button>${STK.edit ? `<span class="stked"><button type="button" data-stkren="${kind}" data-id="${esc(kind === 'srv' ? s.tid : s.sid)}" title="Rename">${ic('pencil', 13)}</button><button type="button" class="warn" data-stkdel="${kind}" data-id="${esc(kind === 'srv' ? s.tid : s.sid)}" title="Delete">${ic('trash-2', 13)}</button></span>` : ''}<small>${esc(s.name)}</small></div>`;
  const add = (kind, label) => (q ? '' : `<div class="stk"><button type="button" class="stkb add" data-stkadd="${kind}" title="${esc(label)}">${ic('plus', 22)}</button><small>${esc(label)}</small></div>`);
  const mine = STK.mine.list.filter(hit), sv = chan ? STK.srv[skey(v.origin, v.sid)] : null, srv = (sv?.list || []).filter(hit);
  const srvName = chan ? (S.detail[skey(v.origin, v.sid)]?.server?.name || 'this server') : '';
  let h = `<h6>my stickers <b>${STK.mine.list.length}/${STK.mine.max}</b></h6>`;
  h += STK.mine.err ? `<p class="stknote">${esc(STK.mine.err.message === 'insufficient_scope' ? STK_ERR.insufficient_scope : "Couldn't load your stickers right now.")}</p>` : '';
  h += `<div class="sgrid">${mine.map(s => tile(s, 'mine')).join('')}${add('mine', 'add sticker')}</div><p class="stknote">Yours on Nookara. Send them in any server or DM.</p>`;
  if (chan) h += `<h6>${esc(srvName)} <b>${sv.list.length}/${sv.max}</b></h6><div class="sgrid">${srv.map(s => tile(s, 'srv')).join('')}${add('srv', 'add to server')}</div><p class="stknote">Only work in this server. Adding needs Manage server.</p>`;
  grid.innerHTML = h;
  $('stk-edit').classList.toggle('on', STK.edit);
}
// a picture file -> a sticker: on my Nookara account (kind 'mine') or on the open server ('srv')
async function addSticker(kind, file) {
  if (!file) return;
  if (!/^image\/(png|gif|webp|apng)$/.test(file.type)) { toast(STK_ERR.images_only, false); return; }
  if (file.size > 512 * 1024) { toast(STK_ERR.file_too_large, false); return; }
  const name = await ask({ title: kind === 'srv' ? 'add server sticker' : 'add sticker', tag: 'sticker', text: 'Name it', hint: 'letters, numbers and _ (up to 32)', value: stkName(file.name), ok: 'add', check: x => (/^\w{1,32}$/.test(x) ? '' : 'letters, numbers and _ only, up to 32') });
  if (!name) return;
  const v = S.view;
  if (S.demo) { const url = URL.createObjectURL(file); if (kind === 'srv') STK.srv[skey(v.origin, v.sid)].list.push({ tid: 't' + nonce().slice(0, 10), name, url }); else STK.mine.list.push({ sid: 's' + nonce().slice(0, 10), name, url, send: `https://nookara.cc/uploads/stickers/s${'0'.repeat(10)}.png#${name}` }); drawStickers(); return; }
  const fd = new FormData(); fd.append('name', name); fd.append('file', file, file.name || name + '.png');
  try {
    if (kind === 'srv') { await api(S.insts.get(v.origin), `/servers/${encodeURIComponent(v.sid)}/stickers`, { method: 'POST', body: fd }); await loadSrvStickers(v.origin, v.sid, true); }
    else { await nk('/chat/personal-stickers', { method: 'POST', body: fd }); await loadMyStickers(true); }
    toast(`added ${name}`);
  } catch (e) { toast(stkErr(e), false); }
  if (!$('gifs').hidden && P.tab === 'stk') drawStickers();
}
async function renameSticker(kind, id) {
  const v = S.view, list = kind === 'srv' ? STK.srv[skey(v.origin, v.sid)]?.list : STK.mine?.list, s = list?.find(x => (kind === 'srv' ? x.tid : x.sid) === id);
  if (!s) return;
  const name = await ask({ title: 'rename sticker', tag: 'sticker', text: 'New name', value: s.name, ok: 'save', check: x => (/^\w{1,32}$/.test(x) ? '' : 'letters, numbers and _ only, up to 32') });
  if (!name || name === s.name) return;
  if (S.demo) { s.name = name; drawStickers(); return; }
  try {
    if (kind === 'srv') { await api(S.insts.get(v.origin), `/servers/${encodeURIComponent(v.sid)}/stickers/${encodeURIComponent(id)}`, { method: 'PATCH', body: JSON.stringify({ name }) }); await loadSrvStickers(v.origin, v.sid, true); }
    else { await nk(`/chat/personal-stickers/${encodeURIComponent(id)}`, { method: 'PATCH', body: JSON.stringify({ name }) }); await loadMyStickers(true); }
  } catch (e) { toast(stkErr(e), false); }
  drawStickers();
}
async function deleteSticker(kind, id) {
  const v = S.view, list = kind === 'srv' ? STK.srv[skey(v.origin, v.sid)]?.list : STK.mine?.list, s = list?.find(x => (kind === 'srv' ? x.tid : x.sid) === id);
  if (!s || !await ask({ title: 'delete sticker', tag: 'sticker', text: `Delete ${s.name}?`, hint: kind === 'srv' ? 'Messages that used it will say "sticker deleted".' : 'Messages that already used it keep the picture.', input: false, ok: 'delete' })) return;
  if (S.demo) { list.splice(list.indexOf(s), 1); drawStickers(); return; }
  try {
    if (kind === 'srv') { await api(S.insts.get(v.origin), `/servers/${encodeURIComponent(v.sid)}/stickers/${encodeURIComponent(id)}`, { method: 'DELETE' }); await loadSrvStickers(v.origin, v.sid, true); }
    else { await nk(`/chat/personal-stickers/${encodeURIComponent(id)}`, { method: 'DELETE' }); await loadMyStickers(true); }
  } catch (e) { toast(stkErr(e), false); }
  drawStickers();
}
function pickSticker(kind, id) {
  const v = S.view;
  closePop();
  if (kind === 'mine') { const s = STK.mine?.list.find(x => x.sid === id); if (s) send(myStkLink(s)); return; }
  const s = STK.srv[skey(v.origin, v.sid)]?.list.find(x => x.tid === id);
  if (s) sendServerSticker(s);
}
// a server sticker: a message with no text and sticker: tid, signed like any other (the signature covers the sticker)
async function sendServerSticker(s) {
  const v = S.view;
  if (v.kind !== 'channel' || v.dm) return;
  const vk = vkeyOf(v), id = 'pending-' + nonce(), n = nonce(), reply = S.replyTo;
  const c = S.insts.get(v.origin);
  const local = { id, nonce: n, pending: true, body: '', sticker: { tid: s.tid, name: s.name, url: s.url, animated: !!s.animated }, attachments: [], created_at: Date.now(), author: { username: c?.user?.username || S.me }, reply: reply ? { author: { username: reply.who }, body: reply.text } : null };
  setReply(null);
  const b = bucket(vk); b.list = sortList([...b.list, local]); renderLog(true);
  if (S.demo) { setTimeout(() => updateMessage(vk, id, x => ({ ...x, id: 'demo' + n, pending: false })), 250); return; }
  const signature = await signFor(c, v, '', { reply_to: reply ? reply.id : null, sticker: s.tid });
  const frame = sig => ({ type: 'chat_send', nonce: n, channel: v.cid, message: '', sticker: s.tid, ...(reply ? { reply_to: reply.id } : {}), ...(sig ? { signature: sig } : {}) });
  const resend = signature ? () => { c.acks.set(n, { vkey: vk, id }); sendInst(c, frame(null)); } : null;
  c.acks.set(n, { vkey: vk, id, resend });
  if (!sendInst(c, frame(signature))) {
    const post = sig => api(c, `/channels/${encodeURIComponent(v.cid)}/messages`, { method: 'POST', body: JSON.stringify({ message: '', sticker: s.tid, ...(reply ? { reply_to: reply.id } : {}), ...(sig ? { signature: sig } : {}) }) });
    try { const r = await post(signature).catch(e => (signature && SIGN_REFUSED.has(e.message) ? post(null) : Promise.reject(e))); settle(c, n, r.message || r); }
    catch (e) { c.acks.delete(n); updateMessage(vk, id, x => ({ ...x, pending: false, failed: STK_ERR[e.message] || e.message })); }
  }
}
// how a sticker shows in the log; a click opens a small card with its name and "save to my stickers"
function stickerHtml(st, kind) {
  if (st.deleted || !st.url) return '<span class="stkgone">[sticker deleted]</span>';
  const demo = S.demo && (DEMO_STK.find(x => st.psid && x.sid === st.psid)?.url || (/^data:image\//.test(st.url) ? st.url : ''));
  const url = demo || (kind === 'srv' && S.view.kind === 'channel' ? iconOf(S.view.origin, st.url) : st.url);
  if (!url) return '<span class="stkgone">[sticker]</span>';
  return `<button type="button" class="stkmsg" data-act="stkinfo" data-kind="${kind}" data-url="${esc(url)}" data-name="${esc(st.name || 'sticker')}" title="${esc(st.name || 'sticker')}"><img src="${esc(url)}" alt="${esc(st.name || 'sticker')}" loading="lazy" referrerpolicy="no-referrer"></button>`;
}
async function stickerInfo(b) {
  const name = b.dataset.name, url = b.dataset.url, kind = b.dataset.kind;
  await loadMyStickers();
  const mine = STK.mine?.list.some(s => nkUrl(s.url).split('#')[0] === url || (s.send || '').split('#')[0] === url);
  const y = await ask({ title: ':' + name + ':', tag: kind === 'srv' ? 'server sticker' : 'sticker', text: mine ? 'This one is already in your stickers.' : 'Save this sticker to your own stickers? Then you can send it anywhere.', input: false, ok: mine ? 'ok' : 'save to mine', cancel: 'close' });
  if (!y || mine) return;
  if (S.demo) { STK.mine.list.push({ sid: 's' + nonce().slice(0, 10), name, url, send: url + '#' + name }); toast(`saved ${name}`); return; }
  try {
    const res = await fetch(url, { credentials: 'omit' }); if (!res.ok) throw new Error('gone');
    const blob = await res.blob(), gif = blob.type === 'image/gif' || /\.gif(\?|#|$)/i.test(url);
    const fd = new FormData(); fd.append('name', stkName(name)); fd.append('from', url); fd.append('file', new File([blob], `${stkName(name)}.${gif ? 'gif' : 'png'}`, { type: blob.type || 'image/png' }));
    await nk('/chat/personal-stickers', { method: 'POST', body: fd }); await loadMyStickers(true); toast(`saved ${name} to your stickers`);
  } catch (e) { toast(e.message === 'gone' || e.message === 'Failed to fetch' ? "Couldn't get that sticker's picture." : stkErr(e), false); }
}

// ── emoji ──
const EMO_RECENT = 'hammichat_emoji_recent';
const recentEmo = () => store.get(EMO_RECENT, ['👍', '❤️', '😂', '👀', '🔥', '✨', '🎉', '😭']);
const useEmo = e => store.set(EMO_RECENT, [e, ...recentEmo().filter(x => x !== e)].slice(0, 24));
const P = { mode: 'compose', tab: 'gif', id: null, q: '' };
function emoSections() {
  const secs = [{ key: 'recent', name: 'frequently used', icon: 'clock', list: recentEmo().map(c => [c, (window.EMOJI_NAMES || {})[c] || '']) }];
  if (P.mode === 'compose' || S.view.kind === 'channel') for (const set of S.emojiSets || []) if (set.emojis.length) secs.push({ key: 'srv:' + set.name, name: set.name, icon: null, img: set.icon, list: set.emojis.map(e => [`<:${e.name}:${e.eid}>`, e.name, e.url]) });
  for (const [key, name, icon, list] of window.EMOJI || []) secs.push({ key, name, icon, list });
  return secs;
}
function drawEmoji() {
  const q = P.q.toLowerCase().trim(), secs = emoSections();
  $('emo-cats').innerHTML = secs.map(s => `<button type="button" data-ecat="${esc(s.key)}" title="${esc(s.name)}">${s.img ? `<img src="${esc(s.img)}" alt="" referrerpolicy="no-referrer">` : s.icon ? ic(s.icon, 18) : `<i>${esc(initials(s.name))}</i>`}</button>`).join('');
  const cell = ([c, n, url]) => `<button type="button" class="emo" data-emo="${esc(c)}" data-n="${esc(n || '')}" title=":${esc((n || RX_CUSTOM.exec(c)?.[2] || '').replace(/ /g, '_'))}:">${!url && RX_CUSTOM.test(c) ? emoHtml(c, S.view.origin, '') : url ? `<img src="${esc(url)}" alt="${esc(n)}" loading="lazy" referrerpolicy="no-referrer">` : c}</button>`;
  if (q) { const hits = secs.slice(1).flatMap(s => s.list).filter(x => (x[1] || '').toLowerCase().includes(q)).sort((a, b) => emoScore(a[1], q.replace(/ /g, '_')) - emoScore(b[1], q.replace(/ /g, '_')) || a[1].length - b[1].length).slice(0, 160); $('emo-grid').innerHTML = hits.length ? `<div class="egrid">${hits.map(cell).join('')}</div>` : '<div class="fempty"><p>No emoji match that.</p></div>'; return; }
  $('emo-grid').innerHTML = secs.map(s => `<h6 id="ec-${esc(s.key.replace(/\W/g, '_'))}">${esc(s.name)}</h6><div class="egrid">${s.list.map(cell).join('')}</div>`).join('');
}
function openPop(tab, mode = 'compose', anchor = null, id = null) {
  if (mode === 'compose' && isPlace()) { toast('open a channel or DM first', false); return; }
  P.mode = mode; P.tab = tab; P.id = id; P.q = '';
  const pop = $('gifs'); pop.hidden = false; pop.classList.toggle('react', mode === 'react');
  pop.style.left = pop.style.top = pop.style.right = pop.style.bottom = '';
  if (anchor && !matchMedia('(max-width: 820px)').matches) { const r = anchor.getBoundingClientRect(), w = pop.offsetWidth, h = pop.offsetHeight; pop.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.right - w)) + 'px'; pop.style.top = Math.max(8, Math.min(innerHeight - h - 8, r.bottom + 6)) + 'px'; }
  showTab(tab);
}
function showTab(tab) {
  P.tab = tab;
  $('pp-gif').hidden = tab !== 'gif'; $('pp-emoji').hidden = tab !== 'emoji'; $('pp-stk').hidden = tab !== 'stk';
  $('pop-tabs').querySelectorAll('[data-ptab]').forEach(b => b.classList.toggle('on', b.dataset.ptab === tab));
  $('pop-src').textContent = tab === 'gif' ? 'klipy' : tab === 'stk' ? 'stickers' : P.mode === 'react' ? 'react' : 'emoji';
  if (tab === 'stk') { P.q = ''; $('stk-input').value = ''; drawStickers(); $('stk-input').focus(); return; }
  if (tab === 'gif') { $('gif-input').value = ''; drawTiles(); $('gif-input').focus(); }
  else { $('emo-input').value = ''; drawEmoji(); $('emo-foot').innerHTML = ''; $('emo-input').focus(); }
}
const GIF_TILES = ['trending', 'hello', 'lol', 'love', 'yes', 'no', 'thank you', 'happy birthday', 'wow', 'sad'];
function drawTiles() { $('gif-grid').innerHTML = ''; $('gif-note').textContent = ''; $('gif-tiles').hidden = false; $('gif-tiles').innerHTML = GIF_TILES.map((t, i) => `<button type="button" data-gtile="${esc(t)}" class="t${i % 4}"><span>${esc(t)}</span></button>`).join(''); }
function closePop() { $('gifs').hidden = true; }
function pickEmoji(e) {
  useEmo(e);
  if (P.mode === 'react') { closePop(); if (P.id) react(P.id, e); return; }
  const el = input, a = el.selectionStart ?? el.value.length, b = el.selectionEnd ?? a;
  el.value = el.value.slice(0, a) + e + el.value.slice(b); el.selectionStart = el.selectionEnd = a + e.length; autosize(); mdSync();
}

// ── a short ping for new messages (mentions and DMs by default) ──
let pingCtx = null, lastPing = 0;
function ping(kind, here) {
  if (!SET.ping || (kind === 'msg' && SET.pingon !== 'all') || (here && !document.hidden) || Date.now() - lastPing < 900) return;
  lastPing = Date.now();
  try {
    pingCtx ||= new AudioContext();
    const t = pingCtx.currentTime, notes = kind === 'msg' ? [1320] : [1320, 1760];
    notes.forEach((f, i) => { const o = pingCtx.createOscillator(), g = pingCtx.createGain(); o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t + i * .09); g.gain.exponentialRampToValueAtTime(.12, t + i * .09 + .008); g.gain.exponentialRampToValueAtTime(.0001, t + i * .09 + .16); o.connect(g).connect(pingCtx.destination); o.start(t + i * .09); o.stop(t + i * .09 + .18); });
  } catch { /* no sound */ }
}

// ── settings: one full window with pages ──
S.page = 'account';
function openSettings(page = S.page) { toggleSettings(true); showPage(page); }
function showPage(page) {
  S.page = page;
  document.querySelectorAll('#sheet .spage').forEach(p => { p.hidden = p.dataset.p !== page; });
  document.querySelectorAll('#setnav [data-page]').forEach(b => b.classList.toggle('on', b.dataset.page === page && !b.closest('.setme')));
  $('set-av').outerHTML = avHtml(S.myInfo || {}, S.me || '?', 'me', '', 'set-av');
  $('set-name').textContent = S.me || 'not signed in';
  $('set-ver').textContent = $('set-ver2').textContent = `hammi chat ${CLIENT.version}`;
  if (page === 'account') drawAccount();
  if (page === 'privacy') { const st = S.demo ? 'ready' : HC?.status(); $('set-e2ee').textContent = { ready: 'Encrypted DMs are unlocked on this device.', locked: 'Encrypted DMs are locked on this device. Unlock them with your passcode or recovery code.', none: "Encrypted DMs aren't set up yet." }[st] || 'Checking…'; }
  if (page === 'profile' && !profOpen) openProfile();
  if (page === 'install') drawInstall();
  if (page === 'notify') drawPushNote();
}
let profOpen = false;
function drawAccount() {
  const insts = [...S.insts.values()].filter(c => !c.hidden);
  const r = (k, v, btn = '') => `<div class="arow"><span>${k}</span><b>${v}</b>${btn}</div>`;
  $('set-account').innerHTML = `<div class="aban"></div><div class="ahead">${avHtml(S.myInfo || {}, S.me || '?')}<b>${esc(S.me || 'not signed in')}</b><button class="k orange sm" data-page="profile">edit profile</button></div><div class="abody">
    ${r('username', esc(S.me || '–'))}${r('signed in with', S.demo ? 'demo mode' : 'nookara · hammi chat app')}${r('hammi.ca account', window.HammiAccount ? '<span id="acct-hammi">checking…</span>' : 'not available', '<a class="k black sm" href="/account/" target="_blank" rel="noopener">open</a>')}
    ${r('servers', `${insts.reduce((n, c) => n + c.servers.length, 0)} on ${insts.length} ${insts.length === 1 ? 'host' : 'hosts'}`)}${r('dm keys', esc({ ready: 'unlocked here', locked: 'locked here', none: 'not set up' }[S.demo ? 'ready' : HC?.status()] || '…'), '<button class="k black sm" data-act="openkeys">manage</button>')}</div>
    <div class="adanger"><div><b>sign out</b><small>Forget your sign-in on this device.</small></div><button class="k orange sm" data-act="setout">sign out</button></div>`;
  if (window.HammiAccount && !S.demo) hammiMe().then(m => { const el = $('acct-hammi'); if (el) el.textContent = m?.username ? `@${m.username}` : 'not signed in'; }, () => {});
  else if (S.demo) { const el = $('acct-hammi'); if (el) el.textContent = 'demo'; }
}
function drawProfPreview() {
  const el = $('pf-preview'); if (!el || !prof.base) return;
  const name = $('pf-name').value.trim() || S.me || '?', col = prof.color || '';
  const pick = t => prof.media[t] === 'remove' ? '' : prof.media[t]?.preview || absUrl(prof.base?.[t]);
  const pf = pick('pfp'), bn = pick('banner');
  el.innerHTML = `<small class="ppk">preview</small><div class="dmp"><div class="dmpban"${col ? ` style="background:${col}"` : ''}>${bn ? `<img src="${esc(bn)}" alt="">` : ''}</div><div class="dmpav">${avHtml({ pfp_url: pf || '' }, name)}<span class="led dot on"></span></div>
    <div class="dmpb"><div class="dmpn nk-play">${nameHtml(null, name, col, lookOf(prof.look || {}))}</div><div class="dmph">${esc(S.me || '')}${$('pf-pronouns').value.trim() ? ` · ${esc($('pf-pronouns').value.trim())}` : ''}</div>
    ${$('pf-custom').value.trim() ? `<div class="pcbubble">${esc($('pf-custom').value.trim())}</div>` : ''}${$('pf-bio').value.trim() ? `<h5>about me</h5><div class="dmpbio">${fmt($('pf-bio').value.slice(0, 600), [], null)}</div>` : ''}<h5>status</h5><div>${esc({ online: 'online', idle: 'idle', dnd: 'do not disturb', invisible: 'invisible' }[prof.status] || 'online')}</div></div></div>`;
}
// install as an app
let installEvt = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; if (S.page === 'install') drawInstall(); });
function drawInstall() {
  const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  $('set-install').hidden = !!standalone || !installEvt;
  $('install-note').textContent = standalone ? 'You are using the installed app.' : installEvt ? '' : /iPhone|iPad/.test(navigator.userAgent) ? 'On iPhone and iPad: press Share, then "Add to Home Screen".' : 'Your browser can install it from its menu ("Install Hammi Chat" or "Add to Home screen"). The button shows here when the browser offers it.';
}
// the service worker: works offline (the app shell) and shows push notifications
const swReady = ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) ? navigator.serviceWorker.register('sw.js', { scope: './' }).catch(() => null) : Promise.resolve(null);
const b64Bytes = b => { const s = atob((b + '='.repeat((4 - b.length % 4) % 4)).replace(/-/g, '+').replace(/_/g, '/')); return Uint8Array.from(s, c => c.charCodeAt(0)); };
async function setPush(on) {
  const reg = await swReady;
  if (!reg || !('PushManager' in window)) throw new Error("this browser can't do push notifications");
  if (on) {
    if ((await Notification.requestPermission()) !== 'granted') throw new Error('notifications are blocked for hammi.ca in your browser');
    if (S.demo) return;
    const { publicKey } = await nk('/push/vapid');
    let sub = await reg.pushManager.getSubscription();
    if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64Bytes(publicKey) });
    await nk('/push/subscribe', { method: 'POST', body: JSON.stringify({ subscription: sub.toJSON() }) });
  } else {
    const sub = await reg.pushManager.getSubscription();
    if (sub) { if (!S.demo) await nk('/push/unsubscribe', { method: 'POST', body: JSON.stringify({ endpoint: sub.endpoint }) }).catch(() => {}); await sub.unsubscribe(); }
  }
}
function drawPushNote(t) { const el = $('push-note'); if (el) el.textContent = t ?? (SET.push ? 'On for this device. Nookara sends the notification, so it works with Hammi Chat closed.' : ''); }

// ── slash commands: a list above the message box while you type /… (Hammi Chat's own and the bots') ──
const OWN_CMDS = [['help', '', 'all commands'], ['dm', 'name [text]', 'message someone'], ['friend', 'name', 'send a friend request'], ['friends', '', 'your friends and requests'], ['poll', 'question|a|b', 'make a poll'], ['search', 'words', 'search this server'], ['pins', '', 'pinned messages here'], ['commands', '', "the bots' commands here"], ['post', '', 'start a forum post'], ['me', 'action', 'say something in third person'], ['shrug', '[text]', '¯\\_(ツ)_/¯'], ['tag', '[off]', "wear this server's tag"], ['add', 'address', 'add an Ember server'], ['join', 'invite link', 'join a server from an invite'], ['remove', 'address', 'remove a server from your list'], ['reload', '', 'reload this channel'], ['unlock', '', 'read your encrypted DMs here'], ['lock', '', 'forget your DM keys here'], ['logout', '', 'sign out on this device']];
const SC = { list: [], sel: 0, open: false, cmds: null };
function slashItems(q) {
  const v = S.view, out = [];
  if (v.kind === 'channel' && !v.dm) {
    const k = skey(v.origin, v.sid);
    if (!S.cmds[k] && !SC.loading) { SC.loading = true; loadCmds(v).catch(() => null).finally(() => { SC.loading = false; drawSlash(); }); }
    const cmds = S.cmds[k];
    if (cmds) for (const x of flatCmds(cmds)) { const bot = cmds.bots.find(b => b.id === x.c.bot); out.push({ name: x.name, args: x.options.map(o => (o.required ? o.name : `[${o.name}]`)).join(' '), desc: x.description || '', src: bot?.username || 'bot', av: avHtml(bot || {}, bot?.username || 'bot', 'xs', v.origin), bot: x, cmds }); }
  }
  for (const [name, args, desc] of OWN_CMDS) out.push({ name, args, desc, src: 'hammi chat', av: `<span class="av xs scav">${ic('terminal', 12)}</span>` });
  const ql = q.toLowerCase();
  return out.filter(x => x.name.toLowerCase().startsWith(ql) || (ql.length > 1 && x.name.toLowerCase().includes(ql))).slice(0, 40);
}
// :name autocomplete: the word before the caret, after a colon, two letters or more
const emoScore = (n, q) => { n = n.toLowerCase().replace(/ /g, '_'); return n === q ? 0 : n.startsWith(q) ? 1 : new RegExp('(^|_)' + q.replace(/[^\w]/g, '')).test(n) ? 2 : 3; };
function emoItems(q) {
  const ql = q.toLowerCase(), out = [], seen = new Set();
  const add = (e, name, src, url) => { if (seen.has(e) || out.length >= 40) return; seen.add(e); out.push({ emo: e, name, src, url }); };
  const score = n => emoScore(n, ql);
  const custom = (S.emojiSets || []).flatMap(set => set.emojis.filter(e => e.name.toLowerCase().includes(ql)).map(e => ({ e: `<${e.animated ? 'a' : ''}:${e.name}:${e.eid}>`, n: e.name, src: set.name, url: e.url })));
  const uni = [];
  for (const [, , , list] of window.EMOJI || []) for (const [c, n] of list) { const k = String(n || '').replace(/ /g, '_').toLowerCase(); if (k.includes(ql)) uni.push({ e: c, n: k, src: 'emoji' }); }
  for (const x of [...custom, ...uni].sort((a, b) => score(a.n.toLowerCase()) - score(b.n.toLowerCase()) || a.n.length - b.n.length)) add(x.e, x.n, x.src, x.url);
  return out.slice(0, 12);
}
function drawSlash() {
  const pop = $('slashpop'), caret = input.selectionStart ?? input.value.length;
  const m = /^\/([\w-]*(?: [\w-]+)?)$/.exec(input.value), em = !m && /(?:^|[\s(]):([\w+-]{2,32})$/.exec(input.value.slice(0, caret));
  if (!(m || em) || isPlace() || input !== document.activeElement && !SC.open) { pop.hidden = true; SC.open = false; return; }
  if (em) {
    SC.kind = 'emo'; SC.q = em[1]; SC.list = emoItems(em[1]); SC.sel = Math.min(SC.sel, Math.max(0, SC.list.length - 1));
    if (!SC.list.length) { pop.hidden = true; SC.open = false; return; }
    SC.open = true; pop.hidden = false;
    pop.innerHTML = `<h6>emoji matching :${esc(em[1])}</h6>` + SC.list.map((x, i) => `<button type="button" class="sci emo${i === SC.sel ? ' on' : ''}" data-sci="${i}"><span class="sce">${x.url ? `<img src="${esc(x.url)}" alt="" referrerpolicy="no-referrer">` : emoHtml(x.emo, S.view.origin, '')}</span><span class="scn">:${esc(x.name)}:</span><span class="scd">${x.src === 'emoji' ? '' : esc(x.src)}</span></button>`).join('');
    pop.querySelector('.sci.on')?.scrollIntoView({ block: 'nearest' });
    return;
  }
  SC.kind = 'cmd';
  SC.list = slashItems(m[1]); SC.sel = Math.min(SC.sel, Math.max(0, SC.list.length - 1));
  if (!SC.list.length) { pop.hidden = true; SC.open = false; return; }
  SC.open = true; pop.hidden = false;
  let lastSrc = null;
  pop.innerHTML = SC.list.map((x, i) => { const head = x.src !== lastSrc ? `<h6>${esc(x.src)}</h6>` : ''; lastSrc = x.src; return `${head}<button type="button" class="sci${i === SC.sel ? ' on' : ''}" data-sci="${i}">${x.av}<span class="scn">/${esc(x.name)}</span>${x.args ? `<span class="sca">${x.args.split(' ').map(a => `<i${a.startsWith('[') ? '' : ' class="req"'}>${esc(a)}</i>`).join('')}</span>` : ''}<span class="scd">${esc(x.desc)}</span></button>`; }).join('') + (SC.loading ? '<div class="scload">loading bot commands…</div>' : '');
  pop.querySelector('.sci.on')?.scrollIntoView({ block: 'nearest' });
}
function pickSlash(i, run) {
  const x = SC.list[i]; if (!x) return;
  $('slashpop').hidden = true; SC.open = false;
  if (SC.kind === 'emo') {
    const caret = input.selectionStart ?? input.value.length, a = caret - SC.q.length - 1, ins = x.emo + ' ';
    input.value = input.value.slice(0, a) + ins + input.value.slice(caret); input.selectionStart = input.selectionEnd = a + ins.length;
    useEmo(x.emo); autosize(); input.focus(); mdSync(); return;
  }
  if (x.bot && x.bot.options.length && run) { input.value = ''; autosize(); openCmdForm(x.bot, {}, x.cmds); return; }
  input.value = `/${x.name}${x.args || !run ? ' ' : ''}`; autosize(); input.focus();
  if (run && !x.args) $('prompt').requestSubmit();
}
input.addEventListener('input', () => { SC.sel = 0; drawSlash(); });
input.addEventListener('click', () => { if (SC.open && SC.kind === 'emo') drawSlash(); });
input.addEventListener('blur', () => setTimeout(() => { if (document.activeElement !== input) { $('slashpop').hidden = true; SC.open = false; } }, 150));
$('prompt').addEventListener('keydown', e => {
  if (!SC.open || e.target !== input) return;
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); e.stopImmediatePropagation(); SC.sel = (SC.sel + (e.key === 'ArrowDown' ? 1 : -1) + SC.list.length) % SC.list.length; drawSlash(); }
  else if (e.key === 'Tab' || (e.key === 'Enter' && !e.shiftKey)) { e.preventDefault(); e.stopImmediatePropagation(); pickSlash(SC.sel, e.key === 'Enter'); }
  else if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); $('slashpop').hidden = true; SC.open = false; }
}, true);
$('slashpop').addEventListener('mousedown', e => { const b = e.target.closest('[data-sci]'); if (b) { e.preventDefault(); pickSlash(Number(b.dataset.sci), true); } });

// live markdown in the message box: a copy of the text with the formatting drawn, under a see-through textarea.
// Nothing in it may change letter widths (no weight or size changes), or the caret would drift.
const mdm = $('mdm');
function mdHtml(t) {
  let s = esc(t);
  const mk = x => `<span class="mk">${x}</span>`;
  s = s.replace(/```([\s\S]*?)(```|$)/g, (a, b, c) => `<span class="mdc">${mk('```')}${b}${c ? mk(c) : ''}</span>`);
  s = s.split(/(<span class="mdc">[\s\S]*?<\/span><\/span>|<span class="mdc">[\s\S]*$)/).map(part => part.startsWith('<span class="mdc">') ? part : part
    .replace(/`([^`\n]+)`/g, (a, b) => `<span class="mdc">${mk('`')}${b}${mk('`')}</span>`)
    .replace(/^(&gt; )(.*)$/gm, (a, b, c) => `<span class="mdq">${mk(b)}${c}</span>`)
    .replace(/^(#{1,3} )(.*)$/gm, (a, b, c) => `<span class="mdb mdh">${mk(b)}${c}</span>`)
    .replace(/\*\*([^*\n]+?)\*\*/g, (a, b) => `<span class="mdb">${mk('**')}${b}${mk('**')}</span>`)
    .replace(/__([^_\n]+?)__/g, (a, b) => `<span class="mdu">${mk('__')}${b}${mk('__')}</span>`)
    .replace(/(^|[^*\w])\*([^*\s][^*\n]*?)\*(?!\*)/g, (a, p, b) => `${p}<span class="mdi">${mk('*')}${b}${mk('*')}</span>`)
    .replace(/(^|[^_\w])_([^_\s][^_\n]*?)_(?![_\w])/g, (a, p, b) => `${p}<span class="mdi">${mk('_')}${b}${mk('_')}</span>`)
    .replace(/~~([^~\n]+?)~~/g, (a, b) => `<span class="mds">${mk('~~')}${b}${mk('~~')}</span>`)
    .replace(/\|\|([^|\n]+?)\|\|/g, (a, b) => `<span class="mdp">${mk('||')}${b}${mk('||')}</span>`)
    .replace(/&lt;a?:\w{1,32}:e[0-9a-f]{10}&gt;/g, a => mk(a))
    .replace(/(^|\s)(@[\w.-]{1,64})/g, (a, p, b) => `${p}<span class="mdn">${b}</span>`)
    .replace(/https?:\/\/[^\s<]+/g, a => `<span class="mdl">${a}</span>`)).join('');
  return s + '\u200b\n';
}
function mdSync() {
  const on = !!SET.mdprev && /[*_~`|>#@:]|https?:/.test(input.value);
  $('edw').classList.toggle('md', on);
  if (!on) { if (mdm.innerHTML) mdm.innerHTML = ''; return; }
  mdm.innerHTML = mdHtml(input.value); mdm.scrollTop = input.scrollTop;
}
input.addEventListener('input', mdSync);
input.addEventListener('scroll', () => { mdm.scrollTop = input.scrollTop; });
new MutationObserver(mdSync).observe(input, { attributes: true, attributeFilter: ['style'] });
document.addEventListener('hc-input-set', mdSync);
setInterval(() => { const k = SET.mdprev + '|' + input.value; if (mdm.dataset.v !== k) { mdm.dataset.v = k; mdSync(); } }, 400);

// "I'm here": while you actually use Hammi Chat, Nookara keeps push quiet on your other devices (phone etc.).
// Nookara holds that for ten minutes after the last chat_active, so after 10 min without input your phone gets them again.
// At most one frame every 30 s, and only when the tab is visible and focused (a tab in the background is not you).
let lastActive = 0;
function noteActive() {
  if (S.demo || document.visibilityState !== 'visible' || !document.hasFocus() || Date.now() - lastActive < 30000) return;
  if (S.home.ws?.readyState !== 1) return;
  try { S.home.ws.send('{"type":"chat_active"}'); lastActive = Date.now(); } catch { /* socket gone */ }
}
['pointerdown', 'pointermove', 'keydown', 'input', 'wheel', 'touchstart'].forEach(t => addEventListener(t, noteActive, { passive: true, capture: true }));
addEventListener('focus', noteActive);

// /notify asks for notification permission (it has to come from a key press or click)
const _command = command;
command = async raw => { if (/^\/notify\b/i.test(raw)) { if ('Notification' in window) { const p = await Notification.requestPermission(); SET.notify = p === 'granted'; applySettings(); sys('notifications: ' + p); } return; } return _command(raw); };

render();
if (/[?&]demo\b/.test(location.search)) startDemo();
else if (S.token) start();
else tokenFromHammi().then(ok => (ok ? start() : showLogin()), () => showLogin());
})();
