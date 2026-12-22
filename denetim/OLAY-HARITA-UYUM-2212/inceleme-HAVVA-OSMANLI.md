# OLAY-HARİTA UYUM — OSMANLI İNCELEMESİ (HAVVA, KOŞU ÖNCESİ, 22 Aralık 2026)

Girdi: grup1.tsv (Osmanlı + Selçuklu + beylikler; Osmanlı sınırı data/donemler.js `o` gövdesi) UYUMSUZ 305 satır; Sonnet ajanlar atlas-içi tutarlılık denetimi yaptı (kaynak okunmadı, harita okunmadı) — yer tutucu gün listesi hariç.
Sınıflar: A ölçüt-alarmı · B madde günü yanlış · C harita hatası muhtemel · D motor-petek/eşik · E ölçülemedi. **C/D 'KOŞU ÖNCESİ' damgalıdır; B (gün) listesi koşudan bağımsızdır.**

| Parça | Sonuç |
|---|---|
| ① Yer tutucu gün (YYYY-01-01) düzeltme listesi — 45 satır: TEYİTLİ 1 · TEYİTSİZ 8 · BULUNAMADI 3 · OKUNAMADI 1 · ARANMADI 32 (TDV 403) | `origin/olay-harita-osm-1` |
| ② Pencerede gövde değişmeyen / eşik altı — 1. yarı 130 satır: A62 B2 C32 D32 E2 | `origin/olay-harita-osm-2` |
| ③ Pencerede gövde değişmeyen / eşik altı — 2. yarı 130 satır: A100 B5 C12 D11 E2 | `origin/olay-harita-osm-3` |

**Toplam (②+③, 260 satır):** A162 · B7 · C44 · D43 · E4. Gerçek veri bulgusu (B+C) 51 satır (~%20 UYUMSUZ'un, ~%4,6 grup 1'in); asıl ortak neden: `isg:` kayıtlarını araç görmüyor, `taraflar:osmanli` yanlış eşleşmeleri ve 1920-21 TBMM geçişlerinde araç `osmanli`yi ölçüyor (zincir `tbmm-turkiye`ye geçiyor).
**Yer tutucu gün:** 45 satırın yalnız 1'i kaynakla teyitli (Labuan m-018232 → 1942-01-03, Percival despatch London Gazette ek. 38215 §226); 32'si ARANMADI çünkü TDV (tek dayanak) 403 veriyor; EMRELIC'in tarayıcısı ya da TDV erişimli oturum gerekir.


---

## ① Yer tutucu gün (YYYY-01-01) düzeltme listesi — 45 satır: TEYİTLİ 1 · TEYİTSİZ 8 · BULUNAMADI 3 · OKUNAMADI 1 · ARANMADI 32 (TDV 403)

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


---

## ② Pencerede gövde değişmeyen / eşik altı — 1. yarı 130 satır: A62 B2 C32 D32 E2

# Olay-harita uyum incelemesi: Osmanlı/Selçuklu/beylikler, parti 2 (22 Aralık 2026)

Girdi: `inc-osm-2.tsv`, 130 UYUMSUZ satır. Yöntem: madde kaydı + data/yerlesimler*.js `s:`/`isg:` zincirleri (betikle, harita okunmadı). Veriye yazılmadı. Zincir sınırı = ±60 gün içinde dönem başı/sonu.

## Sınıf sayıları
- A ÖLÇÜT-ALARMI: 62
- B MADDE-GÜNÜ-YANLIŞ: 2
- C HARİTA-HATASI-MUHTEMEL: 32
- D MOTOR-PETEK-YAN-ETKİSİ: 32
- E ÖLÇÜLEMEDİ: 2

Genel notlar:
1. Osmanlı yerleşimlerinde sahip, `s:` yoksa `kd:/m:` ile örtük (Osmanlı); bu yüzden Osmanlı kaybı/kazancı olaylarında yerleşim `s:`/`isg:` kaydı yoksa kırılma yoktur: C satırlarının çoğu stub yerleşim (Muş, Mekke, Medine, İzmir, Batum, Annaba, Bicâye, Tobruk, Bingazi, Lofça).
2. A satırlarının çoğu taraf eşlemesi: olay Osmanlı dışı devletin (Cezayir Ocağı, Konstantin Beyliği, Memlük, çelebi devletleri, Mehdî vb.) topraklarıdır; zincir doğru, `taraflar: ["osmanli"]` ya da araç eşlemesi yanlış.
3. D satırlarında zincir olay gününde kırılıyor (Özi, Hotin, Bender, İsmail, Rodos, Onikiada, Yanya vb.); küçük petek Osmanlı gövdesini eşik üstüne taşımıyor.
4. C kararları "muhtemel": Tebriz/Nasuh, Suriye 1833/1840, Yanova yalnız zincir okunarak; kaynakla doğrulanmadı.

## B listesi
anahtar kimlik | gün | devlet | sınıf | gerekçe | öneri
- OLAYLAR_EK4[18] m-014861 | 1820-11-01 | osmanli | B | Dongola zinciri funj..1821-01-04; madde 1820-11-01 (64 gün fark, ±30 aşıyor); 1821-1885 arası sahip boş | Dongola kırılmasını kaynakla doğrula: madde ya da zincir günü; 1821-1885 misir-kavalali ekle
- OLAYLAR_EK5[365] m-017283 | 1918-03-03 | osmanli | B | Kars zinciri 1918-04-25, Ardahan 1918-04-03; madde 1918-03-03 (hukukî model) 31-52 gün | Kars/Ardahan/Batum günü için hukukî/fiilî model (Emre kararı #12) ile madde ya da zinciri hizala

## C listesi
anahtar kimlik | gün | devlet | sınıf | gerekçe | öneri
- OLAYLAR[41] m-012744 | 1672-10-18 | osmanli | C | Bucaş: Podolya/Kamaniçe Osmanlı kazanımı; Bucaş ve Kamaniçe yerleşimlerinde s:/kd: yok (stub), gövde değişmiyor | Kamaniçe ve Podolya yerleşimlerine kaynaklı Osmanlı dönemi (1672) yaz; odak_yer Kamaniçe
- OLAYLAR[76] m-017710 | 1922-09-09 | osmanli | C | İzmir yerleşimi stub (s:/isg: yok); 1919 Yunan işgali ve 1922-09-09 kurtuluş zincirde yok | İzmir: isg:[1919-05-15..1922-09-09 yunanistan] ekle (kaynak doğrula)
- OLAYLAR_EK[83] m-017434 | 1919-01-10 | osmanli | C | Medine yerleşimi stub (s: yok); teslim Hicaz'a geçişi zincirde yok | Medine/Hicaz için 1919-01-10 kaynaklı sahip kırılması (hicaz krallığı/haşimi) ekle
- OLAYLAR_EK[84] m-017462 | 1919-05-15 | osmanli | C | İzmir stub; 1919-05-15 Yunan işgali zincirde yok | İzmir isg yunanistan 1919-05-15
- OLAYLAR_EK2[58] m-011802 | 1590-03-21 | osmanli | C | odak_yer İstanbul; Tebriz s: 1501-07-01..1736-03-08 safevi kesintisiz, 1585-1603 Osmanlı dönemi s:de yok | Tebriz için 1585-1603 Osmanlı dönemi (isg/s) kaynakla ekle; odak_yer Tebriz
- OLAYLAR_EK2[60] m-012120 | 1612-11-20 | osmanli | C | Nasuh Paşa iadesi: Tebriz/Revan/Gence Safevi zinciri 1612'de kırılmıyor (Revan s: 1747 sonrası tek dönem); odak İstanbul | Tebriz-Revan-Şirvan 1612 geri verilişi için sahip kırılması (kaynak doğrulat); odak_yer Tebriz
- OLAYLAR_EK3[2] m-009135 | 1403-02-01 | osmanli | C | Ahtapolu/İğneada/Rezve stub (s: yok); Bizans'a bırakılan kıyı şeridi zincirde yok | Istıranca kıyısı yerleşimlerine 1403 Bizans dönemi ekle (kaynakla)
- OLAYLAR_EK4[8] m-014652 | 1811-10-01 | osmanli | C | Yenbu stub; Hicaz sahip zinciri (Vehhabi/Mısır) yok | Yenbu/Hicaz için 1811 Mısır-Kavalali dönemi ekle (kaynakla)
- OLAYLAR_EK4[21] m-014892 | 1821-08-19 | osmanli | C | Kordofan/Ubeyyid stub; 1821 Mısır fethi zincirde yok | Ubeyyid/Kordofan misir-kavalali 1821-08-19 ekle
- OLAYLAR_EK4[50] m-015170 | 1833-05-06 | osmanli | C | Kütahya uzlaşması Suriye/Adana'yı Kavalalı'ya verdi; Halep/Şam zincirinde 1832-1840 misir-kavalali yok | Suriye şehirlerine 1833 misir-kavalali dönemi ekle (kaynakla)
- OLAYLAR_EK4[65] m-015326 | 1840-11-27 | osmanli | C | 1840 Suriye Mısır'dan alınıyor; Halep zincirinde 1832-1840 misir-kavalali kırılması yok | Suriye şehirleri 1832..1840 misir-kavalali, 1840-11 Osmanlı
- OLAYLAR_EK5[23] m-009119 | 1402-09-15 | osmanli | C | Karaman zinciri 1402-09-15 var; Germiyan/Menteşe/Aydın/Teke/Candar zincirleri stub ya da yok | öteki beyliklere 1402-09 Osmanlı->beylik kırılması ekle (kaynakla)
- OLAYLAR_EK5[24] m-009121 | 1402-12-14 | osmanli | C | İzmir stub; Timur 1402-12-14 zincirde yok | İzmir 1402-12-14 timurlu (kaynakla)
- OLAYLAR_EK5[25] m-009123 | 1402-12-20 | osmanli | C | Bursa/Balıkesir zincirinde 1402-12-20 yakınında kırılma yok; Îsâ Çelebi kaydı yok | Bursa/Karesi için isa-celebi dönemi (kaynakla) ya da yıl düzeyi
- OLAYLAR_EK5[257] m-013908 | 1775-05-07 | osmanli | C | Bukovina/Kuzey Boğdan yerleşimleri yok; Çernivtsi/Suçava için Avusturya devri zincirde yok | Bukovina şehirlerine 1775-05-07 macaristan-habsburg kırılması (kaynakla)
- OLAYLAR_EK5[274] m-014449 | 1803-04-30 | osmanli | C | Mekke stub (577 karakter, s: yok); Vehhabi dönemi yok | Mekke/Medine 1803-04-30..1803-08-06 suud-birinci (kaynakla)
- OLAYLAR_EK5[275] m-014453 | 1803-08-06 | osmanli | C | Mekke stub; Gālib dönüşü zincirde yok | aynı kayıt (Mekke 1803-08-06)
- OLAYLAR_EK5[431] m-013353 | 1723-08-01 | osmanli | C | Şamahı/Tiflis zincirinde 1723 Osmanlı girişi yok (sonrası boşluk) | Şamahı-Tiflis 1723-24 Osmanlı dönemi (kaynakla)
- OLAYLAR_EK5[438] m-014183 | 1792-02-12 | osmanli | C | Vehrân (Oran) yerleşim adı bulunamadı; 1792 devri zincirde yok | Oran yerleşimi bul/ekle: 1792-02-12 ispanya->cezayir-ocagi
- OLAYLAR_EK5[452] m-017566 | 1920-07-07 | osmanli | C | Batum stub (403 karakter, s: yok); 1920-07-07 Gürcü devri zincirde yok | Batum 1920-07-07 gürcistan; 1918-03 Osmanlı
- OLAYLAR_EK5[477] m-017151 | 1916-08-07 | osmanli | C | Muş stub (169 karakter, s: yok); 1916 Rus işgali ve geri alma zincirde yok | Muş isg:[rusya 1916-02..1916-08-07] ve sonrası (kaynakla)
- OLAYLAR_EK5[478] m-017157 | 1916-08-25 | osmanli | C | Muş stub; 1916-08-25 yeniden Rus eline geçiş zincirde yok | Muş isg rusya 1916-08-25..1917 (kaynakla)
- OLAYLAR_EK5[479] m-017213 | 1917-05-01 | osmanli | C | Muş stub; 1917-05-01 kesin kurtuluş zincirde yok | Muş isg bitişi 1917-05-01
- OLAYLAR_EK6[27] m-012991 | 1693-05-27 | osmanli | C | Yanova zincirinde 1693-05-27 yakında kırılma yok | Yanova 1693 Habsburg kırılması (kaynakla)
- OLAYLAR_EK6[46] m-015135 | 1832-03-01 | osmanli | C | Annaba stub (151 karakter); 1832-03-01 Fransız işgali zincirde yok | Annaba isg fransa 1832-03-01 (kaynakla)
- OLAYLAR_EK6[48] m-015182 | 1833-09-29 | osmanli | C | Bicâye stub; 1833-09-29 işgal zincirde yok | Bicâye isg fransa 1833-09-29 (kaynakla)
- OLAYLAR_EK6[52] m-016265 | 1883-01-19 | osmanli | C | Ubeyyid/Kordofan stub; 1883 Mehdî geçişi zincirde yok | Ubeyyid mehdi 1883-01-19
- OLAYLAR_EK6[61] m-016899 | 1913-03-26 | osmanli | C | Edirne zinciri 1413-1920 boş (Osmanlı kalan); 1913-03-26 Bulgar işgali yok (alan farkı 28 gün kayık başka yerde) | Edirne isg bulgaristan-kralligi 1913-03-26..1913-07-?? (kaynakla)
- OLAYLAR_EK9[13] m-015241 | 1837-10-13 | osmanli | C | Konstantin zinciri 1837-10-13 civarında kırılma yok (hafsi..1519); Konstantin Beyliği->Fransa kırılması zincirde yok | Konstantin 1837-10-13 fransa-cumhuriyet ekle; odak_yer
- OLAYLAR_EK9[17] m-016806 | 1911-10-08 | osmanli | C | Tobruk stub (75 karakter); 1911 İtalyan işgali zincirde yok | Tobruk 1911-10-04? italya (kaynakla)
- OLAYLAR_EK9[20] m-016813 | 1911-10-21 | osmanli | C | Bingazi stub (16 karakter); 1911-10-21 zincirde yok | Bingazi italya 1911-10-21
- OLAYLAR_EK10[11] m-016132 | 1877-08-23 | osmanli | C | Lofça stub (422 karakter); 1877-08-23 Rus işgali zincirde yok | Lofça isg rusya 1877-08-23..1878-?? (kaynakla)

## Satır tablosu (anahtar kimlik | gün | devlet | sınıf | gerekçe | öneri)
OLAYLAR[31] m-011279 | 1555-05-29 | osmanli | A | Amasya barışı sınır tarifi; toprak devri yok | ölçüt dışı: türü sınır/barış say
OLAYLAR[41] m-012744 | 1672-10-18 | osmanli | C | Bucaş: Podolya/Kamaniçe Osmanlı kazanımı; Bucaş ve Kamaniçe yerleşimlerinde s:/kd: yok (stub), gövde değişmiyor | Kamaniçe ve Podolya yerleşimlerine kaynaklı Osmanlı dönemi (1672) yaz; odak_yer Kamaniçe
OLAYLAR[52] m-014342 | 1798-07-01 | osmanli | D | Kahire zinciri 1798-07-22 fransa-cumhuriyet kırılması var (1 gün); Mısır ülke adı tek stub yerleşim | odak_yer Kahire/İskenderiye yap; ölçüt çok-odak
OLAYLAR[64] m-016221 | 1881-05-12 | osmanli | A | Tunus zinciri 1881-05-12 tunus-beyligi-fransiz kırılması var; Osmanlı gövdesi Tunus'ta değil (nominal), 2. odak İstanbul | taraflar: tunus-beyligi-fransiz/fransa; odak_yer Tunus
OLAYLAR[65] m-016253 | 1882-09-13 | osmanli | D | Kahire zinciri 1882-09-13 ingiltere kırılması var; Osmanlı petek farkı eşik altı | odak_yer Kahire; taraf eşlemesi misir-kavalali
OLAYLAR[68] m-016907 | 1913-05-30 | osmanli | A | Londra Antlaşması odak_yer Londra (1478 km); alan farkı Rumeli kaybıyla zaten görünüyor | odak_yer İstanbul/Edirne yerine Rumeli; ölçütü yakınlık dışı bırak
OLAYLAR[76] m-017710 | 1922-09-09 | osmanli | C | İzmir yerleşimi stub (s:/isg: yok); 1919 Yunan işgali ve 1922-09-09 kurtuluş zincirde yok | İzmir: isg:[1919-05-15..1922-09-09 yunanistan] ekle (kaynak doğrula)
OLAYLAR[77] m-017718 | 1922-11-01 | osmanli | A | Saltanatın kaldırılması kurum olayı; toprak devri değil | toprak:true kaldır; tür taht
OLAYLAR[79] m-017756 | 1923-10-29 | osmanli | A | tbmm-turkiye -> turkiye-cumhuriyeti zincir kırılması 1923-10-29 var; Osmanlı gövdesi -35 km2 eşik altı | taraflar turkiye-cumhuriyeti; ölçüt kuruluşta ardıl devleti ara
OLAYLAR_EK[66] m-013238 | 1715-07-01 | osmanli | D | Mora (Tripoliçe) zinciri 1715-07-01 venedik bitişi var; gövde Mora dışı bir yerde değişmiş | motor: yerel petek farkı; kayma yok
OLAYLAR_EK[68] m-014088 | 1788-12-17 | osmanli | D | Özi zinciri 1788-12-17 rusya kırılması var; küçük kale peteği gövdeyi eşik üstüne taşımıyor | değişiklik gerekmez
OLAYLAR_EK[81] m-017253 | 1917-12-09 | osmanli | D | Kudüs zinciri 1917-12-09 ingiltere kırılması var; değişen gövde 8724 km uzakta (başka yerde) | odak_yer kontrol; veri doğru
OLAYLAR_EK[83] m-017434 | 1919-01-10 | osmanli | C | Medine yerleşimi stub (s: yok); teslim Hicaz'a geçişi zincirde yok | Medine/Hicaz için 1919-01-10 kaynaklı sahip kırılması (hicaz krallığı/haşimi) ekle
OLAYLAR_EK[84] m-017462 | 1919-05-15 | osmanli | C | İzmir stub; 1919-05-15 Yunan işgali zincirde yok | İzmir isg yunanistan 1919-05-15
OLAYLAR_EK[85] m-017535 | 1920-03-16 | osmanli | E | İstanbul 7 dönem, 1920-03-16 yakınında kırılma yok; isg: kaydı bu incelemede ölçülmedi (İstanbul işgali 1918 ile birlikte tutuluyor olabilir) | İstanbul isg kayıtlarına bak; resmî işgal günü için isg: ayrımı
OLAYLAR_EK[94] m-008701 | 1373-05-01 | osmanli | A | Bizans vasallığı toprak devri değil | toprak:true kaldır, tür vassal
OLAYLAR_EK[96] m-008984 | 1394-10-10 | osmanli | A | Rovine savaşı muharebe; mülkiyet değişimi yok | toprak:true kaldır
OLAYLAR_EK[98] m-009141 | 1403-06-01 | osmanli | D | Selanik zinciri 1403-06-01 bizans kırılması var (Gelibolu odak) | odak_yer Selanik
OLAYLAR_EK[102] m-009399 | 1423-09-14 | osmanli | D | Selanik zinciri 1423-09-14 bizans->venedik kırılması var | değişiklik gerekmez
OLAYLAR_EK[107] m-009608 | 1444-06-12 | osmanli | A | Edirne-Segedin barışı; toprak devri değil (Sırbistan/Eflak sınırı) | ölçüt dışı
OLAYLAR_EK2[39] m-009807 | 1459-03-07 | osmanli | D | Dubrovnik zinciri 1459-03-07 macaristan->dubrovnik kırılması var; haraç vasallığı | Osmanlı gövdesi etkilenmez; taraf dubrovnik
OLAYLAR_EK2[56] m-011729 | 1583-05-09 | osmanli | A | Meşaleler savaşı muharebe günü; Şirvan zaten 1578-83 fethiyle Osmanlı | toprak:true kaldır ya da fetih gününe taşı (kaynakla)
OLAYLAR_EK2[58] m-011802 | 1590-03-21 | osmanli | C | odak_yer İstanbul; Tebriz s: 1501-07-01..1736-03-08 safevi kesintisiz, 1585-1603 Osmanlı dönemi s:de yok | Tebriz için 1585-1603 Osmanlı dönemi (isg/s) kaynakla ekle; odak_yer Tebriz
OLAYLAR_EK2[60] m-012120 | 1612-11-20 | osmanli | C | Nasuh Paşa iadesi: Tebriz/Revan/Gence Safevi zinciri 1612'de kırılmıyor (Revan s: 1747 sonrası tek dönem); odak İstanbul | Tebriz-Revan-Şirvan 1612 geri verilişi için sahip kırılması (kaynak doğrulat); odak_yer Tebriz
OLAYLAR_EK3[2] m-009135 | 1403-02-01 | osmanli | C | Ahtapolu/İğneada/Rezve stub (s: yok); Bizans'a bırakılan kıyı şeridi zincirde yok | Istıranca kıyısı yerleşimlerine 1403 Bizans dönemi ekle (kaynakla)
OLAYLAR_EK3[3] m-009142 | 1403-06-15 | osmanli | D | Selanik zinciri 1403-06-01 (14 gün); Gelibolu odak | odak_yer Selanik
OLAYLAR_EK3[7] m-009234 | 1410-05-06 | osmanli | A | Bursa/Ankara zincirleri 1410-05-06 suleyman->mehmed-celebi kırılması var; taraf osmanli değil | taraflar mehmed-celebi/suleyman-celebi
OLAYLAR_EK3[9] m-009251 | 1411-02-17 | osmanli | A | Edirne zinciri 1411-02-17 musa-celebi kırılması var; taht olayı | taraf eşlemesi: musa-celebi
OLAYLAR_EK4[8] m-014652 | 1811-10-01 | osmanli | C | Yenbu stub; Hicaz sahip zinciri (Vehhabi/Mısır) yok | Yenbu/Hicaz için 1811 Mısır-Kavalali dönemi ekle (kaynakla)
OLAYLAR_EK4[16] m-014828 | 1818-09-09 | osmanli | D | Dir'iye zinciri 1818-09-09 suud-birinci bitişi var | değişiklik gerekmez
OLAYLAR_EK4[18] m-014861 | 1820-11-01 | osmanli | B | Dongola zinciri funj..1821-01-04; madde 1820-11-01 (64 gün fark, ±30 aşıyor); 1821-1885 arası sahip boş | Dongola kırılmasını kaynakla doğrula: madde ya da zincir günü; 1821-1885 misir-kavalali ekle
OLAYLAR_EK4[19] m-014864 | 1820-12-04 | osmanli | A | Savaş günü; Merevî stub; mülkiyet kırılması beklenmez | toprak:true kaldır
OLAYLAR_EK4[21] m-014892 | 1821-08-19 | osmanli | C | Kordofan/Ubeyyid stub; 1821 Mısır fethi zincirde yok | Ubeyyid/Kordofan misir-kavalali 1821-08-19 ekle
OLAYLAR_EK4[29] m-015009 | 1827-07-06 | osmanli | A | Londra Antlaşması diplomatik; özerklik dayatması | toprak:true kaldır
OLAYLAR_EK4[30] m-015041 | 1828-08-06 | osmanli | A | Sözleşme karar günü; boşaltma 1828-10-05 | ölçüt dışı
OLAYLAR_EK4[31] m-015044 | 1828-10-05 | osmanli | A | Mısır çekilmesi askerî; Mora mülkiyeti Yunan isyanıyla belirsiz, kesin sahip kırılması yok (Mora zinciri 5 dönem) | toprak:true kaldır ya da Yunan sahip kırılmasıyla bağla
OLAYLAR_EK4[50] m-015170 | 1833-05-06 | osmanli | C | Kütahya uzlaşması Suriye/Adana'yı Kavalalı'ya verdi; Halep/Şam zincirinde 1832-1840 misir-kavalali yok | Suriye şehirlerine 1833 misir-kavalali dönemi ekle (kaynakla)
OLAYLAR_EK4[59] m-015289 | 1839-07-14 | osmanli | A | Donanma teslimi toprak değil | toprak:true kaldır
OLAYLAR_EK4[65] m-015326 | 1840-11-27 | osmanli | C | 1840 Suriye Mısır'dan alınıyor; Halep zincirinde 1832-1840 misir-kavalali kırılması yok | Suriye şehirleri 1832..1840 misir-kavalali, 1840-11 Osmanlı
OLAYLAR_EK5[14] m-008216 | 1333-08-01 | osmanli | A | vasallık/haraç; toprak değişimi yok | toprak:true kaldır
OLAYLAR_EK5[23] m-009119 | 1402-09-15 | osmanli | C | Karaman zinciri 1402-09-15 var; Germiyan/Menteşe/Aydın/Teke/Candar zincirleri stub ya da yok | öteki beyliklere 1402-09 Osmanlı->beylik kırılması ekle (kaynakla)
OLAYLAR_EK5[24] m-009121 | 1402-12-14 | osmanli | C | İzmir stub; Timur 1402-12-14 zincirde yok | İzmir 1402-12-14 timurlu (kaynakla)
OLAYLAR_EK5[25] m-009123 | 1402-12-20 | osmanli | C | Bursa/Balıkesir zincirinde 1402-12-20 yakınında kırılma yok; Îsâ Çelebi kaydı yok | Bursa/Karesi için isa-celebi dönemi (kaynakla) ya da yıl düzeyi
OLAYLAR_EK5[27] m-009153 | 1404-03-01 | osmanli | A | Bursa zinciri 1404-03-01 mehmed->suleyman-celebi kırılması var; taraf eşleşmesi | taraflar suleyman-celebi
OLAYLAR_EK5[30] m-009208 | 1408-06-01 | osmanli | A | Sivas zinciri 1408-06-01 timurlu->mehmed-celebi kırılması var | taraflar mehmed-celebi
OLAYLAR_EK5[31] m-009232 | 1410-02-13 | osmanli | A | Edirne zinciri 1410-02-13 suleyman->musa-celebi var | taraflar musa-celebi
OLAYLAR_EK5[103] m-010381 | 1502-03-01 | osmanli | A | Altın Orda/Kırım olayı; Osmanlı gövdesiyle ilgisiz | taraflar altinorda/kirim
OLAYLAR_EK5[104] m-010385 | 1502-12-14 | osmanli | A | Barış antlaşması; Modon/Koron 1500 öncesi Venedik'ten alınmış (Modon zinciri 1500-08-10) | ölçüt dışı
OLAYLAR_EK5[112] m-010605 | 1516-06-20 | osmanli | A | Zebîd zinciri 1516-06-20 tahiri->memluk kırılması var; Osmanlı gövdesi etkilenmez | taraflar memluk
OLAYLAR_EK5[143] m-010869 | 1529-09-08 | osmanli | E | Budin/Buda yerleşim adı bulunamadı (Buda/Budin/Pest adlarıyla yapılan arama) | yerleşim adını belirle; Zapolya (erdel) sahipliği kaynakla
OLAYLAR_EK5[164] m-011569 | 1573-03-07 | osmanli | A | Kıbrıs 1571'de Osmanlı; antlaşma tanıma | toprak:true kaldır
OLAYLAR_EK5[201] m-012591 | 1657-08-25 | osmanli | D | Bozcaada zinciri 1656-07-13..1657-08-25 venedik bitişi var; çok küçük petek | değişiklik gerekmez
OLAYLAR_EK5[218] m-013074 | 1700-07-14 | osmanli | A | Azak zinciri rusya 1696-08-06 fiilî, 1700 hukukî devir; odak İstanbul | odak_yer Azak; fiilî/hukukî ayrımı ic_not
OLAYLAR_EK5[223] m-013192 | 1711-07-21 | osmanli | D | Azak zinciri rusya..1711-07-21 bitişi var (fiilî teslim 1712, ic_not beyanlı) | odak_yer Azak
OLAYLAR_EK5[234] m-013368 | 1724-06-24 | osmanli | A | Paylaşma antlaşması; odak İstanbul; kazanımlar Tebriz/Hemedan 332 km uzakta görünüyor | odak_yer Hemedan/Tebriz
OLAYLAR_EK5[236] m-013399 | 1727-10-04 | osmanli | A | Antlaşma 1724 fethini tasdik; devir yok | ölçüt dışı
OLAYLAR_EK5[240] m-013492 | 1736-09-01 | osmanli | A | Antlaşma Nadir Şah'ın kazanımını onaylar; odak İstanbul | odak_yer Revan/Tiflis
OLAYLAR_EK5[241] m-013502 | 1737-07-11 | osmanli | D | Özi zinciri 1737-07-11 rusya kırılması var | değişiklik gerekmez
OLAYLAR_EK5[243] m-013544 | 1739-12-12 | osmanli | D | Özi zinciri rusya..1739-12-12 bitişi var | değişiklik gerekmez
OLAYLAR_EK5[252] m-013817 | 1769-09-20 | osmanli | D | Hotin isg: rusya 1769-09-20 var | değişiklik gerekmez
OLAYLAR_EK5[254] m-013847 | 1771-07-01 | osmanli | D | Bahçesaray isg: rusya 1771-07-01 var; Kırım Hanlığı Osmanlı gövdesi değil | taraflar kirim
OLAYLAR_EK5[257] m-013908 | 1775-05-07 | osmanli | C | Bukovina/Kuzey Boğdan yerleşimleri yok; Çernivtsi/Suçava için Avusturya devri zincirde yok | Bukovina şehirlerine 1775-05-07 macaristan-habsburg kırılması (kaynakla)
OLAYLAR_EK5[263] m-014142 | 1790-12-22 | osmanli | D | İsmail zinciri 1790-12-22 rusya kırılması var | değişiklik gerekmez
OLAYLAR_EK5[274] m-014449 | 1803-04-30 | osmanli | C | Mekke stub (577 karakter, s: yok); Vehhabi dönemi yok | Mekke/Medine 1803-04-30..1803-08-06 suud-birinci (kaynakla)
OLAYLAR_EK5[275] m-014453 | 1803-08-06 | osmanli | C | Mekke stub; Gālib dönüşü zincirde yok | aynı kayıt (Mekke 1803-08-06)
OLAYLAR_EK5[285] m-014939 | 1824-06-01 | osmanli | A | Riyad zinciri 1824-06-01 misir-kavalali->suud-ikinci var | taraflar suud-ikinci
OLAYLAR_EK5[286] m-014996 | 1826-10-07 | osmanli | A | Akkirman antlaşması özerklik tavizi; devir yok | toprak:true kaldır
OLAYLAR_EK5[295] m-015272 | 1839-01-19 | osmanli | A | Aden zinciri 1839-01-19 yemen-zeydi->ingiltere var; Aden Osmanlı değildi | taraflar ingiltere/yemen-zeydi
OLAYLAR_EK5[305] m-015657 | 1859-02-05 | osmanli | A | Eflak-Boğdan birleşmesi vasal devletin içi | taraflar romanya
OLAYLAR_EK5[311] m-015757 | 1862-02-21 | osmanli | A | Romanya adı; toprak değişimi yok | toprak:true kaldır
OLAYLAR_EK5[332] m-016144 | 1878-01-31 | osmanli | A | Mütareke; devir yok (Ayastefanos/Berlin ayrı) | toprak:true kaldır
OLAYLAR_EK5[365] m-017283 | 1918-03-03 | osmanli | B | Kars zinciri 1918-04-25, Ardahan 1918-04-03; madde 1918-03-03 (hukukî model) 31-52 gün | Kars/Ardahan/Batum günü için hukukî/fiilî model (Emre kararı #12) ile madde ya da zinciri hizala
OLAYLAR_EK5[372] m-017607 | 1920-12-03 | osmanli | A | Kars zinciri 1920-10-30 tbmm-turkiye; Gümrü sonradan tasdik (34 gün) | ölçüt dışı; teyit
OLAYLAR_EK5[375] m-017663 | 1921-10-20 | osmanli | A | Antlaşma; boşaltma sonraki aylarda | boşaltma günlerini ayrı madde
OLAYLAR_EK5[376] m-017714 | 1922-10-11 | osmanli | A | Mütareke; devir İstanbul 1923-10-02 | ölçüt dışı
OLAYLAR_EK5[431] m-013353 | 1723-08-01 | osmanli | C | Şamahı/Tiflis zincirinde 1723 Osmanlı girişi yok (sonrası boşluk) | Şamahı-Tiflis 1723-24 Osmanlı dönemi (kaynakla)
OLAYLAR_EK5[438] m-014183 | 1792-02-12 | osmanli | C | Vehrân (Oran) yerleşim adı bulunamadı; 1792 devri zincirde yok | Oran yerleşimi bul/ekle: 1792-02-12 ispanya->cezayir-ocagi
OLAYLAR_EK5[452] m-017566 | 1920-07-07 | osmanli | C | Batum stub (403 karakter, s: yok); 1920-07-07 Gürcü devri zincirde yok | Batum 1920-07-07 gürcistan; 1918-03 Osmanlı
OLAYLAR_EK5[477] m-017151 | 1916-08-07 | osmanli | C | Muş stub (169 karakter, s: yok); 1916 Rus işgali ve geri alma zincirde yok | Muş isg:[rusya 1916-02..1916-08-07] ve sonrası (kaynakla)
OLAYLAR_EK5[478] m-017157 | 1916-08-25 | osmanli | C | Muş stub; 1916-08-25 yeniden Rus eline geçiş zincirde yok | Muş isg rusya 1916-08-25..1917 (kaynakla)
OLAYLAR_EK5[479] m-017213 | 1917-05-01 | osmanli | C | Muş stub; 1917-05-01 kesin kurtuluş zincirde yok | Muş isg bitişi 1917-05-01
OLAYLAR_EK5[497] m-008871 | 1387-01-22 | osmanli | A | taraflar osmanli yanlış: Muş Karakoyunlu->Timurlu; kesinlik yıl | taraflar karakoyunlu/timurlu
OLAYLAR_EK6[27] m-012991 | 1693-05-27 | osmanli | C | Yanova zincirinde 1693-05-27 yakında kırılma yok | Yanova 1693 Habsburg kırılması (kaynakla)
OLAYLAR_EK6[30] m-013835 | 1770-09-27 | osmanli | D | Bender zinciri 1770-09-27 rusya kırılması var | değişiklik gerekmez
OLAYLAR_EK6[32] m-014520 | 1806-05-27 | osmanli | A | Dubrovnik zinciri 1806-05-27 dubrovnik->fransa var; Osmanlı gövdesi değil | taraflar fransa-cumhuriyet
OLAYLAR_EK6[44] m-015087 | 1830-07-05 | osmanli | A | Cezayir zinciri 1830-07-05 cezayir-ocagi->fransa var; Cezayir Ocağı ayrı devlet | taraflar cezayir-ocagi
OLAYLAR_EK6[46] m-015135 | 1832-03-01 | osmanli | C | Annaba stub (151 karakter); 1832-03-01 Fransız işgali zincirde yok | Annaba isg fransa 1832-03-01 (kaynakla)
OLAYLAR_EK6[48] m-015182 | 1833-09-29 | osmanli | C | Bicâye stub; 1833-09-29 işgal zincirde yok | Bicâye isg fransa 1833-09-29 (kaynakla)
OLAYLAR_EK6[49] m-015265 | 1838-10-13 | osmanli | A | Setif zinciri 1838-10-13 konstantin-beyligi->fransa var | taraflar konstantin-beyligi
OLAYLAR_EK6[50] m-015373 | 1844-03-04 | osmanli | A | Biskra zinciri 1844-03-04 konstantin-beyligi->fransa var | taraflar konstantin-beyligi
OLAYLAR_EK6[52] m-016265 | 1883-01-19 | osmanli | C | Ubeyyid/Kordofan stub; 1883 Mehdî geçişi zincirde yok | Ubeyyid mehdi 1883-01-19
OLAYLAR_EK6[56] m-016832 | 1912-05-04 | osmanli | D | Rodos/Lindos zinciri 1912-05-04 italya var | değişiklik gerekmez
OLAYLAR_EK6[57] m-016834 | 1912-05-12 | osmanli | D | Onikiada zincirleri 1912-05-12 italya var | değişiklik gerekmez
OLAYLAR_EK6[58] m-016835 | 1912-05-20 | osmanli | D | İstanköy 1912-05-20 italya var | değişiklik gerekmez
OLAYLAR_EK6[59] m-016836 | 1912-07-17 | osmanli | D | Nikarya/Fornoz 1912-07-17 yunanistan var | değişiklik gerekmez
OLAYLAR_EK6[60] m-016894 | 1913-03-06 | osmanli | D | Yanya/Parga 1913-03-06 yunanistan var | değişiklik gerekmez
OLAYLAR_EK6[61] m-016899 | 1913-03-26 | osmanli | C | Edirne zinciri 1413-1920 boş (Osmanlı kalan); 1913-03-26 Bulgar işgali yok (alan farkı 28 gün kayık başka yerde) | Edirne isg bulgaristan-kralligi 1913-03-26..1913-07-?? (kaynakla)
OLAYLAR_EK6[64] m-017553 | 1920-05-27 | osmanli | A | Gümülcine zinciri yunanistan 1920-05-22 (5 gün); Batı Trakya 1913'te Bulgaristan'a; Osmanlı gövdesi etkilenmez | taraflar yunanistan
OLAYLAR_EK7[89] m-014607 | 1809-12-02 | osmanli | D | İbrail isg kaydı var; tarihi bu incelemede ölçülmedi | isg tarihini kontrol et
OLAYLAR_EK7[90] m-014630 | 1810-09-26 | osmanli | D | Rusçuk zinciri 1810-09-26 rusya var | değişiklik gerekmez
OLAYLAR_EK7[96] m-015036 | 1828-06-23 | osmanli | D | İbrail isg kaydı var; 1828 tarihi ölçülmedi | isg tarihini kontrol et
OLAYLAR_EK7[99] m-015085 | 1830-06-14 | osmanli | A | Çıkarma savaş günü; Cezayir zinciri 1830-07-05 | toprak:true kaldır
OLAYLAR_EK7[100] m-015089 | 1830-08-09 | osmanli | A | Cezayir ocağı ayrı devlet; zincir 1830-07-05 (35 gün önce) | taraflar cezayir-ocagi; madde günü 07-05 ile hizala
OLAYLAR_EK8[11] m-015079 | 1830-02-03 | osmanli | A | Londra Protokolü bağımsızlık; odak Londra | odak_yer Mora/Atina
OLAYLAR_EK8[13] m-017579 | 1920-08-10 | osmanli | A | Sevr; odak Paris; yürürlüğe girmedi | ölçüt dışı
OLAYLAR_EK9[6] m-016056 | 1874-11-02 | osmanli | A | El-Fâşir zinciri Darfur->misir-kavalali 1874-11-02 var | taraflar misir-kavalali/darfur
OLAYLAR_EK9[7] m-016277 | 1883-12-23 | osmanli | A | Darfur zinciri 1883-12-23 misir->mehdi var | taraflar mehdi
OLAYLAR_EK9[8] m-016290 | 1884-01-15 | osmanli | A | El-Fâşir, 23 gün sonra; Darfur zinciri 1883-12-23 | taraflar mehdi; gün hizala
OLAYLAR_EK9[9] m-013567 | 1741-06-20 | osmanli | A | Tabarka Tunus Beyliği konusu; Osmanlı gövdesi değil | taraflar tunus-beyligi
OLAYLAR_EK9[11] m-016299 | 1884-06-03 | osmanli | A | Hewett antlaşması; Osmanlı gövdesi değil | taraflar misir/habesistan
OLAYLAR_EK9[13] m-015241 | 1837-10-13 | osmanli | C | Konstantin zinciri 1837-10-13 civarında kırılma yok (hafsi..1519); Konstantin Beyliği->Fransa kırılması zincirde yok | Konstantin 1837-10-13 fransa-cumhuriyet ekle; odak_yer
OLAYLAR_EK9[15] m-016251 | 1882-07-11 | osmanli | A | İskenderiye bombardımanı toprak değil | toprak:true kaldır
OLAYLAR_EK9[17] m-016806 | 1911-10-08 | osmanli | C | Tobruk stub (75 karakter); 1911 İtalyan işgali zincirde yok | Tobruk 1911-10-04? italya (kaynakla)
OLAYLAR_EK9[18] m-016807 | 1911-10-09 | osmanli | D | Trablus zinciri 1911-10-09 italya var | değişiklik gerekmez
OLAYLAR_EK9[19] m-016811 | 1911-10-16 | osmanli | D | Derne zinciri 1911-10-16 italya var | değişiklik gerekmez
OLAYLAR_EK9[20] m-016813 | 1911-10-21 | osmanli | C | Bingazi stub (16 karakter); 1911-10-21 zincirde yok | Bingazi italya 1911-10-21
OLAYLAR_EK9[21] m-016817 | 1911-11-05 | osmanli | A | Roma ilhak kararnamesi; odak Roma yanlış | odak_yer Trablus
OLAYLAR_EK9[23] m-016527 | 1896-09-23 | osmanli | A | Dongola zinciri mehdi..1899-01-19 (hukukî); madde 1896 fiilî; Osmanlı gövdesi değil | taraflar misir; hukukî/fiilî beyan
OLAYLAR_EK9[26] m-016268 | 1883-06-08 | osmanli | A | Marsa Sözleşmesi; protektora 1881'de | toprak:true kaldır
OLAYLAR_EK9[27] m-014346 | 1798-07-21 | osmanli | D | Kahire zinciri 1798-07-22 fransa var (1 gün) | değişiklik gerekmez
OLAYLAR_EK10[11] m-016132 | 1877-08-23 | osmanli | C | Lofça stub (422 karakter); 1877-08-23 Rus işgali zincirde yok | Lofça isg rusya 1877-08-23..1878-?? (kaynakla)
OLAYLAR_EK10[36] m-014077 | 1788-04-24 | osmanli | D | Böğürdelen zinciri 1788-04-24 macaristan-habsburg var | değişiklik gerekmez
OLAYLAR_EK12[0] m-011372 | 1560-03-12 | osmanli | A | Cerbe savaşı muharebe günü; devir sonrası | toprak:true kaldır ya da devir gününe taşı
OLAYLAR_EK16[5] m-007988 | 1310-08-15 | osmanli | A | Rodos zinciri 1310-08-15 bizans->rodos-sovalyeleri var; Osmanlı gövdesi değil | taraflar rodos-sovalyeleri
OLAYLAR_EK17[25] m-014392 | 1800-04-02 | osmanli | A | Septinsular zinciri 1800-03-21; antlaşma 12 gün sonra; Osmanlı gövdesi değil | taraflar septinsular
OLAYLAR_EK17[26] m-014554 | 1807-07-07 | osmanli | A | Tilsit: Korfu zinciri 1807-07-07 fransa var | taraflar fransa-cumhuriyet
OLAYLAR_EK21[0] m-014641 | 1811-04-01 | osmanli | D | Niğbolu zinciri rusya..1811-04-01 bitişi var | değişiklik gerekmez
OLAYLAR_EK21[1] m-014643 | 1811-05-01 | osmanli | D | Silistre zinciri rusya..1811-05-01 bitişi var | değişiklik gerekmez
OLAYLAR_SENKRON_0930[10] m-011187 | 1550-09-15 | osmanli | A | Solnok zinciri erdel->macaristan-habsburg 1550-09-15 var; Osmanlı değil | taraflar
OLAYLAR_SENKRON_0930[11] m-011435 | 1565-02-01 | osmanli | A | Szatmár siyaset; Osmanlı gövdesi değil; stub | taraflar erdel/habsburg


---

## ③ Pencerede gövde değişmeyen / eşik altı — 2. yarı 130 satır: A100 B5 C12 D11 E2

# Olay-harita uyum incelemesi: Osmanlı / Selçuklu / beylikler (inc-osm-3)

Girdi: `inc-osm-3.tsv`, hukum=UYUMSUZ, 130 satır. Yöntem: madde metni + data/yerlesimler*.js `s:`/`isg:` zincirleri okundu (harita okunmadı; devletler_harita.js/donemler.js yok). Veriye yazılmadı. Kaynak okunmadı (atlas içi tutarlılık); bulunamayan "bulunamadı" yazıldı.

## Sınıf sayıları
- A ÖLÇÜT-ALARMI: 100
- B MADDE-GÜNÜ-YANLIŞ: 5
- C HARİTA-HATASI-MUHTEMEL: 12
- D MOTOR-PETEK-YAN-ETKİSİ: 11
- E ÖLÇÜLEMEDİ: 2

Genel bulgular:
1. Rus/Fransız/İtalyan/Yunan/İngiliz işgalleri yerleşimlerde `isg:` ile tutuluyor ve çoğu tam günde; araç `isg:` görmez ve gövde değişimini uzak yerlere bağladığı için UYUMSUZ diyor (A).
2. `taraflar:["osmanli"]` olup olay Osmanlı dışı: Szatmár (Bocskai/Bethlen/Rákóczi), Zaria/Kano, Leş, Tuapse, Lübeck; 1920-21 Millî Mücadele maddelerinde (Kars, Iğdır, Ardahan, Artvin, Batum) zincir tam günde `tbmm-turkiye`ye geçiyor ama araç `osmanli` ölçüyor.
3. Zincirde eksik (C): Afyon (hiç isg yok), İzmit, Yaş/Bükreş 1853, Gümrü 1920-11-07, Buhara 1207, Halep 1146, Tihâme 1840, Kılburun 1736, Kerkük 1743, Çankırı 1417.
4. Yıl hassasiyetli zincir kırılmaları madde gününden 43-101 gün uzak (B): Tebriz, Kirman, Artvin/Tûs/Zerenc, Hemedan; Mersin 75 gün.

## B listesi
anahtar kimlik | gün | devlet | sınıf | gerekçe | öneri
- KRONOLOJI_SINIR_ONCE1281_YERLESIM_ASYA_IRAN[6] m-004585 | 1054-04-12 | buyuk-selcuklu | B | Tebriz zinciri buyuk-selcuklu 1054-01-01'de (yıl hassasiyeti) başlıyor; madde 1054-04-12: 101 gün fark | Tebriz f:1054-01-01 → gün (kaynakla) ya da madde kesinliği yıl (data/yerlesimler.js)
- KRONOLOJI_SINIR_ONCE1281_YERLESIM_ASYA_IRAN[30] m-006711 | 1222-02-15 | kutlughanli | B | Kirman zinciri harizmsah→kutlughanli 1222-01-01 (yıl); madde 1222-02-15: 45 gün | Kirman kırılmasını 1222-02-15'e çek ya da madde kesinliği yıl
- KRONOLOJI_SINIR_ONCE1281_GERIYE[69] m-005775 | 1157-02-13 | buyuk-selcuklu | B | Artvin/Tûs/Zerenc zincirleri 1157-01-01'de buyuk-selcuklu→__BOSLUK__ (yıl); madde 1157-02-13: 43 gün | 3 yerleşimde kırılmayı madde gününe çek (ya da yıl hassasiyeti beyanı)
- OLAYLAR_ORTACAG_BEKLEYEN_ACIK[70] m-004524 | 1047-06-28 | buyuk-selcuklu | B | Hemedan zinciri 1043-01-01'den beri buyuk-selcuklu; madde 1047-06-28 (kesinlik yıl) 'doğrudan denetime geçti': 4 yıl fark | Hemedan f:1043 ile madde birini kaynakla hizala
- OLAYLAR_CUKUROVA_0907[4] m-017682 | 1922-01-03 | osmanli | B | Mersin zinciri fransa→tbmm 1921-10-20; madde 1922-01-03: 75 gün (Adana/Tarsus isg bitişi Ocak 1922 civarı) | Mersin kırılmasını 1922-01-03'e çek (kaynakla) ve isg ile tutarlı yap (data/yerlesimler_ek27.js)

## C listesi
anahtar kimlik | gün | devlet | sınıf | gerekçe | öneri
- KRONOLOJI_SINIR_ONCE1281_YERLESIM_ASYA_IRAN[22] m-006485 | 1207-07-28 | harizmsah | C | Buhara kaydında 1100-1250 arası dönem bulunamadı; Karahıtay→Harezmşah 1207-07-28 kırılması zincirde yok | data/yerlesimler_ek14.js Buhara: karahitay..1207-07-28 / harizmsah ekle (kaynak ara)
- OLAYLAR_P0049[11] m-017600 | 1920-11-07 | osmanli | C | Gümrü zinciri ermenistan 1920-12-02'ye kadar, sonra sovyet-rusya; 1920-11-07 TBMM ilerleyişi/işgali zincirde yok (kayma 25 gün) | Gümrü isg: tbmm-turkiye 1920-11-07..1920-12-02/Gümrü Antl. (kaynakla gün)
- OLAYLAR_P0056[12] m-015547 | 1853-07-03 | osmanli | C | Yaş isg listesi: 1739, 1769, 1806, 1828, 1877; 1853-07-03 Rus işgali yok (Bükreş de ayrıca bakılmalı) | Yaş/Bükreş isg: rusya 1853-07-03..(çekilme günü kaynakla) ekle
- OLAYLAR_P0057[13] m-017634 | 1921-03-23 | osmanli | C | Adapazarı isg 1921-03-25 var (2 gün) ama Afyon kaydında hiç isg yok, Bilecik isg yalnız 1921-07-22'den; Mart 1921 geçici işgal yok | Afyon (ve Bilecik) isg: yunanistan Mart 1921 (kaynakla gün) ekle
- OLAYLAR_P0057[15] m-017638 | 1921-04-07 | osmanli | C | Karahisâr-ı Sâhib (Afyon) kaydında hiç isg/dönem kırılması yok; 1921-04-07 geri alış için Yunan işgali zincirde yok | Afyon isg: yunanistan (başlangıç/bitiş kaynakla) ekle
- OLAYLAR_P0057[16] m-017645 | 1921-06-28 | osmanli | C | İzmit kaydında 1921-06-28 yakınında kırılma/isg yok (Adapazarı isg 1921-06-21'de biter); İzmit kurtuluşu için işgal yok | İzmit isg: yunanistan..1921-06-28 (başlangıç kaynakla) ekle
- OLAYLAR_P0057[20] m-017704 | 1922-08-27 | osmanli | C | Afyon kaydında isg yok; 1922-08-27 kurtuluş için işgal bitişi zincirde yok | Afyon isg: yunanistan ..1922-08-27 (başlangıç kaynakla)
- OLAYLAR_H7_ASAMA[10] m-013582 | 1743-02-25 | osmanli | C | Kerkük/Musul kayıtlarında 1743 yakınında isg/kırılma yok; 'Kerkük düştü' kısa işgal ise zincirde yok (kaynak okunmadı) | Kerkük isg (Nâdir Şah, bitiş kaynakla) ekle ya da madde metnini düzelt
- OLAYLAR_ORTACAG_ORTADOGU[123] m-005633 | 1146-09-14 | zengi-halep | C | Halep kaydında 944-1260 arası dönem yok (zengi-halep 1146 kurulusu zincirde yok; bu aralık sahipsiz). Madde kesinlik yıl | data/yerlesimler.js Halep: 1146 zengi-halep dönemi ekle (kaynak: TDV nureddin-mahmud-b-zengi)
- OLAYLAR_KUNFUZE_1016[3] m-015310 | 1840-05-09 | osmanli | C | Tihâme kaydında 1840 yakınında dönem yok; Mısır çekilişi zincirde yok (alan -1) | Tihâme zincirine 1840-05-09 kırılma/isg ekle (kaynakla)
- OLAYLAR_2S1019[9] m-009323 | 1417-02-18 | osmanli | C | Çankırı zinciri 1413-07-05'ten Osmanlı; madde 1417-02-18 Çankırı'nın Osmanlı himayesindeki Kasım Bey'e verilmesi, zincirde kırılma yok | Çankırı candar/tâbi dönemi ekle ya da madde tür=himaye
- OLAYLAR_P0063[16] m-013487 | 1736-06-19 | osmanli | C | Kılburun zincirinde 1475-1774 arası dönem yok (Rus 1774'te); 1736 geçici Rus teslimi isg ile de yok | Kılburun isg: rusya 1736-06-19.. (bitiş kaynakla) ve 1475-1774 sahip ekle

## Satır tablosu
anahtar kimlik | gün | devlet | sınıf | gerekçe | öneri
OLAYLAR_SENKRON_0930[12] m-012030 | 1605-01-21 | osmanli | A | Bocskai/Habsburg Szatmár maddesi; Osmanlı taraf değil. Szatmár zincirinde 1605-01-21 kırılma var (macaristan-habsburg biter) | taraflar: osmanli yerine macaristan-habsburg/erdel (data/olaylar_senkron_0930.js)
OLAYLAR_SENKRON_0930[16] m-012056 | 1606-12-29 | osmanli | A | Aynı: Szatmár zincirinde 1606-12-29 kırılma tam günde (macaristan-habsburg başlar); Osmanlı gövdesini etkilemez | taraflar düzelt
OLAYLAR_SENKRON_0930[17] m-012284 | 1630-03-30 | osmanli | A | Aynı: Szatmár 1630-03-30 kırılma tam günde; Erdel-Habsburg iadesi, Osmanlı değil (tur vassal yanıltıcı) | taraflar düzelt
OLAYLAR_SENKRON_0930[18] m-012450 | 1644-02-01 | osmanli | A | Aynı: Szatmár zinciri 1630-03-30..1644-02-01 macaristan-habsburg, 1644-02-01'de biter; yakınlık 1709/470 km saçma | taraflar düzelt
OLAYLAR_SENKRON_0930[20] m-012770 | 1676-09-19 | osmanli | A | Çehrin zincirinde isg: rusya 1676-09-19..1678-08-21 var (araç isg görmez); Osmanlı tâbisi Doroşenko | değişiklik yok; araç isg okusun
KRONOLOJI_SINIR_ONCE1281_YERLESIM_ASYA_IRAN[6] m-004585 | 1054-04-12 | buyuk-selcuklu | B | Tebriz zinciri buyuk-selcuklu 1054-01-01'de (yıl hassasiyeti) başlıyor; madde 1054-04-12: 101 gün fark | Tebriz f:1054-01-01 → gün (kaynakla) ya da madde kesinliği yıl (data/yerlesimler.js)
KRONOLOJI_SINIR_ONCE1281_YERLESIM_ASYA_IRAN[22] m-006485 | 1207-07-28 | harizmsah | C | Buhara kaydında 1100-1250 arası dönem bulunamadı; Karahıtay→Harezmşah 1207-07-28 kırılması zincirde yok | data/yerlesimler_ek14.js Buhara: karahitay..1207-07-28 / harizmsah ekle (kaynak ara)
KRONOLOJI_SINIR_ONCE1281_YERLESIM_ASYA_IRAN[30] m-006711 | 1222-02-15 | kutlughanli | B | Kirman zinciri harizmsah→kutlughanli 1222-01-01 (yıl); madde 1222-02-15: 45 gün | Kirman kırılmasını 1222-02-15'e çek ya da madde kesinliği yıl
KRONOLOJI_SINIR_ONCE1281_GERIYE[69] m-005775 | 1157-02-13 | buyuk-selcuklu | B | Artvin/Tûs/Zerenc zincirleri 1157-01-01'de buyuk-selcuklu→__BOSLUK__ (yıl); madde 1157-02-13: 43 gün | 3 yerleşimde kırılmayı madde gününe çek (ya da yıl hassasiyeti beyanı)
OLAYLAR_2S_0918[2] m-015342 | 1841-10-01 | osmanli | A | Lahsa zinciri 1830-1871 suud-ikinci kesintisiz; Osmanlı alanında değil, Mısır çekilişi Osmanlı gövdesini değiştirmez | taraflar/toprak:true gözden geçir (Lahsa'da Mısır işgali isg olarak yok)
OLAYLAR_ORTADOGU_0919[2] m-014839 | 1819-08-13 | osmanli | D | Dilem (Harc) zincirinde 1819-08-13 tam günde __BOSLUK__ başlıyor (beyanlı boşluk); Osmanlı alanı eşik altı | değişiklik yok
OLAYLAR_2S0920[25] m-016638 | 1902-03-01 | osmanli | A | Zaria zinciri sokoto→ingiltere 1902-03-01 tam gün; taraf Sokoto, Osmanlı değil | taraflar: sokoto/ingiltere (data/olaylar_2s0920*.js)
OLAYLAR_2S0920[26] m-016645 | 1903-02-01 | osmanli | A | Kano zinciri sokoto→ingiltere 1903-02-01 tam gün; Osmanlı taraf değil | taraflar düzelt
OLAYLAR_MISIR1801[0] m-014409 | 1801-05-14 | osmanli | A | Dimyat isg: fransa-cumhuriyet 1798-07-01..1801-05-14 (tam gün); araç isg görmez | değişiklik yok
OLAYLAR_MISIR1801[1] m-014411 | 1801-06-27 | osmanli | A | Kahire isg 1798-07-22..1801-06-27, Süveyş isg ..1801-06-27 tam gün | değişiklik yok
OLAYLAR_MISIR1801[2] m-014413 | 1801-08-31 | osmanli | A | İskenderiye isg 1798-06-30..1801-08-31 tam gün | değişiklik yok
OLAYLAR_SENUSI_0919[1] m-011261 | 1554-04-07 | osmanli | A | Sancakbeyi ataması, toprak devri değil; Lugoj zincirinde 1552-08-06 sonrası Osmanlı var, 1554 kırılma beklenmez | toprak:true kaldır ya da tarih 1552 Temeşvar bağlamına bağla
OLAYLAR_P0043KIRIM[2] m-015037 | 1828-06-24 | osmanli | A | Anapa isg: rusya 1828-06-24..1829-09-14 tam gün; alan -3280 km2, kayma 2, yakınlık 376 km: ağırlık merkezi etkisi | değişiklik yok
OLAYLAR_P0043KIRIM[3] m-013931 | 1776-12-03 | osmanli | A | Or Kapı isg: rusya 1776-12-03..1783-04-19 tam gün | değişiklik yok
OLAYLAR_P0049[2] m-011282 | 1555-05-29 | osmanli | A | Megrelya 'nüfuz bölgesine bırakıldı' (Amasya 1555), toprak devri değil; Zugdidi/Megrelya yerleşim kaydı bulunamadı; alan 7 km2 | toprak:true gözden geçir
OLAYLAR_P0049[6] m-017455 | 1919-04-29 | osmanli | A | Antalya isg: italya 1919-04-29..1921-06-01 tam gün; araç gövde -9928 km2 gösteriyor ama yakınlık 1014 km (geniş alan değişimi) | değişiklik yok
OLAYLAR_P0049[7] m-017534 | 1920-02-11 | osmanli | A | Maraş isg: fransa 1919-10-29..1920-02-11 bitişi tam gün | değişiklik yok
OLAYLAR_P0049[10] m-017598 | 1920-10-30 | osmanli | A | Kars/Sarıkamış/Digor zincirleri 1920-10-30 tam gün ermenistan→tbmm-turkiye; araç devlet='osmanli' ölçmüş | taraflar: tbmm-turkiye (data/olaylar_p0049.js)
OLAYLAR_P0049[11] m-017600 | 1920-11-07 | osmanli | C | Gümrü zinciri ermenistan 1920-12-02'ye kadar, sonra sovyet-rusya; 1920-11-07 TBMM ilerleyişi/işgali zincirde yok (kayma 25 gün) | Gümrü isg: tbmm-turkiye 1920-11-07..1920-12-02/Gümrü Antl. (kaynakla gün)
OLAYLAR_P0049[12] m-017603 | 1920-11-12 | osmanli | A | Iğdır zinciri 1920-11-12 tam gün ermenistan→tbmm-turkiye | taraflar: tbmm-turkiye
OLAYLAR_P0049[13] m-017621 | 1921-02-09 | osmanli | A | Antep isg: fransa 1919-11-05..1921-12-25 sürüyor; kuşatma sonu devir değil, işgal pekişmesi | toprak:true gözden geçir
OLAYLAR_P0049[14] m-017624 | 1921-02-23 | osmanli | A | Ardahan ve Artvin zincirleri 1921-02-23 tam gün gurcistan→tbmm-turkiye | taraflar: tbmm-turkiye
OLAYLAR_P0049[15] m-017631 | 1921-03-16 | osmanli | A | Moskova Antlaşması sınır tarifi/onayı; Kars 1920-10-30'da tbmm'ye geçti | ölçüt dışı; toprak:true gözden geçir
OLAYLAR_P0049[16] m-017642 | 1921-06-01 | osmanli | A | Antalya isg bitişi 1921-06-01 tam gün | değişiklik yok
OLAYLAR_P0049[17] m-011032 | 1538-11-27 | osmanli | D | Seyûn zincirinde 1538-11-27 tam gün kesiri-sultanligi biter; Osmanlı alanı 3 km2 (eşik 50 altı) | değişiklik yok
OLAYLAR_P0050[4] m-017564 | 1920-07-01 | osmanli | A | Kudüs/Gazze/Yafa zincirleri 1920-07-01 ingiltere→filistin-mandasi tam gün; Osmanlı gövdesi ilgili değil, yakınlık 9357 km saçma | taraflar: filistin-mandasi/ingiltere; odak_yer çok-kolu
OLAYLAR_P0050[5] m-017690 | 1922-03-15 | osmanli | A | Mısır Krallığı: Kahire/İskenderiye zincirleri 1922-03-15 tam gün misir-sultanligi→misir-kralligi; Osmanlı taraf değil | taraflar: misir-kralligi
OLAYLAR_P0055[3] m-011044 | 1539-08-10 | osmanli | A | Herseknovi isg: ispanya 1538-01-01..1539-08-10 bitişi tam gün | değişiklik yok
OLAYLAR_P0055[6] m-014371 | 1799-02-18 | osmanli | A | El-Arîş isg: fransa 1799-02-18..1799-12-28 başlangıç tam gün | değişiklik yok
OLAYLAR_P0055[7] m-014386 | 1799-12-28 | osmanli | A | El-Arîş isg bitişi 1799-12-28 tam gün | değişiklik yok
OLAYLAR_P0056[0] m-013535 | 1739-08-28 | osmanli | A | Hotin isg: rusya 1739-08-30..1739-09-18 (2 gün); araç gövde değişimini 1739-09-18'e (kayma 21) bağlamış | değişiklik yok
OLAYLAR_P0056[3] m-014531 | 1806-11-23 | osmanli | A | Hotin isg: rusya 1806-11-30 başlıyor (7 gün); kayma ölçüt içi; madde savaşsız geçişi anlatıyor | değişiklik yok
OLAYLAR_P0056[4] m-014535 | 1806-11-30 | osmanli | A | Akkirman isg 1806-11-30..1812-05-28 tam gün | değişiklik yok
OLAYLAR_P0056[5] m-014537 | 1806-12-25 | osmanli | A | Bükreş isg: rusya 1806-12-25..1812-05-28 tam gün | değişiklik yok
OLAYLAR_P0056[6] m-014620 | 1810-06-10 | osmanli | A | Silistre isg: rusya 1810-06-10..1811-05-01 tam gün | değişiklik yok
OLAYLAR_P0056[7] m-014631 | 1810-10-01 | osmanli | A | Niğbolu isg: rusya 1810-10-01..1811-04-01 tam gün | değişiklik yok
OLAYLAR_P0056[9] m-015035 | 1828-05-07 | osmanli | A | Yaş isg: rusya 1828-05-07..1834-01-01 tam gün | değişiklik yok
OLAYLAR_P0056[10] m-015058 | 1829-06-30 | osmanli | A | Silistre isg: rusya 1829-06-30..1836-01-01 tam gün | değişiklik yok
OLAYLAR_P0056[12] m-015547 | 1853-07-03 | osmanli | C | Yaş isg listesi: 1739, 1769, 1806, 1828, 1877; 1853-07-03 Rus işgali yok (Bükreş de ayrıca bakılmalı) | Yaş/Bükreş isg: rusya 1853-07-03..(çekilme günü kaynakla) ekle
OLAYLAR_P0057[1] m-017461 | 1919-05-11 | osmanli | A | Bodrum/Marmaris/Kuşadası isg: italya 1919-05-11/14 başlar (3 gün) | değişiklik yok
OLAYLAR_P0057[2] m-017465 | 1919-05-26 | osmanli | A | Manisa isg: yunanistan 1919-05-26 tam gün; Aydın 05-27 (alan değişimi uzak yakınlık) | değişiklik yok
OLAYLAR_P0057[3] m-017473 | 1919-06-28 | osmanli | A | Burdur isg: italya 1919-06-28 tam gün; Isparta için kayıt yok (madde çekilişi anlatıyor) | değişiklik yok
OLAYLAR_P0057[4] m-017475 | 1919-06-30 | osmanli | A | Aydın isg 1919-05-27..1919-06-30 ve 1919-07-04..1922-09-07 (kısa kurtuluş zincirde var) | değişiklik yok
OLAYLAR_P0057[5] m-017483 | 1919-07-23 | osmanli | A | Muğla isg: italya 1919-07-23..1921-07-05 tam gün | değişiklik yok
OLAYLAR_P0057[6] m-017536 | 1920-03-20 | osmanli | A | Eskişehir isg: ingiltere 1919-01-23..1920-03-20 bitişi tam gün | değişiklik yok
OLAYLAR_P0057[7] m-017560 | 1920-06-22 | osmanli | A | Balıkesir isg: yunanistan 1920-06-30 (8 gün); alan -567 uzak yakınlık | değişiklik yok
OLAYLAR_P0057[8] m-017567 | 1920-07-08 | osmanli | A | Bursa isg: yunanistan 1920-07-08..1922-09-11 tam gün | değişiklik yok
OLAYLAR_P0057[9] m-017571 | 1920-07-20 | osmanli | A | Edirne isg: yunanistan 1920-07-26..1922-11-10 (6 gün) | değişiklik yok
OLAYLAR_P0057[11] m-017584 | 1920-08-29 | osmanli | A | Uşak isg: yunanistan 1920-08-29..1922-09-01 tam gün | değişiklik yok
OLAYLAR_P0057[12] m-017597 | 1920-10-25 | osmanli | A | İnegöl ve Yenişehir isg: yunanistan 1920-10-25 tam gün | değişiklik yok
OLAYLAR_P0057[13] m-017634 | 1921-03-23 | osmanli | C | Adapazarı isg 1921-03-25 var (2 gün) ama Afyon kaydında hiç isg yok, Bilecik isg yalnız 1921-07-22'den; Mart 1921 geçici işgal yok | Afyon (ve Bilecik) isg: yunanistan Mart 1921 (kaynakla gün) ekle
OLAYLAR_P0057[14] m-017635 | 1921-03-28 | osmanli | A | Batum zinciri gurcistan→sovyet-rusya 1921-03-16 (12 gün); tbmm geçici denetimi; taraf eşlemesi | taraflar: tbmm-turkiye; gerekirse Batum isg
OLAYLAR_P0057[15] m-017638 | 1921-04-07 | osmanli | C | Karahisâr-ı Sâhib (Afyon) kaydında hiç isg/dönem kırılması yok; 1921-04-07 geri alış için Yunan işgali zincirde yok | Afyon isg: yunanistan (başlangıç/bitiş kaynakla) ekle
OLAYLAR_P0057[16] m-017645 | 1921-06-28 | osmanli | C | İzmit kaydında 1921-06-28 yakınında kırılma/isg yok (Adapazarı isg 1921-06-21'de biter); İzmit kurtuluşu için işgal yok | İzmit isg: yunanistan..1921-06-28 (başlangıç kaynakla) ekle
OLAYLAR_P0057[17] m-017646 | 1921-07-05 | osmanli | A | Muğla isg bitişi 1921-07-05 tam gün | değişiklik yok
OLAYLAR_P0057[18] m-017647 | 1921-07-20 | osmanli | A | Eskişehir isg 1921-07-20, Kütahya 07-21, Bilecik 07-22 başlar | değişiklik yok
OLAYLAR_P0057[20] m-017704 | 1922-08-27 | osmanli | C | Afyon kaydında isg yok; 1922-08-27 kurtuluş için işgal bitişi zincirde yok | Afyon isg: yunanistan ..1922-08-27 (başlangıç kaynakla)
OLAYLAR_P0057[21] m-017705 | 1922-08-30 | osmanli | A | Kütahya isg bitişi 1922-08-30 tam gün | değişiklik yok
OLAYLAR_P0057[22] m-017706 | 1922-09-01 | osmanli | A | Uşak isg bitişi 1922-09-01 tam gün | değişiklik yok
OLAYLAR_P0057[23] m-017707 | 1922-09-02 | osmanli | A | Eskişehir isg bitişi 1922-09-02 tam gün | değişiklik yok
OLAYLAR_P0057[24] m-017708 | 1922-09-06 | osmanli | A | Bilecik isg bitişi 1922-09-06 tam gün | değişiklik yok
OLAYLAR_P0057[25] m-017709 | 1922-09-07 | osmanli | A | Aydın isg bitişi 1922-09-07 tam gün | değişiklik yok
OLAYLAR_P0057[26] m-017712 | 1922-09-11 | osmanli | A | Bursa isg bitişi 1922-09-11 tam gün | değişiklik yok
OLAYLAR_P0057[27] m-017719 | 1922-11-10 | osmanli | A | Kırklareli isg bitişi 1922-11-10 tam gün | değişiklik yok
OLAYLAR_P0057[28] m-017500 | 1919-10-15 | osmanli | A | Gümülcine/İskeçe/Dedeağaç isg: fransa 1919-10-15 başlar (tam gün); alan -1294 yakınlık 906 | değişiklik yok
OLAYLAR_P0057[32] m-017693 | 1922-04-29 | osmanli | A | Marmaris ve Kuşadası isg bitişi 1922-04-29 tam gün | değişiklik yok
OLAYLAR_OK106[0] m-015418 | 1847-05-31 | osmanli | A | Antlaşma sınır tarifi; Osmanlı gövdesi aynı gün -4832 km2 değişiyor ama değişim yeri 553 km uzak (ağırlık merkezi) | değişiklik yok
OLAYLAR_OK106[1] m-013102 | 1703-05-17 | osmanli | A | Yenikale inşası toprak devri değil; Yenikale kaydı 1703-05-17 başlıyor, alan eşik altı | toprak:true gözden geçir
OLAYLAR_H7_ASAMA[10] m-013582 | 1743-02-25 | osmanli | C | Kerkük/Musul kayıtlarında 1743 yakınında isg/kırılma yok; 'Kerkük düştü' kısa işgal ise zincirde yok (kaynak okunmadı) | Kerkük isg (Nâdir Şah, bitiş kaynakla) ekle ya da madde metnini düzelt
OLAYLAR_ORTACAG_ORTADOGU[123] m-005633 | 1146-09-14 | zengi-halep | C | Halep kaydında 944-1260 arası dönem yok (zengi-halep 1146 kurulusu zincirde yok; bu aralık sahipsiz). Madde kesinlik yıl | data/yerlesimler.js Halep: 1146 zengi-halep dönemi ekle (kaynak: TDV nureddin-mahmud-b-zengi)
OLAYLAR_ORTACAG_IRAN_TURAN[111] m-005343 | 1119-09-10 | buyuk-selcuklu | E | Sâve zinciri kırılmasız; ama maddeye göre Sencer Mâzenderan, Taberistan, Kumis, Damgan, Rey'i aldı (1119-11 antlaşmasıyla kısmen geri). Bu yerlerin zincirleri okunmadı | Rey/Mâzenderan zincirlerine bak; yoksa savaş toprak:false
OLAYLAR_ORTACAG_BEKLEYEN_ACIK[70] m-004524 | 1047-06-28 | buyuk-selcuklu | B | Hemedan zinciri 1043-01-01'den beri buyuk-selcuklu; madde 1047-06-28 (kesinlik yıl) 'doğrudan denetime geçti': 4 yıl fark | Hemedan f:1043 ile madde birini kaynakla hizala
OLAYLAR_KUNFUZE_1016[0] m-014724 | 1814-03-01 | osmanli | D | Kunfüze zinciri suud-birinci 1814-03-01'de biter (tam gün); Osmanlı alanı eşik altı | değişiklik yok
OLAYLAR_KUNFUZE_1016[1] m-014730 | 1814-05-01 | osmanli | D | Kunfüze zinciri 1814-05-01'de suud-birinci başlar; alan eşik altı | değişiklik yok
OLAYLAR_KUNFUZE_1016[2] m-014764 | 1815-03-01 | osmanli | D | Kunfüze suud-birinci 1815-03-01'de biter; alan -26 km2 | değişiklik yok
OLAYLAR_KUNFUZE_1016[3] m-015310 | 1840-05-09 | osmanli | C | Tihâme kaydında 1840 yakınında dönem yok; Mısır çekilişi zincirde yok (alan -1) | Tihâme zincirine 1840-05-09 kırılma/isg ekle (kaynakla)
OLAYLAR_2S1019[9] m-009323 | 1417-02-18 | osmanli | C | Çankırı zinciri 1413-07-05'ten Osmanlı; madde 1417-02-18 Çankırı'nın Osmanlı himayesindeki Kasım Bey'e verilmesi, zincirde kırılma yok | Çankırı candar/tâbi dönemi ekle ya da madde tür=himaye
OLAYLAR_2S1019[29] m-016174 | 1878-09-18 | osmanli | A | Bihaç isg: avusturya 1878-09-18..1908-10-05 başlangıç tam gün | değişiklik yok
OLAYLAR_ALM1115B[2] m-017988 | 1937-04-01 | osmanli | A | Büyük Hamburg Yasası Almanya iç meselesi; taraflar:osmanli yanlış. Lübeck zinciri 1937-04-01 tam gün | taraflar: almanya (data/olaylar_alm1115b.js)
OLAYLAR_KI117[1] m-012856 | 1684-11-03 | osmanli | D | Peşte zinciri 1684-11-03'te macaristan-habsburg biter (tam gün); gövde değişmemiş | değişiklik yok (petek)
OLAYLAR_KI117[6] m-012874 | 1686-06-17 | osmanli | D | Peşte zinciri 1686-06-17 macaristan-habsburg başlar (tam gün); araç gövde değişimini 23 gün sonraya bağlamış | değişiklik yok
OLAYLAR_KI117[15] m-039468 | 1684-11-03 | osmanli | D | Vaç zinciri 1684-11-03 tam gün; gövde değişmemiş | değişiklik yok
OLAYLAR_KI117[19] m-039472 | 1686-06-01 | osmanli | D | Vaç zinciri 1686-06-01 macaristan-habsburg başlar tam gün | değişiklik yok
OLAYLAR_OK104[0] m-008957 | 1393-05-01 | osmanli | A | Leş zinciri dukagin→venedik 1393-05-01 tam gün; Osmanlı taraf değil | taraflar: dukagin/venedik
OLAYLAR_P0036[1] m-016296 | 1884-05-01 | osmanli | D | Berber zinciri 1884-05-01 mehdi başlar tam gün; alan 17 km2 (eşik 50 altı) | değişiklik yok
OLAYLAR_CUKUROVA_0907[0] m-017442 | 1919-02-22 | osmanli | A | Maraş isg: ingiltere 1919-02-22 başlar tam gün | değişiklik yok
OLAYLAR_CUKUROVA_0907[1] m-017672 | 1921-12-23 | osmanli | A | Kilis isg: fransa bitişi 1921-12-23 tam gün | değişiklik yok
OLAYLAR_CUKUROVA_0907[2] m-017673 | 1921-12-25 | osmanli | A | Antep isg bitişi 1921-12-25 tam gün | değişiklik yok
OLAYLAR_CUKUROVA_0907[3] m-017674 | 1921-12-27 | osmanli | A | Tarsus isg bitişi 1921-12-27 tam gün | değişiklik yok
OLAYLAR_CUKUROVA_0907[4] m-017682 | 1922-01-03 | osmanli | B | Mersin zinciri fransa→tbmm 1921-10-20; madde 1922-01-03: 75 gün (Adana/Tarsus isg bitişi Ocak 1922 civarı) | Mersin kırılmasını 1922-01-03'e çek (kaynakla) ve isg ile tutarlı yap (data/yerlesimler_ek27.js)
OLAYLAR_CUKUROVA_0907[5] m-017683 | 1922-01-05 | osmanli | A | Adana isg bitişi 1922-01-05 tam gün | değişiklik yok
OLAYLAR_P0063[8] m-013490 | 1736-07-13 | osmanli | A | Azak isg: rusya 1736-07-13..1739-09-18 tam gün | değişiklik yok
OLAYLAR_P0063[10] m-013506 | 1737-07-27 | osmanli | A | Niş isg: macaristan-habsburg 1737-07-27 tam gün | değişiklik yok
OLAYLAR_P0063[11] m-013509 | 1737-10-16 | osmanli | A | Niş isg bitişi 1737-10-16 tam gün | değişiklik yok
OLAYLAR_P0063[15] m-013486 | 1736-06-01 | osmanli | A | Or Kapı isg: rusya 1736-06-01..1736-08-27 tam gün | değişiklik yok
OLAYLAR_P0063[16] m-013487 | 1736-06-19 | osmanli | C | Kılburun zincirinde 1475-1774 arası dönem yok (Rus 1774'te); 1736 geçici Rus teslimi isg ile de yok | Kılburun isg: rusya 1736-06-19.. (bitiş kaynakla) ve 1475-1774 sahip ekle
OLAYLAR_P0063[18] m-013505 | 1737-07-25 | osmanli | A | Karasubazar isg: rusya 1737-07-25..1737-07-26 tam gün | değişiklik yok
OLAYLAR_P0917TARAF[4] m-016711 | 1906-10-01 | osmanli | A | Refah-Taba hattı tarifi (sınır tarifi); devir yok | ölçüt dışı; toprak:true gözden geçir
OLAYLAR_P0917KOSU13[9] m-010624 | 1516-10-01 | osmanli | A | Kudüs memluk zinciri 1516-10-01'de biter (Nablus/Yafa 09-27); araç yakınlığı 9329 km hesaplamış (çok-yer odak) | odak_yer: Kudüs
OLAYLAR_P0917KOSU13[15] m-013338 | 1722-11-01 | osmanli | E | Şamahı kaydında 1538-10-01..1736 arası dönem listesi okunamadı (kd?); Osmanlı'nın tanıması vassal tanıma, devir değil | Şamahı 1722 dönemi zincirini ayrıca oku
OLAYLAR_P0917KOSU13[17] m-013836 | 1770-10-09 | osmanli | A | Akkirman isg: rusya 1770-10-09..1774-07-21 tam gün | değişiklik yok
OLAYLAR_P0917KOSU13[18] m-013833 | 1770-09-01 | osmanli | A | Kili isg: rusya 1770-09-01..1774-07-21 tam gün | değişiklik yok
OLAYLAR_P0917KOSU13[19] m-014083 | 1788-09-01 | osmanli | A | Hotin isg: avusturya 1788-09-01..1792-01-09 tam gün | değişiklik yok
OLAYLAR_P0917KOSU13[20] m-014115 | 1789-11-01 | osmanli | A | Bükreş isg: macaristan-habsburg 1789-11-01..1791-08-04 tam gün | değişiklik yok
OLAYLAR_P0917KOSU13[21] m-014116 | 1789-11-14 | osmanli | A | Bender isg: rusya 1789-11-14..1792-01-09 tam gün | değişiklik yok
OLAYLAR_P0917KOSU13[22] m-014141 | 1790-10-24 | osmanli | A | Kili isg: rusya 1790-10-24..1792-01-09 tam gün | değişiklik yok
OLAYLAR_P0917KOSU13[23] m-014599 | 1809-09-26 | osmanli | A | İsmail isg: rusya 1809-09-26..1812-05-28 tam gün | değişiklik yok
OLAYLAR_P0917KOSU13[26] m-013545 | 1739-12-12 | osmanli | A | Azak ahidnamesi (1739-12-12) onay; devir 1739-09-18 Belgrad günü (Azak isg bitişi) zincirde | ölçüt dışı
OLAYLAR_P0917KOSU13[27] m-014082 | 1788-08-26 | osmanli | A | Dubica isg: macaristan-habsburg 1788-08-26..1791-08-04 tam gün | değişiklik yok
OLAYLAR_P0917KOSU13[28] m-014085 | 1788-10-03 | osmanli | A | Bosanski Novi yerleşim kaydı bulunamadı; komşu Dubica isg bölgeyi kapsıyor (1788-08-26) | Novi için ayrı nokta gerekmez
OLAYLAR_P0917KOSU13[31] m-015803 | 1864-02-01 | osmanli | A | Tuapse zinciri cerkez→rusya 1864-02-13 (12 gün); Osmanlı taraf değil | taraflar: cerkez/rusya
OLAYLAR_P0917DUNYA[3] m-017120 | 1916-04-18 | osmanli | A | Trabzon isg: rusya 1916-04-18..1917-03-15 tam gün; alan +17930 yakınlık 796 | değişiklik yok
OLAYLAR_P0917DUNYA[4] m-017146 | 1916-07-24 | osmanli | A | Erzincan isg: rusya 1916-07-24..1917-03-15 tam gün | değişiklik yok
OLAYLAR_P0917DUNYA[5] m-017153 | 1916-08-08 | osmanli | A | Bitlis isg: rusya bitişi 1916-08-08 tam gün | değişiklik yok
OLAYLAR_P0917DUNYA[7] m-017165 | 1916-09-17 | osmanli | D | Tâif zinciri 1916-09-17 hicaz-kralligi başlar tam gün; alan -1 | değişiklik yok
OLAYLAR_P0917DUNYA[11] m-017335 | 1918-09-15 | osmanli | A | Bakü zinciri sovyet-rusya→azerbaycan 1918-09-15 tam gün; Osmanlı alanı değişimi uzak (1375 km) | taraflar: azerbaycan-demokratik-cumhuriyeti
OLAYLAR_P0917DUNYA[13] m-017143 | 1916-07-16 | osmanli | A | Bayburt zinciri 1916-07-16 rusya başlar tam gün; gövde -22204 aynı gün, ağırlık merkezi uzak | değişiklik yok
OLAYLAR_P0917DUNYA[16] m-017049 | 1915-02-23 | osmanli | A | Hopa isg: rusya 1915-02-23..1917-03-15 tam gün | değişiklik yok
OLAYLAR_P0068[0] m-014113 | 1789-10-13 | osmanli | A | Belgrad isg: macaristan-habsburg 1789-10-13..1791-08-04 tam gün | değişiklik yok
OLAYLAR_P0068B[10] m-014131 | 1790-04-16 | osmanli | A | Orsova isg: macaristan-habsburg 1790-04-16 tam gün | değişiklik yok
OLAYLAR_P0065[0] m-013831 | 1770-08-12 | osmanli | A | Yedisan isg: rusya 1770-08-12..1774-07-21 tam gün | değişiklik yok
OLAYLAR_P0065[1] m-013845 | 1771-06-26 | osmanli | A | Or Kapı isg: rusya 1771-06-26..1774-07-21 tam gün | değişiklik yok
OLAYLAR_P0065[2] m-013846 | 1771-06-29 | osmanli | A | Kerç isg: rusya 1771-07-12 (13 gün) | değişiklik yok
OLAYLAR_0073_IRAN_YANYA[2] m-014928 | 1823-07-28 | osmanli | A | Erzurum (1823) antlaşması, İran çekilişi; devir yok | ölçüt dışı; toprak:true gözden geçir
OLAYLAR_0073_IRAN_YANYA[4] m-014907 | 1822-02-14 | osmanli | A | Ali Paşa'nın öldürülmesi isyan bastırma; Yanya zaten Osmanlı, devir yok | toprak:true gözden geçir
