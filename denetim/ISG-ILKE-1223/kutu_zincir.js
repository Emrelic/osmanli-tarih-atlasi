// kullanım: node kutu_zincir.js <yildan> latmin latmax lonmin lonmax [...]
global.window = {};
const fs = require("fs"), path = require("path");
const kok = process.cwd();
for (const f of fs.readdirSync(path.join(kok, "data"))) {
  if (/^yerlesimler.*\.js$/.test(f)) { try { require(path.join(kok, "data", f)); } catch (e) {} }
}
const a = process.argv.slice(2).map(Number); const yil = String(a[0]);
const kutular = []; for (let i = 1; i + 3 < a.length + 1; i += 4) kutular.push(a.slice(i, i + 4));
const gor = new Set();
for (const k of Object.keys(window)) {
  const v = window[k]; if (!Array.isArray(v)) continue;
  for (const y of v) {
    if (!y || typeof y.lat !== "number" || !y.ad) continue;
    if (!kutular.some(([a1, a2, o1, o2]) => y.lat >= a1 && y.lat <= a2 && y.lon >= o1 && y.lon <= o2)) continue;
    const key = y.ad + y.lat; if (gor.has(key)) continue; gor.add(key);
    const s = (y.s || []).filter(p => (p.t || "9999") >= yil).map(p => p.f + ".." + p.t + " " + p.d).join(" | ");
    const isg = (y.isg || []).filter(p => (p.t || "9999") >= yil).map(p => p.f + ".." + p.t + " " + p.d).join(" | ");
    console.log(k + "\t" + y.ad + "\t" + s + (isg ? "\tISG " + isg : ""));
  }
}
