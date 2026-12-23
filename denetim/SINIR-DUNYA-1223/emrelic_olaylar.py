# -*- coding: utf-8 -*-
"""SINIR-DUNYA A adimi, EMRELIC dilimi: CShapes 2.0 Asya + Orta Dogu olaylari (1886-2000) x atlas kronolojisi.

Kullanim (depo kokunden):
  1) node arac/harita_olay_dok.js <kron_kaba.json>
  2) py -X utf8 arac/harita_olay_eslestir.py <CShapes-2.0.geojson> <kron_kaba.json> <olay_tum.json>
  3) py -X utf8 denetim/SINIR-DUNYA-1223/emrelic_olaylar.py <CShapes-2.0.geojson> <olay_tum.json>
Yalniz okur; ciktilar bu klasore yazilir. CShapes geometrisi (CC BY-NC-SA) YAZILMAZ, yalniz turetilmis olay listesi.
"""
import collections
import datetime as dt
import json
import os
import re
import subprocess
import sys

BURA = os.path.dirname(os.path.abspath(__file__))
KOK = os.path.dirname(os.path.dirname(BURA))
sys.path.insert(0, os.path.join(KOK, 'arac'))
from shapely.geometry import shape, Polygon
from shapely.ops import transform, unary_union
from shapely import make_valid
import pyproj
from cshapes_eslesme import OVR          # gwcode -> atlas anahtar/kunye adaylari (KASA araci)
from renkler import BOYALAR

CS, OLAY = sys.argv[1:3]
TR = pyproj.Transformer.from_crs(4326, 6933, always_xy=True).transform
ESIK = 200
GUN = dt.timedelta(days=1)

# gwcode -> (Turkce ad, metin regex, ek atlas idleri)
U = {
    352: ('Kıbrıs', r'Kıbrıs', []),
    371: ('Ermenistan', r'Ermeni', ['ermenistan-cumhuriyeti']),
    372: ('Gürcistan', r'Gürc', ['gurcistan-cumhuriyeti']),
    373: ('Azerbaycan', r'Azerbaycan', ['azerbaycan-cumhuriyeti']),
    630: ('İran', r'\bİran', []),
    640: ('Osmanlı/Türkiye', r'Osmanlı|Türkiye|\bTBMM\b|Anadolu', ['osmanli', 'tbmm-turkiye', 'turkiye-cumhuriyeti']),
    645: ('Irak', r'\bIrak|Musul|Mezopotamya', ['irak-kralligi', 'irak-cumhuriyeti']),
    651: ('Mısır', r'Mısır|Süveyş|\bSina\b', ['misir-sultanligi', 'misir-kralligi', 'misir-cumhuriyeti', 'birlesik-arap-cumhuriyeti', 'misir-arap-cumhuriyeti']),
    652: ('Suriye', r'Suriye|Golan', ['suriye-arap-kralligi', 'birlesik-arap-cumhuriyeti']),
    660: ('Lübnan', r'Lübnan', ['buyuk-lubnan-devleti', 'lubnan-cumhuriyeti']),
    663: ('Ürdün', r'Ürdün', ['urdun-hasimi-krallik']),
    665: ('Filistin', r'Filistin|Kudüs', ['filistin-mandasi', 'filistin-devleti']),
    666: ('İsrail', r'İsrail|Sina\b|Golan|Batı Şeria|Gazze', ['israil-devleti']),
    670: ('Suudi Arabistan', r'Suud|Necid|Hicaz|Asir', ['suud-ikinci', 'suud-ucuncu', 'suudi-arabistan', 'hicaz-kralligi']),
    678: ('Kuzey Yemen', r'Yemen|Sana', ['yemen-zeydi', 'yemen-arap-cumhuriyeti', 'yemen-cumhuriyeti']),
    680: ('Güney Yemen', r'Yemen|Aden', ['guney-yemen']),
    681: ('Aden', r'\bAden', ['aden-kolonisi']),
    690: ('Kuveyt', r'Küveyt|Kuveyt', ['sabah-emirligi', 'kuveyt']),
    692: ('Bahreyn', r'Bahreyn', ['bahreyn']),
    694: ('Katar', r'Katar', ['sani-emirligi', 'katar']),
    696: ('BAE / Mütareke Kıyıları', r'Birleşik Arap Emirlik|Abu Dabi|Abu Zabi|Dubai|Mütareke', ['birlesik-arap-emirlikleri']),
    698: ('Umman', r'Umman|Maskat', ['umman', 'umman-ic-imamlik']),
    700: ('Afganistan', r'Afgan', ['afganistan']),
    701: ('Türkmenistan', r'Türkmen', ['turkmenistan']),
    702: ('Tacikistan', r'Tacik', ['tacikistan']),
    703: ('Kırgızistan', r'Kırgız', ['kirgizistan']),
    704: ('Özbekistan', r'Özbek', ['ozbekistan']),
    705: ('Kazakistan', r'Kazak', ['kazakistan']),
    710: ('Çin', r'\bÇin\b|\bÇin[\'’]|Qing|Mançu', ['qing-hanedani', 'cin-cumhuriyeti', 'cin-halk-cumhuriyeti']),
    711: ('Tibet', r'Tibet', ['tibet-ganden-phodrang']),
    712: ('Moğolistan', r'Moğol', ['mogolistan', 'mogolistan-halk-cumhuriyeti']),
    713: ('Tayvan', r'Tayvan|Formoza', ['japon-tayvani', 'cin-cumhuriyeti']),
    730: ('Kore', r'\bKore', ['joseon', 'japon-kore']),
    731: ('Kuzey Kore', r'\bKore', ['kuzey-kore-sovyet-idaresi', 'kuzey-kore']),
    732: ('Güney Kore', r'\bKore', ['abd-ordu-askeri-hukumeti-kore', 'guney-kore']),
    740: ('Japonya', r'Japon', ['meiji-japonya', 'japonya-devleti']),
    750: ('Hindistan', r'Hindistan|Hint\b|Keşmir', ['ingiliz-hindistani', 'hindistan-cumhuriyeti']),
    760: ('Bhutan', r'Bh?utan', ['butan', 'bhutan']),
    770: ('Pakistan', r'Pakistan|Keşmir', ['pakistan']),
    771: ('Bangladeş', r'Bangladeş', ['banglades']),
    775: ('Birmanya', r'Birman|Burma|Myanmar', ['ingiliz-burma', 'myanmar-birmanya']),
    780: ('Seylan', r'Seylan|Sri Lanka', ['ingiliz-seylan', 'sri-lanka']),
    781: ('Maldivler', r'Maldiv', ['maldivler-sultanligi', 'maldivler-cumhuriyeti']),
    790: ('Nepal', r'Nepal', ['nepal']),
    800: ('Siyam/Tayland', r'Siyam|Tayland', ['siyam-chakri']),
    811: ('Kamboçya', r'Kamboç', ['kamboc-kralligi']),
    812: ('Laos', r'Laos', ['laos-kralliklari', 'laos-kralligi', 'laos-demokratik-halk-cumhuriyeti']),
    815: ('Vietnam (Annam)', r'Vietnam|Annam|Tonkin|Koşinşin|Çinhindi', ['nguyen-hanedani', 'fransiz-cinhindi']),
    816: ('Kuzey Vietnam', r'Vietnam', ['vietnam-dc', 'vietnam-sosyalist-cumhuriyeti']),
    817: ('Güney Vietnam', r'Vietnam|Saygon', ['guney-vietnam']),
    820: ('Malezya', r'Malezya|Malaya', ['malaya-birligi', 'malezya']),
    821: ('Federe Malay Devletleri', r'Malay|Perak|Selangor|Pahang', ['fed-malay-devletleri']),
    822: ('Federe Olmayan Malay D.', r'Malay|Johor|Cohor|Kedah|Kelantan', ['federe-olmayan-malay-devletleri', 'malay-sultanliklari', 'cohor-sultanligi']),
    823: ('Kuzey Borneo (Sabah)', r'Borneo|Sabah\b', ['kuzey-borneo', 'kuzey-borneo-tac-kolonisi']),
    824: ('Sarawak', r'Sara[wv]ak', ['sarawak-brooke', 'sarawak-tac-kolonisi']),
    827: ('Boğazlar Yerleşimleri', r'Boğazlar Yerleşim|Straits|Penang|Malakka', []),
    830: ('Singapur', r'Singapur', ['singapur-kolonisi', 'singapur']),
    835: ('Brunei', r'Brunei', ['brunei-sultanligi']),
    840: ('Filipinler', r'Filipin', ['ispanyol-filipinler', 'filipin-malolos-cumhuriyeti', 'amerikan-filipinleri', 'filipin-commonwealth', 'filipinler-cumhuriyeti']),
    850: ('Endonezya', r'Endonez|Hollanda Doğu Hint', ['hollanda-dogu-hint', 'endonezya-cumhuriyeti']),
    851: ('Batı Yeni Gine', r'Yeni Gine|İrian', ['untea']),
    860: ('Doğu Timor', r'Timor', ['portekiz-timor', 'endonezya-dogu-timor', 'untaet', 'timor-leste']),
    6511: ('Gazze', r'Gazze', ['misir-gazze-idaresi']),
    6631: ('Batı Şeria', r'Batı Şeria|Ürdün', ['urdun-hasimi-krallik']),
    6801: ('Güney Arabistan Fed.', r'Güney Arabistan|Aden', []),
    6812: ('Doğu Aden Himayesi', r'Aden|Hadramut', ['kesiri-sultanligi', 'kuayti-sultanligi']),
    7020: ('Buhara', r'Buhara', ['buhara']),
    7030: ('Hive', r'\bHive\b|Harezm', ['hive']),
    7351: ('Güney Sahalin', r'Sahalin|Karafuto', ['meiji-japonya']),
    7506: ('Cammu-Keşmir', r'Keşmir', ['cammu-kesmir']),
    7708: ('Azad Keşmir', r'Keşmir', []),
    8201: ('Perak', r'Perak', ['malay-sultanliklari']),
    8202: ('Selangor', r'Selangor', ['malay-sultanliklari']),
    8203: ('Pahang', r'Pahang', ['malay-sultanliklari']),
}
# iki bolgeye de dokunan bolge-ici kodlar
ORTAK_IC = {352: 'Avrupa', 371: 'Rusya/SSCB', 372: 'Rusya/SSCB', 373: 'Rusya/SSCB', 640: 'Avrupa/Balkan',
            651: 'Afrika', 701: 'Rusya/SSCB', 702: 'Rusya/SSCB', 703: 'Rusya/SSCB', 704: 'Rusya/SSCB', 705: 'Rusya/SSCB'}
# bolge disi kodlarin degisen alani bu kutulara >= ESIK km2 girerse satir "ortak" olarak yazilir
ASYA_KUTU = unary_union([
    Polygon([(26, 30), (26, 40.5), (41, 41.5), (50, 41), (50, 30)]),            # Anadolu, Levant, Iran batisi
    Polygon([(48, 30), (48, 50), (62, 55), (90, 50), (120, 54), (180, 55), (180, 25), (48, 25)]),  # Orta/Dogu Asya
])
# Rusya'nin Kafkas guneyi ayri kutu
ASYA_KUTU = unary_union([ASYA_KUTU, Polygon([(38, 38), (38, 43.6), (50, 43.6), (50, 38)])])
DIS_UYGUN = {200, 220, 325, 350, 355, 365}   # Asya'da topragi olabilecek bolge disi kodlar

# ---------------- CShapes ----------------
d = json.load(open(CS, encoding='utf8'))
kay = collections.defaultdict(list)
for f in d['features']:
    p = f['properties']
    s = dt.date(p['gwsyear'], p['gwsmonth'], p['gwsday'])
    e = dt.date(p['gweyear'], p['gwemonth'], p['gweday'])
    kay[p['gwcode']].append((s, e, p['cntry_name'], f['geometry']))
for L in kay.values():
    L.sort(key=lambda x: x[0])


def geo(g):
    return make_valid(shape(g))


def alan(g):
    return make_valid(transform(TR, g)).area / 1e6


def kayit(kod, gun, bitis=False):
    for r in kay[kod]:
        if (r[1] if bitis else r[0]) == gun:
            return r
    return None


ham = json.load(open(OLAY, encoding='utf8'))['olaylar']
olaylar = []
dis_atlanan = 0
for o in ham:
    kod, g = o['kod'], dt.date.fromisoformat(o['gun'])
    if kod in U:
        o['ortak'] = ORTAK_IC.get(kod, '')
        olaylar.append(o)
        continue
    if kod in DIS_UYGUN and o['tur'] == 'sinir-degisimi':
        for i in range(1, len(kay[kod])):
            if kay[kod][i][0] == g:
                fark = geo(kay[kod][i - 1][3]).symmetric_difference(geo(kay[kod][i][3]))
                ic = make_valid(fark).intersection(ASYA_KUTU)
                if not ic.is_empty and alan(ic) >= ESIK:
                    o['ortak'] = 'bölge dışı ülke, Asya kutusunda %d km2' % alan(ic)
                    olaylar.append(o)
                else:
                    dis_atlanan += 1

# kayit arasi bosluk (devlet kaybolup yeniden kuruluyor): KASA araci bunu 'sinir-degisimi' sayiyor ya da hic saymiyor
for kod in U:
    L = kay.get(kod, [])
    for a, b in zip(L, L[1:]):
        if b[0] - a[1] > GUN and b[0] <= dt.date(2000, 12, 31):
            olaylar = [o for o in olaylar if not (o['kod'] == kod and o['gun'] == b[0].isoformat())]
            if a[1] > dt.date(1886, 1, 2):
                olaylar.append({'gun': a[1].isoformat(), 'ulke': a[2], 'kod': kod, 'tur': 'bitis', 'ortak': ORTAK_IC.get(kod, '')})
            olaylar.append({'gun': b[0].isoformat(), 'ulke': b[2], 'kod': kod, 'tur': 'olusum', 'ortak': ORTAK_IC.get(kod, '')})

# ---------------- atlas ----------------
js = r"""
const fs=require('fs'),vm=require('vm');
function yukle(f){const w={};w.window=w;vm.createContext(w);try{vm.runInContext(fs.readFileSync(f,'utf8'),w)}catch(e){process.stderr.write('OKUNAMADI '+f+' '+e.message+'\n')}return w}
const dv=yukle('data/devletler.js').DEVLETLER.map(d=>({id:d.id,harita:d.harita||'',f:d.f||'',t:d.t||''}));
const ev=[];
for(const f of fs.readdirSync('data').filter(x=>/^(olaylar|kronoloji).*\.js$/.test(x))){
  for(const v of Object.values(yukle('data/'+f))){ if(!Array.isArray(v))continue;
    for(const e of v){ if(e&&typeof e==='object'&&typeof e.t==='string'&&/^\d{4}-\d\d(-\d\d)?/.test(e.t)&&e.t>='1885'&&e.t<'2002')
      ev.push({id:e.kimlik||e.id||'',dosya:f,t:e.t,devlet:e.devlet||null,taraflar:e.taraflar||null,tur:e.tur||'',etiket:e.etiket||null,toprak:e.toprak===true,b:e.b||'',d:e.d||'',yer:typeof e.yer==='string'?e.yer:''});}}}
const ot=yukle('data/olay_taraf.js');
process.stdout.write(JSON.stringify({dv,ev,ot:Object.fromEntries(Object.entries(ot).filter(([k])=>k!=='window'))}));
"""
r = subprocess.run(['node', '-e', js], cwd=KOK, capture_output=True, text=True, encoding='utf8', check=True)
atlas = json.loads(r.stdout)
if r.stderr:
    print(r.stderr.strip())
DV = {x['id']: x for x in atlas['dv']}
TARAF_EK = atlas['ot'].get('OLAY_TARAF', {})


def liste(x):
    if not x:
        return []
    return [x] if isinstance(x, str) else [y for y in x if isinstance(y, str)]


EV = []
for e in atlas['ev']:
    t = e['t'][:10]
    e['ay'] = len(t) == 7
    try:
        e['g'] = dt.date.fromisoformat(t + '-01' if e['ay'] else t)
    except ValueError:
        continue
    e['ids'] = set(liste(e['devlet'])) | set(liste(e['taraflar']))
    ek = TARAF_EK.get(e['t'] + '|' + e['b'])
    e['ids'] |= set(liste(ek))
    et = ' '.join(liste(e['etiket']))
    e['toprakli'] = e['toprak'] or 'toprak' in et or 'sinir' in et or e['tur'] in ('antlasma', 'toprak-kazanc', 'toprak-kayip', 'toprak-kaybi')
    EV.append(e)


def adaylar(kod):
    L = list(U.get(kod, ('', '', []))[2]) + OVR.get(kod, [])
    return list(dict.fromkeys(L))


def atlas_idleri(kod, gun):
    """gun +-1 yil icinde yasayan, devletler.js'te ve boya anahtari BOYALAR'da olan kunyeler."""
    lo, hi = (gun - dt.timedelta(days=366)).isoformat(), (gun + dt.timedelta(days=366)).isoformat()
    tam, boyasiz = [], []
    for k in adaylar(kod):
        for u in atlas['dv']:
            if (u['id'] == k or u['harita'] == k) and u['f'] <= hi and (not u['t'] or u['t'] >= lo):
                (tam if (u['harita'] or u['id']) in BOYALAR else boyasiz).append(u['id'])
    return list(dict.fromkeys(tam)), list(dict.fromkeys(boyasiz))


DIS_AD = {200: r'İngil|Britanya', 220: r'Frans', 325: r'İtalya|Onikiada', 350: r'Yunan', 355: r'Bulgar', 365: r'Rus|Sovyet|SSCB'}
DIS_ID = {200: ['ingiltere'], 220: ['fransa-cumhuriyet'], 325: ['italya'], 350: ['yunanistan'], 355: ['bulgaristan-kralligi', 'bulgaristan-prensligi'],
          365: ['rusya', 'sovyet-rusya', 'rusya-gecici-hukumet', 'sscb']}

satir = []
for o in olaylar:
    kod, g, tur = o['kod'], dt.date.fromisoformat(o['gun']), o['tur']
    if kod in U:
        ad, rx = U[kod][0], U[kod][1]
        tam, boyasiz = atlas_idleri(kod, g)
        ids = set(tam) | set(boyasiz) | set(U[kod][2]) | set(OVR.get(kod, []))
    else:
        ad, rx = o['ulke'], DIS_AD[kod]
        tam = [k for k in DIS_ID[kod] if k in DV]
        boyasiz, ids = [], set(DIS_ID[kod])
    rx = re.compile(rx)
    ref = [g, g + GUN] if tur == 'bitis' else [g]   # CShapes bitis gunu = son gun; degisim ertesi gun

    def fark_gun(e):
        return min(((e['g'] - x).days for x in ref), key=abs)

    def ilgi(e):
        if e['ids'] & ids:
            return 'devlet-id'
        if rx.search(e['b']):
            return 'başlık'
        if rx.search(e['d']) or rx.search(e['yer']):
            return 'metin'
        return ''

    pencere = [e for e in EV if abs(fark_gun(e)) <= 30]
    rel = [(e, ilgi(e)) for e in pencere]
    rel = [(e, i) for e, i in rel if i]
    guclu = {'devlet-id': 0, 'başlık': 1, 'metin': 2}
    # once toprak/sinir nitelikli ve guclu ilgili, sonra gune yakinlik
    rel.sort(key=lambda x: (x[1] == 'metin', not x[0]['toprakli'], abs(fark_gun(x[0])), guclu[x[1]], x[0]['ay'], x[0]['id']))
    if rel:
        e, ilg = rel[0]
        gf = fark_gun(e)
        hukum = 'UYUMLU' if gf == 0 and not e['ay'] else 'GÜN FARKLI'
    else:
        e, ilg, gf = None, '', ''
        hukum = 'MADDE YOK'
    if kod == 640 and g < dt.date(1923, 10, 29):
        tam = ['osmanli'] + [x for x in tam if x != 'osmanli']   # cekirdek kimlik: devletler.js disinda
    var = bool(tam)
    if not var:
        hukum = 'ID YOK'
    yakin = ''
    if not rel:
        uzak = [x for x in EV if abs(fark_gun(x)) <= 730 and ilgi(x) in ('devlet-id', 'başlık') and x['toprakli']]
        if uzak:
            x = min(uzak, key=lambda x: (abs(fark_gun(x)), x['id']))
            yakin = '%s|%s|%+d g|%s' % (x['id'] or x['dosya'], x['t'][:10], fark_gun(x), x['b'][:80])
    # buyukluk: sinir-degisimi = simetrik fark; olusum/bitis = o kaydin alani
    rk = kayit(kod, g, tur == 'bitis')
    a = o.get('fark_km2', '')
    buyuk = a if a != '' else (round(alan(geo(rk[3]))) if rk else 0)
    satir.append(dict(
        gun=o['gun'], tur={'olusum': 'bağımsızlık/oluşum', 'bitis': 'bitiş', 'sinir-degisimi': 'sınır değişimi'}[tur],
        ulke=o['ulke'], ulke_tr=ad, gwcode=kod, fark_km2=a, alan_km2=buyuk, ortak=('ortak: ' + o['ortak']) if o['ortak'] else '',
        madde_pencerede=len(pencere), ilgili_madde_sayisi=len(rel), ilgili_var='evet' if rel else 'hayır',
        madde_id=(e['id'] or e['dosya']) if e else '', madde_gun=e['t'][:10] if e else '',
        madde_baslik=e['b'].replace('\t', ' ').replace('\n', ' ') if e else '', ilgi_yolu=ilg,
        toprak_nitelikli=('evet' if e['toprakli'] else 'hayır') if e else '', gun_farki=gf,
        atlas_id_var='evet' if var else ('boyasız' if boyasiz else 'hayır'), atlas_idleri='|'.join(tam or boyasiz),
        hukum=hukum, pencere_disi_en_yakin=yakin))

satir.sort(key=lambda s: (s['gun'], s['gwcode'], s['tur']), reverse=True)
KOL = list(satir[0].keys())
with open(os.path.join(BURA, 'EMRELIC-olaylar.tsv'), 'w', encoding='utf8', newline='\n') as f:
    f.write('\t'.join(KOL) + '\n')
    for s in satir:
        f.write('\t'.join(str(s[k]).replace('\t', ' ') for k in KOL) + '\n')

# ---------------- ozet ----------------
H = ['UYUMLU', 'GÜN FARKLI', 'MADDE YOK', 'ID YOK']


def tablo(baslik, anahtar, sirali):
    c = collections.Counter((anahtar(s), s['hukum']) for s in satir)
    out = ['| %s | %s | toplam |' % (baslik, ' | '.join(H)), '|' + '---|' * 6]
    for k in sirali:
        v = [c[(k, h)] for h in H]
        out.append('| %s | %s | %d |' % (k, ' | '.join(map(str, v)), sum(v)))
    return out


# agirlik: hukum (MADDE YOK > ID YOK > GUN FARKLI), sonra buyukluk
def agir(s):
    return ({'MADDE YOK': 0, 'ID YOK': 0, 'GÜN FARKLI': 1, 'UYUMLU': 9}[s['hukum']], -int(s['alan_km2'] or 0))


def en_agir(kume, n):
    out = ['| # | gün | tür | ülke | km2 | hüküm | pencerede/yakında madde | ortak |', '|' + '---|' * 8]
    for i, s in enumerate(sorted(kume, key=agir)[:n], 1):
        if s['madde_id']:
            m = '%s %s (%+d g) %s' % (s['madde_id'], s['madde_gun'], s['gun_farki'], s['madde_baslik'][:60])
        else:
            m = ('pencere dışı: ' + s['pencere_disi_en_yakin'].replace('|', ' ')[:90]) if s['pencere_disi_en_yakin'] else '-'
        out.append('| %d | %s | %s | %s (%d) | %s | %s | %s | %s |' % (
            i, s['gun'], s['tur'], s['ulke_tr'], s['gwcode'], format(int(s['alan_km2'] or 0), ','), s['hukum'],
            m.replace('|', '/'), 'evet' if s['ortak'] else ''))
    return out


md = ['# EMRELIC: Asya + Orta Doğu CShapes olayları (1886-2000)', '',
      'Kaynak ölçüt: CShapes 2.0 (CC BY-NC-SA; geometri depoya konmadı). CShapes tek dayanak değildir: aşağıdaki farklar ADAYdır, veri hatası hükmü değildir.', '',
      'Toplam satır: %d. "ortak" işaretli: %d. TSV: `EMRELIC-olaylar.tsv` (2000\'den geriye sıralı).' % (len(satir), sum(bool(s['ortak']) for s in satir)), '',
      '## Hüküm x tür', '']
md += tablo('tür', lambda s: s['tur'], ['bağımsızlık/oluşum', 'bitiş', 'sınır değişimi'])
md += ['', '## Hüküm x onyıl', '']
md += tablo('onyıl', lambda s: s['gun'][:3] + '0', sorted({s['gun'][:3] + '0' for s in satir}, reverse=True))
gf = [abs(s['gun_farki']) for s in satir if s['hukum'] == 'GÜN FARKLI']
md += ['', 'GÜN FARKLI dağılımı: 0-1 gün %d, 2-7 gün %d, 8-30 gün %d.' % (sum(x <= 1 for x in gf), sum(1 < x <= 7 for x in gf), sum(x > 7 for x in gf)),
       'İlgi yolu (ilgili maddesi olanlar): ' + ', '.join('%s %d' % kv for kv in collections.Counter(s['ilgi_yolu'] for s in satir if s['ilgi_yolu']).most_common()) + '.',
       'Yalnız tarih penceresine bakılsaydı maddesi "var" sayılıp ülke ilgisi süzgecinde düşen satır: %d.' % sum(s['madde_pencerede'] > 0 and not s['ilgili_madde_sayisi'] for s in satir),
       '', '## En ağır 20 aday (MADDE YOK / ID YOK, büyüklüğe göre)', '']
md += en_agir([s for s in satir if s['hukum'] in ('MADDE YOK', 'ID YOK')], 20)
md += ['', '## En büyük 10 GÜN FARKLI (8-30 gün)', '']
md += en_agir([s for s in satir if s['hukum'] == 'GÜN FARKLI' and abs(s['gun_farki']) > 7], 10)
md += ['', '## Yöntem ve sınırlar', '',
       '- Olay: `arac/harita_olay_eslestir.py` (gwcode ardışık kayıt, simetrik fark >= 200 km2, EPSG:6933). Kayıt arası boşluk (devlet kaybolup dönüyor) burada bitiş + oluşum olarak ayrıldı.',
       '- `fark_km2` yalnız sınır değişiminde; `alan_km2` sıralama büyüklüğüdür (oluşum/bitişte ülkenin alanı).',
       '- Bitiş satırında `gun` CShapes\'in son günüdür; gün farkı bu güne ya da ertesi güne göre (küçük olanı) ölçüldü.',
       '- İlgili madde: ±30 gün VE (devlet id `taraflar`/`devlet` kesişimi ya da Türkçe ülke adı başlık/metinde). Metin eşleşmesi zayıftır (`ilgi_yolu` sütunu). İlgili olması maddenin o sınır değişimini anlattığını KANITLAMAZ.',
       '- UYUMLU = aynı gün (bitişte ertesi gün de). 1 gün ve üstü fark GÜN FARKLI; yalnız ay veren madde GÜN FARKLI.',
       '- ID YOK = o tarihte (±1 yıl) devletler.js + BOYALAR\'da aday künye yok; aday listesi betikte elle (U) ve `cshapes_eslesme.OVR`. Sömürge künyesinin boyası metropol olabilir: "id var" haritada ayrı renk demek değildir.',
       '- Aynı sınır değişimi iki ülkenin satırında ayrı ayrı görünür (ör. Tibet ve Çin 1913-01-01); sayımlar ve 20 lik liste bu çiftleri birleştirmez.',
       '- Kapsam: Kuzey Afrika (Mısır hariç, "ortak"), Okyanusya (Papua, Yeni Gine dahil) ve Rusya/Avrupa içi olaylar alınmadı; bölge dışı ülkelerden yalnız değişen alanı kaba Asya kutusuna >= 200 km2 girenler "ortak" yazıldı (süzülen: %d).' % dis_atlanan,
       '- Kronoloji evreni: `data/olaylar*.js` + `data/kronoloji*.js` (%d madde, 1885-2001); ay hassasiyetli maddeler ayın 1\'i sayıldı.' % len(EV), '']
open(os.path.join(BURA, 'EMRELIC-OZET.md'), 'w', encoding='utf8', newline='\n').write('\n'.join(md))
print(len(satir), collections.Counter(s['hukum'] for s in satir), len(EV), dis_atlanan)
