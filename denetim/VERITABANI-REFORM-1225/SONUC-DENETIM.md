# Reform 3 ve 4. adım: ilk ölçüm (26 Aralık 2026, bulut; taban `693126fc9`)

Betikler yalnız raporlar; kapıya ve `denetle.py` çıkış koduna bağlı değil. Veri düzeltilmedi.

```bash
python3 arac/denetim_sqlite.py --kiyas --ayrinti   # bu makinede py yerine python3
python3 arac/olay_id_denetle.py
```

## Denetim SQLite'ı
2324 devlet · 6257 yerleşim · 35.168 dönem. Kurulum + kıyas ~4 sn.

| Kural `omur` | 400 gün tolerans | 0 gün tolerans | `denetle.py` (0 gün) |
|---|---|---|---|
| ömür dışı (bittikten sonra başlıyor / doğmadan bitiyor) | 0 | 92 (hepsi `s:`, doğmadan) | 4: 92, aynı |
| ölümünü aşıyor | 0 | 334 (`s:` 333 · `isg:` 1) | 4c: 334, aynı |
| doğumundan önce başlıyor | 0 | 189 (`s:`) | 4d: 189, aynı |

- `s:` + `isg:` bulguları `denetle.degismez4` ile iki toleransta da bulgu bulgu aynı. `v:` (`kid`): 0.
- Fark yalnız toleranstadır: `denetle.py` 400 güne kadarki taşmayı göstermez.
- Kendi kendini işgal: **1** — Subotica (Szabadka), `s:` ve `isg:` ikisi de `macaristan-naiplik`,
  1941-04-11 → 1944-10-10. `denetle.py`de bu kural yok, kıyas yapılamaz.

## `olay_id`
Taban bugünkü `main` olduğundan 0 uyarı; yazılı `olay_id` 0. Öz sınav 11/11. Körlük sınaması:
19 Aralık tabanıyla (`6fcb37a5e`) aynı veri 3931 "eksik" uyarısı veriyor.

## Ölçülemeyen
- `d:` ömrü (1639 dönem): `devletler.js`te `osmanli` künyesi yok.
- `kid:`siz `v:` (105 dönem).
- Tam `denetle.py`: çıkış 2 — Değişmez 8 ölçülemedi (`shapely` yok). Temiz sayılmaz.

## Açık
- Kapıya alma: karar gereği sonuçlar `denetle.py` ile aynı görüldükten sonra; işgal kuralının karşılığı yok.
- `olay_id`, `girdi.py` `BILINEN_DONEM_ALANLARI`na koşu yokken eklenmeli (motor tuzu).
