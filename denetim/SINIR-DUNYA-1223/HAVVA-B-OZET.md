# SINIR-DÜNYA 1223 — HAVVA Afrika, B aşaması (yeni harita, 23.12.2026)

Ağaç: `origin/main` e944cd257 (KOŞU 1222 inişi) + bu dal. Ölçüm HAVVA'da, mesai (tek çekirdek).

## 1. Rodezya-Nyasaland yaması (VERİ, uygulandı — dalda, kapıda denetlenecek)
- `arac/rodezya_federasyon_yama.py --uygula`: 32/32 yerleşime 1953-08-01 → 1963-12-31 `rodezya-nyasaland-federasyonu`
  (Umtali ve Mvansabombve `kesinlik:` alanı yüzünden ilk sürümde düşmüştü; regex ek alanları koruyacak biçimde düzeldi).
- `denetle` (bu worktree, coz-c sonrası): **çıkış 0, SONUÇ temiz.** Değişmez 1 ✓ 218 sahipsiz · Değişmez 2 ✓ 0 açık.
- ⚠️ 2sk tavan uyarısı 7503 > 7439 (+64). Çıkarım (ölçülmedi): 32 nokta × 2 yeni kırılma, kronolojiyle yalnız TARAF
  üzerinden kapanıyor (m-030194 kuruluş, 1963 dağılış). Kapı tavanı açmalı ya da maddelere yer adı eklenmeli.
- `paketle yenile` / `surum_damgala` koşulmadı (HAVVA yazma makinesi; push kapısı yapar).

## 2. KASA v2 eşlemesi Afrika'da (`HAVVA-cshapes-v2.py`)
KASA-cshapes.py @78b41eec2 değiştirilmeden çalıştırıldı; yalnız bölge (GW 400-626 + 651), aday id tablosu (yerleşim
çoğunluğundan, `HAVVA-v2-E.tsv`) ve boş INCELEME yerine kondu. Madde evreni v2 = bütün kronoloji kaynakları.

| | v1 (HAVVA A, metin eşleme) | v2 (KASA toplayıcı) |
|---|---|---|
| olay | 253 | 253 |
| kronoloji maddesi yok / eşleşmedi | 108 | **40** |
| alan değişen olay | 91 (51 eşleşmedi) | 152 (sinir 89 + doğuş 41 + yokoluş 22): UYUMLU 39 · KIRILMA-YOK 49 · MADDE-YOK 34 · GÜN-FARK 21 · eşleme 9 |
| alan aynı (statü/başkent) | 99 | 101 (D2 dışı) |

"(zayif)" eşleşme: 0.

## 3. Sınıf (`HAVVA-v2-sinif.py` → `HAVVA-v2-sinif.tsv`, kural tabanlı; VERİ satırları ADAYDIR, elle doğrulanır)
155 sorunlu satır: **TASARIM 99 · VERİ 43 · ARAÇ 13 · BAYAT 0 (ölçülmedi: eski harita v2 ile koşulmadı)**.
- TASARIM: sömürge içi idari sınır (atlas Fransa/İngiltere'yi tek gövde boyar: AOF/AEF iç bölünmeleri 1904-1959,
  Yukarı Volta 1919/1932/1947) + 42 statü satırı.
- ARAÇ: 12 id eşlemesi belirsiz + Mısır 1979 Sina (madde İsrail kronolojisinde).
- VERİ, öne çıkanlar: Batı Sahra 1975/1979 (madde var, kırılma yok — atlas 1976 günlerini kullanıyor, sınıf kuralıyla
  bakılacak) · Kamerun-Togo 1912/1919 (Fransız-Alman/İngiliz takası, kırılma yok) · Lado 1910 · Sarra üçgeni 1934 (kırılma
  var, madde yok: D2) · Cubaland/Cerabub 1925 · Libya-Fransa 1919 · Anglo-Habeş 1902/1907 · Vuçale 1889 · Togo 1888/1897.
- Rodezya 552-1964-01-22 GÜN-FARK −41: CShapes Güney Rodezya 22.01.1964, atlas dağılış 31.12.1963 (hakemli değil, not).
