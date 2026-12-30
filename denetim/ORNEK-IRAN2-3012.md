# Bağımsız örneklem: gezi-iran2-3012 (1486e9c0f) ve osm-iran-3012 (38a24bbd3)

30 Aralık 2026. Evren 2f8fad3f5..1486e9c0f, ek 1486e9c0f..38a24bbd3. Yalnız rapor; veri düzeltilmedi, `denetle` koşulmadı.
TDV ve Iranica'ya istek atılmadı: yalnız onlara dayanan cümleler AÇILAMADI yazıldı. Haritaya bakılmadı (Chrome yok); "bakıldı" satırlarında yalnız maddenin varlığı sınandı.

## Hüküm: GİRER (YANLIŞ 0, BEYANSIZ 1)

Kusur: **Dera Gazi Han ve Dera İsmail Han kırılması 1739-01-01 (boşluk -> afsar) maddesiz kaldı.** Onu m-038894 (Lahor) açıklıyordu; madde 1739-02-01'e gitti, fark 31 gün. Doğrusu: iki dilim de 1739-02-01'e çekilsin. m-038894 Değişmez 2 evreninde olmayan bir dosyada durduğu için `denetle` bunu göstermeyebilir.

## 1. Birleşen 7 çift

| # | Silinen -> kalan | Aynı olay mı, bilgi korundu mu | Sonuç |
|---|---|---|---|
| 1 | m-007936 -> m-038524 | aynı olay, taraf ve odak tam | VAR (TDV AÇILAMADI) |
| 2 | m-008146 -> m-038535 | Çoban'ın ölümü; Bağdat Hatun gerekçesi düşmüş | VAR (TDV AÇILAMADI) |
| 3 | m-008551 -> m-588006 | Tebriz 1358. Yıl Wing 2016'da da 759/1358 | VAR |
| 4 | m-039222 -> m-017627 | İran-Sovyet 1921; yıl kartı günlü karta girmiş | VAR |
| 5 | m-011822 -> m-600014 | Gîlân 1592; odak üç şehir. 5 Şevval 1000 = 15 Temmuz 1592. Ahmed Han'ın Osmanlı yanlısı tutumu düşmüş | VAR (Iranica AÇILAMADI) |
| 6 | m-013552 -> m-013549 | Hîve 1740; odak beş yer | VAR (TDV/Iranica AÇILAMADI) |
| 7 | m-007930 -> m-038523 | Olcaytu'nun cülûsu; Şiîlik bilgisi m-007929 ve m-038527'de duruyor. `ic_not` hâlâ silinen 1304-05-21 kaydını anıyor | VAR |

Silinen kimliklerin anılması: yalnız m-008551, `data/olaylar_ek16.js:67` içindeki `ic_not_d`de; okura görünmez. m-588006 yazılmalı.
Eskiden kalan ikiz (bu dalın işi değil): m-007929 ile m-038527, ikisi de 1309-01-01 ve ikisi de Olcaytu'nun Şiîliği.

## 2. Günü değişenler

| Kayıt | Okunan | Sonuç |
|---|---|---|
| m-023610 Gazan 1295-10-19 | Hope, JRAS, s. 117: "assumed the throne in Tabriz on 19 October 1295" | VAR |
| m-023680 Olcaytu 1304-07-19 | Özgüdenli-Umanç 2023, s. 77: 15 Zilhicce 703 / 19 Temmuz 1304; çevrim aynı | VAR |
| m-008251 Aladağ 1336-07-24 | Wing 2016: 14 Zilhicce 736 / 24 Temmuz 1336; çevrim aynı. Erciş kırılması 1336-07-01, pencere içinde | VAR |
| m-026561, m-026564 Kirman 1794-10-24 | Ateş 2014: 1794, Kirman'da yakalandı, Tahran'da öldürüldü. Gün yalnız Iranica'da | yıl VAR, gün AÇILAMADI |
| m-038912 Şîraz 1758-03-01 | Mart 1758 yalnız TDV'de. Açar, Zend saldırısını 4 Şubat 1759'a koyar | AÇILAMADI |
| m-038888 Şîraz 1729-12-01 | yalnız TDV; Şîraz kırılması aynı gün | AÇILAMADI |
| m-038894 Lahor 1739-02-01 | Zilkade 1151 = 10 Şubat 1739'da başlar; ay doğru | çevrim VAR, cümle AÇILAMADI |
| m-038895 Kâbil 1739-12-01 | Ramazan 1152 = 2 Aralık 1739'da başlar; ay doğru | çevrim VAR, cümle AÇILAMADI |
| Gence 1735-03-21 | Abdusalamov: elibrary 403. 10 Mart Jülyen = 21 Mart Gregoryen; Bakü, Derbend, Şâbüran, Salyan, Tarki aynı gün kırılıyor | çevrim VAR, cümle AÇILAMADI |

Bayat notlar: m-008251'de `gun:"1336"`; m-038894 ve m-038895'te "t=...-01-01". Belge m-038888'i Kandehar kartı diye anıyor, kart Şîraz'dır.

## 3. Künye

devletler.js'teki dört satır künye ucu değil, künye içi maddedir (m-026561, m-023610, m-023680, m-026564). Künyeyi aşan yeni dilim 0. Zend künyesinin sonu 1794-10-24, maddeyle aynı. Yerleşim dilimleri bu dalda değişmedi.

## 4. +-30 gün

İlgili 149 kırılma sınandı: maddesiz kalan yalnız yukarıdaki Dera çifti. (Yaklaşık ölçüm: yer adı ya da taraf eşleşmesi; `denetle` değildir.)

## 5. "Bakıldı" listesi

Toplam 316 satır, belgenin tablosuyla aynı, mükerrer yok. 8 rastgele satır (tohum 30122028): 7'sinde o gün o künyenin maddesi var (safevi 1536, ilhanli 1303/1323/1337, kacar 1857 ve 1921-08-23, akkoyunlu 1453). Sekizincisi (kacar 1921-01-01), birleşmede silinen m-039222'nin günüdür. Gerçekten haritaya bakıldığı buradan sınanamaz.

## Ek: osm-iran-3012 (38a24bbd3) — GİRER

Tek veri satırı değişmiş: m-013349 Tiflis 1723-06-15 -> 1723-06-23. Kaynak açıldı (Çelik-Tuğluca, UTAD 6/2, 2022, s. 53): "23-24 Haziran 1723'te Tiflis kalesi savaşılmadan ele geçirildi". Kalenin alınış günüdür, sonraki bir giriş günü değil; Gregoryen, çevrim gerekmez. Aralığın ilk günü yazılmış, haritadaki dilim de 1723-06-23'te başlıyor. VAR. Küçük: `gun:` alanı ayda kalmış.
