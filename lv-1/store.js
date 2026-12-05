// Local-first storage, and sync with a hammi.ca account when signed in.
// Each owner ("guest" or an account id) has its own copy, so people sharing a browser never mix.
import { emptyState, settle, merge, hasProgress, canon, A, Invalid, dayKey } from "./core.js";

const dataKey = (who) => "lv1:data:" + who;
const metaKey = (who) => "lv1:meta:" + who;

export function createStore({ storage, send, today = () => dayKey(), onChange = () => {}, confirmAdopt = async () => false }) {
  const store = {
    who: storage.getItem("lv1:who") || "guest",
    state: null,
    account: null,           // { id, display } once the server has confirmed it
    status: "unknown",       // unknown | signed-out | syncing | synced | offline | error
    problem: "",
    recovered: false,
    rewards: [],
    act, refresh, finish, sync, erase, reload,
  };
  store.state = read(store.who);

  function read(who) {
    const raw = storage.getItem(dataKey(who));
    if (raw == null) return emptyState();
    try {
      const s = JSON.parse(raw);
      if (s?.v !== 1 || typeof s.days !== "object" || !Array.isArray(s.workouts)) throw new Error("shape");
      return { ...emptyState(), ...s };
    } catch {
      // Keep the unreadable copy rather than writing over it.
      storage.setItem(`lv1:bad:${who}:${Date.now()}`, raw);
      storage.removeItem(dataKey(who));
      store.recovered = true;
      return emptyState();
    }
  }
  const write = (state) => {
    storage.setItem(dataKey(store.who), JSON.stringify(state));
    store.state = state;
  };
  function reload() { store.who = storage.getItem("lv1:who") || "guest"; store.state = read(store.who); onChange(false); }
  function switchTo(who) {
    store.who = who;
    storage.setItem("lv1:who", who);
    store.state = read(who);
  }

  /** Applies a change, pays XP for today (and other days it touched), saves. Returns an error message or null. */
  function act(change, days = []) {
    const before = store.state, now = today();
    let result;
    try {
      const changed = change(before);
      result = changed.onboarded ? settle(before, changed, [...days, now], now) : { state: changed, rewards: [] };
    } catch (e) {
      if (e instanceof Invalid) return e.message;
      throw e;
    }
    if (canon(result.state) === canon(before)) return null;
    try { write(result.state); } catch { return "Couldn't save. Your browser's storage is full or blocked."; }
    store.rewards.push(...result.rewards);
    onChange(true);
    return null;
  }
  function refresh() { return act((s) => s); }
  function finish(now = Date.now()) { const day = store.state.session?.day; return day ? act((s) => A.finish(s, now), [day]) : null; }

  let running = null, again = false;
  /** Pull, merge, push. Safe to call any time; calls made while one is running are queued once. */
  function sync() {
    if (running) { again = true; return running; }
    running = (async () => {
      do { again = false; await syncOnce(); } while (again);
    })().finally(() => { running = null; });
    return running;
  }

  async function syncOnce() {
    const set = (status, problem = "") => { store.status = status; store.problem = problem; onChange(false); };
    if (store.status !== "synced") set("syncing");
    for (let attempt = 0; attempt < 3; attempt++) {
      let res = await send({ op: "load" });
      if (res.status === 401) {
        store.account = null;
        if (store.who !== "guest") switchTo("guest");
        return set("signed-out");
      }
      if (res.status === 0) return set("offline");
      if (res.status !== 200) return set("error", res.body.error || "The sync server had a problem.");
      const { account, rev, epoch, state: remote } = res.body;
      store.account = account;

      let carry = null;
      if (store.who !== account.id) {
        const guest = store.who === "guest" ? store.state : read("guest");
        const logged = hasProgress(guest) || guest.session;
        const declined = storage.getItem("lv1:declined:" + account.id);
        if (logged && !declined) {
          const answer = await confirmAdopt(account); // true, false, or null for "ask me later"
          if (answer) carry = read("guest");
          else if (answer === false) storage.setItem("lv1:declined:" + account.id, "1");
        } else if (!logged && guest.onboarded && !remote) carry = guest; // only setup choices so far
        switchTo(account.id);
      }
      const meta = JSON.parse(storage.getItem(metaKey(account.id)) || "null");
      // Erased from another device since we last looked: our cached copy goes too.
      let local = meta && epoch > meta.epoch ? emptyState() : store.state;
      if (carry) local = merge(local, carry, today());
      const merged = remote ? merge(local, remote, today()) : local;
      const changed = canon(merged) !== canon(store.state);
      write(merged);
      storage.setItem(metaKey(account.id), JSON.stringify({ epoch }));
      if (carry) storage.removeItem(dataKey("guest"));
      if (changed) onChange(false);
      if (!merged.onboarded || (remote && canon(merged) === canon(remote))) return set("synced");

      res = await send({ op: "save", rev, epoch, state: merged });
      if (res.status === 200) {
        if (canon(store.state) !== canon(merged)) again = true; // changed while we were saving
        return set("synced");
      }
      if (res.status === 0) return set("offline");
      if (res.status !== 409) return set("error", res.body.error || "Couldn't save to your account.");
    }
    set("error", "Your account kept changing. Try again in a moment.");
  }

  /** Erases the current owner's data, on the account too when signed in. Returns an error message or null. */
  async function erase() {
    if (store.who !== "guest") {
      if (running) await running;
      const res = await send({ op: "erase" });
      if (res.status !== 200) return "Couldn't reach your account, so nothing was erased.";
      storage.setItem(metaKey(store.who), JSON.stringify({ epoch: res.body.epoch }));
    }
    storage.removeItem(dataKey(store.who));
    store.state = emptyState();
    store.rewards = [];
    onChange(false);
    return null;
  }

  return store;
}

/** Talks to the sync Worker. status 0 means it couldn't be reached. */
export const sender = (url) => async (body) => {
  try {
    const r = await fetch(url, { method: "POST", credentials: "include", cache: "no-store", headers: { "content-type": "application/json" }, body: JSON.stringify(body), signal: AbortSignal.timeout(12000) });
    return { status: r.status, body: await r.json().catch(() => ({})) };
  } catch {
    return { status: 0, body: {} };
  }
};
