// BÖLGE KRONOLOJİSİ — madde → atom etiketi. DOM'suz; hem sitede (window.BolgeKron) hem
// `arac/uret_bolge_etiket.js`te (kapsam ölçümü) AYNI kod çalışır. Tanım: data/bolge_etiket_tanim.js ·
// üretilen yer/devlet etiketi: data/bolge_etiket.js (seçici ilk açılınca tembel iner).
// Madde etiketi dosyaya YAZILMAZ, burada türetilir: yeni madde yeniden üretim beklemez.
(function (kok) {
  "use strict";

  function katla(s) {
    return String(s || "").toLocaleLowerCase("tr").replace(/[âà]/g, "a").replace(/[îì]/g, "i")
      .replace(/[ûù]/g, "u").replace(/\s+/g, " ").trim();
  }

  // etiket: {yer:{atom:"ad|ad|…"}, devlet:{id:"çekirdek|bütün"}} · yerlesimler: [{ad,lat,lon}]
  function kur(etiket, yerlesimler) {
    var adIx = {}, sade = {};
    Object.keys(etiket.yer).forEach(function (a) {
      etiket.yer[a].split("|").forEach(function (ad) {
        var k = katla(ad);
        adIx[k] = a;
        var s = k.replace(/\s*\(.*\)$/, "");          // "Yenişehir (Bursa)" → "yenişehir"
        if (s !== k) sade[s] = (s in sade && sade[s] !== a) ? null : a;
      });
    });
    var noktalar = [];
    (yerlesimler || []).forEach(function (y) {
      var a = adIx[katla(y.ad)];
      if (a && typeof y.lat === "number") noktalar.push([y.lat, y.lon, a]);
    });

    var devletOnbellek = {};
    function devlet(id) {
      if (id in devletOnbellek) return devletOnbellek[id];
      var s = etiket.devlet[id], r = null;
      if (s) {
        var p = s.split("|");
        r = { cekirdek: p[0].split(" "), butun: (p[1] || p[0]).split(" ") };
      }
      return (devletOnbellek[id] = r);
    }
    function addan(ad) {
      var k = katla(ad);
      return adIx[k] || sade[k] || null;
    }
    // "Söğüt / Bilecik", "Köprühisar (Yenişehir), Bursa çevresi" → tanınan ilk parça
    function metinden(s) {
      var a = addan(s);
      if (a) return a;
      var p = String(s || "").split(/[\/,;()]|—|–| - /);
      for (var i = 0; i < p.length; i++) {
        a = addan(p[i].replace(/\s+(çevresi|yakını|yakınları|önü|önleri|açıkları)\s*$/i, ""));
        if (a) return a;
      }
      return null;
    }
    function koordinattan(k) {
      if (!k || typeof k[0] !== "number") return null;
      var en = null, uz = Infinity, c = Math.cos(k[0] * Math.PI / 180);
      for (var i = 0; i < noktalar.length; i++) {
        var dy = noktalar[i][0] - k[0], dx = (noktalar[i][1] - k[1]) * c, u = dx * dx + dy * dy;
        if (u < uz) { uz = u; en = noktalar[i][2]; }
      }
      return uz <= 36 ? en : null;                   // ~6° ötesi: okyanus ortası, etiketlenmez
    }
    function dizi(x) { return x == null ? [] : Array.isArray(x) ? x : [x]; }

    // Dönüş: { a: [atom…], yol: "yer" | "taraf" | "devlet" | null }
    // Sıra: maddenin YERİ → taraf devletlerin çekirdeği → maddeyi taşıyan devletin çekirdeği.
    function maddeAtomlari(m, sahipId) {
      var set = {};
      function ekle(a) { if (a) set[a] = true; }
      if (m.yer_kon) ekle(koordinattan(m.yer_kon));
      dizi(m.yer_id).forEach(function (x) { ekle(addan(x)); });
      dizi(m.odak_yer).forEach(function (x) { ekle(addan(x)); });
      if (!Object.keys(set).length && typeof m.yer === "string") ekle(metinden(m.yer));
      if (Object.keys(set).length) return { a: Object.keys(set), yol: "yer" };
      var ids = dizi(m.odak_kimlik).concat(dizi(m.taraflar), dizi(m.devletler), dizi(m.devlet));
      ids.forEach(function (id) {
        var d = typeof id === "string" && devlet(id);
        if (d) d.cekirdek.forEach(ekle);
      });
      if (Object.keys(set).length) return { a: Object.keys(set), yol: "taraf" };
      // Osmanlı listesindeki DIŞ madde Osmanlı toprağına etiketlenmez: yeri bilinmiyorsa belirsizdir.
      var s = sahipId && !(sahipId === "osmanli" && m.kapsam === "dis") && devlet(sahipId);
      if (s) return { a: s.cekirdek.slice(), yol: "devlet" };
      return { a: [], yol: null };
    }

    return { maddeAtomlari: maddeAtomlari, devlet: devlet, addan: addan };
  }

  var api = { kur: kur };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else kok.BolgeKron = api;
})(typeof window !== "undefined" ? window : this);
