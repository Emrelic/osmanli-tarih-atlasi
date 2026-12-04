# SEHIR-DUNYA-1116 — LAB kapanış notu (4 Aralık 2026)

Hüküm: bu dalda (`lab-sehir-afrika-yarim-1204`) main'e alınacak iş yok. Dal yalnız arşivdir; BİRLEŞTİRME.

## Ölçülenler
- Asıl iş `sehir-afrika-1116` dalında sürdü (uç `7f770ae5b`) ve o uç `origin/main`'in atasıdır.
- Dalda kalan 22 `*_test.js` dosyasındaki 235 kaydın tümünün adı `origin/main` `data/sehir_tarihce_*.js`
  dosyalarında bulundu (karşılığı olmayan: 0). Yalnız ad/diğer ad eşleşmesine bakıldı; alan içerikleri karşılaştırılmadı.
- Değişmiş üç TSV, main'e girmemiş ara üretim çıktılarıdır (satır: main / bu dal):
  F2-ADAY 950 / 904 · TANIK-YIL-SEHIR-TARAMA-LAB 9961 / 9993 · K3-TARIHCESIZ-TUM 1502 / 1502.
  Üreticileri: `f2_aday.js`, `tanik_tarama.js`, `K3-OLCUM/k3_olc.js` (gerekirse güncel veriden yeniden üretilir).

## Yapılmayanlar
- Beyanlı borçlar (`P3-BORC-1117.tsv`, `KAT12-BORC-1118.tsv`, bölge `BORC.md` dosyaları) kapatılmadı: yeni araştırma işidir.
- `data/` değişmedi; denetim koşturulmadı.
