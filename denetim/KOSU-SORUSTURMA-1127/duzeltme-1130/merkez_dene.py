# -*- coding: utf-8 -*-
"""Merkez kuralı istisnası sınaması (motor koşturmadan, gerçek girdiyle).
Kullanım: py merkez_dene.py <uret_petek.py> <arac dizini>
`_merkez_disi` (ve yardımcıları) dosyadan ast ile çıkarılır; YERLER motorla aynı biçimde kurulur
(girdi.yukle + s:d → harita: anahtarı). Sahne dışı küme yaklaşık: kur > gün ya da bit ≤ gün
(motorun `_kusatilmis` ve sahipli-kur ayrıntısı YOK)."""
import ast, os, sys, time
up, arac = sys.argv[1], sys.argv[2]
sys.path.insert(0, arac)
import girdi, gun
from renkler import BOYALAR
src = open(up, encoding="utf-8").read()
fn = {d.name: ast.get_source_segment(src, d) for d in ast.parse(src).body if isinstance(d, ast.FunctionDef)}
ha = {k["id"]: k["harita"] for k in girdi.oku_devletler() if k.get("id") and k.get("harita")}
Y = girdi.yukle(sessiz=True)
for y in Y:
    for a_, d_ in girdi.VARSAYILAN.items():
        y.setdefault(a_, [] if d_ == [] else d_)
    for sp in y["s"]:
        if sp["d"] not in BOYALAR and ha.get(sp["d"]) in BOYALAR:
            sp["d"] = ha[sp["d"]]
_G = {}
gn = lambda s: _G[s] if s in _G else _G.setdefault(s, gun.gun(s))


def ns_kur(istisna):
    ns = dict(YERLER=Y, gn=gn, MERKEZ_KURALI="1", MERKEZ_K0=True, MERKEZ_ISTISNA=istisna,
              MERKEZ_ESIT=os.environ.get("MOTOR_MERKEZ_ESIT", "hepsi"),
              _mo_gunu=lambda g: False)
    for ad in ("_merkez_degil", "_kademe", "_merkez_disi"):
        if ad in fn:
            exec(fn[ad], ns)
    if "_MERKEZ_DISI_TUM" in src:
        ns["_MERKEZ_DISI_TUM"] = None
        ns["_MERKEZ_ISTISNA_SAYAC"] = {"gun": 0, "devlet_gun": 0, "nokta_gun": 0}
    return ns


def sahne_disi(g):
    n = gn(g)
    return frozenset(i for i, y in enumerate(Y)
                     if (y.get("kur") and gn(y["kur"]) > n) or (y.get("bit") and gn(y["bit"]) <= n))


def sahip(y, n):
    if any(gn(d["f"]) <= n < gn(d["t"]) for d in y["d"] + y["v"]):
        return "OSMANLI"
    return next((sp["d"] for sp in y["s"] if gn(sp["f"]) <= n < gn(sp["t"])), None)


def merkezler(ns, g, did):
    sd = sahne_disi(g)
    try:
        md = ns["_merkez_disi"](g, sd)
    except TypeError:
        md = ns["_merkez_disi"](g)
    n = gn(g)
    return [Y[i]["ad"] for i, y in enumerate(Y) if i not in sd and sahip(y, n) == did and i not in md]


HEDEF = {"arnavutluk-iskenderbey": "1450-01-01", "cemisgezek-beyligi": "1300-01-01", "ceneviz": "1300-01-01",
         "esrefogullari": "1300-01-01", "fezzan": "1560-01-01", "haciemir": "1400-01-01",
         "hurmuz-sultanligi": "1300-01-01", "idrisi-asir": "1920-01-01", "libya-fransiz-fizan": "1945-01-01",
         "mahra-sultanligi": "1600-01-01", "samtshe-atabegligi": "1500-01-01", "taceddin": "1400-01-01",
         "karadag": "1700-01-01", "urdun-emirligi": "1923-01-01", "yemen": "1300-01-01"}
eski, yeni = ns_kur(False), ns_kur(True)
if os.environ.get("HATA_AYIKLA"):
    _d, _g = os.environ["HATA_AYIKLA"].split(",")
    n = gn(_g)
    sd = sahne_disi(_g)
    for i, y in enumerate(Y):
        if sahip(y, n) == _d:
            print("  ", y["ad"], "k", y.get("k"), "sahne_disi", i in sd, "kur", y.get("kur"), "bit", y.get("bit"))
if "_merkez_degil" not in fn:           # eski dosya: istisna yok
    yeni = None
print("%-24s %-11s %-40s %s" % ("devlet", "gün", "ESKİ merkez", "YENİ merkez"))
for d, g in HEDEF.items():
    e = merkezler(eski, g, d)
    yy = merkezler(yeni, g, d) if yeni else ["(istisna yok)"]
    print("%-24s %-11s %-40s %s" % (d, g, (", ".join(e) or "YOK")[:40], ", ".join(yy) or "YOK"))
if yeni:
    # genel etki: örnek günlerde istisna alan devletler
    t = time.time()
    etk = {}
    gunler = ["%d-01-01" % y for y in range(1281, 1924, 25)]
    for g in gunler:
        sd = sahne_disi(g)
        a, b = eski["_merkez_disi"](g, sd), yeni["_merkez_disi"](g, sd)
        n = gn(g)
        for i in a - b:
            etk.setdefault(sahip(Y[i], n), set()).add(g[:4])
    print("\nörnek %d günde (25 yılda bir) istisna alan devlet: %d · çağrı başına %.1f ms" % (
        len(gunler), len(etk), (time.time() - t) / len(gunler) / 2 * 1000))
    for d in sorted(etk):
        print("  %-28s %s" % (d, " ".join(sorted(etk[d]))))
