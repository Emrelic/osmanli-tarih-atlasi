import sys, io, os, json, glob, math, contextlib, subprocess, collections
KOK = sys.argv[1]; OUT = sys.argv[2]
os.chdir(KOK); sys.path.insert(0, 'arac')
with contextlib.redirect_stdout(io.StringIO()):
    import girdi; Y = girdi.yukle()
Y = Y[0] if isinstance(Y, tuple) else Y
import numpy as np
from scipy.spatial import Delaunay

js = r'''
const vm=require('vm'),fs=require('fs');const c={window:{}};vm.createContext(c);
vm.runInContext(fs.readFileSync('data/devletler.js','utf8')+';this.__D=typeof DEVLETLER!=="undefined"?DEVLETLER:window.DEVLETLER',c);
for(const f of fs.readdirSync('data').filter(f=>/^d_sinirlar.*\.js$/.test(f)))vm.runInContext(fs.readFileSync('data/'+f,'utf8'),c);
const hat=[];for(const [k,v] of Object.entries(c.window))if(k.startsWith('D_SINIRLAR')&&Array.isArray(v))for(const r of v)hat.push({t:r.taraflar,f:r.f,b:r.t,id:r.id});
const D=(c.__D||c.window.DEVLETLER).map(d=>({id:d.id,h:d.harita}));
process.stdout.write(JSON.stringify({D,hat}));
'''
J = json.loads(subprocess.check_output(['node', '-e', js], text=True, maxBuffer=None) if False else subprocess.check_output(['node', '-e', js]))
alias = {d['id']: (d.get('h') or d['id']) for d in J['D']}
K = lambda x: alias.get(x, x)

def owner(y, g):
    for p in y.get('d') or []:
        if p['f'] <= g < p['t']: return 'osmanli'
    for p in y.get('s') or []:
        if p['f'] <= g < p['t']: return p.get('d')
    return None

def bolge(lat, lon):
    if lon < -30: return 'Amerika'
    if lon >= 110 and lat < 0: return 'Okyanusya'
    if 34 <= lat and -12 <= lon < 19: return 'Bati-Orta Avrupa'
    if 34 <= lat and 19 <= lon < 30: return 'Balkanlar-Dogu Avrupa'
    if lat >= 45 and 30 <= lon < 60: return 'Rusya-Ukrayna'
    if 36 <= lat < 45 and 30 <= lon < 50: return 'Anadolu-Kafkasya'
    if 12 <= lat < 36 and 32 <= lon < 63: return 'Ortadogu-Iran-Arabistan'
    if lat < 36 and -20 <= lon < 52 and (lat < 12 or lon < 32): return 'Afrika'
    if lat >= 35 and 50 <= lon < 100: return 'Orta Asya'
    if 60 <= lon < 98: return 'Guney Asya'
    if 92 <= lon and lat < 24: return 'Guneydogu Asya'
    if 98 <= lon: return 'Dogu Asya-Sibirya'
    return 'Diger'

def km(a, b):
    la1, lo1, la2, lo2 = map(math.radians, (*a, *b))
    return 6371 * math.acos(max(-1, min(1, math.sin(la1)*math.sin(la2) + math.cos(la1)*math.cos(la2)*math.cos(lo1-lo2))))

pts = []
for y in Y:
    try: pts.append((float(y['lat']), float(y['lon']), y))
    except (KeyError, TypeError, ValueError): pass

YILLAR = [1600, 1650, 1700, 1750, 1790, 1815, 1830, 1856, 1878, 1886, 1900, 1914, 1920, 1938, 1975]
res = {}; eksik_rows = []
for yil in YILLAR:
    g = f'{yil}-06-15'
    P = [(la, lo, owner(y, g)) for la, lo, y in pts]
    P = [p for p in P if p[2] and p[2] != '__BOSLUK__']
    X = np.array([(p[1]*math.cos(math.radians(p[0])), p[0]) for p in P])
    tri = Delaunay(X); edges = set()
    for s in tri.simplices:
        for i in range(3):
            a, b = sorted((int(s[i]), int(s[(i+1) % 3]))); edges.add((a, b))
    pairs = collections.defaultdict(list)
    for a, b in edges:
        A, B = P[a], P[b]
        ka, kb = K(A[2]), K(B[2])
        if ka == kb or km(A[:2], B[:2]) > 250: continue
        pairs[tuple(sorted((ka, kb)))].append(((A[0]+B[0])/2, (A[1]+B[1])/2))
    pairs = {k: v for k, v in pairs.items() if len(v) >= 3}
    var = {tuple(sorted(K(x) for x in h['t'][:2])) for h in J['hat'] if h['t'] and len(h['t']) >= 2 and h['f'] <= g < h['b']}
    by = collections.Counter(); tot = collections.Counter()
    for k, v in pairs.items():
        lat = sorted(p[0] for p in v)[len(v)//2]; lon = sorted(p[1] for p in v)[len(v)//2]
        r = bolge(lat, lon); tot[r] += 1
        if k not in var:
            by[r] += 1; eksik_rows.append((yil, r, k[0], k[1], len(v), round(lat, 2), round(lon, 2)))
    res[yil] = (len(pairs), len(pairs) - sum(by.values()), tot, by)

regs = sorted({r for v in res.values() for r in v[2]})
print('yil cift hatli eksik')
for y, v in res.items(): print(y, v[0], v[1], v[0]-v[1])
print('--- eksik / toplam, bolge x yil')
print('bolge|' + '|'.join(str(y) for y in YILLAR))
for r in regs: print(r + '|' + '|'.join(f'{res[y][3][r]}/{res[y][2][r]}' for y in YILLAR))
with open(OUT, 'w', encoding='utf-8') as fh:
    fh.write('yil\tbolge\ta\tb\tkenar\tlat\tlon\n')
    for r in sorted(eksik_rows, key=lambda r: (r[1], -r[0], -r[4])): fh.write('\t'.join(map(str, r)) + '\n')
print('eksik satir', len(eksik_rows))
