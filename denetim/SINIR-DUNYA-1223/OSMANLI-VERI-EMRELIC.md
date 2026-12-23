# Osmanlı g1 UYUMSUZ: VERİ sınıfı 50 satır (EMRELİC, 23 Aralık 2026)

Girdi: `354c27784` · `denetim/OLAY-HARITA-UYUM-2212/g1-yeni-harita-1223.tsv` (dal `sinir-dunya-b-kasa-1223`).
Süzgeç: `hukum` UYUMSUZ ve `sinif` VERİ = **50 satır**. TASARIM / ARAÇ / PETEK satırlarına dokunulmadı.

| küme | satır |
|---|---|
| Yamalandı | 8 |
| Kaynak ya da karar bekliyor (BORC-DEFTERI) | 13 |
| Veri değişikliği gerekmiyor (atlas içi ölçüm; araç ya da madde niteliği) | 29 |

## 1. Yamalananlar (kaynak metni bu oturumda okundu)

| madde | kayıt | eski → yeni | okunan kaynak |
|---|---|---|---|
| m-014183 | Oran, Mersa'l-Kebîr, Oran şehir tarihçesi | `s:` ispanya sonu ve `d:` başı 1792-09-12 → **1792-02-12** | İ. Terki Hassaine, *Insaniyat* 23-24 (2004); sözleşme 12.09.1791, tahliye 12.02.1792 |
| m-014093 | Akkirman `isg:` + madde günü | yok → **rusya 1789-10-11 → 1792-01-09**; madde 1789-01-01 → 10-11 | Военная энциклопедия «Аккерман» (30.09.1789 Jülyen) |
| m-016251 | İskenderiye `isg:` | 1882-09-13 → **1882-07-14** | London Gazette 29.07.1882 s.3569 (Seymour günlüğü) |
| m-014861 | Dongola `s:` / `v:` | 1821-01-04 → **1820-11-01** (ay) | Beška, *AAS* 28/1 (2019) s.38-40 gün/ay vermiyor; ay LAB 21 kararı (kayda işlenmemişti) |
| m-016527 | Dongola, Debbe, Merevî `isg:` | yok → **ingiltere 1896-09-23 / 24 / 26 → 1899-01-19** | London Gazette 03.11.1896 s.6003 (Kitchener) |
| m-016265 | Ubeyyid `v:` / `s:` mehdi | 1882-09-07 → **1883-01-19** | Ohrwalder, *Ten Years' Captivity* (Gutenberg 32875) |
| m-016806 | Tobruk `isg:` | yok → **italya 1911-10-08 → 1912-10-18** | Bakirova, *Beykent Ü. SBD* 17(2), 2024 (işgal olgusu; gün maddeden) |
| m-017682 | Mersin `s:` / `d:` / `isg:` | `s:` fransa 1918-10-30 → 1921-10-20 kalktı; `d:` sonu 1920-04-23; `isg:` fransa 1918-12-17 → 1922-01-03 | İ. Bozkurt, *Atatürk Ü. SBE Dergisi* 22(1), 2018, s.412, 431 |

Açık beyanlar:
- **Oran:** künye `ispanyol-oran-2` hâlâ 1792-09-12 diyor (kaynak alanı TDV; künyeye dokunulmadı). Britannica 1911'e dayanan m-039717 Mart 1792 yazıyor. Seçilen gün: Terki Hassaine + m-014183.
- **Tobruk:** Bakirova 4 Ekim veriyor; madde 8 Ekim. İkinci bağımsız kaynak okunmadığı için gün değişmedi.
- **Dongola:** gün teyitsiz. Debbe/Merevî/Kerma 1820-12-04 taşıyor.
- **Kerma** (1896 işgali) ve Kordofan'ın öteki noktaları (1882-09-07) yazılmadı.

## 2. Veri değişikliği gerekmeyen 29 satır

Bu küme atlas verisi okunarak ayrıldı; dış kaynak açılmadı.

| sebep | maddeler |
|---|---|
| Olay yeri imza/karar şehri ya da toprak değiştirmeyen ad/statü olayı | m-016907, m-015009, m-013908, m-016817, m-015289, m-015757, m-016288, m-015089 |
| Kırılma veride var; araç görmüyor (`v:` kimlik değişimi ya da 1281 öncesi) | m-015657, m-005077 |
| Madde yılı yer tutucu (YYYY-01-01), zincirde kesin gün var | m-012458, m-010003, m-013810, m-011194 |
| Süregelen hâkimiyet, atama, savaş ya da gezi maddesi | m-008701, m-009162, m-010381, m-011270, m-009423, m-010990, m-011261, m-011641, m-010095, m-012411 |
| Kırılma başka kayıtta/maddede ya da yer bölge temsilcisi | m-013353, m-006249, m-005601, m-015310 |
| Tasarım (saltanatın ilgası; devlet geçişi 1920-04-23) | m-017718 |

Not: `g1_sinifla.py` 1281 öncesi dönem uçlarını saymıyor (`u > 1281-01-01`); eski satırlar bu yüzden sahte VERİ görünebiliyor.

## 3. Lozan yamalarıyla çakışma

`lozan-parca3-emrelic-1223` aynı **dosyalara** dokunuyor (`yerlesimler.js`, `yerlesimler_ek27.js`); burada yamalanan kayıtların satırları o daldaki değişen satırlar arasında görülmedi.
