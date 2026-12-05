import * as C from "./core.js";
import { createStore, sender } from "./store.js";

// ---------- safe HTML: everything interpolated is escaped unless it is itself html`` ----------
class Raw { constructor(s) { this.s = s; } }
const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const piece = (v) => (v instanceof Raw ? v.s : Array.isArray(v) ? v.map(piece).join("") : v === false || v == null ? "" : esc(v));
const html = (strings, ...values) => new Raw(strings.reduce((out, s, i) => out + s + (i < values.length ? piece(values[i]) : ""), ""));

const $ = (id) => document.getElementById(id);
const local = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
const API = (local && new URLSearchParams(location.search).get("api")) || "https://lv.hammi.ca/api";
const SIGN_IN = "/account/?back=/lv-1/";

// ---------- small storage wrapper: private windows can refuse localStorage ----------
const memory = new Map();
let storage;
try { localStorage.setItem("lv1:probe", "1"); localStorage.removeItem("lv1:probe"); storage = localStorage; }
catch { storage = { getItem: (k) => memory.get(k) ?? null, setItem: (k, v) => memory.set(k, String(v)), removeItem: (k) => memory.delete(k) }; }

let today = C.dayKey();
let pushTimer = 0;
const ui = { sheet: null, drafts: {}, onb: null, note: "", libGroup: "", libMine: true, shown: 30 };
const store = createStore({
  storage, send: sender(API), today: () => today,
  onChange(edited) {
    if (edited && store.who !== "guest") { clearTimeout(pushTimer); pushTimer = setTimeout(() => store.sync(), 1200); }
    schedule();
  },
  confirmAdopt: (account) => new Promise((resolve) => {
    const done = (yes) => { ui.sheet = null; render(); resolve(yes); };
    ui.sheet = { title: "Bring your progress?", sticky: true, close: () => done(null), body: () => html`
      <p>This browser has LV-1 progress saved without an account. Add it to <b>${account.display}</b>?</p>
      <p class="dim">If it belongs to someone else, say no. It stays on this browser for signed-out use.</p>
      <div class="row">${key("No", () => done(false))}${key("Add it", () => done(true), "orange")}</div>` };
    render();
  }),
});
const S = () => store.state;

// ---------- actions: each render collects handlers, buttons refer to them by number ----------
let handlers = [];
const reg = (fn) => handlers.push(fn) - 1;
const key = (label, fn, kind = "grey", opts = {}) => html`<button type="button" class="k ${kind} ${opts.wide ? "wide" : ""}" data-do="${reg(fn)}" ${opts.id ? html`id="${opts.id}"` : ""} aria-label="${opts.aria ?? label}" ${new Raw(opts.off ? "disabled" : "")}>${label}</button>`;
const choice = (label, on, fn) => html`<div class="sk"><span class="led ${on ? "on" : ""}"></span><button type="button" class="k ${on ? "orange" : "grey"}" aria-pressed="${on}" data-do="${reg(fn)}">${label}</button></div>`;
const choices = (list, cols = 2) => html`<div class="choices" style="--cols:${cols}">${list}</div>`;

function act(change, days) {
  const error = store.act(change, days);
  if (error) say(error);
  return !error;
}
function say(text) {
  ui.note = text;
  clearTimeout(say.t);
  say.t = setTimeout(() => { ui.note = ""; renderToast(); }, 4500);
  renderToast();
}
const go = (route) => { location.hash = "#/" + route; };
const back = () => (history.length > 1 ? history.back() : go("home"));
const route = () => decodeURIComponent(location.hash.slice(2)) || "home";

// ---------- pieces ----------
const legend = (label, right = "", num = "") => html`<h2 class="legend">${num && html`<b>${num}</b>`}<span>${label}</span><span class="ln"></span>${right && html`<span class="dim">${right}</span>`}</h2>`;
const led = (on) => html`<span class="led ${on ? "on" : ""}" aria-hidden="true"></span>`;
const meter = (fraction, label, segments = 20) => {
  const lit = fraction <= 0 ? 0 : Math.max(1, Math.floor(Math.min(fraction, 1) * segments + 0.001));
  return html`<div class="meter" role="img" aria-label="${label}">${Array.from({ length: segments }, (_, i) => html`<i class="${i < lit ? "on" : ""}"></i>`)}</div>`;
};
const SPRITES = {
  bolt: "....###./...###../..###.../.######./...###../..###.../.###..../.#......", flame: "...#..../...##.../..###.#./.####.#./.######./###..###/##....##/.######.",
  drop: "...##.../...##.../..####../.######./########/##.#####/.#.####./..####..", moon: "..####../.###..../###...../###...../###...../####...#/.######./..####..",
  heart: ".##..##./########/########/########/.######./..####../...##.../........", star: "...##.../...##.../########/.######./..####../.######./.##..##./##....##",
  shield: "########/##....##/##.##.##/##.##.##/##....##/.##..##./..####../...##...", lock: "..####../.##..##./.##..##./########/###..###/###..###/########/........",
  up: "...##.../..####../.##..##./##.##.##/..####../.##..##./##....##/........",
};
const pixel = (name, size = 24, cls = "") => html`<svg class="pix ${cls}" width="${size}" height="${size}" viewBox="0 0 8 8" aria-hidden="true">${(SPRITES[name] ?? SPRITES.star).split("/").flatMap((row, y) => [...row].map((c, x) => (c === "#" ? html`<rect x="${x}" y="${y}" width="1.02" height="1.02"/>` : "")))}</svg>`;
const short = (d) => { const [y, m, x] = d.split("-").map(Number); return new Date(y, m - 1, x).toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short" }); };
const field = (name, label, opts = {}) => html`<label class="field"><span class="lb">${label}</span><input name="${name}" id="f-${name}" value="${ui.drafts[name] ?? opts.value ?? ""}" placeholder="${opts.hint ?? ""}" inputmode="${opts.mode ?? "text"}" maxlength="${opts.max ?? 40}" type="${opts.type ?? "text"}" autocomplete="off"></label>`;
function form(onSubmit, body, cls = "") { return html`<form class="${cls}" data-submit="${reg(onSubmit)}" novalidate>${body}</form>`; }
const submit = (label, kind = "orange", aria = label) => html`<button class="k ${kind}" aria-label="${aria}">${label}</button>`;
const clearDrafts = (...names) => { names.forEach((n) => delete ui.drafts[n]); render(); };
const draft = (name) => ui.drafts[name] ?? "";

function bars(values, days, label, goal, empty = "No data yet.") {
  if (values.every((v) => v <= 0)) return html`<div class="display chart"><p class="tag">${empty}</p></div>`;
  const top = Math.max(...values, goal ?? 0) * 1.08;
  return html`<div class="display chart" role="img" aria-label="${label}">
    <div class="bars">${goal != null && html`<span class="goal" style="bottom:${(goal / top) * 100}%"></span>`}${values.map((v, i) => html`<i class="${i === values.length - 1 ? "on" : ""}" style="height:${(v / top) * 100}%"></i>`)}</div>
    <div class="ends"><span>${short(days[0])}</span><span>${short(days.at(-1))}</span></div></div>`;
}
function dayBars(what, goal, value) {
  const days = C.lastDays(today, 14), values = days.map((d) => value(C.dayLog(S(), d)));
  return bars(values, days, `${what} for the last 14 days. ${values.filter((v) => v > 0).length} days have entries.`, goal, `No ${what} logged in the last 14 days.`);
}
function weightChart() {
  const points = Object.entries(S().days).filter(([, d]) => d.weightKg != null).sort().slice(-30);
  if (points.length < 2) return html`<p class="dim">A line appears after two days of entries.</p>`;
  const v = points.map(([, d]) => (S().prefs.metric ? d.weightKg : C.kgToLb(d.weightKg)));
  const lo = Math.min(...v), span = Math.max(Math.max(...v) - lo, 1);
  const line = v.map((x, i) => `${(i / (v.length - 1)) * 300},${90 - ((x - lo) / span) * 80}`).join(" ");
  return html`<div class="display chart" role="img" aria-label="Weight over ${points.length} entries"><svg class="line" viewBox="-4 0 308 100" preserveAspectRatio="none"><polyline points="${line}"/></svg><div class="ends"><span>${short(points[0][0])}</span><span>${short(points.at(-1)[0])}</span></div></div>`;
}
const grid = (levels, label) => html`<div class="grid" role="img" aria-label="${label}">${levels.map((v, i) => html`<i class="${i === levels.length - 1 ? "now" : ""}" style="--v:${v <= 0 ? 0 : 0.3 + 0.7 * Math.min(v, 1)}"></i>`)}</div>`;
const stat = (value, label) => html`<div class="stat"><b>${value}</b><span class="tag">${label}</span></div>`;
const linkRow = (title, sub, to, lit = false) => html`<a class="line-row" href="#/${to}">${led(lit)}<span><b>${title}</b><small>${sub}</small></span><em aria-hidden="true">↗</em></a>`;
const tickRow = (title, on, fn, sub = "", right = "") => html`<div class="line-row"><button type="button" class="tick" role="checkbox" aria-checked="${on}" data-do="${reg(fn)}">${led(on)}<span><b>${title}</b>${sub && html`<small>${sub}</small>`}</span></button>${right}</div>`;

function page(title, code, body, { back: isSub = false } = {}) {
  const who = store.account?.display;
  return html`<header class="top">
      ${isSub && key("←", back, "grey", { aria: "Back" })}
      <div class="head">${title ? html`<h1>${title}</h1>` : html`<h1 class="mark">lv<i>·</i>1</h1>`}<p class="code">${code}</p></div>
      ${!isSub && html`<button type="button" class="k2" data-do="${reg(() => go("settings"))}" aria-label="Settings"><span class="t">settings</span><span class="b">${who ?? "system"}</span></button>`}
    </header><main>${body}</main>`;
}

// ---------- onboarding ----------
const MINUTES = [10, 20, 30, 45, 60];
function onboarding(editing) {
  if (!ui.onb) delete ui.drafts.name;
  ui.onb ??= { step: 0, habits: [...C.STARTERS], ...structuredClone(editing ? S().profile : { ...S().profile, goals: [] }) };
  const o = ui.onb, pages = editing ? ["goals", "level", "kit"] : ["welcome", "goals", "level", "kit", "habits", "ready"];
  const at = pages[o.step];
  const toggle = (list, v) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);
  const set = (change) => () => { Object.assign(o, change()); render(); };
  const profile = () => ({ name: ui.drafts.name ?? o.name, goals: o.goals, fitness: o.fitness, gear: o.gear, minutes: o.minutes, daysPerWeek: o.daysPerWeek });
  const next = () => {
    if (at === "goals" && !o.goals.length) return say("Pick at least one goal.");
    if (o.step < pages.length - 1) { o.step++; render(); window.scrollTo(0, 0); return; }
    if (editing) { if (act((s) => C.A.profile(s, profile()))) { ui.onb = null; back(); } return; }
    if (act((s) => C.A.onboard(s, profile(), o.habits))) { ui.onb = null; clearDrafts("name"); go("home"); }
  };
  const head = (title, sub) => html`<h1>${title}</h1><p class="dim">${sub}</p>`;
  const bodies = {
    welcome: () => html`<h1 class="mark">lv<i>·</i>1</h1>
      <div class="display pad"><p class="tag lit">● ready player</p><h2>Looking after yourself, played like a game.</h2><p class="mute">Move, rest, drink water, do the small things. Each one earns XP. Missing a day is allowed.</p></div>
      ${field("name", "What should we call you?", { hint: "optional", max: 24, value: o.name })}
      ${store.account
        ? html`<p class="dim">Signed in as ${store.account.display}. Your progress saves to your account.</p>`
        : html`<p class="dim">No account needed. Played before on another device?</p><a class="k grey wide" href="${SIGN_IN}">Sign in with hammi.ca</a>`}`,
    goals: () => html`${head("What are you after?", "Pick one or more.")}${editing && field("name", "Your name", { hint: "optional", max: 24, value: o.name })}${choices(Object.entries(C.GOALS).map(([id, name]) => choice(name, o.goals.includes(id), set(() => ({ goals: toggle(o.goals, id) })))))}`,
    level: () => html`${head("Where are you starting?", "There is no wrong answer. You can change it later.")}
      ${choices(Object.entries(C.FITNESS).map(([id, [name]]) => choice(name, o.fitness === id, set(() => ({ fitness: id })))), 1)}
      ${legend("Workout days", "per week")}${choices([1, 2, 3, 4, 5, 6].map((n) => choice(n, o.daysPerWeek === n, set(() => ({ daysPerWeek: n })))), 6)}
      <p class="dim">Other days are rest days. Streaks forgive them.</p>`,
    kit: () => html`${head("What have you got?", "Bodyweight moves are always included.")}
      ${choices(Object.entries(C.GEAR).filter(([id]) => id !== "NONE").map(([id, name]) => choice(name, o.gear.includes(id), set(() => ({ gear: toggle(o.gear, id) })))))}
      ${legend("Time per workout", "minutes")}${choices(MINUTES.map((n) => choice(n, o.minutes === n, set(() => ({ minutes: n })))), 5)}`,
    habits: () => html`${head("Pick your glow-up habits", "Start small. Three to five is plenty.")}
      ${Object.entries(C.AREAS).map(([area, name]) => html`${legend(name)}<div>${C.HABITS.filter((h) => h.area === area).map((h) => tickRow(h.name, o.habits.includes(h.id), set(() => ({ habits: toggle(o.habits, h.id) }))))}</div>`)}`,
    ready: () => html`${head("Before you start", "The short version.")}<div class="display pad"><ul class="points">
      <li>LV-1 is not medical advice. Stop if something hurts, and ask a professional if you are unsure or have a condition.</li>
      <li>There are no calorie counts, no target weight and no ratings of how you look.</li>
      <li>Made for ages 16 and up.</li>
      <li>Rest counts. Two missed days in any week are free, and rest check-ins keep your streak.</li></ul></div>`,
  };
  return html`<main class="onb">${legend(editing ? "Training profile" : "Set up", `${o.step + 1} / ${pages.length}`, String(o.step + 1).padStart(2, "0"))}
    ${bodies[at]()}
    <div class="row foot">${(o.step > 0 || editing) && key("Back", () => { if (o.step > 0) { o.step--; render(); } else { ui.onb = null; back(); } })}
    ${key(o.step < pages.length - 1 ? "Next" : editing ? "Save" : "Start playing", next, "orange grow")}</div></main>`;
}

// ---------- home ----------
function levelDisplay() {
  const s = S(), l = C.levelInfo(s), st = C.streak(s, today);
  return html`<a class="display pad level" href="#/rewards">
    <p class="split"><span class="tag lit">● ${C.titleName(s.prefs, l.level)}</span><span class="tag">${l.total} xp total</span></p>
    <div class="split big"><p aria-label="Level ${l.level}"><small>LV</small>${String(l.level).padStart(2, "0")}</p>
      <div class="streak"><p>${pixel("flame", 28, st.count ? "lit" : "off")}<b>${st.count}</b></p><span class="tag">day streak${st.activeToday ? " · lit" : ""}</span><span class="tag faint">${st.freeLeft} free rest · ${st.shields}/${C.MAX_SHIELDS} shields</span></div></div>
    ${meter(l.into / l.need, `${l.into} of ${l.need} XP to level ${l.level + 1}`)}<p class="tag">${l.into} / ${l.need} xp to lv ${l.level + 1}</p></a>`;
}
function resumeBanner() {
  const ses = S().session;
  return ses && html`<div class="display pad"><p class="tag lit">● workout paused</p><h3>${ses.name}</h3><p class="tag">${C.doneSets(ses)} / ${C.totalSets(ses)} sets · ${short(ses.day)}</p>${key("Resume", () => go("session"), "orange", { wide: true })}</div>`;
}
function questRow(q) {
  const s = S(), value = C.questValue(s, today, q), done = value >= q.target;
  const shown = Math.min(value, q.target);
  const progress = q.kind === "WATER" ? `${C.fmtWater(shown, s.prefs.metric)} / ${C.fmtWater(q.target, s.prefs.metric)}` : `${shown} / ${q.target}`;
  const to = q.pillar === "MOVE" ? (q.kind === "WALK" ? "health" : "move") : q.pillar === "HEALTH" ? "health" : "glow";
  return html`<div class="quest ${done ? "done" : ""}">${led(done)}<div><small>${q.pillar} · +${C.XP.QUEST} xp</small><b>${q.title}</b><small>${done ? "done" : progress}</small></div>${!done && key("Go", () => go(to), "orange", { aria: "Go: " + q.title })}</div>`;
}
function badgeRow(b) {
  const s = S(), earned = s.badges[b.id], value = earned ? b.target : Math.min(b.value(s, today), b.target);
  return html`<div class="badge ${earned ? "earned" : ""}"><span class="display">${pixel(earned ? b.icon : "lock", 28, earned ? "lit" : "off")}</span><div><b>${b.name}</b><small>${b.how}</small><small class="state">${earned ? "earned " + short(earned) : `${value} / ${b.target}`}</small></div></div>`;
}
function home() {
  const s = S(), quests = s.quests[today] ?? [], done = quests.filter((q) => C.questDone(s, today, q)).length, log = C.dayLog(s, today), cup = C.cups(s.prefs.metric)[0];
  const ratio = (b) => { const head = b.id.startsWith("level_") ? 1 : 0; return (b.value(s, today) - head) / Math.max(b.target - head, 1); };
  const next = C.BADGES.filter((b) => !s.badges[b.id]).sort((a, b) => ratio(b) - ratio(a))[0];
  return page("", short(today) + (s.profile.name ? " · " + s.profile.name : ""), html`
    ${levelDisplay()}${resumeBanner()}
    ${legend("Today's quests", `${done} / ${quests.length}`, "01")}${quests.map(questRow)}
    ${quests.length > 0 && done === quests.length && html`<p class="tag lit">● all clear · sweep bonus paid. See you tomorrow.</p>`}
    ${legend("Quick log", `+${C.xpOn(s, today)} xp today`, "02")}
    <div class="row wrap">${key(`+ ${C.fmtWater(cup, s.prefs.metric)} water`, () => act((x) => C.A.water(x, today, cup)), "black")}
    ${key(log.rest ? "Rest day ✓ (undo)" : "Rest day check-in", () => act((x) => C.A.rest(x, today)), log.rest ? "orange" : "grey")}</div>
    <p class="dim">${C.fmtWater(log.waterMl, s.prefs.metric)} of ${C.fmtWater(s.targets.waterMl, s.prefs.metric)} water · ${log.habits.length} of ${C.activeHabits(s).length} habits · ${log.steps == null ? "no steps yet" : log.steps + " steps"}</p>
    ${legend("Next badge", `${Object.keys(s.badges).length} / ${C.BADGES.length}`, "03")}${next ? badgeRow(next) : html`<p class="dim">Every badge is yours.</p>`}
    ${key("All badges and rewards", () => go("badges"))}`);
}

// ---------- move ----------
function begin(r) {
  if (S().session) { say("Finish or discard the paused workout first."); return go("session"); }
  if (act((s) => C.A.start(s, r, crypto.randomUUID(), today))) go("session");
}
const describe = (p) => `${p.sets} × ${p.seconds ? p.seconds + " s" : p.reps + " reps"} · rest ${p.rest} s`;
const minutesOf = (w) => Math.max(Math.floor((w.ended - w.started) / 60000), 1);
const workoutRow = (w) => linkRow(w.name, `${short(w.day)} · ${C.doneSets(w)} sets · ${minutesOf(w)} min`, "workout/" + w.id);
const recent = () => [...S().workouts].sort((a, b) => b.ended - a.ended);
function move() {
  const s = S(), p = s.profile, monday = C.weekStart(today);
  const week = new Set(s.workouts.filter((w) => w.day >= monday).map((w) => w.day)).size;
  return page("Move", `${p.minutes} min · ${C.FITNESS[p.fitness][0]}`, html`${resumeBanner()}
    ${legend("For your goals", `${p.daysPerWeek} days / week`, "01")}${meter(week / p.daysPerWeek, `${week} of ${p.daysPerWeek} workout days this week`, p.daysPerWeek)}
    <p class="dim">${week >= p.daysPerWeek ? "Week's plan done. Rest is part of it." : `${week} of ${p.daysPerWeek} workout days this week.`}</p>
    ${C.routines(p).map((r, i) => html`<div class="display pad"><p class="tag ${i ? "faint" : "lit"}">${i ? "routine " + String(i + 1).padStart(2, "0") : "● suggested"}</p><h3>${r.name}</h3><p class="tag">${r.items.length} moves · about ${r.minutes} min · ${r.blurb}</p>
      <div class="row">${key("Details", () => go("routine/" + r.id), "grey grow", { aria: "Details: " + r.name })}${key("Start", () => begin(r), "orange grow", { aria: "Start " + r.name })}</div></div>`)}
    ${key(`Exercise library · ${C.EXERCISES.length} moves`, () => go("library"), "black", { wide: true })}
    ${legend("Recent workouts", `${s.workouts.length} total`, "02")}
    ${s.workouts.length ? recent().slice(0, 3).map(workoutRow) : html`<p class="dim">None yet. Your first one earns a badge.</p>`}
    ${s.workouts.length > 3 && key("Full history", () => go("history"))}`);
}
function routinePage(id) {
  const r = C.routine(id, S().profile);
  if (!r) return page("Routine", "not found", html`<p class="dim">That routine isn't available.</p>`, { back: true });
  return page(r.name, `about ${r.minutes} min`, html`<p class="dim">${r.blurb}. Built for your goals, level and equipment.</p>
    <div>${r.items.map((p) => linkRow(p.exercise.name, describe(p), "exercise/" + p.exercise.id))}</div>
    <p class="tag">worth up to ${C.workoutXp(r.items.reduce((n, p) => n + p.sets, 0))} xp · first ${C.XP.WORKOUTS_PER_DAY} workouts a day pay</p>
    ${key("Start workout", () => begin(r), "orange", { wide: true })}`, { back: true });
}
const meta = (e) => `${C.GROUPS[e.group]} · ${C.GEAR[e.gear]} · ${"●".repeat(e.rank)}${"○".repeat(3 - e.rank)}${e.timed ? " · timed" : ""}`;
function library() {
  const q = draft("q").trim().toLowerCase();
  const list = C.EXERCISES.filter((e) => (!ui.libGroup || e.group === ui.libGroup) && e.name.toLowerCase().includes(q) && (!ui.libMine || C.canDo(e, S().profile.gear)));
  return page("Library", `${C.EXERCISES.length} exercises`, html`${field("q", "Search", { hint: "squat, plank…" })}
    ${choices([["", "All"], ...Object.entries(C.GROUPS)].map(([id, name]) => choice(name, ui.libGroup === id, () => { ui.libGroup = id; render(); })), 4)}
    <div>${tickRow("Only what my equipment allows", ui.libMine, () => { ui.libMine = !ui.libMine; render(); })}
    ${list.map((e) => linkRow(e.name, meta(e), "exercise/" + e.id))}</div>
    ${!list.length && html`<p class="dim">Nothing matches. Try another word, or switch off the equipment filter.</p>`}`, { back: true });
}
const setsSummary = (e) => e.sets.map((x) => (x.seconds ? x.seconds + " s" : x.reps) + (x.weightKg == null ? "" : " @ " + C.fmtWeight(x.weightKg, S().prefs.metric))).join(" · ");
function exercisePage(id) {
  const e = C.exercise(id), p = C.plan(e, S().profile);
  const past = recent().map((w) => [w, w.exercises.find((x) => x.exerciseId === id)]).filter(([, x]) => x).slice(0, 5);
  return page(e.name, meta(e), html`<div class="display pad"><p class="tag lit">● how to</p><ol class="steps">${e.steps.map((t) => html`<li>${t}</li>`)}</ol></div>
    ${!C.canDo(e, S().profile.gear) && html`<p class="dim">Needs: ${C.GEAR[e.gear]}. It isn't in your equipment list.</p>`}
    <p class="tag">for you: ${describe(p)}</p>${key("Practise this", () => begin(C.routine("ex:" + id, S().profile)), "orange", { wide: true })}
    ${legend("Your record")}${past.length ? html`<div>${past.map(([w, x]) => linkRow(short(w.day), setsSummary(x), "workout/" + w.id))}</div>` : html`<p class="dim">Not done yet.</p>`}`, { back: true });
}
function workoutPage(id) {
  const w = S().workouts.find((x) => x.id === id);
  if (!w) return page("Workout", "not found", html`<p class="dim">This workout was deleted.</p>`, { back: true });
  const award = S().awards["workout:" + id];
  const remove = () => confirm("Delete workout", "This removes it from your history, along with its XP.", "Delete", () => { if (act((s) => C.A.deleteWorkout(s, id))) go("move"); });
  return page(w.name, short(w.day), html`<div class="display pad"><p class="tag lit">● logged</p><div class="stats">${stat(C.doneSets(w), "sets")}${stat(minutesOf(w), "min")}${stat(award ? "+" + award.xp : 0, "xp")}</div>
    ${!award && html`<p class="tag">past today's ${C.XP.WORKOUTS_PER_DAY} paid workouts. Rest up.</p>`}</div>
    ${w.exercises.map((x) => html`<p><b>${C.exercise(x.exerciseId).name}</b><small class="block">${setsSummary(x)}</small></p>`)}
    ${key("Done", () => go("move"), "orange", { wide: true })}${key("Delete this workout", remove, "grey", { wide: true })}`, { back: true });
}

// ---------- the guided session ----------
const clock = (sec) => `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;
function lastWeight(id) {
  const find = (list) => list.map((w) => w.exercises.find((x) => x.exerciseId === id)?.sets.filter((x) => x.weightKg != null).at(-1)).find(Boolean);
  const set = find(S().session ? [S().session] : []) ?? find(recent());
  if (!set) return "";
  return String(Math.round((S().prefs.metric ? set.weightKg : C.kgToLb(set.weightKg)) * 10) / 10);
}
function finishWorkout() {
  const id = S().session?.id;
  const error = store.finish();
  if (error) return say(error);
  location.replace(S().workouts.some((w) => w.id === id) ? "#/workout/" + id : "#/move");
}
function session() {
  const ses = S().session;
  if (!ses) return page("Workout", "nothing running", html`<p class="dim">No workout is running.</p>${key("Pick a routine", () => go("move"), "orange")}`, { back: true });
  const at = Math.min(ses.current, ses.exercises.length - 1), work = ses.exercises[at], e = C.exercise(work.exerciseId), now = Date.now();
  const weighted = e.gear === "DUMBBELLS" || e.gear === "GYM", weightName = "w-" + e.id;
  const weight = () => (weighted ? ui.drafts[weightName] ?? lastWeight(e.id) : "");
  const done = C.doneSets(ses), total = C.totalSets(ses);
  const resting = ses.restEndsAt > 0, working = ses.workEndsAt > 0;
  const left = C.remaining(resting ? ses.restEndsAt : ses.workEndsAt, resting ? ses.restTotal : ses.workTotal, now);
  const quit = () => { ui.sheet = { title: "Quit workout", body: () => html`<p>You've done ${done} of ${total} sets.</p>
    ${done > 0 && key("Save what I did", () => { ui.sheet = null; finishWorkout(); }, "orange", { wide: true })}
    ${key("Discard it", () => { ui.sheet = null; act((s) => C.A.discard(s)); go("move"); }, "grey", { wide: true })}
    ${key("Keep going", closeSheet, "grey", { wide: true })}` }; render(); };
  return page(e.name, `${ses.name} · move ${at + 1} of ${ses.exercises.length}`, html`
    ${meter(done / total, `${done} of ${total} sets done`, Math.min(total, 30))}
    <p class="tag">${done} / ${total} sets · <span id="elapsed">${clock(Math.max(Math.floor((now - ses.started) / 1000), 0))}</span> elapsed</p>
    ${now - ses.started > C.STALE_MS && html`<p class="dim">This workout started a while ago. Finish it to save what you did, or discard it.</p>`}
    ${(resting || working) && html`<div class="display pad timer"><p class="tag lit" role="status">${resting ? "● rest" : left > 0 ? "● hold it" : "● time. Mark the set done."}</p>
      <p class="count" id="count">${clock(left)}</p>
      <div class="row">${resting ? html`${key("+15 s", () => act((s) => C.A.addRest(s)), "grey grow")}${key("Skip rest", () => act((s) => C.A.stopTimers(s)), "orange grow")}` : key("Close timer", () => act((s) => C.A.stopTimers(s)), "grey grow")}</div></div>`}
    <ul class="how">${e.steps.map((t) => html`<li>${t}</li>`)}</ul>
    ${weighted && field(weightName, `Weight per hand or bar (${S().prefs.metric ? "kg" : "lb"})`, { hint: "optional", mode: "decimal", max: 7, value: lastWeight(e.id) })}
    ${work.sets.map((x, i) => {
      const value = (x.seconds ? x.seconds + " s" : x.reps + " reps") + (x.done && x.weightKg != null ? " @ " + C.fmtWeight(x.weightKg, S().prefs.metric) : "");
      const step = x.seconds ? 5 : 1;
      return html`<div class="set">${led(x.done)}<div><small>set ${i + 1}${x.done ? " · done" : ""}</small><b>${value}</b></div>
        <div class="row wrap">${x.done ? key("Undo", () => act((s) => C.A.undoSet(s, at, i)), "grey", { aria: `Undo set ${i + 1}` }) : html`
          ${key("−", () => act((s) => C.A.editSet(s, at, i, -step)), "grey", { aria: `Less for set ${i + 1}`, id: "less" + i })}
          ${key("+", () => act((s) => C.A.editSet(s, at, i, step)), "grey", { aria: `More for set ${i + 1}`, id: "more" + i })}
          ${x.seconds > 0 && key("Timer", () => act((s) => C.A.startWork(s, x.seconds)), "black", { aria: `Start timer for set ${i + 1}` })}
          ${key("Done", () => act((s) => C.A.completeSet(s, at, i, weight())), "orange", { aria: `Set ${i + 1} done` })}`}</div></div>`;
    })}
    <div class="row">${key("← Previous", () => act((s) => C.A.goTo(s, at - 1)), "grey grow", { off: at === 0 })}${key("Next move →", () => act((s) => C.A.goTo(s, at + 1)), "grey grow", { off: at === ses.exercises.length - 1 })}</div>
    ${key("Finish workout", finishWorkout, done === total ? "orange" : "black", { wide: true, off: done === 0 })}
    ${done === 0 && html`<p class="dim">Tick at least one set to save the workout.</p>`}
    ${key("Quit", quit, "grey", { wide: true })}<p class="dim">The back key pauses. Your sets are saved as you go.</p>`, { back: true });
}

// ---------- health ----------
function health() {
  const s = S(), log = C.dayLog(s, today), metric = s.prefs.metric;
  return page("Health", "today · " + short(today), html`
    ${legend("Water", "goal " + C.fmtWater(s.targets.waterMl, metric), "01")}
    <div class="display pad"><p class="tag lit">${log.waterMl >= s.targets.waterMl ? "● goal reached" : "water today"}</p><p class="num">${C.fmtWater(log.waterMl, metric)}</p>${meter(log.waterMl / s.targets.waterMl, `${log.waterMl} of ${s.targets.waterMl} millilitres`)}</div>
    <div class="row wrap">${C.cups(metric).map((ml) => key("+ " + C.fmtWater(ml, metric), () => act((x) => C.A.water(x, today, ml)), "orange"))}${key("Undo last", () => act((x) => C.A.undoWater(x, today)), "grey", { off: !log.waterAdds.length })}</div>
    ${form(() => { const ml = C.drink(draft("drink"), metric); if (ml == null) return say("Enter a whole number."); if (act((x) => C.A.water(x, today, ml))) clearDrafts("drink"); },
      html`${field("drink", `Other amount (${metric ? "ml" : "fl oz"})`, { hint: metric ? "e.g. 330" : "e.g. 12", mode: "numeric", max: 5 })}${submit("Add", "grey", "Add other amount")}`, "row end")}
    ${dayBars("water", s.targets.waterMl, (d) => d.waterMl)}

    ${legend("Sleep", "goal " + C.fmtHours(s.targets.sleepHours), "02")}
    <p>${log.sleepHours == null ? "How long did you sleep last night?" : "Last night: " + C.fmtHours(log.sleepHours)}</p>
    ${form(() => { if (act((x) => C.A.sleep(x, today, draft("hours"), draft("mins")))) clearDrafts("hours", "mins"); },
      html`<div class="row">${field("hours", "Hours", { hint: "7", mode: "numeric", max: 2 })}${field("mins", "Minutes", { hint: "30", mode: "numeric", max: 2 })}</div>
      <div class="row">${submit(log.sleepHours == null ? "Log sleep" : "Update sleep")}${log.sleepHours != null && key("Clear", () => act((x) => C.A.clearSleep(x, today)), "grey", { aria: "Clear sleep" })}</div>`, "stack")}
    <p class="dim">Logging earns XP whatever the number. Short nights happen.</p>
    ${dayBars("sleep", s.targets.sleepHours, (d) => d.sleepHours ?? 0)}

    ${legend("Steps", "goal " + s.targets.steps, "03")}
    <div class="display pad"><p class="tag lit">${log.steps == null ? "no steps yet" : "typed in by you"}</p><p class="num">${log.steps ?? 0}</p>${meter((log.steps ?? 0) / s.targets.steps, `${log.steps ?? 0} of ${s.targets.steps} steps`)}</div>
    ${form(() => { if (act((x) => C.A.steps(x, today, draft("steps")))) clearDrafts("steps"); }, html`${field("steps", "Steps today", { hint: "e.g. 5400", mode: "numeric", max: 6 })}${submit("Save", "orange", "Save steps")}`, "row end")}
    ${log.steps != null && key("Remove today's steps", () => act((x) => C.A.clearSteps(x, today)))}
    <p class="dim">A web page can't read your phone's step counter, so type the number from your phone or watch.</p>
    ${dayBars("steps", s.targets.steps, (d) => d.steps ?? 0)}

    ${legend("Weight", "optional", "04")}
    ${!s.prefs.trackWeight ? html`<p class="dim">Off by default. No goals, no scores and no XP, just a private note if you want one.</p>${key("Turn on weight log", () => act((x) => C.A.prefs(x, { trackWeight: true })))}` : html`
      ${log.weightKg != null && html`<p>Today: ${C.fmtWeight(log.weightKg, metric)}</p>`}
      ${form(() => { if (act((x) => C.A.weight(x, today, draft("weight")))) clearDrafts("weight"); }, html`${field("weight", `Weight (${metric ? "kg" : "lb"})`, { mode: "decimal", max: 7 })}${submit("Save", "orange", "Save weight")}`, "row end")}
      <div class="row wrap">${log.weightKg != null && key("Remove today's", () => act((x) => C.A.clearWeight(x, today)))}${key("Hide weight log", () => act((x) => C.A.prefs(x, { trackWeight: false })))}</div>
      ${weightChart()}`}
    ${key("Change daily goals", () => go("settings"), "grey", { wide: true })}`);
}

// ---------- glow ----------
function addHabitSheet() {
  let area = "SKIN";
  const add = (name, a) => {
    const error = store.act((s) => C.A.addHabit(s, name, a, crypto.randomUUID()));
    if (error) { ui.sheet.error = error; render(); } else { delete ui.drafts.habit; closeSheet(); }
  };
  ui.sheet = { title: "Add a habit", error: "", body() {
    const taken = C.activeHabits(S()).map((h) => h.name.toLowerCase());
    const ideas = C.HABITS.filter((h) => h.area === area && !taken.includes(h.name.toLowerCase()));
    return html`${form(() => add(draft("habit"), area), html`${field("habit", "Your own", { hint: "e.g. Stretch my neck" })}
      ${choices(Object.entries(C.AREAS).map(([id, name]) => choice(name, area === id, () => { area = id; render(); })))}
      ${this.error && html`<p class="tag lit" role="alert">${this.error}</p>`}${submit("Add habit", "orange wide")}`, "stack")}
      ${ideas.length > 0 && html`<p class="tag">or pick an idea</p><div class="row wrap">${ideas.map((h) => key(h.name, () => add(h.name, h.area)))}</div>`}
      ${key("Close", closeSheet, "black", { wide: true })}`;
  } };
  render();
}
function glow() {
  const s = S(), log = C.dayLog(s, today), habits = C.activeHabits(s), done = habits.filter((h) => log.habits.includes(h.id)).length;
  const days = C.lastDays(today, 28);
  return page("Glow-up", `${done} of ${habits.length} today · +${C.XP.HABIT} xp each`, html`
    ${habits.length ? html`${meter(done / habits.length, `${done} of ${habits.length} habits done today`, habits.length)}
      ${Object.entries(C.AREAS).map(([area, name]) => {
        const list = habits.filter((h) => h.area === area);
        return list.length > 0 && html`${legend(name, `${list.filter((h) => log.habits.includes(h.id)).length} / ${list.length}`)}<div>${list.map((h) => {
          const run = C.habitRun(s, h.id, today);
          return tickRow(h.name, log.habits.includes(h.id), () => act((x) => C.A.toggleHabit(x, today, h.id)), run > 1 ? run + " days running" : "", key("Info", () => go("habit/" + h.id), "grey", { aria: "Progress for " + h.name }));
        })}</div>`;
      })}`
    : html`<div class="display pad"><p class="tag lit">● empty list</p><p>No habits yet. Add one small thing you'd like to do most days.</p></div>`}
    ${habits.length > C.XP.HABITS_PER_DAY && html`<p class="dim">The first ${C.XP.HABITS_PER_DAY} ticks each day earn XP.</p>`}
    ${key("Add a habit", addHabitSheet, "orange", { wide: true })}
    ${legend("Last 4 weeks", "ticks per day")}${grid(days.map((d) => C.dayLog(s, d).habits.length / Math.max(habits.length, 1)), "Habits over the last 28 days")}
    <p class="dim">Brighter means more ticks. The outlined one is today.</p>`);
}
function habitPage(id) {
  const s = S(), h = s.habits.find((x) => x.id === id);
  if (!h) return page("Habit", "not found", html`<p class="dim">That habit doesn't exist.</p>`, { back: true });
  const days = C.lastDays(today, 56), on = (d) => C.dayLog(s, d).habits.includes(id), last28 = days.slice(-28).filter(on).length;
  const remove = () => confirm("Remove habit", "It leaves your daily list. Past ticks and XP stay.", "Remove", () => { if (act((x) => C.A.removeHabit(x, id))) go("glow"); });
  return page(h.name, C.AREAS[h.area], html`<div class="display pad"><div class="stats">${stat(C.habitRun(s, id, today), "days running")}${stat(last28, "of last 28")}${stat(Object.values(s.days).filter((d) => d.habits.includes(id)).length, "all time")}</div></div>
    ${legend("Last 8 weeks")}${grid(days.map((d) => (on(d) ? 1 : 0)), `${h.name}: ticked on ${last28} of the last 28 days`)}
    <p class="dim">A gap isn't a failure. Pick it back up whenever you like.</p>
    ${h.archived ? html`<p class="dim">This habit is no longer on your list. Add it again from Glow-up.</p>` : html`
      ${key(on(today) ? "Untick today" : "Tick today", () => act((x) => C.A.toggleHabit(x, today, id)), on(today) ? "grey" : "orange", { wide: true })}
      ${key("Remove from my list", remove, "grey", { wide: true })}`}`, { back: true });
}

// ---------- progress ----------
function stats() {
  const s = S(), l = C.levelInfo(s), days = C.lastDays(today, 14), xp = days.map((d) => C.xpOn(s, d));
  const monday = C.weekStart(today), weeks = Array.from({ length: 8 }, (_, i) => C.addDays(monday, (i - 7) * 7));
  const counts = weeks.map((w) => s.workouts.filter((x) => x.day >= w && x.day < C.addDays(w, 7)).length);
  return page("Progress", `level ${l.level} · ${l.total} xp`, html`
    <div class="display pad"><div class="stats">${stat(C.streak(s, today).count, "streak")}${stat(s.workouts.length, "workouts")}${stat(s.workouts.reduce((n, w) => n + C.doneSets(w), 0), "sets")}${stat(Object.values(s.days).reduce((n, d) => n + d.habits.length, 0), "habit ticks")}</div></div>
    <div class="row wrap">${key("History", () => go("history"), "black")}${key("Badges", () => go("badges"), "black")}${key("Rewards", () => go("rewards"), "black")}</div>
    ${legend("XP", "last 14 days", "01")}${bars(xp, days, `XP for the last 14 days, ${xp.reduce((a, b) => a + b, 0)} in total`, null, "No XP yet. A glass of water is a good start.")}
    ${legend("Workouts", "last 8 weeks", "02")}${bars(counts, weeks, "Workouts per week: " + counts.join(", "), null, "No workouts yet.")}
    ${legend("Habits", "ticks per day", "03")}${dayBars("habits", null, (d) => d.habits.length)}
    ${legend("Water", "ml", "04")}${dayBars("water", s.targets.waterMl, (d) => d.waterMl)}
    ${legend("Sleep", "hours", "05")}${dayBars("sleep", s.targets.sleepHours, (d) => d.sleepHours ?? 0)}
    ${legend("Steps", "per day", "06")}${dayBars("steps", s.targets.steps, (d) => d.steps ?? 0)}
    ${s.prefs.trackWeight && html`${legend("Weight", "private", "07")}${weightChart()}`}`);
}
function summary(day) {
  const s = S(), d = C.dayLog(s, day), m = s.prefs.metric;
  return [d.habits.length && d.habits.length + " habits", d.waterMl && C.fmtWater(d.waterMl, m), d.sleepHours != null && "slept " + C.fmtHours(d.sleepHours), d.steps != null && d.steps + " steps", s.prefs.trackWeight && d.weightKg != null && C.fmtWeight(d.weightKg, m), d.rest && "rest day"].filter(Boolean).join(" · ");
}
function historyPage() {
  const s = S();
  const days = [...new Set([...Object.keys(s.days), ...s.workouts.map((w) => w.day), ...Object.values(s.awards).map((a) => a.day)])]
    .filter((d) => summary(d) || C.xpOn(s, d) || s.workouts.some((w) => w.day === d)).sort().reverse();
  return page("History", `${days.length} days with entries`, html`${!days.length && html`<p class="dim">Nothing logged yet. Come back after your first quest.</p>`}
    ${days.slice(0, ui.shown).map((d) => html`<section>${legend(short(d), `+${C.xpOn(s, d)} xp`)}<p class="dim">${summary(d)}</p>${recent().filter((w) => w.day === d).map(workoutRow)}</section>`)}
    ${days.length > ui.shown && key("Show older days", () => { ui.shown += 30; render(); }, "grey", { wide: true })}`, { back: true });
}
function badges() {
  const s = S();
  return page("Badges", `${Object.keys(s.badges).length} of ${C.BADGES.length} · +${C.XP.BADGE} xp each`, html`${key("Level rewards", () => go("rewards"), "black", { wide: true })}
    ${[...C.BADGES].sort((a, b) => !s.badges[a.id] - !s.badges[b.id]).map(badgeRow)}`, { back: true });
}
function rewards() {
  const s = S(), l = C.levelInfo(s), st = C.streak(s, today), title = C.titleName(s.prefs, l.level);
  const name = ([, n, at]) => (at <= l.level ? n : `${n} · lv ${at}`);
  return page("Rewards", `level ${l.level} · ${l.need - l.into} xp to the next`, html`${meter(l.into / l.need, `${l.into} of ${l.need} XP to level ${l.level + 1}`)}
    ${legend("Accent colour", "keys and lights", "01")}${choices(C.ACCENTS.map((u) => choice(name(u), s.prefs.accent === u[0], () => act((x) => C.A.equip(x, { accent: u[0] })))))}
    ${legend("Title", "shown on home", "02")}${choices(C.TITLES.map((u) => choice(name(u), title === u[1], () => act((x) => C.A.equip(x, { title: u[0] })))))}
    ${legend("Streak shields", `${st.shields} / ${C.MAX_SHIELDS}`, "03")}<div class="row">${Array.from({ length: C.MAX_SHIELDS }, (_, i) => pixel("shield", 40, i < st.shields ? "lit" : "off"))}</div>
    <p class="dim">You earn one every ${C.SHIELD_EVERY} active days. It is spent by itself when you miss more than your ${C.FREE_PER_WEEK} free days in a week.</p>
    ${legend("How XP works", "", "04")}${[["Workout", `${C.XP.WORKOUT_BASE} + ${C.XP.PER_SET} per set, up to ${C.XP.WORKOUT_MAX} · ${C.XP.WORKOUTS_PER_DAY} a day`], ["Habit tick", `${C.XP.HABIT} · ${C.XP.HABITS_PER_DAY} a day`], ["Water goal", C.XP.WATER], ["Sleep logged / goal met", `${C.XP.SLEEP_LOGGED} / +${C.XP.SLEEP_GOAL}`], ["Step goal", C.XP.STEPS], ["Rest day check-in", C.XP.REST], ["Daily quest / all three", `${C.XP.QUEST} / +${C.XP.SWEEP}`], ["Badge", C.XP.BADGE], ["Weight", "none, on purpose"]].map(([a, b]) => html`<p><b>${a}</b><small class="block">${b}</small></p>`)}`, { back: true });
}

// ---------- settings ----------
const clockTime = (m) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
/** A web page can't wake itself up later, so the reminder is a repeating calendar event. */
function calendarFile(minute) {
  const now = new Date(), at = clockTime(minute).replace(":", "") + "00";
  const stamp = now.toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
  const text = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//hammi.ca//LV-1//EN", "BEGIN:VEVENT", "UID:lv1-daily@hammi.ca", `DTSTAMP:${stamp}`, `DTSTART:${C.dayKey(now).replaceAll("-", "")}T${at}`, "DURATION:PT5M", "RRULE:FREQ=DAILY", "SUMMARY:LV-1: today's quests", "DESCRIPTION:Pick the easiest one. https://hammi.ca/lv-1/", "BEGIN:VALARM", "ACTION:DISPLAY", "DESCRIPTION:LV-1 quests", "TRIGGER:PT0M", "END:VALARM", "END:VEVENT", "END:VCALENDAR", ""].join("\r\n");
  const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(new Blob([text], { type: "text/calendar" })), download: "lv-1-reminder.ics" });
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
const stepper = (label, value, less, more) => html`<div class="stepper"><div><span class="lb">${label}</span><b>${value}</b></div>${key("−", less, "grey", { aria: "Less: " + label, id: "less-" + label })}${key("+", more, "grey", { aria: "More: " + label, id: "more-" + label })}</div>`;
const STATUS = { unknown: "checking…", "signed-out": "not signed in", syncing: "syncing…", synced: "saved to your account", offline: "offline · saved on this device", error: "sync problem" };
function settings() {
  const s = S(), p = s.prefs, t = s.targets;
  const target = (change) => act((x) => C.A.targets(x, { ...x.targets, ...change }));
  const pref = (change) => act((x) => C.A.prefs(x, change));
  const erase = () => confirm("Erase everything", store.who === "guest" ? "Workouts, logs, habits, XP and badges on this browser will be gone for good." : "Workouts, logs, habits, XP and badges will be gone for good, here and in your account.", "Erase", async () => {
    const error = await store.erase();
    if (error) say(error); else { ui.onb = null; go("home"); }
  });
  return page("Settings", "system", html`
    ${legend("Account", "hammi.ca", "01")}
    <p>${led(store.status === "synced")} ${store.account ? "Signed in as " + store.account.display + " · " : ""}${STATUS[store.status]}</p>
    ${store.problem && html`<p class="dim">${store.problem}</p>`}
    <div class="row wrap">${store.account ? html`${key("Sync now", () => store.sync())}<a class="k grey" href="/account/">Manage account</a>` : html`<a class="k orange" href="${SIGN_IN}">Sign in with hammi.ca</a>${key("Check again", () => store.sync())}`}</div>
    <p class="dim">Signed in, your progress is saved to your account and follows you to other devices. Signed out, it stays in this browser.</p>

    ${legend("You", "", "02")}<p>${s.profile.goals.map((g) => C.GOALS[g]).join(", ")} · ${C.FITNESS[s.profile.fitness][0]} · ${s.profile.minutes} min</p>
    ${key("Edit training profile", () => { ui.onb = null; go("profile"); }, "grey", { wide: true })}

    ${legend("Daily goals", "kept gentle", "03")}
    ${stepper("Water", C.fmtWater(t.waterMl, p.metric), () => target({ waterMl: t.waterMl - 250 }), () => target({ waterMl: t.waterMl + 250 }))}
    ${stepper("Steps", t.steps, () => target({ steps: t.steps - 500 }), () => target({ steps: t.steps + 500 }))}
    ${stepper("Sleep", C.fmtHours(t.sleepHours), () => target({ sleepHours: t.sleepHours - 0.5 }), () => target({ sleepHours: t.sleepHours + 0.5 }))}
    <p class="dim">Today's quests keep the goals they started with. New ones follow tomorrow.</p>

    ${legend("Look", "", "04")}${choices([["system", "Match site"], ["light", "Light"], ["dark", "Dark"]].map(([id, n]) => choice(n, p.theme === id, () => pref({ theme: id }))), 3)}
    ${choices([[true, "Metric"], [false, "Imperial"]].map(([v, n]) => choice(n, p.metric === v, () => pref({ metric: v }))))}
    <div>${tickRow("Vibrate on taps", p.haptics, () => pref({ haptics: !p.haptics }), "on phones that allow it")}
    ${tickRow("Weight log", p.trackWeight, () => pref({ trackWeight: !p.trackWeight }), "private, no goals, no xp")}</div>
    ${key("Accent colours and titles", () => go("rewards"), "grey", { wide: true })}

    ${legend("Reminder", clockTime(p.reminderMinute), "05")}
    ${stepper("Time", clockTime(p.reminderMinute), () => pref({ reminderMinute: (p.reminderMinute + 1410) % 1440 }), () => pref({ reminderMinute: (p.reminderMinute + 30) % 1440 }))}
    ${key("Add a daily reminder to my calendar", () => calendarFile(p.reminderMinute), "grey", { wide: true })}
    <p class="dim">This downloads a repeating event. To stop it, delete it from your calendar.</p>

    ${legend("About", "lv-1 · web", "06")}
    <p class="dim">Your save lives in this browser and, when you're signed in, on hammi.ca's LV-1 server. No tracking. Not medical advice. Stop if something hurts.</p>
    ${key("Erase all my data", erase, "grey", { wide: true })}`, { back: true });
}

// ---------- sheets, toast, celebrations ----------
function confirm(title, text, yes, onYes) {
  ui.sheet = { title, body: () => html`<p>${text}</p><div class="row">${key("Cancel", closeSheet, "grey grow")}${key(yes, () => { closeSheet(); onYes(); }, "orange grow")}</div>` };
  render();
}
function closeSheet() { ui.sheet = null; render(); }
function party(r) {
  const done = () => { store.rewards.splice(store.rewards.indexOf(r), 1); render(); };
  const b = C.BADGES.find((x) => x.id === r.id);
  const [tag, title, icon, text] = r.type === "level"
    ? ["● level up", "LV " + String(r.level).padStart(2, "0"), "up", C.unlocksAt(r.level).length ? "Unlocked: " + C.unlocksAt(r.level).join(", ") : "Keep going."]
    : ["● badge earned · +" + C.XP.BADGE + " xp", b.name, b.icon, b.how];
  return { title: tag, close: done, party: true, body: () => html`<div class="burst">${Array.from({ length: 36 }, (_, i) => html`<i style="--x:${((i * 53) % 100) - 50};--y:${((i * 29) % 60) + 30};--c:${i % 3}"></i>`)}${pixel(icon, 88, "lit pop")}</div><p class="count center">${title}</p><p class="center mute">${text}</p>${key("Nice", done, "orange", { wide: true })}` };
}
let shownGain = null;
function renderToast() {
  $("toast").textContent = ui.note;
  $("toast").hidden = !ui.note;
}
function renderGain() {
  const gain = store.rewards.findLast((r) => r.type === "gain");
  if (!gain || gain === shownGain) return;
  shownGain = gain;
  store.rewards = store.rewards.filter((r) => r.type !== "gain" || r === gain); // show the newest, don't queue
  if (S().prefs.haptics) navigator.vibrate?.(30);
  const el = $("gain");
  el.innerHTML = html`<div class="display"><p class="num">+${gain.xp} XP</p><p class="tag">${gain.label}</p></div>`.s;
  el.hidden = false;
  clearTimeout(renderGain.t);
  renderGain.t = setTimeout(() => { el.hidden = true; store.rewards = store.rewards.filter((r) => r !== gain); }, 2200);
}

// ---------- render ----------
const TABS = [["home", "Home"], ["move", "Move"], ["health", "Health"], ["glow", "Glow"], ["stats", "Stats"]];
const TAB_OF = { routine: "move", library: "move", exercise: "move", workout: "move", session: "move", habit: "glow", history: "stats", badges: "stats", rewards: "stats" };
function view() {
  const [name, ...rest] = route().split("/"), arg = rest.join("/");
  if (!S().onboarded) return [onboarding(false), false];
  const pages = { home, move, library, session, health, glow, stats, history: historyPage, badges, rewards, settings, routine: () => routinePage(arg), exercise: () => exercisePage(arg), workout: () => workoutPage(arg), habit: () => habitPage(arg), profile: () => onboarding(true) };
  return [(pages[name] ?? home)(), name !== "session" && name !== "profile"];
}
function applyLook() {
  const p = S().prefs, site = storage.getItem("hammi-theme");
  const theme = p.theme === "system" ? site : p.theme;
  if (theme === "light" || theme === "dark") document.documentElement.dataset.theme = theme;
  else delete document.documentElement.dataset.theme;
  document.documentElement.dataset.accent = p.accent;
}
let queued = false;
function schedule() { if (!queued) { queued = true; queueMicrotask(() => { queued = false; render(); }); } }
function render() {
  const focus = document.activeElement, focusId = focus?.id, focusDo = focus?.dataset?.do, caret = focus?.selectionStart;
  const inSheet = !!focus?.closest?.("dialog");
  handlers = [];
  applyLook();
  const [body, nav] = view();
  $("app").innerHTML = body.s;
  $("nav").hidden = !nav;
  const tab = TAB_OF[route().split("/")[0]] ?? route().split("/")[0];
  $("nav").innerHTML = !nav ? "" : html`${TABS.map(([id, label]) => html`<a class="sk" href="#/${id}" aria-current="${tab === id ? "page" : "false"}"><span class="led ${tab === id ? "on" : ""}"></span><span class="k ${tab === id ? "orange" : "grey"}">${label}</span></a>`)}`.s;

  const big = store.rewards.find((r) => r.type !== "gain");
  const sheet = ui.sheet ?? (big && party(big));
  const dialog = $("sheet");
  if (sheet) {
    const scroll = dialog.scrollTop;
    dialog.innerHTML = html`<h2 class="tag lit" id="sheet-title">${sheet.title}</h2>${sheet.body()}`.s;
    dialog.onclose = null;
    dialog.oncancel = (e) => { e.preventDefault(); (sheet.close ?? closeSheet)(); };
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = scroll;
  } else if (dialog.open) dialog.close();

  // Redrawing replaces the elements, so put keyboard focus back where it was.
  const again = (focusId && $(focusId)) || (focusDo != null && !inSheet && document.querySelector(`#app [data-do="${focusDo}"]`));
  if (again && again !== document.activeElement) {
    again.focus({ preventScroll: true });
    if (caret != null && again.setSelectionRange) try { again.setSelectionRange(caret, caret); } catch { /* not a text box */ }
  }
  renderGain();
  keepAwake();
}

document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-do]");
  if (!el || el.disabled) return;
  if (S().prefs.haptics) navigator.vibrate?.(8);
  handlers[Number(el.dataset.do)]?.();
});
document.addEventListener("submit", (e) => {
  const el = e.target.closest("[data-submit]");
  if (!el) return;
  e.preventDefault();
  handlers[Number(el.dataset.submit)]?.();
});
document.addEventListener("input", (e) => {
  if (!e.target.name) return;
  ui.drafts[e.target.name] = e.target.value;
  if (e.target.name === "q") render();
});

let wake = null;
async function keepAwake() {
  const want = route() === "session" && !!S().session && !document.hidden;
  try {
    if (want && !wake) { wake = "asking"; wake = await navigator.wakeLock.request("screen"); wake.addEventListener("release", () => { wake = null; }); }
    else if (!want && wake?.release) { await wake.release(); wake = null; }
  } catch { wake = null; }
}

addEventListener("hashchange", () => { if (!ui.sheet?.sticky) ui.sheet = null; ui.note = ""; renderToast(); if (route() !== "profile") ui.onb = S().onboarded ? null : ui.onb; render(); window.scrollTo(0, 0); });
addEventListener("storage", (e) => { if (e.key?.startsWith("lv1:data") || e.key === "lv1:who") store.reload(); if (e.key?.startsWith("hammi-")) render(); });
addEventListener("online", () => store.sync());
function wakeUp() {
  today = C.dayKey();
  store.refresh();
  store.sync();
  render();
}
document.addEventListener("visibilitychange", () => { if (!document.hidden) wakeUp(); else keepAwake(); });
addEventListener("pageshow", (e) => { if (e.persisted) wakeUp(); });

setInterval(() => {
  if (C.dayKey() !== today) { today = C.dayKey(); store.refresh(); render(); }
  const ses = S().session;
  if (!ses || route() !== "session") return;
  const now = Date.now(), elapsed = $("elapsed"), count = $("count");
  if (elapsed) elapsed.textContent = clock(Math.max(Math.floor((now - ses.started) / 1000), 0));
  const resting = ses.restEndsAt > 0;
  if (!count || !(resting || ses.workEndsAt > 0)) return;
  const left = C.remaining(resting ? ses.restEndsAt : ses.workEndsAt, resting ? ses.restTotal : ses.workTotal, now);
  const was = count.textContent;
  count.textContent = clock(left);
  if (left === 0 && was !== "0:00") {
    if (S().prefs.haptics) navigator.vibrate?.([200, 100, 200]);
    if (resting) act((s) => C.A.stopTimers(s)); else render();
  } else if (left === 0 && resting) act((s) => C.A.stopTimers(s));
}, 250);

render();
store.refresh();
store.sync();
if (store.recovered) say("Your saved data couldn't be read. A copy was kept, and you're starting fresh.");
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
