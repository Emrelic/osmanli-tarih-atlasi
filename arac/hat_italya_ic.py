# -*- coding: utf-8 -*-
"""data/d_sinirlar_italya_ic.js uretici: Italya devletlerinin kendi aralarindaki sinirlar, 1500-1870.

Geometri: geoBoundaries gbOpen ITA ADM3 (il) ve ADM4 (comune), kaynak ISTAT, CC BY 3.0.
Tarihi devlet = bugunku il/comune kumesi (VEKIL, sinif D). Ham dosyalar repoda DURMAZ:
  https://www.geoboundaries.org/api/current/gbOpen/ITA/ADM3/  -> <klasor>/adm3.geojson
  https://www.geoboundaries.org/api/current/gbOpen/ITA/ADM4/  -> <klasor>/adm4.geojson
Ticino ve Po: veri-kaynak/ne_10m_rivers.geojson (Natural Earth, kamu mali).
Kosum: py arac/hat_italya_ic.py <ham-dosya-klasoru>
"""
import json
import os
import sys

from shapely.geometry import Point, shape
from shapely.ops import linemerge, unary_union
from shapely.strtree import STRtree

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from hat_avrupa import KOK, nehir, uzunluk, yan  # noqa: E402

GEO = sys.argv[1]


def _yukle(ad):
    with open(os.path.join(GEO, ad), encoding="utf-8") as fh:
        return json.load(fh)["features"]


ILLER = [(f["properties"]["shapeName"], shape(f["geometry"])) for f in _yukle("adm3.geojson")]
_agac = STRtree([g for _, g in ILLER])
KOMUN = {}  # (il, comune) -> geometri
for f in _yukle("adm4.geojson"):
    g = shape(f["geometry"]).buffer(0)
    p = g.representative_point()
    i = _agac.query(p, predicate="intersects")
    i = i[0] if len(i) else _agac.nearest(p)
    KOMUN[(ILLER[i][0], f["properties"]["shapeName"])] = g

_eksik = []


def il(*adlar):
    s = {k for k in KOMUN if k[0] in adlar}
    bos = [a for a in adlar if not any(k[0] == a for k in KOMUN)]
    assert not bos, bos
    return s


def ko(ilad, *adlar):
    """Adlari verilen comuneler; bulunamayan ad listeye yazilir (kosum sonunda basilir)."""
    s = set()
    for a in adlar:
        if (ilad, a) in KOMUN:
            s.add((ilad, a))
        else:
            _eksik.append((ilad, a))
    return s


# ---- eski devlet kumeleri (1861-1863 circondario listeleri) ----
NAP_LT = ko("Latina", "Gaeta", "Formia", "Itri", "Fondi", "Monte San Biagio", "Lenola", "Sperlonga", "Campodimele",
            "Minturno", "Spigno Saturnia", "Santi Cosma e Damiano", "Castelforte", "Ponza", "Ventotene")
NAP_FR = ko("Frosinone", "Alvito", "San Donato Val di Comino", "Settefrati", "Vicalvi", "Arce", "Fontana Liri",
            "Rocca d'Arce", "Arpino", "Casalvieri", "Fontechiari", "Santopadre", "Atina", "Belmonte Castello",
            "Casalattico", "Picinisco", "Villa Latina", "Cervaro", "San Biagio Saracinisco",
            "Sant'Ambrogio sul Garigliano", "San Vittore del Lazio", "Vallerotonda", "Viticuso", "Acquafondata",
            "Aquino", "Colle San Magno", "Castrocielo", "Roccasecca", "Cassino", "Piedimonte San Germano",
            "Pignataro Interamna", "Sant'Elia Fiumerapido", "Terelle", "Villa Santa Lucia", "Broccostella",
            "Campoli Appennino", "Castelliri", "Isola del Liri", "Pescosolido", "Sora", "Pastena", "Pico",
            "San Giovanni Incarico", "Ausonia", "Castelnuovo Parano", "Coreno Ausonio", "Esperia",
            "San Giorgio a Liri", "Sant'Andrea del Garigliano", "Sant'Apollinare", "Vallemaio",
            "Gallinaro", "Posta Fibreno", "Colfelice")
NAP_RI = ko("Rieti", "Cittaducale", "Cantalice", "Amatrice", "Accumoli", "Antrodoco", "Borgo Velino",
            "Castel Sant'Angelo", "Micigliano", "Borbona", "Cittareale", "Posta", "Borgorose", "Pescorocchiano",
            "Fiamignano", "Petrella Salto", "Leonessa")
PONTECORVO = ko("Frosinone", "Pontecorvo")
BENEVENTO = ko("Benevento", "Benevento", "Sant'Angelo a Cupolo", "San Leucio del Sannio")
NAPOLI = (il("L'Aquila", "Teramo", "Pescara", "Chieti", "Isernia", "Campobasso", "Caserta", "Benevento",
             "Avellino", "Napoli") - BENEVENTO) | NAP_LT | NAP_FR | NAP_RI

ROMTOSC = ko("Forli'-Cesena", "Bagno di Romagna", "Verghereto", "Galeata", "Santa Sofia", "Modigliana", "Tredozio",
             "Portico e San Benedetto", "Premilcuore", "Rocca San Casciano", "Dovadola",
             "Castrocaro Terme e Terra del Sole")
VALMARECCHIA = ko("Rimini", "Casteldelci", "Maiolo", "Novafeltria", "Pennabilli", "San Leo",
                  "Sant'Agata Feltria", "Talamello")
CASTELFRANCO = ko("Modena", "Castelfranco Emilia")
ROM_ESTE = ko("Ravenna", "Lugo", "Bagnacavallo", "Cotignola", "Fusignano", "Conselice", "Massa Lombarda",
              "Sant'Agata sul Santerno", "Alfonsine")
MONTEPULCIANO = ko("Siena", "Montepulciano")

LU_TOSC = ko("Lucca", "Pietrasanta", "Seravezza", "Stazzema", "Forte dei Marmi", "Barga", "Montecarlo", "Altopascio")
LU_MOD = ko("Lucca", "Castelnuovo di Garfagnana", "Camporgiano", "Careggine", "Fosciandora", "Molazzana",
            "Piazza al Serchio", "Pieve Fosciana", "San Romano in Garfagnana", "Sillano Giuncugnano", "Vagli Sotto",
            "Villa Collemandina", "Fabbriche di Vergemoli")
LUCCA = il("Lucca") - LU_TOSC - LU_MOD

GUASTALLA = ko("Reggio nell'Emilia", "Guastalla", "Luzzara", "Reggiolo")
BOBBIO = ko("Piacenza", "Bobbio", "Cerignale", "Coli", "Corte Brugnatella", "Ottone", "Zerba")
VSMARTINO = ko("Lecco", "Calolziocorte", "Vercurago", "Erve", "Monte Marenzo", "Carenno")
AMPEZZO = ko("Belluno", "Cortina d'Ampezzo", "Colle Santa Lucia", "Livinallongo del Col di Lana")

_U = {}


def birlesim(s):
    k = frozenset(s)
    if k not in _U:
        _U[k] = unary_union([KOMUN[x] for x in k]).buffer(0.0003).buffer(-0.0003)
    return _U[k]


def cizgiler(g):
    if g.is_empty:
        return []
    if g.geom_type in ("LineString", "LinearRing"):
        return [g]
    out = []
    for x in getattr(g, "geoms", []):
        out += cizgiler(x)
    return out


def ortak(a, b, asgari=4):
    """A kumesinin B'ye degen kenari -> [(hat, a_solda_mi)] parcalari (asgari km uzerindekiler)."""
    ua, ub = birlesim(a), birlesim(b)
    par = cizgiler(ua.boundary.intersection(ub.buffer(0.0008)))
    if len(par) > 1:
        par = cizgiler(linemerge(par))
    out = []
    for p in sorted(par, key=lambda x: -x.length):
        p = p.simplify(0.0015)
        h = [[round(x, 4), round(y, 4)] for x, y in p.coords]
        if uzunluk(h) < asgari:
            continue
        oy = 0
        for k in range(1, 16):
            d = p.length * k / 16
            m, n = p.interpolate(d), p.interpolate(min(d + 1e-4, p.length))
            dx, dy = n.x - m.x, n.y - m.y
            L = (dx * dx + dy * dy) ** 0.5
            if not L:
                continue
            sol = Point(m.x - dy / L * 0.003, m.y + dx / L * 0.003)
            sag = Point(m.x + dy / L * 0.003, m.y - dx / L * 0.003)
            oy += int(ua.contains(sol)) - int(ua.contains(sag))
        assert oy, ("yon olculemedi", h[0], h[-1])
        out.append((h, oy > 0))
    return out


R = "https://it.wikipedia.org/wiki/"
T = "https://www.treccani.it/enciclopedia/"
KAYNAK = {
    "viy": ("Viyana Kongresi Nihai Senedi md. 95, 98-103 (MJP, Perpignan Ü.)", "https://mjp.univ-perp.fr/traites/1815vienne2.htm",
            "md. 95, 98-103",
            "Modena, Parma-Piacenza-Guastalla, Toskana, Lucca yeniden kurulur; Benevento ve Pontecorvo Papalık'a; Sardinya sınırı 1.1.1792'deki gibi"),
    "lazio": ("Treccani, 'Lazio'", T + "lazio/", "idari tarih",
              "Frosinone delegasyonu vb. Lazio'yu oluşturdu; güneyi sonradan Caserta ili komüneleriyle genişledi"),
    "pc": ("Treccani, 'Pontecorvo'", T + "pontecorvo/", "madde",
           "1463'te papalık; 1769 ve 1800-1814 işgalleri; 7.12.1860 ayaklanmasıyla İtalya"),
    "bn": ("Treccani, 'Benevento'", T + "benevento/", "madde", "1051'de Kilise'ye; 1806 Talleyrand prensliği; Viyana ile iade"),
    "sora": ("it.wikipedia 'Circondario di Sora' (yardımcı comune listesi, 1863)", R + "Circondario_di_Sora", "mandamenti",
             "Eski Terra di Lavoro comune listesi"),
    "gaeta": ("it.wikipedia 'Circondario di Gaeta' (yardımcı comune listesi, 1863)", R + "Circondario_di_Gaeta", "mandamenti",
              "Eski Terra di Lavoro comune listesi"),
    "cdu": ("it.wikipedia 'Circondario di Cittaducale' (yardımcı comune listesi)", R + "Circondario_di_Cittaducale",
            "mandamenti", "Eski Abruzzo Ulteriore II comune listesi"),
    "bndel": ("it.wikipedia 'Delegazione apostolica di Benevento' (yardımcı)", R + "Delegazione_apostolica_di_Benevento",
              "madde", "Delegasyonun comuneleri"),
    "rsc": ("it.wikipedia 'Circondario di Rocca San Casciano' (yardımcı comune listesi)",
            R + "Circondario_di_Rocca_San_Casciano", "mandamenti", "Romagna Toscana comuneleri"),
    "romagna": ("Treccani, 'Romagna'", T + "romagna/", "madde", "Toskana Romagnası 1859'a dek büyük dükalığın"),
    "sp": ("Treccani (Dizionario di Storia), 'Stato Pontificio'", T + "stato-pontificio/", "köken",
           "1278'de Romagna Papalık mülkü tanındı"),
    "bagna": ("Treccani, 'Bagnacavallo'", T + "bagnacavallo/", "madde", "1380 Este; 1598 kesin olarak Papalık"),
    "poles": ("Treccani, 'Polesine'", T + "polesine/", "madde", "Bagnolo barışıyla Estensi'den Venedik'e, Cumhuriyet'in sonuna dek"),
    "garf": ("A. Mori, U. Formentini, Enciclopedia Italiana (1932), 'Garfagnana'",
             T + "garfagnana_%28Enciclopedia-Italiana%29/", "madde", "Castelnuovo circondario Este Garfagnanası; Barga grandükalık"),
    "guas": ("Treccani, 'Guastalla'", T + "guastalla/", "madde", "1748 Parma'ya; 8.1.1848 Modena'ya, 1859'a dek"),
    "pontr": ("Treccani, 'Pontremoli'", T + "pontremoli/", "madde", "1650'de Toskana'ya katıldı"),
    "vogh": ("Treccani, 'Voghera'", T + "voghera/", "madde", "1743 Worms ile Sardinya'ya, Aachen'de teyit"),
    "vige": ("Treccani, 'Vigevano'", T + "vigevano/", "madde", "1748 Aachen ile Sardinya'ya"),
    "ticino": ("Treccani, 'Ticino'", T + "ticino/", "madde", "Ticino uzun bir kesimde Piemonte-Lombardiya sınırı"),
    "bobbio": ("Enciclopedia Italiana, 'Bobbio'", T + "bobbio_%28Enciclopedia-Italiana%29/", "madde",
               "1748'de Oltrepò ile Sardinya'ya; 1923'te Piacenza iline"),
    "berg": ("Treccani, 'Bergamo'", T + "bergamo/", "madde", "1427'den 1797'ye Venedik"),
    "rover": ("Treccani, 'Rovereto'", T + "rovereto/", "madde", "1416 Venedik; 1507'de Avusturya'ya"),
}
KOY = "geoBoundaries gbOpen ITA ADM3/ADM4 (kaynak ISTAT, CC BY 3.0), sadeleştirilmiş ~150 m"
NEQ = "Natural Earth 10m rivers (kamu malı) - veri-kaynak/ne_10m_rivers.geojson"

KAYITLAR = []
_say = {}


def ekle(kok, hatlar, kaynaklar, not_, donemler, geo=KOY):
    """hatlar: [(hat, ilk_taraf_solda_mi)]; donemler: (ilk taraf, ikinci taraf, f, t)."""
    assert hatlar, kok
    for h, sol in hatlar:
        for a, b, f, t in donemler:
            kid = "it-%s-%s" % (kok, f[:4])
            _say[kid] = _say.get(kid, 0) + 1
            KAYITLAR.append({
                "id": "%s-%d" % (kid, _say[kid]), "taraflar": [a, b], "f": f, "t": t, "kategori": "D", "sinif": "D",
                "sinif_not": "D: " + not_, "sol_taraf": a if sol else b,
                "hat": h, "uzunluk_km": round(uzunluk(h), 1), "geometri_kaynagi": geo, "kesinlik_km": None,
                "kesinlik_not": "ÖLÇÜLMEDİ, BEYANLI YAKLAŞIKLIK: bugünkü il/comune sınırı (ya da nehir yatağı) tarihî sınırın vekilidir. " + not_,
                "dayanak": [dict(zip(("ad", "url", "yer", "not"), KAYNAK[k])) for k in kaynaklar],
            })


# ---------------- 1) NAPOLI - PAPALIK ----------------
PAP_LAZ = (il("Roma", "Viterbo", "Latina", "Frosinone") - NAP_LT - NAP_FR - PONTECORVO)
PAP_UMB = il("Perugia", "Terni") | (il("Rieti") - NAP_RI)
PAP_MAR = il("Ascoli Piceno")
NK = ["viy", "lazio", "sora", "gaeta", "cdu"]
ekle("nap-lazio", ortak(NAPOLI, PAP_LAZ), NK,
     "Eski Terra di Lavoro comuneleri Napoli'de sayıldı; 1840-1852 sınır düzeltmeleri ayrıca işlenmedi.",
     [("napoli", "papalik", "1500-01-01", "1798-02-15"),
      ("napoli", "roma-cumhuriyeti-1798", "1798-02-15", "1799-09-30"),
      ("napoli", "papalik", "1799-09-30", "1809-05-17"),
      ("napoli", "fransa-cumhuriyet", "1809-05-17", "1814-05-24"),
      ("napoli", "papalik", "1814-05-24", "1849-02-09"),
      ("napoli", "roma-cumhuriyeti-1849", "1849-02-09", "1849-07-03"),
      ("napoli", "papalik", "1849-07-03", "1861-02-13")])
ekle("nap-umbria", ortak(NAPOLI, PAP_UMB), NK, "Cittaducale circondario Napoli'de sayıldı (Lugnano kesimi ayrılamadı).",
     [("napoli", "papalik", "1500-01-01", "1809-05-17"),
      ("napoli", "fransa-cumhuriyet", "1809-05-17", "1814-05-24"),
      ("napoli", "papalik", "1814-05-24", "1860-09-14")])
ekle("nap-marche", ortak(NAPOLI, PAP_MAR), ["viy", "lazio"], "Tronto kesimi il sınırıyla; Ancarano düzeltmesi işlenmedi.",
     [("napoli", "papalik", "1500-01-01", "1808-04-02"),
      ("napoli", "italya-napolyon", "1808-04-02", "1814-04-16"),
      ("napoli", "papalik", "1814-04-16", "1860-09-29")])
ekle("benevento", ortak(BENEVENTO, NAPOLI, 2), ["bn", "viy", "bndel"],
     "Enklav: Benevento, Sant'Angelo a Cupolo, San Leucio comuneleri.",
     [("papalik", "napoli", "1500-01-01", "1806-01-01"), ("papalik", "napoli", "1815-06-09", "1861-02-13")])
ekle("pontecorvo", ortak(PONTECORVO, NAPOLI, 2), ["pc", "viy"],
     "Enklav: bugünkü Pontecorvo comune; 1769-1815 (işgaller) yazılmadı.",
     [("papalik", "napoli", "1500-01-01", "1769-01-01"), ("papalik", "napoli", "1815-06-09", "1860-12-07")])
# 1861-1870: Italya Kralligi - Lazio'da kalan Papalik
ITA = NAPOLI | BENEVENTO | PONTECORVO | il("Rieti", "Terni", "Perugia", "Grosseto", "Siena")
ekle("ita-pap", ortak(ITA, PAP_LAZ, 10),["lazio", "pc"], "1860 sonrası Papalık'ta kalan Lazio; il/comune vekili.",
     [("italya", "papalik", "1861-03-17", "1870-09-20")])

# ---------------- 2) TOSKANA - PAPALIK ----------------
T_GUN = il("Grosseto", "Siena") - MONTEPULCIANO
T_AR = il("Arezzo") | MONTEPULCIANO
T_ROM = il("Arezzo", "Firenze", "Prato", "Pistoia") | ROMTOSC
P_URB = il("Pesaro e Urbino") | VALMARECCHIA
P_ROM = il("Ravenna", "Forli'-Cesena", "Rimini") - ROMTOSC - VALMARECCHIA
TP = ["viy", "sp"]
ekle("tos-lazio", ortak(T_GUN, il("Viterbo")), TP, "Grosseto/Siena - Viterbo il sınırı; Castro ve Pitigliano beylikleri ayrılmadı.",
     [("siena", "papalik", "1500-01-01", "1555-04-17"), ("toskana", "papalik", "1557-07-03", "1798-02-15"),
      ("toskana", "roma-cumhuriyeti-1798", "1798-02-15", "1799-09-30"),
      ("toskana", "papalik", "1799-09-30", "1807-12-10"), ("toskana", "papalik", "1814-09-01", "1860-03-22")])
ekle("tos-umbria-g", ortak(T_GUN, il("Perugia", "Terni")), TP, "Siena - Umbria il sınırı.",
     [("siena", "perugia-komunu", "1500-01-01", "1540-01-01"), ("siena", "papalik", "1540-01-01", "1555-04-17"),
      ("toskana", "papalik", "1557-07-03", "1807-12-10"), ("toskana", "papalik", "1814-09-01", "1860-03-22")])
ekle("tos-umbria-k", ortak(T_AR, il("Perugia")), TP, "Arezzo - Perugia il sınırı; küçük imparatorluk dirlikleri ayrılmadı.",
     [("floransa", "perugia-komunu", "1500-01-01", "1532-05-01"), ("toskana", "perugia-komunu", "1532-05-01", "1540-01-01"),
      ("toskana", "papalik", "1540-01-01", "1807-12-10"), ("toskana", "papalik", "1814-09-01", "1860-03-22")])
ekle("tos-urbino", ortak(il("Arezzo"), P_URB), TP, "Arezzo - Pesaro/Urbino (Alta Valmarecchia dahil) sınırı.",
     [("floransa", "urbino-dukaligi", "1500-01-01", "1532-05-01"),
      ("toskana", "urbino-dukaligi", "1532-05-01", "1631-04-28"),
      ("toskana", "papalik", "1631-04-28", "1807-12-10"), ("toskana", "papalik", "1814-09-01", "1860-03-22")])
TR = ["sp", "romagna", "rsc", "viy"]
ekle("tos-bologna", ortak(T_ROM, il("Bologna")), TR, "Toskana - Bologna il sınırı.",
     [("floransa", "bologna-komunu", "1500-01-01", "1506-11-11"), ("floransa", "papalik", "1506-11-11", "1532-05-01"),
      ("toskana", "papalik", "1532-05-01", "1796-06-23"), ("toskana", "papalik", "1815-06-09", "1860-03-18")])
ekle("tos-romagna", ortak(T_ROM, P_ROM), TR,
     "Romagna Toscana comuneleri (bugün Forlì-Cesena ilinde) Toskana'da sayıldı.",
     [("floransa", "papalik", "1500-01-01", "1532-05-01"), ("toskana", "papalik", "1532-05-01", "1797-02-19"),
      ("toskana", "papalik", "1815-06-09", "1860-03-18")])

# ---------------- 3) PAPALIK - ESTE/MODENA/VENEDIK ----------------
ESTE = (il("Ferrara", "Modena", "Reggio nell'Emilia") - CASTELFRANCO) | ROM_ESTE
ekle("este-bologna", ortak(ESTE, il("Bologna") | CASTELFRANCO), ["bagna", "viy"],
     "Este toprağı: Ferrara, Modena, Reggio illeri (Castelfranco hariç).",
     [("ferrara", "bologna-komunu", "1500-01-01", "1506-11-11"), ("ferrara", "papalik", "1506-11-11", "1598-01-29")])
ekle("este-romagna", ortak(ESTE, il("Ravenna", "Forli'-Cesena") - ROM_ESTE - ROMTOSC), ["bagna", "viy"],
     "Romagna Estense: Lugo-Bagnacavallo çevresi comuneleri.",
     [("ferrara", "papalik", "1500-01-01", "1598-01-29")])
MOD_DAG = il("Modena", "Reggio nell'Emilia") - CASTELFRANCO
ekle("mod-pap", ortak(MOD_DAG, il("Bologna", "Ferrara") | CASTELFRANCO), ["viy"],
     "Modena/Reggio - Bologna/Ferrara il sınırı; Castelfranco Papalık'ta sayıldı.",
     [("modena", "papalik", "1598-01-29", "1796-06-23"), ("modena", "papalik", "1815-06-09", "1859-06-11")])
ekle("ven-ferrara", ortak(il("Rovigo"), il("Ferrara")), ["poles", "viy"], "Po boyunca Rovigo - Ferrara il sınırı.",
     [("venedik", "ferrara", "1500-01-01", "1598-01-29"), ("venedik", "papalik", "1598-01-29", "1796-06-23")])

# ---------------- 4) TOSKANA - MODENA - LUCCA - PARMA ----------------
M_GAR = MOD_DAG | LU_MOD
T_BATI = il("Pistoia", "Prato", "Firenze", "Pisa") | LU_TOSC
ekle("tos-mod", ortak(T_BATI, M_GAR), ["viy", "garf"],
     "Apenin sırtı ve Este Garfagnanası - Toskana (Barga dahil); Lunigiana yazılmadı.",
     [("floransa", "ferrara", "1500-01-01", "1532-05-01"), ("toskana", "ferrara", "1532-05-01", "1598-01-29"),
      ("toskana", "modena", "1598-01-29", "1796-12-27"), ("toskana", "modena", "1814-09-01", "1847-10-04")])
ekle("tos-mod-ap", ortak(il("Pistoia"), MOD_DAG), ["viy"],
     "1847 sonrası yalnız Pistoia - Modena Apenin kesimi (Garfagnana takası kaynaktan okunmadı).",
     [("toskana", "modena", "1847-10-04", "1859-06-11")])
TOS_LU = il("Pisa", "Pistoia", "Firenze") | LU_TOSC
ekle("tos-lucca", ortak(LUCCA, TOS_LU, 3), ["viy", "garf"],
     "Lucca ili eksi Toskana (Versilia, Barga, Montecarlo) ve Este comuneleri.",
     [("lucca-cumhuriyeti", "floransa", "1509-06-08", "1532-05-01"),
      ("lucca-cumhuriyeti", "toskana", "1532-05-01", "1799-01-01"),
      ("lucca-dukaligi", "toskana", "1815-06-09", "1847-10-04")])
ekle("mod-lucca", ortak(LUCCA, LU_MOD | MOD_DAG, 3), ["viy", "garf"],
     "Lucca - Este Garfagnanası; Castiglione, Gallicano, Minucciano Lucca'da (md. 102).",
     [("lucca-cumhuriyeti", "ferrara", "1500-01-01", "1598-01-29"),
      ("lucca-cumhuriyeti", "modena", "1598-01-29", "1796-12-27"),
      ("lucca-dukaligi", "modena", "1815-06-09", "1847-10-04")])
ekle("tos-parma", ortak(ko("Massa Carrara", "Pontremoli", "Zeri"), il("Parma")), ["pontr", "viy"],
     "Pontremoli - Parma Apenin kesimi.",
     [("toskana", "parma", "1650-01-01", "1802-10-09"), ("toskana", "parma", "1814-09-01", "1847-10-04")])

# ---------------- 5) MODENA - PARMA ----------------
REG = il("Reggio nell'Emilia") - GUASTALLA
ekle("mod-parma", ortak(REG, il("Parma")), ["viy", "guas"], "Enza boyunca Reggio - Parma il sınırı.",
     [("ferrara", "parma", "1545-08-16", "1598-01-29"), ("modena", "parma", "1598-01-29", "1748-01-01")])
ekle("mod-parma-g", ortak(REG, il("Parma") | GUASTALLA), ["viy", "guas"], "Enza ve Guastalla dükalığı (3 comune) Parma'da.",
     [("modena", "parma", "1748-01-01", "1796-12-27"), ("modena", "parma", "1814-07-14", "1848-01-08")])
ekle("mod-parma-48", ortak(il("Reggio nell'Emilia"), il("Parma")), ["viy", "guas"], "Guastalla Modena'da.",
     [("modena", "parma", "1848-01-08", "1859-06-11")])

# ---------------- 6) SARDINYA - PARMA / MILANO ----------------
ekle("sar-parma-18", ortak(il("Pavia", "Alessandria") | BOBBIO, il("Piacenza") - BOBBIO), ["bobbio", "vogh", "viy"],
     "Oltrepò ve Bobbio - Piacenza; Ceneviz kesimi yazılmadı.",
     [("sardinya-piyemonte", "parma", "1748-01-01", "1798-12-09")])
ekle("sar-parma", ortak(il("Genova", "La Spezia", "Alessandria", "Pavia") | BOBBIO, il("Piacenza", "Parma") - BOBBIO),
     ["viy", "bobbio", "vogh"], "Liguria, Oltrepò, Bobbio - Parma/Piacenza.",
     [("sardinya-piyemonte", "parma", "1815-06-09", "1859-06-11")])


def nh(h, ref):
    h = [[round(x, 4), round(y, 4)] for x, y in h]
    return [(h, yan(h, ref) == "sol")]


TIC = nehir(("Ticino",), [8.64, 45.72], [9.25, 45.14], 20)
PO = nehir(("Po",), [9.25, 45.14], [9.44, 45.11], 20)
ekle("sar-mil", nh(TIC + PO[1:], [8.7, 45.3]), ["viy", "ticino", "vige", "vogh"],
     "Ticino ve kısa Po kesimi; Maggiore gölü kıyısı yazılmadı.",
     [("sardinya-piyemonte", "avusturya", "1748-01-01", "1796-05-15"),
      ("sardinya-piyemonte", "avusturya", "1815-06-09", "1859-06-04")], NEQ)
ekle("parma-mil", ortak(il("Parma", "Piacenza"), il("Cremona", "Lodi")), ["viy", "vogh"], "Po boyunca il sınırı.",
     [("parma", "ispanya", "1545-08-16", "1714-03-07"), ("parma", "avusturya", "1714-03-07", "1796-05-15")])

# ---------------- 7) VENEDIK - MILANO / MANTOVA / IMPARATORLUK ----------------
MD = [("venedik", "milano-dukaligi", "1500-01-01", "1535-11-01"), ("venedik", "ispanya", "1535-11-01", "1714-03-07"),
      ("venedik", "avusturya", "1714-03-07", "1796-05-15")]
ekle("ven-mil-adda", ortak(il("Bergamo") | VSMARTINO, il("Milano", "Monza e della Brianza", "Lecco") - VSMARTINO),
     ["berg"], "Adda boyu (Val San Martino Venedik'te); Cremasco kesimi yazılmadı.", MD)
ekle("ven-mil-oglio", ortak(il("Brescia"), il("Cremona")), ["berg"], "Oglio boyunca Brescia - Cremona il sınırı.", MD)
ekle("ven-mantova", ortak(il("Brescia", "Verona"), il("Mantova")), ["berg", "viy"],
     "İl sınırı; Asola gibi Venedik comuneleri ayrılmadı.",
     [("venedik", "mantua", "1500-01-01", "1707-04-02"), ("venedik", "avusturya", "1707-04-02", "1796-05-15")])
ekle("ven-trento", ortak(il("Brescia", "Verona", "Vicenza", "Belluno") - AMPEZZO, il("Trento")), ["rover"],
     "Trentino - Veneto/Brescia il sınırı; Friuli-Gorizia kesimi yazılmadı.",
     [("venedik", "almanya", "1508-01-01", "1797-05-12")])


if __name__ == "__main__":
    ids = [k["id"] for k in KAYITLAR]
    assert len(ids) == len(set(ids))
    bas = [
        "// -*- coding: utf-8 -*-",
        "// data/d_sinirlar_italya_ic.js - İtalya devletleri arası sınırlar, 1500-1870 (post-it #216)",
        "// Üretici: arac/hat_italya_ic.py - ELLE DÜZENLEME, yeniden üret.",
        "// Geometri: geoBoundaries ITA ADM3/ADM4 (ISTAT, CC BY 3.0); Ticino/Po: Natural Earth (kamu malı).",
        "// Hepsi sınıf D: beyanlı yaklaşıklık. dayanak = 17.12.2026'da açılıp okunan sayfalar.",
        "window.D_SINIRLAR_ITALYA_IC = [",
    ]
    govde = ",\n".join(json.dumps(k, ensure_ascii=False, separators=(",", ":")) for k in KAYITLAR)
    with open(os.path.join(KOK, "data", "d_sinirlar_italya_ic.js"), "w", encoding="utf-8", newline="\n") as fh:
        fh.write("\n".join(bas) + "\n" + govde + "\n];\n")
    c = {}
    for k in KAYITLAR:
        ad = k["id"].rsplit("-", 2)[0]
        c.setdefault(ad, {})[(tuple(k["hat"][0]), tuple(k["hat"][-1]))] = k["uzunluk_km"]
    for ad, u in c.items():
        print(ad, "parca", len(u), "km", sorted(u.values(), reverse=True)[:8])
    print(len(KAYITLAR), "kayit; bulunamayan comune:", _eksik)
