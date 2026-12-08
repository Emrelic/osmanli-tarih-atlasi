# KASA raporu — 09.12.2026 01:50 — KASA 9 ARALIK (listede "atlas-38" görünür)

Önceki makine koordinatörü ("KASA 8 ARALIK") oturum listesinde yok; devir 08.12 23:22 raporundan ve ölçümden alındı.

## Yapılan (dal + commit)
- Ölçüm (KASA, 09.12 01:37-01:45, `git fetch` sonrası): `origin/main` = 94371e823 (08.12 22:00'den beri değişmedi).
- Önceki raporda "kapıda" denen umit-balkan-duzeltme-1208 **main'e GİRMEMİŞ**: `merge-base --is-ancestor` 1.
  Birleşim yerelde hazır duruyordu (worktree-kasa-birlesim-1208 @55d3e97ce, 3 itilmemiş commit); kapı yarıda
  kesilmiş: `__main_push__` kilidi 2,4 saat bayat, süren atlas süreci 0, `.claude/olcum/atlas-push-0rrgiwbk` artığı.

## Yarım (neden, nerede)
- **Kapıda (01:46'da yeniden başlatıldı):** umit-balkan-duzeltme-1208 @10a461e67, birleşim worktree'sinden,
  `--kim "KASA 9 ARALIK"`. Sonuç bu rapora yazılacak.
- Roma dalgası 1: main'de değil. `roma-bagla-1208-b` @7022e4e57 (09.12 01:24, "Roma bagla 5/n") sürüyor
  görünüyor — yani B yolu (index.html + app.js'e bağlama) başka makinede yürüyor. KASA bağlama dalı "hazır"
  denmeden indirmez.
- Sırada, main'de değil (hepsi ancestor=1): umit-dil-ac-1208 @01326e0b4 (Emre teyidi bekliyor),
  umit-balkan-kaynak-1208 @8ea695d1c, lab-roma-denetim-1208 @5d099c887, roma-gorsel-1208 @6cd7887bf,
  postit-212 @40aba0393, postit-213 @a5d9bb759 (ikisi yerleşim dilimi: koşu inişine kadar bekletilenlerden mi,
  GENEL'de "Emre'den beklenen").

## Yapılacak
- Balkan kapısı sonucu + geri okuma.
- GENEL'den "hazır, indir" denen dalları sırayla kapıdan geçirmek (yayın denetimi eşiği dolmadan, aşağıda).

## Emre'den beklenen
- umit-dil-ac-1208: sekiz dilin canlıda açılmasına doğrudan teyit (hâlâ açık).
- postit-212 / postit-213: şimdi mi insin, koşu inişini mi beklesin.
- Hangi araştırma dalları indirilmeye hazır: umit-balkan-kaynak, lab-roma-denetim, roma-gorsel (genel koordinatör).

## Uyarı
- Yayın denetimi "çıktı girdiden geride" eşiği (10 gün): 08.12 23:08'de 9,33 gün ölçülmüştü; kabaca
  **09.12 ~15:00'te aşılır**. Sonrasında site dosyası değiştiren push koşu inişine kadar kapıdan geçmez.
  İnecek site işi varsa öğleden önce gelmeli.
- Eski worktree'ler (5 adet) silinmedi: D: 80,7 GB boş, gerek yok. Üçünde commit'siz 41-49 dosya var
  (ceviri-de-1118, ceviri-zh-1118, agent-ae02b5…), kapi36'da 21; ikisinin dalı uzakta yok. İncelenmedi.
- Kilit defterinde 64 bayat dosya kilidi (106-1021 saat); kendiliğinden düşer, dokunulmadı.

## Ölçülemeyen
- Haftalık token yüzdesi (`get_usage` bu oturumda yok); kullanımı MACAIR ölçüyor.
- Oturum adı ve Remote Control: bu oturumda değiştirme aracı yok; ad "atlas-38" kaldı.
- Balkan kapısının 08.12 23:17 koşusunun neden kesildiği (log bulunamadı; oturum kapanmış olabilir).
