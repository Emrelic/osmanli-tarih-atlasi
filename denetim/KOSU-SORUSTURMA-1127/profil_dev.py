# Hedefli profil: secilen devletlerin _devlet_hesap adimlarini tek tek olcer ve iki cebirsel secenegi
# (sonuc esitligiyle birlikte) dener. Onbellege YAZMAZ; devlet/kesit kaydi OKUMAZ.
# Kullanim: py profil_dev.py <kosu koku> <kesit no> <kim,kim,...>
import os, sys, time, io

kok = sys.argv[1]
hedef = int(sys.argv[2])
hedefler = set(sys.argv[3].split(","))
with io.open(os.path.join(kok, "olcum", "bayraklar.log"), encoding="utf-8") as f:
    for s in f:
        s = s.strip()
        if "=" in s:
            k, v = s.split("=", 1)
            if k not in ("DOLGU_ISCI", "DOLGU_BLOK"):
                os.environ[k] = v
sys.path.insert(0, os.path.join(kok, "arac"))
import dolgu as D
import shapely
from shapely.geometry import Polygon
from shapely.ops import unary_union
from shapely import STRtree

_oku0 = D._ONB.oku
D._ONB.oku = lambda katman, an: (False, None) if katman in ("dolgu2_devlet", "dolgu2_kesit") else _oku0(katman, an)
D._ONB.yaz = lambda *a, **k: None
D._ONB_TALEP.yaz = lambda *a, **k: None

def nk(g):
    return int(shapely.get_num_coordinates(g))

def kiyas(a, b):
    """(bit ayni mi, simetrik fark km2)"""
    try:
        na, nb = shapely.normalize(a), shapely.normalize(b)
        ayni = bool(shapely.equals_exact(na, nb, 0.0))
        sf = D._km2(a.symmetric_difference(b)) if not ayni else 0.0
        return ayni, sf
    except Exception as e:
        return False, -1.0

_dh0 = D._devlet_hesap
def _dh(i, kim, g, ham, govdeler, kb, kt, g_liste, rapor):
    if kim not in hedefler:
        return [], [], 0.0, 0.0
    T = {}
    def tm(ad, fn):
        t0 = time.time(); r = fn(); T[ad] = T.get(ad, 0.0) + time.time() - t0; return r
    # --- asil kod, tek cagri (toplam ve kendi kovalari)
    r0 = {"engellendi": [], "talep_km2": 0.0, "yazilan_km2": 0.0, "cekismeli_km2": 0.0,
          "sn_kapanis": 0.0, "sn_cekisme": 0.0, "sn_cins": 0.0}
    t0 = time.time()
    ps, _e, _k, _c = _dh0(i, kim, g, ham, govdeler, kb, kt, g_liste, r0)
    top = time.time() - t0
    # --- adim adim
    t = ham[i]
    B = tm("1 B=birlesim(kb govdeleri)", lambda: D._temiz(unary_union([g_liste[j] for j in kb]))) if kb else Polygon()
    if not B.is_empty:
        tm("2 t∩B (engel)", lambda: D._temiz(t.intersection(B)))
        t = tm("3 t−B", lambda: D._temiz(t.difference(B)))
    dl = tm("4 delik_talebi", lambda: D._delik_talebi(g, B)) if D.DELIK_KURALI else Polygon()
    if not dl.is_empty:
        t = tm("4b t∪delik", lambda: D._temiz(unary_union([t, dl])) if not t.is_empty else dl)
    orts, cik = [], []
    T["5a t∩ham_j (sonuc bos/kucuk)"] = 0.0; T["5b t∩ham_j (cekisme var)"] = 0.0
    n_bos = 0
    for j in kt:
        hj = ham[j]
        if hj.is_empty:
            continue
        t1 = time.time(); ort = D._temiz(t.intersection(hj)); dt = time.time() - t1
        if ort.is_empty or D._km2(ort) < D.ESIK_KM2:
            T["5a t∩ham_j (sonuc bos/kucuk)"] += dt; n_bos += 1
            continue
        T["5b t∩ham_j (cekisme var)"] += dt
        orts.append((j, ort)); cik.append(hj)
    ozel = t
    if cik:
        U = tm("6 birlesim(cekisen ham_j'ler)", lambda: unary_union(cik))
        ozel = tm("7 t−birlesim", lambda: D._temiz(t.difference(U)))
    # --- SECENEK 1: ozel = t − birlesim(ort_j)   (ort_j zaten hesapli, kucuk)
    s1 = ""
    if cik:
        Uo = tm("S1 birlesim(ort_j)", lambda: unary_union([o for _j, o in orts]))
        oz1 = tm("S1 t−birlesim(ort_j)", lambda: D._temiz(t.difference(Uo)))
        a, sf = kiyas(ozel, oz1)
        s1 = "S1 ozel: bit ayni=%s, simetrik fark %.6f km2 (ozel %.0f km2)" % (a, sf, D._km2(ozel))
    # --- SECENEK 2: cift cebiri. H_ij = ham_i ∩ ham_j (yalniz iki govdeye bagli: ezberlenir),
    #     ort = (H_ij − B_yerel) [∪ (delik ∩ ham_j)]
    T["S2 ham_i∩ham_j (ezberlenebilir)"] = 0.0; T["S2 H−B_yerel"] = 0.0
    kb_g = [g_liste[j] for j in kb]
    agac = STRtree(kb_g) if kb_g else None
    n_ayni, n_fark, en_fark = 0, 0, 0.0
    ortd = dict(orts)
    for j in kt:
        hj = ham[j]
        if hj.is_empty:
            continue
        t1 = time.time(); H = D._temiz(ham[i].intersection(hj)); T["S2 ham_i∩ham_j (ezberlenebilir)"] += time.time() - t1
        t1 = time.time()
        o2 = H
        if not H.is_empty and agac is not None:
            ix = sorted(int(q) for q in agac.query(H))
            if ix:
                o2 = D._temiz(H.difference(unary_union([kb_g[q] for q in ix])))
        if not dl.is_empty and dl.intersects(hj):
            o2 = D._temiz(unary_union([o2, D._temiz(dl.intersection(hj))]))
        T["S2 H−B_yerel"] += time.time() - t1
        if j in ortd:
            a, sf = kiyas(ortd[j], o2)
            if a: n_ayni += 1
            else:
                n_fark += 1; en_fark = max(en_fark, sf)
        elif not o2.is_empty and D._km2(o2) >= D.ESIK_KM2:
            n_fark += 1; en_fark = max(en_fark, D._km2(o2))
    print("\n=== %s: asil kod %.1f sn (cekisme %.1f · cins %.1f · kalan %.1f) · kb %d · kt %d (bos/kucuk %d) · parca %d" % (
        kim, top, r0["sn_cekisme"], r0["sn_cins"], top - r0["sn_cekisme"] - r0["sn_cins"], len(kb), len(kt), n_bos, len(ps)))
    print("    kose: ham_i %d · g_i %d · B %d · t %d · cekisen ham_j toplam %d · ort_j toplam %d" % (
        nk(ham[i]), nk(g), nk(B), nk(t), sum(nk(x) for x in cik), sum(nk(o) for _j, o in orts)))
    for ad in sorted(T):
        print("    %-36s %7.2f sn" % (ad, T[ad]))
    if s1:
        print("    " + s1)
    print("    S2 ort_j: bit ayni %d · farkli %d · en buyuk fark %.6f km2" % (n_ayni, n_fark, en_fark), flush=True)
    return [], [], 0.0, 0.0
D._devlet_hesap = _dh

dizin = os.path.join(kok, "_dolgu_anlik")
bas, araliklar, meta, sahip, tarihler = D._anlik_ac(dizin, 0)
_ug = D.UFUK_GUN if bas["ufuk_gun"] is None else float(bas["ufuk_gun"])
r_km = (D.YARICAP_KM if bas["ufuk_gun"] is None else _ug * D.KM_GUN / 2.0)
kara = bas["kara"]
kara_hazir = D.KaraIndeks(kara) if kara is not None else None
ar_gun = [(D._gk(f), D._gk(t)) for f, t, _k, _g in araliklar]
kf, baglam = D._anlik_baglam(dizin, meta, sahip)
okunan = 0
while okunan < hedef - 1:
    baglam(okunan + 1, tarihler[okunan]); okunan += 1
n0 = hedef - 1
izg, dv, en = baglam(n0 + 1, tarihler[n0])
ag = D._gk(tarihler[n0])
gv = [(araliklar[ai][2], araliklar[ai][3], ai) for ai, (gf, gt) in enumerate(ar_gun) if gf <= ag < gt]
print("kesit %d (%s): %d govde" % (hedef, tarihler[n0], len(gv)), flush=True)
D.kesit_dolgu(gv, kara, kara_hazir, r_km=r_km, izgara=izg, duvar=dv, engel=en)
print("BITTI; YUTMA", D.YUTMA)
kf.close()
