// Devlet etiketi denetimi (salt okur) — LAB, 9 Aralık 2026.
// Kullanım: node arac/etiket_denetle.mjs <commit> <eski-id,…> <yeni-id,…>
// Ölçer: ① kimlikler devletler.js'te var mı, `harita:` anahtarı renkler.py BOYALAR'da mı
// ② değişen maddelerin t'si yeni kimliğin f/t ömrü içinde mi ③ eski kimlikler commit'teki
// bütün data/*.js'te hangi alanlarda hâlâ geçiyor (kırık referans)
import { execFileSync } from "node:child_process";
import vm from "node:vm";
const [C, ESKI, YENI] = process.argv.slice(2);
const eski = ESKI.split(","), yeni = YENI.split(",");
const goster = f => execFileSync("git", ["show", `${C}:${f}`], { maxBuffer: 1 << 30 }).toString("utf8");
const yukle = f => { const w = {}; try { vm.runInNewContext(goster(f), { window: w }); } catch (e) { return { hata: String(e).slice(0, 120) }; } return w; };
const D = yukle("data/devletler.js").DEVLETLER;
const byId = new Map(D.map(d => [d.id, d]));
const renk = goster("arac/renkler.py");
const bi = renk.indexOf("BOYALAR"), boyaGovde = renk.slice(bi);
const boyada = k => new RegExp(`["']${k.replace(/[-]/g, "\\-")}["']\\s*:`).test(boyaGovde);
console.log("## künye");
for (const id of [...eski, ...yeni]) { const d = byId.get(id);
  console.log(JSON.stringify(d ? { id, ad: d.ad, f: d.f, t: d.t, harita: d.harita, boyada: d.harita ? boyada(d.harita) : null, kronoloji: (d.kronoloji || []).length } : { id, yok: true })); }
// bütün data/*.js
const dosyalar = execFileSync("git", ["ls-tree", "--name-only", C, "data/"]).toString().split("\n").filter(f => /\.js$/.test(f));
const ref = {}; const degisen = [];
const yuruy = (x, dosya, yol, kok) => {
  if (Array.isArray(x)) { x.forEach((v, i) => yuruy(v, dosya, yol, kok)); return; }
  if (!x || typeof x !== "object") return;
  for (const [k, v] of Object.entries(x)) {
    const vals = Array.isArray(v) ? v : [v];
    for (const s of vals) if (typeof s === "string" && eski.includes(s)) { const key = `${s} · ${k}`; (ref[key] ||= {}); ref[key][dosya] = (ref[key][dosya] || 0) + 1; }
    if (typeof v === "object") yuruy(v, dosya, yol + "." + k, kok);
  }
  if (x.kimlik && (yeni.includes(x.devlet) || (x.devletler || []).some(s => yeni.includes(s)))) degisen.push({ dosya, kimlik: x.kimlik, t: x.t, devlet: x.devlet, devletler: x.devletler });
};
const atla = /^data\/(donemler|devletler_harita|bolgeler|ceviri_|acilis_)|_parca|^data\/paket_/;
for (const f of dosyalar) { if (atla.test(f)) continue; const w = yukle(f); if (w.hata) { console.log("YÜKLENEMEDİ", f, w.hata); continue; } yuruy(w, f, "", w); }
console.log("## eski kimliklerin kalan geçişleri (değer · alan → dosya: sayı)");
for (const [k, v] of Object.entries(ref).sort()) console.log(k, JSON.stringify(v));
console.log("## ömür kontrolü (yalnız --kimlik listesi)");
const liste = (process.argv.find(a => a.startsWith("--kimlik=")) || "").slice(9).split(",").filter(Boolean);
for (const m of degisen.filter(m => liste.includes(m.kimlik))) {
  const ids = [...new Set([m.devlet, ...(m.devletler || [])])].filter(s => yeni.includes(s));
  const k = ids.map(id => { const d = byId.get(id); return `${id} ${d.f}..${d.t} ${m.t >= d.f && m.t <= d.t ? "İÇİNDE" : "DIŞINDA"}`; });
  console.log(m.kimlik, m.t, m.dosya.replace("data/", ""), k.join(" | "));
}
