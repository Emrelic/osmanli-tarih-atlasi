# Yerleşim mükerrer taraması — KASA, 23 Aralık 2026 (MACAIR 23 kalem 4)

Ölçüm: `main` 1ec8ef30e, `arac/girdi.py` `yukle()` ile bütün girdi dosyaları (6129 yerleşim).
Ölçüt (CLAUDE.md veri kuralı): normalleştirilmiş ad (Türkçe İ/ı güvenli, aksan ve parantez atılır, biri ötekinin içinde
geçiyorsa aynı sayılır) + ≤3 km. Ek sınıf: farklı adlı ama ≤1 km ve `s:` ömrü kesişen noktalar.
Betik: `mukerrer.py` (yalnız okur), çıktı `mukerrer.tsv`. **Veri değiştirilmedi.**

## Sayılar
7 çift: A (ad + 3 km + ömür kesişiyor) 3 · B (ad + 3 km, ömür ayrık) 1 · C (farklı ad, ≤1 km, ömür kesişiyor) 3.

## Değerlendirme (her çift elle bakıldı)
| çift | km | karar |
|---|---|---|
| Belgrad ↔ Belgrad Kalesi (Kalemegdan) | 0,82 | kasıtlı: şehir + kale ayrı nokta |
| İzvornik (Zvornik) ↔ Mali Zvornik | 1,37 | kasıtlı: Drina'nın iki yakası (BiH / Sırbistan) |
| Sault Ste. Marie ↔ Sault Ste. Marie (Ontario) | 1,41 | kasıtlı: nehrin iki yakası (ABD / Kanada) |
| Washington D.C. ↔ Washington (D.C.) | 1,98 | `odak_yedek` noktası, `s:` boş (sahipsiz odak yardımcısı), mükerrer değil |
| Karthago ↔ Kartaca (Carthage) | 0,00 | zincir devri: `mo_zincir` −0759→−0145, `dogu_500_1281` −0145→; uç günde değiyor, çakışma yok |
| **Sirmium ↔ Dimitrofça (Sremska Mitrovica)** | 0,36 | **MÜKERRER:** iki nokta 0009-01-01→1281-01-01 arasında aynı dönemleri taşıyor (`roma-imp`, `__BOSLUK__`). `once1281_yt_avrupa` kaydı ile `ek_bosluk` kaydının 1281 öncesi dilimi çakışıyor; düzeltme: `ek_bosluk` Dimitrofça'nın 1281 öncesi `s:` dilimleri kırpılmalı (ya da Sirmium kaydı) — tek nokta kalmalı. |
| **el-Hüseyme (Alhucemas) ↔ Al Hoceima** | 0,85 | **İNCELEME:** el-Hüseyme 1673→2000 `ispanya`, koordinatı (35,246 −3,931) Al Hoceima şehrinin karasında; İspanyol olan yalnız Peñón de Alhucemas adacığıdır (~35,215 −3,890, kıyıdan ~1 km). 1956-2000 arası iki nokta aynı yerde iki ayrı sahiple. Düzeltme adayı: el-Hüseyme koordinatı adacığa taşınmalı (kaynakla: TDV "Hüseyme" maddesi / İspanyol plazas de soberanía kaynakları — OKUNMADI). |

## Sonraki adım
- 2 düzeltme veri işi (kaynak teyidiyle) ayrı oturuma; koşu inişinden sonra. Bu dalda veri yok.
