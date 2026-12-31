# GEZI-METIN-ORTAASYA-3112 — eleme ve örneklem (LAB, 31.12.2026)

Genel koordinatör (MACAIR 27 ARALIK-B) isteği: `cift`i aynı / farklı devlet diye ayır; `yer-tutucu-gun`de
yalnız yıl veren maddeyi hata sayma; `celiski`den rastgele 10'u veride sına. Veri değişmedi.

## Yöntem (betik, `eleme` sütununda gerekçe)
- **cift:** bulgunun maddesi için bütün künyelerin 1281 sonrası 22 778 maddesinde (aynı yıl ±1) en benzer
  ikinci madde arandı (aksansız 5 harf kök Jaccard; aynı günde ≥2 ortak kök +0,2; eşik 0,12).
  Eş, bulgunun devletlerinden biriyle aynı devletin listesindeyse `cift-ayni-devlet`, değilse `cift-farkli-devlet`
  (çoğu zaman hata değildir), eş bulunmadıysa `cift-eslesmedi`.
- **yer-tutucu-gun:** başlık/detayda gün+ay ya da ay+yıl, ic_not/kaynakta maddenin yılıyla gün+ay ya da ay+yıl
  (ya da gg.aa.yyyy) varsa `yer-tutucu-gun-ay-var` (gerçek hata adayı); yoksa `yalniz-yil-hata-degil`.
  "1 Ocak" ve yıl/gün almayan çıplak ay adları sayılmadı ("Kasım Han", "aralıklarla" yanlış eşleşmesi giderildi).

## Sonuç (634 tekil bulgu)
| sınıf | kesin | ? |
|---|---|---|
| cift-ayni-devlet | 135 | 14 |
| cift-farkli-devlet | 28 | 12 |
| cift-eslesmedi | 13 | 6 |
| yer-tutucu-gun-ay-var | 13 | 2 |
| yalniz-yil-hata-degil | 264 | 5 |
| celiski | 56 | 52 |
| ic-not-gorunur | 25 | 6 |
| anakronik-ad | 0 | 3 |

## `celiski` örneklemi: 10 madde (kesinlerden rastgele, tohum 3112), veride sınandı → 7 DOĞRU · 3 YANLIŞ
| # | madde | hüküm | gerekçe (veri satırından) |
|---|---|---|---|
| 1 | 1665-10-01 Doroşenko hatman (kronoloji_cok_ukrayna.js:38) | DOĞRU | b "hatmanı oldu" Ekim 1665; d "önce vekil, Ocak 1666'da hatman" |
| 2 | 1765-04-16 Lahor paylaşıldı (kronoloji_sinir_nokta3.js:37) | DOĞRU | b "(yalnız yılı biliniyor)", `kesinlik:"yil"`, ama t ve `gun` 16 Nisan |
| 3 | 1512 Şeyh Avliyar (devletler.js:2763) | DOĞRU | Avliyar 1512-1517, ardılı Şah Ali 1516-1519 (aynı kaynak) |
| 4 | 1598-01-02 Tevekkel yenildi (kronoloji_orta_asya.js:652) | DOĞRU | II. Abdullah "(1557-1599)" iken komşu madde 1598'de ölümünü anlatır |
| 5 | 1516 Şah Ali (devletler.js:2764) | DOĞRU | #3'ün öbür ucu (aynı çakışma, iki satır) |
| 6 | 1873-06-10 Hazar Türkmenleri (devletler.js:5513) | YANLIŞ | "gün kaynaksız" denmiş; `ic_not_t` TDV + Schuyler ile Jülyen→Gregoryen günü veriyor |
| 7 | 1867 Yâkub Beg Kuça (kronoloji_sinir_zincir_1281sonra_1024.js:21) | YANLIŞ | detay başlıktaki sonu anmıyor ama çelişmiyor (eksiklik, çelişki değil) |
| 8 | 1467 Kazan hücumu (devletler.js:2784) | DOĞRU | b "Ekim 1467", t 01-01; kronoloji_orta_asya.js:147 aynı olay 1467-10-01 |
| 9 | 1363 Mavi Sular (kronoloji_sinir_lehistan_ukrayna_1028.js:8) | DOĞRU | aynı savaş başka iki maddede 1362 |
| 10 | 1873-06-10 Hîve'nin alınışı (kronoloji_orta_asya.js:1287) | YANLIŞ | 10 Haziran alınış, 24 Ağustos himaye antlaşması; iki ayrı olay |

Ders: `celiski` kesinlerinde ~%30 yanlış; bulgu madde başına doğrulanmadan düzeltmeye gitmez. `?` olanlar sınanmadı.
