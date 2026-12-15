# LAB — "kavram ve düşünce" ek okuma, parti 3 (15.12.2026)

Dosya: `data/ekokuma_kavram_lab_1215c.js` (`window.EKOKUMA_KAVRAM_LAB_1215C`), 77 kart; hepsi `tur:"kavram"`, `yayin_adayi:false`.
Görev listesi 80 kavram (psikoloji 10, antropoloji 15, sosyoloji 12, felsefe/hukuk 9, teoloji 8, ekonomi 21 + Osmanlı/modern 5).
Her `olay` madde kimliğinden betikle kuruldu. Üç dosyada (pilot 8 + parti 2 40 + parti 3 77 = 125 kart) kimlik çakışması yok;
tek maddeye iki kart: m-011382 (Kalvinci kader + Weber tezi, bilinçli).
Yükleyici borcu (KASA): `ekokuma_kavram_lab_1215c` → js/app.js `_EKOKUMA_DOSYA_ADLARI` + index.html `<script>`.

## Yerleştirme: 80 → 77 yerleşti, 3 yerleşemedi
Yerleşemedi (kaynak okunamadı / bağ kurulamadı; zorlama yok):
- Binyılcılık ve bilişsel uyumsuzluk (Festinger) — m-015513 Taiping: Festinger okundu, Taiping'e dair akademik kaynak yok
  (DergiPark 8, Europe PMC 3 sorgu). Not: kaynakta örnek Sabatay Sevi; atlasta Sabatay maddesi bulunamadı.
- Demiryolu ve sanayileşme — m-015217: Almanya için hakemli tam metin bulunamadı (Fremdling, Fogel okunmadı).
- Kapitalizm ve kölelik (Williams tezi) — m-015446: tam metin hakemli kaynak yok (Drescher, Solow, Inikori okunmadı).
G1'de ilk denemede yazılamayan 6 kavram ve G2/G6'dan 3 kavram yeniden denendi (R grubu): 8'i karta dönüştü.

## Kalite düzeltmeleri (parti 2, `lab-kavram-1215b` @c0b50f78c)
SEP copernicus/spinoza/newton/galileo §5/rights-human §4 parça parça tam okundu, 5 kart yeniden yazıldı. Yalnız özete dayanan
3 kart (merkantilizm, Sanayi Devrimi, Keynes) tam metin PDF'iyle yeniden yazıldı. Yerleşemeyen 3 kavram (anonim şirket/borsa,
Tahıl Yasaları, mali devrim) Gelderblom–Jonker 2004, Irwin 1989, North–Weingast 1989 tam metinleriyle kart oldu. Parti 2: 40 kart.

## Ölçüm (alt ajan tokeni; süreler ajan başına, 2 paralel)
| grup | kavram | kart | token | süre |
|---|---:|---:|---:|---:|
| G1 psikoloji | 10 | 4 | 136.669 | 10 dk 49 sn |
| G2 antropoloji | 10 | 8 | 257.725 | 27 dk 12 sn |
| G3 antropoloji+sosyoloji | 10 | 10 | 252.685 | 14 dk 57 sn |
| G4 sosyoloji+felsefe | 10 | 10 | 236.495 | 12 dk 2 sn |
| G5 felsefe/hukuk+teoloji | 10 | 10 | 289.356 | 17 dk 56 sn |
| G6 teoloji+ekonomi | 10 | 9 | 219.167 | 14 dk 57 sn |
| G7 ekonomi | 10 | 8 | 189.976 | 15 dk 51 sn |
| G8 ekonomi+Osmanlı | 10 | 10 | 292.558 | 12 dk 49 sn |
| R yeniden deneme | 9 | 8 | 268.930 | 16 dk 37 sn |
| **parti 3 toplam** | 80 | **77** | **2.143.561** | ~1 sa 15 dk duvar |
| D düzeltme (parti 2) | 11 | 11 | 281.815 | 12 dk 40 sn |
Yerleşen kart başı **~27.800** token (parti 2: 26.600; pilot: 33.600). LAB ana oturumunun koordinasyonu ölçülmedi.
Yöntem değişikliği: Chrome yerine curl + pdftotext (DergiPark açık PDF, SEP HTML) ve Europe PMC REST; WebSearch kotası G6'da doldu.
Taranmış PDF'ler Windows OCR betiğiyle (scratchpad) okundu; OCR hatası olabileceği ilgili ic_not'ta yazılı.

## Kalite uyarıları (ayrıntı her kartın ic_not'unda)
- Çoğu kartta kuramcıların kendi eserleri (Gellner, Anderson, Brenner, Mises/Hayek, Weber, Braude, Bloch, Allport, Le Bon…)
  okunmadı; görüşler okunan hakemli makalenin aktarımıyla, aktarana atfedilerek yazıldı.
- Zayıf yerleştirme (kaynak maddeyi anmıyor, bağ kavramsal): Weber/Kalvinizm m-011382, Süveyş m-015938, Marx/Kanlı Pazar
  m-016673, 14 Nokta m-034369 (SEP self-determination yok → secession), Napolyon/karizma m-014474, önyargı/Nürnberg m-034441,
  kalabalık/Bastille m-014105, propaganda/Ems m-034219.
- Kart dayanağı tek makale: Mesta, Hayalet Dansı (edebiyat eleştirisi), Waitangi, Kolomb değişimi, Aşoka, kalabalık psikolojisi.
- Hakemlik doğrulanmadı: Ömeroğlu (Kırıkkale Hukuk Mecmuası 2026); Velde (Chicago Fed çalışma kâğıdı) çalışma kâğıdı olarak yazıldı.

## Atlas maddeleriyle çelişkiler (deftere — hakem LAB'de yapılmadı)
- m-002566 Khri Srong lde btsan saltanat başı: atlas 742; Bağır (Trabzon İlahiyat 9/2, 2022) 755.
- m-000136 Cöser: atlas MÖ 2686 (Shaw); Kurhan (Belleten 58/221, 1994) MÖ ~2815 (konvansiyon farkı; atlas Shaw'a bağlı).
- m-000139 Gılgameş/Uruk: atlas MÖ ~2600; Bottéro aktarımı MÖ ~2650.
- m-006839 "Ahi Evran'ın esnaf teşkilatını kurması": TDV FÜTÜVVET (Ocak) "kurucu olmamakla beraber".
- m-016086 Mısır Düyûn: Özçelik 2023 aynı makalede 2 Mart ve 2 Mayıs 1876; kart 2 Mayıs'ı yazdı.
- m-007059 Mevlânâ–Şems: atlas 1244-01-01, TDV 29 Kasım 1244 (Eflâkî) — BORÇ olarak koordinatöre bildirildi.

## BORÇ (okunmadı)
Heckscher (merkantilizm) · Ricardo (karşılaştırmalı üstünlük) · Schonhardt-Bailey (Cloudflare) · Petram · Fremdling/Fogel ·
Drescher/Williams · Barkan Belleten fiyat makalesi · Eichengreen–Temin (NBER 403) · Nunn–Qian 2010 (AEA 403) · Bottéro 2005
(taranmış PDF) · Rudé · Wawro (Ems) · Taiping akademik kaynağı · Bloch, Feudal Society · Braude 1982 · klinik hibakuşa literatürü.
