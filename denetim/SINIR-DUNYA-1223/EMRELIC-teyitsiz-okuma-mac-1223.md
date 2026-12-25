# EMRELIC TEYİTSİZ 40 satır: MAC okuma turu (23 Aralık 2026)

Girdi: `EMRELIC-yeniden-sinif.tsv` (40 TEYİTSİZ satır). `data/` değişmedi. Atlas günü sınıfı tsv'deki
`atlas_gunu` ve `atlas_gunu_hangisi` sütunundan alındı.

## Okuma dürüstlüğü (önce bunu oku)

- Bu turda **hiçbir satıra "tek ciddi kaynak" ya da "çift teyit" verilemedi.** Akademik tam metin okunamadı.
- Denenenler: ETH ISN Durand PDF (metin çıkmadı, sıkıştırılmış PDF), Iranica "Durand Line" (HTTP 403),
  Taiwan Panorama (HTTP 403), UMP Pahang makalesi (zaman aşımı). 403 sonrası aynı siteye yeniden istek ve
  atlatma yapılmadı. Kalan bilgi **arama özeti** (Vikipedi ağırlıklı) olup kaynak sayılmaz; yalnız "ADAY" yazıldı.
- Güven sözlüğü: ÇT = çift teyit · TCK = tek ciddi kaynak · BUL = bulunamadı/okunamadı (arama özeti ADAY).
- Sınıflar: DOĞRU-FİİLÎ / ATLAS-İLAN-GÜNÜ / ATLAS-RESMÎ-GÜNÜ / EKSİK-MADDE / BULUNAMADI.
  EKSİK-MADDE = atlasta o olay için kırılma/madde yok.

## Tablo

| # | Devlet | Olay | Atlas günü (tür) | Fiilî gün | İlan / imza / yürürlük | Kaynak (okunan / aday) | Sınıf | Güven |
|---|---|---|---|---|---|---|---|---|
| 3 | Kazakistan | Bağımsızlık | 1991-12-16 (ilan) | okunmadı | 12-16 Anayasa Yasası | K1 üçüncü taraf hukuk veritabanı | ATLAS-İLAN-GÜNÜ | BUL (fiilî) |
| 4 | Azerbaycan | Bağımsızlık | 1991-10-18 (yasa) | okunmadı | 08-30 bildiri; 10-18 Anayasa Aktı | A1 legalacts.az | ATLAS-İLAN-GÜNÜ | BUL (fiilî) |
| 5 | Ermenistan | Bağımsızlık | 1991-09-23 (ilan) | okunmadı | 09-21 referandum; 09-23 ilan | AR1 US Helsinki Commission raporu | ATLAS-İLAN-GÜNÜ | BUL (fiilî) |
| 6 | SSCB | Alma-Ata | kırılma yok | okunmadı | 12-21 Alma-Ata (okunmadı); 12-25 Gorbaçov istifası | SB1 US Office of the Historian | EKSİK-MADDE | BUL |
| 9 | Tacikistan | Bağımsızlık | 1991-09-09 (ilan) | okunmadı | 09-09 bildiri | TJ1 vkd.tj metni | ATLAS-İLAN-GÜNÜ | BUL (fiilî) |
| 10-11 | Gürcistan / SSCB | Bağımsızlık | 1991-04-09 (ilan) | okunmadı | 04-09 Yeniden Kurma Aktı | GE1 rrc.ge Akt metni | ATLAS-İLAN-GÜNÜ | BUL (fiilî) |
| 12 | Özbekistan | Bağımsızlık | 1991-08-31 (ilan) | okunmadı | 08-31 yasa 336-XII | UZ1 lex.uz | ATLAS-İLAN-GÜNÜ | BUL (fiilî) |
| 13-14 | Kırgızistan / SSCB | Bağımsızlık | 1991-08-31 (ilan) | okunmadı | 08-31 bildiri (LoC 08-30) | KG1 archontology.org | ATLAS-İLAN-GÜNÜ | BUL (fiilî) |
| 44-46 | G. Vietnam / K. Vietnam / Fr. Vietnam | Cenevre 1954 | 1954-07-21 (resmî ateşkes) | Hanoi 10-10, Haiphong 1955-05-01 (atlasta ayrı) | 07-21 Cenevre | VN1 history.state.gov (gün yok) | ATLAS-RESMÎ-GÜNÜ | BUL (fiilî sınır günü) |
| 72, 76 | Çin / Tayvan | Tayvan devri 1945 | 1945-10-25 (teslim töreni) | ADAY: tören 10-25 Taipei, Chen Yi/Andō; hukukî devir 1952 antlaşması sonrası tartışmalı | 10-25 tören | arama özeti (ansiklopedik); Taiwan Panorama 403 | ATLAS-RESMÎ-GÜNÜ | BUL (akademik okunmadı) |
| 77, 80 | D. Aden Koruması / Aden | Aden 1937 | kırılma yok | okunmadı | ADAY: 1937-04-01 Crown Colony (Government of India Act 1935; Aden Colony Order 1936); arama özetinde "citation needed" | ikincil özet, okunmadı | EKSİK-MADDE | BUL |
| 81 | Suudi Arabistan | Ad değişikliği | 1932-09-18 (kararname) | fiilî toprak değişimi yok | 09-18 kararname | SA1 history.state.gov | ATLAS-RESMÎ-GÜNÜ (ad) | BUL (CShapes 09-23 dayanaksız) |
| 84-85 | Moğolistan / Çin | Moğolistan 1921 | 1921-07-11 (yeni hükümet) | Urga Temmuz başı (gün okunmadı) | 03-13 geçici hükümet; 07-11 hükümet | MN1 LoC ülke etüdü | ATLAS-RESMÎ-GÜNÜ | BUL (fiilî gün) |
| 86-87 | Suriye / Irak | Fr.-İng. sınır sözleşmesi | kırılma yok | okunmadı | ADAY: 1920-12-23 ön sözleşme; sınır komisyonu; 1923-03-07 memorandum değişimi, yürürlük ~03-10 (arama özeti) | ikincil özet, okunmadı | EKSİK-MADDE | BUL |
| 90 | Ürdün | San Remo | kırılma yok (04-26) | belirlenemedi (Amman 1918 İng., Faysal yönetimi) | 1920-04 San Remo | SY1 LoC | EKSİK-MADDE | BUL |
| 95 | SSCB (Hive) | Hive 1920 | 1920-04-26 (HHC ilanı) | ADAY: Hive Şubat 1920 başı Kızıl Ordu + Genç Hivalılar; han 02-02 çekildi (CShapes 02-02 ile uyumlu); Cüneyd Han Şubat başında yenildi | 04-26 Hive Sovyetler Kongresi cumhuriyet ilan etti | arama özeti (Vikipedi/ansiklopedik) | ATLAS-İLAN-GÜNÜ | BUL (akademik okunmadı); atlas kaydı TDV'ye dayanır |
| 100 | Katar | 1916 himaye | kırılma yok (1913-07-29) | okunmadı | 1916-11-03 (okunmadı) | QA1 yalnız 1971 öncesi himaye | EKSİK-MADDE | BUL |
| 111 | Osmanlı | Arnavutluk 1912-13 | 1912-11-28 (ilan) | ADAY: Vlora ilanı 11-28; ilan tanınması 12-17 Londra (de facto), 1913-07-29 egemen prenslik; İşkodra kuşatması 10-28/1912 – 04-23/1913; Sırp-Karadağ çekilişi 1913 Ekim-Kasım | 11-28 ilan | arama özeti (ikincil) | ATLAS-İLAN-GÜNÜ | BUL (fiilî denetim günü, bölgeye göre değişir) |
| 113-115 | Birleşmemiş Malay / Federe Malay / Siyam | Kuzey Malay devri 1909 | 1909-07-10 (Kedah, Kelantan, Terengganu) | belirlenemedi | 03-10 imza; Kedah makalesi 07-09 | MY1 FRUS 1909 b.498; MY2 Sejarah (UM) makalesi | ATLAS-RESMÎ-GÜNÜ (imza-onay penceresi içinde) | BUL (iki kaynak okundu ama fiilî devir günü vermiyor) |
| 127-128 | Hindistan / Afganistan | Durand hattı 1893 | kırılma yok | okunmadı | ADAY: 1893-11-12 Kabul, Emir Abdurrahman Han ile Durand; 7 madde; hat sonradan saha belirlemesiyle işlendi (arama özetleri çoklu, hepsi ikincil) | ETH PDF okunamadı; Iranica 403 | EKSİK-MADDE | BUL (birincil metin okunmadı) |
| 129-131 | Fr. Vietnam / Laos / Siyam | Yukarı Laos 1893 | 1893-10-03 (antlaşma) | belirlenemedi; Fransız işgal günü okunmadı | 10-03 Fransız-Siyam antlaşması | TH1 MJP 1904 metni; LA1 LoC | ATLAS-RESMÎ-GÜNÜ | BUL (fiilî) |
| 132 | BAE | Mütareke Kıyıları 1892 | kırılma yok (Abu Dabi 1820) | okunmadı | 1892-03 (okunmadı) | AE1 yalnız 1971 öncesi himaye | EKSİK-MADDE | BUL |
| 133-135 | Brunei / Sarawak / Kuzey Borneo | Borneo himayeleri 1888 | kırılma yok | okunmadı | ADAY: Brunei 1888-09-17 (Hugh Low), arama özeti Vikipedi; Sarawak/K. Borneo günleri okunmadı | kaynağa bağlanılamadı | EKSİK-MADDE | BUL |
| 136 | Pahang | Pahang 1888 | 1888-01-01 (yıl) | okunmadı | ADAY: 1887 İngiliz Ajanı (Clifford), 1888 himaye/Rezident Rodger; gün yok | UMP Malayca makale (zaman aşımı); özet ikincil | ATLAS-RESMÎ-GÜNÜ (yıl düzeyi) | BUL (gün) |
| 137 | Maldivler | Maldiv himayesi 1887 | kırılma yok | okunmadı | 1887-12-16 (okunmadı) | MV1 yalnız 1965 | EKSİK-MADDE | BUL |

## Sayım (40 satır, tablodaki gruplar satıra açıldı)

| Sınıf | Satır |
|---|---|
| ATLAS-İLAN-GÜNÜ | 3,4,5,9,10,11,12,13,14,95,111 = 11 |
| ATLAS-RESMÎ-GÜNÜ | 44,45,46,72,76,81,84,85,113,114,115,129,130,131,136 = 15 |
| EKSİK-MADDE | 6,77,80,86,87,90,100,127,128,132,133,134,135,137 = 14 |
| DOĞRU-FİİLÎ | 0 |
| BULUNAMADI (yalnız-sınıf) | 0 (güven sütunu hepsinde BUL) |
| Toplam | 40 |

- 14 "kaynağı okunmadı" satırı (72,76,77,80,86,87,95,111,127,128,133,134,135,136): hepsinde akademik kaynak
  **bulunamadı/okunamadı**; yalnız arama özetinden ADAY gün yazıldı. Hiçbiri veriye girmez.
- Çıkan yön önerileri (kaynak teyidi şartıyla, uygulanmadı): (a) SSCB ardılları için fiilî gün yerine ay düzeyi
  taslak (OZET'teki) kalır; (b) Hive için fiilî 1920-02-02 aday, ama atlasın 04-26 günü ilan günüdür, ayrı madde;
  (c) Aden 1937, Paulet-Newcombe 1920-12-23 / 1923-03-07, Durand 1893-11-12 için kronoloji maddesi adayları
  (atlasta harita kırılması gerekmez, madde ister).

## Borç (BORC-DEFTERI'ne yazılacak)

- Okunamayan: Iranica Durand (403), Taiwan Panorama (403), ETH Durand PDF (metin çıkmadı), UMP Pahang (zaman aşımı).
- Gerekli akademik kaynak: Tayvan 1945 (hakemli makale), Hive 1920 (Becker, *Russia's Protectorates in Central Asia*, ya da
  TDV Hive/Harezm), Paulet-Newcombe (Wilson/Schofield sınır monografileri), Pahang (Linehan, *History of Pahang*),
  Brunei 1888 (birincil antlaşma neşri), Arnavutluk 1912 (Treccani/Historical Dictionary of Albania).
