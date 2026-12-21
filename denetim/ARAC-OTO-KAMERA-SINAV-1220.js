// OTO-KAMERA-1220 sınavı — js/oto_kamera.js karar kuralı, yapay gövdelerle (harita verisi gerekmez).
// Koşum: node denetim/ARAC-OTO-KAMERA-SINAV-1220.js   (çıkış 0 geçti · 1 düştü)
"use strict";
var path = require("path");
var OZ = require(path.join(__dirname, "..", "js", "odak_zoom.js"));
globalThis.ODAK_ZOOM = globalThis.ODAK_ZOOM || OZ;
var OK = require(path.join(__dirname, "..", "js", "oto_kamera.js"));
var dusen = 0, gecen = 0;
function sina(ad, kosul, ek) {
  if (kosul) { gecen++; return; }
  dusen++; console.log("DÜŞTÜ: " + ad + (ek ? " — " + JSON.stringify(ek) : ""));
}
function kare(x0, y0, x1, y1) { return [[[x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]]]; }
function govde() { return ODAK_ZOOM.odakGovdeHazirla([].slice.call(arguments)); }
function k(g) { var s = { W: 1020, H: 800, tabanKm: 400 }; for (var a in g) s[a] = g[a]; return OK.karar(s); }
// Olayın ekrandaki yeri, dönen kameradan bağımsız hesapla (merkez + zoom → piksel oranı).
function ekranda(r, p, W, H) {
  function m(lo, la) { var s = Math.sin(la * Math.PI / 180); return [(lo + 180) / 360, 0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)]; }
  var S = 512 * Math.pow(2, r.zoom), c = m(r.center[0], r.center[1]), q = m(p[0], p[1]);
  return [(q[0] - c[0]) * S / W + 0.5, (q[1] - c[1]) * S / H + 0.5];
}
function yakin(a, b, e) { return Math.abs(a - b) < (e || 0.005); }

var G = govde(kare(20, 36, 40, 46)), BAS = [29, 41], r, e;
r = k({ govde: G, baskent: BAS, olay: BAS });
sina("başkent: merkez, ortada", r.kademe === "merkez" && yakin(r.x, 0.5) && yakin(r.y, 0.5), r);
r = k({ govde: G, baskent: BAS, olay: [20.2, 41] });
sina("batı sınırı: solda 1/3", r.kademe === "sinir" && r.yon === "B" && yakin(r.x, 1 / 3), r);
sina("sınır genişliği 1800'ü aşmaz", r.km <= 1800, r);
e = ekranda(r, [20.2, 41], 1020, 800);
sina("kamera olayı gerçekten o noktaya koyuyor", yakin(e[0], r.x) && yakin(e[1], r.y), e);
r = k({ govde: G, baskent: BAS, olay: [39.8, 41] });
sina("doğu sınırı: sağda 2/3", r.yon === "D" && yakin(r.x, 2 / 3), r);
r = k({ govde: G, baskent: BAS, olay: [20.2, 45.8] });
sina("kuzeybatı: sol-üst", r.yon === "KB" && r.x < 0.4 && r.y < 0.4, r);
r = k({ govde: G, baskent: BAS, olay: [39.8, 41], ayar: { sinirUst: 1000 } });
sina("rötuş: sınır üst genişliği ayardan", r.km === 1000, r);
r = k({ govde: G, baskent: BAS, olay: [39.8, 41], ayar: { sinirKenar: 0.2 } });
sina("rötuş: kenar uzaklığı ayardan", yakin(r.x, 0.8), r);
r = k({ govde: G, baskent: BAS, olay: [2.35, 48.86] });
e = ekranda(r, [20, 46], 1020, 800);
sina("sınır ötesi: gövdenin yakın köşesi karede", r.kademe === "otesi" && e[0] < 1 && e[1] < 1 && r.x < 0.3, { r: r, e: e });
["dikey", "yatay"].forEach(function (t) {
  var W = t === "dikey" ? 375 : 812, H = t === "dikey" ? 640 : 340;
  var q = k({ govde: G, baskent: BAS, olay: [2.35, 48.86], W: W, H: H, telefon: true }), c = ekranda(q, [20, 46], W, H);
  sina("sınır ötesi telefonda (" + t + ")", q.ekran === t && q.kademe === "otesi" && c[0] < 1 && c[1] < 1, { q: q, c: c });
});
r = k({ govde: G, baskent: BAS, olay: [-77, 38.9] });
sina("çok uzak: olay tek başına", r.kademe === "uzak" && yakin(r.x, 0.5), r);
r = k({ govde: G, baskent: BAS, olay: null });
sina("genel görünüm: devlet ortada, tavanın altında", r.kademe === "genel" && r.km <= 4500, r);
r = k({ govde: govde(kare(20, 43, 22, 45)), baskent: [20.5, 44.8], olay: [21.9, 43.1] });
sina("küçük devlet: 600 km'yi aşmaz", r.kademe === "sinir" && r.km <= 600, r);
r = k({ govde: govde(kare(20, 43, 20.6, 43.5)), baskent: null, olay: [20.5, 43.1] });
sina("çok küçük devlet: yaklaşır", r.km < 600 && r.km >= 250, r);
var IMP = govde(kare(-9, 36, 3, 43), kare(-105, 15, -90, 30));
r = k({ govde: IMP, baskent: [-3.7, 40.4], olay: [2.5, 42.5] });
sina("sömürge, anakaradaki referansı bozmaz", r.kademe === "sinir" && r.x > 0.5, r);
r = k({ govde: IMP, baskent: [-3.7, 40.4], olay: [-97, 22] });
sina("olay sömürgede: sömürge çevresine bakar", r.kademe === "merkez", r);
r = k({ govde: G, baskent: BAS, olay: [20.2, 41], sabitKm: 750 });
sina("zoom elle: genişlik kullanıcının", r.km === 750 && yakin(r.x, 1 / 3), r);
r = k({ govde: G, baskent: BAS, olay: [20.2, 41], kutu: [10, 35, 22, 47] });
e = [ekranda(r, [10, 47], 1020, 800), ekranda(r, [22, 35], 1020, 800)];
sina("çok yerli olay: kutu karede", e[0][0] >= 0 && e[0][1] >= 0 && e[1][0] <= 1 && e[1][1] <= 1, e);
r = k({ govde: null, olay: [10, 50], tabanKm: 300 });
sina("gövde yok: olay ortada, tür genişliği", r.kademe === "uzak" && r.km === 300, r);
sina("ne gövde ne olay: karar yok", k({ govde: null, olay: null }) === null);
console.log(gecen + " geçti, " + dusen + " düştü");
process.exit(dusen ? 1 : 0);
