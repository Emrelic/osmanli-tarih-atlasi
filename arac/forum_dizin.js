#!/usr/bin/env node
// FORUM MADDE DİZİNİ (PLAN-FORUM F1, 27 Aralık 2026)
//
// NEDEN: forum, bir kronoloji maddesini ana başlık yapar ama atlasın verisini (onlarca MB) yüklemez.
// Bu betik her madde için küçük bir künye üretir: başlık, gün, yer, kısa özet, kıtalar, taraf devletler
// ve bağlı ek okuma kartları. Dosyalar kimliğe göre 500'lük parçalara bölünür; forum yalnız birini indirir.
//
// ÇIKTI (ÜRETİLMİŞ — elle düzenleme): forum/dizin/<parça>.json · forum/dizin/kunye.json
// Belirlenimci: aynı veri → aynı bayt. Tek yön: atlas → forum (forumdan data/'ya hiçbir şey yazılmaz).
//
// Kullanım:  node arac/forum_dizin.js [--kuru] [--oner]
//   --oner  forum/demet.js için aday: aynı gün, onem 5, başlığında ortak ayırt edici sözcük
// Çıkış: 0 tamam · 1 demet hatası · 2 ölçülemedi (veri yüklenemedi)
"use strict";
const fs = require("fs"), vm = require("vm"), path = require("path");
const KOK = path.resolve(__dirname, "..");
const KURU = process.argv.includes("--kuru"), ONER = process.argv.includes("--oner");
const PARCA = 500, OZET = 220;
const oku = (...p) => fs.readFileSync(path.join(KOK, ...p), "utf8");
const dur = (kod, m) => { console.error(m); process.exit(kod); };

// ── veri: her dosya kendi bağlamında değil, tek bağlamda (kart bağları dosyalar arasıdır)
const ctx = { console: { log() {}, warn() {}, error() {}, info() {} } };
ctx.window = ctx; vm.createContext(ctx);
const yukle = (...p) => vm.runInContext(oku(...p), ctx, { filename: p.join("/") });
const hata = [];
const dosyalar = fs.readdirSync(path.join(KOK, "data")).sort();
const olayDosya = dosyalar.filter(f => /^(olaylar|kronoloji).*\.js$/.test(f));
const kartDosya = dosyalar.filter(f => /^(ekokuma|merak).*\.js$/.test(f));

const maddeler = new Map();
for (const f of olayDosya) {
  const c = {}; c.window = c;
  try { vm.runInNewContext(oku("data", f), c, { filename: f }); } catch (e) { hata.push(f + ": " + e.message); continue; }
  for (const ad of Object.keys(c)) {
    if (ad === "window" || !Array.isArray(c[ad])) continue;
    for (const o of c[ad]) if (o && o.t && o.b && /^m-\d{6}$/.test(o.kimlik || "")) maddeler.set(o.kimlik, o);
  }
}
// ── ek okuma: atlasın KENDİ işlevleri app.js'ten kesilir (ikinci kopya yazılmaz)
const app = oku("js", "app.js");
const kes = (bas, son) => {
  const i = app.indexOf(bas), j = app.indexOf(son, i);
  if (i < 0 || j < 0) dur(2, "app.js kesiti bulunamadı: " + bas);
  return app.slice(i, j);
};
const dosyaListesi = new Set([...kes("var _EKOKUMA_DOSYA_ADLARI = [", "\n];").matchAll(/^[^/\n]*?((?:"[a-zA-Z0-9_]+",?\s*)+)/gm)]
  .flatMap(m => [...m[1].matchAll(/"([^"]+)"/g)].map(x => x[1])));
for (const f of kartDosya) {
  if (!dosyaListesi.has(f.replace(/\.js$/, ""))) continue;      // atlas yüklemiyorsa forumda da görünmez
  try { yukle("data", f); } catch (e) { hata.push(f + ": " + e.message); }
}
vm.runInContext(kes("var _EKOKUMA_ISARETLI_ACIK", "var EKOKUMA_TUR = {"), ctx);
vm.runInContext(kes("function _ekSatirBasligi(", "// 🆕 20 Eylül 2026 — EKOKUMA-SIMGE-0070"), ctx);
const turler = new Set([...kes("var EKOKUMA_TUR = {", "\n};").matchAll(/^  "([a-z-]+)":/gm)].map(m => m[1]));
ctx.EKOKUMA_TUR = {};
const kartlar = ctx._merakHavuz().filter(k => k && k.id && turler.has(k.tur) && k.tur !== "antlasma" && k.tur !== "savas-kunye");
if (hata.length) dur(2, "ÖLÇÜLEMEDİ — yüklenemeyen dosya:\n  " + hata.join("\n  "));
if (maddeler.size < 1000 || kartlar.length < 100) dur(2, `ÖLÇÜLEMEDİ — madde ${maddeler.size}, kart ${kartlar.length}`);

const guneGore = new Map();
for (const k of new Map(kartlar.map(k => [k.id, k])).values()) {
  const bag = (ctx.EKOBAG_ONERI || {})[k.id] || k.olay || k.baglanti || [];
  for (const g of new Set([...bag.map(ctx._ekBagGun), ctx._ekBagGun(k.t)])) {
    if (!g) continue;
    if (!guneGore.has(g)) guneGore.set(g, []);
    guneGore.get(g).push(k);
  }
}

// ── kıta: atlasın bölge sistemi
yukle("data", "bolge_etiket_tanim.js"); yukle("data", "bolge_etiket.js");
const bolge = {}; bolge.window = bolge;
vm.runInNewContext(oku("js", "bolge_kronoloji.js"), bolge);
const BK = bolge.BolgeKron;
if (!BK) dur(2, "ÖLÇÜLEMEDİ — js/bolge_kronoloji.js dışa aktarımı bulunamadı");
const cozucu = BK.kur(ctx.BOLGE_ETIKET, []);
const T = ctx.BOLGE_ETIKET_TANIM;
const kitalar = (T.bolge || []).filter(b => /^k-/.test(b.id)).map(b => ({ id: b.id, atom: new Set(b.atom) }));
if (kitalar.length !== 6) dur(2, "ÖLÇÜLEMEDİ — 6 kıta beklenirdi, " + kitalar.length);

// ── demet sınaması
const demetCtx = {}; demetCtx.window = demetCtx;
vm.runInNewContext(oku("forum", "demet.js"), demetCtx);
const gorulen = new Set(), demetHata = [];
for (const [ana, uyeler] of Object.entries(demetCtx.FORUM_DEMET)) for (const k of [ana, ...uyeler]) {
  if (gorulen.has(k)) demetHata.push(k + " iki kez");
  if (!maddeler.has(k)) demetHata.push(k + " kronolojide yok");
  gorulen.add(k);
}
if (demetHata.length) dur(1, "DEMET HATASI: " + demetHata.join(" · "));

if (ONER) {
  const gun = new Map();
  for (const [k, o] of maddeler) if (o.onem === 5 && !/-01-01$/.test(o.t)) (gun.get(o.t) || gun.set(o.t, []).get(o.t)).push([k, o.b]);
  const soz = b => new Set(ctx._ekNorm(b).split(/[^a-z0-9]+/).filter(x => x.length > 4));
  let n = 0;
  for (const [t, l] of [...gun].sort()) {
    const grup = l.filter(([k, b]) => l.some(([k2, b2]) => k2 !== k && [...soz(b)].some(x => soz(b2).has(x))));
    if (grup.length > 1 && !grup.every(([k]) => gorulen.has(k))) { n++; console.log(t + "\n" + grup.map(([k, b]) => `   ${k}  ${b}`).join("\n")); }
  }
  console.log("aday demet:", n);
  process.exit(0);
}

// ── çıktı
const kisalt = (s, n) => { s = String(s || "").replace(/\s+/g, " ").trim(); if (s.length <= n) return s; const c = s.lastIndexOf(" ", n - 1); return s.slice(0, c > 0 ? c : n - 1) + "…"; };
const parcalar = new Map(); let kitasiz = 0, bag = 0;
for (const kimlik of [...maddeler.keys()].sort()) {
  const o = maddeler.get(kimlik);
  const atom = new Set(cozucu.maddeAtomlari(o).a || []);
  const k = kitalar.filter(x => [...atom].some(a => x.atom.has(a))).map(x => x.id);
  if (!k.length) kitasiz++;
  // Demetin ana maddesi, üyelerinin kartlarını da taşır (hepsi aynı ana başlığın altındadır).
  const eMap = new Map();
  for (const x of [o, ...(demetCtx.FORUM_DEMET[kimlik] || []).map(u => maddeler.get(u))])
    for (const c of guneGore.get(x.t) || []) if (!eMap.has(c.id) && ctx.ekKartBagliMi(c, x)) eMap.set(c.id, ctx._ekSatirBasligi(c.tur, c).tam || c.id);
  const e = [...eMap];
  bag += e.length;
  const p = String(Math.floor(+kimlik.slice(2) / PARCA));
  if (!parcalar.has(p)) parcalar.set(p, {});
  const kayit = { b: o.b, t: o.t };
  if (o.gun) kayit.g = o.gun;
  if (o.yer) kayit.y = o.yer;
  if (o.d) kayit.o = kisalt(o.d, OZET);
  if (k.length) kayit.k = k;
  if (Array.isArray(o.taraflar) && o.taraflar.length) kayit.d = o.taraflar;
  if (e.length) kayit.e = e;
  parcalar.get(p)[kimlik] = kayit;
}
const DIZIN = path.join(KOK, "forum", "dizin");
let bayt = 0, enb = 0;
const yazilacak = new Map([...parcalar].map(([p, v]) => [p + ".json", JSON.stringify(v) + "\n"]));
yazilacak.set("kunye.json", JSON.stringify({ parca: PARCA, madde: maddeler.size }) + "\n");
for (const v of yazilacak.values()) { const b = Buffer.byteLength(v); bayt += b; enb = Math.max(enb, b); }
if (!KURU) {
  fs.mkdirSync(DIZIN, { recursive: true });
  for (const f of fs.readdirSync(DIZIN)) if (/^(\d+|kunye)\.json$/.test(f) && !yazilacak.has(f)) fs.unlinkSync(path.join(DIZIN, f));
  for (const [f, v] of yazilacak) fs.writeFileSync(path.join(DIZIN, f), v);
}
console.log(`forum dizini${KURU ? " (kuru)" : ""}: ${maddeler.size} madde · ${parcalar.size} parça · ${(bayt / 1048576).toFixed(1)} MB · en büyük ${(enb / 1024).toFixed(0)} KB · kart bağı ${bag} · kıtasız ${kitasiz} · demet ${Object.keys(demetCtx.FORUM_DEMET).length}`);
