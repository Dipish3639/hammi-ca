// The other people here: one tailored man, modelled in code around his own feet, facing -z, arms a little out.
// Every corner follows one or two of his 15 joints, so he can walk, sit, look round and hold things.
function tailor(Gen) {
  const m = Gen.mesher(() => [0, 0, 0]), { sin, cos, abs, min, max, pow, hypot, PI, exp } = Math;
  const SUIT = 16, SLEEVES = 22, SHIRT = 17, TIE = 18, SKIN = 19, HAIR = 20, SHOE = 21;
  const ease = (a, b, x) => { x = max(0, min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
  const hump = (c, w, x) => exp(-(((x - c) / w) ** 2));
  const spline = (rows, t) => { // smooth curve through the rows of a table; t from 0 to 1
    const k = t * (rows.length - 1), i = min(rows.length - 2, Math.floor(k)), f = k - i, [a, b, c, d] = [rows[max(0, i - 1)], rows[i], rows[i + 1], rows[min(rows.length - 1, i + 2)]];
    return b.map((_, n) => b[n] + .5 * f * (c[n] - a[n] + f * (2 * a[n] - 5 * b[n] + 4 * c[n] - d[n] + f * (3 * (b[n] - c[n]) + d[n] - a[n]))));
  };
  const at = (rows, y) => { let lo = 0, hi = 1; for (let i = 0; i < 22; i++) { const q = (lo + hi) / 2; spline(rows, q)[0] < y ? lo = q : hi = q; } return spline(rows, lo); };
  // a surface from pos(u, v), v upwards and u running so that it faces out; shade(p, n) bakes in folds and corners; bone(p) says which joints it follows
  function cloth(nu, nv, pos, mat, bone, shade = () => 1, part = 0, loop = true) {
    const P = []; for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) P.push(pos(i / nu, j / nv));
    const g = (i, j) => P[max(0, min(nv, j)) * (nu + 1) + (loop ? (i + nu) % nu : max(0, min(nu, i)))];
    const normal = (i, j) => {
      const a = g(i - 1, j), b = g(i + 1, j), c = g(i, j - 1), d = g(i, j + 1), u = b.map((x, k) => x - a[k]), v = d.map((x, k) => x - c[k]);
      const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = hypot(...n); return l > 1e-10 ? n.map(x => x / l) : [0, j ? 1 : -1, 0];
    };
    const full = (i, j) => { const p = P[j * (nu + 1) + i]; return [...p.slice(0, 3), ...normal(i, j)]; };
    m.grid(nu, nv, full, (i, j) => { const q = full(i, j), s = shade(q, q.slice(3)); return (Array.isArray(s) ? s : [s, s, s]).map(x => 255 * max(0, min(1, x))); }, mat, part, (i, j) => { const [a, b, w] = bone(full(i, j)); return [a / 8, b / 8, w]; });
  }
  const squircle = (a, front, back, p, f) => { const s = sin(f), c = cos(f); return [a * Math.sign(s) * pow(abs(s), 2 / p), (c > 0 ? -front : back) * pow(abs(c), 2 / p)]; };
  const turn = u => PI - u * 2 * PI; // 0 at the front, the seam at the back
  const tube = (rows, warp = p => p) => (u, v) => { const [y, x, z, a, f, b, p] = spline(rows, v), [dx, dz] = squircle(a, f, b, p, turn(u)); return warp([x + dx, y, z + dz], turn(u), v); };

  // ---------- jacket ----------
  // height, middle x and z, half width, depth to the front and back, squareness
  const JACKET = [[.825, 0, .004, .12, .07, .08, 2.2], [.806, 0, .004, .187, .122, .132, 2.3], [.85, 0, .004, .189, .123, .139, 2.3], [.92, 0, .004, .186, .122, .14, 2.3], [1, 0, .003, .177, .12, .122, 2.35], [1.08, 0, .002, .168, .118, .106, 2.4],
    [1.16, 0, 0, .172, .121, .106, 2.45], [1.24, 0, 0, .183, .126, .114, 2.5], [1.32, 0, 0, .193, .126, .12, 2.5], [1.38, 0, .002, .199, .119, .12, 2.45], [1.415, 0, .005, .203, .109, .113, 2.35], [1.44, 0, .008, .199, .095, .1, 2.2], [1.46, 0, .011, .166, .083, .089, 2.1], [1.48, 0, .0135, .118, .075, .079, 2], [1.5, 0, .015, .084, .069, .071, 2]];
  const opening = y => .071 * pow(ease(1.15, 1.56, y) * 1.02, .8); // half width of the V the shirt shows in
  const collarTilt = (p, f) => { p[1] -= .017 * cos(f) * ease(1.43, 1.5, p[1]); return p; };
  const pull = (x, y) => .0022 * sin(abs(x) * 46 - (y - 1.13) * 60) * hump(1.13, .1, y) * ease(.02, .08, abs(x)); // creases running to the button
  const torsoBone = ([x, y]) => y < .95 ? [0, x > 0 ? 9 : 12, .5 * ease(.95, .8, y) * ease(.01, .07, abs(x))] : y < 1.3 ? [0, 1, ease(.99, 1.2, y)] : [1, x > 0 ? 3 : 6, .3 * ease(.13, .2, abs(x)) * ease(1.32, 1.42, y)];
  const under = ([x, y]) => 1 - .5 * hump(.2, .035, abs(x)) * ease(1.4, 1.28, y) * ease(.84, .95, y); // where the arm hangs against it
  cloth(88, 64, tube(JACKET, (p, f) => { if (cos(f) > 0) p[2] -= pull(p[0], p[1]) - .009 * ease(opening(p[1]) + .006, opening(p[1]) - .012, abs(p[0])) * ease(1.16, 1.24, p[1]); else p[2] -= .004 * hump(0, .012, p[0]) * ease(1.35, 1.2, p[1]); return collarTilt(p, f); }), SUIT, torsoBone, p => under(p) * (.55 + .45 * ease(.8, .85, p[1])) * (p[2] > 0 ? 1 - .35 * hump(0, .0035, p[0]) * ease(1.46, 1.4, p[1]) : 1));
  const chest = (x, y) => { const [, , z, a, f, , p] = at(JACKET, y); return z - f * pow(max(0, 1 - pow(min(1, abs(x) / a), p)), 1 / p) - pull(x, y); };
  // a piece lying on the front: (u, v) -> [x, y, height above the cloth]
  const sewn = (nu, nv, f, mat, shade, side = 1) => cloth(nu, nv, (i, v) => { const [x, y, h] = f(side > 0 ? 1 - i : i, v); const p = [x * side, y, chest(x, min(1.492, y)) - h]; return y > 1.43 ? collarTilt(p, abs(x) / .085) : p; }, mat, torsoBone, shade, 0, false);
  sewn(12, 26, (u, v) => { const y = 1.15 + v * .345, x = (u * 2 - 1) * (opening(y) + .006); return [x, y, -.004]; }, SHIRT, ([x, y]) => 1 - .5 * ease(opening(y) * .55, opening(y), abs(x)) - .3 * hump(.036, .012, abs(x)));
  const blade = y => .017 + .02 * ease(1.46, 1.16, y); // the tie
  sewn(10, 26, (u, v) => { const y = 1.145 + v * .318, s = u * 2 - 1; return [s * min(blade(y), opening(y) + .002), y, .0015 + .0065 * (1 - s * s) * (1 - .4 * hump(0, .3, s) * ease(1.4, 1.46, y))]; }, TIE, ([x, y]) => (1 - .4 * ease(1.2, 1.15, y)) * (1 - .3 * ease(1.42, 1.46, y)));
  cloth(16, 10, tube([[1.446, 0, -.073, .006, .004, .004, 2], [1.45, 0, -.073, .0125, .011, .006, 2.4], [1.468, 0, -.071, .0165, .0145, .006, 2.6], [1.484, 0, -.068, .0195, .0135, .006, 2.6], [1.489, 0, -.065, .014, .006, .004, 2]]), TIE, torsoBone, p => .75 + .25 * ease(1.45, 1.47, p[1]));
  for (const s of [1, -1]) {
    const raised = u => .0015 + .0065 * ease(0, .12, u) - .009 * ease(.93, 1, u); // rolls over at the inner edge, tucks under at the outer
    const shadow = () => .5; // a hair wider than the piece above it, and dark: the line it casts on the cloth
    sewn(4, 26, (u, v) => { const y = 1.133 + v * .266, outer = .0138 + .112 * pow(v, .82) + .006 * sin(v * PI); return [opening(y) + (outer - opening(y)) * u, y - .001 + .016 * u * v, .0012]; }, SUIT, shadow, s);
    sewn(4, 8, (u, v) => { const y = 1.4095 + v * .075, outer = .1098 - .022 * v; return [opening(y) + (outer - opening(y)) * u, y - .006 * u * (1 - v), .0022]; }, SUIT, shadow, s);
    sewn(8, 2, (u, v) => [.0675 + u * .099, .9495 + v * .012 + u * .008, .001], SUIT, shadow, s);
    sewn(10, 26, (u, v) => { const y = 1.135 + v * .262, inner = opening(y) - .004, outer = .012 + .112 * pow(v, .82) + .006 * sin(v * PI); return [inner + (outer - inner) * u, y + .016 * u * v, raised(u)]; }, SUIT, () => 1, s); // lapel
    sewn(8, 10, (u, v) => { const y = 1.412 + v * .075, inner = opening(y) - .004, outer = .108 - .022 * v; return [inner + (outer - inner) * u, y - .006 * u * (1 - v), raised(u) + .0015]; }, SUIT, p => .96, s); // collar, with the notch between
    sewn(12, 5, (u, v) => [.068 + u * .098, .952 + v * .05 + u * .008, .0055 * ease(1, .75, v) * ease(0, .06, u) * ease(1, .94, u) - .001], SUIT, (p) => 1 - .45 * ease(.985, 1.003, p[1]), s); // pocket flap
  }
  sewn(8, 3, (u, v) => [.075 + u * .07, 1.275 + v * .02 + u * .012, .004 * ease(0, .1, u) * ease(1, .9, u)], SUIT, () => .9, -1); // breast pocket and its square
  sewn(8, 3, (u, v) => [.082 + u * .052, 1.293 + v * (.014 + .008 * sin(u * 9)) + u * .01, .003], SHIRT, () => .95, -1);
  sewn(2, 30, (u, v) => { const y = .806 + v * .335; return [.002 - .032 * pow(ease(.96, .8, y), 1.5) + (u - .5) * .0035, y, .0012]; }, SUIT, () => .28); // where it closes
  for (const y of [1.128, 1.02]) sewn(10, 6, (u, v) => { const a = u * 2 * PI, r = .0085 * v; return [.012 + r * cos(a), y + r * sin(a) * -1, .0015 + .0035 * ease(1, .8, v)]; }, SHOE, ([x, q]) => hypot(abs(x - .012) - .0022, q - y) < .0014 ? .3 : 1);

  // ---------- sleeves, hands ----------
  const SLEEVE = [[.9, .268, -.022, .02, .02, .02, 2], [.884, .271, -.024, .033, .039, .037, 2.1], [.92, .267, -.021, .035, .041, .04, 2.1], [1, .258, -.013, .04, .046, .046, 2.1], [1.08, .248, -.005, .044, .05, .05, 2.1], [1.15, .239, 0, .047, .053, .054, 2.1], [1.22, .23, .003, .05, .058, .059, 2.1], [1.3, .218, .005, .054, .064, .065, 2.1], [1.37, .207, .006, .056, .067, .069, 2.1], [1.41, .199, .006, .051, .062, .065, 2.1], [1.434, .19, .007, .039, .05, .053, 2], [1.4445, .182, .008, .016, .022, .024, 2]];
  const PALM = [[.782, .277, -.034, .009, .03, .03, 2.2], [.79, .277, -.034, .0135, .04, .037, 2.4], [.815, .277, -.034, .0155, .043, .038, 2.4], [.845, .276, -.031, .017, .037, .035, 2.3], [.87, .274, -.027, .0185, .029, .029, 2.1], [.9, .271, -.024, .02, .028, .028, 2]];
  for (const s of [1, -1]) {
    const A = s > 0 ? 3 : 6, flip = f => s > 0 ? f : (u, v) => { const p = f(1 - u, v); p[0] = -p[0]; return p; };
    const armBone = ([x, y]) => y > 1.27 ? [1, A, .45 + .55 * ease(1.45, 1.36, y)] : y > .93 ? [A, A + 1, ease(1.21, 1.09, y)] : [A + 1, A + 2, ease(.9, .862, y)];
    const inner = p => 1 - .4 * ease(.0, -.05, abs(p[0]) - at(SLEEVE, max(.885, min(1.43, p[1])))[1]) * ease(.9, 1.1, p[1]);
    cloth(30, 56, flip(tube(SLEEVE, (p, f) => { const w = .0032 * (hump(1.15, .07, p[1]) * sin(p[1] * 170 + f * 2) + .8 * hump(.93, .04, p[1]) * sin(p[1] * 210 - f) + .5 * hump(1.36, .05, p[1]) * sin(p[1] * 120 + f * 3)); p[0] += sin(f) * w; p[2] -= cos(f) * w; return p; })), SLEEVES, armBone, p => inner(p) * (.6 + .4 * ease(.884, .9, p[1])));
    cloth(22, 4, flip(tube([[.885, .271, -.024, .02, .02, .02, 2], [.872, .2725, -.0255, .0285, .0345, .033, 2.1], [.888, .271, -.024, .0295, .0355, .034, 2.1], [.9, .27, -.023, .029, .035, .033, 2.1]])), SHIRT, armBone);
    cloth(20, 14, flip(tube(PALM)), SKIN, armBone, p => .78 + .22 * ease(.885, .85, p[1]));
    const finger = (y, z, len, r, lean, curl) => cloth(8, 9, flip((u, v) => { const t = 1 - v, q = r * pow(max(0, 1 - pow(max(0, (t - .86) / .14), 2)), .5) * (1 - .18 * t) * (1 + .07 * hump(.42, .06, t)), f = turn(u); return [.277 - curl * t * t + q * sin(f), y - len * t, z + lean * t - q * cos(f)]; }), SKIN, armBone, p => .8 + .2 * ease(y, y - .02, p[1]));
    finger(.79, -.063, .072, .0088, -.004, .018); finger(.788, -.043, .082, .0092, -.002, .02); finger(.788, -.022, .077, .0088, .002, .022); finger(.792, -.003, .06, .0078, .006, .022);
    finger(.852, -.056, .068, .0105, -.026, .012); // thumb
  }

  // ---------- trousers, shoes ----------
  const legBone = s => ([x, y]) => y > .7 ? [0, s, .25 + .75 * ease(.97, .83, y)] : y > .3 ? [s, s + 1, ease(.56, .44, y)] : [s + 1, s + 2, .35 * ease(.14, .05, y)];
  cloth(40, 10, tube([[.72, 0, .004, .05, .06, .06, 2], [.76, 0, .004, .13, .095, .105, 2.2], [.84, 0, .004, .168, .108, .12, 2.3], [.92, 0, .004, .166, .108, .118, 2.3], [.98, 0, .004, .15, .1, .1, 2.3]]), SUIT, ([x, y]) => [0, x > 0 ? 9 : 12, .5 * ease(.95, .76, y) * ease(0, .06, abs(x))], () => .45);
  const LEG = [[.07, .098, .004, .04, .045, .045, 2], [.052, .098, .003, .055, .07, .063, 2.1], [.09, .098, .004, .056, .069, .064, 2.1], [.16, .098, .006, .056, .066, .066, 2.1], [.28, .097, .009, .059, .066, .071, 2.1], [.4, .096, .007, .063, .069, .072, 2.1], [.5, .095, .002, .066, .073, .07, 2.1], [.6, .094, .001, .071, .079, .077, 2.1], [.7, .092, .001, .08, .088, .089, 2.1], [.8, .09, .002, .09, .097, .103, 2.15], [.9, .088, .003, .094, .102, .113, 2.2]];
  for (const s of [1, -1]) {
    const flip = f => s > 0 ? f : (u, v) => { const p = f(1 - u, v); p[0] = -p[0]; return p; };
    cloth(40, 60, flip(tube(LEG, (p, f) => {
      const y = p[1], press = .0065 * (hump(0, .13, f) + hump(PI, .13, abs(f))) * ease(.06, .12, y) * ease(.86, .7, y), w = .0034 * (hump(.5, .07, y) * sin(y * 130 + f * 2) * (f * f > 2 ? 1.3 : .6) + 1.2 * hump(.11, .045, y) * sin(y * 150 + abs(f) * 1.6) + .7 * hump(.76, .06, y) * sin(y * 95 + f * 2));
      p[0] += sin(f) * w; p[2] -= cos(f) * (w + press); if (y < .09) p[1] += .016 * cos(f) * ease(.09, .05, y); return p; })), SUIT, legBone(s > 0 ? 9 : 12), p => (1 - .5 * ease(.03, -.005, abs(p[0]) - .045) * ease(.3, .6, p[1])) * (.5 + .5 * ease(.045, .09, p[1])) * (1 - .5 * ease(.76, .84, p[1])));
    const foot = () => [(s > 0 ? 9 : 12) + 1, (s > 0 ? 9 : 12) + 2, 1], splay = (x, y, z) => [s * .1 + x + s * .12 * -z, y, z];
    const SHOEROWS = [[.087, .004, .03], [.083, .027, .07], [.06, .0345, .088], [.02, .0345, .096], [-.03, .037, .09], [-.08, .044, .068], [-.12, .0465, .055], [-.155, .043, .048], [-.185, .031, .037], [-.199, .015, .027], [-.203, .003, .02]]; // along the foot: z, half width, height
    cloth(26, 34, (u, v) => { const [z, w, h] = spline(SHOEROWS, v), a = 1.5 * PI - u * 2 * PI, q = sin(a); return splay(w * Math.sign(cos(a)) * pow(abs(cos(a)), .8), q > 0 ? .016 + (h - .016) * pow(q, .85) : .016, z); }, SHOE, foot, p => (.75 + .25 * ease(.016, .03, p[1])) * (1 - .45 * hump(-.112, .004, p[2]))); // with a toe cap seam
    cloth(26, 34, (u, v) => { const [z, w] = spline(SHOEROWS, v), a = 1.5 * PI - u * 2 * PI, q = sin(a); return splay((w + .0035) * Math.sign(cos(a)) * pow(abs(cos(a)), .5), q > 0 ? .017 : z > .02 ? 0 : .0055, z * 1.015); }, SHOE, foot, () => .42); // sole and heel
  }

  // ---------- neck, collar, head ----------
  const neckBone = ([, y]) => [1, 2, ease(1.485, 1.555, y)];
  cloth(28, 10, tube([[1.44, 0, .012, .06, .056, .06, 2], [1.49, 0, .012, .0585, .0555, .058, 2], [1.54, 0, .012, .056, .053, .057, 2], [1.59, 0, .012, .058, .05, .062, 2], [1.63, 0, .014, .058, .04, .066, 2]]), SKIN, neckBone, p => .5 + .4 * ease(1.58, 1.52, p[1]) * ease(1.47, 1.51, p[1]));
  cloth(40, 6, (u, v) => { const f = turn(u), t = v * (.45 + .55 * ease(.04, .34, abs(f))), r = .0775 - .0125 * t - .004 * ease(.8, 1, v); return [r * sin(f), 1.47 + .046 * t - .017 * cos(f), .013 - r * cos(f) * 1.0]; }, SHIRT, torsoBone, p => .82 + .18 * ease(1.46, 1.49, p[1]));
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], ball = (p, c, r) => hypot(...sub(p, c)) - r;
  const egg = (p, c, r) => { const q = sub(p, c), k0 = hypot(q[0] / r[0], q[1] / r[1], q[2] / r[2]), k1 = hypot(q[0] / r[0] ** 2, q[1] / r[1] ** 2, q[2] / r[2] ** 2); return k0 * (k0 - 1) / (k1 || 1); };
  const rod = (p, a, b, r0, r1) => { const d = sub(b, a), q = sub(p, a), t = max(0, min(1, (q[0] * d[0] + q[1] * d[1] + q[2] * d[2]) / (d[0] ** 2 + d[1] ** 2 + d[2] ** 2))); return hypot(q[0] - d[0] * t, q[1] - d[1] * t, q[2] - d[2] * t) - r0 - (r1 - r0) * t; };
  const blend = (a, b, k) => { const h = max(k - abs(a - b), 0) / k; return min(a, b) - h * h * k / 4; }, carve = (a, b, k) => -blend(-a, b, k);
  function skull([x, y, z]) { // distance to his face
    const p = [abs(x), y, z];
    let d = blend(egg(p, [0, 1.7, .016], [.0755, .087, .096]), egg(p, [0, 1.64, -.034], [.0605, .085, .06]), .04);
    d = blend(d, egg(p, [0, 1.59, -.03], [.0535, .038, .052]), .035); d = blend(d, ball(p, [.008, 1.5655, -.071], .0165), .028); d = blend(d, ball(p, [.044, 1.64, -.058], .019), .03);
    d = blend(d, rod(p, [.014, 1.684, -.087], [.044, 1.682, -.07], .0085, .007), .018); d = carve(d, ball(p, [.031, 1.664, -.1135], .0185), .016); d = blend(d, ball(p, [.0305, 1.664, -.0795], .0128), .003);
    d = blend(d, rod(p, [0, 1.676, -.092], [0, 1.632, -.1115], .0055, .0085), .012); d = blend(d, ball(p, [.0105, 1.628, -.1], .0065), .007);
    d = blend(d, egg(p, [0, 1.6035, -.0905], [.023, .0052, .0085]), .007); return blend(d, egg(p, [0, 1.593, -.089], [.019, .0062, .009]), .006);
  }
  const C = [0, 1.66, -.006], ray = (u, v) => { const f = turn(u), t = v * PI, f2 = f - .35 * sin(f); return [sin(t) * sin(f2), -cos(t), -sin(t) * cos(f2)]; }; // closer together at the front, where the face is
  const reach = d => { let lo = .02, hi = .16; for (let i = 0; i < 16; i++) { const q = (lo + hi) / 2; skull([C[0] + d[0] * q, C[1] + d[1] * q, C[2] + d[2] * q]) < 0 ? lo = q : hi = q; } return lo; };
  const NU = 76, NV = 58, R = new Map(), radius = (u, v) => { const k = Math.round(u * NU) * 100 + Math.round(v * NV); if (!R.has(k)) R.set(k, reach(ray(u, v))); return R.get(k); };
  const out = (u, v, more) => { const d = ray(u, v), r = radius(u, v) + more(d, u); return [C[0] + d[0] * r, C[1] + d[1] * r, C[2] + d[2] * r]; };
  const headBone = () => [1, 2, 1];
  cloth(NU, NV, (u, v) => out(u, v, () => 0), SKIN, headBone, ([x, y, z]) => {
    const q = abs(x), front = ease(-.04, -.06, z), eye = hump(0, .0105, q - .0305) * hump(1.664, .0052, y) * front, brow = hump(1.6855 - .002 * ease(.03, .045, q), .0042, y) * ease(.01, .016, q) * ease(.053, .045, q) * front, lip = hump(1.5985, .0075, y) * ease(.026, .018, q) * front, beard = ease(1.625, 1.6, y) * ease(.02, -.02, z) * .16;
    const ao = (1 - .35 * hump(.031, .017, q) * hump(1.666, .013, y) * front) * (1 - .5 * ease(1.58, 1.545, y)), k = ao * (1 - .8 * brow) * (1 - beard);
    return [k * (1 - .75 * eye) * (1 - .12 * lip), k * (1 - .75 * eye) * (1 - .34 * lip), k * (1 - .72 * eye) * (1 - .3 * lip)]; });
  const hairline = z => z < -.03 ? 1.742 - .08 * ease(-.062, -.036, z) : 1.662 - .07 * ease(.03, .085, z);
  const styles = [ // how far each kind of hair stands off the head; all of it is tucked under the skin where none grows
    (p, top) => .007 + top * (.017 + .01 * ease(.05, -.05, p[0]) - .012 * hump(.032, .006, p[0])) + .0016 * sin(p[0] * 330 + p[2] * 60) * top,
    (p, top) => .006 + top * .009 + .0013 * sin(p[0] * 420) * top,
    (p, top) => .0055 - .02 * ease(1.705, 1.728, p[1] - .12 * max(0, p[2])),
  ];
  styles.forEach((thick, k) => cloth(NU, NV, (u, v) => out(u, v, d => { const r = radius(u, v), p = [d[0] * r, C[1] + d[1] * r, C[2] + d[2] * r], on = ease(-.004, .012, p[1] - hairline(p[2])); return -.005 + on * (.005 + thick(p, ease(1.715, 1.765, p[1]))); }), HAIR, headBone, p => .7 + .3 * ease(1.64, 1.74, p[1]), k + 1));
  for (const s of [1, -1]) cloth(14, 12, (u, v) => { // ears
    const f = turn(u), t = v * PI, lobe = 1 - .25 * ease(.5, 0, v), x = sin(t) * sin(f), z = -sin(t) * cos(f), dish = .0035 * hump(0, .5, z) * hump(.05, .5, -cos(t)) * (x * s > 0 ? 1 : 0);
    return [s * (.0765 + .012 * max(0, z)) + x * .0075 - s * dish, 1.654 - cos(t) * .031, .013 + z * .0175 * lobe]; }, SKIN, headBone, p => .72 + .28 * ease(.0765, .083, abs(p[0])));
  return m.pack();
}

// ---------- moving him ----------
// each joint where it sits on the standing man, and the one it hangs from
const JOINTS = [[0, .96, 0, -1], [0, 1.08, 0, 0], [0, 1.54, .012, 1], [.19, 1.425, .006, 1], [.239, 1.15, 0, 3], [.272, .875, -.025, 4], [-.19, 1.425, .006, 1], [-.239, 1.15, 0, 6], [-.272, .875, -.025, 7],
  [.09, .92, 0, 0], [.095, .5, .002, 9], [.1, .085, .01, 10], [-.09, .92, 0, 0], [-.095, .5, .002, 12], [-.1, .085, .01, 13]];
const HAND = [.262, .79, -.06]; // what his right hand closes on
function bend(angles, out, long = 1) { // angles: [about x, y, z] for each joint; returns where his right hand ended up. out: 15 matrices. long: how much too long his arms are
  const M = [], put = (k, [x, y, z]) => { const m = M[k]; return [0, 1, 2].map(r => m[r] * x + m[3 + r] * y + m[6 + r] * z + m[9 + r]); }; let low = 9;
  JOINTS.forEach(([x, y, z, up], k) => {
    const [a, b, c] = angles[k] || [0, 0, 0], ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b), cc = Math.cos(c), sc = Math.sin(c);
    const r = [cb * cc + sb * sa * sc, ca * sc, -sb * cc + cb * sa * sc, -cb * sc + sb * sa * cc, ca * cc, sb * sc + cb * sa * cc, sb * ca, -sa, cb * ca]; if (k === 3 || k === 6) for (const i of [3, 4, 5]) r[i] *= long;
    const p = M[up], joint = p ? put(up, [x, y, z]) : [x, y, z];
    const m = p ? [0, 3, 6].flatMap(i => [0, 1, 2].map(j => p[j] * r[i] + p[3 + j] * r[i + 1] + p[6 + j] * r[i + 2])) : r;
    M[k] = [...m, ...[0, 1, 2].map(j => joint[j] - m[j] * x - m[3 + j] * y - m[6 + j] * z)];
    if (k === 11 || k === 14) low = Math.min(low, joint[1] - y);
  });
  M.forEach((m, k) => out.set([m[0], m[1], m[2], 0, m[3], m[4], m[5], 0, m[6], m[7], m[8], 0, m[9], m[10] - low, m[11], 1], k * 16)); // whichever foot is lower stands on the floor
  const h = put(5, HAND); h[1] -= low; return h;
}
