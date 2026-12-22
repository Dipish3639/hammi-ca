// Draws the rooms that can be seen through doorways from where the player stands (WebGL2).
function makeRenderer(canvas) {
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: true, powerPreference: 'high-performance' });
  if (!gl) return null;

  const program = (vs, fs) => {
    const p = gl.createProgram();
    for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const s = gl.createShader(type); gl.shaderSource(s, '#version 300 es\nprecision highp float; precision highp int;\n' + src); gl.compileShader(s); gl.attachShader(p, s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) throw Error(gl.getShaderInfoLog(s)); }
    gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) throw Error(gl.getProgramInfoLog(p));
    const at = {}; for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < n; i++) { const name = gl.getActiveUniform(p, i).name; at[name.replace('[0]', '')] = gl.getUniformLocation(p, name); }
    return { p, at };
  };

  const main = program(`
layout(location=0) in vec3 aP; layout(location=1) in vec3 aN; layout(location=2) in vec3 aT; layout(location=3) in vec4 aUV; layout(location=4) in vec3 aC; layout(location=5) in vec2 aM;
uniform mat4 uVP; uniform vec3 uOff;
out vec3 vP, vN, vT; out vec2 vUV; flat out vec2 vSize; flat out vec3 vC; flat out ivec2 vM;
void main() { vP = aP; vN = aN; vT = aT; vUV = aUV.xy; vSize = aUV.zw; vC = aC; vM = ivec2(aM + .5); gl_Position = uVP * vec4(aP + uOff, 1.); }`, `
in vec3 vP, vN, vT; in vec2 vUV; flat in vec2 vSize; flat in vec3 vC; flat in ivec2 vM;
out vec4 oCol;
uniform vec3 uOff, uFog, uLampC[12], uKind[3]; uniform vec4 uLamp[12], uPlane[16], uHot[6]; uniform int uLamps, uShade, uPlanes, uBoxes; uniform vec3 uBoxC[3], uBoxH[3]; uniform mat3 uBoxA[3]; uniform uint uRoom; uniform float uTime;
const float DW = .17, DH = .19, EDGE = .07, BACK = .075, HALF = .068;

uint mixin(uint h, uint n) { h = (h ^ n) * 0x9e3779b1u; h ^= h >> 15; h *= 0x85ebca6bu; h ^= h >> 13; return h; } // the same sums as hash() in sounds.js
float rnd(ivec2 p) { return float(mixin(mixin(77u, uint(p.x)), uint(p.y)) & 0xffffffu) / 16777216.; }
float noise(vec2 p) { vec2 i = floor(p), f = p - i; f *= f * (3. - 2. * f); ivec2 k = ivec2(i); return mix(mix(rnd(k), rnd(k + ivec2(1, 0)), f.x), mix(rnd(k + ivec2(0, 1)), rnd(k + ivec2(1, 1)), f.x), f.y); }
float fbm(vec2 p) { return noise(p) * .55 + noise(p * 2.1 + 9.) * .3 + noise(p * 4.3 + 4.) * .15; }

float shelf(vec2 uv, int id, out uint h, out vec2 q) { // how far back the shelf is at uv: 0 is the frame, BACK the board behind the disks
  h = 0u; q = vec2(9.);
  vec2 p = uv - EDGE;
  if (min(p.x, p.y) < 0. || p.x > vSize.x - 2. * EDGE || p.y > vSize.y - 2. * EDGE) return 0.;
  ivec2 s = ivec2(p / vec2(DW, DH)); vec2 f = p - vec2(s) * vec2(DW, DH);
  if (f.y < .02) return 0.;
  uint n = mixin(mixin(mixin(0x2f6e2b1u, uRoom), uint(id)), uint(s.y * 64 + s.x));
  if ((n >> 8) % 11u == 0u) return BACK;
  float a = (float((n >> 12) & 255u) / 255. - .5) * .13; q = mat2(cos(a), sin(a), -sin(a), cos(a)) * (f - vec2(DW * .5, .094));
  if (max(abs(q.x), abs(q.y)) > HALF) return BACK;
  h = n; return .028 + .026 * float((n >> 20) & 15u) / 15.;
}
float line(float d, float w, float px) { return 1. - smoothstep(w, w + max(px, .002), abs(d)); }

void main() {
  vec3 N = normalize(vN), V = normalize(-uOff - vP), T = normalize(vT), B = cross(N, T), P = vP; vec2 uv = vUV; int m = vM.x;
  float far = length(uOff + vP), px = max(length(dFdx(uv)), length(dFdy(uv)));
  vec3 col = vC, glow = vec3(0); float rough = .6, shine = .25, ao = 1.; vec2 tilt = vec2(0);
  if (m == 0) {
    vec3 d = vec3(dot(-V, T), dot(-V, B), dot(V, N)); vec2 go = d.xy / max(d.z, .06), q; uint h; float z = 0.;
    if (px < .03) {
      float step = BACK / 16.; for (int i = 0; i < 17; i++) { if (shelf(uv + go * z, vM.y, h, q) <= z) break; z += step; }
      if (z > 0.) { float a = z - step, b = z; for (int i = 0; i < 5; i++) { float c = (a + b) * .5; if (shelf(uv + go * c, vM.y, h, q) <= c) b = c; else a = c; } z = b; }
      uv += go * z;
    }
    float deep = shelf(uv, vM.y, h, q); bool side = z - deep > .006;
    P -= N * z; vec3 wood = vC * (.75 + .5 * noise(uv * vec2(6., 60.))), plain = mix(vC * .5, (uKind[0] + uKind[1] + uKind[2]) * .1, .5);
    if (h != 0u) {
      vec3 kind = uKind[h % 3u]; uint turn = (h >> 28) & 3u; vec2 g = q / HALF; if (turn == 1u) g = vec2(g.y, -g.x); else if (turn == 2u) g = -g; else if (turn == 3u) g = vec2(-g.y, g.x); // slotted in any way round
      float p = px / HALF, age = float((h >> 16) & 15u) / 15.; vec3 body = age < .3 ? vec3(.02) : age < .45 ? vec3(.45, .43, .38) : kind * (.18 + .5 * age);
      col = body; rough = .45;
      if (!side) {
        float paper = step(abs(g.x), .78) * step(g.y, .16) * step(-.94, g.y), metal = step(-.42, g.x) * step(g.x, .5) * step(.4, g.y), slit = step(.12, g.x) * step(g.x, .34) * step(.5, g.y) * step(g.y, .92);
        vec3 label = mix(vec3(.82, .79, .7), kind * .8, step(-.08, g.y)); float rule = fract((g.y + .94) * 5.2), word = step(abs(g.x + .1), .4 + .25 * rnd(ivec2(int(h & 0xffffu), int((g.y + .94) * 5.2)))) * smoothstep(.25, .45, noise(vec2(g.x * 14., float(h & 255u) + floor((g.y + .94) * 5.2) * 7.)));
        label = mix(label, vec3(.08, .08, .16), step(g.y, -.1) * word * step(.35, rule) * step(rule, .62) * (1. - smoothstep(.04, .12, p)));
        col = mix(col, label, paper); col = mix(col, mix(vec3(.55, .57, .6), vec3(.02), slit), metal); if (metal > .5) { rough = .25; shine = .8; } if (paper > .5) shine = .06;
        col = mix(col, vec3(.01), step(.8, g.x) * step(g.x, .93) * step(g.y, -.78) * step(-.92, g.y));
        if (g.x + g.y > 1.84) col = vec3(.01);
        col *= .7 + .3 * smoothstep(1., .93, max(abs(g.x), abs(g.y)));
      } else col *= .5;
      float hot = 0.; vec2 slot = floor((uv - EDGE) / vec2(DW, DH)); for (int i = 0; i < 6; i++) hot = max(hot, uHot[i].w * step(abs(uHot[i].x - float(vM.y)), .5) * step(length(uHot[i].yz - slot), .5));
      glow = kind * .035 + (kind * .9 + col * .8) * hot;
    } else { col = deep > .01 ? vC * .35 : wood; if (side) col *= .45; }
    ao = mix(1., .45, z / BACK);
    float blur = smoothstep(.03, .09, px); col = mix(col, plain, blur); ao = mix(ao, .7, blur);
  } else if (m == 1) {
    float row = floor(uv.y / .17), x = uv.x + rnd(ivec2(int(row), 3)) * 2.3, b = floor(x / 2.3), v = rnd(ivec2(int(b), int(row)));
    float grain = noise(vec2(x * 2.5 + v * 40., uv.y * 55.)); col *= .62 + .5 * v + .35 * (grain - .5);
    float seam = max(line(fract(uv.y / .17 + .5) * .17 - .085, .002, px), line(fract(x / 2.3 + .5) * 2.3 - 1.15, .002, px)); col *= 1. - .75 * seam * smoothstep(.06, .01, px); rough = .45; shine = .35;
  } else if (m == 2) {
    float row = floor(uv.y / .5), x = uv.x + mod(row, 2.) * .5 + rnd(ivec2(int(row), 8)) * .3, b = floor(x); vec2 f = vec2(fract(x) - .5, fract(uv.y / .5) * .5 - .25); float e = min(.5 - abs(f.x), .25 - abs(f.y));
    col *= (.7 + .45 * rnd(ivec2(int(b), int(row)))) * (.72 + .5 * fbm(uv * 5.)); col *= mix(.4, 1., smoothstep(.004, .02 + px, e)); if (e < .03) tilt = (.5 - abs(f.x) < .25 - abs(f.y) ? vec2(sign(f.x), 0.) : vec2(0., sign(f.y))) * (.03 - e) * 22.; tilt += (vec2(noise(uv * 22.), noise(uv * 22. + 50.)) - .5) * .35; rough = .85; shine = .08;
  } else if (m == 3) {
    vec2 p = uv / vec2(.44, .62); p.x += .5 * mod(floor(p.y), 2.); p = fract(p) - .5; vec2 k = vec2(abs(p.x), p.y); float t = k.y + .5, w = px * 3. + .01; // a mirrored flower in every tile, on a trellis
    float leaf = .24 * sin(3.1416 * t) * (.62 + .38 * cos(t * 25.)), bud = length(k * vec2(1., 1.3) - vec2(0., .1)) - .09, curl = abs(length(k - vec2(.3, -.2)) - .1) - .022, vine = abs(k.x - .5 + .12 * (1. - cos(t * 6.2832))) - .018;
    float s = max(smoothstep(w, -w, k.x - leaf) * smoothstep(-w, w, abs(bud) - .015), max(smoothstep(w, -w, curl), smoothstep(w, -w, vine))); col *= mix(.42, 1.1, s) * (.9 + .2 * noise(uv * 90.) * smoothstep(.02, .005, px)); rough = mix(.9, .4, s); shine = mix(.05, .35, s);
  } else if (m == 4) {
    vec2 p = uv / .75, c = floor(p), f = abs(fract(p) - .5); float dark = mod(c.x + c.y, 2.), v = fbm(uv * 1.7 + c * 3.), vein = 1. - smoothstep(0., .05, abs(fbm(uv * 2.3 + v * 2.5 + c * 7.) - .5));
    col *= mix(1., .16, dark) * (.85 + .25 * v); col = mix(col, vC * mix(.45, .6, dark), vein * .55); col *= 1. - .5 * line(max(f.x, f.y) - .5, .004, px); rough = .12; shine = .7;
  } else if (m == 5) { col *= .88 + .2 * fbm(uv * 1.3); tilt = (vec2(noise(uv * 35.), noise(uv * 35. + 20.)) - .5) * .18 * smoothstep(.02, .005, px); rough = .9; shine = .05; }
  else if (m == 6) {
    vec2 p = vec2(uv.x + uv.y, uv.x - uv.y) / .42 * 3.14159; float a = abs(sin(p.x)), b = abs(sin(p.y)), puff = sqrt(max(a * b, 0.)); col *= .35 + .75 * puff;
    vec2 k = vec2(cos(p.x) * sign(sin(p.x)) * b, cos(p.y) * sign(sin(p.y)) * a) * .5; tilt = -vec2(k.x + k.y, k.x - k.y) * .7; rough = .8; shine = .12; col += vC * .5 * pow(1. - max(dot(N, V), 0.), 3.);
  } else if (m == 7) {
    vec2 p = uv / 1.1, f = abs(fract(p) - .5), c = floor(p); float rust = smoothstep(.42, .68, fbm(uv * 2.4 + rnd(ivec2(c)) * 9.)); col = mix(vec3(.16, .165, .175), vC * .7, rust) * (.75 + .4 * rnd(ivec2(c) + 5)); col *= 1. - .7 * line(max(f.x, f.y) - .5, .006, px);
    vec2 g = fract(uv / .22) - .5; float rivet = smoothstep(.13, .09, length(g)) * step(.4, max(f.x, f.y)) * smoothstep(.03, .01, px); tilt = g * 5. * rivet; rough = mix(.3, .9, rust); shine = mix(.8, .1, rust);
  } else if (m == 8) { glow = vC * 3.2; col = vec3(0); }
  else if (m == 9) { col *= .7 + .55 * noise(uv * vec2(5., 60.)); rough = .4; shine = .35; }
  else if (m == 10) {
    vec2 p = uv / .56, c = floor(p), f = fract(p); if (mod(c.x + c.y, 2.) > .5) f = f.yx; float s = floor(f.x * 4.), v = rnd(ivec2(int(c.x * 5. + s), int(c.y * 7.)));
    col *= .6 + .6 * v + .25 * (noise(vec2(f.x * 60., f.y * 3. + v * 30.)) - .5); col *= 1. - .6 * max(line(fract(f.x * 4. + .5) - .5, .012, px * 7.), line(fract(f.y + .5) - .5, .004, px * 2.)) * smoothstep(.06, .01, px); rough = .3; shine = .45;
  } else if (m == 11) {
    vec2 f = abs(fract(uv / .9 + .5) - .5) * .9; float d = min(f.x, f.y); glow = vC * (line(d, .008, px) * 1.4 + .16 * exp(-d * 14.)) * (.8 + .2 * sin(uTime * .7 + uv.x * .5 + uv.y * .8)); col = vec3(.018, .018, .03); rough = .15; shine = .6;
  } else if (m == 12) {
    vec2 p = uv - vSize * .5; float e = min(vSize.x * .5 - abs(p.x), vSize.y * .5 - abs(p.y)), w = abs(fract((abs(p.x) + abs(p.y)) * 3.) - .5); col *= step(.12, e) * step(e, .2) + step(.26, e) * (.55 + .8 * step(.25, w)) + .25; col = mix(col, vec3(.6, .5, .35), step(e, .06)); col *= .8 + .4 * noise(uv * 120.); rough = 1.; shine = 0.;
  } else if (m == 13) { vec2 e = min(uv, 1. - uv); col = vec3(.03, .02, .014) * (.3 + 2. * smoothstep(0., .35, min(e.x, e.y))); rough = 1.; shine = 0.; }
  else if (m == 14) { col = vC * .9; rough = .22; shine = 1.; }

  vec3 G = N; N = normalize(N + T * tilt.x + B * tilt.y);
  for (int i = 0; i < uPlanes; i++) { float d = dot(uPlane[i].xyz, vP) - uPlane[i].w; if (d < -.03) { ao *= .8; } else if (dot(uPlane[i].xyz, G) < .97 || d > .12) ao *= 1. - .42 * exp(-d * 2.4); }
  for (int i = 0; i < uBoxes; i++) { vec3 q = abs(transpose(uBoxA[i]) * (vP - uBoxC[i])) - uBoxH[i]; float d = length(max(q, 0.)); if (d > .09) ao *= 1. - .4 * exp(-d * 2.6); }
  vec3 light = uFog * .16 + vec3(.012), spec = vec3(0); float hard = mix(180., 6., rough);
  for (int i = 0; i < uLamps; i++) {
    vec3 L = uLamp[i].xyz - P; float d2 = dot(L, L), d = sqrt(d2); L /= d; float n = dot(N, L); light += uLampC[i] * uLamp[i].w / (d2 + 9.) * .11 * ao; if (n < -.25) continue; // the first part is light that has bounced about
    float lit = uLamp[i].w / (d2 + .6);
    if (i < uShade) for (int k = 0; k < uBoxes; k++) { mat3 A = transpose(uBoxA[k]); vec3 o = A * (P + G * .09 - uBoxC[k]), r = 1. / (A * L + 1e-5), a = (-uBoxH[k] * sign(r) - o) * r, b = (uBoxH[k] * sign(r) - o) * r; float t0 = max(max(a.x, a.y), max(a.z, 0.)), t1 = min(min(b.x, b.y), min(b.z, d)); lit *= 1. - .92 * smoothstep(0., .5, t1 - t0); }
    light += uLampC[i] * lit * (max(n, 0.) * .85 + .15 * (n * .5 + .5) * ao);
    spec += uLampC[i] * lit * pow(max(dot(normalize(L + V), N), 0.), hard) * step(0., n) * hard * .013;
  }
  vec3 c = col * light * ao + spec * shine * mix(vec3(.5), min(col * 2.5, 1.), m == 14 ? 1. : 0.) * ao + glow;
  c = mix(uFog * .55, c, exp(-far * .017));
  c *= 1.05; c = c * (2.51 * c + .03) / (c * (2.43 * c + .59) + .14);
  oCol = vec4(pow(clamp(c, 0., 1.), vec3(.4545)) + (rnd(ivec2(gl_FragCoord.xy)) - .5) / 200., 1.);
}`);

  const halo = program(`layout(location=0) in vec2 aQ; uniform mat4 uVP; uniform vec3 uC, uX, uY; out vec2 vQ; void main() { vQ = aQ; gl_Position = uVP * vec4(uC + uX * aQ.x + uY * aQ.y, 1.); }`,
    `in vec2 vQ; uniform vec3 uCol; out vec4 oCol; void main() { float d = length(vQ); oCol = vec4(uCol * pow(max(1. - d, 0.), 3.), 1.); }`);
  const disc = gl.createVertexArray(); gl.bindVertexArray(disc); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  function upload(data) {
    const vao = gl.createVertexArray(), buf = gl.createBuffer(); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    let at = 0; [3, 3, 3, 4, 3, 2].forEach((n, i) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, FLOATS * 4, at); at += n * 4; });
    return { vao, n: data.length / FLOATS, free() { gl.deleteVertexArray(vao); gl.deleteBuffer(buf); } };
  }
  let crowd = [];
  function setGaps(o, data) { o.gone?.free(); o.gone = data.length ? upload(data) : null; }

  const boxOn = (pts, m) => { // where a doorway lands on the screen, or null when it is behind the player
    let x0 = 1, y0 = 1, x1 = -1, y1 = -1, behind = 0;
    for (const p of pts) { const w = m[3] * p[0] + m[7] * p[1] + m[11] * p[2]; if (w < .02) { behind++; continue; } const x = (m[0] * p[0] + m[4] * p[1] + m[8] * p[2]) / w, y = (m[1] * p[0] + m[5] * p[1] + m[9] * p[2]) / w; x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
    return behind === pts.length ? null : behind ? [-1, -1, 1, 1] : [x0, y0, x1, y1];
  };
  function seen(world, eye, m) { // nearest first
    const start = world.room(world.cellOf(eye)), found = new Set([start]), queue = [{ o: start, view: [-1, -1, 1, 1], deep: 0 }];
    for (let i = 0; i < queue.length && i < 400; i++) {
      const { o, view, deep, from } = queue[i]; if (deep > 6) continue;
      for (const d of o.doors) {
        const to = d.k * 2 + (d.side > 0); if (to === from) continue;
        const [a, b] = [0, 1, 2].filter(k => k !== d.k), hole = z => [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([x, y]) => { const p = d.at.slice(); p[a] += x * d.w[a]; p[b] += y * d.w[b]; p[d.k] = d.side * z; return sub(add(p, o.at), eye); });
        const within = !deep && d.side * (eye[d.k] - o.at[d.k]) > o.h[d.k] - .3, near = within ? view : boxOn(hole(o.h[d.k]), m), end = boxOn(hole(S - d.far), m); if (!near || !end) continue;
        const v = [Math.max(view[0], near[0], end[0]), Math.max(view[1], near[1], end[1]), Math.min(view[2], near[2], end[2]), Math.min(view[3], near[3], end[3])]; if (v[0] >= v[2] || v[1] >= v[3]) continue;
        const next = world.room(add(o.c, unit(d.k, d.side))); found.add(next); queue.push({ o: next, view: v, deep: deep + 1, from: d.k * 2 + (d.side < 0) });
      }
    }
    return [...found];
  }

  gl.enable(gl.DEPTH_TEST); gl.blendFunc(gl.ONE, gl.ONE); gl.clearColor(0, 0, 0, 1);

  // cam: eye, right, up, look. hot: disks to light up, as { room, panel, slot, glow }. people: triangles standing in a room, as { room, data }.
  function draw(world, cam, hot, time, scale, people = []) {
    const w = Math.max(1, Math.round(canvas.clientWidth * scale)), l = Math.max(1, Math.round(canvas.clientHeight * scale)); if (canvas.width !== w || canvas.height !== l) { canvas.width = w; canvas.height = l; }
    const near = .05, far = 160, tall = 1 / Math.tan(.62), wide = tall * l / w, A = (far + near) / (far - near), { right: x, up: y, look: z, eye } = cam;
    const m = new Float32Array([0, 1, 2].flatMap(i => [x[i] * wide, y[i] * tall, z[i] * A, z[i]]).concat([0, 0, -2 * far * near / (far - near), 0]));
    gl.viewport(0, 0, w, l); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.useProgram(main.p);
    const at = main.at, rooms = seen(world, eye, m); let spare = 1; // furnish the room underfoot at once, others one a frame
    gl.uniformMatrix4fv(at.uVP, false, m); gl.uniform1f(at.uTime, time);
    const ready = rooms.filter((o, i) => { if (!o.vao) { if (i && spare-- < 1) return false; world.furnish(o); o.vao = upload(o.mesh); o.mesh = true; o.free = () => { o.vao.free(); o.gone?.free(); }; } return true; });
    for (const v of crowd) v.free(); crowd = [];
    for (const o of ready) {
      const lamps = [...o.lamps].sort((a, b) => !!a.door - !!b.door), flat = (list, n, f) => { const out = new Float32Array(n); list.forEach((v, i) => out.set(f(v), i * f(v).length)); return out; };
      gl.uniform3fv(at.uOff, sub(o.at, eye)); gl.uniform3fv(at.uFog, o.look.fog); gl.uniform1ui(at.uRoom, o.id);
      gl.uniform1i(at.uLamps, lamps.length); gl.uniform1i(at.uShade, lamps.filter(v => !v.door).length); gl.uniform4fv(at.uLamp, flat(lamps, 48, v => [...v.p, v.w])); gl.uniform3fv(at.uLampC, flat(lamps, 36, v => v.col));
      gl.uniform1i(at.uPlanes, o.planes.length); gl.uniform4fv(at.uPlane, flat(o.planes, 64, v => [...v.n, v.d]));
      gl.uniform1i(at.uBoxes, o.solids.length); gl.uniform3fv(at.uBoxC, flat(o.solids, 9, v => v.c)); gl.uniform3fv(at.uBoxH, flat(o.solids, 9, v => v.h)); gl.uniformMatrix3fv(at.uBoxA, false, flat(o.solids, 27, v => v.ax.flat()));
      gl.uniform3fv(at.uKind, o.look.kinds.flatMap(k => hex(sounds.KINDS[k].col))); gl.uniform4fv(at.uHot, flat(hot.filter(v => v.room === o).slice(0, 6), 24, v => [v.panel, v.slot % 64, Math.floor(v.slot / 64), v.glow]));
      gl.bindVertexArray(o.vao.vao); gl.drawArrays(gl.TRIANGLES, 0, o.vao.n);
      if (o.gone) { gl.bindVertexArray(o.gone.vao); gl.drawArrays(gl.TRIANGLES, 0, o.gone.n); }
      for (const v of people) if (v.room === o) { const b = upload(v.data); crowd.push(b); gl.drawArrays(gl.TRIANGLES, 0, b.n); }
    }
    gl.useProgram(halo.p); gl.uniformMatrix4fv(halo.at.uVP, false, m); gl.bindVertexArray(disc); gl.enable(gl.BLEND); gl.depthMask(false);
    for (const o of ready) for (const p of o.lamps) if (!p.door) { const c = sub(add(o.at, p.p), eye), d = Math.hypot(...c), pull = Math.min(.7, d * .5), size = (1 - pull / d) * 1.1; gl.uniform3fv(halo.at.uC, mul(c, 1 - pull / d)); gl.uniform3fv(halo.at.uX, mul(x, size)); gl.uniform3fv(halo.at.uY, mul(y, size)); gl.uniform3fv(halo.at.uCol, mul(p.col, .5 * Math.exp(-d * .03))); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
    gl.disable(gl.BLEND); gl.depthMask(true);
    return { rooms: rooms.length, waiting: rooms.length - ready.length };
  }
  const finish = () => gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4)); // waits for the graphics card
  return { draw, setGaps, finish };
}
