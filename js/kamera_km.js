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

// Elle/YZ ile verilen istisnalar: { "t|fnv(baslik ilk 24 harf)": km }.
// Anahtar KARMADIR (Turkce metin degil): ceviri cikarici Turkce harfli dizgeleri arayuz metni sanip
// kuyruga aliyordu. Anahtar: KAMERA_KM.anahtar(madde) (tarayici konsolu ya da node).
var ISTISNA = {
  // Kural "kendi-devlet" sayip devlet govdesine aciyor ama olay yerel/bolgesel (olcum: kamera-yukseklik-olcum.md)
  "1914-08-15|31572a99": 700,    // Panama Kanali
  "1581-04-16|f7c32a97": 1200,   // Tomar Cortes
  "1521-01-01|8d942e49": 1500,   // Ali Mugayet Sah / Portekiz
  "1945-09-02|4e468103": 600,    // Japonya teslimi
  "1788-01-26|6b9a287a": 1200,   // Yeni Guney Galler
  "1801-01-01|67301c3e": 900,    // Irlanda Birlik Yasasi
  "1873-02-11|399b2a01": 1500,   // Ispanya Cumhuriyeti
  "1847-12-23|3fa03dd2": 900     // Abdulkadir teslimi
};

function fnv(s) {
  var h = 0x811c9dc5;
  for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
  return h.toString(16);
}
function anahtar(m) { return (m && m.t ? m.t : "") + "|" + fnv(String((m && m.b) || "").slice(0, 24)); }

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
