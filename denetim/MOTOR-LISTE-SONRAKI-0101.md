# Sonraki tam koşunun motor listesi (1 Ocak 2027)

Bu dosya öteki `MOTOR-LISTE-*` dosyalarını (3012, AMERIKA, BATI2, BATI3, DOGU-ASYA 1-5, GD-ASYA, GUNEY-ASYA, IRAN, ITALYA, POSTIT2, POSTIT3) tek sıraya toplar. Kaynak cümleleri ve `ckp-bolgeleri` yaması o dosyalarda kalır; burada yalnız iş vardır. 3012 dışındakiler `birlesik16-0101` dalındadır.

- **Öncelik:** A = haritada yanlış renk ya da delik, önce bunlar · B = yeni devlet kaydı ve rengi, kaynağı hazır · C = kaynağı ya da kararı eksik, koşuya hazır değil.
- `arac/uret_petek.py`, `arac/renkler.py` ve `arac/girdi.py` değişikliği tam yeniden inşa ister. Hepsi tek pencerede, koşu dışında uygulanır.
- Yeni künye: `data/devletler.js` kaydı + `arac/renkler.py` BOYALAR satırı + yerleşim dilimi + madde. Renk `renk_olc.py --oner` ile seçilir.
- Koşu 1231b'nin sonucu ham motor çıktısında ölçüldü; dolgu bitince 1-4. satırlar yeniden ölçülmelidir.

## A. Motor ve renk düzeltmeleri

| No | Dosya | Değişiklik | Öncelik | Kaynak |
|---|---|---|---|---|
| 1 | `arac/uret_petek.py` (hücre kümesi, `hücresiz kaldı` uyarısı) | Sero'nun hiç peteği yok; noktayı 4 km'deki Bacirge boyuyor, yer 1700-1914'te Osmanlı görünüyor. Ham hücresi olan yerleşim en az kendi noktasını taşıyan parçayı almalı. Aynı uyarıyı alan öteki yerler (motor.out 2410-2439) birlikte bakılmalı | A | B-KOSU-1231-SERO-HOPA |
| 2 | `arac/uret_petek.py` (petek kesimi, `NOKTA PETEK DIŞINDA` denetimi) | Nokta kendi peteğinin dışında kalıyor ve komşunun rengini alıyor: Hopa (2,6 km, Arhavi), Zugdidi (0,1 km, Poti). Dışarıda ve boyasız: Lagodehi, Basra, Dâmgan, Kavaratti. Denetim yalnız 6 yer sayıyor; Hopa ve Zugdidi'yi saymıyor | A | B-KOSU-1231-SERO-HOPA, -ZUGDIDI, -BASRA |
| 3 | `arac/uret_petek.py` (kıyı ve ada gövdesi) | 22 kıyı, ada ve göl kıyısı noktası boyalı kara ile deniz arasında kalıyor: petek noktayı örtüyor, son gövdenin kenarı 1-5 km içeride. Kaybın hangi adımda olduğu ölçülmedi. Liste B-KOSU-1231-BOYASIZ (b); ayrıca Abu Dabi adası ve Banda Neira (eski koşularda görüldü, 1231b'de bakılmadı) | A | B-KOSU-1231-BOYASIZ, IRAN, GD-ASYA 2, DOGU-ASYA3 |
| 4 | `arac/uret_petek.py` (kara ızgarası tohumu) | 0,05 derecelik ızgaraya girmeyen 7 ada noktası için küçük ada gövdesi: Tarawa, Banaba, Funafuti, Home Island, Kavaratti, Hithadhoo, Kulhudhuffushi | A | motor.out 2315 |
| 5 | `data/yerlesimler_asya.js` (önce veri), gerekirse `MOTOR_BIT_DEVIR` kuralı | Hampi 1565'ten sonra delik: `bit:"1565-01-05"`, ama `s:` 1947'ye kadar sürüyor. Karakurum'da da benzer çelişki var (dolgu kapatabilir). `bit` ile `s:` çelişen yerler taranmalı | A | B-KOSU-1231-BOYASIZ (d) |
| 6 | `arac/renkler.py` BOYALAR | Ayırt edilemeyen üç komşu çift: ilhanli (#433be3) ile samtshe-atabegligi (#2430d8), ΔE 3,8; naksa-dukaligi (#4800fc) ile papalik (#2a0cfc), 6,6; candar (#e03018) ile cobanogullari (#a8331e), 11,7. Öneri: samtshe, naksa ve cobanogullari değişsin, büyük devletlerin rengi kalsın | A | B-KOSU-1231-2SK-RENK |
| 7 | `data/d_sinirlar_*.js` (commit `55ce728742`'de düzeltildi) | Bavyera-Avusturya, Etrurya ve İtalyan Doğu Afrikası hatları yeni kimlikle kesilecek. Yalnız koşu bekler; sonra körlük defteri yeniden ölçülür | A | B-KOSU-1231-8K |
| 8 | Koşu bayrağı `MOTOR_DOLGU_KBK=1` | Çevresi tek devletle kapalı boşluk dolar (Brezilya içi, Kuzey Rusya, Kanada, Umman içi; #301, #303, #350, #351, #388, #390, #689, #699). 1231b'de kapalıydı. Koşuya yaklaşık 2,5 saat ekler (tahmin); Emre'nin onayı gerekir | A | 3012, POSTIT3 |
| 9 | Koşu bayrağı `MOTOR_KIRINTI=1` | 500 km²'den küçük, yerleşimsiz kopuk parçalar komşuya geçer (#337, #340, #360, #387, #391, #395, #465, #470, #489). 1231b'de kapalıydı; motorda denenmedi, önce kutuda sınanmalı | A | 3012 |
| 10 | `arac/uret_petek.py` (gövde yazımı) | Aynı devletin komşu parçaları birleşsin (ABD gövdesi). Site bunu çizimde dolanıyor | A | B-MAC-3012-ABD-GOVDE |
| 11 | `arac/dolgu.py` | Dolgu beyanlı boşluğun kenarını ya da kopuk noktayı boyamasın (Nakfa, Akîk lekesi, #501) | A | B-MAC-3012-501 |
| 12 | `veri-kaynak/motor_kara.geojson` | Motorun kara haritasında olmayan adalar: Buton, Midway. Kara eklenmeden nokta yazılmaz | A | GD-ASYA 1, DOGU-ASYA5 3 |
| 13 | `js/d_katman.js` `_dTarafRengi` | Hollanda-Almanya şeridi 1824-1871 (#671). `birlesik16-0101`de hat bölündü; birleşince kod değişikliğine gerek kalıp kalmadığı ölçülmeli. Motor tuzu değil | A | 3012 |
| 14 | `arac/uret_petek.py` | Koşudan sonra bakılacak görüntü kusurları: Kirman kuzeyi 1291, Havîza batısı 1461, Doğu Cava'da yabancı parça, Elmina hinterlandı, dağ şeridi #734, Dangrek sırtı #725, üçgen artığı #699. Sebepleri ölçülmedi | C | IRAN, 3012, BATI2, POSTIT3 |
| 15 | Koşu bayrağı `MOTOR_KUR_DEVIR=1` | Kuruluşundan önceki petek komşuya geçer (#701, #703, #704). Etkisi ölçülmedi | C | 3012 |

## B. Yeni künye ve renk, kaynağı okunmuş olanlar

| No | Dosya | Değişiklik | Öncelik | Kaynak |
|---|---|---|---|---|
| 16 | `renkler.py`, `devletler.js`, yerleşimler, `kronoloji_sinir_asya_zincir_1024.js` | `ckp-bolgeleri` (#7ae850), 20 şehir, 1948-1949. Yama hazır. Yedi şehirde yalnız `t` değişir, `f` korunur | B | DOGUASYA4 |
| 17 | `renkler.py`, `devletler.js` | Xia (Ming Yuzhen), 1358-1371: Chongqing, Chengdu, Langzhong, Mianyang | B | DOGU-ASYA |
| 18 | aynı | Doğu Afganları (Bihar Lohânî), 1526: Cavnpur, Kannauc ve çevresi; Bihar 1526-1540 (#714) ile tek künye. Kutb Han, Tâtâr Han ve Tâc Han aynı künyeye mi girsin, karar ister | B | GUNEY-ASYA, 3012 |
| 19 | aynı | Belçika Birleşik Devletleri, 11.01.1790 - Aralık 1790 | B | BATI3 |
| 20 | aynı | Anhalt prenslikleri 1281-1863 ve Anhalt Özgür Devleti 1918-1945 | B | 3012 |
| 21 | aynı | `saksonya-albertin`, 1485 - 1547-05-19 (#697). 1423 öncesi Askanya Saksonyası ayrı iş, kaynağı eksik | B | 3012, POSTIT3 2 |
| 22 | aynı | Lan Xang bölünmesi 1707: Luang Prabang ve Vientiane için iki ayrı renk (bugün `laos-kralliklari`) | B | GD-ASYA 3 |
| 23 | aynı | Cava: Surabaya (1587-1625), Pajang (~1568-1586), Surapati soyu (Malang 1743-1771), Blambangan | B | 3012 |
| 24 | aynı | Siyam'ın parçalanması: Ligor 1767-1769, Phitsanulok ve Fang 1767-1770; `lan-na` ikinci dönemi 1727-1764 | B | 3012 |
| 25 | aynı | Orta Asya: Duğlat (1480-1514), Kırgız boyları (1580-1681, 1758-1825), Hezâreler (1819-1893), Akdağlı hocalar (1758-1759; `cungar` bitişi 1758/1759 kararıyla birlikte), Ürümçi Döngen (1864-1870), İli sultanlığı (1865-1871), Hotan Emirliği (1933-1934), Aday boyu (1847-1873) | B | 3012 |
| 26 | aynı | Terek Tümen beyliği (1502-1589), Orenburg Kazak hükûmeti (1918) | B | 3012 |
| 27 | aynı | Las Bela Câmlığı 1742-1948 (#721, isteğe bağlı) | B | 3012 |
| 28 | `devletler.js` (boya gerekmez ya da var) | Künye günleri: `hanthawaddy` 1541, `banten-sultanligi` 1808, `malaka-sultanligi` 1528 ya da `cohor-sultanligi` 1511, `kumuk-samhalligi` en geç 1555, `yarkent-hanligi` `tabi:` 1680-1705, m-024651, m-025876 | B | 3012 |
| 29 | `devletler.js` `harita:` | `filipin-commonwealth` ABD adıyla, `singapur-kolonisi` bütün Malaya'nın üstünde yazıyor; Afganistan'ın 1973 sonrası adı | B | 3012 |
| 30 | `devletler.js`, `renkler.py`, çeviri dosyaları | İkiz künyeler silinsin: `visconti-signoria`, `verona-scaliger`, `padova-carrara` | B | ITALYA 1 |

## C. Kaynağı ya da kararı eksik künyeler

| No | Dosya | Değişiklik | Öncelik | Kaynak |
|---|---|---|---|---|
| 31 | `devletler.js`, `renkler.py` | Doğu Asya: Zhang Shicheng, Chen Youliang ve Fang Guozhen, Kızıl Sarıklılar, Sekiz Devlet işgali (tek künye kararı), Oyratlar, üç Okinawa krallığı (bugün `sanzan`), bağımsız Japon beyleri (Hōjō, Shimazu, Chōsokabe) | C | DOGU-ASYA 1, 2, 3, 5 |
| 32 | yerleşim dilimi (boyası var) | `guney-saray-nanbokucho` (Yoshino 1336-1392), `cin-sovyet-cumhuriyeti` (Yan'an 1935-1937): yer günleri okunmadı | C | DOGU-ASYA2, DOGUASYA4 |
| 33 | `devletler.js`, `renkler.py` | Avrupa: Bar Dükalığı, Bouillon Dükalığı, isyancı Holland ve Zeeland 1572-1581 (#670), Dragutin'in Sirem krallığı, Turov-Pinsk (#647), küçük İtalyan devletleri (Lucca-Piombino, Reggio, Volterra, Arezzo, Treviso, Savona, Da Correggio, Castro, Finale, Montefeltro), `rimini-malatesta` rengi, `korsika-cumhuriyeti` dilimi | C | BATI2, POSTIT 2-3, ITALYA, 3012 |
| 34 | aynı | Rusya 1918: Ural Geçici Hükûmeti, Komuç (#535) | C | POSTIT2 |
| 35 | aynı | Menorka emirliği (#663), Benî Süleym ve Benî Kurre (#749), Yâfiî reisler (Seyûn) | C | 3012, POSTIT3, B-MP-MENORKA |
| 36 | aynı | Amerika ve Okyanusya: Chachapoya, Guayaquil cuntası 1820-1822, Yeni Granada Birleşik Eyaletleri 1811-1816, Cemiyet Adaları Rüzgâraltı krallıkları 1847-1888 | C | AMERIKA, 3012, DOGU-ASYA5 |
| 37 | aynı | Güneydoğu Asya: Sambas, Sukadana, Landak; Sumbawa; Güney Vietnam Geçici Devrimci Hükûmeti 1975-76; Doğu Timor Demokratik Cumhuriyeti 1975 | C | 3012, GD-ASYA |

## Elenenler

- **`cenova` boyası:** 31.12.2026'da `#43a3f8` yerine `#633c0c` yapıldı ve Koşu 1231b bu renkle üretildi. B-DUZELT-MACAR-3112-1 dolgu ve tarayıcı turundan sonra kapanabilir.
- **Koşu 1231b'de açıktı:** `MOTOR_MERKEZ_AYNI_SAHIP` (#641), `MOTOR_BIT_DEVIR` (#2), `MOTOR_DOLGU_YAY=8` (#587).
- **Rengi ya da künyesi artık var:** Amasya, Herat, Hessen-Kassel, Hessen-Darmstadt, Sicilya Komünü, Hospitalier (Merkab; POSTIT2'deki tekrarı da düştü), Seâlibe, Venezuela 1811-1819, Cenova ve Lucca 1814, Pomerelya, Taşkent, Darvaz, Karategin, Katagan, Bedahşan, Geçici Sibirya Hükûmeti, Avar hanlığı, `bingazi-emirligi`, Mezrûî, Bima, `nevers-kontlugu`.
- **Kapalı kalması önerilen:** `MOTOR_DOLGU_KOPRU` (Gât'ı Fizan'a bağlıyor ama dünyada 577.000 km² boyuyor).
- **Motor işi olmayan:** #535'teki 86 yerin sahiplik kaynağı, `yeni-guney-galler` ile komşu kolonilerin ton farkı (koşudan sonra ölçülecek), yalnız "sonraki koşuda görünür" diyen satırlar.
