// olay_harita_uyum_yer.js — yer adı → [lat, lon] tablosu (SALT OKUR). Girdi: argv[2] = dosya listesi.
// data/yerlesimler*.js ve data/sehirler.js içindeki {ad, lat, lon} kayıtlarını toplar.
"use strict";
const fs = require("fs");
const vm = require("vm");
const path = require("path");
const KOK = path.resolve(__dirname, "..");
const liste = fs.readFileSync(process.argv[2], "utf8").split(/\r?\n/).map(s => s.trim()).filter(Boolean);
const window = {};
const ctx = vm.createContext({ window, console: { log() {}, warn() {}, error() {} } });
const cikti = {};
for (const rel of liste) {
  try { vm.runInContext(fs.readFileSync(path.join(KOK, rel), "utf8"), ctx, { filename: rel }); } catch (e) { continue; }
}
for (const k of Object.keys(window)) {
  const v = window[k];
  if (!Array.isArray(v)) continue;
  for (const m of v) {
    if (m && typeof m === "object" && typeof m.ad === "string" && typeof m.lat === "number" && typeof m.lon === "number") {
      if (!cikti[m.ad]) cikti[m.ad] = [m.lat, m.lon];
    }
  }
}
process.stdout.write(JSON.stringify(cikti));
