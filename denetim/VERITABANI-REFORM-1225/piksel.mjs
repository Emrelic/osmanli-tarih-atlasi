// Kullanım: node piksel.mjs <kiyas.mjs çıktı dizini> — eski/yeni PNG çiftlerinde farklı piksel sayısı.
import { readdirSync, readFileSync } from "node:fs";
import { inflateSync } from "node:zlib";
import { join } from "node:path";
function coz(b) {
  let i = 8, W, H, bpp; const id = [];
  while (i < b.length) {
    const n = b.readUInt32BE(i), t = b.toString("latin1", i + 4, i + 8), d = b.subarray(i + 8, i + 8 + n);
    if (t === "IHDR") { W = d.readUInt32BE(0); H = d.readUInt32BE(4); bpp = d[9] === 6 ? 4 : 3; }
    if (t === "IDAT") id.push(d);
    i += 12 + n;
  }
  const h = inflateSync(Buffer.concat(id)), s = W * bpp, o = Buffer.alloc(s * H);
  for (let y = 0; y < H; y++) {
    const f = h[y * (s + 1)];
    for (let x = 0; x < s; x++) {
      const a = x >= bpp ? o[y * s + x - bpp] : 0, u = y ? o[(y - 1) * s + x] : 0, c = x >= bpp && y ? o[(y - 1) * s + x - bpp] : 0;
      let p = 0;
      if (f === 1) p = a; else if (f === 2) p = u; else if (f === 3) p = (a + u) >> 1;
      else if (f === 4) { const q = a + u - c, A = Math.abs(q - a), U = Math.abs(q - u), C = Math.abs(q - c); p = A <= U && A <= C ? a : U <= C ? u : c; }
      o[y * s + x] = h[y * (s + 1) + 1 + x] + p;
    }
  }
  return { W, H, bpp, o };
}
const d = process.argv[2];
for (const e of readdirSync(d).filter(x => x.endsWith("_eski.png")).sort()) {
  const a = coz(readFileSync(join(d, e))), b = coz(readFileSync(join(d, e.replace("_eski", "_yeni"))));
  let n = 0, buyuk = 0, kx0 = 1e9, ky0 = 1e9, kx1 = 0, ky1 = 0;
  for (let k = 0; k < a.o.length; k += a.bpp) {
    const f = Math.max(Math.abs(a.o[k] - b.o[k]), Math.abs(a.o[k + 1] - b.o[k + 1]), Math.abs(a.o[k + 2] - b.o[k + 2]));
    if (!f) continue;
    n++; if (f > 16) buyuk++;
    const p = k / a.bpp, x = p % a.W, y = (p / a.W) | 0;
    kx0 = Math.min(kx0, x); kx1 = Math.max(kx1, x); ky0 = Math.min(ky0, y); ky1 = Math.max(ky1, y);
  }
  console.log(e.replace("_eski.png", "").padEnd(28), "farklı piksel", n, "/", a.W * a.H, "· belirgin (>16)", buyuk, n ? `· kutu ${kx0},${ky0}-${kx1},${ky1}` : "");
}
