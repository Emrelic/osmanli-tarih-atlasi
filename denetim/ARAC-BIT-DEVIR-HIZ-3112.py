# -*- coding: utf-8 -*-
"""BIT-DEVIR-HIZ-3112 kanıtı: `_bit_tek_sahipli`nin eski ve yeni hâli AYNI motor durumunda aynı sonucu veriyor mu?

  python3 denetim/ARAC-BIT-DEVIR-HIZ-3112.py <ağaç> <eski commit> <bayraklar.txt> <iş dizini> [gün sayısı=48]

<ağaç>: DEM'ler dahil ayrı kopya (motor_kara.geojson yazılır). Motor, varlık epoklarından hemen önce durur.
① yeni işlev: KKB adımının tamamı + bütün kırılma günlerinde devir kümesi (gerçek süre; öteki bayrakların bedeli)
② eski işlev: seçilen günlerde; dönen küme ve `_BIT_PAY` kıyaslanır. Çıkış 0 aynı · 1 fark var.
Eşitlikten sonra ③ `_merkez_ayni_sahip` bedeli ve devir kümesi çeşitliliği (gövde aşamasının yükü) yazılır.
"""
import os, resource, subprocess, sys, time

_K_AG, _K_ESKI, _K_BAY, _K_IS = sys.argv[1:5]
_K_N = int(sys.argv[5]) if len(sys.argv) > 5 else 48
_K_AG, _K_IS = os.path.abspath(_K_AG), os.path.abspath(_K_IS)
for _k in ("onb", "devam", "tmp"):
    os.makedirs(os.path.join(_K_IS, _k), exist_ok=True)
for _k in [k for k in os.environ if k.startswith(("MOTOR_", "DOLGU_"))]:
    del os.environ[_k]
with open(_K_BAY) as _f:
    for _l in _f:
        _k, _, _v = _l.strip().partition("=")
        if _k.startswith("MOTOR_"):
            os.environ[_k] = _v
os.environ.update(MOTOR_ONBELLEK_DIZIN=_K_IS + "/onb", MOTOR_DEVAM_DIZIN=_K_IS + "/devam", MOTOR_DEVAM="0",
                  TMPDIR=_K_IS + "/tmp", MOTOR_CANLI_LOG=_K_IS + "/canli.log")
_K_DOSYA = os.path.join(_K_AG, "arac", "uret_petek.py")
_K_ESKI_SRC = subprocess.run(["git", "-C", _K_AG, "show", _K_ESKI + ":arac/uret_petek.py"],
                             capture_output=True, check=True).stdout.decode("utf-8")
_a = _K_ESKI_SRC.index("def _bit_tek_sahipli(g):")
_K_ESKI_SRC = _K_ESKI_SRC[_a:_K_ESKI_SRC.index("\n# 📌 post-it #376", _a)]
assert "_bit_pay(" not in _K_ESKI_SRC, "eski commit zaten yeni işlevi taşıyor"
with open(_K_DOSYA, encoding="utf-8") as _f:
    _K_SRC = _f.read()
sys.argv = [_K_DOSYA]
sys.path.insert(0, os.path.join(_K_AG, "arac"))
os.chdir(_K_AG)
__file__ = _K_DOSYA
_k1 = _K_SRC.index('\nasama("Varlık epokları')
exec(compile(_K_SRC[:_k1], _K_DOSYA, "exec"))


def _k_yaz(*a):
    print("  HIZ", *a, flush=True)


_k_rss = lambda: "tepe RSS %.2f GB" % (resource.getrusage(resource.RUSAGE_SELF).ru_maxrss / 2**30)
_k_yaz("motor durdu;", len(YERLER), "nokta;", _k_rss())
_epok_gun = gsirala({y["kur"] for y in YERLER if y.get("kur")} | {y["bit"] for y in YERLER if y.get("bit")})

# ── işlev başına süre sayaçları ──
_K_SURE = {}


def _k_sar(ad):
    f = globals()[ad]

    def w(*a, **k):
        t = time.perf_counter()
        try:
            return f(*a, **k)
        finally:
            d = _K_SURE.setdefault(ad, [0, 0.0, 0.0])
            t = time.perf_counter() - t
            d[0] += 1; d[1] += t; d[2] = max(d[2], t)
    globals()[ad] = w


_k_yeni = _bit_tek_sahipli
for _ad in ("_bit_tek_sahipli", "_kusatilmis", "_merkez_disi", "_merkez_ayni_sahip", "_mo_sahne_disi"):
    _k_sar(_ad)


def _k_sure_yaz(bas):
    for ad, (c, t, m) in _K_SURE.items():
        _k_yaz(bas, "%-20s %5d çağrı · toplam %8.1f sn · ort %.3f · en çok %.2f" % (ad, c, t, t / c, m))
    _K_SURE.clear()


# ① motorun kendi KOMŞU-KUR-BÖL bloğu, AYNEN
_a = _K_SRC.index("_KKB_NOKTA_GUN = {}")
_t = time.time()
exec(compile(_K_SRC[_K_SRC.index("\ndef _kkb_bilesenler("):
             _K_SRC.index("# ---------------- Parça havuzu", _a)], _K_DOSYA + ":kkb", "exec"))
_k_yaz("① KKB adımının tamamı %.1f sn" % (time.time() - _t), "·", _k_rss())
_k_sure_yaz("① KKB")

# ① devam: bütün kırılma günleri (yerleşim dönemleri), 1281+ ve öncesi ayrı
_k_gun = {_x for y in YERLER for _kat in ("d", "v", "s") for _p in y[_kat] for _x in (_p["f"], _p["t"])}
_k_gun = gsirala({_x for _x in _k_gun if _EPOK_N <= gn(_x) <= _KESIT_SON_N}
                 | {_x for _x in _epok_gun if _EPOK_N <= gn(_x) <= _KESIT_SON_N})
_k_ce, _k_mo = [_x for _x in _k_gun if not _mo_gunu(_x)], [_x for _x in _k_gun if _mo_gunu(_x)]
_K_KUME = {}
for _ad, _l in (("MO", _k_mo), ("1281+", _k_ce)):
    _t = time.time()
    for _x in _l:
        _K_KUME[_x] = devir_kumesi(_x)
    _k_yaz("① bütün günler", _ad, len(_l), "gün %.1f sn" % (time.time() - _t), "·", _k_rss())
    _k_sure_yaz("①   " + _ad)
_k_yaz("ezber: bileşen", len(_BIT_BILESEN), "pay", len(_BIT_PAY_EZBER), "· geometri %.1f MB" % (16e-6 * sum(
    shapely.get_num_coordinates(_x[1]) for _x in list(_BIT_BILESEN.values()) + list(_BIT_IC.values()) if _x)))

# ② eski ↔ yeni
_k_sec = {_k_ce[0], _k_ce[-1]}
for _y in ("1453", "1914", "1517", "1683", "1850", "1918", "1991"):
    _k_sec |= set([_x for _x in _k_ce if _x.startswith(_y)][:2])
_k_adim = max(1, len(_k_ce) // max(1, _K_N - len(_k_sec)))
_k_sec = gsirala(_k_sec | set(_k_ce[_k_adim // 2::_k_adim]))
_k_yeni_pay = {_x: _BIT_PAY[_x] for _x in _k_sec}
_k_yeni_kume = {_x: _k_yeni(_x) for _x in _k_sec}
exec(compile(_K_ESKI_SRC, "eski:" + _K_ESKI, "exec"))
_k_fark, _k_en, _k_ts, _k_bil = 0, 0.0, 0.0, 0
for _x in _k_sec:
    _t = time.time()
    _e = _bit_tek_sahipli(_x)
    _t = time.time() - _t
    _k_ts += _t
    _ep, _yp = _BIT_PAY[_x], _k_yeni_pay[_x]
    _ay = _e == _k_yeni_kume[_x] and [(a, b) for a, b, _ in _ep] == [(a, b) for a, b, _ in _yp]
    _d = max([abs(a[2] - b[2]) for a, b in zip(_ep, _yp)] or [0.0])
    _k_en, _k_bil = max(_k_en, _d), _k_bil + len(_ep)
    if not _ay or _d > 1e-9:
        _k_fark += 1
    _k_yaz("②", _x, "eski %.1f sn" % _t, "bileşen", len(_ep), "devir", len(_e), "AYNI" if _ay else "FARKLI", "pay farkı %.1e" % _d)
_k_yaz("② TOPLAM", len(_k_sec), "gün ·", _k_bil, "pay · farklı gün", _k_fark, "· en büyük pay farkı %.1e" % _k_en,
       "· eski ort %.1f sn/gün" % (_k_ts / len(_k_sec)))

# ③ gövde aşamasının yükü: `petek_epok` devir kümesi başına bir kez kurulur ⇒ bayrakların kaç FARKLI küme eklediği
_k_bayrak = (MOTOR_BIT_DEVIR, MERKEZ_AYNI_SAHIP)
for _ad, _l, _b in (("1281+ bit kapalı", _k_ce, (False, _k_bayrak[1])), ("MO merkez kapalı", _k_mo, (_k_bayrak[0], False))):
    MOTOR_BIT_DEVIR, MERKEZ_AYNI_SAHIP = _b
    _DEVIR_EZBER._d.clear()
    _kap = [devir_kumesi(_x) for _x in _l]
    _ac = [_K_KUME[_x] for _x in _l]
    _k_yaz("③", _ad, len(_l), "gün · farklı devir kümesi: kapalı", len(set(_kap)), "açık", len(set(_ac)),
           "· küme boyu ort kapalı %.0f açık %.0f" % (sum(map(len, _kap)) / len(_l), sum(map(len, _ac)) / len(_l)))
_k_yaz("bitti", _k_rss())
os._exit(1 if _k_fark else 0)
