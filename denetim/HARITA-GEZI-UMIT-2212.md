# HARİTA GEZİSİ — UMIT — 22.12.2026 (Safevî/İran · Moğol/İlhanlı/Timur · Babür/Hindistan)

**Damga: KOŞU ÖNCESİ.** Aşağıdakiler şüphedir, düzeltme kararı değildir. Ölçüldü, gözle (ekran) teyit EDİLMEDİ. Atlasın kendi sınırı referans sayılmadı.

## Yöntem ve sınırı
- HAVVA yöntemi (MACAIR emri): `data/devletler_harita.js` (origin/main 22.12'den `coz-c` ile çözülmüş, 504 MB) → Python + shapely; her devletin dönem gövdesi (petek çokgenleri). Betik: `arac/harita_gezi_tara_disk.py` (salt okur; `arac/esklav_tara.py` işlevlerini kullanır). Ham sonuç: `denetim/HARITA-GEZI-UMIT-2212.json`.
- Tarih: 28 tarih, her biri o yılın 1 Ocak'ı: −500, −330, 250, 400, 550, 650, 750, 1000, 1050, 1100, 1150, 1200, 1260, 1300, 1350, 1400, 1450, 1500, 1520, 1550, 1600, 1650, 1700, 1750, 1800, 1850, 1900, 1923. İnce (yıl yıl) tarama YOK. 750'de grup devleti aktif değil (grup_aktif=0).
- Grup (45 kimlik): ahamenis, ahamenis-misir, ahamenis-misir-2, sasani, saffari, tahiri, tahiri-horasan, samani, gazneli, gurlu, buyuk-selcuklu, kirman-selcuklu, iran, zend, zende, kacar, kacar-esterabad, safevi, afsar, ilhanli, timurlu, cagatay, mogolistan, yuan-hanedani, kuzey-yuan, celayirli, karakoyunlu, akkoyunlu, serbedariler, kert, muzafferi, mazenderan-marasi, babur-imparatorlugu, mogol-imparatorlugu, delhi-sultanligi, maratha, tancur-maratha, vijayanagara, bengal-sultanligi, bengal-nevabligi, sur-hanedani, meysur, meysur-racaligi, afgan-durrani, afganistan. Listede olmayan başka kimlikler (ör. Harezmşahlar, Selçuklu kolları, Sikh, Lodi, Bahmanî) taranmadı: ölçülmedi.
- Sınıflar (HAVVA eşikleri): **üst üste** (grup devleti ↔ herhangi devlet gövde kesişimi ≥100 km²) · **kopuk parça** (~500 m tamponla birleştirince ana gövdeden ayrı bileşen; `esklav_tara.tara_govde`) · **boşluk** (grup devletinin 0,15° çevresinde, hiçbir devletin kapsamadığı ≥1500 km² kara).
- Sayım (28 tarih, ham): üst üste **2** · kopuk parça **999** (kümelenmeden) · boşluk **692** (kümelenmeden).
- **Kopuk parça sayıları kaba okunmalı:** büyük imparatorluklarda (Yuan, Çağatay, Babür, Delhi) "ana gövdeden kopuk" bileşenler yüzbinlerce km² çıkıyor; bu, devletin gövdesinin araya başka devlet/boşluk girerek parçalandığı anlamına gelir ama gerçek bir eksklav mı, yoksa yerleşim-petek yoksunluğu (araya `__BOSLUK__`/komşu girmesi) mü olduğu ölçülmedi. Karar vermek bu raporun işi değil.
- Üst üste binme çok az (2): motor tek tarihte çakışma üretmiyor; EMRELİC'in canlı-site köşe vuruşları (98 çift) çoğunlukla sınır oturması kaynaklı olabilir (HAVVA raporuyla aynı sonuç).

## Bulgular (en büyük 15'er küme; aynı devlet + yaklaşık konum + tarih aralığı)
### Üst üste binme
| Devlet(ler) | Tarihler (adet) | km² (en büyük) | Konum (boylam, enlem) |
|---|---|---|---|
| buyuk-selcuklu ↔ ziyari | 1050–1050 (1) | 19471 | 54.7, 37.96 |
| kirman-selcuklu ↔ kakuyi | 1050–1050 (1) | 5878 | 55.27, 31.07 |

### Kopuk parça
| Devlet(ler) | Tarihler (adet) | km² (en büyük) | Konum (boylam, enlem) |
|---|---|---|---|
| cagatay | 1300–1300 (1) | 547731 | 66.486, 39.866 |
| babur-imparatorlugu | 1650–1650 (1) | 415876 | 74.665, 21.791 |
| yuan-hanedani | 1300–1350 (2) | 317634 | 102.71, 41.537 |
| yuan-hanedani | 1300–1350 (2) | 242993 | 113.092, 46.859 |
| kuzey-yuan | 1400–1600 (6) | 234244 | 103.342, 42.544 |
| delhi-sultanligi | 1350–1450 (2) | 223264 | 73.783, 22.62 |
| yuan-hanedani | 1300–1350 (2) | 211302 | 101.847, 24.402 |
| buyuk-selcuklu | 1100–1100 (1) | 184661 | 45.349, 36.077 |
| mogolistan | 1923–1923 (1) | 157802 | 104.565, 42.899 |
| maratha | 1800–1800 (1) | 156590 | 73.287, 23.218 |
| babur-imparatorlugu | 1750–1750 (1) | 151764 | 73.25, 21.954 |
| yuan-hanedani | 1300–1350 (2) | 148391 | 101.418, 48.068 |
| afgan-durrani | 1800–1800 (1) | 140120 | 64.167, 35.568 |
| delhi-sultanligi | 1400–1400 (1) | 138984 | 72.502, 22.74 |
| gurlu | 1200–1200 (1) | 136922 | 73.12, 31.25 |

### Boşluk (en yakın grup devleti)
| Devlet(ler) | Tarihler (adet) | km² (en büyük) | Konum (boylam, enlem) |
|---|---|---|---|
| buyuk-selcuklu | 1100–1100 (1) | 86988 | 43.43, 36.76 |
| safevi | 1520–1520 (1) | 52458 | 40.53, 34.12 |
| safevi | 1600–1600 (1) | 41649 | 47.58, 34.84 |
| delhi-sultanligi | 1260–1260 (1) | 39929 | 77.35, 27.95 |
| delhi-sultanligi | 1350–1350 (1) | 39352 | 76.07, 27.77 |
| safevi | 1550–1700 (3) | 36134 | 45.48, 35.77 |
| akkoyunlu | 1500–1500 (1) | 33911 | 45.11, 32.14 |
| kacar | 1800–1800 (1) | 31028 | 45.46, 35.79 |
| ahamenis | -500–-500 (1) | 27289 | 44.32, 32.8 |
| ilhanli | 1260–1260 (1) | 27082 | 43.93, 34.3 |
| ahamenis-misir | -500–-500 (1) | 26562 | 32.04, 27.78 |
| kacar | 1850–1900 (2) | 25138 | 46.13, 34.86 |
| gazneli | 1050–1150 (3) | 23282 | 75.06, 31.43 |
| gurlu | 1200–1200 (1) | 23276 | 75.06, 31.43 |
| afsar | 1750–1750 (1) | 23237 | 46.28, 34.98 |

## İlk okuma (yorum; teyitsiz, gözle bakılmadı)
- **Üst üste (2, ikisi de 1050):** Büyük Selçuklu ↔ Ziyârî (19 471 km², Hazar güneyi, ~54,7E 38,0N) ve Kirman Selçuklu ↔ Kâkûyî (5 878 km², ~55,3E 31,1N). İki yerel hanedan sınırı büyük devletin gövdesine taşmış; HAVVA'nın 1050'deki üç üst üste binmesine benzer tek tarihli.
- **Boşluk (en büyük):** Büyük Selçuklu 1100 (87 bin km², ~43,4E 36,8N, Musul/Cezîre çevresi), Safevî 1520 (52 bin km², ~40,5E 34,1N, Suriye çölü/Fırat), Safevî 1550–1700 ve Kaçar 1800–1900 (~45–47E 35–36N, Kürdistan/Zagros: Safevî–Osmanlı sınır kuşağı; 5 tarihte sürüyor), Delhi Sultanlığı 1260 ve 1350 (~39–40 bin km², ~76–77E 28N, Rajasthan/Mewat), Ahameniş −500 (27 bin km², ~44E 33N, Mezopotamya; Ahameniş-Mısır 26 bin km², ~32E 28N, Libya çölü), Gazneli/Gurlu ~75E 31,4N (Pencap), Akkoyunlu 1500 (34 bin km², ~45E 32N, Irak bataklığı). Çoğu çöl/dağ kuşağı: "orada yerleşim noktası var mı?" sorusuyla bakılacak (Petek motoru: noktasız bölge emilir ya da boş kalır).
- **Kopuk parça:** Yuan 1300–1350 (4 ayrı parça, 150–320 bin km²), Kuzey Yuan 1400–1600 (6 tarihte 234 bin km²), Çağatay 1300 (548 bin km², ~66,5E 39,9N), Delhi Sultanlığı 1350–1450 (223 bin km², ~73,8E 22,6N Malwa/Gujarat), Babür 1650 ve 1750 (416 bin ve 152 bin km², ~74,7E 21,8N Khandesh/Dekkan), Marata 1800, Afgan Dürrânî 1800, Büyük Selçuklu 1100. Bunlar büyük imparatorlukların gövdesinin araya komşu devlet ya da boşluk girmesiyle bölündüğünü gösterir (eksklav olmayabilir).

## Ölçülmeyenler
- Gözle (ekran) doğrulama; yıl yıl ince tarama; grup dışı kimlikler (Harezmşahlar, Lodi, Bahmanî, Sih, Gucerat, Racput vb.); kronoloji maddesi gününün ±1 gün karşılaştırması; denize taşan açık poligon ve kenar oturması; kopuk parça kümeleme eşikleri (ham 999/692 kayıt JSON'da).
- Bulgular "koşu öncesi": canlı site eski koşu çıktısıyla çalışıyor olabilir, bu ölçüm origin/main 22.12 verisinden.
