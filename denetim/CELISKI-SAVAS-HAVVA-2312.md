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
