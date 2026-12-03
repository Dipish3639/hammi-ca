/* BU-1 budget unit: UI, typical costs, budget and plan. Needs tax.js first. */
(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const { takeHome, toYearly, Y } = window.BU;
  const KEY = 'hammi-budget';

  const DEFAULTS = {
    salary: '65000', period: 'year', hours: '40', adults: '1', partner: '', kids: '0', daycare: '0',
    place: 'cgy', home: 'rent', rooms: '0', share: '', cars: '1', saved: '', debt: '', rate: '', minpay: '', rrsp: '', match: '', goal: '20',
    set: {}
  };
  let S = load();

  function load() {
    let s = {};
    try { s = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) {}
    const out = Object.assign({}, DEFAULTS, s);
    out.set = Object.assign({}, s.set || {});
    return out;
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

  const num = v => { const n = parseFloat(String(v == null ? '' : v).replace(/[^0-9.\-]/g, '')); return isFinite(n) ? n : 0; };
  const money = (v, dec) => {
    const neg = v < 0; v = Math.abs(v);
    const s = v.toLocaleString('en-CA', { minimumFractionDigits: dec ? 2 : 0, maximumFractionDigits: dec ? 2 : 0 });
    return (neg ? '−$' : '$') + s;
  };
  const short = v => {
    const a = Math.abs(v), sg = v < 0 ? '−' : '';
    if (a >= 1e6) return sg + '$' + (a / 1e6).toFixed(a >= 1e7 ? 0 : 1) + 'm';
    if (a >= 1e4) return sg + '$' + Math.round(a / 1e3) + 'k';
    if (a >= 1e3) return sg + '$' + (a / 1e3).toFixed(1) + 'k';
    return sg + '$' + Math.round(a);
  };
  const pct = v => (v * 100).toFixed(1).replace(/\.0$/, '') + '%';
  const r10 = v => Math.round(v / 10) * 10;

  /* ---------------- typical monthly costs, Alberta 2026 (rough) ---------------- */
  const RENT = { cgy: [1750, 2150, 2600, 3000, 3400, 3800], yeg: [1400, 1750, 2150, 2500, 2850, 3200], town: [1300, 1600, 1950, 2250, 2550, 2850], rural: [1100, 1400, 1750, 2000, 2250, 2500] };
  const TRANSIT = { cgy: 125, yeg: 100, town: 70, rural: 0 };
  const PLACE_NAME = { cgy: 'Calgary', yeg: 'Edmonton', town: 'an Alberta town', rural: 'rural Alberta' };

  function typical(h) {
    const own = Math.min(4, 1 + Math.ceil(h.kids / 2)); // bedrooms your household needs
    const beds = Math.min(6, own + h.rooms);             // the whole place, with a room per roommate
    const sh = h.share;                                  // your part of shared costs
    const rent = RENT[h.place][beds - 1] * sh;
    const of = h.rooms ? `your ${Math.round(sh * 100)}% of ` : '';
    const L = [];
    const add = (group, id, name, amount, hint) => L.push({ group, id, name, auto: Math.max(0, r10(amount)), hint });
    if (h.home === 'rent') {
      add('needs', 'housing', 'Rent', rent, `${of}${beds} bed in ${h.place === 'town' ? 'a town' : PLACE_NAME[h.place]}`);
      add('needs', 'utilities', 'Power, heat, water', (110 + beds * 40) * sh, h.rooms ? of + 'the bills' : 'apartment, some included');
      add('needs', 'insure', 'Tenant insurance', 25, 'contents + liability');
    } else if (h.home === 'own') {
      add('needs', 'housing', 'Mortgage + property tax', rent * 1.25, h.rooms ? 'minus what roommates pay you' : 'similar home, 20% down');
      add('needs', 'utilities', 'Power, heat, water', (260 + beds * 50) * sh, h.rooms ? of + 'the bills' : 'house, all on you');
      add('needs', 'insure', 'Home insurance', 150, 'Alberta hail costs more');
      add('needs', 'upkeep', 'Repairs fund', 150 + beds * 40, 'about 1% of value a year, all yours');
    } else {
      add('needs', 'housing', 'Rent to family', 400 * h.adults, 'board, food not in');
    }
    add('needs', 'groceries', 'Groceries', (h.adults === 1 ? 480 : 860) + h.kids * 290, `${h.adults} adult${h.adults > 1 ? 's' : ''}${h.kids ? ', ' + h.kids + ' kid' + (h.kids > 1 ? 's' : '') : ''}`);
    add('needs', 'phone', h.home === 'family' ? 'Phone' : 'Phone + internet', 55 * h.adults + (h.home === 'family' ? 0 : 85 * sh), h.home === 'family' ? 'one plan each' : h.rooms ? 'one plan each + your share of wifi' : 'one plan each + home internet');
    if (h.cars > 0) add('needs', 'transport', h.cars > 1 ? 'Cars' : 'Car', 480 * h.cars, 'insurance, gas, upkeep · no loan');
    else add('needs', 'transport', 'Transit', TRANSIT[h.place] * h.adults || 60, h.place === 'rural' ? 'rides, hard without a car' : 'monthly pass');
    if (h.daycare > 0) add('needs', 'daycare', 'Daycare', 330 * h.daycare, 'after the $15/day-style subsidy');
    if (h.kids > 0) add('needs', 'kids', 'Kids: clothes, school, sports', 180 * h.kids, 'per kid, grows with age');
    add('needs', 'health', 'Health + personal', 80 * h.adults + 35 * h.kids, 'dental, glasses, haircuts');
    if (h.minpay > 0) add('needs', 'debtmin', 'Debt payment', h.minpay, 'the minimum you owe');
    return L;
  }

  /* ---------------- the model ---------------- */
  function household() {
    const adults = +S.adults, kids = +S.kids;
    const rooms = S.home === 'family' ? 0 : +S.rooms;
    const even = 1 / (rooms + 1);
    const custom = num(S.share);
    const share = rooms && String(S.share).trim() !== '' && custom > 0 ? Math.min(100, custom) / 100 : (rooms ? even : 1);
    return {
      rooms, share, even,
      adults, kids, daycare: Math.min(+S.daycare, kids), place: S.place, home: S.home, cars: +S.cars,
      minpay: num(S.minpay), debt: num(S.debt), rate: num(S.rate) / 100, saved: num(S.saved), goal: +S.goal / 100
    };
  }

  function pay(grossYear) {
    const rrspPct = Math.min(num(S.rrsp), 18) / 100;
    const rrsp = Math.min(grossYear * rrspPct, Y.rrspMax);
    return takeHome(grossYear, rrsp);
  }

  function compute(grossOverride) {
    const h = household();
    const gross = grossOverride != null ? grossOverride : toYearly(num(S.salary), S.period, num(S.hours));
    const me = pay(gross);
    const partnerGross = h.adults > 1 ? num(S.partner) : 0;
    const pt = partnerGross > 0 ? takeHome(partnerGross, 0) : null;
    const netYear = me.net + (pt ? pt.net : 0);
    const net = netYear / 12;

    const lines = typical(h);
    for (const l of lines) l.amount = S.set[l.id] != null ? num(S.set[l.id]) : l.auto;
    const needs = lines.filter(l => l.group === 'needs').reduce((a, l) => a + l.amount, 0);

    // wants: what's free after needs and the savings goal, capped at 30% of take-home
    const avail = net - needs, target = net * h.goal;
    let pool = 0;
    if (avail > 0) {
      const savings = Math.max(Math.min(target, avail / 2), avail - net * 0.30);
      pool = Math.max(0, avail - savings);
    }
    const W = [
      ['fun', 'Eating out + fun', 0.40, 'restaurants, events, hobbies'],
      ['shop', 'Shopping + clothes', 0.25, 'everything not essential'],
      ['subs', 'Subscriptions', 0.10, 'streaming, apps, gym'],
      ['trips', 'Travel + gifts fund', 0.25, 'put aside each month']
    ];
    for (const [id, name, share, hint] of W) {
      let a = pool * share;
      if (id === 'subs') a = Math.min(a, 90);
      if (id === 'trips') a = pool - lines.filter(l => l.group === 'wants').reduce((s, l) => s + l.auto, 0);
      const l = { group: 'wants', id, name, auto: Math.max(0, r10(a)), hint };
      l.amount = S.set[id] != null ? num(S.set[id]) : l.auto;
      lines.push(l);
    }
    const wants = lines.filter(l => l.group === 'wants').reduce((a, l) => a + l.amount, 0);
    const savings = net - needs - wants;
    return { h, gross, me, pt, partnerGross, net, netYear, lines, needs, wants, savings };
  }

  // salary (yours) that brings needs down to 55% of take-home
  function comfortSalary(m) {
    if (m.needs <= 0) return 0;
    const ok = g => compute(g).net * 0.55 >= m.needs;
    let lo = 0, hi = 2e6;
    if (!ok(hi)) return null;
    for (let i = 0; i < 40; i++) { const mid = (lo + hi) / 2; if (ok(mid)) hi = mid; else lo = mid; }
    return Math.ceil(hi / 500) * 500;
  }

  /* ---------------- plan: month by month for 10 years ---------------- */
  function simulate(m) {
    const h = m.h, months = 120;
    const rrspYear = m.me.rrsp + (num(S.match) > 0 ? Math.min(num(S.match), num(S.rrsp)) / 100 * m.gross : 0);
    let ef = Math.max(0, h.saved), inv = 0, rr = 0, debt = Math.max(0, h.debt);
    const minpay = h.minpay, rate = h.rate;
    const starter = Math.max(1000, Math.min(2000, m.needs * 0.5));
    const full = m.needs * 3;
    const hot = rate >= 0.07;
    const hit = {}; const series = [];
    let stuck = false;
    for (let t = 0; t <= months; t++) {
      if (t > 0) {
        let s = Math.max(0, m.savings);
        // debt: interest, minimum payment (already in needs)
        if (debt > 0) {
          debt += debt * rate / 12;
          const p = Math.min(debt, minpay); debt -= p;
          if (p < minpay) s += minpay - p; // freed payment
        } else if (minpay > 0) s += minpay;
        if (ef < starter) { const x = Math.min(s, starter - ef); ef += x; s -= x; }
        if (hot && debt > 0 && s > 0) { const x = Math.min(s, debt); debt -= x; s -= x; }
        if (ef < full && s > 0) { const x = Math.min(s, full - ef); ef += x; s -= x; }
        inv += s;
        ef *= 1 + 0.025 / 12; inv *= 1 + 0.05 / 12;
        rr = rr * (1 + 0.05 / 12) + rrspYear / 12;
        if (t === 24 && debt > h.debt && h.debt > 0) stuck = true;
      }
      if (hit.starter == null && ef >= starter - 1) hit.starter = t;
      if (hit.debt == null && h.debt > 0 && debt <= 0.5) hit.debt = t;
      if (hit.full == null && ef >= full - 1) hit.full = t;
      if (hit.invest == null && inv > 1) hit.invest = t;
      if (t % 1 === 0) series.push({ t, ef, inv, rr, debt });
    }
    return { series, hit, starter, full, hot, rrspYear, stuck, end: series[series.length - 1] };
  }

  const when = t => {
    if (t == null) return 'over 10 yrs';
    if (t === 0) return 'done';
    const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() + t);
    const mo = d.toLocaleString('en-CA', { month: 'short' });
    return `${mo} ${d.getFullYear()} · ${t < 24 ? t + ' mo' : (t / 12).toFixed(1).replace(/\.0$/, '') + ' yrs'}`;
  };

  function planSteps(m, sim) {
    const h = m.h, steps = [];
    const housing = m.lines.find(l => l.id === 'housing');
    const grossHouse = (m.gross + m.partnerGross) / 12;
    if (m.savings < 0) {
      steps.push({ t: `Close the ${money(-m.savings)} gap each month`, d: 'Needs and fun cost more than comes in. Start with the biggest needs line, then trim fun, before anything else on this list.', w: 'first', now: true });
    }
    if (housing && h.home !== 'family' && housing.amount > grossHouse * 0.32) {
      steps.push({ t: 'Housing is heavy', d: `It's ${pct(housing.amount / grossHouse)} of gross pay. Lenders and most planners aim for 30 to 32%, about ${money(r10(grossHouse * 0.3))} a month here. ${h.rooms ? 'Another roommate' : 'A roommate'}, a smaller place or a cheaper area frees the most money.`, w: 'look at it' });
    }
    const t1 = sim.hit.starter;
    steps.push({ t: `Keep a ${money(r10(sim.starter))} cushion`, d: 'A small buffer in a high-interest savings account so a flat tire doesn\'t go on a credit card.', w: when(t1) });
    if (h.debt > 0) {
      if (sim.hot) steps.push({ t: `Pay off the ${money(h.debt)} debt`, d: `At ${pct(h.rate)} interest it costs more than investing earns, so all savings go here after the cushion. Pay the highest-rate debt first.${sim.stuck ? ' The payment doesn\'t cover the interest, so the debt is growing.' : ''}`, w: when(sim.hit.debt) });
      else steps.push({ t: 'Keep paying the debt on schedule', d: `At ${pct(h.rate)} it's cheap enough to just pay the minimum while you save.`, w: when(sim.hit.debt) });
    }
    steps.push({ t: `Build ${money(r10(sim.full))} for emergencies`, d: 'Three months of needs, in a TFSA savings account. Aim for six if your income is uneven or one job carries the house.', w: when(sim.hit.full) });
    if (num(S.match) > 0) steps.push({ t: 'Always take the employer match', d: `Your employer adds ${num(S.match)}% when you put in. That's an instant return nothing else beats.`, w: num(S.rrsp) >= num(S.match) ? 'on' : 'raise rrsp %' });
    const tfsaNote = h.home === 'rent' ? ' Saving for a first home? An FHSA (up to $8,000 a year) gets you the tax refund and the tax-free growth.' : '';
    steps.push({ t: 'Invest the rest every month', d: `TFSA first (${money(Y.tfsa)} new room in 2026), then RRSP, in low-cost index funds.${tfsaNote}`, w: when(sim.hit.invest) });
    if (me_high(m)) steps.push({ t: 'Use the RRSP for the tax refund', d: `Your top tax rate is ${pct(m.me.margRate)}, so each $1,000 in an RRSP saves about ${money(m.me.margRate * 1000)} in tax.`, w: 'when ready' });
    // mark the current step
    if (!steps.some(s => s.now)) { const i = steps.findIndex(s => s.w !== 'done' && s.w !== 'on' && s.w !== 'look at it' && s.w !== 'when ready'); if (i >= 0) steps[i].now = true; }
    for (const s of steps) if (s.w === 'done') s.done = true;
    return steps;
  }
  const me_high = m => m.me.margRate >= 0.30;

  /* ---------------- render ---------------- */
  const COL = { net: '#e9e9e6', fed: '#6d6d6a', prov: '#4a4a48', cpp: '#9a9a96', ei: '#bdbdb9', rrsp: 'var(--orange)', needs: '#e9e9e6', wants: '#7d7d7a', savings: 'var(--orange)' };
  let M;

  function render() {
    M = compute();
    const m = M, me = m.me, h = m.h;
    const showHours = S.period === 'hour';
    $('hours-row').hidden = !showHours;
    $('partner-row').hidden = h.adults < 2;
    $('care-wrap').hidden = h.kids < 1;
    $('rooms-wrap').hidden = S.home === 'family';
    $('share-row').hidden = h.rooms < 1;
    if (h.rooms) {
      $('share').placeholder = String(Math.round(h.even * 100));
      $('share-note').textContent = `Empty means an even split, ${Math.round(h.even * 100)}% each. Set more if you have the big room${h.adults > 1 || h.kids ? ' or there are more of you' : ''}. ${S.home === 'own' ? 'Your roommates pay you their share of the mortgage and bills.' : 'Groceries stay your own.'}`;
    }
    $('s-per').textContent = { year: 'per year', month: 'per month', biweekly: 'every 2 weeks', hour: 'per hour' }[S.period];
    $('s-year').textContent = S.period === 'year' ? 'yearly' : money(m.gross) + ' / yr';

    // pay
    $('net-month').textContent = Math.round(m.net).toLocaleString('en-CA');
    $('pay-who').textContent = (m.pt ? 'household · ' : '') + 'alberta · 2026';
    const st = [
      ['take-home / yr', money(m.netYear)],
      ['every 2 weeks', money(me.net / 26)],
      ['tax rate', pct(me.avgRate) + '<small>avg</small>'],
      ['top rate', pct(me.margRate) + '<small>next $</small>']
    ];
    $('pay-stats').innerHTML = st.map(([l, v]) => `<div class="st"><div class="l">${l}</div><div class="v">${v}</div></div>`).join('');
    const parts = [['net', 'take-home', me.net], ['fed', 'federal tax', me.fed], ['prov', 'alberta tax', me.prov], ['cpp', 'cpp', me.cpp + me.cpp2], ['ei', 'ei', me.ei], ['rrsp', 'rrsp', me.rrsp]].filter(p => p[2] > 0.5);
    $('gbar').innerHTML = parts.map(p => `<i style="flex-grow:${p[2]};background:${COL[p[0]]}"></i>`).join('');
    $('gleg').innerHTML = parts.map(p => `<span><i style="background:${COL[p[0]]}"></i>${p[1]} <b>${money(p[2])}</b></span>`).join('') + (m.pt ? `<span>· yours only · partner adds <b>${money(m.pt.net)}</b></span>` : '');

    // budget
    const sv = m.savings;
    const segs = [['needs', m.needs], ['wants', m.wants], ['savings', Math.max(0, sv)]];
    $('split').innerHTML = segs.filter(s => s[1] > 0).map(s => `<i style="flex-grow:${s[1]};background:${COL[s[0]]}"></i>`).join('') + (sv < 0 ? `<i class="short" style="flex-grow:${-sv}"></i>` : '');
    const share = v => m.net > 0 ? pct(v / m.net) : '—';
    $('split-leg').innerHTML = `<span><i style="background:${COL.needs}"></i>needs <b>${money(m.needs)}</b> ${share(m.needs)}</span><span><i style="background:${COL.wants}"></i>fun <b>${money(m.wants)}</b> ${share(m.wants)}</span><span><i style="background:var(--orange)"></i>${sv < 0 ? 'short' : 'savings'} <b>${money(sv)}</b> ${share(Math.abs(sv))}</span>`;
    $('bud-info').textContent = money(m.net) + ' in';

    const sim = simulate(m);
    const savLines = savingsSplit(m, sim);
    const col = (g, title, color, total, rows) => `<div class="col"><h4><i style="background:${color}"></i>${title}<b>${money(total)}</b></h4>${rows}</div>`;
    const editable = l => `<div class="line${S.set[l.id] != null ? ' set' : ''}" data-id="${l.id}"><span class="nm">${l.name}</span><span class="hint">${S.set[l.id] != null ? 'your number · typical ' + money(l.auto) : l.hint}</span><label class="amt"><i>$</i><input inputmode="decimal" value="${Math.round(l.amount)}" aria-label="${l.name} per month">${S.set[l.id] != null ? '<button class="clr" title="Back to typical" aria-label="Back to typical">×</button>' : ''}</label></div>`;
    const fixed = l => `<div class="line${l.amount < 0 ? ' neg' : ''}"><span class="nm">${l.name}</span><span class="hint">${l.hint}</span><span class="fixed">${money(l.amount)}</span></div>`;
    $('lines').innerHTML =
      col('needs', 'needs', COL.needs, m.needs, m.lines.filter(l => l.group === 'needs').map(editable).join('')) +
      col('wants', 'fun', COL.wants, m.wants, m.lines.filter(l => l.group === 'wants').map(editable).join('')) +
      col('savings', sv < 0 ? 'short' : 'savings', 'var(--orange)', sv, savLines.map(fixed).join(''));

    // plan
    const ns = m.net > 0 ? m.needs / m.net : 9;
    $('meter-fill').style.width = Math.min(100, ns * 100) + '%';
    $('meter').classList.toggle('hot', ns > 0.65 || sv < 0);
    $('needs-pct').textContent = m.net > 0 ? pct(ns) : '—';
    const level = sv < 0 ? 'short' : ns <= 0.55 ? 'comfortable' : ns <= 0.65 ? 'ok' : ns <= 0.75 ? 'tight' : 'stretched';
    $('comfort').textContent = level;
    $('comfort-led').style.color = level === 'comfortable' || level === 'ok' ? 'var(--g-ink)' : 'var(--orange)';
    const cs = comfortSalary(m);
    const csTxt = cs == null ? '' : cs <= m.gross ? `You're past the comfortable line, which is about <b>${money(cs)}</b> a year for this setup.` : `For this setup, comfortable starts at about <b>${money(cs)}</b> a year${m.pt ? ' from you, with your partner\'s pay as is' : ''}.`;
    const lead = {
      comfortable: `Needs take ${pct(ns)} of take-home, so there's room to save ${money(Math.max(0, sv))} and still enjoy ${money(m.wants)} a month.`,
      ok: `Needs take ${pct(ns)} of take-home. Livable, with less room for fun or saving than ideal.`,
      tight: `Needs take ${pct(ns)} of take-home. It works, but one surprise bill hurts.`,
      stretched: `Needs take ${pct(ns)} of take-home. Very little room for surprises or saving.`,
      short: `This setup costs ${money(-sv)} more a month than comes in.`
    }[level];
    $('verdict').innerHTML = lead + ' ' + csTxt;
    const steps = planSteps(m, sim);
    $('steps').innerHTML = steps.map(s => `<li class="${s.now ? 'now' : ''}${s.done ? ' done' : ''}"><span class="t">${s.t}</span><span class="w">${s.w}</span><span class="d">${s.d}</span></li>`).join('');

    drawGrow(sim);
    syncKeys();
    M.sim = sim; M.steps = steps; M.level = level;
  }

  function savingsSplit(m, sim) {
    const sv = m.savings, out = [];
    if (sv < 0) return [{ name: 'Over by', hint: 'needs + fun are more than take-home', amount: sv }];
    if (m.me.rrsp > 0) out.push({ name: 'RRSP (from pay)', hint: `${money(m.me.rrsp / 12)}/mo before tax, not in take-home`, amount: 0, note: true });
    const h = m.h;
    let ef = sim.series[0].ef;
    if (ef < sim.full) {
      if (sim.hot && h.debt > 0 && ef >= sim.starter) {
        out.push({ name: 'Extra on debt', hint: `${pct(h.rate)} debt first`, amount: sv });
      } else {
        out.push({ name: 'Emergency fund', hint: `toward ${money(r10(ef < sim.starter ? sim.starter : sim.full))}`, amount: sv });
      }
    } else if (sim.hot && h.debt > 0) {
      out.push({ name: 'Extra on debt', hint: `${pct(h.rate)} debt first`, amount: sv });
    } else {
      const tfsa = Math.min(sv, Y.tfsa / 12 * h.adults);
      out.push({ name: 'TFSA', hint: 'index funds, tax-free', amount: r10(tfsa) });
      if (sv - r10(tfsa) > 0) out.push({ name: 'RRSP / FHSA', hint: 'tax refund now', amount: sv - r10(tfsa) });
    }
    return out.map(l => l.note ? Object.assign(l, { amount: m.me.rrsp / 12 }) : l);
  }

  /* ---------------- 10 year chart ---------------- */
  function drawGrow(sim) {
    const c = $('grow'), dpr = Math.min(2, window.devicePixelRatio || 1);
    const W = c.clientWidth, H = c.clientHeight; if (!W) return;
    c.width = W * dpr; c.height = H * dpr;
    const g = c.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
    const orange = getComputedStyle(document.documentElement).getPropertyValue('--orange').trim() || '#ff5a1f';
    const S2 = sim.series;
    const top = Math.max(1000, ...S2.map(p => p.ef + p.inv + p.rr));
    const bot = Math.max(0, ...S2.map(p => p.debt));
    const pl = 52, pr = 14, pt = 16, pb = 26;
    const span = top + bot, iw = W - pl - pr, ih = H - pt - pb;
    const X = t => pl + t / 120 * iw, Yv = v => pt + (top - v) / span * ih;
    g.font = '400 9.5px "IBM Plex Mono", monospace'; g.textBaseline = 'middle';
    // grid
    const step = niceStep(span / 4);
    g.strokeStyle = '#1e1e1f'; g.fillStyle = '#5a5a58'; g.lineWidth = 1;
    for (let v = -Math.floor(bot / step) * step; v <= top; v += step) {
      const y = Math.round(Yv(v)) + .5; g.beginPath(); g.moveTo(pl, y); g.lineTo(W - pr, y); g.stroke();
      g.textAlign = 'right'; g.fillText(short(v), pl - 8, y);
    }
    g.textAlign = 'center';
    for (let yr = 0; yr <= 10; yr += 2) { const x = X(yr * 12); g.fillText(yr ? 'yr ' + yr : 'now', x, H - 11); g.beginPath(); g.moveTo(Math.round(x) + .5, H - pb); g.lineTo(Math.round(x) + .5, H - pb + 4); g.strokeStyle = '#3a3a3b'; g.stroke(); }
    // stacked areas: emergency, rrsp, invest
    const layers = [['ef', '#8d8d8a'], ['rr', '#4f4f4e'], ['inv', orange]];
    let base = S2.map(() => 0);
    for (const [k, col] of layers) {
      const next = S2.map((p, i) => base[i] + p[k]);
      g.beginPath();
      S2.forEach((p, i) => { const x = X(p.t), y = Yv(next[i]); i ? g.lineTo(x, y) : g.moveTo(x, y); });
      for (let i = S2.length - 1; i >= 0; i--) g.lineTo(X(S2[i].t), Yv(base[i]));
      g.closePath(); g.fillStyle = col; g.globalAlpha = k === 'inv' ? .85 : .9; g.fill(); g.globalAlpha = 1;
      base = next;
    }
    // debt below zero
    if (bot > 0) {
      g.beginPath(); S2.forEach((p, i) => { const x = X(p.t), y = Yv(-p.debt); i ? g.lineTo(x, y) : g.moveTo(x, y); });
      for (let i = S2.length - 1; i >= 0; i--) g.lineTo(X(S2[i].t), Yv(0));
      g.closePath(); g.fillStyle = 'rgba(255,90,31,.18)'; g.fill();
      g.strokeStyle = orange; g.setLineDash([3, 3]); g.beginPath(); S2.forEach((p, i) => { const x = X(p.t), y = Yv(-p.debt); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.stroke(); g.setLineDash([]);
    }
    // zero line
    g.strokeStyle = '#6d6d6a'; g.beginPath(); g.moveTo(pl, Math.round(Yv(0)) + .5); g.lineTo(W - pr, Math.round(Yv(0)) + .5); g.stroke();
    const e = sim.end, total = e.ef + e.inv + e.rr - e.debt;
    $('grow-info').textContent = 'in 10 yrs ' + short(total);
    $('grow-leg').innerHTML = `<span><i style="background:#8d8d8a"></i>emergency <b>${short(e.ef)}</b></span><span><i style="background:#4f4f4e"></i>rrsp <b>${short(e.rr)}</b></span><span><i style="background:var(--orange)"></i>invested <b>${short(e.inv)}</b></span>` + (bot > 0 ? `<span><i style="background:repeating-linear-gradient(90deg,var(--orange) 0 3px,transparent 3px 5px)"></i>debt <b>${short(e.debt)}</b></span>` : '');
  }
  function niceStep(x) { const p = Math.pow(10, Math.floor(Math.log10(Math.max(1, x)))); const n = x / p; return (n < 1.5 ? 1 : n < 3 ? 2 : n < 7 ? 5 : 10) * p; }

  /* ---------------- inputs ---------------- */
  function syncKeys() {
    document.querySelectorAll('[data-key]').forEach(row => {
      const k = row.dataset.key;
      row.querySelectorAll('button').forEach(b => {
        const on = String(S[k]) === b.dataset.v;
        b.classList.toggle('sel', on); b.setAttribute('aria-pressed', on);
        b.parentElement.querySelector('.led').classList.toggle('on', on);
        if (k === 'daycare') b.disabled = +b.dataset.v > +S.kids;
      });
    });
  }
  document.querySelectorAll('[data-key]').forEach(row => row.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || b.disabled) return;
    const k = row.dataset.key; S[k] = b.dataset.v;
    if (k === 'kids' && +S.daycare > +S.kids) S.daycare = S.kids;
    if (k === 'period') {
      // keep the same yearly pay when switching
      const y = M ? M.gross : 0, hrs = num(S.hours) || 40;
      const v = { year: y, month: y / 12, biweekly: y / 26, hour: y / hrs / 52 }[S.period];
      S.salary = String(S.period === 'hour' ? Math.round(v * 100) / 100 : Math.round(v));
      $('salary').value = fmtIn(S.salary);
    }
    save(); render();
  }));
  const fmtIn = v => { const n = num(v); if (!String(v).trim()) return ''; return S.period === 'hour' ? String(n) : Math.round(n).toLocaleString('en-CA'); };
  function bindField(id, key, fmt) {
    const el = $(id);
    el.value = fmt ? fmtIn(S[key]) : S[key];
    el.addEventListener('input', () => { S[key] = el.value; save(); render(); });
    if (fmt) el.addEventListener('blur', () => { el.value = fmtIn(S[key]); });
  }
  bindField('salary', 'salary', true);
  ['hours', 'partner', 'share', 'saved', 'debt', 'rate', 'minpay', 'rrsp', 'match'].forEach(k => bindField(k, k));

  $('lines').addEventListener('input', e => {
    const line = e.target.closest('.line'); if (!line || e.target.tagName !== 'INPUT') return;
    S.set[line.dataset.id] = e.target.value; save();
    const pos = e.target.selectionStart, id = line.dataset.id;
    render();
    const again = document.querySelector(`.line[data-id="${id}"] input`);
    if (again) { again.focus(); try { again.setSelectionRange(pos, pos); } catch (er) {} }
  });
  $('lines').addEventListener('click', e => {
    const b = e.target.closest('.clr'); if (!b) return;
    e.preventDefault(); delete S.set[b.closest('.line').dataset.id]; save(); render();
  });

  /* ---------------- out keys ---------------- */
  $('k-print').addEventListener('click', () => window.print());
  $('print-key').addEventListener('click', () => window.print());
  $('k-reset').addEventListener('click', () => {
    if (!confirm('Clear your numbers and start over?')) return;
    S = JSON.parse(JSON.stringify(DEFAULTS)); save();
    ['salary', 'hours', 'partner', 'share', 'saved', 'debt', 'rate', 'minpay', 'rrsp', 'match'].forEach(k => { $(k).value = k === 'salary' ? fmtIn(S[k]) : S[k]; });
    render();
  });
  $('k-copy').addEventListener('click', () => {
    const m = M, L = [];
    L.push(`BU-1 budget · ${new Date().toLocaleDateString('en-CA')} · estimate, not advice`);
    L.push(`Salary ${money(m.gross)}/yr → take-home ${money(m.net)}/mo${m.pt ? ' (household)' : ''}`);
    L.push(`Tax ${money(m.me.fed + m.me.prov)}, CPP ${money(m.me.cpp + m.me.cpp2)}, EI ${money(m.me.ei)} a year`);
    L.push('');
    for (const g of ['needs', 'wants']) { L.push(g === 'needs' ? 'NEEDS' : 'FUN'); for (const l of m.lines.filter(x => x.group === g)) L.push(`  ${l.name.padEnd(30)} ${money(l.amount)}`); }
    L.push(`SAVINGS ${money(m.savings)} / month · ${m.level}`);
    L.push(''); L.push('PLAN');
    m.steps.forEach((s, i) => L.push(`  ${i + 1}. ${s.t} (${s.w})`));
    const txt = L.join('\n');
    const done = () => { $('copy-led').classList.add('on'); setTimeout(() => $('copy-led').classList.remove('on'), 1200); };
    if (navigator.clipboard) navigator.clipboard.writeText(txt).then(done, () => prompt('Copy this:', txt));
    else prompt('Copy this:', txt);
  });

  /* ---------------- theme and help ---------------- */
  let theme = 'auto';
  try { const t = localStorage.getItem('hammi-theme'); if (t === 'light' || t === 'dark') theme = t; } catch (e) {}
  function applyTheme() {
    if (theme === 'auto') delete document.documentElement.dataset.theme; else document.documentElement.dataset.theme = theme;
    $('theme-val').textContent = theme; $('theme-led').classList.toggle('on', theme !== 'auto');
    try { if (theme === 'auto') localStorage.removeItem('hammi-theme'); else localStorage.setItem('hammi-theme', theme); } catch (e) {}
  }
  $('theme-key').addEventListener('click', () => { const o = ['auto', 'light', 'dark']; theme = o[(o.indexOf(theme) + 1) % 3]; applyTheme(); });
  applyTheme();
  const help = open => { $('help').hidden = !open; $('help-led').classList.toggle('on', open); $('help-key').setAttribute('aria-expanded', open); };
  $('help-key').addEventListener('click', () => help($('help').hidden));
  $('help-close').addEventListener('click', () => help(false));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') help(false); });

  let rt; window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => M && drawGrow(M.sim), 80); });
  render();
  if (document.fonts) document.fonts.ready.then(() => drawGrow(M.sim));
})();
