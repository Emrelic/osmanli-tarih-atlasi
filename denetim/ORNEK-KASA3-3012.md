# Bağımsız kaynak denetimi: kasa3-3012 = 471d8ef282 (bütün kayıtlar, 30.12.2026)

Evren `0a88e9329c..471d8ef282`: 4 yerleşimin `isg:` alanı (Urfa, Antalya, Nikarya, Fornoz), 4 yeni madde (m-943410..413), metni değişen 3 madde
(m-017283, m-017455, m-017642), 4 çelişki satırı. Çekiliş yok, hepsine bakıldı. Veri düzeltilmedi, TDV'ye istek yok, `denetle` koşturulmadı (yalnız dört veri dosyasında `node --check`: temiz).

**Karar: GİRER.** YANLIŞ 0, BEYANSIZ 0.

## Kayıtlar

| Kayıt | Okunan kaynak | Sonuç |
|---|---|---|
| Urfa İngiliz 24.03.1919 (m-943410) | Can, TÜBA 66-5 ch03: 24 Mart, şehre öğle vakti giriş. Bağımsız teyit: Başkan, ATAM Dergisi S. 101 (2020): 24 Mart | VAR |
| Urfa Fransız 30.10.1919 (m-943411) | Can ch03: 30 Ekim, üç ayrı yerde. Bağımsız teyit: Başkan, aynı makale: 30 Ekim 1919 | VAR |
| Urfa bitiş 11.04.1920 | Can ch03: 11 Nisan saat 01.00'de çıkış; m-017542 ile aynı gün | VAR |
| Antalya başlangıç 28.03.1919 (m-017455) | Çelebi, TÜBA 64-1 ch04 ve Belleten 62/233: 28 Mart öğleden sonra | VAR |
| Antalya bitiş 05.07.1921 (m-943412, m-017642) | TÜBA ch04: 5 Temmuz, küçük bir birlik kalarak. Belleten 62/233: 5 Temmuz 1921 salı. İki metin aynı yazarın, bağımsız teyit değil | VAR |
| Nikarya 17.11.1912 (m-943413) | Turan, Belleten 29/113: Nikarya (17 Kasım 1912) | VAR |
| Fornoz 17.11.1912 | Kendi kaynağı yok; Nikarya'dan alındığı yazılı | BEYANLI |
| Brest-Litovsk IV. madde (m-017283) | Avalon metni: boşaltma ve halkın komşularla, özellikle Türkiye ile düzenlemesi | VAR |

## Çelişki satırları

| Satır | İki taraf doğru aktarılmış mı | Üçüncü kaynak ve öneri |
|---|---|---|
| Ç-ADANA-1918 | Günay ch09 doğru: 21 Aralık, ikindi vakti. TDV tarafı okunmadı (satır da öyle yazıyor) | 21 Aralık: Bozkurt, Atatürk Üni. SBE Dergisi 22/1 (2018). İdem, ATAM Dergisi S. 102 (2020) kendi içinde çelişkili: girişte 19, ileride 21 Aralık. Kocatürk kronolojisi 17 Aralık (ATAM Dergisi'nde dipnottan, aslı okunmadı). Kütükçü-Cankut (2023): 16-21 Aralık. 24 Aralık hiçbirinde yok. **Öneri: 21.12.1918** |
| Ç-ANTEP-1919 | Can ch05 doğru: 25 Ekim, 29 Ekim, 1 Kasım. Üç DergiPark metni de doğru: 5 Kasım (Pekdoğan 2024, Çabuk 2024, Atatürk Yolu 76, 2025) | Pekdoğan iki tarafı bağdaştırır: Fransızlar 29 Ekim'de geldi, resmî devir 5 Kasım. Uğurlu (Uludağ, 2014) da 5 Kasım. **Öneri: 05.11.1919 kalsın, satır kapanabilir** |
| Ç-KILIS-1921 | Can ch04 doğru: 7 Aralık 1921 Çarşamba teslim. TDV tarafı okunmadı | Pekdoğan, Fransız askerî raporlarından: yeni Türk memurları Kilis'te 7 Aralık'ta göreve başladı, kaymakam idareyi 11-13 Aralık'ta aldı. Birliklerin çıkış gününü ayrıca vermez. **Öneri: 07.12.1921**; 23 Aralık için TDV cümlesi yeniden okunmalı. Belleten/ATAM'da Kilis günü bulunamadı |
| Ç-IKARYA-1912 | Turan doğru. Özcan için "cümle sıralaması belirsiz" yanlış: cümle dipnotlarla s. 72'den 73'e geçer ve Nikarya'yı 31 Ekim'e bağlar | Üçüncü kaynak aranmadı; satırdaki not düzeltilmeli, 17 Kasım kalabilir |

## Girişi durdurmayan notlar

- m-017642: `ic_not_gun` hâlâ eski dönemi (1919-04-29→1921-06-01) ve haritanın 1 Haziran'da değiştiğini söylüyor; 5 Temmuz'un kaynağı (Çelebi) `kaynak:`ta yok.
- m-017455: metin 28 Mart diyor, `kaynak:` alanına Çelebi eklenmeli (şimdi yalnız iç notta). m-017454 ile aynı gün, aynı olay; mükerrer adayı olduğu beyanlı.
- m-017542: `ic_not_gun` "isg 1920-04-10'da bitiyor" diyor; artık 04-11.
- Adana'nın işgali için kronolojide madde bulunamadı; gün düzeltilirken eklenebilir.

Açılamayan: arastirmax.com'daki Kilis makalesi (403, zorlanmadı). TDV maddeleri kural gereği istenmedi.

## Ek: 471d8ef282..0a7a0ad6e0 (30.12.2026)

**Karar: GİRER.** YANLIŞ 0, BEYANSIZ 0.

- Adana `isg:` 1918-12-21 ve m-943420: Günay ch09 ve Bozkurt (2018) ile aynı; valinin 24 Aralık raporu da Günay metninden doğru aktarılmış. `girdi.yukle()` Adana için 1918-12-21 → 1922-01-05 veriyor. Eski günü taşıyan `yer_yama_cukurova_isg_0907.js` yüklenmiyor, sonucu etkilemiyor.
- Ç-ADANA-1918 ve Ç-ANTEP-1919 kapanışları okunan metinlere uygun; Ç-IKARYA-1912 satırındaki Özcan açıklaması düzeltilmiş.
- m-017455, m-017642 ve m-017542 için önceki notlar kapandı: iç notlar yeni günlerde, Çelebi `kaynak:` alanında.
- Açık kalan: Ç-KILIS-1921 (önerim 07.12.1921). `denetle` koşturulmadı; değişen iki veri dosyasında `node --check` temiz.
