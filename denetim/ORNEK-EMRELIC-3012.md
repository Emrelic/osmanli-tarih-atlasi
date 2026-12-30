# Bağımsız kaynak örneklemi: gezi-afrika-3012 ve gezi-dogu-asya2-3012 (30.12.2026, EMRELIC)

Veri değiştirilmedi.

## Yöntem

- Uçlar: `origin/gezi-afrika-3012` = `e8fd6e2cc` · `origin/gezi-dogu-asya2-3012` = `5a454ba93`. Dallar sonradan ilerledi; yeni commit'ler ölçülmedi.
- Havuz: dalın KENDİ commit'lerinde (`origin/birlesik-3012..uç`, `^origin/main`, birleştirme commit'leri hariç) eklenen ya da günü, sahibi, başlığı, kaynağı değişen ve uç sürümde yaşayan kayıtlar. Afrika: 19 commit, 62 kayıt. Doğu Asya: 7 commit, 147 kayıt.
- Sabit tohum 30122026+6203 (mulberry32 + Fisher-Yates), dal başına 12.
- Her uç: VAR / YANLIŞ / BEYANLI (metinde yok, kayıt söylüyor) / BEYANSIZ / AÇILAMADI. 2000-12-31 sayılmadı.
- Okuma iki ayrı yardımcı ajanla (Sonnet) yapıldı; TDV'ye istek atılmadı.

## Hüküm (ölçüt: YANLIŞ + BEYANSIZ ≤ 1)

| Dal | Uç | VAR | YANLIŞ | BEYANLI | BEYANSIZ | AÇILAMADI | Hüküm |
|---|---|---|---|---|---|---|---|
| gezi-afrika-3012 | 20 | 8 | 0 | 12 | 0 | 0 | **birleşebilir** (atıf düzeltmesi notuyla) |
| gezi-dogu-asya2-3012 | 21 | 12 | 0 | 7 | 2 | 0 | **bu hâliyle birleşemez** (2 beyansız uç) |

## gezi-afrika-3012

| # | Kayıt | Okunan | Sonuç |
|---|---|---|---|
| 1 | kart m-945109 · 1936-05-05 Addis Ababa | Treccani | VAR |
| 2 | kart m-945100 · 1561 Debârvâ | Satarov tezi s.58-60 | BEYANLI (zayıf: 1561 çıkarım; görünen `kaynak:` söylemiyor) |
| 3 | Ambo · isg adal 1531 – 1543-02-21 | Satarov s.46, 50 | BEYANLI · BEYANLI |
| 4 | Debre Berhan · aynı uçlar | aynı | BEYANLI · BEYANLI |
| 5 | Bauchi · sokoto 1809 – 1902-02-16 | London Gazette 27546 | BEYANLI · VAR |
| 6 | kart m-028130 · 1879-07-04 Ulundi | Hansard 19.05.1887 | BEYANLI |
| 7 | Mekelle · isg italya 1935-11-08 – 1941-11-30 | Treccani | VAR · BEYANLI (bitiş ayrıca bakılmalı) |
| 8 | Debârve · habesistan 1281 – 1559 | Satarov | BEYANLI · VAR (sayfa s.58; kayıtta s.59-60) |
| 9 | Transvaal · transvaal 1881-08-08 – 1902-05-31 | Gutenberg 17136 | VAR · BEYANLI (atıf hatalı) |
| 10 | Avaş · 3 ile aynı uçlar | aynı | BEYANLI · BEYANLI |
| 11 | Potchefstroom · ingiltere 1877-04-12 – 1881-08-08 | Gutenberg 17136 | VAR · VAR (atıf hatalı; yer adı kaynakta yok, beyan yok) |
| 12 | kart m-945112 · 1941-03-26 Harar | Playfair c.I b.22 | VAR |

**Atıf hatası (9, 11 ve komşu dilimler, `data/yerlesimler_afrika2.js`):** "between the 12th day of April 1877, and the 8th August 1881" cümlesi 1884 Londra Sözleşmesi md. XV'tedir; kayıtlar "Pretoria Sözleşmesi (1881) md. XV" diyor. Günler doğru, belge adı yanlış.

## gezi-dogu-asya2-3012

| # | Kayıt | Okunan | Sonuç |
|---|---|---|---|
| 1 | Naze · isg abd 1945-09-02 – 1953-12-25 | NDL, SF Antlaşması md.3, FRUS d721/d724 | VAR · VAR |
| 2 | Asîrgarh · maratha 1760 – 1818-06-03 | Imperial Gazetteer VI, XIX | BEYANLI · **BEYANSIZ** (metin 1819'da İngiliz kuşatması diyor; 1818-06-03 künye günü, kayıt söylemiyor) |
| 3 | kart m-026749 · 1803 Maratha toprak kaybı | kartta kaynak yok | **BEYANSIZ** |
| 4 | Luzhou · ming 1373 – 1644-07-01 | CHGIS TGAZ | VAR · BEYANLI |
| 5 | Yushan · qing 1645-06-08 – 1912-02-12 | TGAZ, tahttan çekilme fermanı | BEYANLI · BEYANLI (başlangıç şüpheli: Mingshi 255, Guangxin 7. ayda hâlâ Ming'de görünüyor) |
| 6 | Dazaifu · isg abd 1945-09-02 – 1952-04-28 | NDL, SF md.6, Truman 28.04.1952 | VAR · VAR |
| 7 | Linjiang · qing 1902 – 1912-02-12 | TGAZ, ferman | VAR · BEYANLI |
| 8 | Fukui · isg abd | 6 ile aynı | VAR · VAR |
| 9 | kart m-025677 · 1644-06-19 Nanking | Hummel, "Chu Yu-sung" | VAR |
| 10 | Jian'ou · san-fan 1674-03-15 – 1676-10-01 | TGAZ | BEYANLI · BEYANLI ("komşudan"; komşuda da bu günlerin kaynağı yok) |
| 11 | Sakai · isg abd | 6 ile aynı | VAR · VAR |
| 12 | kart m-944105 · 1609 Amami | Kerr 1953 | VAR (yıl) |

**Birleşmeden önce:** 2 ve 3 için kaynak ya da açık beyan.
**Ayrıca:** "komşudan" denen 6 ucun 4'ünde komşu zincirde de o günü veren kaynak görülmedi (4, 5 başlangıç, 10 iki uç). Luzhou'nun 1644 sonrası dilimi `dashun`; Mingshi 309'a göre Chongqing'i alan Zhang Xianzhong (Daxi) — bakılmalı.
