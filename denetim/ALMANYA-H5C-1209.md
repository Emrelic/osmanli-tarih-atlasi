# ALMANYA H5c — Prag maddelerinin başlık düzeltmesi (9 Aralık 2026)

Taban: `almanya-H5b-1209`. Yazılan: yalnız `data/devletler.js`. MJP (https://mjp.univ-perp.fr/traites/1866prague.htm) bu oturumda YENİDEN AÇILDI/OKUNDU: md.IV Konfederasyon'un feshini ve Avusturya'sız yeni düzeni tanır, Main kuzeyi birliği; md.7 komisyon Francfort'ta. Hanovre ve Nassau metinde geçmez; Hesse yalnız girişte "Hesse Rhénane" (Hessen-Darmstadt, Kassel değil).

| kimlik | blok | eski başlık | yeni başlık |
|---|---|---|---|
| m-027860 | alman-konfederasyonu/Frankfurt | Prag Barışı: Avusturya Alman Konfederasyonu'nun dağılmasını ve Prusya'nın Hannover, Hessen-Kassel, Nassau, Frankfurt ilhaklarını kabul etti. | Prag Barışı (md.IV): ... Konfederasyon'un feshini tanıdı ve Almanya'nın Avusturya'sız yeni düzenine rıza gösterdi; antlaşma Hannover, Hessen-Kassel, Nassau ve Frankfurt'u adla anmaz. |
| m-027859 | nassau | Prag Barışı: Avusturya Nassau'nun Prusya'ya katılmasını kabul etti | Prag Barışı (md.IV): ... feshini tanıdı ... rıza gösterdi; antlaşma Nassau'yu adla anmaz. |
| m-027858 | frankfurt-serbest-sehri | Prag Barışı: Avusturya Frankfurt'un Prusya'ya ilhakını kabul etti | Prag Barışı (md.IV): ... antlaşma Frankfurt'un ilhakını adla anmaz (Frankfurt yalnız md.7'de komisyon yeri). |
| m-027861 | hannover | (H5b'de düzeltilmişti) | değişmedi; yalnız kaynak alanında Britannica/Vikipedi "önceki kaynak, tek dayanak olamaz" işaretlendi + MJP eklendi |

Her üçüne ic_not (eski başlık + MJP alıntısı, "silinmedi, başlık düzeltildi") ve kaynak alanına MJP eklendi; eski kaynaklar silinmedi, "önceki kaynak" diye işaretlendi. m-027859/858'de gerçek ilhak olayları ayrı maddelerde (m-027869 Nassau 1866-10-03; Frankfurt H5: 10-03/10-08, hakem bekliyor) olduğundan başlık yalnız Prag gerekçesinden arındırıldı. `t`, `tur`, `kimlik`, devlet alanı değişmedi; silme yok. Not: m-027861 ic_not'undaki "aynı yanlış olgu diğer üçünde de var; kapsam dışı" cümlesi artık bayat (borç: sonraki dokunuşta kısaltılsın).

## Çeviri ölçümü (dosyalara dokunulmadı)
- Kimlik (m-027858/59/60/61) `data/ceviri_*.js` içinde: **0 dosya**. 1866-08-23 için yalnız `OLAYLAR_AVMAC_FINAL_1029:1866-08-23:0` (29 dosya; başka madde).
- Anahtar biçimi `<dizi>:<t>:<sıra>` (tarihli, başlıklı değil); kayıt değeri [metin, FNV-1a(Türkçe)] — başlık değişirse kayıt bayat olur, anahtar değişmez. `ceviri_cikar.js` yalnız `OLAYLAR*` ve `KRONOLOJI_COK_ARABISTAN2` dizilerini çıkarır; devletler.js gömülü kronolojisi çıkarılmaz. Bu 4 madde için etkilenen çeviri: **0**.

## Yanlış gerekçe taraması (DEĞİŞTİRİLMEDİ) — nassau, frankfurt-serbest-sehri, hannover, hessen-landgrafligi (kurhessen/hessen-kassel künyesi yok)
- **1 adet:** künye `nassau`, alan `ozet`: «Avusturya yanlısı olduğu için 1866'da Prusya'ya katıldı (Prag Barışı 23 Ağustos, resmî devralma 3 Ekim 1866).» — Prag'ı katılışın gerekçesi/aracı gibi gösteriyor (md.IV Nassau'yu anmaz); öneri: "Prag Barışı"nı parantezden çıkar.
- hannover, frankfurt-serbest-sehri, hessen-landgrafligi: ozet/ic_not/kaynak içinde "Prag ... ilhak/kabul" cümlesi yok (kalan isabetler yalnız bu işte düzeltilen maddelerin kendisi).

Doğrulama: node+vm ile devletler.js yüklendi, uzunluk 2315 (değişmedi). denetle/paketle koşulmadı.
