# EMRELIC raporu — 09.12.2026 ~16:00 — EMRELIC 9 ARALIK (RUSYA KAMPANYASI ① ENVANTER)
Ölçüm: worktree `rusya-kampanya-1209` (origin/main'den), `data/` dosyaları sayıldı; denetle/paketle koşmadı.

## Atlasta Rusya devletleri (künye f–t, harita anahtarı)
- kiev-rusu 0882-01-01 → 1240-12-06 · vladimir-suzdal 1157 → 1281 · galicya-volhinya 1199 → 1340 · novgorod 1136 → 1478-01-15
- nijni-novgorod-suzdal 1341 → 1391 · tver (Tver Büyük Knezliği, künyesi var) · kiev-knezligi-litvanya 1362 → 1471
- moskova 1283-01-01 → 1547-01-16 (harita: rusya) · rusya (Çarlık/İmparatorluk) 1547-01-16 → 1917-03-15
- rusya-gecici-hukumet 1917-03-15 → 1917-11-07 · sovyet-rusya (SSCB) 1917-11-07 → 1991-12-26 · rusya-federasyonu 1991-12-26 → (açık; harita: sovyet-rusya)
- Komşu/ilgili: altinorda 1242 → 1502, litvanya-buyuk-dukalik, guney-rusya-beyaz 1919-1920, rus-amerikasi 1799 → 1867.
## s: zinciri (yerleşim dosyalarında d: sayısı)
kiev-rusu 12 · vladimir-suzdal 4 · galicya-volhinya 8 · novgorod 46 · moskova 80 · rusya 663 · geçici hükûmet 501 · sovyet-rusya 635. Kiev Rus'u ve Vladimir-Suzdal için yerleşim kaydı çok az.
## Kronoloji (kronoloji_rusya.js 149 madde + kronoloji_cok_rusya.js 145 madde)
- Yüzyıl dağılımı: 1200'ler 2 · 1300'ler 9 · 1400'ler 12 · 1500'ler 22 · 1600'ler 55 · 1700'ler 66 · 1800'ler 79 · 1900'ler 49.
- **862-1200 arası (Kiev Rus'u çekirdeği) 0 madde.** Ayrıca 1900'ler yalnız 49 madde: SSCB (1917-1991) + Federasyon (1991→) için çok seyrek.
- `YYYY-01-01` biçimli (gün yok) madde: 15 + 70 = 85 (yaklaşık %29) → gün teyidi gerekir. cok_rusya'da kaynak: alanı 145/145 ama `ic_not` yalnız 3.
## Kişi / hükümdar / savaş / ek okuma
- kisiler.js'te Rusya ile ilgili ~129 eşleşme (satır sayısı, kişi sayısı değil); padisahlar.js Osmanlı'ya özel (0 Rus hükümdar şeridi) → Rus hükümdar akışı (Rurikler → Romanovlar → Sovyet liderleri) YOK.
- savaslar.js ~176 Rusya eşleşmesi (çoğu Osmanlı-Rus savaşları); sehirler.js ~30.
- Ek okuma: Rusya'ya özel yalnız `ekokuma_rusiran.js`, `ekokuma_kirimrus.js` (Osmanlı bakışlı); Rus-merkezli kart yok.
## Boşluk listesi (öncelik sırasıyla)
1. Kiev Rus'u 862-1240 kronoloji (Rurik, Oleg-Kiev 882, Hıristiyanlık 988, Yaroslav, parçalanma, Moğol istilası 1237-40).
2. Rus knezlikleri 1100-1480 (Vladimir-Suzdal, Novgorod, Moskova yükselişi, Kulikovo 1380, Ugra 1480) — künye var, kronoloji ince.
3. 1917-1991 SSCB ve 1991→ Federasyon kronoloji.
4. Künye eksikleri: Polotsk, Çernigov, Smolensk, Ryazan, Pskov, Rostov, Kazan/Astrahan/Sibir hanlıkları (varlığı kontrol edilecek); Rus İmparatorluğu 1721 künye ayrımı yok (tek `rusya` künyesi); RSFSR/Uzak Doğu Cumhuriyeti; Federasyon `harita: sovyet-rusya` (ayrı boya yok, bilinçli mi sorulacak).
5. Rus hükümdar/lider kart dizisi ve Rus-merkezli ek okuma kartları.
## Plan
② kronoloji: Kiev Rus'u + knezlikler → 3 Sonnet alt ajan (kendi dosyaları: data/kronoloji_rusya_<kısaltma>.js) ; gün hassasiyeti, akademik kaynak, Değişmez 2 uyumu. Ajan başına tek parti, parti sonunda commit+push `rusya-<parça>-1209`.
## Emre'den beklenen
Rusya Federasyonu için ayrı harita boyası isteniyor mu? (şimdilik künyeye dokunulmaz.)
## Ölçülemeyen
Kişi sayısı kesin değil (kisiler.js alan yapısı okunmadı); yerleşim zincirinin doğruluğu ölçülmedi.
