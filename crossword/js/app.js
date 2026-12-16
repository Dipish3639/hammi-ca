// CW-1 crossword. Builds the puzzle, draws the grid, handles typing, checking and saving.
(function () {
  const $ = s => document.querySelector(s);
  const touch = matchMedia('(pointer: coarse)').matches;
  const landscape = () => matchMedia('(orientation: landscape) and (max-height: 520px)').matches;
  const root = document.documentElement;
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
  };

  /* ---------- theme key (shared with the rest of hammi.ca) ---------- */
  const themes = ['auto', 'light', 'dark'];
  function applyTheme(t) {
    if (t === 'light' || t === 'dark') root.dataset.theme = t; else delete root.dataset.theme;
    $('#theme-val').textContent = t;
  }
  let theme = (() => { try { return localStorage.getItem('hammi-theme') || 'auto'; } catch (e) { return 'auto'; } })();
  applyTheme(theme);
  $('#theme-key').addEventListener('click', () => {
    theme = themes[(themes.indexOf(theme) + 1) % 3];
    try { localStorage.setItem('hammi-theme', theme); } catch (e) {}
    applyTheme(theme);
  });

  /* ---------- puzzle ids ---------- */
  const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
  const DAYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
  const pad = n => String(n).padStart(2, '0');
  const dayKey = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const today = () => { const d = new Date(); d.setHours(12, 0, 0, 0); return d; };
  const FIRST_DAY = new Date(2026, 11, 1, 12);

  const MODES = {
    daily: { n: 13, target: 24, label: 'daily' },
    mini: { n: 7, target: 9, label: 'mini' },
    big: { n: 13, target: 24, label: 'free' },
    custom: { n: 13, target: 24, label: 'custom' },
  };

  let mode = 'daily', day = today(), seed = 0;
  let P = null;          // puzzle
  let S = null;          // state: fill[], marks[], time, done, help
  let cur = 0, dir = 'a';
  let auto = store.get('cw1-auto', false);
  let paused = false, tick = null, lastTick = 0;

  function pid() {
    if (mode === 'daily') return 'd-' + dayKey(day);
    return (mode === 'mini' ? 'm-' : mode === 'custom' ? 'c-' : 'b-') + seed;
  }


  /* ---------- saving to a hammi.ca account (saves.hammi.ca) ---------- */
  let SAVES = 'https://saves.hammi.ca';
  try { const q = new URLSearchParams(location.search).get('saves'); if (q && /^(localhost|127\.0\.0\.1)$/.test(location.hostname)) SAVES = q.replace(/\/+$/, ''); } catch (e) {}
  const cloud = (() => {
    let user = null, state = 'local', timer = 0, sentAt = 0, busy = false;
    const req = (method, key, body, keep) => fetch(SAVES + '/api/cw1' + (key ? '/' + encodeURIComponent(key) : ''), {
      method, credentials: 'include', cache: 'no-store', keepalive: !!keep,
      headers: body ? { 'Content-Type': 'application/json' } : {}, body: body ? JSON.stringify(body) : undefined,
    }).then(async r => { const d = await r.json().catch(() => ({})); if (r.status === 401) { user = null; show('local'); } return { r, d }; });
    function show(st) {
      state = st;
      const el = $('#s-sync'); if (!el) return;
      el.textContent = !user ? 'saved here' : st === 'saving' ? 'saving…' : st === 'off' ? 'offline · saved here' : 'saved · @' + user;
      el.classList.toggle('lit', !!user && st === 'ok');
    }
    function apply(item) {
      if (!item || !item.data || !P) return false;
      const d = item.data;
      if (!d.fill || d.fill.length !== P.sol.length) return false;
      if ((S.at || 0) >= item.at) return false;
      S = d; S.at = item.at; sentAt = item.at;
      save(); paint(); if (S.done) showSolved();
      return true;
    }
    async function pull() {
      if (!user || !P) return;
      const id = pid();
      try {
        const { r, d } = await req('GET', 'p.' + id);
        if (!r.ok || id !== pid()) return;
        if (!apply(d.item) && (S.at || 0) > ((d.item && d.item.at) || 0)) push();
        show('ok');
      } catch (e) { show('off'); }
    }
    function push(now) {
      if (!user || !P || !S.at || S.at === sentAt) return;
      clearTimeout(timer);
      const go = async () => {
        if (busy && !now) { timer = setTimeout(go, 800); return; }
        const id = pid(), at = S.at, data = { ...S, time: Math.round(S.time) };
        busy = true; show('saving');
        try {
          const { r, d } = await req('PUT', 'p.' + id, { at, data }, now);
          if (r.ok) sentAt = at;
          else if (r.status === 409 && id === pid()) apply(d.item);
          show(r.ok || r.status === 409 ? 'ok' : 'off');
        } catch (e) { show('off'); }
        busy = false;
      };
      if (now) go(); else timer = setTimeout(go, 1200);
    }
    // the timer runs on, so send the time now and then while someone plays
    setInterval(() => { if (user && S && !S.done && !paused && !document.hidden && S.at) { S.at = Date.now(); push(); } }, 30000);
    function putStats(stats) { if (user) req('PUT', 'stats', { at: Date.now(), data: stats }).catch(() => {}); }
    function putLast() { if (user) req('PUT', 'last', { at: Date.now(), data: { mini: store.get('cw1-last-mini', null), big: store.get('cw1-last-big', null) } }).catch(() => {}); }
    async function start() {
      if (!window.HammiAccount) return;
      let a = null;
      try { a = (await HammiAccount.me()).account; } catch (e) { return; }
      const key = $('#acct'), nm = $('#acct-name');
      if (!a) { show('local'); return; }
      user = a.username;
      nm.textContent = a.display.length > 12 ? a.display.slice(0, 11) + '…' : a.display;
      key.classList.add('on'); key.href = '/account/'; key.title = 'Signed in as @' + a.username + '. Progress saves to your account.';
      $('#acct-led').classList.add('on');
      show('saving');
      try {
        const { r, d } = await req('GET', null);
        if (!r.ok) { show(r.status === 401 ? 'local' : 'off'); return; }
        // stats from every device add up
        const all = await req('GET', 'stats');
        const rs = all.d.item && all.d.item.data;
        if (rs) {
          const ls = store.get('cw1-stats', { solved: 0, clean: 0, best: {}, days: [] });
          const best = { ...rs.best };
          for (const [k, v] of Object.entries(ls.best || {})) if (!best[k] || v < best[k]) best[k] = v;
          const m = { solved: Math.max(ls.solved || 0, rs.solved || 0), clean: Math.max(ls.clean || 0, rs.clean || 0), best, days: [...new Set([...(ls.days || []), ...(rs.days || [])])] };
          store.set('cw1-stats', m); putStats(m);
        } else putStats(store.get('cw1-stats', { solved: 0, clean: 0, best: {}, days: [] }));
        const last = await req('GET', 'last');
        const ld = last.d.item && last.d.item.data;
        if (ld) { if (ld.mini != null) store.set('cw1-last-mini', ld.mini); if (ld.big != null) store.set('cw1-last-big', ld.big); }
        show('ok');
        await pull();
      } catch (e) { show('off'); }
    }
    const putCustoms = list => { if (user) req('PUT', 'customs', { at: Date.now(), data: list }).catch(() => {}); };
    const getCustoms = () => req('GET', 'customs').then(({ d }) => (d.item && d.item.data) || []);
    return { pull, push, putStats, putLast, putCustoms, getCustoms, start, show };
  })();

  /* ---------- custom puzzles: the AI gateway (ai.hammi.ca) writes the words, gen.js builds the grid ---------- */
  let AI = 'https://ai.hammi.ca';
  try { const q = new URLSearchParams(location.search).get('ai'); if (q && /^(localhost|127\.0\.0\.1)$/.test(location.hostname)) AI = q.replace(/\/+$/, ''); } catch (e) {}
  const custom = (() => {
    const KEEP = 5; // puzzles kept per account
    const SAY = {
      signed_out: 'sign in first', day_limit: 'that was your 3 for today', address_limit: 'too many from this connection today', site_limit: 'all used up for today, try tomorrow',
      busy: 'busy right now, try again in a minute', slow_down: 'too fast, wait a minute', bad_theme: 'that theme did not work, try another', too_slow: 'took too long, try again',
    };
    let user = null, busy = false, left = null;
    const form = $('#cu-form'), theme = $('#cu-theme'), go = $('#cu-go'), msg = $('#cu-msg'), list = $('#cu-list'), edit = $('#cu-edit'), rows = $('#cu-rows');
    const all = () => store.get('cw1-customs', []);
    const mine = () => (user ? all().filter(x => x.by === user) : []);
    const find = id => (id == null ? mine()[0] : mine().find(x => x.id === id));
    const say = t => { msg.textContent = t; };
    const sayLeft = () => say(left == null ? 'type a theme' : left ? left + ' left today' : SAY.day_limit);
    function keep(items) { // this person's list, next to anyone else's on this device
      store.set('cw1-customs', items.slice(0, KEEP).concat(all().filter(x => x.by !== user)).slice(0, 20));
    }
    function add(themeText, words, instead) {
      const item = { id: newSeed(), by: user, theme: themeText, words };
      keep([item, ...mine().filter(x => x.id !== instead)]);
      cloud.putCustoms(mine());
      load('custom', { seed: item.id });
    }
    async function api(method, body) {
      let r;
      try { r = await fetch(AI + '/api/crossword', { method, credentials: 'include', cache: 'no-store', headers: body ? { 'Content-Type': 'application/json' } : {}, body: body && JSON.stringify(body) }); } catch (e) { throw new Error('offline'); }
      const d = await r.json().catch(() => ({ error: 'offline' }));
      if (d.left !== undefined) left = d.left;
      if (d.error || !r.ok) throw new Error(d.error || 'offline');
      return d;
    }
    const why = e => SAY[e.message] || 'the AI is offline right now';
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const t = theme.value.trim();
      if (!t || busy || !user) return;
      busy = true; go.disabled = true; $('#cu-led').classList.add('on', 'blink');
      say('writing clues, this can take a minute or two');
      try { const d = await api('POST', { theme: t }); theme.value = ''; theme.blur(); sayLeft(); add(t, d.words); } catch (err) { say(why(err)); }
      busy = false; go.disabled = false; $('#cu-led').classList.remove('on', 'blink');
    });
    list.addEventListener('change', () => load('custom', { seed: +list.value }));
    edit.addEventListener('toggle', () => {
      rows.replaceChildren();
      const it = edit.open && mode === 'custom' && find(seed);
      if (!it) return;
      it.words.forEach(w => {
        const row = document.createElement('div'), a = document.createElement('b'), c = document.createElement('input'), x = document.createElement('button');
        a.textContent = w.a; c.value = w.c; c.maxLength = 90; c.setAttribute('aria-label', 'Clue for ' + w.a);
        x.type = 'button'; x.textContent = '×'; x.title = 'Remove ' + w.a; x.setAttribute('aria-label', x.title);
        x.addEventListener('click', () => row.remove());
        row.append(a, c, x); rows.append(row);
      });
    });
    $('#cu-save').addEventListener('click', () => {
      const it = find(seed);
      const words = [...rows.children].map(r => ({ a: r.children[0].textContent, c: r.children[1].value.trim() })).filter(w => w.c);
      if (!it) return;
      if (words.length < 5) { flash('keep at least 5 words'); return; }
      add(it.theme, words, it.id);
    });
    function paint() {
      const on = mode === 'custom', items = mine();
      list.hidden = !items.length;
      list.replaceChildren(...items.map(x => new Option(x.theme, x.id, false, on && x.id === seed)));
      if (!on) { list.prepend(new Option('your puzzles', '', true, true)); list.options[0].disabled = true; }
      edit.hidden = !on; edit.open = false;
    }
    async function start() {
      let a = null;
      try { a = (await HammiAccount.me()).account; } catch (e) { say('sign-in is offline right now'); return; }
      $('#cu-in').hidden = !!a; form.hidden = !a;
      if (!a) return;
      user = a.username; paint();
      api('GET').then(() => { if (!busy) sayLeft(); }, e => { if (!busy) say(why(e)); });
      try {
        const have = new Set(mine().map(x => x.id));
        const extra = (await cloud.getCustoms()).filter(x => x && x.by === user && !have.has(x.id));
        if (extra.length) { keep([...mine(), ...extra]); paint(); }
      } catch (e) { /* saves offline: this device's list still works */ }
    }
    return { find, paint, start, ask: () => { if (user) theme.focus(); else $('#cu-in').focus(); } };
  })();

  /* ---------- load ---------- */
  function load(newMode, opts = {}) {
    const mine = newMode === 'custom' ? custom.find(opts.seed) : null;
    if (newMode === 'custom' && !mine) { custom.ask(); return; }
    save();
    mode = newMode;
    if (mode === 'daily') day = opts.day || day;
    else if (mine) seed = mine.id;
    else seed = opts.seed != null ? opts.seed : (store.get('cw1-last-' + mode, null) ?? newSeed());
    if (mode !== 'daily') { store.set('cw1-last-' + mode, seed); cloud.putLast(); }
    const m = MODES[mode];
    P = window.CW_build(pid(), m.n, m.target, mine && mine.words);
    P.across = P.entries.filter(e => e.dir === 'a');
    P.down = P.entries.filter(e => e.dir === 'd');
    P.at = P.sol.map(() => ({ a: null, d: null }));
    P.entries.forEach(e => e.cells.forEach(k => { P.at[k][e.dir] = e; }));
    const saved = store.get('cw1-' + pid(), null);
    S = saved && saved.fill && saved.fill.length === P.sol.length ? saved
      : { fill: P.sol.map(() => ''), marks: P.sol.map(() => ''), time: 0, done: false, help: 0 };
    paused = false;
    cur = P.entries[0].cells[0]; dir = P.entries[0].dir;
    renderAll();
    startClock();
    if (S.done) showSolved();
    cloud.pull();
  }
  function newSeed() { return Math.floor(Math.random() * 1e9); }
  function save() { if (P && S) store.set('cw1-' + pid(), S); }

  /* ---------- drawing ---------- */
  const gridEl = $('#grid');
  let cellEls = [];
  function renderAll() {
    gridEl.style.setProperty('--w', P.w);
    gridEl.style.setProperty('--h', P.h);
    gridEl.innerHTML = '';
    cellEls = P.sol.map((ch, k) => {
      const d = document.createElement('div');
      d.className = ch ? 'c' : 'c blk';
      if (ch) {
        d.dataset.k = k;
        if (P.nums[k]) { const n = document.createElement('i'); n.textContent = P.nums[k]; d.appendChild(n); }
        const b = document.createElement('b'); d.appendChild(b);
      }
      gridEl.appendChild(d);
      return d;
    });
    renderClues();
    renderModeKeys();
    fitGrid();
    paint();
  }
  function clueLi(e) {
    const li = document.createElement('li');
    li.dataset.id = e.dir + e.num;
    li.innerHTML = '<b></b><span></span>';
    li.firstChild.textContent = e.num;
    li.lastChild.textContent = e.clue + ' (' + e.ans.length + ')';
    li.addEventListener('click', () => { dir = e.dir; cur = firstEmpty(e); paint(); focusGrid(); });
    return li;
  }
  function renderClues() {
    const a = $('#across'), d = $('#down');
    a.innerHTML = ''; d.innerHTML = '';
    P.across.forEach(e => a.appendChild(clueLi(e)));
    P.down.forEach(e => d.appendChild(clueLi(e)));
    $('#n-across').textContent = P.across.length;
    $('#n-down').textContent = P.down.length;
  }
  function renderModeKeys() {
    document.querySelectorAll('[data-mode]').forEach(b => {
      const on = b.dataset.mode === mode;
      b.classList.toggle('sel', on);
      b.previousElementSibling.classList.toggle('on', on);
    });
    const isDaily = mode === 'daily';
    $('#k-prev').hidden = !isDaily; $('#k-next').hidden = !isDaily;
    $('#k-new').hidden = isDaily;
    $('#k-prev').disabled = dayKey(day) <= dayKey(FIRST_DAY);
    $('#k-next').disabled = dayKey(day) >= dayKey(today());
    let label;
    if (isDaily) label = (dayKey(day) === dayKey(today()) ? 'daily · today · ' : 'daily · ') + DAYS[day.getDay()] + ' ' + day.getDate() + ' ' + MONTHS[day.getMonth()];
    else if (mode === 'custom') label = 'custom · ' + custom.find(seed).theme;
    else label = MODES[mode].label + ' · no. ' + String(seed % 100000).padStart(5, '0');
    custom.paint();
    $('#p-name').textContent = label;
    $('#p-size').textContent = P.w + ' × ' + P.h + ' · ' + P.entries.length + ' words';
  }

  function word() { return P.at[cur][dir] || P.at[cur][dir === 'a' ? 'd' : 'a']; }
  function paint() {
    if (!P.at[cur][dir]) dir = dir === 'a' ? 'd' : 'a';
    const w = word();
    const inWord = new Set(w.cells);
    cellEls.forEach((el, k) => {
      if (!P.sol[k]) return;
      el.lastChild.textContent = S.fill[k];
      el.classList.toggle('hl', inWord.has(k));
      el.classList.toggle('cur', k === cur);
      const m = S.marks[k];
      el.classList.toggle('bad', m === 'x' && !!S.fill[k]);
      el.classList.toggle('rev', m === 'r');
      el.classList.toggle('ok', m === 'v');
    });
    $('#c-num').textContent = w.num + (w.dir === 'a' ? 'A' : 'D');
    $('#c-txt').textContent = w.clue;
    $('#c-len').textContent = w.ans.length + ' letters';
    document.querySelectorAll('.clues li').forEach(li => {
      const id = li.dataset.id;
      li.classList.toggle('on', id === w.dir + w.num);
      const other = P.at[cur][w.dir === 'a' ? 'd' : 'a'];
      li.classList.toggle('x', !!other && id === other.dir + other.num);
      const e = (id[0] === 'a' ? P.across : P.down).find(x => x.dir + x.num === id);
      li.classList.toggle('full', e.cells.every(k => S.fill[k]));
    });
    const on = document.querySelector('.clues li.on');
    if (on) { const box = on.parentElement; const t = on.offsetTop - box.offsetTop; if (t < box.scrollTop || t > box.scrollTop + box.clientHeight - on.offsetHeight) box.scrollTop = t - 40; }
    const filled = S.fill.filter(Boolean).length, total = P.sol.filter(Boolean).length;
    $('#s-fill').textContent = filled + ' / ' + total;
    $('#s-bar').style.width = (filled / total * 100) + '%';
    $('#s-help').textContent = S.help;
    $('#auto-led').classList.toggle('on', auto);
    $('#k-auto').classList.toggle('sel', auto);
    gridEl.classList.toggle('solved', S.done);
    $('#solved').hidden = !S.done;
    $('#grid-wrap').classList.toggle('paused', paused && !S.done);
    $('#pause-led').classList.toggle('on', paused && !S.done);
    showTime();
    if (touch) keepVisible();
  }
  function keepVisible() {
    const r = cellEls[cur].getBoundingClientRect();
    const kb = $('#kb').getBoundingClientRect();
    const bottom = getComputedStyle($('#kb')).position === 'fixed' ? kb.top : window.innerHeight;
    if (r.bottom > bottom - 8) window.scrollBy(0, r.bottom - bottom + 16);
    else if (r.top < 8) window.scrollBy(0, r.top - 16);
  }

  function fitGrid() {
    const wrap = $('#grid-wrap');
    const cs0 = getComputedStyle(wrap);
    const maxW = wrap.clientWidth - parseFloat(cs0.paddingLeft) - parseFloat(cs0.paddingRight);
    let maxH = 9999;
    if (window.innerWidth > 900) maxH = Math.max(300, window.innerHeight - 330);
    else if (touch && landscape()) maxH = Math.max(160, window.innerHeight - 110);
    const gap = 2;
    const cs = Math.floor(Math.min((maxW - gap * (P.w - 1)) / P.w, (maxH - gap * (P.h - 1)) / P.h, mode === 'mini' ? 64 : 50));
    gridEl.style.setProperty('--cs', Math.max(16, cs) + 'px');
  }
  window.addEventListener('resize', () => P && fitGrid());
  window.addEventListener('orientationchange', () => setTimeout(() => P && fitGrid(), 200));

  /* ---------- clock ---------- */
  function showTime() {
    const t = Math.floor(S.time / 1000);
    const h = Math.floor(t / 3600), m = Math.floor(t / 60) % 60, s = t % 60;
    $('#s-time').textContent = (h ? h + ':' + pad(m) : m) + ':' + pad(s);
  }
  function startClock() {
    clearInterval(tick);
    lastTick = performance.now();
    tick = setInterval(() => {
      const now = performance.now();
      if (!paused && !S.done && !document.hidden) { S.time += now - lastTick; showTime(); }
      lastTick = now;
    }, 250);
  }
  document.addEventListener('visibilitychange', () => { lastTick = performance.now(); save(); if (document.hidden) cloud.push(true); else cloud.pull(); });
  window.addEventListener('pagehide', () => { save(); cloud.push(true); });
  setInterval(save, 5000);

  /* ---------- moving ---------- */
  function firstEmpty(e) { return e.cells.find(k => !S.fill[k]) ?? e.cells[0]; }
  function list() { return dir === 'a' ? P.across.concat(P.down) : P.down.concat(P.across); }
  function nextWord(step) {
    const L = P.entries; // across then down
    let i = L.indexOf(word());
    for (let n = 0; n < L.length; n++) {
      i = (i + step + L.length) % L.length;
      const e = L[i];
      if (!S.done && e.cells.every(k => S.fill[k]) && L.some(x => x.cells.some(k => !S.fill[k]))) continue;
      dir = e.dir; cur = step > 0 ? firstEmpty(e) : firstEmpty(e);
      return;
    }
  }
  function move(dy, dx) {
    let y = Math.floor(cur / P.w), x = cur % P.w;
    for (;;) {
      y += dy; x += dx;
      if (y < 0 || x < 0 || y >= P.h || x >= P.w) return;
      if (P.sol[y * P.w + x]) { cur = y * P.w + x; return; }
    }
  }

  /* ---------- typing ---------- */
  function type(ch) {
    if (S.done || paused) return;
    if (S.marks[cur] === 'r' || S.marks[cur] === 'v') { advance(); paint(); return; }
    S.fill[cur] = ch;
    S.marks[cur] = '';
    if (auto) checkCells([cur], true);
    advance();
    after();
  }
  function advance() {
    const w = word();
    const i = w.cells.indexOf(cur);
    // next empty cell after this one in the word, else the next cell, else next word
    const rest = w.cells.slice(i + 1);
    const empty = rest.find(k => !S.fill[k]);
    if (empty != null) { cur = empty; return; }
    if (w.cells.every(k => S.fill[k])) {
      if (i < w.cells.length - 1 && !P.entries.some(e => e.cells.some(k => !S.fill[k]))) { cur = w.cells[i + 1]; return; }
      nextWord(1);
      return;
    }
    const wrap = w.cells.find(k => !S.fill[k]);
    if (wrap != null && i === w.cells.length - 1) { cur = wrap; return; }
    if (i < w.cells.length - 1) cur = w.cells[i + 1];
  }
  function back() {
    if (S.done || paused) return;
    const locked = k => S.marks[k] === 'r' || S.marks[k] === 'v';
    if (S.fill[cur] && !locked(cur)) { S.fill[cur] = ''; S.marks[cur] = ''; after(); return; }
    const w = word(); const i = w.cells.indexOf(cur);
    if (i > 0) cur = w.cells[i - 1];
    else { nextWord(-1); const e = word(); cur = e.cells[e.cells.length - 1]; }
    if (!locked(cur)) { S.fill[cur] = ''; S.marks[cur] = ''; }
    after();
  }
  function after() { S.at = Date.now(); paint(); maybeDone(); save(); cloud.push(); }

  /* ---------- check, reveal, clear ---------- */
  function checkCells(cells, quiet) {
    let bad = 0;
    cells.forEach(k => {
      if (!S.fill[k] || S.marks[k] === 'r') return;
      if (S.fill[k] === P.sol[k]) S.marks[k] = 'v'; else { S.marks[k] = 'x'; bad++; }
    });
    if (!quiet) { S.help++; flash(bad ? bad + ' wrong' : 'all good'); }
  }
  function revealCells(cells) {
    let n = 0;
    cells.forEach(k => { if (S.fill[k] !== P.sol[k] || S.marks[k] !== 'v') { if (S.fill[k] !== P.sol[k]) n++; S.fill[k] = P.sol[k]; S.marks[k] = 'r'; } });
    S.help += n ? 1 : 0;
  }
  function allCells() { return P.sol.map((c, k) => c ? k : -1).filter(k => k >= 0); }
  const scope = () => ({ letter: [cur], word: word().cells, all: allCells() });
  let scopeName = 'word';
  function setScope(s) {
    scopeName = s;
    document.querySelectorAll('[data-scope]').forEach(b => { b.classList.toggle('sel', b.dataset.scope === s); b.previousElementSibling.classList.toggle('on', b.dataset.scope === s); });
  }
  function doCheck() { if (S.done) return; checkCells(scope()[scopeName]); after(); }
  function doReveal() {
    if (S.done) return;
    if (scopeName === 'all' && !confirmTwice('reveal')) return;
    revealCells(scope()[scopeName]); after();
  }
  function doClear() {
    if (scopeName === 'all' || S.done) {
      if (!confirmTwice('clear')) return;
      S = { fill: P.sol.map(() => ''), marks: P.sol.map(() => ''), time: 0, done: false, help: 0 };
      cur = P.entries[0].cells[0]; dir = P.entries[0].dir;
    } else {
      scope()[scopeName].forEach(k => { if (S.marks[k] !== 'r' && S.marks[k] !== 'v') { S.fill[k] = ''; S.marks[k] = ''; } });
    }
    after();
  }
  let armed = null, armT = 0;
  function confirmTwice(what) {
    if (armed === what && performance.now() - armT < 2500) { armed = null; return true; }
    armed = what; armT = performance.now();
    flash('press ' + what + ' again for the whole grid');
    return false;
  }

  let flashT = 0;
  function flash(msg) {
    const el = $('#s-msg');
    el.textContent = msg; el.hidden = false;
    clearTimeout(flashT); flashT = setTimeout(() => { el.hidden = true; }, 2200);
  }

  function maybeDone() {
    if (S.done) return;
    const cells = allCells();
    if (!cells.every(k => S.fill[k])) return;
    const wrong = cells.filter(k => S.fill[k] !== P.sol[k]).length;
    if (wrong) { flash('grid full · ' + wrong + (wrong === 1 ? ' letter is' : ' letters are') + ' wrong'); return; }
    S.done = true;
    cells.forEach(k => { if (S.marks[k] !== 'r') S.marks[k] = ''; });
    const stats = store.get('cw1-stats', { solved: 0, clean: 0, best: {}, days: [] });
    stats.solved++;
    if (!S.help) stats.clean++;
    const b = stats.best[mode];
    if (!S.help && (!b || S.time < b)) stats.best[mode] = Math.round(S.time);
    if (mode === 'daily' && !stats.days.includes(dayKey(day))) stats.days.push(dayKey(day));
    store.set('cw1-stats', stats); cloud.putStats(stats);
    paint(); save(); showSolved();
  }
  function showSolved() {
    const t = $('#s-time').textContent;
    $('#sv-time').textContent = t;
    $('#sv-help').textContent = S.help ? S.help + (S.help === 1 ? ' help used' : ' helps used') : 'no help · clean solve';
    const stats = store.get('cw1-stats', { solved: 0, days: [], best: {} });
    $('#sv-streak').textContent = streak(stats.days) + ' day streak · ' + stats.solved + ' solved';
    $('#k-share').hidden = mode !== 'daily';
  }
  function streak(days) {
    const set = new Set(days); let n = 0; const d = today();
    if (!set.has(dayKey(d))) d.setDate(d.getDate() - 1);
    while (set.has(dayKey(d))) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }

  /* ---------- input ---------- */
  function focusGrid() { if (!touch) gridEl.focus({ preventScroll: true }); }
  gridEl.addEventListener('pointerdown', e => {
    const el = e.target.closest('.c'); if (!el || !el.dataset.k) return;
    const k = +el.dataset.k;
    if (k === cur) dir = dir === 'a' ? 'd' : 'a';
    else { cur = k; if (!P.at[k][dir]) dir = dir === 'a' ? 'd' : 'a'; }
    if (paused) { paused = false; }
    paint();
    e.preventDefault(); focusGrid();
  });
  document.addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.target.closest && e.target.closest('input, textarea, select, summary, #cu-save')) return;
    const k = e.key;
    if (!P) return;
    if (/^[a-zA-Z]$/.test(k)) { if (paused) { paused = false; } type(k.toUpperCase()); e.preventDefault(); return; }
    const was = dir;
    switch (k) {
      case 'Backspace': back(); break;
      case 'Delete': if (S.marks[cur] !== 'r' && S.marks[cur] !== 'v') { S.fill[cur] = ''; S.marks[cur] = ''; } after(); break;
      case 'ArrowLeft': if (dir !== 'a' && P.at[cur].a) dir = 'a'; else move(0, -1); paint(); break;
      case 'ArrowRight': if (dir !== 'a' && P.at[cur].a) dir = 'a'; else move(0, 1); paint(); break;
      case 'ArrowUp': if (dir !== 'd' && P.at[cur].d) dir = 'd'; else move(-1, 0); paint(); break;
      case 'ArrowDown': if (dir !== 'd' && P.at[cur].d) dir = 'd'; else move(1, 0); paint(); break;
      case 'Tab': nextWord(e.shiftKey ? -1 : 1); paint(); break;
      case 'Enter': nextWord(e.shiftKey ? -1 : 1); paint(); break;
      case ' ': if (P.at[cur][was === 'a' ? 'd' : 'a']) dir = was === 'a' ? 'd' : 'a'; paint(); break;
      default: return;
    }
    e.preventDefault();
  });

  // on-screen keys (phones and tablets)
  const kb = $('#kb');
  ['QWERTYUIOP', 'ASDFGHJKL', '>ZXCVBNM<'].forEach(row => {
    const r = document.createElement('div'); r.className = 'kr';
    for (const ch of row) {
      const b = document.createElement('button');
      if (ch === '<') { b.className = 'k black wide'; b.textContent = '⌫'; b.dataset.act = 'back'; b.setAttribute('aria-label', 'Delete'); }
      else if (ch === '>') { b.className = 'k orange wide'; b.textContent = '⇄'; b.dataset.act = 'turn'; b.setAttribute('aria-label', 'Turn direction'); }
      else { b.className = 'k grey'; b.textContent = ch; b.dataset.ch = ch; }
      r.appendChild(b);
    }
    kb.appendChild(r);
  });
  if (touch) {
    kb.prepend($('.clue')); document.body.classList.add('touch');
  }
  kb.addEventListener('pointerdown', e => {
    const b = e.target.closest('button'); if (!b) return;
    e.preventDefault();
    b.classList.add('press'); setTimeout(() => b.classList.remove('press'), 90);
    if (b.dataset.ch) { paused = false; type(b.dataset.ch); }
    else if (b.dataset.act === 'back') back();
    else if (b.dataset.act === 'turn') { const o = dir === 'a' ? 'd' : 'a'; if (P.at[cur][o]) dir = o; paint(); }
  });
  $('#c-prev').addEventListener('click', () => { nextWord(-1); paint(); });
  $('#c-next').addEventListener('click', () => { nextWord(1); paint(); });
  $('#c-mid').addEventListener('click', () => { const o = dir === 'a' ? 'd' : 'a'; if (P.at[cur][o]) dir = o; paint(); });

  /* ---------- keys ---------- */
  document.querySelectorAll('[data-mode]').forEach(b => b.addEventListener('click', () => {
    if (b.dataset.mode === mode && mode !== 'daily') return;
    load(b.dataset.mode, b.dataset.mode === 'daily' ? { day: today() } : {});
  }));
  $('#k-new').addEventListener('click', () => { if (mode === 'custom') custom.ask(); else load(mode, { seed: newSeed() }); });
  $('#k-prev').addEventListener('click', () => { const d = new Date(day); d.setDate(d.getDate() - 1); load('daily', { day: d }); });
  $('#k-next').addEventListener('click', () => { const d = new Date(day); d.setDate(d.getDate() + 1); load('daily', { day: d }); });
  document.querySelectorAll('[data-scope]').forEach(b => b.addEventListener('click', () => setScope(b.dataset.scope)));
  $('#k-check').addEventListener('click', doCheck);
  $('#k-reveal').addEventListener('click', doReveal);
  $('#k-clear').addEventListener('click', doClear);
  $('#k-auto').addEventListener('click', () => {
    auto = !auto; store.set('cw1-auto', auto);
    if (auto) { checkCells(allCells(), true); }
    else S.marks = S.marks.map(m => m === 'v' || m === 'x' ? '' : m);
    after();
  });
  $('#k-pause').addEventListener('click', () => { if (S.done) return; paused = !paused; paint(); });
  $('#grid-wrap .pz').addEventListener('click', () => { paused = false; paint(); });
  $('#k-share').addEventListener('click', () => {
    const txt = 'CW-1 daily ' + dayKey(day) + ' · ' + $('#s-time').textContent + (S.help ? ' · ' + S.help + ' help' : ' · clean') + ' · hammi.ca/crossword/';
    (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(() => flash('copied'), () => flash(txt));
  });
  $('#k-again').addEventListener('click', () => {
    if (mode === 'custom') custom.ask(); else if (mode === 'daily') load('mini', { seed: newSeed() }); else load(mode, { seed: newSeed() });
  });

  setScope('word');
  const params = new URLSearchParams(location.search);
  const m0 = params.get('m');
  load(MODES[m0] && m0 !== 'custom' ? m0 : 'daily', { day: today() });
  cloud.start();
  custom.start();
  focusGrid();
})();
