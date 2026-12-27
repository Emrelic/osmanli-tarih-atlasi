# MOTOR: ÖLÜ NOKTA KENARI (post-it #383, Musul güneyi) · 28 Aralık 2026

Yama: `denetim/MOTOR-OLU-KENAR-1228.diff` · Bayrak: `MOTOR_OLU_KENAR=1` (yoksa çıktı değişmez) ·
Alet: `denetim/ARAC-OLU-KENAR-1228.py`. **UYGULANMADI.** Emre yalnız ayrı dalda hazırlanmasını
istedi ("Hazırla", 28.12.2026); koşuya katılması için ayrıca kararı gerekir.
`uret_petek.py` önbellek tuzudur: uygulanırsa tam yeniden inşa ve aynı commit'te `uret_altlik.py` gerekir.

## Kusur
`bit:`i geçmiş ve o gün sahibi yazılmamış antik nokta, `_kusatilmis`te çevresinin ≥%90'ı canlı ve
sahipli peteğe değmiyorsa devredilmez ve haritada boşluk bırakır. Payda, sahipsizliğe tanıklık etmeyen
iki kenarı da sayıyor:
1. **Açık kenar:** hiçbir peteğe değmeyen, menzil kırpmasından kalan kenar.
2. **`kur:` komşusu:** `MOTOR_KUR_DEVIR=1` iken zaten eşiksiz devredilecek petek.

Geç `kur:`lu kapsama noktaları bu kusurun sebebi DEĞİLDİR (borç B-KAPSAMA-GEC, kapandı).

## Çare
- İki kenar paydadan düşer; %90 eşiği aynıdır. Bitişik ölü noktalar birlikte de sınanır.
- Korkuluk: canlı+sahipli ile `kur:` devirli kenar, kıyı dışı bütün çevrenin en az %50'si olmalı.
  Motorun kendi notundaki kasıtlı boşluklar (Kuveyt %45,2 · Doha %49,4) bu tabanın altındadır.
- `kasitli_bosluk:` ve "kime devredilir" kuralı (`petek_epok`) değişmez.

## Ölçüm (MAC, 28.12.2026)
Yamanın kendi işlevleri, Koşu 1226'nın petekleri, ham `ne_10m_land` kıyısı. Motor koşulmadı.
Görünen boşluk: Koşu 1226 çıktısı ve B dolgu katmanı düşüldükten sonra, 0,5° ızgara.

| gün | ek devredilen nokta | görünen boşluk (bin km²) | kapanması beklenen | kalan |
|---|---|---|---|---|
| 1300-01-01 | 157 | 1586 | 790 | 795 |
| 1500-01-01 | 172 | 1914 | 1139 | 775 |
| 1700-01-01 | 170 | 1489 | 756 | 732 |
| 1850-01-01 | 145 | 988 | 442 | 546 |
| 1914-01-01 | 140 | 838 | 268 | 570 |
| 1960-06-01 | 106 | 648 | 175 | 473 |
| 2000-01-01 | 106 | 517 | 84 | 432 |

Eski kuralın devrettiği hiçbir nokta geri alınmadı; eklenenlerin hepsi ölü ve sahipsiz nokta (araç bunu sınar).

## Bilinen sınırlar
- "Kapanması beklenen" üst sınırdır: devredilen toprağı motor yine yürüyüş menziliyle paylaştırır.
- 2000'de boşluğun büyük bölümü kalır (Sanxingdui, Yenikent, Kariyat el-Fav): canlı kenar %50'nin altında.
  Bunlara nokta eklemek ya da tabanı ayrıca tartışmak gerekir.
- Sahra ve bozkırda (Gobero, Moğolistan) boyanan alan artar; 21 Aralık çöl kuralına uyduğu haritada bakılmadı.
- Renk doğruluğu, bölge kutusunda mini koşu ve Değişmez 1/8 ölçülmedi.
