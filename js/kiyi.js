// KIYI-1227 — dolgular deniz ve göl kıyısına otursun (Emre, 27 Aralık 2026)
//
// ÖLÇÜLDÜ: motorun kıyısı Natural Earth 10m'dir; gerçek kıyıdan (OSM) tipik 0,4-1 km,
// yer yer 1-4 km sapar. Kusurun kaynağı kıyı VERİSİDİR, sadeleştirme değil. Esri altlığı da
// ~1 km güneye kayıktır. Koşu istemeyen çare, üç parça (veri: data/kiyi/k_*.js,
// üretici: arac/kiyi_uret.py):
//   ① KAYDIRMA — dolgu kaynaklarına yazılan geometride kıyı noktaları denize doğru taşınır ki
//      renk gerçek kıyıya YETSİN. Yalnız haritaya giden KOPYADA; havuzlar, çakışma giderme,
//      d_katman ve etiketler özgün geometriyi okumaya devam eder.
//   ② SU MASKESİ — taşan renk ve sınır çizgileri gerçek kıyıda kesilir (deniz + büyük göller).
//   ③ KIYI ÇİZGİSİ + altta kara renkli dar bant (Esri'nin kayık kıyısı görünmesin).
// Hücre 30°×24°; yalnız bakılan hücreler ve yalnız z ≥ 4,4'te iner (altında sapma < 0,5 px;
// Esri'nin derinlik tonlu denizi de orada korunur). Hücre inmezse harita eskisi gibi çizilir.
// Kapatma: ?kiyi=yok · ölçüm: ?kiyi=maske (kaydırmasız)
(function () {
"use strict";
if (/[?&]kiyi=yok(&|$)/.test(location.search) || !window.maplibregl || !maplibregl.GeoJSONSource) return;

var ESIK_ZOOM = 4.4, HX = 30, HY = 24, Y0 = -60, NX = 12, NY = 6;
var DUNYA = 1 << 19;                       // ızgara: dünya çevresi / 2^19 (kiyi_uret.py IZGARA)
var ESRI_DENIZ = "#7bb6dd";                // Esri karosunun z ≥ 6 denizi (ölçüldü: 121-123,182-183,220-222)
var KAYNAKLAR = {};
["devlet", "devlet-kenar", "osmanli", "osmanli-kenar", "imparatorluk", "imparatorluk-kenar",
 "vassal", "vassal-ic", "himaye", "dolgu", "devir", "isgal", "isyan", "bolge", "bolge-parlama",
 "hukuki-sinir-dolgu", "antlasma-fark", "guven-orta", "guven-dusuk"].forEach(function (k) { KAYNAKLAR[k] = 1; });

var KAYDIRSIZ = /[?&]kiyi=maske(&|$)/.test(location.search), sureMs = 0;
var tablo = new Map(), surum = 0;          // nokta anahtarı → [boylam, enlem]
var onbellek = new WeakMap();              // halka dizisi → { s: surum, r: kaydırılmış halka }
var kenarBellek = new WeakMap(), KENAR = /-kenar$/;
var yazilan = {};                          // kaynak adı → { k: kaynak, v: özgün veri }
var hucre = {};                            // ad → "iniyor" | { su, hat }

function anahtar(x, y) { return (Math.round(x * 1000) + 180000) * 180001 + Math.round(y * 1000) + 90000; }

// ── ① kaydırma ────────────────────────────────────────────────────────
function halkaKaydir(r) {
  var o = onbellek.get(r);
  if (o && o.s === surum) return o.r;
  var y = r;
  for (var i = 0; i < r.length; i++) {
    var n = tablo.get(anahtar(r[i][0], r[i][1]));
    if (n) { if (y === r) y = r.slice(); y[i] = n; }
  }
  onbellek.set(r, { s: surum, r: y });
  return y;
}
function derinlikte(c, d) { return d ? c.map(function (x) { return derinlikte(x, d - 1); }) : halkaKaydir(c); }
var DERINLIK = { LineString: 0, Polygon: 1, MultiLineString: 1, MultiPolygon: 2 };
function geoKaydirDolgu(g) {
  if (!g || !g.coordinates || DERINLIK[g.type] === undefined) return g;
  return { type: g.type, coordinates: derinlikte(g.coordinates, DERINLIK[g.type]) };
}
// Çizgi kaynaklarında (`*-kenar`) kıyı kenarı atılır: yakında kıyıyı ③ çizer, eski kaba hat
// kıyıda koyu kırıntı bırakır. Uzakta (z < eşik) ③ yoktur ⇒ kıyı kenarı geri gelir.
var yakin = false;
function kiyida(p) { return tablo.has(anahtar(p[0], p[1])); }
function kenarCizgi(g) {
  if (!yakin || !g || (g.type !== "Polygon" && g.type !== "MultiPolygon")) return geoKaydirDolgu(g);
  var out = [];
  (g.type === "Polygon" ? [g.coordinates] : g.coordinates).forEach(function (p) {
    p.forEach(function (r) {
      var o = kenarBellek.get(r);
      if (!o || o.s !== surum) {
        var y = halkaKaydir(r), parca = [], c = [y[0]], a = kiyida(r[0]);
        for (var i = 1; i < r.length; i++) {
          var b = kiyida(r[i]);
          if (a && b) { if (c.length > 1) parca.push(c); c = []; }
          c.push(y[i]); a = b;
        }
        if (c.length > 1) parca.push(c);
        kenarBellek.set(r, o = { s: surum, r: parca });
      }
      for (var j = 0; j < o.r.length; j++) out.push(o.r[j]);
    });
  });
  return { type: "MultiLineString", coordinates: out };
}
function veriKaydir(v, kenarMi) {
  if (!v || !tablo.size) return v;
  var geoKaydir = kenarMi ? kenarCizgi : geoKaydirDolgu;
  if (v.type === "Feature") return Object.assign({}, v, { geometry: geoKaydir(v.geometry) });
  if (v.type !== "FeatureCollection") return v;
  return Object.assign({}, v, { features: v.features.map(function (f) {
    return Object.assign({}, f, { geometry: geoKaydir(f.geometry) });
  }) });
}
// Prototipte: app.js'in `kenarBagla` sarmalayıcısı özgün veriyi görür, kopya en son adımda çıkar.
var asil = maplibregl.GeoJSONSource.prototype.setData;
maplibregl.GeoJSONSource.prototype.setData = function (v) {
  if (KAYNAKLAR[this.id] !== 1 || typeof v === "string") return asil.apply(this, arguments);
  yazilan[this.id] = { k: this, v: v, s: surum };
  var a = [].slice.call(arguments);
  a[0] = veriKaydir(v, KENAR.test(this.id));
  return asil.apply(this, a);
};
function yenidenYaz(yalnizKenar) {
  for (var id in yazilan) {
    if (yalnizKenar === true && !KENAR.test(id)) continue;
    var y = yazilan[id];
    if (yalnizKenar !== true && y.s === surum) continue;            // bu tabloyla zaten yazıldı
    y.s = surum;
    if (harita.getSource(id) === y.k) asil.call(y.k, veriKaydir(y.v, KENAR.test(id)));
  }
}

// ── hücre çözme ───────────────────────────────────────────────────────
function okuyucu(b64) {
  var s = atob(b64), i = 0;
  return function () {
    var z = 0, k = 0, c;
    do { c = s.charCodeAt(i++); z |= (c & 127) << k; k += 7; } while (c & 128);
    return (z & 1) ? -((z + 1) >>> 1) : (z >>> 1);
  };
}
function lonlat(x, y) {
  return [x / DUNYA * 360, Math.atan(Math.sinh(2 * Math.PI * y / DUNYA)) * 180 / Math.PI];
}
function coz(ham) {
  var v = okuyucu(ham.su), K = ham.kutu, su = [], hat = [];
  for (var p = v(); p > 0; p--) {
    var hs = [];
    for (var h = v(); h > 0; h--) {
      var x = 0, y = 0, r = [], cizgi = [], oncekiK = 0;
      for (var n = v(); n > 0; n--) {
        x += v(); y += v();
        var c = lonlat(x, y);
        // hücre kenarı boyunca giden kesim kıyı değildir: çizgiye girmez
        var k = (x <= K[0] ? 1 : 0) | (y <= K[1] ? 2 : 0) | (x >= K[2] ? 4 : 0) | (y >= K[3] ? 8 : 0);
        if (k & oncekiK) { if (cizgi.length > 1) hat.push(cizgi); cizgi = []; }
        r.push(c); cizgi.push(c); oncekiK = k;
      }
      if (cizgi.length > 1) hat.push(cizgi);
      hs.push(r);
    }
    su.push(hs);
  }
  if (KAYDIRSIZ) return { su: su, hat: hat };
  v = okuyucu(ham.kay);
  var px = 0, py = 0;
  for (var t = v(); t > 0; t--) {
    px += v(); py += v();
    var dx = v(), dy = v();
    tablo.set((px + 180000) * 180001 + py + 90000, [(px + dx) / 1000, (py + dy) / 1000]);
  }
  return { su: su, hat: hat };
}

// ── ② ③ katmanlar ────────────────────────────────────────────────────
var KATMAN = ["kiyi-bant", "kiyi-su", "kiyi-hat"];
var BOS = { type: "FeatureCollection", features: [] };
function katmanKur() {
  if (harita.getLayer("kiyi-su")) return true;
  if (!harita.getLayer("devlet-dolgu") || !harita.getLayer("koridor-yol-kasa")) return false;
  // KARO-0101: tolerance 0 ŞART. Karo sadeleştirmesi sık kıyıda halkaları kendiyle kestiriyor, üçgenleme
  // şaşıyor ve maske o karoda KARAYI da deniz boyuyordu (Newfoundland 5/10/10). Ölçüldü, kusurlu karo
  // 0,3 → 0: z4 14 → 3 · z5 18 → 0 · z6 3 → 2.
  harita.addSource("kiyi-su", { type: "geojson", maxzoom: 9, buffer: 8, tolerance: 0, data: BOS });
  harita.addSource("kiyi-hat", { type: "geojson", maxzoom: 9, buffer: 24, tolerance: 0.3, data: BOS,
    attribution: ["©", "OpenStreetMap", "ODbL"].join(" ") });      // lisans şartı; özel ad, çevrilmez
  // Bütün dolguların ALTINDA: Esri kıyısı ile gerçek kıyı arasındaki şerit kara rengi olur.
  // #539: Esri'nin denizi karaya Urla'da 3,9 km'ye kadar taşıyor (Bodrum/Fethiye 1,5) ve yarı
  // saydam dolguyla mor leke oluyordu. Yarı genişlik z8'de 18 px (38° enlemde 4,3 km; son 4 px
  // yumuşak geçiş). Bedeli: bu kıyı şeridinde kabartma görünmez. 36/2 < buffer 24 kalmalı.
  harita.addLayer({ id: "kiyi-bant", type: "line", source: "kiyi-hat", minzoom: ESIK_ZOOM,
    layout: { "line-join": "round" },
    paint: { "line-color": "#e9e7c8",
             "line-width": ["interpolate", ["exponential", 2], ["zoom"], 4, 2, 8, 36],
             "line-blur": ["interpolate", ["exponential", 2], ["zoom"], 4, 0, 8, 4] } }, "devlet-dolgu");
  // Dolgu, sınır, tarama katmanlarının ÜSTÜNDE; yol, sefer, etiket katmanlarının altında.
  harita.addLayer({ id: "kiyi-su", type: "fill", source: "kiyi-su", minzoom: ESIK_ZOOM,
    paint: { "fill-color": ESRI_DENIZ, "fill-antialias": false } }, "koridor-yol-kasa");
  harita.addLayer({ id: "kiyi-hat", type: "line", source: "kiyi-hat", minzoom: ESIK_ZOOM,
    layout: { "line-join": "round" },
    paint: { "line-color": "#3f5f73", "line-opacity": 0.9,
             "line-width": ["interpolate", ["linear"], ["zoom"], 4.4, 0.5, 8, 1.2] } }, "koridor-yol-kasa");
  renkUygula();
  return true;
}
// Altlık seçicisi: Esri dışındaki kiplerde deniz `zemin`in rengidir, kara `g-kara`nın.
function renkUygula() {
  if (!harita.getLayer("kiyi-su")) return;
  var kip = typeof ALTLIK_KIP === "undefined" ? "esri" : ALTLIK_KIP;
  harita.setPaintProperty("kiyi-su", "fill-color", kip === "esri" ? ESRI_DENIZ : SU_RENGI);
  harita.setPaintProperty("kiyi-bant", "line-color", kip === "esri" ? "#e9e7c8" : "#e8dfc8");
  harita.setLayoutProperty("kiyi-bant", "visibility", kip === "yok" ? "none" : "visible");
}

// ── yükleme ───────────────────────────────────────────────────────────
var bekleyen = 0, yeniVar = false;
function gorunenler() {
  var b = harita.getBounds(), ad = {}, i, j;
  var i0 = Math.floor((b.getWest() + 180) / HX), i1 = Math.floor((b.getEast() + 180) / HX);
  var j0 = Math.max(0, Math.floor((b.getSouth() - Y0) / HY)), j1 = Math.min(NY - 1, Math.floor((b.getNorth() - Y0) / HY));
  for (i = i0; i <= i1 && i < i0 + NX; i++) for (j = j0; j <= j1; j++) ad["k_" + ((i % NX + NX) % NX) + "_" + j] = 1;
  return Object.keys(ad);
}
function bak() {
  var y = harita.getZoom() >= ESIK_ZOOM;
  if (y !== yakin) { yakin = y; if (tablo.size) yenidenYaz(true); }
  if (!y) return;
  gorunenler().forEach(function (ad) {
    if (hucre[ad]) return;
    hucre[ad] = "iniyor"; bekleyen++;
    var s = document.createElement("script");
    s.src = "data/kiyi/" + ad + ".js" + (window.SURUM ? "?v=" + window.SURUM : "");
    s.onload = function () {
      s.remove();
      try { hucre[ad] = coz(window.__KIYI[ad]); surum++; yeniVar = true; }
      catch (e) { console.error("KIYI: " + ad + " çözülemedi", e); }
      if (window.__KIYI) delete window.__KIYI[ad];
      indi();
    };
    s.onerror = function () { s.remove(); delete hucre[ad]; console.warn("KIYI: " + ad + " inmedi"); indi(); };
    document.head.appendChild(s);
  });
}
function indi() { if (--bekleyen === 0 && yeniVar) uygula(); }     // aynı bakışın hücreleri tek seferde
function uygula() {
  if (!katmanKur()) { setTimeout(uygula, window.ACILIS_BEKLE ? 30 : 300); return; }
  var t0 = performance.now();
  yeniVar = false;
  var su = [], hat = [];
  for (var ad in hucre) {
    if (!hucre[ad].su) continue;
    su.push({ type: "Feature", properties: {}, geometry: { type: "MultiPolygon", coordinates: hucre[ad].su } });
    hat.push({ type: "Feature", properties: {}, geometry: { type: "MultiLineString", coordinates: hucre[ad].hat } });
  }
  harita.getSource("kiyi-su").setData({ type: "FeatureCollection", features: su });
  harita.getSource("kiyi-hat").setData({ type: "FeatureCollection", features: hat });
  yenidenYaz();
  sureMs = Math.round(performance.now() - t0);
}

window.kiyiKur = function () {                                     // app.js, harita kurulunca çağırır
  harita.on("moveend", bak);
  if (window.ACILIS_BEKLE) bak();                                  // ACILIS-TAM-3112: ilk bakışın hücresi haritayla birlikte insin
  harita.on("load", function () {
    (window.requestIdleCallback || function (f) { setTimeout(f, 200); })(bak);
  });
};
window.kiyiRenk = renkUygula;                                      // app.js altlikKip çağırır
window.kiyiDurum = function () {                                   // ölçüm kapısı (konsol)
  return { bekleyen: bekleyen > 0 || yeniVar, hucre: Object.keys(hucre), kaydirma: tablo.size, surum: surum, sureMs: sureMs, katman: KATMAN };
};
})();
