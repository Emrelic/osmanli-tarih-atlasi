# MACAIR 21 ARALIK — DEVAM NOTU (22.12.2026 ~23:00, bağlam %81'de devir)

Genel koordinatör oturumu bağlamı doldu; yeni oturum `MACAIR 22 ARALIK` adıyla açılır, bu notu okur.

## Durum (hepsi oturum beyanı, aksi yazılı)
- **Koşu:** `kosu-1222-165329` Mac'te sürüyor (PID 78097, log `~/atlas-kosu-1222.noindex/`). 22:22'de devlet 1202/2277
  (sovyet-rusya 1991). Bitiş saati ölçülemedi. Biten koşuyu koşu oturumu `local_789d4fde…` iner (iniş zinciri KOSU-YAYIN.md).
  Bayraklar 1220'ninki; dokunma, durdurup yeniden başlatma.
- **main:** `1ec8ef30e` (6 saattir değişmedi). KASA 21 ARALIK [9df256] boşta, kapı boş; koşu inene kadar hiçbir dal kapıya alınmaz.
- **Haftalık token:** %52 (Perşembe 00:00 TR'de sıfırlanır; bugün tavan %96). Makinelerin ~1,5M token'ı <1 puan oynattı: bütçe dar değil.

## Dallar (hiçbiri main'de değil)
- CLAUDE.md "tek ciddi kaynak" kuralı: `3b2304d88` (origin/yedek-mac-2212/kural-forum-teyit-1219); skill postit TEKİL/GRUP: `0bd2b33bf`;
  KALITE-KONULARI.md (12 kalem + 15 devlet grubu): `cf2e07755`. KASA'ya: koşu inişinden sonra CLAUDE.md + postit skill'i cherry-pick.
- Ek okuma (tek ciddi kaynak): `claude/ekokuma-teyit-mac-2212` (24/35 true), `ekokuma-teyit-emrelic-2212` (16 true),
  `ekokuma-teyit-havva-2212` (3 true), `ekokuma-teyit-umit-2212` (4 true). Hepsi kapı bekliyor; `yayin_adayi` bayrak-ic_not tutarlılığı kapıda ölçülmeli.
- Post-it: `postit-grup-balkan-2212` (12 nokta, HAVVA), `postit-1453-emrelic-2212` (Dobruca düzeltmesi 39caa1281), #291-295 dalı
  `postit-291-295-2212` (Mac oturumu `local_76f5ab91…`, push durumu DOĞRULANMADI: ölç).
- Harita gezisi (koşu ÖNCESİ): `origin/emrelic-harita-gezi-2212`, `harita-gezi-havva-2212`, `harita-gezi-umit-tara-2212` (+ LAB `harita-gezi-lab-2212`, rapor gelmedi).
- Kronoloji çapraz denetimi: dal `kron-capraz-2212` (b14010d7d, 1517 güvensiz madde, 5 dilim): A=Mac kapatıldı (0/40, B-MACAIR-2212-kronA),
  B=LAB (rapor gelmedi), C=UMIT (rapor gelmedi), D=HAVVA (ilk 40: teyit 10, yıl 6, çelişki 3; 120'ye kadar sürüyor), E=EMRELIC (ilk 40: teyit 32/yıl 2/çelişki 4;
  bitirme emri verildi). Sonuçlar `sonuc-<MAKİNE>.tsv`, veriye YAZILMAZ; uygulama `py arac/teyit_uygula.py`.

## Yarım / sıradaki işler
1. **Olay-harita uyum aracı** (`arac/olay_harita_uyum.py`, modelsiz): HAVVA'ya verildi (dal olay-harita-uyum-2212), Rusya+Fransa ile sınanacak; sonra 15 devlet grubuna dağıt (KALITE-KONULARI.md).
2. **Koşu inince:** harita geometri taramasını yeniden koştur (HAVVA/UMIT yöntemi, damga KOŞU SONRASI); düzeltmeleri (Dobruca, Balkan, Sahra #291-295) kapıdan geçir; sonuç yeni haritada doğrula.
3. **Emre'den bekleyen kararlar:** motor paketi (Rub'ul Hâlî boyasız/beyanlı, 200 km tavan+sınıra yaslama+kapsama denetimi PI-7/B-301/B-302/B-299-2, #350/#351 KBK 1884 eşiği, #357 Tibet künyesi) → koşu inince, tek paket;
   veritabanı reformu (Perşembe/Cuma, Emre onayları: Aşama 0, telefon ölçümü, tren betiği, 72 saat kuralı, kesim tarihi); LAB'ın 3 maddesi (kendi ekranında);
   UMIT GitHub token yenileme (401); Mac `ekokuma-cin-2212` oturumunun arşivi ve worktree'sindeki `tahta-bekci/` (ölç, sonra sil).
4. **Açık borçlar:** BORC-DEFTERI satırları B-MACAIR-2212-ekokuma1/2/3, B-MACAIR-2212-kronA, F-1221-GUYANA, B-BALKAN1999-2212, F-1222-EKOKUMA-TEYIT, F-1222-YETIM-DENETIM, C-DEVIR-2212e. Malta karantina olay günü (1764-01-01 kaynaklarda yok) kronoloji işi.
5. **Dönen oturumlar (rapor bekleniyor):** EMRELIC (dilim E + 1453 + harita), HAVVA c8dbd0 (olay-harita aracı + dilim D), UMIT abd125 (dilim C), LAB 7c0fe5 (dilim B + harita + tartışma kartları), Mac `local_76f5ab91` (#291-295 push), KASA 9df256.
6. Uzaktaki eski oturumlar (HAVVA 965136, c8dbd0 vb., UMIT 7f3d72, eski EMRELIC) Emre arşivler; araçlarımla ulaşılamaz.

## Kurallar (hatırlatma)
Emre emirleri: genel kural (basit soru sorma, kritik olanı sor); devir bildirimi onay değildir; token tasarrufu her zaman; push yalnız KASA kapısından; teyitsiz kaynaktan veri yok;
ek okuma kartı TEK ciddi akademik kaynakla açılır (22.12 kararı, CLAUDE.md'de). Bash'te heredoc/backtick yok: metni Write ile dosyaya yaz.
