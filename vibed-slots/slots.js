(() => {
  const CATS = window.SLOT_CATEGORIES;
  const $ = (s) => document.querySelector(s);
  const machine = $('#machine'), reelsEl = $('#reels'), lever = $('#lever'), knob = $('#knob');
  const spinKey = $('#spin'), resultEl = $('#result'), statusEl = $('#status'), led = $('#led');
  const reduceMq = matchMedia('(prefers-reduced-motion: reduce)');
  const mod = (a, n) => ((a % n) + n) % n;
  const rand = (n) => Math.floor(Math.random() * n);
  const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = rand(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  let busy = false, soundOn = false, actx = null, lastTick = 0;

  reelsEl.style.setProperty('--n', CATS.length);

  // One reel per category. The strip holds the shuffled list three times so it can wrap forever.
  const reels = CATS.map((c) => {
    const words = shuffle([...new Set(c.words)]), L = words.length;
    const el = document.createElement('section');
    el.className = 'reel';
    el.innerHTML = `<div class="cap"><span>${c.label}</span><button class="hold" aria-pressed="false" title="Keep this word when spinning"><span class="led"></span>hold</button></div>` +
      `<div class="window" aria-hidden="true"><ul class="strip">${'<li></li>'.repeat(6)}</ul></div>`;
    reelsEl.append(el);
    const strip = el.querySelector('.strip');
    const r = { words, L, el, strip, lis: [...strip.children], base: null, pos: rand(L), lock: false, a: null };
    const hold = el.querySelector('.hold');
    hold.onclick = () => { if (busy) return; r.lock = !r.lock; el.classList.toggle('locked', r.lock); hold.setAttribute('aria-pressed', r.lock); };
    draw(r);
    return r;
  });

  // Position is in word rows. Only 6 rows exist in the DOM: they are re-labelled as the reel turns, so list size does not matter.
  // Row i shows word (base-2+i); sliding the strip by the fractional part keeps the centre row exactly on `pos`.
  function draw(r, blur = 0) {
    const base = Math.floor(r.pos), frac = r.pos - base;
    if (base !== r.base) { r.base = base; r.lis.forEach((li, i) => (li.textContent = r.words[mod(base - 2 + i, r.L)])); }
    r.strip.style.transform = `translate3d(0,calc(var(--h) * ${-1 - frac}),0)`;
    r.strip.style.filter = blur > 0.4 ? `blur(${Math.min(blur, 5).toFixed(1)}px)` : '';
  }
  const word = (r) => r.words[mod(Math.round(r.pos), r.L)];

  // Tiny synth, off by default. Needs a user gesture to start, which the sound key provides.
  function blip(f, dur, type = 'square', vol = 0.03) {
    if (!soundOn || !actx) return;
    const o = actx.createOscillator(), g = actx.createGain(), t = actx.currentTime;
    o.type = type; o.frequency.value = f; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(actx.destination); o.start(t); o.stop(t + dur);
  }

  function spin() {
    if (busy) return;
    const active = reels.filter((r) => !r.lock);
    if (!active.length) { statusEl.textContent = 'all wheels held'; setTimeout(() => !busy && (statusEl.textContent = 'ready'), 1200); return; }
    busy = true; machine.classList.remove('win'); led.classList.add('on');
    spinKey.disabled = true; lever.classList.add('off'); statusEl.textContent = 'spinning';
    reels.forEach((r) => r.el.classList.remove('landed'));
    const reduce = reduceMq.matches;
    active.forEach((r, k) => {
      const cur = mod(Math.round(r.pos), r.L);
      let t; do { t = rand(r.L); } while (r.L > 1 && t === cur); // never the same word twice running
      const dur = reduce ? 0 : 1600 + k * 600; // left to right
      const loops = Math.max(1, Math.ceil((dur / 1000) * 12 / r.L)); // about 12 rows per second on average
      r.pos = cur;
      r.a = { t0: null, p0: cur, D: mod(t - cur, r.L) + loops * r.L, dur, t, settle: null, last: cur };
    });
    requestAnimationFrame(tick);
  }

  function tick(now) {
    let live = 0;
    for (const r of reels) {
      const a = r.a; if (!a) continue;
      if (a.t0 === null) a.t0 = now;
      const el = now - a.t0;
      if (a.settle === null) {
        const u = a.dur ? Math.min(el / a.dur, 1) : 1;
        const ramp = Math.min(el / 220, 1), e = (1 - Math.pow(1 - u, 4)) * (ramp * ramp * (3 - 2 * ramp));
        const prev = r.pos; r.pos = a.p0 + a.D * (u >= 1 ? 1 : e);
        draw(r, Math.abs(r.pos - prev) * 5);
        if (Math.floor(r.pos) !== a.last) { a.last = Math.floor(r.pos); if (now - lastTick > 35) { lastTick = now; blip(900, 0.02); } }
        if (u >= 1) a.settle = now;
      } else {
        const s = (now - a.settle) / 1000; // small overshoot that damps out, like a real reel settling
        r.pos = a.p0 + a.D + 0.07 * Math.exp(-s * 12) * Math.sin(s * 38);
        draw(r);
        if (s > 0.32 || !a.dur) { // snap to the exact row so nothing is ever half-cut
          r.pos = mod(a.t, r.L); r.a = null; draw(r); r.el.classList.add('landed'); blip(180, 0.12, 'triangle', 0.08); continue;
        }
      }
      live++;
    }
    if (live) requestAnimationFrame(tick); else finish();
  }

  function finish() {
    busy = false; spinKey.disabled = false; lever.classList.remove('off'); statusEl.textContent = 'done';
    const out = reels.map(word);
    resultEl.innerHTML = out.map((w) => `<b>${w}</b>`).join('<i>+</i>');
    resultEl.dataset.text = out.join(' + ');
    machine.classList.add('win');
    [523, 659, 784].forEach((f, i) => setTimeout(() => blip(f, 0.25, 'sine', 0.06), i * 110));
  }

  $('#copy').onclick = async (e) => {
    const text = resultEl.dataset.text; if (!text) return;
    try { await navigator.clipboard.writeText(text); }
    catch { const t = Object.assign(document.createElement('textarea'), { value: text }); document.body.append(t); t.select(); document.execCommand('copy'); t.remove(); }
    const b = e.currentTarget; b.textContent = 'copied'; setTimeout(() => (b.textContent = 'copy'), 1200);
  };
  $('#sound').onclick = (e) => {
    soundOn = !soundOn; if (soundOn) actx ||= new (window.AudioContext || window.webkitAudioContext)();
    const b = e.currentTarget; b.setAttribute('aria-pressed', soundOn); b.querySelector('b').textContent = soundOn ? 'on' : 'off'; blip(660, 0.08);
  };
  spinKey.onclick = () => { pull(); };

  // Lever: drag the knob down (or click it, or press spin/space) and it springs back while the wheels start.
  let pullAnim = 0;
  function setPull(v) { lever.style.setProperty('--pull', v); }
  function pull() {
    if (busy) return;
    lever.classList.add('snap'); setPull(1);
    clearTimeout(pullAnim); pullAnim = setTimeout(() => setPull(0), 160);
    spin();
  }
  let drag = null;
  knob.addEventListener('pointerdown', (e) => {
    if (busy) return;
    drag = { y: e.clientY, moved: false, travel: parseFloat(getComputedStyle(lever).getPropertyValue('--travel')) };
    knob.setPointerCapture(e.pointerId); lever.classList.remove('snap'); lever.classList.add('drag');
  });
  knob.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const v = Math.min(Math.max((e.clientY - drag.y) / drag.travel, 0), 1);
    if (v > 0.03) drag.moved = true; drag.v = v; setPull(v);
  });
  const release = () => {
    if (!drag) return;
    const d = drag; drag = null; lever.classList.remove('drag'); lever.classList.add('snap');
    if (d.moved && d.v > 0.7) { setPull(0); spin(); } else if (!d.moved) pull(); else setPull(0);
  };
  knob.addEventListener('pointerup', release);
  knob.addEventListener('pointercancel', release);

  addEventListener('keydown', (e) => {
    if (e.code !== 'Space' || e.repeat || e.target.closest?.('button, a, input, textarea')) return;
    e.preventDefault(); pull();
  });

  // for tests
  window.__slots = { reels, spin, isBusy: () => busy };
})();
