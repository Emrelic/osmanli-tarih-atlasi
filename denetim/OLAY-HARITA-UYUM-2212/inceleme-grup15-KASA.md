# OLAY-HARİTA UYUM — grup 15 (Endonezya, Malezya, Filipinler, Timor) · KASA, 23 Aralık 2026

Damga: **KOŞU ÖNCESİ** (son koşu çıktısı, `coz-c` ile; bu ağaçta, KASA'da). Veriye yazılmadı.

## Ölçüm
67 madde: **UYUMLU 54** (3'ü ±gün payıyla) · **UYUMSUZ 12** · **ÖLÇÜLEMEDİ 1**. Tablo `grup15.tsv`.
UYUMLU satırlar tek tek okunmadı. 67 maddenin 29'u `YYYY-01-01`.
Kapsam: `arac/olay_harita_uyum.py` GRUPLAR'a `grup15` eklendi. Avrupa `hollanda`sı ve Papua Yeni Gine kapsam dışıdır.

## UYUMSUZ 12 — sınıflar
GERÇEK-ZİNCİR 4 · TASARIM 4 · BELİRSİZ 3 · ARAÇ 1 · GERÇEK-GÜN 0 · BAYAT 0.

| Madde (kimlik, gün) | Sınıf | Bulgu | Düzeltme adayı |
|---|---|---|---|
| ASYA[11] m-009003 Malaka 1396-01-01 | GERÇEK-ZİNCİR | Künye ve madde 1396; yerleşim `Malaka` ve harita gövdesi 1400-01-01'de başlıyor. Künye 18.12'de 1396'ya alınmış, yerleşim kalmış. | Yerleşim `Malaka` f ile künye/madde aynı yıla getirilsin (yıl çelişkili, aşağıda). |
| ASYA[25] m-010829 Sunda Kalapa 1527-01-01 | GERÇEK-ZİNCİR | `Batavia (Cakarta)` zinciri 1619-05-30'da başlıyor; 1527-1619 Cayakarta dönemi yok. | Zincire önceki dönem eklensin (sunda-pajajaran, sonra banten-sultanligi → 1619-05-30), kaynakla. Gün için aşağıya bak; madde günü değiştirilmesin. |
| ASYA[39] m-011747 Mataram 1585-01-01 | GERÇEK-ZİNCİR | Künye f 1585 (TDV cava); yerleşimlerde demak → mataram geçişi 1587-01-01, harita gövdesi de 1587. | Orta/Doğu Cava zincirlerinde 1587 → 1585 kararı; demak künyesi t=1587 ve ASYA[38] ile birlikte ele alınmalı (tek başına kaydırılmaz). |
| ASYA[92] m-017154 Timor protokolü 1916-08-17 | GERÇEK-ZİNCİR | `Maucatar` geçişi 1916-01-01 (yıl). Madde günü kendi beyanıyla tek kaynaklı (IBRU Deeley); bu turda PDF 404, teyit edilemedi. | İkinci kaynakla teyitten sonra yerleşim günü 1916-08-17. Ayrıca `taraflar` `portekiz` yerine `portekiz-timor`. |
| ASYA[28] m-011209 Bentem bağımsız 1552 | TASARIM | Bentem zaten 1527'den `banten-sultanligi`; Demak tâbiliği gövdede yok, renk değişmez. | İstenirse künyede `tabi:`; ya da madde `toprak` işareti gözden geçirilsin. |
| NOKTA2[90] m-016556 Kawit ilanı 1898-06-12 | TASARIM | İlan fiilî hâkimiyet değiştirmiyor; `Malolos` dönemi 1899-01-23'te başlıyor (künye f 1898-06-12 ile ayrışık). | Gün: LoC FRD (countrystudies.us/philippines/14.htm) "June 12, 1898" diyor; `kaynak:` bununla yenilenebilir (tek kaynak). |
| HALEF_1923_2000[62] m-018521 Sarawak 1946-07-01 | TASARIM | `sarawak-tac-kolonisi` `sarawak-brooke` boyasıyla çiziliyor; 1 Temmuz'da görünür değişim yok. Araçtaki -3830 km² 15 Temmuz sınırından. | Gerekmez. |
| MARITIM_1115B[2] m-004729 Chola-Kedah 1068 | TASARIM | `tur: sefer`, kalıcı sahip değişimi yok. | `toprak:true` gözden geçirilsin. |
| ASYA[22] m-010746 Bentem 1522-01-01 | BELİRSİZ | Zincirde Demak safhası yok; sunda → banten 1527-06-22. Madde (TDV bentem) 1522. ASYA[25] ile de gerilimli. | Hakem araştırması (ÇELİŞKİ). |
| ASYA[27] m-010877 Cohor 1530-01-01 | BELİRSİZ | Künye/yerleşim 1528, madde ~1530 (TDV'den dolaylı); künye `ic_not_f` çelişkiyi zaten beyan ediyor. | Teyit çıkarsa künye + 7 yerleşim penceresi birlikte. `odak_yer` Siak yerine `Johor` olmalı. |
| ASYA[38] m-011635 Demak 1578-01-01 | BELİRSİZ | Madde 1578, künye t ve yerleşimler 1587. `d` metni 1578'i dayandırmıyor ("kısa süre sonra"). | TDV demak yeniden okunsun (bu makineden 403). |
| ASYA[84] m-016763 Bangkok 1909-07-09 | ARAÇ | `ingiliz-malaya` 8.602 → 47.441 km² 1909-07-10'da (+1 gün). Araç yalnız en yakın sınıra (07-09) bakıp duruyor (`break`). | Araç: penceredeki bütün sınırlar denensin (bu turda değiştirilmedi; öteki grupların sayısı da etkilenebilir). |

## ÖLÇÜLEMEDİ 1
HALEF_1923_2000[182] m-018690 Malezya 1963-09-16: **ARAÇ**. `malezya` gövdesi `ingiliz-malaya` boya anahtarında; araç künye `id` ile arıyor.

## ÇELİŞKİ adayları (deftere işlenmedi)
1. Malaka kuruluşu: 1396 (TDV malezya) · 1390'ların ortası (TDV malaka) · 1402 (TDV endonezya) · c.1400 (Ricklefs) · 1403 (Coedès). Kaynak: madde `ic_not`.
2. Bentem'in alınışı: 1522 (madde, TDV bentem) ↔ 1527 (künye, yerleşim).
3. Sunda Kelapa günü 22 Haziran 1527 (künye `banten-sultanligi` f, yerleşim `Banten`, `Cirebon`): akademik dayanağı **doğrulanmadı**. Web aramasında yalnız ansiklopedi/blog düzeyi sonuçlar günün modern bir seçim olduğunu söylüyor; bunlar kaynak sayılmaz.
4. Cohor kuruluşu 1528 ↔ ~1530.
5. Demak'ın sonu 1578 (madde) ↔ 1587 (künye).
6. Mataram başlangıcı 1585 (TDV, künye) ↔ 1587 (yerleşimler).

## Kural ihlali adayı (Vikipedi `kaynak:` alanında)
HALEF_1923_2000[55], [56], [57] (Malaya Birliği / Straits, 1946-04-01; yanında Britannica ve Hansard) ve [60] (Surakarta, 1946-06-16; yanında hukumonline ve UII). Vikipedi adresi çıkarılmalı, kalan kaynaklar ayrıca okunmalı.
NOKTA2[90] `kaynak:` alanı ham okunmamış arama özetine dayanıyor.

## Okunamayan / okunmayan
TDV (bu makineden 403, denenmedi) · IBRU Deeley PDF (404) · Toyo Bunko PDF (yönlendirme izlenmedi) · Guillot, Archipel (aramada bulunamadı).
