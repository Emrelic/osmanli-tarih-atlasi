# KASA raporu — 08.12.2026 21:20 — KASA 8 ARALIK

## Yapılan (dal + commit)
- Devraldım; GENEL.md (08.12 15:10) okundu. Önceki KASA raporu yoktu.
- Görevdeki 18 dal `origin/main` (309cdd35b) karşısında ölçüldü (merge-tree):
  - Temiz, main'in üstünde (geri 0, çatışma 0): ceviri-ko/uk/vi-1207, ceviri-ku/sq-bs/hy-ka-1208,
    token-kurali-1207, worktree-devir-skill, worktree-borc-koord-1208 (borc-mac-1208'i kapsar).
  - Eski tabanlı ama çatışmasız (geri 491-512): kaynak-4, kaynak-kasa, kaynak-havva.
  - Çatışmalı (geri 512): kaynak-1 (3), kaynak-2 (5), kaynak-3 (1), kaynak-5 (4), kaynak-6 (7).
  - Hiçbirinde motor dosyası (uret_petek/renkler/girdi/motor_onbellek) yok.

## Yarım (neden, nerede)
- Hiçbir dal henüz kapıdan geçmedi; sıra: temiz 9 dal → çatışmasız 3 kaynak → çatışmalı 5 kaynak.
- KASA'da commit'siz worktree'ler: agent-a8edfbd3 [ceviri-de-1118] 41 dosya, agent-aa3bafa6
  [ceviri-zh-1118] 49, agent-ae02b597 46, kasa-17-kasim-654cf1 [kapi36] 21; stash 3. İncelenmedi.
- Ana checkout D:\atlas [main]: origin/main'in 4126 commit gerisinde, 8 commit ileride; commit'siz
  oturumlar/defter.json + metallica-dinlenme-tablosu.md. Dokunulmadı.

## Yapılacak
- Temiz dalları tek birleşim worktree'sinde toplayıp push kapısından geçirmek.
- Kaynak dallarının çatışmalarını çözmek (gerçek veri çatışması ise Emre'ye sormak).

## Emre'den beklenen
- (henüz yok)

## Ölçülemeyen
- Haftalık token yüzdesi: bu oturumda `get_usage` aracı yok.
- Oturum listesi (`list_sessions`) ve Remote Control durumu: araç yok.
