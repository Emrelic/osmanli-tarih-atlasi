# SİTE ELEŞTİRİSİ — beş şapka ve tek yol haritası (LAB, 8-9 Aralık 2026)

Emre'nin isteği şöyleydi: site tasarımcı, akademisyen, bilgisayar mühendisi, site tasarımcısı ve
tarihçi gözüyle ciddi bir eleştiri ve denetimden geçsin; bütün işlevler, menüler ve ayarlar denensin;
"bir numaralı bir iş çıkarabilmek için" yol gösterilsin. Bu rapor yalnız bulguları yazar. Site kodu
değişmedi.

- **Dal:** `lab-site-elestiri-1208`, `main`e gitmez.
- **Denetlenen yer:** yayındaki site, `emrelic.github.io/osmanli-tarih-atlasi/` → `kronoatlas.com`.
- **Ayrıntı dosyaları** (`denetim/SITE-ELESTIRI-1208/` altında):
  - `tikla_ozet.md`: düğme envanteri ve tıklama sonuçları.
  - `sapka_tasarimci_ux.md`: tasarımcı ve site tasarımcısı şapkaları.
  - `sapka_tarihci_akademisyen.md`: tarihçi ve akademisyen şapkaları.
  - `ekran/`: 17 ekran görüntüsü.
- **Önceki ölçümler** (yeniden ölçülmedi):
  - `origin/lab-site-denetim-1208` → `denetim/SITE-DENETIM-1208.md`: yük, konsol, kaynak sayıları.
  - `origin/lab-roma-denetim-1208` → kaynak doğrulamaları.

## Tek cümlelik hüküm
Sitenin çekirdeği güçlü: gün hassasiyetli kronoloji, harita ve hükümdarın birlikte akması, dürüst
"gün bilinmiyor" etiketleri, karşı-anlatı ve tartışma kartları. Onu "bir numara" olmaktan alıkoyan
dört şey var:
- ziyaretçiye 20 MiB'lık ilk yük ve iki pencereyle kapanan ilk 10 saniye;
- geliştirici diliyle dolu, dağınık ayarlar;
- kaynak beyanının ("Metinler kaynaklıdır") gerçekle uyuşmaması;
- kalıcı atıf ve kalite güvencesi altyapısının yokluğu.

## 1 · Envanter: her düğme, menü ve ayar denendi
Komut: `node arac/site_tikla.mjs` ve ardından `py arac/site_tikla_ozet.py`. Betik headless Chrome'u
CDP ile sürer, kurulum istemez.

**Yöntem:**
- Tıklamalar gerçek fare olayıyla yapıldı.
- Her profil temiz depolamayla başladı.
- "Butonlar" menüsü açık tutuldu.
- Açılan her pencerenin içi bir kat derinlikte denendi.
- Sayfayı yenileyen ayar görülünce betik kaldığı yerden sürdü.
- Tekrarlanan öğe aileleri (kronoloji satırı, harita işareti) 2 örnekle sınandı.

| | Masaüstü 1440×900 | Telefon 390×844 |
|---|---|---|
| Envanter (DOM'daki etkileşimli öğe) | 5.386 | 5.264 |
| ÇALIŞIYOR (tıklamadan sonra durum değişti) | 51 | 24 |
| ETKİSİZ (1,5 sn içinde gözlenen değişim yok) | 23 | 13 |
| HATA | 1 | 1 |
| Sayfayı yeniledi | 1 | 1 |
| Yan etkili, denenmedi (giriş, forum, görünüm seçimi) | 9 | 6 |
| 24 px'ten küçük görünür hedef | 52 | 18 |

**Okuma notları:**
- Uçuş ayarlarındaki 11 ETKİSİZ kaydırıcı ve seçim, ancak bir sonraki uçuşta etkili olur. Bunlar
  "bozuk" değil, "anında geri bildirim vermiyor" demektir. Bu da bir UX bulgusu: kullanıcı ayarı
  değiştirince hiçbir şey olmuyor.
- **Elle bakılmalı:**
  - `#btn-atif` ("Altlık, veri ve lisans atfı — göster/gizle") iki profilde de etkisiz. Kodda
    `aria-expanded` değişmeli (`js/app.js:2659`), ama değişmedi. Bozuk olabilir.
  - Telefonda `#btn-oynat` ve `#btn-ileri` bir koşuda etkisiz, öncekinde çalışıyordu. Kararsız.
  - "Hukukî: yalnız barış antlaşması…" onay kutusu etkisiz.
- **HATA:** `#btn-tamekran` "not granted" verdi. Bunun sebebi headless Chrome'un tam ekran izni
  vermemesi; gerçek tarayıcıda sınanmalı.
- **Sayfayı yenileyenler:** `#dunya-ac` ve `#dunya-esik` sayfayı yeniden yüklüyor
  (`js/app.js:15679`). 20 MiB'lık bir sitede bir ayar için sayfayı yenilemek pahalıdır.

## 2 · Bilgisayar mühendisi
| # | Bulgu | Kanıt | Etki | Maliyet |
|---|---|---|---|---|
| M1 | **İlk yük ~20 MiB, ~450 istek, telefonda da.** Veri paketleri gzip'le 10,2 MiB; en büyükleri `paket_05` 1,6 MiB ve `devlet_harita_ust` 1,5 MiB. load olayı 6-14 sn (hızlı hatta) | SITE-DENETIM-1208 §5 | **yüksek** | orta-büyük |
| M2 | **Önbellek çalkantısı:** `main`e son 30 günde 2.991 commit girdi; her push yayındır. Paketler veriyle yeniden damgalanır, dönen ziyaretçi muhtemelen büyük kısmı yeniden indirir. Ölçülmedi; tahmin | `git log`, `?v=` damgaları | yüksek | orta (yayını günlük toplamak, paketleri içerik adresli yapmak) |
| M3 | **Güvenlik:** CDN betikleri (unpkg MapLibre, jsdelivr polygon-clipping) `integrity` (SRI) olmadan yükleniyor. CSP yok. Geliştirici kipi GitHub jetonunu `localStorage`'da tutuyor (`js/gelistirici.js:1541`). CDN ele geçirilirse jeton çalınabilir | `index.html`, `gelistirici.js` | **yüksek** (sahibin depo yazma yetkisi) | **küçük** |
| M4 | Her açılışta 9-10 `console.error(Error)` (osmanli/vassal/himaye kaynakları; 30 Kasım'dan beri) | SITE-DENETIM-1208 §3 | orta | küçük-orta |
| M5 | **Monolit:** `js/app.js` 21.489 satır; 85 `innerHTML` ataması; 36 `console.log`. Derleme ya da küçültme yok | yazilim.json | orta | büyük (kademeli modüllere ayırma) |
| M6 | **Otomatik test yok:** 312 tek seferlik `SINAV` betiği `denetim/`de duruyor, ama yayın öncesi koşan bir arayüz duman testi yok. Bu raporun `site_tikla.mjs`'i duman testine dönüştürülebilir (her yayından sonra "ÇALIŞIYOR sayısı düştü mü") | `denetim/` | yüksek | **küçük** |
| M7 | Sayfayı yenileyen ayarlar (`dunya-ac`, `dunya-esik`, `gorunum-sec`). Yenileme ziyaretçiye 20 MiB'ı yeniden işletiyor | `app.js:15679` | orta | orta |
| M8 | `polygon-clipping` `document.write` ile yükleniyor; Chrome parser-blocking uyarısı veriyor. 21.507 statik HTML sayfası var; SEO için iyi, ama bakım yükü büyük | SITE-DENETIM-1208 | düşük-orta | küçük |
| M9 | Belge çelişkisi: CLAUDE.md MapLibre 4.7.1 diyor, site 5.24.0 yüklüyor | index.html | düşük | küçük |

## 3 · Tasarımcı ve site tasarımcısı (özet; ayrıntı `sapka_tasarimci_ux.md`, 24 bulgu)
- **İlk 10 saniye:** harita görünmeden iki pencere açılıyor: "Yapım aşamasındadır" ve 24 adımlık
  tanıtım turu. Telefonda ikisi üst üste biniyor (`ekran/telefon-00`). Turda "Geç" düğmesi
  "İleri"den baskın.
- **"Butonlar" menüsü** araçla ayarı karıştırıyor. Dizin, Yüzyıllar ve Kaynakça hamburger arkasında
  saklı. Uçuş ayarları kamera parametresi dilinde ("ZİPLASIN mı", px/km kaydırıcıları) ve
  "varsayılana dön" düğmesi yok.
- **Adlandırma tutarsız:** Kaynakça / Kaynaklar / Kaynakça indeksi; Forum / Kahvehane. 4 ayrı arama kutusu var.
- **Görsel:**
  - Dizinde ad ile tarih sütunu üst üste biniyor (`ekran/masaustu-04`, `telefon-02`).
  - Haritada etiketler çakışıyor.
  - Osmanlı kırmızısı ile lejanttaki 3 kırmızı ton renk körlüğünde riskli (göz kararı).
  - CSS'te 299 `font-size` bildirimi var (11-13 px kalabalığı). Web fontu yok.
- **Olumlu:** turun metni vaadi doğru anlatıyor; devlet seçicide ODAK/EK ayrımı iyi; 14 dil kendi yazı
  sistemiyle sunuluyor; "gün bilinmiyor" gibi dürüst etiketler güven veriyor.

## 4 · Tarihçi ve akademisyen (özet; ayrıntı `sapka_tarihci_akademisyen.md`, 22 bulgu)
- **Tarihçi:**
  - **Sitenin kendisiyle çelişen maddeler:** Kosova 1389 maddesi (m-008898) "kesin yenilgi"
    diyor; sitenin kendi karşı-anlatı kartı ise sonucun belirsiz olduğunu söylüyor.
  - **1915:** madde (m-017064) yalnız "tartışmalı" diyor. 1894-96, 1909 Adana ve 24 Nisan 1915
    maddeleri yok. `padisahlar.abdulhamid2.yergi` katliamları yumuşatıyor.
  - **Terim asimetrisi:** başlıkta "fetih" geçen 102 maddenin 95'i 1683 öncesi; "işgal" geçen 90
    maddenin 87'si 1683 sonrası.
  - **Dönem dengesizliği:** 14. yüzyılda 1,1 madde/yıl, 1900-23'te 9,1. 1750-74 aralığında yalnız
    26 madde var. Toplum/ekonomi/kültür maddeleri %12.
- **Akademisyen:**
  - **Kaynak beyanı:** her sayfa altı "Metinler kaynaklıdır" diyor; oysa künye kronolojisinde
    1.888 madde kaynaksız, 1.147 madde yalnız Vikipedi'ye dayanıyor.
  - **Yöntem beyanı yok:** yapay zekâ ile üretim beyanı yok.
  - **İç notlar görünmüyor:** `ic_not`taki kaynak çelişkileri kullanıcıya hiç gösterilmiyor
    (çekirdekte 724/1.636 madde).
  - **Atıf altyapısı yok:** kaynakçada slug görünüyor, yazar/cilt/sayfa yok. `LICENSE`,
    `CITATION.cff` ve "bu sayfaya nasıl atıf yapılır" bloğu yok.
  - **Kalıcı bağlantı yok:** slug başlıktan türüyor, başlık değişince bağlantı ölüyor.
    `?madde=` dizi sırasına bağlı.

## 5 · TEK ÖNCELİKLİ YOL HARİTASI
Sıra şu ölçütlerle kuruldu: önce güven ve güvenlik (küçük maliyet, büyük etki), sonra ilk izlenim,
sonra hız, en son derinlik.

| Sıra | İş | Şapka | Etki | Maliyet | Bitti ölçütü |
|---|---|---|---|---|---|
| 1 | **Güvenlik yaması:** CDN betiklerine SRI `integrity`, temel CSP; geliştirici jetonu `localStorage` yerine yalnız oturum belleğinde ya da hiç saklanmasın | Mühendis | yüksek | küçük | index.html'de 2 `integrity`; jeton kalıcı depoda yok |
| 2 | **Dürüst beyan:** "Metinler kaynaklıdır" → kaynak durumunu sayıyla söyleyen bir "Yöntem ve kaynaklar" sayfası (YZ beyanı dahil). Kaynaksız ve yalnız-Vikipedi künye maddelerine "taslak" rozeti | Akademisyen | yüksek | küçük | altbilgi metni ölçümle uyuşuyor; rozet sayısı = ölçüm |
| 3 | **İlk 10 saniye:** beta penceresi ince bir şeride dönsün; tanıtım turu kendiliğinden açılmasın ("Siteyi tanı" düğmesi kalsın). Telefonda tek pencere | Site tasarımcısı | yüksek | küçük | ilk açılışta 0 kalıcı pencere |
| 4 | **Duman testi:** `site_tikla.mjs` her yayından sonra koşsun; ÇALIŞIYOR sayısı düşerse uyarsın. `btn-atif` ile telefondaki oynat/ileri elle doğrulansın | Mühendis | yüksek | küçük | kapı ya da günlük koşu kaydı |
| 5 | **Konsol hatalarını sıfırla** (9-10/açılış) | Mühendis | orta | küçük-orta | `site_denetim_arayuz.mjs` console.error = 0 |
| 6 | **Hassas maddeler:** 1915 ve 1894-96/1909 eksikleri; Kosova ile karşı-anlatı çelişkisi; "fetih/işgal" yazım kuralı. İki taraftan hakemli kaynak; ikinci bir tarihçi okusun | Tarihçi | yüksek | orta | maddeler eklendi, çelişki 0 |
| 7 | **"Tarih notu":** `ic_not`taki kaynak çelişkileri kullanıcıya görünsün; 171 maddede `kesinlik` doldurulsun | Akademisyen | yüksek | orta | arayüzde not, `kesinlik` boşu 0 |
| 8 | **Araç çubuğunu yeniden kur:** araçlar (Dizin, Kaynakça, Yüzyıllar, Ara) görünür; ayarlar tek "Ayarlar" penceresinde; uçuş ayarları "basit/uzman" ve "varsayılana dön"; tek arama kutusu; tek adlandırma | Site tasarımcısı | yüksek | orta | menüdeki araç sayısı; ad sözlüğü |
| 9 | **Yükü böl:** dönem/bölgeye göre geç yükleme; ilk boya < 3 MiB hedefi; sayfa yenilemeyen ayarlar | Mühendis | **yüksek** | büyük | telefonda ilk yük ölçümü |
| 10 | **Yayın ritmi ve önbellek:** günlük toplu yayın, içerik adresli paket adları | Mühendis | yüksek | orta | dönen ziyaretçi indirme ölçümü |
| 11 | **Atıf altyapısı:** kararlı `kimlik` URL'si, sürüm, "bu sayfaya nasıl atıf yapılır", `LICENSE` + `CITATION.cff`; kaynakçada yazar/eser/sayfa | Akademisyen | yüksek | orta | statik sayfada atıf bloğu |
| 12 | **Görsel düzen:** dizindeki sütun çakışması; dokunma hedefleri ≥ 24 px (masaüstünde 52, telefonda 18 hedef); 5 kademeli yazı ölçeği; renk körlüğüne dayanıklı palet sınaması | Tasarımcı | orta | orta | `tikla_ozet` küçük hedef = 0 |
| 13 | **Derinlik:** zayıf yüzyıllar (14. yy, 1750-74), toplum/ekonomi/kültür maddeleri; Roma/Bizans programı | Tarihçi | orta-yüksek | büyük | yüzyıl başına madde yoğunluğu |
| 14 | `app.js`'in kademeli olarak modüllere bölünmesi, `innerHTML` → güvenli DOM | Mühendis | orta | büyük | — |

**Önerim:** 1-5 birlikte "güven ve ilk izlenim" paketi olarak tek oturumda yapılabilir (birkaç saat).
6-8 ikinci dalga. 9-10 ayrı bir mimari iş olarak planlanmalı; tek başına en büyük kullanıcı kazancı
bu ikisindedir.

## Ölçülemeyen
- **Gerçek cihaz ve kullanıcı:** gerçek kullanıcı ve gerçek telefon (dokunmatik, yavaş ağ),
  ekran okuyucu ve klavye testi, kontrast oranları, renk körlüğü benzetimi yapılmadı.
- **Etkisiz görünen ayarlar:** "ETKİSİZ" sayılan ayarların bir sonraki uçuşta gerçekten etkili
  olup olmadığı sınanmadı.
- **Bilerek denenmeyenler:** giriş/üyelik, forum, geliştirici notları ve görünüm seçimi yan
  etkileri yüzünden denenmedi.
- **Ölçülmeyen sayılar:** dönen ziyaretçinin gerçek indirme miktarı (M2) ölçülmedi.
- **Tarihçi okuması:** tarihçi şapkası tek okumadır; 1915 ve Kosova için karşı taraf kaynaklarına
  hâkim ikinci bir tarihçi şart.
