# HARİTA 2000 DENETİMİ — atlas ↔ CShapes 2.0 (14 Aralık 2026)

**Ölçüldüğü yer:** MAC (M5), worktree `harita-2000-1214-8b935a` (dal `claude/harita-2000-1214-8b935a`), `origin/main` 1437016c2 tabanı; üretilmiş `devletler_harita.js` / `donemler.js` bu worktree'de `kodla.py coz-c` ile açıldı (taban: yayındaki en son koşu çıktısı, `.bin`ler). Ölçüm betikleri: `arac/harita2000_dok.js` · `harita2000_olc.py` · `harita2000_hat.py` · `harita2000_hat_dok.js` (modelsiz, yalnız okur). Kesit günü **2000-06-15** (atlasta bütün 2000 dönemleri 2000-12-31'de biter; 2000-01-01 kesiti aynı 228 devleti verir).

**Referans:** CShapes 2.0 (Schvitz, Girardin, Rüegger, Weidmann, Cederman, Gleditsch 2022, *Journal of Conflict Resolution* 66(1)); `icr.ethz.ch/data/cshapes/CShapes-2.0.geojson`, 26,3 MB, 710 kayıt, 1886–2019. **Lisans: CC BY-NC-SA 4.0** (ICR sayfasından okundu) ⇒ dosya `Documents/atlas-kaynaklar/harita-2000/cshapes/` altında, repoya GİRMEDİ; **hat geometrisi CShapes'ten kopyalanmaz** (ShareAlike bulaşır), yalnız ölçüm. Natural Earth (kamu malı) hat geometrisi kaynağıdır. İndirilen dosya güvenilmez veri sayıldı (`-I` Python, ayrı dizin). CShapes sınırları ~1:… çözünürlükte kıyı çizgili karasal egemenlik poligonlarıdır; deniz-ötesi/ada devletleri kıyıda ölçüm gürültüsü verir.

## 1. Özet

- 2000'de CShapes **177** egemen devlet; atlasta (DEVLET_HARITA) **228** devlet gövdesi (içinde 19 CShapes'te olmayan mikro/bağımlı ülke). Atlas toplam kara alanı **99,931,180 km²**, CShapes **132,117,012 km²** ⇒ atlas **%24.4** eksik; CShapes karasının **32,533,396 km²'si (%24.6) atlasta DELİK**, atlasın 347,564 km²'si CShapes karasının dışında (deniz/göl taşması).
- Devlet başına IoU (atlas∩CShapes / atlas∪CShapes): medyan **0.70**; ≥0,95: **3**; 0,80–0,95: **37**; 0,50–0,80: **98**; <0,50: **39** (toplam 177).
- **D/E/F kapsaması: 2000'de geçerli D/E/F hattı = 0.** Bütün `data/d_sinirlar*.js` (13 dosya, **810 kayıt**) en geç **1923-10-29**'da biter (sınıf dağılımı: E 273 · D 43 · C 143 · YOK 351 · **F 0**). 2000 haritası D/E/F hattıyla DEĞİL, 1923 sonrası için yalnız petek (Voronoi) + yerleşim noktası mantığıyla kurulur.
- 2000 CShapes ortak kara/su sınırı: **296 çift, 224,449 km**; bunun 110,483 km'si (%49) herhangi bir 1923 hattının ±5 km'sinde, **D/E/F sınıfı 1923 hattıyla örtüşen 67,180 km (%30)** — bu örtüşme geometridir, hat 2000'de yürürlükte değildir (tarih dışı).
- **Hayalet künye (ek bulgu):** 2000 gövdesini taşıyan 228 atlas devletinden **15'inin künye ömrü 2000'i kapsamıyor** — Irak (`irak-kralligi` 1921–1958), Ürdün (`urdun-emirligi` →1946), Mısır (`misir-kralligi` →1953), İtalya (→1946), Yunanistan (→1973), Habeşistan (→1974), Polonya (→1939), Yugoslavya (→1945), Japonya (→1947), Romanya (→1947), Macaristan (→1946), İngiliz Malaya (→1957), İrlanda (→1937), Sovyet Rusya (→1991), `tbmm-turkiye` (→1923); `bulgaristan`/`arnavutluk` künyesiz. Yani 1923 sonrası gövde, bilinen son dönemin 2000-12-31'e UZATILMASIYLA dolu görünüyor; bu, kronoloji/künye ile çelişir (Değişmez 1/2 evreninde değil, hayalet-devlet denetimi 2000'de çalışmıyor). **Kök neden bu turda ayrıca ölçülmedi.**

## 2. En kötü 40 devlet (IoU artan)

| # | CShapes devleti | CShapes km² | IoU | Simetrik fark km² | Sınır p95 km | Atlas eşi (baskın) |
|---|---|---:|---:|---:|---:|---|
| 1 | Puerto Rico | 9,147 | 0.001 | 8,327,797 | — | abd |
| 2 | French Polynesia | 12,558 | 0.002 | 564,766 | — | fransa-cumhuriyet |
| 3 | Reunion | 2,642 | 0.004 | 551,614 | — | fransa-cumhuriyet |
| 4 | New Caledonia and Dependencies | 23,883 | 0.009 | 566,995 | — | fransa-cumhuriyet |
| 5 | Brunei | 5,729 | 0.013 | 348,335 | 61.5 | ingiliz-malaya |
| 6 | Nepal | 147,167 | 0.013 | 2,916,909 | 199.1 | hindistan-cumhuriyeti, nepal |
| 7 | Bangladesh | 137,848 | 0.033 | 2,829,883 | 119.3 | hindistan-cumhuriyeti, banglades |
| 8 | Gambia | 10,723 | 0.040 | 220,443 | — | senegal, gambiya |
| 9 | Maldives | 34 | 0.089 | 46 | 383.5 | maldivler-cumhuriyeti |
| 10 | United Arab Emirates | 70,368 | 0.120 | 284,097 | — | umman, birlesik-arap-emirlikleri |
| 11 | Israel | 28,076 | 0.138 | 26,491 | 88.1 | israil-devleti |
| 12 | Singapore | 545 | 0.218 | 1,652 | — | singapur |
| 13 | Armenia | 29,664 | 0.228 | 87,998 | 29.8 | ermenistan-cumhuriyeti, azerbaycan-cumhuriyeti |
| 14 | Papua New Guinea | 461,689 | 0.232 | 358,462 | — | papua-yeni-gine |
| 15 | Jordan | 89,255 | 0.257 | 68,405 | 282.3 | urdun-emirligi |
| 16 | French Guyana | 83,711 | 0.271 | 215,600 | 177.0 | oyana-trio-halklari, fransiz-guyanasi |
| 17 | Surinam | 144,985 | 0.284 | 223,442 | 154.2 | oyana-trio-halklari |
| 18 | Kyrgyz Republic | 199,565 | 0.301 | 142,919 | 234.7 | kirgizistan |
| 19 | Nicaragua | 128,097 | 0.303 | 91,615 | — | nikaragua-cumhuriyeti |
| 20 | Kuwait | 16,753 | 0.312 | 28,639 | 63.5 | kuveyt |
| 21 | Afghanistan | 641,913 | 0.318 | 451,162 | — | afganistan |
| 22 | Yemen (Arab Republic of Yemen) | 453,550 | 0.353 | 297,743 | 278.0 | yemen-cumhuriyeti |
| 23 | Swaziland (Eswatini) | 17,111 | 0.361 | 28,561 | 74.5 | svaziland |
| 24 | Turkmenistan | 471,678 | 0.363 | 478,088 | 137.1 | turkmenistan, ozbekistan |
| 25 | Mongolia | 1,562,924 | 0.372 | 1,055,797 | 228.1 | mogolistan-halk-cumhuriyeti |
| 26 | Uzbekistan | 446,591 | 0.378 | 362,792 | 178.5 | ozbekistan |
| 27 | Burundi | 27,188 | 0.388 | 26,524 | 60.6 | burundi-cumhuriyeti |
| 28 | Bhutan | 39,840 | 0.391 | 25,423 | 129.3 | bhutan |
| 29 | Guyana | 210,584 | 0.392 | 218,866 | — | guyana, macushi-wapishana-halklari, waiwai-halki |
| 30 | Libya | 1,617,564 | 0.404 | 1,018,354 | 861.1 | libya-cumhuriyet-cemahiriye |
| 31 | Lesotho | 30,516 | 0.408 | 33,605 | — | lesoto |
| 32 | Mauritania | 1,038,483 | 0.427 | 618,214 | 687.5 | moritanya |
| 33 | Malawi | 118,484 | 0.463 | 85,104 | — | malavi |
| 34 | Qatar | 11,089 | 0.465 | 12,487 | 12.8 | katar |
| 35 | China | 9,369,260 | 0.466 | 5,054,593 | — | cin-halk-cumhuriyeti |
| 36 | Belize | 22,092 | 0.482 | 18,554 | 41.1 | belize |
| 37 | Slovenia | 20,426 | 0.487 | 11,841 | 41.3 | slovenya |
| 38 | Lebanon | 10,209 | 0.493 | 6,324 | 21.1 | lubnan-cumhuriyeti |
| 39 | Togo | 57,094 | 0.495 | 46,647 | — | togo |
| 40 | Saudi Arabia | 1,924,636 | 0.502 | 960,276 | — | suudi-arabistan |

*Not:* IoU küçük ada devletlerinde (Puerto Riko, Fr. Polinezya, Réunion, Y. Kaledonya) 'eşin büyük ana devlet gövdesi olması' yüzündendir (atlas Fransa/ABD'yi tek gövde sayar, CShapes ada ayrı egemenlik kaydı); onlar kusur değil **kapsam farkı**. Sınır p95 yok (—) = atlas eşi ile CShapes sınırı ölçülemedi/çok parçalı.

## 3. En büyük delik parçaları (CShapes karası, atlasta sahipsiz)

| km² | CShapes sahibi | yaklaşık konum (lon,lat) |
|---:|---|---|
| 6,142,466 | China | [93.72, 37.97] |
| 5,955,207 | Russia (Soviet Union) | [117.98, 55.08] |
| 4,030,691 | Mali | [-5.63, 22.83] |
| 1,100,847 | Saudi Arabia | [47.5, 19.57] |
| 839,666 | Brazil | [-55.49, -9.89] |
| 685,200 | Afghanistan | [61.04, 31.55] |
| 618,737 | Indonesia | [140.66, -4.8] |
| 611,394 | Kazakhstan | [73.74, 44.54] |
| 467,541 | Russia (Soviet Union) | [60.13, 65.87] |
| 437,822 | Canada | [-104.73, 61.94] |
| 430,235 | Venezuela | [-64.33, 4.69] |
| 394,093 | Saudi Arabia | [42.57, 30.05] |
| 379,582 | Canada | [-70.16, 68.19] |
| 347,337 | Russia (Soviet Union) | [97.77, 73.69] |
| 289,864 | Canada | [-119.62, 49.16] |
| 276,055 | Turkmenistan | [56.25, 41.3] |
| 239,493 | United States of America | [-82.64, 45.21] |
| 238,832 | Canada | [-125.59, 62.86] |
| 218,288 | Kazakhstan | [62.45, 43.56] |
| 214,182 | United States of America | [-110.99, 35.69] |

Delik büyük ölçüde **tek tek devlet gövdelerinin çöl/dağ/taiga içinde `__BOSLUK__` kalmasıdır** (Çin 6,1 M km² Tibet-Sincan, Rusya 6,0 M km² Sibirya, Mali/Sahra 4,0 M km²…); petek motoru yerleşim noktası olmayan alanı boş bırakır (CLAUDE.md: *"noktası olmayan bölge en yakın peteğe emilir"* — 2000 için bu emilim çalışmıyor ya da `__BOSLUK__` işaretli). Kök neden bu turda ölçülmedi.

## 4. Sahibi yanlış / taşan (atlas devleti CShapes'te başka devlete düşen alan, en çok 15)

| atlas devleti | baskın CShapes eşi | başka devlette km² | karadışı km² |
|---|---|---:|---:|
| sovyet-rusya | Russia (Soviet Union) | 248,099 | 19,880 |
| abd | United States of America | 202,774 | 23,890 |
| brezilya-cumhuriyeti | Brazil | 188,647 | 7,832 |
| sudan-cumhuriyeti | Sudan | 167,425 | 425 |
| hindistan-cumhuriyeti | India | 160,192 | 3,634 |
| oyana-trio-halklari | Brazil | 143,328 | 0 |
| orta-afrika-cumhuriyeti | Central African Republic | 140,970 | 0 |
| kanada | Canada | 140,840 | 22,006 |
| ozbekistan | Uzbekistan | 136,647 | 0 |
| kazakistan | Kazakhstan | 133,838 | 566 |
| peru-cumhuriyeti | Peru | 129,648 | 958 |
| zambiya | Zambia | 129,235 | 0 |
| fas | Morocco | 119,901 | 1,141 |
| mogolistan-halk-cumhuriyeti | Mongolia | 118,882 | 0 |
| paraguay-cumhuriyeti | Paraguay | 107,685 | 0 |

## 5. D/E/F hat kapsaması — 2000 çiftleri (örtüşmesi en zayıf 25, km farkı)

| çift | ortak sınır km | herhangi 1923 hattıyla örtüşen km | D/E/F hattıyla örtüşen km |
|---|---:|---:|---:|
| Russia (Soviet Union) – Kazakhstan | 7089 | 7 | 0 |
| China – Mongolia | 4670 | 6 | 0 |
| Russia (Soviet Union) – Mongolia | 3347 | 5 | 0 |
| India – Pakistan | 2714 | 0 | 0 |
| India – Bangladesh | 2221 | 0 | 0 |
| Uzbekistan – Kazakhstan | 2206 | 0 | 0 |
| Afghanistan – Pakistan | 2206 | 8 | 6 |
| Mali – Mauritania | 2191 | 0 | 0 |
| China – India | 2147 | 182 | 182 |
| Congo, Democratic Republic of (Zaire) – Zambia | 1959 | 17 | 17 |
| Gabon – Congo | 1633 | 0 | 0 |
| Laos – Vietnam, Democratic Republic of | 1611 | 5 | 5 |
| Turkmenistan – Uzbekistan | 1603 | 8 | 8 |
| Russia (Soviet Union) – Ukraine | 1556 | 0 | 0 |
| Mauritania – Morocco | 1539 | 0 | 0 |
| Kazakhstan – China | 1518 | 9 | 0 |
| Morocco – Algeria | 1556 | 151 | 0 |
| Ecuador – Peru | 1285 | 6 | 6 |
| Mali – Algeria | 1244 | 0 | 0 |
| Niger – Chad | 1235 | 13 | 13 |
| India – Myanmar (Burma) | 1221 | 0 | 0 |
| Saudi Arabia – Yemen (Arab Republic of Yemen) | 1153 | 0 | 0 |
| Mali – Burkina Faso (Upper Volta) | 1126 | 0 | 0 |
| Libya – Egypt | 1131 | 6 | 0 |
| Colombia – Peru | 1097 | 17 | 17 |

*Değişmez 8a/8b/8k/8m* (ana ağaç taban ölçümü, bu worktree, `py arac/denetle.py` → **çıkış 0**): 8a ✓ 290 birim (tavan 294) · 8b ✓ 0 · 8k ✓ 37 TAM KÖR hat · 8m ✓ 460 hat. Bu ölçümler **2000'i kapsamaz** (hat kayıtları 1923'te biter; 8a yalnız hat-geçerli günlerde sorar) — 2000 için bu denetimler **boş yere temiz**'tir ("temiz rapor sorulmayan soruda temiz değildir").

## 6. Ölçülemeyenler / sınırlar

- Sınır p95 yalnız dış sınır çevresinde 300 örnekle (kaba); kıyı hattı farkı (atlas kıyı: `motor_kara`, CShapes: kendi kıyı) ada/fiyortlu kıyıda p95'i şişirir. Milimetrik ölçüm DEĞİL.
- Atlas gövdesi CShapes devletiyle **geometriyle** eşlendi (ad eşlemesi yok); çok devletli eşlemelerde (örn. Nepal ↔ Hindistan+Nepal) IoU alçak çıkar — IoU'nun KAYNAĞI ya delik ya yanlış sahip, ikisi birlikte okunmalı.
- 2000-01-01 ve 2000-12-31 kesitleri ayrıca çıkarılmadı (dönemlerin tamamı 2000-12-31'de bitiyor ⇒ 06-15 temsilîdir; 12-31'de dışlayıcı uç nedeniyle yalnız 1 devlet görünür — bu ayrıca bir veri sınır-koşulu).
- Deniz sınırları, enklavlar (Banglades–Hindistan), ihtilaflı kesimler (Keşmir, Batı Sahra) ölçülmedi.

## 7. FAZ 2 PİLOT — ölçüm özeti

Çift başına: NE 10m ortak sınırı ↔ CShapes 2000-06-15 ortak sınırı. Yazılma koşulu: hat→CShapes p95 ≤ 5 km **ve** CShapes ortak sınırının ≥%90'ı ±5 km içinde.

| çift | NE km | CShapes km | hat p95 km | CShapes kapsama | parça | sonuç |
|---|---:|---:|---:|---:|---:|---|
| mn-cn | 4709 | 4671 | 5.5 | 0.945 | 1 | yazılmadı |
| np-in | 1488 | 1389 | 3.5 | 1.0 | 1 | **YAZILDI** |
| bd-in | 2440 | 2219 | 3.8 | 1.0 | 2 | yazılmadı |
| kg-cn | 879 | 858 | 2.7 | 1.0 | 1 | **YAZILDI** |
| kw-iq | 219 | 201 | 2.0 | 1.0 | 2 | **YAZILDI** |
| jo-il | 310 | 381 | 2.8 | 0.781 | 2 | yazılmadı |
| af-pk | 2265 | 2206 | 2.9 | 1.0 | 1 | **YAZILDI** |
| ye-sa | 1181 | 1153 | 4.6 | 0.98 | 1 | **YAZILDI** |
| kz-cn | 1543 | 1518 | 2.9 | 0.996 | 1 | **YAZILDI** |
| pk-cn | 361 | 450 | 5.3 | 0.751 | 1 | yazılmadı |

**Yazılan: `data/d_sinirlar_2000.js` (`window.D_SINIRLAR_2000`, 7 kayıt, 6 çift, sınıf E)** — `index.html`e `<script>` satırı eklendi (`paket_29`dan sonra; küçük dosya paketlenmedi, `paketle topla` yayın kapısına bırakıldı). Çiftler: Nepal–Hindistan (1 488 km) · Kırgızistan–Çin (879 km) · Kuveyt–Irak (2 parça, 219 km) · Afganistan–Pakistan (2 265 km) · Yemen–Suudi Arabistan (1 181 km) · Kazakistan–Çin (1 543 km). Her kaydın `geometri_kaynagi`/`degisti`/`kesinlik_*`/`dayanak` alanı yazılı; şema `denetim/SEMA-D-0916.md` §2 aynen.

**Yazılmayan 4 çift ve neden:**
- Moğolistan–Çin: hat p95 5,5 km (eşik 5; CShapes kapsama %94,5) — eşik hafifçe aşıldı; eşik gevşetilmedi.
- Ürdün–İsrail: CShapes kapsama %78 (hat 310 km, CShapes 381 km: Ölü Deniz/Akabe kesimi farklı çiziliyor).
- Pakistan–Çin: kapsama %75 (361 ↔ 450 km: Şaksgam/Keşmir ihtilaf kesimi NE ↔ CShapes farklı).
- Banglades–Hindistan: ölçüt geçti (p95 3,8 km) AMA `denetle` **8k** (TAM KÖR 37→38) verdi ⇒ hat yazılmadı (körlük defteri koşu sonrası; BORÇ).

**Kronoloji (Değişmez 2) etkisi:** hatlar `d:`/`v:` kırılması üretmez (kısıt duvarıdır); kronoloji maddesi gerekmez. Ama her hattın `f` tarihi (örn. 1996-07-04, 1994-04-26, 1993-05-27) **hat dayanağının antlaşma tarihidir**; bu antlaşmaların kronoloji maddeleri (`kronoloji_sinir_halef_1923_2000.js` vb.) bu turda ARANMADI.

**Tam koşu sonrası beklenen etki (TAHMİN, ölçülmedi):** `MOTOR_SINIR_KISIT=1` ile C/D/E/F hattı gövdenin kesin kısıtı; hat çevresi 80 km koridorda petekler hatta oturur ⇒ ilgili devletlerde karşı yakaya taşan alan düşer. Ölçü: koşu sonrası `arac/harita2000_olc.py` aynı betikle yeniden koşturulur (önceki IoU: Nepal 0,013 · Kırgızistan 0,302 · Kuveyt 0,312 · Afganistan 0,318 · Yemen 0,353 · Kazakistan 0,592). Ancak bu IoU'nun asıl kusuru **delik + hayalet künye** (bkz. §1, §3); hat yalnız SAHİBİ-YANLIŞ/taşma kusurunu giderir, deliği DOLDURMAZ. Hat tek başına IoU'yu bu devletlerde yüksek eşiğe çıkarmaz.

**Doğrulama:** `py arac/denetle.py` çıkış **0** (8a 290 · 8b 0 · 8k 37 TAM KÖR · 8m 460→469 hat evreni; yeni 6 kayıt 8k'ya körlük EKLEMEDİ). Tam koşu YAPILMADI.

## 8. Dayanak notu (kaynak kuralı)
Hat geometrisi: Natural Earth 10m (bugünkü sınır; vekil). Antlaşma kayıtları (Sugauli 1816, Durand 1893, Çin–Kırgızistan 1996, Kazakistan–Çin 1994, BMGK 833/1993, Cidde 2000) **metinleri bu turda OKUNMADI**; `dayanak.tur` = "antlaşma KAYDI (metin OKUNMADI)". Çift teyit/akademik kaynak (IBS serisi, *International Boundaries Research Unit*, TDV-dışı) **sıradaki iş**; TDV bu bölgede (Nepal, Kırgızistan, Kazakistan) yetersiz. **Hat sınıfı E**; F için 2000 tanınma tablosu yok (`denetim/TANINMA-1923-0916.json` 1923'tür).

## 9. DALGA 0 ÖLÇÜMÜ (14 Aralık, Emre bu ekranda onayladı) — §1 "hayalet künye" bulgusu DÜZELTİLDİ
**§1'deki "15 hayalet künye" maddesi YANLIŞTI ve geri çekildi.** `DEVLET_HARITA` kimlikleri künye değil **`harita:` boya anahtarıdır** (`VERI-YAPISI.md:449`): `irak-cumhuriyeti` → `harita:"irak-kralligi"`, `urdun-hasimi-krallik` → `urdun-emirligi`, `misir-cumhuriyeti` → `misir-kralligi`, `italya-cumhuriyeti` → `italya` (ölçüldü, `data/devletler.js`). Yerleşim verisi 2000'i doğru künyelerle taşıyor (örn. Irak yerleşimlerinde `d:"irak-cumhuriyeti"` 1958-07-14→2000-12-31). Yani künye düzeltmesi **gerekmiyor**; "sınıflandır → kısalt/genişlet" kuralı uygulanacak vaka yok. Asıl ek bulgu: 2000 gövdesi adını boya anahtarından alıyor (kullanıcıya ad görünüyorsa yanıltıcı olabilir) — görünür ad kaynağı bu turda ölçülmedi. (`denetim` §1'in o maddesi geçersizdir.)

**Delikler (Çin 6,1 · Rusya 6,0 · Mali 4,0 M km² parçaları):** hipotez "noktası yok" kısmen doğru, çoğunlukla YANLIŞ:
- Delik içinde kalan en iyi kaplama adaylarının (NE 10m nüfuslu yerler, kamu malı; açgözlü kaplama, R≈300 km) birçoğu **zaten yerleşim verisinde** var (Çin: Baotou, Xi'an, Chifeng, Hotan, Turpan, Çamdo, Mali: Mopti — en yakın mevcut nokta <0,1°). Yani noktalar var ama petekleri deliği doldurmuyor ⇒ kök neden **motor erişimi** (puan halkası 400 km, çöl ufku `_COL_UFUK_SAAT`, `MOTOR_COL_GIRINTI_KAPALI=1`; KOSU-YAYIN.md) — **motor dosyaları donuk; bu turda dokunulmadı.**
- Gerçekten noktasız çekirdekler (en yakın mevcut nokta ≥2°): Rusya — Novy Urengoy (5,7°), Aldan 5,2°, Inta 4,0°, Udaçnıy 6,8°, Tura 4,6°, Susuman 3,3°, Sangar 3,0°, Saskılah 5,8°, Omolon 3,3°; Çin — Golmud (3,7°), Nagçu (2,0°); Mali — Taoudenni (3,8°). Kaplama sonrası bile Rusya'da 257/347, Çin'de 45/119 örnek nokta 300 km dışında kalır (hole örnekleme 2°).
- **Yazılmadı:** bu yerlerin kuruluş/ilk anılış tarihi ve ilk sahibi kaynakla okunmadı; "tarih uydurma" yasak, "noktası olmayan..." kuralı için kaynaklı `s:` zinciri gerekir. 12 yerleşimlik aday liste + ölçüm: `denetim/HARITA-2000-DELIK-ADAY-1214.json` (ham). Tam koşu olmadan etkisi görülemez; beklenen IoU değişimi **ölçülemez/tahmin edilemez** (motor erişimi baskın).
- **Öneri:** (a) kaynak okuma işi (TDV/İSAM yetersiz; Rusya/Çin/Mali için kaynak: ulusal gazetteer, NE metaverisi ≠ tarih kaynağı) önce; (b) delik nedenini motor tarafında ölçecek tek-devlet deney koşusu (Emre başlatır) — Çin'in Tibet/Kuzeybatı dilimi için; (c) motor değişikliği Emre kararıdır (donuk dosya).


## 10. DALGA 1 (Emre, 14 Aralık 2026, "Evet, Dalga 1 başlasın" — bu ekranda)

**Etiket adları (js/app.js, `etiketAdiTarihte`):** `DEVLET_HARITA.ad` boya anahtarı künyesinin adıdır ve tüm dönemlerinde sabittir.
Etiket artık o güne düşen künyenin adını alır; boya anahtarları ve id'ler değişmedi, üretilmiş dosyaya dokunulmadı, çeviri anahtarı yok.
Ölçüm (2000-06-15, 209 gövde): 44 gövdede künye adı farklı; **12'sinde eski ad çağ dışı → tarihe göre adlanır**
(Macaristan, Yugoslavya, Irak, Mısır, Ürdün, TBMM→Türkiye Cumhuriyeti, Sovyet Rusya→Rusya Federasyonu, Habeşistan→Etiyopya,
Meiji Japonya→Japonya, İngiliz Malaya→Malezya, İrlanda, Romanya). ~15'inde kapsayan künyenin adı kendisi çok çağlı
("İspanya (Kastilya-Aragon)", "Nepal (Malla → Gorkha)", "Yunanistan (Cunta…)") ve daha kötü olurdu → **elle bırakıldı**.
Suriye "(1961'den)" ve Kosova "BM UNMIK" 2000 için doğru; Makedonya künyesi "(2019'dan Kuzey Makedonya)" çok çağlı kaldı (borç).

**Hatlar:** `arac/harita2000_pilot.py` 18 çiftten 14 kayıt yazdı (öncekiler 7 → şimdi 14). Yeni çiftler, p95 ≤5 km ve kapsama ≥%90:
Ürdün–Suudi (p95 3,1; 1,00), Ürdün–Suriye (2,2; 1,00), Ürdün–Irak (2,8; 1,00), Türkmenistan–Özbekistan (2,6; 0,997),
–İran (3,0; 1,00), –Afganistan (2,8; 1,00), –Kazakistan (2,4; 1,00). Tarihler: antlaşma günü OKUNMADI; f iki künyenin ortak başlangıcı
veya YYYY-01-01. **Yazılmayan:** San Marino–İtalya (CShapes 2.0 mikro devleti kapsamaz → ölçüt yok), Ürdün–İsrail (kapsama 0,78),
Banglades–Hindistan önceki turdaki gibi (denetle 8k tam kör); Nepal–Hindistan önceki turda yazılmıştı.
