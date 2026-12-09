# Kronoloji mantıksal sırası — ölçüm ve şema önerisi

29 Kasım 2026 · EMRELİC · taban `origin/main` `f3cddadc5` · **durum: Emre'nin teyidi bekleniyor.**
Hiçbir veri dosyasına yazılmadı.

Görev tanımı: `git show fdbdff5b2:denetim/KOSU-SORUSTURMA-1127/DEVIR-KRONOLOJI-SIRA-1129.md`.

## 1. Ölçüm

Yöntem: `topla.js` `index.html`in yüklediği sırayla `OLAYLAR*` ve `KRONOLOJI_*` dizilerini toplar,
`olc.js` sayar. Diskteki 320 olay/kronoloji dosyasının hepsi siteye bağlı, yükleme hatası 0.

```
node denetim/KRONOLOJI-SIRA-1129/topla.js . <gecici.json>
node denetim/KRONOLOJI-SIRA-1129/olc.js <gecici.json>
```

| Küme | Madde |
|---|---|
| `OLAYLAR*` (ana kronoloji) | 5.193 |
| `KRONOLOJI_<devlet>` | 4.636 |
| `KRONOLOJI_SINIR_*` / `KRONOLOJI_COK_*` | 9.052 |
| **Dosyalardaki toplam** | **18.881** |
| Ayrıca `devletler.js` künyelerine gömülü `kronoloji[]` | 13.443 (bunun 13.017'si tarih+başlıkla dosyalardakine eşleşmiyor; aynı olayın başka sözle yazılıp yazılmadığı ölçülmedi) |

Görev belgesindeki 4.732, `DURUM-TABLOSU.md`nin eski fotoğrafıdır ve yalnız ana kronolojiyi sayar.

### Tarih hassasiyeti (18.881 madde)

Sıra: `kesinlik` alanı → `gun` metni → ikisi de yoksa `t`. `gun` metni okuması kalıp eşlemesidir,
tek tek elle doğrulanmadı.

| Hassasiyet | Madde |
|---|---|
| gün (`kesinlik` ya da `gun` metni söylüyor) | 4.957 |
| gün sayılan ama bunu söyleyen alan yok (yalnız `t`; 343'ü ayın 1'i, ay yer tutucusu olabilir) | 3.819 |
| ay | 905 |
| yıl | 6.256 |
| açıklayan alan yok, `t` = 1 Ocak (yıl mı, bilinmiyor mu ayrılamıyor) | 2.175 |
| daha kaba (on yıl, yüzyıl, aralık, "dolayı") | 769 |

### Öbekler

| Öbek | Birden çok maddeli öbek | İçindeki madde |
|---|---|---|
| aynı gün (yalnız gün hassasiyetli üyeler) | 1.281 | 3.303 |
| aynı ay, içinde ay hassasiyetli madde var | 532 | 2.976 |
| aynı yıl, içinde yıl hassasiyetli / açıklamasız 1 Ocak var | 1.614 | 17.418 (%92; en büyüğü 169) |

Öbekler iç içedir, toplanmaz. `gs` yazılı madde: **9**. Hiçbir maddede değişmez kimlik alanı yok.
Aynı tarih + aynı başlık tekrarı: 133 öbek, 142 fazla kopya (24'ü metniyle birebir).

## 2. Asıl bulgu: `gs` genişletilerek çözülemez

`js/app.js` önce güne bakar, `gs`yi **yalnız iki madde aynı güne düşerse** okur. Yalnız yılı bilinen
madde `t`de 1 Ocak durur, yani o yılın bütün gün tarihli olaylarının önüne geçer.

## 3. Önerilen şema (A)

Maddenin içine, elle ya da betikle **bir kez**:

- `kimlik:"m-000501"` — tarih, başlık ya da dosya içermez; hiç değişmez, silinen numara yeniden kullanılmaz.
- `sonra:[…]` / `once:[…]` — yalnız mantık gerektiriyorsa: "bu madde şundan sonra / önce".
- `sira_dayanak:` — kaynağın adı ya da `"mantıksal (kaynaksız)"`.

Betiğin ürettiği (elle yazılmaz): `data/kronoloji_sira.js` → her `kimlik` için tam sayı `sira`
(1…N, iki madde aynı sayıyı alamaz) ve sıradan türetilen yaklaşık gün. `t` ve `gun` değişmez.

Üretim kuralı: her maddenin hassasiyetinden bir pencere çıkar (yıl → 1 Ocak–31 Aralık). `sonra`/`once`
bağları sağlanır. Bağı olmayan madde bugünkü yerinde kalır; tam eşitlik `kimlik` ile bozulur (bu bir
tarih iddiası değil, yalnız sabit sıra). Kimlikler ilk kez bugünkü gösterim sırasıyla verilir.
Birbirine ters bağlar (döngü) ve pencereyle bağdaşmayan bağ **hata** sayılır.

`gs`: 9 kayıt `sonra`ya çevrilir; site yeni sırayı okuyana kadar alan durur.

**B seçeneği (küsuratlı numara):** her maddeye elle `no:8120`, araya girene `8120.5`.

## 4. İki örnek

Aşağıdaki kimlik ve sıra numaraları **temsilidir**.

### Örnek 1 — 1243, Kösedağ (gerçek kayıtlar)

Bugün sitede sıra:

| `t` | Madde | Dosya |
|---|---|---|
| 1243-01-01 (yıl) | **Kösedağ'ın ardından** Moğollar Amasya'yı zaptetti | `olaylar_ortacag_anadolu_kafkasya.js` |
| 1243-01-01 (yıl) | **Kösedağ yenilgisinden sonra** Kayseri Moğolların eline geçti | aynı |
| 1243-07-01 | Kösedağ Savaşı | `olaylar_ortacag_iran_turan.js` |

Sonuç, sebebinden önce görünüyor.

- **`gs` genişletilirse:** günler farklı (01-01 ≠ 07-01) olduğu için `gs` hiç okunmaz. İşlemesi için
  anlamını "tarihi de geçersiz kılar" diye değiştirmek gerekir.
- **A:** savaş `kimlik:"m-000501"`; Amasya `kimlik:"m-000502", sonra:["m-000501"],
  sira_dayanak:"mantıksal (kaynaksız) — madde metni: Kösedağ'ın ardından"`. Betik: savaş 8120, Amasya
  8121, Kayseri 8122. Üçünün `t`si aynen kalır.
- **B:** savaş `no:8120`, Amasya `no:8120.5`, Kayseri `no:8120.75`. Sonuç aynı; ama sayılar elle seçilir.

Aynı yılda ayrıca: savaşın bir kaydı `kesinlik:"gun"`, Amasya'nın başka bir kaydı ay hassasiyetli
`1243-07-01` — mükerrer ve hassasiyet çelişkisi; sıralama aşamasında kaynakla bakılacak.

### Örnek 2 — 7 Nisan 1789, araya madde girmesi

Bugün `gs` ile doğru: I. Abdülhamid'in ölümü (10) → III. Selim'in cülûsu (20) → Nizâm-ı Cedîd (30).
Diyelim ölüm ile cülûs arasına yeni bir madde girdi (**varsayımsal**).

- **A:** yalnız yeni kayda yazılır: `kimlik:"m-019000", sonra:[ölüm], once:[cülûs]`. Öteki kayıtlara
  dokunulmaz; `sira` numaraları yeniden üretilir, kimlikler aynı kalır. Haritanın ileride dayanacağı
  anahtar `kimlik`tir.
- **B:** yeni kayda `no:8120.5`. Sakıncaları: ① bir maddenin tarihi düzelip yeri değişince numarası da
  değişmek zorunda — numara kimlik olamaz; ② iki makine aynı iki maddenin arasına aynı küsuratı yazabilir;
  ③ aynı yere tekrar tekrar ekleme küsuratı uzatır; ④ 18.881 sayı elle bakım ister.

## 5. Olay tablosu şartnamesiyle ilişki

Şartname bulundu: `git show 1d9ee385a:oturumlar/OLAY-TABLOSU-1016.md` (dallar
`origin/havva-1101-tablo-1016`, `origin/havva-1113-olay-tablo-1016`). Tarih + hassasiyet ayrımı bu
öneriyle uyuşuyor. Tek fark: oradaki örnek olay kimliği tarihi içeriyor (`ol-1578-0824-tiflis`);
tarih düzelince kimlik yanlış kalır. Buradaki tarihsiz `kimlik` o tabloda olay kimliği olarak kullanılabilir.

## 6. Bilinen sınırlar

- 17.418 maddenin her birine kaynakla sıra aramak gerçekçi değil. Kaynak araştırması yalnız aralarında
  mantık bağı olan (aynı devlet/yer/savaş) maddelere yapılır; ötekiler sabit varsayılan sırada kalır
  ve raporda ayrı sayılır.
- Kimliği yazmak ~320 dosyaya dokunur; başka yazma dallarıyla çakışmamak için KASA'dan zaman istenmeli.
- Kimliksiz yeni maddeyi denetim betiği yakalamalı.
- Türetilmiş günün Değişmez 2'de kullanılması ayrı karardır; bu öneride kullanılmaz.

## 7. Emre'den beklenen

1. Görev belgesindeki alıntıların ve "mantıksal sıra ayrı alanda, tarih kaynaktaki gibi" kararının teyidi.
2. Numara: betiğin ürettiği sıra numarası + değişmez kimlik (**öneri**) mi, küsuratlı elle numara mı?
3. Alan: yeni `kimlik` + `sonra`/`once` (**öneri**) mi, `gs`nin genişletilmesi mi?
4. Kapsam: 18.881 dosya maddesi mi, künyeye gömülü 13.443 madde de mi? **Öneri:** ikisi de; önce dosyalar,
   sonra gömülüler.
