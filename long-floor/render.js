// WebGL2 renderer. Each frame: the world mirrored in the floor, the world itself, contact shadows, glow, then film-style colour.
function makeRenderer(canvas) {
  const gl = canvas.getContext('webgl2', { antialias: false, powerPreference: 'high-performance' });
  if (!gl) return null;
  const HDR = gl.getExtension('EXT_color_buffer_float') ? gl.RGBA16F : gl.RGBA8;

  function program(vs, fs) {
    const p = gl.createProgram();
    for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) {
      const s = gl.createShader(type); gl.shaderSource(s, '#version 300 es\nprecision highp float; precision highp int;\n' + src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
      gl.attachShader(p, s);
    }
    gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    const u = {}; for (let i = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS) - 1; i >= 0; i--) { const n = gl.getActiveUniform(p, i).name; u[n.replace('[0]', '')] = gl.getUniformLocation(p, n); }
    return { p, u };
  }

  const CORNERS = `
layout(location=0) in vec3 p; layout(location=1) in vec4 nr; layout(location=2) in vec4 cm; layout(location=3) in vec3 li;
uniform mat4 vp, bones[15]; uniform mat3 rot; uniform vec3 off, tint, dye[6]; uniform float eye, mir, dyn, man, lv[13];
out vec3 P, L, N, B, C, G; out float Y, On; flat out int m;
void main() {
  vec3 q = p, k = nr.xyz;
  if (man > 0.) { mat4 b = bones[int(li.x * 32. + .5)] * (1. - li.z * 4.) + bones[int(li.y * 32. + .5)] * li.z * 4.; q = (b * vec4(p, 1.)).xyz; k = mat3(b) * k; } // people: light holds the two joints to follow
  L = p; B = nr.xyz; P = rot * q + off; N = normalize(rot * k); Y = P.y + eye; C = pow(cm.rgb, vec3(2.2)); m = int(cm.a * 255. + .5);
  float on = lv[int(nr.w * 127. + .5)];
  On = on; G = li * 4.; if (man > 0.) { G = vec3(1. + .24 * dot(N, vec3(.8, 0., .6))); C *= dye[m == 22 ? 0 : m - 16]; }
  if (m == 13) G.z *= 1.; else if (m == 14) G.z *= on; else if (m < 23) G *= on; // 23 and up: not light but facts about the room
  if (dyn > 0. && m != 5) G *= tint * (.78 + .3 * N.y);
  if (mir < 0.) { P.y = -P.y - 2. * eye; N.y = -N.y; }
  gl_Position = vp * vec4(P, 1.);
}`;
  const NOISE = `
uniform vec3 beam, mist; // beam: which way the torch points (0: none); mist: what far away fades to
float h1(vec2 p) { vec3 q = fract(p.xyx * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float ns(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h1(i), h1(i + vec2(1, 0)), f.x), mix(h1(i + vec2(0, 1)), h1(i + 1.), f.x), f.y); }
float fbm(vec2 p) { return ns(p) * .55 + ns(p * 2.1 + 7.) * .3 + ns(p * 4.3 + 3.) * .15; }
float lampAt(vec3 e, vec3 k, float q) { return dot(beam, beam) > 0. ? smoothstep(.8, .97, dot(e, beam)) * max(.12, -dot(e, k)) * 2.6 / (1. + q * q * .07) : 0.; } // the torch
`;
  const world = program(CORNERS, `
in vec3 P, L, N, B, C, G; in float Y, On; flat in int m;
uniform vec4 feet[8]; uniform vec2 cut; // where people stand (x, z, strength); pinstripe and tie stripe
uniform float t, mir, eye; uniform vec2 res; uniform sampler2D refl, prints;
out vec4 o;
${NOISE}vec3 bump(vec3 n, float h, float k) { // tilt the normal by a height map, using screen derivatives
  vec3 a = dFdx(P), b = dFdy(P), r1 = cross(b, n), r2 = cross(n, a); float d = dot(a, r1);
  return normalize(abs(d) * n - k * sign(d) * (dFdx(h) * r1 + dFdy(h) * r2) + n * 1e-9);
}
float line(float x, float w) { float e = fwidth(x) + 1e-5, d = abs(fract(x - .5) - .5); return (1. - smoothstep(w, w + e, d)) * min(1., (w * 2. + .002) / e); }
vec3 around(vec3 r) { // what a shiny thing sees: rows of ceiling light, pale walls, a darker floor
  float k = (2.8 - clamp(Y, 0., 2.7)) / max(r.y, .06), z = L.z + r.z * k;
  float strip = smoothstep(.62, .3, abs(mod(z, 4.) - 1.)) * smoothstep(.05, .35, r.y);
  return mix(vec3(.16), vec3(.55), smoothstep(-.35, .25, r.y)) + vec3(2.6) * strip;
}




void main() {
  if (mir < 0. && Y < .025 && N.y < -.5) discard; // the mirror itself
  float d = length(P), near = exp(-d * .22); vec3 v = P / d, n = normalize(N), g = G, alb = C, add = vec3(0);
  if (!gl_FrontFacing && m == 11) n = -n;
  vec2 uv = abs(B.y) > .6 ? L.xz : abs(B.x) > abs(B.z) ? L.zy : L.xy;
  float gloss = 0., f0 = .04; vec3 up = normalize(vec3(.35, .85, .25)), n0 = n;

  if (m == 0) { float h = fbm(uv * 90.); n = bump(n, h, .0004 * near); gloss = .05; alb *= .985 + .03 * ns(uv * 1.3); }
  else if (m == 2) { // terrazzo: pale cement, stone chips, thin brass lines
    vec2 q = uv * 34., id = floor(q); float best = 9., sz = 0.; vec2 who = id;
    for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) { vec2 c = id + vec2(i, j), e = c + vec2(h1(c), h1(c + 71.)) - q; float w = dot(e, e); if (w < best) { best = w; who = c; } }
    sz = .05 + .2 * h1(who + 9.); float chip = smoothstep(sz, sz * .55, best), k = h1(who + 31.), fade = exp(-d * .13);
    vec3 stone = k < .4 ? vec3(.45, .42, .38) : k < .7 ? vec3(.24, .25, .26) : k < .88 ? vec3(.62, .47, .33) : vec3(.9);
    alb = mix(alb * .93, mix(alb, stone, chip * .75), fade);
    float brass = max(line(uv.x * .5, .0011), line(uv.y * .5, .0011)); alb = mix(alb, vec3(.5, .36, .16), brass);
    alb *= .97 + .05 * fbm(uv * .8);
  }
  else if (m == 3) { // carpet: looped pile in half-metre tiles
    vec2 w = uv * 130.; float h = ns(w) * .6 + ns(w * 2.3 + 5.) * .4; vec2 tl = floor(uv * 2.);
    float turn = mod(tl.x + tl.y, 2.), row = .5 + .5 * sin((turn > .5 ? uv.x : uv.y) * 520.);
    h = mix(.5, h * .7 + row * .3, exp(-d * .45));
    alb *= (.62 + .76 * h) * (.96 + .08 * turn) * (.9 + .2 * fbm(uv * 1.7)); n = bump(n, h, .004 * exp(-d * .5));
    alb += pow(1. - abs(dot(n0, v)), 4.) * C * .5; // light catching the pile
  }
  else if (m == 6) { float w = fbm(vec2(uv.x * 2.2, uv.y * 26.)), l = fbm(vec2(uv.x * 5., uv.y * 190.)); alb *= .62 + .5 * w + .28 * (l - .3) * (near * .7 + .3); gloss = .5; }
  else if (m == 7) { float l = ns(vec2(uv.x * 14., uv.y * 900.)); alb *= .55 + .12 * l * near; gloss = .9; f0 = .55; }
  else if (m == 8) { // ceiling tiles: T-bar grid and pinholes
    float k = max(line(uv.x, .007), line(uv.y, .007)), hole = step(.8, ns(uv * 150.)) * exp(-d * .4);
    alb *= (1. - .28 * k) * (1. - .4 * hole) * (.97 + .05 * h1(floor(uv)));
  }
  else if (m == 9) { gloss = .75; alb *= .98 + .03 * ns(uv * 40.); n = bump(n, fbm(uv * 260.), .00012 * near); }
  else if (m == 10) { float q = 1. / (1. + d * d * .5), h = sin(uv.x * 900.) * sin(uv.y * 900.) * .5 + .5; alb *= .86 + .28 * mix(.5, h * .6 + ns(uv * 300.) * .4, q); alb += pow(1. - abs(dot(n, v)), 3.) * C * .4; }
  else if (m == 11) { alb *= .8 + .4 * ns(L.xz * 30.); gloss = .25; g += max(0., dot(n, up)) * g * .25; }
  else if (m == 12) { float s = abs(N.y) > .5 ? .5 : ns(vec2(uv.x * 5., uv.y * 260.)); alb *= .84 + .28 * mix(.5, s, near) + .04 * ns(uv * 9.); }
  else if (m == 15) { float x = fract(uv.x * 12.), e = fwidth(uv.x * 12.), s = mix(smoothstep(.0, .1, x) * smoothstep(1., .9, x), .86, smoothstep(.12, .5, e)); alb *= (.6 + .5 * fbm(vec2(uv.x * 60., uv.y * 2.2))) * (.75 + .35 * h1(vec2(floor(uv.x * 12.), 4.))) * mix(.22, 1., s); gloss = .3 * s; }
  else if (m == 16 || m == 22) { // worsted wool: a fine twill, a soft bloom at the edges, perhaps a stripe
    float w = sin((uv.x + uv.y) * 2600.) * .5 + .5, q = exp(-d * 1.1); alb *= .9 + .2 * mix(.5, w * .5 + ns(uv * 900.) * .5, q) + .1 * (fbm(uv * 14.) - .5);
    alb += vec3(.09) * cut.x * line((m == 22 ? abs(L.x) + L.y * .149 : L.x) * 55., .022) * smoothstep(.85, .6, abs(B.x)); alb += (alb * .9 + .012) * pow(1. - abs(dot(n, v)), 3.); n = bump(n, fbm(uv * 420.), .00025 * q);
  }
  else if (m == 17) { alb *= .97 + .05 * mix(.5, ns(uv * 1100.), exp(-d)); }
  else if (m == 18) { float s = smoothstep(.42, .5, abs(fract((L.x + L.y) * 34.) - .5) * 1.1); alb = mix(alb, mix(alb * .35, vec3(.5, .45, .36), .35), s * cut.y); alb *= .9 + .2 * mix(.5, sin((uv.x - uv.y) * 3000.) * .5 + .5, exp(-d)); gloss = .22; }
  else if (m == 19) { alb *= .94 + .12 * fbm(uv * 60.); alb += C * vec3(.35, .12, .08) * pow(1. - abs(dot(n, v)), 2.); gloss = .12; }
  else if (m == 20) { float s = ns(vec2(L.x * 900., L.z * 60.)) * .6 + ns(vec2(L.x * 300., L.z * 25.)) * .4; alb *= .55 + .9 * s; gloss = .3 * s; }
  else if (m == 21) { gloss = .8; n = bump(n, fbm(uv * 300.), .0001 * near); }

  if (Y < .03 && m < 16 && n0.y > .5) for (int i = 0; i < 8; i++) g *= 1. - feet[i].z * smoothstep(.42, .04, length(P.xz - feet[i].xy)); // shadow under people
  // surface relief reads as slightly more or less light
  g *= clamp(1. + (dot(n, up) - dot(n0, up)) * 1.6, .4, 1.7);
  float torch = lampAt(normalize(vec3(P.x, Y - eye, P.z)), vec3(n.x, n.y * mir, n.z), d); g += torch * vec3(1., .94, .8);
  vec3 col = alb * g;
  float fres = pow(1. - clamp(-dot(n, v), 0., 1.), 5.), room = dot(g, vec3(.33));
  if (gloss > 0.) col += around(reflect(v, n)) * min(room, 1.3) * (m == 7 ? C * 1.1 : vec3(1)) * (f0 + (1. - f0) * fres) * gloss * .8;

  if (m == 2 && mir > 0.) {
    vec2 s = gl_FragCoord.xy / res + (vec2(ns(uv * 7.), ns(uv * 7. + 40.)) - .5) * .006; s.y -= .003; // lean away from the wall line
    float f = .15 + .75 * fres; col = mix(col, textureLod(refl, s, mix(1.7, .5, clamp(d / 12., 0., 1.))).rgb, f);
  }
  if (m == 4) { // water over pale tiles
    vec2 w = L.xz; float tt = t * .7;
    vec2 s = vec2(cos(w.x * 4.3 + tt) + .6 * cos(w.x * 7.1 - w.y * 5. - tt * 1.4), cos(w.y * 5.1 - tt * .9) + .6 * sin(w.y * 8. + w.x * 4. + tt * 1.2)) * .5;
    vec2 q = w + v.xz / max(-v.y, .15) * .7 + s * .05; float tile = max(line(q.x * 4., .03), line(q.y * 4., .03));
    float ca = pow(1. - abs(sin(q.x * 5. + s.x * 2.2 + tt) * .5 + sin(q.y * 5.6 + s.y * 2.2 - tt) * .5), 4.);
    vec3 deep = C * g * (1.5 - .6 * tile) + vec3(.5, .9, .85) * ca * .35 * room;
    float f = .05 + .95 * pow(1. - abs(v.y), 4.); col = deep;
    if (mir > 0.) col = mix(deep, textureLod(refl, gl_FragCoord.xy / res + s * vec2(.012, .02), .6).rgb, f);
  }
  if (m == 1) col = C * (G * 1.9 + torch * .6);
  if (m == 5) col = C * (.12 + 3.5 * smoothstep(.35, .6, abs(fract(t * .8) - .5) * 2.));
  if (m == 13) { // a terminal with far too much to say
    vec2 q = G.xy, c = q - .5; q += c * dot(c, c) * .18; float id = floor(G.z * 999.);
    vec2 cell = vec2(34., 14.), k = floor(q * cell), f = fract(q * cell); float row = k.y + floor(t * .35 + id), len = 6. + 26. * h1(vec2(row, id));
    vec2 px = floor(f * vec2(5., 7.)); float ink = step(.45, h1(px + k * 13.7 + row * 5.1)) * step(px.x, 3.) * step(1., px.y) * step(px.y, 5.) * step(k.x, len) * step(2., k.x) * step(.22, h1(vec2(k.x, row + id)));
    if (k.y > 12.) ink = step(k.x, 2.) * step(2., k.x) * step(.5, fract(t));
    ink = mix(ink, .28 * step(k.x, len), smoothstep(1.5, 4., d));
    float edge = smoothstep(.0, .04, min(min(q.x, q.y), min(1. - q.x, 1. - q.y)));
    col = C * (.06 + 1.9 * ink * (.8 + .2 * sin(q.y * 500.))) * edge + around(reflect(v, n)) * .02;
  }
  if (m == 14) { vec3 c = pow(texture(prints, G.xy).rgb, vec3(2.2)); col = c * (max(G.z, .0) + torch) + around(reflect(v, n)) * (.03 + .5 * fres) * min(G.z, 1.); }

  col = mix(col, mist, 1. - exp(-pow(d / 50., 3.)));
  o = vec4(min(col, vec3(9)), d);
}`);

  // A program of its own: added to the one above, it was more than some drivers would compile.
  // If a driver gives up all the same, those rooms are painted plainly the next time this tab loads the page.
  let plain = false; try { plain = !!sessionStorage.plainRooms; } catch { /* storage is off */ }
  canvas.addEventListener('webglcontextlost', () => { try { sessionStorage.plainRooms = 1; } catch { /* as above */ } });
  const hole = program(CORNERS, plain ? `
in vec3 P, C; in float On; out vec4 o; void main() { o = vec4(mix(vec3(.5), C, .4) * On, length(P)); }` : `
in vec3 P, L, N, B, C, G; in float Y, On; flat in int m;
uniform float t, mir; uniform vec2 drift; // drift: how far the space has slid past, while you thought you were walking
out vec4 o;
${NOISE}float band(float x, float a, float b, float w) { return clamp((x - a) / w + .5, 0., 1.) - clamp((x - b) / w + .5, 0., 1.); } // 1 between a and b; w: how wide a pixel is there
float puff(vec2 q) { return fbm(q) * .5 + fbm(q * 2.7 + 11.) * .32 + fbm(q * 7.3 + 5.) * .18; }
vec3 sky(vec3 ro, vec3 r, int hour) { // 0 day, 1 dusk, 2 night; clouds overhead, and a floor of them far below
  bool day = hour == 0, dusk = hour == 1; float a = abs(r.y);
  vec3 high = day ? vec3(.09, .27, .72) : dusk ? vec3(.1, .13, .36) : vec3(.005, .009, .028), low = day ? vec3(.52, .72, .95) : dusk ? vec3(1.15, .5, .24) : vec3(.03, .045, .095);
  vec3 s = normalize(dusk ? vec3(-.7, .1, -.7) : vec3(.5, .62, .4)), c = mix(low, high, pow(a, dusk ? .4 : .55)); float g = max(dot(r, s), 0.);
  c += (day ? vec3(1., .9, .7) : dusk ? vec3(1., .5, .2) : vec3(.5, .6, .8)) * (smoothstep(.9988, .9993, g) * (hour == 2 ? 2. : 8.) + pow(g, 60.) * .35 + pow(g, 6.) * (hour == 2 ? .02 : .16));
  if (hour == 2) { vec3 q = r * 70., id = floor(q); float k = h1(id.xy + id.z * 17.3); c += vec3(1.1, 1.15, 1.3) * step(.972, k) * smoothstep(.32, .05, length(fract(q) - .5)) * (.4 + 40. * (k - .972)); }
  if (a > .012) {
    vec2 q = (ro.xz + r.xz * ((r.y > 0. ? 55. : -24.) - ro.y) / r.y) * .02 + t * vec2(.006, .002); float f = puff(q), lit = clamp(.72 + (f - puff(q + s.xz * .07)) * 3.2, .35, 1.25);
    float cover = r.y > 0. ? smoothstep(.5, .72, f) : smoothstep(.36, .56, f); c = mix(c, (day ? vec3(1.02, 1.04, 1.08) : dusk ? vec3(1.05, .58, .46) : vec3(.06, .075, .125)) * lit, cover * smoothstep(.012, .16, a));
  }
  return c;
}
// Both of these start from the room's own surface l and go on through it. They give the colour, the light on it, what shines by itself, the way it faces, and the distance gone.
float endless(vec3 l, vec3 r, vec4 box, int side, float d, out vec3 alb, out vec3 g, out vec3 shine, out vec3 n) { // a hall with one end
  bool ax = side < 2; float a0 = ax ? box.z : box.x, a1 = ax ? box.w : box.y, a = ax ? l.z : l.x, ra = ax ? r.z : r.x, way = side == 0 || side == 2 ? 1. : -1., from = side == 0 ? box.x : side == 1 ? box.y : side == 2 ? box.z : box.w;
  float ts = abs(ra) < 1e-5 ? 1e4 : ((ra > 0. ? a1 : a0) - a) / ra, tv = abs(r.y) < 1e-5 ? 1e4 : ((r.y > 0. ? 2.8 : 0.) - l.y) / r.y, tt = clamp(min(ts, tv), 0., 400.);
  vec3 h = l + r * tt; float s = ((ax ? h.x + drift.x : h.z + drift.y) - from) * way, b = ax ? h.z : h.x, c = floor(s / 4.), f = s - c * 4., e = min(b - a0, a1 - b); shine = vec3(0);
  float on = step(.12, h1(vec2(c, 3.))), lamp = .42 + .5 * on * exp(-(f - 2.) * (f - 2.) * .55) + .1; float back = ra > 0. ? -1. : 1.; n = vec3(0.); if (tv < ts) n.y = r.y > 0. ? -1. : 1.; else if (ax) n.z = back; else n.x = back; // sign() and nested choices here are more than Direct3D will compile
  float px = (d + tt) * .0013 / max(.04, abs(dot(n, r)));
  if (tv < ts && r.y < 0.) { float k = mod(floor(s) + floor(b), 2.); alb = mix(vec3(.62, .58, .5), C * .7, mix(k, .5, smoothstep(.3, 1., px))); lamp *= .7 + .3 * smoothstep(0., .6, e); }
  else if (tv < ts) { alb = vec3(.8) * (1. - .22 * max(band(fract(s), -.01, .01, px), band(fract(b), -.01, .01, px))); shine = vec3(2.3, 2.45, 2.5) * on * band(f, 1.1, 2.9, px) * band(b, (a0 + a1) * .5 - .18, (a0 + a1) * .5 + .18, px); lamp *= .9; }
  else {
    float door = band(f, .95, 2.05, px) * band(h.y, 0., 2.2, px), frame = band(f, .88, 2.12, px) * band(h.y, 0., 2.27, px) - door, ajar = step(.88, h1(vec2(c, b > a0 + .5 ? 1. : 0.)));
    alb = mix(vec3(.82), C, band(h.y, 1., 1.06, px)); alb = mix(alb, vec3(.06), band(h.y, 0., .07, px)); alb = mix(alb, vec3(.35), frame); alb = mix(alb, ajar > 0. ? vec3(.004) : C * (1. - .5 * band(f, 1.85, 1.92, px) * band(h.y, .95, 1.12, px)), door);
    lamp *= .72 + .28 * smoothstep(0., .5, min(h.y, 2.8 - h.y));
  }
  g = vec3(.97, 1., 1.02) * lamp; return tt;
}
float shaft(vec3 l, vec3 r, vec4 box, int side, float cell, float d, out vec3 alb, out vec3 g, out vec3 shine, out vec3 n) { // the same room, above and below itself
  float tx = abs(r.x) < 1e-5 ? 1e4 : ((r.x > 0. ? box.y : box.x) - l.x) / r.x, tz = abs(r.z) < 1e-5 ? 1e4 : ((r.z > 0. ? box.w : box.z) - l.z) / r.z, tt = clamp(min(tx, tz), 0., 900.);
  vec3 h = l + r * tt; float lev = floor(h.y / 3.2), y = h.y - lev * 3.2, u = tx < tz ? h.z : h.x, c = floor(u * .5), f = u - c * 2.; int w = tx < tz ? (r.x > 0. ? 1 : 0) : (r.z > 0. ? 3 : 2);
  n = vec3(0.); if (tx < tz) n.x = r.x > 0. ? -1. : 1.; else n.z = r.z > 0. ? -1. : 1.; float px = (d + tt) * .0013 / max(.04, abs(dot(n, r)));
  bool here = w == side && abs(c - cell) < .5; float any = lev != 0. && (here || h1(vec2(c + float(w) * 7., lev * 1.7)) > .66) ? 1. : 0., lit = step(.62, h1(vec2(lev * 3.1 + float(w), c)));
  float door = any * band(f, .45, 1.55, px) * band(y, 0., 2.2, px), frame = any * band(f, .38, 1.62, px) * band(y, 0., 2.27, px) - door, slab = band(y, 2.8, 3.2, px);
  alb = mix(vec3(.8), C, band(y, 1., 1.06, px)); alb = mix(alb, vec3(.3), max(frame, slab)); alb = mix(alb, C, door); shine = vec3(1.9, 1.25, .62) * door * lit + vec3(1.5, 1.55, 1.6) * On * band(y, 2.95, 3.03, px);
  g = vec3(.4 + .35 * smoothstep(0., 2.8, y)) * (.75 + .25 * smoothstep(0., .4, min(f, 2. - f) + 1.)); return tt;
}
void main() {
  if (mir < 0. && Y < .025 && N.y < -.5) discard;
  float d = length(P), gone; vec3 r = vec3(P.x, P.y * mir, P.z) / d, alb, g, shine, k, c; // r: seen from under the floor in the reflection
  if (m == 23) { o = vec4(min(sky(L - r * d + vec3(drift.x, 0, drift.y), r, int(G.z * 256. + .5)), 9.), 120.); return; }
  ivec3 q = ivec3(G * 256. + .5); vec4 box = vec4(q.x >> 5, q.x & 31, q.y >> 5, q.y & 31) * 2.;
  if (m == 24) gone = endless(L, r, box, q.z >> 4, d, alb, g, shine, k); else gone = shaft(L, r, box, q.z >> 4, float(q.z & 15), d, alb, g, shine, k);
  d += gone; c = alb * (g * On + lampAt(r, k, d) * vec3(1., .94, .8)) + shine * (m == 24 ? On : 1.);
  if (m == 24) c = mix(c, mist, 1. - exp(-pow(d / 50., 3.)));
  else { // the shaft fades into the dark below and the light above, and has a glass floor
    c = mix(c, r.y < 0. ? vec3(.006, .01, .022) : vec3(.62, .68, .74) * On, 1. - exp(-pow(gone / 34., 1.5)));
    if (Y < .02 && k.y == 0. && N.y * mir > .5) { float w = (d - gone) * .0013 / max(.04, -r.y); vec2 e = abs(fract(L.xz * .5 - .5) - .5) * 2.; c = mix(c, vec3(.55, .62, .66) * max(On, .1), .25 * max(band(e.x, -.012, .012, w), band(e.y, -.012, .012, w)) + .5 * pow(1. - abs(r.y), 5.)); }
  }
  o = vec4(min(c, vec3(9)), d);
}`);

  const FULL = `out vec2 uv; void main() { uv = vec2(gl_VertexID << 1 & 2, gl_VertexID & 2); gl_Position = vec4(uv * 2. - 1., 0., 1.); }`;
  const contact = program(FULL, `
in vec2 uv; uniform sampler2D a; uniform vec2 lens; out vec4 o; // lens: view-space half size at distance 1
vec3 pos(vec2 q) { return normalize(vec3((q * 2. - 1.) * lens, -1.)) * textureLod(a, q, 0.).a; }
void main() {
  vec2 px = 1. / vec2(textureSize(a, 0)); vec3 p = pos(uv);
  vec3 l = p - pos(uv - vec2(px.x, 0)), r = pos(uv + vec2(px.x, 0)) - p, b = p - pos(uv - vec2(0, px.y)), t = pos(uv + vec2(0, px.y)) - p;
  vec3 n = normalize(cross(abs(l.z) < abs(r.z) ? l : r, abs(b.z) < abs(t.z) ? b : t));
  float a0 = fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(.0671, .00584)))) * 6.283, s = 0.; vec2 rad = .32 / -p.z / lens * .5;
  for (int i = 0; i < 12; i++) { float k = (float(i) + .5) / 12., g = a0 + float(i) * 2.4; vec3 e = pos(uv + vec2(cos(g), sin(g)) * rad * sqrt(k)) - p; float q = dot(e, e); s += max(0., dot(e, n) - .012 - .002 * -p.z) / (q + .01) * smoothstep(.16, .02, q); }
  o = vec4(clamp(1. - s * .05, 0., 1.));
}`);
  const down = program(FULL, `
in vec2 uv; uniform sampler2D a; uniform float first; out vec4 o;
void main() { vec2 p = 1. / vec2(textureSize(a, 0)); vec3 c = vec3(0);
  for (int j = -1; j <= 1; j += 2) for (int i = -1; i <= 1; i += 2) { vec3 q = textureLod(a, uv + vec2(i, j) * p, 0.).rgb; if (first > 0.) q *= smoothstep(1.1, 2.8, max(q.r, max(q.g, q.b))); c += q; }
  o = vec4(c * .25, 1.); }`);
  const blur = program(FULL, `
in vec2 uv; uniform sampler2D a; out vec4 o;
void main() { vec2 p = 1. / vec2(textureSize(a, 0)); vec3 c = vec3(0); for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) c += textureLod(a, uv + vec2(i, j) * p, 0.).rgb * float((2 - abs(i)) * (2 - abs(j))); o = vec4(c / 16., 1.); }`);
  const film = program(FULL, `
in vec2 uv; uniform sampler2D a, ao, glow; uniform float t, beat; uniform vec2 res; uniform vec4 heads[6]; out vec4 o; // heads: middle on screen, radius, distance; radius 0: nobody
float h(vec2 p) { vec3 q = fract(p.xyx * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
void main() {
  vec2 p = 1. / vec2(textureSize(ao, 0)), c = uv - .5; vec4 s = textureLod(a, uv, 0.); float k = 0.;
  for (int j = 0; j < 4; j++) for (int i = 0; i < 4; i++) k += textureLod(ao, uv + (vec2(i, j) - 1.5) * p, 0.).r;
  for (int i = 0; i < 6; i++) { // faces will not hold still: blurred, torn into strips, their colours apart
    vec4 f = heads[i]; if (f.z <= 0. || s.a < f.w - .3) continue; // something stands in front
    vec2 wide = vec2(res.y / res.x, 1.), e = (uv - f.xy) / wide / f.z; float in_ = smoothstep(1., .62, length(e * vec2(1.2, 1.))); if (in_ <= 0.) continue;
    float b = floor(beat * 11.) + float(i) * 17., burst = step(.6, h(vec2(floor(beat * 1.7), float(i)))), row = floor(e.y * (3. + 5. * h(vec2(b, 4.))) + h(vec2(b, 2.)) * 5.);
    float kick = step(.8 - .35 * burst, h(vec2(row, b))) * (h(vec2(b, row + 9.)) - .5) * (.45 + .9 * burst), split = .05 + .13 * burst * h(vec2(b, 31.)), turn = h(gl_FragCoord.xy + b) * 6.283; vec3 sum = vec3(0);
    for (int n = 0; n < 16; n++) {
      float g = turn + float(n) * 2.4; vec2 q = uv + (vec2(cos(g), sin(g)) * .36 * sqrt((float(n) + .5) / 16.) + vec2(kick, 0)) * in_ * wide * f.z, c = vec2(split * in_ * f.z * wide.x, 0);
      vec4 m0 = textureLod(a, q, 0.); if (m0.a < f.w - .3) m0 = s; sum += vec3(textureLod(a, q + c, 0.).r, m0.g, textureLod(a, q - c, 0.).b);
    }
    s.rgb = mix(s.rgb, min(sum / 16., vec3(2)) * (1. - .16 * step(.5, fract(e.y * 9. + beat * 2.)) * burst), in_);
  }
  vec3 x = s.rgb * mix(k / 16., 1., smoothstep(1., 2.5, max(s.r, s.g))) + textureLod(glow, uv, 0.).rgb * .2;
  x *= .86 * (1. - dot(c, c) * .55);
  x = clamp(x * (2.51 * x + .03) / (x * (2.43 * x + .59) + .14), 0., 1.);
  float l = dot(x, vec3(.3, .6, .1)); x = mix(vec3(l), x, .9); x += (vec3(-.012, .004, .012) * (1. - l) + vec3(.008, .003, -.008) * l) * smoothstep(0., .15, l); // cool shadows, warm highlights
  o = vec4(pow(x, vec3(1. / 2.2)) + (h(gl_FragCoord.xy + fract(t) * 91.) - .5) * .014, 1.);
}`);

  const sign = program(`
uniform mat4 vp; uniform vec3 at; uniform vec2 size, side; out vec2 uv;
void main() { vec2 c = vec2(gl_VertexID & 1, gl_VertexID >> 1); uv = vec2(c.x, 1. - c.y); c.x -= .5; c *= size; gl_Position = vp * vec4(at + vec3(side.x * c.x, c.y, side.y * c.x), 1.); }`, `
in vec2 uv; uniform sampler2D a; out vec4 o; void main() { o = texture(a, uv) * vec4(vec3(.8), 1.); }`);

  // ---------- surfaces to draw on ----------
  const none = gl.createVertexArray();
  function target(w, h, depth, mips) {
    const tex = gl.createTexture(), fb = gl.createFramebuffer(); let rb;
    gl.bindTexture(gl.TEXTURE_2D, tex); gl.texStorage2D(gl.TEXTURE_2D, mips ? 4 : 1, HDR, w, h);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mips ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
    for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    if (depth) { rb = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, rb); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, w, h); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, rb); }
    return { tex, fb, w, h, free() { gl.deleteTexture(tex); gl.deleteFramebuffer(fb); if (rb) gl.deleteRenderbuffer(rb); } };
  }
  function smooth(w, h) { // multisampled, so edges are clean
    const fb = gl.createFramebuffer(), rbs = [gl.createRenderbuffer(), gl.createRenderbuffer()], most = gl.getInternalformatParameter(gl.RENDERBUFFER, HDR, gl.SAMPLES);
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
    [[HDR, gl.COLOR_ATTACHMENT0], [gl.DEPTH_COMPONENT24, gl.DEPTH_ATTACHMENT]].forEach(([f, at], i) => { gl.bindRenderbuffer(gl.RENDERBUFFER, rbs[i]); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, Math.min(4, most.length ? most[0] : 0), f, w, h); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, at, gl.RENDERBUFFER, rbs[i]); });
    return { fb, w, h, free() { gl.deleteFramebuffer(fb); rbs.forEach(r => gl.deleteRenderbuffer(r)); } };
  }
  let T = null;
  function resize(w, h) {
    if (T && T.w === w && T.h === h) return;
    if (T) [T.main, T.flat, T.mirror, T.ao, ...T.glow].forEach(x => x.free());
    canvas.width = w; canvas.height = h;
    const half = k => [Math.max(1, w >> k), Math.max(1, h >> k)];
    T = { w, h, main: smooth(w, h), flat: target(w, h), mirror: target(...half(1), true, true), ao: target(...half(1)), glow: [1, 2, 3, 4, 5].map(k => target(...half(k))) };
  }
  const bind = (unit, tex) => { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, tex); };
  const blank = gl.createTexture(); bind(0, blank); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
  const prints = gl.createTexture();

  function pass(prog, to, inputs, set) {
    gl.bindFramebuffer(gl.FRAMEBUFFER, to ? to.fb : null); gl.viewport(0, 0, to ? to.w : T.w, to ? to.h : T.h); gl.useProgram(prog.p); gl.bindVertexArray(none);
    Object.entries(inputs).forEach(([name, tex], i) => { bind(i, tex); gl.uniform1i(prog.u[name], i); });
    if (set) set(prog.u); gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  const SAME = [1, 0, 0, 0, 1, 0, 0, 0, 1], FULL_ON = new Float32Array(13).fill(1), STILL = [0, 0], HOLE = 12; // the part of a chunk drawn by the program for holes
  return {
    mesh({ buf, index, ranges }) {
      const vao = gl.createVertexArray(), b = [gl.createBuffer(), gl.createBuffer()]; gl.bindVertexArray(vao);
      gl.bindBuffer(gl.ARRAY_BUFFER, b[0]); gl.bufferData(gl.ARRAY_BUFFER, buf, gl.STATIC_DRAW);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, b[1]); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, index, gl.STATIC_DRAW);
      [[3, gl.FLOAT, false, 0], [4, gl.BYTE, true, 12], [4, gl.UNSIGNED_BYTE, true, 16], [3, gl.UNSIGNED_SHORT, true, 20]].forEach(([n, type, norm, at], i) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, type, norm, 28, at); });
      gl.bindVertexArray(null);
      return { vao, ranges, free() { gl.deleteVertexArray(vao); b.forEach(x => gl.deleteBuffer(x)); } };
    },
    setPrints(image) { bind(0, prints); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image); gl.generateMipmap(gl.TEXTURE_2D); const e = gl.getExtension('EXT_texture_filter_anisotropic'); if (e) gl.texParameterf(gl.TEXTURE_2D, e.TEXTURE_MAX_ANISOTROPY_EXT, 8); },
    patchPrints(image, x, y) { bind(0, prints); gl.texSubImage2D(gl.TEXTURE_2D, 0, x, y, gl.RGBA, gl.UNSIGNED_BYTE, image); gl.generateMipmap(gl.TEXTURE_2D); },
    tag(image) { // a name to hang over somebody
      const tex = gl.createTexture(); bind(0, tex); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.generateMipmap(gl.TEXTURE_2D);
      for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
      return { tex, wide: image.width / image.height, free() { gl.deleteTexture(tex); } };
    },
    // people: [{ head, feet, tag }], nearest first, relative to the camera. Their bodies are among the things, with bones and dye.
    // things: [{ mesh, off, rot?, tint?, lv?, regs?, far? }], positions relative to the camera's x and z; far ones are left out of the reflection
    draw({ torch, gloom, things, people, yaw, pitch, eye, time, beat, width, height }) {
      resize(width, height);
      const sy = Math.sin(yaw), cy = Math.cos(yaw), sp = Math.sin(pitch), cp = Math.cos(pitch), tan = .58, aspect = width / height, F = 1 / tan, n = .04, A = (120 + n) / (n - 120), B = 240 * n / (n - 120);
      // projection x view rotation; the camera sits at the origin, so places far from the start stay sharp
      const vp = [F / aspect * cy, F * sy * sp, A * sy * cp, -sy * cp, 0, F * cp, -A * sp, sp, -F / aspect * sy, F * cy * sp, A * cy * cp, -cy * cp, 0, 0, B, 0];
      gl.enable(gl.DEPTH_TEST); gl.enable(gl.CULL_FACE); gl.disable(gl.BLEND);
      const mist = [.70, .73, .74].map(v => v * (1 - .99 * gloom)), feet = new Float32Array(32), heads = new Float32Array(24);
      people.slice(0, 8).forEach((p, i) => feet.set([p.feet[0], p.feet[1], .7], i * 4));
      people.slice(0, 6).forEach(({ head: [x, y, z], size }, i) => { const [X, Y, , W] = [0, 1, 2, 3].map(r => vp[r] * x + vp[4 + r] * y + vp[8 + r] * z + vp[12 + r]); if (W > .1) heads.set([X / W / 2 + .5, Y / W / 2 + .5, .165 * Math.min(1, size) * F / W / 2, Math.hypot(x, y, z)], i * 4); });
      for (const mir of [-1, 1]) {
        const to = mir < 0 ? T.mirror : T.main;
        gl.bindFramebuffer(gl.FRAMEBUFFER, to.fb); gl.viewport(0, 0, to.w, to.h); gl.frontFace(mir < 0 ? gl.CW : gl.CCW);
        if (mir < 0) gl.clearColor(0, 0, 0, 120); else gl.clearColor(...mist, 120); // past a wall's foot the mirror sees nothing: keep that dark, or it bleeds out as a bright seam
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        bind(0, mir < 0 ? blank : T.mirror.tex); bind(1, prints);
        for (const { p, u } of [world, hole]) {
          gl.useProgram(p); gl.uniform1i(u.refl, 0); gl.uniform1i(u.prints, 1);
          gl.uniformMatrix4fv(u.vp, false, vp); gl.uniform1f(u.eye, eye); gl.uniform3fv(u.mist, mist); gl.uniform3fv(u.beam, torch ? [-sy * cp, sp, -cy * cp] : [0, 0, 0]); gl.uniform1f(u.mir, mir); gl.uniform1f(u.t, time); gl.uniform2f(u.res, to.w, to.h); gl.uniform4fv(u.feet, feet);
          for (const o of things) {
            if ((mir < 0 && o.far) || (p === hole.p && !(o.mesh.ranges[HOLE] && o.regs?.[HOLE]))) continue;
            gl.uniform3fv(u.off, o.off); gl.uniformMatrix3fv(u.rot, false, o.rot || SAME); gl.uniform1f(u.dyn, o.tint ? 1 : 0); gl.uniform3fv(u.tint, o.tint || [1, 1, 1]); gl.uniform1fv(u.lv, o.lv || FULL_ON); gl.uniform2fv(u.drift, o.drift || STILL);
            gl.uniform1f(u.man, o.bones ? 1 : 0); if (o.bones) { gl.uniformMatrix4fv(u.bones, false, o.bones); gl.uniform3fv(u.dye, o.dye); gl.uniform2fv(u.cut, o.cut); }
            gl.bindVertexArray(o.mesh.vao);
            o.mesh.ranges.forEach((r, reg) => { if (r && (reg === HOLE) === (p === hole.p) && (!o.regs || o.regs[reg])) gl.drawElements(gl.TRIANGLES, r[1], gl.UNSIGNED_INT, r[0] * 4); });
          }
        }
        if (mir < 0) { bind(0, T.mirror.tex); gl.generateMipmap(gl.TEXTURE_2D); }
      }
      gl.frontFace(gl.CCW); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.disable(gl.CULL_FACE); gl.depthMask(false); gl.colorMask(true, true, true, false); // names; the last channel holds distance
      gl.useProgram(sign.p); gl.bindVertexArray(none); gl.uniformMatrix4fv(sign.u.vp, false, vp); gl.uniform2f(sign.u.side, cy, -sy); gl.uniform1i(sign.u.a, 0);
      for (const { head: [x, y, z], tag } of [...people].reverse()) { const tall = Math.max(.13, Math.hypot(x, z) * .04); bind(0, tag.tex); gl.uniform3f(sign.u.at, x, y + .2, z); gl.uniform2f(sign.u.size, tall * tag.wide, tall); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
      gl.depthMask(true); gl.colorMask(true, true, true, true); gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE);
      gl.bindFramebuffer(gl.READ_FRAMEBUFFER, T.main.fb); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, T.flat.fb); gl.blitFramebuffer(0, 0, T.w, T.h, 0, 0, T.w, T.h, gl.COLOR_BUFFER_BIT, gl.NEAREST);
      pass(contact, T.ao, { a: T.flat.tex }, u => gl.uniform2f(u.lens, tan * aspect, tan));
      T.glow.forEach((g, i) => pass(down, g, { a: i ? T.glow[i - 1].tex : T.flat.tex }, u => gl.uniform1f(u.first, i ? 0 : 1)));
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
      for (let i = T.glow.length - 1; i; i--) pass(blur, T.glow[i - 1], { a: T.glow[i].tex });
      gl.disable(gl.BLEND);
      pass(film, null, { a: T.flat.tex, ao: T.ao.tex, glow: T.glow[0].tex }, u => { gl.uniform1f(u.t, time); gl.uniform1f(u.beat, beat); gl.uniform2f(u.res, T.w, T.h); gl.uniform4fv(u.heads, heads); });
    },
  };
}
