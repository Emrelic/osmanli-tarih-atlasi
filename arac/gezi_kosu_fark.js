// GEZİ KOŞU FARKI — maddenin yeri, o gün, koşunun girdisinde ve bugünkü veride aynı sahipte mi (2 Ocak 2027, KASA). Model harcamaz.
//
//   node arac/gezi_kosu_fark.js <liste.tsv> <yeni veri kökü> <koşu girdisinin veri kökü> <çıktı.tsv>
//
// Farklıysa yayındaki harita eski hâli gösterir; karesine bakmak "eski koşu"dan başka hüküm vermez → yeni koşu yayına inince gezilir.
// Koşu girdisi: data/kosu_damga.js `commit` (ör. git archive a8baaae41 data/yerlesimler*.js). Çıkış: 0 tamam · 1 yanlış kullanım.
const fs = require("fs"), vm = require("vm"), path = require("path");
const [LISTE, YENI, ESKI, CIKTI] = process.argv.slice(2);
if (!CIKTI) { console.error("kullanım: gezi_kosu_fark.js <liste.tsv> <yeni kök> <koşu kökü> <çıktı.tsv>"); process.exit(1); }
const yukle = (kok, re) => { const w = {}, o = vm.createContext({ window: w, console }); for (const a of fs.readdirSync(path.join(kok, "data")).filter(a => re.test(a)).sort()) vm.runInContext(fs.readFileSync(path.join(kok, "data", a), "utf8"), o); return w; };
const say = x => { const m = /^(\d{4})(?:-(\d\d))?(?:-(\d\d))?$/.exec(String(x ?? "")); return m ? +m[1] * 372 + (+(m[2] || 1)) * 31 + (+(m[3] || 1)) : null; };
const ic = (p, g) => p && typeof p === "object" && (!p.f || say(p.f) <= g) && (!p.t || g < say(p.t));
const yerler = w => { const r = new Map(), gez = v => { if (Array.isArray(v)) return v.forEach(gez); if (!v || typeof v !== "object") return; if (!v.ad) return Object.values(v).forEach(gez); (r.get(v.ad) || r.set(v.ad, []).get(v.ad)).push(v); };
  for (const k of Object.keys(w)) if (/^YER/.test(k)) gez(w[k]); return r; };
const sahip = (R, ad, g) => { const n = R.get(ad); if (!n) return "nokta yok"; const s = new Set();
  for (const v of n) { if (Array.isArray(v.m) && v.m.length && !v.m.some(p => ic(p, g))) continue; for (const al of ["s", "d", "v", "isg"]) for (const p of Array.isArray(v[al]) ? v[al] : []) if (ic(p, g)) s.add((al === "s" ? "" : al + ":") + (p.d || "osmanli")); } return [...s].sort().join("+") || "-"; };
const Y = yukle(YENI, /^(devletler|kronoloji.*|olaylar.*|yerlesimler.*)\.js$/), A = yerler(Y), B = yerler(yukle(ESKI, /^yerlesimler.*\.js$/));
const madde = new Map(), ekle = m => { if (m && m.kimlik) (madde.get(m.kimlik) || madde.set(m.kimlik, []).get(m.kimlik)).push(m); };
for (const d of Y.DEVLETLER) (d.kronoloji || []).forEach(ekle); for (const k of Object.keys(Y)) if (/^(KRONOLOJI|OLAYLAR)/.test(k) && Array.isArray(Y[k])) Y[k].forEach(ekle);
const out = [["sira", "kunye", "anahtar", "kimlik", "toprak", "yer", "kosuda", "bugun", "baslik"]], c = {};
for (const x of fs.readFileSync(LISTE, "utf8").split(/\r?\n/).filter(Boolean).slice(1).map(s => s.split("\t"))) {
  if (x[0] === "-") continue; const g = say(x[2].split("#")[0]), L = madde.get(x[3]) || [];
  const y = [...new Set(L.flatMap(m => [].concat(m.odak_yer || m.yer_id || [])))].filter(a => typeof a === "string" && A.has(a));
  const f = y.map(a => [a, sahip(B, a, g), sahip(A, a, g)]).filter(z => z[1] !== z[2]); const s = !y.length ? "yeri yok" : f.length ? "farklı" : "aynı";
  c[x[4] + " " + s] = (c[x[4] + " " + s] || 0) + 1;
  if (f.length) out.push([x[0], x[1], x[2], x[3], x[4], f.map(z => z[0]).join("; "), f.map(z => z[1]).join("; "), f.map(z => z[2]).join("; "), x[7]]);
}
fs.writeFileSync(CIKTI, out.map(s => s.join("\t")).join("\n") + "\n"); console.log(c, "farklı", out.length - 1);
