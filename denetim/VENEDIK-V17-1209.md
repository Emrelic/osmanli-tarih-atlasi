# VENEDIK V17 — yeni ek okuma kartları (9 Aralık 2026)

Dosya: `data/ekokuma_venedik_ek17.js` (`window.EKOKUMA_VENEDIK_EK17`, 9 kart; node+vm ile yüklendi).
Taban: `venedik-V14b-1209`. Dayanak yalnız Treccani sayfaları; hepsi WebFetch özetinden, bu yüzden
her kartın `ic_not`unda "AJAN OKUDU (WebFetch özeti; Mac teyidi bekliyor)" etiketi var.
Bütün kartlar `teyit:"teyitsiz"`, `yayin_adayi:false`. Siteye bağlı değil.

Mükerrer taraması: ekokuma-venedik-1125 (75 kart), data/ekokuma_venedik.js, kisi_venedik_ek.js. Getto, Rialto
köprüsü, Marco Polo, Salute, Interdetto, Kandiye zaten vardı (yazılmadı); aşağıdakiler yoktu.

| tür | başlık | kaynak URL (Treccani) | durum |
|---|---|---|---|
| magazin | Sensa: doge denizle "evlendi" | sposalizio-del-mare_(Enciclopedia-Italiana) | yazıldı, teyitsiz |
| sebep-sonuc | Camcılar neden Murano'ya sürüldü (1291/1292/1278 çelişkisi) | le-arti-cittadine_(Storia-di-Venezia); murano; industria-e-artigianato | yazıldı, çelişki |
| magazin | Yağlı Perşembe boğa avı (1162 anısı) | cerimonie-feste-lusso_(Storia-di-Venezia); carnevale_(Enciclopedia-Italiana) | yazıldı |
| kimdir | Elena Cornaro Piscopia | elena-lucrezia-corner_(Dizionario-Biografico) | yazıldı |
| magazin | Casanova'nın Piombi'den kaçışı (1756-11-01) | giacomo-casanova_(Dizionario-Biografico) | yazıldı |
| mimari | Fondaco dei Turchi kararı (1621-03-27) | gli-stranieri-e-la-citta_(Storia-di-Venezia) | yazıldı |
| magazin | Danimarka kralına Arsenal'de "anında silah" (1709) | cerimoniali_(altro) | yazıldı |
| mimari | Bucintoro 1722-1728, yıkım 1798 | bucintoro_(Enciclopedia-Italiana) | yazıldı |
| mimari | Arsenal 1437 galere standardı | l-arsenale-i-quattro-direttivi; l-arsenale-maestranze-... | yazıldı, başlık gözden geçirilmeli |

Tür dağılımı: 4 magazin, 1 kimdir, 1 sebep-sonuc, 3 mimari. Dosyada "olay"/"yer" türü yok: mevcut ekokuma
dosyalarında bu değerler geçmiyor (kullanılanlar antlasma/tartisma/savas-hikayesi/magazin/mimari/sebep-sonuc/kimdir).

## Yazılmayanlar (neden)
- Arsenal "bir günde gemi" (III. Henri, 1574): Treccani'de bulunamadı. Canal DBI maddesi yalnız galeayı ve şövalyeliği anar, Arsenal'i anmaz. Yalnız 1709 Danimarka ziyareti okundu.
- Arsenal kuruluş yılı (1104/1155), 1344 tekeli, 1459 ziyaretçi/1500 işçi: arama özetinde var, açılan sayfalarda BULUNAMADI (sayfaların yalnız ilk 100.000 karakteri okundu).
- Cervantes/İnebahtı, Lazzaro Mocenigo "Kör Kaptan" lakabı, Kutsal Birlik kanı, Murano camı'nın sanat/ihracat yönü: okunmadı, aranmadı.
- Carnevale'nin 1162 zaferinin kime karşı kazanıldığı (arama özeti "Aquileia patriği Ulrico" dedi): açılan sayfa alıntısında YOK, yazılmadı.
- Elena Cornaro'nun diplomanın alanı (felsefe) ve Padova katedrali: DBI alıntısında bu cümleler okunmadı, yazılmadı.
- Britannica, unipd.it, Vikipedi, turizm/blog sayfaları dayanak alınmadı.

## Mac teyit URL'leri (hepsi https://www.treccani.it/enciclopedia/ ...)
1. sposalizio-del-mare_(Enciclopedia-Italiana)/  (formül yazımı, Sensa cümlesi)
2. le-arti-cittadine_(Storia-di-Venezia)/ · murano/ · industria-e-artigianato_(Storia-di-Venezia)/ (1291/1292/1278; hakem gerek)
3. cerimonie-feste-lusso_(Storia-di-Venezia)/ · carnevale_(Enciclopedia-Italiana)/ (yazar adı, 1162)
4. elena-lucrezia-corner_(Dizionario-Biografico)/ (diploma alanı)
5. giacomo-casanova_(Dizionario-Biografico)/
6. gli-stranieri-e-la-citta_(Storia-di-Venezia)/ (Fondaco'nun fiilî açılışı)
7. cerimoniali_(altro)/ (yazar, 1709 Arsenal günü)
8. bucintoro_(Enciclopedia-Italiana)/
9. l-arsenale-i-quattro-direttivi_(Storia-di-Venezia)/ · l-arsenale-maestranze-e-organizzazione-del-lavoro_(Storia-di-Venezia)/ (1437 günü)

## Borç / çelişki
- ÇELİŞKİ adayı: Murano camcılarının taşınma yılı 1291 / 1292 / 1278 (üç Treccani metni).
- Alıntıların bir kısmı özet modelinden gelir; Mac teyidi olmadan `yayin_adayi` yapılmaz.
- Ad alanı yükleyici/paketleme/`_EKOKUMA_DOSYA_ADLARI` kaydı yapılmadı (Mac işi).
