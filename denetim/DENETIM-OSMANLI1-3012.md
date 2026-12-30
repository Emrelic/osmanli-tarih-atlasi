# Denetim: Osmanlı notları 1 (30.12.2026, denetçi DENETÇİ-1, model Fable 5.2)

Ortak: iş `git show`/`git grep` ile commit'ten okundu (`origin/birlesik-3012` = 76507609a; 742/743 için 32907c777).
Yapılmayan: `denetle`, `paketle`, koşu, tarayıcı (harita = "yalnız veri"); veri, not, etiket düzeltilmedi.
TDV ve Iranica'ya istek atılmadı (anayasa §9); yalnız TDV'ye dayanan iddia AÇILAMADI sayıldı.
Kendi indirdiğim kaynaklar repo dışında (oturum scratchpad'i). PDF sayfası ile basılı sayfa ayrı yazıldı.

---

## Not #655 · Alasonya, Yunan işgalinin başı (yazan: KASA, Sonnet alt ajanı; commit c86ef8fca1, birlesik'te: evet)

Soru: işgal `isg f:1912-10-01` savaş başlamadan önceye düşüyor; alınış günü nedir?
Çözüm: `data/yerlesimler_ek29.js` Alasonya `isg f:"1912-10-22"`, `kesinlik:{f:"ay"}`, "en geç gün" beyanı.
Okunan (kendim açtım): Foundation of the Hellenic World, «Foreign Policy 1897-1922», fhw.gr/chronos/13/en/foreign_policy/facts/05.html (imzasız, dipnotsuz kurum sayfası).
AÇILAMADI: TDV alasonya, TDV balkan-savasi (kapalı, denenmedi).

| İddia | Kaynakta okunan; cümle neyi tarihliyor | Katalog | Sınıf | Ağır? |
|---|---|---|---|---|
| Alasonya en geç 22.10.1912'de Yunan işgalinde | FHW: "The Greek troops of Thessaly captured Elassona and on 9/10 October won the first victory in the Battle of Sarantaporo." Gün Sarantaporo muharebesini tarihliyor (eski takvim 9-10 Ekim = 22-23 Ekim G; çevrim bende de 22 çıktı); Alasonya'nın alınışı günsüz, yalnız "önce". | 1, 4 | BEYANSIZ (üst sınır beyanı kayıtta var, ama tek dayanak akademik olmayan imzasız site: `CLAUDE.md` "Teyitsiz kaynaktan veri alınmaz") | evet (① çekirdek Osmanlı toprak kırılması) |
| "TDV: Yunanlıların aldığı ilk şehir; gün yok" | açılmadı | | AÇILAMADI | |

Ölçüm (76507609a): `git grep -i 'Alasonya\|Elassona' data/olaylar*.js data/kronoloji*.js` → Alasonya'yı anan 1912 maddesi yok (yalnız Karaferye maddesinin iç notunda geçiyor). `BORC-DEFTERI.md`de `#655` yok: "alınış günü akademik kaynakta aranmalı" borca yazılmamış.

### Hüküm: YANLIŞ (olgu yanlışlanmadı; dayanak sayılmayan kaynak)
Yazana dönen:
1. 22 Ekim üst sınırı akademik kaynağa bağlanmalı (Sarantaporo 22-23 Ekim G ve Alasonya'nın ondan önce alındığı); asıl alınış günü aranmalı. Bulunamazsa borca "bulunamadı" yazılmalı.
2. Alasonya işgalini anan madde yok; işgalin başı haritada maddesiz kırılma olarak kalıyor.
Doğrulananlar: FHW cümlesi kayıttaki alıntıyla aynı; 9 Ekim (J) = 22 Ekim (G) çevrimi doğru; "en geç gün" mantığı tutarlı.
Borç: alınış günü (denenmedi: TDV; bulunamadı: tek arama, DergiPark'ta Alasonya günü veren makale çıkmadı).

---

## Not #656 · Bilecik, 23 Mart 1921 işgali (yazan: KASA, Sonnet alt ajanı; commit 9dfcdf40cb, birlesik'te: evet)

Soru: 23 Mart 1921 maddesi Bilecik'in işgalini anıyor, haritada işgal yok.
Çözüm: `data/yerlesimler.js` Bilecik `isg:{f:"1921-03-23",t:"1921-04-01",d:"yunanistan"}`; bitiş BEYANLI YAKLAŞIKLIK.
Okunan (kendim açtım): A. Sofuoğlu, T. Bilgin, «Yunan Taarruzu ve Güney Marmara», Millî Mücadele'nin Yerel Tarihi 1918-1923, TÜBA 2022, doi 10.53478/TUBA.978-625-8352-65-8.ch06 (tuba.gov.tr PDF; basılı s. 359 vd.).
AÇILAMADI: TDV milli-mucadele, TDV bilecik (kapalı, denenmedi).

| İddia | Kaynakta okunan; cümle neyi tarihliyor | Katalog | Sınıf | Ağır? |
|---|---|---|---|---|
| İşgalin başı 23.03.1921 | Sofuoğlu-Bilgin, basılı s. 375 (PDF s. 19): "Neticede 24 Mart günü Bilecik Yunanlılar tarafından ikinci defa işgal edildi." Cümle şehrin işgalini tarihliyor. 23 Mart taarruzun başladığı gündür (ilk gün Yenişehir ve İnegöl). Kayıttaki TDV alıntısında da gün "harekete geçerek" fiiline bağlı. | 1 | YANLIŞ (kaynak 24 Mart diyor) | evet (①) |
| İşgalin sonu 01.04.1921 (yaklaşık) | aynı eser, basılı s. 378 dn. 78 (PDF s. 22): "1 Nisan günü, Bilecik coğrafyasından geriye çekilmekte olan Yunanlılar…" Çekilmenin sürdüğü günü tarihliyor, şehrin boşaltıldığı günü değil. | | BEYANLI (kayıtta yaklaşıklık yazılı) | |
| Madde m-017634 (`t:1921-03-23`, `gun:"23-25 Mart 1921"`) | madde aralık veriyor; s. 376: "ilk üç günün sonu itibariyle … Bilecik ve Söğüt'ü işgal etmişti." Aralıkla tutuyor. | | VAR | |

Ölçüm: 8-9 Ocak 1921 birinci işgali kayıtta yok (aynı eser, PDF s. 11: "8-9 Ocak günü … Pazarcık-Karaköy-Bilecik-Söğüt mıntıkalarının tamamını işgal etmiş"); yazan "açık kalan" demiş ama `BORC-DEFTERI.md`de `#656` yok.

### Hüküm: YANLIŞ: işgal günü 23 değil 24 Mart 1921
Yazana dönen:
1. `isg f` 1921-03-24 olmalı (Sofuoğlu-Bilgin s. 375); `kaynak:`taki TDV cümlesi taarruzun başını tarihliyor.
2. Birinci işgal (8-9 Ocak 1921, I. İnönü sonrası geri alınış) aynı kaynakta var; eklenmeli ya da borca yazılmalı.
Doğrulananlar: ikinci işgalin varlığı, 1 Nisan çekilmesi, maddenin 23-25 Mart aralığı.
Not: üçüncü işgalin günü (kayıtta 22 Temmuz 1921) bu notun kapsamında değil, bakılmadı.

---

## Not #659 · Artvin ve Batum, İngiliz mütareke işgali (yazan: KASA, Sonnet alt ajanı; commit 3ec2aa4b7a + 593fea1cd2, birlesik'te: evet)

Soru: İngiliz işgali egemenlik boyasıyla görünüyor; `isg:` olmalı, altta sahip kim?
Çözüm: Artvin (1918-12-17..1920-04-01), Batum ve Sarp (1918-12-24..1920-07-07) `s: ingiltere` → `isg: ingiltere`; Osmanlı `d:` sonraki sahibin başına kadar uzatıldı.
Okunan (kendim açtım): M. Sarı, «Millî Mücadele Döneminde Elviye-i Selâse», TÜBA 2022, doi 10.53478/TUBA.978-625-8352-71-9.ch04.
AÇILAMADI: TDV artvin, TDV batum (kapalı, denenmedi).

| İddia | Kaynakta okunan; cümle neyi tarihliyor | Katalog | Sınıf | Ağır? |
|---|---|---|---|---|
| Batum işgali 24.12.1918 | Sarı, basılı s. 124 (PDF s. 12): "24 Aralık 1918'de Tümgeneral G.T. Forestier-Walker komutasındaki 7.000 kadar askerle Batum'u işgal etmişlerdir." İşgali tarihliyor. | | VAR | |
| Batum devri 07.07.1920 | Sarı, basılı s. 162 (PDF s. 50): "Batum'u resmî olarak Gürcülere devir-teslimi 7 Temmuz 1920'de gerçekleştirilmiştir." | | VAR | |
| Artvin işgali 17.12.1918, bitiş Nisan 1920 | yalnız TDV artvin; Sarı'da bu günler bulunamadı (arandı: "17 Aral", "Nisan 1920", "Artvin…İngiliz") | | AÇILAMADI | |
| İşgal egemenlik değil, `isg:` | Sarı s. 115 (PDF s. 3): bölge "Ağustos 1918'de … anavatana ilhak"; Mondros'tan sonra tahliye. İşgal nitelemesi kaynakla uyumlu. | 6 | VAR | |
| Altta Osmanlı `d:` 1920-04-01 / 1920-07-07'ye kadar | kaynak göstermiyor; yazanın çıkarımı. Artvin `d:` `kaynak:`ı hâlâ "bitiş 17 Aralık 1918", Sarp `d:` `kaynak:`ı "bitiş 24 Aralık 1918" diyor: uç değişti, metin bayat. | 17 | BEYANSIZ | evet (① ve ③: sahip) |
| Komşular birlikte taşındı | Ölçüm (76507609a, betik): Şavşat ve Borçka (1918-12-17..1920-04-01), Hulo/Acara (1918-12-24..1920-07-07) hâlâ `s: ingiltere`. Aynı maddeler (m-017422 "Artvin, Şavşat, Borçka"; m-017424 "Batum, Hulo, …, Sarp") bu yerleri anıyor. | 16 | YANLIŞ (eksik) | evet (④'e yakın: tek kökten 3 yer kaldı; ③) |

Ölçüm: `BORC-DEFTERI.md`de `#659` yok; yazanın "1921 Moskova mı, 1920 devri mi" sorusu borca ya da karara yazılmamış.

### Hüküm: YANLIŞ: düzeltme yarım (Şavşat, Borçka, Hulo egemenlikte kaldı), `d:` kaynak metni bayat
Yazana dönen:
1. Şavşat, Borçka, Hulo (Acara) aynı işgalin parçası; aynı kalıba taşınmalı. Makhalak'auri ve Murvaneti adlarıyla kayıt bulamadım (`git grep 'ad:"Makhalak'`, `'ad:"Murvaneti'` boş); adları farklıysa onlar da bakılmalı.
2. Artvin, Sarp `d:` `kaynak:` metni yeni uçla hizalanmalı; uzatmanın dayanağı (ilhak sürüyor sayıldı) açıkça beyan edilmeli. Batum `d:` diliminde `kaynak:` hiç yok.
3. "Yasal sahip 1920'ye kadar Osmanlı mı" sorusu Emre kararı ister (`karar:emre`); borca yazılmalı.
Doğrulananlar: Batum 24.12.1918 ve 07.07.1920 (Sarı); `isg:` kalıbının kendisi; Artvin 28.03.1918 ve Batum 14.04.1918 (Sarı s. 119, PDF s. 7).
Borç: Artvin 17.12.1918 ve Nisan 1920 için TDV açılınca okunmalı (denenmedi).

---

## Not #696 · Mısır 1914-12-18 sonrası işgal taramasında yamalar (yazan: KASA, Sonnet alt ajanı; commit f602d692df, birlesik'te: evet)

Soru: Mısır'ın içinde İngiliz işgal taraması olmayan yamalar neden var?
Çözüm: `arac/uret_devirler.py`ye `isgal_zemini()` eklendi; ölü petek payı artık yalnız Osmanlı gövdesinde değil, işgal edilen yerlerin o günkü `s:` devletlerinin gövdesinde de aranıyor.
Kaynak gerektiren iddia yok; denetim kod ve veri ölçümüdür.

| İddia | Ölçüm (76507609a) | Sınıf |
|---|---|---|
| 1914-12-18'den sonra Mısır Osmanlı gövdesinde değil | Kahire `s:{f:"1914-12-18",t:"1922-03-15",d:"misir-sultanligi"}`, `isg:{f:"1914-12-18",…,d:"ingiltere"}` | VAR (veri) |
| Kod değişikliği anlatılanı yapıyor | `git show f602d692df`: `isgal_zemini` Osmanlı gövdesi + `devlet(k,f)[0]` birleşimini döndürüyor; `devlet_govdesi(devlet_id,g)` imzası `(gövde, kayıt)` ile uyumlu; çağrı `main`de tanımdan sonra | VAR (okuma) |
| Yamalar kapanıyor | yazan yalnız sentetik örnekle sınamış (kendi beyanı); gerçek `devirler.js` üretilmedi. Ben de koşturmadım. | ÖLÇÜLMEDİ (beyanlı) |

Risk (ölçülmedi): zemin artık işgal edilen her yerin devlet gövdesinin tamamı; öteki işgallerde (1919-22 Anadolu, 1918 Musul) pay büyüyebilir. Eski koddaki "1921 Yunan işgaline 81 bin km²" uyarısı aynı türden bir taşmadır; yeniden üretimde işgal başına alan önce/sonra karşılaştırılmalı.
Harita: yalnız veri (tarayıcı açılmadı; düzeltme zaten yeniden üretim bekliyor). `BORC-DEFTERI.md` satır 3414'te AÇIK olarak yazılı.

### Hüküm: DOĞRU (kod ve veri düzeyinde; haritada doğrulanmadı)
Yazana dönen (girişi durdurmaz): `devirler.js` yeniden üretilince işgal başına alan önce/sonra tablosu; Mısır dışındaki işgallerde artış varsa açıklanmalı.
Kapanış koşulu ③ sağlanmadı (koşu sonrası bakış yok).

---

## Not #638 · Mačva (Böğürdelen/Šabac) 1284-1319 (yazan: KASA, Sonnet alt ajanı; commit 58537cbcda)

Soru: madde "Belgrad ve Mačva Dragutin'e verildi" diyor, Šabac yöresi Macar renginde kalıyor.
Çözüm: Böğürdelen `s:` 1281-1284 `macaristan`, 1284-1319 `sirbistan-nemanjic`, 1319-1471 `macaristan`.
Commit: 58537cbcda `origin/birlesik-3012`nin ve `origin/main`in atası DEĞİL (`git merge-base --is-ancestor`); ama aynı içerik ikisinde de var (kayıt metni sonradan "POST-IT-CAPRAZ-2912" ile genişletilmiş). Hüküm 76507609a'daki kayda göredir.
Okunan (kendim açtım): B. Ternovácz, «The History of the Macsó and Barancs Territories until 1316», Hungarian Historical Review 14/1 (2025), s. 127-146, derginin kendi tam metin sayfası (hunghist.org/83-articles/969-2025-1-ternovacz). Kayıttaki real.mtak.hu PDF'i açılmadı (sunucu boş yanıt verdi); HTML sayfada basılı sayfa numarası yok, bölüm adı yazıldı.

| İddia | Kaynakta okunan; cümle neyi tarihliyor | Katalog | Sınıf | Ağır? |
|---|---|---|---|---|
| 1284'te Mačva Dragutin'e verildi | «The Kingdom of Stephen Dragutin in Syrmia» bölümü: Dragutin "received the territory of Macsó from his brother-in-law King Ladislas IV after June 11, 1284"; "Along with Macsó, Belgrade also passed into the hands of Dragutin". Verilişi tarihliyor; gün yok, alt sınır 11 Haziran. | 18 | BEYANLI (kayıt ve madde `kesinlik: yil`) | |
| Macar vasalı devlet, Sırp künyesiyle gösterildi | özet: Dragutin "attempted to establish a vassal state of Hungary" | 7 | BEYANLI (kayıtta yazılı) | |
| 1316'da Milutin aldı | aynı bölüm: Vladislav "was driven out from the territory by his uncle, King Milutin of Serbia in 1316." | | VAR | |
| 1319 başında Macarlara döndü | aynı bölüm: "After King Charles I recaptured the rest of the Serbian-occupied parts of the Macsó district, in early 1319 … he restored the whole banate of Macsó." | 18 | BEYANLI (yıl) | |
| Šabac yöresi Mačva'dadır; "kale/Zaslon ilk kez 1454'te anılır" | makalede Šabac ve Zaslon adı geçmiyor (arandı). Coğrafî çıkarım kayıtta beyanlı; 1454 cümlesinin kaynağı yazılmamış. | 9 | BEYANLI (çıkarım) + kaynaksız yan cümle | hayır |

Ölçüm: 1319-01-01 kırılmasının gününde madde m-008072 var ama yalnız Belgrad'ı anıyor ("Macarlar Belgrad'ı Milutin'den geri aldı"); Mačva/Šabac'ı anan 1319 maddesi yok (katalog 12, hafif).
Komşu (kapsam dışı, bildirim): Ternovácz özet bölümünde 1316 sonrası için "Belgrade may have remained in Hungarian hands" diyor; Belgrad kaydı 1284-1319 `sirbistan-nemanjic` ve m-008072 bunun tersini söylüyor. Yazan bakmalı.

### Hüküm: DOĞRU (yıl hassasiyetinde; yük taşıyan üç yıl kaynakta okundu)
Düzeltme önerileri (hükmü bozmaz):
1. 1319 maddesi Mačva'yı da anmalı ya da ayrı madde yazılmalı.
2. "Zaslon ilk kez 1454" cümlesine kaynak yazılmalı ya da çıkarılmalı.
3. Belgrad'ın 1316-1319 sahibi Ternovácz'a göre belirsiz; ayrı iş.
Kapanış: ② commit'in kendisi main'de değil, içerik main'de (ölçüldü); ③ koşu sonrası haritaya bakılmadı (yalnız veri).

---

## Not #742 · İzmir çevresi 1344-1402 (yazan: Mac oturumu, Opus; `origin/gezi-beylik-3012` 32907c777)

Soru: şövalyeler yalnız liman kalesini aldı; çevrenin tamamı neden şövalye renginde?
Çözüm: İzmir noktası liman kalesi olarak kaldı; Kadifekale, Urla, Bornova, Menemen eklendi; madde m-949023.
Okunan (hepsini kendim açtım): F. Adıtatar, Tarih Araştırmaları Dergisi 39/68 (2020), s. 175-205 (DergiPark 1143634) · K. R. Haykıran (DergiPark 1721381) · H. Arslan, İTOBİAD 5/2 (2016), s. 197-224 (DergiPark 206354) · V. Günay, Tarih İncelemeleri Dergisi 23/2 (2008) (isamveri) · R. Duran, Türk Kültüründe Menemen (1996) (isamveri).

| İddia | Kaynakta okunan; cümle neyi tarihliyor | Katalog | Sınıf | Ağır? |
|---|---|---|---|---|
| Kadifekale 1317 Aydınoğulları | Adıtatar, basılı s. 183 (PDF s. 9): Mehmet Bey "İzmir'in Yukarı Kalesini 1317'de ele geçirmiştir"; dn. 32: 1310/1311 yerine 1317 üzerinde mutabakat. Alınışı tarihliyor. | 18 | VAR (yıl) | |
| Yukarı kale 1344'ten sonra da Aydın'da | Haykıran, PDF s. 8-9: 1344'te Umur Bey "Aşağı İzmir'i yani liman bölgesini haçlılara bırakarak" çekildi; 1348'de "Aşağı İzmir Kale"yi kuşatırken öldü. | | VAR | |
| Urla 1329 Aydınoğulları | Adıtatar, basılı s. 199 (PDF s. 25): "1329'da hem İzmir Liman Kalesi hem de Urla Yarımadası Aydınoğlu Beyliği topraklarına dahil olmuştur." | 18 | VAR (yıl) | |
| Bornova 1329 Aydınoğulları | Günay, basılı s. 185 (PDF s. 1): "Gerek Aydınoğulları Beyliği gerekse Osmanlı Devleti idaresi altında Türklerle meskûn bir yerleşim birimi". Yıl yok. | 9 | BEYANLI (yıl komşudan, kayıtta yazılı) | |
| Menemen Saruhanoğulları | Duran, PDF s. 4-5: kitabe "Saruhanoğlu İshak Çelebi zamanında … 759/1358". Yapım yılını tarihliyor; 1313 ve 1390 uçları Manisa'dan. | 9, 10 | BEYANLI | |
| 1390 Osmanlı; 1402'de Aydın'a iade | Arslan, basılı s. 198 (PDF s. 2): "1390'da ise Aydın ili ve İzmir, Osmanlı idaresine girmiştir … Timur … Aydın ilini eski sahibine iade etmiştir." Konusu İzmir Yahudileri olan makalenin giriş cümlesi (anayasa §4a-3: en çok BEYANLI). | | BEYANLI (tavan) | |

Ölçüm: 1329 maddesi m-008171 yalnız Liman Kalesi'ni anıyor, Urla ve Bornova'yı anmıyor (hafif). 1390 için m-008905, m-008912 var. Açık kalan (Torbalı; 1390-1425 uçları komşudan) `BORC-DEFTERI.md` B-GEZI-BEYLIK-3012-20'de yazılı. Harita: yalnız veri.

### Hüküm: DOĞRU
Düzeltme önerileri (hükmü bozmaz): 1390 için konu dışı makale yerine beylik tarihi kaynağı (Adıtatar'ın andığı Akın ya da Emecen) yazılmalı; Arslan aynı yerde İzmir'in Osmanlı'ya katılışını 1424 verir, kayıt 1425 (Çeşme zinciri): ayrı bakılmalı; 1329 maddesi Urla'yı da anmalı.

---

## Not #743 · Batum kıyısı 1490-1578 (yazan: Mac oturumu, Opus; 32907c777)

Soru: 1490'dan sonra Batum, Hulo, Sohum neden hâlâ birleşik Gürcistan?
Çözüm: Batum 1490 Güryel, 1564 Osmanlı, 1609-1617 ve 1660-1703 Güryel, 1703 Osmanlı; Hulo 1490 Samtshe, 1535 Güryel, 1574 Osmanlı; Sohum 1490 İmereti, 1555 Megrelya; Güryel künyesi 1490; maddeler m-949024..031.
Okunan (kendim açtım): Z. Shashikadze, Herald of Oriental Studies 6/2 (2023), s. 36-43 ve dn. 24 (hos.openjournals.ge; PDF s. N = basılı N+31) · M. Kazdal, Düzce Ü. İlahiyat F. Dergisi 6/2 (2022), s. 215 (DergiPark 2804823).
AÇILAMADI: Beradze-Topuria-Khorava (nplg.gov.ge deposu 410 verdi) · TDV gurcistan (kapalı, denenmedi). Açmadıklarım: Oreshkova 2015, Gümüş 2020, Yıldırım 2022 (çelişki defterindeki üçüncü kaynak turu).

| İddia | Kaynakta okunan; cümle neyi tarihliyor | Katalog | Sınıf | Ağır? |
|---|---|---|---|---|
| Batum bölünmeden sonra Güryel'de | Shashikadze s. 36: "Following the dissolution of the unified Georgian kingdom, Batumi remained under Gurieli rule as part of the Imereti kingdom." Yıl yok; 1490 künyeden. | 18 | BEYANLI (yıl, kayıtta yazılı) | |
| 1549 sancağı kâğıt üstünde, 1556'da sınır Çoruh | s. 39: "the boundary … extended along the Chorokhi River"; 3 Ekim 1556 kaydı: "Batumi remained outside the Ottoman Empire's jurisdiction." | | VAR | |
| Batum 11.12.1564 Osmanlı | s. 39: "It wasn't until December 11, 1564, in a Diwan Chancellery document, that we find the mention of Batumi once again … In 1564, Batumi was temporarily captured by Rosto Gurieli but shortly returned to Ottoman control." Gün belgenin günü; geçişi tarihlemiyor, hatta 1564'ten önce Osmanlı elinde olduğunu ima ediyor. | 2 | BEYANLI (`kesinlik: yaklasik`, "gün belgenin günüdür") | |
| 1609 Güryel; 1615'te Güryel; 1617-1648 Osmanlı | s. 40: "In 1609, Mamia II Gurieli … ousted the Ottomans from Adjara"; "Batumi remained under the rule of Gurieli … specifically in 1615"; "Between 1617 and 1648, Batumi remained part of the Ottoman Empire." | | VAR / BEYANLI ("en geç 1617") | |
| 1660'lar Güryel; 1703 kesin Osmanlı | s. 41: "By the 1660s, Giorgi III Gurieli … regained control over the Batumi region"; s. 42: "In 1703 (or according to some accounts, 1704)". | 18 | BEYANLI | |
| Acara 1535 Güryel, 1574 Osmanlı | s. 36: "Gurieli regained control of Chaneti and Adjara"; dn. 24 (s. 48): "extensive log of Liva of Adjara of 1574". | | VAR / BEYANLI (en geç uç) | |
| Kazdal: "Batum 1546'da Güril'in yerleşimiydi" | Kazdal s. 215: "Osmanlı kuvvetlerinin Güril Melikliği'nin önemli yerleşim merkezlerinden olan Batum ve Gönye'ye yerleştiği ifade edilmektedir." Cümlenin yüklemi Osmanlı kuvvetlerinin yerleşmesidir; kayıt yalnız yan öbeği aktarmış. Çelişki defterinde (Ç-BATUM-1564) tam hâliyle yazılı. | 17 | BEYANLI (çelişki defterde); `kaynak:` metni eksik aktarım | hayır |
| Sohum 1490 İmereti, 1555 Megrelya | kaynak açılamadı | | AÇILAMADI | |

Ölçüm: Ç-BATUM-1564 ve Ç-SOHUM-1454 çelişki defterinde; tek kaynağa dayanan 1564-1703 zinciri B-GEZI-BEYLIK-3012-19'da açık borç. Harita: yalnız veri.

### Hüküm: KAYNAK AÇILAMADI (Sohum); Batum ve Acara kısmı doğrulandı
Doğrulananlar (yeniden yapılmasın): Batum ve Hulo'nun bütün uçları Shashikadze'de okundu, sayfalar doğru.
Yazana dönen: Batum `kaynak:`ındaki Kazdal cümlesi tam aktarılmalı (1546'da Osmanlı kuvvetleri Batum'a yerleşti); 1564 hakem kararı iki bağımsız kaynakla (Oreshkova, Gümüş) kayda da yazılmalı.
Borç: Beradze-Topuria-Khorava s. 10-11 (bulunamadı: depo 410).

---

## Not #651 · kronoloji_bosluk1219_b dört madde (yazan: HAVVA oturumu; commit 9f4c534e2, 6063cdc04, e66071a70; üçü de birlesik'te)

Soru: dört maddede olgu kusuru (Trento 1369, Benin sayısı, Mecklenburg 1611, Sint-Truiden 1227).
Okunan (kendim açtım): ADB 29, A. Huber, «Rudolf IV.» (de.wikisource) · ADB 1, Fromm, «Adolf Friedrich I.», s. 119-120 (deutsche-biographie.de) · A. Boisragon, The Benin Massacre, Londra 1897 (archive.org tam metin) · Archives de l'État en Belgique, Saint-Lambert kartları envanteri (agatha.arch.be PDF).
Açmadığım: M. Lobban, Imperial Incarceration (denenmedi).

| Madde | Kaynakta okunan; cümle neyi tarihliyor | Katalog | Sınıf | Ağır? |
|---|---|---|---|---|
| m-200083 Trento, 1363 | ADB 29 s. 546: Margaretha "am 2. September abdankte … Diese Gelegenheit benutzte R. auch dazu, um die Stellung Tirols zum Hochstift Trient zu ordnen … stellte dem … Bischofe Albrecht von Ortenburg … dasselbe zurück, aber unter so drückenden Bedingungen". İadeyi tarihliyor (1363, 2 Eylül dolayı). | 18 | VAR (yıl; madde yıl beyanlı) | |
| m-039623 Benin, Phillips + 6 Avrupalı | Boisragon s. 66: on ad sayılıyor (Phillips, Crawford, Locke, Maling, Campbell, Elliot, Lyon "who accompanied us as far as Gwatto", Powis, Gordon, "myself"); böl. VII başı: "Being the only two left alive". 10 − 1 − 2 = 7 ölü. "124 Afrikalı" Lobban'dan; açmadım. | | VAR (Avrupalı sayısı) | |
| m-200124 Mecklenburg, 1621 | ADB 1 s. 119: "Landestheilung 1621: ersterer erhielt Mecklenburg-Schwerin." Güstrow'un kardeşe kaldığı bu cümlede yazmıyor (aynı madde: 1610'dan beri Güstrow'da ortak yönetim). | 18 | VAR (yıl); "Güstrow" çıkarım | hayır |
| m-200073 Sint-Truiden, Nisan 1227 | envanter, PDF s. 5, no 00060: "Lettres du Chapitre de Metz confirmant l'échange entre Jean, évêque de Metz et la Cathédrale de Liège, de la cour de Saint-Lambert à Maidières et des abbayes de Waulsort et Hastière contre Saint-Trond. Avril 1227." Onay mektubunu tarihliyor; no 00063 (Mayıs 1227) takasın tamamlanması için vekâlet. | 2 | BEYANLI (ay; "envanter özeti okundu" kayıtta yazılı) | |

Ölçüm: açık kalan Britannica 1911 / Catholic Encyclopedia dayanaklı maddeler `BORC-DEFTERI.md`de (`#651` bir satır).

### Hüküm: DOĞRU
Düzeltme önerileri (hükmü bozmaz): m-200073 takas Nisan'da onaylanıp Mayıs'ta hâlâ tamamlanıyor; "Nisan-Mayıs 1227" daha doğru. m-200124'te Güstrow payı için ikinci cümle/kaynak. Kayıttaki alıntı «avoir échangé…» envanterin başka kaleminden; no 00060'ın metni yukarıdaki gibidir.

---

## Not #649 · Cenova ve Lucca 1814 (yazan: EMRELIC oturumu; dal gezi-orta-3012; içerik birlesik'te)

Soru: Nisan 1814'ten sonra Cenova ve Lucca neden hâlâ Fransız renginde?
Çözüm: Cenova 26.04.1814 → `cenova`, 07.01.1815 → `sardinya-piyemonte`; Lucca 04.05.1814 → `habsburg`, 09.06.1815 → `lucca-dukaligi`; maddeler m-930203..205.
Dal: `origin/gezi-orta-3012` (d8c4d4389) birlesik'in atası değil (1 commit fazla); bu notun kayıtları 76507609a'da var, oradan okundu.
Okunan (kendim açtım): Hansard, HC Deb 7 Nisan 1815, «Papers relating to Genoa», No. 4 (api.parliament.uk; birincil belge neşri) · Archivio Storico, Lucca envanteri (archivista.provincia.lucca.it/fonds/229).
AÇILAMADI: Treccani DBI «Quartara» (sayfa gövdesiz döndü; adres tahmin edilmedi) · unito.it derlemesi (403) · francobampi.it Dalrymple bildirisi (bulunamadı). Yazan da bu turda kaynakları yeniden açmadığını yazmış.

| İddia | Kaynakta okunan; cümle neyi tarihliyor | Katalog | Sınıf | Ağır? |
|---|---|---|---|---|
| Cenova 26.04.1814 cumhuriyet geri geldi | Hansard No. 4, Bentinck bildirisi: senatörler "are elected to form the Provisional Government of the Genoese state … Given in my head-quarters, Genoa, this 26th April, 1814." Bildirinin gününü tarihliyor. | | VAR (benim açtığım kaynakla; kayıttaki Treccani açılamadı, archontology.org akademik değil) | |
| Cenova 07.01.1815 Sardinya'ya devir | Hansard'da yalnız Castlereagh'in 18.12.1814 talimatı ve 24.01.1815 Torino yazısı var; 7 Ocak günü yok. Kayıttaki dayanak kişisel site (francobampi.it). | | AÇILAMADI | |
| Lucca 04.05.1814 Avusturya yönetimi | envanter: "l'Amministrazione superiore Provvisoria dello Stato di Lucca con a capo prima Antonio Starhemberg, dal 4 maggio 1814 al 1° marzo 1815". Aynı yerde: Mart 1814'te Elisa ayrıldı, geçici hükûmet 7 Nisan 1814'te prensliğin sonunu ilan etti. | | VAR (gün); Mart-Mayıs arası Fransız gösterimi yaklaşıklık | |
| 4 Mayıs / 11 Mayıs (Treccani) çelişkisi | Treccani açılmadı. Çelişki kayıtta yazılı ama `CELISKI-DEFTERI.md`de `#649` yok (ölçüm, 76507609a). | | BEYANLI (kayıtta) | |

Bayat metin (katalog 17): Cenova 1805-1814 diliminin `kaynak:`ı hâlâ "Nisan 1814 … restorasyonu ayrı yazılmadı; Sardinya'ya devir 9 Haziran 1815" diyor; Lucca 1799-1814 dilimi "1814-1817 geçici yönetim de gösterilmedi" diyor. İkisi de yeni dilimlerle çelişiyor. m-930205 `kaynak:`ı "Lucca Devlet Arşivi", kayıt "Archivio Storico del Comune di Lucca" diyor; adlar tutarsız. Harita: yalnız veri.

### Hüküm: KAYNAK AÇILAMADI (Cenova 07.01.1815; Treccani)
Doğrulananlar: 26.04.1814 (Hansard), 04.05.1814 (Lucca envanteri).
Yazana dönen: 7 Ocak 1815 için akademik ya da birincil neşir (Gazzetta di Genova 7.1.1815 aranabilir); bayat `kaynak:` cümleleri; archontology.org ve francobampi.it kaynak satırından çıkmalı; Lucca çelişkisi deftere yazılmalı.

---

## Not #679 · Batı Prusya 1772 (yazan: EMRELIC oturumu; commit 08ef67a77, birlesik'te: evet)

Soru: 1772 maddesi "Batı Prusya alındı" diyor, haritada iki Prusya parçası arasında Lehistan sürüyor.
Çözüm: Malbork 12.09.1772, Chełmno 05.08.1772 Prusya; yeni noktalar Kwidzyn, Grudziądz, Chojnice (21.09.1772), Bydgoszcz (05.08.1772).
Okunan (kendim açtım, örnek): urzad.malbork.pl/historia.html · miastochojnice.pl/historia-chojnic. Ötekiler açılmadı (aynı türden).

| İddia | Kaynakta okunan | Katalog | Sınıf | Ağır? |
|---|---|---|---|---|
| Malbork 12.09.1772 | belediye sayfası: "12 września 1772 r. do Malborka weszły wojska pruskie." Birliklerin girişini tarihliyor. | | cümle var; kaynak sayılmaz | |
| Chojnice 28.09.1466 ve 21.09.1772 | belediye sayfası: "28 września 1466 r. … wojska polskie zdobyły Chojnice"; "21 września 1772 r. do Chojnic wkroczyły wojska pruskie." | | cümle var; kaynak sayılmaz | |
| Chełmno, Grudziądz, Bydgoszcz 05.08.1772 | kayıtta: antlaşma imza günü, fiilî devir okunmadı (beyanlı) | 8 | BEYANLI | |
| Yeni ve değişen dilimlerin tamamı | `kaynak:` alanları: urzad.malbork.pl, kwidzyn.pl, zamek.kwidzyn.pl, muzhp.pl, grudziadz.pl, miastochojnice.pl, bydgoszcz.pl, turystyka.bydgoszcz.pl, dzieje.pl, zpe.gov.pl, dhm.de. Belediye, müze, haber ve eğitim portalı; hiçbiri akademik kaynak tanımına girmiyor (`CLAUDE.md` "Teyitsiz kaynaktan veri alınmaz"). | 20 | BEYANSIZ (tek dayanak sayılmayan kaynak) | evet (④: tek kökten 5 yer, 15'ten çok dilim) |

Ölçüm: m-940671 (1772-09-13) Chojnice ve Malbork'u anıyor; 5 Ağustos maddeleri var. Harita: yalnız veri.

### Hüküm: YANLIŞ: dayanakların tamamı belediye ve müze siteleri (olgu yanlışlanmadı)
Yazana dönen:
1. Her uç akademik kaynağa bağlanmalı (I. Paylaşım için antlaşma metni neşri; kentler için hakemli çalışma ya da yazarlı ansiklopedi). Bulunamazsa borca yazılmalı.
2. 5 Ağustos 1772 imza günüdür; Malbork ve Chojnice'de fiilî giriş 12 ve 21 Eylül. Chełmno, Grudziądz, Bydgoszcz için de fiilî gün aranmalı.
Doğrulananlar: açtığım iki sayfada alıntılar aynen var.

---

## Ek iş (ayrı hüküm) · `origin/gezi-osmanli4-3012` fb03291b0..301ff6814 (yazan EMRELIC; evren 7 değişiklik, hepsine bakıldı; önceki rapor ORNEK-OSMANLI4-3012.md en son okundu)

1. Kendim açtım: Terki Hassaine, Insaniyat 23-24 (2004) (insaniyat.crasc.dz): "le 20 janvier 1708, Oran tomba entre les mains du bey de l'Ouest … Mers-el-Kébir résista jusqu'au 3 avril" · Martínez Acosta ve Martínez López, Trocadero 36 (2024), s. 199 (PDF s. 14): "el 20 de enero de 1708 cayó la plaza" (dn. 49: Sánchez Doncel 1991, s. 248). İkisi de şehrin düşüşünü tarihliyor; Trocadero Hassaine'i anmıyor, Hassaine cümlesi dipnotsuz: görünür ortak kaynak yok, bağımsız sayılabilir. Oran 20.01.1708 VAR. Gezer, Belleten 88/311 (belleten.gov.tr/tam-metin/3754): "7 Ekim'de İstanbul'dan ayrıldığında" VAR; makale "ilham verdi" görüşünü eleştiriyor, atfın cümleden çıkması doğru. m-013269'dan "Karlofça'dan sonra" çıkmış, doğru. Kili/Bender sırası atlasın kendi maddeleriyle (m-013833 1 Eylül, Bender 27 Eylül, Akkirman 9 Ekim) tutarlı; Sytin ve ESBE'yi açmadım. Dir'iye 1744/1745 beyanı kayıtta var; TDV kapalı: AÇILAMADI.
2. YANLIŞ, AĞIR (① çekirdek toprak kırılması): yeni kart m-991237 ve Mersa'l-Kebîr `v f` hâlâ 1708-04-04; kartın `gun`ı "Nisan 1708", `kesinlik` yok, `kaynak:` "nisan başına dek dayandı". Kaynak 3 Nisan diyor. 4 Nisan eski, kaynaksız günün kalıntısıdır (katalog 17, 18).
3. Hüküm: GİRMEZ (tek şart). Girmesi için: Mersalkebîr günü 1708-04-03 yazılmalı (ya da ay hassasiyeti `kesinlik` ile beyan edilmeli), kart ile `v f` birlikte taşınmalı. Sayım (7): VAR 5 · AÇILAMADI 1 · YANLIŞ 1 | AĞIR 1. `denetle` ve harita: yapılmadı.
