# Koşu sağlığı analizi — 9 Aralık 2026 (kosu-saglik oturumu, Sonnet 5.5; Opus/Fable ile gözden geçirilmeli)

Dal: `kosu-saglik-1209` (taban 5333161a2 = koşu ağacının gerçekte çalıştırdığı kod; `origin/main`deki dolgu.py eski).

## 1. Ölçüm
- Dolgu çıkış 6: 31 çakışma, hepsi AYNI çift: `afgan-durrani paylasim × kacar bosluk`, 255,3 km², kesit 3121–3160
  arası (1806-07 … 1812-08), Horasan/Herat çevresi (60,7°D 33,4°K). Önceki koşuda 6 çakışma Tikal×Yaxchilan (başka vaka).
- `denetle.py` (koşu ağacında): ihlal yok; yalnız Değişmez 8 ölçülemedi (çıkış 2, beklenen: gövde/site uyuşmuyor).
- Kaynak: işçi günlükleri `_dolgu_anlik/_isit/1208-214630-91205/isci_{1,3}_y31.out` (nihai dolgu.out'ta yok:
  son geçiş 4720 kesidi diskten okudu).

## 2. Kök neden (KOD hatası, veri değil) — kanıtlı
`arac/dolgu.py` `_devlet_hesap` yüz döngüsü: `ic, dis = _poli(G.intersection(c)), _poli(G.difference(c))`.
G = Dürrânî'nin talebi (31 parçalı MultiPolygon, 4,3e-17 derece²'lik kıymık parçalı). GEOS 3.13.1 / shapely 2.1.2,
`G ∩ c` (c = Kaçar talebi) için G'nin TAMAMEN DIŞINDA 0,3046 derece²'lik alan döndürdü (ic − G = ic; ic∩F = c∩F).
Kanıt (G_c.pkl'den, `tani/g_test.py`): `G∩F = 0` iken `ic∩F = 0,1722`; `G.area − ic.area − dis.area = −0,3046`;
`grid_size` ile ve parça parça kesişim = 0 (doğru sonuç). Sonuç: Dürrânî o toprağı "paylaşım" yazdı (Kaçar'la hücre
bölmesi), Kaçar ise kendi özeli olarak "boşluk" yazdı ⇒ çakışma. Aynı sınıf kusur 5333161a2'de yalnız
`_paylas_hucre` kolunda onarılmıştı (Tikal×Yaxchilan); yüz döngüsü açık kalmıştı.
Ek gözlem: koşunun ortak ham çıktısı değişmezdi ama bu hayalet çakışma vermeyen kesitlerde de olabilir (sessiz).
Bu hâlâ ÖLÇÜLMEDİ (bkz. 6).

## 3. Düzeltme (dal kosu-saglik-1209)
- `_yuz_kes(G, c)`: ic + dis = G sınaması (bedelsiz); tutuyorsa sonuç AYNEN, tutmuyorsa yüz parça parça kesilir ve
  yeniden sınanır; onarım `hayalet_*` sayaçlarına girer. Sağlam yüzlerde çıktı bit bit aynı.
- `DOLGU_TUZ_SABIT=<özet>` (varsayılan KAPALI): `_DEVLET_ADLAR` özetini eski değere sabitler; önbellek geçerli kalır.
  Değer: `699e9188b6c710f89254f60cc0e280dfbe23b6379616672bfa90a66fda3a2f1a` (5333161a2'nin hesaplanan özeti).
- Sınav (kesit 3127, 1808-01-01, önbellek kopyası, 255 sn): düzeltmeden önce 1 çakışma 255,3 km²; sonra `[DOLGU ÇAKIŞMA]`
  satırı YOK. Tuz sabitliyken önbellek isabeti çalışıyor (3126 hızlı).

## 4. Performans bulgusu (asıl bedel)
- Dolgu 8-9 Aralık: iki aşamada toplam ≈110 işçi-saat (37,4 + 73,0), duvar saati ≈20 sa. 20'lik dilimler 1600–1900'lerde
  1–1,7 sa. Takas 10,3 GB'ı geçti (8 Aralık 21:03), koşu kesildi.
- ÖLÇÜLEN SEBEP: 5333161a2 `_paylas_hucre`'yi değiştirdi ⇒ `_DEVLET_ADLAR` özeti ⇒ önbellek tuzu ⇒ 3-4 Aralık koşusunun
  bütün dolgu önbelleği geçersiz oldu ⇒ 8 Aralık'ta TAM yeniden hesap. "Küçük düzeltme tam yeniden inşa demek" tuzağı;
  `DOLGU_TUZ_SABIT` bunun için.
- İşçi yenileme ölçütü: macOS'ta RSS sıkıştırılmış/takaslanmış belleği saymıyor; `DOLGU_ISCI_BELLEK_GB=0.01` ile her dilimde
  yenileme geçici çözüm (devam_dolgu.sh). Kalıcı çözüm (öneri, uygulanmadı): `psutil` `memory_full_info().uss` ya da
  macOS `footprint`; ÖLÇÜLMEDİ.
- Kesit başına yeniden hesap ≈250 sn (tek işçi, önbelleksiz).

## 5. Yeniden koşu (öneri; karar Emre'nin)
Tam koşu GEREKMEZ. Motor çıktısı (`_dolgu_anlik`) sağlam. Yalnız hayaletli 31 kesit yeniden hesaplanır:
`DOLGU_TUZ_SABIT=699e…2f1a DOLGU_CAKISMALI_YENIDEN=1`, `py arac/dolgu.py --anlik … --isci 5` + son geçiş.
Tahmin (ölçülmedi): 31 × 250 sn ≈ 2,2 işçi-saat; slice 157/158'de yoğun olduğu için `DOLGU_BLOK=4` ile 5 işçide ≈35–45 dk,
blok 20'de ≈70–80 dk; son geçiş ≈3 dk; RAM ≈1 GB/işçi. HAVVA'da aynı iş mesai dışı; Mac yeterli.

## 6. Açık / ölçülmedi
- Çakışma vermeyen kesitlerde sessiz yüz-hayaleti var mı? (ic+dis=G sınamasını TÜM kesitlerde koşturan bir denetim gerekir:
  önbelleksiz = ≈110 işçi-saat; ucuz yol: sınamayı yalnız yeniden hesapta saymak.) Borç.
- `origin/main`deki dolgu/uret_petek eski; iniş (claude/motor-4-kusur-1130 → main) Emre kararında.
- Antigravity ikinci denetimi: `denetim/KOSU-SAGLIK-ANTIGRAVITY-1209.md`; cevap gelince kıyas.

## 7. KOŞUYA HAZIR (Emre onayı olmadan BAŞLATILMAZ)
**Kapsam:** yalnız 31 çakışmalı kesit (3121–3160, 1806–1812) yeniden hesaplanır; öteki 4689 kesit önbellekten
okunur. Süre: ölçülen 250 sn/kesit × 31 = 2,2 işçi-saat; `--blok 4` + 5 işçi ≈ 35–45 dk, blok 20 ≈ 70–80 dk
(ÖLÇÜLMEDİ, tahmin); son geçiş ≈ 3 dk. RAM ≈ 1 GB/işçi (≤5 GB). Beklenen sonuç: çıkış 0, çakışma 0.
8 Aralık'taki ~110 işçi-saatin sebebi tuz değişimiydi (5333161a2); burada `DOLGU_TUZ_SABIT` bunu önler.

**Ön koşul (Mac):** koşu/yan iş çalışmıyor (`ps`); boş disk ≥ 20 GB (şu an 315 GB); boş RAM ≥ 6 GB;
prizde. HAVVA'da koşu sürüyorsa bu iş HAVVA'ya DEĞİL Mac'e gider (motor dondurma kuralı).

**Adımlar (Emre "başla" derse):**
```bash
O=~/atlas-kosu-mac.noindex
# 1) yedek (APFS klonu, saniyeler, ek disk ~0): geri alma yolu
cp -c $O/agac/data/dolgu.js $O/yedek-dolgu-1209-oncesi.js
cp -c $O/onbellek/motor_onbellek.sqlite $O/onbellek/motor_onbellek.sqlite.yedek-1209
# 2) kod: düzeltilmiş dolgu.py'yi koşu ağacına al ve AGAC-DEGISIKLIKLERI.txt'ye bir satır yaz
git -C ~/Documents/GitHub/osmanli-tarih-atlasi show origin/kosu-saglik-1209:arac/dolgu.py > $O/agac/arac/dolgu.py
# 3) yalnız çakışmalı kesitleri yeniden hesapla + son geçiş (bayraklar.txt yüklenir)
cd $O/agac; while IFS= read -r s; do export "$s"; done < $O/bayraklar.txt
export TMPDIR=$O/tmp PYTHONUNBUFFERED=1 DOLGU_CAKISMALI_YENIDEN=1 \
  DOLGU_TUZ_SABIT=699e9188b6c710f89254f60cc0e280dfbe23b6379616672bfa90a66fda3a2f1a
py -u arac/dolgu.py --anlik $O/_dolgu_anlik --isci 5 --blok 4 > $O/dolgu-1209-duzelt.out 2> $O/dolgu-1209-duzelt.err
```
(`DOLGU_ISCI_BELLEK_GB=0.01` GEREKMEZ; kesitler önbellekten hafif okunur.)
**Geçme ölçütü:** `dolgu.out`ta `ÇAKIŞMA … 0 çift`, `duvar aşan 0`, çıkış 0, `[DOLGU YENİDEN]` tam 31 satır
(işçi günlüklerinde), `[DOLGU ÇAKIŞMA]` satırı yok. Sonra KOSU-YAYIN.md iniş zinciri (ayrı karar).
**Geri alma:** `cp -c $O/yedek-dolgu-1209-oncesi.js $O/agac/data/dolgu.js`; önbellek yedeği `.yedek-1209`;
`dolgu.py`yi `git show 5333161a2:arac/dolgu.py` ile geri koy. Yedekler silinmez.

## 8. Main'e giriş sırası
`kosu-saglik-1209` (abbca9750; yalnız `arac/dolgu.py` + 2 denetim belgesi) → KASA push kapısı. Tabanı 5333161a2:
`origin/main`deki dolgu.py eski olduğu için bu dal main'e DOĞRUDAN birleşmez; önce `claude/motor-4-kusur-1130`
inişi (Emre kararı, bekletiliyor) ya da dolgu.py'nin 5333161a2 + düzeltme hâliyle KASA'da alınması gerekir.
Motor dondurma kuralı: dolgu.py içeren commit HAVVA'da koşu sürerken main'e girmez; Mac'te bu geçiş ayrı.
`DOLGU_TUZ_SABIT` yalnız bu geçişte kullanılır; sonraki normal koşuda KAPALI (yeni tuz = yeni tam inşa, bilerek).

## 9. Ek iyileştirme önerileri (UYGULANMADI; yalnız belge)
1. İşçi yenileme: RSS yerine `psutil` `memory_full_info().uss` ya da macOS `footprint` (RSS sıkıştırılmış belleği saymıyor).
2. Önbellek tuzu: `_DEVLET_ADLAR` içindeki yardımcılar (`_poli`, `_km2`…) değişince devlet ve kesit katmanı birlikte
   düşüyor; katmanlı tuz (kesit katmanı yalnız kesit işlevlerine) tam inşayı küçültür. Çıktı değişimi: yok (yalnız anahtar).
3. Hayalet sınaması (ic+dis=G) tüm kesitlerde "yalnız say" kipinde (kısmi, önbellekli) koşturulabilir: sessiz hayalet borcunu ölçer.
4. Ağır dilimler (1600–1900) için dilim başına yeniden başlatma yerine boyuta göre dinamik dilim (blok 4–8).


## 10. Antigravity ile kıyas ve ORTAK SONUÇ (tahta `~/atlas-mesaj-1209/` 001–008, 9 Aralık 2026 21:12 kapandı)

**Ortak (iki bağımsız ölçüm):** veri hatası yok; kök neden GEOS 3.13.1'in kıymıklı çoklu poligonda `G.intersection(c)`
için G dışında alan döndürmesi (`_devlet_hesap` yüz döngüsü). 31 afgan-durrani × kacar çakışması (255,3 km²) bundan.

**Antigravity'nin eklediği, benim kaçırdığım:**
- Hayaletin 1.653,1 km²'si Dürrânî'nin KENDİ A gövdesine biniyor; `_cakisma_denetle` dolgu×A'ya kör (yalnız dolgu×dolgu).
- İkinci vaka: `badajoz-aftasiler paylasim × A:sevilla-abbadiler`, 1054-01-01…1057-03-10, 1.504,1 km² (benim tamponlu
  ölçümüm 1.197,1 km²); aynı mekanizma (Antigravity izi: kesit 963, err = −1,9066 derece²). Ben bağımsız yeniden üretmedim.
- `_cins` determinizm kusuru (`arac/dolgu.py:775`): `p2` normalize ediliyor ama `_cins(p,…)` normalize edilmemiş halkada
  örnekliyor; başlangıç köşesi kayınca `bosluk ↔ koridor` dönüyor (Batı Roma 7,4 bin km², 433/455). GEOS hayaleti DEĞİL
  (Antigravity 006'daki "ters hayalet" savını 008'de kendisi geri çekti). Antigravity ölçümü; ben doğrulamadım.

**Benim düzelttiğim Antigravity savları (008'de kabul etti):** makine 16 GB (32 değil), takas tepe 10,3 GB, işçi ≤ 5;
paketi "eşdeğer" değil "yakın" (4 kesitte 2/33, 6/71, 24/189, 26/284 anahtar değişiyor, max 103–110 km²); süre
"6–16 saat, ölçülmedi" (3,5–6 değil).

**Sessiz hayalet taraması (benim, `dolgu.js` × `govde.pkl`, 65 sn):** gövdeye binen ≥1 km² yalnız 2 kayıt (yukarıdaki
Afgan ve Badajoz). SINIR: yalnız kayıt başlangıç günü; aralık içi gövde değişimi ve kırpılan koridor ağzına düşen
bindirmesiz hayalet ÖLÇÜLMEDİ.

### Emre'ye iki yol (karar Emre'nin; koşu başlatılmadı)
- **Yol A — dar onarım (~1 saat, tuz sabit):** bu dalın `_yuz_kes` yaması + `DOLGU_TUZ_SABIT`; Afgan kesitleri
  `DOLGU_CAKISMALI_YENIDEN=1` ile, Badajoz 1054–1057 için "aralık yeniden hesapla" bayrağı GEREKLİ ve YAZILMADI
  (çakışma sayacı 0 olduğu için mevcut bayrak onu seçmez). Ardından dolgu×A denetimi. Kısıt: yukarıdaki iki ölçülmemiş sınır.
- **Yol B — tam yeniden dolgu (6–16 saat, ölçülmedi):** Antigravity yerel dalı `agy/motor-dolgu-iyilestirme-1209`
  (taban 225de1a30; 50c17cc77, 220f6b2c6, aecfab96d dolgu.py; b6eb1ce84 motor_onbellek.py; 563c034f1 uret_petek.py;
  origin'de YOK). Ön şartlar: (a) değişen anahtarların sınıflanması, (b) Claude kod incelemesi (YAPILMADI), (c) işçi ≤ 5.
  `motor_onbellek.py`/`uret_petek.py` commitleri A-tuzunu çevirir: yalnız sonraki tam A+B koşusunda.
- **Ortak öneri:** bu koşunun çıktısı için Yol A; kalıcı paket Yol B, inceleme bittikten sonra sonraki koşuda.

### Açık borçlar
1. Badajoz aralık bayrağı yazılmadı (Yol A ön şartı). 2. Antigravity dalı incelenmedi, itilmedi. 3. Aralık içi dolgu×A ve
koridor ağzı hayaleti ölçülmedi. 4. `_cins` normalize düzeltmesi uygulanmadı. 5. Isıl kısma hiç ölçülmedi.
6. Main'e iniş sırası (bölüm 8) Emre kararı bekliyor.


## 11. Yol B uygulandı (dal `kosu-yolb-1209`, commit 7935ffddb; Emre 9 Aralık 2026: "nihai çözümü üretelim, yol b'yi yazalım ve uygulayalım ama koşuyu başlatmayalım")

**Kodda olan (yalnız `arac/dolgu.py`):**
1. Antigravity dolgu paketi aynen (50c17cc77 + 220f6b2c6 + aecfab96d). `motor_onbellek.py` / `uret_petek.py` ALINMADI.
2. `_cins` kanonik halka (bosluk ↔ koridor kararı halka başlangıç köşesine bağlıydı).
3. Yüz sigortası onarımı tutmazsa `_yut` (sessiz kalmaz; kesit önbelleğe yazılmaz).
4. **`DOLGU_GOVDE_KIRP` (varsayılan açık) — post-it #207 (Emre: "iki bölgenin katmanının üstüste binmesi… buna sebep
   olan kodu düzeltelim").** Sebep: dolgu parçası `SADE_TOL` (0,01°) ile sadeleştirilince kenarı A gövdesinin içine
   taşıyor; kabul denetimi 1,5×SADE_TOL içe tamponladığı için bunu hiç saymıyordu. Mac koşusu çıktısında 0001-01-01:
   Şam 6,7 · Hama 8,6 · Beyrut 3,1 km² (roma-imp gövde × roma-imp bosluk). Çare: sadeleştirmeden sonra parça yerel
   A gövdelerinden yeniden kesilir.

**Ölçüm (önbellek KOPYASI üstünde, tek süreç, bu makine):**
| kesit | gövde | süre | çakışma (dolgu×dolgu + dolgu×A) | hayalet | yutulan |
|---|---|---|---|---|---|
| 963 (1054-01-01) | 174 | 22,5 sn | 0 | 0 | 0 |
| 3127 (1808-01-01) | 322 | 212,7 sn (bu dalın önceki dar düzeltmesiyle 254 sn) | 0 | 0 | 0 |

Gövde kırpma, kesit 963: ham dolgu×A binme 2.021,0 km² (210 çift ≥ 1 km²) → 0,0 km²; köşe 26.145 → 28.547 (+%9);
süre 22,2 → 22,6 sn; parça 574 → 573.

**Kod okuması (Antigravity farkı, 842 satır, tamamı okundu) — bulunan DAVRANIŞ değişiklikleri (hata değil, beyan):**
a) `ham_var`: ham talebi boş ama deliği olan devlet artık hesaplanır (yeni parça doğabilir).
b) `yakin`: komşu gövde seçimi kutu ± 2,5·TEMAS (eskiden yalnız kutusu parçanınkine değen) ⇒ ağız eşiğinde fark olabilir.
c) `_poli`: `set_precision(1e-10)` diken temizliği; hayalet onarımı `grid_size=1e-9` (onarılan yüzde köşeler oynar).
d) 0,85·ESIK ön eleme: okumayla eşdeğer (alt yüzler zaten çıktı eşiğinin altında); `cekismeli_km2` sayacı küçülür.
e) `DOLGU_ISCI_BELLEK_GB` 3 → 2,0 ve ölçü RSS yerine `ri_phys_footprint`: işçi 1,7–2,2 GB RSS'te çalışıyordu ⇒
   işçiler sık yeniden başlayabilir. ÖLÇÜLMEDİ; ilk koşuda `DOLGU_ISCI_BELLEK_GB=3` ile başlamak daha güvenli.

**Hız:** 3127'de 254 → 213 sn (1,2×). Antigravity'nin 1,36×–3,42× ölçümleri başka kesitlerde; tam koşu süresi ÖLÇÜLMEDİ.
Önbellek tuzu değişir: devlet/kesit katmanı tamamen yeniden hesaplanır (kapanış katmanı korunur).

**Koşu komutu (BAŞLATILMADI; onay Emre'de):** bölüm 7'deki yedek adımından sonra
`git show origin/kosu-yolb-1209:arac/dolgu.py > $O/agac/arac/dolgu.py`, sonra
`DOLGU_ISCI_BELLEK_GB=3 py -u arac/dolgu.py --anlik $O/_dolgu_anlik --isci 5 --blok 4` (`DOLGU_TUZ_SABIT` YOK).

**Öteki post-it'ler:** #206 — Mac koşusu çıktısında o kutuda tek katman (A:karakene 540 km²), binme yok; yayındaki
(eski koşu) görüntünün kaynağı ölçülmedi. #186, #175 petek motoru (`uret_petek.py`, dondurulmuş) ve başka oturumların
notu; #210 veri (sahipsiz yerleşim). Dokunulmadı.

**Açık borçlar:** (1) Yol B eski↔yeni fark sınıflaması yapılmadı (a–c'nin anahtar bazında etkisi). (2) Gövde kırpma tek
kesitte ölçüldü; dolgu.js toplam boyut etkisi tahmin (+%9 köşe). (3) Kırpma sonrası dolgu–gövde arasında ince boyasız
şerit kalıyor mu ölçülmedi. (4) İşçi bellek eşiği (e). (5) Aralık içi dolgu×A ve koridor ağzı hayaleti ölçülmedi.
(6) Dal main'e doğrudan birleşmez (bölüm 8).


## 12. Eski ↔ yeni fark sınıflaması (9 Aralık 2026 gece; 11 kesit: 100, 429, 454, 800, 963, 1600, 2200, 2800, 3127, 3600, 4300)

Yöntem: eski kod (5333161a2, önbellek kopyasından) × `kosu-yolb-1209` (`DOLGU_GOVDE_KIRP=0`); anahtar = kesit × (devlet, cins);
ölçü = simetrik fark km². Betikler scratchpad `sinif/` (dok.py, kiyas.py, neden.py); koşu klasörüne yazılmadı.

| sınıf | anahtar | km² |
|---|---|---|
| tam eşit | 1.730 | 0 |
| kenar farkı (≤ 1 km² ya da ≤ %0,2) | 280 | 3.528 |
| cins değişimi, devlet toplamı aynı | 2 | 1.771 |
| yalnız yeni tarafta | 1 | 346 (transvaal bosluk 1867; `ham_var` delik değişikliğiyle uyumlu, doğrulanmadı) |
| GERÇEK FARK | 36 | 87.605 |

Çakışma (dolgu×dolgu + dolgu×A) ve yutulan hata 11 kesitin hepsinde 0.

**Gerçek farkların kaynağı (ölçüldü):**
- `_cins` kanonik halka düzeltmesi (benim eklediğim) GERİ ALININCA 1600/2200/3600 kesitlerinde gerçek fark 12 anahtara /
  28.969 km²'ye iniyor; abd +23.098 (1867), kanem-tubu +17.020 (1380), orta-avustralya −5.993, guney-konu 1380 −5.852
  kayboluyor ⇒ bunlar `_cins` düzeltmesinin bosluk ↔ koridor kararını çevirmesinden.
- Geri alındıktan SONRA kalanlar Antigravity paketinden: sibir-hanligi −11.125 (1568, 62,60°D 56,14°K), peru +7.865
  (1867), guney-konu-kanal-halklari −5.850 (1568), portekiz-mozambik −3.765 (1568). `neden.py`: dördü de TEK BİR bosluk
  parçasının TAMAMI (bir tarafta var, öbüründe hiç yok). Yani fark kenar değil, parça bütünüyle doğuyor/düşüyor.
  Hangi adımın düşürdüğü (koridor sayılıp kırpılma mı, başka eleme mi) İZLENMEDİ.

**Hüküm:** Yol B kodu çakışma üretmiyor ama "eşdeğer" de değil: binlerce km²'lik parçalar eski ve yeni kod arasında
var/yok oluyor ve hangisinin doğru olduğu bilinmiyor. Koridor kuralının eşiği (derinlik > ağız) sayısal gürültüye
duyarlı; eski çıktı da bu yüzden keyfî olabilir. **Bu izlenmeden tam koşu ÖNERİLMEZ.**

**Sıradaki iş (yapılmadı):** sibir-hanligi 1568 (11.125 km²) ve peru 1867 (7.865 km²) parçalarını eski ve yeni kodda
adım adım izle (ağız uzunluğu, derinlik, cins, kırpma sonrası alan); hangi tarafın kurala uygun olduğunu belirle;
`_cins` düzeltmesini tut/çıkar kararını aynı ölçümle ver. Yol A (dal `kosu-saglik-1209`) bu farklardan etkilenmez.

## 13. Koşu hazırlığı (10 Aralık 2026, MacAir)

- **87.605 km² farkın kök nedeni:** `_cins` derinliği halkada 25 örnekle ölçülüyor, örnekler halkanın başlangıç köşesinden sayılıyordu. Aynı parça, aynı ağız: sibir-hanligi 1568 ağız 1,8416 derinlik 1,7876 (eski, bosluk) / 1,8527 (yeni, koridor); peru 1867 ağız 0,9554 derinlik 0,9629 / 0,9272. Antigravity paketi kaynak değil. Düzeltme 7d23fa704: derinlik bütün köşelerden.
- 11 kesit, düzeltme öncesi × sonrası: 2.043 anahtar eşit, 5 anahtar değişti (abd 1867 −23.074, kanem-tubu 1380 −17.019, peru 1867 −7.865, yemen-zeydi 1867 −4.771, mapuche 1735 −403 km²; hepsi koridor yönünde). Çakışma 0, yutulan 0.
- Eski koşu çıktısı × son kod (GOVDE_KIRP=1): 625 tam eşit, 1.109 kenar farkı (42.428 km², gövde kırpması), 312 anahtar 60.091 km² fark (ayrıştırılmadı: kırpma + koridor kararları).
- **Koşu dalı `kosu-hazirlik-1210`:** motor dalı 225de1a30 + origin/main 69df9a8fb birleşimi (çakışma 2: BORC-DEFTERI union, olaylar_sehir_ilk.js main sürümü) + dolgu.py 7d23fa704. Motor tuz dosyaları koşu-1208 ağacıyla bayt bayt aynı.
- Girdi kıyası (koşu-1208 ağacı × origin/main): 129 yerleşim dosyası aynı; devletler.js motor alanlarında 2 fark (hanse-birligi t 1669-01-01→07-01, mainz-elektorlugu t 1803-01-01→02-25). `yerlesimler_p77_kafkas.js` main'de var, GIRDI_DOSYALARI'nda yok (koşuya girmez; ayrı iş).
- **Koşu klasörü `~/atlas-kosu-1210.noindex/`** (yeni; eski `atlas-kosu-mac.noindex` aynen duruyor): agac = 1cc7975b5, DEM bağları, önbellek kopyası 6,9 GB, kosu_bas.sh (yalnız yol ve --isci 8→5 değişti), TMPDIR koşu klasöründe. Ön uçuş: yerleşim 5650, devlet 2315, sözdizimi tamam. `denetle.py` KOŞTURULMADI (veri main ile aynı; iniş kapısında koşar).
- Komut: `caffeinate -dims zsh ~/atlas-kosu-1210.noindex/kosu_bas.sh`. Süre tahmini (ölçülmedi): motor ~2,5 sa (koşu-1208: 2 sa 24 dk, önbellekli) + dolgu 8-14 sa (11 kesitte yeni kod eskiden 2-4 kat hızlı; eski tam dolgu ~21 sa).
- Açık: işçi bellek eşiği 2,0 GB yeni ölçümle (ri_phys_footprint) tam koşuda sınanmadı; dolgu.js > 100 MiB (iniş kodla/delta ile); Antigravity motor_onbellek/uret_petek commitleri alınmadı (tuz değiştirir).
