// acik.tsv adaylarını ham gövdede sınar: boşluk ortası günü ile boşluğun kapandığı gün arasında, hattın 80 km çevresinde
// en yakın yerleşimin sahibi AYNI kaldığı hâlde ham gövdede el değiştiren alan (km2).
global.window = global; const fs = require("fs"), W = process.cwd();
for (const f of fs.readdirSync("data").filter(x => /^(yerlesimler|d_sinirlar).*[.]js$/.test(x))) try { require(W + "/data/" + f); } catch (e) { }
const ham = new Map(), Y = new Map();
const gez = v => { if (Array.isArray(v)) v.forEach(gez); else if (v && typeof v === "object") { if (v.id && v.taraflar) ham.set(v.id, v); else if (v.ad && v.lat !== undefined && (v.s || v.d)) Y.set(v.ad + v.lat, v); else Object.values(v).forEach(gez); } };
for (const k of Object.keys(global)) if (/SINIR|YERLES/i.test(k)) gez(global[k]);
const YL = [...Y.values()];
require(W + "/data/devlet_harita_ust.js"); const D = global.DEVLET_HARITA, halka = global.DEVLET_PARCA_HALKA;
for (const f of ["devlet_parcalar.js", "devlet_parcalar_2.js"]) require(W + "/data/" + f);
let b = global.__DP_B64 + (global.__DP_B64_2 || ""); global.__DP_B64 = global.__DP_B64_2 = null; const u = Buffer.from(b, "base64"); b = null;
let i = 0; const v = () => { let z = 0, k = 0, c; do { c = u[i++]; z |= (c & 0x7f) << k; k += 7; } while (c & 0x80); return (z & 1) ? -((z + 1) >>> 1) : (z >>> 1); };
const n = v(), P = new Array(n), B = new Array(n);
for (let h = 0; h < n; h++) { const m = v(), r = new Int32Array(m * 2); let x = 0, y = 0, a = 1e9, c = -1e9, e = 1e9, g = -1e9; for (let p = 0; p < m; p++) { x += v(); y += v(); r[2 * p] = x; r[2 * p + 1] = y; if (x < a) a = x; if (x > c) c = x; if (y < e) e = y; if (y > g) g = y; } P[h] = r; B[h] = [a, c, e, g]; }
const ic = (x, y, h) => { const q = B[h]; if (x < q[0] || x > q[1] || y < q[2] || y > q[3]) return false; const r = P[h]; let c = false; for (let k = 0, j = r.length - 2; k < r.length; j = k, k += 2) { const b1 = r[k + 1], e1 = r[j + 1]; if ((b1 > y) !== (e1 > y) && x < (r[j] - r[k]) * (y - b1) / (e1 - b1) + r[k]) c = !c; } return c; };
const govde = (gun, kt) => { const G = []; for (const d of D) for (const q of d.dnm) if (q.f <= gun && q.t > gun) for (const p of (q.g.coordinates || q.g)) { const z = halka[p]; if (!z) continue; const o = B[z[0]]; if (o[1] > kt[0] * 1000 && o[0] < kt[1] * 1000 && o[3] > kt[2] * 1000 && o[2] < kt[3] * 1000) G.push([d.id, z]); } return (x, y) => { x *= 1000; y *= 1000; for (const [id, z] of G) if (ic(x, y, z[0]) && !z.slice(1).some(h => ic(x, y, h))) return id; return null; }; };
const pad = (s, d) => !s ? d : (s = String(s), s.length === 4 ? s + "-01-01" : s.length === 7 ? s + "-01" : s);
const gn = s => Date.parse(s) / 864e5, tr = x => new Date(Math.floor(x) * 864e5).toISOString().slice(0, 10);
const sahip = (y, a) => { const z = (y.s || []).find(z => pad(z.f, "0") <= a && a < pad(z.t, "9999")); if (z) return z.d; if ((y.d || []).some(z => pad(z.f, "0") <= a && a < pad(z.t, "9999"))) return "OSMANLI"; return null; };
require(W + "/data/devletler.js"); const HA = new Map(); const gd = v => { if (Array.isArray(v)) v.forEach(gd); else if (v && typeof v === "object") { if (v.id) { if (v.harita) HA.set(v.id, v.harita); } else Object.values(v).forEach(gd); } }; gd(global.DEVLETLER); const kok = x => HA.get(x) || x; const es = (p, q) => p && q && kok(p) === kok(q); console.error("harita takma ad", HA.size);
const sat = fs.readFileSync(process.argv[2], "utf8").trim().split("\n"); const cik = [];
for (const s of sat.slice(1)) {
  const c = s.split("\t"), h = ham.get(c[0]), f = gn(c[7]), t = gn(c[8]); const orta = tr((f + t) / 2), son = c[6] === "GEÇ BAŞLIYOR" ? tr(t + 1) : tr(f - 1), yakin = c[6] === "GEÇ BAŞLIYOR" ? tr(t - 1) : tr(f + 1);
  const pts = (Array.isArray(h.hat[0][0]) ? h.hat : [h.hat]).flat(); const xs = pts.map(q => q[0]), ys = pts.map(q => q[1]);
  const orta_y = (Math.min(...ys) + Math.max(...ys)) / 2, cs = Math.cos(orta_y * Math.PI / 180) * 111.32; const dx = 80 / cs, dy = 0.72;
  const kt = [Math.min(...xs) - dx, Math.max(...xs) + dx, Math.min(...ys) - dy, Math.max(...ys) + dy];
  const ad = Math.max(5, Math.sqrt((kt[1] - kt[0]) * cs * (kt[3] - kt[2]) * 110.57 / 9000)); // km adım
  const g1 = govde(yakin, kt), g2 = govde(son, kt); const yk = YL.filter(y => y.lon > kt[0] - 3 && y.lon < kt[1] + 3 && y.lat > kt[2] - 3 && y.lat < kt[3] + 3).map(y => [y, sahip(y, yakin), sahip(y, son)]).filter(z => z[1] || z[2]);
  const seyrek = pts.filter((_, k) => k % Math.max(1, Math.floor(pts.length / 300)) === 0); let hucre = 0; const say = {};
  for (let y = kt[2]; y < kt[3]; y += ad / 110.57) for (let x = kt[0]; x < kt[1]; x += ad / cs) {
    if (!seyrek.some(q => Math.hypot((q[0] - x) * cs, (q[1] - y) * 110.57) < 80)) continue;
    const a = g1(x, y), e = g2(x, y); if (!a || !e || a === e) continue;
    let m = 1e9, z = null; for (const q of yk) { const w = Math.hypot((q[0].lon - x) * cs, (q[0].lat - y) * 110.57); if (w < m) { m = w; z = q; } }
    if (!z || z[1] !== z[2] || !es(z[1], e)) continue; let mb = 1e9; for (const q of yk) if (q[1] && es(q[1], a)) { const w = Math.hypot((q[0].lon - x) * cs, (q[0].lat - y) * 110.57); if (w < mb) mb = w; } if (mb < 1.5 * m) continue; hucre++; const k = a + ">" + e; say[k] = (say[k] || 0) + 1;
  }
  cik.push([hucre * ad * ad, s, Object.entries(say).sort((p, q) => q[1] - p[1]).slice(0, 3).map(q => q[0] + " " + Math.round(q[1] * ad * ad)).join("; ") || "-", yakin + " / " + son]);
}
cik.sort((x, y) => y[0] - x[0]);
console.log("leke_km2\t" + sat[0] + "\tel_degistiren (bosluktaki>dogru gun) km2\tkiyas_gunleri"); for (const c of cik) console.log(Math.round(c[0]) + "\t" + c.slice(1).join("\t"));
