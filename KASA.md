# KASA raporu — 09.12.2026 16:15 — KASA 9 ARALIK (öğleden sonra oturumu)

## Yapılan (dal + commit)
- origin/main = 55d3e97ce; umit-balkan-duzeltme-1208 main'de.
- roma-bagla-1208-b yerelde birleşti + paket/damga: worktree-kasa-roma-kapi @ce1f1f197 (itilmedi, main'de değil).

## Yarım (neden, nerede)
- **Roma kapısı DÜŞTÜ, push YOK:** Claude Code arka plan kabuğunu "sistem belleği kritik" diye öldürdü
  (ölçüm worktree'sinde coz-c'ler çıkış 0 verdikten sonra, denetle aşamasında). KASA'da 28 claude.exe,
  boş RAM 4,6 GB idi. __main_push__ kilidi bırakıldı. Artık: .claude/olcum/atlas-push-91wlz65f.
- Araç notu: düşen kapı kendiliğinden yeniden başlatılmaz; Emre isterse başlatılır.

## Yapılacak (sıra Emre'nin onayıyla)
- Roma → guven-paketi-1209 → umit-dil-ac-1208 (Emre 09.12 KASA ekranında dil açılışını ONAYLADI).

## Emre'den beklenen
- KASA'da bellek boşaltma: boştaki eski Claude oturumlarının kapatılması (6-8 Aralık'tan 13 süreç).
  Ya da kapının ölçümünü HAVVA'ya yaptırma kararı.
- Kapıyı yeniden başlatma onayı.

## Ölçülemeyen
- Haftalık token yüzdesi (get_usage yok).
