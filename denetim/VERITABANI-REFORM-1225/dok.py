import json, re, os, collections
os.chdir(os.path.dirname(os.path.abspath(__file__)))
d = json.load(open('kay-telefon.json'))
print('perde:', (d['p'] or [])[:14])
g = collections.defaultdict(lambda: [0, 0, 0, 9e9, 0])
for n, t, a, b, dec in d['r']:
    p = re.sub(r'\?.*', '', n.replace('https://kronoatlas.com/', ''))
    if p.startswith('data/dilim/'):
        k = 'data/dilim/' + re.split(r'[_\-\d]', p[11:])[0]
    elif p.startswith('data/'):
        k = re.sub(r'[_\-]?\d+[a-z]*\.js$', '#.js', p)
    else:
        k = '/'.join(p.split('/')[:3])
    x = g[k]
    x[0] += 1; x[1] += t / 1e6; x[2] += dec / 1e6; x[3] = min(x[3], a); x[4] = max(x[4], b)
print('kume | adet | tel MB | acik MB | ilk-son sn')
for k, x in sorted(g.items(), key=lambda z: -z[1][1])[:24]:
    print(k, x[0], round(x[1], 1), round(x[2], 1), round(x[3] / 1e3), round(x[4] / 1e3))
print('toplam', round(sum(x[1] for x in g.values()), 1), round(sum(x[2] for x in g.values()), 1))
