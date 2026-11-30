# MacBook Air M5 (16 GB / 512 GB) koşu denemesi: devir belgesi

Emre, 29.11.2026: "macbook air m5 16gb ram 512 ssd laptop aldık, acaba koşuyu bu pc'de mi yapsak,
hem denemek istiyorum." Bu belge MacBook'ta açılacak Claude Code oturumu içindir. HAVVA'daki oturum
MacBook'a erişemez; denemeyi MacBook'taki oturum yapar, sonucu bu dosyanın sonuna yazar ve dala iter.

Etiketler: [ÖLÇÜLDÜ] HAVVA'da ölçüldü · [KOD] koddan okundu · [TAHMİN] ölçülmedi.

## 1. Karar önerisi (HAVVA oturumu)

Üretim koşusu şimdilik HAVVA'da kalsın; MacBook'ta **aşamalı deneme** yapılsın. Gerekçe:

- **Bellek sığmıyor (bugünkü motor):** 28.11 koşusunda motorun özel belleği tepe 29,7 GB, çalışma kümesi
  tepe 16,3 GB [ÖLÇÜLDÜ, HAVVA 23,7 GB]. 16 GB'lık makinede bu aşama takas alanına taşar. Bellek
  düzeltmeleri (varlık önbelleği, Ⓑ anlık görüntü bağlamı) henüz yapılmadı; motor dosyasına dokunur,
  tam yeniden inşa ister.
- **Ⓑ dolgu sığıyor ve bölünebiliyor:** işçi başına özel 2,2–2,3 GB [ÖLÇÜLDÜ]; 4 işçi ≈ 9 GB. MacBook'un
  asıl kazancı burada beklenir.
- **Hız:** HAVVA Intel i5-1135G7 (4 çekirdek / 8 mantıksal, 2020). M5 tek çekirdekte 2–2,5 kat hızlı
  [TAHMİN, ölçülmedi]. MacBook Air fansızdır; saatler süren tam yükte ısınıp yavaşlaması beklenir
  [TAHMİN]. Deneme tam bunu ölçecek.
- **Taşınabilirlik:** motor düz Python + shapely + numpy'dir; Windows'a özgü tek yer
  (`uret_petek.py:137`, `ctypes.windll`) `os.name == "nt"` korumasındadır [KOD]. macOS'ta hiç
  koşturulmadı. Nöbetçi (`olcum_kos.py`), `mesai_kisik.py`, `py` başlatıcısı ve `C:\` yolları
  Windows'a göredir; deneme bunlarsız yapılır.
- **Çıktı eşitliği bilinmiyor:** x86 (Windows) ile ARM (macOS) GEOS derlemelerinin bayt bayt aynı
  geometri üretip üretmediği ölçülmedi. Aynı değilse HAVVA önbelleği MacBook'ta kullanılamaz ve iki
  makinenin çıktısı karıştırılamaz. Deneme 2 bunu ölçer.
- **Kural:** `CLAUDE.md` "üretilen `data/*.js` yalnız HAVVA'nındır" der. MacBook'u koşu makinesi
  yapmak bu kuralı değiştirir; karar Emre'nindir, deneme sonucundan sonra verilir.

## 2. Kurulum (MacBook)

HAVVA'daki sürümler [ÖLÇÜLDÜ]: Python 3.13.5 · numpy 2.5.3 · shapely 2.1.2 (GEOS 3.13.1) · scipy 1.18.1 ·
pyproj 3.8.0 · rasterio 1.5.2 · rtree 1.4.1 · networkx 3.7 · pillow 12.2.0 · psutil 7.2.2.
Kıyas için aynı sürümler kurulur (özellikle shapely ve numpy). macOS'ta komut `py` değil `python3`.

1. Python 3.13 (python.org kurucusu) ve git.
2. Depo: `git clone` + `git checkout motor-b-dolgu-yerel-1127` (çok işçili `arac/dolgu.py` bu dalda,
   commit 686653ef4 ve sonrası).
3. Sanal ortam + `pip install numpy==2.5.3 shapely==2.1.2 scipy pyproj rasterio rtree networkx pillow psutil`.
4. Önbellek dizini (boş başlar): `export MOTOR_ONBELLEK_DIZIN=~/atlas-onbellek`.
5. Bilgisayar prize takılı; uyumasın: komutların önüne `caffeinate -i`.

## 3. HAVVA'dan taşınacak dosyalar (Emre taşır: USB bellek ya da ağ paylaşımı)

| Ne | HAVVA'daki yol | Boyut | Hangi deneme |
|---|---|---|---|
| Ⓑ anlık görüntüsü: `TAMAM`, `govde.pkl`, `izgara.npy`, `kesit.pkl`, `meta.pkl` (`_isit` alt dizini HARİÇ) | `C:\atlas-olcum-1128\_dolgu_anlik\` | 877 MB | 1, 2 |
| Yükseklik verisi (git'te yok): `etopo2022_30s_atlas.tif`, `etopo2022_30s_dunya.tif` | `C:\atlas-olcum-1128\veri-kaynak\yukseklik\` | 780 MB | 3 |
| `motor_kara.geojson` (koşu ağacında commit'ten farklı) | `C:\atlas-olcum-1128\veri-kaynak\` | küçük | 3 |

Dosyalar depo dışına konur (örn. `~/atlas-deneme/`). 13 GB'lık HAVVA önbelleği TAŞINMAZ.

## 4. Denemeler

### Deneme 1: Ⓑ dolgu hızı (≈ 15–30 dk) — İLK BU

```
caffeinate -i python3 arac/dolgu.py --anlik ~/atlas-deneme/_dolgu_anlik --cikti ~/atlas-deneme/dolgu_mac_400.js --kesit 400 --isci 4 --blok 20
```

Ölç ve yaz: toplam duvar süresi · işçi günlüklerindeki (`_dolgu_anlik/_isit/<damga>/isci_K.out`) dilim
süreleri ve "devlet hesap" sayıları · işçi başına bellek · Etkinlik Monitörü'nde bellek baskısı ve
takas · sıcaklıkla yavaşlama (ilk ve son dilimlerin sn/hesap oranı). Sonra `--isci 8` ile yeni boş
önbellekte tekrar (10 çekirdeğin 4'ü performans, 6'sı verim çekirdeği; kazanç ölçülecek).

HAVVA kıyas değeri [ÖLÇÜLDÜ, 4 işçi, 29.11 00:43]: 28.364 devlet hesabı 25.711 işçi-saniyesinde,
ortalama **0,91 sn/hesap**; işçi günlüklerinin tamamı HAVVA'da
`C:\atlas-olcum-1128\_dolgu_anlik\_isit\1128-225353-1756\`. Aynı dilimin (aynı kesit aralığı) süresi
doğrudan kıyaslanır.

### Deneme 2: çıktı eşitliği (deneme 1'in çıktısıyla, ek süre yok)

HAVVA oturumu aynı görüntüden `--kesit 400` çıktısını üretir (önbellekte hazır, dakikalar sürer) ve
sha256'sını bu dosyaya yazar. MacBook `shasum -a 256 ~/atlas-deneme/dolgu_mac_400.js` ile kıyaslar.

- Aynıysa: iki makine aynı sonucu üretiyor; önbellek ve çıktı paylaşılabilir.
- Farklıysa: fark sayıların son hanelerinde mi, geometride mi ölçülür (iki dosya da saklanır).
  Bu durumda MacBook yalnız kendi başına tam koşu yapabilir; HAVVA ile karışık çalışamaz.

**HAVVA karşılaştırma çıktısı [ÖLÇÜLDÜ, HAVVA 30.11.2026 23:16–23:32]:**

| Kalem | Değer |
|---|---|
| sha256 (`dolgu_havva_400.js`) | `61d80df785f38fa88e81f4133361db2ba086d1c0643576866c008a3270b92545` |
| Boyut | 5.922.825 bayt (günlükte 5.784 KB, 5.857 kayıt) |
| Kod | dal `motor-b-dolgu-yerel-1127` @ `11dae772d`; `arac/dolgu.py` sha256 `7834de23a760baada4389bc905ba9f79c5792f3fe24c944cf3ffcf60f6bc3ca1`, `arac/motor_onbellek.py` `b9f36f427dc285cee3accadb3eabe5c5e662d9a4a7dea03b1c59d5e567b8df2c` (çalışma kopyası temiz) |
| Komut | `py -B arac/dolgu.py --anlik <kopya>\_dolgu_anlik --cikti dolgu_havva_400.js --kesit 400 --isci 4 --blok 20` |
| Ortam | yalnız `MOTOR_ONBELLEK_DIZIN=<yeni boş dizin>` ve `PYTHONUTF8=1`; başka `MOTOR_*` / `DOLGU_*` bayrağı YOK |
| Sürümler | Python 3.13.5 · numpy 2.5.3 · shapely 2.1.2 · GEOS 3.13.1 |
| Süre | toplam 973 sn (16 dk 13 sn): ısıtma 0,27 sa, son geçiş 9 sn. Öncelik BelowNormal |
| İş | 400 kesit (-11999-01-01 … 0581-03-04), 1.361 devlet hesabı, 3.455 işçi-saniyesi ⇒ **2,54 sn/hesap** (soğuk önbellek) |
| Bellek | işçi başına özel tepe 1,9–2,2 GB (günlükte çalışma kümesi 1,3–1,7 GB); son geçiş süreci 1,5 GB; beş sürecin toplam özel tepesi 8,5 GB (5 sn'lik örnekleme, yalnız 23:29 sonrası; ilk 13 dk örneklenmedi) |
| Sayaçlar | bosluk 3.055 · koridor 42 · paylasim 2.760 · "DUVAR: aşan 0 parça" · "SESSİZ YUTMA: 0" · işçi çıkış kodları [0, 0, 0, 0] |
| Girdi | anlık görüntünün kopyası `C:\atlas-mac-tasima\_dolgu_anlik` (5 dosyanın sha256'ı asıllarıyla aynı; `DEVIR-MOTOR-DUZELTMELERI-1130.md` 6. bölüm) |

Notlar:
- Mac kıyası için AYNI ortam şart: komutun önüne başka bayrak konmaz, önbellek dizini boş başlar,
  kod aynı commit'ten (ya da `dolgu.py` özeti aynı) olur. Düzeltme dalındaki (`claude/motor-4-kusur-1130`)
  `dolgu.py` ile koşulursa çıktı BİLEREK farklıdır; eşitlik sınavı eski `dolgu.py` ile yapılır.
- Buradaki 2,54 sn/hesap, bölüm 4'teki 0,91 sn/hesap ile kıyaslanamaz: o değer ısınmış önbellekli
  üretim koşusundan, bu değer boş önbellekten ve düşük öncelikten.
- Çıktı dosyasında tarih damgası ya da makine yolu aranıp bulunmadı (başlık yorum satırları sabit).
- HAVVA ikinci koşu (aynı komut, yeni boş önbellek; makine kendi içinde aynı özeti veriyor mu):
  **AYNI** [ÖLÇÜLDÜ 30.11 23:33–23:50]: çıkış 0, 990 sn, 5.922.825 bayt, sha256 yine
  `61d80df785f38fa88e81f4133361db2ba086d1c0643576866c008a3270b92545`. Yani çıktı HAVVA'da koşudan
  koşuya değişmiyor; Mac'te farklı özet çıkarsa neden makine/derleme farkıdır, rastlantı değil.

### Deneme 3: tam motor — ŞİMDİ DEĞİL

Bellek düzeltmelerinden önce koşturulmaz: tepe 29,7 GB, 16 GB'lık makinede takasa taşar ve yeni
makinenin diskine saatlerce yazar. Düzeltmeler HAVVA'da eşitlik kanıtıyla yapıldıktan sonra burada
tam koşu denenir; ölçülecekler: toplam süre, tepe bellek, takas, çıktıların HAVVA ile eşitliği.

## 5. Sonuç (MacBook oturumu doldurur)

- Deneme 1 (4 işçi): _ölçülmedi_
- Deneme 1 (8 işçi): _ölçülmedi_
- Deneme 2 (sha256): _ölçülmedi_
- Kurulumda çıkan sorunlar: _yok / …_
