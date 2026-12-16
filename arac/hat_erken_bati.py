# -*- coding: utf-8 -*-
"""data/d_sinirlar_erken_bati.js ureticisi: Bati-Orta Avrupa, 1600-1815 sinir hatlari.

Geometri CIZILMEZ: yalniz depodaki Natural Earth 10m turevlerinden (kamu mali) alinir
(veri-kaynak/d_bugunku_sinirlar.geojson ve ayni kaynaktan turemis d1923-* kayitlari).
"""
import json
import math
import os

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def oku(yol):
    with open(os.path.join(KOK, yol), encoding='utf-8') as f:
        return f.read()


D23 = {}
for dosya in ('data/d_sinirlar_avrupa_bati.js', 'data/d_sinirlar_avrupa_orta.js'):
    for satir in oku(dosya).split('\n'):
        if satir.startswith('{"id"'):
            r = json.loads(satir.rstrip().rstrip(','))
            D23[r['id']] = r

NE = {}
for ft in json.loads(oku('veri-kaynak/d_bugunku_sinirlar.geojson'))['features']:
    g = ft['geometry']
    parcalar = [g['coordinates']] if g['type'] == 'LineString' else g['coordinates']
    NE.setdefault(ft['properties']['cift'], []).extend(parcalar)


def ne(cift):
    assert len(NE[cift]) == 1, cift
    return [[round(x, 4), round(y, 4)] for x, y in NE[cift][0]]


def km(a, b):
    k = math.cos(math.radians((a[1] + b[1]) / 2))
    return 111.2 * math.hypot((a[0] - b[0]) * k, a[1] - b[1])


def solda(hat, p):
    """p, hattin ilerleme yonune gore solda mi (en yakin dogru parcasina gore)."""
    i = min(range(len(hat) - 1),
            key=lambda i: km(p, [(hat[i][0] + hat[i + 1][0]) / 2, (hat[i][1] + hat[i + 1][1]) / 2]))
    a, b = hat[i], hat[i + 1]
    return (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]) > 0


def d(ad, kaynak, alinti=None, tur='akademik', tarih=None, url=None):
    r = {'ad': ad, 'tur': tur, 'kaynak': kaynak}
    if alinti:
        r['alinti'] = alinti
    if tarih:
        r['tarih'] = tarih
    if url:
        r['url'] = url
    return r


KAYIT = []
NE_AD = 'Natural Earth 10m admin-0 (bugünkü sınır, kamu malı) — veri-kaynak/d_bugunku_sinirlar.geojson'


def ekle(kid, taraflar, f, t, sinif, hat, ref, dayanak, sinif_not, geo=NE_AD):
    """ref: taraflar[0] topraginda, hatta yakin bir nokta (sol_taraf hesabi icin)."""
    KAYIT.append({
        'id': kid, 'taraflar': taraflar, 'f': f, 't': t,
        'kategori': 'C' if sinif == 'C' else 'D', 'sinif': sinif, 'sinif_not': sinif_not,
        'sol_taraf': taraflar[0] if solda(hat, ref) else taraflar[1],
        'hat': hat,
        'uzunluk_km': round(sum(km(a, b) for a, b in zip(hat, hat[1:])), 1),
        'geometri_kaynagi': geo,
        'kesinlik_km': None,
        'kesinlik_not': 'ÖLÇÜLMEDİ: modern hat tarihî sınırın vekilidir (NE 10m, ~1:10M).',
        'dayanak': dayanak,
    })


def g23(kid):
    return D23[kid]['hat']


def geo23(kid):
    return NE_AD.split(' — ')[0] + ' — data/d_sinirlar_avrupa_*.js kaydı ' + kid + ' ile aynı geometri'


# --- İspanya / Portekiz ---
es_pt = ne('ESP-PRT')
g_ucu = min(range(len(es_pt)), key=lambda i: km(es_pt[i], [-7.317, 38.425]))
k_ucu = min(range(len(es_pt)), key=lambda i: km(es_pt[i], [-7.089, 38.833]))
assert g_ucu < k_ucu
ES_PT = [
    d('Santos-Sánchez, C. (2022), Finisterra LVII(120), s. 23-44', 'hakemli dergi; Alcañices 1297 hattı ve Olivenza',
      url='https://revistas.rcaap.pt/finisterra/article/view/25938/20034'),
    d('Cuadernos del CEMyR (Universidad de La Laguna), Portekiz-Kastilya sınır şehirleri sunuşu', 'akademik dergi',
      alinti='frontier remained virtually unchanged since 1297',
      url='https://www.ull.es/revistas/index.php/cemyr/article/download/00-A/5138'),
]
ES_PT_NOT = ('C: 1297 Alcañices hattı "neredeyse değişmedi"; ince kesimler (Couto Misto, 1864/1926 düzeltmeleri) '
             'ayrıştırılmadı. 1580-1640 kişisel birlikte idari sınır. Olivenza kesimi (Táliga-Caia arası) ayrı: '
             '1801 öncesi sınır bugünkü hattan doğudaydı ve çizilmedi. t=1815 bu dosyanın kapsam ucudur.')
for ek, parca in (('guney', es_pt[:g_ucu + 1]), ('kuzey', es_pt[k_ucu:])):
    ekle('d1668-es-pt-' + ek, ['portekiz', 'ispanya'], '1600-01-01', '1815-12-31', 'C', parca,
         [parca[len(parca) // 2][0] - 0.15, parca[len(parca) // 2][1]], ES_PT, ES_PT_NOT)
ekle('d1801-es-pt-olivenza', ['portekiz', 'ispanya'], '1801-06-06', '1815-12-31', 'D', es_pt[g_ucu:k_ucu + 1],
     [-7.45, 38.65],
     ES_PT + [d('Badajoz Barışı', 'Olivenza ve Guadiana sol yakası İspanya\'ya', tur='antlasma', tarih='1801-06-06')],
     'D: fiilî İspanyol sınırı; Portekiz 1814-1815 sonrası devri tanımıyor (ihtilaflı).')

# --- Fransa / İspanya (Pireneler) ---
FR_ES = [
    d('Capdevila i Subirana, J., Historia del deslinde de la frontera hispano-francesa: del tratado de los Pirineos (1659) a los tratados de Bayona (1856-1868)',
      'IGN/CNIG (İspanya) monografisi', url='https://www.ign.es/resources/acercaDe/libDigPub/FronterasPirineosbaja.pdf'),
    d('Gran Enciclopèdia Catalana, "tractat dels Pirineus"', 'akademik ansiklopedi; 1660 Ceret ve Llívia',
      url='https://www.enciclopedia.cat/gran-enciclopedia-catalana/tractat-dels-pirineus'),
    d('Pireneler Antlaşması', 'Roussillon ve Cerdanya\'nın yarısı Fransa\'ya', tur='antlasma', tarih='1659-11-07'),
]
FR_ES_NOT = ('C: 1659 antlaşması hattı yerde işaretlemedi; kesin tahdit Bayonne antlaşmaları 1856-1868. '
             'Modern hat vekildir. Savaş işgalleri ve 1812-1813 Katalonya ilhakı gösterilmez; t=1815 kapsam ucu.')
for son, kid, f0, ref in (('bati', 'd1923-fr-es-bati', '1659-11-07', [0.0, 43.0]),
                          ('dogu', 'd1923-fr-es-dogu', '1659-11-07', [2.4, 42.7]),
                          ('llivia', 'd1923-fr-es-llivia', '1660-11-12', [1.6, 42.7])):
    for fr, f, t in (('fransa', f0, '1792-09-22'), ('fransa-cumhuriyet', '1792-09-22', '1815-12-31')):
        # llivia kapalı halkadır: ref halkanın dışında (Fransa toprağı)
        ekle('d1659-fr-es-%s-%s' % (son, f[:4]), [fr, 'ispanya'], f, t, 'C', g23(kid),
             [1.90, 42.50] if son == 'llivia' else ref, FR_ES, FR_ES_NOT, geo23(kid))

# --- Fransa / Savoya-Sardinya (Utrecht su bölümü, Dauphiné-Piemonte) ---
h = [p for p in g23('d1923-fr-it-5') if p[1] >= 44.42]
UT = [
    d('CNIG (Fransa), Mont Blanc sınır incelemesi (2020-11-11)', 'resmî inceleme; 1713 su bölümü, 1718 taşları',
      tur='resmi', alinti='ligne de partage des eaux qui serait équivalente à la ligne de crête',
      url='https://cnig.gouv.fr/IMG/documents_wordpress/frontiere/20201111montblanc.pdf'),
    d('Larousse, "traités d\'Utrecht (1713-1715)"', 'ansiklopedi; Barcelonnette ↔ Alpler doğusundaki Dauphiné',
      url='https://www.larousse.fr/encyclopedie/divers/trait%C3%A9s_d_Utrecht/147968'),
    d('Utrecht Fransa-Savoya Barışı', 'madde metni OKUNMADI', tur='antlasma', tarih='1713-04-11'),
]
UT_NOT = ('C: yalnız Montgenèvre güneyi - Larche geçidi (44.42°K) kesimi; su bölümü ilkesi 1713, modern (1947 '
          'değişiklikleri dışındaki) hat vekildir. Montgenèvre/Thabor ve Ubaye-Nice kesimleri yazılmadı.')
for ek, taraf, f, t in (('a', ['savoya', 'fransa'], '1713-04-11', '1720-08-02'),
                        ('b', ['sardinya-piyemonte', 'fransa'], '1720-08-02', '1792-09-22'),
                        ('c', ['sardinya-piyemonte', 'fransa-cumhuriyet'], '1792-09-22', '1802-09-11')):
    ekle('d1713-fr-sav-ubaye-' + ek, taraf, f, t, 'C', h, [7.1, 44.65], UT, UT_NOT, geo23('d1923-fr-it-5'))

# --- Norveç (Danimarka-Norveç) / İsveç ---
NO_SE = [
    d('Store norske leksikon, "grensetraktaten av 1751"', 'Kornsjø → Golmmešoaivi işaretleme 1752-1766',
      url='https://snl.no/grensetraktaten_av_1751'),
    d('Lantmäteriet (İsveç), The Swedish-Norwegian border', 'resmî harita kurumu; 1751 sonrası 293 sınır taşı',
      tur='resmi', url='https://lantmateriet.se/en/about-lantmateriet/our-collaboration-with-others/swedens-national-borders/the-swedish-norwegian-border'),
    d('Strömstad Sınır Antlaşması', 'Norveç-İsveç sınırı', tur='antlasma', tarih='1751-10-02'),
]
NO_SE_NOT = ('E: 1751 hattı bugünkü sınırın temelidir. En güney uç (Iddefjord-Kornsjø) 1751 öncesi (1658-1661) '
             'belirlenmiştir, f tarihi ona 1751 verir. Treriksrøset doğusu (Finnmark) yazılmadı. t=1815 kapsam ucu.')
for no, f, t in (('danimarka', '1751-10-02', '1814-11-04'), ('norvec-isvec-birligi', '1814-11-04', '1815-12-31')):
    ekle('d1751-no-se-' + f[:4], [no, 'isvec'], f, t, 'E', g23('d1923-no-se'), [11.0, 62.0], NO_SE, NO_SE_NOT,
         geo23('d1923-no-se'))

# --- San Marino / Papalık ---
ekle('d1463-sm-papalik', ['san-marino', 'papalik'], '1463-01-01', '1797-02-19', 'D', ne('ITA-SMR'), [12.45, 43.94], [
    d('Encyclopedia.com (Countries of the World and Their Leaders), "San Marino"', 'başvuru eseri',
      alinti='Since then, the size of San Marino has remained unchanged.',
      url='https://www.encyclopedia.com/international/culture-magazines/san-marino'),
    d('Treccani, "San Marino"', '1460-1463 Fiorentino, Montegiardino, Serravalle, Faetano kazanımı',
      url='https://www.treccani.it/enciclopedia/san-marino/'),
], 'D: 1463 kazanımlarından beri yüzölçümü değişmedi; yıl hassasiyeti (Faetano için 1463/1464). '
   't: Tolentino (Romagna Papalıktan çıktı).')

# --- Lihtenştayn / İsviçre (Ren) ---
ekle('d1719-li-ch', ['liechtenstein', 'isvicre'], '1719-01-23', '1815-12-31', 'D', ne('CHE-LIE'), [9.56, 47.14], [
    d('Historisches Lexikon der Schweiz, "Liechtenstein"', '1500\'den beri Ren sınırı',
      alinti='bis zum Rhein, der ab 1500 die Grenze zu den Herrschaften',
      url='https://hls-dhs-dss.ch/de/articles/006528/'),
    d('Historisches Lexikon der Schweiz, "Rhein"', 'Alpenrhein sınırı', url='https://hls-dhs-dss.ch/de/articles/008768/'),
], 'D: Ren yatağı 19-20. yy düzeltmeleriyle ve güneyde kara kesiminde küçük farklar olabilir; iki dayanak aynı '
   'ansiklopedinin iki maddesidir. t=1815 kapsam ucu.')

# --- Avusturya (Vorarlberg) / İsviçre (Alpen Ren'i) ---
ekle('d1600-at-ch-ren', ['habsburg', 'isvicre'], '1600-01-01', '1805-12-26', 'C', g23('d1923-ch-at-1'), [9.75, 47.35], [
    d('Historisches Lexikon der Schweiz, "Rheintal" (L. Hollenstein)', 'Ren zamanla Habsburg sınırı oldu',
      alinti='der Rhein wurde allmählich Landesgrenze zu habsburgisch Österreich',
      url='https://hls-dhs-dss.ch/de/articles/007648/'),
    d('Historisches Lexikon der Schweiz, "Rhein"', '16. yy\'dan itibaren aşama aşama sınır',
      alinti='Erst ab dem 16. Jahrhundert wurde dieser Flussabschnitt schrittweise zur Grenze.',
      url='https://hls-dhs-dss.ch/de/articles/008768/'),
], 'C: aşamalı oluşum; yatak sonradan düzeltildi (Alter Rhein). f=1600 kapsam ucu; t: Pressburg, Vorarlberg '
   'Bavyera\'ya.', geo23('d1923-ch-at-1'))

# --- Aşağı Avusturya / Macaristan (Morava) ---
ekle('d1600-at-hu-morava', ['habsburg', 'macaristan-habsburg'], '1600-01-01', '1815-12-31', 'C',
     g23('d1923-at-cs-morava'), [16.75, 48.35], [
    d('Kovacic, H., Die Entstehung der östlichen Reichsgrenze entlang der March und Leitha in der Salierzeit',
      'doktora tezi, Universität Wien', tur='tez', url='https://utheses-gateway.univie.ac.at/apiFulltext/document/get/file/53455'),
    d('AEIOU Österreich-Lexikon (Austria-Forum), "March"', 'ansiklopedi',
      alinti='Bis 1918 war die March Grenze zur ungarischen Reichshälfte.', url='https://austria-forum.org/af/AEIOU/March'),
], 'C: yalnız March (Morava) kesimi; nehir yatağı 19-20. yy düzeltmelerinden önce farklıydı. Leitha ve güney '
   'kesimleri yazılmadı. f/t kapsam ucu (sınır Salier devrinden 1918\'e).', geo23('d1923-at-cs-morava'))

# --- Lüksemburg / Prusya ---
ekle('d1815-lu-de', ['luksemburg-hollanda-birligi', 'prusya'], '1815-06-09', '1815-12-31', 'E', g23('d1923-lu-de'),
     [6.1, 49.8], [
    d('Viyana Kongresi Son Senedi md. 25 ve 68', 'Moselle - Sûre - Our hattı', tur='antlasma', tarih='1815-06-09',
      alinti='der Mosel bis zur Mündung der Sure, dem Lauf der Sure',
      url='http://www.staatsvertraege.de/Frieden1814-15/wka1815.htm'),
    d('Deutscher Bundestag Drucksache 11/1345', 'resmî belge: Mosel, Sûre ve (bir kesim hariç) Our sınırı', tur='resmi',
      url='https://dserver.bundestag.de/btd/11/013/1101345.pdf'),
], 'E: nehir sınırı (ortak egemenlik). Our\'un bir kesimindeki sapma modern hatta zaten vardır; kuzey uçta 1919 '
   'sonrası Sankt Vith komşuluğu kayda dahil değil. t=1815 kapsam ucu.', geo23('d1923-lu-de'))

bas = """// -*- coding: utf-8 -*-
// data/d_sinirlar_erken_bati.js - Bati-Orta Avrupa sinir hatlari, 1600-1815
// Uretici: arac/hat_erken_bati.py - ELLE DUZENLEME, yeniden uret. Sema: denetim/SEMA-D-0916.md
// index.html'e BAGLI DEGIL. Geometri: Natural Earth 10m (kamu mali); tarif/atlanan: denetim/SINIR-ERKEN-bati-1216.tsv
window.D_SINIRLAR_ERKEN_BATI = [
"""
govde = ',\n'.join(json.dumps(r, ensure_ascii=False, separators=(',', ':')) for r in KAYIT)
with open(os.path.join(KOK, 'data/d_sinirlar_erken_bati.js'), 'w', encoding='utf-8', newline='\n') as f:
    f.write(bas + govde + '\n];\n')
assert len({r['id'] for r in KAYIT}) == len(KAYIT)
for r in KAYIT:
    print(r['id'], r['uzunluk_km'], len(r['hat']), r['sol_taraf'])
