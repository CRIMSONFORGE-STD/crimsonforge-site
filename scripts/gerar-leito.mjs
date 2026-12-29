// Gera as imagens do leito de carvão do topo do site (src/assets/leito-forja*.webp).
// Só é preciso rodar para mudar o carvão. O sharp não é dependência do site:
//   npm install --no-save sharp
//   node scripts/gerar-leito.mjs
//
// Cada carvão é uma pedra irregular num campo de distância, visto de cima com ray marching.
// O resultado são 4 faixas em tons de cinza, de cima para baixo: superfície fria, temperatura,
// luz recebida das frestas e um número por carvão. O shader em src/lib/coalBed.ts junta as quatro.
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { fileURLToPath } from 'node:url';
import os from 'node:os';

// Medidas do leito, em unidades de tela: a logo fica sobre x = 0. Iguais às de coalBed.ts.
const RES = 2.6, XL = -1650, XR = 700, VTOP = 100, VBOT = -36;
const W = Math.round((XR - XL) * RES / 2) * 2, H = Math.round((VTOP - VBOT) * RES);
const TH = 24 * Math.PI / 180, C = Math.cos(TH), Sn = Math.sin(TH);
let seed = 20261229; const rnd = () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const R = (a, b) => a + rnd() * (b - a);
const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, ss = (a, b, v) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); };
const hash = (x, y, z) => { let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(z, 2147483647 ^ 0x5bd1e995) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const noise = (x, y, z) => { const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z); let u = x - i, v = y - j, w = z - k; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); w = w * w * (3 - 2 * w);
  const L = (a, b, t) => a + (b - a) * t;
  return L(L(L(hash(i, j, k), hash(i + 1, j, k), u), L(hash(i, j + 1, k), hash(i + 1, j + 1, k), u), v), L(L(hash(i, j, k + 1), hash(i + 1, j, k + 1), u), L(hash(i, j + 1, k + 1), hash(i + 1, j + 1, k + 1), u), v), w); };
const fbm = (x, y, z, o = 4) => { let a = 0.5, s = 0; for (let i = 0; i < o; i++) { s += a * noise(x, y, z); x = x * 2.03 + 7.1; y = y * 2.03 + 3.7; z = z * 2.03 + 5.3; a *= 0.5; } return s; };
// distância até a borda das células: rachaduras do carvão
const cracks = (x, y, z) => { const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z); let a = 9, b = 9; for (let dx = -1; dx < 2; dx++) for (let dy = -1; dy < 2; dy++) for (let dz = -1; dz < 2; dz++) { const X = i + dx, Y = j + dy, Z = k + dz; const px = X + hash(X, Y, Z) - x, py = Y + hash(X + 57, Y, Z) - y, pz = Z + hash(X, Y + 91, Z) - z; const d = Math.sqrt(px * px + py * py + pz * pz); if (d < a) { b = a; a = d; } else if (d < b) b = d; } return b - a; };
const mound = (x) => 9 + 41 * Math.exp(-((x / 285) ** 2)) + 5 * Math.sin(x * 0.013 + 1) + 3 * Math.sin(x * 0.041);
const bed = (x, z) => mound(x) * clamp(1.02 - ((z + 8) / 118) ** 2, 0, 1);

const lumps = [];
const add = (x, z, r, lift) => {
  const q = [R(-1, 1), R(-1, 1), R(-1, 1), R(-1, 1)], n = Math.hypot(...q); const [a, b, c, d] = q.map((v) => v / n);
  const m = [1 - 2 * (c * c + d * d), 2 * (b * c - a * d), 2 * (b * d + a * c), 2 * (b * c + a * d), 1 - 2 * (b * b + d * d), 2 * (c * d - a * b), 2 * (b * d - a * c), 2 * (c * d + a * b), 1 - 2 * (b * b + c * c)];
  const P = []; const hx = R(0.72, 1), hy = R(0.45, 0.72), hz = R(0.5, 0.85);
  for (const [nx, ny, nz, h] of [[1, 0, 0, hx], [-1, 0, 0, hx * R(0.8, 1)], [0, 1, 0, hy], [0, -1, 0, hy], [0, 0, 1, hz], [0, 0, -1, hz * R(0.8, 1)]]) { const v = [nx + R(-0.22, 0.22), ny + R(-0.22, 0.22), nz + R(-0.22, 0.22)], l = Math.hypot(...v); P.push(v[0] / l, v[1] / l, v[2] / l, h); }
  for (let i = 0; i < 5; i++) { const v = [R(-1, 1), R(-1, 1), R(-1, 1)], l = Math.hypot(...v); P.push(v[0] / l, v[1] / l, v[2] / l, R(0.6, 0.86)); }
  lumps.push({ x, z, y: bed(x, z) + lift, r, m, P: Float64Array.from(P), id: lumps.length, hot: R(-0.2, 0.2) + (rnd() < 0.13 ? 0.24 : 0), ash: R(0, 1), cr: rnd() < 0.45 ? R(0.35, 1) : 0, ph: rnd(), o: [R(0, 90), R(0, 90), R(0, 90)] });
};
const place = (n, r0, r1, l0, l1, gap) => { const got = []; for (let i = 0; i < n * 12 && got.length < n; i++) { const x = R(XL - 30, XR + 30), z = R(-78, 104), r = r0 + (r1 - r0) * rnd() ** 1.8; if (got.some((g) => (g[0] - x) ** 2 + (g[1] - z) ** 2 < ((g[2] + r) * gap) ** 2)) continue; got.push([x, z, r]); add(x, z, r, R(l0, l1)); } };
place(1175, 13, 25, -9, -3, 0.62);
place(810, 11, 27, 1, 7, 0.74);
place(550, 5, 10, 3, 9, 0.9);
place(340, 2.2, 4, 3, 10, 0.9);
const CELL = 24, NX = Math.ceil((XR - XL + 160) / CELL), NZ = Math.ceil(260 / CELL), grid = Array.from({ length: NX * NZ }, () => []);
for (const l of lumps) { const e = l.r * 1.25 + 7; for (let i = Math.floor((l.x - e - XL + 80) / CELL); i <= Math.floor((l.x + e - XL + 80) / CELL); i++) for (let k = Math.floor((l.z - e + 130) / CELL); k <= Math.floor((l.z + e + 130) / CELL); k++) if (i >= 0 && k >= 0 && i < NX && k < NZ) grid[i + k * NX].push(l); }
let hit = null;
const shape = (l, x, y, z, fine) => {
  const X = (x - l.x) / l.r, Y = (y - l.y) / l.r, Z = (z - l.z) / l.r, q = X * X + Y * Y + Z * Z; if (q > 3.2) return (Math.sqrt(q) - 1.15) * l.r;
  const m = l.m, a = m[0] * X + m[3] * Y + m[6] * Z, b = m[1] * X + m[4] * Y + m[7] * Z, c = m[2] * X + m[5] * Y + m[8] * Z, P = l.P; let d = -9;
  for (let i = 0; i < P.length; i += 4) { const v = P[i] * a + P[i + 1] * b + P[i + 2] * c - P[i + 3], h = clamp(0.5 + (v - d) / 0.2); d = d + (v - d) * h + 0.1 * h * (1 - h); }
  if (d < 0.25) { const o = l.o, k = Math.min(1, l.r / 9); d += (fbm(a * 1.9 + o[0], b * 1.9 + o[1], c * 1.9 + o[2], 3) - 0.44) * 0.3; if (fine) { d += (fbm(a * 7 + o[1], b * 7 + o[2], c * 7 + o[0], 3) - 0.44) * 0.11 * k; if (l.cr) { const w = fbm(a * 3 + o[0], b * 3, c * 3, 2) * 0.7, cr = cracks(a * 1.25 + o[2] + w, b * 1.7 + o[0] + w, c * 1.25 + o[1]); d += (1 - ss(0, 0.09, cr)) * 0.06 * k * l.cr; } } }
  return d * l.r;
};
const sdf = (x, y, z, fine) => { hit = null; let d = (y - (bed(x, z) - 15)) * 0.8; const i = Math.floor((x - XL + 80) / CELL), k = Math.floor((z + 130) / CELL); if (i < 0 || k < 0 || i >= NX || k >= NZ) return Math.min(d, 9); const g = grid[i + k * NX]; let m = 7; for (let n = 0; n < g.length; n++) { const v = shape(g[n], x, y, z, fine); if (v < d) { d = v; hit = g[n]; } } return Math.min(d, m); };

function row(j) {
  const out = new Float32Array(W * 4); const v = VTOP - (j + 0.5) / RES;
  for (let i = 0; i < W; i++) {
    const u = (i + 0.5) / RES + XL; let s = 0, ok = false; const y0 = v * C + 150 * Sn, z0 = -v * Sn + 150 * C;
    for (let n = 0; n < 110; n++) { const d = sdf(u, y0 - s * Sn, z0 - s * C, true); if (d < 0.05) { ok = true; break; } s += d * 0.72; if (s > 330) break; }
    if (!ok) continue;
    const x = u, y = y0 - s * Sn, z = z0 - s * C; if (z < -104 || z > 122) continue; const l = hit;
    const e = 0.35; let nx = 0, ny = 0, nz = 0;
    for (const [a, b, c] of [[1, -1, -1], [-1, -1, 1], [-1, 1, -1], [1, 1, 1]]) { const d = sdf(x + a * e, y + b * e, z + c * e, true); nx += a * d; ny += b * d; nz += c * d; }
    const nl = Math.hypot(nx, ny, nz) || 1; nx /= nl; ny /= nl; nz /= nl;
    // oclusão curta (rachadura, contato) e longa (fresta entre carvões)
    let near = 0, far = 0; for (let q = 1; q <= 4; q++) { const h = q * 0.8; near += Math.max(0, h - sdf(x + nx * h, y + ny * h, z + nz * h, false)) / h; }
    for (let q = 1; q <= 5; q++) { const h = 1.5 + q * 3; far += Math.max(0, h * 0.85 - sdf(x + nx * h * 0.7, y + (ny * 0.7 + 0.5) * h, z + (nz * 0.7 + 0.12) * h, false)) / h; }
    near = clamp(near / 4); far = clamp(far / 3.6);
    let E, shade, bounce, ph = 0.5;
    if (!l) { const g = fbm(x * 0.16, 9, z * 0.16, 4), g2 = fbm(x * 0.5, 3, z * 0.5, 3); E = clamp(0.38 + (g - 0.44) * 1.5 + (g2 - 0.44) * 0.7 + far * 0.2, 0.1, 0.92); shade = 0.03 + 0.08 * g2; bounce = 0.7; }
    else {
      const X = (x - l.x) / l.r, Y = (y - l.y) / l.r, Z = (z - l.z) / l.r, m = l.m, o = l.o; const a = m[0] * X + m[3] * Y + m[6] * Z, b = m[1] * X + m[4] * Y + m[7] * Z, c = m[2] * X + m[5] * Y + m[8] * Z;
      const w = fbm(a * 3 + o[0], b * 3, c * 3, 2) * 0.7, cr = l.cr ? l.cr * (1 - ss(0, 0.1, cracks(a * 1.25 + o[2] + w, b * 1.7 + o[0] + w, c * 1.25 + o[1]))) * ss(0.36, 0.56, fbm(a * 1.5 + o[2], b * 1.5, c * 1.5, 2)) : 0;
      const f1 = fbm(a * 2.6 + o[1], b * 2.6 + o[0], c * 2.6 + o[2], 4), f2 = fbm(a * 11 + o[0], b * 11 + o[1], c * 11 + o[2], 3), big = fbm(x * 0.012 + 40, z * 0.014, 3, 3);
      const open = clamp(ny * 0.75 + 0.35) * (1 - far);
      const ash = clamp(ss(0.3, 0.62, f1 + open * 0.3 - 0.12 + (l.ash - 0.5) * 0.3) * open * 1.25);
      ph = l.ph;
      E = 0.06 + 0.66 * far + 0.1 * near + 0.24 * cr * (0.25 + far) + l.hot + (big - 0.44) * 0.7 + (f1 - 0.44) * 0.55 + (f2 - 0.44) * 0.2 - ash * 0.3 - open * 0.2 + (l.r < 9 ? 0.05 : 0);
      const light = clamp(ny * 0.72 + nz * 0.34 - nx * 0.2) * 0.85 + 0.15;
      shade = (0.07 + 0.07 * f2 + ash * (0.5 + 0.35 * f2)) * light * (1 - far * 0.85) * (1 - near * 0.4) * (1 - cr * 0.5);
      bounce = clamp((0.25 + 0.75 * clamp(0.55 - ny * 0.6)) * (far * 1.25 + 0.06)) * (0.5 + f2 + ash * 0.4);
    }
    const p = i * 4; out[p] = clamp(shade * 1.5); out[p + 1] = clamp(E); out[p + 2] = clamp(bounce); out[p + 3] = 0.25 + 0.75 * ph;
  }
  return out;
}
if (!isMainThread) { const { rows } = workerData; for (const j of rows) parentPort.postMessage([j, row(j)]); process.exit(0); }
const t0 = Date.now(), N = Math.max(1, Math.min(12, os.cpus().length - 2)), img = new Float32Array(W * H * 4);
await Promise.all(Array.from({ length: N }, (_, n) => new Promise((done, bad) => { const rows = []; for (let j = n; j < H; j += N) rows.push(j); const w = new Worker(new URL(import.meta.url), { workerData: { rows, RES } }); w.on('message', ([j, d]) => img.set(d, j * W * 4)); w.on('exit', done); w.on('error', bad); })));
const { default: sharp } = await import('sharp');
const bands = [0, 1, 2, 3].map((c) => { const b = Buffer.alloc(W * H); for (let i = 0; i < W * H; i++) b[i] = Math.round(img[i * 4 + c] * 255); return b; });
const save = async (name, x0, x1, res, quality) => {
  const w = Math.round((x1 - x0) * res), h = Math.round((VTOP - VBOT) * res);
  const out = await Promise.all(bands.map((b) => sharp(b, { raw: { width: W, height: H, channels: 1 } })
    .extract({ left: Math.round((x0 - XL) * RES), top: 0, width: Math.round((x1 - x0) * RES), height: H })
    .resize(w, h, { kernel: 'mitchell', fit: 'fill' }).toColourspace('b-w').raw().toBuffer()));
  const file = fileURLToPath(new URL(`../src/assets/${name}.webp`, import.meta.url));
  const { size } = await sharp(Buffer.concat(out), { raw: { width: w, height: h * 4, channels: 1 } }).webp({ quality, effort: 6 }).toFile(file);
  console.log(`${name}.webp: ${w}x${h * 4}, ${Math.round(size / 1000)} kB`);
};
await save('leito-forja', XL, XR, 1.3, 52);
await save('leito-forja-celular', -500, 500, 1.2, 48);
console.log(`${lumps.length} carvões em ${((Date.now() - t0) / 1000).toFixed(1)} s`);
