global.window = {};
const fs = require("fs"), path = require("path");
const kok = process.cwd();
require(path.join(kok, "data", "devletler.js"));
const D = {};
for (const k of Object.keys(window)) { const v = window[k]; if (Array.isArray(v)) for (const x of v) if (x && x.id && x.tur) D[x.id] = x; }
for (const f of fs.readdirSync(path.join(kok, "data"))) if (/^yerlesimler.*\.js$/.test(f)) { try { require(path.join(kok, "data", f)); } catch (e) {} }
const TUR = /fiili|ilhak|isgal|işgal|ayrilik|ayrılık|tanin|kukla|isyan|asi|ozerk-ilan/;
const BOL = /afrika|orta-dogu|ortadogu|arabistan|levant|irak|iran|kafkas|anadolu|misir|sahra|korfez|yemen|suriye|filistin|kibris/;
const say = {};
const gor = new Set();
for (const k of Object.keys(window)) { const v = window[k]; if (!Array.isArray(v)) continue;
  for (const y of v) { if (!y || !y.ad || !y.s) continue; const key = y.ad + y.lat; if (gor.has(key)) continue; gor.add(key);
    for (const p of y.s) { const d = D[p.d]; if (!d) continue; if (!TUR.test(d.tur || "")) continue; if (!BOL.test(d.bolge || "")) continue;
      const a = p.d; say[a] = say[a] || { n: 0, tur: d.tur, bolge: d.bolge, f: d.f, t: d.t, ilk: p.f }; say[a].n++; } } }
for (const [a, x] of Object.entries(say).sort((p, q) => p[1].f < q[1].f ? -1 : 1)) console.log([a, x.tur, x.bolge, x.f + ".." + (x.t || ""), "kayit=" + x.n].join("\t"));
