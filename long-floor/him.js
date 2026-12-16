// The one who is not on the staff list. He walks in your footsteps, and only while you are not looking.
// Only you can see him: nothing about him is sent to the others, except that a door he opens is open for everybody.
let him = null, trail = [], dread = 0, blackout = 0, told = false; // dread: seconds until he next thinks of you; blackout: seconds of darkness left
const soon = () => 35 + Math.random() * 35, later = () => 70 + Math.random() * 80;
const WOKEN = ['You were walked back to the elevator. You do not remember agreeing to it.', 'You have been returned. There is a form about it, and you have signed the form.', 'The elevator again. Your collar has been straightened.', 'You were found, which is a kind of promotion.'];

function inSight(x, z) { // no wall or shut door on the straight line from you to there, however long
  const dx = x - me.x, dz = z - me.z;
  const cuts = (b, c) => {
    let from = 0, to = 1;
    for (const [p, d, lo, hi] of [[me.x, dx, b.x0 + c.ox, b.x1 + c.ox], [me.z, dz, b.z0 + c.oz, b.z1 + c.oz]]) {
      if (Math.abs(d) < 1e-9) { if (p < lo || p > hi) return false; continue; }
      from = Math.max(from, Math.min((lo - p) / d, (hi - p) / d)); to = Math.min(to, Math.max((lo - p) / d, (hi - p) / d));
    }
    return from < to;
  };
  for (const c of chunks.values()) if (c.solids.some(b => b.wall && cuts(b, c)) || c.items.some(i => i.solid && !i.a && cuts(i.solid, c))) return false;
  return true;
}
function sees(x, z) { // could any part of him, standing there, be on your screen? When in doubt, yes
  const dx = x - me.x, dz = z - me.z, s = Math.sin(me.yaw), c = Math.cos(me.yaw), sp = Math.sin(me.pitch), cp = Math.cos(me.pitch), ahead = -dx * s - dz * c, side = Math.abs(dx * c - dz * s), far = Math.hypot(dx, dz) || 1;
  const on = [0, .5, 1, 1.5, 2.1].some(y => { const d = ahead * cp + (y - eye) * sp; return d > -.3 && Math.abs((y - eye) * cp - ahead * sp) < d * .58 + .3 && side < d * .58 * innerWidth / innerHeight + .6; });
  return on && [0, -.45, .45].some(o => inSight(x - dz / far * o, z + dx / far * o));
}

function comes() { // out of sight, somewhere you have already been
  dread = 1; tailorMan(); if (!man.vao) return;
  let k = trail.length - 1; while (k >= 0 && (Math.hypot(trail[k][0] - me.x, trail[k][1] - me.z) < 11 || sees(...trail[k]))) k--;
  if (k < 0 || Math.hypot(trail[k][0] - me.x, trail[k][1] - me.z) > 26) return;
  const name = myName || 'you', drone = audio.createGain(), low = audio.createBiquadFilter(); low.frequency.value = 150; drone.gain.value = 0; low.connect(drone).connect(audio.destination);
  const hums = [41, 43.6, 87.5].map(f => { const o = audio.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; o.connect(low); o.start(); return o; });
  him = { ...figure(name), at: true, x: trail[k][0], z: trail[k][1], path: trail.slice(k + 1), size: 1.15, slim: .84, long: 1.3, regs: [true, true], cut: [0, 0], odd: 0, drone, hums, age: 0, trod: 0, stare: 0, nerve: 3, knock: 0, got: 0, tear: 1.2,
    dye: new Float32Array([.005, .005, .006, .55, .56, .55, .004, .004, .005, .5, .49, .46, 0, 0, 0, .004, .004, .004]) };
  stride(him, him.x, him.z, 1, 0); lightsOut(.5); hush();
}
function goes(next = later()) {
  dread = next; if (!him) return;
  const { tag, drone, hums } = him; him = null; tag.free(); drone.gain.setTargetAtTime(0, audio.currentTime, .2); hums.forEach(o => o.stop(audio.currentTime + 1.5)); hush();
}
function lightsOut(secs) { blackout = secs; thud(110, .4, .9); thud(2100, .04, .35); }

function haunt(dt, now) {
  const last = trail.at(-1);
  if (!last || Math.hypot(me.x - last[0], me.z - last[1]) > .4) { const p = [me.x, me.z]; trail.push(p); him?.path.push(p); if (trail.length > 150) trail.shift(); }
  if (blackout > 0 && (blackout -= dt) <= 0) thud(1900, .04, .3);
  if (!him) { if (!liftHere() && (dread -= dt) < 0) comes(); return; }
  if (him.got) return seize(dt, now);
  if (ride) return; // the doors are shut and you are leaving

  const far = Math.hypot(him.x - me.x, him.z - me.z), seen = sees(him.x, him.z), free = !seen || (blackout > .1 && blackout < .65), ox = him.x, oz = him.z;
  him.age += dt; him.drone.gain.setTargetAtTime(Math.min(.3, 1.1 / (far + 1.5)), audio.currentTime, .3);
  if (!seen && (him.age > 80 || far > 34)) return goes();
  if (seen && far < 24 && !him.met) {
    him.met = true; [[58, .3], [61.6, .3], [1244, .022], [1319, .022]].forEach(([f, g]) => tone(f, 3.5, g, 0, 'sawtooth'));
    if (!told) { told = true; say('He is not on the staff list. He only moves when you are not looking.', 6); }
  }
  if (seen && (him.stare += dt) > him.nerve) { him.stare = 0; him.nerve = 4 + Math.random() * 4; lightsOut(.8); } // nobody can look for ever
  if (far < .55 || (free && far < 1.05 && inSight(him.x, him.z))) { // caught
    him.got = .001; closeTerminal(); seat = null; keys.clear(); thud(900, 1.3, .9, 2, 'bandpass'); thud(70, 1, 1);
    [[196, 'sawtooth'], [208, 'sawtooth'], [831, 'square'], [880, 'sawtooth'], [1397, 'square']].forEach(([f, type]) => tone(f, 1.5, .2, 0, type)); return;
  }
  if (!free) return; // as still as furniture, in the middle of a step

  for (let k = him.path.length - 1; k > 0; k--) if (Math.hypot(him.path[k][0] - him.x, him.path[k][1] - him.z) < .6) { him.path.splice(0, k); break; } // where you crossed your own path, he need not go round
  let go = (blackout > 0 ? 5 : far > 12 ? 4 : 3) * dt; // you walk at 2.5 and hurry at 4.8
  while (go > 0) {
    const direct = !him.path.length || (far < 2 && inSight(him.x, him.z)), [tx, tz] = direct ? [me.x, me.z] : him.path[0], d = Math.hypot(tx - him.x, tz - him.z); if (d < .01) { if (direct) break; him.path.shift(); continue; }
    const ux = (tx - him.x) / d, uz = (tz - him.z) / d, px = him.x + ux * .45, pz = him.z + uz * .45;
    const shut = solidsNear(px, pz).find(([b, c, i]) => i && px > b.x0 + c.ox - .12 && px < b.x1 + c.ox + .12 && pz > b.z0 + c.oz - .12 && pz < b.z1 + c.oz + .12)?.[2];
    if (shut) { // he knocks three times, and then he does not need to
      const was = him.knock; him.knock += dt; for (const t of [.4, 1, 1.6]) if (was % 5 < t && him.knock % 5 >= t) thud(190, .25, 1.6, 2, 'lowpass', from(him.x, him.z));
      if (him.knock > 2.6 && shut.t === 'door' && !shut.open) { shut.open = true; doorState.set(shut.key, true); share('d:' + shut.key, 1); thud(300, .9, .25, 8, 'bandpass', from(him.x, him.z)); }
      break;
    }
    him.knock = 0; const step = Math.min(go, d); him.x += ux * step; him.z += uz * step; go -= step; if (step === d && !direct) him.path.shift();
  }
  const before = Math.floor(him.trod / .8); him.trod += Math.hypot(him.x - ox, him.z - oz);
  if (Math.floor(him.trod / .8) > before) { const at = from(him.x, him.z); thud(1300, .05, .5, 1, 'lowpass', at); thud(240, .13, .9, 1, 'lowpass', at); }
  face(him); stride(him, ox, oz, dt, now);
}
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
function face(p) { p.yaw = p.body + wrap(Math.atan2(p.x - me.x, p.z - me.z) - p.body); p.pitch = Math.atan2(eye - 1.9, Math.max(.5, Math.hypot(p.x - me.x, p.z - me.z))); }

function seize(dt, now) {
  const t = him.got += dt, dx = him.x - me.x, dz = him.z - me.z, d = Math.hypot(dx, dz) || 1, soft = Math.min(1, dt * 14);
  if (t < 1.2) { // every light but his own goes out, and he leans in
    const near = .78 - .26 * Math.min(1, t) ** 2; blackout = .2; him.x = me.x + dx / d * near; him.z = me.z + dz / d * near; face(him); him.body = him.yaw; him.grab = Math.min(1, t * 5);
    me.yaw += wrap(Math.atan2(-dx, -dz) - me.yaw) * soft; me.pitch += (.42 - me.pitch) * soft; if (!calm.matches) him.tear = 1.2 + .35 * t * t;
    stride(him, him.x, him.z, dt, now);
  } else if (t < 2.8) { canvas.style.filter = 'brightness(0)'; him.drone.gain.setTargetAtTime(0, audio.currentTime, .1); }
  else { goes(); toLift([0, .2, 0]); me.pitch = -.2; eye = .4; canvas.style.filter = ''; say(WOKEN[Math.floor(Math.random() * WOKEN.length)], 6); }
}
