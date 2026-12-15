# HARİTA GERİYE — Dalga 9-12 yazım, 1. parça: 1886-1905 (HAVVA, 15.12.2026)

Emir: MACAIR 15 ARALIK ②. Yöntem Dalga 6-7 ile aynı: `arac/harita_kesit_hat.py --ince <226 ülke geoBoundaries> --gbgeo --kismi`, kesit günleri 1900-06-15 ve 1890-06-15. Hattın f/t günü antlaşma ya da yürürlük gününe bağlandı; CShapes günü yalnız ölçüt olarak kullanıldı. Kaynaklar indirilip yerelde okundu (repoya girmedi):
- Hertslet, *The Map of Africa by Treaty*, 3. bs. 1909, c. I-III (archive.org `mapofafricabytr01hert`, `…tre02hert`, `…tre03hert`).
- Hertslet, *The Map of Europe by Treaty*, c. II, 1875 (archive.org `MapOfEuropeByTreatyV2`).

## Araç çıktısı
- **1900 kesiti:** 228 çift. 105'inde atlas eşleşmesi yok ya da iki taraf aynı; 86'sında NE ülkesi CShapes ülkesini temsil etmiyor; 30'unda hat zaten var. 46 kayıt yazıldı.
- **1890 kesiti:** 172 çift, aynı dağılım (70 / 74 / 21). 69 kayıt yazıldı.
- Az çıkmasının sebebi: 1886-1905 Afrikası'nın büyük kısmında atlas yerleşimleri CShapes ülkesine çoğunlukla bağlanamıyor (eşleme %60 eşiği).

## Kaynakla karar
**Çıkarılan 78 parça (5 çift): hakem kararı öncesi anakronik hat.**
- Venezuela–İngiliz Guyanası (1886–1899-10-03), Guyana–Brezilya (–1904-06-06), Kolombiya–Venezuela (1886–1891-03-16), Kolombiya–Brezilya (–1907-04-24) ve Brezilya–Arjantin (–1900-05-26).
- Atlasta bu çiftlerin hukukî hattı (`data/d_sinirlar_amerika.js` d1923-gy-ve, d1923-br-gy, d1923-co-ve, d1923-co-br-kuzey, d1923-ar-br) bilerek karar ya da onay gününde başlıyor. Dayanakları Paris kararı 1899, İtalya Kralı kararı 1904, İspanya Kraliçesi kararı 1891, 1907 antlaşması ve Cleveland kararı 1895 ile onay 26.5.1900'dür.
- CShapes ise bugünkü hattı geriye uyguluyor. Karar öncesi sınır tartışmalıydı: D hattı yok, fiilî ya da iddia hattı gerekir (B-HAVVA-1215-10).

**Yazılan 37 parça (4 çift):**

| Çift | Parça | f | t | Dayanak (okundu) |
|---|---|---|---|---|
| Belçika – Lüksemburg-Hollanda birliği | 1 | 1839-04-19 | 1890-11-23 | Londra Ayrılık Antlaşması 19.4.1839, md. II (Hertslet Avrupa c. II No. 184 / 153). t = şahsi birliğin sonu (künye) |
| Fransa – Kongo Serbest Devleti, Kongo ırmağı | 9 | 1885-03-12 | 1908-11-15 | Paris Sözleşmesi 5.2.1885 md. III, onay 12.3.1885 (No. 152, s. 564) |
| Fransa – KSD, Manyanga kesimi | 5 | 1885-11-22 | 1908-11-15 | Manyanga Protokolü 22.11.1885 (No. 154, s. 566) |
| Fransa – KSD, Ubangi | 8 | 1887-04-29 | 1908-11-15 | Brüksel Ubangi Protokolü 29.4.1887 (No. 156, s. 568) |
| Alman Doğu Afrikası – Portekiz Mozambiki, Rovuma | 10 | 1886-12-30 | 1919-06-28 | Lizbon Deklarasyonu 30.12.1886 md. II (No. 216, s. 703) |
| aynı, Rovuma ağzı | 1 | 1886-12-30 | **1894-09-01** | 1894 nota teatisi: 10°40' G enlemi denizden Rovuma'ya, Kionga Almanya'ya (No. 217, s. 706) |
| Alman Doğu Afrikası – İngiltere, Songwe | 3 | 1890-07-01 | 1919-06-28 | İngiliz-Alman Antlaşması 1.7.1890 md. I(2) (c. III No. 270, s. 898-899) |

- Fransa–KSD için t, KSD künyesinin ucudur. Ardıl hat `d1950-fransa-cumhu-belcika-kong-k*` 1908-11-15'te başlıyor; zincir tutarlı.
  - CShapes penceresi 1898-06-13'te bitiyor (Fransız Kongosu kaydı yeniden kuruluyor). Irmak kesimleri 14.8.1894 Mbomu düzenlemesinin dışında kaldığı için uzatıldı; bu bir beyandır.
- Belçika–Lüksemburg için 1839-1886 arasında CShapes ölçütü yok; geometri 1839 hattının bugünkü vekilidir. 1890-11-23 ile 1923-10-29 arasında `belcika|luksemburg` hattı yok (B-HAVVA-1215-10).
- Rovuma ağzında 1894-09-01 ile 1919 arasındaki 10°40' hattı yazılmadı (B-HAVVA-1215-10).
- Onay günü okunmayanlarda imza günü kullanıldı (1839, 1886, 1887); bu kayıtların `not` alanında yazılıdır.

## Sınama
- Taraf sınaması: 7 doğru, 0 yanlış.
- Bütünlük: 19 dosya, 1589 hat; tekrar 0, ters ya da sıfır dönem 0.
- `index.html`e bağlanmadı; `denetle`, `paketle` ve koşu çalıştırılmadı.

## Sıradaki
- Dilim 1886-1895'te 39, 1896-1905'te 37 eksik olay var. Araç yöntemi Afrika'nın çoğunda atlas eşleşmesine takılıyor.
- Sonraki tur, eşleme yerine olay listesinden çift seçmeli: CShapes olayının komşusu ile `cshapes_eslesme` künyesi. Bu tur Hertslet'ten okunan antlaşma başına yapılmalı.

## 2. parça — antlaşma başına tur (1886-1905 Afrika + 5 Avrupa antlaşması), 15.12.2026 HAVVA

**Yöntem.** `harita_kesit_hat.py` aracına `--esleme-tsv` yedeği eklendi. Yerleşim çoğunluğu kurulamayan CShapes kodunda (seyrek yerleşimli sömürge birimleri) `HARITA-CSHAPES-ESLEME-1215.tsv`deki, o gün canlı olan ilk künye kullanılır. Bu kodlarda sahip penceresi uygulanmaz.

Kesitler 1895-06-15 ve 1905-06-15 (`--ince gb --gbgeo --kismi`). Çıkan her çiftin f/t günü Hertslet'ten (1909, c. II-III, archive.org düz metni) okunan **imza gününe** bağlandı. Onay günü metinde varsa dayanakta beyan edildi. CShapes günü yalnız ölçüt olarak kullanıldı.

**Yazılan (46 kayıt, 9 antlaşma/belge):**

| Çift | Parça | f | t | Dayanak (Hertslet 1909) |
|---|---|---|---|---|
| alman-kamerun – fransa (Campo–enlem) | 4 | 1885-12-24 | 1908-04-18 | c. II No. 195 s. 652-653; t: 1908 sözleşmesi c. III s. 1215 |
| alman-kamerun – fransa (Ngoko/Sangha) | 3 | 1894-02-04 | 1908-04-18 | c. II s. 657 (1894 protokolü) |
| fransa – portekiz-angola (Kabinda kuzeyi) | 1 | 1886-05-12 | 1902-01-01 | c. II No. 208 md. III s. 674; t = aynı çiftin ardılı |
| portekiz-gine – fransa | 1 | 1886-05-12 | 1895-06-16 | c. II No. 208 md. I s. 673; t = FBA ardılı |
| gambiya-kolonisi – fransa | 1 | 1889-08-10 | 1895-06-16 | c. II No. 226 s. 728-729; t = d1923-senegal-gambiya |
| kongo-serbest-devleti – portekiz-angola (Aşağı Kongo, Kwango) | 8 | 1885-02-14 | 1908-11-15 | c. II No. 169 (onay 14.8.1885) + No. 171 md. III |
| kongo-serbest-devleti – portekiz-angola (Kabinda, Lunda) | 21 | 1891-05-25 | 1908-11-15 | c. II No. 170 (onay 1.8.1891), No. 171 md. II |
| alman-guneybati-afrikasi – ingiltere (Bechuanaland) | 1 | 1890-07-01 | 1915-07-09 | c. III No. 270 md. III |
| habesistan – italya (Mareb-Belesa-Muna) | 3 | 1900-07-10 | 1908-05-16 | c. II No. 125 s. 459-460 |
| habesistan – italya (Setit) | 3 | 1902-05-15 | 1908-05-16 | c. II No. 100 md. I (Tomat-Todluc yerine) |

**Çıkarılan (116 parça):**
- Hakem kararı ya da antlaşma öncesi anakronik Amerika hatları (53): BR-AR 1895, GY-BR 1904, CO-BR 1907, VE-GY 1899, PE-BO 1909. Atlasta hukukî hat karar gününde başlar.
- Trucial–Umman (9): 1892 Münhasır Anlaşma sınır antlaşması değildir.
- Liberya'nın 2 yanlış eşleşmesi: Futa Callon ve Portekiz Ginesi. Doğru komşu Fransız Ginesi.
- FBA–Fransa iç hattı (3).
- Mozambik–Svazi (3): Lebombo dayanağı okunamadı.
- Mevcut `d1886-angola-almanya-swa` ile aynı olan Angola–GBA hattı (2).
- Aynı hattın öteki kesitteki kopyaları (14 + 29).
- Danakil parçası (1908 hattı).

**Ölçüm.**
- Taraf testi: 7 doğru / 0 yanlış. Parçaların çoğunun yakınında yerleşim yok, yani sınanamadı.
- Bütünlük: 21 dosya, 1635 hat, 0 tekrar, 0 ters/sıfır dönem.
- Kısmi örtüşme 0.
- `denetle`, `paketle` ve koşu çalıştırılmadı (HAVVA). `index.html`e bağlanmadı.

**5 Avrupa antlaşması: yeni hat yazılmadı (ölçüm).** Atlastaki hat günleri yerleşim sahipliği günleriyle eşleşiyor. Yalnız hat değiştirmek harita ile hattı çelişkiye sokar.

| Antlaşma | Atlas hattı | Atlas yerleşimi | Hüküm |
|---|---|---|---|
| Saint-Germain 1919-09-10 | at-yu 1920-07-16 (yürürlük) | — | Kurala uygun (yürürlük günü). "Eksik" bayrağı ölçümün imza ±60 gün aralığından geliyor. |
| Trianon 1920-06-04 | hu-ro/hu-yu 1921-07-26 (yürürlük); hu-ro fiilî 1920-03-31 | — | Kurala uygun. Aynı ölçüm sebebi. |
| Paris (Besarabya) 1920-10-28 | ro-sovyet 1918-04-08'den beri | — | Hat değişmez (tanıma; antlaşma yürürlüğe girmedi). Hat gerekmez. |
| Neuilly 1919-11-27 | bg-shs 1920-01-01, bg-ro Dobruca 1920-01-01, gr-bg-dogu 1921-01-01 (yıl hassasiyeti), yunan-isgal-bg 1920-07-01 | Ustrumca 1920-01-01; Gümülcine/İskeçe/Dedeağaç 1920-05-22 | Yerleşim, hat ve madde birlikte, yürürlük gününe (9.8.1920) ya da kaynaklı devir gününe taşınmalı. Değişmez 2 kapsamında ayrı iş (BORÇ). |
| Bükreş 1918-05-07 | bg-ro 1913-08-10..1920 değişmiyor | Silistre/Balçık/Tutrakan 1913-1940 hep Romanya | Atlas haritası 1918 Dobruca devrini hiç göstermiyor. Yerleşim ve madde işi (BORÇ). |

## 3. parça — 1906-1920 Avrupa dışı turu, 15.12.2026 HAVVA

**Ölçüm önce geldi.** `yakin.js` betiğiyle, 1906-1920 arasındaki her "hat-kırılması eksik" olay için ilgili atlas taraflarının ±400 gün içindeki en yakın hat kırılması bulundu. Sonuç:

- **Ölçüm yanılgısı (hat var, yürürlük gününde kırılıyor):**
  - Siyam–Malaya 1909-03-10 (hat 1909-07-09, Bangkok antlaşması yürürlüğü)
  - Fransız-Siyam 1907-03-23 (hat aynı gün)
  - Peru–Bolivya 1909 (hat 1909-11-09)
  - Brezilya 1909 (hat 1909-10-30, Mirim)
  - Lado 1910-06-16 (hat aynı gün)
  - Kuzey Rodezya 1911 (hat 1911-05-17)
  - Suriye ve Filistin 1920
  - Irak 1920-12-24 (hat 1921-08-23)
- **Hat gerektirmeyen:**
  - iç birleşme: Nijerya 1913-1914, FBA içi Mali/Yukarı Volta 1919, Kap → Güney Afrika Birliği
  - ada: Kıbrıs 1914, Madagaskar 1912
  - antlaşma yok: Tibet ve Çin 1913, Simla imzalanmadı; fiilî hat var
- **Chrome gerektiren (bu turda yok):** Libya 1912/1919, İspanyol Fas ve Sahra 1912, Katar 1916, Yemen 1918, Ürdün ve Irak 1920.

**Yazılan (30 kayıt, 5 belge):**

| Çift | Parça | f | t | Dayanak (Hertslet 1909) |
|---|---|---|---|---|
| fransiz-bati-afrika – alman-togo (Dahome) | 10 | 1897-07-23 | 1919-06-28 | c. II No. 199 s. 660-662 (onay 12.1.1898) |
| ingiliz-altin-kiyisi – alman-togo (kıyı) | 1 | 1890-07-01 | 1919-06-28 | c. I s. 288; c. III No. 270 md. IV |
| ingiliz-altin-kiyisi – alman-togo (Tarafsız Bölge) | 1 | 1899-11-14 | 1919-06-28 | c. III No. 277 s. 918 (onay 16.2.1900) |
| alman-kamerun – fransa | 6 | 1908-04-18 | 1912-01-01* | c. III s. 1215-1222 (onay 28.7.1908) |
| alman-kamerun – fransiz-ekvator-afrikasi | 11 | 1910-01-15 | 1912-01-01* | 1894 protokolü + 1908 sözleşmesi; f = FEA künye başı |
| guney-afrika-birligi – alman-guneybati-afrikasi | 1 | 1910-05-31 | 1915-07-09 | c. III No. 270 md. III; f = Birlik künye başı |

\* **Yıl hassasiyeti:** 4.11.1911 Fas-Kongo (Neukamerun) sözleşmesinin günü okunamadı. Hertslet 1909'da yok; archive.org'da açık metin bulunamadı. Yürürlük yılı 1912 alındı (CShapes ölçütü 1912-03-30); beyanlı yaklaşıklık.

**Araç.** `--ne-zorla 460=Togo,434=Benin,452=Ghana` seçeneği eklendi. CShapes Alman Togosu bugünkü Togo'dan büyük olduğu için %85 NE örtüşme şartı düşüyordu. Zorlamada yalnız CShapes sınırıyla p95 eşiği içinde örtüşen kesim yazılır (kısmi).

**Çıkarılanlar:**
- Fransa–Altın Kıyısı ve FBA–Liberya: mevcut `d1923-altinkiyisi-fildisi-sahili` ve `d1892-liberya-fildisi-sahili-cavalla` ile aynı dönemde, başka künye adıyla çakışıyordu.
- Önceki turdaki gerekçelerle çıkanlar: Fransız iç hatları, Gambiya ve Portekiz Ginesi kopyaları, Amerika anakronikleri, Trucial–Umman, Liberya yanlış eşlemesi, Angola–GBA kopyası, Svazi.
- Arnavutluk–Yunanistan 1915: Avrupa, bu turun dışında.
- Moloundou parçası: taraf testi yanlış verdi; yerleşim sınır ırmağının üstünde, 0,4 km.

**Ölçüm sonuçları.** Taraf testi 2 doğru / 0 yanlış. Bütünlük: 23 dosya, 1665 hat, 0 tekrar, 0 ters/sıfır dönem. `denetle`, `paketle` ve koşu çalıştırılmadı.
