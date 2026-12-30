# BİRLEŞİK-3012 — gecenin dallarının birleştirilmesi (30.12.2026)

Dal `birlesik-3012`, taban `origin/main` 78250a77f; yayından sonra 5647dd887 de birleştirildi. Koşu, paketleme, damga, çeviri ve yayın kapısı yapılmadı.

## Alınan dallar

donma ef2eb7f9f · yer-esleme 663c9e41d · postit-mac 63f0f5a51 · teyit-mac 95a3cc63e · gezi-b 5b7932bc4 · gezi-c 4244e9938 · gezi-iran-coz 06c144c3d · postit-emrelic 7b32bfc2f · gezi-d 2505ccd2c · teyit-kunye 4d20f03ed · teyit-avrupa 2e537281f · bit-yasayan a5506f9fd · teyit-fransa-havva 708fbaa9e · gezi-iran2 24b2e278b · gezi-dokum-2912 7f8d78260

## Çakışan kayıtlar

Yöntem: çakışan satır alan alan üçlü birleştirildi; iki tarafın ayrı alanlardaki değişikliği de kaldı, yalnız aynı alana yazılanlar elle seçildi.

Aynı alanda çakışma (5 kayıt):

| Kayıt | Sürümler | Seçilen | Neden |
|---|---|---|---|
| m-007788 Adalet Kararnâmeleri | teyit-mac / teyit-kunye: gün aynı (1293-01-18), `kaynak:` metni farklı | ikisi birleştirildi | aynı gün, aynı kaynak |
| Ramallah | gezi-b: Kudüs zinciri (kaynaklı, 1516-10-01) / bit-yasayan: "tek devletle çevrili" + boşluk | gezi-b | kaynaklı abi merkez, çıkarımdan güçlü; boşluk bırakmıyor |
| Hebron | aynı | gezi-b | aynı |
| Betar (Battir) | aynı; `bit:` gezi-b'de duruyor, bit-yasayan'da kalkmış | zincir gezi-b, `bit:` kalktı | **BELİRSİZ:** aşağıda |
| Birüssebi | aynı | zincir gezi-b (Gazze), `bit:` kalktı | **BELİRSİZ:** aşağıda |

Alan düzeyinde kendiliğinden birleşen satırlar: Isfahan, Floransa, Pisa, Tırnova, Varna, Şumnu, Travnik, İzvornik, Foça, Livno, Yayça, Srebrenik, Yergöğü, Brüj, Gent, Ypres, Anvers, Brüksel, Namur, Mons, iki Bulgaristan zinciri, m-014745, Flensburg, Niebüll, Münster, Dortmund, Aachen, Koblenz, Düsseldorf, Saarbrücken, Trier, Delfzijl, Winschoten, m-010594 bloğu. (Çakışan blokta duran komşu satırlar da sayılıdır.)

### Belirsizlerin kararı (ikinci iş, 30.12.2026)

- **Birüssebi:** `kur:1900-01-01` (yıl; Amara, Law and History Review 36/4, 2018, özet; Bochum projesi). TDV 403, okunmadı. 1900 öncesi dönemler kırpıldı.
- **Bandung:** `kur:1810-01-01` (yıl; Prasetyo, Lembaran Sejarah 15/1, 2019: kararname 25 Eylül 1810).
- **Kuruluş yılı kaynaksız, yalnız görünme alt sınırı (beyanlı):** Sukabumi 1813, Tasikmalaya 1901, Hayraw 1794. Hiçbiri artık 1281'den görünmez.
- **Betar:** kalıyor. Hütteroth-Abdulfattah okunamadı; dayanak IPCC Battir raporu (2020): köy çekirdeği Memlük devrinden beri meskûn.
- **Asti 1395-1447:** `milano-dukaligi` kalıyor.

## Dallar arası uyum için değiştirilenler

- Merkezinin günü başka dalda değişen, zinciri devralınmış noktalar merkeze uyduruldu: Cremona (Milano 1814-04-28), Volterra (Floransa 1532-04-27 ve 1814-05-01), Riyad (Hacrülyemâme) (Riyad 1773-01-01).
- İsfahan 1722: gezi-c'nin 25 Ekim günü yerine **1722-11-10** (Ç-ISFAHAN-1722-B); safevi bitişi, galzay başlangıcı ve m-026096 birlikte.
- Filistin noktası, abi merkezi Remle'nin yeni gününe (1516-09-27) uyduruldu.
- Delfzijl ve Winschoten, abi merkezleri Groningen'in yeni gününe (1514-11-03) uyduruldu.
- Yerleşim kırılması taşınmış, maddesi eski günde kalmıştı; madde de taşındı: m-010242 (Arras, 1493-05-23), m-011810 (Hulst, 1591-09-24; ay hakemli, gün Motley'nin monografisinden, hakemli dergide bulunamadı), m-010551 (Groningen, 1514-11-03).
- Çakışan 5 kimlik gezi-c'de taşındı: m-990002→m-991002, m-990003→m-991003, m-990004→m-991004, m-990005→m-991005, m-990006→m-991006. m-990002…007 yer-esleme'de kaldı.
- Kimliksiz madde (Toskana, 1814-05-01) m-991007 aldı.
- Mükerrer kaldırıldı: m-980102 (m-017971 ile aynı gün, aynı kaynak); m-014760 (yalnız yıl) → m-950109 (1815-06-17), kaynağı eklendi.
- Yeni madde m-991008: Cuenca 1177-09-21 (yeni kırılmanın maddesi yoktu; kaynak yerleşim kaydından, bu oturumda yeniden açılmadı).

## Merkeze bağlı noktalar ve maddeler (ikinci iş)

- **Bağdat geri alındı:** 1470 → 1469-01-01 (Bağdat + 11 Irak noktası + Nîl, madde m-009940). Kapalı hüküm Ç-BAGDAT-1469 yılı 1469 der. 12 bağlı nokta (Kerkük, Erbil, Tikrit…) zaten 1469'daydı.
- **Bosna 1878, kendi günü bulunanlar** (K.K. Kriegs-Archiv, 1879): Bijeljina 20 Eylül · Bileća 16 Eylül · Orašje 15 Eylül (bağlamdan) · Ostrovica 26 Eylül. **Merkezden:** Blagay 5 Ağustos (Mostar).
- **Merkezden devralınan:** Legnano 1814-04-28 (Milano) · Menfûha 1773-01-01 (Riyad) · Katar Yarımadası (iç) 1795-01-01 (Ukayr, yalnız yıl; 1795-1868 beyanlı boşluk veriye yazıldı).
- **Biloxi:** 1803-12-20 → 1811-01-01 (yıl; Cox, West Florida Controversy, 1918, s. 580-581); yeni madde m-991009.
- **Toskana:** toprak devri 1814-05-01 (m-991007, m-014749); m-014750 dükün 17 Eylül 1814 dönüşüne çevrildi (DBI).
- **İsfahan sonrası:** m-013336 ve m-013337 1722-11-10; m-970108 ve Kazvin kırılması 1722-11-10 (alt sınır, kaynak yalnız yıl).
- **Açık:** Bihaç kırılması 19 Eylül (Kriegs-Archiv), m-016174 18 Eylül 1878 (TDV). Legnano maddesi m-015679 1859-11-10'da kırılmasız.
- Künye ve kronoloji_iran/safevi katmanlarında aynı olayın ikinci maddesi duruyor (dokunulmadı): Saraybosna m-950112/m-016173 · Anvers m-990006/m-011751 · Reşt m-970103/m-017558 · İsfahan 1722 m-013339 / m-026097 / m-026096.

## `isg: d:"osmanli"` (11 nokta: Teselya 1897-98, İran 1916-18)

Yalnız kod okundu, değişiklik yok. `uret_petek.py` `isg:`i okumaz (`girdi.py`: kasten); taban rengi yasal sahibin kalır. `uret_devirler.py` örtü üretir, ama `renkler.py` `BOYALAR`da `osmanli` yok: ana şerit gri `#888888` olur. Yerleşimlerde `d:`/`v:` olmadığı için ince şerit de Yunan/Kaçar yerine Osmanlı tâbi tonunu (`#a53c4e`) alır. Yani sıradaki `uret_devirler` koşusunda taranır, renkleri yanlış çıkar. Bugünkü `data/devirler.js`te bu örtü yok. Borç: B-BIRLESIK-ISG-OSMANLI-3012.

## denetle.py

İlk koşu çıkış 1 verdi; dallar tek tek bu denetimden geçmemiş. Beş ihlal ve düzeltmesi:

| Denetim | Bulunan | Yapılan |
|---|---|---|
| 1b beyansız boşluk | 37 yer (`bit:1281` kalkınca 1281 öncesi aralık açıldı) | 36'sına `__BOSLUK__` dönemi beyanla yazıldı; Cebele'nin var olan boşluğu 1101'e uzatıldı |
| 1c belgesiz sahipsiz | Al-Kharj, Riyad (Hajr al-Yamama yeri) | `neden:` yazıldı |
| Boşluk cinsi | Cebele (`bos:` düşmüş) | `bos:"veri-yok"` geri kondu |
| 5 dönem `kur:`dan önce | Bandung, Tasikmalaya, Sukabumi, Hayraw | `kur:` kaldırıldı (yukarıda, belirsiz) |
| Kayıt kaynaksız | Kayeli (2223, tavan 2222) | dönem kaynakları kayıt düzeyine de yazıldı |

**Düzeltmeden ve main birleştirmesinden sonraki koşu: çıkış 0**, ihlal yok (venv Python, Değişmez 8 dahil).

Tavan değiştirilmedi. İhlal saymayan iki uyarı, main ile karşılaştırma (aynı ölçüt, iki ağaç):

| | tavan | main 5647dd887 | birlesik-3012 | bizden |
|---|---|---|---|---|
| yalnız-taraf kapanışı | 7488 | 8278 | 8749 | +471 (491 giren, 20 çıkan) |
| yıl-temsilî borç | 561 | 580 | 590 | +10 gün |

Main iki tavanı da zaten aşıyor. Girenin 435'i, bit-yasayan dalında `bit:`i kalkıp zinciri açılan 104 yer. Liste: `denetim/BIRLESIK-3012-TARAF.md`. main değerleri `denetle.py` tam koşusuyla da aynı çıktı (30.12, çıkış 0).

İkinci işten sonra birleşik dalda `denetle.py` yeniden koşulmadı; veri ölçütleri (sıfır/ters/çakışan dönem, açık kırılma, künye ömrü, beyansız boşluk, `kur:` öncesi dönem) betikle ölçüldü, yeni ihlal 0.

"Cebele 1101-1285" ve "Katar Yarımadası 1795-04-01" satırları `arac/denetle.py` `BEYAN_EDILEN_BOSLUK` listesinde bayat kaldı; silinebilir (bayat beyan uyarısı ihlal değil) (dokunulmadı).

## Öteki sınamalar (origin/main'e göre)

- Mükerrer yeni kimlik 5 → 0. Aynı olay: 2 madde birleştirildi.
- Sıfır, ters, çakışan dönem 0; künye ömrü dışı 0. Künyesiz kimlik 0 → 11 (hepsi `isg: osmanli`).
- Maddesiz yeni `d:`/`v:`/`s:` kırılması: 0 (Cuenca'nınki yazıldı).
- `node --check`: değişen 123 js, hata 0. Tarayıcıda açılmadı.
- Madde: 56 yeni, 2 silinen, 48 maddenin günü, 27 maddenin metni değişti.

## Çeviri isteyen olay metinleri (61 kimlik; 34 dilin hepsinde aynı küme)

Anahtar = dizi:gün:sıra (`arac/ceviri.py` kimliği).

- `OLAYLAR_2S0920:1517-04-15:0` II. Âmir San'a yakınında öldürüldü — Tâhirî Devleti çöktü, Aden kolu sürdü
- `OLAYLAR_BK_ZINCIR_1024:1813-01-13:0` Ruslar Lenkeran'ı aldı: Talış Hanlığı'nın merkezi Rus eline geçti
- `OLAYLAR_DEVLETSIZ_1217:1850-01-01:0` Şeyzer’in terk edilmesi (XIX. yüzyıl ortası)
- `OLAYLAR_DUNYA_BOLGE_1109:1722-11-10:0` Mahmud Hotakî'nin şah ilan edilmesi
- `OLAYLAR_DUNYA_BOLGE_1109:1729-11-16:0` Nâdir İsfahan'a girdi; Hotakî hâkimiyeti sona erdi
- `OLAYLAR_EK10:1348-07-08:0` Mecklenburg imparatorluk dükalığı oldu — Stargard toprağı dahil
- `OLAYLAR_EK10:1806-07-12:0` Biberach Baden’den Württemberg’e geçti (Rheinbund Senedi)
- `OLAYLAR_EK10:1810-05-18:0` Bavyera-Württemberg sınır antlaşması — Ulm ve Ravensburg Württemberg’e
- `OLAYLAR_EK10:1810-09-19:0` Salzburg Bavyera’ya geçti
- `OLAYLAR_EK10:1815-06-17:0` Mecklenburg dükleri büyük dük unvanını aldı
- `OLAYLAR_EK10:1815-10-23:0` İsveç Pomeranyası Prusya’ya teslim edildi — Stralsund’da bayrak değişti
- `OLAYLAR_EK10:1853-04-29:0` M’zab konfederasyonu Fransız himayesine girdi
- `OLAYLAR_EK10:1871-06-07:0` Katîf'in Osmanlı kuvvetlerince alınması
- `OLAYLAR_EK10:1871-07-15:0` Lahsâ'da Osmanlı hâkimiyetinin yeniden kurulması: Hüfûf
- `OLAYLAR_EK10:1877-06-27:0` Rus ordusunun Tuna'yı geçmesi — Ziştovi'nin düşüşü
- `OLAYLAR_EK10:1877-07-07:0` Tırnova'nın Rus kuvvetlerince işgali
- `OLAYLAR_EK10:1878-08-05:0` Avusturya-Macaristan Mostar’a girdi
- `OLAYLAR_EK10:1878-08-19:0` Saraybosna sokak çatışmalarıyla işgal edildi
- `OLAYLAR_EK10:1878-09-07:0` Trebinye Avusturya-Macaristan işgaline girdi
- `OLAYLAR_EK10:1879-03-08:0` Rus ordusunun Edirne'yi boşaltması
- `OLAYLAR_EK10:1898-06-06:0` Teselya'nın tahliyesinin tamamlanması
- `OLAYLAR_EK20:1579-01-01:0` Banten Pakuan'ı aldı; Sunda (Pajajaran) Krallığı sona erdi
- `OLAYLAR_EK20:1620-01-01:0` Sumedang hükümdarı Mataram'a tabi oldu; Priangan Mataram'a bağlandı
- `OLAYLAR_EK20:1645-01-01:0` İsveç Bremen Başpiskoposluğu ile Verden Piskoposluğu topraklarını işgal etti
- `OLAYLAR_EK20:1677-01-01:0` Mataram, Batı ve Orta Priangan'ı antlaşmayla VOC'a bıraktı
- `OLAYLAR_EK20:1681-01-01:0` Cirebon VOC himayesine girdi
- `OLAYLAR_EK20:1705-01-01:0` Mataram bütün Priangan'ı VOC'a bıraktı
- `OLAYLAR_EK20:1712-01-01:0` Danimarka Bremen ve Verden dükalıklarını İsveç'ten aldı
- `OLAYLAR_EK20:1715-01-01:0` Danimarka Bremen ve Verden'i bedel karşılığında Hannover'e bıraktı
- `OLAYLAR_EK3:1687-09-29:0` Atina'nın Venedik'e teslimi (Parthenon üç gün önce patlamıştı)
- `OLAYLAR_EK5:1458-01-01:0` Cihan Şah Herat'ı aldı
- `OLAYLAR_EK5:1458-12-01:0` Cihan Şah barışla Herat'tan çekildi
- `OLAYLAR_EK5:1567-08-07:0` San'a Zeydîlerin eline geçti
- `OLAYLAR_EK5:1569-07-16:0` San'a geri alındı
- `OLAYLAR_EK5:1584-05-20:0` Brugge Parma ile uzlaşıp İspanyol yönetimine döndü
- `OLAYLAR_EK5:1584-09-17:0` Gent Parma'ya teslim oldu
- `OLAYLAR_EK5:1585-08-17:0` Anvers Parma'ya teslim oldu — şehir yeniden İspanyol yönetiminde
- `OLAYLAR_EK5:1597-01-01:0` Lur-i Küçek atabegliği sona erdi
- `OLAYLAR_EK5:1656-01-01:0` VOC Buru adasını denetimine aldı
- `OLAYLAR_EK5:1722-11-10:0` Galzaylar Kazvin’e girdi
- `OLAYLAR_EK5:1723-01-01:0` Galzaylar Kazvin’den çekildi
- `OLAYLAR_EK5:1724-09-20:0` Galzaylar Şiraz’ı ele geçirdi
- `OLAYLAR_EK5:1729-12-01:0` Nâdir Galzayları Şiraz’dan çıkardı
- `OLAYLAR_EK5:1871-04-20:0` Midhat Paşa'nın Necid seferinin yola çıkışı
- `OLAYLAR_EK5:1878-07-29:0` Bosna-Hersek'in Avusturya-Macaristan tarafından işgali
- `OLAYLAR_EK5:1920-06-05:0` Reşt'te Gîlân Sovyet Cumhuriyeti ilan edildi
- `OLAYLAR_EK5:1921-10-01:0` Hükümet kuvvetleri Reşt ve Enzelî'yi geri aldı
- `OLAYLAR_EK7:1656-10-01:0` Kadızadeliler hareketinin sadrazam tarafından bastırılması
- `OLAYLAR_FRANSA_KONTROL_1027:1493-05-23:0` Senlis Antlaşması: Arras (Artois) Habsburg Maximilian'a döndü
- `OLAYLAR_KAMERIKA:1780-03-14:0` Gálvez Mobile'ı İngilizlerden aldı
- `OLAYLAR_KAMERIKA:1811-01-01:0` ABD, Biloxi ve Pascagoula kıyısında yönetim kurdu
- `OLAYLAR_KAMERIKA:1813-04-13:0` Mobile'daki İspanyol garnizonu ABD'ye teslim oldu
- `OLAYLAR_LAB19_2S_P6:1841-05-30:0` Fransız ordusu Muaskar'a girdi: Abdülkādir'in iç Cezayir'deki merkezi düştü
- `OLAYLAR_LAB19_BOS_1119:1551-08-15:0` 1551 Trablusgarp seferinde Berka bölgesi Osmanlı hâkimiyetine girdi
- `OLAYLAR_LAB19_BOS_1119:1773-01-01:0` Riyad Suûdîler'in eline geçti
- `OLAYLAR_NAPOLYON_ITALYA_1028:1799-07-28:0` Mantova kuşatma sonunda Avusturya'ya teslim oldu
- `OLAYLAR_NAPOLYON_ITALYA_1028:1814-04-28:0` Avusturya birlikleri Milano'ya girdi; Napolyon'un İtalya Krallığı sona erdi
- `OLAYLAR_NAPOLYON_ITALYA_1028:1814-05-01:0` Toskana III. Ferdinando adına devralındı: Fransız yönetiminin ardından dükalık geri döndü
- `OLAYLAR_NAPOLYON_ITALYA_1028:1814-07-15:0` IV. Francesco Modena Dükü olarak yönetime geçti: Este-Habsburg dükalığı restore edildi
- `OLAYLAR_NAPOLYON_ITALYA_1028:1814-09-17:0` Büyük Dük III. Ferdinando Floransa'ya döndü
- `OLAYLAR_ORTACAG_BATI_AVRUPA:1177-09-21:0` Kastilya kralı VIII. Alfonso uzun kuşatmanın ardından Cuenca'yı aldı

Devlet adı: 0. Arayüz: 12 kalıp:

- `# (#) — günü bilinmiyor; hicrî yılın #’e düşen ilk günü`
- `# Haziran # (en geç)`
- `# Temmuz # (en geç)`
- `# sonbaharı (yalnız yıl biliniyor)`
- `# yılı sonu (günü bilinmiyor)`
- `(?! [A-ZÇĞİÖŞÜÂÎ]))`
- `(?![A-Za-zÇĞİıÖŞÜÂÎÛçğöşüâîû])`
- `(^|[^A-Za-zÇĞİıÖŞÜÂÎÛçğöşüâîû])`
- `Mora (Tripoliçe)`
- `Radom (Polonya)`
- `Sûr (Tyre) — Lübnan`
- `^(?:l[ıiuü])?(?:`

Arayüz listesindeki düzenli ifade parçaları ve `YE_YALIN` yer adları (`js/app.js`, yer eşlemesi) okura görünmez; çeviri değil, `ceviri_cikar.js` süzgeci ister.

## Yeni madde kimlikleri (56)

m-991005, m-980101, m-970231, m-970232, m-970233, m-970234, m-970235, m-970236, m-970237, m-970238, m-991006, m-950106, m-950107, m-950108, m-950109, m-950110, m-950111, m-950112, m-950113, m-950114, m-950117, m-950101, m-950104, m-950105, m-950103, m-950102, m-930101, m-930102, m-930103, m-930104, m-930105, m-930106, m-930107, m-930108, m-990007, m-990004, m-990005, m-990006, m-990002, m-990003, m-970101, m-970102, m-970103, m-970104, m-970105, m-970106, m-970107, m-970108, m-970109, m-991002, m-991009, m-991003, m-991004, m-990101, m-991007, m-991008
