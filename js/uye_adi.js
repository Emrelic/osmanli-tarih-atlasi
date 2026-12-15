// ÜYE ADI ÖNERİSİ — anlamlı tarihî ad sözlüğü (15 Aralık 2026, Emre).
// Otomatik "uye_xxxxxxxx" adı yerine "Bizans Surları", "Şahi Topu" gibi tarih temalı öneri üretir.
// KURAL: kişi adı, diktatör, siyasi parti, kutsal şahsiyet, soykırım/ırkçılık çağrışımlı ya da
// hakaret olabilecek sözcük YOKTUR; yalnız yer, sıfat, nesne ve kurum sözcükleri vardır.
// Yeni sözcük eklerken bu kuralı koru. Görünen ad herkese açıktır (gizlilik sayfasında yazılı).
// window.UYE_ADI.oner(dil) → { goruntu: "Bizans Surları", kadi: "BizansSurlari" }
(function () {
  "use strict";
  var TR = {
    on: ["İstanbullu", "Edirneli", "Bursalı", "Konyalı", "Kayserili", "Selanikli", "Bağdatlı", "Şamlı", "Kahireli",
      "Venedikli", "Kandiyeli", "Trabzonlu", "Erzurumlu", "Saraybosnalı", "Belgratlı", "Budinli", "Mekkeli", "Halepli",
      "Bizans", "Selçuklu", "Osmanlı", "Roma", "Anadolu", "Rumeli", "Karadeniz", "Akdeniz", "Boğaziçi", "Haliç",
      "Altın", "Gümüş", "Gizemli", "Yiğit", "Bilge", "Kadim", "Sessiz", "Gezgin", "Şahi", "Hümayun", "Ulu", "Yeşil",
      "Doğulu", "Batılı", "Kuzeyli", "Güneyli", "Cesur", "Asi", "Sevdalı", "Meraklı"],
    son: ["Surları", "Topu", "Kervanı", "Kalesi", "Köprüsü", "Çınarı", "Fermanı", "Tuğrası", "Sancağı", "Pusulası",
      "Haritası", "Divanı", "Medresesi", "Hanı", "Kervansarayı", "Limanı", "Feneri", "Yelkenlisi", "Tarihçisi",
      "Haritacısı", "Gezgini", "Kâtibi", "Çınar", "Minaresi", "Kubbesi", "Çarşısı", "Bedesteni", "Sarayı", "Kulesi",
      "Kitabı", "Mühürü", "Defteri", "Takvimi", "Atlası", "Yolcusu", "Bahçesi", "Çeşmesi", "Hamamı"],
    tam: ["Cihannüma", "Kuvayımilliye", "Kervansaray", "Altınboynuz", "Kapalıçarşı", "Sultanahmet", "Ayasofya",
      "Topkapı", "Rumelihisarı", "Malazgirt", "Miryokefalon", "Sakarya", "Dumlupınar", "Kalem", "Pergel", "Usturlap"]
  };
  var EN = {
    on: ["Golden", "Silent", "Wandering", "Ancient", "Imperial", "Sunlit", "Northern", "Southern", "Eastern", "Western",
      "Byzantine", "Venetian", "Persian", "Anatolian", "Roman", "Silk", "Curious", "Brave", "Wise", "Hidden", "Green",
      "Crimson", "Marble", "Cedar", "Amber", "Stone", "Distant", "Lantern"],
    son: ["Compass", "Caravan", "Lighthouse", "Bridge", "Astrolabe", "Scribe", "Bazaar", "Citadel", "Cartographer",
      "Chronicler", "Harbor", "Mosaic", "Walls", "Cannon", "Scroll", "Atlas", "Minaret", "Dome", "Fountain", "Garden",
      "Gate", "Tower", "Voyager", "Archive", "Almanac", "Banner", "Ledger", "Orchard"],
    tam: ["Cartographer", "Chronicler", "Wayfarer", "Astrolabe", "Silkroad", "Lighthouse", "Citadel", "Compass"]
  };
  // Yasak sözcük kök listesi: öneri ve (isteğe bağlı) kullanıcı adı denetiminde. Küçük harf, harf-aksan sadeleştirilmiş.
  var YASAK = ["hitler", "stalin", "mussolini", "franco", "pinochet", "saddam", "pol pot", "polpot", "nazi", "faşist",
    "fasist", "soykirim", "soykırım", "irkci", "ırkçı", "kafir", "gavur", "allah", "muhammed", "isa", "meryem", "tanri",
    "tanrı", "god", "jesus", "buddha", "akp", "chp", "mhp", "hdp", "dem parti", "pkk", "isid", "isis", "terror", "terör",
    "orospu", "siktir", "amk", "salak", "aptal", "gerizekali", "geri zekalı", "idiot", "fuck", "shit", "bitch", "nigger"];

  var DONUSUM = { "ç": "c", "ğ": "g", "ı": "i", "ö": "o", "ş": "s", "ü": "u", "â": "a", "î": "i", "û": "u",
    "Ç": "C", "Ğ": "G", "İ": "I", "I": "I", "Ö": "O", "Ş": "S", "Ü": "U", "Â": "A", "Î": "I", "Û": "U" };
  function ascii(s) { return String(s).replace(/[^\u0000-\u007f]/g, function (c) { return DONUSUM[c] || ""; }); }
  // "Ali Yılmaz" → "Ali_Yilmaz" (3-30 karakter; yalnız harf/rakam/_/.)
  function slug(s) {
    var t = ascii(s).trim().replace(/[\s\-]+/g, "_").replace(/[^A-Za-z0-9_.]/g, "").replace(/^_+|_+$/g, "");
    return t.slice(0, 30);
  }
  function yasakliMi(s) {
    var k = ascii(String(s).toLowerCase());
    var kelimeler = k.split(/[^a-z0-9]+/);
    for (var i = 0; i < YASAK.length; i++) {
      var y = ascii(YASAK[i].toLowerCase());
      if (y.length <= 4) { if (kelimeler.indexOf(y) !== -1) return true; }   // kısa kök: yalnız tam sözcük ("isa" ≠ "Hisarı")
      else if (k.indexOf(y) !== -1) return true;
    }
    return false;
  }
  function sec(d) { return d[Math.floor(Math.random() * d.length)]; }
  function oner(dil) {
    var S = (dil || "tr").slice(0, 2) === "en" ? EN : TR;
    for (var n = 0; n < 20; n++) {
      var g;
      if (Math.random() < 0.15) g = sec(S.tam); else g = sec(S.on) + " " + sec(S.son);
      var k = slug(g);
      if (k.length >= 3 && k.length <= 30 && !yasakliMi(g)) return { goruntu: g, kadi: k };
    }
    return { goruntu: "Gezgin", kadi: "Gezgin" + (100 + Math.floor(Math.random() * 900)) };
  }
  window.UYE_ADI = { oner: oner, slug: slug, yasakliMi: yasakliMi, ascii: ascii };
})();
