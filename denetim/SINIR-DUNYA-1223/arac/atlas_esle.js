// CShapes Afrika olaylarini atlasla esle (yalniz okur). node atlas_esle.js <cs.tsv> <girdi.txt> <cikti.tsv>
// Her olay: CShapes baskentine en yakin atlas yerlesimi (<=60 km), olay gunu -1/+1 sahibi, en yakin sahip degisimi farki,
// sahip devletlerin +-30 gun icinde kronoloji maddesi.
const fs = require("fs"), path = require("path"), vm = require("vm");
const [csYol, girdiYol, cikti] = process.argv.slice(2);
const ctx = { window: {} }; ctx.window.window = ctx.window; vm.createContext(ctx);
const yukle = f => { try { vm.runInContext(fs.readFileSync(f, "utf8"), ctx, { filename: f }); } catch (e) { console.error("YUKLENEMEDI", f, e.message); } };
const girdi = fs.readFileSync(girdiYol, "utf8").trim().split(/\n/).pop().split(/\s+/);
const once = new Set(Object.keys(ctx.window));
girdi.forEach(f => yukle(path.join("data", f)));
let yer = [];
for (const k of Object.keys(ctx.window)) if (!once.has(k) && Array.isArray(ctx.window[k])) yer = yer.concat(ctx.window[k].filter(x => x && typeof x.lat === "number"));
// kronoloji: devletler.js + olaylar*/kronoloji*
const k0 = new Set(Object.keys(ctx.window));
yukle("data/devletler.js");
fs.readdirSync("data").filter(f => /^(olaylar|kronoloji).*\.js$/.test(f)).forEach(f => yukle(path.join("data", f)));
const madde = []; // {t, ids:Set, b}
const gez = (o, sahip) => {
  if (Array.isArray(o)) return o.forEach(x => gez(x, sahip));
  if (!o || typeof o !== "object") return;
  const t = o.t || o.tarih;
  if (typeof t === "string" && /^-?\d{4}-\d{2}-\d{2}$/.test(t) && (o.b || o.baslik || o.metin)) {
    const s = JSON.stringify(o);
    madde.push({ t, s: s + (sahip ? ' "' + sahip + '"' : ""), b: (o.b || o.baslik || "").slice(0, 80), k: o.kimlik || o.id || "" });
  }
  for (const [k, v] of Object.entries(o)) if (v && typeof v === "object") gez(v, k === "kronoloji" ? o.id : sahip);
};
for (const k of Object.keys(ctx.window)) if (!k0.has(k)) gez(ctx.window[k], null);
const devlet = {}; (ctx.window.DEVLETLER || []).forEach(d => devlet[d.id] = d);
const gun = s => Date.UTC(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10)) / 864e5;
const tarih = n => new Date(n * 864e5).toISOString().slice(0, 10);
const km = (a, b, c, d) => { const r = Math.PI / 180, x = (d - b) * r * Math.cos((a + c) / 2 * r), y = (c - a) * r; return 6371 * Math.hypot(x, y); };
const sahip = (y, n) => { for (const p of (y.s || [])) if (p.f && gun(p.f) <= n && (!p.t || n < gun(p.t))) return p.d; return ""; };
const satirlar = fs.readFileSync(csYol, "utf8").trim().split(/\n/).map(l => l.split("\t"));
const bas = satirlar.shift();
const out = [bas.concat(["atlas_yer", "uzaklik_km", "atlas_sahip_once", "atlas_sahip_sonra", "devlet_var", "en_yakin_sahip_degisimi", "fark_gun", "kronoloji_30gun", "kron_ornek", "on_hukum"]).join("\t")];
for (const r of satirlar) {
  const [cs_t, tur, g, ulke, bk, lat, lon] = r, n = gun(cs_t);
  let en = null, ed = 1e9;
  for (const y of yer) { const d = km(+lat, +lon, y.lat, y.lon); if (d < ed) { ed = d; en = y; } }
  const yakin = ed <= 60 ? en : null;
  const so = yakin ? sahip(yakin, n - 1) : "", ss = yakin ? sahip(yakin, n + 1) : "";
  let deg = "", fark = "";
  if (yakin) {
    let best = 1e9;
    for (const p of (yakin.s || [])) for (const u of [p.f, p.t]) if (u && /^\d{4}/.test(u)) { const df = gun(u) - n; if (Math.abs(df) < Math.abs(best)) { best = df; deg = u; } }
    fark = best === 1e9 ? "" : String(best);
  }
  const ids = [so, ss].filter(x => x && x !== "__BOSLUK__");
  const tok = new Set([bk.split(/[ (]/)[0]]); if (yakin) tok.add(yakin.ad.split(/[ (]/)[0]);
  ids.forEach(i => { const a = devlet[i] && devlet[i].ad; if (a) a.split(/[ ()]/).filter(w => w.length >= 4 && /^[A-ZÇĞİÖŞÜ]/.test(w)).slice(0, 2).forEach(w => tok.add(w)); });
  const toks = [...tok].filter(w => w && w.length >= 4);
  const ilgili = madde.filter(m => Math.abs(gun(m.t) - n) <= 30 && (ids.some(i => m.s.includes('"' + i + '"')) || toks.some(w => m.s.includes(w))));
  const dv = ids.length ? ids.map(i => i + (devlet[i] ? "" : "(YOK)")).join(",") : "";
  let h = [];
  if (!yakin) h.push("BASKENTTE-YERLESIM-YOK");
  if (ids.some(i => !devlet[i])) h.push("DEVLET-KUNYE-YOK");
  if (!ilgili.length) h.push("KRONOLOJI-ESLESMEDI(D2-aday)");
  if (tur.startsWith("BASLANGIC") || tur.startsWith("SON") || tur.startsWith("YENIDEN")) {
    if (so === ss) h.push("SAHIP-DEGISMIYOR");
    if (fark !== "" && Math.abs(+fark) > 30) h.push("GUN-FARKI>" + 30);
  }
  out.push(r.concat([yakin ? yakin.ad : "", yakin ? ed.toFixed(0) : (ed.toFixed(0) + ">60"), so, ss, dv, deg, fark, String(ilgili.length),
    ilgili.slice(0, 2).map(m => m.t + " " + m.k + " " + m.b.replace(/\t/g, " ")).join(" | "), h.join(" ") || "UYUMLU-ADAY"]).join("\t"));
}
fs.writeFileSync(cikti, out.join("\n") + "\n");
console.log("yerlesim", yer.length, "madde", madde.length, "olay", satirlar.length);
