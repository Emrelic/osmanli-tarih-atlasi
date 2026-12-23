# CShapes 2.0 x atlas: Avrupa + SSCB/Rusya + Balkanlar (KASA, 23 Aralik 2026)

Kaynak: Schvitz vd., "Mapping the International System, 1886-2019: The CShapes 2.0 Dataset",
JCR 66(1), 2022. Veri ETH Zurich ICR resmi sayfasindan (https://icr.ethz.ch/data/cshapes/)
indirildi, repoya girmedi. Atlas: origin/main 1ec8ef30e, 8229 madde (olaylar* + kronoloji_sinir*),
6129 yerlesim. Veri DEGISMEDI. **Farklar ADAY'dir; yama icin ikinci akademik kaynak gerekir.**

Dosyalar: `KASA-olaylar.tsv` (olay satirlari) · `KASA-esleme.tsv` (GW -> atlas id) ·
`KASA-sayim.json` · `KASA-cshapes.py`
(`py -I denetim/SINIR-DUNYA-1223/KASA-cshapes.py <CShapes-2.0.csv>`).

## Sayilar
139 olay satiri (ulke basina bir satir: iki tarafli degisiklik iki kez sayilir).
Tip: sinir 75 · dogus 36 · statu 10 · yokolus 10 · yalniz baskent 8.

| Hukum | Satir |
|---|---|
| UYUMLU (8'i yalniz baskent) | 82 |
| GUN-FARK | 29 |
| MADDE-YOK | 14 |
| KIRILMA-YOK | 13 |
| ESLEME-BELIRSIZ | 1 |
| DEVLET-YOK | 0 |

SINIR-ORTAK 16 satir (11 UYUMLU · 2 MADDE-YOK · 2 GUN-FARK · 1 KIRILMA-YOK).
Kunye: dogus/yokolus olaylarinda 17 satirda id'nin f/t ucu CShapes gunuyle 30 gunden fazla ayrisiyor.

## Yontem ve sinirlari (hukumleri okurken)
- Degisen alan: ardisik CShapes poligonlarinin farki; o alandaki atlas yerlesimlerinde sahip
  (d:/v:/s:, isg: haric) gun-31 ile gun+31 arasinda degisiyorsa kirilma "EVET n/m".
  Tek yerlesimin degismesi de EVET sayilir: n/m dusukse satir ayrica incelenmeli.
- Madde eslemesi otomatik (taraflar, yer_id, baslik/yer metni); 14 (gw, gun) cifti elle
  incelendi (`inceleme_notu` sutunu). UYUMLU satirlarin basliklari tek tek dogrulanmadi.
- "(zayif)" = yalniz bir taraf ya da yer eslesiyor; MADDE-YOK sayildi. Gercekte dogru madde olabilir.
- GUN-FARK: ilgili madde 31-730 gun uzakta. MADDE-YOK: bu surede ilgili madde secilemedi.
  KIRILMA-YOK: madde ±30 gunde, alanda kirilma yok (`yakin_kirilma_fark` en yakin kirilma).
- Eslesme: elle aday listesi + yerlesim cogunlugu sinamasi (aday payi < 0.5 ise BELIRSIZ).

## En agir 20 sorun
A. Atlasta eksik gorunen (aday; madde eksikligi ±45 gunde ayrica arandi: ilk 6'sinda yok)
1. 1947-02-10 Paris Barisi (Macaristan -> Cekoslovakya, Bratislava koprubasi): madde yok, kirilma yok.
2. 1918-05-07 Bukres Antlasmasi (Dobruca): madde yok; 22 yerlesimde 2 yil icinde kirilma yok.
3. 1914-11-05 Britanya'nin Kibris'i ilhaki: madde yok; yerlesimler 'ingiltere' kaliyor,
   `kibris-ingiliz-kolonisi` kunyesi ayni gun basliyor.
4. 1914-04-17 Tuva uzerinde Rus himayesi (147 bin km2): madde yok, kirilma yok.
5. 1944-06-17 Izlanda Cumhuriyeti: madde yok (egemenlik 1918'den; dusuk oncelik).
6. 1920-10-28 Paris Besarabya Antlasmasi: madde yok; atlas fiili 1918'i kullaniyor (konvansiyon).
7. 1920-04-26 San Remo/manda paylasimi (838 bin km2): yalniz zayif madde; 200 yerlesimin 1'inde kirilma.
8. 1918-11-03 Avusturya'nin dogusu: CShapes poligonundaki yerlesimlerin yalniz %32-41'i
   `avusturya-cumhuriyet` (ESLEME-BELIRSIZ).
B. Gun/konvansiyon ayrismasi (CShapes hukuki gunu kodlar; atlas cogu kez fiili/ilan gunu)
9. 1991-12-26 Ukrayna (552 bin km2): atlas 08-24 (-124 gun); ayni kume: Ermenistan -94,
   Azerbaycan -69, Makedonya -73 (11-20).
10. 1991-09-06 Litvanya -544, Gurcistan -150 (ilan gunleri).
11. 1992-04-27 Yugoslavya'nin ardillari: Slovenya -307, Hirvatistan -307, Bosna -55.
12. 1940-06-02 uc Baltik devleti: atlas Agustos 1940 ilhak maddeleri (+62/+65 gun).
    CShapes gunu supheli, ikinci kaynakla sinanmali.
13. 1919-06-28 Versay: madde var; Alsace-Lorraine kirilmasi -219, Almanya-Polonya -183 gun.
14. 1919-09-10 Saint-Germain: madde var; alandaki kirilmalar -286/-311 gun (fiili isgal).
15. 1919-11-27 Neuilly: madde var; Bati Trakya kirilmalari +148/+177 gun.
16. 1921-12-06 Irlanda: atlas 1922-12-06 (+365; antlasma imzasi / kurulus).
17. 1913-08-10 Bukres (Sirbistan/Karadag): alanda ±30 gunde kirilma yok; atlas 30.05.1913
    Londra gununu kullaniyor (-72).
18. 1920-02-10 Kuzey Schleswig: atlas 1920-07-05 devri (+146).
19. 1905-08-26 Norvec/Isvec (221 bin km2 satiri): madde +61, kunye `norvec` f -80; alanda kirilma ±30 gunde yok.
20. 1938-09-01 Danzig'in sonu: atlas 1939-09-01 (+365). CShapes satiri yanlis gorunuyor
    (atlas maddesi Forster kanunu/ilhak); ikinci kaynakla teyit edilmeli.

## Yan bulgu (CShapes'ten bagimsiz)
- `s:` verisinde `d:"avusturya"` kullaniliyor; `data/devletler.js`te `id:"avusturya"` kunyesi
  bulunamadi (yalniz `harita:"avusturya"` / `habsburg`). CLAUDE.md "gercek id" kuraliyla sinanmali.
- Kunyesiz gorunen baska `s:` kimlikleri (adet `KASA-sayim.json`): sardinya, atinadukaligi, ceneviz,
  bulgaristan, sirbistan, yemen, hicaz, kaffa, sovalye, arnavutluk, vollayta, sidamo, sehzade kimlikleri.
  Uygulamanin bunlari baska yerden cozup cozmedigi olculmedi.

## Eslesme belirsizleri
Yalniz 305 Avusturya 1918-11-03. Malta ve Danzig poligonunda ornek yerlesim sinanamadi/az
(aday ada gore). Kibris adaylarina `ingiltere` eklendi (atlas yerlesimleri onu kullaniyor).

## CShapes'in sinirlari
- 1886-01-01'de baslar; oncesi ve o gunun ilk satirlari olay degildir.
- Dagitilan CSV/GeoJSON'da kod kitabinin andigi `status`/`ruledby` alanlari YOK: somurge,
  himaye, isgal ve bagimsizlik ayrimi veriden okunamiyor.
- Kod kitabina gore 10.000 km2 alti toprak degisimleri ve savas icinde geri donen isgaller kodlanmaz;
  hukuki (antlasma imzasi) gun esastir; gunu bilinmeyenlerde 1 Ocak / ayin 1'i varsayilani var.
- Ic ozerklikler ve mikro devletler (Andorra, San Marino, Liechtenstein vb.) bu dosyada yok;
  Osmanli'ya bagli ozerk yapilar ayri izlenmiyor.
- Veri 2019-12-31'e kadar uzaniyor; bu tarama 2000-12-31'de kesildi.

## Ek (23 Aralik 2026, ikinci tur): GUN-FARK siniflari ve duzeltmeler
Olcut: harita kirilma gunu = fiili egemenlik/denetim degisimi; ilan, referandum, tanima, yururluk ayri madde.
`KASA-olaylar.tsv` yeni sutunlar: `gunfark_sinif`, `gunfark_not`. `KASA-cshapes.py` yeniden kosarsa bu sutunlar SILINIR.

| Sinif (29 GUN-FARK) | Satir |
|---|---|
| ILAN-RESMI | 16 |
| GERCEK-FARK | 0 |
| SINIFLANAMADI | 13 |

Ek olarak Ukrayna satiri (KIRILMA-YOK, kunye -124 g) ILAN-RESMI. Siniflama atlas maddelerinin `kaynak`
alanindaki kayda dayanir; o kaynaklar bu turda yeniden okunmadi. Agir 5 oneri: `KASA-agir5-oneri.md`.

### Duzeltmeler (yukaridaki liste icin)
- `KASA-cshapes.py` yalniz `olaylar*` + `kronoloji_sinir*` tarar; diger `KRONOLOJI_*` ve `devletler.js`
  kunye kronolojisi DISARIDA. "MADDE-YOK" bu yuzden yaniltici: Kibris (m-017013), Bukres 1918 (m-017310),
  Izlanda 1944 (m-029740), Paris 1947 (m-029931) VAR. Kalan MADDE-YOK satirlari bu gozle yeniden taranmadi.
- Madde 1: 8.019 km2'lik CShapes satiri Bratislava koprubasi degil, guney Slovakya'nin tamami (atlas fiili
  04.04.1945'te cevirmis). Koprubasinin uc koyu CShapes esiginin (10.000 km2) altinda, ayri bir kucuk konu.

## v2 tarama (23 Aralik 2026): butun madde kaynaklari

`KASA-cshapes.py` artik kimligi "m-" ile baslayan her nesneyi tarar (butun `data/*.js`, `paket_*` haric; devletler.js
kunye kronolojisi dahil): 34480 madde (eski tarama 8229). Eski sutunlar degismedi; yeni sutunlar: `hukum_v2`,
`madde_id_v2`, `madde_gun_v2`, `gun_fark_v2`, `madde_kaynak_dosya`, `sinyal_v2`, `madde_baslik_v2`,
`aday_ayni_gun_v2`. v2 olcutu: +-30 gun + satirin devleti ya da degisen yer adi (karsi taraf tek basina yalniz
ayni gunun toprak/antlasma maddesinde). +-30 gunde yoksa 730 gun icinde guclu aday (`sinyal_v2` = uzak).

| Hukum | eski | v2 |
|---|---|---|
| UYUMLU | 82 | 89 |
| GUN-FARK | 29 | 8 |
| MADDE-YOK | 14 | 1 |
| KIRILMA-YOK | 13 | 40 |
| ESLEME-BELIRSIZ | 1 | 1 |

Gecisler: MADDE-YOK > KIRILMA-YOK 10, > GUN-FARK 3, > UYUMLU 1. GUN-FARK > KIRILMA-YOK 17, > UYUMLU 6,
> MADDE-YOK 1, ayni 5. KIRILMA-YOK 13 ayni. Kalan tek v2 MADDE-YOK: 341-1913-08-10 (Karadag, Bukres).
Sinama (m-017310, m-017013, m-029740, m-029931): dordu de secildi.

Sinir: eslesme otomatiktir, basliklar tek tek dogrulanmadi. `sinyal_v2` yalniz "devlet" olan satirlar zayiftir
(ornek: 344-1992-04-27 Herzeg-Bosna maddesi, 640-1913-01-01 Harar temsilciligi maddesi); hukum
`madde_baslik_v2` ve `aday_ayni_gun_v2` ile sinanmali. v2'deki KIRILMA-YOK artisi, ilan/antlasma maddesi
bulunup o gunlerde alanda kirilma olmamasindandir (fiili gun konvansiyonu); tek basina hata sayilmaz.
