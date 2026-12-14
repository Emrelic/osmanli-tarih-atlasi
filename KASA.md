# KASA raporu — 14.12.2026 — KASA makine koordinatörü (D:\atlas; devir ikinci kez çağrıldı, aynı oturum sürdürüyor)

## Yapılan
- 14.12: KASA saat dilimi İstanbul yapıldı (Emre onayı). Emre'nin onayıyla Edge, Chrome, WhatsApp ve Claude masaüstü uygulaması kapatıldı; boş RAM 8,5 → 10,4 GB. Eczane programları ve uzaktan erişim açık.
- Parti 1211e YAYINDA: main 604096063, SURUM r18374. coz-c 0/0 · denetle 0 (888 sn) · denetle_yayin 0 (639 sn). Canlı sürüm ölçüldü; ziyaret.js, gizlilik ve yonetim.js main ile birebir aynı. İlk deneme bellek azlığından kesilmişti, ikincisi geçti.

## Yarım: PARTİ 1214 (origin/kasa-kapi-1214 @66d83b36b; main hâlâ 604096063, YAYINLANMADI)
- 4. koşu SÜRÜYOR (gerçek kapı, 66d83b36b; main öncesi 604096063): Emre KASA ekranında "EVET SİTEYE YAYINLA" dedi (14.12); Mac ölçümü ölçülemedi gerekçesi olarak yazıldı, ihlal çıkarsa yayınlanmaz. Süren kapının sahibi bu oturumdur, kapatılmaz. 3. koşu (4129e20dc) denetle sırasında bellekten kesilmişti.
- Emre kararları (KASA ekranı, 14.12): kapı TEMİZSE yayınla · devir kuralı eklensin (eklendi) · teyitsiz kartlar kaynaktan sorgulanıp sonra yayınlansın.
- Eklendi: teyit süzgeci bafd5f853 (423 yeni işaretli kart gizli, 15 yeni + 55 eski görünür); 24 kartlık bağımsız örneklem (TDV hariç): 9 kartın ifadesi düzeltildi, hol2-kolelik-1863 ölçülemedi.
- KASA belleği: 15,9 GB RAM, takas dosyası yalnız 2 GB (C:).
- 1. kuru kapı (f27630402): denetle 0, denetle_yayin 1 = "yetim veri dosyası 12" (bağlanmamış Almanya dosyaları). Almanya partiden ÇIKARILDI; eski hâl yerel yedek-1214-almanyali dalında.
- 2. kuru kapı (0a7365036, Almanya'sız): denetle sırasında KASA'nın belleği azaldığı için Claude Code kesti. SONUÇ YOK, temiz sayılmaz. Uç 5127dd124'ün tek farkı sürüm damgası. Kapı süreci ve kilit kalmadı. Yeniden başlatmak için Emre'nin sözü bekleniyor.
- Aşağıdaki listede adı geçen almanya-ayikla artık partide DEĞİL.
- İçinde: baa719cc6 · tespit, sekme, roma-1212, roma-c @205bb5091 · osmanli-b5 @7172e5d66, osmanli-c @aef817c96 · cin-1214, cin-okuma2, cin-2 @27265e91c · alman @b216bfc6f · rusya @bff6e3487 · abd-rusya · fransa-ingiltere @abae8e5f6 · iberya @38d11b76a · italya-macar · balkan · avrupa · iran · misir · hindistan · roma-b · bes-devlet · havva-olcum · almanya-ayikla.
- Yapılan bağlama: 58 yükleyici satırı, 7 tür düzeltmesi, Çin'de 16 eski kartın yerine okuma2, 6 arayüz metni 29 dilde (ceviri.py denetim 0). 3. sekme yerelde geçici Chrome ile denendi: Çaldıran 5 kart.
- **Yayın engeli:** yükleyici yayin_adayi:false işaretini okumuyor. Yeni 438 kartın 423'ü işaretli; parti inerse hepsi görünür. Düz süzgeç yazılırsa 9 Aralık'tan beri yayında olan 55 işaretli kart da gizlenir.

## Yapılacak
- İKİNCİ PARTİ (1214 inince): ek-okuma-genel-1214 @c8e6e6f5a · mac-hakem-1214 @740a6e7de (Leş kartındaki 'TDV okunmadı' düzeltilecek) · worktree-devir-bildirim-kurali-1211 @1437016c2 (CLAUDE.md 7 satır, Emre onayı gerekir) · tavan 8a 294→290, 7e→2200 (KASA'da ölçülünce, ayrı commit).
- ÜÇÜNCÜ PARTİ: almanya-ayikla-1212 @6327c724d (12 dosya bağlı; çeviri şartı `ceviri.py denetim` ile ölçülecek).
- Gece çıkan dallar (ek-okuma-genel-1214, hindistan-2, italya-yunan, japonya ve ötekiler) sonraki partiye; uçları o zaman ölçülür.
- kampanya-ayikla-yok-1212: 83 kayıt teyit edilince (C-KASA-1214-1).

## Emre'den beklenen (sabah, KASA ekranı)
1. 1214 için beklenen yok (yayın onayı verildi, kapı sürüyor).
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
