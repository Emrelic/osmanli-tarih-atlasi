import json, random, sys, re
sys.path.insert(0, 'arac')
import girdi
SP = '/private/tmp/claude-501/s/101842544830/scratchpad/'
R = json.load(open(SP + 'sonuc.json'))
Y = {y['ad']: y for y in girdi.yukle(sessiz=True)}
M = {}
for m in json.load(open(SP + 'maddeler.json')):
    M[m['kimlik'] or m['kaynak_dosya']] = m
random.seed(7)
out = []
for s in ('yansimis', 'kosu-bekliyor', 'yok', 'taraf-uymuyor', 'yil-belirsiz'):
    havuz = [r for r in R if r[5] == s and r[7] and re.match(r'^\d{4}-', r[1]) and r[1] >= '1281']
    ic = [r for r in havuz if r[3] == 'ic']
    dis = [r for r in havuz if r[3] != 'ic']
    sec = random.sample(ic, min(14, len(ic))) + random.sample(dis, min(26 - min(14, len(ic)), len(dis)))
    for r in sec[:24]:
        ad = r[7][0]
        y = Y.get(ad)
        if not y: continue
        out.append({'sinif': s, 'kimlik': r[0], 't': r[1], 'b': r[2][:70], 'ad': ad, 'lat': y['lat'], 'lon': y['lon'], 'kapsam': r[3]})
json.dump(out, open(SP + 'ornek.json', 'w'), ensure_ascii=False)
import collections
print(collections.Counter(o['sinif'] for o in out))
