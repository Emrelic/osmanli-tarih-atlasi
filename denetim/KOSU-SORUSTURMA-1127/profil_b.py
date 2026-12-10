# B dolgu profili: bir kesidi SOGUK (butun devletler hesaplanir), ayni kesidi SICAK (hepsi bellekten),
# sonra N ardisik kesidi ARTIMLI kosturur. Devlet ve kesit kayitlari onbellekten OKUNMAZ, hicbir sey
# YAZILMAZ (yalniz kapanis kayitlari okunur). Kullanim: py profil_b.py <kosu koku> <kesit no> <artimli N>
import os, sys, time, io, cProfile, pstats

kok = sys.argv[1]
hedef = int(sys.argv[2])            # 1 tabanli kesit numarasi
artim = int(sys.argv[3])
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

_oku0 = D._ONB.oku
def _oku(katman, anahtar):
    if katman in ("dolgu2_devlet", "dolgu2_kesit"):
        return False, None
    return _oku0(katman, anahtar)
D._ONB.oku = _oku
D._ONB.yaz = lambda *a, **k: None
D._ONB_TALEP.yaz = lambda *a, **k: None

satirlar = []
_dh0 = D._devlet_hesap
def _dh(i, kim, g, ham, govdeler, kb, kt, g_liste, rapor):
    t0, c0, k0 = time.time(), rapor["sn_cekisme"], rapor["sn_cins"]
    r = _dh0(i, kim, g, ham, govdeler, kb, kt, g_liste, rapor)
    sn = time.time() - t0
    satirlar.append((sn, rapor["sn_cekisme"] - c0, rapor["sn_cins"] - k0, kim, len(kb), len(kt),
                     shapely.get_num_coordinates(ham[i]), shapely.get_num_coordinates(g),
                     sum(shapely.get_num_coordinates(ham[j]) for j in kt), len(r[0])))
    return r
D._devlet_hesap = _dh

dizin = os.path.join(kok, "_dolgu_anlik")
t0 = time.time()
bas, araliklar, meta, sahip, tarihler = D._anlik_ac(dizin, 0)
_ug = D.UFUK_GUN if bas["ufuk_gun"] is None else float(bas["ufuk_gun"])
r_km = (D.YARICAP_KM if bas["ufuk_gun"] is None else _ug * D.KM_GUN / 2.0)
kara = bas["kara"]
kara_hazir = D.KaraIndeks(kara) if kara is not None else None
ar_gun = [(D._gk(f), D._gk(t)) for f, t, _k, _g in araliklar]
kf, baglam = D._anlik_baglam(dizin, meta, sahip)
print("goruntu %.0f sn'de okundu; kesit %d, r_km %.1f" % (time.time() - t0, len(tarihler), r_km), flush=True)

def govde(n0):
    ag = D._gk(tarihler[n0])
    return [(araliklar[ai][2], araliklar[ai][3], ai) for ai, (gf, gt) in enumerate(ar_gun) if gf <= ag < gt]

okunan = 0
while okunan < hedef - 1:
    baglam(okunan + 1, tarihler[okunan]); okunan += 1

def tablo(baslik, n=25):
    s = sorted(satirlar, reverse=True)
    top = sum(x[0] for x in s)
    print("\n== %s: %d devlet hesabi, toplam %.1f sn (cekisme %.1f, cins %.1f, kalan %.1f)" % (
        baslik, len(s), top, sum(x[1] for x in s), sum(x[2] for x in s),
        top - sum(x[1] for x in s) - sum(x[2] for x in s)))
    for esik in (20, 5, 1, 0.2):
        b = [x[0] for x in s if x[0] >= esik]
        print("   >= %4.1f sn: %4d devlet, %.1f sn" % (esik, len(b), sum(b)))
    print("   sn   cekisme  cins   kim                          kb  kt  kose(ham_i) kose(g_i) kose(ham_kt) parca")
    for x in s[:n]:
        print("  %6.2f %6.2f %6.2f  %-28s %3d %3d %9d %9d %10d %4d" % x)

# --- A: SOGUK
n0 = hedef - 1
izg, dv, en = baglam(n0 + 1, tarihler[n0]); okunan += 1
gv = govde(n0)
print("\nA) SOGUK kesit %d (%s): %d govde" % (hedef, tarihler[n0], len(gv)), flush=True)
pr = cProfile.Profile()
tA = time.time(); h0 = dict(D.ILERLEME)
pr.enable()
D.kesit_dolgu(gv, kara, kara_hazir, r_km=r_km, izgara=izg, duvar=dv, engel=en)
pr.disable()
print("A sure %.1f sn; sayac farki %s" % (time.time() - tA, {k: D.ILERLEME[k] - h0[k] for k in h0}))
tablo("A SOGUK")
for sirala in ("tottime", "cumulative"):
    b = io.StringIO(); pstats.Stats(pr, stream=b).sort_stats(sirala).print_stats(28)
    print("\n-- A cProfile (%s)" % sirala); print(b.getvalue()[:6500])
sys.stdout.flush()

# --- B: SICAK (ayni kesit, devletler bellekten)
del satirlar[:]
pr = cProfile.Profile()
tB = time.time(); h0 = dict(D.ILERLEME)
pr.enable()
D.kesit_dolgu(gv, kara, kara_hazir, r_km=r_km, izgara=izg, duvar=dv, engel=en)
pr.disable()
print("\nB) SICAK ayni kesit: %.2f sn; sayac farki %s" % (time.time() - tB, {k: D.ILERLEME[k] - h0[k] for k in h0}))
b = io.StringIO(); pstats.Stats(pr, stream=b).sort_stats("cumulative").print_stats(22)
print(b.getvalue()[:5000]); sys.stdout.flush()

# --- C: ARTIMLI
del satirlar[:]
pr = cProfile.Profile()
tC = time.time()
print("\nC) ARTIMLI %d kesit" % artim)
for n0 in range(hedef, min(len(tarihler), hedef + artim)):
    izg, dv, en = baglam(n0 + 1, tarihler[n0]); okunan += 1
    gv = govde(n0)
    t1 = time.time(); h0 = dict(D.ILERLEME); s0 = len(satirlar)
    pr.enable()
    D.kesit_dolgu(gv, kara, kara_hazir, r_km=r_km, izgara=izg, duvar=dv, engel=en)
    pr.disable()
    hs = sum(x[0] for x in satirlar[s0:])
    print("   kesit %d (%s): %6.1f sn · govde %d · hesap %d (%.1f sn) · bellekten %d · kapanis hesap/miras/disk %d/%d/%d · hesap disi %.1f sn" % (
        n0 + 1, tarihler[n0], time.time() - t1, len(gv), D.ILERLEME["devlet_hesap"] - h0["devlet_hesap"], hs,
        D.ILERLEME["devlet_bellek"] - h0["devlet_bellek"], D.ILERLEME["kapanis_hesap"] - h0["kapanis_hesap"],
        D.ILERLEME["kapanis_miras"] - h0["kapanis_miras"], D.ILERLEME["kapanis_disk"] - h0["kapanis_disk"],
        time.time() - t1 - hs), flush=True)
print("C toplam %.1f sn" % (time.time() - tC))
tablo("C ARTIMLI", 30)
for sirala in ("tottime", "cumulative"):
    b = io.StringIO(); pstats.Stats(pr, stream=b).sort_stats(sirala).print_stats(28)
    print("\n-- C cProfile (%s)" % sirala); print(b.getvalue()[:6500])
print("YUTMA", D.YUTMA)
kf.close()
