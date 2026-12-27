// GEZGİNİN GÖZÜ (Emre, 27 Aralık 2026: "gezerken haritaya da bakmalı ve haritadaki değişimi görmeli").
// kronoatlas.com sekmesinde tarayıcının JS aracıyla bir kez çalıştırılır; sonra her madde için:
//     await geziBak("1657-08-25", "Bozcaada")            başlığın bir parçası maddeyi seçer (aynı günde birden çoksa)
//     await geziBak("1657-08-25", null, [26.05, 39.83])  odağı elle ver (madde konumsuzsa)
// BİR GÜN ÖNCE ile O GÜN arasında, maddenin kendi odağında 15×11 noktada kimin rengi olduğunu karşılaştırır.
// Döner: degisim ("önce > sonra": nokta sayısı) · bos (karada boyasız) · sahipler. Yalnız okur; siteyi değiştirmez.
// Bu SAYIM hüküm değildir: ardından ekran görüntüsü alınıp GÖZLE bakılır (etiket, sembol, sınır hizası, leke).
window.geziBak = async function (t, parca, nokta) {
  var bekle = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  var durul = function () {
    return new Promise(function (r) {
      var bitti = false, son = function () { if (!bitti) { bitti = true; r(); } };
      setTimeout(son, 9000);
      setTimeout(function () { harita.once("idle", son); harita.triggerRepaint(); }, 300);
    });
  };
  var m = nokta ? null : olaylar.filter(function (o) { return o.t === t && (!parca || (o.b_tr || o.b).indexOf(parca) >= 0); })[0];
  if (!nokta && !m) return { hata: "madde yok: " + t + " " + (parca || "") };
  if (m) { olayaGit(m, true, true); await bekle(800); }
  var g = gunIdx(t), kn = nokta ? { lon: nokta[0], lat: nokta[1] } : olayKonumu(m), ku = nokta ? null : maddeOdakKutusu(m);
  // Site tarih değişince kamerayı kendisi oynatır: kamera her günde YENİDEN maddenin odağına konur.
  var git = async function (gun) {
    tarihAyarla(gun); await bekle(900); harita.stop();
    if (ku) harita.fitBounds([[ku.kutu[0], ku.kutu[1]], [ku.kutu[2], ku.kutu[3]]], { duration: 0, padding: 40 });
    else if (kn) harita.jumpTo({ center: [kn.lon, kn.lat], zoom: 7 });
    await durul();
  };
  // Osmanlı ve tâbileri ayrı katmandadır; en üstteki dolgu o noktanın rengidir. kiyi-su = deniz.
  var KATMAN = { "osmanli-dolgu": "OSMANLI", "vassal-dolgu": "tâbi", "himaye-dolgu": "himaye", "isgal-dolgu": "işgal",
    "devlet-dolgu": "", "dolgu-b-alan": "", "kiyi-su": "deniz" };
  var liste = Object.keys(KATMAN).filter(function (k) { return harita.getLayer(k); });
  var oku = function () {
    var c = harita.getCanvas(), W = c.clientWidth, H = c.clientHeight, s = [];
    for (var i = 1; i <= 15; i++) for (var j = 1; j <= 11; j++) {
      var f = harita.queryRenderedFeatures([W * i / 16, H * j / 12], { layers: liste })[0];
      if (!f) { s.push("boş"); continue; }
      // Boşluk dolgusu (dolgu-b-alan) devlet kimliğini `kim` alanında taşır; o katmanda `id` yoktur.
      var p = f.properties, ad = p.ad || p.id || p.kim || p.kid || p.v || "", kat = KATMAN[f.layer.id];
      s.push(kat ? kat + (ad && kat !== "deniz" && kat !== "OSMANLI" ? ":" + ad : "") : ad || "?");
    }
    return s;
  };
  await git(g - 1); var once = oku();
  await git(g); var sonra = oku();
  var fark = {}, simdi = {};
  sonra.forEach(function (x, k) {
    simdi[x] = (simdi[x] || 0) + 1;
    if (x !== once[k]) { var a = once[k] + " > " + x; fark[a] = (fark[a] || 0) + 1; }
  });
  return { gun: t, madde: m ? (m.b_tr || m.b).slice(0, 60) : null, odak: nokta ? "elle" : ku ? "kutu" : kn ? "nokta" : "YOK",
    zoom: +harita.getZoom().toFixed(1), degisim: fark, bos: simdi["boş"] || 0, sahipler: simdi };
};
"geziBak hazır";
