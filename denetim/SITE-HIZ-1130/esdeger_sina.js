// SITE-HIZ-1130 — PAKET EŞDEĞERLİK SINAVI.
// İki git ağacındaki (eski ref ↔ çalışma kopyası) her data/paket_NN.js'i node'da
// çalıştırır ve kurdukları window.* değerlerini karşılaştırır. Tek izinli fark:
// `ic_not` / `ic_not_*` alanlarının yok olması.
//   node denetim/SITE-HIZ-1130/esdeger_sina.js [eski-ref=origin/main]
// Çıkış 0 eşdeğer · 1 fark var.
"use strict";
const fs = require("fs"), vm = require("vm"), zlib = require("zlib");
const { execFileSync } = require("child_process");
const ref = process.argv[2] || "origin/main";

function kos(kod, ad) {
  const w = {}, c = { window: w, console };
  vm.createContext(c);
  vm.runInContext(kod, c, { filename: ad });
  return w;
}
// Anahtar SIRASI da karşılaştırılır (app.js Object.keys sırasına dayanır).
const duz = (v) => JSON.stringify(v, (k, x) => (/^ic_not(_|$)/.test(k) ? undefined : typeof x === "function" ? String(x) : x));
const icNotSay = (v) => (JSON.stringify(v).match(/"ic_not(_\w*)?":/g) || []).length;

let fark = 0, eskiGz = 0, yeniGz = 0, kalan = 0, silinen = 0;
for (const f of fs.readdirSync("data").filter((x) => /^paket_\d+\.js$/.test(x)).sort()) {
  const yeni = fs.readFileSync("data/" + f, "utf8");
  let eski;
  try { eski = execFileSync("git", ["show", ref + ":data/" + f], { maxBuffer: 1 << 28 }).toString("utf8"); }
  catch (e) { console.log("yeni paket (karşılaştırma yok):", f); continue; }
  eskiGz += zlib.gzipSync(eski).length;
  yeniGz += zlib.gzipSync(yeni).length;
  if (eski === yeni) continue;
  const a = kos(eski, f), b = kos(yeni, f);
  const ka = Object.keys(a), kb = Object.keys(b);
  if (ka.join() !== kb.join()) { console.log("✗", f, "küresel adlar farklı"); fark++; continue; }
  for (const k of ka) {
    if (duz(a[k]) !== duz(b[k])) { console.log("✗", f, "window." + k, "ic_not dışında FARKLI"); fark++; }
    silinen += icNotSay(a[k]) - icNotSay(b[k]);
    kalan += icNotSay(b[k]);
  }
}
console.log("silinen ic_not alanı:", silinen, "· kalan:", kalan);
console.log("paketlerin gzip toplamı:", (eskiGz / 1e6).toFixed(2), "MB →", (yeniGz / 1e6).toFixed(2), "MB");
console.log(fark ? "✗ FARK: " + fark : "✓ eşdeğer (ic_not dışında birebir)");
process.exit(fark ? 1 : 0);
