# KİŞİ KART KUYRUĞU (komutan · hanedan · ikinci kişi) — 23 Aralık 2026

Yalnız kuyruk; **kart yazılmadı, kaynak okunmadı** (modelsiz betik; adaylar el yazması ad listesi + kronoloji/dizin taraması).
Ölçüm: Mac, bu worktree (origin/main tabanı). Taranan: 10613 kronoloji maddesi (data/olaylar*.js, kronoloji*.js, kaynakli*.js), 238 mevcut ek okuma kartı başlığı, 893 kişi dizin kaydı.
Adaylar: ad kalıbı kronoloji `b:` (başlık) ve `d:` (ilk 400 harf) ile `kisiler:` alanında aranır; **`b` = adın madde başlığında geçtiği sayı, `n` = toplam eşleşme**. Eşleşme kabadır (ad çakışması, ör. Lee/Pitt/Han): kart yazılırken bağ maddesi okunup doğrulanır.
Bağ biçimi: `kimlik|gün|madde başlığı` (önem sırasıyla en çok 4). Gün `YYYY-MM-DD` değilse madde yıl/ay hassasiyetlidir: karta o gün aynen yazılmaz.
Kart türü: ek okuma `tur:"kimdir"` (mevcut). Hanedan kartı da `kimdir` (ya da `kavram`) olarak açılır; tür kararı yazım oturumunda. Kart başına TEK CİDDİ AKADEMİK KAYNAK (CLAUDE.md 22.12): Osmanlı/İslâm → TDV/İSAM; Avrupa → Treccani, HLS, ODNB/DBF/NDB-ADB, Cambridge hakemli; Çin/Japon → Cambridge History / hakemli; Iranica 403 verirse engel aşılmaz, kart "kaynak okunamadı"ya yazılır. Vikipedi/forum/blog/YZ kaynak olamaz.
Öncelik 1 = dünya tarihinde belirleyici ve kronolojide madde başlığında geçen · 2 = önemli, bağ var · 3 = ikincil / tek bağ. `kart` = başlığında ad geçen mevcut ek okuma kartı sayısı (kaba; >0 ise önce o kart okunur, mükerrer açılmaz).

## 1. HANEDANLAR (ek okuma: hanedan kartı)

Aday 99 · öncelik 1/2/3 = 28/33/38

| # | Aday | Ö | b | n | kart | Bağlanacak maddeler (kimlik\|gün\|başlık) |
|---|---|---|---|---|---|---|
| 1 | Memlükler | 1 | 87 | 267 | 1 | m-007353\|1260-09-03\|Aynicâlût Savaşı — Moğol ilerleyişi Memlükler ka; m-007454\|1266-08-24\|Mari Bozgunu — Memlük akını Kilikya'yı yakıp yık; m-007453\|1266-08-24\|Mari Savaşı: Memlükler Ermenileri yendi, Sis'i y; m-007768\|1291-05-18\|Akkâ'nın Memlüklere düşüşü — Haçlıların Suriye k |
| 2 | Habsburg Hanedanı | 1 | 82 | 278 | 0 | m-038505\|1273-09-29\|Rudolf von Habsburg Frankfurt'ta Alman kralı seç; m-007683\|1282-12-27\|Augsburg'da Rudolf oğullarını Avusturya ve Steie; m-010035\|1477-08-19\|Burgonyalı Marie, Habsburg Maximilian ile evlend; m-010125\|1482-03-27\|Burgonya Düşesi Maria'nın ölümü: Burgonya Hollan |
| 3 | Safeviler | 1 | 64 | 223 | 1 | m-010051\|1478-06-01\|Türkmen minyatür mektebi — Safevî sanatının kayn; m-010361\|1501-01-01\|Şah İsmâil Tebriz'e girdi — Safevî Devleti kurul; m-010368\|1501-07-01\|Şah İsmail Tebriz'de tahta çıktı — Safevî Devlet; m-010367\|1501-07-01\|Şah İsmail'in Tebriz'i alması: Safevî Devleti'ni |
| 4 | Qing (Mançu) | 1 | 45 | 115 | 0 | m-012357\|1636-05-15\|Hong Taiji hanedan adını \"Qing\" ilan etti; m-012453\|1644-06-06\|Qing orduları Pekin'i aldı, Dorgon nâip oldu; m-016824\|1912-02-12\|Puyi tahttan feragat etti — Qing hanedanı sona e; m-008801\|1382-01-16\|Qujing, Zhongqing (Kunming), Chengjiang ve Wudin |
| 5 | Ming | 1 | 25 | 65 | 0 | m-008645\|1368-09-14\|Ming orduları Pekin'i aldı, Yuan sarayı kuzeye ç; m-009662\|1449-09-01\|Tumu Krizi — Oyratlar Ming imparatorunu esir ald; m-011834\|1592-05-23\|Hideyoshi Kore'yi işgal etti — Ming müdahale ett; m-012451\|1644-04-25\|Li Zicheng Pekin'i aldı, son Ming imparatoru int |
| 6 | Yuan (Kubilay soyu) | 1 | 25 | 44 | 0 | m-007577\|1276-01-01\|Güney Song başkenti Lin'an Yuan'a teslim oldu; m-008641\|1368-01-23\|Zhu Yuanzhang, Hongwu unvanıyla imparator ilan e; m-008645\|1368-09-14\|Ming orduları Pekin'i aldı, Yuan sarayı kuzeye ç; m-015710\|1860-10-18\|Yazlık Saray (Yuanmingyuan) İngiliz-Fransız kuvv |
| 7 | İlhanlılar | 1 | 23 | 105 | 0 | m-007241\|1256-01-01\|Alamut Kalesi'nin zaptı ve İlhanlılığın ilânı; m-007961\|1308-01-01\|Anadolu Selçuklu Devleti'nin fiilen sona ermesi ; m-008244\|1335-11-30\|Ebû Said Bahadır Han'ın ölümü — İlhanlı Devleti ; m-008245\|1335-12-01\|İlhanlı Devleti'nin dağılması: Ebû Said Bahadır  |
| 8 | Song | 1 | 16 | 22 | 0 | m-007577\|1276-01-01\|Güney Song başkenti Lin'an Yuan'a teslim oldu; m-004162\|1005-01-01\|Chanyuan Antlaşması — Song, Liao'ya yıllık gümüş; m-005572\|1141-01-01\|Shaoxing Antlaşması — Song, Huai nehri sınırını ; m-006900\|1235-01-01\|Moğol–Song savaşı başladı |
| 9 | Plantagenet / Anjou | 1 | 13 | 30 | 0 | m-038418\|1153-11-06\|Wallingford Antlaşması — Henry of Anjou Stephen'; m-038419\|1154-12-19\|II. Henry (Plantagenet) taç giydi — Angevin İmpa; m-038450\|1205-01-01\|John Normandiya ve Anjou'yu Fransa'ya kaybetti; m-007971\|1308-11-27\|Károly Róbert'in (I. Károly, Anjou hanedanı) gen |
| 10 | Capet / Valois / Bourbon | 1 | 12 | 48 | 0 | m-011573\|1573-05-16\|İlk serbest seçim — Henri de Valois kral seçildi; m-011793\|1589-08-01\|III. Henri'nin suikastı ve Valois hanedanının so; m-013452\|1734-05-25\|Bitonto Muharebesi — Bourbon Napoli Krallığı'nın; m-015728\|1861-02-13\|Gaeta'nın düşüşü — Bourbon direnişinin sonu |
| 11 | Sasaniler | 1 | 11 | 20 | 1 | m-038202\|0614-01-01\|Sâsânîler Kudüs'ü aldı ve kutsal haçı ele geçird; m-038206\|0627-01-01\|Ninova Savaşı: Herakleios büyük bir Sâsânî ordus; m-038212\|0636-01-01\|Kâdisiye Savaşı: Müslümanlar Sâsânîler'i yendi; m-002157\|0642-01-01\|Nihâvend Savaşı: Sâsânî ordusu yenildi |
| 12 | Anadolu Selçukluları | 1 | 10 | 30 | 0 | m-005007\|1092-01-01\|I. Kılıcarslan İznik'e dönerek Anadolu Selçuklu ; m-006889\|1234-08-01\|Anadolu Selçukluları Harput Kalesi'ni fethetti, ; m-007961\|1308-01-01\|Anadolu Selçuklu Devleti'nin fiilen sona ermesi ; m-004842\|1078-01-01\|Süleyman Şah İznik'i alıp Anadolu Selçuklu Devle |
| 13 | Abbasiler | 1 | 9 | 29 | 0 | m-038253\|0876-04-01\|Ya‘kūb b. Leys Deyrülâkūl’de Abbâsîlere ilk kez ; m-007286\|1258-02-10\|Bağdat'ın zaptı — Abbâsî hilâfetinin sonu; m-007369\|1261-06-09\|Abbâsî halifeliği Kahire'de ihya edildi; m-010669\|1517-09-11\|Kahire Abbâsî hilâfetinin sona ermesi — 'devir t |
| 14 | Medici | 1 | 8 | 17 | 0 | m-009019\|1397-01-01\|Medici Bankası'nın kurulması; m-009509\|1434-09-26\|Cosimo de' Medici'nin sürgünden dönüp fiilî ikti; m-010263\|1494-11-09\|Medicilerin sürgün edilmesi; m-013501\|1737-07-09\|Medici hanedanının sona ermesi |
| 15 | Palaiologos | 1 | 6 | 18 | 0 | m-007292\|1259-01-01\|Mihail Palaiologos İznik'te imparator taç giydi;; m-007375\|1261-08-15\|VIII. Mihail Palaiologos Ayasofya'da taç giydi; m-007680\|1282-12-11\|VIII. Mihail Palaiologos öldü, II. Andronikos ta; m-008092\|1321-06-01\|Kariye mozaik ve freskleri tamamlandı — Palaiolo |
| 16 | Komnenos | 1 | 6 | 14 | 0 | m-004872\|1081-01-01\|Aleksios Komnenos imparator ilan edildi; Komneno; m-005544\|1138-01-01\|Raimond de Poitiers, İoannes Komnenos'un seferi ; m-038429\|1171-03-12\|Manuel Komnenos imparatorluktaki bütün Venedikli; m-006102\|1185-01-01\|Andronikos Komnenos devrildi; Angelos hanedanı I |
| 17 | Tokugawa | 1 | 5 | 12 | 0 | m-011962\|1600-10-21\|Sekigahara Savaşı: Tokugawa Ieyasu üstünlüğü kes; m-012002\|1603-03-24\|Tokugawa Ieyasu, Edo'da şogunluğunu kurdu; m-012139\|1615-01-01\|Osaka Kalesi düştü — Toyotomi hanedanı sona erdi; m-015862\|1867-01-01\|Tokugawa Yoshinobu yönetimi imparatora geri verd |
| 18 | Tang | 1 | 5 | 8 | 0 | m-003348\|0905-01-01\|Khuc Thua Du Dai La'yı alıp Tang tarafından jied; m-002287\|0669-01-01\|To-lo-mo'nun Tang'a son elçiliği - Tarumanagara ; m-002721\|0762-01-01\|Bögü Kağan Tang ile birlikte Luoyang'ı isyancıla; m-008683\|1371-08-08\|Tang He Chongqing'e vardı, Xia hükümdarı Ming Sh |
| 19 | Rurikoğulları | 1 | 4 | 7 | 0 | m-038247\|862-01-01\|Rurik Novgorod/Ladoga'da iktidara geçti (Varyag ; m-011914\|1598-01-17\|Rurik hanedanı sona erdi, Boris Godunov çar seçi; m-011740\|1584-03-28\|I. Fyodor çar oldu — Rurik hanedanının sonu başl; m-003175\|0879-01-01\|Rurik öldü; hanedan Kiev Rus'unun kurucusu sayıl |
| 20 | Romanov | 1 | 3 | 11 | 0 | m-012127\|1613-03-03\|Romanov hanedanı tahta çıktı; m-017196\|1917-03-15\|II. Nikolay tahttan çekildi, Romanov hanedanı so; m-016895\|1913-03-06\|Romanov Hanedanı'nın 300. yıl kutlamaları |
| 21 | Emeviler | 1 | 3 | 9 | 1 | m-038236\|0788-10-02\|I. Abdurrahman öldü; Endülüs Emevî emirliği 32 y; m-008678\|1371-01-01\|Emeviyye Camii'ne büyük güneş saati; m-010076\|1479-10-13\|Emeviyye Camii'nde büyük yangın çıktı |
| 22 | Babür Hanedanı (Hint) | 1 | 3 | 8 | 0 | m-011604\|1576-01-01\|Haldighati Savaşı - Maharana Pratap Babürlüler'e; m-012140\|1615-01-01\|Mevar-Babürlü antlaşması - Amar Singh Cihangir'i; m-012515\|1649-01-01\|Kandehar'ın Babürlülerden geri alınması |
| 23 | Tudor | 1 | 2 | 8 | 0 | m-010155\|1485-08-22\|Bosworth Meydan Savaşı — Tudor hanedanı kuruldu; m-010404\|1503-08-08\|IV. James ile Margaret Tudor evlendi — 'Gülün ve |
| 24 | Fatımiler | 1 | 2 | 5 | 2 | m-003813\|0963-01-01\|Fâtımî ordusu Sicilmâse'de Semkû'yu devirip Fâtı; m-004538\|1049-01-01\|Muiz b. Bâdîs hutbeyi Abbâsî halifesi adına okut |
| 25 | Han | 1 | 2 | 3 | 0 | m-011308\|1556-06-02\|Astarhan hanedanı Buhara'ya sığındı — Canoğullar; m-011250\|1554-01-01\|Erguniler yıkılıp Sind'de Tarhan hanedanı kuruld |
| 26 | Selçuklular (Büyük) | 1 | 1 | 14 | 0 | m-005357\|1121-08-12\|Didgori Savaşı — IV. David (Kurucu) büyük Selçuk |
| 27 | Hohenzollern | 1 | 1 | 6 | 0 | m-009301\|1415-04-30\|Hohenzollern hanedanının Brandenburg Elektörlüğü |
| 28 | Hohenstaufen | 1 | 1 | 2 | 0 | m-033507\|1198-03-08\|Staufer partisi Mühlhausen'de Philipp von Schwab |
| 29 | Karakoyunlular | 2 | 29 | 105 | 0 | m-008470\|1351-01-01\|Bayram Hoca bağımsızlığını kazandı — Karakoyunlu; m-009174\|1405-02-18\|Timur'un ölümü — Karakoyunlu'nun önündeki engel ; m-009207\|1408-04-13\|Serdrûd zaferi — Azerbaycan Karakoyunlu'nun oldu; m-009217\|1409-01-01\|Mardin Karakoyunlu Kara Yûsuf'a teslim edildi, A |
| 30 | Akkoyunlular | 2 | 25 | 100 | 0 | m-008299\|1340-01-01\|Tur Ali Bey önderliğinde Trabzon'a akınlar başla; m-009216\|1409-01-01\|Akkoyunlular yenildi, Artuklu hânedanı sona erdi; m-009710\|1452-09-01\|Hasan padişah kanunları — Akkoyunlu vergi kanunn; m-010553\|1514-01-01\|Murad öldürüldü — Akkoyunlu Devleti tarih sahnes |
| 31 | Muvahhidler | 2 | 20 | 33 | 0 | m-007490\|1270-01-01\|Merakeş alınarak Muvahhidler Devleti sona erdiri; m-007111\|1248-01-01\|Muvahhid halifesi Ebü'l-Hasan Ali es-Saîd Tilims; m-007150\|1250-04-05\|Merînîler Fas şehrini Muvahhidler'den aldı; m-007224\|1255-01-01\|Fas yakınlarında ikinci büyük Muvahhid zaferi |
| 32 | Altın Orda (Cuçioğulları) | 2 | 16 | 66 | 0 | m-008078\|1320-01-01\|Özbek Han İslâm'ı kabul etti ve Muhammed adını a; m-008990\|1395-01-01\|Timur'un seferleri Saray'ı ve Altın Orda şehirle; m-008993\|1395-04-15\|Terek Savaşı — Timur ikinci kez yendi, Altın Ord; m-009577\|1441-01-01\|Hacı Giray, Altın Orda'dan bağımsızlığını ilan e |
| 33 | Savoy | 2 | 16 | 40 | 0 | m-008621\|1366-01-01\|Savoy'lu Amadeo Gelibolu'yu geri aldı — tek Batı; m-009312\|1416-02-19\|Savoya'nın dükalığa yükseltilmesi; m-012230\|1625-03-28\|Savoya-Fransız saldırısının püskürtülmesi; m-013306\|1720-08-08\|Savoya dükü II. Vittorio Amedeo Sardinya'yı tesl |
| 34 | Timurlular | 2 | 15 | 66 | 0 | m-009927\|1469-01-29\|Timurlu Ebû Said Mirza Han yenildi ve idam edild; m-010457\|1507-05-24\|Şeybânî Han, Herat'ı aldı — Timurlu Devleti sona; m-008782\|1381-04-01\|Timur Herat'ı aldı: Kert hânedanının sonu ve Hor; m-009268\|1413-01-01\|I. Alexandre Tiflis'teki Timurlu hâkimiyetine so |
| 35 | Zengiler | 2 | 14 | 99 | 0 | m-013921\|1776-03-09\|Adam Smith'in Ulusların Zenginliği'i yayımlandı; m-015220\|1836-01-01\|Suna Kalema Kansinge dönemi — Zengibarlı Arap tü; m-015601\|1856-01-01\|Saîd b. Sultân'ın ölümü — ülke Maskat ve Zengiba; m-005920\|1172-01-01\|Zünnûn, Nûreddin Zengî'nin yardımıyla Sivas'ta D |
| 36 | Luxemburg | 2 | 13 | 24 | 0 | m-010125\|1482-03-27\|Burgonya Düşesi Maria'nın ölümü: Burgonya Hollan; m-008873\|1387-03-31\|Luxemburglu Zsigmond'un kral seçilmesi; m-009603\|1443-11-22\|Burgonya'nın Lüksemburg'u ele geçirmesi — III. P; m-018260\|1942-08-30\|Almanya Lüksemburg'u zorla Reich'a kattı |
| 37 | Maratha / Peşvalar | 2 | 10 | 24 | 0 | m-013724\|1761-01-14\|Üçüncü Pânipat Savaşı: Ahmed Şah Dürrânî Maratha; m-013725\|1761-01-14\|Marathalar Üçüncü Pânipat'ta ağır yenilgi aldı; m-013128\|1707-01-01\|Maratha gücü Peşvalar önderliğinde gevşek bir ko; m-013200\|1713-01-01\|Bâlâjî Vişvanâth peşva oldu, Maratha devletinde  |
| 38 | Vasa | 2 | 9 | 17 | 0 | m-010719\|1521-01-01\|Gustav Vasa'nın ayaklanması Dalarna'da başladı; m-010772\|1523-06-06\|Gustav Vasa, Strängnäs'te kral seçildi; m-010771\|1523-06-06\|Gustav Vasa İsveç kralı seçilir: İsveç Kalmar Bi; m-011379\|1560-09-29\|Gustav Vasa öldü, IV. Erik tahta çıktı |
| 39 | Jagiellon | 2 | 9 | 16 | 0 | m-008859\|1386-03-04\|II. Władysław Jagiełło taç giydi — Jagiellon han; m-010584\|1515-07-17\|Viyana Prensler Toplantısı — Habsburg-Jagiello ç; m-011555\|1572-07-07\|II. Zygmunt August öldü — Jagiellon hanedanı son; m-038599\|1440-03-08\|Macar heyeti Kraków'da Wladyslaw Jagiello'yu (I. |
| 40 | Nasriler | 2 | 8 | 38 | 0 | m-010212\|1491-11-25\|Gırnata'nın teslim antlaşması imzalandı; m-010220\|1492-01-02\|Gırnata'nın düşüşü — Endülüs'te sekiz asırlık İs; m-008596\|1362-04-16\|V. Muhammed Gırnata'ya dönüp ikinci kez tahta çı; m-007946\|1306-01-01\|Nasrîler Merînîlere ait Sebte'yi ele geçirdi |
| 41 | Eyyubiler | 2 | 8 | 22 | 0 | m-006350\|1202-01-01\|El-Melikü'l-Eşref'in kuşatmasıyla Mardin Eyyûbî ; m-038468\|1230-01-01\|Yassıçemen Savaşı — Celâleddin Hârizmşah'ın Anad; m-009839\|1462-01-01\|Hasankeyf alındı, Eyyûbî kalıntısı sona erdi; Ba; m-009841\|1462-01-01\|Akkoyunlu Uzun Hasan, Hısnıkeyfâ Eyyûbî kolunu o |
| 42 | Murabıtlar | 2 | 8 | 20 | 0 | m-038381\|1086-06-30\|Yûsuf b. Tâşfîn Murâbıt ordusuyla Endülüs'e (Cez; m-004580\|1054-01-01\|Murâbıtlar Awdaghust'u aldı - Gane'nin kuzey tic; m-004862\|1080-01-01\|Murâbıtlar Vecde, Tilimsân ve Vehrân'ı alıp Ceza; m-005605\|1144-01-01\|Abdülmü'min el-Kûmî komutasındaki Muvahhidler Mu |
| 43 | Bagrationi (Gürcü) | 2 | 8 | 16 | 0 | m-004682\|1064-01-01\|Gürcü Kralı IV. Bagrat, Alparslan'ın seferi sonu; m-018333\|1944-07-03\|Kızıl Ordu Minsk'i geri aldı — Bagration Harekât; m-004507\|1045-01-01\|Ani (Ermeni Bagratlı) toprakları Bizans'a ilhak ; m-004716\|1068-01-01\|Alparslan'ın ikinci Gürcistan seferi: Şekkî alın |
| 44 | Kaçarlar | 2 | 7 | 74 | 1 | m-014280\|1796-01-01\|Ağa Muhammed Han taç giydi — Kaçar Devleti kurul; m-014274\|1796-01-01\|Kaçar hânedanının İran'a hâkim oluşu; m-015682\|1860-01-01\|Kuşid Han toplu Kaçar ordusuna karşı parlak zafe; m-005617\|1145-01-01\|Tâşfîn b. Ali Vehrân'da kaçarken uçurumdan düşer |
| 45 | Arsakidler (Part) | 2 | 7 | 28 | 1 | m-038173\|-0052-01-0\|Carrhae (Harran) Savaşı: Crassus Part'a yenildi; m-038156\|-0246-01-0\|Arsakes I ve Parni: Part krallığının başlangıcı; m-001198\|0224-04-28\|Hürmüzgân Savaşı: Erdeşîr Part hükümdarı V. Erde; m-014281\|1796-04-12\|Napolyon Bonapart'ın İtalya Seferi'nin başlaması |
| 46 | Bonaparte | 2 | 7 | 23 | 0 | m-014574\|1808-06-06\|Joseph Bonaparte İspanya kralı ilan edildi; m-014281\|1796-04-12\|Napolyon Bonapart'ın İtalya Seferi'nin başlaması; m-038948\|1797-05-01\|Bonaparte Palmanova'dan Venedik'e savaş ilan ett; m-014518\|1806-03-30\|Joseph Bonaparte Napoli kralı oldu |
| 47 | Hannover | 2 | 7 | 10 | 0 | m-013227\|1714-08-12\|Hannover Elektörü'nün İngiltere Kralı I. George ; m-038886\|1725-09-03\|Hannover İttifakı — İngiltere, Fransa ve Prusya ; m-015238\|1837-06-20\|Hannover-Britanya kişisel birliğinin sona ermesi; m-039076\|1866-10-03\|Prusya, Besitzergreifungspatent'iyle Hannover Kr |
| 48 | Orange-Nassau | 2 | 6 | 14 | 0 | m-012925\|1688-11-15\|Şanlı Devrim — Orange'lı William karaya çıktı; m-033593\|1298-07-02\|Göllheim Muharebesi: Adolf von Nassau öldü, Albr; m-039078\|1866-10-03\|Prusya, Besitzergreifungspatent'iyle Nassau Düka; m-033589\|1292-05-05\|Adolf von Nassau Frankfurt'ta kral seçildi |
| 49 | Selevkoslar | 2 | 5 | 11 | 0 | m-038154\|-0300-01-0\|İpsos Savaşı: Antigonos yenildi, Selevkos Suriye; m-038153\|-0310-01-0\|Selevkos Babil'i yeniden ele geçirdi (Babil Sava; m-038164\|-0128-05-2\|VII. Antiokhos Sidetes'in yenilgisi ve ölümü: Se; m-038157\|-0211-01-0\|III. Antiokhos'un doğu seferi: Part ve Baktria y |
| 50 | Gazneliler | 2 | 4 | 11 | 1 | m-038348\|1030-04-30\|Gazneli Mahmud Gazne’de öldü; m-038350\|1035-06-29\|Hisâr-ı Tâk Savaşı: Selçuklular Gazneliler’i yen; m-038354\|1039-06-27\|Serahs çölü savaşı: Gazneliler üstün çıktı ama k; m-038396\|1115-01-01\|Gazneli Sultanı III. Mesud öldü |
| 51 | Braganza | 2 | 3 | 10 | 0 | m-012406\|1640-12-01\|Portekiz'in bağımsızlık ayaklanması — Braganza h; m-012407\|1640-12-01\|Bragança Hanedanı'nın restorasyonu — bağımsızlık; m-012646\|1662-05-21\|Catherine of Braganza'nın İngiltere kralıyla evl |
| 52 | Trastámara / Aragon | 2 | 3 | 9 | 0 | m-008656\|1369-03-23\|Montiel — I. Pedro öldürüldü, Trastámara hanedan; m-008628\|1366-04-05\|Trastámaralı Enrique Burgos'ta (Las Huelgas) Kas; m-009264\|1412-06-24\|Caspe Uzlaşması — Aragon tahtına Trastámara hane |
| 53 | Büveyhîler | 2 | 3 | 7 | 0 | m-038309\|0978-05-23\|Adudüddevle Bahtiyâr’ı yakalayıp öldürttü; Büvey; m-003775\|0958-03-25\|Büveyhî Muizzüddevle Musul'u aldı; Nâsırüddevle ; m-003825\|0964-01-19\|Musul yeniden Büveyhî işgaline uğradı; yönetim E |
| 54 | Stuart | 2 | 2 | 10 | 0 | m-011477\|1567-07-24\|Mary Stuart tahttan çekilmeye zorlandı, I. James; m-011392\|1561-08-19\|Mary Stuart Fransa'dan İskoçya'ya döndü |
| 55 | Wittelsbach | 2 | 2 | 5 | 0 | m-033514\|1208-06-21\|Philipp von Schwaben Bamberg'de Pfalzgraf Otto v; m-010439\|1506-07-08\|Albrecht IV. Wittelsbach Primogenitur Nizamnames |
| 56 | Keita (Mali) | 2 | 2 | 4 | 0 | m-013134\|1707-04-25\|Almansa Savaşı — Bourbon zaferi; m-007223\|1255-01-01\|Suncata Keita öldü; Mali tahtına oğlu Mense Vâli |
| 57 | Joseon (Yi) | 2 | 1 | 6 | 0 | m-008947\|1392-08-05\|Goryeo çöktü, Joseon Kore kuruldu — Ming'e tâbi |
| 58 | Árpád | 2 | 1 | 2 | 0 | m-007890\|1301-01-14\|III. András'ın ölümü ve Árpád hanedanının sona e |
| 59 | Osmanlı Hanedanı | 2 | 0 | 6 | 0 | m-009677\|1450-01-01\|Sitti Hatun, Şehzade Mehmed ile evlendirildi; m-010641\|1517-01-22\|Ridaniye — Mısır'ın fethi ve hilâfet; m-017718\|1922-11-01\|Saltanatın kaldırılması; m-017323\|1918-07-03\|V. Mehmed Reşad'ın vefatı ve VI. Mehmed Vahdeddi |
| 60 | Ahameniş | 2 | 0 | 5 | 0 | m-038152\|-0329-01-0\|III. Dareios Khoara'da öldürüldü; Bessos kral il; m-038145\|-0524-01-0\|Kambyses Pelusium'da Mısır ordusunu yendi, Memfi; m-038142\|-0546-01-0\|Sardes düştü, Kroisos esir alındı: Lidya Krallığ; m-038141\|-0549-01-0\|Kyros, Medya kralı Astyages'i yendi |
| 61 | Ptolemaioslar | 2 | 0 | 2 | 1 | m-009782\|1457-01-02\|Cenova dünya haritası — Asya'nın Batı'da yeniden; m-038155\|-0280-01-0\|Selevkos I Nikator Avrupa'ya geçerken suikastla  |
| 62 | Sa'diler | 3 | 91 | 387 | 2 | m-008104\|1323-06-14\|Veliaht Alfonso Sardinya'ya çıktı — ada fethi ba; m-008138\|1326-06-09\|Pisa Cagliari'yi teslim edip Sardinya'dan tamame; m-008681\|1371-01-01\|İvan Aleksandır'ın ölümü — devlet Tırnova ve Vid; m-009198\|1407-04-27\|Casa di San Giorgio'nun kurulması — Avrupa'nın i |
| 63 | Hafsiler | 3 | 20 | 47 | 0 | m-006815\|1229-01-01\|Ebû Zekeriyyâ Tunus'u fethetti, Hafsî hanedanı k; m-009218\|1409-01-01\|Hafsî sultanının Fas'a yürüyüşü, Merînîler istik; m-007177\|1252-01-01\|Hafsî hükümdarı Muhammed el-Müstansır \"emîrü'l-; m-008396\|1347-01-01\|Tunus'a girilip Hafsî toprakları alındı |
| 64 | Anjou-Macaristan | 3 | 12 | 29 | 0 | m-038418\|1153-11-06\|Wallingford Antlaşması — Henry of Anjou Stephen'; m-038450\|1205-01-01\|John Normandiya ve Anjou'yu Fransa'ya kaybetti; m-007971\|1308-11-27\|Károly Róbert'in (I. Károly, Anjou hanedanı) gen; m-038493\|1259-12-04\|Paris Antlaşması — III. Henry Normandiya ve Anjo |
| 65 | Goryeo | 3 | 12 | 16 | 0 | m-008883\|1388-01-01\|Yi Seong-gye Wihwa Adası'ndan geri döndü — Gorye; m-005201\|1105-01-01\|Goryeo Tamna'yı idarî bölge (gun) yaptı - bağıms; m-005898\|1170-01-01\|Subay darbesi — Goryeo'da askerî rejim başladı; m-007299\|1259-01-01\|Goryeo Moğollarla barış yaptı — Gaegyeong'a dönü |
| 66 | Zendler | 3 | 10 | 16 | 1 | m-013630\|1750-01-01\|Kerim Han Zend'in yükselişi başladı; m-014231\|1794-01-01\|Lütf Ali Han'ın yenilgisi — Zend hânedanı sona e; m-013638\|1750-06-01\|Kerim Han Zend'in nominal Safevî şehzadesi III. ; m-013644\|1751-01-01\|Kerim Han Zend İsfahan'a hâkim oldu — İran'da Af |
| 67 | Bruce / Alpin (İskoçya) | 3 | 6 | 14 | 0 | m-007949\|1306-03-25\|Robert Bruce İskoç kralı olarak taç giydi; m-007948\|1306-02-10\|Robert Bruce John Comyn'i öldürdü; m-014319\|1797-07-09\|Cisalpine Cumhuriyeti'nin ilanı; m-008058\|1318-01-01\|Robert Bruce Berwick'i İngilizlerden geri aldı |
| 68 | Liao (Kıtan) | 3 | 5 | 28 | 0 | m-004162\|1005-01-01\|Chanyuan Antlaşması — Song, Liao'ya yıllık gümüş; m-005362\|1122-01-01\|Jin, Liao'nun orta ve güney başkentlerini aldı; m-004191\|1010-01-01\|Liao'nun Goryeo'ya ikinci seferi — başkent Kaeso; m-004277\|1019-01-01\|Gwiju Savaşı — Gang Gam-chan Liao ordusunu yok e |
| 69 | Solomonlar (Habeşistan) | 3 | 5 | 7 | 0 | m-014615\|1810-03-04\|İmereti Krallığı'nın kesin ilhakı — Kral II. Sol; m-011183\|1550-06-01\|Süleymaniye Camii ve külliyesinin inşaatı başlad; m-011329\|1557-10-16\|Süleymaniye Külliyesi açıldı; m-014614\|1810-03-04\|İmereti Krallığı'nın ilhakı — Kral II. Solomon t |
| 70 | Çağatay | 3 | 4 | 19 | 0 | m-008397\|1347-01-02\|Tuğluk Timur Çağatay ulusunun doğu kanadında han; m-007435\|1266-01-01\|Kubilay destekli Barak Han, Mübârek Şah'ı indiri; m-007672\|1282-01-01\|Tuva Han tahta geçti; Çağatay sülâlesinin Orta A; m-009327\|1418-01-01\|Togan Han Çağatay Hanı Muhammed Veys'i üç defa y |
| 71 | Bernadotte | 3 | 4 | 9 | 0 | m-014627\|1810-08-21\|Jean Baptiste Bernadotte veliaht prens seçildi; m-014824\|1818-02-05\|Bernadotte, XIV. Karl Johan adıyla kral oldu; m-038977\|1812-08-30\|Åbo Görüşmesi — Bernadotte ve Çar I. Aleksandr N; m-014683\|1813-01-01\|Bernadotte, Napolyon'a karşı Altıncı Koalisyon'a |
| 72 | Afşarlar | 3 | 3 | 17 | 0 | m-013611\|1747-06-20\|Nâdir Şah'ın öldürülmesi — Afşar hâkimiyetinin d; m-013482\|1736-03-08\|Nadir Şah, kendini şah ilan etti — Afşar Devleti; m-013644\|1751-01-01\|Kerim Han Zend İsfahan'a hâkim oldu — İran'da Af |
| 73 | Samaniler | 3 | 3 | 11 | 0 | m-038266\|0892-04-03\|Nasr b. Ahmed öldü; İsmâil b. Ahmed Sâmânî emîri; m-003406\|0911-01-01\|Sâmânîler Zerenc'i aldı; Saffârîler'in Leysî kol; m-038282\|0935-01-01\|Merdâvîc İsfahan’da Türk askerlerince öldürüldü; |
| 74 | Windsor / Saxe-Coburg | 3 | 3 | 9 | 0 | m-008860\|1386-05-09\|Windsor Antlaşması — Portekiz-İngiltere ittifakı; m-014115\|1789-11-01\|Avusturya ordusunun (Coburg) Bükreş'i işgali; m-014140\|1790-09-21\|Yergöğü Mütarekesi'nin Coburg tarafından imzalan |
| 75 | Orléans | 3 | 3 | 6 | 0 | m-009200\|1407-11-23\|Orléans Dükü'nün suikastı — Armagnac-Burgonya iç; m-009454\|1429-05-08\|Jeanne d'Arc'ın Orléans kuşatmasını kaldırması; m-015358\|1843-01-01\|Şelif vadisi ve Tenes'in işgali — Orléansville'i |
| 76 | Asen | 3 | 3 | 5 | 0 | m-006107\|1185-01-01\|Asen kardeşler Bizans'a isyan etti — İkinci Bulg; m-006837\|1230-03-09\|Klokotnitsa Zaferi — II. İvan Asen döneminde en ; m-006896\|1235-01-01\|Vatatzis ile II. İvan Asen İstanbul'u kuşattı |
| 77 | Minamoto | 3 | 3 | 5 | 0 | m-006022\|1180-01-01\|Genpei Savaşı başladı — Minamoto no Yoritomo Tai; m-005791\|1159-01-01\|Heiji Karışıklığı — Taira, Minamoto'yu saf dışı ; m-006307\|1199-02-09\|Minamoto no Yoritomo öldü |
| 78 | Nguyen | 3 | 3 | 5 | 0 | m-013839\|1771-01-01\|Tây Sơn kardeşler ayaklandı — Nguyễn beyliğinin ; m-014092\|1789-01-01\|Đống Đa Zaferi — Nguyễn Huệ (Quang Trung) Qing o; m-012103\|1611-01-01\|Nguyễn Hoàng Phú Yên'i aldı — Champa'nın kuzey y |
| 79 | Angelos | 3 | 3 | 4 | 0 | m-006420\|1204-04-13\|Mikail Angelos Arta merkezli Epir Despotluğu'nu ; m-006102\|1185-01-01\|Andronikos Komnenos devrildi; Angelos hanedanı I; m-006584\|1215-01-01\|Theodoros Angelos Epir'in başına geçti |
| 80 | Chola | 3 | 3 | 3 | 0 | m-004256\|1017-01-01\|I. Rajendra Chola V. Mahinda'yı esir aldı - Anur; m-004044\|0993-01-01\|Rajaraja Chola Sri Lanka'nın kuzeyini işgal etti; m-004743\|1070-01-01\|I. Vijayabahu Chola'ları kovup Polonnaruwa'yı al |
| 81 | Merinîler | 3 | 2 | 8 | 0 | m-008414\|1348-01-01\|Zeyyânîler Merinî hâkimiyetinden kurtulup Tilims; m-008483\|1352-01-01\|Merinî Ebû İnân Tilimsân'ı yeniden aldı — ikinci |
| 82 | Piast | 3 | 2 | 6 | 0 | m-008675\|1370-11-05\|III. Kazimierz öldü — Piast hanedanı sona erdi; m-008676\|1370-11-17\|Anjou'lu Layoş (I. Lajos) Polonya kralı olarak t |
| 83 | Rubeniler/Rupeniler (Kilikya Ermenisi) | 3 | 2 | 5 | 0 | m-006643\|1219-01-01\|I. Hethum dönemi başladı (1219-1270); Hetumî hân; m-012060\|1607-01-01\|Rubens'in Cenova'ya gelişi — Barok resmin şehre  |
| 84 | Jin (Jurchen) | 3 | 2 | 3 | 0 | m-005285\|1114-01-01\|Wanyan Aguda'nın Jurchenleri Ningjiang'da Liao o; m-005216\|1107-01-01\|Yun Gwan'ın Jurchen seferi — kuzeydoğuda dokuz k |
| 85 | Doukas | 3 | 1 | 15 | 0 | m-006479\|1207-01-01\|Sanudo'nun 'Egeopelagos Dukası' unvanını alması  |
| 86 | Lusignan | 3 | 1 | 4 | 0 | m-008332\|1342-01-01\|Guy de Lusignan, II. Konstantin adıyla taç giydi |
| 87 | Ashikaga | 3 | 1 | 4 | 0 | m-008255\|1336-12-10\|Ashikaga Takauji, Muromachi Şogunluğu'nu kurdu — |
| 88 | Knýtlinga/Godwin | 3 | 1 | 3 | 0 | m-038369\|1066-01-06\|Edward'ın ölümü ertesi günü — Harold Godwinson W |
| 89 | Salian | 3 | 1 | 2 | 0 | m-004319\|1024-09-08\|II. Konrad Alman kralı seçildi ve Mainz'da taç g |
| 90 | Přemyslid | 3 | 1 | 2 | 0 | m-007945\|1306-01-01\|Přemysl hâkimiyeti sona erdi, Łokietek geri dönd |
| 91 | Fujiwara | 3 | 1 | 2 | 0 | m-006151\|1187-01-01\|Fujiwara no Hidehira öldü — Hiraizumi, Yoritomo' |
| 92 | Antigonidler | 3 | 1 | 2 | 0 | m-038154\|-0300-01-0\|İpsos Savaşı: Antigonos yenildi, Selevkos Suriye |
| 93 | Glücksburg / Schleswig-Holstein | 3 | 1 | 2 | 0 | m-039050\|1852-05-08\|Londra Protokolü: Beş büyük devlet Danimarka mon |
| 94 | Hohenlohe dışı: Welf | 3 | 1 | 1 | 0 | m-033508\|1198-06-09\|Welf partisi Otto IV'ü kral seçti: Alman tahtınd |
| 95 | Oldenburg | 3 | 0 | 2 | 0 | m-039070\|1863-11-15\|VII. Frederik öldü: Danimarka Kralı soyunun erke; m-038612\|1449-11-24\|Norveçliler I. Christian'ın egemenlik iddiasına  |
| 96 | Nemanjić | 3 | 0 | 2 | 0 | m-006620\|1217-01-01\|Sırbistan Krallığı ilan edildi (Stefan İlk-Taçlı; m-009092\|1402-01-01\|Sırp Despotluğu'nun kuruluşu (Stefan Lazareviç) |
| 97 | Harizmşahlar | 3 | 0 | 1 | 0 | m-006834\|1230-01-01\|Yassıçemen Savaşı |
| 98 | Ayutthaya | 3 | 0 | 1 | 0 | m-011854\|1594-01-01\|Siyam kuvvetleri Lovek'i aldı — Kmer başkenti yı |
| 99 | Normanlar (Hauteville) | 3 | 0 | 1 | 0 | m-038372\|1066-12-25\|William Westminster'de İngiltere kralı olarak ta |

## 2. BÜYÜK KOMUTANLAR (kişi kartı)

Aday 121 · öncelik 1/2/3 = 44/39/38

| # | Aday | Ö | b | n | kart | Bağlanacak maddeler (kimlik\|gün\|başlık) |
|---|---|---|---|---|---|---|
| 1 | Timur | 1 | 67 | 142 | 2 | m-008262\|1337-01-01\|Horasan emîrleri Toğa Timur'u ilhan seçti — doğu; m-008334\|1342-02-01\|Gürgân nehri savaşı — Toğa Timur bozguna uğradı; m-008397\|1347-01-02\|Tuğluk Timur Çağatay ulusunun doğu kanadında han; m-008502\|1353-12-13\|Toğa Timur öldürüldü — Cengiz soyunun İran'daki  |
| 2 | Napolyon Bonapart | 1 | 47 | 156 | 1 | m-014287\|1796-10-06\|Napolyon'un Modena'yı işgali ve Cispadan Cumhuri; m-014315\|1797-06-14\|Napolyon'un cumhuriyeti ilga etmesi — Ligurya Cu; m-014341\|1798-06-12\|Napolyon'un Malta'yı alması — egemen devletin so; m-014343\|1798-07-01\|Napolyon'un Mısır Seferi'nin başlaması |
| 3 | Büyük İskender | 1 | 45 | 94 | 0 | m-009553\|1438-05-01\|İskender, oğlu Şah Kubâd tarafından Alıncak Kale; m-009607\|1444-03-01\|Leş toplantısı — Arnavut beyleri İskender Bey et; m-010555\|1514-01-01\|İskender Bey yönetiminde Karadağ ayrı bir sancak; m-015328\|1840-11-27\|İskenderiye Konvansiyonu — Mehmed Ali'nin geri a |
| 4 | Hayreddin Barbaros | 1 | 20 | 40 | 0 | m-010941\|1534-08-16\|Barbaros Hayreddin Paşa Tunus'u fethetti; m-011004\|1537-11-01\|Barbaros Hayreddin Paşa'nın Kiklad seferi — duka; m-018182\|1941-06-22\|Almanya Sovyetler Birliği'ne saldırdı (Barbaross; m-005713\|1152-03-05\|I. Friedrich Barbarossa Frankfurt'ta Alman kralı |
| 5 | Vlad Dracula | 1 | 14 | 39 | 0 | m-038470\|1238-02-08\|Vladimir şehri Moğollarca alındı; m-013027\|1697-01-01\|Danilo I Petrović-Njegoš vladika seçildi — kalıt; m-038312\|980-01-01\|Vladimir Kiev'i aldı, devleti yeniden birleştird; m-038318\|988-01-01\|Vladimir Hristiyanlığı kabul etti; Rus vaftizi |
| 6 | Baybars | 1 | 14 | 22 | 0 | m-007419\|1265-01-01\|Baybars dört mezhep için ayrı başkadılık makamı ; m-007590\|1277-04-15\|Baybars Elbistan'da Moğolları ağır yenilgiye uğr; m-038494\|1260-10-23\|Baybars Kutuz'u avda öldürdü; m-038495\|1260-10-26\|Baybars el-Melikü'z-Zâhir unvanıyla tahta çıktı |
| 7 | Skanderbeg | 1 | 12 | 20 | 0 | m-009607\|1444-03-01\|Leş toplantısı — Arnavut beyleri İskender Bey et; m-010555\|1514-01-01\|İskender Bey yönetiminde Karadağ ayrı bir sancak; m-009692\|1451-03-26\|Gaeta anlaşması — İskender Bey Napoli Kralı Alfo; m-009857\|1463-08-20\|İskender Bey Venedik'le anlaşıp Osmanlı-Venedik  |
| 8 | Gustav II Adolf | 1 | 8 | 18 | 0 | m-012114\|1611-10-30\|IX. Karl öldü, II. Gustav Adolf 16 yaşında tahta; m-012286\|1630-07-06\|II. Gustav Adolf, Peenemünde'ye çıkarak Otuz Yıl; m-012313\|1632-11-16\|Lützen Savaşı — II. Gustav Adolf savaş alanında ; m-014586\|1809-03-13\|IV. Gustav Adolf darbeyle tahttan indirildi |
| 9 | Hindenburg | 1 | 8 | 12 | 0 | m-034411\|1925-04-26\|Paul von Hindenburg ikinci turda Reich Cumhurbaş; m-034422\|1930-03-29\|Müller hükûmeti düştü; Hindenburg Heinrich Brüni; m-034345\|1916-08-01\|Hindenburg Programı — 'topyekûn savaş' için sefe; m-034346\|1916-08-29\|Falkenhayn'ın yerine Hindenburg ve Ludendorff 3. |
| 10 | Hernán Cortés | 1 | 7 | 27 | 1 | m-008837\|1385-04-06\|Coimbra Cortes'i Aviz Üstadı João'yu I. João ola; m-010579\|1515-06-11\|Burgos Cortes'i — Yukarı Navarra Kastilya tacına; m-011704\|1581-04-16\|Tomar Cortes'i — II. Felipe Portekiz kralı ilan ; m-008413\|1348-01-01\|Alcalá Cortes'i — Ordenamiento de Alcalá kanunna |
| 11 | Hülagü | 1 | 7 | 20 | 0 | m-007192\|1253-01-01\|Büyük Han Mengü, kardeşi Hülâgû'yu batıya görevl; m-007258\|1257-01-01\|Moğollar bölgeye girdi, Hülâgû Meyyâfârikīn'in f; m-038489\|1257-03-27\|Hülâgû Hemedan'dan Bağdat'a hareket etti; m-038491\|1259-09-12\|Hülâgû Suriye seferi için Tebriz'den hareket ett |
| 12 | Turgut Reis | 1 | 7 | 16 | 0 | m-011198\|1551-07-14\|Turgut Reis'in Gozo'yu (Gozzo) yağmalaması; m-011224\|1552-08-05\|Ponza'da Turgut Reis'in Doria filosunu bozması; m-011298\|1556-01-01\|Turgut Reis beylerbeyi atandı; m-011442\|1565-06-23\|Trablusgarp Beylerbeyi Turgut Reis Malta kuşatma |
| 13 | Hunyadi János | 1 | 6 | 17 | 0 | m-009578\|1441-01-01\|Hunyadi János'un Erdel voyvodalığına ve Güney sı; m-009777\|1456-08-11\|Hunyadi János'un veba salgınında ölümü; m-009794\|1458-01-24\|Hunyadi Mátyás'ın (Mátyás Corvinus) kral seçilme; m-009633\|1446-06-05\|Hunyadi János'un Macaristan naibi (kormányzó) se |
| 14 | Selahaddin Eyyubi | 1 | 6 | 14 | 0 | m-006063\|1183-01-01\|Âmid, Selâhaddin tarafından fethedilip Hasankeyf; m-006117\|1185-07-10\|Ahlatşah II. Sökmen öldü; Meyyâfârikīn Selâhaddi; m-006166\|1188-01-01\|Selâhaddin'in seferleriyle Antakya prinkepsliği ; m-038434\|1182-05-11\|Selâhaddin Kahire'den Suriye'ye ayrıldı — Mısır' |
| 15 | Simón Bolívar | 1 | 6 | 8 | 0 | m-038979\|1813-08-06\|Bolívar Caracas'a girdi: Hayranlık Uyandıran Sef; m-038988\|1819-02-15\|Angostura Kongresi toplandı: Bolívar yetkilerini; m-038992\|1821-06-29\|Bolívar Carabobo zaferinin ardından Caracas'a gi; m-039003\|1823-09-01\|Bolívar Lima'ya geldi: İspanyol Valiliği'ne karş |
| 16 | Cengiz Han | 1 | 5 | 18 | 0 | m-038459\|1220-02-10\|Cengiz Han Buhara'yı aldı; m-038462\|1221-11-24\|Indus kıyısı savaşı — Cengiz Han Celâleddin'in o; m-006480\|1207-01-01\|Kırgızlar Cengiz Han'a itaat eden ilk Türk kavmi; m-006539\|1211-01-01\|Cengiz Han Jin'e savaş açtı — Yehuling'de Jin or |
| 17 | Garibaldi | 1 | 5 | 17 | 0 | m-015694\|1860-05-11\|Garibaldi'nin Bin'i Marsala'ya çıkar; m-015696\|1860-05-27\|Palermo ayaklanması ve Garibaldi'nin şehre girme; m-015707\|1860-09-07\|Garibaldi'nin Napoli'ye girmesi; m-015768\|1862-08-29\|Aspromonte — Garibaldi'nin Roma seferinin durdur |
| 18 | Andrea Doria | 1 | 5 | 16 | 0 | m-010852\|1528-09-12\|Andrea Doria'nın anayasa reformu; m-010853\|1528-09-12\|Andrea Doria'nın anayasası — oligarşik cumhuriye; m-011380\|1560-11-25\|Andrea Doria'nın ölümü — kurucu neslin sonu; m-011013\|1538-01-01\|Herseknovi (Castelnuovo) Andrea Doria tarafından |
| 19 | Kara Mustafa Paşa | 1 | 5 | 11 | 0 | m-012385\|1638-12-24\|Kemankeş Kara Mustafa Paşa sadrazam oldu — mali ; m-012761\|1674-08-03\|Kara Mustafa Paşa Uman'ı Lehistan'dan teslim ald; m-012773\|1676-11-05\|Merzifonlu Kara Mustafa Paşa'nın sadrazamlığa at; m-012778\|1678-01-01\|Murad Giray han oldu; Kara Mustafa Paşa kumandas |
| 20 | Marlborough Dükü | 1 | 5 | 10 | 0 | m-038502\|1267-09-29\|Montgomery Barışı ve Marlborough Statüsü — Llywe; m-013119\|1704-08-13\|Blenheim Savaşı — Marlborough'nun zaferi; m-038873\|1706-05-23\|Ramillies Savaşı — Marlborough Fransızları bozdu; m-013124\|1706-05-23\|Ramillies Muharebesi — Marlborough Güney Holland |
| 21 | Don Juan de Austria | 1 | 5 | 9 | 0 | m-038831\|1663-06-08\|Ameixial Savaşı — Portekiz Avusturyalı Don Juan'; m-011577\|1573-10-10\|Don Juan de Austria'nın Tunus'u geri alışı — İne; m-038753\|1578-01-31\|Gembloux Muharebesi: Don Juan isyancı Felemenk o; m-011977\|1601-10-03\|Don Juan del Águila komutasındaki İspanyol kuvve |
| 22 | Oda Nobunaga | 1 | 4 | 5 | 0 | m-011495\|1568-10-16\|Oda Nobunaga Kyoto'ya girdi, birleşme süreci baş; m-011602\|1575-06-29\|Nagashino Savaşı: Nobunaga'nın tüfekli piyadesi ; m-011723\|1582-06-21\|Honnō-ji Vakası: Nobunaga suikaste kurban gitti; m-011540\|1571-09-30\|Nobunaga, Enryaku-ji manastırını yakıp yıktı |
| 23 | George Washington | 1 | 3 | 18 | 0 | m-018229\|1942-01-01\|Birleşmiş Milletler Beyannamesi: Mihver'e karşı ; m-017816\|1927-02-18\|Kanada Washington'a ilk elçisini gönderdi; ABD K; m-018003\|1938-01-31\|Dominik-Haiti uzlaşma protokolü Washington'da im |
| 24 | Lala Mustafa Paşa | 1 | 3 | 10 | 0 | m-011655\|1578-08-24\|Tiflis'in Lala Mustafa Paşa tarafından fethi; m-038739\|1570-07-03\|Osmanlı donanması Larnaka körfezine demirledi — ; m-011658\|1578-10-05\|Derbend halkının Lala Mustafa Paşa'ya bağlılık a |
| 25 | Wallenstein | 1 | 3 | 8 | 0 | m-033883\|1630-01-01\|Regensburg Kurfürstentag'ı: Wallenstein'ın görev; m-033887\|1632-04-13\|Wallenstein'ın imparatorluk ordusunun başına yen; m-012330\|1634-02-25\|Wallenstein'ın öldürülmesi |
| 26 | Toyotomi Hideyoshi | 1 | 3 | 8 | 0 | m-011834\|1592-05-23\|Hideyoshi Kore'yi işgal etti — Ming müdahale ett; m-011780\|1588-08-29\|Hideyoshi \"Kılıç Avı\" fermanını çıkardı; m-011927\|1598-09-18\|Hideyoshi öldü, Kore'den çekilme başladı |
| 27 | Wellington Dükü | 1 | 3 | 7 | 0 | m-038976\|1812-07-22\|Salamanca Savaşı: Wellington Marmont'u yendi; m-038972\|1810-09-27\|Bussaco Savaşı: Wellington Masséna'yı durdurdu; m-038980\|1813-10-07\|Bidasoa geçişi: Wellington İspanya'dan Fransa'ya |
| 28 | Nelson | 1 | 3 | 7 | 0 | m-014348\|1798-08-01\|Nil Savaşı — Nelson Fransız donanmasını imha ett; m-038957\|1801-04-02\|Kopenhag Muharebesi: Parker-Nelson filosu Danima; m-014496\|1805-10-21\|Trafalgar Savaşı — Nelson'ın zaferi |
| 29 | Jeanne d'Arc | 1 | 3 | 3 | 0 | m-009454\|1429-05-08\|Jeanne d'Arc'ın Orléans kuşatmasını kaldırması; m-009484\|1431-05-30\|Jeanne d'Arc'ın Rouen'de yakılması; m-009483\|1431-05-30\|Jeanne d'Arc İngiliz nüfuzundaki mahkemede yakıl |
| 30 | Mustafa Kemal Atatürk | 1 | 2 | 18 | 0 | m-017464\|1919-05-19\|Mustafa Kemal Samsun'da — Millî Mücadele; m-018029\|1938-11-10\|Mustafa Kemal Atatürk İstanbul'da vefat etti |
| 31 | Savoyalı Eugen | 1 | 2 | 9 | 0 | m-013033\|1697-09-11\|Zenta zaferi — Prens Eugen'in yükselişi; m-013269\|1717-08-18\|Belgrad'ın ikinci kez kaybı — Prens Eugen'in kuş |
| 32 | Tarık bin Ziyad | 1 | 2 | 7 | 0 | m-038223\|0711-04-28\|Târık b. Ziyâd Cebelitârık'a çıktı: Endülüs feth; m-038879\|1713-07-13\|Utrecht Barışı (Britanya-İspanya) — Cebelitarık  |
| 33 | Ludendorff | 1 | 2 | 7 | 0 | m-034346\|1916-08-29\|Falkenhayn'ın yerine Hindenburg ve Ludendorff 3.; m-034405\|1923-11-08\|Hitler-Ludendorff (Birahane) Darbesi: Münih'te B |
| 34 | Tokugawa Ieyasu | 1 | 2 | 6 | 0 | m-011962\|1600-10-21\|Sekigahara Savaşı: Tokugawa Ieyasu üstünlüğü kes; m-012002\|1603-03-24\|Tokugawa Ieyasu, Edo'da şogunluğunu kurdu |
| 35 | Gazi Osman Paşa | 1 | 2 | 3 | 0 | m-016136\|1877-12-10\|Plevne'nin düşüşü — Gazi Osman Paşa teslim oldu; m-016127\|1877-07-19\|Plevne savunmasının başlaması: Gazi Osman Paşa'n |
| 36 | Francisco Pizarro | 1 | 1 | 7 | 0 | m-038716\|1541-06-26\|Francisco Pizarro Lima'da suikastla öldürüldü |
| 37 | Kutuzov | 1 | 1 | 5 | 0 | m-014646\|1811-07-04\|Rusçuk Muharebesi ve Kutuzov'un Rusçuk'u yıkıp T |
| 38 | San Martín | 1 | 1 | 4 | 1 | m-038998\|1822-09-20\|San Martín Peru'daki Koruyucu yetkilerinden çeki |
| 39 | Jül Sezar | 1 | 1 | 2 | 0 | m-000964\|-0057-01-0\|Caesar Sabis'te Belgae'yi yendi — Gallia Belgica |
| 40 | MacArthur | 1 | 1 | 2 | 0 | m-018389\|1944-10-20\|MacArthur'un kuvvetleri Leyte'ye çıktı; Filipinl |
| 41 | Scipio Africanus | 1 | 1 | 1 | 0 | m-000825\|-0208-01-0\|Scipio Yeni Kartaca'yı (Cartagena) ele geçirdi |
| 42 | Alp Arslan | 1 | 1 | 1 | 0 | m-004672\|1063-01-01\|Selçuklu Sultanı Alp Arslan Tiflis'i ele geçirdi |
| 43 | Montgomery | 1 | 1 | 1 | 0 | m-038502\|1267-09-29\|Montgomery Barışı ve Marlborough Statüsü — Llywe |
| 44 | Leonidas | 1 | 1 | 1 | 0 | m-038149\|-0479-09-1\|Termopilai Savaşı: Kserkses geçidi Leonidas'ın b |
| 45 | Liman von Sanders | 2 | 45 | 293 | 1 | m-008171\|1329-01-01\|İzmir Liman Kalesi'nin (Aşağı Kale) fethi; m-008200\|1332-01-01\|Amda Sion Zeyla' limanını ve Evfât topraklarının; m-008359\|1344-10-28\|İzmir Liman Kalesi'nin Haçlılar tarafından alınm; m-008395\|1347-01-01\|Kefe'den taşınan Kara Ölüm'ün Cenova limanına gi |
| 46 | Mihai Viteazul | 2 | 12 | 35 | 0 | m-007292\|1259-01-01\|Mihail Palaiologos İznik'te imparator taç giydi;; m-007375\|1261-08-15\|VIII. Mihail Palaiologos Ayasofya'da taç giydi; m-007680\|1282-12-11\|VIII. Mihail Palaiologos öldü, II. Andronikos ta; m-008184\|1330-07-28\|Velbujd Savaşı: Bulgar Çarı Mihail öldü, Köstend |
| 47 | Mısır: Mehmed Ali / İbrahim Paşa | 2 | 10 | 26 | 0 | m-015338\|1841-05-24\|Ferman: Mısır valiliğinin Kavalalı ailesine irsî; m-015399\|1846-01-01\|Masavva ve Sevâkin'in Kavalalı Mehmed Ali Paşa'y; m-015485\|1849-08-02\|Kavalalı Mehmed Ali Paşa'nın ölümü; m-015170\|1833-05-06\|Kütahya Uzlaşması (sözlü) — Suriye ve Adana Kava |
| 48 | Sinan Paşa (Yemen/Tunus) | 2 | 9 | 20 | 0 | m-011201\|1551-08-15\|Sinan Paşa'nın donanması Trablus'u fethetti; m-011589\|1574-08-24\|Sinan Paşa ve Kılıç Ali Paşa Tunus'u kesin olara; m-011530\|1571-03-01\|Sinan Paşa'nın büyük seferiyle isyan bastırıldı,; m-011475\|1567-04-01\|Yemen isyanı ve Koca Sinan Paşa'nın Yemen seferi |
| 49 | Tokhtamysh/Edigü | 2 | 9 | 16 | 0 | m-008765\|1380-01-01\|Toktamış, Kalka boyunda Mamay'ı yendi — yirmi yı; m-008804\|1382-08-26\|Toktamış Moskova'yı hile ile alıp yaktı — haraç ; m-008934\|1391-06-01\|Kunduzca (Kondurça) Savaşı — Timur, Toktamış'ı i; m-009039\|1399-01-01\|Edigü Mirza, Toktamış ve Litvanya ordusunu yendi |
| 50 | Uluç Ali (Kılıç Ali Paşa) | 2 | 6 | 13 | 0 | m-011589\|1574-08-24\|Sinan Paşa ve Kılıç Ali Paşa Tunus'u kesin olara; m-011492\|1568-06-27\|Kılıç (Uluç) Ali Cezayir beylerbeyi oldu; m-011497\|1569-01-01\|Uluç Ali Paşa'nın Tunus'u alışı — Hafsî-İspanyol; m-038747\|1572-06-13\|Yeniden kurulan Osmanlı donanması Kılıç Ali Paşa |
| 51 | Oruç Reis | 2 | 6 | 8 | 0 | m-010639\|1517-01-01\|Oruç Reis şehri İspanyol işgalinden kurtardı; m-010675\|1518-01-01\|Oruç Reis Tilimsân'dan çıkışta şehid düştü; m-010492\|1510-01-01\|Oruç ve Hızır reisler Hafsî sultanından Halkulvâ; m-010637\|1517-01-01\|Oruç Reis Tilimsân'ı zaptetti |
| 52 | Gedik Ahmed Paşa | 2 | 5 | 13 | 0 | m-010006\|1475-06-06\|Gedik Ahmed Paşa komutasındaki Osmanlı donanması; m-009992\|1474-01-01\|Kayseri'de Osmanlı idaresi kuruldu: Gedik Ahmed ; m-009996\|1474-01-01\|Gedik Ahmed Paşa Karamanoğulları'nı sona erdirdi; m-038638\|1479-01-01\|Gedik Ahmed Paşa Kefalonya, Zanta ve Ayamavra'yı |
| 53 | Timurtaş / Bohemund | 2 | 4 | 8 | 0 | m-005117\|1100-01-01\|Gümüştegin Gazi Antakya Prinkepsi Bohemund'u pus; m-005224\|1108-01-01\|Bohemund, Antakya için Bizans imparatoruna vasal; m-005458\|1130-01-01\|II. Bohemund Dânişmendlilerle savaşta öldü; m-005810\|1161-01-01\|Antakya prinkepsi Renaud de Châtillon Nûreddin'e |
| 54 | Potemkin | 2 | 4 | 7 | 0 | m-014011\|1782-10-01\|General Potemkin, Kırım'ın fiilî Rus işgalini ba; m-014116\|1789-11-14\|Bender Kalesi'nin Potemkin'e teslimi; m-014170\|1791-10-16\|Potemkin'in ölümü — Yaş görüşmelerinin Rus taraf; m-016683\|1905-06-27\|Potemkin Zırhlısı isyanı |
| 55 | Kutuz | 2 | 3 | 9 | 0 | m-038492\|1259-11-05\|Kutuz Moğol tehdidi üzerine sultan ilân edildi; m-038494\|1260-10-23\|Baybars Kutuz'u avda öldürdü; m-014646\|1811-07-04\|Rusçuk Muharebesi ve Kutuzov'un Rusçuk'u yıkıp T |
| 56 | Maurits van Oranje | 2 | 3 | 9 | 0 | m-038776\|1618-07-31\|Maurits Utrecht'te waardgelder birliklerini zorl; m-011810\|1591-01-01\|Maurits Hulst'u İspanyollardan aldı; m-011897\|1597-01-01\|Maurits'in seferi Twente'yi (Enschede) Birleşik  |
| 57 | Alba Dükü | 2 | 3 | 7 | 0 | m-011479\|1567-08-22\|Alba Dükü Brüksel'e girdi; m-038748\|1573-07-13\|Haarlem yedi aylık kuşatmadan sonra Alba'nın oğl; m-038749\|1573-12-18\|Alba Dükü Brüksel'den ayrıldı, genel valilikten  |
| 58 | İsmet İnönü | 2 | 3 | 5 | 0 | m-017619\|1921-01-10\|Birinci İnönü Muharebesi: düzenli ordunun ilk za; m-017636\|1921-04-01\|İkinci İnönü Muharebesi: Yunan taarruzunun ikinc; m-011918\|1598-04-09\|Yeni Cami'nin (Eminönü) temelinin atılması |
| 59 | Minamoto no Yoritomo | 2 | 3 | 4 | 0 | m-006022\|1180-01-01\|Genpei Savaşı başladı — Minamoto no Yoritomo Tai; m-006307\|1199-02-09\|Minamoto no Yoritomo öldü; m-006151\|1187-01-01\|Fujiwara no Hidehira öldü — Hiraizumi, Yoritomo' |
| 60 | Miloš Obrenović | 2 | 2 | 5 | 0 | m-014770\|1815-04-23\|İkinci Sırp Ayaklanması (Miloš Obrenović); m-014769\|1815-04-23\|İkinci Sırp İsyanı ve Miloš Obrenović'in başknez |
| 61 | Michiel de Ruyter | 2 | 2 | 4 | 0 | m-038836\|1666-06-11\|Dört Gün Muharebesi başladı: De Ruyter ile Monk ; m-038850\|1672-06-07\|Solebay (Southwold) Muharebesi: De Ruyter İngili |
| 62 | Mamai | 2 | 2 | 4 | 0 | m-008765\|1380-01-01\|Toktamış, Kalka boyunda Mamay'ı yendi — yirmi yı; m-008771\|1380-09-08\|Kulikovo Muharebesi — Mamay'ın ordusu Moskova Kn |
| 63 | Dmitri Donskoy | 2 | 2 | 4 | 0 | m-008771\|1380-09-08\|Kulikovo Muharebesi — Mamay'ın ordusu Moskova Kn; m-008568\|1359-11-13\|Dmitri Donskoy Moskova Büyük Knezi oldu |
| 64 | Zheng He | 2 | 2 | 3 | 0 | m-009178\|1405-07-11\|Zheng He'nin ilk deniz seferi başladı; m-009277\|1414-01-01\|Zheng He'nin dördüncü seferi Hürmüz ve Doğu Afri |
| 65 | Alexander Nevsky | 2 | 2 | 3 | 0 | m-007033\|1242-04-05\|Peipus Gölü Savaşı (Buz Savaşı) — İskender Nevsk; m-038472\|1240-07-15\|Neva Savaşı (Aleksandr Nevski) |
| 66 | Tipu Sultan | 2 | 2 | 2 | 0 | m-014118\|1789-12-29\|Tipu Sultan'ın ordusu Nedumkotta hattına saldırd; m-038952\|1799-05-04\|Seringapatam fırtınayla alındı — Tipu Sultan öld |
| 67 | Jan Žižka | 2 | 2 | 2 | 0 | m-038580\|1422-01-06\|Nebovid (Německý Brod) Muharebesi: Žižka Sigismu; m-038582\|1424-10-11\|Jan Žižka Příbyslav'da vebadan öldü |
| 68 | Tilly | 2 | 1 | 4 | 0 | m-038787\|1626-08-27\|Lutter am Barenberge: Tilly IV. Christian'ı bozg |
| 69 | Amr bin As | 2 | 1 | 3 | 0 | m-038265\|0890-04-25\|Amr b. Leys Abbâsî ordusunu yenip Şîraz’a girdi |
| 70 | Montecuccoli | 2 | 1 | 3 | 0 | m-038858\|1680-10-16\|Raimondo Montecuccoli'nin ölümü |
| 71 | Mahmud Şevket Paşa | 2 | 1 | 3 | 0 | m-016913\|1913-06-11\|Sadrazam Mahmud Şevket Paşa'nın İstanbul'da suik |
| 72 | Kılıç Arslan | 2 | 1 | 1 | 0 | m-005988\|1176-09-17\|II. Kılıçarslan, Myriokephalon'da Bizans'ı yendi |
| 73 | Alessandro Farnese | 2 | 1 | 1 | 0 | m-011122\|1545-08-16\|Parma ve Piacenza Dükalığı kuruldu — Pier Luigi  |
| 74 | Zheng Chenggong (Koxinga) | 2 | 1 | 1 | 0 | m-012644\|1662-02-01\|Koxinga Tayvan'ı Hollandalılardan aldı |
| 75 | Suvorov | 2 | 0 | 4 | 0 | m-013886\|1774-06-25\|Kozluca Bozgunu — Küçük Kaynarca'ya giden yenilg; m-014244\|1794-11-04\|Praga katliamı — Varşova'nın düşüşü; m-014142\|1790-12-22\|İsmail Kalesi'nin düşüşü ve katliamı; m-014067\|1787-08-19\|İkinci Osmanlı-Rus Savaşı başladı (1792'ye dek) |
| 76 | Enver Paşa | 2 | 0 | 4 | 0 | m-016819\|1911-12-01\|Enver Bey direniş karargâhını üstlendi; m-017005\|1914-10-29\|Karadeniz Baskını: Osmanlı donanmasının Rus lima; m-017033\|1914-12-22\|Sarıkamış Harekâtı: Kafkas cephesinde felaket; m-017332\|1918-08-30\|Ahmed Şerîf es-Senûsî Libya'dan ayrılıp İstanbul |
| 77 | Attila | 2 | 0 | 3 | 1 | m-016216\|1881-01-01\|Ruslar Türkmen elini imparatorluklarına kattı; m-016289\|1884-01-02\|I. Mutasa'nın ölümü, Muvanga'nın kral ilân edilm; m-009856\|1463-07-28\|On altı yıllık Osmanlı-Venedik Savaşı'nın başlam |
| 78 | Subutay | 2 | 0 | 1 | 0 | m-038465\|1223-05-31\|Kalka Nehri Savaşı |
| 79 | Moltke | 2 | 0 | 1 | 0 | m-015278\|1839-04-21\|Osmanlı ordusu Fırat'ı geçti |
| 80 | Zhukov | 2 | 0 | 1 | 0 | m-018056\|1939-08-20\|Halhin Gol: Sovyet-Moğol karşı taarruzu Japon-Ma |
| 81 | Eisenhower | 2 | 0 | 1 | 0 | m-018262\|1942-11-08\|Meşale Harekâtı: Müttefikler Fas ve Cezayir kıyı |
| 82 | Yi Sun-sin | 2 | 0 | 1 | 0 | m-011834\|1592-05-23\|Hideyoshi Kore'yi işgal etti — Ming müdahale ett |
| 83 | Themistokles | 2 | 0 | 1 | 0 | m-038150\|-0479-09-2\|Salamis Deniz Savaşı: Yunan donanması Pers filos |
| 84 | Yıldırım Bayezid kumandanı Timurtaş | 3 | 4 | 9 | 0 | m-005371\|1122-11-19\|Necmeddin İlgazi vefat etti, Timurtaş tahta çıkt; m-005640\|1147-01-01\|Malabadi (Silvan) Köprüsü Timurtaş tarafından ya; m-008654\|1369-01-01\|Timurtaş Bey Tunca vadisinde Kızılcaağaç Yenices; m-005498\|1134-01-01\|Zengî ile Artuklu Timurtaş Âmid'i kuşattı, şehir |
| 85 | Bagration | 3 | 3 | 8 | 0 | m-018333\|1944-07-03\|Kızıl Ordu Minsk'i geri aldı — Bagration Harekât; m-018328\|1944-06-26\|Vitebsk Kızıl Ordu'ca kurtarıldı — Bagration Har; m-018329\|1944-06-28\|Mogilev Kızıl Ordu'ca kurtarıldı — Bagration Har |
| 86 | Hyder Ali | 3 | 3 | 4 | 0 | m-013722\|1761-01-01\|Haydar Ali, Meysûr'da fiilî iktidarı ele geçirdi; m-013975\|1780-01-01\|İkinci Anglo-Mysore Savaşı'nda Haydar Ali, İngil; m-014013\|1782-12-07\|Haydar Ali öldü, yerine oğlu Tîpû Sultan geçti |
| 87 | Hung-wu/Zhu Yuanzhang | 3 | 2 | 3 | 0 | m-008641\|1368-01-23\|Zhu Yuanzhang, Hongwu unvanıyla imparator ilan e; m-008532\|1356-04-10\|Zhu Yuanzhang Nanjing'i ele geçirdi |
| 88 | Minamoto no Yoshitsune | 3 | 1 | 2 | 0 | m-006151\|1187-01-01\|Fujiwara no Hidehira öldü — Hiraizumi, Yoritomo' |
| 89 | Hetman Żółkiewski | 3 | 1 | 2 | 0 | m-012192\|1620-10-07\|Cecora (Ţuţora) bozgunu — Hatman Żółkiewski öldü |
| 90 | Stefan cel Mare | 3 | 0 | 5 | 0 | m-010004\|1475-01-10\|Boğdan'da Racova (Vaslui) bozgunu; m-018287\|1943-08-28\|Kral III. Boris öldü, naipler konseyi kuruldu; m-010024\|1476-07-01\|Eminek Mirza komutasındaki Kırım birliği Boğdan'; m-009622\|1445-01-01\|Kalas ilk kez bir Boğdan voyvodası belgesinde an |
| 91 | Knez Lazar | 3 | 0 | 5 | 0 | m-008902\|1389-06-15\|I. Kosova Savaşı — Sırp Krallığı Osmanlı tâbiiye; m-008898\|1389-06-15\|I. Kosova Savaşı — I. Murad'ın şehadeti; m-008523\|1355-12-20\|Duşan'ın ani ölümü, imparatorluğun parçalanması ; m-008851\|1386-01-01\|Bosna'ya ilk Osmanlı akınları |
| 92 | Batu Han | 3 | 0 | 4 | 0 | m-038469\|1237-12-21\|Ryazan Moğollarca alındı ve yıkıldı; m-038474\|1240-12-06\|Kiev Moğollarca alındı; m-008990\|1395-01-01\|Timur'un seferleri Saray'ı ve Altın Orda şehirle; m-006979\|1239-03-03\|Moğol baskını Pereyaslavl'ı yıktı; knezlik bağım |
| 93 | Gonzalo de Córdoba | 3 | 0 | 4 | 0 | m-010406\|1503-12-29\|Garigliano Savaşı — İspanya'nın Napoli'yi kesin ; m-010999\|1537-08-01\|Hunza'nın zaptı — zaque Quemuenchatocha'nın yeni; m-010775\|1523-07-25\|San Sebastián de Colima kuruldu — Yeni İspanya'n; m-011043\|1539-08-06\|Tunja İspanyol şehri olarak yeniden kuruldu |
| 94 | Jan Zamoyski | 3 | 0 | 4 | 0 | m-011646\|1578-06-01\|Kochanowski'nin Yunan Elçilerinin Uğurlanması'ı ; m-011686\|1580-04-10\|Zamość kuruldu — ideal Rönesans şehri; m-011850\|1594-01-01\|Zamość Akademisi kuruldu; m-011687\|1580-04-10\|Zamość'ın kuruluş (lokasyon) belgesi |
| 95 | Bertrand du Guesclin | 3 | 0 | 4 | 0 | m-008656\|1369-03-23\|Montiel — I. Pedro öldürüldü, Trastámara hanedan; m-008628\|1366-04-05\|Trastámaralı Enrique Burgos'ta (Las Huelgas) Kas; m-008635\|1367-04-03\|Nájera Savaşı — Kara Prens'in desteğiyle I. Pedr; m-008613\|1364-05-16\|Cocherel yenilgisi — II. Carlos'un Fransa'daki g |
| 96 | Janos Zrinyi / Nikola Zrinski | 3 | 0 | 4 | 0 | m-011464\|1566-09-07\|Sigetvár Kuşatması ve Kanuni'nin ölümü; m-038852\|1673-03-03\|Macaristan'da anayasal yönetimin askıya alınması; m-012867\|1685-10-15\|Tököli'nin Varad'da tutuklanması — Orta Macar Kr; m-012915\|1688-01-17\|Munkács (Mukacheve) kalesinin üç yıllık kuşatma  |
| 97 | Enrico Dandolo | 3 | 0 | 3 | 0 | m-038448\|1202-11-18\|Venedikliler ve Dördüncü Haçlı Seferi ordusu Zad; m-006376\|1203-07-17\|IV. Haçlı Seferi ordusu İstanbul'a girip II. İsa; m-014516\|1806-02-01\|Dalmaçya'nın Fransız idaresine geçişi — Pojun (B |
| 98 | Piyale Paşa | 3 | 0 | 3 | 0 | m-011440\|1565-05-18\|Büyük Malta Kuşatması'nın başlaması; m-011456\|1566-04-14\|Sakız Adası'nın Osmanlı'ya ilhakı — son Ege kolo; m-011374\|1560-05-11\|Cerbe bozgunu — Hristiyan donanmasının imhası |
| 99 | Spinola | 3 | 0 | 3 | 0 | m-010856\|1528-10-01\|Yirmi sekiz 'albergo' — soyluluğun mühendislikle; m-007657\|1281-01-01\|XIII. yüzyıl sonunda Cenova — Batı Akdeniz'in ve; m-008152\|1328-01-01\|Castruccio Castracani öldü — Lucca yabancı senyö |
| 100 | Evrenos Bey | 3 | 0 | 3 | 0 | m-008599\|1363-01-01\|Batı Trakya'ya iniş: Gümülcine'nin fethi; m-009486\|1432-01-01\|Andrea Topya'nın ayaklanması — Orta Arnavutluk't; m-009761\|1455-07-26\|Berat kuşatması bozgunla sona erdi |
| 101 | Arminius | 3 | 0 | 3 | 0 | m-034422\|1930-03-29\|Müller hükûmeti düştü; Hindenburg Heinrich Brüni; m-038778\|1619-04-23\|Dordrecht Sinodu 'Dort Kanonları'nı kabul etti; m-015419\|1847-07-23\|Helmholtz'un enerjinin korunumu ilkesini sunması |
| 102 | Çaka Bey | 3 | 0 | 2 | 0 | m-012224\|1624-01-01\|Musul ve Kerkük'ün Safevî eline geçmesi — Bağdat; m-005006\|1091-04-29\|Levunion Savaşı: Aleksios, Kumanlarla birlikte P |
| 103 | Condé (Büyük Condé) | 3 | 0 | 2 | 0 | m-012440\|1643-05-19\|Rocroi Savaşı — İspanyol piyadesinin efsanesi kı; m-012439\|1643-05-19\|Rocroi Savaşı — İspanyol piyade üstünlüğünün kır |
| 104 | Rumyantsev | 3 | 0 | 2 | 0 | m-013830\|1770-08-01\|Kartal (Kagul) Ovası Bozgunu; m-014070\|1788-01-01\|Rus Ukrayna ordusunun Mogilev'de Dinyester'i geç |
| 105 | Blücher | 3 | 0 | 2 | 0 | m-014787\|1815-06-18\|Waterloo Savaşı — Napolyon'un kesin yenilgisi; m-014634\|1810-12-01\|Napolyon Lübeck'i Fransız İmparatorluğu'na kattı |
| 106 | Sucre | 3 | 0 | 2 | 0 | m-014947\|1824-12-09\|Ayacucho Savaşı — Güney Amerika'da İspanyol egem; m-039003\|1823-09-01\|Bolívar Lima'ya geldi: İspanyol Valiliği'ne karş |
| 107 | Robert Clive | 3 | 0 | 2 | 0 | m-013690\|1757-06-23\|Plasi Savaşı: İngiliz Doğu Hindistan Şirketi Ben; m-013689\|1757-06-23\|Plassey Savaşı — Doğu Hindistan Şirketi Bengal'i |
| 108 | Fevzi Çakmak | 3 | 0 | 2 | 0 | m-015290\|1839-07-14\|Osmanlı donanmasının Mısır'a teslimi; m-015289\|1839-07-14\|Donanmanın İskenderiye'ye teslimi |
| 109 | Cemal Paşa | 3 | 0 | 2 | 0 | m-017043\|1915-01-14\|Birinci Kanal Harekâtı — Osmanlı'nın Süveyş'e ta; m-017042\|1915-01-14\|Birinci Kanal Harekâtı: Süveyş'e Sina çölü üzeri |
| 110 | Musa bin Nusayr | 3 | 0 | 1 | 0 | m-038223\|0711-04-28\|Târık b. Ziyâd Cebelitârık'a çıktı: Endülüs feth |
| 111 | Godefroy de Bouillon | 3 | 0 | 1 | 0 | m-016059\|1874-12-16\|Yeni Burgtheater'in temel atılması |
| 112 | Maurice de Saxe | 3 | 0 | 1 | 0 | m-013594\|1745-05-11\|Fontenoy Muharebesi — Fransa Avusturya Hollandas |
| 113 | Schwarzenberg | 3 | 0 | 1 | 0 | m-011917\|1598-03-29\|Yanıkkale'nin (Győr) kaybı |
| 114 | Radetzky | 3 | 0 | 1 | 0 | m-015471\|1849-03-23\|Novara Savaşı yenilgisi — Carlo Alberto'nun taht |
| 115 | Yue Fei | 3 | 0 | 1 | 0 | m-005572\|1141-01-01\|Shaoxing Antlaşması — Song, Huai nehri sınırını  |
| 116 | Karadorđe | 3 | 0 | 1 | 0 | m-014466\|1804-02-14\|Birinci Sırp Ayaklanması başladı (Kara Yorgi) |
| 117 | Miloš Obilić | 3 | 0 | 1 | 0 | m-008898\|1389-06-15\|I. Kosova Savaşı — I. Murad'ın şehadeti |
| 118 | Hacı İlbey / Lala Şahin | 3 | 0 | 1 | 0 | m-008536\|1357-01-01\|Süleyman Paşa döneminde Trakya ilerleyişi: Malka |
| 119 | Mihaloğlu Ali Bey | 3 | 0 | 1 | 0 | m-009257\|1412-01-01\|Mûsâ Çelebi İnceğiz'de Çelebi Mehmed'i geri püsk |
| 120 | Hadım Sinan / Hersekzade | 3 | 0 | 1 | 0 | m-010628\|1516-12-21\|Gazze (Han Yûnus) Muharebesi: Canbirdi Gazâlî'ni |
| 121 | Georgios Maniakes | 3 | 0 | 1 | 0 | m-004387\|1031-01-01\|Bizans Urfa'ya yerleşti, Mervânî kuşatması sonuç |

## 3. SADRAZAM / İKİNCİ KİŞİ — yabancı ülkeler (kraldan sonra gelen: vezir, başbakan, kardinal-başbakan, hâcib, mayor of palace…)
Not: aynı bölümde bazı modern başbakanlar/dışişleri de var; "ikinci kişi" tanımı sınır vakalarında yazım oturumuna bırakıldı.

Aday 53 · öncelik 1/2/3 = 15/15/23

| # | Aday | Ö | b | n | kart | Bağlanacak maddeler (kimlik\|gün\|başlık) |
|---|---|---|---|---|---|---|
| 1 | Stalin | 1 | 5 | 12 | 0 | m-018259\|1942-08-23\|Stalingrad Muharebesi — Alman 6. Ordusu Volga'ya; m-018602\|1953-03-05\|Stalin öldü; m-018270\|1943-02-02\|Stalingrad'da Alman 6. Ordusu teslim oldu; m-034527\|1952-03-10\|Stalin Notu: tarafsız birleşik Almanya teklifi |
| 2 | Nizamülmülk | 1 | 5 | 7 | 0 | m-038385\|1092-10-14\|Nizâmülmülk bir Bâtınî fedâîsi tarafından öldürü; m-013359\|1724-01-01\|Nizamülmülk Haydarâbâd Nizamlığı'nı fiilen bağım; m-013619\|1748-05-21\|Nizâmülmülk Âsafcâh öldü, Haydarabad'da taht müc; m-013377\|1725-01-01\|Bâbürlü sarayı Nizâmülmülk'ü resmen Dekken valil |
| 3 | Bismarck | 1 | 3 | 22 | 0 | m-015770\|1862-09-23\|Bismarck'ın Prusya Başbakanı olması; m-034219\|1870-07-13\|Ems Telgrafı: Bismarck kısaltılmış Emser Depesch; m-016417\|1890-03-20\|Bismarck'ın görevden alınması |
| 4 | Churchill | 1 | 3 | 9 | 0 | m-018095\|1940-05-10\|Winston Churchill başbakan oldu, tüm partilerin ; m-018198\|1941-08-14\|Atlantik Bildirgesi: Roosevelt ve Churchill sava; m-018267\|1943-01-14\|Kazablanka Konferansı: Roosevelt ve Churchill Fa |
| 5 | Cavour | 1 | 3 | 6 | 0 | m-015534\|1852-11-04\|Cavour'un başbakan olması; m-015648\|1858-07-21\|Plombières görüşmesi — Cavour-Napolyon III gizli; m-015741\|1861-06-06\|Cavour'un ölümü |
| 6 | Mussolini (Duce) | 1 | 2 | 6 | 0 | m-017717\|1922-10-28\|Roma Yürüyüşü — Mussolini'nin iktidara gelişi; m-018281\|1943-07-25\|Faşist Büyük Konsey Mussolini'yi düşürdü; Kral o |
| 7 | Robert Walpole | 1 | 2 | 5 | 0 | m-013313\|1721-01-01\|Robert Walpole ilk Başbakan sayıldı; m-038901\|1742-02-22\|Robert Walpole başbakanlıktan istifa etti |
| 8 | Kardinal Richelieu | 1 | 2 | 4 | 0 | m-012225\|1624-04-29\|Richelieu'nün kral başdanışmanı olması; m-012430\|1642-12-04\|Richelieu'nün ölümü |
| 9 | Metternich | 1 | 1 | 6 | 0 | m-015437\|1848-03-13\|Mart Devrimi ve Metternich'in düşüşü |
| 10 | Kardinal Mazarin | 1 | 1 | 3 | 0 | m-012635\|1661-03-09\|Mazarin'in ölümü ve XIV. Louis'nin şahsi saltana |
| 11 | Colbert | 1 | 1 | 3 | 1 | m-012827\|1683-09-06\|Colbert'in ölümü |
| 12 | Disraeli | 1 | 1 | 3 | 0 | m-016081\|1875-11-25\|Disraeli Süveyş Kanalı hisselerini satın aldı |
| 13 | Olivares Kontu-Dükü | 1 | 1 | 3 | 0 | m-012235\|1626-01-01\|Kont-Dük Olivares'in \"Silah Birliği\" (Unión de |
| 14 | Oxenstierna | 1 | 1 | 3 | 0 | m-012314\|1632-11-16\|Axel Oxenstierna naipliği fiilen başladı |
| 15 | Lloyd George | 1 | 1 | 2 | 0 | m-016761\|1909-04-29\|Lloyd George'un Halkın Bütçesi |
| 16 | Manuel Palaiologos Kantakouzenos | 2 | 4 | 9 | 0 | m-008398\|1347-02-02\|Kantakuzenos başkente girdi — iç savaş bitti; m-008438\|1349-01-01\|Mora Despotluğu'nun kuruluşu — Manuel Kantakuzen; m-008325\|1341-06-15\|Umur Bey'in Kantakuzenos'un başlıca destekçisi o; m-008503\|1354-01-01\|VI. İoannis Kantakuzenos tahttan çekildi |
| 17 | Kardinal Wolsey | 2 | 4 | 4 | 0 | m-038686\|1518-10-02\|Londra Antlaşması — Wolsey'in 'evrensel barış' d; m-038681\|1515-12-24\|Wolsey Lord Chancellor (Başkançılar) oldu; m-038696\|1521-08-25\|Bruges Antlaşması — Wolsey İmparator V. Karl'la ; m-038680\|1515-09-10\|Papa X. Leo Wolsey'i kardinal yaptı |
| 18 | Bedr el-Cemali | 2 | 3 | 8 | 0 | m-008060\|1318-01-01\|Bedreddin İbrâhim Bey, Lârende'yi başkent yapıp ; m-009314\|1416-05-01\|Şeyh Bedreddin isyanı; m-014511\|1806-01-01\|Kuzeni Bedr b. Seyf bertaraf edildi |
| 19 | Pombal Markisi | 2 | 3 | 6 | 0 | m-013671\|1755-11-02\|Pombal, Lizbon'un yeniden inşasını üstlendi; m-038919\|1777-01-01\|I. José öldü, Pombal düştü (Şubat 1777) — 800 ka; m-013861\|1772-08-28\|Coimbra Üniversitesi Pombal reformuyla yeniden y |
| 20 | Rașid ed-Din | 2 | 3 | 6 | 0 | m-038519\|1298-01-01\|Reşîdüddin Fazlullah vezir tayin edildi; m-007984\|1310-01-01\|Reşîdüddin Fazlullāh Câmiu't-tevârîh'i tamamlayı; m-038532\|1318-07-17\|Reşîdüddin Fazlullah idam edildi |
| 21 | Simon de Montfort | 2 | 3 | 5 | 0 | m-038498\|1264-05-14\|Lewes Savaşı — Simon de Montfort III. Henry'yi y; m-038499\|1265-01-20\|Montfort Parlamentosu — şövalyelerle ve burglarl; m-038500\|1265-08-04\|Evesham Savaşı — Montfort öldü, baron hareketi ç |
| 22 | Oldenbarnevelt | 2 | 2 | 5 | 0 | m-012181\|1619-05-13\|Johan van Oldenbarnevelt Lahey'de idam edildi; m-038777\|1619-02-20\|Oldenbarnevelt yirmi dört kişilik özel mahkeme ö |
| 23 | Yaroslav / Boris Godunov | 2 | 1 | 8 | 0 | m-011914\|1598-01-17\|Rurik hanedanı sona erdi, Boris Godunov çar seçi |
| 24 | Johan de Witt | 2 | 1 | 4 | 0 | m-012740\|1672-08-20\|De Witt kardeşler Lahey'de linç edildi — Felaket |
| 25 | Kardinal Cisneros | 2 | 1 | 3 | 0 | m-010484\|1509-05-17\|Oran'ın İspanya'ya düşüşü — Kardinal Cisneros'un |
| 26 | Talleyrand | 2 | 0 | 1 | 0 | m-014778\|1815-06-09\|Viyana Kongresi Nihaî Senedi'nin imzalanması |
| 27 | Thomas Cromwell | 2 | 0 | 1 | 0 | m-010973\|1536-01-01\|Manastırların kapatılması başladı |
| 28 | Gladstone | 2 | 0 | 1 | 0 | m-016350\|1886-04-08\|Birinci Ev Yönetimi (Home Rule) Yasa Tasarısı |
| 29 | Ibn Hamdun / El-Mansur (Hacip) | 2 | 0 | 1 | 0 | m-007454\|1266-08-24\|Mari Bozgunu — Memlük akını Kilikya'yı yakıp yık |
| 30 | Mayor of the Palace: Pepin of Herstal | 2 | 0 | 1 | 0 | m-007639\|1281-01-01\|Papalık — XIII. yüzyıl sonunda Orta İtalya'daki  |
| 31 | Cevher es-Sıkıllı | 3 | 2 | 8 | 1 | m-008338\|1343-01-01\|Devlet iflası — taç mücevherleri Venedik'e rehin; m-010956\|1535-01-01\|Gucerât Sultanı Bahadır Şah Çitor'u aldı; kalede |
| 32 | İbn Hubeyra / Fazl b. Sehl | 3 | 2 | 5 | 0 | m-003480\|0921-06-21\|Halife Muktedir'in elçilik heyeti (İbn Fadlân da; m-014363\|1799-01-01\|Muhammed Fadl Dârfûr sultanı oldu |
| 33 | Molotov | 3 | 1 | 7 | 0 | m-018057\|1939-08-23\|Molotov-Ribbentrop Paktı ve gizli protokol: Doğu |
| 34 | Zhang Juzheng | 3 | 1 | 2 | 0 | m-011556\|1572-07-19\|Wanli İmparatoru tahta çıktı, Zhang Juzheng refo |
| 35 | Seneca | 3 | 1 | 2 | 0 | m-013971\|1779-08-29\|Newtown muharebesi: Sullivan seferi Cayuga ve Se |
| 36 | Lord Salisbury | 3 | 1 | 1 | 0 | m-038382\|1086-08-01\|Salisbury Yemini — bütün toprak sahipleri Kral W |
| 37 | Wang Anshi | 3 | 1 | 1 | 0 | m-004732\|1069-01-01\|Wang Anshi'nin 'Yeni Politikalar' reformu başlad |
| 38 | Li Hongzhang | 3 | 0 | 5 | 0 | m-015750\|1862-01-01\|Kendini Güçlendirme Hareketi (Yangwu) başladı; m-016493\|1895-04-17\|Şimonoseki Antlaşması imzalandı; m-016496\|1895-04-17\|Şimonoseki Antlaşması imzalandı — Tayvan Japonya; m-015822\|1865-01-01\|Jiangnan Tersanesi ve Cephanesi kuruldu |
| 39 | Gorchakov | 3 | 0 | 3 | 0 | m-015547\|1853-07-03\|Rus ordusunun Prut'u geçip Memleketeyn'i (Eflak-; m-016073\|1875-05-07\|St. Petersburg Antlaşması — Sahalin'in tamamı Ru; m-011840\|1593-01-01\|Pelım kalesi kuruldu |
| 40 | Chamberlain | 3 | 0 | 3 | 0 | m-011932\|1599-01-01\|Globe Tiyatrosu açıldı — Shakespeare'in oyunları; m-018095\|1940-05-10\|Winston Churchill başbakan oldu, tüm partilerin ; m-018047\|1939-03-31\|İngiltere Polonya'nın bağımsızlığına güvence ver |
| 41 | Necker | 3 | 0 | 2 | 0 | m-014105\|1789-07-14\|Bastille'in düşüşü — Fransız Devrimi'nin başlang; m-013884\|1774-05-10\|XVI. Louis'nin tahta çıkışı |
| 42 | Godoy | 3 | 0 | 2 | 0 | m-014571\|1808-03-19\|Aranjuez Ayaklanması — IV. Carlos tahttan çekild; m-014261\|1795-07-22\|Basel Barışı — Fransa ile savaş sona erdi |
| 43 | Zeng Guofan | 3 | 0 | 2 | 0 | m-015750\|1862-01-01\|Kendini Güçlendirme Hareketi (Yangwu) başladı; m-015812\|1864-07-19\|Nanjing geri alındı — Taiping İsyanı bastırıldı |
| 44 | Ito Hirobumi | 3 | 0 | 2 | 0 | m-016394\|1889-02-11\|Meiji Anayasası kabul edildi; m-015997\|1871-12-23\|Iwakura Heyeti, Batı'yı incelemek üzere yola çık |
| 45 | Kaunitz | 3 | 0 | 1 | 0 | m-013674\|1756-01-01\|Renversement des alliances — Fransa ile ittifak |
| 46 | Hardenberg | 3 | 0 | 1 | 0 | m-014663\|1812-03-11\|Prusya'da Yahudi Emansipasyon Fermanı |
| 47 | Castlereagh | 3 | 0 | 1 | 0 | m-014777\|1815-06-09\|Viyana Kongresi sona erdi |
| 48 | Palmerston | 3 | 0 | 1 | 0 | m-015788\|1863-07-06\|Kuzey Bölgesi Yeni Güney Galler'den Güney Avustr |
| 49 | Menshikov | 3 | 0 | 1 | 0 | m-015547\|1853-07-03\|Rus ordusunun Prut'u geçip Memleketeyn'i (Eflak- |
| 50 | Witte | 3 | 0 | 1 | 0 | m-038805\|1647-12-26\|De With'in Hollanda filosu Bahia ve Pernambuco'y |
| 51 | Turgot | 3 | 0 | 1 | 0 | m-013884\|1774-05-10\|XVI. Louis'nin tahta çıkışı |
| 52 | Léon Blum | 3 | 0 | 1 | 0 | m-017974\|1936-09-09\|Fransa-Suriye Antlaşması imzalandı (Fransa onayl |
| 53 | Asquith | 3 | 0 | 1 | 0 | m-016831\|1912-04-11\|Üçüncü Ev Yönetimi Yasası sunuldu |

## 4. OSMANLI SADRAZAMLARI (data/kisiler*.js dizini)

Aday 19 · öncelik 1/2/3 = 5/6/8

| # | Aday | Ö | b | n | kart | Bağlanacak maddeler (kimlik\|gün\|başlık) |
|---|---|---|---|---|---|---|
| 1 | Mahmud Paşa | 1 | 6 | 9 | 0 | m-014250\|1795-01-01\|Kara Mahmud Paşa Kruse Savaşı'nda öldü, doğu Zet; m-014046\|1785-01-01\|Buşatlı Kara Mahmud Paşa Karadağ'ı tam kontrol a; m-014913\|1822-07-24\|Dramalı Mahmud Paşa karargâhını Argos'ta kurdu; m-014915\|1822-08-06\|Dramalı Mahmud Paşa Argos'tan geri çekilmeye baş |
| 2 | Sokullu Mehmed Paşa | 1 | 5 | 15 | 0 | m-011203\|1551-09-07\|Sokullu Mehmed Paşa Tuna'yı geçti — Erdel savaşı; m-011444\|1565-06-29\|Sokullu Mehmed Paşa sadrazamlığa yükseldi; m-011674\|1579-10-12\|Sokullu Mehmed Paşa suikaste uğrayıp öldürüldü; m-011618\|1577-01-01\|Drina (Sokullu Mehmed Paşa) Köprüsü'nün tamamlan |
| 3 | Midhat Paşa | 1 | 5 | 12 | 0 | m-015815\|1864-10-01\|Midhat Paşa Tuna Vilâyeti valisi oldu — reform d; m-016110\|1877-02-05\|Midhat Paşa'nın sadrazamlıktan azli ve sürgünü; m-015922\|1869-01-01\|Midhat Paşa'nın Bağdat valiliği ve aşiret iskânı; m-015982\|1871-04-20\|Midhat Paşa'nın Necid seferi: Lahsâ'da Osmanlı h |
| 4 | Köprülüzâde Fâzıl Ahmed Paşa | 1 | 3 | 7 | 0 | m-038834\|1666-05-15\|Köprülüzâde Fâzıl Ahmed Paşa Girit seferine çıkt; m-012637\|1661-11-01\|Köprülüzâde Fâzıl Ahmed Paşa'nın sadrazamlığa at; m-038835\|1666-05-15\|Köprülüzâde Fâzıl Ahmed Paşa Girit seferine çıkt |
| 5 | Damad Ali Paşa | 1 | 3 | 5 | 0 | m-013245\|1715-09-07\|Mora'nın kaybı — Damad Ali Paşa harekâtı; m-013254\|1716-08-05\|Varadin (Petrovaradin) Bozgunu — Damad Ali Paşa'; m-038883\|1715-11-11\|Sadrazam Damad Ali Paşa Mora seferini bitirip Ed |
| 6 | Köprülü Mehmed Paşa | 2 | 2 | 12 | 0 | m-012583\|1656-09-14\|Köprülü Mehmed Paşa'nın şartlı kabulle sadrazaml; m-012584\|1656-10-01\|Kadızadeliler hareketinin Köprülü Mehmed Paşa ta |
| 7 | Alemdar Mustafa Paşa | 2 | 2 | 7 | 0 | m-014575\|1808-07-19\|Alemdar Mustafa Paşa ordusuyla İstanbul'a girdi; m-014582\|1808-11-16\|Alemdar Mustafa Paşa'nın ölümü |
| 8 | Merzifonlu Kara Mustafa Paşa | 2 | 2 | 6 | 0 | m-012773\|1676-11-05\|Merzifonlu Kara Mustafa Paşa'nın sadrazamlığa at; m-012837\|1683-12-25\|Merzifonlu Kara Mustafa Paşa'nın idamı |
| 9 | Âlî Paşa | 2 | 2 | 5 | 0 | m-015993\|1871-09-07\|Sadrazam Âlî Paşa'nın vefatı: Tanzimat kadrosunu; m-016250\|1882-05-30\|Yûsuf Hasan eş-Şellâlî Paşa'nın ordusu Kadîr'de  |
| 10 | Nevşehirli Damad İbrahim Paşa | 2 | 2 | 4 | 0 | m-013277\|1718-05-09\|Nevşehirli Damad İbrahim Paşa'nın sadrazamlığı; m-013421\|1730-10-01\|Nevşehirli Damad İbrahim Paşa'nın idamı |
| 11 | Baltacı Mehmed Paşa | 2 | 1 | 5 | 0 | m-013193\|1711-07-21\|Baltacı Mehmed Paşa ve Çariçe Katerina rivayeti |
| 12 | Çandarlı Halil Paşa | 3 | 1 | 1 | 0 | m-009734\|1453-06-01\|Çandarlı Halil Paşa'nın azli ve idamı |
| 13 | Amcazâde Hüseyin Paşa | 3 | 1 | 1 | 0 | m-013089\|1702-01-01\|Naîmâ vakanüvis olarak tarihini Amcazâde Hüseyin |
| 14 | Kemankeş Kara Mustafa Paşa | 3 | 1 | 1 | 0 | m-012385\|1638-12-24\|Kemankeş Kara Mustafa Paşa sadrazam oldu — mali  |
| 15 | Damad İbrâhim Paşa | 3 | 0 | 2 | 0 | m-013277\|1718-05-09\|Nevşehirli Damad İbrahim Paşa'nın sadrazamlığı; m-013421\|1730-10-01\|Nevşehirli Damad İbrahim Paşa'nın idamı |
| 16 | Reşid Mehmed Paşa | 3 | 0 | 2 | 0 | m-015157\|1832-12-21\|Konya Meydan Muharebesi — Osmanlı sadrazamının e; m-015156\|1832-12-21\|Konya Meydan Muharebesi: sadrazam esir düştü |
| 17 | Koca Hüsrev Paşa | 3 | 0 | 2 | 0 | m-015289\|1839-07-14\|Donanmanın İskenderiye'ye teslimi; m-015197\|1834-07-08\|Redif-i Asâkir-i Mansûre teşkilatı kuruldu |
| 18 | Hadım Ali Paşa | 3 | 0 | 1 | 0 | m-010513\|1511-07-02\|Şahkulu İsyanı — Teke yöresinden Sivas'a uzanan  |
| 19 | Mustafa Reşid Paşa | 3 | 0 | 1 | 0 | m-015294\|1839-11-03\|Tanzimat Fermanı |

Kronolojide adı geçmeyen (ölçüm: 0 eşleşme; kart yalnız Emre isterse): Çandarlı Hayreddin Paşa; Pargalı İbrahim Paşa; İvazzâde Halil Paşa; Hüseyin Avni Paşa; Mütercim Rüşdü Paşa; Said Efendi

## 5. VEZİR/PAŞA (dizin)

Aday 6 · öncelik 1/2/3 = 4/1/1

| # | Aday | Ö | b | n | kart | Bağlanacak maddeler (kimlik\|gün\|başlık) |
|---|---|---|---|---|---|---|
| 1 | Sinan Paşa | 1 | 9 | 20 | 0 | m-011201\|1551-08-15\|Sinan Paşa'nın donanması Trablus'u fethetti; m-011589\|1574-08-24\|Sinan Paşa ve Kılıç Ali Paşa Tunus'u kesin olara; m-011530\|1571-03-01\|Sinan Paşa'nın büyük seferiyle isyan bastırıldı,; m-011475\|1567-04-01\|Yemen isyanı ve Koca Sinan Paşa'nın Yemen seferi |
| 2 | Gedik Ahmed Paşa | 1 | 5 | 13 | 0 | m-010006\|1475-06-06\|Gedik Ahmed Paşa komutasındaki Osmanlı donanması; m-009992\|1474-01-01\|Kayseri'de Osmanlı idaresi kuruldu: Gedik Ahmed ; m-009996\|1474-01-01\|Gedik Ahmed Paşa Karamanoğulları'nı sona erdirdi; m-038638\|1479-01-01\|Gedik Ahmed Paşa Kefalonya, Zanta ve Ayamavra'yı |
| 3 | Kavalalı Mehmed Ali Paşa | 1 | 4 | 9 | 0 | m-015399\|1846-01-01\|Masavva ve Sevâkin'in Kavalalı Mehmed Ali Paşa'y; m-015485\|1849-08-02\|Kavalalı Mehmed Ali Paşa'nın ölümü; m-015484\|1849-08-02\|Kavalalı Mehmed Ali Paşa'nın ölümü; m-014932\|1824-01-01\|Hac ziyareti — Kavalalı Mehmed Ali Paşa tarafınd |
| 4 | Lala Mustafa Paşa | 1 | 3 | 10 | 0 | m-011655\|1578-08-24\|Tiflis'in Lala Mustafa Paşa tarafından fethi; m-038739\|1570-07-03\|Osmanlı donanması Larnaka körfezine demirledi — ; m-011658\|1578-10-05\|Derbend halkının Lala Mustafa Paşa'ya bağlılık a |
| 5 | Bıyıklı Mehmed Paşa | 2 | 1 | 6 | 0 | m-010616\|1516-08-24\|Bıyıklı Mehmed Paşa Musul, Sincar ve İmâdiye'yi  |
| 6 | Tiryâki Hasan Paşa | 3 | 0 | 1 | 0 | m-011960\|1600-10-20\|Kanije'nin fethi |

Kronolojide adı geçmeyen (ölçüm: 0 eşleşme; kart yalnız Emre isterse): Lala Şâhin Paşa; Hafız Mehmed Paşa

## 6. DİZİNDE KAYITLI KOMUTANLAR (Osmanlı)

Aday 16 · öncelik 1/2/3 = 4/5/7

| # | Aday | Ö | b | n | kart | Bağlanacak maddeler (kimlik\|gün\|başlık) |
|---|---|---|---|---|---|---|
| 1 | Hasan Paşa | 1 | 10 | 25 | 0 | m-011845\|1593-06-22\|Sisak (Kulpa) bozgunu — Bosna beylerbeyi Hasan P; m-014055\|1786-06-09\|Cezayirli Gazi Hasan Paşa'nın Mısır'a gönderilme; m-011110\|1544-01-01\|Barbaros'un oğlu Hasan Paşa Cezayir beylerbeyi o; m-011315\|1557-01-01\|Hasan Paşa kuşatılan Tilimsân'ı Faslılardan kurt |
| 2 | İbrâhim Paşa | 1 | 8 | 38 | 0 | m-015126\|1831-10-31\|İbrâhim Paşa'nın Suriye'ye girmesi — Birinci Mıs; m-014819\|1818-01-01\|İbrâhim Paşa'nın Vehhâbî seferinin ardından emir; m-014953\|1825-02-24\|İbrâhim Paşa'nın Mora'ya çıkması; m-015125\|1831-10-31\|İbrâhim Paşa Suriye'ye girdi — birinci kriz başl |
| 3 | Süleyman Paşa | 1 | 6 | 24 | 0 | m-011021\|1538-08-04\|Hadım Süleyman Paşa'nın Aden-Diu seferi; m-008536\|1357-01-01\|Süleyman Paşa döneminde Trakya ilerleyişi: Malka; m-008547\|1357-09-01\|Rumeli fâtihi Süleyman Paşa'nın ölümü; m-038633\|1474-07-15\|Hadım Süleyman Paşa İşkodra'yı kuşattı |
| 4 | Halil Paşa | 1 | 3 | 8 | 0 | m-009734\|1453-06-01\|Çandarlı Halil Paşa'nın azli ve idamı; m-012091\|1610-01-01\|Kaptanıderyâ Halil Paşa'nın daveti; m-012169\|1618-09-10\|Serav (Pul-i Şikeste) bozgunu — Halil Paşa'nın İ |
| 5 | Humbaracı Ahmed Paşa | 2 | 2 | 4 | 0 | m-013426\|1731-01-01\|Humbaracı Ahmed Paşa (Bonneval) Humbaracı Ocağı'; m-013444\|1733-06-01\|Humbaracı Ahmed Paşa'nın topçu ocağını ıslahı |
| 6 | Gazi Osman Paşa | 2 | 2 | 3 | 0 | m-016136\|1877-12-10\|Plevne'nin düşüşü — Gazi Osman Paşa teslim oldu; m-016127\|1877-07-19\|Plevne savunmasının başlaması: Gazi Osman Paşa'n |
| 7 | Tosun Paşa | 2 | 1 | 5 | 0 | m-014650\|1811-09-03\|Hicaz seferinin başlaması — Tosun Paşa Yenbu'ya  |
| 8 | Mustafa Kemal Paşa | 2 | 0 | 12 | 0 | m-017544\|1920-04-23\|Türkiye Büyük Millet Meclisi'nin açılışı; m-017702\|1922-08-26\|Büyük Taarruz'un başlaması; m-017705\|1922-08-30\|Başkumandanlık Meydan Muharebesi — Kütahya'nın k; m-017756\|1923-10-29\|Cumhuriyet'in ilanı |
| 9 | Kâzım Karabekir Paşa | 2 | 0 | 5 | 0 | m-017447\|1919-04-12\|İngilizler Kars'ın denetimini Ermenistan'a bırak; m-017287\|1918-03-12\|Kâzım Karabekir'in kış harekâtı: Erzurum ile bir; m-017288\|1918-03-12\|Erzurum'un kurtuluşu; m-017598\|1920-10-30\|Kars'ın kurtuluşu — Doğu Cephesi Kars'a girdi |
| 10 | Turahanoğlu Ömer Bey | 3 | 1 | 1 | 0 | m-009773\|1456-06-04\|Turahanoğlu Ömer Bey'in Atina'yı alması |
| 11 | Enver Paşa | 3 | 0 | 4 | 0 | m-016819\|1911-12-01\|Enver Bey direniş karargâhını üstlendi; m-017005\|1914-10-29\|Karadeniz Baskını: Osmanlı donanmasının Rus lima; m-017033\|1914-12-22\|Sarıkamış Harekâtı: Kafkas cephesinde felaket; m-017332\|1918-08-30\|Ahmed Şerîf es-Senûsî Libya'dan ayrılıp İstanbul |
| 12 | Fahreddin Paşa | 3 | 0 | 3 | 0 | m-017135\|1916-06-10\|Şerif Hüseyin isyanı; m-017148\|1916-07-27\|Yenbu'nun Şerif Hüseyin kuvvetlerine kaybı; m-017434\|1919-01-10\|Medine'nin teslimi |
| 13 | Fevzi Paşa | 3 | 0 | 2 | 0 | m-015290\|1839-07-14\|Osmanlı donanmasının Mısır'a teslimi; m-015289\|1839-07-14\|Donanmanın İskenderiye'ye teslimi |
| 14 | Hernán Cortés | 3 | 0 | 1 | 1 | m-010737\|1521-08-13\|Tenochtitlan'ın düşüşü — Aztek İmparatorluğu'nun |
| 15 | Evrenos Bey | 3 | 0 | 1 | 0 | m-008599\|1363-01-01\|Batı Trakya'ya iniş: Gümülcine'nin fethi |
| 16 | İsmet Paşa | 3 | 0 | 1 | 0 | m-017636\|1921-04-01\|İkinci İnönü Muharebesi: Yunan taarruzunun ikinc |

Kronolojide adı geçmeyen (ölçüm: 0 eşleşme; kart yalnız Emre isterse): Karl Dönitz; Pedro de Alvarado; Vicente Yáñez Pinzón; José de San Martín; Paşa Yiğit Bey; Gazi Ahmed Muhtar Paşa; Edhem Paşa; İsmâil Kâmil Paşa; Mehmed Nâmık Paşa; Abdülkâdir el-Cezâirî

## 7. DİZİNDE KAYITLI YABANCI KOMUTANLAR

Aday 32 · öncelik 1/2/3 = 4/4/24

| # | Aday | Ö | b | n | kart | Bağlanacak maddeler (kimlik\|gün\|başlık) |
|---|---|---|---|---|---|---|
| 1 | Andrea Doria | 1 | 5 | 16 | 0 | m-010852\|1528-09-12\|Andrea Doria'nın anayasa reformu; m-010853\|1528-09-12\|Andrea Doria'nın anayasası — oligarşik cumhuriye; m-011380\|1560-11-25\|Andrea Doria'nın ölümü — kurucu neslin sonu; m-011013\|1538-01-01\|Herseknovi (Castelnuovo) Andrea Doria tarafından |
| 2 | Don Juan | 1 | 5 | 9 | 0 | m-038831\|1663-06-08\|Ameixial Savaşı — Portekiz Avusturyalı Don Juan'; m-011577\|1573-10-10\|Don Juan de Austria'nın Tunus'u geri alışı — İne; m-038753\|1578-01-31\|Gembloux Muharebesi: Don Juan isyancı Felemenk o; m-011977\|1601-10-03\|Don Juan del Águila komutasındaki İspanyol kuvve |
| 3 | Vasco da Gama | 1 | 4 | 13 | 0 | m-010295\|1498-04-07\|Vasco da Gama'nın Mombasa önüne gelmesi — Portek; m-010298\|1498-05-20\|Vasco da Gama Hindistan'a ulaştı; m-010299\|1498-05-20\|Vasco da Gama, Kalikut'a ulaştı — Hindistan'a de; m-010315\|1499-01-01\|Vasco da Gama'nın Makdişu saldırısının başarısız |
| 4 | Francesco Morosini | 1 | 3 | 8 | 0 | m-038819\|1657-08-30\|Francesco Morosini deniz başkomutanı seçildi; m-038860\|1684-03-11\|Francesco Morosini Venedik'in kaptan-ı derya (ca; m-038870\|1694-01-06\|Francesco Morosini Nauplia'da öldü |
| 5 | Prens Eugen | 2 | 2 | 7 | 0 | m-013033\|1697-09-11\|Zenta zaferi — Prens Eugen'in yükselişi; m-013269\|1717-08-18\|Belgrad'ın ikinci kez kaybı — Prens Eugen'in kuş |
| 6 | Alba Dükü | 2 | 2 | 5 | 0 | m-011479\|1567-08-22\|Alba Dükü Brüksel'e girdi; m-038749\|1573-12-18\|Alba Dükü Brüksel'den ayrıldı, genel valilikten  |
| 7 | Nuno da Cunha | 2 | 2 | 4 | 0 | m-010849\|1528-01-02\|Mombasa sultanının Nuno da Cunha'ya karşı 5000 y; m-038701\|1526-01-01\|Nuno da Cunha Portekiz Hindistanı valisi oldu |
| 8 | Francisco Pizarro | 2 | 1 | 5 | 0 | m-038716\|1541-06-26\|Francisco Pizarro Lima'da suikastla öldürüldü |
| 9 | Martim Afonso de Sousa | 3 | 1 | 2 | 0 | m-038705\|1531-01-01\|Martim Afonso de Sousa Brezilya'nın ilk kraliyet |
| 10 | Baron de Tott | 3 | 1 | 2 | 0 | m-013862\|1772-10-01\|Baron de Tott öncülüğünde kısa ömürlü topçuluk o |
| 11 | Piet Heyn | 3 | 1 | 1 | 0 | m-038788\|1628-09-08\|Matanzas Körfezi: Piet Heyn İspanyol gümüş filos |
| 12 | Târık b. Ziyâd | 3 | 1 | 1 | 0 | m-038223\|0711-04-28\|Târık b. Ziyâd Cebelitârık'a çıktı: Endülüs feth |
| 13 | Raimondo Montecuccoli | 3 | 1 | 1 | 0 | m-038858\|1680-10-16\|Raimondo Montecuccoli'nin ölümü |
| 14 | Nuno Álvares Pereira | 3 | 1 | 1 | 0 | m-008827\|1384-04-06\|Atoleiros Savaşı — Nuno Álvares Pereira Kastilya |
| 15 | Bartolomeu Dias | 3 | 1 | 1 | 0 | m-010171\|1488-01-01\|Bartolomeu Dias, Ümit Burnu'nu dolaştı |
| 16 | Sultan Atraş | 3 | 1 | 1 | 0 | m-017783\|1925-01-01\|Suriye'de Sultan Atraş önderliğinde Büyük Dürzî  |
| 17 | Jan Žižka | 3 | 1 | 1 | 0 | m-038582\|1424-10-11\|Jan Žižka Příbyslav'da vebadan öldü |
| 18 | Afonso de Albuquerque | 3 | 0 | 4 | 0 | m-010502\|1510-11-25\|Goa'nın fethi — Estado da Índia'nın başkenti; m-010515\|1511-08-10\|Malaka'nın Portekizlilerce alınması; m-010577\|1515-04-01\|Portekiz, Hürmüz Boğazı kıyılarındaki hâkimiyeti; m-010446\|1507-01-01\|Portekiz, Uman kıyı şehirlerini işgale başladı |
| 19 | Wellington Dükü | 3 | 0 | 3 | 0 | m-014698\|1813-06-21\|Vitoria Savaşı — Fransızlar İspanya'dan sürüldü; m-014786\|1815-06-18\|Waterloo Savaşı — Napolyon kesin olarak yenildi; m-015016\|1827-10-20\|Navarin Deniz Savaşı — Osmanlı-Mısır donanması b |
| 20 | Amiral Nelson | 3 | 0 | 3 | 0 | m-014348\|1798-08-01\|Nil Savaşı — Nelson Fransız donanmasını imha ett; m-014496\|1805-10-21\|Trafalgar Savaşı — Nelson'ın zaferi; m-014497\|1805-10-21\|Trafalgar Deniz Savaşı — Fransız-İspanyol donanm |
| 21 | Robert Clive | 3 | 0 | 2 | 0 | m-013690\|1757-06-23\|Plasi Savaşı: İngiliz Doğu Hindistan Şirketi Ben; m-013689\|1757-06-23\|Plassey Savaşı — Doğu Hindistan Şirketi Bengal'i |
| 22 | General Allenby | 3 | 0 | 2 | 0 | m-017254\|1917-12-09\|Britanya kuvvetleri Kudüs'e girdi; m-017564\|1920-07-01\|Filistin'de İngiliz sivil manda idaresi kuruldu  |
| 23 | Witte Corneliszoon de With | 3 | 0 | 1 | 0 | m-038805\|1647-12-26\|De With'in Hollanda filosu Bahia ve Pernambuco'y |
| 24 | Mûsâ b. Nusayr | 3 | 0 | 1 | 0 | m-038223\|0711-04-28\|Târık b. Ziyâd Cebelitârık'a çıktı: Endülüs feth |
| 25 | Maurits van Nassau | 3 | 0 | 1 | 0 | m-011957\|1600-07-02\|Nieuwpoort Muharebesi |
| 26 | Ras Alula | 3 | 0 | 1 | 0 | m-039137\|1887-01-26\|Dogali Savaşı — Habeşler İtalyan kuvvetini yok e |
| 27 | Sir Robert Napier | 3 | 0 | 1 | 0 | m-039081\|1868-01-07\|Napier'in Britanya seferi ordusu Zula'ya (Annesl |
| 28 | Pedro Álvares Cabral | 3 | 0 | 1 | 0 | m-010347\|1500-04-22\|Cabral filosu Hindistan yolunda Brezilya kıyısın |
| 29 | Diego de Almagro | 3 | 0 | 1 | 0 | m-038715\|1538-04-26\|Las Salinas Savaşı: Almagro yenildi |
| 30 | Sir John Moore | 3 | 0 | 1 | 0 | m-038968\|1809-01-16\|La Coruña Savaşı: Moore öldü, İngiliz ordusu tah |
| 31 | Hunyadi Yanoş | 3 | 0 | 1 | 0 | m-009653\|1448-10-17\|II. Kosova Savaşı |
| 32 | General Townshend | 3 | 0 | 1 | 0 | m-017088\|1915-09-26\|Kûtülamâre'nin İngiliz işgali |

Kronolojide adı geçmeyen (ölçüm: 0 eşleşme; kart yalnız Emre isterse): Abdurrahman el-Gâfikī; Aleksios Strategopoulos; Cornelis Janszoon Speelman; Jan Willem Janssens; Franz Conrad von Hötzendorf; Esedüddin Şîrkûh; Lamoraal Egmont; Abel Janszoon Tasman; Johan Maurits van Nassau-Siegen; Michiel de Ruyter; Maarten Harpertszoon Tromp; Publius Cornelius Scipio Africanus; Hannibal Barca; Gaius Marius; Lucius Cornelius Sulla Felix; Gnaeus Pompeius Magnus; Gaius Iulius Caesar; Marcus Licinius Crassus; Marcus Antonius; Marcus Vipsanius Agrippa; David Komnenos; Belisarios; Narses; Ioannes Kourkouas; Bardas Phokas; Bardas Skleros; Konstantin Petrovich von Kaufmann; Mihail Dmitriyeviç Skobelev; Mihail Grigoryeviç Çernyayev; Mihail Nikolayeviç Annenkov; Nikolay İvanoviç Grodekov; Flavius Stilicho; I. Alaric; III. Constantius; Flavius Aetius; Flavius Ricimer; Flavius Orestes; Gonzalo Pizarro; Nicolas Jean de Dieu Soult; Charles Cornwallis…

## 8. DİZİNDE KAYITLI DENİZCİLER

Aday 7 · öncelik 1/2/3 = 4/1/2

| # | Aday | Ö | b | n | kart | Bağlanacak maddeler (kimlik\|gün\|başlık) |
|---|---|---|---|---|---|---|
| 1 | Barbaros Hayreddin Paşa | 1 | 6 | 16 | 0 | m-010941\|1534-08-16\|Barbaros Hayreddin Paşa Tunus'u fethetti; m-011004\|1537-11-01\|Barbaros Hayreddin Paşa'nın Kiklad seferi — duka; m-010944\|1534-09-22\|Barbaros Hayreddin Paşa Tunus'u ele geçirdi; m-010935\|1534-04-06\|Barbaros Hayreddin Paşa kaptan-ı deryalığa atand |
| 2 | Turgut Reis | 1 | 6 | 14 | 0 | m-011198\|1551-07-14\|Turgut Reis'in Gozo'yu (Gozzo) yağmalaması; m-011224\|1552-08-05\|Ponza'da Turgut Reis'in Doria filosunu bozması; m-011298\|1556-01-01\|Turgut Reis beylerbeyi atandı; m-011442\|1565-06-23\|Trablusgarp Beylerbeyi Turgut Reis Malta kuşatma |
| 3 | Kılıç Ali Paşa | 1 | 4 | 8 | 0 | m-011589\|1574-08-24\|Sinan Paşa ve Kılıç Ali Paşa Tunus'u kesin olara; m-038747\|1572-06-13\|Yeniden kurulan Osmanlı donanması Kılıç Ali Paşa; m-011553\|1572-06-13\|Kılıç Ali Paşa'nın yeniden kurduğu donanma deniz; m-011673\|1579-07-26\|Kılıç Ali Paşa Faş (Poti) Kalesi'ni inşa etti —  |
| 4 | Seydi Ali Reis | 1 | 3 | 3 | 0 | m-011266\|1554-08-25\|Seydi Ali Reis'in Umman açıklarında yenilgisi; m-011246\|1553-12-07\|Seydi Ali Reis'in Hint yolculuğu; m-011311\|1557-01-01\|Seydi Ali Reis'in Mir'âtü'l-Memâlik'i İstanbul'd |
| 5 | James Cook | 2 | 2 | 2 | 0 | m-013946\|1778-01-18\|James Cook Hawaii adalarını gördü — Avrupa ile i; m-013818\|1769-10-09\|James Cook Poverty Bay'e (Gisborne) çıktı — Yeni |
| 6 | Ahmed Fevzi Paşa | 3 | 0 | 2 | 0 | m-015290\|1839-07-14\|Osmanlı donanmasının Mısır'a teslimi; m-015289\|1839-07-14\|Donanmanın İskenderiye'ye teslimi |
| 7 | Müezzinzâde Ali Paşa | 3 | 0 | 1 | 0 | m-011541\|1571-10-07\|İnebahtı (Lepanto) yenilgisi |

Kronolojide adı geçmeyen (ölçüm: 0 eşleşme; kart yalnız Emre isterse): Kemal Reis; Burak Reis

## 9. DİZİNDE KAYITLI HANEDAN

Aday 2 · öncelik 1/2/3 = 1/1/0

| # | Aday | Ö | b | n | kart | Bağlanacak maddeler (kimlik\|gün\|başlık) |
|---|---|---|---|---|---|---|
| 1 | Cem Sultan | 1 | 8 | 13 | 0 | m-010129\|1482-07-29\|Cem Sultan'ın Rodos'a sığınması; m-010103\|1481-05-03\|Fatih'in ölümü — Cem Sultan olayı; m-010106\|1481-06-22\|Yenişehir Muharebesi — Cem Sultan'ın yenilgisi; m-010190\|1489-03-13\|Cem Sultan'ın papalığa devri |
| 2 | Abdülmecid Efendi | 2 | 1 | 2 | 0 | m-017721\|1922-11-17\|VI. Mehmed Vahdeddin'in İstanbul'dan ayrılışı ve |

Kronolojide adı geçmeyen (ölçüm: 0 eşleşme; kart yalnız Emre isterse): Maria Komnene; Theodora Komnene — Despina Hatun, Uzun Hasan'ın eşi; Turhan Hatice Sultan

## KAYNAK OKUNAMADI / BORÇ
Yazılan 25 kart (23.12.2026, 3 alt ajan, hepsi Treccani): hanedan 6 (Medici, Plantagenet, Hohenzollern, Savoia, Tokugawa, Habsburg) · komutan 9 (Andrea Doria, Garibaldi, Savoyalı Eugen, Don Juan de Austria, Selahaddin, Hülâgû, Cengiz Han, Ludendorff, Pizarro) · ikinci kişi 10 (Cavour, Richelieu, Mazarin, Metternich, Olivares, Oxenstierna, Walpole, Lloyd George, Bismarck, Disraeli). Dosyalar: data/ekokuma_kisi_{hanedan,komutan,ikinci}_1223.js.

KAYNAK OKUNAMADI (TDV islamansiklopedisi.org.tr ve Iranica bu makineden HTTP 403; engel aşılmadı; denenmedi ≠ bulunamadı):
- Komutan: Barbaros, Turgut Reis, Baybars, Kara Mustafa, Lala Mustafa, Gazi Osman, Tarık b. Ziyad, Alp Arslan.
- Hanedan: İlhanlılar, Abbasiler, Timurlular, Akkoyunlular, Karakoyunlular, Anadolu Selçukluları, Muvahhidler, Zengiler; Palaiologos (Treccani sayfası boş). Çin/Doğu Asya hanedanları (Qing, Ming, Yuan, Song, Tang) için kaynak denenmedi. Tudor, Romanov: Treccani maddesi kısa, yazılmadı.
- İkinci kişi: Osmanlı sadrazamları (Sokullu, Midhat, Fâzıl Ahmed, Damad Ali) TDV 403; Nizamülmülk Iranica 403.
ÇELİŞKİ ADAYLARI (CELISKI-DEFTERI'ne koordinatör işler): Cavour başbakanlığı Treccani 2 Kasım (yıl bağlamdan 1852) ↔ kronoloji m-015534 1852-11-04; Don Juan Tunus Treccani 1574 ↔ m-011577 1573-10-10; Tokugawa sonu atlas 1867-01-01 ↔ Treccani 1868.
ZAYIF: Lloyd George (kaynak 1934 baskısı, ölüm yılı yok), Disraeli (maddede yazar adı yok), Treccani kurum maddeleri kısa; WebFetch özetinden okundu — örnekleme ile doğrulama önerilir.

2. DALGA (24.12.2026, hepsi Treccani): +18 kart, toplam 43 (hanedan 12, komutan 15, ikinci kişi 16).
Eklenen: Capet, Valois, Hohenstaufen, Stuart, Karolenj, Wittelsbach · Nelson, Hunyadi, Belisarios, Skanderbeg, Kutuzov, Moltke · Talleyrand, Pombal, Cisneros, T. Cromwell, Wolsey, Giolitti (bu 6 kart yayin_adayi:false: yazarsız/eski baskı).
Okunamadı/yazılmadı: Jagelloni, Svevia (Treccani boş), Trastámara, Tudor, Romanov, Borbone (çok kısa), Wellington, Marlborough (yazarsız-zayıf), Kaunitz, W. Pitt (adres bulunamadı); Rurikoğulları, Çin hanedanları, Perikles, Pepin, Colbert denenmedi.
Çelişki adayı: Hunyadi doğum ~1387 (Enc. Italiana) ↔ ~1407 (Treccani online); Skanderbeg ölüm 1467/1468; Cisneros 17 Mayıs 1509 kronoloji ↔ kaynak 16 Mayıs; Pombal deprem 1 Kasım ↔ madde 1755-11-02.

3. DALGA (24.12.2026, Treccani): +18 kart, toplam 61 (hanedan 18, komutan 21, ikinci kişi 22).
Eklenen: Braganza, Vasa, Oldenburg, Orange-Nassau, Normanlar (Hauteville), Anjou · Hannibal, Scipio Africanus, Jeanne d'Arc, Bolívar, Hindenburg, Wallenstein · Kaunitz, W. Pitt (Yaşlı), Castlereagh, Guizot, Colbert, Gladstone.
yayin_adayi:false (yazarsız/kısa/zayıf): Braganza, Vasa, Anjou, Normanlar, Hindenburg, Wallenstein, Castlereagh, Guizot, Colbert, Gladstone.
Okunamadı: Treccani boş/kısa: Ottoni, Rurik, Lüksemburg, Árpád, Hannover (yalnız şehir), Trastámara (yıl yok), Jül Sezar, Leonidas, Perikles (yalnız ölüm yılı); Thiers, Witte, Godunov adresi bulunamadı (denenmedi ≠ yok). Denenmedi: Welf, Salian, Ming/Qing/Tang, Pepin of Herstal.
Çelişki adayları: Bolívar Carabobo 21 Haziran (kaynak) ↔ m-038992 1821-06-29 (Caracas'a giriş; farklı olay, bağlanmadı); Gladstone Home Rule 7 Temmuz (Treccani) ↔ m-016350 1886-04-08; Hindenburg Ağustos 1916 (gün yok).

4. DALGA (24.12.2026, Deutsche Biographie NDB + Treccani): +18 kart, toplam 79 (hanedan 24, komutan 27, ikinci kişi 28). Her ajan 6 kart yazdı (verim düşmedi).
Eklenen: Salier, Welfen, Lüksemburg, Wettin, Hohenlohe, Askanier-Brandenburg · Blücher, Radetzky, Gneisenau, Tilly, Laudon, F. von Wrangel · Pitt Genç, Palmerston, Stein, Witte, Salisbury, Stolypin.
yayin_adayi:false: Askanier-Brandenburg (tek sayfalık 1953 maddesi).
Okunamadı/yazılmadı: Wellington (Treccani boş); Ottonen, Zähringer, Babenberger (NDB maddesi bulunamadı/okunamadı); Hardenberg (imzasız), Clemenceau (yalnız yıl). ODNB, ANB ve Marlborough/Washington/Clive/Tudor DENENMEDİ (≠ bulunamadı).
Çelişki adayları: Laudon Belgrad NDB 8.10.1789 ↔ m-014113 13.10.1789; Wrangel ölüm NDB 1 Kasım ↔ ADB 2 Kasım 1877; Stolypin ölüm kaynak 18 Eylül ↔ m-016801 1911-09-14 (bağlanmadı); Leipzig NDB 16-18 Ekim ↔ kronoloji 19 Ekim; Witte doğum 17 Haziran (kaynak) ↔ başka kaynaklar 28/29 Haziran.
DEVİR NOTU: yönergeler: dosyalar data/ekokuma_kisi_{hanedan,komutan,ikinci}_1223.js, her dalga dosyayı okuyup aynı diziye ekler, 6 kart/ajan, WebFetch özetinden okunduğu için örneklemle doğrulama önerilir. Sonraki adaylar: ODNB (Wellington, Marlborough, Clive, Tudor, Cromwell dışı), NDB (Ottonen, Zähringer, Babenberger), Washington/Lee/Grant (ANB), Dictionnaire (Turenne, Thiers, Clemenceau). İslâm dünyası adayları (TDV/Iranica 403) borçta.

5. DALGA (24.12.2026, 2. oturum; 3 Sonnet ajan): +11 kart, toplam 90. Dosyalar data/ekokuma_kisi_{hanedan,komutan,ikinci}_1224.js (index.html yükleyici satırı YOK; 1223 dosyalarıyla aynı durum, KASA borcu).
Eklenen: hanedan 4 (Ottonen NDB14, Babenberger NDB1 1953, Piasten NDB20, Přemysliden NDB20) · komutan 3 (Washington, Clive, R. E. Lee; Treccani Enc. Italiana) · ikinci kişi 4 (Hardenberg, Bethmann Hollweg, Bülow, Caprivi; NDB). WebFetch özetinden okundu: örneklemle doğrulama önerilir.
Okunamadı: Wellington, Marlborough, Turenne, Condé (Treccani boş); Grant (yazarsız); ODNB/ANB paywall (gövde okunamadı); Zähringer (NDB 28 bulunamadı), Jagiellonen (NDB yok), Struensee (NDB yok). DENENMEDİ: Clemenceau, Thiers, Burghley, Walsingham, Cecil, Sully, Fleury, Choiseul, Pozzo di Borgo, Rurikiden, Tudor.
ÇELİŞKİ ADAYLARI: Washington ölüm günü Treccani içi tutarsız (12 Aralık hastalık / 14 "settembre"); Hardenberg Yahudi emansipasyon fermanı m-014663 1812-03-11 ↔ NDB yalnız 1812; Caprivi Helgoland-Zanzibar NDB 1 Haziran 1890 ↔ ADB 1 Temmuz 1890; Wenceslas ölümü NDB 929/35 ↔ atlas 0935-09-28 (aralık içinde).
DUR KARARI: komutan ajanı 3 kart (<4) verdi; ODNB/ANB bu makineden okunamıyor, TDV/Iranica 403. Sonraki: DBF (Clemenceau, Thiers), HLS, ÖBL; tür başına verim düşük.

KARAR (MACAIR 24.12.2026): 5. dalganın 11 kartı yayin_adayi:false kalır (kaynak WebFetch özetinden okundu, tam metin okunmuş koşulu sağlanmıyor). Yayına almadan önce %20 örneklemle tam metin doğrulaması şart. Yeni dalga başlatılmadı; 2. oturum emekli.
