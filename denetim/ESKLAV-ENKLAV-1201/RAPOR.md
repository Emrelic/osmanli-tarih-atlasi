# Eksklav / enklav / boşluk taraması — RAPOR (1 Aralık 2026)

İstek (Emre): listedeki devletlerin haritalarında ana bütünden kopuk parçalar (eksklav/enklav), boşluklar ve
bunları ayıran koridorlar gerçekten var mıymış?

## ÖNCE DÜRÜST ÖZET

- **Ölçüm (makine) tamam ve sağlam:** hangi devletin hangi gövdesinde kopuk parça/delik var, ne kadar büyük,
  arası kara mı deniz mi, arayı o gün kim tutuyor — atlasın kendi verisinden ölçüldü.
- **Kaynakla doğrulama YETERSİZ:** 540 kuyruk kaydının hiçbiri akademik kaynakla (TDV/İSAM/DergiPark/monografi)
  tam okunarak doğrulanmadı. Dört alt ajan genel tarih bilgisiyle ön hüküm yazdı. Bu yüzden tabloda etiketler
  `ön-gerçek`, `ön-kismen`, `ön-atlas hatasi` diye "ön" önekli; `GERÇEK`/`ATLAS HATASI` (kesin) etiketi
  **henüz hiçbir kayda verilmedi.** `KISMEN` (28) = Sibirya/Fort Ross/Bahreyn için yalnız arama özeti okundu.
- Bu yüzden "ön-atlas hatası" listesi **düzeltme emri değildir**; veri dosyalarına hiçbir şey UYGULANMADI.

## Yöntem (tekrar edilebilir, hepsi `arac/esklav_*.py`)

1. `esklav_tara.py` — devlet dönem gövdesini (petek poligonları) ~500 m tamponla birleştirir, bağlı parçaları sayar,
   iç delikleri bulur; parça↔ana gövde hattını `veri-kaynak/motor_kara.geojson` ile kara/deniz örnekler.
   Kapsam: `devletler_harita.js` 11.173 dönem gövdesi + Osmanlı 737 dönem (`donemler.js` `o`).
2. `esklav_ozet.py` + `esklav_sinif.py` — aynı yere ait kayıtları olgu kümesine toplar (2° içi), 20 km'den dar
   su geçitlerini (Boğaz) atar, alanı <100 km² olanı "leke" sayar.
3. `esklav_sahip.py` — parçayı ana gövdeden ayıran hattın / deliğin o günkü sahibini bulur (tüm devlet gövdeleri).
4. `esklav_hukum.py` — makine ön hükmü: DENIZ-AYRIK, KARA-AYIRAN (başka devlet ayırıyor), KARA-BOSLUK (arası
   karada ve sahipsiz — şüpheli), DELIK-ENKLAV (içinde başka devlet), DELIK-GOL (sahipsiz ve kara maskesinde yok),
   DELIK-BOSLUK (sahipsiz ve karada — şüpheli).
5. `esklav_bol.py` → 4 grup kuyruk (540 kayıt: şüphelilerin hepsi + devlet başına en büyük 4 deniz/ayıran) →
   `esklav_tablo.py` → `TABLO.md`, `sayim.md`.

## Sayılar (tüm devletler, kümeler)

6.217 olgu kümesi: 1.490 deniz-eksklav, 1.461 kara-eksklav, 2.235 leke (<100 km², tek-iki petek), 1.031 delik.
Sahip sorgusu sonrası (leke hariç): DENIZ-AYRIK 1.432 · KARA-AYIRAN 599 · KARA-BOSLUK 855 ·
DELIK-GOL 749 · DELIK-ENKLAV 139 · DELIK-BOSLUK 114.

**Boşluklarla ilgili cevap:** iç deliklerin çoğu (749/1.002) sahipsiz ve kara maskesinde olmayan yerler = göl/iç
deniz (ör. İran 45,4°D 37,7°K = Urmiye Gölü, Sevan, Nil deltası gölleri) ve doğaldır. Asıl şüpheli olanlar kara
üstündeki 114 delik ve **855 "kara-boşluk" (iki parça arası karada ve sahipsiz)**: bunlar ya gerçek bir koridorun
atlasta eksik olması ya da eksik yerleşim/petek emilimidir. "Koridor gerçekten ayırıyor mu" sorusunun makine
cevabı: 599 kopuk parçada koridoru gerçekten başka bir devlet dolduruyor (KARA-AYIRAN); 855'inde koridor
boş — o 855'in kaynakla bakılması şart.

## Devlet bazında sonuç (kuyruk, 540 kayıt)

Bkz. `sayim.md`. Toplam: ön-gerçek 136 · ön-kısmen 145 · ön-atlas hatası 115 · kısmen (kaynaklı özet) 28 ·
doğrulanamadı 116 · **kesin gerçek 0 · kesin atlas hatası 0.**
Kuyruğa girmeyen kümeler (ör. büyük devletlerin yüzlerce denizaşırı parçası): **denenmedi**, borç.

## Post-it #203 / #204 (1453-05-29)

- **#204 (Taşoz ve Amasra, neden renkleri farklı):** Atlas verisinde Taşoz `ceneviz` kaydıyla 1281→1455,
  Amasra "Cenova Cumhuriyeti" 1281→1459-06-20 yazıyor. Yerel üretilmiş dosyada Taşoz gövdesi ceneviz
  (1380–1455) içinde duruyor, yayındaki haritada ise Taşoz bölgesi boyasız göründü → yayındaki (eski) dolgu ile
  yerel veri uyuşmuyor; boyasızlık dolgu/yayın sürümü kaynaklı olabilir (doğrulanmadı). Tarihsel: Taşoz'u
  1455'e kadar Cenova Cumhuriyeti değil Cenovalı Gattilusi ailesi (Bizans'a bağlı) elinde tutuyordu (arama özeti;
  tam kaynak Wright, *The Gattilusio Lordships*, Brill 2014 — OKUNMADI). Amasra'nın Osmanlı'ya geçişi kaynaklarda
  1458/59 (İnalcık, H 863) ile 1460 sonbaharı (Babinger) arasında değişiyor; atlasın 1459-06-20 günü kesin
  doğrulanamadı. Hüküm: ikisi de KISMEN/ön.
- **#203 (Saraybosna çevresi "esklav"):** Atlas Visoko'yu Osmanlı 1448→; Osmanlı Bosna parçası (4.791 km²,
  ana gövdeye ~755 km) 1448–1458. TDV `Îsâ Bey` maddesi bulundu ama tam metni okunamadı; kaynaklar Vrhbosna'nın
  Osmanlı eline geçişini 1429/1451 diye farklı veriyor, Isa Bey'in sancakbeyliği 1463–70. 1453 için hüküm:
  DOĞRULANAMADI (aday atlas hatası: tek Visoko noktasından büyütülmüş petek emilimi).

## Düzeltme adayları (UYGULANMADI — Emre'ye gösterilecek)

Kaynakla desteklenen tek somut aday: **Fort Ross (Rus-Amerika, G3-030):** 1812 kuruluş, 1841'de Sutter'a satıldı
(arama özeti Britannica/NPS; tam kaynak okunmadı); atlas parçayı 1867'ye uzatıyor → 1841–1867 fazla. Dosya/satır
henüz bulunmadı (BORÇ). Ön hüküm gruplarının tam listesi `TABLO.md` "ön-atlas hatasi" satırlarında (115).

## BORÇ

**Bulunamadı:** TDV Bahreyn maddesi (arama sonucu çıkmadı); Yemen için TDV maddesi (G1-063); Nerçinsk 1689 için
akademik kaynak.
**Okunamadı / yalnız özet okundu:** TDV `Îsâ Bey` tam metni; Britannica/NPS (Fort Ross); Britannica Yakutsk;
DergiPark 2627458 ve 112793 (Bahreyn) yalnız özet; Eyice (Amasra, DergiPark 2163936/3102478) özet.
**Denenmedi (kaynak turu yapılmadı):** TDV/İSAM/TTK/DergiPark/YÖK taraması 540 kaydın tamamında; kuyruk dışı
~5.700 küme; Osmanlı tâbi gövdeleri (`v`) ve dolgu katmanı sorgusu; leke kümeleri (2.235); çok-tarihli
(zaman içinde değişen) hat sahipliği — her küme tek günde (`gun`) sorgulandı.
**Karar bekleyen (Emre):** kaynak turunun nasıl yapılacağı (aşağıdaki öneri); GitHub'a gönderme; düzeltme uygulaması.

## İstediğim / önerim

1. Kaynak turunu daralt: önce 114 kara-DELIK-BOSLUK + Emre'nin listesindeki devletlerin KARA-BOSLUK (≈190)
   kayıtları, küme başına kaynaklı (TDV → akademik) bakış; denizaşırı kolonileri toplu sınıf olarak kabul et.
2. Bu taramanın `esklav_*.py` betikleri mevcut motorla çalışır; yeni dolgu yayınlanınca aynı tarama tekrar
   koşturulup farklar ölçülmeli.
3. Onayınla: düzeltme önerilerini dosya/satır ile hazırlarım; GitHub'a göndermeden önce sorarım.
