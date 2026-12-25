# Yerleşim yama ÖNERİSİ: 7 doğrulanmış hata (EMRELİC, 23 Aralık 2026)

**Uygulanmadı.** `data/` değişmedi. Ağaç: `origin/main` (dal `yerlesim-yama-emrelic-1223`).
Girdi: `origin/yerlesim-orneklem-emrelic-1223` `denetim/YERLESIM-ORNEKLEM-1223-EMRELIC/devir-dogrulama.tsv`.
Kaynaklar o dosyadandır; bu turda web'e gidilmedi, kaynak yeniden okunmadı.

## Özet

| Kayıt | Öneri | Güven | Karar isteyen |
|---|---|---|---|
| Pavlodar (Koryakov) | `kur:1720`, cungar dönemi silinir, boşluk bayrakları kalkar | yüksek | yok |
| Seydişehir | `kur:1301`, 1301 öncesi üç dönem silinir | orta | "14. yy başı" hangi güne yazılır |
| Potonchán | `bit:1641`, dönemlere dokunulmaz | orta | "neredeyse boş" `bit` sayılır mı; Frontera |
| Alatna / Allakaket | `kur:1906`, dene dönemi silinir | orta | yok |
| Ribeira Grande | `kur:1462`, `__BOSLUK__` dönemi silinir | yüksek (olgu) | koşuda ada boyanırsa geri alınır |
| Túcume | `kur:1000`, `__BOSLUK__` 1000'den başlar | orta (tek başvuru kaynağı, "probably") | yok |
| Fort Atkinson | ad: `Fort Atkinson (Fort Calhoun)` | orta | parantezde hangi ad |

Hiçbir kayıtta abi merkez zinciri önerilmiyor: altı devir hatasının altısında da kaynak "yerleşim o
devirde yoktu" (ya da boşalmıştı) diyor; merdivenin ④ basamağı uygulanır (dönem kırpılır, toprak
komşu peteklere kalır).

### Kullanılan alanlar (ölçüldü)

- Var olmama `kur:` ve `bit:` ile yazılır (`arac/girdi.py` `BILINEN_ALANLAR`; `denetle.py` Değişmez 1 ve
  motor bu alanları okur). `__YOK__` yalnız `sehir_tarihce` verisinde geçer, `yerlesimler*.js` alanı değil.
- `kur:` öncesinde dönem bırakılamaz (Değişmez 5a); bu yüzden önceki dönemler kırpılıyor.
- Motor (`uret_petek.py` `devir_kumesi`): `MOTOR_KUR_DEVIR=1` iken `kur:` günü gelmemiş petek, sahibi
  yazılı olmasa da komşulara devredilir. `KOSU-YAYIN.md` satır 77 bu bayrağı Koşu 31 listesinde sayıyor;
  sıradaki koşunun ortamında açık olduğu ayrıca doğrulanmalı.
- `bit:` tarafında aynı devir yalnız o gün yazılı sahip varsa (ya da kuşatılmışlıkla) çalışır. Bu yüzden
  Potonchán'da dönemler korunuyor. Veride 709 `bit:`li kaydın 20'sinde `bit:` sonrasına uzanan dönem var.
- `data/yer_yama_*.js` içinde bu adların eski zincirleri duruyor. `index.html`, motor, `girdi.py` ve
  `paketle.py` bu dosyaları anmıyor; yine de elle yeniden uygulanırlarsa eski dönemler geri gelir.

## Kayıtlar

### 1. Pavlodar (Koryakov) — `data/yerlesimler_ek18.js`

Mevcut:
```js
kasitli_bosluk:true, bos:"devletsiz", neden:"1635 öncesi yukarı İrtiş bozkırı. 🔴 1720 TDV'ye basmıyor."
s: 1635-01-01 → 1720-01-01 cungar
   1720-01-01 → 1917-03-15 rusya
   1917-03-15 → 1917-11-07 rusya-gecici-hukumet
   1917-11-07 → 1991-12-16 sovyet-rusya
   1991-12-16 → 2000-12-31 kazakistan
```
Öneri: `cungar` satırı, `kasitli_bosluk`, `bos`, `neden` silinir; öteki satırlar ve `kaynak:` metinleri aynen kalır.
```js
kur:"1720-01-01", kesinlik:"yil",
kaynak:"KURULUŞ: Koryakov karakolu 1720 (gov.kz/memleket/entities/pavlodar-pvl?lang=ru ; e-history.kz/en/calendar/show/27682). 1635 kuruluş değil.",
```
Dayanak: iki resmî/kurumsal sayfa, "Karakol 1720'de kuruldu". Okunamayan: bigenc.ru (401).

Etki:
- Değişmez 1: yeni sahipsizlik yok; tersine bir kayıt düşüyor (sahipsiz ad 218 → 217, 1285-1620 borcu).
  Tavan (`BEKLENEN_SAHIPSIZ`) uygulamada indirilebilir.
- Değişmez 2: `s:` 1635-01-01 kırılması bu noktadan kalkar (23 nokta daha aynı günü paylaşıyor). Yeni gün
  yok. 1720-01-01 önce de vardı; kronoloji evreninde (`olaylar*`, `kronoloji_sinir*`) ±30 günde madde yok,
  değişmedi. `kronoloji_cok_rusya.js` satır 316'daki 1720 maddesi `odak_yer`de Pavlodar'ı anıyor ama o dosya
  Değişmez 2 evreninde değil.
- Ada bağlı: `kronoloji_cok_rusya.js` (`odak_yer`), `devletler.js` (Kimek maddesinin `odak_yer`i, 850:
  `kur:` öncesine odaklanır, gözle bakılmalı), `yer_kat.js` (1900 tanığı, etkilenmez), `bos_alanlar.js`
  (üretilmiş; `bos:` kalkınca `arac/uret_bosluk.py` yeniden üretmeli), `donemler_on.js`, `bolge_etiket.js`
  (ad değişmiyor). `js/app.js:4095` yalnız yorum.
- Koşu kontrolü: 1635-1720 arasında petek komşulara geçer; yakınlar Semipalatinsk 308 km,
  Karkaralinsk 337 km, Baraba 340 km.

### 2. Seydişehir — `data/yerlesimler.js`

Mevcut:
```js
s: -0024-01-01 → 0395-01-17 roma-imp        (beyanlı: bölge tanığı)
    0395-01-17 → 1071-01-01 bizans          (beyanlı yaklaşıklık)
    1071-01-01 → 1281-01-01 __BOSLUK__
    1281-01-01 → 1326-10-09 esrefogullari
    1326-10-09 → 1381-06-01 hamid
    1402-07-28 → 1415-03-01 karaman
    1920-04-23 → 1923-10-29 tbmm-turkiye
    1923-10-29 → 2000-12-31 turkiye-cumhuriyeti
d: 1381-06-01 → 1402-07-28 · 1415-03-01 → 1920-04-23
```
Öneri: ilk üç satır silinir; `esrefogullari` `f:"1301-01-01"`; kalanı aynen. `kd:` ilk `f` de `1301-01-01`.
```js
kur:"1301-01-01", kesinlik:"yuzyil",
kaynak:"KURULUŞ: kent 14. yüzyıl başında Seyyid Harun'la (M. E. Şen, SDÜ FEF Sosyal Bilimler Dergisi 55, 2022, dergipark.org.tr/tr/download/article-file/2333828, s.1; A. Değerli, isamveri.org/pdfdrg/D02907/2014_18/2014_18_DEGERLIA.pdf).",
ic_not:"Kaynak yıl vermiyor: 1301-01-01 '14. yy başı'nın ALT SINIRIDIR, kuruluş yılı değil. Bugünkü yerde öncesine götürecek delil yetersiz (Şen s.1); taş harap 'Vervelid'den (menkıbe). Yakın çevrede antik yerleşimler var; yokluk kesin değil.",
```
**Karar:** CLAUDE.md "yıl bilinmiyorsa yıl yazılmaz" der; motor ise `kur:` için gün ister. 1301 bir
konvansiyon seçimidir. Kuruluşu daha dar veren bir kaynak bulunursa o yazılmalı. Roma dönemindeki beyanlı
zincir bölge tanığıydı; Vervelid ayrı bir nokta olarak istenirse ayrı iş.

Etki:
- Değişmez 1: yeni sahipsizlik yok ("verili delik" 1014 → 1013).
- Değişmez 2: -0024-01-01, 0395-01-17, 1071-01-01 `s:` günleri bu noktadan kalkar (sırayla 15, 491, 40 nokta
  daha paylaşıyor; hiçbir madde kırılmasız kalmıyor). **Yeni** gün 1301-01-01: ±30 günde Seydişehir'i
  anlatan madde yok (tek madde Moskova/Kolomna). 2s "yıl temsilî" borç listesine Seydişehir adı eklenir
  (kalem sayısı 560, değişmedi). Kuruluş maddesi yazılacaksa gün kaynağı gerekir.
  1326-10-09, 1381-06-01, 1415-03-01 maddeleri ve kırılmaları aynen.
- Ada bağlı: `yer_id` yok; olayların `yer` metni, `yer_kron_anadolu.js`, `kronoloji_anadolu.js`,
  `olay_taraf.js` hep 1301 sonrası. `antlasma_haritalari.js`, `bolgeler.js`, `bolge_etiket.js` ad taşıyor
  (ad değişmiyor).

### 3. Potonchán (Santa María de la Victoria) — `data/yerlesimler_amerika.js`

Mevcut:
```js
s: 1281-01-01 → 1519-03-25 maya-sehir-devletleri
   1519-03-25 → 1535-04-17 ispanya
   1535-04-17 → 1821-09-27 yeni-ispanya
   1821-09-27 → 2000-12-31 meksika
```
Öneri: dönemler aynen; kayda eklenir:
```js
bit:"1641-01-01",
ic_not:"bit: 17. yy'ın ilk on yıllarından beri neredeyse boş (1619: 29 hane); 1641'de yetkiler Villahermosa'ya; sonra 'villa despoblada' (revistas.inah.gob.mx/index.php/antropologia/article/download/4987/5013/8048, s.7, s.10; historicas.unam.mx ...024_04_03_SantaMaria.pdf). 1641 idarî terk yılıdır, son sakinin gittiği gün değil. Koordinat bugünkü Frontera; o şehrin kuruluşu ölçülmedi.",
```
**Karar:** Frontera'nın kuruluşu kaynakla bulunursa nokta ya ayrı kayıtla ya `__YOK__` benzeri bir ara ile
sürmeli; bu turda ölçülmedi, uydurulmadı.

Etki:
- Değişmez 1 ve 2: ölçülen hiçbir küme değişmiyor (dönem değişmiyor). 1519-03-25 Centla maddesi (`yer_id`
  bu ad) yerinde.
- Ada bağlı: `olaylar_amerika_0920.js`, `olay_taraf.js`, `ekokuma_savas3.js` (metin), `bolge_etiket.js`;
  ad değişmiyor.
- Koşu kontrolü: 1641 sonrası petek komşulara devredilmeli; en yakın canlı noktalar 180 km ve ötesi
  (Acalán 182 km, San Cristóbal 201 km).

### 4. Alatna / Allakaket — `data/yerlesimler_kamerika.js`

Mevcut:
```js
kaynak:"bulunamadı", not:"dayanak: HNAI c.6 Subarctic (Smithsonian)"
s: 1281-01-01 → 1867-10-18 dene
   1867-10-18 → 2000-12-31 abd
```
Öneri:
```js
kur:"1906-01-01", kesinlik:"yil",
s:[{f:"1906-01-01", t:"2000-12-31", d:"abd"}],
kaynak:"KURULUŞ: kalıcı köy 1906-07, St. John's misyonu; Kobuk İnyupiatların yıl boyu oturması aynı dönem (Arctic 42/2, 1989, pubs.aina.ucalgary.ca/arctic/Arctic42-2-148.pdf; jukebox.uaf.edu/gatesportal7/community/allakaket-alatna).",
ic_not:"Öncesinde Koyukonlar bölgede hareketli, küçük kış kampları; 'eski Alatna' tarihsiz ticaret yeri. Bölge boş değildi, köy yoktu. 1906-07 aralığından ilk yıl alındı.",
```
Etki:
- Değişmez 1: yeni sahipsizlik yok.
- Değişmez 2: 1867-10-18 bu noktadan kalkar (madde var: "Alaska ABD'ye devredildi"; 35 nokta daha
  paylaşıyor). **Yeni** gün 1906-01-01: ±30 günde madde yok; ad 2s "yıl temsilî" borç kalemine eklenir
  (sayı değişmez). Köy kuruluşu için madde yazmak gerekirse 1906 (yalnız yıl).
- Ada bağlı: olay ve `yer_id` başvurusu yok; `bolge_etiket.js`, `donemler_on.js` ad taşıyor (değişmiyor).
- Koşu kontrolü: 1906 öncesi petek komşulara geçer (Nuchalawoya/dene 157 km, Kobuk/inuit 190 km);
  dene boyası daralıp inuit boyası büyüyebilir.

### 5. Ribeira Grande (Cidade Velha, Santiago) — `data/yerlesimler_ek_atlantik_adalar.js`

Mevcut:
```js
s: 1000-01-01 → 1462-01-01 __BOSLUK__
   1462-01-01 → 1975-07-05 portekiz
   1975-07-05 → 2000-12-31 yesilburun
```
Öneri: `__BOSLUK__` satırı silinir; kalanı aynen.
```js
kur:"1462-01-01", kesinlik:"yil",
ic_not:"Adalar Avrupalılar gelmeden ıssızdı, ilk yerleşim Ribeira Grande (Temporalidades 32, 2020, periodicos.ufmg.br, s.2-3); keşif 1460-1462. 1462 yılı bu metinden değil, dönemin kendi kaynağından (RIME-CNR; UNESCO Cidade Velha).",
```
Dönem kaynağındaki iki site bu turda okunamadı (rime.cnr.it 503, whc.unesco.org 403); yıl mevcut kayıttan.

Etki:
- Değişmez 1: yeni sahipsizlik yok ("verili delik" 1014 → 1013).
- Değişmez 2: 1000-01-01 işareti bu noktadan kalkar; yeni gün yok (1462 zaten var). Kırılmasız kalan madde yok.
- Ada bağlı: olay başvurusu yok; `bolge_etiket.js`, `donemler_on.js` (değişmiyor).
- **Risk (ölçülemedi):** `MOTOR_KUR_DEVIR=1` devri `kasitli_bosluk`a bakmıyor. Praia da `kur:1975`; en
  yakın canlı noktalar 660 km ötede (Gore, `kur:1444`, portekiz). Motor ada peteğini onlara verirse Santiago
  1444-1462 arasında Portekiz boyanır, yani ıssız ada sahipli görünür. Kabul şartı: koşuda 1450 kesitinde
  Santiago boyasız. Boyanırsa bu yama geri alınır (bugünkü `__BOSLUK__` boyasız gösteriyor).

### 6. Túcume — `data/yerlesimler_amerika.js`

Mevcut:
```js
s: 0500-01-01 → 1100-01-01 __BOSLUK__
   1100-01-01 → 1281-01-01 sican
   1281-01-01 → 1470-01-01 chimu-krallik
   1470 → 1532-11-16 inka · → 1542-11-20 ispanya · → 1824-12-09 ispanyol-peru · → 2000 peru-cumhuriyeti
```
Öneri: yalnız ilk satırın `f`si ve `kur:`.
```js
kur:"1000-01-01", kesinlik:"belirsiz",
// ilk dönem: f:"1000-01-01", t:"1100-01-01", d:"__BOSLUK__"
ic_not:"'Túcume probably began about 1000' (encyclopedia.com/humanities/encyclopedias-almanacs-transcripts-and-maps/tucume). Tek başvuru kaynağı, 'probably' kaydıyla; Heyerdahl vd. 1995 ve Narváez tezi okunmadı.",
```
`__BOSLUK__` 1000-1100 arasında kalır (sahip kaynakta yok); silinirse o aralık beyansız delik olur.

Etki:
- Değişmez 1: yeni sahipsizlik yok ("verili delik" 1014 → 1013).
- Değişmez 2: 0500-01-01 bu noktadan kalkar (81 nokta daha; o gün zaten madde yok). 1000-01-01 bu nokta için
  yeni gündür; atlasta 353 başka nokta aynı günü taşıyor, ölçülen açık kümeleri değişmedi.
- Ada bağlı: `kronoloji_sinir_dogu_500_1281.js` (`yer_id`, 1100), `devletler.js` (`odak_yer`: 1050, 1100,
  1375) hepsi 1000 sonrası; `yollar_guney_amerika.js` güzergâh noktası (ad değişmiyor; 1000 öncesi yol
  çiziliyorsa nokta adı etiketsiz kalabilir, bakılmadı).

### 7. Fort Atkinson (ad) — `data/yerlesimler_kamerika.js`

Mevcut: `ad:"Fort Atkinson (Council Bluffs)", kur:"1819-01-01", s: 1819-01-01 → 2000-12-31 abd`.

Öneri:
```js
ad:"Fort Atkinson (Fort Calhoun)",
ic_not:"Kale Fort Calhoun, Nebraska'da; Lewis ve Clark yere 'Council Bluff' (tekil) dedi. Çoğul 'Council Bluffs' Iowa'daki ayrı şehri çağrıştırır (nps.gov/places/fort-atkinson.htm).",
```
Ayrıca (ad hatasının dışında, isteğe bağlı): aynı satır kalenin 1819-1827 yaşadığını söylüyor, atlas 2000'e dek
gösteriyor; `bit:"1827-01-01"` eklenebilir (dönem aynen kalır). Simülasyona katılmadı.

Etki:
- Değişmez 1 ve 2: ölçülen hiçbir küme değişmiyor.
- Ada bağlı: `yer_id` yok, çeviri dosyalarında tam ad yok (metinlerdeki "Council Bluff" keşif güzergâhı
  adıdır, dokunulmaz). `devletler.js` 1825 maddesi `odak_yer:["Fort Atkinson"]` (bugün de tam ad değil;
  `odak_olc.py` ile sınanmalı) ve metninde "Council Bluffs yakınındaki" diyor (ayrı düzeltme). 1825 maddesi
  `bit:1827` öncesidir.
- **Ad değişikliği üretilmiş veriyi etkiler:** `donemler_on.js`, paketler ve petek çıktısı eski adı taşıyor;
  `bolge_etiket.js` `node arac/uret_bolge_etiket.js` ile yeniden üretilmeli. Koşuya kadar uyumsuzluğun
  ekranda ne yaptığı ölçülmedi; yama koşu öncesi partiye konmalı.

## Ölçüm yöntemi ve sınırları

- Betik: `girdi.yukle()` + `denetle.olaylari_yukle()`; yamalar bellekte uygulandı; `denetle.py`'nin
  `degismez1`, `degismez1_kapsam`, `degismez1b`, `degismez2` (`d/v` ve `s:`), `kapsam_disi`,
  `yil_temsili_ayir`, `kirilmasiz_madde`, `degismez5` işlevleri önce/sonra, her kayıt tek tek ve hepsi
  birlikte koşuldu. Sayılar bu ağacın fotoğrafıdır.
- Değişmeyenler (altı yama birlikte): `d/v` kırılma ve açıkları, resmî 2s açık listesi, kırılmasız madde,
  5a ihlali, 1b boşlukları.
- Birlikte etki: sahipsiz ad 218 → 217 · kapsam dışı 2060 → 2058 · verili delik 1014 → 1011 ·
  5b 125 → 124 · `kur:`suz 2726 → 2722.
- **Ölçülmedi:** `denetle.py` bütünü (talimat), Değişmez 3, 4, 7, 8, renk ve odak ölçümü, petek geometrisi
  (devredilen toprağın kime gittiği; yalnız koşuda görülür), yama sonrası arayüz.
- Yaklaşık mesafeler nokta-nokta kuş uçuşudur, petek komşuluğu değildir.

## Ek: adı "Beyan ..." olan `tur:"sehir"` noktaları (yalnız sayım)

Toplam **46**, hepsi `data/yerlesimler_gamerika.js`. "Beyan" adlı başka `tur` yok; hiçbiri `d:`/`v:` taşımıyor.

| Dosya | Sınıf | K (kuzey enlem) | G (güney enlem) | Toplam |
|---|---|---|---|---|
| yerlesimler_gamerika.js | halk künyesi, sonra modern cumhuriyet | 0 | 25 | 25 |
| yerlesimler_gamerika.js | yalnız halk künyesi (`kasitli_bosluk`, `bos:"kabile"`) | 8 | 10 | 18 |
| yerlesimler_gamerika.js | sahiplik zinciri yok (`kasitli_bosluk`, `bos:"kabile"`) | 3 | 0 | 3 |
| **Toplam** | | **11** | **35** | **46** |

Sahiplik zinciri olmayan üçü: `Beyan K7.5 B62.5`, `Beyan K7.5 B60.5`, `Beyan K4.5 B62.5` (sonuncuda
`kur:1745`, `bit:1867`).
