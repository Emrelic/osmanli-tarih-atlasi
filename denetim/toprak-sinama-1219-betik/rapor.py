import json, collections, random
SP = '/private/tmp/claude-501/s/101842544830/scratchpad/'
R = json.load(open(SP + 'sonuc.json'))
# (kimlik, t, b, kapsam, devlet, sinif, alt, yerlesim)
ISIM = {
    'yansimis': 'yansımış', 'kosu-bekliyor': 'koşu bekliyor',
    'yok': 'haritada karşılığı yok (kayıp)', 'taraf-uymuyor': 'taraf uyuşmuyor',
    'yil-belirsiz': 'yıl-hassasiyetli belirsiz', 'olculemedi': 'ölçülemedi',
    'yansimis-zayif': 'yansımış-zayıf (yalnız taraf kolu, yer teyidi yok)'}
SIRA = list(ISIM)
tsv = ['kimlik\ttarih\tdevlet\tsinif\talt_sinif\tkapsam\tyerlesim\tbaslik']
for k, t, b, kap, dv, s, alt, y in R:
    tsv.append('\t'.join([k, t, dv or '', ISIM[s], alt, kap or '-', ';'.join(y or []), (b or '').replace('\t', ' ')[:110]]))
open('denetim/TOPRAK-HARITA-SINAMA-1219.tsv', 'w', encoding='utf8').write('\n'.join(tsv) + '\n')
random.seed(1219)
md = []
md.append('# Toprak maddeleri ↔ harita sınaması (19 Aralık 2026)\n')
md.append('Yöntem ve sınırlar: sonda. Ölçüm betiği modelsiz (Python + Node); veriye YAZILMADI. '
          'Evren: etiketinde `toprak-kazanc|toprak-kayip|toprak-kaybi` ya da `tur`/`k` ana türü `toprak-degisimi` olan maddeler, '
          'kimlikle tekilleştirilmiş: **%d madde**.\n' % len(R))
def tablo(filtre, ad):
    c = collections.Counter(s for k, t, b, kap, dv, s, a, y in R if filtre(kap))
    n = sum(c.values())
    md.append('\n### %s (n=%d)\n\n| sınıf | madde | yüzde |\n|---|---|---|' % (ad, n))
    for s in SIRA:
        md.append('| %s | %d | %.1f |' % (ISIM[s], c.get(s, 0), 100 * c.get(s, 0) / max(n, 1)))
md.append('## Sınıf tabloları')
tablo(lambda kap: kap == 'ic', 'Parça 1 — Osmanlı çekirdeği (kapsam:"ic")')
tablo(lambda kap: kap == 'dis', 'Parça 2 — yabancı (kapsam:"dis")')
tablo(lambda kap: kap == '', 'Parça 3 — kapsamsız (KRONOLOJI_* / künye gömülü)')
tablo(lambda kap: True, 'Toplam')
md.append('\n### Alt sınıf (neden) dökümü\n\n| sınıf | alt sınıf | madde |\n|---|---|---|')
for (s, a), n in sorted(collections.Counter((s, a) for k, t, b, kap, dv, s, a, y in R).items(), key=lambda x: (SIRA.index(x[0][0]), -x[1])):
    md.append('| %s | %s | %d |' % (ISIM[s], a, n))
md.append('\n## Sınıf başına 10 örnek (kimlik · gün · devlet · başlık · alt sınıf)\n')
for s in SIRA:
    ks = [r for r in R if r[5] == s]
    ks_ic = [r for r in ks if r[3] == 'ic']
    ornek = random.sample(ks_ic, min(5, len(ks_ic))) + random.sample([r for r in ks if r[3] != 'ic'], min(5, len([r for r in ks if r[3] != 'ic'])))
    md.append('\n### %s (5 ic + 5 dış/kapsamsız)\n' % ISIM[s])
    for k, t, b, kap, dv, _, a, y in ornek:
        md.append('- `%s` · %s · %s · %s — %s · _%s_' % (k, t, dv or '-', kap or '-', (b or '')[:90], a))
open('/private/tmp/claude-501/s/101842544830/scratchpad/md_ust.md', 'w').write('\n'.join(md))
ornekler = {s: [r for r in R if r[5] == s and r[3] == 'ic'][:0] for s in SIRA}
print(open(SP + 'md_ust.md').read()[:2500])
