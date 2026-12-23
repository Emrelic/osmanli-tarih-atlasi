# B2 çapraz denetim: EMRELİC -> KASA (23.12.2026)

Ölçülen: `origin/b2-kasa-a-1223@16a038b7a` (23 satır), `origin/b2-kasa-b-1223@32801aa0b` (68 satır).
Örneklem: her dal ayrı, `random.Random(1223).sample`, (olay_id, bölge, CShapes günü) sırasıyla, %10, en az 5
=> A 5 + B 7 = **n = 12**. Hükümler KASA kolonları görülmeden yazılıp `4c23efcb0` ile commit'lendi.
`atlas_d_gunu` `origin/main` yerleşim dosyalarından ayrıca ölçüldü.

## Sonuç

| Kolon | AYNI | FARKLI |
|---|---|---|
| `atlas_d_gunu` | 12 | 0 |
| `f8_gunu` | 9 | 3 |
| `sinif` | 8 | 4 |

İki kolonda birden aynı olan satır: 8/12. `guven` ayrıca farklı: ben her satırda en çok `tek` yazdım (süre).

## Farklar (kör hükme göre)

| Satır | Ben | KASA | Tür / neden |
|---|---|---|---|
| A m-018850 BA | TEYITSIZ, KISMI | 1992-03-03, UYUMLU | **Kaynak erişimi.** Ben okunmuş akademik kaynak bulamamıştım. Sonradan KASA'nın gösterdiği BP-374E'yi okudum: 3 Mart. KASA haklı; çözüldü (Ker-Lindsay okunmadı). |
| B m-031566 MK | 1991-09-17, UYUMSUZ | TEYITSIZ, KISMI | **Kaynak erişimi.** KASA'da yalnız arama özeti vardı (OECD 403). Sobranie'nin kendi sayfası 17.09.1991 bildirgesini veriyor: https://sobranie.mk/declarations-of-independence.nspx. KASA `f8_gunu`nu 17.09 yapabilir. |
| B m-028979 Besarabya | 1920-10-28, UYUMSUZ | TEYITSIZ, KISMI | **Kural yorumu.** Paris antlaşmasının imza gününü yazdım; Sovyet Rusya taraf değil. İki hükümde de kural bekliyor; veri yazılmamalı. Metni Vikikaynak kopyasından okudum, yürürlük okunmadı. |
| B m-029304 İrlanda | 1921-12-06, UYUMSUZ | 1921-12-06, KISMI | **Sınıf eşiği.** Gün aynı. 6.12.1922 "yürürlük yasası" istisnasına girebilir; bu karar açık. |

## Şema için not

- `KISMI` ile `UYUMSUZ` ayrımı şemada tanımlı değil; sınıf farklarının iki ya da üçü buradan olabilir.
- Geriye yürürlük: m-017565'te imza 5.07.1920, egemenlik 15.06.1920. İki taraf da 15.06 yazdı.

## Okunamayanlar

icj-cij.org 403 · oireachtas.ie 403 (bu sitelere yeniden istek atılmadı) · ejil.org zaman aşımı ·
treaties.fcdo.gov.uk 504 · api.parliament.uk 500.
