# BİRLEŞİK-3012, ikinci tur (30.12.2026)

Dal `birlesik-3012`; birinci turun ucu 6d1ef9c51, karşılaştırma tabanı `origin/main` 5647dd887. Koşu, paketleme, damga, çeviri ve yayın kapısı yapılmadı.

## Alınan dallar

- A) site-kodu-3012 3db2f2db1 · devirler-3012 e39067759
- B) gezi-iberya-3012 0ecb7c594 · gezi-kuzey2-3012 82d2fe5c4 · gezi-kurulus-3012 cb0ce74bf · gezi-balkan-3012 b57cfdb56 · postit-umit-3012 c1131ff04 · takili-notlar-3012 676eea4aa · postit-isgal-3012 1670e2113 (postit-opus-3012 f575883e7 bunun içinde)
- C) postit-kasa-3012 6a32ea1ef · postit-havva-3012 c02b3c976 · postit-661-havva 4a768873c · postit-664-havva 5705ba64c · postit-665-havva f04160b70 · postit-654-havva c8dc9d635 · teyit-fransa-havva-3012 708fbaa9e · gezi-fransa-3012 c1ccf7c04 · gezi-lab-3012 b4cac632e · gezi-amerika-3012 4dcdc24e1 · gezi-orta-3012 741bf5e74 · gezi-arap-3012 fe7f9fb15

teyit-fransa-havva ve postit-664 zaten içerideydi. gezi-amerika, gezi-orta, gezi-lab ve postit-isgal iki kez alındı; yukarıdaki SHA alınan uçtur. gezi-amerika bundan sonra ce4158a13 ile ilerledi (yalnız devletler.js, 4 madde kamera odağı); alınmadı.

Alınmayan: gezi-balkan-havva, gezi-dogu-asya, cizim, motor-pencere, postit-emrelic-2912d.

## Çakışma kararları

- `arac/uret_devirler.py`: üç davranış birlikte: `sahip_rengi` + `isgalci_adi` + `GOVDE_KIMLIKLERI` (site-kodu, devirler) ve `isgal_zemini` (gezi-arap, #696). Yalnız sözdizimi sınandı; `devirler.js` üretilmedi.
- `arac/gezi_goruntu.mjs`: kuzey2 sürümü + LAB'ın odak beklemesi.
- Lvov ve Yazlofça: 1918-19 zinciri tek kaldı (ZUNR 1918-11-01 → 1919-07-01, Polonya → 1919-09-10; Lvov'da Polonya işgali 1918-11-22'den). Birleştirmede çiftlenen dört dilim silindi.
- Kremençuk: kurulus kaynağı + gezi-b notu.
- Gdansk 1308-11-13 (UMIT); Płock, Kulm, Gniezno: 1281 öncesi dilim + 1281 sonrası zincir.
- Rostock 1348-07-08; Mecklenburg-Schwerin 1815-06-17.
- Riga 1581-01-14 ve 1621-09-25 (Gregoryen).
- gezi-orta (Baden, Ulm, Biberach, Ravensburg, Saarbrücken, Pomeranya, Slesvig-Holstein, Neubrandenburg, Prenzlau): birleşikteki günlü dilimler kaldı, gezi-orta kaynakları eklendi.
- Lucca 1814-05-04 (koordinatör kararı).
- Terneuzen, Hulst, Roermond ve Belçika kentleri: 1914-18 ve 1940-44 işgalleri tek dizide.
- Mobile ve Biloxi: İspanya 1780 dilimi + Konfedere 1861-65 dilimi birlikte.
- 15 gezgin maddesi: `yer_kon`, `odak_yer`, `ic_not` üçü de kaldı.
- Mısır: Tanis, Feremâ, Eski Kahire 1798-1801 Fransız ve 1882-1922 İngiliz işgali aldı; Talmis yalnız İngiliz (Fransızların Asvan'ın güneyine geçtiği yakın komşuda yok). Hepsi "gün komşudan" beyanlı.

## Sınama (origin/main'e göre) ve düzeltilenler

| Sınama | Sonuç |
|---|---|
| Mükerrer kimlik | 0 |
| Yeni çift anahtar | 0 |
| Ters / sıfır / çakışan / ömür dışı dönem | 0 / 0 / 0 / 0 (4 çakışma düzeltildi) |
| Mükerrer olay | 10 madde birleştirildi: m-032532→m-940503, m-034423→m-930214, m-039614→m-950109, m-200121 ve m-613023→m-950106, m-200122→m-008561, m-200132→m-038574, m-016532→m-039623, m-005674→m-039650, m-007963→m-007962. Silinenin kaynağı `ic_not_birlesim`de |
| Mükerrer nokta (ad + 3 km) | 0 (79 yeni nokta) |
| Bağdat ve bağlı yerler | Akkoyunlu başlangıcı 1469-01-01; 1470'e dönen yok |
| Maddesi olmayan kırılma (`s:`) | main 712 → 684; dalların açtığı 28 gün aşağıda |
| Maddesi olmayan işgal kırılması | main 3 → 3 (gün ölçütü bütün yıllar); 5 madde yazıldı m-991010..014 |
| Evrene taşınan | m-942003, m-039650, m-010154 |
| Tanımsız kimlik | `isg: osmanli` 11 (önceden biliniyor) |
| Savaştan önce başlayan işgal | Ternopil 1914-08-01 → 1914-08-06; 200 yeni işgalin başlangıcına gözle bakıldı, savaştan önce başlayan başka görülmedi |
| DEVRALMA günü uymayan (31 günden çok) | 8 → 0 (Ljubljana, 7 Filistin yeri) |
| Yılı/yeri uymayan `kaynak:` | 374 aday makineyle çıktı, tek tek okunmadı |
| `v:`/`d:` ile `s:` örtüşmesi | main 180 → 184; motor Osmanlı'yı üstte tutar: Atina, Tripoliçe, Arkadia, Luristan, Takht-e Soleymān |

Ayrıca: Bagram 1738-06-01 (Kâbil'e uydu), Metković ve Imotski SHS Devleti dilimi aldı, Haliç maddesi 1918-11-01, 6 yere kayıt düzeyi kaynak, Frösön ve Åland koordinatı karaya alındı (Åland elle seçilen ada içi nokta), `denetle.py`den ölü Verdun istisnası silindi.

## denetle.py

İlk koşu çıkış 1 (dört ihlal). Düzeltme sonrası koşu: **çıkış 2**: ihlal yok, bir soru ölçülemedi (8k, aşağıda). Tavan ve defter değiştirilmedi.

```
Değişmez 8k ✗  ölçülemeyen hat: 154 TAM KÖR (hiçbir günü ölçülmedi) · 94 yarım · 397 (hat,gün) · defter 461 üye
8k YENİ  d1886-angola-almanya-swa-bati¦1886-01-01
8k YENİ  d1886-angola-almanya-swa-dogu¦1886-01-01
```

- `8k`: dal KASA'nın d419e2fad kaydıyla `d1886-angola-almanya-swa` hattını `-bati` ve `-dogu` diye ikiye böldü. Eski ad körlük defterinde `¦1886-01-01` ile zaten kayıtlıydı; yeni iki ad kayıtlı değil. Karar gerekli: defterde eski ad yerine iki yeni ad yazılsın (denetim/DEGISMEZ-0086-kor-defter.json).
- Yalnız-taraf kapanışı 8978 (tavan 7488; main 8278, birinci tur 8749), yıl-temsilî borç 593 (tavan 561; main 580, birinci tur 590). Bloke etmez.

## Elle birleştirilmeyen üretilmiş dosyalar

`paket_*.js`, `paket_kunye.json`, `devletler_harita.js`, `donemler.js`, `devirler.js`, `kronoloji_sira*`: bu turda hiçbiri değişmedi. `index.html`e yalnız iki yeni verinin (661, 665) satırı girdi. Motor dosyaları (`uret_petek`, `renkler`, `girdi`, `motor_onbellek`) değişmedi; `arac/girdi_listesi.py` +1 satır (`yerlesimler_postit_661.js`).

## Maddesi olmayan kırılmalar

- s 0804-01-01 Stade[undefined->frank]; Verden[undefined->frank] || madde: YOK
- s 1296-01-01 Falkirk[iskocya->__BOSLUK__]; Dunkeld[iskocya->__BOSLUK__] || madde: YOK
- s 1314-03-14 Falkirk[__BOSLUK__->iskocya]; Dunkeld[__BOSLUK__->iskocya] || madde: YOK
- s 1370-04-09 Tirmiz[cagatay->timurlu] || madde: YOK
- s 1400-03-01 Bac Ninh (Vu Ninh / Long Bien bolgesi)[tran-hanedani->ho-hanedani] || madde: YOK
- s 1527-06-15 Bac Ninh (Vu Ninh / Long Bien bolgesi)[le-hanedani->mac-hanedani] || madde: YOK
- s 1536-10-30 Frösön (Jämtland)[norvec-kralligi->danimarka]; Sveg (Härjedalen)[norvec-kralligi->danimarka] || madde: YOK
- s 1540-05-17 Rajagriha (Rājgīr)[__BOSLUK__->sur-hanedani] || madde: YOK
- s 1555-07-23 Rajagriha (Rājgīr)[sur-hanedani->__BOSLUK__] || madde: YOK
- s 1573-08-15 Dazaifu[__BOSLUK__->azuchi-momoyama] || madde: YOK
- s 1643-10-11 Xianyang[ming-hanedani->dashun]; Fengxiang (Baoji)[ming-hanedani->dashun]; Feiqiu (Xingping)[ming-hanedani->dashun] || madde: YOK
- s 1644-09-09 Chengdu[ming-hanedani->dashun] || madde: YOK
- s 1644-10-01 Horinger (Shengle)[__BOSLUK__->qing-hanedani]; Pingyang (Linfen)[dashun->qing-hanedani] || madde: YOK
- s 1645-06-08 Jingzhou (Jiangling)[guney-ming->qing-hanedani]; Xuzhou (Pengcheng)[guney-ming->qing-hanedani]; Huangzhou (Zhu)[guney-ming->qing-hanedani] || madde: YOK
- s 1650-09-13 Falkirk[iskocya->__BOSLUK__]; Dunkeld[iskocya->__BOSLUK__] || madde: YOK
- s 1652-02-14 Bamburgh[__BOSLUK__->ingiltere] || madde: YOK
- s 1655-05-20 Spanish Town (Villa de la Vega)[ispanya->ingiltere]; Port Royal[undefined->ingiltere] || madde: YOK
- s 1660-06-08 Falkirk[__BOSLUK__->iskocya]; Bamburgh[ingiltere->__BOSLUK__]; Dunkeld[__BOSLUK__->iskocya] || madde: YOK
- s 1661-01-01 Natashquan[undefined->fransa] || madde: YOK
- s 1680-02-01 Chengdu[san-fan->qing-hanedani] || madde: YOK
- s 1681-12-07 Dali Eski Kenti[san-fan->qing-hanedani] || madde: YOK
- s 1786-07-21 Bac Ninh (Vu Ninh / Long Bien bolgesi)[le-hanedani->tay-son] || madde: YOK
- s 1883-08-25 Bac Ninh (Vu Ninh / Long Bien bolgesi)[nguyen-hanedani->fransiz-cinhindi] || madde: YOK
- s 1902-08-06 Xapuri[undefined->bolivya-cumhuriyeti] || madde: YOK
- s 1902-11-20 Kapsama 363 · Palo Blanco kuzeybatısı[undefined->arjantin-cumhuriyeti]; Kapsama 363 · Laguna Brava batısı[undefined->arjantin-cumhuriyeti]; Kapsama 363 · Arizaro tuz gölü çevresi[undefined->arjantin-cumhuriyeti]; Kapsama 363 · Agua Negra kuzeyi[un
- s 1932-03-09 Jolbon (Huanren)[cin-cumhuriyeti->mancukuo]; Tonghua[cin-cumhuriyeti->mancukuo] || madde: YOK
- s 1936-07-18 Cangas[ispanya->__BOSLUK__] || madde: YOK
- s 1936-07-19 Albarrasin (Albarracín)[ispanya->__BOSLUK__] || madde: YOK

## Bekleyen ikizler (silinmedi)

m-014414/415/416 · m-013336/337 · m-014745/746 · m-018187/188 · m-008367/369/370 · m-038678/010548 · m-010560/561 · m-007888/892 (gün farklı: 07-01, 07-11) · m-017558/970103 ve künye ikizleri.

## Çeviri bekleyen maddeler (135; dil başına aynı, 34 dil)

- `OLAYLAR_2S0920:1517-04-15:0` II. Âmir San'a yakınında öldürüldü — Tâhirî Devleti çöktü, Aden kolu sürdü
- `OLAYLAR_2S0920:1913-08-10:0` Bükreş Antlaşması — Kavala, Drama ve Serez havzası Bulgaristan'dan Yunanistan'a geçti
- `OLAYLAR_2S1019:1345-09-25:0` Stefan Duşan Serez'i Bizans'tan aldı
- `OLAYLAR_2S1019:1375-01-01:0` Feldkirch kontluğu Habsburg Avusturya'sına satıldı
- `OLAYLAR_2S1019:1412-10-30:0` Şibenik yeniden Venedik Cumhuriyeti'nin idaresine girdi
- `OLAYLAR_2S_0919:1343-01-01:1` Stefan Duşan'ın Arnavutluk ilerleyişi — Berat 1343'te düşmüş olabilir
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
- `OLAYLAR_EK10:1912-10-23:0` Şark Ordusu'nun bozgunu ve Çatalca hattına çekiliş — Kumanova yenilgisi
- `OLAYLAR_EK16:1404-06-24:0` Vytautas Smolensk'i aldı — Smolensk Knezliği Litvanya'ya katıldı
- `OLAYLAR_EK16:1558-05-11:0` Narva Ruslarca alındı — Livonya Savaşı'nın ilk büyük şehri
- `OLAYLAR_EK16:1558-07-19:0` Dorpat (Tartu) Ruslarca alındı
- `OLAYLAR_EK16:1561-06-06:0` Reval (Tallinn) İsveç'in himayesine girdi — Kuzey Estonya İsveç'e geçti
- `OLAYLAR_EK16:1581-01-14:0` Hür şehir Riga Lehistan-Litvanya'ya bağlandı
- `OLAYLAR_EK16:1581-09-06:0` İsveç Narva'yı Rusya'dan aldı
- `OLAYLAR_EK16:1625-08-26:0` İsveç Tartu'yu (Dorpat) Lehistan'dan aldı — Livonya Seferi'nin ikinci aşaması
- `OLAYLAR_EK16:1708-09-29:0` Menorka'nın İngiltere-Hollanda kuvvetlerince ele geçirilişi
- `OLAYLAR_EK20:1579-01-01:0` Banten Pakuan'ı aldı; Sunda (Pajajaran) Krallığı sona erdi
- `OLAYLAR_EK20:1620-01-01:0` Sumedang hükümdarı Mataram'a tabi oldu; Priangan Mataram'a bağlandı
- `OLAYLAR_EK20:1645-01-01:0` İsveç Bremen Başpiskoposluğu ile Verden Piskoposluğu topraklarını işgal etti
- `OLAYLAR_EK20:1677-01-01:0` Mataram, Batı ve Orta Priangan'ı antlaşmayla VOC'a bıraktı
- `OLAYLAR_EK20:1681-01-01:0` Cirebon VOC himayesine girdi
- `OLAYLAR_EK20:1705-01-01:0` Mataram bütün Priangan'ı VOC'a bıraktı
- `OLAYLAR_EK20:1712-01-01:0` Danimarka Bremen ve Verden dükalıklarını İsveç'ten aldı
- `OLAYLAR_EK20:1715-01-01:0` Danimarka Bremen ve Verden'i bedel karşılığında Hannover'e bıraktı
- `OLAYLAR_EK3:1687-09-29:0` Atina'nın Venedik'e teslimi (Parthenon üç gün önce patlamıştı)
- `OLAYLAR_EK5:1303-01-01:0` Dimbos zaferi ve ardından Kite'nin alınması
- `OLAYLAR_EK5:1458-01-01:0` Cihan Şah Herat'ı aldı
- `OLAYLAR_EK5:1458-12-01:0` Cihan Şah barışla Herat'tan çekildi
- `OLAYLAR_EK5:1537-03-12:0` Klis Kalesi'nin fethi ve Dalmaçya sancağının kuruluşu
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
- `OLAYLAR_EK5:1775-05-07:0` Bukovina'nın (Kuzey Boğdan) Avusturya'ya terki
- `OLAYLAR_EK5:1871-04-20:0` Midhat Paşa'nın Necid seferinin yola çıkışı
- `OLAYLAR_EK5:1878-07-29:0` Bosna-Hersek'in Avusturya-Macaristan tarafından işgali
- `OLAYLAR_EK5:1920-06-05:0` Reşt'te Gîlân Sovyet Cumhuriyeti ilan edildi
- `OLAYLAR_EK5:1921-10-01:0` Hükümet kuvvetleri Reşt ve Enzelî'yi geri aldı
- `OLAYLAR_EK661:1324-01-01:0` Pfirt (Ferrette) kontluğu evlilik yoluyla Habsburglara geçti
- `OLAYLAR_EK661:1347-01-01:0` Belfort Habsburg yönetimine geçti
- `OLAYLAR_EK661:1824-08-15:0` I. Radama Madagaskar'ın kuzey ucunu Merina yönetimine bağladı
- `OLAYLAR_EK6:1814-04-26:0` Cenova Cumhuriyeti geri getirildi
- `OLAYLAR_EK6:1814-05-04:0` Lucca'da Avusturya yönetimi başladı
- `OLAYLAR_EK6:1815-01-07:0` Cenova Sardinya-Piyemonte Krallığı'na devredildi
- `OLAYLAR_EK6:1821-04-02:0` Argos'un Rum isyancıların eline geçmesi
- `OLAYLAR_EK6:1821-10-05:0` Tripoliçe isyancıların eline geçti
- `OLAYLAR_EK6:1822-06-21:0` Atina Akropolisi isyancılara teslim oldu
- `OLAYLAR_EK6:1828-10-01:0` Patras hisarı teslim edildi, Osmanlı birlikleri çekildi
- `OLAYLAR_EK6:1914-09-02:0` Laon Alman işgaline girdi
- `OLAYLAR_EK6:1914-10-13:0` Lille Alman işgaline girdi
- `OLAYLAR_EK6:1918-10-17:0` Lille ve Laon Alman işgalinden kurtuldu
- `OLAYLAR_EK6:1918-11-30:0` Ren'in sol yakasında İtilaf işgali başladı
- `OLAYLAR_EK6:1926-01-31:0` Köln bölgesi işgalden boşaltıldı
- `OLAYLAR_EK6:1929-11-30:0` Koblenz ve Aachen işgalden boşaltıldı
- `OLAYLAR_EK6:1930-06-30:0` Ren bölgesinde İtilaf işgali sona erdi
- `OLAYLAR_EK6:1944-10-27:0` Alman işgalinin sonu: 's-Hertogenbosch kurtarıldı
- `OLAYLAR_EK6:1945-03-01:0` Alman işgalinin sonu: Roermond kurtarıldı
- `OLAYLAR_EK7:1656-10-01:0` Kadızadeliler hareketinin sadrazam tarafından bastırılması
- `OLAYLAR_EK:1381-06-01:0` Hamîd ilinin satın alınışı: Akşehir ve Beyşehir yöresinin katılışı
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
- `OLAYLAR_OK104:1344-01-01:0` Sırplar Kruja'yı (Akçahisar) ele geçirdi
- `OLAYLAR_ORTACAG_BATI_AVRUPA:1177-09-21:0` Kastilya kralı VIII. Alfonso uzun kuşatmanın ardından Cuenca'yı aldı
- `OLAYLAR_P0057:1891-05-09:0` Britanya, Bechuanaland himayesinin sınırını Chobe ve Zambezi'ye uzattı
- `OLAYLAR_P0057:1914-01-01:0` Kuzey ve Güney Nijerya tek İngiliz sömürgesinde birleştirildi
- `OLAYLAR_P0057:1919-07-24:0` Kızıl Ordu Çelyabinsk'i aldı
- `OLAYLAR_P0057:1919-08-04:0` Kızıl Ordu Troitsk'e girdi
- `OLAYLAR_P0057:1937-11-12:0` Japonlar Şanghay'ı aldı
- `OLAYLAR_P0057:1937-11-19:0` Japonlar Suzhou'yu aldı
- `OLAYLAR_P0057:1937-12-10:0` Japonlar Wuhu'ya girdi
- `OLAYLAR_P0057:1937-12-14:0` Japonlar Yangzhou'yu aldı
- `OLAYLAR_P0057:1937-12-24:0` Japonlar Hangzhou'ya girdi
- `OLAYLAR_P0057:1937-12-27:0` Japonlar Jinan'ı işgal etti
- `OLAYLAR_P0057:1938-01-10:0` Japonlar Qingdao'yu işgal etti
- `OLAYLAR_P0057:1938-02-03:0` Japon denizcileri Yantai'yi işgal etti
- `OLAYLAR_P0057:1938-03-07:0` Japonlar Weihaiwei'yi işgal etti
- `OLAYLAR_P0057:1938-05-19:0` Japonlar Hefei ve Xuzhou'yu aldı
- `OLAYLAR_P0057:1938-07-26:0` Japonlar Jiujiang'ı işgal etti
- `OLAYLAR_P0057:1941-12-16:0` Japonlar Miri ve Seria'ya çıktı
- `OLAYLAR_P0057:1942-01-19:0` Kuzey Borneo Sandakan'da teslim oldu
- `OLAYLAR_P0057:1944-12-21:0` Rimavská Sobota'da Macar yönetimi sona erdi
- `OLAYLAR_P0057:1945-01-28:0` Kızıl Ordu doğu Slovakya şehirlerini aldı
- `OLAYLAR_P0057:1945-06-21:0` Avustralyalılar Seria'yı geri aldı
- `OLAYLAR_P0057:1945-07-20:0` Japonya Hải Phòng ve Đà Nẵng'ı Vietnam hükümetine bıraktı
- `OLAYLAR_P0057:1945-08-16:0` Çin komünist kuvvetleri Weihaiwei'yi aldı
- `OLAYLAR_P0057:1945-08-24:0` Çin komünist kuvvetleri Yantai'yi aldı
- `OLAYLAR_P0057:1945-10-17:0` Avustralya kuvveti Sandakan'a çıktı
- `OLAYLAR_P0057:1945-10-25:0` Qingdao'daki Japon kuvveti teslim oldu
- `OLAYLAR_P0057:1945-12-27:0` Jinan'da Japon teslim töreni
- `OLAYLAR_P0057:1976-07-02:0` Kuzey ve Güney Vietnam resmen birleşti
- `OLAYLAR_P0917DUNYA:1918-02-19:0` Bayburt'un kurtuluşu
- `OLAYLAR_P0917DUNYA:1919-07-13:0` Kızıl Ordu Zlatoust'a girdi
- `OLAYLAR_POSTIT_665:1384-01-01:0` Franş-Konte Burgonya Dükü Cesur Philippe'in eline geçti
- `OLAYLAR_POSTIT_665:1479-01-01:0` XI. Louis Dole'ü işgal etti
- `OLAYLAR_POSTIT_665:1493-05-23:0` Senlis Antlaşması: Franş-Konte Habsburglara bırakıldı
- `OLAYLAR_POSTIT_665:1556-01-01:0` Franş-Konte İspanyol Habsburg koluna geçti
- `OLAYLAR_POSTIT_665:1668-02-14:0` Fransız ordusu Dole'ü aldı
- `OLAYLAR_POSTIT_665:1668-05-02:0` Aix-la-Chapelle Antlaşması: Franş-Konte İspanya'ya iade edildi
- `OLAYLAR_POSTIT_665:1674-06-06:0` Dole Fransızlara teslim oldu

Arayüz: 14 dize; bir kısmı çıkarıcının yakaladığı düzenli ifadedir, çeviri istemez: `# (#) — günü bilinmiyor; hicrî yılın #’e düşen ilk günü` · `# (kaynak yalnız yıl verir)` · `# Haziran # (en geç)` · `# Temmuz # (en geç)` · `# baharı (günü teyitsiz)` · `# sonbaharı (yalnız yıl biliniyor)` · `# yılı sonu (günü bilinmiyor)` · `(?! [A-ZÇĞİÖŞÜÂÎ]))` · `(?![A-Za-zÇĞİıÖŞÜÂÎÛçğöşüâîû])` · `(^|[^A-Za-zÇĞİıÖŞÜÂÎÛçğöşüâîû])` · `Mora (Tripoliçe)` · `Radom (Polonya)` · `Sûr (Tyre) — Lübnan` · `^(?:l[ıiuü])?(?:`

## Ek: bu turda giren yalnız-taraf birimleri

Birinci tur ucu 6d1ef9c51 ile karşılaştırma: 8749 → 8978. Giren 253 (yeni noktadan 105, önceden yer adıyla kapalı olan 0), çıkan 24. İlk 50 (gün sırasıyla):

- 1138-01-01 Gnezno (Gniezno)
- 1138-01-01 Lublin
- 1237-01-01 Cēsis (Wenden)
- 1237-01-01 Elbing (Elbląg)
- 1238-06-07 Narva
- 1282-12-27 Ensisheim (yeni nokta)
- 1340-01-01 Przemyśl (yeni nokta)
- 1349-01-01 Przemyśl (yeni nokta)
- 1402-07-28 Buzău
- 1402-07-28 Bükreş
- 1402-07-28 Calafat
- 1402-07-28 Călărași
- 1402-07-28 Krayova (Craiova)
- 1402-07-28 Kule (Turnu Măgurele)
- 1402-07-28 Kımpulung (Câmpulung)
- 1402-07-28 Oltenița
- 1402-07-28 Piteşti
- 1402-07-28 Rimnik (Râmnicu Vâlcea)
- 1402-07-28 Rimnik-i Sârat (Râmnicu Sărat)
- 1402-07-28 Roșiori de Vede
- 1402-07-28 Slatina
- 1402-07-28 Turnu Severin
- 1402-07-28 Tırgovişte
- 1402-07-28 Tırgu Jiu
- 1402-07-28 Yergöğü (Giurgiu)
- 1402-07-28 Zimnicea
- 1417-01-01 Balçık (Balchik)
- 1417-01-01 Buzău
- 1417-01-01 Bükreş
- 1417-01-01 Calafat
- 1417-01-01 Călărași
- 1417-01-01 Hırsova (Hârșova)
- 1417-01-01 Krayova (Craiova)
- 1417-01-01 Kule (Turnu Măgurele)
- 1417-01-01 Köstence
- 1417-01-01 Küçük Kaynarca
- 1417-01-01 Kımpulung (Câmpulung)
- 1417-01-01 Mangalya (Mangalia)
- 1417-01-01 Maçin
- 1417-01-01 Oltenița
- 1417-01-01 Piteşti
- 1417-01-01 Rimnik (Râmnicu Vâlcea)
- 1417-01-01 Rimnik-i Sârat (Râmnicu Sărat)
- 1417-01-01 Roșiori de Vede
- 1417-01-01 Silistre
- 1417-01-01 Slatina
- 1417-01-01 Tulça (Tulcea)
- 1417-01-01 Turnu Severin
- 1417-01-01 Tutrakan
- 1417-01-01 Tırgu Jiu

## Ek: 8k geometri ölçümü ve kaynak adayları

- Angola hattı: günler, taraflar, sınıf ve sol taraf eskisiyle aynı; geometri aynı DEĞİL. Eski hat 1330,6 km; yeni iki parça 409,7 + 703,9 = 1113,6 km. 15,15°D ile 17,20°D arasındaki yaklaşık 217 km çıkarıldı (post-it #338, Ovambo). Kalan bütün köşeler eski hattın köşeleri; yalnız iki kesim ucu yeni. Bu yüzden körlük defterine dokunulmadı.
- `kaynak:` adayları: `denetim/KAYNAK-ADAY-374.tsv` (374 satır; makine elemesi, hata listesi değil).
