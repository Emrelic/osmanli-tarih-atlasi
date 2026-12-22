# OLAY-HARİTA UYUM — İNCELEME (HAVVA, KOŞU ÖNCESİ, 22 Aralık 2026)

Araç: arac/olay_harita_uyum.py (modelsiz, salt okur). İnceleme: Sonnet alt ajanlar, atlas-içi tutarlılık (kaynak okunmadı, harita okunmadı: zincir `s:`/`isg:` kayıtları).
Sınıflar: A ölçüt-alarmı · B madde günü yanlış · C harita hatası muhtemel (zincir eksik/yanlış) · D motor-petek yan etkisi/eşik · E ölçülemedi.

| Grup | Madde / hüküm | UYUMSUZ sınıfları |
|---|---|---|
| Rusya | 247 · UYUMLU 196 · UYUMSUZ 51 | A29 B3 C7 D9 E3 |
| Fransa | 194 · UYUMLU 150 · UYUMSUZ 44 | A32 B2 C5 D4 E1 |
| Avusturya/Macaristan/Bohemya/Almanya | 270 · UYUMLU 201 · UYUMSUZ 68 · ÖLÇÜLEMEDİ 1 | A36 B7 C9 D14 E2 |
| İngiltere/ABD | 186 · UYUMLU 145 · UYUMSUZ 39 · ÖLÇÜLEMEDİ 2 | A33 B0 C1 D3 E2 |
| Hindistan + Japonya/Kore | 135+61 · UYUMSUZ 15+11 | Hindistan A7 B3 C3 D2 · Japonya-Kore A3 B1 C2 D5 |

**Ortak araç bulguları (düzeltme önerisi):** ① `devlet:` kazanan taraf ama `tur:toprak-kayip` → araç yönü ters yorumluyor (tarafı çevir) ② `habsburg` kimliği harita kimliği `avusturya`ya takma ad ister ③ pencerede yalnız en yakın sınır bakılıyor, tüm sınırları gez ④ `isg:` işgal kayıtları gövdeyi değiştirmiyor (araç göremez) ⑤ `odak_yer` ülke adıysa yakınlık yanlış ⑥ `--min-km2 50` eşiği küçük enklavları (Subotica, Ungvár, Çandernagor) kaçırıyor.


---

## Rusya  (dal origin/olay-harita-inc-rusya)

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


---

## Fransa  (dal origin/olay-harita-inc-fransa)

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


---

## Avusturya/Macaristan/Bohemya/Almanya  (dal origin/olay-harita-inc-avusturya)

# Olay-harita uyum incelemesi: Avusturya grubu, 68 UYUMSUZ satır

Kaynak: `denetim/OLAY-HARITA-UYUM-2212/avusturya.tsv` (KOŞU ÖNCESİ ölçüm, son koşu 18.12.2026). Yöntem: kronoloji maddesi (b, t, devlet/taraflar, yer, tur) + `data/yerlesimler*.js` `s:` zincirleri + `data/devletler.js` künyesi. `devletler_harita.js` okunmadı (bu worktree'de yok). Zincirler `py` ile `{f,t,d}` üçlüsünden okundu; `kesinlik:`/başka alanla araya girilen kayıtlar okunamadığı için bazı zincirler (örn. Oradea 1557-1692) eksik görünür, bu yerde "zincir eksik okundu" yazıldı. Kaynak okunmadı (atlas içi tutarlılık denetimi); tarih önerisi yoktur, yalnız "hangi iki kayıt çelişiyor" yazıldı.

## Sınıf sayıları

Toplam 68 satır. A ölçüt alarmı: 36 · B madde günü yanlış/çelişkili: 7 · C harita (zincir) hatası muhtemel: 9 · D motor/petek/eşik yan etkisi: 14 · E ölçülemedi: 2

## Ana bulgular (araç/ölçüt)

1. **habsburg ↔ avusturya anahtarı.** Grupta `devlet: habsburg` olan satırlarda araç hiç "habsburg: gövde değişti" bulmadı (tsv: `habsburg:` ile başlayan not = 0; 23 habsburg satırı UYUMLU ise hepsi karşı taraf sayesinde: ispanya, almanya, varsova-dukaligi...). `data/yerlesimler*.js` `s:` zincirleri `d:"avusturya"` yazıyor (habsburg yazan dosya 0), `devletler.js` habsburg kaydı `harita:"avusturya"`, `arac/renkler.py` 5210: "avusturya anahtarı -> habsburg künye id çevirisi (KASA), aynı polity". Zincirdeki kırılmalar (Split, Zadar 1797-10-17; Orbetello 1707; Guastalla 1746; Cetinje 1916-01-13; Halych 1918-11-12...) tam olay gününde var; araç gövde değişimini "habsburg" anahtarı altında göremiyor. Düzeltme: `arac/olay_harita_uyum.py` aday listesine `harita:` takma adını (habsburg → avusturya) ekleyip Avusturya grubunu yeniden koşmak (DEVLET_HARITA'da hangi anahtar varsa o). Bu satırlar "A (anahtar eşleme)" diye sınıflandı; yeniden koşuda C/D'ye düşenler çıkabilir.
2. **Tür/yön ters.** `toprak-kayip` etiketli ama `devlet:` kazanan taraf (Stavoren/Leeuwarden 1515, Ungvár 1938, Eupen 1940, Brüksel 1918...) ya da `toprak-kazanc` etiketli ama `devlet:`/`taraflar[0]` kaybeden (Belgrad 1284, Feldkirch/Lienz/Bregenz) olunca araç yönü ters bekliyor; harita (zincir) doğru. Düzeltme: maddede `devlet:` kazananı, `tur`u onun bakışını göstermeli ya da araç `taraflar` yönünü tür bakışına göre çevirmeli.
3. **Antlaşma/onay/sınır tespiti maddeleri** (toprak:true ama fiilî devir başka gün ya da hiç yok): araç "gövde değişmedi" der, kronoloji doğrudur. Öneri: `toprak:true` bayrağını yalnız fiilî devir gününe bırakmak ya da araçta `antlasma` tür için "kayma>30 gün ise ölçüt dışı" kuralı.
4. **Araç yalnız pencerenin en yakın sınırına bakıyor** (`break`): Kuzey Schleswig'de 1920-06-15 doğru sınır (-20 gün) varken 07-05'teki başka sınır (Danimarka -579) seçildi.
5. **Eşik:** Subotica ±36 km², Ungvár +33 km² gibi gerçek ve doğru yönlü değişimler `--min-km2 50` altında kaldı (D).
6. **Yer çözümü hataları:** Aargau → "Berlin", 1893 Ren düzenlemesi → "Macaristan", 1795 Avusturya Hollandası ilhakı → "Viyana", 1884 Yeni Gine → "Almanya", 1816 Aachen → "Hollanda". Yakınlık ölçümü bu satırlarda anlamsız.

## Tablo

Sınıflar: A ölçüt alarmı · B madde günü yanlış/çelişkili · C harita (zincir) hatası muhtemel · D motor/petek/eşik yan etkisi (zincir doğru) · E ölçülemedi.

| anahtar (kimlik) | gün | devlet | sınıf | gerekçe | öneri |
|---|---|---|---|---|---|
| EK16[16] m-014323 | 1797-10-17 | habsburg | A | Split/Zadar zinciri tam günde venedik→avusturya; araç yalnız fransa-cumhuriyet'i (Ion adaları, 310 km) ölçmüş, habsburg anahtarı gövde değişimi vermedi | araç: habsburg→avusturya takma adı; yeniden koş |
| ORTA[0] m-008408 | 1348-01-01 | polonya-erken | A | Polonya Silezya iddiasından vazgeçti; Breslau/Olomouc `bohemya` 1281-1526 kesintisiz, yani harita zaten Çek; devir yok | `toprak:true` kaldırılmalı ya da tür `diplomasi` |
| ORTA[1] m-009035 | 1398-10-12 | litvanya-buyuk-dukalik | C | Samogitya'nın Tarikat'a bırakılması; Samogitya'da yerleşim bulunamadı (Telšiai/Raseiniai yok), Šiauliai 1281-1569 tek parça litvanya | `yerlesimler_ek7.js`: Samogitya merkezleri için 1398-1409 teuton-devleti dilimi (kaynaklı); yoksa petek emilmesi |
| ORTA[2] m-009156 | 1404-05-23 | polonya-erken | A | "Samogitya yine Tarikat'ta kaldı": değişim yok, kırılma beklenmez | `toprak:true` kaldır |
| ORTA[4] m-009524 | 1435-12-31 | polonya-erken | A | Brześć Kujawski barışı: toprak devri değil (Švitrigaila karşıtı barış) | `toprak:true` kaldır |
| ORTA[5] m-010061 | 1479-01-01 | macaristan | C | Moravya/Silezya/Lusatya Corvinus'a; Olomouc ve Breslau zinciri `bohemya` kesintisiz (1526'ya dek), Macar dilimi yok. Madde günü yıl hassasiyeti (Olmütz Temmuz 1479) | `yerlesimler.js` Olomouc/Breslau/Bautzen vb. için macaristan dilimi (kaynak şart); Corvinus fiilî hâkimiyeti ayrıca beyan |
| ORTA[16] m-011531 | 1571-03-10 | erdel | A | Speyer onayı: erdel künyesi f 1541-08-29, onayla gövde değişimi beklenmez; Oradea zinciri eksik okundu | `toprak:true` kaldır ya da tür değiştir |
| ORTA[18] m-012471 | 1645-12-16 | erdel | C | Yedi Macar kontluğu Rákóczi'ye; Tokaj ve Kassa `macaristan-habsburg` 1526/1565-1682 kesintisiz, kontluk dilimi zincirde yok | Zemplén/Szabolcs/Szatmár vb. merkezlere erdel dilimi (kaynak; 1645-1648 süreli); yoksa maddenin `toprak:true`su indirilmeli |
| ORTA[21] m-013873 | 1773-09-30 | lehistan | A | Sejm onayı; fiilî devir 1772 (Halych zinciri 1772-08-05 lehistan→avusturya); onay günü gövde değişmez | `toprak:true` kaldır |
| ORTA[22] m-013926 | 1776-07-04 | habsburg | A | Bukovina sınır senedi; Çernovitz zinciri 1775-05-07'de avusturya (devir o gün); habsburg anahtarı sorunu da var | `toprak:true` kaldır (sınır senedi) |
| ORTA[23] m-013969 | 1779-05-13 | habsburg | C | Innviertel (Braunau, Ried, Schärding) için yerleşim yok; bölge en yakın peteğe emilmiş olabilir; habsburg anahtarı da etkili | `yerlesimler_avrupa.js`: Braunau am Inn, Ried im Innkreis, Schärding bavyera→avusturya 1779-05-13 (kaynak) |
| ORTA[24] m-014305 | 1797-01-26 | rusya | A | 3. paylaşma kesin düzenlemesi; fiilî paylaşma 1795 (Šiauliai 1795-10-24 rusya); düzenleme gövdeyi değiştirmez | `toprak:true` kaldır |
| ORTA[30] m-014863 | 1820-11-23 | karadag | A | Sınır antlaşması (işaretleme), devir yok; Cetinje zinciri bu tarihte kırılmıyor | `toprak:true` kaldır |
| ORTA[33] m-015436 | 1848-03-05 | habsburg | A | Rumburg bölgeleri küçük sınır düzeltmesi; yerleşim yok (Rumburg bulunamadı) ve habsburg anahtarı | `toprak:true` kaldır (köy ölçeği) |
| ORTA[37] m-016747 | 1908-10-07 | habsburg | A | Bosna ilhakı: Saraybosna zinciri 1878-07-29'dan beri `avusturya`, 1908-10-05'te aynı sahip bölünmesi; egemenlik değişimi boyada görünmez | `toprak:true` kaldır ya da `tur:ilhak-hukuki` |
| ORTA[41] m-017292 | 1918-03-29 | sovyet-rusya | A | Çok bölgeli madde (Baltık, Ukrayna, Kars-Batum), yer tek nokta (Brest); Sovyet gövdesi -7929 km² tam -1 günde değişti, 692 km uzakta (Kars bölgesi muhtemel) | maddeyi bölge bölge parçala ya da `yer_kon` kaldır |
| ORTA[54] m-017538 | 1920-03-31 | romanya-kralligi | C | Rumen ordusunun Tisza ötesini boşaltması; Debrecen `macaristan-naiplik` 1918-11-16'dan kesintisiz, Rumen işgal dilimi yok (Oradea'da 1919-04-20 romanya katmanı var) | `yerlesimler_kdmacar.js` Debrecen: 1919-?..1920-03-31 romanya işgal dilimi (kaynak; gün bulunamadı) |
| ORTA[59] m-017585 | 1920-08-30 | cekoslovakya | D | Ungvár zinciri 1919-09-10'dan cekoslovakya; araç tam günde +33 km² (16 km) buldu, eşik 50 altında; olay Rutenya'nın doğu dilimi | `--min-km2 10` ile yeniden bak; madde günü 1920-08-30'da Rumen çekilmesi için başka kayıtlarla çelişki kontrolü |
| ORTA[60] m-017586 | 1920-08-31 | polonya | C | Doğu Prusya plebisiti köyleri Polonya'ya; Soldau/Działdowo için yerleşim yok; köy ölçeği, haritada görünmeyebilir (düşük öncelik) | Działdowo/Soldau yerleşimi + zincir (kaynak), ya da `toprak:true` kaldır |
| ORTA[64] m-017608 | 1920-12-17 | saar-havzasi-mandasi | A | Sınırın notalarla tespiti; Saarbrücken zinciri 1920-01-10'da mandaya geçmiş, bu tarihte değişim yok | `toprak:true` kaldır |
| ORTA[73] m-017676 | 1922-01-01 | macaristan-naiplik | A | Sopron zinciri macaristan-naiplik 1918-11-16'dan kesintisiz (plebisitle kalan bölge), Burgenland'ın ayrılışı m-017651'de (1921-07-26, UYUMLU); araç -235 km² ile yön ters buldu | `toprak:true` kaldır ya da tür `plebisit` |
| BATI[2] m-009290 | 1415-01-01 | isvicre | C | Aargau fethi; Aarau/Brugg/Lenzburg/Zofingen/Baden (AG) yerleşimi yok, yer "Berlin" diye yanlış çözülmüş; gün yıl hassasiyetinde | `yerlesimler*.js`: Aargau merkezleri 1415 habsburg→isvicre (Eidgenossen) (kaynak; HLS), `yer_kon` ekle |
| BATI[3] m-010131 | 1482-12-23 | fransa | A | Arras Antlaşması vaadi; Arras zinciri 1477-1493 fransa, devir 1493-01-01 (almanya) zincirde; 1482'de gövde değişimi beklenmez | `toprak:true` kaldır; 1493 kaydı kontrol |
| BATI[22] m-014266 | 1795-10-01 | fransa-cumhuriyet | A | Aynı olay BENELUX[51] (1795-10-01, avusturya-hollandasi bitti) UYUMLU; bu kayıt yer "Viyana" ile yanlış çözülmüş (611 km); Brüksel zinciri 1795-10-01 ✓ | çift madde: birine indir; `yer_kon` Brüksel |
| BATI[32] m-014801 | 1816-06-26 | hollanda | A | Aachen sınır antlaşması: Moresnet/Prusya sınırı küçük düzeltme, Moresnet yerleşimi yok, yer "Hollanda" | `toprak:true` kaldır |
| BATI[44] m-016190 | 1879-06-24 | isvicre | A | İsviçre-Almanya sınır antlaşması (Untersee/Konstanz): sınır işaretleme, alan -18 km² | `toprak:true` kaldır |
| BATI[45] m-016461 | 1893-07-21 | isvicre | A | Ren düzenlemesi: sınır nehir ortası, alan devri yok; yer "Macaristan" yanlış çözülmüş (668 km) | `toprak:true` kaldır |
| BATI[54] m-017512 | 1920-01-01 | italya | B | "Saint-Germain yürürlüğe girdi" günü 1920-01-01; kardeş madde m-017569 yürürlüğü 1920-07-16'da (UYUMLU); zincir Tarvis/Brixen 1918-11-03 italya (fiilî işgal) | günü kaynakla (Saint-Germain yürürlük) doğrula; zincir 1918-11-03 de beyan edilmeli (çelişki defteri) |
| BATI[56] m-017565 | 1920-07-05 | danimarka | B | Haderslev/Sønderborg/Aabenraa/Tønder zinciri 1920-06-15 (madde 07-05, 20 gün fark); araç yalnız en yakın sınırı (07-05, -579 km²) aldı, 06-15'i görmedi | kaynakla hangi gün: çelişki defteri; araç tüm sınırları gezmeli |
| BATI[113] m-018168 | 1941-04-11 | macaristan-naiplik | D | Subotica zinciri tam günde yugoslavya→macaristan-naiplik; araç +36 km² buldu (6 km), eşik 50 altı | `--min-km2 10`; aksi sorun yok |
| BATI[114] m-018382 | 1944-10-10 | macaristan-naiplik | D | Aynı: zincir 1944-10-10'da macaristan-naiplik→yugoslavya; -36 km², eşik altı | `--min-km2 10` |
| BATI[125] m-013127 | 1707-01-01 | habsburg | A | Orbetello zinciri 1707-01-01 ispanya→avusturya ✓; araç yalnız ispanya'yı (+15252 yön ters) ölçtü, habsburg anahtarı | araç düzeltmesi |
| BATI[128] m-013601 | 1746-01-01 | habsburg | A | Guastalla zinciri 1746-01-01 avusturya ✓ (1748'de parma); habsburg anahtarı | araç düzeltmesi |
| BATI[134] m-017102 | 1916-01-13 | habsburg | A | Cetinje zinciri 1916-01-13 avusturya ✓; habsburg anahtarı; karadag dilimiyle çakışma var | araç düzeltmesi; Cetinje karadag/avusturya çakışması denetlensin |
| AFRIKA[8] m-016897 | 1913-03-11 | almanya | A | Nijerya-Kamerun sınır antlaşması (Yola'dan denize): işaretleme; Yola 1901'den ingiltere, değişim yok | `toprak:true` kaldır |
| AFRIKA[13] m-016327 | 1885-04-01 | almanya | A | Nüfuz alanları sözleşmesi (Rio del Rey): fiilî devir yok | `toprak:true` kaldır |
| OKYANUSYA[0] m-016282 | 1884-01-01 | almanya | B | Yeni Gine kuzey kıyısı: madde 1884-01-01 (yıl hassasiyeti), Finschhafen/Madang zinciri 1884-11-03 (307 gün fark); yer "Almanya" yanlış çözülmüş | maddenin günü zincirle karşılaştırılsın (kaynak); `yer_kon` Finschhafen |
| NOKTA3[14] m-016577 | 1899-02-12 | almanya | B | Tinian (House of Taga) zinciri 1899-11-17 ispanya→almanya; madde 1899-02-12 antlaşma imzası (278 gün) | iki olay: imza ve devir; devir günü için ayrı madde (kaynak) ya da gün birleştirme (çelişki defteri) |
| NOKTA2[23] m-010570 | 1515-01-01 | habsburg-hollandasi | A | Stavoren zinciri 1515-01-01 saksonya→habsburg-hollandasi ✓; `devlet:` alıcı ama tür `toprak-kayip` (araç yönü ters); m-010572 ile çift | tür `toprak-kazanc` ya da `devlet:saksonya`; çift madde birleşsin |
| HALEF[10] m-018026 | 1938-11-02 | macaristan-naiplik | A | Ungvár zinciri 1938-11-02 cekoslovakya→macaristan-naiplik ✓; `devlet:` alıcı, tür `toprak-kayip` (+39113 yön ters) | tür/devlet uyumu (kayıp = cekoslovakya) |
| ONCE1281[162] m-007519 | 1272-01-01 | macaristan | A | Vidin zinciri 1272-01-01 macaristan→__BOSLUK__ ✓; Macaristan'ın net gövdesi o gün başka yerlerde +57645 (1272 dönem başı), net alan ölçütü Vidin kaybını gösteremez | yerel ölçüt (yer civarı fark) kullan; harita sorunu yok |
| ONCE1281[196] m-004435 | 1038-01-01 | almanya | B | Besançon zinciri 1032-09-06'da almanya başlıyor; 1038-01-01 aynı sahip bölünmesi (almanya→almanya); madde bu bölünmeden üretilmiş | madde günü zincir başlangıcına (1032-09-06, kaynağıyla) taşınsın |
| ONCE1281[346] m-013851 | 1772-01-01 | habsburg | B | Halych zinciri 1772-08-05 lehistan→avusturya; madde 1772-01-01 (213 gün); habsburg anahtarı da var | gün zincirdeki kaynaklı güne (1772-08-05) ayarlanmalı |
| ONCE1281[347] m-017386 | 1918-11-12 | habsburg | A | Halych zinciri 1918-11-12 avusturya→bati-ukrayna ✓; habsburg anahtarı, taraflarda bati-ukrayna yok | `taraflar`a bati-ukrayna ekle; araç düzeltmesi |
| BENELUX[28] m-010572 | 1515-01-01 | habsburg-hollandasi | A | Leeuwarden zinciri 1515-01-01 ✓; tür/devlet ters; m-010570 ile çift | m-010570 ile aynı |
| BENELUX[64] m-016978 | 1914-08-20 | almanya | D | Brüksel zinciri 1914-08-20 ✓; `toprak-kayip` + devlet almanya ters etiket; ayrıca harita 08-20'de Almanya sınırı üretmemiş (en yakın değişim +9 gün, 385 km) | etiket düzelt; sonra yeniden koş: 1914 işgal dilimi sınır üretiyor mu |
| BENELUX[65] m-017406 | 1918-11-22 | belcika | E | Brüksel zinciri 1918-11-22 almanya→belcika ✓; araç Almanya +11005 km² (yön ters) gösterdi, harita okunamadan açıklanamaz | koşu sonrası fark geometrisi (almanya 1918-11-22) |
| BENELUX[71] m-018103 | 1940-05-18 | almanya | A | Eupen zinciri 1940-05-18 belcika→almanya ✓; Almanya +4085 tam gün 0 km; `toprak-kayip` etiketi yanlış yönde | tür `toprak-kazanc` ya da devlet belcika |
| BENELUX[85] m-018396 | 1944-11-06 | almanya | D | Middelburg zinciri 1944-11-06 ✓; Almanya gövdesi bu gün değişmemiş (14 gün sonra, 314 km); tek şehir, petek/dönem sınırı oluşmamış | motor/dönem sınırı; zincir doğru |
| BENELUX[88] m-018446 | 1945-04-14 | almanya | D | Arnhem zinciri 1945-04-14 ✓; en yakın değişim +8 gün, 774 km | aynı |
| BENELUX[89] m-018448 | 1945-04-15 | almanya | D | Leeuwarden zinciri 1945-04-15 ✓; +7 gün, 778 km | aynı |
| BENELUX[90] m-018449 | 1945-04-16 | almanya | D | Groningen zinciri 1945-04-16 ✓; +6 gün, 730 km | aynı |
| BENELUX[91] m-018460 | 1945-05-05 | almanya | D | Rotterdam zinciri 1945-05-05 ✓; -2 gün, 913 km (başka yer) | aynı |
| BENELUX[92] m-016971 | 1914-08-07 | almanya | D | Liège zinciri 1914-08-07 ✓; en yakın Alman değişimi -4 gün +8526, 462 km (başka olay); işgal günü sınır yok; etiket ters | 1914 işgal dilimi sınır üretiyor mu bak; etiket düzelt |
| BENELUX[93] m-017000 | 1914-10-10 | almanya | D | Anvers zinciri 1914-10-10 ✓; Alman gövdesi +4 gün -153, 382 km | aynı |
| BENELUX[94] m-017001 | 1914-10-11 | almanya | D | Gent zinciri 1914-10-11 ✓; +3 gün -153, 429 km | aynı |
| BENELUX[95] m-017407 | 1918-11-23 | belcika | E | Liège/Anvers/Gent zincirleri 1918-11-23 ✓; araç Almanya +11005 yön ters, haritasız açıklanamaz (BENELUX[65] ile aynı) | aynı |
| BENELUX[96] m-039421 | 1464-01-01 | almanya | D | Emden zinciri 1464-01-01 frizya-ozgurlugu→almanya ✓; ±30 günde gövde değişimi yok (tek şehir/petek) | motor/petek; zincir doğru |
| BENELUX[97] m-039422 | 1744-05-25 | prusya | D | Emden zinciri 1744-05-25 almanya→prusya ✓; gövde değişmemiş | aynı |
| 2S_0918[34] m-007703 | 1284-01-01 | macaristan | A | Belgrad zinciri 1284-01-01 macaristan→sirbistan-nemanjic ✓; `taraflar[0]` kaybeden, tür kazanç (macaristan -819 yön ters) | `devlet:sirbistan-nemanjic` yaz |
| 2S_0918[36] m-008559 | 1358-05-27 | dubrovnik | B | Dubrovnik zinciri 1358-02-18 venedik→macaristan; madde Višegrad Ayrıcalığı 1358-05-27 (98 gün fark); iki ayrı olay | iki madde ayrılsın (Zadar 1358-02-18, Višegrad 05-27) ya da `toprak:true` yalnız Zadar'da (kaynak) |
| OK109[6] m-017497 | 1919-09-10 | avusturya-cumhuriyet | A | Saint-Germain imzası; zincir kırılmaları başka devletlerde (Ungvár ve Zadar 1919-09-10 ✓), `taraflar` yalnız avusturya-cumhuriyet; Avusturya gövdesi yürürlükte (1920-07-16) değişir | `taraflar` genişlet; `toprak:true` yürürlük maddesinde kalsın |
| BIZANS_BALKAN[44] m-005002 | 1091-01-01 | macaristan | C | Slavonya Macaristan'a: Zagreb zinciri 1272-01-01'de başlıyor, 1091-1272 dilimi yok; yıl hassasiyeti | Zagreb/Slavonya merkezleri için macaristan 1091 dilimi (TDV Hırvatistan, kaynak) |
| LAB19_P2[4] m-008524 | 1355-12-20 | macaristan | C | "Belgrad yeniden Macar idaresine geçti"; Belgrad zinciri 1319-1403 macaristan tek parça, 1319-1355 Sırp (Duşan) dilimi yok: madde ile zincir çelişiyor | çelişki defteri; hakemli karar sonrası ya zincir bölünür ya madde düzelir |
| AVMAC_A[16] m-008755 | 1379-01-01 | almanya | A | Feldkirch zinciri 1379-01-01 avusturya ✓; `taraflar[0]` almanya (kaybeden), tür kazanç; habsburg anahtarı | `devlet:habsburg` + araç düzeltmesi |
| AVMAC_A[17] m-010345 | 1500-04-12 | almanya | A | Lienz zinciri 1500-04-12 avusturya ✓; aynı | aynı |
| AVMAC_A[18] m-010766 | 1523-01-01 | almanya | A | Bregenz zinciri 1523-01-01 avusturya ✓; aynı | aynı |
| AVMAC_C[10] m-018314 | 1944-03-19 | almanya | A | Alman işgali Macar egemenliğini kaldırmadı; Peşte zinciri macaristan-naiplik 1918-11-16..1946-02-01 kesintisiz (Belçika 1940'taki işgal katmanı Macaristan'a uygulanmamış) | `toprak:true` kaldır ya da Macaristan'a işgal katmanı (karar: Emre, kapsam) |

## Kısa öneri özeti (dosya düzeyinde)

- `arac/olay_harita_uyum.py`: habsburg → avusturya takma adı; `toprak-kayip`/`kazanc` yönünü `devlet`e göre okuma; her adayda pencerenin TÜM sınırlarını gez (yalnız en yakın değil); eşik uyarısı (`--min-km2 10` ile Subotica/Ungvár UYUMLU olur).
- Veri (C sınıfı, yeni zincir/yerleşim ister; kaynak sırası ve TDV/akademik teyit zorunlu, burada kaynak okunmadı): Samogitya 1398-1409 (Telšiai/Raseiniai yerleşimi yok), Moravya-Silezya 1469-1490 Corvinus (Olomouc/Breslau `bohemya` kesintisiz), Erdel'e geçen yedi kontluk 1645 (Tokaj/Kassa kesintisiz `macaristan-habsburg`), Innviertel 1779 (yerleşim yok), Aargau 1415 (yerleşim yok), Debrecen 1919-20 Rumen işgali (zincirde yok), Zagreb/Slavonya 1091 (zincir 1272'de başlıyor), Belgrad 1355 (zincir 1319-1403 kesintisiz `macaristan`, madde 1355'te "yeniden Macar" diyor; çelişki defterine).
- Gün çelişkileri (B, çelişki defteri/hakemli karar): Saint-Germain yürürlük 1920-01-01 ↔ kardeş madde m-017569 1920-07-16; Kuzey Schleswig 1920-07-05 ↔ zincir 1920-06-15; Yeni Gine 1884-01-01 ↔ zincir 1884-11-03; Tinian 1899-02-12 ↔ zincir 1899-11-17; Halych 1772-01-01 ↔ zincir 1772-08-05; Besançon 1038-01-01 ↔ zincir 1032-09-06 (1038 aynı-sahip bölünmesi); Dubrovnik 1358-05-27 ↔ zincir 1358-02-18.
- Çift kayıt: m-010570 ile m-010572 (Stavoren/Leeuwarden 1515 Frizya satışı) aynı olay; m-014266 ile BENELUX[51] aynı olay (biri UYUMLU).
- Zincir notu: Cetinje'de `karadag` 1697..1918-11-26 ile `avusturya` 1916-01-13..1918-11-26 aynı aralıkta çakışıyor (işgal katmanı mı, çakışma mı denetlenmeli).


---

## İngiltere/ABD  (dal origin/olay-harita-inc-ingiltere)

# Olay-harita uyum incelemesi: İngiltere / ABD (22 Aralık 2026)

Girdi: `ingiltere-abd.tsv`, hukum=UYUMSUZ, 39 satır. Yöntem: madde metni + data/yerlesimler*.js `s:`/`isg:` zincirleri okundu (harita okunmadı; devletler_harita.js yok). Veriye yazılmadı.

## Sınıf sayıları
- A ÖLÇÜT-ALARMI: 33
- B MADDE-GÜNÜ-YANLIŞ: 0
- C HARİTA-HATASI-MUHTEMEL: 1
- D MOTOR-PETEK-YAN-ETKİSİ: 3
- E ÖLÇÜLEMEDİ: 2

Genel bulgular:
1. ABD Bağımsızlık Savaşı işgal/tahliye maddeleri (8 satır) yerleşimlerde `isg:[{f,t,d:"ingiltere"}]` ile tutuluyor (ör. Savannah isg 1778-12-29..1782-07-11, Wilmington 1781-01-28..1781-11-18); `s:` zinciri ABD'de kalıyor, gövde değişmez. Araç `isg:` görmez. Haritada işgal gösterimi isg ile doğru.
2. `odak_yer` ülke/başkent adı olan maddelerde (Britanya, Mısır, Paris, Moskova, Philadelphia) yakınlık ölçütü saçma uzaklık verir: Rodezya, Sudan, Fransa-Kamerun, Rusya, BC-Kanada. Düzeltme: odak_yer olay yerine (Salisbury/Bulawayo, Hartum, Duala/Yaunde, Victoria/Vancouver...).
3. Sınır tarifi/onay/teyit antlaşmaları toprak devri değil (1885, 1890, 1894, 1913, 1919, 1922, 1825, 1842 vb.); `toprak:true` ama gövde değişmesi beklenmez.
4. `toprak-kazanc`/`toprak-kayip` etiketi ile taraf eşlemesi ters: Sarawak, Mariana, Kunashiri, Ogasawara, Kerkük/Altınköprü, Delhi.

## Satır tablosu
anahtar | gün | devlet | sınıf | gerekçe | öneri

KRONOLOJI_SINIR_AFRIKA[1] m-017697 | 1922-07-20 | fransiz-kamerun-mandasi | A | Mandate onayı; Yaunde zinciri 1916-02-16..1922-07-20 fransa-cumhuriyet, kırılma var. Uyumsuzluk yalnız 3 odak yerden ilkinin uzaklığı (631 km) | odak_yer'e Duala'yı öne al; araç çok-odak desteklesin
KRONOLOJI_SINIR_AFRIKA[4] m-017750 | 1923-09-12 | ingiliz-guney-rodezya | A | Alan farkı 18779 km2, kayma 19 gün; odak_yer "Britanya" yanlış eşleşmiş (5028 km) | m-017750 odak_yer: Salisbury (Harare)/Bulawayo
KRONOLOJI_SINIR_AFRIKA[6] m-016575 | 1899-01-19 | ingiliz-sudani | A | Alan 1,75 milyon km2 değişiyor; odak_yer "Mısır" ülke adı, 705 km | odak_yer: Hartum/Omdurman
KRONOLOJI_SINIR_AFRIKA[8] m-016897 | 1913-03-11 | almanya | A | Nijerya-Kamerun sınır tarifi (Yola-deniz), devir yok; gövde değişmez | toprak:true yerine sınır tarifi türü; ölçüt dışı bırak
KRONOLOJI_SINIR_AFRIKA[9] m-017105 | 1916-02-18 | fransa-cumhuriyet | A | Alan +183999 km2 kayma 0; yalnız odak "Paris" 654 km | odak_yer: Mora/Duala
KRONOLOJI_SINIR_AFRIKA[10] m-017478 | 1919-07-10 | fransa-cumhuriyet | A | Milner-Simon, gövde değişti (4761 km2, -12 gün); odak "Paris" | odak_yer: Duala/Yaunde
KRONOLOJI_SINIR_AFRIKA[13] m-016327 | 1885-04-01 | almanya | A | Nüfuz alanı sözleşmesi, mülkiyet devri yok | toprak:true gözden geçir
KRONOLOJI_SINIR_AFRIKA[21] m-016969 | 1914-08-07 | ingiltere | A | Lomé işgali; Togo yerleşimleri isg: kaydıyla (ör. data/yerlesimler_afrika2.js:548 isg 1914-08-26..1919-06-28 ingiltere); Lomé adlı yerleşim kaydı bulunamadı | isg zinciri doğru; Lomé kaydı adı ara, yoksa beyan
KRONOLOJI_SINIR_AFRIKA[22] m-016983 | 1914-08-26 | alman-togo | A | Ortak İngiliz-Fransız yönetimi isg: ile tutuluyor (isg f=1914-08-26 tam gün) | düzeltme gerekmez
KRONOLOJI_SINIR_ASYA[44] m-014796 | 1816-03-04 | ingiliz-hindistani | A | Sugauli, alan -93 km2; odak Leh/Katmandu olayın yeri değil | odak_yer: Almora/Kumaon
KRONOLOJI_SINIR_ASYA[51] m-015717 | 1860-11-01 | ingiliz-hindistani | E | Terai iadesi Nepal'e; odak Gorakhpur (zincir 1801-1947 ingiliz-hindistani) iade bölgesi değil; iade edilen yerleşimlerin zincirine bakılmadı | Banke/Bardiya/Kailali yerleşimlerinin 1860 kırılmasını ara (bulunmadı/denenmedi ayrı)
KRONOLOJI_SINIR_ASYA[64] m-016418 | 1890-08-27 | ingiliz-hindistani | A | Sikkim-Tibet sınır tarifi, devir yok | ölçüt dışı
KRONOLOJI_SINIR_ASYA[70] m-016480 | 1894-08-23 | ingiliz-hindistani | A | Burma-Çin sınır tarifi; Bhamo zinciri 1885-11-28 ingiliz-hindistani, değişim yok | ölçüt dışı
KRONOLOJI_SINIR_ASYA[79] m-016579 | 1899-03-19 | ingiltere | A | Yeni Toprakların kara sınırı tespiti, yeni devir değil; alan değişti (30325, +21 gün) ama 1733 km uzak | odak_yer: Shenzhen sınırı/Yeni Topraklar
KRONOLOJI_SINIR_ASYA[84] m-016763 | 1909-07-09 | siyam-chakri | D | Kedah zincirinde 1909-07-10 ingiliz-malaya kırılması var (1 gün fark); petek alan farkı -32 km2 | düzeltme yok
KRONOLOJI_SINIR_ASYA[93] m-017488 | 1919-08-08 | afganistan | A | Sınırın kabulü, devir yok | ölçüt dışı
KRONOLOJI_SINIR_ASYA[95] m-017684 | 1922-02-06 | afganistan | A | Torham sırtı küçük şerit, petek çözünürlüğünün altında; yürürlük/onay | ölçüt dışı
KRONOLOJI_SINIR_AMERIKA[1] m-014954 | 1825-02-28 | rusya | A | 141. meridyen sınır tarifi, devir yok; odak Moskova | ölçüt dışı
KRONOLOJI_SINIR_AMERIKA[2] m-015352 | 1842-08-09 | abd | A | Webster-Ashburton sınır kesinleşmesi; alan -20 km2 | ölçüt dışı
KRONOLOJI_SINIR_AMERIKA[12] m-015991 | 1871-07-20 | kanada | A | Alan +519484 km2, kayma 0; odak "Britanya" yanlış (3452 km) | odak_yer: Victoria (BC)
KRONOLOJI_SINIR_AMERIKA[23] m-013929 | 1776-09-15 | ingiltere | A | New York işgali isg: ile; s: abd/ingiltere gövdesi sabit | isg tür; ölçüt isg okusun
KRONOLOJI_SINIR_AMERIKA[24] m-014032 | 1783-11-25 | abd | A | Tahliye = isg bitişi, s: zinciri zaten abd | aynı
KRONOLOJI_SINIR_AMERIKA[25] m-013937 | 1777-09-26 | ingiltere | A | Philadelphia işgali isg tür | aynı
KRONOLOJI_SINIR_AMERIKA[27] m-013977 | 1780-05-12 | ingiltere | A | Charleston işgali isg tür | aynı
KRONOLOJI_SINIR_AMERIKA[28] m-014014 | 1782-12-14 | abd | A | Tahliye = isg bitişi | aynı
KRONOLOJI_SINIR_AMERIKA[30] m-014010 | 1782-07-11 | abd | A | Savannah isg 1778-12-29..1782-07-11 tam gün uyumlu | aynı
KRONOLOJI_SINIR_AMERIKA[31] m-013985 | 1781-01-28 | ingiltere | A | Wilmington isg 1781-01-28 uyumlu; araç -27 gün başka kırılmayı yakaladı | aynı
KRONOLOJI_SINIR_AMERIKA[32] m-013994 | 1781-11-18 | abd | A | Wilmington isg bitişi 1781-11-18 uyumlu | aynı
KRONOLOJI_SINIR_NOKTA2[26] m-015632 | 1857-09-21 | ingiliz-hindistani | A | Delhi 1803'ten beri ingiliz-hindistani; zincir kırılması 1857-09-21 var (k:1). toprak-kayip yönü Bâbürlü açısından, araç ters okuyor | tür/taraf eşlemesi
KRONOLOJI_SINIR_HALEF_1923_2000[62] m-018521 | 1946-07-01 | sarawak-tac-kolonisi | A | Kuching zinciri 1841-09-24..1946-07-01 sarawak-brooke, kırılma var; alan negatif = Brooke kaybı | araç tarafı ters varsayıyor
KRONOLOJI_SINIR_HALEF_1923_2000[276] m-018798 | 1986-11-03 | abd | A | Vesayet sonu Commonwealth; ABD kazancı, araç vesayet alanını ABD'den düşüyor (-1502) | taraf eşlemesi
KRONOLOJI_SINIR_ONCE1281_GERIYE[358] m-017179 | 1917-01-01 | ingiltere | D | Remle zincirinde 1917-01-01 ingiltere kırılması var (data/yerlesimler*.js, Remle (Ramla)); tek küçük petek, gövde farkı 0 | zincir doğru
KRONOLOJI_SINIR_ONCE1281_GERIYE[363] m-017180 | 1917-01-01 | osmanli | D | Aynı Remle kırılması (kaynakta gün yok, yıl); zincirde 1516-1917 Osmanlı dilimi okunamadı, bakılmadı | Remle s: 1516-1917 osmanli dilimini doğrula
KRONOLOJI_SINIR_ONCE1281_GERIYE[390] m-004814 | 1076-01-01 | ingiltere | E | Canterbury 1076 başlangıç: zincir ayrıntısı (wessex 0825-0927 sonrası) okunmadı; "öncesi belirsiz" beyanlı yerleşim künyesi | Canterbury s: 927-1076 dilimini kontrol et
KRONOLOJI_SINIR_KARAYIP_ADALAR[0] m-012242 | 1627-01-01 | fransa | C | Madde "Basseterre bu tarihten itibaren Fransız gösterilir" diyor; ama Basseterre zinciri 1713-07-13 ingiltere ile başlıyor (kur 1713), 1627-1713 Fransız dilimi YOK | Basseterre s:'e 1627..1713 fransa dilimi (kaynaklı) ekle; ya da madde metnini düzelt. Bulunamadı: dilimi yazan yerlesimler kaydı
KRONOLOJI_SINIR_ADALAR_DOGU_ASYA[13] m-018496 | 1945-09-02 | sovyet-rusya | A | Kunashiri zinciri 1945-09-02 meiji->sovyet-rusya, kırılma tam gün var; araç tür toprak-kayip + Sovyet kazancını ters okudu | taraf eşlemesi
KRONOLOJI_SINIR_ADALAR_DOGU_ASYA[17] m-018720 | 1968-06-26 | japonya-devleti | A | Ogasawara iadesi, Chichijima zinciri 1945-09-02 sonrası; alan +522 uyum, abd için ters okuma | taraf eşlemesi
OLAYLAR_LAB19_2S_P6[24] m-017352 | 1918-10-25 | ingiltere | A | Kerkük: tür toprak-kayip, taraflar [ingiltere, osmanli]; ingiltere kazandığı halde "kayıp" varsayıldı. Not: Kerkük zincirinde 1918-05-07 kırılma (maddenin 1918-10-25 gününden farklı), kaynaklarına bakılmadı | Kerkük 1918 gününü Mayıs/Ekim işgali olarak ayrı doğrula
OLAYLAR_LAB19_2S_P6[25] m-017366 | 1918-10-31 | ingiltere | A | Altınköprü: aynı ters-yön sorunu | aynı


---

## Hindistan + Japonya/Kore  (dal origin/olay-harita-inc-hjk)

# Olay-harita uyum incelemesi: Hindistan + Japonya-Kore (UYUMSUZ satırlar)

Dal: olay-harita-inc-hjk (olay-harita-havva-2212 üzerine). Yöntem: madde (b, t, taraflar, kaynak) + data/yerlesimler*.js `s:` zincirleri + data/devletler.js künyeleri okundu. data/devletler_harita.js yok, okunmadı. Veriye yazılmadı. Sınıflar: A ölçüt-alarmı · B madde-günü-yanlış · C harita-hatası-muhtemel · D motor/petek yan etkisi · E ölçülemedi.

## Sınıf sayıları

| Grup | A | B | C | D | E | Toplam |
|---|---|---|---|---|---|---|
| hindistan.tsv | 7 | 3 | 3 | 2 | 0 | 15 |
| japonya-kore.tsv | 3 | 1 | 2 | 5 | 0 | 11 |

Genel desen: A satırlarının çoğunda `devlet:` alanı olayı KAZANAN taraf iken `tur:toprak-kayip` yazılmış (aracın yön beklentisi ters kalıyor) ya da olay onay/sınır tarifi. D satırlarında zincir doğru ve tek yerleşimlik; ilgili devletin toplam gövdesi pencerede değişmiyor ya da eşik altı kalıyor.

## Hindistan (15)

| anahtar | gün | devlet | sınıf | gerekçe | öneri |
|---|---|---|---|---|---|
| KRONOLOJI_SINIR_ASYA[44] m-014796 | 1816-03-04 | ingiliz-hindistani | C | Sugauli onayı: Kali'nin batısı (Kumaon/Garhwal) İngiliz oldu; odak_yer Leh/Katmandu yanlış, bölgede yerleşim noktası yok (Almora/Kumaon yerleşimi bulunamadı) → petek komşuya emilir, gövde -93 km² ters. | Kumaon/Garhwal için kaynaklı yerleşim (Aitchison c. II) + odak_yer düzelt. |
| KRONOLOJI_SINIR_ASYA[51] m-015717 | 1860-11-01 | ingiliz-hindistani | C | Batı Terai Nepal'e iade; odak_yer Gorakhpûr (İngiliz kalıyor) ve Katmandu; iade edilen Terai'de yerleşim bulunamadı, hiçbir gövde değişmiyor. | Terai iadesi için noktalı yerleşim ya da beyanlı yaklaşıklık; odak_yer düzelt. |
| KRONOLOJI_SINIR_ASYA[64] m-016418 | 1890-08-27 | ingiliz-hindistani | A | Kalküta Sözleşmesi onayı: Sikkim-Tibet sınırı su ayrımına bağlandı; toprak devri değil, sınır tarifi. odak_yer Katmandu da yanlış (Gyantse). | toprak:false (ya da tur sinir-tarifi), odak_yer Katmandu çıkar. |
| KRONOLOJI_SINIR_ASYA[70] m-016480 | 1894-08-23 | ingiliz-hindistani | A | Londra Konvansiyonu: Burma-Çin sınırı tarifi; Bhamo zaten 1885'ten İngiliz (zincir doğru). Toprak değişimi yok. | toprak:false. |
| KRONOLOJI_SINIR_ASYA[93] m-017488 | 1919-08-08 | afganistan | A | Ravalpindi: Afganistan mevcut Hindistan sınırını kabul etti, sahip değişmedi. | toprak:false. |
| KRONOLOJI_SINIR_ASYA[95] m-017684 | 1922-02-06 | afganistan | A | Kabil Antlaşması onayı: Torham sırtı + dar nehir kesimi Afganistan'a; bölgede yerleşim yok, gövde eşiği altında. Antlaşma-onayı türü. | toprak:false ya da beyanlı küçük ölçek notu. |
| KRONOLOJI_SINIR_NOKTA2[16] m-008274 | 1338-01-01 | bengal-sultanligi | B | Madde Nadia'yı 1338'e bağlıyor; kendi d: metni Nadia'nın sahibinin 1342'ye dek dağınık olduğunu söylüyor. Zincir Nadia'yı delhi-sultanligi → bengal-sultanligi 1340-01-01'de çeviriyor (2 yıl kayma, ±30 aşar). | yer_id Sonargaon'a (bağımsızlık yeri) ya da Nadia günü kaynakla yeniden belirle; bulunamadı. |
| KRONOLOJI_SINIR_NOKTA2[26] m-015632 | 1857-09-21 | ingiliz-hindistani | A | devlet=kazanan taraf ama tur toprak-kayip (yön beklentisi ters). Değişim Asîrgarh/Burhânpûr'da (zincir 1857-09-21 doğru, 1860'a dek beyanlı boşluk); Delhi 614 km uzakta. Not: Delhi zinciri 1803'ten İngiliz, 1857'de kırılma yok. | devlet=babur-imparatorlugu ya da tur düzelt; yakınlık için odak_yer'e Asîrgarh ekle. |
| KRONOLOJI_SINIR_ONCE1281_YERLESIM_ASYA_IRAN[33] m-006798 | 1228-11-30 | delhi-sultanligi | B | Kaynak (TDV multan) yalnız 626 h./1228 verir, gün yok; maddenin t'si 1228-11-30 uydurma-gün gibi; zincir Multan'ı kabace→delhi 1228-01-01'de çeviriyor (333 gün kayma). | t 1228-01-01 (yıl hassasiyeti) ile zincirle hizala. |
| KRONOLOJI_SINIR_HALEF_1923_2000[109] m-018593 | 1950-05-02 | hindistan-cumhuriyeti | A | Zincir doğru (Çandernagor enklavı fransa-cumhuriyet → hindistan-cumhuriyeti 1950-05-02); devlet=kazanan, tur toprak-kayip (ters); enklav alanı ölçüt eşiği altı. | Madde olduğu gibi kalır; ölçüt kazananı/enklavı hesaba katmalı. |
| KRONOLOJI_SINIR_ONCE1281_GERIYE[243] m-007229 | 1256-01-01 | mogol-imparatorlugu | D | Zincir doğru (Lin'an dali-kralligi → beyanlı boşluk 1253 → mogol 1256-01-01). Moğol gövdesinde 1256'da -332072 km² başka kırılma (ayrışma) var; tek şehirlik kazanç görünmez, yön ters çıkıyor. | Düzeltme gerekmez. |
| KRONOLOJI_SINIR_ASYA_ZINCIR_1024[110] m-007934 | 1305-01-01 | delhi-sultanligi | C | Dhâr zinciri paramara 1161-1305'te bitiyor, delhi-sultanligi dilimi yok (kayıt yalnız once1281 hint dosyasında; 1305 sonrası sahipsiz). Olay kaynaklı (Majumdar V s.72). Aracın "yön ters" kararı devlet=kazanan etiketinden. | Dhâr'a 1305 sonrası delhi-sultanligi dilimi ekle (Majumdar V s.72 kaynak); tur etiketini düzelt. |
| KRONOLOJI_SINIR_DOGU_500_1281[195] m-006751 | 1226-01-01 | mogol-imparatorlugu | D | Zincir doğru (Zhangye bati-xia → mogol 1226-01-01, yıl düzeyi). Tek yerleşim, Moğol gövdesi pencerede değişmiyor. | Düzeltme gerekmez. |
| KRONOLOJI_SINIR_DOGU_500_1281[288] m-006887 | 1234-02-09 | mogol-imparatorlugu | B | Madde kaynağı (Jin shi 18) Jin'in sonunu verir, Taiyuan'ı değil. Zincir Taiyuan'ı Yuanshi'ye dayanarak 1218-08-23'te Moğol yapıyor (Jin 1126'dan 1218'e). Madde ile zincir 16 yıl ayrışıyor. | Hakemli karar gerek (çelişki defteri); madde ya 1218'e çekilir ya Taiyuan'ın 1234 tanığı bulunur: bulunamadı. |
| KRONOLOJI_SINIR_ANTIK_BIZANS_KOMSU[6] m-006680 | 1221-01-01 | mogol-imparatorlugu | A | Zincir doğru (Hemedan harizmsah → mogol 1221-01-01). devlet=kazanan, tur toprak-kayip: yön ters. | Düzeltme gerekmez; ölçüt tür/kazanan uyumsuzluğu. |

## Japonya-Kore (11)

| anahtar | gün | devlet | sınıf | gerekçe | öneri |
|---|---|---|---|---|---|
| KRONOLOJI_SINIR_ONCE1281_GERIYE[224] m-006098 | 1185-01-01 | kamakura | B | Zincir Kamakura şehrini heian-japonya → kamakura 1185-12-22'de çeviriyor (künye f); madde t=1185-01-01 yıl düzeyi, 355 gün kayma. | t 1185-12-22 ile hizala (kaynak: künye günü; gün kaynağı ayrıca teyit). |
| KRONOLOJI_SINIR_DOGU_500_1281[70] m-006035 | 1180-11-04 | heian-japonya | A | Kamakura zincirinde 1000-1185-12-22 hep heian-japonya; Yoritomo'nun girişi sahip değiştirmiyor (ic_not "BEYANLI YAKLAŞIKLIK"). Harita doğru, madde toprak olayı değil. | toprak:false (olay kronolojide kalır). |
| KRONOLOJI_SINIR_DOGU_500_1281[71] m-002184 | 0646-01-01 | yamato | D | Osaka zinciri 645-01-01 (yıl) ile 646-01-01 (gün) iki yamato dilimi; sahip değişmiyor, yamato gövdesi değişimi görünmüyor. Kaynak Nihon Shoki Taika 1/12/9 (645). | Düzeltme gerekmez; dilimler tek yamato diliminde birleştirilebilir (isteğe bağlı). |
| KRONOLOJI_SINIR_DOGU_500_1281[72] m-001698 | 0536-06-05 | yamato | D | Hakata iki yamato dilimi (536-01-01 yıl, 536-06-05 gün); sahip aynı, gövde değişmez. | Düzeltme gerekmez. |
| KRONOLOJI_SINIR_DOGU_500_1281[85] m-001670 | 0532-01-01 | silla | D | Zincir doğru (Gimhae gaya-konfederasyonu → silla 532-01-01). Silla gövdesinde -753 km² (başka kırılma/petek yan etkisi) yön ters gösteriyor. | Düzeltme gerekmez. |
| KRONOLOJI_SINIR_DOGU_500_1281[88] m-001705 | 0538-01-01 | baekje | D | Zincir doğru (Sabi baekje 538-01-01'den başlıyor; başkent taşıma). Baekje gövdesi -20 km²: tek yerleşim, eşik altı. | Düzeltme gerekmez. |
| KRONOLOJI_SINIR_DOGU_500_1281[90] m-007499 | 1270-11-17 | sambyeolcho-rejimi | C | Jeju zincirinde sambyeolcho-rejimi dilimi yok (goryeo 1105-1273-07-13); devletler.js'te rejim künyesi var (f 1270-06-20, t 1273-05-16, boya_gerekli). Olay kaynaklı (Goryeosa 26). | Jeju'ya goryeo → sambyeolcho-rejimi 1270-11-17 dilimi ekle (Gregoryen +7 gün dikkat; atlas Jülyen). |
| KRONOLOJI_SINIR_DOGU_500_1281[91] m-007534 | 1273-05-16 | goryeo | C | Aynı zincir eksikliği: sambyeolcho'dan Goryeo'ya dönüş 1273-05-16 haritada yok; zincirde goryeo 1273-07-13'e dek tek parça. | goryeo → sambyeolcho (→1273-05-16) → goryeo (→1273-07-13) dilimleri; 1273-07-13 yuan günü ayrıca kaynak kontrolü. |
| KRONOLOJI_SINIR_ADALAR_DOGU_ASYA[11] m-016427 | 1891-01-01 | meiji-japonya | D | Zincir doğru (Iwo Jima __BOSLUK__ → meiji-japonya 1891-01-01, kasıtlı devletsiz boşluk); ada çok küçük, gövde farkı -4 km² eşiğin altında. | Düzeltme gerekmez. |
| KRONOLOJI_SINIR_ADALAR_DOGU_ASYA[13] m-018496 | 1945-09-02 | sovyet-rusya | A | Zincir doğru (Kunashiri meiji → sovyet-rusya 1945-09-02; Sovyet gövdesi +38244). devlet=kazanan, tur toprak-kayip: yön ters kalıyor. | Düzeltme gerekmez; ölçüt tür/kazanan uyumsuzluğu. |
| KRONOLOJI_SINIR_ADALAR_DOGU_ASYA[17] m-018720 | 1968-06-26 | japonya-devleti | A | Zincir doğru (Chichijima/Iwo Jima abd → japonya-devleti 1968-06-26; japonya +522 artış doğru yönde). Karar abd tarafındaki başka bir değişime takılmış (araç taraf seçimi). | Düzeltme gerekmez. |
