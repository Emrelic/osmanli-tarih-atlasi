# g1 (Osmanli) olay-harita uyumu: kosu 1222 haritasi

Arac: `arac/olay_harita_uyum.py` (birlesik surum, 96144cfb7); madde secimi `g1_yeni_harita.py` (grup1.tsv kimlik listesi, 1055 madde). Siniflama `g1_sinifla.py`: OTOMATIK, maddeler elle okunmadi.

| hukum | kosu 1220 | kosu 1222 |
|---|---|---|
| UYUMLU | 767 | 771 |
| UYUMSUZ | 280 | 276 |
| UYUMLU-MERKEZE-DEVİR | 7 | 7 |
| ÖLÇÜLEMEDİ | 1 | 1 |

Onceki UYUMSUZ 280: duzelen **9** (BAYAT), kalan **271**; yeni bozulan **5**; toplam UYUMSUZ 276.

## Kalan + yeni UYUMSUZ siniflari

| sinif | satir |
|---|---|
| TASARIM | 129 |
| ARAC | 89 |
| VERI | 50 |
| PETEK-TASMA | 8 |

Gerekce kirilimi:

- TASARIM: isgal katmaninda: 106
- ARAC: degisim v:: 43
- ARAC: yalniz yabanci s: 32
- VERI: olay yerinde +N gunde hicbir el degisimi yok: 30
- VERI: zincir olay gununde degil N gunde degisiyor: 20
- TASARIM: antlasma: 17
- PETEK-TASMA: yerlesim d: 8
- ARAC: olay yeri yerlesime baglanamadi: 6
- TASARIM: antlasma gunu hukuki teyit; fiili devir zincirde N gun: 6
- ARAC: savas maddesi toprak:true ama olay yerinde +N gunde el degisimi yok: 6
- ARAC: isyan maddesi toprak:true ama olay yerinde +N gunde el degisimi yok: 2

## Yeni bozulanlar (1220'de UYUMLU/diger, 1222'de UYUMSUZ)

- m-017151 1916-08-07 TASARIM Osmanlı birlikleri Muş'u Rus işgalinden geri aldı: osmanli: değişim olay yerinden 415 km uzakta | isgal katmaninda (isg:) degisiyor, govde degismez: Muş
- m-017157 1916-08-25 TASARIM Muş yeniden Rus eline geçti: osmanli: yön olayın türüne ters/alan farkı <50 km² | isgal katmaninda (isg:) degisiyor, govde degismez: Muş
- m-017618 1921-01-01 TASARIM Burdur'un İtalyan işgalinin sona ermesi: tbmm-turkiye: değişim olay yerinden 570 km uzakta | isgal katmaninda (isg:) degisiyor, govde degismez: Burdur
- m-017153 1916-08-08 TASARIM Bitlis'in Rus işgalinden kurtarılması: osmanli: değişim olay yerinden 394 km uzakta | isgal katmaninda (isg:) degisiyor, govde degismez: Bitlis
- m-017143 1916-07-16 TASARIM Bayburt ve Gümüşhane'nin Rus işgali: osmanli: değişim olay yerinden 461 km uzakta | isgal katmaninda (isg:) degisiyor, govde degismez: Bayburt

## Duzelenler

- m-016899 1913-03-26 Edirne'nin Bulgarlara düşüşü (UYUMLU (±28 gün))
- m-006018 1180-01-01 Kütahya: Bizans (Doğu Roma) İmparatorluğu → Anadolu (Türkiye) Selçuklu Devleti (UYUMLU)
- m-017455 1919-04-29 Antalya'nın İtalyan işgali (UYUMLU (±9 gün))
- m-017621 1921-02-09 Antep savunmasının sonu — şehir on ay direndikten sonra Fransızlara bırakıldı (UYUMLU (±14 gün))
- m-015221 1836-01-01 Rusların Silistre'yi boşaltması (UYUMLU)
- m-017567 1920-07-08 Bursa'nın Yunan işgali (UYUMLU (±24 gün))
- m-017571 1920-07-20 Yunan ordusunun Doğu Trakya'yı işgali — Edirne ve Kırklareli (UYUMLU (±12 gün))
- m-017584 1920-08-29 Uşak'ın Yunan işgali (UYUMLU (±28 gün))
- m-014869 1821-01-01 Osmanlı-İran savaşı başladı — Kars ve Bayazıt'ın kaybı, Erzurum'un kuşatılması (UYUMLU (±3 gün))
