# -*- coding: utf-8 -*-
"""CShapes 2.0 gwcode kaydi -> atlas harita anahtari (DEVLET_HARITA id) + kunye id'leri esleme tablosu.

YALNIZ OKUR / OLCUM YARDIMCISI (modelsiz). CShapes (CC BY-NC-SA 4.0) yalniz OLCUT: bu betik ciktisina
yalniz gwcode, ad, baslangic/bitis gunu ve atlas anahtari yazilir; geometri YAZILMAZ.

Kullanim:
  python3 -I arac/cshapes_eslesme.py <CShapes-2.0.geojson> <devletler_harita.js> <cikti.tsv> [--ozet]
Gerek: data/devletler.js (kunye), devletler_harita.js (arac/kodla.py coz-c ile acilmis; yalniz dnm okunur).

Yontem (yari otomatik):
 1) Her CShapes kaydi icin [max(f,1886), min(t,2000-12-30)] araliginda 5 ornek gun.
 2) Aday anahtarlar: ELLE tablosu (OVR: gw -> izinli anahtar listesi) varsa o; yoksa baskent<->dnm.c merkezi en yakin 3 anahtar (<=600 km).
 3) Kayit icin anahtar = ornek gunlerde dnm'i en cok aktif olan izinli anahtar (esitlikte baskente yakin).
 4) Kunye idleri: devletler.js'te (harita||id)==anahtar ve kaydin araligiyla kesisen kunyeler.
 durum: ELLE (OVR'den) | OTO (en yakin, <=300 km ve ikincisinden belirgin yakin) | YAKIN (otomatik ama belirsiz — gozden gecir)
        | BOS (atlasta aktif anahtar yok) | ATLAS-DISI (kayit 2000 sonrasi) | OSMANLI-CEKIRDEK
"""
import re, sys, json, math, datetime, subprocess, os

TMAX = '2000-12-30'

# gwcode -> izinli atlas anahtarlari (DEVLET_HARITA id). Elle: kaynak = atlasin kendi anahtar listesi + devletin ardil zinciri.
OVR = {
    2: ['abd'], 3: ['abd'], 4: ['hawaii-kralligi', 'abd'], 6: ['abd', 'danimarka-bati-hint'],
    20: ['kanada'], 21: ['newfoundland-dominyonu', 'newfoundland-komisyon-hukumeti'],
    31: ['bahama-ingiliz', 'bahamalar'], 40: ['kuba', 'kuba-cumhuriyeti'], 52: ['trinidad-tobago-ingiliz', 'trinidad-tobago'],
    53: ['barbados'], 110: ['ingiliz-guyanasi', 'guyana'], 115: ['hollanda-guyanasi', 'surinam'],
    155: ['sili-cumhuriyeti'], 160: ['arjantin-cumhuriyeti'], 140: ['brezilya-imparatorlugu', 'brezilya-cumhuriyeti'],
    200: ['ingiltere'], 205: ['irlanda-serbest-devlet'], 220: ['fransa-cumhuriyet'],
    255: ['almanya', 'almanya-birlesik'], 260: ['almanya-federal-cumhuriyeti-bati', 'almanya-birlesik'],
    265: ['almanya-demokratik-cumhuriyeti'], 290: ['polonya'], 291: ['danzig-serbest-sehri'],
    300: ['avusturya', 'macaristan-habsburg'], 305: ['avusturya', 'avusturya-cumhuriyet', 'avusturya-ikinci-cumhuriyet'],
    310: ['macaristan-habsburg', 'macaristan-naiplik'], 315: ['cekoslovakya', 'bohemya-moravya-protektorasi'],
    316: ['cekya'], 317: ['slovakya', 'slovakya-cumhuriyeti'], 325: ['italya'], 339: ['arnavutluk-bagimsiz', 'arnavutluk', 'arnavutluk-halk-cumhuriyeti'],
    340: ['sirbistan-kralligi', 'sirbistan-prensligi'], 345: ['yugoslavya'], 355: ['bulgaristan-prensligi', 'bulgaristan-kralligi', 'bulgaristan'],
    360: ['romanya-kralligi', 'romanya'], 365: ['rusya', 'rusya-gecici-hukumet', 'sovyet-rusya'], 375: ['finlandiya'],
    380: ['isvec'], 385: ['norvec'], 390: ['danimarka'], 395: ['izlanda-norvec-danimarka', 'izlanda'], 402: ['yesilburun'],
    404: ['portekiz-gine', 'gine-bissau'], 411: ['ekvator-ginesi'], 420: ['gambiya'], 430: ['fransiz-bati-afrika'],
    432: ['fransiz-bati-afrika', 'mali-federasyonu', 'mali'], 433: ['fransiz-bati-afrika', 'senegal'], 434: ['fransiz-bati-afrika', 'dahomey-benin'],
    435: ['fransiz-bati-afrika', 'moritanya'], 436: ['fransiz-bati-afrika', 'nijer'], 437: ['fransiz-bati-afrika', 'fildisi-sahili'],
    438: ['fransiz-bati-afrika', 'gine'], 439: ['fransiz-bati-afrika', 'yukari-volta-burkina'], 452: ['ingiliz-altin-kiyisi', 'gana'],
    460: ['alman-togo'], 461: ['fransiz-togo', 'togo'], 462: ['ingiliz-togoland'], 470: ['alman-kamerun'], 471: ['kamerun', 'fransiz-ekvator-afrikasi'],
    472: ['ingiliz-kamerun'], 475: ['ingiliz-nijerya', 'nijerya'], 481: ['fransiz-ekvator-afrikasi', 'gabon'], 482: ['fransiz-ekvator-afrikasi', 'orta-afrika-cumhuriyeti'],
    483: ['fransiz-ekvator-afrikasi', 'cad'], 484: ['fransiz-ekvator-afrikasi', 'kongo-brazzaville'],
    490: ['kongo-serbest-devleti', 'belcika-kongo', 'kongo-kinsasa'], 500: ['ingiliz-uganda-himayesi', 'uganda'],
    501: ['kenya'], 510: ['alman-dogu-afrikasi', 'tanganika', 'tanzanya'], 511: ['zengibar-bagimsiz-sultanlik', 'zengibar-halk-cumhuriyeti'],
    515: ['belcika-kongo', 'ruanda', 'burundi'], 516: ['burundi-krallik', 'burundi-cumhuriyeti'], 517: ['ruanda-cumhuriyeti'],
    520: ['somali-cumhuriyeti', 'italyan-somali'], 521: ['somaliland-1960'], 530: ['habesistan', 'italyan-dogu-afrikasi'], 531: ['eritre', 'eritre-federasyon', 'eritre-ingiliz-askeri-idaresi'],
    540: ['portekiz-angola', 'angola'], 541: ['portekiz-mozambik', 'mozambik'], 550: ['rodezya-nyasaland-federasyonu'], 551: ['ingiliz-kuzey-rodezya', 'zambiya'],
    552: ['ingiliz-guney-rodezya', 'rodezya-udi', 'zimbabve-rodezya', 'zimbabve'], 553: ['malavi'], 560: ['guney-afrika-cumhuriyeti'],
    561: ['cape-kolonisi'], 565: ['alman-guneybati-afrikasi', 'guneybati-afrika-mandasi', 'namibya'], 571: ['botsvana'],
    572: ['svaziland', 'svazi', 'ingiliz-svaziland'], 580: ['madagaskar', 'merina'], 585: ['fransa-cumhuriyet'], 590: ['ingiliz-mauritius', 'morityus'],
    600: ['fas'], 602: ['fas-ispanyol-himayesi'], 615: ['cezayir'], 616: ['tunus-beyligi-fransiz', 'tunus'], 620: ['libya-krallik', 'libya-cumhuriyet-cemahiriye'],
    625: ['ingiliz-sudani', 'sudan-cumhuriyeti'], 630: ['kacar', 'iran'], 645: ['irak-kralligi'], 651: ['misir-sultanligi', 'misir-kralligi'], 652: ['suriye-lubnan-mandasi', 'suriye-cumhuriyeti-1946', 'suriye-arap-cumhuriyeti'],
    660: ['lubnan-cumhuriyeti', 'suriye-lubnan-mandasi'], 663: ['urdun-emirligi'], 665: ['filistin-mandasi'], 666: ['israil-devleti'],
    670: ['suudi-arabistan'], 678: ['yemen-zeydi', 'yemen-arap-cumhuriyeti', 'yemen-cumhuriyeti'], 680: ['guney-yemen'],
    690: ['kuveyt'], 694: ['katar'], 696: ['trucial-states', 'birlesik-arap-emirlikleri'], 698: ['umman-ic-imamlik', 'umman'],
    700: ['afganistan'], 701: ['turkmenistan'], 702: ['tacikistan'], 703: ['kirgizistan'], 704: ['ozbekistan'], 705: ['kazakistan'],
    710: ['cin-cumhuriyeti', 'cin-halk-cumhuriyeti'], 711: ['tibet-ganden-phodrang'], 712: ['mogolistan', 'mogolistan-halk-cumhuriyeti'],
    713: ['japon-tayvani', 'cin-cumhuriyeti'], 730: ['joseon', 'japon-kore'], 731: ['kuzey-kore'], 732: ['guney-kore'],
    740: ['meiji-japonya'], 750: ['ingiliz-hindistani', 'hindistan-cumhuriyeti'], 770: ['pakistan'], 771: ['banglades'],
    775: ['ingiliz-burma', 'myanmar-birmanya'], 780: ['ingiliz-seylan', 'sri-lanka'], 781: ['maldivler-sultanligi', 'maldivler-cumhuriyeti'],
    790: ['nepal'], 800: ['siyam-chakri'], 811: ['kamboc-kralligi'], 812: ['laos-kralligi', 'laos-demokratik-halk-cumhuriyeti'],
    815: ['fransiz-cinhindi'], 816: ['vietnam-dc'], 817: ['guney-vietnam'], 820: ['ingiliz-malaya', 'malaya-birligi'],
    830: ['singapur', 'singapur-kolonisi'], 835: ['brunei-sultanligi'], 840: ['ispanyol-filipinler', 'amerikan-filipinleri', 'filipinler-cumhuriyeti'],
    850: ['hollanda-dogu-hint', 'endonezya-cumhuriyeti'], 860: ['endonezya-dogu-timor'], 900: ['avustralya'], 910: ['papua-yeni-gine'],
    920: ['yeni-zelanda'], 950: ['fiji-kolonisi', 'fiji'], 640: ['tbmm-turkiye'],
}
# HAVVA 15.12 (MACAIR emri, Dalga 9-12 kapsama B-HAVVA-1215-8): 1886-1920 BOS eslemeleri ve Kibris duzeltmesi.
# Degerler atlas KUNYE id'leridir (cogu somurge kunyesinde harita=metropol, kendi dnm anahtari yok);
# main() bunlar icin etkinligi kunyenin f/t omrunden okur (durum ELLE-KUNYE). Kunye/BOYALAR yazilmadi.
OVR_EK = {
    352: ['kibris-ingiliz', 'kibris-ingiliz-kolonisi', 'kibris-cumhuriyeti', 'kktc', 'kibris-turk-federe-devleti'],  # YAKIN Lubnan/Israil hatasi
    420: ['gambiya-kolonisi', 'ingiliz-gambiya'], 430: ['fransiz-bati-afrika'], 434: ['dahomey', 'fransiz-bati-afrika'],
    435: ['moritanya-emirlikleri', 'fransiz-bati-afrika'], 437: ['fransiz-bati-afrika'], 460: ['alman-togo'],
    470: ['alman-kamerun'], 484: ['fransiz-ekvator-afrikasi'], 501: ['ingiliz-kenya-kolonisi'], 510: ['alman-dogu-afrikasi'],
    511: ['umman-zengibar'], 531: ['italyan-eritre'], 553: ['ingiliz-nyasaland'], 561: ['cape-ingiliz'],
    571: ['ingiliz-becuanaland'], 580: ['merina', 'madagaskar-fransiz'], 610: ['ispanyol-sahra'], 615: ['cezayir-fransiz'],
    620: ['trablusgarp-ocagi', 'italyan-libya'], 645: ['ingiliz-mezopotamya-idaresi'], 651: ['misir-kavalali', 'misir-sultanligi'],
    710: ['qing-hanedani'], 811: ['kamboc-kralligi'], 812: ['laos-kralliklari', 'fransiz-cinhindi'],
}
YERINE = {352}  # bu kodlarda OVR_EK eski listenin yerine gecer (eski aday yanlis)
for _gw, _ek in OVR_EK.items():
    OVR[_gw] = list(dict.fromkeys((_ek if _gw in YERINE else OVR.get(_gw, []) + _ek)))
OSMANLI_GW = {640}  # 1886-1920 Osmanli cekirdegi: DEVLET_HARITA disi (ana oyun)


def hav(a, b, c, d):
    p1, p2 = math.radians(b), math.radians(d)
    h = math.sin((p2 - p1) / 2) ** 2 + math.cos(p1) * math.cos(p2) * math.sin(math.radians(c - a) / 2) ** 2
    return 2 * 6371 * math.asin(math.sqrt(h))


def yukle_dnm(yol):
    s = open(yol, encoding='utf8').read()
    body = s[s.index('DEVLET_HARITA ='):]
    atl = {}
    for m in re.finditer(r'\{"id":"([^"]+)","ad":"((?:[^"\\]|\\.)*)","renk":"[^"]*","dnm":\[(.*?)\]\}(?=,\{"id"|\])', body, flags=re.S):
        L = []
        for suf in (']}]', ']'):
            try:
                L = json.loads('[' + m.group(3) + suf)
                break
            except Exception:
                pass
        atl[m.group(1)] = [(e['f'], e['t'], e['c'][0], e['c'][1]) for e in L if 'c' in e]
    return atl


def kunyeler(base):
    js = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'cshapes_kunye_dok.js')
    out = subprocess.run(['node', js, os.path.join(base, 'data', 'devletler.js')], capture_output=True, text=True, check=True).stdout
    return json.loads(out)  # [{id,harita,f,t}]


def main():
    cs_yol, dh_yol, cikti = sys.argv[1:4]
    base = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    atl = yukle_dnm(dh_yol)
    kun = kunyeler(base)
    g = json.load(open(cs_yol))
    recs = []
    for x in g['features']:
        p = x['properties']
        recs.append(dict(gw=p['gwcode'], ad=p['cntry_name'], f='%04d-%02d-%02d' % (p['gwsyear'], p['gwsmonth'], p['gwsday']),
                         t='%04d-%02d-%02d' % (p['gweyear'], p['gwemonth'], p['gweday']), cx=p['caplong'], cy=p['caplat']))
    recs.sort(key=lambda r: (r['gw'], r['f']))
    sat = []
    sayac = {}
    for r in recs:
        lo, hi = max(r['f'], '1886-01-01'), min(r['t'], TMAX)
        if lo >= hi:
            r.update(durum='ATLAS-DISI', anahtar='', kunye='')
            sat.append(r)
            continue
        a, b = datetime.date.fromisoformat(lo), datetime.date.fromisoformat(hi)
        span = max(1, (b - a).days)
        gunler = [(a + datetime.timedelta(days=max(0, min(span - 1, k)))).isoformat() for k in (1, span // 4, span // 2, 3 * span // 4, span - 2)]
        izin = OVR.get(r['gw'])
        durum = 'ELLE'
        if izin is None:
            best = {}
            for gn in gunler:
                for k, dn in atl.items():
                    for f, t, c1, c2 in dn:
                        if f <= gn < t:
                            d = hav(r['cx'], r['cy'], c1, c2)
                            best[k] = min(best.get(k, 1e9), d)
                            break
            c = sorted((d, k) for k, d in best.items() if d <= 600)[:3]
            izin = [k for d, k in c]
            if c and c[0][0] <= 300 and (len(c) < 2 or c[1][0] > 1.6 * c[0][0] + 60):
                durum = 'OTO'
            else:
                durum = 'YAKIN'
        skor = []
        kid = {u['id']: u for u in kun}
        for k in izin:
            dn = atl.get(k)
            if not dn and k in kid:
                # kunye geri donusu: harita anahtari olmayan (somurge) kunye; etkinlik kunye omrunden
                u = kid[k]
                n = sum(1 for gn in gunler if u['f'] <= gn and (not u.get('t') or gn < u['t']))
                if n:
                    skor.append((-n, 1e8, k))
                    if durum == 'ELLE':
                        durum = 'ELLE-KUNYE'
                continue
            if not dn:
                continue
            n = sum(1 for gn in gunler if any(f <= gn < t for f, t, _, _ in dn))
            dmin = min([hav(r['cx'], r['cy'], c1, c2) for f, t, c1, c2 in dn if f < hi and t > lo] or [1e9])
            if n:
                skor.append((-n, dmin, k))
        skor.sort()
        if r['gw'] in OSMANLI_GW and not skor:
            r.update(durum='OSMANLI-CEKIRDEK', anahtar='', kunye='')
        elif not skor:
            r.update(durum='BOS', anahtar='', kunye='')
        else:
            tum = [k for n, d, k in skor]
            r.update(durum=durum, anahtar='|'.join(tum))
            kk = []
            for k in tum:
                for u in kun:
                    if ((u.get('harita') or u['id']) == k or u['id'] == k) and u['f'] < r['t'] and (not u.get('t') or u['t'] > r['f']):
                        kk.append(u['id'])
            r['kunye'] = '|'.join(dict.fromkeys(kk))
        sayac[r['durum']] = sayac.get(r['durum'], 0) + 1
        sat.append(r)
    with open(cikti, 'w', encoding='utf8') as fo:
        fo.write('gwcode\tcshapes_ad\tbaslangic\tbitis\tdurum\tatlas_harita_anahtari(ana|diger)\tatlas_kunye_idleri\n')
        for r in sat:
            fo.write('%s\t%s\t%s\t%s\t%s\t%s\t%s\n' % (r['gw'], r['ad'], r['f'], r['t'], r['durum'], r['anahtar'], r['kunye']))
    print(len(sat), 'kayit', sayac)


if __name__ == '__main__':
    main()
