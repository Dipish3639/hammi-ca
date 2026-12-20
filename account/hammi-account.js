/* hammi.ca accounts, shared by the account page, the hub and Hammi Chat.
 * The session is an HttpOnly cookie on .hammi.ca set by https://accounts.hammi.ca; this file only asks that server.
 * Nookara sign-in uses the Hammi Chat Nookara app (its tokens only work from https://hammi.ca). */
(() => {
  'use strict';
  const NOOKARA = 'https://nookara.cc';
  const APP_ID = 'app_8df4644bb50d66f71773';
  let API = 'https://accounts.hammi.ca';
  try {
    const q = new URLSearchParams(location.search).get('accounts');
    if (q && /^(localhost|127\.0\.0\.1)$/.test(location.hostname)) API = q.replace(/\/+$/, '');
  } catch (e) { /* fine */ }
  // hammi XP lives on the saves server (earned by really using hammi.ca apps, see /pets/ping.js)
  let SAVES = 'https://saves.hammi.ca';
  try {
    const q = new URLSearchParams(location.search).get('saves');
    if (q && /^(localhost|127\.0\.0\.1)$/.test(location.hostname)) SAVES = q.replace(/\/+$/, '');
  } catch (e) { /* fine */ }
  const getXp = (route, creds) => fetch(SAVES + route, { credentials: creds ? 'include' : 'omit', cache: 'no-store' }).then(r => r.ok ? r.json() : Promise.reject(Object.assign(new Error('xp'), { status: r.status })));
  // level n starts at 25*(n-1)^2 total
  const xpLevel = (t) => { const l = Math.floor(Math.sqrt(Math.max(0, t) / 25)) + 1; return { level: l, from: 25 * (l - 1) * (l - 1), to: 25 * l * l }; };

  async function call(method, route, body) {
    let r;
    try {
      r = await fetch(API + route, { method, credentials: 'include', cache: 'no-store', headers: body ? { 'Content-Type': 'application/json' } : {}, body: body ? JSON.stringify(body) : undefined });
    } catch (e) { throw Object.assign(new Error('offline'), { offline: true }); }
    let d = {}; try { d = await r.json(); } catch (e) { /* empty */ }
    if (!r.ok) throw Object.assign(new Error(d.error || 'offline'), { status: r.status });
    return d;
  }

  let meCache = null;
  const me = (fresh) => (!fresh && meCache) || (meCache = call('GET', '/api/me').then(d => { syncPrefs(d.account); return d; }).catch(e => { meCache = null; throw e; }));

  // ---- avatars: a small key with a printed mark, in the colour the person picked (nothing is uploaded) ----
  const KEYS = {
    orange: ['#ff6326', '#e5470f', '#fff'], blue: ['#4aa6ff', '#1f7fe0', '#fff'], yellow: ['#ffd23f', '#e8ad00', '#2b2b2a'],
    green: ['#3dc27c', '#1d9657', '#fff'], red: ['#f04a3f', '#c4271f', '#fff'], purple: ['#9d84ff', '#6c4fe0', '#fff'],
    grey: ['#f1f0ed', '#d0cfcb', '#2b2b2a'], black: ['#2d2d2d', '#161616', '#eaeae6'],
    // owner only
    ink: ['#1a1a1a', '#050505', '#ff5a1f'], hazard: ['#ff5a1f', '#161616', '#fff'],
  };
  const MARKS = {
    dot: '<circle cx="50" cy="50" r="17" fill="currentColor"/>',
    ring: '<circle cx="50" cy="50" r="19" fill="none" stroke="currentColor" stroke-width="7"/>',
    bars: '<rect x="27" y="30" width="9" height="40" rx="4.5" fill="currentColor"/><rect x="45.5" y="22" width="9" height="56" rx="4.5" fill="currentColor"/><rect x="64" y="36" width="9" height="28" rx="4.5" fill="currentColor"/>',
    cross: '<path d="M50 26v48M26 50h48" stroke="currentColor" stroke-width="8" stroke-linecap="round"/>',
    pill: '<rect x="25" y="24" width="14" height="52" rx="7" fill="none" stroke="currentColor" stroke-width="5"/><rect x="61" y="24" width="14" height="52" rx="7" fill="none" stroke="currentColor" stroke-width="5"/><circle cx="50" cy="50" r="6" fill="currentColor"/>',
    grid: '<rect x="28" y="28" width="18" height="18" rx="3" fill="currentColor"/><rect x="54" y="28" width="18" height="18" rx="3" fill="currentColor" opacity=".45"/><rect x="28" y="54" width="18" height="18" rx="3" fill="currentColor" opacity=".45"/><rect x="54" y="54" width="18" height="18" rx="3" fill="currentColor"/>',
    wave: '<path d="M22 50c7-14 14-14 21 0s14 14 21 0 14-14 14 0" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round"/>',
    // owner only: the hammi.ca logo, and a light that breathes
    logo: '<rect x="22" y="20" width="15" height="60" rx="7.5" fill="none" stroke="currentColor" stroke-width="5"/><rect x="63" y="20" width="15" height="60" rx="7.5" fill="none" stroke="currentColor" stroke-width="5"/><circle cx="50" cy="50" r="8" fill="#ff5a1f" stroke="currentColor" stroke-width="2.5"/>',
    live: '<circle cx="50" cy="50" r="24" fill="none" stroke="currentColor" stroke-width="3" opacity=".35"/><circle class="hav-live" cx="50" cy="50" r="13" fill="currentColor"/>',
  };
  const initials = n => { const w = String(n || '?').trim().split(/\s+/).filter(Boolean); return ((w.length > 1 ? w[0][0] + w[1][0] : (w[0] || '?').slice(0, 2)) || '?').toUpperCase(); };
  let styled = false;
  function avatar(p, size = 40) {
    if (!styled) {
      styled = true;
      const s = document.createElement('style');
      s.textContent = '.hav{position:relative;display:inline-grid;place-items:center;flex:none;border-radius:22%;overflow:hidden;box-shadow:inset 0 1px 0 rgba(255,255,255,.3),inset 0 -2px 1px rgba(0,0,0,.25),0 1px 0 rgba(0,0,0,.45),0 4px 8px -3px rgba(0,0,0,.4)}.hav svg{width:100%;height:100%;display:block}.hav b{font:500 calc(var(--hs)*.38)/1 Inter,"Helvetica Neue",Arial,sans-serif;letter-spacing:-.02em}.hav.hz{background:repeating-linear-gradient(135deg,#ff5a1f 0 calc(var(--hs)*.16),#161616 0 calc(var(--hs)*.32))!important}.hav.hz svg,.hav.hz b{filter:drop-shadow(0 1px 1px rgba(0,0,0,.7))}.hav.ik{box-shadow:inset 0 0 0 1px rgba(255,90,31,.55),inset 0 1px 0 rgba(255,255,255,.12),0 1px 0 rgba(0,0,0,.45),0 4px 8px -3px rgba(0,0,0,.4)}.hav-live{transform-origin:50px 50px;animation:havlive 2.6s ease-in-out infinite}@keyframes havlive{50%{opacity:.35;transform:scale(.8)}}@media (prefers-reduced-motion:reduce){.hav-live{animation:none}}';
      document.head.appendChild(s);
    }
    const pr = (p && (p.profile || p)) || {};
    const [c1, c2, ink] = KEYS[pr.color] || KEYS.orange;
    const el = document.createElement('span');
    el.className = 'hav' + (pr.color === 'hazard' ? ' hz' : pr.color === 'ink' ? ' ik' : ''); el.setAttribute('aria-hidden', 'true');
    el.style.cssText = `--hs:${size}px;width:${size}px;height:${size}px;background:linear-gradient(180deg,${c1},${c2});color:${ink}`;
    const mark = MARKS[pr.mark];
    if (mark) el.innerHTML = `<svg viewBox="0 0 100 100">${mark}</svg>`;
    else { const b = document.createElement('b'); b.textContent = initials(p && p.display); el.appendChild(b); }
    return el;
  }

  // ---- your light/dark and accent follow you to every device while you're signed in ----
  const lsGet = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const lsSet = (k, v) => { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { /* private mode */ } };
  const localPrefs = () => ({ theme: lsGet('hammi-theme') || 'auto', accent: lsGet('hammi-accent') || 'orange' });
  function applyPrefs(q) {
    lsSet('hammi-theme', q.theme === 'auto' ? null : q.theme); lsSet('hammi-accent', q.accent === 'orange' ? null : q.accent);
    const root = document.documentElement;
    if (q.theme === 'auto') delete root.dataset.theme; else root.dataset.theme = q.theme;
    root.classList.toggle('accent-blue', q.accent === 'blue');
    document.querySelectorAll('[data-set]').forEach(g => g.querySelectorAll('.sk').forEach(el => {
      const b = el.querySelector('button'), led = el.querySelector('.led');
      if (b && led) led.classList.toggle('on', b.dataset.v === q[g.dataset.set]);
    }));
  }
  let signedIn = false;
  function syncPrefs(a) {
    signedIn = !!a;
    const q = a && a.profile && a.profile.prefs;
    if (!q) return;
    const l = localPrefs();
    if (l.theme !== q.theme || l.accent !== q.accent) applyPrefs(q);
  }
  // the settings sheet on each page saves to localStorage; when signed in, save it to the account too
  document.addEventListener('click', e => {
    if (!signedIn || !e.target.closest('#sheet [data-set] button')) return;
    setTimeout(() => call('POST', '/api/profile', { prefs: localPrefs() }).catch(() => {}), 0);
  });

  // The Nookara pop-up, done in this page: gives back a Nookara token for the Hammi Chat app.
  async function nookaraPopup(onStep) {
    const step = t => { try { onStep && onStep(t); } catch (e) { /* fine */ } };
    const win = window.open('about:blank', 'nookara-signin', 'popup=yes,width=480,height=680');
    try {
      step('asking Nookara for a sign-in code');
      const r = await fetch(NOOKARA + '/auth/ext-code', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ app_id: APP_ID }) });
      const d = await r.json().catch(() => ({}));
      if (!r.ok || !d.code) throw new Error(d.error || 'nookara_unreachable');
      const url = `${NOOKARA}/login?code=${encodeURIComponent(d.code)}`;
      if (!win || win.closed) throw Object.assign(new Error('popup_blocked'), { url });
      win.location.href = url;
      step('approve hammi.ca in the Nookara window');
      const grant = await new Promise((resolve, reject) => {
        let done = false;
        const finish = (fn, v) => { if (done) return; done = true; removeEventListener('message', onMsg); clearInterval(poll); fn(v); };
        const onMsg = ev => {
          if (ev.origin !== NOOKARA || !ev.data || typeof ev.data !== 'object') return;
          if (ev.data.type === 'nookara_app_grant' && ev.data.grant && (!ev.data.code || ev.data.code === d.code)) finish(resolve, ev.data.grant);
          if (ev.data.type === 'nookara_app_declined' || ev.data.error === 'declined') finish(reject, new Error('declined'));
        };
        addEventListener('message', onMsg);
        const poll = setInterval(() => { if (win.closed) setTimeout(() => finish(reject, new Error('declined')), 800); }, 1000);
      });
      step('checking with Nookara');
      const x = await fetch(NOOKARA + '/auth/ext-code/exchange', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ code: d.code, grant }) });
      const t = await x.json().catch(() => ({}));
      if (!x.ok || !t.token) throw new Error(t.error || 'login_failed');
      return t.token;
    } catch (e) { try { win && win.close(); } catch (er) { /* gone */ } throw e; }
  }

  const done = d => { meCache = Promise.resolve({ ...(d || {}), account: d ? d.account : null }); return d; };
  window.HammiAccount = {
    API, call, me,
    signup: (body) => call('POST', '/api/signup', body).then(done),
    login: (username, password) => call('POST', '/api/login', { username, password }).then(done),
    logout: () => call('POST', '/api/logout', {}).then(done),
    signinNookara: (token) => call('POST', '/api/nookara/signin', { token }).then(done),
    linkNookara: (token) => call('POST', '/api/nookara/link', { token }).then(done),
    // for Hammi Chat: the Nookara token kept with this hammi.ca account (null when none)
    chatToken: () => call('POST', '/api/nookara/token', {}).catch(() => null),
    forgetChatToken: () => call('POST', '/api/nookara/forget', {}).catch(() => null),
    nookaraPopup, avatar,
    profile: (fields) => call('POST', '/api/profile', fields).then(done),
    publicProfile: (username) => call('GET', '/api/u/' + encodeURIComponent(username)).then(d => d.profile),
    // hammi XP: xp() is yours ({total, level, next, today}); publicXp(name) is anyone's ({total, level})
    xp: () => getXp('/api/xp', true),
    publicXp: (username) => getXp('/api/xp/u/' + encodeURIComponent(username), false),
    xpLevel,
  };
})();
