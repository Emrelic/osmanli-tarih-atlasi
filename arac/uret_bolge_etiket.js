// data/bolge_etiket.js üreticisi (BOLGE-ETIKET-1211) — tekrar koşulabilir, deterministik.
//   node arac/uret_bolge_etiket.js          → yazar + kapsam raporu
//   node arac/uret_bolge_etiket.js --kuru   → yalnız rapor
// Ne zaman: yerleşim ya da devlet eklenince / sahiplik değişince / ATOM tanımı değişince.
// Yer atomu: koordinat → ülke (Natural Earth 10m) → atom. Devlet atomu: tuttuğu yerleşimler (süre ağırlıklı)
// + başkenti. Çekirdek = başkent ∪ yerleşim-yılının ≥%25'i; bütün = tuttuğu her yer.
"use strict";
const fs = require("fs"), vm = require("vm"), path = require("path");
const kok = path.join(__dirname, "..");
const oku = p => fs.readFileSync(path.join(kok, p), "utf8");

const html = oku("index.html").replace(/<!--[\s\S]*?-->/g, "");
const srcs = [...html.matchAll(/<script[^>]*src="(data\/[^"?]+)/g)].map(m => m[1])
  .filter(s => !/^data\/(ceviri_|bolge_etiket\.js|acilis_)/.test(s));
const win = { document: { createElement: () => ({ style: {} }), getElementById: () => null, addEventListener() {} },
  addEventListener() {}, localStorage: { getItem: () => null }, atob, TextDecoder,
  console: { log() {}, warn() {}, error() {} } };
win.window = win;
const ctx = vm.createContext(win);
const hatalar = [];
for (const s of srcs) { try { vm.runInContext(oku(s), ctx, { filename: s }); } catch (e) { hatalar.push(s + ": " + e.message); } }
if (!win.BOLGE_ETIKET_TANIM) vm.runInContext(oku("data/bolge_etiket_tanim.js"), ctx);
const TANIM = win.BOLGE_ETIKET_TANIM, DEVLETLER = win.DEVLETLER || [];
if (!DEVLETLER.length) { console.error("ÖLÇÜLEMEDİ: DEVLETLER yok", hatalar); process.exit(2); }

const yerler = Object.keys(win).filter(k => /^YERLESIMLER/.test(k) && !/YEDEK/.test(k) && Array.isArray(win[k]))
  .sort().flatMap(k => win[k]).filter(y => y && y.ad && typeof y.lat === "number");

// ---- koordinat → atom ----------------------------------------------------
const ulkeAtom = {};
for (const [a, s] of Object.entries(TANIM.atom)) for (const u of s.split(" ")) if (u) ulkeAtom[u] = a;
const ulkeler = JSON.parse(oku("veri-kaynak/ne_10m_admin_0_countries.geojson")).features.map(f => {
  const p = f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates;
  return { kod: f.properties.ADM0_A3, parca: p.map(pol => {
    let w = 180, s = 90, e = -180, n = -90;
    for (const [x, y] of pol[0]) { if (x < w) w = x; if (x > e) e = x; if (y < s) s = y; if (y > n) n = y; }
    return { pol, w, s, e, n };
  }) };
});
function icinde(x, y, halka) {
  let ic = false;
  for (let i = 0, j = halka.length - 1; i < halka.length; j = i++) {
    const [xi, yi] = halka[i], [xj, yj] = halka[j];
    if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) ic = !ic;
  }
  return ic;
}
let kiyiDisi = 0;
function ulkeBul(x, y) {
  for (const u of ulkeler) for (const p of u.parca)
    if (x >= p.w && x <= p.e && y >= p.s && y <= p.n && icinde(x, y, p.pol[0])
        && !p.pol.slice(1).some(h => icinde(x, y, h))) return u.kod;
  let en = null, uz = Infinity;                    // kıyı/ada: en yakın kıyı köşesi
  const c = Math.cos(y * Math.PI / 180);
  for (const u of ulkeler) for (const p of u.parca) {
    if (x < p.w - 8 || x > p.e + 8 || y < p.s - 8 || y > p.n + 8) continue;
    for (const [px, py] of p.pol[0]) {
      const d = ((px - x) * c) ** 2 + (py - y) ** 2;
      if (d < uz) { uz = d; en = u.kod; }
    }
  }
  kiyiDisi++;
  return en;
}
// Denizaşırı topraklar anakaranın atomunu almaz (Fransız Guyanası ≠ Fransa).
const ANAKARA = { FRA: [-6, 41, 10, 52], NLD: [3, 50, 8, 54], GBR: [-9, 49, 2.5, 61], ESP: [-19, 27, 5, 44],
  PRT: [-32, 30, -6, 43], DNK: [7, 54, 16, 58], NOR: [-10, 57, 35, 81], USA: [-180, 18, -65, 72] };
function cografi(x, y) {
  if (x < -30) {
    if (y > 8 && y < 28 && x > -90) return "kar";
    if (y >= 28) return "kam";
    if (y > -5) return "gkz";
    return x > -55 ? "bre" : "koni";
  }
  if (x > 110 && y < 25) return y < -10 && x < 180 ? "avy" : "pas";
  if (x > 40 && x < 80 && y < 0) return "daf";
  if (y > 60) return "nor";
  return "baf";
}
function atomBul(lon, lat) {
  const k = ulkeBul(lon, lat);
  if (!k) return cografi(lon, lat);
  const ev = ANAKARA[k];
  if (ev && !(lon >= ev[0] && lon <= ev[2] && lat >= ev[1] && lat <= ev[3]))
    return k === "USA" && lon < -150 && lat < 30 ? "pas" : cografi(lon, lat);
  if (k === "RUS") {
    if (lon > 19 && lon < 23 && lat > 54 && lat < 56) return "balt";
    if (lat < 45.2 && lon > 36.5 && lon < 49) return "kafk";
    return lon >= 0 && lon < 60 ? "rus" : "sib";
  }
  if (k === "TUR") return (lon < 29.03 && lat > 40.55) || (lon < 26.75 && lat > 40.2) ? "trk" : "ana";
  if (k === "CHN" && lon < 96 && lat > 36) return "dtr";
  return ulkeAtom[k] || cografi(lon, lat);
}

const yerAtom = new Map();
for (const y of yerler) if (!yerAtom.has(y.ad)) yerAtom.set(y.ad, atomBul(y.lon, y.lat));

// ---- devlet → atom -------------------------------------------------------
const yil = t => { const m = /^(-?\d+)-/.exec(t || ""); return m ? +m[1] : null; };
const agirlik = {};                                 // boya/kimlik → {atom: yerleşim-yılı}
function tut(id, atom, f, t) {
  if (!id || id.startsWith("__")) return;
  const a = yil(f), b = yil(t), sure = Math.max(1, (b == null ? 1923 : b) - (a == null ? 1281 : a));
  (agirlik[id] = agirlik[id] || {})[atom] = (agirlik[id][atom] || 0) + Math.min(sure, 600);
}
for (const y of yerler) {
  const a = yerAtom.get(y.ad);
  for (const s of y.s || []) tut(s.d, a, s.f, s.t);
  for (const s of y.d || []) tut("osmanli", a, s.f, s.t);
}
// başkent adı → atom
const tamAd = new Map(), sadeAd = new Map();
const katla = s => String(s || "").toLocaleLowerCase("tr").replace(/[âà]/g, "a").replace(/[îì]/g, "i").replace(/[ûù]/g, "u").trim();
for (const [ad, a] of yerAtom) {
  tamAd.set(katla(ad), a);
  const s = katla(ad).replace(/\s*\(.*\)$/, "");
  if (!sadeAd.has(s)) sadeAd.set(s, a); else if (sadeAd.get(s) !== a) sadeAd.set(s, null);
}
function baskentAtom(s) {
  for (const p of [s, ...String(s || "").split(/[\/,;()]|→|—|–| - | ve /)]) {
    const k = katla(p), a = tamAd.get(k) || sadeAd.get(k);
    if (a) return a;
  }
  return null;
}
// Son basamak: künyenin kendi `bolge` alanı (VERI-YAPISI.md kapalı sözlük).
const KUNYE_BOLGE = { balkanlar: "balic", "misir-sudan": "mis", iran: "irn", "sibirya-bozkir": "sib", "orta-avrupa": "orta",
  "dogu-avrupa": "rus", italya: "ita", anadolu: "ana", "bati-avrupa": "fra", "kuzey-avrupa": "nor", kafkasya: "kaf",
  arabistan: "arb", "kuzey-afrika": "mag", iberya: "ibe", "dogu-afrika": "daf", "orta-asya": "oas",
  "guney-amerika": "koni", "bati-afrika": "baf", "orta-afrika": "oaf", "guney-afrika": "gaf", "kuzey-amerika": "kam",
  "guney-asya": "gas", "dogu-asya": "cin", "guneydogu-asya": "gda", "orta-amerika": "oam", okyanusya: "pas",
  "orta-amerika-karayip": "kar", "suriye-filistin": "lev", mezopotamya: "irq", sahra: "mag" };
const devletEtiket = {}, sayim = { yerlesim: 0, baskent: 0, kunye: 0, yok: [] };
const evOsm = { id: "osmanli", harita: "osmanli", baskent: "İstanbul", bolge: "anadolu" };
for (const d of [evOsm, ...DEVLETLER.filter(x => x.id !== "osmanli")]) {
  const ag = {};
  for (const id of new Set([d.id, d.harita])) for (const [a, n] of Object.entries(agirlik[id] || {})) ag[a] = (ag[a] || 0) + n;
  const top = Object.values(ag).reduce((x, y) => x + y, 0);
  const bk = baskentAtom(d.baskent);
  const cekirdek = new Set(Object.keys(ag).filter(a => ag[a] >= top * 0.25));
  if (bk) cekirdek.add(bk);
  if (!cekirdek.size && top) cekirdek.add(Object.keys(ag).sort((a, b) => ag[b] - ag[a])[0]);
  if (top) sayim.yerlesim++; else if (bk) sayim.baskent++;
  if (!cekirdek.size) {
    const a = KUNYE_BOLGE[d.bolge];
    if (a) { cekirdek.add(a); sayim.kunye++; } else { sayim.yok.push(d.id); continue; }
  }
  const butun = new Set([...Object.keys(ag), ...cekirdek]);
  const c = [...cekirdek].sort().join(" "), b = [...butun].sort().join(" ");
  devletEtiket[d.id] = c === b ? c : c + "|" + b;
}

const yerGrup = {};
for (const [ad, a] of [...yerAtom].sort((x, y) => x[0] < y[0] ? -1 : 1)) (yerGrup[a] = yerGrup[a] || []).push(ad);
const etiket = { yer: {}, devlet: {} };
for (const a of Object.keys(yerGrup).sort()) etiket.yer[a] = yerGrup[a].join("|");
for (const id of Object.keys(devletEtiket).sort()) etiket.devlet[id] = devletEtiket[id];

// ---- kapsam ölçümü: sitedeki AYNI mantık ----------------------------------
const BK = require(path.join(kok, "js", "bolge_kronoloji.js")).kur(etiket, yerler);
const idler = new Set(DEVLETLER.map(d => d.id));
const maddeler = [];
for (const d of DEVLETLER) for (const m of d.kronoloji || []) maddeler.push([m, d.id]);
for (const k of Object.keys(win)) {
  if (!Array.isArray(win[k])) continue;
  if (/^OLAYLAR(_[A-Za-z0-9_]+)?$/.test(k)) for (const m of win[k]) maddeler.push([m, "osmanli"]);
  else if (/^KRONOLOJI_/.test(k)) {
    const s = k.slice(10).toLowerCase().replace(/_/g, "-");
    for (const m of win[k]) maddeler.push([m, idler.has(s) ? s : null]);
  }
}
const yol = { yer: 0, taraf: 0, devlet: 0, belirsiz: 0 }, bolgeSay = {}, belirsiz = [];
for (const [m, id] of maddeler) {
  const r = BK.maddeAtomlari(m, id);
  yol[r.yol || "belirsiz"]++;
  if (!r.yol) belirsiz.push((id || "-") + " " + m.t + " " + m.b);
  for (const b of TANIM.bolge) if (r.a.some(a => b.atom.includes(a))) bolgeSay[b.id] = (bolgeSay[b.id] || 0) + 1;
}
const devletSay = {};
for (const s of Object.values(devletEtiket)) {
  const a = (s.split("|")[1] || s).split(" ");
  for (const b of TANIM.bolge) if (a.some(x => b.atom.includes(x))) devletSay[b.id] = (devletSay[b.id] || 0) + 1;
}
const acik = Object.keys(TANIM.atom).filter(a => !TANIM.bolge.some(b => b.katman === 3 && b.atom.includes(a)) ||
  !TANIM.bolge.some(b => b.grup === "Kıtalar" && b.atom.includes(a)));

console.log("yüklenemeyen betik:", hatalar.length, hatalar.join(" | "));
console.log("yerleşim:", yerAtom.size, "(ülke poligonu dışında, en yakın kıyıya:", kiyiDisi + ")");
console.log("devlet:", Object.keys(devletEtiket).length, "· yerleşimden", sayim.yerlesim, "· yalnız başkentten", sayim.baskent,
  "· yalnız künye bölgesinden", sayim.kunye, "· etiketsiz", sayim.yok.length, sayim.yok.join(","));
console.log("madde (tekrarlı evren):", maddeler.length, JSON.stringify(yol));
console.log("kıtası ya da 3. katmanı olmayan atom:", acik.join(",") || "yok");
console.log("bölge: devlet / madde");
for (const b of TANIM.bolge) console.log("  " + b.katman + " " + b.ad + ": " + (devletSay[b.id] || 0) + " / " + (bolgeSay[b.id] || 0));
if (process.argv.includes("--belirsiz")) fs.writeFileSync(process.argv[process.argv.indexOf("--belirsiz") + 1], belirsiz.join("\n") + "\n");

if (!process.argv.includes("--kuru")) {
  const cikti = "// ÜRETİLMİŞ — elle düzenleme. Üretici: node arac/uret_bolge_etiket.js (tanım: data/bolge_etiket_tanim.js)\n" +
    "// yer: atom → yerleşim adları · devlet: \"çekirdek atomlar|bütün atomlar\" (aynıysa tek parça)\n" +
    "window.BOLGE_ETIKET=" + JSON.stringify(etiket) + ";\n";
  fs.writeFileSync(path.join(kok, "data", "bolge_etiket.js"), cikti);
  console.log("yazıldı data/bolge_etiket.js", Buffer.byteLength(cikti), "bayt");
}
