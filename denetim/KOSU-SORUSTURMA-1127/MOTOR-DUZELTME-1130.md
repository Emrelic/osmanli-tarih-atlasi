# Motorun dört kusuru + bellek — düzeltme ve sınama (30.11.2026, MacBook Air M5)

Dal: `claude/motor-4-kusur-1130` (taban `origin/motor-b-dolgu-yerel-1127` 72a361792; yalnız yerel commit).
Ortam: macOS · Python 3.13.5 · shapely 2.1.2 / GEOS 3.13.1 · numpy 2.5.3 (HAVVA ile aynı sürümler).
Sınama betikleri: `duzeltme-1130/` (hepsi motor koşturmadan; işlevler dosyadan `ast` ile çıkarılır,
eski kod `origin/motor-b-dolgu-yerel-1127`den alınır ⇒ aynı betik iki yönde koşar).
Etiketler: [ÖLÇÜLDÜ] bu Mac'te ölçüldü · [KOD] koddan okundu · [TAHMİN] ölçülmedi.

| # | Kusur | Commit | Sınama sonucu (ESKİ → YENİ) |
|---|---|---|---|
| 1 | SINIR-KISIT hatası gövdeyi kısıtsız bırakıyor | 0cb4eed60 | Avusturya 1920-07-16, bozuk geometri vekili: 91.826 km² (hiç kesilmedi, hata 1) → 73.822 km² (onarıldı, arızasızla aynı) |
| 2 | Dolgu duvarı aşıyor | a0f7fb503 | kıvrımlı duvar: 76,9 km² → 0 · rastgele 20 tohum: 305,7 km² → 0 |
| 3 | Merkezsiz devlet gövdesiz | 672e929a8 | 15 devletin 13'ü merkezsiz → merkezli (kalan 2 kusur değil, aşağıda) |
| 4 | Dolgu çift başına paylaşım | a0f7fb503 | üçlü çekişme 6 çift-türü çakışma → 0 · duvar yüzünden boş 10.252 km² → 0 · delik talebi çakışması 31.988 km² → 0 · rastgele 22.558 km² → 0 |
| 5 | Bellek | 230507460 | çıktıyı değiştirmeyen üç önlem; **ölçülmedi** (DEM yok, aşağıda) |

## 1 — SINIR-KISIT hatası (`uret_petek.py`)

- Teşhis [KOD + ÖLÇÜLDÜ]: hata koordinatı (-29,02 / -18,66) derece değil hattın km uzayı; km uzayındaki
  tek ikili işlem `_sk_degiyor` (parça × değme bandı). Avusturya'nın iniş adayındaki gövdesiyle (hata
  olunca gövde değişmeden çıktığı için kısıtın girdisi, yuvarlanmış) gövdeye özgü adımlar hatasız geçti
  ⇒ düşen adım büyük olasılıkla iki tarafın ORTAK çağırdığı `_sk_pay` içindeki `_sk_degiyor` [TAHMİN];
  bu, Çekoslovakya'nın da aynı günlerde kısıtsız kalmasını açıklıyor.
- Ek ölçüm (HAVVA devir notu §5.3 önerisi, `SK_GECERLILIK=1 sk_dene.py`) [ÖLÇÜLDÜ]: 1920-07-16,
  07-28, 10-10 ve 1921-07-26'da geçerli BÜTÜN hatların bölge, koridor (derece ve km), kuyruk, ortak ve
  değme geometrileri geçerli (geçersiz 0) ⇒ bozuk girdi hattan değil, peteklerden/gövdeden geliyor;
  şüphe `_sk_pay` içindeki petek birleşimi `U ∩ T` ve onun km'ye çevrilmiş parçalarına daralır.
- **Bulunamadı:** hatayı atan hat ve parça — `_sk_pay` dönem peteklerini (`petek_epok`) ister, onlar
  yalnız motor koşusunda var. "Denenmedi" değil: gövde adımları denendi, hata üretmedi.
- Düzeltme: her ikili işlem `_sk_onarli` (düz → `make_valid` → 1e-7 ızgarada OverlayNG); kısıt hat hat
  (pay düşerse o hat iki tarafta da bırakılır ⇒ binme yok; gövde adımı düşerse komşunun eklediği pay yine
  kesilir); bütün hatalar `_SK_HATA`da adıyla (devlet · gün · hat · adım); süreç işçilerinin sayaçları
  toplanır; koşu sonunda **hata > 0 ⇒ çıkış kodu 5** (çıktılar yazılır, iniş zinciri durur).
- Sınama `sk_dene.py` [ÖLÇÜLDÜ]: arıza yok ESKİ = YENİ (73.822 / 73.660 km²) · geçici arıza (hattın km
  parçasına kendini kesen halka; GEOS aynı "side location conflict"i verdi) ESKİ 91.826 km² hata 1 →
  YENİ 73.822 km² hata 0 onarım 1 · kalıcı arıza ESKİ 91.826 → YENİ 75.958 (yalnız o hat) + hata adıyla.
- Sınanmadı: `_sk_pay`ın gerçek petekle yolu; işçi sayaç toplama yolu.

## 3 — Merkez kuralı istisnası (`uret_petek.py`, Emre 30.11 seçenek b)

- Kural: devletin o gün sahnedeki noktalarının hiçbiri merkez değilse en yüksek kademeli (en küçük `k`;
  k0 en alt) noktası merkez sayılır. **Eşitlikte o kademedeki bütün noktalar merkez sayılır** (tek seçim
  indekse bağlı keyfî karar olurdu ve öteki noktaların peteği en yakın sahne merkezine — çoğu zaman
  başka devlete — giderdi). Sahiplik `devir_kumesi`nin merkez dışı kısmı hariç tutularak doğrudan
  okunur (`_gun_sahipleri` özyineleme yapardı). `MOTOR_MERKEZ_ISTISNA=0` eski kural. Eşitlik kuralı Emre'ye
  soruluyor: `MOTOR_MERKEZ_ESIT=tek` yalnız girdi sırasındaki ilk noktayı merkez sayar (sınandı: Taceddin
  → yalnız Niksar, Ürdün → yalnız Amman); varsayılan `hepsi`.
- Sınama `merkez_dene.py` [ÖLÇÜLDÜ, gerçek girdi, sahne dışı yaklaşık = kur/bit]: 13 devlet ESKİ'de
  merkezsiz, YENİ'de merkezli (Ceneviz → Taşoz; Taceddin → Niksar, Terme, Çarşamba; Karadağ → Cetinje;
  Ürdün → Amman, Kerak; Yemen → Kevkebân …). Hacıemir 1400: o gün Osmanlı'ya tâbi (`v`) ⇒ sahibi
  OSMANLI, kusur değil (1406'da istisna çalışıyor). İdrisi 1920: Ebha k3 zaten merkez ⇒ 28.11
  koşusundaki gövdesizliğinin nedeni bu kural DEĞİL (**bulunamadı**). 25 yılda bir 26 günde istisna
  alan devlet 19 (akkoyunlu 1356, aydın, dulkadir 1381, gvalyar 1806, hersek 1481, kefalonya-palatin,
  nogay dahil). Çağrı başına 1,3 ms.
- Sınanmadı: gövde düzeyinde etki (tam koşu ister). İkiz anahtarlar (ceneviz/cenova, yemen/yemen-zeydi)
  veri işi olarak bırakıldı.

## 2 + 4 — Dolgu (`dolgu.py`, KURAL_SURUM dolgu-kural-5)

- Talebim `t = (ham − B) ∪ delik − kendi duvarım` (duvar artık bölmeden ÖNCE). Adayın talebi
  `(ham_j ∪ delik_j) − duvar_j`; aday komşuluğu bölge (ham ∪ delikler) kesişimiyle — simetrik.
  `t` aday kümesine göre YÜZLERE ayrılır; adaylı yüz `_paylas_hucre`: hücre sahibi (sürtünme ızgarası)
  adaylardan biriyse ona, değilse hücre merkezine EN YAKIN aday gövdeye (pencereden bağımsız ⇒ yüzü
  hangi aday hesaplarsa hesaplasın aynı karar; köşeler `x0 + i·adım` ⇒ ortak kenar bit bit aynı).
- Sadeleştirmeden sonra duvar yeniden çıkarılır (aşımın kod nedeni buydu).
- Kesit sonu `_cakisma_denetle`: iki parçanın ortak alanı ≥ 1 km² ve 1,5×SADE_TOL içe tamponla da
  kalıyorsa adıyla basılır; `rapor`la taşınır (önbellekten gelen kesitte de sayılır). `--anlik` yolu
  kabul dışında (duvar aşımı > 0 ya da çakışma > 0) **çıkış kodu 6**; süreç içi Ⓑ'de motor çıkış 6.
- Delik talebinin engeli artık deliğin kendisine değen gövdeler (aynı alan); ESIK altı gövde talepten
  çıkarılır. Talep yüzlere bölününce koridor kuralının "ağız"ı yalnız talebin DIŞ sınırında aranır
  (iç kesim çizgisi ağız değil; çekişmesiz talepte eskisiyle aynı). **Sonuç değişikliği:** çekişmeli
  bölgelerde bazı parçalar eskiden kesim çizgileri yüzünden "boşluk" sayılıp kırpılmıyordu; şimdi
  talebin kendi biçimine göre sınıflanıyor (S1'de a'nın dolgusu 40.813 → 26.151 km²).
- Anahtar: + adayların deliklerine değen gövdeler, adayların duvar ve delik-engel özeti.
- Yan düzeltme: talepsiz kesitte `_yol_devlet` `[]` döndürüyordu (çağıran ikili açıyor ⇒ ValueError).
- "butun" yolu değişmedi; artık devlet yoluyla aynı sonucu VERMEZ (eşitlik sınavının karşı tarafı olamaz).
- Sınama [ÖLÇÜLDÜ]: `dolgu_senaryo.py` (S1–S4), `dolgu_rastgele_sik.py` (20 tohum), `dolgu_onb.py`
  (soğuk = sıcak ayrı süreç = önbelleksiz bayt bayt aynı; uzak gövde eklenince komşu devletler
  ezberden gelir, sonuç aynı).
- **Sınanmadı:** gerçek veri (`_dolgu_anlik` 877 MB, USB bekleniyor) — LAB ölçütüyle 1453 ve 1914 kesitleri;
  hız (yüz bölme + en yakın gövde ağacı eskisinden pahalı olabilir) ve işçi belleği.

## 5 — Bellek ve işlemci

Önce [ÖLÇÜLDÜ, HAVVA, 28.11 koşusu]: motor duvar 20 sa 44 dk · ortalama 0,69 çekirdek · özel bellek tepe
30,1 GB (seyreltme, 21:16) · çalışma kümesi tepe 16,2 GB · aşamalar: gövde 2,8–23,9 GB, dönemler
23,7–24,8 GB, Ⓑ anlık görüntü 28,7–29,8 GB. `_VARLIK_ONBELLEK` 965 dönem / 4.420.013 geometri (~15,5 GB).
Ⓑ dolgu 28 sa 15 dk (4→6→8 işçi), işçi başına özel 1,5 → 3,3 GB.

Yapılan (çıktıyı değiştirmez):
1. `_hucre_tekille` — dönem hücreleri WKB özetiyle tekilleşir; sayaç koşu sonunda basılır.
2. `_varlik_bosalt` — dönem önbelleği + `_ONB_OZ` seyreltmeden önce (çok bantta Ⓑ'den önce) boşaltılır;
   tepenin ölçüldüğü iki aşama (seyreltme, anlık görüntü) artık bu ~15,5 GB'ı taşımaz.
3. `_VARLIK_DEVIR` hiç okunmuyordu ⇒ saklanmıyor.
4. Dolgu: `_DELIK_ONB` 2.400'lük LRU; çift ezberi tavanı `DOLGU_CIFT_ONB` ile ayarlanır.

Sonra: **ÖLÇÜLMEDİ.** Motorun gövde aşaması DEM ister. Düzeltme (Mac kurulumu oturumu, 30.11): iki
`etopo2022_30s_*.tif` ana klasörde VAR (sha256 kayıtla birebir), yalnız worktree'lerde yok (gitignored);
ölçüm koşusu teknik olarak mümkün ama saatler sürer ve bu turda başlatılmadı. HAVVA koşu ağacındaki
`motor_kara.geojson` ve `_dolgu_anlik` gelmedi. venv'de pyproj, rtree, networkx, pillow kurulu değil
(motorun bunlara ihtiyacı sınanmadı).
Beklenti [TAHMİN]: seyreltme/anlık tepesi 30,1 → ~14–15 GB; gövde aşaması tepesi tekilleşme oranına bağlı
(oran koşu sonunda basılacak). 16 GB'lık Mac'te güvenli sınır için bu yeterli olmayabilir — ölçmeden
söyleyemem. Sıradaki büyük kalem: halka havuzu (`DEV_HALKA`/`OSM_HALKA` hem liste hem tam JSON metni
anahtar, ~6 GB [HESAP, kusur tablosu satır 30]); metin tek kopya tutulursa ~4–5 GB [TAHMİN] — çok
tüketicili (seyreltme, yazıcılar, dolgu `_coz`), bu turda yapılmadı.

## Tam koşu için gerekenler (Emre'nin açık sözü olmadan BAŞLATILMAZ)

1. DEM: iki tif ana klasörün `veri-kaynak/yukseklik/`inde var → koşu ağacına kopyalanır (indirme gerekmez;
   `yukseklik_indir.py` Mac'te başarısız oldu ve KAYNAK.md'yi ezer). sha256 [ÖLÇÜLDÜ 30.11, HAVVA devir
   notuyla]: `atlas.tif` 4d660c82…1121 ve `dunya.tif` 7bb4779f…ed13 BİREBİR. `motor_kara.geojson`: ana
   klasördeki (= be618bf23 = bu dal) 633774d6…a15 koşu ağacınınkinden FARKLI; koşu ağacının sürümü
   (9f69be87…73fd, 11.892.762 bayt) `origin/inis/olcum-1128`de commit'li ve özeti birebir ⇒ USB gerekmez,
   `git show origin/inis/olcum-1128:veri-kaynak/motor_kara.geojson` ile alınır.
   Betiklerde `~/atlas-venv/bin/python` tam yolu (uygulamanın PATH'inde `py` yok olabilir).
2. Girdi tabanı kararı: dal `motor-b-dolgu-yerel-1127` tabanlı; verinin `main`in hangi hâlinden alınacağı
   (28.11 koşusu `be618bf23`) koordinatörün kararı. Motor tuzu değişti ⇒ önbellek boş başlar (tam inşa).
3. Bayraklar: `olcum_kos.py` BAYRAK kümesi (28.11 ile aynı) — yeni düğmeler varsayılan açık:
   `MOTOR_MERKEZ_ISTISNA` (1). Nöbetçi/mesai betikleri Windows'a özgü; Mac'te `caffeinate -i` + basit
   bellek kaydı (`~/atlas-deneme/deneme1.py` deseni) gerekir.
4. Kabul: motor çıkışı 0 (5 = SINIR-KISIT hatası, 6 = Ⓑ kabul dışı); dolgu `--anlik` çıkışı 0 (6 = kabul dışı).
5. Süre/bellek [TAHMİN, ölçülmedi]: motor tek iş parçacığında HAVVA'da 20 sa 44 dk; M5 tek çekirdekte
   2–2,5 kat hızlı varsayımıyla 8–14 sa (fansız kasada ısınma yavaşlatabilir). Ⓑ dolgu HAVVA'da 28 sa
   (4–8 işçi); Mac'te 4–6 işçi ile 10–20 sa; işçi başına 2–3,5 GB ⇒ 16 GB'ta en çok 4 işçi güvenli.
   Önce kısa ölçüm önerim: `_dolgu_anlik` ile 400 kesitlik dolgu denemesi (eski/yeni kod, LAB ölçütü +
   süre + işçi belleği) — tam koşudan önce yeni paylaşımın hızını gösterir.

## Ek — 30.11 gece: Mac eksikleri ve bellek ölçümü (koordinatörün ikinci işi)

**Mac eksikleri [ÖLÇÜLDÜ 30.11, bu Mac]:** Python 3.13.5 · numpy 2.5.3 · shapely 2.1.2 · scipy 1.18.1 ·
rasterio 1.5.2 · psutil 7.2.2 (HAVVA sürümleriyle aynı). `pyproj`, `rtree`, `networkx`, `PIL` YOK — ama motor
zincirinde (`uret_petek.py`, `dolgu.py`, `girdi.py`, `motor_onbellek.py`, `renkler.py`, `gun.py`, `kodla.py`,
`paketle.py`, `denetle.py`) hiçbiri içe aktarılmıyor [KOD, grep]; `PIL` yalnız açılış görseli araçlarında
(`acilis_*.py`, `kutu_serit.py`). ⇒ Koşu için kurulum GEREKMEZ. PATH: `~/.zprofile` yok, satır `~/.zshrc`
3. satırda (`$HOME/.local/bin`) — terminalde `py` çalışıyor. Bellek 16 GB, 10 çekirdek, boş disk 373 GB.
DEM iki tif bu worktree'ye sembolik bağla bağlandı (kopya değil; `.gitignore`da). `_dolgu_anlik` hâlâ yok.

**Bellek ölçüm koşusu YAPILAMADI:** gövde aşamasına kadar kısmi ölçüm koşusu (bayraklar 28.11 ile aynı +
`MOTOR_PARALEL_ISCI=1`, önbellek/devam `~/atlas-olcum-mac/`, gövde aşamasında elle durdurulacaktı) otomatik izin
denetçisince reddedildi (koşu yasağı). Etrafından dolaşılmadı; Emre'nin açık sözü gerekir. Hazırlık:
nabız satırına bellek eklendi (`_nabiz_bellek`: rss · dönem sayısı · tekilleştirmede yeni / atılan hücre ve
WKB baytı) ⇒ ölçüm koşusu 2 dk'da bir satırla tekilleştirme oranını koşu ORTASINDA gösterir. Yalnız okur.

**Bellek tepesi — koddan hesap [KOD + HAVVA ölçümleri, TAHMİN]:**
- 30,1 GB tepe seyreltme + anlık görüntüdeydi; o an dönem önbelleği (~15,5 GB) hâlâ bellekteydi.
  `_varlik_bosalt` tek bantta (28.11 bayrakları: `MOTOR_UFUK_BANT=40` tek bant) seyreltmeden önce boşaltır ⇒
  bu aşamanın tepesi ≈ 30,1 − 15,5 ≈ 14,6 GB [TAHMİN].
- Gövde aşaması sonu 23,9 GB: dönem önbelleği 965 dönem · 4,42 M geometri; HAVVA ölçümü "bir kırılmada birkaç
  petek değiştiği hâlde ~%84'ü yeniden kuruluyor". Tekilleştirme bu yeniden kurulanların içerikçe aynı olanlarını
  atar. Oran ölçülmedi; %84'ün tamamı aynıysa önbellek ~15,5 → ~2,5 GB, tepe ≈ 11 GB [TAHMİN]. Oran düşük
  çıkarsa 16 GB'a sığmaz ve sıradaki kalem (dönem = taban + değişen hücreler WKB olarak) gerekir.
- **Öteki CPU kalemi (kod değişikliği gerekmez):** A/B ölçüm Dijkstra'ları (kusur 17, 3 dk 52 sn) yalnız ekrana
  basılıyor [KOD: `_kvsahip0`/`_kvsahipN` yalnız `print` ve `_ab_parca`/`_abn_parca` sayaçlarında okunuyor,
  `_kv_dijkstra` yerel dizilerle çalışıyor] ⇒ koşuda `MOTOR_EGIM_AB_KAPALI=1 MOTOR_NEHIR_AB_KAPALI=1` verilir;
  çıktı aynı kalır [KOD], iki ızgara boyu dizi bellekten de düşer.

**Ölçüm koşusu önerim (Emre onaylarsa):** yukarıdaki bayraklarla motoru başlat, gövde aşamasında ~300 dönem
birikince (HAVVA'da ~3–4 sa; Mac'te daha kısa olabilir) durdur. Okunacak: nabız satırındaki yeni/atılan oranı +
rss eğimi (HAVVA: dönem başına 8 → 15,8 MB). Oran yüksekse tam koşu 16 GB'ta güvenli; düşükse WKB saklama
yapılır ve aynı ölçüm tekrarlanır. Yazdığı tek şey `~/atlas-olcum-mac/` (önbellek, devam, günlük); `data/`ya
dokunmadan durdurulur.

## Ek — 01–02.12: bellek ölçüm koşusu sonucu [ÖLÇÜLDÜ, bu Mac, worktree f0838cf43]

Emre "Evet, başlat" dedi (01.12). Bayraklar yukarıdaki gibi (28.11 + `MOTOR_PARALEL_ISCI=1` +
`MOTOR_EGIM_AB_KAPALI=1 MOTOR_NEHIR_AB_KAPALI=1`). Başlangıç 01.12 11:51; 306 dönemde (gövde aşaması, devlet
433/2274 `bulgar-carligi`) 02.12 00:08'de süreç elle durduruldu (`kill`, yalnız kendi PID'im). Günlük:
`~/atlas-olcum-mac/motor.out` (128 nabız satırı) ve `olcum_izle.log` (5 dk'da bir `ps` rss).

**Tekilleştirme oranı:** 306 dönemde hücre **yeni 23.386 / kopya atılan 1.656.080** ⇒ kurulan hücrelerin
**%98,6'sı** içerikçe öncekinin aynısı çıktı ve atıldı. WKB olarak saklanan 0,40 GB, atılan 1,15 GB.
(HAVVA'nın "%84 yeniden kuruluyor" ölçümüyle uyumlu; yeniden kurulanın neredeyse tamamı aynı.)

**rss (tek süreç, `ps`):** dönem 20 → 2,69 GB · 77 → 3,79 · 131 → 5,58 · 210 → 3,82 · 306 → 3,04 GB.
Nabız satırlarındaki tepe **5,39 GB**, `ps` örneklerindeki tepe 5,58 GB (dönem 131). Dönemle birlikte sürekli
artış YOK; inip çıkıyor (GC/ayırıcı dalgası). Kaba eğim (20 → 306) ≈ 1–2 MB/dönem; HAVVA 28.11: **8 → 15,8
MB/dönem**. ⇒ Dönem önbelleği sorunu (kusur 29) bu ölçümle **giderilmiş görünüyor**; WKB saklama kalemi
şimdilik GEREKMİYOR.

**Ölçülmedi:** dönem 306'dan 965'e kadarki kısım · seyreltme + anlık görüntü aşaması (eski 30,1 GB tepe burada) ·
dolgu süreçleri (`DOLGU_AYRI_SUREC`) · tam koşunun toplam süresi. Gövde aşamasında 306 dönemde 3 GB, eğim düz
ise 965 dönemde de birkaç GB beklenir [TAHMİN]; seyreltme tepesi için yukarıdaki ≈14,6 GB tahmini
dönem önbelleğinin boşaltılmasına dayanıyordu, artık önbellek zaten küçük olduğundan daha düşük olmalı [TAHMİN].

**Mac bulgusu — kapak kapanınca koşu durur [ÖLÇÜLDÜ, `pmset -g log`]:** 01.12 15:49:52 "Clamshell Sleep" (pilde,
%70) ⇒ Mac uyudu; 21:09 / 22:31 kapak açılınca uyandı. Arada nabız yok, koşu ~6,5 saat durdu (veri bozulmadı,
kaldığı yerden sürdü). `caffeinate -i` yalnız boşta uyumayı önler, **kapak kapanmasını önlemez**. Tam koşu için:
Mac **prize takılı** + kapak açık (ya da harici ekran) + `caffeinate -dims`. Dönem hızı (uyanık sürede): ~306 dönem /
~5,5 sa.

**🔴 DÜZELTME (02.12) — bu ölçüm gerçek koşuyu TEMSİL ETMİYOR:** ölçüm koşusu yalnız DEVIR §1'deki "önemli"
bayraklarla başlatıldı. 28.11 koşusunun tam listesi (INIS-ADIMLARI-1130 §6, 25 bayrak) ile kıyasla şu 10 bayrak EKSİKTİ
(koddaki varsayılanları KAPALI [KOD, `os.environ.get(...) == "1"`]): `MOTOR_YURUYUS` · `MOTOR_YAKA_KILIDI` ·
`MOTOR_KISTAK_KOPRU` · `MOTOR_KOMSU_KUR_BOL` · `MOTOR_KUR_DEVIR` · `MOTOR_KUSATMA_BILESEN` · `MOTOR_TOHUM_YAKA` ·
`MOTOR_ENKLAV_KIRP_KM=10` · `MOTOR_COL_GIRINTI_KAPALI` · `MOTOR_DEVAM` (+ `MOTOR_EZBER_TAVAN_PUAN=2000`). KUR_DEVIR
tek başına günlük devir kümesini 4 → 1.703 yerleşime çıkarır (KOSU-YAYIN) ⇒ dönem başına değişen hücre ve
tekilleştirme oranı farklı olabilir. ⇒ "%98,6 / 3 GB" yalnız eksik bayraklı koşu için geçerlidir; gerçek koşunun
bellek eğrisi ÖLÇÜLMEDİ. Ders: bayrak listesi "önemlileri" özetinden değil koşunun kendi bayrak dosyasından alınır.
Gerçek koşu başlatıcısı tam listeyle hazırlandı ve bayrakları koşu klasörüne `bayraklar.txt` olarak yazar.

**02.12 eklenenler (çıktıyı değiştirmez):** ① nabıza macOS `phys_footprint` ve ömür boyu tepesi
(`proc_pid_rusage` v4; `footprint` aracıyla birebir sınandı: 1510 / 1510 MB) — rss sıkıştırılmış sayfayı saymaz,
HAVVA'nın "özel bellek" rakamına yakın olan budur. ② her yeni dönemde `🔏 dönem-öz #n <gün> bant <b> <öz16> zincir
<z16>` satırı: hücre başına tabanla-aynı "T" / yok "N" / WKB sha1 ⇒ aynı kodla iki makinede koşulan iki koşu gün gün
kıyaslanır (28.11 HAVVA koşusunda bu satır YOK ⇒ kıyas ancak aynı kodla bir HAVVA koşusuyla olur). Sınav: aynı içerik
aynı öz, farklı içerik farklı öz, tekilleştirme sayacı değişmedi (`donemoz_sina.py`, motorsuz).

**Yan etki [ÖLÇÜLDÜ]:** koşu ön aşamada worktree'deki iki izlenen dosyayı yeniden yazdı:
`data/bolgeler.js` (2 satır) ve `veri-kaynak/motor_kara.geojson` (1 satır); ayrıca `.petek.kilit` (ölü PID 30235)
kaldı. Üçü de commit'lenmedi, dala girmedi. Yukarıdaki "`data/`ya dokunmadan" cümlesi yanlıştı.

**02.12 akşam — HAVVA'nın yeni dolgu ölçümüyle kıyas** (HAVVA belgesi `origin/motor-b-dolgu-yerel-1127` 073a125c9,
`DOLGU-YENI-OLCUM-1202.md`; ölçen: bu oturum, Mac, yalnız git okuması — koşuya dokunulmadı):
- HAVVA'nın sınadığı `dolgu.py` (sha256 15678c53…ac4e) = **a9a6475de'nin CRLF (Windows) hâli** [ÖLÇÜLDÜ: LF 29bd1ee4…,
  CRLF 15678c53…]. Koşu ağacı 6c4647eb7 (CRLF özeti 2bb0d857…, LF e9118ca2…) bunun **üstüne biner**, iki commit fazlası:
  d02e7f8d4 — yalnız sayaç (`_paylas_hucre`de yüz başına iki dizi toplamı, rapor satırı; çıktıya girmez) ·
  6c4647eb7 — ısıtma işçisi bellek sınırında yenilenir (30 kesitte tek süreç ile zorunlu yenilemeli 2 işçi bit bit aynı).
  ⇒ Beklenti: koşu ağacının dolgu çıktısı HAVVA'nınkiyle aynı; hız farkı sayaç maliyeti kadar (ölçülmedi, ihmal edilir sanılıyor).
- **BORÇ:** Mac'te eşleşme sınavı koşu bitene kadar YAPILMAYACAK (CPU yarışır). Koşudan sonra:
  `py -B arac/dolgu.py --anlik ~/atlas-deneme/_dolgu_anlik --cikti <dosya> --kesit 400 --isci 4 --blok 20` (bayraksız,
  boş `MOTOR_ONBELLEK_DIZIN`) ⇒ sha256 **846df2c4…11e4**, 4.773.148 bayt, 4.546 kayıt olmalı. Not: koşunun kendi dolgu
  çıktısı BAŞKA anlık görüntüden (Mac koşusu) gelir, bu özetle kıyaslanamaz.
- HAVVA'nın yavaşlama bulgusu (iş 1,29×, ağır dilimde 1,7–1,8×) koşu ağacına da geçerli: Mac dolgu tahmini 13–21 sa.
  Hız düzeltmesi dolgu aşamasından önce girebilir: `dolgu.py` tuzda değil, `kosu_bas.sh` onu motor bittikten sonra
  diskten yükler ⇒ motor bitmeden koşu ağacına commit'lenirse kullanılır. Koşul: çıktı bit bit aynı (HAVVA'da 400 kesit
  sınavıyla 846df2c4…), commit + `AGAC-DEGISIKLIKLERI.txt` kaydı, motor bitmeden. Sınav HAVVA'da yapılmalı (Mac koşuda).

**02.12 öğle — Mac koşusu bayrakları × HAVVA `bayraklar-motor-1128.log`** (diff: koordinatör; etki değerlendirmesi: bu oturum,
yalnız kod okuması [KOD] — hiçbiri koşturularak sınanmadı):
| Fark | Çıktı | Tuz / önbellek | Kıyaslanabilirlik |
|---|---|---|---|
| `MOTOR_EGIM_AB_KAPALI=1`, `MOTOR_NEHIR_AB_KAPALI=1` (yalnız Mac) | değişmemeli: ikinci Dijkstra yalnız ölçüm satırı üretir, `_kvsahip0`/`_kvsahipN` hiçbir karara girmez (`uret_petek.py` 2178, 2203, 4609–4620: "ÜRETİME KARIŞMAZ") | **TUZA GİRER**: `_ONB_TUZ["ortam"]` `_ONB_ISLETIM` dışındaki bütün `MOTOR_*`ları alır (`uret_petek.py` 682–697) ⇒ Mac ile HAVVA motor önbelleği birbirini okuyamaz | çıktı kıyaslanabilir; önbellek paylaşımı için iki tarafta aynı bayrak gerekir. HAVVA'da A/B ölçüm satırları ("ızgarada sahibi değişen hücre", `_ab_parca`) Mac'te YOK |
| `DOLGU_MIRAS_MODUL`, `DOLGU_MIRAS_TALEP_KAYNAK` (yalnız HAVVA) | değişmez: eski tuzla yazılmış kapanış kayıtlarını, kapanış kodu aynıysa (`_mk == _TALEP_KAYNAK`) okuma izni; değilse kendini kapatır (`dolgu.py` 489–508) | Mac'in dolgu önbelleği boş ⇒ Mac'te anlamsız | etkisiz |
| `DOLGU_IZ_SN=20` (yalnız HAVVA) | değişmez: yalnız `[yavas]` günlük eşiği; varsayılan zaten 20 (`dolgu.py` 915) | — | etkisiz |
| `DOLGU_BLOK=20`, `DOLGU_BOLGE_ONB/DEVLET_ONB/TALEP_ONB` (yalnız Mac) | değişmemeli: işçi dilim boyu ve bellek içi LRU tavanları; son geçiş her kesidi önbellekten okur (işçi/blok değişimi 30 kesitte bit bit sınandı; ONB tavanları için 2396965358 "tuz aynı") | dolgu tuzuna girmez [KOD, 2396965358] | etkisiz |
| `MOTOR_NABIZ_SN=120`, yollar (yalnız Mac) | değişmez | `_ONB_ISLETIM`te ⇒ tuza girmez | etkisiz |
**BORÇ:** (a) A/B bayraklarının çıktıyı değiştirmediği yalnız kod okumasıyla söylendi; ölçmenin yolu aynı commit'le bayraklı/bayraksız
koşu ya da Mac × HAVVA dönem-öz kıyası (HAVVA koşusunda dönem-öz satırı yok). (b) HAVVA'da Mac'le önbellek paylaşacak ya da gün gün
kıyaslanacak bir koşu bu iki bayrakla verilmeli. (c) Mac koşusunda eğim/nehir A/B ölçüm satırları yok — o kabul ölçütleri bu koşudan okunamaz.

## Ek — 03.12: yeniden koşudan önce iyileştirme (koordinatör "önce iyileştir"; ölçen: bu oturum, Mac)
Koşu ağacı da325da33 → **212b09376** (yalnız `arac/dolgu.py`; worktree 7d76370ae). Motor tuzu **d5ddedc668b9 AYNI**
[ÖLÇÜLDÜ: `uret_petek.py` 688–704'ün kopyası, ilk koşunun tuzunu birebir üretiyor] ⇒ gövde önbelleği isabet eder.
- **Hız yaması koşu ağacına girdi** [ÖLÇÜLDÜ]: aynı HAVVA görüntüsü, 400 kesit, 4 işçi, boş önbellek, bayraksız — koşu
  ağacı da325da33 = hız yamalı 050ebfa81 = son 7d76370ae = **c98476e8…8dde, 4.773.399 bayt, 4.547 kayıt** (272 / 263 / 257 sn).
  **ÇELİŞKİ:** HAVVA'nın aynı sınavı 846df2c4…, 4.773.148 bayt, 4.546 kayıt. Fark kod değil (üç sürüm Mac'te aynı), makine:
  Mac shapely 2.1.2 / GEOS 3.13.1 / numpy 2.5.3 / Python 3.13.5; HAVVA sürümleri **ölçülmedi**. Hangi kayıt farklı: ölçülmedi
  (HAVVA çıktısı Mac'te yok).
- **Hata yalıtımı** (DOLGU-HATA-1203): kapanış / devlet / kesit / anlık bağlam (duvar, engel) / `_coz` birleşimi hatası
  adıyla `🔴 [DOLGU HATA]` + sayaç; birim boş sayılır, önbelleğe yazılmaz; dolgu çıkış **7** (dolgu.js eksik, iniş yok).
  Sınav 8/8 [ÖLÇÜLDÜ, hata enjeksiyonu]: patlatılan devlet+kapanış sayıldı, dolgu sürdü; aynı önbellekle temiz koşu temiz
  çıktıyla bit bit aynı (yarım sonuç miras kalmadı); `_coz` yedek yolları alanı korur; anlık duvar hatası meta ile taşındı.
- **Ⓑ girdisi çevrimdışı, Mac A çıktısı** (yedek-A-kosu1) [ÖLÇÜLDÜ]: motorun `_b_ar` döngüsü birebir: 13.103 aralık,
  HATA 0, make_valid onarımı 6, 110 sn; `anlik_yaz` (bağlamsız) 664 MB görüntü, 2 sn. **Bellek:** `_b_ar` ayak izine
  **+1,89 GB** (5,97 → 7,85); gövdeler yazıldıktan sonra bırakılınca 7,85 → **4,99 GB** (bırakılmazsa 7,85 kalır).
  Gerçek koşu tahmini [TAHMİN]: Ⓑ girişinde ayak izi ~14,0 GB ⇒ `_coz` + gövde yazımında tepe ~15,9 GB (takas artar,
  ilk koşuda 4 GB idi), bırakmadan sonra ~13–14 GB'ta bağlam kurulur. Tepe `_b_ar`ı kuran motor döngüsündedir
  (`uret_petek.py`, tuzda) — dolgu.py'den düşürülemez. Risk çökme değil yavaşlık (takas); durdurma ölçütü takas >10 GB.
- **Sınanamayan** (motor durumu ister): `_dg_izgara` / `_dg_duvar` / `_dg_engel` / `_dg_duvar_hazirla` ve bağlam yazımının
  süresi ile belleği (HAVVA'da 4.290 kesit, kesit.pkl 167 MB, 208 duvar). Duvar/engel artık yalıtılmış; ızgara değil.
- **Başlatıcı/alarm** (git dışı, `~/atlas-kosu-mac.noindex`): `wait` ile motor biter bitmez dolgu (sınavda 0–1 sn);
  modelsiz `siren.sh` (ses + bildirim + ALARMLAR.txt) ve `sesli_alarm.sh` (hata satırı, pil, ayak izi 14/15,5 GB, takas
  3/10 GB, 15 dk sessizlik, başlatıcı yarıda kesildi). Sınav iki yönde: başlatıcı 7/7, izleyici 12/12; gerçek siren
  bir kez çaldı (bildirimin ekranda göründüğü gözle doğrulanmadı).
- **Süre tahmini** [TAHMİN]: motor önbellekle ~1 sa (gövde 12.048 kaydı diskten; ön aşamalar ~40 dk + dönemler ~13 dk +
  seyreltme ~4 dk + Ⓑ girdisi ~2–3 dk + bağlam ölçülmedi); dolgu 13–21 sa (hız yaması 400 kesitte yalnız %3–6 hızlı).
