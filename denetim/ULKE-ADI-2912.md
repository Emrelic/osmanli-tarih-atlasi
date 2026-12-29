# Haritadaki ülke adları · 29.12.2026 (Emre: "o yıllarda o ülkenin adı ne ise o yazmalı")

Ölçüm: `node arac/ulke_adi_olc.js` → `ULKE-ADI-2912.tsv` (kimlik · etiket · f · t · süre · yerleşim ·
künyeler · ad_donem · aday). Etiket mantığı `js/app.js`'ten kesilip aynen çalıştırılır.
"Aday" bir İŞARETTİR, hata hükmü değildir: `UZUN` ve `PARANTEZ` adayların çoğu doğru addır.

Aday satır 911 → 880 · aday kimlik 858 → 832. Düzeltilen: 30 künye, 49 `ad_donem` dilimi, 46 yeni ad metni
(çeviri kuyruğuna düşer, çevrilmedi). Tarayıcıda, `denetle` ile ve yayın kapısında SINANMADI.

## Düzeltilen
- Kaynaklı ad/dönem: Habsburg (1804, 1867) · Kutsal Roma-Cermen · Altın Orda · Napoli / İki Sicilya (1816) ·
  Polonya (1320) · Adal / Harar (1520) · Yugoslavya (1929) · Suûdî III (1921, 1926) · Macaristan (1920) ·
  Qing (1636) · Saksonya · Bavyera · Baden · Württemberg · Hannover · Savoya (1416).
- Yalnız etiketten ileri tarihli dizin notu kaldırıldı (ad aynı): BAC, Gine-Bissau, Martinik, Guadeloupe,
  Bhutan, Uganda, Suriye AC, Irak C, Laos, Maldiv, K. ve G. Rodezya, Newfoundland, Komorlar.

Kaynakların okunma düzeyi: TDV, Hummel (ECCP), Deutsche Biographie (53394, 56990, 56995, 49226) ve Treccani
sayfaları açılıp ilgili cümle okundu. Saksonya 6.1.1423 (sfz53021), Bavyera 1623 ve 1806 (sfz70660, 59371)
ile 8 Aralık 1816 (Treccani «Sicilia») yalnız ARAMA ÖZETİNDEN; `kaynak:`ta "(arama özeti)" ya da BEYANLI.

## Değiştirilmeyen (ad o yıllarda geçerli sayıldı; ayrıca kaynak okunmadı)
Osmanlı ("Osmanlı") · İran (Safevî İran, Afşâr, Zend, Kaçar, İran) · Venedik · Moskova · Rusya · Lehistan-Litvanya ·
İspanya · Fransa · İsveç · Hollanda · Portekiz · Memlûk · Cenova · Macaristan (1527 öncesi) · Papalık · Bizans.

## Başka dalda (dokunulmadı): `postit-kasa-2912e`
İngiltere 927-1707, Timurlu, Sırbistan 1372-1402, Arakan 1433'e dek. main'e girmeden ölçüm eski adı gösterir.

## Kalan adaylar (öncelik sırasıyla)
1. `avusturya` 1918-11-12 → 1919-09-10 "Avusturya (Habsburg)": monarşi bitmiş; o anahtarda yaşayan künye yok.
   Öneri: gövde `avusturya-cumhuriyet`e geçsin (veri) ya da boya adı "Avusturya" olsun (renkler.py, koşu sonrası).
2. Sırbistan 1346-1371 çarlık dönemi ayrılmadı (künye KASA dalında).
3. `meysur` "Sultanlığı (Haydar Ali / Tipu Sultan)" 1610'dan yazılıyor: krallık/sultanlık ayrımı, kaynak okunmadı.
4. Etikette ileri tarih/dizin notu kalanlar: Kartli ("1762'den Kartli-Kaheti"), Mecklenburg, Tahiti
   ("→ Pomare"), Māori, İzlanda ve `→` taşımayan öteki parantezliler (TSV `PARANTEZ`).
5. Şüpheli, yerleşik ad sayıldı: "İkinci Bulgar İmparatorluğu" · "Rusya" (1547-1721 Çarlık) ·
   "Moskova Knezliği" (büyük knezlik) · "İsveç Krallığı (Kalmar Birliği Öncesi ve Dönemi)".
6. Aborijin toplulukları (8 kayıt): künye 1901/1825'te bitiyor, gövde 2000'e dek sürüyor (`OMUR_DISI`):
   ad sorunu değil, künye ömrü ile harita dönemi uyuşmazlığı.
7. Küçük artıklar: Altın Orda 1502-01→03 ve Macaristan 1918-11-11→16 boya adına düşüyor.
8. Kalan `UZUN`/`COK_CAG` satırları tek tek TARANMADI (TSV'de ağırlığa göre sıralı).

## Sömürge ve ortak boya anahtarı
Aynı anahtarı paylaşan sömürgeler (ör. `ingiltere`, `portekiz`, `ispanya`) tek gövdedir; gövde hangi
sömürge olduğunu taşımaz, o yüzden etiket ana devletin adıdır. Bu anakronizm değildir, yalnız ayrıntı azdır.
Ana devletin `ad_donem`i bu gövdelerde de işler. Koloni adı yazmak için `js/app.js` yetmez: ya üretimde
ayrı boya anahtarı (koşu) ya da gövde-içi yerleşime bakan bir etiket katmanı gerekir. `js/app.js` değiştirilmedi.
