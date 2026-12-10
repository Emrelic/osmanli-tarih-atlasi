# KOŞU GÖZLEM DEFTERİ — 28 Kasım 2026 ölçüm/kurtarma koşusu (HAVVA, `C:\atlas-olcum-1128`)

Emre'nin 27.11.2026 talimatı: koşuyu gözle, olup biteni not et; hata büyükse durdur-düzelt-yeniden başlat,
değilse not et ve sonra düzelt; karar oturumda. Her satır bir nöbet anıdır; sayılar ölçüldüğü dosyayla.

## Koşudan önce (27.11)

- **17:26** Bekleyen süreç kuruldu: `olcum_kos.py` PID 9604, başlangıç 28.11 02:05, son 30.11 08:00.
  Ağaç Koşu 40 commit'i `be618bf23`; tuz dosyaları ve 1.163 girdi Koşu 40 klasörüyle aynı.
- **~18:00** Koşu 40'ın `_petek_devam` 1.927 pkl'i tek tek yüklenip ölçüm ağacına kopyalandı (bozuk 0,
  1.140 MB, tek iz `8da467691084425a`). Amaç: A kısmı kaldığı yerden yürüsün.
- **18:43 (nöbet)** Koşu bekliyor; PID 9604 canlı. Arka planda iki sınav koşuyor: sıkı eşitlik (1300/1550/
  1760, sadeleştirme ve kanonik adım kapalı) ve yeni kodun 1760 hız ölçümü. Ölçüm ağacındaki `dolgu.py`
  hâlâ ESKİ sürüm; sıkı sınav geçerse düzeltilmişi konacak ve koşu `--b-dk` büyük + kapanış mirasıyla
  yeniden kurulacak.

- **19:46** Sınav sonuçları [ÖLÇÜLDÜ, scratchpad `esitlik_siki.log`, `hiz_1760_yeni.log`]:
  - 1300-06-15, sadeleştirme ve kanonik adım kapalı: ESKİ ↔ YENİ **bit bit aynı** (1.127/1.127 ayrık parça,
    simetrik fark 0); engellenen listesi aynı. Ezber sağlamlığı (gövde oynatılınca sıcak ↔ sıfırdan) aynı:
    manica oynayınca 3/334 devlet (1 sn), altinorda oynayınca 22/334 devlet (53 sn) yeniden hesaplandı.
  - 1760-03-11, üretim ayarları, YENİ kod soğuk: **1.787 sn** (kapanış 827 · çekişme 714 · cins 56).
    Eski kod aynı kesitte 3.652–4.110 sn idi (Ek A). Kapanış payı koşuda mirastan gelecek.
  - ③ "ters yön" (deliğe engel noktası sonucu değiştirmeli) üç kesitte de KÖR: bu kesitlerde delik
    kuralına kalan dolu delik yok. Engel anahtarının doğruluğu kodla gerekçeli, ölçümle GÖSTERİLMEDİ.
- **19:50–20:00 (Emre: "koşu başlamadan alıcı gözle bir daha bak")** İkinci okumada bulunanlar ve yapılan:
  1. **Ⓑ hâlâ motorun içinde koşacaktı** (16 GB'lık süreç günlerce açık; A çıktıları Ⓑ'yi bekler; Ⓑ'de
     her düzeltme A'yı baştan koşturur). → `dolgu.py`: `DOLGU_AYRI_SUREC=1` ile `kosudan` yalnız bir
     ANLIK GÖRÜNTÜ yazar (`_dolgu_anlik/`: gövdeler, kara, ızgara, kesit bağlamı) ve döner; motor A'yı
     yazıp biter. Dolgu `py arac/dolgu.py --anlik <dizin>` ile ayrı, küçük süreçte hesaplanır.
     `uret_petek.py`ye DOKUNULMADI (tuz aynı). `olcum_kos.py`ye 2. aşama eklendi (`dolgu_nobet`,
     `--yalniz-dolgu`).
  2. **Kesit ezberi aynı veriyi ikinci kez diske yazıyordu** (kayıt başına 0,8–1,2 MB; 4.212 kesitte
     ~4 GB). → kesit kaydı artık yalnız devlet anahtarlarının listesi (`ref-1`).
  3. **Yeni çift ezberlerinde yarıçap/kara anahtarda yoktu** (benim 27.11 kodumun kusuru; tek bantlı
     koşuda zararsız, çok bantlıda bayat cevap verirdi). → `_yerel_baglam`: yarıçap ya da kara
     değişince ezberler boşalır.
  4. **Tuzun kapsamı bütün dosyaydı**: dosyaya bir yorum eklemek bütün Ⓑ kayıtlarını çöpe atıyordu
     ("durdur, düzelt, sürdür" imkânsızdı). → devlet katmanının tuzu yalnız okuduğu 22 işlevin kaynağı.
  5. Engel `MultiPoint`i her kesitte `_OZ_ONB`de sonsuza dek canlı kalıyordu → tek gözlü ezber.
  6. Her kesitte ~1.600 parçanın bütün köşeleri yeniden yuvarlanıp JSON'a çevriliyordu (parçaların
     ~%99'u bir önceki kesitle aynı nesne) → parça→indeks ezberi.
  7. `_BOLGE_ONB` tavanı 3.000 → 1.200 (kesitte ~350 gövde canlı).

- **20:07 ve 20:14** `anlik_esitlik.py` iki kez (ikincisi son kod hâliyle) [ÖLÇÜLDÜ, scratchpad
  `anlik_esitlik.log`]: 87 aralık, 7 kesit (0800-06-15 → 0810); duvar, sürtünmeli paylaşım ve delik
  engeli oynatılarak. Süreç içi = ayrı süreç (devlet kayıtları silinmiş, 290 devlet yeniden hesaplandı) =
  ayrı süreç sıcak (7/7 kesit hazır): `dolgu.js` üçünde de 847.688 bayt, sha256 `dd3dc96f…` — **bayt bayt
  aynı**. Kesit kaydı 7 kesitte 46 KB (eski biçimde ~1 MB/kesit). Sessiz yutma 0, duvarı aşan dolgu 0.
- **20:14** `olcum_kos.py --yalniz-dolgu` sahte kökte uçtan uca: Ⓑ süreci başladı, bitti (çıkış 0), aynı
  dosya özeti.
- **20:15** KURULUM: eski bekleyen süreç (PID 9604) durduruldu. `C:\atlas-olcum-1128\arac\dolgu.py` ←
  düzeltilmiş sürüm (sha256 `1af93447…`; Koşu 40'ınki `olcum\dolgu_kosu40_yedek.py`), `olcum\olcum_kos.py`
  ve `bellek_olc2.py` yenilendi. `uret_petek.py` Koşu 40 ile bayt bayt aynı (cmp). Yeni bekleyen süreç
  **PID 8588**: başla 28.11 02:05 · motor için son 30.11 08:00 · Ⓑ için son 02.12 08:00 · `--b-dk 100000`
  · ortam: `DOLGU_AYRI_SUREC=1`, `DOLGU_MIRAS_MODUL=da2eb150…`, `DOLGU_MIRAS_TALEP_KAYNAK=cb995dd6…`,
  `DOLGU_IZ_SN=20`.
- **22:58** Sıkı eşitlik sınavı bitti: 0800, 1300, 1550, 1760 — **HEPSİ AYNI**. 1760'ta en büyük gövde
  (rusya) oynatılınca 29/342 devlet yeniden hesaplandı, 143 sn; orta boy gövde (yatenga) 4/342, <1 sn.
  Beklenti: Ⓑ'de kesit süresi, o kesitte hangi gövdenin değiştiğine göre 1 sn ile birkaç dakika arasında.
- **Bu koşuda İLK KEZ denenen şeyler** (anayasa ilke 5'e aykırı; motor 02:05'ten önce koşturulamadığı için
  başka yolu yoktu, her biri ilk nöbette gözle doğrulanacak): ① motorun `bellek_olc2.py` sarmalı içinde
  koşması ② tek süreç + tek iş parçacığı (`MOTOR_SUREC_ISCI=1`, `MOTOR_PARALEL_ISCI=1`) ③ kopyalanmış
  1.927 `_petek_devam` dosyasından DEVAM ④ gerçek motor kancalarıyla anlık görüntü yazımı ⑤ kapanış mirası
  (gerçek önbellekte isabet edip etmediği ilk ilerleme satırında görülecek).
- **Beklenen akış:** 02:05 motor → A aşamaları (DEVAM ile) → "Ⓑ dolgu katmanı" aşamasında yalnız anlık
  görüntü (`C:\atlas-olcum-1128\_dolgu_anlik\`) → çıktı yazımı (`petek_govde.js`, `donemler.js`; kod Koşu
  39 ile aynı, o koşuda çalıştı) → motor biter → nöbetçi Ⓑ'yi ayrı süreçte başlatır (`olcum\dolgu.out`).

- **28.11 01:43 ÖN UÇUŞ** [ÖLÇÜLDÜ, HAVVA]: ① eşitlik sınavları geçti (sıkı sınav dört kesit HEPSİ AYNI
  22:58; ayrı süreç sınavı bayt bayt aynı 20:14) ② ölçüm ağacındaki `arac\dolgu.py` düzeltilmiş sürüm
  (sha256 `1af93447…`), `uret_petek.py` Koşu 40 ile aynı (sha256 `a60af734…`) ③ bekleyen süreç canlı: PID
  8588 (üst süreç 19128), komut satırında `DOLGU_AYRI_SUREC=1`, miras ayarları ve `DOLGU_IZ_SN=20` var
  ④ başka motor süreci yok (çalışan öteki Python'lar eczane uygulamaları) ⑤ boş RAM 12,1 / 23,7 GB, boş
  commit 39,2 GB, boş disk 137,5 GB ⑥ `_petek_devam` 1.927 dosya. Eksik yok; hiçbir şeye dokunulmadı.

## Bilinen, bu koşuda DÜZELTİLMEYECEK kusurlar (not: sonraki tam inşaya)

- Çıktı yazımı Ⓑ'den sonra (`uret_petek.py:10312` ↔ `:10353/:10595`).
- `petek_epok` her dönemi baştan hesaplıyor; `_VARLIK_ONBELLEK` sınırsız.
- Ana sürecin yedek hesapladığı devlet `_petek_devam`a yazılmıyor (`:8917-8920`).
- A/B ölçüm Dijkstra'ları her koşuda (2,5 dk).

## Koşu (28.11 02:05 →)

- **02:19 BAŞLANGIÇ DENETİMİ** [ÖLÇÜLDÜ: `olcum\nobet.log`, `uretim_canli.log`, `olcum\bellek.csv`]
  - 02:05:00 başladı (ölçer PID 2340). Sarmal (`bellek_olc2.py`) gerçek motorla ilk kez koştu: çalışıyor,
    `motor.err` boş, `bellek-hata.txt` yok.
  - 02:06 tuz `d7de80374c5d` doğrulandı; iki tuz da "geçen koşuyla AYNI ⇒ isabet bekleniyor". Düzeltilmiş
    `dolgu.py` motor tuzunu değiştirmedi (beklenen, şimdi ölçüldü).
  - 14 dakikada: girdi → ızgara → DEM → Dijkstra (2 dk) → iki A/B ölçüm Dijkstra'sı (1 dk 50 sn + 2 dk;
    üretime katkısız, bilinen israf) → petekler → yaslama → polygonize (1 dk 52 sn) → örtü sadeleştirme.
  - Bellek: özel 2,3 GB · çalışma 1,8 GB · boş RAM 10,9 GB. İşçi süreç yok (tek süreç).
  - Uyarılar (koşuyu etkilemez, not): ızgarada yer bulunamayan 5 ada tohumu (Tarawa, Banaba, Funafuti,
    Cocos, Kavaratti); DEM 84°'de bitiyor, kuzey 20 satır deniz seviyesiyle doldu; "hücresiz kaldı"
    uyarıları (Mısır, Eski Kahire, Masvingo, Kaminaljuyú, Remle…): aynı yerde iki nokta olabilir, veri
    tarafında bakılacak. 6.512 yetim yüz komşulara katıldı.
  - Karar: sürdür.
- **02:38** Emre istatistik istedi ⇒ `kosu_istatistik.py` yazıldı (`bellek.csv`den aşama aşama duvar /
  işlemci / ortalama çekirdek / bellek; her nöbette ve koşu sonunda koşturulacak). İlk 34 dakika
  [ÖLÇÜLDÜ]: 26 aşama geçildi, şu an "Varlık epokları — kuşatılmışlık ön geçişi". İşlemci 33 dk 12 sn /
  duvar 33 dk 46 sn = **0,98 çekirdek** (tek iş parçacığı, makinenin %12'si). Özel bellek en çok 2,9 GB,
  çalışma kümesi en çok 2,4 GB, boş RAM en az 9,8 GB. En uzun aşamalar: ada kuralı 9 dk 25 sn · kıyı
  kesimi + tavan 4 dk 51 sn · petekler ızgaradan 2 dk 14 sn · iki A/B ölçüm Dijkstra'sı toplam 3 dk 52 sn
  (üretime katkısız). Koşu 40'ta aynı ön aşamalar ~2 sa 06 dk sürmüştü (iki süreç, 4'er iş parçacığı,
  mesai içi düşük öncelik); bu koşuda petek aşamalarının sonuna 30 dakikada gelindi.
- **02:43 (nöbet)** Süreç canlı (PID 2340). Aşama: varlık epokları, kuşatılmışlık ön geçişi (7 dk 34 sn;
  Koşu 40'ta bu aşama 1 sa 32 dk idi). Özel 2,9 GB · çalışma 2,4 GB · boş RAM 10,0 GB · 0,98 çekirdek.
  Hata yok, askı yok. Henüz gövde aşamasına gelinmedi (DEVAM satırı yok). Değişiklik yok; sürdür.

**04:10 (Emre'nin sorusu üzerine ara denetim)** Süreç canlı (PID 2340; 20 sn'de 20 işlemci sn = 1,0 çekirdek).
Geçen 2 sa 04 dk. Ön aşamalar 1 sa 41 dk'da bitti (Koşu 40: 2 sa 11 dk); varlık epokları 1 sa 08 dk
(Koşu 40: 1 sa 32 dk). 03:46:46'da "Yabancı devlet gövdeleri" başladı.

- **③ DEVAM DOĞRULANDI:** "♻️ DEVAM … diskte HAZIR devlet 1927/2274"; ilk 1.210 devlet 1 dk 09 sn'de geçildi,
  iş ağırlığının %48'i hazır sayıldı. Kalan 347 devlet hesaplanıyor; ilki ingiltere (1211/2274).
- **İngiltere hızı [ÖLÇÜLDÜ, kalp atışlarından]:** gün 235 → 257 → 278 → 301 → 317 (1.317 günden), 5'er dk
  arayla: 22 · 21 · 23 · 16 gün / 5 dk ⇒ gün başına 13–20 sn. Kalan 1.000 gün bu hızla 4–6 saat [TAHMİN;
  imparatorluk büyüdükçe yavaşlaması beklenir].
- **YAKALANAN İSRAF (önbellek isabeti işi kısaltmıyor) [ÖLÇÜLDÜ]:** `C:\atlas-onbellek\motor_onbellek.sqlite`
  salt okunarak bakıldı: en büyük satır numarası 466.816, son yazılan satır 27.11 13:41:58 (Koşu 40'ın durduğu
  an). Yani bu koşu 2 saatte önbelleğe TEK yeni satır yazmadı ⇒ ıska yok, bütün okumalar isabet. Buna rağmen
  ingiltere'nin bir günü 13–20 sn. Sebep [KOD, `uret_petek.py:8683-8765`]: önbellek yalnız
  `_yabanci_govde_hesap`ı kısaltır; anahtarı kurmak için `petek_epok(a)` yine hesaplanır, isabetten sonra
  `_komsu_toprak_cikar` ve `_sinir_kisit_uygula` her gün yeniden koşar, bunların hiçbiri önbellekte değil.
  Aynı desen varlık epoklarında: `kusat` katmanı tam isabet, aşama yine 1 sa 08 dk. Koşu içinde DÜZELTİLEMEZ
  (`uret_petek.py` tuzdur; dokunmak 12 GB önbelleği boşa çıkarır). Sonraki tam inşa listesine: (a) anahtar
  `petek_epok`un girdisinden kurulsun, çıktısından değil; (b) komşu çıkarma + sınır kısıtı sonrası gövde de
  önbelleğe girsin; (c) DEVAM pkl'i her devlet bitince yazılsın (Koşu 40 gövde aşamasını bitirdiği hâlde 347 devletin
  pkl'i yok; en yeni pkl 19.11 17:37. Neden yazılmadığı ÖLÇÜLMEDİ; çıkarımım: havuzun hesapladığı
  devletler pkl'e düşmüyor. O yüzden şimdi yeniden yürünüyor).
- **Bellek:** gövde aşaması başlarken 5 dakikada 2,8 → 7,7 GB (1.927 pkl = diskte 1,11 GB, bellekte ~5 GB;
  DEV_HALKA 45.636). Şimdi özel 8,1 · çalışma 7,6 · boş RAM en az 7,8 GB · boş commit 37,6 GB. Koşu 40'ta bu
  aşamanın tepesi 16,6 GB idi. **Risk:** bugün Cumartesi, 09–19 mesai; çalışma kümesi 16 GB'ı aşarsa nöbetçi
  19:00'a kadar askıya alır (10 saat kayıp). 09:00 nöbetinde bakılacak.
- **İşlemci:** baştan beri 0,99 çekirdek (8 mantıksal işlemcinin %12'si); 5 dk pencerede en düşük 0,94, en
  yüksek 1,02. Tek iş parçacığı kasıtlı (bellek ölçümü); 7 işlemci boş duruyor.
- **Uyarılar (Koşu 40 günlüğüyle sayıldı, BİREBİR AYNI ⇒ bu koşuya özgü yeni hata yok):** UYARI 1.347
  (boya 1.170 · kademe 90 · renkler.py beyan edilmemiş paylaşım 60 · örtü 26 · 1 başlık) · BOZUK KENAR 385 ·
  "✗ BEKLENMEDİK — İNCELE" 875 · `motor.err` 0 bayt. Gürültü olarak not: epok tablosundaki ~990 satırın
  875'i "beklenmedik" damgalı ⇒ `denetim/EPOK-ONGORU.md` bayat, damga hiçbir şey söylemiyor (ya öngörü
  yenilenmeli ya denetim kalkmalı). Veri borcu olarak not: iki antlaşma hattı "TERS YAKA ŞÜPHESİ" ile
  UYGULANMADI (`d1918-fr-de-isgal`, `d1920-hu-ro-fiili`); 26 yer hücresiz kaldı (içinde bölge adları: Trakya,
  Endülüs, Mısır, İfrîkıye, Cibâl); 5 ada tohumu ızgarada yer bulamadı.
- **Yapılmadan geçen ölçüm işi:** iki A/B ölçüm Dijkstra'sı (3 dk 52 sn) ve ada kuralı (9 dk 25 sn) bilinen
  kalemler; değişmedi.
- **Ne kadarı bitti [TAHMİN]:** motor (A) kısmı için Koşu 40 süreleriyle ~%6–10 (gövde 15–30 sa + dönemler
  ~1 sa + seyreltme ~16 dk + çıktı yazımı ölçülmedi); Ⓑ ayrı süreç ondan sonra, 2–6 gün (ölçülmedi).
- **Karar:** sürdür. Durdurmayı haklı çıkaran hata yok; görülen israf tuz dosyasında, koşu içinde giderilemez.

**04:43 (nöbet)** Süreç canlı (PID 2340, Normal öncelik, 1,00 çekirdek), `motor.err` 0 bayt, askı yok. Geçen
2 sa 38 dk; gövde aşaması 56 dk, hâlâ ingiltere: gün 411/1317 (1502).
- **İngiltere yavaşlıyor [ÖLÇÜLDÜ]:** 5 dk'da gün sayısı 18 · 18 · 22 · 16 · 10 · 10 ⇒ son 10 dakikada gün
  başına ~30 sn (04:10'da 13–20 sn idi). Kalan 906 gün 30–60 sn/gün ile 7,5–15 saat [TAHMİN].
- **Önbellek:** hâlâ tek yeni satır yok (en büyük satır 466.816) ⇒ ıska yok; süre önbellek dışı işte.
  Varsayımım (ÖLÇÜLMEDİ): bir kısmı her yeni epok için `petek_epok`un ilk hesabı; öyleyse sonraki devletler
  bu epokları bellekten bulur ve daha hızlı geçer.
- **`_VARLIK_ONBELLEK` büyüyor [ÖLÇÜLDÜ, bellek-derin.csv 04:16]:** 80 epok · 418.980 geometri (418.053'ü
  PETEK_D ile paylaşılmıyor) · 13,0 milyon köşe; yani epok başına 5.237 geometrinin tam kopyası. 04:16 → 04:43:
  80 → 126 epok, özel 8,3 → 8,7 GB ⇒ epok başına ~8 MB. Toplam 1.173 varlık kırılması var ⇒ hepsi dolarsa
  +8 GB, özel ~17 GB [TAHMİN, doğrusal]. Bu, Koşu 40'ın 16,6 GB tepesiyle uyumlu ve raporun §4.2'deki
  "boşaltılmayan yapı" adayının ilk ölçümü.
- **Mesai riski somutlaştı:** özel 8,7 · çalışma 8,1 · boş RAM 6,3 GB (en az). Nöbetçi mesaide boş RAM
  < 2,5 GB olunca askıya alır; bu, özel ~12,5 GB (≈600 epok) dolayında olur. İngiltere bugün 09–19 arasında
  oraya varırsa koşu 19:00'a kadar askıda kalır. Eşik eczane kuralıdır, gevşetilmez.
- **Karar:** sürdür.

**06:43 (nöbet)** Süreç canlı (PID 2340, Normal öncelik, 1,00 çekirdek), `motor.err` 0 bayt, askı yok. Geçen
4 sa 37 dk; gövde aşaması 2 sa 56 dk, hâlâ ingiltere: gün 714/1317 (1723).
- **İngiltere hızı oturdu [ÖLÇÜLDÜ]:** 04:40 → 06:40 arası 411 → 714 gün ⇒ gün başına 23,8 sn (daha fazla
  yavaşlamadı). Kalan 603 gün ≈ 4 saat ⇒ askı olmazsa ingiltere ~10:40'ta biter [TAHMİN]. Devam dizininde pkl
  hâlâ 1.927 (ingiltere bitince 1.928 olmalı; bakılacak).
- **Önbellek:** hâlâ tek yeni satır yok (466.816) ⇒ ıska yok.
- **Bellek [ÖLÇÜLDÜ]:** özel 11,7 GB (tepe) · çalışma 9,6 GB · boş RAM 4,5 GB (en az) · boş commit 34,3 GB.
  `_VARLIK_ONBELLEK` 379 epok; 06:16'da 326 epok · 1.616.017 geometri (1.614.869'u paylaşılmıyor) · 73,8 milyon
  köşe ⇒ epok başına ~226 bin köşe. 126 → 379 epokta özel +3,0 GB ⇒ epok başına ~11,8 MB (04:43'teki 8 MB
  tahminimden yüksek; geç epoklar daha köşeli). Özel belleğin 11,7 GB'ının en az ~4 GB'ı bu yapı.
- **Gözlem:** 05:01–06:01 arası çalışma kümesi 8,2 → 3,4 GB'a indi (Windows soğuk sayfaları kırptı; özel bellek
  büyümeye devam etti), 06:06'da 8,7 GB'a geri döndü. Yani eski epokların sayfaları soğuk ama bir şey (ÖLÇÜLMEDİ;
  çöp toplayıcının tam turu olabilir) hepsini yeniden dokunuyor.
- **09:00 beklentisi:** boş RAM saatte ~1 GB düşüyor ⇒ 09:00'da 2,5 GB eşiğinin altında ya da sınırında
  olacak; nöbetçi büyük olasılıkla mesai başında askıya alır ve 19:00'da sürdürür (ingiltere'nin bitmesine
  ~1,5 saat kala). Eczane kuralı; dokunulmaz. Kayıp ≤ 10 saat; motor son tarihi 30.11 08:00.
- **Karar:** sürdür.

**08:43 (nöbet)** Süreç canlı (PID 2340, Normal öncelik, 1,00 çekirdek), `motor.err` 0 bayt, henüz askı yok.
Geçen 6 sa 37 dk; gövde aşaması 4 sa 56 dk, hâlâ ingiltere: gün 1094/1317 (1899).
- **İngiltere [ÖLÇÜLDÜ]:** 06:40 → 08:40 arası 714 → 1094 gün ⇒ gün başına 18,9 sn. Kalan 223 gün ≈ 70 dk;
  askı olmasa ~09:50'de biterdi. pkl hâlâ 1.927. Önbellekte yeni satır yok (466.816).
- **BELLEK — ÖLÇÜMÜN ANA BULGUSU [ÖLÇÜLDÜ]:** özel 15,9 GB (tepe) · çalışma 13,5 GB · boş RAM 1,98 GB (en az)
  · boş commit 30,2 GB. `_VARLIK_ONBELLEK` 645 epok; 08:17'de 582 epok · 2.754.543 ayrık geometri
  (2.752.632'si PETEK_D ile paylaşılmıyor) · 146,0 milyon köşe ⇒ **her epok ~4.730 YENİ geometri nesnesi
  üretiyor, epoklar arasında paylaşım yok** (bir kırılmada birkaç petek değiştiği hâlde 5.649 peteğin
  ~%84'ü yeniden kuruluyor). 379 → 645 epokta özel +4,2 GB ⇒ epok başına ~15,8 MB (artıyor: 8 → 11,8 → 15,8).
  Gövde başındaki 7,7 GB'ın üstüne binen 8,2 GB'ın tamamına yakını bu yapı.
- **Öngörü [TAHMİN, doğrusal]:** 1.173 epokun hepsi dolarsa özel ~23–24 GB. Koşu 40'la tutarlı (ana süreç
  16,6 + işçi 7,4 = 24 GB; orada iki sürece bölünmüştü). Yani tek süreç 16 GB'lık makineye sığmıyor; 19:00'dan
  sonra sayfa dosyasına taşarak koşacak (commit payı yeterli, çökmez; hız kaybı ÖLÇÜLECEK).
- **Kod notu [KOD, `uret_petek.py:3366`, `:6229-6425`]:** `_VARLIK_ONBELLEK` sınırsız sözlük; `MOTOR_EZBER_TAVAN`
  ona dokunmuyor ("~15 sn/çağrı" diye bilerek bırakılmış). İngiltere'nin gün başına 13–30 sn'si de büyük
  ölçüde bu ilk-epok hesabı; sonraki devletler epokları bellekten bulacak (04:43 varsayımını kod yorumu
  destekliyor; hız ölçümü ingiltere bitince). Sonraki tam inşa için: epok = taban + yalnız değişen petekler
  (paylaşımlı), ya da köşe dizisi olarak sakla; kazanç ~15 GB.
- **09:00:** boş RAM 2,5 GB eşiğinin altında ⇒ nöbetçi mesai başında askıya alacak. Askı yolunun ilk gerçek
  sınavı; 09:04'te ayrıca bakılacak.
- **Karar:** sürdür.

**09:04 (askı denetimi)** ASKI YOLU ÇALIŞTI [ÖLÇÜLDÜ]: nöbet günlüğü "09:00:08 öncelik PID 2340 → IDLE",
"09:01:08 ASKIYA ALINDI (mesai): çalışma kümesi 13.7 GB · boş RAM 1.4 GB". PID 2340: 20 sn'de işlemci artışı
0,0 sn, 18 iş parçacığının 18'i Suspended, öncelik Idle; nöbetçi PID 8588 canlı; `motor.err` 0 bayt. Askı
anında ingiltere gün 1192/1317 (1921) idi (son kalp 09:00:51); özel 16,3 GB.
- **Yaptığım tek müdahale:** askı belleği geri vermiyor (çalışma kümesi 13,7 GB yerinde, boş RAM 1,46 GB).
  Eczane mesaisi sıkışmasın diye askıdaki kendi sürecimin çalışma kümesini boşalttım (`EmptyWorkingSet`,
  09:04:40): çalışma kümesi 13,68 → 0,02 GB, **boş RAM 1,46 → 9,18 GB**; özel bellek 16,35 GB sayfa
  dosyasında duruyor. Bedeli: 19:00'da sürdürülünce sayfalar diskten geri okunacak (süre ölçülecek).
- **Nöbetçiye not (sonraki sürüm):** askıya alınca çalışma kümesini de boşaltsın; bugün elle yapıldı.
- 19:00'da sürdürme ve ingiltere'nin bitişi (kalan 125 gün ≈ 40 dk) 20:43 nöbetinde doğrulanacak.

## 28.11 10:43 nöbeti

- Değişiklik yok: PID 2340 ASKIDA (18/18 iş parçacığı, öncelik Idle, işlemci 24.859 sn, 09:04'ten beri artış yok), özel 16,35 GB, çalışma kümesi 0,00 GB; nöbetçi PID 8588 canlı (5 dk'da bir satır). Boş RAM 8,6 GB, boş commit 22,8 GB (nöbetçinin kendi sayacı 36,8 GB diyor; iki sayaç farklı şeyi ölçüyor, eşik nöbetçininkidir). Son kalp 09:00:51 ingiltere gün 1192/1317. `motor.err` 0 bayt. [ÖLÇÜLDÜ, HAVVA, C:\atlas-olcum-1128]

## 28.11 12:43 nöbeti

- Değişiklik yok: PID 2340 ASKIDA (18/18, Idle, işlemci 24.859 sn sabit), özel 16,35 GB, çalışma kümesi 0,00 GB; nöbetçi PID 8588 canlı. Boş RAM 9,0 GB. `motor.err` 0 bayt. [ÖLÇÜLDÜ]

## 28.11 14:43 nöbeti

- Değişiklik yok: PID 2340 ASKIDA (18/18, Idle, işlemci 24.859 sn sabit), özel 16,35 GB, çalışma kümesi 0,00 GB; nöbetçi PID 8588 canlı. Boş RAM 7,8 GB. `motor.err` 0 bayt. [ÖLÇÜLDÜ]

## 28.11 14:56 — mesai içinde KISIK sürdürme (Emre'nin önerisi)

Emre (14:53): "Max RAM miktarını 16 GB olarak ayarlasak, işlemci önceliğini düşük desek, arka planda çakılıp dursa."

- **Ölçüm (karar öncesi):** makine 23,75 GB, 8 mantıksal çekirdek, disk SSD, sayfa dosyası 30,7 GB. Sabah 09:00'da koşu 13,7 GB tutarken boş RAM 1,4 GB idi ⇒ 16 GB tavan eczaneyi sıkıştırır; tavan 5 GB seçildi.
- **Araç:** `denetim/KOSU-SORUSTURMA-1127/mesai_kisik.py` — sert çalışma kümesi tavanı (`SetProcessWorkingSetSizeEx` + `QUOTA_LIMITS_HARDWS_MAX_ENABLE`), bellek önceliği en düşük, G/Ç önceliği en düşük, IDLE; boş RAM < 3 GB ⇒ yeniden askı + çalışma kümesi boşaltma; 18:57'de tavan/öncelik geri alınır. Günlük: `C:\atlas-olcum-1128\olcum\mesai_kisik.log`.
- **Uygulama:** 14:56:55 PID 2340 tavanlı SÜRDÜRÜLDÜ. Nöbetçinin (`olcum_kos.py`) `askida` bayrağı True kaldığı için `nobet.log` 19:00'a kadar "ASKIDA" yazmaya devam eder (yanıltıcı); mesai bellek kuralını bu sürede bekçi betiği uygular. 19:00'da nöbetçinin `resume` çağrısı zararsızdır (askı sayacı 0).
- **Sonuç (ilk 10 dk) [ÖLÇÜLDÜ]:** işlemci 0,99 çekirdek; ingiltere gün 1194 (14:57:16) → 1213 (15:02:45) = **17,3 sn/gün** (sabah tavansız 19–24 sn/gün: yavaşlama YOK); çalışma kümesi **0,73–1,15 GB** (tavan 5 GB hiç bağlamıyor); özel 16,6 GB; boş RAM 6,7–7,5 GB; sıkıştırılmış bellek 4,8 GB; sayfa dosyası kullanımı 1,9 → 2,6 GB; makine toplam işlemci yükü %24.
- **Bulgu:** motorun gövde aşamasındaki SICAK kümesi 1 GB'ın altında; 16 GB'ın gerisi bir daha okunmayan soğuk bellek (`_VARLIK_ONBELLEK` epokları ingiltere döngüsünde yeniden kullanılmıyor). Sabah 09:00'da 13,7 GB RAM tutması ihtiyaçtan değil, Windows'un geri almamasındandı. Sonraki devletler eski epokları bellekten okursa sayfa geri okuması başlar — hız etkisi o zaman ÖLÇÜLECEK.
- **Derin örnek tuzağı:** `bellek_olc2.py --derin` 30 dk'da bir `_VARLIK_ONBELLEK`in bütün geometrilerini dolaşır ⇒ 16 GB soğuk belleğin tamamını geri okutur (14:57:03 örneğinde çalışma kümesi 2,3 GB'a çıktı, işlemci 1,45 çekirdek). Tavan altında her yarım saatte bir kısa sayfalama dalgası beklenir.
- **15:08 [ÖLÇÜLDÜ]:** gün 1213 (15:02:45) → 1236 (15:08:04) = 13,9 sn/gün; çalışma kümesi 0,73 GB; boş RAM 7,3 GB. Emre (15:10): "eczaneye ve bilgisayara 8 GB ayırıp kalan 16 GB'ı koşuya ayıramaz mıyız?" Karar: tavan 5 GB'ta KALDI. Gerekçe: (a) koşu tavanın yedide birini kullanıyor, RAM vermek hızı artırmaz (darboğaz tek çekirdek); (b) koşu dışı kullanım 8 değil ~10,5 GB (Claude 3,3 · Chrome 1,4 · Windows hizmetleri 1,0 · Edge 1,0 · Botanik 0,95 · kalan çekirdek/öteki); (c) 16 GB tavanda yarım saatlik derin örnek bütün belleği RAM'e geri çeker, boş RAM eşiğin altına iner, bekçi askıya alır. Tavan ancak sonraki devletlerde sayfalama yüzünden hız düşerse, boş RAM ≥ 3 GB kalacak kadar yükseltilecek.
- **16:43 nöbeti [ÖLÇÜLDÜ]:**
  - ingiltere **15:23:54'te BİTTİ** (pkl `s_01211.pkl` 184,8 MB). Toplam: 1.317 gün, koşu süresiyle ~5 sa 40 dk (03:48–09:01 + 14:57–15:24), araya 5 sa 56 dk mesai askısı girdi.
  - 1212–1430 arası 219 devlet ~4 dk'da geçti (diskten/önbellekten). **abd (1431/2274)**: 574 günün ilk 400'ü 5 dk'da, son 174 günü 15:28–16:21 arası 53 dk (son günler ~40–50 sn/gün); 16:21:07'de bitti (pkl 90,4 MB). 1432–1520 saniyeler içinde; son satır "devlet 1520/2274 · iş %95 · tahminî kalan 40 dk 32 sn". pkl 1.927 → 1.929.
  - Bellek: özel 16,6 → **20,5 GB** (15:22–15:27 arası +1,6 GB: ingiltere'nin pkl yazımı; 16:17–16:22 arası +0,9 GB: abd pkl'i + sonraki devletlerin yüklenmesi). `_VARLIK_ONBELLEK` 724 epok, 3.269.762 ayrık geometri, 179,1 M köşe (15:57).
  - **Bekçi emniyeti 3 kez çalıştı:** 16:16:41, 16:22:12, 16:23:12'de boş RAM 2,5–2,9 GB < 3,0 GB ⇒ askı + boşaltma; "bir saatte 3. askı" kuralıyla 16:23:12'den itibaren kalıcı askı. Neden: hızlı bellek ayırma evrelerinde (pkl yazımı/yüklemesi, derin örnek) çalışma kümesi 5 GB tavana dayanıyor, tavandan taşan kirli sayfalar yazılana kadar RAM'de bekliyor ⇒ boş RAM, taban ~9 GB'tan tavan (5) + ~1,5 GB bekleyen sayfa kadar düşüyor. 5 GB tavan ile 3 GB eşik birbirine fazla yakındı. Eczane tarafında boş RAM hiçbir an 2,5 GB'ın altına inmedi.
  - **16:44 düzeltme:** eski bekçi durduruldu, tavan **3 GB** ile yeniden başlatıldı (eşik 3 GB aynı). İlk 7 dk [ÖLÇÜLDÜ]: 16:44:20 çalışma 3,00 GB · boş RAM 5,0 GB; 16:49:20 çalışma 2,36 GB · boş RAM 6,7 GB; 16:51 boş RAM 7,5 GB; işlemci 0,96–1,02 çekirdek; devlet 1520 → 1620/2274, tahminî kalan 35 dk; özel 21,0 GB. Askı sayacı: nöbetçi 1 → bekçi sürdür 0 → üç askı/iki sürdür 1 → yeni bekçi sürdür 0.
  - Koşunun mesaide kazandığı: 14:57–16:23 arası 86 dk çalışma; ingiltere'nin son 125 günü ve abd'nin tamamı bitti, gövde aşaması iş ağırlığının %95'ine geldi (ingiltere'den önce %48 idi).
- **18:43 nöbeti [ÖLÇÜLDÜ]:**
  - 16:44'ten beri kesintisiz çalışıyor, bekçi askısı YOK. 3 GB tavanda boş RAM en düşük 7,0 GB (yarım saatlik derin örnek dalgalarında: 17:19, 17:49, 18:19; çalışma kümesi 2,6–2,9 GB), dalga dışında 9–10 GB; çalışma kümesi dalga dışında 0,3–1,2 GB; işlemci 0,98–1,02 çekirdek. Sayfa dosyası kullanımı 6,2 GB.
  - Gövde: devlet 1620 → **1810/2274**. Bugün yazılan pkl 113 (toplam 2.040/2.274; hesaplanacak 347 devletin 234'ü kaldı). Hız devlete göre 3–25 sn/gün: epoğu bellekte olan günler ~3 sn (suriye-lubnan-mandasi 100 gün/5 dk), yeni epok isteyen günler 15–25 sn (muvahhidler 12 gün/5 dk).
  - Özel 21,9 GB; `_VARLIK_ONBELLEK` 777 epok · 3.524.000 ayrık geometri · 187,9 M köşe (18:15). `motor.err` 0 bayt; nöbetçi canlı (günlüğü hâlâ "ASKIDA" yazıyor — yanıltıcı, süreç çalışıyor).
  - **Yakalanan kusur — "tahminî kalan" yakınsamıyor:** 16:49'da 35 dk, 18:43'te 23–27 dk; iki saatte 10 dk indi. İş ağırlığı modeli (iş %96–97) kalan devletlerin gerçek maliyetini (yeni epok başına 15–25 sn) saymıyor. Kalan süre için bu sayıya güvenilmez; gövde bitişi 21:00–23:00 [TAHMİN, hız 55 devlet/saat ve kalan 234 devletin çoğunun küçük olduğu varsayımıyla].
  - **Düzeltme listesinden düşen:** "(c) DEVAM pkl'i her devlet bitince yazılsın" — tek süreçte zaten her devlet bitince yazılıyor (bugün 113 dosya, 293,6 MB). Koşu 40'ta yazılmayanlar havuz yolundandı.
  - 18:57'de bekçi tavanı kaldırıp çıkacak, 19:00'da nöbetçi önceliği NORMAL'e alacak; 20:43 nöbetinde doğrulanacak.
- **18:57 — bekçi kapandı** [ÖLÇÜLDÜ, `mesai_kisik.log`]: tavan kaldırıldı, bellek önceliği normale döndü;
  16:44:05–18:57:05 arası 7.941 sn işlemci / 7.980 sn duvar saati = 1,00 çekirdek, askı yok.
  **19:00:23** nöbetçi önceliği NORMAL'e aldı ve "SÜRDÜRÜLDÜ (mesai bitti)" yazdı (`nobet.log` satır 212–213).
- **20:20 (Emre sordu: "koşu devam ediyor mu bitti mi")** [ÖLÇÜLDÜ]: devam ediyor, hâlâ gövde aşamasında
  (aşama süresi 16 sa 32 dk, koşu 18 sa 14 dk). Devlet 2046/2274 (graubunden); devam dizininde 2.164 dosya
  (18:43'te 2.040 ⇒ 96 dakikada 124 devlet). Tavan kalkınca çalışma kümesi 0,75 → 5,2 GB'a çıktı, özel 23,3 GB,
  boş RAM 6,5–7,2 GB, boş commit ~32 GB; `motor.err` 0 bayt; Ⓑ henüz başlamadı (`dolgu.out` yok).
  Yavaş devletler: xingu-halklari (2022, 257 gün) ~19:25–20:04 arası ~40 dk sürdü (gün başına ~24 sn: her gün
  yeni epok). "Tahminî kalan 6 dk" yine güvenilmez (kusur (i)); kalan hesaplanacak devlet ~110 [TAHMİN].
- **20:43 nöbeti — GÖVDE AŞAMASI BİTTİ (20:37:38)** [ÖLÇÜLDÜ, `uretim_canli.log` satır 3657–3677]:
  - "⏱ Yabancı devlet gövdeleri — 16 sa 50 dk 51 sn (işlemci 10 sa 30 dk 03 sn) (koşu 18 sa 32 dk 35 sn)".
    Duvar saatinin 6 sa 17 dk'sı askı (09:01–14:57 mesai askısı 5 sa 56 dk + 16:23–16:44 bekçi askısı 21 dk);
    çalışılan süre ≈ 10 sa 34 dk ⇒ ortalama 0,99 çekirdek. Devam dizini 2.274/2.274 dosya; 1.752 devlet,
    11.384 dönem.
  - Bellek (aşama sonu): özel 23,8–23,9 GB (koşunun tepesi), çalışma kümesi 5,1 GB (tepe 13,9 GB, sabah 09:00),
    boş RAM 6,6 GB, boş commit 31,8 GB. `_VARLIK_ONBELLEK`: 965 epok · 4.420.013 geometri · 222,7 M köşe
    (20:17'de 927 / 4.243.978 / 214,9 M).
  - Uyarılar: SINIR-KISIT **hata 16** (öngörü 0): hepsi aynı noktada `TopologyException: side location conflict at
    -29.0198 -18.6572`, günlükte görünen 5'i avusturya-cumhuriyet 1920-07-16…1920-10-10. YENİ DEĞİL: Koşu 40'ta
    aynı noktada 34 hata vardı (cekoslovakya 1920). O gövde-dönemlerde sınır kısıtı uygulanmadı; koşuyu durdurmaz.
    Kusur listesine **(l)**: 1920 Avusturya–Çekoslovakya hattının geometrisi geçersiz, kısıt öncesi onarım yok.
    NOKTA-HAT ÇELİŞKİSİ 4 yer (Taba × 3 hat, Ayn el-Arab/Kobani × d1923-tr-sy-dogu): veri işi, kaynakla bakılacak.
    `motor.err` 0 bayt. Askı yok (19:00'dan beri NORMAL öncelik).
  - **Dönemler kuruluyor** 20:37:38'de başladı: 5 dk 32 sn'de kırılma 100/765. Günlüğün "tahminî kalan 3 sa 06 dk"sı
    yine iş ağırlığı modelinden; Koşu 40'ta bu aşama 1 sa 06 dk 52 sn sürdü ⇒ bitiş ~21:45 [TAHMİN]. Sonra
    seyreltme, çıktı yazımı, anlık görüntü, Ⓑ (hepsi bu koşuda ilk kez): motor çıkışını / `dolgu.out`u bekleyen
    arka plan beklemesi kuruldu.
- **22:26 (Emre sordu: "mesai sonrası tüm kaynakları seferber ettin mi")** [ÖLÇÜLDÜ]:
  - Aşamalar: Dönemler 20:37:38–21:14:44 = **37 dk 06 sn** (işlemci 36 dk 07 sn; Koşu 40'ta 1 sa 07 dk) ·
    Seyreltme 21:14:44–21:22:22 = **7 dk 38 sn** (işlemci 7 dk 31 sn) · `data\devletler_harita.js` 392,3 MB 21:22:22'de
    yazıldı · **Ⓑ dolgu katmanı 21:22:22'de başladı**; motor şu an ANLIK GÖRÜNTÜ yazıyor: `_dolgu_anlik\`
    `govde.pkl` 637,5 MB + `izgara.npy` 79,7 MB (21:27), `kesit.pkl` açık (0 bayt); "kesit bağlamı 1743/4290"
    (63 dakikada; bu hızla bitiş ~00:00 [TAHMİN], kesitler sıklaşırsa daha geç).
  - Bellek: özel **29,7 GB** (yeni tepe; 21:36'dan beri sabit), çalışma kümesi 14,9–16,1 GB (tepe 16,3 GB),
    boş RAM **0,7–1,0 GB** (23,7 GB'ın tamamı kullanımda), boş commit 25,4 GB, sayfa dosyası 5,5 GB.
  - İşlemci: makine 4 çekirdek / 8 mantıksal; motor 10 sn'de 9,89 sn işlemci = **1 çekirdek**, makine yükü %17.
    Bellek tam kullanılıyor, işlemcinin 3 çekirdeği BOŞ. Neden: bu koşu tek süreçli başlatıldı (bellek ölçümü),
    dönemler / seyreltme / anlık görüntü zaten tek iş parçacıklı; koşu ortasında değiştirilemez.
    Kusur listesine **(m)**: anlık görüntünün kesit bağlamı tek çekirdekte ≥ 2,5 saat sürüyor ve 6 GB ek bellek istiyor.
    Ⓑ ayrı süreci de tek çekirdek (`dolgu.py` yalnız `--anlik/--cikti/--kesit` alıyor); kesit aralığına bölüp
    3–4 süreçle koşturmak Ⓑ başlayıp kesit başı süre ve bellek ölçülünce karara bağlanacak.
- **22:52 — MOTOR BİTTİ (çıkış kodu 0, 20,79 sa)** [ÖLÇÜLDÜ, `nobet.log`, `uretim_canli.log` satır 3713–3850]:
  - Ⓑ anlık görüntü aşaması 21:22:22–22:45:14 = **1 sa 22 dk 53 sn** (işlemci 1 sa 22 dk 40 sn): 876 MB,
    11.962 aralık, 4.290 kesit (`govde.pkl` 668 MB · `izgara.npy` 84 MB · `kesit.pkl` 167 MB · `TAMAM`).
  - Çıktı yazımı 22:45:14'te 8 sn + `donemler.js` 2 sn. Çıktılar: `data\donemler.js` **48,3 MB** ·
    `data\petek_govde.js` **12,4 MB** (14.228 eşsiz parça) · `data\devletler_harita.js` **411,3 MB** (21:22) ·
    `data\dolgu.js` henüz YOK (Ⓑ ayrı süreçte). Bu koşuda ilk kez denenen "A çıktıları Ⓑ'yi beklemeden
    yazılır" ÇALIŞTI.
  - Motor kapanırken: DEVAM dizini silindi; önbellek budandı (46.808 kayıt, 21 günden eski; dosya 12.444 MB).
    Özel bellek 29,8 → 17,9 GB (22:51) → süreç çıktı; boş RAM 15,7 GB.
  - 22:52:29 nöbetçi Ⓑ'yi TEK süreçle başlattı (PID 23192; 1 dk'da çalışma kümesi 1,3 GB, özel 1,7 GB).
- **22:53 — Ⓑ 4 İŞÇİYE BÖLÜNDÜ (Emre 22:3x: "Ⓑ'yi 4 çekirdeğe böl")**:
  - Kod: `arac/dolgu.py` `--isci N` (commit 686653ef4). Hesap bölünür, yazım bölünmez: N ısıtma işçisi
    20'lik ardışık kesit dilimlerini dosya yaratarak alır (atomik), `kesit_dolgu`yu çağırır, sonuç içerik
    adresli önbellekte kalır; ardından değişmemiş tek süreçli geçiş bütün kesitleri hazır bulup `dolgu.js`i
    yazar. Önbellek tuzu DEĞİŞMEDİ (kaynak özetleri aynı) ⇒ önceki kayıtlar geçerli.
  - Sınav [ÖLÇÜLDÜ] `cok_isci_esitlik.py` (0800 dilimi, 7 kesit, 3 işçi, dilim 1): **A = T = D bayt bayt aynı**
    (sha256 dd3dc96f…); işçiler 329 devlet hesabı yaptı, son geçiş 7/7 kesidi hazır buldu, hesap 0.
    Sınanmayan: gerçek görüntüde tek süreç ↔ çok işçi kıyası (tek süreçli tam koşu yok); güvence, son geçişin
    "hazır kesit = 4.290, devlet hesap 0" satırı ve önbellek sözleşmesidir.
  - Uygulama: kendi nöbetçi ağacım durduruldu (`taskkill /T /PID 19128`: 19128 → 8588 → 23192), yeni `dolgu.py`
    koşu ağacına kopyalandı (eskisi `olcum\dolgu_tekisci_yedek-1128.py`, motorun bayrakları
    `olcum\bayraklar-motor-1128.log`), nöbetçi `--yalniz-dolgu --ortam DOLGU_ISCI=4 --ortam DOLGU_BLOK=20` ile
    yeniden başlatıldı: **nöbetçi PID 13660 · eşgüdümcü PID 1756 · işçiler 17092, 13484, 19068, 5488** ·
    iş dizini `_dolgu_anlik\_isit\1128-225353-1756\` (`isci_K.out/.err`, `blok_*.al/.tamam`).
  - İlk ölçüm (22:54:45): dört işçi de 10 sn'de 9,9–10,0 sn işlemci (4 tam çekirdek; makine yükü %46 = 8 mantıksal
    çekirdeğin yarısı), işçi başına çalışma kümesi 1,3 GB / özel 1,7 GB, boş RAM 11,8 GB. İlk 11 dilim (220 kesit,
    MÖ 12000 – MÖ 167) önbellekte hazırdı.
  - İlk ilerleme satırı (22:58:56, 5 dk): "dilim 23/215 tamam (alınan 27) ≈ kesit 460/4290 · canlı işçi 4/4 ·
    işçi belleği toplam 5,4 GB". Hesaplanan dilimler (MS 618–692) 42–84 sn / 20 kesit, dilim başına ~100 devlet
    hesabı; `[yavas]` satırı 0, `isci_*.err` 0 bayt. "Tahminî kalan 0,7 sa" iyimser: sonraki yüzyıllar daha yoğun.
  - **23:00 nöbeti** (22:43 görevi gecikmeli ateşledi) [ÖLÇÜLDÜ]: dilim 28/215 tamam, 32 alınmış (MS 900'e
    gelindi). Dört işçi 10 sn'de 9,9–10,0 sn işlemci, işçi başına toplam 366 sn (6 dk'da 6 dk: hiç boşta kalmamış);
    işçi başına çalışma kümesi 1,33–1,40 GB / özel 1,75–1,83 GB; boş RAM 11,3 GB; `[yavas]` 0, `DUVAR AŞILDI` 0,
    `isci_*.err` ve `dolgu.err` 0 bayt. Ağır dilim: 13/215 (MÖ 62 – MS 5) 314 sn / 142 devlet hesabı.
    Önbellek 12.444 MB, WAL 4 MB (dört yazar çekişmiyor).
  - **29.11 00:43 nöbeti** [ÖLÇÜLDÜ]: dilim 85/215 tamam, 89 alınmış (kesit ≈1.700/4.290; hesap 1519'a geldi).
    Dört işçi canlı, her biri 6.524–6.527 sn işlemci (1 sa 49 dk duvarda kesintisiz tam çekirdek). İşçi
    günlükleri toplamı: 25.711 işçi-saniyesi, 28.364 devlet hesabı (ortalama 0,91 sn/hesap). Son saatte hız
    19 dilim/sa (23:39 → 00:39, 65 → 84); dilim süresi 15. yüzyılda 440–950 sn (dilim başına 430–790 hesap).
    `[yavas]` 7 satır: 6'sı OSMANLI (20,0–20,6 sn; çekişme 14,5–15,1 sn · komşu gövde 15–17 · talep 22–23 ·
    parça 34–36), 1'i inuit. Osmanlı her kesitte yeniden hesaplandığı için kesit başına 22–48 sn'nin kabaca
    yarısı tek devletin çekişme döngüsü [TAHMİN: eşik 20 sn, eşiğin hemen altındaki hesaplar günlükte yok].
    `DUVAR AŞILDI` 0; bütün `.err` 0 bayt; WAL 4,6 MB; önbellek 13.048 MB (22:53'te 12.444 MB).
    Bellek: işçi başına çalışma kümesi 1,79–1,82 GB, özel 2,22–2,26 GB (23:00'te 1,33–1,40 / 1,75–1,83);
    boş RAM 10,3 GB (23:00'te 11,3), boş commit 32,8 GB. Büyüme işçi başına ≈0,15–0,25 GB/sa; kaynağı
    ölçülmedi. Bu hızla boş RAM 11–17 saat yeter; nöbetlerde izlenecek, boş RAM < 4 GB olursa aynı komutla
    durdur-sürdür (işçiler 1,3 GB'tan yeniden başlar, iş önbellekte kalır).
    Kalan [TAHMİN, güvenilmez]: son saatin hızıyla 130 dilim ≈ 6,8 sa (≈07:30); sonraki yüzyıllarda devlet
    sayısı ve Osmanlı/sömürge imparatorluklarının gövdesi büyüdüğü için daha uzun sürmesi beklenir (Pazar
    öğleden sonra–akşam). Pazartesi 09:00'a pay var. Karar: müdahale yok. 6 işçiye çıkarmak değerlendirildi,
    yapılmadı: 4 fiziksel çekirdek dolu, eşzamanlı iş parçacığı kazancı [TAHMİN] ≈ %12, bellek büyümesi riski
    artar. Çekişme döngüsünü düzeltmek `_DEVLET_ADLAR` tuzunu değiştirir (Ⓑ sıfırdan); koşu sonrasına.
  - **29.11 02:43 nöbeti** [ÖLÇÜLDÜ]: dilim 103/215 tamam, 107 alınmış (kesit ≈2.060/4.290; hesap 1622'ye
    geldi). Dört işçi canlı, her biri 13.683–13.686 sn işlemci (3 sa 49 dk duvarda %99,6). **Yavaşlama:** hız
    00:39 → 02:39 arasında 9,5 dilim/sa (önceki saatte 19); dilim süresi 16. yüzyıl sonu–17. yüzyıl başında
    1.120–2.025 sn (dilim başına 439–634 hesap). Toplam 56.776 işçi-saniyesi, 39.272 devlet hesabı; son iki
    saatte 10.908 hesap 31.065 sn = **2,85 sn/hesap** (ilk 1 sa 49 dk'da 0,91). `[yavas]` (≥ 20 sn) 239
    satır: OSMANLI 157, danimarka 39, rusya 38, ispanya 4, inuit 1; örnek OSMANLI 25,5 sn (çekişme 17,2 ·
    cins 3,6 · kalan 4,7 · komşu gövde 22 · talep 24 · parça 53), rusya 21,9 sn (çekişme 12,2 · cins 6,0).
    Yavaş satırların toplamı son iki saatin ≈ %17'si [TAHMİN: 232 × ~23 sn]; yavaşlamanın çoğu eşiğin
    altındaki orta boy devletlerde (ortalama ≈ 2,4 sn/hesap), ayrıntısı günlükte yok.
    `DUVAR AŞILDI` 0; bütün `.err` 0 bayt. Bellek: işçi başına çalışma kümesi 1,75–1,83 GB (00:43'te
    1,79–1,82: BÜYÜMÜYOR), özel 2,44–2,49 GB (2,22–2,26 idi); boş RAM 9,6 GB, boş commit 31,9 GB.
    Önbelleğe yazım sürüyor: WAL değişim saati 02:44:53; salt okuma dizin sayımı (02:44:53) `dolgu2_kesit`
    4.588 · `dolgu2_devlet` 166.498 · `dolgu2_talep` 12.011 (eski koşuların kayıtları dahil; sonraki nöbette
    fark alınıp işçilerin "devlet hesap" toplamıyla kıyaslanacak: aynı devleti iki işçinin hesaplama payı
    böyle ölçülür, şimdilik ölçülmedi).
    Kalan [TAHMİN, güvenilmez]: 112 dilim × 2.000–4.000 sn / 4 işçi ≈ 16–31 sa ⇒ Pazar 19:00 – Pazartesi
    10:00 arası; ardından tek süreçli son geçiş. Pazartesi 09:00 mesaisine taşma olasılığı var; Pazar akşamı
    nöbetlerinde netleşir, taşarsa 08:43'te işçi sayısı düşürülür. Karar: müdahale yok. Hızlandırmanın gerçek
    yolu çekişme döngüsü; onu değiştirmek devlet kayıtlarının tuzunu değiştirir (Ⓑ sıfırdan + eşitlik kanıtı),
    kalan süreye göre bu koşuda değmez. Bu koşunun `[yavas]` satırları o düzeltmenin profilidir.
  - **29.11 03:05–04:11 Ⓑ YAVAŞLIK TESPİTİ** (Emre: "sıkıntıları hataları tespit et, sonra giderelim").
    Yöntem: koşuya dokunmadan beşinci bir süreçte kesit 2041 (1617-02-27, 311 gövde) önbelleğe yazmadan
    yeniden hesaplandı (`profil_b.py`, `profil_dev.py`; günlükler `PROFIL-B-2041-1129.log`,
    `PROFIL-DEV-2041-1129.log`). Ölçüm boş bir mantıksal çekirdekte, işçilerle yan yana alındı: mutlak
    süreler işçilerinkinden uzun olabilir, oranlar geçerlidir. Hepsi [ÖLÇÜLDÜ].
    - **Zaman nereye gidiyor:** soğuk kesitte 307 devlet hesabı 368,5 sn; çekişme 256,1 sn (%70), cins
      26,2 sn, kalan 86,2 sn. GEOS çağrısına göre: kesişim 176,5 sn (2.866 çağrı), birleşim 103,9 sn
      (2.149), fark 67,4 sn (1.229); üçü toplam sürenin %91'i. Kesit başı sabit yük 0,17 sn (ihmal).
    - **Yoğunlaşma:** 4 devlet (OSMANLI 37,0 · danimarka 24,4 · ispanya 22,9 · rusya 22,3 sn) sürenin %29'u;
      12 devlet %54'ü; 59 devlet %86'sı. Kalan 248 devlet toplam 52 sn.
    - **Kusur 1 — dev devlet her kesitte baştan hesaplanıyor.** Ardışık 7 kesitte (2042–2048) kesit başına
      5–67 hesap (ortalama 26), 0,4–239 sn (ortalama 104 sn). Ağır kesitlerin hepsinde aynı devler yeniden
      hesaplandı (OSMANLI 31–32 sn, danimarka 24–25, rusya 22–24, ispanya 23, isvec 20). Sebep: önbellek birimi
      BÜTÜN devlet; anahtarında 1 sıçrama komşuların hepsi var (OSMANLI: 21 gövde + 23 talep komşusu).
      Komşulardan biri değişince devletin 50 parçasının hepsi yeniden üretiliyor, değişiklik tek köşede olsa da.
    - **Kusur 2 — boşa giden kesişimler.** Talep komşularının yarısından çoğu çekişme üretmiyor ama tam
      fiyatı ödeniyor: OSMANLI 23 komşunun 12'si boş/eşik altı (9,8 sn boşa, dolu olanlar 9,3 sn); ispanya
      40'ın 30'u (10,7 sn boşa, dolu 4,1 sn); almanya 42'nin 34'ü (4,5 / 2,1 sn); lehistan 19'un 18'i (2,8 /
      0,1 sn). Her `t ∩ ham_j` çağrısı, sonuç ne olursa olsun iki geometrinin BÜTÜNÜNÜ işliyor (OSMANLI'da
      çağrı başına ≈0,8 sn; t 30.822 köşe).
    - **Kusur 3 — küçük devlet dev komşusunun bedelini ödüyor.** kartli-kralligi: kendi talebi 707 köşe, hesap
      3,9 sn; bunun 1,65 sn'si çekişen komşu taleplerinin (58.579 köşe) tümünün birleşimi, 1,24 sn'si o
      birleşimin çıkarılması, 0,72 sn'si dev taleplerle 4 kesişim. Aynı kalıp: yupik 4,0 sn (1.612 köşe),
      don-kazak 3,7 sn (1.239 köşe). Seçenek S1 (özel = t − ∪ort_j; ort_j zaten hesaplı ve küçük) aynı adımı
      kartli'de 2,89 → 0,04 sn, don-kazak'ta 2,56 → 0,09 sn, rusya'da 7,25 → 2,05 sn yapıyor.
    - **Sonuç eşitliği:** S1 ve S2 (çift cebiri: ham_i ∩ ham_j − yerel B) eski sonuçla alan olarak aynı
      (simetrik fark 0,000000 km², 12 devlet), ama köşe dizisi bit bit aynı DEĞİL (yalnız yupik aynı). Yani
      bu yeniden yazımlar `dolgu.js` eşitliğini kendiliğinden garanti etmez; dilim sınavı şart.
    - **Çürüyen şüphe:** işçiler aynı devleti iki kez hesaplıyor olabilir diye bakıldı. Tek süreçli ardışık
      hesapta kesit başına 26 hesap; işçilerde dilim 103 (kesit 2041–2060) 439 hesap = 22/kesit. Mükerrer
      hesap görünmüyor; yavaşlık paylaşımdan değil, hesabın kendisinden.
    - **Kalan süre güncellendi** [TAHMİN, güvenilmez]: 02:39 → 04:09 arasında 7 dilim (4,7 dilim/sa; profil
      süreci bir mantıksal çekirdek kullandı, etkisi ölçülmedi). 04:09'da 110/215. Bu hızla kalan 105 dilim
      ≈ 22 sa; sonraki yüzyıllar daha ağırsa 2 günü bulur ve Pazartesi mesaisine taşar.
    - **Düzeltme sırası (öneri):** (D1) çekişme adımını parça ölçeğine indir: talepleri poligon parçalarına
      ayırıp yalnız kutusu değen parçaları kesiştir, özel alanı ∪ort_j ile çıkar; kusur 2 ve 3'ü kapatır,
      beklenen kazanç toplam sürede ≈2 kat [TAHMİN: çekişme %70'in çoğu]. (D2) önbellek birimini devletten
      parçaya indir; kusur 1'i kapatır, artımlı kesitte asıl kazanç buradadır, daha büyük iş. İkisi de devlet
      kayıtlarının tuzunu değiştirir (kapanış kayıtları kalır) ⇒ Ⓑ baştan; kabul ölçütü dilim sınavında
      `dolgu.js` bayt eşitliği, tutmazsa farkın büyüklüğü beyan edilir.
  - 🔴 **Emre, 29.11 ~04:13: "Koşu bitince iniş ve yayın yap."** Koşu kesilmez; D1/D2 düzeltmeleri koşu ve iniş
    bitene kadar BAŞLATILMAZ (işçilerden çekirdek çalmasın). Ⓑ bitip `data\dolgu.js` yazılınca aynı oturum
    onay beklemeden `KOSU-YAYIN.md` iniş zincirini koşu ağacında yürütür (yay ×4 + on-dilim → `coz-c` ×2 →
    `uret_devirler` · `uret_bolge_pencere` · `renk_olc` · `uret_altlik` → `uret_bekleyenler` · `paketle yenile` ·
    `surum_damgala` · `kosu_damga.js` → dosyaları adıyla commit). HAVVA `push_kapisi` koşturmaz (Emre, 16.11):
    iniş dalı `origin`e itilir, dal + commit + denetim özeti KASA'ya bildirilir; yayın KASA'nın kapısından geçince
    olur. Ön denetim [ÖLÇÜLDÜ, 04:14]: koşu tabanı be618bf23 `origin/main`in atası; `main` 1.053 commit ileride
    (`data/` altında 641 dosya değişmiş) ama motor tuz dosyaları (`uret_petek` · `renkler` · `girdi` ·
    `motor_onbellek` · `gun` · `dolgu`) taban ile `main` arasında AYNI. Çıktı bayat doğacak (kural: yine de
    yayınlanır); rebase çatışması beklenir (`altlik.js`, `paket_kunye.json`, `index.html`: zincirdeki çözüm).
    Ölçülmedi: `dolgu.js`in iniş zincirindeki yeri (hangi `yay` hedefi / paket), koşu numarası (Koşu 41?).
  - **29.11 04:43 nöbeti** [ÖLÇÜLDÜ]: dilim 112/215 tamam, 116 alınmış (kesit ≈2.240/4.290; hesap 1676'ya geldi).
    Dört işçi canlı, her biri 20.825–20.829 sn işlemci (5 sa 49 dk'da %99,4). Yavaşlama sürüyor: 02:39 → 04:39
    arasında 9 dilim (4,5 dilim/sa); dilim süresi 17. yüzyıl ortasında 1.477–3.599 sn (dilim başına 499–835
    hesap). Toplam 86.632 işçi-saniyesi, 46.218 devlet hesabı; son iki saatte 6.946 hesap 29.856 sn =
    **4,3 sn/hesap** (0,91 → 2,85 → 4,3), toplam verim 0,96 hesap/sn. `[yavas]` 695 satır: OSMANLI 228,
    danimarka 134, rusya 124, ispanya 76, ingiltere 52, isvec 34, fransa 34, inuit 13. `DUVAR AŞILDI` 0;
    bütün `.err` 0 bayt. Bellek: işçi başına çalışma kümesi 1,96–2,01 GB (≈ +0,1 GB/sa), özel 2,64–2,68 GB;
    boş RAM 8,9 GB, boş commit 31,4 GB.
  - **04:44 İŞÇİ SAYISI 4 → 6** (karar bende; koşu kesilmedi, sürdürüldü). Gerekçe: 4 fiziksel çekirdek dolu
    ama 8 mantıksal çekirdeğin 4'ü boş (yük %37–54); dilim süresi 45–60 dk'ya çıktı, bu hızla kalan 103 dilim
    ≈ 26 sa ve Pazartesi mesaisine taşıyor. Profil süreci beşinci süreç olarak koşarken OSMANLI hesabı 31–37 sn
    sürdü, işçilerde 25 sn: paylaşılan çekirdekte süreç başına hız ≈ %70–80 ⇒ mantıksal çekirdeklerin toplam
    verime katkısı beklenir [TAHMİN, doğrudan ölçülmedi]. 8 işçi belleğe sığmaz (8 × 2 GB + büyüme).
    Uygulama [ÖLÇÜLDÜ]: 04:43:5x kendi nöbetçi ağacım durduruldu (PID 13660 → 1756 → 4 işçi; `taskkill /T`),
    04:44:19 aynı komut `DOLGU_ISCI=6` ile başlatıldı: nöbetçi PID **15184**, eşgüdümcü PID **15600**, işçiler
    **22324, 23348, 9384, 3256, 7772, 21612**, iş dizini `_dolgu_anlik\_isit\1129-044420-15600\`. İşçiler hazır
    112 dilimi (2.240 kesit) **30 saniyede** geçti (dilim başına 2–3 sn, devlet hesap 0, hazır kesit 20) ve
    04:44:50'de 113–118. dilimlere başladı: durdur-sürdür bedeli ≈ 1 dk; yarım kalan dilimlerin devlet
    kayıtları önbellekte. 10 sn'lik örnek: altı işçi 9,6–10,0 sn işlemci (makine yükü %68); işçi başına
    çalışma kümesi 1,35–1,38 GB; boş RAM 8,0 GB. Eski günlükler: `olcum\dolgu_4isci-1129-0445.out`,
    `olcum\nobet_4isci-1129-0445.log`; eski iş dizini `_isit\1128-225353-1756\` yerinde.
    Kazanç sonraki nöbette ölçülecek: yeni iş dizinindeki "devlet hesap" toplamı / geçen süre, 0,96 hesap/sn
    ile kıyaslanır; %10'dan az kazanç çıkarsa 4 işçiye dönülür. Yan bulgu: 2.240 hazır kesit 30 sn'de
    okunduğuna göre tek süreçli son geçiş dakikalar sürer.
  - **29.11 06:43 nöbeti (6 işçi, 2 saat).** [ÖLÇÜLDÜ] Dilim **120/215** tamam (alınan 126; kesit ≈ 2.400/4.290),
    hesap 1715'te. Altı işçi canlı, her biri 7.130 sn'de 7.081–7.083 sn işlemci (%99); makine yükü %68.
    `.err` dosyalarının hepsi 0 bayt, `DUVAR AŞILDI` 0, `data\dolgu.js` henüz yok.
    - **6 işçinin kazancı ≈ +%15–17 (4'e dönülmedi).** Aynı çağda kıyas: (a) dilim başına sn/hesap, 4 işçi
      dilim 109–112 = 4,38 · 3,99 · 4,60 · 4,21 (ort. 4,30); 6 işçi dilim 116 (ilk tam dilim) = 5,49 ⇒ işçi başına
      yavaşlama ×1,28, toplam verim 1,5/1,28 = ×1,17. (b) Aynı dilimlerde (113–116) `[yavas]` ortalamaları, 4 işçinin
      yarım bıraktığı kısım → 6 işçinin tamamladığı kısım: danimarka 33,6 → 41,2 · fransa 25,3 → 34,4 ·
      ingiltere 29,2 → 41,0 · ispanya 24,8 → 31,8 · rusya 23,6 → 30,0 · isvec 29,4 → 34,6 · OSMANLI 26,7 → 31,7 sn
      (×1,2–1,4; 20 sn eşiği ortalamaları yukarı çeker, oran yaklaşıktır). Mutlak verim: 6 işçi ≈ 1,0 hesap/sn.
    - **Çağ pahalılaşıyor.** 6 işçi dilimleri: 113: 1.209 sn/171 hesap (11 hazır) · 114: 1.065/180 (13 hazır) ·
      115: 1.964/343 (9 hazır) · 116: 3.672/669 · 117: 4.165/712 · 118: 5.858/1.111 · 119: 5.075/782 ·
      120: 5.746/946. Dilim başına hesap 669 → 946–1.111 (ortalama 413'tü), sn/hesap 5,3–6,5. `[yavas]` 568 satır:
      ispanya 127 · rusya 119 · fransa 83 · danimarka 76 · ingiltere 66 · isvec 49 · inuit 34 · OSMANLI 12;
      dilim 117–120'de fransa ort. 62,3 sn, ingiltere 50,3 sn (en uzun görülen: fransa 80,2 sn, çekişme 67,2).
    - **Bellek:** işçi başına çalışma kümesi 1,70–1,78 GB (04:45'te 1,35–1,38; ≈ +0,18 GB/sa), özel 2,13–2,23 GB;
      boş RAM 8,0 → 6,6 GB (≈ −0,7 GB/sa). Bu eğimle 4 GB eşiğine ≈ 10:15'te iner ⇒ 08:43 nöbetinde önleyici
      durdur-sürdür (1 dk, iş kaybı yok).
    - **Kalan süre [TAHMİN]:** kalan 95 dilim; bugünkü hızla (≈ 3,8 dilim/sa) ≥ 25 sa, çağ pahalılaştıkça
      30–40 sa olası. Pazartesi 09:00 mesaisine taşması beklenir; günlüğün "tahminî kalan 1,5 sa"i yanlıştır.
  - **29.11 08:43 nöbeti (6 işçi, 4 saat).** [ÖLÇÜLDÜ] Dilim **129/215** tamam (113–130, 128 hariç; kesit ≈ 2.580/4.290),
    hesap 1775'te; iki saatte 9 dilim (4,5 dilim/sa). Dilim 122–130: 3.404–6.731 sn, 623–1.034 hesap,
    5,4–7,4 sn/hesap. Altı işçi 14.330 sn'de 14.238–14.241 sn işlemci (%99); `.err` 0 bayt. `[yavas]` 1.188 satır:
    ispanya 246 · rusya 203 · ingiltere 187 · fransa 168 · danimarka 165 · isvec 86 · inuit 71 · OSMANLI 42 ·
    qing-hanedani 20 (yeni).
    - 🔴 **KUSUR (p): `DUVAR AŞILDI` ilk kez görüldü (kabul ölçütü 0).** Dilim 126'dan (kesit ≈ 2.517, 1751) itibaren
      HER kesitte iki satır: `danimarka paylasim 1.2 km²` ve `isvec paylasim 14.8 km²` (08:43'e kadar 104'er satır;
      dilim 126: 8, dilim 127/129/130: 40'ar). Eski 4 işçi günlüklerinde 0. [KOD] sayaç `dolgu.py:1405–1423`:
      duvar `_devlet_hesap`ta atamalardan çıkarılıyor (1166–1183), ama parça SONRADAN yakınlaştırma + sadeleştirme
      + koridor kırpmadan geçiyor; sayaç bu son hâli ölçüyor. Tarih 1751 Strömstad sınır antlaşmasına (Norveç–İsveç
      hattı) denk geliyor [TAHMİN: hat kimliği ölçülmedi]. Büyüklük: ~1.600 km'lik hat boyunca toplam 16 km²
      (ortalama ≈ 10 m genişlik) ⇒ haritada görünmez mertebede; koşuyu anlamsız kılmaz. **Karar: not et, sürdür.**
      Düzeltme (duvarı sadeleştirmeden SONRA bir kez daha çıkar) `_devlet_hesap` kaynağını, dolayısıyla devlet tuzunu
      değiştirir (Ⓑ baştan) ⇒ D1/D2 ile aynı partide, iniş sonrası. Son geçişin "Ⓑ dolgu DUVAR: aşan N parça"
      satırı 0 ÇIKMAYACAK; iniş raporuna beyan edilecek.
    - **Bellek eşiği aşıldı ⇒ durdur-sürdür (08:43:50 → 08:44:16).** İşçi başına çalışma kümesi 2,24–2,38 GB, özel
      2,72–2,87 GB (4 saatte +1,2 GB; ≈ +0,3 GB/sa, 06:43 tahmininden hızlı); boş RAM 3,0 GB (eşik 4). Yalnız kendi
      ağacım durduruldu (`taskkill /T /F /PID 15184`: 15184, 15600 ve altı işçi); kalan süreç 0, boş RAM 16,1 GB.
      Aynı komutla yeniden başlatıldı + **`--ortam DOLGU_DEVLET_ONB=2000`** (bellek içi devlet önbelleği tavanı
      6000 → 2000; [KOD] `dolgu.py:854–860` "yalnız hız; sonucu etkilemez", tuzda değil). Amaç: büyümenin kaynağı
      bu LRU mu, sınamak (kusur o); tavan dolunca bellek düzleşirse kaynak odur. Yeni nöbetçi PID **9756**,
      eşgüdümcü **1960**, işçiler **17556, 5132, 2336, 12736, 21204, 10936**; iş dizini
      `_isit\1129-084417-1960\`; hazır 129 dilim 40 sn'de geçildi (08:44:58'de 135 dilim alınmış). 08:45:25:
      işçi başına çalışma kümesi 1,36–1,45 GB, özel 1,59–1,90 GB, boş RAM 7,7 GB. Yedek:
      `olcum\dolgu_6isci-1129-0845.out`, `olcum\nobet_6isci-1129-0845.log`; günlük `olcum\kos4.out/.err`.
    - **Kalan süre [TAHMİN]:** 86 dilim; 4,5 dilim/sa ile ≈ 19 sa (Pazartesi ≈ 04:00), çağ pahalılaşırsa 25–30 sa.
  - **29.11 10:43 nöbeti (6 işçi, 6 saat).** [ÖLÇÜLDÜ] Dilim **138/215** tamam (kesit ≈ 2.760/4.290), hesap 1803'te;
    iki saatte yine 9 dilim (4,5 dilim/sa). Dilim 131–138: 1.416–5.626 sn, 193–868 hesap, 4,1–8,4 sn/hesap.
    Altı işçi 7.130 sn'de 7.079–7.081 sn işlemci (%99); `.err` 0 bayt. `[yavas]` (2 saatte): ingiltere 122 ·
    ispanya 96 · danimarka 86 · rusya 78 · fransa-cumhuriyet 65 · ingiliz-kuzey-amerika 62 · abd 47 · isvec 43 ·
    qing-hanedani 39 · inuit 35; en uzun: rusya 112,5 sn (çekişme 79,1 · komşu gövde 21 · talep 28 · parça 106).
    - **Kusur (p) genel çıktı:** `DUVAR AŞILDI` artık yalnız Danimarka–İsveç değil. 2 saatteki satırlar:
      danimarka 1,2 km² ×214 · isvec 14,8 ×178 · isvec 16,7 ×36 · danimarka 2,8 ×36 · fransa-cumhuriyet 14,0 ×36 ·
      fransa-cumhuriyet 12,2 ×4 · fransa-cumhuriyet 3,3 ×6 · habsburg 2,7 ×12. Hepsi `paylasim` cinsi, en büyüğü
      16,7 km². Karar değişmedi: not et, sürdür; düzeltme iniş sonrası (duvarı sadeleştirmeden sonra yeniden çıkar).
    - **Bellek: `DOLGU_DEVLET_ONB=2000` yetmedi ⇒ ikinci durdur-sürdür (10:43:30 → 10:43:47).** İki saatte işçi
      başına özel 1,6 → 2,63–2,90 GB (≈ +0,55 GB/sa; önceki dört saatte +0,3 GB/sa), boş RAM 7,7 → 3,3 GB.
      Sınama SONUÇSUZ: bir işçi iki saatte ≈ 1.100–1.500 kayıt ekliyor [TAHMİN: 26 kesit × yeni anahtarlar], tavan
      2000'e hiç ulaşılmadı. Kayıt başına ≈ 0,8 MB [TAHMİN] ⇒ varsayılan 6000 tavanı işçi başına ≈ 5 GB demek
      (**kusur (o)'nun olası kaynağı**). [KOD] `dolgu.py:991–1003` gerçek LRU (`move_to_end`); bir kesitte ≈ 310–350
      gövde var ⇒ **`DOLGU_DEVLET_ONB=500`** ile yeniden başlatıldı (o anki kesitin tamamı bellekte kalır, hız
      kaybı beklenmez). Yeni nöbetçi PID **12220**, eşgüdümcü **5356**, işçiler **21776, 12928, 9624, 7656, 2532,
      2568**; iş dizini `_isit\1129-104349-5356\`; hazır 138 dilim 50 sn'de geçildi. 10:44:44: işçi başına özel
      1,49–1,54 GB, boş RAM 8,0 GB. Tavan 500 ≈ 1 saatte dolar; bellek 12:43'te düzleşmişse kaynak bu LRU'dur,
      büyüme sürüyorsa değildir (öteki adaylar: `_OZ_ONB`, `_CIFT_G`, `_CIFT_T`, `_DELIK_ONB`, `_GEO_ONB`).
      Ara güvence: boş RAM 4 GB altına inerse haber veren arka plan bekçisi kuruldu (model çalışmaz, yalnız bekler).
      Yedek: `olcum\dolgu_6isci-1129-1045.out`, `olcum\nobet_6isci-1129-1045.log`; günlük `olcum\kos5.out/.err`.
    - **Kalan süre [TAHMİN]:** 77 dilim; 4,5 dilim/sa ile ≈ 17 sa (Pazartesi ≈ 04:00).
  - **Emre, 29.11 ~10:50 (tasarım talimatı, mesaj yarım geldi):** "haritanın en doğru en etkili en verimli ve en
    hızlı çizimini sağlayabilmek için gereken ne var ise yapacaz. 1 mümkünse tüm dünyayı karalara göre parçalara
    bölelim. avrupa" (liste "avrupa"da kesildi; devamı bekleniyor). İlk ölçüm [ÖLÇÜLDÜ, `motor_kara.geojson`,
    koşu ağacı, salt okuma]: 8.372 bağlı kara parçası, toplam 103,2 milyon km²; en büyük üçü Afrika-Avrasya
    54,0 milyon (%52,3) · Amerika 27,3 milyon (%26,5) · Avustralya 6,8 milyon (%6,6); 100.000 km²'den büyük 42,
    10.000'den büyük 128 parça. ⇒ Deniz, kıtalar arası sömürge imparatorluklarını (ispanya, ingiltere, danimarka,
    fransa: bugünkü `[yavas]` listesinin başı) kendiliğinden böler; Avrupa ise Afrika-Avrasya parçasının içindedir,
    ayrılması için dikiş hattı gerekir (rusya, OSMANLI hattı aşar). D2 (önbellek birimini devletten parçaya indir)
    ile aynı yönde; iniş sonrası işi.
  - **29.11 12:13 bellek bekçisi uyandırdı; ÜÇÜNCÜ durdur-sürdür, artık OTOMATİK.** [ÖLÇÜLDÜ] Boş RAM 12:13:23'te
    3,94 GB; `DOLGU_DEVLET_ONB=500` ile 1,5 saatte işçi başına özel 1,5 → 2,42–2,79 GB (≈ +0,73 GB/sa; önceki
    turdan da hızlı). **Sonuç: devlet LRU'su büyümenin kaynağı DEĞİL** (tavan 500 ilk yarım saatte dolar, eğim
    düşmedi). [KOD] elenen bir aday daha: `_OZ_ONB` yalnız gövde/duvar/kara nesneleriyle çağrılıyor, bunlar anlık
    görüntüden paylaşılan nesneler (11.962 aralık), kesit başına yeni nesne üretmiyor. Kalan adaylar (ölçülmedi):
    `_TALEP_ONB` (1.200 kapanış geometrisi), `_BOLGE_ONB` (1.200 hazırlanmış bölge), `_DELIK_ONB` (20.000'e kadar
    hazırlanmış delik birleşimi), `_CIFT_G`/`_CIFT_T` (3'er milyon çifte kadar), GEOS/yığın parçalanması. Kusur (o)
    AÇIK; asıl ölçüm iniş sonrası (`tracemalloc` + önbellek boyları tek işçide).
    - İlerleme: dilim **144/215** (hesap 1818'de); 1,5 saatte 6 dilim (139–144: 1.900–3.471 sn; 196–537 hesap;
      4,7–13,3 sn/hesap; 139–141'de hesap az ama süre uzun: sebebi ölçülmedi, tavan 500'ün diskten okuma payı olabilir
      ⇒ tavan 2000'e geri alındı).
    - **Yeni araç `denetim/KOSU-SORUSTURMA-1127/dongu_kos.py`:** nöbetçi komutunu sarar; 30 sn'de bir kullanılabilir
      belleğe bakar; art arda 3 ölçüm 3,5 GB'ın altındaysa (ve tur en az 20 dk sürdüyse) YALNIZ kendi başlattığı
      ağacı durdurur, aynı komutu yeniden başlatır; nöbetçi kendiliğinden biterse (koşu bitti/hata) çıkış koduyla
      biter, yeniden başlatmaz. Günlük `olcum\dongu.log` (+ tur başına `dongu.log.turNN.out/.err`).
      12:15:15 eski ağaç (12220) durduruldu, 12:15:23 döngü başladı: döngü görevi `bglor5y99`, tur 1 nöbetçi
      (py başlatıcı) PID 23304 → olcum_kos PID 1296 → eşgüdümcü **11268**; iş dizini `_isit\1129-121524-11268\`;
      hazır 144 dilim 50 sn'de geçildi (150 dilim alınmış), `.err` 0 bayt. Ortam: 6 işçi, blok 20,
      `DOLGU_DEVLET_ONB=2000`. Yedek: `olcum\dolgu_6isci-1129-1225.out`, `olcum\nobet_6isci-1129-1225.log`.
    - Bedel hesabı: tur ≈ 1,5 sa, yeniden başlatma ≈ 1 dk ⇒ kayıp ≈ %1 (yarım kalan devlet hesapları hariç,
      ölçülmedi). ⚠️ Eşgüdümcü ve işçi PID'leri artık her turda değişir; güncel PID `olcum\nobet.log`dan okunur.
  - **29.11 12:43 nöbeti + bellek için KAYNAK DENEMESİ (12:44–12:51).** [ÖLÇÜLDÜ] Dilim 147/215 (12:43), hesap
    1832'de; `.err` 0 bayt; `[yavas]` (28 dk): rusya 30 · ingiltere 29 · OSMANLI 16 · abd 13 ·
    ingiliz-kuzey-amerika 13; duvar aşımı: fransa-cumhuriyet 14,0 / 12,2 / 12,7 km², habsburg 2,7 km².
    - **Gözlem:** 12:15 turunda işçi başına özel bellek 28 dakikada 1,5 → 2,25–2,54 GB oldu (boş RAM 15,8 → 5,2 GB).
      Büyüme turun BAŞINDA hızlı, sonra yavaş ⇒ sızıntı değil, DOLAN tavanlı önbellek davranışı. [KOD] iki aday
      1.200 tavanlı: `_TALEP_ONB` (kapanış geometrileri; `dolgu.py:159–161`, FIFO) ve `_BOLGE_ONB` (hazırlanmış
      bölgeler; 872–916, LRU). Bir kesitte ≈ 350 gövde canlı; tavan 1.200 ≈ 20 kesitlik birikim. Çağ ilerledikçe
      geometri büyüdüğü için aynı tavan daha çok bellek tutuyor [TAHMİN: kayıt çifti başına ≈ 1,5 MB ⇒ 1.200'de
      işçi başına ≈ 3,1–3,3 GB, altı işçi makineye sığmaz].
    - **Değişiklik (tuzsuz):** `arac/dolgu.py`de iki tavan ortamdan ayarlanır yapıldı: `_BOLGE_TAVAN` ←
      `DOLGU_BOLGE_ONB` (varsayılan 1200), `_TALEP_TAVAN` ← `DOLGU_TALEP_ONB` (yoksa eski
      `MOTOR_DOLGU_ONBELLEK`, varsayılan 1200). İkisi de modül düzeyi atama; tuza giren işlev kaynakları
      değişmedi. Doğrulama `denetim/KOSU-SORUSTURMA-1127/tuz_oz.py` (modülü içe aktarmadan aynı özet): önce = sonra,
      `_TALEP_ADLAR` cb995dd67fc5…, `_DEVLET_ADLAR` bbdc122476fa… Önceki dosya: `olcum\dolgu_py-1129-1250-onceki.py`.
    - **Bir yanlış adım (5 dk kayıp):** ilk denemede `--ortam MOTOR_DOLGU_ONBELLEK=600` verdim; nöbetçinin ön
      denetimi "MOTOR_ ile başlıyor (tuzu değiştirir) — BAŞLATILMADI" diye reddetti (çıkış 4, 12:45:05). Koruma
      doğru çalıştı; `DOLGU_TALEP_ONB` adı bunun için eklendi. Koşu 12:44:55–12:50:37 arası durdu.
    - **Yeni kurulum (12:50:37):** döngü görevi `bpnpdepoo`, günlük `olcum\dongu3.log`, eşik 3,0 GB; nöbetçi
      PID 6844 → olcum_kos 22340 → eşgüdümcü **1208**; iş dizini `_isit\1129-125038-1208\`; ortam: 6 işçi, blok 20,
      `DOLGU_DEVLET_ONB=1000`, `DOLGU_BOLGE_ONB=600`, `DOLGU_TALEP_ONB=600`. Hazır 148 dilim 55 sn'de geçildi
      (154 dilim alınmış), `.err` 0 bayt. **Sınanacak (14:43):** `dongu3.log`da yeniden başlatma var mı; işçi
      belleği ≈ 2,2 GB'ta düzleşti mi; sn/hesap kötüleşti mi (tavan canlı gövde sayısından küçükse diskten okuma
      artar). Bellek düzleşmediyse kaynak başka yerdedir.
  - **29.11 14:43 nöbeti** [ÖLÇÜLDÜ, HAVVA, `olcum\nobet.log` + iş dizini `1129-125038-1208`]: Ⓑ **dilim 156/215**
    (hesap 1855'te), 6/6 işçi canlı, her biri 12 sn'de 12,0 sn işlemci (askı yok, öncelik Normal), `.err` 0 bayt,
    uyarı/Traceback yok. İki saatte 148 → 156 = **4,2 dilim/sa** (öncekiyle aynı).
    - **Tavan 600 sınaması, hız:** bu turun dilimleri 7,70–8,89 sn/hesap (151–156; dilim başına 233–582 hesap);
      önceki turun kuyruğu (tavan 1200) 8,28–9,13 sn/hesap (147, 149). **Yavaşlama yok.**
    - **Tavan 600 sınaması, bellek: KESİN DEĞİL.** `dongu3.log`da yalnız "TUR 1 BAŞLADI": döngü yeniden
      başlatmadı (boş RAM en düşük 3,2 GB, 14:26; eşik 3,0). İşçi çalışma kümesi toplamı 9,5 (12:56) → 11,0 (13:16)
      → 11,9 (13:36) → 12,3 (13:51) → 12,8 (14:11) → 13,1 (14:21) → 13,0 GB (14:31): artış giderek yavaşlayıp son
      15 dakikada durdu (düzleşme görüntüsü). İşçi özel belleği 14:43'te 2,51–2,74 GB (113 dk'da; tavan 1200'lü
      10:43 turu 90 dk'da 2,4–2,8 idi). Yani aynı düzeye daha geç varıldı ve eğim sıfıra yaklaştı, ama bir tur
      daha görmeden "çözüldü" denmez.
    - **Çalışma kümesi kırpıldı (14:31–14:36):** işçi çalışma kümesi toplamı 13,0 → 7,3 GB, boş RAM 3,8 → 7,1 GB;
      özel bellek değişmedi (2,5–2,7 GB) ⇒ Windows sayfaları sayfa dosyasına aldı, süreç küçülmedi. Kimin
      tetiklediği ölçülmedi. İşçiler kırpmadan sonra da %100 işlemcide; hıza etkisi görülmedi.
    - **Kusur (p) DUVAR AŞILDI büyüdü:** bu turda 1.763 satır. En büyükler: rusya `bosluk` **107,3** ve 99,4 km²,
      rusya `paylasim` 67,1 ve 50,4, sardinya-piyemonte `paylasim` 35,8 / 34,0, nikaragua-cumhuriyeti 17,7,
      abd `bosluk` 14,5, fransa-cumhuriyet 14,0 (437 kesitte), habsburg 2,7 (398 kesitte), qing-hanedani 12,5.
      Önceki en büyük 16,7 km² idi; artık hem `paylasim` hem `bosluk` cinsinde. Harita ölçeğinde hâlâ küçük
      (107 km² ≈ 10 × 10 km), koşuyu anlamsız kılmıyor ⇒ **sürdür**; düzeltme `_devlet_hesap`ı (tuzu) değiştirdiği
      için iniş sonrası. İniş raporunda beyan edilecek.
    - **Yavaş devletler (bu tur):** ingiltere 93, rusya 72, abd 70, fransa-cumhuriyet 65, ingiliz-kuzey-amerika 61,
      dene 42, qing-hanedani 37, inuit 31, OSMANLI 30. En uzun tek hesap rusya **142,6 sn** (önceki 112,5).
    - **Kalan [TAHMİN]:** 59 dilim; dilim başına 550–600 hesap × 8,5 sn ÷ 6 işçi ≈ 13 sa, çağ pahalılaşırsa 18 sa
      ⇒ bitiş Pazartesi 04:00–09:00 arası. Mesaiye taşma olasılığı gerçek; 08:43 nöbetinde mesai ayarı kurulacak.
  - **29.11 16:43 nöbeti** [ÖLÇÜLDÜ, HAVVA, `olcum\nobet.log` + iş dizini `1129-125038-1208`]: Ⓑ **dilim 164/215**
    (hesap 1877'de), 6/6 işçi canlı, her biri 10 sn'de 9,9–10,0 sn işlemci, öncelik Normal, `.err` 0 bayt, uyarı
    yok. İki saatte 156 → 164 = **4,0 dilim/sa**. `dongu3.log`da hâlâ yalnız "TUR 1 BAŞLADI" (yeniden başlatma yok;
    tur 3 sa 53 dk'dır kesintisiz, önceki turlar 1,5–2 saatte eşiğe varıyordu).
    - **Bellek: tavan 600 büyümeyi yavaşlattı ama DURDURMADI.** İşçi özel belleği 2,51–2,74 GB (14:43) →
      2,91–3,36 GB (16:43) = işçi başına **+0,25 GB/sa** (tavan 1200'de +0,55–0,73). Boş RAM 4,9 GB, commit boşu
      23,9 / 53,7 GB; çalışma kümesi kırpılmış kalıyor (işçi başına 1,4–1,9 GB). ⇒ İki önbellek kaynağın bir
      parçasıydı, tek kaynak değil; kalan büyüme başka yerde (adaylar `_DELIK_ONB`, `_CIFT_G/T`, yığın
      parçalanması; ölçülmedi, iniş sonrası tek işçide `tracemalloc`). Bu eğimle eşiğe ≈ 1,5–2 saatte varılır;
      o zaman döngü kendiliğinden durdur-sürdür yapar (otomatik yol ilk kez sınanacak).
    - **Hız:** 157–164. dilimler 7,0–15,5 sn/hesap (ortalama ≈ 10,5; 148–156'da 7,7–8,9). İşçiler %100 işlemcide
      (bekleme yok) ve abd kapanışı 14,5 sn (1818) → 24,1 (1845) → 47,1 sn (1877) ⇒ artış çağın pahalılaşması
      görünüyor [TAHMİN; tavan 600'ün payı ayrıştırılamadı, sayaç yok].
    - **Kusur (p):** bu turda 4.331 DUVAR AŞILDI satırı; en büyük rusya `bosluk` 110,8 km² (107,3'ten). Sürdür.
    - **Kalan [TAHMİN]:** 51 dilim ÷ 4 dilim/sa ≈ 13 sa ⇒ bitiş Pazartesi ≈ 05:30; çağ daha da pahalılaşırsa
      mesaiye taşar.
  - **29.11 17:24 döngünün ilk OTOMATİK durdur-sürdürü** [ÖLÇÜLDÜ, `olcum\dongu3.log`]: "TUR 1: kullanılabilir
    2.70 GB < 3.0 ⇒ ağaç durduruldu (9 süreç) · 4.56 sa sürdü · durdurma sonrası 12.7 GB", aynı saniyede "TUR 2
    BAŞLADI: nöbetçi PID 19864". Yeni iş dizini `1129-172412-1380`, eşgüdümcü 1380, 6/6 işçi; hazır **167 dilim**
    geçildi, `.err` 0 bayt. `dongu_kos.py`nin yeniden başlatma yolu ilk kez gerçek koşuda sınandı: çalıştı.
    Tavan 600'lü tur 4,56 sa dayandı (tavan 1200'lü turlar 1,5–2 sa).
  - **29.11 17:31 MESAİ GEÇİŞ BEKÇİSİ kuruldu** (soru HAVVA sorumlu oturumundan geldi: 08:43 mesai ayarı yalnız
    bu oturumun uyanmasına bağlıydı). `mesai_gecis.py` (bu klasörde; arka plan görevi b37h8adx2; günlük
    `olcum\mesai_gecis.log`): **30.11 08:40**'ta döngü kökünün (python PID 15724, imza `dongu_kos.py`) ağacında
    2'den çok ağır süreç (özel > 500 MB) varsa ağacı durdurur, aynı komutu `DOLGU_ISCI=2` ve
    `dongu4-mesai.log` ile başlatır; 18:57'ye kadar 30 sn'de bir izlediği ağacın bütün süreçlerini IDLE işlemci +
    en düşük G/Ç önceliğine çeker; ≤ 2 ağır süreç varsa (tek süreçli son geçiş) yalnız önceliği düşürür; koşu
    önce bittiyse hiçbir şey yapmaz; 18:57'de öncelikleri Normal'e alıp çıkar (6 işçiye dönüş 18:43/20:43
    nöbetinde elle). **Sınama [ÖLÇÜLDÜ, sahte ağaçla iki yön]:** 3 ağır > 2 ⇒ eski ağaç (4 süreç) durdu, mesai
    komutu başladı, yeni ağaç IDLE (64), bitişte Normal (32); 2 ağır ≤ 2 ⇒ ağaca dokunulmadı, 3 süreç IDLE,
    bitişte Normal. Gerçek koşuda henüz tetiklenmedi. Ek güvence: tek seferlik cron 6149d2bf (30.11 08:47)
    geçişi denetler; HAVVA oturumundan 08:50'de salt okuma bakış istendi.
    - Oturum/uygulama kapanırsa: cron'lar ölür; döngü, işçiler ve bekçi aynı claude.exe (7056) ağacındadır,
      birlikte ölür ya da birlikte yaşarlar (hangisi, ölçülmedi). Ölürlerse ısıtma durumu diskte kalır.
    - **Yeniden başlatma komutu (mesai dışı, 6 işçi; mesaide `DOLGU_ISCI=2`):** `py <bu klasör>\dongu_kos.py
      --cwd C:/atlas-olcum-1128/olcum --log C:/atlas-olcum-1128/olcum/dongu5.log --esik-gb 3.0 --en-az-dk 20 --
      py C:/atlas-olcum-1128/olcum/olcum_kos.py --kok C:\atlas-olcum-1128 --olcer
      C:\atlas-olcum-1128\olcum\bellek_olc2.py --onbellek C:\atlas-onbellek --basla simdi --son 2026-12-02T08:00
      --dolgu-son 2026-12-02T08:00 --yalniz-dolgu --ortam
      DOLGU_MIRAS_MODUL=da2eb1500380ddd9776062a70fea4dc95e1347f73ed9d6d98b137517a3cb27c6 --ortam
      DOLGU_MIRAS_TALEP_KAYNAK=cb995dd67fc56079fdb99115ac0acd390e93feff0534fa12761fcf904a7c07d6 --ortam
      DOLGU_ISCI=6 --ortam DOLGU_BLOK=20 --ortam DOLGU_DEVLET_ONB=1000 --ortam DOLGU_BOLGE_ONB=600 --ortam
      DOLGU_TALEP_ONB=600`
  - **29.11 18:43 nöbeti** [ÖLÇÜLDÜ, HAVVA, `olcum\nobet.log` + iş dizini `1129-172412-1380`]: Ⓑ **dilim 173/215**
    (hesap 1897'de), 6/6 işçi canlı, her biri 10 sn'de 9,9–10,0 sn işlemci, `.err` 0 bayt, uyarı yok. 16:41 → 18:40
    arası 164 → 173 = **4,5 dilim/sa** (17:24 yeniden başlatması dahil). Döngü TUR 2'de, yeni durdurma yok;
    mesai bekçisi canlı (python PID 19512).
    - **Hız yeniden başlatmadan sonra arttı:** 169–173. dilimler 4,60–6,74 sn/hesap; aynı turun öncesinde
      157–164 7,0–15,5 idi. Çağ daha pahalı olduğu hâlde süre düştü ⇒ önceki turun sonundaki yavaşlamanın bir
      kısmı çağ değil, şişmiş süreçti (çalışma kümesi kırpılmış, sayfa dosyasından okuyan işçi) [TAHMİN; sayfa
      hatası sayılmadı]. Sonuç: durdur-sürdür yalnız bellek için değil hız için de yararlı; eşiği beklemeden
      2–3 saatte bir yenilemek denenebilir (şimdi dokunmuyorum, döngü zaten yapıyor).
    - **Bellek:** tur başından 79 dk sonra işçi özel 2,60–2,84 GB (çalışma kümesi 1,1–1,4), boş RAM 5,0 GB,
      commit boşu 24,4 / 53,7 GB.
    - **Kusur (p):** bu turda 4.120 DUVAR AŞILDI satırı; yeni en büyük **arjantin-cumhuriyeti `bosluk` 161,3 km²**,
      rusya `bosluk` 94,2. Sürdür; iniş sonrası.
    - **Yavaş:** en uzun tek hesap kanada 83,1 sn, ingiltere 81,4.
    - **Kalan [TAHMİN]:** 42 dilim ÷ 4,5 ≈ 9–10 sa ⇒ bitiş Pazartesi 04:00–05:00; 1914–1923 yoğun olduğundan
      mesaiye taşma olasılığı sürüyor (bekçi 08:40'ta hazır).
  - **29.11 20:43 nöbeti** [ÖLÇÜLDÜ, HAVVA, `olcum\nobet.log` + iş dizini `1129-172412-1380`]: Ⓑ **dilim 181/215**
    (hesap 1913'te; işçiler 182–187'de, sovyet-rusya göründü ⇒ 1917 sonrası başladı), 6/6 işçi canlı, her biri
    10 sn'de 9,9–10,0 sn işlemci, `.err` 0 bayt, uyarı yok. İki saatte 173 → 181 = **4,0 dilim/sa**. Döngü hâlâ
    TUR 2 (3 sa 19 dk), yeni durdurma yok; mesai bekçisi canlı (PID 19512).
    - **Hız tur yaşlandıkça düşüyor:** 169–173 4,60–6,74 → 174–177 7,26–9,38 → 178–181 8,42–11,16 sn/hesap. Çağın
      payı ile şişmiş sürecin payı ayrıştırılamıyor; 17:24 yeniden başlatmasından sonraki düşüş ikincisini
      düşündürüyor. Elle erken yenileme DÜŞÜNÜLDÜ, YAPILMADI: döngü kökünü öldürmeden turu yenilemenin yolu yok
      (nöbetçiyi öldürürsem döngü "kendiliğinden bitti" sayıp çıkar, bekçi de kökü kaybeder); boş RAM 3,9 GB ile
      eşiğe (3,0) yakın, döngü ≈ 1–2 saatte kendisi yapacak; kazanç ≈ 25 dk, üç elle adımın riskine değmez.
      İniş sonrası `dongu_kos.py`ye "en çok N saat" yenilemesi eklenebilir.
    - **Bellek:** işçi özel 2,73–3,27 GB (çalışma kümesi 1,2–1,8), boş RAM 3,9 GB, commit boşu 22,6 / 53,7 GB.
    - **Kusur (p):** bu turda 15.998 DUVAR AŞILDI satırı; en büyük arjantin-cumhuriyeti `bosluk` 161,3, rusya
      `bosluk` 105,1, sovyet-rusya `bosluk` 97,7 km². Sürdür; iniş sonrası.
    - **Yavaş:** en uzun tek hesap rusya 89,2 sn, sovyet-rusya 85,6.
    - **Kalan [TAHMİN]:** 34 dilim ÷ 4,0 ≈ 8,5 sa ⇒ bitiş Pazartesi ≈ 05:15; 1914–1923 yoğunluğu ile 07:00–09:00'a
      kayabilir.
  - **29.11 21:23 İNİŞ ÖN DENETİMİ** (genel koordinatör "MACBOOK AIR 29 KASIM" sordu; yalnız git okuması, koşuya
    dokunulmadı) [ÖLÇÜLDÜ, HAVVA, worktree `kosu-sorusturma-1127`, `origin/main` = ab9a9f535]:
    - **Taban:** koşu ağacı HEAD be618bf23, `origin/main`in atası; main 1.053 commit ileride.
    - **Motor kodu:** `uret_petek.py`, `renkler.py`, `girdi.py`, `motor_onbellek.py`, `gun.py`, `dolgu.py` taban ↔
      main FARKSIZ (diff boş). Koşu ağacındaki `dolgu.py` ise bu dalın sürümü (main'de yok).
    - **Girdi verisi tabandan beri değişti (haritaya bu koşuyla YANSIMAYACAK):** `yerlesimler*.js` 62 dosya,
      +742 / −727 satır; `s:[` taşıyan değişen satır 427 eklenen / 426 silinen (kaba üst sınır ≈ 427 yerleşimin
      sahiplik zinciri); `devletler.js` +726 / −724; kronoloji/olay/sınır dosyaları 159 dosya, +4.237 / −3.148.
      Bunların `denetle`deki karşılığı (Değişmez 2/3/8) ÖLÇÜLMEDİ: ölçüm ancak koşu çıktısı güncel main üstünde
      açılınca (iniş worktree'sinde `coz-c` sonrası) yapılabilir; iniş raporunda verilecek.
    - **Yayındaki harita daha eski:** `data/parca_manifest.js` son kez 16.11'de değişti (a0ad3e51a, Koşu 39
      inişi). Bu koşunun girdisi 19.11 ⇒ yayın veri bakımından geriye gitmez, ama 19.11–29.11 değişikliklerini
      de içermez.
    - **Ezmeme yöntemi (KARAR):** iniş koşu ağacında (eski taban) commit edilip rebase EDİLMEYECEK; **güncel
      `origin/main`den açılan ayrı bir iniş worktree'sinde** yapılacak: koşu ağacından yalnız ham çıktılar
      (`devletler_harita.js`, `donemler.js`, `petek_govde.js`, varsa `ufuk_bantlari.js`, `dolgu.js`) kopyalanır,
      zincirin bütün türev adımları (devirler, bölge pencere, renk, altlık, bekleyenler, paketle, damga) güncel
      main girdisiyle orada koşar. Kabul: `git diff --name-only origin/main HEAD` listesinde elle yazılan tek
      dosya olmayacak (yalnız üretilmiş dosyalar + `kosu_damga.js` + aşağıdaki tek satırlık `app.js` işareti);
      liste iniş bildiriminde KASA'ya ve koordinatöre verilecek. Elle yazılan bir dosya listede çıkarsa itmeden
      önce Emre'ye sorulur.
    - **`data/dolgu.js`in yeri [KOD]:** `KOSU-YAYIN.md` iniş zincirinde dolgu adımı YOK; `kodla.py yay` türleri
      devlet/donem/govde/bant, dolgu için parçalama yok; `paketle.py`de dolgu geçmiyor. `data/dolgu.js` main'de
      hiç olmadı (git log boş); main'de yalnız `data/dolgu_once1281.js` var (3.044.190 bayt, 319 kesit, 22 Ekim
      tanımıyla). Site (main `js/app.js:918`) dolgu katmanını HEP AÇIK tutuyor (`dolguHepAcik`, 5GUN-B) ve açılışta
      `DOLGU_TEMBEL_DOSYA = "data/dolgu_once1281.js"`i tek dosya olarak indiriyor. ⇒ İnişte üç iş var:
      ① `data/dolgu.js` commit'e girer; ② `app.js:918` işareti `data/dolgu.js`e çevrilir (yoksa yeni haritanın
      üstüne 1281 öncesinde ESKİ tanımlı dolgu çizilir, 1281 sonrası dolgusuz kalır); ③ `dolgu_once1281.js`
      artık okunmaz (silme kararı KASA/Emre). **Boyut ÖLÇÜLMEDİ** (dosya henüz yok; 7 kesitlik sınav 847.688
      bayt idi, 4.290 kesite doğrusal taşınamaz). Risk: > 95 MiB ise push kapısı reddeder; onlarca MB ise
      açılışta tek parça inmesi siteyi ağırlaştırır; ikisinde de dolgu için zaman dilimli parça gerekir (kod
      yok) ⇒ o durumda dolgu yayını ayrı iş olur, A haritası dolgusuz iner, karar Emre'ye sorulur.
    - Kusur/iyileştirme durum tablosu ayrı dosyaya derlendi: `KUSUR-TABLOSU-1129.md` (53 satır).
  - **29.11 22:43 nöbeti [ÖLÇÜLDÜ, HAVVA]:** canlı, TUR 2 (17:24'ten beri, 5,3 sa), 6/6 işçi %98–100, Normal öncelik;
    hata dosyaları boş; bekçi (PID 19512) ve döngü kökü (15724) canlı. **Dilim 186/215** (22:43'te 185, nöbet sürerken 186 tamamlandı;
    alınan 191; hesap 1918-10'da). **Hız yarıya düştü: 20:43 → 22:43 arası 4 dilim (2 dilim/sa; önceki 4,0–4,5).**
    Dilim süreleri 182–186: 6.918 · 7.096 · 7.912 · 8.867 · 7.970 sn (174–181: 4.199–6.265 sn); dilim başına hesap
    624–787 (179–181: 437–513); sn/hesap 9,9–14,2. En yavaş: sovyet-rusya 134,8 sn; ingiltere 81–84, rusya 81.
    - **Sebep ayrıştırması (aynı devlet, aynı işçi, isci_1):** ingiltere TUR 1'in son 6 hesabı 34–73 sn, TUR 2'nin
      ilk 6'sı 35–71 sn (yeniden başlatma aynı devleti HIZLANDIRMADI), ortası 66–76, sonu 81–84; rusya 72 → 81.
      ⇒ yavaşlamanın büyük kısmı **çağ** (1914–1918: dilim başına daha çok hesap, daha çok komşu/parça), süreç
      yaşlanmasının payı en çok ~%15–20 [aynı devletin tur içi artışı; çağ payından tam ayrılamaz]. 18:43'te
      yazdığım "yeniden başlatma sn/hesabı 7,0–15,5 → 4,6–6,7'ye indirdi" okuması bu ölçümle zayıfladı: o düşüş
      büyük ölçüde dilim karışımıydı. **Karar: elle yenileme yok** (kazanç küçük, döngü kökü + bekçi yeniden
      kurulur); `dongu_kos.py`ye "en çok N saat" eklemek de bu ölçümle önceliğini yitirdi.
    - Bellek: işçi özel 2,87–3,29 GB (toplam 18,1), çalışma kümesi 1,20–1,60 GB (toplam 8,2); boş RAM 4,25 GB,
      boş sanal 21,5 GB. Çalışma kümeleri kırpık kaldığı için "kullanılabilir" 3,0 GB eşiğinin üstünde duruyor ⇒
      otomatik durdur-sürdür tetiklenmedi. İşçiler %98–100 işlemcide: sayfa hatasına boğulma belirtisi yok.
    - Duvar: bu turda 25.982 `[DUVAR AŞILDI]` satırı; en büyük yine arjantin-cumhuriyeti `bosluk` 161,3 km²;
      sovyet-rusya `bosluk` 98,1; rusya 105,1. Yeni en büyük yok.
    - **Bitiş tahmini kaydı [TAHMİN]:** kalan 29 dilim. 2–2,6 dilim/sa sürerse 08:40'a kadar ≈ 20–25 dilim biter
      (≈ 206–211/215); kalan 4–9 dilim mesaide 2 işçi + IDLE ile sürer ⇒ ısıtma bitişi Pazartesi öğleden sonra–akşam.
      1923 sonrası kesitler seyrekse daha erken; kalan dilimlerin tarih aralığı ÖLÇÜLMEDİ (`kesit.pkl` 167 MB,
      koşu sürerken yüklenmedi). Önceki "Pazartesi 05:00–09:00" tahmini düştü. Son geçişin (tek süreç, `dolgu.js`
      yazımı) süresi ölçülmedi.
  - **29.11 22:57 — 8 İŞÇİYE GEÇİŞ (Emre, 29.11 ~22:55: "havva bilgisayarında yarın sabah 09:00'a kadar maksimum
    işlemci ve ram kullanımı yapabiliriz. 24 gb belleğin bilgisayar çalışması için gerekli olan kısmı haricindeki
    tüm belleği bu işe ayıralım"):** geçişten önce [ÖLÇÜLDÜ] 6 işçi 8 mantıksal çekirdeğin 6'sını dolduruyordu,
    işçi özel 2,9–3,3 GB (çalışma kümesi 1,2–1,6 GB; 3,5 GB'ı "Memory Compression"da sıkışık), boş RAM 3,9 GB ⇒
    bağlayan kaynak işlemciydi, bellek değil. Yapılan: bekçi (9636/19512) ve döngü (17488/15724 ağacı, 11 süreç)
    `taskkill /T` ile durduruldu (22:57:31, kalan koşu süreci 0, boş RAM 14,0 GB); döngü `dongu5.log` altında
    **`DOLGU_ISCI=8`, `--esik-gb 2.5`** ile yeniden başladı (22:57:38; arka plan görevi b3fo3n255, kök python
    PID 16440, nöbetçi 15852, iş dizini `1129-225739-23412`); bekçi yeni köke bağlandı (22:58:00, görev
    bbrdvqtw1; geçiş 30.11 08:40, mesai komutu değişmedi: 2 işçi, `dongu4-mesai.log`). Kayıp ≈ 1 dk + yarıda
    kalan devlet hesapları. 22:58'de 8/8 işçi canlı, hazır dilimleri geçiyor (136 tamam), işçi başına özel
    1,45 GB. Önbellek tavanları değişmedi (600: tavan 1200 hız kazandırmadığı ölçülmüştü). **Beklenti [TAHMİN]:**
    4 fiziksel çekirdekte 6 → 8 iş parçacığı ≈ +%10–15 iş; bellek 8 işçiyle saatte ≈ +3 GB büyür ⇒ döngü
    ~3 saatte bir kendiliğinden durdur-sürdür yapar. Tam yeniden başlatma komutu: yukarıdaki 17:31 notundaki
    komut, `dongu5.log` · `--esik-gb 2.5` · `DOLGU_ISCI=8` ile.
  - **29.11 23:12 — Emre'nin iki kararı (koşu dışı, iniş sonrası işler):** ① kronoloji: "MANTIKSAL SIRA AYRI
    ALANDA TUTULSUN TARİH ALANI KAYNAKDAKİ GİBİ KALSIN. BU SIRALAMAYI ARAŞTIRMAK VE TAYİN ETMEK İÇİNDE BİR OTURM
    GÖREVLENDİR." ⇒ görev tanımı `DEVIR-KRONOLOJI-SIRA-1129.md` (commit fdbdff5b2); aynı dakikalarda "EMRELİC 29 KASIM"
    oturumuna iletildi, koordinatöre ("MACBOOK AIR 29 KASIM") bilgi verildi. **AÇIK:** iki mesaj da "okundu"
    teyidi vermedi; oturumun açıldığı DOĞRULANMADI (cevap gelmezse sonraki nöbette Emre'ye bildirilecek).
    → EMRELİC cevabı (23:1x, ölçülmedi): oturum AÇILMADI; EMRELİC Emre'nin önüne başlatma kartı koydu (kısa ad
    `kronoloji-sira`, task_b024b10e); Emre'nin karta tıklaması ya da EMRELİC oturumuna "başlat" demesi gerekiyor.
    Emre'ye bildirildi. → **KAPANDI (29.11 gece, EMRELİC'in mesajı; kendim ölçmedim):** Emre onayladı, oturum
    açıldı: "Kronoloji mantıksal sıralaması (EMRELİC)"; önce ölçüm ve şema, veriye yazmadan önce Emre teyidi.
    ② yeni motor prototipi iniş sonrası **Kafkasya**'da (petek birimli, artımlı; eski haritayla yan yana).
  - **29.11 23:16–23:19 — KAYNAK TEMİZLİĞİ + EŞİK 1,2 GB (Emre: "bilgisayarın temel çalışması, koşu ve koşuyu
    izleyen Claude oturumu haricinde hiçbir işlemci ve ram harcayan yapı olmasın… gereksiz … tüm yapıları kapat"):**
    - Ölçüm [23:16, HAVVA, özel bellek]: python (koşu) 18,6 GB · claude ×19 4,0 GB (uygulama + 5 oturum süreci;
      bu oturum PID 7056; öteki dört oturum 908 · 17252 · 4872 · 20056, toplam özel 1,74 GB, çalışma kümesi
      0,87 GB, işlemci ≈ 0) · msedgewebview2 ×15 0,98 GB · MsMpEng (Defender) 0,38 · copilotapp ×9 0,36 +
      copilotapphost 0,11 · msedge ×5 0,20 · WhatsApp 0,18 · OneDrive 0,09 · tailscale 0,14 · remoting_network
      0,14 (işlemci %22/çekirdek). Eczane programı açık değil (listede yok).
    - **Kapatıldı (23:17):** Microsoft Copilot (kök 13692), WhatsApp (9104 + WebView ağacı), arka plan Edge (9652).
      **Kapatılmadı:** Defender (güvenlik), Windows kabuğu (explorer, arama, başlat), Tailscale ve
      `remoting_network` (uzaktan erişim yolu olabilir), OneDrive, `EDUSBAgent` (ne olduğu ölçülmedi), öteki dört
      Claude oturumu (Emre'ye soruldu).
    - **Bulgu:** kapatılanların fiziksel bellekteki payı küçüktü (çoğu zaten sayfalanmıştı); kullanılabilir bellek
      2,36 → 2,76 GB. Belleğin tamamına yakını zaten koşuda. İşlemci: koşu dışı toplam < %1 çekirdek eşdeğeri
      (uzaktan erişim hariç).
    - **8 işçinin ölçülen kazancı [aynı devlet, [yavas] ortalaması; 6 işçili turun son 40 hesabı ↔ 8 işçili tur]:**
      ingiltere 72,4 → 84,7 sn · sovyet-rusya 74,8 → 84,1 · fransa-cumhuriyet 34,5 → 41,8 ⇒ işçi başına %12–21
      yavaşlama, toplam iş (8/6) ÷ 1,12–1,21 = **+%10–19**. Sayfa girişi 94/sn, sayfa dosyası 515 MB: boğulma yok.
    - **Eşik sorunu:** 8 işçi 20 dakikada toplam özel 18 GB'a ulaştı, kullanılabilir 2,4–2,8 GB'ta gezdi; eşik 2,5
      ile döngü 20 dakikada bir boşuna yeniden başlatacaktı ⇒ 23:18:57'de kendi ağaçlarım durduruldu, 23:19:05'te
      **`--esik-gb 1.2`** ile yeniden başladı (`dongu6.log`, görev bg6m0wfpi, kök python PID 16904, nöbetçi 11192,
      iş dizini `1129-231906-18984`); bekçi 23:19:24'te yeni köke bağlandı (görev bvaqwsw0l). 22:57–23:19 arası
      iki yeniden başlatmanın toplam kaybı ≈ 3 dk + yarıda kalan hesaplar. 187/215 dilim.
  - **29.11 23:29 — boşta oturumların emekliliği (Emre: "işlerini bitirmişler veya bugünkü oturuma devretmişler
    ise … emekli edebilirsin"):** süreci canlı dört öteki oturumun son raporları okundu, alt süreçleri ölçüldü
    (hiçbirinin alt süreci yok; eczane sunucusu bu oturumlara bağlı değil). **HAVVA 26 KASIM:** HAVVA 29 KASIM'a
    devir cevabı vermiş, arka plan işi/zamanlanmış görevi/itilmemiş commit'i yok ⇒ emekli edilebilir.
    **HAVVA 21 KASIM:** "bu oturum için yeni bir iş yok" ⇒ emekli edilebilir. İkisi için `archive_session`
    çağrıldı, uygulama REDDETTİ ("still has live work … a Remote Control client"); korumayı aşmadım, Emre'ye
    bildirildi (kenar çubuğundan arşivleyebilir). **Eczasist programı güncelleme:** iş bitmiş ama açık kalemleri
    var (3 KASA dalı, 14 başarısız test, öteki makinelerde ekran denemesi) ⇒ dokunulmadı. **MAC 29 KASIM:**
    koordinatörlük devri için Emre'nin "evet"ini bekliyor ⇒ dokunulmadı. **HAVVA 29 KASIM:** bugünün oturumu,
    kalır. Kazanılacak bellek ≈ 0,35 GB (iki oturum). Süreci olmayan eski 25 oturum kaynak tüketmiyor, bakılmadı.
  - **29.11 23:33 — emeklilik sonucu:** Emre "Evet, kapat arşivle" dedi ⇒ "HAVVA 26 KASIM" ve "HAVVA 21 KASIM"
    oturumlarının Remote Control'ü kapatıldı, ikisi ARŞİVLENDİ; süreçleri (4872, 20056) gitti [ÖLÇÜLDÜ]. Kalan
    oturum süreçleri: bu oturum (7056), HAVVA 29 KASIM (908), Eczasist (17252). Emre: "BU MAC 29 KASIM OTURUMU
    HAVVA DA AÇILMIŞ İSE YANLIŞ AÇILMIŞ DURUMDADIR BEN ONU MACBOOK AIR MAKİNASINDA AÇMAK İSTEMİŞTİM" ⇒ arşivleme
    denendi, uygulama REDDETTİ ("pinned or in use"); süreci yok, kaynak tüketmiyor; Emre'ye bildirildi.
    Koşu 23:30: 8/8 işçi, 187/215, TUR 1 sürüyor (yeniden başlatma yok), kullanılabilir 2,2 GB (eşik 1,2).
  - **30.11 00:27 nöbeti [ÖLÇÜLDÜ, HAVVA]:** canlı, `dongu6.log` TUR 1 (23:19'dan beri, yeniden başlatma yok),
    8/8 işçi, işlemci 732/800, hata dosyaları boş, bekçi canlı (PID 19980). **Dilim 195/215** (alınan 203).
    **Hız ≈ 7 dilim/sa** (23:19'da 187 → 00:25'te 195). Sebep çağ: dilim 188–195 süreleri 1.746 · 2.790 ·
    1.509 · 3.225 · 3.744 · 3.729 · 1.951 · 2.404 sn; dilim başına hesap 62–320 (182–186'da 624–787); dilim 194
    = 1924-10 → 1934-10, 195 = → 1938-10 (kesitler seyrekleşti). sn/hesap 8,8–28 (az hesaplı dilimde sabit
    yük payı büyüyor). Aynı devlet, 8 işçili tur: ingiltere 86,5 sn (n=37), sovyet-rusya 68,0 (n=117),
    fransa-cumhuriyet 39,7 (n=56). Bellek: işçi özel toplam 20,5 GB, çalışma kümesi 6,5 GB, kullanılabilir
    4,55 GB (eşik 1,2), sayfa girişi 0/sn, sayfa dosyası 256 MB. Duvar: en büyük yine arjantin 161,2 km².
    - **Bitiş tahmini yenilendi [TAHMİN]:** kalan 20 dilim (1938 sonrası; yoğunluğu ölçülmedi) ⇒ ısıtma bitişi
      02:30–04:30; tek süreçli son geçişin süresi hiç ölçülmedi (20–90 dk varsayımı) ⇒ Ⓑ bitişi 03:30–06:00,
      yani 08:40 mesai geçişinden önce. 22:43'teki "Pazartesi öğleden sonra–akşam" tahmini 1914–1918 hızına
      dayanıyordu, düştü.
    - Koordinatör ("MACBOOK AIR 29 KASIM") Emre'nin sözlerini aktardı (30.11 00:25: "SABAHA KADAR ÇALIŞ, YARIM
      İŞLERİ BİTİR" · "20 DAKİKADA BİR … HATIRLATICI" · "KOŞU İNİŞ YAYIN BİTİNCE HAVVA BİLGİSAYARININ DA
      KAPANMASINI SAĞLA"; bu sözleri Emre'den doğrudan duymadım). Yapılan: durum cevabı gönderildi; bitişi
      kaçırmamak için 20 dk'lık hafif denetim kuruldu (cron 588cf24e, yalnız 30.11 00–08; iniş "koşu biter
      bitmez" kuralının gereği). HAVVA kapatma: YAPILMAYACAK; iniş+yayın sonrası koordinatöre "kapanmaya hazır"
      raporu, kapatma için Emre'nin kendi teyidi.
  - **30.11 00:43 nöbeti:** değişiklik yok; canlı, 8/8 işçi, TUR 1, **196/215** (alınan 204; dilim 196 = 1938-10 →
    1939-10, 2.743 sn, 261 hesap), boş RAM 4,4 GB, hata dosyaları boş, `dolgu.js` henüz yok.
  - **30.11 02:43 nöbeti [ÖLÇÜLDÜ]:** canlı, TUR 1 (yeniden başlatma yok), **213/215 dilim**, 215'i de alınmış;
    süren iki dilim 213 ve 214 (1983-11 sonrası; işçi 16784 ve 7976, ikisi de ilerliyor: son [yavas] satırları
    02:41–02:42), altı işçi işi kalmadığı için çıktı (boş RAM 12,1 GB). Son kesit tarihi **2000-12-31** (dilim 215,
    1.086 sn). Dilim süreleri 205–212: 2.382 · 3.640 · 3.215 · 2.513 · 1.560 · 1.127 · 872 · 728 sn. Hata dosyası
    boş. `dolgu.js` henüz yok (ısıtma bitince tek süreçli son geçiş yazacak). 00:27–02:10 arası 16 dilim ≈ 9,3 dilim/sa.
  - **30.11 03:08 — KOŞU BİTTİ [ÖLÇÜLDÜ, HAVVA]:** `dongu6.log`: "TUR 1: nöbetçi KENDİLİĞİNDEN bitti, çıkış kodu 0 ·
    3.83 sa"; `nobet.log`: "Ⓑ SÜREÇ BİTTİ: çıkış kodu 0". Isıtma BİTTİ ≈02:55 (23:19:06 + 3,59 sa): işçi çıkış kodları
    [0,0,0,0,0,0,0,0], dilim 215/215, bu turda 3,59 sa. **Son geçiş (tek süreç): 744 sn (12,4 dk)**, 4.290
    kesitin hepsi diskten (`kesit_disk 4290`, hesap 0), bellek 3,0 GB. Hata dosyaları boş. Mesai bekçisi
    03:08:55'te kendiliğinden çıktı ("kök süreç geçişten önce bitti"); kalan koşu süreci 0.
    - **Çıktılar:** `data\dolgu.js` **178.814.089 bayt (170,5 MiB)**, 412.194 kayıt (bosluk 91.383 · koridor 4.421
      · enklav-bag 44 · paylasim 316.346), kesit aralığı −11999-01-01 … 2000-12-31, yarıçap 201,6 km ·
      `devletler_harita.js` 411.316.293 · `donemler.js` 48.316.720 · `petek_govde.js` 12.364.496 ·
      `bolgeler.js` 466.336.
    - **⚠️ DUVAR (kabul 0): aşan 42.237 parça / 692.735 km².** Sessiz yutma 0. Duvarın kestiği 0 km², devlet-içi
      delik 0 (ezberden gelen hesaplarda bu son üçü sayılmıyor — sayaç notu). Kusur (p) koşu boyunca büyüdü;
      düzeltme `_devlet_hesap`ı (tuz) değiştirir.
    - **⚠️ `dolgu.js` > 95 MiB ⇒ push kapısı reddeder; tek dosya olarak yayınlanamaz.** İniş planı gereği harita
      DOLGUSUZ iner (`app.js` işareti `dolgu_once1281.js`te kalır, bugünkü yayındaki davranış); dolgu yayını
      ayrı iş (zaman dilimli parça + duvar düzeltmesi). Emre'ye bildirilecek.
    - **Ⓑ toplamı:** 28.11 22:53 → 30.11 03:08 = 28 sa 15 dk duvar saati (4 işçi 22:53–04:44, 6 işçi 04:44–22:57,
      8 işçi 22:57–02:55; durdur-sürdürler 08:44, 10:43, 12:15, 12:44, 17:24, 22:57, 23:19).
    - Nöbet görevleri kaldırıldı (cron be863e10, 588cf24e, 6149d2bf). İNİŞ BAŞLIYOR (03:10): `INIS-ADIMLARI-1130.md`.
  - **30.11 03:10–03:25 — İNİŞ BAŞLADI + ÜÇ BULGU [ÖLÇÜLDÜ, HAVVA]:**
    - İniş worktree'si `C:\atlas-inis-1130` (`origin/main` f3cddadc5, dal `inis/olcum-1128`). Kopyalanan ham
      çıktılar: `devletler_harita.js`, `donemler.js`, `petek_govde.js`, `bolgeler.js` (main'dekinden 292 bayt
      farklı), `veri-kaynak/motor_kara.geojson` (1.833 bayt farklı) — son ikisi Koşu 39 inişinde (47d12da7f) de
      commit'lenmişti. `yay devlet` 03:10:59–03:19:57, çıkış 0 (538 sn; 377 dilim parçası). Sonraki adımlar
      `inis_kos.py` ile (grup `yay2`, günlük `olcum\inis-02-yay2.log`).
    - **① DUVAR dağılımı** (`dolgu.py:1171,1410`: duvar = antlaşma hattı C/D/E/F; sayaç, duvar uygulandıktan sonra
      hâlâ karşı yakada kalan ≥1 km² dolgu): 42.237 = kesit × parça; **tekil parça 491, tekil toplam 15.164 km²**;
      1–10 km² 172 · 10–50 km² 211 · 50–100 km² 78 · >100 km² 30; cins: bosluk 11.633 · paylasim 3.527 · koridor
      4 km²; en çok aşan rusya 6.930 · sovyet-rusya 2.428 · brezilya-cumhuriyeti 810 · arjantin-cumhuriyeti 504 ·
      cin-cumhuriyeti 420 · qing-hanedani 380 km². Kesit başına ≈10 parça, ≈161 km². Gözle bakılmadı.
    - **② YENİ GÖVDE TEK BAŞINA DAHA KÜÇÜK — "dolgusuz iniş" bugünkü yayının aynısı DEĞİL.** Koşu 39 (yayında):
      ekleyici kapı AÇIK (20.097 petek-gün), puanlama kapısı açık, Ⓑ dolgu KAPALI; bayraklarında `MOTOR_B_DOLGU`,
      `MOTOR_DOLGU_KAPALI`, `MOTOR_PUAN_KAPALI`, `MOTOR_MO_*`, `MOTOR_TARIH_BASI_MERKEZ` YOK
      (`C:\atlas-kosu39\kosu39-20261115-084204-bayraklar.log`). Bu koşu: ikisi KAPALI, boşluğu Ⓑ dolduruyor.
      `boyali_alan_olc.py` (iki ham `devletler_harita.js`, aynı yöntem, örtüşme ayıklanmadan):
      900: toplam 10,12 M → 5,35 M km² (−%47; bizans 502 → 441 bin, peçenek 413 → 241 bin, tang 387 → 214 bin) ·
      1300: yuan 3,99 → 3,58 M, altınorda 3,99 → 3,80 M · 1500: ming 3,04 → 2,62 M · 1700: qing 4,57 → 3,93 M
      (−%14), babür 2,39 → 2,12 M, rusya 7,47 → 7,25 M · 1850: qing 6,06 → 5,39 M · 1914: rusya 13,22 → 12,57 M
      (−%5), fransa 7,60 → 7,44 M. (Toplamlar 1300 sonrası artıyor: devlet kaydı 1.718 → 1.752.)
      ⇒ 29.11 21:23 notundaki "yayın geriye gitmez" hükmü YANLIŞTI (yalnız veri tarihine bakmıştım, kural
      değişimine değil). `donemler.js` 82,7 MB → 48,3 MB (Osmanlı gövdesi alanı ölçülmedi).
    - **③ `dolgu.js` yapısı:** halka havuzu 144,2 MB (5 ondalık), parça haritası 1,3 MB, kayıt 33,3 MB (zaten
      f/t aralıklı), şema `donemler.js` ile aynı ⇒ `kodla.py`ye `dolgu` hedefi (ikili kodlama + ≤45 MiB parça +
      zaman dilimi) eklenerek yayınlanabilir; `kodla.py`de bugün dolgu hedefi YOK.
    - **Karar (bende olan kısım):** zincir `denetle`ye kadar sürer, iniş dalı origin'e "YAYINA HAZIR DEĞİL — dolgu
      kararı bekliyor" notuyla itilir; `main`e gitmez. Yayın biçimi Emre'nin (seçenekler A–D koordinatöre yazıldı:
      A yayın yok · B önce dolgu yayınlanabilir olsun, birlikte insin [önerim] · C dolgusuz + eski dolgu ·
      D dolgusuz + dolgu kapalı).
  - **30.11 03:29–03:52 — İNİŞ ZİNCİRİ + DOLGU YAYIN HAZIRLIĞI:**
    - Zincir [ÖLÇÜLDÜ, günlükler `olcum\inis-0N-*.log`]: `yay donem` 03:20–03:24 · `on-dilim-donem` · `on-dilim` ·
      `yay govde` 03:25–03:29 · `denetle_dilim` hata 0 (03:29:31) · `coz-c` ×2 03:29–03:31 (çıkan dosyalar hamdan
      7 ve 17 bayt kısa; neden ölçülmedi, `yay` gidiş-dönüş sınavı geçmişti) · `uret_devirler` 03:31–03:34 ·
      `uret_bolge_pencere` –03:39 · `renk_olc` –03:41 · `uret_altlik` –03:42 · `uret_bekleyenler` · `paketle
      yenile` –03:43:04 · `surum_damgala` –03:43:17 ("175 etiket · 9 değişti"). **Hepsi çıkış 0.** `denetle.py`
      03:43:23'te başladı (03:52'de sürüyor).
    - İniş ağacında değişenler (`git status`): `altlik.js`, `bekleyenler.js`, `bolge_pencere.js`, `bolgeler.js`,
      `devirler.js`, `devlet_harita_ust.js`, `devlet_parca_on.js`, `devlet_parcalar.js`, `donem_parca_on.js`,
      `donem_parcalar.js`, `donemler_on.js`, `donemler_ust.js`, `paket_kunye.json`, `parca_manifest.js`,
      `petek_govde_parca.js`, `petek_govde_ust.js`, `index.html`, `veri-kaynak/motor_kara.geojson` + `data/dilim/`
      altında 486 dosya. **Elle yazılan dosya YOK.** `paket_NN.js` dosyaları yalnız satır sonu farkıyla `M`
      görünüyor (gerçek fark 2 dosyada +8/−8).
    - **Dolgu yayın hazırlığı (koordinatörün isteği, alt ajan, ayrı dal — YAYIN YOK):** dal
      `origin/dolgu-yayin-1130`, commit b6f186901 (03:51), taban f3cddadc5. Kendim doğruladığım: main'e göre fark
      `arac/kodla.py` +48/−4, `js/app.js` +74/−11, `js/geo_coz.js` +26/−14, `data/dolgu_parcalar.js`,
      `dolgu_parcalar_2.js`, `dolgu_ust.js`, `parca_manifest.js`, 394 dilim dosyası, bir devir notu
      (`denetim/DOLGU-YAYIN-HAZIRLIK-1130.md`); motor tuzu dosyası 0. **Alt ajanın raporu (kendim ölçmedim):**
      `dolgu` hedefi ölçek 100000 (5 ondalık kayıpsız), gidiş-dönüş BİREBİR (ham dosyanın LF hâliyle), düz
      parçalar 45,00 + 2,13 MiB + üst 32,99 MiB = 80,12 MiB, zaman dilimli 393 parça 47,40 MiB (en büyük
      2,47 MiB); eski dört hedefin kapısı önce/sonra aynı sha; Node'da 147.564 halka fark 0; tarayıcıda
      (yerel sunucu) 900/1700/1914'te çizim görüldü, MÖ 3000'de bakılan pencerede çizim yoktu; açılışta inen
      dolgu 3,0 MB → 33 MiB (`dolgu_ust.js`, gzip 2,04 MiB) + yılın parçaları; **depo 1021 MiB → 1149 MiB (Pages
      sınırı ≈1 GB; taban bile sınırda)**. Kalan: damga/paket, `dolgu_ust.js` kayıtlarının dilimlenmesi,
      `dolguGuncelle` performansı ölçülmedi, LAB'ın js düzeltmeleriyle çatışma olası.
  - **30.11 03:57 — `denetle.py` (iniş ağacı) ÇIKIŞ 1 [ÖLÇÜLDÜ, günlük `olcum\inis-06-denetle.log`]:**
    **8a ✗** şehir peteği D hattını aşıyor: **313 birim (tavan 283, +30)**, ≥5 km, 798 (hat,gün) ölçüldü ·
    **8k ✗** defterde olmayan **16 (hat,gün) körleşti, 9 hat** (d1899-sudan-misir-kavalali,
    d1914-sudan-misir-sultanligi, d1917-no-sov-petsamo, d1923-cad-libya, d1923-filistin-u… ; 46 tam kör, 18 yarım,
    110 (hat,gün), defter 109 üye; defterde olup artık ölçülen 15) · 8b ✓ 0 · 1c ✓ (belgeli sahipsiz 200) ·
    2s ✓ (3.966 yabancı kırılma, 261 açık, tavan inf) · 2i ✓ · 2t ✓ (kırılmasız madde 114) · 3b ✓ (46/51 gün,
    153.481 km²; tavan 742.663) · 7e ✓ (2.202 kopuk Osmanlı parçası). İhlal SAYILMAYAN tavan uyarıları: 2sk
    yalnız-taraf kapanış 6.095 > 5.938 · yıl-temsilî borç 552 > 436 · "BEKLENEN_SAHIPSIZ = 200 yapılmalı".
    Süre 13 dk 34 sn. Kaynağı ölçmek için `denetle --ayrinti` 03:57:36'da başlatıldı
    (`olcum\inis-07-denetle-ayrinti.log`). Önceki inişlerde 8a tavanı "sorulmaz + sonradan rapor" ile açılmıştı
    (Koşu 35 +4, Koşu 38 +7; `denetle.py:5221` notu); bu kez +30 ve kural rejimi değişti.
  - **30.11 04:10–04:14 — 8a KAYNAĞI + İNİŞ ADAYI İTİLDİ [ÖLÇÜLDÜ]** (commit mesajındaki "04:25" yanlış, saat
    ölçülmeden yazıldı; doğrusu 04:14)**:**
    - `denetle --ayrinti` (03:57–04:10, çıkış 1; `olcum\inis-07-denetle-ayrinti.log`): **8a'da 45 YENİ birim, 22
      hat** (net +30 ⇒ 15 birim düştü): d1923-at-cs 6 (Brno, Freistadt, Gmünd; 1920-07-16 ve 1923-10-28) ·
      d1923-hu-cs-1 4 (Komárom, Léva) · d1923-bg-shs-1 3 (İştip, Vidin) · d1923-hu-cs-2/-3, d1919-hu-cs-fiili-1/-2/-3,
      d1923-at-cs-morava (Bratislava), d1923-at-hu-1, d1923-at-yu-stiriya/-karintiya, d1923-de-at, d1923-it-at-1/-2,
      d1923-ch-at-2, d1923-gr-bg-bati, d1890-de-lu-lorraine / d1918-fr-lu-lorraine-isgal / d1923-fr-lu-lorraine
      (Lüksemburg), d1913-osm-ir-1 (Şeyhrumi), d1923-necid-kuveyt-bati. Bu hatlar koşu tabanında (be618bf23) da
      vardı (`git grep`) ⇒ yeni birimler yeni GÖVDEDEN geliyor; hangi kuralın (5 gün yaması, tarih başı merkez,
      kapıların kapanması) yol açtığı ÖLÇÜLMEDİ. 8m: 460 hat = 408 ölçülen + 46 tam kör + 6 atlanan.
      **Karar: tavan AÇILMADI, defterler yazılmadı** (yayın zaten Emre'nin dolgu kararını bekliyor; +30 önceki
      inişlerin +4/+7'sinden büyük ve tek bölgede toplanmış; kök neden ölçülmeden açmak gerilemeyi gizler).
      Açmak gerekirse: `py arac/denetle.py --d8-defter-yaz --d8-kor-defter-yaz` + `BEKLENEN_D8A = 313`.
    - **İniş adayı:** dal `origin/inis/olcum-1128`, commit **e0d8c235a** (504 dosya: 17 üretilmiş dosya +
      `parca_manifest.js` + 486 dilim; `main`e göre `data/` dışında yalnız `index.html` damgası ve
      `veri-kaynak/motor_kara.geojson`). Commit başlığı "YAYINA HAZIR DEĞİL". `kosu_damga.js` yazılmadı (koşu
      numarası kararı yok). `denetle_yayin.py` KOŞTURULMADI (denetle 1 verdiği için).
    - **Koşu istatistiği (motor, `kosu_istatistik.py`, 1.720 örnek):** duvar 20 sa 44 dk · işlemci 14 sa 18 dk ⇒
      ortalama 0,69 çekirdek (makinenin %9'u) · özel bellek ortalama 16,3 GB, **en çok 30,1 GB** (28.11 21:16,
      uzak coğrafya seyreltme) · çalışma kümesi ortalama 6,2 / en çok 16,2 GB · boş RAM en az 0,4 GB (20:56) ·
      aşamalar: varlık epokları 1 sa 08 dk (1,00 çekirdek, 2,6–3,0 GB) · yabancı devlet gövdeleri 16 sa 50 dk
      (işlemci 10 sa 30 dk, 0,62 çekirdek, 2,8–23,9 GB) · dönemler 37 dk 07 sn (23,7–24,8 GB) · Ⓑ anlık görüntü
      1 sa 22 dk (28,7–29,8 GB) · 31 kısa aşama 44 dk 57 sn. **Ⓑ dolgu (ayrı süreç):** 28 sa 15 dk; 4 işçi
      22:53–04:44 · 6 işçi 04:44–22:57 · 8 işçi 22:57–02:55 (son 3,6 saatte 28 dilim) · son geçiş 12,4 dk;
      işçi başına özel bellek 1,5 → 3,3 GB; 7 durdur-sürdür.
  - **30.11 08:23–08:33 — 8a/8k KÖK NEDEN (koordinatörün isteği; Emre "bugün yayın yok" demiş, aktarıldı).**
    Ayrıntı: `D8-KOK-NEDEN-1130.md`. [ÖLÇÜLDÜ] 8a'nın 45 yeni biriminin 31'i motorun sınır kısıtı
    hatasından: `motor.out` 3665 "SINIR-KISIT … hata 16" (Koşu 39: hata 0), örnekler
    avusturya-cumhuriyet 1920-07-16…10-10 `TopologyException`; hata olunca gövde hiç kesilmiyor.
    Gövde ölçümü: 1920-07-16'dan 1923-10-28'e Avusturya–Almanya 13.216 km², Çekoslovakya–Polonya
    14.685 km² binme (Koşu 39'da 0; 1920-07-15'te 0). Kalan 14 birim ölçülmedi (15 eski birim düştü).
    8k: 9 hattın hepsinde bir yakanın gövdesi kutuda yok (5 gün tavanı + merkez kuralı + ekleyici
    kapalı; denetim dolguyu okumuyor). Yan bulgu: 12 devletin yeni gövdede hiç kaydı yok; karadag
    1700/1900'de, urdun-emirligi 1923'te gövdesiz. Duvar şeritleriyle doğrudan ilişki yok
    (Avusturya 2 km², Çekoslovakya 16 km²). Ölçümler düşük öncelikte, her biri ≈35 sn; 08:33'te bitti.
    Tavan açılmadı, motor dosyasına dokunulmadı.
  - ⚠️ Mesai (Pazartesi): nöbetçi yalnız eşgüdümcüyü görür; askı/IDLE işçilere uygulanmaz. Döngü (`dongu_kos.py`)
    mesaide 6 işçiyle yeniden başlatır ⇒ 08:43 nöbetinde döngü durdurulup mesai ayarıyla yeniden kurulacak.
    Ⓑ Pazartesi 09:00'da hâlâ koşuyorsa 08:43 nöbetinde işçi sayısı düşürülüp her işçiye tavan konmalı.
- **Pazartesi 30.11 09:00 için:** nöbetçi yine askıya alabilir (boş RAM < 2,5 GB); 08:43 nöbetinde, mesai başlamadan `mesai_kisik.py` başlatılırsa askıya hiç gerek kalmaz.

