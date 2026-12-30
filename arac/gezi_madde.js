// MADDE MADDE HARİTA GEZİSİ — kronolojiyi sırayla yürür (Emre, 27 Aralık 2026).
//
//   node arac/gezi_madde.js sirada <devlet> [10] [baş gün] [bitiş gün]   sıradaki maddeler: tarih, başlık, detay, bağlantı
//   node arac/gezi_madde.js bakti <devlet> <t#n>...   bu maddelerin HARİTASINA bakıldı (madde madde yazılır)
//   node arac/gezi_madde.js bitti <devlet> <t#n>      o maddeye KADAR metin okundu; dilimin %80'i `bakti` ile yazılmış olmalı
//   node arac/gezi_madde.js durum <devlet>
//
// <devlet> = data/devletler.js kimliği; `osmanli` data/olaylar*.js maddelerini okur (atlasın çekirdeği).
// Öteki devlette künye kronolojisine `devlet:"<kimlik>"` taşıyan kronoloji*.js / olaylar*.js maddeleri (1281-1923) katılır.
// İlerleme bu makinede ~/.atlas-gezi-madde-<devlet>.txt (metin ucu) ve .bakilan.txt (haritasına bakılanlar) dosyalarında.
// Devlet, bölge, yüzyıl dökümü: arac/gezi_dokum.js. Model harcamaz.
// Çıkış: 0 tamam · 1 yanlış kullanım · 2 veri okunamadı · 3 madde kalmadı.
const fs = require("fs"), vm = require("vm"), path = require("path"), os = require("os");
const VERI = path.join(__dirname, "..", "data"), SITE = "https://kronoatlas.com/";
const [is, devlet, ...ekler] = process.argv.slice(2), ek = ekler[0];
if (!["sirada", "bakti", "bitti", "durum", "tekrar"].includes(is) || !devlet) {
  console.error("kullanım: sirada|bakti|bitti|durum|tekrar <devlet-kimliği> [n | t#n]"); process.exit(1);
}
const w = {}, ortam = vm.createContext({ window: w, console });
const yukle = ad => vm.runInContext(fs.readFileSync(path.join(VERI, ad), "utf8"), ortam);
const say = t => { const m = /^(-?\d+)-(\d\d)-(\d\d)/.exec(t || ""); return m ? +m[1] * 372 + +m[2] * 31 + +m[3] : 0; };
let l = [];
try {
  if (devlet === "osmanli") {
    for (const ad of fs.readdirSync(VERI).filter(a => /^olaylar.*\.js$/.test(a)).sort()) yukle(ad);
    for (const dizi of Object.keys(w).filter(k => /^OLAYLAR/.test(k) && Array.isArray(w[k]))) {
      const sayac = {};
      for (const m of w[dizi]) {
        if (!m || !m.t || !m.b || say(m.t) < say("1281-01-01") || say(m.t) > say("1923-10-29") || /ARKEOLOJI/.test(dizi)) continue;   // Osmanlı çekirdeği 1281-1923
        const n = (sayac[m.t] = (sayac[m.t] ?? -1) + 1);
        l.push({ t: m.t, b: m.b, d: m.d, bag: "?madde=" + dizi + ":" + m.t + ":" + n + "&gun=" + m.t });
      }
    }
  } else {
    yukle("devletler.js");
    const d = w.DEVLETLER.find(x => x.id === devlet);
    if (!d) { console.error("devlet yok: " + devlet); process.exit(1); }
    l = (d.kronoloji || []).filter(m => m && m.t && m.b).map(m => ({ t: m.t, b: m.b, d: m.d, bag: "?gun=" + m.t }));
  }
} catch (e) { console.error("ÖLÇÜLEMEDİ: " + e.message); process.exit(2); }
if (!l.length) { console.error("ÖLÇÜLEMEDİ: madde okunamadı (" + devlet + ")"); process.exit(2); }
l.sort((a, c) => say(a.t) - say(c.t) || (a.b < c.b ? -1 : 1));
const gunSayac = {};
const anahtarla = m => { m.k = m.t + "#" + (gunSayac[m.t] = (gunSayac[m.t] ?? 0) + 1); };
for (const m of l) anahtarla(m);
// Devletin data/kronoloji*.js ve olaylar*.js maddeleri (`devlet` · `devletler` · `taraflar` alanı, 1281-1923). Anahtarları künye maddelerinden SONRA
// numaralanır: eski .bakilan.txt defterlerindeki t#n anahtarları yerinde kalır.
if (devlet !== "osmanli") {
  const imza = m => m.t + "|" + m.b, gorulen = new Set(l.map(imza)), ilave = [];
  try {
    for (const ad of fs.readdirSync(VERI).filter(a => /^(kronoloji|olaylar).*\.js$/.test(a)).sort()) yukle(ad);
  } catch (e) { console.error("ÖLÇÜLEMEDİ: " + e.message); process.exit(2); }
  for (const dizi of Object.keys(w).filter(k => /^(KRONOLOJI|OLAYLAR)/.test(k) && Array.isArray(w[k])))
    for (const m of w[dizi]) {
      if (!m || !m.t || !m.b || ![].concat(m.devlet || [], m.devletler || [], m.taraflar || []).includes(devlet) || say(m.t) < say("1281-01-01") || say(m.t) > say("1923-12-31") || gorulen.has(imza(m))) continue;
      gorulen.add(imza(m));
      ilave.push({ t: m.t, b: m.b, d: m.d, bag: "?gun=" + m.t });
    }
  ilave.sort((a, c) => say(a.t) - say(c.t) || (a.b < c.b ? -1 : 1));
  for (const m of ilave) anahtarla(m);
  l = l.concat(ilave).sort((a, c) => say(a.t) - say(c.t) || a.k.split("#")[1] - c.k.split("#")[1]);
}
const defter = path.join(os.homedir(), ".atlas-gezi-madde-" + devlet + ".txt");
let son = ""; try { son = fs.readFileSync(defter, "utf8").trim(); } catch (e) {}
const i = l.findIndex(m => m.k === son), bas = i + 1;
const bakDefter = defter.replace(/\.txt$/, ".bakilan.txt");
const bakilan = new Set(); try { for (const s of fs.readFileSync(bakDefter, "utf8").split("\n")) if (s) bakilan.add(s.split("\t")[0]); } catch (e) {}
if (is === "tekrar") {
  // MÜKERRER ADAYI: 400 gün içinde sözcüklerinin yarıdan çoğu ortak iki madde, ya da aynı uzun cümle iki maddede. Aday; hüküm değil.
  const duz = s => String(s || "").toLocaleLowerCase("tr").replace(/[^\p{L}\p{N} ]+/gu, " ").replace(/\s+/g, " ").trim();
  const kume = l.map(m => new Set(duz(m.b).split(" ").filter(x => x.length > 2)));
  const cift = [], cumle = new Map();
  for (let a = 0; a < l.length; a++) for (let c = a + 1; c < l.length && say(l[c].t) - say(l[a].t) <= 372; c++) {
    const ortak = [...kume[a]].filter(x => kume[c].has(x)).length, tum = kume[a].size + kume[c].size - ortak;
    const kisa = Math.min(kume[a].size, kume[c].size);
    if ((ortak >= 3 && ortak / tum >= 0.5) || (ortak >= 4 && ortak / kisa >= 0.7)) cift.push(l[a].k + " ~ " + l[c].k + "\n  " + l[a].b + "\n  " + l[c].b);
  }
  for (const m of l) for (const s of String(m.d || "").split(/(?<=[.!?])\s+/)) {
    const a = duz(s); if (a.length > 70) (cumle.get(a) || cumle.set(a, new Set()).get(a)).add(m.k);
  }
  const yinelenen = [...cumle].filter(x => x[1].size > 1);
  console.log(devlet + ": " + cift.length + " benzer madde çifti · " + yinelenen.length + " yinelenen cümle");
  const n = +ek || 30;
  console.log(cift.slice(0, n).join("\n"));
  console.log(yinelenen.slice(0, n).map(x => [...x[1]].join(" ") + "\n  " + x[0].slice(0, 160)).join("\n"));
} else if (is === "bakti") {
  const yok = ekler.filter(k => !l.some(m => m.k === k));
  if (!ekler.length || yok.length) { console.error("böyle madde yok: " + (yok.join(" ") || "(madde verilmedi)")); process.exit(1); }
  const bugun = new Date().toLocaleDateString("sv");
  fs.appendFileSync(bakDefter, [...new Set(ekler)].filter(k => !bakilan.has(k)).map(k => k + "\t" + bugun + "\n").join(""));
  console.log("haritasına bakıldı yazıldı: " + ekler.length);
} else if (is === "bitti") {
  const son2 = l.findIndex(m => m.k === ek);
  if (son2 < 0) { console.error("böyle madde yok: " + ek); process.exit(1); }
  const dilim = l.slice(bas, son2 + 1), h = dilim.filter(m => bakilan.has(m.k)).length;
  if (dilim.length && h < dilim.length * 0.8) {   // Emre 27.12: "gezerken haritaya da bakmalı"
    console.error("REDDEDİLDİ: " + dilim.length + " maddenin yalnız " + h + " tanesi `bakti` ile yazılmış (en az %80)."); process.exit(1); }
  if (dilim.length) fs.writeFileSync(defter, ek + "\n");
  console.log("okundu: " + Math.max(bas, son2 + 1) + "/" + l.length);
} else if (is === "durum") {
  console.log(devlet + ": " + bas + "/" + l.length + " maddenin metni okundu, " + l.filter(m => bakilan.has(m.k)).length + " tanesinin haritasına bakıldı" + (son ? " · son " + son : ""));
} else {   // Emre 29.12: haritasına bakılmamış bütün maddeler baştan, sırayla (metin ucu ayrı tutulur)
  // Ek 2 ve 3: aralık (YYYY-AA-GG YYYY-AA-GG). Makineler Osmanlı'yı bölüşür; defterler ayrı makinededir.
  const kalan = l.filter(m => !bakilan.has(m.k) && (!ekler[1] || say(m.t) >= say(ekler[1])) && (!ekler[2] || say(m.t) < say(ekler[2])));
  if (!kalan.length) { console.log("madde kalmadı"); process.exit(3); }
  console.log(devlet + " · haritasına bakılmamış " + kalan.length + "/" + l.length);
  for (const m of kalan.slice(0, +ek || 10))
    console.log("\n" + m.k + " · " + m.b + "\n  " + String(m.d || "(detay yok)").replace(/\s+/g, " ").slice(0, 500) + "\n  " + SITE + m.bag);
}
