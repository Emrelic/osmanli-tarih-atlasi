// -*- coding: utf-8 -*-
// data/roma_birlestir.js — Roma/Bizans programı KİŞİ KARTLARINI window.KISILER'e katar (ROMA-BAGLA-1208, EMRELIC).
// Neden: js/app.js yalnız `window.KISILER` okur (SAVASLAR_* ve KRONOLOJI_COK_* için ad alanı deseni vardır, kişiler için yok).
// Desen: KISILER_ROMA_* ve KISILER_BIZANS_* — yeni parça dosyası eklenince bu dosyaya DOKUNMAK GEREKMEZ.
// Aynı `id` ikinci kez eklenmez; atlanan kimlikler konsola yazılır (sessiz kayıp yok).
// index.html'de kisiler.js'ten SONRA, js/app.js'ten ÖNCE yüklenir.
(function romaKisileriBirlestir() {
  var hedef = (window.KISILER = window.KISILER || []);
  var var_mi = {};
  hedef.forEach(function (k) { if (k && k.id) var_mi[k.id] = true; });
  var eklenen = 0, atlanan = [], kaynaklar = [];
  Object.keys(window)
    .filter(function (a) { return /^KISILER_(ROMA|BIZANS|ALMAN|HABSBURG|MEMLUK|HABESISTAN|ISVEC|FRANSA|IRAN|MACARISTAN|ORTAASYA|DANIMARKA|BOHEMYA|ROMANYA|HOLLANDA|INGILTERE|ISPANYA|PORTEKIZ|RUSYA|AMERIKA)(_[A-Z0-9_]+)?$/.test(a)  /* 9.12 KASA: ülke kampanyaları */ && Array.isArray(window[a]); })
    .sort()
    .forEach(function (a) {
      var n = 0;
      window[a].forEach(function (k) {
        if (!k || !k.id) { atlanan.push(a + ": id yok"); return; }
        if (var_mi[k.id]) { atlanan.push(k.id + " (" + a + ")"); return; }
        var_mi[k.id] = true; hedef.push(k); n++; eklenen++;
      });
      kaynaklar.push(a + " " + n);
    });
  console.log("Atlas: Roma/Bizans kişi kartları — " + eklenen + " eklendi · " + kaynaklar.join(" · "));
  if (atlanan.length) console.warn("Atlas: Roma/Bizans kişi kartları — 🔴 MÜKERRER/KİMLİKSİZ ATLANDI: " + atlanan.join(" · "));
})();
