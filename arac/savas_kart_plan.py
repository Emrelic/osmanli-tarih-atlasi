#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Savaş maddeleri x ek okuma kartı ölçümü (modelsiz) — 14 Aralık 2026.
Kullanım: py arac/savas_kart_plan.py [--yaz denetim/SAVAS-KART-PLAN-1214.md] [--json]
ek_okuma_aday.py'nin yükleyicisini/eşlemesini yeniden kullanır."""
import argparse, json, os, re, sys
from collections import Counter, defaultdict
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import ek_okuma_aday as E

SAVAS_TUR = {'savas-hikayesi', 'sebep-sonuc'}
RE_DISLA = re.compile(r'Antlaşması|Anlaşması|Kongresi|Fermanı|Muahedesi', re.I)


DUZEY_AD = {1: '1 genel savaş (üst kart)', 2: '2 meydan muharebesi', 3: '3 küçük çatışma/kuşatma/sefer'}
RE_GENEL = re.compile(r'(Yüz Yıl|Otuz Yıl|Yedi Yıl|Dünya Savaş|Napolyon Savaş|Veraset Savaş|Haçlı|Savaşı\'?(nın)? (başlaması|başladı|sona erdi|sonu)|Savaşı başladı|savaş ilan|Savaşlar[ıi]|İç Savaş|Savaşı\b.*(başladı|başlangıcı))', re.I)
RE_MEYDAN = re.compile(r'(Muharebesi|Meydan|Deniz (Savaşı|Zaferi)|Bozgunu|Hezimeti|Zaferi|Savaşı)')


def duzey(b):
    if RE_GENEL.search(b):
        return 1
    if RE_MEYDAN.search(b) and not re.search(r'Kuşatma|Baskın|Çıkarma|Sefer', b):
        return 2
    return 3


RE_SAVAS_DEGIL = re.compile(r'savaş ilan|savaşa girdi|ilanı|suikast|ültimatom|seferberlik ilan', re.I)
DALGA = {  # ad: (düzeyler, onem kümesi)
    'D1': ({1}, {4, 5}), 'D2': ({2}, {5}), 'D3': ({2}, {4}),
}


def dalga_listesi(tek, ad):
    dz, on = DALGA[ad]
    ok, elenen = [], []
    for s in tek:
        if s['duzey'] in dz and s.get('onem') in on:
            (elenen if RE_SAVAS_DEGIL.search(s['b']) else ok).append(s)
    return ok, elenen


def savas_maddeleri(veri):
    gk = E.kart_gunleri(veri['kartlar'])
    out = []
    for g, ms in veri['kron'].items():
        sayi = defaultdict(int)
        for m in ms:
            sayi[E.gun_anahtari(m['t'])] += 1
        for m in ms:
            if not (E.RE_SAVAS.search(m['b']) or m.get('k') in E.SAVAS_K):
                continue
            if RE_DISLA.search(m['b']):
                continue
            ks = E.maddenin_kartlari(m, gk, sayi)
            out.append({'g': g, 't': m['t'], 'b': m['b'], 'onem': m.get('onem'), 'dunya': m.get('dunya'),
                        'kartli': bool(ks), 'savas_karti': any(c['tur'] in SAVAS_TUR for c in ks),
                        'kart_sayisi': len(ks), 'kart_turleri': sorted({c['tur'] for c in ks})})
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--yaz')
    ap.add_argument('--json', action='store_true')
    ap.add_argument('--ilk', type=int, default=60)
    ap.add_argument('--dalga', choices=sorted(DALGA))
    ap.add_argument('--dalga-cikti', default='dalga.json')
    a = ap.parse_args()
    veri = E.yukle()
    S = savas_maddeleri(veri)
    toplam = len(S)
    kartli = sum(s['kartli'] for s in S)
    sk = sum(s['savas_karti'] for s in S)
    kartsiz = [s for s in S if not s['savas_karti']]
    gor, tek = set(), []
    for s in sorted(kartsiz, key=lambda s: (-(s['onem'] or 0), -(s['dunya'] or 0), s['t'])):
        k = (s['t'][:10], E.trl(s['b']))
        if k in gor:
            continue
        gor.add(k)
        tek.append(s)
    for s in tek:
        s['duzey'] = duzey(s['b'])
    if a.dalga:
        ok, el = dalga_listesi(tek, a.dalga)
        json.dump({'is': ok, 'elenen': el}, open(a.dalga_cikti, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
        print(a.dalga, 'is', len(ok), 'elenen', len(el))
        return
    if a.json:
        print(json.dumps(tek, ensure_ascii=False))
        return
    osm = lambda s: bool(E.OSMANLI_RE.match(s['g']))
    L = ['# SAVAŞ KARTI PLANI (arac/savas_kart_plan.py, 14 Aralık 2026)', '',
         'Ölçüm: MAC, ağaç origin/main 66d83b36b. Savaş maddesi = başlık RE_SAVAS (Savaşı/Muharebesi/Kuşatması/Zaferi/Bozgunu/Hezimeti/Çıkarması/Seferi/Baskını) ya da k in {savas,fetih,kusatma,sefer}; antlaşma/kongre/ferman başlıkları dışlandı. Kart eşleme: gün + ad jetonu (ek_okuma_aday.maddenin_kartlari). etiket:["savas"] yükleyicide okunmuyor (yalnız k/tur).', '',
         '## Sayılar', '',
         '- Toplam savaş maddesi (dosya-satırı): **%d**; savaş kartı (savas-hikayesi/sebep-sonuc) olmayan tekil (gün+ad): **%d**' % (toplam, len(tek)),
         '- Herhangi kartı olan: %d · savas-hikayesi/sebep-sonuc kartı olan: %d · savaş kartı olmayan: %d' % (kartli, sk, len(kartsiz)),
         '- Osmanlı çekirdeği (OLAYLAR*): %d madde, bunun savaş kartsızı %d' % (sum(osm(s) for s in S), sum(osm(s) for s in kartsiz)), '']
    for s in tek:
        s['duzey'] = duzey(s['b'])
    L += ['## Üç düzey (başlık sezgisi, TAHMİN) x onem — kartsız tekil', '',
          '| düzey | onem 5 | onem 4 | onem 3 | onem<=2/yok | toplam |', '|---|---:|---:|---:|---:|---:|']
    for dz in (1, 2, 3):
        r = [s for s in tek if s['duzey'] == dz]
        n5 = sum(1 for s in r if s['onem'] == 5)
        n4 = sum(1 for s in r if s['onem'] == 4)
        n3 = sum(1 for s in r if s['onem'] == 3)
        L.append('| %s | %d | %d | %d | %d | %d |' % (DUZEY_AD[dz], n5, n4, n3, len(r) - n5 - n4 - n3, len(r)))
    L.append('')
    L += ['## Kartsız tekil savaşların onem dağılımı', '', '| onem | adet | dünya>=3 |', '|---|---:|---:|']
    c = Counter(s['onem'] for s in tek)
    cd = Counter(s['onem'] for s in tek if (s['dunya'] or 0) >= 3)
    for o in sorted(c, key=lambda x: -(x or 0)):
        L.append('| %s | %d | %d |' % (o, c[o], cd[o]))
    L += ['', '## Kronoloji kümesine (global) göre kartsız tekil savaş', '', '| global | adet | onem>=4 |', '|---|---:|---:|']
    cg = Counter(s['g'] for s in tek)
    c4 = Counter(s['g'] for s in tek if (s['onem'] or 0) >= 4)
    for g, n in cg.most_common(30):
        L.append('| %s | %d | %d |' % (g, n, c4[g]))
    L += ['', '## İlk %d aday (önem, dünya, tarih sırası)' % a.ilk, '',
          '| # | tarih | madde | küme | onem/dünya | mevcut kart |', '|---:|---|---|---|---|---|']
    for i, s in enumerate(tek[:a.ilk], 1):
        L.append('| %d | %s | %s | %s | %s/%s | %s |' % (i, s['t'][:10], s['b'][:70], s['g'], s['onem'], s['dunya'], ','.join(s['kart_turleri']) or '—'))
    out = '\n'.join(L) + '\n'
    if a.yaz:
        open(os.path.join(E.KOK, a.yaz), 'w', encoding='utf-8').write(out)
        print('yazıldı', a.yaz)
    else:
        print(out)


if __name__ == '__main__':
    main()
