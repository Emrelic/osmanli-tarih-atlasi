# KASA raporu — 23.12.2026 08:00 — KASA koordinatör (gece turu, MACAIR 23 ARALIK emri)

## Yapılan (hepsi dalda; main 1ec8ef30e değişmedi, gece main'e push YOK)
- Veri yamaları (denetle 0): kunduz-bagram-kasa-1223 50433729b (Kunduz 2000 artık afganistan) · olay-harita-yama-g6-kasa-1223 76224e29f (11 doğrulanmış düzeltme + Trondheim 1536-10-30, 27 nokta) · hindistan-kimlik-kasa-1223 748ba0255 (13 kimliksiz madde m-200137..149) · önceki: mukerrer-duzelt 738c43fda, hindistan-tur-yama 75aa3b7a4, antlasma-yama a40910554, breda-kaynak 2464f94bc.
- Ölçüm (eski harita, koşu 1220): olay-harita-yeniden-kasa-1223 8f5d65420 + olay-harita-g1-kasa-1223 96144cfb7 (araç birleşik, Osmanlı gövdesi okunuyor): 15 grup 2930 UYUMLU / 670 UYUMSUZ / 11 ÖLÇÜLEMEDİ / 28 MERKEZE-DEVİR; g1'in 280 UYUMSUZ'u incelenmedi. sinir-modern-kasa-1223 548951ae1 (8 gün, günde 77-164 UYUMSUZ hat). bosluk-boyali-kasa-1223 e58ebfecb (6 nokta kasıtlı; tara.py `bit` hatası).
- Kaynak/hakem: kaynak-dogrula-kasa-1223 2bf380af1 (44 aday: 28 doğrulandı · 0 çürütüldü · 14 okunamadı · 2 bulunamadı) · hakem-kasa-1223 edf87fdae (Guastalla 1746-09-04, Melilla 1497-09-17).
- Kapı: kapi-sirasi-kasa-1223 1939c852c (101 aday dal, 57 gerçek çatışma). HAVVA birlesik2 e3eaecb42 KASA ölçtü: 6 teyit dalı + birlesik + gizli-emrelic atası, TUTARSIZ 0 → ek okuma tek dal.
- Defter: defter-kasa-1223 590cfd66b (BORÇ -9, -10, -11; ÇELİŞKİ: Atahualpa ve Menelik ölüm KAPANDI; Huayna, Menelik taç, Agung, Mindon, Shaka açık).

## Yapılmakta
- Yok. Süren ajan 0, ek worktree 0.

## Yapılacak (koşu inişinden sonra, MACAIR sırası)
- Kural cherry-pick 3b2304d88 + 0bd2b33bf + effed8cb2 + cf2e07755 → birlesik2 → … → breda → g6 → hindistan-kimlik (paketle + damga) → hindistan-tur en son.
- postit-291-295 kapı dışı. kron-capraz tabanlı dallar cherry-pick. 80 doğrulanmamış dal fetch + ahead ile ölçülecek.
- Kapıda arac/uzak_erisim_kur.ps1 main sürümünde tutulacak (a9fa9a8d2: IgnoreNew → Parallel).
- Sonra: tara.py `bit` düzeltmesi + 6 kesit yeniden tarama (B-KASA-1223-10). Koşu sonrası g1'in 280 UYUMSUZ'u.

## Emre'den beklenen
- İlk main itmesi için bu ekranda itme onayı.
- uzak_erisim_kur.ps1 değişikliği girsin mi.
- Oturum başlığı ve Remote Control; eski KASA oturumlarının arşivi (bu oturumda araç yok).
- 40 eski ACIK dal ve 35 tek kopya yedek dal kararı.

## Ölçülemeyen
- Haftalık token kullanımı (get_usage aracı yok). Yeni haritada hiçbir şey (koşu inmedi).
- Kunduz yamasında 1647 kırılması değiştikten sonra denetle (RAM yetmedi).
