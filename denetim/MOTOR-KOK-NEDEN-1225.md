# MOTOR KÖK NEDEN — post-it şikâyetlerinin ortak sebebi ve çözüm önerisi (25 Aralık 2026)

Ölçüm yeri: MacBook Air, worktree `motor-kok-neden-1225-febd73` (`origin/main` 8459053ef), yayındaki koşu
çıktısı **kosu-1224** (`data/devlet_parcalar.js`, `dolgu_parcalar*.js`; `kodla.py coz-c` ile scratchpad'e çözüldü).
Motor dosyalarına dokunulmadı, koşu yapılmadı, `denetle`/`push_kapisi` koşturulmadı.

## 0. Kısa cevap: sınır hattı varken boya neden hatta dayanmıyor?

Üç ayrı sebep var; üçü de ölçüldü.

1. **Motorun sınır kuralı yalnız KESER, hatta kadar DOLDURMAZ.** `MOTOR_SINIR_KISIT`
   (`uret_petek.py:8345` `_sinir_kisit_uygula`) iki iş yapar: hattı aşan gövdeyi keser, kesilen payı karşı
   tarafa ekler. Gövde hatta hiç ulaşmamışsa (yerleşimden 5 günlük yürüyüş tavanının ötesi) aradaki toprak
   sahipsiz kalır. Dolgu katmanı bunun yalnız küçük bir kısmını kapatır.
2. **Çizginin kendisi veride yok.** Motorun okuduğu 40 hat dosyasında (1.487 kayıt) 1914-01-01 günü geçerli
   138 hat var; **Osmanlı–İran sınırı için tek kayıt yok**, 1453'te hiç hat yok. Not #378-380'de görülen
   "çizgi" bir sınır hattı değil, iki gövdenin birbirine değdiği kenar; o kenar yerleşimlerin ortasından
   geçen bisektördür, gerçek sınır değil. Ayrıca Osmanlı taraflı 18 hat kaydı gövde kısıtında bilerek
   atlanıyor (`uret_petek.py:8031`, "Osmanlı taraf (v1 kapsam dışı)").
3. **Dolgu hattı aşıyor.** Dolgu eklenince taşma iki katına çıkıyor (aşağıdaki tablo).

### Ölçüm: hat-yaka dayanma oranı (`hat_olc.py`)

Her geçerli C/D/E/F hattı 5 km'de bir örneklendi; her iki taraf için gövde sınırının hatta uzaklığı ölçüldü
(≤ 2 km = değiyor).

| Gün | Katman | Hat-yaka km | Değiyor | Boşluk (boya gelmemiş) | Taşma (boya aşmış) | Gövde yok |
|---|---|---|---|---|---|---|
| 1914-01-01 | A (gövde) | 54.173 | %66,7 | %27,5 | %3,4 | %2,4 |
| 1914-01-01 | A+B (gövde + dolgu) | 54.173 | %69,2 | %21,7 | %6,6 | %2,4 |
| 1999-12-10 | A (gövde) | 383.396 | %77,4 | %21,5 | %0,5 | %0,6 |
| 1999-12-10 | A+B (gövde + dolgu) | 383.396 | %80,0 | %18,5 | %1,1 | %0,4 |

Boşluğun derinliği (A+B, 1999-12-10, toplam 70.991 km): 2-10 km 12.479 · 10-50 km 27.011 · 50-200 km 22.661 ·
200 km üstü 8.840. Yani hattın beşte birinde boya hatta gelmiyor ve eksik çoğu yerde 10-200 km derinlikte.
"Gövde yok" = o tarafın gövdesi `devletler_harita`da değil (Osmanlı `donemler`dedir; ölçülmedi).

## 1. Not → kök neden tablosu (91 açık not)

Sınıflama notun metni ve sitenin yazdığı bağlamdan (alan boyu, içindeki yerleşim sayısı, "boyasız" payı)
kuralla yapıldı (`sinif.py`); 91 notun her biri tek tek haritada incelenmedi. 27 notta alanın içinde hiç
yerleşim yok, 54 notta alanda "boyasız" örnek var, 10 not açıkça "kodu düzelt" diyor.

| # | Kök neden | Not | Notlar |
|---|---|---|---|
| 3 | Boşluk: gövde hatta/komşuya ulaşmıyor (yürüyüş tavanı + dolgunun kapatamadığı) | 33 | 245 249 280 289 290 292 295 296 299 303 305 306 308 326 332 338 341-345 348-351 356 357 360 362-365 374 |
| 2 | Sınır hattına dayanmama, taşma, üst üste binme | 22 | 284 286 287 291 294 297 298 301 302 304 309 310 331 333 334 339 340 359 367 368 378 380 |
| 5 | Veri/künye sorusu (devlet var mıydı, sahipsiz yerleşim, eksik hat) | 21 | 132 133 217 260 293 300 312 313 315 320 321 327 328 330 335 346 347 352 366 369 371 |
| 1 | Noktasız bölge: bisektör gerçek sınırdan kayıyor | 10 | 281 282 283 285 288 307 370 372 373 379 |
| 4 | Izgara izi (dama tahtası, kare yama, yuvarlak enklav) | 5 | 336 337 355 376 377 |

**Ortak sıkıntı:** 3 + 2 = 55 not (%60) aynı eksikten doğuyor: hat varken gövdeyi hatta oturtan bir adım yok.
1 ve 4 (15 not) motorun ızgarasından ve noktasız bölgenin paylaşımından; 5 (21 not) veriden.

Örnek ölçümler:
- **#376 Belgrad (1453):** 60 × 80 km'lik pencerede 5 yerleşim var, ikisi (Vinča, Orašac) o gün sahipsiz.
  Yayındaki gövdede Macar/Sırp sınırı 7 parça, 5 kopuk yama (32 km²); köşelerin %80-85'i tam 0,05° ızgara
  düğümünde. Görsel: `MOTOR-KOK-NEDEN-1225/belgrad-once-sonra.png` (sol panel = yayındaki dama tahtası).
- **#371 Lazkiye/Cebele (2000):** iki şehir de o gün `s:` zincirinde sahipsiz; bu saf veri eksiği, motor değil.
- **#378-380 İran sınırı (1914):** hat verisi yok (yukarıda madde 2).
- **Sahra 1999 (#294, #295):** hat-yaka dayanma %40,5; Cezayir–Mali hattında (1.256 km) iki taraf da %0 değiyor,
  boşluk medyanı 209-245 km.

## 2. Dama tahtası nereden geliyor (#376)

Kod okuması + yayındaki gövdenin ölçümü; motor koşturularak adım adım yeniden üretilmedi.

- Sahnede olmayan (ölü, doğmamış, merkez sayılmayan) yerleşimin peteği `petek_epok` içinde canlı komşulara
  yürüyüş ızgarasıyla dağıtılıyor (`uret_petek.py:6332`). Dağıtılan pay `_yr_etiket_poligon` (`:2623`) ile
  **ham 0,05° ızgara hücrelerinden** kuruluyor ve yalnız `coverage_simplify(0,05°)` görüyor.
- Asıl petekler yaslama + Chaikin'den geçiyor; devredilen pay geçmiyor. "Izgara sınır çizmez" kuralı
  (`:1360`) bu adımda bozuluyor: iki farklı yoldan gelen geometri birleşince kare yamalar kalıyor.
- Aynı adımda ızgara ile yumuşatılmış petek arasındaki boş hücreler `maximum_filter` ile dolduruluyor
  (`:6440`): hücre, komşularından **indisi en büyük** yerleşime veriliyor. Bu bir yakınlık ölçütü değil.
- `MOTOR_TARIH_BASI_MERKEZ=1` ile merkez olmayan bütün noktalar bu yoldan devrediliyor; yani ham ızgara
  parçası istisna değil, haritanın büyük kısmının yapı taşı.

Kendi prototipimde (motorun Dijkstra'sının aynası, aynı DEM, aynı 0,05° ızgara) dama tahtası çıkmıyor; tek
pürüzsüz bisektör çıkıyor. Bu, kusurun sahiplik hesabında değil, payın poligona çevrildiği adımda olduğunu
gösteriyor. Belgrad'ın güneye uzanan dili ise ızgaradan değil: düz km Voronoi'de de Macar toprağı Belgrad'ın
36 km güneyine iniyor. Onun çaresi veri (bölgeye 1453'te var olan kaynaklı yerleşim).

## 3. Çözüm seçenekleri

### Ç1 — Hatta dayama (önerilen ilk adım)
Sınır kuralına üçüncü fiil: KES · EKLE · **DAYA**. O gün geçerli C/D/E/F hattı ile o yakadaki gövde arasında
kalan sahipsiz şerit o tarafa verilir. Başka devletin gövdesine dokunmaz, derinlik tavanı vardır, yaka
geometrisi olarak motorda zaten bulunan `_sk_bolge` / dolgu duvarı kullanılır. Osmanlı taraflı hatlar da
kapsama alınır (18 kayıt). Dolgunun hattı aşması aynı duvarla kesilir.
- **Kanıt (prototip, `proto_dayama.py`, Sahra 1999, 9 hat):** dayanma %40,5 → %92,8 (tavan 100 km) ·
  %90,0 (tavan 250 km); eklenen 528.404 / 973.758 km²; yeni binme 0 km².
  Görsel: `MOTOR-KOK-NEDEN-1225/sahra-1999-hatta-dayama-D250.png` (sol önce, sağ sonra).
  Prototip kaba: tek yanlı tampon dönemeçlerde %2,4-3,8 taşma üretiyor ve şerit kenarları düz kesik.
  Gerçek uygulama motorun kendi yaka geometrisiyle yapılmalı.
- **Etkilenen notlar:** kök neden 2 ve 3 = 55 not (hat verisi olan yerlerde).
- **Bedel:** dolgu katmanında (`arac/dolgu.py`, yeni cins) yapılırsa A gövdesine ve önbellek tuzuna dokunmaz;
  yalnız dolgu yeniden üretilir (süre ölçülmedi, tahmin: tam koşudan kısa). A gövdesinde yapılırsa tuz
  değişir, tam yeniden inşa 7-8 saat. Değişmez 8 iyileşmeli, 1/2/3 etkilenmez; kabul ölçütü bu belgedeki
  dayanma tablosu (hedef: boşluk %5'in altı, taşma artmasın).
- **Emre'nin 21.12.2026 çöl kuralıyla uyum:** belgeli sınır çağında çöl belgeye göre bölünür; hat yoksa
  5 günlük tavan aynen kalır. Ç1 yalnız hat olan yerde çalışır.

#### Ç1 UYGULANDI — `arac/dolgu.py`, bayrak `MOTOR_DOLGU_DAYAMA=1` (Emre kararı 25.12.2026: "Ç1 dolguda")

- **Ne yazıldı:** `_dayama_hatlar` (hatları ve yaka şeritlerini kurar), `_hatta_dayama` (kesit başına parçalar),
  `dayama_ozeti`; `kesit_dolgu_cagli` bayrak açıkken kesidin dolgusuna dayama parçalarını ekler. Yeni cins
  `hat-dayama`. **Bayrak kapalıyken hiçbir satırı koşmaz, çıktı eskisiyle aynıdır.** Motor tuz dosyalarına
  (`uret_petek.py`, `renkler.py`, `girdi.py`, `motor_onbellek.py`) dokunulmadı; gövde (A) değişmez, tam koşu
  gerekmez, yalnız dolgu yeniden üretilir.
- **Kural:** o gün geçerli C/D/E/F hattının bir yakasında, hatta değen ve o yakanın devletinin gövdesine ya da
  dolgusuna değen sahipsiz kara parçası o devlete verilir (derinlik tavanı `MOTOR_DOLGU_DAYAMA_KM`, varsayılan
  250 km). Başka devletin gövdesine/dolgusuna yazmaz; devletin taraf olduğu öteki hatların karşı yakasına geçmez;
  engel noktası (kabile/devletsiz yerleşim) taşıyan parça verilmez; iki şerit aynı toprağı isterse parça hattı daha
  yakın olana gider. Sonra devletin kendi toprağıyla tamamen çevrili kalan, içinde başka devlet olmayan delik de
  o devlete verilir (çöl kuralı ③). Osmanlı taraflı hatlar dahildir (A'nın "v1 kapsam dışı" atlaması burada yok).
- **Ölçüm (`sina_dayama.py`, koşu-1224 çıktısı, 1999-12-10, bütün dünya, 514 hat, 383.396 km hat-yaka):**

  | | değiyor | boşluk | taşma | boşluğun sahipsiz kısmı | başkasının toprağı |
  |---|---|---|---|---|---|
  | önce (A+B) | %80,0 | %18,5 | %1,1 | 54.312 km | 16.678 km |
  | sonra (A+B+dayama) | %90,3 | %8,1 | %1,2 | 14.699 km (%3,8) | 16.297 km (%4,3) |

  225 parça, 4.973.114 km² (48'i kapalı delik, 592.565 km²); yeni parça × (A∪B) binme 0,0 km², yeni × yeni
  0,8 km²; hata 0. Boşluk derinliği >50 km olan uzunluk 31.501 km → 5.687 km.
  Görsel: `sahra-1999-dolgu-dayama.png` (sol önce, sağ sonra; Moritanya–Mali–Cezayir).
- **Kalan %8,1'in yarısı dolguyla kapanmaz:** 16.297 km'de hattın o yakasında BAŞKA devletin toprağı duruyor
  (komşu hattı aşmış ya da hat ile gövde uyuşmuyor); bu A'nın kesme adımının ya da hat/yerleşim verisinin işi.
  Sahipsiz kalan 14.699 km: gövdesi şeride hiç ulaşmayan yaka (250 km'den uzak), 25 km² eşiğinin altındaki
  kırıntı ve engelli parçalar (ayrıştırılmadı).
- **Süre:** ilk kesit 119 sn (hat başına fark alma), aynı gövdelerle ikinci çağrı 0,6 sn (ezber; sonuç aynı).
  Tam dolgu koşusuna eklediği süre **ölçülmedi**; tahmin: gövdesi değişen hat-yaka başına bir hesap, kesitlerin
  çoğu ezberden.
- **Bilinen sınırlar:** ① hat okuma ve yaka şeridi mantığı `uret_petek.py:_dg_duvar_hazirla`nın kopyasıdır
  (tuz dosyasına dokunmamak için); bir sonraki tam inşada tek yere indirilmeli. ② Dayama kesit önbelleğine
  girmez, `KURAL_SURUM` değişmedi (kapalı çıktı aynı kalsın diye); açık koşuda her kesitte yeniden hesaplanır.
  ③ Sınavda Osmanlı gövdesi (`donemler`) okunmadı; Osmanlı taraflı hat 1999'da yok, 1914 öncesi ölçülmedi.
  ④ Tek yanlı tampon keskin dönemeçte şeridin dışına taşabilir; taşma %1,1 → %1,2 bunun ölçüsü.
  ⑤ Arayüz (`js/app.js`) cinsi yalnız özellik olarak taşır; `hat-dayama` için ayrı gösterim yok, gerekmez.
- **Yayına giden yol (Emre onayı gerekir, bu dalda yapılmadı):** dolgu, koşu makinesinde
  `MOTOR_DOLGU_DAYAMA=1` ile yeniden üretilir (`anlik_kos` ya da koşu bayrağı), `hat_olc.py` ile ölçülür,
  sonra iniş zinciri. `denetle` bu dalda koşturulmadı.

#### Ç1 TAM ÜRETİM — 26.12.2026 03:17 (Emre: "Yeniden üret", "Evet, yayına hazırla")

Mac'te koşu 1224'ün anlık görüntüsünden (`~/atlas-kosu-1224.noindex/_dolgu_anlik`, yalnız okundu) ve
önbelleğinin KOPYASINDAN, `MOTOR_DOLGU_DAYAMA=1` ile: `py arac/dolgu.py --anlik … --isci 1`.
Çıktı `~/atlas-dayama-1225.noindex/dolgu.js` (199.189 KB).

- **Koşu:** çıkış 0 · 4826 kesit (hepsi kesit önbelleğinden, `kesit_disk 4826`) · **21.883 sn (6,1 saat)**;
  koşu 1224'ün kendi dolgu adımı 203 sn idi ⇒ dayama tam dolguya ~6 saat ekliyor (tek işçi).
- **Kayıt:** 162.492 = koşu 1224 dolgusunun 157.135 kaydı (bosluk 132.879 · koridor 8.448 · enklav-bag 485 ·
  paylasim 15.323, sayılar birebir aynı) + **hat-dayama 5.357**.
- **Sayaçlar:** duvar aşan 0 · dolgu×dolgu çakışma 0 · yalıtılan hata 0 · dayama hata 0 · 3008 kesitte hat var ·
  çekişme 1176 · gövdesiz yaka 20.500 · kapalı delik 6.733.
- **Dayanma (`hat_olc.py`, A = koşu 1224 gövdesi):**

  | gün | hat-yaka km | B | değiyor | boşluk | taşma | boşluk >50 km |
  |---|---|---|---|---|---|---|
  | 1999-12-10 | 383.396 | yayındaki (koşu 1216) | %80,0 | %18,5 | %1,1 | 31.501 km |
  | 1999-12-10 | | koşu 1224, dayamasız | %80,0 | %18,7 | %0,7 | 32.234 km |
  | 1999-12-10 | | **koşu 1224 + dayama** | **%89,7** | **%9,0** | %0,8 | 9.240 km |
  | 1914-01-01 | 54.173 | yayındaki (koşu 1216) | %69,2 | %21,7 | %6,6 | 3.394 km |
  | 1914-01-01 | | koşu 1224, dayamasız | %71,4 | %22,7 | %3,4 | 4.113 km |
  | 1914-01-01 | | **koşu 1224 + dayama** | **%79,5** | **%14,6** | %3,5 | 2.630 km |

- **Binme (`binme.py`; hat-dayama parçaları × A gövdesi / öteki dolgu / kendi arası, km²):**
  1914-01-01: 0,0 / 0,1 / 0,0 · 1960-07-01: 0,3 / 0,2 / 0,2 · 1999-12-10: 0,6 / 0,4 / 0,5
  (hepsi kıymık; başka devletle binme ≤ 0,1 km²).
- 🔴 **BULGU — yayındaki dolgu bayat:** `main`deki `data/dolgu_ust.js` `DOLGU_IZI.kesit = 4771`dir ve son kez
  koşu 1216 inişinde (`2597aacf0`) yazılmıştır; gövde ise koşu 1224'tendir (`31ee3735b`). Koşu 1220/1222/1224
  inişleri dolguyu yaymamış. 1914'teki %6,6 taşmanın yarısı bu uyumsuzluktan. Yeni dolgu inince ikisi de kapanır.
- **Kalan boşluk** (1999: %9,0): önceki sınavdaki ayrıma göre yaklaşık yarısı başka devletin gövdesi (A'nın
  kestiği yer; dolguyla kapanmaz, tam inşa/veri işi), kalanı 250 km şeridin ötesi ve gövdesiz yakalar.

### Ç2'nin temeli — hazır yama `MOTOR_DEVIR_ETIKET` (postit-376 oturumu, 25.12.2026)
Aynı kusurun birinci yarısı (`maximum_filter`, `:6440`) postit-376 oturumunda bağımsız bulundu ve yaması hazır:
dal `origin/postit-376` (253887045), `denetim/MOTOR-DEVIR-ETIKET-1225.diff`, bayrak `MOTOR_DEVIR_ETIKET=1`.
Yama boş hücreyi indisi en büyük komşuya değil, ızgaranın o günkü gerçek sahibine, o da yoksa en yakın etikete
(≤ 4,3 hücre) verir. O oturumun ölçümü: Balkan penceresi 1453 kopuk parça 23 → 6, Belgrad 8 → 0; dünya
ölçeğinde sınanmadı, ~18 km² boyasız kalıyor. Emre "Katılsın" dedi; bir sonraki tam inşaya girer.
- **Çakışma:** aşağıdaki Ç2 aynı işleve (`petek_epok`, `:6436-6445`) ve `_yr_etiket_poligon`a dokunur. Ç2 bu
  yamanın YERİNE değil ÜSTÜNE yazılır: önce yama uygulanır, Ç2 diff'i yamalı ağaçtan üretilir, bayrağı
  `MOTOR_DEVIR_ETIKET=1`i şart koşar. İki yama ayrı ayrı `git apply` ile temiz geçmeli.
- **Ç2'den geriye kalan iş:** yama etiketi düzeltir, geometriyi düzeltmez. Devredilen pay hâlâ ham 0,05°
  hücreden kurulup yalnız `coverage_simplify` görüyor (basamaklı kenar, ızgara düğümünde köşe). Alt-hücre
  bisektör bu ikinci yarıdır; gerekip gerekmediği yama girdikten sonraki koşuda "0,05° ızgarada köşe oranı"
  (bugün %80-85) ölçülerek karar verilir.
- **Ç1 ile çakışma yok:** Ç1 `arac/dolgu.py`dedir, `uret_petek.py`ye dokunmaz.

### Ç2 — Epok devrinde ham ızgara yerine alt-hücre bisektör
Devredilen pay hücre etiketinden değil, iki tarafın maliyet alanının farkından (sıfır eşyükseltisi) çizilir;
`maximum_filter` yerine en ucuz komşu. Motor eşyükseltiyi 40 saat tavanında zaten kullanıyor (`contourpy`).
- **Kanıt (prototip, `belgrad_f.py`, aynı pencere, 0,01° ölçü ızgarası):**

  | | Sınır kenarı (px) | Parça | Kopuk yama | Boş |
  |---|---|---|---|---|
  | Önce: yayındaki gövde | 232 | 7 | 5 (32 km²) | 2 km² |
  | Sonra: maliyet alanı + alt-hücre bisektör | 134 | 2 | 0 | 0 |
  | Karşılaştırma: düz km Voronoi | 138 | 2 | 0 | 0 |

- **Etkilenen notlar:** kök neden 4 (5 not) kesin; kök neden 1'deki basamaklı sınırlar kısmen.
- **Bedel:** `uret_petek.py` değişir ⇒ tuz, tam yeniden inşa 7-8 saat; bütün dönem gövdeleri değişir, Değişmez 8
  yeniden ölçülür. Önceki yamalar gibi `denetim/*.diff` olarak hazırlanıp bir sonraki tam inşaya bindirilir.

### Ç3 — Veri: eksik hat ve eksik nokta
Motor değişikliği gerektirmez. Osmanlı–İran 1914 gibi hattı olmayan sınırlara kaynaklı hat; noktasız
bölgelere kaynaklı yerleşim (`arac/sinir_bisektor_olc.py` aday üretir). Kök neden 1 ve 5'in (31 not) ve
#378-380'in çaresi budur; Ç1 hat olmayan yerde hiçbir şey yapmaz.

### Ç4 — Sınır-öncelikli motor (uzun vade, şimdi önerilmez)
Hat olan çağda gövde, hatların kapattığı yüzlerden kurulur; petek yalnız hat olmayan yerde. Büyük yeniden
yazım; Ç1 uygulanıp dayanma tablosu yeniden ölçülmeden karar verilmemeli.

## 4. Öneri

1. **Ç1'i dolgu katmanında** uygula (tuz değişmez), dayanma tablosunu yeniden ölç.
2. **Ç2'yi yama olarak hazırla**, bir sonraki tam inşaya bindir.
3. **Ç3** post-it oturumlarında sürsün; hattı olmayan sınırlar listelensin.

Uygulama Emre'nin ayrı onayını bekler; bu dalda yalnız rapor, ölçüm araçları ve prototipler var.

## 5. Yapılmayan / ölçülmeyen

- Osmanlı gövdesi (`donemler`) dayanma ölçümüne girmedi; Osmanlı taraflı hatların gerçek durumu ölçülmedi.
- Dama tahtası gerçek motorla dar kutuda yeniden üretilmedi (kod + çıktı ölçümüyle teşhis).
- Lazkiye için prototip yapılmadı (sebep veri).
- Ç1'in dolgu katmanında yeniden üretim süresi ölçülmedi.
- Not sınıflaması kural tabanlı; tek tek gözle doğrulanmadı.

## 6. Dosyalar (`denetim/MOTOR-KOK-NEDEN-1225/`)

`hat_olc.py` dayanma ölçümü · `hat_dok.js` hatları motorun yoluyla döker · `proto_dayama.py` Ç1 prototipi ·
`proto_ortak.py`, `belgrad_e.py`, `belgrad_f.py` Ç2 prototipi · `gercek_cikar.py`, `gercek_olc.py` yayındaki
gövdeyi çıkarır/ölçer · `metrik.py`, `sinif.py` not sınıflaması · üç PNG.
Betikler scratchpad yollarıyla yazıldı (`SP` sabiti); yeniden koşturmak için önce
`py arac/kodla.py coz-c data <SP>/devletler_harita.js` ve `... <SP>/dolgu.js dolgu`.
