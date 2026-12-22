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
