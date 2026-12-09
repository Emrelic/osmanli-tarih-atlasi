# Almanya-A12 — hayalet devlet etiketi onarımı (9 Aralık 2026)

Ölçüm: `data/kronoloji*.js` + `data/olaylar*.js` bu worktree'de node ile yüklendi (18881 madde, değişmedi). Taranan alanlar `devlet`, `devletler`; bilgi için `taraflar` da. Hayalet etiket = `avusturya`, `hansa`, `dini-elektorlukler` (`devletler.js`'te id yok). Kullanılan gerçek id'ler `devletler.js`'te var: `habsburg` (1282-12-27 → 1918-11-12), `hanse-birligi`, `almanya`.

Sonuç: 26 madde değişti (21 `avusturya`, 4 `hansa`, 1 `dini-elektorlukler`). Düzeltme sonrası `devlet`/`devletler` içinde hayalet etiket kalmadı. Yalnız `devlet:`/`devletler:` değerleri değişti; başka alana dokunulmadı. Her dosya node ile yüklendi, sözdizimi temiz.

## Değişen maddeler

| Dosya | Kimlik | t | Eski → yeni | Gerekçe |
|---|---|---|---|---|
| kronoloji_almanya.js | m-008549 | 1358-01-01 | devlet hansa → hanse-birligi | Hansetag; künye f 1358-01-01 |
| kronoloji_almanya.js | m-009339 | 1419-02-12 | hansa → hanse-birligi | Rostock (Hansa şehri) üniversitesi; etiket `hansa` ile Hansa bağlamı |
| kronoloji_almanya.js | m-009997 | 1474-02-28 | hansa → hanse-birligi | Utrecht Barışı, Hansa'nın İngiltere imtiyazları |
| kronoloji_almanya.js | m-012716 | 1669-05-01 | hansa → hanse-birligi | Son Hansetag (künye t 1669-01-01; madde künye sonunu işaret ediyor) |
| kronoloji_almanya.js | m-014445 | 1803-02-25 | dini-elektorlukler → almanya | Reichsdeputationshauptschluss, Mainz/Köln/Trier ortak olay; tek elektörlük künyesine (mainz-elektorlugu t 1803-01-01) bağlanamaz, Kutsal Roma çatısı `almanya` |
| kronoloji_cok_hollanda.js | m-014114 | 1789-10-24 | devletler [avusturya-hollandasi, avusturya] → [.., habsburg] | 1276-1806 Habsburg dönemi |
| kronoloji_sinir_avrupa_bati.js | m-010329 | 1500-01-01 | devlet+devletler avusturya → habsburg | Görz Habsburg'a geçti |
| kronoloji_sinir_avrupa_bati.js | m-013703 | 1759-01-01 | devlet+devletler avusturya → habsburg | Maria Theresia, Villach/Tarvis |
| kronoloji_sinir_avrupa_bati.js | m-014601 | 1809-10-14 | devletler avusturya → habsburg | İlirya Eyaletleri'ne devir, Habsburg kaybı |
| kronoloji_sinir_avrupa_bati.js | m-015664 | 1859-06-04 | devletler avusturya → habsburg | Magenta, Lombardiya |
| kronoloji_sinir_avrupa_bati.js | m-015857 | 1866-10-03 | devletler avusturya → habsburg | Viyana Barışı, Veneto |
| kronoloji_sinir_avrupa_bati.js | m-017372 | 1918-11-05 | devletler avusturya → habsburg | Pula; olay habsburg ömrü içinde (≤ 1918-11-12), cumhuriyet ilanı 11-12 |
| kronoloji_sinir_avrupa_bati.js | m-013127 | 1707-01-01 | devlet+devletler avusturya → habsburg | Napoli genel valiliği |
| kronoloji_sinir_avrupa_bati.js | m-013477 | 1736-01-01 | devletler avusturya → habsburg | Napoli Bourbonlara |
| kronoloji_sinir_avrupa_bati.js | m-013601 | 1746-01-01 | devlet+devletler avusturya → habsburg | Guastalla Habsburg'a |
| kronoloji_sinir_avrupa_bati.js | m-013615 | 1748-01-01 | devletler avusturya → habsburg | Aachen, Guastalla Parma'ya |
| kronoloji_sinir_avrupa_bati.js | m-010509 | 1511-01-01 | devlet+devletler avusturya → habsburg | I. Maximilian, Gradisca |
| kronoloji_sinir_avrupa_orta.js | m-013039 | 1697-10-30 | devlet avusturya → habsburg | Ryswick; Habsburg (İmparator) tarafı |
| kronoloji_sinir_lehistan_ukrayna_1028.js | m-013858 | 1772-08-05 | devlet avusturya → habsburg | Birinci Taksim |
| kronoloji_sinir_lehistan_ukrayna_1028.js | m-017077 | 1915-08-01 | devlet avusturya → habsburg | Lublin MGG, Avusturya-Macaristan |
| kronoloji_sinir_polonya_1915.js | m-016972 | 1914-08-12 | devlet avusturya → habsburg | Avusturya-Macaristan ordusu (1914) |
| kronoloji_sinir_polonya_1915.js | m-016976 | 1914-08-19 | devlet avusturya → habsburg | aynı |
| kronoloji_sinir_polonya_1915.js | m-017070 | 1915-07-01 | devlet avusturya → habsburg | Radom Avusturya işgali |
| kronoloji_sinir_polonya_1915.js | m-017076 | 1915-08-01 | devlet avusturya → habsburg | Chełm |
| kronoloji_sinir_polonya_1915.js | m-017081 | 1915-09-01 | devlet avusturya → habsburg | Zamość |
| kronoloji_sinir_polonya_1915.js | m-017090 | 1915-10-01 | devlet avusturya → habsburg | Kielce Genel Valiliği |

Hepsi `habsburg` künyesinin ömründe (1282-12-27 → 1918-11-12); 1915-1918 olaylarında `habsburg` Avusturya-Macaristan'ı da taşıyor (envanter: tek künye).

## Belirsiz / dokunulmayan (kapsam dışı: `devlet`/`devletler` değil)

- `taraflar:[... "avusturya" ...]` alanında hayalet `avusturya` 19 madde kaldı (m-013039, m-013223, m-013858, m-014271, m-016972, m-016973, m-016976, m-016993, m-017011, m-017070, m-017076, m-017081, m-017090, m-017077; `olaylar_avmac_a_1029.js`: m-007684, m-008608, m-008755, m-010345, m-010766 — bu beşinde `habsburg` da var). Görev yalnız `devlet:`/`devletler:` olduğu için değiştirilmedi; ayrı karar (taraflar harita boyasında kullanılıyor mu?) gerekir.
- `etiket:[..., "avusturya"|"hansa"|"dini-elektorlukler"]` konu etiketleridir, devlet kimliği değildir; değiştirilmedi.
- Belirsiz madde yok: 26 maddenin hepsi içerikten eşlendi. En zayıf seçimler: m-014445 (`almanya`, çoklu elektörlük; alternatif `mainz-elektorlugu` künye sonundan sonra olduğundan reddedildi) ve m-009339 (Rostock; Hansa üyesi ama üniversite olayı, etiket `hansa`).
