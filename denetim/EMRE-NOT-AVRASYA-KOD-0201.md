# Emre notları, Avrasya grubu: kod önerileri (2 Ocak 2027)

Ölçüm: yayındaki koşu 1231b'nin 2000-01-01 kesiti (A + dolgu) ile Natural Earth 10m. Hiçbir öneri koşturulup sınanmadı.

## K2 (acil olabilir): dolgu 13 sınır dosyasını okumuyor
- `arac/dolgu.py:2035` yalnız `src="data/d_sinirlar…"` etiketlerini arıyor: 48 dosya. Motor `paket_coz.index_esleyen` ile 61 dosya okuyor.
- Görülmeyenler: d_sinirlar.js, _afrika, _amerika, _arabistan, _asya, _avrupa_bati, _avrupa_orta, _gdasya, _icasya, _komsu, _okyanusya, _ortadogu, _uzakdogu.
- Koşu 1231b günlüğü: motor «60 hat dosyası · 2063 hat», dolgu «47 hat dosyası · 1567 hat».
- Aynı liste hatta dayama, KARA_YAKIN hat devri ve yürüyüşün hat denetiminde (`_yur_hatlar`) kullanılıyor.
- Öneri: `from paket_coz import index_esleyen` ve `dos = sorted({os.path.join(KOK, *m.split("/")) for m in index_esleyen(KOK, r"/d_sinirlar")})`; iki sayı eşit değilse dur.
- Süren koşu (kosu-0102) aynı kodu taşıyor. Dolgu koşunun sonunda ayrı süreçte çalıştığı için yama o adımdan önce girebilir; girip girmeyeceği koordinatörün kararı. Koşu klasörüne dokunulmadı.

## K1: üçlü köşede üçüncü devlet kesilmiyor (#755, #756, #757, #762, #763, #764)
- `arac/uret_petek.py:8561` `_sk_aktif_hatlar` yalnız devletin taraf olduğu hatları verir; `_sk_bolge` toprağı en yakın hatta ayırır. Köşenin ötesine taşan X parçasının en yakın hattı Y|Z olunca X onu kesmez, Y ve Z de almaz.
- Altı nottaki parçaların hepsinde en yakın hattın tarafı olmayan devlet boyalı.
- Öneri: X'in bir hattıyla ucu buluşan (≤ 5 km) Y|Z hattının bölgesinde kalan, X noktası taşımayan X parçası X'ten kesilsin ve düştüğü yakanın devletine eklensin. Kesen ve ekleyen `_sk_pay` gibi aynı işlevi çağırmalı, yoksa binme ya da delik doğar.
- Koruma: X'in o komşuyla hattı yoksa (Kırgızistan-Özbekistan, Hindistan-Çin) kural çalışmamalı; kendi toprağını kesebilir.
- Motor dosyası önbellek tuzudur: tam yeniden inşa ister.
- Ölçek: 2000'de 192 parça, 376.949 km²; üst sınırdır (tartışmalı sınırlar, nokta eksikleri dahil).

## K3: 200 km² altı boşluk hiç dolmuyor (#760)
- `arac/dolgu.py:137` `ESIK_KM2=200`; dayama ve KBK da aynı eşiği kullanıyor.
- 2000'de göl dışı 50-200 km² 574 boşluk, 53.603 km² (bir kısmı ada).
- Öneri: yalnız `_hatta_dayama` ve `_kapali_bosluk` için ayrı, küçük eşik (ör. 5 km²). Parça sayısı ve dosya boyu önce tek kesitte ölçülmeli.
