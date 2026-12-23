# `tur` yön yaması (23 Aralık 2026)

Genel koordinatör kararı: yön kuralı (`tur`, `devlet` alanına göre) doğru, veri yanlış.
Liste ve ölçüt: `origin/hindistan-gezi-1223:denetim/HINDISTAN-TUR-ORNEKLEM-1223.{md,tsv}`.

- **Değişen:** 100 madde, 15 `data/kronoloji_sinir_*.js` dosyası; yalnız `tur`: `toprak-kayip` → `toprak-kazanc`.
  Madde madde: `yama.tsv`. Yükleyiciyle önce/sonra karşılaştırıldı: başka alan değişmedi.
- **Hariç:** 23 madde `devlet: __BOSLUK__` (kural doğru).
- **Yeniden ölçüm:** aynı ölçütle 123 aday, örneklem tsv'siyle birebir aynı küme. Taranan madde toplamı 2215
  (örneklem raporunda 2239).
- **Örneklem:** 20 madde; 17 gerçek ters, 3 kural doğru.
- Eski sayım 121 ile yeni 123 farkı **açıklanamadı**.
- Madde metni dışında **kaynak sınanmadı**. Kalan 83 madde (100 − örneklemdeki 17) tek tek okunmadı.
- **Denetle:** `py arac/denetle.py` çıkış 0 (coz-c sonrası, bu worktree'de).
- `paketle` / `surum_damgala` / `push_kapisi` koşturulmadı.

## Yama kuralı ve güven

- **Betik kuralı:** yön `devlet` alanına göre okunur. `tur` `toprak-kayip` iken madde `devlet` açısından kazançsa
  (`devlet`, `yer_id` yerleşiminin yeni sahibiyse) `tur` terstir ve çevrilir. `devlet: __BOSLUK__` hariçtir.
- **Sayılar:** 123 aday · 23 `__BOSLUK__` hariç · 100 madde değişti (7890bf7ae) · 7 maddede etiket `tur` ile
  uyumlandı (7c3381a83).
- **Örneklem:** 20 madde (seed 1223): 17 gerçek ters, 3 kural doğru. Üçü de `__BOSLUK__`; `__BOSLUK__` dışı
  örneklemde 17/17 gerçek ters. Bu, kalan maddelerde istisna olmadığını göstermez.
- **Sınır:** 83 madde tek tek okunmadı. Eski sayım 121 ile 123 farkı açıklanamadı.
- **Denetle:** çıkış 0 (7890bf7ae). 7c3381a83 (yalnız etiket) için koşturulmadı.

## Açık kalan
`etiket` listesinde `toprak-kayip` kalan 7 madde (m-008941, m-009292, m-013583, m-015809, m-015861, m-017477,
m-018327) 7c3381a83 ile `toprak-kazanc` yapıldı.

m-009292 (Adel/Evfât): örneklem notu "işgalcinin kim olduğu ayrı sorgu" diyor.
