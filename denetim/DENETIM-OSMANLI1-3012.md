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
