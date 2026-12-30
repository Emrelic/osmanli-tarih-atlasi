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
