# GENEL koordinatör devri — MACAIR 26 ARALIK-B — 26.12.2026 ~21:55

## Devir
- Yeni genel koordinatör: "MACAIR 26 ARALIK-B" (local_a01ff4df). Devir bildirimi: MAC oturumları + KASA/HAVVA/EMRELIC/UMIT/LAB 26 ARALIK.
- Eski 26 (local_6c326e8f) ve 25 (local_b5404c47) arşivlenmedi: altlarında süren iş var.

## Süren
- TAM KOŞU Mac'te (uret_petek, 21:06'dan beri, ağaç ~/atlas-kosu-1226.noindex; Mac fişte, %64). Sonra iniş (local_990e5620). Motor tuzu main'e girmez.
- KASA kapısı demet20 (295f486e74): reform-sqlite, defter-mac, emrelic-sinir 117e34348, post-it 401-403. Sonuç bekleniyor.
- KASA: 4 veri düzeltmesi sırada (itme onayı yine sorulacak).
- Post-it dağıtıcı local_288ad89a; yürütücüler #404 Asya, #412 boşluk, #413 Avustralya.

## Alt oturum çizelgesi (eski 25 ve 26'nın altı)
- Emekli (7): #401, #402, #403, postit-320, postit-321, ek okuma teyit 1 ve 2 (commit'ler origin'de; kalan ~1.059 kart, B-EKTEYIT-1225-1).
- Üstlenildi, süren: dağıtıcı + 3 yürütücü, koşu, hat-yaslama (durum soruldu), yayın dalı (1 itilmemiş commit, rapor okunmadı).
- Üstlenildi, uyuyan (açık notu var, mesaj atılmadı): takipçi oturumu; #295 #377 #378 #379 #380 #382 #383 #387 #389 #390 #391 #392; 25'in #404-408 oturumları; postit-371 (not sahipsiz).
- Arşivlenemedi: yok (denenip reddedilen yok). Uzak makinelerin eski oturumları elle arşivlenmeli (UMIT 26 emekli bildirdi).

## Makineler
- KASA kapıda. HAVVA, EMRELIC boşta, görev bekliyor. UMIT emekli. LAB: atlas işi yok; denetim-LAB-2612 8698cd283 yerel.

## Emre'den beklenen
- KASA: postit-383 ve 4 düzeltmenin itme onayı; GitHub token.
- LAB: denetim-LAB-2612 itme onayı; lab-teyit2-3r klasörü elle silme.
- #406/#408, #295 cevapları; isg (Kuveyt/Gazze/Golan/Kıbrıs); Karabağ hakem.
- Yayın dalı raporu doğrulanınca onay; tam site denetimi kararı; bulut "Reform 3-4" oturumu cevap bekliyor.

## Güncelleme 22:05 (bu bölüm yukarıdakini geçer)
- Emre: İKİ MAKİNE. HAVVA: 26 padişah kartı (22.12 kuralı). EMRELIC: Moritanya/Lübnan günleri + Karabağ hakem. İkisine de mesaj gitti; rapor bekleniyor.
- KASA demet20 main'de (origin/main 295f486e7).
- Eski 26 ve 25 açık sözlerini bildirdi; altlarında süren iş (dağıtıcı, koşu) bitene kadar arşivlenmez.
- Hat yaslama (e4e510844) Emre'nin koşu kararını bekliyor. Post-it dağıtıcı 4 grup için onay bekliyor (13 sahipsiz not).

## Güncelleme 22:15 — Emre: biteni emekli et, biteni olmayanı üstlen; post-it dağıtıcısı SÜREKLİ oturum
- Ek emekli (6): eski #404-#408 oturumları (işi yeni Asya yürütücüsünde), postit-371.
- Yeni koordinatöre geçiş istendi (detach_session, cevap bekleniyor): dağıtıcı (eski 26'dan); koşu, hat yaslama, yayın dalı (eski 25'ten). Cevap gelince eski 26 arşivlenir.
- Takipçi ve altındaki açık notlu post-it oturumları (#295 #377-380 #382 #383 #387 #389-392): aynı worktree'yi paylaştıkları için taşınamaz; arşivlenirse hepsi arşivlenir. Bu yüzden takipçi ve eski 25 arşivlenmez.
- postit-404 dalı (worktree postit-404): 2 commit itilmemiş, Asya yürütücüsünde.
- 22:20: dört oturum üst düzeye alındı (dağıtıcı, koşu, hat yaslama, yayın dalı; listede doğrulandı). Eski 26 arşivlenemedi (araç: canlı iş/Remote Control) → Emre kenar çubuğundan.
- postit-413 itme onayı Emre'de.

## Güncelleme gece (bu bölüm yukarıdakini geçer)
- 🔴 KARAR (Emre, 26.12): yayın dalı KOŞU İNİŞİNDEN SONRA. İniş bitince onay sırası Emre'ye hatırlatılır; o zamana dek dokunulmaz. Onaylar yayın dalı oturumunun (local_356fac10) kendi ekranında: ① origin/yayin ilk itme ② Pages kaynağı main→yayin ③ push_kapisi adımı (② ile birlikte) ④ geçmiş yeniden yazımı (öneri: yapma). Commit 5487458cd yalnız Mac'te, itilmedi. BORÇ: defterine iniş sırasında işlenecek.
- KASA: demet21 koşuyor (postit 412/413, Karabağ, padişah kartları); postit-404 (0ef95ee5e) ikinci turda.
- postit-412/413, emrelic-gun-karabag-1226, hat-yaslama borç commit'i origin'de ve KASA'ya bildirildi. Eski 26 arşivlendi.
- Post-it: dağıtıcı en çok 2 yürütücü çalıştırır (Emre: kuyrukla, ikişer).

## Gece devri 27.12 ~03:05 (bu bölüm yukarıdakilerin yerine geçer)
- Emre (yatarken): "sabaha kadar koordinasyona devam et, postitleri çöz, antigravity ile birlikte çalış, koşuyu da devam et". Onay vermiş sayılmaz: itme/yayın onayı her oturumun kendi ekranında.
- Genel koordinatör: MACAIR 26 ARALIK-B, bağlam %82. Yeni oturum açılırsa bu notu okur, üst düzey olur, aşağıdakileri devralır.
- Koşu: uret_petek sürüyor (gövde 1193/2280, 02:57); takas 01:48'de 11 GB (durdurma ölçütü), şimdi 4,4 GB. Koşu oturumu local_990e5620 iniş yapar. Haftalık kullanım %15 (Pazar tavanı %79).
- Post-it dağıtıcısı local_288ad89a (sürekli): en çok 2 çalışan yürütücü, Mac'te ağır komut yok, sabah listesi tutar.
- Açık alt işler: forum local_6dbecf9d (F1 4fd33b1eb; SQL Emre'de), kronoloji tekrar taraması local_2880217e, #295 Sahra hatları local_a05c3991 (önce kaynak).
- KASA'da main onayı bekleyen: 419, 425, 429, 432, 435, 453-2, 446, kıyı, kanca ayarı. 442 (5c97e4541) BİRLEŞTİRİLMESİN; düzeltme 121a0abd5 yerelde.
- Emre'de: forum SQL; #377 "bozukluk neye benziyor"; #383 kaynak; yayın dalı (inişten sonra hatırlat: itme, Pages kaynağı, kapı adımı birlikte); UMIT ekokuma-teyit-umit-2212 49 commit'siz dosya (31'i farklı, yedeksiz); uzak makinelerde oturum arşivi elle (araç yok); LAB arşiv raporu gelmedi.
- BORÇ (deftere işlenmedi): yayın dalı ertelemesi; HAVVA 4 oturum arşivi; UMIT 49 dosya.
