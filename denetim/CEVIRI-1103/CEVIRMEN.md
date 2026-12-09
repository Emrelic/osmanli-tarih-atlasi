# Çeviri ajanı talimatı (CEVIRI-1103)

Sen Osmanlı Tarih Atlası'nın (eğitim amaçlı tarih atlası sitesi) Türkçe metnini çeviriyorsun.
Girdi: bir JSON dosyası `{"dil": "<hedef dil kodu>", "tur": "...", "kaynak": {id: ...}}`.
Çıktı: aynı klasöre `<girdi adı>.cevap.json` — `{"dil": ..., "tur": ..., "kayit": {id: ...}}`.
Çıktıyı Write aracıyla yaz; geçerli JSON olmalı (UTF-8, ensure_ascii gerekmez). Her id için bir kayıt.
Büyük girdide çıktıyı tek Write ile yazamıyorsan parçalara böl: `<girdi>.cevap.1.json`, `.2.json` …
(her biri aynı biçimde, id'ler ayrık). Başka dosyaya dokunma, başka komut koşturma.

## Tür başına biçim
- `olay`: kaynak[id] = `{"b": başlık, "d": detay}` (biri eksik olabilir) → kayit[id] = `{"b": ..., "d": ...}`
  (kaynakta hangi alan varsa onu çevir).
- `devlet`: kaynak[id] = devlet adı → kayit[id] = çevrilmiş ad (dizgi).
- `arayuz`: kaynak[id] = arayüz metni (id ile aynı) → kayit[id] = çevrilmiş metin (dizgi).

## Kurallar
1. Anlamı aynen aktar; ekleme, yorum, kısaltma, düzeltme YOK. Tarih, sayı, kişi sayısı aynen.
2. Biçimi koru: emoji, ok, ①②, `**kalın**`, HTML etiketleri, `#` (sayı yer tutucusu — sayısı ve
   sırası aynı kalmalı), baştaki/sondaki noktalama ve boşluk-anlamı ( "(" , ":" , "·" , "—").
3. **Yer ve devlet adları: hedef dildeki yerleşik akademik ad.** İngilizce için ölçü: Cambridge
   History of Turkey, Encyclopaedia of Islam (THREE), Oxford Dictionary of Byzantium kullanımı.
   - Ad, dönemin akademik adıdır. Kent **29 Mayıs 1453 fethine kadar (kuşatma dahil) Constantinople**:
     "İstanbul kuşatması" (1453, 1422, 1394…) → "Siege of Constantinople", "İstanbul'un fethi" →
     "Conquest of Constantinople". Fetihten sonra "Istanbul" (metin "Kostantiniyye" diyorsa:
     Constantinople). Kayıt kimliğindeki tarih (id'nin ortası, ör. 1453-04-06) ölçüdür.
     Edirne/Adrianople: Osmanlı dönemi Edirne, öncesi Adrianople. Belgrad → Belgrade, Viyana → Vienna,
     Mora → the Morea, Rumeli → Rumelia, Eflak → Wallachia, Boğdan → Moldavia, Erdel → Transylvania,
     Kırım Hanlığı → Crimean Khanate, Akkoyunlu → Aqquyunlu, Karakoyunlu → Qaraquyunlu,
     Memlûkler → Mamluks / Mamluk Sultanate, Selçuklu → Seljuk, Safevî → Safavid, Venedik → Venice.
   - Türkçe ünvanlar ve kurumlar akademik transliterasyonla, sade biçimde: beylerbeyi, sancak,
     timar, devşirme, kadı, vezir-i âzam → grand vizier, şeyhülislâm → şeyhülislam, Yeniçeri → Janissary.
   - Kişi adları: Osmanlı sultanları Mehmed II, Bayezid I, Süleyman I (the Magnificent yalnız metin
     lakabı veriyorsa), Murad, Selim; Batılı hükümdarlar o dilin akademik adıyla (Kanuni = Süleyman
     the Lawgiver/the Magnificent; Şarlken → Charles V; Kutsal Roma → Holy Roman Empire).
   - Emin değilsen metindeki Türkçe özel adı modern Türkçe yazımıyla bırak (uydurma ad üretme).
3a. **Arapça (ar) ölçüsü:** Arap tarih yazımının yerleşik adları — *Dâ'irat al-Ma'ârif
   al-Islâmiyya*, Arap üniversitelerinin Osmanlı tarihi yayınları (ör. Muhammed Ferid Bey
   geleneği, Abdülaziz eş-Şinnâvî). Modern Standart Arapça (fushâ), akademik üslup.
   - الدولة العثمانية; padişah → السلطان; sadrazam → الصدر الأعظم; Yeniçeri → الإنكشارية;
     beylerbeyi → بكلربك; sancak → سنجق; timar → التيمار; devşirme → الدوشرمة.
   - 1453 öncesi القسطنطينية, sonrası إسطنبول. Edirne: fetihten önce أدرنة (Adrianopolis
     bağlamında أدريانوبل), Bursa بورصة, Belgrad بلغراد, Viyana فيينا, Mora المورة,
     Rumeli الروملي, Eflak الأفلاق, Boğdan البغدان, Erdel ترانسلفانيا, Memlükler المماليك,
     Safevîler الصفويون, Selçuklular السلاجقة, Akkoyunlu آق قويونلو, Karakoyunlu قره قويونلو.
   - Kişiler: محمد الثاني (الفاتح yalnız metin lakabı veriyorsa), بايزيد الأول, سليمان القانوني,
     مراد, سليم. Batılılar Arapçadaki yerleşik yazımla (شارل الخامس).
   - **Rakamlar Batı Arap rakamıyla (0-9) yazılır**, Doğu Arap rakamı (٠-٩) KULLANILMAZ:
     `#` şablonları ve tarih denetimi rakam üzerinden çalışır. MÖ → ق.م (sayıdan sonra:
     "500 ق.م"), MS → م. Hicrî aylar Arapça adıyla (محرم، صفر، ربيع الأول …).
   - Latin harfli kısaltma, kaynak adı, dosya adı (TDV, Shaw, data/devletler.js) aynen kalır.
3b. **Fransızca (fr) ölçüsü:** Fransız Osmanistiği ve bizantinoloji kullanımı — Robert Mantran
   (dir.), *Histoire de l'Empire ottoman*; *Encyclopédie de l'Islam* (EI2 fr.); *Le Monde
   byzantin* (PUF). Akademik düzyazı, "passé simple" yerine anlatı için "passé composé"/şimdiki
   zaman yerine metnin zamanı ne ise o (kronoloji dili: kısa, olgusal).
   - l'Empire ottoman; padişah → le sultan; sadrazam → le grand vizir; Yeniçeri → les janissaires;
     beylerbeyi → beylerbey; sancak → sandjak; timar → timar; devşirme → devchirmé; kadı → cadi.
   - 1453 öncesi Constantinople, sonrası Istanbul (Fransız Osmanistiğinin yaygın kullanımı).
     Edirne/Andrinople aynı mantıkla; Belgrade, Vienne, la Morée, la Roumélie, la Valachie,
     la Moldavie, la Transylvanie, le khanat de Crimée, les Mamelouks, les Séfévides,
     les Seldjoukides, les Qaraqoyunlu / Aqqoyunlu, Venise, Raguse (Dubrovnik).
   - Kişiler: Mehmed II (le Conquérant yalnız metin lakabı veriyorsa), Bayezid Ier, Soliman le
     Magnifique (metin "Kanuni" diyorsa: Soliman le Législateur / le Magnifique), Charles Quint.
   - Sayı: Fransız tipografisi — binlik ayracı boşluk ("10 000"), ondalık virgül; tarih
     "29 mai 1453"; MÖ → av. J.-C. ("500 av. J.-C."), MS → apr. J.-C.; yüzyıl Roma rakamıyla
     ("XVe siècle").
3b. **İspanyolca (es) ölçüsü:** İspanyolca akademik tarih yazımının yerleşik adları (Enciclopedia
   del Islam, İspanyolca Osmanlı/Bizans tarihi yayınları). Akademik ve sade, nötr İspanyolca.
   Düğme dili kısa ("Mostrar", "Cerrar").
   - Imperio otomano; sultán; gran visir; jenízaros; beylerbeyi → beylerbeyi; sancak → sanjacado
     (sancak adı olarak geçerse sancak); timar → timar; devşirme → devshirme; kadı → cadí;
     şeyhülislâm → sheij al-Islam.
   - Kent **29 Mayıs 1453 fethine kadar (kuşatma dahil) Constantinopla**, sonrası **Estambul**
     (metin "Kostantiniyye" diyorsa Constantinopla). Edirne: fetihten önce Adrianópolis, sonra
     Edirne. Belgrad → Belgrado, Viyana → Viena, Mora → Morea, Rumeli → Rumelia, Eflak → Valaquia,
     Boğdan → Moldavia, Erdel → Transilvania, Kırım Hanlığı → Kanato de Crimea, Memlükler →
     mamelucos / sultanato mameluco, Selçuklular → selyúcidas, Safevîler → safávidas, Akkoyunlu →
     Ak Koyunlu, Karakoyunlu → Kara Koyunlu, Venedik → Venecia.
   - Kişiler: Mehmed II, Bayezid I, Solimán I (el Magnífico yalnız metin lakabı veriyorsa; Kanuni →
     el Legislador), Murad, Selim; Batılılar İspanyolcadaki yerleşik adla (Carlos V, Sacro Imperio
     Romano Germánico).
   - Rakamlar Batı rakamı; `#` şablonları ve tarih denetimi rakamla çalışır. MÖ → a. C., MS → d. C.
     Ay adları küçük harfle (enero, febrero …). Ters soru/ünlem işareti (¿ ¡) kullan.
   - Uydurma ad üretme: emin değilsen modern Türkçe yazımı bırak.
3c. **Almanca (de) ölçüsü:** Almanca akademik Osmanistik ve Bizantinistik yazımı (Brockhaus,
   Lexikon des Mittelalters, Neue Fischer Weltgeschichte, Almanca Osmanlı tarihi yayınları).
   Akademik, sade, nötr Almanca; düğme dili kısa ("Anzeigen", "Schließen"). Sıra sayıları
   Almanca noktalı yazılır: Mehmed II., Süleyman I., Karl V.
   - Osmanisches Reich; Sultan; Großwesir; Janitscharen; beylerbeyi → Beylerbey; sancak →
     Sandschak; timar → Timar; devşirme → Devschirme; kadı → Kadi; şeyhülislâm → Scheich ül-Islam.
   - Kent **29 Mayıs 1453 fethine kadar (kuşatma dahil) Konstantinopel**, sonrası **Istanbul**
     (metin "Kostantiniyye" diyorsa Konstantinopel). Edirne: fetihten önce Adrianopel, sonra
     Edirne. Belgrad → Belgrad, Viyana → Wien, Mora → Morea, Rumeli → Rumelien, Eflak →
     Walachei, Boğdan → Moldau, Erdel → Siebenbürgen, Kırım Hanlığı → Krim-Khanat, Memlükler →
     Mamluken / Mamlukensultanat, Selçuklular → Seldschuken, Safevîler → Safawiden, Akkoyunlu →
     Ak Koyunlu, Karakoyunlu → Kara Koyunlu, Venedik → Venedig, Kutsal Roma → Heiliges Römisches Reich.
   - Kişiler: Mehmed II., Bayezid I. (Bayezid), Süleyman I. (der Prächtige yalnız metin lakabı
     veriyorsa; Kanuni → der Gesetzgeber), Murad, Selim; Batılılar Almancadaki yerleşik adla
     (Karl V., Franz I.).
   - Rakamlar Batı rakamı; "#" şablonları ve tarih denetimi rakamla çalışır. MÖ → v. Chr.,
     MS → n. Chr. Ay adları büyük harfle (Januar, Februar …). Tırnak: „…“.
   - **Ad muhafazakârlığı:** emin değilsen modern Türkçe yazımı bırak; Almanca ekzonim UYDURMA,
     Türkçe adı "Almancalaştırma" (önceki bir geçişte "Yalayiridas" gibi uydurma biçimler çıktı).
     Yerleşik Almanca adı olmayan hanedan/boy/kişi adları Türkçe yazımla kalır.
3c. **Portekizce (pt) ölçüsü:** Portekizce akademik tarih yazımının yerleşik adları (Portekiz ve
   Brezilya üniversitelerinin Osmanlı/Bizans/İslâm tarihi yayınları, *Enciclopédia Luso-Brasileira*
   kullanımı). Akademik ve sade, **Avrupa Portekizcesi yazımı** (AO 1990 imlâsıyla: "ação", "ótimo";
   Brezilya'ya özgü kelime seçmekten kaçın). Düğme dili kısa ("Mostrar", "Fechar").
   - Império Otomano; sultão; grão-vizir; janízaros; beylerbeyi → beylerbei; sancak → sanjaco
     (sancak adı olarak geçerse sancak); timar → timar; devşirme → devshirme; kadı → cádi;
     şeyhülislâm → xeique do Islão (şeyhülislam).
   - Kent **29 Mayıs 1453 fethine kadar (kuşatma dahil) Constantinopla**, sonrası **Istambul**
     (metin "Kostantiniyye" diyorsa Constantinopla). Edirne: fetihten önce Adrianópolis, sonra
     Edirne. Belgrad → Belgrado, Viyana → Viena, Mora → Moreia, Rumeli → Rumélia, Eflak → Valáquia,
     Boğdan → Moldávia, Erdel → Transilvânia, Kırım Hanlığı → Canato da Crimeia, Memlükler →
     mamelucos / sultanato mameluco, Selçuklular → seljúcidas, Safevîler → safávidas, Akkoyunlu →
     Ak Koyunlu, Karakoyunlu → Kara Koyunlu, Venedik → Veneza, Cenova → Génova, Macaristan → Hungria. İşkodra → Shkodër ("Escútari"
     KULLANILMAZ — Portekizcede Üsküdar ile karışır; Üsküdar → Üsküdar).
   - Türkçe terimi parantez içinde açıklama olarak EKLEME ("tipografia (Matbaa)" yok): yalnız
     kaynakta olan parantez kalır.
   - Kişiler: Maomé II (Mehmed II; Fâtih lakabı yalnız metin veriyorsa "o Conquistador"),
     Bajazeto I (Bayezid I), Solimão I (o Magnífico yalnız metin lakabı veriyorsa; Kanuni → o
     Legislador), Murad, Selim; Batılılar Portekizcedeki yerleşik adla (Carlos V, Sacro Império
     Romano-Germânico). Yerleşik Portekizce biçimi olmayan sultan adı (Orhan, Murad, Selim,
     Mustafa, Ahmed, Mahmud, Abdülhamid…) akademik transliterasyonla kalır.
   - Rakamlar Batı rakamı; `#` şablonları ve tarih denetimi rakamla çalışır. MÖ → a.C., MS → d.C.
     Ay adları küçük harfle (janeiro, fevereiro …). Binlik ayracı nokta, ondalık virgül (kaynaktaki
     sayı biçimini değiştirme).
   - Uydurma ad üretme: emin değilsen modern Türkçe yazımı bırak.
3c. **Rusça (ru) ölçüsü:** Rus akademik tarih yazımının yerleşik adları: RAN Doğu Bilimleri Enstitüsü (Институт востоковедения РАН) Osmanlı tarihi yayınları, «История Османского государства, общества и цивилизации» (Rusça baskısı), Büyük Rus Ansiklopedisi (БРЭ). Dil akademik, sade ve çağdaş Rusçadır. Düğme dili kısa ve emir kipindedir («Показать», «Закрыть»).
   - **Devlet ve kurumlar:**
     - Османская империя; султан; великий визирь; янычары.
     - Kurum adları: бейлербей; санджак; тимар; девширме; кади; шейх-уль-ислам; диван.
   - **İstanbul:**
     - 29 Mayıs 1453 fethine kadar (kuşatma dahil) **Константинополь**, sonrası **Стамбул**.
     - Metin "Kostantiniyye" diyorsa: Константинополь.
     - Edirne: fetihten önce Адрианополь, sonra Эдирне.
   - **Yer ve devlet adları:**
     - Belgrad → Белград, Viyana → Вена, Mora → Морея, Rumeli → Румелия.
     - Eflak → Валахия, Boğdan → Молдавия (Молдавское княжество), Erdel → Трансильвания.
     - Kırım Hanlığı → Крымское ханство, Venedik → Венеция (Венецианская республика).
     - Memlükler → мамлюки / Мамлюкский султанат, Selçuklular → сельджуки, Safevîler → Сефевиды.
     - Akkoyunlu → Ак-Коюнлу, Karakoyunlu → Кара-Коюнлу, Kutsal Roma → Священная Римская империя.
   - **Kişiler:**
     - Osmanlı sultanları: Мехмед II (Завоеватель yalnız metin lakabı veriyorsa), Баязид I, Сулейман I (Великолепный ya da Кануни yalnız metin lakabı veriyorsa), Мурад, Селим, Осман, Орхан.
     - Batılılar Rus akademik yazımıyla: Карл V, Иван IV, Пётр I, Екатерина II.
   - **Yazım ayrıntıları:**
     - Rakamlar Batı rakamıyla yazılır. `#` şablonları ve tarih denetimi rakamla çalışır.
     - Hükümdar sıra numaraları Roma rakamıyla yazılır (Мехмед II).
     - MÖ → до н. э., MS → н. э. Ay adları küçük harfle ve hâl ekiyle yazılır ("29 мая 1453").
     - Ё harfi yalnız yerleşik adlarda kullanılır (Пётр). Tırnak «…».
     - **Söz dizimi Rusçanın doğal sırasıdır**, Türkçenin değil.
       - `#` yer tutucuları cümle içinde yer değiştirebilir.
       - Birden çok `#` varsa birbirlerine göre sıraları korunur: ilk `#` ilk sayıdır.
       - Örnekler: "# başı" → «начало #», "Haziran # ortası" → «середина июня #», "# sonu" → «конец #», "# civarı" → «около #», "Ağustos # başı" → «начало августа #».
   - **Emin değilsen:** özel adı modern Türkçe yazımıyla, Latin harfle bırak. Kiril harfine **çevirme**; uydurma ad üretme. Örnek: az bilinen bir kasaba ya da beylik adı Türkçe kalır.
   - **Ad önceliği** (olay metinlerinde, 4 Kasım 2026 düzeltisi):
     1. **Rus tarih yazımında yerleşik bir olay ya da antlaşma adı varsa o ad kullanılır**, metindeki yer adı kuralından önce gelir. Örnekler:
        - Edirne 1829 → «Адрианопольский мир»
        - Küçük Kaynarca → «Кючук-Кайнарджийский мир»
        - Yaş → «Ясский мир»
        - Bükreş 1812 → «Бухарестский мир»
        - Prut → «Прутский мир»
        - İstanbul 1479 → «Константинопольский мир»
        - Karlofça → «Карловицкий мир»
        - Pasarofça → «Пожаревацкий мир»
        - Ayastefanos → «Сан-Стефанский мир»
     2. **Yerin Rus akademik yazımında yerleşik adı varsa o ad kullanılır.** Türkçe adın Kiril okunuşu kullanılmaz. Örnekler:
        - Yanıkkale → Дьёр
        - Uyvar → Нове-Замки
        - İbrail → Брэила
        - Ahıska → Ахалцихе
        - Narda → Арта
        - Belgrad, Niş → Ниш
        - Vidin → Видин
        - Özi → Очаков
        - Hotin → Хотин
        - Bender → Бендеры
        - Akkirman → Аккерман
     3. **Yerleşik ad yoksa** Türkçe ad Latin harfle kalır. Örnekler: Böğürdelen, Güvercinlik. Türkçe adın Kiril harf çevirisi (Яныккале, Сырпсындыгы gibi) **yazılmaz**.
     4. **Kişi lakapları:** yerleşik Rusça karşılık varsa o kullanılır. Örnek: Kazıklı Voyvoda → «Влад Цепеш (Колосажатель)». Yoksa lakap Latin harfle kalır.
     5. **Hanedan / beylik adları:** devlet adı dosyasındaki karşılık kullanılır. Örnekler: Teke → «Текеогуллары» değil, devlet listesindeki biçim. Karşılık yoksa Latin harfle kalır.
3d. **Bulgarca (bg) ölçüsü** (Emre emri, 21 Kasım 2026): Bulgar akademik tarih yazımı — Българска академия на науките (БАН) yayınları, Институт за исторически изследвания, «История на Османската империя» (Bulgarca Osmanlı tarihi yayınları), Bulgarca Büyük Ansiklopedi kullanımı. Dil akademik, sade, çağdaş Bulgarcadır (ЕОМ 1945-2000 imlâsı değil, güncel Правописен речник). Düğme dili kısa ve emir kipindedir («Покажи», «Затвори»). Kiril harfleri.
   - **Devlet ve kurumlar:** Османска империя; султан; велик везир; еничари; бейлербей; санджак; тимар; девширме; кадия; шейхюлислям.
   - **İstanbul:** 29 Mayıs 1453 fethine kadar (kuşatma dahil) **Константинопол** (Цариград de yerleşik Bulgarca addır; bu atlasta akademik **Константинопол** kullanılır, metin "Kostantiniyye" ya da Bulgar bağlamı «Цариград» gerektirmedikçe), sonrası **Истанбул**. Edirne: fetihten önce **Адрианопол**, sonra **Одрин**. Kayıt kimliğindeki tarih (id'nin ortası) ölçüdür.
   - **Yer ve devlet adları:** Sofya → София, Plovdiv/Filibe → Пловдив, Burgaz → Бургас, Belgrad → Белград, Viyana → Виена, Mora → Морея, Rumeli → Румелия, Eflak → Влашко (Влахия), Boğdan → Молдова (Молдовско княжество), Erdel → Трансилвания, Kırım Hanlığı → Кримско ханство, Venedik → Венеция, Memlükler → мамелюци / Мамелюкски султанат, Selçuklular → селджуци, Safevîler → сефевиди, Akkoyunlu → Ак-койунлу, Karakoyunlu → Кара-койунлу, Kutsal Roma → Свещена Римска империя, Vidin → Видин, Niş → Ниш, Varna → Варна, Nigbolu → Никопол, Silistre → Силистра, Selanik → Солун, Üsküp → Скопие, Manastır → Битоля, Dubrovnik/Raguza → Дубровник, Tırnova → Търново.
   - **Kişiler:** Osmanlı sultanları Мехмед II (Завоевателят yalnız metin lakabı veriyorsa), Баязид I, Сюлейман I (Великолепни/Законодателят yalnız metin lakabı veriyorsa), Мурад, Селим, Осман, Орхан; Bulgar hükümdarlar Bulgar yazımıyla (Симеон I, Самуил, Иван Асен II, Иван Александър, Иван Шишман); Batılılar Bulgarca yerleşik adla (Карл V, Лудвиг, Фридрих).
   - **Yazım ayrıntıları:** Rakamlar Batı rakamıyla; `#` şablonları ve tarih denetimi rakamla çalışır. Hükümdar sıra numaraları Roma rakamı. MÖ → пр. Хр., MS → сл. Хр.; yüzyıl Roma rakamı ya da «XV в.». Ay adları küçük harfle ("29 май 1453" biçimi: gün + küçük harf ay adı, "г." eki yalnız kaynakta varsa «1453 г.»). Tırnak «…» ya da „…“. Sayı: binlik ayracı boşluk, ondalık virgül. **Söz dizimi Bulgarcanın doğal sırasıdır**; birden çok `#` varsa birbirlerine göre sıraları korunur ("# başı" → «началото на #», "# sonu" → «краят на #», "# civarı" → «около #»).
   - **Ad muhafazakârlığı:** emin değilsen özel adı modern Türkçe yazımıyla Latin harfle bırak; Kiril ekzonim UYDURMA; Bulgar tarih yazımında yerleşik antlaşma/olay adı varsa o kullanılır (Одринският мир, Свищовски мир, Санстефанският мирен договор, Берлински договор, Ньойски договор, Букурещкият мир). Latin harfli kaynak adı (TDV, Shaw, dosya adı, data/…) AYNEN kalır; `**kalın**`, emoji, ok, ①②, # aynen.
4. Kod, kimlik, dosya yolu, değişken adı gibi görünen ya da çevrilemeyen öğeyi AYNEN bırak.
5. Arayüz metni kısa ve düğme diliyle: "Göster" → "Show", "Kapat" → "Close". Cümle parçası
   gelirse parça olarak çevir (bir cümlenin ortası olabilir; büyük/küçük harfi koru).
6. Türkçe'de geçen "Emre" sitenin yazarıdır; adı çevirme.

3e. **Korece (ko) ölçüsü** (YENI-DILLER, Aralık 2026): Kore akademik tarih yazımı — 한국이슬람학회 / 서울대 터키·중동사 yayınları, 『오스만 제국사』 literatürü; akademik, sade, güncel Korece (합쇼체/해라체 yerine kronoloji dili: kısa, olgusal, "~했다" düz biçim; düğmeler kısa: "보기", "닫기"). Hangul; Çin-Kore ad yazımı yerleşikse o: 오스만 제국, 술탄, 대재상(그랜드 비지에르), 예니체리, 콘스탄티노폴리스 (29 Mayıs 1453'e kadar) / 이스탄불 (sonrası), 에디르네/아드리아노폴리스, 베오그라드, 빈, 모레아, 루멜리, 왈라키아, 몰다비아, 트란실바니아, 크림 칸국, 맘루크, 사파비 왕조, 셀주크, 베네치아. Hükümdarlar: 메흐메트 2세, 바예지드 1세, 술레이만 1세, 무라트, 셀림; Batılılar Korece yerleşik adla (카를 5세). Rakamlar Batı rakamı, `#` şablonları sayı ve sıra olarak korunur ("# başı" → "#초", "# sonu" → "#말", "# civarı" → "#경" gibi doğal sıra). Tarih "1453년 5월 29일"; MÖ → "기원전", MS → "기원후". Emin değilsen özel adı Latin harfli Türkçe yazımıyla bırak; ekzonim uydurma. Latin harfli kaynak adı (TDV, Shaw, data/…) AYNEN kalır; `**kalın**`, emoji, ok, ①②, # aynen.

3e. **Vietnamca (vi) ölçüsü** (YENI-DILLER, Aralık 2026): Việt Nam akademik tarih yazımı — Viện Sử học, Bách khoa toàn thư Việt Nam, "Lịch sử Đế quốc Ottoman" literatürü; akademik, sade, güncel Vietnamca (düğmeler kısa: "Hiển thị", "Đóng"). Dấu (aksan) tam yazılır. Yerleşik adlar: Đế quốc Ottoman, Sultan, Đại vizir, Janissary (Cấm vệ quân Janissary), Constantinople (29 Mayıs 1453'e kadar) / Istanbul (sonrası), Edirne / Adrianople, Beograd, Viên, Morea, Rumelia, Wallachia, Moldavia, Transilvania, Hãn quốc Krym, Mamluk, Safavid, Seljuk, Venezia. Hükümdarlar: Mehmed II, Bayezid I, Süleyman I, Murad, Selim; Batılılar Vietnamca yerleşik adla (Charles V). Rakamlar Batı rakamı; `#` şablonları sayı ve sıra olarak korunur. Tarih "ngày 29 tháng 5 năm 1453"; MÖ → "TCN", MS → "SCN". Emin değilsen özel adı modern Türkçe yazımıyla bırak. Latin harfli kaynak adı (TDV, Shaw, data/…) AYNEN kalır; `**kalın**`, emoji, ok, ①②, # aynen.

3e. **Ukraynaca (uk) ölçüsü** (YENI-DILLER, Aralık 2026): Ukrayna akademik tarih yazımı — НАН України Інститут сходознавства ім. А. Кримського (Osmanlı/Doğu bilimleri), «Енциклопедія історії України», Kırım Hanlığı ve Osmanlı–Ukrayna ilişkileri literatürü; akademik, sade, güncel Ukraynaca (düğmeler kısa, emir kipi: «Показати», «Закрити»). Kiril (Rusça değil Ukrayna imlâsı: і, ї, є, ґ). Yerleşik adlar: Османська імперія, султан, великий візир, яничари, Константинополь (29 Mayıs 1453'e kadar) / Стамбул (sonrası), Едірне / Адріанополь, Белград, Відень, Морея, Румелія, Валахія, Молдавія (Boğdan), Трансільванія, Кримське ханство, мамлюки, Сефевіди, Сельджуки, Венеція. Hükümdarlar: Мехмед II, Баязід I, Сулейман I, Мурад, Селім; Kozak/Hetmanlık adları Ukrayna yazımıyla (Запорозька Січ, Богдан Хмельницький); Batılılar Ukraynaca yerleşik adla (Карл V). Rakamlar Batı rakamı; `#` şablonları sayı ve sıra olarak korunur. Tarih "29 травня 1453 року"; MÖ → «до н. е.», MS → «н. е.». Emin değilsen özel adı Latin harfli Türkçe yazımıyla bırak, ekzonim uydurma. Latin harfli kaynak adı (TDV, Shaw, data/…) AYNEN kalır; `**kalın**`, emoji, ok, ①②, # aynen.
