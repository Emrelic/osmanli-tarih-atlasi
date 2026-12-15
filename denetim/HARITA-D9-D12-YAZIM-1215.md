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
