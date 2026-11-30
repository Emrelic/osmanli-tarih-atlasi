# Site yükleme ölçümü (30.11.2026 23:17, HAVVA)

Emre, 30.11.2026 (aynen): "sitenin tarayıcıya yüklenmesi konusunda en az miktarda veri ile yüklenmenin
ve hızlı sitenin açılmasının çarelerini uygulayalım". Bu dosya yalnız ölçümdür; uygulama yazma
makinesindeki oturumun işidir (site dosyalarına HAVVA dokunmadı).

## Ölçüm [ÖLÇÜLDÜ]

Yöntem: Claude uygulamasının tarayıcı bölmesi, `https://emrelic.github.io/osmanli-tarih-atlasi/`
(→ `https://kronoatlas.com/` yönlendirdi), açılış ekranı, 15 sn bekleme, `performance` kayıtları.
**Tek ölçüm; servis çalışanı etkindi ve bölme siteyi daha önce açmıştı (kısmen sıcak önbellek).**
Soğuk önbellek ve telefon ölçümü yapılmadı.

| Kalem | Değer |
|---|---|
| İlk boya (first paint = first contentful paint) | 7,87 sn |
| DOMContentLoaded | 7,24 sn |
| Son isteğin bitişi | 40,9 sn |
| İstek sayısı (15 sn içinde) | 250 |
| Sıkıştırılmış gövde toplamı | 17,7 MB |
| Açılmış (ayrıştırılan) toplam | 50,2 MB |
| `<script>` etiketi | 272 (267'si `src`li; `defer` 0; `async` 92) |
| `index.html` | 57 KB aktarım, 176 KB açık |

İlk 1,5 saniyede başlayan (HTML'in doğrudan istediği) istekler:

| Küme | İstek | Sıkıştırılmış | Açık |
|---|---|---|---|
| `data/paket_*.js` | 42 | 7,6 MB | 29,7 MB |
| öteki `data/*.js` | 107 | 3,1 MB | 13,1 MB |
| `js/*.js` | 24 | 0,6 MB | 1,7 MB |
| `css` | 3 | 0,08 MB | 0,25 MB |
| **Toplam (ilk boyadan önce)** | **176** | **≈ 11,4 MB** | **≈ 44,7 MB** |

Sonradan gelenler: 23 `data/*.js` (6,1 MB; en büyükleri `dolgu_once1281.js` 3,04 MB,
`petek_govde_parca.js` 2,30 MB), 4 görsel (0,6 MB), 41 harita karosu (ArcGIS).

En ağır ilk yük dosyaları (sıkıştırılmış / açık): `paket_05.js` 1,88 / 6,61 MB · `devlet_harita_ust.js`
1,57 / 5,92 MB · `paket_31.js` 0,91 / 3,40 MB · `paket_09.js` 0,88 / 3,65 MB · `paket_12.js` 0,59 / 1,97 MB ·
`paket_28.js` 0,46 / 2,37 MB · `js/app.js` 0,44 / 1,22 MB.

Hata: `data/olaylar_serhat.js?v=r96627738` **503** verdi (bu açılışta; nedeni ölçülmedi — aday: aynı
anda 170+ istek).

## Okuma

- İlk boyadan önce 176 istek ve ≈ 45 MB JavaScript indirilip çalıştırılıyor; açılış ekranı bunların
  hepsini bekliyor. Asıl yük veri miktarından çok **her şeyin açılıştan önce istenmesi**.
- 107 dosya paket dışında tek tek isteniyor (`paketle.py topla` bunun içindir).
- Yeni koşunun dolgusu 178,8 MB ham; bugünkü düzenle eklenirse bu tablo büyür. Dilimleme hazırlığı
  `origin/dolgu-yayin-1130` dalında (zaman dilimli parçalar).

## Çare adayları (uygulanmadı; etkisi ölçülmedi)

1. **Açılışta yalnız açılış gününün verisi:** kabuk + `app.js` + açılış tarihinin dilimi; gerisi tarih
   ve bölgeye göre istendikçe (bugün yalnız 23 dosya böyle).
2. **Kabuk önce boyansın:** `<script>`ler `defer` / dinamik yükleme; açılış ekranı veriyi beklemesin.
3. **İstek sayısı:** paket dışındaki 107 dosyayı paketlere al.
4. **Önbellek:** tek `?v=rNN` damgası her yayında bütün dosyaları geçersiz kılıyor [KOD okunmadı,
   TAHMİN]; dosya başına içerik özeti kullanılırsa değişmeyen paket tarayıcıda kalır.
5. **503 için yeniden deneme** ve eşzamanlı istek sayısına tavan.
6. **Ölçüm kapısı:** yayın denetimine "ilk boyadan önce istek sayısı ve bayt" tavanı (gerileme bloke).

## Bulunamayan / ölçülmeyen

Soğuk önbellek · telefon ve yavaş ağ · JavaScript ayrıştırma süresinin payı · `?v=` damgasının
önbellek davranışı · 503'ün nedeni · servis çalışanının neyi sakladığı.
