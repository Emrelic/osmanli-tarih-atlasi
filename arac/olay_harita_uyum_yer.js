// olay_harita_uyum_yer.js — yardımcı tablolar (SALT OKUR). Girdi: argv[2] = dosya listesi.
// Çıktı: {yer:{ad:[lat,lon]}, harita:{devlet_id:harita_id}, devlet_adlari:[ad…],
//         kirilim:[[lat,lon,[[gün,devlet],…]]]}  (yerleşimlerin `s:`/`isg:` sahip değişim günleri)
"use strict";
const fs = require("fs");
const vm = require("vm");
const path = require("path");
const KOK = path.resolve(__dirname, "..");
const liste = fs.readFileSync(process.argv[2], "utf8").split(/\r?\n/).map(s => s.trim()).filter(Boolean);
const window = {};
const ctx = vm.createContext({ window, console: { log() {}, warn() {}, error() {} } });
for (const rel of liste) {
  try { vm.runInContext(fs.readFileSync(path.join(KOK, rel), "utf8"), ctx, { filename: rel }); } catch (e) { continue; }
}
const yer = {}, harita = {}, adlar = [], kirilim = [];
for (const k of Object.keys(window)) {
  const v = window[k];
  if (!Array.isArray(v)) continue;
  for (const m of v) {
    if (!m || typeof m !== "object") continue;
    if (typeof m.id === "string" && typeof m.ad === "string" && (m.tur === "imparatorluk" || m.bolge !== undefined || m.harita !== undefined) && typeof m.lat !== "number") {
      if (m.harita) harita[m.id] = String(m.harita);
      adlar.push(m.ad);
      continue;
    }
    if (typeof m.ad === "string" && typeof m.lat === "number" && typeof m.lon === "number") {
      if (!yer[m.ad]) yer[m.ad] = [m.lat, m.lon];
      const br = [];
      for (const arr of [m.s, m.isg]) {
        if (!Array.isArray(arr)) continue;
        for (const p of arr) if (p && p.f && p.d) { br.push([String(p.f), String(p.d)]); if (p.t) br.push([String(p.t), String(p.d)]); }
      }
      if (br.length) kirilim.push([m.lat, m.lon, br]);
    }
  }
}
process.stdout.write(JSON.stringify({ yer, harita, devlet_adlari: adlar, kirilim }));
