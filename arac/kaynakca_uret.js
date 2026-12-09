// kaynakca_uret.js — KAYNAKÇA İNDEKSİ ÜRETİCİ (KAYNAKCA-1202, Emre 2 Aralık 2026: "kaynakçaya önem verelim")
//
// Her kronoloji maddesinin `kaynak:` alanını (ve kaynaklı halka kayıtlarının `kaynak` nesnesini)
// toplar, projenin KENDİ sınıflayıcısıyla (js/kaynak_damga.js + data/kaynak_guven.js, tablo-güdümlü)
// parçalar, parçaları TEKİL KAYNAĞA indirger ve data/kaynakca.js'i yazar. SALT OKUR + tek çıktı.
//
// KULLANIM (Node, tarayıcı gibi vm):   node arac/kaynakca_uret.js [--kuru]
// ÇIKTI   data/kaynakca.js            window.KAYNAKCA (tembel yüklenir, index.html'e EKLENMEZ)
//         denetim/KAYNAKCA-1202/      ozet.md · kaynaksiz.tsv (BORÇ listesi) · gurultu.tsv
// NE YAPMAZ  Kaynak UYDURMAZ: yalnız verideki `kaynak:` metninden okur. `ic_not*` yayına GİTMEZ
//            (site-hız kuralı) ve kaynak olarak da TOPLANMAZ — editoryal nottur, atıf değil.
//
// ŞEMA  window.KAYNAKCA = {
//   surum: 1,
//   k: [[ad, url|"", kademe|"", okunmadi(0/1), tdv(0/1)], …]      kaynak kimliği = dizin
//   o: [[t, b, kaynak_kimlikleri[], tur], …]                      kaynaklı madde (tur: 0 kronoloji, 1 halka)
//   say: {madde, kaynak, bos, bulunamadi, guvensiz, …}
// }
// Madde kimliği çalışma anında hash(t + "|" + b) — js/kaynakca.js ile BİREBİR aynı olmalı.
"use strict";
const fs = require("fs"), vm = require("vm"), path = require("path");
const KOK = path.resolve(__dirname, "..");
const D = path.join(KOK, "data");
const kuru = process.argv.includes("--kuru");

const win = { document: {}, console: console };
win.window = win;
const ctx = vm.createContext(win);
function yukle(f) { vm.runInContext(fs.readFileSync(f, "utf8"), ctx, { filename: f }); }

yukle(path.join(D, "kaynak_guven.js"));
yukle(path.join(KOK, "js", "kaynak_damga.js"));
const KD = win.KaynakDamga;
if (!KD) { console.error("KaynakDamga yüklenemedi — tablo yok"); process.exit(2); }

const dosyalar = fs.readdirSync(D).filter(f => /^(olaylar|kronoloji|kaynakli_halka)[^/]*\.js$/.test(f)).sort();
for (const f of dosyalar) yukle(path.join(D, f));
const anahtarlar = Object.keys(win).filter(k => /^(OLAYLAR|KRONOLOJI_|KAYNAKLI_HALKA)/.test(k) && Array.isArray(win[k])).sort();

// ── yardımcılar ──────────────────────────────────────────────────────────────
const kat = s => String(s).toLocaleLowerCase("tr").replace(/ı/g, "i").normalize("NFD").replace(/[̀-ͯ]/g, "");
const sade = s => kat(s).replace(/[^\p{L}\p{N}]+/gu, "");
function fnv(s) { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h; }
const SIRA = { A: 0, B: 1, K: 2, C: 3, Y: 4, N: 5 };

const GURULTU = /^(Dikkat\b|hassasiyet\b|NOT\s*:|BEYANLI\b|KAYNAK DEĞİL|SINIR-|T\d-|D\d{2,3}\b|gün (DOĞRULANMADI|komşudan)|\[?kunye|TDV dışı kaynak|devletler\.js|WebFetch|[\w-]+\.(?:js|py|md)\b|[^.]*elle doğrulama bekler)/i;
const GURULTU_KOD = /^[A-Z0-9]+(?:-[A-Z0-9]+)+$/;      // oturum/iş kodu (VERI-MS1-1281): atıf değil — HARF DUYARLI
const SLUG_YASAK = new Set(["bu", "de", "da", "madde", "maddesi", "ikincil", "ile", "ve", "icin", "gun", "yil", "bir", "tarih", "okundu", "yok", "dis", "disi", "kapsamiyor", "ilk", "son", "ayni", "md"]);
const BILINEN = new Set();                 // ön geçişte: TDV parçası olarak SINIFLANMIŞ slug'lar
const OKUNMADI = /okunmad|doğrulanmad|doğrulanamad|kontrol edilmedi|erişilemedi|ölçülemedi|teyit bekler|açılamad/i;

function tdvler(p) {                       // parçadaki TDV maddeleri → [{slug, ad}]
  const s = [], gor = new Set();
  let m;
  const ek = (slug, ad) => { if (!gor.has(slug)) { gor.add(slug); s.push({ slug, ad }); } };
  const re1 = /islamansiklopedisi\.org\.tr\/([a-z0-9]+(?:-[a-z0-9]+)*(?:--[a-z0-9]+(?:-[a-z0-9]+)*)?)/g;
  while ((m = re1.exec(p))) ek(m[1], m[1]);
  if (s.length) return s;
  const re2 = /\bTDV(?:\s+İslâm\s+Ansiklopedisi)?\s*[:,—–-]?\s*[`'"«]?([a-z0-9]+(?:-[a-z0-9]+)*(?:--[a-z0-9]+(?:-[a-z0-9]+)*)?)[`'"»]?(?=[\s:,;.)(—–·]|$)/g;
  while ((m = re2.exec(p))) {
    const sinirli = /[`'"«]/.test(m[0].slice(-m[1].length - 1, -m[1].length) || "") || /[`'"»]$/.test(m[0]);
    if (SLUG_YASAK.has(m[1]) || !(BILINEN.has(m[1]) || sinirli)) continue;
    ek(m[1], m[1]);
  }
  if (s.length) return s;
  m = /^TDV\s+İslâm\s+Ansiklopedisi[\s,:—–-]*[`'"«]?([^`'"»,:(\n]{2,60}?)[`'"»]?(?:\s*\(|\s*,|\s*:|\s+md\b|\s+madde|\s+—|$)/.exec(p);
  if (m && /^[A-ZÇĞİÖŞÜÂÎÛ]/.test(m[1].trim())) { const f =kat(m[1]).trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); if (f) ek("~" + f, m[1].trim()); }
  return s;
}

const KES = [/[:：]\s*[«“"'‘]/, /\s+[—–]\s+/, /\s*https?:\/\//, /\s+(?:alıntı|okundu|açıldı|gövdesi okundu)\b/i,
  /\s*\((?:okundu|açıldı|erişim|gövde|cilt\/sayfa)/i, /\s*[“"]/, /\s+\[/];
function baslik(p) {
  let s = p.replace(/^\[[^\]]{1,60}\]\s*/, "");
  let en = s.length;
  for (const r of KES) { const m = r.exec(s); if (m && m.index < en && m.index > 5) en = m.index; }
  s = s.slice(0, en);
  s = s.replace(/\s*\([^()]*(?:doğrulan|okunmad|kontrol|bulunamad|teyit)[^()]*\)/gi, "");
  s = s.replace(/^(?:akademik|dayanak|çift teyit|ikincil|teyit|kaynak)\s*:\s*/i, "");
  // yer göstergesi (sayfa/cilt/bölüm) ESERİ değiştirmez: eser tek kaynak olsun
  s = s.replace(/[,;]?\s*(?:(?:^|\s)ss?\.\s*|(?:^|\s)pp?\.\s*|\ssayfa\s+|\sjuan\s+|\smd\.\s*|\sfol\.\s*)\d[\d\s\-–.,/]*(?=[.,;)]|$).*$/i, "");
  s = s.replace(/[,;.]\s*(?:Sayfa numarası|sayfa no)[^,;]*$/i, "");
  while ((s.match(/\)/g) || []).length > (s.match(/\(/g) || []).length) s = s.replace(/\)[^)]*$/, "");
  while ((s.match(/\(/g) || []).length > (s.match(/\)/g) || []).length) s = s.replace(/\s*\([^(]*$/, "");
  s = s.replace(/[\s:,;.·\-–—(]+$/, "").trim();
  if (s.length < 6) s = p.slice(0, 90).trim();
  return s.length > 170 ? s.slice(0, 167) + "…" : s;
}

// kaynak kayıt defteri
const defter = new Map();                  // anahtar → {ad,url,kademe sayac,ok,top,tdv}
function kaydet(anahtar, ad, url, kademe, okunmadi, tdv) {
  let e = defter.get(anahtar);
  if (!e) { e = { id: -1, anahtar, ad, url: url || "", kd: {}, ok: 0, top: 0, tdv: tdv ? 1 : 0, adS: {} }; defter.set(anahtar, e); }
  e.top++; if (okunmadi) e.ok++;
  e.kd[kademe || ""] = (e.kd[kademe || ""] || 0) + 1;
  e.adS[ad] = (e.adS[ad] || 0) + 1;
  if (!e.url && url) e.url = url;
  return e;
}

const maddeler = new Map();                // t|b → {t,b,tur,src:Set(e)}
const kaynaksiz = [];                      // BORÇ
const gurultu = [];
const say = { toplam: 0, dosyaMadde: 0, halka: 0, bos: 0, bulunamadi: 0, guvensiz: 0, taninmayan: 0, guvenli: 0, ikincil: 0, kaynakliMadde: 0 };

function maddeIsle(o, dizi, tur) {
  const t = String(o.t || o.tarih || o.f || ""), b = String(tur === 1 ? ((o.yer || "") + " — " + (o.devlet || "") + " sahipliği (" + (o.id || "") + ")") : (o.b_tr || o.b || ""));
  const kaynakMetin = tur === 1 ? (o.kaynak && typeof o.kaynak === "object" ? [o.kaynak.ad, o.kaynak.sayfa ? "s. " + o.kaynak.sayfa : ""].filter(Boolean).join(", ") : String(o.kaynak || "")) : (o.kaynak == null ? "" : String(o.kaynak));
  say.toplam++;
  let r;
  if (tur === 1) {
    r = kaynakMetin ? KD.damgala(kaynakMetin, t) : KD.damgala("", t);
    if (o.kaynak && o.kaynak.slug && !/islamansiklopedisi/.test(kaynakMetin)) r.parcalar = r.parcalar;   // slug ayrıca aşağıda
  } else r = KD.maddeDamga({ kaynak: o.kaynak, t: o.t });
  say[r.damga] = (say[r.damga] || 0) + 1;
  if (r.damga === "bos" || r.damga === "bulunamadi") { kaynaksiz.push([r.damga, dizi, t, b, kaynakMetin.slice(0, 160)]); if (!r.parcalar.length) return; }
  const key = t + "|" + b;
  let m = maddeler.get(key);
  if (!m) { m = { t, b, tur, src: new Set() }; maddeler.set(key, m); }
  if (r.damga === "guvensiz") kaynaksiz.push(["guvensiz", dizi, t, b, kaynakMetin.slice(0, 160)]);
  for (const x of r.parcalar) {
    const p = x.p;
    if (/^bulunamad/i.test(p)) continue;
    const okn = OKUNMADI.test(p);
    if (SLUG_YASAK.has(p) || /^(?:yıl|gün|ay) hassasiyeti$/i.test(p)) { gurultu.push([dizi, t, b, p.slice(0, 120)]); continue; }   // "ikincil" gibi açıklama sözcüğü TDV slug'ı DEĞİL (sınıflayıcı yanlış bağ verir)
    if (x.url && /^[a-z0-9]+(?:-[a-z0-9]+)*(?:--[a-z0-9]+(?:-[a-z0-9]+)*)?$/.test(p)) { m.src.add(kaydet("tdv:" + p, "TDV İslâm Ansiklopedisi, «" + p + "»", "https://islamansiklopedisi.org.tr/" + p, "A", okn, 1)); continue; }
    if (GURULTU.test(p) || GURULTU_KOD.test(p)) { gurultu.push([dizi, t, b, p.slice(0, 120)]); continue; }
    const tl = tdvler(p);
    if (tl.length) {
      for (const d of tl) {
        const slugGercek = d.slug[0] !== "~";
        const e = kaydet("tdv:" + d.slug, "TDV İslâm Ansiklopedisi, «" + (slugGercek ? d.slug : d.ad) + "»",
          slugGercek ? "https://islamansiklopedisi.org.tr/" + d.slug : "", "A", okn, 1);
        m.src.add(e);
      }
      continue;
    }
    const ad = baslik(p);
    const url = (/https?:\/\/[^\s)'"»]+/.exec(p) || [""])[0].replace(/[.,;]+$/, "");
    const sk = sade(ad);
    const dayanakli = x.kademe === "A" || x.kademe === "B" || x.kademe === "K" || x.kademe === "C";
    if (sk.length < 4 || (!dayanakli && /^[\d«“"'‘\p{Ll}]/u.test(ad) && !/^https?:/.test(ad))) { gurultu.push([dizi, t, b, p.slice(0, 120)]); continue; }
    m.src.add(kaydet("k:" + sk.slice(0, 120), ad, url, x.kademe || "", okn, 0));
  }
  if (tur === 1 && o.kaynak && o.kaynak.slug) m.src.add(kaydet("tdv:" + o.kaynak.slug, "TDV İslâm Ansiklopedisi, «" + o.kaynak.slug + "»", "https://islamansiklopedisi.org.tr/" + o.kaynak.slug, "A", false, 1));
}

for (const k of anahtarlar) {            // ön geçiş: sınıflayıcının TDV bağı verdiği slug'lar = bilinen slug kümesi
  if (/^KAYNAKLI_HALKA/.test(k)) continue;
  for (const o of win[k]) if (o && typeof o === "object" && o.kaynak != null)
    for (const x of KD.maddeDamga({ kaynak: o.kaynak, t: o.t }).parcalar) if (x.url && /^[a-z0-9-]+$/.test(x.p)) BILINEN.add(x.p);
}
for (const k of anahtarlar) {
  const tur =/^KAYNAKLI_HALKA/.test(k) ? 1 : 0;
  for (const o of win[k]) if (o && typeof o === "object") maddeIsle(o, k, tur);
}

// ── kimlik ata, çarpışma denetimi, yaz ────────────────────────────────────────
const kaynaklar = [...defter.values()].sort((a, b) => b.top - a.top || (a.ad < b.ad ? -1 : 1));
kaynaklar.forEach((e, i) => { e.id = i; });
const cipak = [];
const kaynakDizi = kaynaklar.map(e => {
  const kd = Object.entries(e.kd).sort((a, b) => b[1] - a[1] || (SIRA[a[0]] ?? 9) - (SIRA[b[0]] ?? 9))[0][0];
  const ad = Object.entries(e.adS).sort((a, b) => b[1] - a[1])[0][0];
  // kararlı kimlik: kaynak ANAHTARININ (normalleştirilmiş ad / tdv:slug) özeti — yeniden üretimde kaymaz
  const kid = fnv(e.anahtar).toString(36).padStart(7, "0").slice(-6);
  const bos = e.tdv ? 0 : ((/^[\p{L}.'’ &-]{2,40}\s*\(\d{4}\)$/u.test(ad) || (/^[\p{L}.'’ &-]{3,40}$/u.test(ad) && ad.trim().split(/\s+/).length <= 4 && !e.url)) ? 1 : 0);
  if (bos) cipak.push([ad, e.top]);
  return [ad, e.url, kd, e.ok * 2 >= e.top ? 1 : 0, e.tdv, kid, bos];
});
{ const g = new Set(); kaynakDizi.forEach(k => { while (g.has(k[5])) k[5] = (parseInt(k[5], 36) + 1).toString(36).padStart(6, "0").slice(-6); g.add(k[5]); }); }
const hashSayac = new Map();
const maddeDizi = [];
for (const m of maddeler.values()) {
  if (!m.src.size) { if (!kaynaksiz.some(x => x[2] === m.t && x[3] === m.b)) kaynaksiz.push(["ayiklanamadi", "-", m.t, m.b, "kaynak alanı var ama atıf biçiminde ayrıştırılamadı (gürültü.tsv)"]); continue; }
  const h = fnv(m.t + "|" + m.b);
  hashSayac.set(h, (hashSayac.get(h) || 0) + 1);
  maddeDizi.push([m.t, m.b, [...m.src].map(e => e.id).sort((a, b) => a - b), m.tur]);
}
maddeDizi.sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : a[1] < b[1] ? -1 : 1));
const carp = [...hashSayac.values()].filter(n => n > 1).length;

say.madde = maddeDizi.length; say.kaynak = kaynakDizi.length; say.hashCarpisma = carp;
say.cipak = cipak.length; say.tdv = kaynakDizi.filter(k => k[4]).length; say.okunmadi = kaynakDizi.filter(k => k[3]).length;
say.kaynaksizBorc = kaynaksiz.filter(x => x[0] !== "guvensiz").length;
const cikti = "// ÜRETİLMİŞ — elle düzenleme. Üretici: arac/kaynakca_uret.js (KAYNAKCA-1202). Tembel yüklenir (js/kaynakca.js).\n" +
  "window.KAYNAKCA=" + JSON.stringify({ surum: 1, k: kaynakDizi, o: maddeDizi, say }) + ";\n";
console.log(JSON.stringify(say));
console.log("dizi sayısı:", anahtarlar.length, "· dosya:", dosyalar.length, "· boyut:", (cikti.length / 1048576).toFixed(2), "MB · gürültü parça:", gurultu.length);
if (kuru && !process.env.KC_DEBUG) process.exit(0);

fs.writeFileSync(path.join(D, "kaynakca.js"), cikti);
const od = path.join(KOK, "denetim", "KAYNAKCA-1202");
fs.mkdirSync(od, { recursive: true });
const tsv = r => r.map(x => x.map(c => String(c).replace(/[\t\n\r]+/g, " ")).join("\t")).join("\n") + "\n";
fs.writeFileSync(path.join(od, "kaynaksiz.tsv"), "damga\tdizi\tt\tb\tkaynak_alani\n" + tsv(kaynaksiz));
fs.writeFileSync(path.join(od, "cipak.tsv"), "ad\tparca_sayisi\n" + tsv(cipak));
fs.writeFileSync(path.join(od, "gurultu.tsv"), "dizi\tt\tb\tparca\n" + tsv(gurultu));
const ilk = kaynakDizi.slice(0, 25).map((k, i) => `${i + 1}. ${k[0]} — ${kaynaklar[i].top} parça`).join("\n");
fs.writeFileSync(path.join(od, "ozet.md"), "# KAYNAKÇA ÜRETİMİ — ölçüm\n\n```\n" + JSON.stringify(say, null, 1) + "\n```\n\nEn çok geçen 25 kaynak:\n\n" + ilk + "\n");
if (process.env.KC_DEBUG) {
  const tek = kaynaklar.filter(e => e.top === 1);
  console.log("tek:", tek.length, "TDV:", kaynaklar.filter(e=>e.tdv).length);
  for (let i = 0; i < tek.length; i += Math.floor(tek.length / 45)) console.log("  ", tek[i].ad);
}
