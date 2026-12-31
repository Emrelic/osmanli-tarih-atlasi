// Açık uçlu hat taraması: L yürürlükte, L'nin ucuna değen Q (ortak taraf >=1) o gün yürürlükte değil, Q'nun güzergâhı başka hatla örtülmüyor
// ve Q'nun iki tarafı o gün Q çevresinde yerleşim tutuyor. Çıktı TSV.
global.window = global; const fs = require("fs"), W = process.cwd();
for (const f of fs.readdirSync("data").filter(x => /^(yerlesimler|d_sinirlar).*[.]js$/.test(x))) try { require(W + "/data/" + f); } catch (e) { console.error("OKUNAMADI", f, e.message); }
const ham = new Map(), Y = new Map(), dosya = {};
for (const f of fs.readdirSync("data").filter(x => /^d_sinirlar.*[.]js$/.test(x))) { const t = fs.readFileSync("data/" + f, "utf8").split("\n"); t.forEach((s, i) => { for (const m of s.matchAll(/"?id"?\s*:\s*"([^"]+)"/g)) dosya[m[1]] ??= f + ":" + (i + 1); }); }
const gez = v => { if (Array.isArray(v)) v.forEach(gez); else if (v && typeof v === "object") { if (v.id && v.taraflar) ham.set(v.id, v); else if (v.ad && v.lat !== undefined && (v.s || v.d)) Y.set(v.ad + v.lat, v); else Object.values(v).forEach(gez); } };
for (const k of Object.keys(global)) if (/SINIR|YERLES/i.test(k)) gez(global[k]);
const pad = (s, d) => { if (!s) return d; s = String(s); return s.length === 4 ? s + "-01-01" : s.length === 7 ? s + "-01" : s; };
const gn = s => Date.parse(s) / 864e5, tr = n => new Date(n * 864e5).toISOString().slice(0, 10);
const elenen = {}; const el = k => elenen[k] = (elenen[k] || 0) + 1;
const H = [];
for (const h of ham.values()) {
  const s = h.sinif || h.kategori;
  if (!["C", "D", "E", "F"].includes(s)) { el("sınıf " + s); continue; }
  if (!h.sol_taraf || h.taraflar.length !== 2) { el("sol_taraf yok"); continue; }
  if (h.taraflar.some(x => /^osmanli/i.test(x))) { el("Osmanlı taraf"); continue; }
  if (!h.hat || !h.hat.length) { el("geometri yok"); continue; }
  const p = Array.isArray(h.hat[0][0]) ? h.hat : [h.hat];
  const f = gn(pad(h.f, "1281-01-01")), t = gn(pad(h.t, "2026-12-31")); if (!(t > f)) { el("ters pencere"); continue; }
  const n = p.flat(); const x = n.map(q => q[0]), y = n.map(q => q[1]);
  H.push({ id: h.id, tar: h.taraflar, s, f, t, p, n, uc: p.flatMap(q => [q[0], q[q.length - 1]]), k: [Math.min(...x), Math.max(...x), Math.min(...y), Math.max(...y)] });
}
console.error("hat kaydı", ham.size, "taranan", H.length, "yerleşim", Y.size, "elenen", JSON.stringify(elenen));
const km = (a, b) => Math.hypot((a[0] - b[0]) * Math.cos((a[1] + b[1]) * Math.PI / 360) * 111.32, (a[1] - b[1]) * 110.57);
const dk = (q, L) => { let m = 1e9; for (const p of L.p) for (let i = 0; i < p.length - 1; i++) { const c = Math.cos(q[1] * Math.PI / 180) * 111.32, ax = (p[i][0] - q[0]) * c, ay = (p[i][1] - q[1]) * 110.57, dx = (p[i + 1][0] - p[i][0]) * c, dy = (p[i + 1][1] - p[i][1]) * 110.57; const u = Math.max(0, Math.min(1, -(ax * dx + ay * dy) / (dx * dx + dy * dy || 1))); const e = Math.hypot(ax + u * dx, ay + u * dy); if (e < m) m = e; } return m; };
const yakinK = (q, L, d) => q[0] > L.k[0] - d && q[0] < L.k[1] + d && q[1] > L.k[2] - d && q[1] < L.k[3] + d;
const uz = L => L.p.reduce((s, p) => { for (let i = 0; i < p.length - 1; i++) s += km(p[i], p[i + 1]); return s; }, 0);
const YL = [...Y.values()];
const sahipVar = (d, Q, g) => { const a = tr(g); return YL.find(y => yakinK([y.lon, y.lat], Q, 1.2) && (y.s || []).some(z => z.d === d && pad(z.f, "0") <= a && a < pad(z.t, "9999")) && dk([y.lon, y.lat], Q) < 80); };
const out = [];
for (const Q of H) {
  const boy = uz(Q); if (boy < 20) continue;
  const kom = H.filter(L => L !== Q && L.tar.some(x => Q.tar.includes(x)) && (L.uc.some(u => yakinK(u, Q, 0.1) && dk(u, Q) < 3)));
  if (!kom.length) continue;
  // Q dışında kalan zaman dilimleri: komşuların kırılmalarıyla böl
  const g = [...new Set([...H.filter(L => L.k[0] < Q.k[1] + .1 && L.k[1] > Q.k[0] - .1 && L.k[2] < Q.k[3] + .1 && L.k[3] > Q.k[2] - .1).flatMap(L => [L.f, L.t]), Q.f, Q.t])].sort((a, b) => a - b);
  const orn = Q.n.filter((_, i) => i % Math.max(1, Math.floor(Q.n.length / 25)) === 0); let son = null;
  for (let i = 0; i < g.length - 1; i++) {
    const a = (g[i] + g[i + 1]) / 2; if (a >= Q.f && a < Q.t) continue;
    const L = kom.filter(z => z.f <= a && a < z.t); if (!L.length) continue;
    const ak = H.filter(z => z.f <= a && a < z.t);
    const acik = orn.filter(q => !ak.some(z => yakinK(q, z, 0.15) && dk(q, z) < 8)).length / orn.length; if (acik < 0.5) continue;
    const [s1, s2] = Q.tar.map(d => sahipVar(d, Q, a)); if (!s1 || !s2) continue;
    const r = { Q, boy, f: g[i], t: g[i + 1], L: L.map(z => z.id), ayni: L.some(z => z.tar.every(x => Q.tar.includes(x))), acik, ta: s1.ad + "/" + s2.ad };
    if (son && son.t === r.f && String(son.L) === String(r.L)) son.t = r.t; else { out.push(r); son = r; }
  }
}
// aynı Q'nun bitişik dilimlerini topla
const grup = new Map(); for (const r of out) { const k = r.Q.id + (r.t <= r.Q.f ? "önce" : "sonra"); (grup.get(k) || grup.set(k, []).get(k)).push(r); }
const satir = [...grup.entries()].map(([k, a]) => { const Q = a[0].Q; return { gun: a.reduce((s, r) => s + r.t - r.f, 0), s: [Q.id, dosya[Q.id] || "?", Q.tar.join("/"), Q.s, tr(Q.f), tr(Q.t), k.endsWith("önce") ? "GEÇ BAŞLIYOR" : "ERKEN BİTİYOR", tr(a[0].f), tr(a[a.length - 1].t), Math.round(a.reduce((s, r) => s + r.t - r.f, 0)), Math.round(a[0].boy), a.some(r => r.ayni) ? "aynı çift" : "ortak taraf", [...new Set(a.flatMap(r => r.L))].join(", "), a[0].ta] }; });
satir.sort((x, y) => (x.s[6] < y.s[6] ? 1 : x.s[6] > y.s[6] ? -1 : 0) || y.gun * y.s[10] - x.gun * x.s[10]);
console.log(["hat", "dosya_satir", "taraflar", "sinif", "f", "t", "tur", "bosluk_ilk", "bosluk_son", "bosluk_gun", "uzunluk_km", "komsu_turu", "yururlukteki_komsular", "tanik_yerlesim"].join("\t"));
for (const r of satir) console.log(r.s.join("\t"));
