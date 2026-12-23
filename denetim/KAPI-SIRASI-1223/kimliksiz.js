// Kimliksiz kronoloji maddelerini sayar (yalniz okur).  node denetim/KAPI-SIRASI-1223/kimliksiz.js [dosya]
"use strict";
const fs = require("fs"), path = require("path"), Module = require("module");
const KOK = path.resolve(__dirname, "../..");
const yolK = path.join(KOK, "arac/kronoloji_kimlik.js");
const m = new Module(yolK); m.filename = yolK; m.paths = Module._nodeModulePaths(path.dirname(yolK));
m._compile(fs.readFileSync(yolK, "utf8") + "\nmodule.exports.elemanKonumlari = elemanKonumlari;", yolK);
const K = m.exports;
const ayrinti = process.argv[2] || "data/kronoloji_hindistan.js";
let toplam = 0, eksik = 0, enBuyuk = 0; const dosyalar = [], satirlar = [];
for (const yol of K.yuklemeSirasi()) {
  const metin = fs.readFileSync(path.join(KOK, yol), "utf8");
  const d = K.dosyaDizileri(metin, yol), konum = K.elemanKonumlari(metin, yol);
  let n = 0, t = 0;
  for (const ad of Object.keys(d)) d[ad].forEach((o, i) => {
    if (!o || typeof o !== "object") return; t++;
    if (o.kimlik) { enBuyuk = Math.max(enBuyuk, +o.kimlik.slice(2)); return; }
    n++;
    if (yol === ayrinti) {
      const p = (konum[ad] || [])[i];
      const satir = p === undefined ? "?" : metin.slice(0, p).split("\n").length;
      const kisa = String(o.b || o.d || "").replace(/\s+/g, " ").slice(0, 60).replace(/\|/g, "/");
      satirlar.push([satir, o.t, kisa, ad]);
    }
  });
  toplam += t; eksik += n;
  if (n) dosyalar.push([yol, n, t]);
}
console.log(JSON.stringify({ toplam, eksik, enBuyuk, dosyalar, satirlar }));
