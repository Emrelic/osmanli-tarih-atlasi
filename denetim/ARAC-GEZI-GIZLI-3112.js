// GEZI GIZLI MADDE SUZGECI: sitede GORUNMEYEN kunye maddeleri (yalniz guvensiz kaynak; js/app.js guvensizKronolojiGizle).
// Bunlarin karesi cekilmez, "bakilmamis" sayilmaz.
//   node denetim/ARAC-GEZI-GIZLI-3112.js [bolge-duzenli-ifade] [ref] > cikti.tsv     (ornek: -afrika$)
// Anahtar t#n gezi_madde.js ile ayni: numara SUZGECTEN ONCE verilir. Kapsam yalniz devletler.js kunye kronolojisi
// (kronoloji*.js bindirmeleri olculmedi). Yalniz git okur. Cikis: 0 tamam, hata halinde sifirdan farkli.
const cp = require("child_process"), vm = require("vm"), path = require("path");
const [suz = ".", ref = "origin/main"] = process.argv.slice(2);
const git = f => cp.execFileSync("git", ["-C", path.join(__dirname, ".."), "show", ref + ":" + f], { encoding: "utf8", maxBuffer: 1 << 28 });
const w = {}, ortam = vm.createContext({ window: w, console: { log() {}, warn() {}, error: console.error } });
for (const f of ["data/devletler.js", "data/kaynak_guven.js", "js/kaynak_damga.js"]) vm.runInContext(git(f), ortam);
if (!w.DEVLETLER || w.DEVLETLER.length < 100 || !w.KaynakDamga) throw new Error("OLCULEMEDI");
const re = new RegExp(suz), satir = [];
for (const d of w.DEVLETLER) {
  if (!re.test(d.bolge || "")) continue;
  const l = (d.kronoloji || []).filter(m => m && m.t && m.b).sort((a, c) => String(a.t).localeCompare(String(c.t)) || (a.b < c.b ? -1 : 1));
  const g = {};
  for (const m of l) {
    const k = m.t + "#" + (g[m.t] = (g[m.t] ?? 0) + 1);
    if (+m.t.slice(0, 4) >= 1281 && !m.t.startsWith("-") && w.KaynakDamga.gizli(m)) satir.push([d.bolge, d.id, k, m.b.replace(/\s+/g, " ")].join("\t"));
  }
}
process.stdout.write("bolge\tkimlik\tanahtar\tbaslik\n" + satir.join("\n") + "\n");
console.error("gizli: " + satir.length);
