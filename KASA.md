# KASA raporu — 15.12.2026 14:35 — KASA 12 ARALIK

## Yapılan (dal + commit)
- 1215b yayında (main 7161cdd7e). 1215d yayında: main 3c94aa58b, r18577; canlıdaki index.html ve app.js md5'i main ile aynı.
- 1215f kuru kapı temiz (exit 0): origin/kasa-kapi-1215f @1d4a6f3cf. 66 kart: 8 görünür, 58 gizli.
- 1215g (site girişi) 6 commit olarak kuruldu: e0b8d9cf7, 119a99279, 47ec69c85, e39272083, 9a5d913da, 4f167e770.
  - Ev adresi 47ec69c85'e katlanarak çıkarıldı; 6 commit'in hiçbirinde yok.
  - Yedek: origin/kasa-kapi-1215g @4f167e770.

## Yarım (neden, nerede)
- 1215g kuru kapısı koşuyor (sahibi KASA 12 ARALIK, ~14:55 biter). Bitiş koşulu: çıkış 0.
- Önceki iki 1215g kuru kapısı sonuçsuz kaldı:
  - Biri bellek baskısı yüzünden sistem tarafından durduruldu.
  - Biri parti değiştiği için durduruldu.
  - İkisinin de kalıntısı temizlendi.

## Yapılacak
- Kapı sırası:
  1. 1215f
  2. 1215g
  3. umit-altigun
  4. harita-geri-d6-d7 @3e04d3d85
  5. dalga1-hat @3d9b203ce
  6. emrelic D4D5/D2D3
  7. lab-teyit-1/-2
  8. lab-d8
  9. harita-gbgeo
  10. umit-kabile @f66212b77
- EKOKUMA_TUR "kabile-halk" ve "seyahat-ani": js/app.js tanımı, dosya adı ve 29 dil çevirisi. umit-kabile partisiyle birlikte yapılacak.

## Emre'den beklenen
- Her partinin gerçek yayın onayı (önce 1215f ve 1215g).
- Eski worktree silme onayı: kasa-kapi-1211*, 1214, 1215, 1215c, 1215e.
- Eski worktree'lerde commit'siz dosyalar (ne yapılacağına Emre karar verecek):
  - ajan çeviri worktree'leri (de/zh 1118): 41, 49 ve 46 dosya
  - kasa-17-kasim: 21 dosya
- Gerçek kapıdan kalan atlas-push-* ölçüm worktree'leri: 3 adet, itilmemiş damga commit'leri var.
- ALTERNET Medicine ve İLAÇ TARİF görevinin kaldırılması.

## Ölçülemeyen
- Haftalık token yüzdesi (get_usage bu oturumda yok).
- Bu makinedeki öteki oturumlar ve Remote Control durumu (list_sessions yok).
- Kimlik denetimindeki çift kaydın (kronoloji_hindistan.js) olup olmadığı.
