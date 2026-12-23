// Elle kontrol hükümlerini elle.json'a yazar (tara.js onu celiski.tsv'nin son sütununa koyar).
// Seçici: [sınıf, TSV sırasındaki sıra no (sınıf içi, 0'dan), hüküm, gerekçe]
const fs = require("fs"), path = require("path");
const G = "GERCEK", B = "BELIRSIZ", Y = "YANLIS-ALARM";
const H = [
  ["a-savas", 0, B, "ordugâh savaşı 17 Eylül, bozgun 7 Ekim: evre farkı"],
  ["a-savas", 1, Y, "Alma, Kırım Savaşı'nın bir muharebesi"],
  ["a-savas", 2, Y, "Romanya'nın savaşa girişi ayrı olay"],
  ["a-savas", 3, Y, "kuşatmanın başı / sonu"],
  ["a-savas", 4, G, "Diu: kayıt 4 Eylül, madde 4 Ağustos (başka maddeler Haziran)"],
  ["a-savas", 5, Y, "no 1'in künye eşi"],
  ["a-savas", 6, Y, "kayıt günü savaşın sonu, madde başı"],
  ["b-kunye-ic", 8, Y, "sonraki aşama (Speyer)"], ["b-kunye-ic", 26, G, ""], ["b-kunye-ic", 44, G, ""], ["b-kunye-ic", 61, G, ""],
  ["b-kunye-ic", 79, G, ""], ["b-kunye-ic", 97, G, ""], ["b-kunye-ic", 115, G, "MÖ 247 ↔ künye MÖ 250"],
  ["b-kunye-ic", 132, G, "MÖ 256 ↔ künye MÖ 249"], ["b-kunye-ic", 150, B, "iki taraf da yaklaşık"], ["b-kunye-ic", 168, G, ""],
  ["b-kunye-dis", 0, B, "madde Moskova'nın rızasını anlatıyor"], ["b-kunye-dis", 1, B, "TDV 1437-1438 iki yıl verir"],
  ["b-kunye-dis", 2, G, "künye Jülyen günü taşıyor"], ["b-kunye-dis", 3, G, ""], ["b-kunye-dis", 4, G, ""], ["b-kunye-dis", 5, G, ""],
  ["c-kisi-madde", 0, Y, "adaş (Babenberg dükü II. Friedrich)"], ["c-kisi-madde", 1, G, "2 Mart ↔ 1 Mart"],
  ["d-kart-bag", 1, G, ""], ["d-kart-bag", 4, G, "Patrona: kart 28, madde 25 Eylül"], ["d-kart-bag", 7, G, "aynı kök"], ["d-kart-bag", 10, G, "aynı kök"],
  ["d-kart-bag", 13, G, "Jülyen/Gregoryen"], ["d-kart-bag", 17, B, "25/26 Aralık 1991 ayrı işlemler olabilir"], ["d-kart-bag", 20, G, ""],
  ["d-kart-bag", 23, B, "gece olayı 16/17"], ["d-kart-bag", 26, B, "takvim olabilir"], ["d-kart-bag", 29, G, ""],
  ["d-kart-baslik", 0, G, "20 ↔ 21 Aralık"], ["d-kart-baslik", 1, G, "17 Mayıs 1395 ↔ 10 Ekim 1394"], ["d-kart-baslik", 3, Y, "yangın ve kurtuluş ayrı olay"],
  ["d-kart-baslik", 4, Y, "idam Jülyen beyanlı, bağ Gregoryen"], ["d-kart-baslik", 5, G, "7 ↔ 8 Eylül"], ["d-kart-baslik", 7, Y, "ayrı olaylar"],
  ["d-kart-baslik", 8, Y, "ayrı olaylar"], ["d-kart-baslik", 9, Y, "tasdik ve ölüm ayrı olay"], ["d-kart-baslik", 11, Y, "ret ve imza ayrı gün"],
  ["d-kart-baslik", 12, B, "kartta beyanlı tartışma"],
  ["d-kart-metin", 0, Y, "cümle ertesi günü anlatıyor"], ["d-kart-metin", 2, Y, "onay ayrı olay"], ["d-kart-metin", 4, G, "29 ↔ 26 Eylül"],
  ["d-kart-metin", 5, G, "29 ↔ 10 Eylül"], ["d-kart-metin", 7, G, "1 ↔ 2 Kasım"], ["d-kart-metin", 8, G, "2 Eylül ↔ 31 Ağustos"],
  ["d-kart-metin", 10, Y, "başka olaylar listesi"], ["d-kart-metin", 12, B, ""], ["d-kart-metin", 13, B, "kartta beyanlı"], ["d-kart-metin", 15, Y, "mektup günü ≠ yayın günü"]
];
const satir = fs.readFileSync(path.join(__dirname, "celiski.tsv"), "utf8").split("\n").slice(1).filter(Boolean).map(l => l.split("\t"));
const bySinif = {};
for (const r of satir) (bySinif[r[0]] = bySinif[r[0]] || []).push(r);
const elle = {};
for (const [s, i, h, n] of H) elle[bySinif[s][i].slice(0, 5).join("§")] = h + (n ? ": " + n : "");
fs.writeFileSync(path.join(__dirname, "elle.json"), JSON.stringify(elle, null, 1) + "\n");
const t = {};
for (const [s, , h] of H) { t[s] = t[s] || { [G]: 0, [B]: 0, [Y]: 0 }; t[s][h]++; }
console.log(t);
