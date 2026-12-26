# SINIR-DUNYA — EMRELIC: "kaynak gerek" kalan dört konu, kaynak araması

23 Aralık 2026. Arka plan: `sinir-dunya-c-emrelic-1223` / `EMRELIC-veri-taslak.md`. **`data/` değiştirilmedi.**
Sayfalar `curl` ile indirildi, metin (`pdftotext` / HTML metni) doğrudan okundu; arama özetleri dayanak sayılmadı.
`s.` = basılı sayfa, `PDF s.` = dosya sayfası. `denetle` koşturulmadı.

## 0. Taslaktan sapan bulgular (önce bunlar)

1. **Katye'nin bitiş günü 1980 değil, en geç 22.02.1976.** Katye 1975 Sina II anlaşmasıyla boşaltılan kuzey kesimde.
2. **Tûr (Sînâ)** 1979 antlaşmasında adıyla dördüncü alt safhada: en geç **25.11.1979** (taslak: 1980-01-01).
3. **Kuneytra 1981'de ilhak edilen alanda değil** (1974'te Suriye'ye döndü). İlhakı gösterecek ikinci bir nokta gerekir (Banyas ya da Mecdelşems).
4. **Muzafferâbâd için 24.10.1947 şehrin günü değil:** geçici hükûmet Pallandri'de ilan edildi.
5. **Azad Keşmir iki taraf için de de jure Pakistan toprağı değil** (Anayasa md. 257): `d:` yerine `isg:` öneriliyor.
6. **Taslaktaki Golan `t:1974-01-01` anlaşmadan önce;** ay 1974-06 olmalı.

## 1. Katye (ve öteki Sina noktaları)

| Kaynak | Ne diyor |
|---|---|
| Sina II Protokolü (4 Eylül 1975), Ford Kütüphanesi taraması, PDF s.38-47 — https://www.fordlibrarymuseum.gov/library/document/0331/1553991.pdf | Md. III: E ve J hatları arası **Tampon Bölge 1** (UNEF). Md. I/2 "Northern Area": İsrail kuvvetleri kuzey sektörlerini **12 Ocak – 22 Şubat 1976** arasında boşaltır (S1…S4; son devir 22.02.1976 12.00). Ek haritalar (R, Q) taramada **yok**. |
| Mısır-İsrail Antlaşması, UNTS c.1136, no. 17813 — https://treaties.un.org/doc/publication/unts/volume%201136/volume-1136-i-17813-english.pdf | Onay belgeleri teatisi **25.04.1979** (PDF s.2 dipnotu). Ek I Eki (PDF s.11): 1. alt safha El-Arîş, 2 ay içinde; 2. M–A hatları arası, 3 ay; 4. **"El Tor-Ras El Kenisa", 7 ay**; 5. Santa Katerina ve Giddi/Mitla doğusu, 9 ay. Harita 2 (s.179) mevcut E ve J hatlarını, Harita 3 (s.180) alt safha alanlarını gösterir. |

**Çıkarım (bizim, metinde yazmıyor):** Harita 2 üzerinde Port Said ve El-Arîş ile ölçeklenince Katye
(30,94 K · 32,633 D) **E ile J hatlarının arasına** düşüyor. Haritada kıyı çizgisi yok, ölçek kaba; Katye J
hattına yaklaşık 25 km. Sektör (S1…S4) harita Q olmadan belirlenemiyor. Feremâ (31,04 K) da aynı şeritte görünüyor.

Taslak `isg:` (başlangıç ucu taslaktaki gibi):

```js
// Katye (Feremâ'da isg kaydı açılacaksa aynı uç)
{f:"1967-06-09",t:"1976-02-22",d:"israil-devleti",
 kaynak:"t: Sina II Protokolü 4.9.1975, md. I/2 (kuzey kesim 12.1-22.2.1976) — ÜST SINIR; sektör günü okunmadı · konum: UNTS 1136 Harita 2'de E-J arası (haritadan ölçüm) · BEYANLI YAKLAŞIKLIK"}
// Tûr (Sînâ)
{f:"1967-06-09",t:"1979-11-25",d:"israil-devleti",
 kaynak:"t: UNTS 1136 I-17813 Ek I Eki, 4. alt safha (teati 25.4.1979 + 7 ay) — ÜST SINIR"}
```

- **Sina güneyi:** nokta Santa Katerina alanındaysa 5. safha (en geç 1980-01-25); noktanın hangi alana düştüğü ölçülmedi.
- **Taslak madde (Katye):** `t:"1976-02-22"` — "Sina II uyarınca İsrail Sina'nın kuzeybatısından çekilmeyi tamamladı". Aynı güne madde var mı ölçülmedi.
- **Kaynak gerek:** Katye'nin sektör günü (harita Q ya da UNEF/BM Genel Sekreteri raporu, S/11818 ekleri).

## 2. Golan

| Kaynak | Ne diyor |
|---|---|
| Akevot Enstitüsü (arşiv belgeli araştırma), "Displacement in the Heights" — https://www.akevot.org.il/en/article/displacement-in-the-golan/ | 10.06.1967'de İsrail ordusu kuzey Golan'a ve Kuneytra'ya ulaştı; öğleden sonra çatışma bitti. Nüfus ~90.000, ~20.000'i Kuneytra şehrinde; kuzeydeki Dürzî köyleri dışında köylüler Suriye'ye aktarıldı. Hakemli dergi değil. |
| FRUS 1964-68 XIX, belge 254 — https://history.state.gov/historicaldocuments/frus1964-68v19/d254 | 10.06.1967 11.31'de iletilen mesajda Kosigin: Kuneytra yakınında çarpışma sürüyor. Şehrin düşüşünü **vermez**; 10'undan önce düşmediğini gösterir. |
| Treccani, "Golan" — https://www.treccani.it/enciclopedia/golan/ | Haziran 1967 işgal; 1974 UNDOF şeridi; Aralık 1981 ilhakı BM'ce yok sayıldı; Suriye geri istiyor. |
| BMGK 497 (17.12.1981), Avalon — https://avalon.law.yale.edu/20th_century/un497.asp | İsrail'in hukuk ve idaresini Golan'a yayma kararı "null and void"; İsrail "işgalci güç"; Suriye'nin 14.12.1981 tarihli mektubuna atıf. |
| FRUS 1969-76 XXVI, belge 88 (Ayırma Anlaşması, 31.05.1974) — https://history.state.gov/historicaldocuments/frus1969-76v26/d88 | İsrail A hattının batısına, Kuneytra'da **A-1'in batısına**; uygulama: 5 gün çalışma + 24 saat içinde başlar, **en geç 20 günde** biter. |
| G. Kazzaz, *A Glimpse into the World of Muhajirs: Circassians in Ottoman Syria (1864-1910)*, Sabancı Ü. YL tezi 2021 — https://research.sabanciuniv.edu/id/eprint/42456/1/10337089.pdf | PDF s.35: Kuneytra kazası Havran sancağının en kuzeyi; 1868 Suriye salnamesinde dört kazadan biri. İskân öncesi kazada 23 köy, ~600 hane; Porter (1868) toprağın boş olduğunu yazıyor. PDF s.42: ilk Çerkes iskânı 1870'lerin başı. Şam'a yakınlık ve Kuneytra-Şam ticareti anlatılır. |

**Abi merkez Şam:** bağ = Suriye vilayetinin Havran sancağına bağlı kaza (Kazzaz; yüksek lisans tezi).
**Varlık sorunu:** tez, 1870 öncesinde yerleşik nüfusun çok az olduğunu, Kuneytra'nın Çerkes iskânıyla merkeze dönüştüğünü aktarıyor. Merdivenin ④. basamağı gereği
1281'den zincir yazmadan önce "o devirde var mıydı" ayrıca kaynaklanmalı; bulunamazsa nokta 1870'lerden başlamalı.

```js
// Kuneytra (yeni nokta; koordinat taslaktaki OSM)
/* s: = Şam zinciri; başlangıcı "varlık" kaynağına göre */
isg:[{f:"1967-06-10",t:"1974-06-01",d:"israil-devleti",
  kaynak:"f: Akevot (10.6.1967) · t: FRUS XXVI d88 (31.5.1974; uygulama en geç haziran sonu) [ay; gün teyitsiz]"}]
// Banyas (var) ya da Mecdelşems (yeni): ilhak alanını taşıyan nokta
isg:[{f:"1967-06-10",t:"2000-12-31",d:"israil-devleti",
  kaynak:"Akevot · Treccani 'Golan' · BMGK 497 (ilhak tanınmıyor; s: Suriye zinciri sürer)"}]
```

- **1981:** `d:` (de jure) değişmez; `s:` Suriye kalır, `isg:` sürer. 14.12.1981 maddesi `devletler.js`te var; yeni kırılma doğmaz.
- **Taslak maddeler:** 1967-06-10 "İsrail Kuneytra'ya girdi, Golan işgali tamamlandı" · 1974-06 "Ayırma anlaşması uyarınca Kuneytra Suriye'ye döndü".
- **Kaynak gerek:** Kuneytra'nın 1870 öncesi varlığı · 1918 sonrası bağlı olduğu idarî birim · 1974 tahliyesinin kesin günü (akademik) ·
  Mecdelşems/Banyas koordinat ve 1967 günü · Golan Heights Law metni (Knesset; denenmedi).

## 3. Azad Keşmir

| Kaynak | Ne diyor |
|---|---|
| C. Robinson, *Body of Victim, Body of Warrior* (UC Press, 2013), 1. bölüm (yayınevinin açık bölüm PDF'i), s.31-42 — https://content.ucpress.edu/chapters/12127.ch01.pdf | Ekim 1947 sonunda aşiret leşkerleri Muzafferâbâd'dan girdi; 1.1.1949 ateşkesi eski devleti Hint ve Pakistan denetimindeki iki bölgeye ayırdı; 1947-49'da "Azad Kashmir Government" **Pulandri** merkezli (s.35); iki hükûmet de eski devletin tamamında hak iddia etti. |
| Pakistan Dışişleri, "Jammu and Kashmir Dispute" sunumu — https://www.mofa.gov.pk/storage/files/1/65451083a984b.pdf (PDF s.5 çevresi) | Domel (Muzafferâbâd) isyanı ve 22.10.1947'de Muzafferâbâd saldırısı; **24.10.1947'de Pallandri'de** geçici hükûmet; aynı gün Bhimber düştü. Taraf kaynağı. |
| C. Snedden, *Seminar* 643 — https://www.india-seminar.com/2013/643/643_christopher_snedden.htm | 22.10.1947 Keşmir vilayetine giriş; 24.10 geçici hükûmet. Hakemli değil. |
| V. K. Singh, *USI Journal* Tem-Eyl 2008 — https://usiofindia.org/pdf/USI%20Journal%20July%20-%20Sept%202008-1-5.pdf | Garnizon komutanının raporu: 25/26.11.1947 gecesi saldırı, **26.11 akşamı** Mirpur boşaltıldı. Bir tanık 25.11'de şehrin alındığını söylüyor. Kotli 26.11'de Hint kuvvetince kurtarıldı. |
| E. Mahmud, "Status of AJK in Political Milieu" — https://cpdr.org.pk/wp-content/uploads/2024/12/status-of-ajk-in-political-milieu.pdf | Hükûmet merkezi Pallandri, sonra Muzafferâbâd (taşınma günü yok). |
| Pakistan Anayasası md. 257 (resmî metin) — https://www.na.gov.pk/uploads/documents/1549886415_632.pdf | Cammu-Keşmir halkı Pakistan'a katılmaya karar verdiğinde ilişki halkın isteğine göre belirlenir (yani katılım **henüz yok**). |
| Hint Parlamentosu kararı 22.02.1994, SATP aktarımı — https://www.satp.org/document/paper-acts-and-oridinances/parliament-resolution-on-jammu-and-kashmir | Cammu-Keşmir Hindistan'ın ayrılmaz parçasıdır; Pakistan işgal ettiği yerleri boşaltmalıdır. |
| UNCIP 13.08.1948, SATP aktarımı — https://www.satp.org/satporgtp/countries/india/document/papers/un_resolution_1948.htm | Pakistan askeri çekecek; boşaltılan yer nihaî çözüme dek "local authorities" eliyle, Komisyon gözetiminde yönetilecek. |
| Security Council Report, Karachi Agreement özeti — https://www.securitycouncilreport.org/un-documents/document/karachi-agreement.php | 1949 ateşkes hattı; 30 günde hattın gerisine çekilme. Anlaşma metni okunmadı. |

**Taslak (hukukî karar Emre'de):** `s:` = atlasın Srinagar / Cammû zinciri aynen; Pakistan `isg:`.
Alternatif (taslaktaki) `s:pakistan`, md. 257 ve Hint iddiası karşısında savunulamaz görünüyor.

```js
// Muzafferâbâd
isg:[{f:"1947-10-22",t:"2000-12-31",d:"pakistan",
  kaynak:"Pakistan Dışişleri sunumu + Snedden 2013 (22.10.1947) · Robinson 2013 s.35-42 · ilk günler aşiret/Azad kuvveti denetimi, 'pakistan' BEYANLI YAKLAŞIKLIK"}]
// Mirpur (Keşmir)
isg:[{f:"1947-11-26",t:"2000-12-31",d:"pakistan",
  kaynak:"V. K. Singh, USI Journal 2008 (garnizon raporu, 26.11.1947; tanık 25.11) · BEYANLI: Azad/aşiret kuvveti"}]
// Bhimber (ek aday, koordinat ölçülmedi)
isg:[{f:"1947-10-24",t:"2000-12-31",d:"pakistan",kaynak:"Pakistan Dışişleri sunumu — TEK ve taraf kaynağı"}]
```

- **Taslak maddeler:** 1947-10-22 Muzafferâbâd'ın düşüşü · 1947-10-24 Pallandri'de Azad Keşmir hükûmeti · 1947-11-26 Mirpur'un düşüşü.
- **Kaynak gerek:** Mirpur için hakemli ikinci tanık (25/26 ayrımı) · Muzafferâbâd için hakemli gün · Bhimber, Kotli, Pallandri, Ravalakot
  koordinat ve akıbetleri · abi merkez bağları (Cammû / Srinagar / Punç) · düzenli Pakistan ordusunun bölgeye giriş günü (Robinson yalnız "Kasım ortasına dek" diyor).

## 4. Güney Arabistan Federasyonu

| Kaynak | Ne diyor |
|---|---|
| Hansard, HC 19.02.1959 — https://api.parliament.uk/historic-hansard/written_answers/1959/feb/19/constitution | Altı devlet **11.02.1959'da** "Federation of Arab Amirates of the South" kurdu. |
| FRUS 1964-68 XXI, belge 67 — https://history.state.gov/historicaldocuments/frus1964-68v21/d67 | Federasyon altı sultanlıkla kuruldu; Aden'i de kapsayan "Federation of South Arabia"ya genişledi (belge "1958" diyor; Hansard 1959 esas). |
| Hansard, HL 12.12.1962 — https://api.parliament.uk/historic-hansard/lords/1962/dec/12/aden-and-the-south-arabian-federation | Aden'in federasyona katılımı tartışılıyor; o gün öngörülen tarih **Mart** 1963. |
| J. Worrall, "Policing and Statebuilding in South Arabia", *Middle Eastern Studies* (yazar kopyası, White Rose) — https://eprints.whiterose.ac.uk/id/eprint/100864/1/Policing%20and%20Statebuilding%20in%20South%20Arabia%20-%20Middle%20Eastern%20Studies%20-%20Dr%20James%20Worrall.pdf | Federasyon Kasım 1967'deki bağımsızlıkta çöktü; ardından Marksist yeni devlet. |
| Hansard, HC 14.11.1967 — https://api.parliament.uk/historic-hansard/commons/1967/nov/14/south-arabia | Güney Arabistan güçleri NLF'nin fiilen denetimde olduğunu bildirdi; görüşmeler Cenevre'de NLF ile. |
| Hansard, HL 29.11.1967 — https://api.parliament.uk/historic-hansard/lords/1967/nov/29/south-arabia | Bağımsızlık 29/30 Kasım gece yarısı (yerel); egemenlik devri emirnamesi 28.11; yeni devlet **People's Republic of Southern Yemen**; haklar 30.11.1967'den itibaren ona geçer. |
| Treccani, "Yemen" — https://www.treccani.it/enciclopedia/yemen/ | 1967 Halk Cumhuriyeti; 1970'te Demokratik Halk Cumhuriyeti. |

**Devlet ömrü:** bitiş **1967-11-30** (sağlam). Başlangıç: selef 1959-02-11 (resmî); "Güney Arabistan Federasyonu"
adı için 1962-04-04 günü bağımsız kaynakta **okunmadı**. Ardıl `guney-yemen` `devletler.js`te zaten var (f 1967-11-30).

```js
// taslak künye (kimlik/boya Emre + koşu planı; renkler.py motor tuzu)
{ ad:"Güney Arabistan Federasyonu", tur:"devlet", bolge:"arabistan", f:"1959-02-11", t:"1967-11-30", baskent:"…okunmadı",
  ozet:"11 Şubat 1959'da Güney Arap Emirlikleri Federasyonu olarak kuruldu, sonra Güney Arabistan Federasyonu adını aldı; Aden 1963'te katıldı; 30 Kasım 1967'de yerini Güney Yemen Halk Cumhuriyeti aldı.",
  kaynak:"Hansard HC 19.2.1959; FRUS 1964-68 XXI d67; Hansard HL 29.11.1967; Worrall (Middle Eastern Studies)" }
```

- **Madde:** bitiş için evrende zaten var (`kronoloji_sinir_halef`, `m-018714`…, 1967-11-30). Kuruluş 1959-02-11 için yeni madde gerekir (boyanacaksa).
- **Kaynak gerek:** 04.04.1962 ad değişikliği · 18.01.1963 Aden katılımı (mevcut atlas günü Vikipedi/Gavin; bu turda teyit edilemedi) ·
  Federal hükûmetin fiilen düştüğü gün (Eylül 1967) · federasyon dışı kalan Doğu Himayesi (Kesîrî, Kuaytî, Mehrî) boyasının ayrı tutulması · başkent.

## 5. Okunamayanlar (borç)

Engel verenlere ikinci istek atılmadı, dolanılmadı.

| Kaynak | Sonuç | Borç |
|---|---|---|
| https://orca.cardiff.ac.uk/id/eprint/162777/1/IHR%20Military%20loyalty_revision%20Sept%202023%20%281%29.pdf | 403 | **Emre elinden metin bekliyor** |
| https://durham-repository.worktribe.com/OutputFile/1699409 (Golan) | 403 bot | **Emre elinden metin bekliyor** |
| https://www.euppublishing.com/doi/10.3366/hlps.2022.0283 | 403 bot | **Emre elinden metin bekliyor** |
| https://researchportal.helsinki.fi/en/publications/settler-colonialism-and-the-diary-of-an-israeli-settler-in-the-go/ | 403 bot | **Emre elinden metin bekliyor** |
| https://eprints.soton.ac.uk/457256/1/Final_Thesis_Joseph_Higgins.pdf (federasyon tezi) | 401 | **Emre elinden metin bekliyor** |
| https://islamansiklopedisi.org.tr/kuneytra · /kesmir · /yemen · /aden (TDV) | önceki turda 403; bu turda istenmedi | **Emre elinden metin bekliyor** |
| https://www.mha.gov.in/MHA1/Par2017/pdfs/par2018-pdfs/rs-21032018/RS2957.pdf | DNS çözülmedi (bir kez yeniden denendi) | sonra denenebilir |
| https://eparlib.nic.in/bitstream/123456789/821796/1/10_IX_22-02-1994_p387_p388_PII.pdf | DNS çözülmedi | sonra denenebilir |
| https://paperspast.natlib.govt.nz/newspapers/NA19471129.2.83 | yönlendirme döngüsü | okunmadı |
| https://avalon.law.yale.edu/20th_century/kashun47.asp | 404 | — |

Açıldı ama işe yarar metin vermedi: Treccani `al-qunaytirah`, `azad-kashmir` (boş), `kashmir` ve `aden` (yalnız genel),
CEU PDF adresi (depo ana sayfasına yönlendi), Edinburgh tez sayfası (yalnız özet), Brunel FullText (fotoğraf denemesi).

Not: önceki turda `un.org` 403 vermişti; bu turda `www.un.org` / `unispal` istenmedi, ayrı sunucu olan
`treaties.un.org` bir kez istendi ve 200 verdi.
