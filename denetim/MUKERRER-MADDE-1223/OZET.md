# MÜKERRER MADDE 1223 — denetle "175 şüpheli çift" sınıflaması (HAVVA, 23.12.2026)

KALİTE-KONULARI kalem 2/3. Ağaç `origin/main` db90cb8f9. **Veriye dokunulmadı**; yalnız ölçüm + öneri.

## Yöntem
1. `mukerrer_sinifla.py`: `denetle.py`'nin `mukerrer_maddeler` ölçütü ve ana akıştaki süzgeç (kesin ölçüt + ≥3 komşulu
   küme dışı) AYNEN çalıştırıldı → **175 çift** (denetle satırıyla birebir). Her çifte dosya, gün farkı, başlık Jaccard eklendi
   (`cift.tsv`). Kural tabanlı ilk sınıf güvenilmez çıktı (8 "kesin"in 4'ü ayrı olay) → bırakıldı.
2. 175 çiftin iki başlığı **tek tek okundu** (`karar.tsv`, `karar2.tsv`, `karar3.tsv`; model okuması, kaynak açılmadı).
3. `birlestir_karar.py` → `sonuc.tsv`. AYNI olay çiftleri dosyaya göre ayrıldı.

## Sonuç (175)
| sınıf | sayı | ne yapılır (öneri) |
|---|---|---|
| **MUKERRER** | 48 | aynı olay iki kez (çoğu iki ayrı olay/zincir dosyasında: antik_roma × zincir_avrupa_h 5, antik_yakin_dogu × arkeoloji_zincir 3…) → kaynağı güçlü olan kalır, öteki silinir ya da birleşir. Silme kararı ve hangisinin kalacağı kayıt kayıt okunarak verilmeli (kaynak alanları karşılaştırılmadı). |
| **GORUNUM** | 35 | aynı olay, biri `olaylar*`, öteki `kronoloji_sinir*` → LAB19/EMRELİC (21.11) emsaliyle **birleştirilmez**, `BILINEN_AYRI`ye beyan adayı |
| **PARCA** | 32 | aynı antlaşma/olay, AYRI bölge/kesim (Bulgar bağımsızlığı 1908, Mısır Krallığı 1922, Malaya 1946…) → Değişmez 2 her yere madde ister; `BILINEN_AYRI` adayı |
| **AYRI** | 59 | ölçütün yanlış eşleşmesi (aynı yıl damgası/ortak devlet adı: Zhou'nun üç tanıması, Ovambo/Ngonde/Lozi, bir yerin ardışık iki el değiştirmesi) → `BILINEN_AYRI` adayı |
| ELLE | 1 | no 96 Kadıköy 1402: iki kayıtta iki ayrı sahibin dönemi aynı gün "sona erdi" (zincir çelişkisi) |

Sayaca etkisi (öneri uygulanırsa): MUKERRER 48 çift giderilir; GORUNUM+PARCA+AYRI 126 çift beyanla düşer → 175 → ~1 (ELLE).
Beyan (`BILINEN_AYRI`) `arac/denetle.py`'ye yazılır; bu dalda YAZILMADI (KASA/MACAIR kararı: hangi oturum, tek seferde).

## Çelişki adayları (aynı olay, farklı gün/sahip) — CELISKI-DEFTERI'ne
- no 64 Fuzhou 947 → Wuyue: önceki sahip "Weiwu Ordusu Rejimi" mi "Güney Tang" mı
- no 74 Dilmaçoğulları/Bitlis iktâsı: iki gün, 118 gün ara
- no 79 Malatya'nın Dânişmendlilere teslimi 1124: 13 Haziran mı 10 Aralık mı (180 gün)
- no 100 Tver'in Moskova'ya katılması 1485: 254 gün ara
- no 96 Kadıköy 1402 (yukarıda)

## Sınırlar
- Karar yalnız başlıklarla verildi; maddelerin `d`/`kaynak` alanı okunmadı. MUKERRER satırlarında silmeden önce iki kayıt da açılmalı.
- `dosya` eşlemesi kimlik → ilk bulunan `data/*.js` (paket_* hariç).
