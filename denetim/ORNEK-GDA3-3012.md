# Bağımsız kaynak örneklemi: gezi-gda3-3012 = 6cc5dd7cf (tohum 30122026, 20 kayıt)

Aralık ce9f91dee..6cc5dd7cf. Ölçüt `ORNEK-ARAP-3012.md` ile aynı: VAR · YANLIŞ · BEYANLI · BEYANSIZ · AÇILAMADI;
kabul YANLIŞ+BEYANSIZ ≤ 1. Ölçüm MAC'te, `git show 6cc5dd7cf` üzerinden, 30.12.2026. Veri düzeltilmedi.

## Yöntem

- Değişen kayıt: 91 yerleşim (386 yeni ya da değişen dilim) + 147 madde. Yalnız kamerası (`odak_yer`) değişen maddeler ve yazarın iki turluk
  kendi örneklemi çıkarıldı; havuz 469 birim (Vietnam 191, Endonezya 109, Malaya 57, Filipinler/Sulu 36, öteki 76).
- mulberry32 + Fisher-Yates; kota Vietnam 5, Malaya 4, Filipinler/Sulu 4, Endonezya 4, kalan 3 serbest. Yer başına en çok bir birim.
- Kaynakların tam metni açıldı, ilgili cümle okundu: Hall 1981, LoC Vietnam / Filipinler / Endonezya, Saleeby 1908, Swettenham, Donnison 1956,
  Baring-Gould–Bampfylde 1909, Treacher 1891, Margana 2007, Morton, Smith. Metinler yazarın indirdiği kopyalardır; okuma ayrı yapıldı,
  kopyalar yeniden indirilmedi. TDV'ye istek yok.

## Örneklem

| # | Kayıt · iddia | Okunan | Sonuç |
|---|---|---|---|
| 1 | Johor s 1477..1511-08-24 malaka | Hall (Malaka ülkesinde Johore sayılır; Alâeddin 1477) | **BEYANSIZ** (bitiş günü) |
| 2 | m-028218 1884-06-06 Hué Antlaşması | LoC Vietnam: Haziran 1884; Hall bl. 39: aynı ay, Harmand'ı yumuşatır | **BEYANSIZ** (gün) |
| 3 | Quy Nhơn s 1773..1801-06-15 tay-son | Hall: 1773'te alındı; 1799'da düştü, geri alındı, 1801'de kesin | BEYANLI |
| 4 | m-029924 1946-12-19 Hanoi | LoC Vietnam: 19 Aralık akşamı | VAR |
| 5 | m-030266 1955-10-26 Vietnam Cumhuriyeti | LoC Vietnam, çizelge | VAR |
| 6 | Sa Dec s 1867-06..1954-07-21 fransiz-cinhindi | LoC: Haziran 1867, 21 Temmuz 1954; Hall Haziran 1866 | VAR (ay; çelişki defterde) |
| 7 | m-028586 1899-02-06 Senato onayı | LoC Filipinler: onay günü yok | BEYANLI («teyitsiz») |
| 8 | m-944506 1639 Blambangan | Hall: 1639'da aldı; Margana: 1636 ve 1639 seferleri | VAR (yıl) |
| 9 | Bengkalis s 1281..1400 malay-sultanliklari | Hall: Bengkalis Malaka, sonra Johor ülkesinde | BEYANLI (abi merkez Siak) |
| 10 | Long Nawang s 1281..1891-06-20 boşluk | Hall: sınır sözleşmesi 1891 | BEYANLI |
| 11 | Palembang s 1478..1825 palembang-sultanligi | Hall: 1825'te doğrudan Hollanda idaresi | BEYANLI (bitiş var) |
| 12 | m-029765 1945-10-11 MacMichael | Donnison s. 397 | VAR |
| 13 | Klang s 1281..1874-11 malay-sultanliklari | Swettenham s. 192-193 (bitiş var); Hall bl. 19 başı | **BEYANSIZ** (sahiplik) |
| 14 | m-028922 1916 Jones Yasası | LoC Filipinler | VAR (yıl) |
| 15 | m-028038 1874-01-20 Pangkor | Swettenham bl. 8: 20 Ocak 1874 | VAR |
| 16 | m-030006 1948-04 Roxas'ın ölümü | LoC Filipinler: Nisan 1948, kalp krizi | VAR (ay; Clark Field bu metinde yok) |
| 17 | Jolo isg 1876-02-29..1899-05 ispanya | Saleeby: 29 Şubat 1876; Mayıs 1899 | VAR |
| 18 | Labuan s 1846-12-18..1907 ingiltere | Baring-Gould: 18 Aralık; Treacher: bayrak 24 Aralık | BEYANLI (bitiş) |
| 19 | Ninh Binh s 1786-07-21..1802-07-20 tay-son | dayanak yazılı değil, uçlar beyanlı | BEYANLI |
| 20 | m-944524 1735 Mekong deltası | Hall bl. 24: Mac Cuu 1735'te öldü; iki eyalet 1691-1725 beyi zamanında | BEYANLI (en geç sınır) |

**Sayım: VAR 9 · BEYANLI 8 · BEYANSIZ 3 · YANLIŞ 0 · AÇILAMADI 0.** YANLIŞ+BEYANSIZ = **3**.

## Kusurlar ve doğrusu

1. **Johor (#1).** Dilim 24 Ağustos 1511'de bitiyor, kendi `kaynak:` alanı «1511-08-10» diyor; 24'ün dayanağı yazılı değil.
   24 Ağustos doğru gündür (çelişki defteri Ç-K6-T2M-1, HAKEM). Doğrusu: `kaynak:`taki gün 1511-08-24 olmalı ve Ç-K6-T2M-1 anılmalı.
   Aynı kusur dört dilimde: Johor (1477 ve 1511 başlangıçlı) ve Muar (1400 ve 1511 başlangıçlı).
2. **m-028218 (#2).** Okunan iki kaynak da yalnız Haziran 1884 der; kayıtta 6 Haziran duruyor, `kesinlik` ve `ic_not` yok.
   Doğrusu: `kesinlik:"ay"` ya da «Okunan metin ay verir; 6 Haziran eski kayıttandır» beyanı (yazarın m-029862'de yaptığı gibi). İkizi m-028217 aynı.
3. **Klang (#13).** Tek dilim 1281-1874'ü Malay sultanlıklarına veriyor; `kaynak:` yalnız 1874 ucunu kanıtlıyor. Hall bl. 19'un başında (Tomé Pires'ten)
   Malaka'dan Kedah'a kadar kalay ülkelerinin 1511'den önce Malaka sultanına bağlı olduğunu yazar ve Klang'ı adıyla sayar.
   Yazar aynı kitaba dayanarak Kedah, Terengganu, Johor'da 1477-1511'i `malaka-sultanligi` yaptı, Klang'ı atladı.
   Doğrusu: 1477..1511-08-24 `malaka-sultanligi` (1477 en geç yıl beyanıyla) ya da tek dilim kalacaksa açık beyan.
   Perak (Kuala Kangsar) için de aynı cümle geçerli; o kayıt bu dalda değişmedi.

## Tarama (91 yerleşim, 147 madde, betik)

- **İşgal `s:`e yazılmış mı:** hayır. Japon 1941-45, İngiliz 1811-16 (Cava) ve 1762-64 (Manila), Hollanda 1948-49 (Yogyakarta) `isg:`.
  `s:`te kalan `ingiltere` 1812-1816 (Muntok, Tanjung Pandan) sultanın devridir (Hall s. 525); `abd` 1898-1901 Paris Antlaşması'dır.
- **Örtüşen, ters ya da ara boşluklu dilim:** yok. Bilinmeyen künye: yok.
- **Kendi kaynağıyla çelişen işgal günü (örnek dışı):** Butuan `isg` 1942-01-02'de başlıyor, aynı satır Mindanao'nun kuzeydoğusunun Mayıs 1942'de
  işgal edildiğini yazıyor; başlangıç Mayıs 1942 (ay) olmalı. Palawan `isg` de Manila'nın gününü (2 Ocak) taşıyor, kendi satırı 12 Mayıs 1942'de
  direnişten söz ediyor. Dagupan aynı günü taşıyor, kendi satırı Lingayen çıkarmasını 22 Aralık 1941'e koyuyor. Üçü de «UÇ BEYANI» ile duruyor.
- **Aynı olay iki maddede:** yeni maddelerden ikisi ikiz: m-944501 / m-023890 (Bali 1343; biri Majapahit'te, biri Bali-Pejeng'de) ve
  m-944533 / m-039302 (ikinci polis harekâtı; 19 ve 18 Aralık 1948; LoC Endonezya Yogyakarta için 19 Aralık der).
  Kısmî örtüşme: m-944521 içindeki 11 Ocak 1942 = m-232859; m-944522 içindeki 12 Eylül 1945 = m-232863.
  m-024703 / m-024702 ikizi yazarın raporunda silinecek diye beyanlı.
- **Madde doğru devlette mi:** 34 yeni maddenin hepsi olayın tarafı olan bir künyede. Kota Bharu çıkarması (m-944521) `ingiliz-malaya`da,
  Kelantan'ın o günkü künyesi `federe-olmayan-malay-devletleri`; kusur sayılmadı.
- **Devralınan zincir noktanın ülkesine uyuyor mu:** 2000 yılı sahibi 91 noktada bugünkü ülkeyle uyumlu.
  Yeni adalar (Rupat, Bengkalis, Selat Panjang, Karimun, Batam) Endonezya'ya, Papar ve Lawas Malezya'ya çıkıyor.
- **Ay takvimi günleri:** 91 yerleşimin `s:` dilimlerinde 1400-03-23, 1527-07-12, 1802-07-20, 1471-03-22 duruyor; maddelerde 1527-07-12,
  1802-07-20, 1471-03-22 var. Bu dalda künyeler geride: tran/ho 1400-03-01, mac 1527-06-15, tay-son 1802-06-20, malaka/portekiz-malaka 1511-08-10;
  Malaka ve Kedah noktaları da 1511-08-10. Dilimler künye ömrünü aşıyor (tran 7, tay-son 5, malaka 8 dilim).
- **birlesik6-3012 (2f24d55d5) ile deneme birleştirmesi:** çakışan parçalarda bu dal alındığında bu altı künye ile Malaka ve Kedah doğru günlere geliyor,
  ömür aşımı kalmıyor, çift kimlik yok. Yani dal tek başına değil, birlesik6 üstüne birleştirilmeli.
  O sonuçta m-024703 duruyor ve m-028586'nın kaynağı «teyitsiz» kalıyor: yazarın iki istisnası elle uygulanmalı.
- **Kaynak içi çelişki (deftere yazılmalı):** Hall, Blambangan için bir yerde 1639'da alındığını, başka bir yerde Agung'un 1639 seferine başarıyla
  direndiğini yazar. m-944506 yalnız ilkini anıyor.

## Hüküm

**BİRLEŞEMEZ** (3 > 1). Üçü de küçük metin ve dilim işidir: Johor ve Muar'ın `kaynak:` günü, m-028217 ile m-028218'in gün beyanı, Klang'ın Malaka dönemi.
Örnek dışı öneriler: Butuan başlangıcı Mayıs 1942, iki ikiz madde, Blambangan çelişkisi.

---

# Yeniden örneklem: gezi-gda3-3012 = 903a1be7a (tohum 30122028, 14 yeni + 5 düzeltme grubu)

Evren `git diff 2f24d55d5..903a1be7a` (yalnız gda3'ün kendi değişiklikleri): 92 yerleşim, 153 madde. Önce örneklenen yerler ve yazarın kendi
örneklemi çıkarıldı; havuz 344 birim. Ölçüt aynı. Ölçüm MAC'te, 30.12.2026. Veri düzeltilmedi.

| # | Kayıt · iddia | Okunan | Sonuç |
|---|---|---|---|
| 1 | Terengganu isg 1941-12-30..1945-09-17 | Donnison: Kelantan'a 17 Eylül; Terengganu için gün yok | BEYANLI |
| 2 | Selat Panjang s 1858..1945-09-02 hollanda-dogu-hint | Hall: 1858 Siak antlaşması | BEYANLI (abi merkez Siak) |
| 3 | Thanh Hoa s 1281..1400-03-23 tran-hanedani | LoC Vietnam: Trần 1225-1400 | BEYANLI (gün) |
| 4 | m-028771 1909-03-10 İngiliz-Siyam antlaşması | Hall bl. 33: 1909 | BEYANLI (gün) |
| 5 | Singapur isg 1942-02-15..1945-09-05 | LoC Singapur: 15 Şubat; 5 Eylül | VAR |
| 6 | m-029771 1945-03-09 Japon darbesi | LoC Vietnam: 9 Mart 1945 | VAR |
| 7 | m-023890 1343 Bali | Hall: fetih 1331'de başladı, anlaşılan 1343'te tamamlandı | VAR (yıl) |
| 8 | m-038134 1976-07-02 | LoC Vietnam, künye bölümü ve çizelge | VAR |
| 9 | Pasuruan s 1527..1616 boşluk | Hall: eski hanedan burada tutundu, Mataram sonra aldı | BEYANLI |
| 10 | Batam s 1400..1477 malay-sultanliklari | Hall: Bintan Mansur Şah devrinde Malaka'da; Batam adı yok | BEYANLI |
| 11 | Naga isg 1941-12-18..1945-04-28 | Morton: 18 Aralık; Smith: 28 Nisan | VAR |
| 12 | Moc Hoa s 1954-07-21..1975-04-30 guney-vietnam | LoC Vietnam, çizelge ve metin | VAR |
| 13 | Banyuwangi s 1697..1767-03-29 bali-kralliklari | Margana: 1697 Buleleng, 1726 Mengwi | VAR (yıl; bitiş günü beyanlı) |
| 14 | m-030414 1959-05-30 Singapur seçimi | LoC Singapur: Mayıs 1959, 51 üyeli meclis | BEYANLI (gün, 43 sandalye) |
| D1 | Johor ve Muar, 1511-08-24 (dört dilim) | `kaynak:` günü 24 Ağustos, Ç-K6-T2M-1 anılıyor | BEYANLI, kapandı |
| D2 | Klang, Perak, Seremban 1477..1511-08-24 malaka-sultanligi | Hall bl. 19: Klang ve Perak adıyla; Seremban beyanlı | VAR, kapandı |
| D3 | Huế, Hội An, Đà Nẵng, Quang Tri, Quang Ngai: 1786-07-01 | Hall s. 452: Hué Temmuz 1786'da alındı | VAR (ay; ötekiler abi merkez Hué ile beyanlı) |
| D4 | Butuan isg 1942-05-01 | Morton: Macajalar'a 3 Mayıs; Smith: Nisan 1945'te Butuan Körfezi'nde Japon birliği | BEYANLI, kapandı |
| D5 | m-028217 / m-028218 | LoC Vietnam: Haziran 1884; `kesinlik:"ay"` ve gün beyanı var | VAR (ay), kapandı |

**Sayım (19): VAR 10 · BEYANLI 9 · BEYANSIZ 0 · YANLIŞ 0 · AÇILAMADI 0.** YANLIŞ+BEYANSIZ = **0**.

## İlk kusurlar ve örnek dışı bulgular

- Üç BEYANSIZ kapandı (D1, D2, D5). Palawan (12 Mayıs 1942) ve Dagupan (22 Aralık 1941) işgal başları da düzeltilmiş.
- İkizler kapandı: m-944501 ve m-944533 yok, m-023890 ve m-039302 duruyor. Blambangan çelişkisi defterde (Ç-BLAMBANGAN-1639).
- m-024703 yok (istisna uygulanmış). m-028586 bu kez birlesik6'nın günü veren LoC kaynağını taşıyor; o sayfa burada açılmadı.

## Düşme denetimi (betik; değişen 9 veri dosyası, 2f24d55d5 ↔ 903a1be7a, ortak taban ce9f91dee)

- **birlesik6'nın getirdiği dilimlerden kaybolan yok.** 40 dilim aynı gün ve sahiple duruyor, `kaynak:`ına ekleme yapılmış.
  Dört dilim (Hội An, Đà Nẵng, Quy Nhơn, Quang Ngai; le 1471-03-22..1558) Mạc dönemi için bilerek üçe bölünmüş, 22 Mart günü korunmuş.
- **birlesik6'nın değiştirdiği madde ve künye alanlarından, kaynaklarından kaybolan yok.** Eski metin duruyor, yanına ekleme yapılmış.
- 2f24d55d5'te olup burada olmayan tek madde m-029493 (1935, kaynağı «OH philippines — YIL»). Silen gda3'ün kendisi (6cc5dd7cf'de de yok);
  olay m-029501'de 15 Kasım 1935 günüyle duruyor.
- Eski kayıtlardaki kayıplar da gda3'ün kendi değişikliği: Tidore'nin üç diliminde Britannica yerine LoC Endonezya; on iki Filipin noktasında
  1898-08-13..12-10 ABD `isg:` satırının kaldırılması (Manila dışı).
- Değişen dosyaların dışı 2f24d55d5 ile birebir aynıdır (git diff).

## Tarama

- Örtüşen, ters, ara boşluklu dilim, bilinmeyen künye ve `isg:` devleti `s:` sahibiyle aynı olan kayıt yok. İlk turdaki ay takvimi ve Malaka günü aşımları kapandı.
- Künye ömrünü aşan 10 dilim kaldı (Hanoi 1954-10-10; yedi yerde linyi-champa 1000-01-01; Malaka 1825-03-01; Vigan 1572). Onu da 2f24d55d5'te vardı.
- `denetle`, `paketle`, `push_kapisi` koşturulmadı.

## Hüküm

**GİRER** (0 ≤ 1).
