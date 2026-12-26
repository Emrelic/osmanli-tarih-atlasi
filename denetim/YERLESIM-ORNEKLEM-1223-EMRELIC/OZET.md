# Yerleşim yeri teyidi örneklemi (KALİTE kalem 4), EMRELİC, 23 Aralık 2026

Ağaç: origin/main 1ec8ef30e. data/ değiştirilmedi. Kayıt düzeyi: `sonuc.tsv`.

## Örneklem
- 6129 kayıttan `tur=bolge` dolgu noktaları ve "Beyan Gxx Bxx" halk-alanı noktaları (46 kayıt, `tur:"sehir"` yazılı
  ama yerleşim değil) çıkarıldı: çerçeve 5773. n=100, tohum 1223 (`ornekle.py`).
- Tabaka: 10 bölge (koordinat kutusu; sınır yerlerinde kaba) x 5 devir (atlasta ilk görünme). Bölge başına 10,
  devirler dengeli. Dağılım: `tabakalar.tsv`.
- Dengeli örneklem olduğu için oranlar atlasın **ağırlıksız** genel oranı değildir.

## Sonuç (devir asıl metinle yeniden doğrulandıktan sonra)
| Ölçüt | Hata oranı (hatalı / teyit edilebilen) | %95 güven aralığı (Wilson) | Teyit edilemedi |
|---|---|---|---|
| Koordinat (>10 km) | 0/94 = %0 | %0 - %3,9 | 6 |
| Ad | 1/99 = %1,0 | %0,2 - %5,5 | 1 |
| Devir | 6/46 = %13,0 | %6,1 - %25,7 | 54 |
| Kayıt (en az bir kusur) | 7/43 = %16,3 | %8,1 - %30,0 | 57 |

Kayıt düzeyi: 36 doğru, 7 hatalı, 57 teyit edilemedi. Aynı kayıtta birden çok kusur yok. Önceki (arama özetiyle)
sayılar: devir 10/49 = %20,4, kayıt 11/46 = %23,9.

**Yanlılık sınırı:** araştırma önce şüpheli görünen kayıtlara yöneltildi ve asıl metin denetimi yalnız "hatalı"
denenlere (10 devir + 1 ad) uygulandı. "Devir doğru" sayılan öteki 39 kayıt hâlâ arama özetine dayanıyor; onlarda
kaçan hata ya da yanlış "doğru" ölçülmedi (Patani artık 40. "doğru"). Bu yüzden %13 atlasın oranı değildir.
100 kayıt üzerinden asıl metinle doğrulanmış devir hatası 6'dır (alt sınır %6); üst sınır ölçülmedi.

## Devir asıl metin doğrulaması (`devir-dogrulama.tsv`)
- **Doğrulandı (6):** Pavlodar, Seydişehir, Potonchán, Allakaket, Ribeira Grande, Túcume. Yüksek güvenli 2
  (Pavlodar, Ribeira Grande), orta 4.
- **Yanlış alarm (1):** Patani (kayıt noktayı yöre temsili diye beyan ediyor; aynı yörede erken tarihî Yarang var).
- **Teyit edilemedi (3):** Huari (yönetim 11. yy ortasında sürüyor; tam terk okunamadı), Bocnûrd (Iranica 403),
  Lubango (koloni 1885, ama 1882'de Lubango sobası var).
- **Ad:** Fort Atkinson ad kusuru doğrulandı.
- Patani (JSEAS) ve Huari (Radiocarbon) makalelerinin yalnız özet sayfası açılabildi; Bocnûrd için hiçbir asıl metin okunamadı.

## Hatalı bulunanlar
| No | Yerleşim | Kusur | Atlas | Kaynak |
|---|---|---|---|---|
| 11 | Pavlodar | devir | 1635'ten | karakol 1720 |
| 29 | Seydişehir | devir | MÖ 24'ten | 14. yy başı |
| 41 | Fort Atkinson (Council Bluffs) | ad | Council Bluffs | Nebraska'daki Council Bluff (Fort Calhoun) |
| 76 | Potonchán | devir | 2000'e dek | 1641'e gelindiğinde neredeyse boş, sonra "despoblada" |
| 82 | Alatna / Allakaket | devir | 1281'den | köy 1906 |
| 85 | Ribeira Grande | devir | 1000'den | adalar ~1460'a dek ıssız |
| 93 | Túcume | devir | 500'den | ~1000 ("probably") |

## Şüpheli, hata SAYILMAYAN (yalnız zayıf kaynak ya da kesin olmayan ifade)
Huari, Bocnûrd, Lubango (yukarıda), Kobdo/Hovd (atlas 1281; kuruluş 1685-1762), Eridu (atlas MS 499'a dek; terk
~MÖ 600), Naranjo (1281'e dek; terk ~810-950), Papeete (1281'den; kasaba 1818), Qal'at Salih (1794'ten; kale 1866).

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
- "Hatalı" denen 11 kayıt için kaynağın sayfa/PDF metni arandı (okunabilenler devir-dogrulama.tsv'de); öteki devir
  hükümleri arama özetinden.
- Erişilemeyenler dolanılmadı: UNESCO, core.ac.uk, Iranica 403; bigenc 401; run.unl.pt bot koruması. Iranica'ya
  403'ten sonra ikinci bir adresle bir kez daha istek gitti (o da 403); kullanılmadı.
- Pleiades sayfaları otomatik çekilmedi (robots.txt yapay zekâ istemcisini dışlıyor); TDV için betik
  yazılmadı (kullanım şartı). Britannica arama aracına kapalı. `denetle` koşturulmadı.
