# Kimliksiz kronoloji maddeleri — 23 Aralık 2026

Ölçüm: KASA, `origin/main` = 1ec8ef30e. Betik: `node denetim/KAPI-SIRASI-1223/kimliksiz.js`
(`arac/kronoloji_kimlik.js`'in yükleme sırasını ve tarayıcısını kullanır; hiçbir dosya yazmaz).
**Hiçbir şey UYGULANMADI.**

## Kimlik nasıl tutuluyor

Maddenin içinde `kimlik:"m-000123"` alanı (`VERI-YAPISI.md`, satır 365). Bir kez verilir, değişmez.
Evren: `OLAYLAR*`, `KRONOLOJI_*` dizileri ve `devletler.js` künyelerine gömülü `kronoloji:[…]`.

## Sayım

- Toplam madde 34.493; kimliksiz **13**; biçim bozuk 0; çift 0.
- 13'ün hepsi `data/kronoloji_hindistan.js` (dosyada 154 madde).
- **Öteki kronoloji dosyalarında ve `devletler.js`'te kimliksiz madde yok (0).**
- Kaynağı: `c280db541` (H1d, 5 madde) ve aynı dosyanın sonraki ekleri; madde eklendikten sonra
  `kronoloji_kimlik.js ver --yaz` koşturulmamış (commit başına ayrım ölçülmedi).

| satır | gün (`t`) | metin (ilk 60 karakter) |
|---|---|---|
| 798 | 1320-01-01 | Hüsrev Han, Kutbüddin Mübârek Şah'ı öldürüp tahta çıktı; kıs |
| 803 | 1345-05-01 | Halife Hâkim-Biemrillâh'ın yeni hil'atı Muhammed bin Tuğluk' |
| 808 | 1398-07-01 | Mallu İkbâl Han, Mahmûd Şah'ı Delhi sultanı yaptı |
| 813 | 1398-01-01 | Timur kalabalık bir ordunun başında İndus nehrini aştı (1397 |
| 818 | 1148-01-01 | Gurlu Seyfeddin Sûrî, Gazne Sultanı Behram Şah'ı yenerek sul |
| 823 | 1556-02-15 | Ekber, Celâleddin Ekber Şah adıyla tahta çıktı |
| 829 | 1605-10-21 | Cihangir, Agra'da Bâbürlü tahtına oturdu |
| 835 | 1545-05-23 | Şîr Şah Sûr, Kālincar kuşatması sırasında öldürüldü |
| 840 | 1606-04-06 | Şehzade Hüsrev, babası Cihangir'e karşı tutunamayıp Pencap'a |
| 845 | 1608-01-01 | Hürrem (Şah Cihan), Melik Anber'e karşı Dekken'de başarılı s |
| 850 | 1655-01-01 | Dekken valisi Evrengzîb Gûlkünde'yi kuşattı |
| 855 | 1657-01-01 | Evrengzîb Bîcâpûr topraklarına hücum etti |
| 860 | 1367-01-01 | I. Muhammed, Kavthal Zaferi'nden sonra Vicayanagar halkının  |

## `kronoloji_kimlik.js ver` ne yapıyor

- Bütün evreni tarar, en büyük numarayı bulur (bugün `m-200136`), kimliksizleri tarihe göre sıralayıp
  sonrasını verir. Yalnız `{` sonrasına tek alan ekler; yazmadan önce yamalı dosyayı yeniden yükleyip
  öteki alanların aynı kaldığını doğrular. İdempotent.
- Kuru koşu (`ver --dosya data/kronoloji_hindistan.js`, `--yaz` yok): 13 madde,
  `m-200137` … `m-200149`, hata 0.

## Kimlik verilirse ne kırılır

| Bağ | Etki |
|---|---|
| Çeviri anahtarı | **Kırılmaz.** Anahtar `<dizi>:<t>:<sıra>` (`js/ceviri.js`, `arac/ceviri_cikar.js`), `kimlik` kullanılmaz; özet `b`/`d` metninden. |
| `ayni` / `es_madde` / `sonra` | Kırılmaz: bu bağlar var olan kimliği gösterir; kimliksiz 13 maddeye bağ kurulamazdı. |
| Odak (`odak_kimlik`) | İlgisiz: o alan devlet/yerleşim kimliğidir, madde kimliği değil. |
| `kaynakli_halka_*.js` | `m-` referansı yok (0 dosya). |
| Arayüz | `app.js` madde kimliğini yalnız `ayni` tekilleştirmesinde okur; görünür değişiklik beklenmez. |
| `data/kronoloji_sira.json` | Üretilmiş; 13 madde içinde yok. `kronoloji_sira.js denetle` bugün çıkış 1: 13 "kimliksiz madde" hatası **ve** bundan bağımsız 5 `BOZUK` çift (Malazgirt, `m-032430`). Kimlik vermek 13'ü kapatır, 5 bozuk çifti kapatmaz. Sayfa bu dosyayı henüz okumuyor (VERI-YAPISI.md). |
| Site paketi | `kronoloji_hindistan.js` paketlidir (`data/paket_kunye.json`): yamadan sonra `paketle.py yenile` + `surum_damgala.py` gerekir. |
| Numara çakışması | Bekleyen `olay-harita-yama-g6-kasa-1223` `m-200150` taşıyan bir satır getiriyor; `m-200137…149` boş kalıyor. İki sırada da çakışma yok (g6'dan sonra koşarsa numaralar `m-200151`'den başlar). Başka dal aynı anda `ver` koşarsa çakışır: tek yerde koştur. |

## Öneri (uygulanmadı)

1. Kapıda, veri yamaları bittikten sonra tek commit:
   `node arac/kronoloji_kimlik.js ver --yaz --dosya data/kronoloji_hindistan.js`, sonra
   `node arac/kronoloji_kimlik.js denetle` (çıkış 0), `py arac/paketle.py yenile`, `py arac/surum_damgala.py`.
2. `kronoloji_sira.js uret --yaz` ayrı iş: 5 bozuk çift çözülmeden sonuç temiz olmaz
   (`uret`'in hatayla yazıp yazmadığı ölçülmedi).
3. Tekrarını önlemek için `kronoloji_kimlik.js denetle` push kapısına eklenebilir
   (bugün `push_kapisi.py` / `denetle*.py` içinde çağrısı yok).
