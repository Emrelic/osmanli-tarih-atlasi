// `gun:` değerlerinin önce/sonra dökümü — js/app.js'teki `tarihEtiketi` işlevini okuyup koşturur.
// Kullanım: node denetim/GUN-ETIKETI-OLC-2912.js [çıktı.tsv]
// Çıkış: 0 temiz · 1 boş değerde tarih de yazılamıyor ya da çıktıda not sözü kaldı
const fs = require("fs");
const src = fs.readFileSync("js/app.js", "utf8");
const i = src.indexOf("var _TARIH_SOZ"), j = src.indexOf("// Etiketten tarih çıkmazsa");
if (i < 0 || j < 0) { console.error("işlev bulunamadı"); process.exit(2); }
const f = new Function(src.slice(i, j) + "\nreturn tarihEtiketi;")();
const say = new Map();
for (const d of fs.readdirSync("data").filter(d => d.endsWith(".js") && !/^(paket_|ceviri_|devletler_harita|donemler|dolgu)/.test(d))) {
  const s = fs.readFileSync("data/" + d, "utf8"), R = /(?:^|[\s,{])(?:gun|"gun")\s*:\s*("(?:[^"\\]|\\.)*")/g;
  let m;
  while ((m = R.exec(s))) { let v; try { v = JSON.parse(m[1]); } catch (e) { continue; } say.set(v, (say.get(v) || 0) + 1); }
}
let ayni = 0, degisen = 0, bos = 0; const kalan = [], tsv = ["satir\tonce\tsonra"];
for (const [v, n] of say) {
  const y = f(v);
  if (y === v) ayni += n; else { degisen += n; if (!y) bos += n; tsv.push([n, v.replace(/\s/g, " "), y || "(t + kesinlik alanından)"].join("\t")); }
  if (/TDV|hassasiyet|ölçüm|Britannica|\.js\b|teyit|vermez|[A-Z]{4,}-\d{4}/.test(y)) kalan.push(v + " → " + y);
}
console.log("ayrı değer", say.size, "| aynı kalan satır", ayni, "| değişen", degisen, "| t'den yazılan", bos, "| not sözü kalan", kalan.length);
kalan.forEach(k => console.log("  " + k));
if (process.argv[2]) fs.writeFileSync(process.argv[2], tsv.join("\n") + "\n");
process.exit(kalan.length ? 1 : 0);
