// SITE-HIZ-1130 — data/altlik_nehir.js, data/altlik.js'in nehir katmanıyla birebir mi?
//   node denetim/SITE-HIZ-1130/nehir_sina.js     (çıkış 0 aynı · 1 farklı)
"use strict";
const fs = require("fs"), vm = require("vm"), zlib = require("zlib");
function kos(f) { const w = {}, c = { window: w }; vm.createContext(c); vm.runInContext(fs.readFileSync(f, "utf8"), c); return w; }
const tam = kos("data/altlik.js").ALTLIK.nehir, dilim = kos("data/altlik_nehir.js").ALTLIK_NEHIR;
const ayni = JSON.stringify(tam) === JSON.stringify(dilim);
for (const f of ["data/altlik.js", "data/altlik_nehir.js"])
  console.log(f, "gzip", (zlib.gzipSync(fs.readFileSync(f)).length / 1e6).toFixed(2), "MB");
console.log(ayni ? "✓ nehir katmanı birebir (" + dilim.features.length + " öğe)" : "✗ FARKLI");
process.exit(ayni ? 0 : 1);
