# Motor listesi: koşu girdisinde ne var, ne yok (31.12.2026)

Dal `paris1947-3112`. Bu dosyadaki eklemeler Koşu 1228'de yoktur; bu veriyi içeren ilk tam koşuda görünür. Yeni kaynak araştırması yapılmadı: künyeler dilimlerde zaten yazılı olan kaynaklarla açıldı.

## Tablo

"Yeni" = bu committe eklendi (künye + renk + dilim).

| Ad | Girdide | Künye | Haritada kapsadığı |
|---|---|---|---|
| Birleşik Eyaletler | VAR | `hollanda` | 1581'den |
| Amasya emirliği | VAR | `amasya-emirligi` | 1381-1393 |
| Mezrûî (Mombasa) | VAR, kendi rengi yeni | `mezrui-mombasa` | 1814-1837 |
| Âiz (Asîr) | VAR | `aiz` | 1918-1920; öncesi kaynaksız, borçta |
| Karenni | YENİ | `karenni` | Loikaw 29.01.1889-01.04.1937 (bitiş beyanlı) |
| Etrurya | YENİ | `etrurya-kralligi` | Floransa, Pisa, Siena, Volterra 12.08.1801-10.12.1807 |
| Ambrosian | YENİ | `ambrosian-cumhuriyeti` | Milano 14.08.1447-26.02.1450 |
| Bulala | YENİ | `bulala` | Mao 1382-1580 |
| Avar | YENİ | `avar-hanligi` | Hunzah, Tlyarata 1803-1813; 1803 öncesi boşluk |
| Taşkent | YENİ | `taskent-beyligi` | Taşkent, Şardara 1784-1808 |
| Darvaz | YENİ | `darvaz-sahligi` | Kal'a-i Hum, Vanç 1845-1878; 1839 öncesi boşluk |
| Karategin | YENİ | `karategin-beyligi` | Garm, Lahş 1845-1876; 1834 öncesi boşluk |
| Bedahşan | YENİ | `bedahsan-mirligi` | Feyzâbâd 1680-1829; 1829-1859 boşluk |
| Kunduz | YENİ | `katagan-mirligi` | Kunduz 1819-1859 |
| Allada | YENİ | `allada-kralligi` | 1575-1724 |
| Whydah | YENİ | `whydah-kralligi` | Ouidah 1671-1727; 1625-1671 boşluk |
| Tokat | YENİ | `tokat-emirligi` | 09.02.1381-1385 (iki uç da yaklaşık) |
| Tırhala / Tesalya | YENİ | `tesalya-hakimligi` | 7 yer, 1359-1382 |
| 1918 Sibirya hükûmeti | YENİ | `sibirya-gecici-hukumeti` | 18 yer, 31.05-18.11.1918 |
| Ceneviz tonu | DEĞİŞTİ | `cenova` | Denize benzeyen mavi yerine `ceneviz` kahverengisi |
| Kayseri | YOK | | Bitiş ucu belirsiz |
| Porto-Novo | YOK | | Kuruluşu okunmadı |
| Dilâ | YOK | | Hazır kaynak yok |
| Kāsimî | YOK | | Hazır kaynak yok |
| Tanca | KÜNYE VAR, DİLİM YOK | `tanca-uluslararasi-bolge`, `tanca-bolgesi` (ikiz), `ingiliz-tanca` | İkiz künyeler ve başlangıç günü karar ister |
| bingazi-emirligi | KÜNYE VAR, DİLİM YOK | `bingazi-emirligi` | Başlangıç yalnız yıl teyitli |
| Galata | NOKTA YOK | `galata-pera` (künye var) | Nokta konursa Haliç'in kuzeyi geniş bir alanda Ceneviz olur; enklav için motor işi gerekir |
| Bardiye, Glarentza | NOKTA YOK | | Sahiplik zinciri kaynaksız |
| Akabe | VAR, 1946'dan | | 1946 öncesi zinciri okunmadı |

Renk ölçümü (`renk_olc.py`): komşu çakışması 4 → 3. Saksonya-Weimar ayrıldı. Kalanlar eskidir: İlhanlı-Samtshe 3,8; Nakşa-Papalık 6,6; Candar-Çobanoğulları 11,7. Yakın ama değmeyen çift 92 → 88 (`kubadogullari` tonu da yeni Ceneviz tonuna benzediği için değişti).

## Beş bayrak

Hiçbiri tam koşuda birlikte denenmedi. Alanlar kutu ya da kesit ölçümüdür.

| Bayrak | Ne düzeltir | Nerede sınandı | Yan etkisi |
|---|---|---|---|
| `MOTOR_MERKEZ_AYNI_SAHIP=1` | Sahibi yazılı küçük yer, sahibi başka olan merkeze bağlanmaz (Giresun 1228, #641) | Anadolu: 1080, 1210, 1228 | Yalnız 1281 öncesi; 72.014 km² dolar, 38.948 km² el değiştirir |
| `MOTOR_BIT_DEVIR=1` | Terk edilmiş yerin toprağı, sınırının en az %80'ine değen tek komşuya geçer (Kudüs-Gazze, #2) | Ortadoğu | 175.887-251.400 km² dolar; dünya ölçeğinde sınanmadı |
| `MOTOR_DOLGU_KBK=1` | 1884'ten sonra çevresi tek devletle kapalı boşluk dolar (#350, #351, #301, #689) | Dünya: 1850, 1890, 1914, 1960 kesitleri | 1914'te 67 boşluk (Rusya 2.166.114 km²); Grönland hariç; koşuya yaklaşık 2,5 saat ekler (tahmin) |
| `MOTOR_KIRINTI=1` | Yerleşimsiz, 500 km²'den küçük kopuk parça komşuya geçer (#465, #470) | 9 yapay sınama; 1453, 1657, 1850, 1914, 2000 kesitleri | Noktası olmayan gerçek eksklavı da siler; motorun içinde koşulmadı |
| `MOTOR_DOLGU_YAY=8` | Dolgu kenarındaki uzun düz çizgiler yaya döner (#587) | 1453 dünya (80 km'den uzun düz kenar 324 → 24), Anadolu 1080, Ortadoğu 1600 | 40-80 km'lik kenarlar artar; kapanışlar baştan hesaplanır |

`MOTOR_DOLGU_KOPRU` kapalıdır (dünyada +577.000 km²; ayrı karar ister).
