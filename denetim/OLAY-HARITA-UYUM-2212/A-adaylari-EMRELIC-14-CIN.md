# Olay-harita uyum: grup 14 ÇİN (EMRELİC, gece gezisi 23 Aralık 2026) — ESKİ HARİTA

Araç `arac/olay_harita_uyum.py --grup grup14` (regex GRUPLAR'da). Kaynak okunmadı, veriye yazılmadı; sınıflar mekanik. **Bulgular eski haritaya aittir; koşu sonrası yeniden ölçülmeli.**

Madde 354 · UYUMLU 268 · UYUMSUZ 36 · ÖLÇÜLEMEDİ 36
UYUMSUZ sınıfları: ARAC 4, TUR 10, DEGISIM-YOK 12, B 6, YON 4

## Bulgular

1. **ÖLÇÜLEMEDİ 36 = hepsi MÖ tarihli maddeler** (Batı Han 9, Qin 6+2, Han/Zhao/Qi/Chu-Han krallıkları…): araç negatif yılı okuyamıyor (`tarih okunamadı/MÖ`). Çin'in en eski yarısı ölçülemedi; HAVVA aracın MÖ tarih desteği eklemeli (ARAÇ).
2. **Tür/devlet perspektifi ters (YÖN, 8 madde): kazanan devlet 'toprak-kayıp' türüyle anılmış.** Kinmen 1680 (Qing kazandı), Hainan 1950 (ÇHC kazandı), Tibet 1959 (ÇHC), Kuril 1945 (Sovyet), Luoyang 311 / Chang'an 316 (Han-Zhao kazandı). `tur` alanı kaybeden gözüyle, `d:` kazanan devlete yazılmış görünüyor: ya tür ya devlet alanı yanlış (veri, kaynaklı doğrulama + alan sözlüğü okunmalı: VERI-YAPISI).
3. **Antlaşma maddeleri pencerede değişim üretmiyor (TÜR)**: Qing sınır antlaşmaları 1881-1896 (Gulca, Lạng Sơn, Muang Sing…), Hong Kong 1899 vb.: sınır tespiti/anlaşma türü toprak değişimi saymıyor → TASARIM (alarm gürültüsü).
4. **Sovyet Mançurya işgali 1945-46 (5 madde)**: Mukden/Jilin/Harbin 1946 (devlet sovyet-rusya, tür isgal) gövde değişimi yok; işgal ve çekilme günleri zincire girmemiş olabilir (DEĞİŞİM-YOK; koşu sonrası bak).
5. **Yer tutucu günler (B)**: Batı Xia 1038-01-01, Hotan 1270, Moğolistan 1688, 1635, 1038: kaynaklı günü yok.

## UYUMSUZ satırlar

| sınıf | anahtar | gün | devlet | tür | alan km² | yakınlık km | yer |
|---|---|---|---|---|---|---|---|
| ARAC | KRONOLOJI_SINIR_CIN_SANGUO[22] | 0316-12-11 | dogu-jin | siyaset | -10584 | 593 | ad:Changsha |
| ARAC | KRONOLOJI_SINIR_ASYA[44] | 1816-03-04 | ingiliz-hindistani | antlasma | -93 | 1162 | ad:Leh (Ladakh) |
| ARAC | KRONOLOJI_SINIR_ASYA[79] | 1899-03-19 | ingiltere | antlasma | 30325 | 1733 | ad:Hong Kong |
| ARAC | KRONOLOJI_SINIR_NOKTA2[80] | 1945-08-20 | sovyet-rusya | isgal | 57207 | 384 | ad:Aigun |
| B | KRONOLOJI_SINIR_DOGU_500_1281[296] | 0952-01-01 | sonraki-zhou-5hanedan | toprak-kazanc | 0 |  | ad:Changsha |
| B | KRONOLOJI_SINIR_DOGU_500_1281[46] | 1038-01-01 | bati-xia | toprak-kazanc | 62997 | 349 | ad:Zhangye (Ganzhou) |
| B | KRONOLOJI_SINIR_DOGU_500_1281[195] | 1226-01-01 | mogol-imparatorlugu | toprak-kazanc | 0 |  | ad:Zhangye (Ganzhou) |
| B | KRONOLOJI_SINIR_DOGU_500_1281[326] | 1270-01-01 | yuan-hanedani | toprak-kazanc | 0 |  | ad:Hotan |
| B | KRONOLOJI_SINIR_ADALAR_DOGU_ASYA[2] | 1680-01-01 | qing-hanedani | toprak-kayip | 122219 | 0 | ad:Kinmen (Jincheng / Quemoy) |
| B | OLAYLAR_MOGOLISTAN1115[1] | 1688-01-01 | cungar |  | 0 |  | ad:Karakurum |
| DEGISIM-YOK | KRONOLOJI_SINIR_DOGU_500_1281[211] | 0711-10-19 | emevi | toprak-kazanc | 0 |  | ad:Semerkant |
| DEGISIM-YOK | KRONOLOJI_SINIR_ONCE1281_YERLESIM_ASYA_IRAN[22] | 1207-07-28 | harizmsah | toprak-kazanc | 0 |  | ad:Buhara |
| DEGISIM-YOK | KRONOLOJI_SINIR_DOGU_500_1281[301] | 1220-10-20 | bati-xia | toprak-kazanc | 0 |  | ad:Xining |
| DEGISIM-YOK | KRONOLOJI_SINIR_DOGU_500_1281[288] | 1234-02-09 | mogol-imparatorlugu | toprak-kazanc | 0 |  | ad:Taiyuan |
| DEGISIM-YOK | KRONOLOJI_SINIR_ONCE1281_GERIYE[218] | 1273-03-14 | yuan-hanedani | toprak-kazanc | 0 |  | ad:Xiangyang |
| DEGISIM-YOK | KRONOLOJI_SINIR_DOGU_500_1281[287] | 1275-05-03 | yuan-hanedani | toprak-kazanc | 0 |  | ad:Jingzhou |
| DEGISIM-YOK | KRONOLOJI_SINIR_CIN_MS317[42] | 1368-05-13 | ming-hanedani | fetih | 0 |  | ad:Tongguan (Shaanxi kapısı) |
| DEGISIM-YOK | KRONOLOJI_SINIR_NOKTA2[81] | 1946-03-12 | sovyet-rusya | isgal | 0 |  | ad:Mukden (Şenyang) |
| DEGISIM-YOK | KRONOLOJI_SINIR_NOKTA2[82] | 1946-04-14 | sovyet-rusya | isgal | 0 |  | ad:Cilin (Jilin) |
| DEGISIM-YOK | KRONOLOJI_SINIR_NOKTA2[83] | 1946-04-25 | sovyet-rusya | isgal | 0 |  | ad:Harbin |
| DEGISIM-YOK | KRONOLOJI_SINIR_NOKTA2[84] | 1946-05-03 | sovyet-rusya | isgal | 0 |  | ad:Moskova |
| DEGISIM-YOK | KRONOLOJI_SINIR_NOKTA2[87] | 1959-03-28 | cin-halk-cumhuriyeti | toprak-kayip | 0 |  | ad:Sakya Manastırı (Sakya) |
| TUR | OLAYLAR_MOGOLISTAN1115B[1] | 1635-07-11 | kuzey-yuan |  | 0 |  | ad:Hohhot (Kuku-hoto) |
| TUR | OLAYLAR_LAB19_BOS_1119_D[1] | 1685-06-01 | rusya | savas | 0 |  | ad:Albazin |
| TUR | KRONOLOJI_SINIR_ASYA[58] | 1881-08-19 | qing-hanedani | antlasma | 0 |  | ad:Gulca (Yining) |
| TUR | KRONOLOJI_SINIR_ASYA[61] | 1887-06-26 | qing-hanedani | antlasma | 0 |  | ad:Lạng Sơn |
| TUR | KRONOLOJI_SINIR_ASYA[64] | 1890-08-27 | ingiliz-hindistani | antlasma | 0 |  | ad:Katmandu |
| TUR | KRONOLOJI_SINIR_ASYA[69] | 1893-12-20 | qing-hanedani | antlasma | 0 |  | ad:Çöçek (Tarbagatay) |
| TUR | KRONOLOJI_SINIR_ASYA[70] | 1894-08-23 | ingiliz-hindistani | antlasma | 0 |  | ad:Bhamo |
| TUR | KRONOLOJI_SINIR_ASYA[76] | 1896-08-07 | qing-hanedani | antlasma | 0 |  | ad:Muang Sing |
| TUR | KRONOLOJI_SINIR_ASYA[89] | 1915-06-07 | mogolistan | antlasma | 0 |  | ad:Selenginsk |
| TUR | KRONOLOJI_SINIR_ASYA[90] | 1915-06-12 | cin-cumhuriyeti | antlasma | 0 |  | ad:Gulca (Yining) |
| YON | KRONOLOJI_SINIR_CIN_SANGUO[20] | 0311-07-13 | han-zhao | toprak-kayip | -29112 | 0 | ad:Luoyang |
| YON | KRONOLOJI_SINIR_CIN_SANGUO[25] | 0316-12-11 | han-zhao | toprak-kayip | 11023 | 0 | ad:Xi'an (Chang'an) |
| YON | KRONOLOJI_SINIR_ADALAR_DOGU_ASYA[13] | 1945-09-02 | sovyet-rusya | toprak-kayip | 38244 | 0 | ad:Kunashiri (Furukamappu / Yuzhn |
| YON | KRONOLOJI_SINIR_ADALAR_DOGU_ASYA[16] | 1950-05-01 | cin-halk-cumhuriyeti | toprak-kayip | 35743 | 0 | ad:Qiongzhou (Haikou) |

## ÖLÇÜLEMEDİ satırlar (MÖ)

- KRONOLOJI_SINIR_ASYA_ZINCIR_1024[5] -0385-01-01 qi-devleti
- KRONOLOJI_SINIR_ASYA_ZINCIR_1024[7] -0374-01-01 han-devleti-zhou
- KRONOLOJI_SINIR_ASYA_ZINCIR_1024[11] -0277-01-01 qin-devleti
- KRONOLOJI_SINIR_ASYA_ZINCIR_1024[12] -0254-01-01 qin-devleti
- KRONOLOJI_SINIR_ASYA_ZINCIR_1024[13] -0229-01-01 qin-devleti
- KRONOLOJI_SINIR_ASYA_ZINCIR_1024[14] -0227-01-01 qin-devleti
- KRONOLOJI_SINIR_ASYA_ZINCIR_1024[15] -0224-01-01 qin-devleti
- KRONOLOJI_SINIR_ASYA_ZINCIR_1024[16] -0220-01-01 qin-hanedani
- KRONOLOJI_SINIR_ASYA_ZINCIR_1024[17] -0205-01-01 bati-chu-xiang-yu
- KRONOLOJI_SINIR_ASYA_ZINCIR_1024[18] -0205-01-01 hengshan-krallik
- KRONOLOJI_SINIR_ASYA_ZINCIR_1024[19] -0205-01-01 linjiang-krallik
- KRONOLOJI_SINIR_ASYA_ZINCIR_1024[20] -0205-01-01 xi-wei-krallik
- KRONOLOJI_SINIR_ASYA_ZINCIR_1024[21] -0205-01-01 yan-krallik-chuhan
- KRONOLOJI_SINIR_ASYA_ZINCIR_1024[22] -0205-01-01 yin-krallik
- KRONOLOJI_SINIR_ASYA_ZINCIR_1024[23] -0205-01-01 yong-krallik
- KRONOLOJI_SINIR_ASYA_ZINCIR_1024[24] -0204-01-01 bati-han
- KRONOLOJI_SINIR_ASYA_ZINCIR_1024[25] -0204-01-01 bati-han
- KRONOLOJI_SINIR_ASYA_ZINCIR_1024[26] -0204-01-01 bati-han
- KRONOLOJI_SINIR_ASYA_ZINCIR_1024[27] -0201-01-01 bati-han
- KRONOLOJI_SINIR_ASYA_ZINCIR_1024[28] -0201-01-01 bati-han
- KRONOLOJI_SINIR_ASYA_ZINCIR_1024[29] -0201-01-01 bati-han
- KRONOLOJI_SINIR_ASYA_ZINCIR_1024[30] -0201-01-01 bati-han
- KRONOLOJI_SINIR_ASYA_ZINCIR_1024[31] -0195-01-01 nanyue
- KRONOLOJI_SINIR_ASYA_ZINCIR_1024[32] -0191-01-01 dongou
- KRONOLOJI_SINIR_ASYA_ZINCIR_1024[34] -0137-01-01 bati-han
- KRONOLOJI_SINIR_ASYA_ZINCIR_1024[36] -0110-01-01 bati-han
- KRONOLOJI_SINIR_ASYA3_1024[1] -0770-01-01 bati-zhou
- KRONOLOJI_SINIR_ASYA3_1024[2] -0770-01-01 qin-devleti
- KRONOLOJI_SINIR_ASYA3_1024[3] -0402-01-01 han-devleti-zhou
- KRONOLOJI_SINIR_ASYA3_1024[4] -0402-01-01 wei-devleti-zhou
- KRONOLOJI_SINIR_ASYA3_1024[5] -0402-01-01 zhao-devleti
- KRONOLOJI_SINIR_ASYA3_1024[12] -0255-01-01 dogu-zhou
- KRONOLOJI_SINIR_ASYA3_1024[14] -0222-01-01 chu-devleti
- KRONOLOJI_SINIR_ASYA3_1024[15] -0221-01-01 zhao-devleti
- KRONOLOJI_SINIR_ASYA3_1024[16] -0220-01-01 qin-hanedani
- OLAYLAR_ARKEOLOJI_ZINCIR[93] -1196-01-01 shang

## EK (23.12, MÖ desteği eklendi): 36 ÖLÇÜLEMEDİ → ölçüldü

`arac/olay_harita_uyum.py` negatif yılı artık okur (`iso()` bütün yılları +4000 kaydırır; dönem sınırları da `iso()` ile karşılaştırılır; grup 5 yeniden koşuldu, sonuç değişmedi: 89/21/1).
Grup 14 yeniden koşusu (ESKİ HARİTA): madde 354 · UYUMLU 311 · UYUMSUZ 43 · ÖLÇÜLEMEDİ 0. Yani 36 MÖ maddenin 29'u UYUMLU, 7'si UYUMSUZ.
MÖ UYUMSUZ 7 (hepsi yer tutucu gün YYYY-01-01 ve `alan 0`: dönem sınırı yok): Han Devleti/Wei/Zhao -0402 `kurulus` (Savaşan Devletler bölünmesi, 3 madde), Doğu Zhou -0255 `siyaset`, Chu -0222 ve Zhao -0221 `toprak-kayip` (Qin fethi), Shang -1196 (Anyang). MÖ yıllık tarihler zaten yıl hassasiyetinde; sınıf: B-gün/TASARIM (haritada o yıl ayrı dönem yok ya da `01-01` sınırı ±14 gün payına girmiyor). Derin araştırma yapılmadı.
