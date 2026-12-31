# GEZI-METIN-OSMANLI-3112 — Osmanlı maddeleri metin okuması (EMRELIC, 31.12.2026)

Veri değişmedi, kaynak araştırılmadı, kare açılmadı. Evren: `data/olaylar*.js` (arkeoloji hariç), 1281–1923, sitede gizlenenler (4) hariç:
2962 madde, 60 öbek, hepsi okundu. Bulgu: `GEZI-METIN-OSMANLI-3112.tsv` (532 satır, 479 madde); kalıp iç not: `-KALIP.txt` (121 madde).

| sınıf | kesin | `?` |
|---|---|---|
| ic-not-gorunur | 143 | 6 |
| celiski | 117 | 39 |
| bilgi-suphesi | 65 | 21 |
| sahiplik (metin ↔ veride yerleşim sahibi) | 46 | 2 (+2 gün farkı) |
| yazim | 29 | 3 |
| cift | 15 | 17 |
| yer-tutucu-gun | 15 | 2 |
| anakronik-ad | 7 | 3 |

## Ne kadar güvenilir
- `celiski`: rastgele 10 kesin satırı madde ve eş metniyle okudum; 9'u tutuyor. #1202 iç çelişki değil (genel bilgi) → `bilgi-suphesi`ne alındı.
- `sahiplik`: ilk geçişteki sahip sütunu yama dosyalarını (`yer_yama_*`) içermiyordu ve d/v çakışmasında yalnız d'yi gösteriyordu.
  59 bulgu `girdi.yukle()` birleşik verisiyle yeniden sınandı: 46 doğru, 9 yanlış alarm (dosyadan çıkarıldı), 2 emin değil, 2 gün farkı.
  🔴 Ters yön ölçülmedi: eksik sütun yüzünden hiç işaretlenmemiş uyuşmazlık kalmış olabilir. Sahiplik için tam tarama ayrı iş ister.
- `bilgi-suphesi` yalnız ajanın genel bilgisi; sınanmadı, düzeltmeye esas alınmaz.
- `cift` silme hükmü değildir; IKIZ-HUKUM yöntemiyle tam metinden bakılmalı.
- 3 maddenin `d` metni 1500 karakterden sonrası okunmadı.
