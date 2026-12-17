# ELLE 1217: elle yazılan hatlar (18 kayıt)

Dosya: `elle-1217.js` (`window.D_SINIRLAR_ELLE1217`). Üretici: `build1217.py`. Sınama: `check1217.py`. Depoya yazılmadı. CShapes geometrisi kullanılmadı.

## Yazılanlar

| Hat | f - t | Kaynak (okunan) | Tarif | Yaklaşıklık |
|---|---|---|---|---|
| Alman - İngiliz (sonra Avustralya) Yeni Ginesi, 2 kayıt | 1885-04-25 - 1906-09-01 - 1914-09-17 | https://gazette.howison.co.nz/nzg/1885/issue/47/page/941 | Mitre Rock, 8 G boyunca 147 D'ye; düz hat 6 G/144 D; düz hat 5 G/141 D | Gün (25.4) yalnız arama özetinden, UK Treaties sayfası HTTP 500; metinde "Nisan 1885". Kıyı ucu Natural Earth |
| Kongo - Alman Doğu Afrikası, kuzey düz kesim, 2 kayıt | 1885-08-01 - 1908-11-15 - 1910-08-11 | Hertslet c. II No. 145, https://archive.org/details/mapofafricabytre02hert ; 1910: https://beta.unionisme.be/pasinomie/1911/19110604Z.pdf | 30 D / 1 20' G'den Tanganika kuzey ucuna düz hat | Kuzey uç göl poligonundan. Dayanak tek taraflı bildiri (Almanya ile 1884 sözleşmesine atıf yapar); Kivu kesimi tartışmalıydı |
| aynı, Tanganika orta hattı, 2 kayıt | 1885-08-01 - 1908-11-15 - 1919-06-28 | aynı | gölün orta hattı | Hesapla bulunan orta hat; güney ucu 8 15' G |
| Kongo - Kuzey Rodezya, Akalunga-Mweru, 2 kayıt | 1894-05-12 - 1908-11-15 - 1923-10-29 | Hertslet c. II No. 163 md. I(b), No. 149 | Akalunga burnundan (yakl. 8 15' G) Luapula'nın Mweru'dan çıktığı noktaya düz hat | Burun boylamı göl kıyısından. Mweru içi (Kilwa sapması) yazılmadı |
| aynı, Luapula + meridyen, 2 kayıt | aynı | aynı | Luapula talvegi; Bangweulu çıkışının meridyeni su bölümüne | 29,8 D ve 13,42 G bugünkü Natural Earth sınırından. Su bölümü kesimi yazılmadı |
| İspanyol Sahrası - FBA, 21 20' K | 1900-06-27 - 1923-10-29 | Hertslet c. III No. 359 md. I, https://archive.org/details/mapofafricabytre03hert | paralel, 13 B'ye kadar | Cap Blanc yarımada içi ve İdjil eğrisi yazılmadı |
| aynı, 12 B meridyeni | aynı | aynı | Dönence'den kuzeye | Kuzey ucu metinde yok; 26 K'da kesildi |
| Rio Muni - Fransa / FEA, 2 kayıt | 1900-06-27 - 1910-01-15 - 1923-10-29 | aynı, md. IV | 1 K paraleli 11 20' D'ye, sonra meridyen Kamerun'a | Uçlar Natural Earth; Muni-Utamboni nehir kesimi yazılmadı |
| Osmanlı - İngiliz (Aden), Mor Hat | 1914-03-09 - 1918-10-30 | Schofield, https://al-bab.com/negotiating-saudi-yemeni-international-boundary | Lakmat eş-Şuub'dan 45 derece kuzeydoğu | **En zayıf kayıt.** Antlaşma metni okunmadı (QDL 403). Başlangıç koordinatı ve gün Vikipedi'den; uç 18,96 K'da kesildi |
| Arjantin - Şili, Ateş Toprağı | 1881-10-22 - 1902-11-20 | https://history.state.gov/historicaldocuments/frus1881/d8 | Espiritu Santo'dan 68 34' B boyunca Beagle'a | Güney ucu yaklaşık. 1902 sonrası mevcut `d1923-ar-cl-5` |
| Siyam - Fransız Çinhindi, Sayabouri boyu | 1893-10-03 - 1904-02-13 | https://mjp.univ-perp.fr/constit/th1893.htm | Mekong sol kıyısı ve adalar Fransa'ya | Natural Earth nehir orta hattı |
| aynı, Champasak boyu | aynı | aynı | aynı | Güney ucu 13,92 K yaklaşık |

Sayfalar WebFetch ile okundu; WebFetch metni küçük bir modelle özetleyerek döndürür. Pasinomie PDF'i ve Hertslet düz metni doğrudan okundu (Hertslet: `scratchpad/s6d/` içinde önceden bulunan kopya).

## Yerleşim sınaması (hattın 60 km yakını, f günü)

- Ters taraf 2 kayıt:
  - `mekong-xayaburi`: Luang Prabang (hatta 0,9 km; hat hassasiyeti içinde sayılabilir).
  - `mekong-champasak`: Champasak (2,5 km, nehrin batı yakası) atlasta 1893'te `fransiz-cinhindi`. 1893 antlaşmasına göre sağ kıyı Siyam'da kalmalı: **atlas yerleşim dönemi incelenmeli**.
- Taraf dışı yerel sahip (atlas o tarihte yerel devleti gösteriyor, hat ise sömürge iddiası): Ruanda (Nyanza), Umman-Zengibar (Ujiji 1885), Kazembe ve Bemba (1894). Bağlamadan önce karar gerekir.
- Sahara, Rio Muni, Akalunga: yakında sınanabilir yerleşim yok.
- Mevcut hatlarla çakışma yalnız Mekong uçlarındaki birkaç noktada (komşu parçalara bağlanma).
- `denetle` ve `paketle` çalıştırılmadı.

## Yazılamayanlar

| Sınır | Sebep |
|---|---|
| Durand Hattı 1893 (Afganistan - Hindistan); atlasta hiç yok | Antlaşma haritaya atıf yapıyor, koordinat/nehirle tarif edilemiyor. Metin bu turda okunmadı. Bugünkü Natural Earth sınırını vekil alan ayrı iş önerilir |
| Mavi Hat 1913 | Onaylanmadı; boylamı okunmadı |
| Kuveyt 1913 daire ve yeşil hat | Onaylanmadı; metin okunmadı |
| Kongo - Almanya 1910 Ruzizi, Kivu, volkanlar | Zirve koordinatları ve harita kaynaksız |
| Say - Barruwa 1890 (Nijer - Çad) | "Sokoto'ya ait olan" kaydı yüzünden sert tarif değil (bu turda metin okunmadı) |
| Songwe - Tanganika arası 1890; İtalyan - İngiliz 1891/1894 etki alanları | Sert tarif değil ya da egemenlik sınırı değil (bu turda metin okunmadı) |
| Bhutan 1865, Sikkim 1890 | Su bölümü / nehir etekleri; denenmedi |
| Şili - Arjantin 52 G paraleli | Başlangıç boylamı okunan çeviride bozuk |

## Açılamayan sayfalar

- `qdl.qa` (403), `api.parliament.uk/uk-treaties` 9199 ve 3860 (500), `library.law.fsu.edu` IBS 160 (zaman aşımı).

## Bağlanmayan 13 kayıt (17.12)

- `elle1217-alman-yg-ingiliz-yg-1`: f=1885-04-25 doğrulanamadı: NZ Gazette 1885 s.941 anlaşmayı doğrular (10 Haz 1885 yazısı, yıl 1885); 25.4 günü okunmadı
- `elle1217-kongo-almanda-kuzey-1`: hat atlasın yerel devlet gösterdiği yerden geçiyor (Ruanda/Ujiji/Kazembe/Bemba): karar gerekir
- `elle1217-kongo-almanda-kuzey-2`: hat atlasın yerel devlet gösterdiği yerden geçiyor (Ruanda/Ujiji/Kazembe/Bemba): karar gerekir
- `elle1217-kongo-almanda-tanganika-1`: hat atlasın yerel devlet gösterdiği yerden geçiyor (Ruanda/Ujiji/Kazembe/Bemba): karar gerekir
- `elle1217-kongo-almanda-tanganika-2`: hat atlasın yerel devlet gösterdiği yerden geçiyor (Ruanda/Ujiji/Kazembe/Bemba): karar gerekir
- `elle1217-kongo-rodezya-akalunga-1`: hat atlasın yerel devlet gösterdiği yerden geçiyor (Ruanda/Ujiji/Kazembe/Bemba): karar gerekir
- `elle1217-kongo-rodezya-luapula-1`: hat atlasın yerel devlet gösterdiği yerden geçiyor (Ruanda/Ujiji/Kazembe/Bemba): karar gerekir
- `elle1217-kongo-rodezya-akalunga-2`: t=1923-10-29 doğrulanamadı: atlas ufku/yer tutucu (1923-10-29), sınır olayı değil; hat sürüyor; hat atlasın yerel devlet gösterdiği yerden geçiyor (Ruanda/Ujiji/Kazembe/Bemba): karar gerekir
- `elle1217-kongo-rodezya-luapula-2`: t=1923-10-29 doğrulanamadı: atlas ufku/yer tutucu (1923-10-29), sınır olayı değil; hat sürüyor; hat atlasın yerel devlet gösterdiği yerden geçiyor (Ruanda/Ujiji/Kazembe/Bemba): karar gerekir
- `elle1217-sahra-21-20`: t=1923-10-29 doğrulanamadı: atlas ufku/yer tutucu (1923-10-29), sınır olayı değil; hat sürüyor
- `elle1217-sahra-12b`: t=1923-10-29 doğrulanamadı: atlas ufku/yer tutucu (1923-10-29), sınır olayı değil; hat sürüyor
- `elle1217-rio-muni-2`: t=1923-10-29 doğrulanamadı: atlas ufku/yer tutucu (1923-10-29), sınır olayı değil; hat sürüyor
- `elle1217-violet-1914`: başlangıç koordinatı yalnız Vikipedi'den, antlaşma metni okunmadı
