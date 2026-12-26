#!/usr/bin/env node
// FORUM YEDEĞİ (PLAN-FORUM F1) — forum tablolarını JSON olarak repo DIŞINA indirir. Yalnız okur.
//   node arac/forum_yedek.js [--hedef <klasör>] [--url <adres>]
// Varsayılan hedef: ~/Documents/atlas-yedek/forum/<YYYY-AA-GG>/   (üye adları içerir: repoya KONMAZ)
// Anahtar: ortamda FORUM_SERVIS_ANAHTARI varsa o (tam yedek), yoksa forum/ayar.js'teki açık anahtar.
// Açık anahtarla yalnız HERKESİN GÖREBİLDİĞİ satırlar gelir (gizlenmiş/silinmiş içerik ve üyelik kayıtları gelmez).
// Çıkış: 0 tamam · 2 bir tablo okunamadı (eksik yedek, yedek sayılmaz)
"use strict";
const fs = require("fs"), path = require("path"), os = require("os");
const arg = ad => { const i = process.argv.indexOf(ad); return i > 0 ? process.argv[i + 1] : null; };
const pencere = {};
new Function("window", fs.readFileSync(path.join(__dirname, "..", "forum", "ayar.js"), "utf8"))(pencere);
const URL_KOK = arg("--url") || pencere.FORUM_AYAR.url;
const servis = process.env.FORUM_SERVIS_ANAHTARI, anahtar = servis || pencere.FORUM_AYAR.anonAnahtar;
const hedef = arg("--hedef") || path.join(os.homedir(), "Documents", "atlas-yedek", "forum", new Date().toISOString().slice(0, 10));
const TABLOLAR = { bolumler: "id", profiller: "id", konular: "id", mesajlar: "id", tepkiler: "olusturma" };
const SAYFA = 1000;

(async () => {
  fs.mkdirSync(hedef, { recursive: true });
  let eksik = 0;
  for (const [t, sira] of Object.entries(TABLOLAR)) {
    const hepsi = [];
    try {
      for (;;) {
        const y = await fetch(`${URL_KOK}/rest/v1/${t}?select=*&order=${sira}&limit=${SAYFA}&offset=${hepsi.length}`,
          { headers: { apikey: anahtar, ...(servis ? { Authorization: "Bearer " + servis } : {}) } });
        if (!y.ok) throw new Error(y.status + " " + (await y.text()).slice(0, 200));
        const p = await y.json();
        hepsi.push(...p);
        if (p.length < SAYFA) break;
      }
      fs.writeFileSync(path.join(hedef, t + ".json"), JSON.stringify(hepsi, null, 1));
      console.log(`${t}: ${hepsi.length} satır`);
    } catch (e) { eksik++; console.error(`${t}: OKUNAMADI — ${e.message}`); }
  }
  console.log(`${eksik ? "EKSİK YEDEK" : "tamam"} · ${servis ? "tam yetki" : "yalnız herkese açık satırlar"} · ${hedef}`);
  process.exit(eksik ? 2 : 0);
})();
