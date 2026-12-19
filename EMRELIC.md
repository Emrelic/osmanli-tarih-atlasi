# EMRELIC raporu — 19.12.2026 — EMRELIC 19 ARALIK (devir)
## Yapılan
Ölçüm: ana ağaç C:\atlas main'de 4647 commit geride, 2205 commit'siz dosya (eski, kirli); 98 worktree, itilmemiş commit 0. Silme yapılmadı.
Yaslama "kesim hatası" araştırması (emrelic-yaslama-wip-1219 @524927b10, yerel sunucu, ?gun=1923-09-01): bu günde "kesilemedi" uyarısı ÇIKMADI; 356 kayıt önbellekte, 97 atlanan (96 "yön doğrulanamadı", 1 "kaba hat işgal"), kesim hatası 0. Yani 355/497 bu günde yeniden üretilemedi — MAC hangi günde ölçtü bilmek gerek.
Bulunan gerçek hata: polygon-clipping 0.15.7 "Unable to find segment ... in SweepLine tree" (union/difference, kıl payı çakışan kenar); 'gövdesi birleştirilemedi' olarak 6+ devlette (tbmm-turkiye, sovyet-rusya, yugoslavya, irak-kralligi, fransa-cumhuriyet) ve 21 şerit "kurulamadı" (d1923/d1950 küçük/uzak hatlar). _dYaslaAdim'in catch'i her istisnayı "kesim hatası"na çeviriyor (TypeError dahil), ayrım yok.
En uzun tek adım 21 sn (adimMax 21025 ms) → sekme donması.
## Yapılmakta / yarım
Kök neden kesinleşmedi (yalnız 1923-09-01 denendi). Sahip: EMRELIC; bitiş: MAC'in ölçtüğü gün + konsol 'kesilemedi' iletisi.
## Yapılacak
catch'e istisna iletisini atlanan metnine yaz (küçük değişiklik, worktree'de); MAC'ten ölçüm günü; hat yazma 113'lük liste gelene kadar bekler.
## Emre'den beklenen
#229 a/b · Cambridge/Brill
## Ölçülemeyen
Oturum araçları (list_sessions/archive/RemoteControl) bu ortamda yok: oturum listeleme, emekli etme, ad verme, Remote Control YAPILMADI. Haftalık kullanım.
