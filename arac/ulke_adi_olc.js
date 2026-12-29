// ÜLKE ADI ÖLÇÜMÜ (Emre, 29.12.2026): haritada her devletin hangi yıllarda HANGİ ADLA yazıldığını
// çıkarır. Etiket mantığı kopyalanmaz: js/app.js'ten `etiketAdiTarihte`, `devletAdi`,
// `aktifAralik` metni kesilip aynen çalıştırılır (kopya kayardı).
//   node arac/ulke_adi_olc.js            → denetim/ULKE-ADI-2912.tsv + özet
//   node arac/ulke_adi_olc.js --kimlik X → yalnız X'in dilimleri (dosyaya yazmaz)
"use strict";
const fs = require("fs"), path = require("path");
const KOK = path.join(__dirname, "..");
global.window = global;
const GUN = require(path.join(KOK, "js/gun.js"));
require(path.join(KOK, "data/devletler.js"));
require(path.join(KOK, "data/devlet_harita_ust.js"));
for (const f of fs.readdirSync(path.join(KOK, "data")).filter(f => /^yerlesimler.*\.js$/.test(f))) require(path.join(KOK, "data", f));

const APP = fs.readFileSync(path.join(KOK, "js/app.js"), "utf8");
function kes(bas, son) {
  const i = APP.indexOf(bas), j = APP.indexOf(son, i);
  if (i < 0 || j < 0) throw new Error("app.js'te bulunamadı: " + bas);
  return APP.slice(i, j);
}
const VERI_UFKU = eval(/var VERI_UFKU = (\[[^\]]*\])/.exec(APP)[1]);
const gunIdx = s => GUN.gun(s);
const VERI_SONU = gunIdx(VERI_UFKU[1]), VERI_BASI = gunIdx(VERI_UFKU[0]);
const api = new Function("gunIdx", "VERI_SONU", "window",
  kes("function aktifAralik(", "// ---------- Dönem verisi") +
  "var _DEVLET_ADI = null;\n" + kes("function devletAdi(", "function karsiTaraf(") +
  kes("var _KUNYE_DNM = null;", "function devletGuncelle(") +
  "return {aktifAralik, devletAdi, etiketAdiTarihte, _etiketYalin, _parantezKis, _ETIKET_TARIHLI};")(gunIdx, VERI_SONU, window);

// künyeler boya anahtarına göre (id ya da harita:)
const KUNYE = {};
for (const d of window.DEVLETLER) {
  if (!d || !d.f) continue;
  for (const k of new Set([d.id, d.harita].filter(Boolean)))
    (KUNYE[k] = KUNYE[k] || []).push(d);
}
const ti_ = t => (t ? gunIdx(t) : VERI_SONU);

// yerleşim büyüklüğü: kimliği taşıyan s: dönemleri
const YER = {};
for (const k of Object.keys(window)) {
  if (!/^YERLESIMLER/.test(k)) continue;
  for (const y of window[k]) for (const p of y.s || []) {
    if (!p.d) continue;
    (YER[p.d] = YER[p.d] || []).push([gunIdx(p.f), ti_(p.t), y.ad]);
  }
}
function yerSay(id, f, t) {
  const s = new Set();
  for (const [a, b, ad] of YER[id] || []) if (a < t && b > f) s.add(ad);
  return s.size;
}

const yil = n => GUN.parcala(n)[0];
const iso = n => GUN.dizgi(n);
const COK_CAG = /\/|→|›|\bBüyük\b|Cumhuriyet|İmparatorlu|Birleşik|Birliği|–| - | ve /;

function dilimler(s) {
  const araliklar = s.dnm.map(p => [gunIdx(p.f), ti_(p.t)]).sort((a, b) => a[0] - b[0]);
  const kesim = new Set();
  for (const [a, b] of araliklar) { kesim.add(a); kesim.add(b); }
  for (const d of KUNYE[s.id] || []) {
    kesim.add(gunIdx(d.f)); kesim.add(ti_(d.t));
    for (const a of d.ad_donem || []) { kesim.add(gunIdx(a.f)); if (a.t) kesim.add(gunIdx(a.t)); }
  }
  const ks = [...kesim].sort((a, b) => a - b), out = [];
  for (let i = 0; i < ks.length - 1; i++) {
    const a = ks[i], b = ks[i + 1];
    if (!araliklar.some(([x, y]) => x <= a && a < y)) continue;
    const tam = api.etiketAdiTarihte(s.id, s.ad === s.id ? api.devletAdi(s.id) : s.ad, a);
    const ad = api._etiketYalin(tam); // haritada yazan
    const canli = (KUNYE[s.id] || []).filter(d => api.aktifAralik(gunIdx(d.f), ti_(d.t), a));
    // etiketi veren kaynak: ad_donem dilimi mi, künye adı mı, boya adı mı
    let kaynakTur = "boya", kunye = null;
    for (const d of canli) {
      const dl = (d.ad_donem || []).find(x => gunIdx(x.f) <= a && (x.t ? a < gunIdx(x.t) : true) && x.ad === tam);
      if (dl) { kaynakTur = "ad_donem"; kunye = d; break; }
      if (d.ad === tam && kaynakTur === "boya") { kaynakTur = "kunye"; kunye = d; }
    }
    const son = out[out.length - 1];
    const anahtar = ad + "|" + kaynakTur + "|" + canli.map(d => d.id).join(",");
    if (son && son.anahtar === anahtar && son.t === a) son.t = b;
    else out.push({ anahtar, id: s.id, ad, f: a, t: b, kaynakTur, kunye, canli });
  }
  // aynı ad, bitişik: tek satır (süre ve yerleşim sayısı ad üzerinden)
  const bir = [];
  for (const r of out) {
    const son = bir[bir.length - 1];
    if (son && son.ad === r.ad && son.t === r.f) {
      son.t = r.t;
      r.canli.forEach(d => son.kset.add(d));
      son.turler.add(r.kaynakTur);
      if (!r.canli.length) son.bos += r.t - r.f;
    } else bir.push({ id: r.id, ad: r.ad, f: r.f, t: r.t, kset: new Set(r.canli), turler: new Set([r.kaynakTur]), bos: r.canli.length ? 0 : r.t - r.f });
  }
  return bir;
}

function isaretler(r) {
  const out = [];
  const sure = (r.t - r.f) / 365.2425;
  const kl = KUNYE[r.id] || [];
  if (!kl.length) out.push("KUNYE_YOK");
  else if (r.bos > 365) out.push("OMUR_DISI:" + Math.round(r.bos / 365.2425) + "y");
  // yazılan ad bir künyenin adı ama o künyenin ömrünü aşıyor
  const sahip = kl.filter(d => api._etiketYalin(d.ad) === r.ad);
  if (sahip.length) {
    const bas = Math.min(...sahip.map(d => gunIdx(d.f))), bit = Math.max(...sahip.map(d => ti_(d.t)));
    if (r.f < bas - 365) out.push("KURULUS_ONCESI:" + yil(bas));
    if (r.t > bit + 365) out.push("BITIS_SONRASI:" + yil(bit));
  }
  if (COK_CAG.test(r.ad)) out.push("COK_CAG");
  if (sure > 200) out.push("UZUN");
  if (/\(/.test(r.ad)) out.push("PARANTEZ");
  if (r.ad === r.id) out.push("HAM_KIMLIK");
  return out;
}

const satirlar = [];
const CAKISMA = process.argv.includes("--cakisma");
const arg = process.argv.indexOf("--kimlik") >= 0 ? process.argv[process.argv.indexOf("--kimlik") + 1] : null;
for (const s of window.DEVLET_HARITA) {
  if (arg && s.id !== arg) continue;
  for (const r of dilimler(s)) {
    if (r.t <= VERI_BASI) continue; // atlas veri ufkundan önce
    const f = Math.max(r.f, VERI_BASI);
    const x = Object.assign(r, { f });
    const n = yerSay(r.id, f, r.t);
    const sure = (r.t - f) / 365.2425;
    satirlar.push({ x, n, sure, is: isaretler(x) });
  }
}
// ad_donem olmayan ve işareti olan = aday. Öncelik: yerleşim × süre.
const aday = r => r.is.length > 0 && !r.x.turler.has("ad_donem");
satirlar.sort((a, b) => (aday(b) - aday(a)) || (b.n * b.sure - a.n * a.sure));
// elle verilmiş hüküm: denetim/ULKE-ADI-2912-KARAR.tsv (kimlik · karar · not)
const KARAR = {};
for (const l of fs.readFileSync(path.join(KOK, "denetim/ULKE-ADI-2912-KARAR.tsv"), "utf8").split("\n").slice(1)) {
  const [id, karar, not_] = l.split("\t");
  if (id && karar) KARAR[id] = [karar, not_ || ""];
}
const basliklar = ["kimlik", "etiket", "f", "t", "sure_yil", "yerlesim", "agirlik", "kaynak", "kunyeler(f..t)", "ad_donem_var", "aday", "isaretler", "karar", "karar_notu"];
const tsv = [basliklar.join("\t")].concat(satirlar.map(r => {
  const k = [...r.x.kset].map(d => d.id + " " + d.f.slice(0, 4) + ".." + String(d.t || "").slice(0, 4)).join("; ");
  const tumu = KUNYE[r.x.id] || [];
  return [r.x.id, r.x.ad, iso(r.x.f), iso(r.x.t), Math.round(r.sure), r.n, Math.round(r.n * r.sure), [...r.x.turler].join("+"),
    k, tumu.some(d => d.ad_donem) ? "evet" : "", aday(r) ? "ADAY" : "", r.is.join(","), ...(KARAR[r.x.id] || ["", ""])].join("\t");
})).join("\n") + "\n";
if (arg) process.stdout.write(tsv);
else if (CAKISMA) { // yalın ad yüzünden iki ayrı gövde aynı anda aynı adı mı taşıyor
  const G = {};
  satirlar.forEach(r => (G[r.x.ad] = G[r.x.ad] || []).push(r.x));
  for (const [ad, L] of Object.entries(G))
    for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++)
      if (L[i].id !== L[j].id && L[i].f < L[j].t && L[j].f < L[i].t) console.log(ad, "|", L[i].id, "|", L[j].id);
}
else {
  fs.writeFileSync(path.join(KOK, "denetim/ULKE-ADI-2912.tsv"), tsv);
  const a = satirlar.filter(aday);
  console.log("satır", satirlar.length, "· gövde", new Set(satirlar.map(r => r.x.id)).size,
    "· aday satır", a.length, "· aday kimlik", new Set(a.map(r => r.x.id)).size);
  const say = {};
  a.forEach(r => r.is.forEach(i => { const k = i.split(":")[0]; say[k] = (say[k] || 0) + 1; }));
  console.log(JSON.stringify(say));
}
