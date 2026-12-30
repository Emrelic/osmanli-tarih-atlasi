# Denetim: Fable hükümlerine cevap düzeltmeleri = 578bc426d (30.12.2026, denetçi DENETÇİ-5, model Fable 5.2; yazan birleştirme ajanı, model Opus 5.6)

Evren: `578bc426d~1..578bc426d` (tek commit, dal `birlesik9-3012`, yerel); `git show 578bc426d --word-diff`; 9 dosya. Birimler (hepsine bakıldı, çekiliş yok): Bilecik `isg` 1 + madde m-017634 · Kafkas 8 yer (5 yeni `isg`, 8 `d:` ucu/kaynak metni) · Alasonya `isg` 1 + yeni madde m-949821 · Krayova `isg` ucu + silinen m-949816 · İbrail `isg` ucu + m-949815 · borç satırları 4. Diff'in geri kalanı biçim değişikliğidir (`f:` → `"f":`), içerik aynı.
Okunan (kendim açtım, kendi kopyam):
- A. Sofuoğlu, T. Bilgin, «Yunan Taarruzu ve Güney Marmara», TÜBA 2022, doi 10.53478/TUBA.978-625-8352-65-8.ch06 (tuba.gov.tr PDF, 70 s.; PDF s. N = basılı N+356).
- M. Sarı, «Millî Mücadele Döneminde Elviye-i Selâse», TÜBA 2022, doi 10.53478/TUBA.978-625-8352-71-9.ch04 (tuba.gov.tr PDF, 100 s.; PDF s. N = basılı N+112).
- D. J. Cassavetti, *Hellas and the Balkan Wars* (London 1914), archive.org `cu31924028258824` düz metni, basılı s. 78-80.
- J. G. Schurman, *The Balkan Wars 1912-1913* (Gutenberg 11676 düz metni; sayfa numarası yok, s.50 sınanmadı).
- M. Kazdal, Düzce Ü. İlahiyat F. Dergisi 6/2 (2022), DergiPark dosya 2804823, PDF s. 4 (basılı s. 215).
AÇILAMADI (brif gereği istek yapılmadı, denenmedi): TDV artvin, batum, ibrail, milli-mucadele, bilecik, alasonya, balkan-savasi. Okunmadı: C. S. Ford, *The Balkan Wars* (1915).
Yapılmayan: `denetle`, `paketle`, koşu, tarayıcı; veri düzeltilmedi.

## Hedefli (hepsi)

| Kayıt | Kaynakta okunan; cümle neyi tarihliyor | Sınıf | Ağır? |
|---|---|---|---|
| Bilecik `isg f:1921-03-24` | Sofuoğlu-Bilgin s. 375 (PDF 19): "Neticede 24 Mart günü Bilecik Yunanlılar tarafından ikinci defa işgal edildi." Şehrin işgalini tarihliyor. | VAR | |
| Bilecik `isg t:1921-04-01` | aynı eser s. 377 (PDF 21): "Yunan kuvvetleri 1 Nisan günü geri çekilmeye başlamıştı." Çekilmenin başını tarihliyor; kayıtta yaklaşıklık yazılı. Kayıt "s.378" diyor, cümle s. 377'de (s. 378 dn. 78 de 1 Nisan'ı anar): bir sayfa kayma. | BEYANLI | |
| Bilecik 8-9 Ocak 1921 işgali borca yazıldı (B-BIRLESIK9-3012-3) | s. 367 (PDF 11): "Yunan ordusu 8-9 Ocak günü … Pazarcık-Karaköy-Bilecik-Söğüt mıntıkalarının tamamını işgal etmiş." Mıntıkayı tarihliyor. Borçtaki "15-16 Temmuz 1921 gecesi" de eserde var (s. 383, PDF 27). | VAR (borç metni kaynakla tutuyor) | |
| m-017634 yeni cümle: "Afyon o gün [23 Mart] … işgal edildi" | Sofuoğlu-Bilgin'de Afyon'un günü yok (arandı). Dayanak yalnız TDV milli-mucadele; önceki denetim o cümlede günün "harekete geçerek" fiiline bağlı olduğunu yazmıştı. Bilecik'te düzeltilen hata Afyon için açık iddiaya çevrildi; Afyon `isg f:1921-03-23` de aynı cümleye dayanıyor. Emin değilim: Afyon'un günü ayrı kaynaktan okunmalı. | AÇILAMADI (TDV) · katalog 1, 16 | hayır (hüküm yok) |
| Şavşat, Borçka `isg` 1918-12-17..1920-04-01 (ay) | Yalnız TDV artvin. Sarı'da "17 Aralık" ve Artvin'in İngiliz işgali yok (arandı: `Artvin…işgal`, `İngiliz…Artvin`). | AÇILAMADI | |
| Hulo, Murvaneti, Makhalak'auri `isg` 1918-12-24..1920-07-07 | Sarı s. 124 (PDF 12): "24 Aralık 1918'de Tümgeneral G.T. Forestier-Walker komutasındaki 7.000 kadar askerle Batum'u işgal etmişlerdir" · s. 162 (PDF 50): "resmî olarak Gürcülere devir-teslimi 7 Temmuz 1920'de gerçekleştirilmiştir." İkisi de Batum şehrini tarihliyor; köylerin günü Batum'dan. `d:` satırı "gün komşudan: Batum" diyor, `isg` satırı demiyor ve yalnız TDV batum'u gösteriyor (Sarı s. 124 eklenmeli). | BEYANLI (eksik beyan `isg` satırında) | |
| 8 yerde `s: ingiltere` kalmadı mı | Ölçüm (578bc426d, betik, 40.8-42.2 K / 41.0-43.2 D): Artvin, Şavşat, Borçka, Batum, Hulo, Sarp, Murvaneti, Makhalak'auri hepsi `isg: ingiltere` + `d:` Osmanlı + ardından `s:` GDC; dilimler bitişik. Bölgede başka `ingiltere` dilimi yok. | VAR (yapı) | |
| Hukukî sahip: `d:` Osmanlı 1920-04-01 / 1920-07-07'ye kadar | Sarı s. 115 (PDF 3): "Ağustos 1918'de bölgeyi anavatana ilhak etmişti. Fakat Mondros Mütarekesi'nden sonra Osmanlı orduları Elviye-i Selâse'yi tahliye etmek zorunda kalmışlardı." Kaynak ilhakı ve tahliyeyi söyler; "mütareke işgali egemenlik değildir" cümlesi Sarı'da yok, yazanın çıkarımıdır (parantez onu Sarı'ya atfediyor gibi okunuyor). Uzatma kayıtta "sayıldı" diye beyanlı, karar borçta (B-BIRLESIK9-3012-4, KARAR: Emre). | BEYANLI | hayır (karar Emre'de) |
| Artvin, Sarp, Batum `d:` kaynak metni | Artvin ve Sarp `d:` metni yeni uçla hizalı ("bitiş BEYANLI: …"); Batum `d:` artık kaynaklı: Sarı s. 119 (PDF 7): "Türk ordusu 14 Nisan 1918'de Batum'a … girmiştir"; Artvin "28 Mart'ta" aynı sayfa. | VAR | |
| Alasonya `isg f:1912-10-19`, m-949821 | Cassavetti s. 78-79: "On the 18th of October the 1st Division occupied Tsaritsane" … "on the 19th it [staff] advanced to Tsaritsane … An engagement at Elassona commenced on that morning, but after a few hours' fighting … the Turks evacuated Elassona and retired towards Sarandaporon. … On the same day the army more or less concentrated at Elassona." Şehrin boşaltılmasını ve ordunun şehirde toplanmasını tarihliyor. Takvim: aynı sayfa Sarandaporon'u "22nd" verir (eski takvim 9 Ekim) → kitap yeni takvim, Gregoryen; çevrim gerekmez. Schurman: "met the advancing force at Elassona but retired after a few hours' fighting", gün yok (kayıtla aynı). | VAR | |
| Alasonya, beyan edilmeyen | ① Cassavetti aynı paragrafta "The following day, the 21st of October" der: metne göre boşaltma 19 ya da 20 Ekim; iç tutarsızlık kayıtta yok. ② Ford 18 Ekim çelişkisi `ic_not`ta var, `CELISKI-DEFTERI.md`de yok (`grep -i alasonya` boş); üçüncü kaynakla hakem yapılmamış. ③ Madde "Balkan Savaşı'nın ilk gününde" diyor; Cassavetti "Immediately after the declaration of war" der (Yunanistan'ın savaşa girdiği gün; savaşın ilk günü değil). | BEYANSIZ (hafif) | hayır |
| Krayova: 1773 geri alma çıkarıldı | m-949816 hiçbir kronoloji dosyasında yok (`grep -rl`); `isg t` 1774-07-21. ESBE kaynak sayılmaz; çıkarma kurala uygun, borçta "teyitsiz aday" yazılı (B-BIRLESIK9-3012-1). | VAR (ölçüm) | |
| Krayova `isg f:1769-12-02` | Tek dayanak hâlâ ESBE + "gün komşudan: Bükreş" (borçta: 29 dilim). Bu commit'in işi değil. | eski hata, borçta | |
| İbrail `isg f:1770-08-01`, `kesinlik yil`, m-949815 | TDV ibrail açılmadı. Depodaki alıntı `data/savaslar.js`te aynen var: "1 Ağustos 1770 tarihindeki Kartal bozgunundan sonra Kili ve Akkirman gibi İbrâil de elden çıktı" (yazarın dosyasından). Gün alt sınırdır (bozgun günü), kayıtta ve maddede öyle beyanlı; ESBE'nin Kasım ayı çıkarılmış. | AÇILAMADI (kaynak) · beyan yerinde | |
| Batum `s:` Kazdal cümlesi | Kazdal s. 215 (PDF 4): "…bölgeye gönderilen Osmanlı kuvvetlerinin Güril Melikliği'nin önemli yerleşim merkezlerinden olan Batum ve Gönye'ye yerleştiği ifade edilmektedir." Yüklem Osmanlı kuvvetlerinin yerleşmesi (1546 bağlamı). Kayıt 578bc426d'de de 578bc426d~1'deki gibi: "s.215: Batum 1546'da Güril melikliğinin yerleşimiydi". Değişmedi; kayıtta Oreshkova da yok (1564 hakem kararı kayda yazılmamış). | YANLIŞ (eksik aktarım sürüyor; önceki hükmün 1. maddesi karşılanmadı) | hayır |

## Kırılma ± 30 gün madde (578bc426d, bütün `olaylar*.js` + `kronoloji*.js`, 417 dosya)

| Kırılma | Madde |
|---|---|
| Bilecik 1921-03-24 | m-017634 (23 Mart, −1 g, Bilecik'i anar) |
| Bilecik 1921-04-01 (işgal sonu) | Yeri anan çıkış maddesi yok; aynı gün "İkinci İnönü Muharebesi" maddesi Bilecik'i anmaz, m-017634 (−9 g) yalnız işgali anlatır. Hafif. |
| Artvin, Şavşat, Borçka 1918-12-17 / 1920-04-01 | m-017422 / m-017539, aynı gün, üçünü de anar |
| Batum, Hulo, Sarp, Murvaneti, Makhalak'auri 1918-12-24 / 1920-07-07 | m-017424 / m-017566, aynı gün, beşini de anar |
| Alasonya 1912-10-19 | m-949821, aynı gün |
| Alasonya 1913-11-14 | Atina Antlaşması maddesi aynı gün; Alasonya'yı anmaz (eski) |
| İbrail 1770-08-01 | m-949815, aynı gün |
| Krayova 1769-12-02 | YOK: ±30 günde Krayova, Bükreş ya da Eflak'ı anan madde yok (eski, bu commit'in değil) |
| Krayova, İbrail 1774-07-21 | m-013891 Küçük Kaynarca, aynı gün; Memleketeyn'i anar, yerleri adıyla anmaz |

Yapı: `node --check` 8 dosyada temiz (6 yerleşim + 2 kronoloji, commit'ten çıkarılan kopya). Artvin `isg`inde `kesinlik` yok, Şavşat ve Borçka'da `"ay"` var (aynı işgal, tutarsız). `denetle` ölçülmedi.
Sayım (16 birim): VAR 7 · BEYANLI 3 · BEYANSIZ 1 (hafif) · YANLIŞ 1 (hafif) · AÇILAMADI 3 · eski hata 1 | AĞIR 0.
Eski hatalar (commit'in değil): Krayova 1769 başı ESBE + maddesiz; Alasonya çıkış maddesi; Afyon `isg f:1921-03-23`.

## Hüküm: GİRER, ŞARTLI

Başlık başlık:
- #656 Bilecik 24.03.1921: **DOĞRU**. 8-9 Ocak borçta, kaynakla tutuyor.
- #659 Şavşat, Borçka, Hulo, Murvaneti, Makhalak'auri `isg:`: **DOĞRU** (kalıp ve komşu tarama tam). Hukukî sahip **BEYANLI**, karar Emre'de. Artvin grubunun günleri (17.12.1918, Nisan 1920) **AÇILAMADI** (yalnız TDV).
- #655 Alasonya 19.10.1912: **DOĞRU**. Yeni kaynak Cassavetti 1914; gün Gregoryen; cümle şehrin boşaltılmasını tarihliyor.
- Krayova 1773 geri alma, İbrail yıl düzeyi: **DOĞRU** (çıkarma ve beyan); İbrail'in TDV cümlesi **AÇILAMADI** (depodaki alıntı tutarlı).
- Artvin / Sarp / Batum `d:` kaynak metni: **DOĞRU**.
- Batum'da Kazdal 1546: **YANLIŞ**: cümle hiç değişmedi.

Yazana dönen:
1. Batum `s:` Kazdal cümlesi tam aktarılmalı (Osmanlı kuvvetleri Batum ve Gönye'ye yerleşti); 1564 hakem kararı kayda yazılmalı.
2. m-017634 "Afyon o gün" cümlesi ve Afyon `isg f:1921-03-23`: günü taşıyan kaynak okunmalı; okunana kadar cümle günü Afyon'a bağlamamalı.
3. Alasonya: Ford/Cassavetti çelişkisi `CELISKI-DEFTERI.md`ye; Cassavetti'nin "following day, the 21st" tutarsızlığı `ic_not`a; "ilk gününde" → Yunanistan'ın savaşa girdiği gün.
4. Hulo, Murvaneti, Makhalak'auri `isg` satırına "gün komşudan: Batum" ve Sarı s. 124; "mütareke işgali egemenlik değildir" Sarı'ya atfedilmemeli (Sarı s. 115 yalnız ilhak ve tahliye).
5. Bilecik `isg` kaynak sayfası s. 377; Artvin `isg`ine `kesinlik:"ay"`.
Doğrulananlar (yeniden yapılmasın): Bilecik 24 Mart ve 1 Nisan; 8-9 Ocak ve 15-16 Temmuz cümleleri; Batum 14.04.1918, 24.12.1918, 07.07.1920; Artvin 28.03.1918; Ağustos 1918 ilhakı; Alasonya 19 Ekim (Cassavetti) ve Schurman'ın gün vermediği; m-949816'nın silindiği; 8 Kafkas yerinde kalıp.
Emre kararına not (B-BIRLESIK9-3012-4): komşular üç ayrı kalıpta: Ardahan, Posof, Hanak `d:` Osmanlı 1919-04-20'ye kadar; Ahıska `__BOSLUK__` 1918-10-30..1919-04-13; Batum grubu Osmanlı `d:` 23.04.1920'den sonra da sürüyor (Anadolu'da o gün TBMM'ye geçiliyor).
Borç ve çelişki: BORÇ: TDV artvin (17.12.1918, Nisan 1920) ikinci kaynak · Afyon Mart 1921 günü · Krayova 1769 başı maddesiz · Ford 1915 okunmadı. ÇELİŞKİ: Alasonya 18/19 Ekim 1912 (Ford / Cassavetti), deftere yazılmamış.

---

# Ek denetim: paket denetimi düzeltmeleri = 578bc426d..33fe48933 (30.12.2026, denetçi DENETÇİ-5, model Fable 5.2; yazan birleştirme ajanı, model Opus 5.6)

Evren: `git log 578bc426d..33fe48933` = 2 commit (f1cc9dfcd, 33fe48933), 10 dosya; `git diff --word-diff`. Koordinatörün saydığı birimlerin hepsine bakıldı (çekiliş yok): Havsa, Malkara, Tekirdağ, Çorlu, Lüleburgaz dilimleri + m-949823 · Bilecik Ocak 1921 `isg` + m-949822 · m-038802 Linz · m-038872 · m-029090. Bakılmadı (listede yok): "Kosmidion → İstanbul önündeki savaş (Kılıç)" metin değişikliği (çok sayıda dilim), Mora künyesinden Britannica atfının silinmesi, Ç-NADIR-1736.
Okunan (kendim açtım, kendi kopyam):
- N. Çetin, «Millî Mücadele Döneminde Tekirdağ», Millî Mücadele'nin Yerel Tarihi c. 10, TÜBA 2022 (tuba.gov.tr `TUBA-978-625-8352-72-6_ch03.pdf`, 63 s.; PDF s. 37 = basılı s. 237).
- Ö. Mert, «İşgalden Kurtuluşa Doğu Trakya», Atatürk Yolu 58 (2016), DergiPark dosya 624436 (54 s.; PDF s. 37 = basılı s. 159).
- Sofuoğlu-Bilgin (yukarıdaki kopya), s. 363-369.
- M. Hengerer, *Kaiser Ferdinand III.* (Böhlau 2012), e-book.fwf.ac.at o:426 (580 s.; PDF s. 270 = basılı s. 251).
- Zs. Hámori Nagy, Világtörténet 2012/1-2, s. 1-14 (tti.abtk.hu PDF; s. 3). Yazarın göstermediği, denetçinin bulduğu kaynak.
- B. Köpeczi, «Rákóczi fejedelmi címének európai elismerése», Szörényi-Festschrift (MTA 2007), iti.abtk.hu PDF s. 2.
- M. Matsaberidze, Journal of Constitutional Law 2021/1-2 (constcourt.ge PDF, s. 2 dn. 3).
AÇILAMADI (denenmedi, brif): TDV bilecik, tekirdag. Okunmadı: FriVer+ pa000299-1974, MEK 03407/254, Doğruöz (Gelibolu, Kırklareli bölümleri), Mert s. 161-163 (bitiş günleri; yalnız s. 159 ve 161'in 1 Kasım cümlesi okundu).
Yapılmayan: `denetle`, koşu, tarayıcı; veri düzeltilmedi.

## Hedefli (hepsi)

| Kayıt | Kaynakta okunan; cümle neyi tarihliyor | Sınıf | Ağır? |
|---|---|---|---|
| Havsa `isg f:1920-07-25` | Çetin s. 237: "25 Temmuz'da Uzunköprü, Pınarhisar, Havsa, 26 Temmuz'da Malkara, Kırkkilise, Lalapaşa, Edirne işgal edildi." Yerin işgalini tarihliyor. | VAR | |
| Malkara `isg f:1920-07-26` | aynı cümle. Mert s. 141 (PDF 19): Yunan sol grubu "24 Temmuz günü Malkara ve Keşan hattına kadar gelip ve bu iki kasabayı işgal ederken". Mert de "işgal" der; kayıt bunu "hattına kadar gelindiğini yazar" diye yumuşatmış. Çelişki Ç-TRAKYA-1920'de AÇIK, üçüncü kaynak aranmamış, Çetin'in seçilme gerekçesi yazılmamış. | BEYANLI (çelişki açık) | |
| Tekirdağ `isg` Yunan→İtilaf 1922-10-16 | Mert s. 159: "16 Ekim 1922 tarihinden itibaren … Tekirdağ'da aynı gün İngiliz birlikleri tarafından işgal edildi." Şehrin İngilizlerce işgalini tarihliyor. | VAR | |
| Lüleburgaz 1922-10-17 | Mert s. 159: "Fransızlar ise ancak 17 Ekim günü Lüleburgaz'ı işgal etmeye başlamışlardı." İşgalin başını tarihliyor. | VAR | |
| Çorlu `isg` Yunan→İtilaf 1922-10-16 | Mert s. 159: "16 Ekim 1922 tarihinden itibaren İtalyan tahliye komisyonu Sinekli'den itibaren Çerkezköy ve Çorlu havalisine vararak aynı gün akşam 21.00 itibaren son Yunan askeri birliklerinin Çerkezköy istasyonundan hareket etmesini sağlarken". Komisyonun yöreye varışını ve Çerkezköy istasyonundan ayrılışı tarihliyor; Çorlu'nun boşaltılmasını ya da devrini değil. Dilimde "BEYANLI YAKLAŞIKLIK" yazılı. | BEYANLI | |
| m-949823 başlık: "İtilaf birlikleri Tekirdağ, Çorlu ve Lüleburgaz'ı Yunan ordusundan devraldı" | Çorlu için kaynakta birlik de devir de yok (yukarıdaki cümle: komisyon, havali). Gövde doğru aktarıyor, `ic_not` beyanlı; başlık Çorlu'yu Tekirdağ'la aynı kesinlikte söylüyor. | BEYANSIZ (başlık) | evet (① çekirdek toprak maddesi) |
| olaylar.js m-943280 notu: "İtilaf taburları 14 Ekim'de geldi, Yunan tahliyesi 1 Kasım'da bitti" | Mert s. 159: "Müttefik piyade taburları 14 Ekim 1922 akşamı … mıntıkalara varmışlardı"; s. 161 (PDF 39): "1 Kasım 1922'de Yunanlıların Doğu Trakya'dan tahliye edilmiş". | VAR | |
| Bilecik `isg` 1921-01-08..01-11, m-949822 | Sofuoğlu-Bilgin s. 367: "8-9 Ocak günü … Pazarcık-Karaköy-Bilecik-Söğüt mıntıkalarının tamamını işgal etmiş" (mıntıka) · s. 369 (PDF 13): İsmet Bey'in emrinde Yunanlıların "10-11 Ocak gecesi kuzeybatıya doğru çekildiği" (İnönü önünden çekilme). Başlangıç 8 Ocak TDV bilecik'ten (açılmadı); bitiş beyanlı. Maddedeki "Bursa'dan üç koldan" ifadesi eserde bulunamadı (arandı: "üç kol"; eser 6 Ocak'ta Yenişehir, İnegöl, Dumlupınar yönlerini sayar). | BEYANLI | |
| m-038802 Linz `t:1645-11-16` | Hengerer s. 251: "…die in den Linzer Vertrag vom 16. November 1645 gemündet hatten". Kayıttaki alıntı kaynakta var. Ama Hámori Nagy, Világtörténet 2012/1-2, s. 3: "a fejedelem és a császár augusztusi békekötésére, amelyet III. Ferdinánd 1645. december 16-án írt alá Linzben" (Ağustos barışını Ferdinand'ın Linz'de imzaladığı gün). Çelişki defterindeki FriVer+ kaydı da 16.12.1645. 16 Aralık'ı iki bağımsız kaynak veriyor, 16 Kasım'ı yalnız Hengerer; "KARAR: 16.11.1645" tek kaynakla verilmiş (`CLAUDE.md` "Hakemli karar": iki bağımsız akademik kaynak). | YANLIŞ (hakem kuralına göre gün 16.12.1645) · katalog 8 | evet (② antlaşma, `onem:4`) |
| m-038872 "Erdel prensi", 6 Temmuz 1704, Gyulafehérvár | Köpeczi s. 2 (basılı sayfa PDF'te görünmüyor): "II. Rákóczi Ferencet 1704. július 6-án választották meg a rendek Gyulafehérvárott erdélyi fejedelemnek." Seçimi tarihliyor. 7 Temmuz (diyetin açılışı) çelişkisi kayıtta yazılı. | VAR | |
| m-029090 `t:1919-02-01`, `kesinlik:"ay"` | Matsaberidze s. 2 dn. 3: "As a result of the elections of February 1919, 109 out of the 130 members of the Constituent Assembly were Social Democrats." Ayı ve çoğunluğu taşır, gün yok; kayıt öyle beyanlı, Vikipedi atfı kaldırılmış. | BEYANLI | |

## Kırılma ± 30 gün madde (33fe48933, bütün `olaylar*.js` + `kronoloji*.js`)

| Kırılma | Madde |
|---|---|
| Havsa 1920-07-25 | YOK: yeri anan madde yok (yalnız 1920-07-20 "Yunan ordusunun Doğu Trakya'yı işgali — Edirne ve Kırklareli"; Havsa'yı anmaz) |
| Malkara 1920-07-26 | YOK: aynı durum |
| Tekirdağ, Çorlu 1922-10-16 · Lüleburgaz 1922-10-17 | m-949823 (aynı gün / −1 g), üçünü de anar |
| Çorlu 1922-10-30 | m-943280, aynı gün |
| Bilecik 1921-01-08 / 01-11 | m-949822 (aynı gün / −3 g; çekilmeyi de anlatır) |

Yapı: `node --check` 6 dosyada temiz (commit'ten çıkarılan kopya). Çorlu: Yunan `isg` 1922-10-16'da biter, İtilaf `isg` 10-16..10-30, `s:` TBMM 10-30'dan; bitişik. `denetle` ölçülmedi.
Sayım (11 birim): VAR 5 · BEYANLI 4 · BEYANSIZ 1 · YANLIŞ 1 · AÇILAMADI 0 | AĞIR 2.
Eski hatalar (bu iki commit'in değil): Havsa ve Malkara 1920 işgal başı maddesiz.

## Hüküm: GİRMEZ (iki madde düzelene kadar; ötekiler tutuyor)

Başlık başlık:
- Havsa 25.07.1920, Malkara 26.07.1920 (Çetin s. 237): **DOĞRU** (Malkara çelişkisi açık, beyanlı).
- Tekirdağ 16.10 / Lüleburgaz 17.10.1922 (Mert s. 159): **DOĞRU**.
- Çorlu 16.10.1922: dilim **BEYANLI** (yazanın dediği gibi çıkarım; kaynak boşaltma demiyor); m-949823 **başlığı YANLIŞ/BEYANSIZ**: Çorlu'yu "devraldı" diye söylüyor.
- Bilecik Ocak 1921: **DOĞRU** (beyanlı; "üç koldan" kaynakta bulunamadı).
- Linz 16.11.1645 (Hengerer): **YANLIŞ**: Hengerer öyle yazıyor, ama iki bağımsız kaynak 16.12.1645 veriyor.
- m-038872 (Köpeczi): **DOĞRU**. m-029090 (Şubat 1919, ay): **DOĞRU**.

Girmesi için:
1. m-038802: gün 16.12.1645 (Hámori Nagy 2012 s. 3 + FriVer+ pa000299-1974; FriVer+ yazan ya da hakem tarafından açılmalı, ben açmadım); Hengerer'in 16 Kasım'ı `ic_not`a çelişki olarak; Ç-VIKI2-3012-4'teki "KARAR 16.11" geri alınmalı. Madde `d:` metni Ağustos anlaşması ile Aralık onayını ayırmalı.
2. m-949823 başlığı Çorlu'yu devralınmış gibi söylememeli (ör. "İtilaf birlikleri Tekirdağ ve Lüleburgaz'a girdi; tahliye komisyonu Çorlu yöresinde").
Düzeltme önerileri (girişi durdurmaz):
3. Malkara `kaynak:`ında Mert'in cümlesi aslına uygun aktarılmalı ("bu iki kasabayı işgal ederken"); Ç-TRAKYA-1920'ye seçim gerekçesi ya da üçüncü kaynak.
4. m-949822 "Bursa'dan üç koldan" ifadesi kaynağa bağlanmalı ya da çıkarılmalı.
5. Havsa ve Malkara'nın 1920 işgal başına yeri anan madde (ya da 20 Temmuz maddesine adları).
Doğrulananlar (yeniden yapılmasın): Çetin s. 237 günleri; Mert s. 159'un 14, 16, 17 Ekim cümleleri ve s. 161'in 1 Kasım cümlesi; Sofuoğlu-Bilgin s. 367 ve 369; Hengerer s. 251 alıntısı; Köpeczi cümlesi; Matsaberidze cümlesi.
Not: B-BIRLESIK9-3012-4'ten "KARAR: Emre" kaldırılmış, hukukî sahip kararı Ç-ELVIYE-1918'de koordinatör kararı olarak yazılmış; defter metni "açık hüküm veren kaynak okunmadı" diyor. İçerik hükmüm değişmedi (BEYANLI); kararın Emre'ye sorulup sorulmayacağı koordinatörün işidir.
Borç ve çelişki: BORÇ: FriVer+ ve MEK 03407/254 denetçi tarafından okunmadı · Havsa/Malkara 1920 maddesiz. ÇELİŞKİ: Linz 16.11 / 16.12.1645 (Hengerer / Hámori Nagy + FriVer+): defterdeki karar kuralla çelişiyor.
