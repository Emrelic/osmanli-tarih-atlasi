# Yerleşim yeri teyidi örneklemi (KALİTE kalem 4), EMRELİC, 23 Aralık 2026

Ağaç: origin/main 1ec8ef30e. data/ değiştirilmedi. Kayıt düzeyi: `sonuc.tsv`.

## Örneklem
- 6129 kayıttan `tur=bolge` dolgu noktaları ve "Beyan Gxx Bxx" halk-alanı noktaları (46 kayıt, `tur:"sehir"` yazılı
  ama yerleşim değil) çıkarıldı: çerçeve 5773. n=100, tohum 1223 (`ornekle.py`).
- Tabaka: 10 bölge (koordinat kutusu; sınır yerlerinde kaba) x 5 devir (atlasta ilk görünme). Bölge başına 10,
  devirler dengeli. Dağılım: `tabakalar.tsv`.
- Dengeli örneklem olduğu için oranlar atlasın **ağırlıksız** genel oranı değildir.

## Sonuç
| Ölçüt | Hata oranı (hatalı / teyit edilebilen) | %95 güven aralığı (Wilson) | Teyit edilemedi |
|---|---|---|---|
| Koordinat (>10 km) | 0/94 = %0 | %0 - %3,9 | 6 |
| Ad | 1/99 = %1,0 | %0,2 - %5,5 | 1 |
| Devir | 10/49 = %20,4 | %11,5 - %33,6 | 51 |
| Kayıt (en az bir kusur) | 11/46 = %23,9 | %13,9 - %37,9 | 54 |

Kayıt düzeyi: 35 doğru, 11 hatalı, 54 teyit edilemedi. Aynı kayıtta birden çok kusur yok.

**Kayıt ve devir oranı yanlı olabilir:** araştırma önce şüpheli görünen kayıtlara yöneltildi; teyit edilemeyen 51
devir kaydı büyük ölçüde hiç aranmamış ya da yalnız Vikipedi/gezi sitesi bulunanlardır. 100 kayıt üzerinden
devir hatasının alt sınırı %10'dur; üst sınır ölçülmedi. 10 devir hatasının yalnız 2'si yüksek güvenli
(Pavlodar, Ribeira Grande), 8'i orta güvenlidir.

## Hatalı bulunanlar
| No | Yerleşim | Kusur | Atlas | Kaynak |
|---|---|---|---|---|
| 7 | Huari (Wari) | devir | 1281'e dek | ~900-1000'de terk |
| 11 | Pavlodar | devir | 1635'ten | karakol 1720 |
| 17 | Patani | devir | 500'den | liman şehri ~1350-1450 sonrası |
| 29 | Seydişehir | devir | MÖ 24'ten | kuruluş 14. yy başı (Seyyid Harun) |
| 41 | Fort Atkinson (Council Bluffs) | ad | Council Bluffs | Nebraska'daki Council Bluff (Fort Calhoun) |
| 47 | Bocnûrd | devir | 1281'den | Safevî öncesi kasaba görünmüyor |
| 76 | Potonchán | devir | 2000'e dek | 1641-1677'de boşaldı (aynı yerde bugün Frontera) |
| 82 | Alatna / Allakaket | devir | 1281'den | köy 1906 |
| 85 | Ribeira Grande | devir | 1000'den | 1462, ada ıssızdı |
| 93 | Túcume | devir | 500'den | ~1000 |
| 94 | Lubango | devir | 1700'den | 1885 |

## Şüpheli, hata SAYILMAYAN (yalnız zayıf kaynak ya da kesin olmayan ifade)
Kobdo/Hovd (atlas 1281; kuruluş 1685-1762), Eridu (atlas MS 499'a dek; terk ~MÖ 600), Naranjo (1281'e dek; terk
~810-950), Papeete (1281'den; kasaba 1818), Qal'at Salih (1794'ten; kale 1866).

## Yapısal gözlemler
- Kaydın `kur:` alanı yoksa nokta 1281 tabanından (ya da ufuktan) beri var görünüyor; devir hatalarının çoğu bu
  kalıpta ya da `bit:1281` yer tutucusunda.
- `bit:"1281-01-01"` bazı hâlâ yaşayan yerlerde (Handan, Bojano) ve 1281'den sonra da süren Nan Madol'da noktayı
  gizliyor. Devir hatası sayılmadı (atlasın gösterdiği devirde yer vardı).
- 46 "Beyan ..." noktası `tur:"sehir"` yazılı.

## Yöntem ve sınırlar
- "Gösterilen devir": `kur` (yoksa ilk sahiplik dönemi) - `bit` (yoksa 2000). Kuruluş farkı <=25 yıl hata değil.
  Yalnız "ilk yazılı anılış daha geç" hata değil, teyit edilemedi.
- Koordinat: geonames.org/search.html (`geonames_sorgu.py`); Kisurra için Pleiades değeri (arama özeti). Uyum:
  93 ad eşleşen adayda medyan 0,4 km, 3'ü >5 km. **Bağımsızlık tam değil:** örneklemdeki 20 kaydın notunda
  GeoNames, 9'unda Wikidata anılıyor. Jinan sınırda (şehir noktası 11,1 km, tarihî ilçe <5 km; doğru sayıldı).
- Ad: GeoNames ad/altad eşleşmesi; bu, adın o devirde kullanıldığını kanıtlamaz (tarihî ad ayrıca araştırılmadı).
- Devir kaynakları web araması özetlerinden okundu; sayfaların kendisi açılmadı. Bir kısmı kurum/gezi dışı
  ikincil sayfadır. Veri düzeltmesinden önce her biri kaynağından okunmalı.
- Pleiades sayfaları otomatik çekilmedi (robots.txt yapay zekâ istemcisini dışlıyor); TDV için betik
  yazılmadı (kullanım şartı). Britannica arama aracına kapalı. `denetle` koşturulmadı.
