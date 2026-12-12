#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Ek okuma kartı TESPİT SİSTEMİ (modelsiz) — 12 Aralık 2026.

Kronoloji maddelerini okur, mevcut ek okuma kartlarıyla (data/ekokuma*.js + merak*.js;
`olay:["YYYY-MM-DD|ad"]` / `baglanti:` / `t`) günden eşler, her madde için ADAY kart listesi çıkarır.
Model yok: anahtar kelime + özel ad sezgisi. Aday = "yazılabilir olabilir"; yazmadan önce
kaynak aranır, kart EK-OKUMA.md kurallarına göre (kesinlik:, 2-4 cümle kisa, 900 krk tavan) yazılır.

Aday türleri:
  kisi (kimdir) · yer · savas (savaş/olay hikâyesi) · antlasma · tartisma (tartışma/rivayet)
  · nesne-teknik (YENİ: maddede geçen somut nesne/teknoloji — Haliç zinciri, Rum ateşi, Şahi topu…)

Kullanım:
  py arac/ek_okuma_aday.py --kapsam [--yaz denetim/EK-OKUMA-KAPSAM-1212.md]   # dosya bazlı kapsam tablosu
  py arac/ek_okuma_aday.py --global OLAYLAR_EK --gun 1453-04-01..1453-06-30 [--hepsi] [--json]
  py arac/ek_okuma_aday.py --osmanli --kartsiz        # Osmanlı çekirdeği (OLAYLAR, OLAYLAR_EK<n>) kartsız maddeler
Gereken: node (arac/ek_okuma_yukle.js data/ yükler).
"""
import argparse, json, os, re, subprocess, sys
from collections import defaultdict

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OSMANLI_RE = re.compile(r'^OLAYLAR(_EK\d*)?$')   # Osmanlı çekirdek kronolojisi (app.js süzgeci ile uyumlu çekirdek)

def trl(s):
    return (s or '').replace('İ', 'i').replace('I', 'ı').lower()

def yukle():
    p = subprocess.run(['node', os.path.join(KOK, 'arac', 'ek_okuma_yukle.js'), os.path.join(KOK, 'data')],
                       capture_output=True, text=True, timeout=300)
    if p.returncode != 0:
        sys.exit('node yüklemesi başarısız: ' + p.stderr[:300])
    return json.loads(p.stdout)

# ── kart ↔ madde eşleme ────────────────────────────────────────────────────
def gun_anahtari(t):
    m = re.match(r'^(-?\d{3,4}-\d{2}-\d{2})', t or '')
    return m.group(1) if m else None

def kart_gunleri(kartlar):
    """gün → [(ad, kart)]; olay: girdileri 'gün|ad', baglanti: str/dict, t: gün."""
    gun = defaultdict(list)
    for c in kartlar:
        girdi = []
        for o in c['olay'] or []:
            if isinstance(o, str):
                g, _, ad = o.partition('|'); girdi.append((g.strip(), ad.strip()))
        b = c.get('baglanti')
        if isinstance(b, str): girdi.append((b.partition('|')[0].strip(), b.partition('|')[2].strip()))
        elif isinstance(b, list):
            for x in b:
                if isinstance(x, str): girdi.append((x.partition('|')[0].strip(), x.partition('|')[2].strip()))
        elif isinstance(b, dict) and b.get('gun'): girdi.append((b['gun'], b.get('ad', '')))
        if c.get('t'): girdi.append((c['t'], ''))
        for g, ad in girdi:
            k = gun_anahtari(g)
            if k: gun[k].append((ad, c))
    return gun

def jetonlar(s):
    return {w[:5] for w in re.findall(r"[\wçğıöşü]+", trl(s)) if len(w) >= 4}

def maddenin_kartlari(m, gun_kart, ayni_gun_sayisi):
    k = gun_anahtari(m['t'])
    if not k or k not in gun_kart: return []
    ml = jetonlar(m['b'] + ' ' + m.get('yer', '') + ' ' + m.get('kisiler', ''))
    out = []
    for ad, c in gun_kart[k]:
        if not ad or ayni_gun_sayisi.get(k, 1) <= 1 or (jetonlar(ad) & ml):
            out.append(c)
    return out

# ── aday çıkarımı ──────────────────────────────────────────────────────────
NESNE = [  # (kök, çok-kelimeli-özel mi)  — kök trl() ile eşleşir
    'zincir', 'topu', 'toplar', 'ateşi', 'mancınık', 'kuşatma kule', 'matbaa', 'barut', 'tüfek', 'humbara',
    'kadırga', 'kalyon', 'zırhlı', 'denizaltı', 'torpido', 'telgraf', 'demiryolu', 'şimendifer', 'köprüsü',
    'sikke', 'tuğra', 'kitabe', 'hançer', 'kılıç', 'kervansaray', 'tersane', 'fener',
    'ağır top', 'havan', 'balyemez', 'şahi', 'kuleleri', 'kulesi', 'sancağı', 'bayrağı', 'tahtı', 'taç',
    'harita', 'pusula', 'astrolab', 'rasathane', 'saat', 'yazma', 'mushaf', 'sefine', 'gemi', 'filo',
    'tank', 'uçak', 'zeplin', 'makineli', 'mayın', 'tabya', 'hendek', 'lağım',
]
NESNE_OZEL = {'rum ateşi', 'haliç zinciri', 'şahi topu', 'greek fire'}
KISI_UNVAN_ON = r'(?:Sultan|Kral|İmparator|Patrik|Papa|Kardinal|Şehzade|Despot|Dük|Kont|General|Amiral|Hâkan|Halife|Emir|Şeyh|Molla|Kaptan|Beylerbeyi|Vezir|Sadrazam)'
KISI_UNVAN_ARKA = r'(?:Paşa|Han|Bey|Şah|Sultan|Hatun|Çelebi|Efendi|Hoca|Dede|Ağa|Reis|Kaptan)'
AD = r"[A-ZÇĞİÖŞÜ][\wçğıöşüÇĞİÖŞÜ'’-]+"
RE_KISI_ON = re.compile(r'\b' + KISI_UNVAN_ON + r'\s+(' + AD + r'(?:\s+' + AD + r')?)')
RE_KISI_ARKA = re.compile(r'\b(' + AD + r'(?:\s+' + AD + r')?)\s+' + KISI_UNVAN_ARKA + r'\b')
RE_ROMA = re.compile(r'\b([IVX]{1,5}\.\s+' + AD + r')')
RE_YER = re.compile(r'\b(' + AD + r'(?:\s+' + AD + r')?)\s+(Kalesi|Surları|Boğazı|Adası|Körfezi|Limanı|Köprüsü|Sarayı|Camii|Manastırı|Kilisesi)\b')
RE_SAVAS = re.compile(r'(Savaşı|Muharebesi|Kuşatması|Zaferi|Meydan Muharebesi|Bozgunu|Hezimeti|Çıkarması|Seferi|Baskını)\b')
RE_ANTLASMA = re.compile(r'(Antlaşması|Anlaşması|Barışı|Sulhu|Muahedesi|Kongresi|Mukavelesi|Fermanı|Misakı)\b')
RIVAYET = re.compile(r'rivayet|söylenti|efsane|menkıb|iddia|tartışmal|kaynaklara göre|anlatılır|söylenir|hikâye|farklı sayı|değişir')
SAVAS_K = {'savas', 'fetih', 'kusatma', 'sefer'}
ANTLASMA_K = {'antlasma', 'barış', 'baris'}

def adaylar(m):
    """Bir maddeden (tür, ad, güven, dayanak) adayları — modelsiz."""
    b, d = m['b'], m.get('d') or ''
    metin = b + '. ' + d + ' ' + (m.get('kisiler') or '')
    out, goruldu = [], set()
    def ekle(tur, ad, guven, dayanak):
        a = (tur, trl(ad))
        if a in goruldu: return
        goruldu.add(a); out.append({'tur': tur, 'ad': ad, 'guven': guven, 'dayanak': dayanak})
    # savaş / antlaşma / tartışma: maddenin kendisi
    if RE_ANTLASMA.search(b) or (m.get('k') in ANTLASMA_K):
        ekle('antlasma', b, 'yüksek', 'başlık/kategori')
    if RE_SAVAS.search(b) or (m.get('k') in SAVAS_K):
        ekle('savas', b, 'yüksek', 'başlık/kategori')
    if RIVAYET.search(trl(d)):
        ekle('tartisma', b, 'orta', 'metinde: ' + RIVAYET.search(trl(d)).group(0))
    # kişi: kisiler alanı birincil, regex ikincil
    for p in re.split(r'[;,]', m.get('kisiler') or ''):
        riv = 'rivayet' in trl(p)
        ad = re.sub(r'\([^)]*\)', '', p).strip()
        if len(ad) >= 4 and ad[0].isupper():
            ekle('kisi', ad, 'orta' if riv else 'yüksek', 'kisiler alanı' + (' (rivayet işaretli)' if riv else ''))
    for rx in (RE_KISI_ON, RE_KISI_ARKA, RE_ROMA):
        for mm in rx.finditer(metin):
            ekle('kisi', mm.group(1).strip(), 'düşük', 'unvan/özel ad sezgisi')
    for mm in RE_YER.finditer(metin):
        ekle('yer', mm.group(1) + ' ' + mm.group(2), 'orta', 'yer adı sezgisi')
    # nesne-teknik: "Haliç zinciri", "Rum ateşi", "Şahi topu"…
    kelimeler = re.findall(r"[\wçğıöşüÇĞİÖŞÜ'’-]+", metin)
    low = [trl(w) for w in kelimeler]
    for i, w in enumerate(low):
        for kök in NESNE:
            kk = kök.strip()
            if ' ' in kk or not w.startswith(kk): continue
            onceki = kelimeler[i - 1] if i else ''
            ad = (onceki + ' ' + kelimeler[i]).strip() if onceki and onceki[0].isupper() and i else kelimeler[i]
            g = 'yüksek' if trl(ad) in NESNE_OZEL else ('orta' if onceki and onceki[0].isupper() else 'düşük')
            if g != 'düşük' or kk in ('zincir', 'matbaa', 'mancınık', 'tersane', 'humbara', 'astrolab', 'rasathane'):
                ekle('nesne-teknik', ad, g, 'nesne sözcüğü: ' + kk)
    for oz in NESNE_OZEL:
        j = trl(metin).find(oz)
        if j >= 0: ekle('nesne-teknik', metin[j:j + len(oz)], 'yüksek', 'bilinen nesne adı')
    return out

def butce(m):
    """Önerilen kart bütçesi — olayın önemiyle ölçeklenir (Emre, 12 Aralık 2026): sabit kota YOK.
    onem 5 + dünya ≥4 = dönüm noktası ~20 · onem 5 + dünya 3 = 4-6 · onem 5 = 3 · onem 4 (dünya ≥3) = 3 ·
    onem 4 = 2 · onem 3 = 1 · önemsiz (≤2 ya da alan yok) = 0. Üst sınırdır, hedef değil:
    'bahsetmeye değer mi' testi ve çer-çöp yasağı geçerli; aday yoksa kart yazılmaz."""
    o, d = m.get('onem'), m.get('dunya') or 0
    if o is None or o <= 2: return 0
    if o >= 5: return 20 if d >= 4 else (5 if d == 3 else 3)
    if o == 4: return 3 if d >= 3 else 2
    return 1

def var_mi(ad, tur, kartlar_havuzu):
    """Aday adı mevcut kart başlığında/kimliğinde geçiyor mu (mükerrer ön-tarama). Kişi: yalnız kimdir kartları."""
    ilk = [w[:5] for w in re.findall(r"[\wçğıöşü]+", trl(ad)) if len(w) >= 4]
    if not ilk: return []
    hav = [c for c in kartlar_havuzu if tur != 'kisi' or c['tur'] == 'kimdir']
    return [c['id'] for c in hav if all(w in trl((c['baslik'] or '') + ' ' + (c['id'] or '')) for w in ilk)][:3]

# ── komutlar ───────────────────────────────────────────────────────────────
def kapsam_tablosu(veri):
    gk = kart_gunleri(veri['kartlar'])
    satir, osm = [], [0, 0]
    for g, ms in veri['kron'].items():
        sayi = defaultdict(int)
        for m in ms: sayi[gun_anahtari(m['t'])] += 1
        kartli = turler = 0; tset = set()
        for m in ms:
            ks = maddenin_kartlari(m, gk, sayi)
            if ks: kartli += 1
            tset |= {c['tur'] for c in ks}
        satir.append((g, len(ms), kartli, len(tset)))
        if OSMANLI_RE.match(g): osm[0] += len(ms); osm[1] += kartli
    satir.sort(key=lambda x: (x[2] / x[1] if x[1] else 0, -x[1]))
    return satir, osm

def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--kapsam', action='store_true'); ap.add_argument('--yaz')
    ap.add_argument('--global', dest='glob'); ap.add_argument('--osmanli', action='store_true')
    ap.add_argument('--gun', help='YYYY-MM-DD..YYYY-MM-DD'); ap.add_argument('--hepsi', action='store_true', help='kartlı maddeleri de göster')
    ap.add_argument('--kartsiz', action='store_true', help='yalnız kartsız maddeler (varsayılan: --gun yoksa kartsız)')
    ap.add_argument('--onem-sirala', action='store_true', help='önem bütçesine göre: yalnız açığı (bütçe − mevcut kart) olan maddeler, açığı büyük olan önce')
    ap.add_argument('--json', action='store_true'); ap.add_argument('--en-az', default='düşük', choices=['düşük', 'orta', 'yüksek'])
    a = ap.parse_args()
    veri = yukle()
    if a.kapsam:
        satir, osm = kapsam_tablosu(veri)
        toplam = sum(s[1] for s in satir); kartli = sum(s[2] for s in satir)
        md = ['# EK OKUMA KAPSAM TABLOSU (arac/ek_okuma_aday.py --kapsam)', '',
              'Yöntem: data/*.js node vm\'de yüklendi; `t` alanlı kronoloji global\'leri (%d dosya, %d madde) ile EKOKUMA*/MERAK kartları (%d) gün+ad ile eşlendi. Yüklenemeyen: %d.' % (len(satir), toplam, len(veri['kartlar']), len(veri['hata'])),
              '**Osmanlı çekirdeği** (`OLAYLAR`, `OLAYLAR_EK<n>`): %d madde, %d kartlı (%%%.1f).' % (osm[0], osm[1], 100 * osm[1] / max(osm[0], 1)),
              'Genel: %d madde, %d kartlı (%%%.1f). Kartsız dosya: %d.' % (toplam, kartli, 100 * kartli / max(toplam, 1), sum(1 for s in satir if s[2] == 0)),
              '', '| global | madde | kartlı madde | kartlı/madde | tür |', '|---|---:|---:|---:|---:|']
        md += ['| %s | %d | %d | %.2f | %d |' % (g, n, k, k / n if n else 0, t) for g, n, k, t in satir]
        out = '\n'.join(md)
        if a.yaz: open(os.path.join(KOK, a.yaz), 'w', encoding='utf-8').write(out + '\n'); print('yazıldı:', a.yaz)
        else: print(out)
        return
    gk = kart_gunleri(veri['kartlar'])
    globs = [g for g in veri['kron'] if (OSMANLI_RE.match(g) if a.osmanli else g == a.glob)]
    if not globs: sys.exit('--global ya da --osmanli gerekli (ya da bulunamadı)')
    lo = hi = None
    if a.gun: lo, _, hi = a.gun.partition('..'); hi = hi or lo
    sira = {'düşük': 0, 'orta': 1, 'yüksek': 2}
    sonuc = []
    for g in globs:
        ms = veri['kron'][g]
        sayi = defaultdict(int)
        for m in ms: sayi[gun_anahtari(m['t'])] += 1
        for m in ms:
            k = gun_anahtari(m['t'])
            if lo and not (k and lo <= k <= hi): continue
            ks = maddenin_kartlari(m, gk, sayi)
            if ks and not a.hepsi and not lo and not a.onem_sirala: continue
            if ks and a.kartsiz: continue
            ad = [x for x in adaylar(m) if sira[x['guven']] >= sira[a.en_az]]
            for x in ad: x['var'] = var_mi(x['ad'], x['tur'], veri['kartlar'])
            ad.sort(key=lambda x: -sira[x['guven']])
            bt = butce(m)
            sonuc.append({'global': g, 'kimlik': m['kimlik'], 't': m['t'], 'b': m['b'], 'onem': m.get('onem'), 'dunya': m.get('dunya'),
                          'butce': bt, 'mevcut_sayi': len(ks), 'acik': max(bt - len(ks), 0),
                          'mevcut_kart': sorted({c['tur'] for c in ks}), 'adaylar': ad})
    if a.onem_sirala:
        sonuc = [r for r in sonuc if r['acik'] > 0]
        sonuc.sort(key=lambda r: (-r['acik'], r['t']))
    else:
        sonuc.sort(key=lambda r: r['t'])
    if a.json: print(json.dumps(sonuc, ensure_ascii=False, indent=1)); return
    for r in sonuc:
        print('%s  %s  [%s]  önem:%s/%s  bütçe:%d mevcut:%d açık:%d  kart:%s' % (r['t'], r['b'], r['global'], r['onem'], r['dunya'], r['butce'], r['mevcut_sayi'], r['acik'], ','.join(r['mevcut_kart']) or '—'))
        for x in r['adaylar']:
            print('    %-13s %-40s %-7s %s%s' % (x['tur'], x['ad'][:40], x['guven'], x['dayanak'], '  VAR:' + ','.join(x['var']) if x['var'] else ''))
    print('\n%d madde listelendi, %d aday.' % (len(sonuc), sum(len(r['adaylar']) for r in sonuc)))

if __name__ == '__main__':
    main()
