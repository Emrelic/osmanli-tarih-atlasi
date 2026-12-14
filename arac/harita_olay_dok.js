// node arac/harita_olay_dok.js <cikti.json> : kronoloji maddelerini (olaylar*/kronoloji*.js) {t,devlet,taraflar,tur,b} listesine dok
const fs = require('fs'), vm = require('vm');
const out = [];
for (const f of fs.readdirSync('data').filter(x => /^(olaylar|kronoloji).*\.js$/.test(x))) {
  const w = {}; w.window = w; vm.createContext(w);
  try { vm.runInContext(fs.readFileSync('data/' + f, 'utf8'), w); } catch (e) { continue; }
  for (const v of Object.values(w)) {
    if (!Array.isArray(v)) continue;
    for (const e of v) {
      if (e && typeof e === 'object' && typeof e.t === 'string' && /^-?\d{4}-\d\d-\d\d/.test(e.t) && e.t >= '1885' && e.t <= '2001')
        out.push({t: e.t, devlet: e.devlet || null, taraflar: e.taraflar || null, tur: e.tur || null, etiket: e.etiket || null, b: (e.b || '').slice(0, 90)});
    }
  }
}
fs.writeFileSync(process.argv[2], JSON.stringify(out));
console.log(out.length);
