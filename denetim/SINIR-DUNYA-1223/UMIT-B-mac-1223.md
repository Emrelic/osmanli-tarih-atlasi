# UMIT-B (Amerika + Okyanusya, 68 olay) — YENİ harita ölçümü, Mac, 23.12.2026

Harita: `origin/main` e944cd257 (koşu 1222 inişi sonrası; araç başlığı hâlâ "KOŞU ÖNCESİ" damgası basar). Gövde: `devletler_harita.js` + `donemler.js` (`kodla.py coz-c`).
Girdi: `UMIT-olaylar-v2.tsv` (CShapes 68 olay, 34.480 maddelik tarama). Veriye ve motora YAZILMADI.
Yöntem: (1) `arac/olay_harita_uyum.py` (madde-bazlı, ±30 g) 77 devlet kimliğiyle koşuldu: 484 madde, 384 UYUMLU, 99 UYUMSUZ, 1 ölçülemedi (kimlik kümesi geniş: ingiltere/abd/almanya dahil, tüm dünya maddeleri; UMIT günlerine ±3 g denk gelen 18 madde: 15 UYUMLU, 3 UYUMSUZ = Saar 1920-12-17 (UMIT'le ilgisiz), Avustralya mandat 1920-12-17, Japonya 1891 (ilgisiz)).
(2) Araç madde-bazlı olduğundan 68 CShapes olayı için ek betik: olay gününün ±45 g içinde ilgili devletlerin gövde sınırı (f/t) değişimi, alan farkı ≥50 km² (işaret = beklenen yön) ölçüldü; aday kimlikler UMIT tablosundaki `atlas_kunye_idleri` + madde devletleri. Betikler scratchpad'de (repoya girmedi).
Kural: harita günü = fiilî egemenlik değişimi; ilan/imza/referandum/tanınma ayrı madde; gün farkı İLAN↔RESMÎ (hata değil) / GERÇEK-FARK (fiilî ≠ harita günü) diye ayrıldı.

## Sayılar (68)
| hüküm | n | not |
|---|---|---|
| UYUMLU | 26 | harita günü ±0 (bitiş/başlangıç +1 g sayım konvansiyonu hata değil) |
| KISMİ | 15 | yön/gün doğru, alan ya da gün farklı |
| UYUMSUZ | 3 | Acre ×2, Solomon 1899 |
| N/A-STATÜ | 13 | egemenlik değişmiyor, haritada kırılma beklenmez (eyalet, başkent, işgal, idarî) |
| N/A-KÜNYE | 11 | ayrı künye yok (Papua, Alman Yeni Gine, Fr. Polinezyası) → hüküm verilemez |
UYUMSUZ+KISMİ sınıfı: VERİ 15 · ARAÇ 2 (Şili–Arjantin 1902 alan payı: noktası olmayan bölge komşuya emilir, `uret_petek` davranışı) · TASARIM 1 (Yeni Gine 1920) · BAYAT 0 (bayat harita bulunmadı; ölçüm yeni ağaçta).

## Satır satır (yalnız UYUMLU olmayanlar; UYUMLU 26 satır aşağıda tek satır)
| gün · olay | hüküm | harita ölçümü | sınıf · gün türü |
|---|---|---|---|
| 1938-07-21 Bolivya/Paraguay (±105.300) | KISMİ | bolivya -29.490, paraguay +12.070 km², 0 g | VERİ · GERÇEK-FARK (fiilî Chaco denetimi 1935, atlas imza günü) |
| 1922-03-24 Kolombiya/Peru (±41.820) | KISMİ | kolombiya +25.653, peru -16.548, 0 g | VERİ · GERÇEK-FARK (Leticia fiilî devir 1930-08-17, +3063 g) |
| 1909-07-09 Peru/Brezilya/Bolivya (3 satır) | KISMİ | tam günde değişim YOK; 1909-11-09 (+123 g): brezilya +15.675, bolivya -14.283, peru -1.626 (işaretler doğru) | VERİ · çelişki (hakem: 07-09 Bolivya–Peru / 09-08 Brz–Peru / 09-15 protokol); 1909-11-09 değişiminin maddesi yok = Değişmez 2 adayı (ölçülmedi) |
| 1902-11-20 Şili/Arjantin (±44.680) | KISMİ | sili +5.679, arjantin -6.780 km², 0 g; alan payı %13-15 | ARAÇ (petek emilimi; yerleşim yok) · madde YOK (aynı gün sessiz kırılma = Değişmez 2 adayı) |
| 1899-03-24 Puna Şili/Arjantin (±47.290) | KISMİ | arjantin +18.892 km² 1899-07-05 (+103 g); şili tarafında azalış YOK | VERİ · fiilî devir günü bulunamadı; madde YOK |
| 1898-12-10 Porto Riko | KISMİ | abd +122.146, ispanya -118.743 km² (0 g, imza günü; Küba dahil) | VERİ · GERÇEK-FARK: fiilî ABD denetimi 1898-10-18 (-53 g); 1898-12-10 imza, 1899-04-11 yürürlük ayrı madde |
| 1898-12-10 Küba | KISMİ | aynı gün ispanya→abd; Küba'nın ayrı devleti 1902-05-20 (UYUMLU) | VERİ · GERÇEK-FARK: İspanyol egemenliği 1899-01-01 sona erdi (+22 g, UMIT tarama notu) |
| 1893-03-15 Solomon oluşum | KISMİ | ingiltere +28.540 km² 1893-08-15 (+153 g); `solomon-adalari` künyesi 1978'e kadar yok | VERİ+künye · okunmadı: protektora ilan günü |
| 1920-06-28 Yeni Gine (+9.456) | KISMİ | tam günde yok; fiilî devir 1914-09-17 haritada VAR (almanya -82.314, avustralya +65.028); Versailles günü 1919-06-28 (ingiltere +898.873) | TASARIM · CShapes günü 1919-06-28 ile karışmış olabilir (tahmin, kaynak okunmadı) |
| 1903-11-17 Acre Brezilya/Bolivya (±125.400) | UYUMSUZ | 0 g'de değişim YOK; brezilya +75.570 1902-09-18 (-425 g); 1904-03-10 brezilya -56.016 / bolivya +55.154 (YÖN TERS) | VERİ · Petrópolis maddesi var ama harita günü ve yönü tutmuyor |
| 1899-11-14 Solomon (+7.220) | UYUMSUZ | almanya -7.220 yok (1899-11-17 +413 km²); ingiltere büyük değişim 1900-01-01 | VERİ+künye · Üçlü Sözleşme 1899-12-02 maddesi var, Solomon devri günü okunmadı |

UYUMLU (26): Belize 1981-09-21 · Solomon 1978-07-07 · Surinam 1975-11-25 · PNG 1975-09-16 · Bahamalar 1973-07-10 · Fiji 1970-10-10 · Barbados 1966-11-30 · Guyana 1966-05-26 · T&T 1962-08-31 · Jamaika 1962-08-06 (hepsi `başladı`/`bitti` 0 g) · Surinam statü 1954-12-15 (hollanda-antilleri başladı) · Kanada 1948-07-22 + Newfoundland bitişi 1948-07-21 (harita fiilî günü 1949-03-31: kanada +180.839, newfoundland-komisyon -245.963 km² → İLAN↔RESMÎ, referandum +252 g; hata değil) · Ekvador/Peru 1942-01-29 (-113.348/+119.613, imza = harita günü) · Panama 1903-11-03 oluşum + Kolombiya (+50.620/-51.303) · Küba 1902-05-20 (+105.533) · Avustralya 1901-01-01 + 6 koloni bitişi (+1 g; Queensland dahil: `taraflar`ta olduğu için "madde yok" yanlış alarmdı) · Hawaii 1898-07-06 (harita 1898-08-12 abd +17.617, +37 g İLAN↔RESMÎ: Newlands 07-07, devir töreni 08-12).

N/A-STATÜ (13, harita kırılması beklenmez): Belize başkent 1970 · Brasília 1960 · ABD/Hawaii/Alaska eyalet 1959 ×4 (abd gövdesi 1959-01-02/03'te -17.282 km² değişiyor, Alaska'yla ilişkisi doğrulanmadı) · Solomon 1952 · Fr. Guyana 1946 departman + 1930 Inini (idarî, egemenlik değişmez) · Haiti 1934 çekilme + 1915 işgal · Canberra 1927 · NZ dominyon 1907 (+25 g İLAN↔RESMÎ; 1907-09-26 kaynaklı, hakem korunur).
N/A-KÜNYE (11): Papua/Yeni Gine 1949 ×3 (PNG oluşum, Papua bitiş, Yeni Gine bitiş) · Papua 1920-12-17, 1905-11-16, 1888 · Alman Yeni Gine 1914-11-11, 1910, 1900-01-01, 1891 · Fr. Polinezyası 1903-05-19.

## Künye eksikleri (ayrı satır)
| künye | harita durumu | ölçüm |
|---|---|---|
| British New Guinea / Papua (1888-1949) | ayrı devlet yok; ingiltere→avustralya 1906-09-01 (ingiltere -39.712, avustralya +42.577 km²) | CShapes Papua statü 1905-11-16 ↔ harita 1906-09-01 (+289 g İLAN↔RESMÎ: Papua Act 1905 / yürürlük 1906; kaynak okunmadı) |
| Alman Yeni Gine (1884/99-1914) | `almanya` gövdesinde; devir 1914-09-17 ölçüldü (UYUMLU) | CShapes 912 satırları ayrı künye ister |
| Britanya Solomon Himayesi (1893-1978) | `ingiltere` içinde; 1978'de `solomon-adalari` | 1893-08-15 ve 1900-01-01 değişimleri künyesiz |
| Fransız Polinezyası (1903-) | `fransa` içinde, değişim yok | N/A |
Not: `ingiliz-hondurasi`, `papua-yeni-gine-avustralya`, `yeni-guney-galler`, `hawaii-cumhuriyeti` gövde dönemlerinde ayrı devlet olarak yok (künyede var) → gövde ölçümü ana devlette yapıldı.

## 17 "madde yok" satırı — madde önerisi (yazılmadı)
| satır | durum | öneri |
|---|---|---|
| 1949-07-01 PNG, 1949-06-30 Yeni Gine, 1948-07-22 Kanada, 1900-12-31 Queensland | ZATEN MADDELİ (4) | yok |
| 1902-11-20 Şili/Arjantin Andes hakem (RIAA IX) | gerçek eksik; harita aynı gün kırılıyor | madde 1902-11-20 (tek kaynak, ham taranmış görsel: okunmadı); fiilî uygulama 1903 ayrı |
| 1899-03-24 Puna de Atacama (RIAA XXVIII) | gerçek eksik; harita 1899-07-05 | madde 1899-03-24 (hakem) + fiilî devir günü bulunursa 1899-07-05 ile hizala |
| 1909 Peru/Brezilya/Bolivya (3 satır) | çelişki, hakem bekliyor | adaylar 07-09 · 09-08 · 09-15; harita 1909-11-09 değişiminin kaynağı belirlenmeli |
| 1898-07-06/08-12 Hawaii | madde YOK (harita 08-12) | 1898-08-12 devir töreni (+ 1898-07-07 Newlands ayrı madde); kaynak okunmadı |
| 1930-07-06 Fr. Guyana, 1920-06-28 Yeni Gine, 1903-05-19 Fr. Polinezyası, 1899-11-14 Solomon, 1893-03-15 Solomon | öneri yok (idarî / kaynak yok / okunmadı) | borç |
Ek (satırsız): Leticia fiilî devir 1930-08-17 · Porto Riko fiilî denetim 1898-10-18. Zaten maddeli (yazma): Panama 1903-11-03, Alaska 1959-01-03, Hawaii 1959-08-21, Newfoundland 1949-03-31, Rabaul 1914-09-17 (harita da 1914-09-17 UYUMLU).
Özet: gerçek yeni madde 3 olay (1902, 1899, Hawaii 1898) + 2 ek (Leticia, Porto Riko) + 1909 hakemi.

## Takılanlar / okunmadı
- Yakınlık (km) ölçülmedi: UMIT olaylarında koordinat yok; hüküm yakınlığa bakmadan verildi. Pencere ±45 g, eşik 50 km².
- Aday kimlikler elle/künyeden; haritada ayrı devleti olmayanlar (yukarı) ana devletten ölçüldü.
- RIAA PDF'leri, Inini/Papua Act/Newlands birincil metinleri, protektora ilan günü: okunmadı. "Fiilî devir günü" iddialarının çoğu UMIT ajan çıktısı (tek kaynak); atlasa girmeden önce TEYİT gerekir.
- 1909-11-09, 1899-07-05, 1902-11-20 harita kırılmalarının ±30 g maddesi yok görünüyor: tam `denetle.py` Değişmez 2 koşulmadı (Mac, ana ağaç ölçülemez).
