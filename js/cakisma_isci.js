// ÇAKIŞMA İŞÇİSİ — `js/app.js` `cakismaGider`in Web Worker kopyası.
// 🔴 26 Ekim 2026, Emre: "tarihe git ... epey uzun sürüyor ilgili tarihe gitmesi."
// ÖLÇÜLDÜ (yayındaki site, Chrome, 1453-05-29 · 1520-09-30): `devletGuncelle`
// 5,5 sn ana iş parçacığını kilitliyor; bunun 5,5 sn'si `cakismaGider` —
// o gün ilk kez görülen 603 gövde çifti için polygon-clipping `intersection`
// (4,2 sn) + 178 `difference` (1,4 sn). Önbellek çift anahtarlı olduğu için
// aynı güne İKİNCİ gidiş 60 ms; ama her yeni gün (tarihe git, uzak sıçrama,
// çubuğu sürükleme) bedeli baştan ödüyordu.
// ⇒ Hesap buraya taşındı: harita gövdeleri HEMEN (çakışması giderilmemiş)
//   çizer, sonuç gelince aynı gün hâlâ ekrandaysa düzeltilmiş hâli yazar.
// ⚠️ Algoritma `cakismaGider` ile BİREBİR aynıdır (sıra, anahtar, küçük gövde
//    kalır kuralı) — biri değişirse öteki de değişir.
importScripts("https://cdn.jsdelivr.net/npm/polygon-clipping@0.15.7/dist/polygon-clipping.umd.min.js");

var pc = self.polygonClipping;
var ONBELLEK = {};

function bbox(c) {
  var b = [1e9, 1e9, -1e9, -1e9];
  c.forEach(function (p) { (p && p[0] || []).forEach(function (k) {   // DENETIM-1111: boş poligon ([]) gövdeyi düşürmesin
    if (k[0] < b[0]) b[0] = k[0]; if (k[1] < b[1]) b[1] = k[1];
    if (k[0] > b[2]) b[2] = k[0]; if (k[1] > b[3]) b[3] = k[1];
  }); });
  return b;
}
function alanHesap(c) {
  var a = 0;
  c.forEach(function (p) { p.forEach(function (r, k) {
    var s = 0;
    for (var i = 0; i < r.length - 1; i++) s += r[i][0] * r[i + 1][1] - r[i + 1][0] * r[i][1];
    a += (k ? -1 : 1) * Math.abs(s) / 2;
  }); });
  return a;
}

// Girdi: g = [{id, c}] (c: MultiPolygon koordinatı ya da null). Çıktı: d =
// {indeks: yeni koordinat} — yalnız DEĞİŞEN gövdeler (boş dizi = gövde düştü).
self.onmessage = function (e) {
  try { self.postMessage({ is: e.data.is, d: coz(e.data.g) }); }
  catch (er) { self.postMessage({ is: e.data.is, hata: String(er) }); }
};
// Kesişim yalnız VAR MI diye sorulur (sonucu kullanılmaz) ⇒ kutusu ötekinin hiçbir poligonuna
// değmeyen poligon girmez, cevap aynıdır. YASLAMA-HIZ-3012: çiftlerin çoğu komşu iki büyük
// gövdedir ve kesişmez; süre bütün dünyadaki adaların taranmasına gidiyordu.
var KUTU = new WeakMap();
function polKutu(p) { var k = KUTU.get(p); if (!k) KUTU.set(p, k = bbox([p])); return k; }
function deger(a, b) { return a[2] >= b[0] && b[2] >= a[0] && a[3] >= b[1] && b[3] >= a[1]; }
function kesisim(k, kk, b, bk) {
  k = k.filter(function (p) { return deger(polKutu(p), bk); });
  b = b.filter(function (p) { var q = polKutu(p); return deger(q, kk) && k.some(function (r) { return deger(polKutu(r), q); }); });
  k = k.filter(function (p) { var q = polKutu(p); return b.some(function (r) { return deger(polKutu(r), q); }); });
  // Her gövdenin ötekinin kutusu dışındaki zinciri kısaltılır (HIZ2-0101): ortak alan iki kutunun
  // kesişimindedir, orada bütün kenarlar aynen durur ⇒ "var mı" cevabı değişmez.
  var o = [Math.max(kk[0], bk[0]), Math.max(kk[1], bk[1]), Math.min(kk[2], bk[2]), Math.min(kk[3], bk[3])];
  k = yerel(k, o); b = yerel(b, o);
  return k.length && b.length ? pc.intersection(k, b) : null;
}
// d_katman.js `_dYerel` ile aynı yöntem: kutunun aynı yanında art arda duran köşelerin yalnız ilki ve sonuncusu kalır.
function yerel(mp, kt) {
  var pay = 0.01, a = kt[0] - pay, b = kt[1] - pay, c = kt[2] + pay, d = kt[3] + pay, out = [];
  function yan(k) { return (k[0] < a ? 1 : k[0] > c ? 2 : 0) | (k[1] < b ? 4 : k[1] > d ? 8 : 0); }
  function kis(r) {
    var n = r.length, y = [r[0]], i = 0;
    if (n < 60) return r;
    while (i < n - 1) {
      var ort = yan(r[i]) & yan(r[i + 1]), j = i + 1;
      while (ort && j < n - 1 && (ort & yan(r[j + 1]))) ort &= yan(r[++j]);
      y.push(r[j]); i = j;
    }
    return y;
  }
  mp.forEach(function (p) {
    var q = [];
    for (var ri = 0; ri < p.length; ri++) {
      var r = kis(p[ri]);
      if (r.length >= 4) q.push(r); else if (!ri) return;      // dış halka kutuya hiç değmiyor
    }
    if (q.length) out.push(q);
  });
  return out;
}
function coz(g) {
  var c = g.map(function (x) { return x.c; });
  var bs = c.map(function (k) { return k ? bbox(k) : null; });
  var alan = c.map(function (k, i) { return bs[i] ? alanHesap(k) : 0; });
  var d = {};
  for (var i = 0; i < g.length; i++) {
    if (!bs[i]) continue;
    for (var j = i + 1; j < g.length; j++) {
      if (!bs[i]) break;                  // i'nin kendisi bu turda tamamen düştü
      if (!bs[j] || g[i].id === g[j].id) continue;
      var a = bs[i], b = bs[j];
      if (a[2] < b[0] || b[2] < a[0] || a[3] < b[1] || b[3] < a[1]) continue;
      var kucuk = alan[i] <= alan[j] ? i : j, buyuk = kucuk === i ? j : i;
      var anahtar = g[kucuk].id + "@" + alan[kucuk].toFixed(5) + "|" +
                    g[buyuk].id + "@" + alan[buyuk].toFixed(5);
      var k = ONBELLEK[anahtar];
      if (k === undefined) {
        try {
          var kes = kesisim(c[kucuk], bs[kucuk], c[buyuk], bs[buyuk]);
          k = (kes && kes.length) ? pc.difference(c[buyuk], c[kucuk]) : null;
        } catch (er) { k = null; }
        ONBELLEK[anahtar] = k;
      }
      if (k) {
        c[buyuk] = k; d[buyuk] = k;
        bs[buyuk] = k.length ? bbox(k) : null;
        alan[buyuk] = bs[buyuk] ? alanHesap(k) : 0;
      }
    }
  }
  return d;
}
