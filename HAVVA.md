# HAVVA raporu — 09.12.2026 15:25 (makine saati) — HAVVA 9 ARALIK (makine koordinatörü, /devir makine HAVVA)

## Roma programı (R1-R5) — daldan ölçüldü, 15:20
- HAVVA payı R3 (Bizans 395-1081) + R4 (1081-1453): ARAŞTIRMA BİTTİ (8 Ara 23:22'de 7 dalga; 15 dal).
  118 kronoloji maddesi · 61 kişi kartı · 24 savaş · 19 ek okuma · 19 görsel kaydı (21 resim).
- R1/R2 (EMRELIC) ve R5 (UMIT) dalları da origin'de: roma-R1a/R1b/R1k/R2a/R2b, roma-R5-1208, roma-R5-kaynak-1208, roma-Rek, roma-gorsel.
- HİÇBİRİ main'de DEĞİL. Hepsi `roma-bagla-1208-b` @7022e4e57 içinde (main'in 8 commit önünde; R3/R4 dosyalarının
  tamamı orada: kronoloji_cok_bizans_r3a/b/c, r4a, kisiler_bizans_*, savaslar_bizans_r3/r4, ekokuma_bizans_*, gorsel_bizans*).
  GENEL KAPI SIRASI 3: HAZIR, KASA kapısını bekliyor.
- Eksik/borç (R3/R4): yerleşim yazılmadı (Abydos, Kırşehir, Hasankale + 9 koordinatsız savaş yeri — yerlesimler*.js koşu inişine kadar
  bekletiliyor) · 7 kişi kartında doğum/ölüm boş · R3a 400'ler ince · açık hakemlik 8 başlık (HAVVA.md 08.12) ·
  ana veri bulguları `havva-ana-veri-oneri-1208` 9c66ae353'te (Kleidion 1014 çift kayıt vb.), indirilmedi.

## Post-it
- #205 karar-bekliyor (son: claude, oturum 136a3d) — yöntem a/b Emre'de.
- #206 açık, son: emre, oturum 0d71bd'de (motor/katman üst üste binme).
- #207 açık, SAHİPSİZ, son: emre (aynı konu, #206 ile birlikte çözülmeli; motor notu → mesaide alınmadı).
- #132 karar-bekliyor, son: emre, oturum 2f3620 — Emre cevap yazmış; sahibi uyutuyor olabilir (/postit-denetim ile bakılır).

## Yük (15:20)
- CPU %26 · RAM boş 12,4/23,7 GB · claude süreci 8 · python 1. Eczane mesaisi 19:00'a kadar: yeni ağır iş açılmıyor.

## Yapılan (9 Ara, mesai içi)
- R3/R4 teyit turu (tek Sonnet, ~89 bin token): `roma-R3R4-teyit-1209` @23c0f154f (taban roma-bagla-1208-b; 4 dosyada yalnız ic_not,
  tarih değişmedi). Boş uçlu kart 10, 0 doldu. Hakemlik 6: karar değişmedi; I. Romanos 919/920, VIII. Konstantinos 1028,
  Kantakuzenos 1354 açık. OKUNMADI: Runciman 1929 (archive.org 401), Treadgold, ODB, PLP, PBW, Skylitzes, Nicol "Abdication".
  Açık web kaynakları tükendi; Roma'ya HAVVA'da yeni token harcanmıyor. BORÇ MACAIR'e bildirildi.
- Post-it: #132 sahibi 2f3620 HAVVA'da yok; #206 sahibi HAVVA'da kapalı yerel oturum (local_6deadf29, son iş 3 Ara). Açmak Emre'de.

## Fransa / İran (9 Ara)
- FRANSA ① envanter: `fransa-envanter-1209` @e90571654 (denetim/FRANSA-ENVANTER-1209.md). 19:00 sonrası parçalar C/A/B
  (dallar fransa-C-1209, fransa-A-1209, fransa-B-1209).
- İRAN ① envanter: tek Sonnet sürüyor → `iran-envanter-1209` (denetim/IRAN-ENVANTER-1209.md).

## Erişilemeyen kaynaklar (MACAIR Mac tarayıcısıyla açabilir)
- Runciman, *The Emperor Romanus Lecapenus* (1929) — archive.org ödünç kısıtlı (401); hesapla ödünç alınmalı.
- Nicol, "The Abdication of John VI Cantacuzene" (künye ajan raporundan; dergi/cilt doğrulanmadı) — açık metin bulunamadı.
- ODB (Oxford Dictionary of Byzantium), PLP, PBW, Treadgold *History of the Byzantine State*, Skylitzes (Wortley çev.) — açık erişimde yok.

## Yapılacak
- 19:00 sonrası: GENEL ÜLKE KAMPANYALARI'nda HAVVA'ya iş verilirse o.

## Emre'den beklenen
- #205 yöntemi (a/b) · #210/#212/#213 · eski worktree temizliği (136 ağaç).

## Ölçülemeyen
- get_usage / list_sessions bu oturumda yok; post-it sahip oturumlarının (136a3d, 0d71bd, 2f3620) hangi makinede olduğu.
