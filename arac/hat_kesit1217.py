# -*- coding: utf-8 -*-
"""data/d_sinirlar_kesit1217.js uretici: kaynagin "bugunku sinir bu antlasma hattidir" dedigi hatlar.

Geometri yalniz veri-kaynak/d_bugunku_sinirlar.geojson'dan alinir (Natural Earth, kamu mali);
koordinat cizilmez. Girdi:
  arac/hat_kesit1217_spec.json    cift, parca, donemler, kaynak
  arac/hat_kesit1217_gunler.json  her donem ucu icin okunan kaynak
Bir donem yalniz IKI ucu da kaynakliysa (ya da t=null, hat suruyorsa) yazilir.
Kosum: py arac/hat_kesit1217.py
"""
import json
import math
import os
import re

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def _oku(*yol):
    with open(os.path.join(KOK, *yol), encoding="utf-8") as fh:
        return json.load(fh)


def km(a, b):
    c = math.cos(math.radians((a[1] + b[1]) / 2))
    return math.hypot((a[0] - b[0]) * 111.32 * c, (a[1] - b[1]) * 111.32)


def parcalar(g):
    return [g["coordinates"]] if g["type"] == "LineString" else g["coordinates"]


def modern(sinir, cift, no):
    for f in sinir:
        p = f["properties"]
        if p["cift"] == cift and p["parca_no"] == no:
            h = []
            for s in parcalar(f["geometry"]):
                h += s
            return h
    raise LookupError("cift yok: %s %s" % (cift, no))


def yakin(h, p):
    return min(range(len(h)), key=lambda i: km(h[i], p))


def kes(h, a, b, tol=25):
    i = yakin(h, a) if a else 0
    j = yakin(h, b) if b else len(h) - 1
    for n, p in ((i, a), (j, b)):
        if p and km(h[n], p) > tol:
            raise LookupError("kesim noktasi hattan uzak: %s %.0f km" % (p, km(h[n], p)))
    return h[i:j + 1] if i <= j else h[j:i + 1][::-1]


def yan(h, p):
    en, isaret = 1e18, 0
    c = math.cos(math.radians(p[1]))
    for i in range(len(h) - 1):
        ax, ay = (h[i][0] - p[0]) * c, h[i][1] - p[1]
        dx, dy = (h[i + 1][0] - h[i][0]) * c, h[i + 1][1] - h[i][1]
        L = dx * dx + dy * dy
        t = max(0.0, min(1.0, -(ax * dx + ay * dy) / L)) if L else 0.0
        d = math.hypot(ax + t * dx, ay + t * dy)
        if d < en:
            en, isaret = d, dx * (-ay) - dy * (-ax)
    return "sol" if isaret > 0 else "sag"


def kunyeler():
    with open(os.path.join(KOK, "data", "devletler.js"), encoding="utf-8") as fh:
        return set(re.findall(r'[\s{,"]id"?\s*:\s*["\']([^"\']+)["\']', fh.read()))


def main():
    sinir = _oku("veri-kaynak", "d_bugunku_sinirlar.geojson")["features"]
    spec = _oku("arac", "hat_kesit1217_spec.json")
    gunler = {g["gun"]: g for g in _oku("arac", "hat_kesit1217_gunler.json")}
    ids = kunyeler()
    kayit, atlanan = [], []

    def uc(gun):
        """Gun yalniz kaynak TAM O GUNU veriyorsa gecer; yalniz yil veriyorsa ancak YYYY-01-01 olarak."""
        g = gunler.get(gun)
        if not g or g["durum"] == "bulunamadi":
            return None
        y = (g.get("kaynak_gunu") or "").strip()
        hedef = gun if g["durum"] == "dogrulandi" else y
        if re.fullmatch(r"\d{4}-\d{2}-\d{2}", y):
            return (hedef, g) if y == hedef else None
        if re.fullmatch(r"\d{4}", y):
            return (y + "-01-01", g) if gun == y + "-01-01" else None
        return (gun, g) if g["durum"] == "dogrulandi" and not y else None

    for s in spec:
        try:
            h = kes(modern(sinir, s["cift"], s.get("parca_no") or 1), s.get("a_nokta"), s.get("b_nokta"))
        except LookupError as e:
            atlanan.append((s["kok"], "-", "-", "-", str(e)))
            continue
        h = [[round(p[0], 4), round(p[1], 4)] for p in h]
        for a, b, f, t in s["donemler"]:
            def atla(neden):
                atlanan.append((s["kok"], "%s~%s" % (a, b), f, t or "null", neden))
            if a not in ids or b not in ids:
                atla("kunye yok")
                continue
            uf = uc(f)
            ut = uc(t) if t else (None, None)
            if uf is None or ut is None:
                atla("uc gunu kaynaktan dogrulanamadi: %s" % (f if uf is None else t))
                continue
            yf, yt = uf[0], ut[0]
            if yt is not None and not yf < yt:
                atla("ters ya da sifir uzunluk")
                continue
            dayanak = [{k: x.get(k, "") for k in ("ad", "url", "yer", "not")} for x in s["kaynak"]]
            tarih = ["%s=%s: %s <%s> (%s okuma)" % (ad, v, g["ad"], g["url"], g.get("okuma", "?"))
                     for ad, v, g in (("f", yf, uf[1]), ("t", yt, ut[1])) if v]
            kayit.append({
                "id": "%s-%s-%s" % (s["kok"], s.get("parca_no") or 1, yf), "taraflar": [a, b], "f": yf, "t": yt,
                "kategori": "E", "sinif": "E", "sinif_not": "E: " + s.get("sinif_not", ""),
                "sol_taraf": a if yan(h, s["ref"]) == "sol" else b,
                "hat": h, "uzunluk_km": round(sum(km(h[i], h[i + 1]) for i in range(len(h) - 1)), 1),
                "geometri_kaynagi": "Natural Earth 10m admin-0 (bugünkü sınır, kamu malı) - veri-kaynak/d_bugunku_sinirlar.geojson",
                "kesinlik_km": None,
                "kesinlik_not": "ÖLÇÜLMEDİ: bugünkü hat, kaynağın andığı antlaşma hattının vekilidir (~1:10M).",
                "dayanak": dayanak, "tarih_dayanak": " | ".join(tarih),
            })
    # Aynı taraf çifti ve çakışan tarih için yüklü hat zaten varsa yazılmaz (mükerrer).
    disla = _oku("arac", "hat_kesit1217_disla.json")
    for k in [k for k in kayit if k["id"] in disla]:
        atlanan.append((k["id"], "~".join(k["taraflar"]), k["f"], k["t"] or "null", "mukerrer: " + ", ".join(disla[k["id"]])))
    kayit = [k for k in kayit if k["id"] not in disla]
    assert len({k["id"] for k in kayit}) == len(kayit)
    bas = ["// data/d_sinirlar_kesit1217.js - kaynakli sinir hatlari (17.12.2026)",
           "// Üretici: arac/hat_kesit1217.py - ELLE DÜZENLEME, yeniden üret.",
           "window.D_SINIRLAR_KESIT1217 = ["]
    govde = ",\n".join(json.dumps(k, ensure_ascii=False, separators=(",", ":")) for k in kayit)
    with open(os.path.join(KOK, "data", "d_sinirlar_kesit1217.js"), "w", encoding="utf-8", newline="\n") as fh:
        fh.write("\n".join(bas) + "\n" + govde + "\n];\n")
    with open(os.path.join(KOK, "denetim", "HAT-KESIT1217-ATLANAN.tsv"), "w", encoding="utf-8", newline="\n") as fh:
        fh.write("hat\ttaraflar\tf\tt\tneden\n" + "".join("\t".join(x) + "\n" for x in atlanan))
    print(len(kayit), "kayit;", len(atlanan), "atlanan;", len({k["id"].rsplit("-", 4)[0] for k in kayit}), "hat")


if __name__ == "__main__":
    main()
