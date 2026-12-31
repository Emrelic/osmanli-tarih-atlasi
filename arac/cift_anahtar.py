# -*- coding: utf-8 -*-
"""Aynı JS nesnesinde iki kez yazılmış anahtarları bulur (elle yazılan data/*.js).

Vaka (30.12.2026): Amsterdam kaydında `isg:` iki kez yazılıydı. JS'te son yazılan
kazanır, ilk metin sessizce kaybolur; `node --check` ve denetle bunu görmez.

    py arac/cift_anahtar.py [--kok <depo kökü>] [--tsv]   # yalnız okur
    py arac/cift_anahtar.py --duzelt                      # güvenli sınıfları onarır
    py arac/cift_anahtar.py --sina                        # aracı iki yönde sınar

Çıkış: 0 temiz · 1 bulgu var · 2 ölçülemedi (dosya ayrıştırılamadı ya da hiç dosya yok).

Sınıflar ve --duzelt davranışı:
  AYNI    iki değer aynı              -> ilki silinir
  BOS     ilk değer boş dize, son dolu -> ilki silinir (geçerli değer değişmez)
  METIN   kaynak/neden/ic_not* farklı -> " · " ile birleşir (biri ötekini içeriyorsa uzunu kalır)
  LISTE   odak_yer/taraflar/etiket    -> son (bugün geçerli olan) kalır, ilki ic_not'a yazılır
  ELLE    başka her alan              -> DOKUNULMAZ, listelenir
"""
import argparse
import glob
import json
import os
import re
import sys

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
URETILMIS = re.compile(r"^(paket_|ceviri_|devirler|donem_|donemler|petek_govde|dolgu|bolge_pencere|kaynakca)"
                       r"|_harita|_parca|_ust\.js$|_on\.js$")
METIN = re.compile(r"^(kaynak|neden|not|ic_not\w*)$")
LISTE = {"odak_yer", "taraflar", "etiket"}
_DIZE = r'"(?:[^"\\]|\\.)*"|\'(?:[^\'\\]|\\.)*\'|`(?:[^`\\]|\\.)*`'
_PARCA = re.compile(r"//[^\n]*|/\*.*?\*/|(?P<dize>" + _DIZE + r")|(?P<ad>[^\W\d][\w$]*)|(?P<im>[{}\[\](),])", re.S)
_IKINOKTA = re.compile(r"\s*:")


class Ayrisamadi(Exception):
    pass


def ayristir(s):
    """Her nesne için [(anahtar, anahtar başı, değer başı, değer sonu)] listesi."""
    nesneler, yigin = [], []

    def kapat(son):
        n = yigin[-1]
        if n["tur"] == "{" and n["acik"]:
            a = n["acik"]
            n["ozellik"].append((a[0], a[1], a[2], son))
            n["acik"] = None

    for m in _PARCA.finditer(s):
        im = m.group("im")
        if im:
            if im in "{[(":
                if yigin:
                    yigin[-1]["bekle"] = False
                yigin.append({"tur": im, "bekle": im == "{", "acik": None, "ozellik": [], "bas": m.start()})
            elif im in "}])":
                if not yigin or {"{": "}", "[": "]", "(": ")"}[yigin[-1]["tur"]] != im:
                    raise Ayrisamadi("eşleşmeyen '%s' (satır %d)" % (im, s.count("\n", 0, m.start()) + 1))
                kapat(m.start())
                n = yigin.pop()
                if n["tur"] == "{" and n["ozellik"]:
                    nesneler.append((n["bas"], n["ozellik"]))
            elif yigin and yigin[-1]["tur"] == "{":
                kapat(m.start())
                yigin[-1]["bekle"] = True
            continue
        if (m.group("dize") or m.group("ad")) and yigin and yigin[-1]["bekle"]:
            k = _IKINOKTA.match(s, m.end())
            if k:
                ad = m.group("ad") or dize(m.group("dize"))
                yigin[-1]["acik"] = (ad, m.start(), k.end())
            yigin[-1]["bekle"] = False
    if yigin:
        raise Ayrisamadi("kapanmamış '%s'" % yigin[-1]["tur"])
    return nesneler


def dize(ham):
    """Tek dize değişmezini çözer; dize değilse None."""
    ham = ham.strip()
    if not re.fullmatch(_DIZE, ham, re.S):
        return None
    if ham[0] == '"':
        try:
            return json.loads(ham, strict=False)
        except ValueError:
            return None
    ic = ham[1:-1]
    if ham[0] == "`" and "${" in ic:
        return None
    if re.search(r"\\[^\\'\"`]", ic):
        return None
    return re.sub(r"\\(.)", r"\1", ic)


def temiz(ham):
    """Değerden sondaki/baştaki yorum ve boşluk dışında kalan metin."""
    return ham.strip()


def liste_metni(ham):
    """Dizi metni; harf harf dağılmış dize ("R", "o", "m", "a") yeniden birleşir."""
    try:
        d = json.loads(ham)
    except ValueError:
        return re.sub(r"\s+", " ", temiz(ham)).replace('"', "'")
    c, kos = [], ""
    for x in d:
        if len(str(x)) == 1:
            kos += x
        else:
            c += [kos] if kos else []
            kos = ""
            c.append(str(x))
    c += [kos] if kos else []
    return "[" + ", ".join("'%s'" % x for x in c) + "]"


def sinif(ad, a, b):
    if temiz(a) == temiz(b) or (dize(a) is not None and dize(a) == dize(b)):
        return "AYNI"
    if (dize(a) == "" or temiz(a) == "[]") and temiz(b):
        return "BOS"
    if METIN.match(ad) and dize(a) is not None and dize(b) is not None:
        return "METIN"
    if ad in LISTE and temiz(a).startswith("["):
        return "LISTE"
    return "ELLE"


def bul(s):
    """[(sınıf, anahtar, ilk özellik, son özellik, nesne özellikleri, nesne başı)]"""
    c = []
    for bas, oz in ayristir(s):
        gor = {}
        for p in oz:
            if p[0] in gor:
                q = gor[p[0]]
                c.append((sinif(p[0], s[q[2]:q[3]], s[p[2]:p[3]]), p[0], q, p, oz, bas))
            gor[p[0]] = p
    return c


def _yorumlu(ham):
    return bool(re.search(r"//|/\*", re.sub(_DIZE, "", ham, flags=re.S)))


def onar(s):
    """Güvenli sınıfları onarır; her turda bir değişiklik, sonra yeniden ayrıştırır."""
    sayac = {}
    while True:
        # sondan başa: baştaki konumlar bozulmasın; nesne başına tek değişiklik
        is_, dokunulan = [], []
        for snf, ad, q, p, oz, bas in bul(s):
            if snf == "ELLE" or _yorumlu(s[q[1]:q[3]]) or _yorumlu(s[p[2]:p[3]]):
                continue
            if any(not (oz[-1][3] <= x or bas >= y) for x, y in dokunulan):
                continue
            dokunulan.append((bas, oz[-1][3]))
            is_.append((snf, ad, q, p, oz, bas))
        if not is_:
            return s, sayac
        for snf, ad, q, p, oz, bas in sorted(is_, key=lambda x: -x[5]):
            a, b = s[q[2]:q[3]], s[p[2]:p[3]]
            degisim = [(q[1], s.index(",", q[3]) + 1, "")]   # ilk kopya + virgülü
            if snf == "METIN":
                da, db = dize(a), dize(b)
                y = db if da in db else da if db in da else da + " · " + db
                degisim.append((p[2], p[3], json.dumps(y, ensure_ascii=False)))
            elif snf == "LISTE":
                not_ = "ÇİFT ANAHTAR (cift_anahtar.py): eski `%s` %s; geçerli olan sonraki yazımdır" % (
                    ad, liste_metni(a))
                n = [x for x in oz if x[0] == "ic_not"]
                if n:
                    dn = dize(s[n[-1][2]:n[-1][3]])
                    if dn is None:
                        continue
                    degisim.append((n[-1][2], n[-1][3], json.dumps(dn + " · " + not_, ensure_ascii=False)))
                else:
                    degisim.append((p[3], p[3], ',"ic_not":' + json.dumps(not_, ensure_ascii=False)))
            for x, y, z in sorted(degisim, reverse=True):
                s = s[:x] + z + s[y:]
            sayac[snf] = sayac.get(snf, 0) + 1


def sina():
    kotu = []

    def bekle(ad, k):
        if not k:
            kotu.append(ad)
    temizler = ['window.X = [{a:1,b:{a:2}},{a:3}];', 'window.X=[{"kaynak":"x, kaynak: y","neden":"z"}]; // a:1,a:2',
                "window.X=[{a:'it\\'s, a: b', b:`q`}];"]
    for t in temizler:
        bekle("temiz veride bulgu: " + t, not bul(t))
    v = 'window.X=[{ad:"A",kaynak:"bir",f:"1",kaynak:"iki"},{"d":"x","d":"y"},{odak_yer:["P"],t:"1",odak_yer:["R"]},{n:1,n:1},{y:"",y:"Z"},{d:[],d:[1]},{y:"Z",y:""},{taraflar:["R","o","x-y"],taraflar:"Ro"}];'
    bekle("sınıflar", sorted(x[0] for x in bul(v)) == ["AYNI", "BOS", "BOS", "ELLE", "ELLE", "LISTE", "LISTE", "METIN"])
    y, _ = onar(v)
    bekle("birleşmiş metin", '"bir · iki"' in y)
    bekle("ELLE dokunuldu", '"d":"x","d":"y"' in y)
    bekle("liste son kalmalı", 'odak_yer:["R"]' in y and "['P']" in y)
    bekle("boş dize", '{y:"Z"}' in y and '{y:"Z",y:""}' in y)
    bekle("dağılmış dize", "['Ro', 'x-y']" in y)
    bekle("onarım sonrası yalnız ELLE", [x[0] for x in bul(y)] == ["ELLE", "ELLE"])
    u, _ = onar('[{kaynak:"a",kaynak:"b",kaynak:"c"}]')
    bekle("üçlü", u == '[{kaynak:"a · b · c"}]')
    w, _ = onar('[{kaynak:"a",\n// arada, yorum: x\nt:1,kaynak:"b"}]')
    bekle("yorumlu ara", "// arada, yorum: x" in w and '"a · b"' in w)
    for b in ['[{a:1]', '[{a:1}']:
        try:
            ayristir(b)
            kotu.append("bozuk girdi geçti: " + b)
        except Ayrisamadi:
            pass
    for k in kotu:
        print("✗", k)
    print("sınama:", "HATALI" if kotu else "iki yönde geçti")
    return 1 if kotu else 0


def main():
    p = argparse.ArgumentParser()
    p.add_argument("--kok", default=KOK)
    p.add_argument("--tsv", action="store_true")
    p.add_argument("--duzelt", action="store_true")
    p.add_argument("--sina", action="store_true")
    a = p.parse_args()
    if a.sina:
        return sina()
    yollar = [y for y in sorted(glob.glob(os.path.join(a.kok, "data", "*.js")))
              if not URETILMIS.search(os.path.basename(y))]
    if not yollar:
        print("ÖLÇÜLEMEDİ: data/*.js bulunamadı")
        return 2
    toplam, olculemedi = {}, 0
    for y in yollar:
        ad = os.path.basename(y)
        with open(y, encoding="utf-8", newline="") as f:
            s = f.read()
        try:
            if a.duzelt and bul(s):
                yeni, n = onar(s)
                if yeni != s:
                    with open(y, "w", encoding="utf-8", newline="") as f:
                        f.write(yeni)
                    print("onarıldı", ad, n)
                    s = yeni
            for snf, k, q, r, oz, bas in bul(s):
                toplam[(snf, k)] = toplam.get((snf, k), 0) + 1
                if a.tsv:
                    kim = [dize(s[x[2]:x[3]]) for x in oz if x[0] in ("kimlik", "ad", "id", "f")][:1]
                    print("\t".join([snf, ad, str(s.count("\n", 0, r[1]) + 1), str(kim[0] if kim else "-"), k] +
                                    [re.sub(r"\s+", " ", s[x[2]:x[3]]).strip()[:160] for x in (q, r)]))
        except Ayrisamadi as e:
            olculemedi += 1
            print("ÖLÇÜLEMEDİ", ad, e)
    for (snf, k), n in sorted(toplam.items(), key=lambda x: (x[0][0], -x[1])):
        print("%-6s %-14s %d" % (snf, k, n))
    print("%d dosya, %d çift anahtar, %d ölçülemedi" % (len(yollar), sum(toplam.values()), olculemedi))
    return 2 if olculemedi else 1 if toplam else 0


if __name__ == "__main__":
    sys.exit(main())
