# -*- coding: utf-8 -*-
"""CShapes olay listesi (harita_olay_eslestir.py ciktisi) + gwcode->atlas esleme + yakin kronoloji maddeleri -> TSV.
Kullanim: python3 -I arac/cshapes_olay_liste.py <olay_tum.json> <kron.json> <esleme.tsv> <cikti.tsv> <baslangic> <bitis>
Yalniz olcut/liste; CShapes geometrisi yazilmaz. Dilim: baslangic <= gun <= bitis (YYYY-MM-DD).
"""
import json, sys, datetime

ol, kr, es, cik, lo, hi = sys.argv[1:7]
olay = json.load(open(ol))['olaylar']
kron = json.load(open(kr))
rows = []
for l in open(es, encoding='utf8').read().split('\n')[1:]:
    if l:
        rows.append(l.split('\t'))
kron.sort(key=lambda x: x['t'])


def esle(kod, gun, tur):
    # olusum/sinir-degisimi: gun'de baslayan kayit; bitis: gun'de biten kayit
    for r in rows:
        if r[0] == str(kod) and ((tur != 'bitis' and r[2] == gun) or (tur == 'bitis' and r[3] == gun)):
            return r
    return None


def yakin(gun, n=30):
    g = datetime.date.fromisoformat(gun)
    a, b = (g - datetime.timedelta(days=n)).isoformat(), (g + datetime.timedelta(days=n)).isoformat()
    return [k for k in kron if a <= k['t'][:10] <= b]


out = ['gun\ttur\tcshapes_ulke\tgwcode\tfark_km2\tdurum\tatlas_harita_anahtari\tatlas_kunye\tkron_madde_sayisi(+-30g)\tyakin_maddeler(t|devlet|b)']
n = 0
for o in sorted(olay, key=lambda x: x['gun']):
    if not (lo <= o['gun'] <= hi):
        continue
    r = esle(o['kod'], o['gun'], o['tur'])
    y = yakin(o['gun'])
    ym = ' ;; '.join('%s|%s|%s' % (k['t'][:10], k.get('devlet') or '', (k.get('b') or '')[:60]) for k in y[:4])
    out.append('\t'.join([o['gun'], o['tur'], o['ulke'], str(o['kod']), str(o.get('fark_km2', '')), r[4] if r else '?', r[5] if r else '', r[6] if r else '', str(len(y)), ym]))
    n += 1
open(cik, 'w', encoding='utf8').write('\n'.join(out) + '\n')
print(n, 'olay ->', cik)
