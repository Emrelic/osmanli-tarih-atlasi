# GENEL koordinatör notu — 27.12.2026 22:10 — MACAIR 27 ARALIK-B (local_90a12fa6)

## PLAN (Emre, 27.12 gece, genel koordinatör ekranında: "tüm makineler çalışsın gerekirse; UMIT ve HAVVA mesaide yavaş ve kontrollü, ötekiler tam gaz")
Aşağıdaki eski bölümlerle çelişirse BU bölüm geçerlidir. Her makine yalnız kendi satırındaki notları `not.py al` ile alır; dalını origin'e itme onayını kendi ekranında Emre'den ister, dal adını bana yazar. `main`e itmez, yeni post-it açmaz.
| Makine | İş | Bitti ölçütü |
|---|---|---|
| MAC | koşu 1226 inişi ve yayın → Kapı MAC → `kosu-bekliyor` notlarını haritada doğrulama → Osmanlı gezgini | iniş main'de, yayın doğrulandı |
| MAC Opus | #298 #301 #302 #303 #333 #379 #380 #382 #383 #387 #388 (devralma izni Emre'de), #338 #345 #348 #565 #367 #368 #389 #390 #391 #486 #517 | not cevaplı, dal ön kapıdan 0 |
| KASA | `main`e itmeyi bıraktı; Mac iniş yaparken emrelic-postit-1227 17d6edb55 ön kapısı ve sıradaki demetin çevirisi | sonuç yazılı |
| EMRELIC (temiz oturum) | #532 #533 (kaynak cevabı notta), #549 #587 #588, sonra #469 (büyük göller, arayüz) | not cevaplı, dal itilmiş |
| HAVVA (temiz oturum; mesai Pzt-Cmt 09-19 hafif) | #496 #507 #489, sonra #500 #525 #485 | aynı |
| UMIT (mesaide hafif; en çok 1 yürütücü) | #350 #351 #357 | aynı |
| LAB | EczAsist önde; ekrandaki onay ve `lab-borc-1227` | rapor |

Emre'nin öteki kararları: yalnız ad ya da rejim değişince TEK anlatı maddesi (iki künye de taraf, toplu "X → Y" maddesi yok); 9dd741388 iniş sonrası güncel main'e uyarlanır (sahibi local_2880217e).
MACAIR 27'nin aktardığı iki Mac önlemi: ① koşu sürerken Mac'te ön kapı/denetle koşturulmaz ② koşular gece, kapı turları gündüz. (CLAUDE.md'ye yazılması Emre onayı ister.)

## Durum 22:10
main 67025d2f0 (KASA 6 dallık demet, denetle 0, yayın 0). Dolgu 21:52'de bitti (motor 0, dolgu 0); iniş push kapısının kuru sınamasında. LAB dışında bütün makineler içtimaya cevap verdi. MAC-4 emekli edildi; MAC-5 bağlamı dolu, emekli oluyor (#365 #366 #392 #395 #497 #508 koşu bekliyor, izleyen benim).
Hazır dallar (Kapı MAC'e): postit-yurutucu-mac6 a7290e612 (ön kapı 0) · emrelic-postit-1227 17d6edb55, postit-opus-mac4 63b3e4327, postit-540-isa dd7d9c0e6 (üçü ÖLÇÜLMEDİ).

---
# 21:05 notu (önceki)

20:48 notunun (MACAIR 27 ARALIK, local_7712fb02) yerine geçer. main = 27260586e (20:01). Haftalık kullanım %22 (Pazar tavanı %79).

## Emre'nin yürürlükteki kararları (27.12)
- Zincir SÜREKLİ; pilot Osmanlı. Kurallar: `koordinasyon/POSTIT-ZINCIR.md` (origin/postit-zincir-1227, ana dalda DEĞİL, KASA'nın demetinde).
- Yeni post-it ve gezi KAPALI; Osmanlı gezgini koşu 1226 İNDİKTEN sonra (yalnız `osmanli`, 1210/2717, `GEZI-BAK.js`, tek gezgin, yalnız Mac).
- Var olan notlar çözülsün; içerik kararı Antigravity'nin; 4 turda çözülmeyen ve yetki işi Emre'nin. Bilgisayarlar yorulmasın.
- Biten iş origin'e itilsin; biten oturum arşivlensin.
- Push kapısı koşudan sonra MAC'te ("Kapı MAC"); koşu Mac'teyken KASA'da. Koşu inişini koşu oturumu kendisi main'e iter.
- Antigravity yalnız Mac'te (dal `postit-agy-2712`); işi Opus denetiminden geçmeden kapıya verilmez.

## Süren (Mac)
| Oturum | İş |
|---|---|
| Tam koşu local_990e5620 | dolgu PID 52744, 20:52'de 4623/4838; betiğin tahmini kalan 0,7 sa; sonra iniş ve yayın |
| Kapı MAC local_aba9271f | inişi bekliyor; main izni Emre'den kendi ekranında; "KASA durdu" haberi benden |
| Yürütücü Opus local_b6a39461 | #298 #301 #302 #303 #333, sonra #540 #379 #380 #382 #383 #387 #388 #344 #346; ayrıca MAC-4'ten #338 #345 #348 #565; dal postit-opus-mac4 |
| Yürütücü MAC-5 local_32d0050b | sahipsiz notlar; dal postit-yurutucu-mac6 |
| Kaynak okuyucu local_1e90158b | kuyruk boş, bekliyor; okunamayan: Hayes tezi, Marr (abonelik), Clarence-Smith |
| Antigravity (uygulama) | 47 not sırada; durumu bu turda ÖLÇÜLMEDİ |

## İniş main'e girince (sırayla)
1. KASA'ya "dur" (demeti `kasa-demet-2712` adıyla iter) → Kapı MAC'e "KASA durdu" + hazır dal listesi.
2. EMRELIC 83de0bdee ön kapısını Mac'te ölç, sonucu EMRELIC'e yaz.
3. `kosu-bekliyor` notlarını haritada doğrulat. MAC-4'ten devralınan: #288 #306 #307 #334 #336 #337 #339 #340 #342 #349. Koşu tabanı a11b32b50: 27.12 düzeltmeleri bu koşuda YOK.
4. Osmanlı gezgini. 5. Emre'ye yayın dalı onayını hatırlat (local_356fac10, 5487458cd). dp423 ve Kenya 1890-07-01 körlük üyeleri geçici.
6. `claude/mukerrer-madde-1227` 9dd741388 (87 mükerrer madde): main ile 17 dosyada çatışıyor (ölçüldü 21:00); sahibi local_2880217e; kural sorusu Emre'de.

## KASA'nın demeti (20:55, ön kapı 0; sırada çeviri, sonra kapı)
opus-mac4 ac31d5b75 · agy-onayli f083563d2 · zincir 1fb763854 · havva-zincir 1cff9a6ec · havva-borc 1e0276623 · emrelic 1bad71e7d.
ALINMAZ: postit-agy-2712 ucu, eski 404/419/425/429/432.

## Devir çizelgesi (Mac oturumları)
- Üstlenildi: yukarıdaki süren oturumlar · MACAIR 27 (local_7712fb02; altındakiler bitince arşiv) · MACAIR 25 (local_b5404c47) ve takipçisi (local_fcfc6a27) ile not oturumları #295 #378 #379 #380 #382 #383 #387 #389 #390 #391 #392 (notları açık; süreçleri yok) · kronoloji-tekrar (local_2880217e) · forum F1 (local_6dbecf9d, Emre'nin SQL adımını bekliyor) · yayın dalı (local_356fac10).
- Emekli edilecek: MAC-4 (local_42d606e2), bekçisini durdurunca.
- Arşivlenemedi: MACAIR 26-B (local_a01ff4df): "canlı iş ya da Remote Control istemcisi"; elle arşiv.
- Yalnız Mac'te duran dokuz dal origin'e yedeklendi: `yedek-mac-2712/` postit-tur4-kaynakli, postit-503-g, postit-519-3, postit-yurutucu-mac5, postit-yurutucu-mac6, forum-dorduncu-boyut, mukerrer-madde, yayin-dali, kosu-1226. Commit'siz dosyası olan eski ajan worktree'leri incelenmedi.

## Öteki makineler (içtima 20:55)
- KASA 26: kapıda (yukarıda). HAVVA 27: boş, itilmemiş 0, 39 oturum emekli. UMIT 27: yürütücü dalı claude/reverent-hellman-cc7828 (d8adb250a, b2fe5586e) İTİLMEDİ, onay Emre'den UMIT ekranında; #350 #351 #357 açık.
- EMRELIC 26: içtima mesajını aldı mı belli değil, 21:00'de çalışıyor; son rapor 20:40. LAB 26: ekranında onay bekliyor, rapor gelmedi; `lab-borc-1227` origin'de yok.

## Emre'den beklenen
Makine planı · Kapı MAC ekranında main izni · UMIT ekranında itme · LAB ekranındaki onay · #305 #347 #539 arşivi · KASA `kanca-mutlak-yol` · KASA/LAB GitHub anahtarı · mükerrer madde kuralı · forum SQL adımı · elle arşiv: MACAIR 26-B, KASA [1394e1] [ffbbac] [aa9702], HAVVA terminal oturumları [965136] [c8dbd0] [2131e6] [b9bf55] [c5b24a].
Nota açılmamış bulgu: Bozcaada 30/31 Ağustos 1657 (harita 25 Ağustos'ta değişiyor). Ayrıntılı borç: BORC-DEFTERI.md "BEKLEYEN-2712", "KARAR-2712".
