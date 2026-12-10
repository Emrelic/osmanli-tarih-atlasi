# SİTE DENETİMİ — öncelikli 10 madde (LAB, 10 Aralık 2026)

Taban: `main` 69df9a8fb. Kaynak rapor: `lab-site-elestiri-1208` dalı `denetim/SITE-ELESTIRI-1208.md`
(beş şapka, 14 maddelik yol haritası). Bu belge onu bitirir: 69df9a8fb üzerinde yeniden ölçer,
kapanan maddeleri düşer, kalanları en çok 10 maddeye indirir.

## Kapananlar (69df9a8fb'de ölçüldü; güven paketi 91e290bdf…b410480e1, birleşim 6ce30a703)
- SRI: `index.html`de MapLibre CSS/JS ve polygon-clipping'de `integrity` var (3 öğe).
- Geliştirici jetonu `sessionStorage`da; eski `localStorage` kaydı taşınıp siliniyor (`js/gelistirici.js:1596-1598`).
- Tanıtım turu kendiliğinden açılmıyor (`js/tanitim.js:330`); beta penceresi ince şerit.
- "Metinler kaynaklıdır" altbilgisi `index.html`/`js/` içinde 0 kez geçiyor (dürüst altbilgi + Yöntem sayfası, b30315b26).
- Duman testi ve konsol hatası düzeltmesi güven paketinde (8e96359c1); LAB'da tarayıcıyla yeniden koşulmadı (RAM 0,3 GB boş).
- CLAUDE.md MapLibre sürüm çelişkisi kapandı (5.24.0).

## Kalan 10 madde (öncelik sırası: güven → doğruluk → ilk izlenim → hız → derinlik)

| # | Alan | İş | Kanıt (69df9a8fb) | Etki / maliyet |
|---|---|---|---|---|
| 1 | Yazılım | **CSP yok.** SRI geldi ama `Content-Security-Policy` meta/üstbilgisi yok; jeton sessionStorage'da olsa da XSS ile okunabilir | `index.html`de "Content-Security" 0 | yüksek / küçük |
| 2 | Kaynak | **Hassas maddeler:** Kosova 1389 maddesi hâlâ "kesin yenilgi" (`data/olaylar.js:27`), sitenin karşı-anlatı kartıyla çelişiyor. 1894-96, 1909 Adana, 24 Nisan 1915 maddeleri tek satır taramasında 0 (çok satırlı kayıt kaçmış olabilir). İki taraftan hakemli kaynak + ikinci okuyucu | grep | yüksek / orta |
| 3 | Kaynak | **Tarih hataları (9 Aralık çapraz denetimi, 50 madde):** 3 YANLIŞ (iran-C Lutf Ali Han 1794-01-01 → TDV Aralık 1794; V9d Kara Ölüm 1348-01-25 = deprem günü; V9d St Titus 9→8 Ağustos), 1 KISMEN, 2 GÜN TEYİTSİZ. Ayrıntı `lab-capraz-1209:denetim/CAPRAZ-DENETIM-1209.md` | dal | yüksek / küçük |
| 4 | Kaynak | **Kaynaksız ve yalnız-Vikipedi künye maddeleri** (8 Aralık ölçümü: 1.888 kaynaksız, 1.147 yalnız Vikipedi) için "taslak" rozeti ve kaynak kampanyası. Yöntem sayfası sayıyı söylüyor, madde düzeyinde işaret yok | 8 Aralık ölçümü; yeniden ölçülmedi | yüksek / orta |
| 5 | Arayüz | **"Tarih notu":** `ic_not`taki kaynak çelişkileri kullanıcıya görünmüyor (çekirdekte 724/1.636); 171 maddede `kesinlik` boş | 8 Aralık ölçümü | yüksek / orta |
| 6 | Materyal | **Atıf altyapısı:** `LICENSE` ve `CITATION.cff` yok (69df9a8fb'de ikisi de yok); kalıcı `kimlik` URL'si ve "nasıl atıf yapılır" bloğu yok; kaynakçada yazar/cilt/sayfa yok | `Test-Path` | yüksek / orta |
| 7 | Arayüz | **Araç çubuğu:** Dizin/Kaynakça/Yüzyıllar hamburger arkasında; 4 arama kutusu; uçuş ayarları kamera dilinde, "varsayılana dön" yok; adlandırma tutarsız (Kaynakça/Kaynaklar, Forum/Kahvehane) | 8 Aralık tıklama envanteri | yüksek / orta |
| 8 | Yazılım | **İlk yük ~20 MiB / ~450 istek** (telefonda da); `dunya-ac`/`dunya-esik` ayarı sayfayı yeniliyor. Hedef: dönem/bölge geç yükleme, ilk boya < 3 MiB | 8 Aralık ölçümü | en yüksek / büyük |
| 9 | Yazılım | **Önbellek çalkantısı:** her `main` push'u yayın; paketler yeniden damgalanıyor. Günlük toplu yayın + içerik adresli paket adı (dönen ziyaretçi indirmesi ölçülmedi, tahmin) | `?v=` damgası | yüksek / orta |
| 10 | Arayüz + materyal | **Görsel düzen ve derinlik:** dizinde ad/tarih sütun çakışması; 24 px altı dokunma hedefi (masaüstü 52, telefon 18); renk körlüğü sınaması; zayıf dönemler (14. yy 1,1 madde/yıl, 1750-74 yalnız 26 madde); `app.js` 21.539 satır, 42 `console.error` çağrısı | `wc`, grep | orta / orta-büyük |

**Öneri:** 1 + 3 küçük ve hemen yapılabilir (HAVVA, tek oturum). 2 ve 4-5 ikinci dalga
(tarihçi + kaynak kampanyası). 8-9 ayrı mimari iş, en büyük kullanıcı kazancı; Emre'nin kararı gerekir
(yayın ritmini değiştirir).

## Ölçülemeyen
- `py arac/denetle.py` 69df9a8fb'de **ÖLÇÜLEMEDİ**: `coz-c` bitti (devletler_harita 396 MB / 573 sn,
  donemler 79 MB / 35 sn), `denetle` koşarken bellek darlığı yüzünden süreç sistemce durduruldu; yeniden
  başlatılmadı. KASA ya da MAC'te ölçülmeli.
- `py arac/ceviri.py durum` (69df9a8fb): 29 dil × arayüz 2.099 / devlet 2.315 / olay 5.196 tamam;
  bayat 0, eksik 0. Yetim: arayüz 80-365/dil, olay 0-5/dil.
- Tarayıcı duman testi ve konsol hatası sayısı 69df9a8fb'de yeniden koşulmadı (LAB'da 0,3 GB boş RAM).
- 4, 5, 7, 8, 9'daki sayılar 8 Aralık ölçümüdür; 69df9a8fb'de yeniden ölçülmedi.
- Madde 2'deki "0" tek satırlık regex taramasıdır; çok satırlı kayıtlar gözden kaçmış olabilir.
