# -*- coding: utf-8 -*-
"""Motor bayraklarını BÜTÜN DÜNYADA, motorun kendi akışı içinde, birkaç günde sınar.

  python3 denetim/ARAC-BAYRAK-DUNYA-3112.py <ağaç> <çıktı dizini> <ad> <GÜN,GÜN,…> <bayraklar.txt> [EK=1,…]

Yöntem: motor yalnız verilen günlerde kırılma görsün diye yerleşim dönemleri (d/v/s/isg, kur, bit) ve hat
pencereleri BELLEKTE o günlere yuvarlanır: her günün sahipliği o günün gerçek sahipliğidir. Peteklerden dolguya
bütün aşamalar motorun kendisidir. Çıktı yazımından hemen önce durur; <ağaç> ayrı kopya olmalıdır.
Günlerden en az biri Osmanlı dönemi içinde olmalı (motor Osmanlı kırılmasız çalışmaz).
Çıktı: <dizin>/<ad>.pkl (govde, kirinti, bit, petek, dolgu.js yolu) ve <ad>.log
"""
import os, subprocess, sys, time

AG, CIK, AD, GUNLER, BAY = sys.argv[1:6]
EK = dict(x.split("=") for x in sys.argv[6].split(",")) if len(sys.argv) > 6 and sys.argv[6] else {}
AG, CIK = os.path.abspath(AG), os.path.abspath(CIK)
os.makedirs(CIK, exist_ok=True)
with open(os.path.join(AG, "arac", "uret_petek.py"), encoding="utf-8") as f:
    src = f.read()


def degis(a, b):
    global src
    assert src.count(a) == 1, (src.count(a), a)
    src = src.replace(a, b)


degis("YERLER = girdi.yukle()\n", '''YERLER = girdi.yukle()
import gun as _bg
_BG = os.environ["BD_GUN"].split(","); _BN = [_bg.gun(x) for x in _BG]; _BSON = "2099-01-01"
def _bd_yuvarla(d):            # d'ye eşit ya da sonraki ilk sınama günü
    n = _bg.gun(d)
    return next((g for g, k in zip(_BG, _BN) if k >= n), _BSON)
for _y in YERLER:
    for _al in ("d", "v", "s", "isg"):
        if not _y.get(_al): continue
        _yeni = []
        for _p in _y[_al]:
            _f, _t = _bd_yuvarla(_p["f"]), (_bd_yuvarla(_p["t"]) if _p.get("t") else _BSON)
            if _f == _t: continue
            _q = dict(_p, f=_f, t=_t)
            if _yeni and _yeni[-1]["t"] == _f and _al != "isg" and _yeni[-1].get("d") == _q.get("d") and _yeni[-1].get("kid") == _q.get("kid"):
                _yeni[-1]["t"] = _t
            else: _yeni.append(_q)
        _y[_al] = _yeni
    for _al in ("kur", "bit"):
        if _y.get(_al): _y[_al] = _bd_yuvarla(_y[_al])
_sk2 = []
for _r in _SK_HAM:
    _r["f"], _r["t"] = _bd_yuvarla(_sk_pad(_r.get("f") or "-9999")), _bd_yuvarla(_sk_pad(_r.get("t") or "9999"))
    if _r["f"] != _r["t"]: _sk2.append(_r)
_SK_HAM[:] = _sk2
girdi.UFUK = (_BG[0], _bg.dizgi(_BN[-1] + 5))
print("  BD: gunler", _BG, "hat", len(_SK_HAM), flush=True)
''')
degis('asama("Çıktı yazımı (petek_govde.js + donemler.js)")', '''import pickle as _bdp
with open(os.environ["BD_CIK"], "wb") as _f:
    _bdp.dump({"govde": _b_ar, "kirinti": _KIRINTI_LISTE, "bit": _BIT_PAY, "petek": PETEK_D, "gunler": _BG,
               "yer": [{k: y.get(k) for k in ("ad", "lat", "lon", "k", "kur", "bit", "d", "v", "s")} for y in YERLER],
               "devir": {g: sorted(devir_kumesi(g)) for g in _BG}}, _f, protocol=4)
print("  BD: yazildi", flush=True)
sys.exit(0)''')
kes = os.path.join(AG, "arac", "_sinav_%s.py" % AD)
with open(kes, "w", encoding="utf-8") as f:
    f.write("__file__ = %r\n" % os.path.join(AG, "arac", "uret_petek.py") + src)
env = {k: v for k, v in os.environ.items() if not k.startswith(("MOTOR_", "DOLGU_"))}
with open(BAY) as f:
    for l in f:
        k, _, v = l.strip().partition("=")
        if k.startswith(("MOTOR_", "DOLGU_")) and k not in ("DOLGU_AYRI_SUREC", "DOLGU_ANLIK_DIZIN"):
            env[k] = v
env.update(EK)
for k in ("onb", "devam", "tmp"):
    os.makedirs(os.path.join(CIK, k + "_" + AD), exist_ok=True)
env.update(MOTOR_ONBELLEK_DIZIN=os.path.join(CIK, "onb_" + AD), MOTOR_DEVAM_DIZIN=os.path.join(CIK, "devam_" + AD),
           MOTOR_DEVAM="0", MOTOR_SUREC_ISCI="1", MOTOR_PARALEL_ISCI="1", TMPDIR=os.path.join(CIK, "tmp_" + AD),
           MOTOR_CANLI_LOG=os.path.join(CIK, AD + ".canli.log"), BD_CIK=os.path.join(CIK, AD + ".pkl"), BD_GUN=GUNLER,
           PYTHONPATH=os.path.join(AG, "arac"), OMP_NUM_THREADS="1")
t = time.time()
with open(os.path.join(CIK, AD + ".log"), "w") as f:
    r = subprocess.run(["nice", "-n", "10", sys.executable, "-u", kes], cwd=AG, env=env, stdout=f, stderr=subprocess.STDOUT)
dg = os.path.join(AG, "data", "dolgu.js")
if r.returncode == 0 and os.path.exists(dg):
    os.replace(dg, os.path.join(CIK, AD + ".dolgu.js"))
print(AD, "çıkış", r.returncode, round(time.time() - t), "sn")
for _a in ("devletler_harita.js", "donemler.js"):   # yarım çıktı sonraki denemenin kıyasını düşürür
    if os.path.exists(os.path.join(AG, "data", _a)):
        os.remove(os.path.join(AG, "data", _a))
sys.exit(r.returncode)
