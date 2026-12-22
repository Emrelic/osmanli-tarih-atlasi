# inceleme-osm-1 — yer tutucu (YYYY-01-01) günlerin kaynaktan aranması

Girdi: `inc-osm-1-yertutucu.tsv` (45 satır). Veriye (data/*.js) yazılmadı. Tarih: 22.12.2026.

## Sınıf sayıları

| Durum | Sayı |
|---|---|
| TEYİTLİ (kaynak gövdesi okundu, gün aynen var) | 1 |
| TEYİTSİZ (aday gün var, ama kaynak gövdesi okunmadı ya da yalnız Vikipedi-türevi/arama özeti) | 8 |
| BULUNAMADI (aranıp bulunmadı) | 3 |
| OKUNAMADI (erişim engeli/zaman aşımı) | 1 |
| ARANMADI (bu turda hiç aranmadı) | 32 |

## Erişim notu (kısıt)

- TDV (`islamansiklopedisi.org.tr/girit` denemesi) bu ortamdan **HTTP 403**: TDV gövdesi hiçbir madde için okunamadı. Maddelerin çoğunda tek dayanak TDV olduğundan bu turda TDV'siz ikinci basamak (DergiPark/İSAM/TTK) aranmadı; bu satırlar ARANMADI, "yok" anlamına gelmez.
- WebSearch sonuçları ağırlıkla Vikipedi aynalarıdır; kural gereği kaynak sayılmaz, yalnız ADAY gün olarak kaydedildi (TEYİTSİZ). Atlasa girmemelidir.
- İndirilen iki PDF (hrcak 391974 = Bali 2021 Laudon/Yedi Yıl Savaşı, ilgisiz; DergiPark 3733454 = Aslantaş, 1829 Edirne tazminatları) okundu, aşağıda anılan sonuçlar buradandır.

## Tablo

| anahtar | eski gün | önerilen gün | durum | kaynak | not |
|---|---|---|---|---|---|
| OLAYLAR[39] m-012977 | 1692-01-01 | yok (aday: 1692 yılı içinde; ayrıca 6 Aralık 1691 iddiası) | TEYİTSİZ | yalnız arama özeti (akademik olmayan sayfalar) | Gramvousa teslimi: bir kaynak 6.12.1691, öbürleri 1692 diyor; akademik gövde okunmadı. ÇELİŞKİ adayı (1691/1692); madde yılı 1692 teyitsiz. |
| OLAYLAR[40] m-013233 | 1715-01-01 | Suda 24 Eylül 1715 (Chania belediyesi: 27 Eylül); Spinalonga 7 Ekim 1715 (başka site: 4 Ekim) | TEYİTSİZ | Hatzopoulos, "The Serenissima's Cretan Swansong: the Loss of Souda (September 1715)", Nuova Antologia Militare, Haz 2024 (DOAJ kaydı f353a31e52bb4926a53c78a7c598313b) | DOAJ sayfası 403, makale gövdesi OKUNAMADI. Kayıt iki kaleyi tek maddede topluyor; gün seçilirse ya madde ikiye bölünmeli ya Suda günü alınmalı. Gövde okunmadan veriye yazılmasın. |
| OLAYLAR_EK[58] m-010873 | 1530-01-01 | — | ARANMADI | — | Estergon/Segedin; kayıtta zaten `kesinlik:yil`. TDV 403. |
| OLAYLAR_EK5[28] m-009162 | 1405-01-01 | — | ARANMADI | — | Yenişehir Ovası; kayıt kendi ic_not'unda TEYİTSİZ çelişki (hakem4) işliyor. |
| OLAYLAR_EK5[29] m-009181 | 1406-01-01 | — | ARANMADI | — | Ankara kuşatması; TDV yalnız yıl. |
| OLAYLAR_EK5[398] m-011270 | 1555-01-01 | — | ARANMADI | — | İbrim; kayıt beyanlı yaklaşıklık (#88). |
| OLAYLAR_EK6[31] m-014506 | 1806-01-01 | yok | BULUNAMADI | arama: yalnız "1806'da kalıcı, 1803'te geçici" düzeyi | 1 arama, gün çıkmadı; Vahhâbî Mekke'si için hicrî yıl/gün aranmalı. Yıl (1806) da yalnız Vikipedi-türevi özetten. |
| OLAYLAR_EK7[127] m-015184 | 1834-01-01 (kayıt "Ocak 1834") | yok | BULUNAMADI | Aslantaş, "1829 Edirne Antlaşması'ndaki Tazminatlar Meselesi" (DergiPark 3733454): tahliye için gün yok; HAT 43231 (9 Mayıs 1834) yalnız bir yazışma | Tahliye tarihi kaynakta yok. Kayıttaki "Ocak 1834" dayanağı okunmadı → teyitsiz; Ocak 1834 Petersburg düzenlemesinin tarihi olabilir, tahliyenin değil. |
| OLAYLAR_EK11[2] m-009423 | 1426-01-01 | — | ARANMADI | — | Cüneyd Bey; TDV iki madde yalnız yıl. |
| OLAYLAR_EK12[3] m-010988 | 1537-01-01 | — | ARANMADI | — | Nakşa; kaynak yalnız hicrî yıl aralığı. |
| OLAYLAR_EK21[3] m-010990 | 1537-01-01 | — | ARANMADI | — | Kars. |
| OLAYLAR_SENKRON_0930[19] m-008691 | 1372-01-01 | — | ARANMADI | — | Bizans haracgüzar. |
| KRONOLOJI_SINIR_ONCE1281_GERIYE[415] m-008482 | 1352-01-01 | — | ARANMADI | — | Kadıköy. |
| OLAYLAR_ORTADOGU_0919[0] m-014398 | 1801-01-01 | — | ARANMADI | — | Kaynak (Lorimer I/1 s.1055) yalnız yıl veriyor. |
| OLAYLAR_ORTADOGU_0919[1] m-014795 | 1816-01-01 | — | ARANMADI | — | Lorimer s.1085: Kasım 1815-Ağustos 1816 arası; gün yok. |
| OLAYLAR_2S_0919[63] m-016789 | 1911-01-01 | — | ARANMADI | — | TDV tevarik: 3 Mayıs 1911'den SONRA; yıl düzeyi. |
| OLAYLAR_2S0920[27] m-018232 | 1942-01-01 | **1942-01-03** | TEYİTLİ | Percival, "Operations of Malaya Command" (despatch, London Gazette ek. 38215, 1948), Part II §XXV "Borneo and Christmas Island Operations", para 226: "On the 3rd January, 1942, a small Japanese force took possession of the Island of Labuan, which was not defended." (okundu: https://www.fepow.family/Supplement/London_Gazette/Malaya_Command/html/p2s25.htm) | Birincil belge neşri (resmî rapor); kayıttaki alıntı aynen doğrulandı. İkinci bağımsız kaynak aranmadı (tek ciddi kaynak yeter kuralı yalnız ek okuma kartı için; kronoloji günü için "çift teyit" ister: Pacific Wrecks özeti 3 Ocak 1942 diyor ama akademik değil). |
| OLAYLAR_P0069[7] m-014069 | 1788-01-01 | — | ARANMADI | — | Drežnik; hrcak 391974 denendi (ilgisiz makale). HE ve Korić 2016 yıl düzeyi; Korić ile 1788/1790 çelişkisi kayıtta beyanlı. |
| OLAYLAR_P0069[8] m-014123 | 1790-01-01 | 20 Temmuz 1790 (kuşatma 22 Haziran-20 Temmuz) | TEYİTSİZ | yalnız Vikipedi-türevi özet (Cetingrad/"Relief of Cetingrad"); Schels 1827 anıldığı söyleniyor, okunmadı | Hırvat/Habsburg akademik kaynak (ör. Korić 2016; Hrvatska enciklopedija) gövdesi okunmadı. Kayıt zaten Bašeskija'yı (1790) dayanak alıyor. |
| OLAYLAR_SERHAT[1] m-009599 | 1443-01-01 | — | OKUNAMADI | Setton (ed.), A History of the Crusades VI, Varna bölümü (search.library.wisc.edu) — bağlantı zaman aşımı | Hunyadi'nin Niş savaşı Kasım 1443 başı; Şehirköy (Pirot) günü kaynakta çıkmadı. TDV `sehirkoy` 403. |
| OLAYLAR_P0043KIRIM[0] m-010805 | 1526-01-01 | — | ARANMADI | — | Kayıt zaten "yalnız yıl teyitli; gün teyitsiz". |
| OLAYLAR_P0048[0] m-011830 | 1592-01-01 | — | ARANMADI | — | Eskandar Beg: 1000 h. (1591-92). |
| OLAYLAR_P0050[1] m-010835 | 1527-01-01 | — | ARANMADI | — | Bihaç. |
| OLAYLAR_P0051[0] m-010083 | 1480-01-01 | — | ARANMADI | — | Hacıbey; IEU yalnız yıl. |
| OLAYLAR_P0055[1] m-009261 | 1412-01-01 | — | ARANMADI | — | Şehirköy/Stefan Lazareviç. |
| OLAYLAR_P0056[1] m-013810 | 1769-01-01 | 26 Nisan 1769 (Gregoryen; ESBE Jülyen 15 Nisan) | TEYİTSİZ | kayıttaki ESBE «Турецкие войны России» (ru.wikisource): '15 апреля он перешел Днестр'; bu turda OKUNMADI | Kayıt ic_not_gun'da zaten bu günü taşıyor; ayrıca doğrulanamadı. Rus paketi 25 Nisan diyor (1 gün fark, kayıtta beyanlı). |
| OLAYLAR_P0056[2] m-014070 | 1788-01-01 | 1 Temmuz 1788 (Gregoryen; ESBE Jülyen 20 Haziran) | TEYİTSİZ | ESBE aynı madde; okunmadı | Mogilev; yer_kon yaklaşık. |
| OLAYLAR_P0056[11] m-015221 | 1836-01-01 | — | ARANMADI | — | TDV silistre yalnız yıl. |
| OLAYLAR_P0057[29] m-017618 | 1921-01-01 | — | ARANMADI | — | TDV burdur yalnız 1919-1921. |
| OLAYLAR_ORTACAG_IRAN_TURAN[145] m-006249 | 1194-01-01 | — | ARANMADI | — | Harezmşah/Irak; Osmanlı dışı, TDV kapsamı sorunlu. |
| OLAYLAR_LAB19_BOS_1119[7] m-011194 | 1551-01-01 | — | ARANMADI | — | Berka; TDV bingazi yalnız yıl. |
| OLAYLAR_LAB19_BOS_1119[8] m-011641 | 1578-01-01 | — | ARANMADI | — | Bingazi; TDV yalnız yıl. |
| OLAYLAR_DEVLETSIZ_1217[2] m-010095 | 1481-01-01 | — | ARANMADI | — | Sart. |
| OLAYLAR_DEVLETSIZ_1217[3] m-010555 | 1514-01-01 | — | ARANMADI | — | Karadağ sancağı; TDV yalnız yıl. |
| OLAYLAR_DEVLETSIZ_1217[4] m-011255 | 1554-01-01 | yok (aday: 9 Ocak 1554) | TEYİTSİZ | yalnız Vikipedi-türevi özet; Amine Kasmi (archnet) 1555/960 h. diyor; kayıttaki TDV `tilimsan` 1553 | Üç yıl çelişkisi (1553/1554/1555); ÇELİŞKİ-DEFTERİ adayı. Hakemli kaynak (İSAM makalesi, makale.isam.org.tr bitstream 8767f1c9…) bulundu ama okunmadı. |
| OLAYLAR_KI117[2] m-012871 | 1686-01-01 | — | ARANMADI | — | Meciboj. |
| OLAYLAR_OK104[3] m-009600 | 1443-01-01 | 28 Kasım 1443 (aday) | TEYİTSİZ | yalnız Vikipedi-türevi özet; Setton gövdesi okunamadı (bkz. m-009599) | Kruja'nın Kastrioti tarafından alınışı için yaygın gün; akademik gövde (Setton/Frashëri/Pollo-Puto) okunmadı. |
| OLAYLAR_P0917TARAF[3] m-016449 | 1892-01-01 | — | ARANMADI | — | Tunus-Trablusgarp sınırı; IBS 121 yılı veriyor. |
| OLAYLAR_P0917KOSU13[29] m-015254 | 1838-01-01 | — | ARANMADI | — | Soçi/Tuapse. |
| OLAYLAR_P0068[3] m-013744 | 1763-01-01 | 28 Temmuz 1763 (Gregoryen; Jülyen 17 Temmuz: Rus kuvvetleri Mezdeug/Mozdok'a girdi) | TEYİTSİZ | yalnız Vikipedi-türevi ("Foundation of Mozdok") ve gezi sitesi; Kavkaz-Uzel 1759 kuruluşu/1763 Rus karakolu diyor | Akademik kaynak okunmadı. Kayıt "Kalesi'ni yapması"; 17 Temmuz = girişin tarihi, inşa 1763-1765 sürdü. |
| OLAYLAR_P0068[4] m-010003 | 1475-01-01 | — | ARANMADI | — | Çerkez kıyısı. |
| OLAYLAR_P0068B[13] m-014093 | 1789-01-01 | yok | BULUNAMADI | arama: 1789'da Akkirman teslimi için kaynak çıkmadı; yalnız Hacıbey 25 Eylül 1789 ve Akkirman kuşatması 24 Eylül-6 Ekim **1770** | Kayıttaki TDV "1789" iddiası (1770 ile karışmış olabilir) teyitsiz; 1789 olayı için kaynak aranmalı (Rus: Potemkin/Kutuzov, Ekim 1789). |
| OLAYLAR_0073_IRAN_YANYA[0] m-014869 | 1821-01-01 | — | ARANMADI | — | TDV iran "sonbahar". |
| OLAYLAR_GEZGINLER[108] m-012411 | 1641-01-01 | — | ARANMADI | — | Bahçesaray. |
| OLAYLAR_GEZGINLER[114] m-012458 | 1645-01-01 | — | ARANMADI | — | Hanya. |

## Öneri

1. Veriye yalnız m-018232 (Labuan 1942-01-03) yazılabilir; ikinci bağımsız kaynakla ("çift teyit") pekiştirilirse daha sağlam olur.
2. Sonraki tur: TDV açık bir makinede (403 yok) ya da DergiPark/İSAM ile: Suda-Spinalonga (Hatzopoulos PDF), Tilimsan (İSAM bitstream), Kruja (Setton), Akkirman 1789, Mekke 1806.
3. ÇELİŞKİ adayları: Granbosa 1691/1692; Tilimsan 1553/1554/1555; Akkirman 1770/1789.
