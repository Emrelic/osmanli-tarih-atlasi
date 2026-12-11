# KASA raporu — 11.12.2026 15:25 — KASA 11 ARALIK (D:\atlas, yeni koordinatör)

C:\eczane-rc oturumundan devralındı. Depo kökü D:/atlas. origin/main = 29f2f72a6 (15:21 ls-remote). Bu oturum henüz main'e bir şey itmedi.

## Biten
- Tarama: 15 worktree, 3 stash, yerel dallar, süreçler. Eski raporda "incelenmedi" denenler incelendi:
  - agent-a8ed / agent-aa3b / agent-ae02 (18 Kasım çevirileri): 41-49 dosyanın çoğu yalnız satır sonu farkı. Gerçek fark 6-7 dosyada, Niğbolu 1395 kaydının madde anahtarındaki tarih. Yeni anahtar ar/de/en'de main'de var; es/fr/pt/ru'da main satırı tam eşleşmiyor (çeviri eksiği mi, ölçülmedi).
  - kasa-17-kasim LISTE.tsv farkı (mafraq-jo): main'de zaten var.
  - 3 stash ve ana checkout farkı: yalnız oturumlar/defter.json (eski tahta düzeni).
  - Yalnız yerelde duran dallar: kasa-partiC-1204, kasa-roma-dalga1-1208, kasa-birlesim-1208 yalnız damga/birleştirme; pages-actions-1202'nin içeriği main'de. kasa-partiD-1204 @85fe8afd4 deftere 3 borç ekliyor; A-KASA-1204-7 kimliği main defterinde YOK (öteki ikisi var).

## Süren
- postit-187b kuru kapısı (eski oturum, PID 8008, 15:13'te başladı): 15:22'de denetle aşamasındaydı. Sonuç yok. Bitene kadar yeni kapı ve denetle başlatılmıyor, kasa-kapi-1211'e dokunulmuyor.

## Yapılacak (sıra)
1. postit-187b @0a901d9e9: kuru kapı 0 ise main'e gerçek kapı.
2. celiski-hakem4-1210 @954b862a3 (UMIT): yalnız 4 denetim/*.md, main ile çatışma yok; aynı partiye alınacak.
3. rusya-lublin-1209 @85f1a9480: çatışma yok, AMA data/kronoloji_lublin_1569.js index.html'e bağlı değil ve 3 maddenin kimliği yok. KASA bağlayıp öyle ölçecek.
4. D-KASA-1211-1: KASA'nın 294 birimlik 8a listesi (kapı bitince; RAM için paralel denetle koşturulmuyor).
5. A-KASA-1204-7 borcunun hâlâ geçerli olup olmadığına bakıp deftere taşımak (defter MAC'te: MAC'e bildirilecek).
6. Bekleyen: roma-R3R4-teyit-1209 (EMRELIC'in roma-gun-uygula-1210 dalını bekliyor); ingiltere-ek-b2-1209 / b3-1211 ve kosova-1389-1211 (HAVVA itince).

## Emre'den beklenen
- Pages kaynağı (A-KASA-1204-1) · KOSU-ANAYASASI.md onayı · Hanse m-025820, Venedik m-010318, Hürmüz m-010576.
- KASA'daki post-it anahtarı geçersiz: `not.py liste` GitHub 401 veriyor. Post-it işi HAVVA'da olduğu için acil değil.
- Eski worktree'lerin, ölçüm klasörlerinin ve stash'lerin silinmesi (silinmedi; D: 69 GB, C: 9 GB boş).

## Ölçülemeyen
- Haftalık token yüzdesi (araç yok).
- Son 7 günün main'de olmayan 149 uzak dalının tek tek durumu. EczAsist oturumlarına bakılmadı (başka proje).
