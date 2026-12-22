# Olay-harita uyum incelemesi: Osmanlı/Selçuklu/beylikler, parti 2 (22 Aralık 2026)

Girdi: `inc-osm-2.tsv`, 130 UYUMSUZ satır. Yöntem: madde kaydı + data/yerlesimler*.js `s:`/`isg:` zincirleri (betikle, harita okunmadı). Veriye yazılmadı. Zincir sınırı = ±60 gün içinde dönem başı/sonu.

## Sınıf sayıları
- A ÖLÇÜT-ALARMI: 62
- B MADDE-GÜNÜ-YANLIŞ: 2
- C HARİTA-HATASI-MUHTEMEL: 32
- D MOTOR-PETEK-YAN-ETKİSİ: 32
- E ÖLÇÜLEMEDİ: 2

Genel notlar:
1. Osmanlı yerleşimlerinde sahip, `s:` yoksa `kd:/m:` ile örtük (Osmanlı); bu yüzden Osmanlı kaybı/kazancı olaylarında yerleşim `s:`/`isg:` kaydı yoksa kırılma yoktur: C satırlarının çoğu stub yerleşim (Muş, Mekke, Medine, İzmir, Batum, Annaba, Bicâye, Tobruk, Bingazi, Lofça).
2. A satırlarının çoğu taraf eşlemesi: olay Osmanlı dışı devletin (Cezayir Ocağı, Konstantin Beyliği, Memlük, çelebi devletleri, Mehdî vb.) topraklarıdır; zincir doğru, `taraflar: ["osmanli"]` ya da araç eşlemesi yanlış.
3. D satırlarında zincir olay gününde kırılıyor (Özi, Hotin, Bender, İsmail, Rodos, Onikiada, Yanya vb.); küçük petek Osmanlı gövdesini eşik üstüne taşımıyor.
4. C kararları "muhtemel": Tebriz/Nasuh, Suriye 1833/1840, Yanova yalnız zincir okunarak; kaynakla doğrulanmadı.

## B listesi
anahtar kimlik | gün | devlet | sınıf | gerekçe | öneri
- OLAYLAR_EK4[18] m-014861 | 1820-11-01 | osmanli | B | Dongola zinciri funj..1821-01-04; madde 1820-11-01 (64 gün fark, ±30 aşıyor); 1821-1885 arası sahip boş | Dongola kırılmasını kaynakla doğrula: madde ya da zincir günü; 1821-1885 misir-kavalali ekle
- OLAYLAR_EK5[365] m-017283 | 1918-03-03 | osmanli | B | Kars zinciri 1918-04-25, Ardahan 1918-04-03; madde 1918-03-03 (hukukî model) 31-52 gün | Kars/Ardahan/Batum günü için hukukî/fiilî model (Emre kararı #12) ile madde ya da zinciri hizala

## C listesi
anahtar kimlik | gün | devlet | sınıf | gerekçe | öneri
- OLAYLAR[41] m-012744 | 1672-10-18 | osmanli | C | Bucaş: Podolya/Kamaniçe Osmanlı kazanımı; Bucaş ve Kamaniçe yerleşimlerinde s:/kd: yok (stub), gövde değişmiyor | Kamaniçe ve Podolya yerleşimlerine kaynaklı Osmanlı dönemi (1672) yaz; odak_yer Kamaniçe
- OLAYLAR[76] m-017710 | 1922-09-09 | osmanli | C | İzmir yerleşimi stub (s:/isg: yok); 1919 Yunan işgali ve 1922-09-09 kurtuluş zincirde yok | İzmir: isg:[1919-05-15..1922-09-09 yunanistan] ekle (kaynak doğrula)
- OLAYLAR_EK[83] m-017434 | 1919-01-10 | osmanli | C | Medine yerleşimi stub (s: yok); teslim Hicaz'a geçişi zincirde yok | Medine/Hicaz için 1919-01-10 kaynaklı sahip kırılması (hicaz krallığı/haşimi) ekle
- OLAYLAR_EK[84] m-017462 | 1919-05-15 | osmanli | C | İzmir stub; 1919-05-15 Yunan işgali zincirde yok | İzmir isg yunanistan 1919-05-15
- OLAYLAR_EK2[58] m-011802 | 1590-03-21 | osmanli | C | odak_yer İstanbul; Tebriz s: 1501-07-01..1736-03-08 safevi kesintisiz, 1585-1603 Osmanlı dönemi s:de yok | Tebriz için 1585-1603 Osmanlı dönemi (isg/s) kaynakla ekle; odak_yer Tebriz
- OLAYLAR_EK2[60] m-012120 | 1612-11-20 | osmanli | C | Nasuh Paşa iadesi: Tebriz/Revan/Gence Safevi zinciri 1612'de kırılmıyor (Revan s: 1747 sonrası tek dönem); odak İstanbul | Tebriz-Revan-Şirvan 1612 geri verilişi için sahip kırılması (kaynak doğrulat); odak_yer Tebriz
- OLAYLAR_EK3[2] m-009135 | 1403-02-01 | osmanli | C | Ahtapolu/İğneada/Rezve stub (s: yok); Bizans'a bırakılan kıyı şeridi zincirde yok | Istıranca kıyısı yerleşimlerine 1403 Bizans dönemi ekle (kaynakla)
- OLAYLAR_EK4[8] m-014652 | 1811-10-01 | osmanli | C | Yenbu stub; Hicaz sahip zinciri (Vehhabi/Mısır) yok | Yenbu/Hicaz için 1811 Mısır-Kavalali dönemi ekle (kaynakla)
- OLAYLAR_EK4[21] m-014892 | 1821-08-19 | osmanli | C | Kordofan/Ubeyyid stub; 1821 Mısır fethi zincirde yok | Ubeyyid/Kordofan misir-kavalali 1821-08-19 ekle
- OLAYLAR_EK4[50] m-015170 | 1833-05-06 | osmanli | C | Kütahya uzlaşması Suriye/Adana'yı Kavalalı'ya verdi; Halep/Şam zincirinde 1832-1840 misir-kavalali yok | Suriye şehirlerine 1833 misir-kavalali dönemi ekle (kaynakla)
- OLAYLAR_EK4[65] m-015326 | 1840-11-27 | osmanli | C | 1840 Suriye Mısır'dan alınıyor; Halep zincirinde 1832-1840 misir-kavalali kırılması yok | Suriye şehirleri 1832..1840 misir-kavalali, 1840-11 Osmanlı
- OLAYLAR_EK5[23] m-009119 | 1402-09-15 | osmanli | C | Karaman zinciri 1402-09-15 var; Germiyan/Menteşe/Aydın/Teke/Candar zincirleri stub ya da yok | öteki beyliklere 1402-09 Osmanlı->beylik kırılması ekle (kaynakla)
- OLAYLAR_EK5[24] m-009121 | 1402-12-14 | osmanli | C | İzmir stub; Timur 1402-12-14 zincirde yok | İzmir 1402-12-14 timurlu (kaynakla)
- OLAYLAR_EK5[25] m-009123 | 1402-12-20 | osmanli | C | Bursa/Balıkesir zincirinde 1402-12-20 yakınında kırılma yok; Îsâ Çelebi kaydı yok | Bursa/Karesi için isa-celebi dönemi (kaynakla) ya da yıl düzeyi
- OLAYLAR_EK5[257] m-013908 | 1775-05-07 | osmanli | C | Bukovina/Kuzey Boğdan yerleşimleri yok; Çernivtsi/Suçava için Avusturya devri zincirde yok | Bukovina şehirlerine 1775-05-07 macaristan-habsburg kırılması (kaynakla)
- OLAYLAR_EK5[274] m-014449 | 1803-04-30 | osmanli | C | Mekke stub (577 karakter, s: yok); Vehhabi dönemi yok | Mekke/Medine 1803-04-30..1803-08-06 suud-birinci (kaynakla)
- OLAYLAR_EK5[275] m-014453 | 1803-08-06 | osmanli | C | Mekke stub; Gālib dönüşü zincirde yok | aynı kayıt (Mekke 1803-08-06)
- OLAYLAR_EK5[431] m-013353 | 1723-08-01 | osmanli | C | Şamahı/Tiflis zincirinde 1723 Osmanlı girişi yok (sonrası boşluk) | Şamahı-Tiflis 1723-24 Osmanlı dönemi (kaynakla)
- OLAYLAR_EK5[438] m-014183 | 1792-02-12 | osmanli | C | Vehrân (Oran) yerleşim adı bulunamadı; 1792 devri zincirde yok | Oran yerleşimi bul/ekle: 1792-02-12 ispanya->cezayir-ocagi
- OLAYLAR_EK5[452] m-017566 | 1920-07-07 | osmanli | C | Batum stub (403 karakter, s: yok); 1920-07-07 Gürcü devri zincirde yok | Batum 1920-07-07 gürcistan; 1918-03 Osmanlı
- OLAYLAR_EK5[477] m-017151 | 1916-08-07 | osmanli | C | Muş stub (169 karakter, s: yok); 1916 Rus işgali ve geri alma zincirde yok | Muş isg:[rusya 1916-02..1916-08-07] ve sonrası (kaynakla)
- OLAYLAR_EK5[478] m-017157 | 1916-08-25 | osmanli | C | Muş stub; 1916-08-25 yeniden Rus eline geçiş zincirde yok | Muş isg rusya 1916-08-25..1917 (kaynakla)
- OLAYLAR_EK5[479] m-017213 | 1917-05-01 | osmanli | C | Muş stub; 1917-05-01 kesin kurtuluş zincirde yok | Muş isg bitişi 1917-05-01
- OLAYLAR_EK6[27] m-012991 | 1693-05-27 | osmanli | C | Yanova zincirinde 1693-05-27 yakında kırılma yok | Yanova 1693 Habsburg kırılması (kaynakla)
- OLAYLAR_EK6[46] m-015135 | 1832-03-01 | osmanli | C | Annaba stub (151 karakter); 1832-03-01 Fransız işgali zincirde yok | Annaba isg fransa 1832-03-01 (kaynakla)
- OLAYLAR_EK6[48] m-015182 | 1833-09-29 | osmanli | C | Bicâye stub; 1833-09-29 işgal zincirde yok | Bicâye isg fransa 1833-09-29 (kaynakla)
- OLAYLAR_EK6[52] m-016265 | 1883-01-19 | osmanli | C | Ubeyyid/Kordofan stub; 1883 Mehdî geçişi zincirde yok | Ubeyyid mehdi 1883-01-19
- OLAYLAR_EK6[61] m-016899 | 1913-03-26 | osmanli | C | Edirne zinciri 1413-1920 boş (Osmanlı kalan); 1913-03-26 Bulgar işgali yok (alan farkı 28 gün kayık başka yerde) | Edirne isg bulgaristan-kralligi 1913-03-26..1913-07-?? (kaynakla)
- OLAYLAR_EK9[13] m-015241 | 1837-10-13 | osmanli | C | Konstantin zinciri 1837-10-13 civarında kırılma yok (hafsi..1519); Konstantin Beyliği->Fransa kırılması zincirde yok | Konstantin 1837-10-13 fransa-cumhuriyet ekle; odak_yer
- OLAYLAR_EK9[17] m-016806 | 1911-10-08 | osmanli | C | Tobruk stub (75 karakter); 1911 İtalyan işgali zincirde yok | Tobruk 1911-10-04? italya (kaynakla)
- OLAYLAR_EK9[20] m-016813 | 1911-10-21 | osmanli | C | Bingazi stub (16 karakter); 1911-10-21 zincirde yok | Bingazi italya 1911-10-21
- OLAYLAR_EK10[11] m-016132 | 1877-08-23 | osmanli | C | Lofça stub (422 karakter); 1877-08-23 Rus işgali zincirde yok | Lofça isg rusya 1877-08-23..1878-?? (kaynakla)

## Satır tablosu (anahtar kimlik | gün | devlet | sınıf | gerekçe | öneri)
OLAYLAR[31] m-011279 | 1555-05-29 | osmanli | A | Amasya barışı sınır tarifi; toprak devri yok | ölçüt dışı: türü sınır/barış say
OLAYLAR[41] m-012744 | 1672-10-18 | osmanli | C | Bucaş: Podolya/Kamaniçe Osmanlı kazanımı; Bucaş ve Kamaniçe yerleşimlerinde s:/kd: yok (stub), gövde değişmiyor | Kamaniçe ve Podolya yerleşimlerine kaynaklı Osmanlı dönemi (1672) yaz; odak_yer Kamaniçe
OLAYLAR[52] m-014342 | 1798-07-01 | osmanli | D | Kahire zinciri 1798-07-22 fransa-cumhuriyet kırılması var (1 gün); Mısır ülke adı tek stub yerleşim | odak_yer Kahire/İskenderiye yap; ölçüt çok-odak
OLAYLAR[64] m-016221 | 1881-05-12 | osmanli | A | Tunus zinciri 1881-05-12 tunus-beyligi-fransiz kırılması var; Osmanlı gövdesi Tunus'ta değil (nominal), 2. odak İstanbul | taraflar: tunus-beyligi-fransiz/fransa; odak_yer Tunus
OLAYLAR[65] m-016253 | 1882-09-13 | osmanli | D | Kahire zinciri 1882-09-13 ingiltere kırılması var; Osmanlı petek farkı eşik altı | odak_yer Kahire; taraf eşlemesi misir-kavalali
OLAYLAR[68] m-016907 | 1913-05-30 | osmanli | A | Londra Antlaşması odak_yer Londra (1478 km); alan farkı Rumeli kaybıyla zaten görünüyor | odak_yer İstanbul/Edirne yerine Rumeli; ölçütü yakınlık dışı bırak
OLAYLAR[76] m-017710 | 1922-09-09 | osmanli | C | İzmir yerleşimi stub (s:/isg: yok); 1919 Yunan işgali ve 1922-09-09 kurtuluş zincirde yok | İzmir: isg:[1919-05-15..1922-09-09 yunanistan] ekle (kaynak doğrula)
OLAYLAR[77] m-017718 | 1922-11-01 | osmanli | A | Saltanatın kaldırılması kurum olayı; toprak devri değil | toprak:true kaldır; tür taht
OLAYLAR[79] m-017756 | 1923-10-29 | osmanli | A | tbmm-turkiye -> turkiye-cumhuriyeti zincir kırılması 1923-10-29 var; Osmanlı gövdesi -35 km2 eşik altı | taraflar turkiye-cumhuriyeti; ölçüt kuruluşta ardıl devleti ara
OLAYLAR_EK[66] m-013238 | 1715-07-01 | osmanli | D | Mora (Tripoliçe) zinciri 1715-07-01 venedik bitişi var; gövde Mora dışı bir yerde değişmiş | motor: yerel petek farkı; kayma yok
OLAYLAR_EK[68] m-014088 | 1788-12-17 | osmanli | D | Özi zinciri 1788-12-17 rusya kırılması var; küçük kale peteği gövdeyi eşik üstüne taşımıyor | değişiklik gerekmez
OLAYLAR_EK[81] m-017253 | 1917-12-09 | osmanli | D | Kudüs zinciri 1917-12-09 ingiltere kırılması var; değişen gövde 8724 km uzakta (başka yerde) | odak_yer kontrol; veri doğru
OLAYLAR_EK[83] m-017434 | 1919-01-10 | osmanli | C | Medine yerleşimi stub (s: yok); teslim Hicaz'a geçişi zincirde yok | Medine/Hicaz için 1919-01-10 kaynaklı sahip kırılması (hicaz krallığı/haşimi) ekle
OLAYLAR_EK[84] m-017462 | 1919-05-15 | osmanli | C | İzmir stub; 1919-05-15 Yunan işgali zincirde yok | İzmir isg yunanistan 1919-05-15
OLAYLAR_EK[85] m-017535 | 1920-03-16 | osmanli | E | İstanbul 7 dönem, 1920-03-16 yakınında kırılma yok; isg: kaydı bu incelemede ölçülmedi (İstanbul işgali 1918 ile birlikte tutuluyor olabilir) | İstanbul isg kayıtlarına bak; resmî işgal günü için isg: ayrımı
OLAYLAR_EK[94] m-008701 | 1373-05-01 | osmanli | A | Bizans vasallığı toprak devri değil | toprak:true kaldır, tür vassal
OLAYLAR_EK[96] m-008984 | 1394-10-10 | osmanli | A | Rovine savaşı muharebe; mülkiyet değişimi yok | toprak:true kaldır
OLAYLAR_EK[98] m-009141 | 1403-06-01 | osmanli | D | Selanik zinciri 1403-06-01 bizans kırılması var (Gelibolu odak) | odak_yer Selanik
OLAYLAR_EK[102] m-009399 | 1423-09-14 | osmanli | D | Selanik zinciri 1423-09-14 bizans->venedik kırılması var | değişiklik gerekmez
OLAYLAR_EK[107] m-009608 | 1444-06-12 | osmanli | A | Edirne-Segedin barışı; toprak devri değil (Sırbistan/Eflak sınırı) | ölçüt dışı
OLAYLAR_EK2[39] m-009807 | 1459-03-07 | osmanli | D | Dubrovnik zinciri 1459-03-07 macaristan->dubrovnik kırılması var; haraç vasallığı | Osmanlı gövdesi etkilenmez; taraf dubrovnik
OLAYLAR_EK2[56] m-011729 | 1583-05-09 | osmanli | A | Meşaleler savaşı muharebe günü; Şirvan zaten 1578-83 fethiyle Osmanlı | toprak:true kaldır ya da fetih gününe taşı (kaynakla)
OLAYLAR_EK2[58] m-011802 | 1590-03-21 | osmanli | C | odak_yer İstanbul; Tebriz s: 1501-07-01..1736-03-08 safevi kesintisiz, 1585-1603 Osmanlı dönemi s:de yok | Tebriz için 1585-1603 Osmanlı dönemi (isg/s) kaynakla ekle; odak_yer Tebriz
OLAYLAR_EK2[60] m-012120 | 1612-11-20 | osmanli | C | Nasuh Paşa iadesi: Tebriz/Revan/Gence Safevi zinciri 1612'de kırılmıyor (Revan s: 1747 sonrası tek dönem); odak İstanbul | Tebriz-Revan-Şirvan 1612 geri verilişi için sahip kırılması (kaynak doğrulat); odak_yer Tebriz
OLAYLAR_EK3[2] m-009135 | 1403-02-01 | osmanli | C | Ahtapolu/İğneada/Rezve stub (s: yok); Bizans'a bırakılan kıyı şeridi zincirde yok | Istıranca kıyısı yerleşimlerine 1403 Bizans dönemi ekle (kaynakla)
OLAYLAR_EK3[3] m-009142 | 1403-06-15 | osmanli | D | Selanik zinciri 1403-06-01 (14 gün); Gelibolu odak | odak_yer Selanik
OLAYLAR_EK3[7] m-009234 | 1410-05-06 | osmanli | A | Bursa/Ankara zincirleri 1410-05-06 suleyman->mehmed-celebi kırılması var; taraf osmanli değil | taraflar mehmed-celebi/suleyman-celebi
OLAYLAR_EK3[9] m-009251 | 1411-02-17 | osmanli | A | Edirne zinciri 1411-02-17 musa-celebi kırılması var; taht olayı | taraf eşlemesi: musa-celebi
OLAYLAR_EK4[8] m-014652 | 1811-10-01 | osmanli | C | Yenbu stub; Hicaz sahip zinciri (Vehhabi/Mısır) yok | Yenbu/Hicaz için 1811 Mısır-Kavalali dönemi ekle (kaynakla)
OLAYLAR_EK4[16] m-014828 | 1818-09-09 | osmanli | D | Dir'iye zinciri 1818-09-09 suud-birinci bitişi var | değişiklik gerekmez
OLAYLAR_EK4[18] m-014861 | 1820-11-01 | osmanli | B | Dongola zinciri funj..1821-01-04; madde 1820-11-01 (64 gün fark, ±30 aşıyor); 1821-1885 arası sahip boş | Dongola kırılmasını kaynakla doğrula: madde ya da zincir günü; 1821-1885 misir-kavalali ekle
OLAYLAR_EK4[19] m-014864 | 1820-12-04 | osmanli | A | Savaş günü; Merevî stub; mülkiyet kırılması beklenmez | toprak:true kaldır
OLAYLAR_EK4[21] m-014892 | 1821-08-19 | osmanli | C | Kordofan/Ubeyyid stub; 1821 Mısır fethi zincirde yok | Ubeyyid/Kordofan misir-kavalali 1821-08-19 ekle
OLAYLAR_EK4[29] m-015009 | 1827-07-06 | osmanli | A | Londra Antlaşması diplomatik; özerklik dayatması | toprak:true kaldır
OLAYLAR_EK4[30] m-015041 | 1828-08-06 | osmanli | A | Sözleşme karar günü; boşaltma 1828-10-05 | ölçüt dışı
OLAYLAR_EK4[31] m-015044 | 1828-10-05 | osmanli | A | Mısır çekilmesi askerî; Mora mülkiyeti Yunan isyanıyla belirsiz, kesin sahip kırılması yok (Mora zinciri 5 dönem) | toprak:true kaldır ya da Yunan sahip kırılmasıyla bağla
OLAYLAR_EK4[50] m-015170 | 1833-05-06 | osmanli | C | Kütahya uzlaşması Suriye/Adana'yı Kavalalı'ya verdi; Halep/Şam zincirinde 1832-1840 misir-kavalali yok | Suriye şehirlerine 1833 misir-kavalali dönemi ekle (kaynakla)
OLAYLAR_EK4[59] m-015289 | 1839-07-14 | osmanli | A | Donanma teslimi toprak değil | toprak:true kaldır
OLAYLAR_EK4[65] m-015326 | 1840-11-27 | osmanli | C | 1840 Suriye Mısır'dan alınıyor; Halep zincirinde 1832-1840 misir-kavalali kırılması yok | Suriye şehirleri 1832..1840 misir-kavalali, 1840-11 Osmanlı
OLAYLAR_EK5[14] m-008216 | 1333-08-01 | osmanli | A | vasallık/haraç; toprak değişimi yok | toprak:true kaldır
OLAYLAR_EK5[23] m-009119 | 1402-09-15 | osmanli | C | Karaman zinciri 1402-09-15 var; Germiyan/Menteşe/Aydın/Teke/Candar zincirleri stub ya da yok | öteki beyliklere 1402-09 Osmanlı->beylik kırılması ekle (kaynakla)
OLAYLAR_EK5[24] m-009121 | 1402-12-14 | osmanli | C | İzmir stub; Timur 1402-12-14 zincirde yok | İzmir 1402-12-14 timurlu (kaynakla)
OLAYLAR_EK5[25] m-009123 | 1402-12-20 | osmanli | C | Bursa/Balıkesir zincirinde 1402-12-20 yakınında kırılma yok; Îsâ Çelebi kaydı yok | Bursa/Karesi için isa-celebi dönemi (kaynakla) ya da yıl düzeyi
OLAYLAR_EK5[27] m-009153 | 1404-03-01 | osmanli | A | Bursa zinciri 1404-03-01 mehmed->suleyman-celebi kırılması var; taraf eşleşmesi | taraflar suleyman-celebi
OLAYLAR_EK5[30] m-009208 | 1408-06-01 | osmanli | A | Sivas zinciri 1408-06-01 timurlu->mehmed-celebi kırılması var | taraflar mehmed-celebi
OLAYLAR_EK5[31] m-009232 | 1410-02-13 | osmanli | A | Edirne zinciri 1410-02-13 suleyman->musa-celebi var | taraflar musa-celebi
OLAYLAR_EK5[103] m-010381 | 1502-03-01 | osmanli | A | Altın Orda/Kırım olayı; Osmanlı gövdesiyle ilgisiz | taraflar altinorda/kirim
OLAYLAR_EK5[104] m-010385 | 1502-12-14 | osmanli | A | Barış antlaşması; Modon/Koron 1500 öncesi Venedik'ten alınmış (Modon zinciri 1500-08-10) | ölçüt dışı
OLAYLAR_EK5[112] m-010605 | 1516-06-20 | osmanli | A | Zebîd zinciri 1516-06-20 tahiri->memluk kırılması var; Osmanlı gövdesi etkilenmez | taraflar memluk
OLAYLAR_EK5[143] m-010869 | 1529-09-08 | osmanli | E | Budin/Buda yerleşim adı bulunamadı (Buda/Budin/Pest adlarıyla yapılan arama) | yerleşim adını belirle; Zapolya (erdel) sahipliği kaynakla
OLAYLAR_EK5[164] m-011569 | 1573-03-07 | osmanli | A | Kıbrıs 1571'de Osmanlı; antlaşma tanıma | toprak:true kaldır
OLAYLAR_EK5[201] m-012591 | 1657-08-25 | osmanli | D | Bozcaada zinciri 1656-07-13..1657-08-25 venedik bitişi var; çok küçük petek | değişiklik gerekmez
OLAYLAR_EK5[218] m-013074 | 1700-07-14 | osmanli | A | Azak zinciri rusya 1696-08-06 fiilî, 1700 hukukî devir; odak İstanbul | odak_yer Azak; fiilî/hukukî ayrımı ic_not
OLAYLAR_EK5[223] m-013192 | 1711-07-21 | osmanli | D | Azak zinciri rusya..1711-07-21 bitişi var (fiilî teslim 1712, ic_not beyanlı) | odak_yer Azak
OLAYLAR_EK5[234] m-013368 | 1724-06-24 | osmanli | A | Paylaşma antlaşması; odak İstanbul; kazanımlar Tebriz/Hemedan 332 km uzakta görünüyor | odak_yer Hemedan/Tebriz
OLAYLAR_EK5[236] m-013399 | 1727-10-04 | osmanli | A | Antlaşma 1724 fethini tasdik; devir yok | ölçüt dışı
OLAYLAR_EK5[240] m-013492 | 1736-09-01 | osmanli | A | Antlaşma Nadir Şah'ın kazanımını onaylar; odak İstanbul | odak_yer Revan/Tiflis
OLAYLAR_EK5[241] m-013502 | 1737-07-11 | osmanli | D | Özi zinciri 1737-07-11 rusya kırılması var | değişiklik gerekmez
OLAYLAR_EK5[243] m-013544 | 1739-12-12 | osmanli | D | Özi zinciri rusya..1739-12-12 bitişi var | değişiklik gerekmez
OLAYLAR_EK5[252] m-013817 | 1769-09-20 | osmanli | D | Hotin isg: rusya 1769-09-20 var | değişiklik gerekmez
OLAYLAR_EK5[254] m-013847 | 1771-07-01 | osmanli | D | Bahçesaray isg: rusya 1771-07-01 var; Kırım Hanlığı Osmanlı gövdesi değil | taraflar kirim
OLAYLAR_EK5[257] m-013908 | 1775-05-07 | osmanli | C | Bukovina/Kuzey Boğdan yerleşimleri yok; Çernivtsi/Suçava için Avusturya devri zincirde yok | Bukovina şehirlerine 1775-05-07 macaristan-habsburg kırılması (kaynakla)
OLAYLAR_EK5[263] m-014142 | 1790-12-22 | osmanli | D | İsmail zinciri 1790-12-22 rusya kırılması var | değişiklik gerekmez
OLAYLAR_EK5[274] m-014449 | 1803-04-30 | osmanli | C | Mekke stub (577 karakter, s: yok); Vehhabi dönemi yok | Mekke/Medine 1803-04-30..1803-08-06 suud-birinci (kaynakla)
OLAYLAR_EK5[275] m-014453 | 1803-08-06 | osmanli | C | Mekke stub; Gālib dönüşü zincirde yok | aynı kayıt (Mekke 1803-08-06)
OLAYLAR_EK5[285] m-014939 | 1824-06-01 | osmanli | A | Riyad zinciri 1824-06-01 misir-kavalali->suud-ikinci var | taraflar suud-ikinci
OLAYLAR_EK5[286] m-014996 | 1826-10-07 | osmanli | A | Akkirman antlaşması özerklik tavizi; devir yok | toprak:true kaldır
OLAYLAR_EK5[295] m-015272 | 1839-01-19 | osmanli | A | Aden zinciri 1839-01-19 yemen-zeydi->ingiltere var; Aden Osmanlı değildi | taraflar ingiltere/yemen-zeydi
OLAYLAR_EK5[305] m-015657 | 1859-02-05 | osmanli | A | Eflak-Boğdan birleşmesi vasal devletin içi | taraflar romanya
OLAYLAR_EK5[311] m-015757 | 1862-02-21 | osmanli | A | Romanya adı; toprak değişimi yok | toprak:true kaldır
OLAYLAR_EK5[332] m-016144 | 1878-01-31 | osmanli | A | Mütareke; devir yok (Ayastefanos/Berlin ayrı) | toprak:true kaldır
OLAYLAR_EK5[365] m-017283 | 1918-03-03 | osmanli | B | Kars zinciri 1918-04-25, Ardahan 1918-04-03; madde 1918-03-03 (hukukî model) 31-52 gün | Kars/Ardahan/Batum günü için hukukî/fiilî model (Emre kararı #12) ile madde ya da zinciri hizala
OLAYLAR_EK5[372] m-017607 | 1920-12-03 | osmanli | A | Kars zinciri 1920-10-30 tbmm-turkiye; Gümrü sonradan tasdik (34 gün) | ölçüt dışı; teyit
OLAYLAR_EK5[375] m-017663 | 1921-10-20 | osmanli | A | Antlaşma; boşaltma sonraki aylarda | boşaltma günlerini ayrı madde
OLAYLAR_EK5[376] m-017714 | 1922-10-11 | osmanli | A | Mütareke; devir İstanbul 1923-10-02 | ölçüt dışı
OLAYLAR_EK5[431] m-013353 | 1723-08-01 | osmanli | C | Şamahı/Tiflis zincirinde 1723 Osmanlı girişi yok (sonrası boşluk) | Şamahı-Tiflis 1723-24 Osmanlı dönemi (kaynakla)
OLAYLAR_EK5[438] m-014183 | 1792-02-12 | osmanli | C | Vehrân (Oran) yerleşim adı bulunamadı; 1792 devri zincirde yok | Oran yerleşimi bul/ekle: 1792-02-12 ispanya->cezayir-ocagi
OLAYLAR_EK5[452] m-017566 | 1920-07-07 | osmanli | C | Batum stub (403 karakter, s: yok); 1920-07-07 Gürcü devri zincirde yok | Batum 1920-07-07 gürcistan; 1918-03 Osmanlı
OLAYLAR_EK5[477] m-017151 | 1916-08-07 | osmanli | C | Muş stub (169 karakter, s: yok); 1916 Rus işgali ve geri alma zincirde yok | Muş isg:[rusya 1916-02..1916-08-07] ve sonrası (kaynakla)
OLAYLAR_EK5[478] m-017157 | 1916-08-25 | osmanli | C | Muş stub; 1916-08-25 yeniden Rus eline geçiş zincirde yok | Muş isg rusya 1916-08-25..1917 (kaynakla)
OLAYLAR_EK5[479] m-017213 | 1917-05-01 | osmanli | C | Muş stub; 1917-05-01 kesin kurtuluş zincirde yok | Muş isg bitişi 1917-05-01
OLAYLAR_EK5[497] m-008871 | 1387-01-22 | osmanli | A | taraflar osmanli yanlış: Muş Karakoyunlu->Timurlu; kesinlik yıl | taraflar karakoyunlu/timurlu
OLAYLAR_EK6[27] m-012991 | 1693-05-27 | osmanli | C | Yanova zincirinde 1693-05-27 yakında kırılma yok | Yanova 1693 Habsburg kırılması (kaynakla)
OLAYLAR_EK6[30] m-013835 | 1770-09-27 | osmanli | D | Bender zinciri 1770-09-27 rusya kırılması var | değişiklik gerekmez
OLAYLAR_EK6[32] m-014520 | 1806-05-27 | osmanli | A | Dubrovnik zinciri 1806-05-27 dubrovnik->fransa var; Osmanlı gövdesi değil | taraflar fransa-cumhuriyet
OLAYLAR_EK6[44] m-015087 | 1830-07-05 | osmanli | A | Cezayir zinciri 1830-07-05 cezayir-ocagi->fransa var; Cezayir Ocağı ayrı devlet | taraflar cezayir-ocagi
OLAYLAR_EK6[46] m-015135 | 1832-03-01 | osmanli | C | Annaba stub (151 karakter); 1832-03-01 Fransız işgali zincirde yok | Annaba isg fransa 1832-03-01 (kaynakla)
OLAYLAR_EK6[48] m-015182 | 1833-09-29 | osmanli | C | Bicâye stub; 1833-09-29 işgal zincirde yok | Bicâye isg fransa 1833-09-29 (kaynakla)
OLAYLAR_EK6[49] m-015265 | 1838-10-13 | osmanli | A | Setif zinciri 1838-10-13 konstantin-beyligi->fransa var | taraflar konstantin-beyligi
OLAYLAR_EK6[50] m-015373 | 1844-03-04 | osmanli | A | Biskra zinciri 1844-03-04 konstantin-beyligi->fransa var | taraflar konstantin-beyligi
OLAYLAR_EK6[52] m-016265 | 1883-01-19 | osmanli | C | Ubeyyid/Kordofan stub; 1883 Mehdî geçişi zincirde yok | Ubeyyid mehdi 1883-01-19
OLAYLAR_EK6[56] m-016832 | 1912-05-04 | osmanli | D | Rodos/Lindos zinciri 1912-05-04 italya var | değişiklik gerekmez
OLAYLAR_EK6[57] m-016834 | 1912-05-12 | osmanli | D | Onikiada zincirleri 1912-05-12 italya var | değişiklik gerekmez
OLAYLAR_EK6[58] m-016835 | 1912-05-20 | osmanli | D | İstanköy 1912-05-20 italya var | değişiklik gerekmez
OLAYLAR_EK6[59] m-016836 | 1912-07-17 | osmanli | D | Nikarya/Fornoz 1912-07-17 yunanistan var | değişiklik gerekmez
OLAYLAR_EK6[60] m-016894 | 1913-03-06 | osmanli | D | Yanya/Parga 1913-03-06 yunanistan var | değişiklik gerekmez
OLAYLAR_EK6[61] m-016899 | 1913-03-26 | osmanli | C | Edirne zinciri 1413-1920 boş (Osmanlı kalan); 1913-03-26 Bulgar işgali yok (alan farkı 28 gün kayık başka yerde) | Edirne isg bulgaristan-kralligi 1913-03-26..1913-07-?? (kaynakla)
OLAYLAR_EK6[64] m-017553 | 1920-05-27 | osmanli | A | Gümülcine zinciri yunanistan 1920-05-22 (5 gün); Batı Trakya 1913'te Bulgaristan'a; Osmanlı gövdesi etkilenmez | taraflar yunanistan
OLAYLAR_EK7[89] m-014607 | 1809-12-02 | osmanli | D | İbrail isg kaydı var; tarihi bu incelemede ölçülmedi | isg tarihini kontrol et
OLAYLAR_EK7[90] m-014630 | 1810-09-26 | osmanli | D | Rusçuk zinciri 1810-09-26 rusya var | değişiklik gerekmez
OLAYLAR_EK7[96] m-015036 | 1828-06-23 | osmanli | D | İbrail isg kaydı var; 1828 tarihi ölçülmedi | isg tarihini kontrol et
OLAYLAR_EK7[99] m-015085 | 1830-06-14 | osmanli | A | Çıkarma savaş günü; Cezayir zinciri 1830-07-05 | toprak:true kaldır
OLAYLAR_EK7[100] m-015089 | 1830-08-09 | osmanli | A | Cezayir ocağı ayrı devlet; zincir 1830-07-05 (35 gün önce) | taraflar cezayir-ocagi; madde günü 07-05 ile hizala
OLAYLAR_EK8[11] m-015079 | 1830-02-03 | osmanli | A | Londra Protokolü bağımsızlık; odak Londra | odak_yer Mora/Atina
OLAYLAR_EK8[13] m-017579 | 1920-08-10 | osmanli | A | Sevr; odak Paris; yürürlüğe girmedi | ölçüt dışı
OLAYLAR_EK9[6] m-016056 | 1874-11-02 | osmanli | A | El-Fâşir zinciri Darfur->misir-kavalali 1874-11-02 var | taraflar misir-kavalali/darfur
OLAYLAR_EK9[7] m-016277 | 1883-12-23 | osmanli | A | Darfur zinciri 1883-12-23 misir->mehdi var | taraflar mehdi
OLAYLAR_EK9[8] m-016290 | 1884-01-15 | osmanli | A | El-Fâşir, 23 gün sonra; Darfur zinciri 1883-12-23 | taraflar mehdi; gün hizala
OLAYLAR_EK9[9] m-013567 | 1741-06-20 | osmanli | A | Tabarka Tunus Beyliği konusu; Osmanlı gövdesi değil | taraflar tunus-beyligi
OLAYLAR_EK9[11] m-016299 | 1884-06-03 | osmanli | A | Hewett antlaşması; Osmanlı gövdesi değil | taraflar misir/habesistan
OLAYLAR_EK9[13] m-015241 | 1837-10-13 | osmanli | C | Konstantin zinciri 1837-10-13 civarında kırılma yok (hafsi..1519); Konstantin Beyliği->Fransa kırılması zincirde yok | Konstantin 1837-10-13 fransa-cumhuriyet ekle; odak_yer
OLAYLAR_EK9[15] m-016251 | 1882-07-11 | osmanli | A | İskenderiye bombardımanı toprak değil | toprak:true kaldır
OLAYLAR_EK9[17] m-016806 | 1911-10-08 | osmanli | C | Tobruk stub (75 karakter); 1911 İtalyan işgali zincirde yok | Tobruk 1911-10-04? italya (kaynakla)
OLAYLAR_EK9[18] m-016807 | 1911-10-09 | osmanli | D | Trablus zinciri 1911-10-09 italya var | değişiklik gerekmez
OLAYLAR_EK9[19] m-016811 | 1911-10-16 | osmanli | D | Derne zinciri 1911-10-16 italya var | değişiklik gerekmez
OLAYLAR_EK9[20] m-016813 | 1911-10-21 | osmanli | C | Bingazi stub (16 karakter); 1911-10-21 zincirde yok | Bingazi italya 1911-10-21
OLAYLAR_EK9[21] m-016817 | 1911-11-05 | osmanli | A | Roma ilhak kararnamesi; odak Roma yanlış | odak_yer Trablus
OLAYLAR_EK9[23] m-016527 | 1896-09-23 | osmanli | A | Dongola zinciri mehdi..1899-01-19 (hukukî); madde 1896 fiilî; Osmanlı gövdesi değil | taraflar misir; hukukî/fiilî beyan
OLAYLAR_EK9[26] m-016268 | 1883-06-08 | osmanli | A | Marsa Sözleşmesi; protektora 1881'de | toprak:true kaldır
OLAYLAR_EK9[27] m-014346 | 1798-07-21 | osmanli | D | Kahire zinciri 1798-07-22 fransa var (1 gün) | değişiklik gerekmez
OLAYLAR_EK10[11] m-016132 | 1877-08-23 | osmanli | C | Lofça stub (422 karakter); 1877-08-23 Rus işgali zincirde yok | Lofça isg rusya 1877-08-23..1878-?? (kaynakla)
OLAYLAR_EK10[36] m-014077 | 1788-04-24 | osmanli | D | Böğürdelen zinciri 1788-04-24 macaristan-habsburg var | değişiklik gerekmez
OLAYLAR_EK12[0] m-011372 | 1560-03-12 | osmanli | A | Cerbe savaşı muharebe günü; devir sonrası | toprak:true kaldır ya da devir gününe taşı
OLAYLAR_EK16[5] m-007988 | 1310-08-15 | osmanli | A | Rodos zinciri 1310-08-15 bizans->rodos-sovalyeleri var; Osmanlı gövdesi değil | taraflar rodos-sovalyeleri
OLAYLAR_EK17[25] m-014392 | 1800-04-02 | osmanli | A | Septinsular zinciri 1800-03-21; antlaşma 12 gün sonra; Osmanlı gövdesi değil | taraflar septinsular
OLAYLAR_EK17[26] m-014554 | 1807-07-07 | osmanli | A | Tilsit: Korfu zinciri 1807-07-07 fransa var | taraflar fransa-cumhuriyet
OLAYLAR_EK21[0] m-014641 | 1811-04-01 | osmanli | D | Niğbolu zinciri rusya..1811-04-01 bitişi var | değişiklik gerekmez
OLAYLAR_EK21[1] m-014643 | 1811-05-01 | osmanli | D | Silistre zinciri rusya..1811-05-01 bitişi var | değişiklik gerekmez
OLAYLAR_SENKRON_0930[10] m-011187 | 1550-09-15 | osmanli | A | Solnok zinciri erdel->macaristan-habsburg 1550-09-15 var; Osmanlı değil | taraflar
OLAYLAR_SENKRON_0930[11] m-011435 | 1565-02-01 | osmanli | A | Szatmár siyaset; Osmanlı gövdesi değil; stub | taraflar erdel/habsburg
