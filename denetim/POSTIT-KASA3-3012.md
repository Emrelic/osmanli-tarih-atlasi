# POSTIT-KASA3-3012: ölçüm ve kaynak listesi (30.12.2026)

Kapsam: #741, #742, #743, #716, #717, #657, #658, #736, #737. Bu belge yalnız ölçüm ve kaynak listesidir.
**Hüküm verilmedi, veri ve kod değiştirilmedi, notlara cevap yazılmadı** (koordinatörün iş bölümü değişikliği).
"Sonnet düzeltmesi" yoktur. Hükmü ayrı bir adım verecek.

Ölçüm ağacı: `origin/kasa3-3012` (e7e22e3fbb); karşılaştırma `origin/main` (89914205a0) ve `origin/gezi-beylik-3012` (3b3972ccc5).
Dokuz notun dokuzu da `not.py al --havuz --model sonnet` ile `oturum:da20bd` etiketine alındı; alınmadan önce hiçbirinde `oturum:` etiketi yoktu.
denetle / paketle / damga / push kapısı koşmadı.

Aşağıdaki adreslerin **hiçbiri bu adımda açılıp okunmadı**. "Arama" yazanlar yalnız arama sonucunda görüldü; "depo" yazanlar önceki
oturumların kayıtlarındaki beyandır. TDV ve iranicaonline'a istek yapılmadı.

## #741 Antalya 1402-1423
- Notta 4 cevap var (durum `cozuldu`, `kosu-bekliyor`); son cevap dal `gezi-beylik-3012`yi gösteriyor.
- `gezi-beylik`: Elmalı, Finike, Kaş 28.07-15.09.1402 `timurlu`, 15.09.1402-09.02.1423 `karaman`; Antalya'da 28.07.1402-09.02.1423 `d:` dışı (Osmanlı) dilim, `kesinlik:"yaklasik"`.
- `kasa3` ve `main`: dördü de 28.07.1402-01.01.1423 `teke`. Yani düzeltme ne bu dalda ne `main`de (dal 21 commit ileride).
- Kaynaklar (depo, not yorumları): S. Alıç, MJH XIV (2024), s. 145-146; S. Kofoğlu, SEMA 4 (2019), s. 42-43; Y. Başkan, İÜ doktora tezi (2007), s. 35, 39;
  M. A. Erdoğru, Tarih İncelemeleri Dergisi 10 (1995), s. 92, 95, https://dergipark.org.tr/tr/pub/egetid/article/68615. Yorumlarda "okunmadı" denen: Tekindağ 1977, Flemming 1964.
- Dikkat: notun gövdesi "H. Başkan", cevaplar "Y. Başkan" yazıyor; ad teyit edilmeli.

## #742 İzmir çevresi 1344-1402
- Notta 2 cevap var (`cozuldu`, `kosu-bekliyor`).
- `gezi-beylik`: Kadifekale (1317), Urla (1329), Bornova (1329), Menemen (1313) noktaları var. `kasa3`te bu dört nokta yok; dördü `main`de de yok.
- Kaynaklar (depo): F. Adıtatar, Tarih Araştırmaları Dergisi 39/68 (2020), s. 183, 199; H. Arslan (2016); V. Günay, Tarih İncelemeleri Dergisi 23/2 (2008), s. 185; R. Duran (1996).

## #743 Batum / Sohum kıyısı 1490-1578
- Notta 2 cevap var (`cozuldu`, `kosu-bekliyor`).
- `gezi-beylik`: Batum 1490 Güryel, 11.12.1564'te biter; 1609-1617 ve 1660-1703 Güryel. Hulo 1490 Samtshe, 1535-1574 Güryel, 1609-1617 Güryel. Sohum 1490 İmereti, 29.05.1555-09.08.1578 Megrelya.
- `kasa3`: Batum, Hulo, Sohum 09.08.1578'e dek `gurcistan`. Düzeltme bu dalda yok.
- Kaynaklar (depo): Z. Shashikadze, Herald of Oriental Studies 6/2 (2023), s. 36-43; M. Kazdal, Düzce Ü. İlahiyat Dergisi 6/2 (2022), s. 215; Beradze, Topuria, Khorava.

## #716 Şerşel, Medea, Miliana, Blida 1830
- `kasa3` ve `gezi-beylik`: 05.07.1830-22.11.1832 `v:` (hükümranlık iddiası), sonra Abdülkadir; Fransa günleri Şerşel 15.03.1840, Medea 17.05.1840, Miliana 08.06.1840, Blida 30.05.1837. Commit 5a6c95ddaf (gezi-arap4).
- `main`: dördü hâlâ 05.07.1830'da Fransız. Haritada henüz yok.
- Depoda beyanlı: Abdülkadir döneminin başlangıcı (22.11.1832) Tenes/Dellys kaydından alınmış; şehre fiilen giriş okunmamış. m-kimlik ve ±30 gün maddeleri bu adımda denetlenmedi (`denetle` koşmadı).
- Kaynaklar: (depo, "okundu") Montrond, *Histoire de la conquête de l'Algérie de 1830 à 1847* II (1847), archive.org kimliği `histoiredelacon09montgoog`;
  Fondation Napoléon, https://www.napoleon.org/en/history-of-the-two-empires/timelines/abd-el-kader-algeria-and-the-french
- İkinci tanık adayları (arama): https://asjp.cerist.dz/en/article/296310 (Şerşel 15.03.1840; aynı aramada başka bir Béjaïa çizelgesi Kasım 1839 veriyor: çelişki adayı);
  https://archive.org/download/laconqutedelal01rous/laconqutedelal01rous.pdf (C. Rousset).

## #717 Cezayir güneyinde koyu boşluk dolgusu
- `js/app.js` `dolguGuncelle`: `r.k === "OSMANLI"` ise renk sabit `#8e0b22`; tâbi tonu (`tabiGovdeRengi`) yalnız Osmanlı dışı kayıtlara uygulanıyor.
- Yerleşimlerde 1671-1830 `v:` dilimi `statu:"vassal"` taşıyor; dolgu kaydında ayrı tâbilik alanı kodda kullanılmıyor. Dolgu üretimi `arac/dolgu.py`.
- Çare seçenekleri (hüküm değil): (a) `dolgu.py` kayda tâbilik bilgisi yazar (üretim tarafı); (b) istemci komşuluktan ton çıkarır. Tarih kaynağı gerekmiyor; iş kod işi ve model kapısına göre Opus ister.
- Canlı sitede görsel ölçüm yapılmadı.

## #657 Mükerrer maddeler
- Commit 558725bb48 (`origin/silme-kasa-3012`): m-017165 silindi (ikizi m-017164); m-017543 yalnız Sevr maddesi oldu, 10.08.1920 (açılış m-017544'te). Commit mesajı "Emre kararı" diyor.
- Bu commit `kasa3`te de `main`de de **yok**; `kasa3`te m-017164 ve m-017165 ikisi de duruyor. Yeniden yapılmadı.
- Sevr için ayrıca m-017582 (`kronoloji_balkan.js`, 10.08.1920) var; dal birleşince m-017543 ile m-017582'nin çift olup olmadığı bakılmalı.

## #658 "İşgal altında" lejantı
- Commit 987fabef6d: lejant yalnız görünen alandaki işgalcileri listeliyor (`isgalGorunur`, `moveend`). `kasa3` ve `gezi-beylik`te var, `main`de yok.
- `css/telefon.css` `#isgal-lejant`i telefonda gizliyor. 624 px'te ve geniş ekranda görsel sınama yapılmadı. Kaynak gerekmiyor.

## #736 Mombasa / Mezrûî
- `kasa3`: Mombasa 13.12.1698-12.12.1963 `umman-zengibar`. `gezi-arap5`te 01.03.1728-01.01.1729 `portekiz` var.
- m-015230 (1837-01-01, "Mombasa, Mazrui hanedanından alındı") var; o gün haritada kırılma yok. Kaynağı: TDV `said-b-sultan` (depo alıntısı).
- `data/devletler.js` ve `arac/renkler.py`de Mezrûî künyesi/boya anahtarı bulunamadı. `renkler.py` motor tuzudur.
- Kaynaklar: (depo, "okundu") S. B. Miles, *The Countries and Tribes of the Persian Gulf* II (1919), s. 329-338.
  (arama) https://www.qdl.qa/mombasa-britain%E2%80%99s-shortest-lived-protectorate (1824-1826 İngiliz himayesi); https://books.openedition.org/iremam/2347 (L'Oman et l'Afrique orientale au XIXe siècle);
  https://d.lib.msu.edu/utafiti/68/FULL_TEXT/download (içeriği denetlenmedi). Kitap (çevrimiçi yasal kopya aranmadı): J. M. Gray, *The British in Mombasa 1824-1826* (1957).

## #737 Gwadar
- `yerlesimler*.js`te Gwadar yok. 24,5-28 K / 59,5-66 D kutusunda yalnız Çâhbahâr (25,29; 60,64) ve Bempûr (27,20; 60,46) var: notun "önce Kalat tarafına nokta" koşulu doğrulanıyor (Turbat, Pasni, Pencgur yok).
- `kalat-hanligi` künyesi var (08.12.1876-15.08.1947 İngiliz himayesi `tabi:`).
- Kaynaklar: (depo, "okundu") J. G. Lorimer, *Gazetteer of the Persian Gulf* I/1 (1915), s. 601-603.
  (arama) https://www.qdl.qa/en/gwadar-sultan%E2%80%99s-possession (QDL yazısı; 1792 ve 1958);
  https://api.parliament.uk/uk-treaties/treaties/6739 (arama özetine göre 26.07.1958 nota teatisi, yürürlük 08.09.1958);
  https://www.agda.ae/en/catalogue/tna/fo/371/132792 (FO 371/132792 katalog kaydı);
  https://www.qdl.qa/en/archive/81055/vdc_100059912626.0x000084 (File 8/78, Gwadar'ın Kalat'a iadesi dosyası).
- 1958 ucunda arama özetlerinde iki gün geçiyor: 08.09.1958 (antlaşma kaydı) ve 08.12.1958 (basın, fiilî devralma). Basın ve Vikipedi dayanak sayılmaz.

## HÜKÜM (Opus, 30.12.2026)

- #717 OPUS DÜZELTMESİ: js/app.js `_dolguTabiMi`; Osmanlı dolgusu en yakın Osmanlı noktalarının kademesini alır. 1700-01-01'de bildirilen parça (33,5 K 0,7 D) artık tâbi tonunda; o gün 35 parçanın 9'u tâbi, 26'sı doğrudan.
- #736 OPUS DÜZELTMESİ: Mombasa 1814-01-01 - 1837-02-01 mezrui-mombasa. m-944005, m-944007; m-015230 günü 1837-02-01 oldu ve kronoloji_sinir_afrika.js'e taşındı.
- #737 KISMÎ: yukarıdaki "Turbat, Pencgur yok" ölçümü yanlış; Turbat, Tump ve Panjgur 1947-08-15'ten beri görünüyordu (yerlesimler_postit_393.js). Başlangıçları 1778 Kalat'a çekildi (m-944004). Gwadar açık.
- #741, #742, #743: düzeltmeler gezi-beylik-3012 dalında duruyor; veri değişmedi. #716 (5a6c95ddaf), #658 (987fabef6d), #657 (558725bb48) önceki commit'lerle çözüldü.
