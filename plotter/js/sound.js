/* PL-1 motor sound: two stepper motors (x and y) whose pitch follows how
   fast each axis moves, plus a small click when the pen goes up or down. */
(function (root) {
  'use strict';
  let ctx = null, master = null, mot = [], on = true;
  function init() {
    if (ctx) return true;
    const AC = root.AudioContext || root.webkitAudioContext;
    if (!AC) return false;
    try {
      ctx = new AC();
      master = ctx.createGain(); master.gain.value = 0.0;
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2600; lp.Q.value = 0.4;
      master.connect(lp); lp.connect(ctx.destination);
      for (let i = 0; i < 2; i++) {
        const o = ctx.createOscillator(); o.type = 'square'; o.frequency.value = 60;
        const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 1.6; bp.frequency.value = 600;
        const g = ctx.createGain(); g.gain.value = 0;
        o.connect(bp); bp.connect(g); g.connect(master); o.start();
        mot.push({ o, g, bp });
      }
      return true;
    } catch (e) { ctx = null; return false; }
  }
  const S = {
    get on() { return on; },
    set on(v) { on = !!v; if (!on) S.idle(); },
    wake() { if (!on) return; if (init() && ctx.state === 'suspended') ctx.resume(); if (master) master.gain.setTargetAtTime(0.06, ctx.currentTime, 0.05); },
    // vx, vy in real mm per second of the simulated machine
    move(vx, vy) {
      if (!ctx || !on) return;
      const t = ctx.currentTime;
      [Math.abs(vx), Math.abs(vy)].forEach((v, i) => {
        const m = mot[i];
        if (v < 0.5) { m.g.gain.setTargetAtTime(0, t, 0.03); return; }
        const f = Math.min(1900, 55 + v * 0.75);
        m.o.frequency.setTargetAtTime(f, t, 0.02);
        m.bp.frequency.setTargetAtTime(Math.min(3200, f * 2.2), t, 0.03);
        m.g.gain.setTargetAtTime(0.5 * Math.min(1, 0.35 + v / 900), t, 0.02);
      });
    },
    idle() { if (!ctx) return; const t = ctx.currentTime; mot.forEach(m => m.g.gain.setTargetAtTime(0, t, 0.04)); },
    click(down) {
      if (!ctx || !on) return;
      const t = ctx.currentTime, len = 0.03;
      const b = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * len), ctx.sampleRate), d = b.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 5);
      const s = ctx.createBufferSource(); s.buffer = b;
      const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = down ? 1800 : 2600; f.Q.value = 3;
      const g = ctx.createGain(); g.gain.value = down ? 0.9 : 0.6;
      s.connect(f); f.connect(g); g.connect(master); s.start(t);
    },
    detent(vol) {
      if (!ctx || !on || ctx.state !== 'running') return;
      const t = ctx.currentTime;
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'triangle'; o.frequency.value = 2400;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.25 * (vol || 0.5), t + 0.002); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.025);
      o.connect(g); g.connect(master); o.start(t); o.stop(t + 0.03);
    },
    sleep() { if (master && ctx) { S.idle(); master.gain.setTargetAtTime(0, ctx.currentTime, 0.1); } }
  };
  root.PLSound = S;
})(window);
