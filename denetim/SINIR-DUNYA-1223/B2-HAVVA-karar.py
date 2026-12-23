# -*- coding: utf-8 -*-
"""B2-HAVVA: iskelet + ELLE kararlar -> B2-HAVVA.tsv (KASA şeması 14 kolon). HAVVA 23.12.2026.
Kararlar satır satır okunarak verildi (CShapes olay kodu + gün + atlas kırılması + madde başlığı); kaynak kolonu yalnız
OKUNAN kaynağı yazar. sinif = atlas ↔ CShapes; alt_sinif = farkın sebebi, F8 (imza günü; işgal isg:) + ilan kuralıyla.
ELLE = karar için kaynak gerek (şema dışı işaret; guven teyitsiz). Kullanım: py -I <bu> (worktree kökü)."""
import csv, os, sys
sys.stdout.reconfigure(encoding="utf-8")
D = os.path.join(os.getcwd(), "denetim", "SINIR-DUNYA-1223")
DAL_B = "dal:sinir-dunya-b-havva-1223"
K = {
    "CS": "CShapes 2.0 (Schvitzer & Weidmann 2022, Journal of Peace Research) veri günü — birincil metin okunmadı",
    "AV": "Treaty of Versailles 28.6.1919, Part IV Sec. I Art. 119 (Yale Avalon Project, avalon.law.yale.edu/imt/partiv.asp) — okundu",
    "AV125": "Treaty of Versailles 28.6.1919, Part IV Sec. I Art. 125 (1911 Fransız-Alman sözleşmesini «November 4, 1911» diye anar; Yale Avalon Project, avalon.law.yale.edu/imt/partiv.asp) — okundu",
    "S25793": "BM A/47/948–S/25793 (18.5.1993), Eritre Geçici Hükümeti mektubu: «the Provisional Government of Eritrea declared Eritrea to be an independent and sovereign State on the same day» (27.4.1993) — documents.un.org, okundu",
    "HERT": "Hertslet, The Map of Africa by Treaty c.II (1909) No.120 Vuçale 2.5.1889 md.III; No.124 Addis Ababa 26.10.1896 md.II/IV — archive.org, okundu",
    "IBS10": "US Dept. of State, International Boundary Study No. 10 (Libya-Sudan) — okundu (B aşaması)",
    "IBS12": "US Dept. of State, International Boundary Study No. 1 ve 2 (Algeria-Libya, Libya-Tunisia) — okundu (B aşaması)",
    "HC": "HC Deb 15.3.1911 vol 22 cc2214-5 (Hansard, Lado Enclave devri) — okundu (B aşaması)",
}
BASKENT = {4, 95, 99, 104, 168, 171, 194, 195, 214, 251}
UYUMLU = {3, 5, 6, 8, 12, 13, 14, 15, 16, 17, 18, 19, 22, 23, 24, 25, 26, 27, 28, 34, 35, 36, 37, 38, 39, 40, 41, 42,
          44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 68, 69, 70, 74, 77, 78, 79, 80,
          81, 82, 83, 84, 110, 111, 112, 113, 114, 115, 116, 118, 126, 130, 134, 140, 149, 150, 152, 155, 163, 164, 165,
          166, 167, 200, 203, 204, 235, 242, 243}
NOT_U = {5: "Cezayir Anlaşması 5.8.1979 imzası; atlas kırılması Villa Cisneros/Dahla (örnek noktalarda değil — B: ARAÇ)",
         6: "aynı (5)", 13: "tek taraflı ilan günü = ilan kuralı", 24: "UDI: tek taraflı ilan günü = ilan kuralı (Emre 23.12)",
         38: "B'de DEVLET-YOK/ARAÇ; atlas burundi-krallik 1962-07-01 var"}
# no: (olay_id ya da "=", sinif, alt, f8_gunu, kaynak_kodu, guven, yama, not)
E = {
 1: ("m-031715", "UYUMSUZ", "VERI", "1993-04-27", "S25793", "tek", DAL_B + "@87c63a708", "atlas eritre 1991-05-24 (EPLF Asmara'yı aldı = fiilî); F8+ilan kuralı: bağımsızlık 24.5.1993 → 1991-93 isg/geçici; d: 1993-04-27 (S/25793: Geçici Hükümet 27.4.1993 ilan); 1991-93 isg: eritre, de jure etiyopya-gecis-hukumeti — YAMALANDI"),
 2: ("m-031715", "UYUMSUZ", "VERI", "1993-04-27", "S25793", "tek", DAL_B + "@87c63a708", "aynı (1)"),
 7: ("YOK", "KISMI", "VERI", "TEYITSIZ", "", "teyitsiz", "yok", "El-Arîş: d: misir sürekli (F8: işgal sahiplik değil → doğru) AMA 1967-1979 İsrail isg: katmanı YOK; 26.5.1979 iade günü antlaşmanın kendi takvimi — kaynak okunmadı"),
 9: ("=", "UYUMSUZ", "TASARIM", "1976-04-14", "", "teyitsiz", "yok", "F8: Madrid Bildirgesi 14.11.1975 egemenlik devretmez (geçici üçlü idare); atlas d: 1976-04-14 Fas-Moritanya sözleşmesi (MACAIR kararı); 26.02.1976 İspanya'nın çekilişi ayrı madde (dal); hakem açık"),
 10: ("=", "UYUMSUZ", "TASARIM", "1976-04-14", "", "teyitsiz", "yok", "aynı (9)"),
 11: ("=", "KISMI", "VERI", "1976-04-14", "", "teyitsiz", "kural-bekliyor", "ATLAS İÇİ TUTARSIZ: La Agüera ispanyol-sahra>tiris 1976-02-26, öteki Batı Sahra noktaları 1976-04-14; Batı Sahra hakemi (26.02 mi 14.04 mü) sonuçlanınca tek güne"),
 20: ("YOK", "UYUMSUZ", "VERI", "-", "", "teyitsiz", "yok", "1967 Sina işgali: F8 → isg:, d: değişmez (atlas d: doğru); isg: katmanı EKSİK (El-Arîş'te İsrail isg: yok)"),
 21: ("=", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "BM GK 2145 (1966) mandayı sona erdirdi: BM kararı sahiplik kırılması değil (şema: ilan/BM ayrı madde); atlas manda 1990'a dek"),
 29: ("=", "KISMI", "TASARIM", "1963-12-31", "", "teyitsiz", "yok", "Federasyon 31.12.1963'te dağıldı (atlas); CShapes 22.1.1964 — fesih buyruğunun belirlediği gün atlasınki; kaynak bu turda okunmadı"),
 30: ("=", "KISMI", "TASARIM", "1964-10-24", "", "teyitsiz", "yok", "1964 başı Kuzey Rodezya iç özerklik (statü); bağımsızlık 24.10.1964 = atlas"),
 31: ("=29", "KISMI", "TASARIM", "1963-12-31", "", "teyitsiz", "yok", "v2 eşlemesi YANLIŞ (Kenya maddesi); doğru madde federasyonun feshi (29)"),
 32: ("=", "KISMI", "TASARIM", "1964-07-06", "", "teyitsiz", "yok", "Nyasaland 1964 başı koruma statüsü; bağımsızlık 6.7.1964 = atlas"),
 33: ("=", "KISMI", "TASARIM", "1963-12-10", "", "teyitsiz", "yok", "Zengibar bağımsızlığı 10.12.1963 = atlas; CShapes 19.12 (Kenya kıyı şeridi devri ayrı olay)"),
 43: ("YOK", "KISMI", "VERI", "TEYITSIZ", "", "teyitsiz", "yok", "Dikva ingiliz-kamerun>nijerya atlas 1961-01-01 = YIL; Kuzey Kamerun Nijerya'ya 1961 ortası katıldı (gün kaynakla bulunmalı)"),
 64: ("=", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "Mali Federasyonu 1959 Fransız Topluluğu içinde (egemen değil, NA-STATU); egemenlik 20.6.1960 = atlas"),
 65: ("=", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "aynı (64); B'deki VERİ otomatik sınıfı yanlış"),
 66: ("YOK", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "Topluluk içi statü (NA-STATU); v2 Tarfaya eşlemesi yanlış"),
 67: ("YOK", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "aynı (66)"),
 71: ("=", "KISMI", "VERI", "TEYITSIZ", "", "teyitsiz", "yok", "atlas 1956-04-05, CShapes 1956-04-07: İspanyol-Fas ortak bildirisinin imza günü kaynakla ölçülmeli (2 gün)"),
 72: ("=", "KISMI", "VERI", "TEYITSIZ", "", "teyitsiz", "yok", "aynı (71)"),
 73: ("YOK", "UYUMSUZ", "TASARIM", "1957-03-06", "", "teyitsiz", "yok", "İngiliz Togoland'ı Gana bağımsızlığıyla birleşti (atlas 1957-03-06); 1956 plebisit/kararlar ayrı madde"),
 75: ("YOK", "UYUMSUZ", "TASARIM", "1957-03-06", "", "teyitsiz", "yok", "aynı (73)"),
 76: ("=", "KISMI", "TASARIM", "1956-03-20", "", "teyitsiz", "yok", "atlas 20.3.1956 protokol imzası (F8); CShapes yıl başı"),
 85: ("=", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "BM GK 289 (IV) kararı: sahiplik kırılması değil"),
 86: ("YOK", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "Yukarı Volta'nın yeniden kuruluşu: sömürge içi idari"),
 87: ("YOK", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "aynı (86)"),
 88: ("YOK", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "aynı (86)"),
 89: ("YOK", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "aynı (86); v2 eşlemesi yanlış (Vietnam)"),
 90: ("=", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "IV. Cumhuriyet anayasası: deniz aşırı toprak statüsü (NA-STATU)"),
 91: ("YOK", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "aynı (90)"),
 92: ("YOK", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "FBA içi idari; v2 eşlemesi yanlış (Normandiya)"),
 93: ("YOK", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "aynı (92)"),
 94: ("YOK", "KISMI", "VERI", "TEYITSIZ", "", "teyitsiz", "yok", "F8: İngiliz askerî idaresi (atlas d: 1943-01-23) işgaldir → isg:; İtalya'nın feragati Paris Barışı (imza 10.2.1947) — MACAIR kararı: de jure İtalya 10.2.1947 Paris imzasına dek, 1947-51 beyanlı idare; Paris metni okunamadı (UNTS 404) → veri yazılmadı, BORÇ; v2 eşlemesi yanlış (Sicilya)"),
 96: ("YOK", "KISMI", "VERI", "TEYITSIZ", "", "teyitsiz", "yok", "aynı mantık (94): Eritre İngiliz askerî idaresi 1941 → isg:; İtalyan feragati 1947 Paris; metin okunamadı → BORÇ; federasyon 1952-09-15 kalır (390(V) A «shall not extend beyond 15 September 1952», okundu)"),
 97: ("m-200152", "UYUMSUZ", "VERI", "1934-07-20", "IBS10", "tek", DAL_B + "@7cb3d93a8", "Sarra üçgeni Sudan→Libya 20.7.1934 anlaşması; madde dalda; Ma'tan es-Sarra 1919-09-08..1934-07-20 ingiliz-sudani YAMALANDI (IBS 10 s.2)"),
 98: ("m-200152", "UYUMSUZ", "VERI", "1934-07-20", "IBS10", "tek", DAL_B + "@7cb3d93a8", "aynı (97)"),
 100: ("YOK", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "Yukarı Volta'nın kaldırılması: sömürge içi idari"),
 101: ("=", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "aynı (100)"),
 102: ("=", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "aynı (100)"),
 103: ("YOK", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "aynı (100)"),
 105: ("YOK", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "Uganda→Kenya Rudolf eyaleti (İngiliz içi idari); v2 eşlemesi yanlış (Kıbrıs)"),
 106: ("YOK", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "aynı (105)"),
 107: ("YOK", "UYUMSUZ", "VERI", "TEYITSIZ", "", "teyitsiz", "yok", "Mısır-İtalya 6.12.1925 anlaşması (Cerabub İtalya'ya): atlasta kırılma yok; kaynak okunmadı (IBS erişimi kesik — BORÇ B-SD-HAVVA-1223-8); v2 eşlemesi yanlış"),
 108: ("YOK", "UYUMSUZ", "VERI", "TEYITSIZ", "", "teyitsiz", "yok", "aynı (107)"),
 109: ("YOK", "UYUMSUZ", "VERI", "TEYITSIZ", "", "teyitsiz", "yok", "Cubaland İtalya'ya (antlaşma 1924, devir 1925); atlas Ceel Vaak 1927-01-01 (yıl) — imza/devir günü kaynakla"),
 117: ("=", "KISMI", "TASARIM", "-", "", "teyitsiz", "yok", "28.2.1922 İngiliz bildirisi himayeyi kaldırdı; atlas kırılması 15.3 rejim adı (sultanlık→krallık); sahiplik zinciri etkilenmez"),
 119: ("=", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "Kenya Kolonisi ilhak buyruğu: İngiliz içi statü (NA-STATU)"),
 120: ("YOK", "UYUMSUZ", "ELLE", "TEYITSIZ", "", "teyitsiz", "yok", "Tanganyika-Ruanda-Urundi 1920 düzeltmesi (?): olay tanınamadı; v2 eşlemesi yanlış (Remle)"),
 121: ("YOK", "UYUMSUZ", "VERI", "1919-06-28", "AV", "tek", DAL_B + "@d3990f4d7", "Ruanda-Urundi: atlas alman-dogu-afrikasi>belcika 1916-06-06 = işgal → F8: isg: + d: 1919-06-28 (Kamerun yamasıyla aynı; YAMA ADAYI); v2 eşlemesi yanlış (Eupen)"),
 122: ("=", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "Çad ayrı sömürge: sömürge içi"),
 123: ("YOK", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "Moritanya sömürge statüsü (içi); v2 eşlemesi yanlış (Saar)"),
 124: ("m-200151", "UYUMSUZ", "TASARIM", "1919-09-12", "IBS12", "tek", DAL_B + "@34f6de15a (madde)", "Fransız-İtalyan 12.9.1919 (Gat-Gadames): madde dalda; IBS 1/2: düzenleme Gadames-Tummo hattını ÇİZDİ («delimited»), adı geçen yerleşim için devir yok → TASARIM, veri yaması gerekmez; v2 eşlemesi yanlış (Saint-Germain)"),
 125: ("m-200151", "UYUMSUZ", "TASARIM", "1919-09-12", "IBS12", "tek", DAL_B + "@34f6de15a (madde)", "aynı (124)"),
 127: ("YOK", "UYUMSUZ", "VERI", "1919-06-28", "AV", "tek", DAL_B + "@0ad10de29", "Kamerun F8 yaması dalda (13 kayıt d: 1919-06-28 + isg: 1914/1916; künye t 1919-06-28; Versay-Kamerun maddesi kimliksiz)"),
 128: ("YOK", "UYUMSUZ", "VERI", "1919-06-28", "AV", "tek", DAL_B + "@0ad10de29", "aynı (127); B'deki TASARIM F8'e göre geçersiz"),
 129: ("YOK", "UYUMSUZ", "VERI", "1919-06-28", "AV", "tek", DAL_B + "@0ad10de29", "aynı (127) (Dikva)"),
 131: ("=", "UYUMSUZ", "ELLE", "1919-06-28", "AV", "tek", "yok", "Neukamerun (1911-1919 Alman) kesimi atlasta yok olabilir (Buar 1903'ten fransa); kesimin noktaları kaynakla ölçülmeli"),
 132: ("=", "UYUMSUZ", "ELLE", "1919-06-28", "AV", "tek", "yok", "aynı (131) (Çad kesimi)"),
 133: ("YOK", "UYUMSUZ", "VERI", "1919-06-28", "AV", "tek", DAL_B + "@0ad10de29", "aynı (127) (Moloundou)"),
 135: ("YOK", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "Yukarı Volta kuruluşu 1919: sömürge içi"),
 136: ("YOK", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "aynı (135); v2 eşlemesi yanlış (Odessa)"),
 137: ("YOK", "KISMI", "VERI", "1919-06-28", "AV", "tek", DAL_B + "@d3990f4d7", "Doğu Afrika 1916 Belçika/İngiliz işgali: atlas d: 1916-06-06 (Bucumbura) → F8 isg: + d: 1919-06-28 (YAMA ADAYI)"),
 138: ("YOK", "KISMI", "VERI", "1919-06-28", "AV", "tek", DAL_B + "@0ad10de29", "Kamerun 4.3.1916 geçici paylaşımı = işgal (isg:); yama dalda (127)"),
 139: ("YOK", "KISMI", "VERI", "1919-06-28", "AV", "tek", DAL_B + "@d3990f4d7", "Güneybatı Afrika: atlas alman-guneybati-afrikasi>ingiltere 1915-07-09 (Khorab teslimi = işgal) → F8 isg: + d: 1919-06-28, künye t 1919-06-28 (16 kayıt YAMALANDI; işgalci Güney Afrika Birliği — Hansard 13.7.1915 + resmî tarih 1924); v2 eşlemesi yanlış (Anafartalar)"),
 141: ("YOK", "UYUMSUZ", "TASARIM", "1919-06-28", "AV", "tek", "yok", "Togo: atlas zaten F8 (alman-togo t 1919-06-28 + isg: 1914); v2 eşlemesi yanlış"),
 142: ("YOK", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "Uganda-Sudan 1914 sınır buyruğu: İngiliz içi idari; v2 eşlemesi yanlış (Lomé)"),
 143: ("YOK", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "aynı (142)"),
 144: ("YOK", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "aynı (142)"),
 145: ("=", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "Nijerya'nın birleştirilmesi: sömürge içi"),
 146: ("YOK", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "FBA içi idari; v2 eşlemesi yanlış (Uşi)"),
 147: ("YOK", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "aynı (146)"),
 148: ("YOK", "UYUMSUZ", "ELLE", "TEYITSIZ", "", "teyitsiz", "yok", "Fransız-İspanyol 27.11.1912 antlaşmasının Moritanya/Río de Oro'ya etkisi kaynakla ölçülmeli"),
 151: ("YOK", "UYUMSUZ", "ELLE", "TEYITSIZ", "", "teyitsiz", "yok", "aynı (148) (Ifni/Tarfaya kesimi)"),
 153: ("=", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "Komorların Madagaskar kolonisine bağlanması: sömürge içi"),
 154: ("=", "KISMI", "TASARIM", "1911-11-04", "AV125", "tek", "yok", "Fas-Kongo takası: atlas imza günü 1911-11-04 = F8; Versay md.125 sözleşmeyi «November 4, 1911» günüyle anar; CShapes 1912-03-30 yürürlük; v2 eşlemesi yanlış (Fes)"),
 156: ("YOK", "UYUMSUZ", "VERI", "TEYITSIZ", "", "teyitsiz", "yok", "Neukamerun 1911 devri Orta Afrika kesiminde atlasta yok (Buar 1903'ten fransa) — kaynakla (131)"),
 157: ("YOK", "UYUMSUZ", "VERI", "TEYITSIZ", "", "teyitsiz", "yok", "aynı (156) (Çad kesimi)"),
 158: ("=", "KISMI", "TASARIM", "1911-11-04", "AV125", "tek", "yok", "aynı (154)"),
 159: ("YOK", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "Kuzey Rodezya'nın birleşmesi 1911: İngiliz içi; v2 eşlemesi yanlış"),
 160: ("m-200150", "UYUMSUZ", "VERI", "1910-06-16", "HC", "tek", DAL_B + "@34f6de15a (madde)", "Lado yerleşimi Sudan'a 16.6.1910 (1906 antlaşmasının kendi takvimi); madde dalda; Lado'nun noktası atlasta yok (BORÇ)"),
 161: ("m-200150", "UYUMSUZ", "VERI", "1910-06-16", "HC", "tek", DAL_B + "@34f6de15a (madde)", "aynı (160); v2 eşlemesi yanlış (Güney Afrika)"),
 162: ("m-200150", "UYUMSUZ", "VERI", "1910-06-16", "HC", "tek", DAL_B + "@34f6de15a (madde)", "aynı (160)"),
 169: ("YOK", "UYUMSUZ", "VERI", "TEYITSIZ", "", "teyitsiz", "yok", "İngiliz-Habeş 6.12.1907 (Kenya sınırı): atlasta kırılma yok; kaynak okunmadı (IBS erişimi — BORÇ)"),
 170: ("YOK", "UYUMSUZ", "VERI", "TEYITSIZ", "", "teyitsiz", "yok", "aynı (169)"),
 172: ("YOK", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "FEA içi idari (1906 kararnamesi); v2 eşlemesi yanlış (Fallières)"),
 173: ("YOK", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "aynı (172)"),
 174: ("YOK", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "aynı (172); B'deki VERİ otomatik"),
 175: ("YOK", "UYUMSUZ", "ELLE", "TEYITSIZ", "", "teyitsiz", "yok", "İtalya Kralı'nın Barotse hakem kararı 30.5.1905 (de jure): etkilenen noktalar ölçülmeli"),
 176: ("YOK", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "FBA içi idari; v2 eşlemesi yanlış (Agadez)"),
 177: ("YOK", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "aynı (176)"),
 178: ("YOK", "UYUMSUZ", "ELLE", "TEYITSIZ", "", "teyitsiz", "yok", "Fransız-İspanyol 3.10.1904 gizli sözleşmesi: Río de Oro kuzey sınırı; kaynakla"),
 179: ("YOK", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "1904 gizli nüfuz bölgesi sözleşmesi: sahiplik değil; Fas himayeleri 1912 = atlas"),
 180: ("YOK", "UYUMSUZ", "ELLE", "TEYITSIZ", "", "teyitsiz", "yok", "8.4.1904 İngiliz-Fransız antlaşmasının bu kesime etkisi kaynakla; v2 eşlemesi yanlış"),
 181: ("YOK", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "Moritanya sivil toprağı 1904: sömürge içi"),
 182: ("YOK", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "aynı (179)"),
 183: ("YOK", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "Gabon 1903: sömürge içi"),
 184: ("YOK", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "Cezayir Güney Toprakları yasası 1902: sömürge içi; v2 eşlemesi yanlış"),
 185: ("YOK", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "aynı (179)"),
 186: ("YOK", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "aynı (184)"),
 187: ("=", "KISMI", "ELLE", "TEYITSIZ", "", "teyitsiz", "yok", "Svaziland: atlas 1903-01-01 (yıl); 1902 Vereeniging sonrası İngiliz yönetimine geçiş günü kaynakla"),
 188: ("=", "UYUMSUZ", "VERI", "TEYITSIZ", "", "teyitsiz", "yok", "İngiliz-Habeş 15.5.1902 (Sudan sınırı): atlasta kırılma yok; kaynak okunmadı (IBS — BORÇ)"),
 189: ("=", "UYUMSUZ", "VERI", "TEYITSIZ", "", "teyitsiz", "yok", "aynı (188)"),
 190: ("=", "UYUMSUZ", "VERI", "TEYITSIZ", "", "teyitsiz", "yok", "aynı (188)"),
 191: ("=", "UYUMSUZ", "VERI", "TEYITSIZ", "", "teyitsiz", "yok", "aynı (188)"),
 192: ("YOK", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "Fildişi Sahili 1902: sömürge içi"),
 193: ("YOK", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "Cezayir 1901: sömürge içi"),
 196: ("=", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "Çad askerî toprağı 1900: sömürge içi"),
 197: ("YOK", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "aynı (196); v2 eşlemesi yanlış (Tunus beyi)"),
 198: ("YOK", "UYUMSUZ", "ELLE", "TEYITSIZ", "", "teyitsiz", "yok", "Paris Antlaşması 27.6.1900 (Río Muni): Bata kesiminin atlas sahipliği kaynakla; v2 eşlemesi yanlış (Mariana)"),
 199: ("=", "UYUMSUZ", "ELLE", "TEYITSIZ", "", "teyitsiz", "yok", "aynı antlaşma: Río de Oro-Moritanya sınırı"),
 201: ("YOK", "UYUMSUZ", "ELLE", "TEYITSIZ", "", "teyitsiz", "yok", "Cibuti 1900: olay kaynakla tanınmalı"),
 202: ("YOK", "UYUMSUZ", "ELLE", "TEYITSIZ", "", "teyitsiz", "yok", "Eritre 1900 (İtalyan-Habeş sınırı?): v2 eşlemesi yanlış (Nil-Kongo)"),
 205: ("YOK", "KISMI", "ELLE", "TEYITSIZ", "", "teyitsiz", "yok", "İngiliz-Fransız Nijer Sözleşmesi 14.6.1898: atlas günleri yıl/fetih; çekişmeli kesimde F8 imza günü kaynakla"),
 206: ("YOK", "KISMI", "ELLE", "TEYITSIZ", "", "teyitsiz", "yok", "aynı (205) (Borgu/Nikki)"),
 207: ("YOK", "KISMI", "ELLE", "TEYITSIZ", "", "teyitsiz", "yok", "aynı (205); v2 eşlemesi yanlış (Weihaiwei)"),
 208: ("YOK", "KISMI", "ELLE", "TEYITSIZ", "", "teyitsiz", "yok", "aynı (205)"),
 209: ("YOK", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "Alman-Fransız Togo-Dahomey 1897 sınır düzeltmesi; Abomey fethi 1893 ayrı; v2 eşlemesi yanlış"),
 210: ("=", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "aynı (209)"),
 211: ("YOK", "UYUMSUZ", "TASARIM", "1899-11-14", "", "teyitsiz", "yok", "Yendi: atlas 14.11.1899 Samoa sözleşmesi (tarafsız bölge paylaşımı) imza günü = F8; B'deki VERİ otomatik"),
 212: ("=", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "Rodd antlaşması (Somaliland sınırı); Kaffa fethi ayrı olay"),
 213: ("YOK", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "Somaliland sınırı 1897; v2 eşlemesi yanlış"),
 215: ("=", "KISMI", "VERI", "TEYITSIZ", "", "teyitsiz", "yok", "Madagaskar ilhak yasası 6.8.1896 (de jure) vs atlas 1897-01-27; F8 günü kaynakla"),
 216: ("YOK", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "İngiliz Bechuanaland'ın Kap'a katılması: İngiliz içi"),
 217: ("YOK", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "aynı (216)"),
 218: ("=", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "Sierra Leone 1895 sınır; v2 eşlemesi yanlış (Venezuela)"),
 219: ("YOK", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "Doğu Afrika Himayesi 1895: İngiliz içi"),
 220: ("YOK", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "FBA kuruluşu 1895: sömürge içi; v2 eşlemesi yanlış"),
 221: ("YOK", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "Tongaland/Zululand ilhakı: İngiliz içi"),
 222: ("=", "KISMI", "VERI", "TEYITSIZ", "", "teyitsiz", "yok", "Svaziland 1894/95 Transvaal himayesi atlasta yok (svazi>ingiltere 1903); kaynakla"),
 223: ("YOK", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "Dahomey 1895: sömürge içi; v2 eşlemesi yanlış (Faure)"),
 224: ("YOK", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "Fransız-Kongo 14.8.1894 sınır anlaşması"),
 225: ("YOK", "UYUMSUZ", "ELLE", "TEYITSIZ", "", "teyitsiz", "yok", "Uganda himayesi 1894 (yalnız Buganda?) — Bunyoro 1899; kaynakla; v2 eşlemesi yanlış"),
 226: ("YOK", "UYUMSUZ", "ELLE", "TEYITSIZ", "", "teyitsiz", "yok", "aynı (225)"),
 227: ("YOK", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "Alman-Fransız 15.3.1894 Kamerun-Kongo sınırı; v2 eşlemesi yanlış"),
 228: ("YOK", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "Gine 1894: sömürge içi; v2 eşlemesi yanlış"),
 229: ("=", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "Fildişi Sahili kolonisi kararnamesi: sömürge içi"),
 230: ("=", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "Fransız-Liberya 8.12.1892 sınır sözleşmesi; etkilenen nokta ölçülmedi"),
 231: ("YOK", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "Kongo-Portekiz Lunda sınırı 1891"),
 232: ("YOK", "KISMI", "ELLE", "TEYITSIZ", "", "teyitsiz", "yok", "İngiliz-Portekiz 11.6.1891: atlas lozi>ingiltere 1890-06-27 (Lochner imtiyazı — şirket imtiyazı, devletler arası antlaşma değil); F8'e göre gün kaynakla"),
 233: ("=", "UYUMSUZ", "ELLE", "TEYITSIZ", "", "teyitsiz", "yok", "aynı antlaşma (Mozambik kesimi)"),
 234: ("YOK", "KISMI", "ELLE", "TEYITSIZ", "", "teyitsiz", "yok", "aynı (232); v2 eşlemesi yanlış (Borneo)"),
 236: ("YOK", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "Kongo 1891: iç idari"),
 237: ("=", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "İngiliz-İtalyan 24.3.1891 protokolü: nüfuz alanı (sahiplik değil)"),
 238: ("YOK", "KISMI", "ELLE", "TEYITSIZ", "", "teyitsiz", "yok", "Alman Doğu Afrikası kıyı şeridi satın alımı 1890 (atlas 1890-11-04) vs devir 1.1.1891: imza/devir günü kaynakla; v2 eşlemesi yanlış"),
 239: ("YOK", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "20.8.1890 İngiliz-Portekiz antlaşması ONAYLANMADI: de jure değil"),
 240: ("=", "KISMI", "VERI", "TEYITSIZ", "", "teyitsiz", "yok", "Zengibar İngiliz himayesi: atlas 1890-01-01 (yıl); 1890 himaye antlaşması günü kaynakla"),
 241: ("YOK", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "Bechuanaland 1890: İngiliz içi"),
 244: ("=", "KISMI", "VERI", "TEYITSIZ", "HERT", "teyitsiz", "yok", "Vuçale 2.5.1889: atlas 1889-01-01 (yıl); F8 imza günü adayı 1889-05-02, Hertslet No.120 OKUNDU: md.III Asmara/Halai/Soganeiti/Adi Nefas/Adi Johannes adlı; Adi Kuala/Adi Kayh ADLI DEĞİL → bu iki nokta TEYİTSİZ; Asmara 1889-05-02 YAMALANDI (YAMA5)"),
 245: ("=", "KISMI", "VERI", "TEYITSIZ", "HERT", "teyitsiz", "yok", "aynı (244)"),
 246: ("=", "UYUMSUZ", "ELLE", "TEYITSIZ", "", "teyitsiz", "yok", "Gyaaman himaye antlaşması 1889 vs atlas 1893-07-12; kaynakla"),
 247: ("=", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "Rudd İmtiyazı: şirket imtiyazı, sahiplik değil; atlas 1893 fethi"),
 248: ("YOK", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "İngiliz-Alman tarafsız bölge 1888"),
 249: ("YOK", "UYUMSUZ", "ELLE", "TEYITSIZ", "", "teyitsiz", "yok", "Togo 1888 (BORÇ: IBS denenmedi)"),
 250: ("=", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "IBEAC imtiyaz fermanı 1888: şirket, sahiplik değil; v2 eşlemesi yanlış (Süveyş)"),
 252: ("YOK", "UYUMSUZ", "ELLE", "TEYITSIZ", "", "teyitsiz", "yok", "Alman-Portekiz 30.12.1886 (Kunene sınırı): etkilenen nokta ölçülmeli; v2 eşlemesi yanlış (Maldivler)"),
 253: ("=", "UYUMSUZ", "TASARIM", "-", "", "teyitsiz", "yok", "Fransız-Portekiz 12.5.1886 (Casamance); Bissau iç statü 1879"),
}
KOL = "olay_id bolge cshapes_gunu atlas_d_gunu f8_gunu f8_kaynak sinif alt_sinif otomatik_oneri guven yama_durumu olcen capraz_olcen not".split()
r = list(csv.DictReader(open(os.path.join(D, "B2-HAVVA-iskelet.tsv"), encoding="utf-8"), delimiter="\t"))
assert len(r) == 253
say = {}
with open(os.path.join(D, "B2-HAVVA.tsv"), "w", encoding="utf-8", newline="\n") as f:
    f.write("\t".join(KOL) + "\n")
    for i, x in enumerate(r, 1):
        o = dict(x)
        olc = x["not"]
        if i in BASKENT:
            o.update(sinif="UYUMLU", alt_sinif="", f8_gunu="-", f8_kaynak="", guven="teyitsiz",
                     **{"not": "NA-STATU: başkent değişimi, sahiplik kırılması gerekmez · " + olc})
        elif i in UYUMLU:
            o.update(sinif="UYUMLU", alt_sinif="", f8_gunu=x["cshapes_gunu"], f8_kaynak=K["CS"], guven="tek",
                     **{"not": (NOT_U.get(i, "") + " · " if i in NOT_U else "") + olc})
        else:
            mid, s, a, g, kk, gv, y, n = E[i]
            if mid.startswith("=") and len(mid) > 1:
                mid = r[int(mid[1:]) - 1]["olay_id"]
            elif mid == "=":
                mid = x["olay_id"]
            o.update(olay_id=mid, sinif=s, alt_sinif=a, f8_gunu=g, f8_kaynak=K.get(kk, ""), guven=gv,
                     yama_durumu=y, **{"not": n + " · " + olc})
        o["not"] = "cs:" + x["cs_olay"] + " · " + o["not"]
        say[(o["sinif"], o["alt_sinif"])] = say.get((o["sinif"], o["alt_sinif"]), 0) + 1
        f.write("\t".join(o[k] for k in KOL) + "\n")
assert len(BASKENT | UYUMLU | set(E)) == 253 and not (BASKENT & UYUMLU) and not ((BASKENT | UYUMLU) & set(E))
for k in sorted(say):
    print(k, say[k])
TAB, NL = chr(9), chr(10)
import random
rr = list(csv.DictReader(open(os.path.join(D, "B2-HAVVA.tsv"), encoding="utf-8"), delimiter=TAB))
sira = sorted(rr, key=lambda z: (z["olay_id"], z["not"][:40]))
n = max(5, round(len(sira) * 0.10))
sec = [sira[i] for i in sorted(random.Random(1223).sample(range(len(sira)), n))]
with open(os.path.join(D, "B2-HAVVA-capraz-orneklem.tsv"), "w", encoding="utf-8", newline=NL) as f:
    f.write(TAB.join(["olay_id", "cs_olay", "cshapes_gunu", "bolge"]) + NL)
    for z in sec:
        f.write(TAB.join([z["olay_id"], z["not"].split(" · ")[0][3:], z["cshapes_gunu"], z["bolge"]]) + NL)
print("capraz", n)
