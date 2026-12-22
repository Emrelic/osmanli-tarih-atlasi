# Olay-harita uyum denetimi — FRANSA grubu UYUMSUZ satırların incelemesi (22 Aralık 2026)

Girdi: `denetim/OLAY-HARITA-UYUM-2212/fransa.tsv` (44 UYUMSUZ). Yöntem: kronoloji maddesi (b, t, taraflar, tür) + `data/yerlesimler*.js` `s:`/`isg:` zincirleri. Harita (`devletler_harita.js`) okunmadı; "gövde" ölçümü araç çıktısından. Veriye yazılmadı.

## Sınıf sayıları

| Sınıf | Adet | Anlam |
|---|---|---|
| A ölçüt-alarmı | 32 | madde doğru; araç ters taraf varsayımı / yer eşlemesi (odak yer yanlış çözüldü) / sınır-antlaşma özeti / sahibi aynı kalan yerleşim |
| B madde-günü-yanlış | 2 | madde günü zincirle ±30 günü aşıyor |
| C harita-hatası-muhtemel | 5 | olay gerçek, zincirde kırılma/yerleşim yok |
| D motor-petek yan etkisi | 4 | zincirde kırılma var, gövde değişmemiş (küçük/enklav/isg) |
| E ölçülemedi | 1 | |

Genel gözlem: "yön ters/alan<50" kararlarının çoğu `tur: toprak-kayip` etiketli maddede devletin (örn. Fransa) KAZANDIĞI alanı görmekten doğar (madde bir tarafın kaybını anlatır, araç ilk devleti kayıp sanar). Araç düzeltmesi önerisi: yönü `taraflar` sırasına değil, devletin zincirdeki gerçek alan değişimine göre iki yönlü kabul et.

## Satır başına

| anahtar | gün | devlet | sınıf | gerekçe | öneri |
|---|---|---|---|---|---|
| OLAYLAR_EK16[16] | 1797-10-17 | habsburg | A | Campo Formio özeti; Habsburg -12772 km² aynı gün değişti, ama araç fransa-cumhuriyet'in Split'e 310 km uzak değişimini seçti (yer eşlemesi) | araç: yakınlığı tüm taraflara bak |
| KRONOLOJI_SINIR_AVRUPA_BATI[3] | 1482-12-23 | fransa | A | Arras Antlaşması = mirasın paylaşımı özeti; Arras zinciri 1477-01-01'den fransa, 1493'te almanya (1482'de kırılma yok). 1477 ile 1482 arasındaki fark ayrıca kontrol edilebilir | toprak:false ya da özet olarak bırak; zincir 1477/1482 tutarlılığı ayrı borç |
| KRONOLOJI_SINIR_AVRUPA_BATI[7] | 1532-01-01 | fransa | B | Bretanya Birleşme Fermanı yıl hassasiyetiyle 01-01; Rennes/Nantes zincirinde kırılma 1532-08-13 (224 gün kayma) | madde t'sini zincirdeki gün olan 1532-08-13'e çek (kaynağı doğrula) ya da zincir günü maddeyle hizala; Değişmez 2 ile birlikte |
| KRONOLOJI_SINIR_AVRUPA_BATI[11] | 1598-05-02 | fransa | E | Vervins: yer adı "İspanya" (ülke adı) çözülemiyor; geri verilen kaleler için yerlesimler'de Doullens/Ardres bulunamadı, Calais zinciri bu pencerede incelenmedi | yer_kon/odak_yer (Doullens, Ardres, Calais...) ekle; zincir ayrıca bak |
| KRONOLOJI_SINIR_AVRUPA_BATI[12] | 1601-01-17 | fransa | C | Lyon Antlaşması: Bresse/Bugey/Gex; yerlesimler'de Bourg-en-Bresse, Belley, Gex bulunamadı; Lyon zinciri 1312'den fransa (kırılma yok). Ölçülen -16 gün kayma başka olay | yerlesimler'e Bourg-en-Bresse/Belley/Gex ekle (mükerrer taraması), savoya → fransa 1601-01-17 |
| KRONOLOJI_SINIR_AVRUPA_BATI[19] | 1760-03-24 | sardinya-piyemonte | A | Torino 1760 sınır düzenlemesi; Torino zinciri 1720-1798 sürekli, devir yok | toprak:false |
| KRONOLOJI_SINIR_AVRUPA_BATI[22] | 1795-10-01 | fransa-cumhuriyet | A | Avusturya Hollandası ilhakı; +47050 km² gün 0'da var, yalnız yer "Viyana" (611 km) çözümü yanlış | odak_yer Viyana yerine Brüksel/Anvers |
| KRONOLOJI_SINIR_AVRUPA_BATI[28] | 1810-11-12 | fransa-cumhuriyet | A | Valais ilhakı; +5956 km² gün 0'da var, yer "Paris" (349 km) çözümü yanlış | odak_yer Sion/Martigny |
| KRONOLOJI_SINIR_AVRUPA_BATI[36] | 1856-12-02 | fransa-cumhuriyet | A | Bayonne sınır çizimi, devir yok; Bayonne zinciri sürekli | toprak:false |
| KRONOLOJI_SINIR_AVRUPA_BATI[97] | 1747-05-16 | fransa | C | Hulst/Terneuzen işgali; iki yerleşimin `d:[]` zinciri yok (hollanda'ya emilir), `isg:` kaydı yok | `isg:[{f,t,d:fransa}]` ya da geçici işgal gösterim politikası kararı |
| KRONOLOJI_SINIR_AVRUPA_BATI[98] | 1749-01-28 | hollanda | C | aynı yerlerin boşaltılması; zincir yok. Ölçülen -4479 km² 27 gün kayık ve 497 km uzak, ilgisiz | [97] ile birlikte |
| KRONOLOJI_SINIR_AVRUPA_BATI[99] | 1794-10-23 | fransa-cumhuriyet | C | Terneuzen/Hulst işgali; zincir yok | [97] ile birlikte |
| KRONOLOJI_SINIR_AVRUPA_BATI[137] | 1813-12-01 | isvicre | A | Valais'in Fransa'dan ayrılması; Fransa -5977 km² (Valais) gün 0'da var; araç ters taraf varsayımı | araç yön düzeltmesi |
| KRONOLOJI_SINIR_AFRIKA[1] | 1922-07-20 | fransiz-kamerun-mandasi | A | madde kendisi "hat geometrisi değişmedi, yalnız hukukî statü" diyor; ölçülen değişim yer 631 km uzakta | toprak:false (idari) |
| KRONOLOJI_SINIR_AFRIKA[9] | 1916-02-18 | fransa-cumhuriyet | A | Kamerun paylaşımı: +183999 km² gün 0'da var; yer "Paris" (654 km) çözümü yanlış | odak_yer Duala/Yaunde |
| KRONOLOJI_SINIR_AFRIKA[10] | 1919-07-10 | fransa-cumhuriyet | A | Milner-Simon; +4761 km² (-12 gün) var; yer "Paris" yanlış | odak_yer Kamerun; gün kaymasını 1916 hat ile birlikte kontrol et |
| KRONOLOJI_SINIR_AFRIKA[15] | 1892-01-01 | fransa-cumhuriyet | A | Fransız-Liberya sözleşmesi (uygulanamadı); +20649 km² gün 0'da başka kaynaklı; yer "Paris" 3138 km yanlış | odak_yer Cavalla/Harper; toprak:false (sonradan uygulanamaz) |
| KRONOLOJI_SINIR_AFRIKA[22] | 1914-08-26 | alman-togo | D | Atakpamé'de `isg:` kaydı 1914-08-26..1919-06-28 var (sahiplik Alman Togo'da, işgal katmanı); gövde değişmez | tasarım gereği; araç `isg:`ı hesaba katmalı |
| KRONOLOJI_SINIR_AFRIKA[28] | 1911-07-19 | fransa-cumhuriyet | A | Selâ `isg:` 1911-07-19 var, sahiplik Fas'ta kalır (gövde değişmemesi doğru) | araç: isg beklenen değişmez |
| KRONOLOJI_SINIR_AFRIKA[29] | 1912-03-30 | fas-fransiz-himayesi | D | Rabat zincirinde 1912-03-30 fas → fas-fransiz-himayesi kırılması var; gövde değişmemiş (Rabat/Selâ küçük petek, devlet adı eşleşmesi: araç "fas") | araç: devlet kimliği fas↔fas-fransiz-himayesi eşle; Selâ zincirini doğrula |
| KRONOLOJI_SINIR_ASYA[61] | 1887-06-26 | qing-hanedani | A | Pekin Sözleşmesi sınır çizimi; Lạng Sơn vb. zincirinde sahip değişimi yok | toprak:false ya da yer-düzeyli sınır düzeltmesi |
| KRONOLOJI_SINIR_ASYA[76] | 1896-08-07 | qing-hanedani | A | 1895 ek sözleşme sınırı; Muang Sing zinciri 1707-1893 laos-kralliklari (sonrası Fransız); devir yok | toprak:false |
| KRONOLOJI_SINIR_NOKTA2[30] | 1607-07-18 | fransa | B | Foix zinciri 1607-01-01 (yıl hassasiyeti) fransa'ya geçiyor, madde 1607-07-18 (198 gün kayma); madde kaynağı franco.wiki/areq.net teyitsiz tipte | kaynağı akademik kaynakla teyit et; zincir f'sini madde gününe ya da maddeyi yıl düzeyine çek |
| KRONOLOJI_SINIR_HALEF_1923_2000[109] | 1950-05-02 | hindistan-cumhuriyeti | D | Çandernagor zinciri 1950-05-02 fransa-cumhuriyet → son var (enklav:true, küçük); alan farkı <50 km² | tasarım gereği; araç min-km2 enklavlarda düşürülsün |
| KRONOLOJI_SINIR_ONCE1281_GERIYE[13] | 1249-05-16 | fransa | A | Dimyat zinciri 1249-05-16 eyyubi→fransa var; madde türü toprak-kayip (Eyyubi bakışı), araç Fransa'yı kayıp sandı | araç yön düzeltmesi |
| KRONOLOJI_SINIR_ONCE1281_GERIYE[181] | 1270-01-01 | fransa | A | Poitiers: 1204-1270 fransa → 1270-1281 fransa, aynı devlet; "hâkimiyet başladı" yerleşim beyanı, toprak devri değil | toprak:false |
| KRONOLOJI_SINIR_ONCE1281_GERIYE[326] | 1331-01-01 | fransa | A | Laon: fransa → fransa (komün kaldırılması); devlet değişmez | toprak:false |
| KRONOLOJI_SINIR_ONCE1281_GERIYE[327] | 1173-01-01 | fransa | A | Senlis: fransa → fransa (komün fermanı); devlet değişmez | toprak:false |
| KRONOLOJI_SINIR_ORTA_MS0600[1] | 0796-01-01 | frank | A | Avar yağması, kalıcı devir değil (yıl hassasiyeti); tür toprak-kayip Frank için yanlış yönlü etiket | tür: isgal/askeri; toprak:false |
| KRONOLOJI_SINIR_KARAYIP_ADALAR[0] | 1627-01-01 | fransa | C | Saint Kitts Fransız sektörü; Basseterre kur 1713, zincir 1713'ten ingiltere; 1627 Fransız sektörü için yerleşim/zincir yok | Fransız sektör yerleşimi (Basse-Terre/Capesterre) ekle ya da emilme beyanı |
| KRONOLOJI_SINIR_BENELUX[20] | 1369-06-19 | burgonya | A | Lille zinciri 1369-06-19 fransa→burgonya var; burgonya +1402 km², tür toprak-kayip (Flandre bakışı) | araç yön düzeltmesi |
| KRONOLOJI_SINIR_BENELUX[38] | 1668-05-02 | fransa | A | Tournai: Fransa +3555 km², tür toprak-kayip (İspanya bakışı) | araç yön düzeltmesi |
| KRONOLOJI_SINIR_BENELUX[39] | 1673-07-01 | fransa | A | Maastricht: Fransa +676 km², ters taraf | araç yön düzeltmesi |
| KRONOLOJI_SINIR_BENELUX[41] | 1678-09-17 | fransa | A | Ypres: Fransa +15226 km², ters taraf | araç yön düzeltmesi |
| KRONOLOJI_SINIR_BENELUX[42] | 1684-06-07 | fransa | A | Lüksemburg: Fransa +7844 km², ters taraf | araç yön düzeltmesi |
| KRONOLOJI_SINIR_BENELUX[43] | 1691-04-10 | fransa | A | Mons: Fransa +4410 km², ters taraf | araç yön düzeltmesi |
| KRONOLOJI_SINIR_BENELUX[44] | 1692-06-30 | fransa | A | Namur: Fransa +1587 km², ters taraf | araç yön düzeltmesi |
| KRONOLOJI_SINIR_BENELUX[54] | 1814-02-02 | hollanda | A | Belçika'da Fransız yönetiminin sonu; Hollanda +27600 km², ters taraf | araç yön düzeltmesi |
| KRONOLOJI_SINIR_BENELUX[55] | 1814-05-04 | hollanda | A | Anvers teslimi; +3091 km², ters taraf | araç yön düzeltmesi |
| KRONOLOJI_SINIR_BENELUX[56] | 1814-05-30 | hollanda | A | Kuzey Brabant; +5444 km², ters taraf | araç yön düzeltmesi |
| KRONOLOJI_SINIR_BENELUX[57] | 1815-06-09 | prusya | A | Eupen/Malmedy Prusya'ya; Prusya +109646 km², ters taraf | araç yön düzeltmesi |
| OLAYLAR_2S1114D5[2] | 1956-03-02 | fas-krallik | D | Rabat zincirinde 1956-03-02 himaye→krallık kırılması var; alan farkı -1 km² (tek petek), araç fransa-cumhuriyet'e baktı | araç: fas-krallik'i seç; tasarım gereği |
| OLAYLAR_FRANSA_KONTROL_1027[52] | 1795-07-22 | ispanya | A | Santo Domingo zinciri 1795-07-22 ispanya→fransa-cumhuriyet var; İspanya -40588 km² (kayıp), ters taraf | araç yön düzeltmesi |
| OLAYLAR_NAPOLYON_ITALYA_1028[39] | 1809-05-17 | fransa-cumhuriyet | A | Roma zinciri 1809-05-17 papalik→fransa-cumhuriyet var; Fransa +19394 km², tür toprak-kayip papalık bakışı | araç yön düzeltmesi |

Not: sınıf B/C/D önerileri veriye yazılmadı; karar ve düzeltme veri sahibi oturumundadır. Kaynak okunmadı (atlas içi tutarlılık denetimi). Bakılmayanlar: Yaunde/Duala zincirleri (1916/1919/1922 satırlarında), Vervins kalelerinin zinciri.
