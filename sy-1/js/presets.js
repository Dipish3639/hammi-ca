// SY-1 factory patches. Modules are laid out left to right in rack rows, in the order listed.
'use strict';
(function () {
  const SY = window.SY;
  const ROW_W = 46, ROW_H = 13; // grid units of 24 px
  const NOTE = { C: 0, 'C#': 1, D: 2, 'D#': 3, E: 4, F: 5, 'F#': 6, G: 7, 'G#': 8, A: 9, 'A#': 10, B: 11 };
  const pn = s => { const m = /^([A-G]#?)(-?\d)$/.exec(s); return m ? NOTE[m[1]] + 12 * (+m[2] + 1) : 48; };
  // steps: "C3 - D#3! ..."   note = on, "!" = accent, "-" = rest (keeps the last note's pitch for when you turn it on)
  function seq(str, bpm, gate, rate) {
    let last = 48; const steps = str.trim().split(/\s+/).map(tok => {
      if (tok === '-') return { p: last, on: false, acc: false };
      const acc = tok.endsWith('!'); const p = pn(acc ? tok.slice(0, -1) : tok); last = p; return { p, on: true, acc };
    });
    const len = steps.length; while (steps.length < 16) steps.push({ p: last, on: false, acc: false });
    return { bpm, len, gate: gate ?? 0.5, rate: rate || 4, steps };
  }
  function P(id, name, about, mods, cables, sq) {
    let x = 1, y = 1, n = 0;
    const modules = mods.map(([mid, type, k]) => {
      const w = SY.DEFS[type].w; if (x + w > ROW_W) { x = 1; y += ROW_H; }
      const m = { id: mid, type, x, y, k: Object.assign({}, k || {}) }; x += w + 1; n++; return m;
    });
    const COLS = ['or', 'bk', 'gy', 'wh'];
    const cabs = cables.map((s, i) => { const [a, b] = s.split('>'); return { from: a.split('.'), to: b.split('.'), col: COLS[i % 4] }; });
    return SY.norm({ id, name, about, factory: true, rev: 1, upd: 0, modules, cables: cabs, seq: sq });
  }
  SY.FACTORY = [
    P('f-init', 'Init', 'One saw, a filter and an envelope. The usual place to start.',
      [['k', 'keys'], ['o', 'vco', { wave: 'saw' }], ['f', 'vcf', { freq: 900, res: 0.25, amt1: 0.45 }], ['e', 'env', { a: 0.005, d: 0.4, s: 0.5, r: 0.3 }], ['a', 'vca'], ['out', 'out', { lvl: 0.7 }]],
      ['k.pitch>o.pitch', 'o.out>f.in', 'e.out>f.cv1', 'f.out>a.in', 'e.out>a.cv', 'a.out>out.in'],
      seq('C3 - D#3 - G3 - D#3 - C3 - A#2 - G2 - A#2 -', 110)),
    P('f-acid', 'Acid line', 'Squelchy 303-style bass: a resonant 24 dB filter snapped open by a short envelope. Accents hit harder.',
      [['k', 'keys', { oct: -1 }], ['o', 'vco', { wave: 'saw' }], ['f', 'vcf', { freq: 260, res: 0.82, amt1: 0.62, track: 0.4 }], ['fe', 'env', { a: 0.001, d: 0.22, s: 0, r: 0.1, vel: 1 }], ['ae', 'env', { a: 0.002, d: 0.3, s: 0.7, r: 0.06, vel: 0.6 }], ['a', 'vca'], ['dr', 'drive', { drive: 0.45, tone: 7000, lvl: 0.55 }], ['dl', 'delay', { time: 0.36, fb: 0.35, mix: 0.18, tone: 2500 }], ['out', 'out', { lvl: 0.7 }]],
      ['k.pitch>o.pitch', 'o.out>f.in', 'fe.out>f.cv1', 'f.out>a.in', 'ae.out>a.cv', 'a.out>dr.in', 'dr.out>dl.in', 'dl.out>out.in'],
      seq('C3! C3 C4 C3 D#3! C3 - C3 G3! C3 A#3 C3 F3! D#3 C4 C3', 124, 0.45)),
    P('f-wobble', 'Wobble bass', 'Saw plus a sub square, with an LFO sweeping the filter. Turn the LFO rate for faster wobbles.',
      [['k', 'keys', { oct: -1 }], ['o1', 'vco', { wave: 'saw' }], ['o2', 'vco', { wave: 'square', oct: -1, lvl: 0.6 }], ['m', 'mix', { a: 0.7, b: 0.7 }], ['l', 'lfo', { wave: 'sine', rate: 4.6 }], ['f', 'vcf', { freq: 480, res: 0.55, amt1: 0.42, track: 0.3 }], ['e', 'env', { a: 0.004, d: 0.3, s: 0.85, r: 0.12 }], ['a', 'vca'], ['dr', 'drive', { drive: 0.35, tone: 5000, lvl: 0.6 }], ['out', 'out', { lvl: 0.7 }]],
      ['k.pitch>o1.pitch', 'k.pitch>o2.pitch', 'o1.out>m.a', 'o2.out>m.b', 'm.out>f.in', 'l.out>f.cv1', 'f.out>a.in', 'e.out>a.cv', 'a.out>dr.in', 'dr.out>out.in'],
      seq('C3 C3 D#3 A#2 C3 C3 G2 A#2', 140, 0.95, 1)),
    P('f-bell', 'FM bell', 'One oscillator bends the pitch of another very fast, which makes metal and glass sounds. The second envelope sets how bright the hit is.',
      [['k', 'keys'], ['mo', 'vco', { wave: 'sine', oct: 1, semi: 10, lvl: 1 }], ['me', 'env', { a: 0.001, d: 0.9, s: 0.05, r: 0.6, vel: 0.8 }], ['mv', 'vca'], ['co', 'vco', { wave: 'sine', fm: 2600, lvl: 0.9 }], ['e', 'env', { a: 0.001, d: 2.5, s: 0, r: 1.6, vel: 0.6 }], ['a', 'vca'], ['v', 'verb', { size: 3.2, mix: 0.32 }], ['out', 'out', { lvl: 0.7 }]],
      ['k.pitch>mo.pitch', 'k.pitch>co.pitch', 'mo.out>mv.in', 'me.out>mv.cv', 'mv.out>co.fm', 'co.out>a.in', 'e.out>a.cv', 'a.out>v.in', 'v.out>out.in'],
      seq('G4 - D#4 - - - C5 - A#4 - G4 - - - D#4 -', 96)),
    P('f-pad', 'Supersaw pad', 'Three saws a little out of tune with each other, slow envelope, chorus and a big reverb. Hold chords.',
      [['k', 'keys'], ['o1', 'vco', { wave: 'saw', fine: -14 }], ['o2', 'vco', { wave: 'saw', fine: 13 }], ['o3', 'vco', { wave: 'saw', oct: -1, fine: 4 }], ['m', 'mix', { a: 0.6, b: 0.6, c: 0.5 }], ['f', 'vcf', { slope: '12', freq: 1500, res: 0.15, amt1: 0.25, amt2: 0.25 }], ['l', 'lfo', { wave: 'sine', rate: 0.18, amt: 1 }], ['e', 'env', { a: 0.9, d: 1, s: 0.85, r: 1.8, vel: 0.2 }], ['a', 'vca'], ['ch', 'chorus', { rate: 0.4, depth: 0.6, mix: 0.5 }], ['v', 'verb', { size: 4.5, mix: 0.4 }], ['out', 'out', { lvl: 0.7 }]],
      ['k.pitch>o1.pitch', 'k.pitch>o2.pitch', 'k.pitch>o3.pitch', 'o1.out>m.a', 'o2.out>m.b', 'o3.out>m.c', 'm.out>f.in', 'e.out>f.cv1', 'l.out>f.cv2', 'f.out>a.in', 'e.out>a.cv', 'a.out>ch.in', 'ch.out>v.in', 'v.out>out.in'],
      seq('C3 G#2 D#3 A#2', 70, 0.98, 0.5)),
    P('f-metal', 'Ring metal', 'A square times a triangle a tritone up. Clangy, like hitting a pipe.',
      [['k', 'keys'], ['o1', 'vco', { wave: 'square', lvl: 1 }], ['o2', 'vco', { wave: 'tri', oct: 1, semi: 6, lvl: 1 }], ['r', 'ring', { lvl: 1 }], ['f', 'vcf', { type: 'hp', slope: '12', freq: 300, res: 0.1, amt1: 0, track: 0.5 }], ['e', 'env', { a: 0.001, d: 0.7, s: 0, r: 0.5, vel: 0.7 }], ['a', 'vca'], ['dl', 'delay', { time: 0.27, fb: 0.45, mix: 0.25, tone: 4000 }], ['out', 'out', { lvl: 0.7 }]],
      ['k.pitch>o1.pitch', 'k.pitch>o2.pitch', 'o1.out>r.a', 'o2.out>r.b', 'r.out>f.in', 'f.out>a.in', 'e.out>a.cv', 'a.out>dl.in', 'dl.out>out.in'],
      seq('C4 - - C4 - - D#4 - C4 - - G3 - - A#3 -', 112)),
    P('f-kick', 'Kick drum', 'A sine whose pitch falls fast. The first envelope is the thump, the second how long it booms.',
      [['k', 'keys'], ['o', 'vco', { wave: 'sine', oct: -2, fm: 3600, lvl: 1 }], ['pe', 'env', { a: 0.001, d: 0.09, s: 0, r: 0.05, vel: 0 }], ['ae', 'env', { a: 0.001, d: 0.55, s: 0, r: 0.25, vel: 0.5 }], ['a', 'vca'], ['dr', 'drive', { drive: 0.3, tone: 9000, lvl: 0.8 }], ['out', 'out', { lvl: 0.7 }]],
      ['k.pitch>o.pitch', 'pe.out>o.fm', 'o.out>a.in', 'ae.out>a.cv', 'a.out>dr.in', 'dr.out>out.in'],
      seq('C3! - - - C3 - - - C3! - - - C3 - - C3', 122, 0.3)),
    P('f-snare', 'Noise snare', 'Filtered noise for the rattle plus a short triangle for the body.',
      [['k', 'keys'], ['n', 'noise', { color: 'white', lvl: 1 }], ['f', 'vcf', { type: 'bp', slope: '12', freq: 2200, res: 0, amt1: 0.15, track: 0.3 }], ['o', 'vco', { wave: 'tri', oct: 0, fm: 900, lvl: 0.7 }], ['m', 'mix', { a: 1, b: 0.7 }], ['e', 'env', { a: 0.001, d: 0.17, s: 0, r: 0.12, vel: 0.8 }], ['a', 'vca'], ['dr', 'drive', { drive: 0.08, tone: 9000, lvl: 0.8 }], ['v', 'verb', { size: 1.2, mix: 0.18 }], ['out', 'out', { lvl: 0.7 }]],
      ['k.pitch>o.pitch', 'n.out>f.in', 'e.out>f.cv1', 'e.out>o.fm', 'f.out>m.a', 'o.out>m.b', 'm.out>a.in', 'e.out>a.cv', 'a.out>dr.in', 'dr.out>v.in', 'v.out>out.in'],
      seq('- - - - D3! - - D3 - - - - D3! - D3 -', 96, 0.3)),
    P('f-fold', 'Fold lead', 'A triangle pushed through a wavefolder. The envelope folds it brighter at the start of each note, the LFO adds vibrato.',
      [['k', 'keys'], ['o', 'vco', { wave: 'tri', fm: 30, lvl: 1 }], ['l', 'lfo', { wave: 'sine', rate: 5.5, amt: 1, fade: 0.5 }], ['fd', 'fold', { fold: 0.15, amt: 0.8, lvl: 0.6 }], ['fe', 'env', { a: 0.01, d: 0.5, s: 0.25, r: 0.3, vel: 0.8 }], ['e', 'env', { a: 0.01, d: 0.3, s: 0.8, r: 0.25 }], ['a', 'vca'], ['dl', 'delay', { time: 0.42, fb: 0.4, mix: 0.25 }], ['out', 'out', { lvl: 0.7 }]],
      ['k.pitch>o.pitch', 'l.out>o.fm', 'o.out>fd.in', 'fe.out>fd.cv', 'fd.out>a.in', 'e.out>a.cv', 'a.out>dl.in', 'dl.out>out.in'],
      seq('G4 - - D#4 - F4 G4 - A#4 - G4 - F4 - D#4 -', 100, 0.8)),
    P('f-zap', 'Laser zap', 'Pitch dives from very high on every note. Video game blasters.',
      [['k', 'keys'], ['o', 'vco', { wave: 'saw', fm: 4800, lvl: 1 }], ['e', 'env', { a: 0.001, d: 0.22, s: 0, r: 0.1, vel: 0.3 }], ['f', 'vcf', { freq: 5000, res: 0.3, amt1: 0, track: 0 }], ['ae', 'env', { a: 0.001, d: 0.3, s: 0, r: 0.15 }], ['a', 'vca'], ['dl', 'delay', { time: 0.18, fb: 0.5, mix: 0.3, tone: 5000 }], ['out', 'out', { lvl: 0.7 }]],
      ['k.pitch>o.pitch', 'e.out>o.fm', 'o.out>f.in', 'f.out>a.in', 'ae.out>a.cv', 'a.out>dl.in', 'dl.out>out.in'],
      seq('C4 - - C4 - - G4 - - - C5 - - - - -', 120, 0.3)),
    P('f-drone', 'Dark drone', 'Two low saws and brown noise through a resonant filter that a random LFO keeps moving. Hold one note and let it breathe.',
      [['k', 'keys', { oct: -1 }], ['o1', 'vco', { wave: 'saw', lvl: 1 }], ['o2', 'vco', { wave: 'saw', semi: 7, fine: 6, lvl: 0.75 }], ['n', 'noise', { color: 'brown', lvl: 0.5 }], ['m', 'mix', { a: 0.6, b: 0.5, c: 0.6 }], ['f', 'vcf', { freq: 380, res: 0.62, amt1: 0.3, amt2: 0.25, track: 0.3 }], ['l1', 'lfo', { wave: 'random', rate: 0.7, amt: 1 }], ['l2', 'lfo', { wave: 'sine', rate: 0.09, amt: 1 }], ['e', 'env', { a: 2, d: 1, s: 1, r: 3.5, vel: 0 }], ['a', 'vca'], ['v', 'verb', { size: 7, mix: 0.5, tone: 4000 }], ['out', 'out', { lvl: 0.7 }]],
      ['k.pitch>o1.pitch', 'k.pitch>o2.pitch', 'o1.out>m.a', 'o2.out>m.b', 'n.out>m.c', 'm.out>f.in', 'l1.out>f.cv1', 'l2.out>f.cv2', 'f.out>a.in', 'e.out>a.cv', 'a.out>v.in', 'v.out>out.in'],
      seq('C3 G2', 60, 1, 0.25)),
    P('f-sub', 'Sub bass', 'Round and low: a sine with a quiet triangle an octave up so it still shows on small speakers.',
      [['k', 'keys', { oct: -1 }], ['o1', 'vco', { wave: 'sine', lvl: 1 }], ['o2', 'vco', { wave: 'tri', oct: 1, lvl: 0.35 }], ['m', 'mix', { a: 0.8, b: 0.8 }], ['f', 'vcf', { slope: '12', freq: 700, res: 0.05, amt1: 0, track: 0.6 }], ['e', 'env', { a: 0.005, d: 0.3, s: 0.85, r: 0.15, vel: 0.3 }], ['a', 'vca'], ['dr', 'drive', { drive: 0.2, tone: 4000, lvl: 0.8 }], ['out', 'out', { lvl: 0.7 }]],
      ['k.pitch>o1.pitch', 'k.pitch>o2.pitch', 'o1.out>m.a', 'o2.out>m.b', 'm.out>f.in', 'f.out>a.in', 'e.out>a.cv', 'a.out>dr.in', 'dr.out>out.in'],
      seq('C3 - - C3 - - D#3 - - - G2 - A#2 - - -', 90, 0.8)),
    P('f-pluck', 'Pluck', 'Saw and pulse with a quick filter snap and echoes. Good for arpeggios.',
      [['k', 'keys'], ['o1', 'vco', { wave: 'saw', lvl: 1 }], ['o2', 'vco', { wave: 'pulse', fine: 8, lvl: 1 }], ['m', 'mix', { a: 1, b: 0.85 }], ['f', 'vcf', { freq: 320, res: 0.35, amt1: 0.62, track: 0.8 }], ['e', 'env', { a: 0.001, d: 0.32, s: 0, r: 0.3, vel: 0.7 }], ['a', 'vca'], ['dl', 'delay', { time: 0.32, fb: 0.4, mix: 0.25, tone: 3000 }], ['v', 'verb', { size: 2.4, mix: 0.22 }], ['out', 'out', { lvl: 0.7 }]],
      ['k.pitch>o1.pitch', 'k.pitch>o2.pitch', 'o1.out>m.a', 'o2.out>m.b', 'm.out>f.in', 'e.out>f.cv1', 'f.out>a.in', 'e.out>a.cv', 'a.out>dl.in', 'dl.out>v.in', 'v.out>out.in'],
      seq('C4 D#4 G4 C5 A#4 G4 D#4 G4 G#3 C4 D#4 G4 F4 D#4 C4 D#4', 118, 0.4)),
    P('f-flute', 'Breathy flute', 'A sine with a little band of noise riding on top, and vibrato that fades in.',
      [['k', 'keys'], ['o', 'vco', { wave: 'sine', fm: 22, lvl: 1 }], ['l', 'lfo', { wave: 'sine', rate: 5, amt: 1, fade: 0.6 }], ['n', 'noise', { color: 'pink' }], ['f', 'vcf', { type: 'bp', slope: '12', freq: 1400, res: 0.35, amt1: 0, track: 1 }], ['m', 'mix', { a: 0.8, b: 0.22 }], ['e', 'env', { a: 0.09, d: 0.2, s: 0.85, r: 0.22, vel: 0.4 }], ['a', 'vca'], ['v', 'verb', { size: 2.8, mix: 0.3 }], ['out', 'out', { lvl: 0.7 }]],
      ['k.pitch>o.pitch', 'l.out>o.fm', 'n.out>f.in', 'o.out>m.a', 'f.out>m.b', 'm.out>a.in', 'e.out>a.cv', 'a.out>v.in', 'v.out>out.in'],
      seq('D#4 - F4 G4 - A#4 G4 -', 84, 0.95, 2))
  ];
  // OUT volume per patch, measured so single notes sit near ST-1's own instruments
  const LVL = { 'f-init': 1.11, 'f-acid': 0.59, 'f-wobble': 0.63, 'f-bell': 0.56, 'f-pad': 0.49, 'f-metal': 1.05, 'f-kick': 0.55, 'f-snare': 1.1, 'f-fold': 0.7, 'f-zap': 1.33, 'f-drone': 1.3, 'f-sub': 0.48, 'f-pluck': 1.14, 'f-flute': 0.54 };
  for (const p of SY.FACTORY) { const o = p.modules.find(m => m.type === 'out'); if (o && LVL[p.id]) o.k.lvl = LVL[p.id]; }
})();
