# GENEL raporu — 02.01.2027 16:35 — MACAIR 27 ARALIK-B (genel koordinatör)

## Yapılan
- Koşu 1231 haritası YAYINDA: main 38a235bca7 (02.01 09:57 kapı, 10:07 canlıda doğrulandı).
- Boyama kuralı (dolgu.py): alıcı karadan sürtünmeli yürüyüşle en yakın devlet; deniz aşılmaz, 180° sarılır. MOTOR_DOLGU_KBK=1 + MOTOR_DOLGU_KARA_YAKIN=1. Bağımsız denetim: şartlı girer, şartları yapıldı.
- TREN-0201: unutulmuş dallar + KASA 22 + EMRELIC 2 kesin + Çukotka 1867'den Rusya (Emre, 02.01). Uç c01cf5dccb, yedek origin/yedek-mac-0201/tren, denetle 0. Hüküm tablosu denetim/TREN-0201.tsv.

## Yapılmakta
- KOŞU kosu-0102-162541 (Mac, ~/atlas-kosu-0102.noindex, taban c01cf5dccb): 02.01 16:25'te Emre'nin sözüyle başladı; tahmini ~36 saat (3-4 Ocak gecesi). Motor dosyası içeren commit main'e GİRMEZ.
- KASA: geziyi sürdürüyor (392 kare, sonra EMRELIC'in kalan ~55 karesi + 98 yeni madde). Yeni bulgular sonraki koşuya.
- EMRELIC durdu (bellek); HAVVA, UMIT, LAB: iş yok.

## Yapılacak
- Koşu bitince (motor 0, dolgu 0) hemen iniş zinciri, kapı --kuru, Emre'den yayın onayı.
- İkinci yayının çevirisi: denetim/CEVIRI-KUYRUK-*.json (22 dil); bedel ölçülüp Emre'ye sorulacak.
- Koşudan sonra bakılacak: Çukotka, Şili 1900, Orinoco 1900, Kazakistan 1992, Bab-ül Mendeb 1588/1840, Orta Yunanistan, Gela, Ormara, Orocué, Zugdidi 1555, 8k körlük defteri.
- Koşu dolgusunda sorun olursa dolgu, KBK ve KARA_YAKIN=0 ile yeniden koşabilir (motor tekrarlanmaz; denenmedi).
- Arşive aday 11 + çizim payı kapanan 22 not yeni haritada bakılarak kapatılır. /devir tam Emre'ye hatırlatılacak.

## Emre'den beklenen
- Keşmir'in Pakistan'daki kısmı (acelesiz, B-TOPRAK5-0201-6) · Baltık 1940-91 (koşuyu bekletmez) · koşu bitince yayın onayı.

## Ölçülemeyen
- LAB itilmemiş iş sorusuna cevap vermedi. Yeni dolgu kuralı 5 işçiyle ve tam veriyle henüz sonuna dek koşmadı.
# GENEL — 02.01.2027 — MACAIR 27 ARALIK-B (genel koordinatör), 05:40 notunun yerine

Bugünün kullanım tavanı %78; son ölçüm %72.

## Yapılan
- YAYIN ONAYI EMRE'DE (04:50'den beri): koşu 1231 inişi ~/atlas-inis-1231b @ 4fed763e3a (yedek-mac-0201/inis1231b), kapı --kuru temiz. Komut: push_kapisi.py --kim "MACAIR 27-B" --uretilen-onay "KOSU 1231" --tuz-onay "koşu 04:15 bitti".
- Sonraki koşunun girdisi zinciri: birlesik16 160cca0813 -> motor-0201 1dc1f93199 -> toprak5-0201 1e9de4dcb2 -> borc4-0201 d5f5c6ce27 (yedekler: yedek-mac-0201/motor, toprak5, borc4). denetle 0. Motor ve veri paketleri bağımsız denetimden geçti, şartları giderildi (şart düzeltmeleri ikinci kez denetlenmedi).
- Motor: peteksiz/dışarıda nokta 209 -> 17; dünya denemesi çöl tavanına kadar çıkış 0; sonraki adımlar yalnız iki kutuda sınandı.
- Gezi: yayındaki haritada UMIT, HAVVA, EMRELIC bitti ve durdu.

## Yapılmakta
- KASA: 1318-1217 (54 madde), sonra kapsam oranı hesabı, sonra dur.
- MAC: borç defterinden kaynağı bu makinede duran borçlar (internet yok).

## Koşu başlamadan
- Emre'den iki onay: koşunun başlatılması (~33 saat) ve MOTOR_DOLGU_KBK=1. Onay yoksa KBK=0.
- DEM .tif'leri 1231b ağacından cp -c; bayrak taslağı denetim/KOSU-BAYRAK-TASLAK-0201.txt; kosu_bas.sh'e iki yeni bayrak.
- Önce birinci yayın çıkar, koşu sonra başlar.

## Yayından sonra
- 22 + 2 not cevap/arşiv; GEZI-KOSU-BEKLEYEN, GEZI-YAYIN-SONRASI-HAVVA (298 kare) ve yayında olmayan ~1.059 madde makinelere.
- Çeviri tavanı (22 dil) ikinci yayının bedeli, ölçülmeden başlamaz.

## Emre'den beklenen (acelesiz)
- Keşmir'in Pakistan'daki kısmı (B-TOPRAK5-0201-6); Romanya 1877/1878 (B-TOPRAK4-0201-15).
- Kapalı listeye ek: is.muni.cz. booksite.ru zaten listedeydi, ajan yanlışlıkla 8 istek gönderdi; ret alınmadı, bir daha istek yok (B-BORC4-0201-12).
# GENEL — 02.01.2027 05:40 — MACAIR 27 ARALIK-B (genel koordinatör)

Bugünün kullanım tavanı %78; 05:35'te %71. %76-77'de makinelere DUR yazılır.

## Yapılan
- KOŞU 1231 bitti (02.01 04:15, hata 0). İniş ~/atlas-inis-1231b @ 4fed763e3a (yedek-mac-0201/inis1231b). Kapı --kuru TEMİZ (denetle 0, denetle_yayin 0), tarayıcıda bakıldı. YAYIN ONAYI EMRE'DE.
  Onay gelince: cd ~/atlas-inis-1231b; push_kapisi.py --kim "MACAIR 27-B" --uretilen-onay "KOSU 1231" --tuz-onay "MAC koşusu 04:15 bitti; HAVVA 04:26'da ölçtü, koşu yok".
- birlesik16 @ 160cca0813 (yedek-mac-0101/birlesik16): iniş alındı; BORC1-3 (~370 borç kapandı), KURAL2, TOPRAK3-4, IKIZ8 (605 tekrar silindi) içinde. denetle 0; denetle_yayin'de yalnız çeviri tavanı (dil başına ~1.800 madde, 22 dil).
- Romanya 1877-05-21'de kaldı (Emre'nin 13.10.2026 kararı); 1878 seçeneği Emre'ye sorulacak (B-TOPRAK4-0201-15).

## Yapılmakta
- MAC ajanı: ~/atlas-motor-0201 (dal motor-0201, taban 160cca0813): sonraki koşunun motor düzeltmeleri; teslim denetim/MOTOR-HAZIRLIK-0201.md. Sonra bağımsız kod denetimi.
- KASA: GEZI-KALAN-SON 1-186, 149 uyuşmayan, sonra 667'de sondan 201'inciden geriye. EMRELIC: 667'nin 1-234'ü. HAVVA: 235'ten ileri (08:25'te durur). UMIT: son 200 (08:25'te durur). LAB: iş yok.

## Sıradaki
1. Emre onaylarsa yayın -> canlı özet karşılaştırması -> 22+2 not, cevaplar (NOT-CEVAP-1231b.tsv), arşiv.
2. Yayından SONRA sonraki tam koşu (birlesik16 + motor-0201); koşu sürerken motor dosyası main'e girmez.
3. Çeviri: bedel ölçülmeden başlamaz; ikinci koşunun yayınıyla birlikte tek seferde olabilir.
4. Yayından sonra: 214 + ~1.059 madde, 213 HAM + 42 + 16 kare.
# GENEL — 02.01.2027 03:15 — MACAIR 27 ARALIK-B (genel koordinatör)

Bugünün kullanım tavanı %78 (Emre, 02.01 gece); 03:12'de %70. %78'de bütün makineler durur, dünya bitmese de.

## Yapılan (02.01 gece)
- birlesik16 @ e822d2c979 (yedek-mac-0101/birlesik16): TDV metinleri (Emre yapıştırdı, denetim/TDV-EMRE-0201.md), TOPRAK2, LAB4 seçmesi, BORC (303 satır kapandı), KURAL2 (Mısır 1831-33, Polonya 1919-21). Hepsi denetimden ŞARTLI geçti, şartlar giderildi; ikinci denetim yapılmadı.
- İniş dalı ~/atlas-inis-1231b @ e3d0ae175d: main (14ba14c102) alındı, çatışma yok.

## Yapılmakta
- Dolgu (koşu 1231b): birleştirme 1947'de, bitişe ~20 dk (03:08). Uyanış b55o0ip0e. Sonra inis1231b/dolgu_sonrasi.sh, commit, tam denetle, tarayıcıda bakış, kapı --kuru, Emre'den YAYIN ONAYI.
- BORC2 (~/atlas-borc2-0201 @ 8236ec1247): denetim ŞARTLI, kusurları gideriliyor; bitince birlesik16'ya ff.
- BORC3 (~/atlas-borc3-0201, taban 8236ec1247): 71 denenmemiş borç araştırılıyor; sonra denetim + birleştirme.
- KASA: GEZI-KALAN-SON-0201 1-186, uyuşmayan 149, sonra 667'nin başı. 93 kare bitti (4d69ddd3b2).
- EMRELIC: m13, m14, sonra sira 374'ten geriye. HAVVA: 204 kare, sonra 187-246; 08:25'te durur. UMIT: 667'nin son 200'ü; 08:25'te durur (cevap gelmedi). LAB: iş yok.

## Yapılacak
- Yeni harita yayınından sonra: 214 koşu bekleyen + ~1.059 yayında olmayan madde gezilecek; 22 + 2 not kontrolü.
- Gezi bulgularının düzeltmesi (TOPRAK3); ikinci yayın: tam denetle, çeviri (bedel önce ölçülür), Emre onayı.

## Emre'den beklenen
- Sabah yeni harita yayın onayı. İsterse TDV metinleri: Küçüm Han, Hîve Hanlığı, Ridâniye, Amasya, Nahcıvan, Balkan Savaşı, Belgrad, Gürcistan.
- TDV'ye hiçbir makineden ya da ekrandan girilmez (403).
# GENEL — 01.01.2027 22:30 — MACAIR 27 ARALIK-B (genel koordinatör)

## Yapılan
- YAYIN 20:00 (Emre onayı): hiz2, origin/main 14ba14c102.
- birlesik16 @ 201a56973e (yedek-mac-0101/birlesik16): önceki paketler + İKİZ1-6, 1768 kuralı (TOPLU-KURAL), DEVLETSIZ1/2, SAVAS-ISGAL. Birleşim denetimi a62cea3a4a'da GİRER.
- Denetimi geçen, birleşmekte: YUNAN-ISYAN (ce712e8a35; Yunan 1821-30, Sırp 1804-30, Bulgaristan 1908-09, Bosna 1908-09), TOPRAK1 (ea5bfe77a8), K2 kuruluş (19271b8d05), UKRAYNA1917 (99fd5cece6).
- İKİZ7 74cdc1ad41 (yedek ikiz7): denetimde. Madde 31.493; öncelikli yinelemelerden 11 kaldı, toplam 547 okunmadı.

## Yapılmakta
- Yeni harita (koşu 1231b) dolgusu 22:27'de 241/272; sonra birleştirme (~4 sa). Uyanış b55o0ip0e. Taban ~/atlas-inis-1231b 55ce728742; main 14ba14c102 merge + inis1231b/dolgu_sonrasi.sh + tam denetle + görsel bakış + kapı --kuru + Emre onayı.

## Durduruldu (haftalık %68; devam en erken PAZAR 03.01, tavan %79)
- HAVVA: kalan 204 kare (6. sıranın son 4'ü, 7-14. sıralar), HAM öbekler yeniden çekilecek. origin/gezi-iberya-kalan-3112 @ 9c30d0bdf3: 245 satır, 83 kesin.
- EMRELIC: kalan sıra 15 (m13), 18 (m14). origin/gezi-toprak-emrelic-0101 @ 1ccd51db3e: 142 satır, 20 kesin.
- KASA: boşluk gezisi 139-252'nin kalanı; çekim sürebilir. origin/gezi-kafkas-3112.
- UMIT: 253-352 bitti (94/100), @ 530cbcd5a9. LAB cevap vermiyor.
- Bu bulguların düzeltmesi (TOPRAK2 paketi), ikinci yayının çevirisi (~5.000 madde x 22 dil; bedel ölçülmedi), tam denetle, ikinci yayın.

## Kararlar (01.01)
- Tek taraflı ilan sahiplik değiştirmez; tanınmaya dek eski sahip + isg: Yunanistan 24.4.1830, Bulgaristan 19.4.1909, Bosna 26.2.1909, Sırbistan tâbilik 17.10.1830, Girit/Sisam 24.7.1923.
- Avusturya 1938-45 `s: almanya` kalır. Tesalya 2.7.1881 (TDV bekliyor). 1849 Macaristan künye motor listesinde.
- Genel Hükûmet, Danzig, Vilnius, Doğu Polonya: eski sahip + işgal. Küba 1898-1902 isg abd. Caracas 5.7.1811.
- Britannica kampanyası (1.290 madde) Emre'nin bedel kararına kadar başlamaz.

## Emre'den beklenen
- Sabah yeni harita yayın onayı. Telefonda 1683 oynatma denemesi. Sonra: Baltık 1940-91; Britannica bedeli.
# GENEL durum — 01.01.2027 gece — MACAIR 27 ARALIK-B (genel koordinatör)

## Yayında (main)
- 3b7e1350, r23302: yeni telefon ekranı (tek alt satır), yaklaşık il bilgisi, aynı gün şeridi kalktı.
- Bekleyen küçük düzeltme: arayuz-mobil-dondurme-0101 f7a5220420 (Emre telefonla bakınca sorulacak, hatırlatma 11.07).

## Birleşik paket (yayın onayı YOK; yeni haritayla çıkar)
- birlesik15-3112 73fd63a412 (Mac yerel; eski yedek origin/yedek-mac-0101/birlesik15 7efb71e98d). Denetle tek ✗ 8k.
- İçinde: listeler, Amerika, Afrika 1, Kırım, LAB 1-2, Hicaz, Osmanlı, Orta Avrupa, Kuzey, İberya-Asya, odak. DONDU: sonrakiler ikinci yayına.
- Çeviri: ceviri-0101 (~/atlas-ceviri-0101, paketler yenilendi); 29 yayın dili, dil başına ~730 metin; parçalar scratchpad/ceviri0101. ro/hu/sr/uz/he UYGULANMAZ.

## İkinci yayına hazırlananlar
- duzelt-afrika2-0101, duzelt-fransa-0101 (Mac yardımcıları), duzelt-balkan-dogu-0101 (EMRELIC), duzelt-anadolu-bati-0101 (LAB), Balkanlar harita + Fetret kimliği (HAVVA bitirince), odak eki 27 satır.
- Her paket bağımsız Opus denetiminden geçer.

## Koşu
- 1231b sürüyor (taban 882b728a1), tahmin 2 Ocak sabah-öğle. Bitince iniş + tam denetle + Emre onayı. Sonraki koşu MOTOR_DOLGU_KBK=1.

## Makineler
- KASA İngiltere haritası · HAVVA Balkanlar 1850 öncesi (08:30 durur) · UMIT Afrika sondan (08:30) · EMRELIC Balkan+Doğu Avrupa metin işleme · LAB Anadolu+Batı Avrupa metin işleme.
- TDV sitesi 403: 02.01 00:30'a kadar istek yok. 403/429 veren siteye ikinci istek yok.
- Mac koşudan sonra: İtalya 771, Asya+Okyanusya ~2680 kare (önce eleme).

## Emre'den beklenen
- Telefon ekranına bakış · LAB'daki KASA 1-55 kararı (önerim: borçta kalsın).
# GENEL — 01.01.2027 20:15 — MACAIR 27 ARALIK-B (genel koordinatör)

## Yapılan
- YAYIN 20:00 (Emre onayı): hiz2, origin/main 14ba14c102. Canlı dosya özeti aynı; 1458 Eflak ve 1683 bilgisayarda bakıldı. Gerçek telefonda denenmedi (Emre bakacak).
- Afrika 1912+ gezisi ve düzeltmesi bitti (HAVVA, UMIT, EMRELIC). Doğu Asya ve Okyanusya (KASA) bitti.
- birlesik16 @ efd712b071 (yedek-mac-0101/birlesik16): AFRIKA B/C/D, KAYNAKNOT, KASA-SON, BRITANNICA1, HAVVA-BOSLUK içinde.

## Yapılmakta
- Yeni harita (koşu 1231b) dolgusu: 20:12'de 220/272 dilim; sonra birleştirme (~4 sa). Uyanış b55o0ip0e. Bitince inis1231b/dolgu_sonrasi.sh, tam denetle, görsel bakış, kapı --kuru, Emre onayı. Taban ~/atlas-inis-1231b (55ce728742); main 14ba14c102 merge edilecek.
- Birleştirici: İKİZ (27681017fb, GİRER) + main birleşiyor. Sırada TOPLU-KURAL, DEVLETSIZ1, İKİZ2.
- TOPLU-KURAL ece32fe97a (yedek toplu-kural): 2. denetim turunda.
- DEVLETSIZ1 67d09cff6f (yedek devletsiz1): ŞARTLI (Jan Mayen); düzeltmesi devletsiz2 dalının ilk commit'i.
- DEVLETSIZ2: UMIT 1-480 + EMRELIC 481-680 satırları düzeltiliyor (~/atlas-postit2-0101).
- İKİZ2 7de8aa748e (yedek ikiz2): denetimde. Kalan ~2.656 öbek (tahmin ~2.400 gerçek ikiz): denetim/IKIZ-ADAY2-0101.tsv, 41 hazır hüküm IKIZ-HAZIR2-0101.json.
- HAVVA: toprak değiştiren 1.066 kare (tek kol; ~03:00; %68'de DUR). KASA: kapsam boşlukları, önce Osmanlı 158. EMRELIC: devletsiz 481-580, 00:37'de TDV işi (hatırlatma 67df395d). UMIT boşta. LAB cevap vermiyor.

## Kararlar (01.01)
- Genel Hükûmet (Polonya 1939-45), Alsas-Mosel, Danzig, Vilnius: eski sahip + işgal taraması. Cezayir 3.7.1962. Sisam 24.7.1923'e dek Osmanlı tâbi, isg yunanistan 15.3.1913. Küba 1898-1902 isg abd. Caracas 5.7.1811. Batı Sahra: Sahra Cumhuriyeti + Fas isg (Emre'ye bildirildi, itiraz gelmedi). Musul: LOZAN-1223 kararı geçerli.
- Britannica: ilk 100 bitti; kalan 1.290 (~16 milyon token, ~11 sa) Emre'nin bedel kararına kadar BAŞLAMAZ.

## Emre'den beklenen
- Telefonda 1683 oynatma denemesi. Sabah yeni harita yayın onayı. Sonra: Baltık 1940-91 işgal taraması mı; Britannica bedeli.

## Haftalık kullanım
- 20:12'de %64; 1 Ocak tavanı %70 (Emre).
# GENEL koordinasyon notu: 01.01.2027 öğleden sonra (MACAIR 27 ARALIK-B)

Tavan bugün %70 (14:00 civarı %55). Main: ea2e7548b4. Yayın her pakette Emre'den ayrı onay ister.

## Paketler (yedek-mac-0101/ altında)
- hiz2 @ 06a71678a9: hızlanma + yaslanma yazısı + tâbi sınır çizgisi (Eflak 1458). Son kod denetiminde; sonra Emre'den yayın onayı.
- inis-1231b @ 55ce728742 (yerelde 3abead47b9): yeni haritanın inişi, dolgu hariç hazır, denetle çıkış 0. Dolgu sürüyor (b55o0ip0e bitişi bekliyor). Bitince: scratchpad/inis1231b/dolgu_sonrasi.sh, denetle, görüntüye bakış, Emre onayı.
- birlesik16 @ 0dcf3f62f3: ikinci yayın. Denetle çıkış 2, tek X 8k. Girenler: POSTIT, OSM, BATI, KUTSAL, DOGUASYA 3-5, Y1912, METIN A-C, kural, amasra, severin (app.js hariç), gd-asya, editor2, kurbit. Çeviri kuyruğu 3376, çeviri BİR kez en sonda.
- Sırada: OKYANUSYA (KASA + HAVVA bulguları düzeltiliyor), LAB4, UMIT'in GD Asya son 111 karesi, Afrika 1912+.

## Gezi bölüşümü
- KASA: Okyanusya ve Doğu Asya'nın son 20 karesi. HAVVA: Okyanusya payı, sonra Afrika listesi 19-270. EMRELIC: Afrika 271-525 (sondan başa); 02.01 00:30 sonrası TDV satırları. UMIT: GD Asya. Afrika listesi: d5458d2121 denetim/GEZI-AFRIKA1912-LISTE-UMIT-0101.tsv.
- 2 Ocak 09:00: HAVVA/UMIT/LAB eczane kısıtları döner.

## Kurallar (bugün)
- 1768 ölçütü ve kukla devlet kuralı VERI-YAPISI.md'de (birlesik16).
- Atlasın boşluğu okura tarihî iddia diye yazılmaz ("belirsiz", "sahipsiz", "kesin değil" yalnız kaynak öyle diyorsa).
- Yeni madde kimliği alırken bütün yedek-mac-0101 dallarında boş olanı kullan.
- kur/bit ile s: çelişirse motor dilimi yok sayar: arac/kur_bit_tara.py (birlesik16) çıkış 0 olmalı.
# GENEL — 1 Ocak 2027 10:25 — MACAIR 27 ARALIK-B (güncel genel koordinatör)

Bugünün kullanım tavanı %70 (Emre, yalnız bugün); 10:23'te %47. Eczane bugün kapalı: HAVVA/UMIT/LAB tam güç. 2 Ocak 09:00'da eczane kısıtları döner.

## Yapılan
- YAYINDA (07:49, main ea2e7548b4): hızlı renklenme, telefonda iki donma, boş karo.
- İkinci yayın paketi: origin/yedek-mac-0101/birlesik16 @ dc97abb786. Gece paketleri + bugün: genel kusur, Doğu Asya (Çin), 1850-1911, Asya ikizleri, LAB3, borç-0101b, İtalya, Tahiti, POSTIT3, borç-0101c. Tam denetle e37d30e80d'de çıkış 2 (tek ✗ eski 8k). dc97abb786'da tam denetle KOŞMADI.
- Mac'te 15 bitmiş çalışma kopyası kaldırıldı (dalları origin'de).

## Yapılmakta
- Koşu 1231b (~/atlas-kosu-1231b.noindex): 10:02'de devlet 1461/2306; bitiş tahmini 1 Ocak 20:00 – 2 Ocak sabah. Bitince iniş zinciri ceviri-0101 (06ab485dbe) + main üstüne.
- Mac düzelticileri: BATI2 (~/atlas-italya-0101, dal duzelt-bati2-0101), DOGUASYA2 (~/atlas-dogu-asya-0101, dal duzelt-dogu-asya2-0101), POSTIT2 (~/atlas-postit2-0101, denetim listesi kapatılıyor).
- Site hızı: origin/yedek-mac-0101/hiz2 @ d68d99f8c1 (önce görünen alan). Mac'te bağımsız denetimde, HAVVA eski/yeni ölçüyor. Temizse Emre'den yayın onayı istenecek.
- KASA: Batı Avrupa'nın 16 küçük künyesi, Doğu Asya'nın baştaki 18 devleti, sonra Okyanusya 323.
- HAVVA: Balkanlar + İran-Ortadoğu 1912+, sonra Doğu Asya'nın son 34 devleti (chuzan-krallik … kenmu).
- UMIT: Güneydoğu Asya 508, sonra 1912+ Afrika'nın tamamı (492 kare).
- EMRELIC: duzelt-borc-0101d (B-TOPLA 92 + B-GUN 21). Çekim yok (bellek).
- LAB: duzelt-lab4-0101 (4 ikiz, 4 borç, zayıf kaynaklı maddeler). Çekim yok (bellek).

## Yapılacak
- HAVVA'nın 1912+ satırları (G. Asya, Amerika, İberya, Balkanlar, İran) tek düzeltme paketi; UMIT GD Asya + Afrika 1912+ paketi.
- İçerik tamamlanınca: çeviri (kuyruk 1630 madde), bir kez; sonra Emre onayıyla ikinci yayın.
- Yeni harita yayına çıkınca: koşu bekleyen notlara bakıp arşiv; 41 boyasız nokta; sonra `/devir tam`.
- TDV 2 Ocak 00:30'dan sonra: Berka 1517-1551, Cerbe 1347, TDV bekleyen borçlar.

## Kararlar (Emre, 1 Ocak)
- Tahiti 1842-1880 ayrı ülke, Fransa himayesinde.
- Kabul edilen varsayılan: abonelikli beş site (JSTOR, Cambridge, Oxford, Brill, MUSE) Claude'a kapalı.

## Emre'den beklenen
- Telefonda donma ve yeni ekran (11:07 hatırlatması).
- Sonra: hızlandırma yayını onayı, yeni harita yayını onayı.
# GENEL durum — 01.01.2027 07:50 — MACAIR 27 ARALIK-B (genel koordinatör)

Emre 02:22'de yattı: "sabaha kadar kontrol sende, bütün bilgisayarları kullan, tüm dünyayı kontrol et"; diskte yer açma izni verdi. YAYIN ONAYI VERMEDİ.

## Sabah Emre'ye sorulacak
1. Sabah yayını: `yayin-sabah2-0101` 22d97b9e84 (~/atlas-karo-0101) = b344c29068 (hızlı renklenme + telefon donma düzeltmesi) + boş karo düzeltmesi (js/kiyi.js tolerance 0). Kapı --kuru çıkış 0 (04:04). Yedek seçenek: `yayin-sabah-0101` b344c29068. Kalan kusurlu karolar: B-KIYI-KARO-0101.
2. LAB'da çekimi yeniden başlatma izni (bellek kritik düşünce Claude Code durdurdu).
3. Telefon ekranını beğendi mi (11:07 hatırlatması). 4. Tahiti 1842-1880 himaye (acelesiz). 5. Abonelikli beş site kapalı kalsın mı.

## İlk yayın (yeni harita bekliyor)
birlesik15 33d65c0b80 + çeviri = `yedek-mac-0101/ceviri` 06ab485dbe (~/atlas-ceviri-0101; 29 dil, açık borç 0, paket + damga hazır). Koşu 1231b bitince iniş zinciri bunun üstüne. Bitiş uyanışı b55o0ip0e.

## İkinci yayın: birlesik16 3830861604 (yedekli, içerik TAMAM)
BATI, Dogu Avrupa, Amerika, Guney Asya (1850 oncesi), Afrika3 ve LAB fe36bdfdaf dahil bütün paketler içinde. Tam denetle çıkış 2, tek ✗ eski 8k (07:47). Çeviri kuyruğu 1152 madde + 52 künye: bilerek ertelendi (kullanım uygunsa). Harita değişiklikleri 1231b'ye yetişmedi; 1231b'den sonraki ilk tam koşuda görünür.
Girmeyecek: kamera kodu 1221fd3246 (kusur çekim aracındaymış).

## Makineler
KASA Doğu Avrupa, sonra İtalya · HAVVA Güney Asya + Amerika · UMIT Afrika · LAB durdu (kalan kare listesi gezi-dogu-asya-0101 dalında; metin kolunda 41 ikiz + 41 iç not bekliyor) · EMRELIC durdu (⑱'den 148 satır borçta). Yeni Opus araştırması yok. 08:25'te HAVVA/UMIT/LAB ağır işi durdurur.
Kullanım 07:38'de %41, Cuma tavanı %46.

## Mac diski: 39 biten worktree silindi (dallar origin'de), 60 GB boş. Eski koşu klasörlerine (~90 GB) dokunulmadı.

## Kapalı siteler
TDV (02.01 00:30'a kadar), dergipark.org.tr (02.01 sabahı, seyrek), iranicaonline, core.ac.uk, palestine-studies, ora.ox.ac.uk, hls-dhs-dss, revistas.uma.es, state.gov arşivi, nationalarchives.gov.uk, qdl.qa, researchgate, un-ilibrary, ojs.inz.si, dspace.library.uu.nl, anpuh.org.br, durham.ac.uk (403); uni-muenster, digi.ub.uni-heidelberg, dumas.ccsd.cnrs.fr, ueaeprints (robot); JSTOR, Cambridge, Oxford, Brill, MUSE (izin yok).
# GENEL durum — 01.01.2027 04:05 — MACAIR 27 ARALIK-B (genel koordinatör)

Emre 02:22'de yattı: "sabaha kadar kontrol sende, bütün bilgisayarları kullan, tüm dünyayı kontrol et"; diskte yer açma izni verdi. YAYIN ONAYI VERMEDİ.

## Sabah Emre'ye sorulacak
1. Sabah yayını: `yayin-sabah2-0101` 22d97b9e84 (~/atlas-karo-0101) = b344c29068 (hızlı renklenme + telefon donma düzeltmesi) + boş karo düzeltmesi (js/kiyi.js tolerance 0). Kapı --kuru çıkış 0 (04:04). Yedek seçenek: `yayin-sabah-0101` b344c29068. Kalan kusurlu karolar: B-KIYI-KARO-0101.
2. LAB'da çekimi yeniden başlatma izni (bellek kritik düşünce Claude Code durdurdu).
3. Telefon ekranını beğendi mi (11:07 hatırlatması). 4. Tahiti 1842-1880 himaye (acelesiz). 5. Abonelikli beş site kapalı kalsın mı.

## İlk yayın (yeni harita bekliyor)
birlesik15 33d65c0b80 + çeviri = `yedek-mac-0101/ceviri` 06ab485dbe (~/atlas-ceviri-0101; 29 dil, açık borç 0, paket + damga hazır). Koşu 1231b bitince iniş zinciri bunun üstüne. Bitiş uyanışı b55o0ip0e.

## İkinci yayın: birlesik16 5fb3e38bfe (yedekli, içerik TAMAM)
BATI 57a953fcb3 ve LAB fe36bdfdaf dahil bütün paketler içinde. Tam denetle çıkış 2, tek ✗ eski 8k (03:52). Çeviri kuyruğu 865 madde + 28 künye: bilerek ertelendi (kullanım uygunsa). Harita değişiklikleri 1231b'ye yetişmedi; 1231b'den sonraki ilk tam koşuda görünür.
Girmeyecek: kamera kodu 1221fd3246 (kusur çekim aracındaymış).

## Makineler
KASA Doğu Avrupa, sonra İtalya · HAVVA Güney Asya + Amerika · UMIT Afrika · LAB durdu (kalan kare listesi gezi-dogu-asya-0101 dalında; metin kolunda 41 ikiz + 41 iç not bekliyor) · EMRELIC durdu (⑱'den 148 satır borçta). Yeni Opus araştırması yok. 08:25'te HAVVA/UMIT/LAB ağır işi durdurur.
Kullanım ~03:30'da %37, Cuma tavanı %46.

## Mac diski: 39 biten worktree silindi (dallar origin'de), 60 GB boş. Eski koşu klasörlerine (~90 GB) dokunulmadı.

## Kapalı siteler
TDV (02.01 00:30'a kadar), dergipark.org.tr (02.01 sabahı, seyrek), iranicaonline, core.ac.uk, palestine-studies, ora.ox.ac.uk, hls-dhs-dss, revistas.uma.es, state.gov arşivi, nationalarchives.gov.uk, qdl.qa, researchgate, un-ilibrary, ojs.inz.si, dspace.library.uu.nl, anpuh.org.br, durham.ac.uk (403); uni-muenster, digi.ub.uni-heidelberg, dumas.ccsd.cnrs.fr, ueaeprints (robot); JSTOR, Cambridge, Oxford, Brill, MUSE (izin yok).
# GENEL durum — 01.01.2027 03:15 — MACAIR 27 ARALIK-B (genel koordinatör)

Emre 02:22'de yattı: "sabaha kadar kontrol sende, bütün bilgisayarları kullan, tüm dünyayı kontrol et"; diskte yer açma izni verdi. YAYIN ONAYI VERMEDİ.

## Sabah Emre'ye sorulacak
1. Sabah yayını: `yayin-sabah-0101` b344c29068 (~/atlas-cizim-0101; hızlı renklenme 7dfc522c23 + telefon donma düzeltmesi f7a5220420). Kapı --kuru çıkış 0 (denetle 0, denetle_yayin 0). Boş karo kusuru (HAVVA, Newfoundland 1829-06-06) inceleniyor: ~/atlas-karo-0101; sonuç yayını etkileyebilir.
2. Telefon ekranını beğendi mi (11:07 hatırlatması). 3. Tahiti 1842-1880 himaye (acelesiz). 4. Abonelikli siteler: JSTOR ve MUSE EMRELIC'te robot doğrulaması çıkardı, durduruldu.

## İlk yayın (yeni harita bekliyor)
birlesik15 33d65c0b80 + çeviri = `yedek-mac-0101/ceviri` 06ab485dbe (~/atlas-ceviri-0101; 29 dil, açık borç 0, paket + damga hazır). Koşu 1231b bitince iniş zinciri bunun üstüne. Bitiş uyanışı b55o0ip0e.

## İkinci yayın: birlesik16 7b4c448ab9 (yedekli)
İçinde: Afrika2, Balkan-Doğu metin, Afrika metin, Fransa, odak, post-it, f7a5220420, zayıf kaynak, Balkan birleşik (harita + Fetret + topraksız), gizli borç, İran, Osmanlı. Tam denetle çıkış 2, tek ✗ eski 8k. Çeviri kuyruğu 677 madde + 27 künye: çeviri, BATI ve LAB da girince BİR kez yapılacak.
Girecek: BATI 50478e14b9 (denetimde) · LAB duzelt-anadolu-bati-0101 (son küçük şartlar LAB'da; 36 ortak kayıt önerisi scratchpad/lab-ab-denetim/c/cakisma-oneri.tsv; Sakız'da kalan m-011455; m-024370'in "Bursa 1410"u m-009252'ye).
Girmeyecek: kamera kodu 1221fd3246 (kusur çekim aracındaymış).

## Makineler
KASA Doğu Avrupa 199 → İtalya 514 · HAVVA Güney Asya + Amerika (1.381 kare, 292 kesin hata) · UMIT Afrika ~400 · LAB Doğu Asya (Ming bakılıyor, Qing çekiliyor), metin kolu bekliyor (41 ikiz + 41 iç not) · EMRELIC durdu (⑱'den 148 satır borçta). Yeni Opus araştırması yok. 08:25'te HAVVA/UMIT/LAB ağır işi durdurur.
Kullanım 03:14'te %36, Cuma tavanı %46.

## Mac diski: 39 biten worktree silindi (dallar origin'de), 60 GB boş. Eski koşu klasörlerine (~90 GB) dokunulmadı.

## Kapalı siteler
TDV (02.01 00:30'a kadar), dergipark.org.tr (02.01 sabahı, seyrek), iranicaonline, core.ac.uk, palestine-studies, ora.ox.ac.uk, hls-dhs-dss, revistas.uma.es, state.gov arşivi, nationalarchives.gov.uk, qdl.qa, researchgate, un-ilibrary, ojs.inz.si, dspace.library.uu.nl, anpuh.org.br, durham.ac.uk (403); uni-muenster, digi.ub.uni-heidelberg, dumas.ccsd.cnrs.fr, ueaeprints (robot); JSTOR, Cambridge, Oxford, Brill, MUSE (izin yok).
# GENEL durum — 01.01.2027 ~02:30 — MACAIR 27 ARALIK-B (genel koordinatör)

## Emre'nin son istekleri
- 01:40: sabaha kadar bütün bilgisayarlarda gez + not + araştır + düzelt + denetle; dünya bitsin.
- Tahiti 1842-1880 himaye sorusu SORULDU, cevap yok (varsayılan: değişmedi).
- Abonelikli beş site (JSTOR, Cambridge, Oxford, Brill, MUSE) Claude'a KAPALI: JSTOR şartları otomatik veri çıkarmayı yasaklıyor. Kütüphane izni gelene kadar kapalı kalsın mı sorusu SORULDU, cevap yok. TDV'ye 02.01 00:30'a kadar istek yok.

## İlk yayın (yeni harita bekliyor)
- birlesik15 DONUK: 33d65c0b80 (yedek-mac-0101/birlesik15). Çeviri: ~/atlas-ceviri-0101 (00d70b08f6, İngilizce işlendi); 28 dil scratchpad/ceviri0101b, dört Sonnet. Bitince: ceviri_yenile topla, denetim, İngilizcenin 3 değişen maddesi (en_* parçası), commit, birleştir.
- Koşu 1231b sürüyor (02:00'de 514/2306 devlet); bitiş uyanışı b55o0ip0e.

## İkinci yayın: birlesik16 (~/atlas-birlesik16-0101, 37749ef16b+)
Katılan: Afrika2, Balkan-Doğu metin, Afrika metin, Fransa. Kuyrukta: odak a05e575ab6, post-it 96e67d9d2e. Denetim/düzeltme sürenler: balkan-harita (ŞARTLI, düzeltici), topraksız (GİRMEZ, düzeltici), LAB 3fa2f1b370 (denetimde), zayıf kaynak 65769fc00 (denetimde), İran (düzeltici, ~/atlas-iran-0101), kamera kodu (~/atlas-kamera-0101), yayin-cizim-0101 (denetimde; 15+7 post-it buna bağlı).

## İçerik kararları (bu gece)
Matamba 1915 dolayı; Kilve 1505-12 Portekiz; Akçahisar 1431'den d:; Yanya 1348; Girit 6 Eylül 1669; Süleyman Rumeli 20 Ağustos 1402; Rovine 17 Mayıs 1395; Kara Mahmud 3 Ekim 1796; Galata 1 Haziran 1453; 1463 savaşı 28 Temmuz; Şehrizor doğrudan Osmanlı (Baban değil); Sırp Voyvodalığı ayrı boyanmaz; Urmiye geniş kıyı (motor değişikliği, sonraki koşu).

## Makineler
KASA Portekiz → Doğu Avrupa 199 → İtalya 514 (Mac sondan alacak) → Batı Avrupa kalanı · HAVVA Güney Asya 720 + Amerika 521, sonra K. Afrika 59, 1850-1911 329, 1912+ 952 · UMIT Afrika ~410 → GD Asya → Okyanusya · LAB Doğu Asya 663 + Batı Avrupa/Asya metin · EMRELIC ⑱ borç kaynakları, ⑰ gizli 83. HAVVA/UMIT/LAB 08:30'da ağır işi durdurur. Haftalık kullanım 02:00'de %31 (Cuma tavanı %46).

## Post-it: 207 açık (119 koşu, 20 yayın, 11 arşive aday, 19 denetim, 37 çözülmedi, 1 karar verildi). denetim/POSTIT-DURUM-0101.tsv @ postit-toplu-0101.
# GENEL durum — 01.01.2027 gece — MACAIR 27 ARALIK-B (genel koordinatör)

## Yayında (main)
- 3b7e1350, r23302: yeni telefon ekranı (tek alt satır), yaklaşık il bilgisi, aynı gün şeridi kalktı.
- Bekleyen küçük düzeltme: arayuz-mobil-dondurme-0101 f7a5220420 (Emre telefonla bakınca sorulacak, hatırlatma 11.07).

## Birleşik paket (yayın onayı YOK; yeni haritayla çıkar)
- birlesik15-3112 73fd63a412 (Mac yerel; eski yedek origin/yedek-mac-0101/birlesik15 7efb71e98d). Denetle tek ✗ 8k.
- İçinde: listeler, Amerika, Afrika 1, Kırım, LAB 1-2, Hicaz, Osmanlı, Orta Avrupa, Kuzey, İberya-Asya, odak. DONDU: sonrakiler ikinci yayına.
- Çeviri: ceviri-0101 (~/atlas-ceviri-0101, paketler yenilendi); 29 yayın dili, dil başına ~730 metin; parçalar scratchpad/ceviri0101. ro/hu/sr/uz/he UYGULANMAZ.

## İkinci yayına hazırlananlar
- duzelt-afrika2-0101, duzelt-fransa-0101 (Mac yardımcıları), duzelt-balkan-dogu-0101 (EMRELIC), duzelt-anadolu-bati-0101 (LAB), Balkanlar harita + Fetret kimliği (HAVVA bitirince), odak eki 27 satır.
- Her paket bağımsız Opus denetiminden geçer.

## Koşu
- 1231b sürüyor (taban 882b728a1), tahmin 2 Ocak sabah-öğle. Bitince iniş + tam denetle + Emre onayı. Sonraki koşu MOTOR_DOLGU_KBK=1.

## Makineler
- KASA İngiltere haritası · HAVVA Balkanlar 1850 öncesi (08:30 durur) · UMIT Afrika sondan (08:30) · EMRELIC Balkan+Doğu Avrupa metin işleme · LAB Anadolu+Batı Avrupa metin işleme.
- TDV sitesi 403: 02.01 00:30'a kadar istek yok. 403/429 veren siteye ikinci istek yok.
- Mac koşudan sonra: İtalya 771, Asya+Okyanusya ~2680 kare (önce eleme).

## Emre'den beklenen
- Telefon ekranına bakış · LAB'daki KASA 1-55 kararı (önerim: borçta kalsın).
## 31.12.2026 21:15 eki (MACAIR 27 ARALIK-B) — GÜNCEL
- (Alttaki 20:40 notu yanlışlıkla iki kez basıldı; ikisi aynı.)
- DEVİR: Emre'ye öneri: 1231b inip yayına çıkınca `/devir tam`; bağlam önce dolarsa beklemeden devir.
- KOŞU 1231b: eskiden takılan ön geçişi 20:46'da geçti (1s 16dk), Yabancı devlet gövdelerinde. Mac fişte.
- "11 Emre kararı" YANLIŞTI: 11 karar:emre notunun hiçbiri Emre'yi beklemiyor (etiket bayat). #350/#351 MOTOR_DOLGU_KBK sonraki koşuda 1 (Emre kuralı 21.12).
- KIRIM: duzelt-kirim-cerkez-3112 60df230be (~/atlas-kirim-3112), denetim GİRER ŞARTLI. TDV «Çerkezler»in 1480/1484 cümlesi birebir okunmadı (403), borçta.
- İKİZ: duzelt-listeler-3112 086ff9464, 333 madde silindi, bağımsız denetimde. LAB duzelt-lab-3112, Amerika+İberya+Mainz/Cenevre/Banská duzelt-amerika-3112, Afrika duzelt-afrika-3112 işleniyor (Mac'te ~/atlas-<ad>-3112, itilmedi). Sonra birleştir, ayrı denetim, çeviri.
- ŞEHİR/İL: gizlilik metnini Emre bu ekranda onayladı. Cihaz-tanıma oturumu yayına hazırlıyor; YAYIN onayı ayrıca istenecek. Yayında izin herkese yeniden sorulur.
- KASA: Kuzey Avrupa öbek 1 bitti; Norveç 19.02.1814 beyanlı istisna kalır; Læsø, Anholt noktası ve Jutland 1627-29 isg yazılacak. LAB 181 kaynak satırı · EMRELIC Osmanlı 2962 madde metin · HAVVA Afrika baştan, UMIT sondan (08:30'da durur).
- Kullanım %14 (21:00; tavan Per 25, Cum 46).

## 31.12.2026 20:40 durumu (MACAIR 27 ARALIK-B) — GÜNCEL
- YAYIN: main 3b285879a (323 olay yeri odağı, 18:15 canlı).
- KOŞU: 1231 durduruldu (MOTOR_BIT_DEVIR gün başı ~20-40 sn). **1231b 19:09:49'da başladı**: ~/atlas-kosu-1231b.noindex, taban 882b728a1 (birlesik14-3112), beklenen bitiş 01.01 21:00-23:00. Bitince KOSU-YAYIN inişi hemen; 1947 hatları (Değişmez 8k) yeniden ölçülür. Motor dosyaları main'de DEĞİL: paket main'e ancak koşu bitince girer.
- birlesik14-3112 (~/atlas-birlesik14-3112, itilmedi): viki-dilim + viki-madde + gezi-dokum + KASA post-it altılısı + kafkas/habsburg (denetlendi) + paris1947 + hızlı motor. Denetle: tek ✗ 8k (1947).
- ÜSTÜNE: duzelt-listeler-3112 (~/atlas-listeler-3112, 55ec9bc47; denetim GİRER ŞARTLI). Opus ajanı şimdi şartları kapatıyor + 356 uyarısız ikizi birleştiriyor (IKIZ-HUKUM-3112.tsv). Sonra: ayrı Opus denetimi → 102+ madde çevirisi → haritayla aynı yayın.
- ÇİZİM: 30.12'de yazılıp main'e girmemiş yaslama-hiz-3012 (cizim-3012'yi içerir) ~16 notu kapatır; Opus ajanı ~/atlas-cizim-3112 dalı yayin-cizim-3112'de ölçüyor. Motor dosyasına dokunmaz: koşu beklemeden yayınlanabilir, yayın onayı Emre'den.
- NOTLAR (202 açık): 117 çözülmüş+harita bekliyor, 17 çözülmüş+beklemiyor (648 650 652 653 662 667 mutabık: görüntü bakıp arşiv; 638 657 658 664 673 675 707 708 717 720 722 denetim), 57'nin hükmü hazır (denetim/NOT-HUKUM-LAB-3112.tsv, NOT-HUKUM-EMRELIC-3112.tsv), 11 karar:emre (337 338 340 345 350 351 357 469 501 508 641): Emre'ye sorulup sorulmayacağı cevap bekliyor.
- MAKİNELER: KASA Orta Avrupa (15 künye kaldı, 145 kesin) → kuzey-avrupa → anadolu 1880+ · HAVVA Afrika haritası (1912 öncesi 801 kare; modern kareler çizim düzeltmesinden sonra) · EMRELIC Amerika eleme → Osmanlı'nın kendi maddeleri metin · LAB dört bölge DUZELTME-HAZIR-LAB + IKIZ-HUKUM-LAB · UMIT Afrika DUZELTME-HAZIR/IKIZ (haritası kapandı: bellek; itme onayı Emre'de).
- SIRADAKİ DÜZELTME: İberya (Río Salado 1340 başlığı, m-026007 1707, m-039706 odak), KASA Orta Avrupa 145, EMRELIC gezi 82+12, Amerika/Afrika/LAB hazır listeleri. Mainz 1792-1801, Cenevre 15.04.1798, Banská Bystrica 1944 isg eksik.
- İKİNCİ KOŞU LİSTESİ: denetim/MOTOR-LISTE-3012.md (saksonya-albertin, hessen-kassel denetlenecek, Chaco, Anhalt künyeleri).
- KUSUR: odak kamerası çok uzak kalıyor (1592 İmjin'de Kore kenarda; Nassau z3.2). Ayrı iş.
- Kullanım %12 (tavan Per 25, Cum 46). Koordinatör devri yeni üretim oturunca yapılacak.

## 31.12.2026 20:40 durumu (MACAIR 27 ARALIK-B) — GÜNCEL
- YAYIN: main 3b285879a (323 olay yeri odağı, 18:15 canlı).
- KOŞU: 1231 durduruldu (MOTOR_BIT_DEVIR gün başı ~20-40 sn). **1231b 19:09:49'da başladı**: ~/atlas-kosu-1231b.noindex, taban 882b728a1 (birlesik14-3112), beklenen bitiş 01.01 21:00-23:00. Bitince KOSU-YAYIN inişi hemen; 1947 hatları (Değişmez 8k) yeniden ölçülür. Motor dosyaları main'de DEĞİL: paket main'e ancak koşu bitince girer.
- birlesik14-3112 (~/atlas-birlesik14-3112, itilmedi): viki-dilim + viki-madde + gezi-dokum + KASA post-it altılısı + kafkas/habsburg (denetlendi) + paris1947 + hızlı motor. Denetle: tek ✗ 8k (1947).
- ÜSTÜNE: duzelt-listeler-3112 (~/atlas-listeler-3112, 55ec9bc47; denetim GİRER ŞARTLI). Opus ajanı şimdi şartları kapatıyor + 356 uyarısız ikizi birleştiriyor (IKIZ-HUKUM-3112.tsv). Sonra: ayrı Opus denetimi → 102+ madde çevirisi → haritayla aynı yayın.
- ÇİZİM: 30.12'de yazılıp main'e girmemiş yaslama-hiz-3012 (cizim-3012'yi içerir) ~16 notu kapatır; Opus ajanı ~/atlas-cizim-3112 dalı yayin-cizim-3112'de ölçüyor. Motor dosyasına dokunmaz: koşu beklemeden yayınlanabilir, yayın onayı Emre'den.
- NOTLAR (202 açık): 117 çözülmüş+harita bekliyor, 17 çözülmüş+beklemiyor (648 650 652 653 662 667 mutabık: görüntü bakıp arşiv; 638 657 658 664 673 675 707 708 717 720 722 denetim), 57'nin hükmü hazır (denetim/NOT-HUKUM-LAB-3112.tsv, NOT-HUKUM-EMRELIC-3112.tsv), 11 karar:emre (337 338 340 345 350 351 357 469 501 508 641): Emre'ye sorulup sorulmayacağı cevap bekliyor.
- MAKİNELER: KASA Orta Avrupa (15 künye kaldı, 145 kesin) → kuzey-avrupa → anadolu 1880+ · HAVVA Afrika haritası (1912 öncesi 801 kare; modern kareler çizim düzeltmesinden sonra) · EMRELIC Amerika eleme → Osmanlı'nın kendi maddeleri metin · LAB dört bölge DUZELTME-HAZIR-LAB + IKIZ-HUKUM-LAB · UMIT Afrika DUZELTME-HAZIR/IKIZ (haritası kapandı: bellek; itme onayı Emre'de).
- SIRADAKİ DÜZELTME: İberya (Río Salado 1340 başlığı, m-026007 1707, m-039706 odak), KASA Orta Avrupa 145, EMRELIC gezi 82+12, Amerika/Afrika/LAB hazır listeleri. Mainz 1792-1801, Cenevre 15.04.1798, Banská Bystrica 1944 isg eksik.
- İKİNCİ KOŞU LİSTESİ: denetim/MOTOR-LISTE-3012.md (saksonya-albertin, hessen-kassel denetlenecek, Chaco, Anhalt künyeleri).
- KUSUR: odak kamerası çok uzak kalıyor (1592 İmjin'de Kore kenarda; Nassau z3.2). Ayrı iş.
- Kullanım %12 (tavan Per 25, Cum 46). Koordinatör devri yeni üretim oturunca yapılacak.

## 31.12.2026 ek kararlar ve bekleyen iş
- ODAK işi: KASA dalı f60b09ced6 (yerel) denetim/ODAK-ADAY-3112.tsv: 1.182 savaş/işgal/toprak + 4.506; origin'e çıkınca MAC'te Opus, metin okuyarak düzeltir (ölçüt isabeti %65).
- Koşu 1231 inince ÖNCE bak: 1920-22 Zittau ve Jeseník-Olomouc hilal biçimli sahte dilimler (D hattı yaslaması şüphesi).
- Eksik nokta: Puck, Kartuzy, Tczew, Gdynia, Wejherowo (Danzig bütün kıyıyı kaplıyor).
- Versay: Alsas-Loren istisna (md. 51, 11.11.1918'den); Poznan isg: Polonya + d: 28.06.1919; Eupen günü ayrıca okunacak.
- Kart: 1945-55 Avusturya işgal bölgeleri, Abhazya, zakafkasya-sfsc, Derbent 1759-1806, Samoa 1914, Travemünde.

## 31.12.2026 15:00 durumu (MACAIR 27 ARALIK-B)
- YAYIN: main 3aac5cfad (yayin-0101 paketi + yönetimde "bu cihaz benim" + yeni takma adlar). Canlı doğrulandı.
- KOŞU 1231: MAC, 13:57'de başladı (taban 30cbfb126, ~/atlas-kosu-1231.noindex), beklenen bitiş 01.01 ~14:15. Bitince KOSU-YAYIN iniş zinciri hemen. KBK=0, KIRINTI=0.
- DENETİM DÜZENİ (Emre): Sonnet gezer, Opus düzeltir, ayrı temiz Opus denetler, Fable yalnız kritikte. Dal gezi-dokum-2912 (24f788632): DENETIM-ANAYASASI + GEZI-DOKUM-3112.csv + GEZI-DEVLETLER-3112.tsv.
- GEZİ PAYI: KASA Kafkasya bitti (80 kesin), Habsburg kalanı bitti (21), Orta Avrupa sürüyor · EMRELIC anadolu, kuzey-avrupa, guneydogu-asya, okyanusya · HAVVA 19:06'dan sonra İberya/Balkan/İran/Arap/Amerika · UMIT 19:12'de "başla" bekler (Afrika, 1366 madde) · LAB metin: orta-asya+sibirya okundu, sonra guney-asya+dogu-asya. Listeler yerel; itme onayı Emre'den kendi ekranlarında.
- KARAR: Trento/Trieste/Pula/Zadar: Kasım 1918'den antlaşma imzasına kadar isg: İtalya, d: antlaşma gününde.
- SÜREN: açılış hızı (dal acilis-hizi-3112, ~/atlas-acilis-3112, yayın Emre'ye sorulacak) · şehir bilgisi (dal claude/ziyaret-sehir-3112; Emre'nin ölçüm SQL'i ve gizlilik metni onayı bekleniyor).
- SONRAKİ PAKET: duzelt-viki-dilim-3112 + duzelt-viki-madde-3112 (çeviri + tam denetle), gezi düzeltmeleri.

## 31.12.2026 00:15 - GECE YAYINI CIKTI (MACAIR 27 ARALIK-B)

- **YAYINDA:** main 5a5515234 (birlesik10); kronoatlas.com main ile ayni, 00:12. Canli goz kontrolu a0f377 ajaninda.
- **SIRADA:** birlesik12-3112 67028feff KAPANDI (kapidan once uretim demeti + denetle_yayin; origin/main birlestirilecek). birlesik13-3112 b15bc7736 ustune duzelt-isvec-3112 331f9d760 + kamera-lejant-3112 5feb5a1ad aliniyor, tam denetle sonra ceviri (26+9 madde) ve Fable (kamera kodu).
- Fable not hukumleri notlara yaziliyor (a821 ajani). Haftalik hak sifirlandi (%0; Persembe tavani %25). KOSU ONAYI henuz SORULMADI.

## 30.12.2026 22:00 - gece yayini hazir, birlesik12 kapandi (MACAIR 27 ARALIK-B)

- **GECE YAYINI (00:04):** yerel dal yayin-3112 4ac57f428, ~/atlas-yayin-3112 (birlesik10 5df9172fd + uretilenler; kuru kapi 0; origin/main'den 0 geride). Komut: `cd ~/atlas-yayin-3112; PATH=$HOME/atlas-venv/bin:$PATH ~/atlas-venv/bin/python3 arac/push_kapisi.py --kim "MACAIR 27-B" --uretilen-onay "yayin-3112: devirler.js uret_devirler ile veriden tazelendi"`. Yayindan sonra 11 kasif guzergahinin kamerasi gozle bakilacak.
- **SONRAKI PAKET: birlesik12-3112 67028feff (origin'de, KAPANDI; birlesik11'i icerir).** Osmanli 1878-1923 (ilk 60 kare), Mora, Macar/Ceneviz, Rusya, Lehistan, Kirim/Orda, Iberya. Tam denetle 0 (476b34848'de; ustune yalniz ceviri girdi), 29 dil ceviri borcu 0, hepsi Fable'dan gecti. Kapidan once: uretim demeti (petek_govde coz-c -> devirler -> kronoloji_sira -> paketle yenile -> damga; topla KOSULMAZ) + denetle_yayin.
- **birlesik13-3112 13a95c83e (origin'de, acik):** yer isareti (js/app.js, bagli yer 1368 -> 0; Fable GIRER). birlesik12'nin cevirili ucunu almasi gerek. Siradaki: duzelt-fransa-3112 (Opus yaziyor), Osmanli 1914-1923'un kalan ~200 karesi (scratchpad/osmanli6), Isvec/Hollanda/Papalik (HAVVA, gezi-isvec-3112).
- **Kosu girdisi:** paris1947-3112 5d7ff94ba (yerel; origin'de 2b6498a71). birlesik12 icinde. denetle 2: yalniz D8 korluk 18 hat (kosudan sonra olculur), ihlal yok. KOSU ONAYI YOK, yayindan sonra Emre'ye sorulacak.
- **Notlar:** 45 not hukmu nota yazilmadi (yayindan sonra not.py denetci-hukum; DENETIM-KUYRUK.md).
- **Gezilmedi:** Gurcu kralliklari ve Kafkas'in kalani; yayinda olmayan maddeler (Iberya 160, Macar 16, Mora 11, Fransa/Britanya: gezi-fransa-3112 denetim/ listeleri); somurgeler.
- **Emre'de:** denetim raporu dallarini itme izni (yerel: ~/atlas-denetim1..7); kosu girdisinin yeni ucu (Yurutucu MAC Opus ekrani); KASA 6 not alma izni (KASA ekrani); kosu onayi.

## 31.12.2026 15:00 durumu (MACAIR 27 ARALIK-B)
- YAYIN: main 3aac5cfad (yayin-0101 paketi + yönetimde "bu cihaz benim" + yeni takma adlar). Canlı doğrulandı.
- KOŞU 1231: MAC, 13:57'de başladı (taban 30cbfb126, ~/atlas-kosu-1231.noindex), beklenen bitiş 01.01 ~14:15. Bitince KOSU-YAYIN iniş zinciri hemen. KBK=0, KIRINTI=0.
- DENETİM DÜZENİ (Emre): Sonnet gezer, Opus düzeltir, ayrı temiz Opus denetler, Fable yalnız kritikte. Dal gezi-dokum-2912 (24f788632): DENETIM-ANAYASASI + GEZI-DOKUM-3112.csv + GEZI-DEVLETLER-3112.tsv.
- GEZİ PAYI: KASA Kafkasya bitti (80 kesin), Habsburg kalanı bitti (21), Orta Avrupa sürüyor · EMRELIC anadolu, kuzey-avrupa, guneydogu-asya, okyanusya · HAVVA 19:06'dan sonra İberya/Balkan/İran/Arap/Amerika · UMIT 19:12'de "başla" bekler (Afrika, 1366 madde) · LAB metin: orta-asya+sibirya okundu, sonra guney-asya+dogu-asya. Listeler yerel; itme onayı Emre'den kendi ekranlarında.
- KARAR: Trento/Trieste/Pula/Zadar: Kasım 1918'den antlaşma imzasına kadar isg: İtalya, d: antlaşma gününde.
- SÜREN: açılış hızı (dal acilis-hizi-3112, ~/atlas-acilis-3112, yayın Emre'ye sorulacak) · şehir bilgisi (dal claude/ziyaret-sehir-3112; Emre'nin ölçüm SQL'i ve gizlilik metni onayı bekleniyor).
- SONRAKİ PAKET: duzelt-viki-dilim-3112 + duzelt-viki-madde-3112 (çeviri + tam denetle), gezi düzeltmeleri.

## 31.12.2026 00:15 - GECE YAYINI CIKTI (MACAIR 27 ARALIK-B)

- **YAYINDA:** main 5a5515234 (birlesik10); kronoatlas.com main ile ayni, 00:12. Canli goz kontrolu a0f377 ajaninda.
- **SIRADA:** birlesik12-3112 67028feff KAPANDI (kapidan once uretim demeti + denetle_yayin; origin/main birlestirilecek). birlesik13-3112 b15bc7736 ustune duzelt-isvec-3112 331f9d760 + kamera-lejant-3112 5feb5a1ad aliniyor, tam denetle sonra ceviri (26+9 madde) ve Fable (kamera kodu).
- Fable not hukumleri notlara yaziliyor (a821 ajani). Haftalik hak sifirlandi (%0; Persembe tavani %25). KOSU ONAYI henuz SORULMADI.

## 30.12.2026 22:00 - gece yayini hazir, birlesik12 kapandi (MACAIR 27 ARALIK-B)

- **GECE YAYINI (00:04):** yerel dal yayin-3112 4ac57f428, ~/atlas-yayin-3112 (birlesik10 5df9172fd + uretilenler; kuru kapi 0; origin/main'den 0 geride). Komut: `cd ~/atlas-yayin-3112; PATH=$HOME/atlas-venv/bin:$PATH ~/atlas-venv/bin/python3 arac/push_kapisi.py --kim "MACAIR 27-B" --uretilen-onay "yayin-3112: devirler.js uret_devirler ile veriden tazelendi"`. Yayindan sonra 11 kasif guzergahinin kamerasi gozle bakilacak.
- **SONRAKI PAKET: birlesik12-3112 67028feff (origin'de, KAPANDI; birlesik11'i icerir).** Osmanli 1878-1923 (ilk 60 kare), Mora, Macar/Ceneviz, Rusya, Lehistan, Kirim/Orda, Iberya. Tam denetle 0 (476b34848'de; ustune yalniz ceviri girdi), 29 dil ceviri borcu 0, hepsi Fable'dan gecti. Kapidan once: uretim demeti (petek_govde coz-c -> devirler -> kronoloji_sira -> paketle yenile -> damga; topla KOSULMAZ) + denetle_yayin.
- **birlesik13-3112 13a95c83e (origin'de, acik):** yer isareti (js/app.js, bagli yer 1368 -> 0; Fable GIRER). birlesik12'nin cevirili ucunu almasi gerek. Siradaki: duzelt-fransa-3112 (Opus yaziyor), Osmanli 1914-1923'un kalan ~200 karesi (scratchpad/osmanli6), Isvec/Hollanda/Papalik (HAVVA, gezi-isvec-3112).
- **Kosu girdisi:** paris1947-3112 5d7ff94ba (yerel; origin'de 2b6498a71). birlesik12 icinde. denetle 2: yalniz D8 korluk 18 hat (kosudan sonra olculur), ihlal yok. KOSU ONAYI YOK, yayindan sonra Emre'ye sorulacak.
- **Notlar:** 45 not hukmu nota yazilmadi (yayindan sonra not.py denetci-hukum; DENETIM-KUYRUK.md).
- **Gezilmedi:** Gurcu kralliklari ve Kafkas'in kalani; yayinda olmayan maddeler (Iberya 160, Macar 16, Mora 11, Fransa/Britanya: gezi-fransa-3112 denetim/ listeleri); somurgeler.
- **Emre'de:** denetim raporu dallarini itme izni (yerel: ~/atlas-denetim1..7); kosu girdisinin yeni ucu (Yurutucu MAC Opus ekrani); KASA 6 not alma izni (KASA ekrani); kosu onayi.

## 31.12.2026 00:15 - GECE YAYINI CIKTI (MACAIR 27 ARALIK-B)

- **YAYINDA:** main 5a5515234 (birlesik10); kronoatlas.com main ile ayni, 00:12. Canli goz kontrolu a0f377 ajaninda.
- **SIRADA:** birlesik12-3112 67028feff KAPANDI (kapidan once uretim demeti + denetle_yayin; origin/main birlestirilecek). birlesik13-3112 b15bc7736 ustune duzelt-isvec-3112 331f9d760 + kamera-lejant-3112 5feb5a1ad aliniyor, tam denetle sonra ceviri (26+9 madde) ve Fable (kamera kodu).
- Fable not hukumleri notlara yaziliyor (a821 ajani). Haftalik hak sifirlandi (%0; Persembe tavani %25). KOSU ONAYI henuz SORULMADI.

## 30.12.2026 22:00 - gece yayini hazir, birlesik12 kapandi (MACAIR 27 ARALIK-B)

- **GECE YAYINI (00:04):** yerel dal yayin-3112 4ac57f428, ~/atlas-yayin-3112 (birlesik10 5df9172fd + uretilenler; kuru kapi 0; origin/main'den 0 geride). Komut: `cd ~/atlas-yayin-3112; PATH=$HOME/atlas-venv/bin:$PATH ~/atlas-venv/bin/python3 arac/push_kapisi.py --kim "MACAIR 27-B" --uretilen-onay "yayin-3112: devirler.js uret_devirler ile veriden tazelendi"`. Yayindan sonra 11 kasif guzergahinin kamerasi gozle bakilacak.
- **SONRAKI PAKET: birlesik12-3112 67028feff (origin'de, KAPANDI; birlesik11'i icerir).** Osmanli 1878-1923 (ilk 60 kare), Mora, Macar/Ceneviz, Rusya, Lehistan, Kirim/Orda, Iberya. Tam denetle 0 (476b34848'de; ustune yalniz ceviri girdi), 29 dil ceviri borcu 0, hepsi Fable'dan gecti. Kapidan once: uretim demeti (petek_govde coz-c -> devirler -> kronoloji_sira -> paketle yenile -> damga; topla KOSULMAZ) + denetle_yayin.
- **birlesik13-3112 13a95c83e (origin'de, acik):** yer isareti (js/app.js, bagli yer 1368 -> 0; Fable GIRER). birlesik12'nin cevirili ucunu almasi gerek. Siradaki: duzelt-fransa-3112 (Opus yaziyor), Osmanli 1914-1923'un kalan ~200 karesi (scratchpad/osmanli6), Isvec/Hollanda/Papalik (HAVVA, gezi-isvec-3112).
- **Kosu girdisi:** paris1947-3112 5d7ff94ba (yerel; origin'de 2b6498a71). birlesik12 icinde. denetle 2: yalniz D8 korluk 18 hat (kosudan sonra olculur), ihlal yok. KOSU ONAYI YOK, yayindan sonra Emre'ye sorulacak.
- **Notlar:** 45 not hukmu nota yazilmadi (yayindan sonra not.py denetci-hukum; DENETIM-KUYRUK.md).
- **Gezilmedi:** Gurcu kralliklari ve Kafkas'in kalani; yayinda olmayan maddeler (Iberya 160, Macar 16, Mora 11, Fransa/Britanya: gezi-fransa-3112 denetim/ listeleri); somurgeler.
- **Emre'de:** denetim raporu dallarini itme izni (yerel: ~/atlas-denetim1..7); kosu girdisinin yeni ucu (Yurutucu MAC Opus ekrani); KASA 6 not alma izni (KASA ekrani); kosu onayi.

## 30.12.2026 22:00 - gece yayini hazir, birlesik12 kapandi (MACAIR 27 ARALIK-B)

- **GECE YAYINI (00:04):** yerel dal yayin-3112 4ac57f428, ~/atlas-yayin-3112 (birlesik10 5df9172fd + uretilenler; kuru kapi 0; origin/main'den 0 geride). Komut: `cd ~/atlas-yayin-3112; PATH=$HOME/atlas-venv/bin:$PATH ~/atlas-venv/bin/python3 arac/push_kapisi.py --kim "MACAIR 27-B" --uretilen-onay "yayin-3112: devirler.js uret_devirler ile veriden tazelendi"`. Yayindan sonra 11 kasif guzergahinin kamerasi gozle bakilacak.
- **SONRAKI PAKET: birlesik12-3112 67028feff (origin'de, KAPANDI; birlesik11'i icerir).** Osmanli 1878-1923 (ilk 60 kare), Mora, Macar/Ceneviz, Rusya, Lehistan, Kirim/Orda, Iberya. Tam denetle 0 (476b34848'de; ustune yalniz ceviri girdi), 29 dil ceviri borcu 0, hepsi Fable'dan gecti. Kapidan once: uretim demeti (petek_govde coz-c -> devirler -> kronoloji_sira -> paketle yenile -> damga; topla KOSULMAZ) + denetle_yayin.
- **birlesik13-3112 13a95c83e (origin'de, acik):** yer isareti (js/app.js, bagli yer 1368 -> 0; Fable GIRER). birlesik12'nin cevirili ucunu almasi gerek. Siradaki: duzelt-fransa-3112 (Opus yaziyor), Osmanli 1914-1923'un kalan ~200 karesi (scratchpad/osmanli6), Isvec/Hollanda/Papalik (HAVVA, gezi-isvec-3112).
- **Kosu girdisi:** paris1947-3112 5d7ff94ba (yerel; origin'de 2b6498a71). birlesik12 icinde. denetle 2: yalniz D8 korluk 18 hat (kosudan sonra olculur), ihlal yok. KOSU ONAYI YOK, yayindan sonra Emre'ye sorulacak.
- **Notlar:** 45 not hukmu nota yazilmadi (yayindan sonra not.py denetci-hukum; DENETIM-KUYRUK.md).
- **Gezilmedi:** Gurcu kralliklari ve Kafkas'in kalani; yayinda olmayan maddeler (Iberya 160, Macar 16, Mora 11, Fransa/Britanya: gezi-fransa-3112 denetim/ listeleri); somurgeler.
- **Emre'de:** denetim raporu dallarini itme izni (yerel: ~/atlas-denetim1..7); kosu girdisinin yeni ucu (Yurutucu MAC Opus ekrani); KASA 6 not alma izni (KASA ekrani); kosu onayi.

## 30.12.2026 18:55 - gece yayini birlesik10 (MACAIR 27 ARALIK-B)

- **Duzen (Emre 30.12):** Sonnet gezer, Opus arastirip duzeltir, Fable denetler. Kosu ve main kapisi Persembe 00:00'a dek beklemede.
- **GECE YAYIN ADAYI: birlesik10-3112 5df9172fd (origin'de; birlesik9'u icerir).** denetle 0, denetle_yayin 0, tarayici ve oynatma 0 hata, ceviri borcu 0; Fable: duzeltmeler ve 20 ceviri ornegi temiz. Yayin demeti yayin-3112 dalinda hazirlaniyor (petek_govde coz-c -> devirler -> kronoloji_sira -> paketle yenile -> damga; topla KOSULMAZ). Yedek: birlesik9-3012 639175233.
- **Asama 6 (birlesik11-3112):** kaynak-temizlik, gezi-komsu, Balkan Harbi (osmanli8), Eflak-Bogdan-Dobruca 1848-57 (osmanli9) girdi, hepsi Fable'dan gecti; tam denetle kosuyor. Son dal gezi-osmanli10-3112 (Soci, Assab, Obok, Mecelle, numarali adlar): Fable denetimi YAPILMADI. Ceviri yok.
- **Motor girdisi:** paris1947-3112 37d2e407d (yerel, itilmedi; birlesik10 ustunde, denetle 2: D8 korluk 18 hat, kosudan sonra olculur). birlesik11 gelince ustune alinacak. Itme izni ve kosu onayi Emre'de.
- **Notlar:** 45 not denetlendi, 8 yanlis duzeldi; hukumler notlara henuz yazilmadi (not.py denetci-hukum yayinla gelir). Ayrinti DENETIM-KUYRUK.md.
- **Gezi:** Osmanli 1850-1913 Mac (son kareler cekiliyor), 1914-1923 KASA, Venedik/Habsburg bitti, Lehistan EMRELIC (yalniz bulgu; duzeltme Mac'te Opus). Mora ve Romanya sirada (LAB bellek yetersiz, baslamadi).
- **Emre'de:** denetim raporu dallarini itme izni; motor dali itme izni; gece kosu onayi.

## 30.12.2026 17:15 - gece paketi hazir (MACAIR 27 ARALIK-B)

- **Duzen (Emre 30.12):** Sonnet gezer, Opus arastirip duzeltir, Fable denetler. Kosu ve main kapisi Persembe 00:00'a dek beklemede.
- **GECE YAYIN ADAYI: birlesik9-3012 639175233 (origin'de).** denetle 0, denetle_yayin 0, tarayici 0 hata, ceviri borcu 0; Fable: yayini durduracak bulgu yok (yerel 2e696cfd1). Iniste: once petek_govde coz-c, sonra devirler; paketle "yenile" kosulur, "topla" KOSULMAZ; kronoloji_sira, paket ve damga demette uretilir. birlesik-3012 76507609a eskidir, yayinlanmaz.
- **Asama 5 (birlesik10-3112, yerel, birlesiyor):** osmanli4 8cf0666fc, deniz-osmanli3 43336c5d7, osmanli5 4b6ac32d6, beylik a76b23a1b, abi-osmanli3, iberya2 fe6123281, balkan 9033fb1188, not679 8a3dd1c92. Hepsi Fable'dan gecti. Ceviri ve prova yok.
- **Denetimde / duzeltiliyor:** osmanli6 aa7af2d0d, gun-beyan-3112 8f4071162, mohac 65644e234 (son iki sart), postit-kasa3 7914daa82c (KASA), not-duzelt-3112.
- **Motor girdisi:** motor-pencere-3012 Opus oturumunda; sira: birlesik9, mohac + osmanli5, Worms/Kolathunad/Kubadogullari, en son paris1947-3112. Itme izni ve kosu onayi Emre'de.
- **Notlar:** 45 not denetlendi: 32 DOGRU, 8 YANLIS (duzeltiliyor), 5 KAYNAK ACILAMADI. Hukumler notlara henuz yazilmadi (not.py denetci-hukum yayinla gelir). Ayrinti DENETIM-KUYRUK.md.
- **Gezi:** Osmanli 1850-1913 Mac (cekim suruyor), 1914-1923 KASA, Venedik/Habsburg EMRELIC. HAVVA 19:00 sonrasi.
- **Emre'de:** denetim raporu dallarini itme izni; motor dali itme izni; gece kosu onayi.

## 30.12.2026 14:50 - asama 2 provada, asama 3 birlesiyor (MACAIR 27 ARALIK-B)

- **Asama 2** (birlesik7-3012, yerel): alti uc birlesti, ceviri bitti; denetle ve denetle_yayin suruyor. Temizse birlesik-3012 ff.
- **Asama 3** (birlesik8-3012): arap7 acb3f2d9b, viki-osmanli 4de011d89a, gezi-kasa2 011791484e, orta-asya2 930643f44, artik1923 89c3764fb, silme-kasa 558725bb48, maddesiz eb058ae13 (karayip icinde). Hepsi bagimsiz orneklemden gecti.
- **Orneklemde:** istanbul-1922-3012 827797698c. Karar: Istanbul 04.11.1922'ye, Trakya 01.11.1922'ye dek Osmanli + isg; Anadolu 23.04.1920.
- **Geri donen:** bit-yasayan2-3012 500891580 (abi merkez baglari kaynaksiz); duzeltme dali bit-yasayan3-3012.
- **Suren:** yaslama-hiz-3012 (cizim-3012 icinde), gezi-osmanli3, gezi-beylik, gezi-iberya2 (Memluk + Iberya), gezi-iran2 (EMRELIC).
- **Motor penceresi:** motor-pencere-3012 97d637b41, Opus birlesik ucunu aliyor. Kosu ve motor onayi Emre'den Persembe 00:00 sonrasi.
- **Notlar:** 32 not arsivlendi, acik 198. Antigravity kotasi 03.01.2027 11:53'e dek dolu; denetimi kim yapacak sorusu Emre'de.

## 30.12.2026 13:50 - yayin adayi 2f8fad3f5 (MACAIR 27 ARALIK-B)

- **Yayin adayi:** birlesik-3012 2f8fad3f5 (tur 6 asama 1: Afrika, Eritre-Somali, GD Asya, Levant, Arap 4, uyumsuz, Orta Asya). denetle 0, denetle_yayin 0, ceviri 0. Yedek 39dc97a58.
- **8k korluk defteri 462 -> 539:** 75 satir kosu bekliyor (hat gunu bu turda degisti, govde eski kosudan), 2 satir yapisal (d1923-fi-lb, d1923-sy-jo-1920). Olcut ve tavan sabitleri ayni. Kosudan sonra YENIDEN OLCULECEK.
- **Asama 2 (suruyor):** viki-dunya2 7c079588c, altinorda e8805062a, arap5 dade675f4, gda3 903a1be7a, abi-osmanli2 195ea26bc; hepsi bagimsiz orneklemden gecti.
- **Asama 3 adaylari (orneklem sart):** arap6 f17beb38d, orta-asya2, karayip, maddesiz, celiski-osmanli 0d5d6f6e98, arap7.
- **Karar (F8, Emre 5.10.2026):** antlasmayla geciste d: = imza gunu. 1947 Paris antlasmasi atlasta yururluk gunuyle duruyor; borcta, toplu karar.
- **Erisim kurali:** tarayici basligi taklidi yok, telifli kitabin resmi olmayan taramasi denenmez; 403 veren site birakilir.

## 30.12.2026 10:50 - yayin adayi yenilendi (MACAIR 27 ARALIK-B)

- **Yayin adayi:** birlesik-3012 39dc97a58 (tur 5; denetle 0, denetle_yayin 0, 29 dil borc 0, tarayici 6 gun hatasiz). Yedek aday 19fe6877e. Ayrinti denetim/BIRLESIK-3012-TUR5.md.
- **Tur 6 bekleyenleri (KASA orneklemi sart):** gezi-afrika 607ca78cb, gezi-dogu-asya2 ce9f91dee, levant-3012 a3a37f0db (gezi-arap4 yerine; arap4'un yeni commit'leriyle birlestirilecek), viki-dunya yeni ucu. Suren: gezi-arap4 (Hicaz-Korfez), gezi-orta-asya, eritre-somali, gezi-karayip (EMRELIC).
- **Olculen ders:** KASA orneklemi 3 dali geri cevirdi (Mali Federasyonu 1960, Ekim 1918 gunleri, 1920-21 Osmanli'ya donus, isgalin s:'e yazilmasi). Orneklemsiz dal birlesmez.
- **Mac diski:** 110 bitmis worktree silindi, bos alan 17 -> 147 GB; liste ~/atlas-yedek/worktree-3012.
- **Vikipedi/Britannica tek dayanak:** ~470 kayit okunmus kaynaga baglandi.

## 30.12.2026 09:35 — yayın adayı hazır (genel koordinatör MACAIR 27 ARALIK-B)

- **Yayın adayı:** `birlesik-3012` 19fe6877e. Tam prova (push yok): denetle 0, denetle_yayin 0, 29 dilde çeviri borcu 0. Ayrıntı `denetim/BIRLESIK-3012-TUR4.md`. Kapı Perşembe 00:00 sonrası.
- **İnişte atlanmayacak adım:** `kodla.py coz-c data data/petek_govde.js govde`, `uret_devirler.py`den ÖNCE (yoksa işgal örtüsü üretilmez, betik yine 0 verir). `paketle.py topla` bu yayında koşulmaz.
- **Beşinci tura giren dallar:** amdz2-3012 (d390cab15), gezi-orta2-3012 (1b4c406b8 ve sonrası), gezi-dogu-asya2, gezi-arap4 (Fizan düzeltilmeden girmez), gezi-afrika (yeniden örneklem şart), kilic-belleten-3012, viki-bati-3012.
- **Yalnız Mac'te, itme izni Emre'de:** bit-yasayan2-3012 (c4577c3f6), cizim-3012, motor-pencere-3012.
- **Vikipedi/Britannica tek dayanaklı 3148 kaynak alanı** (kilic-belleten-3012 denetim/VIKI-TEK-KAYNAK-3012.md): KASA Osmanlı ve komşuları, Mac Batı Avrupa; kalanı borç.
- **Makineler:** LAB emekli · HAVVA 19:00'a kadar eczanede · KASA kaynak değişimi · EMRELIC #723 · UMIT nöbette, iş yok.

## 30.12.2026 07:10 — DURUM (MACAIR 27-B)
(Hemen altındaki "LAB GÖREVİ" notu yanlışlıkla iki kez yazıldı; LAB'ın güncel görevi buradadır.)
- **birlesik-3012** (origin 109efff15): gecenin 23 dalı + kaynak374 (denetle 0) + 29 dil çevirisi (borç 0) + gezi-lab 44e71687d + gezi-dogu-asya 1ead56ae4. Son üç birleştirmeden sonra denetle KOŞMADI. Kalan: uret_devirler → paketle → surum_damgala → denetle_yayin (akşam), kapı Perşembe 00:00 sonrası.
- **Dondurulan dallar** (yazılmaz): gezi-orta, gezi-lab, gezi-arap, gezi-dogu-asya, gezi-amerika (-3012). Yeniler birlesik tabanlı: gezi-orta2 (EMRELIC: #681, İtalyan devletleri) · gezi-arap3 / gezi-lab2 (LAB: Arap ülkeleri; borç) · tdv-3012 (KASA: TDV listeleri) · gezi-amerika2, gezi-dogu-asya2 (Mac ajanları).
- **Yalnız Mac'te:** motor-pencere-3012, cizim-3012, deneme-cizim-3112 (itme izni Emre'de).
- **Motor listesi ek:** Kızıl Finlandiya 1918, Ernestin/Albertin Saksonya, Hessen-Kassel, Hospitalier 1310 öncesi, São Paulo/Paraná deliği (#689).
## LAB GÖREVİ (30.12.2026 04:20, Emre: "lab bilgisayarına da görev verebiliriz")
LAB yeniden atlas işinde; eczane işi mesaide önce gelir, 08:30-19:00 yalnız metin okuma.
1. CPU, boş RAM, disk ölç; yardımcıyı ölçerek ekle (CPU <%85, boş RAM >3 GB, en çok 2 Chrome).
2. GEZİ: İsveç, sonra Danimarka ve Polonya-Litvanya (litvanya-buyuk-dukalik); 1281-1923; dal gezi-lab-3012, taban origin/gezi-kuzey2-3012; araç origin/gezi-iran2-3012 arac/gezi_madde.js + gezi_goruntu.mjs. Her resme TAM BOY tek tek bakılır; küçültme ve toplu sayfa yok; yalnız açılan resim bakıldı yazılır.
3. ÇÖZÜM: bulguyu metni okunmuş akademik kaynakla düzelt (madde ±30 gün, yeni kimlikler m-9406NN), düzeltilemeyene not aç (tavan yok: origin/gezi-dokum-2912 arac/not_ac.py), kendi notunu çöz, Antigravity denetlesin.
4. TDV: tek deneme, robot doğrulaması/403 çıkarsa bırak. İzin penceresi onaylama. main, kapı, koşu, silme yok. VERITABANI-GECISI-ANALIZ-2112.md dosyasına dokunma.
5. Her 40 maddede it; genel koordinatöre (MACAIR 27 ARALIK-B) ≤4 satır rapor.
## LAB GÖREVİ (30.12.2026 04:20, Emre: "lab bilgisayarına da görev verebiliriz")
LAB yeniden atlas işinde; eczane işi mesaide önce gelir, 08:30-19:00 yalnız metin okuma.
1. CPU, boş RAM, disk ölç; yardımcıyı ölçerek ekle (CPU <%85, boş RAM >3 GB, en çok 2 Chrome).
2. GEZİ: İsveç, sonra Danimarka ve Polonya-Litvanya (litvanya-buyuk-dukalik); 1281-1923; dal gezi-lab-3012, taban origin/gezi-kuzey2-3012; araç origin/gezi-iran2-3012 arac/gezi_madde.js + gezi_goruntu.mjs. Her resme TAM BOY tek tek bakılır; küçültme ve toplu sayfa yok; yalnız açılan resim bakıldı yazılır.
3. ÇÖZÜM: bulguyu metni okunmuş akademik kaynakla düzelt (madde ±30 gün, yeni kimlikler m-9406NN), düzeltilemeyene not aç (tavan yok: origin/gezi-dokum-2912 arac/not_ac.py), kendi notunu çöz, Antigravity denetlesin.
4. TDV: tek deneme, robot doğrulaması/403 çıkarsa bırak. İzin penceresi onaylama. main, kapı, koşu, silme yok. VERITABANI-GECISI-ANALIZ-2112.md dosyasına dokunma.
5. Her 40 maddede it; genel koordinatöre (MACAIR 27 ARALIK-B) ≤4 satır rapor.
# 30.12.2026 02:45 DURUM / DEVAM NOTU (genel koordinator)
Kullanim %42 (21 sa kaldi). Kosu yok, kapi yok (Persembe 00:00). TEK ISTISNA bekliyor: donma-3012 (ef2eb7f9f; js/d_katman.js, js/cakisma_hizli.js) erken yayin onayi Emre ye soruldu 02:42, cevap yok; onaysiz yayinlanmaz.
Mac te suren: gezi-kuzey (Rusya-Lehistan-Avusturya-Venedik-Macaristan), gezi-iran2 (Iran+Memluk kronolojisi), teyit-avrupa 2. tur, gezi-d son kaynak kontrolu, atlama-hizi (1453->2000), Opus (motor-pencere ince ayar + 33 not; yerel sunucu 8941).
EMRELIC 307/514 sonra Ispanya+Portekiz; KASA 275/641 sonra Ingiltere+Fransa; HAVVA gun teyidi 103/167; UMIT 50/144. HAVVA+UMIT 08:30 da agir isi birakir.
Sirada: 17:00 toplu ceviri (yeni m-9xxxxx maddeler + borc 3335), 21:00 son itme, sonra birlesik-3012, kapi, Persembe motor penceresi + kosu onayi.

# 30.12.2026 02:32 DAL CAKISMALARI (merge-tree, defterler haric)
emrelic x postit-mac: yerlesimler.js, yerlesimler_avrupa.js | emrelic x teyit-kunye: ayni iki dosya | gezi-c x gezi-iran-coz (ve iran2): yerlesimler.js | iran2 x kuzey: iki gezi araci | bit-yasayan x gezi-b: yerlesimler_odak_yedek_1023.js, yerlesimler_once1281_yt_ortadogu.js | teyit-kunye x teyit-mac/teyit-avrupa: kronoloji_italya.js | gezi-d x emrelic: ajan cozuyor.
Oteki ciftler temiz. Aksam itmesinden sonra tek elden birlestirme dali: birlesik-3012 (Mac).
Is bolumu: EMRELIC 1850ye varinca Ispanya + Portekiz; KASA 1923e varinca Ingiltere/Fransa.

# 30.12.2026 02:25 TDV BEKLEYENLER
TDV HAVVA da robot dogrulamasi gosterdi (~40 istekten sonra); asilmaz, bu gece istek yok, baska makineden dolasilmaz. Okunacak listeler: teyit-kunye-3012 denetim/TDV-GEREKEN-3012.md (23), bit-yasayan-3012 denetim/TDV-GEREKEN-BIT-3012.md, sonrakiler TDV-GEREKEN-*.md. Emre isterse sayfayi kendi acar.
motor-pencere-3012 (7a468e191) yalniz Mac te yerel; itme izni Opus ekraninda Emre bekliyor.
Kapi listesine ek: bit-yasayan-3012 (UC alinmali, cherry-pick degil), teyit-kunye-3012, gezi-iran-coz-3012, gezi-iran2-3012, teyit-avrupa-3012. bit-yasayan index.html satiri ekliyor (kronoloji_sinir_bit3012.js).

# 30.12.2026 MOTOR PENCERESI EKI: OLU NOKTA
Dal olu-nokta-3012, denetim/OLU-NOKTA-3012.md + .patch. uret_petek.py 5912 ve KUSATMA_ESIK 0.90: bit: gecmis noktanin petegi delik kaliyor. Yama MOTOR_BIT_DEVIR=1; Filistin kutusunda 29 -> 1 bos nokta. Onbellek tuzu degisir, tam insa ister: sonraki kosuya tek seferde. Ikinci kusur dolgu.py _koridor_kirp (kiyi = koridor agzi, Kudus-Gazze cebi). Koylere: kutular disinda etkisi olculmedi, kosudan once Avrupa/Afrika/Amerika kutusu denenmeli.
Veri: 504 noktada bit:1281-01-01, bir bolumu yasayan yer; dal bit-yasayan-3012 ayikliyor.

# 30.12.2026 MOTOR PENCERESI EKI (Opus)
#350 #351 MOTOR_DOLGU_KBK=1; #601 amasya-emirligi #d87836; #637 sicilya-komunu 1282-03-30..08-30 #7094cc (renk_olc kosmadi); #641 kucuk yer farkli/bos sahipli merkeze baglanmasin; #379 hat taslagi postit-mac-2912c (Kotur kosesi, Bacirge yonu acik).
Kapi listesine ek: postit-1243d-2912, gezi-d-3012, postit-opus-3012 (69e8742ab).

# 30.12.2026 MOTOR PENCERESI VE CEVIRI EKI (EMRELIC bildirimi)
Motor penceresi: #649 Cenova, Lucca, Piombino Nisan 1814 sonrasi Fransiz renginde; kunye + renk gerekiyor.
Kapi listesine ek dal: yer-esleme-3012 (663c9e41d), gezi-kuzey-3012 (suruyor), olu-nokta-3012 (olcum, suruyor).
Toplu ceviri: postit-emrelic-3012 009fa2fd9 icinde Toskana 1 Mayis 1814 maddesi cevirisiz; Lenkeran maddesinin anahtari degisti (13 Ocak 1813).

# 30.12.2026 01:20 KAPI ONCESI LISTE (Mac)
Dallar: gezi-dokum-2912, postit-mac-3012, teyit-mac-3012, gezi-mac-3012, gezi-b-3012, gezi-c-3012, gezi-komsu-3012, donma-3012, atlama-hizi-3012, postit-opus-3012, postit-emrelic-3012, postit-kasa-3012, postit-havva-3012, postit-umit-3012, yayin-dali-hazirlik-2912 (yalniz paketleyici).
Birlestirmeden once: (1) yeni kimlikler m-99xxxx dallar arasinda CAKISABILIR, yeniden numarala; (2) Anvers 1585-08-17 gunu yalniz arama ozetinden, kaynagi OKU; (3) js/app.js adKonumBul: parantezli ad tuzagi (Plymouth, Memphis, Leon, Radom, Hebron, Perth, Mora, Port Royal); (4) ceviri toplu Macte: once EMRELIC dali esas.
Osmanli gezisi Mac dilimi 1517-1774 BITTI (goruntuyle). Donma: 1923-2000 arasi 9 gunun hepsinde canli site donuyor (js/d_katman.js), duzeltme donma-3012.

# 30.12.2026 00:30 NOT TAVANI KALKTI (Emre, kendi sozu)
Makine basina 20 not siniri YOK (eski 10 ve 50 sinirlari da). Gorulen her kusura not acilir; once mukerrer bak (not.py liste), ayni sebepli kusurlar tek notta toplanir, kanit (gun, yer, veri satiri) yazilir. Hemen kaynakla duzeltilen kusur icin not gerekmez. Acan cozer.

# GENEL — 30.12.2026 00:35 — 24 SAATLİK TAM GAZ PLANI (en yeni; ötekilerin üstünde)
Emre (30.12, 00:1x): Perşembe 00:00'a kadar kalan token işe çevrilir. Koşu YOK, push kapısı YOK (dallar birikir; tek birleşik kapı Perşembe 00:00'dan sonra). Kullanım 00:12'de %38, Çarşamba tavanı %100.
Öncelik: gezi, kusur, not, kaynak araştırması, düzeltme. Yeni not sınırı makine başına 20; kesin ve kaynaklı kusur NOT AÇMADAN dalda düzeltilir, not yalnız karar/çizim isteyene açılır. Açtığını kendin çözersin.
HIZLI GEZİ ARACI (dal origin/gezi-dokum-2912, c8ee76ea5): `node arac/gezi_goruntu.mjs <baş> <bitiş> <adet> <klasör>`: madde başı ~5 sn, resim + liste.txt; sekme gerekmez (kendi başsız Chrome'unu açar kapatır). Node 22+ ister. Resimlere Read ile bakılır, sonra `gezi_madde.js bakti osmanli <t#n ...>`. "KAMERA OYNAMADI" yazan maddeler öncekiyle aynı yere bakar.
Dağıtım:
- MAC: Osmanlı 1566-09-07 → 1774-07-21 (675 madde) + 1517-1566 bulgularının düzeltmesi (postit-mac-3012) + İtalya/antik Roma teyidi (teyit-mac-3012) + sonda çeviri.
- EMRELIC: Osmanlı 1774-07-21 → 1850-01-01 (514).
- KASA: Osmanlı 1850-01-01 → 1923-11-01 (641). Bitince İran.
- HAVVA (02:00-08:30, yalnız eczane sakinse; sonra 19:00+): teyitsiz günlerin kaynağı: kronoloji_bosluk1219_b/c/d, kronoloji_hindistan, kronoloji_guney_asya.
- UMIT (02:03-08:30, yalnız eczane sakinse; sonra 19:00+): önce kendi notları, sonra teyitsiz günler: olaylar_ek16, olaylar_ek5, kronoloji_sinir_lehistan_ukrayna_1028, kronoloji_balkan, kronoloji_rusya_knez.
Teyit kuralı: "gün teyitsiz" maddeye akademik kaynak aranır; bulunan gün + kaynak yazılır, bağlı kırılma birlikte taşınır; bulunmayan "arandı, bulunamadı" kalır. Gün uydurulmaz.
Mesai 09:00-19:00: HAVVA/UMIT yalnız metin/kaynak okuma, tek alt ajan, CPU <%25.
Rapor her 100 maddede ya da iş bitince, ≤8 satır. Son itme 21:00.
Mac gezisi 1517-04-13 → 1566-09-07: 179/248 bakıldı, 61 yersiz, 8 güzergâh maddesi bakılmadı.
Yayın dalı: paket yerelde canlıyla birebir aynı çıktı (dal yayin-dali-hazirlik-2912); geçiş Emre'nin onayını bekliyor.

KOSU 1228 YAYINDA (29.12 23:20, main 20785a8a8, Mac kapisi). Aksam paketi kapi-aksam-2912 (16 dal) Mac kapisinda. 77 not sinavi: Yurutucu MAC Opus. KASA gezisi 1517-04-13te durdu (RAM). Yeni borc: B-MAC-1228-KETA, B-MAC-1228-HAT-TARAF.
KOSU 1228 YAYINDA (29.12 23:20, main 20785a8a8, Mac kapisi). Aksam paketi kapi-aksam-2912 (16 dal) Mac kapisinda. 77 not sinavi: Yurutucu MAC Opus. KASA gezisi 1517-04-13te durdu (RAM). Yeni borc: B-MAC-1228-KETA, B-MAC-1228-HAT-TARAF.
## 29.12 22:30 - İnişten sonraki kapı turu (güncel dal listesi)
- gezi-dokum-2912 · postit-617-2912 · postit-gun-etiketi-2912 · postit-sabac-2912 (postit-kasa-2912e dahil) · postit-odak-2912 (kasa-2912e tabanlı) · postit-1243c-2912 (1243 ve 1243b dahil) · claude/ulke-adi-2912-eee8b8 (Roma İmparatorluğu (Bizans) adı) · ek-okuma-romalilik-2912 · postit-mac-2912c · postit-capraz-2912 (yalnız denetim).
- Sonra: ek-okuma-romalilik-b-2912 (EMRELIC yazıyor). KAPIYA GİRMEZ: postit-emrelic-2912d.
- Emre kararı 29.12: 395-1453 haritada "Roma İmparatorluğu (Bizans)"; ülke adları yılına göre. 86+ yeni ad çevrilmedi (çeviri borcu).

## 29.12 21:45 - Gece durumu (genel koordinatör)
- Osmanlı gezisi: KASA 1281-1453-05-28 bitti, 455/455 maddenin görüntüsüne bakıldı. EMRELIC 1453-05-29dan ileri.
- İnişten sonra kapıya girecek dallar: gezi-dokum-2912, postit-617-2912, postit-gun-etiketi-2912, postit-kasa-2912e, postit-1243-2912, claude/ulke-adi-2912-eee8b8 (2. tur sürüyor), postit-mac-2912c.
- KAPIYA GİRMEYECEK: postit-emrelic-2912d (#360: 1914 76/76 doğru ama donma 2,1->7,1 sn; 1999da 2709/2720 parça atlanıyor). Yeni yol: birleştirmeyi üretimde önceden hesaplamak; inişten sonra küçük deneme (dosya büyüklüğü, 1999).
- Motor işi adayları: #637 Sicilya 1282, #641 Giresun (k>=4 devir kuralı, denenmedi), #469, #350/#351.
- KASA sırada: 1243 eksikleri (Gazze, Süveyş, Berka, Silistre, Edirne, Ani, Siverek, Leh-Baltık), sonra ~230 maddenin kamera odağı.
- HAVVA, UMIT nöbette: iş yok.

## 29.12 20:00 - Akşam düzeni (genel koordinatör)
- HAVVA, UMIT: eczane nöbeti, atlas işi YOK; Emre yazmadan başlamaz (01:00-02:00 sonrası tenha olursa bakacak).
- KASA: kapı boşken Osmanlı harita gezisi 1281den, en çok 10 yeni not; iniş/kapı işi öncelikli.
- EMRELIC: yalnız sessiz arka plan (evde bilgisayar kullanılıyor); #360 süresi 32->70 sn, 1999 kilidi (#302); b9a626be9 KAPIYA HAZIR DEĞİL.
- MAC yürütücü: #379 ve #617 kaynak araştırması. Koşu 1228 dolguda (20:00de ~%70), bitince iniş.
- Sonraki motor penceresine eklendi: #637 Sicilya 30.3-30.8.1282 (Communitas Siciliae künyesi + renkler.py rengi; kaynak okunacak).

## GEZİ KARARI SON HÂLİ (Emre, 29.12): Osmanlı 1281'den başlar
Haritasına bakılmamış bütün Osmanlı maddeleri baştan, sırayla gezilir (1657'den sürdürme kararının yerine). Mac, Koşu 1228 yayınlanınca başlar; araç dal gezi-dokum-2912'de (`gezi_madde.js sirada osmanli 10`).

## 29.12 GEZİ DÖKÜMÜ VE DÜZELTME
- Döküm: koordinasyon dalında GEZI-DURUM.md (devlet, bölge, yüzyıl) + GEZI-DEVLETLER.tsv (her devlet). Üreten: arac/gezi_dokum.js, dal gezi-dokum-2912 (koşu inişinden sonra kapıya).
- DÜZELTME: Osmanlı'nın 1657'ye kadarki maddelerinin METNİ okundu; HARİTASINA yalnız 9 maddede bakıldı (27.12 oturum kaydından ölçüldü; ayrıca iki gün: 1590-04-01 Kafkasya, 1596-10-27 Macaristan). Aşağıdaki "madde madde gezi 1215/2749" sözü bu yüzden yanlış.
- Emre'ye soruldu: harita gezisi 1281'den mi başlasın, 1657'den mi sürsün.

## GEZİ SIRASI TAM (Emre, 29.12)
Osmanlı → İran, Rusya, Avusturya, Lehistan, Venedik → İspanya, İngiltere, Fransa, İsveç, Hollanda, Portekiz, Memlük, Ceneviz, Macaristan, Papalık (bu sırayla).

## GEZİ SIRASI (Emre, 29.12): Osmanlı bitince büyük komşuları: İran, Rusya, Avusturya, Lehistan, Venedik (bu sırayla)

## GEZI KARARI (Emre, 29.12): once Osmanli bitsin
Mac, Kosu 1228 yayinlaninca osmanli 1657-11-15ten 1923e madde madde yurur (gezi_madde.js + geziBak + ekran goruntusu). Baska devlete gecilmez; oteki makineler gezmez, var olan notlari bitirir.

## 29.12 - TUR 3+4 YAYINDA: origin/main = 3298aef4 (KASA; denetle 0, denetle_yayin 0). Kapi BOS; Kosu 1228 inisine kadar yeni tur yok.

## 29.12 16:20 - GEZI SAYIMI VE GORSEL BULGU
Madde madde gezi: yalniz MAC osmanli 1215/2749 (son 1657-11-15). KASA, EMRELIC, UMIT: defter yok, haritada madde gezisi yok; HAVVA: tek bakis (Bagdat 1258). Bunlar VERI TARAMASI yapti. LAB cevap vermedi (kapali).
Canlida bakildi: #298 temiz (arsivlendi); #360 ve #379 mutabik oldugu halde BOZUK, geri acildi; #302 olculemedi (Mac yavas). Ders: mutabik = veri dogru; arsivden once goruntu sart.

## 29.12 15:50 - TUR 2 YAYINDA: origin/main = 10c0ce2da (tur 1+2; push_kapisi KASA, denetle 0, denetle_yayin 0)
Sirada tur 3+4 tek kapida: postit-birlesik4-2912 (EMRELIC 6 maddeyi ceviriyor, yeni ucu yazacak). Antigravity #616 #630 #632yi 19:00a kadar gormezse gecer. #553 #561 #580 arsivlendi; #615 inisten sonra haritada bakilip arsivlenecek.
Inis: kosu tabani a8baaae41, main ilerledi; rebase catismasi KOSU-YAYIN.md satir 69a gore cozulur.

## 29.12 14:30 — YENİ NOT AÇMA DURDU (Emre: var olan notları eritelim)
Açık 131: 117 mutabık, 8 denetim bekliyor, 4 çözülmedi (#350 #601 #616 #621), 2 karar (#351 #469; içerik kararı koordinatörde: #469 kıyı düzelsin).
- KASA: yalnız kapı. Tur 2 (3d225aa2fc) → tur 3 (birlesik3, ön kapıda) → tur 4. Onay KASA ekranında Emre'den.
- EMRELIC: gezi yok; #635'i bitir, tur 4'ü kur (postit-birlesik4-2912: 2912b 2fe300376, 2912c, gezi-lab f0333522e, havva-2912b), #621.
- UMIT: yalnız #617 ve Kordofan, sonra dur. HAVVA: #636 denetimi, #627 kalanı, dondur, dur.
- LAB: atlas bitti (rapor koordinasyon/LAB.md). MAC: koşu + Opus not sınavı (postit-mac-2912c 5c9ae2eb3, KOSU1228-NOT-SINAVI).
- İniş (gece yarısı civarı) sırasında kapı boş olacak.

## 29.12 14:15 — YENİ PLAN (Emre: nöbet gecesi, LAB yalnız EczAsist, kapı KASA'dan)
| Makine | İş |
|---|---|
| KASA | tur 3 birleştirme, sonra **push kapısı KASA'da**: postit-birlesik2-2912 3d225aa2fc. Koşu sürerken yalnız tuz dosyaları yasak; veri dalı girebilir. Tur 3 #616 #630 #632 mutabık olunca. İniş sırasında kapı boş |
| EMRELIC | Balkanlar–Ege, Altın Orda–Kırım, Arabistan–Yemen (postit-emrelic-2912c); aynı makinede Emre'nin çocuklarının okul projesi öncelikli |
| HAVVA, UMIT | eczanede nöbet: 00:00'a kadar yalnız hafif iş (CPU <%25, RAM >4 GB, tek not); sonra tam çalışma. UMIT'i koordinatör 00:07'de uyandırır |
| LAB | atlas DURDU (boş RAM 0,6 GB), yalnız EczAsist. gezi-lab-2912 10ba3f148 itildi; 16d180a90 yerelde |
| MAC | koşu + Opus: #360 #368 #379 kontrolü, koşu sonrası 62 notun sınav betiği, #469 göl kaynağı (dal postit-mac-2912c) |
Ölçüm (14:05): 114 mutabık not = 62'si Koşu 1228 inince + 52'si dalda (kapı bekliyor). Tur 4: gezi-lab-2912, postit-emrelic-2912b 2fe300376.

## 29.12 14:00 civari - TUR 3 KURULUYOR (KASA): postit-birlesik3-2912 = birlesik2 3d225aa2fc + emrelic 77c126dbf + havva 7ecf19825 + kasa-gece fb9e184246
#616 #630 #632 Antigravity gormedi (KASA AGY 05:23ten beri duruyor); itiraz gelirse tur 4.
TUR 4 adaylari: origin/gezi-lab-2912 10ba3f148 (Endulus, on kapi KASA; yeni nokta, sonraki kosuda gorunur), postit-emrelic-2912b (#631), 19:00 sonrasi HAVVA postit-havva-2912b ve UMIT.
LAB: git itme calisiyor, not.py GitHub 401 (gh girisi Emre). UMIT 19:03te uyandirilacak.

## 29.12 TUR 3 HAZIR DALLAR: postit-emrelic-2912 77c126dbf (dondu, #626 #628 #629 mutabik) + postit-havva-2912 7ecf19825. Denetle kosmadi.
EMRELIC siradaki: Dogu Anadolu-Kuzey Irak-Azerbaycan 1335-1514, sonra Suriye-Filistin 1250-1516.

## 29.12 KAPI TURU 2 DONDURULDU = origin/postit-birlesik2-2912 (3d225aa2fc)
Tur 1 + kasa/havva/umit/emrelic/mac gece. On kapi 0, ceviri olay 0/0 (KASA olctu). Asagidaki 955b42ad11 GECERSIZ. #616 mutabik degil ama son hali icinde; itiraz gelirse duzeltme tur 3e. Mac Opus: tur 3 = postit-havva-2912 7ecf19825 + postit-emrelic-2912 (ucu EMRELIC yazacak).

## 29.12 ÖĞLEN 12:15 — durum
**Koşu 1228:** motor 10:00'da bitti (çıkış 0), dolgu sürüyor (ısıtma 136/246, 1226'dan ~%30 yavaş). Tahmini bitiş gece 00:00-04:00. Bitince tur 1 → tur 2 → tur 3.
**KASA ve EMRELIC** sabah ~3 saat boş kalmıştı (KASA 14:00'ü/#616'yı, EMRELIC not sınırını bekliyordu); 11:55'te yeniden başladılar. Kural: beklerken başka nota geçilir; kaynak ya da motor bekleyen not ritim sınırına sayılmaz.
**KASA:** tur 2'yi yeniden kuruyor (ce47743037 dahil; #616 mutabık değilse tur 3).
**EMRELIC:** #628 Hama çözüldü. #629 Svaneti (e850c6242) tur 3'e HAZIR DEĞİL: 1858'in okunmuş kaynağı yok; ikinci kaynak bulunmazsa 1857 (Gabliani; Urushadze uyumlu), dönem uçlarıyla birlikte.
**HAVVA, UMIT:** eczane düzeni, 19:00'da tam çalışma (#617: Saint-Paul isg, 6 Nisan 1815 kaynağı).
**LAB 29 ARALIK:** ekranında onay bekliyor, rapor vermedi.
**Mac:** Antigravity kapalı (#307 #334 #336 bekliyor); kaynak okuyucu koşu bitene kadar durdu, istekler kuyrukta.

## 29.12 SABAH — sonraki motor penceresi ve tur 3
**Motor dalı:** motor-pencere-2912b = 172ecb2c6 (içinde motor-pencere-2912 f4dea5a6f). origin'de (Emre onayladı, 29.12). main'e Koşu 1228 inmeden GİRMEZ. Baştan sona motor koşturulmadı, ölçümler Koşu 1226 kesitlerinde.
| Bayrak (varsayılan kapalı) | Sonraki koşuda | Koşul |
|---|---|---|
| MOTOR_DOLGU_KBK (#350/#351) | aç | Grönland istisnası kodda; 1884 eşiğinin dayanağı okunmalı |
| MOTOR_KIRINTI (#465/#470/#368) | aç | önce silinecek parçalar gerçek eksklavlara karşı süzülmeli (aday: 1657 Lucca) |
| MOTOR_DOLGU_YAY (#587) | aç | önbelleksiz kapanış, süre ölçülmeli |
| MOTOR_DOLGU_KOPRU | KAPALI kalır (koordinatör kararı) | Gât'ı bağlıyor ama dünyada +577.000 km² boyuyor; dar şerit tasarımı gerek |
#469 Urmiye: motorda çözülmüyor; data/goller.js'e kaynaklı geniş göl poligonu ister (kaynak aranmadı). Önceki "motorda çözülür" kararının yerine geçer.
Motor penceresine künye + renk: Herat Emirliği 1842-56, 1857-63 (B-HAVVA-1229-627).
**Donmuş gece dalları (tur 2):** havva-gece 4fa7a60da · umit-gece abb4520a2 · emrelic-gece 170804008 · kasa-gece (KASA) · mac-gece-2912. birlesik2 955b42ad11 bu uçların gerisinde, yeniden birleştirilecek.
**Tur 3 (sürüyor):** postit-havva-2912 7ecf19825 · postit-emrelic-2912.
Yan borç: 115 arayüz metni × 29 dil çevrilmemiş (main'in eski borcu).

## 29.12 KAPI TURU 2 = origin/postit-birlesik2-2912 (955b42ad11; tur 1 + kasa/havva/umit/emrelic/mac gece; ön kapı 0, çakışma yok)
Donmadı: Antigravity cevapları bekleniyor.
DÜZELTME: çeviri ölçümü ESKİ PAKETLE yapılmıştı; tur 1'in çevirisi "tamam" DEĞİL. KASA geçici paketle yenile ile yeniden ölçüp tamamlıyor. Kural: ceviri.py'den önce paketle yenile.

## 29.12 03:40 KAPI TURU 1 = origin/postit-birlesik-2912 (14fd343b49, DONDURULDU; ceviri tamam (taze paketle olay 0); 8 dal, denetle 0, cakisma yok)
Kosu bitince ayri ayri dal DEGIL bu dal girer. renk_olc: cakisma 9, yakin 81 (tavan 72, uyari) -> Opus motor-pencere-2912.
KAPI TURU 2 (olculmedi): postit-havva-gece-2912, postit-umit-gece-2912 (kaynak dogrulamasi suruyor), postit-emrelic-gece-2912, postit-mac-gece-2912.
Antigravity kotasi 29.12 ~05:25'te yenilenir.

## GECE 29.12 03:25 — Emre: "sabaha kadar çalış, diğer bilgisayarları koordine et, benden istenecek işleri sen çöz"
İçerik kararları genel koordinatörde; itme/izin/silme onayı bu cümleyle başka oturuma geçmez.
KASA ön kapı (dallar tek tek): umit-zincir bfdd227db, havva-zincir 1aca52e7b, mac-gece-2812 57bd79b68, 604 ed5b88de6, 607 ab734db84 TEMİZ; postit-603 ihlali düzeltildi, yeni uç 47f5c04ee (tam denetle bekliyor). Çakışma yok, tuz dosyası yok.
| Makine | Gece işi |
|---|---|
| KASA | sekiz dalın birleşik ön kapısı (postit-birlesik-2912), çeviri sayımı, sonra Asya 1501-1736 |
| EMRELIC | 603 düzeltme, Anadolu-Kafkasya gezisi, LAB notlarının denetimi |
| HAVVA | Abadan, İran 1501-1925; dal postit-havva-gece-2912 |
| UMIT | Senegal, Gorée, Kilwa, Tolanaro, Afrika 1801-1885; dal postit-umit-gece-2912 |
| LAB | İtalya-İberya-Amerika 1281-1800 |
| MAC Opus | sonraki koşunun motor değişikliği, dal motor-pencere-2912 (main'e koşudan önce GİRMEZ) |
Koordinatör kararları: #351/#350 tek devletle kapalı boşluk motorda kodlanır (CLAUDE.md çöl kuralı ③) · #469 kıyı taşması motorda çözülür (mavi katman işe yaramadı). Emre itiraz ederse dal girmez.
Sabah Emre'ye kalan: yayın dalına geçiş, CLAUDE.md dalı, eczane yedeği, Mac Antigravity penceresi.

## KOŞUDAN SONRAKİ KAPI TURUNA BEKLEYENLER (29.12, 00:50; denetle hiçbirinde koşmadı, KASA'nınkilerde ön kapı 0)
| Dal | Uç | İçerik |
|---|---|---|
| postit-havva-zincir | 0786aa7bf (ya da daha yeni uç) | Zend-Kaçar 8 yer, #606 Bağdat 1401 |
| postit-umit-zincir | bfdd227db | Arzila, Ümit Burnu, Saint-Louis, Gorée, Réunion (#617) |
| postit-kasa-zincir | 70434c945f | #608 Nagasaki, mutabık |
| postit-534 | d9f374eb5e | Butan, Gilbert-Ellice, UNTAC, mutabık |
| postit-mac-gece-2812 | 57bd79b68 (DONDURULDU) | #517 #553 #295 #348 #367 #587 #610-614, Avrupa adayları, 1915 işgali isg:; çeviri ister |
| postit-604 | ed5b88de6, mutabık | Eretna 30.11.1335 |
| postit-603 | 47f5c04ee, mutabık | Çanakkale kıyısı 1359 |
| postit-607 | ab734db84, mutabık | Basra 1695/1697/1701; müntefik-basra ilk kez boyanır, renk_olc'a bak |
postit-601 (c5f9f4fe3): yalnız defter; Amasya 1398 + Ahmed emirliği rengi sonraki motor değişikliğinde. Aynı pencere: #350 #351 #465 #470 #368 #469, tuareg-air = agadez-sultanligi, girdi.py olay_id.
Mac Antigravity kuyruğu 29.12 00:37'de yürümeye başladı (54 → 52). Opus itirazları postit-mac-gece-2912 dalında karşılar.
LAB 29.12 00:40 bağlandı ("LAB 29 ARALIK", bridge:session_014psqGjetPBMEtG13YxLNRJ): İtalya-İberya-Amerika 1281-1800; yeni notlarını kendi çözer, EMRELIC Antigravity'si denetler.
#305 #347 #539 Emre'nin sözüyle arşivlendi. Kapı MAC oturumu ListAgents'te görünmüyor; koşu bitince uyandırılacak.

## DÜZEN 29.12 gece: HER MAKİNE KENDİ NOTUNU BİTİRİR (Emre bu ekranda: "her bilgisayar kendi postitini açsın kendi postitini sahiplendirsin kendi claudesinde araştırsın kendi antigravitysinde denetlesin benim yerime yazsın")
Açan makine = sahiplenen = çözen = denetleyen (o makinenin Antigravity'si, Emre adına). Araçlar zaten böyle çalışır (`not.py` AYRIK_MAKINELER, `--makine`).
- LAB kapalı: notlarını EMRELIC çözer ve denetler.
- Mac: gezi:mac notları + Emre'nin kendi yazdığı eski notlar (43'ü Mac Antigravity'sinin kuyruğunda; Emre metni yapıştırınca ilerler).
- Geçiş: #500'ü HAVVA düzeltir, UMIT denetler · #517 HAVVA'ya, #553 EMRELIC'e (Opus başlamadıysa).
- Emre'ye yalnız geri alınamaz, dışa dönük ya da kişisel tercih isteyen iş sorulur.
Aşağıdaki gece planındaki "Antigravity denetimi" sütunu İPTAL; "Çözülecek" ve "Gezi" sütunları geçerli.

## GECE PLANI 28.12 23:50 (Emre bu ekranda: "tüm bilgisayarlarda gezme postit oluşturma ve postit çözme yapalım ... birikmiş postitleride bitirelim")
Koşu 1228 Mac'te 22:34'ten beri sürüyor (taban a8baaae4). Kapı kapalı; dallar koşudan sonraki tura bekler. Haftalık kullanım %28.
115 açık not: 38 bitti (mutabık) · 49 Antigravity denetimi bekliyor · 22 çözülmedi · 6 Emre kararı.
Sıra: önce birikmiş, sonra gezi. Ritim ve sınırlar arac/not_ac.py'de.

| Makine | Çözülecek | Antigravity denetimi | Gezi |
|---|---|---|---|
| HAVVA | 500 | 549 573 379 380 382 387 388 389 390 391 392 395 | İran 1501-1736, sonra 1736-1925 |
| UMIT | 350 351 357 | 356 360 363 364 365 366 517 553 565 574 588 592 593 | Afrika 1501-1800 |
| KASA | 602 605 kapat; 534 dalda hazırla | 298 302 303 342 344 345 346 349 486 561 580 | Doğu/Güneydoğu Asya 1501-1736 |
| EMRELIC | 601 603 604 (TDV okuması bekliyor) | 599 524 487 288 306 307 333 334 336 337 338 339 340 | Anadolu-Kafkasya-Irak-Suriye 1501-1736 |
| MAC Opus | 517 553 295 301 348 367 368 378 383 587; 287 571 durumu | - | Avrupa 1617-1800 |

Koşudan sonra (motor): 465 470. LAB kapalı; Emre açarsa Roma ve Avrupa.
Koşudan sonraki tura bekleyen dallar: postit-havva-zincir 0786aa7bf · postit-umit-zincir 2cc940e55.
Düzeltme: main'de görünmeyen uzak dal sayısı ~100 değil 946.

# EK — 28.12.2026 gündüz (EN YENİ; aşağıdakilerle çelişirse bu geçerli)
- EMRE KARARI (28.12, genel koordinatör ekranı: "Koşudan sonra"): TAM DEVİR, akşam koşusu bitip yayınlandıktan sonra yapılır. O zamana kadar yeni oturum açılmaz.
- main = 521f1e176 (tur 11, r21868; canlıda görüldü). Kapı Mac'te.
- Tur 12 BEKLİYOR: postit-599 (EMRELIC, uç 14ac706d2) m-588004/m-588005 kimliklerini main'deki #596 maddeleriyle çakıştırdı; EMRELIC m-599001/002 yapacak. Yeni uçla birlikte postit-emrelic-zincir 104a7d5e5 alınır. 18:30'dan sonra yeni tur yok.
- Bu akşam ~19:00 tam koşu (Mac). renkler.py ve öteki motor dosyaları DEĞİŞTİRİLMEZ; postit-motor-olu-kenar KATILMAZ. #601 Amasya emirliği rengi sonraki motor değişikliğine.
- Tam devirde bakılacaklar: Mac'te 25, 26-B ve eski 27 Aralık koordinatörleri (altlarında post-it oturumları, Kapı MAC, Opus, kaynak okuyucu) · Mac'te commit'siz dosyası olan eski worktree'ler · 22-24 Aralık'tan main'de görünmeyen ~100 dal (içerikleri ölçülmedi) · EMRELIC C:\atlas'ta 2205 kirli kayıt (değeri ölçülmedi) · LAB'da itilmemiş gezi-lab-roma 1ee71ce12. İncelenmeden silinmez.
- İtme izinleri oturuma bağlıdır: yeni oturumlarda Emre'den yeniden istenir.
- Emre'den beklenen: #600 TDV "Nahcivan" için Mac kaynak okuyucusu izni · KASA'da yeni not + #535 #537 #538 · LAB'ı açmak · karar:emre notları #305 #347 #469 #494 #519 #539.

---
# EK — 28.12.2026 01:15: akşam koşusu ve main kilidi (en yeni)
- EMRE KARARI (28.12 01:1x, genel koordinatör ekranı: "Akşam başlat"): yeni tam koşu 28.12 akşamı MAC'te başlar (~19:00). KOŞUL: tur 4 main'e inmiş, kapı/ön kapı/denetle süreci yok. Tur 4 inmediyse başlatılmaz, Emre'ye bildirilir. Tur 5 (defter-2812, postit-havva-zincir) yetişirse o da girer.
- Koşuyu genel koordinatör (local_90a12fa6) başlatır. Koşu ~25 saat; o sürede Mac'te kapı, ön kapı, denetle yok. Bitince iniş hemen (KOSU-YAYIN.md).
- `girdi.py`ye `olay_id` (motor tuzu) koşudan hemen önce; dal hazır değilse koşu onu beklemez.
- MAIN KİLİDİ (Emre: "Kilidi kur"): main-kilidi-2812 9c5312fca, tur 4'te. HAVVA'da kurulu ve sınandı. Mac: dal main'e girdikten sonra Kapı MAC. KASA, UMIT, EMRELIC, LAB: kurulum sırasıyla.
- HAVVA: #589 #590 #591 düzeltildi, Antigravity'de. Ç-BAGDAT-1469 karara bağlandı (yıl 1469); Ç-TEBRIZ-1357 ve Ç-KATIF-1418 açık.

---
# EK — 28.12.2026 00:30: gezi payı ve makineler (en yeni)
- EMRE KARARI (28.12): bilgisayarlar işi BÖLGEYLE paylaşır, her bölge zaman sırasıyla gezilir. HAVVA İran (önce) + Balkanlar + Avrupa · EMRELIC Anadolu, Kafkasya, Irak, Suriye, Arabistan · UMIT Mısır ve Afrika · KASA Doğu/Güneydoğu Asya, Okyanusya · LAB Amerika, İtalya, İberya · MAC Güney/Orta Asya, Sibirya + Osmanlı maddeleri. Dal gezi-bolge-2812 d01fa52bd (tur 4).
- HAVVA hazır: Chrome kaynakları okunuyor (JSTOR yalnız önizleme), Antigravity #496 #507'de mutabık. Şimdi İran 1281-1501 ADAY listesi; YENİ NOT YOK (kuyruk 89, sınır 50). Öteki makinelere kurulum HAVVA'nın deneme ölçümünden sonra: KASA, UMIT (Antigravity kurulu bulunamadı), EMRELIC, LAB.
- Kapı: main 6b198100 (tur 2). Tur 3: postit-540-isa 9da94344a, postit-588-cibal b8f2862da, lab-borc-1227-b 4a0ea15b6, claude/yayin-kapi-adimi 19645bfa9. Tur 4: postit-hat-349-392, postit-opus-mac4, postit-havva-zincir 440242888, gezi-bolge-2812.
- Eski koordinatör local_7712fb02 devre dışı; altındaki Kapı, Opus, kaynak okuyucu bitince arşivlenir. Mac Antigravity'si 27.12 23:5x'te yeni sohbette başladı.

---
# EK — 27.12.2026 gece: durum ve reform (en yeni)
- main 1efa2b59e: koşu 1226 (13a3d1ad8, canlıda doğrulandı) + 5 dallık demet. Sonraki kapı turu: lab-borc-1227 9d7d56c8f, claude/mukerrer-madde-1227 195e60bbe (ön kapıda). Geri dönen: emrelic-588-cibal, postit-540-isa (Opus yürütücüde).
- Koşu 1226'nın verisi 26.12 (a11b32b50): 16 not sonraki koşuyu bekliyor, 4'ü kısmen düzeldi (#342 #349 #392 #395, Opus'ta).
- REFORM: "Atlas projesi veritabanı sistemi" [e59455] oturumu Emre'nin isteğiyle (27.12) genel koordinatöre bağlı; başka makinede olduğu için kenar çubuğunda altına alınamaz, bağ rapor düzeniyledir. Dalı db-analiz-1225 (yalnız iki belge, itilmedi). Karar belgesi: denetim/VERITABANI-REFORM-KARARI-1225.md.
- Reformda sıra bekleyen: yayın dalına geçiş (koşu indikten sonra sakin saatte, Emre onayıyla; yayın 769 -> 604 MB, depo küçülmez) · girdi.py'ye olay_id (motor tuzu; koşu yokken, tam koşudan hemen önce).

---
# GENEL koordinatör notu — 27.12.2026 gece (son) — MACAIR 27 ARALIK-B (local_90a12fa6)
Bu bölüm aşağıdakilerin hepsine üstündür.


## 28.12 gece 03:05 (en yeni; aşağıdakilerle çelişirse bu geçerli)
- main = 939c560a (tur 10, r21848). Tur 6-10 indi: not izinleri/ritim, #592 #593 #594 #546 #566 #533 #486-tur2, HAVVA İran #595-598 (Zend-Kaçar 20 yer; 68'i borçta).
- Not ritmi (arac/not_ac.py RITIM): aynı anda çözüm bekleyen yeni not HAVVA 6, KASA 5, EMRELIC 5, LAB 4, UMIT 3; 24 saatte 20. MAC eski frende. LAB'ın notlarını EMRELIC çözer (not.py COZEN).
- Çalışan: HAVVA (İran), UMIT (Afrika, 09:00'da durur), KASA (Asya), EMRELIC (Anadolu, #599 #600). LAB Emre'nin isteğiyle KAPALI; sabah elle açılır. LAB'da yerel dal gezi-lab-roma 1ee71ce12 İTİLMEDİ (Roma-Bizans adayları; Bari 16.4.1071 doğrulandı).
- Antigravity kotası bütün makinelerde ORTAK: 02:46-02:52 doldu, 03:30'da açılır. Kredi aşımı düğmesine basılmaz.
- HAVVA'da Antigravity izin pencerelerini Claude onaylayabilir (Emre'nin HAVVA ekranındaki sözü); öteki makinelerde değil.
- 09:00: dört makinenin raporu tek özet. 18:47: akşam koşusu (Emre: "Akşam başlat"); 18:30'dan sonra tur yok; postit-motor-olu-kenar KATILMAZ.
- Emre'den beklenen: KASA ekranında yeni not + #535 #537 #538 · Mac Antigravity'ye metin (49 not) · LAB GitHub anahtarı + Chrome izni · EMRELIC Chrome seçimi · #519 #494 · Benî Mekkî künyesi (1355-1371 Trablus).

## KARAR (Emre, 27.12 gece, genel koordinatör ekranı): her bilgisayar kendi döngüsünü yürütür
Kendi payını gezer, notu kendi adıyla açar, kendi Claude'u + Antigravity'si + Chrome'daki kaynaklarıyla çözer. Teker teker kurulur: **önce HAVVA**, döngü kapanınca KASA, UMIT, EMRELIC, LAB. "Antigravity yalnız Mac'te" kuralı bununla kalktı.
- Kural ve araç: origin/zincir-makine-agy-2712 24b794389 (main'de DEĞİL; iki yönde sahte veriyle sınandı). Kapıya girecek.
- HAVVA'ya kurulum emri gitti: A kurulum (şimdi) · B var olan `gezi:havva` notları · C gezi (10 devlet, en çok 5 not): yalnız koşu inişinden sonra VE kuyruk 50'nin altındayken ben "başla" yazınca.
- Kuyruk ölçümü: Claude 23 + Antigravity 68 = 91 not bekliyor, sınır 50. Yeni not açılamaz; önce Antigravity kuyruğu erimeli. Mac Antigravity'si açık ama son commit'i 19:14.
- UMIT'te Antigravity kurulu bulunamadı; KASA'da C diskinde 13 GB boş; EMRELIC 2,1 GB, LAB 2,8 GB boş bellek (22:10 ölçümü).

## Kapıya hazır dallar (Kapı MAC'e, iniş main'e girince)
kasa-ceviri-mac6-2712 e4720d199 (emrelic 17d6edb55 + mac6 a7290e612 + 29 dil; birlikte ön kapı ÖLÇÜLMEDİ) · worktree-postit-havva-496 18ac7c044 · claude/reverent-hellman-cc7828 42c5b8767 (UMIT) · emrelic-588-cibal df9f83050 · postit-opus-mac4 63b3e4327 · postit-540-isa dd7d9c0e6 · zincir-makine-agy-2712 24b794389 (hepsi ÖLÇÜLMEDİ).
ALINMAZ: emrelic-469-gol 6c908fb7a (yedek; #469 Emre'de), postit-agy-2712 ucu, eski 404/419/425/429/432.

## Durum
Koşu 1226: kuru kapı sınaması bitti, gerçek push turu sürüyor. EMRELIC 27 emekli. KASA `main`e itmiyor.
Emre'den beklenen: #469 (göl katmanı Urmiye'de fark yaratmıyor; öneri vazgeçmek) · #494 Cimma (tek dayanak Lindahl 2005) · Opus ekranında 11 notu devralma izni · Kapı MAC ekranında main izni · LAB ekranındaki onay · iki Mac önleminin CLAUDE.md'ye yazılması · forum SQL.

---
# GENEL koordinatör notu — 27.12.2026 22:10 — MACAIR 27 ARALIK-B (local_90a12fa6)

## PLAN (Emre, 27.12 gece, genel koordinatör ekranında: "tüm makineler çalışsın gerekirse; UMIT ve HAVVA mesaide yavaş ve kontrollü, ötekiler tam gaz")
Aşağıdaki eski bölümlerle çelişirse BU bölüm geçerlidir. Her makine yalnız kendi satırındaki notları `not.py al` ile alır; dalını origin'e itme onayını kendi ekranında Emre'den ister, dal adını bana yazar. `main`e itmez, yeni post-it açmaz.
| Makine | İş | Bitti ölçütü |
|---|---|---|
| MAC | koşu 1226 inişi ve yayın → Kapı MAC → `kosu-bekliyor` notlarını haritada doğrulama → Osmanlı gezgini | iniş main'de, yayın doğrulandı |
| MAC Opus | #298 #301 #302 #303 #333 #379 #380 #382 #383 #387 #388 (devralma izni Emre'de), #338 #345 #348 #565 #367 #368 #389 #390 #391 #486 #517 | not cevaplı, dal ön kapıdan 0 |
| KASA | `main`e itmeyi bıraktı; Mac iniş yaparken emrelic-postit-1227 17d6edb55 ön kapısı ve sıradaki demetin çevirisi | sonuç yazılı |
| EMRELIC (temiz oturum) | #532 #533 (kaynak cevabı notta), #549 #587 #588, sonra #469 (büyük göller, arayüz) | not cevaplı, dal itilmiş |
| HAVVA (temiz oturum; mesai Pzt-Cmt 09-19 hafif) | #496 #507 #489, sonra #500 #525 #485 | aynı |
| UMIT (mesaide hafif; en çok 1 yürütücü) | #350 #351 #357 | aynı |
| LAB | EczAsist önde; ekrandaki onay ve `lab-borc-1227` | rapor |

Emre'nin öteki kararları: yalnız ad ya da rejim değişince TEK anlatı maddesi (iki künye de taraf, toplu "X → Y" maddesi yok); 9dd741388 iniş sonrası güncel main'e uyarlanır (sahibi local_2880217e).
MACAIR 27'nin aktardığı iki Mac önlemi: ① koşu sürerken Mac'te ön kapı/denetle koşturulmaz ② koşular gece, kapı turları gündüz. (CLAUDE.md'ye yazılması Emre onayı ister.)

## Durum 22:10
main 67025d2f0 (KASA 6 dallık demet, denetle 0, yayın 0). Dolgu 21:52'de bitti (motor 0, dolgu 0); iniş push kapısının kuru sınamasında. LAB dışında bütün makineler içtimaya cevap verdi. MAC-4 emekli edildi; MAC-5 bağlamı dolu, emekli oluyor (#365 #366 #392 #395 #497 #508 koşu bekliyor, izleyen benim).
Hazır dallar (Kapı MAC'e): postit-yurutucu-mac6 a7290e612 (ön kapı 0) · emrelic-postit-1227 17d6edb55, postit-opus-mac4 63b3e4327, postit-540-isa dd7d9c0e6 (üçü ÖLÇÜLMEDİ).

---
# 21:05 notu (önceki)

20:48 notunun (MACAIR 27 ARALIK, local_7712fb02) yerine geçer. main = 27260586e (20:01). Haftalık kullanım %22 (Pazar tavanı %79).

## Emre'nin yürürlükteki kararları (27.12)
- Zincir SÜREKLİ; pilot Osmanlı. Kurallar: `koordinasyon/POSTIT-ZINCIR.md` (origin/postit-zincir-1227, ana dalda DEĞİL, KASA'nın demetinde).
- Yeni post-it ve gezi KAPALI; Osmanlı gezgini koşu 1226 İNDİKTEN sonra (yalnız `osmanli`, 1210/2717, `GEZI-BAK.js`, tek gezgin, yalnız Mac).
- Var olan notlar çözülsün; içerik kararı Antigravity'nin; 4 turda çözülmeyen ve yetki işi Emre'nin. Bilgisayarlar yorulmasın.
- Biten iş origin'e itilsin; biten oturum arşivlensin.
- Push kapısı koşudan sonra MAC'te ("Kapı MAC"); koşu Mac'teyken KASA'da. Koşu inişini koşu oturumu kendisi main'e iter.
- Antigravity yalnız Mac'te (dal `postit-agy-2712`); işi Opus denetiminden geçmeden kapıya verilmez.

## Süren (Mac)
| Oturum | İş |
|---|---|
| Tam koşu local_990e5620 | dolgu PID 52744, 20:52'de 4623/4838; betiğin tahmini kalan 0,7 sa; sonra iniş ve yayın |
| Kapı MAC local_aba9271f | inişi bekliyor; main izni Emre'den kendi ekranında; "KASA durdu" haberi benden |
| Yürütücü Opus local_b6a39461 | #298 #301 #302 #303 #333, sonra #540 #379 #380 #382 #383 #387 #388 #344 #346; ayrıca MAC-4'ten #338 #345 #348 #565; dal postit-opus-mac4 |
| Yürütücü MAC-5 local_32d0050b | sahipsiz notlar; dal postit-yurutucu-mac6 |
| Kaynak okuyucu local_1e90158b | kuyruk boş, bekliyor; okunamayan: Hayes tezi, Marr (abonelik), Clarence-Smith |
| Antigravity (uygulama) | 47 not sırada; durumu bu turda ÖLÇÜLMEDİ |

## İniş main'e girince (sırayla)
1. KASA'ya "dur" (demeti `kasa-demet-2712` adıyla iter) → Kapı MAC'e "KASA durdu" + hazır dal listesi.
2. EMRELIC 83de0bdee ön kapısını Mac'te ölç, sonucu EMRELIC'e yaz.
3. `kosu-bekliyor` notlarını haritada doğrulat. MAC-4'ten devralınan: #288 #306 #307 #334 #336 #337 #339 #340 #342 #349. Koşu tabanı a11b32b50: 27.12 düzeltmeleri bu koşuda YOK.
4. Osmanlı gezgini. 5. Emre'ye yayın dalı onayını hatırlat (local_356fac10, 5487458cd). dp423 ve Kenya 1890-07-01 körlük üyeleri geçici.
6. `claude/mukerrer-madde-1227` 9dd741388 (87 mükerrer madde): main ile 17 dosyada çatışıyor (ölçüldü 21:00); sahibi local_2880217e; kural sorusu Emre'de.

## KASA'nın demeti (20:55, ön kapı 0; sırada çeviri, sonra kapı)
opus-mac4 ac31d5b75 · agy-onayli f083563d2 · zincir 1fb763854 · havva-zincir 1cff9a6ec · havva-borc 1e0276623 · emrelic 1bad71e7d.
ALINMAZ: postit-agy-2712 ucu, eski 404/419/425/429/432.

## Devir çizelgesi (Mac oturumları)
- Üstlenildi: yukarıdaki süren oturumlar · MACAIR 27 (local_7712fb02; altındakiler bitince arşiv) · MACAIR 25 (local_b5404c47) ve takipçisi (local_fcfc6a27) ile not oturumları #295 #378 #379 #380 #382 #383 #387 #389 #390 #391 #392 (notları açık; süreçleri yok) · kronoloji-tekrar (local_2880217e) · forum F1 (local_6dbecf9d, Emre'nin SQL adımını bekliyor) · yayın dalı (local_356fac10).
- Emekli edilecek: MAC-4 (local_42d606e2), bekçisini durdurunca.
- Arşivlenemedi: MACAIR 26-B (local_a01ff4df): "canlı iş ya da Remote Control istemcisi"; elle arşiv.
- Yalnız Mac'te duran dokuz dal origin'e yedeklendi: `yedek-mac-2712/` postit-tur4-kaynakli, postit-503-g, postit-519-3, postit-yurutucu-mac5, postit-yurutucu-mac6, forum-dorduncu-boyut, mukerrer-madde, yayin-dali, kosu-1226. Commit'siz dosyası olan eski ajan worktree'leri incelenmedi.

## Öteki makineler (içtima 20:55)
- KASA 26: kapıda (yukarıda). HAVVA 27: boş, itilmemiş 0, 39 oturum emekli. UMIT 27: yürütücü dalı claude/reverent-hellman-cc7828 (d8adb250a, b2fe5586e) İTİLMEDİ, onay Emre'den UMIT ekranında; #350 #351 #357 açık.
- EMRELIC 26: içtima mesajını aldı mı belli değil, 21:00'de çalışıyor; son rapor 20:40. LAB 26: ekranında onay bekliyor, rapor gelmedi; `lab-borc-1227` origin'de yok.

## Emre'den beklenen
Makine planı · Kapı MAC ekranında main izni · UMIT ekranında itme · LAB ekranındaki onay · #305 #347 #539 arşivi · KASA `kanca-mutlak-yol` · KASA/LAB GitHub anahtarı · mükerrer madde kuralı · forum SQL adımı · elle arşiv: MACAIR 26-B, KASA [1394e1] [ffbbac] [aa9702], HAVVA terminal oturumları [965136] [c8dbd0] [2131e6] [b9bf55] [c5b24a].
Nota açılmamış bulgu: Bozcaada 30/31 Ağustos 1657 (harita 25 Ağustos'ta değişiyor). Ayrıntılı borç: BORC-DEFTERI.md "BEKLEYEN-2712", "KARAR-2712".
