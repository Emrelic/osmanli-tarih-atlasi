# BİLİM-TEKNOLOJİ EK OKUMA KARTI KUYRUĞU — 23 Aralık 2026 (yalnız kuyruk; kart yazılmadı, kaynak OKUNMADI)

Emir: Emre, 23.12.2026 — bilim/teknoloji gelişmeleri ek okuma kartı olarak ilgili FARKLI kronoloji maddelerine "serpilecek".
Ölçüm (Mac, bu worktree = origin/main): kronoloji `data/olaylar*.js` + `data/kronoloji*.js` = 10.641 benzersiz `kimlik`;
bilim-teknoloji anahtar sözcüğü geçen = **185 madde** (dar süzgeç, betik; ham geniş süzgeç 1.171 → gürültü). Mevcut ek okuma
kartı başlığı = 1.864 (`data/ekokuma*.js`, 107 dosya). Başlık-bazlı örtüşme aşağıda "Örtüşme" sütununda (kaba, yalnız başlık regex'i).
Tür/kimlik: `tur:"teknik-bilimsel"` + `id` öneki `nesne-` (somut nesne/teknoloji) ya da `bilim-` (bilim insanı/kuram/olay)
(`VERI-YAPISI.md §nesne-teknik`: `nesne-teknik` türü UI'ya eklenene dek). Yeni dosyalar: `data/ekokuma_bilim_<NN>.js`
→ `window.EKOKUMA_BILIM_<NN>`; `_EKOKUMA_DOSYA_ADLARI` (js/app.js) + `arac/denetle_yayin.py` listesine satır gerekir —
YAYIN OTURUMUNUN işi (bu oturum js/app.js'e dokunmaz).
Kaynak: yalnız aday ADI (okunmadı). Vikipedi/forum/blog/YZ/Britannica yok; kart öncesi kaynak okunur, gün/olgu aynen.
Çakışma: `origin/ekokuma-kavram-kuyruk-mac-1223` KUYRUK.md (108 kavram) ile mükerrer: #67 Matbaa/Müteferrika, #105 Takvim,
#108 Demiryolu, #34 Sanayi Devrimi, #106 nüfus/tahrir, #82 donanma, #66 Dârülfünun — bunlar kavram kuyruğunda; bu kuyrukta
YALNIZ somut buluş/olay açısıyla, kavram oturumuyla ID/başlık çakışması taranarak yazılır (normalleştirilmiş başlık).
Mevcut kartlar (örtüşme bilgisi): matbaa 6 · barut/silah 9 · rasathane-astronomi 5 · takvim 5 · veba 8 · telgraf 6 ·
demiryolu 13 · Süveyş 3 · roket 0 · cebir 0 · optik 0 · uçak/balon 1 · Newton 1 · radyo/X-ışını 3 (Röntgen kartı var).
Tarih kuralı: Osmanlı'da yıl-başı (YYYY-01-01) maddeye bağ günü kaynaktan doğrulanmadan "gün" yazılmaz; rivayet = `kesinlik:"rivayet"`.

## A) BAĞLI ADAYLAR (bağ = kronoloji `kimlik` · tarih · madde)

| # | Aday kart konusu (tür) | Bağlanacak kronoloji maddeleri | Kaynak adayı (okunmadı) | Ör. | Öncelik |
|---|---|---|---|---|---|
| 1 | İstanbul Rasathanesi (Takîyyüddîn) — kuruluş, alet, yıkım nedeni tartışması | m-011616 1577-01-01 kuruldu · m-011684 1580-01-22 yıktırıldı | TDV 'Takıyyüddîn er-Râsıd', 'Rasathâne'; hakemli (Sayılı; DergiPark) | rasathane 5 (Uluğ Bey/Kopernik ağırlıklı) | 1 |
| 2 | Merâga Rasathanesi ve Tûsî (rasathane kurumu, Zîc-i İlhânî) | m-007301 1259-01-01 | TDV 'Merâga'; 'Nasîrüddîn-i Tûsî'; Iranica 'Maraghe' | 0 | 1 |
| 3 | Uluğ Bey Zîci (Zîc-i Uluğ Bey, 1437) ve yıldız kataloğu | m-009532 1437-01-01 · m-009352 1420-01-01 (rasathane inşaatı) | TDV 'Uluğ Bey'; Iranica 'Ulugh Beg' | var (başlangıç yılı kartı) → açı farklı | 2 |
| 4 | Matbaanın Osmanlı'ya gelişi: Müteferrika, ferman, ilk eser (somut olgu) | m-013396 1727-07-01 izin · m-013397 1727-07-05 açılış · m-013451 1734-01-01 Naîmâ | TDV 'Matbaa', 'İbrâhim Müteferrika'; Sabev/Berk (monografi) | 6 | 2 (kavram #67 ile çakışmayı tara) |
| 5 | 1493 İstanbul'da Yahudi matbaası (Gedaliah) — ilk matbaa mı? | m-010237 1493-01-01 | hakemli (Osmanlı'da Yahudi matbaacılığı; DergiPark/TDV 'Matbaa') | ? | 1 |
| 6 | Gutenberg ve Avrupa'da matbaanın yayılışı (Fransa/Cenova/Krakov/Caxton) | m-009567 1440 · m-009937 1470 · m-009963 1471-06 · m-009982 1473 · m-010015 1476 | Treccani 'Gutenberg'; hakemli (Eisenstein/Febvre-Martin monografi) | 3 (Gutenberg tartışması mevcut) | 3 |
| 7 | Kopernik'in 'De revolutionibus'u: 1543 yayım, Osiander önsözü, yasaklanma | m-011092 1543-01-01 · m-011102 1543-05-24 | SEP 'Copernicus'; Stanford; Rosen (monografi) | 5 (önsöz/doğum yeri var) → açı farklı | 3 |
| 8 | Galileo'nun teleskobu ve Sidereus Nuncius (1610) | m-012095 1610-03-13 · m-012320 1633-06-22 | SEP 'Galileo Galilei'; Treccani | 0 | 2 |
| 9 | Newton'un Principia'sı (1687) — kütle çekim ve yayım | m-012891 1687-07-15 | SEP 'Newton'; Principia önsözü neşri | 1 | 3 |
| 10 | Tycho Brahe–Kepler gözlem verisi ve gezegen yasaları | m-011937 1600-01-01 | SEP 'Kepler'; hakemli | 0 | 3 |
| 11 | Greenwich Rasathanesi ve boylam sorunu | m-012766 1675-07-02 | hakemli (Sobel dışı: Royal Museums Greenwich akademik yayın; ODNB) | 0 | 3 |
| 12 | Jantar Mantar ve Cey Singh'in rasathaneleri | m-013360 1724-01-01 · m-013361 1724-01-01 | hakemli dergi (Hist. Sci.); Treccani | 0 | 3 |
| 13 | Zîc-i Muhammed Şâhî (Delhi) ve İslâm astronomisinin geç dönemi | m-013434 1732-01-01 | hakemli; TDV 'Zîc' | 0 | 3 |
| 14 | Gregoryen takvim reformu (1582): ay/gün, Clavius, ülkelerin geçişi | m-011724 1582-10-04 · m-008810 1383-01-01 · m-013657 1752-09-14 | TDV 'Takvim'; Treccani 'Calendario gregoriano' | takvim 5 | 3 (kavram #105 çakışır) |
| 15 | Melikşah'ın Celâlî takvimi (1079) — İran güneş takvimi | m-038379 1079-03-15 | TDV 'Celâlî Takvimi'/'Takvim'; Iranica 'Calendars' | 0 | 1 |
| 16 | Çin: Shoushi takvimi ve Guo Shoujing | m-007641 1281-01-01 · (Schall) m-012271 1630-01-01 | hakemli (Sivin; Needham monografi) | 0 | 2 |
| 17 | Yongle Ansiklopedisi'nin derlenmesi (1403) | m-009128 1403-01-01 | hakemli (Sinoloji; Needham/Elman) | 0 | 3 |
| 18 | El-Cezerî ve otomatlar kitabı (1205): mekanik bilgisi | m-006445 1205-01-01 | TDV 'Cezerî'; hakemli (Hill, Book of Knowledge...) | 0 | 1 |
| 19 | Kayseri Gevher Nesibe Darüşşifası ve Tıp Medresesi | m-006467 1206-01-01 · m-006619 1217-01-01 (Sivas) · m-007560 1275-01-01 (Tokat) | TDV 'Darüşşifâ'; Selçuklu darüşşifaları (DergiPark) | ? | 1 |
| 20 | Yıldırım Darüşşifası (Bursa) — ilk Osmanlı hastanesi | m-009056 1400-01-01 | TDV 'Darüşşifâ'; DergiPark | ? | 1 |
| 21 | Kara Ölüm ve Osmanlı/İslâm dünyasında veba (1347–) ve karantina bilgisi | m-008394 1347-01-01 · m-008601 1363 · m-008705 1374 · m-009403 1403 | TDV 'Taun'; hakemli (Dols monografi; DergiPark) | 8 → açı: tıbbî anlayış | 2 |
| 22 | Rodos'ta karantinanın kurumsallaşması / lazaret | m-010294 1498-01-01 · m-013760 1764 (Malta) | hakemli; Treccani 'quarantena' | 1 | 3 |
| 23 | Edward Jenner ve çiçek aşısı; Osmanlı'da çiçek aşısı (Lady Montagu, varyolasyon) | m-014282 1796-05-14 · m-014684 1813 (Travankur) | TDV 'Çiçek'/'Aşı'; hakemli | 0 | 1 |
| 24 | Tıphâne-i Âmire (1827): modern tıp eğitimi, Şanizade | m-015004 1827-03-14 | TDV 'Tıbbiye'/'Tıphâne'; DergiPark | ? | 1 |
| 25 | Pasteur'un kuduz aşısı (1885) | m-016331 1885-07-06 | hakemli (Geison monografi) | 0 | 2 |
| 26 | Humbaracı Ahmed Paşa (Bonneval) ve humbaracı ocağı | m-013442 1733-05-01 · m-013444 1733-06-01 | TDV 'Humbaracı Ahmed Paşa'; 'Humbaracılar' | ? | 1 |
| 27 | Baron de Tott ve topçuluk okulu (1772) / Mühendishâne-i Bahrî-i Hümâyun | m-013862 1772-10-01 · m-013863 1773-01-01 · m-013907 1775-04-29 · m-014223 1793-07-14 | TDV 'Mühendishâne'; 'Baron de Tott' | ? | 1 |
| 28 | Osmanlı'da ateşli silahlar: tüfekçi birlikleri, Kansu Gavri | m-010501 1510-11-01 · m-011923 1598-06-01 (Safevî tofangçı) | TDV 'Tüfek'; hakemli (Ágoston, Guns for the Sultan) | barut/silah 9 | 3 |
| 29 | Nagashino ve tüfeğin Japonya'ya girişi (Tanegaşima 1543) | m-011109 1543-09-23 · m-011602 1575-06-29 | hakemli (Perrin; Japon tarihi) | var (Tanegaşima kartı) | 3 |
| 30 | Mysore roketleri (Tîpû) ve Congreve | m-013976 1780-01-01 | hakemli (Narasimha; Roddam) | 0 | 2 |
| 31 | Lâgarî Hasan Çelebi'nin roketle uçuşu (rivayet) ve Hezarfen'in kanatlı uçuşu | m-012300 1632-01-01 · m-012383 1638-06-01 | TDV 'Hezârfen'; hakemli (Evliya Seyahatnâme tenkidi) | 0 | 1 |
| 32 | Montgolfier balonu (1783) | m-014031 1783-11-21 | hakemli (Gillispie); Treccani | 0 | 3 |
| 33 | Hargreaves, Watt: tekstil ve buhar makinesi — sanayi devrimi çekirdeği | m-013756 1764-01-01 · m-013811 1769-01-05 | EH.net; hakemli (Mokyr, Allen) | var (icatlar kartı) | 3 (kavram #34 çakışır) |
| 34 | Stockton–Darlington ve ilk demiryolları (Nürnberg–Fürth 1835, Petersburg 1837, Tokyo 1872) | m-014964 1825-09-27 · m-015217 1835-12-07 · m-015245 1837-11-11 · m-016016 1872-10-14 | EH.net; hakemli | 13 | 3 (kavram #108 çakışır) |
| 35 | Osmanlı'da demiryolu ve telgraf (Hicaz, Bağdat, Haydarpaşa) — teknik boyut | m-016609 1900-09-01 · m-016738 1908-09-01 · m-016380 1888-09-24 · m-015596 1855-09-14 | TDV 'Hicaz Demiryolu', 'Telgraf'; DergiPark | 13+6 → açı farklı | 2 |
| 36 | Telgraf: Atlantik kablosu (1866) ve Osmanlı hatları (İstanbul 1855, Trablusgarp 1881) | m-015840 1866-01-01 · m-015596 · m-016212 1881-01-01 | TDV 'Telgraf'; hakemli | 6 | 3 |
| 37 | Süveyş Kanalı'nın mühendisliği (kazı, Lesseps) | m-015658 1859-04-25 · m-015936 1869-11-17 | hakemli (Karabell; Fletcher) | 3 | 3 |
| 38 | Faraday ve elektromanyetik indüksiyon (1831) | m-015120 1831-08-29 | SEP/ODNB; hakemli | 0 | 3 |
| 39 | Mendel kalıtım yasaları (1866) ve Mendeleyev periyodik tablosu (1869) | m-015838 1866-01-01 · m-015929 1869-03-06 | SEP; hakemli | 0 | 3 |
| 40 | Darwin Türlerin Kökeni (1859) | m-015680 1859-11-24 | SEP; hakemli (Browne) | 0 | 3 |
| 41 | Nobel'in dinamiti (1867) | m-015863 1867-01-01 | hakemli (Fant monografi) | 0 | 3 |
| 42 | Marconi'nin transatlantik sinyali (1901): tartışma | m-016625 1901-12-12 | hakemli; IEEE tarih (hakemli) | 0 | 3 |
| 43 | Einstein genel görelilik alan denklemleri (1915) | m-017095 1915-11-25 | SEP 'General relativity' | 0 | 3 |
| 44 | Atom bombası: Hiroşima/Nagazaki, Manhattan Projesi | m-018480 1945-08-06 · m-018482 1945-08-09 | hakemli (Rhodes dışı: Atomic Heritage + akademik) | 3* | 3 |
| 45 | Sputnik (1957) ve Gagarin (1961) | m-018632 1957-10-04 · m-018666 1961-04-12 | hakemli (Space history) | 0 | 3 |
| 46 | Çernobil (1986) — nükleer güvenlik | m-018796 1986-04-26 | IAEA/hakemli | 0 | 3 |
| 47 | Osmanlı'da ilk nüfus sayımı (1830-31, 1897) ve tahrir tekniği | m-015103 1830-12-01 · m-016536 1897-02-09 | TDV 'Nüfus'/'Tahrîr'; Karpat | 5 (var: 1830-31 kartı) | 3 |
| 48 | Osmanlı'da kâğıt para (kâime, 1840) | m-015305 1840-01-01 | TDV 'Kâime'; DergiPark | var (Kubilay çavı vb.) | 3 |
| 49 | Şirket-i Hayriyye ve Boğaz vapurculuğu (buhar, 1851) | m-015512 1851-01-01 | TDV 'Şirket-i Hayriyye'; DergiPark | ? | 2 |
| 50 | Mimar Sinan: kubbe statiği, Süleymaniye/Selimiye (mimarî teknik) | m-011005 1538-01-01 · m-011183 1550-06-01 · m-011329 1557-10-16 · m-011481 1568-01-01 · m-011600 1575-03-01 | TDV 'Sinan'; Necipoğlu, The Age of Sinan (monografi) | ? | 1 |
| 51 | Tersâne-i Âmire (Haliç) ve Gelibolu Tersanesi — gemi yapım tekniği | m-010568 1515-01-01 · m-008918 1390-06-01 · m-006705 1222-01-01 | TDV 'Tersâne'; DergiPark | 2 | 2 |
| 52 | Haliç'e gemilerin karadan indirilmesi (1453): teknik düzenek | m-009721/m-009722 1453-04-22 | hakemli (Imber/İnalcık; TDV 'İstanbul') | var? (Haliç zinciri nesne kartı) | 2 |
| 53 | Kahvehane ve kahve (1554) — teknolojiden çok kültürel; DÜŞÜK | m-011263 1554-06-01 · m-012322 1633-10-01 | TDV 'Kahve' | ? | 3 |
| 54 | Kâğıt/kâğıt yapımı: Çin'den İslâm dünyasına (Talas 751) — ANCAK Talas 751 maddesi yok → bağsız | bağ yok | TDV 'Kâğıt'; hakemli (Bloom, Paper Before Print) | 0 | bağsız |

## B) BAĞSIZ ADAYLAR (kronolojide karşılığı bulunamadı; kart `olay:[]` ya da yazılmaz — karar Emre/UI; önce kronoloji maddesi açma önerilir)

| # | Konu | Kaynak adayı (okunmadı) | Öncelik |
|---|---|---|---|
| B1 | Hârizmî ve cebirin doğuşu (el-Cebr, ~820) | TDV 'Hârizmî'; SEP/Iranica 'Khwarizmi' | 1 |
| B2 | Hint-Arap rakamları ve sıfırın yayılışı | TDV 'Rakam'; hakemli (Kaplan/Ifrah dışı: Berggren) | 2 |
| B3 | İbn Sînâ — el-Kānûn fi't-Tıb (Batı'da ders kitabı) | TDV 'İbn Sînâ'; EI | 1 |
| B4 | Ez-Zehrâvî ve cerrahi (et-Taṣrîf) | TDV 'Zehrâvî' | 2 |
| B5 | İbnü'l-Heysem ve optik (Kitâbü'l-Menâzır) | TDV 'İbnü'l-Heysem'; SEP 'Ibn al-Haytham' | 1 |
| B6 | Kâğıdın Çin'den İslâm dünyasına gelişi (Talas, ~751) | TDV 'Kâğıt'; Bloom (monografi) | 2 |
| B7 | Barutun Çin'den yayılışı ve ilk topların tarihi | hakemli (Needham, Science & Civilisation V.7; Ágoston) | 1 |
| B8 | Pusula ve usturlap (denizcilik/astronomi aleti) | TDV 'Usturlab', 'Pusula'; hakemli | 2 |
| B9 | Cabir b. Hayyân ve simya/kimya | TDV 'Câbir b. Hayyân'; hakemli | 3 |
| B10 | Beytülhikme ve Abbâsî tercüme hareketi | TDV 'Beytülhikme'; Gutas (monografi) | 2 |
| B11 | Mancınık/trebuşe ve kuşatma mühendisliği | hakemli (Chevedden) | 3 |
| B12 | Yel/su değirmenleri ve su yükseltme (sulama teknolojisi) | hakemli (Hill, Islamic Science & Engineering); TDV 'Dolap' | 3 |
| B13 | Osmanlı'da topçuluk: Şâhî topu tipi dökümhane tekniği (Tophâne) | TDV 'Tophâne'; Ágoston | 2 |
| B14 | Osmanlı sağlık: bimarhâne/darüşşifa-Edirne II. Bayezid Külliyesi | TDV; DergiPark | 2 |
| B15 | Harita ve Piri Reis haritası (1513) — ölçüm tekniği | TDV 'Piri Reis'; hakemli | 1 (Piri Reis kronolojide var mı: bu taramada çıkmadı → ölç) |

## Sayım (bu oturum, betik ölçümü)
- Aday: A = 54 · B = 15 → toplam 69. Öncelik 1: A 13 (A1,2,5,15,18,19,20,23,24,26,27,31,50) + B 5 (B1,B3,B5,B7,B15) · öncelik 2/3 geri kalan.
- Her adayın bağ `kimlik`leri origin/main kronolojisinden betikle okundu (kimlik+tarih+başlık). Kart yazılırken `olay:["YYYY-MM-DD|madde adı"]` biçimi (`data/ekokuma_akdeniz.js` örneği) ve gün yalnız kaynaktan doğrulanarak.
- Notlar: (a) Bağlar m-kimlikleridir. (b) "Ör." sütunu başlık regex'idir, yanlış pozitif olabilir. (c) Haftalık kullanım %88 olduğundan kaynak okuma/kart yazımı yapılmadı.
