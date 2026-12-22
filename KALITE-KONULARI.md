# KALİTE KONULARI — sitenin kalitesini oluşturan 12 iş kalemi

Emre, 22 Aralık 2026. Her seferinde yeniden düşünülüp yazılmasın diye kaydedildi.
Her kalemin yanında: ölçen araç, token maliyet sınıfı (D=düşük/betik, O=orta, Y=yüksek/model okuması),
gece-gündüz işi (model gerekir mi).

| # | Konu | Ölçen / yapan araç | Maliyet |
|---|---|---|---|
| 1 | Devlet künyeleri (ad, f/t, boya anahtarı, hayalet devlet) | `denetle.py`, `devletler.js` | D (betik) + Y (kaynak teyidi) |
| 2 | Kronoloji denetimi (maddenin kendisi: gün, kaynak, çelişki) | kaynak merdiveni, `teyit_uygula.py` | Y |
| 3 | Kronoloji ↔ harita uyumu (Değişmez 2: ±30 gün) | `denetle.py` | D |
| 4 | Yerleşim indeksi: yerleşim tarih sahnesine zamanında çıkıyor mu | `denetle.py` Değişmez 1, mükerrer tarama | D |
| 5 | Ek okuma kartları (kişi, devlet, tartışma, sebep-sonuç, kültür, sanat, bilim…) | `ekokuma_*`, hızlı yol (2 bağımsız tam metin) | Y |
| 6 | D/E/F tipi modern sınırlar (1900 sonrası, bugünkü sınırlar) | sınır tipi hiyerarşisi, tarih başına taramalar | O |
| 7 | Enklav, ekslav, devlet içi boşluk, iki devlet arası boşluk, deniz-devlet boşluğu, çöl/dağ/bozkır boşlukları | `__BOSLUK__` taraması, poligon taraması | D |
| 8 | Sınır anomalileri: uç uca değmeme, boşluk, üst üste binme, sınır hattına yaslanmama | poligon taraması (JS), `denetle` Değişmez 8 | D |
| 9 | Kronoloji başlık+içerik çapraz teyidi: ≥2 bağımsız akademik kaynak, mümkünse çok dil/devlet sitesi | kaynak merdiveni, hakemli karar | Y |
| 10 | Çeviri: bütün aktif dillerde arayüz + kronoloji | `ceviri-yenile` skill'i, çeviri tavanı | O (Sonnet) |
| 11 | Site tasarımı, veritabanı/yayın tasarımı, açılış performansı, mobil/masaüstü, kullanıcı ayarları | telefon ölçümü, `VERITABANI-ISTISARE-2112.md` | O |
| 12 | Forum konusu (aday keşfi; veri değil, teyit şart) | `denetim/FORUM-KONU-*.md` | Y |

## Öncelik (Emre, 22.12): modern zaman sınırları (6) en başta; veritabanı reformu (11) ikinci.

## Harita denetimi: kod yoluyla (insan gibi ekrandan bakmadan)
Harita `data/*.js` poligonlarından çizilir; poligonlar JS ile okunur. Üst üste binme, boşluk, küçük parça,
uç uca gelmeme **geometri hesabıyla** ölçülür (EMRELIC tarama: 42 tarih, 98 örtüşen çift).
Ekran görüntüsü yalnız şüpheli noktayı gözle teyit için.
