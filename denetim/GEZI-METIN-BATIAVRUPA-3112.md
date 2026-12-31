# GEZI-METIN-BATIAVRUPA-3112 — bati-avrupa + italya metin okuması (LAB, 31.12.2026)

Genel koordinatör (MACAIR 27 ARALIK-B) payı ①. Kare açılmadı, kaynak araştırılmadı, veri değişmedi.
118 künyenin 1281 sonrası 3036 maddesi (devlet×madde satırı) **OKUNDU**: 59 öbek, tek seferde tek Sonnet ajanı
(10 ajan sırayla). Ölçütler Orta Asya/Asya elemesiyle aynı (`GEZI-METIN-ASYA-3112.md`): çift aynı/farklı devlet ayrı,
app'in gizlediği çift ayrı, köşeli etiket ve yerleşim-listesi kalıpları tek sistematik bulgu, `yer-tutucu-gun` yalnız
maddenin kendi alanında açık gün/ay varken ("Ocak YYYY" → 01-01 meşru, komşu olayın günü sayılmaz).

## Sonuç (916 ham satır → tekil 797)
| sınıf | kesin | ? |
|---|---|---|
| cift-ayni-devlet (sitede görünür) | 314 | 31 |
| cift-app-gizler | 14 | 2 |
| cift-farkli-devlet | 88 | 11 |
| cift-eslesmedi | 8 | 2 |
| celiski | 14 | 35 |
| yer-tutucu-gun (kaynakta gün/ay var) | 36 | 10 |
| ic-not-gorunur | 177 | 45 |
| ic-not-gorunur-sistematik | 1 (2 satır) | |
| anakronik-ad | 4 | 4 |

`ic-not-gorunur`ün çoğu detayda kaynak atfı ("TDV'ye göre", "Lavisse'e göre", "CMH III"). Anakronik ad örnekleri:
1422/1439 "Büyük Britanya", Lunéville başlığında "Almanya İmparatorluğu".

## `celiski` örneklemi: kesinlerden rastgele 10 (tohum 3112), veride sınandı → 8 DOĞRU · 2 YANLIŞ
| # | madde | hüküm | gerekçe |
|---|---|---|---|
| 1 | 1497-02-07 Kibirler Ateşi (kronoloji_italya.js:669) | DOĞRU | d "bir yıldan az sürede idam"; idam 1498-05-23 (15 ay) |
| 2 | 1570-07-04 Tuzla çıkarması (kronoloji_venedik_cambrai_1573.js:81) | DOĞRU | Lefkoşa kuşatması bir maddede 27, ötekinde 25 Temmuz |
| 3 | 1458-05-11 Cenova Fransa'ya (kronoloji_italya_sehir.js:329) | DOĞRU | 1435 maddesi "yirmi altı yıl" der, ara 23 yıl |
| 4 | 1929-02-11 Lateran onayı (kronoloji_sinir_nokta3.js:25) | DOĞRU | başlık onay değişimi (7 Haziran), t imza günü |
| 5 | 1281 Mantua (Gonzaga) (kronoloji_sinir_antik_roma.js:252) | DOĞRU | aynı listede Gonzaga 1328-08-16'da Bonacolsi'yi deviriyor |
| 6 | 1946-06-18 İtalya cumhuriyet (kronoloji_sinir_halef_1923_2000.js:70) | DOĞRU | d "Umberto Temmuz'da terk etti"; 1946-06-13 maddesi 13 Haziran |
| 7 | 1607-07-18 Foix (kronoloji_sinir_nokta2.js:36) | DOĞRU | d Béarn ve Aşağı Navarra'yı sayar; künye m-025487 "Béarn ve Navarra hariç" |
| 8 | 1461-03-09 Cenova cumhuriyeti (kronoloji_italya_sehir.js:409) | DOĞRU | "aynı yıl Amasra"; Amasra maddeleri 1459-06-20 |
| 9 | 1913 Zabern (devletler.js:17800) | YANLIŞ | "1913 sonu" yıl hassasiyeti; 01-01 kuralın yer tutucusu, çelişki değil |
| 10 | 1669-09-27 Kandiye (devletler.js:420) | YANLIŞ | 6 Eylül anlaşma, 27 Eylül teslim; ic_not'ta çelişki zaten beyanlı |

Üç bölge birlikte: 24/30 doğru (%80). `?` olanlar sınanmadı.
