# `tur` yön örneklemi ve antlaşma kararları (23 Aralık 2026, KASA)

Yalnız ölçüm ve karar önerisi; `data/*.js` değiştirilmedi. `tur` yön kuralı değişmez: yön `devlet` alanına göredir.

## 1. "Kayıpta ters aday" listesi
Ölçüt (betikle, `olaylar*.js` + `kronoloji_sinir*.js`, `tur` = toprak-kazanc/kayip, 2239 madde): `yer_id` yerleşiminin
madde gününe ±31 gün içindeki sahip geçişi (`d:`/`v:` = osmanli, `s:` = `d`); `devlet` yeni sahipse "kazanan".

| `tur` | toplam | kazanan | kaybeden | ölçülemedi |
|---|---|---|---|---|
| toprak-kazanc | 1655 | 928 | 5 | 722 |
| toprak-kayip | 584 | **123** | 139 | 322 |

HINDISTAN-TEYIT'teki sayılar 121 / 127 / 336 idi (kazanç tarafında 844 / 806). O ölçümün betiği depoda yok, fark
açıklanamadı; aşağıdaki liste bu turun 123'üdür (tam liste: `HINDISTAN-TUR-ORNEKLEM-1223.tsv`).
123 adayın **23'ü `devlet: __BOSLUK__`** (devlet değil, yer tutucu; ölçüt bunları "kazanan" sayıyor).

## 2. Örneklem (20; `random.seed(1223)`, liste (kimlik, gün, yer_id) sıralı)
**GERÇEK-TERS 17 (%85) · KURAL-DOĞRU 3 (%15) · BELİRSİZ 0.** Hüküm maddenin kendi metnine dayanır (yön sorusu);
olayın tarihi ve kaynağının doğruluğu ayrıca sınanmadı.

| # | madde | gün | devlet | sınıf | gerekçe |
|---|---|---|---|---|---|
| 1 | m-018611 | 1954-11-01 | hindistan-cumhuriyeti | GERÇEK-TERS | metin ve etiket: Fransız yerleşimleri fiilen Hindistan'a geçti; devlet=Hindistan kazanıyor |
| 2 | m-014741 | 1814-05-30 | hollanda | GERÇEK-TERS | metin: Kuzey Brabant Fransa'dan çıkıp Hollanda'ya; devlet kazanıyor (gün yaklaşık, ayrı konu) |
| 3 | m-012795 | 1680-01-01 | qing-hanedani | GERÇEK-TERS | metin: Kinmen ve Xiamen Qing'e geçti; devlet kazanıyor |
| 4 | m-006969 | 1239-01-01 | mogol-imparatorlugu | GERÇEK-TERS | metin: bozkır Moğol hâkimiyetine girdi; devlet kazanıyor |
| 5 | m-009292 | 1415-01-01 | adal | GERÇEK-TERS | metin: Adel, Evfât'ın yerini aldı; devlet=Adel kazanıyor (TDV evfat 403, yeniden okunmadı; işgalcinin kim olduğu ayrı sorgu) |
| 6 | m-010572 | 1515-01-01 | habsburg-hollandasi | GERÇEK-TERS | metin: Frizya hakları Habsburg'a satıldı; devlet kazanıyor |
| 7 | m-007697 | 1283-10-03 | ingiltere | GERÇEK-TERS | metin: Gwynedd İngiltere'ye geçti; devlet kazanıyor |
| 8 | m-001745 | 0553-01-01 | __BOSLUK__ | KURAL-DOĞRU | devlet=__BOSLUK__ yer tutucu, devlet değil; olay eski sahibin (metindeki taraf) kaybı, tur doğru |
| 9 | m-017919 | 1934-03-21 | cin-cumhuriyeti | GERÇEK-TERS | metin: Kaşgar Çin Cumhuriyeti yönetimine döndü; devlet kazanıyor |
| 10 | m-004274 | 1019-01-01 | rashtrakuta-kannauj | GERÇEK-TERS | metin: Raştrakûta Chandra Kannauj'a hâkim oldu; devlet kazanıyor |
| 11 | m-014623 | 1810-07-09 | fransa-cumhuriyet | GERÇEK-TERS | metin: şehirler Fransız yönetimine girdi; devlet kazanıyor |
| 12 | m-012232 | 1625-06-05 | ispanya | GERÇEK-TERS | metin: Spinola Breda'yı aldı; devlet=İspanya kazanıyor (kaynak Vikipedi: kaynak kuralı ihlali adayı) |
| 13 | m-017934 | 1934-10-10 | cin-cumhuriyeti | GERÇEK-TERS | metin: Ruijin KMT denetimine geçti; devlet kazanıyor |
| 14 | m-003022 | 0843-08-10 | __BOSLUK__ | KURAL-DOĞRU | devlet=__BOSLUK__ yer tutucu, devlet değil; olay eski sahibin (metindeki taraf) kaybı, tur doğru |
| 15 | m-018592 | 1950-05-01 | cin-halk-cumhuriyeti | GERÇEK-TERS | metin: Hainan'ı HKO ele geçirdi; devlet=ÇHC kazanıyor (kaynak akademik değil, ayrı konu) |
| 16 | m-003356 | 0906-01-01 | khuc-tu-tri | GERÇEK-TERS | metin: Khúc özerkliği başladı; devlet=Khúc kazanıyor |
| 17 | m-014359 | 1799-01-01 | fransa-cumhuriyet | GERÇEK-TERS | metin: Fransız işgali; devlet=Fransa kazanıyor |
| 18 | m-007484 | 1270-01-01 | memluk | GERÇEK-TERS | metin: Mısyâf Memlûklere geçti; devlet kazanıyor |
| 19 | m-001688 | 0535-01-01 | __BOSLUK__ | KURAL-DOĞRU | devlet=__BOSLUK__ yer tutucu, devlet değil; olay eski sahibin (metindeki taraf) kaybı, tur doğru |
| 20 | m-001277 | 0308-08-04 | han-zhao | GERÇEK-TERS | metin: Han-Zhao Pingyang'ı vurdu, harita Jin'den Han-Zhao'ya; devlet için kayıp değil (fiilî yönetim 309, beyanlı) |

Tahmin (ölçüm değil): `__BOSLUK__` dışındaki 100 adayın örneklemdeki 17'sinin 17'si ters; büyük çoğunluğu gerçek
ters görünüyor. Toplu düzeltmeden önce liste tek tek geçilmeli (20'lik örneklem istisna payını ölçmeye yetmez).
`__BOSLUK__` 23'lüsü araçta ayrı sınıf olmalı.

## 3. Antlaşmalarda `toprak:true`
1860 (m-015717), 1894 (m-016480), 1922 (m-017684): **kalsın** (koordinatör kararı).

| madde | karar | dayanak |
|---|---|---|
| m-014796 Sugauli 1816-03-04 (İngiliz-Tibet) | **toprak:true yanlış adayı** | Devir Nepal'den İngilizlere (Kali'nin batısı); Tibet taraf değil, İngiliz-Tibet arasında el değiştirme yok. Aitchison c. II, Sugauli md. 3 ve 5 (HINDISTAN-TEYIT); A. Ranjan, ISAS (NUS) çalışma kâğıdı, 2019: Nepal Sikkim, Kumaon, Garhwal ve Batı Terai'yi yitirdi, Kali yeni sınır. Not: md. 5 devri eş madde m-014797'nin metninde geçmiyor (yalnız ovalar); bayrak kaldırılmadan önce Kumaon kırılmasını hangi maddenin kapattığı ölçülmeli |
| m-016418 Kalküta 1890-08-27 (Sikkim) | **toprak:true yanlış adayı** | Sözleşme metni md. 1-3 (tibetjustice.org; BFSP 82): su ayrımı sınırı, Sikkim himayesinin tanınması, sınıra saygı; devir maddesi yok. Tibet'in Lingtu işgali 1888'de askerî olarak sona ermişti (sözleşmeyle değil; bu turda akademik tam metinden teyit edilemedi) |
| m-017488 Ravalpindi 1919-08-08 | **toprak:true yanlış adayı** | Aitchison c. XIII (1933), md. 5: Afganistan eski Emir'in kabul ettiği hattı kabul eder; Hayber'in batısındaki işaretlenmemiş küçük kesimi İngiliz komisyonu çizecek (23 Ağustos - 2 Eylül 1919). Onay günü el değiştiren toprak yok. Fiilî hat değişikliği 1921 antlaşmasının Ek I'idir (Tor Kham sırtı, yaklaşık 700 yarda), yani m-017684 |

## Okunamayanlar
- 403, dolanılmadı: Miele, "The British Expedition to Sikkim of 1888" (flore.unifi.it); Qatar Digital Library
  Aitchison sayfası (aynı cildin archive.org taraması okundu). TDV ve Iranica denenmedi.
- Açılmadı: UK Treaty Series 1922 No. 19 (504), Modrzejewska, IBRU bülteni (404). JRAS 1888 seferi makalesinin yalnız özeti okundu.
