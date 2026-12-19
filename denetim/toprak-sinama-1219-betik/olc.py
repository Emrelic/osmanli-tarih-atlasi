import json, re, sys, bisect, collections
sys.path.insert(0, 'arac')
import girdi

SP = '/private/tmp/claude-501/s/101842544830/scratchpad/'
PENCERE = 30

def gun(s):
    m = re.match(r'^(-?\d{1,4})-(\d\d)-(\d\d)', s or '')
    if not m:
        return None
    y, mo, d = int(m[1]), int(m[2]), int(m[3])
    y -= mo <= 2
    era = (y if y >= 0 else y - 399) // 400
    yoe = y - era * 400
    doy = (153 * (mo + (-3 if mo > 2 else 9)) + 2) // 5 + d - 1
    doe = yoe * 365 + yoe // 4 - yoe // 100 + doy
    return era * 146097 + doe - 719468

def norm(s):
    import unicodedata
    s = (s or '').replace('İ', 'i').replace('I', 'i').replace('ı', 'i')
    s = unicodedata.normalize('NFKD', s.lower())
    return ''.join(c for c in s if not unicodedata.combining(c)).strip()

def kok(ad):
    return norm(re.sub(r'\s*\(.*?\)', '', ad or ''))

# ---- kaynak (yerlesimler) olay cizelgesi ----
Y = girdi.yukle(sessiz=True)
def sahip_fn(y):
    per = []
    for p in y.get('isg') or []: per.append((3, p['f'], p['t'], p.get('d') or 'isgal'))
    for p in y.get('d') or []: per.append((2, p['f'], p['t'], 'osmanli'))
    for p in y.get('v') or []: per.append((2, p['f'], p['t'], 'osmanli-tabi'))
    for p in y.get('s') or []: per.append((1, p['f'], p['t'], p.get('d') or '?'))
    per = [(pr, gun(f), gun(t), d) for pr, f, t, d in per if gun(f) is not None and gun(t) is not None]
    def sahip(g):
        best = None
        for pr, f, t, d in per:
            if f <= g < t and (best is None or pr > best[0]):
                best = (pr, d)
        return best[1] if best else None
    sinirlar = sorted({x for pr, f, t, d in per for x in (f, t)})
    return sahip, sinirlar

OLAY_S = {}          # ad -> [(g, eski, yeni)]
for y in Y:
    sahip, sn = sahip_fn(y)
    ev = []
    for g in sn:
        a, b = sahip(g - 1), sahip(g)
        if a != b:
            ev.append((g, a, b))
    if ev:
        OLAY_S.setdefault(y['ad'], []).extend(ev)
AD_KOK = collections.defaultdict(set)
for y in Y:
    AD_KOK[kok(y['ad'])].add(y['ad'])
    AD_KOK[norm(y['ad'])].add(y['ad'])
# taraf indeksi: id -> sirali [(g, ad, eski, yeni)]
TARAF_IDX = collections.defaultdict(list)
for ad, ev in OLAY_S.items():
    for g, a, b in ev:
        for k in (a, b):
            if k:
                TARAF_IDX[k].append((g, ad, a, b))
for k in TARAF_IDX:
    TARAF_IDX[k].sort()
TARAF_G = {k: [x[0] for x in v] for k, v in TARAF_IDX.items()}

# ---- uretilmis harita (DONEMLER) ----
L = open('data/donemler.js', encoding='utf8').read().split('\n')
D = json.loads(next(l for l in L if l.startswith('window.DONEMLER = '))[len('window.DONEMLER = '):].rstrip(';'))
P = json.loads(next(l for l in L if l.startswith('window.PETEKLER = '))[len('window.PETEKLER = '):].rstrip(';'))
PET_AD = collections.defaultdict(list)
for i, p in enumerate(P):
    PET_AD[p['a']].append(i)
D.sort(key=lambda d: d['f'])
# petek durumu: her donemde {idx: durum}; ayni durum=Osmanli(o)/tabi(v)/renk(h)
OLAY_H = collections.defaultdict(list)   # idx -> [(g, eski, yeni)]
cur = set()
for d in D:
    g = gun(d['f'])
    for i in d.get('e') or []:
        if i not in cur: OLAY_H[i].append((g, None, 'O'))
    for i in d.get('c') or []:
        if i in cur: OLAY_H[i].append((g, 'O', None))
    cur |= set(d.get('e') or []); cur -= set(d.get('c') or [])
DH = {a: [(gun(f), gun(t)) for f, t in pr] for a, pr in json.load(open('/private/tmp/claude-501/s/101842544830/dh.json'))}
DH_SINIR = {a: {x for p in pr for x in p if x is not None} for a, pr in DH.items()}
D_SINIR = {gun(d['f']) for d in D}
def yansir(ad, g, a, b):
    for k in (a, b):
        if k == 'osmanli':
            if any(abs(e[0] - g) <= 1 for e in OLAY_H_AD.get(ad, [])): return True
        elif k == 'osmanli-tabi':
            if any((g + o) in D_SINIR for o in (-1, 0, 1)): return True
        elif k and k in DH_SINIR:
            if any(abs(x - g) <= 1 for x in DH_SINIR[k]): return True
    return False
OLAY_H_AD = {}
for ad, idxs in PET_AD.items():
    ev = sorted(e for i in idxs for e in OLAY_H.get(i, []))
    if ev:
        OLAY_H_AD[ad] = ev

# ---- maddeler ----
M = json.load(open(SP + 'maddeler.json'))

def liste(v):
    if not v: return []
    return v if isinstance(v, list) else [x.strip() for x in re.split(r'[;,]', str(v)) if x.strip()]

def yerlesimler(m):
    adaylar = []
    if m['yer_id']: adaylar.append(m['yer_id'])
    adaylar += liste(m['odak_yer'])
    adaylar += liste(m['yer'])
    out = set()
    for a in adaylar:
        for k in (kok(a), norm(a)):
            if k in AD_KOK:
                out |= AD_KOK[k]
    return out

def pencere_olay(ev, g0, g1):
    return [e for e in ev if g0 <= e[0] <= g1]

def sinif(m):
    t = m['t']
    g = gun(t)
    if g is None:
        return 'olculemedi', 'tarih okunamadi', {}
    yil_only = bool(re.match(r'^-?\d{1,4}$', (m['gun'] or '').strip())) or (t.endswith('-01-01') and not re.search(r'[A-Za-zÇĞİÖŞÜçğıöşü]', (m['gun'] or '')) and not re.search(r'\d{1,2}[./-]\d', (m['gun'] or '')) and (m['gun'] or '').strip() != '' and bool(re.match(r'^-?\d{1,4}\s*(\(.*\))?$', (m['gun'] or '').strip())))
    g0, g1 = (g, g + 364) if yil_only else (g - PENCERE, g + PENCERE)
    taraf = set(liste(m['taraflar'])) | set(liste(m['devletler'])) | ({m['devlet']} if m['devlet'] else set())
    if 'osmanli' in taraf:
        taraf.add('osmanli-tabi')
    ys = yerlesimler(m)
    bilgi = {'yerlesim': sorted(ys)[:3], 'yil_only': yil_only}
    if ys:
        evS = [(a,) + e for a in ys for e in pencere_olay(OLAY_S.get(a, []), g0, g1)]
        evH = [e for e in evS if yansir(*e)]
        kol = 'yer'
    elif taraf:
        evS = []
        for k in taraf:
            gs = TARAF_G.get(k)
            if not gs: continue
            i0, i1 = bisect.bisect_left(gs, g0), bisect.bisect_right(gs, g1)
            evS += [(x[1], x[0], x[2], x[3]) for x in TARAF_IDX[k][i0:i1]]
        evH = [e for e in evS if yansir(*e)]
        kol = 'taraf'
    else:
        return 'olculemedi', 'ne yerlesim ne taraf', bilgi
    bilgi['kol'] = kol
    bilgi['evS'] = len(evS)
    bilgi['evH'] = None if evH is None else len(evH)
    def taraf_uyar(ev):
        if not taraf: return True
        return any((e[2] in taraf) or (e[3] in taraf) for e in ev)
    # yon (yalniz Osmanli tek tarafli, yonu belli)
    yonlu = None
    et = set(m['etiket'])
    if taraf == {'osmanli', 'osmanli-tabi'} or (m['devlet'] == 'osmanli' and not taraf - {'osmanli', 'osmanli-tabi'}):
        if 'toprak-kazanc' in et and not (et & {'toprak-kayip', 'toprak-kaybi'}): yonlu = 'kazanc'
        if (et & {'toprak-kayip', 'toprak-kaybi'}) and 'toprak-kazanc' not in et: yonlu = 'kayip'
    def yon_ok(ev):
        if not yonlu: return True
        if yonlu == 'kazanc': return any(e[3] in ('osmanli', 'osmanli-tabi') for e in ev)
        return any(e[2] in ('osmanli', 'osmanli-tabi') for e in ev)
    if yil_only:
        bilgi['yil_alt'] = 'yil-icinde-kirilma-var' if evS else 'yil-icinde-kirilma-yok'
        return 'yil-belirsiz', bilgi['yil_alt'], bilgi
    if not evS and not evH:
        return 'yok', kol + ':kirilma-yok', bilgi
    kanit = evS if evS else evH
    if not taraf_uyar(kanit):
        return 'taraf-uymuyor', kol + ':taraf', bilgi
    if not yon_ok(kanit):
        return 'taraf-uymuyor', kol + ':yon(' + yonlu + ')', bilgi
    if kol == 'yer':
        if evH:
            return 'yansimis', 'yer:uretilmis-harita', bilgi
        return 'kosu-bekliyor', 'yer:yalniz-kaynak', bilgi
    return 'yansimis-zayif', 'taraf-kolu:kaynak-kirilma(yer-teyidi-yok)', bilgi

sonuc = []
for m in M:
    s, alt, b = sinif(m)
    sonuc.append((m, s, alt, b))
json.dump([(m['kimlik'] or m['kaynak_dosya'], m['t'], m['b'], m['kapsam'], m['devlet'] or ','.join(liste(m['taraflar'])), s, alt, b.get('yerlesim'))
           for m, s, alt, b in sonuc], open(SP + 'sonuc.json', 'w'), ensure_ascii=False)
c = collections.Counter(s for _, s, _, _ in sonuc)
print(c)
for kap in ('ic', 'dis', ''):
    print('kapsam', repr(kap), collections.Counter(s for m, s, _, _ in sonuc if m['kapsam'] == kap))
print(collections.Counter(a for _, _, a, _ in sonuc).most_common(30))
print('OLAY_S ad', len(OLAY_S), 'OLAY_H ad', len(OLAY_H_AD), 'PET', len(P), 'D', len(D))
