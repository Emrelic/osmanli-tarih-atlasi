# -*- coding: utf-8 -*-
"""B2-EMRELIC tablosunu uretir: ELLE verilen hukumler + EMRELIC-B.tsv'nin otomatik sutunu.

Kullanim: py -I denetim/SINIR-DUNYA-1223/b2_emrelic.py <EMRELIC-B.tsv> <B2-maddeler.tsv>
(EMRELIC-B.tsv: origin/sinir-dunya-b-emrelic-1223 dalindan. YALNIZ OKUR, TSV yazar.)
"""
import collections
import csv
import os
import sys

BURA = os.path.dirname(os.path.abspath(__file__))

HSG = "US Dept. of State, Office of the Historian, "
UNTS = "UN Treaty Series "
LEG = "legislation.gov.uk, "
HAN = "UK Parliament Historic Hansard, "
MJP = "Digithèque MJP (Univ. Perpignan), "

# kod -> (kaynak metni, kisa not)
K = {
 "KZ": "Kazakistan Anayasa Yasası 16.12.1991, https://cdb.kz/sistema/pravovaya-baza/o-gosudapstvennoy-nezavisimosti-respubliki-kazakhstan/",
 "AZ": "Azerbaycan Anayasa Aktı 222-XII, 18.10.1991, https://legalacts.az/en/document/3/15146",
 "GE": "Gürcistan Bağımsızlığı Yeniden Kurma Aktı 09.04.1991 (İngilizce metin), https://rrc.ge/law/Act_1991_04_09_e.htm",
 "UZ": "Özbekistan 336-XII sayılı yasa 31.08.1991, https://lex.uz/acts/127879",
 "TJ": "Tacikistan Parlamentosu, Declaration of State Independence (09.09.1991 bildirisi), https://www.vkd.tj/1032-declaration-of-state-independence.html",
 "KG": "Archontology, Kyrgyzstan Polity Style (Kyrgyz Banner 10.09.1991 künyeli), https://archontology.org/nations/kyrgyzstan/01_polity2.php",
 "TM": "Archontology, Turkmenistan Polity Style (Turkmen Spark 28.10.1991 künyeli), https://archontology.org/nations/turkmenistan/01_polity2.php",
 "YE": "WIPO Lex, Paris Convention notification (22.05.1990 birleşme), https://wipo.int/wipolex/en/treaties/notifications/details/treaty_convention_151",
 "JED": HSG.replace("Office of the Historian, ", "") + "Limits in the Seas / Boundary Bulletin 21 (Cidde 12.06.2000), https://data.geodata.state.gov/guidance/DoS_Bulletin_21-Saudi-Arabia-Yemen-2001.pdf",
 "UU7": "Endonezya Law No. 7/1976 (17.07.1976), https://peraturan.bpk.go.id/Download/36145/UU%20Nomor%207%20Tahun%201976.pdf",
 "VN76": "Bundeszentrale für politische Bildung, Vietnam 02.07.1976, https://www.bpb.de/kurz-knapp/hintergrund-aktuell/230254/seit-40-jahren-vietnam-ist-wieder-vereint",
 "BD": "Bangladeş Anayasası, başlangıç (26.03.1971), https://www.constituteproject.org/constitution/Bangladesh_2014",
 "BH": HSG + "Bahrain (15.08.1971), https://history.state.gov/countries/bahrain",
 "NY": UNTS + "437, I-6311 (New York Anlaşması; idare devri 01.05.1963), https://treaties.un.org/doc/publication/unts/volume%20437/volume-437-i-6311-english.pdf",
 "SA67": HAN + "HL 29.11.1967 South Arabia, https://api.parliament.uk/historic-hansard/lords/1967/nov/29/south-arabia",
 "SC242": HSG + "FRUS 1964-68 XIX d542 (BMGK 242: savaşla toprak edinilemez), https://history.state.gov/historicaldocuments/frus1964-68v19/d542",
 "SG": LEG + "Singapore Act 1966 s.1 (09.08.1965'ten geçerli), https://www.legislation.gov.uk/ukpga/1966/29/enacted",
 "MY": UNTS + "750, I-10760 (Malaysia Agreement; 16.09.1963), https://treaties.un.org/doc/publication/unts/volume%20750/volume-750-i-10760-english.pdf",
 "KW": HSG + "Kuwait (19.06.1961 nota teatisi), https://history.state.gov/countries/kuwait",
 "TIB51": "Ohio State Univ., Origins: Seventeen Point Agreement (23.05.1951), https://origins.osu.edu/milestones/seventeen-point-agreement-seventy-years-china-s-occupation-tibet",
 "ID49": HSG + "FRUS 1949 VII/1 d409 (egemenlik devri 27.12.1949), https://history.state.gov/historicaldocuments/frus1949v07p1/d409",
 "KS": HSG + "FRUS 1947 III d119 (imza ve kabul 27.10.1947), https://history.state.gov/historicaldocuments/frus1947v03/d119",
 "PAL": LEG + "Palestine Act 1948, https://www.legislation.gov.uk/ukpga/Geo6/11-12/27/enacted",
 "IL": HSG + "Israel (14.05.1948), https://history.state.gov/countries/israel",
 "IIA": LEG + "Indian Independence Act 1947 s.1 (15.08.1947), https://www.legislation.gov.uk/ukpga/Geo6/10-11/30/enacted",
 "MU": HAN + "HC 11.04.1946 (Malayan Union, appointed day 01.04.1946), https://api.parliament.uk/historic-hansard/commons/1946/apr/11/statutory-rules-and-orders-availability",
 "KR": HSG + "FRUS 1948 VI d870 (ROK hükûmeti 15.08.1948), https://history.state.gov/historicaldocuments/frus1948v06/d870",
 "SF": UNTS + "136, I-1832 (San Francisco 08.09.1951, md. 2), https://treaties.un.org/doc/Publication/UNTS/Volume%20136/volume-136-I-1832-English.pdf",
 "AD": HAN + "HL 21.07.1936 Aden Colony Order (01.04.1937), https://api.parliament.uk/historic-hansard/lords/1936/jul/21/aden-colony-order-1936",
 "SAU": HSG + "Saudi Arabia (18.09.1932 kararnamesi), https://history.state.gov/countries/saudi-arabia",
 "MN": "Library of Congress, Mongolia: A Country Study (11.07.1921), https://countrystudies.us/mongolia/26.htm",
 "FB20": HSG + "FRUS 1921 I d113 (Fransız-İngiliz Sözleşmesi 23.12.1920), https://history.state.gov/historicaldocuments/frus1921v01/d113",
 "LZ": "Lozan Antlaşması 24.07.1923 (BYU WWI Document Archive), https://wwi.lib.byu.edu/index.php/Treaty_of_Lausanne",
 "BR": "Brest-Litovsk Antlaşması 03.03.1918 md. IV (Avalon, Yale), https://avalon.law.yale.edu/20th_century/bl34.asp",
 "CY": "AJIL, 'Annexation of Cyprus by Great Britain' (Order in Council 05.11.1914), https://resolve.cambridge.org/core/services/aop-cambridge-core/content/view/511EE42F402D9D4982B5DD09A51CB47C/S0002930000125928a.pdf/annexation-of-cyprus-by-great-britain.pdf ; Lozan md. 20",
 "LON13": MJP + "Londra Antlaşması 17/30.05.1913, https://mjp.univ-perp.fr/traites/1913londres.htm",
 "TIB13": "Declaration Project: 13. Dalai Lama bildirisi (13.02.1913; İngilizce metin), https://declarationproject.org/?p=1389",
 "ALB": "DergiPark hakemli makale (bağımsızlık 28.11.1912), https://dergipark.org.tr/tr/download/article-file/113957",
 "OU": MJP + "Uşi (Lozan) Antlaşması 18.10.1912, https://mjp.univ-perp.fr/traites/1912lausanne.htm",
 "AS09": HSG + "FRUS 1909 d498 (İngiliz-Siyam Antlaşması 10.03.1909), https://history.state.gov/historicaldocuments/frus1909/d498",
 "FS07": MJP + "Fransız-Siyam Antlaşması 23.03.1907, https://mjp.univ-perp.fr/constit/th1907.htm",
 "PO": HSG + "FRUS 1905 d915 (Portsmouth 05.09.1905), https://history.state.gov/historicaldocuments/frus1905/d915",
 "FS04": MJP + "Fransız-Siyam Sözleşmesi 13.02.1904, https://mjp.univ-perp.fr/constit/th1904.htm",
 "SUD": "DergiPark, 'Condominium Antlaşması (1899)' (19.01.1899), https://dergipark.org.tr/tr/download/article-file/2279742",
 "FMS": "Sejarah (Univ. Malaya) 21(1) makale özeti (FMS 01.07.1896), https://doi.org/10.22452/sejarah.vol21no1.1",
 "SH": HSG + "FRUS 1895 I d203 (Şimonoseki 17.04.1895), https://history.state.gov/historicaldocuments/frus1895p1/d203",
 "FS93": MJP + "Fransız-Siyam Antlaşması 03.10.1893, https://mjp.univ-perp.fr/constit/th1893.htm",
}

SHA = "origin/main@76df8b957"
Y = "yok"
KB = "kural-bekliyor"
T = "TEYITSIZ"

# sira -> (olay_id, iso2, atlas_d, f8, kaynak, sinif, alt, guven, yama, not)
R = {}


def r(siralar, oid, bolge, atlas, f8, kaynak, sinif, alt="", yama=Y, n="", guven=None):
    for i, s in enumerate(str(siralar).split(",")):
        b = bolge.split(",")
        R[s] = (oid, b[i] if i < len(b) else b[0], atlas, f8, K.get(kaynak, "-") if kaynak else "-",
                sinif, alt, guven or ("teyitsiz" if f8 == T else ("tek" if kaynak else "teyitsiz")), yama, n)


ILAN = "kural: ilan günü; 26.12.1991 ayrı madde. "
r("1,2", "m-032034", "YE,SA", "-", "2000-06-12", "JED", "UYUMLU", n="Boyada kırılma yok (sınır hattı); antlaşma maddesi var. UN DOALOS PDF'i okunmadı: static.un.org 403.")
r("3", "m-018844", "KZ", "1991-12-16", "1991-12-16", "KZ", "UYUMLU", n=ILAN + "Metin üçüncü taraf hukuk veritabanından.")
r("4", "m-018838", "AZ", "1991-10-18", "1991-10-18", "AZ", "UYUMLU", n=ILAN + "Aynı metin 30.08.1991 bildirisini de anar; hangisinin 'ilan' sayılacağı kapıya (18.10 Anayasa Aktı alındı).")
r("5", "m-018837", "AM", "1991-09-23", T, "", "UYUMLU", n=ILAN + "23.09 bildirisinin metni okunmadı; yalnız 21.09 referandumu okundu (csce.gov).")
r("6", "m-018846", "RU", "-", "-", "", "NA-STATU", n="SSCB'nin sona ermesi: haritada kırılma halef ilan günlerinde; 12-21/26 ayrı madde.", guven="tek")
r("7,8", "m-018839", "TM,RU", "1991-10-27", "1991-10-27", "TM", "UYUMLU", n=ILAN + "İkincil başvuru sitesi (gazete künyeli). B ölçümünün KISMİ'si petek taşması (otomatik).")
r("9", "m-018835", "TJ", "1991-09-09", "1991-09-09", "TJ", "UYUMLU", n=ILAN)
r("10,11", "m-018815", "GE,RU", "1991-04-09", "1991-04-09", "GE", "UYUMLU", n=ILAN)
r("12", "m-018832", "UZ", "1991-08-31", "1991-08-31", "UZ", "UYUMLU", n=ILAN)
r("13,14", "m-018831", "KG,RU", "1991-08-31", "1991-08-31", "KG", "UYUMLU", n=ILAN + "İkincil başvuru sitesi (gazete künyeli).")
r("15,16", "m-018808", "YE,YE", "1990-05-22", "1990-05-22", "YE", "UYUMLU", n="22.04.1990 anlaşma metni (PA-X) 26.05 der; fiilî/resmî birleşme 22.05.")
r("17,18", "YOK", "IL,EG", "-", "-", "SC242", "KISMI", "VERI", n="s: (Mısır) doğru: de jure devir yok. 1967-1982 Sina işgali isg: olarak yok. 26.05.1979'a madde yok.")
r("19", "m-031043", "TL", "1975-12-07", "1976-07-17", "UU7", "UYUMSUZ", "VERI", KB, "Atlas işgal gününü s: yazmış (isg: olmalı). 17.07.1976 ilhakı BM'ce tanınmadı: s: olup olmayacağı §151 kararı.")
r("20,21", "m-018747", "VN,VN", "1975-04-30", "1976-07-02", "VN76", "UYUMSUZ", "VERI", n="30.04 fiilî teslim (isg:); resmî birleşme 02.07.1976.")
r("22,23", "m-018734", "BD,PK", "1971-12-16", "1971-03-26", "BD", "UYUMSUZ", "VERI", KB, "kural: ilan günü (26.03; bildiri m-030827 günü civarı). Kuralın Bangladeş'e uygulanması kapıya.")
r("24", "m-018730", "BH", "1971-08-15", "1971-08-15", "BH", "UYUMLU")
r("25,26", "m-018688", "ID,ID", "1963-05-01", "1963-05-01", "NY", "UYUMLU", n="Devir gününü antlaşma belirliyor. 1969 Act of Free Choice statü teyidi.")
r("27,28", "m-018714", "YE,YE", "1967-11-30", "1967-11-30", "SA67", "UYUMLU")
r("29", "m-036903", "IL", "1967-06-05", "-", "SC242", "UYUMSUZ", "VERI", n="De jure devir yok; atlas işgali s: yazmış (ya da Golan'da nokta yok, İsrail peteği taşıyor). isg: olmalı.")
r("30", "m-036903", "SY", "-", "-", "SC242", "KISMI", "VERI", n="Golan'da Suriye noktası yok; işgal isg: olarak yok.")
r("31", "m-030741", "EG", "-", "-", "SC242", "KISMI", "VERI", n="s: Mısır/BAC sürüyor (doğru); Sina işgali isg: yok.")
r("32", "m-018712", "PS", "1967-06-05", "-", "SC242", "UYUMSUZ", "VERI", n="Nablus s: israil 1967-06-05: askerî işgal, isg: olmalı. Gün 06-06/07 (tek ansiklopedi; teyitsiz).")
r("33", "m-036902", "PS", "1967-06-05", "-", "SC242", "UYUMSUZ", "VERI", n="Gazze/Refah s: israil 1967-06-05: isg: olmalı.")
r("34,35", "m-030681", "SG,MY", "-", "1965-08-09", "SG", "UYUMSUZ", "VERI", n="Singapur 1959'dan kesintisiz s: singapur; 16.09.1963-09.08.1965 Malezya dönemi yok.")
r("36", "m-030605", "MY", "1963-09-16", "1963-09-16", "MY", "UYUMLU")
r("37", "m-018690", "MY", "1963-09-16", "1963-09-16", "MY", "UYUMLU")
r("38", "m-018689", "MY", "1963-09-16", "1963-09-16", "MY", "UYUMLU")
r("39", "YOK", "SG", "-", "-", "", "NA-STATU", n="CShapes kayıt boşluğu (31.12.1962); tarihî olay değil.", guven="tek")
r("40", "m-030536", "YE", "-", T, "", "UYUMSUZ", "VERI(kunye)", n="Güney Arabistan Federasyonu künyesi yok. 04.04.1962 ad değişikliği okunan kaynakta yok (Hansard 1963: kuruluş 02.1959, Aden 18.01.1963).")
r("41,42", "m-030536", "YE,YE", "-", "-", "", "NA-STATU", n="East Aden/Aden statü bitişi; federasyon künyesi eksiği 40. satırda.", guven="tek")
r("43", "m-018669", "KW", "-", "1961-06-19", "KW", "NA-STATU", n="Himaye sonu; boya zaten kuveyt.")
r("44,45,46", "m-030219", "VN,VN,VN", "1954-07-21", T, "", "UYUMLU", n="Cenevre 20.07.1954 ateşkes anlaşması okundu (UNTS 935 I-13295): askerî sınır hattı, egemenlik devri değil. CShapes 05-01 dayanağı görülmedi.")
r("47,48", "m-018596", "CN,CN", "1951-05-23", "1951-05-23", "TIB51", "KISMI", "VERI", n="s: antlaşma gününde (doğru); Çamdo'nun 10.1950 işgali isg: yok.")
r("49,50", "m-018588", "ID,ID", "1949-12-27", "1949-12-27", "ID49", "UYUMLU", n="Batı Yeni Gine boyasızlığı ayrı yerleşim eksiği.")
r("51,52", "m-030100", "TW,CN", "-", "-", "", "NA-STATU", n="Hükûmetin Taipei'ye taşınması; toprak devri yok.", guven="tek")
r("53,55", "m-030047", "PK,PK", "-", "-", "", "NA-STATU", n="1949 ateşkesi de jure devir değil. Azad Keşmir'de yerleşim noktası yok (yerleşim eksiği).", guven="tek")
r("54,56", "m-018541", "IN,IN", "1947-10-26", "1947-10-27", "KS", "UYUMSUZ", "VERI", n="Katılım 27.10'da imzalandı ve aynı gün kabul edildi (FRUS telgrafı); atlas 26.10. Hint resmî anlatısı imzaya 26.10 der; Pakistan tanımıyor.")
r("57", "m-018561", "PS", "1948-05-14", T, "", "UYUMSUZ", "VERI", KB, "1948 Ürdün denetimi askerî (isg:); 1950 ilhakının metni okunmadı, antlaşmasız ilhak. Hebron/Eriha/Ramallah zinciri boş.")
r("58", "m-018561", "PS", "1948-05-14", "-", "SC242", "KISMI", "VERI", KB, "Gazze'de Mısır idaresi egemenlik devri değil; atlas s: misir yazmış.")
r("59,60", "m-018560", "IL,PS", "1948-05-14", "1948-05-14", "IL", "KISMI", "VERI", n="kural: ilan günü. İlan günü doğru; güney/Batı Şeria'da sahipli nokta az.")
r("61", "YOK", "PK", "-", "-", "IIA", "KISMI", "VERI", n="Azad Keşmir'de yerleşim noktası yok.")
r("62", "YOK", "IN", "-", "-", "IIA", "NA-STATU", n="Üst egemenlik düştü; cammu-kesmir boyası sürer.")
r("63", "m-018531", "PK", "1947-08-15", "1947-08-15", "IIA", "UYUMLU", n="Prenslik katılım günleri ayrıca ölçülmedi.")
r("64", "m-029952", "IN", "1947-08-15", "1947-08-15", "IIA", "UYUMLU", n="Prenslik katılım günleri ayrıca ölçülmedi.")
r("65", "YOK", "CN", "-", "-", "", "NA-STATU", n="Alan %94 boyasız; devir yok.", guven="teyitsiz")
r("66", "m-029869", "SG", "1946-04-01", "1946-04-01", "MU", "UYUMLU")
r("67", "m-029868", "MY", "1946-04-01", "1946-04-01", "MU", "UYUMLU")
r("68", "m-018507", "MY", "1946-04-01", "1946-04-01", "MU", "UYUMLU")
r("69", "m-018510", "MY", "1946-04-01", "1946-04-01", "MU", "UYUMLU")
r("70", "m-029802", "KR", "1945-09-09", "1948-08-15", "KR", "UYUMSUZ", "VERI", n="1945 askerî idare isg: olmalı; kural: ilan günü (15.08.1948). Japon vazgeçişi: SF 08.09.1951.")
r("71", "m-029802", "KP", "1945-08-26", T, "", "UYUMSUZ", "VERI", n="1945 Sovyet idaresi isg: olmalı; 09.09.1948 ilanının kaynağı okunmadı.")
r("72", "m-018502", "TW", "1945-10-25", T, "", "UYUMLU", n="kural: ilan günü (25.10.1945) uygulanır; 25.10 olgusunu taşıyan resmî metin okunmadı (president.gov.tw bağlanılamadı). SF 1951 md. 2(b) alıcısız vazgeçiş.")
r("73,74", "m-018495", "RU,RU", "1945-09-02", T, "SF", "UYUMSUZ", "VERI", KB, "Antlaşmasız ilhak: SF md. 2(c) alıcı göstermiyor, SSCB imzacı değil. 09-02 teslim belgesi devir değil; fiilî 08-25 isg:.")
r("75", "m-029802", "KR", "1945-09-09", "1948-08-15", "KR", "UYUMSUZ", "VERI", n="70 ile aynı; kuzey ucu TEYITSIZ.")
r("76", "m-018502", "TW", "1945-10-25", T, "", "UYUMLU", n="72 ile aynı.")
r("77,80", "m-029540", "YE,YE", "-", "1937-04-01", "AD", "NA-STATU", n="İmparatorluk içi idarî ayrılma; boya ingiltere iki yanda.")
r("78,79", "m-029541", "MM,IN", "1937-04-01", T, "", "UYUMLU", n="Burma'nın 01.04.1937 ayrılışını taşıyan resmî metin okunmadı (legislation.gov.uk adresi 404).")
r("81", "m-017882", "SA", "1932-09-18", "1932-09-18", "SAU", "NA-STATU", n="Ad birleşmesi.")
r("82", "YOK", "LY", "-", T, "", "UYUMSUZ", "VERI", n="Cağbûb atlasta 1912'den italya; 06.12.1925 Mısır-İtalya anlaşması metni okunmadı (lawsociety.ly 403).")
r("83", "YOK", "JO", "-", "-", "", "NA-STATU", n="Manda yürürlüğü; toprak devri yok (kural: manda devleti Lozan'dan itibaren).", guven="tek")
r("84,85", "m-029284", "MN,CN", "1921-07-11", "1921-07-11", "MN", "UYUMLU", n="kural: ilan günü (halk hükûmeti). 1911 ilanı ve 13.03.1921 geçici hükûmet ayrı madde.")
r("86,87", "YOK", "SY,IQ", "-", "1920-12-23", "FB20", "NA-STATU", n="Manda arası sınır sözleşmesi; egemenlik Lozan'a dek Osmanlı. Boyada kırılma beklenmez.")
r("88", "m-017587", "UZ", "1920-09-02", T, "", "UYUMSUZ", "VERI", KB, "Antlaşmasız askerî müdahale; Buhara Halk Cum. ayrı devlet (04.03.1921 antlaşması okunmadı).")
r("89", "m-029181", "PS", "1917-12-09", "1923-07-24", "LZ", "UYUMSUZ", "VERI", n="Lozan kuralı 23.12 ile kesin: atlas işgali s: yazmış; d: 24.07.1923'e dek (yürürlük 06.08.1924 ic_not), isg: ingiltere.")
r("90", "YOK", "JO", "1918-09-25", "1923-07-24", "LZ", "UYUMSUZ", "VERI", n="aynı kalıp; madde yok (San Remo maddeleri Filistin/Suriye/Irak).")
r("91", "m-029180", "LB", "1918-10-07", "1923-07-24", "LZ", "UYUMSUZ", "VERI", n="aynı kalıp (isg: fransa).")
r("92", "m-029180", "SY", "1920-07-25", "1923-07-24", "LZ", "UYUMSUZ", "VERI", n="aynı kalıp (isg: fransa 25.07.1920).")
r("93", "m-029182", "IQ", "1917-03-11", "1923-07-24", "LZ", "UYUMSUZ", "VERI", n="aynı kalıp; Musul 1926 Ankara ayrıca bakılmalı.")
r("94", "m-017548", "TR", "1917-12-09", "1923-07-24", "LZ", "UYUMSUZ", "VERI", n="89-93 ile aynı (md. 16).")
r("95", "m-029183", "UZ", "1920-04-26", T, "", "UYUMLU", "", KB, "Atlas Harezm ilanında; kaynağı okunmadı. 02-02 Kızıl Ordu girişi fiilî.")
r("96", "m-017361", "YE", "1918-10-30", T, "", "UYUMSUZ", "VERI", n="Lozan kuralı 23.12: Yemen İmamlığı ayrı ilan günüyle ayrılır; ilan kaynağı okunmadı. Mondros işgal başlangıcıdır, d: günü değil. İlan bulunamazsa d: Lozan'a uzar.")
r("97", "m-017357", "TR", "1918-10-30", T, "", "UYUMSUZ", "VERI", n="96 ile aynı.")
r("98,99", "m-017283,m-028976", "TR,RU", "1918-04-25", "1918-03-03", "BR", "UYUMSUZ", "VERI", KB, "Md. IV yalnız Rus boşaltması + halkın yeni düzeni der; açık devir yok. Atlas d: ordunun giriş günleri (Ardahan 04-03, Batum 04-14, Kars 04-25).")
r("100", "m-017168", "QA", "-", "-", "", "NA-STATU", n="Himaye antlaşması. Lozan kuralının Katar'a uygulanıp uygulanmayacağı açık (atlas Osmanlı tâbiliğini 29.07.1913'te bitiriyor).", guven="teyitsiz")
r("101", "m-028875", "CY", "1878-06-04", "1914-11-05", "CY", "UYUMSUZ", "VERI", n="Atlas 1878 idare devrini s: yazmış; isg: 04.06.1878, d: 05.11.1914.", guven="cift")
r("102", "m-017013", "SA", "1913-07-08", T, "", "UYUMSUZ", "VERI", n="Lozan kuralı 23.12: Lahsa Necid ilan gününe dek Osmanlı de jure, 1913 Suud girişi isg:; Necid ilanının kaynağı okunmadı.")
r("103,104", "m-016948", "IN,CN", "-", T, "", "UYUMSUZ", "TASARIM", n="Simla 03.07.1914'ü Çin imzalamadı; metin okunmadı (core.ac.uk 403). Alan %78 boyasız.")
r("105,106", "YOK", "CN,RU", "-", "-", "", "NA-STATU", n="Tannu Tuva himayesi; alan boyasız.", guven="teyitsiz")
r("107", "m-016922", "GR", "-", "1923-07-24", "LZ", "UYUMLU", n="Ege adaları d: Lozan'a dek Osmanlı + isg:; Lozan md. 12 1913 Londra/Atina hükümlerini anar. 10.08.1913 Bükreş bu adaları devretmiyor.")
r("108", "m-016908", "TR", "1913-05-30", "1913-05-30", "LON13", "UYUMLU")
r("109,110", "YOK", "CN,CN", "1912-02-12", T, "", "UYUMSUZ", "VERI", KB, "kural: ilan günü; aday 13.02.1913 yalnız eğitim sitesi aktarımında görüldü (declarationproject.org/?p=1389), akademik kaynak okunmadı. Atlas Qing'in çekildiği gün. Madde yok.")
r("111", "m-028835", "AL", "1912-11-28", "1912-11-28", "ALB", "UYUMLU", n="kural: ilan günü.")
r("112", "m-016850", "LY", "1912-10-18", "1912-10-18", "OU", "UYUMLU")
r("113,114,115", "m-028768", "MY,MY,TH", "1909-07-10", "1909-03-10", "AS09", "UYUMSUZ", "VERI", n="F8 imza günü; antlaşma devri onaydan sonra en çok 30 gün der (tek gün belirlemiyor). Atlas 10.07.")
r("116,117", "m-016716", "KH,TH", "1907-03-23", "1907-03-23", "FS07", "UYUMLU")
r("118,119", "m-016689", "RU,RU", "1905-09-05", "1905-09-05", "PO", "UYUMLU")
r("120,121", "m-016661", "KH,TH", "1893-10-03", "1904-02-13", "FS04", "UYUMSUZ", "VERI", n="Mekong sağ yakası 1904; Champasak atlasta 1893'ten Fransız (şehrin devir alanında olup olmadığı ölçülmeli).")
r("122", "m-016575", "SD", "1899-01-19", "1899-01-19", "SUD", "UYUMLU", n="B'nin ÖLÇÜLEMEDİ'si boyasız alan.")
r("123,124", "m-016520", "MY,MY", "1896-07-01", "1896-07-01", "FMS", "UYUMLU", n="Kaynak makale özeti.")
r("125,126", "m-016494", "TW,CN", "1895-04-17", "1895-04-17", "SH", "UYUMLU")
r("127,128", "m-016465", "IN,AF", "-", T, "", "KISMI", "TASARIM", n="Durand metni okunmadı (qdl.qa 403); alan %59 boyasız.")
r("129,130,131", "m-016464", "VN,LA,TH", "1893-10-03", "1893-10-03", "FS93", "UYUMLU")
r("132", "YOK", "AE", "-", "-", "", "NA-STATU", n="1892 münhasır anlaşma (himaye).", guven="teyitsiz")
r("133", "m-028303", "BN", "-", "-", "", "NA-STATU", n="Himaye antlaşması.", guven="teyitsiz")
r("134,135", "YOK", "MY,MY", "-", "-", "", "NA-STATU", n="Himaye antlaşması.", guven="teyitsiz")
r("136", "YOK", "MY", "1888-01-01", "-", "", "NA-STATU", n="Pahang himayesi.", guven="teyitsiz")
r("137", "m-028287", "MV", "-", "-", "", "NA-STATU", n="Himaye.", guven="teyitsiz")


# --- 2. tur (23.12): kalan satirlarin yeni kurallarla kapatilmasi ---
DP = "https://dergipark.org.tr/tr/download/article-file/"
YIL = "A. N. Yılmaz, Türk Dünyası Araştırmaları 129(255), 2021, s.260, " + DP + "2074731"
K.update({
 "KZ": YIL + " ; S. Yılmaz, Kazakistan-Türkiye İlişkilerinin Son Durumu, " + DP + "1802190 ; yasa metni https://cdb.kz/sistema/pravovaya-baza/o-gosudapstvennoy-nezavisimosti-respubliki-kazakhstan/",
 "KG": "J. Engvall, Flirting with State Failure, Silk Road Paper (CACI/SRSP), 2011, s.17, http://silkroadstudies.org/resources/pdf/SilkRoadPapers/2011_07_SRP_Engvall_Kyrgyzstan.pdf ; Z. Akarslan, Avrasya İncelemeleri Dergisi 9/1, 2020, s.95-108, https://doi.org/10.26650/jes.2020.006 ; " + YIL,
 "TM": "Curtis (ed.), Library of Congress Country Studies: Turkmenistan, https://countrystudies.us/turkmenistan/5.htm ; " + YIL + " ; O. Böke, Asya Araştırmaları Dergisi 5/1, 2021, " + DP + "1858723",
 "AM": "Curtis (ed.), Library of Congress Country Studies: Armenia, https://countrystudies.us/armenia/42.htm",
 "BHR": "M. Çetin, IJAR 10/19, 2025, " + DP + "4382819 (08.10.1920) ; N. Hatunoğlu, Türk Tarihi Araştırmaları Dergisi 1/1, 2016, " + DP + "263566 (işgal 02.09.1920; kurultay 6-8.10)",
 "SAH": "Takai Susumu, Review of Island Studies (SPF), 2018, https://www.spf.org/islandstudies/research/a00020r.html ; V. Antonenko, Kyokai Kenkyu 16, s.1-21, https://doi.org/10.14943/jbr.16.1 (02.02.1946 kararnamesi)",
 "ELV": "M. Sarı, TÜBA, Elviye-i Selâse, https://www.tuba.gov.tr/files/yayinlar/tarih-serisi/TUBA-978-625-8352-71-9_ch04.pdf ; S. Ural, Atatürk Yolu 47, 2011, s.656, https://dergipark.org.tr/en/download/article-file/20509",
 "WB": HSG + "FRUS 1950 V d455 (24.04.1950), https://history.state.gov/historicaldocuments/frus1950v05/d455",
 "TIB13": "Kobayashi Ryōsuke, The Political Status of Tibet and the Simla Conference, Toyo Bunko (13.02.1913; Shakabpa 1976'ya atıf), https://toyo-bunko.repo.nii.ac.jp/record/7061/files/TBRL20_08.pdf",
 "JAG": "US Dept. of State, Office of the Geographer, International Boundary Study 61 (06.12.1925), https://library.law.fsu.edu/Digital-Collections/LimitsinSeas/pdf/ibs061.pdf",
 "KP": "Gwang-Oon Kim, The Making of the North Korean State, Cornell Einaudi Center Working Paper, 2005 (09.09.1948), https://ecommons.cornell.edu/server/api/core/bitstreams/20394d87-36da-49d6-b865-25c37cea984e/content",
})

LZD = "dal:lozan-parca1-emrelic-1223@a3aca4d9c"
VD = "dal:sinir-dunya-veri-emrelic-1223@68d76007f"


def u(siralar, f8=None, kaynak=None, guven=None, yama=None, n=None, ek=None):
    for s in siralar.split(","):
        o = list(R[s])
        if f8 is not None:
            o[3] = f8
        if kaynak is not None:
            o[4] = K[kaynak]
        if guven is not None:
            o[7] = guven
        if yama is not None:
            o[8] = yama
        if n is not None:
            o[9] = n
        if ek is not None:
            o[9] = o[9].strip() + " " + ek
        R[s] = tuple(o)


u("3", kaynak="KZ", guven="cift", n=ILAN + "Akademik kaynakla teyit edildi.")
u("7,8", kaynak="TM", guven="cift", n=ILAN + "Akademik kaynakla teyit edildi. B ölçümünün KISMİ'si petek taşması (otomatik).")
u("13,14", kaynak="KG", guven="cift", n=ILAN + "Hakemli karar: LoC Country Study (Kyrgyzstan) 30.08 der; iki bağımsız akademik kaynak 31.08 verir, 31.08 alındı.")
u("5", f8="1991-09-23", kaynak="AM", guven="tek", n=ILAN + "23.09 LoC Country Study'den.")
u("19", yama=Y, n="§151: Endonezya kendi idaresine kattı (UU 7/1976): d: 17.07.1976; 07.12.1975 - 17.07.1976 isg:; BM tanımadı (ic_not). Atlas işgal gününü s: yazmış.")
u("22,23", yama=Y, n="Kural: tek taraflı ilan = ilan günü (26.03.1971). 16.12.1971 teslim ayrı madde.")
u("34,35", yama=VD)
u("17,18,31", yama=VD, ek="Sina isg: yaması dalda.")
u("57", f8="1950-04-24", kaynak="WB", guven="tek", yama=Y, n="§151: Ürdün 24.04.1950'de kattı (d:); 1948-1950 isg:; İngiltere ve Pakistan dışı tanınmama ayrıntısı ölçülmedi (ic_not: geniş ölçüde tanınmadı). 1948-50 alttaki s: kimliği açık (madde 58 ile). Hebron/Eriha/Ramallah zinciri boş.")
u("58", n="Mısır Gazze'yi katmadı: isg:. Açık: manda bitince alttaki s: kimliği için kural yok (boş kalırsa Değişmez 1).")
u("71", f8="1948-09-09", kaynak="KP", guven="tek", n="1945 Sovyet idaresi isg:; kural: ilan günü (09.09.1948).")
u("73,74", f8="1946-02-02", kaynak="SAH", guven="cift", yama=Y, n="§151: SSCB 02.02.1946 kararnamesiyle kendi idaresine kattı (d:); 25.08.1945 - 02.02.1946 isg:; Japonya'ya karşı antlaşma yok, SF md. 2(c) alıcı göstermiyor (ic_not).")
u("82", f8="1925-12-06", kaynak="JAG", guven="tek", n="İmza günü d:. Cağbûb atlasta 1912'den italya (06.12.1925'e dek Mısır olmalı; isg: durumu ölçülmedi).")
u("88", f8="1920-10-08", kaynak="BHR", guven="tek", yama=Y, n="RSFSR katmadı: 02.09.1920 işgal isg:, d: Buhara Halk Cum. ilanı 08.10.1920 (künye buhara-halk-cumhuriyeti var). Atlas Buhara noktasında 02.09'da doğrudan sovyet-rusya. Kaynaklarda 06.10 da geçer (Avşar 2023).")
u("89,90,91,92,93,94", yama=LZD)
u("95", yama=Y, n="Harezm ayrı cumhuriyet (künye harezm-halk-cumhuriyeti), Hive noktasında 26.04.1920'den; 02-02 Kızıl Ordu girişi isg:. 26.04 için okunan akademik metin yok (inlibrary.uz 403), gün TEYITSIZ.")
u("96,97", yama=KB, n="Arap toprakları Lozan'a dek Osmanlı (işgal isg:). Açık: Yemen İmamlığının ayrı ilan günü istisnası (ilan metni okunmadı; bulunmazsa 24.07.1923).")
u("102", yama=KB, n="Lahsa: 1913 Suud girişi isg:, Lozan'a dek Osmanlı. Açık: Necid'in ayrı ilan günü istisnası (ilan okunmadı; bulunmazsa 24.07.1923).")
u("98,99", f8="1918-08-15", kaynak="ELV", guven="cift", yama=Y, n="Brest md. IV egemenlik devri yazmıyor: §151: Osmanlı 15.08.1918 hatt-ı hümayunla kattı (d:), askerî giriş günleri (04-03/14/25) isg:; Sovyet ve sonraki tanımama ic_not. Batum 04.06.1918 antlaşmaları onaylanmadı (bu turda ölçülmedi).")
u("109,110", f8="1913-02-13", kaynak="TIB13", guven="tek", yama=Y, n="Kural: tek taraflı ilan = 13.02.1913 (Çin tanımadı, ic_not). Atlas Qing'in çekildiği gün. Madde yok.")
u("113,114,115", yama=KB, n="Md. 1 'transfers' (imza), md. 2 devir onaydan sonra 30 gün içinde yapılır (FRUS metni okundu). Açık: imza günü mü (10.03), aşamalı devir istisnasıyla uygulama günü mü. Atlas 10.07.")


def main():
    b = [x for x in csv.DictReader(open(sys.argv[1], encoding="utf-8"), delimiter="\t") if x["sira"].isdigit()]
    ids = {x["kimlik"] for x in csv.DictReader(open(sys.argv[2], encoding="utf-8"), delimiter="\t")}
    bas = "olay_id bolge cshapes_gunu atlas_d_gunu f8_gunu f8_kaynak sinif alt_sinif otomatik_oneri guven yama_durumu olcen capraz_olcen not".split()
    out = []
    for x in b:
        oid, bolge, atlas, f8, kay, sinif, alt, guven, yama, n = R[x["sira"]]
        if "," in oid:
            sira_grubu = ["98", "99"]
            oid = oid.split(",")[sira_grubu.index(x["sira"])]
        assert oid == "YOK" or oid in ids, (x["sira"], oid)
        assert (sinif in ("KISMI", "UYUMSUZ")) == bool(alt), (x["sira"], sinif, alt)
        out.append([oid, bolge, x["gun"], atlas, f8, kay, sinif, alt, "otomatik: " + x["hukum"], guven, yama,
                    "EMRELIC", "", "B#%s %s (%s). %s" % (x["sira"], x["ulke"], x["tur"], n.strip())])
    assert len(out) == 137
    with open(os.path.join(BURA, "B2-EMRELIC.tsv"), "w", encoding="utf-8", newline="\n") as f:
        w = csv.writer(f, delimiter="\t", lineterminator="\n")
        w.writerow(bas)
        w.writerows(out)
    for ad, i in (("sinif", 6), ("alt", 7), ("guven", 9), ("yama", 10)):
        print(ad, dict(collections.Counter(r_[i] for r_ in out)))
    print("teyitsiz_gun", sum(r_[4] == T for r_ in out), "gun_yok(-)", sum(r_[4] == "-" for r_ in out),
          "gunlu", sum(r_[4] not in (T, "-") for r_ in out), "YOK", sum(r_[0] == "YOK" for r_ in out))


if __name__ == "__main__":
    main()
