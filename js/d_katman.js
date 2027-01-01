// ============================================================================
// D KATMANI — 1923'ten geriye sarılan sınırların KOORDİNATLA belirlenmiş hattı.
//
// 16 Eylül 2026 akşamı Emre A-D dört kademeyi A-F ALTI KADEMEYE genişletti
// (oturumlar/GORUNUM-ABCD-0916.md en üst bölüm, BAĞLAYICI):
//   A  sürtünmeli yürüyüş · B  A'nın dolgulu hâli · C  belgeli KABA sınır
//   D  FİİLÎ kesin sınır (koordinatı belli, hukuken geçersiz — işgal/ateşkes hattı)
//   E  HUKUKÎ kesin sınır (barış antlaşması/protokol)  — ESKİ "D" = BU
//   F  E + uluslararası tanınma (Milletler Cemiyeti/büyük devletler)
// İki görünüm: HUKUKÎ = F>E>C (D hiç gösterilmez) · FİİLÎ = D>F>E>C.
// Program: oturumlar/GERIYE-SARMA-0916.md, D-KATMAN satırı.
//
// GEÇİŞ DÖNEMİ: bölge oturumları henüz `sinif` alanını yazmadı (yalnız eski
// `kategori`: D|C|fiili|D-YOK var, hepsi node'da doğrulandı — 16 Eylül 19:40
// itibarıyla 5 dosya, 159 kayıt, `sinif` alanı SIFIR). `_dEtkinSinif` bu
// yüzden `kategori`den GERİ DÜŞÜYOR (eşleme aşağıda, GORUNUM-ABCD'nin kendi
// tablosu): D→E · fiili→D · C→C · D-YOK→YOK. Bir kayıt `sinif` yazınca o
// alan `kategori`nin ÖNÜNE geçer, kod değişmeden.
//
// D_SINIRLAR AİLESİ — oturumlar/GERIYE-SARMA-0916.md §1 Kadro:
//   window.D_SINIRLAR               data/d_sinirlar.js              (D1-TURKIYE)
//   window.D_SINIRLAR_KOMSU         data/d_sinirlar_komsu.js        (D2-KOMSU)
//   window.D_SINIRLAR_AVRUPA_BATI   data/d_sinirlar_avrupa_bati.js  (D3-AVRUPA-BATI)
//   window.D_SINIRLAR_AVRUPA_ORTA   data/d_sinirlar_avrupa_orta.js  (D3-AVRUPA-ORTA)
//   window.D_SINIRLAR_ORTADOGU      data/d_sinirlar_ortadogu.js     (D4-ORTADOGU)
//   window.D_SINIRLAR_AFRIKA        data/d_sinirlar_afrika.js       (D4-AFRIKA)
//   window.D_SINIRLAR_ASYA          data/d_sinirlar_asya.js         (D5-ASYA)
//   window.D_SINIRLAR_AMERIKA       data/d_sinirlar_amerika.js      (D5-AMERIKA)
//   window.D_SINIRLAR_OKYANUSYA     data/d_sinirlar_okyanusya.js    (D5-OKYANUSYA)
// Hepsi Array.isArray ile güvenli kontrol edilir; dosya yoksa sessizce atlanır.
//
// index.html/app.js'e DOKUNULMADI (CLAUDE.md §7 — o dosyalar ARAYÜZ'ün).
// İki entegrasyon noktası kendi içinde çözüldü (bkz. denetim/D-KATMAN-0916.md §2):
//   ① katman kurulumu — kendi `harita.on("load", ...)` dinleyicisi.
//   ② canlı güncelleme — app.js'in global `guncelle()`u monkey-patch ile sarılıyor.
// Görünüm anahtarı (HUKUKÎ/FİİLÎ) de kendi MapLibre `addControl`ıyla kendi
// ekliyor — app.js/index.html'e satır eklemek GEREKMEDİ.
// 🔴 BU SON CÜMLE 21 EYLÜL 2026'DA DEĞİŞTİ — DALGA-0074/H-0003 (UI-BUTON-0074).
// `addControl(..., "top-right")` haritanın sağ üst köşesini `#harita-ust-sag`
// ile PAYLAŞIYORDU ve ölçüldü (1440×900): kesişim 68×24 = 1632 px²,
// "D: Hukukî" düğmesinin %75'i örtülü, MERKEZİNDEN TIKLANAMIYOR
// (`elementFromPoint` → `#btn-panel`, z-index 9 > 2). Emre: "haritadan
// butonlar alanına kaldırılsın. zaten üstüste binmiş yapı var."
// ⇒ Anahtar artık `index.html`teki `#d-gorunum-grup` yuvasına kuruluyor.
// index.html'e eklenen TEK satır o boş `<div>`tür; `_dGorunum`,
// `_dAktifKayitlar`, `_dSinirGuncelle` ve düğme gövdesi AYNEN duruyor
// (D045: var olan mekanizma, ikinci bir anahtar açılmadı).
// index.html'e TEK gereken satır: bu dosyanın <script> etiketi, js/app.js'ten
// SONRA (+ data/d_sinirlar*.js dosyalarının kendi <script> etiketleri —
// henüz index.html'e hiçbiri bağlı değil, tahtadan istendi).
// ============================================================================
"use strict";

// ---- SINIF STİLİ / ÖNCELİK ------------------------------------------------
var D_SINIF_ONCELIK_HUKUKI = { F: 3, E: 2, C: 1 };            // D burada YOK
var D_SINIF_ONCELIK_FIILI = { D: 4, F: 3, E: 2, C: 1 };
var D_HAT_RENK = "#0a2f5c";
// 🆕 DALGA-0055 §A madde 2 (1.MURAT) — Osmanlı vasalının sınır çizgisi "açık
// kırmızı" olsun, iç dolgu DEĞİŞMEZ. Renk app.js'in KENDİ vasal-şerit rengiyle
// AYNI (`himaye-serit-ic`, app.js:1508: "line-color": "#d4707d") — yeni bir
// ton İCAT EDİLMEDİ, var olan görsel dille eşleşti. İç dolgu zaten bu dosyada
// HİÇ çizilmiyor (D-KATMAN yalnız çizgi çizer, §9 — GORUNUM-ABCD tasarımı),
// yani "iç dolgu değişmez" şartı otomatik sağlanıyor.
// 🆕 DALGA-0064 H-0007 (1.MURAT, 17 Eylül) — SABİT ÜÇLÜ LİSTE GENEL KURALA
// GENİŞLETİLDİ: "yerleşim `v:` statüsü vassal olan BÜTÜN devletler." Statik
// bir "vasal" bayrağı devletler.js'te yok (yalnız `tur:"prenslik"` gibi
// POLİTİK TÜR var, D188 "kümeyi bilmeden hüküm verme" uyarısı buradaydı) —
// ama tâbilik zaten `window.YERLESIMLER`de ZAMAN PENCERELİ olarak duruyor
// (`y.v[].kid` + `f`/`t`), C katmanının `sahipAnahtari`/`sahipIlgiliMi`
// fonksiyonlarının (js/suzgec.js) OKUDUĞU AYNI alan. Kendi ayrıştırıcımızı
// YAZMADIK (D023): `kid` alanı zaten devletler.js'in gerçek `id:`si, ek bir
// ad eşleme/normalleştirme GEREKMİYOR — `y.v[].k` (kid'siz serbest metin)
// kasten ATLANIYOR, çünkü o kayıtların zaten bir devletler.js kimliği yok,
// D_SINIRLAR'ın `taraflar[]`i İSE her zaman gerçek künye id'si taşıyor.
var D_VASAL_RENK = "#d4707d";
// GÜN başına DEĞİL, YERLEŞİM sayısı değişmedikçe BİR KEZ kurulur (3800+
// kayıt × her ekran güncellemesi yerine tek seferlik ön-hesap).
var _dVasalPencereOnbellek = null, _dVasalPencereSayisi = -1;
function _dVasalPencereIndeksi() {
  var Y = window.YERLESIMLER || [];
  if (_dVasalPencereOnbellek && _dVasalPencereSayisi === Y.length) return _dVasalPencereOnbellek;
  var ix = {};
  Y.forEach(function (y) {
    (y.v || []).forEach(function (p) {
      if (!p.kid) return;   // kid'siz kayıt — devletler.js kimliği yok, eşleşecek taraf id'si de yok
      (ix[p.kid] = ix[p.kid] || []).push(p);
    });
  });
  _dVasalPencereOnbellek = ix;
  _dVasalPencereSayisi = Y.length;
  return ix;
}
function _dVasalMi(tarafId, gun) {
  var pencereler = _dVasalPencereIndeksi()[tarafId];
  if (!pencereler) return false;
  for (var i = 0; i < pencereler.length; i++) {
    var p = pencereler[i], f = gunIdx(p.f);
    if (gun < f) continue;
    if (p.t != null && gun >= gunIdx(p.t)) continue;   // D061/D195: açık uç BİTİŞE kadar
    return true;
  }
  return false;
}
function _dCizgiRengi(kayit, gun) {
  var tf = kayit.taraflar || [];
  for (var i = 0; i < tf.length; i++) if (_dVasalMi(tf[i], gun)) return D_VASAL_RENK;
  return D_HAT_RENK;
}

// 🆕 YARIM-YARIM ÇİZGİ — Emre, 24 Eylül 2026: "çizginin yarısı bir ülkenin
// renginin bir tık koyu rengi, diğer yanı diğer ülkenin renginin bir tık koyu
// rengi olacak." Hat iki yarım şeritle çizilir (line-offset ∓, _dKatmaniKur);
// her yarım, o YANDAKİ devletin haritadaki dolgu renginin %25 koyusudur.
// Yan `sol_taraf` beyanından okunur (MapLibre: pozitif offset = hat yönünün
// SAĞI). Beyan gövdelerle ÇELİŞİRSE (hattın solundaki örnek noktalar çoğunlukla
// öbür devletin gövdesinde) renkler takas edilir; ölçülemezse beyana güvenilir.
// Taraf rengi bulunamazsa o yarım eski lacivert (D_HAT_RENK) kalır — uydurma yok.
var D_YARIM_KOYU = 0.25;
function _dTarafRengi(id, gun) {
  if (!id) return null;
  if (id === "osmanli") return "#8e0b22";
  if (_dVasalMi(id, gun)) return D_VASAL_RENK;           // Osmanlı tâbii — açık kırmızı dil
  var kunye = (window.DEVLETLER || []).find(function (x) { return x.id === id; });
  var hk = (kunye && kunye.harita) || id;
  // `harita:` anahtarı her zaman çizilen kimlik DEĞİL (macaristan-naiplik →
  // "macaristan" ama devletler2 gövdeyi künye id'siyle çiziyor — İsviçre-AT-HU
  // oturumu 1923-09-01'de ölçtü, M-5056) ⇒ önce harita anahtarı, sonra id.
  var d2 = (typeof devletler2 !== "undefined" ? devletler2 : []);
  var DR = (typeof _DEVLET_RENK !== "undefined") ? _DEVLET_RENK : {};
  var adaylar = hk === id ? [id] : [hk, id];
  // İkisi de devletler2'de AYRI renkle olabilir (1923-09-01 ölçüldü: macaristan
  // #20d880 · macaristan-naiplik #d23024) ⇒ önce O GÜN gövdesi çizilen aday.
  for (var k = 0; k < adaylar.length; k++) {
    var sk = d2.find(function (x) { return x.id === adaylar[k]; });
    if (sk && sk.renk && (sk.dnm || []).some(function (p) { return aktifAralik(p.fi, p.ti, gun); })) return sk.renk;
  }
  for (var i = 0; i < adaylar.length; i++) {
    var s = d2.find(function (x) { return x.id === adaylar[i]; });
    if (s && s.renk) return s.renk;
  }
  for (var j = 0; j < adaylar.length; j++) if (DR[adaylar[j]]) return DR[adaylar[j]];
  return null;
}
function _dKoyu(r) { return r ? (typeof koyuTon === "function" ? koyuTon(r, D_YARIM_KOYU) : r) : D_HAT_RENK; }
function _dNoktaPolide(x, y, poli) {       // poli: polygon-clipping MultiPolygon
  for (var p = 0; p < poli.length; p++) {
    var ic = false;
    for (var r = 0; r < poli[p].length; r++) {
      var h = poli[p][r];
      for (var i = 0, j = h.length - 1; i < h.length; j = i++) {
        if (((h[i][1] > y) !== (h[j][1] > y)) &&
            (x < (h[j][0] - h[i][0]) * (y - h[i][1]) / (h[j][1] - h[i][1]) + h[i][0])) ic = !ic;
      }
    }
    if (ic) return true;
  }
  return false;
}
// Yön ölçümü: hattın ~15 köşesinde 4 km sola/sağa örnek nokta; sol_taraf
// gövdesi solda mı sağda mı daha çok? Sonuç kayıt+gövde anahtarıyla önbellekte.
var _dYonOnbellek = {};
var _dGovdeGun = null, _dGovdeGunMap = {};
function _dGovdeGunluk(id, gun) {
  var dn = gun + "|" + (typeof aktifDonem === "undefined" ? "?" : aktifDonem);
  if (_dGovdeGun !== dn) { _dGovdeGun = dn; _dGovdeGunMap = {}; }
  if (!(id in _dGovdeGunMap)) _dGovdeGunMap[id] = _dTarafGovdesi(id, gun);
  return _dGovdeGunMap[id];
}
function _dYonTers(k, gun) {
  var tf = k.taraflar || [], solId = k.sol_taraf;
  var sagId = tf.filter(function (x) { return x !== solId; })[0];
  if (!solId || !sagId || typeof _dTarafGovdesi !== "function") return false;
  var gs = _dGovdeGunluk(solId, gun), gr = _dGovdeGunluk(sagId, gun);
  if (!gs || !gr) return false;
  var a = k.id + "|" + gs.anahtar + "|" + gr.anahtar;
  if (a in _dYonOnbellek) return _dYonOnbellek[a];
  var h = k.hat, adim = Math.max(1, Math.floor(h.length / 15)), dogru = 0, ters = 0;
  for (var i = 0; i + 1 < h.length; i += adim) {
    var x0 = h[i][0], y0 = h[i][1], x1 = h[i + 1][0], y1 = h[i + 1][1];
    var kx = Math.cos(y0 * Math.PI / 180), dx = (x1 - x0) * kx, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy);
    if (!L) continue;
    var d = 4 / 111;                        // ~4 km (derece)
    var mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
    var lx = mx - dy / L * d / kx, ly = my + dx / L * d;   // sol normal
    var rx = mx + dy / L * d / kx, ry = my - dx / L * d;   // sağ normal
    if (_dNoktaPolide(lx, ly, gs.poli)) dogru++;
    if (_dNoktaPolide(rx, ry, gr.poli)) dogru++;
    if (_dNoktaPolide(lx, ly, gr.poli)) ters++;
    if (_dNoktaPolide(rx, ry, gs.poli)) ters++;
  }
  var sonuc = ters > dogru * 2 && ters >= 3;
  _dYonOnbellek[a] = sonuc;
  if (sonuc) console.warn("D ÇİZGİ: " + k.id + " sol_taraf beyanı gövdelerle ters (" + dogru + "/" + ters + ") — yarım renkler takas edildi");
  return sonuc;
}
function _dYarimRenkler(k, gun) {
  var tf = k.taraflar || [], solId = k.sol_taraf;
  if (!solId || tf.indexOf(solId) < 0) return { sol: D_HAT_RENK, sag: D_HAT_RENK };   // yan bilinmiyor
  var sagId = tf.filter(function (x) { return x !== solId; })[0];
  var sol = _dKoyu(_dTarafRengi(solId, gun)), sag = _dKoyu(_dTarafRengi(sagId, gun));
  var ters = false;
  try { ters = _dYonTers(k, gun); } catch (e) {}
  return ters ? { sol: sag, sag: sol } : { sol: sol, sag: sag };
}
var D_SINIF_STIL = {
  // `yarim` = iki renkli çizginin HER YARIMININ genişliği (px). Milimetrik
  // (F/E) DÜZ çizilir (Emre, 24 Eylül: belgeli koordinatlı hat = kesintisiz
  // iki renkli çizgi); kesik yalnız milimetrik OLMAYAN sınıflarda (D, C).
  F: { genislik: 4.4, yarim: 2.2, dash: null, opaklik: 1 },   // hukukî + tanınmış — en kalın, düz
  E: { genislik: 3.6, yarim: 1.8, dash: null, opaklik: 1 },   // hukukî — düz
  D: { genislik: 2.5, dash: [1, 2], opaklik: 0.75 },    // fiilî/de facto — sık kesik, soluk
  C: { genislik: 2.2, dash: [2, 2], opaklik: 0.85 }     // belge kaba — orta kesik
};
var D_SINIF_ETIKET = {
  F: "hukukî (uluslararası tanınmış)", E: "hukukî", D: "fiilî (de facto, hukuken geçersiz)", C: "belge kaba"
};

// kategori → sinif (GORUNUM-ABCD-0916.md en üst bölümün kendi eşleme tablosu).
// "D kanıtı varsa F" — F kanıtı D-KUNYE'nin tanınma tablosundan (henüz yok,
// denetim/TANINMA-1923-0916.json) gelecek; o gelene kadar eski kategori:"D"
// hep E'ye düşer (temkinli — F'yi kanıtsız iddia etmemek D107'nin kuralı).
function _dEtkinSinif(k) {
  if (k.sinif) return k.sinif;
  if (k.kategori === "D") return "E";
  if (k.kategori === "fiili") return "D";
  if (k.kategori === "C") return "C";
  return "YOK";   // "D-YOK" ya da tanınmayan/eksik kategori
}

function _dHazirMi() {
  return typeof harita !== "undefined" && harita && typeof harita.getSource === "function";
}

// ---- VERİ TOPLAMA ----------------------------------------------------------
var _D_AILELER = [
  "D_SINIRLAR", "D_SINIRLAR_KOMSU", "D_SINIRLAR_AVRUPA_BATI", "D_SINIRLAR_AVRUPA_ORTA",
  "D_SINIRLAR_ORTADOGU", "D_SINIRLAR_AFRIKA", "D_SINIRLAR_ASYA", "D_SINIRLAR_AMERIKA",
  "D_SINIRLAR_OKYANUSYA",
  // BİTİR-1923-0078 (24 Eylül 2026) — sınır kolunun dört yeni ailesi
  "D_SINIRLAR_ARABISTAN", "D_SINIRLAR_GDASYA", "D_SINIRLAR_ICASYA", "D_SINIRLAR_UZAKDOGU"
];
// 16.12.2026 — tarihli kesit dosyaları (D_SINIRLAR_1890 … _2000) index.html'de
// yüklüydü ama elle yazılan listede olmadıkları için HİÇ çizilmiyordu. Liste artık
// window'daki D_SINIRLAR* dizileriyle tamamlanır (eski aileler önce).
function _dAileAdlari(temel) {
  var ek = Object.keys(window).filter(function (ad) {
    return /^D_SINIRLAR(_|$)/.test(ad) && temel.indexOf(ad) < 0 && Array.isArray(window[ad]);
  }).sort();
  return temel.concat(ek);
}
function _dKayitlariTopla() {
  var out = [];
  _dAileAdlari(_D_AILELER).forEach(function (ad) {
    var dizi = window[ad];
    if (Array.isArray(dizi)) out = out.concat(dizi);
  });
  return out;
}
var _dIndeksOnbellek = null, _dIndeksSayisi = -1;
function _dKayitIndeksi() {
  var tum = _dKayitlariTopla();
  if (!_dIndeksOnbellek || _dIndeksSayisi !== tum.length) {
    _dIndeksOnbellek = {};
    tum.forEach(function (k) { if (k && k.id) _dIndeksOnbellek[k.id] = k; });
    _dIndeksSayisi = tum.length;
  }
  return _dIndeksOnbellek;
}

// ---- GÖRÜNÜM ANAHTARI -------------------------------------------------------
var _dGorunum = "hukuki";   // "hukuki" | "fiili"

// ============================================================================
// 🆕 MİLİMETRİK SINIR KURALLARI — Emre, 23 Eylül 2026 ("TK D tipi sınırların
// gösterimi"). Belgeye/antlaşmaya dayanan, koordinatla tartışmasız çizilmiş
// sınır = "milimetrik sınır" (şemada sinif E/F; fiilî görünümde D de).
//   ① anakronizm yok: hat yalnız kendi penceresinde; ardılı gelince silinir
//   ② yürürlük gününden ÖNCE çizilmez                 → _dAktifKayitlar (f ≤ gün < t)
//   ③ yürürlükten sonra A/B/C gösterimini EZER         → _dYaslaGuncelle (gövde düzeltmesi)
//   ④ iki devletin rengi hatta DAYANIR, öteye taşmaz   → _dYaslaGuncelle
//   ⑤ göster/gizle ayarı                               → _dGoster + "Çizgi" düğmesi
//   ⑥ hat üstüne gelince antlaşma+tarih toast'ı        → _dToast*
// ①'nin veri tarafı (ardıl kaydın `f`si = öncülün `t`si, aynı hatta iki kayıt
// aynı görünümde üst üste binmez) `denetim/ARAC-MILIMETRIK-0923.js` ile ölçülür.
// ============================================================================

// ⑤ Göster/gizle — tercih tarayıcıda saklanır (yoksa varsayılan: GÖSTER).
var _dGoster = true;
try { _dGoster = localStorage.getItem("dSinirGoster") !== "0"; } catch (e) {}

// 🆕 ⑤b İKİ RENK aç/kapa — Emre, 24 Eylül 2026: "sınır çizgisinin iki renkli
// yapısı ve ayarlardan aç kapa yapılabilmesi". KAPALIYKEN çizgi 21 Eylül'deki
// hâline BİREBİR döner: tek renk, `_dCizgiRengi` (lacivert; taraflardan biri o
// gün Osmanlı'ya tâbiyse açık kırmızı). İki yarım katman aynı rengi alınca yan
// yana tek çizgi olur — GENİŞLİK DEĞİŞMEZ (yarim × 2 = genislik), yani kapatmak
// eski görünümü taklit etmiyor, gerçekten geri veriyor.
// Ayrı anahtar: "Çizgi ✗" hattı tümden gizler, bu yalnız BOYAMA biçimini seçer;
// biri ötekini sıfırlamaz (D045 — var olan anahtara ikinci anlam yüklenmedi).
var _dIkiRenk = true;
try { _dIkiRenk = localStorage.getItem("dSinirIkiRenk") !== "0"; } catch (e) {}

// 🆕 C = KABA BELGE ⇒ TEK RENK, SİYAH — Emre, 24 Eylül 2026: "D tipi sınırlarda
// çizgimiz iki renkli oluyor. C tipi sınırlarda tek renk olsun ve bu renkte
// siyah olsun."
// Kuralın kendi mantığı var ve şemanın eski kararıyla ÖRTÜŞÜYOR: C'nin
// koordinatı kaba olduğu için renk ona DAYANDIRILMIYOR (_D_YASLA_SINIF_*
// yalnız F/E alır). — 29 Ekim 2026'dan beri C de korumalı yaslanır
// (post-it #160, _D_YASLA_SINIF_* notu); çizgi yine siyahtır. Ülke rengi taşımayan bir çizginin ülke renginde olması
// okuru yanıltırdı — siyah, "bu hat kabadır, altındaki boya buna oturmaz"
// diyen tek renktir.
// 🔴 Vasal istisnası da düşer: C hattında taraflardan biri o gün Osmanlı'ya
// tâbi olsa bile çizgi siyahtır (kural sınıfa bakar, tarafa değil).
var D_KABA_RENK = "#000000";

// ③④ YASLAMA — PİLOT: Türkiye ailesi (data/d_sinirlar.js, D1-TURKIYE) +
// komşu ailesi (data/d_sinirlar_komsu.js — Emre, 24 Eylül 2026: "Bulgaristan'ın
// 1923 sınırları D hatlarına yaslanmamış"; BG–YU/GR hatları bu ailede).
// + Avrupa aileleri (Emre, 24 Eylül 2026: "İsviçre, Avusturya, Macaristan 1923
// sınırları D hatlarına yaslanmıyor"; CH–FR/DE/IT/AT ve IT–AT batıda, AT–DE/CS/
// HU/YU ve HU–CS/YU/RO ortada).
// Öteki aileler genişletilince bu listeye eklenir; kod aileden bağımsızdır.
// 🆕 24 Eylül 2026 — BÜTÜN AİLELER AÇILDI (SINIR-DUNYA-0077). Ölçüm: 1923-09-01
// günü çizilen 197 hattın 73.645 km'sinden 54.259 km'si (%74) yaslamaya HİÇ
// girmiyordu — hat ekranda vardı, boya ona oturmuyordu. Yalnız Afrika 21.348 km,
// Amerika 20.943 km. Liste dört aileyle kalmıştı çünkü her aile ayrı gecede
// açılmıştı; kod zaten aileden bağımsız.
// ✅ PERFORMANS ÖLÇÜLDÜ (SINIR-D-AFRIKA-0077, 24 Eylül 2026, 1923-09-01, dünya
// kadrajı, önbellek soğuk): 4 aile 49,1 sn · 9 aile 56,7 sn — beş ailenin payı
// yalnız +7,5 sn; asıl yük eskiden vardı ve ana iş parçacığını TEK PARÇA donduruyordu
// (guncelle() ilk atlama 53 sn). "Aileyi çıkar" bu yüzden çare DEĞİL. Çare: hesap
// dilimli (_dYaslaPlanla, aşağıda) — sonuç birebir aynı, en uzun donma ~1,7 sn.
var _D_YASLA_AILELER = [
  "D_SINIRLAR", "D_SINIRLAR_KOMSU", "D_SINIRLAR_AVRUPA_BATI", "D_SINIRLAR_AVRUPA_ORTA",
  "D_SINIRLAR_ORTADOGU", "D_SINIRLAR_AFRIKA", "D_SINIRLAR_ASYA", "D_SINIRLAR_AMERIKA",
  "D_SINIRLAR_OKYANUSYA",
  // BİTİR-1923-0078 (24 Eylül 2026) — sınır kolunun dört yeni ailesi
  "D_SINIRLAR_ARABISTAN", "D_SINIRLAR_GDASYA", "D_SINIRLAR_ICASYA", "D_SINIRLAR_UZAKDOGU"
];
// ESKİ: Kaba belge (C) hatla gövde KESİLMEZ — C'ye koordinat kesinliği atfetmek
// olur (D-RENK-0073-YURURLUK §5.3). 29 Ekim 2026'da kaldırıldı, aşağıya bak.
// Fiilî hat yalnız fiilî görünümde keser.
// (14 Ekim 2026: hukukî görünümde D, o çiftin E/F hattı yoksa ayrıca yaslanır —
// bkz. _dHukukiDEkle; bu küme yine F/E'dir, D'yi ayrı kural ekler.)
// 🆕 29 Ekim 2026 — C DE YASLANIR (Emre, post-it #160, şık a: "eğer böyle bir
// D veya C tipi sınır var ise sınır bu çizgiye dayanmalıdır"). Yukarıdaki
// "kesilmez" kuralını iki koruma şartıyla kaldırır:
//   ① bant C'nin KENDİ kesinliğiyle sınırlı (_dKabaKm): hattın beyan ettiği hata
//      payından uzaktaki boya hattın değil gerçeğin işidir, dokunulmaz.
//   ② fiilî işgal varken yaslanmaz (_dKabaIsgal): bir tarafın yerleşimi o gün
//      hattın öbür yanında hata payından derindeyse hat yürürlükte ama haritayı
//      anlatmıyor. Vaka: 1639 Kasr-ı Şirin hattı 1728'e kadar yürürlükte, 1724'te
//      korumasız yaslama Osmanlı'nın aldığı Hoy (48 km) ve Selmâs'ı Safevî'ye
//      geri boyadı (tarayıcıda ölçüldü, 29 Ekim 2026).
//   ③ kaynaklı yerleşimi ezmez (_dTanikliParcalariAt) ve hattın ucunu dolanan
//      parçayı vermez (_dUcParcalariniAt): yalnız boş petek taşması yaslanır.
var _D_YASLA_SINIF_HUKUKI = { F: 1, E: 1, C: 1 };
var _D_YASLA_SINIF_FIILI = { D: 1, F: 1, E: 1, C: 1 };
// Kaydında `kesinlik_km` olmayan C hattının hata payı (km) — Osmanlı–İran C
// hatlarının beyan ettiği değer.
var _D_KABA_KM_VARSAYILAN = 40;
// İşgal sayılmak için en az derinlik (km): hata payı küçük beyan edilmiş nehir
// hatlarında kıyı kasabası işgal sayılmasın. Vaka 1880/1923 Tuna (BG–RO):
// Niğbolu 4 km, Calafat 2 km "öbür yanda" çıktı — hat kıyıyı birkaç km kaçırıyor.
var _D_KABA_ISGAL_EN_AZ_KM = 15;
function _dKabaKm(k) {
  return (k && k.kesinlik_km > 0) ? k.kesinlik_km : _D_KABA_KM_VARSAYILAN;
}
// Hattın şerit genişliği sınırı: E/F/D için _D_YASLA_KM; C için hata payını
// kapsayan ilk _D_SERIT_KM genişliği (40 km → 45 km'lik şerit).
function _dSeritAzamiKm(k) {
  if (_dEtkinSinif(k) !== "C") return _D_YASLA_KM;
  var kes = _dKabaKm(k);
  for (var i = 0; i < _D_SERIT_KM.length; i++) if (_D_SERIT_KM[i] >= kes) return _D_SERIT_KM[i];
  return _D_YASLA_KM;
}
// Noktanın hatta en kısa uzaklığı (km, yerel eşdikdörtgen izdüşüm) ve en yakın
// noktanın hattın UCU olup olmadığı (uç = nokta hattın yanında değil, ötesinde).
// "Uç" ölçüsü: en yakın noktanın hat boyunca uca uzaklığı, noktanın hatta
// uzaklığından kısaysa nokta hattın yanında değil ucunu dolanan bölgededir.
// Vaka: Kasr-ı Şirin hattı Ağrı'nın kuzeyinde 30 km'lik bir kıvrımla bitiyor;
// 46 km kuzeydeki Safevî Revan bu kıvrımın "Osmanlı yanı"na düşüyordu.
function _dHattaUzaklik(lon, lat, h) {
  var kx = 111.32 * Math.cos(lat * Math.PI / 180), ky = 110.57, en = Infinity, boyEn = 0, boy = 0;
  for (var i = 0; i + 1 < h.length; i++) {
    var ax = (h[i][0] - lon) * kx, ay = (h[i][1] - lat) * ky;
    var bx = (h[i + 1][0] - lon) * kx, by = (h[i + 1][1] - lat) * ky;
    var dx = bx - ax, dy = by - ay, L2 = dx * dx + dy * dy, L = Math.sqrt(L2);
    var t = L2 ? Math.max(0, Math.min(1, -(ax * dx + ay * dy) / L2)) : 0;
    var d = Math.hypot(ax + t * dx, ay + t * dy);
    if (d < en) { en = d; boyEn = boy + t * L; }
    boy += L;
  }
  return { km: en, uc: Math.min(boyEn, boy - boyEn) < en };
}
// Yerleşimin o günkü sahibi, D tarafı kimliğiyle (motorun sırası d → v → s;
// gelistirici.js yerSahibi ile aynı okuma). `d:` aktifse "osmanli", `v:` aktifse
// tâbi kid'i, yoksa `s:` döneminin devleti.
function _dYerTarafi(y, gun) {
  if (y.kur && gun < gunIdx(y.kur)) return null;
  function bak(l) {
    for (var i = 0; l && i < l.length; i++) {
      var p = l[i];
      if (p && p.f && p.t && gun >= gunIdx(p.f) && gun < gunIdx(p.t)) return p;
    }
    return null;
  }
  if (bak(y.d)) return "osmanli";
  var v = bak(y.v);
  if (v && v.kid) return v.kid;
  var s = bak(y.s);
  return s ? s.d : null;
}
// Kaba hattın yamasından UÇ bölgesindeki parçalar atılır: ağırlık merkezi hattın
// yanında değil ucunun ötesinde olan parça hattın tanıklığıyla el değiştirmez.
// Vaka: 1700'de Kasr-ı Şirin hattının Ağrı kuzeyindeki ucu, Safevî Revan–Iğdır
// ovasını Osmanlı'ya veriyordu (yerel ölçüm, 29 Ekim 2026).
function _dUcParcalariniAt(mp, h) {
  return (mp || []).filter(function (poly) {
    var r = poly[0], A = 0, cx = 0, cy = 0;
    for (var i = 0, j = r.length - 1; i < r.length; j = i++) {
      var f = r[j][0] * r[i][1] - r[i][0] * r[j][1];
      A += f; cx += (r[j][0] + r[i][0]) * f; cy += (r[j][1] + r[i][1]) * f;
    }
    if (!A) return true;
    return !_dHattaUzaklik(cx / (3 * A), cy / (3 * A), h).uc;
  });
}
// ③ Kaba hat kaynaklı yerleşimi ezmez: veren tarafın o gün sahibi olduğu
// yerleşimi İÇİNE alan parça el değiştirmez (hat ±kesinlik kabadır, yerleşimin
// sahipliği kaynaklıdır — çelişkide kaynak kazanır, Değişmez 3). Yalnız boş
// petek taşması (zikzak) hatta yaslanır. Vaka 1700: hattın 1932 değişikliğinden
// kalan Ağrı kuzeyi kıvrımı Safevî Beri'yi içeren 2001 km²'yi Osmanlı'ya
// veriyordu; Esendere (Osmanlı) parçası da Safevî'ye geçiyordu.
function _dTanikliParcalariAt(mp, verenId, gun) {
  if (!mp || !mp.length) return mp || [];
  var kt = _dKutu(mp);
  var tanik = (window.YERLESIMLER || []).filter(function (y) {
    return y.lat != null && y.lon != null && y.lon >= kt[0] && y.lon <= kt[2] &&
           y.lat >= kt[1] && y.lat <= kt[3] && _dAyniTaraf(_dYerTarafi(y, gun), verenId);
  });
  if (!tanik.length) return mp;
  return mp.filter(function (poly) {
    return !tanik.some(function (y) { return _dNoktaPolide(y.lon, y.lat, [poly]); });
  });
}
function _dAyniTaraf(a, b) {
  if (!a || !b) return false;
  if (a === b) return true;
  var D = window.DEVLETLER || [];
  var ka = D.find(function (x) { return x.id === a; }), kb = D.find(function (x) { return x.id === b; });
  var ha = (ka && ka.harita) || a, hb = (kb && kb.harita) || b;
  return ha === hb;
}
// ② İşgal ölçüsü: o gün hattın YANLIŞ yanında, hata payından derinde (ama
// _D_YASLA_KM içinde) duran taraf yerleşimleri. Yan, hattın kendi 100 km'lik
// şeridinden okunur (C'nin daralan kümesinden değil — Hoy 48 km'de, 45'in dışında).
function* _dKabaIsgalAdim(k, solId, sagId, gun) {
  var s = yield* _dSeritTekOnbellekliAdim(k, _D_YASLA_KM);
  var kes = _dKabaKm(k), h = k.hat, kt = _dKutu(s.kapsam), bulunan = [];
  (window.YERLESIMLER || []).forEach(function (y) {
    if (y.lat == null || y.lon == null) return;
    if (y.lon < kt[0] || y.lon > kt[2] || y.lat < kt[1] || y.lat > kt[3]) return;
    var t = _dYerTarafi(y, gun);
    var solun = _dAyniTaraf(t, solId), sagin = !solun && _dAyniTaraf(t, sagId);
    if (!solun && !sagin) return;
    var yanlis = solun ? s.sag : s.sol;
    if (!_dNoktaPolide(y.lon, y.lat, yanlis)) return;
    // Ucun ötesindeki yerleşim hattın tanığı değildir: hat orada bitiyor, sınır
    // başka hatla (ya da hatsız) sürüyor. Vaka: 1700'de Safevî Revan ve Iğdır,
    // Kasr-ı Şirin hattının Ağrı kuzeyindeki ucunun ötesinde "Osmanlı yanı" çıktı.
    var u = _dHattaUzaklik(y.lon, y.lat, h);
    if (!u.uc && u.km > Math.max(kes, _D_KABA_ISGAL_EN_AZ_KM)) bulunan.push((y.ad || y.id || "?") + " " + Math.round(u.km) + " km");
  });
  return bulunan;
}
// Şerit genişliği: hattın her iki yanında bu kadar km içindeki "yanlış taraf"
// boyası düzeltilir. D-RENK-0073 §4 sapmayı medyan 8–17 km, en çok 40 km
// ölçmüştü; ama TR–Suriye hattında (1923-09-01) 55–100 km'ye inen TBMM ve ~50
// km'ye çıkan Suriye parçası ÖLÇÜLDÜ ⇒ 100 km. Emniyet iki korumadadır, genişlikte
// değil: kısa hat yaslanmaz, yönü gövdelerle doğrulanmayan hat yaslanmaz.
var _D_YASLA_KM = 100;
// Bundan kısa hat yaslanmaz: dik şeridi hattın boyunu kat kat aşar, yönü
// ölçülemez. Vaka: d1923-tr-gr-2 (Sisam boğazı, 1,9 km) şeridi Kuşadası
// kıyısına uzanıyordu.
var _D_YASLA_EN_KISA_KM = 10;
// Tek yan taşmasında iki gövdenin de kendi şeridindeki en az alanı (km²).
var _D_YASLA_EN_AZ_KM2 = 50;

// ---- ÜST TİP ALT TİPİ EZER (Emre, 16.12.2026) --------------------------------
// A < B < C < D/E/F: üst tip olan yerde alttaki geçersizdir. C (kaba) hattın,
// aynı taraf çiftinin o gün geçerli D/E/F hattına D_EZME_KM'den yakın noktaları
// atılır; uzakta kalan parçalar (sınırın başka kesimi) C olarak kalır.
var D_EZME_KM = 40;
function _dNoktaHatKm(p, hat) {
  var kx = 111.32 * Math.cos(p[1] * Math.PI / 180), ky = 110.57, en = Infinity;
  for (var i = 1; i < hat.length; i++) {
    var ax = (hat[i - 1][0] - p[0]) * kx, ay = (hat[i - 1][1] - p[1]) * ky;
    var dx = (hat[i][0] - p[0]) * kx - ax, dy = (hat[i][1] - p[1]) * ky - ay;
    var u = dx || dy ? Math.max(0, Math.min(1, -(ax * dx + ay * dy) / (dx * dx + dy * dy))) : 0;
    var m = Math.hypot(ax + u * dx, ay + u * dy);
    if (m < en) en = m;
  }
  return en;
}
function _dUsttekiEzer(liste) {
  var ust = {};
  liste.forEach(function (a) {
    var c = _dTarafCiftAnahtari(a.kayit);
    if (c && a.sinif !== "C") (ust[c] = ust[c] || []).push(a.kayit.hat);
  });
  var out = [];
  liste.forEach(function (a) {
    var ustler = a.sinif === "C" && ust[_dTarafCiftAnahtari(a.kayit)];
    if (!ustler) { out.push(a); return; }
    var parcalar = [], parca = [], atilan = 0;
    a.kayit.hat.forEach(function (p) {
      if (ustler.some(function (h) { return _dNoktaHatKm(p, h) <= D_EZME_KM; })) {
        atilan++;
        if (parca.length > 1) parcalar.push(parca);
        parca = [];
      } else parca.push(p);
    });
    if (parca.length > 1) parcalar.push(parca);
    if (!atilan) { out.push(a); return; }
    parcalar.forEach(function (h) {
      out.push({ kayit: Object.assign({}, a.kayit, { hat: h }), sinif: a.sinif });
    });
  });
  return out;
}

// ---- AKTİF KAYITLAR (pencere) ------------------------------------------------
// 🔴 ÖNCELİK (F>E>C / D>F>E>C) BURADA VERİ BASTIRMASI OLARAK UYGULANMIYOR —
// denendi, GERÇEK VERİYLE ÇÜRÜDÜ (tarayıcıda sınandı, D-KATMAN-0916.md §10):
// ilk tasarım "aynı taraflar (sırasız) + aynı gün aktif ⇒ tek grup, yalnız en
// yüksek sınıf kalır" kuralını kullanıyordu. D1'in `d1923-tr-sy-dogu` (sinif E)
// ve `d1923-tr-sy-bati` (sinif C) kayıtları AYNI taraflar'ı taşıyor ama
// sınırın İKİ AYRI COĞRAFİ PARÇASI (doğu/Hatay-batı) — taraflar-eşleşmesi
// "aynı segmentin alternatifi" ile "aynı devlet çiftinin başka bir parçası"nı
// AYIRT EDEMİYOR, ve grup kuralı `tr-sy-bati`yi HER İKİ görünümde de SESSİZCE
// SİLİYORDU (D089: veri modelinin ifade edemediği bir ilişkiyi ifade edebildiği
// bir ilişkiye çevirmek yaklaşıklama değil BAŞKA BİR İDDİADIR). Şema "aynı
// fiziksel segment" için ortak bir anahtar taşımadığı sürece BASTIRMA YOK —
// öncelik yalnız ÇİZİM SIRASINDA kullanılıyor (bkz. _dKatmaniKur: layer'lar
// C→E→F→D sırayla eklenir, üstteki geometrik çakışmada üstte görünür).
// Açık soru (D-KUNYE/1.MURAT'a): gerçek bir hukukî/fiilî SAPMASI olduğunda
// (aynı segment, iki sınıf) bunu ayırt edecek bir alan (örn. `parca_grubu`
// ya da `sapma_of:"<id>"`) şemaya eklenmeli mi?
// #223: t = atlasın son günü (31 Aralık 2000) sınırın bitişi değil pencere sonudur;
// o gün de hat geçerlidir (yoksa son günde hat çizilmez, renk hatta oturmaz).
var _D_ATLAS_SONU = "2000-12-31";
function _dHatBitti(k, gun) {
  return k.t != null && k.t !== _D_ATLAS_SONU && gun >= gunIdx(k.t);
}

function _dAktifKayitlar(gun) {
  var izinliSiniflar = (_dGorunum === "fiili")
    ? { D: 1, F: 1, E: 1, C: 1 }
    : { F: 1, E: 1, C: 1 };            // hukukî görünüm D'yi hiç göstermez
  var sonuc = [];
  _dKayitlariTopla().forEach(function (k) {
    if (!k || !Array.isArray(k.hat) || k.hat.length < 2 || k.f == null) return;
    var sinif = _dEtkinSinif(k);
    if (!izinliSiniflar[sinif]) return;
    var f = gunIdx(k.f);
    if (gun < f) return;
    if (_dHatBitti(k, gun)) return;   // D061/D195: açık uç BİTİŞE kadar
    sonuc.push({ kayit: k, sinif: sinif });
  });
  return _dUsttekiEzer(sonuc);
}

// ---- POPUP METNİ ------------------------------------------------------------
function _dDayanakSatirlari(kayit) {
  var d = kayit.dayanak;
  if (!Array.isArray(d) || !d.length) return "";
  var GOSTER = 2;
  var satirlar = d.slice(0, GOSTER).map(function (c) {
    var baslik = c.ad || c.kaynak || "";
    var tarih = c.tarih ? " (" + c.tarih + ")" : "";
    var alinti = c.alinti ? ": “" + c.alinti + "”" : "";
    return ekEsc(baslik + tarih) + (alinti ? ekEsc(alinti) : "");
  });
  if (d.length > GOSTER) satirlar.push("+" + (d.length - GOSTER) + " kaynak daha");
  return satirlar.join("<br>");
}
// 🆕 21 Eylül 2026 — CIZGI-ANLAM-0072, DALGA-0074 H-0006. Emre: *"buradaki mavi
// çizgiler sınır çizgileri sanırım ama bu çizgiler o sene için geçerli ise…"*
// Yani kullanıcı çizgiye TIKLIYOR ve hâlâ ne olduğunu anlamıyor. ÖLÇÜLDÜ
// (denetim/ARAC-CIZGI-ANLAM-0074-ANLAM.js, 349 çizilebilir kayıt):
//   · başlık `kayit.id` idi — şemada `ad`/`baslik` alanı **%0,0**, yani balonun
//     başlığı HER ZAMAN "d1923-nl-de" gibi bir iç slug'dı.
//   · `dayanak` doluluk **%100** ve ilkinde `ad` **%100** ⇒ insan okunur bir
//     başlık ZATEN vardı, yalnız üçüncü satıra gömülüydü.
//   · pencere (`f`/`t`) HİÇ gösterilmiyordu — oysa Emre'nin sorusu tam buydu.
// 🔴 VE `taraflar[]` ADI BAŞLIĞA BASILAMAZ (bu ölçüm sırasında çıktı, öngörüde
//    yoktu): `taraflar` atlasın HARİTA KİMLİĞİdir, o günün devleti değil —
//    taraf atıflarının **%25,8'i 300 yıldan geniş** bir künyeye düşüyor (en
//    geniş 962 yıl). 1827'de `hollanda` künyesi "Hollanda Cumhuriyeti" (1581–
//    1923) der ama o tarihte Birleşik Hollanda Krallığı vardır; `almanya`
//    "Kutsal Roma / Almanya" der ama sınırı imzalayan Prusya ve Hannover'dir.
//    Antlaşmanın KENDİ adı ("Meppen Sınır Antlaşması (Hollanda–Hannover)") hem
//    insan okunur hem DÖNEME DOĞRU — o yüzden başlık ondan geliyor.
// 🔴 `t` ASLA çıplak "bitiş" diye yazılmaz: çizilebilir 349 kaydın **196'sı
//    (%56,2)** tam `1923-10-29`da biter ve bu tarihî bir bitiş değil, geriye
//    sarmanın TASARIM GÜNÜdür (D-RENK-0073 ölçtü, M-4862). Çıplak yazmak
//    "bu sınır 1923'te bitti" diye bir iddia UYDURURDU.
var _D_PENCERE_SONU = "1923-10-29";
function _dGunYazi(s) {
  // app.js'in `idxYazi`si "29 Mayıs 1453" verir; YALNIZ tam gün varsa kullan —
  // "1824-07" gibi ay hassasiyetli bir değeri "1 Temmuz" diye yazmak CLAUDE.md
  // §4'ün yasakladığı UYDURMA KESİNLİKTİR. Ham değer o durumda olduğu gibi kalır.
  if (!s) return "";
  if (typeof idxYazi !== "function" || typeof gunIdx !== "function") return String(s);
  return (/^\d{3,4}-\d{2}-\d{2}$/.test(String(s))) ? idxYazi(gunIdx(s)) : String(s);
}
function _dPencereSatiri(kayit) {
  var bas = _dGunYazi(kayit.f);
  if (kayit.t == null) return "Geçerli: " + ekEsc(bas) + "’ten itibaren (açık uç)";
  if (kayit.t === _D_PENCERE_SONU) {
    return "Geçerli: " + ekEsc(bas) + "’ten itibaren — bu hat 1923 sınırından " +
      "geriye sarıldı; <b>29 Ekim 1923 atlasın pencere sonudur, sınırın sonu değildir.</b>";
  }
  return "Geçerli: " + ekEsc(bas) + " – " + ekEsc(_dGunYazi(kayit.t));
}
// Başlık hangi dayanaktan gelmeli? `dayanak[0]` HER ZAMAN doğru değil: kaydın
// `f`si bazen LİSTEDEKİ İKİNCİ/ÜÇÜNCÜ belgenin günüdür. Emre'nin görselindeki
// kayıt tam bu: `d1923-nl-de` `f:"1824-07-02"` (Meppen) ama `dayanak[0]`
// Aachen 1816. ÖLÇÜLDÜ (349 çizilebilir kayıt): 48'inde tek dayanak var (soru
// yok) · 131'inde `tarih`i `f` ile BİREBİR eşleşen bir dayanak var, bunların
// **36'sında o dayanak ilk sırada DEĞİL** · 170'inde hiçbiri eşleşmiyor.
// ⇒ Eşleşen varsa O, yoksa ilki. Kural tek yönlü güvenli: 170 kayıtta bugünkü
// davranış AYNEN korunuyor, 36 kayıtta başlık `f`yi doğrulayan belgeye döner.
function _dBaslikDayanagi(kayit) {
  var d = kayit.dayanak || [];
  if (!d.length) return {};
  for (var i = 0; i < d.length; i++)
    if (d[i].tarih && String(d[i].tarih).slice(0, 10) === kayit.f) return d[i];
  return d[0];
}
function _dPopupHtml(kayit, sinif) {
  var d0 = _dBaslikDayanagi(kayit);
  var baslik = d0.ad || d0.kaynak || kayit.id || "D sınırı";
  var ust = "<b>" + ekEsc(baslik) + "</b>";
  var alt = [D_SINIF_ETIKET[sinif] || sinif || ""];
  if (kayit.uzunluk_km != null) alt.push(kayit.uzunluk_km + " km");
  if (kayit.kesinlik_km != null) alt.push("kesinlik ±" + kayit.kesinlik_km + " km");
  var dayanakHtml = _dDayanakSatirlari(kayit);
  return ust +
    "<br><small>" + alt.filter(Boolean).join(" · ") + "</small>" +
    "<br><small>" + _dPencereSatiri(kayit) + "</small>" +
    (dayanakHtml ? "<br><small>Dayanak: " + dayanakHtml + "</small>" : "") +
    // Emre'nin asıl cümlesi ("renkler bu sınırlara birebir oturmuyor") burada
    // cevaplanıyor: hat ile dolgu AYRI İKİ İDDİADIR, ve ayrışma bir kusur değil
    // bir ÖLÇÜdür. Sapmayı D-RENK-0073 sayıya döktü (medyan 11 km, en çok 40 km).
    (_dYaslandiMi(kayit.id)
      ? (sinif === "C"
          ? "<br><small>✓ Kaba sınır: iki tarafın rengi bu hatta <b>yaslandı</b> " +
            "(hattın hata payı içindeki, " + _dSeritAzamiKm(kayit) + " km yakınındaki taşma örtüldü).</small>"
          : "<br><small>✓ Milimetrik sınır: iki tarafın rengi bu hatta <b>yaslandı</b> " +
            "(hattın " + _D_YASLA_KM + " km yakınındaki taşma örtüldü).</small>")
      : "<br><small>⚠️ Bu hat <b>antlaşmanın</b> çizgisidir; altındaki renk " +
        "<b>yerleşim peteğinden</b> gelir. İkisi ayrışabilir — ayrıştığı yerde " +
        "henüz o hattı tutacak yerleşim noktası yoktur.</small>") +
    "<br><small style=\"opacity:.55\">" + ekEsc(kayit.id || "") + "</small>";
}

// ---- GEOMETRİ / GÜNCELLEME ---------------------------------------------------
var _dAktifImza = null;
function _dSinirGuncelle(gun) {
  if (!_dHazirMi() || !harita.getSource("d-sinir-hat")) return;
  var aktif = _dAktifKayitlar(gun).map(function (a) {
    // C (kaba belge) SİYAH ve TEK renktir — iki renk anahtarı onu etkilemez.
    var kaba = (a.sinif === "C");
    var tek = kaba ? D_KABA_RENK : _dCizgiRengi(a.kayit, gun);
    // ⑤b iki renk KAPALIYSA her iki yarım da tek rengi alır — eski görünüm.
    var y = (_dIkiRenk && !kaba) ? _dYarimRenkler(a.kayit, gun) : { sol: tek, sag: tek };
    return { kayit: a.kayit, sinif: a.sinif, renk: tek, sol: y.sol, sag: y.sag };
  });
  // renk imzaya DAHİL — vasal renk artık gün-bağımlı (H-0007), aynı id:sinif
  // kümesi iki farklı günde farklı renk gerektirebilir (bir taraf tam o
  // aralıkta vassal'a döner/çıkar); yalnız id:sinif imzası bu geçişi KAÇIRIRDI.
  var imza = _dGorunum + "|" + aktif.map(function (a) { return a.kayit.id + ":" + a.sinif + ":" + a.sol + ":" + a.sag; }).join("+");
  if (imza === _dAktifImza) return;
  _dAktifImza = imza;
  var feat = aktif.map(function (a) {
    return {
      type: "Feature",
      properties: { kayit_id: a.kayit.id, sinif: a.sinif, renk: a.renk, renk_sol: a.sol, renk_sag: a.sag },
      geometry: { type: "LineString", coordinates: a.kayit.hat }
    };
  });
  harita.getSource("d-sinir-hat").setData({ type: "FeatureCollection", features: feat });
}

// ---- ③④ YASLAMA: rengi milimetrik hatta dayandırma ---------------------------
// Dolgu motorun peteğinden gelir ve hattı BİLMEZ (motor `hat`ı okumaz). Bu
// yüzden düzeltme tarayıcıda, GÖVDENİN KENDİSİNDE yapılır: hattın solundaki
// şeritte kalan SAĞ taraf gövdesi sağdan çıkarılıp sola eklenir, simetriği de.
// ÜST DOLGU (yama katmanı) DENENDİ VE BIRAKILDI: yumuşak kipte dolgular saydam
// (yabancı 0,44), üste konan yama altındaki yanlış rengi örtemedi, koyu leke
// olarak göründü (23 Eylül, Ceylanpınar). Gövde düzeltmesi her kipte doğrudur
// ve `devlet-cizgi` kenarını da hatta oturtur.
// Yalnız iki tarafın kendi gövdeleri değişir — üçüncü bir devletin, denizin,
// boşluğun rengine DOKUNULMAZ (hat bilmediğimiz bir şey söylemez). Taraf
// gövdesi o gün bulunamazsa o kayıt atlanır ve sayılır (uydurma renk YOK).
var _dYaslaSayac = { kayit: 0, yama: 0, atlanan: [] };

function _dYaslaSiniflari() {
  return (_dGorunum === "fiili") ? _D_YASLA_SINIF_FIILI : _D_YASLA_SINIF_HUKUKI;
}
function _dYaslaAdaylari(gun) {
  var izin = _dYaslaSiniflari();
  var ONC = { D: 4, F: 3, E: 2, C: 1 };
  // Aynı HAT (birebir aynı koordinat dizisi) iki kayıtta aynı gün aktifse —
  // ör. d1920-tbmm-bg (E) ile d1920-yunan-isgal-bg (D) — görünümün önceliği
  // kazanır; ötekinin yaması yapılmaz (iki yama aynı şeridi zıt boyardı).
  // Taraf-çifti eşleşmesiyle BASTIRMA yapılmaz (bkz. _dAktifKayitlar notu).
  var grup = {};
  _dAileAdlari(_D_YASLA_AILELER).forEach(function (ad) {
    var dizi = window[ad];
    if (!Array.isArray(dizi)) return;
    dizi.forEach(function (k) {
      if (!k || !Array.isArray(k.hat) || k.hat.length < 2 || k.f == null) return;
      var s = _dEtkinSinif(k);
      if (!izin[s]) return;
      if (gun < gunIdx(k.f)) return;
      if (_dHatBitti(k, gun)) return;
      var anahtar = JSON.stringify(k.hat);
      var eski = grup[anahtar];
      if (!eski || ONC[s] > ONC[eski.sinif]) grup[anahtar] = { kayit: k, sinif: s };
    });
  });
  var liste = Object.keys(grup).map(function (a) { return grup[a]; });
  // 🆕 14 Ekim 2026 — Emre kararı (KARARLAR-1014 #34, 0073/H-0007 · 0075/H-0003 ·
  // 0077/H-0003): D-RENK (c) "karışık" — çizgi varsa çizgi, yoksa petek — ve
  // D'ye istemci yaslaması. Hukukî görünümde D hattı ÇİZİLMEZ ama, aynı taraf
  // çifti için o gün hiçbir E/F hattı yoksa, rengi D hattına yaslanır (fiilî hat
  // o çiftin elimizdeki TEK milimetrik hattıdır; boya petekte kalırsa 24 km'lik
  // taşma görünür — 1922 Meriç: Dimetoka TR'de, Havsa GR'de). E/F hattı varsa
  // D yaslanmaz: hukukî görünümde hukukî hat kazanır, iki hat aynı şeridi zıt
  // boyamaz. Kalıcı çare motor tarafıdır (#35, gövdeleri önceden hesapla — TUZ).
  if (_dGorunum !== "fiili") liste = _dHukukiDEkle(liste, gun);
  liste = _dUsttekiEzer(liste);
  // C sona: gövde birleştirmesinde (_dYaslaAdim §2) önce gelen hat parçayı alır,
  // aynı yerde kesin hat varsa kaba hat ona yol verir.
  return liste.filter(function (a) { return a.sinif !== "C"; })
              .concat(liste.filter(function (a) { return a.sinif === "C"; }));
}
var _dHukukiDSon = [];
function _dTarafCiftAnahtari(k) {
  var t = Array.isArray(k.taraflar) ? k.taraflar.slice().sort() : [];
  return t.length === 2 ? t.join("|") : null;
}
function _dHukukiDEkle(liste, gun) {
  var dolu = {}, hatlar = {};
  liste.forEach(function (a) {
    var c = _dTarafCiftAnahtari(a.kayit);
    // Kaba (C) hat kesin D hattını bastırmaz: D o çiftin elimizdeki kesin hattıdır.
    if (c && a.sinif !== "C") dolu[c] = 1;
    hatlar[JSON.stringify(a.kayit.hat)] = 1;
  });
  var ek = [];
  _dAileAdlari(_D_YASLA_AILELER).forEach(function (ad) {
    var dizi = window[ad];
    if (!Array.isArray(dizi)) return;
    dizi.forEach(function (k) {
      if (!k || !Array.isArray(k.hat) || k.hat.length < 2 || k.f == null) return;
      if (_dEtkinSinif(k) !== "D") return;
      if (gun < gunIdx(k.f)) return;
      if (_dHatBitti(k, gun)) return;
      var c = _dTarafCiftAnahtari(k);
      if (!c || dolu[c]) return;              // o çiftin E/F hattı var ⇒ D yaslanmaz
      var h = JSON.stringify(k.hat);
      if (hatlar[h]) return;                  // aynı hat zaten aday
      hatlar[h] = 1;
      ek.push({ kayit: k, sinif: "D" });
    });
  });
  _dHukukiDSon = ek.map(function (a) { return a.kayit.id; });   // ölçüm (konsol)
  return liste.concat(ek);
}

// Taraf kimliği → o gün haritada boyanan gövde {renk, poli, anahtar}.
// Osmanlı `donemler.js`ten (osmanli-dolgu sabiti), yabancılar `devletler2`den;
// künyenin `harita:` anahtarı varsa o kullanılır (bulgaristan-kralligi →
// bulgaristan) — app.js'in kendi eşlemesiyle aynı.
// post-it #333 (27.12.2026): iki kimlik AYNI GÜN çizilebilir (1914: `ingiltere` ile
// `ingiliz-nijerya`; `belcika` ile `belcika-kongo`). `harita:` anahtarı hep kazanınca
// hatta ANA ÜLKENİN gövdesi geliyor, "yön doğrulanamadı" deyip hat hiç yaslanmıyordu
// (1914-06-15'te 75 hat yakası). `hat` verilirse, hattın dibinde daha çok bulunan
// gövde seçilir; eşitlikte eski sıra (harita anahtarı) sürer.
function _dGovdeSayisi(poli) {
  var n = 0;
  for (var i = 0; i < poli.length; i++) for (var j = 0; j < poli[i].length; j++) n += poli[i][j].length;
  return poli.length + "." + n;
}
var _dSecimOnbellek = {};   // gövde çifti + hat → sömürgenin kendi gövdesi mi?
function _dHatDibindeki(hat, poli) {
  var yakin = _dKutudakiler(poli, _dSeritDisKutu(hat)), n = 0;
  if (!yakin.length) return 0;
  var adim = Math.max(1, Math.floor(hat.length / 30));
  for (var i = 0; i + 1 < hat.length; i += adim) {
    var x0 = hat[i][0], y0 = hat[i][1], x1 = hat[i + 1][0], y1 = hat[i + 1][1];
    var kx = Math.cos(y0 * Math.PI / 180), dx = (x1 - x0) * kx, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy);
    if (!L) continue;
    [-40, -10, 10, 40].forEach(function (km) {      // hattın iki yanı, 10 ve 40 km
      var u = km / 111;
      if (_dNoktaPolide((x0 + x1) / 2 - dy / L * u / kx, (y0 + y1) / 2 + dx / L * u, yakin)) n++;
    });
  }
  return n;
}
// app.js'in "devlet" kaynağına son yazdığı gövde (çakışma giderme + rötuş), kimlikle.
var _dCizilen = { veri: null, g: null };
function _dCizilenGovde(kimlik) {
  if (typeof devletSonVeri === "undefined" || !devletSonVeri) return null;
  if (_dCizilen.veri !== devletSonVeri) {
    var m = {};
    devletSonVeri.features.forEach(function (f) {
      var id = f.properties && f.properties.id;
      if (id) _dPoliEkle((m[id] = m[id] || { poli: [], iz: "" }).poli, f.geometry);
    });
    _dCizilen = { veri: devletSonVeri, g: m };
  }
  var k = _dCizilen.g[kimlik];
  if (!k || !k.poli.length) return null;
  if (!k.iz) k.iz = _dGovdeSayisi(k.poli) + "~" + Math.round(_dDuzAlan(k.poli) * 10);
  return k;
}
function _dTarafGovdesi(tarafId, gun, hat) {
  if (tarafId === "osmanli") {
    if (typeof aktifDonem === "undefined" || aktifDonem < 0 || typeof donemler === "undefined") return null;
    var d = donemler[aktifDonem];
    if (!d) return null;
    var fc = d.o ? tekVeri(d.o) : petekVerisi(d);
    var poli = [];
    (fc.features || []).forEach(function (f) { _dPoliEkle(poli, f.geometry); });
    return poli.length ? { renk: "#8e0b22", poli: poli, anahtar: "osmanli:" + aktifDonem + "#" + _dGovdeSayisi(poli), hk: "osmanli" } : null;
  }
  var kunye = (window.DEVLETLER || []).find(function (x) { return x.id === tarafId; });
  var hk = (kunye && kunye.harita) || tarafId;
  var d2 = (typeof devletler2 !== "undefined" ? devletler2 : []);
  var s = d2.find(function (x) { return x.id === hk; });
  // `harita:` anahtarı o gün çizilen kimlik değilse künye id'sinin kendisi
  // denenir — ölçüldü 1923-09-01: macaristan-naiplik → `harita:"macaristan"`,
  // romanya-kralligi → `"romanya"`, ama harita gövdeyi künye id'siyle çiziyor
  // (13 HU/RO hattı "gövdesi o gün yok" diye atlanıyordu).
  if (!s || !s.dnm.some(function (p) { return aktifAralik(p.fi, p.ti, gun); })) {
    var s2 = d2.find(function (x) { return x.id === tarafId; });
    if (s2) { s = s2; hk = tarafId; }
  }
  if (!s) return _dTabiTaraf(tarafId, gun);
  // Anahtardaki sayı (parça.köşe) geometrinin parmak izidir: parçalar tembel iner
  // (`__govdeYenile`), dönem indeksi aynı kalırken gövde büyür. İz olmayınca yarım
  // geometriyle hesaplanan sonuç önbellekten dönüyor, hat o gün hiç yaslanmıyordu.
  function govde(z, kimlik) {
    for (var i = 0; i < z.dnm.length; i++) {
      var p = z.dnm[i];
      if (aktifAralik(p.fi, p.ti, gun)) {
        var pl = [];
        _dPoliEkle(pl, p.ft && p.ft.geometry);
        if (!pl.length) return null;
        // Çizilen hâl varsa o: `p.ft` çakışması giderilmemiş ham gövdedir, küçük devletin
        // büyüğünde açılmış yerini yaslama geri doldururdu (ölçüldü 1914-01-01: İngiltere
        // ile İngiliz Nijeryası 52.767 km² üst üste, çakışma gidericiden sonra 0).
        var cz = _dCizilenGovde(kimlik);
        if (cz) return { renk: z.renk, poli: cz.poli, anahtar: kimlik + ":" + i + "#" + cz.iz, hk: kimlik };
        if (!p.ft._dIz) p.ft._dIz = _dGovdeSayisi(pl);     // geometri yenilenince `p.ft` de yenidir
        return { renk: z.renk, poli: pl, anahtar: kimlik + ":" + i + "#" + p.ft._dIz, hk: kimlik };
      }
    }
    return undefined;
  }
  var g = govde(s, hk);
  if (hat && hk !== tarafId) {
    var oz = d2.find(function (x) { return x.id === tarafId; }), go = oz && govde(oz, tarafId);
    if (go && !g) return go;
    if (go) {
      var sa = go.anahtar + "|" + g.anahtar + "|" + hat.length + "|" + hat[0] + "|" + hat[hat.length - 1];
      if (!(sa in _dSecimOnbellek)) _dSecimOnbellek[sa] = _dHatDibindeki(hat, go.poli) > _dHatDibindeki(hat, g.poli);
      if (_dSecimOnbellek[sa]) return go;
    }
  }
  return g === undefined ? _dTabiTaraf(tarafId, gun) : g;
}
// 🆕 5 Ekim 2026 — PAKET-0076-TABI-GOVDE-1004 (0076/H-0118 · H-0120). Hattın bir yanı
// o gün OSMANLI TÂBİSİ ise (yerleşimin `v:` kid'i; 1910 Tunus `tunus-beyligi-fransiz`,
// 1911 Mısır `misir-kavalali` …) o taraf devletler2'de YOKTUR — tâbi toprak motorda
// `donemler[..].v` olarak TEK birleşik gövdedir, kimlik `unary_union`da kaybolur
// (uret_petek.py:7555). Ölçüldü: 267 E/F hattından 9'u bu yüzden "gövdesi o gün yok"
// diye atlanıyordu. Gövde kid'e BÖLÜNMEZ: yaslama zaten 100 km'lik şeritte çalışır ve
// 9 hattın 9'unda şeritte TEK tâbi var ⇒ birleşik `v` şeritte o tâbinin kendisidir.
// Güvenlik `_dYaslaHazirla`da: şeritte İKİ ayrı tâbi kid'i varsa yaslama ATLANIR.
var _dTabiOnbellek = { gun: null, kidler: null };
// o gün {kid: [[lon,lat], …]} — motorun sırası d → v → s: `d:` aktifse nokta tâbi DEĞİL.
function _dTabiKidleri(gun) {
  if (_dTabiOnbellek.gun === gun) return _dTabiOnbellek.kidler;
  var m = {};
  (window.YERLESIMLER || []).forEach(function (y) {
    if (y.lat == null || y.lon == null || !Array.isArray(y.v) || !y.v.length) return;
    if (y.kur && gun < gunIdx(y.kur)) return;
    var dAktif = (y.d || []).some(function (p) { return p && p.f && p.t && gun >= gunIdx(p.f) && gun < gunIdx(p.t); });
    if (dAktif) return;
    for (var i = 0; i < y.v.length; i++) {
      var p = y.v[i];
      if (p && p.kid && p.f && p.t && gun >= gunIdx(p.f) && gun < gunIdx(p.t)) {
        (m[p.kid] = m[p.kid] || []).push([y.lon, y.lat]);
        break;
      }
    }
  });
  _dTabiOnbellek = { gun: gun, kidler: m };
  return m;
}
function _dTabiTaraf(tarafId, gun) {
  if (!_dTabiKidleri(gun)[tarafId]) return null;
  if (typeof aktifDonem === "undefined" || aktifDonem < 0 || typeof donemler === "undefined") return null;
  var d = donemler[aktifDonem];
  if (!d || !d.v) return null;
  var poli = [];
  (tekVeri(d.v).features || []).forEach(function (f) { _dPoliEkle(poli, f.geometry); });
  return poli.length ? { renk: "#a53c4e", poli: poli, anahtar: "vassal:" + aktifDonem + "#" + _dGovdeSayisi(poli), hk: "vassal", tabiKid: tarafId } : null;
}
// Hattın _D_YASLA_KM şeridinde o gün kaç AYRI tâbi kid'inin noktası var (kaba: hat
// köşelerine kuş uçuşu). >1 ise birleşik `v` gövdesi şeritte tek bir tâbiyi temsil ETMEZ.
function _dSeritTabiSayisi(hat, gun) {
  var h = Array.isArray(hat[0][0]) ? [].concat.apply([], hat) : hat;
  var kidler = _dTabiKidleri(gun), n = 0, adlar = [];
  Object.keys(kidler).forEach(function (kid) {
    var yakin = kidler[kid].some(function (q) {
      return h.some(function (p) {
        var kx = 111.32 * Math.cos((p[1] + q[1]) / 2 * Math.PI / 180);
        return Math.hypot((p[0] - q[0]) * kx, (p[1] - q[1]) * 110.57) <= _D_YASLA_KM;
      });
    });
    if (yakin) { n++; adlar.push(kid); }
  });
  return { n: n, adlar: adlar };
}
function _dPoliEkle(dizi, g) {
  if (!g) return;
  if (g.type === "Polygon") dizi.push(g.coordinates);
  else if (g.type === "MultiPolygon") g.coordinates.forEach(function (c) { dizi.push(c); });
}

// Hattın sol/sağ şeritleri (MultiPolygon koordinatı). Her doğru parçası için
// iki yanına w genişliğinde dikdörtgen (+ dışbükey köşede kama üçgeni);
// sol = ∪sol − ∪sağ, sağ = ∪sağ − ∪sol. Keskin kıvrımda iki yanın şekilleri
// kesişir — o bölge o genişlikte İKİ şeritten de çıkarılır (yanlış boyanmaz).
// Bu yüzden şerit birkaç genişlikte kurulup birleştirilir: dar şerit kıvrımın
// dibini yalnız YAKIN parçalara bakarak doğru ayırır, geniş şerit uzağı kapsar.
// Ölçüldü (1923-09-01, 10 hat, 881 örnek nokta, hattan 5 km): tek genişlikle
// doğru renk %75 → %94, kalan 53 hatanın 53'ü kıvrım kamasındaydı.
// Şeridin hatta değen kenarı hattın KENDİ koordinatlarıdır ⇒ yama hatta oturur.
var _D_SERIT_KM = [1, 3, 8, 20, 45, _D_YASLA_KM];
function _dHatKm(h) {
  var t = 0;
  for (var i = 0; i + 1 < h.length; i++) {
    var kx = 111.32 * Math.cos(h[i][1] * Math.PI / 180);
    t += Math.sqrt(Math.pow((h[i + 1][0] - h[i][0]) * kx, 2) + Math.pow((h[i + 1][1] - h[i][1]) * 110.57, 2));
  }
  return t;
}
// MultiPolygon koordinatının yaklaşık alanı (km², yerel eşdikdörtgen izdüşüm)
function _dAlanKm2(mp) {
  var A = 0;
  (mp || []).forEach(function (poly) {
    poly.forEach(function (ring, r) {
      var a = 0;
      for (var i = 0, j = ring.length - 1; i < ring.length; j = i++) {
        var k = 111.32 * Math.cos(ring[i][1] * Math.PI / 180);
        a += ring[j][0] * k * ring[i][1] * 110.57 - ring[i][0] * k * ring[j][1] * 110.57;
      }
      A += (r === 0 ? 1 : -1) * Math.abs(a / 2);
    });
  });
  return A;
}
var _dSeritOnbellek = {};
// 🆕 24 Eylül 2026 — SINIR-D-AFRIKA-0077: DİLİMLİ HESAP. Yaslamanın ağır işleri
// (şerit, küme, kesim) ÜRETEÇ (function*) olarak yazıldı; her polygon-clipping
// işleminden sonra `yield` eder. Eşzamanlı sarmalayıcı (_dSur) üreteci sonuna kadar
// sürer ⇒ `_dSeritTek`/`_dSeritlerKume`/`_dYaslaGuncelle` ESKİ DAVRANIŞTA kalır
// (denetim betikleri bunları eşzamanlı çağırıp sonucu hemen okuyor). Harita ise
// `_dYaslaPlanla` ile aynı üreteci dilim dilim sürer — hesap AYNI KOD YOLUNDAN
// geçer, yalnız NE ZAMAN yapıldığı değişir. Ölçüm (1923-09-01, 9 aile, soğuk):
// ana iş parçacığı 53 sn tek parça donuyordu.
function _dSur(it) {
  var r = it.next();
  while (!r.done) {
    if (!r.value) { r = it.next(); continue; }
    if (r.value.bekle) { r = it.next("gec"); continue; }   // eşzamanlı yolda beklenmez
    var v, hata = null;
    try { v = r.value.hepsi ? r.value.hepsi.map(_dSur) : _dIstekYap(r.value); } catch (e) { hata = e || new Error("?"); }
    r = hata ? it.throw(hata) : it.next(v);
  }
  return r.value;
}
// 🆕 30 Aralık 2026 — KESİMLER İŞÇİDE. `yield` yalnız kesimlerin ARASINI bölüyordu;
// tek bir polygon-clipping çağrısı bölünmüyordu ve bazı günlerde sayfa dakikalarca
// yanıt vermiyordu. Üreteç artık kesimi kendisi yapmaz, İSTER: `yield {is, a}`.
// Eşzamanlı sürücü (_dSur, denetim betikleri) isteği yerinde koşar; haritanın
// sürücüsü (_dYaslaSur) Web Worker'a yollar. İki yol AYNI işlevi (_dIstekYap) koşar.
// 🆕 YASLAMA-HIZ-3012: BAĞIMSIZ işler birlikte koşar: `yield {hepsi: [üreteç…]}` hepsi
// bitince sonuçları VERİLİŞ SIRASIYLA döner. Eşzamanlı sürücü sırayla, harita ayrı
// işçilerde koşar; birbirinin sonucunu okuyan iş aynı üretecin içinde kalır ⇒ sonuç aynıdır.
function* _dHepsi(isler) { return isler.length ? yield { hepsi: isler } : []; }
function _dGrupla(n, anahtar) {                // 0..n-1 → aynı anahtarlılar (sıra korunur)
  var m = {}, l = [];
  for (var i = 0; i < n; i++) { var a = "." + anahtar(i); if (!m[a]) l.push(m[a] = []); m[a].push(i); }
  return l;
}
function* _dPcA(islem, girdiler) { return yield { is: "pc", a: [islem, girdiler] }; }
function* _dSeritTekA(h, w) { return yield { is: "serit", a: [h, w] }; }
function _dIstekYap(q) {
  var t0 = performance.now();
  try { return q.is === "serit" ? _dSeritTek(q.a[0], q.a[1]) : _dPc(q.a[0], q.a[1]); }
  finally { q.ms = performance.now() - t0; }
}
function _dSeritTek(h, w) { return _dSur(_dSeritTekAdim(h, w)); }
// Post-it #216 (16.12.2026) — bir ülkenin TAMAMINI çeviren kapalı halka (enklav).
// Parça parça şerit kurmak halkada iç/dış yanı karıştırır, ülkenin halka dışındaki
// petek taşması yer yer kalır (ölçüldü, San Marino 1923). Burada yan bellidir:
// halkanın içi ülkenin, dışı komşunun. Liste ELLE ve dardır: dışarıda başka toprağı
// olan bir devletin eksklav halkası (Llivia) buraya girerse ana toprağı komşuya geçer.
var _D_KAPALI_ULKE = { "san-marino": 1 };
function _dKapaliUlkeHalkasi(k) {
  var h = k.hat, son = h[h.length - 1];
  return h.length > 3 && h[0][0] === son[0] && h[0][1] === son[1] &&
    (k.taraflar || []).some(function (t) { return _D_KAPALI_ULKE[t]; });
}
// İç = halka, dış = halkanın w km genişletilmiş kutusu eksi halka. Halka saat
// yönünün tersineyse iç soldadır.
function _dHalkaSeridi(h, w) {
  var kt = _dKutu([[h]]), dy = w / 110.57, dx = w / (111.32 * Math.cos(kt[1] * Math.PI / 180));
  var kutu = [[kt[0] - dx, kt[1] - dy], [kt[2] + dx, kt[1] - dy], [kt[2] + dx, kt[3] + dy],
              [kt[0] - dx, kt[3] + dy], [kt[0] - dx, kt[1] - dy]];
  var ic = [[h]], dis = [[kutu, h]], A = 0;
  for (var i = 0; i + 1 < h.length; i++) A += h[i][0] * h[i + 1][1] - h[i + 1][0] * h[i][1];
  return { sol: A > 0 ? ic : dis, sag: A > 0 ? dis : ic, kapsam: [[kutu]] };
}
// Post-it #475 (27.12.2026) — UÇ KANCASI. CShapes hatlarının bir bölümü kıyıda
// ya da üçlü noktada geriye kıvrılan birkaç km'lik kuyrukla biter. Aşağıdaki
// kesme çizgisi SON parçanın yönünde 1,5·w uzatıldığı için kanca yanları
// ülkenin içine doğru ters çeviriyordu (Lübnan–Suriye: Trablusşam'ın
// kuzeydoğusunda Suriye renkli üçgen). Uçtan _D_KANCA_KM içinde _D_KANCA_DERECE'den
// keskin dönüş varsa kuyruk YALNIZ ŞERİT HESABINDA atılır; çizilen hat aynı kalır.
var _D_KANCA_KM = 6, _D_KANCA_DERECE = 110;
function _dKancaKirp(h) {
  var son = h[h.length - 1];
  if (h.length < 4 || (h[0][0] === son[0] && h[0][1] === son[1])) return h;   // kapalı halka: uç yok
  function uctan(d) {                       // d'nin SONUNDAKİ kancayı atar
    var L = 0;
    for (var i = d.length - 2; i > 0; i--) {
      var a = d[i - 1], b = d[i], c = d[i + 1];
      var kx = 111.32 * Math.cos(b[1] * Math.PI / 180), ky = 110.57;
      var ux = (b[0] - a[0]) * kx, uy = (b[1] - a[1]) * ky;
      var vx = (c[0] - b[0]) * kx, vy = (c[1] - b[1]) * ky;
      L += Math.sqrt(vx * vx + vy * vy);
      if (L > _D_KANCA_KM) break;
      if (Math.abs(Math.atan2(ux * vy - uy * vx, ux * vx + uy * vy)) * 180 / Math.PI > _D_KANCA_DERECE) {
        d = d.slice(0, i + 1);
      }
    }
    return d;
  }
  return uctan(uctan(h).slice().reverse()).reverse();
}
function* _dSeritTekAdim(h, w) {
  h = _dKancaKirp(h);
  var sol = [], sag = [], onceki = null;
  for (var i = 0; i + 1 < h.length; i++) {
    var p = h[i], q = h[i + 1];
    var kx = 111.32 * Math.cos((p[1] + q[1]) / 2 * Math.PI / 180), ky = 110.57;
    var ux = (q[0] - p[0]) * kx, uy = (q[1] - p[1]) * ky, L = Math.sqrt(ux * ux + uy * uy);
    if (L < 1e-6) continue;
    // ilerleme yönünün SOLU: (-uy, ux) — km uzayında, sonra dereceye
    var ox = (-uy / L) * w / kx, oy = (ux / L) * w / ky;
    sol.push([[p, q, [q[0] + ox, q[1] + oy], [p[0] + ox, p[1] + oy], p]]);
    sag.push([[p, [p[0] - ox, p[1] - oy], [q[0] - ox, q[1] - oy], q, p]]);
    if (onceki) {
      // p köşesinde dönüş: sağa dönüyorsa (çapraz < 0) SOL yan dışbükeydir ve
      // iki dikdörtgen arasında kama boşluğu kalır — üçgenle kapatılır.
      var capraz = onceki.ux * uy - onceki.uy * ux;
      if (capraz < 0) sol.push([[p, [p[0] + onceki.ox, p[1] + onceki.oy], [p[0] + ox, p[1] + oy], p]]);
      else if (capraz > 0) sag.push([[p, [p[0] - ox, p[1] - oy], [p[0] - onceki.ox, p[1] - onceki.oy], p]]);
    }
    onceki = { ux: ux, uy: uy, ox: ox, oy: oy };
  }
  var S = _dPc("union", sol); yield;
  var R = _dPc("union", sag); yield;
  var S0 = _dPc("difference", [S, R]), R0 = _dPc("difference", [R, S]), K = _dPc("union", [S, R]);
  if (w <= _D_HAT_KESIK_KM) return { sol: S0, sag: R0, kapsam: K };
  yield;
  // KIVRIM KAMASI (Emre, 24 Eylül — Meriç 1923: Enez deltası ve Karaağaç
  // dirseğinde iki gövde üst üste kalıyordu). S−R / R−S keskin kıvrımda iki
  // yanın dikdörtgenleri kesiştiği için o bölgeyi KARARSIZ bırakır. Oysa bant
  // hattın kendisiyle kesilince her parça hattı geçmeden ulaşılabilen tek bir
  // yandadır ⇒ parça, değdiği dar kesin yan (S0/R0) hangisiyse ona verilir.
  // İki yana da belirgin değen parça (hat ucunu dolanan bant) eski kurala düşer.
  // Kesme çizgisi iki uçtan da bant genişliğinin ötesine uzatılır: yoksa bant
  // hattın ucunu dolanır, iki yan TEK parça kalır ve hiçbir şey ayrılmaz.
  function uzat(p, q) {
    var kx = 111.32 * Math.cos(q[1] * Math.PI / 180), ky = 110.57;
    var ux = (q[0] - p[0]) * kx, uy = (q[1] - p[1]) * ky, L = Math.sqrt(ux * ux + uy * uy);
    var m = 1.5 * w + 1;
    return L < 1e-6 ? null : [q[0] + ux / L * m / kx, q[1] + uy / L * m / ky];
  }
  var bas = uzat(h[1], h[0]), son = uzat(h[h.length - 2], h[h.length - 1]);
  var hk = (bas ? [bas] : []).concat(h, son ? [son] : []);
  try {
    var kesici = (yield* _dSeritTekAdim(hk, _D_HAT_KESIK_KM)).kapsam;
    var kesik = _dPc("difference", [K, kesici]); yield;
    var yS = [], yR = [];
    for (var j = 0; j < kesik.length; j++) {
      var poli = kesik[j];
      var aS = _dAlanKm2(_dPc("intersection", [[poli], S0]));
      var aR = _dAlanKm2(_dPc("intersection", [[poli], R0]));
      if (aS > 4 * aR) yS.push([poli]);
      else if (aR > 4 * aS) yR.push([poli]);
      else {
        var ps = _dPc("intersection", [[poli], S0]), pr = _dPc("intersection", [[poli], R0]);
        if (ps.length) yS.push(ps);
        if (pr.length) yR.push(pr);
      }
      yield;
    }
    var solU = yS.length ? _dPc("union", yS) : []; yield;
    return { sol: solU, sag: yR.length ? _dPc("union", yR) : [], kapsam: K };
  } catch (e) {
    return { sol: S0, sag: R0, kapsam: K };
  }
}
// Hattı bandı ikiye kesen ince şerit (km) — ~10 m; kendisi kararsız kalır.
var _D_HAT_KESIK_KM = 0.01;
// polygon-clipping 0.15.7 kıl payı çakışan kenarlarda ara sıra "Unable to pop()
// SweepEvent" fırlatıyor (ölçüldü: aynı girdiyle bir koşuda geçip ötekinde
// düştü). Önce olduğu gibi, düşerse 1e-6 dereceye (~10 cm) yuvarlanmış girdiyle
// bir kez daha denenir; o da düşerse hata yukarı fırlar (çağıran atlar ve sayar).
// Yuvarlanmış girdiyle de düştüğü ölçüldü (d1923-tr-sscb-ermenistan, Arpaçay
// köşesi [43.6525, 40.5294]) ⇒ üçüncü deneme 1e-5 derece (~1 m).
function _dYuvarlaK(k) {
  var y = function (g) { return Array.isArray(g[0]) ? g.map(y) : [Math.round(g[0] * k) / k, Math.round(g[1] * k) / k]; };
  return y;
}
var _dYuvarla = _dYuvarlaK(1e6), _dYuvarla5 = _dYuvarlaK(1e5), _dYuvarla4 = _dYuvarlaK(1e4);
function _dKoseSay(g) {
  if (typeof g[0] === "number") return 1;
  for (var i = 0, n = 0; i < g.length; i++) n += _dKoseSay(g[i]);
  return n;
}
function _dPc(islem, girdiler) {
  var pc = window._dPcKucuk && _dKoseSay(girdiler) < 1500 ? window._dPcKucuk : window.polygonClipping;
  try { return pc[islem].apply(null, girdiler); }
  catch (e) {
    try { return pc[islem].apply(null, girdiler.map(_dYuvarla)); }
    catch (e2) { return pc[islem].apply(null, girdiler.map(_dYuvarla5)); }
  }
}
var _D_SURE_ILETI = "sure-siniri", _dAsilanIz = {};
var _D_KIRINTI_KM2 = [0.1, 1];
function _dKirintisiz(parcalar, km2) {
  return parcalar.map(function (mp) {
    return mp.filter(function (p) { return p.length && _dHalkaKm2(p[0]) >= km2; })
             .map(function (p) { return p.filter(function (r) { return _dHalkaKm2(r) >= km2; }); });
  }).filter(function (mp) { return mp.length; });
}
function _dHalkaKm2(r) {
  if (!r || r.length < 3) return 0;
  var a = 0;                                   // eş alanlı silindirik: (boylam, sin enlem)
  for (var i = 0, j = r.length - 1; i < r.length; j = i++) {
    a += (r[i][0] - r[j][0]) * (Math.sin(r[i][1] * Math.PI / 180) + Math.sin(r[j][1] * Math.PI / 180));
  }
  return Math.abs(a / 2) * Math.PI / 180 * 6371 * 6371;
}
function _dDuzAlan(mp) {
  return mp.reduce(function (t, p) {
    return t + p.reduce(function (u, r, i) { return u + (i ? -1 : 1) * _dHalkaKm2(r); }, 0);
  }, 0);
}
// Toplu işlem düşerse (çok sayıda kıl payı parça: "Unable to find segment",
// ölçüldü post-it #267, Slovakya gövdesi) parça parça uygulanır. Gövde hiç
// yazılamazsa veren taraf kesilmiş, alan taraf eski kalır = haritada DELİK.
function* _dPcDayanikli(islem, govde, parcalar) {
  var iz = islem + ":" + _dGovdeSayisi(govde) + ":" + parcalar.map(_dGovdeSayisi).join(",");
  function kirintisiz(km2) { return [_dYuvarla(govde)].concat(_dKirintisiz(parcalar, km2).map(_dYuvarla)); }
  // `sonda`: uzayan kesimin takılıp takılmadığını ölçen ikinci yol (bkz. _dIsciKos)
  var asil = { is: "pc", a: [islem, [govde].concat(parcalar)],
               sonda: function () { return { is: "pc", a: [islem, kirintisiz(_D_KIRINTI_KM2[0])] }; } };
  try {
    if (_dAsilanIz[iz]) throw new Error(_D_SURE_ILETI);     // geçen sefer asıldı: sınırı bir daha bekleme
    return yield asil;
  } catch (e) {
    if (e && e.message === _D_SURE_ILETI) _dAsilanIz[iz] = 1;
    // Kırıntısız ikinci yol (30.12.2026): düşüren de sonsuza sokan da yamaların
    // kıl payı kırıntılarıdır. Ölçüldü (1999-12-10, ABD gövdesi 25.524 köşe − 819
    // parça): olduğu gibi 7 dakikada bitmiyor, 0,1 km²'den küçük parçalar (662'si,
    // toplam alanın binde 2'sinden azı) atılınca 0,4 sn.
    for (var ki = 0; ki < _D_KIRINTI_KM2.length; ki++) {
      try {
        var ks = ki === 0 && asil.sondaV ? asil.sondaV : yield* _dPcA(islem, kirintisiz(_D_KIRINTI_KM2[ki]));
        // Sağlama: kütüphane hata vermeden de bozuk halka döndürebilir. Sonucun alanı
        // gövde ± yama toplamının dışındaysa kullanılmaz.
        var A0 = _dDuzAlan(govde), P0 = parcalar.reduce(function (t, m) { return t + _dDuzAlan(m); }, 0), A1 = _dDuzAlan(ks), pay = 1 + A0 * 1e-4;
        if (A1 >= A0 - (islem === "difference" ? P0 : 0) - pay && A1 <= A0 + (islem === "union" ? P0 : 0) + pay) return ks;
      } catch (e5) { }
    }
    // Yedek yol YALNIZ Karpat kutusuna değen parçalar için (MAC ölçümü 18.12.2026:
    // sınırsız yedek, main'de atlanan büyük gövdelere binlerce parçayı 85 ms/parça
    // ekleyip 2000 yaslamasını 42 sn'den 23 dk üstüne çıkardı). Kutuya değen parça
    // yoksa main'deki davranış: hata yukarı fırlar, çağıran gövdeyi atlar.
    var kutuluParca = [];
    parcalar.forEach(function (mp) {
      mp.forEach(function (poli) {
        if (_dKutuDeger(_dKutu([poli]), _D_UCUNCU_KUTU)) kutuluParca.push(poli);
      });
    });
    if (!kutuluParca.length) throw e;
    var kt = _dKutu(kutuluParca);
    // Yalnız parçalara KUTUSU değen poligonlar işlenir (MultiPolygon'un poligonları
    // ayrıktır; değmeyen poligon sonucu değiştirmez).
    var yakin = _dKutudakiler(govde, kt), uzak = [];
    if (yakin !== govde) {
      var set = {};
      yakin.forEach(function (p) { set[_dPoliAnahtar(p)] = 1; });
      uzak = govde.filter(function (p) { return !set[_dPoliAnahtar(p)]; });
    }
    // Her parçadan sonra yield (tek dilimde birikmez); 4 sn sınırı yield'lerin
    // arasını SAYMAZ, yalnız gerçek kesim süresini toplar.
    var sonuc = yakin, atlanan = 0, harcanan = 0;
    for (var i = 0; i < kutuluParca.length; i++) {
      if (harcanan > 4000) { atlanan += kutuluParca.length - i; break; }
      var q = { is: "pc", a: [islem, [sonuc, [kutuluParca[i]]]], ms: 0 };
      try { sonuc = yield q; } catch (e2) { atlanan++; }
      harcanan += q.ms;
      yield;
    }
    if (atlanan) console.warn("D YASLAMA: " + islem + " — " + atlanan + " parça atlandı");
    return uzak.length ? sonuc.concat(uzak) : sonuc;
  }
}
function _dPoliAnahtar(p) { var r = p[0]; return r.length + ":" + r[0] + ":" + r[r.length >> 1]; }
// EN DAR ŞERİT KARAR VERİR — ve bunu O GÜN AKTİF BÜTÜN HATLAR BİRLİKTE yapar:
// genişlikler dardan genişe gezilir; bir noktayı ilk kapsayan (en dar) şerit
// hangi hattın hangi yanıysa o karar verir, sonraki (daha geniş) şeritler o
// noktaya dokunamaz. O genişlikte iki yana birden düşen nokta (kıvrım kaması)
// da "kapsandı" sayılır ve karar verilmemiş kalır (yanlış boyanmaz).
// Neden hat hat değil de küme: tek hattın 100 km'lik uç şeridi KOMŞU hattın
// alanına giriyordu — TR–Bulgaristan'ın Bulgar yakası şeridi Meriç'in Türk
// yakasındaki TBMM gövdesini Bulgaristan'a veriyordu. Ölçüldü (1923-09-01,
// hattan 5 km): yamanın yanlışa çevirdiği 33 noktanın 29'u bu komşu çakışması.
// Neden genişlikler düz birleştirilmiyor: geniş dikdörtgen/kamalar kıvrık hatta
// karşı yakaya taşıp yakındaki doğru kararı bozuyordu (aynı ölçüm).
var _dKumeOnbellek = {};
function* _dSeritTekOnbellekliAdim(kayit, w, oran) {
  oran = oran || _D_SADE_ORAN;
  var a = kayit.id + "@" + w + (oran === _D_SADE_ORAN ? "" : "~" + oran);
  // Yarıda kesilen hesap önbelleğe YAZILMAZ (yalnız tamamlanan sonuç yazılır).
  if (!_dSeritOnbellek[a]) _dSeritOnbellek[a] = _dKapaliUlkeHalkasi(kayit)
    ? _dHalkaSeridi(kayit.hat, w)
    : yield* _dSeritTekA(_dSadelestir(kayit.hat, w * oran), w);
  return _dSeritOnbellek[a];
}
function _dSeritTekOnbellekli(kayit, w) { return _dSur(_dSeritTekOnbellekliAdim(kayit, w)); }
// Şerit, hattın w/10 km toleransla sadeleştirilmiş hâlinden kurulur. Hatta
// w/10'dan yakın bölge her zaman bir önceki (dar) genişliğin kapsamındadır
// (_D_SERIT_KM'de ardışık oran ≤ 2,5 < 10) ve _dSeritlerKume onu zaten düşer ⇒
// sadeleştirme hattın yakınında renk kararını değiştirmez, uzakta ≤ w/10 kaydırır.
// Ölçüldü (1923-09-01, 4 aile, 82 hat): şerit kurulumu 64,5 sn sürüyordu
// (d1923-de-at@100, 358 köşe: 3,7 sn); dar hat 1 km'de 0,1 km toleransla kalır.
var _D_SADE_ORAN = 0.1;
// Kütüphane bir genişlikte düşerse o hat orada yaslanmıyor, sınır boyunca tarak gibi
// dişler kalıyordu (Angola–Kuzey Rodezya 1914). Aynı genişlik biraz daha sade hatla
// yeniden denenir; oran bir önceki genişliğin kapsamını (≥ 0,4·w) aşmadığı için
// hattın yakınındaki karar yine değişmez.
var _D_SADE_YEDEK = [0.1, 0.16, 0.24, 0.33];
function _dSadelestir(h, tolKm) {              // Douglas–Peucker, yerel km izdüşümü
  if (h.length < 3 || !(tolKm > 0)) return h;
  var kx = 111.32 * Math.cos(h[0][1] * Math.PI / 180), ky = 110.57;
  var p = h.map(function (c) { return [c[0] * kx, c[1] * ky]; });
  var tut = new Array(h.length); tut[0] = tut[h.length - 1] = true;
  var yigin = [[0, h.length - 1]];
  while (yigin.length) {
    var ab = yigin.pop(), a = ab[0], b = ab[1], enUzak = -1, enI = -1;
    var dx = p[b][0] - p[a][0], dy = p[b][1] - p[a][1], L2 = dx * dx + dy * dy;
    for (var i = a + 1; i < b; i++) {
      var t = L2 ? ((p[i][0] - p[a][0]) * dx + (p[i][1] - p[a][1]) * dy) / L2 : 0;
      t = Math.max(0, Math.min(1, t));
      var ex = p[a][0] + t * dx - p[i][0], ey = p[a][1] + t * dy - p[i][1], d = ex * ex + ey * ey;
      if (d > enUzak) { enUzak = d; enI = i; }
    }
    if (enI >= 0 && enUzak > tolKm * tolKm) { tut[enI] = true; yigin.push([a, enI], [enI, b]); }
  }
  return h.filter(function (c, i) { return tut[i]; });
}
// Küçük eksklav halkası (Llivia, 14,6 km çevre) geniş şeridin toleransında sadeleşince
// 2-3 köşeye çöker: içi kalmaz, şerit ya kurulamaz ya da iki yanı rastgele verir.
// O genişlik atlanır; halkanın çevresini zaten dar genişlikler belirler.
function _dHalkaCoktu(k, w) {
  var h = k.hat, son = h[h.length - 1];
  if (h.length < 4 || h[0][0] !== son[0] || h[0][1] !== son[1] || _dKapaliUlkeHalkasi(k)) return false;
  return _dSadelestir(h, w * _D_SADE_ORAN).length < 4;
}
// MultiPolygon koordinatının kutusu [minx, miny, maxx, maxy] ve iki kutunun değmesi.
function _dKutu(mp) {
  var k = [Infinity, Infinity, -Infinity, -Infinity];
  mp.forEach(function (p) { (p && p[0] || []).forEach(function (c) {   // DENETIM-1111: boş poligon
    if (c[0] < k[0]) k[0] = c[0]; if (c[1] < k[1]) k[1] = c[1];
    if (c[0] > k[2]) k[2] = c[0]; if (c[1] > k[3]) k[3] = c[1];
  }); });
  return k;
}
function _dKutuDeger(a, b) { return a[0] <= b[2] && b[0] <= a[2] && a[1] <= b[3] && b[1] <= a[3]; }
// MultiPolygon'un kutusu kt'ye değen poligonları (D-KATMAN-HIZ-1218). Kutusu değmeyen
// poligonun hiçbir kenarı kt içindeki şekle değemez ⇒ kesişim/fark sonucu aynıdır.
// Poligon kutuları gövde nesnesiyle birlikte yaşar (WeakMap; gövde düşünce düşer).
var _dPoliKutu = typeof WeakMap === "function" ? new WeakMap() : null;
function _dKutudakiler(mp, kt) {
  if (!mp || !mp.length || !(kt[0] <= kt[2])) return mp || [];
  var out = [];
  for (var i = 0; i < mp.length; i++) {
    var p = mp[i], k = _dPoliKutu && _dPoliKutu.get(p);
    if (!k) { k = _dKutu([p]); if (_dPoliKutu) _dPoliKutu.set(p, k); }
    if (_dKutuDeger(k, kt)) out.push(p);
  }
  return out.length === mp.length ? mp : out;
}
// HIZ2-0101 — YEREL GÖVDE. Dev gövdenin (20-25 bin köşe) tamamı her küçük şeritle ayrı ayrı
// kesiliyordu (1951: 2.560 kesişime 11,6 milyon köşe). kt kutusuna değmeyen delik düşer; kutunun aynı
// yanında (batı/doğu/güney/kuzey) art arda duran köşelerin yalnız ilki ve sonuncusu kalır: aradaki
// kenarlar da kestirme de o yarı düzlemdedir, kutuya değmez; kutuya değen kenarlar KENDİ
// uçlarıyla durur ⇒ kutunun içi aynıdır. Yalnız sonucu kt içinde kalan kesimde kullanılır.
function _dYerel(mp, kt) {
  var pay = 0.01, a = kt[0] - pay, b = kt[1] - pay, c = kt[2] + pay, d = kt[3] + pay;
  var yakin = _dKutudakiler(mp, kt), out = [];
  for (var i = 0; i < yakin.length; i++) {
    var p = yakin[i], q = [];
    for (var ri = 0; ri < p.length; ri++) {
      var r = _dZincirKis(p[ri], a, b, c, d);
      if (r.length >= 4) q.push(r); else if (!ri) break;      // dış halka kutuya hiç değmiyor
    }
    if (q.length) out.push(q);
  }
  return out;
}
function _dZincirKis(r, a, b, c, d) {
  var n = r.length;
  if (n < 60) return r;                                        // küçük halkada kazanç yok
  function yan(k) { return (k[0] < a ? 1 : k[0] > c ? 2 : 0) | (k[1] < b ? 4 : k[1] > d ? 8 : 0); }
  var y = [r[0]], i = 0;
  while (i < n - 1) {
    var ort = yan(r[i]) & yan(r[i + 1]), j = i + 1;
    while (ort && j < n - 1 && (ort & yan(r[j + 1]))) ort &= yan(r[++j]);
    y.push(r[j]); i = j;
  }
  return y;
}
// Büyüyen pay (dağıtılmış parçaların birleşimi): yeni parçaya kutusu değmeyen poligonları o
// parçanın kesimine de birleşimine de girmez, olduğu gibi durur (pay zaten kesim çıktısıdır: ayrık).
function* _dPayDus(g, pay) {
  var yakin = pay ? _dYerel(pay, _dKutu(g)) : [];
  return yakin.length ? yield* _dPcA("difference", [g, yakin]) : g;
}
function* _dPayKat(pay, g) {
  if (!pay) return g;
  var kt = _dKutu(g), yakin = [], uzak = [];
  pay.forEach(function (p) { (_dKutudakiler([p], kt).length ? yakin : uzak).push(p); });
  return yakin.length ? (yield* _dPcA("union", [yakin, g])).concat(uzak) : uzak.concat(g);
}
// Engelleri tek tek düşer. Biri düşmüyorsa 1e-4 dereceye (~10 m) yuvarlanmış hâliyle
// denenir; o da olmazsa hata yukarı çıkar (engeli atlamak komşu hattın yerini verirdi).
function* _dSiraylaDusAdim(g, engel) {
  for (var i = 0; i < engel.length && g.length; i++) {
    var yakin = _dYerel(engel[i], _dKutu(g));
    if (!yakin.length) continue;
    try { g = yield* _dPcA("difference", [g, yakin]); }
    catch (e) { g = yield* _dPcA("difference", [_dYuvarla4(g), _dYuvarla4(yakin)]); }
    yield;
  }
  return g;
}
var _dKumeYarim = {};       // küme (sıralı kimlikler) → { "hat sırası@genişlik": {sol, sag} }
function _dSeritlerKume(kayitlar) { return _dSur(_dSeritlerKumeAdim(kayitlar)); }
// `on` verilirse yalnız on.sonuc'taki hatların şeridi biter (on.kapsam: onlara engel olabilenler,
// yalnız kapsamları kurulur). Hattın sonucu yalnız kutusu değen hatlara bağlıdır ⇒ bütün kümeninkiyle
// aynıdır; biten kesimler `yarim`da kalır, tam küme onları yeniden kesmez (HIZ2-0101).
function* _dSeritlerKumeAdim(kayitlar, on) {
  var anahtar = kayitlar.map(function (k) { return k.id; }).sort().join(",");
  if (_dKumeOnbellek[anahtar]) return _dKumeOnbellek[anahtar];
  // Yarıda bırakılan kümenin biten kesimleri saklanır: küme gövdeye bağlı değildir, aynı gün
  // çakışma düzeltmesiyle yeniden planlanınca kaldığı yerden sürer (YASLAMA-HIZ-3012).
  var sira = kayitlar.map(function (k) { return k.id; }).join(",");
  if (!_dKumeYarim[sira]) {
    if (Object.keys(_dKumeYarim).length > 200) _dKumeYarim = {};
    _dKumeYarim[sira] = {};
  }
  var yarim = _dKumeYarim[sira];
  var sonuc = {}, kapsanan = [], dusen = [];
  kayitlar.forEach(function (k) { if (!on || on.sonuc[k.id]) sonuc[k.id] = { sol: [], sag: [] }; });
  // Aynı kimliği taşıyan parçalar şerit önbelleğini paylaşır ⇒ aralarında sıralı kalırlar.
  var gruplar = _dGrupla(kayitlar.length, function (i) { return kayitlar[i].id; })
    .filter(function (g) { return !on || on.kapsam[kayitlar[g[0]].id]; });
  for (var wi = 0; wi < _D_SERIT_KM.length; wi++) {
    var kapsamlar = yield* _dHepsi(gruplar.map(function (g) { return genislik(g, wi, _D_SERIT_KM[wi]); }));
    // Aynı genişlikte iki hattın ikisi de aynı noktayı isteyebilir (iki hattan
    // eşit uzaklık) — o nokta ikisine de verilir, gövde birleştirmesi
    // (_dYaslaGuncelle §2) kaynak başına ilk alanı tutar.
    kapsanan = kapsanan.concat([].concat.apply([], kapsamlar)
      .sort(function (a, b) { return a.ki - b.ki; }));
  }
  function* genislik(grup, wi, w) {
    var buKapsam = [];
    for (var gi = 0; gi < grup.length; gi++) {
      var ki = grup[gi], k = kayitlar[ki];
      if (wi > 0 && _D_SERIT_KM[wi - 1] >= _dSeritAzamiKm(k)) continue;   // C: hata payının ötesi
      if (_dHalkaCoktu(k, w)) continue;        // küçük eksklav halkası bu genişlikte anlamsız
      if (!sonuc[k.id] && wi === _D_SERIT_KM.length - 1) continue;        // en geniş kapsam kimseye engel değil
      try {
        var s = null;
        for (var oi = 0; !s; oi++) {
          try { s = yield* _dSeritTekOnbellekliAdim(k, w, _D_SADE_YEDEK[oi]); }
          catch (e0) { if (oi === _D_SADE_YEDEK.length - 1) throw e0; }
        }
        // Önceki genişliklerin kapsamından YALNIZ kutusu değenler düşülür —
        // değmeyen parça farkı değiştirmez. Eskiden bütün hatların tek
        // birleşimi kullanılıyordu: Avrupa aileleri eklenince (85 aday)
        // 1923-09-01 yaslaması 275 sn sürdü (ölçüldü, 24 Eylül 2026).
        var kt = _dKutu(s.kapsam);
        if (!sonuc[k.id]) { if (s.kapsam.length) buKapsam.push({ ki: ki, kt: kt, g: s.kapsam }); continue; }
        var biten = yarim[ki + "@" + w], yS = biten && biten.sol, yR = biten && biten.sag;
        if (!biten) {
          // Kutusu değen kapsamın da yalnız kutuya değen poligonları (D-KATMAN-HIZ-1218):
          // ötekiler şeritle kesişmez, birleşimi boşuna büyütürdü.
          var engel = kapsanan.filter(function (c) { return _dKutuDeger(c.kt, kt); })
                              .map(function (c) { return _dYerel(c.g, kt); })
                              .filter(function (g) { return g.length; });
          try {
            var E = engel.length > 1 ? (yield* _dPcA("union", engel)) : engel[0];
            yield;
            yS = E ? (yield* _dPcA("difference", [s.sol, E])) : s.sol;
            yR = E ? (yield* _dPcA("difference", [s.sag, E])) : s.sag;
          } catch (e1) {                         // birleşim düştü: engeller tek tek düşülür (sonuç aynıdır)
            yS = yield* _dSiraylaDusAdim(s.sol, engel);
            yR = yield* _dSiraylaDusAdim(s.sag, engel);
          }
          yarim[ki + "@" + w] = { sol: yS, sag: yR };
        }
        if (yS.length) sonuc[k.id].sol.push(yS);
        if (yR.length) sonuc[k.id].sag.push(yR);
        if (s.kapsam.length) buKapsam.push({ ki: ki, kt: kt, g: s.kapsam });
      } catch (e) { dusen.push(k.id + "@" + w); }
      yield;
    }
    return buKapsam;
  }
  if (dusen.length) console.warn("D YASLAMA: şerit kurulamadı (atlandı): " + dusen.join(", "));
  yield* _dHepsi(gruplar.map(function* (grup) {
    for (var ri = 0; ri < grup.length; ri++) {
      var r = sonuc[kayitlar[grup[ri]].id];
      if (!r) continue;
      r.sol = r.sol.length ? (yield* _dPcA("union", r.sol)) : [];
      r.sag = r.sag.length ? (yield* _dPcA("union", r.sag)) : [];
      yield;
    }
  }));
  if (on) return sonuc;
  sonuc.anahtar = anahtar;
  _dKumeOnbellek[anahtar] = sonuc;
  delete _dKumeYarim[sira];
  return sonuc;
}

var _dYamaOnbellek = {};    // kayit.id|solGövde|sağGövde → [{g, kimden, kime, renk}]
var _dYaslaImza = null;
var _dYaslananlar = {};     // o an gövdesi hatta yaslanmış kayıt id'leri
var _dOsmDegisti = false;   // osmanli kaynağı bizim elimizden mi geçti?
var _dDevletDegisti = false; // devlet kaynağı bizim elimizden mi geçti?
var _dVasDegisti = false;    // vassal (tâbi) kaynağı bizim elimizden mi geçti? (TABI-GOVDE-1004)
var _dYaslaSon = {};        // son düzeltilmiş gövdeler {hk: MultiPolygon koordinatı}

// Taban app.js'in kaynağa SON yazdığı veridir (`devletSonVeri`): tâbi tonu, çakışma
// giderme ve rötuş korunur. Yalnız `yeni[hk]` verilen devletlerin geometrisi değişir.
// (Eskiden ham `p.ft`lerden yeniden kuruluyordu ve üçü de siliniyordu.)
function _dDevletKaynaginiYaz(gun, yeni) {
  if (!devletSonVeri) return;
  var fs = devletSonVeri.features.map(function (f) {
    var id = f.properties && f.properties.id;
    return yeni[id] ? { type: "Feature", properties: f.properties,
                        geometry: { type: "MultiPolygon", coordinates: yeni[id] } } : f;
  });
  harita.getSource("devlet").setData({ type: "FeatureCollection", features: fs });
}
function _dOsmanliKaynaginiYaz(geo) {
  var d = donemler[aktifDonem];
  var veri = geo ? { type: "FeatureCollection", features: [{ type: "Feature", properties: {},
                     geometry: { type: "MultiPolygon", coordinates: geo } }] }
                 : (d.o ? tekVeri(d.o) : petekVerisi(d));
  harita.getSource("osmanli").setData(veri);
  return veri;
}
// İmparatorluk halesi Osmanlı + tâbi gövdelerinin dış çerçevesidir; ham gövdede kalırsa
// yaslanan sınırın gerisinde eski petek kenarı koyu bir iz bırakır (Split 1900, #508).
function _dHaleYaz(osm, vas) {
  if (!harita.getSource("imparatorluk")) return;
  var d = donemler[aktifDonem];
  osm = osm || (d.o ? tekVeri(d.o) : petekVerisi(d));
  vas = vas || (d.v ? tekVeri(d.v) : bosVeri());
  harita.getSource("imparatorluk").setData({ type: "FeatureCollection", features: (osm.features || []).concat(vas.features || []) });
}
// PAKET-0076-TABI-GOVDE-1004 — `_dOsmanliKaynaginiYaz` ile aynı desen; null ⇒ app.js'in hâli.
function _dVassalKaynaginiYaz(geo) {
  var d = donemler[aktifDonem];
  var veri = geo ? { type: "FeatureCollection", features: [{ type: "Feature", properties: {},
                     geometry: { type: "MultiPolygon", coordinates: geo } }] }
                 : (d && d.v ? tekVeri(d.v) : bosVeri());
  harita.getSource("vassal").setData(veri);
  return veri;
}

// EŞZAMANLI giriş — denetim/ölçüm betikleri bunu çağırıp sonucu HEMEN okur
// (SINIR-D-*-0077-olc.js). Davranışı 24 Eylül öncesiyle aynıdır.
function _dYaslaGuncelle(gun) {
  _dYaslaBirak();                          // sürmekte olan dilimli iş varsa bırakılır
  var is = _dYaslaHazirla(gun);
  if (is) _dSur(is);
}
// DİLİMLİ giriş — haritanın kendisi (guncelle sarmalayıcısı, görünüm anahtarı,
// katman kurulumu) bunu çağırır. Aynı üreteç `_D_YASLA_DILIM_MS`lik dilimlerle
// sürülür, aralarda tarayıcı çizer ve kullanıcıya cevap verir. Yeni bir gün/imza
// gelirse eski iş BIRAKILIR (önbelleğe yazdığı şeritler kaybolmaz); aynı imza
// gelirse hiçbir şey yapılmaz, iş sürer. İş bitene kadar ekranda bir önceki
// hâl (ya da app.js'in ham gövdesi) durur — yarım yaslanmış bir gövde YAZILMAZ,
// sonuç tek seferde uygulanır.
var _D_YASLA_DILIM_MS = 25;
var _dYaslaIsi = null;
// Ölçü (konsoldan okunur): son işin dilim sayısı, en uzun dilim ve en uzun TEK
// adım (ms) — ana iş parçacığının yaslama yüzünden en uzun donması `dilimMax`tır.
var _dYaslaOlcu = { dilim: 0, dilimMax: 0, adimMax: 0, asilan: 0, basla: 0, sure: 0 };
// Sıradaki dilim MessageChannel ile kurulur: setTimeout gizli sekmede saniyede
// bire kısılır (ölçüldü: 25 ms'lik dilimlerle hesap dakikalarca sürdü) ve iç içe
// çağrıda 4 ms'ye kıstırılır. postMessage görevi kısılmaz; aralarda tarayıcı
// çizer ve olayları işler.
var _dYaslaKanal = null;
function _dYaslaSonraki(fn) {
  if (typeof MessageChannel === "undefined") { setTimeout(fn, 0); return; }
  if (!_dYaslaKanal) {
    _dYaslaKanal = new MessageChannel();
    _dYaslaKanal.port1.onmessage = function () { var f = _dYaslaKanal.bekleyen; _dYaslaKanal.bekleyen = null; if (f) f(); };
  }
  _dYaslaKanal.bekleyen = fn;
  _dYaslaKanal.port2.postMessage(0);
}
// 🆕 KUTU-D-1014 (0077 H-0015 · H-0065 · H-0084, Emre: "Türkiye-İran sınırında iki
// çizgi", "Bulgaristan D sınırına renkler tam oturmuyor"). ÖLÇÜLDÜ (yerel önizleme,
// 1923-09-01): yaslama 47,4 sn sürüyor (1017 dilim, en uzun tek adım 2,37 sn) ve bu
// sürede ekranda HAM gövde duruyor — Emre'nin gördüğü kenar bu. Kalıcı çare (önceden
// hesaplanmış gövde ya da Worker) Emre'nin kararına sunuldu; bu arada kullanıcı ham
// görüntünün GEÇİCİ olduğunu bilsin diye haritanın köşesinde bir gösterge yanar.
// Kısa iş yazı yakmaz (01.01.2027, Emre: 1683 civarında yazı telefonda hep açıktı; her gün değişimi işi
// yeniden başlatıyordu): ekrandaki sınır aralıksız `_D_YAZI_GEC_MS` ham kaldıysa bildirim yanar, gün
// değişimi bu süreyi sıfırlamaz. Oynatırken ve günler art arda değişirken bildirim küçük bir simgedir
// (dokununca açılır); aynı günde beklenince yazı çıkar. Yandıysa en az 1 sn durur (kırpışmasın).
var _D_YAZI_GEC_MS = 1500, _D_YAZI_AKIS_MS = 5000, _D_YAZI_EN_AZ_MS = 1000;
var _dYazi = { ister: false, hamdan: 0, sondu: -1e9, kip: null, acildi: 0, zaman: null, gun: null, gunAni: 0, akis: false };
function _dYaziGun(gun) {
  if (gun === _dYazi.gun) return;
  var t = performance.now();
  _dYazi.akis = _dYazi.gun !== null && t - _dYazi.gunAni < _D_YAZI_AKIS_MS;
  _dYazi.gun = gun; _dYazi.gunAni = t;
}
function _dYaslaGosterge(acik) {
  var t = performance.now();
  // İş yenisiyle değişirken bildirim aynı anda kapatılıp istenir: 50 ms'den kısa ara ham süreyi bölmez.
  if (acik && !_dYazi.ister && t - _dYazi.sondu > 50) _dYazi.hamdan = t;
  if (!acik && _dYazi.ister) _dYazi.sondu = t;
  _dYazi.ister = !!acik;
  _dYaziBak();
}
function _dYaziBak() {
  var t = performance.now(), y = _dYazi, oynar = typeof zamanlayici !== "undefined" && !!zamanlayici;
  var simge = oynar || (y.akis && t - y.gunAni < _D_YAZI_AKIS_MS), kip = null, sonra = 0;
  if (y.ister && (y.kip || t >= y.hamdan + _D_YAZI_GEC_MS)) {
    kip = simge ? "simge" : "yazi";
    if (simge) sonra = oynar ? 1000 : y.gunAni + _D_YAZI_AKIS_MS - t;      // akış durunca yazıya döner
  } else if (y.ister) sonra = y.hamdan + _D_YAZI_GEC_MS - t;
  else if (y.kip && t < y.acildi + _D_YAZI_EN_AZ_MS) { kip = y.kip; sonra = y.acildi + _D_YAZI_EN_AZ_MS - t; }
  clearTimeout(y.zaman);
  y.zaman = sonra > 0 ? setTimeout(_dYaziBak, sonra + 5) : null;
  if (kip === y.kip) return;
  if (!y.kip) y.acildi = t;
  y.kip = kip;
  _dYaziCiz(kip);
}
function _dYaziCiz(kip) {                      // null | "simge" | "yazi"
  try {
    var el = document.getElementById("d-yasla-gosterge");
    if (!kip) { if (el) { el.style.display = "none"; el.classList.remove("acik"); el.setAttribute("aria-expanded", "false"); } return; }
    if (!el) {
      // İki metin de çeviri sözlüğünün anahtarıdır: her biri tek düğümde, harfi harfine durur.
      el = document.createElement("button");
      el.type = "button";
      el.id = "d-yasla-gosterge";
      el.title = "Bu sürede sınır renkleri hatta henüz oturmamış (ham) görünür; hesap bitince kendiliğinden düzelir.";
      el.innerHTML = '<span class="im" aria-hidden="true">◐</span><span class="uzun"></span>';
      el.lastChild.textContent = "◐ Renkler belgeli (D) sınır hatlarına yaslanıyor…";
      el.setAttribute("aria-expanded", "false");
      el.addEventListener("click", function () { el.setAttribute("aria-expanded", String(el.classList.toggle("acik"))); });
      harita.getContainer().appendChild(el);
    }
    el.className = "d-yasla-gosterge" + (kip === "simge" ? " simge" : "") + (el.classList.contains("acik") ? " acik" : "");
    el.style.display = "";
  } catch (e) { }
}
// EKRANDA OTURMUŞ OLAN (01.01.2027): {gun, ad: hat kimlikleri} — yaslanmış gövdesi şu an kaynaklarda duran
// hatlar. Kural: bir kez oturmuş gövde AYNI GÜN hama dönmez. Çakışma düzeltmesi ya da inen veri dilimi
// kaynakları yeniden yazarken bizden geçmiş kaynakların ham hâli TUTULUR, eski görüntü durur; yeni
// gövdelerle koşan ilk tur taşınan hatların hepsini işleyip doğrudan yazar.
var _dOturan = null, _dYazimNo = 0;
function _dYaslaYaz(gun, sonuc, atlanan, ad) {
  _dYaslaUygula(gun, sonuc, atlanan);
  _dOturan = { gun: gun, ad: ad }; _dYazimNo++;
}
function _dAdlar(isler) { var o = {}; isler.forEach(function (x) { o[x.kayit.id] = 1; }); return o; }
function _dTutulaniYaz(t) {
  Object.keys(t || {}).forEach(function (ad) { var k = harita.getSource(ad); if (k) k.setData(t[ad]); });
}
// `ciz` app.js'in kaynakları yazan çağrısıdır; `tut`: aynı günün yenilenmesi, ham hâl ekrana basılmasın.
function _dCizSarmala(ciz, tut) {
  var o = _dOturan, r, sok = [], tutulan = {}, n = 0, eski = (_dYaslaIsi && _dYaslaIsi.plan.tutulan) || {};
  tut = tut && o && o.gun === suanki;
  if (o) [["devlet", _dDevletDegisti], ["osmanli", _dOsmDegisti], ["vassal", _dVasDegisti], ["dolgu", _dDolguDegisti]].forEach(function (q) {
    var k = (q[1] || eski[q[0]]) && harita.getSource(q[0]);
    if (!k) return;
    var oz = Object.prototype.hasOwnProperty.call(k, "setData"), asil = k.setData;
    k.setData = function (v) { n++; if (tut) { tutulan[q[0]] = v; return k; } delete eski[q[0]]; return asil.apply(k, arguments); };
    sok.push(function () { if (oz) k.setData = asil; else delete k.setData; });
  });
  try { r = ciz(); } finally { sok.forEach(function (f) { f(); }); }
  if (o && !n) o.gun = suanki;                 // kaynaklara dokunulmadı: oturmuş gövdeler duruyor
  else if (!tut) { _dOturan = null; _dTutulaniYaz(eski); if (_dYaslaIsi) _dYaslaIsi.plan.tutulan = null; }   // yeni günün yazmadığı kaynak da hama döner
  return { r: r, tutulan: tut && n ? tutulan : null };
}
function _dYaslaYenidenPlanla(tutulan) {
  if (!tutulan) { _dYaslaPlanla(suanki); return; }
  var is = _dYaslaIsi, no = _dYazimNo;
  tutulan = Object.assign({}, is && is.plan.tutulan, tutulan);
  _dYaslaImza = null;
  _dYaslaPlanla(suanki);
  if (_dYazimNo !== no) return;                // sonuç önbellekteydi, yazıldı
  if (_dYaslaIsi && _dYaslaIsi !== is) _dYaslaIsi.plan.tutulan = tutulan;
  else { _dTutulaniYaz(tutulan); _dOturan = null; }
}
function _dYaslaPlanla(gun) {
  if (typeof _atlama !== "undefined" && _atlama && _atlama.adim < 3) return;   // HIZ-3012: gövdeler henüz eski günün; kapı sonra planlar
  var plan = { gun: gun, tutulan: _dYaslaIsi && _dYaslaIsi.plan.tutulan }, eskiBasla = _dYaslaIsi && _dYaslaIsi.plan.yineleme ? _dYaslaOlcu.basla : 0;
  plan.sifirdan = !eskiBasla;
  plan.oturan = _dOturan && _dOturan.gun === gun ? _dOturan.ad : {};
  _dYaziGun(gun);
  var it = _dYaslaHazirla(gun, plan);
  if (!it) return;
  var is = { hazir: [{ it: it }], kurulu: false, plan: plan };
  _dYaslaIsi = is;
  _dIsciSira = [];                         // bırakılan işin bekleyen kesimleri koşmasın
  _dYaslaOlcu = { dilim: 0, dilimMax: 0, adimMax: 0, asilan: 0, basla: eskiBasla || performance.now(), sure: 0, gorunen: 0 };
  _dYaslaGostergeTazele();
  _dYaslaSur(is);
}
// GÖRÜNEN ALAN ÖNCE (HIZ2-0101): şeridi ekrana (+%10 pay) değen hatlar baştan sona işlenip haritaya
// yazılır, kalanı arkadan gelir. Yama bir gövdeden kestiğini aynı yazmada ötekine verir ⇒ iki
// komşu arasında delik ya da üst üste binme olmaz; işlenmemiş hat iki yanıyla ham durur.
// Hatların çoğu (%70'ten çok) ekrandaysa ya da iş küçükse ilk tur bütün hatlarla koşar: çakışma
// işçisini beklemeden yazar, bekleyen son tur aynı kesimleri önbellekten alır.
var _D_ON_ORAN = 0.7, _D_ON_EN_AZ = 60;
var _dYaslaGorulen = { imza: null, ad: {} };    // bu imzada haritaya yazılmış hatlar
// Biten pay ve gövdeler (kaynak başına son 3, telefonda 1): girdisi aynıysa kalan tur, kaydırma ve çakışma
// düzeltmesiyle yeniden planlanan iş yeniden kesmez. Tam iş bitince kaynak başına sonuncusu kalır:
// gün değişince yalnız değişen gövde yeniden birleştirilir, ötekilerin sonucu taşınır.
var _dYaslaBellek = { pay: {}, govde: {} };
function _dBellekBul(l, uyar) { return (l || []).filter(uyar)[0]; }
function _dBellekKoy(o, k, v) { o[k] = [v].concat(o[k] || []).slice(0, _dTelefon ? 1 : 3); }
function _dEkrandakiler(isler) {                // isler sırası → ekrana değiyor mu
  var b;
  try { b = harita.getBounds(); } catch (e) { return []; }
  var px = (b.getEast() - b.getWest()) * 0.1, py = (b.getNorth() - b.getSouth()) * 0.1;
  var ek = [b.getWest() - px, b.getSouth() - py, b.getEast() + px, b.getNorth() + py];
  return isler.map(function (x) {
    var k = x.disKutu || (x.disKutu = _dSeritDisKutu(x.kayit.hat));
    return [-360, 0, 360].some(function (o) { return _dKutuDeger([k[0] + o, k[1], k[2] + o, k[3]], ek); });
  });
}
// Yazı, iş sürerken ekrandaki bir hat henüz haritaya yazılmamışsa açıktır.
function _dYaslaGostergeTazele() {
  var p = _dYaslaIsi && _dYaslaIsi.plan;
  if (!p || !p.isler) { _dYaslaGosterge(false); return; }
  var gor = _dOturan && _dOturan.gun === p.gun ? _dOturan.ad : {}, ek = _dEkrandakiler(p.isler);
  _dYaslaGosterge(p.isler.some(function (x, i) { return ek[i] && !gor[x.kayit.id]; }));
}
// DAMGA: süren iş her an ekrandaki günün işidir. İmza değişince eski iş burada bırakılır (önbellekten
// dönen günde de: yoksa eski günün işi arkada sürer, kaydırmada onun günüyle yeniden planlanırdı);
// imza aynıysa yalnız günü tazelenir. Yazmadan önce `_dYaslaYazilir` günü bir kez daha sınar.
function _dYaslaBirak(devir) {                  // devir: tutulan ham hâli devralan yeni plan; yoksa yazılır
  var t = !devir && _dYaslaIsi && _dYaslaIsi.plan.tutulan;
  if (t) { _dTutulaniYaz(t); _dOturan = null; }
  _dYaslaIsi = null; _dIsciSira = [];
  _dYaslaGosterge(false);
}
function _dYaslaYazilir(plan, imza) {
  if (_dYaslaImza !== imza) return false;
  if (!plan || plan.gun === suanki) return true;
  _dYaslaImza = null;                           // o günün planı yeniden kurulsun, sonuç önbellektedir
  return false;
}
// İlk turun planı: {hat: işlenecek, sonuc: şeridi bitecek, kapsam: şeridi kurulacak} kimlik kümeleri
function _dOnPlan(isler, imza, oturan) {    // oturan: yaslanmış hâli ekranda duran, ilk turda yenilenecek hatlar
  var ek = _dEkrandakiler(isler), gor = _dYaslaGorulen.imza === imza ? _dYaslaGorulen.ad : {}, hat = {}, yeni = false;
  isler.forEach(function (x, i) {
    if (ek[i] && !gor[x.kayit.id]) yeni = true;
    if (oturan[x.kayit.id] && !gor[x.kayit.id]) yeni = true;
    if (ek[i] || gor[x.kayit.id] || oturan[x.kayit.id]) hat[x.kayit.id] = 1;
  });
  var n = isler.filter(function (x) { return hat[x.kayit.id]; }).length;
  if (!yeni) return null;
  if (isler.length < _D_ON_EN_AZ || n > isler.length * _D_ON_ORAN) isler.forEach(function (x) { hat[x.kayit.id] = 1; });
  function genislet(kume, sec) {                // kümeye + seçilenlere kutusu değen hatlar
    var out = Object.assign({}, kume);
    isler.forEach(function (x) {
      if (kume[x.kayit.id] && sec(x)) isler.forEach(function (z) {
        if (!out[z.kayit.id] && z.kumeAnahtar === x.kumeAnahtar && _dKutuDeger(x.disKutu, z.disKutu)) out[z.kayit.id] = 1;
      });
    });
    return out;
  }
  var sonuc = genislet(hat, function (x) { return x.ucuncu && x.ucuncu.length; });
  return { hat: hat, sonuc: sonuc, kapsam: genislet(sonuc, function () { return true; }) };
}
// Kaydırma/yakınlaştırma: görünen yere henüz işlenmemiş hat girdiyse sıra yeni görünene göre
// kurulur. Biten kesimler ve gövdeler önbelleklerdedir; son birleştirme de kaldığı yerden sürer.
var _dBakisZaman = 0, _dBakisBagli = false;
function _dYaslaBakis() {
  clearTimeout(_dBakisZaman);
  if (_dYaslaIsi) _dYaslaGostergeTazele();
  _dBakisZaman = setTimeout(function () {
    var is = _dYaslaIsi, p = is && is.plan;
    if (!p || !p.isler || p.gun !== suanki) return;
    var on = _dOnPlan(p.isler, p.imza, p.oturan);
    if (!on || (p.on && !Object.keys(on.hat).some(function (h) { return !p.on.hat[h]; }))) return;
    p.yineleme = true;
    _dYaslaImza = null;
    _dYaslaPlanla(p.gun);
  }, 250);
}
// Çakışma işçisi bitti ya da gövde verisi indi: aynı gün yeniden çizilir.
function _dYaslaYenidenCiz(ciz) {
  var t = _dCizSarmala(ciz, true).tutulan;
  _dYaslaImza = null;
  _dYaslaYenidenPlanla(t);
}
// `is.hazir`: koşmaya hazır kollar {it, yanit: {v | h}, bitti(yanit)}. Kol işçiye istek
// verince ya da `hepsi` ile alt kol açınca listeden çıkar, cevabı gelince geri girer.
// Kök kol (`bitti`siz) dönünce yaslama biter.
function _dYaslaKur(is) {
  if (is.kurulu || _dYaslaIsi !== is) return;
  is.kurulu = true;
  _dYaslaSonraki(function () { is.kurulu = false; _dYaslaSur(is); });
}
function _dYaslaSur(is) {
  if (_dYaslaIsi !== is) return;           // yerine yenisi geldi
  var t0 = performance.now(), o = _dYaslaOlcu, bitti = false;
  while (!bitti && is.hazir.length && performance.now() - t0 < _D_YASLA_DILIM_MS) {
    var kol = is.hazir[is.hazir.length - 1], a0 = performance.now(), y = kol.yanit, r = null, hata = null;
    kol.yanit = null;
    try { r = !y ? kol.it.next() : y.h ? kol.it.throw(y.h) : kol.it.next(y.v); } catch (e) { hata = e || new Error("?"); }
    var ad = performance.now() - a0;
    if (ad > o.adimMax) o.adimMax = ad;
    if (hata || r.done) {
      is.hazir.pop();
      if (kol.bitti) { kol.bitti(hata ? { h: hata } : { v: r.value }); continue; }
      if (hata) console.warn("D YASLAMA: dilimli hesap düştü:", hata);
      if (is.plan.tutulan && _dYaslaIsi === is) { _dTutulaniYaz(is.plan.tutulan); _dOturan = null; is.plan.tutulan = null; }   // yazamadan bitti
      bitti = true;
    } else if (r.value) {
      is.hazir.pop();
      if (r.value.hepsi) _dKollaraBol(is, kol, r.value.hepsi, r.value.ilkOnce);
      else if (r.value.bekle) _dKolBeklet(is, kol, r.value.bekle); else _dIsciIste(is, kol, r.value);
    }
  }
  var d = performance.now() - t0;
  o.dilim++; if (d > o.dilimMax) o.dilimMax = d;
  if (bitti) {
    if (_dYaslaIsi === is) { _dYaslaIsi = null; _dYaslaGosterge(false); }
    o.sure = performance.now() - o.basla;
    _dIsciBosaKur();
  } else if (is.hazir.length) _dYaslaKur(is);
}
function _dKolBeklet(is, kol, ms) {
  setTimeout(function () { is.hazir.push(kol); _dYaslaKur(is); }, ms);
}
function _dKollaraBol(is, ust, isler, ilkOnce) {   // ilkOnce: ilk kolun kesimleri işçi sırasında öne geçer
  var kalan = isler.length, v = [], h = null;
  for (var i = isler.length - 1; i >= 0; i--) ekle(i);        // yığın: ilk iş önce koşsun
  function ekle(i) {
    is.hazir.push({ it: isler[i], on: ust.on || (ilkOnce && !i), bitti: function (y) {
      if (y.h) h = h || y.h; else v[i] = y.v;
      if (--kalan) return;
      ust.yanit = h ? { h: h } : { v: v };
      is.hazir.push(ust);
    } });
  }
}
function _dIsciIste(is, kol, istek) {
  _dIsciyeVer(istek, function (y) {
    if (_dYaslaIsi !== is) return;
    kol.yanit = y.h ? { h: new Error(y.h) } : { v: y.v };
    is.hazir.push(kol);
    _dYaslaKur(is);
  }, is, kol.on);
}
// ---- KESİM İŞÇİSİ (30 Aralık 2026) --------------------------------------
// Havuz (YASLAMA-HIZ-3012): bağımsız kesimler ayrı işçilerde aynı anda koşar; ölçüldü,
// tek işçide 2000 yılının ~16.000 kesimi art arda ~2 dk sürüyordu. İşçiler gerektikçe
// kurulur, çekirdek sayısının ikisi sayfaya ve haritaya kalır. Bırakılmış yaslamanın
// kuyruktaki istekleri koşmadan düşer. _D_ISCI_SINIR_MS'yi aşan istek işçiyle birlikte öldürülür ve
// çağırana HATA döner ⇒ o kesim, kütüphane hata fırlatmış gibi atlanır (kendi
// `catch`i), sayfa kilitlenmez; sayısı `_dYaslaOlcu.asilan`dadır.
// İşçinin kodu bu dosyadaki işlevlerin KENDİ metnidir (ikinci kopya yok),
// kütüphane index.html'in yüklediği aynı adresten gelir. İşçi kurulamazsa
// renkler ham kalır: ana iş parçacığında kesmek donmayı geri getirirdi.
var _D_ISCI_SINIR_MS = 10000, _D_SONDA_MS = 1000, _D_CAKISMA_BEKLE_MS = 20000;
var _dTelefon = !!(window.matchMedia && window.matchMedia("(pointer: coarse)").matches);   // bellek dar: işçi başına gövde kopyası; belleğini söylemeyen tarayıcı (Safari, Firefox) da dar sayılır
var _D_ISCI_SAYISI = Math.max(1, Math.min(_dTelefon ? 2 : navigator.deviceMemory > 4 ? 6 : 3, (navigator.hardwareConcurrency || 4) - 2));
var _dIsciler = [], _dIsciSira = [], _dIsciNo = 0, _dIsciBosZaman = 0;   // işçi: {w, kosan}
function _dIsciBosaKur() {
  clearTimeout(_dIsciBosZaman);
  _dIsciBosZaman = setTimeout(_dIsciBosalt, 20000);
}
function _dIsciBosalt() {                      // boşta kalan işçiler belleği tutmasın (biri kalır)
  if (_dYaslaIsi) return;
  _dIsciler = _dIsciler.filter(function (i, n) { if (!n || i.kosan) return true; i.w.terminate(); return false; });
}
function _dIsciKur() {
  var et = document.querySelector('script[src*="polygon-clipping"]');
  // Kütüphane kısır döngüyü ancak 1.000.000 olayda fark edip fırlatıyor: birkaç yüz
  // köşelik girdi 0,3-3 sn boşa dönüyordu (ölçüldü, 1999-12-10: şerit kurulumunun
  // 72 sn'lik `union` süresinin neredeyse tamamı, 87 düşen birleşim). Küçük girdiler
  // için sınırı 30.000, ötekiler için 300.000 olan iki kopya; aynı hata, erken.
  var al = "importScripts(" + JSON.stringify(et.src) + ");";
  var kod = "var process={env:{POLYGON_CLIPPING_MAX_QUEUE_SIZE:3e4,POLYGON_CLIPPING_MAX_SWEEPLINE_SEGMENTS:3e4}};" + al +
    "var window=self,_dPcKucuk=self.polygonClipping;process.env={POLYGON_CLIPPING_MAX_QUEUE_SIZE:3e5,POLYGON_CLIPPING_MAX_SWEEPLINE_SEGMENTS:3e5};" + al + "var " +
    "_D_HAT_KESIK_KM=" + _D_HAT_KESIK_KM + ",_D_KANCA_KM=" + _D_KANCA_KM + ",_D_KANCA_DERECE=" + _D_KANCA_DERECE + ";\n" +
    [_dSur, _dPcA, _dSeritTekA, _dIstekYap, _dSeritTek, _dSeritTekAdim, _dKancaKirp, _dAlanKm2, _dYuvarlaK, _dKoseSay, _dPc].join("\n") +
    "\nvar _dYuvarla=_dYuvarlaK(1e6),_dYuvarla5=_dYuvarlaK(1e5);" +
    "onmessage=function(e){var q=e.data,c={no:q.no};try{c.v=_dIstekYap(q);}catch(h){c.h=String(h&&h.message||h)||'?';}c.ms=q.ms;postMessage(c);};";
  var adres = URL.createObjectURL(new Blob([kod], { type: "application/javascript" }));
  var w = new Worker(adres);
  var isci = { w: w, kosan: null };
  w.onmessage = function (e) {
    if (adres) { URL.revokeObjectURL(adres); adres = null; }
    if (_dIsciler.indexOf(isci) >= 0) _dIsciBitti(e.data, isci);
  };
  w.onerror = function (e) { if (_dIsciler.indexOf(isci) >= 0) _dIsciBirak(e && e.message); };
  _dIsciler.push(isci);
  return isci;
}
function _dIsciBirak(neden) {
  console.warn("D YASLAMA: kesim işçisi kurulamadı, renkler ham kalıyor:", neden);
  _dIsciler.forEach(function (i) { try { i.w.terminate(); } catch (e) { } if (i.kosan) clearTimeout(i.kosan.zaman); });
  var tutulan = _dYaslaIsi && _dYaslaIsi.plan.tutulan;
  _dIsciler = []; _dIsciSira = []; _dYaslaIsi = null;
  if (tutulan) { _dTutulaniYaz(tutulan); _dOturan = null; }
  _dYaslaGosterge(false);
}
function _dIsciyeVer(istek, geri, is, on) {
  var q = { istek: istek, geri: geri, is: is, on: on }, yer = on ? _dIsciSira.findIndex(function (k) { return !k.on; }) : -1;
  if (yer < 0) _dIsciSira.push(q); else _dIsciSira.splice(yer, 0, q);
  _dIsciYolla();
}
function _dIsciYolla() {
  if (!_dYaslaIsi) _dIsciSira = [];        // iş bırakıldı (atlama kapısı), yenisi henüz yok
  while (_dIsciSira.length) {
    var isci = _dIsciler.find(function (i) { return !i.kosan; });
    if (!isci) {
      if (_dIsciler.length >= _D_ISCI_SAYISI) return;
      try { isci = _dIsciKur(); } catch (e) { _dIsciBirak(e); return; }
    }
    _dIsciKos(isci, _dIsciSira.shift());
  }
}
function _dIsciKos(isci, k) {
  isci.kosan = k; k.no = ++_dIsciNo;
  var t0 = performance.now(), sinir = _D_ISCI_SINIR_MS;
  function as() {
    if (isci.kosan !== k) return;
    isci.w.terminate(); _dIsciler.splice(_dIsciler.indexOf(isci), 1);
    _dYaslaOlcu.asilan++;
    console.warn("D YASLAMA: kesim " + Math.round(sinir) / 1000 + " sn'yi aştı, atlandı (" + k.istek.is + ")");
    _dIsciBitti({ no: k.no, h: _D_SURE_ILETI, ms: sinir }, isci);
  }
  k.zaman = setTimeout(as, sinir);
  // SONDA: gövde kesimi _D_SONDA_MS'yi geçtiyse kırıntısız hâli başka işçide koşar. O aynı
  // büyüklükte bir iştir ⇒ süresi BU makinenin hızını verir: asıl kesim onun 10 katını (en az
  // 5 sn) geçerse kısır döngüdedir, 10 sn dolmadan bırakılır; sonuç zaten sondanınkidir.
  if (k.istek.sonda && _D_ISCI_SAYISI > 1) setTimeout(function () {
    if (isci.kosan !== k || k.is !== _dYaslaIsi) return;
    _dIsciSira.unshift({ istek: k.istek.sonda(), is: k.is, geri: function (y) {
      if (y.h) return;
      k.istek.sondaV = y.v;
      if (isci.kosan !== k) return;
      sinir = Math.min(sinir, Math.max(5000, 10 * y.ms));
      clearTimeout(k.zaman);
      k.zaman = setTimeout(as, Math.max(0, sinir - (performance.now() - t0)));
    } });
    _dIsciYolla();
  }, _D_SONDA_MS);
  isci.w.postMessage({ no: k.no, is: k.istek.is, a: k.istek.a });
}
function _dIsciBitti(y, isci) {
  var k = isci.kosan;
  if (!k || k.no !== y.no) return;
  clearTimeout(k.zaman); isci.kosan = null;
  k.istek.ms = y.ms || 0;
  k.geri(y);
  _dIsciYolla();
}
// Ön hazırlık (ucuz, eşzamanlı): adaylar, gövdeler, imza, önbellek. Yapılacak
// iş yoksa ya da sonuç önbellekten uygulandıysa null; varsa hesabın ÜRETECİNİ döner.
// Kesin (C olmayan, tâbi olmayan) işler + aralarında hat olan gövde çiftleri.
// Üçüncü taraf düzeltmesi (post-it #267) YALNIZ bu kutuda (Karpat havzası:
// Slovakya–Polonya–Ukrayna–Macaristan–Romanya–Çekya). Dünya çapında denendiğinde
// 70 gövdede alan değişti ve yaslama ~5 kat yavaşladı (MAC ölçümü, 18.12.2026);
// başka bölgeler için ayrı ölçümle genişletilir.
var _D_UCUNCU_KUTU = [17.5, 47.0, 26.5, 51.0];
function _dUcuncuKutuPoli() {
  var k = _D_UCUNCU_KUTU;
  return [[[[k[0], k[1]], [k[2], k[1]], [k[2], k[3]], [k[0], k[3]], [k[0], k[1]]]]];
}
function _dUcuncuBolgesi(h) { return _dKutuDeger(_dSeritDisKutu(h), _D_UCUNCU_KUTU); }
function _dKesinKomsu(isler) {
  var kesinler = isler.filter(function (z) { return z.sinif !== "C" && z.gs.hk !== "vassal" && z.gr.hk !== "vassal"; });
  var komsu = {}, govdeHk = {};
  kesinler.forEach(function (z) {
    komsu[z.gs.hk + "|" + z.gr.hk] = komsu[z.gr.hk + "|" + z.gs.hk] = 1;
    govdeHk[z.gs.hk] = z.gs; govdeHk[z.gr.hk] = z.gr;
  });
  return { kesinler: kesinler, komsu: komsu, govdeHk: govdeHk };
}
function _dYaslaHazirla(gun, plan) {             // plan: haritanın dilimli işi (görünen alan önce)
  if (!_dHazirMi() || !harita.getSource("devlet")) return null;
  if (!window.polygonClipping) {
    if (_dYaslaImza !== "kutuphane-yok") {
      console.warn("D YASLAMA: polygonClipping yüklenmedi — renk hatta dayandırılamıyor (index.html <script>).");
      _dYaslaImza = "kutuphane-yok";
    }
    return null;
  }
  var adaylar = _dYaslaAdaylari(gun);
  var isler = [], atlanan = [];
  adaylar.forEach(function (a) {
    var k = a.kayit, tf = k.taraflar || [];
    var solId = k.sol_taraf;
    var sagId = tf.filter(function (x) { return x !== solId; })[0];
    if (!solId || !sagId || tf.indexOf(solId) < 0) { atlanan.push(k.id + ": sol_taraf belirsiz"); return; }
    var gs = _dTarafGovdesi(solId, gun, k.hat), gr = _dTarafGovdesi(sagId, gun, k.hat);
    if (!gs) atlanan.push(k.id + ": " + solId + " gövdesi o gün yok");
    if (!gr) atlanan.push(k.id + ": " + sagId + " gövdesi o gün yok");
    if (!gs || !gr) return;
    if (gs.hk === "vassal" || gr.hk === "vassal") {      // PAKET-0076-TABI-GOVDE-1004 güvenliği
      var st = _dSeritTabiSayisi(k.hat, gun);
      if (st.n > 1) { atlanan.push(k.id + ": şeritte birden çok tâbi (" + st.adlar.join(", ") + ") — birleşik tâbi gövdesi kesilmez"); return; }
    }
    if (_dHatKm(k.hat) < _D_YASLA_EN_KISA_KM) { atlanan.push(k.id + ": hat " + _D_YASLA_EN_KISA_KM + " km'den kısa"); return; }
    isler.push({ kayit: k, gs: gs, gr: gr, sinif: a.sinif, solId: solId, sagId: sagId,
                 anahtar: k.id + "|" + gs.anahtar + "|" + gr.anahtar });
  });
  // Şeritler o gün yaslanacak BÜTÜN hatlar birlikte kurulur; kümenin kendisi
  // de yama anahtarına girer (aynı hat, farklı komşu kümesinde farklı şerit).
  var kumeAnahtar = isler.map(function (x) { return x.kayit.id; }).sort().join(",");
  // D-KATMAN-HIZ-1218: küme, şerit kutuları birbirine (zincirle) değen hatların
  // BİLEŞENLERİNE bölünür. Bir hattın şeridine yalnız kutusu değen hatların dar
  // şeritleri engel olur (_dSeritlerKumeAdim) ⇒ bileşen içi hesap, bütün dünya
  // kümesiyle BİREBİR aynı sonucu verir; ama bir kıtada bir hat değişince öteki
  // bileşenlerin kümesi ve yamaları önbellekten gelir (2000: 454 hat tek kümeydi,
  // her gün değişiminde hepsi yeniden kesiliyordu). C hattının yaması güne bağlı
  // tanıklık okuduğu için onun yama anahtarı eskisi gibi bütün kümeyle kalır.
  var bilesen = _dBilesenler(isler);
  isler.forEach(function (x, i) {
    var b = bilesen[i];
    x.kume = b.kayitlar; x.kumeAnahtar = b.anahtar;
    x.anahtar += "|" + (x.sinif === "C" ? kumeAnahtar : b.anahtar);
  });
  // ÜÇÜNCÜ TARAF (post-it #267): hat yalnız kendi iki tarafı arasında yama
  // yapıyordu; üçlü sınır yakınında bir KOMŞUNUN hattın yanına taşan peteği
  // (Slovakya–Polonya hattının dibinde Ukrayna rengi) öylece kalıyordu. Aday:
  // o yakanın sahibiyle kendi kesin hattı olan devlet. Gövdesi yama anahtarına girer.
  var kk = _dKesinKomsu(isler), kesinler = kk.kesinler, komsu = kk.komsu, govdeHk = kk.govdeHk;
  kesinler.forEach(function (x) {
    x.ucuncu = !_dUcuncuBolgesi(x.kayit.hat) ? [] : Object.keys(govdeHk).filter(function (h) {
      return h !== x.gs.hk && h !== x.gr.hk && (komsu[x.gs.hk + "|" + h] || komsu[x.gr.hk + "|" + h]);
    }).sort().map(function (h) { return govdeHk[h]; });
    x.anahtar += "|" + x.ucuncu.map(function (g) { return g.anahtar; }).join(",");
  });
  // app.js kaynağı yeniden yazdıysa (devletImza / aktifDonem değişti) bizim
  // düzeltmemiz silinmiştir — imzaya onlar da girer.
  var imza = isler.map(function (x) { return x.anahtar; }).join("+") +
    "|dv:" + (typeof devletImza === "undefined" ? "?" : devletImza) + "|dn:" + aktifDonem + "|dl:" + _dDolguImza() + "|ig:" + _dIsgalImza(gun);
  if (imza === _dYaslaImza) {
    if (_dYaslaIsi) _dYaslaIsi.plan.gun = gun;
    return null;
  }
  if (_dYaslaIsi) _dYaslaBirak(plan);
  _dYaslaImza = imza;
  var sonucAnahtari = isler.map(function (x) { return x.anahtar; }).join("+") + "|dl:" + _dDolguImza() + "|ig:" + _dIsgalImza(gun);
  var hazir = _dGovdeOnbellek[sonucAnahtari];
  // `atlanan` güne bağlıdır (gövdesi o gün olmayan taraf) — önbellekten
  // dönen sonucun kendi listesi değil, BUGÜNÜN listesi yazılır; yamaya bağlı
  // atlamalar (kısa hat hariç, o yukarıda sayıldı) sonucun içinden eklenir.
  if (hazir) { _dYaslaYaz(gun, hazir, atlanan.concat(hazir.yamaAtlanan), _dAdlar(isler)); _dIsciBosaKur(); return null; }
  // Yazılmış hatların kaydı yalnız yeni iş kurulurken silinir (kaynaklar ham yazılmış olabilir);
  // süren işin imzasıyla gelen çağrı onu silerse oturmuş yerde yazı yeniden yanardı.
  if (plan && plan.sifirdan) _dYaslaGorulen = { imza: null, ad: {} };
  if (plan) { plan.isler = isler; plan.imza = imza; plan.on = _dOnPlan(isler, imza, plan.oturan); }
  return _dYaslaAdim(gun, isler, atlanan, imza, sonucAnahtari, plan);
}
// Hattın bütün şeritlerini (her genişlik, her köşe kayması) içine alan kutu:
// hat köşelerinin kutusu ± _D_YASLA_KM (boylamda hattın en kuzey enleminde).
function _dSeritDisKutu(h) {
  var k = [Infinity, Infinity, -Infinity, -Infinity], enlem = 0;
  for (var i = 0; i < h.length; i++) {
    var c = h[i];
    if (c[0] < k[0]) k[0] = c[0]; if (c[1] < k[1]) k[1] = c[1];
    if (c[0] > k[2]) k[2] = c[0]; if (c[1] > k[3]) k[3] = c[1];
    if (Math.abs(c[1]) > enlem) enlem = Math.abs(c[1]);
  }
  var w = _D_YASLA_KM * 1.01 + 1, cos = Math.cos(enlem * Math.PI / 180);
  var dx = cos > 1e-3 ? w / (111.32 * cos) : Infinity, dy = w / 110.57;
  return [k[0] - dx, k[1] - dy, k[2] + dx, k[3] + dy];
}
// isler → her biri için {kayitlar (isler sırasıyla), anahtar} bileşeni. Kutusu değen
// ve aynı kimliği taşıyan (üst tipin böldüğü parçalar) hatlar aynı bileşendedir.
function _dBilesenler(isler) {
  var n = isler.length, ata = [], kt = [];
  for (var i = 0; i < n; i++) { ata.push(i); kt.push(_dSeritDisKutu(isler[i].kayit.hat)); }
  function bul(i) { while (ata[i] !== i) { ata[i] = ata[ata[i]]; i = ata[i]; } return i; }
  function bagla(i, j) { var a = bul(i), b = bul(j); if (a !== b) ata[Math.max(a, b)] = Math.min(a, b); }
  var idIlk = {};
  for (var i2 = 0; i2 < n; i2++) {
    var id = isler[i2].kayit.id;
    if (idIlk[id] !== undefined) bagla(idIlk[id], i2); else idIlk[id] = i2;
    for (var j = 0; j < i2; j++) if (_dKutuDeger(kt[i2], kt[j])) bagla(i2, j);
  }
  var gruplar = {};
  for (var i3 = 0; i3 < n; i3++) { var r = bul(i3); (gruplar[r] = gruplar[r] || []).push(i3); }
  var sonuc = new Array(n);
  Object.keys(gruplar).forEach(function (r) {
    var b = { kayitlar: gruplar[r].map(function (i) { return isler[i].kayit; }) };
    b.anahtar = b.kayitlar.map(function (k) { return k.id; }).sort().join(",");
    gruplar[r].forEach(function (i) { sonuc[i] = b; });
  });
  return sonuc;
}
// Hesabın kendisi (üreteç). Gövdesi 24 Eylül öncesindeki `_dYaslaGuncelle`nin
// hesap kısmıyla BİREBİR aynıdır; fark: forEach → for (yield edebilmek için) ve
// her ağır adımdan sonra `yield`.
function* _dYaslaAdim(gun, isler, atlanan, imza, sonucAnahtari, plan) {
  var kk = _dKesinKomsu(isler), kesinler = kk.kesinler, komsu = kk.komsu, kumeler = {}, on = plan && plan.on;
  var bellek = _dYaslaBellek;
  if (on) {
    var onIsler = isler.filter(function (x) { return on.hat[x.kayit.id]; }), onKume = {}, kuruldu = false;
    try { yield* kumeYama(onIsler, onKume, on); kuruldu = true; }
    catch (e) { console.warn("D YASLAMA: görünen alan önce işlenemedi:", e); }
    yield { ilkOnce: true, hepsi: [kuruldu ? onTur(onIsler, onKume) : bosTur(), kumeYama(isler, kumeler)] };
  } else yield* kumeYama(isler, kumeler);
  var sonuc = yield* _dYaslaSonAdim(gun, isler, kumeler, bellek);
  delete sonuc.eksik;
  _dGovdeOnbellekKoy(sonucAnahtari, sonuc);
  [bellek.pay, bellek.govde].forEach(function (o) { Object.keys(o).forEach(function (k) { o[k].length = 1; }); });
  // Hesap sürerken başka bir imza devraldıysa (gün değişti) bu sonuç ekrana
  // YAZILMAZ — önbellekte kalır, o gün yeniden gelinirse anında uygulanır.
  if (_dYaslaYazilir(plan, imza)) {
    _dYaslaYaz(plan ? plan.gun : gun, sonuc, atlanan.concat(sonuc.yamaAtlanan), _dAdlar(isler));
    if (plan) plan.tutulan = null;
  }
  function* bosTur() { }
  function* onTur(onIsler, onKume) {
    try {
      var r = yield* _dYaslaSonAdim(gun, onIsler, onKume, bellek, true);
      // Gövdesi birleştirilemeyen varsa yazılmaz: komşusu kesilmiş, kendisi ham kalırdı.
      if (r.eksik || !_dYaslaYazilir(plan, imza)) return;
      _dYaslaYaz(plan.gun, r, atlanan.concat(r.yamaAtlanan), on.hat);
      plan.tutulan = null;
      _dYaslaGorulen = { imza: imza, ad: on.hat };
      _dYaslaOlcu.gorunen = performance.now() - _dYaslaOlcu.basla;
      _dYaslaGostergeTazele();
    } catch (e) { console.warn("D YASLAMA: görünen alan önce yazılamadı:", e); }
  }
  // 1) kayıt başına ham yamalar (gövde+hat+küme değişmedikçe önbellekten)
  // Bileşenler birbirinden bağımsızdır; bileşenin şeritleri kurulunca hatları da öyledir
  // (aynı kimlikli parçalar hariç: önbelleği paylaşırlar, sırayla koşarlar).
  function* kumeYama(isler, kumeler, on) {
    yield* _dHepsi(_dGrupla(isler.length, function (i) { return isler[i].kumeAnahtar; }).map(function* (b) {
      var ilk = isler[b[0]];
      if (b.some(function (i) { return !_dYamaOnbellek[isler[i].anahtar]; })) {
        try { kumeler[ilk.kumeAnahtar] = yield* _dSeritlerKumeAdim(ilk.kume, on); }
        catch (e) { if (on) throw e; console.warn("D YASLAMA: şerit kümesi kurulamadı:", e); }   // hatları aşağıda "kesim hatası" olur
      }
      yield* _dHepsi(_dGrupla(b.length, function (j) { return isler[b[j]].kayit.id; }).map(function* (g) {
        for (var gi = 0; gi < g.length; gi++) yield* yamaKur(isler[b[g[gi]]], kumeler);
      }));
    }));
  }
  function* yamaKur(x, kumeler) {
    var ys = _dYamaOnbellek[x.anahtar];
    if (!ys) {
      ys = [];
      try {
        var kume = kumeler[x.kumeAnahtar];
        if (!kume) throw new Error("şerit kümesi yok");
        var s = kume[x.kayit.id];
        if (x.sinif === "C") {
          var isgal = yield* _dKabaIsgalAdim(x.kayit, x.solId, x.sagId, gun);
          if (isgal.length) throw { atla: "kaba hat, fiilî işgal (" + isgal.length + " yerleşim hata payının ötesinde: " +
                                          isgal.slice(0, 5).join(", ") + ")" };
        }
        // Gövdenin şerit kutusuna değmeyen poligonları (adalar, uzak parçalar)
        // kesişime girmez: sonucu değiştirmezler, yalnız taramayı uzatırlar.
        var ktSol = _dKutu(s.sol), ktSag = _dKutu(s.sag);
        var grSol = _dYerel(x.gr.poli, ktSol), gsSag = _dYerel(x.gs.poli, ktSag);
        // sağ tarafın sol şeride taşan gövdesi → sol tarafa geçer
        // Ülke halkası (#216): içerisi BÜTÜNÜYLE ülkenindir — motorun peteği
        // halkayı hiç içermeyebilir (ölçüldü: San Marino gövdesi Monte Titano'nun
        // güneyinde, halka içinde 0 km²), o yüzden içeri komşu gövdesine bakılmadan
        // verilir ve yön denetimi aranmaz (yan, halkanın geometrisinden bellidir).
        var halka = _dKapaliUlkeHalkasi(x.kayit);
                var a = halka ? s.sol : (yield* _dPcA("intersection", [s.sol, grSol]));
        // sol tarafın sağ şeride taşan gövdesi → sağ tarafa geçer
        var b = (yield* _dPcA("intersection", [s.sag, gsSag]));
        yield;
        // YÖN DOĞRULAMASI: `sol_taraf` beyanı ters ya da hat yanlış yöne
        // çizilmişse yaslama gövdeleri TAKAS ederdi. Her iki tarafın gövdesi
        // kendi yanında, öbür yandakinden BÜYÜK olmalı; değilse dokunulmaz.
        var solDogru = _dAlanKm2((yield* _dPcA("intersection", [s.sol, _dYerel(x.gs.poli, ktSol)]))), solYanlis = _dAlanKm2(b);
        var sagDogru = _dAlanKm2((yield* _dPcA("intersection", [s.sag, _dYerel(x.gr.poli, ktSag)]))), sagYanlis = _dAlanKm2(a);
        // Tek yan taşması ters beyan DEĞİLDİR (Emre, 24 Eylül — AT–HU/FR–CH
        // 1923): Burgenland'de Avusturya noktası yok ⇒ Macar gövdesi hattın öbür
        // yanında kendi yanındakinden BÜYÜK; eski kural tam da düzeltilmesi
        // gereken yerde yaslamayı kapatıyordu. Ters beyan = İKİ gövde de yanlış
        // yanda. Tek yan bozuksa: öbür yan kendi yanında ≥3× doğrulanmalı ve iki
        // gövde de kendi şeridinde ≥50 km² bulunmalı (gövdesi olmayan taraf —
        // Tirol'de Avusturya, Melilla'da Fas — yaslanmaz).
        var tekYanTasmasi = !(solYanlis > solDogru && sagYanlis > sagDogru) &&
          (solDogru >= 3 * solYanlis || sagDogru >= 3 * sagYanlis) &&
          solDogru >= (x.kayit.yasla_en_az_km2 || _D_YASLA_EN_AZ_KM2) && sagDogru >= (x.kayit.yasla_en_az_km2 || _D_YASLA_EN_AZ_KM2);  // mikro devlet: kayit kendi esigini verebilir (post-it #221)
        if (!halka && !(solDogru > solYanlis && sagDogru > sagYanlis) && !tekYanTasmasi) {
          throw { atla: "yön doğrulanamadı (sol gövde doğru/yanlış yanda " + Math.round(solDogru) + "/" +
                        Math.round(solYanlis) + " km², sağ " + Math.round(sagDogru) + "/" + Math.round(sagYanlis) + ")" };
        }
        if (x.sinif === "C") {
          a = _dTanikliParcalariAt(_dUcParcalariniAt(a, x.kayit.hat), x.sagId, gun);
          b = _dTanikliParcalariAt(_dUcParcalariniAt(b, x.kayit.hat), x.solId, gun);
        }
        if (a.length) ys.push({ g: a, kimden: x.gr.hk, kime: x.gs.hk, hat: x.kayit.hat, sol: true });
        if (b.length) ys.push({ g: b, kimden: x.gs.hk, kime: x.gr.hk, hat: x.kayit.hat, sol: false });
        // Üçüncü taraf (yukarıda `x.ucuncu`): şeritteki komşu rengi o yakanın
        // sahibine geçer — üçüncünün KENDİ hatlarının ona ayırdığı yer hariç.
        var yanlar = [[s.sol, x.gs.hk], [s.sag, x.gr.hk]];
        for (var ni = 0; x.ucuncu && x.ucuncu.length && ni < yanlar.length; ni++) {
          var serit = yanlar[ni][0], sahip = yanlar[ni][1];
          if (!serit.length) continue;
          try { serit = (yield* _dPcA("intersection", [serit, _dUcuncuKutuPoli()])); } catch (e4) { continue; }
          if (!serit.length) continue;
          var kutu = _dKutu(serit);
          for (var ui = 0; ui < x.ucuncu.length; ui++) {
            var u = x.ucuncu[ui];
            if (!komsu[sahip + "|" + u.hk]) continue;
            var yakin = _dYerel(u.poli, kutu);
            if (!yakin.length) continue;
            try {
              var c = (yield* _dPcA("intersection", [serit, yakin]));
              if (c.length) {
                var kendi = [], ktc = _dKutu(c);
                kesinler.forEach(function (z) {
                  if (!kume[z.kayit.id]) return;   // başka bileşen: şeridi buraya değmez
                  var ks = z.gs.hk === u.hk ? _dYerel(kume[z.kayit.id].sol, ktc) : [], kr = z.gr.hk === u.hk ? _dYerel(kume[z.kayit.id].sag, ktc) : [];
                  if (ks.length) kendi.push(ks);
                  if (kr.length) kendi.push(kr);
                });
                if (kendi.length) c = (yield* _dPcA("difference", [c].concat(kendi)));
              }
              if (c.length) ys.push({ g: c, kimden: u.hk, kime: sahip });
            } catch (e3) { console.warn("D YASLAMA: " + x.kayit.id + " üçüncü taraf (" + u.hk + ") kesilemedi:", e3); }
            yield;
          }
        }
      } catch (e) {
        if (e && e.atla) ys = { atla: e.atla };
        else { console.warn("D YASLAMA: " + x.kayit.id + " kesilemedi:", e); ys = { atla: "kesim hatası" }; }
      }
      _dYamaOnbellek[x.anahtar] = ys;
      yield;
    }
  }
}
// Yamalardan gövdelere: pay, birleştirme, kesim artıkları, dolgu, işgal taraması.
function* _dYaslaSonAdim(gun, isler, kumeler, bellek, ilk) {
  var yamalar = [], govde = {}, yaslanan = {}, yamaAtlanan = [], eksik = 0;
  function aynilar(a, b) { return a.length === b.length && a.every(function (q, i) { return q === b[i]; }); }
  isler.forEach(function (x) { govde[x.gs.hk] = x.gs; govde[x.gr.hk] = x.gr; });
  for (var xi = 0; xi < isler.length; xi++) {
    var x = isler[xi], ys = _dYamaOnbellek[x.anahtar];
    if (ys.atla) { yamaAtlanan.push(x.kayit.id + ": " + ys.atla); continue; }
    yaslanan[x.kayit.id] = 1;
    yamalar = yamalar.concat(ys);
  }
  // Çakışma işçisi hâlâ bu günün gövdelerini düzeltiyorsa beklenir: bitince gövdeler yazılır ve
  // yaslama yeniden planlanır; yukarıdaki şerit ve yamaların gövdesi değişmeyenleri önbellekten
  // gelir, ama aşağısı baştan hesaplanırdı (ölçüldü 2000: bütün iş iki kez yapılıyordu).
  // İlk tur (görünen alan) beklemez: düzeltme gelince yalnız gövdesi değişenler yeniden kesilir.
  for (var bk = performance.now(); !ilk && typeof cakismaSurer === "function" && cakismaSurer() &&
       performance.now() - bk < _D_CAKISMA_BEKLE_MS;) if ((yield { bekle: 100 }) === "gec") break;
  // 2) aynı kaynaktan iki hat aynı parçayı iki komşuya vermesin (üçlü nokta
  //    yakını): kaynak başına sıralı — önce alınan, sonrakinden düşülür.
  var alinan = {}, kazanilan = {}, kabul = [];
  //    Kaynaklar birbirinin payını okumaz ⇒ birlikte koşar.
  var pay = [];
  yield* _dHepsi(_dGrupla(yamalar.length, function (i) { return yamalar[i].kimden; }).map(function* (grup) {
    var kimden = yamalar[grup[0]].kimden, yl = grup.map(function (i) { return yamalar[i]; }), eski = _dBellekBul(bellek.pay[kimden], function (q) { return aynilar(q.yl, yl); });
    if (eski) {
      alinan[kimden] = eski.alinan;
      grup.forEach(function (i, n) { if (eski.pay[n]) pay[i] = eski.pay[n]; });
      return;
    }
    for (var gi = 0; gi < grup.length; gi++) {
      var y = yamalar[grup[gi]], g = y.g;
      try { g = yield* _dPayDus(g, alinan[y.kimden]); } catch (e) { continue; }
      if (!g.length) continue;
      try { alinan[y.kimden] = yield* _dPayKat(alinan[y.kimden], g); }
      catch (e) { alinan[y.kimden] = alinan[y.kimden].concat(g); }
      pay[grup[gi]] = g;
      yield;
    }
    _dBellekKoy(bellek.pay, kimden, { yl: yl, alinan: alinan[kimden], pay: grup.map(function (i) { return pay[i]; }) });
  }));
  yamalar.forEach(function (y, i) {
    if (!pay[i]) return;
    (kazanilan[y.kime] = kazanilan[y.kime] || []).push(pay[i]);
    kabul.push({ g: pay[i], kimden: y.kimden, kime: y.kime, hat: y.hat, sol: y.sol });
  });
  // 3) etkilenen gövdeler: (gövde − verilen) ∪ alınan
  var yeni = {}, n = 0, hkler = Object.keys(govde), govdeler = [];
  yield* _dHepsi(hkler.map(function* (hk, hi) {
    if (!alinan[hk] && !kazanilan[hk]) return;
    var kz = kazanilan[hk] || [], eski = _dBellekBul(bellek.govde[hk], function (q) { return q.iz === govde[hk].anahtar && q.al === alinan[hk] && aynilar(q.kz, kz); });
    if (eski) { govdeler[hi] = eski.gv; return; }
    try {
      var gv = govde[hk].poli;
      if (alinan[hk]) { gv = yield* _dPcDayanikli("difference", gv, [alinan[hk]]); yield; }
      if (kazanilan[hk]) gv = yield* _dPcDayanikli("union", gv, kazanilan[hk]);
      govdeler[hi] = gv;
      _dBellekKoy(bellek.govde, hk, { iz: govde[hk].anahtar, al: alinan[hk], kz: kz, gv: gv });
    } catch (e) { eksik++; console.warn("D YASLAMA: " + hk + " gövdesi birleştirilemedi:", e); }
    yield;
  }));
  govdeler.forEach(function (gv, i) { if (gv) { yeni[hkler[i]] = gv; n++; } });   // sıra korunur: sonraki adımlar okur
  yield* _dKopukDuzeltAdim(yeni, govde, kabul, gun);
  for (var ti = 0; ti < hkler.length; ti++) if (yeni[hkler[ti]]) { yeni[hkler[ti]] = _dKilsiz(yeni[hkler[ti]]); yield; }
  var dolgu = yield* _dDolguKesAdim(isler.filter(function (x) { return x.sinif !== "C" && yaslanan[x.kayit.id]; }), kumeler);
  var tarama = yield* _dIsgalKesAdim(kabul, gun);
  return { yeni: yeni, dolgu: dolgu, isgal: tarama, yaslanan: yaslanan, yamaAtlanan: yamaAtlanan, eksik: eksik,
           sayac: { kayit: Object.keys(yaslanan).length, yama: yamalar.length, govde: n } };
}
// ---- KESİM ARTIKLARI (30 Aralık 2026) ------------------------------------
// ③ KOPUK PARÇA. Hattın ucunda şerit, komşudan bir parçayı hatta da kendi gövdesine de
// değmeden alabiliyor (ölçüldü 2000-01-01: Mushara'da Türkiye, Moldova'da Ukrayna renkli
// kutu); tersine, komşu gövdesinden kesilemeyen dilim öbür yanda ada gibi kalıyor (1914
// Angola–Kuzey Rodezya). İlki verene döner, ikincisi o yanın sahibine geçer. İçinde
// kendi devletinin yerleşimi olan parçaya dokunulmaz (yerleşimin sahipliği kaynaklıdır).
var _D_KOPUK_HAT_KM = 1.5, _D_KOPUK_AZAMI_KM2 = 6000;
function _dIcNokta(poli) {                     // poligonun içinden bir nokta (orta enlemde en geniş aralık)
  var r = poli[0], a = Infinity, b = -Infinity;
  r.forEach(function (c) { if (c[1] < a) a = c[1]; if (c[1] > b) b = c[1]; });
  var en = -1, nokta = r[0];
  [0.5, 0.31, 0.73].forEach(function (o) {
    var y = a + (b - a) * o + 1e-9, xs = [];
    poli.forEach(function (h) {
      for (var i = 0, j = h.length - 1; i < h.length; j = i++)
        if ((h[i][1] > y) !== (h[j][1] > y)) xs.push(h[i][0] + (h[j][0] - h[i][0]) * (y - h[i][1]) / (h[j][1] - h[i][1]));
    });
    xs.sort(function (p, q) { return p - q; });
    for (var k = 0; k + 1 < xs.length; k += 2) if (xs[k + 1] - xs[k] > en) { en = xs[k + 1] - xs[k]; nokta = [(xs[k] + xs[k + 1]) / 2, y]; }
  });
  return nokta;
}
function _dHattinSolu(n, h) {                  // nokta hattın en yakın parçasının solunda mı
  var kx = Math.cos(n[1] * Math.PI / 180), en = Infinity, sol = null;
  for (var i = 0; i + 1 < h.length; i++) {
    var ax = (h[i][0] - n[0]) * kx, ay = h[i][1] - n[1], dx = (h[i + 1][0] - h[i][0]) * kx, dy = h[i + 1][1] - h[i][1];
    var L2 = dx * dx + dy * dy, t = L2 ? Math.max(0, Math.min(1, -(ax * dx + ay * dy) / L2)) : 0;
    var d = Math.hypot(ax + t * dx, ay + t * dy);
    if (d < en) { en = d; sol = ay * dx - ax * dy < 0; }
  }
  return sol;
}
function* _dKopukDuzeltAdim(yeni, govde, kabul, gun) {
  var tanik = function (poli, hk) {
    var kt = _dKutu([poli]);
    return (window.YERLESIMLER || []).some(function (y) {
      return y.lon >= kt[0] && y.lon <= kt[2] && y.lat >= kt[1] && y.lat <= kt[3] &&
             _dNoktaPolide(y.lon, y.lat, [poli]) && _dAyniTaraf(_dYerTarafi(y, gun), hk);
    });
  };
  var tasi = [], hkler = Object.keys(yeni).filter(function (h) { return h !== "vassal"; });
  for (var hi = 0; hi < hkler.length; hi++) {
    var hk = hkler[hi], mp = yeni[hk], atilan = {};
    if (!mp || mp.length < 2) continue;
    // a) yalnız yamadan oluşan, hatta değmeyen ada → verene döner
    var gelen = [];
    kabul.forEach(function (y) {
      if (y.kime === hk && y.hat) y.g.forEach(function (p) {
        if (!p._dN) p._dN = { n: _dIcNokta(p), a: _dDuzAlan([p]) };
        gelen.push({ n: p._dN.n, a: p._dN.a, y: y });
      });
    });
    var kutular = mp.map(function (p) { return _dKutu([p]); });
    yield;
    var adaBak = function (c, i) {
      if (!c.length) return;
      var ic = gelen.filter(function (q) {
        return q.n[0] >= kutular[i][0] && q.n[0] <= kutular[i][2] && q.n[1] >= kutular[i][1] && q.n[1] <= kutular[i][3] && _dNoktaPolide(q.n[0], q.n[1], [c]);
      });
      if (!ic.length) return;
      var A = _dDuzAlan([c]), T = ic.reduce(function (t, q) { return t + q.a; }, 0);
      if (T < A * 0.995) return;
      ic.sort(function (p, q) { return q.a - p.a; });
      var y = ic[0].y;
      if (!yeni[y.kimden] || c[0].some(function (n) { return ic.some(function (q) { return _dHattaUzaklik(n[0], n[1], q.y.hat).km < _D_KOPUK_HAT_KM; }); })) return;
      if (tanik(c, hk)) return;
      atilan[i] = 1; tasi.push({ p: c, kime: y.kimden });
    };
    for (var ci = 0; ci < mp.length; ci++) { adaBak(mp[ci], ci); yield; }
    // b) kendi gövdesinden kopup öbür yanda kalan dilim → o yanın sahibine geçer
    var ham = govde[hk].poli, hamKt = ham.map(function (p) { return _dKutu([p]); }), aile = {};
    var aileBul = function (c, i) {
      if (atilan[i] || !c.length) return;
      var n = _dIcNokta(c);
      for (var j = 0; j < ham.length; j++) {
        var k = hamKt[j];
        if (n[0] >= k[0] && n[0] <= k[2] && n[1] >= k[1] && n[1] <= k[3] && _dNoktaPolide(n[0], n[1], [ham[j]])) {
          (aile[j] = aile[j] || []).push({ i: i, n: n, a: _dDuzAlan([c]) }); break;
        }
      }
    };
    if (kabul.some(function (y) { return y.kimden === hk; })) for (ci = 0; ci < mp.length; ci++) { aileBul(mp[ci], ci); yield; }
    var dilimBak = function (o) {
        if (o.a > _D_KOPUK_AZAMI_KM2) return;
        var kose = {}, en = 0, sec = null;
        mp[o.i][0].forEach(function (c) { kose[c[0].toFixed(5) + "," + c[1].toFixed(5)] = 1; });
        kabul.forEach(function (y) {
          if (y.kimden !== hk || !y.hat || !yeni[y.kime]) return;
          var s = 0;
          y.g.forEach(function (p) { p[0].forEach(function (c) { if (kose[c[0].toFixed(5) + "," + c[1].toFixed(5)]) s++; }); });
          if (s >= 2 && s > en && _dHattinSolu(o.n, y.hat) === y.sol) { en = s; sec = y; }
        });
        if (!sec || tanik(mp[o.i], hk)) return;
        atilan[o.i] = 1; tasi.push({ p: mp[o.i], kime: sec.kime });
    };
    for (var ai = 0, aj = Object.keys(aile); ai < aj.length; ai++) {
      if (aile[aj[ai]].length < 2) continue;
      var kucuk = aile[aj[ai]].sort(function (p, q) { return q.a - p.a; }).slice(1);
      for (var oi = 0; oi < kucuk.length; oi++) { dilimBak(kucuk[oi]); yield; }
    }
    if (Object.keys(atilan).length) yeni[hk] = mp.filter(function (p, i) { return !atilan[i]; });
    yield;
  }
  var grup = {};
  tasi.forEach(function (t) { (grup[t.kime] = grup[t.kime] || []).push([t.p]); });
  yield* _dHepsi(Object.keys(grup).map(function* (g) {
    try { yeni[g] = yield* _dPcDayanikli("union", yeni[g], grup[g]); }
    catch (e) { grup[g].forEach(function (p) { yeni[g] = yeni[g].concat(p); }); }
    yield;
  }));
  _dYaslaOlcu.kopuk = tasi.length;
}
// ④ KIL DELİK ve İĞNE. Gövde ile şerit aynı doğruyu ayrı köşelerle taşıdığı için kesim,
// hat boyunca metrelik delikler ve gidip aynı yoldan dönen iğneler bırakıyor (ölçüldü
// 2000-01-01: 4.556 deliğin 3.876'sı 1 km'den ince). Karoya yuvarlanınca bunlar kendini
// kesiyor, üçgenleme şaşıyor ve ülkenin içinde koyu kamalar çıkıyordu (Köstendil, Kalahari).
var _D_KIL_KM = 1, _D_IGNE_DERECE = 0.002;
function _dKilsiz(mp) {
  if (typeof _kenarEnKm !== "function") return mp;
  return mp.map(function (p) {
    return p.filter(function (r, i) { return r.length >= 4 && (i === 0 || _kenarEnKm(r) >= _D_KIL_KM); })
            .map(function (r) { return _dIgnesiz(r); }).filter(function (r) { return r.length >= 4; });
  }).filter(function (p) { return p.length && _dHalkaKm2(p[0]) > 0.01; });
}
function _dIgnesiz(r) {
  // app.js `_kenarIgnesiz` ile aynı ölçüt; tek geçişli yığınla (büyük halkada ucuz)
  var n = r.length - 1, y = [];
  function igne(a, o, c) {
    var ux = a[0] - o[0], uy = a[1] - o[1], vx = c[0] - o[0], vy = c[1] - o[1];
    if ((!ux && !uy) || (!vx && !vy)) return true;
    var boy = Math.sqrt(Math.max(ux * ux + uy * uy, vx * vx + vy * vy));
    return ux * vx + uy * vy > 0 && Math.abs(ux * vy - uy * vx) / boy < _D_IGNE_DERECE;
  }
  for (var i = 0; i < n; i++) {
    while (y.length >= 2 && igne(y[y.length - 2], y[y.length - 1], r[i])) y.pop();
    y.push(r[i]);
  }
  while (y.length >= 3 && igne(y[y.length - 2], y[y.length - 1], y[0])) y.pop();
  while (y.length >= 3 && igne(y[y.length - 1], y[0], y[1])) y.shift();
  if (y.length < 3) return [];
  y.push(y[0]);
  return y;
}
// ⑤ DOLGU (B) DA HATTA DAYANIR. Çölü ve bozkırı dolduran parçalar ayrı kaynaktadır ve
// kesilmiyordu: 1914-2000 arası dört günde hattın öbür yanında 4.189-9.126 km² dolgu vardı.
function _dDolguImza() { return typeof dolguImza === "undefined" || !dolguImza ? "" : dolguImza; }
function _dDolguKid(hk) { return hk === "osmanli" ? "OSMANLI" : hk; }
function* _dDolguKesAdim(isler, kumeler) {
  var B = {}, ver = {}, al = {}, sonuc = {};
  if (typeof dolguHam === "undefined") return sonuc;
  function govde(k) {
    if (!B[k]) { B[k] = []; if (dolguHam[k]) dolguHam[k].parca.forEach(function (g) { _dPoliEkle(B[k], g); }); }
    return B[k];
  }
  // Şerit × dolgu kesişimleri bağımsızdır, birlikte koşar; pay (`ver`) kaynak başına sıralıdır.
  var parca = [];
  yield* _dHepsi(isler.map(function* (x, i) {
    var sk = _dDolguKid(x.gs.hk), gk = _dDolguKid(x.gr.hk);
    if (sk === "vassal" || gk === "vassal" || (!govde(sk).length && !govde(gk).length)) return;
    try {
      var kume = kumeler[x.kumeAnahtar] || (kumeler[x.kumeAnahtar] = yield* _dSeritlerKumeAdim(x.kume));
      var s = kume[x.kayit.id], cift = [[s.sol, gk, sk], [s.sag, sk, gk]];
      for (var j = 0; j < 2; j++) {
        if (!cift[j][0].length) continue;
        var yakin = _dYerel(govde(cift[j][1]), _dKutu(cift[j][0]));
        if (!yakin.length) continue;
        var c = yield* _dPcA("intersection", [cift[j][0], yakin]);
        if (c.length) parca[2 * i + j] = { c: c, kimden: cift[j][1], kime: cift[j][2] };
      }
    } catch (e) { console.warn("D YASLAMA: " + x.kayit.id + " dolgusu kesilemedi:", e); }
    yield;
  }));
  parca = parca.filter(Boolean);
  yield* _dHepsi(_dGrupla(parca.length, function (i) { return parca[i].kimden; }).map(function* (grup) {
    for (var gi = 0; gi < grup.length; gi++) {
      var q = parca[grup[gi]], c = q.c, k = q.kimden;
      try {
        c = yield* _dPayDus(c, ver[k]);
        if (!c.length) continue;
        ver[k] = yield* _dPayKat(ver[k], c);
        q.son = c;
      } catch (e) { console.warn("D YASLAMA: " + k + " dolgu payı kesilemedi:", e); }
      yield;
    }
  }));
  parca.forEach(function (q) { if (q.son) (al[q.kime] = al[q.kime] || []).push(q.son); });
  var kimler = Object.keys(Object.assign({}, ver, al));
  kimler.forEach(function (k) { sonuc[k] = null; });         // kaynaktaki parça sırası sabit kalsın
  yield* _dHepsi(kimler.map(function* (k) {
    try {
      // Kademe rengi başına ayrı kesilir: tek kesimde Osmanlı'nın tâbi ve doğrudan parçaları
      // birleşip tek renge düşerdi (#717). Kazanılan parça doğrudan toprağın rengini alır (renk yok).
      var grup = {}, son = [];
      (dolguHam[k] ? dolguHam[k].parca : []).forEach(function (g, i) { var r = dolguHam[k].renkler[i]; _dPoliEkle(grup[r] || (grup[r] = []), g); });
      for (var r in grup) {
        var g = grup[r];
        if (ver[k]) g = yield* _dPcDayanikli("difference", g, [ver[k]]);
        _dKilsiz(g).forEach(function (p) { son.push({ p: p, renk: r }); });
      }
      if (al[k]) _dKilsiz(yield* _dPcA("union", al[k])).forEach(function (p) { son.push({ p: p, renk: k === "OSMANLI" ? "#8e0b22" : null }); });
      sonuc[k] = son;
    } catch (e) { console.warn("D YASLAMA: " + k + " dolgusu yazılamadı:", e); }
    if (!sonuc[k]) delete sonuc[k];
    yield;
  }));
  return sonuc;
}
// ⑥ İŞGAL TARAMASI DA HATTA DAYANIR (post-it #508). Tarama yerleşimin peteğinden gelir;
// gövde hatta yaslanınca kazanılan dilim taramasız, verilen dilim taramalı kalıyordu
// (Bosna 1900: Knin'in doğusu, Kladuşa, Stolac). Verilen dilim taramadan düşer; kazanılan
// dilim, yeni sahibinin en yakın yerleşimi o gün aynı devletin işgalindeyse taranır.
var _dIsgalKesik = {};                         // ISGALLER sırası → kesilmiş parça
function _dIsgalAcik(gun) {
  var l = typeof ISGALLER === "undefined" ? [] : ISGALLER, out = [];
  for (var i = 0; i < l.length; i++) if (gun >= gunIdx(l[i].f) && gun < gunIdx(l[i].t)) out.push(i);
  return out;
}
function _dIsgalImza(gun) { return _dIsgalAcik(gun).join(","); }
function _dIsgalParca(i, parca) { return _dIsgalKesik[i] || parca; }
function _dEnYakinYer(n, hk, gun) {            // n'ye en yakın, o gün hk'nin olan yerleşim (≤ 150 km)
  var l = window.YERLESIMLER || [], kx = 111.32 * Math.cos(n[1] * Math.PI / 180), en = 150, sec = null;
  for (var i = 0; i < l.length; i++) {
    var d = Math.hypot((l[i].lon - n[0]) * kx, (l[i].lat - n[1]) * 110.57);
    if (d < en && _dAyniTaraf(_dYerTarafi(l[i], gun), hk)) { en = d; sec = l[i]; }
  }
  return sec;
}
function* _dIsgalKesAdim(kabul, gun) {
  var acik = _dIsgalAcik(gun), sonuc = {};
  if (!acik.length || !kabul.length) return sonuc;
  var ham = acik.map(function (i) { return ISGALLER[i].parca; }), kutu = ham.map(_dKutu), ver = {}, al = {};
  for (var yi = 0; yi < kabul.length; yi++) {
    var y = kabul[yi], kt = _dKutu(y.g);
    for (var a = 0; a < acik.length; a++) if (_dKutuDeger(kt, kutu[a])) (ver[a] = ver[a] || []).push(y.g);
    for (var pi = 0; pi < y.g.length; pi++) {
      var p = y.g[pi], pk = _dKutu([p]), yakin = [];
      for (a = 0; a < acik.length; a++) {
        if (pk[0] - 0.5 <= kutu[a][2] && kutu[a][0] <= pk[2] + 0.5 && pk[1] - 0.5 <= kutu[a][3] && kutu[a][1] <= pk[3] + 0.5) yakin.push(a);
      }
      if (!yakin.length) continue;
      var yer = _dEnYakinYer(_dIcNokta(p), y.kime, gun);
      var ig = yer && (yer.isg || []).filter(function (x) { return gun >= gunIdx(x.f) && gun < gunIdx(x.t); })[0];
      if (!ig) continue;
      // aynı işgalcinin birden çok kaydı varsa yerleşimi içeren kayıt
      var uygun = yakin.filter(function (q) { return ISGALLER[acik[q]].id === ig.d; });
      var sec = uygun.filter(function (q) { return _dNoktaPolide(yer.lon, yer.lat, ham[q]); })[0];
      if (sec === undefined) sec = uygun[0];
      if (sec !== undefined) (al[sec] = al[sec] || []).push([p]);
    }
    yield;
  }
  yield* _dHepsi(Object.keys(Object.assign({}, ver, al)).map(function* (k) {
    try {
      var g = ham[k];
      if (ver[k]) g = yield* _dPcDayanikli("difference", g, ver[k]);
      if (al[k]) g = yield* _dPcDayanikli("union", g, al[k]);
      sonuc[acik[k]] = _dKilsiz(g);
    } catch (e) { console.warn("D YASLAMA: işgal taraması kesilemedi (" + ISGALLER[acik[k]].id + "):", e); }
    yield;
  }));
  return sonuc;
}
var _dDolguDegisti = false;
function _dDolguKaynaginiYaz(kesik) {
  if (typeof dolguHam === "undefined" || !harita.getSource("dolgu")) return;
  var kb = {}, fs = [], kimler = Object.keys(Object.assign({}, dolguHam, kesik));
  kimler.forEach(function (k) {
    var h = dolguHam[k], renk = h && h.renk;
    if (!renk) {                               // dolgusu yalnız bu kesimden gelen devlet
      if (k === "OSMANLI") renk = "#8e0b22";
      else renk = tabiGovdeRengi(k, suanki, DOLGU_RENK[k] || null);
      if (!renk) return;
    }
    var mp = kesik[k] && kesik[k].map(function (q) { return q.p; });
    var parca = mp ? mp.map(function (p) { return { type: "Polygon", coordinates: p }; }) : h.parca;
    if (!parca.length) return;
    var renkler = mp ? kesik[k].map(function (q) { return q.renk || renk; }) : h.renkler;
    kb[k] = { imza: (h ? h.imza : "") + (mp ? "D" + _dGovdeSayisi(mp) + "~" + Math.round(_dDuzAlan(mp)) : ""), renk: renk, parca: parca };
    parca.forEach(function (g, i) { fs.push({ type: "Feature", properties: { renk: renkler[i], kim: k }, geometry: g }); });
  });
  kenarB = kb;
  kenarIste();
  harita.getSource("dolgu").setData({ type: "FeatureCollection", features: fs });
}
// Son 24 hesap tutulur (oynatmada ileri-geri gidişte yeniden kesilmesin).
var _dGovdeOnbellek = {}, _dGovdeSira = [];
function _dGovdeOnbellekKoy(a, v) {
  _dGovdeOnbellek[a] = v; _dGovdeSira.push(a);
  if (_dGovdeSira.length > (_dTelefon ? 6 : 24)) delete _dGovdeOnbellek[_dGovdeSira.shift()];
}
// 4) kaynaklara yaz — değişmeyenler app.js'in kendi nesneleriyle
function _dYaslaUygula(gun, sonuc, atlanan) {
  _dYaslaSon = sonuc.yeni;                 // ölçüm/denetim için (tarayıcı konsolu)
  var yeni = Object.assign({}, sonuc.yeni);
  var osm = yeni.osmanli; delete yeni.osmanli;
  var vas = yeni.vassal; delete yeni.vassal;           // PAKET-0076-TABI-GOVDE-1004
  // Düzeltecek yabancı gövde yoksa ve kaynak zaten app.js'in hâlindeyse
  // yazma (583 devletlik setData pahalıdır).
  var yabanciVar = Object.keys(yeni).length > 0;
  if (yabanciVar || _dDevletDegisti) _dDevletKaynaginiYaz(gun, yeni);
  _dDevletDegisti = yabanciVar;
  var hOsm = null, hVas = null, hale = false;
  if (osm) { hOsm = _dOsmanliKaynaginiYaz(osm); _dOsmDegisti = hale = true; }
  else if (_dOsmDegisti && aktifDonem >= 0) { hOsm = _dOsmanliKaynaginiYaz(null); _dOsmDegisti = false; hale = true; }
  // Tâbi gövdesi: bugüne kadar yalnız osmanli + devlet yazılıyordu ⇒ tâbi taraf tanınsa bile
  // kesilmiş gövde haritaya HİÇ inmezdi (tek kollu yama "düzeldi" sanılırdı).
  if (vas) { hVas = _dVassalKaynaginiYaz(vas); _dVasDegisti = hale = true; }
  else if (_dVasDegisti && aktifDonem >= 0) { hVas = _dVassalKaynaginiYaz(null); _dVasDegisti = false; hale = true; }
  if (hale && aktifDonem >= 0) _dHaleYaz(hOsm, hVas);
  var dolguVar = Object.keys(sonuc.dolgu || {}).length > 0;
  if (dolguVar || _dDolguDegisti) _dDolguKaynaginiYaz(sonuc.dolgu || {});
  _dDolguDegisti = dolguVar;
  var isgalVar = Object.keys(sonuc.isgal || {}).length > 0, isgalEski = Object.keys(_dIsgalKesik).length > 0;
  _dIsgalKesik = sonuc.isgal || {};
  if ((isgalVar || isgalEski) && typeof isgalGuncelle === "function") isgalGuncelle(gun);
  _dYaslananlar = sonuc.yaslanan;
  _dYaslaSayac = Object.assign({}, sonuc.sayac, { atlanan: atlanan });
}
function _dYaslandiMi(kayitId) { return !!_dYaslananlar[kayitId]; }

// ---- ⑥ TOAST: hat üstüne gelince antlaşma + tarih ------------------------------
function _dToastHtml(kayit, sinif) {
  var d0 = _dBaslikDayanagi(kayit);
  var baslik = d0.ad || d0.kaynak || kayit.id || "Sınır";
  var tarih = d0.tarih ? " · " + ekEsc(_dGunYazi(String(d0.tarih).slice(0, 10))) : "";
  return "<b>" + ekEsc(baslik) + "</b>" + tarih +
    "<br><small>" + _dPencereSatiri(kayit) + "</small>" +
    "<br><small>" + ekEsc(D_SINIF_ETIKET[sinif] || sinif || "") +
    (_dYaslandiMi(kayit.id) ? " · renk bu hatta yaslandı" : "") + "</small>";
}
var _dToast = null, _dToastId = null;
function _dToastKapat() {
  if (_dToast) { _dToast.remove(); _dToast = null; _dToastId = null; }
}

// ---- GÖRÜNÜM ANAHTARI (BUTONLAR alanı — `#d-gorunum-grup`) -------------------
// 🔴 DALGA-0074/H-0003: eskiden MapLibre `addControl(..., "top-right")` idi ve
// `#harita-ust-sag` ile ÖRTÜŞÜYORDU (ölçüm dosyanın başındaki nota işlendi).
// Gövde aynı; değişen YALNIZ nereye asıldığı ve üslubun menüye uyması.
// ⚠️ Kurulum haritanın `load`una BAĞLI DEĞİL: `_dKatmaniKur` "Style is not done
//    loading" ile düşerse bile (ölçüldü — altlık rasteri inmediğinde oluyor)
//    anahtar ekranda kalmalı, yoksa kullanıcı ayarı büsbütün kaybeder.
function _dGorunumAnahtariKur() {
  var yuva = document.getElementById("d-gorunum-grup");
  if (!yuva || yuva.childNodes.length) return;      // yuva yok ya da zaten kurulu
  // MENÜ DÜZENİ (Emre, 22 Kasım 2026): dört düğme (Çizgi · İki renk · Hukukî · Fiilî) KATMAN LİSTESİNİN
  // diliyle iki satıra indi: bir kutu (Sınır çizgileri) + bir seçici (Sınır türü). İKİ RENK artık her zaman
  // açık (ayrı anahtar kalktı: 24 Eylül'deki tasarım varsayılan oldu). Hukukî/Fiilî ayrımı SAKLANDI: fiilî
  // görünüm yalnız çizgi eklemez, renk yaslamasını da (_dYaslaSiniflari) değiştirir — birleştirmek ayrı karar.
  _dIkiRenk = true;
  // AYAR-DUZELTME-1225: "Sınır çizgileri" kutusu + "Sınır türü" seçicisi TEK satırda birleşti:
  // Kapalı · Hukukî · Hukukî + fiilî. Değişkenler (_dGoster, _dGorunum) ve kalıcılık anahtarı aynı.
  var t = document.createElement("label");
  t.className = "secici-satir";
  t.title = "Belgeye/antlaşmaya dayalı milimetrik sınır çizgilerini göster / gizle. Çizginin her yarısı o yandaki devletin renginin koyusudur; hatta tıklayınca kaynak açılır.";
  var ta = document.createElement("span");
  ta.textContent = "Sınır çizgileri";
  var sec = document.createElement("select");
  sec.title = "Kapalı: çizgi yok. Hukukî: yalnız barış antlaşması/protokolle kararlaştırılmış sınırlar. Hukukî + fiilî: hukuken geçersiz olsa da fiilî (işgal/ateşkes) hat varsa o da gösterilir ve renk ona yaslanır.";
  [["kapali", "Kapalı"], ["hukuki", "Hukukî"], ["fiili", "Hukukî + fiilî"]].forEach(function (o) {
    var op = document.createElement("option"); op.value = o[0]; op.textContent = o[1]; sec.appendChild(op);
  });
  sec.value = _dGoster ? _dGorunum : "kapali";
  sec.addEventListener("change", function () {
    var kapali = sec.value === "kapali";
    var yeniGorunum = kapali ? _dGorunum : sec.value;
    var gorunumDegisti = yeniGorunum !== _dGorunum;
    _dGoster = !kapali;
    _dGorunum = yeniGorunum;
    try { localStorage.setItem("dSinirGoster", _dGoster ? "1" : "0"); } catch (e) {}
    _dGorunurlukUygula();
    if (gorunumDegisti && typeof haritaHazir !== "undefined" && haritaHazir && typeof suanki !== "undefined") {
      _dSinirGuncelle(suanki);
      _dYaslaPlanla(suanki);
    }
  });
  t.appendChild(ta); t.appendChild(sec);
  yuva.appendChild(t);
}

// ---- KATMAN KURULUMU (şemadan bağımsız, kalıcı) -------------------------------
function _dKatmaniKur() {
  if (!_dHazirMi() || harita.getSource("d-sinir-hat")) return;   // iki kez kurma
  try {
    harita.addSource("d-sinir-hat", { type: "geojson", data: bosVeri() });
    if (!_dBakisBagli) { _dBakisBagli = true; harita.on("moveend", _dYaslaBakis); }
    // Ekleme sırası = çizim sırası (MapLibre sonra eklenen layer'ı ÜSTE çizer).
    // C→E→F→D: hem HUKUKÎ (F üstte, sonra E, sonra C) hem FİİLÎ (D en üstte)
    // önceliğini TEK sabit sırayla karşılar — iki geometrik olarak çakışan
    // hat varsa (bugün örneği yok) üstteki görünür; veri BASTIRILMAZ (yukarı
    // bkz. _dAktifKayitlar başlığındaki not).
    // YARIM-YARIM (Emre, 24 Eylül): her sınıf İKİ katman — hat yönünün solu
    // `renk_sol`, sağı `renk_sag` (_dYarimRenkler); ikisi yan yana tek çizgi.
    var SINIFLAR = ["C", "E", "F", "D"];
    SINIFLAR.forEach(function (sinif) {
      var s = D_SINIF_STIL[sinif];
      var yw = s.yarim || s.genislik / 2;
      // Yakınlaştıkça kalınlaşır: uzakta ~yarım genişlik (harita boğulmasın),
      // z8'de 1,6 kat (iki yarım göz ayırt edebilsin — 1,8 px'te karışıyordu).
      var zg = function (c) { return ["interpolate", ["linear"], ["zoom"], 3, yw * 0.6 * c, 8, yw * 1.6 * c]; };
      [["sol", -1], ["sag", 1]].forEach(function (y) {
        var paint = { "line-color": ["get", "renk_" + y[0]], "line-width": zg(1),
                      "line-offset": zg(y[1] / 2), "line-opacity": s.opaklik };
        if (s.dash) paint["line-dasharray"] = s.dash;
        harita.addLayer({
          id: "d-sinir-hat-" + sinif + "-" + y[0], type: "line", source: "d-sinir-hat",
          filter: ["==", ["get", "sinif"], sinif],
          layout: { "line-join": "round", "line-cap": "butt" },
          paint: paint
        });
      });
    });
    // ⑥ İsabet hattı — görünmez, 14 px: 2-3 px'lik çizginin üstüne fareyi
    // tutturmak zor; toast bu katmandan tetiklenir.
    harita.addLayer({ id: "d-sinir-isabet", type: "line", source: "d-sinir-hat",
      layout: { "line-join": "round", "line-cap": "round" },
      paint: { "line-color": "#000", "line-width": 14, "line-opacity": 0 } });
    harita.on("mousemove", "d-sinir-isabet", function (e) {
      if (!_dGoster || !e.features || !e.features.length) return;
      var p = e.features[0].properties;
      var kayit = _dKayitIndeksi()[p.kayit_id];
      if (!kayit) return;
      harita.getCanvas().style.cursor = "pointer";
      if (_dToast && _dToastId === p.kayit_id) { _dToast.setLngLat(e.lngLat); return; }
      _dToastKapat();
      _dToastId = p.kayit_id;
      _dToast = new maplibregl.Popup({ closeButton: false, closeOnClick: false,
                                       className: "d-sinir-toast", offset: 14, maxWidth: "300px" })
        .setLngLat(e.lngLat).setHTML(_dToastHtml(kayit, p.sinif)).addTo(harita);
    });
    harita.on("mouseleave", "d-sinir-isabet", function () {
      harita.getCanvas().style.cursor = "";
      _dToastKapat();
    });
    _dGorunurlukUygula();
    // Tıklama da yalnız isabet hattından — sınıf katmanlarından da dinlenseydi
    // aynı tıklama iki balon açardı.
    ["d-sinir-isabet"].forEach(function (lyr) {
      harita.on("click", lyr, function (e) {
        var p = e.features[0].properties;
        var kayit = _dKayitIndeksi()[p.kayit_id];
        if (!kayit || !_dGoster) return;
        _dToastKapat();
        new maplibregl.Popup({ closeButton: true, maxWidth: "280px" })
          .setLngLat(e.lngLat)
          .setHTML(_dPopupHtml(kayit, p.sinif))
          .addTo(harita);
      });
      harita.on("mouseenter", lyr, function () { harita.getCanvas().style.cursor = "pointer"; });
      harita.on("mouseleave", lyr, function () { harita.getCanvas().style.cursor = ""; });
    });
    if (typeof haritaHazir !== "undefined" && haritaHazir && typeof suanki !== "undefined") {
      _dSinirGuncelle(suanki);
      _dYaslaPlanla(suanki);
    }
  } catch (e) {
    console.error("D KATMANI kurulamadı:", e);
  }
}

// ⑤ Çizgi + isabet katmanlarının görünürlüğü `_dGoster`a bağlı.
function _dGorunurlukUygula() {
  if (!_dHazirMi()) return;
  var v = _dGoster ? "visible" : "none";
  ["C", "E", "F", "D"].reduce(function (a, s) {
    return a.concat(["d-sinir-hat-" + s + "-sol", "d-sinir-hat-" + s + "-sag"]);
  }, ["d-sinir-isabet"]).forEach(function (id) {
    if (harita.getLayer(id)) harita.setLayoutProperty(id, "visibility", v);
  });
  if (!_dGoster) _dToastKapat();
}

// Kendi "load" dinleyicisi — app.js'in load işleyicisinden bağımsız.
if (typeof harita !== "undefined" && harita && typeof harita.on === "function") {
  harita.on("load", _dKatmaniKur);
}
// 🔴 DALGA-0074/H-0003 — görünüm anahtarı ARTIK haritaya bağlı değil: yuva
// (`#d-gorunum-grup`) DOM'da hazırsa hemen, değilse DOMContentLoaded'da kurulur.
// Katman kurulumundan AYRILMASININ ölçülmüş sebebi yukarıdaki nottadır.
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", _dGorunumAnahtariKur);
} else {
  _dGorunumAnahtariKur();
}

// guncelle() SARMALAMA — app.js'e dokunmadan canlı güncelleme.
// `guncelle` app.js'te üst seviyede tanımlı gerçek bir global (IIFE'siz
// dosya) — bu dosya app.js'TEN SONRA yüklenmek ZORUNDADIR.
(function () {
  if (typeof window.guncelle !== "function") {
    console.warn("D KATMANI: window.guncelle bulunamadı — canlı güncelleme BAĞLANAMADI (script sırası app.js'ten önce mi?).");
    return;
  }
  var _dEskiGuncelle = window.guncelle;
  window.guncelle = function () {
    var ben = this, arg = arguments, ayni = typeof _yalnizGovde !== "undefined" && _yalnizGovde;   // ayni: günün verisi indi
    var c = _dCizSarmala(function () { return _dEskiGuncelle.apply(ben, arg); }, ayni), r = c.r;
    if (typeof _atlama !== "undefined" && _atlama && _atlama.adim < 3) { _dTutulaniYaz(c.tutulan); return r; }   // HIZ-3012: kapı kendisi kurar
    if (typeof haritaHazir !== "undefined" && haritaHazir && typeof suanki !== "undefined") {
      // "load" bu dosya inmeden ateşlendiyse dinleyici hiç koşmaz, D hatları o oturumda
      // görünmezdi (30.12.2026'da ölçüldü, sayfa açılışlarının bir bölümünde).
      if (!harita.getSource("d-sinir-hat")) _dKatmaniKur();
      _dSinirGuncelle(suanki);
      _dYaslaYenidenPlanla(c.tutulan);
    } else _dTutulaniYaz(c.tutulan);
    return r;
  };
})();
