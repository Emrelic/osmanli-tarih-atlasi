// DEVLET DEVLET HARİTA GEZİSİ — kim hangi devleti gezecek (Emre, 27 Aralık 2026: "6 bilgisayara her devlet
// için gezme yaptıracağım, şüpheli durumları post-it yaptıracağım").
//
//   node arac/gezi_devlet.js sirada HAVVA [10]     sıradaki devletler: ad, ömür, bakılacak gün + yer, veri şüphesi
//   node arac/gezi_devlet.js bitti HAVVA id1 id2   gezildi diye yaz (~/.atlas-gezi-havva.txt, yalnız bu makine)
//   node arac/gezi_devlet.js durum HAVVA           kaç devlet gezildi, kaçı kaldı
//   node arac/gezi_devlet.js ozet                  altı makinenin payı
//
// Şüphe satırı veriden hesaplanır, model harcamaz; ŞÜPHEDİR, hüküm değildir. Şüpheli devletler önce gelir.
// Yalnız data/ okur; depoya yazmaz. Çıkış: 0 tamam · 1 yanlış kullanım · 2 veri okunamadı.
const fs = require("fs"), vm = require("vm"), path = require("path"), os = require("os");
const KOK = path.join(__dirname, ".."), VERI = path.join(KOK, "data");
const BOLGE = {
  HAVVA: ["balkanlar", "orta-avrupa", "dogu-avrupa", "bati-avrupa", "kuzey-avrupa"],
  EMRELIC: ["anadolu", "kafkasya", "iran", "mezopotamya", "suriye-filistin", "arabistan"],
  UMIT: ["misir-sudan", "kuzey-afrika", "dogu-afrika", "bati-afrika", "orta-afrika", "guney-afrika", "sahra"],
  KASA: ["dogu-asya", "guneydogu-asya", "okyanusya"],
  LAB: ["kuzey-amerika", "orta-amerika", "orta-amerika-karayip", "guney-amerika", "italya", "iberya"],
  MAC: ["guney-asya", "orta-asya", "sibirya-bozkir"],
};
const w = {}, ortam = vm.createContext({ window: w, console });
function yukle(ad) { vm.runInContext(fs.readFileSync(path.join(VERI, ad), "utf8"), ortam); }
function say(t) {                       // "-0026-01-16" de sıralansın
  const m = /^(-?\d+)-(\d\d)-(\d\d)$/.exec(t || "");
  return m ? +m[1] * 372 + (+m[2] - 1) * 31 + +m[3] - 1 : null;
}
function gun(n) {
  const y = Math.floor(n / 372), k = n - y * 372, a = Math.floor(k / 31), iki = x => String(x).padStart(2, "0");
  return (y < 0 ? "-" : "") + String(Math.abs(y)).padStart(4, "0") + "-" + iki(a + 1) + "-" + iki(Math.min(28, k % 31 + 1));
}
function km(a, b) {
  const r = Math.PI / 180, h = Math.sin((b[1] - a[1]) * r / 2) ** 2 +
    Math.cos(a[1] * r) * Math.cos(b[1] * r) * Math.sin((b[0] - a[0]) * r / 2) ** 2;
  return 12742 * Math.asin(Math.min(1, Math.sqrt(h)));
}
function yerler() {
  const liste = fs.readFileSync(path.join(__dirname, "girdi_listesi.py"), "utf8").split("\n")
    .map(s => /^\s*"(yerlesimler[\w-]*\.js)"/.exec(s)).filter(Boolean).map(m => m[1]);
  if (liste.length < 10) throw new Error("girdi listesi okunamadı");
  const cik = {}, gor = new Set();
  let nokta = 0;
  for (const ad of liste) {
    yukle(ad);
    for (const k of Object.keys(w)) {
      if (gor.has(k) || !Array.isArray(w[k])) continue;
      gor.add(k);
      for (const y of w[k]) {
        const lon = y.lon ?? y.x, lat = y.lat ?? y.y;
        if (typeof lon !== "number" || typeof lat !== "number") continue;
        nokta++;
        const ekle = (d, p) => { const f = say(p.f), t = say(p.t); if (d && f !== null && t !== null) (cik[d] = cik[d] || []).push({ ad: y.ad, p: [lon, lat], f, t }); };
        (y.d || []).forEach(p => ekle("osmanli", p));
        (y.s || []).forEach(p => ekle(p.d, p));
      }
    }
  }
  if (!nokta) throw new Error("yerleşim koordinatı okunamadı");
  return cik;
}
function orta(l) {                      // noktaların ortası değil, ortaya en yakın gerçek yerleşim
  const x = l.reduce((a, q) => a + q.p[0], 0) / l.length, y = l.reduce((a, q) => a + q.p[1], 0) / l.length;
  return l.reduce((a, q) => km(q.p, [x, y]) < km(a.p, [x, y]) ? q : a);
}
function incele(d, l) {
  const f = say(d.f), t = say(d.t) ?? say("2000-12-31"), suphe = [], bak = [];
  if (!l || !l.length) return { suphe: d.harita ? ["haritaya bağlı ama hiç yeri yok"] : [], bak, yok: true };
  const erken = l.filter(q => f !== null && q.f < f), gec = l.filter(q => q.t > t);
  if (erken.length) suphe.push("ömründen önce " + erken.length + " yer (" + erken[0].ad + ")");
  if (gec.length) suphe.push("ömründen sonra " + gec.length + " yer (" + gec[0].ad + ")");
  const bas = Math.max(f ?? -1e9, Math.min(...l.map(q => q.f))), son = Math.min(t, Math.max(...l.map(q => q.t)));
  for (const n of [...new Set([bas, Math.floor((bas + son) / 2), son - 1])]) {
    const o = l.filter(q => q.f <= n && n < q.t);
    if (!o.length) { suphe.push(gun(n) + " günü toprağı yok"); continue; }
    const m = orta(o);
    bak.push(gun(n) + " " + m.p[1].toFixed(1) + "," + m.p[0].toFixed(1) + " (" + m.ad + ", " + o.length + " yer)");
    if (o.length > 2 && o.length < 400) for (const q of o) {
      const en = Math.min(...o.filter(r => r !== q).map(r => km(r.p, q.p)));
      if (en > 1000) { suphe.push(gun(n) + " " + q.ad + " tek başına, en yakın yeri " + Math.round(en) + " km"); break; }
    }
  }
  return { suphe, bak };
}
function defter(kim) { return path.join(os.homedir(), ".atlas-gezi-" + kim.toLowerCase() + ".txt"); }
function biten(kim) { try { return new Set(fs.readFileSync(defter(kim), "utf8").split(/\s+/).filter(Boolean)); } catch (e) { return new Set(); } }

const [is, kimHam, ...ek] = process.argv.slice(2), kim = (kimHam || "").toUpperCase();
if (!["sirada", "bitti", "durum", "ozet"].includes(is) || (is !== "ozet" && !BOLGE[kim])) {
  console.error("kullanım: sirada|bitti|durum <" + Object.keys(BOLGE).join("|") + "> … · ozet"); process.exit(1);
}
try { yukle("devletler.js"); if (!w.DEVLETLER || !w.DEVLETLER.length) throw new Error("DEVLETLER boş"); }
catch (e) { console.error("ÖLÇÜLEMEDİ: " + e.message); process.exit(2); }
const D = w.DEVLETLER, pay = k => D.filter(d => BOLGE[k].includes(d.bolge));
if (is === "ozet") {
  for (const k in BOLGE) console.log(k.padEnd(8), pay(k).length, BOLGE[k].join(", "));
  const acik = D.filter(d => !Object.values(BOLGE).flat().includes(d.bolge));
  console.log("toplam " + D.length + " · hiçbir makineye düşmeyen " + acik.length + (acik.length ? ": " + acik.slice(0, 9).map(d => d.id + "/" + d.bolge) : ""));
} else if (is === "bitti") {
  const gecerli = new Set(pay(kim).map(d => d.id)), yok = ek.filter(x => !gecerli.has(x));
  if (yok.length || !ek.length) { console.error("bu makinenin payında yok: " + (yok.join(", ") || "(kimlik verilmedi)")); process.exit(1); }
  const b = biten(kim); fs.appendFileSync(defter(kim), ek.filter(x => !b.has(x)).map(x => x + "\n").join(""));
  console.log(kim + ": " + biten(kim).size + "/" + gecerli.size + " devlet gezildi");
} else if (is === "durum") {
  const b = biten(kim), l = pay(kim); console.log(kim + ": " + l.filter(d => b.has(d.id)).length + "/" + l.length + " devlet gezildi");
} else {
  let y; try { y = yerler(); } catch (e) { console.error("ÖLÇÜLEMEDİ: " + e.message); process.exit(2); }
  const b = biten(kim);
  const l = pay(kim).filter(d => !b.has(d.id)).map(d => ({ d, i: incele(d, y[d.id] || y[d.harita]) }))
    .sort((a, c) => (c.i.suphe.length > 0) - (a.i.suphe.length > 0) || !!a.i.yok - !!c.i.yok || (say(c.d.t) ?? 9e9) - (say(a.d.t) ?? 9e9));
  console.log(kim + " · kalan " + l.length + " devlet, " + l.filter(x => x.i.suphe.length).length + " tanesinde veri şüphesi var");
  for (const { d, i } of l.slice(0, +ek[0] || 10))
    console.log("\n" + d.id + " · " + d.ad + " · " + d.f + " – " + (d.t || "bitiş yazılmamış") +
      "\n  bak: " + (i.bak.join(" | ") || "haritada yeri yok, yalnız künyesi var: o günlerde orada kim görünüyor, haritada olmalı mı") + (i.suphe.length ? "\n  ŞÜPHE: " + i.suphe.join(" · ") : ""));
}
