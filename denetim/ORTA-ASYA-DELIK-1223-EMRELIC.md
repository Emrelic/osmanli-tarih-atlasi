# Orta Asya boyasız iç delikler: ölçüm ve yama (EMRELİC, 23 Aralık 2026)

Dal: `orta-asya-delik-emrelic-1223` (taban origin/main 7fb361a9f). Gövde: koşu 1222 (`coz-c`; uret_petek 7e30df31).

## Yöntem
- Alan: Natural Earth KZ/UZ/KG/TJ/TM ülke çokgeni ∩ `motor_kara` − göller.
- A = `devletler_harita.js` + `donemler.js` (Kasıtlı `__BOSLUK__` gövdesi boyalı sayılmadı).
- A+B = A + dolgu katmanı (`dolgu`). Sitede dolgu **varsayılan açık**; kullanıcının gördüğü A+B'dir.
- Eski (tarihsel) günlerde modern ülke çokgeni yalnız ölçüm kutusudur, o günün sınırı değildir.

## KASA-B sayıları doğrulanamadı
| 1991-09 | KZ | UZ | KG | TJ | TM |
|---|---|---|---|---|---|
| KASA-B boyasız (yalnız A) | %26 | %31 | %53 | %18 | %5 |
| Bu ölçüm, yalnız A (nokta örneklemesi 0,2°) | %2,6 | %3,2 | %27,6 | %5,8 | %0,6 |

- KASA'nın büyük kutusuyla da aynı sonuç çıktı (1991-12-27 / 1992-01-01).
- Farkın sebebi **belirlenemedi** (CShapes çokgeni bu makinede yok, KASA betiği koşturulmadı).
- KASA-B ayrıca dolgu katmanını hiç okumuyor.

## Boyasız pay (alan) : yalnız A → A+B
| gün | KZ | UZ | KG | TJ | TM |
|---|---|---|---|---|---|
| 1500 | 27,5 → 13,5 | 16,7 → 10,7 | 36,8 → 20,9 | 60,9 → 55,6 | 26,0 → 0,2 |
| 1700 | 16,5 → 6,6 | 16,5 → 11,7 | 34,8 → 25,4 | 60,8 → 51,0 | 26,8 → 16,4 |
| 1800 | 14,2 → 2,7 | 16,6 → 11,9 | 34,6 → 23,4 | 54,9 → 49,4 | 27,1 → 20,5 |
| 1850 | 9,5 → 3,0 | 16,6 → 12,2 | 37,5 → 16,6 | 54,9 → 49,5 | 27,4 → 20,8 |
| 1900 | 4,0 → 0,0 | 16,4 → 2,5 | 26,5 → 5,0 | 6,6 → 1,7 | 0,6 → 0,0 |
| 1925, 1950 | 2,8 → 0,0 | 3,7 → 0,1 | 26,8 → 0,2 | 6,5 → 0,0 | 0,0 → 0,0 |
| 1992 | 2,8 → 1,2 | 3,4 → 3,4 | 28,3 → 23,7 | 6,6 → 6,6 | 0,6 → 0,0 |
| 2000 | 2,8 → 1,3 | 3,4 → 3,4 | 28,1 → 12,4 | 6,6 → 6,6 | 0,6 → 0,0 |

## Delik türleri
Bütün örnek günlerde boyasız kimlik (c türü, BOYALAR eksiği) **0**.

### d) Motor devri: sahneden çıkmış, sahiplik dönemi olmayan nokta (modern deliklerin kaynağı)
`bit:"1281-01-01"` olan ve 1281 sonrası `s:/d:/v:` dönemi bulunmayan noktanın peteği komşulara devredilmiyor
(`devir_kumesi`: ya `_sahipli` ya %90 kuşatılmışlık ister). Bilinen borç: BORC-DEFTERI B-265-2.

| 1992 A+B deliği (km²) | merkez | içindeki/yanındaki ölü nokta |
|---|---|---|
| 22.470 (KZ) | 62,2D 44,9K | Yenikent |
| 15.849 (KG) | 73,6D 41,0K | Özkent (Uzgen) |
| 12.714 (UZ) | 71,6D 40,7K | Fergana (bölge temsilcisi) |
| 11.331 (TJ) | 68,9D 39,8K | Bunjikat |
| 10.123 (KG) | 74,5D 42,9K | Tokmok, Suyab, Suyab (Ak-Beshim) |

Eşleşme nokta konumu ile delik geometrisinden; yamanın deliği kapattığı **koşusuz doğrulanamaz**.

### b) Sahipsiz dönemi olan yerleşim (beyanlı, dokunulmadı)
- Pamir: Horog, Kala-i Vamar, İşkâşim, Kal'a-i Hum, Gunt, Karakul, Alay (`__BOSLUK__`, kaynaklı beyan).
  1500-1850'de TJ deliğinin ana parçası (78-92 bin km²). Alan: ~1873-1895'e kadar.
- Karakum, Uzboy, Üstyurt batı/doğu (`kasitli_bosluk`, post-it #262): 1850'de Karakum ~90 bin, Üstyurt doğu
  ~41 bin km².
- Pavlodar, Semipalatinsk, Ust-Kamenogorsk (1635 öncesi, `kasitli_bosluk`): 1500'de ~142 bin km².

### a) Noktasız bölge (yama yok: kaynak gerek)
- Emba ile Güney Başkurt bozkırı arası (57,3D 49,9K): 1500/1700'de ~60 bin km², en yakın nokta 152-289 km
  (petek tavanı 200 km). Aday nokta ve sahibi **kaynak gerek**.
- Kokçetav-Pavlodar arası kuzeydoğu bozkırı (73D 52-54K): 3-8 bin km²'lik parçalar. **Kaynak gerek**.
- 1850'de Balasagun çevresi ve Aral doğusu delikleri yukarıdaki (d) noktalarıyla da örtüşüyor.

## İşlenen satırlar (7)
Her birine `s:{1281-01-01 → 2000-12-31, __BOSLUK__}` eklendi (post-it #265 / Bagram, Kunduz emsali).
**Sahiplik iddiası ve yeni tarih yok**, dış kaynak okunmadı; yalnız peteğin komşulara devrini tetikler.
Önceki dönemi olan üç noktada beyan, pencere arası boşluk bırakmamak için o dönemin bitişinden başlar:
Suyab 0766, Bunjikat 0893, Yenikent 1003 (ilk denemede 1281'den başlatınca Değişmez 1b üç ihlalle
çıkış 1 verdi). `d:`, `isg:` ve kronoloji maddesi yazılmadı (F8 kararı ile çelişki yok; kimlik verilmedi).

| dosya (`data/yerlesimler_…`) | nokta |
|---|---|
| once1281_yt_iran_orta_asya.js | Özkent (Uzgen), Fergana |
| once1281_yt_hint.js | Tokmok |
| odak_yedek_1023.js | Suyab, Suyab (Ak-Beshim) |
| once1281_yt_yer3.js | Bunjikat, Yenikent |

Uyarılar:
- `once1281_yt_*` dosyaları üreteçten çıkmıştır (`denetim/ARAC-YER-URET-1021.py` vb.); üreteç yeniden
  koşulursa bu dönemler silinebilir.
- Yaşayan şehirlerin (Uzgen, Fergana vadisi, Tokmok, Uratepe/Şehristan) 1281 sonrası kendi zinciri
  yazılmadı: **kaynak gerek**.
- Koordinatör bu tekniği "kaynak teyitli satır" saymazsa dört dosyalık commit geri alınabilir.

## İşlenmeyen / öneri
1. **Motor (dokunulmadı, öneri):** `devir_kumesi` bit ≤ gün olan noktayı sahiplik aramadan devretsin
   (B-265-2). Dünya genelinde kaç nokta delik açıyor ölçülmedi.
2. Jeitun, Anau (MÖ noktaları; 1850'de boyasız alanda): aynı sınıf, ama komşuları da sahipsiz/beyanlı
   boşluk; etkisi ölçülmeden yazılmadı.
3. KASA-B aracı: dolgu katmanını okumalı; A sayıları yeniden koşturulup karşılaştırılmalı.
4. Ölçülmeyen: Rusya/Tuva, Izlanda, Sudet, Dobruca satırları (bu işin kapsamı dışı).

## Denetim
- Yama öncesi `denetle.py`: "SONUÇ: temiz".
- Yama sonrası (son hâl) çıkış kodu: **0** ("SONUÇ: temiz").
- Yama öncesine göre fark: Değişmez 5c 2726 → 2729 (bilgi); Değişmez 7 "sorgusuz enklav" 3129 → 3156
  (**27 aşım**; taban dondurulmuş olduğu için ihlal sayılmıyor, büyük olasılıkla yeni `__BOSLUK__`
  dönemlerinden, kaynağı ayrıca ölçülmedi).
- paketle / damga / push_kapisi / koşu yapılmadı.
