# HAVVA-KRONOLOJI-KALAN-1204

4 Aralık 2026 · HAVVA · dal `havva-kronoloji-kalan-1204` (tabanı origin/main 3a9ee425a).
Eski dallar: worktree-capraz-sorgu 511edfd00, worktree-degismez2-tarama 75c9f4b95 (ortak taban 6225b6a61).

## Sayım

Birim: bir kayıt değişikliği (yama kopyaları ayrı sayılır). Sınıflama betikle, çalışma ağacındaki data/*.js üzerinden.

| kaynak | toplam | zaten uygulanmış | geçersizleşmiş | açıktı | şimdi uygulandı | açık kaldı |
|---|---|---|---|---|---|---|
| capraz-sorgu | 103 | 14 | 14 | 75 | 36 | 39 |
| degismez2-tarama kayıt/yer | 425 | 164 | 148 | 113 | 10 | 103 |
| degismez2-tarama yeni madde | 67 | 36 | 31 (mükerrer) | 0 | 0 | 0 |
| toplam | 595 | 214 | 193 | 188 | 46 | 142 |

Yeni madde satırı f44ff73d9 commit mesajından alındı, yeniden ölçülmedi. «Geçersizleşmiş» = main kaydı ne dalın eski ne yeni değerini taşıyor ya da kayıt bulunamadı.

## Uygulananlar

- Doğrulanmış gün/metin: Venlo 1543-09-07 (+Roermond kırılması), Arnavutluk 1939-04-07, Balkan Savaşı 10-18 (Bulgaristan, Sırbistan künye maddeleri), Eylül Ayaklanması başlığı, Iyasu 1916, I. Lajos 1370-11-17, Torda 1568-01-13, Brezán 1703-05-06, Urbéri 1853-03-02, Paskalya makalesi 1865-04-16, Napoli 1806-02-15, Zvonimir 1076, Inter gravissimas 1582-02-24, Kraków 1945-01-18, I. János 1540-07-22.
- Takvim (Jülyen → Gregoryen; hesap denetlendi, dalın adlandırdığı kaynaklar bu oturumda yeniden açılmadı): Romanov 1613-03-03, Rus Cumhuriyeti 1917-09-14, Tophane 1886-04-05, Potsdam 1685-11-08 (iki madde), Sretenje 1835-02-14, Mazepa 1687-08-04, İstanbul Ant. 1700-07-14, Roe 1616-01-20, Charnock 1690-09-03 (+Kalküta kırılması).
- Kırılma taşımaları (madde main’de zaten yeni gündeydi): Musul 990-03-31, Çankırı 1417-02-18, Ösek 1687-09-26 (Hrvatska enc. yeniden açıldı), Kordofan ve Ubeyyid 1883-01-19, Sloboda bozkırı 1654-01-01 (IEU yeniden açıldı; Harkov maddesinin `yer` alanı genişletildi).
- Musul, Çankırı, Kordofan TDV dayanaklıdır ve TDV otomatik çekimi 403 verdiği için yeniden açılamadı (başka kimlikle denenmedi).

## Çeviri

Değişen TR metin alanı 11: başlık 2, açıklama 4, `gun` 4, `yer` 1. Başlık/açıklama değişiklikleri `OLAYLAR*` dizilerinde değil (arac/ceviri_cikar.js evreni dışında): bayatlayan olay b/d çevirisi 0 beklenir; `ceviri.py` ile ölçülmedi. `gun` kalıpları arayüz sözlüğünde yeni anahtar doğurabilir.

## Koşturulmayanlar (KASA)

paketle yenile, surum_damgala, renk_olc, odak_olc, denetle, push_kapisi koşturulmadı. Site paketleri bu dalda eskidir. Yapılan denetim: değişen dosyalar JS olarak yükleniyor; taşınan yerleşimlerde ters/çakışan dönem yok. «28 açık kırılma» yeniden ölçülmedi.

Not: 1882-09-07 kırılmalı öteki Kordofan yerleşimleri (Er-Rahad, Ümmü Rüvâbe, Sodirî, Dilling, Kâdûglî…) dalın önerisinde yoktu, taşınmadı.

## Emre kararı isteyenler

1. Kafkasya (Artvin, Borçka, Şavşat, Posof, Hanak, Saylıca, Hulo, Makhalak’auri, Sarp): Rus dönemi başı 1878-03-03 mü 07-13 mü.
2. Sofya/Üsküp: 1001 (TDV) mü 1018 (Treccani + Hrvatska enc.) mi; iki madde ve kırılmalar birlikte.
3. Granada 1491 (10-25 / 11-25), Kandiye 1669 (09-06 / 09-27), Kraków 1846 (11-11 / 11-16).
4. Mersin 1920 modeli.
5. Kaynaksız `yer`/başlık genişletmeleri (56 kayıt; 37 yer genişletmesinin 31’inde eklenen yerin ±30 günde kırılması var, 6’sında yok): toplu kabul edilsin mi.
6. Kırım/Kefe (1475, 1774 genişletmeleri, Kefe 1266) ve Ukrayna (Ebedî Barış). Teselya Katalan dönemi dal farkında yok (dal da uygulamamıştı); incelenmedi.

## Açık kalan: capraz-sorgu (39)

- #2 devletler 1526-10-22 I. Ferdinand Prag'da Bohemya kralı seçildi (taçlanma: 24 Şub — main aynı seçimi 1526-10-23 ile taşıyor (1 gün fark)
- #3 devletler 1526-12-16 Macar Diyeti Pozsony'da (Pressburg) I. Ferdinand'ı Macarista — main aynı seçimi 1526-12-17 ile taşıyor (1 gün fark)
- #4 devletler 1523-01-01 Filofey'in mektuplarında "Moskova Üçüncü Roma'dır" formülü o — Filofey: kaynak sayfaları 403
- #7 devletler 1789-10-18 Vonck, Breda'ya vardı — Brabantlı muhalifler Hollanda Cumhur — Vonck: orta güven, gün yeniden doğrulanmadı
- #9 devletler 1325-01-01 I. İvan Daniloviç (Kalita) 'büyük knez' unvanını aldı, Mosko — Kalita: kaynaklar 401/403
- #13 devletler 1669-09-27 Kandiye'nin düşüşüyle Girit kaybedildi — Kandiye: Treccani 6 Eylül (teslim) / TDV 27 Eylül (şehrin devri); tek karşı kaynak
- #15 devletler 1714-09-19 Osmanlı topraklarını terk etti (Dimetoka'dan yola çıktı) — 1714: dalın notundaki Jülyen günü (20) atlas günüyle (19) tutmuyor
- #23 devletler 1415-01-01 Nikola Thopia Kruya'yı ailesi adına geri aldı ve aynı yıl öl — Thopia: TDV yeniden açılamadı (403)
- #24 devletler 1846-03-04 Kısa direnişin ardından Avusturya birlikleri Krakov'u işgal  — Kraków: 3/4 Mart açık
- #26 devletler 1944-07-22 PKWN Manifestosu ilan edildi (Chełm); Sovyet destekli yöneti — PKWN: üç kaynak da 403/302
- #27 devletler 1787-01-01 'Küçük Devrim' kargaşası; Joseph II karşıtlarının çoğu Holla — Küçük Devrim başlığı: orta güven, yalnız yıl
- #29 etiket_yama 1567-01-01 Oromo akınlarının yeniden başlaması ve Emîr Nûr'un tifüsten  — Oromo/Nur: tek zayıf kaynak (etiket anahtarı da bağlı)
- #32 kronoloji_balkan 1371-09-26 Çirmen (Meriç) Savaşı — Bulgar knezlikleri de Osmanlı vassal — Çirmen başlığı: tarih yazımında tartışmalı
- #35 kronoloji_balkan 1837-05-03 Atina Üniversitesi'nin kuruluşu — Yunan Jülyen: maddenin kaynağı «bulunamadı»
- #36 kronoloji_balkan 1843-09-03 Anayasa ayaklanması — Yunan Jülyen: maddenin kaynağı «bulunamadı»
- #37 kronoloji_balkan 1850-06-29 Fener Patrikhânesi'nin Yunan Kilisesi'nin özerkliğini tanıma — Yunan Jülyen: tam günün dayanağı adlandırılmamış
- #38 kronoloji_balkan 1893-12-10 Trikoupis'in iflası ilan etmesi — Yunan Jülyen: tam günün dayanağı adlandırılmamış
- #40 kronoloji_cok_1923_1945 1941-01-01 Macaristan Bačka ve Baranja'yı ilhak etti — Bačka: 11 Nisan askerî giriş, ilhak yasası ayrı; çelişkili
- #41 kronoloji_cok_1923_1945 1945-04-04 Son Alman birlikleri Macaristan'dan çıkarıldı — 1945: 4 / 12 Nisan çelişkili
- #43 kronoloji_cok_ince_avrupa_amerika 1367-01-01 Kilkenny Statüsü: İngiliz 'Pale'i ile dışındaki Gal halkı hu — Kilkenny: yıl doğrulandı, 18 Şubat yeniden açılamadı (403)
- #45 kronoloji_cok_ispanya 1491-10-25 Gırnata'nın teslim antlaşması imzalandı — Granada: TDV 25 Ekim; yalnız bir karşı kaynak açılabildi (2 gerekir)
- #46 kronoloji_cok_once1281_anadolu 1014-01-01 II. Basileios Bulgar Devleti'ni yıkıp topraklarını Bizans'a  — 1014→1018 doğrulandı (Treccani+HE) ama Üsküp 1014 kırılması maddesiz kalır; Üsküp günü kaynaksız
- #47 kronoloji_cok_once1281_avrupa 1001-01-01 Sofya Bizans'a geçti; Vidin ve Üsküp kaleleri de düştü — Sofya 1018 (Treccani+HE) / TDV 1001; ikinci bir 1001 maddesi ve Sofya kırılması var, metin yeniden yazımı ister
- #49 kronoloji_cok_rusya 1453-05-29 İstanbul'un fethi haberi Moskova'ya ulaştı — "Üçüncü Roma" f — Üçüncü Roma: kaynaklar 403
- #52 kronoloji_cok_senkron_0930 1918-12-27 Büyük Polonya (Poznań) ayaklanması: Poznan Almanya'dan Polon — Poznań başlığı: karşı yön (1920) doğrulanamadı
- #55 kronoloji_cok_ukrayna 1686-05-16 Ebedî Barış — Ukrayna'nın bölünmesi kesinleşti — Ebedî Barış: maddenin kaynağı (CIUS 16 Mayıs) ile Jülyen hesabı (6 Mayıs) çelişiyor, sayfa teyit vermedi
- #58 kronoloji_dogu_afrika 1568-01-01 Emîr Nûr tifüsten öldü — Nur ölümü: tek zayıf kaynak
- #59 kronoloji_dogu_afrika 1567-01-01 Oromo akınlarının yeniden başlaması ve Emîr Nûr'un tifüsten  — Oromo başlığı: tek zayıf kaynak
- #60 kronoloji_dogu_afrika 1907-01-01 Menelik'in idareyi bırakması ve Lidj Yassou'yu vâris tayin e — Menelik: kaynaklar 403/400
- #61 kronoloji_dogu_afrika 1913-01-02 Menelik'in ölümü ve Lidj Yassou'nun Alman desteğiyle tahta g — Menelik ölümü: kaynak 403
- #72 kronoloji_italya 1346-01-01 Kefe kolonisinin kurulması — Kefe: Treccani «1266’dan az sonra»; kesin yıl yok
- #74 kronoloji_italya 1737-05-04 San Carlo Operası'nın açılışı — San Carlo: URL yok
- #83 kronoloji_sinir_asya 1727-10-12 Bur Antlaşması ve protokolleri — Moğolistan'ın kuzeyinde Rus — Bur: atlas günü (12 Ekim) dalın Jülyen günüyle tutmuyor
- #85 kronoloji_sinir_avrupa_bati 1920-01-01 Saint-Germain Antlaşması yürürlüğe girdi — Güney Tirol ve Ta — Saint-Germain: sinir_id bağlı, kırılma taşınması ayrı iş (yalnız not)
- #87 kronoloji_sinir_avrupa_orta 1846-11-11 Avusturya Kraków Serbest Şehri'ni ilhak etti — Kraków ilhakı: 11/16 Kasım ikisi de gerçek eylem; sinir_id kırılması
- #89 kronoloji_sinir_turkiye 1920-01-01 Doğu Trakya'nın Yunan işgali — Bulgar sınırında fiilî taraf  — Doğu Trakya: TÜBA 25 Temmuz göçü tarihliyor; olaylar_p0057 20 Temmuz diyor
- #91 yer_yama 1821-03-25 Yunan İsyanı başladı — yama anahtarı eskimiş (madde main’de başka günde)
- #97 yer_yama_1923_1945 1621-09-15 {"f":"1561-11-28","t":"1621-09-15","d":"lehistan"} — Riga yaması: 14 kırılma 09-15, madde 09-25; grup halinde taşınmalı
- #100 yer_yama_italya 1346-01-01 Kefe kolonisinin kurulması — Kefe yaması

## Açık kalan: degismez2-tarama (103)

### Yerleşim dönemleri

- Ankara (s) — 1403-03-15: Timurlu–Mehmed arası fiilî sahip «bulunamadı»
- Serez (s) — dalda «KOŞULLU»
- Anabolu (Nauplion) (d) — 1540 Ekim 2/3: yalnız TDV (403), komşu kayda aktarım
- Kili (s,v) — gün komşudan
- Lugos (Lugoj) (s) — kaynak yalnız ay
- Yenbu (d) — abi merkez bağını gösteren kaynak yok
- Çorum (s,d) — gün (15 Temmuz) kaynakta açık değil, TDV 403
- Osmancık (s,d) — gün komşudan
- Kalyari (Cagliari) (s) — GEC 403; maddemiz 1324 teslimini anlatıyor (çelişkili)
- Ferasan (Farasan) (d) — dönem kaynağı «aynı»
- Kemeran (Kamaran) (d) — dönem kaynağı «aynı»
- Buraydâ (Kasîm) (s) — teslim günü teyitsiz
- Uneyze (s) — teslim günü teyitsiz
- Mustagānim (s) — tek kaynak, URL yok
- Bâra (s) — yıl komşudan
- Bobo-Diulasso (s) — dalda «BULUNAMADI»
- Ayaş (s) — 1403-03-15: Timurlu–Mehmed arası fiilî sahip «bulunamadı»
- Vrana (Urana) (s,d) — 1540 Ekim 2/3: yalnız TDV (403), komşu kayda aktarım
- Nadin (s,d) — 1540 Ekim 2/3: yalnız TDV (403), komşu kayda aktarım
- Bryansk (s) — VLE 403; Vedroşa (1500-07-14) maddesiyle çelişkili
- Şavşat (s,d) — Kafkasya: Berlin md.58 hukukî model; Emre kararı
- Posof (s,d) — Kafkasya: Berlin md.58 hukukî model; Emre kararı
- Hanak (s,d) — Kafkasya: Berlin md.58 hukukî model; Emre kararı
- Hulo (Acara) (s,d) — Kafkasya: Berlin md.58 hukukî model; Emre kararı
- Artvin (s,d) — Kafkasya: Berlin md.58 hukukî model; Emre kararı
- Sarp (s,d) — Kafkasya: Berlin md.58 hukukî model; Emre kararı
- Mersin (s,d,isg) — «Adana/Tarsus modeli»: model kararı
- Borçka (s,d) — Kafkasya: Berlin md.58 hukukî model; Emre kararı
- Bedir (d) — abi merkez bağını gösteren kaynak yok
- Saylıca (s,d) — Kafkasya: Berlin md.58 hukukî model; Emre kararı
- Makhalak’auri (s,d) — Kafkasya: Berlin md.58 hukukî model; Emre kararı

### Madde kayıtları

- kronoloji_sinir_avrupa_bati 1809-10-14 Görz, Trieste ve Villach dairesi Fransız İlirya Eyaletl (b) — dalda ayrı kaynak yok (genişletme)
- kronoloji_sinir_avrupa_orta 1805-12-26 Pressburg Barışı: Tirol ve Vorarlberg Bavyera'ya (yer) — dalda ayrı kaynak yok (genişletme)
- kronoloji_sinir_guney_g8 1591-04-13 Tondibi Savaşı'nda Fas (Sâdî) ordusuna yenilip yıkıldı (b,yer) — dalda ayrı kaynak yok (genişletme)
- kronoloji_sinir_halef_1923_2000 1973-06-01 Yunan cuntasi monarsiyi kaldirip cumhuriyet ilan etti (b) — dalda ayrı kaynak yok (genişletme)
- kronoloji_sinir_halef_1923_2000 1975-07-06 Komorlar tek taraflı bağımsızlık ilan etti (Moroni, Fom (d) — dalda ayrı kaynak yok (genişletme)
- kronoloji_sinir_nokta2 1803-02-25 Reichsdeputationshauptschluss ile Pfalz Seçmenliği'nin  (yer) — dalda ayrı kaynak yok (genişletme)
- kronoloji_sinir_turkiye 1913-05-30 Londra Antlaşması — Enez-Midye hattının batısı Balkan m (b) — dalda ayrı kaynak yok (genişletme)
- olaylar 1402-07-28 Ankara Savaşı — Fetret Devri başladı (b) — dalda ayrı kaynak yok (genişletme)
- olaylar 1453-05-29 İstanbul'un Fethi (b) — dalda ayrı kaynak yok (genişletme)
- olaylar 1475-06-06 Kırım'ın Osmanlı himayesine girişi (yer) — dalda ayrı kaynak yok (genişletme)
- olaylar 1516-08-24 Mercidabık Zaferi (b) — dalda ayrı kaynak yok (genişletme)
- olaylar 1699-01-26 Karlofça Antlaşması — ilk büyük toprak kaybı (yer) — dalda ayrı kaynak yok (genişletme)
- olaylar 1739-09-18 Belgrad Antlaşması — Belgrad, Semendire ve kuzey Sırbis (yer) — dalda ayrı kaynak yok (genişletme)
- olaylar 1774-07-21 Küçük Kaynarca Antlaşması (b) — dalda ayrı kaynak yok (genişletme)
- olaylar 1878-07-13 Berlin Antlaşması (yer) — dalda ayrı kaynak yok (genişletme)
- olaylar 1918-10-30 Mondros Mütarekesi (yer) — dalda ayrı kaynak yok (genişletme)
- olaylar_ek 1430-10-09 Yanya'nın teslimi (yer) — dalda ayrı kaynak yok (genişletme)
- olaylar_ek 1459-06-20 Sırbistan'ın ilhakı (Semendire'nin düşüşü) (b) — dalda ayrı kaynak yok (genişletme)
- olaylar_ek 1461-06-01 Sinop'un katılışı (b) — dalda ayrı kaynak yok (genişletme)
- olaylar_ek 1717-08-18 Belgrad'ın ikinci kez kaybı — Prens Eugen'in kuşatması (yer) — dalda ayrı kaynak yok (genişletme)
- olaylar_ek 1812-05-28 Bükreş Antlaşması — Besarabya'nın kaybı (yer,kaynak) — dalda ayrı kaynak yok (genişletme)
- olaylar_ek 1395-08-01 Anadolu Hisarı'nın yapımı (yer) — dalda ayrı kaynak yok (genişletme)
- olaylar_ek 1439-08-27 Semendire'nin ilk alınışı (b) — dalda ayrı kaynak yok (genişletme)
- olaylar_ek11 1510-12-02 Merv Savaşı: Özbekler ağır yenilgiye uğradı, Merv ve He (b) — dalda ayrı kaynak yok (genişletme)
- olaylar_ek16 1507-05-24 Şeybânî Han'ın Herat'ı ve Horasan'ı Timurlulardan alışı (b) — dalda ayrı kaynak yok (genişletme)
- olaylar_ek16 1891-01-01 Müleydâ Savaşı — İkinci Suud Devleti'nin sonu, Necid Râ (yer) — dalda ayrı kaynak yok (genişletme)
- olaylar_ek3 1402-08-01 Şehzadeler arasında ülkenin bölünmesi (b,yer) — dalda ayrı kaynak yok (genişletme)
- olaylar_ek3 1410-06-15 Kosmidion Savaşı (b) — dalda ayrı kaynak yok (genişletme)
- olaylar_ek3 1413-07-05 Çamurlu Savaşı — birliğin yeniden kurulması (b) — dalda ayrı kaynak yok (genişletme)
- olaylar_ek4 1815-01-20 Bisel Muharebesi: Suûdî kuvvetleri bozguna uğradı (yer) — dalda ayrı kaynak yok (genişletme)
- olaylar_ek4 1818-09-09 Dir'iye düştü — ilk Suûdî Devleti sona erdi (yer) — dalda ayrı kaynak yok (genişletme)
- olaylar_ek4 1821-08-19 Kordofan ele geçirildi (yer) — dalda ayrı kaynak yok (genişletme)
- olaylar_ek5 1393-01-01 Muzafferî hânedanının sonu: Şah Mansûr'un Şîraz önünde  (yer) — dalda ayrı kaynak yok (genişletme)
- olaylar_ek5 1402-09-15 Timur Anadolu beyliklerini yeniden kurdu — Türk birliği (b) — dalda ayrı kaynak yok (genişletme)
- olaylar_ek5 1403-03-15 Timur'un Anadolu'dan çekilmesi (yer) — dalda ayrı kaynak yok (genişletme)
- olaylar_ek5 1404-03-01 Emîr Süleyman Anadolu'ya geçti: Bursa onun eline geçti (b) — dalda ayrı kaynak yok (genişletme)
- olaylar_ek5 1517-05-19 İskenderiye'nin donanmayla teslim alınması — Mısır feth (b) — dalda ayrı kaynak yok (genişletme)
- olaylar_ek5 1517-07-06 Hicaz'ın savaşsız katılışı: Mekke Şerifi'nin oğlu Ebû N (b) — dalda ayrı kaynak yok (genişletme)
- olaylar_ek5 1791-08-04 Ziştovi Antlaşması — Avusturya cephesinin kapanması (yer) — dalda ayrı kaynak yok (genişletme)
- olaylar_ek5 1805-06-01 Vehhâbîlerin Medine'yi işgali (yer) — dalda ayrı kaynak yok (genişletme)
- olaylar_ek5 1824-06-01 İkinci Suûdî Devleti'nin Riyad'da kurulması (yer) — dalda ayrı kaynak yok (genişletme)
- olaylar_ek5 1718-07-21 Pasarofça Antlaşması — Mora kazanıldı, Belgrad ve Banat (yer) — dalda ayrı kaynak yok (genişletme)
- olaylar_ek5 1792-02-12 Vehrân'ın (Oran) İspanyollarca boşaltılması ve Cezayir' (t,gun,yer) — 12 Eylül 1792 için kaynak yeniden bulunamadı; dalda atıf `vehran`, TDV 403
- olaylar_ek5 1918-12-04 Aras bölgesinde geri çekiliş: Iğdır boşaltıldı (yer) — dalda ayrı kaynak yok (genişletme)
- olaylar_ek5 1878-07-13 Kars, Ardahan ve Batum Rusya'ya bırakıldı — elviye-i se (yer) — dalda ayrı kaynak yok (genişletme)
- olaylar_ek6 1635-10-22 Moha'nın tahliyesi (yer) — dalda ayrı kaynak yok (genişletme)
- olaylar_ek6 1687-07-01 Balyabadra'nın (Patras) kaybı — Mora'nın kuzey kapısı (yer) — dalda ayrı kaynak yok (genişletme)
- olaylar_ek6 1844-03-04 Biskra'nın işgali — Sahra kapısının kaybı (yer) — dalda ayrı kaynak yok (genişletme)
- olaylar_ek6 1916-07-27 Yenbu'nun Şerif Hüseyin kuvvetlerine kaybı (yer) — dalda ayrı kaynak yok (genişletme)
- olaylar_ek7 1387-11-01 Timur'un İran'ın büyük bölümünü hakimiyeti altına almas (yer) — dalda ayrı kaynak yok (genişletme)
- olaylar_ek7 1735-03-21 Gence Antlaşması: Derbend ve Bakü'nün İran'a iadesi (yer) — dalda ayrı kaynak yok (genişletme)
- olaylar_ek9 1841-01-01 Muaskar'ın (Mascara) Fransız işgali — Abdülkādir'in baş (t,gun,kaynak) — taşınırsa olaylar_lab19_2s 1841-05-30 maddesiyle mükerrer
- olaylar_ok107 1515-09-19 Nusaybin, Derik ve Silopi'nin Osmanlı'ya katılması — Di (yer) — dalda ayrı kaynak yok (genişletme)
- olaylar_p0049 1578-08-09 Ahıska atabegliğinin Osmanlı idaresine girmesi — Altunk (yer) — dalda ayrı kaynak yok (genişletme)
- olaylar_p0057 1918-03-12 Kâzım Karabekir'in kış harekâtı: Erzurum ile birlikte H (yer) — dalda ayrı kaynak yok (genişletme)
- olaylar_p0063 1735-08-23 Kutsal Haç kalesinin yıkılması — Rus sınırı Terek'e çek (yer) — dalda ayrı kaynak yok (genişletme)
