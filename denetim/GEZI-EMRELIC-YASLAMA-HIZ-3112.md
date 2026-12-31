# Sınır yaslaması süresi — EMRELIC, 31.12.2026 (sitenin yavaş bilgisayar sorunu için)

Ölçüm: kronoatlas.com (Koşu 1228), başsız Chrome (--headless=new, --enable-gpu), 1200x760,
tek sayfa, `tarihAyarla` ile güne gidildi, `_dYaslaIsi` 10 sn'de bir okundu.

| Gün | Yaslamanın bitişi |
|---|---|
| 1920-11-07 | 242. saniyede hâlâ sürüyordu (dilim sayacı 2533); süre ölçüm sonuna kadar kesin değil, en az 4 dk |
| 1399-01-01 (hemen ardından) | ilk okumada (10 sn) sürmüyordu |

- 121-131. saniyeler arasında dilim sayacı 5572'den 30'a düştü: iş yarıda yeniden planlanmış.
- Sekme: önde sayılacak biçimde (Page.bringToFront + odak öykünmesi), başsız; `visibilityState` ayrıca okunmadı.
- Boş RAM: açılmadan 6,0 GB; yaslama sürerken 3,3-4,2 GB.
- İşlemci: aşağıdaki satır. Ölçüm sırasındaki işlemci yükü ÖLÇÜLMEDİ (ölçümden az önce boşta %7).

İşlemci: Intel Core i5-8250U (4 çekirdek / 8 iş parçacığı, 1,6 GHz), 11,9 GB RAM, Intel UHD 620 + GeForce MX150.
