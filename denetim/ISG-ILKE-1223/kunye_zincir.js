// kullanım: node kunye_zincir.js <künye> [<künye>...]  — o künyeyi s: ya da isg: içinde taşıyan kayıtların 1900 sonrası zinciri
global.window = {};
const fs = require("fs"), path = require("path");
const kok = process.cwd();
const ara = new Set(process.argv.slice(2));
const gor = new Set();
for (const f of fs.readdirSync(path.join(kok, "data"))) {
  if (!/^yerlesimler.*\.js$/.test(f)) continue;
  const once = new Set(Object.keys(window));
  try { require(path.join(kok, "data", f)); } catch (e) { continue; }
  for (const k of Object.keys(window)) {
    if (once.has(k)) continue; const v = window[k]; if (!Array.isArray(v)) continue;
    for (const y of v) {
      if (!y || !y.ad || !y.s) continue;
      const hit = y.s.some(p => ara.has(p.d)) || (y.isg || []).some(p => ara.has(p.d));
      if (!hit) continue; const key = y.ad + y.lat; if (gor.has(key)) continue; gor.add(key);
      const s = y.s.filter(p => (p.t || "9999") >= "1900").map(p => p.f + ".." + p.t + " " + p.d).join(" | ");
      const isg = (y.isg || []).filter(p => (p.t || "9999") >= "1900").map(p => p.f + ".." + p.t + " " + p.d).join(" | ");
      console.log(f + "\t" + y.ad + "\t" + s + (isg ? "\tISG " + isg : ""));
    }
  }
}
