# Olay-harita uyum: Rusya grubu UYUMSUZ incelemesi (51 satır)

Kaynak: `denetim/OLAY-HARITA-UYUM-2212/rusya.tsv` (hukum=UYUMSUZ). Yöntem: atlas içi tutarlılık; kronoloji maddesi (t/b/tur/taraflar/yer) ile `data/yerlesimler*.js` zincirleri (`s:`, `isg:`, `v:`) karşılaştırıldı. Harita (devletler_harita.js) okunmadı; "gövde değişmedi" hükmü araç çıktısından alındı (KOŞU ÖNCESİ veri). Kaynak okunmadı, tarih/olgu uydurulmadı; okunamayan "E" yazıldı. Veriye yazılmadı.

## Sınıf sayıları

| Sınıf | Adet | Anlam |
|---|---|---|
| A | 29 | Ölçüt alarmı (antlaşma/onay/sınır işaretleme/tâbilik/tür-devlet eşlemesi); kronoloji doğru |
| B | 3 | Madde günü zincirle uyuşmuyor (±30 dışı) |
| C | 7 | Harita hatası muhtemel (olay gerçek, zincirde karşılığı yok) |
| D | 9 | Zincirde (isg) kırılma VAR; gövde değişmemiş (koşu öncesi/petek/isg kapsamı) |
| E | 3 | Ölçülemedi (zincir okunamadı) |
| Toplam | 51 | |

Genel bulgular:
1. Zubov seferi 1796-97 ve Paskeviç 1827 işgalleri (Derbend, Bakü, Şamahı, Gence, Lenkeran, Nahçıvan, Revan, Hoy) yerlesimler `isg:` kayıtlarında tam günüyle VAR; araç gövde değişimi görmüyor. Ya `isg` araç ölçüsünde gövdeye girmiyor ya da koşu öncesi veri. Yeni koşudan sonra yeniden ölçülmeli; düzeltme gerekmiyor.
2. Araç alarmı üreten kalıp: `devlet` alanı olayı KAZANAN taraf iken `tur` KAYIP (Akkirman 1940, Viipuri 1944, Lappeenranta 1743, Kuril 1945) ya da `tur:antlasma` (yürürlüğe girme/onay/sınır işaretleme). Öneri aracın tarafı: tur=kayıp ise `devlet` kaybedeni, kazanc ise kazananı alsın; ya da maddelerde `devlet`/`tur` çifti uyumlu yazılsın.
3. Manşurya 1945-46 Sovyet işgali/çekilişi (Aigun, Mukden, Cilin, Harbin): şehir zincirlerinde 1945-46 Sovyet `isg:` kaydı bulunamadı (1912-1949 aralığı tam okunmadı); C-muhtemel.

## Satırlar

| anahtar | gün | devlet | sınıf | gerekçe | öneri |
|---|---|---|---|---|---|
| KRONOLOJI_SINIR_KOMSU[21] m-013458 | 1735-01-01 | safevi | B | Gence Antlaşması yıl düzeyinde 01-01; Derbend ve Bakü zincirlerinde Safevî'ye dönüş 1735-03-21 (79 gün sonra) | Madde günü kaynakta teyit edilirse 1735-03-21'e al (kaynak TDV yalnız yıl diyor, gün teyidi gerek); teyit yoksa madde kalır, tavan notu |
| KRONOLOJI_SINIR_KOMSU[41] m-014285 | 1796-05-21 | rusya | D | Derbend `isg:` 1796-05-21→1797-02-16 rusya var | Koşu sonrası yeniden ölç |
| KRONOLOJI_SINIR_KOMSU[42] m-014289 | 1796-06-26 | rusya | D | Bakü `isg:` 1796-06-26→1797-02-16 var | Koşu sonrası yeniden ölç |
| KRONOLOJI_SINIR_KOMSU[43] m-014294 | 1796-10-18 | rusya | D | Şamahı `isg:` 1796-10-18→1797-02-16 var | Koşu sonrası yeniden ölç |
| KRONOLOJI_SINIR_KOMSU[44] m-014298 | 1796-12-24 | rusya | D | Gence `isg:` 1796-12-24→1797-02-16 rusya var | Koşu sonrası yeniden ölç |
| KRONOLOJI_SINIR_KOMSU[46] m-014307 | 1797-02-16 | rusya | D | Tahliye: dört şehirde `isg` bitişi 1797-02-16 var | Koşu sonrası yeniden ölç |
| KRONOLOJI_SINIR_KOMSU[47] m-014441 | 1803-01-07 | rusya | A | Georgievsk: Talış Hanlığı Rus HİMAYESİ (tâbilik); Lenkeran zinciri talis-hanligi 1747-1826, gövde değişmez | Yok; tâbilik `v:` ile gösterilir (ölçülmedi) |
| KRONOLOJI_SINIR_KOMSU[48] m-014483 | 1805-05-26 | rusya | A | Kürekçay: Karabağ Hanlığı tâbiliği; Berde zinciri karabag-hanligi 1822'ye kadar | Yok |
| KRONOLOJI_SINIR_KOMSU[49] m-014485 | 1805-06-02 | rusya | A | Şeki Hanı hükümranlık kabulü; hanlık 1819'a kadar, Şeki zinciri seki-hanligi→1819 rusya | Yok |
| KRONOLOJI_SINIR_KOMSU[53] m-014673 | 1812-08-21 | kacar | D | Lenkeran `isg:` kacar 1812-08-21→1813-01-13 var | Koşu sonrası yeniden ölç |
| KRONOLOJI_SINIR_KOMSU[58] m-015011 | 1827-07-08 | rusya | D | Nahçıvan/Ordubad 1827-07-08 `isg:` kaydı var; kalıcı kırılma 1828-02-22 | Koşu sonrası yeniden ölç |
| KRONOLOJI_SINIR_KOMSU[59] m-015012 | 1827-10-01 | rusya | D | Hoy `isg:` 1827-10-01→1828-02-22 rusya var; Tebriz `isg:` kaydı çıktıda görülemedi (kısmen doğrulandı) | Tebriz isg kaydını doğrula; yoksa C |
| KRONOLOJI_SINIR_KOMSU[60] m-015013 | 1827-10-13 | rusya | D | Revan `isg:` 1827-10-13→1828-02-22 rusya var | Koşu sonrası yeniden ölç |
| KRONOLOJI_SINIR_AVRUPA_ORTA[3] m-009203 | 1408-01-01 | litvanya-buyuk-dukalik | A | Ugra barışı sınır çizgisi tanımlar (kesinlik yıl; Eylül 1408), toprak devri yok | Yok |
| KRONOLOJI_SINIR_AVRUPA_ORTA[6] m-010152 | 1485-01-01 | moskova | E | Tver'in Moskova'ya katılışı (Eylül 1485); Tver zincirinde 1485 tarihli kırılma h2_rusya.js'te var ama zincir biçimi okunamadı | Tver s: zincirini elle oku; kırılma 1485-09 civarı mı kontrol, madde günü yıl başı (≈ 8 ay fark) |
| KRONOLOJI_SINIR_AVRUPA_ORTA[7] m-010249 | 1494-01-01 | moskova | E | Vyazma/Yukarı Oka knezlikleri Moskova'ya; yer_kon [55.21,34.29]; Vyazma yerleşim zinciri ad ile bulunamadı | Vyazma/Yukarı Oka yerleşimi ve zinciri var mı bakılmalı; yoksa C |
| KRONOLOJI_SINIR_AVRUPA_ORTA[9] m-010471 | 1508-10-08 | litvanya-buyuk-dukalik | A | Metin: "sınır değişmedi", 1503 kazançları tanındı | Yok (toprak:true gereksiz) |
| KRONOLOJI_SINIR_AVRUPA_ORTA[11] m-010548 | 1514-01-01 | moskova | B | Smolensk teslimi Temmuz sonu 1514; zincir 1514-08-01 moskova; madde 01-01 (212 gün kayık) | Madde t'yi zincirle hizala (1514-07-31/ay hassasiyeti; gün kaynakta yok, uydurma) |
| KRONOLOJI_SINIR_AVRUPA_ORTA[13] m-010755 | 1522-09-14 | moskova | A | Ateşkes mevcut durumu (Smolensk Moskova'da) tanır; gövde 1514'te değişti | Yok |
| KRONOLOJI_SINIR_AVRUPA_ORTA[14] m-010992 | 1537-01-01 | litvanya-buyuk-dukalik | C | Gomel zinciri LDK 1281-1569 kesintisiz; Moskova işgali (1535-37) ve dönüşü zincirde yok | Gomel'e isg kaydı (moskova) — tarih kaynakta bulunamadı, kaynak aranmalı |
| KRONOLOJI_SINIR_AVRUPA_ORTA[15] m-011403 | 1563-01-01 | rusya | C | Polotsk zinciri LDK→lehistan kesintisiz; 1563-1579 Rus işgali yok | Polotsk'a isg: rusya 1563→1579 (gün kaynakta bulunamadı; yıl düzeyi) |
| KRONOLOJI_SINIR_AVRUPA_ORTA[17] m-011660 | 1579-01-01 | lehistan | C | Aynı: Polotsk Rus işgalinden dönüş zincirde yok | Önceki satırla birlikte isg bitişi |
| KRONOLOJI_SINIR_AVRUPA_ORTA[19] m-012872 | 1686-05-16 | lehistan | A | Ebedî Barış Andrusovo düzenini kalıcılaştırır; Kiev zincirinde rusya 1667-02-09'da | Yok |
| KRONOLOJI_SINIR_AVRUPA_ORTA[21] m-013873 | 1773-09-30 | lehistan | A | Sejm onayı; devir 1772-08-05'te zincirde (Polotsk, Gomel) | Yok |
| KRONOLOJI_SINIR_AVRUPA_ORTA[24] m-014305 | 1797-01-26 | rusya | A | Üçüncü paylaşmanın kesin düzenlemesi; Varşova prusya 1795-10-24'te zincirde | Yok |
| KRONOLOJI_SINIR_AVRUPA_ORTA[34] m-015624 | 1857-04-11 | rusya | A | Sınır işaretleme senedi; devir 1856-03-30'da zincirde (İsmail, Bolgrad) | Yok |
| KRONOLOJI_SINIR_AVRUPA_ORTA[41] m-017292 | 1918-03-29 | sovyet-rusya | A | Brest-Litovsk onay teatisi; devir imza (03-03) etrafında geniş alan, tek yer (Brest) ölçütü uygunsuz | Yok; madde onay günü olduğu notlanabilir |
| KRONOLOJI_SINIR_AVRUPA_ORTA[66] m-017639 | 1921-04-30 | polonya | A | Riga onay teatisi; fiilî hat 1920-21'de | Yok |
| KRONOLOJI_SINIR_ASYA[58] m-016232 | 1881-08-19 | qing-hanedani | A | İli Antlaşması onay teatisi; hat işaretleme niteliğinde (Zaysan/Markakol) | Gulca 1871-81 Rus isg zincirini ayrıca kontrol et (ölçülmedi) |
| KRONOLOJI_SINIR_ASYA[60] m-016333 | 1885-09-10 | afganistan | A | Londra protokolü sınır tarifidir, Herat gövdesi değişmez | Yok |
| KRONOLOJI_SINIR_ASYA[69] m-016467 | 1893-12-20 | qing-hanedani | A | Barlık protokolü ayrıntılandırma | Yok |
| KRONOLOJI_SINIR_ASYA[90] m-017067 | 1915-06-12 | cin-cumhuriyeti | A | Horgos sınırlandırma protokolü | Yok |
| KRONOLOJI_SINIR_AMERIKA[1] m-014954 | 1825-02-28 | rusya | A | Sınır tarifi (141. meridyen); odak_yer Moskova uygunsuz (imza yeri) | odak_yer'i Alaska/Yukon yerleşimi yap ya da kaldır |
| KRONOLOJI_SINIR_NOKTA2[59] m-015868 | 1867-01-04 | rusya | E | Megrelya Rus topraklarına katıldı (son); Zugdidi zinciri ad ile okunamadı | Zugdidi s: zincirinde megrelya→rusya 1867-01-04 kırılması kontrol et |
| KRONOLOJI_SINIR_NOKTA2[80] m-018494 | 1945-08-20 | sovyet-rusya | C | Aigun zincirinde yalnız 1949 cin-halk; 1945 Sovyet isg kaydı bulunamadı (1912-49 tam okunmadı) | Aigun/Nencheng/Peian için isg: sovyet-rusya 1945-08-20 civarı ekle (kaynak mevcut maddede) |
| KRONOLOJI_SINIR_NOKTA2[81] m-018506 | 1946-03-12 | sovyet-rusya | C | Mukden Sovyet işgali/çekiliş zincirde yok | isg: sovyet-rusya …→1946-03-12 (başlangıç Ağustos 1945 maddelerinden) |
| KRONOLOJI_SINIR_NOKTA2[82] m-018511 | 1946-04-14 | sovyet-rusya | C | Cilin çekilişi zincirde yok | isg bitişi 1946-04-14 |
| KRONOLOJI_SINIR_NOKTA2[83] m-018513 | 1946-04-25 | sovyet-rusya | C | Harbin çekilişi zincirde yok | isg bitişi 1946-04-25 |
| KRONOLOJI_SINIR_NOKTA2[84] m-018514 | 1946-05-03 | sovyet-rusya | A | Çekilmenin tamamlandığı ilanı (özet); odak_yer Moskova uygunsuz | odak_yer'i Mançurya yerleşimi yap; toprak:true gereksiz |
| KRONOLOJI_SINIR_HALEF_1923_2000[19] m-018114 | 1940-06-28 | sovyet-rusya | A | Zincir doğru (Akkirman/Bender 1940-06-28 sovyet-rusya); alarm: devlet=kazanan ama tur=toprak-kayip | tur'u toprak-kazanc yap ya da devlet=romanya-kralligi |
| KRONOLOJI_SINIR_HALEF_1923_2000[118] m-018608 | 1954-02-19 | sovyet-rusya | A | Birlik içi idarî devir; harita birlik cumhuriyetlerini ayrı boyamıyor (ic_not beyanlı) | Yok |
| KRONOLOJI_SINIR_ADALAR_DOGU_ASYA[13] m-018496 | 1945-09-02 | sovyet-rusya | A | Zincirde 1945-09-02 kırılması var (yerlesimler_asya/gdasya); alarm tur=kayıp/devlet=kazanan | tur/devlet eşlemesi |
| KRONOLOJI_SINIR_ADALAR_DOGU_ASYA[15] m-018505 | 1946-02-02 | sovyet-rusya | A | Hukuken katılım; fiilî devir 1945-09-02'de zincirde; 1946-02-02 de dosyalarda geçiyor | Yok |
| KRONOLOJI_SINIR_ISKANDINAVYA[3] m-013583 | 1743-08-18 | rusya | A | Zincir doğru (Lappeenranta 1743-08-18 rusya); alarm tur=kayıp, devlet=kazanan | tur/devlet eşlemesi |
| KRONOLOJI_SINIR_ISKANDINAVYA[7] m-018327 | 1944-06-20 | sovyet-rusya | A | Zincir doğru (Viipuri 1944-06-20 sovyet-rusya); aynı eşleme alarmı | tur/devlet eşlemesi |
| OLAYLAR_ORTACAG_ITALYA_DOGU_AVRUPA[2] m-003085 | 0862-01-01 | kiev-rusu | A | Rurik hanedanının başlangıcı; Kiev Rus'u gövdesi 882'de; Novgorod zinciri 1000'de başlıyor; toprak devri değil | toprak:true kaldırılabilir |
| OLAYLAR_ORTACAG_ITALYA_DOGU_AVRUPA[39] m-004428 | 1036-01-01 | kiev-rusu | A | Hükümdar değişimi (tur hukumdar) | toprak:true gereksiz |
| OLAYLAR_ORTACAG_BOZKIR[10] m-006692 | 1221-01-01 | vladimir-suzdal | A | Tek kale kuruluşu; Nijni Novgorod zinciri 1280'de başlıyor, gövde değişmez | Yok |
| OLAYLAR_LAB19_BOS_1119_SIBIRYA[0] m-013154 | 1709-06-29 | rusya | B | Biysk zinciri rusya 1709-01-01'den; kuruluş günü 1709-06-29 (179 gün fark) | yerlesimler_ek18.js Biysk s: f'i kuruluş gününe hizala (kaynak okunmadı, doğrula) |
| OLAYLAR_LAB19_BOS_1119_SIBIRYA[1] m-013169 | 1710-01-01 | cungar | A | Savaş maddesi, kalıcı devir yok | toprak:true gereksiz |
| OLAYLAR_LAB19_BOS_1119_D[1] m-012861 | 1685-06-01 | rusya | A | Qing Albazin kuşatması (geçici); kalıcı devir 1689-09-06'da zincirde (qing) | Yok; isteğe bağlı kısa isg |
