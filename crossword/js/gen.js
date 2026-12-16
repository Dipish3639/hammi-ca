// CW-1 puzzle builder. Same seed + size always gives the same puzzle,
// so the daily is the same for everyone without a server.
(function () {
  function rng(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function hash(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }

  // Try to lay one word. Returns number of crossings, or -1 if it does not fit.
  function fits(g, n, word, r, c, dir) {
    const dr = dir === 'd' ? 1 : 0, dc = dir === 'a' ? 1 : 0;
    const L = word.length;
    const er = r + dr * (L - 1), ec = c + dc * (L - 1);
    if (r < 0 || c < 0 || er >= n || ec >= n) return -1;
    const at = (y, x) => (y < 0 || x < 0 || y >= n || x >= n) ? null : g[y * n + x];
    if (at(r - dr, c - dc) || at(er + dr, ec + dc)) return -1;
    let cross = 0;
    for (let i = 0; i < L; i++) {
      const y = r + dr * i, x = c + dc * i, cur = g[y * n + x];
      if (cur) {
        if (cur !== word[i]) return -1;
        cross++;
      } else if (at(y - dc, x - dr) || at(y + dc, x + dr)) return -1; // side neighbours
    }
    if (cross === L) return -1;
    return cross;
  }
  function lay(g, n, word, r, c, dir) {
    const dr = dir === 'd' ? 1 : 0, dc = dir === 'a' ? 1 : 0;
    for (let i = 0; i < word.length; i++) g[(r + dr * i) * n + c + dc * i] = word[i];
  }

  // `fill` (custom puzzles only): the normal words, used just until the grid holds FILL_TO of them.
  const FILL_TO = 14;
  function attempt(words, n, target, rand, fill) {
    const g = new Array(n * n).fill(null);
    let pool = words.filter(w => w.a.length <= n);
    let longs = pool.filter(w => w.a.length >= Math.min(n, Math.ceil(n * 0.6)));
    if (!longs.length) longs = pool; // a custom list of short words
    const first = longs[Math.floor(rand() * longs.length)];
    const placed = [];
    const used = new Set([first.a]);
    const r0 = Math.floor(n / 2) + Math.floor((rand() - 0.5) * 2);
    const c0 = Math.floor(rand() * (n - first.a.length + 1));
    lay(g, n, first.a, r0, c0, 'a');
    placed.push({ ...first, r: r0, c: c0, dir: 'a' });
    let misses = 0;
    for (;;) {
      if (placed.length >= target || misses >= 6) {
        if (!fill || placed.length >= FILL_TO) break;
        pool = fill; target = FILL_TO; misses = 0; fill = null;
      }
      let best = null;
      for (let k = 0; k < 90; k++) {
        const w = pool[Math.floor(rand() * pool.length)];
        if (used.has(w.a)) continue;
        for (const p of placed) {
          const pdir = p.dir === 'a' ? 'd' : 'a';
          for (let i = 0; i < p.a.length; i++) {
            const y = p.r + (p.dir === 'd' ? i : 0), x = p.c + (p.dir === 'a' ? i : 0);
            for (let j = 0; j < w.a.length; j++) {
              if (w.a[j] !== p.a[i]) continue;
              const r = pdir === 'd' ? y - j : y, c = pdir === 'a' ? x - j : x;
              const cr = fits(g, n, w.a, r, c, pdir);
              if (cr < 1) continue;
              const score = cr * 6 + w.a.length + rand() * 3;
              if (!best || score > best.score) best = { w, r, c, dir: pdir, score };
            }
          }
        }
      }
      if (!best) { misses++; continue; }
      lay(g, n, best.w.a, best.r, best.c, best.dir);
      used.add(best.w.a);
      placed.push({ ...best.w, r: best.r, c: best.c, dir: best.dir });
    }
    let filled = 0;
    for (const v of g) if (v) filled++;
    return { g, placed, filled };
  }

  function build(seedStr, n, target, custom) {
    const rand = rng(hash(seedStr));
    const words = custom || window.CW_WORDS, fill = custom && window.CW_WORDS;
    let best = null;
    for (let t = 0; t < 14; t++) {
      const a = attempt(words, n, target, rand, fill);
      const score = a.placed.length * 10 + a.filled;
      if (!best || score > best.score) best = { ...a, score };
    }
    // crop to the used area
    let minR = n, minC = n, maxR = 0, maxC = 0;
    for (const p of best.placed) {
      const er = p.r + (p.dir === 'd' ? p.a.length - 1 : 0), ec = p.c + (p.dir === 'a' ? p.a.length - 1 : 0);
      minR = Math.min(minR, p.r); minC = Math.min(minC, p.c); maxR = Math.max(maxR, er); maxC = Math.max(maxC, ec);
    }
    const h = maxR - minR + 1, w = maxC - minC + 1;
    const sol = [];
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) sol.push(best.g[(y + minR) * n + x + minC] || null);
    // number in reading order
    const starts = new Map();
    for (const p of best.placed) {
      const k = (p.r - minR) * w + (p.c - minC);
      if (!starts.has(k)) starts.set(k, []);
      starts.get(k).push(p);
    }
    const entries = [];
    const nums = new Array(w * h).fill(0);
    let num = 0;
    [...starts.keys()].sort((a, b) => a - b).forEach(k => {
      num++; nums[k] = num;
      for (const p of starts.get(k)) {
        const cells = [];
        for (let i = 0; i < p.a.length; i++) cells.push((p.r - minR + (p.dir === 'd' ? i : 0)) * w + (p.c - minC + (p.dir === 'a' ? i : 0)));
        entries.push({ num, dir: p.dir, ans: p.a, clue: p.c, cells });
      }
    });
    entries.forEach(e => { e.clue = (words.find(x => x.a === e.ans) || window.CW_WORDS.find(x => x.a === e.ans)).c; });
    entries.sort((a, b) => (a.dir === b.dir ? a.num - b.num : a.dir === 'a' ? -1 : 1));
    return { w, h, sol, nums, entries };
  }

  window.CW_build = build;
})();
