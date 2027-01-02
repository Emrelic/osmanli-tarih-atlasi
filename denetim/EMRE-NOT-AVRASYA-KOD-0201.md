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

## K4 · Hat tarafının boya kimliği sahnede yok (#786)

- Yer: `arac/uret_petek.py:8415` (`_sk_bk`) ve aynı işi yapan `:10940` (`_dg_bk`); atlama `:8798` (`_sk_karsi(L, did) in var`).
- Kusur: künye kimliği BOYALAR'da varsa `harita:` eşlemesine hiç bakılmıyor. `habsburg` BOYALAR'da var, ama yerleşimlerin 361 dönemi `avusturya`, yalnız 2 dönemi `habsburg`. Karşı taraf sahnede görünmediği için hat iki yanı da kesmiyor.
- Ölçüm (veri, 2.098 C-F hattı): `habsburg` taraflı 31 hat. Penceresinde o kimlikle hiç dönem bulunmayan öteki kimlikler: fransiz-bati-afrika 22, bulgaristan-prensligi 11, ingiliz-nijerya 8, ingiliz-kenya-kolonisi 7, bogdan 5, ingiliz-altin-kiyisi 4, ingiliz-siyera-leon 4, ingiliz-becuanaland 4, lombardiya-venedik 4, cezayir-fransiz 4; 12 kimlik daha 1-3 hatla. Osmanlı tâbileri (bogdan, eflak) bilinçli olabilir.
- Haritadaki etki (1231b, 1900): Avusturya Bavyera'da 6.073 km², Almanya Bohemya'da ≈648 km². Öteki hatların etkisi ölçülmedi.
- Öneri (sınanmadı): `_sk_bk(p)` ve `_dg_bk(p)` içinde, `p` BOYALAR'da olsa bile hiçbir yerleşim döneminde `d:` olarak geçmiyorsa ya da hattın penceresinde geçmiyorsa ve `harita:` eşi geçiyorsa eşi döndür. Veriyi değiştirmek (`habsburg` → `avusturya`) önerilmez: `avusturya` künye kimliği değil, kart ve denetim künyeyi arar.
- Motor tuzu değişir ⇒ tam inşa. Kabul ölçüsü: Avusturya ∩ bugünkü Almanya 1900'de 100 km² altı; `karsi_yok` sayacı düşmeli.

## K1 ve K2 · yeni vakalar

- K1: #785 Porrentruy, Almanya İsviçre'de 204 km².
- K2: #790 Ussuri ve Amur; `g3-sscb-cn-dogu-ussuri-rusya-qing` ve `g3-sscb-cn-dogu-argun-amur-rusya-qing` hatları `data/d_sinirlar_asya.js`te, dolgunun okumadığı dosyada.
