# BALKAN-DUZELTME-1208 — künye kronolojisi düzeltmeleri (8 Aralık 2026)

Dosya: `data/devletler.js` (yalnız kronoloji maddeleri). Dayanak: ham sayfa doğrulaması A ve B.
Her maddede `kaynak` (ad + URL) ve `ic_not` (eski, yeni, gerekçe) var. `node --check` temiz.
Koşturulmadı: denetle, paketle, damga, git. Yerleşim ve çeviri dosyalarına dokunulmadı.

## Uygulananlar (13)

Gözden geçirmede GERİ ALINDI (aşağıdaki tabloda duruyor ama veride YOK): m-025947 (iki sayfa aynı yayıncı,
tek tanık) ve m-029724 (tek ve hakemsiz kaynak). İkisi öneri olarak kalır.
m-028760: yeni gün 07.10.1908 ile yerleşim kırılması 05.10.1908 arasında 2 gün fark var (kapıda bakılmalı).
Türkçe metni değişen maddelerin çevirileri bayatlar; çeviri dosyalarına dokunulmadı.

| kimlik | eski → yeni | kaynak |
|---|---|---|
| m-021028 | 0864-01-01 → 0865-01-01 | TDV bulgaristan; Treccani Bulgaria |
| m-024192 | metin: "Kosova sonrası haraca bağlandı" → hâkimiyet Çirmen'den sonra kabul edilmişti | TDV kosova-savaslari, bayezid-i |
| m-024441 | metin: Smederevo'ya taşınma çıkarıldı (gün aynı) | TDV semendire, belgrad |
| m-024073 | metin: Vidin ölümden önce ayrılmıştı (gün aynı) | TDV vidin; Treccani |
| m-024252 | metin: galip Osmanlı, ardından Vidin alındı | TDV bayezid-i, vidin |
| m-024382 | 1414-01-01 → 1428-01-01; "ilk kez" çıkarıldı | TDV bosna-hersek; HE |
| m-025155 | 1538-09-14 → 1538-09-15 | TDV suleyman-i; Belleten 50/198 |
| m-028760 | 1908-10-06 → 1908-10-07 | TDV bosna-hersek; HE |
| m-028823 | 1912-10-08 → 1912-10-18 | HE balkanski-ratovi; EBSCO |
| m-028824 | 1912-10-08 → 1912-10-18 | HE balkanski-ratovi; EBSCO |
| m-025947 | 1696-01-01 → 1697-01-01; metin: Danilo'nun seçilmesi | HE (iki madde, tek yayıncı) |
| m-024610 | 1458-01-01 → 1478-01-01; metin: 12.500 filori | TDV dubrovnik; HE |
| m-024535 | metin: unvanı Friedrich vermedi, kendini ilan etti (gün aynı) | HBL; Premović; TDV |
| m-029200 | 1920-07-22 → 1920-06-22 | TDV milli-mucadele |
| m-029724 | 1943-09-30 → 1943-11-01; metin "askerî gerekler"; dizide sırası taşındı | Kovačević (TEK KAYNAK, hakemli değil) |

## Gün taşınmadı: yerleşim kırılmasıyla eşleşiyor (Değişmez 2)

- m-024441: kaynak ayı Ekim 1427 ("ekim ayı sonunda"); 1427-01-01'de Belgrad sirp-despotlugu → macaristan.
- m-024535: kaynak ayı Ekim 1448; 1448-01-01'de bosna-kralligi → hersek geçişleri (ek, seyrek, zincir64).

## Uygulanmayanlar

| kimlik / konu | gerekçe |
|---|---|
| m-024951 (Boğdan 1512) | Talimat gereği dokunulmadı. Öneri (karar Emre'de): maddeyi 1455/1456 tâbilik maddesine dönüştürmek. TDV: Eylül 1455'ten itibaren yılda 2000 altın; Guboğlu: 1456'dan başlayarak haraç. "1512 = 25 Ocak belgesi" bağı kurulmamalı |
| m-029763 (Alman idaresi sonu) | HE cümlesi çarpışmaların bitişini (Ocak 1945) tarihliyor, idarenin bitişini değil |
| m-024073 günü (1371-02-17) | Tek kaynak (Treccani); TDV bulgaristan ölümü 1365 gösteriyor |
| m-027127 (Mora 1821-04-06) | Tek kaynak (Sonyel); ikinci teyit gerekli |
| m-023997 (Zeta 1360) | TDV iskodra bağımsızlaşmayı tarihlemiyor |
| m-029149 (Saint-Germain) | Okunan metin azınlıklar antlaşması; yeni metin için Avusturya/Trianon antlaşması okunmadı. Mevcut metin şüpheli |
| m-025967 (Dubrovnik 1699, "Avusturya Dalmaçya'yı aldı") | TDV Avusturya, HE Venedik diyor; hakem kuralı sağlanmıyor (tek karşı kaynak). Başlık büyük olasılıkla yanlış: üçüncü kaynak aranmalı |
| m-024040 (Dubrovnik 1365) | TDV içinde iki görüş; gün kalabilir, değişiklik yok |
| Eflak 1417 haraçgüzarlık | 1394 / 1417 / 1419; hakem kaynak okunmadı |
| Eflak / Boğdan / Romanya 1859-02-05 | TDV 5 Şubat'ı Boğdan seçimine bağlıyor; Rumence akademik kaynak gerekli |
| Erdel 1570-08-16 (Speyer) | 16 Ağustos okunan sayfalarda yok; Aralık 1570 / 10 Mart 1571 onayı, karar gerekli |
| Zvonimir 1075-10-08 | 1076 yalnız HE; öteki sayfa tacı tarihlemiyor; hakem gerekli |
| m-024769 (Novi 1482) | 27/28 Ocak tek kaynak; HE 1483 diyor; yıl kalır |
| Karadağ 1918-11-26 | Gün kalır (doğrulamada değişiklik önerilmedi) |
| romanya-kralligi 1913-07-10 | Metin iki olayı tek güne yığıyor (savaş ilanı ve Dobruca); somut düzeltme kararı gerekli |
| parti1-3'teki öteki öneriler | Ham doğrulamadan geçmedi (yalnız WebFetch özeti / arama özeti) |

## Kapıdan önce bakılacaklar

- Çeviri dosyaları (`data/ceviri_*`) değişen metinlerde eski kalabilir.
- `data/paket_*.js` ve `data/kronoloji_sira.json` yeniden üretilmedi.
- Aynı olayların `devletler.js` dışındaki kopyaları (olaylar, kronoloji_*) taranmadı.
- Yerleşim kırılması 1908-10-05 (Bosna) ile m-028760'ın yeni günü 1908-10-07 arasında 2 gün fark var.
- Künye özetleri değiştirilmedi (ör. hersek "1448'de aldığı unvan").
