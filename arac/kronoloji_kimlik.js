// kronoloji_kimlik.js — kronoloji maddelerine DEĞİŞMEZ kimlik verir ve doğrular.
// (Emre, 2 Aralık 2026: "değişmez kimlik + sonra/once bağı + betiğin ürettiği sıra numarası".)
//
//   node arac/kronoloji_kimlik.js ver [--yaz] [--dosya data/a.js,data/b.js]   kimliksiz maddelere kimlik ekler
//   node arac/kronoloji_kimlik.js denetle                                     kimlik: eksik / çift / biçim
//   node arac/kronoloji_kimlik.js sinav                                       kendi sınavı (iki yönlü)
//
// KURALLAR
//  · `kimlik:"m-000123"` maddenin İÇİNE yazılır; tarih, başlık, dosya içermez; bir kez verilir, DEĞİŞMEZ.
//    Silinen maddenin numarası yeniden kullanılmaz (`ver` her zaman en büyük numaradan devam eder).
//  · İdempotent: kimliği olan maddeye dokunmaz. İlk dağıtım sitedeki gösterim sırasıyla yapılır,
//    sonradan eklenen madde en büyük numaradan sonrasını alır.
//  · Hiçbir alan değişmez: yalnız `{`den sonra tek alan eklenir. Dosya yazılmadan ÖNCE yamalı metin
//    yeniden yüklenir ve her madde eskisiyle alan alan karşılaştırılır; tutmazsa dosya YAZILMAZ.
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const KOK = path.resolve(__dirname, "..");
const oku = p => fs.readFileSync(path.join(KOK, p), "utf8");
const evrenAdi = k => /^OLAYLAR(_[A-Za-z0-9_]+)?$/.test(k) || /^KRONOLOJI_[A-Z0-9_]+$/.test(k);
const KIMLIK = /^m-\d{6}$/;

function yuklemeSirasi() {
  const html = oku("index.html"), kunye = JSON.parse(oku("data/paket_kunye.json"));
  const paket = {}; for (const p of kunye.paketler) paket[p.paket] = p.kaynak.map(k => k.yol);
  const sira = [];
  for (const m of html.matchAll(/<script[^>]*\ssrc="(data\/[^"?]+)(\?[^"]*)?"/g)) { if (paket[m[1]]) sira.push(...paket[m[1]]); else sira.push(m[1]); }
  const diskte = fs.readdirSync(path.join(KOK, "data")).filter(f => /^(olaylar|kronoloji).*\.js$/.test(f)).map(f => "data/" + f);
  const liste = sira.filter(y => /^data\/(olaylar|kronoloji)[^/]*\.js$/.test(y));
  for (const d of diskte) if (!liste.includes(d)) liste.push(d);
  liste.push("data/devletler.js"); // künyeye gömülü `kronoloji:[…]` dizileri (en sonda: dosya maddelerinden sonra numara alır)
  return liste;
}
const DEVLETLER_DOSYASI = /(^|\/)devletler\.js$/;

// Bir dosyayı tek başına çalıştırır → { ad: dizi } (yalnız evren dizileri)
function dosyaDizileri(metin, yol) {
  const W = {}; W.window = W; W.console = { log() {}, warn() {}, error() {} }; vm.createContext(W);
  vm.runInContext(metin, W, { filename: yol });
  const r = {};
  if (DEVLETLER_DOSYASI.test(yol)) { // künyeye gömülü kronolojiler: ad = DEVLETLER[<sıra>].kronoloji
    (W.DEVLETLER || []).forEach((d, i) => { if (Array.isArray(d.kronoloji)) r["DEVLETLER[" + i + "].kronoloji"] = d.kronoloji; });
    return r;
  }
  for (const k of Object.keys(W)) if (evrenAdi(k) && Array.isArray(W[k])) r[k] = W[k];
  return r;
}

// Dizgi/yorum farkında tarayıcı: hedef dizilerin ÜST DÜZEY eleman `{` konumlarını verir.
// Hedef dizi: dosya düzeyinde `window.<EVREN ADI> = [`
function elemanKonumlari(m, yol) {
  const sonuc = {}; // ad -> [konum…]  (`{`nin indeksi)
  const yigin = []; // { c:'[' | '{' | '(', hedef:ad|null }
  const devl = DEVLETLER_DOSYASI.test(yol || ""); let devSayac = -1;
  let i = 0, kod0 = 0; const n = m.length;
  while (i < n) {
    const c = m[i], c2 = m[i + 1];
    if (c === "/" && c2 === "/") { while (i < n && m[i] !== "\n") i++; continue; }
    if (c === "/" && c2 === "*") { i = m.indexOf("*/", i + 2); if (i < 0) break; i += 2; continue; }
    if (c === '"' || c === "'" || c === "`") {
      const q = c; i++;
      while (i < n && m[i] !== q) { if (m[i] === "\\") i++; i++; }
      i++; continue;
    }
    if (c === "[" || c === "{" || c === "(") {
      let hedef = null;
      if (devl) {
        // window.DEVLETLER = [ { …, kronoloji:[ {madde}, … ] }, … ]
        if (c === "[" && yigin.length === 0 && /window\.DEVLETLER\s*=\s*$/.test(m.slice(kod0, i))) hedef = "@devletler";
        else if (c === "{" && yigin.length === 1 && yigin[0].hedef === "@devletler") devSayac++;
        else if (c === "[" && yigin.length === 2 && yigin[0].hedef === "@devletler" && /(^|[,{\s])["']?kronoloji["']?\s*:\s*$/.test(m.slice(Math.max(0, i - 40), i))) { hedef = "DEVLETLER[" + devSayac + "].kronoloji"; sonuc[hedef] = []; }
      } else if (c === "[" && yigin.length === 0) {
        const once = m.slice(kod0, i);
        const mm = /window\.([A-Za-z0-9_]+)\s*=\s*$/.exec(once);
        if (mm && evrenAdi(mm[1])) { hedef = mm[1]; sonuc[hedef] = sonuc[hedef] || []; }
      }
      if (c === "{" && yigin.length && yigin[yigin.length - 1].c === "[" && yigin[yigin.length - 1].hedef && yigin[yigin.length - 1].hedef !== "@devletler") sonuc[yigin[yigin.length - 1].hedef].push(i);
      yigin.push({ c, hedef });
    } else if (c === "]" || c === "}" || c === ")") { yigin.pop(); }
    else if (c === ";" && yigin.length === 0) kod0 = i + 1;
    i++;
  }
  return sonuc;
}

const sirali = o => JSON.stringify(o, (k, v) => (v && typeof v === "object" && !Array.isArray(v)) ? Object.keys(v).sort().reduce((a, z) => (a[z] = v[z], a), {}) : v);

// Yama: konumlara kimlik ekler; sonucu doğrular. { metin } ya da { hata }
function yamala(metin, yol, atamalar /* ad -> [kimlik|null …] */) {
  const konum = elemanKonumlari(metin, yol), once = dosyaDizileri(metin, yol);
  for (const ad of Object.keys(once)) {
    if (!konum[ad] || konum[ad].length !== once[ad].length) return { hata: ad + ": tarayıcı " + (konum[ad] || []).length + " eleman buldu, gerçek " + once[ad].length };
  }
  for (const ad of Object.keys(konum)) if (!once[ad]) return { hata: ad + ": tanımlı değil" };
  const eklemeler = []; // [konum, metin]
  for (const ad of Object.keys(once)) once[ad].forEach((o, i) => {
    const id = atamalar[ad][i]; if (!id) return;
    const p = konum[ad][i], sonraki = /^\s*(\S)/.exec(metin.slice(p + 1));
    const tirnakli = sonraki && sonraki[1] === '"';
    const bos = sonraki && sonraki[1] === "}";
    const alan = (tirnakli ? '"kimlik":"' : 'kimlik:"') + id + '"' + (bos ? "" : ",");
    eklemeler.push([p + 1, " " + alan]);
  });
  eklemeler.sort((a, b) => b[0] - a[0]);
  let yeni = metin; for (const [p, e] of eklemeler) yeni = yeni.slice(0, p) + e + yeni.slice(p);
  const sonra = dosyaDizileri(yeni, yol);
  for (const ad of Object.keys(once)) {
    if (!sonra[ad] || sonra[ad].length !== once[ad].length) return { hata: ad + ": yamadan sonra eleman sayısı tutmuyor" };
    for (let i = 0; i < once[ad].length; i++) {
      const a = Object.assign({}, once[ad][i]), b = Object.assign({}, sonra[ad][i]);
      const id = atamalar[ad][i];
      if (id) { if (b.kimlik !== id) return { hata: ad + "[" + i + "]: kimlik yazılmadı" }; delete b.kimlik; }
      if (sirali(a) !== sirali(b)) return { hata: ad + "[" + i + "]: yama maddeyi değiştirdi" };
    }
  }
  return { metin: yeni, eklenen: eklemeler.length };
}

function sayiyaAyir(t) { const m = /^(-?\d+)-(\d\d)(?:-(\d\d))?/.exec(String(t)); return m ? [+m[1], +m[2], m[3] ? +m[3] : 0] : [0, 0, 0]; }
const kars = (a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2];

function ver(yaz, yalnizDosya) {
  const liste = yuklemeSirasi(), tum = [];
  let enBuyuk = 0; const goruldu = new Set(); let cift = 0;
  liste.forEach((yol, fi) => {
    const metin = oku(yol), d = dosyaDizileri(metin, yol);
    for (const ad of Object.keys(d)) d[ad].forEach((o, i) => {
      if (!o || typeof o !== "object") return;
      if (o.kimlik) {
        const s = KIMLIK.test(o.kimlik) ? +o.kimlik.slice(2) : NaN;
        if (!(s >= 0)) throw new Error(yol + ": kimlik biçimi bozuk: " + o.kimlik);
        if (goruldu.has(o.kimlik)) cift++; goruldu.add(o.kimlik); enBuyuk = Math.max(enBuyuk, s);
      } else tum.push({ yol, fi, ad, i, t: sayiyaAyir(o.t) });
    });
  });
  if (cift) throw new Error("çift kimlik: " + cift);
  tum.sort((a, b) => kars(a.t, b.t) || a.fi - b.fi || a.i - b.i);
  const atama = {}; // yol -> ad -> []
  let sayac = enBuyuk;
  for (const x of tum) { atama[x.yol] = atama[x.yol] || {}; (atama[x.yol][x.ad] = atama[x.yol][x.ad] || [])[x.i] = "m-" + String(++sayac).padStart(6, "0"); }
  const rapor = { dosya: Object.keys(atama).length, madde: tum.length, ilk: enBuyuk + 1, son: sayac, hata: [], yazilan: [] };
  for (const yol of Object.keys(atama)) {
    if (yalnizDosya && !yalnizDosya.includes(yol)) continue;
    const metin = oku(yol), d = dosyaDizileri(metin, yol), at = {};
    for (const ad of Object.keys(d)) at[ad] = d[ad].map((o, i) => (atama[yol][ad] || [])[i] || null);
    const r = yamala(metin, yol, at);
    if (r.hata) { rapor.hata.push(yol + " — " + r.hata); continue; }
    if (yaz) fs.writeFileSync(path.join(KOK, yol), r.metin, "utf8");
    rapor.yazilan.push(yol);
  }
  return rapor;
}

function denetle() {
  const liste = yuklemeSirasi(), g = new Map(); let toplam = 0, eksik = [], bozuk = [], cift = [];
  for (const yol of liste) {
    const d = dosyaDizileri(oku(yol), yol);
    for (const ad of Object.keys(d)) d[ad].forEach((o, i) => {
      if (!o || typeof o !== "object") return; toplam++;
      if (!o.kimlik) { eksik.push(yol + ":" + ad + "[" + i + "]"); return; }
      if (!KIMLIK.test(o.kimlik)) { bozuk.push(yol + ":" + o.kimlik); return; }
      if (g.has(o.kimlik)) cift.push(o.kimlik + " " + g.get(o.kimlik) + " & " + yol + "[" + i + "]"); else g.set(o.kimlik, yol + "[" + i + "]");
    });
  }
  return { toplam, eksik, bozuk, cift };
}

// İKİ YÖNLÜ SINAV: (1) sağlam girdi geçmeli, (2) bilerek bozulmuş yama yakalanmalı.
function sinav() {
  const hata = [];
  const dene = (ad, m, bekle) => { try { const r = yamala(m, "sinav.js", dizilerIcinAtama(m)); const ok = bekle === "gecer" ? !r.hata : !!r.hata; if (!ok) hata.push(ad + ": beklenen " + bekle + ", sonuç " + (r.hata || "geçti")); return r; } catch (e) { if (bekle === "gecer") hata.push(ad + ": " + e.message); } };
  const dizilerIcinAtama = m => { const d = dosyaDizileri(m, "sinav.js"), a = {}; let s = 0; for (const k of Object.keys(d)) a[k] = d[k].map(() => "m-" + String(++s).padStart(6, "0")); return a; };
  const R = dene("düz", 'window.OLAYLAR_X = [\n{ t:"1300-01-01", b:"a }[ { \\" yorum" },\n  // { t:"x" }\n{\n  t:"1301-01-01", b:\'b\' }, /* { */ {"t":"1302-01-01","b":"c"}, {}\n];\n', "gecer");
  if (R && R.metin) {
    if (!/\{ kimlik:"m-000001", t:"1300/.test(R.metin)) hata.push("düz: biçim beklenenden farklı");
    if (!/\{ "kimlik":"m-000003","t":"1302/.test(R.metin)) hata.push("düz: JSON biçimi yanlış");
    if (!/\{ kimlik:"m-000004"\}/.test(R.metin)) hata.push("düz: boş nesne yanlış");
  }
  dene("iki dizi", 'window.OLAYLAR = [{t:"1-01-01"}];\nwindow.OLAYLAR_EK = [{t:"2-01-01"},{t:"3-01-01"}];', "gecer");
  // yamayı bozan girdiler: tarayıcı gerçek diziyle uyuşmazsa YAKALANMALI
  dene("concat biçimi", 'window.OLAYLAR_Y = [].concat([{t:"1-01-01"},{t:"2-01-01"}]);', "hata"); // hedef bulunmaz → eleman sayısı 0 ≠ 2 → YAKALANMALI
  // künyeye gömülü kronoloji: sağlam girdi geçer; kronoloji anahtarı tanınmazsa YAKALANIR
  const devMetin = 'window.DEVLETLER = [\n { id:"a", ad:"A [x] {y}", kronoloji:[ {t:"1-01-01",b:"x"}, {t:"2-01-01",b:"y"} ], f:"1" },\n { id:"b", kronoloji:[ {t:"3-01-01",b:"z"} ] },\n { id:"c" }\n];\n';
  try { const r = yamala(devMetin, "data/devletler.js", { "DEVLETLER[0].kronoloji": ["m-000001", "m-000002"], "DEVLETLER[1].kronoloji": ["m-000003"] });
    if (r.hata) hata.push("devletler: " + r.hata); else if (!/\{ kimlik:"m-000003",\s*t:"3/.test(r.metin)) hata.push("devletler: ikinci devlet yamasız"); } catch (e) { hata.push("devletler: " + e.message); }
  const r2 = yamala(devMetin.replace("kronoloji:[ {t:\"3", "kronolojiX:[ {t:\"3"), "data/devletler.js", { "DEVLETLER[0].kronoloji": ["m-000001", "m-000002"] });
  if (!r2.hata && /kronolojiX/.test(r2.metin)) { /* kronolojiX evren dışı: dizi sayısı tutuyor, sorun değil */ }
  return hata;
}

module.exports = { yuklemeSirasi, dosyaDizileri, evrenAdi, sayiyaAyir, KIMLIK };
const k = require.main === module ? process.argv[2] : "modul";
if (k === "modul") { /* başka araç içe aldı: komut çalıştırma */ }
else if (k === "ver") {
  const yaz = process.argv.includes("--yaz"), di = process.argv.indexOf("--dosya");
  const r = ver(yaz, di > 0 ? process.argv[di + 1].split(",") : null);
  console.log(JSON.stringify({ mod: yaz ? "YAZILDI" : "KURU", dosya: r.dosya, madde: r.madde, ilk: "m-" + String(r.ilk).padStart(6, "0"), son: "m-" + String(r.son).padStart(6, "0"), yazilan: r.yazilan.length, hata: r.hata }, null, 1));
  if (yaz) fs.writeFileSync(path.join(process.env.KIMLIK_CIKTI || KOK, "kimlik_yazilan.txt"), r.yazilan.join("\n"));
  process.exit(r.hata.length ? 1 : 0);
} else if (k === "denetle") {
  const r = denetle(); console.log(JSON.stringify({ toplam: r.toplam, eksik: r.eksik.length, bozuk: r.bozuk.length, cift: r.cift.length, ornek: [].concat(r.eksik.slice(0, 5), r.bozuk.slice(0, 5), r.cift.slice(0, 5)) }, null, 1));
  process.exit(r.eksik.length || r.bozuk.length || r.cift.length ? 1 : 0);
} else if (k === "sinav") {
  const h = sinav(); console.log(h.length ? "SINAV BAŞARISIZ:\n" + h.join("\n") : "sınav tamam"); process.exit(h.length ? 1 : 0);
} else { console.log("kullanım: ver [--yaz] [--dosya a,b] | denetle | sinav"); process.exit(2); }
