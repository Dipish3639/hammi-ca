// ST-1 loop library. Every loop is notes (not audio), written in C and moved to the song key when you drop it in.
'use strict';
(function () {
  const ST = window.ST;
  const Q = { M: [0, 4, 7], m: [0, 3, 7], m7: [0, 3, 7, 10], M7: [0, 4, 7, 11], '7': [0, 4, 7, 10], sus2: [0, 2, 7], sus4: [0, 5, 7], m9: [0, 3, 7, 10, 14], M9: [0, 4, 7, 11, 14], add9: [0, 4, 7, 14], dim: [0, 3, 6] };
  const SC = { minor: [0, 2, 3, 5, 7, 8, 10], major: [0, 2, 4, 5, 7, 9, 11], minpent: [0, 3, 5, 7, 10], majpent: [0, 2, 4, 7, 9], dorian: [0, 2, 3, 5, 7, 9, 10] };
  const LANE = { K: 36, S: 38, C: 39, R: 37, H: 42, O: 46, T1: 41, T2: 45, T3: 48, X: 49, D: 51, Sh: 70, Cb: 56, Cl: 75 };
  function rng(seed) { let s = seed >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }

  function drums(pat, bars = 2) {
    const notes = [], steps = bars * 16;
    for (const lane in pat) {
      let s = pat[lane].replace(/\s/g, ''); while (s.length < steps) s += s; s = s.slice(0, steps);
      for (let i = 0; i < steps; i++) {
        const c = s[i]; if (c === '.' || c === '-') continue;
        const t = i / 4, v = c === 'x' ? 0.95 : c === 'o' ? 0.55 : c === 'g' ? 0.3 : 0.8;
        if (c === 'r') { notes.push({ p: LANE[lane], t, d: 0.12, v: 0.75 }, { p: LANE[lane], t: t + 0.125, d: 0.12, v: 0.6 }); continue; }
        if (c === 't') { for (let k = 0; k < 3; k++) notes.push({ p: LANE[lane], t: t + k / 12, d: 0.08, v: 0.7 - k * 0.1 }); continue; }
        notes.push({ p: LANE[lane], t, d: 0.2, v });
      }
    }
    return notes;
  }
  function voice(root, q, lo = 55) { const out = []; for (const iv of Q[q]) { let p = ((root + iv) % 12 + 12) % 12 + lo - (lo % 12); while (p < lo) p += 12; while (p >= lo + 12) p -= 12; out.push(p); } return out.sort((a, b) => a - b); }
  const CR = {
    whole: [[0, 4]], half: [[0, 2], [2, 2]], push: [[0, 1.5], [1.5, 2.5]], pump: [[0.5, 0.4], [1.5, 0.4], [2.5, 0.4], [3.5, 0.4]],
    stab: [[0, 0.5], [1.5, 0.5], [3, 0.5]], skank: [[1, 0.3], [3, 0.3]], quarters: [[0, 0.9], [1, 0.9], [2, 0.9], [3, 0.9]], house: [[0, 0.3], [0.75, 0.3], [1.5, 0.3], [2.5, 0.5], [3.25, 0.3]],
    lazy: [[0, 3.5], [3.5, 0.5]], eighths: [[0, .45], [.5, .45], [1, .45], [1.5, .45], [2, .45], [2.5, .45], [3, .45], [3.5, .45]]
  };
  function chords(prog, rhythm, lo) {
    const notes = []; const R = CR[rhythm];
    prog.forEach(([root, q], bar) => { const vs = voice(root, q, lo); for (const [s, d] of R) for (const p of vs) notes.push({ p, t: bar * 4 + s, d, v: 0.62 + (s === 0 ? 0.1 : 0) }); });
    return notes;
  }
  const BR = {
    roots: [[0, 3.8, 0]], half: [[0, 1.9, 0], [2, 1.9, 0]], eighths: [[0, .45, 0], [.5, .45, 0], [1, .45, 0], [1.5, .45, 0], [2, .45, 0], [2.5, .45, 0], [3, .45, 0], [3.5, .45, 0]],
    offbeat: [[.5, .4, 0], [1.5, .4, 0], [2.5, .4, 0], [3.5, .4, 0]], octave: [[0, .4, 0], [.5, .4, 12], [1, .4, 0], [1.5, .4, 12], [2, .4, 0], [2.5, .4, 12], [3, .4, 0], [3.5, .4, 12]],
    boom: [[0, 1.4, 0], [1.5, .4, 7], [2, 1.5, 0], [3.5, .4, 12]], trap: [[0, 1.6, 0], [1.75, .6, 0], [2.5, 1.4, -2]], funk: [[0, .3, 0], [.75, .2, 12], [1.25, .2, 0], [1.75, .4, 10], [2.5, .3, 0], [3, .2, 12], [3.5, .4, 7]],
    dembow: [[0, .7, 0], [.75, .5, 0], [2, .7, 0], [2.75, .5, 7]], gallop: [[0, .7, 0], [.75, .2, 0], [1, .7, 0], [1.75, .2, 0], [2, .7, 0], [2.75, .2, 0], [3, .7, 0], [3.75, .2, 0]],
    walk: [[0, .9, 0], [1, .9, 4], [2, .9, 7], [3, .9, 9]], dnb: [[0, 1.2, 0], [1.25, .4, 0], [2.5, 1.2, 0], [3.75, .2, 12]], pulse: [[0, .2, 0], [.25, .2, 0], [.5, .2, 0], [.75, .2, 0], [1, .2, 0], [1.25, .2, 0], [1.5, .2, 0], [1.75, .2, 0], [2, .2, 0], [2.25, .2, 0], [2.5, .2, 0], [2.75, .2, 0], [3, .2, 0], [3.25, .2, 0], [3.5, .2, 0], [3.75, .2, 0]]
  };
  function bass(prog, rhythm, lo = 36) {
    const notes = [];
    prog.forEach(([root, q], bar) => { let r = ((root % 12) + 12) % 12 + lo; if (r > lo + 7) r -= 12; for (const [s, d, iv] of BR[rhythm]) { let ivv = iv; if (iv === 4 && q.startsWith('m')) ivv = 3; if (iv === 9 && q.startsWith('m')) ivv = 10; notes.push({ p: r + ivv, t: bar * 4 + s, d, v: s % 1 === 0 ? 0.85 : 0.7 }); } });
    return notes;
  }
  const MR = [
    [[0, 1], [1, .5], [1.5, .5], [2, 1.5], [3.5, .5]], [[0, .5], [.5, .5], [1, 1], [2.5, .5], [3, 1]], [[0, 1.5], [1.5, .5], [2, .5], [2.5, .5], [3, 1]],
    [[.5, .5], [1, .5], [1.5, 1], [3, .5], [3.5, .5]], [[0, 2], [2, 1], [3, 1]], [[0, .75], [.75, .75], [1.5, .5], [2, 2]], [[0, .25], [.25, .25], [.5, .5], [1, .5], [1.5, .5], [2, 1], [3, .5], [3.5, .5]], [[0, 3], [3, .5], [3.5, .5]]
  ];
  function melody(prog, scale, seed, lo = 67, dens = 1) {
    const r = rng(seed), S = SC[scale], notes = [];
    const pcs = []; for (let o = -1; o < 3; o++) for (const s of S) pcs.push(lo - (lo % 12) + o * 12 + s);
    const inR = pcs.filter(p => p >= lo - 2 && p <= lo + 16);
    let cur = inR[Math.floor(inR.length / 3)];
    const motif = [MR[Math.floor(r() * MR.length)], MR[Math.floor(r() * MR.length)]];
    prog.forEach(([root, q], bar) => {
      const rh = (bar % 2 === 0) ? motif[0] : (bar === prog.length - 1 ? MR[4] : motif[1]);
      const ct = Q[q].map(i => (root + i) % 12);
      rh.forEach(([s, d], i) => {
        if (dens < 1 && r() > dens && i > 0) return;
        const strong = s % 1 === 0;
        const cands = inR.filter(p => Math.abs(p - cur) <= (strong ? 5 : 3) && (strong ? ct.includes(((p % 12) + 12) % 12) : true) && p !== cur || (!strong && Math.abs(p - cur) <= 2));
        if (cands.length) cur = cands[Math.floor(r() * cands.length)];
        notes.push({ p: cur, t: bar * 4 + s, d: d * 0.92, v: strong ? 0.8 : 0.66 });
      });
    });
    return notes;
  }
  function arp(prog, step = 0.25, lo = 60, shape = 'up') {
    const notes = [];
    prog.forEach(([root, q], bar) => {
      const vs = voice(root, q, lo); let seq = [...vs, vs[0] + 12];
      if (shape === 'updown') seq = [...seq, ...seq.slice(1, -1).reverse()];
      const n = Math.round(4 / step);
      for (let i = 0; i < n; i++) notes.push({ p: seq[i % seq.length], t: bar * 4 + i * step, d: step * 0.8, v: i % 4 === 0 ? 0.8 : 0.6 });
    });
    return notes;
  }

  // degree helpers (C based): minor key i=0 ii°=2 III=3 iv=5 v=7 VI=8 VII=10
  const G = [
    { id: 'hiphop', name: 'Hip hop', bpm: 90, mode: 'minor', kit: 'kit:lofi', progs: [[[0, 'm7'], [8, 'M7'], [5, 'm7'], [7, 'm7']], [[0, 'm9'], [0, 'm9'], [5, 'm9'], [3, 'M7']]],
      drum: [{ K: 'x.........x.....x.x.......x.....', S: '....x.......x.......x.......x...', H: 'x.x.x.x.x.x.x.x.x.x.x.x.x.x.x.x.' }, { K: 'x......x..x.....x......x.x......', S: '....x.......x.......x.......x..o', H: 'x.xox.xox.xox.xox.xox.xox.xo..x.' }, { K: 'x.....x...x.....x.x...x.........', S: '....x.......x.......x.......x...', H: 'x.x.x.x.x.x.x.o.', Sh: '..x...x...x...x.', R: '..........o.....' }],
      dn: ['Boom bap', 'Dusty break', 'Corner shuffle'], bass: ['boom', 'roots'], bassInst: ['fingerbass', 'subbass'], bn: ['Head nod bass', 'Low sub'], cr: ['lazy', 'stab'], crInst: ['epiano', 'reed'], cn: ['Smoky keys', 'Sample stabs'], lead: ['vibes', 'flute'], ln: ['Vibes line', 'Flute hook'], scale: 'minpent' },
    { id: 'trap', name: 'Trap', bpm: 140, mode: 'minor', kit: 'kit:trap', progs: [[[0, 'm'], [0, 'm'], [8, 'M'], [7, 'm']], [[0, 'm'], [3, 'M'], [10, 'M'], [8, 'M']]],
      drum: [{ K: 'x......x..x.....x.......x.x..x..', C: '........x...............x.......', H: 'x.x.x.x.xrx.x.x.x.x.xrx.x.rrx.x.' }, { K: 'x.........x..x..x......x...x....', C: '........x...............x.......', H: 'x.xxx.x.x.xxrrrrx.x.x.xtx.x.x.rr', O: '..............x.' }, { K: 'x..x......x.....x..x....x.x.....', S: '........x...............x.......', C: '........x...............x.......', H: 'xtx.x.x.xtx.x.x.', Cl: '...x.......x....' }],
      dn: ['Trap knock', 'Rolling hats', 'Night drive'], bass: ['trap', 'roots'], bassInst: ['808', '808'], bn: ['808 slide', 'Long 808'], cr: ['whole', 'half'], crInst: ['strings', 'choir'], cn: ['Dark strings', 'Choir bed'], lead: ['bell', 'pluck'], ln: ['Bell melody', 'Plucked hook'], scale: 'minor' },
    { id: 'lofi', name: 'Lo-fi', bpm: 80, mode: 'major', kit: 'kit:lofi', progs: [[[5, 'M7'], [4, 'm7'], [2, 'm7'], [0, 'M7']], [[2, 'm9'], [7, '7'], [0, 'M9'], [9, 'm7']]],
      drum: [{ K: 'x.......x.x.....x.......x.......', S: '....o.......x.......o.......x...', H: 'x.o.x.o.x.o.x.o.x.o.x.o.x.o.x.o.' }, { K: 'x......x..x.......x....x..x.....', S: '....x.......x.......x.......x...', H: 'x.ox.xo.x.ox.xo.', Sh: 'o.o.o.o.o.o.o.o.' }, { K: 'x.........x.....', S: '....x.......x...', R: '......o.......o.', H: 'o.o.o.o.o.o.o.o.' }],
      dn: ['Tape beat', 'Sleepy shuffle', 'Rainy rim'], bass: ['boom', 'half'], bassInst: ['fingerbass', 'subbass'], bn: ['Soft walk', 'Round bass'], cr: ['lazy', 'push'], crInst: ['upright', 'epiano'], cn: ['Felt chords', 'Mellow keys'], lead: ['kalimba', 'musicbox'], ln: ['Kalimba drift', 'Music box'], scale: 'majpent' },
    { id: 'house', name: 'House', bpm: 124, mode: 'minor', kit: 'kit:k909', progs: [[[0, 'm7'], [0, 'm7'], [5, 'm7'], [5, 'm7']], [[0, 'm9'], [10, 'M'], [8, 'M7'], [7, 'm7']]],
      drum: [{ K: 'x...x...x...x...', C: '....x.......x...', H: '..x...x...x...x.', O: '..x...x...x...x.' }, { K: 'x...x...x...x...', S: '....x.......x...', H: 'xxxxxxxxxxxxxxxx', O: '..x...x...x...x.', Sh: 'o.o.o.o.o.o.o.o.' }, { K: 'x...x...x...x...', C: '....x.......x..o', O: '..x...x...x...x.', Cb: '...x..x.......x.', Cl: 'x..x..x...x..x..' }],
      dn: ['Four on the floor', 'Club groove', 'Warehouse'], bass: ['offbeat', 'octave'], bassInst: ['synthbass', 'acid'], bn: ['Offbeat bass', 'Acid line'], cr: ['house', 'pump'], crInst: ['organ', 'pluck'], cn: ['Organ stabs', 'Pumping chords'], lead: ['pluck', 'supersaw'], ln: ['Pluck riff', 'Big lead'], scale: 'minor', arp: 'arp' },
    { id: 'pop', name: 'Pop', bpm: 110, mode: 'major', kit: 'kit:k909', progs: [[[0, 'M'], [7, 'M'], [9, 'm'], [5, 'M']], [[5, 'M'], [0, 'M'], [7, 'M'], [9, 'm']]],
      drum: [{ K: 'x.......x.x.....', C: '....x.......x...', H: 'x.x.x.x.x.x.x.x.' }, { K: 'x.....x.x.......', S: '....x.......x...', C: '....x.......x...', H: 'x.xxx.xxx.xxx.xx' }, { K: 'x...x...x...x...', C: '....x.......x...', Sh: 'xoxoxoxoxoxoxoxo', X: 'x...............................' }],
      dn: ['Pop beat', 'Radio groove', 'Stomp clap'], bass: ['eighths', 'half'], bassInst: ['synthbass', 'fingerbass'], bn: ['Driving bass', 'Simple bass'], cr: ['quarters', 'push'], crInst: ['grand', 'steel'], cn: ['Piano chords', 'Strummed guitar'], lead: ['pluck', 'bright'], ln: ['Synth hook', 'Piano hook'], scale: 'major', arp: 'arp' },
    { id: 'rock', name: 'Rock', bpm: 120, mode: 'major', kit: 'kit:acoustic', progs: [[[0, 'M'], [5, 'M'], [9, 'm'], [7, 'M']], [[9, 'm'], [5, 'M'], [0, 'M'], [7, 'M']]],
      drum: [{ K: 'x.......x.x.....', S: '....x.......x...', H: 'x.x.x.x.x.x.x.x.', X: 'x...............................' }, { K: 'x.x.....x.x.....', S: '....x.......x...', D: 'x.x.x.x.x.x.x.x.' }, { K: 'x.......x.......x.x.....x.......', S: '....x.......x.......x.......xxxx', H: 'x.x.x.x.x.x.x.x.x.x.x.x.........', T3: '........................xx......', T1: '..........................xx....' }],
      dn: ['Rock beat', 'Ride groove', 'Beat with fill'], bass: ['eighths', 'gallop'], bassInst: ['fingerbass', 'fingerbass'], bn: ['Rock bass', 'Gallop bass'], cr: ['eighths', 'whole'], crInst: ['dirty', 'jazzorgan'], cn: ['Crunch chords', 'Organ wash'], lead: ['dirty', 'electric'], ln: ['Guitar riff', 'Clean lead'], scale: 'majpent' },
    { id: 'synthwave', name: 'Synthwave', bpm: 100, mode: 'minor', kit: 'kit:electro', progs: [[[0, 'm'], [8, 'M'], [3, 'M'], [10, 'M']], [[8, 'M'], [10, 'M'], [0, 'm'], [0, 'm']]],
      drum: [{ K: 'x.......x.......', S: '....x.......x...', H: 'x.x.x.x.x.x.x.x.' }, { K: 'x.......x.x.....', S: '....x.......x...', H: 'xxxxxxxxxxxxxxxx', T1: '..............................xx' }, { K: 'x...x...x...x...', C: '....x.......x...', O: '..x...x...x...x.' }],
      dn: ['Neon beat', 'Gated drive', 'Night run'], bass: ['pulse', 'octave'], bassInst: ['synthbass', 'reesebass'], bn: ['Pulse bass', 'Octave bass'], cr: ['whole', 'half'], crInst: ['warmpad', 'brass'], cn: ['Warm pad', 'Synth brass'], lead: ['saw', 'square'], ln: ['Saw lead', 'Square lead'], scale: 'minor', arp: 'arp' },
    { id: 'ambient', name: 'Ambient', bpm: 70, mode: 'major', kit: 'kit:lofi', progs: [[[0, 'add9'], [9, 'm7'], [5, 'M7'], [7, 'sus4']], [[5, 'M9'], [0, 'add9'], [5, 'M9'], [7, 'sus2']]],
      drum: [{ Sh: 'o...o...o...o...', R: '..........o.....', K: 'x...............' }, { K: 'x.........x.....', R: '....o.......o...', Sh: 'g.g.g.g.g.g.g.g.' }, { D: 'o...o...o...o...', K: 'x.......' + '........' }],
      dn: ['Soft pulse', 'Quiet steps', 'Ride drift'], bass: ['roots', 'roots'], bassInst: ['subbass', 'warmpad'], bn: ['Deep sub', 'Low drone'], cr: ['whole', 'whole'], crInst: ['airpad', 'glasspad'], cn: ['Air pad', 'Glass chords'], lead: ['celesta', 'harp'], ln: ['Celesta', 'Harp notes'], scale: 'majpent', arp: 'harp' },
    { id: 'funk', name: 'Funk', bpm: 105, mode: 'minor', kit: 'kit:acoustic', progs: [[[0, 'm7'], [0, 'm7'], [5, '7'], [5, '7']], [[0, 'm7'], [3, 'M7'], [5, '7'], [7, 'm7']]],
      drum: [{ K: 'x..x..x...x..x..', S: '....x..o.o..x..o', H: 'xxxxxxxxxxxxxxxx' }, { K: 'x.x...x..x..x...', S: '....x.......x...', H: 'x.xox.xox.xox.xo', O: '..............x.' }, { K: 'x...x.x...x..x..', S: '..o.x.o...o.x.o.', Cb: 'x.x.x.x.x.x.x.x.' }],
      dn: ['Funk break', 'Tight groove', 'Cowbell jam'], bass: ['funk', 'octave'], bassInst: ['fingerbass', 'fmbass'], bn: ['Slap line', 'Octave pop'], cr: ['stab', 'skank'], crInst: ['clav', 'brass'], cn: ['Clav stabs', 'Horn hits'], lead: ['sax', 'trumpet'], ln: ['Sax line', 'Trumpet call'], scale: 'dorian' },
    { id: 'reggaeton', name: 'Reggaeton', bpm: 95, mode: 'minor', kit: 'kit:k808', progs: [[[0, 'm'], [8, 'M'], [3, 'M'], [10, 'M']], [[0, 'm'], [5, 'm'], [8, 'M'], [7, 'M']]],
      drum: [{ K: 'x...x...x...x...', S: '...x..x....x..x.', H: 'x.x.x.x.x.x.x.x.' }, { K: 'x...x...x...x...', C: '...x..x....x..x.', Sh: 'xoxoxoxoxoxoxoxo' }, { K: 'x...x...x...x...', S: '...x..x....x..x.', T2: '.......x.......x', R: 'x.....x.........' }],
      dn: ['Dembow', 'Dembow claps', 'Dembow toms'], bass: ['dembow', 'roots'], bassInst: ['808', 'subbass'], bn: ['Dembow bass', 'Sub hold'], cr: ['stab', 'pump'], crInst: ['pluck', 'nylon'], cn: ['Plucked chords', 'Guitar chords'], lead: ['marimba', 'pan'], ln: ['Marimba hook', 'Pan flute'], scale: 'minor' },
    { id: 'dnb', name: 'Drum & bass', bpm: 172, mode: 'minor', kit: 'kit:electro', progs: [[[0, 'm'], [0, 'm'], [8, 'M'], [10, 'M']], [[0, 'm9'], [5, 'm7'], [3, 'M7'], [10, 'M']]],
      drum: [{ K: 'x.........x.....', S: '....x.......x...', H: 'x.x.x.x.x.x.x.x.' }, { K: 'x.........x.x...', S: '....x..o....x...', H: 'xxx.xxx.xxx.xxx.', D: 'x...x...x...x...' }, { K: 'x......x..x.....', S: '....x.......x..o', O: '..x...x...x...x.', Sh: 'xoxoxoxoxoxoxoxo' }],
      dn: ['Two-step', 'Rolling break', 'Liquid'], bass: ['dnb', 'roots'], bassInst: ['reesebass', 'subbass'], bn: ['Reese roll', 'Sub swell'], cr: ['whole', 'half'], crInst: ['strings', 'epiano'], cn: ['Liquid strings', 'Rhodes'], lead: ['square', 'bell'], ln: ['Square lead', 'Bell lead'], scale: 'minor', arp: 'arp' },
    { id: 'chiptune', name: 'Chiptune', bpm: 150, mode: 'major', kit: 'kit:electro', progs: [[[0, 'M'], [9, 'm'], [5, 'M'], [7, 'M']], [[0, 'M'], [4, 'm'], [5, 'M'], [7, '7']]],
      drum: [{ K: 'x.......x.......', S: '....x.......x...', H: 'x.x.x.x.x.x.x.x.' }, { K: 'x...x...x..xx...', S: '....x.......x.x.', H: 'xxxxxxxxxxxxxxxx' }, { K: 'x.x.x.x.x.x.x.x.', S: '....x.......x...' }],
      dn: ['8-bit beat', '8-bit rush', 'Boss fight'], bass: ['octave', 'eighths'], bassInst: ['chip', 'chip'], bn: ['Bit bass', 'Bit run'], cr: ['quarters', 'eighths'], crInst: ['chip', 'square'], cn: ['Bit chords', 'Square chords'], lead: ['chip', 'square'], ln: ['Hero theme', 'Level tune'], scale: 'major', arp: 'chip' },
  ];

  const L = [];
  for (const g of G) {
    const P = g.progs;
    g.drum.forEach((pat, i) => L.push({ id: g.id + '-d' + i, name: g.dn[i], genre: g.id, type: 'Drums', inst: g.kit, beats: 8, notes: drums(pat, 2) }));
    [0, 1].forEach(i => L.push({ id: g.id + '-b' + i, name: g.bn[i], genre: g.id, type: 'Bass', inst: g.bassInst[i], beats: 16, notes: bass(P[i], g.bass[i]) }));
    [0, 1].forEach(i => L.push({ id: g.id + '-c' + i, name: g.cn[i], genre: g.id, type: 'Chords', inst: g.crInst[i], beats: 16, notes: chords(P[i], g.cr[i], 55) }));
    [0, 1].forEach(i => L.push({ id: g.id + '-m' + i, name: g.ln[i], genre: g.id, type: 'Melody', inst: g.lead[i], beats: 16, notes: melody(P[i], g.scale, (g.bpm * 31 + i * 977) | 0, 67, i ? 0.75 : 1) }));
    if (g.arp) L.push({ id: g.id + '-a', name: g.name + ' arp', genre: g.id, type: 'Arp', inst: g.arp, beats: 16, notes: arp(P[0], g.bpm > 140 ? 0.25 : g.id === 'ambient' ? 0.5 : 0.25, g.id === 'chiptune' ? 72 : 60, g.id === 'ambient' ? 'updown' : 'up') });
  }
  ST.GEN = { drums, chords, bass, melody, arp, Q, CR, BR };
  ST.LOOPS = L;
  ST.GENRES = G.map(g => ({ id: g.id, name: g.name, bpm: g.bpm, mode: g.mode }));
  ST.LOOP_TYPES = ['Drums', 'Bass', 'Chords', 'Melody', 'Arp'];
  ST.SCALES = SC;
})();
