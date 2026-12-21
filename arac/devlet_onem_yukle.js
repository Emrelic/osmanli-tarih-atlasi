// arac/devlet_onem_yukle.js — arac/devlet_onem.py'nin yardımcısı (modelsiz, yalnız okur).
//   node arac/devlet_onem_yukle.js <cikti.json> [--yan <madde_devlet.js>] [--kok <depo>]
// Çıktı: devletler (künye) + maddeler (kimlik, t, b, onem, dunya, tur, devlet kimlikleri, kart sayısı).
// Madde→devlet kuralı arac/ekokuma_devlet_say.js ile AYNI (origin/claude/madde-devlet-1214-b0f97f):
//   devlet/devletler/taraflar ∪ KRONOLOJI_<ID> dosya adı ∪ künyenin gömülü kronolojisi ∪ (--yan) yan eşleme;
//   hiçbiri yoksa OLAYLAR* → "osmanli". Kart→madde: gün + isteğe bağlı "|ayırt edici" (js/app.js ekKartBagliMi).
"use strict";
const fs = require("fs"), vm = require("vm"), path = require("path");
const arg = (a, v) => { const i = process.argv.indexOf(a); return i < 0 ? v : process.argv[i + 1]; };
const CIKTI = process.argv[2], KOK = arg("--kok", "."), YAN = arg("--yan", null);
const D = path.join(KOK, "data");
function yukle(dosyalar) {
  const w = {}; w.window = w; vm.createContext(w); const hata = [];
  for (const f of dosyalar) {
    try { vm.runInContext(fs.readFileSync(path.join(D, f), "utf8"), w, { filename: f, timeout: 30000 }); }
    catch (e) { hata.push(f + ": " + String(e.message).slice(0, 80)); }
  }
  return { w, hata };
}
const hepsi = fs.readdirSync(D).filter(f => f.endsWith(".js"));
let yan = {};
if (YAN) { const c = { window: {} }; vm.createContext(c); vm.runInContext(fs.readFileSync(YAN, "utf8"), c); yan = c.window.MADDE_DEVLET || {}; }
const dv = yukle(hepsi.filter(f => /^devletler(_ek.*)?\.js$/.test(f)));
const DEVLETLER = dv.w.DEVLETLER || [];
if (!DEVLETLER.length) { console.error("ÖLÇÜLEMEDİ: DEVLETLER okunamadı"); process.exit(2); }
const ids = new Set(DEVLETLER.map(d => d.id));
const kart = yukle(hepsi.filter(f => /^(ekokuma|merak).*\.js$/.test(f)));
const kartlar = Object.keys(kart.w).filter(k => /^(EKOKUMA(_[A-Z0-9_]+)?|MERAK(_[A-Z0-9]+)?)$/.test(k) && Array.isArray(kart.w[k])).flatMap(k => kart.w[k]);
const mad = yukle(hepsi.filter(f => /^(olaylar|kronoloji).*\.js$/.test(f)));
const gorulen = new Map(), gun = new Map(), maddeler = [];
function ekle(k, o) {
  const kim = o.kimlik || o.t + "|" + o.b;
  if (gorulen.has(kim)) return;
  const ds = new Set([].concat(o.devlet || [], o.devletler || [], o.taraflar || []));
  (yan[kim] || yan[o.t + "|" + o.b] || []).forEach(d => ds.add(d));
  const ek = /^KRONOLOJI_(?!SINIR_|COK_)/.test(k) ? k.slice(10).toLowerCase() : null;
  const es = ek && [ek, ek.replace(/_/g, "-")].find(x => ids.has(x));
  if (es) ds.add(es);
  if (!ds.size && /^OLAYLAR/.test(k)) ds.add("osmanli");
  const m = { kimlik: kim, t: o.t, b: o.b, onem: o.onem == null ? null : +o.onem, dunya: o.dunya == null ? null : +o.dunya,
    tur: o.tur || o.k || null, ds: [...ds].filter(d => typeof d === "string"), kart: 0 };
  gorulen.set(kim, m); maddeler.push(m);
  if (!gun.has(o.t)) gun.set(o.t, []); gun.get(o.t).push(m);
}
for (const d of DEVLETLER) for (const o of d.kronoloji || []) {
  if (!o || !o.t || !o.b) continue;
  const kim = o.kimlik || o.t + "|" + o.b;
  if (gorulen.has(kim)) { const m = gorulen.get(kim); if (!m.ds.includes(d.id)) m.ds.push(d.id); continue; }
  ekle("KUNYE", Object.assign({}, o, { devlet: [d.id] }));
}
for (const k of Object.keys(mad.w)) {
  const v = mad.w[k]; if (k === "window" || !Array.isArray(v)) continue;
  for (const o of v) if (o && typeof o === "object" && typeof o.t === "string" && typeof o.b === "string") ekle(k, o);
}
const norm = s => String(s == null ? "" : s).replace(/[İIı]/g, "i").replace(/[Şş]/g, "s").replace(/[Ğğ]/g, "g").replace(/[Üü]/g, "u")
  .replace(/[Öö]/g, "o").replace(/[Çç]/g, "c").replace(/[Ââ]/g, "a").replace(/[Îî]/g, "i").replace(/[Ûû]/g, "u")
  .normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/['‘’`ʼ]/g, "").replace(/\s+/g, " ").trim();
const bagGun = v => String(v == null ? "" : v).split("|")[0];
function bul(v) {
  const s = String(v == null ? "" : v), i = s.indexOf("|"), g = bagGun(s), a = i < 0 ? "" : norm(s.slice(i + 1));
  return (gun.get(g) || []).filter(o => !a || norm(o.b).includes(a));
}
const bagOneri = kart.w.EKOBAG_ONERI || {};
let bagsiz = 0;
for (const k of kartlar) {
  const l = [].concat(bagOneri[k.id] || k.olay || k.baglanti || []);
  let m = l.flatMap(bul);
  if ((k.tur === "magazin" || k.tur === "aile-kunyesi" || !k.tur) && k.t && !l.some(x => bagGun(x) === bagGun(k.t))) m = m.concat(bul(k.t));
  if (!m.length) { bagsiz++; continue; }
  new Set(m).forEach(x => x.kart++);
}
const devletler = DEVLETLER.map(d => ({ id: d.id, ad: d.ad, tur: d.tur, bolge: d.bolge, f: d.f, t: d.t, baskent: d.baskent || "", harita: d.harita || null }));
fs.writeFileSync(CIKTI, JSON.stringify({ devletler, maddeler, kartSayisi: kartlar.length, bagsizKart: bagsiz, hata: [...dv.hata, ...kart.hata, ...mad.hata] }));
console.log(`devlet ${devletler.length} · madde ${maddeler.length} · kart ${kartlar.length} (maddeye bağlanmayan ${bagsiz}) · hata ${dv.hata.length + kart.hata.length + mad.hata.length}`);
