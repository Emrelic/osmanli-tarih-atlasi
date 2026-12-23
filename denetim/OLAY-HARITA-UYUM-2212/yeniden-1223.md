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
