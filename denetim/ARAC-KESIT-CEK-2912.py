# -*- coding: utf-8 -*-
"""Bir günün A gövdeleri ile B dolgusunu az bellekle çeker (motor sınamaları için; yalnız okur).

  python3 denetim/ARAC-KESIT-CEK-2912.py <dolgu.js> <çıktı dizini> <GÜN> [<GÜN> …]

`data/devletler_harita.js` (523 MB) bütün olarak ayrıştırılmaz: havuzun yalnız istenen halkaları
mmap üstünden okunur. Çıktı: <dizin>/<GÜN>.pkl = {"govde": [(kim, g)], "dolgu": [{kim, cins, g}]}
"""
import json, mmap, os, pickle, re, sys

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(KOK, "arac"))
import dolgu  # noqa: E402  (_coz, _gk)


class Dosya(object):
    def __init__(self, yol):
        self.f = open(yol, "rb")
        self.m = mmap.mmap(self.f.fileno(), 0, access=mmap.ACCESS_READ)

    def aralik(self, ad):
        on = ("window.%s = " % ad).encode()
        a = 0 if self.m[:len(on)] == on else self.m.find(b"\n" + on) + 1
        a += len(on)
        b = self.m.find(b"\n", a)
        b = len(self.m) if b < 0 else b
        return a, self.m.rfind(b";", a, b + 1)

    def al(self, ad):
        a, b = self.aralik(ad)
        return json.loads(self.m[a:b])

    def halkalar(self, ad, istenen):
        """Havuzun yalnız `istenen` sıradaki halkaları: {sıra: [[x, y], …]}."""
        a, b = self.aralik(ad)
        out, i, p = {}, 0, a + 1
        son = max(istenen) if istenen else -1
        while p < b and i <= son:
            q = self.m.find(b"]]", p, b) + 2
            if i in istenen:
                out[i] = json.loads(self.m[p:q])
            p = self.m.find(b"[", q, b)
            i += 1
            if p < 0:
                break
        return out


def cek(dosya, havuz, parca, kayitlar):
    """kayitlar = [(etiket, idx)] → [(etiket, geometri)]"""
    ph = dosya.al(parca)
    ist = {h for _e, ix in kayitlar for p in ix if isinstance(p, int) for h in ph[p]}
    hv = dosya.halkalar(havuz, ist)
    return [(e, dolgu._coz(ix, hv, ph)) for e, ix in kayitlar]


def main():
    dg_yol, cikti, gunler = sys.argv[1], sys.argv[2], sys.argv[3:]
    os.makedirs(cikti, exist_ok=True)
    gk = dolgu._gk
    D = Dosya(os.path.join(KOK, "data", "donemler.js"))
    Y = Dosya(os.path.join(KOK, "data", "devletler_harita.js"))
    G = Dosya(dg_yol)
    dnm, dvl, dlg = D.al("DONEMLER"), Y.al("DEVLET_HARITA"), G.al("DOLGU")
    for gun in gunler:
        g0 = gk(gun)
        canli = lambda r: gk(r["f"]) <= g0 < gk(r["t"])
        osm = [("OSMANLI", (r.get("o") or []) + (r.get("v") or [])) for r in dnm if canli(r)]
        yab = [(d["id"], p["g"]) for d in dvl for p in d.get("dnm", []) if p.get("g") and canli(p)]
        dol = [((r["k"], r["c"]), r["p"]) for r in dlg if canli(r)]
        govde = cek(D, "PARCALAR", "PARCA_HALKA", [x for x in osm if x[1]]) \
            + cek(Y, "DEVLET_PARCALAR", "DEVLET_PARCA_HALKA", yab)
        dl = [{"kim": k[0], "cins": k[1], "g": g}
              for k, g in cek(G, "DOLGU_PARCALAR", "DOLGU_PARCA_HALKA", dol)]
        with open(os.path.join(cikti, gun + ".pkl"), "wb") as f:
            pickle.dump({"govde": [x for x in govde if not x[1].is_empty], "dolgu": dl}, f)
        print(gun, "gövde", len(govde), "dolgu", len(dl))


if __name__ == "__main__":
    main()
