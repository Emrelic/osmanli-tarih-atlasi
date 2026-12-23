// Ek okuma kartlari: ic_not* icindeki "yayin_adayi:true|false" sozu ile gercek yayin_adayi alani tutarli mi.
// Kullanim: node yayin_tutarlilik.js <git-ref> [dosya-deseni-regex]
// Ref'teki data/ekokuma*.js dosyalarini git show ile okur (calisma agacina dokunmaz). Cikis: 0 tutarli, 1 tutarsiz, 2 olculemedi.
const { execFileSync } = require("child_process");
const vm = require("vm");
const ref = process.argv[2] || "origin/main";
const desen = new RegExp(process.argv[3] || "^data/ekokuma.*\\.js$");
const git = (...a) => execFileSync("git", a, { encoding: "utf8", maxBuffer: 1 << 30 });
let dosyalar;
try { dosyalar = git("ls-tree", "-r", "--name-only", ref, "data/").split("\n").filter(d => desen.test(d)); }
catch (e) { console.log("OLCULEMEDI: ref okunamadi", ref); process.exit(2); }
let kart = 0, sozlu = 0, tutarsiz = [], hata = [];
function gez(o, dosya, yol) {
  if (!o || typeof o !== "object") return;
  if (Array.isArray(o)) { o.forEach((x, i) => gez(x, dosya, yol + "[" + i + "]")); return; }
  const notlar = Object.keys(o).filter(k => /^ic_not/.test(k) && typeof o[k] === "string").map(k => o[k]).join(" ");
  if (notlar) {
    kart++;
    const m = [...notlar.matchAll(/yayin_adayi\s*[:=]\s*(true|false)/g)].map(x => x[1]);
    if (m.length) {
      sozlu++;
      const soz = m[m.length - 1] === "true";
      const alan = o.yayin_adayi === true;
      const celiskili = new Set(m).size > 1;
      if (soz !== alan || celiskili)
        tutarsiz.push(`${dosya}\t${o.kimlik || o.id || o.baslik || yol}\tic_not:${m.join("/")}\talan:${o.yayin_adayi}`);
    }
  }
  for (const k of Object.keys(o)) if (typeof o[k] === "object") gez(o[k], dosya, yol + "." + k);
}
for (const d of dosyalar) {
  const js = git("show", ref + ":" + d);
  const ctx = { window: {} };
  try { vm.runInNewContext(js, ctx, { timeout: 10000 }); }
  catch (e) { hata.push(d + ": " + e.message); continue; }
  for (const [ad, v] of Object.entries(ctx.window)) gez(v, d, ad);
}
console.log(`ref ${ref} · dosya ${dosyalar.length} · ic_not'lu kart ${kart} · yayin_adayi sozu gecen ${sozlu} · TUTARSIZ ${tutarsiz.length} · okunamayan dosya ${hata.length}`);
tutarsiz.forEach(t => console.log("TUTARSIZ\t" + t));
hata.forEach(h => console.log("OKUNAMADI\t" + h));
process.exit(hata.length ? 2 : tutarsiz.length ? 1 : 0);
