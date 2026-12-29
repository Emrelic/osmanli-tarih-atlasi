# -*- coding: utf-8 -*-
"""Devir bayraklarının kutu sınaması: aynı kutu, aynı gün, bayrak kapalı/açık; toprak kimden kime geçti.

  python3 denetim/ARAC-DEVIR-KUTU-3012.py <ağaç> <çıktı dizini> <ad> <x0,y0,x1,y1> <GÜN,GÜN,…> [bayraklar.txt]

<ağaç>: içinde arac/ data/ veri-kaynak/ (DEM'ler dahil) olan AYRI kopya. Motor veri dosyası yazdığı için
çalışma ağacında koşturulmaz. Bayraklar koşunun `bayraklar.txt`inden okunur (varsayılan: Koşu 1228).
Yalnız A katmanı (petek + devir); dolgu, sınır kısıtı ve Değişmezler ölçülmez. Kutu kenarı tam koşudan farklıdır.
Çıktı: <dizin>/<ad>.json, <ad>.pkl (gün → kip → {sahip: geometri}), <ad>.log
"""
import os, subprocess, sys, time

AG, CIK, AD, KUTU, GUNLER = sys.argv[1:6]
BAY = sys.argv[6] if len(sys.argv) > 6 else os.path.expanduser("~/atlas-kosu-1228.noindex/bayraklar.txt")
AG, CIK = os.path.abspath(AG), os.path.abspath(CIK)
sys.path.insert(0, os.path.join(AG, "arac"))
import motor_esitlik as me  # noqa: E402

src = me.kesit_uret(os.path.join(AG, "arac", "uret_petek.py"), KUTU, None)
OLC = r'''
import json as _jo, pickle as _pk
def _dk_sahip(y, g):
    if any(gn(p["f"]) <= gn(g) < gn(p["t"]) for k in ("d", "v") for p in y[k]): return "OSMANLI"
    d = next((p["d"] for p in y["s"] if gn(p["f"]) <= gn(g) < gn(p["t"])), None)
    return None if d == "__BOSLUK__" else d
_IC = [i for i in range(len(YERLER)) if BOLGE.contains(noktalar[i])]
_BB = BOLGE.bounds
_ORTA = box(_BB[0] + 1.5, _BB[1] + 1.5, _BB[2] - 1.5, _BB[3] - 1.5)   # kenar şeridi ölçülmez
def _dk_olc(g):
    dv = devir_kumesi(g); pe = petek_epok(g); top = {}
    for j, y in enumerate(YERLER):
        if j in dv or pe[j] is None or pe[j].is_empty: continue
        top.setdefault(_dk_sahip(y, g), []).append(pe[j])
    v = {k: poligonal(unary_union(x).buffer(0)) for k, x in top.items()}
    bos = v.pop(None, None)
    return dv, pe, v
_JS, _PK = {}, {}
for _g in os.environ["DK_GUN"].split(","):
    _son = {}
    for _kip, _b, _m in (("once", False, False), ("bit", True, False), ("kucuk", False, True), ("ikisi", True, True)):
        if gn(_g) < gn(MO_SINIR) and _kip in ("bit", "ikisi"): continue      # 1281 öncesi: bit zaten koşulsuz
        if gn(_g) >= gn(MO_SINIR) and _kip in ("kucuk", "ikisi"): continue   # merkez kuralı yalnız 1281 öncesi
        globals()["MOTOR_BIT_DEVIR"], globals()["MERKEZ_AYNI_SAHIP"] = _b, _m
        _DEVIR_EZBER._d.clear()
        _t = time.time(); _son[_kip] = _dk_olc(_g); print("  DK", _g, _kip, "devir", len(_son[_kip][0]), "%.0f sn" % (time.time() - _t), flush=True)
    for _u, _kim, _pay in sorted(globals().get("_BIT_PAY", {}).get(_g, []), key=lambda z: -z[2]):
        print("  DK-PAY", _g, "%.2f" % _pay, _kim, ", ".join(YERLER[_i]["ad"] for _i in _u if _i in _IC)[:160])
    _d0, _p0, _v0 = _son["once"]; _PK[_g] = {k: x[2] for k, x in _son.items()}; _JS[_g] = {}
    _dolu0 = unary_union(list(_v0.values())) if _v0 else Polygon()
    _JS[_g]["bos_once_km2"] = round(_ham_km2(poligonal(KARA.intersection(_ORTA).difference(_dolu0))))
    for _kip, (_d1, _p1, _v1) in _son.items():
        if _kip == "once": continue
        _dolu1 = unary_union(list(_v1.values())) if _v1 else Polygon()
        _mat = {}
        for _b, _gb in _v1.items():
            _q = poligonal(_gb.intersection(_ORTA)); _y = _ham_km2(poligonal(_q.difference(_dolu0)))
            if _y >= 1: _mat["(boş) → %s" % _b] = round(_y)
            for _a, _ga in _v0.items():
                if _a != _b and _ga.intersects(_q):
                    _y = _ham_km2(poligonal(_q.intersection(_ga)))
                    if _y >= 1: _mat["%s → %s" % (_a, _b)] = round(_y)
        for _a, _ga in _v0.items():
            _y = _ham_km2(poligonal(_ga.intersection(_ORTA).difference(_dolu1)))
            if _y >= 1: _mat["%s → (boş)" % _a] = round(_y)
        _nok = []
        for _i in sorted(set(_d0) ^ set(_d1)):
            if _i not in _IC or _p0[_i] is None and _p1[_i] is None: continue
            _yer = YERLER[_i]; _c = PETEK_D[_i]
            _al = sorted(((round(_ham_km2(poligonal(_c.intersection(_x)))), _k) for _k, _x in _v1.items() if _x.intersects(_c)), reverse=True)
            _es = sorted(((round(_ham_km2(poligonal(_c.intersection(_x)))), _k) for _k, _x in _v0.items() if _x.intersects(_c)), reverse=True)
            _nok.append({"ad": _yer["ad"], "k": _yer.get("k"), "lat": _yer["lat"], "lon": _yer["lon"], "sahip": _dk_sahip(_yer, _g), "bit": _yer.get("bit"), "bos": _yer.get("bos"),
                         "petek_km2": round(_ham_km2(_c)), "once": [x for x in _es if x[0] > 0][:4], "sonra": [x for x in _al if x[0] > 0][:4]})
        _JS[_g][_kip] = {"bos_sonra_km2": round(_ham_km2(poligonal(KARA.intersection(_ORTA).difference(_dolu1)))),
                         "gecis_km2": dict(sorted(_mat.items(), key=lambda z: -z[1])), "nokta": sorted(_nok, key=lambda z: -z["petek_km2"])}
        print("  DK-SONUC", _g, _kip, "boş", _JS[_g]["bos_once_km2"], "→", _JS[_g][_kip]["bos_sonra_km2"], list(_JS[_g][_kip]["gecis_km2"].items())[:6], flush=True)
    _jo.dump(_JS, open(os.environ["DK_CIK"] + ".json", "w"), ensure_ascii=False, indent=1)
    _pk.dump(_PK, open(os.environ["DK_CIK"] + ".pkl", "wb"))
sys.exit(0)
'''
capa = "# ⚠️ KUŞATILMIŞLIK DEVİRLERİ ADIYLA VE EPOKUYLA YAZILIR"
assert src.count(capa) == 1
src = src.replace(capa, OLC + "\n" + capa)
kes = os.path.join(AG, "arac", "_sinav_%s.py" % AD)
with open(kes, "w", encoding="utf-8") as f:
    f.write("__file__ = %r\n" % os.path.join(AG, "arac", "uret_petek.py") + src)
env = {k: v for k, v in os.environ.items() if not k.startswith(("MOTOR_", "DOLGU_"))}
with open(BAY) as f:
    for l in f:
        k, _, v = l.strip().partition("=")
        if k.startswith("MOTOR_"):
            env[k] = v
for k in ("onb", "devam", "tmp"):
    os.makedirs(os.path.join(CIK, k + "_" + AD), exist_ok=True)
env.update(MOTOR_ONBELLEK_DIZIN=os.path.join(CIK, "onb_" + AD), MOTOR_DEVAM_DIZIN=os.path.join(CIK, "devam_" + AD),
           MOTOR_DEVAM="0", TMPDIR=os.path.join(CIK, "tmp_" + AD), MOTOR_CANLI_LOG=os.path.join(CIK, AD + ".canli.log"),
           DK_CIK=os.path.join(CIK, AD), DK_GUN=GUNLER, PYTHONPATH=os.path.join(AG, "arac"), OMP_NUM_THREADS="2")
t = time.time()
with open(os.path.join(CIK, AD + ".log"), "w") as f:
    r = subprocess.run(["nice", "-n", "10", sys.executable, "-u", kes], cwd=AG, env=env, stdout=f, stderr=subprocess.STDOUT)
print(AD, "çıkış", r.returncode, round(time.time() - t), "sn")
sys.exit(r.returncode)
