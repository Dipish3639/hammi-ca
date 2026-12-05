// Game rules, data changes and device-to-device merging. No DOM here, so Node can test it.
// Mirrors the Android app (core/*.kt). Days are local yyyy-mm-dd strings fixed when logged.
import { EXERCISES, HABITS, STARTERS } from "./content.js";
export { EXERCISES, HABITS, STARTERS };

export const GOALS = { STRENGTH: "Get stronger", STAMINA: "Build stamina", MOBILITY: "Move freely", GENERAL: "Feel good" };
export const FITNESS = { BEGINNER: ["Starting out", 1], INTERMEDIATE: ["Some practice", 2], ADVANCED: ["Experienced", 3] };
export const GEAR = { NONE: "Bodyweight", DUMBBELLS: "Dumbbells", BANDS: "Bands", BAR: "Pull-up bar", GYM: "Full gym" };
export const AREAS = { SKIN: "Skincare", POSTURE: "Posture", GROOMING: "Grooming", MIND: "Mindset" };
export const GROUPS = { PUSH: "Push", PULL: "Pull", LEGS: "Legs", CORE: "Core", CARDIO: "Cardio", MOBILITY: "Mobility" };

export const XP = { HABIT: 10, WATER: 20, SLEEP_LOGGED: 10, SLEEP_GOAL: 10, STEPS: 25, REST: 15, QUEST: 30, SWEEP: 20, BADGE: 50, WORKOUT_BASE: 20, PER_SET: 5, WORKOUT_MAX: 100, WORKOUTS_PER_DAY: 2, HABITS_PER_DAY: 8 };
export const workoutXp = (sets) => Math.min(XP.WORKOUT_BASE + XP.PER_SET * sets, XP.WORKOUT_MAX);

export const MAX_HABITS = 20;
export const STALE_MS = 12 * 60 * 60 * 1000;

// ---------- dates ----------
const pad = (n) => String(n).padStart(2, "0");
export const dayKey = (date = new Date()) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
const dayNum = (d) => { const [y, m, x] = d.split("-").map(Number); return Date.UTC(y, m - 1, x) / 864e5; };
const fromNum = (n) => new Date(n * 864e5).toISOString().slice(0, 10);
export const addDays = (d, n) => fromNum(dayNum(d) + n);
export const weekStart = (d) => addDays(d, -((dayNum(d) + 3) % 7));
export const lastDays = (today, count) => Array.from({ length: count }, (_, i) => addDays(today, i - count + 1));

// ---------- state ----------
export const emptyState = () => ({
  v: 1, onboarded: false,
  profile: { name: "", goals: ["GENERAL"], fitness: "BEGINNER", gear: [], minutes: 20, daysPerWeek: 3 },
  targets: { waterMl: 2000, steps: 7000, sleepHours: 8 },
  prefs: { theme: "system", accent: "orange", title: "", metric: true, trackWeight: false, haptics: true, reminderMinute: 18 * 60 },
  habits: [], days: {}, workouts: [], deleted: [], session: null, awards: {}, badges: {}, quests: {}, seenLevel: 1,
  t: {}, // when each of profile, targets, prefs and session last changed, for merging devices
});
const emptyDay = () => ({ waterMl: 0, waterAdds: [], sleepHours: null, steps: null, weightKg: null, habits: [], rest: false, t: {} });
export const dayLog = (s, d) => s.days[d] ?? emptyDay();
export const activeHabits = (s) => s.habits.filter((h) => !h.archived);
export const hasProgress = (s) => s.workouts.length > 0 || Object.keys(s.awards).length > 0 || Object.keys(s.days).length > 0;
const doneSets = (w) => w.exercises.reduce((n, e) => n + e.sets.filter((x) => x.done).length, 0);
export { doneSets };
export const totalSets = (w) => w.exercises.reduce((n, e) => n + e.sets.length, 0);

// ---------- levels and streaks ----------
export const need = (level) => 100 + 50 * (level - 1);
export function levelOf(total) {
  let level = 1, rest = Math.max(total, 0);
  while (rest >= need(level)) { rest -= need(level); level++; }
  return { level, into: rest, need: need(level), total: Math.max(total, 0) };
}
export const totalXp = (s) => Object.values(s.awards).reduce((n, a) => n + a.xp, 0);
export const levelInfo = (s) => levelOf(totalXp(s));
export const xpOn = (s, d) => Object.values(s.awards).reduce((n, a) => n + (a.day === d ? a.xp : 0), 0);

export const ACCENTS = [["orange", "Signal orange", 1], ["blue", "Cobalt", 2], ["green", "Moss", 4], ["violet", "Violet", 6], ["gold", "Brass", 9]];
export const TITLES = [["rookie", "Rookie", 1], ["regular", "Regular", 3], ["steady", "Steady Hand", 5], ["athlete", "Athlete", 8], ["radiant", "Radiant", 12], ["legend", "Legend", 16]];
export const titleName = (prefs, level) => (TITLES.find((t) => t[0] === prefs.title && t[2] <= level) ?? TITLES.filter((t) => t[2] <= level).at(-1))[1];
export const unlocksAt = (level) => [...ACCENTS.filter((a) => a[2] === level).map((a) => a[1] + " accent"), ...TITLES.filter((t) => t[2] === level).map((t) => `“${t[1]}” title`)];

export const FREE_PER_WEEK = 2, SHIELD_EVERY = 7, MAX_SHIELDS = 2;
/** count = active days in the chain. 2 misses in any 7 are free, then a shield, then it restarts. */
export function streakOf(activeDays, today) {
  const active = new Set([...activeDays].map(dayNum));
  if (!active.size) return { count: 0, shields: 0, freeLeft: FREE_PER_WEEK, activeToday: false };
  const now = dayNum(today);
  let first = Infinity, last = now;
  for (const d of active) { first = Math.min(first, d); last = Math.max(last, d); }
  let count = 0, shields = 0, free = [];
  for (let d = first; d <= last; d++) {
    if (active.has(d)) {
      count++;
      if (count % SHIELD_EVERY === 0) shields = Math.min(shields + 1, MAX_SHIELDS);
    } else if (d < now && count > 0) {
      if (free.filter((x) => x > d - 7).length < FREE_PER_WEEK) free.push(d);
      else if (shields > 0) shields--;
      else { count = 0; shields = 0; free = []; }
    }
  }
  return { count, shields, freeLeft: Math.max(FREE_PER_WEEK - free.filter((x) => x > now - 7).length, 0), activeToday: active.has(now) };
}
export const activeDays = (s) => new Set(Object.entries(s.awards).filter(([k]) => /^(quest|workout|rest):/.test(k)).map(([, a]) => a.day));
export const streak = (s, today) => streakOf(activeDays(s), today);

// ---------- quests ----------
export function makeQuests(s, day) {
  const n = ((dayNum(day) % 997) + 997) % 997;
  const sets = 4 + FITNESS[s.profile.fitness][1] * 2;
  const walk = Math.floor(Math.floor((s.targets.steps * 6) / 10) / 500) * 500;
  const move = [
    { pillar: "MOVE", kind: "WORKOUT", target: 1, title: "Finish a workout" },
    { pillar: "MOVE", kind: "SETS", target: sets, title: `Complete ${sets} sets` },
    { pillar: "MOVE", kind: "WALK", target: walk, title: `Walk ${walk} steps` },
  ][n % 3];
  const health = [
    { pillar: "HEALTH", kind: "WATER", target: s.targets.waterMl, title: "Hit your water goal" },
    { pillar: "HEALTH", kind: "SLEEP", target: 1, title: "Log last night's sleep" },
    { pillar: "HEALTH", kind: "WATER", target: Math.floor(s.targets.waterMl / 2), title: "Get halfway on water" },
  ][(Math.floor(n / 3) + n) % 3];
  const habits = activeHabits(s);
  const areas = [...new Set(habits.map((h) => h.area))];
  const count = Math.min(3, Math.max(1, habits.length));
  const area = areas[Math.floor(n / 2) % areas.length];
  const glow = areas.length && n % 2 === 0
    ? { pillar: "GLOW", kind: "AREA", area, target: 1, title: `Tick a ${AREAS[area].toLowerCase()} habit` }
    : { pillar: "GLOW", kind: "HABITS", target: count, title: count === 1 ? "Tick 1 habit" : `Tick ${count} habits` };
  return [move, health, glow];
}
export function questValue(s, day, q) {
  const log = dayLog(s, day);
  const workouts = s.workouts.filter((w) => w.day === day);
  switch (q.kind) {
    case "WORKOUT": return workouts.length;
    case "SETS": return workouts.reduce((n, w) => n + doneSets(w), 0);
    case "WALK": return log.steps ?? 0;
    case "WATER": return log.waterMl;
    case "SLEEP": return log.sleepHours == null ? 0 : 1;
    case "HABITS": return log.habits.length;
    case "AREA": return s.habits.filter((h) => h.area === q.area && log.habits.includes(h.id)).length;
    default: return 0;
  }
}
export const questDone = (s, day, q) => questValue(s, day, q) >= q.target;

// ---------- badges and XP ----------
const awardCount = (s, prefix) => Object.keys(s.awards).filter((k) => k.startsWith(prefix)).length;
const habitTicks = (s) => Object.values(s.days).reduce((n, d) => n + d.habits.length, 0);
const badge = (id, name, how, target, icon, value) => ({ id, name, how, target, icon, value });
export const BADGES = [
  badge("first_workout", "First rep", "Finish your first workout", 1, "bolt", (s) => s.workouts.length),
  badge("workouts_10", "Regular", "Finish 10 workouts", 10, "bolt", (s) => s.workouts.length),
  badge("workouts_50", "Iron habit", "Finish 50 workouts", 50, "bolt", (s) => s.workouts.length),
  badge("sets_100", "Hundred club", "Complete 100 sets", 100, "star", (s) => s.workouts.reduce((n, w) => n + doneSets(w), 0)),
  badge("streak_3", "Warming up", "Reach a 3-day streak", 3, "flame", (s, t) => streak(s, t).count),
  badge("streak_7", "One week", "Reach a 7-day streak", 7, "flame", (s, t) => streak(s, t).count),
  badge("streak_30", "A whole month", "Reach a 30-day streak", 30, "flame", (s, t) => streak(s, t).count),
  badge("water_7", "Well watered", "Hit your water goal on 7 days", 7, "drop", (s) => awardCount(s, "water:")),
  badge("sleep_7", "Night owl, retired", "Log sleep on 7 nights", 7, "moon", (s) => awardCount(s, "sleep:")),
  badge("steps_5", "Long way round", "Hit your step goal on 5 days", 5, "star", (s) => awardCount(s, "steps:")),
  badge("habits_25", "Little things", "Tick 25 habits", 25, "heart", habitTicks),
  badge("habits_100", "Glow engine", "Tick 100 habits", 100, "heart", habitTicks),
  badge("rest_3", "Rest is training", "Check in 3 rest days", 3, "moon", (s) => Object.values(s.days).filter((d) => d.rest).length),
  badge("sweep_1", "Clean sweep", "Finish all 3 daily quests", 1, "star", (s) => awardCount(s, "sweep:")),
  badge("sweep_7", "Sweeper", "Clear all quests on 7 days", 7, "star", (s) => awardCount(s, "sweep:")),
  badge("level_5", "Level five", "Reach level 5", 5, "shield", (s) => levelInfo(s).level),
  badge("level_10", "Double digits", "Reach level 10", 10, "shield", (s) => levelInfo(s).level),
];

export function awardsFor(s, day) {
  const out = {};
  const add = (key, xp, label) => { out[key] = { day, xp, label }; };
  const log = dayLog(s, day);
  [...log.habits].sort().slice(0, XP.HABITS_PER_DAY).forEach((id) => add(`habit:${day}:${id}`, XP.HABIT, s.habits.find((h) => h.id === id)?.name ?? "Habit"));
  if (log.waterMl >= s.targets.waterMl) add(`water:${day}`, XP.WATER, "Water goal");
  if (log.sleepHours != null) {
    add(`sleep:${day}`, XP.SLEEP_LOGGED, "Sleep logged");
    if (log.sleepHours >= s.targets.sleepHours) add(`sleepgoal:${day}`, XP.SLEEP_GOAL, "Sleep goal");
  }
  if ((log.steps ?? 0) >= s.targets.steps) add(`steps:${day}`, XP.STEPS, "Step goal");
  if (log.rest) add(`rest:${day}`, XP.REST, "Rest day");
  s.workouts.filter((w) => w.day === day).sort((a, b) => a.ended - b.ended).slice(0, XP.WORKOUTS_PER_DAY)
    .forEach((w) => add(`workout:${w.id}`, workoutXp(doneSets(w)), w.name));
  const quests = s.quests[day] ?? [];
  quests.filter((q) => questDone(s, day, q)).forEach((q) => add(`quest:${day}:${q.pillar}`, XP.QUEST, `Quest: ${q.title}`));
  if (quests.length && quests.every((q) => questDone(s, day, q))) add(`sweep:${day}`, XP.SWEEP, "All quests");
  return out;
}
const reprice = (s, day) => ({ ...s, awards: { ...Object.fromEntries(Object.entries(s.awards).filter(([k, a]) => a.day !== day || k.startsWith("badge:"))), ...awardsFor(s, day) } });

function unlock(s, today) {
  // Badge XP can itself reach a level badge, so repeat until nothing new unlocks.
  for (;;) {
    const fresh = BADGES.filter((b) => !(b.id in s.badges) && b.value(s, today) >= b.target);
    if (!fresh.length) return s;
    s = {
      ...s,
      badges: { ...s.badges, ...Object.fromEntries(fresh.map((b) => [b.id, today])) },
      awards: { ...s.awards, ...Object.fromEntries(fresh.map((b) => ["badge:" + b.id, { day: today, xp: XP.BADGE, label: "Badge: " + b.name }])) },
    };
  }
}

/** Re-derives the XP of the given days after a change. Awards are keyed, so repeating never pays twice. */
export function settle(before, changed, days, today) {
  let s = today in changed.quests ? changed : { ...changed, quests: { ...changed.quests, [today]: makeQuests(changed, today) } };
  for (const d of new Set(days)) s = reprice(s, d);
  s = unlock(s, today);
  const level = levelInfo(s).level;
  const rewards = [];
  const gained = Object.entries(s.awards).filter(([k]) => !(k in before.awards)).map(([, a]) => a);
  if (gained.length) rewards.push({ type: "gain", xp: gained.reduce((n, a) => n + a.xp, 0), label: gained.length === 1 ? gained[0].label : `${gained.length} rewards` });
  for (let l = before.seenLevel + 1; l <= level; l++) rewards.push({ type: "level", level: l });
  Object.keys(s.badges).filter((id) => !(id in before.badges)).forEach((id) => rewards.push({ type: "badge", id }));
  return { state: { ...s, seenLevel: Math.max(s.seenLevel, level) }, rewards };
}

// ---------- changes (bad input throws a message meant for the screen) ----------
export class Invalid extends Error {}
const check = (ok, message) => { if (!ok) throw new Invalid(message); };
export const number = (text) => { const t = String(text).trim().replace(",", "."); const n = Number(t); return t !== "" && Number.isFinite(n) ? n : null; };
const whole = (text) => (/^\d+$/.test(String(text).trim()) ? Number(String(text).trim()) : null);

const LB = 0.45359237, FLOZ = 29.5735;
export const kgToLb = (kg) => kg / LB;
export const fmtWeight = (kg, metric) => (metric ? `${kg.toFixed(1)} kg` : `${kgToLb(kg).toFixed(1)} lb`);
export const fmtWater = (ml, metric) => (metric ? `${ml} ml` : `${Math.round(ml / FLOZ)} fl oz`);
export const cups = (metric) => (metric ? [250, 500] : [237, 473]);
export const drink = (text, metric) => { const n = whole(text); return n == null || n > 100000 ? null : metric ? n : Math.round(n * FLOZ); };
export const fmtHours = (h) => { const m = Math.round(h * 60); return m % 60 ? `${Math.floor(m / 60)} h ${m % 60} m` : `${m / 60} h`; };

function editDay(s, day, key, change, now) {
  const old = dayLog(s, day);
  return { ...s, days: { ...s.days, [day]: { ...old, ...change(old), t: { ...old.t, [key]: now } } } };
}
const group = (s, key, value, now) => ({ ...s, [key]: value, t: { ...s.t, [key]: now } });
const cleanProfile = (p) => {
  check(p.goals.length, "Pick at least one goal.");
  return { ...p, name: p.name.trim().slice(0, 24) };
};
const clamp = (n, lo, hi) => Math.min(Math.max(n, lo), hi);

export const A = {
  onboard(s, profile, habitIds, now = Date.now()) {
    const habits = s.habits.length ? s.habits : HABITS.filter((h) => habitIds.includes(h.id)).map((h) => ({ ...h, archived: false, at: now }));
    return { ...group(s, "profile", cleanProfile(profile), now), onboarded: true, habits };
  },
  profile: (s, profile, now = Date.now()) => group(s, "profile", cleanProfile(profile), now),
  targets: (s, t, now = Date.now()) => group(s, "targets", { waterMl: clamp(t.waterMl, 1000, 4000), steps: clamp(t.steps, 2000, 20000), sleepHours: clamp(t.sleepHours, 7, 10) }, now),
  prefs: (s, change, now = Date.now()) => group(s, "prefs", { ...s.prefs, ...change }, now),
  equip(s, change, now = Date.now()) {
    const level = levelInfo(s).level;
    const list = "accent" in change ? ACCENTS : TITLES;
    check(list.some((u) => u[0] === (change.accent ?? change.title) && u[2] <= level), "Not unlocked yet.");
    return A.prefs(s, change, now);
  },
  water(s, day, ml, now = Date.now()) {
    check(Number.isInteger(ml) && ml >= 1 && ml <= 2000, "Add between 1 and 2000 ml at a time.");
    check(dayLog(s, day).waterMl + ml <= 6000, "That's past 6 litres today. More isn't better, so it isn't logged.");
    return editDay(s, day, "water", (d) => ({ waterMl: d.waterMl + ml, waterAdds: [...d.waterAdds, ml] }), now);
  },
  undoWater(s, day, now = Date.now()) {
    if (!dayLog(s, day).waterAdds.length) return s;
    return editDay(s, day, "water", (d) => ({ waterMl: Math.max(d.waterMl - d.waterAdds.at(-1), 0), waterAdds: d.waterAdds.slice(0, -1) }), now);
  },
  sleep(s, day, hours, minutes, now = Date.now()) {
    const h = String(hours).trim() === "" ? 0 : whole(hours), m = String(minutes).trim() === "" ? 0 : whole(minutes);
    check(h != null, "Hours must be a whole number.");
    check(m != null && m <= 59, "Minutes go from 0 to 59.");
    const total = h + m / 60;
    check(total >= 0.5 && total <= 16, "Sleep should be between 30 minutes and 16 hours.");
    return editDay(s, day, "sleep", () => ({ sleepHours: total }), now);
  },
  clearSleep: (s, day, now = Date.now()) => editDay(s, day, "sleep", () => ({ sleepHours: null }), now),
  steps(s, day, text, now = Date.now()) {
    const n = whole(text);
    check(n != null, "Steps must be a whole number.");
    check(n <= 100000, "Steps should be between 0 and 100,000.");
    return editDay(s, day, "steps", () => ({ steps: n }), now);
  },
  clearSteps: (s, day, now = Date.now()) => editDay(s, day, "steps", () => ({ steps: null }), now),
  weight(s, day, text, now = Date.now()) {
    const v = number(text);
    check(v != null, "Enter a number.");
    const kg = s.prefs.metric ? v : v * LB;
    check(kg >= 25 && kg <= 350, "That doesn't look right. Check the number and units.");
    return editDay(s, day, "weight", () => ({ weightKg: kg }), now);
  },
  clearWeight: (s, day, now = Date.now()) => editDay(s, day, "weight", () => ({ weightKg: null }), now),
  rest: (s, day, now = Date.now()) => editDay(s, day, "rest", (d) => ({ rest: !d.rest }), now),
  toggleHabit(s, day, id, now = Date.now()) {
    check(activeHabits(s).some((h) => h.id === id), "That habit isn't on your list.");
    return editDay(s, day, "h:" + id, (d) => ({ habits: d.habits.includes(id) ? d.habits.filter((x) => x !== id) : [...d.habits, id].sort() }), now);
  },
  addHabit(s, name, area, id, now = Date.now()) {
    const clean = name.trim().replace(/\s+/g, " ");
    check(clean.length >= 1 && clean.length <= 40, "Give the habit a name of 1 to 40 characters.");
    check(activeHabits(s).length < MAX_HABITS, `That's ${MAX_HABITS} habits. Remove one before adding another.`);
    const same = (h) => h.name.toLowerCase() === clean.toLowerCase();
    check(!activeHabits(s).some(same), "You already have that habit.");
    const old = s.habits.find(same);
    return { ...s, habits: old ? s.habits.map((h) => (h === old ? { ...h, archived: false, area, at: now } : h)) : [...s.habits, { id, name: clean, area, archived: false, at: now }] };
  },
  removeHabit: (s, id, now = Date.now()) => ({ ...s, habits: s.habits.map((h) => (h.id === id ? { ...h, archived: true, at: now } : h)) }),
  start(s, routine, id, day, now = Date.now()) {
    check(!s.session, "A workout is already running. Finish or discard it first.");
    check(routine.items.length, "That routine has no exercises for your equipment.");
    const exercises = routine.items.map((p) => ({ exerciseId: p.exercise.id, rest: p.rest, sets: Array.from({ length: p.sets }, () => ({ reps: p.reps, seconds: p.seconds, weightKg: null, done: false })) }));
    return group(s, "session", { id, name: routine.name, day, started: now, exercises, current: 0, restEndsAt: 0, restTotal: 0, workEndsAt: 0, workTotal: 0 }, now);
  },
  editSet: (s, e, i, by, now = Date.now()) => inSet(s, e, i, (x) => (x.seconds ? { ...x, seconds: clamp(x.seconds + by, 5, 3600) } : { ...x, reps: clamp(x.reps + by, 1, 200) }), now),
  completeSet(s, e, i, weightText, now = Date.now()) {
    const ses = s.session, set = ses?.exercises[e]?.sets[i];
    if (!set || set.done) return s;
    let weightKg = null;
    if (String(weightText).trim() !== "") {
      const v = number(weightText);
      check(v != null, "Weight must be a number, or leave it empty.");
      weightKg = s.prefs.metric ? v : v * LB;
      check(weightKg >= 0 && weightKg <= 500, "That weight doesn't look right.");
    }
    const next = inSet(s, e, i, (x) => ({ ...x, done: true, weightKg }), now).session;
    const more = doneSets(next) < totalSets(next);
    const rest = ses.exercises[e].rest;
    const open = (x) => x.sets.some((y) => !y.done);
    let current = next.current;
    if (!open(next.exercises[e])) {
      let after = next.exercises.findIndex((x, n) => n > e && open(x));
      if (after < 0) after = next.exercises.findIndex(open);
      if (after >= 0) current = after;
    }
    return group(s, "session", { ...next, current, restEndsAt: more ? now + rest * 1000 : 0, restTotal: more ? rest : 0, workEndsAt: 0, workTotal: 0 }, now);
  },
  undoSet: (s, e, i, now = Date.now()) => { const n = inSet(s, e, i, (x) => ({ ...x, done: false }), now); return n.session ? { ...n, session: { ...n.session, restEndsAt: 0, restTotal: 0 } } : n; },
  goTo: (s, e, now = Date.now()) => inSession(s, (x) => ({ ...x, current: clamp(e, 0, x.exercises.length - 1), workEndsAt: 0, workTotal: 0 }), now),
  startWork: (s, seconds, now = Date.now()) => inSession(s, (x) => ({ ...x, workEndsAt: now + seconds * 1000, workTotal: seconds, restEndsAt: 0, restTotal: 0 }), now),
  stopTimers: (s, now = Date.now()) => inSession(s, (x) => ({ ...x, workEndsAt: 0, workTotal: 0, restEndsAt: 0, restTotal: 0 }), now),
  addRest: (s, now = Date.now()) => inSession(s, (x) => ({ ...x, restEndsAt: Math.max(x.restEndsAt, now) + 15000, restTotal: x.restTotal + 15 }), now),
  finish(s, now = Date.now()) {
    const ses = s.session;
    if (!ses) return s;
    const cleared = group(s, "session", null, now);
    if (!doneSets(ses) || s.workouts.some((w) => w.id === ses.id)) return cleared;
    const exercises = ses.exercises.map((e) => ({ ...e, sets: e.sets.filter((x) => x.done) })).filter((e) => e.sets.length);
    const ended = clamp(now, ses.started, ses.started + STALE_MS);
    return { ...cleared, workouts: [...s.workouts, { id: ses.id, name: ses.name, day: ses.day, started: ses.started, ended, exercises }] };
  },
  discard: (s, now = Date.now()) => group(s, "session", null, now),
  deleteWorkout(s, id) {
    const awards = { ...s.awards };
    delete awards["workout:" + id];
    return { ...s, workouts: s.workouts.filter((w) => w.id !== id), deleted: [...new Set([...s.deleted, id])], awards };
  },
};
function inSession(s, change, now) { return s.session ? group(s, "session", change(s.session), now) : s; }
function inSet(s, e, i, change, now) {
  return inSession(s, (x) => ({ ...x, exercises: x.exercises.map((ex, a) => (a !== e ? ex : { ...ex, sets: ex.sets.map((st, b) => (b !== i ? st : change(st))) })) }), now);
}
export const remaining = (endsAt, total, now) => (endsAt <= 0 ? 0 : clamp(Math.ceil((endsAt - now) / 1000), 0, total));
export function habitRun(s, id, today) {
  let d = dayLog(s, today).habits.includes(id) ? today : addDays(today, -1), n = 0;
  while (dayLog(s, d).habits.includes(id)) { n++; d = addDays(d, -1); }
  return n;
}

// ---------- routines ----------
const byId = new Map(EXERCISES.map((e) => [e.id, e]));
export const exercise = (id) => byId.get(id) ?? { id, name: "Unknown exercise", group: "CORE", gear: "NONE", rank: 1, timed: false, steps: [] };
export const canDo = (e, gear) => e.gear === "NONE" || gear.includes(e.gear) || (gear.includes("GYM") && e.gear !== "BANDS");
const estimate = (items) => Math.floor((items.reduce((n, p) => n + p.sets * ((p.seconds || p.reps * 4) + p.rest), 0) + 59) / 60);
export function plan(e, profile) {
  const rank = FITNESS[profile.fitness][1], strength = profile.goals.includes("STRENGTH"), stamina = profile.goals.includes("STAMINA");
  if (e.group === "MOBILITY") return { exercise: e, sets: 1, reps: 0, seconds: 45, rest: 15 };
  const sets = rank === 1 ? 2 : 3, rest = strength ? 90 : stamina ? 40 : 60;
  if (e.timed) return { exercise: e, sets, reps: 0, seconds: (e.group === "CARDIO" ? [30, 40, 45] : [20, 30, 45])[rank - 1], rest: Math.min(rest, 45) };
  return { exercise: e, sets, reps: strength ? 8 : stamina ? 15 : 10, seconds: 0, rest };
}
const TEMPLATES = [
  ["full", "Full body", "A bit of everything", "LEGS PUSH PULL CORE LEGS PUSH PULL CORE"],
  ["upper", "Upper body", "Push, pull and brace", "PUSH PULL PUSH PULL CORE PUSH PULL CORE"],
  ["lower", "Legs and core", "Strong from the ground up", "LEGS CORE LEGS CORE LEGS CORE LEGS CORE"],
  ["cardio", "Cardio burst", "Get warm and a bit breathless", "CARDIO CARDIO CORE CARDIO CARDIO CORE CARDIO CARDIO"],
  ["reset", "Mobility reset", "Slow stretches, good for rest days", "MOBILITY MOBILITY MOBILITY MOBILITY MOBILITY MOBILITY MOBILITY MOBILITY"],
];
function build([id, name, blurb, pattern], profile) {
  const m = profile.minutes, count = m <= 10 ? 3 : m <= 20 ? 4 : m <= 30 ? 5 : m <= 45 ? 6 : 8;
  const used = new Set();
  let picked = [];
  for (const g of pattern.split(" ").slice(0, count)) {
    const next = EXERCISES.filter((e) => e.group === g && !used.has(e.id) && e.rank <= FITNESS[profile.fitness][1] && canDo(e, profile.gear))
      .sort((a, b) => (b.gear !== "NONE") - (a.gear !== "NONE") || b.rank - a.rank)[0];
    if (next) { used.add(next.id); picked.push(plan(next, profile)); }
  }
  const limit = Math.floor((m * 6) / 5);
  while (picked.length > 3 && estimate(picked) > limit) picked.pop();
  if (estimate(picked) > limit) picked = picked.map((p) => ({ ...p, sets: Math.min(p.sets, 2), rest: Math.min(p.rest, 45) }));
  return { id, name, blurb, items: picked, minutes: estimate(picked) };
}
export function routines(profile) {
  const wants = { STRENGTH: ["full", "upper", "lower"], STAMINA: ["cardio", "full"], MOBILITY: ["reset", "lower"], GENERAL: ["full", "reset", "cardio"] };
  const order = [...new Set(Object.keys(wants).filter((g) => profile.goals.includes(g)).flatMap((g) => wants[g]))];
  const rank = (t) => (order.includes(t[0]) ? order.indexOf(t[0]) : 99);
  return [...TEMPLATES].sort((a, b) => rank(a) - rank(b)).map((t) => build(t, profile));
}
export function routine(id, profile) {
  if (!id.startsWith("ex:")) return routines(profile).find((r) => r.id === id) ?? null;
  const e = byId.get(id.slice(3));
  if (!e) return null;
  const items = [plan(e, profile)];
  return { id, name: e.name, blurb: "Single exercise", items, minutes: estimate(items) };
}

// ---------- merging two devices ----------
/** Stable text form, so key order never makes equal data look different. */
export const canon = (v) => JSON.stringify(v, (_, x) => (x && typeof x === "object" && !Array.isArray(x) ? Object.fromEntries(Object.keys(x).sort().map((k) => [k, x[k]])) : x));
const newer = (x, y) => (x[1] !== y[1] ? (x[1] > y[1] ? x[0] : y[0]) : canon(x[0] ?? null) > canon(y[0] ?? null) ? x[0] : y[0]);

function mergeDay(a, b) {
  if (!a || !b) return a ?? b;
  const t = { ...a.t };
  for (const [k, v] of Object.entries(b.t)) t[k] = Math.max(t[k] ?? 0, v);
  const pick = (key, fields) => newer([fields(a), a.t[key] ?? 0], [fields(b), b.t[key] ?? 0]);
  const water = pick("water", (d) => ({ waterMl: d.waterMl, waterAdds: d.waterAdds }));
  const ids = new Set([...a.habits, ...b.habits, ...Object.keys(t).filter((k) => k.startsWith("h:")).map((k) => k.slice(2))]);
  return {
    ...water,
    ...pick("sleep", (d) => ({ sleepHours: d.sleepHours })),
    ...pick("steps", (d) => ({ steps: d.steps })),
    ...pick("weight", (d) => ({ weightKg: d.weightKg })),
    ...pick("rest", (d) => ({ rest: d.rest })),
    habits: [...ids].filter((id) => pick("h:" + id, (d) => d.habits.includes(id))).sort(),
    t,
  };
}

const byKey = (list) => new Map(list.map((x) => [x.id, x]));
const daySignature = (s, d) => canon([{ ...dayLog(s, d), t: 0 }, s.workouts.filter((w) => w.day === d).map((w) => w.id).sort()]);

/** Combines two copies of one person's data: the newer edit of each thing wins, nothing logged is dropped. */
export function merge(a, b, today) {
  if (!a.onboarded && !hasProgress(a)) return b;
  if (!b.onboarded && !hasProgress(b)) return a;
  const out = { ...emptyState(), onboarded: a.onboarded || b.onboarded, t: {} };
  for (const key of ["profile", "targets", "prefs", "session"]) {
    const x = a.t[key] ?? 0, y = b.t[key] ?? 0;
    out[key] = newer([a[key], x], [b[key], y]);
    if (Math.max(x, y)) out.t[key] = Math.max(x, y);
  }
  const habits = byKey(a.habits);
  for (const h of b.habits) habits.set(h.id, habits.has(h.id) ? newer([habits.get(h.id), habits.get(h.id).at], [h, h.at]) : h);
  out.habits = [...habits.values()].sort((x, y) => x.at - y.at || x.id.localeCompare(y.id));
  out.deleted = [...new Set([...a.deleted, ...b.deleted])].sort();
  const workouts = new Map([...byKey(a.workouts), ...byKey(b.workouts)]);
  out.workouts = [...workouts.values()].filter((w) => !out.deleted.includes(w.id)).sort((x, y) => x.started - y.started || x.id.localeCompare(y.id));
  if (out.session && (workouts.has(out.session.id) || out.deleted.includes(out.session.id))) out.session = null;

  const days = new Set([...Object.keys(a.days), ...Object.keys(b.days), ...a.workouts.map((w) => w.day), ...b.workouts.map((w) => w.day)]);
  for (const d of days) { const m = mergeDay(a.days[d], b.days[d]); if (m) out.days[d] = m; }
  out.quests = { ...b.quests, ...a.quests };
  for (const d of Object.keys(out.quests)) if (a.quests[d] && b.quests[d] && canon(a.quests[d]) < canon(b.quests[d])) out.quests[d] = b.quests[d];

  out.badges = { ...a.badges };
  for (const [id, d] of Object.entries(b.badges)) if (!out.badges[id] || d < out.badges[id]) out.badges[id] = d;
  const all = { ...a.awards, ...b.awards };
  out.awards = Object.fromEntries(Object.entries(all).filter(([k]) => k.startsWith("badge:")));
  const awardDays = new Set([...days, ...Object.values(all).map((x) => x.day)]);
  const redo = [];
  for (const d of awardDays) {
    const sig = daySignature(out, d);
    // If the merged day is exactly one side's day, keep that side's XP as it was paid.
    const sides = [a, b].filter((s) => daySignature(s, d) === sig);
    if (!sides.length) { redo.push(d); continue; }
    for (const s of sides) for (const [k, x] of Object.entries(s.awards)) if (x.day === d && !k.startsWith("badge:")) out.awards[k] = x;
  }
  let merged = out;
  for (const d of redo) merged = reprice(merged, d);
  merged = unlock(merged, today);
  merged.seenLevel = Math.max(a.seenLevel, b.seenLevel, levelInfo(merged).level);
  return merged;
}
