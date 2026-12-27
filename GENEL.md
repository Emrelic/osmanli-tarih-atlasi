# GENEL koordinatör DEVİR notu — 27.12.2026 20:50 — MACAIR 27 ARALIK (local_7712fb02) → yeni koordinatör

Önceki bütün GENEL notlarının yerine geçer. main = 27260586e (20:01). Haftalık kullanım %22 (Pazar tavanı %79).

## Emre'nin yürürlükteki kararları (27.12)
- Zincir SÜREKLİ (tur düzeni değil); pilot Osmanlı. Kurallar: `koordinasyon/POSTIT-ZINCIR.md` "Kalite kuralları" (origin/postit-zincir-1227 9e034b0e5, ana dalda DEĞİL).
- Yeni post-it ve gezi KAPALI; Osmanlı gezgini koşu 1226 İNDİKTEN sonra açılır (yalnız `osmanli`, 1210/2717, `GEZI-BAK.js` ile haritaya bakarak, tek gezgin, yalnız Mac).
- Var olan notlar çözülsün; içerik kararı Antigravity'nin; 4 turda çözülmeyen ve yetki işi Emre'nin. Bilgisayarlar yorulmasın.
- Post-it açma hızı = çözme hızı (araçta fren). Biten iş origin'e itilsin (dalları koordinatör iter). Biten oturum arşivlensin.
- Push kapısı koşudan sonra MAC'te ("Kapı MAC"); koşu Mac'teyken KASA'da. Koşu inişini koşu oturumu kendisi main'e iter.
- Antigravity yalnız Mac'te; çözme yetkisi var (dal `postit-agy-2712`, klasör `.claude/worktrees/antigravity-postit`), işi Opus denetiminden geçmeden kapıya verilmez.

## Süren (Mac)
| Oturum | İş |
|---|---|
| Tam koşu local_990e5620 | dolgu PID 52744: 4596/4838, ~21:30; sonra iniş ve yayın (~23:00) |
| Kapı MAC local_aba9271f | inişi bekliyor; main'e itme iznini Emre'den kendi ekranında ister; "KASA durdu" haberini koordinatörden bekler |
| Yürütücü Opus local_b6a39461 | #298 #301 #302 #303 #333 devri (Emre onayladı), sonra #540 #379 #380 #382 #383 #387 #388 #344 #346; dal postit-opus-mac4 |
| Yürütücü MAC-5 local_32d0050b | sahipsiz notlar; dal postit-yurutucu-mac6 |
| Yürütücü MAC-4 local_42d606e2 | bağlamı dolu, yalnız cevap bekliyor; boşalınca arşivle |
| Kaynak okuyucu local_1e90158b | TDV vb. Emre'nin Chrome'unda; istek: `not.py kaynak N --istek` |
| Antigravity (uygulama) | sırasında 47 not var, 18:42'den beri hareketsiz olabilir: bak, takıldıysa sohbetine yaz |

## İniş main'e girince (sırayla)
1. KASA'ya "dur" yaz (elindeki demeti `kasa-demet-2712` adıyla iter), sonra Kapı MAC'e "KASA durdu" ve hazır dal listesi.
2. Osmanlı gezginini aç (oturum açma yalnız Emre'nin mesajıyla başlayan turda olur; Remote Control'de reddedilebilir).
3. `kosu-bekliyor` etiketli notları haritada doğrulat (`arsivle N --haritada-gordum`). Bu koşunun tabanı a11b32b50: 27.12'nin düzeltmeleri BU koşuda yok, sonrakinde görünür.
4. Emre'ye yayın dalı onayını hatırlat (local_356fac10, 5487458cd). dp423 ve Kenya 1890-07-01 körlük üyeleri geçici.

## Kapıya hazır dallar
postit-opus-mac4 ac31d5b75 (ön kapı 0) · postit-agy-onayli-2712 f083563d2 (ön kapı 0, çeviri borcu 0) · postit-zincir-1227 9e034b0e5 · emrelic-postit-1227 1bad71e7d (ön kapı 0); ucu 83de0bdee ÖLÇÜLMEDİ (dolgu bitince Mac'te ön kapı, sonucu EMRELIC'e yaz) · havva-zincir-1227 1cff9a6ec (ölçülmedi). ALINMAZ: postit-agy-2712 ucu (#494 #501 #546 reddedildi), eski 404/419/425/429/432. KASA şimdi 20:01 turundan sonrasını hazırlıyor.
Ön kapı ölçüm ağacı: `.claude/worktrees/mac-duzeltme-2712`; zincir dalının ağacı: scratchpad `wt-zincir`.

## Öteki makineler
KASA 26: kapı (çalışıyor). LAB 26: `lab-borc-1227` itecekti (origin'de henüz yok), sonra borç 2624, 2737; #552/#580 yerelde yedek. EMRELIC 26: bağlamı dolu, temiz oturum ister; bellek ön kapıya yetmiyor. HAVVA 27: temiz oturum ister; havva-borc-2712 1e0276623 itme onayı Emre'de. UMIT 27: sürsün mü emekli mi (Emre). HAVVA 27 ve UMIT 27'nin Remote Control'ü kapalı: buradan ulaşılamaz.

## Emre'den beklenen
Kapı MAC ekranında main izni · HAVVA/UMIT/EMRELIC'te temiz oturum · #305 #347 #539 arşivi · KASA `kanca-mutlak-yol` (oturumlar depo dışına `cd` edince kilitleniyor) · KASA/LAB GitHub anahtarı · eski oturumların elle arşivi (26-B dahil) · Chrome grubundan WhatsApp/uzak masaüstü sekmelerini çıkarmak.
Ayrıntılı borç: BORC-DEFTERI.md "BEKLEYEN-2712", "KARAR-2712"; dağıtım `koordinasyon/BORC-DAGITIM-2712.md`.
