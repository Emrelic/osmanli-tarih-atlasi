# KOŞU 1219 HAZIRLIK — motor düzeltmeleri tek koşu (dal `motor-kod-1218`)

Kaynak: `origin/motor-tasarim-1218:denetim/MOTOR-TASARIM-1218.md` (düzeltmeleri: `denetim/MOTOR-KOD-1218.md`).
Emre kararları: K1 evet · K2 sürtünmeli · K3 girinti + eksklav yolu bu koşuya · **K4 koşuyu Emre başlatır**
(koşu 1218 inişi ve yayını bittikten sonra). Bu belge koşuyu BAŞLATMAZ.

## Ön şart
1. Koşu 1218 indi ve yayında (`~/atlas-kosu-1218.noindex/zaman.txt` son satırı "iniş/yayın").
2. Dal `motor-kod-1218` `origin/main`e rebase edilir; **main'e girmez** (Motor dondurma): koşu bu daldan koşar,
   iniş zincirinde push kapısından geçer. Veri commit'i (#265 geri alma) yalnız `MOTOR_OLU_DEVIR=1` ile anlamlı.
3. Koşu öncesi dar dilim sınaması (aşağıda "ölçülmedi") koşu 1218 bitince MAC boşken yapılabilir (~2 sa);
   Emre beklemeden koşmayı seçerse Ⓑ bayraklarından sınanmamış olanlar kapalı girer (tablo).

## Başlatma
`~/atlas-kosu-1218.noindex/kosu_bas.sh` kopyalanır → `~/atlas-kosu-1219.noindex/kosu_bas.sh`; içinde
`O=$HOME/atlas-kosu-1219.noindex`, ağaç `$O/agac` = bu dalın worktree'si, ve `export` satırına EK:

```
MOTOR_YASLAMA_IKI_HUCRE=1 MOTOR_OLU_DEVIR=1 MOTOR_SAHIPSIZ_DEVIR=1 MOTOR_SK_UC_KARARSIZ=1 MOTOR_SK_KOPUK_KES=1 \
MOTOR_DOLGU_DUVAR_A=1 MOTOR_DOLGU_MO_YARICAP_KM=0 MOTOR_DOLGU_MO_YALNIZ_ESIK=1 \
MOTOR_DOLGU_ARA_PAYLASIM=1 MOTOR_DOLGU_GIRINTI=1 MOTOR_DOLGU_ENKLAV_YOL=1
```
Öteki bayraklar koşu 1218 ile AYNI (`bayraklar.txt`). `MOTOR_UFUK_BANT=40` KALIR: tasarımdaki 80 sa ikinci
ızgara gerekmez (bkz. düzeltme D2). Başlatma: `zsh ~/atlas-kosu-1219.noindex/kosu_bas.sh` (Emre).

## Bayraklar (hepsi varsayılan KAPALI; kapalıyken eski davranış)

| Madde | Bayrak | Aşama | Sınama | Sonuç |
|---|---|---|---|---|
| M1 ölü-sahipsiz devir | `MOTOR_OLU_DEVIR=1` | A | birim (6 gün) | ✅ CE +638…681 nokta devre; muaf sınıf 0 |
| M2 sahnede-sahipsiz devir | `MOTOR_SAHIPSIZ_DEVIR=1` | A | birim (6 gün) | ✅ MÖ +320…412, CE +8…9; muaf sınıf 0 |
| M3a hat ucu kararsız | `MOTOR_SK_UC_KARARSIZ=1` | A | birim `d1923-de-at` + düz hat | ✅ Friedrichshafen AT→kararsız |
| M4 kopuk parça kes | `MOTOR_SK_KOPUK_KES=1` | A | birim `_sk_pay` sentetik | ✅ ada geçer, tohumlu korunur |
| M3b dolgu duvarı = A yakası | `MOTOR_DOLGU_DUVAR_A=1` | A sonu (anlık görüntü) | birim `d1923-de-at` | ✅ iki yakada nokta 0 |
| M5a MÖ yalnız deniz | `MOTOR_DOLGU_MO_YARICAP_KM=0` + `MOTOR_DOLGU_MO_YALNIZ_ESIK=1` | Ⓑ | kod okuma | ölçülmedi (dar dilim) |
| M5b ara paylaşım | `MOTOR_DOLGU_ARA_PAYLASIM=1` | Ⓑ | birim `_dolgu_ek_sinav.py` (sentetik) | ✅ şerit ikiye bölünür, alan %100, çakışma 0, tavan ötesi boş |
| M5c geniş girinti | `MOTOR_DOLGU_GIRINTI=1` | Ⓑ | birim (sentetik U cebi) | ✅ cep dolar; iki ağızlı / %60 dışı cep dolmaz |
| M5d eksklav yolu | `MOTOR_DOLGU_ENKLAV_YOL=1` | Ⓑ | birim (sentetik eksklav) | ✅ koridor kurulur; arada devlet/duvar ya da >400 km ise yok |
| #175 yaslama iki hücre (Emre onayı 11.11) | `MOTOR_YASLAMA_IKI_HUCRE=1` | A (kenar yaslama) | birim sentetik + #175 pencere ölçümü (11.11) | ✅ köşe iki ham hücre dışına yaslanmaz; pencerede Uyvar +287 km², ~1.990 km² yer değiştirdi (bilinen bedel) |
| M6 şerit emme | — | — | — | kodlanmadı (kök ölçülmedi; tasarım: ölçüm koşudan önce) |
| M7 kıymık süpürme | — | — | — | kodlanmadı (bu işin kapsamında değildi) |

Sınav: `py arac/_motor1218_sinav.py hepsi` (çıkış 0; < 0,2 GB, ~3 sn) · `py arac/_dolgu_ek_sinav.py` (23/23, 0,4 sn).
M5b–d gerçek veriyle hiç koşmadı: süresi ve Avrasya ölçeğinde pencere büyüklüğü ölçülmedi (pencere > 14 M hücre
ise atlanır ve `ek_log`a yazılır). Girinti derinliği ağız genişliğini aşmayan cep `_koridor_kirp` kuralı gereği boş kalır.
Eksklav koridoru: yol + 1 hücre (~5 km), yalnız sahipsiz hücre (tasarımın 24 sa ≈ 121 km şeridi yerine; kanıtsız geniş iddia).

## Veri denetimi (bu dal, MAC, 18.12 ~11:00; üretilmiş harita = main'in `coz-c`si, motor koşmadı)
- `py arac/denetle.py` → **çıkış 0, SONUÇ: temiz** (288 sn, tepe 0,95 GB).
- `py arac/renk_olc.py` → **çıkış 0** · 0 görünmez · 6 çakışma · 73 yakın-ama-değmeyen (sayaç tavanı 72'yi
  aştı; çıkışı etkilemez; main ile karşılaştırılmadı ⇒ kaynağı ölçülmedi, `py arac/renk_fark.py` ile bakılmalı).

## Ölçülmedi (koşu 1218 sürerken ağır sınama yapılmadı: ek bellek ≤ 3 GB kuralı)
- 3 kesitlik dar dilim (MÖ 509 İtalya · 1078 Anadolu · 1923 Alpler), bayraklar birikimli: kapalı = eski çıktı
  bit denkliği ve her bayrağın km²/süre etkisi. A tam Voronoi + Dijkstra kurduğu için dilim bile ~GB'lar ister.
- M1/M2'nin `_kusatilmis` ve merkez kuralıyla birlikte gerçek devir kümesi (birim sınavı onları dışarıda tuttu).
- M4'ün `_sk_ic` tarafı (kes) — aynı ölçütle yazıldı, yalnız `_sk_pay` tarafı sınandı.

## Süre tahmini (ölçülmedi = tahmin)
- A: koşu 1218 **8 sa 43 dk** (ölçüldü) + M1/M2 epok paylaştırması +0,5–1 sa + M3a/M4 <0,3 sa ⇒ **~9,5–10 sa**
  (tasarımın 80 sa ızgara payı +1–2 sa düştü: D2).
- Ⓑ dolgu: koşu 1218 ~2–4 sa (ısıtma dahil) + M5a MÖ kapanışları yeniden + M5b–d (ek adım önbelleksiz, her
  kesitte) ⇒ **~4–6 sa**.
- **Toplam ~14–16 sa** + iniş/yayın. Bellek: dolgu 5 işçi ~10 GB + mesafe ızgarası (float32) işçi başına mmap.

## Koşu içi log kabulü
A: "② PAYLAŞTIRMA" sayaçları · `_SK_SAYAC` yetim_kes ≈ yetim_ekle · SINIR-KISIT hata 0.
Ⓑ: `DUVAR aşan 0` · `ÇAKIŞMA 0` · rapor `ek_*_km2` / `ek_log` devlet adıyla · `HATA ek_dolgu` 0.
Koşu sonrası: `denetle` 0 (Değişmez 1 ve 8 gerilemez) → T7 81 nokta örneklemesi (#218 #236 #246 #265 …).
Ⓑ bayrağı kabulü bozarsa yalnız o kapatılıp dolgu yeniden koşar; M3b ise anlık görüntüyü (A sonu) ister.
