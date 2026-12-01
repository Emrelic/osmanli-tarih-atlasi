// KAMERA-YUKSEKLIK-1201 — kronoloji maddesinin "kaç km genişlikte görüneceği" (saf mantık katmanı)
//
// Emre (1 Aralık 2026): "tüm kronoloji maddelerinin haritada nasıl bir yükseklik ayarı ile
// gösterilmesi gerektiğine dair araştırma yap … varsayılan olarak bu ayarlar geçerli olsun, ya da
// kullanıcı ayarlardan kendi ayarlarını aktifleştirebilsin."
//
// ÖLÇÜLDÜ (denetim: side-session-notes/kamera-yukseklik-olcum.md): madde kamerası iki seviyeden
// ibaretti — odak_yer'li %60 madde ~150 km (şehir), kalanı ⚙ sürgünün 750 km'si; aradaki bölge
// ölçeği yoktu. 4 Temmuz 1776 aynı olay üç kronolojide 142 / 750 / ~1500 km gösteriliyordu.
//
// ⚠️ DOM'A DOKUNMAZ (js/odak_zoom.js ile aynı ilke): node'da sınanır. Haritaya bağlantı app.js'te
// (`kameraMaddeKm` · `kameraSinirla` · `gorusGenisligiKm`).
//
// KURAL (varsayılan) — km = max(tür tabanı | kendi-devlet maddesinde gövde × 1,35) × dünya önemi
//   · KENDİ-DEVLET maddeleri (kuruluş/son/bölünme/birleşme): devletin O GÜNKÜ gövdesi görünsün.
//     Denizaşırı imparatorlukların gövdesi (Portekiz ~17 000 km) kuralı şişirir ⇒ gövde TAVANI.
//   · öteki türler: olayın doğal ölçeği (savaş şehir/saha, antlaşma bölge, toprak el değişimi geniş).
//   · dünya=5 ×1,5 · dünya=4 ×1,25 (çağ açan olay yukarıdan görünür).
//   · sınır 250–6000 km.
// İSTİSNA tablosu kuralın bozduğu yerler içindir; anahtar `t|başlığın ilk 24 harfi`.
(function () {
"use strict";

var TUR_TABAN = {
  savas: 300, isyan: 350, hukumdar: 250, olum: 250, kultur: 300, bilim: 300, din: 300,
  ekonomi: 400, antlasma: 500, siyaset: 500, siyasi: 500, diplomasi: 600, ittifak: 700,
  idari: 500, vassal: 600, isgal: 900, fetih: 900, "toprak-kazanc": 1200, "toprak-kayip": 1200,
  hanedan: 400
};
var KENDI_DEVLET = { kurulus: 1, son: 1, bolunme: 1, birlesme: 1 };
var VARSAYILAN_TABAN = 400;
var GOVDE_CARPAN = 1.25, GOVDE_TAVAN_KM = 2200;
var ALT_KM = 250, UST_KM = 6000;

// Elle/YZ ile verilen istisnalar: { "t|başlık24": km }.
var ISTISNA = {
  // Kural "kendi-devlet" sayıp devlet gövdesine açıyor ama olay yerel/bölgesel (ölçüm: kamera-yukseklik-olcum.md)
  "1914-08-15|Panama Kanalı açıldı": 700,
  "1581-04-16|Tomar Cortes'i — II. Fel": 1200,
  "1521-01-01|Ali Mugâyet Şah Portekiz": 1500,
  "1945-09-02|Japonya Tokyo Körfezi'nd": 600,
  "1788-01-26|Vali Arthur Phillip Yeni": 1200,
  "1801-01-01|İrlanda Birlik Yasası — ": 900,
  "1873-02-11|Birinci İspanya Cumhuriy": 1500,
  "1847-12-23|Emîr Abdülkādir Fransızl": 900
};

function anahtar(m) { return (m && m.t ? m.t : "") + "|" + String((m && m.b) || "").slice(0, 24); }

// m: madde ({t,b,tur,dunya}) · govdeKm: o günkü sahip devletin gövde genişliği (km) ya da null.
// Dönüş: { km, kaynak } — kaynak "istisna" | "kendi-devlet" | "tur".
function kameraKural(m, govdeKm) {
  if (!m) return null;
  var ist = ISTISNA[anahtar(m)];
  if (typeof ist === "number" && ist > 0) return { km: ist, kaynak: "istisna" };
  var w, kaynak;
  if (KENDI_DEVLET[m.tur] && govdeKm > 0) {
    w = Math.min(GOVDE_TAVAN_KM, GOVDE_CARPAN * govdeKm); kaynak = "kendi-devlet";
  } else {
    w = TUR_TABAN[m.tur] || VARSAYILAN_TABAN; kaynak = "tur";
  }
  var du = +m.dunya || 0;
  if (du >= 5) w *= 1.5; else if (du === 4) w *= 1.25;
  return { km: Math.round(Math.max(ALT_KM, Math.min(UST_KM, w))), kaynak: kaynak };
}

// Kaydırıcı: -3 (yakın) … +3 (uzak); her kademe ×1,6. Sınır aynı.
function kaydir(km, kademe) {
  var k = Math.max(-3, Math.min(3, +kademe || 0));
  return Math.round(Math.max(ALT_KM / 2, Math.min(UST_KM * 1.6, km * Math.pow(1.6, k))));
}

var _K = (typeof window !== "undefined") ? window : globalThis;
_K.KAMERA_KM = { kural: kameraKural, kaydir: kaydir, istisna: ISTISNA, anahtar: anahtar,
                 TUR_TABAN: TUR_TABAN };
if (typeof module !== "undefined") module.exports = _K.KAMERA_KM;
})();
