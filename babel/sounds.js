// Every disk's sound, worked out from where the disk sits. Pure: the same id always gives the same samples.
// An id is [x, y, z, panel, slot, kind]. Also runs as a worker, so a long sound never holds up the picture.
const sounds = (() => {
  const RATE = 32000, TAU = Math.PI * 2;

  function hash(...ns) {
    let h = 0x2f6e2b1;
    for (const n of ns) {
      h = Math.imul(h ^ (n | 0), 0x9e3779b1); h ^= h >>> 15;
      h = Math.imul(h, 0x85ebca6b); h ^= h >>> 13;
    }
    return h >>> 0;
  }
  function rng(a) {
    return () => {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function stream(id) { // sfc32: 128 bits of state, so the disks do not start repeating after four billion
    let a = hash(1, ...id), b = hash(2, ...id), c = hash(3, ...id), d = hash(4, ...id);
    const next = () => {
      const t = (a + b + d) | 0; d = (d + 1) | 0;
      a = b ^ (b >>> 9); b = (c + (c << 3)) | 0; c = (c << 21 | c >>> 11); c = (c + t) | 0;
      return (t >>> 0) / 4294967296;
    };
    for (let i = 0; i < 12; i++) next();
    return next;
  }

  const KINDS = [
    { name: 'Square waves', col: 0x7dff4f, forms: ['square wave', 'pulse wave', 'triangle wave', 'game blip'] },
    { name: 'Guitars', col: 0xffa033, forms: ['jazz guitar', 'jazz guitar', 'nylon guitar', 'muted guitar'] },
    { name: 'Bells', col: 0x9fdcff, forms: ['bell', 'gong', 'music box'] },
    { name: 'Voices', col: 0xc79bff, forms: ['choir', 'lone voice', 'humming'] },
    { name: 'Basses', col: 0xff3b3b, forms: ['acid bass', 'sub bass', 'rubber bass'] },
    { name: 'Drums', col: 0xff6a2a, forms: ['drum kit', 'brushes', 'tom-toms'] },
    { name: 'Organs', col: 0xffd25a, forms: ['jazz organ', 'pipe organ', 'reed organ'] },
    { name: 'Mallets', col: 0x2fe6b4, forms: ['marimba', 'kalimba', 'vibraphone'] },
    { name: 'Weather', col: 0x9ab4cc, forms: ['wind', 'rain', 'surf', 'thunder', 'fire'] },
    { name: 'Creatures', col: 0xff74b8, forms: ['frog', 'bird', 'whale', 'cat', 'something'] },
    { name: 'Strings', col: 0x6c74ff, forms: ['strings', 'cello', 'pizzicato'] },
    { name: 'Machines', col: 0xdfeee6, forms: ['engine', 'modem', 'clockwork', 'radio'] },
  ];
  const NOTES = ['C', 'C♯', 'D', 'E♭', 'E', 'F', 'F♯', 'G', 'A♭', 'A', 'B♭', 'B'];
  const SCALES = [
    ['major', [0, 2, 4, 5, 7, 9, 11]], ['minor', [0, 2, 3, 5, 7, 8, 10]], ['dorian', [0, 2, 3, 5, 7, 9, 10]], ['lydian', [0, 2, 4, 6, 7, 9, 11]],
    ['mixolydian', [0, 2, 4, 5, 7, 9, 10]], ['whole tones', [0, 2, 4, 6, 8, 10]], ['blues', [0, 3, 5, 6, 7, 10]], ['phrygian', [0, 1, 3, 5, 7, 8, 10]],
    ['five notes', [0, 2, 4, 7, 9]], ['harmonic minor', [0, 2, 3, 5, 7, 8, 11]],
  ];
  const FX = { echo: 'Echoing', drown: 'Drowned', wobble: 'Seasick', crush: 'Broken', reverse: 'Backwards' };
  const MOODS = ['Lonely', 'Polite', 'Crooked', 'Velvet', 'Suspicious', 'Sunday', 'Forgotten', 'Nervous', 'Generous', 'Dusty', 'Midnight', 'Stubborn', 'Borrowed', 'Tender', 'Unfinished', 'Smug'];

  function plan(id) {
    const r = stream(id), pick = a => a[Math.floor(r() * a.length)], kind = id[5];
    const form = Math.floor(r() * KINDS[kind].forms.length), root = Math.floor(r() * 12), scale = pick(SCALES);
    const bpm = 58 + 150 * r() ** 1.6, fx = pick(['', '', '', '', 'echo', 'echo', 'drown', 'wobble', 'crush', 'reverse']), mood = pick(MOODS);
    const word = FX[fx] || (bpm > 165 ? 'Hurried' : bpm < 64 ? 'Sleepy' : mood);
    const tail = kind === 8 || kind === 9 || kind === 11 ? '' : kind === 5 ? `, ${Math.round(bpm)} a minute` : ` in ${NOTES[root]} ${scale[0]}`;
    return { r, pick, kind, form, root, scale: scale[1], bpm, fx, name: `${word} ${KINDS[kind].forms[form]}${tail}` };
  }

  function filter() { // state variable filter; read lo, bp or hi after run()
    let a = 0, b = 0;
    const f = { lo: 0, bp: 0, hi: 0, run(x, hz, q) {
      const g = Math.tan(Math.PI * Math.min(Math.max(hz, 15), RATE * .45) / RATE), k = 1 / q, v = (a + g * (x - b)) / (1 + g * (g + k)), w = b + g * v;
      a = 2 * v - a; b = 2 * w - b; f.lo = w; f.bp = v * k; f.hi = x - k * v - w; return f;
    } };
    return f;
  }

  function render(id) {
    const { r, pick, kind, form, root, scale, bpm, fx } = plan(id);
    const beat = 60 / bpm, out = new Float32Array(RATE * 8), noise = () => r() * 2 - 1, between = (a, b) => a + (b - a) * r();
    let end = 0;
    const add = (t, dur, f) => { // f(seconds into the note, share of the note gone)
      const a = Math.floor(t * RATE), n = Math.min(out.length - a, Math.floor(dur * RATE));
      for (let i = 0; i < n; i++) out[a + i] += f(i / RATE, i / n);
      if (n > 0) end = Math.max(end, a + n);
    };
    const hz = (deg, octave) => 440 * 2 ** ((root + 12 * (octave + 1) + scale[((deg % scale.length) + scale.length) % scale.length] + 12 * Math.floor(deg / scale.length) - 69) / 12);
    const tune = (most, lens) => { // a melody that wanders by small steps
      const notes = []; let t = 0, deg = Math.floor(r() * 5);
      while (notes.length < most && t < 4.2) { const len = pick(lens) * beat; notes.push({ t, len, deg, v: .55 + .45 * r() }); t += len; deg += pick([-3, -2, -1, -1, 1, 1, 2, 3, 0]); }
      return notes;
    };
    const saw = p => 2 * (p - Math.floor(p + .5));
    function pluck(t, f, dur, bright, decay, v) { // Karplus-Strong string
      const n = Math.floor(dur * RATE), L = RATE / f - .5, D = Math.floor(L), fr = L - D, y = new Float32Array(n + D + 3), at = Math.max(1, Math.floor(D * between(.12, .4)));
      let lp = 0; for (let i = 0; i < D + 3; i++) y[i] = lp += bright * (noise() - lp);
      for (let i = D + 2; i >= at; i--) y[i] -= .7 * y[i - at]; // where along the string it is picked
      for (let i = D + 3; i < y.length; i++) y[i] = decay * .5 * ((1 - fr) * (y[i - D] + y[i - D - 1]) + fr * (y[i - D - 1] + y[i - D - 2]));
      add(t, dur, (s, u) => y[Math.floor(s * RATE + .5)] * v * Math.min(1, (1 - u) * 12));
    }

    if (kind === 0) {
      const duty = pick([.125, .25, .5]), oct = pick([3, 4, 4, 5]), arp = r() < .45 ? pick([[0, 2, 4], [0, 4, 7], [0, 2, 4, 6]]) : [0], rate = between(18, 45), bend = form === 3 ? between(-3, 4) : r() < .2 ? between(-.5, .5) : 0, vib = r() < .4 ? between(.004, .02) : 0;
      for (const n of tune(form === 3 ? 3 + r() * 4 : 5 + r() * 14, [.25, .25, .5, .5, 1])) {
        const fs = arp.map(d => hz(n.deg + d, oct)); let ph = r();
        add(n.t, n.len * between(.6, 1), (s, u) => {
          ph += fs[Math.floor(s * rate) % fs.length] * 2 ** (bend * u) * (1 + vib * Math.sin(s * 38)) / RATE; const p = ph % 1;
          return (form === 2 ? Math.round((Math.abs(p * 4 - 2) - 1) * 7) / 7 : p < duty ? 1 : -1) * n.v * Math.min(1, s * 400) * (1 - u) ** .6;
        });
      }
    } else if (kind === 1) {
      const bright = [.35, .35, .2, .45][form], decay = [.9975, .9975, .9965, .975][form], swing = between(.55, .68), shape = pick([[0, 2, 4, 6], [0, 4, 6, 9], [0, 6, 9, 11], [0, 2, 6, 8]]), first = Math.floor(r() * 7);
      const chord = (t, deg, dur) => { const lag = between(.008, .035); shape.forEach((d, i) => pluck(t + i * lag, hz(deg + d, 3), dur, bright, decay, .6)); };
      let t = 0; chord(0, first, 2.4);
      if (r() < .6) { t = beat * pick([1, 1.5, 2]); chord(t, first + pick([-4, 3, -1, 1]), 2.4); }
      t += beat * pick([.5, 1]);
      let deg = first + 7;
      for (let i = 0, n = 3 + r() * 9; i < n && t < 4.5; i++) { pluck(t, hz(deg, 3), 1.3, bright * 1.2, decay, between(.5, .95)); t += beat * (i % 2 ? 1 - swing : swing) * pick([1, 1, 1, 2]); deg += pick([-2, -1, -1, 1, 2, -3, 1]); }
      const f = filter(), tone = between(1400, 3400); for (let i = 0; i < end; i++) out[i] = f.run(out[i], tone, .8).lo;
    } else if (kind === 2) {
      const oct = [4, 2, 5][form], parts = Array.from({ length: 7 }, (_, i) => [(i ? [1, 2, 2.4, 3, 4.2, 5.4, 6.8][i] : 1) * (form === 2 ? 1 : between(.93, 1.07)), r() / (1 + i * .5), between(1.2, 3) * (1 + i)]);
      for (const n of tune(form === 2 ? 6 + r() * 8 : 1 + r() * 4, form === 2 ? [.5, .5, 1] : [1, 2, 3])) for (const [ratio, a, d] of parts) {
        const w = hz(n.deg, oct) * ratio * TAU; if (w < RATE * 2.8) add(n.t, form === 1 ? 4 : 2.6, (s, u) => Math.sin(w * s) * a * n.v * Math.exp(-s * d * (form === 1 ? .35 : 1)) * (1 - u) * Math.min(1, s * (form === 1 ? 30 : 900)));
      }
    } else if (kind === 3) {
      const vowels = [[730, 1090, 2440], [270, 2290, 3010], [300, 870, 2240], [530, 1840, 2480], [570, 840, 2410]], size = between(.85, 1.25), rate = between(4.5, 6.5), swell = between(.15, .7);
      const sing = (t, dur, f, v) => { let ph = r(); const lag = r() * 9, off = between(.994, 1.006); add(t, dur, (s, u) => { ph += f * off * (1 + .009 * Math.sin(s * rate * TAU + lag) * Math.min(1, s * 2)) / RATE; return saw(ph) * v * Math.min(1, s / swell, (1 - u) * dur / .4); }); };
      if (form === 1) for (const n of tune(3 + r() * 5, [1, 1, 2, .5])) sing(n.t, n.len * 1.05, hz(n.deg, 3), .5);
      else { const c = Math.floor(r() * 7), turns = 1 + Math.floor(r() * 3), dur = 4.4 / turns; for (let i = 0, d = c; i < turns; i++, d += pick([-3, 1, 3, -1])) for (const k of [0, 2, 4, 7]) for (let j = 0; j < 2; j++) sing(i * dur, dur + .3, hz(d + k, form === 2 ? 2 : 3), .22); }
      const a = pick(vowels), b = pick(vowels), fs = [filter(), filter(), filter()], n = end;
      for (let i = 0; i < n; i++) { const m = .5 - .5 * Math.cos(i / n * TAU), x = out[i]; out[i] = form === 2 ? fs[0].run(x, 420 * size, 1.2).lo : fs.reduce((sum, f, k) => sum + f.run(x, (a[k] + (b[k] - a[k]) * m) * size, 9).bp * [1, .6, .3][k], 0); }
    } else if (kind === 4) {
      const q = form === 0 ? between(4, 13) : 1, open = between(500, 3200), square = r() < .5, fall = between(5, 16), f = filter(); let last = 0;
      for (const n of tune(6 + r() * 10, form === 1 ? [1, 1, 2] : [.25, .5, .5, .75])) {
        const to = hz(n.deg, form === 1 ? 1 : 2), from = last && r() < .35 ? last : to; last = to; let ph = 0;
        add(n.t, n.len * between(.7, 1), (s, u) => {
          const hzNow = to + (from - to) * Math.exp(-s * 22); ph += hzNow / RATE; const env = Math.exp(-s * fall), a = n.v * Math.min(1, s * 300, (1 - u) * 14);
          if (form === 1) return Math.tanh(Math.sin(ph * TAU) * 2.2) * a;
          if (form === 2) return Math.sin(ph * TAU + Math.sin(ph * TAU) * 5 * env) * a;
          return f.run(square ? (ph % 1 < .5 ? 1 : -1) : saw(ph), hzNow * 1.5 + open * env, q).lo * a;
        });
      }
    } else if (kind === 5) {
      const step = beat / 4, swing = r() < .5 ? between(0, .3) : 0, low = between(38, 70), drop = between(60, 320), snap = between(9, 24), tone = between(140, 260), metal = between(5000, 9500), kick = [.9, .05, .3, .15], snare = r() < .7 ? 4 : 6;
      const odds = Array.from({ length: 16 }, (_, i) => [r() < kick[i % 4], i % 8 === snare || r() < .08, r() < [.9, .4, .8, .4][i % 4], r() < .16]);
      for (let i = 0; i * step < 4.4 && i < 32; i++) {
        const t = (i + (i % 2 ? swing : 0)) * step, [k, sn, h, tom] = odds[i % 16], f = filter(), v = between(.7, 1);
        if (k) add(t, .4, s => Math.sin(TAU * (low * s + drop / 30 * (1 - Math.exp(-s * 30)))) * Math.exp(-s * snap * .5) * v);
        if (sn) add(t, form === 1 ? .35 : .22, s => (f.run(noise(), form === 1 ? 2600 : 1900, .8).bp * 1.3 + Math.sin(TAU * tone * s) * (form === 1 ? .1 : .5)) * Math.exp(-s * snap) * (form === 1 ? Math.min(1, s * 25) : 1) * v);
        if (h && form !== 2) add(t, .09, s => f.run(noise(), metal, 2).hi * .35 * Math.exp(-s * 55) * v);
        if (tom || (form === 2 && h)) { const w = tone * pick([.5, .7, 1, 1.3]); add(t, .35, s => Math.sin(TAU * (w * s + 1.6 * (1 - Math.exp(-s * 18)))) * Math.exp(-s * 11) * v * .7); }
      }
    } else if (kind === 6) {
      const bars = [.5, 1, 1.5, 2, 3, 4, 5, 6, 8].map(m => [m, r() < .3 ? 0 : r() / Math.sqrt(m)]), spin = pick([.8, 6.4, 6.9]), depth = form === 0 ? .28 : .05, shape = pick([[0, 2, 4], [0, 4, 9], [0, 2, 4, 6], [-3, 0, 2, 4]]); bars[1][1] = 1;
      let t = 0, d = Math.floor(r() * 7);
      while (t < 3.6) {
        const len = beat * pick([1, 2, 2, 3]), rise = form === 0 ? 300 : form === 1 ? 9 : 25;
        for (const k of shape) { const f = hz(d + k, 3); add(t, Math.min(len * .96, 4.8 - t), (s, u) => {
          let x = 0; if (form === 2) x = saw(f * s) * .8 + saw(f * 1.004 * s) * .8; else for (const [m, a] of bars) if (f * m < 12000) x += a * Math.sin(TAU * f * m * s);
          return x * .3 * (1 + depth * Math.sin((t + s) * spin * TAU)) * Math.min(1, s * rise, (1 - u) * 20);
        }); }
        t += len; d += pick([-3, 3, 1, -1, 2]);
      }
    } else if (kind === 7) {
      const parts = [[[1, 1, 5], [3.93, .35, 16], [9.2, .12, 40]], [[1, 1, 4], [2.9, .25, 14], [5.4, .3, 30]], [[1, 1, 1.4], [4, .25, 4], [10, .05, 12]]][form], oct = [3, 4, 4][form], both = r() < .4, trem = form === 2 ? between(3, 7) : 0;
      for (const n of tune(6 + r() * 14, [.25, .5, .5, .5, 1])) for (const d of both ? [0, 2] : [0]) for (const [m, a, k] of parts) {
        const w = TAU * hz(n.deg + d, oct) * m; if (w < RATE * 2.8) add(n.t, form === 2 ? 2 : 1, (s, u) => Math.sin(w * s) * a * n.v * Math.exp(-s * k) * Math.min(1, s * 700) * (1 - u) * (1 + (trem ? .3 * Math.sin((n.t + s) * trem * TAU) : 0)));
      }
    } else if (kind === 8) {
      const f = filter(), g = filter(), a = between(.2, .6), b = between(.7, 1.9), base = between(250, 900), q = between(1, 14), long = between(3.5, 5.5), at = r() * 9;
      let boom = 0, drop = 0;
      add(0, long, (s, u) => {
        const edge = Math.min(1, s * 3, (1 - u) * 4), gust = .5 + .3 * Math.sin((s * a + at) * TAU) + .2 * Math.sin((s * b + at * 2) * TAU), n = noise();
        if (form === 0) return f.run(n, base * (.6 + 1.6 * gust), q).bp * gust * 3 * edge;
        if (form === 2) return (f.run(n, 300 + 2600 * gust ** 2, .7).lo * gust ** 2 * 2 + g.run(n, 120, .8).lo) * edge;
        if (form === 3) { if (r() < .00012 || s === 0) boom = 1; boom *= .99993; return f.run(n, 60 + 420 * boom ** 2, .8).lo * boom * 8 * Math.min(1, (1 - u) * 4); }
        if (r() < (form === 1 ? .004 : .0009) * (1 + gust)) drop = between(.3, 1); drop *= form === 1 ? .985 : .994;
        return (f.run(n * drop, form === 1 ? base * 5 : base * 2.4, form === 1 ? 5 : 1.4).bp * 4 + g.run(n, form === 1 ? 5200 : 180, .7)[form === 1 ? 'bp' : 'lo'] * (form === 1 ? .25 : 1.2)) * edge;
      });
    } else if (kind === 9) {
      const calls = [3 + r() * 5, 3 + r() * 9, 1 + r() * 2, 1 + r() * 3, 1 + r() * 4][form], low = [between(80, 190), between(1500, 4200), between(70, 260), between(260, 620), between(45, 700)][form], len = [.22, .12, 2.1, .8, .7][form] * between(.6, 1.4);
      const bend = Array.from({ length: 4 }, () => between(-1, 1) * [.3, .7, 1, .5, 1.6][form]), throat = between(500, 1500), growl = [between(18, 40), 0, 0, 0, between(8, 60)][form], f = filter();
      for (let i = 0, t = 0; i < calls && t < 4.5; i++) {
        let ph = 0; const up = between(.94, 1.08), dur = len * between(.8, 1.25);
        add(t, dur, (s, u) => {
          const x = u * 2.999, j = Math.floor(x), m = x - j, curve = bend[j] + (bend[j + 1] - bend[j]) * m * m * (3 - 2 * m); ph += low * up * 2 ** curve / RATE;
          const env = Math.sin(Math.PI * Math.min(1, u * 1.02)) ** .7 * (growl ? .5 + .5 * Math.sin(s * growl * TAU) : 1);
          return (form === 1 || form === 2 ? Math.sin(ph * TAU) + .2 * Math.sin(ph * TAU * 2) : f.run(saw(ph) + noise() * .1, throat * (1 + 1.4 * Math.sin(u * Math.PI)), 5).bp * 2) * env;
        });
        t += dur + between(.02, .35) * (form === 2 ? 2 : 1);
      }
    } else if (kind === 10) {
      if (form === 2) for (const n of tune(8 + r() * 10, [.5, .5, 1])) pluck(n.t, hz(n.deg, 3), .7, .6, .982, n.v);
      else {
        const f = filter(), dark = between(900, 2600), slow = form === 1 ? .09 : between(.3, 1.2);
        const bow = (t, dur, deg, oct, v) => { const w = hz(deg, oct), ph = [r(), r(), r()], off = [.996, 1, 1.005]; add(t, dur, (s, u) => { const vib = 1 + .006 * Math.sin(s * 5.6 * TAU) * Math.min(1, s * 1.5); let x = 0; for (let i = 0; i < 3; i++) x += saw(ph[i] += w * off[i] * vib / RATE); return x * v * Math.min(1, s / slow, (1 - u) * dur / .3); }); };
        if (form === 1) for (const n of tune(3 + r() * 5, [1, 2, 1.5])) bow(n.t, n.len * 1.08, n.deg, 2, .3);
        else { const d = Math.floor(r() * 7), shape = pick([[0, 4, 9], [0, 2, 4, 8], [0, 4, 6, 9]]), move = pick([0, 1, -2, 3]); for (const k of shape) { bow(0, move ? 2.5 : 4.8, d + k, 3, .2); if (move) bow(2.3, 2.6, d + k + move, 3, .2); } }
        const n = end; for (let i = 0; i < n; i++) out[i] = f.run(out[i], dark * (.7 + .8 * Math.sin(Math.PI * i / n)), .9).lo;
      }
    } else {
      const f = filter(), g = filter(), long = between(2.8, 5), low = between(24, 80), wob = between(.3, 2.2), tones = Array.from({ length: 5 }, () => between(500, 3200)), baud = between(9, 60), tick = between(2.5, 9), gear = 2 + Math.floor(r() * 5);
      let ph = 0, knock = 0, was = -1;
      add(0, long, (s, u) => {
        const edge = Math.min(1, s * 12, (1 - u) * 8);
        if (form === 0) { ph += low * (1 + .35 * Math.sin(s * wob * TAU)) / RATE; const n = Math.floor(ph); if (n !== was) { was = n; knock = between(.6, 1); } knock *= .9965; return (f.run(noise() * knock, 240, 3).bp * 3 + saw(ph) * .35 + Math.sin(ph * TAU * gear) * .2) * edge; }
        if (form === 1) { const n = Math.floor(s * baud); if (n !== was) { was = n; knock = pick(tones); } ph += knock / RATE; return (Math.sin(ph * TAU) * .8 + Math.sin(TAU * tones[0] * s) * .2) * edge; }
        if (form === 2) { const n = Math.floor(s * tick); if (n !== was) { was = n; knock = n % gear ? .55 : 1; ph = n % 2 ? 2300 : 1700; } knock *= .9975; return (f.run(noise() * knock, ph, 12).bp * 5 + Math.sin(TAU * ph * .31 * s) * knock * .3) * edge; }
        ph += (300 + 900 * (.5 + .5 * Math.sin(s * wob * 3))) / RATE; const near = Math.abs(Math.sin(s * wob + low)) ** 6;
        return (g.run(noise(), 1500 + 900 * Math.sin(s * wob * 2), 1.5).bp * (1 - near) + Math.sin(ph * TAU) * (.5 + .5 * Math.sin(s * TAU * tones[1] / 90)) * near + Math.sin(TAU * hz(Math.floor(s * tick) % gear, 4) * s) * near * .6) * edge;
      });
    }

    let y = out.subarray(0, end);
    if (fx === 'crush') { const hold = 2 + Math.floor(r() * 9), deep = 5 + r() * 10; let peak = 1e-6; for (const v of y) peak = Math.max(peak, Math.abs(v)); y = y.map((_, i) => Math.round(y[i - i % hold] / peak * deep) / deep); }
    if (fx === 'wobble') { const src = y.slice(), sway = between(.002, .009) * RATE, speed = between(.8, 5) * TAU / RATE; y = src.map((_, i) => { const p = Math.min(src.length - 2, Math.max(0, i + sway * (Math.sin(i * speed) - 1))), k = Math.floor(p); return src[k] + (src[k + 1] - src[k]) * (p - k); }); }
    if (fx === 'reverse') y = y.slice().reverse();
    if (fx === 'echo' || fx === 'drown') {
      const src = y; y = new Float32Array(src.length + RATE * 2); y.set(src);
      if (fx === 'echo') { const gap = Math.floor(beat * pick([.5, .75, 1]) * RATE), back = between(.35, .62); for (let i = gap; i < y.length; i++) y[i] += y[i - gap] * back; }
      else for (const gap of [1123, 1471, 1789, 2137]) { const line = new Float32Array(gap), dry = y.slice(); for (let i = 0; i < y.length; i++) { const v = line[i % gap]; line[i % gap] = dry[i] + v * .86; y[i] = dry[i] * .55 + v * .45; } }
    }
    let mean = 0, peak = 1e-6, power = 0; // take out any lean to one side, then bring every disk to about the same loudness
    y = y.map(v => { mean += .002 * (v - mean); return v - mean; });
    for (const v of y) { peak = Math.max(peak, Math.abs(v)); power += v * v; }
    const gain = Math.min(.9 / peak, .17 / Math.sqrt(power / y.length + 1e-12)), fade = RATE * .06;
    return y.map((v, i) => v * gain * Math.min(1, (y.length - i) / fade));
  }

  return { RATE, KINDS, hash, rng, render, name: id => plan(id).name };
})();

if (typeof module !== 'undefined') module.exports = sounds;
else if (typeof WorkerGlobalScope !== 'undefined') onmessage = e => { const y = sounds.render(e.data.id); postMessage({ job: e.data.job, y }, [y.buffer]); };
