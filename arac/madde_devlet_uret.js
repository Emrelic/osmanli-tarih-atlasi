// arac/madde_devlet_uret.js — devlet kimliği olmayan kronoloji maddelerini KURAL TABANLI devlete bağlar.
// Modelsiz, yalnız okur; yan eşleme dosyası yazar (maddelerin kendisine DOKUNMAZ).
//   node arac/madde_devlet_uret.js [--yaz] [--kok <depo>] [--ozet <json>]
// Çıktı (--yaz): data/madde_devlet.js  → window.MADDE_DEVLET = { "<madde kimlik>": ["devlet-id", …] }
//               denetim/madde-devlet-1214.tsv  (kimlik · kaynak basamağı · kimlikler · tarih · madde · dosya)
// Yalnız YENİ bağlanan maddeler yazılır (zaten devlet/devletler/taraflar kimliği olanlar dosyada YOK).
// Güven sırası: A mevcut alan · B taraflar adı · C dosya adı (zincir) · D kapsam:ic→osmanli ·
//               E yer_id → yerleşimin o gündeki sahibi (kaynaklı yerleşim) · F yer (tek yer adı, birebir).
// Her eşleme devletin ömrü (devletler.js f/t) içinde olmalı (±TOL gün); belirsizse BAĞLANMAZ.
"use strict";
const fs = require("fs"), vm = require("vm"), path = require("path");
const arg = (a, v) => { const i = process.argv.indexOf(a); return i < 0 ? v : process.argv[i + 1]; };
const KOK = arg("--kok", "."), YAZ = process.argv.includes("--yaz"), OZET = arg("--ozet", null);
const D = path.join(KOK, "data"), TOL = 366;

const w = {}; w.window = w; vm.createContext(w);
for (const f of fs.readdirSync(D).filter(x => x.endsWith(".js") && !x.startsWith("ceviri_") && x !== "madde_devlet.js" &&
  !/^(devletler_harita|donemler|paket_)|_parca|petek/.test(x))) {
  try { vm.runInContext(fs.readFileSync(path.join(D, f), "utf8"), w, { filename: f, timeout: 30000 }); } catch (e) { /* atla */ }
}
const A = x => x == null ? [] : [].concat(x);
const gunNo = s => { const m = /^(-?)(\d+)-(\d+)-(\d+)/.exec(String(s || "")); if (!m) return null; return (m[1] ? -1 : 1) * (+m[2]) * 372 + (+m[3]) * 31 + (+m[4]); };

// ── devlet ömürleri ─────────────────────────────────────────────────────────────
const OSM = { f: gunNo("1281-01-01"), t: gunNo("1922-11-01") };
const omur = { osmanli: OSM };
const gercek = new Set();
for (const d of w.DEVLETLER) {
  gercek.add(d.id);
  omur[d.id] = { f: d.f ? gunNo(d.f) : -1e12, t: d.t ? gunNo(d.t) : 1e12 };
}
const gecerliId = id => gercek.has(id) || id === "osmanli";
// ömür testi: sıkı (içinde) ya da tolerans (±TOL gün)
const icinde = (id, g) => { const o = omur[id]; return !!o && g >= o.f && g <= o.t; };
const yakin = (id, g) => { const o = omur[id]; return !!o && g >= o.f - TOL && g <= o.t + TOL; };
// zincir: o günde tek bir adayın sıkı ya da (sıkı yoksa) toleranslı yaşaması şart; yoksa/çoksa belirsiz.
function zincirdenSec(zincir, g) {
  let s = zincir.filter(id => icinde(id, g));
  if (s.length === 1) return s;
  if (s.length > 1) return null;
  s = zincir.filter(id => yakin(id, g));
  return s.length === 1 ? s : null;
}

// ── C: dosya adı → zincir (elle, denetlenebilir; her kimlik doğrulanır) ───────────
const ZINCIR = {
  rusya: ["kiev-rusu", "moskova", "rusya", "rusya-gecici-hukumet", "sovyet-rusya", "rusya-federasyonu"],
  "rusya-knez": ["kiev-rusu", "moskova"],   // KNEZ/KIEV dosyaları: 1547 sonrası Rusya'ya değil komşu devletlere dair maddeler de var → zincir kısa
  "rusya-sscb": ["rusya-gecici-hukumet", "sovyet-rusya", "rusya-federasyonu"],
  iran: ["ilhanli", "celayirli", "muzafferi", "timurlu", "karakoyunlu", "akkoyunlu", "safevi", "afsar", "zend", "kacar", "iran"],
  fransa: ["fransa", "fransa-cumhuriyet"],
  macaristan: ["macaristan", "macaristan-habsburg", "macaristan-halk-cumhuriyeti", "macaristan-naiplik", "macaristan-halk", "macaristan-cumhuriyeti"],
  isvec: ["isvec-birlik-oncesi", "isvec"],
  hollanda: ["hollanda-kontlugu", "habsburg-hollandasi", "hollanda"],
  danimarka: ["danimarka-erken", "danimarka"],
  habsburg: ["avusturya-marki", "avusturya-dukaligi", "habsburg", "avusturya-cumhuriyet", "avusturya-ikinci-cumhuriyet"],
  bohemya: ["bohemya-dukaligi", "bohemya"],
  romanya: ["romanya", "romanya-kralligi", "romanya-halk", "romanya-cumhuriyeti"],
  lehistan: ["polonya-erken", "lehistan", "kongre-polonyasi", "polonya-naiplik-kralligi", "polonya"],
  japonya: ["heian-japonya", "kamakura", "muromachi", "edo-bakufu", "meiji-japonya", "japonya-devleti"],
  cin: ["song", "yuan-hanedani", "ming-hanedani", "qing-hanedani", "cin-cumhuriyeti", "cin-halk-cumhuriyeti"],
  misir: ["fatimi", "eyyubi", "memluk", "misir-eyaleti", "misir-kavalali", "misir-sultanligi", "misir-kralligi", "misir-cumhuriyeti", "misir-arap-cumhuriyeti"],
  hindistan: ["delhi-sultanligi", "babur-imparatorlugu", "hindistan-cumhuriyeti"],
  sirbistan: ["sirbistan-nemanjic", "sirbistan-prensligi", "sirbistan-kralligi"],
  gurcistan: ["gurcistan", "gurcistan-demokratik-cumhuriyeti", "gurcistan-cumhuriyeti"],
  bulgaristan: ["bulgar-carligi", "bulgaristan-prensligi", "bulgaristan-kralligi", "bulgaristan-halk", "bulgaristan-cumhuriyeti"],
  yunanistan: ["yunanistan", "yunanistan-cumhuriyeti"],
  almanya: ["almanya", "almanya-muttefik-isgali", "almanya-birlesik"],
  ingiltere: ["ingiltere"], ispanya: ["ispanya"], portekiz: ["portekiz"], bizans: ["bizans"], abd: ["abd"],
  memluk: ["memluk"], safevi: ["safevi"], habesistan: ["habesistan"], kirim: ["kirim"],
  altinorda: ["altinorda"], akkoyunlu: ["akkoyunlu"], karakoyunlu: ["karakoyunlu"], venedik: ["venedik"],
  italya: ["italya", "italya-cumhuriyeti"],
};
// Dosya soneki → zincir anahtarı (KRONOLOJI_<AD>); yalnız burada yazılı olanlar bağlanır (+ kendi adı zincirse).
const DOSYA_ANAHTAR = {
  RUSYA_SSCB: "rusya-sscb", RUSYA_KNEZ: "rusya-knez", RUSYA_KIEV: "rusya-knez", INGILTERE_ORTA: "ingiltere", INGILTERE_HEPTARSI: "ingiltere",
  INGILTERE_CUKUR: "ingiltere", INGILTERE_BIRLESIK: "ingiltere", INGILTERE_BIRLESIK2: "ingiltere",
  IRAN_ARDILLARI: "iran", IRAN_A1: "iran", IRAN_A2: "iran", IRAN_B1: "iran", IRAN_B2: "iran",
  DANIMARKA_A: "danimarka", HABSBURG_A: "habsburg", HABSBURG_B: "habsburg", ISVEC_A: "isvec", ISPANYA_A: "ispanya", ISPANYA_B: "ispanya",
  MACARISTAN_A: "macaristan", HOLLANDA_A: "hollanda", HOLLANDA_B: "hollanda", HOLLANDA_C: "hollanda", HABESISTAN_A: "habesistan",
  PORTEKIZ_A: "portekiz", PORTEKIZ_B: "portekiz", PORTEKIZ_C: "portekiz", BOHEMYA_A: "bohemya", MEMLUK_A: "memluk",
  ROMANYA_A: "romanya", SAFEVI_A: "safevi", SIRBISTAN: "sirbistan", CIN: "cin", JAPONYA: "japonya", MISIR: "misir", HINDISTAN: "hindistan",
  FRANSA: "fransa", LEHISTAN: "lehistan", MACARISTAN: "macaristan", GURCISTAN: "gurcistan", ALMANYA: "almanya", YUNANISTAN: "yunanistan",
  BULGARISTAN: "bulgaristan", ITALYA: "italya", VENEDIK: "venedik", ABD: "abd",
};
for (const [k, z] of Object.entries(ZINCIR)) for (const id of z) if (!gecerliId(id)) { console.error("ZİNCİR KİMLİĞİ GERÇEK DEĞİL: " + k + " → " + id); process.exit(2); }
function dosyaZinciri(dosya) {
  if (!/^KRONOLOJI_/.test(dosya) || /^KRONOLOJI_(SINIR|COK)_/.test(dosya)) return null;
  const ad = dosya.slice(10);
  const anah = DOSYA_ANAHTAR[ad];
  if (anah) return ZINCIR[anah];
  const b = ad.toLowerCase();
  const id = [b, b.replace(/_/g, "-")].find(x => gercek.has(x));   // app.js derinKronolojiBindir ile aynı
  if (!id) return null;
  return ZINCIR[id] || [id];
}

// ── E/F: yerleşim sahibi ────────────────────────────────────────────────────────
const yer = {};   // ad → [yerleşim]
for (const k of Object.keys(w).filter(k => /^YERLESIMLER/.test(k) && Array.isArray(w[k])))
  for (const y of w[k]) if (y && y.ad) (yer[y.ad] = yer[y.ad] || []).push(y);
const ic = (p, g) => { const f = gunNo(p.f), t = gunNo(p.t); return f != null && t != null && g >= f && g < t; };
function sahip(y, g) {   // js/suzgec.js sahipAnahtari ile aynı öncelik: d → osmanli, v → tabi, s → s.d
  if ((y.d || []).some(p => ic(p, g))) return "osmanli";
  const v = (y.v || []).find(p => ic(p, g)); if (v) return v.kid && gecerliId(v.kid) ? v.kid : null;
  const s = (y.s || []).find(p => ic(p, g)); return s && s.d && gecerliId(s.d) ? s.d : null;
}
function yerSahibi(ad, g) {
  const l = yer[ad]; if (!l) return { neden: "yer-yok" };
  const kay = l.filter(y => y.kaynak && String(y.kaynak).trim());
  if (!kay.length) return { neden: "yerlesim-kaynaksiz" };
  const set = new Set();
  for (const y of kay) { const o = sahip(y, g); if (o) set.add(o); const o2 = sahip(y, g - 1); if (o2) set.add(o2); }
  if (l.length > kay.length && !set.size) return { neden: "yerlesim-kaynaksiz" };
  if (!set.size) return { neden: "sahipsiz" };
  // yinelenen adlı yerleşimler farklı sahiplere işaret ediyorsa belirsiz
  if (kay.length > 1) { const a = new Set(kay.map(y => sahip(y, g)).filter(Boolean)); if (a.size > 1) return { neden: "yer-cok-anlamli" }; }
  return { ids: [...set].filter(id => yakin(id, g)) };
}

// ── B: taraflar serbest ad → devlet (tekil, ömür içinde) ─────────────────────────
const norm = s => String(s == null ? "" : s).replace(/İ/g, "i").replace(/I/g, "i").replace(/ı/g, "i").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/['‘’`ʼ]/g, "").replace(/\s+/g, " ").trim();
const adIx = {};   // normalize ana ad → [id]
for (const d of w.DEVLETLER) {
  const ana = norm(String(d.ad).replace(/\(.*$/, "").replace(/[\/→].*$/, ""));
  if (ana && ana.length > 3) (adIx[ana] = adIx[ana] || []).push(d.id);
}
function tarafAdi(tok, g) {
  const n = norm(tok);
  if (gercek.has(tok)) return [tok];
  const l = adIx[n]; if (!l) return null;
  const s = l.filter(id => icinde(id, g)); return s.length === 1 ? s : null;
}

// ── maddeleri tara ──────────────────────────────────────────────────────────────
const sayac = {}, say = (k, n = 1) => { sayac[k] = (sayac[k] || 0) + n; };
const sonuc = {};            // kimlik → { ids:[...], k:"B"… , t, b, dosya }
const kimliksiz = {};        // dosya → adet (bağlanabilir olup kimliği olmayan)
const belirsiz = {};         // neden → adet
const omurDisi = [];         // A: mevcut etiket ömür dışı
const hamEtiket = {};        // dosya adı bazlı: "var" sayısı
const seen = new Set(); let toplam = 0, varA = 0, varTaraf = 0;
const dosyaBelirsiz = {};
for (const k of Object.keys(w)) {
  if (!/^(KRONOLOJI|OLAYLAR)/.test(k) || !Array.isArray(w[k])) continue;
  for (const o of w[k]) {
    if (!o || typeof o !== "object" || typeof o.t !== "string" || typeof o.b !== "string") continue;
    const kim = o.kimlik || o.t + "|" + o.b;
    if (seen.has(kim)) continue; seen.add(kim); toplam++;
    const g = gunNo(o.t);
    const mevcut = [].concat(A(o.devlet), A(o.devletler)).filter(x => typeof x === "string");
    const tarafId = A(o.taraflar).filter(x => typeof x === "string" && gercek.has(x));
    if (mevcut.length) { varA++; if (g != null) mevcut.forEach(id => { if (gecerliId(id) && !yakin(id, g)) omurDisi.push([kim, id, o.t]); }); continue; }
    if (tarafId.length) { varTaraf++; continue; }
    if (g == null) { belirsiz["tarih-okunamadi"] = (belirsiz["tarih-okunamadi"] || 0) + 1; continue; }
    let ids = null, kay = null, neden = null;
    // B: taraflar serbest adı
    const tk = A(o.taraflar).filter(x => typeof x === "string").flatMap(x => x.split(/\s*(?:→|⇄|↔|;|,| ve )\s*/));
    if (tk.length) { const b = new Set(); tk.forEach(t => (tarafAdi(t, g) || []).forEach(i => b.add(i))); if (b.size) { ids = [...b]; kay = "B"; } }
    // C: dosya adı
    if (!ids) {
      const z = dosyaZinciri(k);
      if (z) { const s = zincirdenSec(z, g); if (s) { ids = s; kay = "C"; } else neden = "dosya-zinciri-belirsiz-ya-omur-disi"; }
    }
    // D: Osmanlı iç kapsam
    if (!ids && /^OLAYLAR/.test(k) && o.kapsam === "ic") {
      const s = zincirdenSec(["osmanli", "tbmm-turkiye", "turkiye-cumhuriyeti"], g);
      if (s) { ids = s; kay = "D"; } else neden = "ic-omur-disi";
    }
    // E: yer_id
    if (!ids && o.yer_id) {
      const r = yerSahibi(String(o.yer_id), g);
      if (r.ids && r.ids.length) { ids = r.ids; kay = "E"; } else neden = "E-" + (r.neden || "omur-disi");
    }
    // F: yer (tek yer adı, birebir)
    if (!ids && o.yer && !o.yer_id) {
      const ys = A(o.yer).map(String);
      if (ys.length === 1) {
        const r = yerSahibi(ys[0].trim(), g);
        if (r.ids && r.ids.length) { ids = r.ids; kay = "F"; } else neden = neden || "F-" + (r.neden || "omur-disi");
      }
    }
    if (!ids) { const n = neden || "ipucu-yok"; belirsiz[n] = (belirsiz[n] || 0) + 1; dosyaBelirsiz[k] = (dosyaBelirsiz[k] || 0) + 1; continue; }
    ids = ids.filter(gecerliId);
    if (!ids.length) continue;
    say("bagli-" + kay);
    if (!o.kimlik) { kimliksiz[k] = (kimliksiz[k] || 0) + 1; say("kimliksiz"); }   // anahtar: OLAY_TARAF gibi "t|b"
    sonuc[kim] = { ids, k: kay, t: o.t, b: o.b, dosya: k };
  }
}
const yeni = Object.keys(sonuc).length;
const ozet = { toplam, varA, varTaraf, bagli: yeni, kimliksizBagli: sayac.kimliksiz || 0, basamak: Object.fromEntries(Object.entries(sayac).filter(([k]) => k.startsWith("bagli-"))),
  belirsiz, belirsizToplam: Object.values(belirsiz).reduce((a, b) => a + b, 0), omurDisiMevcut: omurDisi.length,
  enBelirsizDosya: Object.entries(dosyaBelirsiz).sort((a, b) => b[1] - a[1]).slice(0, 40) };
console.log(JSON.stringify(ozet, null, 1));
if (OZET) fs.writeFileSync(OZET, JSON.stringify({ ozet, omurDisi: omurDisi.slice(0, 200) }, null, 1));
if (YAZ) {
  const anah = Object.keys(sonuc).sort();
  const js = '// data/madde_devlet.js — YAN EŞLEME (kural tabanlı; arac/madde_devlet_uret.js ÜRETİR, elle düzenleme).\n' +
    '// Kronoloji maddesinin `kimlik`i → devlet kimlikleri (data/devletler.js `id`; "osmanli" künyesiz çekirdek).\n' +
    '// Yalnız maddede devlet/devletler/taraflar kimliği OLMAYAN ve kural tabanlı bağlanabilen maddeler. Maddelere dokunulmaz.\n' +
    '// Henüz js/app.js tarafından OKUNMAZ (index.html\'e <script> satırı + okuma Emre kararı).\n' +
    "window.MADDE_DEVLET = {\n" + anah.map(a => JSON.stringify(a) + ":" + JSON.stringify(sonuc[a].ids)).join(",\n") + "\n};\n";
  fs.writeFileSync(path.join(D, "madde_devlet.js"), js);
  const tsv = "kimlik\tbasamak\tdevlet\ttarih\tmadde\tdosya\n" + anah.map(a => [a, sonuc[a].k, sonuc[a].ids.join(","), sonuc[a].t, sonuc[a].b.replace(/\s+/g, " ").slice(0, 110), sonuc[a].dosya].join("\t")).join("\n") + "\n";
  fs.writeFileSync(path.join(KOK, "denetim/madde-devlet-1214.tsv"), tsv);
  console.error("yazıldı: data/madde_devlet.js (" + anah.length + " madde)");
}
