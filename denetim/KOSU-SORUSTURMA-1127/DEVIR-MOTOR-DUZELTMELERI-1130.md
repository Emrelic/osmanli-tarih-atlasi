# DEVİR NOTU — motor ve dolgu düzeltmeleri (HAVVA → "Motor düzeltmeleri" oturumu)

Yazan: HAVVA koşu soruşturması oturumu, 30.11.2026 20:41. Dal: `origin/motor-b-dolgu-yerel-1127`.
Koordinatörün aktardığı Emre kararları (30.11; ben doğrudan duymadım): görünmeyen devletler için
(b) istisnası — **en yüksek düzeyli yerleşim merkez sayılsın**; dört sorun ayrı bir oturumda
düzeltilsin; MacBook'ta koşuya izin var. Bu nottan sonra motor/dolgu kodunun sahibi o oturumdur;
ben motor dosyasına dokunmam, soru gelirse yanıtlarım.

Etiketler: [ÖLÇÜLDÜ] · [KOD] koddan okundu · [TAHMİN] · ölçülmeyen "ölçülmedi" yazılır.

## 1. Nereden başlanır

- **Kod tabanı:** bu dalın `arac/` dizini. Koşu ağacıyla aynı [ÖLÇÜLDÜ 30.11 20:40, sha256 ilk 16]:
  `dolgu.py` 7834de23a760baad · `uret_petek.py` a60af73489e9977d · `motor_onbellek.py` b9f36f427dc285ce.
- **Girdi tabanı:** `be618bf23` (koşu ağacı `C:\atlas-olcum-1128`). `origin/main` 29.11'de 1.053 commit
  ilerideydi; motor tuz dosyaları o gün aynıydı [ÖLÇÜLDÜ 29.11 04:14, bugün yeniden ölçülmedi].
- **Bu koşunun bayrakları:** `C:\atlas-olcum-1128\olcum\bayraklar-motor-1128.log` (önemlileri:
  `MOTOR_B_DOLGU=1 MOTOR_DOLGU_KAPALI=1 MOTOR_PUAN_KAPALI=1 MOTOR_MO_SINIR=9999-12-31
  MOTOR_MO_YURUYUS_GUN=5 MOTOR_TARIH_BASI_MERKEZ=1 MOTOR_SINIR_KISIT=1 MOTOR_SUREC_ISCI=1
  MOTOR_UFUK_BANT=40 DOLGU_AYRI_SUREC=1 MOTOR_DOLGU_UFUK_GUN=10`).
- **Okunacak belgeler (bu klasör):**
  - `KUSUR-TABLOSU-1129.md` — 53 satır: her kusur, yeri, durumu, kanıtı. Aşağıdaki numaralar onun.
  - `D8-KOK-NEDEN-1130.md` — dört doğruluk sorununun nedeni ve düzeltme önerileri (+ EK, EK 2, EK 3).
  - `KOSU-GOZLEM-1128.md` — koşu defteri (saat saat). `../KOSU-SORUSTURMA-1127.md` — Koşu 40 raporu.
  - `MOTOR-ENVANTER-1127.md`, `YENI-MOTOR-KURALLARI-TASLAK-1127.md`, `DEVIR-YENI-MOTOR-PROTOTIP-1127.md`,
    `MACBOOK-DENEME-1129.md`, `kosu28-40-olcum.md`.

## 2. Düzeltilecek dört doğruluk sorunu (ayrıntı `D8-KOK-NEDEN-1130.md`)

| # | Sorun | Yer | Ölçüm |
|---|---|---|---|
| ① | Sınır kısıtı hatası: `TopologyException` olunca gövde hiç kesilmiyor, sayılıp geçiliyor | `uret_petek.py` `_sinir_kisit_uygula`, `_sk_bolge`, `_sk_pay` | hata 16 (Koşu 39: 0); Avusturya–Almanya 13.216 km² binme; 8a 313 > tavan 283 |
| ② | Duvar aşımı: parça duvarı sadeleştirmeden sonra aşıyor | `dolgu.py:1171-1188`, sayaç `:1427` | 491 tekil parça / 15.164 km² (kabul 0) |
| ③ | Merkez kuralı: bütün noktaları 4. kademe olan devlet gövde almıyor | `uret_petek.py:5725-5731` `_merkez_disi` | 12 devlet silindi, 3 ikiz anahtar; Emre: en yüksek düzeyli yerleşim merkez sayılsın |
| ④ | Dolgu paylaşımı ikişerli: üç talepli yer 3 kez boyanıyor; duvar bölmeden sonra | `dolgu.py:1107-1143`, `:1498-1505`, `:499-545` | LAB: 2.514 nokta uyuyor, 104 uymuyor; yayındaki dolguda da var |

- ① ve ③ `uret_petek.py`ye dokunur ⇒ **motor tuzu değişir, tam inşa**. ② ve ④ `dolgu.py` ⇒ en az Ⓑ
  baştan (devlet katmanı tuzu, aşağıda).
- Ortak ders: dördünde de sorun **sayılıp "çıkış 0" verildi**. Düzeltmeyle birlikte sayaç > 0 ise
  koşu/iniş dursun.
- ① için bulunamayan: istisnayı atan satır, bozuk hat (şüphe `d1920` Avusturya–Çekoslovakya
  [TAHMİN]), 16 hatanın 11'inin kimliği (motor yalnız ilk 5'i basıyor), neden bu koşuda çıktığı
  (adaylar: kısıt sınıfına C eklenmesi 296 → 429 hat; puan kapısı kapalı).

## 3. Bellek ve hız: yapılan, sınanan, yapılmayan

**Ölçülen tepe [ÖLÇÜLDÜ, HAVVA 23,7 GB RAM, i5-1135G7]:** motor 20 sa 44 dk, tek süreç tek iş
parçacığı, özel bellek tepe 30,1 GB, çalışma kümesi tepe 16,3 GB; sıcak küme < 1 GB. Ⓑ dolgu
28 sa 15 dk (4 → 6 → 8 işçi), işçi başına özel 2,2–3,3 GB. Hedef: 16 GB'lık makine.

**Yapıldı ve sınandı (hepsi `dolgu.py`, bu dalda; tablo no):**
- 18 Komşuluk kutuyla değil gerçek yakınlıkla (1760 soğuk kesit 3.652–4.110 sn → 1.787 sn).
- 19 Delik engeli anahtarı yerel · 21 parça→indeks ezberi · 32 kesit kaydı yalnız anahtar listesi
  (~4 GB → 167 MB) · 33 engel `MultiPoint` tek gözlü ezber · 34 ezber tavanları ortamdan
  (`DOLGU_DEVLET_ONB`, `DOLGU_BOLGE_ONB`, `DOLGU_TALEP_ONB`; tuzsuz).
- 35 Ⓑ ayrı süreç (`DOLGU_AYRI_SUREC=1`): motor anlık görüntü yazar, A çıktılarını yazıp biter.
- 38 Devlet katmanının tuzu yalnız okuduğu 22 işlevin kaynağı ("durdur, düzelt, sürdür" mümkün).
- 26 `--isci N` (ısıtma işçileri 20'lik dilimleri önbelleğe hesaplar, son geçiş tek süreç):
  6 işçi +%15–17, 8 işçi +%10–19; mutlak ≈ 1 devlet hesabı/sn.
- 8, 9 Kanonik sadeleştirme; çift ezberlerinde yarıçap/kara anahtarı.
- İşletim araçları (Windows): `olcum_kos.py` nöbetçi, `mesai_kisik.py` (çalışma kümesi tavanı 3 GB),
  `dongu_kos.py` (bellek eşiğinde durdur-sürdür), `mesai_gecis.py`, `bellek_olc2.py`.

**Yapılmadı — motor A (`uret_petek.py`; hepsi tam inşa ister):**
- 29 `_VARLIK_ONBELLEK` sınırsız: 965 epok, 4,42 M geometri, 222,7 M köşe; öneri epok = taban +
  yalnız değişen petekler ya da köşe dizisi (kazanç ~15 GB [TAHMİN]). **16 GB hedefinin ana kalemi.**
- 30 Öteki sınırsız yapılar (`_ONB_OZ`, halka havuzları, `_KUS_*`, `_SERBEST_ONBELLEK`…): boyları
  ölçülmedi; Koşu 40'ta seyreltme sırasında boş RAM 0,19 GB'a düşmüştü.
- 11, 12 Önbellek anahtarı `petek_epok`un çıktısından kuruluyor; isabet işi kısaltmıyor.
- 13, 14 `petek_epok` her dönemi baştan hesaplıyor; anahtar başına kilit yok.
- 15, 16, 17 `govde` önbelleği süre düşürmüyor; `_DEVIR_EZBER` çırpınıyor (tavan 128); A/B ölçüm
  Dijkstra'ları her koşuda (3 dk 52 sn).
- 40, 41 `MOTOR_SUREC_ISCI=2` ön aşamaları iki kez koşturuyor ve işçi GEOS'ta `0xC0000005` ile
  çöküyor (Koşu 31, 35, 40); sebep kanıtlanmadı. Bu koşu bu yüzden tek süreçti (7 çekirdek boş).

**Yapılmadı — Ⓑ dolgu (`dolgu.py`):**
- 22 (D1) Çekişme adımı: komşuların çoğu çekişme üretmiyor ama `t ∩ ham_j` tam fiyatla ödeniyor
  (soğuk kesitte sürenin %70'i). Kazanç ≈ 2 kat [TAHMİN]. ④ ile aynı yere dokunur — birlikte yapılmalı.
- 23 (D2) Önbellek birimi devlet; parçaya inmeli (4 dev devlet sürenin %29'u).
- 24 (S1) `özel = t − ∪ort_j`: alan aynı, köşe dizisi bit bit aynı değil ⇒ dilim sınavı şart.
- 25 Anlık görüntü yazımı tek çekirdekte 1 sa 23 dk, ~6 GB ek bellek.
- 31 İşçi belleği saatte +0,25–0,73 GB büyüyor; **kaynağı bulunamadı** (elenen: devlet LRU'su,
  `_OZ_ONB`; kalan adaylar `_DELIK_ONB`, `_CIFT_G`/`_CIFT_T`, GEOS yığın parçalanması). Önerilen
  ölçüm: tek işçide `tracemalloc`.

**Emre'nin tasarım talimatları (29.11, henüz başlanmadı):** dünyayı karalara göre parçalara böl
(ölçüm: 8.372 kara parçası, Afrika-Avrasya %52); artımlı hesap; boş sayfadan yeniden yazma
önerilmedi, aşama aşama ve eşitlik kanıtlı dönüşüm önerildi.

## 4. Tuzaklar

- `uret_petek.py` içe aktarılınca **koşar** (modül düzeyi kod); işlev tek başına çağrılamaz.
  Motorda dar kutu / tek gün sınav düğmesi **bulunamadı** (ortam düğmeleri tarandı).
- Motor tuzu: `uret_petek.py`, `renkler.py`, `girdi.py`, `motor_onbellek.py`, `gun.py`. Bir satır
  değişirse HAVVA önbelleği (12,4 GB) boşa çıkar.
- Dolgu tuzu: kapanış işlevlerine dokunulursa kapanış mirası düşer (ortamlar
  `DOLGU_MIRAS_MODUL=da2eb150…`, `DOLGU_MIRAS_TALEP_KAYNAK=cb995dd6…`; tam değerler
  `olcum\bayraklar-motor-1128.log`). Tuz kontrolü: `tuz_oz.py`.
- Nöbetçi `--ortam MOTOR_*` vermeyi reddeder (çıkış 4); yeni düğmeler `DOLGU_` adlı olmalı.
- Günlükteki "tahminî kalan süre" güvenilmez; `[yavas]` satırları eşik altını yazmaz.
- Koşu araçları, `py`, `C:\` yolları ve çalışma kümesi tavanı Windows'a özgü; macOS'ta denenmedi.
- x86 (Windows) ↔ ARM (macOS) GEOS çıktısı bayt bayt aynı mı **ölçülmedi**. Aynı değilse HAVVA
  önbelleği ve çıktıları Mac'tekiyle karıştırılamaz (`MACBOOK-DENEME-1129.md` Deneme 2).
- Değişmez 8 (`denetle.py`) yalnız gövdeyi okur, dolguyu okumaz: bu koşunun bayraklarıyla 8k körleşir.
- Koşu 40'ın dersi: aynı koşuda birden çok "ilk kez" şey denenmesin; durdurma ölçütü önceden yazılsın.
- İniş koşu ağacında değil, güncel `origin/main`den açılan ayrı worktree'de yapılır
  (`INIS-ADIMLARI-1130.md`); `dolgu.js` 178,8 MB (kapı sınırı 95 MiB).

## 5. Sınama yöntemi önerim

1. **Davranışı değiştirmeyen iş (bellek, hız):** bayt bayt eşitlik. Hazır betikler:
   `dolgu_esitlik.py` (eski ↔ yeni kesit), `anlik_esitlik.py` (süreç içi = ayrı süreç),
   `cok_isci_esitlik.py` (tek = çok işçi), `tuz_oz.py` (tuz önce = sonra).
2. **Dolgu düzeltmeleri (②, ④):** motor gerekmez. Anlık görüntüden dar dilim:
   `py arac/dolgu.py --anlik <dizin> --kesit N --isci K`. Kabul: "DUVAR: aşan 0 parça" + kesit sonu
   dolgu × dolgu kesişim sayacı 0 + LAB'ın ızgara taraması (0,25°) çoklu boya 0. Davranış bilerek
   değiştiği için eşitlik beklenmez; fark yalnız çekişmeli alanlarda olmalı.
3. **Sınır kısıtı (①):** önce motorsuz küçük bir sınama düzeneği — hatları veriden kurup 1920-07-16'da
   geçerli olanlar için `_sk_bolge` çıktısının geçerliliğini (`is_valid`, `explain_validity`) ölç;
   bozuk hattı adıyla bul. İşlevler modülden kopyalanarak sınanır (modül içe aktarılamaz). Sonra
   düzeltme: hat hat uygula, `make_valid` / `set_precision` ile onarıp yeniden dene, bütün hataları bas.
4. **Merkez istisnası (③):** `_merkez_disi(g)` için tablo sınaması — `D8-KOK-NEDEN-1130.md` EK'teki
   15 anahtar ve günleri: her birinde en az bir nokta merkez kümesine dönmeli; öteki devletlerin
   merkez kümesi değişmemeli. Betikler: `govdesiz_girdi_olc.py`, `govdesiz_ikiz_anahtar_olc.py`.
5. **Tam koşudan önce:** küçük ölçekte bir kez uçtan uca (motor + anlık görüntü + dolgu + `denetle`)
   denenmeden tam inşa başlatılmasın. Tam koşu kabulü: SINIR-KISIT hata 0 · duvar aşan 0 · 8a ≤ 283 ·
   `govdesiz_devlet_olc.py` ile Koşu 39'a göre kayıp devlet 0.

## 6. HAVVA'dan alınacak dosyalar

HAVVA oturumu başka makineye erişemez; dosyaları Emre taşır (USB / ağ paylaşımı). Hiçbiri depoda değil.

**Ⓑ anlık görüntüsü — `C:\atlas-olcum-1128\_dolgu_anlik\` (`_isit` alt dizini HARİÇ), 877 MB
(918.826.129 bayt) [ÖLÇÜLDÜ 30.11 20:40]:**

| Dosya | Bayt | sha256 |
|---|---|---|
| `TAMAM` | 44 | `d1586e2541053c74cef0f9fd31bb3734ac821d40f1f51aa573bc2dde32519a52` |
| `govde.pkl` | 668.465.082 | `33bb63070e17f13905ebf92afa8b97ae7ed8fe01d72466085e0d960401dc8159` |
| `izgara.npy` | 83.520.128 | `51f6b89d0608a09b02094d684f34acdc492655066f23f5eebc8638cbc83c6ebd` |
| `kesit.pkl` | 166.840.781 | `fa02519bb3d0ca209b4c1a310cae0549415aaae6d9f0f943f5ab2c1675ace8ab` |
| `meta.pkl` | 94 | `ac5d85aa12b9ed4409300c5a2dfce2e9687e3dd18bbebc2ad77748149ae9c85a` |

`TAMAM` içeriği: `dolgu-anlik-1` · "11962 aralık · 4290 kesit". Görüntü bu koşunun A gövdelerini
taşır (sınır kısıtı hatası ve merkez kuralı dahil); dolgu düzeltmelerini sınamaya yeter, ①/③
düzeldikten sonra yeniden üretilmelidir. `.pkl` dosyaları Python 3.13.5 + shapely 2.1.2 ile yazıldı;
başka sürümde açılıp açılmadığı ölçülmedi.

**Motor girdisi (git'te yok) — `C:\atlas-olcum-1128\veri-kaynak\`:**

| Dosya | Bayt | sha256 |
|---|---|---|
| `yukseklik\etopo2022_30s_atlas.tif` | 192.260.536 | `4d660c82dcf61c663ccdd24cf453a9dcc7607a39ea814c7a5493ff16a6501121` |
| `yukseklik\etopo2022_30s_dunya.tif` | 626.075.454 | `7bb4779fa7041b70e344a1089c494157089e98e9bcbebba48687e42aa420ed13` |
| `motor_kara.geojson` (koşu ağacında commit'ten farklı) | 11.892.762 | `9f69be87aeae811c9919dbbe8acfcca86d64f60b26a276cc9e0709c890d073fd` |

**Kıyas için, istenirse (özetleri alınmadı):** Koşu 39 ham gövdesi `C:\atlas-kosu39\data\devletler_harita.js`;
bu koşunun A çıktıları `C:\atlas-olcum-1128\data\` (`devletler_harita.js` 411 MB, `donemler.js` 48 MB,
`petek_govde.js` 12 MB) ve `dolgu.js` (178.814.089 bayt); günlükler `C:\atlas-olcum-1128\olcum\`
(`motor.out`, `dolgu.out`, bayrak dosyaları, `bellek.csv`). Önbellek `C:\atlas-onbellek` (12,4 GB) taşınmaz.

Kurulum sürümleri (HAVVA): Python 3.13.5 · numpy 2.5.3 · shapely 2.1.2 (GEOS 3.13.1) · scipy 1.18.1 ·
pyproj 3.8.0 · rasterio 1.5.2 · rtree 1.4.1 · networkx 3.7 · psutil 7.2.2.

## 7. Borç (bu oturumdan kalan)

- `MACBOOK-DENEME-1129.md` Deneme 2 için HAVVA'nın `--kesit 400` çıktısının sha256'sı — **üretilmedi**.
  İstenirse HAVVA'da önbellekten dakikalar içinde üretilir (dolgu çalıştırmak gerekir; izin bekler).
- ① istisnayı atan satır ve bozuk hat — bulunamadı. ④ 1800'deki 3 nokta — açıklanmadı.
- İşçi belleği büyümesinin kaynağı — bulunamadı. Öteki sınırsız yapıların boyu — ölçülmedi.
- 4. kademe peteklerin hangi merkeze devredildiği; kuralın 15 devlet dışındaki etkisi — ölçülmedi.
- HAVVA'da koşan atlas süreci ve kurulu hatırlatıcı yok (eczanenin kendi süreci dışında python
  çalışmıyor) [ÖLÇÜLDÜ 30.11 20:41].
