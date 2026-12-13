# KASA raporu — 14.12.2026 (12.12'de başladı) — KASA 12 ARALIK (D:\atlas)

KASA 11 ARALIK-2'den bu rapor üzerinden devralındı. main = 2a1736f19 (11.12 16:59).

## Yapılan
- Bugün main'e itme yok. Ölçüm: parti 1211e @13398b5c3 main'e göre 0 geri / 24 ileri.
- 1211e içinde: ziyaretci-hata-kaynak-1211, kasa-d8a-liste-1211, worktree-koordinator-kurali-1211, worktree-devir-bildirim-kurali-1211 @c91aa7c6a, postit-215, postit-denetim-mac, postit-214 @b08a1950e.
- 1211d, 1211e'nin alt kümesidir: yalnız 1211e itilirse ikisi de iner.
- postit-187b zaten main'de. odak-dusur-1211 origin'de YOK.

## Yarım
- 1211e yayın onayı bekliyor. Kuru kapının 0/0/0 sonucu önceki oturumun raporudur, bugün yeniden koşulmadı; push_kapisi itmeden önce zaten yeniden ölçer.

## Uzak dal tablosu (12.12, main 2a1736f19'a göre, salt okunur; silme yok)
main'in atası olmayan 666 dal:

| Sınıf | Dal | Anlamı |
|---|---|---|
| İndi | 121 | 60'ı birleşince hiçbir şey değiştirmiyor, 61'inin bütün yamaları main'de |
| Temiz fark | 198 | çatışmasız birleşir, main'de olmayan içerik taşıyor (117'si Aralık) |
| Çatışmalı | 347 | birleşirse çatışır; eskidi mi yaşıyor mu tek tek ÖLÇÜLMEDİ (41'i Aralık) |

9 Aralık kampanyalarından main'de olmayan data dosyası taşıyanlar (temiz fark dalı / böyle dosya):
almanya 13/12 · kırım 11/4 · kafkasya 15/3 · timurlular 7/2 · hindistan 8/1 · venedik 7/1 · sahraaltı 4/2 · polonya 2/1 · japonya 2/1 · çin 2/1 · kore 1/2 · orta-asya 2/1 · roma (8 Aralık) 5/5.
İçerik başka adla inmiş olabilir: ÖLÇÜLMEDİ. BORC-DEFTERI.md'de kırım, kafkasya, timurlular, hindistan ve sahraaltı dal adları arandı, kayıt çıkmadı. HAVVA yalnız Almanya/Rusya'yı ayıklıyor; ötekiler sahipsiz görünüyor.
Ayrıca: safevi-b-yetim-1211 (4 madde, "İNCELENMEDİ" notlu) · arayuz-denetim-1211 (tek denetim dosyası).

## Yapılacak
- Onay gelince: push kapısı, sonra canlı sürüm ölçümü.
- Ek okuma dalları (genel koordinatör beyanı; hepsi yayin_adayi:false; kapıya alınması Emre'nin KASA ekranındaki onayına bağlı):
  ek-okuma-tespit-1212 @1d737ac7d · claude/ek-okuma-sekmesi @1a94670f9 (3. sekme; js/app.js + css + index.html) · ek-okuma-d1-osmanli-1212 @29661d5f5 (12 kart) · ek-okuma-d1-roma-1212 (34 kart).
  Engel: sekme dalında çeviri tavanı aşık (D-EKSEKME-1212-1); denetle 2 (ölçülemedi), KASA'da ayrı worktree'de ölçülecek.
- Dal tablosunun çatışmalı bölümü dal dal okunmadı.
- 14.12 yönlendirme (genel koordinatör), 16 dal; uçları origin'de ölçüldü, hepsi bildirilenle aynı. Önerilen sıra: tespit → sekme → kart dalları. Kurulması 1211e'nin inişinden sonra, yayını Emre'nin ayrı onayıyla:
  ek-okuma-tespit-1212 @1d737ac7d · claude/ek-okuma-sekmesi @80e4dc132 · ek-okuma-d1-osmanli-1212 @29661d5f5 · ek-okuma-d1-osmanli-b-1212 @20db85fd6 · ek-okuma-d1-roma-1212 @e7e7922a5 · ek-okuma-d1-roma-b-1212 @c163b3103 · ek-okuma-d1-roma-c-1213 @a40ac1706 (sekme dalını içerir; aralarındaki çatışma çözüldü) · ekokuma-bes-devlet-1212 @a4897c956 · almanya-ayikla-1212 @21627e4b0 · kampanya-ayikla-yok-1212 @20cad4fb8 · ek-okuma-iran-1213 @4b8923307 · ek-okuma-misir-1214 @3b16b6eb7 · ek-okuma-hindistan-1214 @f568fb17d · ek-okuma-cin-1214 @df1bf1ce5 · ek-okuma-avrupa-1214 @0e149d1f7 · ek-okuma-alman-1214 @4bddd894d (34 kart; HAVVA sürdürüyor, kapıdan önce uç yeniden ölçülür; 4 yükleyici satırı KASA'da).
  1211e ile çatışma: 13'ünde yalnız BORC-DEFTERI.md, 2'sinde yok. Yükleyici ve tür satırları KASA kapısında eklenecek; tarayıcıda açılış denenmedi.
  CLAUDE.md kuralı baa719cc6 (OTURUM ÖMRÜ VE İŞ KAYBI ÖNLEME): tek dosya, +15 satır; yalnız bu commit alınır, denetim/yedek-1213/* alınmaz. Emre'nin KASA ekranındaki onayını bekler.
- 14.12 önceki ölçüm: HAVVA'nın dalları artık origin'de; ek olarak ekokuma-bes-devlet-1212 @a4897c956 (20 kart) ve ek-okuma-d1-roma-b-1212 @c163b3103.
  1211e ile tek tek birleşim denemesi: çatışan bütün dallarda TEK dosya BORC-DEFTERI.md (satır ekleme). havva-olcum, bes-devlet, claude/ek-okuma-cin-1213, claude/ek-okuma-iran-1213, ek-okuma-iran-1213 çatışmasız. Dalların birbiriyle çatışması ölçülmedi.
  ek-okuma-d1-roma-b-1212 ile ek-okuma-d1-roma-c-1213 kardeş dal (ikisi de d1-roma-1212 üstünde, biri ötekini içermiyor): kart örtüşmesi ölçülecek.
  kampanya-ayikla-yok-1212: 83 kayıt teyitsiz (B-HAVVA-1212-2), teyit edilmeden siteye bağlanmaz.
- 1211e'den SONRAKİ parti, HAVVA'nın üç dalı (HAVVA beyanı):
  1. almanya-ayikla-1212 @21627e4b0: almanya A1-A9, A13, K1, K2 dallarının YERİNE yalnız bu alınır (219 kayıt, 44 mükerrer çıkarıldı). Kapıda: kimlik, 12 script satırı, odak, çeviri, paketle, damga, denetle.
  2. kampanya-ayikla-yok-1212 @20cad4fb8: 110 kayıt. 53 ek okuma kartı teyitsiz (yayin_adayi:false): _EKOKUMA_DOSYA_ADLARI'na EKLENMEZ.
  3. worktree-havva-olcum-1212 @4be27dd62: betik + rapor.
  Üçü de BORC-DEFTERI.md sonuna, ilk ikisi CELISKI-DEFTERI.md'ye satır ekler: çatışmada iki taraf da korunur.

## MAC deftere (önceki KASA raporlarından; deftere girip girmediği ölçülmedi)
- m-033099: 1 Kasım 1500 temsilî gün, beyanlı.
- D-UMIT-1211-1: Tewodros'un ölümü iki maddede.
- m-023132: naiplik 1228 mi, 1230 sonrası mı.
- m-011508 (1 Temmuz 1569) ile 26 Mayıs / 6 Haziran maddeleri çelişiyor.
- 1267 kronoloji maddesinin kimliği yok.
- TDV ikinci okuma: aksum, m-009162.

## Bütün makinelere: çeviri kuralı
- olaylar*.js maddesinin b: ya da d: metnini değiştiren dal 29 dilin çevirisini de taşır. Sıra: önce `paketle.py yenile`, sonra `ceviri.py denetim` çıkış 0.
- Aynı çeviri parçalarına dokunan dallar git ile birleştirilmez; KASA madde düzeyinde birleştirir.

## Emre'den beklenen
1. 1211e yayın onayı (ziyaretçi verisi genişliyor; CLAUDE.md kuralları değişiyor).
2. gizlilik/ 1. bölümde veri sorumlusunun ad/adresi hâlâ "[DOLDURULACAK]".
3. Eski worktree / stash / dal silme kararı.

## Ölçülemeyen
- gunluk_g1.sql 3. aşamasının canlıda olup olmadığı: canlı tabloya kayıt yazmadan ayırt edilemedi. Borç satırı "koşturulacak", panel oturumu "canlıda" diyor.
- Haftalık token yüzdesi (get_usage bu oturumda yok).
