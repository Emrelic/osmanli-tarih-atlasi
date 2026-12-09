# VENEDİK V19 — yeni ek okuma kartları (9 Aralık 2026)

Dosya: `data/ekokuma_venedik_ek19.js` (`window.EKOKUMA_VENEDIK_EK19`, 8 kart; node+vm ile yüklendi).
Taban: `venedik-V17b-1209`. Dayanak yalnız Treccani sayfaları, WebFetch özetinden; her `ic_not` "AJAN OKUDU
(WebFetch özeti; Mac teyidi bekliyor)" etiketli. Hepsi `teyit:"teyitsiz"`, `yayin_adayi:false`. Siteye bağlı değil.

Tür dağılımı: 4 tartisma, 3 sebep-sonuc, 1 magazin.

| tür | başlık | kaynak (treccani.it/enciclopedia/...) | durum |
|---|---|---|---|
| tartisma | Venedik Efsanesi gerçek mi kurgu mu | le-istituzioni-della-repubblica; scritti-storico-politici (SdV) | iki bakış; Romano/Crouzet-Pavan okunmadı |
| tartisma | Tarafsızlık efsanesi (Hale) | la-guerra-e-la-pace (SdV) | karşı bakış kaynağı okunmadı |
| tartisma | İnebahtı dönüm noktası mı | battaglia-di-lepanto (Diz. Storia) + battaglia-di-lepanto + lepanto_(EI) | Treccani içi çelişki, hakem yok |
| sebep-sonuc | Doria'nın sağ kanadı kopuşu | lepanto_(Enciclopedia-Italiana), Manfroni 1933 | tek kaynak |
| magazin | Venier–Barbarigo gerilimi | agostino-barbarigo_(Dizionario-Biografico), Stella 1964 | tek kaynak |
| sebep-sonuc | 1573 gizli ayrı barış | venezia-dal-rinascimento-all-eta-barocca (SdV); lepanto_(EI) | zayıf: yalnız başlıklar |
| sebep-sonuc | 20 Mayıs 1503 barışı | le-frontiere-navali (SdV, Gullino 1996) | şartlar birebir okundu |
| tartisma | İlk lazaret 1403 mü 1423 mü | peste_(EI 1935); medicina-e-sanita (SdV, Bonuzzi 1996) | çelişki, hakem yok |

## Atlanan mükerrerler
- Getto 1516 ve Rialto Köprüsü 1588-91: `ekokuma-venedik-1125` dev_venedik_01/02'de VAR (Ravid; Petrecca/Cozzi). Açılıp okundu ama yazılmadı.
- Carnevale/boğa avı/maskeler: ek17 `giovedi-grasso-boga-avi` zaten var.
- Preveze 1538, Kandiye 1669, Cambrai 1508, Rialto banco: dev_venedik_02/03/05'te var.

## Yazılmayanlar (neden)
- Cervantes/İnebahtı: Treccani sayfalarında aranan cümle bulunamadı/okunmadı.
- 1503 "ticaret anlaşması" ayrı olarak ve Gritti'nin payı: Gritti DBI sayfası açılmadı (arama özeti dayanak değildir). Kartta Gritti iddiası yok.
- "Antimito" (yabancı eleştiri): okunan aralıkta sözcük geçmedi; anlatılmadı.
- Aldo Manuzio DBI: sayfa içeriği gelmedi (yalnız site gezintisi); yazılmadı.
- Lepanto'da Venedik payı üzerine Cozzi gövdesi (6.2-6.5): sayfanın 100000-200000 ve 400000+ aralıkları okunmadı; 1573 kartı zayıf.
- Kutsal Birlik'te "kimin payı" için bağımsız ikinci/üçüncü akademik kaynak okunmadı.
- Vikipedi/blog/turizm sitesi/arama özeti dayanak alınmadı.

## Mac teyit URL'leri (hepsi https://www.treccani.it/enciclopedia/ ...)
1. le-istituzioni-della-repubblica_(Storia-di-Venezia)/ · scritti-storico-politici_(Storia-di-Venezia)/ (tam cümleler; "mistificazione/abile operazione")
2. la-guerra-e-la-pace_(Storia-di-Venezia)/
3. battaglia-di-lepanto_(Dizionario-di-Storia)/ · battaglia-di-lepanto/ · lepanto_(Enciclopedia-Italiana)/ (özne bağlamı; 1573 yılı)
4. agostino-barbarigo_res-257e6e5a-87e7-11dc-8e9d-0016357eee51_(Dizionario-Biografico)/
5. venezia-dal-rinascimento-all-eta-barocca_(Storia-di-Venezia)/ (bölüm 6.2-6.5 gövdesi)
6. le-frontiere-navali_(Storia-di-Venezia)/ ("La conclusione della guerra")
7. peste_(Enciclopedia-Italiana)/ · medicina-e-sanita_(Storia-di-Venezia)/ (28 Ağustos 1423 birebir cümle)

## Borç / çelişki
- ÇELİŞKİ adayları: Lepanto sonucu (Treccani içi, iki yön); lazaret 1403 ↔ 1423.
- Ad alanı yükleyici/paketleme kaydı yapılmadı (Mac işi).
