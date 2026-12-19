/* WK-1 Hammi Wiki: the manual for hammi.ca that friends can edit.
 * Pages come from https://wiki.hammi.ca. Who you are comes from your hammi.ca account cookie,
 * which that server checks with the accounts server. */
(() => {
  'use strict';
  const $ = (s, el) => (el || document).querySelector(s);
  const $$ = (s, el) => [...(el || document).querySelectorAll(s)];
  const W = window.WikiText, esc = W.esc;
  const root = document.documentElement;

  let API = 'https://wiki.hammi.ca';
  try {
    const q = new URLSearchParams(location.search).get('wiki');
    if (q && /^(localhost|127\.0\.0\.1)$/.test(location.hostname)) sessionStorage.setItem('wiki-api', q);
    const s = sessionStorage.getItem('wiki-api');
    if (s && /^(localhost|127\.0\.0\.1)$/.test(location.hostname)) API = s.replace(/\/+$/, '');
  } catch (e) { /* fine */ }

  const CAT_NAMES = { start: 'start here', games: 'games', tools: 'tools', music: 'music', builds: 'builds', server: 'server', site: 'site', people: 'people', misc: 'misc' };
  const CATS = Object.keys(CAT_NAMES);
  const WHY = {
    signed_out: 'Sign in with your hammi.ca account to edit.', banned: 'This account can\'t edit the wiki.', owner_only: 'Only the owner can edit right now.',
    locked: 'This page is locked. Only the owner can edit it.', conflict: 'Someone saved this page while you were writing.', slow_down: 'That\'s a lot of edits. Wait a few minutes and try again.',
    too_long: 'That page is too long (60,000 characters at most).', empty: 'The page is empty.', no_title: 'Give the page a title.', origin: 'Open the wiki from hammi.ca to save.',
    accounts_down: 'The account server isn\'t answering. Try again in a minute.', offline: 'Can\'t reach the wiki server right now.', gone: 'That page was deleted while you were writing.', taken: 'A page with that name already exists.',
    hide_latest: 'Go back to an older version first, then hide this one.',
  };

  /* ---------- theme key (shared with the rest of hammi.ca) ---------- */
  const themes = ['auto', 'light', 'dark'];
  const applyTheme = (t) => { if (t === 'light' || t === 'dark') root.dataset.theme = t; else delete root.dataset.theme; $('#theme-val').textContent = t; };
  let theme = (() => { try { return localStorage.getItem('hammi-theme') || 'auto'; } catch (e) { return 'auto'; } })();
  applyTheme(theme);
  $('#theme-key').addEventListener('click', () => {
    theme = themes[(themes.indexOf(theme) + 1) % 3];
    try { localStorage.setItem('hammi-theme', theme); } catch (e) {}
    applyTheme(theme);
  });
  $('#idx-key').addEventListener('click', () => { const o = $('#side').classList.toggle('open'); $('#idx-led').classList.toggle('on', o); });

  /* ---------- server ---------- */
  async function api(method, route, body) {
    let r;
    try {
      r = await fetch(API + route, { method, credentials: 'include', cache: 'no-store', headers: body ? { 'Content-Type': 'application/json' } : {}, body: body ? JSON.stringify(body) : undefined });
    } catch (e) { throw Object.assign(new Error('offline'), { offline: true }); }
    let d = {}; try { d = await r.json(); } catch (e) { /* empty */ }
    if (!r.ok) throw Object.assign(new Error(d.error || 'offline'), { status: r.status, data: d });
    return d;
  }
  const why = (e) => WHY[e && e.message] || (e && e.message ? 'Something went wrong (' + e.message + ').' : 'Something went wrong.');

  /* ---------- state ---------- */
  let me = { account: null, edit: 'members', banned: false };
  let pages = new Map();     // slug -> meta
  let dirty = false;         // unsaved editor text
  const owner = () => !!(me.account && me.account.owner);
  const has = (slug) => { const m = pages.get(slug); return !!m && !m.deleted; };
  const mayEdit = () => !!me.account && !me.banned && (owner() || me.edit !== 'owner');

  function href(o) {
    const q = new URLSearchParams();
    if (o.q) q.set('q', o.q);
    if (o.p && o.p !== 'main-page') q.set('p', o.p);
    if (o.v) q.set('v', o.v);
    if (o.rev) q.set('rev', o.rev);
    if (o.by) q.set('by', o.by);
    if (o.t) q.set('t', o.t);
    if (o.from) q.set('from', o.from);
    if (o.stay) q.set('redirect', 'no');
    const s = q.toString();
    return (s ? '?' + s : './') + (o.h ? '#' + o.h : '');
  }
  const pageHref = (slug, h) => href({ p: slug, h });
  const mdOpts = { has, href: (slug, a, text) => (has(slug) ? pageHref(slug, a) : href({ p: slug, v: 'edit', t: text && text !== slug ? text : '' })) };

  function when(t, long) {
    const d = new Date(t), now = Date.now(), s = (now - t) / 1000;
    if (!long) {
      if (s < 60) return 'just now';
      if (s < 3600) return Math.floor(s / 60) + ' min ago';
      if (s < 86400) return Math.floor(s / 3600) + ' h ago';
      if (s < 86400 * 6) return Math.floor(s / 86400) + ' d ago';
    }
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0') + (long ? ' ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0') : '');
  }
  const delta = (n) => '<span class="' + (n > 0 ? 'plus' : n < 0 ? 'minus' : '') + '">' + (n > 0 ? '+' : n < 0 ? '−' : '±') + Math.abs(n).toLocaleString('en') + '</span>';
  const who = (by, display) => (by === 'hammi.ca' ? '<span class="who">hammi.ca</span>' : '<a class="who" href="' + href({ v: 'recent', by }) + '" title="Changes by @' + esc(by) + '">' + esc(display || by) + '</a>');
  const titleFromSlug = (s) => s.replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase());
  const sheetNo = (slug) => {
    const all = [...pages.entries()].sort((a, b) => (a[1].created || 0) - (b[1].created || 0) || (a[0] < b[0] ? -1 : 1));
    const i = all.findIndex(([s]) => s === slug);
    return i < 0 ? '—' : String(i + 1).padStart(4, '0');
  };

  let toastT;
  function toast(msg) {
    let t = $('.toast'); if (!t) { t = document.createElement('div'); t.className = 'toast'; document.body.append(t); }
    t.innerHTML = '<span class="led"></span>' + esc(msg);
    clearTimeout(toastT); toastT = setTimeout(() => t.remove(), 3200);
  }

  /* ---------- account + index ---------- */
  function paintAccount() {
    const a = me.account, key = $('#acct');
    $('#acct-name').textContent = a ? (a.display || a.username).slice(0, 12) : 'sign in';
    $('#acct-led').classList.toggle('on', !!a);
    key.href = a ? '/account/?u=' + encodeURIComponent(a.username) : '/account/?back=' + encodeURIComponent('/wiki/' + location.search);
    key.title = a ? 'Signed in as @' + a.username : 'Sign in with your hammi.ca account to edit';
    // owner key
    let ok = $('#k-owner');
    if (owner() && !ok) {
      $('#sk').style.gridTemplateColumns = 'repeat(4, minmax(0, 1fr))';
      $('#sk').insertAdjacentHTML('beforeend', '<div class="kk"><span class="led" id="led-owner"></span><a class="k black" id="k-owner" href="?v=owner">Desk</a><span class="lb">owner</span></div>');
    }
  }
  function paintIndex(cur) {
    const groups = new Map(CATS.map((c) => [c, []]));
    for (const [slug, m] of pages) { if ((m.deleted && !owner()) || m.redirect) continue; (groups.get(m.cat) || groups.get('misc')).push([slug, m]); }
    let html = '', n = 0;
    for (const [c, list] of groups) {
      if (!list.length) continue;
      list.sort((a, b) => (a[0] === 'main-page' ? -1 : b[0] === 'main-page' ? 1 : a[1].title.localeCompare(b[1].title)));
      html += '<h4><span>' + String(CATS.indexOf(c) + 1).padStart(2, '0') + '</span>' + esc(CAT_NAMES[c]) + '</h4>';
      for (const [slug, m] of list) { n++; html += '<a href="' + pageHref(slug) + '" data-p="' + slug + '"' + (m.deleted ? ' class="del"' : '') + '>' + esc(m.title) + (m.locked ? '<small title="Locked">lock</small>' : '') + '</a>'; }
    }
    $('#index').innerHTML = html || '<p class="empty" style="padding:10px 14px;color:var(--g-dim)">No pages yet.</p>';
    $('#idx-n').textContent = n + ' pages';
    markIndex(cur);
  }
  function markIndex(cur) { $$('#index a').forEach((a) => a.classList.toggle('cur', a.dataset.p === cur)); }
  async function loadPages() { const d = await api('GET', '/api/pages'); pages = new Map(d.pages.map((p) => [p.slug, p])); }
  async function loadMe() { me = await api('GET', '/api/me'); }

  /* ---------- the bar above the sheet ---------- */
  function bar(items, crumb) {
    const keys = items.map((it) => {
      const tag = it.href ? 'a' : 'button';
      return '<div class="kk' + (it.on ? ' on' : '') + '"><span class="led"></span><' + tag + ' class="k ' + (it.color || 'grey') + '"' + (it.href ? ' href="' + esc(it.href) + '"' : ' type="button"') + (it.id ? ' id="' + it.id + '"' : '') + (it.title ? ' title="' + esc(it.title) + '"' : '') + (it.disabled ? ' disabled' : '') + '>' + esc(it.label) + '</' + tag + '><span class="lb">' + esc(it.lb || '') + '</span></div>';
    }).join('');
    $('#bar').innerHTML = '<span class="crumb">' + (crumb || '') + '</span><span class="sp"></span>' + keys;
  }
  function pageBar(slug, meta, mode) {
    const items = [
      { label: 'Read', lb: 'page', href: pageHref(slug), on: mode === 'read', color: mode === 'read' ? 'black' : 'grey' },
      { label: 'Edit', lb: meta && meta.locked ? 'locked' : 'text', href: href({ p: slug, v: 'edit' }), on: mode === 'edit', color: mode === 'edit' ? 'black' : 'grey', title: mayEdit() ? '' : 'Sign in to edit' },
      { label: 'History', lb: meta ? 'rev ' + meta.rev : 'versions', href: href({ p: slug, v: 'history' }), on: mode === 'history', color: mode === 'history' ? 'black' : 'grey', disabled: !meta },
    ];
    if (owner() && meta) {
      items.push({ label: meta.locked ? 'Unlock' : 'Lock', lb: 'owner', id: 'o-lock', color: meta.locked ? 'orange' : 'grey' });
      items.push({ label: 'Move', lb: 'owner', id: 'o-move' });
      items.push({ label: meta.deleted ? 'Restore' : 'Delete', lb: 'owner', id: 'o-del', color: meta.deleted ? 'orange' : 'grey' });
    }
    bar(items, '<b>' + esc(CAT_NAMES[meta ? meta.cat : 'misc'] || 'misc') + '</b> / ' + esc(slug));
    if (owner() && meta) {
      $('#o-lock').onclick = async () => { try { await api('POST', '/api/page/' + slug + '/lock', { locked: !meta.locked }); toast(meta.locked ? 'Unlocked' : 'Locked: only you can edit it'); await refresh(); } catch (e) { toast(why(e)); } };
      $('#o-del').onclick = async () => {
        if (!meta.deleted && !confirm('Delete "' + meta.title + '"? You can bring it back from All pages.')) return;
        try { await api('POST', '/api/page/' + slug + (meta.deleted ? '/undelete' : '/delete'), {}); toast(meta.deleted ? 'Page is back' : 'Page deleted'); await refresh(); } catch (e) { toast(why(e)); }
      };
      $('#o-move').onclick = async () => {
        const to = prompt('New title for this page. Its address changes to match, and the old address forwards here.', meta.title); if (!to || W.slugify(to) === slug) return;
        try { const d = await api('POST', '/api/page/' + slug + '/rename', { to }); await loadPages(); go(pageHref(d.slug)); toast('Moved'); } catch (e) { toast(why(e)); }
      };
    }
  }

  /* ---------- sheet frame ---------- */
  function sheet(inner, opts) {
    opts = opts || {};
    const zones = opts.zones === false ? '' : '<div class="zones" aria-hidden="true">' +
      ['1', '2', '3', '4'].map((z, i) => '<span style="top:2px;left:' + (12.5 + i * 25) + '%">' + z + '</span>').join('') +
      ['A', 'B', 'C'].map((z, i) => '<span style="left:3px;top:' + (16 + i * 33) + '%">' + z + '</span>').join('') + '</div>';
    return '<article class="sheet">' + zones + '<div class="frame">' + inner + '</div></article>';
  }
  function titleBlock(rows) {
    return '<div class="tb">' + rows.map((r) => '<div class="' + (r.cls || '') + '"><i>' + esc(r.k) + '</i><span>' + r.v + '</span></div>').join('') + '</div>';
  }
  function head(title, right) { return '<header class="ptitle"><h2>' + esc(title) + '</h2>' + (right ? '<div class="no">' + right + '</div>' : '') + '</header>'; }

  // page body: spec box floats right, contents list when there are 4+ headings
  function body(text) {
    const r = W.render(text, mdOpts);
    let toc = '';
    if (r.headings.length >= 4) {
      let n = 0;
      toc = '<nav class="toc"><b>contents</b>' + r.headings.map((h) => '<a class="l' + h.level + '" href="#' + h.id + '">' + (h.level === 3 ? '<i>' + String(++n).padStart(2, '0') + '</i>' : '') + esc(h.text) + '</a>').join('') + '</nav>';
    }
    const spec = r.spec ? '<aside class="specbox"><div class="dbar"><span class="lit">●</span>spec</div>' + r.specHtml + '</aside>' : '';
    return '<div class="doc">' + spec + toc + r.html + '</div>';
  }

  /* ---------- views ---------- */
  const view = () => $('#view');
  let seq = 0;

  async function showPage(slug, revN) {
    const my = ++seq;
    let d;
    try { d = revN ? await api('GET', '/api/page/' + slug + '/rev/' + revN) : await api('GET', '/api/page/' + slug); }
    catch (e) {
      if (my !== seq) return;
      if (e.status === 404 && !revN) return showMissing(slug, e.data || {});
      return showError(e);
    }
    if (my !== seq) return;
    const m = d.page, r = d.rev;
    const qs = new URLSearchParams(location.search);
    if (m.redirect && !revN && qs.get('redirect') !== 'no') { history.replaceState(null, '', href({ p: m.redirect, from: slug, h: location.hash.slice(1) })); return showPage(m.redirect, 0); }
    pages.set(slug, Object.assign(pages.get(slug) || {}, m));
    pageBar(slug, m, revN ? 'history' : 'read');
    document.title = m.title + ' · Hammi Wiki';
    const notes = [];
    const from = qs.get('from');
    if (from && W.slugify(from) === from && !revN) notes.push('<p class="note">You came here from <a href="' + href({ p: from, stay: 1 }) + '">' + esc(from) + '</a>, which moved to this page.</p>');
    if (m.redirect) notes.push('<p class="note">This address forwards to <a href="' + pageHref(m.redirect) + '">' + esc(m.redirect) + '</a>.</p>');
    if (revN) notes.push('<p class="note">This is <b>version ' + r.n + '</b> from ' + when(r.at, true) + ' by ' + esc(r.display || r.by) + '. <a href="' + pageHref(slug) + '">See the newest</a>' + (r.n !== m.rev && mayEdit() && !r.hidden ? ' or <a href="#" id="restore-this">go back to this version</a>' : '') + '.</p>');
    if (m.deleted) notes.push('<p class="note"><b>Deleted.</b> Only you can see this page. Press Restore to bring it back.</p>');
    if (m.locked && !revN) notes.push('<p class="note"><b>Locked.</b> Only the owner can edit this page.</p>');
    if (r.hidden) notes.push('<p class="note"><b>Hidden version.</b> ' + (owner() ? 'Only you can see this text.' : 'The owner hid this text.') + '</p>');
    const links = d.backlinks && d.backlinks.length ? '<div class="links"><b>pages that link here</b>' + d.backlinks.map((b) => '<a href="' + pageHref(b.slug) + '">' + esc(b.title) + '</a>').join('') + '</div>' : '<div class="links"></div>';
    const tb = titleBlock([
      { k: 'title', v: esc(m.title), cls: 'w2 big' }, { k: 'rev', v: revN ? r.n + ' / ' + m.rev : String(m.rev), cls: 'or' },
      { k: 'category', v: esc(CAT_NAMES[m.cat] || m.cat) }, { k: 'edited by', v: who(r.by, r.display) }, { k: 'date', v: when(r.at) },
      { k: 'sheet', v: 'No.' + sheetNo(slug) }, { k: 'started by', v: m.createdBy ? who(m.createdBy, m.createdBy) : '—' }, { k: 'size', v: (r.body ? r.body.length : 0).toLocaleString('en') + ' ch' },
    ]);
    view().innerHTML = sheet(head(m.title, 'sheet <b>' + sheetNo(slug) + '</b><br>' + (m.locked ? 'locked · ' : '') + 'rev ' + (revN ? r.n : m.rev)) + notes.join('') + (r.body == null ? '<div class="doc"><p class="empty">This version is hidden.</p></div>' : body(r.body)) + '<div class="foot">' + links + tb + '</div>');
    const rt = $('#restore-this');
    if (rt) rt.onclick = (ev) => { ev.preventDefault(); restore(slug, r.n); };
    markIndex(slug);
    afterRender();
  }

  function showMissing(slug, info) {
    pageBar(slug, null, 'read');
    document.title = titleFromSlug(slug) + ' · Hammi Wiki';
    const can = mayEdit();
    const msg = info.deleted ? 'This page was deleted.' : 'There\'s no page called <b>' + esc(titleFromSlug(slug)) + '</b> yet.';
    const act = can ? '<p><a class="k orange" style="height:36px;padding:0 18px" href="' + href({ p: slug, v: 'edit' }) + '">Start this page</a></p>'
      : me.account ? '<p class="empty">' + esc(WHY[me.banned ? 'banned' : 'owner_only']) + '</p>' : '<p><a class="k black" style="height:36px;padding:0 18px" href="/account/?back=' + encodeURIComponent('/wiki/' + href({ p: slug, v: 'edit' })) + '">Sign in to start it</a></p>';
    view().innerHTML = sheet(head(titleFromSlug(slug), 'sheet <b>—</b><br>not drawn yet') + '<div class="doc"><p>' + msg + '</p>' + act + '<p class="empty">Or look for it: <a href="' + href({ q: titleFromSlug(slug) }) + '">search the wiki</a>.</p></div>');
    markIndex(slug);
  }

  function showError(e) {
    bar([], '<b>error</b>');
    view().innerHTML = sheet(head('Not answering', 'sheet <b>—</b>') + '<div class="doc"><p>' + esc(why(e)) + '</p><p class="empty">The wiki lives on a small server that is sometimes restarting. Try again in a minute.</p><p><button class="k black" style="height:36px;padding:0 18px" id="retry">Try again</button></p></div>', { zones: false });
    $('#retry').onclick = () => boot();
  }

  /* ---------- editor ---------- */
  async function showEdit(slug, isNew) {
    const my = ++seq;
    let d = null;
    if (!isNew && slug) { try { d = await api('GET', '/api/page/' + slug); } catch (e) { if (e.status !== 404) return showError(e); } }
    if (my !== seq) return;
    const m = d && d.page, r = d && d.rev;
    if (!mayEdit() || (m && m.locked && !owner())) {
      if (m) pageBar(slug, m, 'edit'); else bar([], '<b>edit</b>');
      const reason = !me.account ? 'signed_out' : me.banned ? 'banned' : m && m.locked ? 'locked' : 'owner_only';
      view().innerHTML = sheet(head(m ? m.title : 'Edit', 'sheet <b>' + (m ? sheetNo(slug) : '—') + '</b>') + '<div class="doc"><p>' + esc(WHY[reason]) + '</p>' +
        (!me.account ? '<p><a class="k black" style="height:36px;padding:0 18px" href="/account/?back=' + encodeURIComponent('/wiki/' + location.search) + '">Sign in</a></p><p class="empty">No account yet? Making one takes a username and a password, or one press with Nookara.</p>' : '') + '</div>', { zones: false });
      return;
    }
    const params = new URLSearchParams(location.search);
    const startTitle = m ? m.title : (params.get('t') || (slug ? titleFromSlug(slug) : ''));
    const startCat = m ? m.cat : 'misc';
    const startBody = r && r.body != null ? r.body : '';
    let base = m ? m.rev : 0;
    if (m) pageBar(slug, m, 'edit'); else bar([{ label: 'Cancel', lb: 'new page', href: slug ? pageHref(slug) : './' }], '<b>new page</b>' + (slug ? ' / ' + esc(slug) : ''));
    document.title = (m ? 'Editing ' + m.title : 'New page') + ' · Hammi Wiki';
    view().innerHTML =
      '<div class="ed" id="ed">' +
        '<form class="display src" id="ed-form">' +
          '<div class="dbar"><span class="lit">●</span>' + (m ? 'editing · rev ' + m.rev : 'new page') + '<span class="r" id="ed-n">0 ch</span></div>' +
          '<div class="fields"><label><i>title</i><input id="ed-title" maxlength="80" required value="' + esc(startTitle) + '" placeholder="Page title"></label>' +
          '<label><i>category</i><select id="ed-cat">' + CATS.map((c) => '<option value="' + c + '"' + (c === startCat ? ' selected' : '') + '>' + esc(CAT_NAMES[c]) + '</option>').join('') + '</select></label></div>' +
          '<div class="tools" role="toolbar" aria-label="Formatting">' +
            '<button type="button" data-t="h" title="Heading">H</button><button type="button" data-t="b" title="Bold (Ctrl+B)"><b>B</b></button><button type="button" data-t="i" title="Italic (Ctrl+I)"><em>I</em></button>' +
            '<button type="button" data-t="code" title="Code">`c`</button><button type="button" data-t="wl" title="Link to a wiki page">[[ ]]</button><button type="button" data-t="link" title="Web link">link</button>' +
            '<button type="button" data-t="ul" title="List">• list</button><button type="button" data-t="spec" title="Spec box">spec</button><button type="button" data-t="table" title="Table">table</button><button type="button" data-t="img" title="Picture from hammi.ca">pic</button>' +
            '<button type="button" data-t="help" title="How to edit" style="margin-left:auto">help</button></div>' +
          '<textarea id="ed-body" spellcheck="true" placeholder="Write the page here. Look at How to edit for the marks.">' + esc(startBody) + '</textarea>' +
          '<label class="sum"><i>what did you change?</i><input id="ed-sum" maxlength="140" placeholder="' + (m ? 'Fixed a typo, added the boss list…' : 'Started the page') + '"></label>' +
          '<div class="acts"><span class="msg" id="ed-msg">' + (m ? 'Every version is kept.' : 'New pages show up in the index.') + '</span><button type="button" class="k grey prevk" id="ed-prev">Preview</button>' +
          '<a class="k grey" href="' + (m ? pageHref(slug) : './') + '" id="ed-cancel">Cancel</a><button class="k orange" id="ed-save">Save</button></div>' +
        '</form>' +
        '<div class="prev" id="ed-prevbox"></div>' +
      '</div>';
    const ta = $('#ed-body'), ti = $('#ed-title'), ca = $('#ed-cat'), msg = $('#ed-msg');
    let conflict = null;
    const preview = () => {
      $('#ed-n').textContent = ta.value.length.toLocaleString('en') + ' ch';
      const t = ti.value.trim() || 'Untitled';
      let extra = '';
      if (conflict) extra = '<p class="note"><b>Someone else saved version ' + conflict.n + ' while you were writing</b> (' + esc(conflict.display || conflict.by) + ', ' + when(conflict.at) + '). Below is what\'s different between theirs and yours. Fix it up on the left, and Save will put yours on top.</p><div class="diff">' + diffHtml(conflict.body || '', ta.value) + '</div>';
      $('#ed-prevbox').innerHTML = sheet(head(t, 'preview<br>' + esc(CAT_NAMES[ca.value])) + extra + (conflict ? '' : body(ta.value || '*Nothing here yet.*')), { zones: false });
    };
    let pt; const later = () => { dirty = true; clearTimeout(pt); pt = setTimeout(preview, 140); };
    preview(); dirty = false;
    ta.addEventListener('input', later); ti.addEventListener('input', later); ca.addEventListener('change', later);
    $('#ed-prev').onclick = () => { const on = $('#ed').classList.toggle('show-prev'); $('#ed-prev').textContent = on ? 'Write' : 'Preview'; if (on) preview(); };
    $$('.tools button').forEach((b) => b.addEventListener('click', () => tool(ta, b.dataset.t, later)));
    ta.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey) {
        if (e.key === 'b') { e.preventDefault(); tool(ta, 'b', later); }
        else if (e.key === 'i') { e.preventDefault(); tool(ta, 'i', later); }
      }
      if (e.key === 'Tab' && !e.shiftKey && !e.ctrlKey) { e.preventDefault(); insert(ta, '  ', '', ''); later(); }
    });
    $('#ed-form').addEventListener('keydown', (e) => { if ((e.ctrlKey || e.metaKey) && e.key === 's') { e.preventDefault(); $('#ed-form').requestSubmit(); } });
    let saving = false;
    $('#ed-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      if (saving) return;
      const title = ti.value.trim();
      if (!title) { msg.textContent = WHY.no_title; msg.className = 'msg err'; ti.focus(); return; }
      const target = m ? slug : (slug || W.slugify(title));
      if (!target) { msg.textContent = 'Use some letters or numbers in the title.'; msg.className = 'msg err'; return; }
      if (!m && pages.has(target) && !pages.get(target).deleted && !slug) { msg.innerHTML = 'There\'s already a page called that: <a href="' + pageHref(target) + '" style="color:var(--orange)">' + esc(pages.get(target).title) + '</a>.'; msg.className = 'msg err'; return; }
      saving = true; $('#ed-save').disabled = true; msg.textContent = 'saving…'; msg.className = 'msg';
      try {
        const res = await api('POST', '/api/page/' + target + '/save', { title, cat: ca.value, body: ta.value, summary: $('#ed-sum').value, base });
        dirty = false;
        await loadPages().catch(() => {});
        paintIndex(target);
        toast(res.same ? 'Nothing changed' : (m ? 'Saved version ' + res.rev : 'Page started'));
        go(pageHref(target), true);
      } catch (err) {
        saving = false; $('#ed-save').disabled = false;
        if (err.message === 'conflict' && err.data && err.data.rev) {
          conflict = err.data.rev; base = conflict.n;
          if ($('#ed').classList.contains('show-prev') === false && matchMedia('(max-width: 1100px)').matches) { $('#ed').classList.add('show-prev'); $('#ed-prev').textContent = 'Write'; }
          preview();
        }
        msg.textContent = why(err); msg.className = 'msg err';
      }
    });
    (m ? ta : ti).focus();
    if (m) { ta.setSelectionRange(0, 0); ta.scrollTop = 0; }
  }
  function insert(ta, before, after, placeholder) {
    const s = ta.selectionStart, e = ta.selectionEnd, sel = ta.value.slice(s, e) || placeholder;
    ta.focus();
    ta.setRangeText(before + sel + after, s, e, 'end');
    if (!ta.value.slice(s, e).length || sel === placeholder) { ta.selectionStart = s + before.length; ta.selectionEnd = s + before.length + sel.length; }
  }
  function lineStart(ta) { const s = ta.selectionStart; return s === 0 || ta.value[s - 1] === '\n' ? '' : '\n'; }
  function tool(ta, t, changed) {
    const nl = lineStart(ta);
    switch (t) {
      case 'h': insert(ta, nl + '## ', '', 'Heading'); break;
      case 'b': insert(ta, '**', '**', 'bold'); break;
      case 'i': insert(ta, '*', '*', 'italic'); break;
      case 'code': insert(ta, '`', '`', 'code'); break;
      case 'wl': insert(ta, '[[', ']]', 'Page name'); break;
      case 'link': insert(ta, '[', '](https://)', 'text'); break;
      case 'ul': insert(ta, nl + '- ', '', 'item'); break;
      case 'img': insert(ta, '![', '](https://hammi.ca/img/)', 'what it shows'); break;
      case 'spec': insert(ta, nl + ':::spec\nkind: ', '\nsince: ' + when(Date.now()) + '\n:::\n', 'browser · game'); break;
      case 'table': insert(ta, nl + '| name | what |\n|------|------|\n| ', ' |   |\n', 'thing'); break;
      case 'help': window.open(pageHref('how-to-edit'), '_blank', 'noopener'); return;
    }
    changed();
  }

  async function restore(slug, n) {
    if (!confirm('Go back to version ' + n + '? This saves it as a new version, so nothing is lost.')) return;
    try { const d = await api('POST', '/api/page/' + slug + '/restore', { rev: n }); toast('Back to version ' + n + ' (saved as ' + d.rev + ')'); await loadPages(); go(pageHref(slug), true); }
    catch (e) { toast(why(e)); }
  }

  /* ---------- history ---------- */
  async function showHistory(slug) {
    const my = ++seq;
    let d; try { d = await api('GET', '/api/page/' + slug + '/history'); } catch (e) { return my === seq && (e.status === 404 ? showMissing(slug, {}) : showError(e)); }
    if (my !== seq) return;
    const m = d.page;
    pageBar(slug, m, 'history');
    document.title = 'History of ' + m.title + ' · Hammi Wiki';
    const rows = d.history.map((h, i) => {
      const cur = h.n === m.rev;
      const ks = ['<a class="sm" href="' + href({ p: slug, rev: h.n }) + '">view</a>'];
      if (i < d.history.length - 1) ks.push('<a class="sm" href="' + href({ p: slug, v: 'diff', rev: h.n }) + '">diff</a>');
      if (!cur && mayEdit() && (!h.hidden || owner()) && !(m.locked && !owner())) ks.push('<button data-restore="' + h.n + '">go back</button>');
      if (owner() && !cur) ks.push('<button data-hide="' + h.n + '" data-on="' + (h.hidden ? 0 : 1) + '">' + (h.hidden ? 'unhide' : 'hide') + '</button>');
      return '<tr class="' + (cur ? 'cur ' : '') + (h.hidden ? 'hid' : '') + '"><td class="n">v' + h.n + '</td><td class="t" title="' + when(h.at, true) + '">' + when(h.at) + '</td><td>' + who(h.by, h.display) + '</td><td class="s">' + (h.hidden ? '<em>hidden</em>' : '') + esc(h.summary || '') + '</td><td class="d">' + delta(h.delta) + '</td><td class="ks">' + ks.join('') + '</td></tr>';
    }).join('');
    view().innerHTML = sheet(head(m.title, 'history<br><b>' + d.history.length + '</b> versions') +
      '<div class="tw"><table class="rows"><thead><tr><th>ver</th><th class="t">when</th><th>who</th><th>what changed</th><th style="text-align:right">size</th><th></th></tr></thead><tbody>' + rows + '</tbody></table></div>');
    $$('[data-restore]').forEach((b) => (b.onclick = () => restore(slug, +b.dataset.restore)));
    $$('[data-hide]').forEach((b) => (b.onclick = async () => {
      try { await api('POST', '/api/page/' + slug + '/hide', { rev: +b.dataset.hide, hidden: b.dataset.on === '1' }); toast(b.dataset.on === '1' ? 'Hidden' : 'Visible again'); showHistory(slug); } catch (e) { toast(why(e)); }
    }));
    markIndex(slug);
  }

  /* ---------- diff ---------- */
  function lcsDiff(a, b, eq) {
    // a and b are arrays. Returns [{t:'=',v}|{t:'-',v}|{t:'+',v}]
    let s = 0; while (s < a.length && s < b.length && eq(a[s], b[s])) s++;
    let ea = a.length, eb = b.length; while (ea > s && eb > s && eq(a[ea - 1], b[eb - 1])) { ea--; eb--; }
    const A = a.slice(s, ea), B = b.slice(s, eb), out = a.slice(0, s).map((v) => ({ t: '=', v }));
    if (A.length * B.length > 4e6) { A.forEach((v) => out.push({ t: '-', v })); B.forEach((v) => out.push({ t: '+', v })); }
    else {
      const n = A.length, m = B.length, L = Array.from({ length: n + 1 }, () => new Uint32Array(m + 1));
      for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = eq(A[i], B[j]) ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
      let i = 0, j = 0;
      while (i < n && j < m) { if (eq(A[i], B[j])) { out.push({ t: '=', v: A[i] }); i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) out.push({ t: '-', v: A[i++] }); else out.push({ t: '+', v: B[j++] }); }
      while (i < n) out.push({ t: '-', v: A[i++] }); while (j < m) out.push({ t: '+', v: B[j++] });
    }
    a.slice(ea).forEach((v) => out.push({ t: '=', v }));
    return out;
  }
  function wordDiff(x, y) {
    const tok = (s) => s.match(/\s+|[\w'’]+|[^\w\s]/g) || [];
    const d = lcsDiff(tok(x), tok(y), (p, q) => p === q);
    let l = '', r = '';
    let same = 0;
    for (const o of d) { if (o.t === '=') { same += o.v.length; l += esc(o.v); r += esc(o.v); } else if (o.t === '-') l += '<del>' + esc(o.v) + '</del>'; else r += '<ins>' + esc(o.v) + '</ins>'; }
    // mostly rewritten: marking single words is just noise, show the lines as they are
    if (same < 0.45 * Math.max(x.length, y.length)) return [esc(x), esc(y)];
    return [l, r];
  }
  function diffHtml(oldT, newT) {
    const d = lcsDiff(oldT.replace(/\n$/, '').split('\n'), newT.replace(/\n$/, '').split('\n'), (p, q) => p === q);
    // pair up removed + added runs for word-level marks
    const rows = [];
    for (let i = 0; i < d.length;) {
      if (d[i].t === '=') { rows.push({ t: '=', h: esc(d[i].v) }); i++; continue; }
      const rem = [], add = [];
      while (i < d.length && d[i].t === '-') rem.push(d[i++].v);
      while (i < d.length && d[i].t === '+') add.push(d[i++].v);
      const k = Math.min(rem.length, add.length);
      const rh = rem.map(esc), ah = add.map(esc);
      for (let j = 0; j < k; j++) { if (rem[j].length + add[j].length < 2000) { const [l, r] = wordDiff(rem[j], add[j]); rh[j] = l; ah[j] = r; } }
      rh.forEach((h) => rows.push({ t: '-', h })); ah.forEach((h) => rows.push({ t: '+', h }));
    }
    if (!rows.some((r) => r.t !== '=')) return '<div class="gap">no changes in the text</div>';
    const keep = rows.map(() => false);
    rows.forEach((r, i) => { if (r.t !== '=') for (let j = Math.max(0, i - 3); j <= Math.min(rows.length - 1, i + 3); j++) keep[j] = true; });
    let html = '', skipped = 0;
    rows.forEach((r, i) => {
      if (!keep[i]) { skipped++; return; }
      if (skipped) { html += '<div class="gap">··· ' + skipped + ' same line' + (skipped > 1 ? 's' : '') + '</div>'; skipped = 0; }
      html += '<div class="' + (r.t === '+' ? 'a' : r.t === '-' ? 'r' : '') + '">' + (r.h || ' ') + '</div>';
    });
    if (skipped) html += '<div class="gap">··· ' + skipped + ' same line' + (skipped > 1 ? 's' : '') + '</div>';
    return html;
  }
  async function showDiff(slug, n) {
    const my = ++seq;
    let cur, prev;
    try {
      cur = await api('GET', '/api/page/' + slug + '/rev/' + n);
      const hist = await api('GET', '/api/page/' + slug + '/history');
      const older = hist.history.filter((h) => h.n < n)[0];
      prev = older ? await api('GET', '/api/page/' + slug + '/rev/' + older.n) : null;
    } catch (e) { return my === seq && showError(e); }
    if (my !== seq) return;
    const m = cur.page, a = prev && prev.rev, b = cur.rev;
    pageBar(slug, m, 'history');
    document.title = 'Changes in ' + m.title + ' · Hammi Wiki';
    const hidden = (a && a.body == null) || b.body == null;
    const titleCh = a && a.title !== b.title ? '<p class="note">Title: <del>' + esc(a.title) + '</del> → <b>' + esc(b.title) + '</b></p>' : '';
    view().innerHTML = sheet(head(m.title, 'changes<br><b>v' + (a ? a.n : 0) + ' → v' + b.n + '</b>') +
      '<div class="dhead"><span>v' + (a ? a.n : '—') + ' · ' + (a ? esc(a.display || a.by) + ' · ' + when(a.at, true) : '') + '</span><span>→</span><span><b>v' + b.n + '</b> · ' + esc(b.display || b.by) + ' · ' + when(b.at, true) + '</span>' + (b.summary ? '<span>“' + esc(b.summary) + '”</span>' : '') + '<span>' + delta((b.body || '').length - ((a && a.body) || '').length) + '</span></div>' +
      titleCh + (hidden ? '<p class="empty">One of these versions is hidden.</p>' : '<div class="diff">' + diffHtml((a && a.body) || '', b.body || '') + '</div>') +
      '<p style="margin-top:18px;display:flex;gap:10px;flex-wrap:wrap"><a class="k grey" style="height:32px;padding:0 14px" href="' + href({ p: slug, rev: b.n }) + '">View v' + b.n + '</a><a class="k grey" style="height:32px;padding:0 14px" href="' + href({ p: slug, v: 'history' }) + '">All versions</a>' +
      (a && b.n === m.rev && mayEdit() && !(m.locked && !owner()) && a.body != null ? '<button class="k black" style="height:32px;padding:0 14px" id="undo-this">Undo this change</button>' : '') + '</p>');
    const u = $('#undo-this'); if (u) u.onclick = () => restore(slug, a.n);
    markIndex(slug);
  }

  /* ---------- recent, all, search ---------- */
  const KIND = { create: 'new', restore: 'went back', rollback: 'rollback', delete: 'deleted', undelete: 'restored', lock: 'lock', move: 'moved' };
  WHY.is_redirect = 'This address already forwards to another page.';
  async function showRecent(by) {
    const my = ++seq;
    let d; try { d = await api('GET', '/api/recent?limit=150' + (by ? '&by=' + encodeURIComponent(by) : '')); } catch (e) { return my === seq && showError(e); }
    if (my !== seq) return;
    bar([{ label: 'Recent', lb: 'changes', href: href({ v: 'recent' }), color: 'black', on: !by }, { label: 'All', lb: 'pages', href: href({ v: 'all' }) }], '<b>wiki</b> / recent changes' + (by ? ' / @' + esc(by) : ''));
    document.title = 'Recent changes · Hammi Wiki';
    const rows = d.recent.map((e) => {
      const edit = !['delete', 'undelete', 'lock'].includes(e.kind);
      return '<tr><td class="t" title="' + when(e.at, true) + '">' + when(e.at) + '</td><td><a href="' + pageHref(e.slug) + '">' + esc(e.title) + '</a></td><td>' + who(e.by, e.display) + '</td><td class="s">' + (KIND[e.kind] ? '<em>' + KIND[e.kind] + '</em>' : '') + esc(e.summary || '') + '</td><td class="d">' + (edit ? delta(e.delta) : '') + '</td><td class="ks">' + (edit && e.kind !== 'create' ? '<a class="sm" href="' + href({ p: e.slug, v: 'diff', rev: e.rev }) + '">diff</a>' : '') + '</td></tr>';
    }).join('');
    view().innerHTML = sheet(head(by ? 'Changes by @' + by : 'Recent changes', 'log<br><b>' + d.recent.length + '</b> entries') +
      (by ? '<p class="note"><a href="' + href({ v: 'recent' }) + '">Show everyone\'s changes</a>' + (owner() && by !== me.account.username ? ' · <a href="' + href({ v: 'owner', by }) + '">Owner desk for @' + esc(by) + '</a>' : '') + '</p>' : '') +
      (rows ? '<div class="tw"><table class="rows"><thead><tr><th class="t">when</th><th>page</th><th>who</th><th>what</th><th style="text-align:right">size</th><th></th></tr></thead><tbody>' + rows + '</tbody></table></div>' : '<p class="empty">Nothing yet.</p>'));
    markIndex(null);
  }
  function showAll() {
    ++seq;
    bar([{ label: 'Recent', lb: 'changes', href: href({ v: 'recent' }) }, { label: 'All', lb: 'pages', href: href({ v: 'all' }), color: 'black', on: true }], '<b>wiki</b> / all pages');
    document.title = 'All pages · Hammi Wiki';
    const groups = new Map(CATS.map((c) => [c, []]));
    for (const [slug, m] of pages) { if ((m.deleted && !owner()) || m.redirect) continue; (groups.get(m.cat) || groups.get('misc')).push([slug, m]); }
    let html = '<div class="cats">', n = 0;
    for (const [c, list] of groups) {
      if (!list.length) continue;
      list.sort((a, b) => a[1].title.localeCompare(b[1].title)); n += list.length;
      html += '<section><h4>' + esc(CAT_NAMES[c]) + '<span>' + list.length + '</span></h4>' + list.map(([s, m]) => '<a href="' + pageHref(s) + '"' + (m.deleted ? ' style="text-decoration:line-through;opacity:.6"' : '') + '>' + esc(m.title) + '<small>' + when(m.updated) + '</small></a>').join('') + '</section>';
    }
    html += '</div>';
    view().innerHTML = sheet(head('All pages', 'index<br><b>' + n + '</b> pages') + html + (mayEdit() ? '<p style="margin-top:10px"><a class="k orange" style="height:36px;padding:0 18px" href="?v=new">New page</a></p>' : ''));
    markIndex(null);
  }
  async function showSearch(q) {
    const my = ++seq;
    $('#q').value = q;
    bar([{ label: 'All', lb: 'pages', href: href({ v: 'all' }) }], '<b>wiki</b> / search');
    document.title = q + ' · search · Hammi Wiki';
    let d; try { d = await api('GET', '/api/search?q=' + encodeURIComponent(q)); } catch (e) { return my === seq && showError(e); }
    if (my !== seq) return;
    const words = q.toLowerCase().split(/\s+/).filter((w) => w.length > 1).map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    const mark = (s) => { let h = esc(s); if (words.length) h = h.replace(new RegExp('(' + words.map(esc).join('|') + ')', 'gi'), '<mark>$1</mark>'); return h; };
    const exact = W.slugify(q);
    const start = !has(exact) && exact && mayEdit() ? '<p class="note">No page called <b>' + esc(q) + '</b>. <a href="' + href({ p: exact, v: 'edit', t: q }) + '">Start it</a>.</p>' : '';
    view().innerHTML = sheet(head('Search', 'found<br><b>' + d.results.length + '</b>') + '<p class="dhead">for <b>“' + esc(q) + '”</b></p>' + start +
      (d.results.length ? '<div class="results">' + d.results.map((r) => '<a href="' + pageHref(r.slug) + '"><b>' + mark(r.title) + '</b><small>' + esc(CAT_NAMES[r.cat] || '') + ' · …' + mark(r.snip) + '…</small></a>').join('') + '</div>' : '<p class="empty">Nothing found.</p>'));
    markIndex(null);
  }

  /* ---------- owner desk ---------- */
  async function showOwner(prefill) {
    ++seq;
    if (!owner()) return showPage('main-page');
    bar([{ label: 'Recent', lb: 'changes', href: href({ v: 'recent' }) }], '<b>owner</b> / desk');
    document.title = 'Owner desk · Hammi Wiki';
    const bans = (me.bans || []);
    view().innerHTML = sheet(head('Owner desk', 'owner<br>only you see this') +
      '<p class="doc" style="font-size:14.5px">Every edit is kept, so most mistakes are fixed with History → go back. These are for when it gets worse than that.</p>' +
      '<div class="display owner"><div class="dbar"><span class="lit">●</span>moderation<span class="r">' + Object.keys(Object.fromEntries(pages)).length + ' pages</span></div><div class="grid2">' +
        '<div class="cell"><i>who can edit</i><p>' + (me.edit === 'owner' ? '<b style="color:var(--orange)">Only you.</b> Everyone else can read.' : 'Anyone signed in with a hammi.ca account.') + '</p><div class="row"><button class="k ' + (me.edit === 'owner' ? 'grey' : 'orange') + '" id="o-mode">' + (me.edit === 'owner' ? 'Open to members' : 'Only me') + '</button></div></div>' +
        '<div class="cell"><i>stop an account from editing</i><div class="row"><input id="o-user" placeholder="username" value="' + esc(prefill || '') + '"><button class="k black" id="o-ban">Ban</button><button class="k grey" id="o-unban">Unban</button></div><span class="bans">' + (bans.length ? 'banned: ' + bans.map((b) => '@' + esc(b)).join(', ') : 'nobody is banned') + '</span></div>' +
        '<div class="cell"><i>undo everything one account did</i><div class="row"><input id="o-rb-user" placeholder="username" value="' + esc(prefill || '') + '"><input id="o-rb-h" type="number" min="1" max="720" value="24" style="width:70px" title="hours back"><button class="k black" id="o-rb">Undo</button></div><p>Puts each page they touched in the last hours back to the version before them. Pages they started are deleted.</p></div>' +
      '</div></div>');
    $('#o-mode').onclick = async () => { try { const d = await api('POST', '/api/owner/settings', { edit: me.edit === 'owner' ? 'members' : 'owner' }); me.edit = d.edit; toast(d.edit === 'owner' ? 'Only you can edit now' : 'Members can edit again'); showOwner(); } catch (e) { toast(why(e)); } };
    const banCall = (path) => async () => { const u = $('#o-user').value.trim().replace(/^@/, ''); if (!u) return; try { const d = await api('POST', path, { username: u }); me.bans = d.bans; toast(path.endsWith('unban') ? '@' + u + ' can edit again' : '@' + u + ' can\'t edit now'); showOwner(); } catch (e) { toast(why(e)); } };
    $('#o-ban').onclick = banCall('/api/owner/ban'); $('#o-unban').onclick = banCall('/api/owner/unban');
    $('#o-rb').onclick = async () => {
      const u = $('#o-rb-user').value.trim().replace(/^@/, ''), h = +$('#o-rb-h').value || 24; if (!u) return;
      if (!confirm('Undo every edit by @' + u + ' from the last ' + h + ' hours?')) return;
      try { const d = await api('POST', '/api/owner/rollback', { username: u, hours: h }); toast(d.pages.length ? 'Undid ' + d.pages.length + ' page' + (d.pages.length > 1 ? 's' : '') : 'Nothing to undo'); await loadPages(); paintIndex(null); } catch (e) { toast(why(e)); }
    };
    markIndex(null);
  }

  /* ---------- router ---------- */
  function afterRender() {
    if (location.hash) { const el = document.getElementById(decodeURIComponent(location.hash.slice(1))); if (el) { el.scrollIntoView(); return; } }
  }
  function sideLeds(v) { ['new', 'recent', 'all', 'owner'].forEach((k) => { const l = $('#led-' + k); if (l) l.classList.toggle('on', v === k); }); }
  function render() {
    const q = new URLSearchParams(location.search);
    const v = q.get('v') || '', p = (q.get('p') || 'main-page').toLowerCase(), rev = +q.get('rev') || 0, search = q.get('q');
    $('#side').classList.remove('open'); $('#idx-led').classList.remove('on');
    sideLeds(v);
    if (search) return showSearch(search);
    if (v === 'recent') return showRecent(q.get('by'));
    if (v === 'all') return showAll();
    if (v === 'owner') return showOwner(q.get('by'));
    if (v === 'new') return showEdit('', true);
    const slug = W.slugify(p) || 'main-page';
    if (v === 'edit') return showEdit(slug, false);
    if (v === 'history') return showHistory(slug);
    if (v === 'diff' && rev) return showDiff(slug, rev);
    return showPage(slug, rev || 0);
  }
  function go(url, replace) {
    if (dirty && !confirm('Leave without saving your changes?')) return;
    dirty = false;
    history[replace ? 'replaceState' : 'pushState'](null, '', url);
    window.scrollTo(0, 0);
    render();
  }
  async function refresh() { await loadPages().catch(() => {}); paintIndex(null); render(); }
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a');
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target === '_blank') return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || url.pathname !== location.pathname) return;
    if (url.search === location.search && url.hash) return; // same page anchor: let the browser jump
    e.preventDefault();
    go(url.pathname + url.search + url.hash);
  });
  window.addEventListener('popstate', () => { if (dirty && !confirm('Leave without saving your changes?')) { return; } dirty = false; render(); });
  window.addEventListener('beforeunload', (e) => { if (dirty) { e.preventDefault(); e.returnValue = ''; } });
  $('#find').addEventListener('submit', (e) => { e.preventDefault(); const v = $('#q').value.trim(); if (v.length < 2) return; const s = W.slugify(v); go(has(s) ? pageHref(s) : href({ q: v })); });
  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); $('#q').focus(); }
  });

  async function boot() {
    try { await Promise.all([loadMe().catch((e) => { if (e.offline) throw e; }), loadPages()]); }
    catch (e) { paintAccount(); return showError(e); }
    paintAccount();
    paintIndex(null);
    $('#find-n').textContent = '/ to search';
    if (!mayEdit()) { $('#k-new').title = me.account ? WHY[me.banned ? 'banned' : 'owner_only'] : 'Sign in to start a page'; }
    render();
  }
  window.__wk = { get me() { return me; }, get pages() { return pages; }, diffHtml };
  boot();
})();
