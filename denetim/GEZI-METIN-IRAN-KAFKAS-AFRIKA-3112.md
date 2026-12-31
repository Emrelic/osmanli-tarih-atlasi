# İran + Kafkasya + Mısır-Sudan + Kuzey Afrika — metin okuması, düzeltme hazırlığı, ikiz hükmü (LAB, 31.12.2026)

Genel koordinatör (MACAIR 27 ARALIK-B) görevi. Kare açılmadı, veri DEĞİŞMEDİ; taban origin/main (birleşik ağaç).
**Önceden okunmadığı teyit edildi:** LAB'ın kendi okumaları (orta-asya, sibirya-bozkir, guney/dogu-asya, bati-avrupa, italya,
anadolu, mezopotamya, suriye-filistin, arabistan) bu bölgeleri kapsamıyor; origin'deki öbür `GEZI-METIN-*` dalları
(amerika, balkan/doğu/orta/kuzey Avrupa, osmanli) da kapsamıyor; UMIT'in `GEZI-METIN-AFRIKA-3112.tsv`si yalnız bati/dogu/orta/
guney-afrika. İran'ı HAVVA haritada gezmişti, metin okuması yoktu.

## ① Okuma — `GEZI-METIN-IRAN-KAFKAS-AFRIKA-3112.tsv`
128 künyenin 1281 sonrası 2403 maddesi (iran 607, kafkasya 455, misir-sudan 591, kuzey-afrika 750) **OKUNDU**: 47 öbek,
tek seferde tek Sonnet ajanı (8 ajan sırayla). 660 ham → 604 tekil bulgu:
cift-app-gizler 158 (+12) · cift-ayni-devlet 122 (+17) · cift-farkli-devlet 36 (+4) · cift-eslesmedi 3 (+1) · celiski 18 (+42) ·
yer-tutucu-gun 45 (+6) · ic-not-gorunur 125 (+9) · anakronik-ad 0 (+6; Mısır'da 1867 öncesi "hidiv").

## ② Düzeltme hazırlığı — `DUZELTME-HAZIR-IRAN-KAFKAS-AFRIKA-3112.tsv` (298 satır, kimlikli, `eski` TAM metin)
| tür | HAZIR | KAYNAK-GEREKIR | YANLIS-ALARM | BORC |
|---|---|---|---|---|
| görünür iç not (kalıp cümleler dahil) | 145 | | | |
| yer tutucu gün | 59 | 4 | 7 | 15 |
| çelişki | 14 | 34 | 14 | |
| anakronik ad | 5 | | 1 | |
**Yeni kural uygulandı:** madde kaynağı akademik değilken (Vikipedi/Britannica ya da kaynaksız) önerilen gün/ay HAZIR değil
`BORC` (gün önerilmez, aday `BORC-LAB-3112.tsv`de). KAYNAK-GEREKIR 38 satır da borçta ("denenmedi").

## ③ İkiz hükmü — `IKIZ-HUKUM-IRAN-KAFKAS-AFRIKA-3112.tsv` (117 çift, tam metinden)
BIRI-SILINSIN 94 · AYRI-OLAY 15 · IKISI-KALSIN 5 · BELIRSIZ 3 (aynı kimlik: eşleme yanlış alarmı, m-026710, m-024117, m-010859).
Değişmez 2: silinen evrende, kalan evren dışı çift 0. 3+ küme 2. **LAB denetimi rastgele 12 çift → 12/12 kabul**
(Batum 1918, Paris 1857 AYRI, Sudan 1899, İncûlular 1338, Kaçar 1925, Zakafkasya 1922, Libya 1951, Kaçar 1750, Barsbay 1429 AYRI,
Rif 1926, Trablusgarp 1355, Tiris el-Garbiyye 1979).
