import json,collections
SP='/private/tmp/claude-501/s/066746116904/scratchpad/'
R=json.load(open(SP+'metrik.json'))
IZG={376,336,337,355,377}; VERI={132,133,260,315,320,321,327,328,330,346,369,371,217,293,300,352,335,347,366,312,313}
S=collections.defaultdict(list); ic0=0; boyasiz=0
for r in R:
    n=r['n']; kw=r['kw']; boy=max(map(int,r['boy'])) if r['boy'] else 0
    if r['ic']==0: ic0+=1
    if 'boyasız' in r['sah']: boyasiz+=1
    if n in IZG: k='4 ızgara izi'
    elif n in VERI: k='5 veri/künye'
    elif r['sah'].startswith('boyasız') or ('bosluk' in kw and 'boyasız' in r['sah']): k='3 boşluk (tavan/dolgu)'
    elif r['ic']==0 and boy<=110: k='1 noktasız bölge bisektörü'
    else: k='2 sınır hattına dayanmama/taşma'
    S[k].append(n)
for k in sorted(S): print(k,len(S[k]),S[k])
print('toplam',len(R),'ic=0:',ic0,'boyasiz iceren:',boyasiz,'kod isteyen:',sum('kod' in r['kw'] for r in R))
