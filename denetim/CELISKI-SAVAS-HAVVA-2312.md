# CELISKI-SAVAS-HAVVA-2312 — savaş günü çelişkileri, hakemli karar

Oturum: HAVVA 23 Aralık 2026 (dal `celiski-savas-havva-2312`). Kural: CLAUDE.md "Hakemli karar". HAKEM SONUCU için birbirinden bağımsız en az iki akademik kaynak aynı günü vermeli; yoksa "AÇIK — TDV günü korunur". TDV'ye yeniden istek atılmadı (bot doğrulaması); TDV iddiaları önceki kart ajanlarının notlarından (`origin/savas-tam-havva-2312-c` ve `-b`) alındı. İndirilenler `Documents\atlas-kaynaklar\celiski-havva\` altında (repoda yok). Veri dosyalarına dokunulmadı.

## SV1 — Edirne'nin geri alınışı, Temmuz 1913

Çelişki: TDV "Edirne" 21 Temmuz ↔ TDV "Enver Paşa" 22 Temmuz. Atlas günü 21 Temmuz.
Daha önceki defter notu (`ic_not_ham_gun`, m-016918): TDV Edirne 21, TDV Bulgaristan 20, Çetin (TÜBA) 21, TTK "Balkan Harbi" 22, Zamacı 23, Tamat 22 (işgalin sonu).

Okunan kaynaklar (bu oturumda):
- Sabahattin Öztaş – İsmail Koçan, "II. Balkan Savaşı'nda Doğu Trakya'nın Bulgar İşgalinden Kurtarılması", Humanitas 11 (INCSOS VIII), 2023, s.273-297 (bölüm başlığı s.293-294). URL: https://dergipark.org.tr/tr/download/article-file/3042960. Süer (1981, Genelkurmay resmî harp tarihi s.419) ve Kutay'a dayanır. Başlık: "22 Temmuz 1913: Edirne'nin Kurtarılması". Aynen: "Bulgarlar, Edirne'yi 21/22 Temmuz gecesi boşaltmaya başlamış, son çekilen grup saat 04.00'te şehirden ayrılmıştır." Aynen (Enver'in telgrafı): "Yarbay Enver, 22 Temmuz saat 10.30'da Başkomutanlığa şu telgrafı çekmiştir: 'şimdi Edirne'ye girildi'". 21 Temmuz yalnız dış mahallelere varış günüdür.
- Devlet Arşivleri Genel Müdürlüğü, Osmanlı Arşivi Daire Bşk. Yayın No 128, *Osmanlı Belgelerinde Balkan Savaşları II*, İstanbul 2013, giriş. URL: https://www.devletarsivleri.gov.tr/cdn?fileId=154. Aynen: "Londra Antlaşması'nın çizmiş olduğu Midye-Enez hattını geçen Osmanlı ordusu 22 Temmuz 1913'te Edirne'yi küçük çaplı çatışmalar dışında silah kullanmadan geri aldı." (Sayfa no: giriş bölümü, tam sayfa okunmadı.)
- Hakan Şallı, "Balkan Savaşları'nda Edirne'de Görev Yapan Türk Savaş Muhabirleri", History Studies 14/3 (2022) s.679-709 (birincil basın): İkdam/Tasfir-i Efkâr muhabirinin Babaeski'den 22 Temmuz 1913 telgrafı: "Kırkkilise ve Edirne kısa bir müsademeyi müteakib zabt olundu." Yani 22 Temmuz'da şehir alınmış; 23 Temmuz'u dışlar. URL: https://dergipark.org.tr/en/download/article-file/3602447.
- Ayşe Zamacı, Balkan Araştırma Enstitüsü Dergisi 9/1 (2020) s.235: "21 Temmuz'da Lüleburgaz ve Vize, 22 Temmuz'da Kırklareli, 23 Temmuz'da ise Edirne geri alınarak..." (23; Şallı'nın 22 Temmuz telgrafıyla ve Süer'in telgrafıyla çelişir, dipnot 15 kaynağı okunmadı).
- Okunmadı: TDV Edirne/Enver Paşa/Bulgaristan (yeniden istek yok; önceki ajan notundan), Çetin (TÜBA), TTK "Balkan Harbi", Tamat 2017, Süer 1981 (Öztaş-Koçan üzerinden ikinci el).

Hüküm: **HAKEM SONUCU 22 Temmuz 1913.** Bağımsız iki akademik/arşiv kaynağı (Devlet Arşivleri yayını 2013; Öztaş-Koçan 2023, Genelkurmay Süer 1981 telgrafı) + birincil basın (Şallı 2022) 22'yi verir; bu TDV "Edirne"nin 21'ine karşı seçilir. TDV Edirne'nin 21'i muhtemelen "dış mahallelere varış / Bulgar çekilmesinin başlaması" gününü yazar. Gerekçe: Bulgar tahliyesi 21/22 gecesi, şehre giriş 22 Temmuz sabahı.
Veri önerisi: `data/olaylar_ek.js:91` (m-016918) `t:"1913-07-21"` → `"1913-07-22"`, `ic_not_ham_gun`a "HAKEM SONUCU 22 (DA Yayın 128; Öztaş-Koçan 2023 s.293-294 / Süer 1981 s.419)"; `data/kronoloji_balkan.js:587` (m-016919) `t` aynı; `data/savaslar.js:311` `t:"1913-07-21"` → 22 (Değişmez 2: bu üç kayıt ve yerlesimler.js Edirne `s:` kırılması aynı güne taşınmalı; ±30 gün kuralı bozulmasın). Bulgar işgali bitişi (yerlesimler.js Edirne dönemi) de 22 olmalı.

## SV2 — Dazimon (Anzen) Savaşı, 838

Çelişki: Güzel-Kaya makalesi 20 Temmuz 838 ↔ atlas/TDV "Bizans" 22 Temmuz 838 (Jülyen).
Kaynaklar:
- Fatih Güzel – Murat Kaya, "Anadolu'da İlk Türk Zaferi: Dazimon", Türkiye İlahiyat Araştırmaları Dergisi 8/4 (2024) s.665-680, DOI 10.32711/tiad.1551428; https://dergipark.org.tr/tr/download/article-file/4220147. Aynen: "25 Şaban 223 / 20 Temmuz 838 tarihinde vuku [bulan] savaşın yeri ile alakalı olarak..." (kaynak olarak Ramsay, Taberî 9/61-62, İbnü'l-Esîr 6/40-41 dipnotları yakınında; gün için açık dayanak gösterilmez).
- Hicrî çevirme (tablo takvimi, Jülyen): 23 Şaban 223 = 20 Temmuz 838; **25 Şaban 223 = 22 Temmuz 838**. Yani makalenin kendi hicrî günü (25 Şaban) tablo takvimine göre 22 Temmuz'a düşer, 20 Temmuz'a değil; 20 Temmuz büyük olasılıkla çeviri/dizgi kayması.
- TDV "Bizans" (kronolojideki alıntı; yeniden bakılmadı): 22 Temmuz.
- Okunamayan: Vasiliev *Byzance et les Arabes* I (archive.org ödünç, 401/404), Treadgold 1997 (ödünç), Cambridge Medieval History IV (ödünç), Taberî/Bosworth, Sümer Belleten 1987. PBE (pbe.kcl.ac.uk D01/F87, D00/F76) yalnız yıl veriyor, gün yok.
Hüküm: **AÇIK — TDV günü (22 Temmuz 838 Jülyen) korunur.** 20 Temmuz tek kaynağa dayanıyor ve o kaynağın kendi hicrî günü 22'ye çevriliyor; bağımsız ikinci kaynak yok. (Vikipedi'nin 22 Temmuz'u kaynak sayılmaz.)
Veri önerisi: değişiklik yok. `data/kronoloji_cok_bizans_r3b.js:85` (m-032397) `ic_not`a "Güzel-Kaya 2024 20 Temmuz (25 Şaban 223 tablo takvimiyle 22 Temmuz'a düşer); 22 korundu" eklenebilir.

## SV3 — Selçuklu'nun Trabzon seferi: 1228 ↔ 1223

Çelişki: atlas 1228-01-01 (TDV "Trabzon": "625/1228", Gıyâseddin Keyhusrev esir) ↔ Rum kaynakları ve Keçiş 2012: 1223 (sefer yılı, gün yok).
Kaynaklar:
- Murat Keçiş, Muğla Üniv. SBE Dergisi 28 (2012) s.40-55; https://dergipark.org.tr/tr/download/article-file/217219. Panaretos: "1223 yılında, Gidos'un saltanatının ikinci yılında Melik Sultan Trabzon'a geldi ve ordusu tamamen yok edildi." Lazaropoulos'un Synopsis'i bu seferi 6731 (=1222/23) yazar; Keçiş Lazaropoulos'un olayı 1228 Trabzon-Sinop seferiyle karıştırmış olabileceğini de tartışır; Shukurov'un 1230 önerisini Peacock "eksik delil" bulur.
- Elizabeth A. Zachariadou, "Trebizond and Turks (1352-1402)", Archeion Pontou / Black Sea, Atina 1979 (Keçiş çevirisinden, ilgili yayın; https://dergipark.org.tr/en/download/article-file/114053). Aynen: "iki Trabzon kaynağının verdiği tarih 6731=1222/23'dür; Panaretos bu olayın I. Andronikos'un iktidarının ikinci yılında -ki bu tarih 1223'dür-". Turan'ın (Selçuklular s.361-363) olayı 1228'e koyduğunu da yazar ve olayları "daha doğru" verdiğini söyler.
- Yener – Çapan, ESOSDER 25/2 (2026) s.351-365 (https://dergipark.org.tr/tr/download/article-file/5528213): "Rum kaynakları seferin tarihini 1223 olarak kaydetmekteyken, ... İbn Nazif 1225 ..., İbnü'l-Esir ... 1228'de ... Sinop". Yani tarih literatürde ihtilaflıdır.
- 1228 tarafı: TDV "Trabzon" (okunmadı bu oturumda), Turan; Tellioğlu, Uluslararası Karadeniz İncelemeleri 33 (2009): "1228'de Selçuklu Sultanının Trabzon üzerine sefere çıkmasıyla..." (tek cümle, kaynaksız); Güleç-Bingöl, MAKÜ SBED 42 (2025): "1228 yılında elde ettiği askerî başarı" (Trabzon'un Sinop'a başarısı, Selçuklu seferi değil).
- Okunmadı: Panaretos/Lazaropoulos metinleri (Lampsides/Fontes), Shukurov 2001, İbn Bibi, TDV Trabzon.
Hüküm: **Kısmen HAKEM SONUCU: Melik'in (Alâeddin Keykubad'ın oğlu) Trabzon seferi 1223'tür (yalnız yıl; gün hiçbir kaynakta yok).** Dayanak: birincil Rum kaynakları (Panaretos, Lazaropoulos) ve bunları okuyan üç akademik çalışma (Zachariadou 1979, Keçiş 2012, Yener-Çapan 2026); 1228 yalnız Turan/TDV çizgisinde ve olayı Gıyâseddin Keyhusrev'e bağlıyor. Ancak 1228'de ayrı bir Selçuklu-Trabzon karşılaşması olup olmadığı AÇIK (Shukurov 1230 önerir, Peacock itiraz eder); atlas satırındaki "Keyhusrev esir düştü" Rum kaynaklarındaki "Melik esir" ile örtüşmüyor.
Veri önerisi: `data/kronoloji_cok_once1281_anadolu.js:2106-2121` (m-006786) ve `data/devletler.js:2634` (m-023128): `t:"1228-01-01"` → `"1223-01-01"`, `gun:"1223 (yalnız yıl teyitli; gün teyitsiz)"`, `kisiler`'de komutan "Melik (Alâeddin Keykubad'ın oğlu)" olarak, ic_not'a TDV 1228 ile çelişki ve "Keyhusrev" kimliğinin tartışmalı olduğu. Sınıra bağlı değil (seferin toprak etkisi yok) olduğundan 1223-01-01'e inmesinde Değişmez 2 riski yok; ±30 gün kırılması ölçülmeli.

## SV4 — İkinci Rus-İran Savaşı'nın başlangıcı, Temmuz 1826

Çelişki: Yeşilot (2008) İran ordusunun harekete geçişi 16 Temmuz 1826 ↔ kronoloji (m-014995, `data/kronoloji_iran.js:292`) 19 Temmuz 1826 (kaynak: Encyclopaedia Iranica "Russia vii", gün bu maddeden değil).
Kaynaklar:
- Okan Yeşilot, "Türkmençay Antlaşması ve Sonuçları", Atatürk Üniv. Türkiyat Araştırmaları Enst. Dergisi 36 (2008) s.187-199: "16 Temmuz 1826" (takvim belirtilmez; önceki ajan okumuş, bu oturumda yeniden okunmadı).
- Serkan Keçeci, *The grand strategy of the Russian Empire in the Caucasus against its southern rivals (1821-1833)*, LSE PhD 2016, https://researchonline.lse.ac.uk/id/eprint/134463/: yalnız "when war broke out between Iran and Russia" Temmuz 1826 ve "Towards the end of July 1826 ... besieged the fortress of Shūsha" (gün yok).
- Baddeley, *Russian Conquest of the Caucasus* (1908, archive.org cu31924028754616): başlangıç gününü vermez (grep: 1826 Temmuz için yalnız 29 Temmuz Nikola yazısı).
- Arama özetinde (okunmadı, sayılmaz): Rus kaynağında "16 (28) июля 1826" (Eski/Yeni takvim) ve bir Vikipedi kullanıcı taslağında "19 Temmuz (O.S.)"; ikisi de kaynak değil, prlib.ru ve booksite.ru erişim engeli verdi (atlatılmadı). Encyclopaedia Iranica (iranicaonline.org/?p=4414) 403, okunmadı; Behrooz, Iranian Studies 2013 tam metin kapalı.
- Takvim: 16 Temmuz Jülyen = 28 Temmuz Gregoryen (12 gün); Rusya'da 1918'e kadar Jülyen, kronolojideki 19 Temmuz Gregoryen kabul edilirse Jülyen karşılığı 7 Temmuz olurdu; hiçbir okunan kaynak bunu desteklemiyor.
Hüküm: **AÇIK — atlas günü (19 Temmuz) korunur** (TDV'de bu olay yok; iki bağımsız akademik kaynak aynı günü vermiyor). Not: Yeşilot'un 16 Temmuz'u büyük olasılıkla Rus (Jülyen) takvimidir; Gregoryen karşılığı 28 Temmuz'dur ve 19 Temmuz'u hiçbir okunan kaynak vermez. Bu, hakemli karar için Rusça birincil kaynak (Potto/Zubov) ya da Behrooz 2013 okunmasını gerektirir.
Veri önerisi: değişiklik yok; `data/kronoloji_iran.js:292`e "gün kaynaksız: Yeşilot 16 Temmuz (takvim belirsiz, muhtemelen Jülyen = 28 Temmuz Gregoryen)" ic_not uyarısı. Gün doğrulanana dek kronoloji maddesi "yalnız ay teyitli" sayılmalı.

## SV5 — Hisarcık (Grocka) Muharebesi, 1739

Çelişki: Karagöz 2018 "20 Temmuz 1739" ↔ atlas 22 Temmuz 1739 (`data/olaylar_ek5.js:303` m-013532; `data/kronoloji_habsburg.js:382` m-013533; `data/savaslar.js:154`).
- Hakan Karagöz, "Belgrad-ı Dârü'l-Cihâd'da Osmanlı Hâkimiyetinin Yeniden Tesisi (1739)", Güneydoğu Avrupa Araştırmaları Dergisi 33 (2018) s.183-205 (https://dergipark.org.tr/tr/download/article-file/1035745). Aynen: "Hisarcık Muharebesi'nde (20 Temmuz 1739) öncü süvari birliklerinin ordudan ayrılarak harp sahasında avantajlı bir konum elde etmeleri" — sonuç bölümünde tek geçiş; dipnot 21 HHStA Türkenkrieg 1739 Karton 500/13-83'e gönderir, makalede muharebe anlatısı yok.
- Hessisches Staatsarchiv Marburg, WHK 20/34 (çağdaş savaş planı): "Von der Battaille bey Krozka de 22. July 1739" (https://www.archivportal-d.de/item/XA7GT3XASSGMS6KXZ3LB5DJGT2KKDBZE; katalog kaydı okundu, harita görüntüsü okunmadı). Birincil belge, Habsburg tarafı (Gregoryen).
- Selim Güngörürler, Boğaziçi Üniv. YL tezi 2011 (The 1736-39 War...): Hisarcık/Grocka muharebesini anmaz (metin taraması boş).
- Okunmadı: Hammer, Jorga, TDV Hisarcık/Belgrad, HHStA Türkenkrieg kartonu; 21-22 Temmuz diyen Vikipedi kaynak değil.
Hüküm: **AÇIK — atlas günü (22 Temmuz 1739) korunur.** 20 Temmuz tek akademik kaynakta, anlatısız bir parantezdir; 22'yi çağdaş birincil plan destekler; iki bağımsız akademik kaynak 20'de buluşmuyor.
Veri önerisi: değişiklik yok; ic_not'a "Karagöz 2018 20 Temmuz (tek parantez; HHStA dipnotu); WHK 20/34 çağdaş plan 22 Temmuz" eklenebilir.

## SV6 — Kağaverd (Kars 1745) bozgunu

Çelişki: Demlikoğlu 2025 çatışmanın başlangıcı 10 Ağustos 1745 (12 Receb 1158) ↔ atlas 21 Ağustos 1745 (`data/olaylar_h7_asama.js:132` m-013596; TDV "Nâdir Şah" 23 Receb 1158 = 21 Ağustos, arama özetinden; TDV yeniden istenmedi).
- Uğur Demlikoğlu, Mukaddime 16/1 (2025) s.83-112 (https://dergipark.org.tr/tr/download/article-file/4472890). Aynen: "Osmanlı Ordusu 10 Ağustos 1745 (H. 12 Receb 1158) tarihinde Revan'a yakın Tegarved denilen Nadir Şah'ın kuvvetleriyle karşı karşıya geldi." Ardından 3 gün metris muharebesi ve serasker ölümü; bozgun günü ayrıca yazılı değil.
- TDV "Mehmed Paşa, Yeğen" (arama özetinden, okunmadı): Hammer'e göre ölüm 16 Receb 1158 = 14 Ağustos 1745 (tablo takvimiyle). Bu, TDV "Nâdir Şah"ın bozgun günü 23 Receb'den (21 Ağustos) 7 gün önce; iki TDV maddesi birbirini tutmuyor olabilir.
- Hicrî çevirme (tablo): 12 Receb 1158 = 10 Ağustos 1745 (Gregoryen); 16 Receb = 14 Ağustos; 23 Receb = 21 Ağustos.
- Okunmadı: İzzî Süleyman, Ateş 2012, Hammer, Shahed 2016, Axworthy; Vikipedi "Battle of Kars (1745)" 9-19 Ağustos diyor (kaynak değil).
Hüküm: **AÇIK — atlas günü (21 Ağustos) korunur.** Demlikoğlu çatışmanın başlangıcını verir (bozgun günüyle çelişmez); bozgun gününü aynen veren ikinci bağımsız akademik kaynak yok. Şüphe: Yeğen Mehmed'in ölümü (yaklaşık 14 Ağustos) ile bozgun günü 21 Ağustos arasındaki 7 günlük açık, Hammer/İzzî okunana dek çözülemez.
Veri önerisi: değişiklik yok; ic_not'a "çatışma başlangıcı 10 Ağustos (Demlikoğlu 2025); Yeğen ölümü 16 Receb 1158 = 14 Ağustos (TDV Yeğen, Hammer); bozgun günü 21 yalnız TDV Nâdir Şah" yazılmalı.

## SV7 — Korfu kuşatmasının kaldırılması, 1716

Çelişki: Özçelik 2025 kuşatmayı kaldırma kararı 22 Ağustos 1716 ↔ atlas 20 Ağustos 1716 (`data/olaylar_ek5.js:288` m-013256; `data/kronoloji_venedik.js:512` m-013257; `data/savaslar.js:146`; kaynak TDV korfu).
- Emirhan Özçelik, "Mora Seferlerinde Osmanlı Donanması (1715-1718)", Istranca Tarih Araştırmaları Dergisi 3/2 (2025) (https://dergipark.org.tr/tr/download/article-file/4779541). Aynen: "Venedik kalyonları 5 Ağustos (16 Şa'bân) ve 20 Ağustos'ta (2 Ramazan) iki defa Osmanlı donanmasına saldırma teşebbüsünde bulunmuş" ve "Kaptanıderya Canım Hoca Mehmed Paşa 22 Ağustos 1716'da (4 Ramazan 1128) kuşatmayı [kaldırmaya karar verdi]". Yani 20 Ağustos Venedik saldırı girişimidir. Tablo takvimiyle 4 Ramazan 1128 = 22 Ağustos 1716 (Gregoryen): iki takvim uyumlu.
- Royal Collection Trust harita kayıtları (militarymaps.rct.uk; "28 Temmuz-22 Ağustos 1716"): yalnız arama özeti, siteler 403 verdi, okunmadı, sayılmaz.
- Okunmadı: Rivista Militare 2012 art.11 (bağlantı kurulamadı), Hatzopoulos 1999, Candiani, TDV Korfu (atlas kaynağı).
Hüküm: **AÇIK — TDV/atlas günü (20 Ağustos) korunur**; ancak 22 Ağustos'un tek okunmuş akademik kaynağı Özçelik'tir ve iki takvimde tutarlıdır; ikinci bağımsız kaynak bulunamadı. 20 Ağustos'un "kuşatmanın sona ermesi" değil Venedik saldırı girişimi olabileceği not edilir (Özçelik 22'yi karar günü yazar; fiilî çekilme günü ayrıca okunmadı).
Veri önerisi: hakem çıkana dek değişiklik yok; ikinci akademik kaynak (Hatzopoulos/Candiani) okunursa m-013256/-57 ve savaslar.js:146 → 1716-08-22.

## SV8 — Bağdat 1638, aman/teslim günü

Çelişki: Gökçek 2026 aman günü 25 Aralık 1638 (18 Şaban 1048) ↔ atlas 24 Aralık 1638 (`data/olaylar_ek5.js:247` m-012384; `data/kronoloji_iran.js:198` m-012386). Okunan ikinci eser üçüncü bir gün verir.
- Mehmet Fatih Gökçek, "17. Yüzyıl Mısır'ından Osmanlı Seferlerine Bakmak: IV. Murad'ın 1638 Bağdat Seferi Örneği", Mavi Atlas 14/1 (2026) s.32-55 (https://dergipark.org.tr/tr/download/article-file/5381081; dayanak Kâdîzâde Ahmed Çelebi 2021 s.56-57). Aynen: "18 Şaban 1048/25 Aralık 1638 sabahında ... Müdafiler, gün içinde sur ve burçlardan aman talebinde bulundular." Aynı makale yağmurun "17 Şaban 1048/24 Aralık 1638'de" başladığını da yazar.
- M. F. Gökçek, "IV. Murad'ın Bağdat Seferi'ne Dair Anonim Bir Eser: Feth-i Bağdâd Kıssası", Türkiyat Araştırmaları Enst. Dergisi 61 (2018) s.269-296 (https://dergipark.org.tr/en/download/article-file/908432; anonim görgü tanığı eser, vr. 308b-317b). Aynen: "Sadrazam Mustafa Paşa 26 Aralık 1638'de ... fermanını ... duyurmalarını emretti." "Yaklaşık 6 saat süren çarpışmadan sonra müdafiler eman talebinde bulundu." ve "Bağdat Kalesi yaklaşık 40 gün süren bir kuşatmadan sonra 26 Aralık 1638'de vire ile fethedildi." Aynı makalede 24 Aralık: sadrazamın rüyası; 25 Aralık: hazırlık.
- Hicrî çevirme (tablo): 17 Şaban 1048 = 24 Aralık, 18 Şaban = 25 Aralık 1638 (Gregoryen); Jülyen karşılığı 15 Aralık: atlas Gregoryen ister, kaynaklar Gregoryen çevirisiyle yazılmış.
- Okunmadı: TDV Bağdat/Murad IV (atlas 24'ünün kaynağı), Müteferrika Târîhü'l-ihtimâm, Hallâk, Kuzdede, Sahillioğlu menzilnâme; Kılıç, Kasr-ı Şirin makalesi (OCR bozuk, Bağdat günü içermedi).
Hüküm: **AÇIK — atlas/TDV günü (24 Aralık) korunur.** İki bağımsız birincil dayanak aynı günü vermiyor: Kâdîzâde (Gökçek 2026) 25, Kıssa (Gökçek 2018) 26; 24 Aralık Gökçek'in iki makalesinde de yalnız öncül gündür (yağmur başlangıcı, sadrazamın rüyası). İki makale aynı yazarındır; 25 ile 26 arasında da kronolojik uzlaşma yok (Kıssa'da umumî hücum günü = aman günü).
Veri önerisi: değişiklik yok; ic_not'a üç günlü tablo (24 TDV; 25 Kâdîzâde/Gökçek 2026; 26 Kıssa/Gökçek 2018) yazılmalı. 24'ün korunması için TDV metni yeniden okunup "aman mı, kale teslimi mi, hutbe mi" ayrımı aranmalı.

## SV9 — Malaka'nın Portekizlilerce alınışı, 1511 (koordinatör eki)

Çelişki: TDV "Malaka" 10 Ağustos 1511 ↔ Cajani, Didactica Historica 7 (2021) 24 Ağustos 1511. Atlas: `data/kronoloji_portekiz.js:209` m-010514 `1511-08-10`; `data/olaylar_p0047.js:29` m-010515 `1511-08-10`; `data/devletler.js:5994`, `7766` 1511-08-10; `devletler.js:18852` `portekiz-malaka` f `1511-08-10`; `devletler.js:18853` m-024943 ile künye/yerleşim `1511-08-24`. Atlas içinde de 10/24 ikiliği var.
- Cajani 2021 (Didactica Historica 7): aranıp bulunamadı, okunmadı (iddia koordinatör brifinden).
- The Commentaries of the Great Afonso Dalboquerque, çev. W. de G. Birch, Hakluyt Society, c.III (1880) (archive.org in.ernet.dli.2015.282091; Brás de Albuquerque derlemesi, s.108-123): ilk saldırı "St. James'in günü" (25 Temmuz); ikinci saldırı öncesi konseyde "sixteen days having already elapsed since this took place" (25 Temmuz + 16 gün = yaklaşık 10 Ağustos, bu bir çıkarımdır); sonra köprünün alınışı ve "ten days running" süren çatışma; nihai düşüş ve Sultan'ın kaçışı için gün yazmaz.
- H. Morse Stephens, Albuquerque (Rulers of India, 1892; Gutenberg 31226): 25 Temmuz ilk saldırı; ikinci saldırı "a second attack" (gün yok).
- Pedro Barreto de Resende, Livro do Estado da Índia Oriental (c.1635), Birch'in Commentaries ekinde (Cambridge UP): "foy conquistada e fundada pello insigne Afonso de Albuquerque em quinze de Agosto de mil quinhẽtos e onze" (15 Ağustos; kale kuruluşu / Assumpção yortusu).
- Marinha Museu "Tomada de Malaca, a 24 de Agosto de 1511" (cultura.marinha.pt, kurumsal efemeride sayfası, hakemli değil; arama özeti): 24 Ağustos.
- Okunmadı: Cajani 2021, Barros Décadas II, Correia Lendas, Castanheda, Diffie-Winius, Subrahmanyam; Cambridge History of Southeast Asia (atlasta yalnız yıl).
Hüküm: **AÇIK — TDV günü (10 Ağustos) korunur.** Dört gün geçiyor (10 TDV; 15 Resende; 24 Cajani/Marinha; Commentaries dolaylı ≈10) ve her biri farklı olay olabilir: 10 Ağustos ikinci saldırı/köprü, 15 Ağustos kale kuruluşu, 24 Ağustos Sultan'ın çekilişi/şehrin tam teslimi. Bağımsız iki akademik kaynak aynı günü vermiyor.
Veri önerisi: Malaka için iki ayrı olay ayrıştırılmalı (saldırı günü ≠ teslim günü); `devletler.js:18853` ve künye 24 Ağustos'un kaynağı (TDV 10 diyor) düzeltilmeli; hakem için Barros/Correia/Cajani metni okunmalı.

## SV10 — Sennâr'a giriş, Mısır'ın Sudan seferi, 1821 (koordinatör eki)

Çelişki: kart/atlas 14 Haziran 1821 (`data/kronoloji_misir.js:134` m-014888; kaynak TDV Fûnc/Sudan) ↔ Holt-Daly "muhtemelen 13 Haziran".
- Emanuel Bešká, "Muḥammad ʿAlī's Conquest of Sudan (1820-1824)", Asian and African Studies 28/1 (2019) (https://www.sav.sk/journals/uploads/0521120903_BESKA_final.pdf). Aynen: "entry into the capital of Sinnār on 13 or 14 June 1821" (dipnot 91: Hill, Egypt in the Sudan s.10; Macmichael II s.386; English s.151-152; Holt, Sudan of the Three Niles s.81). Dipnot 92: Bādī, Wad Madanī'de Ismail Kâmil'e teslim oldu ve ordu başkente varışından bir gün önce (English).
- George Bethune English, A Narrative of the Expedition to Dongola and Sennaar (1822) (Gutenberg 17592; görgü tanığı): "We stayed on the Sennaar side of the Bahar el Abiud till the 1st of Ramadan, when the army commenced its march for Sennaar" ve "The army reached Sennaar in thirteen days." Tablo takvimiyle 1 Ramazan 1236 = 2 Haziran 1821; 13 gün sonra 14 Haziran (varış 13. ya da 14. gün; hilâl gözlemi ±1 gün).
- Okunmadı: Hill 1959 (ödünç), Holt-Daly (doğrudan okunmadı; "muhtemelen 13 Haziran" brif iddiası), Holt 1961 s.81, Macmichael, Spaulding. Vikipedi "12 Haziran" kaynak değil.
Hüküm: **AÇIK — atlas günü (14 Haziran 1821) korunur.** Hiçbir okunan kaynak tek gün vermiyor: Bešká 13 veya 14; English'in 13 günlük yürüyüşü hicrî tabloyla 14 Haziran'a işaret eder ama hilâl farkıyla 13-15 arası kalır; Holt-Daly'nin 13'ü kendi hedge'i. Bağımsız iki kaynak aynı günde buluşmuyor.
Veri önerisi: değişiklik yok; `data/kronoloji_misir.js:134` ic_not'a "gün 13/14 Haziran (Bešká 2019; English 1822: 1 Ramazan 1236 + 13 gün); 14 korundu" eklenebilir.
