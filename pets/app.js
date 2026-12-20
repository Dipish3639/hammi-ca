/* HP-1 Hammi Pets: the page. Keys, meters, the little game, and keeping the pet on your hammi.ca account. */
(() => {
  'use strict';
  const C = window.HammiPetCore;
  const $ = (q) => document.querySelector(q);
  const root = document.documentElement;

  /* ---------- theme key (shared with the rest of hammi.ca) ---------- */
  const themes = ['auto', 'light', 'dark'];
  const applyTheme = (t) => { if (t === 'light' || t === 'dark') root.dataset.theme = t; else delete root.dataset.theme; $('#theme-val').textContent = t; };
  let theme = (() => { try { return localStorage.getItem('hammi-theme') || 'auto'; } catch (e) { return 'auto'; } })();
  applyTheme(theme);
  $('#theme-key').addEventListener('click', () => {
    theme = themes[(themes.indexOf(theme) + 1) % 3];
    try { localStorage.setItem('hammi-theme', theme); } catch (e) { /* fine */ }
    applyTheme(theme); draw();
  });

  /* ---------- state ---------- */
  let s = C.load();
  const sc = C.screen($('#cv'));
  let frame = 0, x = C.W / 2, target = C.W / 2, pause = 0, anim = null, msgTimer = 0, game = null;

  function msg(t, keep) {
    $('#d-msg').textContent = t || '';
    clearTimeout(msgTimer);
    if (t && !keep) msgTimer = setTimeout(() => { $('#d-msg').textContent = idleLine(); }, 4200);
  }
  function idleLine() {
    if (!s) return 'take the egg to start';
    const st = C.status(s);
    if (st.stage === 0) return 'the egg is warm. go use the site';
    if (s.asleep) return s.auto ? 'it fell asleep on its own' : 'sleeping';
    if (st.faded) return 'it thought you left';
    if (st.needs.includes('hungry')) return 'it looks at you, then at the food';
    if (st.needs.includes('dusty')) return 'it is sitting in dust';
    if (st.needs.includes('tired')) return 'it can barely keep its eyes open';
    return { happy: 'it is having a good day', fine: 'it is doing fine', meh: 'it could use some attention', sad: 'it is sad' }[st.mood];
  }

  function stamp() { s.at = Date.now(); C.save(s); cloud.push(); }
  function careXp(n) {
    const d = C.dayKey(Date.now());
    if (s.care.day !== d) s.care = { day: d, xp: 0 };
    const add = Math.max(0, Math.min(n, 12 - s.care.xp));
    s.care.xp += add; s.xp += add;
  }

  // bring the pet up to now, and take in what you did on the site
  function refresh(quiet) {
    if (!s) return;
    const before = C.stageOf(s.xp);
    C.tick(s);
    const got = C.absorb(s, Date.now(), !cloud.xpOn);
    const fromAcct = cloud.xpOn ? C.absorbAccount(s, cloud.xpTotal) : 0;
    const after = C.stageOf(s.xp);
    if (after !== before) {
      if (before === 0) { s.t = Date.now(); s.hatched = Date.now(); }
      anim = { kind: 'shake', until: Date.now() + 1600 };
      msg(before === 0 ? s.name + ' hatched' : s.name + ' grew into ' + (after === 4 ? 'an ' : 'a ') + C.STAGES[after].name);
      s.at = Date.now();
    } else if ((fromAcct || (!cloud.xpOn && got.length)) && !quiet) {
      const xp = fromAcct || got.reduce((a, g) => a + g.xp, 0);
      msg('+' + xp + ' xp' + (got.length ? ' from ' + [...new Set(got.map((g) => g.name))].slice(0, 3).join(', ') : ' from your hammi XP'));
    }
    C.save(s);
    if (got.length || fromAcct || after !== before) cloud.push();
  }

  /* ---------- drawing ---------- */
  function draw() {
    sc.clear();
    if (!s) {
      C.drawPet(sc, { s: C.create('', Date.now()), st: { stage: 0, mood: 'egg', needs: [] }, frame, x: C.W / 2 });
      sc.render(); return;
    }
    const st = C.status(s);
    const a = { s, st, frame, x: Math.round(x), look: 0, walking: Math.round(x) !== target && !pause };
    const now = Date.now();
    if (anim && now > anim.until) { if (anim.done) anim.done(); anim = null; }
    if (anim) {
      if (anim.kind === 'shake') a.shake = true;
      if (anim.kind === 'eat') {
        const left = anim.until - now, bite = Math.floor((2400 - left) / 600);
        a.mouthOpen = frame % 2 === 0;
        const w = [0, 9, 13, 17, 17][C.stageOf(s.xp)], fx = Math.round(x) - Math.ceil(w / 2) - 5;
        const piece = [[0, 0], [1, 0], [2, 0], [0, -1], [1, -1], [2, -1], [1, -2]].slice(0, Math.max(0, 7 - bite * 2));
        for (const [dx, dy] of piece) sc.px(fx + dx, C.FLOOR + dy, 2);
      }
      if (anim.kind === 'wipe') {
        const p = 1 - (anim.until - now) / 1800, wx = Math.round(p * (C.W + 2)) - 1;
        a.wipe = wx;
        for (let y = 1; y <= C.FLOOR + 1; y++) sc.px(wx, y, 2);
      }
      if (anim.kind === 'look') a.look = anim.dir, a.play = true;
    }
    if (game && !anim) a.play = true;
    a.blink = !s.asleep && frame % 23 === 0;
    C.drawPet(sc, a);
    if (game && game.phase === 'wait') { // a question mark over its head
      const qx = Math.round(x), qy = 1;
      [[0, 0], [1, 0], [2, 0], [2, 1], [1, 2], [1, 4]].forEach(([dx, dy]) => sc.px(qx - 1 + dx, qy + dy, 2));
    }
    sc.render({ faded: st.faded });
  }

  function step() {
    frame++;
    if (s && C.stageOf(s.xp) > 0 && !s.asleep && !anim && !game) {
      if (pause > 0) pause--;
      else if (Math.round(x) === target) { pause = 4 + Math.floor(Math.random() * 14); target = 12 + Math.floor(Math.random() * (C.W - 24)); }
      else if (frame % 2 === 0) x += Math.sign(target - x);
    }
    if (game) x += Math.sign(C.W / 2 - x);
    draw();
  }

  /* ---------- side panel ---------- */
  const METERS = [['food', 'food'], ['mood', 'mood'], ['energy', 'energy'], ['clean', 'clean']];
  function panel() {
    const has = !!s, st = has ? C.status(s) : null, egg = !has || st.stage === 0;
    $('#adopt').hidden = has;
    $('#d-name').textContent = has ? s.name : 'no pet';
    $('#d-stage').textContent = has ? C.STAGES[st.stage].name : '';
    $('#d-led').classList.toggle('off', !has || (st && st.faded));
    const age = has ? Math.floor((Date.now() - (s.hatched || s.born)) / C.DAY) : 0;
    $('#d-age').textContent = !has ? '' : egg ? 'egg' : age === 0 ? 'born today' : age + (age === 1 ? ' day' : ' days');

    const m = $('#meters');
    if (!m.children.length) m.innerHTML = METERS.map(([k, n]) => `<div class="meter" data-k="${k}"><span class="lb">${n}</span><span class="segs">${'<i></i>'.repeat(10)}</span><span class="v mono">—</span></div>`).join('');
    for (const [k] of METERS) {
      const row = m.querySelector(`[data-k="${k}"]`), v = has && !egg ? Math.round(s[k]) : null;
      row.querySelectorAll('i').forEach((el, i) => { el.className = v != null && v > i * 10 + 2 ? (v < 25 ? 'lo' : 'on') : ''; });
      row.querySelector('.v').textContent = v == null ? '—' : v;
    }
    $('#m-mood').textContent = !has ? '—' : egg ? 'egg' : st.faded ? 'lonely' : st.mood;

    // growth ruler
    const xp = has ? Math.floor(s.xp) : 0, cur = has ? st.stage : -1;
    $('#g-xp').textContent = xp + ' xp';
    $('#stages').innerHTML = C.STAGES.map((t, i) => `<span class="${i < cur ? 'past' : i === cur ? 'now' : ''}"><b>${String(i).padStart(2, '0')}</b>${t.name}<small>${t.xp}</small></span>`).join('');
    const nx = C.STAGES[cur + 1];
    $('#g-next').textContent = !has ? 'Take the egg and it starts counting.' : !nx ? 'Fully grown. It keeps counting anyway.' : cur === 0 ? `Hatches at ${nx.xp} xp. Open any app on hammi.ca for a few minutes.` : `${nx.xp - xp} xp until it becomes ${/^[aeiou]/.test(nx.name) ? 'an' : 'a'} ${nx.name}.`;

    // what it noticed today, from this device and from the pet's own memory
    const today = C.dayKey(Date.now()), log = C.store.get(C.LOG, { days: {} }), d = (log.days || {})[today] || {};
    const rows = Object.entries(d).filter(([a]) => !['pets', 'hub', 'wall', 'race'].includes(a)).sort((p, q) => (q[1].m || 0) - (p[1].m || 0));
    $('#seen').innerHTML = rows.length ? rows.map(([a, v]) => {
      const info = C.appInfo(a), m = v.m || 0, xpd = m > 0 ? 10 + Math.min(30, m) : 0;
      return `<li><span class="g g-${info[0]}"></span><span class="n">${esc(info[1])}</span><span class="mono dim">${m ? m + ' min used' : 'opened'}</span><span class="mono xp">${xpd ? '+' + xpd : '0'}</span></li>`;
    }).join('') : '<li class="none">Nothing yet today on this device.</li>';

    // traits
    const g = has ? s.groups : {}, total = Math.max(1, (g.talk || 0) + (g.make || 0) + (g.play || 0)), tr = has ? C.traits(s) : [];
    const shownN = !has ? 0 : st.stage >= 4 ? 3 : st.stage >= 3 ? 2 : st.stage >= 2 ? 1 : 0;
    const DESC = { talk: ['talk & live', 'ear flaps', 'chat, guest book, Pixel Wall'], make: ['make', 'a knob on top', 'studio, plotter, tools'], play: ['play', 'feet and a tail', 'games and the crossword'] };
    $('#traits').innerHTML = ['talk', 'make', 'play'].map((k) => {
      const pct = Math.round(100 * (g[k] || 0) / total), on = tr.indexOf(k) > -1 && tr.indexOf(k) < shownN;
      return `<div class="trait ${on ? 'on' : ''}"><span class="led ${on ? 'on' : ''}"></span><span class="n">${DESC[k][0]}<small>${DESC[k][1]} · ${DESC[k][2]}</small></span><span class="bar"><i style="width:${has ? pct : 0}%"></i></span><span class="mono">${has ? pct : 0}%</span></div>`;
    }).join('');
    $('#t-top').textContent = tr[0] ? DESC[tr[0]][0] : '—';

    // sheet
    const when = (t) => t ? new Date(t).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }) : '—';
    $('#sh-id').textContent = has ? 'no.' + String(s.born % 10000).padStart(4, '0') : '';
    $('#sheet').innerHTML = !has ? '<dt>pet</dt><dd>none yet</dd>' : [
      ['name', esc(s.name)], ['egg taken', when(s.born)], ['hatched', s.hatched ? when(s.hatched) : 'not yet'],
      ['fed', s.count.fed + '×'], ['played', s.count.played + '× · ' + s.count.wins + ' right'], ['cleaned', s.count.cleaned + '×'],
      ['kept on', cloud.user ? '@' + esc(cloud.user) : 'this browser'],
      ['hammi xp', cloud.xpOn && cloud.xpTotal != null ? cloud.xpTotal + ' · level ' + cloud.xpLevel : cloud.user ? 'starting soon' : 'sign in to earn it'],
    ].map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('');
    $('#k-rename').disabled = !has; $('#k-release').disabled = !has;

    // keys
    const off = !has || egg;
    $('#k-feed').disabled = off || s.asleep; $('#k-play').disabled = off || s.asleep; $('#k-clean').disabled = off || s.asleep; $('#k-light').disabled = off;
    $('#lb-light').textContent = has && s.asleep ? 'wake' : 'sleep';
    $('#l-feed').classList.toggle('on', has && !egg && st.needs.includes('hungry'));
    $('#l-clean').classList.toggle('on', has && !egg && st.needs.includes('dusty'));
    $('#l-light').classList.toggle('on', has && !egg && (s.asleep || st.needs.includes('tired')));
    $('#l-play').classList.toggle('on', has && !egg && (st.mood === 'sad' || st.mood === 'meh'));
    $('#pad').hidden = !!game; $('#gpad').hidden = !game; $('#game').hidden = !game;
  }
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- keys ---------- */
  function touch() { s.lastActive = Date.now(); }
  $('#adopt-go').addEventListener('click', () => {
    const name = $('#adopt-name').value.trim() || 'pet';
    s = C.create(name); s.owner = cloud.user || null;
    if (cloud.xpOn) s.acct = cloud.xpTotal;
    refresh(true);
    stamp(); panel(); msg('you took the egg. it hatches once you use the site a little', true);
  });
  $('#adopt-name').addEventListener('keydown', (e) => { if (e.key === 'Enter') $('#adopt-go').click(); });

  $('#k-feed').addEventListener('click', () => {
    if (!s || anim) return;
    C.tick(s); touch();
    if (s.food >= 92) { s.mood = Math.max(0, s.mood - 2); msg('it is full and turns away'); stamp(); panel(); return; }
    s.food = Math.min(100, s.food + 28); s.mood = Math.min(100, s.mood + 3); s.count.fed++; careXp(2);
    anim = { kind: 'eat', until: Date.now() + 2400 }; msg('nom'); stamp(); panel();
  });
  $('#k-clean').addEventListener('click', () => {
    if (!s || anim) return;
    C.tick(s); touch();
    if (s.clean > 90) { msg('already clean'); return; }
    anim = { kind: 'wipe', until: Date.now() + 1800, done: () => { s.clean = 100; s.mood = Math.min(100, s.mood + 4); s.count.cleaned++; careXp(2); stamp(); panel(); } };
    msg('wiping');
  });
  $('#k-light').addEventListener('click', () => {
    if (!s || anim) return;
    C.tick(s); touch();
    if (s.asleep) {
      s.asleep = false;
      if (s.energy < 40) { s.mood = Math.max(0, s.mood - 5); msg('it woke up grumpy'); } else msg('good morning');
      s.auto = false;
    } else { s.asleep = true; s.auto = false; msg('lights off'); }
    stamp(); panel();
  });
  $('#k-play').addEventListener('click', () => {
    if (!s || anim || game) return;
    C.tick(s); touch();
    if (s.energy < 15) { msg('too tired to play'); return; }
    game = { round: 0, wins: 0, phase: 'wait' };
    $('#g-txt').textContent = 'which way will it look?'; $('#g-score').textContent = '0 / 5';
    msg('guess where it looks. five rounds', true); panel();
  });
  function guess(dir) {
    if (anim && anim.kind === 'look' && Date.now() >= anim.until - 150) { const d = anim.done; anim = null; if (d) d(); }
    if (!game || game.phase !== 'wait') return;
    const look = Math.random() < 0.5 ? -1 : 1, right = look === dir;
    game.phase = 'show'; game.round++; if (right) game.wins++;
    anim = { kind: 'look', dir: look, until: Date.now() + 1000, done: () => {
      if (game.round >= 5) return endGame();
      game.phase = 'wait'; $('#g-txt').textContent = 'which way will it look?';
    } };
    $('#g-txt').textContent = right ? 'right' : 'nope';
    $('#g-score').textContent = game.wins + ' / ' + game.round;
  }
  function endGame() {
    const w = game.wins; game = null;
    s.mood = Math.min(100, s.mood + 5 + w * 5); s.energy = Math.max(0, s.energy - 10); s.food = Math.max(0, s.food - 4);
    s.count.played++; s.count.wins += w; careXp(3);
    msg(w >= 4 ? w + ' of 5. it is thrilled' : w >= 2 ? w + ' of 5. it had fun' : w + ' of 5. it still liked it');
    stamp(); panel();
  }
  $('#g-l').addEventListener('click', () => guess(-1));
  $('#g-r').addEventListener('click', () => guess(1));
  addEventListener('keydown', (e) => {
    if (e.target.closest('input')) return;
    if (game && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) { e.preventDefault(); guess(e.key === 'ArrowLeft' ? -1 : 1); }
  });

  $('#k-rename').addEventListener('click', () => {
    if (!s) return;
    const n = prompt('New name', s.name);
    if (n == null || !n.trim()) return;
    s.name = n.trim().slice(0, 14); stamp(); panel();
  });
  $('#k-release').addEventListener('click', () => {
    if (!s) return;
    if (!confirm('Let ' + s.name + ' go? It is gone for good, here and on your account.')) return;
    C.store.set('hp1-pet-prev', s);
    s = null; try { localStorage.removeItem(C.KEY); } catch (e) { /* fine */ }
    cloud.release(); panel(); msg('it wandered off');
  });

  /* ---------- keeping the pet on your hammi.ca account (saves.hammi.ca, app "hp1") ---------- */
  let SAVES = 'https://saves.hammi.ca';
  try { const q = new URLSearchParams(location.search).get('saves'); if (q && /^(localhost|127\.0\.0\.1)$/.test(location.hostname)) SAVES = q.replace(/\/+$/, ''); } catch (e) { /* fine */ }
  const cloud = {
    user: null, ok: false, timer: 0, sent: 0, xpOn: !!C.store.get('hammi-xp', null), xpTotal: null, xpLevel: 1,
    async xp() {
      try {
        const r = await fetch(SAVES + '/api/xp', { credentials: 'include', cache: 'no-store' });
        if (!r.ok) { if (r.status === 401) this.xpOff(); return false; }
        const d = await r.json();
        if (typeof d.total !== 'number') return false;
        this.xpOn = true; this.xpTotal = d.total; this.xpLevel = d.level; return true;
      } catch (e) { return false; }
    },
    show(st) {
      const el = $('#d-sync');
      el.textContent = !this.user ? 'saved here' : !this.ok ? 'saved here · account soon' : st === 'saving' ? 'saving…' : st === 'off' ? 'offline · saved here' : 'saved · @' + this.user;
      el.classList.toggle('lit', !!this.user && this.ok && st === 'ok');
    },
    req(method, body, keep) {
      return fetch(SAVES + '/api/hp1/pet', {
        method, credentials: 'include', cache: 'no-store', keepalive: !!keep,
        headers: body ? { 'Content-Type': 'application/json' } : {}, body: body ? JSON.stringify(body) : undefined,
      }).then(async (r) => ({ r, d: await r.json().catch(() => ({})) }));
    },
    take(item) {
      if (!item || !item.data || !item.data.v) return false;
      if (s && s.xp > 0 && s.owner !== this.user) C.store.set('hp1-pet-prev', s);
      s = item.data; s.at = item.at; s.owner = this.user; this.sent = item.at;
      refresh(true); C.save(s); panel(); return true;
    },
    async start() {
      if (!window.HammiAccount) return;
      let a = null;
      try { a = (await HammiAccount.me()).account; } catch (e) { this.xpOff(); return; }
      if (!a) { this.xpOff(); this.show(); return; }
      this.user = a.username;
      const nm = $('#acct-name');
      nm.textContent = a.display.length > 12 ? a.display.slice(0, 11) + '…' : a.display;
      $('#acct').classList.add('on'); $('#acct').title = 'Signed in as @' + a.username + '. Your pet lives on your account.';
      $('#acct-led').classList.add('on');
      if (!(await this.xp())) this.xpOff();
      try {
        const { r, d } = await this.req('GET');
        if (!r.ok) { this.ok = false; this.show(); if (s) { refresh(); panel(); } return; }
        this.ok = true;
        const item = d.item;
        if (item && item.data && item.data.v) {
          // a pet already on the account wins over one this browser made for nobody
          if (!s || s.owner !== this.user || item.at > (s.at || 0)) this.take(item);
          else this.push();
        } else if (s) {
          if (item && s.owner === this.user && item.at >= (s.at || 0)) { s = null; try { localStorage.removeItem(C.KEY); } catch (e) { /* fine */ } panel(); } // let go on another device
          else { s.owner = this.user; s.at = Date.now(); C.save(s); this.push(); }
        }
        this.show('ok'); if (s) refresh(); panel();
      } catch (e) { this.show('off'); if (s) { refresh(); panel(); } }
    },
    push(now) {
      if (!this.user || !this.ok || !s || s.at === this.sent) return;
      clearTimeout(this.timer);
      const go = async () => {
        if (!s) return;
        const at = s.at; s.owner = this.user;
        this.show('saving');
        try {
          const { r, d } = await this.req('PUT', { at, data: s }, now);
          if (r.ok) this.sent = at;
          else if (r.status === 409) this.take(d.item);
          this.show(r.ok || r.status === 409 ? 'ok' : 'off');
        } catch (e) { this.show('off'); }
      };
      if (now) go(); else this.timer = setTimeout(go, 1500);
    },
    // not signed in (or no hammi XP yet): the pet grows from this browser's own log again
    xpOff() { if (!this.xpOn) return; this.xpOn = false; try { localStorage.removeItem('hammi-xp'); } catch (e) { /* fine */ } if (s) { refresh(); panel(); } },
    release() { if (this.user && this.ok) this.req('PUT', { at: Date.now(), data: null }).then(() => this.show('ok')).catch(() => this.show('off')); },
  };

  /* ---------- go ---------- */
  let back = false;
  if (s) { C.tick(s); back = C.status(s).faded; touch(); refresh(); }
  panel(); draw(); msg(back ? 'it thought you left. it is glad you are back' : idleLine(), !back);
  setInterval(step, 250);
  setInterval(() => { if (s) { refresh(); panel(); } }, 20e3);
  setInterval(() => { if (s && !document.hidden) { s.at = Date.now(); C.save(s); cloud.push(); } }, 5 * 60e3);
  addEventListener('storage', (e) => { if (e.key === C.LOG && s) { refresh(); panel(); } });
  addEventListener('hammi-xp', (e) => { cloud.xpOn = true; cloud.xpTotal = e.detail.total; cloud.xpLevel = e.detail.level; if (s) refresh(); panel(); });
  setInterval(async () => { if (cloud.user && !document.hidden && await cloud.xp() && s) { refresh(); panel(); } }, 120e3);
  addEventListener('pagehide', () => { if (s) { C.save(s); cloud.push(true); } });
  addEventListener('resize', draw);
  cloud.start();
})();
