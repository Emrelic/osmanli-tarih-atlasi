# HAVVA raporu — 11 Aralık 2026 — C:\atlas koordinatörü ("HAVVA makine devri", ref 3431a2; HAVVA 11 ARALIK adını Emre verecek)

C:\eczane-rc'deki devir notundan devralındı. Ana klasör 11.12 15:20 sonrası origin/main'e eşitlendi.

## Biten
- İTİLDİ (Emre bu ekranda "her dalı it" dedi; main'e push yok), ls-remote ile doğrulandı. İkisinde de denetle/paketle KOŞMADI, KASA kapısında ölçülecek:
  - **kosova-1389-1211 @3e545df53** · data/olaylar.js 1 satır (m-008898).
  - **ingiltere-ek-b3-1211 @f7f562ac3** · data/ekokuma_ingiltere_imp.js; ingiltere-ek-b2-1209 @84bf53927'yi içerir. Dosya index.html'e bağlı değil.
- Yerel dal taraması: hiçbir uzak dalda olmayan commit yalnız kapi-ulke4-1209 ve kapi-ulke5-1209'da (2'şer, kapı denemesi; aynı başlıklı commit'ler main'de 82c8c42ef, 027477dd3; içerik karşılaştırılmadı).
- Eski motor klasörlerindeki commit'siz kod main ile ölçüldü (eklenen satırlardan main'deki aynı dosyada birebir bulunmayanlar; satır eşleşmesidir, işlev karşılaştırması değil):
  - atlas-w-bellek2 0/66 · atlas-w-kkb 3/219 · atlas-olcum-1128 45/710 · atlas-w-motor2 58/782: çoğu main'de.
  - **atlas-w-m3k 362/393 · atlas-w-motor3 421/960: önemli kısmı main'de YOK.** Silinirse kaybolur.
  - atlas-w-motor: yalnız izlenmeyen denetim dosyaları.

## Süren
- Süren atlas süreci, ajan: 0.

- İki dal KASA'nın ikinci partisinde (KASA'nın bildirdiği); parti bitene kadar bu dallara commit atılmaz.

## Yapılacak
- m-008898: Fırat 2021 ve Uğurlu 2011 `kaynak:` alanına eklenecek (sonraki Kosova düzeltmesiyle). js/app.js:9997 engel değil: detayAc hiçbir yerden çağrılmıyor; canlı kaynakça (kaynakcaGuncelle) serbest metni parçalayıp listeliyor. HAVVA'nın bu konudaki BORÇ bildirimi yanlıştı, geri çekildi.
- Post-it dağıtıcısı: Emre masaüstü uygulamasında C:\atlas oturumu açıp kuracak (bu oturumda start_session yok). Kuyruk 11 sahipsiz not: #214-#220 (1923), #221-#224 (2000). En çok 1 eşzamanlı. postit-187'ye dokunulmaz.
- Son sözü Emre'de olan sahipli notlar: #175, #186, #193, #206, #132. Sahip oturumların durumu ölçülmedi.
- roma-R3R4-teyit-1209 @013f5647d: KASA, EMRELIC'in roma-gun-uygula-1210 dalını bekliyor.
- Borç defterinde HAVVA satırları: C-HAVVA-1204a/e, 1205a/b/c/e, C-KASA-1204-2 (Sakız çatışması), D-HAVVA-1211-2. Bugün hâlâ geçerli olup olmadıkları tek tek ölçülmedi.

## Emre'den beklenen
- Dağıtıcı oturumunu masaüstünde açmak.
- 9-10 Aralık raporlarından taşınan, bugün yeniden ölçülmeyen: 14 kisi/hukumdar dosyası index.html'e bağlansın mı · #205 yöntemi (a/b) · #210/#212/#213 · Fransa/İran tarih çelişkilerinde hakem kararları (liste: f9aac591d HAVVA.md) · Cumhuriyet/Pehlevî künyesi bölünsün mü (öneri: hayır) · antik İran konvansiyonu · kütüphane erişimi.
- Eski worktree/ölçüm klasörlerini silme onayı (toplam 163 worktree). atlas-w-m3k ve atlas-w-motor3 silinecekler listesine KONMAMALI.

## Ölçülemeyen
- Token kullanımı (get_usage aracı bu oturumda yok).
- Eski oturumların yazışmaları okunmadı; tarama dal, worktree, rapor ve defter üzerinden.
