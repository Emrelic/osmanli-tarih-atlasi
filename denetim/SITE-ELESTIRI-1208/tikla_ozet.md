# Tıklama denetimi — düğme / menü / ayar envanteri

Üretim: `node arac/site_tikla.mjs` (2026-12-08T21:00Z, https://emrelic.github.io/osmanli-tarih-atlasi/). Gerçek fare olayı (CDP), her profilde temiz depolama.
Durum: ÇALIŞIYOR = tıklamadan sonra görünür durum değişti · ETKİSİZ = 1,5 sn içinde gözlenen değişim yok (ayarlar çoğu zaman bir sonraki uçuşta etkilidir; bozuk demek değildir) · HATA = istisna ya da console.error · DENENMEDİ = yan etkili (giriş, forum, sayfayı yeniden yükleyen görünüm seçimi) · ÖRNEKLENMEDİ = aynı aileden 2 öğe denendi.

## masaustu — envanter 5386 öğe

Sayım: GÖRÜNMEZ 128 · ÖRNEKLENMEDİ 54 · ÇALIŞIYOR 51 · ETKİSİZ 23 · DENENMEDİ 9 · YOK 9 · KAPATMA 7 · HATA 1 · SAYFAYI 1

| durum | öğe | boyut | açan | değişen | olay |
|---|---|---|---|---|---|
| ÇALIŞIYOR | #btn-yakin-arti Yakınlaş | 26x24 |  | metin,acik |  |
| ÇALIŞIYOR | #btn-yakin-arti[ipucu=Yakınlaş] + | 26x24 | #btn-yakin-arti | odak |  |
| ETKİSİZ | on | 13x13 | #btn-yakin-arti |  |  |
| ÇALIŞIYOR | Geç | 96x50 | #btn-yakin-arti | metin,acik |  |
| ÇALIŞIYOR | ◀ Geri | 65x29 | #btn-tanitim | odak |  |
| ÇALIŞIYOR | İleri ▶ | 66x29 | #btn-tanitim | metin,odak |  |
| ÇALIŞIYOR | #btn-yakin-eksi Uzaklaş | 26x24 |  | metin,h,odak |  |
| DENENMEDİ | #btn-menu Araç düğmelerini göster/gizle | 86x25 |  |  |  |
| ÇALIŞIYOR | #btn-beta KRONOATLAS · Beta sürümü | 40x18 |  | metin,acik,odak |  |
| ÇALIŞIYOR | #btn-yakin-eksi[ipucu=Uzaklaş] − | 26x24 | #btn-beta | metin,acik,odak |  |
| ÇALIŞIYOR | #btn-beta[ipucu=KRONOATLAS · Beta sürümü] BETA | 40x18 | #btn-beta | metin,acik,odak |  |
| ÇALIŞIYOR | Map marker | 218x14 | #btn-beta | metin,acik,odak |  |
| ÇALIŞIYOR | [devletId=karaman] Map marker | 176x19 | #btn-beta | odak |  |
| ÇALIŞIYOR | [devletId=eflak] Map marker | 175x19 | #btn-beta | metin,h |  |
| DENENMEDİ | Hata bildir | 63x19 | #btn-beta |  |  |
| DENENMEDİ | iletisim.kronoatlas@gmail.com | 184x19 | #btn-beta |  |  |
| DENENMEDİ | #btn-hesap Giriş yap ya da üye ol | 99x21 |  |  |  |
| ÇALIŞIYOR | #btn-tanitim Bu site nasıl gezilir — tanıtım turu | 70x21 |  | metin,acik,odak |  |
| ÇALIŞIYOR | #btn-dizin Kişi, savaş ve antlaşma dizinleri | 70x24 |  | metin,acik |  |
| ÇALIŞIYOR | [s=kisiler] 👤 Kişiler | 77x29 | #btn-dizin | odak |  |
| ÇALIŞIYOR | [s=savaslar] ⚔ Savaşlar | 85x29 | #btn-dizin | metin |  |
| ÇALIŞIYOR | [s=antlasmalar] 📜 Antlaşmalar | 112x29 | #btn-dizin | metin |  |
| YOK | Ara | 701x31 | #btn-dizin |  |  |
| ÇALIŞIYOR | #btn-kaynakca Kaynakça indeksi: bütün kaynaklar ve hangi mad | 84x21 |  | metin,odak |  |
| DENENMEDİ | #btn-yuzyillar Bütün kronoloji maddeleri yüzyıllara göre, ok | 90x25 |  |  |  |
| ÇALIŞIYOR | [katman=kure] on | 13x13 |  | metin,sinif |  |
| ETKİSİZ | #altlik-sec Siyasî katmanların ALTINDA ne görünsün | 133x20 |  |  |  |
| ÇALIŞIYOR | [katman=yerlesim] on | 13x13 |  | metin,sinif |  |
| ETKİSİZ | on | 13x13 |  |  |  |
| ETKİSİZ | Hukukî: yalnız barış antlaşması/protokolle kararlaştırılmış | 83x20 |  |  |  |
| ETKİSİZ | #ayar-halka on | 13x13 |  |  |  |
| ÇALIŞIYOR | #btn-lejant Harita işaretleri (lejant) — göster / gizle | 129x25 |  | metin |  |
| ÇALIŞIYOR | #btn-zoom Otomatik yakınlaştırma: toprak büyüdükçe uzaklaş | 64x24 |  | h |  |
| HATA | #btn-tamekran Tam ekran (F11) | 100x27 |  |  | İSTİSNA TypeError: not granted |
| ÇALIŞIYOR | #bolge Bölgeye yakınlaş | 204x28 |  | h |  |
| DENENMEDİ | #btn-forum Kahvehane — tarih forumu | 63x21 |  |  |  |
| ETKİSİZ | #btn-iletisim Bize yazın: iletisim.kronoatlas@gmail.com | 62x21 |  |  |  |
| ETKİSİZ | #btn-atif Altlık, veri ve lisans atfı — göster / gizle | 97x24 |  |  |  |
| ÇALIŞIYOR | #btn-genel-ayar Görünüm, emojiler, dünya ve bölgesel olaylar | 59x21 |  | metin,acik |  |
| ÇALIŞIYOR | Lejantı gizle (yeniden açmak: ☰ Butonlar → 🗺 Harita işaretl | 20x20 | #btn-genel-ayar | metin,acik |  |
| DENENMEDİ | #gorunum-sec Otomatik Masaüstü görünümü Telefon görünümü | 140x20 | #btn-genel-ayar |  |  |
| ÇALIŞIYOR | #duygu-ac on | 13x13 | #btn-genel-ayar | metin,acik |  |
| DENENMEDİ | #dunya-ac on | 13x13 | #btn-genel-ayar |  |  |
| ÇALIŞIYOR | #dis-esik gösterme yalnız 5 4 ve üstü 3 ve üstü hepsi | 76x20 | #btn-genel-ayar | adres |  |
| SAYFAYI YENİLEDİ | #dunya-esik gösterme yalnız 5 (çağ açan) 4 ve üstü 3 ve üstü | 132x20 | #btn-genel-ayar |  |  |
| ÇALIŞIYOR | #btn-panel Panel genis — tikla, DARALSIN | 69x25 |  | metin,acik,odak |  |
| ÇALIŞIYOR | #btn-panel[ipucu=Panel genis — tikla, DARALSIN] ⇥ Daralt | 69x25 | #btn-panel | metin,odak |  |
| ÇALIŞIYOR | Dil | 74x25 |  | metin,acik,odak |  |
| ÇALIŞIYOR | [ipucu=Dil] Türkçe ▾ | 74x25 | Dil | metin,acik |  |
| DENENMEDİ | #btn-hesap-ust[kisa=1] Giriş yap ya da üye ol | 67x26 |  |  |  |
| ÇALIŞIYOR | Map marker | 95x20 |  | odak |  |
| ETKİSİZ | Map marker | 95x12 |  |  |  |
| YOK | Map marker | 79x13 |  |  |  |
| ÇALIŞIYOR | #zaman Çağ bölmeli ölçek — MÖ 12000–MÖ 3000 %6 · MÖ 3000–MÖ  | 894x5 |  | metin |  |
| ÇALIŞIYOR | #btn-geri Önceki olaya git | 32x27 |  | metin,h,odak |  |
| ÇALIŞIYOR | #btn-oynat Oynat / Duraklat | 32x27 |  | odak |  |
| ÇALIŞIYOR | #btn-ileri Sonraki olaya git | 32x27 |  | metin,odak |  |
| ÇALIŞIYOR | #akis-modu Akış tipi: doğrusal zaman veya olay olay | 104x27 |  | metin |  |
| ÇALIŞIYOR | #hiz Oynatma hızı (gün/saniye) | 124x27 | #btn-ucus-ayar[kip=u | metin |  |
| ETKİSİZ | #olay-hiz Her olayda bekleme süresi | 78x27 |  |  |  |
| ETKİSİZ | #tarihe-git-giris Örnek: 1453 · 29 Mayıs 1453 · 29.05.1453 · | 160x27 |  |  |  |
| ÇALIŞIYOR | #yer-ara-giris Bu günde haritada olan yeri ara | 160x27 |  | metin |  |
| ÇALIŞIYOR | #btn-ucus-ayar[kip=ucus] Uçuş ayarları — şimdiki kip: Uçuş | 120x27 |  | metin,acik,odak |  |
| ÇALIŞIYOR | #btn-geri[ipucu=Önceki olaya git] ⏮Önceki | 32x27 | #btn-ucus-ayar[kip=u | metin,acik,odak |  |
| ÇALIŞIYOR | #btn-oynat[ipucu=Oynat / Duraklat] ▶Oynat | 32x27 | #btn-ucus-ayar[kip=u | metin,odak |  |
| ÇALIŞIYOR | #btn-ileri[ipucu=Sonraki olaya git] Sonraki⏭ | 32x27 | #btn-ucus-ayar[kip=u | metin,acik,odak |  |
| ÇALIŞIYOR | #btn-ucus-ayar[kip=ucus][ipucu=Uçuş ayarları — şimdiki kip:  | 120x27 | #btn-ucus-ayar[kip=u | metin,acik,odak |  |
| ETKİSİZ | pasif | 20x13 | #btn-ucus-ayar[kip=u |  |  |
| ETKİSİZ | ani | 20x13 | #btn-ucus-ayar[kip=u |  |  |
| ÇALIŞIYOR | 🖥 ① Görüş alanı | 359x18 | #btn-ucus-ayar[kip=u | metin,odak |  |
| ETKİSİZ | #ayar-kamera-kip Otomatik varsayılan Benim tercihim | 136x20 | #btn-ucus-ayar[kip=u |  |  |
| ETKİSİZ | #ayar-kamera-kaydir 0 | 299x16 | #btn-ucus-ayar[kip=u |  |  |
| ETKİSİZ | #ayar-genislik-km 750 | 313x16 | #btn-ucus-ayar[kip=u |  |  |
| ETKİSİZ | #ayar-genislik-kip Sabit — hep yukarıdaki km Devletle birlik | 224x20 | #btn-ucus-ayar[kip=u |  |  |
| ETKİSİZ | #ayar-oto-odak Kapalı (önerilen) Açık — her değişimde yenide | 257x20 | #btn-ucus-ayar[kip=u |  |  |
| ÇALIŞIYOR | 📍 ② Yerleşim | 359x18 | #btn-ucus-ayar[kip=u | metin |  |
| ETKİSİZ | #ayar-yerlesim Ortala Kenardan girsin | 112x20 | #btn-ucus-ayar[kip=u |  |  |
| ETKİSİZ | #ayar-kenarpay 18 | 321x16 | #btn-ucus-ayar[kip=u |  |  |
| ETKİSİZ | #ayar-imparatorluk-pay 55 | 321x16 | #btn-ucus-ayar[kip=u |  |  |
| ETKİSİZ | #ayar-odak-zoom-ac on | 13x13 | #btn-ucus-ayar[kip=u |  |  |
| ÇALIŞIYOR | #devlet-secici-buton Kronoloji odağını ve ek devletleri seç  | 347x26 |  | metin,acik,odak |  |
| ÇALIŞIYOR | #devlet-secici-buton[ipucu=Kronoloji odağını ve ek devletler | 175x26 | #devlet-secici-buton | metin,acik,odak |  |
| ETKİSİZ | on | 13x13 | #devlet-secici-buton |  |  |
| ETKİSİZ | #devlet-secici-ara Devlet adına göre süzer · Enter: ilk eşle | 386x23 | #devlet-secici-buton |  |  |
| YOK | [ipucu=Bütün devletlerin kronolojilerini EK olarak katar; ek | 158x21 | #devlet-secici-buton |  |  |
| YOK | [ipucu=Listeyi seçtiğiniz devletlerle sınırlar — seçimi gözd | 161x21 | #devlet-secici-buton |  |  |
| YOK | [ipucu=ODAK yap: kronoloji kartı, harita vurgusu ve kamera b | 17x17 | #devlet-secici-buton |  |  |
| YOK | [ipucu=EK: bu devletin kronolojisi odakla birlikte akar (bir | 17x17 | #devlet-secici-buton |  |  |
| ÇALIŞIYOR | #sekme-liste 📜 Kronoloji | 259x30 |  | odak |  |
| ÇALIŞIYOR | #sekme-detay 📖 Detay | 258x30 |  | metin,odak |  |
| ÇALIŞIYOR | #kr-ara Kelimeleri boşlukla ayırın — HEPSİ geçen maddeler ka | 371x23 |  | adres |  |
| YOK | on | 13x13 |  |  |  |
| YOK | Evet, tam ekran | 129x30 |  |  |  |
| YOK | Hayır | 62x30 |  |  |  |

Görünür ve 24 px'ten küçük kenarlı düğme/girdi: 52 (örnek: Kapat (Esc) 12x20, on 13x13, #btn-beta 40x18, #btn-beta[ipucu=KRONOATLA 40x18, #btn-hesap 99x21, #btn-tanitim 70x21, #dizin-kapat 15x25, #btn-kaynakca 84x21)

## telefon — envanter 5264 öğe

Sayım: GÖRÜNMEZ 170 · ÖRNEKLENMEDİ 30 · ÇALIŞIYOR 24 · ETKİSİZ 13 · DENENMEDİ 6 · YOK 4 · KAPATMA 2 · HATA 1 · SAYFAYI 1

| durum | öğe | boyut | açan | değişen | olay |
|---|---|---|---|---|---|
| DENENMEDİ | #btn-menu Araç düğmelerini göster/gizle | 82x36 |  |  |  |
| DENENMEDİ | #btn-hesap Giriş yap ya da üye ol | 99x36 |  |  |  |
| ÇALIŞIYOR | #btn-tanitim Bu site nasıl gezilir — tanıtım turu | 70x36 |  | metin,acik,odak |  |
| ÇALIŞIYOR | #btn-dizin Kişi, savaş ve antlaşma dizinleri | 70x36 |  | metin,acik |  |
| ÇALIŞIYOR | [s=kisiler] 👤 Kişiler | 75x31 | #btn-dizin | odak |  |
| ÇALIŞIYOR | [s=savaslar] ⚔ Savaşlar | 83x31 | #btn-dizin | metin |  |
| ÇALIŞIYOR | [s=antlasmalar] 📜 Antlaşmalar | 110x31 | #btn-dizin | metin |  |
| YOK | Ara | 323x31 | #btn-dizin |  |  |
| ÇALIŞIYOR | #btn-kaynakca Kaynakça indeksi: bütün kaynaklar ve hangi mad | 84x36 |  | metin,odak |  |
| DENENMEDİ | #btn-yuzyillar Bütün kronoloji maddeleri yüzyıllara göre, ok | 90x25 |  |  |  |
| ÇALIŞIYOR | [katman=kure] on | 13x13 |  | metin,sinif |  |
| ETKİSİZ | #altlik-sec Siyasî katmanların ALTINDA ne görünsün | 133x36 |  |  |  |
| ÇALIŞIYOR | [katman=yerlesim] on | 13x13 |  | metin,sinif |  |
| ETKİSİZ | on | 13x13 |  |  |  |
| ETKİSİZ | Hukukî: yalnız barış antlaşması/protokolle kararlaştırılmış | 83x36 |  |  |  |
| ETKİSİZ | #ayar-halka on | 13x13 |  |  |  |
| ÇALIŞIYOR | #btn-lejant Harita işaretleri (lejant) — göster / gizle | 129x36 |  | metin |  |
| ÇALIŞIYOR | #btn-zoom Otomatik yakınlaştırma: toprak büyüdükçe uzaklaş | 64x36 |  | h |  |
| HATA | #btn-tamekran Tam ekran (F11) | 100x36 |  |  | İSTİSNA TypeError: not granted |
| ÇALIŞIYOR | #bolge Bölgeye yakınlaş | 204x36 |  | h |  |
| ETKİSİZ | #akis-modu Akış tipi: doğrusal zaman veya olay olay | 108x36 |  |  |  |
| ETKİSİZ | #olay-hiz Her olayda bekleme süresi | 82x36 |  |  |  |
| DENENMEDİ | #btn-forum Kahvehane — tarih forumu | 63x36 |  |  |  |
| ETKİSİZ | #btn-iletisim Bize yazın: iletisim.kronoatlas@gmail.com | 62x36 |  |  |  |
| ETKİSİZ | #btn-atif Altlık, veri ve lisans atfı — göster / gizle | 97x36 |  |  |  |
| ÇALIŞIYOR | #btn-genel-ayar Görünüm, emojiler, dünya ve bölgesel olaylar | 59x36 |  | metin,acik |  |
| ÇALIŞIYOR | Lejantı gizle (yeniden açmak: ☰ Butonlar → 🗺 Harita işaretl | 20x20 | #btn-genel-ayar | metin,acik |  |
| DENENMEDİ | #gorunum-sec Otomatik Masaüstü görünümü Telefon görünümü | 140x20 | #btn-genel-ayar |  |  |
| ÇALIŞIYOR | #duygu-ac on | 13x13 | #btn-genel-ayar | metin,acik |  |
| DENENMEDİ | #dunya-ac on | 13x13 | #btn-genel-ayar |  |  |
| ÇALIŞIYOR | #dis-esik gösterme yalnız 5 4 ve üstü 3 ve üstü hepsi | 76x20 | #btn-genel-ayar | metin,adres |  |
| SAYFAYI YENİLEDİ | #dunya-esik gösterme yalnız 5 (çağ açan) 4 ve üstü 3 ve üstü | 132x20 | #btn-genel-ayar |  |  |
| ÇALIŞIYOR | #btn-panel Kronolojiyi gizle (haritayı büyüt) | 78x36 |  | odak |  |
| ÇALIŞIYOR | Dil | 66x36 |  | metin,acik,odak |  |
| ÇALIŞIYOR | #btn-panel[ipucu=Kronolojiyi gizle (haritayı büyüt)] ▾ Krono | 78x36 | Dil | metin,acik,odak |  |
| ÇALIŞIYOR | [ipucu=Dil] Türkçe ▾ | 66x36 | Dil | metin,acik,odak |  |
| ÇALIŞIYOR | [kod=tr] Türkçe | 166x40 | Dil | metin,acik,odak |  |
| ÇALIŞIYOR | Map marker | 95x20 |  | odak |  |
| ETKİSİZ | Map marker | 95x12 |  |  |  |
| YOK | [devletId=karaman] Map marker | 176x19 |  |  |  |
| YOK | [devletId=candar] Map marker | 147x17 |  |  |  |
| YOK | Map marker | 89x13 |  |  |  |
| ÇALIŞIYOR | #btn-geri Önceki olaya git | 34x36 |  | odak |  |
| ETKİSİZ | #btn-oynat Oynat / Duraklat | 34x36 |  |  |  |
| ETKİSİZ | #btn-ileri Sonraki olaya git | 34x36 |  |  |  |
| ÇALIŞIYOR | #yer-ara-giris Bu günde haritada olan yeri ara | 136x36 |  | metin |  |
| ETKİSİZ | #btn-ucus-ayar[kip=ucus] Uçuş ayarları — şimdiki kip: Uçuş | 105x36 |  |  |  |
| ÇALIŞIYOR | #kr-ara Kelimeleri boşlukla ayırın — HEPSİ geçen maddeler ka | 128x30 |  | metin,adres |  |
| ETKİSİZ | on | 13x13 |  |  |  |

Görünür ve 24 px'ten küçük kenarlı düğme/girdi: 18 (örnek: #dizin-kapat 15x25, [katman=kure] 13x13, [katman=yerlesim] 13x13, [katman=siyasi] 13x13, [katman=yumusak] 13x13, on 13x13, [katman=harekat] 13x13, [katman=yollar] 13x13)

