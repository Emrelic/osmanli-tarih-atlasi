# MAC raporu — 08.12.2026 22:00 — MACAIR 8.5 ARALIK (GENEL KOORDİNATÖR)

## Dolgu: neden durdu
- 21:04:20 WindowServer kilitlendi (watchdog 43 sn; rapor /Library/Logs/DiagnosticReports/WindowServer_2026-12-08-210437*.spin),
  oturum yeniden açıldı (loginwindow 21:04:35) ⇒ koşu başlatıcısı, dolgu ve izleyiciler hep birlikte öldü. Mac yeniden
  başlamadı. İzleyiciler yalnız okur; "takas 10 GB" yalnız alarmdır, hiçbir şeyi durdurmadı.
- Kilitlenme anında termal baskı "Heavy", ekran kapalı, takas ~10 GB. Dolgunun yol açtığı OLASI, kanıtlanmadı
  (7.12 01:28'de koşu yokken de bir WindowServer kilitlenmesi raporu var).
- Takas niye büyüdü: işçi yenileme sınırı RSS ile ölçülüyor (DOLGU_ISCI_BELLEK_GB=3); macOS'ta sıkıştırılan bellek
  RSS'e girmez (ölçülen 0,2-0,6 GB) ⇒ 128 dilimde 0 yenileme.

## Sürdürme (21:46:30)
- Betik ~/atlas-kosu-mac.noindex/devam_dolgu.sh (aynı bayraklar, --isci 5, DOLGU_ISCI_BELLEK_GB=0.01 = her dilimde yenile).
  Motor koşmadı, tuz dosyalarına dokunulmadı. Önbellek quick_check ok. Eski günlük dolgu.out.1208-*.
- 21:56: dilim 129/236 (eski ilerleme önbellekten ~5 dk'da geri geldi), işçi başı ayak izi ~1,9 GB, takas 85 MB, boş %42.
- Bitiş saati ÖLÇÜLMEDİ (kalan dilimler yavaş; kabaca Çarşamba gündüz). Süreç bu oturumdan kopuk; Mac oturumu kapanırsa
  yine ölür, aynı betikle sürer: caffeinate -dims zsh ~/atlas-kosu-mac.noindex/devam_dolgu.sh

## Makineler
- UMIT R5: 135 madde, 38 kişi, 22 savaş, roma-R5-1208 @ea291c7e0; teyit dalgasına devam dendi.
- HAVVA: dalga 1 113 madde (4 dal), dalga 2 sürüyor. Saati ileri görünüyor (23:20 yazdı), bakması istendi.
- EMRELIC: R1a 25, R2a 29 kart; R1b/R2b sürüyor.
- KASA: ilk parti kapıda (denetle 0, denetle_yayin sürüyor 21:45); kalan 8 kaynak dalı tahminen 23:00. Kapı taşınmasın.
- LAB: bu koordinatöre henüz rapor vermedi.

## Kararlar / açık
- Roma verisi app.js'in okumadığı ad alanlarında: bağlama sona, tek elden EMRELIC (dal roma-bagla-1208).
- BORÇ (BORC-DEFTERI.md'ye HENÜZ işlenmedi): UMIT R5 teyitsiz/okunamayan kaynaklar (denetim/ROMA-R5-1208.md);
  EMRELIC R1a/R2a TDV'ye bakılmadı, sayfa no yok; Roma dosyalarında denetle koşmadı.
- Düzeltilecek (dolgu bitince): arac/dolgu.py işçi yenileme ölçütü macOS'ta ayak izine bakmalı.
- Emre'den: #210/#212/#213 · UMIT jeton + worktree silme · LAB worktree silme · depo/Pages · site girişi · ~121 MiB · A∪dolgu çizgi/desen.

## 22:50 güncellemesi
- Dolgu 22:46'da dilim 132/236, takas 310 MB; kaba hız ~4 dilim/saat ⇒ bitiş Çarşamba akşamı ile Perşembe sabahı arası (tahmin).
- Emre kararı: Roma görsellerinde PD/CC0 + CC BY/BY-SA kabul (yazar+lisans gösterilir, dosyalar bağlamada kopyalanır).
  Çeviri: Çarşamba paya bakılıp karar.
- Arşiv (Emre emri): MACAIR 4 KASIM arşivlendi. MACAIR 8 ARALIK arşivlenemedi (açık Remote Control) — Emre kenar çubuğundan.
  MACBOOK AIR 29 KASIM + Motor düzeltmeleri duruyor: arşivlenirse motor worktree'si (1,4 GB, commit dışı çıktılar) silinir; Emre'ye soruldu.
  Bulut oturumları buradan arşivlenemez. Öteki 5 makineye aynı emir iletildi.
- Haftalık kullanım 22:46'da %66.

## DEVİR NOTU (23:00 — yeni genel koordinatör buradan başlar; önce GENEL.md, sonra bu dosya)
- Dolgu: 22:59 dilim 134/236, takas 287 MB. Bitince çıkış kodu zaman.txt'de; 0 ise iniş KOSU-YAYIN.md (kosu-inis-1206
  worktree'sinde 9 itilmemiş commit + commit'siz dosyalar var, önce bak). Düşerse devam_dolgu.sh. 30-45 dk'da bir bak.
- Kullanım 22:59 %67; %96'da bütün makinelere DUR + commit/push. Kullanımı yalnız Mac ölçer.
- Süren: HAVVA dalga 6 (+ 11 eksik görsel dosyası), EMRELIC roma-bagla-1208 + ek okuma kaynakçası, LAB ham eşleme
  (doğu/güney komşular), UMIT bitti (umit-balkan-duzeltme-1208 @10a461e67 KASA'da), KASA Roma dalgası 1 kapıda.
- Emre'ye açık sorular: 29 KASIM + Motor oturumu arşivi (öneri: inişe kadar kalsın) · 8 gizli tam dil açılsın mı
  (öneri: betik taramasından sonra) · öncelik listesinde "6." boş · UMIT/LAB worktree silme · UMIT jeton · #210/212/213
  (Mac'te soruldu, cevap yok) · depo/Pages · site girişi · ~121 MiB · A∪dolgu çizgi/desen.
- Çeviri: BAŞLATILMAZ (Emre öncelik sırası). Diller 29/29 üç türde eksiksiz (main 94371e823).
- Düzeltilecek: arac/dolgu.py işçi yenileme ölçütü (RSS macOS'ta yanıltıyor). BORÇ satırları BORC-DEFTERI'ye işlenmedi.

## 23:10 — Emre'nin yeni kararları
- Aday dillerde öncelik: Macarca, Rumence, İbranice (çeviri zamanı gelince; şimdi başlatılmadı).
- 8 gizli dil: betik taramasından sonra açılsın -> UMIT'e verildi (umit-dil-ac-1208, KASA kapısı).
- Post-it sahiplendirme: UMIT sorumlu (#210/212/213 hariç, karar bekliyor).
- LAB: beş şapkalı (tasarımcı, akademisyen, mühendis, site tasarımcısı, tarihçi) tam site eleştirisi, bütün menü/ayar/
  fonksiyon denemesi; dal lab-site-elestiri-1208. Rapor gelince Emre'ye sade özet + yol haritası.
- Genel koordinatörlük "MACAIR 8.75 ARALIK"a geçiyor.

## Bütçe
- 21:46 haftalık %62; tavan %96; sıfırlama Perşembe 00:00.

## 23:10 — MACAIR 8.75 ARALIK devraldı (GÜNCEL GENEL KOORDİNATÖR)
- Beş makineye bildirildi (okunduğu doğrulanmadı).
- Dolgu 23:08 canlı: dilim 134/236, takas 751 MB; kaba tahmin bitiş Perşembe 00:00 dolayı.
- Haftalık kullanım 23:08 %67.

## 23:38 — KASA İÇİN (yeni KASA oturumu önce bunu okusun)
- KASA 8 ARALIK oturumu 23:37'de erişilemez (makine açık, python süreçleri var: kapı koşuyor olabilir, ÖLDÜRME).
- Roma: origin/roma-bagla-1208-b @cfa898f5a HENÜZ İNDİRİLMEZ: CC BY/BY-SA görsel atfı arayüzde yok; EMRELIC ekliyor.
- Sıra: Balkan -> 8 dil (Emre'nin doğrudan onayıyla) -> Roma. İhlal (denetle 1) geçirilmez.
- Yayın penceresi 9 Aralık öğleden sonra kapanır (KASA ölçümü).
- Yeni post-it dalları: postit-212 40aba0393, postit-213 a5d9bb759 (yerleşim: koşu inişine kadar bekler).

## 9 Aralık ~01:45 — KASA İÇİN güncel
- Roma KAPIYA HAZIR: origin/roma-bagla-1208-b @7022e4e57 (atıf gösterimi LAB'da doğrulandı 94f09d52c'de; sonraki fark yalnız "bulunamadı" altyazısı, tarayıcıda yeniden bakılmadı). paketle/damga koşmadı; EMRELIC'te denetle 1 (3b + Değişmez 8 ölçülemedi): kapıda ihlal çıkarsa GEÇİRME.
- Sıra: Balkan umit-balkan-duzeltme-1208 @10a461e67 -> 8 dil umit-dil-ac-1208 @01326e0b4 (Emre'nin doğrudan onayı) -> Roma.
- KASA'daki #175 (62d928) ve #186 (96355b) post-it'leri HAVVA'ya devredilecek (Emre emri); KASA'da post-it oturumu açılmaz.

## DEVAM NOTU (9 Aralık 02:52, MACAIR 8.75; bağlam %77) — sıkıştırma/yeni oturum buradan sürer
- Emre'nin gece yetkisi: "sabaha kadar ... kararları sen ver ... 30 dakikada bir kendine soru sor". Silme yok; hassas tarih metni onaysız yayınlanmaz; peer'e onay aklatılmaz.
- Takip: scratchpad bekle30.sh arka planda (dolgu, takas, main) + get_usage; %96'da herkese DUR.
- Durum: main 55d3e97ce (Balkan indi). 8 dil kapısı KASA'da bellek yüzünden kesildi, KASA Emre'den "yeniden başlat" bekliyor. Sonra guven-paketi-1209 @b410480e1 (Roma içinde). Pencere ~15:00.
- Dolgu 02:50 dilim 155/236; bitince çıkış kodu zaman.txt; 0 ise KOSU-YAYIN.md inişi (kosu-inis-1206 worktree'sine önce bak).
- UMIT künye kaynak (en çok 9 parti) sürüyor; LAB çelişki listesini bağımsız doğruluyor; EMRELIC bekliyor; HAVVA oturumu requires_action (Emre ekranına bakmalı).
- Sabah Emre'ye: KASA onayı · HAVVA ekranı · #175/#186/#193 sahipsiz bırak · tam ekran penceresi · hassas madde 6 sorusu (lab-hassas-madde-1209) · LAB/UMIT sonuçlarının veriye işlenmesi.


## DOLGU BİTTİ — 9 Aralık 12:44 (MACAIR 8.75)
- Dolgu 236/236 tamam, çıkış kodu 6: ÇAKIŞMA (dolgu x dolgu, kabul 0) 31 çift / 7915 km2; duvar aşımı 0; yalıtılan hata 0.
- Kural gereği İNİŞ YAPILMADI (çıkış 6). dolgu.js üretildi: ~/atlas-kosu-mac.noindex/agac/data/dolgu.js (153 MB, 169348 kayıt).
- Sıradaki: 31 çakışma çiftini ölç (hangi devletler/kesitler) ve nedenini bul; düzeltme motor işi, ayrı oturum + Emre kararı.
- origin/main hâlâ 55d3e97ce; KASA kapısı (dil-ac -> kunye-duzeltme-1209 @e12c6ad25) 12:25'te sürüyordu.


## DEVAM NOTU — 9 Aralık 16:25 (MACAIR 8.75)
- Emre emri: gece 23:00'e kadar haftalık payı (şu an %81, sıfırlanma Çarşamba 21:00Z) yak; saatte en çok %3; 22:30'da hepsine commit+push+DUR.
- Kampanyalar: Rusya + İngiltere = EMRELIC (6 ajan), Almanya = UMIT (≤2 ajan 19:00'a dek, sonra 6), Fransa + İran = HAVVA (19:00'dan sonra tam hız). Plan: GENEL.md "ÜLKE KAMPANYALARI". Kaynak okunmadan madde yazılmaz.
- Mac tarayıcısı (Claude_Browser) 403'lü siteleri açabiliyor (Britannica, LeMO, Bundesarchiv, GHDI, HLS, NDB): makinelerin URL listelerini oradan getir.
- KASA: Roma kapısı iki kez bellekten düştü; Emre "Evet, kapat ve başlat" dedi (16:10); KASA eski claude süreçlerini kapatıp Roma -> güven paketi -> 8 dil kapılarını başlatacak. main hâlâ 55d3e97ce. Sonra İngiltere künye uygulaması (EMRELIC'e söz verildi, main inince haber).
- Mac dolgusu bitti, çıkış 6 (31 çakışma, 7915 km2): iniş YOK; dolgu.js ~/atlas-kosu-mac.noindex/agac/data/. Çakışma ölçümü ayrı iş.
- Sabah Emre'ye: HAVVA'da /postit 206 (19:00 sonrası), #132 sahibi başka makinede, UMIT GitHub jetonu 401, worktree silme onayları, künye bölme soruları (almanya, iran), Antik İran konvansiyonu, Commonwealth ayrı künye kararı (MACAIR kararı).
