# Yapı tarama motoru — okubeni (2 Aralık 2026)

Motor YALNIZ OKUR. `uret_petek.py`, `renkler.py`, `girdi.py`, `motor_onbellek.py`, `dolgu.py`, üretilmiş
`data/*.js` ve atlas verisine dokunmaz. Paylaştırma/katma yalnız ÖNERİdir; uygulama motor işidir.

## Dosyalar
| dosya | iş |
|---|---|
| `arac/yapi_defter.py` | kalıcı KAYIT DEFTERİ (kod, imza, durum) — `DEFTER.json` |
| `arac/yapi_tara.py` | komutlar: `ice-al` · `raster` · `sekil` · `kuyruk` · `isaretle` · `rapor` |
| `arac/yapi_raster.py` | tüm tarihler × sahipsiz kara → BOS/DGB/IDS/COL/HTP + paylaştırma/katma önerisi |
| `arac/yapi_sekil.py` | gövde şeklinden KORİDOR/YARIMADA (KYR) |
| `arac/esklav_*.py` | eski hat (kopuk parça/delik; ESKD/ESKK/EYK/ENK/GOL) — `ice-al` bunların çıktısını işler |

## Kodlar (`<TÜR>-<DEVLET>-<YYYYMMDD>-<BÖLGE>`, bölge = 1° hücre `N41E090`)
ESKD eksklav-deniz · ESKK eksklav-kara · EYK eksklav-yaratan-koridor (ayıran devlet) · ENK enklav · BOS boşluk ·
KYR koridor/yarımada · DGB deniz-gövde boşluğu · IDS iki-devlet-arası sahipsiz · COL çöl/anlamsız uzanma ·
HTP haksız-toprak şüphesi · GOL delik-göl (doğal).

## Defter kuralı
`durum`: yeni · kaynak-bekliyor · **kapalılar (bir daha araştırılmaz):** dogrulandi · atlas-hatasi ·
duzeltme-hazir · uygulandi · reddedildi · dogal. Aynı yapı yeniden bulunursa kod aynıdır; ölçüm (km², merkez)
güncellenir, durum/doğrulama KORUNUR (iki kez koşu denendi: sayılar aynı). `py -I arac/yapi_tara.py kuyruk`
yalnız açık olanları listeler. Kapatmak: `isaretle <kod> <durum> --kaynak ... --not ...`.

## Yeniden koşu
```
py -I arac/yapi_tara.py raster --veri <ana checkout>/data     # ~2,5 dk, ≤ ~4 GB RAM, tek süreç
py -I arac/yapi_tara.py sekil  --veri <ana checkout>/data
py -I arac/yapi_tara.py rapor
```
`--veri` üretilmiş `devletler_harita.js` + `donemler.js` içeren dizin olmalı (worktree'de yoktur; ana checkout'ta var).

## Sayılar (ilk koşu)
Defter 13.971 kayıt. IDS 3.393 (414'ünde paylaştırma önerisi, 2.979'u "paylaştırma yok": sahipsiz alan komşu
gövdelere oranla büyük — çoğu atlasın henüz kapsamadığı Amerika/Afrika/Sibirya iç bölgeleri) · DGB 823 (hepsinde
katma önerisi) · HTP 217 · COL 389 · KYR 3.677 · BOS 1.103 · ESKD 1.431 · ESKK 1.453 · EYK 597 · ENK 139.

## Sınırlar (rapor edilmeden kullanılmasın)
1. Izgara 0,25° (~28 km): 3×3 açma ≈ 55-80 km'den ince sahipsiz şerit/boşluğu GÖRMEZ; kıyı hatası ±1 hücre.
2. Osmanlı `donemler.js` `o`, `b`, `e` alanları sahip sayıldı (`b`/`e` anlamı VERI-YAPISI'nda doğrulanmadı) — Osmanlı
   komşulu BOS/IDS kayıtlarında yanlış pozitif olabilir.
3. Raster sahip sorgusu `d` gövdeleridir; `v` (tâbi) ve dolgu katmanı yoktur → tâbi bölgeler "sahipsiz" görünebilir.
4. Tarihler gövde-değişim günleridir (4.409 gün); yapı ömrü = ardışık gün koşusu. Kod başlangıç günü verir.
5. KYR gerçek yarımadaları (Cava/Endonezya, Floridalı vb.) da yakalar; "var" der, "hata" demez. İnsan eler.
6. Eski hattaki iki ölçüm hatası sürüyor (ESKD/ESKK/EYK/BOS-kopuk): `esklav_sahip.py` sahip sorgusu alakasız devlet
   döndürebiliyor; "ana gövde" noktası bazen metropolden uzak seçiliyor. Rastersel BOS/IDS/DGB bu hatadan bağımsızdır.
7. Paylaştırma önerisi Öklid en-yakın gövdedir (sürtünmesiz YAKLAŞIM); "sürtünmeli yürüyüş" henüz yok.

## Çift teyitli düzeltme adayları (30; `cift_teyit_aday: true`)
`denetim/ESKLAV-ENKLAV-1201/cift_teyit_aday.json`. Ölçüt (otomatik, kaba): ≥2 farklı akademik kaynak ailesi
(TDV tek aile sayılır; Vikipedi/Britannica/arama özeti/403 sayılmaz). 13'ü ATLAS-HATASI, 17'si KISMEN.
