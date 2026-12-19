#!/usr/bin/env node
// DEVLETSİZ MADDE ÖLÇÜMÜ (Emre, 17.12: "devletsiz kronoloji maddesi kalmasın").
// index.html'in yüklediği data betiklerini (paketlerde KAYNAK dosyalarını) okur, js/app.js'in
// bağlama kodunu (KRONOLOJI_ID_OZEL → güvensiz gizlemeden öncesi) KESİP çalıştırır ve hiçbir
// devlet sekmesine düşmeyen maddeleri sayar. Osmanlı sekmesi = ana liste (OLAYLAR*), bağı "osmanli".
// Bağlı sayılan: (a) bir künyenin kronolojisinde (aynı t+b) ya da
//                (b) OLAYLAR* maddesi olup sahipleri arasında "osmanli" var ya da
//                (d) es_madde:"m-…" ile gösterdiği OLAYLAR* maddesi (a) ya da (b) ile bağlı.
//   node arac/devletsiz_olc.js [--json <yol>]      çıkış: 0 devletsiz yok · 1 var · 2 ölçülemedi
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const KOK = path.join(__dirname, "..");
const oku = (p) => fs.readFileSync(path.join(KOK, p), "utf8");

function kaynaklar() {
  const paket = {};
  JSON.parse(oku("data/paket_kunye.json")).paketler.forEach((p) => {
    paket[p.paket] = p.kaynak.map((k) => k.yol);
  });
  const html = oku("index.html").replace(/<!--[\s\S]*?-->/g, "");
  const re = /<script[^>]*\ssrc="(data\/[^"?]+\.js)/g;
  const out = [];
  let m;
  while ((m = re.exec(html))) out.push(...(paket[m[1]] || [m[1]]));
  return out;
}

function main() {
  const sb = { console: { log() {}, warn() {}, error() {} }, document: {}, navigator: {} };
  sb.window = sb;
  sb.self = sb;
  vm.createContext(sb);
  const dosya = new Map(); // dizi adı → kaynak dosya
  const okunamayan = [];
  for (const yol of kaynaklar()) {
    if (!/^data\/(olay|kronoloji|devletler|olay_taraf)/.test(yol)) continue;
    const once = new Set(Object.keys(sb));
    try {
      vm.runInContext(oku(yol), sb, { filename: yol });
    } catch (e) {
      okunamayan.push(yol + ": " + e.message);
    }
    Object.keys(sb).forEach((k) => { if (!once.has(k)) dosya.set(k, yol); });
  }
  const app = oku("js/app.js");
  const bas = app.indexOf("var KRONOLOJI_ID_OZEL");
  const son = app.indexOf("// KAYNAK-ARAYUZ-1014 — GÜVENSİZ MADDE GİZLEME, künye kronolojileri");
  if (bas < 0 || son < 0 || okunamayan.length) {
    console.error("ÖLÇÜLEMEDİ: " + (okunamayan.join(" · ") || "app.js bağlama bloğu bulunamadı"));
    process.exit(2);
  }
  const adlar = Object.keys(sb);
  const olayAd = adlar.filter((k) => /^OLAYLAR(_[A-Za-z0-9_]+)?$/.test(k) && Array.isArray(sb[k]));
  const kronoAd = adlar.filter((k) => /^KRONOLOJI_[A-Z0-9_]+$/.test(k) && Array.isArray(sb[k]));
  sb.olaylar = [].concat(...olayAd.map((k) => sb[k]));
  vm.runInContext(app.slice(bas, son), sb, { filename: "js/app.js#baglama" });

  const anahtar = (m) => m.t + "|" + (m.b_tr || m.b);
  const bagli = new Set();
  const kunye = new Map(sb.DEVLETLER.map((d) => [d.id, d]));
  sb.DEVLETLER.forEach((d) => (d.kronoloji || []).forEach((m) => bagli.add(anahtar(m))));
  const taraf = (m) => {
    let ids = m.taraflar || m.devletler || (m.devlet ? [m.devlet] : null);
    if (!ids && sb.OLAY_TARAF) ids = sb.OLAY_TARAF[anahtar(m)];
    return Array.isArray(ids) ? ids : ids ? [ids] : [];
  };

  const bagliMi = (m) => bagli.has(anahtar(m)) || taraf(m).includes("osmanli");
  const anaMadde = new Map(sb.olaylar.filter((m) => m && m.kimlik).map((m) => [m.kimlik, m]));
  const devletsiz = [], bozuk = [];
  let toplam = 0;
  for (const ad of olayAd.concat(kronoAd)) {
    const olayMi = ad.startsWith("OLAYLAR");
    sb[ad].forEach((m, i) => {
      toplam++;
      const ids = taraf(m);
      const yabanci = ids.filter((x) => x !== "osmanli" && !kunye.has(x));
      if (yabanci.length) bozuk.push({ dosya: dosya.get(ad), t: m.t, b: m.b, yabanci });
      // (c) arkeoloji etiketli OLAYLAR* maddesi app.js'in "🏺 Arkeoloji" sekmesindedir (ARKEOLOJI_SYNTH).
      if (bagli.has(anahtar(m)) || (olayMi && ids.includes("osmanli"))) return;
      if (olayMi && m.etiket && m.etiket.indexOf("arkeoloji") >= 0) return;
      // (d) ana listedeki eşi bağlıysa sayılmaz; kimlik yoksa ya da eşi de devletsizse sayılır.
      if (m.es_madde && anaMadde.has(m.es_madde) && bagliMi(anaMadde.get(m.es_madde))) return;
      devletsiz.push({
        dosya: dosya.get(ad), ad, i, t: m.t, b: m.b_tr || m.b, kapsam: m.kapsam || null,
        yer_id: m.yer_id || null, taraflar: m.taraflar || null, devletler: m.devletler || null,
        devlet: m.devlet || null, olay_taraf: (sb.OLAY_TARAF || {})[anahtar(m)] || null,
      });
    });
  }
  const j = process.argv.indexOf("--json");
  if (j > 0) fs.writeFileSync(process.argv[j + 1], JSON.stringify({ devletsiz, bozuk }, null, 1));
  const say = (l, f) => l.reduce((a, x) => ((a[f(x)] = (a[f(x)] || 0) + 1), a), {});
  console.log("madde: " + toplam + " · DEVLETSİZ: " + devletsiz.length + " · künyesiz taraf kimliği taşıyan: " + bozuk.length);
  console.log(say(devletsiz, (x) => /\/olay/.test(x.dosya) ? "olaylar" : /_cok_/.test(x.dosya) ? "kronoloji_cok" : /_sinir_/.test(x.dosya) ? "kronoloji_sinir" : "kronoloji_tek"));
  process.exit(devletsiz.length ? 1 : 0);
}
main();
