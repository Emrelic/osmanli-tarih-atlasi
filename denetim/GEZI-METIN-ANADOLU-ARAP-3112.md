# GEZI-METIN-ANADOLU-ARAP-3112 — anadolu + mezopotamya + suriye-filistin + arabistan metin okuması (LAB, 31.12.2026)

Genel koordinatör (MACAIR 27 ARALIK-B) payı ⑤. Kare açılmadı, kaynak araştırılmadı, veri değişmedi.
130 künyenin 1281 sonrası 1571 maddesi (devlet×madde satırı; Osmanlı'nın kendi maddeleri dahil DEĞİL — onu MAC madde
madde gezer) **OKUNDU**: 26 öbek, tek seferde tek Sonnet ajanı (4 ajan sırayla). Ölçütler öbür bölgelerle aynı
(`GEZI-METIN-ASYA-3112.md`, `GEZI-METIN-BATIAVRUPA-3112.md`); hicrî/mîlâdî çevirisinde ic_not'ta beyanlı seçim çelişki sayılmadı.

## Sonuç (436 ham satır → tekil 404)
| sınıf | kesin | ? |
|---|---|---|
| cift-app-gizler | 149 | 9 |
| cift-ayni-devlet (sitede görünür) | 97 | 6 |
| cift-farkli-devlet | 25 | 3 |
| cift-eslesmedi | 0 | 1 |
| celiski | 13 | 19 |
| yer-tutucu-gun (kaynakta gün/ay var) | 34 | 2 |
| ic-not-gorunur | 38 | 8 |
| anakronik-ad | 0 | 0 |

Bu bölgede çiftlerin çoğu (149) app'te zaten görünmez: beylik künyelerinin maddeleri `KRONOLOJI_<id>` dosyalarında
±30 gün içinde temsil ediliyor (`derinKronolojiBindir`). Cebel-i Lübnan 1873-1912 künye maddelerinde kaynak alanı açık
gün/ay verirken t 01-01 (yer tutucu kümesi).

**Bilinen sınır:** döküm betiği satır numarasını başlığın ilk 30 harfiyle bulur; aynı başlık önekini taşıyan iki madde
varsa `dosya_satir` yanlış satırı gösterebilir (ajan bir vaka bildirdi: `kronoloji_cok_1923_1945.js:362`). Düzeltmeden önce
satırı `kimlik` ya da t+b ile doğrulayın.

## `celiski` örneklemi: kesinlerden rastgele 10 (tohum 3112), veride sınandı → 10 DOĞRU · 0 YANLIŞ
| # | madde | hüküm | gerekçe |
|---|---|---|---|
| 1 | 1370 Memlük-Kıbrıs barışı (kronoloji_memluk.js:153) | DOĞRU | d Sis'in fethini (1375) "on beş yıl sonra" der; ara 5 yıl |
| 2 | 1837 Faysal b. Türkî Mısır'a (devletler.js:1938) | DOĞRU | 1839 maddesi Aralık 1838 der |
| 3 | 1570-07-02 Limasol (kronoloji_venedik_cambrai_1573.js:69) | DOĞRU | Lefkoşa kuşatması 25 / 27 Temmuz (Batı Avrupa'da da çıktı) |
| 4 | 1297 Pervâneoğlu Mehmed (kronoloji_cok_ince_anadolu_iran.js:153) | DOĞRU | ikiz madde "amcaoğlu", bu madde "yeğeni" |
| 5 | 1330 Demirhan Bey tahta (devletler.js:550) | DOĞRU | 1328 maddesi onu zaten bey gösterir; ic_not'ta çelişki beyanlı ama çözülmemiş |
| 6 | 1387 I. Murad'ın kızıyla evlilik (devletler.js:431) | DOĞRU | 1381 Nefîse Sultan maddesi evliliği önceden varsayar; ic_not Belleten 1378 der, beyanlı ama çözülmemiş |
| 7 | 1962-09-26 Yemen Arap Cumhuriyeti (kronoloji_sinir_halef_1923_2000.js:186) | DOĞRU | b "Sa'de cumhuriyete geçti", d "Sa'de kralcıların elinde kaldı" |
| 8 | 1925-12-22 Hicaz Krallığı sona erdi (kronoloji_cok_1923_1945.js:420) | DOĞRU | Abdülaziz'in Hicaz krallığı ilanı 10 Ocak / 8 Ocak 1926 |
| 9 | 1925-12-22 Cidde teslimi (kronoloji_sinir_halef_1923_2000.js:9) | DOĞRU | #8'in öbür ucu |
| 10 | 1424 II. İbrâhim Bey (devletler.js:434) | DOĞRU | başlık "40 yıllık", 1464 maddesi "37 yılı aşkın" |

Dört bölge birlikte: 34/40 doğru (%85). `?` olanlar sınanmadı.
