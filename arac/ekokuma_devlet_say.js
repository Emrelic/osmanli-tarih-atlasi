// Ek okuma kartlarının devletlere göre dağılımı (modelsiz, yalnız okur).
//   node arac/ekokuma_devlet_say.js [--tsv <dosya>] [--en-az-madde N] [--kok <depo>]
// Kart → madde bağı js/app.js `ekKartBagliMi` ile AYNI kuraldır (gün, isteğe bağlı "|ayırt edici").
// Bir kart, bağlandığı her maddenin `devlet` ve `devletler` kimliklerinin hepsine sayılır.
// Yalnız _EKOKUMA_DOSYA_ADLARI listesindeki dosyalar "sitede" sayılır; ötekiler ayrıca bildirilir.
"use strict";
const fs = require("fs"), vm = require("vm"), path = require("path");
const arg = (a, v) => { const i = process.argv.indexOf(a); return i < 0 ? v : process.argv[i + 1]; };
const KOK = arg("--kok", "."), ENAZ = +arg("--en-az-madde", "20"), TSV = arg("--tsv", null);
const D = path.join(KOK, "data");
const YAN = process.argv.includes("--madde-devlet");   // yan eşleme dosyasını da say (yoksa dosya yok sayılır)
let _yanHarita = {};
if (YAN) { const c = { window: {} }; vm.createContext(c); vm.runInContext(fs.readFileSync(path.join(D, "madde_devlet.js"), "utf8"), c); _yanHarita = c.window.MADDE_DEVLET || {}; }
const A_YAN = k => _yanHarita[k] || [];

function yukle(dosyalar) {
  const w = {}; w.window = w; vm.createContext(w); const hata = [];
  for (const f of dosyalar) {
    try { vm.runInContext(fs.readFileSync(path.join(D, f), "utf8"), w, { filename: f }); }
    catch (e) { hata.push(f + ": " + e.message); }
  }
  return { w, hata };
}
const hepsi = fs.readdirSync(D).filter(f => f.endsWith(".js"));
const app = fs.readFileSync(path.join(KOK, "js/app.js"), "utf8");
const bas = app.indexOf("var _EKOKUMA_DOSYA_ADLARI = [");
if (bas < 0) { console.error("ÖLÇÜLEMEDİ: _EKOKUMA_DOSYA_ADLARI bulunamadı"); process.exit(2); }
const govde = app.slice(bas, app.indexOf("\n];", bas)).split("\n").map(s => s.replace(/\/\/.*$/, "")).join("\n");
const liste = [...govde.matchAll(/"([A-Za-z0-9_]+)"/g)].map(m => m[1] + ".js");

const kart = yukle(liste.filter(f => hepsi.includes(f)));
const kartlar = Object.keys(kart.w).filter(k => /^(EKOKUMA(_[A-Z0-9_]+)?|MERAK(_[A-Z0-9]+)?)$/.test(k) && Array.isArray(kart.w[k]))
  .flatMap(k => kart.w[k]);
const bagOneri = kart.w.EKOBAG_ONERI || {};

// Maddeler: kaynak kronoloji dosyaları (paketler değil); mükerrer dizi referansları kimlikle ayıklanır.
const mad = yukle(hepsi.filter(f => /^(olaylar|kronoloji).*\.js$/.test(f)));
const gorulen = new Set(), gun = new Map(); let maddeSay = 0; const devletMadde = {};
const osm = new Set(); let sahipsiz = 0;
const adlar = {};
for (const d of yukle(hepsi.filter(f => /^devletler(_ek.*)?\.js$/.test(f))).w.DEVLETLER || []) adlar[d.id] = d.ad || d.id;
if (!Object.keys(adlar).length) { console.error("ÖLÇÜLEMEDİ: DEVLETLER okunamadı"); process.exit(2); }
for (const k of Object.keys(mad.w)) {
  const v = mad.w[k]; if (k === "window" || !Array.isArray(v)) continue;
  for (const o of v) {
    if (!o || typeof o !== "object" || !o.t || !o.b) continue;
    const kim = o.kimlik || o.t + "|" + o.b;
    if (gorulen.has(kim)) continue; gorulen.add(kim); maddeSay++;
    const ds = new Set([].concat(o.devlet || [], o.devletler || [], o.taraflar || []));
    if (YAN) A_YAN(o.kimlik || o.t + "|" + o.b).forEach(d => ds.add(d));   // --madde-devlet: data/madde_devlet.js yan eşlemesi
    // app.js derinKronolojiBindir: KRONOLOJI_<ID> → künye id (birebir, sonra _ → -)
    const ek = /^KRONOLOJI_(?!SINIR_|COK_)/.test(k) ? k.slice(10).toLowerCase() : null;
    const es = ek && [ek, ek.replace(/_/g, "-")].find(x => adlar[x]);
    if (es) ds.add(es);
    if (!ds.size) { if (/^OLAYLAR/.test(k)) { ds.add("osmanli"); osm.add(kim); } else sahipsiz++; }
    o._ds = [...ds]; ds.forEach(d => devletMadde[d] = (devletMadde[d] || 0) + 1);
    if (!gun.has(o.t)) gun.set(o.t, []); gun.get(o.t).push(o);
  }
}
const norm = s => String(s == null ? "" : s).replace(/[İIı]/g, "i").replace(/[Şş]/g, "s").replace(/[Ğğ]/g, "g")
  .replace(/[Üü]/g, "u").replace(/[Öö]/g, "o").replace(/[Çç]/g, "c").replace(/[Ââ]/g, "a").replace(/[Îî]/g, "i")
  .replace(/[Ûû]/g, "u").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase()
  .replace(/['‘’`ʼ]/g, "").replace(/\s+/g, " ").trim();
const bagGun = v => String(v == null ? "" : v).split("|")[0];
function bul(v) {
  const s = String(v == null ? "" : v), i = s.indexOf("|"), g = bagGun(s), a = i < 0 ? "" : norm(s.slice(i + 1));
  return (gun.get(g) || []).filter(o => !a || norm(o.b).includes(a));
}
const devletKart = {}; let bagsiz = 0;
for (const k of kartlar) {
  const l = [].concat(bagOneri[k.id] || k.olay || k.baglanti || []);
  let m = l.flatMap(bul);
  if ((k.tur === "magazin" || k.tur === "aile-kunyesi" || !k.tur) && k.t && !l.some(x => bagGun(x) === bagGun(k.t))) m = m.concat(bul(k.t));
  if (!m.length) { bagsiz++; continue; }
  new Set(m.flatMap(o => o._ds)).forEach(d => devletKart[d] = (devletKart[d] || 0) + 1);
}
const satir = Object.keys(devletMadde).map(d => ({ d, ad: adlar[d] || "?", madde: devletMadde[d], kart: devletKart[d] || 0 }))
  .sort((a, b) => a.kart / a.madde - b.kart / b.madde || b.madde - a.madde);

console.log(`kart ${kartlar.length} (dosya ${liste.filter(f => hepsi.includes(f)).length}/${liste.length}) · madde ${maddeSay} · maddeye bağlanmayan kart ${bagsiz} · devletsiz OLAYLAR maddesi osmanli sayıldı: ${osm.size} · hiçbir devlete bağlanamayan madde: ${sahipsiz}`);
const bagli = new Set(liste), yetim = hepsi.filter(f => /^(ekokuma|merak).*\.js$/.test(f) && !bagli.has(f));
console.log(`yükleme listesinde olmayan ekokuma/merak dosyası ${yetim.length}: ${yetim.join(" ")}`);
[...kart.hata, ...mad.hata].forEach(h => console.log("OKUNAMADI " + h));
console.log(`devlet ${satir.length} · kartı 0 olan ${satir.filter(s => !s.kart).length} · en az ${ENAZ} maddeli ve kartı 0 olan ${satir.filter(s => !s.kart && s.madde >= ENAZ).length}`);
console.log("\nEN AZ KARTLI (madde ≥ " + ENAZ + ", kart/madde sırası)\nkart\tmadde\tkimlik\tad");
satir.filter(s => s.madde >= ENAZ).slice(0, 30).forEach(s => console.log(`${s.kart}\t${s.madde}\t${s.d}\t${s.ad}`));
if (TSV) fs.writeFileSync(TSV, "kart\tmadde\tkimlik\tad\n" + satir.map(s => `${s.kart}\t${s.madde}\t${s.d}\t${s.ad}`).join("\n") + "\n");
process.exit(kart.hata.length + mad.hata.length ? 2 : 0);
