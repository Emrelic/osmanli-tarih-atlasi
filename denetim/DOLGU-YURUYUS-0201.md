# Dolgunun alıcısı: karadan yürüyüşle en yakın devlet (2 Ocak 2027)

Değişen kod: yalnız `arac/dolgu.py`. Taban `09935a638a`. Sınama girdisi: koşu 1231b'nin dolgu anlık görüntüsü (klon).
Harita çıktısı üretilmedi; sonuç, bu kodla yapılacak ilk tam koşuda görünür.

## Kural

- **Yürüyüş:** karada 0,05° ızgara, 8 komşu, eğim bedeli, denize girmez, 180° boylamında sarar. Kaynak yalnız o gün
  sahipli yerleşimlerdir; dolgu parçası kaynak değildir. Hücre, yerleşimiyle arasındaki antlaşma hattını geçiyorsa
  hattın öteki devletine yazılır. (Motorun kendi ızgarası denizi aşmıyor ama 180°'de sarmıyor ve zamansız.)
- **Kapalı boşluk (`MOTOR_DOLGU_KBK=1`):** tek komşulu boşlukta hücrelerin en az %60'ı komşunun ise komşuya, en az
  %90'ı başka tek devletin ise ona verilir; öteki hâllerde boş kalır. Denizi aşan yerleşimsiz şerit komşu sayılmaz.
- **Olağan dolgu (`MOTOR_DOLGU_KARA_YAKIN=1`, varsayılan kapalı):** yalnız iki tür parça devredilir.
  *Deniz:* boyayanın gövdesinden denizle ayrı, karadan başka devlete en az 5 kat yakın.
  *Hat:* hücrelerinin %90'ı boyayanın antlaşma hattının öte yakasında; alıcıdan bakınca da onun yakasında.
  Karadan kimsenin ulaşmadığı ada değişmez.
- **Ön kontrol:** yerleşim listesi ızgarayla uyuşmuyorsa ya da `veri-kaynak/yukseklik/etopo2022_30s_dunya.tif`
  yoksa ayrı süreç hesap başlamadan durur.

## Üç bilinen hata

| Yer | Sonuç |
|---|---|
| Doğu Çukotka ~93.000 km² | Dolguda çözüldü: Rusya/Sovyet Rusya. Bering'i aşan ABD dolgu şeritleri (3.800 + 340 km²) de döndü. **Kalan:** ~12.600 km² ABD, dolgu değil yerleşim gövdesi (A); aşağıda |
| Şili kıyısı 536 km² | Çözüldü: Şili (1930-2020). Çevredeki Arjantin dolgusu (1.075 + 666 km²) de Şili'ye döndü. 1900'de Arjantin'in 1.706 + 530 km² parçası duruyor (o güne hat verisi yok) |
| Orinoco 485 km², 1900 | **Çözülmedi, veri eksiği:** o gün en yakın sahipli yerleşim ingiliz-guyanasi'nin; Tucupita'nın dönemi 1901'de, Venezuela-Guyana hattı 1923'te başlıyor. 1905'ten sonra sorun yok |

## Ölçüm (parça / km²)

| Kesit | KBK (iki bayrak açık) | KARA_YAKIN devri |
|---|---|---|
| 1300 | - | 1 / 1.440 |
| 1453, 1538 | - | 0 |
| 1683 | - | 1 / 26.067 |
| 1774 | - | 1 / 26.073 |
| 1850 | - | 4 / 32.054 |
| 1884 | 54 / 2.690.686 | 8 / 10.866 |
| 1890 | 54 / 2.684.984 | 11 / 12.138 |
| 1900 | 50 / 2.545.886 | 7 / 7.820 |
| 1905 | 53 / 2.557.726 | 3 / 5.487 |
| 1914 | 54 / 2.640.629 | 2 / 4.127 |
| 1920 | 54 / 2.335.762 | 2 / 4.128 |
| 1930 | 57 / 2.817.487 | 11 / 11.387 |
| 1940 | 56 / 2.813.063 | 11 / 11.324 |
| 1950 | 57 / 2.802.148 | 12 / 11.616 |
| 1960 | 58 / 2.955.669 | 13 / 16.164 |
| 1975 | 58 / 2.719.533 | 15 / 17.208 |
| 1992 | 51 / 916.026 | 17 / 19.591 |
| 2000, 2020 (aynı kesit) | 49 / 913.892 | 18 / 20.054 |

KARA_YAKIN ayrıca bütün çağlardan her 40. kesitte (136 kesit) tarandı: 35 ayrı devir, İstanbul, Çanakkale, Danimarka,
Japonya, Endonezya ve Yunan adalarında devir yok.

## Natural Earth ile uyuşmayan KBK alıcıları

| Parça | Açıklama |
|---|---|
| ingiliz-guyanasi 485 km² (1900) | **Yanlış**, veri eksiği (yukarıda) |
| Çin 1.059 km² (81.68, 45.72; 1992) | **Bugünkü sınıra göre yanlış**, veri eksiği: Çin-Kazakistan hattı 1994-04-26'da başlıyor; 2000'de sorun yok |
| Paraguay 789 km² (-56.85, -21.85; 1900, 1905) | Bugün Brezilya; o güne hat verisi yok. Kaynakla sınanmadı |
| ABD 1.232 km² (-134.4, 59.82; 1884, 1890) | Bugün Kanada; Alaska sınırı 1903 öncesi tartışmalıydı. Kaynakla sınanmadı |
| Ürdün 6.445 km² (37.54, 31.18; 1930) | Bugün çoğu Suudi; sınır 1965'te değişti. Kaynakla sınanmadı |
| ingiliz-sudani 509 km² (1920), İngiltere/Namibya 604 km² (1920), Kolombiya/Panama (1900), Yeni Gine sömürgeleri | O günün devleti, bugünkü ülke değil |

Papua'daki yanlış alıcı (hollanda-dogu-hint 23.370 km², 1930 ve 1940) artık yok: parça boş kalıyor. Aynı sıkılaşma
1900'de Venezuela'nın 39.956 km² parçasını da boş bıraktı (doğru alıcıydı; kayıp, yanlış değil).

KARA_YAKIN'de bakılması gereken devirler: fransiz-ekvator-afrikasi → alman-kamerun 520 km² (16, 9; 1910),
moritanya → sahra-arap-demokratik-cumhuriyeti 2.131 + 293 km² (1978 sonrası; atlasın hat verisine uyar).

## Doğrulama ve süre

- Bayraklar kapalıyken eski kodla aynılık: ilk 1.500 kesitin `dolgu.js` dosyası bayt bayt aynı (son düzeltmelerden
  önceki sürümle); son sürümle 1850, 1914, 2020 kesitleri bayt bayt aynı. 5.421 kesitin tamamı **karşılaştırılmadı**.
- Uçtan uca: gerçek kesit döngüsü 1950'de 5 ardışık kesit, iki bayrak açık, yalıtılan hata 0. Ayrı sürecin komut
  satırı ve çok işçili yol, sınama verisi görüntüyle uyuşmadığı için yalnız ön kontrole kadar sınandı.
- Ek süre (1913 kesitleri, makinede başka sınama da koşarken): KBK 4,7 sn, KARA_YAKIN 0,3 sn. 1.157 kesit 1884 ve
  sonrası ⇒ KBK ~1,5 saat. KARA_YAKIN ~0,5 saat (tahmin; önbelleksiz üst sınır 1,1 sn × 5.421 = 1,7 saat).
  Bellek: seri sınamada tepe 2,4 GB.

## Veri borçları (dolguyla düzelmez)

1. Batı Çukotka'da yerleşim noktası yok (boylam < -168,9, enlem > 60): ABD gövdesi ~12.600 km² oradan geliyor.
   Çare: Uelen/Naukan gibi bir nokta ya da motor yürüyüşünün 180°'de sarması.
2. Tucupita 1848-1901 dönemi ve 1899 Venezuela-Guyana hakem hattı.
3. Yeni Gine 141° D hattı. 4. Çin-Kazakistan hattının 1991-1994 dilimi.
