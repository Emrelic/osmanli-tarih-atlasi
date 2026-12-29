# -*- coding: utf-8 -*-
"""Koşu 1228 inince 77 post-it notunun haritadaki karşılığını ölçer (yalnız okur).

  python3 arac/kodla.py coz-c data <geçici>/dolgu.js dolgu        # B dolgusunu çöz (~190 MB)
  python3 denetim/KOSU1228-NOT-SINAVI.py <geçici>/dolgu.js --rapor <çıktı.md>

Ham `data/devletler_harita.js` ve `data/donemler.js` yerinde olmalı (inişte coz-c yazar).
Beklentiler `denetim/KOSU1228-NOT-SINAVI.json`dadır: koşunun taban verisinden (a8baaae41)
türetildi, `eski` alanı Koşu 1226'nın taban verisindeki (693126fc9) sahibidir.

Satır türleri: sahip (noktayı örten gövde beklenen devletin) · degil (eski sahip artık yok) ·
isgal (data/devirler.js taraması) · vasal (tâbi gövde) · binme (iki devlet üst üste >25 km²) ·
bos (not alanındaki boş kara; tek başına KALDI yapmaz, bazı boşluklar bilerek durur) · goz (insan bakar).
Not hükmü: KALDI (bir satır kaldı) · GÖZLE BAK (kalan yok ama göz satırı/belirsiz var) · GEÇTİ.
SINIR: ham gövdeyi ölçer; tarayıcının rengi sınır hattına yaslaması (js/d_katman.js) ölçülmez.
Çıkış: 0 kalan yok · 1 kalan var · 2 ölçülemedi.
"""
import argparse, importlib.util, json, os, re, sys

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(KOK, "arac"))
import shapely  # noqa: E402
from shapely.geometry import Point, Polygon, box, shape  # noqa: E402
from shapely.ops import unary_union  # noqa: E402
import dolgu  # noqa: E402

BEK = os.path.join(KOK, "denetim", "KOSU1228-NOT-SINAVI.json")
BINME_KM2 = 25      # altı, uzun sınır boyunca sadeleştirme gürültüsü (1226'da en büyüğü 17 km²)
YAKIN = 0.03        # kıyı/petek kenarındaki nokta için pay (derece, ~3 km)


def cekici():
    s = importlib.util.spec_from_file_location("cek", os.path.join(KOK, "denetim", "ARAC-KESIT-CEK-2912.py"))
    m = importlib.util.module_from_spec(s)
    s.loader.exec_module(m)
    return m


def isgaller():
    t = open(os.path.join(KOK, "data", "devirler.js"), encoding="utf-8").read()
    a = t.index("window.ISGALLER = ") + len("window.ISGALLER = ")
    return json.JSONDecoder().raw_decode(t[a:])[0]


def geo(parca):
    o = []
    for p in parca:
        q = Polygon(p[0], p[1:])
        o.append(q if q.is_valid else q.buffer(0))
    return unary_union(o)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("dolgu")
    ap.add_argument("--rapor")
    ap.add_argument("--taban-yaz", action="store_true", help="boş kara ölçümünü JSON'a taban diye yaz")
    a = ap.parse_args()
    J = json.load(open(BEK, encoding="utf-8"))
    try:
        C = cekici()
        D = C.Dosya(os.path.join(KOK, "data", "donemler.js"))
        Y = C.Dosya(os.path.join(KOK, "data", "devletler_harita.js"))
        G = C.Dosya(a.dolgu)
        dnm, dvl, dlg = D.al("DONEMLER"), Y.al("DEVLET_HARITA"), G.al("DOLGU")
        isg = isgaller()
    except (OSError, ValueError) as e:
        print("ÖLÇÜLEMEDİ:", e)
        return 2
    kara = dolgu._kara_yukle()
    km = dolgu._km2
    ayni = lambda bek, kim: kim == bek or kim == J["boya"].get(bek) or (bek == "osmanli" and kim == "OSMANLI")
    gk, sonuc, taban = dolgu._gk, [], J.setdefault("taban", {})
    for gun in sorted({r[1] for r in J["satir"]}):
        g0 = gk(gun)
        canli = lambda r: gk(r["f"]) <= g0 < gk(r["t"])
        osm = [((ad, k), r.get(k) or []) for r in dnm if canli(r) for ad, k in (("OSMANLI", "o"), ("OSMANLI", "v"))]
        yab = [((d["id"], ""), p["g"]) for d in dvl for p in d.get("dnm", []) if p.get("g") and canli(p)]
        dol = [((r["k"], "dolgu"), r["p"]) for r in dlg if canli(r)]
        H = C.cek(D, "PARCALAR", "PARCA_HALKA", [x for x in osm if x[1]]) \
            + C.cek(Y, "DEVLET_PARCALAR", "DEVLET_PARCA_HALKA", yab) \
            + C.cek(G, "DOLGU_PARCALAR", "DOLGU_PARCA_HALKA", dol)
        H = [(k, g) for k, g in H if not g.is_empty]
        T = shapely.STRtree([g for _k, g in H])
        if not H:
            print("ÖLÇÜLEMEDİ: %s gününde gövde yok" % gun)
            return 2
        for r in [r for r in J["satir"] if r[1] == gun]:
            n, _g, tip, ad, lat, lon, bek, eski = r
            if tip == "goz":
                sonuc.append((r, "goz", ""))
                continue
            if tip in ("bos", "binme"):
                P = shape(J["alan"][str(n)]).buffer(0)
                t = {}
                for i in T.query(P, predicate="intersects"):
                    k = H[int(i)][0][0]
                    t.setdefault(k, []).append(H[int(i)][1].intersection(P))
                t = {k: unary_union(v) for k, v in t.items()}
                if tip == "binme":
                    b = [(x, y, round(km(t[x].intersection(t[y])))) for x in t for y in t if x < y]
                    b = [z for z in b if z[2] > BINME_KM2]
                    sonuc.append((r, "gecti" if not b else "goz", "; ".join("%s×%s %d km²" % z for z in b[:4])))
                    continue
                k = shapely.clip_by_rect(kara, *P.bounds)
                k = (k if k.is_valid else k.buffer(0)).intersection(P)
                bos, top = km(k.difference(unary_union(list(t.values())))), km(k)
                if a.taban_yaz:
                    taban[str(n)] = round(bos)
                o = taban.get(str(n))
                h = "gecti" if bos <= max(50, .01 * top) else "goz"
                sonuc.append((r, h, "boş %d / kara %d km² (Koşu 1226: %s)" % (bos, top, o)))
                continue
            p = Point(lon, lat)
            if tip == "isgal":
                v = {i["id"] for i in isg if gk(i["f"]) <= g0 < gk(i["t"]) and geo(i["parca"]).distance(p) <= YAKIN}
                sonuc.append((r, "gecti" if any(ayni(bek, x) for x in v) else "kaldi", ", ".join(sorted(v)) or "tarama yok"))
                continue
            ic = [H[int(i)][0] for i in T.query(p, predicate="intersects")]
            ic = ic or [H[int(i)][0] for i in T.query(p.buffer(YAKIN), predicate="intersects")]
            ad_ = ", ".join(sorted({k[0] + ("" if k[1] != "dolgu" else " (dolgu)") for k in ic})) or "boş"
            if tip == "degil":
                iyi = not any(ayni(bek, k[0]) for k in ic)
            elif tip == "vasal":
                iyi = ("OSMANLI", "v") in ic
                ad_ = ", ".join("/".join(k) for k in ic)
            else:
                iyi = any(ayni(bek, k[0]) for k in ic)
            sonuc.append((r, "gecti" if iyi else "kaldi", ad_))
        print(gun, "ölçüldü", len(H), "gövde", flush=True)
    if a.taban_yaz:
        with open(BEK, "w", encoding="utf-8") as f:
            json.dump(J, f, ensure_ascii=False, indent=0)
    N = {}
    for r, h, o in sonuc:
        N.setdefault(r[0], []).append((r, h, o))
    B = {"KALDI": [], "GÖZLE BAK": [], "GEÇTİ": []}
    for n in sorted(N):
        L = [h for _r, h, _o in N[n]]
        B["KALDI" if "kaldi" in L else "GÖZLE BAK" if "goz" in L else "GEÇTİ"].append(n)
    m = []
    for k, L in B.items():
        m.append("## %s (%d)\n" % (k, len(L)))
        for n in L:
            x = [(r, h, o) for r, h, o in N[n]]
            m.append("- **#%d** · %s · %d/%d satır geçti" % (n, x[0][0][1], sum(h == "gecti" for _r, h, _o in x), len(x)))
            for r, h, o in x:
                if h != "gecti":
                    m.append("  - %s %s %s (%.2fK %.2fD) beklenen: %s · görülen: %s" % (
                        {"kaldi": "KALDI", "goz": "bak"}[h], r[2], r[3], r[4], r[5], r[6], o or "—"))
        m.append("")
    if a.rapor:
        with open(a.rapor, "w", encoding="utf-8") as f:
            f.write("\n".join(m))
    print({k: len(v) for k, v in B.items()}, "satır", {h: sum(x[1] == h for x in sonuc) for h in ("gecti", "kaldi", "goz")})
    for k in ("KALDI", "GÖZLE BAK"):
        print(k, " ".join(map(str, B[k])))
    return 1 if B["KALDI"] else 0


if __name__ == "__main__":
    sys.exit(main())
