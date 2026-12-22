# -*- coding: utf-8 -*-
# data/d_sinirlar_erken_amerika.js uretici. Depo kokunden: py denetim/SINIR-ERKEN-amerika-1216-uret.py
# Geometri yalniz: Natural Earth 10m (kamu mali) nehir/sinir parcalari + antlasma enlemi. Elle cizgi yok.
import json, math, re

RIV = json.load(open('veri-kaynak/ne_10m_rivers.geojson', encoding='utf-8'))['features']


def parts(k):
    g = RIV[k]['geometry']
    return g['coordinates'] if g['type'] == 'MultiLineString' else [g['coordinates']]


def rnd(h):
    out = []
    for x, y in h:
        p = [round(x, 4), round(y, 4)]
        if not out or out[-1] != p:
            out.append(p)
    return out


def km(h):
    s = 0
    for (a, b), (c, d) in zip(h, h[1:]):
        r = math.radians
        v = math.sin(r(d - b) / 2) ** 2 + math.cos(r(b)) * math.cos(r(d)) * math.sin(r(c - a) / 2) ** 2
        s += 12742 * math.asin(math.sqrt(v))
    return round(s, 1)


def dp(h, eps=0.008):
    if len(h) < 3:
        return h
    (x1, y1), (x2, y2) = h[0], h[-1]
    n = math.hypot(x2 - x1, y2 - y1)
    best, bi = -1, 0
    for i in range(1, len(h) - 1):
        x, y = h[i]
        d = abs((x2 - x1) * (y1 - y) - (x1 - x) * (y2 - y1)) / n if n else math.hypot(x - x1, y - y1)
        if d > best:
            best, bi = d, i
    return dp(h[:bi + 1], eps)[:-1] + dp(h[bi:], eps) if best > eps else [h[0], h[-1]]


def cross(line, axis, val):
    """line icinde axis(0=lon,1=lat)=val ilk kesisim: (indeks, nokta)"""
    for i, (a, b) in enumerate(zip(line, line[1:])):
        if (a[axis] - val) * (b[axis] - val) <= 0 and a[axis] != b[axis]:
            t = (val - a[axis]) / (b[axis] - a[axis])
            return i, [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]
    raise SystemExit('kesisim yok %s %s' % (axis, val))


# ---- ABD - Ingiliz Kuzey Amerika: mevcut g4 (NE admin-0) hattindan parcalar
t = open('data/d_sinirlar_amerika.js', encoding='utf-8').read()
m = re.search(r'\{"id": ?"g4-bna-us-dogu".*', t).group(0)
G = json.JSONDecoder().raw_decode(m)[0]['hat']
stcroix = []
for p in G:
    if p[1] > 45.945:
        break
    stcroix.append(p)
i45 = next(i for i, p in enumerate(G) if i > 100 and p[0] <= -71.49 and abs(p[1] - 45.005) < 0.03)
ipig = min(range(len(G)), key=lambda i: math.hypot(G[i][0] + 89.6, G[i][1] - 48.0))
gl = G[i45:ipig + 1]
sup = G[ipig:]

# ---- 31. paralel: Mississippi - Pearl - Chattahoochee (uclar NE nehirlerinden)
def lon_at(k, lat):
    for p in parts(k):
        try:
            return cross(p, 1, lat)[1][0]
        except SystemExit:
            pass
    raise SystemExit('yok %d' % k)


xm, xp, xc = lon_at(588, 31.0), lon_at(764, 31.0), lon_at(371, 31.0)
par31 = lambda a, b: [[a + (b - a) * i / 20, 31.0] for i in range(21)]

# ---- Mississippi: 31N'den kaynaga (Guneyden kuzeye)
low = max((p for p in parts(588)), key=lambda p: -min(v[1] for v in p) + (len(p) > 300) * 100)
i, q = cross(low, 1, 31.0)
a588 = [p for p in parts(588) if len(p) == 261][0]
up = parts(234)
up = [p for p in up if len(p) > 100][0]
# low: kuzeyden guneye; 31N'ye kadar al, ters cevir
miss = [q] + low[:i + 1][::-1] + a588[::-1] + up[::-1]

# ---- Guapore - Mamore - Madeira - -6.87 paraleli - Javari
g1 = [p for p in parts(539) if len(p) > 100][0]
g2 = parts(1271)[0]
mad = parts(1282)[0]
MID = round((mad[0][1] + mad[-1][1]) / 2, 2)   # Mamore-Guapore/Beni kavsagi ile Amazon agzi ortasi
i, qm = cross(mad, 1, MID)
jav = parts(895)[0]
j, qj = cross(jav, 1, MID)
rivers = g1 + g2[1:] + mad[1:i + 1] + [qm]
par = [[qm[0] + (qj[0] - qm[0]) * k / 30, MID] for k in range(31)]
javari = [qj] + jav[j + 1:]

# ---- Santo Domingo 1777: bugunku HTI-DOM sinirinin iki nehir ucu
C = json.load(open('veri-kaynak/ne_10m_admin_0_countries.geojson', encoding='utf-8'))['features']


def pts(code):
    g = next(f for f in C if f['properties']['ADM0_A3'] == code)['geometry']
    cs = g['coordinates'] if g['type'] == 'MultiPolygon' else [g['coordinates']]
    return max((r[0] for r in cs), key=len)


dom = set(tuple(p) for p in pts('DOM'))
ring = pts('HTI')[:-1]
on = [tuple(p) in dom for p in ring]
s = next(i for i in range(len(ring)) if on[i] and not on[i - 1])
border = []
while on[s % len(ring)]:
    border.append(ring[s % len(ring)])
    s += 1
if border[0][1] < border[-1][1]:
    border = border[::-1]          # kuzeyden guneye
north = []
for p in border:
    if p[1] < 19.55:
        break
    north.append(p)
south = []
for p in border[::-1]:
    if p[1] > 18.15:
        break
    south.append(p)

NE = 'Natural Earth 10m (kamu mali) '


def dy(ad, tarih, tur, url, madde, durum):
    return {"ad": ad, "madde": madde, "tarih": tarih, "tur": tur, "url": url, "kaynak": durum}


PARIS = dy('Treaty of Paris (ABD - Buyuk Britanya), Avalon Project', '1783-09-03', 'antlasma',
           'https://avalon.law.yale.edu/18th_century/paris.asp', 'md. 2', 'okundu (ozet/kisa alinti)')
WA = dy('Webster-Ashburton Antlasmasi, Avalon Project', '1842-08-09', 'antlasma',
        'https://avalon.law.yale.edu/19th_century/br-1842.asp', 'md. I-II', 'okundu (ozet/kisa alinti)')
PINCK = dy('Treaty of San Lorenzo / Pinckney (ABD - Ispanya), Avalon Project', '1795-10-27', 'antlasma',
           'https://avalon.law.yale.edu/18th_century/sp1795.asp', 'md. II, IV', 'okundu (ozet/kisa alinti)')
MADRID = dy('Tratado de Madrid (Ispanya - Portekiz) md. VII metni, ikincil aktarim', '1750-01-13', 'antlasma',
            'https://es.wikisource.org/wiki/Tratado_de_Madrid_entre_Espa%C3%B1a_y_Portugal_(1750)', 'md. VII',
            'yalniz arama ozetinde Portekizce alinti goruldu; tam metin OKUNMADI')
ILDE = dy('Tratado de San Ildefonso (Ispanya - Portekiz), Wikisource', '1777-10-01', 'antlasma',
          'https://es.wikisource.org/wiki/Tratado_de_San_Ildefonso_entre_Espa%C3%B1a_y_Portugal_(1777)',
          'md. XI', 'okundu (ozet/kisa alinti)')
REQ = dy('Requena and the Japura, The Americas (Cambridge UP)', None, 'akademik makale',
         'https://resolve.cambridge.org/core/journals/americas/article/requena-and-the-japura-some-eighteenth-century-watercolors-of-the-amazon-and-other-rivers/68C9BB376F5A3CA799511A6028FC680E',
         'md. XI aktarimi', 'arama ozeti okundu; tam metin OKUNMADI')
ARAN = dy('El Dia, La Frontera Dominico-Haitiana I (Aranjuez md. 1-2 aktarimi)', '1777-06-03', 'gazete yazisi',
          'https://eldia.com.do/la-frontera-dominico-haitiana-parte-i', 'md. 1', 'okundu')
TEMAS = dy('Temas Americanistas (Universidad de Sevilla) makalesi', None, 'akademik makale',
           'https://revistascientificas.us.es/index.php/Temas_Americanistas/article/download/14871/12997/52736',
           None, 'OKUNMADI (PDF metni cikarilamadi); ikinci akademik teyit bekliyor')

OUT = []


def rec(id_, taraf, f, t_, sol, hat, geo, sinif, kes, day, not_, kat='D'):
    hat = dp(rnd(hat))
    OUT.append({"id": id_, "taraflar": taraf, "f": f, "t": t_, "kategori": kat, "sinif": sinif,
                "sinif_not": not_, "sol_taraf": sol, "hat": hat, "uzunluk_km": km(hat),
                "geometri_kaynagi": geo, "degisti": {"deger": None, "kaynak": None,
                "not": "bugunku nehir/sinir vekili; 18. yy yatagi olculmedi"},
                "tahdit": {"t": None, "not": "yerinde isaretleme bu turda arastirilmadi"},
                "kesinlik_km": kes, "kesinlik_not": "OLCULMEDI, tahmin", "dayanak": day, "not": "hat-erken 16.12.2026"})


UB = ['abd', 'ingiliz-kuzey-amerika']
AC = NE + 'admin-0 bugunku ABD-Kanada siniri (d_sinirlar_amerika.js g4-bna-us-dogu parcasi)'
rec('e1783-us-bna-stcroix', UB, '1783-09-03', '1842-01-01', 'abd', stcroix, AC, 'C', 5, [PARIS, WA],
    'St Croix nehri (1783 md.2); hangi nehir oldugu 1798 komisyon karariyla belirlendi (karar metni okunmadi). '
    'Kuzeyindeki Maine yaylalari kesimi ihtilafli, cizilmedi. t: mevcut g4 kaydinin baslangici.', 'C')
rec('e1783-us-bna-45-goller', UB, '1783-09-03', '1842-01-01', 'abd', gl, AC, 'C', 5, [PARIS, WA],
    '45. paralel (Connecticut basi - St Lawrence) ve goller/baglanti sulari orta hatti (1783 md.2). Paralel kesiminde '
    'bugunku olculmus hat (1842 eski olcum hattini onayladi) kullanildi; tam 45 dereceden sapar. Ingiliz karakollari 1796ya kadar ABD yakasinda kaldi.')
rec('e1783-us-bna-superior-lotw', UB, '1783-09-03', '1842-01-01', 'abd', sup, AC, 'C', 30, [PARIS, WA],
    'Superior Golu - Lake of the Woods: 1783 metnindeki Long Lake belirsizdi, Pigeon River guzergahi 1842de kesinlesti; '
    'yaklasik. Lake of the Woods - Mississippi bati hatti cografi olarak imkansiz, cizilmedi.', 'C')
UE = ['abd', 'ispanya']
P31 = 'antlasma enlemi 31 K (Paris 1783 md.2, Pinckney md.II); uclar NE 10m nehir kesisimi'
rec('e1795-us-es-31-bati', UE, '1795-10-27', '1810-10-27', 'abd', par31(xm, xp), P31, 'E', 2, [PINCK, PARIS],
    'Mississippi - Pearl. Ispanya 1795e kadar daha kuzey hat (32 derece 28) iddia etti. t: ABDnin Bati Florida ilhak bildirisi '
    '(tarih ayrica kaynaktan dogrulanmadi).')
rec('e1795-us-es-31-dogu', UE, '1795-10-27', '1813-04-15', 'abd', par31(xp, xc), P31, 'E', 2, [PINCK, PARIS],
    'Pearl - Chattahoochee. t: Mobile isgali (tarih ayrica dogrulanmadi); Perdido dogusu 1821e kadar Ispanyol kaldi, '
    'o parca Perdido ucu veride olmadigi icin ayrilmadi.')
rec('e1795-us-es-mississippi', UE, '1795-10-27', '1803-12-20', 'ispanya', miss, NE + 'Mississippi nehir orta cizgisi', 'E', 3,
    [PINCK, PARIS], 'Mississippi orta kanali, 31 K - kaynak (Pinckney md.IV). t: Louisiananin ABDye teslimi.')
PE = ['portekiz', 'ispanya']
for a, b, onek, day, dn in [('1750-01-13', '1761-02-12', 'e1750', [MADRID, ILDE], 'Madrid 1750; El Pardo 1761 iptal etti.'),
                            ('1777-10-01', '1801-06-06', 'e1777', [ILDE, REQ], 'San Ildefonso 1777; 1801 savasindan sonra yenilenmedi.')]:
    rec(onek + '-pt-es-guapore-madeira', PE, a, b, 'ispanya', rivers, NE + 'Guapore, Mamore, Madeira nehirleri', 'C', 10, day,
        dn + ' Hat antlasmada tanimli, komisyonlar uzlasamadi (isaretlenmedi). Guapore bas ucu (Sarare agzi karsisi) NE parcasinin ucudur, yaklasik. '
        'Madeira ucu: Mamore kavsagi ile Amazon agzinin ortasi enlemi (NE uclarindan %.2f).' % MID, 'C')
    rec(onek + '-pt-es-paralel', PE, a, b, 'ispanya', par, 'antlasma tarifi: esit uzaklik noktasindan dogu-bati dogrusu (enlem %.2f)' % MID,
        'C', 40, day, dn + ' Enlem NE nehir uclarindan hesaplandi; donemin olcumleri farkli olabilir.', 'C')
    rec(onek + '-pt-es-javari', PE, a, b, 'ispanya', javari, NE + 'Javari nehri', 'C', 10, day,
        dn + ' Paralelden Amazon kavsagina kadar; Javarinin kaynagi o donemde bilinmiyordu.', 'C')
HF = ['fransa', 'ispanya']
AD = NE + 'admin-0 bugunku Haiti - Dominik siniri, yalniz nehir ucu'
for son, hat, sol, ad in [('masacre', north, 'ispanya', 'Dajabon/Masacre (agzindan 19.55 K'),
                          ('pedernales', south, 'fransa', 'Pedernales (agzindan 18.15 K')]:
    rec('e1777-fr-es-' + son, HF, '1777-06-03', '1795-07-22', sol, hat, AD, 'C', 3, [ARAN, TEMAS],
        'Aranjuez 1777: ' + ad + 'e kadar). Kesme enlemi yaklasiktir; aradaki kesim bugunku sinirdan farkli, cizilmedi. '
        't: Basel antlasmasi.', 'C')

H = '''// data/d_sinirlar_erken_amerika.js - SINIR HATLARI 1750-1842, Amerika (16 Aralik 2026)
// Uretici: denetim/SINIR-ERKEN-amerika-1216-uret.py - ELLE DUZENLEME. Sema: denetim/SEMA-D-0916.md
// Geometri: Natural Earth (kamu mali) + antlasma enlemi. index.html'e BAGLI DEGIL.
window.D_SINIRLAR_ERKEN_AMERIKA = [
'''
open('data/d_sinirlar_erken_amerika.js', 'w', encoding='utf-8').write(
    H + ',\n'.join(json.dumps(r, ensure_ascii=False, separators=(',', ':')) for r in OUT) + '\n];\n')
for r in OUT:
    print(r['id'], len(r['hat']), r['uzunluk_km'], r['hat'][0], r['hat'][-1])
print(MID, xm, xp, xc, len(north), len(south))
