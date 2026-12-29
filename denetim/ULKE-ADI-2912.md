# Haritadaki ülke adları · 29.12.2026 (Emre: "o yıllarda o ülkenin adı ne ise o yazmalı")

Ölçüm: `node arac/ulke_adi_olc.js` → `ULKE-ADI-2912.tsv`; hükümler `ULKE-ADI-2912-KARAR.tsv`
(TSV'nin `karar` sütunu). Etiket mantığı `js/app.js`'ten kesilip aynen çalıştırılır.
Çakışma: `--cakisma` (19 çift, hepsi aynı devletin iki gövdesi/anahtarı).

İki turda 43 künye, 75 `ad_donem` dilimi, 69 yeni ad metni (çeviri kuyruğuna düşer, çevrilmedi).
Aday satır 911 → 567; düşüşün büyük kısmı parantezlerin etiketten kalkmasıdır (`PARANTEZ` işareti).
Tarayıcıda, `denetle`, `paketle`, damga ve yayın kapısıyla SINANMADI.

## Kod (`js/app.js`)
`_etiketYalin`: harita etiketinde parantezli dizin notu yazılmaz. Dizin ve paneller tam adı gösterir.

## İlk 150 kimlik (ağırlık sırasıyla)
55 düzeltildi (çoğu yalnız parantez) · 1'i KASA dalında · 3'ü kaynak okunarak geçerli (İspanya, Hollanda,
İsveç) · **88'i "geçerli" ama ayrıca kaynak okunmadı (yargı)** · 3'ü kaynak bulunamadı/okunmadı:
Çin Cumhuriyeti (10.10.1911 başlangıcı), Joseon (1897-1910 Kore İmparatorluğu), Nepal (1768 öncesi).

## Sırbistan 1346-1371 — ÖNERİ (künye KASA dalında, dokunulmadı)
`sirbistan-nemanjic` `ad_donem`e, KASA'nın 1372 diliminden önce:
`{f:"1346-01-01", t:"1372-01-01", ad:"Sırp Çarlığı", kaynak:"TDV İslâm Ansiklopedisi «Sırbistan»: Duşan 1331-1346 kral, 1346-1355 çar; yalnız yıl"}`
TDV 1355 sonrasını "parçalanma" diye anlatır; 1355-1371 (V. Uroş) için çar unvanı ayrıca okunmadı.

## Başka dalda: `postit-kasa-2912e`
İngiltere 927-1707, Timurlu, Sırbistan 1372-1402, Arakan 1433'e dek.

KASA'nın gezide gördükleri, ölçüm (node; tarayıcı değil), `git merge-tree` ile birleşik hâl, çatışmasız:
| gün | bu dal tek başına | KASA ile birleşik |
|---|---|---|
| Timurlu 1386, 1401 | Timurlu valiliği | Timurlu Devleti |
| Sırbistan 1386, 1392 | Sırbistan Krallığı | Sırbistan |
| Arakan 1404 | Arakan Krallığı | Arakan Krallığı |
| Savoya 1349 | Savoya Kontluğu | Savoya Kontluğu |

Yani dördü için ek düzeltme gerekmiyor; Timurlu ve Sırbistan KASA dalı main'e girince düzelir.

## Beyanlar ve çelişki
- Rusya imparatorluk unvanı: Treccani 20 Ekim 1721; yaygın 22 Ekim (Jülyen). Atlas 31 Ekim (20 + 11). İkinci kaynak okunmadı.
- İki Sicilya: Treccani DdS «l. 22 dic. 1816» ↔ 8 Aralık 1816 unvan (Enciclopedia Italiana). 8 Aralık seçildi.
- Arjantin 1826-1862 resmî adları okunmadı: yalın "Arjantin".
- Yalnız yıl: Moskova 1328, Meysur 1760, Malta 1530, Kolombiya, Batav 1806 vb. (`ad_donem_not`).

## Kalanlar
1. Toskana 1801-1807 (Etruria Krallığı): sayfa açılmadı.
2. `/` ya da `—` taşıyanlar: Koch Bihar, Rarotonga, Mixtek, Gwynedd, Agadez, Kalachuri, Kevkev, Çaulukya, Negroponte.
3. Aborijin toplulukları (8 kayıt): künye 1901/1825'te bitiyor, gövde 2000'e dek sürüyor (`OMUR_DISI`).
4. 151. sıradan sonraki `UZUN`/`COK_CAG` kimlikleri taranmadı.

## Sömürge ve ortak boya anahtarı
Gövde hangi sömürge olduğunu taşımaz; etiket ana devletin adıdır (anakronizm değil, ayrıntı azlığı).
Koloni adı için üretimde ayrı boya anahtarı ya da yerleşime bakan bir etiket katmanı gerekir.
