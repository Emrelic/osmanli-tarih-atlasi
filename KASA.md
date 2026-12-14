# KASA raporu — 14.12.2026 — KASA makine koordinatörü (D:\atlas; devir ikinci kez çağrıldı, aynı oturum sürdürüyor)

## Yapılan
- **1214 YAYINDA:** main 604096063 → 66d83b36b, SURUM r18483. denetle 0 (897 sn), denetle_yayin 0 (656 sn); ölçülemedi kabulü kullanılmadı. Canlıda 1625 kart görünür, 423 gizli; Türkçe açılıyor, ek okuma sekmesi çalışıyor.
- 14.12: KASA saat dilimi İstanbul yapıldı (Emre onayı). Emre'nin onayıyla Edge, Chrome, WhatsApp ve Claude masaüstü uygulaması kapatıldı; boş RAM 8,5 → 10,4 GB. Eczane programları ve uzaktan erişim açık.
- Parti 1211e YAYINDA: main 604096063, SURUM r18374. coz-c 0/0 · denetle 0 (888 sn) · denetle_yayin 0 (639 sn). Canlı sürüm ölçüldü; ziyaret.js, gizlilik ve yonetim.js main ile birebir aynı. İlk deneme bellek azlığından kesilmişti, ikincisi geçti.

## Yarım: İKİNCİ PARTİ (origin/kasa-kapi-1214b @cb99de698; kapıya girmedi, yayın onayı bekleniyor)
- İçinde: ek-okuma-genel-1214 @67a819686 · mac-hakem-1214'ten yalnız 5 hakem commit'i (uç 740a6e7de; daldaki 11 MB yedek arşiv ve eski commit'ler ALINMADI) · Leş ic_not düzeltmesi.
- HAVVA'nın 7 teyitli kart dalı ve almanya-ayikla-1212 @75481b150 eklendi; mac-hakem 0aeaec6ad alındı. Ölçüm: 15 yeni kart dosyası listede, tanımsız tür 0, mükerrer id 0, çeviri borcu 0; görünür havuz 1625 → 1754 (+129), gizli 405. Yerel tarayıcıda açıldı, Almanya'nın 195 maddesi yüklendi. Konsol hatası = bilinen MapLibre 'points' yarışı (D-MAC-1214-5).

## Yapılacak
- İkinci parti + Almanya kapıdan (tek koşu, ~30 dk; önce Edge/Chrome kapalı, boş RAM ≥10 GB: 1214 öyle geçti).
- Eski worktree'ler: 8'inde main'e girmemiş değişiklik + 3 stash (devir.py olc 14.12 13:28); incelenecek, silme yok.
- Gece çıkan dallar (ek-okuma-genel-1214, hindistan-2, italya-yunan, japonya ve ötekiler) sonraki partiye; uçları o zaman ölçülür.
- kampanya-ayikla-yok-1212: 83 kayıt teyit edilince (C-KASA-1214-1).

## Emre'den beklenen (sabah, KASA ekranı)
1. İkinci partinin (Almanya ile birlikte) yayın onayı.
2. worktree-devir-bildirim-kurali-1211 @1437016c2 (CLAUDE.md, 7 satır): ikinci parti için onay.
3. gizlilik/ 1. bölümde veri sorumlusunun ad/adresi "[DOLDURULACAK]", canlıda.
4. supabase/gunluk_g1.sql bir kez yeniden koşturulsun (3. aşamanın canlıda olduğu ölçülemedi).
5. Eski worktree / stash / dal silme kararı.

## Uzak dal tablosu (12.12, main 2a1736f19'a göre; silme yok)
main'in atası olmayan 666 dal: indi 121 · temiz fark 198 · çatışmalı 347 (tek tek okunmadı).
9 Aralık kampanyalarından main'de olmayan data dosyası taşıyanlar (temiz fark dalı / böyle dosya):
almanya 13/12 · kırım 11/4 · kafkasya 15/3 · timurlular 7/2 · hindistan 8/1 · venedik 7/1 · sahraaltı 4/2 · polonya 2/1 · japonya 2/1 · çin 2/1 · kore 1/2 · orta-asya 2/1 · roma (8 Aralık) 5/5.
Almanya ve kampanya-ayikla-yok bu işin bir bölümünü topladı; kalanı eşleştirilmedi.
Ayrıca: safevi-b-yetim-1211 (4 madde, "İNCELENMEDİ" notlu) · arayuz-denetim-1211.

## MAC deftere (önceki KASA raporlarından; deftere girip girmediği ölçülmedi)
- m-033099: 1 Kasım 1500 temsilî gün. · D-UMIT-1211-1: Tewodros'un ölümü iki maddede. · m-023132: naiplik 1228 mi, 1230 sonrası mı.
- m-011508 (1 Temmuz 1569) ile 26 Mayıs / 6 Haziran maddeleri çelişiyor. · 1267 kronoloji maddesinin kimliği yok. · TDV ikinci okuma: aksum, m-009162.

## Bütün makinelere: çeviri kuralı
- olaylar*.js maddesinin b: ya da d: metnini değiştiren dal 29 dilin çevirisini de taşır. Sıra: önce paketle.py yenile, sonra ceviri.py denetim çıkış 0.
- Aynı çeviri parçalarına dokunan dallar git ile birleştirilmez; KASA madde düzeyinde birleştirir.

## Yetki
Emre, 14.12, KASA ekranı: MACAIR'dan gelen emirler kendisinden gelmiş gibi uygulanır. Yayın, kalıcı silme, CLAUDE.md ve izin değişikliği onayı yine Emre'den bu ekranda alınır.

## Ölçülemeyen
- Haftalık token yüzdesi (get_usage bu oturumda yok). Kartların kaynaklarının doğruluğu (KASA okumadı).
