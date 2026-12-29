# OLU-NOKTA-3012 — sahipsiz noktanın peteği haritada delik mi?

30 Aralık 2026, Mac. Kod: `origin/main` 78250a77f. Harita: yayındaki Koşu 1228 çıktısı (devlet gövdeleri + Osmanlı + dolgu; girdi a8baaae41, 6.714 nokta).

## Hüküm

İddia **olduğu gibi yanlış, bir alt sınıf için doğru.**

- **Kurulmamış nokta (`kur:` gelmemiş):** devrediliyor (`MOTOR_KUR_DEVIR=1`, koşuda açık). Bunların boyasız kalanı, çoğunlukla 200 km içinde sahipli komşu olmamasındandır.
- **Ölü nokta (`bit:` geçmiş, o gün sahibi yazılı değil):** yalnız kara komşuluğunun en az %90'ı sahipliyse devrediliyor. Tutmazsa petek boş kalıyor. Kök neden budur.
- **Dolgu** deliklerin çoğunu sonradan kapatıyor, ama hepsini değil. Kudüs-Gazze açık kalıyor.

## 1. Kod ne yapıyor (`arac/uret_petek.py`, `arac/dolgu.py`)

| Durum | Satır | Davranış |
|---|---|---|
| `kur:` > gün | `uret_petek.py` `devir_kumesi` (5893 ve sonrası), `yazili` | Koşulsuz devir |
| `bit:` ≤ gün, sahibi yazılı | aynı | Koşulsuz devir |
| `bit:` ≤ gün, sahibi yazılı değil | 5912 `yazili \| _kusatilmis(g)`, eşik 5534 `KUSATMA_ESIK = 0.90` | Yalnız %90 kuşatılmışsa devir; yoksa **petek sahnede, sahipsiz, boş** |
| Gün < 1281 | 5916 `_mo_sahne_disi` | Bütün ölü noktalar koşulsuz devredilir |
| Canlı, sahibi yok | hiçbiri | Devir yok (bilinçli) |

Devredilen petek `petek_epok` içinde 40 saatlik yürüyüş bütçesiyle paylaştırılır; bütçenin ötesi boş kalır. 1281 öncesinde kural zaten istenen gibi; aynı nokta 1281'den sonra eşiğe takılıyor.

**Dolgu niçin yetmiyor.** Dolgu her devletin kendi kapanışını alır (yarıçap 201,6 km). 1600 gününde ceplerdeki 51 ölü nokta için kapanış yeniden hesaplandı (kırpılmış pencere, duvarsız):

| Sebep | Nokta |
|---|---|
| Kapanış örtüyor, kırpma kaldırmıyor, yayında yine boş (hat duvarı ya da başka; tek tek bakılmadı) | 20 |
| Hiçbir devletin kapanışı örtmüyor (iki devlet arası) | 11 |
| Nokta gövdede, boş cep yanında | 10 |
| `_koridor_kirp`: **deniz kıyısı "ağız" sayılıyor**, cep koridor diye kırpılıyor (Askalân, Birüssebi, Hebron, Lübnan…) | 9 |
| Ölçülemedi (GEOS hatası) | 1 |

Kudüs-Gazze: boş parça 19.683 km², ağız 74 km ve tamamı Akdeniz kıyısı; kırpmadan sonra 7.770 km² kalıyor ve nokta açıkta.

## 2. Ölçüm

Yöntem: gövde ve dolgu 0,025° ızgaraya çizildi, noktanın hücresine ve 15 km çevresine bakıldı. Günler her yılın 15 Haziran'ı.

### Boyasız nokta / toplam

| Gün | Ölü, etiketsiz | Ölü, `bos:` etiketli | Kurulmamış | Canlı sahipsiz (hepsi beyanlı) | `__BOSLUK__` |
|---|---|---|---|---|---|
| 1300 | 61 / 309 | 46 / 320 | 1.588 / 2.813 | 176 / 192 | 160 / 177 |
| 1453 | 70 / 324 | 52 / 320 | 1.559 / 2.696 | 171 / 185 | 102 / 113 |
| 1600 | 53 / 329 | 38 / 321 | 1.286 / 2.435 | 164 / 173 | 77 / 83 |
| 1750 | 38 / 339 | 39 / 322 | 871 / 1.965 | 136 / 151 | 48 / 58 |
| 1850 | 36 / 341 | 26 / 325 | 510 / 1.465 | 124 / 144 | 40 / 50 |
| 1914 | 17 / 342 | 32 / 332 | 128 / 702 | 43 / 64 | 7 / 9 |

- Boyasız ölü noktaların hemen hepsinde (en az %87'sinde) 15 km çevresinin de yarıdan çoğu boş.
- Çöldeki boyasız ölü nokta: 12 · 15 · 13 · 11 · 8 · 9.
- Kıta (boyasız ölü, etiketli + etiketsiz; kalan birkaçı kıta maskesi dışında):

| Gün | Asya | Avrupa | Afrika | K. Amerika | G. Amerika | Okyanusya |
|---|---|---|---|---|---|---|
| 1300 | 56 | 7 | 7 | 21 | 12 | 1 |
| 1453 | 66 | 4 | 9 | 27 | 12 | 1 |
| 1600 | 51 | 0 | 8 | 25 | 4 | 1 |
| 1750 | 50 | 3 | 6 | 7 | 8 | 1 |
| 1850 | 38 | 0 | 5 | 4 | 12 | 1 |
| 1914 | 33 | 1 | 6 | 3 | 3 | 1 |

- 1600'de boyasız kurulmamış nokta: 1.217'sinin (kara hücresine düşenler) 680'inde en yakın sahne noktası sahipli ama 200 km'den uzak; 127'sinde en yakın sahne noktası devredilmemiş bir ölü nokta. Yani ölü nokta kendi peteğinden fazlasını da kapatıyor.

### Alan (bin km²)

"Kaba öngörü": boş hücreyi tutan nokta ölü, en yakın canlı nokta sahipli ve ≤200 km. Kuş uçuşu olduğu ve hat duvarını bilmediği için **üst sınırdır.** "Kutu": motor iki geniş kutuda yamasız ve yamalı koşturuldu, kazanç yayındaki boş alanla kesiştirildi.

| Gün | Boyasız kara, toplam | Kaba öngörü, dünya | Kutu: Ortadoğu (25-64D, 10-46K) | Kutu: Asya (64-125D, 5-50K) | İki kutu | Bunun çölde olanı |
|---|---|---|---|---|---|---|
| 1300 | 57.500 | 1.275 | 77 | 196 | 273 | 62 |
| 1453 | 56.700 | 1.804 | 100 | 544 | 644 | 139 |
| 1600 | 49.300 | 1.274 | 104 | 253 | 357 | 88 |
| 1750 | 33.600 | 1.145 | 151 | 258 | 409 | 38 |
| 1850 | 21.900 | 845 | 122 | 163 | 285 | 43 |
| 1914 | 6.800 | 591 | 56 | 150 | 206 | 8 |

Kutularda gerçek kazanç kaba öngörünün yaklaşık %35-65'i. Boyasız karanın çok büyük bölümü ölü nokta deliği **değil**: menzil dışı, canlı sahipsiz ve `__BOSLUK__` alanıdır.

### Bildirilen örnekler

| Yer | Bulgu |
|---|---|
| Kudüs-Gazze | **Doğrulandı.** Altı günün hepsinde 5.355 km² boş (34,2-35,2D · 31,0-31,9K). Birüssebi 2.750, Askalân 895, Hebron 738, "Filistin" 525 km² |
| Köysancak-Dukan | Altı günün yalnız 1750'sinde büyük delik (4.773 km²). Kutuda petek o gün zaten devrediliyor; nokta yayında Osmanlı hat duvarının içinde. Sebep büyük olasılıkla **antlaşma hattı kısıtı**, ölü nokta değil; hangi hat olduğuna bakılmadı |
| Batavia güneyi | Küçük: 90-280 km² (Bogor çevresi). Kutuda A katmanı bu noktaları zaten devrediyor |
| Taht-ı Süleyman | Ölçülen altı günde delik yok |
| Gobi (100-108D, 41,5-45K) | En çok 308 km², ölü nokta yok |

Bu beş yer yalnız altı günde ölçüldü; görüldükleri gün başkaysa sonuç değişebilir.

## 3. Önerilen değişiklik

Yama: `denetim/OLU-NOKTA-3012.patch` (`git apply --check` temiz; motor dosyası commit edilmedi). `devir_kumesi`ye bir koşul ve bir bayrak ekler: `MOTOR_BIT_DEVIR=1` iken `bit:`i geçmiş nokta eşiksiz devredilir; `kasitli_bosluk:` istisnası durur. Bayrak yokken yeni koşul çalışmaz.

Kutu denemesi (31-38D · 28-34,5K, Koşu 1228 bayrakları, yalnız A katmanı, 1600; öteki günler benzer):

| | Yamasız | `MOTOR_BIT_DEVIR=1` | Yalnız veri (5 noktaya `s:`) |
|---|---|---|---|
| Boyasız ölü nokta (39'dan) | 29 | 1 ("Ürdün") | 24 |
| Kudüs-Gazze penceresinde boş | 5.970 km² | 0 | 1.493 km² |
| Kutuda boş | 93.463 km² | 41.670 km² | 86.561 km² |
| Gazze · Han Yûnus · Refah peteği | 567 · 543 · 3.355 | 3.690 · 2.168 · 5.385 | 2.419 · 1.836 · 4.433 |

**Bedel**
- Süre: kutuda fark yok (30 ve 33 sn). Tam koşuda ölçülmedi.
- `uret_petek.py` önbellek tuzudur: yama **tam yeniden inşa** ister. Koşu 1228: motor 11 sa 27 dk + dolgu 12 sa 49 dk.
- Aynı commit'te `uret_altlik.py`; push `--tuz-onay` ve Emre onayı ister. Başka motor yamasıyla aynı koşuya bindirmek bedeli paylaştırır.

**Riskler**
- Etki küresel: 1600'de devir kümesi 2.483 → 3.118 nokta. `denetle` koşturulmadı.
- Izgarada hücresi olmayan ölü noktanın (küçük ada) eski yolu "küresel en yakın"dır ve mesafe tavanı yoktur; `MOTOR_KUR_DEVIR` de aynı riski taşıyor. İlk koşuda "komşusuz" kayıtlarına bakılmalı.
- `bos:"veri-yok"` + `bit:1281-01-01` taşıyan noktalar yamayla komşuya gider. CLAUDE.md kuralına uygundur, ama etiketli boşluk görünümü kalkar.

**İkinci, ayrı kusur:** `dolgu.py` `_cins`/`_koridor_kirp` kıyıyı ağız sayıyor. Kod açıklaması bunu bilerek yazmış ("açık denize / boş dünyaya bakan yüz"), bu yüzden yamaya konmadı; karar ister.

## 4. Veriyle düzelebilecekler

- `bit:` taşıyan 699 noktanın 504'ü `bit:1281-01-01`; bunların 281'inde hiç sahiplik kaydı yok. Bir bölümü ölü yer değil: Birüssebi'nin notu "yalnız KAMERA ODAĞI için… Sahiplik zinciri YAZILMADI" diyor; Washington, Köysancak ve Hebron da `bit:1281` taşıyor. Yaşayan yere yazılan bu `bit:` kendi başına bir veri kusurudur.
- **Motor değişmeden çare:** noktaya `bit:`ten sonraki günleri kapsayan `s:` zinciri yazmak (`_sahipli` doğru olunca eşik aranmaz). Kutuda 5 noktayla sınandı, çalışıyor. Zincir kaynaklı yazılmalı; Değişmez 2 etkisi ölçülmedi.
- Dünyada en az bir ölçüm gününde çevresi tek devlet olan ölü nokta: **270**; boş olduğu bütün günlerde tek: 196. Aşağıda en büyük 100'ü.

Tabloyu okurken: çevre sahibi, boş hücrelere en yakın canlı noktaların en az %95'inin sahibidir. Alan kaba öngörüdür (üst sınır); hat duvarı ya da menzil yüzünden boş kalan yerler de listeye girmiş olabilir. Çok uluslu ya da kabile bölgelerinde komşunun sahipliği kaynakla sınanmadan yazılmamalı.

| # | nokta | dosya | konum | bit | bos | alan km2 (en çok) | çöl payı | gün: çevre sahibi |
|---|---|---|---|---|---|---|---|---|
| 1 | Kotosh | yerlesimler_mo_amerika.js | -9.93, -76.28 | -0549-01-01 | - | 39674 | %0 | 1600: ispanyol-peru · 1750: ispanya |
| 2 | Buir Gölü (Buyur Nur) | yerlesimler_odak_yedek_1023.js | 47.72, 117.74 | 1281-01-01 | veri-yok | 37416 | %45 | 1300: yuan-hanedani · 1453: kuzey-yuan · 1600: kuzey-yuan · 1750: qing-halha-aymaklari · 1850: qing-halha-aymaklari · 1914: mogolistan |
| 3 | Tiwanaku (Tiahuanaco) | yerlesimler_once1281_yt_amerika.js | -16.55, -68.70 | 1281-01-01 | - | 32446 | %0 | 1300: lupaqa-krallik · 1453: inka-imparatorlugu · 1600: ispanyol-peru |
| 4 | Snaketown | yerlesimler_once1281_yt_yer3.js | 33.18, -111.92 | 1281-01-01 | - | 32073 | %75 | 1300: yavapai · 1453: yavapai · 1600: yavapai |
| 5 | Tariquea (Chiriguano misyonu) | yerlesimler_gamerika.js | -21.90, -63.90 | 1727-01-01 | - | 31039 | %0 | 1750: ispanyol-peru · 1850: bolivya-cumhuriyeti |
| 6 | Yenikent | yerlesimler_once1281_yt_yer3.js | 45.62, 61.92 | 1281-01-01 | - | 30945 | %100 | 1453: altinorda · 1600: kazak-hanligi · 1750: kazak-hanligi · 1850: rusya · 1914: rusya |
| 7 | Gaochang | yerlesimler_once1281_yt_hint.js | 42.85, 89.53 | 1281-01-01 | - | 30662 | %0 | 1300: cagatay · 1453: mogulistan · 1600: mogulistan · 1750: cungar · 1850: qing-hanedani · 1914: cin-cumhuriyeti |
| 8 | Horinger (Shengle) | yerlesimler_odak_yedek_1023.js | 40.37, 111.83 | 1281-01-01 | - | 30366 | %7 | 1300: yuan-hanedani · 1453: ming-hanedani |
| 9 | Sanxingdui | yerlesimler_mo_dogu_asya.js | 30.99, 104.20 | -1049-01-01 | - | 29818 | %0 | 1300: yuan-hanedani · 1453: ming-hanedani · 1600: ming-hanedani · 1750: qing-hanedani · 1850: qing-hanedani · 1914: cin-cumhuriyeti |
| 10 | Hawikuh (Hawikku, Zuni) | yerlesimler_sahne1108.js | 34.93, -108.98 | 1680-01-01 | - | 29797 | %0 | 1750: zuni · 1850: abd |
| 11 | Kirina (Mali) | yerlesimler_odak_yedek_1023.js | 12.31, -8.15 | 1281-01-01 | veri-yok | 29449 | %0 | 1300: mali-imparatorlugu · 1453: mali-imparatorlugu · 1600: mali-imparatorlugu |
| 12 | Batán Grande (Sicán) | yerlesimler_dogu_500_1281.js | -6.47, -79.80 | 1075-01-01 | - | 28111 | %0 | 1300: chimu-krallik · 1453: chimu-krallik · 1600: ispanyol-peru · 1750: ispanyol-peru · 1850: peru-cumhuriyeti · 1914: peru-cumhuriyeti |
| 13 | Huari (Wari) arkeolojik alanı | yerlesimler_odak_yedek_1023.js | -13.06, -74.20 | 1281-01-01 | - | 26852 | %0 | 1300: kuzco-krallik · 1453: inka-imparatorlugu · 1750: ispanyol-peru · 1850: peru-cumhuriyeti · 1914: peru-cumhuriyeti |
| 14 | Necran | yerlesimler_once1281_yt_ortadogu.js | 17.48, 44.15 | 1281-01-01 | veri-yok | 26516 | %34 | 1300: yemen-zeydi · 1453: yemen-zeydi · 1600: yemen-zeydi · 1750: yemen-zeydi · 1850: yemen-zeydi · 1914: OSMANLI |
| 15 | Olon Süme | yerlesimler_odak_yedek_1023.js | 41.96, 110.49 | 1281-01-01 | veri-yok | 26157 | %100 | 1300: yuan-hanedani · 1453: ming-hanedani · 1600: kuzey-yuan · 1750: qing-hanedani |
| 16 | Xiazhou (Tongwancheng) | yerlesimler_dogu_500_1281.js | 38.00, 108.85 | 0994-05-16 | - | 26114 | %95 | 1300: yuan-hanedani · 1453: ming-hanedani · 1600: ming-hanedani · 1914: cin-cumhuriyeti |
| 17 | Washington (D.C.) | yerlesimler_odak_yedek_1023.js | 38.91, -77.04 | 1281-01-01 | veri-yok | 24263 | %0 | 1300: occaneechi · 1453: occaneechi · 1600: powhatan · 1750: ingiltere |
| 18 | Suyab (Ak-Beshim) | yerlesimler_odak_yedek_1023.js | 42.81, 75.20 | 1281-01-01 | veri-yok | 23553 | %100 | 1300: cagatay · 1453: mogulistan · 1600: mogulistan · 1750: cungar · 1850: hokand |
| 19 | Fengxiang (Baoji) | yerlesimler_odak_yedek_1023.js | 34.52, 107.39 | 1281-01-01 | - | 23245 | %0 | 1300: yuan-hanedani · 1453: ming-hanedani · 1600: ming-hanedani · 1750: qing-hanedani · 1850: qing-hanedani · 1914: cin-cumhuriyeti |
| 20 | Beşbalık | yerlesimler_once1281_yt_hint.js | 44.07, 89.19 | 1281-01-01 | veri-yok | 23145 | %0 | 1300: cagatay · 1453: mogulistan · 1600: mogulistan · 1914: cin-cumhuriyeti |
| 21 | Concepción del Bermejo | yerlesimler_gamerika.js | -26.60, -60.90 | 1632-01-01 | - | 22474 | %0 | 1750: ispanya · 1850: arjantin-cumhuriyeti |
| 22 | Copán | yerlesimler_dogu_500_1281.js | 14.84, -89.14 | 0926-01-01 | - | 21914 | %0 | 1300: maya-sehir-devletleri · 1453: maya-sehir-devletleri · 1600: yeni-ispanya · 1750: guatemala-kaptanligi |
| 23 | Baijnath | yerlesimler_once1281_yt_yer3.js | 29.91, 79.62 | 1281-01-01 | - | 21895 | %0 | 1300: delhi-sultanligi · 1600: babur-imparatorlugu · 1850: ingiliz-hindistani · 1914: ingiliz-hindistani |
| 24 | Libya | yerlesimler_once1281_yt_afrika.js | 27.03, 18.01 | 1281-01-01 | veri-yok | 21133 | %100 | 1300: kanem-bornu · 1453: kanem-bornu · 1600: OSMANLI · 1750: OSMANLI · 1850: OSMANLI · 1914: italya |
| 25 | Yemen | yerlesimler_once1281_yt_ortadogu.js | 15.94, 47.54 | 1281-01-01 | veri-yok | 20687 | %33 | 1750: kesiri-sultanligi · 1850: kesiri-sultanligi |
| 26 | Longcheng (Chaoyang) | yerlesimler_once1281_yt_dogu3.js | 41.65, 120.43 | 1281-01-01 | - | 20622 | %0 | 1300: yuan-hanedani · 1453: ming-hanedani · 1600: ming-hanedani · 1914: cin-cumhuriyeti |
| 27 | Tibet | yerlesimler_once1281_yt_hint.js | 33.36, 90.31 | 1281-01-01 | veri-yok | 19615 | %0 | 1914: tibet-ganden-phodrang |
| 28 | Kaminaljuyú | yerlesimler_mo_boya_bekleyen.js | 14.63, -90.55 | -0099-01-01 | - | 19424 | %0 | 1300: maya-sehir-devletleri · 1453: maya-sehir-devletleri · 1600: yeni-ispanya · 1750: guatemala-kaptanligi |
| 29 | Cobá | yerlesimler_once1281_yt_amerika.js | 20.49, -87.74 | 1281-01-01 | - | 19209 | %0 | 1300: maya-sehir-devletleri · 1453: maya-sehir-devletleri · 1600: yeni-ispanya · 1750: yeni-ispanya · 1850: meksika · 1914: meksika |
| 30 | Al-Kharj (Yemâme) | yerlesimler_odak_yedek_1023.js | 24.15, 47.30 | 1281-01-01 | veri-yok | 18688 | %0 | 1300: usfuri · 1453: cebri · 1600: OSMANLI · 1850: suud-ikinci · 1914: suud-ucuncu |
| 31 | Sabva (Shabwah) | yerlesimler_once1281_yt_ortadogu.js | 15.37, 47.03 | 1281-01-01 | veri-yok | 18477 | %0 | 1300: resuli · 1453: resuli · 1600: kesiri-sultanligi · 1750: kesiri-sultanligi · 1850: kesiri-sultanligi |
| 32 | Dzibanché (Tzibanche) | yerlesimler_once1281_yt_amerika.js | 18.64, -88.76 | 1281-01-01 | - | 18409 | %0 | 1300: maya-sehir-devletleri · 1453: maya-sehir-devletleri |
| 33 | Pakistan | yerlesimler_once1281_yt_iran_orta_asya.js | 29.95, 69.34 | 1281-01-01 | veri-yok | 18281 | %0 | 1300: delhi-sultanligi · 1453: multan-langah · 1914: ingiliz-hindistani |
| 34 | Aror (Alor, Rohri yakını) | yerlesimler_odak_yedek_1023.js | 27.65, 68.98 | 1281-01-01 | - | 17868 | %86 | 1300: racput · 1750: sind |
| 35 | El Tajín | yerlesimler_dogu_500_1281.js | 20.45, -97.38 | 1200-01-01 | - | 17568 | %0 | 1300: nahua-sehir-devletleri · 1600: yeni-ispanya |
| 36 | Burkhan Khaldun (Hentey, vekil) | yerlesimler_odak_yedek_1023.js | 48.76, 109.01 | 1281-01-01 | veri-yok | 16236 | %0 | 1300: yuan-hanedani |
| 37 | Cahuachi | yerlesimler_once1281_yt_yer3.js | -14.82, -75.12 | 1281-01-01 | - | 15849 | %0 | 1300: kuzco-krallik · 1453: inka-imparatorlugu · 1600: ispanyol-peru · 1750: ispanyol-peru · 1850: peru-cumhuriyeti · 1914: peru-cumhuriyeti |
| 38 | Eridu (Abu Shahrain) | yerlesimler_mo_sumer.js | 30.82, 46.00 | 0499-01-01 | - | 15814 | %0 | 1300: ilhanli · 1453: karakoyunlu · 1600: OSMANLI · 1850: OSMANLI · 1914: OSMANLI |
| 39 | La Blanca | yerlesimler_mo_boya_bekleyen.js | 14.60, -92.14 | -0599-01-01 | - | 15770 | %0 | 1300: maya-sehir-devletleri · 1453: maya-sehir-devletleri · 1600: yeni-ispanya · 1750: guatemala-kaptanligi · 1850: guatemala · 1914: guatemala |
| 40 | Karna | yerlesimler_once1281_yt_ortadogu.js | 16.13, 44.81 | 1281-01-01 | - | 15714 | %15 | 1300: yemen-zeydi · 1453: yemen-zeydi · 1750: yemen-zeydi · 1850: yemen-zeydi · 1914: OSMANLI |
| 41 | Dadiwan | yerlesimler_mo_dogu_asya.js | 35.01, 105.90 | -2949-01-01 | - | 14538 | %0 | 1300: yuan-hanedani · 1453: ming-hanedani · 1600: ming-hanedani · 1750: qing-hanedani · 1850: qing-hanedani · 1914: cin-cumhuriyeti |
| 42 | Mapungubwe | yerlesimler_e9353f.js | -22.19, 29.39 | 1300-01-01 | - | 14126 | %0 | 1300: zimbabve-kralligi |
| 43 | Mansura (Brahmanabad) | yerlesimler_odak_yedek_1023.js | 25.88, 68.78 | 1281-01-01 | veri-yok | 13717 | %100 | 1300: racput |
| 44 | Shimao | yerlesimler_mo_dogu_asya.js | 38.57, 110.33 | -1799-01-01 | - | 13668 | %61 | 1300: yuan-hanedani · 1453: ming-hanedani · 1914: cin-cumhuriyeti |
| 45 | Shangshan yerleşimi (Pujiang) | yerlesimler_odak_yedek_1023.js | 29.46, 119.97 | 1281-01-01 | veri-yok | 13600 | %0 | 1300: yuan-hanedani · 1453: ming-hanedani · 1600: ming-hanedani · 1750: qing-hanedani · 1850: qing-hanedani · 1914: cin-cumhuriyeti |
| 46 | Marib | yerlesimler_once1281_yt_ortadogu.js | 15.43, 45.34 | 1281-01-01 | veri-yok | 12630 | %0 | 1300: yemen-zeydi · 1453: yemen-zeydi · 1600: OSMANLI · 1750: yemen-zeydi · 1850: yemen-zeydi |
| 47 | Chiquiaca misyonları | yerlesimler_gamerika.js | -21.95, -64.20 | 1727-01-01 | - | 12600 | %0 | 1750: ispanyol-peru |
| 48 | Caracol | yerlesimler_once1281_yt_amerika.js | 16.76, -89.10 | 1281-01-01 | veri-yok | 12559 | %0 | 1300: maya-sehir-devletleri · 1453: maya-sehir-devletleri · 1600: maya-sehir-devletleri |
| 49 | Tihâme | yerlesimler_once1281_yt_ortadogu.js | 18.38, 41.75 | 1281-01-01 | veri-yok | 12277 | %0 | 1300: yemen-zeydi · 1453: yemen-zeydi · 1600: yemen-zeydi · 1750: yemen-zeydi · 1850: yemen-zeydi |
| 50 | Büst | yerlesimler_ms1_1281_yeni.js | 31.51, 64.36 | 1738-01-01 | - | 12245 | %81 | 1850: afganistan · 1914: afganistan |
| 51 | Banapur | yerlesimler_odak_yedek_1023.js | 19.78, 85.17 | 1281-01-01 | veri-yok | 12213 | %0 | 1300: orissa · 1453: orissa · 1600: babur-imparatorlugu · 1750: babur-imparatorlugu |
| 52 | Masvingo (Great Zimbabwe) | yerlesimler_once1281_yt_afrika.js | -20.27, 30.90 | 1281-01-01 | veri-yok | 12150 | %0 | 1300: zimbabve-kralligi · 1453: mutapa · 1600: mutapa · 1750: rozvi · 1850: matabele |
| 53 | Leidu (Nianbo) | yerlesimler_once1281_yt_dogu_gd_asya.js | 36.46, 102.40 | 1281-01-01 | - | 11881 | %0 | 1850: qing-hanedani |
| 54 | Nagahrada | yerlesimler_once1281_yt_yer3.js | 24.74, 73.72 | 1281-01-01 | veri-yok | 11734 | %0 | 1453: racput |
| 55 | Feiqiu (Xingping) | yerlesimler_odak_yedek_1023.js | 34.30, 108.49 | 1281-01-01 | - | 11680 | %0 | 1300: yuan-hanedani · 1453: ming-hanedani · 1600: ming-hanedani · 1750: qing-hanedani · 1850: qing-hanedani · 1914: cin-cumhuriyeti |
| 56 | Garama (Jarmah) | yerlesimler_once1281_yt_afrika.js | 26.53, 13.07 | 1281-01-01 | veri-yok | 11092 | %100 | 1600: OSMANLI · 1750: OSMANLI · 1914: italya |
| 57 | Chavín de Huántar | yerlesimler_mo_amerika.js | -9.59, -77.18 | -0499-01-01 | - | 11075 | %0 | 1300: chimu-krallik · 1453: chimu-krallik · 1600: ispanyol-peru · 1750: ispanyol-peru · 1850: peru-cumhuriyeti · 1914: peru-cumhuriyeti |
| 58 | Zolat el-Hammâd | yerlesimler_h2_afrika.js | 20.60, 27.10 | 1899-01-19 | devletsiz | 10886 | %100 | 1914: OSMANLI |
| 59 | Khovd (Altay bölge merkezi) | yerlesimler_odak_yedek_1023.js | 48.00, 91.60 | 1281-01-01 | veri-yok | 10833 | %0 | 1300: yuan-hanedani · 1453: kuzey-yuan · 1600: kuzey-yuan · 1750: cungar · 1850: qing-hanedani |
| 60 | Vikramapura | yerlesimler_once1281_yt_yer3.js | 23.54, 90.49 | 1281-01-01 | veri-yok | 10603 | %0 | 1300: delhi-sultanligi · 1453: bengal-sultanligi · 1600: babur-imparatorlugu · 1750: bengal-nevabligi · 1850: ingiliz-hindistani · 1914: ingiliz-hindistani |
| 61 | Bunjikat | yerlesimler_once1281_yt_yer3.js | 39.77, 68.81 | 1281-01-01 | - | 10413 | %0 | 1300: cagatay · 1453: timurlu · 1600: buhara · 1750: buhara · 1850: hokand |
| 62 | Lamreh (Aceh Besar) | yerlesimler_odak_yedek_1023.js | 5.60, 95.53 | 1281-01-01 | veri-yok | 10006 | %0 | 1300: samudra-pasai · 1453: samudra-pasai · 1600: ace-sultanligi · 1750: ace-sultanligi · 1850: ace-sultanligi · 1914: hollanda-dogu-hint |
| 63 | Eski Basra (Zübeyr) | yerlesimler.js | 30.39, 47.70 | 1494-10-02 | - | 9963 | %0 | 1600: OSMANLI · 1850: kacar · 1914: kacar |
| 64 | Deybül (Debal) | yerlesimler_ms1_1281_yeni.js | 24.75, 67.52 | 1300-01-01 | - | 9802 | %0 | 1453: sind · 1600: babur-imparatorlugu · 1750: sind · 1850: ingiliz-hindistani · 1914: ingiliz-hindistani |
| 65 | Naranjo | yerlesimler_once1281_yt_amerika.js | 17.13, -89.26 | 1281-01-01 | - | 9262 | %0 | 1300: maya-sehir-devletleri · 1453: maya-sehir-devletleri · 1600: maya-sehir-devletleri |
| 66 | Ek' Balam | yerlesimler_once1281_yt_amerika.js | 20.90, -88.15 | 1281-01-01 | - | 9167 | %0 | 1300: maya-sehir-devletleri · 1453: maya-sehir-devletleri · 1600: yeni-ispanya · 1750: yeni-ispanya · 1850: meksika · 1914: meksika |
| 67 | Dali Eski Kenti | yerlesimler_odak_yedek_1023.js | 25.69, 100.16 | 1281-01-01 | veri-yok | 8704 | %0 | 1300: yuan-hanedani · 1453: ming-hanedani · 1600: ming-hanedani · 1750: qing-hanedani · 1850: qing-hanedani · 1914: cin-cumhuriyeti |
| 68 | Mehrgarh | yerlesimler_mo_iran_asya.js | 29.42, 67.61 | -4723-01-01 | - | 8560 | %0 | 1300: kert · 1600: babur-imparatorlugu |
| 69 | La Centinela | yerlesimler_once1281_yt_yer3.js | -13.45, -76.17 | 1281-01-01 | - | 8150 | %0 | 1453: inka-imparatorlugu · 1850: peru-cumhuriyeti · 1914: peru-cumhuriyeti |
| 70 | Sechín Alto | yerlesimler_mo_boya_bekleyen.js | -9.47, -78.24 | -1009-01-01 | - | 7683 | %0 | 1300: chimu-krallik · 1453: chimu-krallik · 1600: ispanyol-peru · 1750: ispanyol-peru · 1850: peru-cumhuriyeti · 1914: peru-cumhuriyeti |
| 71 | Dos Pilas | yerlesimler_once1281_yt_amerika.js | 16.45, -90.30 | 1281-01-01 | - | 7647 | %0 | 1300: maya-sehir-devletleri · 1453: maya-sehir-devletleri · 1850: guatemala |
| 72 | Dongjingcheng (Sanggyeong / Shangjing Longquanfu) | yerlesimler_odak_yedek_1023.js | 44.13, 129.14 | 1281-01-01 | - | 7570 | %0 | 1453: joseon · 1600: joseon |
| 73 | Ceibal | yerlesimler_mo_amerika.js | 16.51, -90.06 | -0399-01-01 | - | 7358 | %0 | 1300: maya-sehir-devletleri · 1453: maya-sehir-devletleri · 1600: maya-sehir-devletleri |
| 74 | Awdaghust (Aoudaghost) | yerlesimler_once1281_yt_afrika.js | 17.42, -10.42 | 1281-01-01 | veri-yok | 7099 | %100 | 1300: mali-imparatorlugu · 1750: bambara · 1850: bambara |
| 75 | Quiriguá | yerlesimler_dogu_500_1281.js | 15.27, -89.04 | 0900-01-01 | - | 6612 | %0 | 1300: maya-sehir-devletleri · 1453: maya-sehir-devletleri · 1750: guatemala-kaptanligi |
| 76 | Udabhandapura | yerlesimler_once1281_yt_yer3.js | 34.02, 72.43 | 1281-01-01 | veri-yok | 6446 | %0 | 1600: babur-imparatorlugu |
| 77 | Huacas de Moche | yerlesimler_odak_yedek_1023.js | -8.13, -78.99 | 1281-01-01 | - | 6363 | %0 | 1300: chimu-krallik · 1453: chimu-krallik · 1600: ispanyol-peru · 1750: ispanyol-peru · 1850: peru-cumhuriyeti · 1914: peru-cumhuriyeti |
| 78 | Cahokia | yerlesimler_amerika.js | 38.66, -90.06 | 1350-01-01 | - | 6353 | %0 | 1453: sauk · 1600: sauk |
| 79 | Jeitun | yerlesimler_mo_iran_asya.js | 38.19, 58.35 | -5926-01-01 | - | 6274 | %87 | 1850: kacar |
| 80 | Sumatra | yerlesimler_once1281_yt_dogu_gd_asya.js | -0.45, 101.51 | 1281-01-01 | veri-yok | 6119 | %0 | 1300: pagaruyung · 1453: pagaruyung · 1600: pagaruyung · 1750: hollanda-dogu-hint · 1850: hollanda-dogu-hint |
| 81 | Lothagam North | yerlesimler_mo_afrika.js | 2.93, 36.06 | -2203-01-01 | - | 6023 | %99 | 1300: kenya-kuzey-halklari · 1453: kenya-kuzey-halklari · 1600: kenya-kuzey-halklari · 1750: kenya-kuzey-halklari · 1850: kenya-kuzey-halklari |
| 82 | Chengdu | yerlesimler_odak_yedek_1023.js | 30.66, 104.06 | 1281-01-01 | veri-yok | 5788 | %0 | 1300: yuan-hanedani · 1453: ming-hanedani · 1600: ming-hanedani · 1750: qing-hanedani · 1850: qing-hanedani · 1914: cin-cumhuriyeti |
| 83 | Ulan Batur (Tola/Tuul vadisi) | yerlesimler_odak_yedek_1023.js | 47.92, 106.91 | 1281-01-01 | - | 5776 | %0 | 1300: yuan-hanedani · 1914: mogolistan |
| 84 | Riyad (Hajr al-Yamama yeri) | yerlesimler_odak_yedek_1023.js | 24.69, 46.72 | 1281-01-01 | veri-yok | 5394 | %0 | 1300: usfuri · 1453: cebri · 1600: OSMANLI · 1750: suud-birinci · 1850: suud-ikinci |
| 85 | Sûkuşşüyûh (Suq al-Shuyukh) | yerlesimler_odak_yedek_1023.js | 30.89, 46.46 | 1281-01-01 | veri-yok | 5203 | %0 | 1600: OSMANLI · 1750: OSMANLI · 1914: OSMANLI |
| 86 | Badami | yerlesimler_once1281_yt_hint.js | 15.92, 75.68 | 1281-01-01 | veri-yok | 5109 | %0 | 1850: ingiliz-hindistani · 1914: ingiliz-hindistani |
| 87 | Jolbon (Huanren) | yerlesimler_once1281_yt_dogu_gd_asya.js | 41.26, 125.41 | 1281-01-01 | veri-yok | 4938 | %0 | 1750: joseon · 1850: joseon |
| 88 | Calakmul | yerlesimler_once1281_yt_amerika.js | 18.11, -89.82 | 1281-01-01 | - | 4815 | %0 | 1300: maya-sehir-devletleri · 1453: maya-sehir-devletleri |
| 89 | Sechín Bajo | yerlesimler_mo_boya_bekleyen.js | -9.46, -78.26 | -1549-01-01 | - | 4670 | %0 | 1300: chimu-krallik · 1453: chimu-krallik · 1600: ispanyol-peru · 1750: ispanyol-peru · 1850: peru-cumhuriyeti · 1914: peru-cumhuriyeti |
| 90 | Birüssebi (Beersheba) | yerlesimler_odak_yedek_1023.js | 31.25, 34.79 | 1281-01-01 | veri-yok | 4525 | %93 | 1300: memluk · 1453: memluk · 1600: OSMANLI · 1750: OSMANLI · 1850: OSMANLI · 1914: OSMANLI |
| 91 | Zaporizhzhia (Dinyeper şelaleleri) | yerlesimler_odak_yedek_1023.js | 47.85, 35.12 | 1281-01-01 | veri-yok | 4513 | %0 | 1600: zaporojye · 1750: zaporojye |
| 92 | Anau | yerlesimler_mo_iran_asya.js | 37.90, 58.53 | -3819-01-01 | - | 4082 | %12 | 1850: kacar |
| 93 | Tokmok | yerlesimler_once1281_yt_hint.js | 42.85, 75.30 | 1281-01-01 | veri-yok | 4077 | %0 | 1850: hokand |
| 94 | Nina (Tell Zurghul) | yerlesimler_mo_sumer.js | 31.38, 46.50 | -0329-01-01 | - | 4015 | %0 | 1300: ilhanli · 1453: karakoyunlu · 1600: OSMANLI · 1750: OSMANLI · 1850: OSMANLI · 1914: OSMANLI |
| 95 | Caral | yerlesimler_mo_amerika.js | -10.89, -77.52 | -1999-01-01 | - | 3587 | %0 | 1600: ispanyol-peru · 1750: ispanyol-peru · 1850: peru-cumhuriyeti · 1914: peru-cumhuriyeti |
| 96 | Nakbé | yerlesimler_mo_amerika.js | 17.68, -89.87 | -0399-01-01 | - | 3476 | %0 | 1300: maya-sehir-devletleri · 1453: maya-sehir-devletleri · 1600: maya-sehir-devletleri |
| 97 | Xianyang (Qin başkenti kalıntıları) | yerlesimler_odak_yedek_1023.js | 34.41, 108.86 | 1281-01-01 | veri-yok | 3320 | %0 | 1300: yuan-hanedani · 1453: ming-hanedani · 1600: ming-hanedani · 1750: qing-hanedani · 1850: qing-hanedani · 1914: cin-cumhuriyeti |
| 98 | Tikal | yerlesimler_dogu_500_1281.js | 17.22, -89.62 | 1001-01-01 | - | 3246 | %0 | 1300: maya-sehir-devletleri · 1453: maya-sehir-devletleri · 1600: maya-sehir-devletleri |
| 99 | Zûcible | yerlesimler_once1281_yt_yer3.js | 13.92, 44.15 | 1281-01-01 | veri-yok | 3179 | %0 | 1750: yemen-zeydi · 1850: yemen-zeydi · 1914: OSMANLI |
| 100 | Zaculeu | yerlesimler_amerika.js | 15.35, -91.49 | 1525-01-01 | - | 3154 | %0 | 1600: yeni-ispanya · 1850: guatemala |

## Ölçülemeyenler

- Yamanın bütün dünyadaki etkisi: motor yalnız Filistin, Irak, Cava, Doğu Moğolistan ve iki geniş kutuda koştu. Amerika, Afrika'nın çoğu ve Avrupa kaba öngörüdür.
- Yama sonrası dolgu katmanı ve `denetle` değişmezleri (3, 8 dahil).
- Dolgunun örttüğü hâlde boş bıraktığı 20 noktanın tek tek sebebi; Köysancak'ı kesen hat.
- 1914 için dolgu sebep dökümü yarıda kesildi (GEOS hatası, 20 nokta okunabildi).
- Kutu sonuçları kutu kenarında tam koşudan farklı olabilir.
