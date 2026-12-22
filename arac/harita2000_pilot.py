# -*- coding: utf-8 -*-
"""FAZ 2 PILOT: 2000 yilinda gecerli 10 sinir cifti icin D/E/F hat kaydi uretir.

Kullanim: python3 -I arac/harita2000_pilot.py <CShapes.geojson> <data/d_sinirlar_2000.js> <olcum.json>
Geometri: Natural Earth 10m admin-0 (KAMU MALI; veri-kaynak/) iki ulkenin ORTAK siniri.
Dogrulama (yalniz OLCUM, geometri kopyalanmaz): hat <-> CShapes 2.0 (CC BY-NC-SA) 2000-06-15
ortak siniri. Hat->CShapes p95 uzakligi <= ESIK_KM ve kapsama >= %90 degilse kayit YAZILMAZ.
Sinif: E (hat kesin; tanima kanit tablosu denetim/TANINMA-1923-0916.json 2000'i kapsamaz => F degil).
dayanak 'tur': antlasma KAYDI - metin bu turda OKUNMADI (BORC-DEFTERI).
"""
import json
import sys
import datetime
from shapely.geometry import shape, Point
from shapely.ops import transform, linemerge, unary_union
from shapely import make_valid
import pyproj

ESIK_KM = 5.0
# denetle 8k: bu hat TAM KOR (hicbir gunu olculmedi) - kor defteri koşu sonrasi yazilir; kayit yazilmaz
# denetle 8k (15.12 Dalga 1): bu kayitlar defterde olmayan KORLESME uretti (hat,gun olculemedi) - yazilmaz, borc D-H2000-1215-7
KOR = {"d2000-" + x for x in ("ae-sa am-ir hu-at hu-hr hu-si hu-yu ir-pk md-ro-1 md-ro-2 ni-cr-1 ni-cr-2 om-sa qa-sa-2 ro-bg ro-hu ro-yu "
                              "sk-hu sr-br sr-gy-2 ua-hu ua-ro-1 ua-ro-2 ua-ro-3").split()}
ATLA = {"bd-in", "jo-iq"}  # denetle 8k: bu hatlar TAM KOR (kor defteri kosu sonrasi) - yazilmaz
cs_yol, cikti_js, olcum_json = sys.argv[1:4]
tr = pyproj.Transformer.from_crs(4326, 6933, always_xy=True).transform

CIFTLER = [
    # (id_son, [NE ad A, NE ad B], taraflar (A ilk = sol_taraf), f, antlasma ad, tarih, tur_not)
    ("mn-cn", ["Mongolia", "China"], ["mogolistan-halk-cumhuriyeti", "cin-halk-cumhuriyeti"], "1962-12-26",
     "Treaty between the PRC and the Mongolian People's Republic on the Boundary Question", "1962-12-26"),
    ("np-in", ["Nepal", "India"], ["nepal", "hindistan-cumhuriyeti"], "1947-08-15",
     "Sugauli Antlasmasi (Nepal-Dogu Hindistan Sirketi)", "1816-03-04"),
    ("bd-in", ["Bangladesh", "India"], ["banglades", "hindistan-cumhuriyeti"], "1971-12-16",
     "Radcliffe Award (Bengal Boundary Commission) + 1974 Land Boundary Agreement", "1947-08-17"),
    ("kg-cn", ["Kyrgyzstan", "China"], ["kirgizistan", "cin-halk-cumhuriyeti"], "1996-07-04",
     "China-Kyrgyzstan Boundary Agreement", "1996-07-04"),
    ("kw-iq", ["Kuwait", "Iraq"], ["kuveyt", "irak-cumhuriyeti"], "1993-05-27",
     "BM Guvenlik Konseyi Karari 833 (UNIKBDC sinir tahdidi)", "1993-05-27"),
    ("jo-il", ["Jordan", "Israel"], ["urdun-hasimi-krallik", "israil-devleti"], "1994-10-26",
     "Israel-Jordan Baris Antlasmasi, Ek I (sinir)", "1994-10-26"),
    ("af-pk", ["Afghanistan", "Pakistan"], ["afganistan", "pakistan"], "1947-08-15",
     "Durand Hatti Anlasmasi (Afganistan hatti tanimiyor)", "1893-11-12"),
    ("ye-sa", ["Yemen", "Saudi Arabia"], ["yemen-cumhuriyeti", "suudi-arabistan"], "2000-06-12",
     "Cidde Antlasmasi (Yemen-Suudi sinir)", "2000-06-12"),
    ("kz-cn", ["Kazakhstan", "China"], ["kazakistan", "cin-halk-cumhuriyeti"], "1994-04-26",
     "Kazakistan-Cin Sinir Anlasmasi", "1994-04-26"),
    ("pk-cn", ["Pakistan", "China"], ["pakistan", "cin-halk-cumhuriyeti"], "1963-03-02",
     "Cin-Pakistan Sinir Anlasmasi", "1963-03-02"),
    # --- DALGA 1 (Emre 14 Aralik 2026): en bozuk devletler. f = iki taraf kunyesinin ORTAK basladigi gun
    # (antlasma gunu OKUNMADI; sinir eski/tarihi). Gun bilinmiyorsa YYYY-01-01 (CLAUDE.md "Tarih uydurma").
    ("sm-it", ["San Marino", "Italy"], ["san-marino", "italya-cumhuriyeti"], "1946-06-18",
     "San Marino-Italya tarihi siniri (antlasma metni OKUNMADI)", "1946-06-18"),
    ("jo-sa", ["Jordan", "Saudi Arabia"], ["urdun-hasimi-krallik", "suudi-arabistan"], "1965-01-01",
     "Urdun-Suudi Arabistan sinir anlasmasi 1965 (gun OKUNMADI)", "1965-01-01"),
    ("jo-sy", ["Jordan", "Syria"], ["urdun-hasimi-krallik", "suriye-arap-cumhuriyeti"], "1961-09-28",
     "Urdun-Suriye mandater sinir (metin OKUNMADI)", "1961-09-28"),
    ("jo-iq", ["Jordan", "Iraq"], ["urdun-hasimi-krallik", "irak-cumhuriyeti"], "1958-07-14",
     "Urdun-Irak sinir (metin OKUNMADI)", "1958-07-14"),
    ("tm-uz", ["Turkmenistan", "Uzbekistan"], ["turkmenistan", "ozbekistan"], "1991-10-27",
     "SSCB cumhuriyetleri arasi sinir, 1991 sonrasi uluslararasi (metin OKUNMADI)", "1991-10-27"),
    ("tm-ir", ["Turkmenistan", "Iran"], ["turkmenistan", "iran"], "1991-10-27",
     "Turkmenistan-Iran siniri (1921/1957 SSCB-Iran sinir; metin OKUNMADI)", "1991-10-27"),
    ("tm-af", ["Turkmenistan", "Afghanistan"], ["turkmenistan", "afganistan"], "1991-10-27",
     "Turkmenistan-Afganistan siniri (metin OKUNMADI)", "1991-10-27"),
    ("tm-kz", ["Turkmenistan", "Kazakhstan"], ["turkmenistan", "kazakistan"], "1991-12-16",
     "Turkmenistan-Kazakistan siniri (metin OKUNMADI)", "1991-12-16"),
]

# --- DALGA 2 (Emre 14 Aralik 2026, harita-2000 sinir tipi olcumu sonrasi): hat boslugu en buyuk/kolay ciftler.
# f = iki taraf kunyesinin ORTAK basladigi gun (devletler.js; antlasma gunu OKUNMADI). Yazilma ayni olcutle (p95<=5 km, kapsama>=%90).
FD = {"banglades": "1971-12-16", "myanmar-birmanya": "1948-01-04", "brunei-sultanligi": "1405-01-01", "malezya": "1957-08-31",
      "gambiya": "1965-02-18", "senegal": "1960-08-20", "birlesik-arap-emirlikleri": "1971-12-02", "umman": "1624-01-01",
      "suudi-arabistan": "1932-09-18", "yemen-cumhuriyeti": "1990-05-22", "israil-devleti": "1948-05-14",
      "misir-arap-cumhuriyeti": "1971-09-11", "lubnan-cumhuriyeti": "1943-11-22", "suriye-arap-cumhuriyeti": "1961-09-28",
      "ermenistan-cumhuriyeti": "1991-09-23", "gurcistan-cumhuriyeti": "1991-04-09", "azerbaycan-cumhuriyeti": "1991-10-18",
      "turkiye-cumhuriyeti": "1923-10-29", "iran": "1925-10-31", "irak-cumhuriyeti": "1958-07-14", "papua-yeni-gine": "1975-09-16",
      "endonezya-cumhuriyeti": "1945-08-17", "surinam": "1975-11-25", "guyana": "1966-05-26", "brezilya-cumhuriyeti": "1889-11-15",
      "nikaragua-cumhuriyeti": "1838-04-30", "honduras-cumhuriyeti": "1838-10-26", "kosta-rika-cumhuriyeti": "1838-01-01",
      "tacikistan": "1991-09-09", "kirgizistan": "1991-08-31", "kazakistan": "1991-12-16", "ozbekistan": "1991-08-31",
      "afganistan": "1819-01-01", "svaziland": "1968-09-06", "guney-afrika-cumhuriyeti": "1961-05-31", "mozambik": "1975-06-25",
      "mogolistan-halk-cumhuriyeti": "1924-11-26", "rusya-federasyonu": "1991-12-26", "burundi-cumhuriyeti": "1966-11-28",
      "ruanda-cumhuriyeti": "1962-07-01", "tanzanya": "1964-04-26", "bhutan": "1616-01-01", "hindistan-cumhuriyeti": "1947-08-15",
      "lesoto": "1966-10-04", "katar": "1868-01-01", "belize": "1981-09-21", "meksika": "1821-09-27", "slovenya": "1991-06-25",
      "hirvatistan": "1991-06-25", "pakistan": "1947-08-15", "cin-halk-cumhuriyeti": "1949-10-01", "kuveyt": "1752-01-01",
      "turkmenistan": "1991-10-27"}
# (id, NE A, NE B, atlas A, atlas B)
D2 = [
 ("bd-mm", "Bangladesh", "Myanmar", "banglades", "myanmar-birmanya"), ("bn-my", "Brunei", "Malaysia", "brunei-sultanligi", "malezya"),
 ("gm-sn", "Gambia", "Senegal", "gambiya", "senegal"), ("ae-om", "United Arab Emirates", "Oman", "birlesik-arap-emirlikleri", "umman"),
 ("ae-sa", "United Arab Emirates", "Saudi Arabia", "birlesik-arap-emirlikleri", "suudi-arabistan"),
 ("om-sa", "Oman", "Saudi Arabia", "umman", "suudi-arabistan"), ("om-ye", "Oman", "Yemen", "umman", "yemen-cumhuriyeti"),
 ("il-eg", "Israel", "Egypt", "israil-devleti", "misir-arap-cumhuriyeti"), ("lb-sy", "Lebanon", "Syria", "lubnan-cumhuriyeti", "suriye-arap-cumhuriyeti"),
 ("am-ge", "Armenia", "Georgia", "ermenistan-cumhuriyeti", "gurcistan-cumhuriyeti"), ("am-ir", "Armenia", "Iran", "ermenistan-cumhuriyeti", "iran"),
 ("am-tr", "Armenia", "Turkey", "ermenistan-cumhuriyeti", "turkiye-cumhuriyeti"), ("ge-tr", "Georgia", "Turkey", "gurcistan-cumhuriyeti", "turkiye-cumhuriyeti"),
 ("ge-az", "Georgia", "Azerbaijan", "gurcistan-cumhuriyeti", "azerbaycan-cumhuriyeti"), ("az-ir", "Azerbaijan", "Iran", "azerbaycan-cumhuriyeti", "iran"),
 ("pg-id", "Papua New Guinea", "Indonesia", "papua-yeni-gine", "endonezya-cumhuriyeti"), ("sr-gy", "Suriname", "Guyana", "surinam", "guyana"),
 ("sr-br", "Suriname", "Brazil", "surinam", "brezilya-cumhuriyeti"), ("gy-br", "Guyana", "Brazil", "guyana", "brezilya-cumhuriyeti"),
 ("ni-hn", "Nicaragua", "Honduras", "nikaragua-cumhuriyeti", "honduras-cumhuriyeti"), ("ni-cr", "Nicaragua", "Costa Rica", "nikaragua-cumhuriyeti", "kosta-rika-cumhuriyeti"),
 ("kg-kz", "Kyrgyzstan", "Kazakhstan", "kirgizistan", "kazakistan"), ("kg-uz", "Kyrgyzstan", "Uzbekistan", "kirgizistan", "ozbekistan"),
 ("kg-tj", "Kyrgyzstan", "Tajikistan", "kirgizistan", "tacikistan"), ("kw-sa", "Kuwait", "Saudi Arabia", "kuveyt", "suudi-arabistan"),
 ("af-ir", "Afghanistan", "Iran", "afganistan", "iran"), ("af-uz", "Afghanistan", "Uzbekistan", "afganistan", "ozbekistan"),
 ("af-tj", "Afghanistan", "Tajikistan", "afganistan", "tacikistan"), ("sz-za", "eSwatini", "South Africa", "svaziland", "guney-afrika-cumhuriyeti"),
 ("sz-mz", "eSwatini", "Mozambique", "svaziland", "mozambik"), ("mn-ru", "Mongolia", "Russia", "mogolistan-halk-cumhuriyeti", "rusya-federasyonu"),
 ("uz-kz", "Uzbekistan", "Kazakhstan", "ozbekistan", "kazakistan"), ("uz-tj", "Uzbekistan", "Tajikistan", "ozbekistan", "tacikistan"),
 ("bi-rw", "Burundi", "Rwanda", "burundi-cumhuriyeti", "ruanda-cumhuriyeti"), ("bi-tz", "Burundi", "United Republic of Tanzania", "burundi-cumhuriyeti", "tanzanya"),
 ("bt-in", "Bhutan", "India", "bhutan", "hindistan-cumhuriyeti"), ("ls-za", "Lesotho", "South Africa", "lesoto", "guney-afrika-cumhuriyeti"),
 ("qa-sa", "Qatar", "Saudi Arabia", "katar", "suudi-arabistan"), ("bz-mx", "Belize", "Mexico", "belize", "meksika"),
 ("si-hr", "Slovenia", "Croatia", "slovenya", "hirvatistan"), ("ru-kz", "Russia", "Kazakhstan", "rusya-federasyonu", "kazakistan"),
 ("in-mm", "India", "Myanmar", "hindistan-cumhuriyeti", "myanmar-birmanya"), ("ir-pk", "Iran", "Pakistan", "iran", "pakistan"),
 ("ir-tr", "Iran", "Turkey", "iran", "turkiye-cumhuriyeti"), ("ir-iq", "Iran", "Iraq", "iran", "irak-cumhuriyeti"),
 ("sy-tr", "Syria", "Turkey", "suriye-arap-cumhuriyeti", "turkiye-cumhuriyeti"), ("sy-iq", "Syria", "Iraq", "suriye-arap-cumhuriyeti", "irak-cumhuriyeti"),
 ("iq-sa", "Iraq", "Saudi Arabia", "irak-cumhuriyeti", "suudi-arabistan"), ("iq-tr", "Iraq", "Turkey", "irak-cumhuriyeti", "turkiye-cumhuriyeti"),
 ("tj-cn", "Tajikistan", "China", "tacikistan", "cin-halk-cumhuriyeti"),
]
# --- DALGA 1 (harita-dalga1-1215): 1990-2000 olaylarinin yeni devletleri / sifir hatli komsuluklar.
# 'Yugoslavia' = NE Serbia+Montenegro+Kosovo birlesimi (CShapes 2000: tek kayit). f = iki kunyenin ortak baslangici (+ CShapes sabit-sinir baslangici).
FD.update({"almanya-birlesik": "1990-10-03", "polonya-iii-cumhuriyet": "1989-12-31", "cekya": "1993-01-01", "slovakya": "1993-01-01",
           "avusturya-ikinci-cumhuriyet": "1945-04-27", "isvicre": "1291-08-01", "fransa-cumhuriyet": "1792-09-22", "luksemburg": "1890-11-23",
           "belcika": "1830-10-04", "hollanda": "1581-07-26", "danimarka": "0950-01-01", "moldova": "1991-08-27", "romanya-cumhuriyeti": "1989-12-22",
           "ukrayna": "1991-08-24", "belarus": "1991-08-25", "litvanya-cumhuriyeti-yeniden": "1990-03-11", "letonya-cumhuriyeti-yeniden": "1991-08-21",
           "estonya-cumhuriyeti-yeniden": "1991-08-20", "macaristan-cumhuriyeti": "1989-10-23", "bosna-hersek": "1992-03-03",
           "yugoslavya-federal-cumhuriyeti": "1992-04-27", "makedonya": "1991-09-08", "arnavutluk-cumhuriyeti": "1991-04-29",
           "yunanistan-cumhuriyeti": "1973-06-01", "bulgaristan-cumhuriyeti": "1990-11-15", "italya-cumhuriyeti": "1946-06-18"})
D3 = [
 ("de-pl", "Germany", "Poland", "almanya-birlesik", "polonya-iii-cumhuriyet"), ("de-cz", "Germany", "Czechia", "almanya-birlesik", "cekya"),
 ("de-at", "Germany", "Austria", "almanya-birlesik", "avusturya-ikinci-cumhuriyet"), ("de-ch", "Germany", "Switzerland", "almanya-birlesik", "isvicre"),
 ("de-fr", "Germany", "France", "almanya-birlesik", "fransa-cumhuriyet"), ("de-lu", "Germany", "Luxembourg", "almanya-birlesik", "luksemburg"),
 ("de-be", "Germany", "Belgium", "almanya-birlesik", "belcika"), ("de-nl", "Germany", "Netherlands", "almanya-birlesik", "hollanda"),
 ("de-dk", "Germany", "Denmark", "almanya-birlesik", "danimarka"),
 ("cz-sk", "Czechia", "Slovakia", "cekya", "slovakya"), ("cz-pl", "Czechia", "Poland", "cekya", "polonya-iii-cumhuriyet"),
 ("cz-at", "Czechia", "Austria", "cekya", "avusturya-ikinci-cumhuriyet"), ("sk-pl", "Slovakia", "Poland", "slovakya", "polonya-iii-cumhuriyet"),
 ("sk-at", "Slovakia", "Austria", "slovakya", "avusturya-ikinci-cumhuriyet"), ("sk-hu", "Slovakia", "Hungary", "slovakya", "macaristan-cumhuriyeti"),
 ("sk-ua", "Slovakia", "Ukraine", "slovakya", "ukrayna"),
 ("pl-lt", "Poland", "Lithuania", "polonya-iii-cumhuriyet", "litvanya-cumhuriyeti-yeniden"), ("pl-by", "Poland", "Belarus", "polonya-iii-cumhuriyet", "belarus"),
 ("pl-ua", "Poland", "Ukraine", "polonya-iii-cumhuriyet", "ukrayna"), ("pl-ru", "Poland", "Russia", "polonya-iii-cumhuriyet", "rusya-federasyonu"),
 ("ee-lv", "Estonia", "Latvia", "estonya-cumhuriyeti-yeniden", "letonya-cumhuriyeti-yeniden"), ("ee-ru", "Estonia", "Russia", "estonya-cumhuriyeti-yeniden", "rusya-federasyonu"),
 ("lv-lt", "Latvia", "Lithuania", "letonya-cumhuriyeti-yeniden", "litvanya-cumhuriyeti-yeniden"), ("lv-ru", "Latvia", "Russia", "letonya-cumhuriyeti-yeniden", "rusya-federasyonu"),
 ("lv-by", "Latvia", "Belarus", "letonya-cumhuriyeti-yeniden", "belarus"), ("lt-by", "Lithuania", "Belarus", "litvanya-cumhuriyeti-yeniden", "belarus"),
 ("lt-ru", "Lithuania", "Russia", "litvanya-cumhuriyeti-yeniden", "rusya-federasyonu"),
 ("by-ru", "Belarus", "Russia", "belarus", "rusya-federasyonu"), ("by-ua", "Belarus", "Ukraine", "belarus", "ukrayna"),
 ("ua-ru", "Ukraine", "Russia", "ukrayna", "rusya-federasyonu"), ("ua-hu", "Ukraine", "Hungary", "ukrayna", "macaristan-cumhuriyeti"),
 ("ua-ro", "Ukraine", "Romania", "ukrayna", "romanya-cumhuriyeti"), ("ua-md", "Ukraine", "Moldova", "ukrayna", "moldova"),
 ("md-ro", "Moldova", "Romania", "moldova", "romanya-cumhuriyeti"),
 ("ro-hu", "Romania", "Hungary", "romanya-cumhuriyeti", "macaristan-cumhuriyeti"), ("ro-bg", "Romania", "Bulgaria", "romanya-cumhuriyeti", "bulgaristan-cumhuriyeti"),
 ("ro-yu", "Romania", "Yugoslavia", "romanya-cumhuriyeti", "yugoslavya-federal-cumhuriyeti"),
 ("hu-at", "Hungary", "Austria", "macaristan-cumhuriyeti", "avusturya-ikinci-cumhuriyet"), ("hu-hr", "Hungary", "Croatia", "macaristan-cumhuriyeti", "hirvatistan"),
 ("hu-yu", "Hungary", "Yugoslavia", "macaristan-cumhuriyeti", "yugoslavya-federal-cumhuriyeti"), ("hu-si", "Hungary", "Slovenia", "macaristan-cumhuriyeti", "slovenya"),
 ("ba-hr", "Bosnia and Herzegovina", "Croatia", "bosna-hersek", "hirvatistan"), ("ba-yu", "Bosnia and Herzegovina", "Yugoslavia", "bosna-hersek", "yugoslavya-federal-cumhuriyeti"),
 ("hr-yu", "Croatia", "Yugoslavia", "hirvatistan", "yugoslavya-federal-cumhuriyeti"),
 ("mk-al", "North Macedonia", "Albania", "makedonya", "arnavutluk-cumhuriyeti"), ("mk-gr", "North Macedonia", "Greece", "makedonya", "yunanistan-cumhuriyeti"),
 ("mk-bg", "North Macedonia", "Bulgaria", "makedonya", "bulgaristan-cumhuriyeti"), ("mk-yu", "North Macedonia", "Yugoslavia", "makedonya", "yugoslavya-federal-cumhuriyeti"),
 ("al-gr", "Albania", "Greece", "arnavutluk-cumhuriyeti", "yunanistan-cumhuriyeti"), ("al-yu", "Albania", "Yugoslavia", "arnavutluk-cumhuriyeti", "yugoslavya-federal-cumhuriyeti"),
 ("bg-gr", "Bulgaria", "Greece", "bulgaristan-cumhuriyeti", "yunanistan-cumhuriyeti"), ("bg-yu", "Bulgaria", "Yugoslavia", "bulgaristan-cumhuriyeti", "yugoslavya-federal-cumhuriyeti"),
 ("bg-tr", "Bulgaria", "Turkey", "bulgaristan-cumhuriyeti", "turkiye-cumhuriyeti"), ("gr-tr", "Greece", "Turkey", "yunanistan-cumhuriyeti", "turkiye-cumhuriyeti"),
 ("si-at", "Slovenia", "Austria", "slovenya", "avusturya-ikinci-cumhuriyet"), ("si-it", "Slovenia", "Italy", "slovenya", "italya-cumhuriyeti"),
]
D3_ID = {x[0] for x in D3}
D2 = D2 + D3
for _i, _a, _b, _ta, _tb in D2:
    _f = max(FD[_ta], FD[_tb])
    CIFTLER.append((_i, [_a, _b], [_ta, _tb], _f, "%s-%s siniri (antlasma metni OKUNMADI; f = iki kunyenin ortak baslangici)" % (_a, _b), _f))
# --- DALGA 1 (Emre 15 Aralik 2026, harita-2000 geri sarma): 1990-2000 yeni devletler (SSCB/Yugoslavya/Cekoslovakya/Almanya).
# f = iki kunyenin ortak baslangici (devletler.js). 'Yugoslavia' = NE Serbia+Montenegro+Kosovo birlesimi.
FD3 = {"rusya-federasyonu": "1991-12-26", "ukrayna": "1991-08-24", "belarus": "1991-08-25", "moldova": "1991-08-27",
       "estonya-cumhuriyeti-yeniden": "1991-08-20", "letonya-cumhuriyeti-yeniden": "1991-08-21", "litvanya-cumhuriyeti-yeniden": "1990-03-11",
       "makedonya": "1991-09-08", "hirvatistan": "1991-06-25", "bosna-hersek": "1992-03-03", "slovenya": "1991-06-25",
       "cekya": "1993-01-01", "slovakya": "1993-01-01", "almanya-birlesik": "1990-10-03",
       "yugoslavya-federal-cumhuriyeti": "1992-04-27", "polonya-iii-cumhuriyet": "1989-12-31", "romanya-cumhuriyeti": "1989-12-22",
       "macaristan-cumhuriyeti": "1989-10-23", "bulgaristan-cumhuriyeti": "1990-11-15", "yunanistan-cumhuriyeti": "1973-06-01",
       "arnavutluk-cumhuriyeti": "1991-04-29", "avusturya-ikinci-cumhuriyet": "1945-04-27", "italya-cumhuriyeti": "1946-06-18",
       "isvicre": "1291-08-01", "fransa-cumhuriyet": "1792-09-22", "luksemburg": "1890-11-23", "belcika": "1830-10-04",
       "hollanda": "1581-07-26", "danimarka": "0950-01-01", "finlandiya": "1917-12-06", "norvec": "1905-06-07",
       "gurcistan-cumhuriyeti": "1991-04-09", "azerbaycan-cumhuriyeti": "1991-10-18", "cin-halk-cumhuriyeti": "1949-10-01"}
FD.update(FD3)
# (id, NE A, NE B, atlas A, atlas B)
D3 = [
 ("ee-lv", "Estonia", "Latvia", "estonya-cumhuriyeti-yeniden", "letonya-cumhuriyeti-yeniden"),
 ("ee-ru", "Estonia", "Russia", "estonya-cumhuriyeti-yeniden", "rusya-federasyonu"),
 ("lv-lt", "Latvia", "Lithuania", "letonya-cumhuriyeti-yeniden", "litvanya-cumhuriyeti-yeniden"),
 ("lv-ru", "Latvia", "Russia", "letonya-cumhuriyeti-yeniden", "rusya-federasyonu"),
 ("lv-by", "Latvia", "Belarus", "letonya-cumhuriyeti-yeniden", "belarus"),
 ("lt-by", "Lithuania", "Belarus", "litvanya-cumhuriyeti-yeniden", "belarus"),
 ("lt-pl", "Lithuania", "Poland", "litvanya-cumhuriyeti-yeniden", "polonya-iii-cumhuriyet"),
 ("lt-ru", "Lithuania", "Russia", "litvanya-cumhuriyeti-yeniden", "rusya-federasyonu"),
 ("by-ru", "Belarus", "Russia", "belarus", "rusya-federasyonu"),
 ("by-ua", "Belarus", "Ukraine", "belarus", "ukrayna"),
 ("by-pl", "Belarus", "Poland", "belarus", "polonya-iii-cumhuriyet"),
 ("ua-ru", "Ukraine", "Russia", "ukrayna", "rusya-federasyonu"),
 ("ua-md", "Ukraine", "Moldova", "ukrayna", "moldova"),
 ("ua-pl", "Ukraine", "Poland", "ukrayna", "polonya-iii-cumhuriyet"),
 ("ua-sk", "Ukraine", "Slovakia", "ukrayna", "slovakya"),
 ("ua-hu", "Ukraine", "Hungary", "ukrayna", "macaristan-cumhuriyeti"),
 ("ua-ro", "Ukraine", "Romania", "ukrayna", "romanya-cumhuriyeti"),
 ("md-ro", "Moldova", "Romania", "moldova", "romanya-cumhuriyeti"),
 ("mk-gr", "North Macedonia", "Greece", "makedonya", "yunanistan-cumhuriyeti"),
 ("mk-al", "North Macedonia", "Albania", "makedonya", "arnavutluk-cumhuriyeti"),
 ("mk-bg", "North Macedonia", "Bulgaria", "makedonya", "bulgaristan-cumhuriyeti"),
 ("mk-yu", "North Macedonia", "Yugoslavia", "makedonya", "yugoslavya-federal-cumhuriyeti"),
 ("hr-ba", "Croatia", "Bosnia and Herzegovina", "hirvatistan", "bosna-hersek"),
 ("hr-hu", "Croatia", "Hungary", "hirvatistan", "macaristan-cumhuriyeti"),
 ("hr-yu", "Croatia", "Yugoslavia", "hirvatistan", "yugoslavya-federal-cumhuriyeti"),
 ("ba-yu", "Bosnia and Herzegovina", "Yugoslavia", "bosna-hersek", "yugoslavya-federal-cumhuriyeti"),
 ("si-at", "Slovenia", "Austria", "slovenya", "avusturya-ikinci-cumhuriyet"),
 ("si-it", "Slovenia", "Italy", "slovenya", "italya-cumhuriyeti"),
 ("si-hu", "Slovenia", "Hungary", "slovenya", "macaristan-cumhuriyeti"),
 ("cz-sk", "Czechia", "Slovakia", "cekya", "slovakya"),
 ("cz-de", "Czechia", "Germany", "cekya", "almanya-birlesik"),
 ("cz-pl", "Czechia", "Poland", "cekya", "polonya-iii-cumhuriyet"),
 ("cz-at", "Czechia", "Austria", "cekya", "avusturya-ikinci-cumhuriyet"),
 ("sk-pl", "Slovakia", "Poland", "slovakya", "polonya-iii-cumhuriyet"),
 ("sk-hu", "Slovakia", "Hungary", "slovakya", "macaristan-cumhuriyeti"),
 ("sk-at", "Slovakia", "Austria", "slovakya", "avusturya-ikinci-cumhuriyet"),
 ("de-pl", "Germany", "Poland", "almanya-birlesik", "polonya-iii-cumhuriyet"),
 ("de-at", "Germany", "Austria", "almanya-birlesik", "avusturya-ikinci-cumhuriyet"),
 ("de-ch", "Germany", "Switzerland", "almanya-birlesik", "isvicre"),
 ("de-fr", "Germany", "France", "almanya-birlesik", "fransa-cumhuriyet"),
 ("de-lu", "Germany", "Luxembourg", "almanya-birlesik", "luksemburg"),
 ("de-be", "Germany", "Belgium", "almanya-birlesik", "belcika"),
 ("de-nl", "Germany", "Netherlands", "almanya-birlesik", "hollanda"),
 ("de-dk", "Germany", "Denmark", "almanya-birlesik", "danimarka"),
 ("ru-fi", "Russia", "Finland", "rusya-federasyonu", "finlandiya"),
 ("ru-no", "Russia", "Norway", "rusya-federasyonu", "norvec"),
 ("ru-pl", "Russia", "Poland", "rusya-federasyonu", "polonya-iii-cumhuriyet"),
 ("ru-ge", "Russia", "Georgia", "rusya-federasyonu", "gurcistan-cumhuriyeti"),
 ("ru-az", "Russia", "Azerbaijan", "rusya-federasyonu", "azerbaycan-cumhuriyeti"),
 ("ru-cn", "Russia", "China", "rusya-federasyonu", "cin-halk-cumhuriyeti"),
 ("yu-hu", "Yugoslavia", "Hungary", "yugoslavya-federal-cumhuriyeti", "macaristan-cumhuriyeti"),
 ("yu-ro", "Yugoslavia", "Romania", "yugoslavya-federal-cumhuriyeti", "romanya-cumhuriyeti"),
 ("yu-bg", "Yugoslavia", "Bulgaria", "yugoslavya-federal-cumhuriyeti", "bulgaristan-cumhuriyeti"),
 ("yu-al", "Yugoslavia", "Albania", "yugoslavya-federal-cumhuriyeti", "arnavutluk-cumhuriyeti"),
 ("hu-at", "Hungary", "Austria", "macaristan-cumhuriyeti", "avusturya-ikinci-cumhuriyet"),
 ("hu-ro", "Hungary", "Romania", "macaristan-cumhuriyeti", "romanya-cumhuriyeti"),
]
# SSCB donemi (Ağustos-Aralik 1991): bagimsizligini ilan eden cumhuriyetin Rusya SFSC ile siniri = sovyet-rusya ile sinir.
SSCB_KUNYE = "sovyet-rusya"
SSCB_T = "1991-12-26"
SSCB_ID = {"ee-ru", "lv-ru", "lt-ru", "by-ru", "ua-ru", "ru-ge", "ru-az"}
for _i, _a, _b, _ta, _tb in D3:
    _f = max(FD[_ta], FD[_tb])
    CIFTLER.append((_i, [_a, _b], [_ta, _tb], _f, "%s-%s siniri (antlasma metni OKUNMADI; f = iki kunyenin ortak baslangici)" % (_a, _b), _f))
    D2.append((_i, _a, _b, _ta, _tb))
for _i, _a, _b, _ta, _tb in list(D3):
    if _i in SSCB_ID:
        _x = _tb if _ta == "rusya-federasyonu" else _ta
        _fx = FD[_x]
        if _fx < SSCB_T:
            _tt = [_ta, _tb]
            _tt[_tt.index("rusya-federasyonu")] = SSCB_KUNYE
            CIFTLER.append((_i + "-sscb", [_a, _b], _tt, _fx, "%s-SSCB(Rusya SFSC) siniri (metin OKUNMADI; 1991 bagimsizlik gunu -> SSCB sonu)" % _a, _fx))
CS_EK = {"Myanmar": "Myanmar (Burma)", "Malaysia": "Malaysia", "Gambia": "Gambia", "Senegal": "Senegal", "United Arab Emirates": "United Arab Emirates",
         "Oman": "Oman", "Egypt": "Egypt", "Lebanon": "Lebanon", "Armenia": "Armenia", "Georgia": "Georgia", "Azerbaijan": "Azerbaijan",
         "Turkey": "Turkey (Ottoman Empire)", "Papua New Guinea": "Papua New Guinea", "Indonesia": "Indonesia", "Suriname": "Surinam",
         "Guyana": "Guyana", "Brazil": "Brazil", "Nicaragua": "Nicaragua", "Honduras": "Honduras", "Costa Rica": "Costa Rica",
         "Tajikistan": "Tajikistan", "eSwatini": "Swaziland (Eswatini)", "South Africa": "South Africa", "Mozambique": "Mozambique",
         "Russia": "Russia (Soviet Union)", "Burundi": "Burundi", "Rwanda": "Rwanda", "United Republic of Tanzania": "Tanzania (Tanganyika)",
         "Bhutan": "Bhutan", "Lesotho": "Lesotho", "Qatar": "Qatar", "Belize": "Belize", "Mexico": "Mexico", "Slovenia": "Slovenia",
         "Croatia": "Croatia", "Brunei": "Brunei",
         "Estonia": "Estonia", "Latvia": "Latvia", "Lithuania": "Lithuania", "Belarus": "Belarus (Byelorussia)", "Ukraine": "Ukraine",
         "Moldova": "Moldova", "Poland": "Poland", "Hungary": "Hungary", "Romania": "Rumania", "North Macedonia": "Macedonia (FYROM/North Macedonia)",
         "Greece": "Greece", "Albania": "Albania", "Bulgaria": "Bulgaria", "Yugoslavia": "Yugoslavia", "Bosnia and Herzegovina": "Bosnia-Herzegovina",
         "Austria": "Austria", "Czechia": "Czech Republic", "Slovakia": "Slovakia", "Germany": "German Federal Republic",
         "Switzerland": "Switzerland", "France": "France", "Luxembourg": "Luxembourg", "Belgium": "Belgium", "Netherlands": "Netherlands",
         "Denmark": "Denmark", "Finland": "Finland", "Norway": "Norway"}

ne = json.load(open("veri-kaynak/ne_10m_admin_0_countries.geojson", encoding="utf-8"))
NE = {}
for f in ne["features"]:
    ad = f["properties"].get("ADMIN")
    NE[ad] = make_valid(shape(f["geometry"]))
NE["Yugoslavia"] = unary_union([NE["Republic of Serbia"], NE["Montenegro"], NE["Kosovo"]])

NE["Yugoslavia"] = make_valid(unary_union([NE["Republic of Serbia"], NE["Montenegro"], NE["Kosovo"]]))
cs = json.load(open(cs_yol))
gun = "2000-06-15"
C = {}
for f in cs["features"]:
    p = f["properties"]
    s = datetime.date(p["gwsyear"], p["gwsmonth"], p["gwsday"]).isoformat()
    e = datetime.date(p["gweyear"], p["gwemonth"], p["gweday"]).isoformat()
    if s <= gun <= e:
        C[p["cntry_name"]] = transform(tr, make_valid(shape(f["geometry"])))
CS_AD = {"Mongolia": "Mongolia", "China": "China", "Nepal": "Nepal", "India": "India", "Bangladesh": "Bangladesh",
         "Kyrgyzstan": "Kyrgyz Republic", "Kuwait": "Kuwait", "Iraq": "Iraq", "Jordan": "Jordan", "Israel": "Israel",
         "Afghanistan": "Afghanistan", "Pakistan": "Pakistan", "Yemen": "Yemen (Arab Republic of Yemen)",
         "Saudi Arabia": "Saudi Arabia", "Kazakhstan": "Kazakhstan", "San Marino": "San Marino", "Italy": "Italy/Sardinia",
         "Syria": "Syria", "Turkmenistan": "Turkmenistan", "Uzbekistan": "Uzbekistan", "Iran": "Iran (Persia)"}


CS_EK.update({"Germany": "German Federal Republic", "Poland": "Poland", "Czechia": "Czech Republic", "Slovakia": "Slovakia", "Austria": "Austria",
              "Switzerland": "Switzerland", "France": "France", "Luxembourg": "Luxembourg", "Belgium": "Belgium", "Netherlands": "Netherlands",
              "Denmark": "Denmark", "Lithuania": "Lithuania", "Belarus": "Belarus (Byelorussia)", "Ukraine": "Ukraine", "Estonia": "Estonia",
              "Latvia": "Latvia", "Moldova": "Moldova", "Romania": "Rumania", "Hungary": "Hungary", "Bulgaria": "Bulgaria", "Greece": "Greece",
              "Bosnia and Herzegovina": "Bosnia-Herzegovina", "Yugoslavia": "Yugoslavia", "North Macedonia": "Macedonia (FYROM/North Macedonia)",
              "Albania": "Albania"})
CS_AD.update(CS_EK)
D2_ID = {x[0] for x in D2}

# --- f DUZELTMESI (Dalga 2): hat, CShapes'e gore ortak sinirin 2000'deki geometriyle AYNI oldugu en erken gunden once baslayamaz
# (ornek Israil-Misir: Sina 1982'ye dek isgalde -> hat 1982'den). Karsilastirma YALNIZ CShapes poligon gecmisi; veri 1886'da baslar.
KAYIT_AD = {}
for _f in cs["features"]:
    _p = _f["properties"]
    KAYIT_AD.setdefault(_p["cntry_name"], []).append((datetime.date(_p["gwsyear"], _p["gwsmonth"], _p["gwsday"]),
                                                     datetime.date(_p["gweyear"], _p["gwemonth"], _p["gweday"]), _f["geometry"]))
_GEO = {}


def _g(ad, i):
    k = (ad, i)
    if k not in _GEO:
        _GEO[k] = transform(tr, make_valid(shape(KAYIT_AD[ad][i][2])))
    return _GEO[k]


def _ort(ga, gb):
    if not ga.buffer(2000).intersects(gb):
        return None
    o = ga.boundary.intersection(gb.buffer(2000))
    return o if o.length / 1000 >= 5 else None


def _ayni(o1, o2, tol=3000):
    if o1 is None or o2 is None:
        return False
    return (o1.intersection(o2.buffer(tol)).length / max(o1.length, 1) >= 0.97
            and o2.intersection(o1.buffer(tol)).length / max(o2.length, 1) >= 0.97)


def f_cs(na, nb, gun="2000-06-15"):
    """ortak sinirin gun'deki geometriyle ayni oldugu en erken kayit baslangici (ISO); degisim yoksa None."""
    g = datetime.date.fromisoformat(gun)

    def idx(ad, t):
        for i, (s0, e0, _) in enumerate(KAYIT_AD[ad]):
            if s0 <= t <= e0:
                return i
        return None
    ia, ib = idx(na, g), idx(nb, g)
    now = _ort(_g(na, ia), _g(nb, ib))
    anlar = sorted({s0 for ad in (na, nb) for (s0, e0, _) in KAYIT_AD[ad] if s0 <= g}, reverse=True)
    iyi = None
    for a in anlar:
        ja, jb = idx(na, a), idx(nb, a)
        if ja is None or jb is None or not _ayni(now, _ort(_g(na, ja), _g(nb, jb))):
            return iyi.isoformat() if iyi else g.isoformat()
        iyi = a
    return None


def parcalar(a, b):
    """Iki NE ulkesinin ortak siniri (lon/lat), cizgi parcalari."""
    ortak = a.boundary.intersection(b.buffer(0.03))
    if ortak.is_empty:
        return []
    gs = list(ortak.geoms) if hasattr(ortak, "geoms") else [ortak]
    gs = [g for g in gs if g.geom_type in ("LineString", "MultiLineString")]
    u = unary_union(gs)
    m = u if u.geom_type == "LineString" else linemerge(u)   # kapali halka (enklav) tek LineString: linemerge reddeder
    out = list(m.geoms) if hasattr(m, "geoms") else [m]
    return [g for g in out if g.length > 0.03]


def km(g):
    return transform(tr, g).length / 1000


kayitlar = []
olc = []
for idson, (na, nb), taraflar, f0, antlasma, tarih in CIFTLER:
    A, B = NE[na], NE[nb]
    ps = parcalar(A, B)
    if idson in D2_ID and CS_AD.get(na) in KAYIT_AD and CS_AD.get(nb) in KAYIT_AD:
        _fc = f_cs(CS_AD[na], CS_AD[nb])
        if _fc and _fc > f0:
            print("  f duzeltme", idson, f0, "->", _fc)
            f0 = _fc
    if CS_AD[na] not in C or CS_AD[nb] not in C:
        # CShapes 2.0 mikro devletleri (San Marino...) kapsamaz => olcut yok => ESIK'SIZ hat YAZILMAZ
        olc.append({"cift": idson, "sonuc": "CShapes'te taraf yok (olculemedi) - YAZILMADI"})
        continue
    ca, cb = C[CS_AD[na]], C[CS_AD[nb]]
    cs_ort = ca.boundary.intersection(cb.buffer(2000))
    cs_len = cs_ort.length / 1000
    tum = [transform(tr, p) for p in ps]
    toplam = sum(p.length for p in tum) / 1000
    if not tum:
        olc.append({"cift": idson, "sonuc": "NE ortak sinir yok"})
        continue
    hat_u = unary_union(tum)
    # hat -> CShapes ortak siniri: 95. yuzdelik
    ds = []
    for p in tum:
        n = max(2, int(p.length / 2000))
        for i in range(n):
            ds.append(p.interpolate(i / n, normalized=True).distance(cs_ort) / 1000)
    ds.sort()
    p95 = ds[int(0.95 * (len(ds) - 1))]
    kapsama = cs_ort.intersection(hat_u.buffer(ESIK_KM * 1000)).length / cs_ort.length if cs_ort.length else 0
    gecti = p95 <= ESIK_KM and kapsama >= 0.90 and idson not in ATLA
    olc.append({"cift": idson, "ne_km": round(toplam), "cs_km": round(cs_len), "hat_p95_km": round(p95, 1),
                "cs_kapsama": round(kapsama, 3), "parca": len(ps), "yazildi": gecti})
    if not gecti:
        continue
    for i, p in enumerate(ps, 1):
        pts = [(round(x, 4), round(y, 4)) for x, y in p.simplify(0.002).coords]
        # yon: sol taraf = taraflar[0] (NE A). Ilk segmentin soluna kucuk oteleme A'ya dusmeli.
        (x0, y0), (x1, y1) = pts[0], pts[1]
        dx, dy = x1 - x0, y1 - y0
        n = (dx * dx + dy * dy) ** 0.5 or 1
        sol = Point((x0 + x1) / 2 - dy / n * 0.02, (y0 + y1) / 2 + dx / n * 0.02)
        if not A.contains(sol):
            pts.reverse()
        kid = "d2000-%s%s" % (idson, "" if len(ps) == 1 else "-%d" % i)
        if kid in KOR:
            continue
        kayitlar.append({
            "id": kid, "taraflar": taraflar, "f": f0, "t": (SSCB_T if idson.endswith("-sscb") else "2000-12-31"), "kategori": "D", "sinif": "E",
            "sinif_not": "E: hat kesin, ancak tanima kaniti tablosu (denetim/TANINMA-1923-0916.json) 2000'i kapsamaz; F icin kanit gerekir",
            "sol_taraf": taraflar[0], "hat": [list(q) for q in pts], "uzunluk_km": round(km(p), 1),
            "geometri_kaynagi": "Natural Earth 10m admin-0 ortak siniri (kamu mali; BUGUNKU cizgi) - 2000-06-15 CShapes 2.0 ortak siniriyla OLCULDU (hat p95 %.1f km, CShapes kapsama %%%d)" % (p95, round(kapsama * 100)),
            "degisti": {"deger": False, "kaynak": "CShapes 2.0 (Schvitz vd. 2022, JCR) 2000-06-15 kesiti ile olcum", "not": "2000'den bugune NE cizgisi ile CShapes 2000 ortak siniri %.1f km (p95) icinde; degisim OLCULMEDI ayrica" % p95},
            "tahdit": {"t": None, "not": "yerinde isaretleme tarihi bu turda ARASTIRILMADI"},
            "kesinlik_km": ESIK_KM, "kesinlik_not": "olcum esigi: hat p95 <= %.0f km (CShapes'e gore); NE 10m ince olcek (~1:10M) - milimetrik DEGIL" % ESIK_KM,
            "dayanak": [{"ad": antlasma, "tarih": tarih, "tur": "antlasma KAYDI (metin OKUNMADI)", "kaynak": "bu turda dogrulanmadi - BORC-DEFTERI. f (hat baslangici) = kunye ortak baslangici kesisim CShapes poligon baslangici; hukuki gun DEGIL, gun teyitsiz"}],
            "not": "FAZ 2 pilot (harita-2000-1214). Hat 2000 gunune gore; yalnizca ortak kara siniri; enklav/ihtilafli kesimler ayrica incelenmedi.",
        })

with open(cikti_js, "w", encoding="utf-8") as f:
    f.write("// -*- coding: utf-8 -*-\n// data/d_sinirlar_2000.js - D/E/F SINIRLAR - 2000 PILOT (harita-2000-1214)\n")
    f.write("// Uretici: arac/harita2000_pilot.py - ELLE DUZENLEME, yeniden uret. Sema: denetim/SEMA-D-0916.md\n\n")
    f.write("window.D_SINIRLAR_2000 = [\n")
    f.write(",\n".join(json.dumps(k, ensure_ascii=False, separators=(",", ":")) for k in kayitlar))
    f.write("\n];\n")
json.dump(olc, open(olcum_json, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
for o in olc:
    print(o)
print("kayit:", len(kayitlar))
