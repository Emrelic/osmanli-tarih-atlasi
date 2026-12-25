# Enklav / kırıntı / boşluk / `__BOSLUK__` taraması — 23 Aralık 2026 (KALİTE-KONULARI kalem 7)

**ESKİ (koşu öncesi) harita ölçüldü; koşu sonrası yeniden ölçülmeli.** Geometri: koşu `1220-205348`
parçalarından çözüldü (A katmanı + Ⓑ dolgu). Yerleşim verisi `origin/main` `1ec8ef30e` (haritadan yeni
olabilir). Aday listesidir; hiçbir veri değiştirilmedi, hiçbir kaynak okunmadı.

| dosya | içerik |
|---|---|
| `tara.py` | ölçüm betiği (kullanımı başında) |
| `enklav.tsv` | (a) tek devletle çevrili parçalar; `kendi_yerlesim` 0 ise petek artığı adayı |
| `kirinti.tsv` | (b) <500 km², sahibinin noktası olmayan kopuk parça (`kara` / `ada/kiyi`) |
| `bosluk.tsv` | (c) boyasız kara parçası ≥10 km²; `kural3_adayi`, `dolgu_pay` |
| `bosluk-yerlesim.tsv` | (d) `__BOSLUK__` yerleşimleri |
| `sayim.json` | kesit sayıları |

## Sayılar

| kesit | (a) noktalı / noktasız | (b) kara / ada | (c) toplam = tek · çok · kıyı · devletsiz | (d) |
|---|---|---|---|---|
| 1300-06-15 | 8 / 51 | 402 / 2250 | 2997 = 160 · 57 · 877 · 1903 | 182 |
| 1500-06-15 | 5 / 54 | 403 / 2289 | 2962 = 165 · 74 · 876 · 1847 | 86 |
| 1700-06-15 | 5 / 92 | 566 / 2745 | 2945 = 200 · 113 · 1123 · 1509 | 69 |
| 1850-06-15 | 4 / 161 | 847 / 3159 | 2755 = 286 · 158 · 1247 · 1064 | 53 |
| 1914-07-01 | 8 / 300 | 1066 / 3586 | 2523 = 348 · 161 · 1317 · 697 | 12 |
| 2000-06-15 | 2 / 312 | 1047 / 3612 | 2463 = 372 · 140 · 1290 · 661 | 7 |

| kesit | kural ③ adayı (hepsi / ≥500 km²) | dolgusu <%50 olan (hepsi / ≥500 km²) | çok devletli arası boşluk km² (A → dolgudan sonra) | `__BOSLUK__`: A'da boyalı · dolguda · ikisinde de boş |
|---|---|---|---|---|
| 1300 | 160 / 22 | 132 / 0 | 997.354 → 422.561 | 6 · 40 · 142 |
| 1500 | 165 / 25 | 136 / 0 | 1.127.511 → 619.436 | 6 · 17 · 64 |
| 1700 | 200 / 26 | 163 / 0 | 1.832.678 → 976.805 | 6 · 11 · 53 |
| 1850 | 286 / 49 | 220 / 0 | 8.927.593 → 5.631.940 | 6 · 15 · 33 |
| 1914 | 348 / 84 | 263 / 9 (94.785 km²) | 10.079.105 → 6.547.721 | 6 · 6 · 4 |
| 2000 | 372 / 93 | 268 / 8 (193.066 km²) | 12.712.710 → 8.598.728 | 6 · 3 · 0 |

## Kural ③ adayları — kullanıcıya görünen (dolgu kapatmıyor, ≥500 km²)

Dolgu varsayılan AÇIK olduğundan asıl iş listesi budur; hepsi 1914 ve/veya 2000'de.

| yer (en yakın nokta) | km² | çevre | dolgu payı | kesit |
|---|---|---|---|---|
| Gaochang çevresi (41,3K 90,5D) | 133.607 | Çin HC %100 | 0,02 | 2000 |
| Serowe (21,2G 25,1D) | 39.261 | İngiltere %97 | 0,35 | 1914 |
| Brezilya G7,5 B47,5 | 35.717 | Brezilya %100 | 0,06 | 2000 |
| Kalemie (6,2G 30,7D) | 23.038 | Alman Doğu Afrikası %73 | 0,07 | 1914 |
| Mbande / Ngonde (11,5G 33,5D) | 19.793 | İngiltere %84 | 0,41 | 1914 |
| Mvanza (3,5G 31,7D) | 13.253 | Tanzanya %87 | 0,40 | 2000 |
| Fort Benton (48,3K 112,0B) | 4.699 | ABD %100 | 0,00 | 1914, 2000 |

Kalanı `bosluk.tsv`de (`kural3_adayi=1`, `dolgu_pay<0.5`). Kalemie, Mbande ve Mvanza büyük göl
kıyısındadır: göl maskesi (Natural Earth) motorunkinden farklı olabilir, gözle bakılmadan düzeltilmemeli.
"Çevre %73–87" satırlarında kalan pay göl kıyısıdır.

## (a) Noktalı enklav adayları

Benevento (Papalık, Napoli içinde, 1300–1850) · Nancy (Lorraine, Almanya içinde) · Rostov, Peç, Çemişgezek,
Erzurum (Selçuklu, İlhanlı içinde), Yanya, Harmankaya (1300) · Luristan, Kevkebân, Bellinzona (1500) ·
Udaipur/Çitor (Racput), Zittau, Makao (1700) · Ecmîr, Maykop, Yanam (1850) · Ge-Kayapó, Igbo-Ukwu/Nri,
Bono-Manso, Purus-Madeira, Cimma, San Marino, Yanam (1914) · San Marino, Al Hoceima (6 km²) (2000).
Gerçek enklav mı, seyrek petek mi: **sınanmadı**.

## (d) Ayrıca bakılacak

Bactria, Bagram, Kunduz, Soğd, Tirmiz, Tohâristân: her kesitte `__BOSLUK__` yazılı oldukları hâlde A
haritasında boyalı (1300 Çağatay, sonrası Buhara/Afganistan/Özbekistan…). Sebep ölçülmedi (veri haritadan
yeni olabilir ya da motor dolduruyor); koşu sonrası yeniden bakılmalı.

## Yöntem ve sınırlar

- Kara = `ne_10m_land` − `ne_10m_lakes`, pencere motorunki (180B–180D, 60G–85K). Osmanlı = doğrudan + tâbi.
- (c) 10 km² altı ve ortalama eni <1,5 km olan şeritler (kesit başına 2.800–4.100) sayılmadı.
- Sınıf, boşluk sınırından ~0,05° aralıklı örnek noktaların 1,5 km içindeki komşularıyla verilir: `tek`
  (tek devlet, deniz ≤%1) · `çok` · `kıyı` · `devletsiz`. "Devletsiz" ve "kıyı"nın büyük bölümü ada ve
  atlasta henüz devlet yazılmamış geniş alanlardır; hata sayısı değildir.
- (a) ve (b): parçalar ~500 m tamponla birleştirildi; (a) deniz ≤%1, tek komşu ≥%90, öteki ≤%2; 1,5 milyon
  km² üstü parçalar sınanmadı. Sahipsiz kara payı elemede kullanılmadı.
- Ölçülmedi: himaye ve işgal katmanları; kesit dışındaki günler; adayların tarihî doğruluğu.
- Önceki tarama (`claude/enklav-tarama-1219-9e9bb9`, bütün dönemler, enklav/eksklav/koridor) tekrarlanmadı;
  o taramada iki devlet arası boşluk ve kural ③ yoktu.
