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
  const me = (fresh) => (!fresh && meCache) || (meCache = call('GET', '/api/me').catch(e => { meCache = null; throw e; }));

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
    nookaraPopup,
  };
})();
