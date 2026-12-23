# Olay-harita uyum: 15 grubun yeniden ölçümü (23 Aralık 2026)

**ESKİ harita (koşu 1220), koşu sonrası yeniden ölçülmeli.** Veriye yazılmadı; tamamen betik, model incelemesi yok.

- Araç: `arac/olay_harita_uyum.py` (9cd287339). Veri: `origin/main` 1ec8ef30e (koşu 1220 inişi dahil).
- Bu dalın kendi verisi koşu 1220'yi İÇERMEZ (taban 19.12); eski tsv'ler de (Hindistan hariç) o veriyle koşulmuştu. Karşılaştırma için ikinci tablo aşağıda.
- Eşleme `kimlik` ile. Araçta tanımı olmayan gruplar (1,2,3,6,11,12,13) eski tsv'nin kimlik listesiyle koşuldu: sonradan eklenen maddeler bunlarda görünmez. Eski tsv'si olmayan grup yok.
- `degisti`: kategori değişimi (±gün farkı sayılmaz); `yeni` = eski tsv'de yok; `yok` = bu ölçümde yok.
- **grup1 karşılaştırılabilir değil / büyük ölçüde ölçülmemiş:** bu araç sürümü Osmanlı sınırlarını (`donemler.js`) okumaz. O destek `origin/olay-harita-havva-2212`deki ayrı araç sürümündedir (bb7b19465, 8b05356e7); iki sürüm birleştirilmeli. Aynı daldaki 2728feebe araç değişiklikleri de burada yoktur.

## Eski → yeni (veri: origin/main)

| grup | eski tsv (dal, dosya) | madde seçimi | UYUMLU | UYUMSUZ | ÖLÇÜLEMEDİ | MERKEZE-DEVİR | değişen | yeni / yok |
|---|---|---|---|---|---|---|---|---|
| grup1 | olay-harita-emrelic-2212 grup1.tsv | eski tsv kimlik listesi | 124 → 128 | 26 → 15 | 905 → 905 | 0 → 7 | 13 | 0 / 0 |
| grup2 | olay-harita-emrelic-2212 grup2.tsv | eski tsv kimlik listesi | 202 → 293 | 34 → 17 | 85 → 0 | 0 → 11 | 106 | 0 / 0 |
| grup3 | olay-harita-emrelic-2212 grup3.tsv | eski tsv kimlik listesi | 131 → 142 | 28 → 28 | 12 → 0 | 0 → 1 | 13 | 0 / 0 |
| grup4 | olay-harita-emrelic-2212 rusya.tsv | araç tanımı rusya | 196 → 196 | 51 → 51 | 0 → 0 | 0 → 0 | 2 | 0 / 0 |
| grup5 | olay-harita-emrelic-2212 grup5.tsv | araç tanımı | 89 → 89 | 21 → 21 | 1 → 1 | 0 → 0 | 0 | 0 / 0 |
| grup6 | olay-harita-inc-avusturya avusturya.tsv | eski tsv kimlik listesi | 201 → 204 | 68 → 65 | 1 → 1 | 0 → 0 | 5 | 0 / 0 |
| grup7 | olay-harita-emrelic-2212 grup7.tsv | araç tanımı | 112 → 110 | 18 → 18 | 2 → 2 | 0 → 2 | 4 | 0 / 0 |
| grup8 | olay-harita-emrelic-2212 fransa.tsv | araç tanımı fransa | 150 → 151 | 44 → 43 | 0 → 0 | 0 → 0 | 3 | 0 / 0 |
| grup9 | olay-harita-emrelic-2212 grup9.tsv | araç tanımı | 167 → 167 | 36 → 34 | 0 → 0 | 0 → 2 | 2 | 0 / 0 |
| grup10 | olay-harita-emrelic-2212 grup10.tsv | araç tanımı | 90 → 91 | 27 → 26 | 0 → 0 | 0 → 0 | 3 | 0 / 0 |
| grup11 | olay-harita-inc-ingiltere ingiltere-abd.tsv | eski tsv kimlik listesi | 145 → 147 | 39 → 37 | 2 → 2 | 0 → 0 | 6 | 0 / 0 |
| grup12 | hindistan-gezi-1223 hindistan.tsv | eski tsv kimlik listesi | 185 → 189 | 24 → 23 | 8 → 4 | 0 → 1 | 5 | 0 / 0 |
| grup13 | olay-harita-inc-hjk japonya-kore.tsv | eski tsv kimlik listesi | 50 → 50 | 11 → 11 | 0 → 0 | 0 → 0 | 2 | 0 / 0 |
| grup14 | olay-harita-emrelic-2212 grup14.tsv | araç tanımı | 311 → 312 | 43 → 38 | 0 → 0 | 0 → 4 | 5 | 0 / 0 |
| grup15 | olay-harita-endonezya-kasa-1223 grup15.tsv | araç tanımı | 54 → 53 | 12 → 13 | 1 → 1 | 0 → 0 | 1 | 0 / 0 |
| **toplam** | | | 2207 → 2322 | 482 → 440 | 1017 → 916 | 0 → 28 | **170** | 0 / 0 |

Ortak satır 3706, hükmü değişen 170. Geçişler: ÖLÇÜLEMEDİ → UYUMLU 98; UYUMSUZ → UYUMLU 29; UYUMSUZ → MERKEZE-DEVİR 28; UYUMLU → UYUMSUZ 12; ÖLÇÜLEMEDİ → UYUMSUZ 3.
Ayrıştırma (ortak satırlar): eski → dalın verisi (araç etkisi) 143 değişim; dalın verisi → origin/main (veri+harita etkisi) 36 değişim.
Toplamlar gruplar arası ortak maddeleri her grupta ayrı sayar.

## Aynı araç, dalın kendi verisi (koşu 1220 öncesi)

| grup | UYUMLU | UYUMSUZ | ÖLÇÜLEMEDİ | MERKEZE-DEVİR |
|---|---|---|---|---|
| grup1 | 124 | 16 | 905 | 10 |
| grup2 | 292 | 16 | 0 | 13 |
| grup3 | 142 | 28 | 0 | 1 |
| grup4 | 196 | 51 | 0 | 0 |
| grup5 | 89 | 21 | 1 | 0 |
| grup6 | 201 | 68 | 1 | 0 |
| grup7 | 112 | 16 | 2 | 2 |
| grup8 | 150 | 44 | 0 | 0 |
| grup9 | 167 | 34 | 0 | 2 |
| grup10 | 90 | 27 | 0 | 0 |
| grup11 | 145 | 39 | 2 | 0 |
| grup12 | 191 | 21 | 4 | 1 |
| grup13 | 50 | 11 | 0 | 0 |
| grup14 | 311 | 39 | 0 | 4 |
| grup15 | 54 | 12 | 1 | 0 |
| toplam | 2314 | 443 | 916 | 33 |

## g1 donemler destekli (23 Aralık 2026)

**ESKİ harita (koşu 1220), koşu sonrası yeniden ölçülmeli.** Veri: `origin/main` 1ec8ef30e (geçici kopya, iş sonunda silindi). Tamamen betik. Satırlar: `yeniden-g1-1223.tsv` (grup 1'in tamamı + öteki gruplarda kategorisi değişenler; `eski_hukum` = eski tsv).

Araç iki aşamada değişti: ① **birleşik** — 9cd287339 + `donemler.js` (Osmanlı gövdesi) + tbmm-turkiye (1920+); aynı gövdeli dönemler birleştirilir, Osmanlı için penceredeki bütün sınırlar gezilir. ② **yön/ad düzeltmesi** — `devlet`siz maddede `taraflar[0]` artık kaybeden sayılmaz (yön: olay yerinin zinciri → Osmanlı bakışı → bilinmez); Kudüs / Kudus (Java) çakışması zincirle ayrılır. `olay-harita-havva-2212`deki öteki öneriler (yön ters etiketli, ZİNCİR-VAR, enklav eşiği, habsburg takma adı) alınmadı.

Sayılar: UYUMLU/UYUMSUZ/ÖLÇÜLEMEDİ/MERKEZE-DEVİR.

| grup | eski tsv | önceki araç | birleşik | + yön/ad düzeltmesi |
|---|---|---|---|---|
| grup1 | 124/26/905/0 | 128/15/905/7 | 759/288/1/7 | 767/280/1/7 |
| grup2 | 202/34/85/0 | 293/17/0/11 | 293/17/0/11 | 299/11/0/11 |
| grup3 | 131/28/12/0 | 142/28/0/1 | 142/28/0/1 | 144/26/0/1 |
| grup6 | 201/68/1/0 | 204/65/1/0 | 204/65/1/0 | 207/62/1/0 |
| grup7 | 112/18/2/0 | 110/18/2/2 | 110/18/2/2 | 113/15/2/2 |
| grup8 | 150/44/0/0 | 151/43/0/0 | 151/43/0/0 | 153/41/0/0 |
| grup9 | 167/36/0/0 | 167/34/0/2 | 167/34/0/2 | 171/30/0/2 |
| grup11 | 145/39/2/0 | 147/37/2/0 | 147/37/2/0 | 149/35/2/0 |
| toplam (15 grup) | 2153/470/1016/0 | 2269/427/915/28 | 2900/700/11/28 | 2930/670/11/28 |

- `donemler.js` desteği yalnız grup 1'in sayılarını değiştirdi; grup 4, 5, 10, 12-15 iki aşamada da aynı.
- Toplam satırı bu koşunun eşlemesiyle sayıldı; yukarıdaki 15 grup tablosunun "eski" toplamından farklıdır (orada eski tsv'ler ayrı sayılmıştı).
- Düzeltmenin etkisi (bütün gruplar): 31 satır UYUMSUZ → UYUMLU, 1 satır UYUMLU → UYUMSUZ.
- Olumsuz tek satır: grup6 `OLAYLAR_AVMAC_B_1029[6]` (m-014447, Brixen 1803-02-25): zincir `almanya`yı kaybeden gösteriyor, `almanya` gövdesinin net alanı artıyor. Elle bakılmalı.

| madde | birleşik (düzeltmesiz) → düzeltmeli |
|---|---|
| Cidde m-017137 | UYUMSUZ → UYUMLU |
| Tâif m-017164 | UYUMSUZ → UYUMLU |
| Missolonghi m-015055 | UYUMSUZ → UYUMLU |
| Kerkük m-017352 | UYUMSUZ → UYUMLU |
| Altınköprü m-017366 | UYUMSUZ → UYUMLU |
| Kudüs m-001360, m-000958, m-001926, m-002046, m-017253 | UYUMSUZ (6780-9326 km, Java) → UYUMLU (0 km) |
| Kudüs m-002128 (638) | UYUMSUZ (9110 km) → UYUMLU (±22 gün, 0 km) |
| Kudüs m-001118 (70, din olayı) | UYUMSUZ → UYUMSUZ (gövde değişimi yok) |
