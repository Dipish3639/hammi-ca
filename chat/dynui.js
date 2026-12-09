// Hammi Chat: Ember dynamic UI (Ember PROTOCOL 18.4). Draws the parts a plugin's page, or a bot's message, is made of.
// Everything a plugin sends is data: text is escaped, colours are checked, pictures only load from http(s).
// DynUI.html(nodes, scope, ctx) gives the HTML; what people type and press is handled here by one set of listeners.
// ctx: { act(body) -> Promise<answer>, older(logId), logs, offline, pluginIcon, gap, toast(text, ok), confirm(o) -> Promise<bool>, redraw() }
(() => {
  const ICONS = window.DY_ICONS || {};
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const hex = c => (/^#[0-9a-f]{6}$/i.test(c || '') ? c : '');
  const web = u => /^https?:\/\//i.test(String(u || ''));
  const TONES = ['neutral', 'accent', 'success', 'warning', 'danger', 'muted'];
  const tone = t => (TONES.includes(t) ? t : 'neutral');
  const ERR = {
    plugin_offline: "The plugin isn't connected right now.", plugin_timeout: "The plugin didn't answer in time.", bot_offline: "That bot isn't online right now.",
    bot_timeout: "The bot didn't answer in time.", app_offline: "That app isn't connected any more.", app_timeout: "The app didn't answer in time.",
    unknown_action: 'This just changed. Have another look and try again.', action_disabled: "That can't be used right now.",
    invalid_values: 'Check what you filled in.', rate_limited: 'Slow down a little.', not_a_member: "You're not in that server.",
  };
  const errText = e => ERR[e?.message] || ERR[e?.data?.error] || `That did not work (${e?.message || 'error'}).`;

  // ── per scope: the parts drawn last, what was typed, what is wrong, what is busy ──
  const scopes = new Map(), keyOf = new Map();
  let nextKey = 0;
  function st(scope) {
    let x = scopes.get(scope);
    if (!x) { x = { scope, k: 's' + (++nextKey).toString(36), nodes: [], typed: {}, errors: {}, busy: null, units: {}, stick: {}, ctx: {} }; scopes.set(scope, x); keyOf.set(x.k, x); }
    return x;
  }

  // ── inputs and their values ──
  const INPUTS = ['input', 'number', 'slider', 'toggle', 'select', 'radio', 'checkboxes', 'duration', 'datetime'];
  const isInput = n => INPUTS.includes(n?.type);
  const many = n => n.type === 'checkboxes' || (n.type === 'select' && n.multiple === true);
  const opts = n => (Array.isArray(n.options) ? n.options : []).map(o => (typeof o === 'string' ? { value: o, label: o } : { ...o, label: o.label ?? String(o.value) }));
  function walk(nodes, fn, form = null) {
    for (const n of nodes || []) {
      if (!n || typeof n !== 'object') continue;
      if (fn(n, form) === false) return false;
      if (Array.isArray(n.children) && walk(n.children, fn, n.type === 'form' ? n : form) === false) return false;
    }
    return true;
  }
  const inputs = (nodes, noForms) => { const out = []; (function go(list) { for (const n of list || []) { if (isInput(n)) out.push(n); else if (Array.isArray(n?.children) && !(noForms && n.type === 'form')) go(n.children); } })(nodes); return out; };
  const start = n => (n.type === 'toggle' ? n.value === true : many(n) ? (Array.isArray(n.value) ? n.value : []) : n.type === 'slider' ? (n.value ?? n.min ?? 0) : (n.value ?? ''));
  const valueOf = (x, n) => (Object.prototype.hasOwnProperty.call(x.typed, n.id) ? x.typed[n.id] : start(n));
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  function find(nodes, id) { let hit = null, form = null; walk(nodes, (n, f) => { if (n.id === id) { hit = n; form = f; return false; } return true; }); return hit ? { n: hit, form } : null; }
  // a button sends the inputs of its form, or the ones in no form
  function sentWith(nodes, id) { const f = find(nodes, id); if (!f) return []; return f.form ? inputs(f.form.children) : inputs(nodes, true); }
  // a new view keeps what I typed, unless the input is gone, changed kind, or the plugin gave it a new value
  function keep(before, after, typed) {
    const old = new Map(inputs(before).map(n => [n.id, n])), out = {};
    for (const n of inputs(after)) { const o = old.get(n.id); if (o && n.id in typed && o.type === n.type && same(start(o), start(n))) out[n.id] = typed[n.id]; }
    return out;
  }
  const UNIT = { minutes: 60, hours: 3600, days: 86400, weeks: 604800 };
  const unitsOf = n => { const u = (Array.isArray(n.units) && n.units.length ? n.units : ['hours', 'days', 'weeks']).filter(x => UNIT[x]); return u.length ? u : ['hours']; };
  const bestUnit = (secs, units) => [...units].sort((a, b) => UNIT[b] - UNIT[a]).find(u => secs > 0 && secs % UNIT[u] === 0) || units[0];
  const lenText = s => { const u = ['weeks', 'days', 'hours', 'minutes'].find(k => s >= UNIT[k] && s % UNIT[k] === 0); return u ? `${s / UNIT[u]} ${u}` : `${s} seconds`; };
  const two = v => String(v).padStart(2, '0');
  function toInput(mode, v) {
    if (v === '' || v == null || !Number.isFinite(Number(v))) return '';
    if (mode === 'time') { const s = Math.min(86399, Math.max(0, Math.round(Number(v)))); return `${two(Math.floor(s / 3600))}:${two(Math.floor(s / 60) % 60)}`; }
    const d = new Date(Number(v)); if (isNaN(d)) return '';
    const day = `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`;
    return mode === 'date' ? day : `${day}T${two(d.getHours())}:${two(d.getMinutes())}`;
  }
  function fromInput(mode, t) {
    if (!t) return '';
    if (mode === 'time') { const [h, m] = t.split(':').map(Number); return Number.isFinite(h) && Number.isFinite(m) ? h * 3600 + m * 60 : ''; }
    const at = new Date(mode === 'date' ? `${t}T00:00` : t).getTime();
    return Number.isFinite(at) ? at : '';
  }
  const blank = v => v === undefined || v === null || v === '' || (Array.isArray(v) && !v.length);
  // the same checks the homeserver makes again
  function problem(n, v) {
    if (n.disabled || n.type === 'toggle') return null;
    if (many(n)) { const least = Math.max(n.min || 0, n.required ? 1 : 0), got = (v || []).length; return got < least ? (least === 1 ? 'Pick at least one.' : `Pick at least ${least}.`) : n.max && got > n.max ? `Pick at most ${n.max}.` : null; }
    if (blank(v) || (n.type === 'input' && n.required && !String(v).trim())) return n.required ? (n.type === 'select' || n.type === 'radio' ? 'Pick one.' : 'This is needed.') : null;
    if (n.type === 'duration' || n.type === 'datetime') {
      const x = Number(v);
      if (!Number.isFinite(x)) return n.type === 'duration' ? 'This needs to be a length of time.' : 'This needs to be a date or time.';
      if (n.type === 'datetime' && n.mode === 'time' && (x < 0 || x > 86399)) return 'This needs to be a time of day.';
      if (n.min !== undefined && x < n.min) return n.type === 'duration' ? `At least ${lenText(n.min)}.` : 'That is too early.';
      if (n.max !== undefined && x > n.max) return n.type === 'duration' ? `At most ${lenText(n.max)}.` : 'That is too late.';
      return null;
    }
    if (n.type === 'number' || n.type === 'slider') { const x = Number(v); return !Number.isFinite(x) ? 'This needs to be a number.' : n.min !== undefined && x < n.min ? `At least ${n.min}.` : n.max !== undefined && x > n.max ? `At most ${n.max}.` : null; }
    if (n.type === 'input' && n.min_length && String(v).length < n.min_length) return `At least ${n.min_length} characters.`;
    return null;
  }

  // ── times that count by themselves ──
  const span = ms => { const s = Math.max(0, Math.floor(ms / 1000)), d = Math.floor(s / 86400), h = Math.floor(s / 3600) % 24, m = Math.floor(s / 60) % 60; return d ? `${d}d ${h}h ${m}m` : h ? `${h}h ${m}m` : m ? `${m}m ${two(s % 60)}s` : `${s}s`; };
  function rel(at, now) {
    const past = now >= at, s = Math.abs(now - at) / 1000;
    if (s < 45) return past ? 'just now' : 'in a moment';
    const [n, u] = s < 3600 ? [Math.max(1, Math.round(s / 60)), 'minute'] : s < 86400 ? [Math.round(s / 3600), 'hour'] : [Math.round(s / 86400), 'day'];
    const t = `${n} ${u}${n === 1 ? '' : 's'}`;
    return past ? `${t} ago` : `in ${t}`;
  }
  function timeText(style, at, now) {
    if (style === 'duration') return span(now - at);
    if (style === 'countdown') return now >= at ? 'over' : span(at - now);
    if (style === 'date') return new Date(at).toLocaleDateString([], { year: 'numeric', month: 'long', day: 'numeric' });
    if (style === 'time') return new Date(at).toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
    return rel(at, now);
  }
  setInterval(() => { const now = Date.now(); document.querySelectorAll('[data-dyt]').forEach(el => { const t = timeText(el.dataset.dyt, Number(el.dataset.at), now); if (el.textContent !== t) el.textContent = t; }); }, 1000);

  // ── drawing ──
  const icon = (name, size = 15) => (ICONS[name] ? `<svg class="dyi" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]}</svg>` : '');
  function rich(v) {
    if (!Array.isArray(v)) return v == null ? '' : esc(v);
    return v.map(p => {
      if (!p || typeof p !== 'object') return '';
      const css = [hex(p.color) && `color:${hex(p.color)}`, p.b && 'font-weight:600', p.i && 'font-style:italic', (p.u || p.s) && `text-decoration:${[p.u && 'underline', p.s && 'line-through'].filter(Boolean).join(' ')}`].filter(Boolean).join(';');
      const st = css ? ` style="${css}"` : '';
      if (p.link && web(p.link)) return `<a href="${esc(p.link)}" data-dyurl="${esc(p.link)}" title="${esc(p.link)}"${st}>${esc(p.text)}</a>`;
      return p.code ? `<code${st}>${esc(p.text)}</code>` : `<span${st}>${esc(p.text)}</span>`;
    }).join('');
  }
  const plain = v => (Array.isArray(v) ? v.map(p => p?.text || '').join('') : String(v ?? ''));
  function pic(src, cls, size, pixelated, ctx) {
    const u = src === 'plugin:icon' ? ctx.pluginIcon : src;
    if (!web(u)) return '';
    return `<img class="${cls}${pixelated ? ' px' : ''}" src="${esc(u)}" alt="" ${size ? `width="${size}" height="${size}" ` : ''}loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">`;
  }
  const badge = b => `<span class="dybadge t-${tone(b.tone)}"${hex(b.color) ? ` style="--t:${hex(b.color)}"` : ''}>${icon(b.icon, 12)}${esc(b.text)}</span>`;
  const badges = list => (Array.isArray(list) && list.length ? `<span class="dybadges">${list.slice(0, 8).map(badge).join('')}</span>` : '');
  const GAP = g => (['none', 'small', 'medium', 'large'].includes(g) ? g : '');

  function field(x, n, inner, { row = false, label = true } = {}) {
    const bad = x.errors[n.id];
    const head = label && (n.label || n.hint) ? `<span class="dyfl">${n.label ? `<span class="dylabel">${esc(n.label)}${n.required ? '<i> *</i>' : ''}</span>` : ''}${n.hint ? `<small class="dyhint">${esc(n.hint)}</small>` : ''}</span>` : '';
    return `<div class="dyfield${row ? ' row' : ''}${bad ? ' bad' : ''}${n.disabled ? ' off' : ''}" data-f="${esc(n.id)}">${head}${inner}<small class="dyerr">${bad ? esc(bad) : ''}</small></div>`;
  }
  const at = (x, n, kind) => `data-s="${x.k}" data-i="${esc(n.id)}" data-kind="${kind}"`;
  function pickSummary(x, n) {
    const v = valueOf(x, n), list = opts(n), picked = many(n) ? v : v === '' ? [] : [v];
    const chips = picked.map(val => { const o = list.find(y => y.value === val); return o ? `<span class="dychip">${mark(n, o)}${esc(o.label)}</span>` : ''; }).join('');
    return chips || `<span class="dyph">${esc(n.placeholder || (many(n) ? 'pick some' : 'pick one'))}</span>`;
  }
  function mark(n, o) {
    if (n.source === 'roles' || hex(o.color)) return `<i class="dymark" style="background:${hex(o.color) || 'var(--g-mute)'}"></i>`;
    if (n.source === 'channels') return '<i class="dymark hash">#</i>';
    if (n.source === 'voice_channels') return '<i class="dymark hash">◖</i>';
    return '';
  }
  function inputHtml(x, n) {
    const v = valueOf(x, n), dis = n.disabled ? ' disabled' : '', key = `${x.k}|${n.id}`;
    switch (n.type) {
      case 'input': {
        const a = `class="dyin" ${at(x, n, 'text')} data-key="${esc(key)}" placeholder="${esc(n.placeholder || '')}"${n.max_length ? ` maxlength="${Number(n.max_length) || 500}"` : ''} autocomplete="off"${n.history ? ' spellcheck="false"' : ''}${dis}`;
        return field(x, n, n.multiline ? `<textarea rows="4" ${a}>${esc(v)}</textarea>` : `<input ${a} value="${esc(v)}">`);
      }
      case 'number': return field(x, n, `<input class="dyin num" type="number" inputmode="decimal" ${at(x, n, 'number')} data-key="${esc(key)}" value="${esc(v)}" placeholder="${esc(n.placeholder || '')}"${n.min !== undefined ? ` min="${Number(n.min)}"` : ''}${n.max !== undefined ? ` max="${Number(n.max)}"` : ''} step="${Number(n.step) || 'any'}"${dis}>`);
      case 'slider': {
        const min = Number(n.min ?? 0), max = Number(n.max ?? 100);
        return field(x, n, `<div class="dyslider"><input type="range" ${at(x, n, 'slider')} data-key="${esc(key)}" min="${min}" max="${max}" step="${Number(n.step) || 1}" value="${esc(v)}"${dis}><output>${esc(v)}</output></div>`);
      }
      case 'toggle': return field(x, n, `<button type="button" role="switch" aria-checked="${!!v}" class="dysw${v ? ' on' : ''}" ${at(x, n, 'toggle')}${dis}><i></i></button>`, { row: true });
      case 'select': {
        if (n.source || many(n)) return pickerHtml(x, n);
        const list = opts(n), groups = [...new Set(list.map(o => o.group).filter(Boolean))];
        const o = (y, i) => `<option value="${i}"${y.value === v ? ' selected' : ''}${y.disabled ? ' disabled' : ''}>${esc(y.label)}</option>`;
        const idx = list.map((y, i) => [y, i]);
        return field(x, n, `<select class="dyin" ${at(x, n, 'select')} data-key="${esc(key)}"${dis}>${v === '' || !n.required ? `<option value=""${v === '' ? ' selected' : ''}${n.required ? ' disabled' : ''}>${esc(n.placeholder || 'pick one')}</option>` : ''}${idx.filter(([y]) => !y.group).map(([y, i]) => o(y, i)).join('')}${groups.map(g => `<optgroup label="${esc(g)}">${idx.filter(([y]) => y.group === g).map(([y, i]) => o(y, i)).join('')}</optgroup>`).join('')}</select>`);
      }
      case 'radio': case 'checkboxes': {
        if (n.source) return pickerHtml(x, n);
        const m = n.type === 'checkboxes', list = opts(n);
        const rows = list.map((o, i) => { const on = m ? v.includes(o.value) : v === o.value, full = m && !on && n.max && v.length >= n.max; return `<label class="dyopt${on ? ' on' : ''}${n.disabled || o.disabled || full ? ' off' : ''}"><input type="${m ? 'checkbox' : 'radio'}" name="${x.k}-${esc(n.id)}" ${at(x, n, 'opt')} data-o="${i}"${on ? ' checked' : ''}${n.disabled || o.disabled || full ? ' disabled' : ''}><i class="${m ? 'dyck' : 'dydot'}"></i><span><b>${esc(o.label)}</b>${o.hint ? `<small>${esc(o.hint)}</small>` : ''}</span></label>`; }).join('');
        return field(x, n, `<div class="dyopts">${rows}</div>`);
      }
      case 'duration': {
        const units = unitsOf(n), unit = x.units[n.id] || (x.units[n.id] = bestUnit(Number(n.value) || 0, units)), shown = v === '' || v == null ? '' : Number((Number(v) / UNIT[unit]).toFixed(2));
        return field(x, n, `<div class="dydur"><input class="dyin num" type="number" min="0" step="any" ${at(x, n, 'dur')} data-key="${esc(key)}" value="${esc(shown)}"${dis}><select class="dyin" ${at(x, n, 'unit')}${dis}>${units.map(u => `<option value="${u}"${u === unit ? ' selected' : ''}>${u}</option>`).join('')}</select></div>`);
      }
      case 'datetime': {
        const mode = ['date', 'time'].includes(n.mode) ? n.mode : 'datetime';
        return field(x, n, `<input class="dyin" type="${mode === 'datetime' ? 'datetime-local' : mode}" ${at(x, n, 'date')} data-mode="${mode}" data-key="${esc(key)}" value="${esc(toInput(mode, v))}"${mode !== 'time' && n.min !== undefined ? ` min="${esc(toInput(mode, n.min))}"` : ''}${mode !== 'time' && n.max !== undefined ? ` max="${esc(toInput(mode, n.max))}"` : ''}${dis}>`);
      }
    }
    return '';
  }
  // roles, channels, members, and any list that picks several: a drop-down list with a search
  function pickerHtml(x, n) {
    const v = valueOf(x, n), m = many(n), list = opts(n), picked = m ? v : [v], full = m && n.max && v.length >= n.max;
    const groups = [...new Set(list.map(o => o.group || ''))];
    const row = (o, i) => { const on = picked.includes(o.value), off = n.disabled || o.disabled || (m && !on && full); return `<label class="dypo${on ? ' on' : ''}${off ? ' off' : ''}" data-txt="${esc(`${o.label} ${o.group || ''}`.toLowerCase())}"><input type="${m ? 'checkbox' : 'radio'}" name="${x.k}-${esc(n.id)}" ${at(x, n, 'pick')} data-o="${i}"${on ? ' checked' : ''}${off ? ' disabled' : ''}>${mark(n, o)}<span>${esc(o.label)}</span></label>`; };
    const body = !list.length ? '<p class="dyempty">Nothing to pick yet.</p>' : groups.map(g => `${g ? `<small class="dypg">${esc(g)}</small>` : ''}${list.map((o, i) => [o, i]).filter(([o]) => (o.group || '') === g).map(([o, i]) => row(o, i)).join('')}`).join('');
    return field(x, n, `<details class="dypick"${n.disabled ? ' data-off="1"' : ''}><summary class="dyin" data-sum="${x.k}|${esc(n.id)}">${pickSummary(x, n)}</summary><div class="dypop">${list.length > 8 ? `<input class="dyin dyfind" placeholder="search" data-kind="find" aria-label="Search">` : ''}<div class="dypl">${body}</div></div></details>`);
  }

  const BTN = { primary: 'pri', secondary: '', danger: 'red', link: 'lnk' };
  function buttonHtml(x, n, ctx) {
    const busy = n.id && x.busy === n.id, off = n.disabled || (n.id && (!!x.busy || ctx.offline));
    const kind = web(n.url) ? `data-kind="url" data-url="${esc(n.url)}"` : n.copy !== undefined ? `data-kind="copy" data-copy="${esc(n.copy)}"` : `data-kind="btn"`;
    return `<button type="button" class="dyb ${BTN[n.style] ?? ''}${busy ? ' busy' : ''}" data-s="${x.k}" data-i="${esc(n.id || '')}" ${kind}${off ? ' disabled' : ''}${n.id && ctx.offline ? ' title="The plugin isn\'t connected right now."' : web(n.url) ? ` title="${esc(n.url)}"` : ''}>${busy ? '<i class="dyspin"></i>' : icon(n.icon, 14)}<span>${esc(n.label || '')}</span>${web(n.url) ? ' ↗' : ''}</button>`;
  }
  function listHtml(x, n, ctx) {
    const items = Array.isArray(n.items) ? n.items.slice(0, 200) : [];
    if (!items.length) return n.empty ? `<p class="dyempty">${rich(n.empty)}</p>` : '';
    const inner = it => `${it.image ? pic(it.image, 'dyipic', 32, it.pixelated, ctx) : it.icon ? `<span class="dyiico t-${tone(it.tone)}">${icon(it.icon, 18)}</span>` : ''}<span class="dyitxt"><b>${rich(it.title)}</b>${it.text ? `<small>${rich(it.text)}</small>` : ''}</span>${badges(it.badges)}`;
    return `<div class="dylist${n.layout === 'grid' ? ' grid' : ''}">${items.map((it, i) => (n.id ? `<button type="button" class="dyitem${it.tone ? ` t-${tone(it.tone)}` : ''}" data-s="${x.k}" data-i="${esc(n.id)}" data-kind="item" data-o="${i}"${x.busy || ctx.offline ? ' disabled' : ''}>${inner(it)}</button>` : `<div class="dyitem${it.tone ? ` t-${tone(it.tone)}` : ''}">${inner(it)}</div>`)).join('')}</div>`;
  }
  const clock = t => new Date(t).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
  function logHtml(x, n, ctx) {
    const l = ctx.logs?.[n.id], lines = l?.lines || [];
    return `<div class="dylog${n.tall ? ' tall' : ''}"><div class="dyloglines" data-s="${x.k}" data-log="${esc(n.id)}" tabindex="0" role="log">${l?.has_more ? `<button type="button" class="dyolder" data-s="${x.k}" data-i="${esc(n.id)}" data-kind="older">show older lines</button>` : ''}${lines.length ? lines.map(y => `<div class="dyline${y.tone ? ` t-${tone(y.tone)}` : ''}"><time title="${esc(new Date(y.t).toLocaleString())}">${esc(clock(y.t))}</time>${y.label ? `<b>${esc(y.label)}</b>` : ''}<span>${rich(y.text)}</span>${y.by ? `<em>${y.by.avatar ? pic(y.by.avatar, 'dyby', 14, false, ctx) : ''}${esc(y.by.name)}</em>` : ''}</div>`).join('') : `<p class="dyempty">${rich(n.empty || 'Nothing here yet.')}</p>`}</div></div>`;
  }

  // ── charts, drawn as svg ──
  const PALETTE = ['var(--orange)', '#9a9a96', '#e9e9e6', '#5c8fd6', '#b8b8b4', '#6b6b68'];
  const TONE_C = { accent: 'var(--orange)', success: '#5fb36b', warning: '#e0a83a', danger: '#e5533d', neutral: '#9a9a96', muted: '#5c5c5a' };
  const colorOf = (s, i) => hex(s.color) || TONE_C[s.tone] || PALETTE[i % PALETTE.length];
  function fmtNum(v, f) {
    if (f === 'percent') return `${+Number(v).toFixed(1)}%`;
    if (f === 'duration') { const s = Math.round(v); return s >= 3600 ? `${Math.floor(s / 3600)}h ${Math.floor(s / 60) % 60}m` : s >= 60 ? `${Math.floor(s / 60)}m ${s % 60}s` : `${s}s`; }
    const a = Math.abs(v);
    return a >= 1e6 ? `${+(v / 1e6).toFixed(1)}M` : a >= 1e4 ? `${+(v / 1e3).toFixed(1)}K` : String(+Number(v).toFixed(2));
  }
  function ticks(lo, hi) {
    if (hi === lo) hi = lo + 1;
    const raw = (hi - lo) / 4, mag = 10 ** Math.floor(Math.log10(raw)), step = [1, 2, 2.5, 5, 10].map(k => k * mag).find(k => k >= raw) || raw;
    const a = Math.floor(lo / step) * step, b = Math.ceil(hi / step) * step, out = [];
    for (let v = a; v <= b + step / 2; v += step) out.push(+v.toFixed(10));
    return out;
  }
  function chartHtml(n) {
    const labels = (Array.isArray(n.labels) ? n.labels : []).map(plain), series = (Array.isArray(n.series) ? n.series : []).filter(s => Array.isArray(s.values)).slice(0, 6), f = n.format;
    const H = n.height === 'small' ? 140 : n.height === 'large' ? 300 : 210, W = 560;
    const title = n.title ? `<div class="dychart-t">${rich(n.title)}</div>` : '';
    const legend = series.length > 1 || n.kind === 'pie' ? `<div class="dylegend">${(n.kind === 'pie' ? labels.map((l, i) => ({ name: l, c: PALETTE[i % PALETTE.length] })) : series.map((s, i) => ({ name: plain(s.name), c: colorOf(s, i) }))).map(s => `<span><i style="background:${s.c}"></i>${esc(s.name)}</span>`).join('')}</div>` : '';
    if (!labels.length || !series.length) return `<div class="dychart">${title}<p class="dyempty">No data.</p></div>`;
    if (n.kind === 'pie') {
      const vals = series[0].values.map(v => Math.max(0, Number(v) || 0)), sum = vals.reduce((a, b) => a + b, 0) || 1, r = 80, cx = 100, cy = 100;
      let a0 = -Math.PI / 2;
      const slices = vals.map((v, i) => {
        const a1 = a0 + (v / sum) * Math.PI * 2, big = a1 - a0 > Math.PI ? 1 : 0;
        const d = v >= sum ? `M${cx} ${cy - r}A${r} ${r} 0 1 1 ${cx - 0.01} ${cy - r}Z` : `M${cx} ${cy}L${cx + r * Math.cos(a0)} ${cy + r * Math.sin(a0)}A${r} ${r} 0 ${big} 1 ${cx + r * Math.cos(a1)} ${cy + r * Math.sin(a1)}Z`;
        a0 = a1;
        return `<path d="${d}" fill="${PALETTE[i % PALETTE.length]}" stroke="var(--glass)" stroke-width="1.5"><title>${esc(labels[i])}: ${esc(fmtNum(v, f))} (${Math.round((v / sum) * 100)}%)</title></path>`;
      }).join('');
      return `<div class="dychart">${title}<svg class="dysvg pie" viewBox="0 0 200 200" role="img">${slices}<circle cx="${cx}" cy="${cy}" r="40" fill="var(--glass)"/></svg>${legend}</div>`;
    }
    const stacked = n.stacked && (n.kind === 'bar' || n.kind === 'area');
    const num = v => (Number.isFinite(Number(v)) ? Number(v) : 0);
    const tops = labels.map((_, i) => (stacked ? series.reduce((a, s) => a + Math.max(0, num(s.values[i])), 0) : Math.max(...series.map(s => num(s.values[i])))));
    const lows = labels.map((_, i) => Math.min(0, ...series.map(s => num(s.values[i]))));
    const tk = ticks(Math.min(0, ...lows), Math.max(...tops, 0));
    const lo = tk[0], hi = tk[tk.length - 1], L = 46, R = 8, T = 8, B = 24;
    if (n.kind === 'bar' && n.horizontal) {
      const rowH = 22, h = labels.length * rowH + T + B, lw = 110, pw = W - lw - R;
      const x = v => lw + ((v - lo) / (hi - lo)) * pw;
      let bars = '';
      labels.forEach((lab, i) => {
        let acc = 0;
        series.forEach((s, j) => {
          const v = num(s.values[i]), bh = stacked ? rowH - 8 : (rowH - 8) / series.length, y = T + i * rowH + 4 + (stacked ? 0 : j * bh);
          const x0 = x(stacked ? acc : 0), x1 = x(stacked ? acc + v : v); acc += stacked ? v : 0;
          bars += `<rect x="${Math.min(x0, x1)}" y="${y}" width="${Math.max(1, Math.abs(x1 - x0))}" height="${bh}" fill="${colorOf(s, j)}"><title>${esc(lab)} · ${esc(plain(s.name))}: ${esc(fmtNum(v, f))}</title></rect>`;
        });
        bars += `<text x="${lw - 6}" y="${T + i * rowH + rowH / 2 + 4}" text-anchor="end">${esc(lab.slice(0, 18))}</text>`;
      });
      const grid = tk.map(v => `<line x1="${x(v)}" x2="${x(v)}" y1="${T}" y2="${h - B}"/><text x="${x(v)}" y="${h - B + 14}" text-anchor="middle">${esc(fmtNum(v, f))}</text>`).join('');
      return `<div class="dychart">${title}<svg class="dysvg" viewBox="0 0 ${W} ${h}" role="img"><g class="grid">${grid}</g>${bars}</svg>${legend}</div>`;
    }
    const pw = W - L - R, ph = H - T - B, y = v => T + ph - ((v - lo) / (hi - lo)) * ph, step = pw / labels.length;
    const grid = tk.map(v => `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}"/><text x="${L - 6}" y="${y(v) + 3}" text-anchor="end">${esc(fmtNum(v, f))}</text>`).join('');
    const every = Math.max(1, Math.ceil(labels.length / 10));
    const xl = labels.map((lab, i) => (i % every ? '' : `<text x="${L + step * i + step / 2}" y="${H - 8}" text-anchor="middle">${esc(lab.slice(0, 12))}</text>`)).join('');
    let marks = '';
    if (n.kind === 'bar') {
      labels.forEach((lab, i) => {
        let acc = 0;
        series.forEach((s, j) => {
          const v = num(s.values[i]), bw = stacked ? step * 0.7 : (step * 0.8) / series.length, bx = L + step * i + (stacked ? step * 0.15 : step * 0.1 + j * bw);
          const y0 = y(stacked ? acc : 0), y1 = y(stacked ? acc + v : v); acc += stacked ? v : 0;
          marks += `<rect x="${bx}" y="${Math.min(y0, y1)}" width="${Math.max(1, bw - 1)}" height="${Math.max(1, Math.abs(y1 - y0))}" fill="${colorOf(s, j)}"><title>${esc(lab)} · ${esc(plain(s.name))}: ${esc(fmtNum(v, f))}</title></rect>`;
        });
      });
    } else {
      const base = labels.map(() => 0);
      series.forEach((s, j) => {
        const pts = labels.map((_, i) => { const v = num(s.values[i]), top = stacked ? base[i] + v : v; return [L + step * i + step / 2, y(top), y(stacked ? base[i] : lo > 0 ? lo : 0), v]; });
        const line = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('');
        if (n.kind === 'area') marks += `<path d="${line}${pts.slice().reverse().map(p => `L${p[0].toFixed(1)} ${p[2].toFixed(1)}`).join('')}Z" fill="${colorOf(s, j)}" opacity=".28"/>`;
        marks += `<path d="${line}" fill="none" stroke="${colorOf(s, j)}" stroke-width="2"/>`;
        marks += pts.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="6" fill="transparent"><title>${esc(labels[i])} · ${esc(plain(s.name))}: ${esc(fmtNum(p[3], f))}</title></circle>`).join('');
        if (stacked) labels.forEach((_, i) => { base[i] += num(s.values[i]); });
      });
    }
    const axes = `${n.y_label ? `<text class="ax" x="10" y="${T + ph / 2}" transform="rotate(-90 10 ${T + ph / 2})" text-anchor="middle">${esc(plain(n.y_label))}</text>` : ''}`;
    return `<div class="dychart">${title}<svg class="dysvg" viewBox="0 0 ${W} ${H}" role="img"><g class="grid">${grid}</g>${marks}<g class="xl">${xl}</g>${axes}</svg>${n.x_label ? `<div class="dyxl">${rich(n.x_label)}</div>` : ''}${legend}</div>`;
  }
  function sparkSvg(values, c) {
    const v = (values || []).map(Number).filter(Number.isFinite);
    if (v.length < 2) return '';
    const lo = Math.min(...v), hi = Math.max(...v), d = v.map((x, i) => `${i ? 'L' : 'M'}${((i / (v.length - 1)) * 100).toFixed(1)} ${(28 - ((x - lo) / (hi - lo || 1)) * 24).toFixed(1)}`).join('');
    return `<svg class="dyspark" viewBox="0 0 100 30" preserveAspectRatio="none"><path d="${d}" fill="none" stroke="${c}" stroke-width="1.6" vector-effect="non-scaling-stroke"/></svg>`;
  }

  const H = { 1: 'h2', 2: 'h3', 3: 'h4' };
  function part(x, n, ctx) {
    if (!n || typeof n !== 'object') return '';
    const kids = list => (Array.isArray(list) ? list.map(c => part(x, c, ctx)).join('') : '');
    switch (n.type) {
      case 'column': case 'form': return `<div class="dycol g-${GAP(n.gap) || 'medium'}${n.align ? ` a-${esc(n.align)}` : ''}">${kids(n.children)}</div>`;
      case 'row': return `<div class="dyrow g-${GAP(n.gap) || 'small'} a-${esc(n.align || 'center')}${n.justify ? ` j-${esc(n.justify)}` : ''}">${kids(n.children)}</div>`;
      case 'grid': return `<div class="dygrid g-${GAP(n.gap) || 'medium'}" style="--n:${Math.min(6, Math.max(1, Number(n.columns) || 2))}">${kids(n.children)}</div>`;
      case 'card': {
        const head = n.title || n.subtitle || n.image || n.icon || n.badges?.length ? `<header>${n.image ? pic(n.image, 'dycpic', 44, n.pixelated, ctx) : n.icon ? `<span class="dycico">${icon(n.icon, 19)}</span>` : ''}<div>${n.title ? `<h3>${rich(n.title)}</h3>` : ''}${n.subtitle ? `<p>${rich(n.subtitle)}</p>` : ''}</div>${badges(n.badges)}</header>` : '';
        return `<section class="dycard${n.tone ? ` t-${tone(n.tone)}` : ''}">${head}${n.children?.length ? `<div class="dycol g-${GAP(n.gap) || 'medium'}">${kids(n.children)}</div>` : ''}</section>`;
      }
      case 'divider': return '<hr class="dyhr">';
      case 'spacer': return '<span class="dyspacer"></span>';
      case 'heading': { const T = H[n.level] || 'h3'; return `<${T} class="dyh l${Number(n.level) || 2}">${rich(n.text)}</${T}>`; }
      case 'text': return `<p class="dytext s-${['small', 'large'].includes(n.size) ? n.size : 'normal'}${n.tone ? ` t-${tone(n.tone)}` : ''}">${rich(n.text)}</p>`;
      case 'badge': return badge(n);
      case 'icon': return `<span class="dyico${n.tone ? ` t-${tone(n.tone)}` : ''}">${icon(n.icon, n.size === 'small' ? 15 : n.size === 'large' ? 34 : 21)}</span>`;
      case 'image': return web(n.url) ? `<a class="dyimg" href="${esc(n.url)}" target="_blank" rel="noopener noreferrer"><img class="${n.pixelated ? 'px' : ''}" src="${esc(n.url)}" alt="${esc(n.alt || '')}"${n.width ? ` width="${Number(n.width)}"` : ''}${n.height ? ` height="${Number(n.height)}"` : ''} loading="lazy" referrerpolicy="no-referrer"></a>` : '';
      case 'code': return `<div class="dycode"><code>${esc(n.text)}</code>${n.copy !== false ? `<button type="button" class="dyb" data-kind="copy" data-copy="${esc(n.text)}" title="Copy">copy</button>` : ''}</div>`;
      case 'notice': { const ic = { success: 'check', warning: 'alert-triangle', danger: 'x' }[n.tone] || 'info'; return `<div class="dynotice t-${tone(n.tone)}">${icon(ic, 16)}<div>${n.title ? `<b>${rich(n.title)}</b>` : ''}<span>${rich(n.text)}</span></div></div>`; }
      case 'fields': return `<dl class="dyfields">${(n.items || []).slice(0, 50).map(it => `<div><dt>${icon(it.icon, 12)}${esc(plain(it.label))}</dt><dd>${rich(it.value)}</dd></div>`).join('')}</dl>`;
      case 'list': return listHtml(x, n, ctx);
      case 'progress': { const max = Number(n.max) > 0 ? Number(n.max) : 100, val = Number(n.value) || 0, pc = Math.min(100, Math.max(0, (val / max) * 100)); return `<div class="dyprog t-${tone(n.tone || 'accent')}">${n.label ? `<span><span>${rich(n.label)}</span><b>${max === 100 ? `${Math.round(pc)}%` : `${val.toLocaleString()} / ${max.toLocaleString()}`}</b></span>` : ''}<div role="progressbar" aria-valuenow="${val}" aria-valuemax="${max}"><i style="width:${pc}%"></i></div></div>`; }
      case 'time': { const style = ['relative', 'duration', 'countdown', 'date', 'time'].includes(n.style) ? n.style : 'relative', t = Number(n.at) || 0; return `<span class="dytime" title="${esc(new Date(t).toLocaleString())}">${icon(n.icon, 13)}${n.label ? `<span>${rich(n.label)}</span>` : ''}<b data-dyt="${style}" data-at="${t}">${esc(timeText(style, t, Date.now()))}</b></span>`; }
      case 'log': return logHtml(x, n, ctx);
      case 'chart': return chartHtml(n);
      case 'sparkline': { const c = TONE_C[n.tone] || 'var(--orange)'; return `<div class="dysparkbox">${n.label || n.value_text ? `<span>${n.label ? `<small>${rich(n.label)}</small>` : ''}${n.value_text ? `<b>${rich(n.value_text)}</b>` : ''}</span>` : ''}${sparkSvg(n.values, c)}</div>`; }
      case 'stat': { const c = TONE_C[n.tone] || 'var(--orange)'; return `<div class="dystat${n.tone ? ` t-${tone(n.tone)}` : ''}"><small>${icon(n.icon, 12)}${rich(n.label)}</small><b>${rich(n.value)}</b>${n.delta ? `<em>${rich(n.delta)}</em>` : ''}${Array.isArray(n.values) ? sparkSvg(n.values, c) : ''}</div>`; }
      case 'button': return buttonHtml(x, n, ctx);
      default:
        if (isInput(n)) return inputHtml(x, n);
        return Array.isArray(n.children) ? kids(n.children) : ''; // a part from a newer homeserver: what's inside still shows
    }
  }

  // nodes: the parts. scope: whose typing this is (a channel, a message). ctx: see the top
  function html(nodes, scope, ctx = {}) {
    const x = st(scope), list = Array.isArray(nodes) ? nodes : [];
    if (x.nodes !== list && !same(x.nodes, list)) { x.typed = keep(x.nodes, list, x.typed); const here = new Set(inputs(list).map(n => n.id)); for (const k of Object.keys(x.errors)) if (!here.has(k)) delete x.errors[k]; }
    x.nodes = list; x.ctx = ctx;
    return `<div class="dy dycol g-${GAP(ctx.gap) || 'medium'}" data-scope="${x.k}">${list.map(n => part(x, n, ctx)).join('')}</div>`;
  }

  // ── what people do ──
  const byKey = k => keyOf.get(k);
  const toast = (x, t, ok) => (x.ctx.toast || (() => {}))(t, ok);
  const redraw = x => (x.ctx.redraw || (() => {}))();
  async function openUrl(x, href) {
    let host = href; try { host = new URL(href).host; } catch { /* as it is */ }
    const go = x?.ctx.confirm ? await x.ctx.confirm({ title: 'open this website?', text: `This goes to ${host}:`, hint: href, ok: 'open' }) : true;
    if (go) window.open(href, '_blank', 'noopener,noreferrer');
  }
  function setVal(x, id, v, redrawAfter) {
    x.typed[id] = v;
    if (x.errors[id]) { delete x.errors[id]; document.querySelectorAll(`[data-scope="${x.k}"] .dyfield[data-f="${CSS.escape(id)}"]`).forEach(f => { f.classList.remove('bad'); const e = f.querySelector('.dyerr'); if (e) e.textContent = ''; }); }
    if (redrawAfter) redraw(x);
  }
  async function press(x, n, item) {
    const ctx = x.ctx;
    if (x.busy || ctx.offline || !ctx.act) return;
    const going = n.type === 'button' && n.submit !== false ? sentWith(x.nodes, n.id) : [], bad = {};
    for (const y of going) { const p = problem(y, valueOf(x, y)); if (p) bad[y.id] = p; }
    x.errors = bad;
    if (Object.keys(bad).length) { redraw(x); return; }
    const conf = (item ? null : n.confirm) || (item && n.confirm);
    if (conf && ctx.confirm && !(await ctx.confirm({ title: plain(conf.title) || 'are you sure?', text: plain(conf.text), ok: plain(conf.button) || n.label || 'yes' }))) return;
    x.busy = n.id; redraw(x);
    try {
      const r = await ctx.act({ id: n.id, value: item ? item.value : n.value ?? null, values: Object.fromEntries(going.map(y => [y.id, valueOf(x, y)])) });
      const t = typeof r?.toast === 'string' ? r.toast : r?.toast?.text;
      if (t) toast(x, t, r.ok !== false && !['danger', 'warning'].includes(r?.toast?.tone));
      const here = new Set(inputs(x.nodes).map(y => y.id));
      x.errors = Object.fromEntries(Object.entries(r?.errors || {}).filter(([k]) => here.has(k)).map(([k, v]) => [k, String(v)]));
      if (r?.reset) for (const y of going) delete x.typed[y.id];
    } catch (e) {
      const errs = e?.data?.errors || e?.errors;
      if (errs) x.errors = Object.fromEntries(Object.entries(errs).map(([k, v]) => [k, String(v)]));
      toast(x, errText(e), false);
    }
    x.busy = null; redraw(x);
  }
  const past = new Map(); // what was sent from an input with history
  const histAt = new Map();
  function enterButton(nodes, id) {
    const f = find(nodes, id); if (!f?.form) return null;
    let hit = null; walk(f.form.children, n => { if (n.type === 'button' && n.id && n.submit !== false && !n.disabled) { hit = n; return false; } return true; });
    return hit;
  }
  const nodeOf = el => { const x = byKey(el.dataset.s); const f = x && find(x.nodes, el.dataset.i); return x && f ? [x, f.n] : [x, null]; };

  document.addEventListener('input', e => {
    const el = e.target;
    if (el.dataset?.kind === 'find') { const q = el.value.trim().toLowerCase(); el.closest('.dypop')?.querySelectorAll('.dypo').forEach(r => { r.hidden = !!q && !r.dataset.txt.includes(q); }); return; }
    if (!el.dataset?.s) return;
    const [x, n] = nodeOf(el); if (!n) return;
    const k = el.dataset.kind;
    if (k === 'text') { histAt.delete(`${x.k}|${n.id}`); setVal(x, n.id, el.value); }
    else if (k === 'number') setVal(x, n.id, el.value === '' ? '' : Number(el.value));
    else if (k === 'slider') { setVal(x, n.id, Number(el.value)); const o = el.parentNode.querySelector('output'); if (o) o.textContent = el.value; }
    else if (k === 'dur') setVal(x, n.id, el.value === '' ? '' : Math.round(Number(el.value) * UNIT[x.units[n.id] || 'hours']));
    else if (k === 'date') setVal(x, n.id, fromInput(el.dataset.mode, el.value));
  }, true);
  document.addEventListener('change', e => {
    const el = e.target;
    if (!el.dataset?.s) return;
    const [x, n] = nodeOf(el); if (!n) return;
    const k = el.dataset.kind, list = opts(n);
    if (k === 'select') setVal(x, n.id, el.value === '' ? '' : list[Number(el.value)]?.value ?? '');
    else if (k === 'unit') { const v = valueOf(x, n), old = UNIT[x.units[n.id] || 'hours']; x.units[n.id] = el.value; if (v !== '' && v != null) setVal(x, n.id, Math.round((Number(v) / old) * UNIT[el.value])); redraw(x); }
    else if (k === 'opt' || k === 'pick') {
      const o = list[Number(el.dataset.o)]; if (!o) return;
      if (many(n)) { const v = valueOf(x, n); setVal(x, n.id, el.checked ? [...v.filter(y => y !== o.value), o.value] : v.filter(y => y !== o.value)); }
      else setVal(x, n.id, o.value);
      if (k === 'opt') redraw(x);
      else { const sum = document.querySelector(`[data-sum="${CSS.escape(`${x.k}|${n.id}`)}"]`); if (sum) sum.innerHTML = pickSummary(x, n); if (!many(n)) el.closest('details')?.removeAttribute('open'); el.closest('.dypick')?.querySelectorAll('.dypo').forEach(r => r.classList.toggle('on', !!r.querySelector('input')?.checked)); }
    }
  }, true);
  document.addEventListener('keydown', e => {
    const el = e.target;
    if (el.dataset?.kind !== 'text' || e.isComposing) return;
    const [x, n] = nodeOf(el); if (!n || n.multiline) return;
    const hk = `${x.k}|${n.id}`, list = past.get(hk) || [];
    if (n.history && (e.key === 'ArrowUp' || e.key === 'ArrowDown') && list.length) {
      const next = (histAt.get(hk) ?? -1) + (e.key === 'ArrowUp' ? 1 : -1);
      if (next >= list.length) return;
      e.preventDefault(); e.stopPropagation();
      const at2 = Math.max(-1, next); histAt.set(hk, at2);
      el.value = at2 < 0 ? '' : list[at2]; x.typed[n.id] = el.value;
      return;
    }
    if (e.key === 'Enter') {
      const b = enterButton(x.nodes, n.id); if (!b) return;
      e.preventDefault(); e.stopPropagation();
      const v = String(valueOf(x, n));
      if (n.history && v.trim()) past.set(hk, [v, ...list.filter(y => y !== v)].slice(0, 100));
      histAt.delete(hk);
      press(x, b);
    }
  }, true);
  document.addEventListener('click', e => {
    const a = e.target.closest?.('[data-dyurl]');
    if (a) { e.preventDefault(); openUrl(byKey(a.closest('[data-scope]')?.dataset.scope), a.dataset.dyurl); return; }
    const el = e.target.closest?.('[data-kind]');
    if (!el || el.disabled) return;
    const k = el.dataset.kind;
    if (k === 'copy') { e.preventDefault(); const x = byKey(el.closest('[data-scope]')?.dataset.scope); navigator.clipboard?.writeText(el.dataset.copy).then(() => x && toast(x, 'copied', true), () => x && toast(x, "couldn't copy that", false)); return; }
    if (k === 'url') { e.preventDefault(); openUrl(byKey(el.dataset.s), el.dataset.url); return; }
    if (!['btn', 'item', 'toggle', 'older'].includes(k)) return;
    e.preventDefault();
    const [x, n] = nodeOf(el); if (!n) return;
    if (k === 'toggle') { const on = !valueOf(x, n); setVal(x, n.id, on); el.classList.toggle('on', on); el.setAttribute('aria-checked', on); }
    else if (k === 'btn') press(x, n);
    else if (k === 'item') { const it = (n.items || [])[Number(el.dataset.o)]; if (it) press(x, n, it); }
    else if (k === 'older' && x.ctx.older) { el.disabled = true; el.textContent = 'loading…'; x.ctx.older(n.id).catch(er => toast(x, errText(er), false)); }
  });
  document.addEventListener('scroll', e => {
    const el = e.target;
    if (!el.dataset?.log) return;
    const x = byKey(el.dataset.s); if (x) x.stick[el.dataset.log] = el.scrollHeight - el.scrollTop - el.clientHeight < 30;
  }, true);

  // after the HTML went in: logs stay at their newest line unless scrolled up; the input that had focus gets it back
  function after(root, focus) {
    root.querySelectorAll('.dyloglines').forEach(el => { const x = byKey(el.dataset.s); if (!x || x.stick[el.dataset.log] !== false) el.scrollTop = el.scrollHeight; });
    if (focus) { const el = root.querySelector(`[data-key="${CSS.escape(focus.key)}"]`); if (el) { el.focus({ preventScroll: true }); try { el.setSelectionRange(focus.a, focus.b); } catch { /* not text */ } } }
  }
  function focused() { const el = document.activeElement; return el?.dataset?.key ? { key: el.dataset.key, a: el.selectionStart, b: el.selectionEnd } : null; }
  const forget = scope => { const x = scopes.get(scope); if (x) { scopes.delete(scope); keyOf.delete(x.k); } };

  window.DynUI = { html, after, focused, forget, icon, rich, plain, errText };
})();
