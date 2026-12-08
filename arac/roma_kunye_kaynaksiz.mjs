// Bizans ve 1204 parçalarının künye kronolojisinde (devletler.js `kronoloji:`) kaynaksız ya da
// yalnız Vikipedi'ye dayanan maddeleri listeler (salt okur). LAB, 8 Aralık 2026.
// Kullanım: node arac/roma_kunye_kaynaksiz.mjs [--json <yol>]
import fs from "node:fs";
import vm from "node:vm";
const ji = process.argv.indexOf("--json");
const w = {}; vm.runInNewContext(fs.readFileSync("data/devletler.js", "utf8"), { window: w });
const ii = process.argv.indexOf("--id");  // --id <regex>: hedef devlet id süzgeci (verilmezse Bizans+1204 listesi)
const IDRE = ii > 0 ? new RegExp(process.argv[ii + 1]) : null;
const HEDEF = ["bizans", "latin-imparatorlugu", "iznik-imparatorlugu", "trabzon-rum", "epir-despotlugu",
  "mora-despotlugu", "atina-dukaligi", "ahaya-prinkepsligi", "selanik-kralligi", "selanik-imparatorlugu",
  "kefalonya-palatin", "naksa-dukaligi"];
const AKADEMIK = /tdv|islamansiklopedisi|bury|ostrogorsky|treadgold|nicol|miller|cambridge|oxford|odb|angold|lock|setton|longnon|bon|zakythinos|bryer|kazhdan|belleten|ttk|persee|treccani|ehw|jstor|doi/i;
const sonuc = [];
for (const d of w.DEVLETLER) {
  if (IDRE ? !IDRE.test(d.id) : !HEDEF.includes(d.id)) continue;
  (d.kronoloji || []).forEach((m, i) => {
    const k = String(m.kaynak || "").trim();
    const sinif = !k ? "bos" : /vikipedi|wikipedia/i.test(k) && !AKADEMIK.test(k) ? "yalniz-vikipedi" : null;
    if (sinif) sonuc.push({ devlet: d.id, sira: i, kimlik: m.kimlik, t: m.t, b: m.b, kaynak: k, sinif });
  });
}
const say = {}; sonuc.forEach(s => say[`${s.devlet}:${s.sinif}`] = (say[`${s.devlet}:${s.sinif}`] || 0) + 1);
console.log(JSON.stringify(say, null, 1)); console.log("toplam", sonuc.length);
if (ji > 0) fs.writeFileSync(process.argv[ji + 1], JSON.stringify(sonuc, null, 1));
