// olay_harita_uyum_yukle.js — arac/olay_harita_uyum.py'nin JS yükleyicisi (SALT OKUR).
// Kronoloji dosyalarını tarayıcı gibi yükler (vm), `toprak:true` maddeleri JSON döker.
// Girdi: argv[2] = dosya listesi (satır başına bir yol, KÖKE göre). Çıktı: stdout tek JSON dizi.
"use strict";
const fs = require("fs");
const vm = require("vm");
const path = require("path");
const KOK = path.resolve(__dirname, "..");
const liste = fs.readFileSync(process.argv[2], "utf8").split(/\r?\n/).map(s => s.trim()).filter(Boolean);
const window = {};
const ctx = vm.createContext({ window, console: { log() {}, warn() {}, error() {} } });
const cikti = [];
const hatalar = [];
function s(x) { return x === undefined || x === null ? null : (Array.isArray(x) ? x.map(String) : String(x)); }
for (const rel of liste) {
  const once = new Map(Object.keys(window).map(k => [k, window[k]]));
  try { vm.runInContext(fs.readFileSync(path.join(KOK, rel), "utf8"), ctx, { filename: rel }); }
  catch (e) { hatalar.push([rel, String(e && e.message || e)]); continue; }
  for (const k of Object.keys(window)) {
    const v = window[k];
    if (once.has(k) && once.get(k) === v) continue;
    if (!Array.isArray(v)) continue;
    v.forEach((m, i) => {
      if (!m || typeof m !== "object" || Array.isArray(m) || m.toprak !== true) return;
      cikti.push({
        dosya: rel, dizi: k, i, anahtar: k + "[" + i + "]", kimlik: s(m.kimlik),
        t: s(m.t), devlet: s(m.devlet), taraflar: Array.isArray(m.taraflar) ? m.taraflar.map(String) : null,
        devletler: Array.isArray(m.devletler) ? m.devletler.map(String) : null,
        tur: s(m.tur), b: s(m.b), yer: s(m.yer), yer_id: s(m.yer_id),
        yer_kon: Array.isArray(m.yer_kon) ? m.yer_kon : null,
        odak_yer: Array.isArray(m.odak_yer) ? m.odak_yer.map(String) : null,
      });
    });
  }
}
process.stdout.write(JSON.stringify({ maddeler: cikti, hatalar }));
