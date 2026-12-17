// data/olaylar*.js ve data/kronoloji*.js maddelerini JSON satırlarına döker (toprak_isaret.py için).
// Çalıştır: node arac/toprak_oku.js > maddeler.jsonl   (yalnız okur)
const fs = require("fs");
const vm = require("vm");
const path = require("path");
const veri = path.join(__dirname, "..", "data");
const adlar = fs.readdirSync(veri).filter(a => /^(olaylar|kronoloji).*\.js$/.test(a)).sort();
const cikti = [];
for (const ad of adlar) {
  const w = {};
  const ortam = vm.createContext({ window: w, console });
  try {
    vm.runInContext(fs.readFileSync(path.join(veri, ad), "utf8"), ortam);
  } catch (e) {
    process.stderr.write("OKUNAMADI " + ad + ": " + e.message + "\n");
    process.exitCode = 2;
    continue;
  }
  const gorulen = new Set();
  (function gez(v, derin) {
    if (!v || typeof v !== "object" || derin > 3 || gorulen.has(v)) return;
    gorulen.add(v);
    if (typeof v.t === "string" && typeof v.b === "string") {
      cikti.push({ dosya: ad, kimlik: v.kimlik || null, t: v.t, b: v.b, d: v.d || "",
        tur: v.tur || "", yer_id: v.yer_id || null, toprak: v.toprak });
      return;
    }
    for (const x of Object.values(v)) gez(x, derin + 1);
  })(w, 0);
}
process.stdout.write(cikti.map(x => JSON.stringify(x)).join("\n") + "\n");
