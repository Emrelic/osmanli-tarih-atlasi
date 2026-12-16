// Künye zinciri denetimi — node arac/denetle_kunye_zincir.js
// Çıkış: 0 temiz · 1 ihlal · 2 ölçülemedi (CLAUDE.md "Çıkış kodu").
// Sorduğu: kimlikler gerçek mi · geçiş günü öncekinin ömründe mi · ardıl o günden sonra yaşıyor mu ·
// geçişle ardılın başlangıcı arasında > 5 yıl boşluk varsa `not` ile beyan edilmiş mi ·
// aynı gün iki satır var mı · sitede açılabilecek (kronolojili) bir ardıl var mı.
"use strict";
const fs = require("fs"), vm = require("vm"), path = require("path");
const kok = path.join(__dirname, "..");
const w = {}; w.window = w; w.console = { log() {}, warn() {}, error() {} };
vm.createContext(w);
const yukle = (d) => vm.runInContext(fs.readFileSync(path.join(kok, d), "utf8"), w, { filename: d });
try {
  const html = fs.readFileSync(path.join(kok, "index.html"), "utf8");
  for (const m of html.matchAll(/<script src="(data\/[^"?]+)/g)) { try { yukle(m[1]); } catch (e) { /* DOM isteyen dosya */ } }
  if (!w.KUNYE_ZINCIR) yukle("data/kunye_zincir.js");
} catch (e) { console.error("ÖLÇÜLEMEDİ: " + e.message); process.exit(2); }
if (!w.DEVLETLER || !w.DEVLETLER.length || !w.KUNYE_ZINCIR) { console.error("ÖLÇÜLEMEDİ: veri yüklenmedi"); process.exit(2); }

const yil = (t) => {
  const m = /^([+-]?\d+)(?:-(\d\d))?(?:-(\d\d))?/.exec(String(t || ""));
  return m ? +m[1] + ((+m[2] || 1) - 1) / 12 + ((+m[3] || 1) - 1) / 372 : null;
};
const ix = { osmanli: { id: "osmanli", f: "1281-01-01", t: "1923-10-29", kronoloji: [1] } };
w.DEVLETLER.forEach((d) => { ix[d.id] = d; });
// Künyede kronoloji boşsa KRONOLOJI_* dosyası ya da sınır maddeleri bağlanabilir (app.js); burada yalnız uyarı.
const hata = [], uyari = [], gorulen = {};
let cift = 0, catal = 0, ara = 0;
w.KUNYE_ZINCIR.forEach((s) => {
  const [a, tur, hedef, gun, not] = s, A = ix[a], yer = a + " → " + hedef;
  if (!/^[dbak]$/.test(tur)) hata.push(yer + ": tür bilinmiyor: " + tur);
  if (!A) { hata.push(yer + ": önceki künye yok: " + a); return; }
  const g = yil(gun || A.t);
  if (g === null) { hata.push(yer + ": öncekinin bitişi yok, gün yazılmalı"); return; }
  const fa = yil(A.f), ta = yil(A.t);
  if (g < fa || (ta !== null && g > ta + 0.01)) hata.push(yer + ": geçiş günü " + (gun || A.t) + " künye ömrü dışında [" + A.f + ", " + A.t + "]");
  const anahtar = a + "@" + (gun || A.t);
  if (gorulen[anahtar]) hata.push(anahtar + ": aynı gün iki satır");
  gorulen[anahtar] = 1;
  const ids = hedef.split(" "), gordu = {};
  if (ids.length > 1) catal++;
  if (ta === null || g < ta - 0.01) ara++;
  ids.forEach((b) => {
    cift++;
    const B = ix[b];
    if (b === a || gordu[b]) hata.push(yer + ": yinelenen/kendi: " + b);
    gordu[b] = 1;
    if (!B) { hata.push(yer + ": ardıl künye yok: " + b); return; }
    const fb = yil(B.f), tb = yil(B.t);
    if (tb !== null && tb <= g && !not) hata.push(a + " → " + b + ": ardıl geçişte bitmiş (" + B.t + " ≤ " + (gun || A.t) + ")");
    if (fb - g > 5 && !not) hata.push(a + " → " + b + ": " + (fb - g).toFixed(1) + " yıl boşluk, beyan yok");
    if (!(B.kronoloji || []).length) uyari.push(b);
  });
});
console.log("satır " + w.KUNYE_ZINCIR.length + " · bağ " + cift + " · çatallanma " + catal + " · ara geçiş " + ara +
  " · künye " + w.DEVLETLER.length + " · künyesinde madde olmayan ardıl " + uyari.length + (uyari.length ? " (" + uyari.join(", ") + ")" : ""));
hata.forEach((h) => console.log("İHLAL " + h));
console.log(hata.length ? "SONUÇ: " + hata.length + " ihlal" : "SONUÇ: temiz");
process.exit(hata.length ? 1 : 0);
