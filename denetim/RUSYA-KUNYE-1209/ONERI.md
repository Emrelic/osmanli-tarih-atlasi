# Rusya künye önerisi (depo dosyası DEĞİŞTİRİLMEDİ; ölçüm: worktree rusya-kampanya-1209, 9 Aralık 2026)

Ölçüm betikleri (scratchpad): k.js (devletler.js'i Node vm ile yükler, 2315 künye), k2.js, k3.js.

## 0. Ölçülmüş zincir (madde 6)

| id | f | t | harita |
|---|---|---|---|
| kiev-rusu | 0882-01-01 | 1240-12-06 | — |
| vladimir-suzdal | 1157-01-01 | 1281-01-01 | — |
| moskova | 1283-01-01 | 1547-01-16 | rusya |
| rusya | 1547-01-16 | 1917-03-15 | rusya |
| rusya-gecici-hukumet | 1917-03-15 | 1917-11-07 | (yok) |
| sovyet-rusya | 1917-11-07 | 1991-12-26 | (yok) |
| rusya-federasyonu | 1991-12-26 | açık | sovyet-rusya |

- Kesintisiz bağlanan uçlar: moskova→rusya, rusya→geçici hükûmet, geçici→sovyet, sovyet→federasyon. Hepsi gün gün tutuyor. Boşluk ya da çakışma YOK.
- Ölçülebilir tek tutarsızlık: vladimir-suzdal t 1281-01-01 ile moskova f 1283-01-01 arasında 2 yıl (730 gün) boşluk. İkisi ayrı siyasi birim; kiev-rusu t 1240 ile vladimir-suzdal f 1157 de çakışır (paralel knezlikler). Boşluk ancak yerleşimlerin s: zincirinde sahipsizlik doğurursa sorundur (Değişmez 1); bunu `py arac/denetle.py` ölçer, ben koşturmadım.
- Künye ile yerleşim zinciri uyumlu: `d:"sovyet-rusya"` 635 dönem penceresi, hiçbiri 1991-12-26'dan sonrasına uzanmıyor (en geç t = 1991-12-26). 301'i tam 1991-12-26'da bitiyor ve HEPSİNİ hemen ardından `{f:"1991-12-26", t:"2000-12-31", d:"rusya-federasyonu"}` penceresi izliyor (301/301). Yani s: zinciri zaten kurulmuş (rusya-federasyonu toplam 609 geçiş). Eksik yok.

## 1. Rusya Federasyonu

Mevcut künye (devletler.js:16369) ZATEN VAR: `id:"rusya-federasyonu"`, tur "devlet", f 1991-12-26, `harita:"sovyet-rusya"`, baskent Moskova, kaynak = 142-N bildirisi. Brifteki "künye şu an harita:sovyet-rusya" doğru; yani yapılacak iş yeni künye açmak değil, ayrı boya anahtarı vermek.

Okunan kaynaklar:
- Закон РСФСР от 25.12.1991 № 2094-I «Об изменении наименования государства Российская Советская Федеративная Социалистическая Республика» — rulaws.ru/amp/laws/Zakon-RSFSR-ot-25.12.1991-N-2094-1/ (açıldı). Madde 1: «Государство РСФСР впредь именовать Российская Федерация (Россия)»; madde 5: «вступает в силу со дня его принятия» = 25.12.1991'de yürürlükte. (Resmî yayın — Ведомости — açılmadı; "okunmadı".)
- Заявление Президента СССР об отставке от 25.12.1991 — ru.wikisource.org (açıldı): Gorbaçov istifa; Российская газета'da 26.12.1991.
- Декларация СР ВС СССР № 142-Н (26.12.1991) atlasta zaten alıntılı; bu turda ru.wikisource adresi 404 verdi → "yeniden okunamadı" (atlasın eski okuması geçerli).
- Çarpıcı sonuç: 25 Aralık'ta ad değişikliği HUKUKEN yürürlükte (RF adı), 26 Aralık'ta SSCB hukuken sona erdi. Atlas RSFSR'yi ayrı künyede tutmuyor (sovyet-rusya = RSFSR + SSCB, 1917-11-07..1991-12-26).

Öneri:
1. f: DEĞİŞTİRME, 1991-12-26 kalsın. Sebep: künye "SSCB'nin devamı" anlatısı olan sovyet-rusya ile gün gün bitişik; 25 Aralık'a çekilirse 1 günlük çakışma doğar (sovyet-rusya t 26 Aralık). 25 Aralık adı ic_not'ta beyan edilir: "ad Rusya Federasyonu 25.12.1991'den (Закон 2094-I), künye f SSCB'nin hukukî sonuna (26.12.1991, 142-N) bağlanmıştır; RSFSR'nin tamamı sovyet-rusya künyesindedir." Madde m-031604 (1991-12-25, "RSFSR'nin adı RF oldu") zaten var; ek madde gerekmez.
2. sovyet-rusya t: 1991-12-26 kalsın (142-N). `ic_not_t`'deki "Britannica 31 Aralık" çelişkisi okunmamış kaynağa dayanıyor; dokunma.
3. Künye eksiği: `tur:"devlet"` yerine `tur:"federasyon"` (VERI-YAPISI'nda tanımlı tür; 'devlet' yerine 'cumhuriyet' de olurdu). `ic_not`'ta "Rusya'nın devamlılığı" için hakemli ikinci kaynak yok: Alma-Ata Protokolü (21.12.1991) ve BM üyeliği devralma yazısı (24.12.1991, Yeltsin→Genel Sekreter) okunmadı → borç. `ozet`'teki "BM üyeliği ve devamlılığını üstlendi" için kaynak `kaynak:` alanında yok (yalnız 142-N). EKLENECEK kaynak adayı: BM Genel Sekreteri'ne 24.12.1991 mektubu (okunmadı).
4. BOYA-ISTEKLERI satırı (depoda `denetim/BOSLUK-1280-AVRUPA/BOYA-ISTEKLERI.md` biçimi; renkler.py'ye DOKUNMA):

| devlet-id | ad | f | t | kaynak | dal | renk | durum |
|---|---|---|---|---|---|---|---|
| rusya-federasyonu | Rusya Federasyonu | 1991-12-26 | — | Закон РСФСР 25.12.1991 № 2094-I (rulaws.ru) + Декларация 142-Н 26.12.1991 | rusya-kampanya-1209 | sovyet-rusya (#00d9ff) ile AYIRT EDİLİR bir renk seç; `py arac/renk_olc.py` ile sına (BOYALAR'da şimdi sovyet-rusya #00d9ff, rusya #4f7d4f; ben renk uydurmadım) | BEKLİYOR (motor dondurma: koşu bitene dek BOYALAR'a girmez; o zamana dek `harita:"sovyet-rusya"` KALSIN, yoksa renksiz künye = delik) |

## 2. Rusya künyesi 1721 ayrımı

Mevcut: `rusya` f 1547-01-16, t 1917-03-15, ad "Rusya Çarlığı / İmparatorluğu", tur imparatorluk. 1721 maddesi VAR (kronoloji_rusya.js:312, m-013322, t 1721-11-02, "gun: 2 Kasım 1721 (Jülyen 22 Ekim)", takvim beyanı yapılmış) ve devletler.js'te m-026087 (1721-11-02).

Okunan kaynaklar:
- pravoslavie.ru/87328.html (açıldı): Pyotr I imparator unvanını 22 Ekim 1721 (Jülyen) = 2 Kasım 1721 (Gregoryen), Trinity Katedrali; unvanı Senato ve Sinod önerdi; «Russia was now an empire».
- gw2ru.com/history/83949-how-russian-empire-was-formed (açıldı): «The creation of the Russian Empire was announced on October 22nd, 1721»; değişen: unvan (Çar→İmparator) ve arma tacı; Nystad Antlaşması aynı devlet "Tsardom of Russia" olarak anılıyor → devlet sürekliliği.
- prlib.ru/en/history/619684 açılamadı (tarayıcı denetim sayfası) → "okunamadı".
(İki kaynak popüler/yayın kuruluşu düzeyinde; hakemli akademik teyit — Cambridge History of Russia, Hughes — açılamadı: "okunmadı".)

Bulgu: değişen şey unvan ve kurumlar; toprak, hanedan, başkent (Moskova→St. Petersburg 1712) ve devlet sürekliliği aynı. CLAUDE.md kuralı: "aynı polity sürüyorsa künyeyi GENİŞLET" ⇒ ayrı künye GEREKMEZ. Mevcut künye zaten "Çarlığı / İmparatorluğu" adını ve 1721 maddesini taşıyor. Karar: DEĞİŞİKLİK YOK. Not: künye f=1547-01-16 (IV. İvan'ın çarlığı). Tek şey: `ic_not`a "1721-11-02 künye geçişi DEĞİL, unvan değişimi; ayrı künye açılmadı (gw2ru/pravoslavie, akademik teyit borç)" yazılabilir.

## 3. Türkistan ÖSSC / Buhara / Harezm 1924

Atlas: turkistan-ossc t 1924-09-16; buhara-halk-cumhuriyeti t 1924-10-27; harezm-halk-cumhuriyeti t 1924-01-01 (yalnız yıl). Özbek/Türkmen SSC için künye YOK (Özbekistan f 1991-08-31, Türkmenistan f 1991-10-27 var); 1924-sonrası yerleşimler `d:"sovyet-rusya"` penceresinde (f 1924-09-16, 1924-10-27, 1924-01-01 birer pencere, ölçüldü).

Okunan kaynaklar:
- Şen, Hüseyin, "Türkistan'da Ulusal Sınırların Belirlenmesi: Özbekistan Örneği", Avrasya Uluslararası Araştırmalar Dergisi 12/39 (Mart 2024), 39-49 (DergiPark, PDF indirilip metin okundu): «16 Eylül 1924'te Merkez İcra Kurulu oturumunda Türkistan SSC'nin ulusal sınırlara ayrılması hususunda karar alınmıştır»; bu kararlar 5. Bütün Buhara ve 5. Bütün Harezm Halk Temsilcileri kurultayında kabul edilmiştir; Harezm ancak 26 Temmuz 1924'te sınırlandırmaya dahil edilmiştir; «25 Kasım 1924'te İkinci Tüm Rusya Oturumu'nun XI. Merkez İcra Komitesi toplantısında … milli devletlere ayrılması kararı onaylanmıştır».
- TDV 'Türkistan' (açıldı): «16 Eylül 1924'te alınan kararla Türkistan adı tamamen ortadan kaldırıldı» (ad kaldırıldı, devlet bitişi değil).
- TDV 'Türkmenistan' (açıldı): «Bu çalışmalar 27 Ekim'de tamamlandı» (Merkezî Toprak Komitesi; yıl metinde yazılmıyor, bağlam 1924); Politbüro 12 Haziran 1924; komite Eylül 1924'te çalışmasını onaya sundu. 27 Ekim = komisyonun işini bitirmesi, kuruluş günü değil.
- MSU Soviet History Archive (soviethistory.msu.edu, belge 'Delimitation of the ATSSR', açıldı): VTsIK 14 Ekim 1924 tarihli karar (ATSSR MİK kararını onaylıyor): Özbek ve Türkmen halkları ayrı cumhuriyet kuruyor; Tacik özerk bölge Özbek cumhuriyeti içinde; ATSSR'nin bitiş tarihi belgede YOK. Aynı sitedeki ikinci belge "27 Ekim 1925" tarihli TsIK SSCB kararı (yıl kaynakta 1925; 1924 değil — arama özetindeki "typo" iddiası doğrulanmadı).
- Vikipedi (Turkestan ASSR/Bukharan PSR, açıldı, ZAYIF — dayanak olamaz): bitiş 27 Ekim 1924, kaynaksız ya da Carrère d'Encausse 1988 s.181 atfı (okunmadı). Bukhara SSR adı 19 Eylül 1924'ten beri (okunmadı doğrulanamadı).
- Okunamayan: Khalid, Making Uzbekistan (OAPEN bağlantısı HTML veriyor, indirilemedi); Carrère d'Encausse, Yalçın (okunmadı).

Bulgu: "41 günlük boşluk" aslında kaynakta devlet boşluğu değil: 16 Eylül = karar günü, 14 Ekim = VTsIK kararnamesi (belge), 27 Ekim = sınır komisyonu işini bitirdi, 25 Kasım = tam onay. Hiçbir akademik kaynakta "27 Ekim 1924 = Özbek/Türkmen SSC kuruldu" cümlesi ÇIKMADI (TDV yalnız "27 Ekim'de tamamlandı" der). Atlasın kronoloji_rusya_sscb.js 1924-10-27 maddesi ("Özbek ve Türkmen SSC kuruldu") TDV'nin cümlesinden 'kuruldu'ya genişletilmiş görünüyor.

Öneri (hepsi "gün" kesinliğinde yalnız kaynağın yazdığı gün):
- turkistan-ossc t 1924-09-16: KALSIN (TDV + Şen: iki bağımsız akademik kaynak = "çift teyit" yazılabilir). ic_not'a "16 Eylül karar günüdür, ad kaldırıldı; hukukî uygulama 14 Ekim VTsIK (MSU belgesi), 25 Kasım 1924 tam onay (Şen 2024); 41 günlük aralıkta sovyet-rusya penceresi kullanılır" ekle.
- buhara-halk-cumhuriyeti t 1924-10-27: kaynak YOK (TDV yalnız "Ekim 1924"; atlas kendi ic_not'unda gün teyitsiz diyor). Öner: t `1924-10-14` (VTsIK kararnamesi; birincil belge neşri MSU) VEYA "yalnız ay teyitli" notuyla 1924-10-01'e indir. 14 Ekim kararı ATSSR iç sınırını anlatıyor, Buhara'nın kaldırılmasını doğrudan söylemiyor → bu yüzden zorla taşıma ÖNERMİYORUM; mevcut 10-27 'gün teyitsiz' beyanıyla kalsın, ikinci kaynak borç.
- harezm-halk-cumhuriyeti t 1924-01-01: Şen 2024'e göre cumhuriyet 26 Temmuz 1924'te hâlâ var ve 1924 Eylül kurultayında karar aldı → t 1924-01-01 KAYNAĞA GÖRE ERKEN (ölçülebilir hata). Öner: t'yi en az 1924-09-16 (karar günü, Şen) yap; en güvenli: t 1924-09-16 + ic_not "yalnız yıl teyitli; Şen: 26.07.1924'te dahil, 16.09.1924 karar; fiilî dağılış Ekim-Kasım 1924". Bu değişiklik 1924-01-01 → 1924-09-16 arası Harezm yerleşimlerinin sovyet-rusya penceresini (f 1924-01-01) 09-16'ya kaydırmayı ve 1924-01-01 'son' maddesini (kronoloji_sinir_zincir_1281sonra_1024.js m-017767) taşımayı gerektirir (Değişmez 2).
- Özbek SSC / Türkmen SSC künyesi önermiyorum (yerleşim zinciri sovyet-rusya içinde; yeni künye boya = motor dondurma).

## 4. Lublin 1569

Okunan kaynaklar:
- AGAD (Polonya Devlet Arşivleri), "Unia Lubelska 1569" İngilizce kitapçık PDF'si (agad.gov.pl/MoW/unia2C_eng.pdf, 27 MB, indirilip s.3-4 metni okundu): «Before that, … Crown Sejm … incorporation of lands into the Crown: Podlasie on 5 March, Volhynia (Bratslav and Volhynia voivodeships) on 26 May, and Kiev province on 6 June.» Ayrıca 1 Mart'ta Litvanyalılar Lublin'den gizlice ayrıldı; 27-29 Haziran uzlaşma; «On 1 July 1569 the parties have exchanged acts and swore the related oaths. On 4 July, the king issued documents confirming the Union … 11 August last day of the sejm».
- Encyclopedia of Ukraine, "Lublin Union" (encyclopediaofukraine.com/pages/L/U/LublinUnionof.htm, açıldı): birlik 1 Temmuz 1569'da imzalandı; antlaşmayla Polonya Tacı Podlachia, Volhynia, Podilia, Bratslav ve Kiev bölgelerini aldı (ayrı gün vermiyor).
- Davies, God's Playground: okunmadı. Polonya akademik yayını: AGAD (devlet arşivi kurumsal yayını) tek Polonya kaynağı; ikinci bağımsız akademik kaynak okunmadı.
- Britannica açılamadı (403).

Bulgu: EoU'nun "antlaşmayla" ifadesi ile AGAD'ın "Sejm tek taraflı katmalarını Mart-Haziran'da yaptı, birlik 1 Temmuz" ifadesi çelişmez; farklı olayları anlatır. Not: gün, 1582 öncesi olduğundan kaynağın verdiği gün yazılır (Julyen).

Atlas durumu (ölçüldü): 54 yerleşim penceresi f 1569-07-01 `d:"lehistan"`; 35 pencere t 1569-07-01 `litvanya-buyuk-dukalik`; künye lehistan f 1569-07-01, litvanya-buyuk-dukalik t 1569-07-01, polonya-erken t 1569-07-01. Kronolojide 1569-07-01 haliç: polonya-erken → lehistan (m-011507, 7 madde 1569-07-01). Kiev, Volhynia, Podlasie yerleşimleri Litvanya'dan doğrudan 1 Temmuz'da Lehistan'a geçiyor.

Öneri:
- Künye f/t: DEĞİŞTİRME (lehistan 1569-07-01 birlik günü doğru; litvanya-buyuk-dukalik t 1569-07-01 künyesi ayrı bir modelleme kararı).
- Sınır kayması: Podlasie 1569-03-05, Volhynia+Bratslav 1569-05-26, Kiev 1569-06-06'da Litvanya→Polonya Tacı (d:"polonya-erken", t 1569-07-01 ile hizalı — polonya-erken künyesi 1569-07-01'e kadar uzanıyor, kapsar). Her biri için üç kronoloji maddesi (tur toprak-kazanc, kaynak AGAD) ve ilgili yerleşimlerin s: pencerelerinin bölünmesi gerekir; etkilenen yerleşim sayısı bu turda ölçülmedi. 1 Temmuz maddesi "birlik antlaşması; Lublin'de Lehistan-Litvanya Birliği" olarak kalır, 'toprak kazancı' ibaresi Podlasie/Volhynia/Kiev için kalkar.
- Not: Sejm "birleşme" günleri kralın tek taraflı katma fermanlarıdır; Litvanya bunları 1 Temmuz'da kabul etmiştir. Haritada tek gün seçilecekse hakemli ölçüt: Sejm günleri fiilî toprak değişimi, 1 Temmuz hukukî onay. Kiev vilayetinde fiilî yönetim: Kiev vilayeti bu tarihte Polonya idaresi (AGAD) — ikinci kaynak okunmadı.

## 5. Pskov, Ryazan, Tver, Smolensk, Vyatka

Atlas künyeleri (Node ile ölçüldü):
- pskov f 1348-01-01 t 1510-01-13 · tver f 1246-01-01 t 1485-09-12 · ryazan f 1127-01-01 t 1521-01-01 (f için Cambridge CHR I; t yıl teyitli, gün yok) · smolensk-knezligi f 1054-01-01 t 1404-01-01 (EoU; 1514 künye dışı) · vyatka: KÜNYE YOK (ne id'de ne ad'da; yalnız kronoloji_rusya_knez.js'te 1 geçiş) · Novgorod (bonus) f 1136 t 1478-01-15.
- Künyelerin `kaynak:` alanı Pskov, Tver, Ryazan için «bulunamadı — TDV'de yok, dayanak standart akademik kaynak» yazıyor, yani künyeler HÂLÂ KAYNAKSIZ (t günleri için); çift kaynak yok.

Okunan kaynaklar:
- Nesin, M. A., "К истории присоединения Пскова к Московскому государству", Вестник Удмуртского университета, серия История и филология, 2017, т. 27, вып. 1 (journals.udsu.ru, PDF metni okundu): 6 Ocak 1510 (Epifani) Novgorod'da Pskov heyeti tutuklandı ve vecenin kaldırılması ilan edildi; 27 Ocak 1510'da Pskov'da heyet "gridnitsa"ya toplandı; 300 aile Moskova'ya sürüldü. «13 января»/«24 января» ve zil (колокол) cümleleri bu makalede çıkmadı → atlas t 1510-01-13 bu makaleyle doğrulanmadı; Vikipedi 13 Ocak (zil indirildi) der (ZAYIF).
- Mikhailova (Михайлова) İ. B., "К вопросу о «Смоленском взятии» 1514 г.", Studia Slavica et Balcanica Petropolitana 2011 № 2 (10), (cyberleninka PDF, okundu): Smolensk 30 Temmuz'da (Sigismund'un 30 Temmuz tarihli mektubu «благодаря гнусной измене … открыла свои ворота») teslim oldu; bir kaynağa göre «1 августа 1514 г., когда был присоединен Смоленск»; yarı silik belge tarihi 10, 30 veya 31 Temmuz tartışmalı. Smolensk, atlas künyesinde 1404'te bitmiş (Litvanya ilhakı), 1514 Moskova ilhakı künyeyle ilişkisiz: Moskova penceresi s:'de 1514 olmalı; gün tartışmalı → 1514-07-30 (teslim, Mikhailova + Sigismund mektubu) önerilir, 31 Temmuz/1 Ağustos 'çelişki' ic_not.
- Wikipedia 'Vyatka Land' (açıldı, ZAYIF): 1489 ilhak; Chew 1970 s.30 ve Luppov 1958 s.63-70 atfı; Khlynov kuşatması 16 Ağustos'tan. Atıf kaynaklar okunmadı. Vyatka künyesi için kaynak ZAYIF → künye önerisi "yalnız yıl 1489, gün yok".
- Tver: Britannica/BRE arama özetlerinde 1485 yıl, bir Rusça kaynakta 12 Eylül 1485 (bigenc.ru 401 verdi, açılamadı) → atlas t 1485-09-12 kaynağı DOĞRULANAMADI. Britannica 'Ryazan' 403.
- Ryazan: Britannica Vasily III 403, arama özeti 1517 (Britannica bio) vs 1521 (Britannica Ryazan); okunmadı.

Künye aşımı kararı:
- pskov t 1510-01-13: gün tek zayıf kaynak (Vikipedi). Nesin 2017'ye göre eylem günleri 6 Ocak ve 27 Ocak 1510. Öneri: t'yi tut ama `ic_not`ta "gün zayıf; Nesin 2017: 6 Oca. (vece kaldırma ilanı) ve 27 Oca. (Pskov'da)"; kesin gün için ikinci kaynak borç. Yıl 1510 sağlam (Nesin).
- tver t 1485-09-12: tek Rusça kaynak özeti; gün okunmadı → "gün yalnız arama özetinde" notu.
- ryazan t 1521-01-01: yıl teyitli (Britannica özet 1521; 1517 çelişkisi), mevcut "yıl düzeyi" doğru; künye zaten gün iddia etmiyor.
- smolensk-knezligi t 1404: künyenin kendisi Litvanya ilhakını anlatıyor; Moskova 1514 künyeye girmez, atlas yerleşim zincirinde Smolensk 1404-1514 `litvanya-buyuk-dukalik`, sonra `moskova` olmalı (kontrol edilmedi — ölçülmedi).
- vyatka: künye yok. Öneri: künye gerekirse `vyatka-yeri` (id önerisi), f 1402 (Vasily I'in Suzdal prenslerinden alması, Vikipedi/okunmadı) belirsiz → 'kaynakla bulunamadı'; künye AÇMA, Vyatka bölgesi yerleşimleri 1489'a dek `moskova` ya da `__BOSLUK__`+beyan; kaynak merdiveni (Chew 1970, Luppov 1958) okunmadan künye önerilmez.

## Özet (10 satır)

1. Rusya Federasyonu künyesi ZATEN var (f 1991-12-26, harita:sovyet-rusya); yeni künye gerekmez, sadece BOYA-ISTEKLERI satırı (renk renk_olc ile seçilecek, koşu bitene kadar harita:sovyet-rusya kalır).
2. f 1991-12-26 kalsın (SSCB t ile gün gün bitişik); RF adı 25.12.1991 yasası (Закон 2094-I, rulaws.ru, okundu) ic_not'a yazılsın; tur "devlet"→"federasyon" önerisi; BM devralma kaynağı okunmadı.
3. Yerleşim zinciri sağlam: sovyet-rusya 635 pencere, 301'i 1991-12-26'da bitiyor ve 301/301'i rusya-federasyonu'na (t 2000-12-31) bağlanıyor.
4. Künye zinciri kesintisiz (moskova→rusya→geçici→sovyet→RF); tek boşluk vladimir-suzdal t 1281 ↔ moskova f 1283 (2 yıl), ayrı polityler.
5. 1721: ayrı künye GEREKMEZ (unvan değişimi; 22 Ekim/2 Kasım 1721 pravoslavie.ru+gw2ru okundu, hakemli teyit okunmadı); madde zaten var.
6. Türkistan 1924: 41 günlük boşluk kaynakta devlet boşluğu değil: 16 Eylül karar (Şen 2024 + TDV, çift teyit), 14 Ekim VTsIK kararnamesi (MSU), 27 Ekim komisyon işi bitirdi (TDV), 25 Kasım tam onay (Şen); "27 Ekim kuruldu" akademik kaynakta ÇIKMADI.
7. Harezm t 1924-01-01 kaynağa göre ERKEN (Şen: 26.07.1924'te hâlâ var); öneri t ≥ 1924-09-16 (Değişmez 2: taşınan 'son' maddesi m-017767).
8. Lublin: AGAD (okundu): Podlasie 5 Mart, Volhynia+Bratslav 26 Mayıs, Kiev 6 Haziran Sejm katmaları; birlik 1 Temmuz, kral onayı 4 Temmuz. Atlas hepsini 1 Temmuz'a koyuyor (54 pencere lehistan, 35 pencere litvanya t 1569-07-01) → öneri üç ayrı sınır günü + 3 madde.
9. Pskov/Tver/Ryazan künyeleri kaynaksız ("bulunamadı"); Pskov 13 Ocak 1510 gününü Nesin 2017 doğrulamıyor (6/27 Ocak verir); Smolensk 1514: 30 Temmuz teslim, 1 Ağustos 'ilhak' (Mikhailova 2011); Vyatka künyesi YOK, 1489 yalnız Vikipedi.
10. Okunamayan: prlib.ru (tarayıcı denetimi), ru.wikisource 142-N (404), Britannica (403), bigenc.ru (401), OAPEN/Khalid (HTML), Davies, Carrère d'Encausse, Cambridge CHR.
