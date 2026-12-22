# Kudüs 638 → 1244 sahiplik zinciri önerisi (HAVVA 23 ARALIK, 23.12.2026 ~06:15; MACAIR 23 emri)

Sorun: `data/yerlesimler.js` Kudüs `s:` → `{f:"0638-01-01",t:"1244-07-11",d:"__BOSLUK__"}` (beyan: dilimler kaynakla okunmadı). Altı yüzyıl haritada delik.
Bu dosya ÖNERİdir; veriye yazılmadı (koşu inişinden sonra veri oturumu uygular). Boşluk doldurma merdiveni: ① TDV — **OKUNMADI**
(HAVVA Chrome'unda bot doğrulaması, atlatılmadı) → ② akademik kaynaklar:

- **K1** = G. Le Strange, *Palestine under the Moslems: A Description of Syria and the Holy Land from A.D. 650 to 1500* (London: Palestine
  Exploration Fund, 1890), "Chronological Table" s. xix-xxii (archive.org palestineundermo00lestuoft, tam metin okundu).
- **K2** = [F. Buhl], "al-Ḳuds", *The Encyclopaedia of Islam* (1. bs.), II (Leiden: Brill, 1927), tarih bölümü (archive.org
  in.ernet.dli.2015.529972, OCR iki sütun karışık; okundu).
- OKUNMADI: M. Gil, *A History of Palestine 634-1099* (CUP 1992); Runciman; Prawer; EI2/EI3 "al-Ḳuds"; Iranica; DergiPark (denenmedi).
- Hicrî→Jülyen: tablo takvimi (aritmetik, ±1 gün). Gün kaynakta yoksa: hicrî yıl ∩ mîlâdî yıl kesişiminin ilk günü (CLAUDE.md "Hicrî yıl").

## Önerilen `s:` zinciri (Kudüs)

| # | d | f | t | Kaynak / gerekçe | Kesinlik |
|---|---|---|---|---|---|
| 1 | hulefa-yi-rasidin | **0638-01-23** | 0661-07-29 | K2: Kudüs 17 H (638) teslim, Ömer'in antlaşması; f = 1 Muharrem 17. **ÇELİŞKİ**: K1 kapitülasyonu 636 (15 H) altında sayar. t = künye emevi f (gün komşudan: künye; K1 "661 (40/41)") | f: yıl (hicrî kesişim), t: künye |
| 2 | emevi | 0661-07-29 | 0750-08-05 | K1: "661—750. Fourteen Omayyad Khalifs reigning at Damascus"; uçlar künye emevi f/t (K1 yıl ile uyumlu) | yıl (gün künyeden) |
| 3 | abbasi | 0750-08-05 | **0878-01-01** | K1: "750 (132) ... Abbaside"; K1 "878 (264) Ahmad ibn Tulun ... gains possession of Syria"; K2 "In 265 (878) it passed to the Tulunids". 264 H ∩ 878 = 878-01-01…09-02; 265 H ∩ 878 = 09-03…: iki kaynak 878'de birleşir, hicrî yıl ayrışır → yıl hassasiyeti | yıl |
| 4 | tolunogullari | 0878-01-01 | 0905-01-11 | K1: Tolunîler Suriye'de "to A.D. 904 (292)"; K2 "in 292 (905)". t = künye tolunogullari t (292 H içinde: 904-11-13…905-11-01) | yıl (t künyeden) |
| 5 | abbasi | 0905-01-11 | **0935-01-01** | K1: 904/905'te Tolunî sonu; "934—969 (323—358). Ikhshidi Princes ... hold Damascus with Southern Syria and Palestine". 905-934 arası doğrudan Abbâsî (K1 dolaylı; K2 OCR bozuk) — **BEYANLI YAKLAŞIKLIK** (aradaki dönem kaynakta adıyla değil, ardıllıkla) | yıl |
| 6 | ihsidi | 0935-01-01 | 0969-07-06 | K1: 934 (323) Muhammed el-İhşîd; f = künye ihsidi f (323 H ∩ 935). t: K1 "969 (358) Al Mu'izz ... drives the Ikhshidis out of Southern Syria and Palestine"; künye ihsidi t. Not: Filistin'in fiilen alınışı 970 olabilir (K1 tek satır; okunmadı) | yıl |
| 7 | fatimi | 0969-07-06 | **1070-10-09** | K1 + K2: Atsız 463 H'de Kudüs'ü aldı (K2 "Atsiz ... in 463 (1070) conquered the city"; K1 "1070 (463) ... Atsiz ... conquers Jerusalem"). f = 1 Muharrem 463. **ÇELİŞKİ (açık)**: modern literatür 465/1073 (Gil 1992 — okunmadı). İki okunan kaynak 463'te birleşir | yıl (hicrî kesişim) |
| 8 | buyuk-selcuklu | 1070-10-09 | 1079-01-01 | K1: Atsız Kudüs'ü "in the name of the Abbaside Khalifs" alır (Selçuklu emîri); K2: 469 (1076/77) şehrin isyanı ve Atsız'ın yeniden alışı (kısa ara: yerel isyan, ayrı dilim önerilmez); K2: Tutuş Atsız'ı öldürttü. t = künye suriye-selcuklu f. `buyuk-selcuklu` künye ömrü uygulamada kontrol edilmeli | yıl |
| 9 | suriye-selcuklu | 1079-01-01 | **1091-02-23** | K2: Tutuş (Dımaşk) Atsız'ı öldürttü; K1/K2: 484 (1091) Kudüs Artukoğulları'na (İlgazi ve Sökmen) verildi; t = 1 Muharrem 484 | yıl |
| 10 | artuklu | 1091-02-23 | **1095-12-31 / 1098** | K1: "1091 (484). Il Ghazi and Sukman, sons of Ortok, Governors of Jerusalem"; K2: "in 484 (1091) Jerusalem was given to Sukman". Bitiş: **ÇELİŞKİ** — K1 "1096 (489). Jerusalem retaken by the Fatimite General of Al Musta'ali", K2 "In 489 (1096) the Fatimid Sultan al-Musta'li again succeeded in taking the city" (iki okunan kaynak 489/1096; f = 1 Muharrem 489 = 1095-12-31) ↔ modern literatür Ağustos 1098 (491 H; okunmadı). **Hakem gerekir**; okunan kaynak kuralıyla 1095-12-31 | yıl |
| 11 | fatimi | 1095-12-31 | 1099-07-15 | K1/K2 (yukarıda); t: K1 "1099, July (492). Jerusalem conquered by Godfrey de Bouillon"; gün = künye kudus-kralligi f (gün komşudan: künye; okunan kaynak yalnız ay) | ay (gün künyeden) |
| 12 | kudus-kralligi | 1099-07-15 | 1187-10-02 | K1: Latin Kings 1099-1187; "1187, July (583). Defeat of Crusaders at Hattin; Saladin reconquers Jerusalem"; K2: Selâhaddin kuşatması ve teslim (1187). **t günü kaynaklarda yok** (2 Ekim 1187 / 27 Receb 583 yaygın gün; okunan kaynakta YOK) → teyit gerek; yoksa 1187-01-01 değil, 583 H ∩ 1187 kuralı (583 H = 1187-03-13…) | f gün (künye), t teyitsiz |
| 13 | eyyubi | 1187-10-02 | **1229-01-01** | K1: "1229. Emperor Frederick II obtains Jerusalem by treaty from Sultan Kamil of Egypt; ten years' truce"; K2: "in 626 (1229) ... Jerusalem — except the Muslim sacred places on the Haram — and a narrow corridor to the sea were ceded to him for ten years". 626 H ∩ 1229 → 1229-01-01 (626 H = 1228-11-30…). Gün (Yafa antlaşması Şubat, teslim Mart 1229) okunan kaynakta yok | yıl |
| 14 | kudus-kralligi | 1229-01-01 | **1239-01-01** | K2: "for ten years"; "When the period had expired, a son of al-Mu'azzam who ruled in Kerak ... fell upon the holy city, destroyed the citadel and forced the inhabitants to capitulate" (an-Nâsır Dâvûd). Yıl: on yıllık süreden 1239 (K2 yılı açıkça vermiyor) — **BEYANLI YAKLAŞIKLIK** | yıl |
| 15 | eyyubi (Kerek kolu) | 1239-01-01 | **1243/1244** | K2 (yukarıda). Kerek Eyyûbîleri için `eyyubi-kerek` künyesi var (ömrü uygulamada kontrol edilmeli) — d önerisi `eyyubi-kerek` | yıl |
| 16 | kudus-kralligi | 1243/1244 | 1244-07-11 | K2: Hıristiyanlar Dımaşk'lı Sâlih İsmâil'i destekleyerek "came once more into undisturbed possession of the holy city (1244)"; ardından Harezmliler (K1 "1244. Jerusalem sacked by the Kharizmians"). t = mevcut atlas eyyubi f (1244-07-11, kendi kaynağıyla) | yıl |

Sonrası mevcut zincir: eyyubi 1244-07-11 → 1250-04-30, `__BOSLUK__` 1250-04-30 → 1253-04-01 (bu turda bakılmadı; Memlûk'a bağlanmalı).

## Açık çelişkiler (CELISKI-DEFTERI'ne)
- 638 ↔ 636 (Kudüs'ün teslimi): K2 17 H/638 ↔ K1 636 (15 H). Seçilen 638 (atlasın mevcut kırılması + K2).
- Atsız: 463/1070-71 (K1, K2) ↔ 465/1073 (modern, okunmadı).
- Fâtımî geri alışı: 489/1096 (K1, K2) ↔ 491/1098 (modern, okunmadı). Haritada 2,5 yıl fark yaratır → **TDV/Gil okunmadan uygulanmamalı**.
- 1187 teslim günü ve 1229 devir günü okunan kaynaklarda yok.

## Kalite notu
- K1 ve K2 yüz yıllık eserlerdir; ikisi de birincil kroniklere (İbnü'l-Esîr, Mücîrüddîn) dayanır, birbirinden kopya değildir ama aynı
  geleneğe dayanır. Uygulamadan önce TDV «Kudüs» ve EI2 «al-Ḳuds» (Goitein/Grabar) ile çift teyit önerilir; bütün dilimler `kaynak:`a
  "BEYANLI: K1/K2 yıl hassasiyeti" ile yazılmalı.

## İkinci teyit (Sonnet ajanı, 23.12)

Yeni okunan kaynaklar (archive.org açık tam metin; indirilenler `Documents\atlas-kaynaklar\kudus\`, repoda yok):
- **S1** = K. M. Setton (ed.), *A History of the Crusades*, I: *The First Hundred Years* (ed. M. W. Baldwin; Univ. of Wisconsin Press, 2. bs. 1969), archive.org `setton-wisconsin-history-of-the-crusades-vol-1`. Sayfa numaraları OCR sayfa başlığından (±1).
- **S2** = aynı seri, II: *The Later Crusades, 1189-1311* (ed. R. L. Wolff - H. W. Hazard; 1969), `setton-wisconsin-history-of-the-crusades-vol-2`.
- **ST** = G. Stevenson, *The Crusaders in the East* (Cambridge UP, 1907), `crusadersineast01stevgoog` (hicrî-Jülyen dipnotlu; İbnü'l-Esîr, Sıbt, Makrîzî'ye dayanır).
- Bağımsızlık: S1, S2 farklı bölüm yazarlarıdır; ST 1907'de Arapça kroniklerden ayrı derlemedir. K1/K2 (ilk bölüm) ile S/ST birbirinden kopya değildir.
- OKUNMADI: M. Gil (CUP 1992; archive.org'da açık tam metin yok, yalnız ödünç/alakasız), Runciman (ödünç kopya, 403 riski; denenmedi), EI2/EI3, DergiPark (bu turda bakılmadı), TDV (talimatla kullanılmadı).
- Hicrî→Jülyen: tablo takvimi (±1 gün); kendi betikle hesaplandı. 27 Receb 583 = 2 Ekim 1187 Jülyen (Cuma, kaynakla uyumlu); 28 Rebîülevvel 626 = 24 Şubat 1229; Ramazan 491 = 2-31 Ağustos 1098; 463 H = 9 Ekim 1070 - 28 Eylül 1071; 465 H = 1072-09-17 - 1073-09-06.

### 1. Fâtımîlerin Kudüs'ü Artuklulardan geri alışı — HAKEM SONUCU: 1098 (Ağustos); gün 26 Ağustos 1098 tek kaynakta
- S1 s.316 (X. bölüm, Antakya'dan Askalan'a): "In August 1098 the Egyptians captured Jerusalem and by autumn they had reoccupied the country" (Afdal'in orduları).
- S1 s.95: "Jerusalem was recaptured in 1098 from the Artukid Turkoman chiefs who held it as a Selchukid fief."
- S1 "Important Dates" tablosu: "1098 August 26 — The vizir al-Afdal takes Jerusalem from the Artukids for the Fatimids" (satırlar hizalı okundu; OCR iki sütun). Tek gün kaynağı bu.
- ST s.20: "he captured Jerusalem from its Turkish governor, in the summer of 1098".- Hüküm: K1/K2'deki "489 (1096)" üç bağımsız kaynakça (S1 iki yer, ST) reddedilir; 26 Ağustos 1098 ≈ 25 Ramazan 491 (tablo). Önerilen halka: artuklu t = 1098-08-26 (gün tek kaynaklı: ic_not'a "gün S1 kronoloji tablosu; ay S1 s.316 ile çift teyit"); 1095-12-31 kaldırılmalı. Atlasta 1096-1098 arası ~2,6 yıl Artuklu'da kalır.

### 2. Atsız'ın Kudüs'ü alışı — HAKEM SONUCU: 463 H / 1071 (yıl; gün yok); 465/1073 hiçbir okunan kaynakta yok
- S1 s.94: "Atsiz occupied Palestine and looted Jerusalem, and after Badr's removal to Egypt besieged and captured Damascus (1075)." (Sıra: Sûr kuşatması 1070 sonrası.)
- S1 Important Dates: "1071 — The Turkoman Atsiz occupies Jerusalem" (tarih/olay sütunları hizalı).
- K1 "1070 (463)" ve K2 "463 (1070)" (önceki turda okundu).
- Hüküm: 463 H = 1070-10-09 → 1071-09-28 Jülyen; S1'in 1071'i ile kesişim 1071-01-01 … 1071-09-28. Gil (465/1073) okunmadı → AÇIK kalan tek ihtimal. Öneri: f = 1071-01-01, ic_not'ta "463 H ∩ 1071; Gil okunmadı".

### 3. Selâhaddin'e teslim — HAKEM SONUCU: 2 Ekim 1187 (Cuma, Jülyen) = 27 Receb 583 (tablo)
- S1 s.586 (XVIII, Selâhaddin'in yükselişi): "After a siege of less than a fortnight the city surrendered on October 2 on terms"
- S1 s.617 (XIX, Kudüs'ün düşüşü): "The Moslem occupation, which commenced on October 2 (a Friday, and therefore considered a good omen by the Moslems)"
- ST s.253: "It was Friday 2nd October 1187 when the exodus from the town began and the Moslems took possession." Dipnotta Receb ayı (Muhyiddin'in şiiri).
- Hüküm: 2 Ekim 1187; 27 Receb sayısı okunan hiçbir kaynakta yok, yalnız tablo hesabı bunu verir (Cuma ile uyumlu). Halka t = 1187-10-02 sağlam; "27 Receb" ic_not'ta "tablo hesabı" diye yazılsın.

### 4. 1229 — HAKEM SONUCU: antlaşma 18 Şubat 1229 (Yafa; 10 yıl 24 Şubat'tan) · Kudüs'e fiilî giriş/teslim 17 Mart 1229
- S2 s.612 (XVII): "After he had concluded the treaty of Jaffa with the sultan al-Kamil on February 18, 1229, and had crowned himself king of Jerusalem"
- ST s.312: "A treaty was drawn out and signed on the 18th of February (1229). It was agreed that there should be peace for ten years dating from the 24th of the month." (24 Şubat = 28 Rebîülevvel 626, Makrîzî)
- S2 s.458 (XII, II. Friedrich Haçlısı): "pilgrims for Jerusalem, which he entered on March 17, 1229. Here the agent of the sultan, the qadi Shams-ad-Din, awaited his arrival to make the formal surrender."
- ST s.309-310 dipnot: Jaffa tahkimi bittikten sonra "Frederick visited Jerusalem ... on the 17th of March."
- Hüküm: atlasın "1229-01-01" yılsal tahmini yerine 1229-03-17 (fiilî devir; antlaşma 02-18'de, devir 03-17'de; iki kaynak 17 Mart). Öneri: eyyubi t = 1229-03-17 (kudus-kralligi f).

### 5. 1239 Kerek'li en-Nâsır Dâvûd ve 1243/1244 — kısmen HAKEM SONUCU, kısmen AÇIK
- (a) HAKEM SONUCU: şehir 7 Aralık 1239'da (21 günlük kuşatma), Davud Kulesi 13 Aralık 1239'da alındı. ST s.317: "It was carried by assault after twenty-one days siege (7th December 1239) and the tower of David was captured six days later." S2 s.706 (XX, Eyyûbîler): "an-Nasir Da'ud laid siege to it, and in the middle of December succeeded in storming the Tower of David and reoccupying the city." (Gazze yenilgisi 13 Kasım 1239'dan "bir ay sonra": S2 s.477). Önceki taslağın "1239-01-01" yanlıştır; doğrusu 1239-12-07 (kule 12-13).
- (b) Hıristiyanlara dönüş AÇIK: S2 s.484 (XIII): Theobald-Peter of Dreux "returned the holy city to its most recent Christian guardians, the imperial agents" (1240 sonu - 1241 antlaşmaları; tek tarih verilmez; s.480-481 Kudüs'ü Nâsır'ın elinde sayar); ST okunan sayfalarında (s.317-322) 1240-41'de Kudüs'ün Latinlere dönüşünü anlatmaz, Kudüs'ün tam devrini 1244'e koyar. S2 s.558 "by 1243" Kudüs krallıkta sayılır. Bu üç ifade çelişir.
- (c) HAKEM SONUCU (İsmâil tam devri): 1244 ilkbahar sonu/yaz başı. S2 s.708: "in the spring of 1244 gave them full possession of Jerusalem, in agreement with Da'ud of Kerak and al-Mansur of Homs"; ST s.322: "(beginning of the summer of 1244) ... surrendered all control of Jerusalem" (dipnot: Ebü'l-Fidâ'ya göre 641 H sonundan önce = 8 Haziran 1244'ten önce). Gün yok.
- (d) Harezmli düşüşü: S2 s.708 ve ST s.322 "23rd August 1244"; S2 s.562 ise "On July 11 the Khorezmians burst into the city ... the citadel held out" (şehre giriş; kale sonra). Atlas t=1244-07-11 şehre giriş günüdür; kalenin düşüşü 23 Ağustos (iki kaynak). HAKEM SONUCU: şehir 11 Temmuz'da girildi (yalnız S2), düşüş 23 Ağustos 1244 (S2+ST); hangisinin atlas "sahiplik" olacağı karar (öneri: 1244-07-11 kalsın, ic_not'a 23 Ağustos beyanı).

### 6. 1099 Haçlı fethi — HAKEM SONUCU: 15 Temmuz 1099 (Cuma, Jülyen)
- S1 s.342 (X): "the capture of Jerusalem on July 15, 1099"; S1 s.368 (XI): "After the capture of the city of Jerusalem on July 15, 1099"; S1 Important Dates "1099 July 15".
- ST s.34-35: "on Friday the 15th Godfrey's troops successfully scaled" (Temmuz 1099, ilk haftadan sonra). 
- Hüküm: 1099-07-15 sağlam; önceki halka t=1099-07-15 doğru.

### Özet ve uygulama önerisi (önceki tablo için düzeltmeler)
- Halka 10: artuklu t 1095-12-31 → **1098-08-26** (halka 11 fatimi f aynı gün; süresi 1098-08-26 → 1099-07-15; K1/K2 489/1096 kaldırılır).
- Halka 12 (Haçlı) t = 1187-10-02 (iki kaynak + ST); halka 13 eyyubi f 1187-10-02 → t **1229-03-17**.
- Halka 14 (kudus-kralligi) 1229-03-17 → **1239-12-07**; halka 15 (eyyubi Kerek kolu) 1239-12-07 → AÇIK (1240-41 dönüşü gün yok; en güvenli: 1244-01-01 yerine "yıl hassasiyeti, beyanlı"); halka 16 1244 → t 1244-07-11 (şehre giriş) / 1244-08-23 (düşüş).
- Halka 7 (Atsız) 1071-01-01 civarı (463 H ∩ 1071), halka 7 yılı K1/K2'ye göre 1070-10-09'dan 1071'e kayar.
