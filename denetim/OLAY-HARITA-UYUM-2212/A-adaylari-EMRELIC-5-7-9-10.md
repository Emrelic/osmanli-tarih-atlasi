# Olay-harita uyum: grup 5, 7, 9, 10 (EMRELİC, 23 Aralık 2026) — KOŞU ÖNCESİ bakıştır

Araç: `arac/olay_harita_uyum.py --grup grupN` (regex'ler aracın GRUPLAR sözlüğünde). Eski harita; derin araştırma yok, **koşu sonrası yeniden koşulacak**. Veriye yazılmadı.
Sınıflar mekanik atanmıştır (model yok); kaynak okunmadı.

| Grup | madde | UYUMLU | UYUMSUZ | B gün | ARAÇ | YÖN | DEĞİŞİM-YOK | TÜR |
|---|---|---|---|---|---|---|---|---|
| grup5 | 111 | 89 | 21 | 10 | 0 | 0 | 2 | 9 |
| grup7 | 132 | 112 | 18 | 7 | 0 | 3 | 3 | 5 |
| grup9 | 203 | 167 | 36 | 7 | 1 | 9 | 4 | 15 |
| grup10 | 117 | 90 | 27 | 5 | 2 | 11 | 5 | 4 |

## Sınıf anlamları
- **B**: yer tutucu gün (YYYY-01-01): madde günü kaynaklı değil → veri/gün işi (GERÇEK, kaynak gerekir)
- **ARAC**: yer adı çözümü >300 km uzak: aracın yer çözümü (ARAÇ)
- **YON**: dönem gövdesi pencerede değişiyor ama yön olayın türüne ters: madde devleti/türü yanlış seçilmiş olabilir ya da motor (TASARIM/A?)
- **DEGISIM-YOK**: toprak olayı ama pencerede hiç gövde değişimi yok: zincirde değişim eksik (GERÇEK) ya da harita bayat (BAYAT) — koşu sonrası yeniden ölçülmeli
- **TUR**: olay türü toprak değişimi değil (antlaşma/kuruluş/son/diplomasi…): araç yanlış alarmı ya da dönem sınırı beklenmiyor (TASARIM)

## grup5 — 21 UYUMSUZ

| sınıf | anahtar | gün | devlet | tür | alan km² | yakınlık km | yer |
|---|---|---|---|---|---|---|---|
| B | OLAYLAR_ORTACAG_ITALYA_DOGU_AVRUPA[126] | 1237-01-01 | livonya-tarikati | birlesme | 0 |  | ad:Riga |
| B | KRONOLOJI_SINIR_AVRUPA_ORTA[0] | 1348-01-01 | polonya-erken | antlasma | 0 |  | yer_kon |
| B | KRONOLOJI_SINIR_AVRUPA_ORTA[3] | 1408-01-01 | litvanya-buyuk-dukalik | antlasma | 0 |  | yer_kon |
| B | KRONOLOJI_SINIR_AVRUPA_ORTA[5] | 1479-01-01 | macaristan | antlasma | 0 |  | yer_kon |
| B | KRONOLOJI_SINIR_AVRUPA_ORTA[7] | 1494-01-01 | moskova | antlasma | 0 |  | yer_kon |
| B | KRONOLOJI_SINIR_AVRUPA_ORTA[11] | 1514-01-01 | moskova | toprak-kazanc | 0 |  | ad:Smolensk |
| B | KRONOLOJI_SINIR_AVRUPA_ORTA[14] | 1537-01-01 | litvanya-buyuk-dukalik | antlasma | 0 |  | yer_kon |
| B | KRONOLOJI_SINIR_AVRUPA_ORTA[15] | 1563-01-01 | rusya | toprak-kazanc | 0 |  | yer_kon |
| B | KRONOLOJI_SINIR_AVRUPA_ORTA[17] | 1579-01-01 | lehistan | toprak-kazanc | 0 |  | yer_kon |
| B | KRONOLOJI_SINIR_ONCE1281_GERIYE[346] | 1772-01-01 | habsburg | toprak-kazanc | 0 |  | ad:Haliç |
| DEGISIM-YOK | KRONOLOJI_SINIR_LUBLIN_1569[0] | 1569-03-05 | polonya-erken | toprak-kazanc | 0 |  | yok |
| DEGISIM-YOK | KRONOLOJI_SINIR_AVRUPA_ORTA[60] | 1920-08-31 | polonya | toprak-kazanc | 0 |  | yer_kon |
| TUR | KRONOLOJI_SINIR_AVRUPA_ORTA[1] | 1398-10-12 | litvanya-buyuk-dukalik | antlasma | 0 |  | yer_kon |
| TUR | KRONOLOJI_SINIR_AVRUPA_ORTA[2] | 1404-05-23 | polonya-erken | antlasma | 0 |  | yer_kon |
| TUR | KRONOLOJI_SINIR_AVRUPA_ORTA[4] | 1435-12-31 | polonya-erken | antlasma | 0 |  | yer_kon |
| TUR | KRONOLOJI_SINIR_AVRUPA_ORTA[9] | 1508-10-08 | litvanya-buyuk-dukalik | antlasma | 0 |  | yer_kon |
| TUR | KRONOLOJI_SINIR_AVRUPA_ORTA[13] | 1522-09-14 | moskova | antlasma | 0 |  | ad:Smolensk |
| TUR | KRONOLOJI_SINIR_AVRUPA_ORTA[19] | 1686-05-16 | lehistan | antlasma | 0 |  | ad:Moskova |
| TUR | KRONOLOJI_SINIR_AVRUPA_ORTA[21] | 1773-09-30 | lehistan | antlasma | 0 |  | ad:Varşova |
| TUR | KRONOLOJI_SINIR_AVRUPA_ORTA[29] | 1817-11-11 | prusya | antlasma | 0 |  | ad:Varşova |
| TUR | KRONOLOJI_SINIR_AVRUPA_ORTA[66] | 1921-04-30 | polonya | antlasma | 0 |  | ad:Minsk |

## grup7 — 18 UYUMSUZ

| sınıf | anahtar | gün | devlet | tür | alan km² | yakınlık km | yer |
|---|---|---|---|---|---|---|---|
| B | OLAYLAR_ORTACAG_BEKLEYEN_ACIK[43] | 0962-01-01 | sicilya-emirligi | toprak-kazanc | -1675 | 2344 | ad:Taormina |
| B | OLAYLAR_ORTACAG_BEKLEYEN_ACIK[82] | 1073-01-01 | amalfi-cumhuriyeti | toprak-kayip | 0 |  | ad:Amalfi |
| B | KRONOLOJI_SINIR_ITALYA_1115B[4] | 1295-01-01 | rimini-malatesta | siyaset | 0 |  | ad:Rimini |
| B | OLAYLAR_NAPOLYON_ITALYA_1028[58] | 1399-01-01 | milano-dukaligi | toprak-kayip | 3397 | 0 | ad:Pisa |
| B | KRONOLOJI_SINIR_ITALYA_1115B[5] | 1500-01-01 | papalik | toprak-kayip | 0 |  | ad:Rimini |
| B | KRONOLOJI_SINIR_AVRUPA_BATI[54] | 1920-01-01 | italya | toprak-kazanc | -1785 | 311 | ad:İtalya |
| B | KRONOLOJI_SINIR_AVRUPA_BATI[55] | 1920-01-01 | italya | antlasma | -1785 | 311 | ad:İtalya |
| YON | OLAYLAR_NAPOLYON_ITALYA_1028[57] | 1302-08-31 | napoli | toprak-kayip | 3521 | 0 | ad:Reggio Calabria |
| YON | KRONOLOJI_SINIR_AVRUPA_BATI[12] | 1601-01-17 | fransa | toprak-kazanc | -11163 | 149 | ad:Lyon |
| YON | OLAYLAR_NAPOLYON_ITALYA_1028[39] | 1809-05-17 | fransa-cumhuriyet | toprak-kayip | 19394 | 0 | ad:Roma |
| DEGISIM-YOK | KRONOLOJI_SINIR_ONCE1281_GERIYE[103] | 1148-05-22 | sicilya-kralligi | toprak-kazanc | 0 |  | ad:Sfaks |
| DEGISIM-YOK | KRONOLOJI_SINIR_ONCE1281_GERIYE[104] | 1156-02-25 | sicilya-kralligi | toprak-kayip | 0 |  | ad:Sfaks |
| DEGISIM-YOK | KRONOLOJI_SINIR_AVRUPA_BATI[23] | 1797-10-10 | isvicre | toprak-kayip | 0 |  | ad:Chiavenna |
| TUR | OLAYLAR_ORTACAG_ITALYA_DOGU_AVRUPA[77] | 1130-12-25 | sicilya-kralligi | hukumdar | 0 |  | ad:Palermo |
| TUR | KRONOLOJI_SINIR_AVRUPA_BATI[9] | 1564-10-30 | isvicre | antlasma | 0 |  | ad:Chambéry |
| TUR | KRONOLOJI_SINIR_AVRUPA_BATI[18] | 1752-08-02 | isvicre | antlasma | 0 |  | ad:Milano |
| TUR | KRONOLOJI_SINIR_AVRUPA_BATI[19] | 1760-03-24 | sardinya-piyemonte | antlasma | 0 |  | ad:Torino |
| TUR | KRONOLOJI_SINIR_NOKTA3[19] | 1929-02-11 | vatikan | kurulus | 0 |  | ad:Vatikan |

## grup9 — 36 UYUMSUZ

| sınıf | anahtar | gün | devlet | tür | alan km² | yakınlık km | yer |
|---|---|---|---|---|---|---|---|
| B | KRONOLOJI_SINIR_AKDENIZ3[16] | 1094-01-01 | endulus-tavaif | siyaset | 0 |  | ad:Valensiya |
| B | KRONOLOJI_SINIR_ONCE1281_GERIYE[106] | 1206-01-01 | muvahhidler | toprak-kazanc | 0 |  | ad:Sfaks |
| B | KRONOLOJI_SINIR_DOGU_500_1281[416] | 1525-01-01 | yeni-ispanya-ilk-donem | toprak-kazanc | 0 |  | ad:Tilantongo |
| B | KRONOLOJI_SINIR_GUNEY_G8[55] | 1539-01-01 | yeni-ispanya | toprak-kazanc | 0 |  | yok |
| B | OLAYLAR_LAB19_2S_P6[22] | 1643-01-01 | umman | toprak-kayip | 10725 | 0 | ad:Suhâr (Sohar) |
| B | OLAYLAR_LAB19_2S_P6[21] | 1650-01-01 | umman | toprak-kayip | 10178 | 0 | ad:Maskat |
| B | KRONOLOJI_SINIR_AVRUPA_BATI[125] | 1707-01-01 | habsburg | toprak-kazanc | 15252 | 0 | ad:Orbetello |
| ARAC | KRONOLOJI_SINIR_AFRIKA[4] | 1923-09-12 | ingiliz-guney-rodezya | idari | 18779 | 5028 | ad:Britanya |
| YON | OLAYLAR_NAPOLYON_ITALYA_1028[57] | 1302-08-31 | napoli | toprak-kayip | 3521 | 0 | ad:Reggio Calabria |
| YON | KRONOLOJI_SINIR_BENELUX[35] | 1625-06-05 | ispanya | toprak-kayip | 2911 | 0 | ad:Breda |
| YON | KRONOLOJI_SINIR_BENELUX[36] | 1629-09-14 | hollanda | toprak-kayip | 2569 | 0 | ad:'s-Hertogenbosch |
| YON | KRONOLOJI_SINIR_BENELUX[38] | 1668-05-02 | fransa | toprak-kayip | 3555 | 0 | ad:Tournai |
| YON | KRONOLOJI_SINIR_BENELUX[41] | 1678-09-17 | fransa | toprak-kayip | 15226 | 0 | ad:Ypres |
| YON | KRONOLOJI_SINIR_BENELUX[42] | 1684-06-07 | fransa | toprak-kayip | 7844 | 0 | ad:Lüksemburg, Arlon, Bastogne, N |
| YON | KRONOLOJI_SINIR_BENELUX[43] | 1691-04-10 | fransa | toprak-kayip | 4410 | 0 | ad:Mons |
| YON | KRONOLOJI_SINIR_BENELUX[44] | 1692-06-30 | fransa | toprak-kayip | 1587 | 0 | ad:Namur |
| YON | OLAYLAR_FRANSA_KONTROL_1027[52] | 1795-07-22 | ispanya | toprak-kazanc | -40588 | 0 | ad:Santo Domingo |
| DEGISIM-YOK | KRONOLOJI_SINIR_ONCE1281_GERIYE[3] | 1146-06-12 | muvahhidler | toprak-kazanc | 0 |  | ad:Fas (Fez) |
| DEGISIM-YOK | KRONOLOJI_SINIR_ONCE1281_GERIYE[105] | 1190-02-08 | muvahhidler | toprak-kayip | 0 |  | ad:Sfaks |
| DEGISIM-YOK | KRONOLOJI_SINIR_AVRUPA_BATI[4] | 1497-09-17 | ispanya | toprak-kazanc | 0 |  | yok |
| DEGISIM-YOK | KRONOLOJI_SINIR_AVRUPA_BATI[102] | 1702-10-06 | hollanda | isgal | 0 |  | ad:Roermond |
| TUR | KRONOLOJI_SINIR_AVRUPA_BATI[1] | 1297-09-12 | portekiz | antlasma | 0 |  | ad:Lizbon |
| TUR | KRONOLOJI_SINIR_GUNEY_G8[62] | 1543-02-21 | habesistan | savas | 0 |  | ad:Bahır Dar |
| TUR | KRONOLOJI_SINIR_AVRUPA_BATI[11] | 1598-05-02 | fransa | antlasma | 0 |  | ad:İspanya |
| TUR | KRONOLOJI_SINIR_AVRUPA_BATI[36] | 1856-12-02 | fransa-cumhuriyet | antlasma | 0 |  | ad:Bayonne |
| TUR | KRONOLOJI_SINIR_AVRUPA_BATI[37] | 1860-04-26 | ispanya | antlasma | 0 |  | yok |
| TUR | KRONOLOJI_SINIR_AVRUPA_BATI[39] | 1862-06-21 | ispanya | antlasma | 0 |  | ad:Melîle (Melilla) |
| TUR | KRONOLOJI_SINIR_AVRUPA_BATI[41] | 1864-09-29 | ispanya | antlasma | 0 |  | ad:İspanya |
| TUR | KRONOLOJI_SINIR_IBERYA_1115C[0] | 1873-02-11 | ispanya-cumhuriyet-1 | kurulus | 0 |  | ad:Madrid |
| TUR | KRONOLOJI_SINIR_IBERYA_1115C[1] | 1874-12-29 | ispanya | son | 0 |  | ad:Madrid |
| TUR | KRONOLOJI_SINIR_NOKTA2[90] | 1898-06-12 | filipin-malolos-cumhuriyeti | kurulus | 0 |  | ad:Malolos |
| TUR | KRONOLOJI_SINIR_NOKTA3[14] | 1899-02-12 | almanya | antlasma | 0 |  | ad:House of Taga (Tinian, Mariana |
| TUR | KRONOLOJI_SINIR_IBERYA_1115C[4] | 1910-10-05 | portekiz-cumhuriyet | kurulus | 0 |  | ad:Lizbon |
| TUR | KRONOLOJI_SINIR_ASYA[92] | 1916-08-17 | hollanda-dogu-hint | antlasma | 0 |  | ad:Kupang |
| TUR | KRONOLOJI_SINIR_IBERYA_1115C[5] | 1926-05-28 | portekiz | son | 0 |  | ad:Lizbon |
| TUR | KRONOLOJI_SINIR_IBERYA_1115C[2] | 1931-04-14 | ispanya-cumhuriyet-2 | kurulus | 0 |  | ad:Madrid |

## grup10 — 27 UYUMSUZ

| sınıf | anahtar | gün | devlet | tür | alan km² | yakınlık km | yer |
|---|---|---|---|---|---|---|---|
| B | KRONOLOJI_SINIR_BENELUX[96] | 1464-01-01 | almanya | toprak-degisimi | 0 |  | ad:Emden, Borkum, Norderney |
| B | KRONOLOJI_SINIR_NOKTA2[23] | 1515-01-01 | habsburg-hollandasi | toprak-kayip | 5330 | 0 | ad:Stavoren (Starum) |
| B | KRONOLOJI_SINIR_BENELUX[28] | 1515-01-01 | habsburg-hollandasi | toprak-kayip | 5330 | 0 | ad:Leeuwarden |
| B | KRONOLOJI_SINIR_KARAYIP_ADALAR[3] | 1636-01-01 | hollanda | toprak-kazanc | -13174 | 0 | ad:Kralendijk (Bonaire) |
| B | KRONOLOJI_SEHIR_KUZEY_AVRUPA_1116[1] | 1645-01-01 | isvec | toprak-kazanc | 0 |  | yok |
| ARAC | KRONOLOJI_SINIR_AVRUPA_BATI[98] | 1749-01-28 | hollanda | diplomasi | -4479 | 497 | ad:Terneuzen |
| ARAC | KRONOLOJI_SINIR_BENELUX[98] | 1807-07-09 | batav-cumhuriyeti | toprak-degisimi | -140287 | 319 | ad:Emden, Borkum, Norderney |
| YON | KRONOLOJI_SINIR_BENELUX[20] | 1369-06-19 | burgonya | toprak-kayip | 1402 | 0 | ad:Lille |
| YON | KRONOLOJI_SINIR_BENELUX[35] | 1625-06-05 | ispanya | toprak-kayip | 2911 | 0 | ad:Breda |
| YON | KRONOLOJI_SINIR_BENELUX[36] | 1629-09-14 | hollanda | toprak-kayip | 2569 | 0 | ad:'s-Hertogenbosch |
| YON | KRONOLOJI_SINIR_BENELUX[39] | 1673-07-01 | fransa | toprak-kayip | 676 | 0 | ad:Maastricht |
| YON | KRONOLOJI_SINIR_ISKANDINAVYA[3] | 1743-08-18 | rusya | toprak-kayip | 6690 | 0 | ad:Lappeenranta |
| YON | KRONOLOJI_SINIR_BENELUX[54] | 1814-02-02 | hollanda | toprak-kayip | 27600 | 0 | ad:Brüksel, Gent, Brüj (Brugge),  |
| YON | KRONOLOJI_SINIR_BENELUX[55] | 1814-05-04 | hollanda | toprak-kayip | 3091 | 0 | ad:Anvers (Antwerpen) |
| YON | KRONOLOJI_SINIR_BENELUX[56] | 1814-05-30 | hollanda | toprak-kayip | 5444 | 0 | ad:'s-Hertogenbosch, Breda |
| YON | KRONOLOJI_SINIR_BENELUX[61] | 1839-04-19 | luksemburg-hollanda-birligi | toprak-kayip | 1480 | 0 | ad:Wiltz, Clervaux, Arlon, Bastog |
| YON | KRONOLOJI_SINIR_AVRUPA_BATI[56] | 1920-07-05 | danimarka | toprak-kazanc | -579 | 19 | ad:Danimarka |
| YON | KRONOLOJI_SINIR_AVRUPA_BATI[58] | 1920-12-31 | finlandiya | toprak-kazanc | -8817 | 144 | ad:Helsinki |
| DEGISIM-YOK | KRONOLOJI_SEHIR_KUZEY_AVRUPA_1116[0] | 1536-10-01 | norvec-kralligi | birlesme | 0 |  | ad:Trondheim |
| DEGISIM-YOK | KRONOLOJI_SINIR_AVRUPA_BATI[102] | 1702-10-06 | hollanda | isgal | 0 |  | ad:Roermond |
| DEGISIM-YOK | KRONOLOJI_SINIR_AVRUPA_BATI[97] | 1747-05-16 | fransa | isgal | 0 |  | ad:Terneuzen |
| DEGISIM-YOK | KRONOLOJI_SINIR_AVRUPA_BATI[99] | 1794-10-23 | fransa-cumhuriyet | isgal | 0 |  | ad:Terneuzen |
| DEGISIM-YOK | KRONOLOJI_SINIR_AVRUPA_BATI[48] | 1905-10-26 | norvec | bolunme | 0 |  | ad:Karlstad |
| TUR | KRONOLOJI_SINIR_AVRUPA_BATI[10] | 1570-12-13 | danimarka | antlasma | 0 |  | ad:Östersund (Jämtland) |
| TUR | KRONOLOJI_SINIR_ZINCIR_1281SONRA_1024[22] | 1814-05-17 | norvec-1814 | kurulus | 0 |  | ad:Oslo |
| TUR | KRONOLOJI_SINIR_AVRUPA_BATI[32] | 1816-06-26 | hollanda | antlasma | 0 |  | ad:Hollanda |
| TUR | KRONOLOJI_SINIR_ASYA[92] | 1916-08-17 | hollanda-dogu-hint | antlasma | 0 |  | ad:Kupang |
