# KAFKASYA G4 — yer_id / odak_yer ÖNERİ TABLOSU (9 Aralık 2026)

Dal `kafkasya-G4-1209` (taban `kafkasya-G1a-1209` @ 9ac139749). **YALNIZ BELGE:** data/arac'a yazılmadı; denetle/paketle/koşu yok.
Yöntem (scratchpad node+vm, `g4.js`): `data/kronoloji*.js` + `olaylar*.js` (333 dosya, paket_* hariç; **0 yüklenemedi**) + `devletler.js` künye-gömülü `kronoloji:` = **32.579** tekil kayıt. Kafkas ölçütü = `devlet/devletler/taraflar` ∩ 77 künye (`bolge:"kafkasya"` ∪ kimlik anahtar sözcüğü) **veya** dosya adı gurcistan/kafkasya → ilk geçişte **556** madde (kimlik tekilleştirilmiş). Boş = `yer_id` boş/yok **ve** `odak_yer` boş/yok → **21**. Yerleşim havuzu: `arac/girdi_listesi.py` 128 dosya, **5.635** nokta, 0 yüklenemedi (ad normalleştirme + metin eşleşmesi; 3 km tarama yapılmadı = **ölçülemedi**, yalnız ad varyantı).

## Ana bulgu
- `kronoloji_gurcistan.js` (45 madde): **boş 0** (`yer_id:""` olan 10 maddenin hepsinde `odak_yer` ya da `kapsam_genis:true` var; grep sayısı 11 = üstteki yorum satırı dahil).
- `olaylar_ortacag_anadolu_kafkasya.js` (Kafkasya'ya ait 36): **boş 0** (hepsinde `yer_id` dolu).
- Gerçek boşluk **15 madde** (21 − 6 gürültü): 5 Kilikya (`kronoloji_anadolu.js`) + 10 künye-gömülü `gurcistan` kronolojisi (devletler.js; bunlarda `devlet:` alanı da yok). Öteki 6 "boş" regex gürültüsü (aşağıda).

## ÖNERİ TABLOSU (öneri; data'ya yazılmadı)
| Madde | t | Başlık | Önerilen | Güven |
|---|---|---|---|---|
| m-007955 | 1307-01-01 | Sis Konsili | `yer_id:"Sis (Kozan)"` (37.449,35.816) | **kesin** (olay adı yeri taşır) |
| m-008719 | 1375-04-14 | Memlûk fethiyle Kilikya krallığı sona erdi | `Sis (Kozan)` | olası (başkent Sis'in düşmesi; yerleşim adı metinde geçmiyor) |
| m-006335 | 1201-01-01 | Cenevizlilerle ticaret antlaşması (Levon) | `Sis (Kozan)` | olası (başkent; antlaşma yeri kaynakta ölçülmedi) |
| m-007959 | 1307-11-17 | II. Hetum ve II. Levon öldürüldü | — | **bırak** (olay Anavarza'da; Anavarza noktası atlasta YOK; "Kilikya" bölge noktası, yer değil) |
| m-008326 | 1341-08-28 | IV. Levon baronlarca öldürüldü | — | **bırak** (yer kaynakta ölçülmedi) |
| m-022420 | 1122-01-01 | Tiflis'i alıp başkent yaptı | `Tiflis` (41.716,44.783) | **kesin** (aynı olay `kronoloji_gurcistan` m-005363'te `Tiflis`) |
| m-022418 | 1121-08-12 | Didgori Savaşı | `Tiflis` | olası (Didgori noktası YOK; gurcistan m-005357 de `Tiflis` yazar) |
| m-024158 | 1386-01-01 | Timur'un seferleri | `odak_yer:["Tiflis"]` | olası (m-008857 `Tiflis`) |
| m-024813 | 1490-01-01 | Krallık Kartli/Kaheti/İmereti'ye bölündü | `odak_yer:["Tiflis","Kutaisi","Telavi"]` | **kesin** (m-010200 aynı küme; 3 nokta da var) |
| m-025250 | 1555-05-29 | Amasya Barışı, Gürcistan bölündü | `odak_yer:["Amasya","Kutaisi","Tiflis"]` | **kesin** (m-011281 aynı küme) |
| m-025410 | 1590-03-21 | Ferhad Paşa Antlaşması | `odak_yer:["Tiflis"]` | olası (m-011804 `Tiflis,Tebriz,Şamahı`; Tebriz/Şamahı Osmanlı-Safevî tarafı) |
| m-026305 | 1762-01-01 | II. Herakli Kartli+Kaheti'yi birleştirdi | `odak_yer:["Tiflis","Telavi"]` | olası |
| m-026470 | 1783-08-04 | Georgievsk Antlaşması | `Tiflis` | olası (antlaşma Georgievsk'te [Rusya]; atlasta noktası yok, etki alanı Tiflis) |
| m-026710 | 1801-09-24 | Kartli-Kaheti Rusya'ca ilhak | `odak_yer:["Tiflis"]` | olası |
| m-022824 | 1184-01-01 | Tamar altın çağı (en geniş sınır) | — | **bırak** (ülke çapında; `kapsam_genis` uygun) |

**Sayım (tablo satırları, 15):** kesin 4 (m-007955, m-022420, m-024813, m-025250) · olası 8 (m-008719, m-006335, m-022418, m-024158, m-025410, m-026305, m-026470, m-026710) · bırak 3 (m-007959, m-008326, m-022824).

## Notlar
- 10 künye-gömülü gurcistan maddesinin (m-0224xx..m-0267xx) çoğu `kronoloji_gurcistan.js` maddelerinin yakın ikizidir; gömülü olanlarda hem `devlet:` hem `odak_yer` yok. Şema/aktarım kararı G2/koordinatör (gömülü `odak_yer` alanı devletler.js'te Rusya maddesinde kullanılıyor: m-029350).
- Regex gürültüsü (Kafkas değil, **öneri yok**): m-017812 Liberya, m-017925 Küba (`Kuba` Azerbaycan köyü ile ad eşleşmesi tuzağı), m-018229 BM Beyannamesi, m-012370/m-014329/m-015650 Japonya (edo-bakufu `kafkas` regex'ine takıldı: künye adı eşleşmesi, ölçüt hatası).
- Eşleşme yöntemi sınırı: yalnız madde başlığı+`d:` metninde birebir (normalleştirilmiş) ad geçişi; Gürcü yer adı yazım varyantı (Kartli→"Kartli" bölge noktası vb.) ve 3 km yakınlık **ölçülemedi**.
- Hiçbir sayı denetle ile sınanmadı; Değişmez 2/3 **ölçülemedi**. Ham çıktı: scratchpad `g4.json` (repoya girmedi).
