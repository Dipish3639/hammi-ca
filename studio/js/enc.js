// ST-1 export encoders, run in a Web Worker: WAV (16/24-bit), FLAC (own encoder, lossless),
// MP3 (lamejs, loaded on first use) and OGG Opus (WebCodecs AudioEncoder + a small Ogg writer).
// in:  { fmt, ch: [Float32Array L, Float32Array R], sr, opt: { bits, kbps, title } }
// out: { progress: 0..1 } while working, then { done: Blob } or { error }
'use strict';
const post = (m) => self.postMessage(m);
let lastP = 0; const progress = (p) => { const n = performance.now(); if (n - lastP > 80 || p >= 1) { lastP = n; post({ progress: p }); } };
const tick = () => new Promise(r => setTimeout(r, 0));

self.onmessage = async (e) => {
  const { fmt, ch, sr, opt } = e.data;
  try {
    let blob;
    if (fmt === 'wav') blob = wav(ch, sr, opt.bits || 16);
    else if (fmt === 'flac') blob = await flac(ch, sr, opt);
    else if (fmt === 'mp3') blob = await mp3(ch, sr, opt);
    else if (fmt === 'ogg') blob = await opus(ch, sr, opt);
    else throw new Error('Unknown format ' + fmt);
    post({ done: blob });
  } catch (err) { post({ error: String(err && err.message || err) }); }
};

// ---- shared: float -> int with a little TPDF dither, so quiet fades don't turn gritty
function toInt(ch, bits) {
  const max = bits === 24 ? 8388607 : 32767, out = ch.map(c => new Int32Array(c.length));
  let s = 22222;
  const rnd = () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff; };
  for (let c = 0; c < ch.length; c++) { const a = ch[c], o = out[c]; for (let i = 0; i < a.length; i++) { let v = a[i] * max + (bits === 16 ? rnd() - rnd() : 0); v = Math.round(v); o[i] = v > max ? max : v < -max - 1 ? -max - 1 : v; } }
  return out;
}

// ---- WAV
function wav(ch, sr, bits) {
  const I = toInt(ch, bits), n = I[0].length, nc = I.length, bps = bits / 8, data = n * nc * bps;
  const b = new ArrayBuffer(44 + data), v = new DataView(b), u = new Uint8Array(b);
  const ws = (o, s) => { for (let i = 0; i < s.length; i++) u[o + i] = s.charCodeAt(i); };
  ws(0, 'RIFF'); v.setUint32(4, 36 + data, true); ws(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, nc, true);
  v.setUint32(24, sr, true); v.setUint32(28, sr * nc * bps, true); v.setUint16(32, nc * bps, true); v.setUint16(34, bits, true); ws(36, 'data'); v.setUint32(40, data, true);
  let o = 44;
  for (let i = 0; i < n; i++) for (let c = 0; c < nc; c++) { const x = I[c][i]; if (bits === 16) { v.setInt16(o, x, true); o += 2; } else { u[o] = x & 255; u[o + 1] = (x >> 8) & 255; u[o + 2] = (x >> 16) & 255; o += 3; } }
  return new Blob([b], { type: 'audio/wav' });
}

// ---- MP3 (lamejs)
async function mp3(ch, sr, opt) {
  if (!self.lamejs) importScripts('vendor/lame.min.js');
  const I = toInt(ch, 16), n = I[0].length, L = Int16Array.from(I[0]), R = Int16Array.from(I[1] || I[0]);
  const enc = new lamejs.Mp3Encoder(2, sr, opt.kbps || 192), parts = [id3(opt.title)], step = 1152 * 20;
  for (let i = 0; i < n; i += step) {
    const b = enc.encodeBuffer(L.subarray(i, i + step), R.subarray(i, i + step)); if (b.length) parts.push(new Uint8Array(b));
    progress(i / n); if ((i / step) % 8 === 0) await tick();
  }
  const f = enc.flush(); if (f.length) parts.push(new Uint8Array(f));
  return new Blob(parts, { type: 'audio/mpeg' });
}
function id3(title) { // ID3v2.4 with title + encoder, UTF-8
  const te = new TextEncoder(), frame = (id, text) => { const t = te.encode(text), b = new Uint8Array(10 + 1 + t.length); b.set(te.encode(id), 0); ss(b, 4, 1 + t.length); b[10] = 3; b.set(t, 11); return b; };
  const fr = [title ? frame('TIT2', title) : null, frame('TSSE', 'ST-1 Studio · hammi.ca')].filter(Boolean), size = fr.reduce((a, f) => a + f.length, 0);
  const out = new Uint8Array(10 + size); out.set(te.encode('ID3'), 0); out[3] = 4; ss(out, 6, size); let o = 10; for (const f of fr) { out.set(f, o); o += f.length; } return out;
  function ss(b, o, n) { b[o] = (n >> 21) & 127; b[o + 1] = (n >> 14) & 127; b[o + 2] = (n >> 7) & 127; b[o + 3] = n & 127; }
}

// ---- FLAC (16-bit, fixed predictors, partitioned Rice, best stereo mode per frame)
class Bits {
  constructor(n) { this.b = new Uint8Array(n || 1 << 20); this.p = 0; this.acc = 0; this.k = 0; }
  grow(n) { if (this.p + n + 8 > this.b.length) { const nb = new Uint8Array(Math.max(this.b.length * 2, this.p + n + 1024)); nb.set(this.b.subarray(0, this.p)); this.b = nb; } }
  put(v, n) { // n <= 24, v unsigned
    this.grow(4);
    this.acc = (this.acc * (1 << n)) + (v & ((1 << n) - 1)); this.k += n; // acc stays < 2^32 because k < 8 before each put
    while (this.k >= 8) { this.k -= 8; const d = 2 ** this.k; this.b[this.p++] = Math.floor(this.acc / d) & 255; this.acc %= d; }
  }
  putBig(v, n) { while (n > 24) { n -= 24; this.put(Math.floor(v / 2 ** n) & 0xffffff, 24); v %= 2 ** n; } this.put(v, n); }
  sput(v, n) { this.put(v < 0 ? v + 2 ** n : v, n); }
  unary(q) { while (q >= 24) { this.put(0, 24); q -= 24; } this.put(1, q + 1); }
  align() { if (this.k) this.put(0, 8 - this.k); }
  bytes() { return this.b.subarray(0, this.p); }
}
const CRC8 = new Uint8Array(256), CRC16 = new Uint16Array(256);
for (let i = 0; i < 256; i++) { let c = i; for (let j = 0; j < 8; j++) c = c & 0x80 ? ((c << 1) ^ 0x07) & 255 : (c << 1) & 255; CRC8[i] = c; let d = i << 8; for (let j = 0; j < 8; j++) d = d & 0x8000 ? ((d << 1) ^ 0x8005) & 0xffff : (d << 1) & 0xffff; CRC16[i] = d; }
const crc8 = (u, a, b) => { let c = 0; for (let i = a; i < b; i++) c = CRC8[c ^ u[i]]; return c; };
const crc16 = (u, a, b) => { let c = 0; for (let i = a; i < b; i++) c = ((c << 8) & 0xffff) ^ CRC16[(c >> 8) ^ u[i]]; return c; };

function residual(x, order, out) { // fixed predictor residual for samples order..n-1
  const n = x.length;
  if (order === 0) for (let i = 0; i < n; i++) out[i] = x[i];
  else if (order === 1) for (let i = 1; i < n; i++) out[i] = x[i] - x[i - 1];
  else if (order === 2) for (let i = 2; i < n; i++) out[i] = x[i] - 2 * x[i - 1] + x[i - 2];
  else if (order === 3) for (let i = 3; i < n; i++) out[i] = x[i] - 3 * x[i - 1] + 3 * x[i - 2] - x[i - 3];
  else for (let i = 4; i < n; i++) out[i] = x[i] - 4 * x[i - 1] + 6 * x[i - 2] - 4 * x[i - 3] + x[i - 4];
}
const fold = v => v >= 0 ? 2 * v : -2 * v - 1;
function riceCost(sum, cnt) { let best = Infinity, bk = 0; for (let k = 0; k <= 14; k++) { const c = cnt * (k + 1) + Math.floor(sum / 2 ** k); if (c < best) { best = c; bk = k; } } return [best, bk]; }
function planResidual(res, order, n) { // choose partition order + rice params
  let bestBits = Infinity, plan = null;
  for (let po = 0; po <= 6; po++) {
    const parts = 1 << po; if (n % parts) break; const len = n / parts; if (len <= order) break;
    let bits = 6, ks = [];
    for (let p = 0; p < parts; p++) { const a = p === 0 ? order : p * len, b = (p + 1) * len; let s = 0; for (let i = a; i < b; i++) s += fold(res[i]); const [c, k] = riceCost(s, b - a); bits += 4 + c; ks.push(k); }
    if (bits < bestBits) { bestBits = bits; plan = { po, ks }; }
  }
  return [bestBits, plan];
}
function planSub(x, bps, tmp) {
  const n = x.length; let same = true; for (let i = 1; i < n; i++) if (x[i] !== x[0]) { same = false; break; }
  if (same) return { type: 'const', bits: 8 + bps };
  let best = { type: 'verbatim', bits: 8 + n * bps };
  for (let order = 0; order <= Math.min(4, n - 1); order++) {
    residual(x, order, tmp); const [rb, plan] = planResidual(tmp, order, n); if (!plan) continue;
    const bits = 8 + order * bps + rb; if (bits < best.bits) best = { type: 'fixed', order, plan, bits };
  }
  return best;
}
function writeSub(w, x, bps, s, tmp) {
  if (s.type === 'const') { w.put(0, 8); w.sput(x[0], bps); return; }
  if (s.type === 'verbatim') { w.put(2, 8); for (let i = 0; i < x.length; i++) w.sput(x[i], bps); return; }
  w.put((8 | s.order) << 1, 8);
  for (let i = 0; i < s.order; i++) w.sput(x[i], bps);
  residual(x, s.order, tmp); const n = x.length, parts = 1 << s.plan.po, len = n / parts;
  w.put(0, 2); w.put(s.plan.po, 4);
  for (let p = 0; p < parts; p++) {
    const k = s.plan.ks[p], a = p === 0 ? s.order : p * len, b = (p + 1) * len; w.put(k, 4);
    for (let i = a; i < b; i++) { const u = fold(tmp[i]), q = Math.floor(u / 2 ** k); w.unary(q); if (k) w.put(u % (2 ** k), k); }
  }
}
function utf8num(w, v) {
  if (v < 0x80) { w.put(v, 8); return; }
  const bytes = v < 0x800 ? 2 : v < 0x10000 ? 3 : v < 0x200000 ? 4 : v < 0x4000000 ? 5 : 6;
  w.put((0xff00 >> bytes) & 0xff | (v >> (6 * (bytes - 1))), 8);
  for (let i = bytes - 2; i >= 0; i--) w.put(0x80 | ((v >> (6 * i)) & 0x3f), 8);
}
async function flac(ch, sr, opt) {
  const I = toInt(ch, 16), n = I[0].length, BS = 4096, nc = 2, L = I[0], R = I[1] || I[0];
  const head = new Bits(1024), te = new TextEncoder();
  head.put(0x664c, 16); head.put(0x6143, 16); // fLaC
  // STREAMINFO
  head.put(0, 1); head.put(0, 7); head.put(34, 24);
  head.put(BS, 16); head.put(BS, 16); head.put(0, 24); head.put(0, 24);
  head.put(sr, 20); head.put(nc - 1, 3); head.put(15, 5); head.putBig(n, 36); for (let i = 0; i < 16; i++) head.put(0, 8);
  // VORBIS_COMMENT (little-endian inside)
  const vendor = te.encode('ST-1 Studio · hammi.ca'), cm = opt.title ? [te.encode('TITLE=' + opt.title)] : [];
  const le = v => [v & 255, (v >> 8) & 255, (v >> 16) & 255, (v >>> 24) & 255];
  const vc = [...le(vendor.length), ...vendor, ...le(cm.length)]; for (const c of cm) vc.push(...le(c.length), ...c);
  head.put(1, 1); head.put(4, 7); head.put(vc.length, 24); for (const b of vc) head.put(b, 8);
  const parts = [head.bytes().slice()], srCode = { 44100: 9, 48000: 10, 32000: 8, 88200: 11, 96000: 12 }[sr] || 0;
  const tmp = new Int32Array(BS), M = new Int32Array(BS), S = new Int32Array(BS), w = new Bits(BS * 8);
  let frame = 0;
  for (let at = 0; at < n; at += BS, frame++) {
    const len = Math.min(BS, n - at), l = L.subarray(at, at + len), r = R.subarray(at, at + len), m = M.subarray(0, len), sd = S.subarray(0, len);
    for (let i = 0; i < len; i++) { m[i] = (l[i] + r[i]) >> 1; sd[i] = l[i] - r[i]; }
    const t = tmp.subarray(0, len), pl = planSub(l, 16, t), pr = planSub(r, 16, t), pm = planSub(m, 16, t), ps = planSub(sd, 17, t);
    const modes = [[1, l, 16, pl, r, 16, pr], [8, l, 16, pl, sd, 17, ps], [9, sd, 17, ps, r, 16, pr], [10, m, 16, pm, sd, 17, ps]];
    let mode = modes[0]; for (const md of modes) if (md[3].bits + md[6].bits < mode[3].bits + mode[6].bits) mode = md;
    w.p = 0; w.acc = 0; w.k = 0;
    w.put(0x3ffe, 14); w.put(0, 1); w.put(0, 1); w.put(7, 4); w.put(srCode, 4); w.put(mode[0], 4); w.put(4, 3); w.put(0, 1);
    utf8num(w, frame); w.put(len - 1, 16);
    if (srCode === 0) { /* rate taken from STREAMINFO */ }
    w.put(crc8(w.b, 0, w.p), 8);
    writeSub(w, mode[1], mode[2], mode[3], t); writeSub(w, mode[4], mode[5], mode[6], t);
    w.align(); const c16 = crc16(w.b, 0, w.p); w.put(c16 >> 8, 8); w.put(c16 & 255, 8);
    parts.push(w.bytes().slice());
    progress(at / n); if (frame % 24 === 0) await tick();
  }
  return new Blob(parts, { type: 'audio/flac' });
}

// ---- OGG Opus (WebCodecs) at 48 kHz
const CRC32 = new Uint32Array(256);
for (let i = 0; i < 256; i++) { let c = i << 24; for (let j = 0; j < 8; j++) c = c & 0x80000000 ? (c << 1) ^ 0x04c11db7 : c << 1; CRC32[i] = c >>> 0; }
function oggPage(packets, granule, serial, seq, flags) {
  const seg = []; for (const p of packets) { let l = p.length; while (l >= 255) { seg.push(255); l -= 255; } seg.push(l); }
  const size = 27 + seg.length + packets.reduce((a, p) => a + p.length, 0), b = new Uint8Array(size), v = new DataView(b.buffer);
  b.set([79, 103, 103, 83], 0); b[4] = 0; b[5] = flags;
  v.setUint32(6, granule % 2 ** 32, true); v.setUint32(10, Math.floor(granule / 2 ** 32), true); v.setUint32(14, serial, true); v.setUint32(18, seq, true);
  b[26] = seg.length; b.set(seg, 27); let o = 27 + seg.length; for (const p of packets) { b.set(p, o); o += p.length; }
  let c = 0; for (let i = 0; i < size; i++) c = ((c << 8) ^ CRC32[((c >>> 24) ^ b[i]) & 255]) >>> 0; v.setUint32(22, c, true);
  return b;
}
async function opus(ch, sr, opt) {
  if (typeof AudioEncoder === 'undefined') throw new Error('This browser can’t make OGG files');
  if (sr !== 48000) throw new Error('OGG needs 48 kHz audio');
  const n = ch[0].length, chunks = []; let preSkip = 312, err = null;
  const enc = new AudioEncoder({ output: (c, meta) => { const d = new Uint8Array(c.byteLength); c.copyTo(d); chunks.push({ d, dur: Math.round((c.duration || 20000) * 48 / 1000) }); const desc = meta && meta.decoderConfig && meta.decoderConfig.description; if (desc && desc.byteLength >= 12) { const u = new Uint8Array(desc.buffer || desc, desc.byteOffset || 0); if (u[0] === 79) preSkip = u[10] | (u[11] << 8); } }, error: e => { err = e; } });
  enc.configure({ codec: 'opus', sampleRate: 48000, numberOfChannels: 2, bitrate: (opt.kbps || 160) * 1000 });
  const step = 48000; // 1 s per AudioData
  for (let i = 0; i < n; i += step) {
    const len = Math.min(step, n - i), planar = new Float32Array(len * 2); planar.set(ch[0].subarray(i, i + len), 0); planar.set((ch[1] || ch[0]).subarray(i, i + len), len);
    enc.encode(new AudioData({ format: 'f32-planar', sampleRate: 48000, numberOfFrames: len, numberOfChannels: 2, timestamp: Math.round(i / 48 * 1000), data: planar }));
    progress(i / n * 0.9); if (enc.encodeQueueSize > 8) await new Promise(r => setTimeout(r, 5));
  }
  await enc.flush(); enc.close(); if (err) throw err;
  const te = new TextEncoder(), serial = (Math.random() * 2 ** 32) >>> 0, pages = [];
  const head = new Uint8Array(19); head.set(te.encode('OpusHead'), 0); head[8] = 1; head[9] = 2; head[10] = preSkip & 255; head[11] = preSkip >> 8; new DataView(head.buffer).setUint32(12, 48000, true);
  const vendor = te.encode('ST-1 Studio · hammi.ca'), cm = opt.title ? [te.encode('TITLE=' + opt.title)] : [];
  const tags = new Uint8Array(8 + 4 + vendor.length + 4 + cm.reduce((a, c) => a + 4 + c.length, 0)), tv = new DataView(tags.buffer); tags.set(te.encode('OpusTags'), 0); tv.setUint32(8, vendor.length, true); tags.set(vendor, 12); let o = 12 + vendor.length; tv.setUint32(o, cm.length, true); o += 4; for (const c of cm) { tv.setUint32(o, c.length, true); tags.set(c, o + 4); o += 4 + c.length; }
  let seq = 0; pages.push(oggPage([head], 0, serial, seq++, 2), oggPage([tags], 0, serial, seq++, 0));
  let gran = 0, batch = [], segs = 0; const total = preSkip + n;
  for (let i = 0; i < chunks.length; i++) {
    const { d, dur } = chunks[i], ns = Math.floor(d.length / 255) + 1;
    if (segs + ns > 255 || batch.length >= 50) { pages.push(oggPage(batch, Math.min(gran, total), serial, seq++, 0)); batch = []; segs = 0; }
    batch.push(d); segs += ns; gran += dur;
  }
  pages.push(oggPage(batch, total, serial, seq++, 4)); progress(1);
  return new Blob(pages, { type: 'audio/ogg' });
}
