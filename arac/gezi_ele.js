// GEZİ ELEMESİ — kare çekmeden önce, haritada karşılığı olmayan ve aynı kareye düşen maddeleri ayıklar (1 Ocak 2027, KASA).
//
//   node arac/gezi_ele.js <künye>[,<künye>...] [baş gün] [bitiş gün] [--yaz]        (depo kökünden)
//
// Yalnız `gezi_madde.js sirada`nın hâlâ bakılmamış saydığı maddelere bakar. İki kural:
//   ① toprak:false VE künyenin ±30 günde hiçbir s:/d:/v:/isg: kırılması yok → "haritada karşılığı yok".
//      toprak:false tek başına yetmez: işgal ve toprak kaybı maddelerinde de yazılı olduğu ölçüldü. Alan yazılı değilse elenmez.
//   ② odak_yer'i aynı olan ve ilkinden en çok 30 gün sonraki maddeler → yalnız sonuncusunun karesi çekilir.
// --yaz yoksa yalnız sayar. --yaz: elenenleri ~/.atlas-gezi-madde-<künye>.bakilan.txt'ye "-" tarihiyle ekler (gezi_goruntu
// onları atlar) ve denetim/GEZI-ELENEN-<künye>.tsv yazar. "-" satırı bakıldı DEĞİLDİR: denetim/ defterine kopyalanmaz.
// Çıkış: 0 tamam · 1 yanlış kullanım · 2 ölçülemedi.
const fs = require("fs"), vm = require("vm"), path = require("path"), os = require("os"), cp = require("child_process");
const arg = process.argv.slice(2), yaz = arg.includes("--yaz"), [kun, bas = "1281-01-01", bit = "2100-01-01"] = arg.filter(a => a !== "--yaz");
if (!kun) { console.error("kullanım: gezi_ele.js <künye>[,...] [baş] [bitiş] [--yaz]"); process.exit(1); }
const w = { console }; w.window = w; vm.createContext(w);
let okunamayan = 0;
for (const f of fs.readdirSync("data").filter(a => a === "devletler.js" || /^(kronoloji|olaylar|yerlesimler|yer_yama).*\.js$/.test(a)))
  try { vm.runInContext(fs.readFileSync("data/" + f, "utf8"), w); } catch (e) { okunamayan++; console.error("OKUNAMADI", f, e.message.slice(0, 80)); }
if (okunamayan) { console.error("ÖLÇÜLEMEDİ: kırılmalar eksik olur"); process.exit(2); }
const gun = x => { x = String(x).split("#")[0]; return Date.parse(/^\d{4}$/.test(x) ? x + "-01-01" : /^\d{4}-\d\d$/.test(x) ? x + "-01" : x) / 864e5; };
const madde = new Map(), ekle = m => { if (m && m.t && m.b) { const a = m.t + "|" + m.b; madde.has(a) ? madde.get(a).push(m) : madde.set(a, [m]); } };
for (const d of w.DEVLETLER) (d.kronoloji || []).forEach(ekle);
const kir = {}, yer = v => { if (Array.isArray(v)) return v.forEach(yer); if (!v || typeof v !== "object") return; if (!v.ad) return Object.values(v).forEach(yer);
  for (const al of ["s", "d", "v", "isg"]) { const z = Array.isArray(v[al]) ? v[al] : [];
    z.forEach((p, i) => { if (!p || typeof p !== "object") return; const k = new Set([p.d || (al === "d" || al === "v" ? "osmanli" : null), z[i - 1]?.d, z[i + 1]?.d].filter(Boolean)); for (const u of [p.f, p.t]) if (u) for (const d of k) (kir[d] ??= []).push(gun(u)); }); } };
for (const k of Object.keys(w)) { if (/^(KRONOLOJI|OLAYLAR)/.test(k) && Array.isArray(w[k])) w[k].forEach(ekle); else if (/^YER/.test(k)) yer(w[k]); }
let T = 0, E1 = 0, E2 = 0, K = 0;
for (const k of kun.split(",")) {
  const r = cp.spawnSync(process.execPath, [path.join(__dirname, "gezi_madde.js"), "sirada", k, "9999", bas, bit], { encoding: "utf8", maxBuffer: 1 << 27 });
  const L = [...String(r.stdout).matchAll(/^(\S+#\d+) · (.*)$/gm)].map(m => { const t = m[1].split("#")[0].split(":").pop(), o = madde.get(t + "|" + m[2].trim()) || []; return { a: m[1], t, b: m[2].trim(), o, yer: [...new Set(o.flatMap(x => x.odak_yer || []))].sort().join("+") }; });
  if (!L.length) { if (/madde kalmadı/.test(r.stdout + r.stderr) || r.status === 3) { console.log(k, "madde kalmadı"); continue; } console.error("ÖLÇÜLEMEDİ", k, String(r.stderr).slice(0, 200)); process.exit(2); }
  const elenen = [], grup = [], son = {}, kirVar = x => (kir[k] || []).some(g => Math.abs(g - gun(x.t)) <= 30);
  for (const x of L.sort((p, q) => gun(p.t) - gun(q.t))) {
    const tp = x.o.map(m => m.toprak);
    if (tp.includes(false) && !tp.includes(true) && !kirVar(x)) { elenen.push([x, "haritada karşılığı yok"]); E1++; continue; }
    const g = x.yer && son[x.yer]; if (g && gun(x.t) - gun(g[0].t) <= 30) g.push(x); else { grup.push([x]); if (x.yer) son[x.yer] = grup[grup.length - 1]; }
  }
  for (const g of grup) for (const x of g.slice(0, -1)) { elenen.push([x, "tek karede toplandı: " + g[g.length - 1].a]); E2++; }
  T += L.length; K += grup.length; console.log(k, "sırada", L.length, "elenen", elenen.length, "çekilecek", grup.length);
  if (yaz && elenen.length) {
    fs.appendFileSync(path.join(os.homedir(), ".atlas-gezi-madde-" + k + ".bakilan.txt"), elenen.map(([x]) => x.a + "\t-\n").join(""));
    const p = "denetim/GEZI-ELENEN-" + k + ".tsv", yeni = !fs.existsSync(p);
    fs.appendFileSync(p, (yeni ? "kunye\tmadde\tkimlik\tsebep\tbaslik\n" : "") + elenen.map(([x, s]) => [k, x.a, [...new Set(x.o.map(m => m.kimlik).filter(Boolean))].join(",") || "-", s, x.b].join("\t")).join("\n") + "\n");
  }
}
console.log("TOPLAM sırada", T, "karşılıksız", E1, "birleşen", E2, "çekilecek", K, yaz ? "(yazıldı)" : "(yalnız sayım; --yaz ile işlenir)");
