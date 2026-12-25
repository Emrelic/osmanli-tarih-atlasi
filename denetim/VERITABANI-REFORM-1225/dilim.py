import re, json, gzip, sys, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
t = open('du.js').read()
ph = json.loads(re.search(r'window\.DOLGU_PARCA_HALKA = (\[.*?\]);\n', t, re.S).group(1))
d = json.loads(re.search(r'window\.DOLGU\s*=\s*(\[.*?\]);\n', t, re.S).group(1))
def yil(s):
    m = re.match(r'(-?\d+)-(\d+)', s)
    return int(m.group(1)) + (int(m.group(2)) - 1) / 12 if m else -99999
print('kayit', len(d), 'parca', len(ph), 'halka', max(max(p) for p in ph if p) + 1)
top = set(h for p in ph for h in p)
rows = [(yil(r['f']), yil(r['t']), set(h for i in r['p'] for h in ph[i])) for r in d]
def kume(a, b):
    s = set()
    for f, tt, hs in rows:
        if f < b and tt > a: s |= hs
    return s
def yaz(ad, a, b):
    s = kume(a, b)
    print(f'{ad}: halka {len(s)} = %{100*len(s)/len(top):.1f} ~ {46.2*len(s)/len(top):.1f} MB (gzip, halka basina esit boy varsayimi)')
yaz('1453 gunu', 1453.4, 1453.42)
yaz('1440-1460', 1440, 1460)
yaz('1400-1500', 1400, 1500)
yaz('1281-1923', 1281, 1923)
yaz('MO', -99999, 0); yaz('0-1281', 0, 1281); yaz('1923+', 1923, 9999)
