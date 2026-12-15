# HARİTA GERİYE YÜRÜYÜŞ — İŞ BÖLÜMÜ (15 Aralık 2026, MACAIR 15 ARALIK)

Emre emri (15.12): 2000'den geriye doğru her devletin sınırını bilinen kayıtlara göre milimetrik doğrula/düzelt;
sınırın değiştiği tarihte haritada gerçekleştir, atlasta o tarihte görünsün. Hatalı ülke kalmasın. 6 makineye bölün.

Temel belgeler (dal `origin/claude/harita-2000-dalga2-54e55e`): `denetim/HARITA-GERIYE-PLAN-1214.md` (13 dilim, 409 olay),
`denetim/HARITA-2000-DENETIM-1214.md`, `denetim/HARITA-2000-TIP-OLCUM-1214.md`. Betikler `arac/harita_olay_dok.js`,
`arac/harita_olay_eslestir.py`, `arac/sinir_tip_olc.py`. Her iş bu dalın ucundan kendi dalını keser.

## Emre'nin yerine verilen kararlar (plandaki 6 soru; akademik-mantıksal-pragmatik)
1. CShapes (CC BY-NC-SA) yalnız ÖLÇÜT; geometri/hat kaynağı DEĞİL. Hat kaynağı: Natural Earth 10m, ilgili akademik/resmî sınır veri seti, antlaşma tahdit metni.
2. Dalga 0 (2000 gövdesi: hayalet künye 15 devlet, delik %24,6) hatlardan ÖNCE onarılır.
3. "Milimetrik" eşiği: sapma ≤2 km hedef (NE 10m ~3-5 km sapma; hat başına tahdit/veri seti varsa ince geometri). Eşik aşan hat BORÇ'a yazılır.
4. F sınıfı için 2000 tanınma tablosu yazılır (`TANINMA-2000` benzeri; kaynaklı).
5. 1980'ler (CShapes'te olay yok): kronoloji tarafı elle denetlenir (Zimbabve 1980, Namibya 1990, vb.).
6. Toplu uygulama BAŞLADI; ancak `main`e giriş yalnız KASA push kapısı; **koşuyu Emre başlatır** (7-8 sa MAC) — her 2-3 dilimde bir, dilimler hazır olunca MAC koordinatörü Emre'ye haber verir.

## Dilim dağılımı
| makine | dilimler |
|---|---|
| MAC (yeni oturum) | Dalga 0 (2000 gövde onarımı) + CShapes→atlas künye ad eşleme tablosu; sonra koşu hazırlığı |
| UMIT 14 | Dalga 1 (1991-2000) + Dalga 2 (1980'ler elle) + Dalga 3 (1971-1980) |
| EMRELIC 14 | Dalga 4 (1961-1970) + Dalga 5 (1951-1960) |
| HAVVA 14 | Dalga 6 (1941-1950) + Dalga 7 (1931-1940); kart işi yalnız bunlar bitince/arada |
| LAB 14 | her dilimin hat/ölçüm denetimi (`sinir_tip_olc.py`, ±2 km), Dalga 8 (1921-1930) 1923 uç çakışma kontrolü, ardından 1886 öncesi kaynak taraması |
| bulut (yazma parçaları) | Dalga 9-12 (1886-1920): mevcut 810 `d_sinirlar` kapsama ölçümü, eksik olayların yazımı; kaynak okuma bilgisayarda |
| KASA | kapı: dilim dalları kuru kapı + (Emre onayıyla) yayın |

## Her olay için
① kronoloji maddesi gün hassasiyetinde (kaynaklı; Değişmez 2) ② hat/dönem/künye (`s:` d/v kırılması, devlet ömrü `f/t`) ③ `denetle` 0 ④ dilim sonunda dal push, MAC'e bildir.
Motor/üretim dosyalarına (`uret_petek.py`, `renkler.py`, `girdi.py`, `motor_onbellek.py`) DOKUNULMAZ. Üretilmiş dosya elle düzenlenmez.
Bütçe: haftalık %95. Soru yok; kararı akademik-mantıksal-pragmatik ver, kritik olanı BORC-DEFTERI'ne yaz.
