# Motor değişikliği bekleyen post-it'ler (30.12.2026)

Emre'ye tek seferde sorulacak liste. Kod `motor-pencere-3012` dalında (yalnız Mac'te, itilmedi); ayrıntılı ölçüm o dalın `denetim/MOTOR-PENCERE-3012.md` dosyasında.
Onaylanırsa: dal ana sürüme girer, **tam yeniden inşa** (7-8 saat) gerekir, sonuç 1228'den sonraki ilk tam koşuda görünür.
Her satır ayrı bayraktır; verilmezse o satır eski hâlinde kalır.

## Kodu hazır olanlar

| Not | Gereken değişiklik | Etki | Durum |
|---|---|---|---|
| #641 | `MOTOR_MERKEZ_AYNI_SAHIP=1`: sahibi yazılı küçük yer, sahibi başka ya da boş bir merkeze bağlanmaz | Yalnız 1281 öncesi. Giresun 1228 Trabzon Rum olur; Anadolu kutusunda 72.014 km² boşluk dolar, 38.948 km² el değiştirir | Kutuda ölçüldü |
| #350, #351, #301 | `MOTOR_DOLGU_KBK=1`: çevresi tek devletle kapalı boşluk o devletin rengini alır (1884'ten sonra) | 1914'te 67 boşluk; Rusya 2.166.114, Kanada 281.804 km². Grönland hariç. Koşuya ~2,5 saat ekler (tahmin) | Kesitte ölçüldü. #301 için ayrıca bakılmadı |
| #2 | `MOTOR_BIT_DEVIR=1`: terk edilmiş yerin toprağı, sınırının %80'i tek devlete değiyorsa o devlete geçer | Kudüs-Gazze deliği kapanır: Ortadoğu kutusunda 175.887-251.400 km² | Kutuda ölçüldü |
| #465, #470 | `MOTOR_KIRINTI=1`: içinde yerleşim olmayan küçük kopuk parça komşuya geçer (tavan 500 km²) | Yerleşim noktası olmayan gerçek eksklav da silinir | Yapay sınamadan geçti, motorda koşulmadı |
| #587 | `MOTOR_DOLGU_YAY=8`: dolgu kenarı düz çizgi yerine yay | 1453'te 80 km'den uzun düz kenar 324'ten 24'e iner | Ölçüldü |
| #601, #627, #649 | Yeni künye ve renkler (Amasya, Herat, Cenova 1814, Lucca 1814 ve gezi önerileri) | Bu yerler boşluktan ya da yanlış renkten çıkar | Renk çakışması 0; 29 dil çevirisi yok |

### Yeni künye ve renk istekleri (30.12.2026 akşamı eklendi)

| Not | İstek | `motor-pencere-3012`deki durum |
|---|---|---|
| #678 | Hessen Büyük Dükalığı (Mainz) ve Hessen-Kassel (Kassel) | **Hazır, `birlesik-3012` ile birleştirildi (`272975c31`):** Mainz 9.06.1815 Almanya, 12.07.1816 `hessen-darmstadt` (#0c5418), 18.01.1871 Almanya. Kassel `hessen-kassel` (#e4a8d8) 31.03.1567-18.08.1807 ve 26.10.1813-3.10.1866; öteki dilimler `birlesik-3012`nin |
| #637 | Sicilya Komünü, 30.03 - 30.08.1282 | **Hazır:** `sicilya-komunu`. KASA'nın önerdiği renk #7094cc, dalda ölçülerek seçilen #24b42a; dalınki kalsın |
| #639 | Hospitalier Şövalyeleri (Merkab, 1187-1285) | **Hazır:** `rodos-sovalyeleri` künyesi 1113'ten başlar (Treccani; yalnız yıl), 1310 öncesi adı «Hospitalier Şövalyeleri»; Merkab Şubat 1187 - 25.05.1285 onundur (Kázmér ve Major 2010). Renk aynı, `renkler.py` değişmedi |
| borç ARAP7 | Seâlibe (Thaâliba) şeyhliği: Cezayir 18.03.1439-1516, Blida 1439-Haziran 1517 | **Yazıldı** (`sealibe`, #543c0c; Mercier II-III, Tenesî): künye, renk, iki dilim. Koşu 1228'den sonraki ilk tam koşuda görünür |
| B-MADDESIZ-3012-1 | Venezuela I./II. Cumhuriyeti ve Angostura dönemi | **Yazıldı** (`venezuela-ilk-cumhuriyet`, 1830 cumhuriyetinin rengi): 5.07.1811-25.07.1812, 6.08.1813-16.07.1814, 17.07.1817-17.12.1819. On yerin dilimi ve on madde yazıldı (`ARAC-VENEZUELA-SEALIBE-3012.py`); Quintero ve Almarza 2008, Petre 1910 |
| #535 | Kolçak (Omsk) hükümeti, 1918-1919 | Yeni renk istenmemiş; künye ve renk zaten var. Eksik olan 86 yerin sahiplik kaynağı, motor işi değil |
| AMDZ-3012-6 | Yeni Granada Birleşik Eyaletleri 1811-1816 künyesi ve rengi (yurtsever cunta dönemi; şimdilik yeni-granada-valiligi yazılı, beyanlı) | **Öneri, yazılmadı:** kimlik önerisi `yeni-granada-birlesik-eyaletleri`; renk seçilmedi |

## Kırıntı kuralıyla düzelmesi beklenenler (tek tek sınanmadı)

Hepsi Koşu 1228 çıktısındaki, veride karşılığı olmayan küçük parçalardır; ekran çizimi düzeltmesinden sonra da duruyorlar.

| Not | Yer | Görünen |
|---|---|---|
| #337 | Angola - Kuzey Rodezya, 1914 | tarak çizgileri, üç turuncu bant |
| #340 | Botsvana güneybatısı ve Kazungula, 1914 | dar şerit, mor parça |
| #360 | Gambiya güneyi, 1914 | iki turuncu parça |
| #387 | Çad Gölü, 2000 | iki küçük parça |
| #391 | Katar güneybatısı, 2000 | ince kama |
| #395 | Kahul güneyi, 2000 | kırmızı üçgen |
| #489 | Kolombiya içi | kopuk parça |

500 km²'den büyük parçalara bu kural dokunmaz.

## Çöl boşlukları

#303, #390 (Rubülhali, Umman içi) ve #388 (Sudan kuzeyi), 1999-2000. Boşluğun çevresi tek devletse `MOTOR_DOLGU_KBK` doldurur; Rubülhali birkaç devletin arasında kaldığı için büyük olasılıkla dolmaz. Bu üç yer için ölçüm yapılmadı. Dolmazsa çare motor değil, belgeli sınıra göre kapsama noktasıdır.

## Brezilya deliği (#689), ölçüldü

São Paulo batısı, Paraná kuzeyi, Mato Grosso güneyi. Koşu 1228'in 1890-01-01 kesitinde tek parça, **yaklaşık 290.000 km²**. `MOTOR_DOLGU_KBK` tek başına doldurmaz: delik Paraguay'a da değiyor. Üç nokta eklendi:

- Itapura (-20.65, -51.51): 26.06.1858 kararnamesiyle askerî koloni.
- Dourados ve Iguatemi çevresi: #342'nin noktaları 1912 yerine 26.03.1872'den başlıyor (Brezilya-Paraguay sınır antlaşması, art. 1).

Aynı kesitte her noktaya 75 km yarıçap verilerek sınandı: noktalar Paraguay sınırını örtüyor, `MOTOR_DOLGU_KBK` kalan **253.356 km²**'yi Brezilya'ya boyuyor. Sınırda 2.156 km²'lik bir parça kalıyor. Bayrak verilmezse yalnız noktaların çevresi dolar. **Koşu bayrağı: `MOTOR_DOLGU_KBK=1`.** Kural 1884-01-01'den başlar (`MOTOR_DOLGU_KBK_GUN`): 1872-1884 arasında delik yalnız noktaların çevresinde dolar. Bayrağın yan etkisi tam koşuda ölçülmedi; yalnız tek tek günlerin kesitinde bakıldı. Paraguay tarafına dokunulmadı; orada kalan boşluklar: Chaco 61.279 km², Misiones 22.357 ve 4.190 km².

## Kodu yazılmamış olanlar

| Not | Gereken | Not |
|---|---|---|
| #501 | Dolgunun deniz kıyısındaki kopuk noktaya (Nakfa) atlamaması | Akīk lekesi; Nakfa'nın 1281-1889 sahibi de kaynaksız |
| borç ABD-GOVDE | Aynı devletin komşu parçaları gövde yazılırken birleşsin | Site bunu çizimde dolanıyor |
| #663 | Menorka künyesi ve rengi | EMRELİC yazıyor |
| borç DRAGUTIN | Sirem krallığı künyesi ve rengi | Künye yazılmadı |
| levant-3012 | `bingazi-emirligi` (Sirenayka Emirliği, 1949-1951) rengi | `renkler.py` BOYALAR'da yok; Bingazi, Derne ve Berka noktaları 1.3.1949-24.12.1951 için dilim bekliyor |

## Kapalı kalması önerilen

`MOTOR_DOLGU_KOPRU`: Gât'ı Fizan'a bağlıyor ama dünyada toplam 577.000 km² boyuyor.

## Emre'ye sorulacak tek soru

Sonraki tam koşu bu dalla ve şu bayraklarla mı yapılsın: `MOTOR_MERKEZ_AYNI_SAHIP`, `MOTOR_DOLGU_KBK`, `MOTOR_BIT_DEVIR`, `MOTOR_KIRINTI`, `MOTOR_DOLGU_YAY=8`?

## Doğu Asya gezisi (gezi-dogu-asya2-3012)

| Not | Gereken değişiklik | Etki | Durum |
|---|---|---|---|
| #701, #703, #704 | `MOTOR_KUR_DEVIR=1`: kur: öncesi peteği komşuya devreder | Kur öncesi dönemi olmayan öteki noktaların delikleri kapanır; bu notlardaki noktalar veriyle uzatıldı | Ölçülmedi |
| #714 | Yeni künye ve renk: Bihar Lohânî hükümdarlığı (Bihar, 1526 - 1530'lar; ardından Şîr Han) | Patna, Gayâ ve Râcgîr 1526-1540 beyanlı boşluktan çıkar (Cambridge History of India IV, Şîr Şah bölümü) | Künye yok |
| #721 | Yeni künye ve renk (isteğe bağlı): Las Bela Câmlığı, 1742-1948 | Bela şimdilik metbûu Kalat Hanlığı rengindedir | Künye yok |

## Güneydoğu Asya gezisi (gezi-dogu-asya2-3012)

| Not / konu | Gereken değişiklik | Etki | Durum |
|---|---|---|---|
| Lan Na 1727-1764 | `lan-na` künyesine ikinci dönem ya da ayrı "Chiang Mai Beyliği" künyesi | Chiang Mai yöresi bu yıllarda Toungoo/Konbaung rengindedir | Künye yok |
| Siyam'ın parçalanması 1767-1770 | Nakhon Si Thammarat (Ligor, 1767-1769) ile Phitsanulok ve Fang (1767-1770) künyeleri | Bu yerler `tonburi` ya da beyanlı boşluk | Künye yok |
| Surapati soyu | Malang/Pasuruan 1743-1771 | Malang beyanlı boşluk (Carey 2007, s. 161-162) | Künye yok |
| Pajang | yaklaşık 1568-1586 | Orta Cava 1546-1587 arası `demak` görünür (Hall 1981, s. 303-304) | Künye yok |
| Surabaya | 1587-1625 kıyı beyliği | Surabaya, Pasuruan, Mojokerto, Madura beyanlı boşluk (Hall 1981, s. 305-308) | Künye yok |
| `hanthawaddy` sonu | 1539 yerine Martaban'ın düştüğü 1541 (Harvey 1925) | Moulmein ve Thaton 1539-1541 | Künye değişikliği |
| `banten-sultanligi` sonu | 1813 yerine 1808 (Hall 1981, bl. 28: Daendels ülkeyi kralın mülkü ilan etti) | Harita düzeltildi, künye 1813'te bitiyor | Künye değişikliği |
| `malaka-sultanligi` sonu | 1511-08-10 yerine 1528, ya da `cohor-sultanligi` başı 1511 (Hall 1981, s. 365: Sultan Mahmud 1511'de Johor'a, 1521'de Bintan'a çekildi, 1526'da Bintan yıkıldı, 1528'de öldü) | Johor, Muar, Bintan, Siak, Jambi ve Indragiri 1511-1528 şimdilik Malay Sultanlıkları rengindedir | Künye değişikliği |
| Kırgız boyları | Issık Göl, Narın, Çu, Talas: 1580-1681 ve 1758-1825 | Beyanlı boşluk (dal gezi-orta-asya-3012; UNESCO HCCA V, s. 117-119; Bartol'd, Kirgizy 1927) | Künye ve renk yok |
| Bağımsız Taşkent beyliği | 1784-1809 (Yunus Hoca ve oğulları) | Beyanlı boşluk (Ivanov 1958, s. 98-99) | Künye ve renk yok |
| Darvaz ve Karategin beylikleri | 1878'e dek (Hokand arası 1834-1845) | Beyanlı boşluk (UNESCO HCCA V, s. 231-232) | Künye ve renk yok |
| Bedahşan ve Kunduz (Katagan) beylikleri | Kunduz 1819-1859, Bedahşan 1680-1859 | Beyanlı boşluk | Künye ve renk yok |
| Ürümçi Döngen hükümeti (To Ming) | 1864-1870 | Beyanlı boşluk (UNESCO HCCA VI, s. 372) | Künye ve renk yok |
| İli sultanlığı | 1865-1871 | Beyanlı boşluk (UNESCO HCCA VI, s. 373) | Künye ve renk yok |
| `cungar` sonu | 1758 yerine 1759 ya da Tarım'da Hocalar arası | Kaşgar, Yarkent, Hotan ve komşuları 1759'a dek `cungar`, künye 1758'de bitiyor | Künye ya da veri kararı |
| Geçici Sibirya Hükûmeti ve Ufa Direktuvarı | 1918-06 - 1918-11-18 | Omsk, Semipalatinsk, Petropavlovsk, Akmola ve çevresi beyanlı boşluk | Künye ve renk yok |
| Afganistan'ın dönemli adı | 1973-07-17 cumhuriyet ve sonrası | Harita 1996'da da "Afganistan Emirliği" yazıyor | Künye adı değişikliği |

<!-- GEZI-ALTINORDA-3012-BAS -->
### Altın Orda gezisinin künye istekleri (30.12.2026)

| İstek | Dönem | Bugünkü durum | Tür |
|---|---|---|---|
| Avar hanlığı (Hunzah) | 1813'e dek, ardından Rusya'ya bağlı 1843'e dek | 1813'e dek beyanlı boşluk, 1813-1843 Rus rengi (Baddeley 1908, s.130, 236, 253) | Künye ve renk yok |
| Terek ağzındaki Tümen beyliği | 1502-1589 | Beyanlı boşluk (Trepavlov 2016, s.55, 111, 200, 328; Belokurov 1889) | Künye ve renk yok |
| Akdağlı hocalar (Kaşgar, Yarkent, Hotan) | 1758-1759 | Beyanlı boşluk (UNESCO HCCA V, s.203-204) | Künye ve renk yok |
| Hotan İslâm Emirliği | 1933-04 - 1934-07 | Beyanlı boşluk (Forbes 1986; UNESCO HCCA VI, s.384) | Künye ve renk yok |
| Orenburg Kazak hükûmeti (Dutov) | 1918-07-07 - 1918-11-18 | Beyanlı boşluk (Ganin'in Dutov yayını) | Künye ve renk yok |
| Aday boyu (Üstyurt, Beyneu) | 1847-1873 | Beyanlı boşluk (UNESCO HCCA VI, s.41) | Künye ve renk yok |
| `kumuk-samhalligi` başlangıcı | 1578 yerine en geç 1555 (Belokurov 1889: şamhalın Moskova'ya elçisi) | Tarki 1501-1578 Safevî | Künye değişikliği |

## Güneydoğu Asya'nın kalanı gezisi (gezi-gda3-3012)

| Not / konu | Gereken değişiklik | Etki | Durum |
|---|---|---|---|
| Blambangan | Doğu Cava'da 1478 sonrası için künye (Hall 1981, s. 301-308) | Banyuwangi, Pasuruan beyanlı boşluk | Künye yok |
| Batı Borneo sultanlıkları | Sambas, Sukadana, Landak için künye | 1405-1819 arası beyanlı boşluk | Künye yok |
| Sumbawa krallıkları | Bima, Sumbawa için künye | Gowa'dan önce ve sonra beyanlı boşluk | Künye yok |
| `filipin-commonwealth` boyası | `harita:"abd"` yerine kendi rengi ya da `amerikan-filipinleri` | 1935-1946 haritada "Amerika Birleşik Devletleri" yazıyor; 1934'te "Amerikan Filipinleri" yazıyor | Renk kararı |
| Güney Vietnam Cumhuriyeti 1975-76 | Geçici Devrimci Hükûmet künyesi | Güney bu 14 ay `vietnam-dc` renginde | Künye yok |
| Doğu Cava'da kırmızı parça | Yaklaşık 7,9 G, 114 D'de küçük yabancı renkli petek parçası | Yalnız görüntü | Motor çıktısı, sebep ölçülmedi |
| `singapur-kolonisi` künyesi | `harita:"ingiliz-malaya"` kaldırılsın; kendi rengi `renkler.py`de var (#188a24) | 1957-08-31 - 1959-06-03 arasında bütün Malaya'nın üstünde "Singapur Kolonisi" yazıyor (aynı `harita:` anahtarını Malezya da kullanıyor) | Künye kararı |

<!-- GEZI-ORTAASYA2-3012-BAS -->
### Orta Asya ikinci gezisinin künye istekleri (30.12.2026)

| İstek | Dönem | Bugünkü durum | Tür |
|---|---|---|---|
| Duğlat beyliği (Mirza Ebûbekir; Kaşgar, Yarkent, Hotan) | 1480-1514 | Beyanlı boşluk (Tarikh-i-Rashidi; UNESCO HCCA V) | Künye ve renk yok |
| `yarkent-hanligi` bağlılığı | 1680-1705 Cungar'a bağlı (UNESCO HCCA V, s.183, 194; son yıl 1696 da veriliyor) | `tabi:` yok | Künye değişikliği |
| Hezâreler (Orta Afganistan) | 1819-1893 | Beyanlı boşluk (UNESCO HCCA V, s.299; VI, s.432) | Künye ve renk yok |
| Künye maddesi m-024651 | 1465 | Dayanağı Vikipedi; Rashidi Yarkent'i yaklaşık 1468-69, Kaşgar'ı 1480 verir | Künye maddesi |
| Künye maddesi m-025876 | 1680 Turfan | Harita 1679 (UNESCO HCCA V, s.149, 157) | Künye maddesi |
<!-- GEZI-ORTAASYA2-3012-SON -->

<!-- DUZELT-LISTELER-3112-BAS -->
### Hazır düzeltme listelerinden kalan motor istekleri (31.12.2026)

| İstek | Dönem | Bugünkü durum | Tür |
|---|---|---|---|
| Anhalt prenslikleri (Anhalt; Dessau, Köthen, Bernburg, Zerbst kolları) | 1281-1863 (NDB 1 Schwineköper: 1570 birleşme, 1603/06 bölünme, 1847 Köthen, 1863 Bernburg) | Dört şehir eklendi, 1863 öncesi `almanya` renginde (BEYANLI) | Künye ve renk yok |
| `anhalt-dukaligi` devamı: Anhalt Özgür Devleti | 1918-1945 | `almanya` renginde | Künye yok |
| `saksonya-albertin` (Meissen, Dresden, Leipzig, Frizya) | 1485 - 1547-05-19 (Sächsische Biografie: Albrecht, Moritz) | Bütün Wettin toprağı `saksonya` | Künye ve renk yok (#697) |
| `d1923-nl-de` şeridi | 1824-07-02 - 1871-01-18 | Şerit `almanya` renginde; kuzeyi Hannover, güneyi Prusya olmalı | Kod: `js/d_katman.js` `_dTarafRengi` hattın yanındaki gerçek sahibi okusun. Veri bölmesi için Hannover-Westfalya üçlü noktası ölçülmedi (#671) |
| Dangrek sırtı | 1904-02-13'ten | İki bölge noktası eklendi; petek çizgisi sırtın kuzeyine düşebilir | D hattı peteği kesmeli (#725) |
| Presidente Prudente-Assis boşluğu | 1889 | Altı kasaba deliği daraltır, merkezi kapatmaz | KBK (#689) |
<!-- DUZELT-LISTELER-3112-SON -->
