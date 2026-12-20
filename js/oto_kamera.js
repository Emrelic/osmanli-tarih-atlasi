// OTO-KAMERA-1220 — uçuşta odak + zoom'a atlasın karar vermesi (saf mantık katmanı)
//
// Emre (20 Aralık 2026): olay devletin hangi yanındaysa ekranın o yanına otursun, devletin gövdesi
// karşı tarafı doldursun; zoom devletin büyüklüğüne göre ayarlansın. Varsayılan OTOMATİK, değerler
// ✈ Uçuş ayarları'ndan rötuşlanabilir.
//
// ⚠️ DOM'A DOKUNMAZ (js/odak_zoom.js, js/kamera_km.js ile aynı ilke): node'da sınanır
// (denetim/ARAC-OTO-KAMERA-SINAV-1220.js). Haritaya bağlantı app.js'te (`otoKamera*`).
//
// KURAL
//   referans = başkent ile gövdenin alan merkezinin ortası (başkent bilinmiyorsa yalnız merkez).
//     Yalnız merkez yetmez: Osmanlı'nınki 1600'de Kuzey Afrika yüzünden Akdeniz'e düşüyor.
//   r = gövdeyle eş alanlı dairenin yarıçapı (km) · rho = olay–referans uzaklığı / r
//   kademe   merkez  başkente < 40 km ya da rho < 0,35      olay tam ortada
//            ara     gövde içinde, rho < 1                  ortadan yarım kayma
//            sinir   rho >= 1 ya da gövdenin hemen dışı     1/3 çizgisi
//            otesi   gövdenin 150 km'den dışında            kenardan 1/4; görüş gövdeye uzaklığın 3 katı
//            uzak    devlet izin verilen genişliğe sığmıyor  olay tek başına, ortada
//            genel   olayın yeri yok                        devlet ortada
//   Kayma yönü = referanstan olaya doğru. Devletin ekran payı 1/8'in altındaysa zoom düzeltilir
//   (Emre, 16 Ekim 2026 kuralı — js/odak_zoom.js).
(function () {
"use strict";

var VARSAYILAN = {
  baskentPay: 0.5,      // referansta başkentin ağırlığı
  merkezEsik: 0.35, araEsik: 1.0, baskentKm: 40, otesiKm: 150,
  altKm: 600,           // hiçbir kare (küçük devlet dışında) bundan dar değil
  merkezUst: 1200,      // merkez olayında en çok görüş genişliği
  sinirUst: 1800,       // sınır ve ara olaylarında en çok (Emre, 20 Aralık 2026)
  otesiUst: 4500,       // sınır ötesi ve genel görünümde en çok
  sinirKenar: 1 / 3,    // sınır olayının kenardan uzaklığı (ekranın oranı)
  merkezKat: 1.1, araKat: 1.1, sinirKat: 1.5, otesiKat: 3, genelKat: 4.5,
  kumeKm: 2500,         // başkentten bu kadar uzaktaki parçalar (sömürgeler) gövdeye katılmaz
  payEsik: 1 / 8, enDarKm: 250
};
// Ekran türü: kayma katsayıları, genişlik katsayısı, olayın "orta" sayıldığı nokta.
// Dikey telefonda alt kısım alt yazınındır, o yüzden orta %40'tadır.
var EKRAN = {
  masa:  { kx: 1,    ky: 1,    kat: 1,    cx: 0.5, cy: 0.5 },
  dikey: { kx: 0.8,  ky: 0.75, kat: 0.75, cx: 0.5, cy: 0.40 },
  yatay: { kx: 1.15, ky: 0.6,  kat: 1.15, cx: 0.5, cy: 0.46 }
};
var CEVRE_KM = 40075.017, RAD = Math.PI / 180;

function merk(lon, lat) {
  var s = Math.sin(Math.max(-85, Math.min(85, lat)) * RAD);
  return [(lon + 180) / 360, 0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)];
}
function ters(x, y) {
  var n = Math.PI * (1 - 2 * y);
  return [x * 360 - 180, Math.atan(0.5 * (Math.exp(n) - Math.exp(-n))) / RAD];
}
function km(a, b) {
  var dLa = (b[1] - a[1]) * RAD, dLo = (b[0] - a[0]) * RAD;
  var h = Math.pow(Math.sin(dLa / 2), 2) +
          Math.cos(a[1] * RAD) * Math.cos(b[1] * RAD) * Math.pow(Math.sin(dLo / 2), 2);
  return 12742 * Math.asin(Math.min(1, Math.sqrt(h)));
}
function sikistir(v, a, b) { return Math.max(a, Math.min(b, v)); }
function ekranTuru(W, H, telefon) { return !telefon ? "masa" : (H >= W ? "dikey" : "yatay"); }

// Halkanın alanı (km²) ve merkezi — birim Mercator'dan, enlem düzeltmesiyle.
function halkaOlc(r) {
  var a = 0, cx = 0, cy = 0, ox = r[0][0], oy = r[0][1];
  for (var i = 0, n = r.length, j = n - 1; i < n; j = i++) {
    var x0 = r[j][0] - ox, y0 = r[j][1] - oy, x1 = r[i][0] - ox, y1 = r[i][1] - oy;
    var c = x0 * y1 - x1 * y0;
    a += c; cx += (x0 + x1) * c; cy += (y0 + y1) * c;
  }
  if (!a) return null;
  var mx = ox + cx / (3 * a), my = oy + cy / (3 * a);
  var k = CEVRE_KM * Math.cos(ters(mx, my)[1] * RAD);
  return { alan: Math.abs(a / 2) * k * k, m: [mx, my] };
}
function halkaIcinde(r, p) {
  var ic = false;
  for (var i = 0, n = r.length, j = n - 1; i < n; j = i++) {
    if ((r[i][1] > p[1]) !== (r[j][1] > p[1]) &&
        p[0] < (r[j][0] - r[i][0]) * (p[1] - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) ic = !ic;
  }
  return ic;
}
function kutuUzakKm(k, p) {                    // birim Mercator kutusuna uzaklık
  var q = [sikistir(p[0], k[0], k[2]), sikistir(p[1], k[1], k[3])];
  return km(ters(p[0], p[1]), ters(q[0], q[1]));
}
function polIcinde(hs, p) {
  var k = hs[0].k;
  if (p[0] < k[0] || p[0] > k[2] || p[1] < k[1] || p[1] > k[3] || !halkaIcinde(hs[0].r, p)) return false;
  for (var i = 1; i < hs.length; i++) if (hs[i].delik && halkaIcinde(hs[i].r, p)) return false;
  return true;
}
function govdeIcinde(g, lonlat) {
  if (!g || !lonlat) return false;
  var p = merk(lonlat[0], lonlat[1]);
  for (var i = 0; i < g.pol.length; i++) if (polIcinde(g.pol[i], p)) return true;
  return false;
}
// Gövdenin en yakın kenarı: { km, p:[birim x,y] }
function enYakin(pol, p) {
  var en = Infinity, ep = null;
  for (var a = 0; a < pol.length; a++) {
    var r = pol[a][0].r;
    for (var i = 0, n = r.length, j = n - 1; i < n; j = i++) {
      var ax = r[j][0], ay = r[j][1], bx = r[i][0] - ax, by = r[i][1] - ay, L = bx * bx + by * by;
      var t = L ? sikistir(((p[0] - ax) * bx + (p[1] - ay) * by) / L, 0, 1) : 0;
      var qx = ax + t * bx, qy = ay + t * by, d = (p[0] - qx) * (p[0] - qx) + (p[1] - qy) * (p[1] - qy);
      if (d < en) { en = d; ep = [qx, qy]; }
    }
  }
  return ep ? { km: km(ters(p[0], p[1]), ters(ep[0], ep[1])), p: ep } : { km: Infinity, p: null };
}
// Devletin anakarası: başkentin (yoksa olayın, o da yoksa en büyük parçanın) çevresindeki parçalar.
// Olay bir sömürgedeyse küme o sömürgenin çevresidir ve başkent hesaba girmez.
function anakara(g, baskent, olay, P) {
  var cipa = baskent ? merk(baskent[0], baskent[1]) : null, kullan = !!baskent;
  function kume(c) { return g.pol.filter(function (hs) { return kutuUzakKm(hs[0].k, c) <= P.kumeKm; }); }
  var L = cipa ? kume(cipa) : [];
  if (olay) {
    var po = merk(olay[0], olay[1]);
    var ev = g.pol.filter(function (hs) { return polIcinde(hs, po); })[0];
    if (!cipa || !L.length || (ev && L.indexOf(ev) < 0)) { L = kume(po); kullan = kullan && !ev; }
  }
  if (!L.length) {
    var b = g.pol.slice().sort(function (x, y) { return y[0].alan - x[0].alan; })[0];
    L = kume([(b[0].k[0] + b[0].k[2]) / 2, (b[0].k[1] + b[0].k[3]) / 2]);
  }
  var A = 0, sx = 0, sy = 0;
  L.forEach(function (hs) {
    hs.forEach(function (h) {
      var o = halkaOlc(h.r); if (!o) return;
      var s = h.delik ? -1 : 1;
      A += s * o.alan; sx += s * o.alan * o.m[0]; sy += s * o.alan * o.m[1];
    });
  });
  if (!(A > 0)) return null;
  return { pol: L, alan: A, r: Math.sqrt(A / Math.PI), merkez: [sx / A, sy / A], baskent: kullan ? cipa : null };
}

// Merkez ve ara olaylarında genişlik: ülke sığıyorsa BÜTÜNÜ görünsün (çapın 1,2 katı); sığmayan büyük
// devlette gövde yarıçapına doğru yumuşakça iner (sıçrama olmasın diye).
function icGenislik(r, kat, ust) {
  var butun = r * 2.4;
  return Math.max(r * kat, butun <= ust ? butun : ust - (butun - ust) * 0.45);
}
function zoomKm(w, lat, W) {                   // kmDanZoom (app.js) ile aynı formül, 512 px fayans
  return sikistir(Math.log(78271.51696 * Math.cos(lat * RAD) * W / (w * 1000)) / Math.LN2, 0.5, 18);
}
var YON = ["D", "KD", "K", "KB", "B", "GB", "G", "GD"];

// g: { govde, baskent, olay, kutu, tabanKm, W, H, telefon, ayar, kaydir, sabitKm }
//   govde    ODAK_ZOOM.odakGovdeHazirla çıktısı ya da null
//   olay     [lon,lat] ya da null (genel görünüm)
//   kutu     [x0,y0,x1,y1] derece — birden çok yerde geçen olay; görüş kutuyu da kapsar
//   sabitKm  zoom elle: genişlik budur, yalnız yerleşim hesaplanır
function karar(g) {
  var P = {}, a;
  for (a in VARSAYILAN) P[a] = VARSAYILAN[a];
  if (g.ayar) for (a in g.ayar) if (isFinite(g.ayar[a])) P[a] = +g.ayar[a];
  var tur = ekranTuru(g.W, g.H, g.telefon), E = EKRAN[tur];
  var taban = g.tabanKm || 400, olay = g.olay || null;
  var G = g.govde ? anakara(g.govde, g.baskent || null, olay, P) : null;
  if (!G && !olay) return null;
  var ref = null;
  if (G) ref = G.baskent
    ? [G.baskent[0] * P.baskentPay + G.merkez[0] * (1 - P.baskentPay),
       G.baskent[1] * P.baskentPay + G.merkez[1] * (1 - P.baskentPay)]
    : G.merkez;
  var m = olay ? merk(olay[0], olay[1]) : ref;
  var kademe, w, s = 0, ux = 0, uy = 0, rho = null, dis = 0, kat = E.kat, yakin = null;
  // Kayma payları tek ayardan türer: sınır olayı kenardan `sinirKenar`da, ara yarısı, ötesi 1,5 katı.
  var kayma = sikistir(0.5 - P.sinirKenar, 0, 0.45);
  if (!olay) {
    kademe = "genel"; w = Math.min(P.otesiUst, Math.max(P.altKm, G.r * P.genelKat));
  } else if (!G) {
    kademe = "uzak"; w = taban;
  } else {
    var rl = ters(ref[0], ref[1]);
    rho = km(olay, rl) / G.r;
    var dx = m[0] - ref[0], dy = m[1] - ref[1], L = Math.sqrt(dx * dx + dy * dy) || 1;
    ux = dx / L; uy = dy / L;
    var icte = G.pol.some(function (hs) { return polIcinde(hs, m); });
    if (!icte) { yakin = enYakin(G.pol, m); dis = yakin.km; }
    var bk = G.baskent ? km(olay, ters(G.baskent[0], G.baskent[1])) : Infinity;
    if (dis > P.otesiKm && bk >= P.baskentKm) {
      kademe = "otesi"; s = Math.min(0.4, kayma * 1.5); w = Math.min(P.otesiUst, dis * P.otesiKat);
      if (tur === "dikey") kat = 1.15;         // dar ekranda devlet kareden düşmesin
    } else if (bk < P.baskentKm || rho < P.merkezEsik) {
      kademe = "merkez"; w = Math.min(P.merkezUst, icGenislik(G.r, P.merkezKat, P.merkezUst));
    } else if (rho < P.araEsik) {
      kademe = "ara"; s = kayma / 2; w = Math.min(P.sinirUst, icGenislik(G.r, P.araKat, P.merkezUst));
    } else {
      kademe = "sinir"; s = kayma; w = Math.min(P.sinirUst, G.r * P.sinirKat);
    }
    // Maddenin türünden gelen genişlik de kullanıcının üst sınırını aşamaz.
    w = Math.max(P.altKm, Math.min(taban, kademe === "otesi" ? P.otesiUst : P.sinirUst), w);
  }
  w *= kat;
  function kl(v) { return sikistir(v * 1.4, -1, 1); }
  var x = E.cx + kl(ux) * s * E.kx, y = E.cy + kl(uy) * s * E.ky;
  var lat = olay ? olay[1] : ters(ref[0], ref[1])[1];

  if (kademe === "otesi") {
    // Gövdenin en yakın kenarı (bir miktar içiyle) karede kalmalı; kalamıyorsa olay tek başına.
    var bx = yakin.p[0] - m[0], by = yakin.p[1] - m[1];
    var birimKm = CEVRE_KM * Math.cos(lat * RAD);
    var gx = Math.abs(bx) * birimKm * 1.35 / (bx < 0 ? x : 1 - x);
    var gy = Math.abs(by) * birimKm * 1.35 / ((by < 0 ? y : 1 - y) * g.H / g.W);
    var gerek = Math.max(gx, gy);
    if (gerek > P.otesiUst * kat) { kademe = "uzak"; w = Math.max(P.altKm, taban) * E.kat; x = E.cx; y = E.cy; }
    else w = Math.max(w, gerek);
  }
  if (g.kutu) {                                // çok yerli olay: bütün yerler sığsın
    var k0 = merk(g.kutu[0], g.kutu[3]), k1 = merk(g.kutu[2], g.kutu[1]), bk2 = CEVRE_KM * Math.cos(lat * RAD);
    var kw = function (d, pay2) { return d > 0 ? d * bk2 * 1.15 / pay2 : 0; }, ho = g.H / g.W;
    w = Math.max(w, kw(m[0] - k0[0], x), kw(k1[0] - m[0], 1 - x), kw(m[1] - k0[1], y * ho), kw(k1[1] - m[1], (1 - y) * ho));
  }
  function kur(gen) {
    var z = zoomKm(gen, lat, g.W), S = 512 * Math.pow(2, z);
    return { z: z, cx: m[0] - (x - 0.5) * g.W / S, cy: m[1] - (y - 0.5) * g.H / S };
  }
  var OZ = (typeof window !== "undefined" ? window : globalThis).ODAK_ZOOM;
  function payi(gen) { var q = kur(gen); return OZ.odakPay(g.govde, q.cx, q.cy, q.z, g.W, g.H); }
  var pay = null;
  if (g.sabitKm) w = g.sabitKm;
  else {
    if (OZ && G && kademe !== "otesi" && kademe !== "uzak" && kademe !== "genel" && !g.kutu) {
      // 1/8 kuralı: küçük devlette yaklaş, büyük devlette (üst sınırı aşmadan) uzaklaş.
      var ust = (kademe === "merkez" ? P.merkezUst : P.sinirUst) * E.kat, kucuk = G.r * 4 < w, yon = kucuk ? 1 / 1.15 : 1.15;
      pay = payi(w);
      for (var i = 0; i < 12 && pay < P.payEsik; i++) {
        var w2 = w * yon;
        if (w2 < Math.max(P.enDarKm, kucuk ? Math.min(taban, P.altKm) * 0.6 : 0) || w2 > Math.max(ust, w)) break;
        var p2 = payi(w2);
        if (p2 <= pay) break;
        w = w2; pay = p2;
      }
    }
    if (g.kaydir) w *= Math.pow(1.6, sikistir(+g.kaydir, -3, 3));
  }
  var c = kur(w);
  if (OZ && G) pay = payi(w);
  return { center: ters(c.cx, sikistir(c.cy, 0.001, 0.999)), zoom: c.z, km: Math.round(w), kademe: kademe,
           yon: s ? YON[Math.round(Math.atan2(-uy, ux) / (Math.PI / 4) + 8) % 8] : "",
           x: x, y: y, rho: rho, dis: Math.round(dis), pay: pay, ekran: tur,
           govdeKm: G ? Math.round(G.r) : null };
}

var _K = (typeof window !== "undefined") ? window : globalThis;
_K.OTO_KAMERA = { karar: karar, VARSAYILAN: VARSAYILAN, EKRAN: EKRAN, ekranTuru: ekranTuru,
                  govdeIcinde: govdeIcinde };
if (typeof module !== "undefined") module.exports = _K.OTO_KAMERA;
})();
