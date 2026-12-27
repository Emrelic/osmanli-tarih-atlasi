// GEZİ SIRASI — devlet devlet gezinin öncelik listesi (Emre, 27 Aralık 2026: "tarihteki önemine, ağırlığına,
// büyüklüğüne, uzun süre kalmasına göre ve Osmanlı ve etrafındaki bölgelerde olmasına göre; halka bölgesel ve çağ olarak genişlesin").
//
//   node arac/gezi_sira.js            koordinasyon/GEZI-SIRA.md'yi yeniden üretir
//
// DALGA = bölge halkası + çağ cezası. İçinde AĞIRLIK = haritadaki yer sayısı × log10(ömür yılı + 10).
// Ağırlık bir VEKİLDİR, tarihî önem hükmü değildir. Makine BÖLGEDEN gelir (gezi_pay.js; Emre, 28.12.2026):
// ortak durum dosyası gerekmez, iki makine aynı devleti almaz. Yalnız data/ okur. Çıkış: 0 tamam · 2 okunamadı.
const fs = require("fs"), vm = require("vm"), path = require("path");
const KOK = path.join(__dirname, ".."), VERI = path.join(KOK, "data");
const { DILIM, makine, dilim } = require("./gezi_pay.js");
const HALKA = [["anadolu", "balkanlar"],
  ["suriye-filistin", "mezopotamya", "iran", "kafkasya", "misir-sudan", "arabistan", "kuzey-afrika", "dogu-avrupa", "orta-avrupa", "italya"],
  ["bati-avrupa", "iberya", "kuzey-avrupa", "orta-asya", "sibirya-bozkir", "guney-asya", "dogu-afrika"]];
const w = {}, ortam = vm.createContext({ window: w, console });
const yukle = ad => vm.runInContext(fs.readFileSync(path.join(VERI, ad), "utf8"), ortam);
const yil = t => { const m = /^(-?\d+)-/.exec(t || ""); return m ? +m[1] : null; };
const yerler = {};
try {
  yukle("devletler.js");
  const liste = fs.readFileSync(path.join(__dirname, "girdi_listesi.py"), "utf8").split("\n")
    .map(s => /^\s*"(yerlesimler[\w-]*\.js)"/.exec(s)).filter(Boolean).map(m => m[1]);
  const gor = new Set(["DEVLETLER"]);
  for (const ad of liste) {
    yukle(ad);
    for (const k of Object.keys(w)) {
      if (gor.has(k) || !Array.isArray(w[k])) continue;
      gor.add(k);
      for (const y of w[k]) {
        const ekle = (d, p) => { if (d) (yerler[d] = yerler[d] || []).push([y.ad, yil(p.f), yil(p.t)]); };
        (y.d || []).forEach(p => ekle("osmanli", p));
        (y.s || []).forEach(p => ekle(p.d, p));
      }
    }
  }
  if (!w.DEVLETLER.length || !Object.keys(yerler).length) throw new Error("veri boş");
} catch (e) { console.error("ÖLÇÜLEMEDİ: " + e.message); process.exit(2); }
const paysiz = w.DEVLETLER.filter(d => !makine(d));
if (paysiz.length) { console.error("ÖLÇÜLEMEDİ: bölgesi hiçbir makineye düşmeyen: " + paysiz.map(d => d.id + "/" + d.bolge).join(", ")); process.exit(2); }
const l = w.DEVLETLER.filter(d => d.id !== "osmanli").map(d => {
  const f = yil(d.f), t = yil(d.t) ?? 2000;
  const p = (yerler[d.id] || yerler[d.harita] || []).filter(q => q[2] >= f && q[1] <= t);
  const yer = new Set(p.map(q => q[0])).size;
  let halka = HALKA.findIndex(h => h.includes(d.bolge)); if (halka < 0) halka = 3;
  const cag = t >= 1281 && f <= 1923 ? 0 : t < 600 ? 3 : 2;
  return { d, yer, dalga: d.id === "osmanli" ? 0 : 1 + halka + cag, agirlik: yer * Math.log10(Math.max(0, t - f) + 10) };
});
// EMRE'NİN BAŞ LİSTESİ (27.12.2026): büyük devletler bu sırayla, her birinin ardılları yanında; sonra ağırlık sırası.
const BAS = ["bizans", "rusya", "rusya-gecici-hukumet", "sovyet-rusya", "safevi", "kacar", "iran", "habsburg", "avusturya-cumhuriyet",
  "venedik", "macaristan", "macaristan-habsburg", "macaristan-naiplik", "memluk", "polonya-erken", "lehistan", "polonya",
  "turkiye-cumhuriyeti", "almanya", "prusya", "cekoslovakya", "yunanistan", "ingiltere", "belcika", "fransa", "fransa-cumhuriyet", "ispanya"];
const eksik = BAS.filter(k => !l.some(x => x.d.id === k));
if (eksik.length) { console.error("ÖLÇÜLEMEDİ: baş listede künyesi olmayan: " + eksik.join(", ")); process.exit(2); }
const bas = x => { const i = BAS.indexOf(x.d.id); return i < 0 ? BAS.length : i; };
// Küçükler (haritada 5'ten az yeri olan) büyüklerin arkasına: önce ağırlığı olan devletler.
l.sort((a, b) => bas(a) - bas(b) || (a.yer < 5) - (b.yer < 5) || a.dalga - b.dalga || b.agirlik - a.agirlik);
const satir = l.map((x, i) => "| " + (i + 1) + " | " + makine(x.d) + " | " + x.d.id + " | " + x.d.ad.replace(/\|/g, "/") +
  " | " + x.d.f + " – " + (x.d.t || "…") + " | " + x.d.bolge + " | " + DILIM[dilim(x.d)] + " | " + x.yer + " | " + x.dalga + " |");
fs.writeFileSync(path.join(KOK, "koordinasyon", "GEZI-SIRA.md"), ["# Gezi sırası (" + l.length + " devlet)", "",
  "Üreten: `node arac/gezi_sira.js`. Bu dosya ÖNEM sırasıdır; makine kendi işini `node arac/gezi_devlet.js sirada <AD>` ile alır (bölge → zaman dilimi → bu sıra).",
  "İlk 27 satır Emre'nin baş listesidir; sonrası ağırlık sırası. Dalga: 1 Anadolu-Balkan · 2 komşu halka · 3 uzak komşu · 4 dünya (1281-1923 devletleri); +2 yalnız öncesi/sonrası, +3 İlk Çağ. Haritada 5'ten az yeri olanlar en sonda.", "",
  "| Sıra | Makine | Kimlik | Devlet | Ömür | Bölge | Dilim | Yer | Dalga |", "|---|---|---|---|---|---|---|---|---|", "| 0 | MAC | osmanli | Osmanlı (madde madde: gezi_madde.js) | 1281 – 1923 | anadolu | 1281-1501 | … | 0 |", ...satir, ""].join("\n"));
console.log(l.length + " devlet · 5+ yerli " + l.filter(x => x.yer >= 5).length);
console.log(satir.slice(0, 18).join("\n"));
