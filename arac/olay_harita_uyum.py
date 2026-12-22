# -*- coding: utf-8 -*-
"""OLAY-HARİTA UYUM DENETİMİ — kronoloji toprak olayı ↔ dönem gövdesi değişimi (YALNIZ OKAR, modelsiz).

Emre (22 Aralık 2026): bir madde okunduğunda haritada tam o değişim görünmeli (CLAUDE.md "Amaç").
Her `toprak:true` kronoloji maddesi (data/olaylar*.js + data/kronoloji_sinir*.js) için olay gününün
−1 ve 0 anındaki dönem gövdeleri karşılaştırılır:
  · ilgili devletin alanı olayın yönünde değişti mi (toprak-kazanc ↑ · toprak-kayip ↓ · öteki türler: herhangi),
  · değişim, olayın `yer_kon` koordinatına yakın mı (≤ eşik km),
  · değişim yoksa / ters yöndeyse / başka yerdeyse UYUMSUZ.
Girdi : data/devletler_harita.js (ÜRETİLMİŞ; worktree'de yoksa önce
        `py arac/kodla.py coz-c data data/devletler_harita.js`) — bu araç yalnız okur.
Çıktı : <cikti>/<grup>.tsv  (anahtar, kimlik, gun, devlet, tur, beklenen, alan_farki_km2, yakinlik_km, hukum, not)
        hukum: UYUMLU | UYUMSUZ | ÖLÇÜLEMEDİ. Damga: KOŞU ÖNCESİ (veri son koşu çıktısıdır).
Kullanım:
  py arac/olay_harita_uyum.py --grup rusya|fransa|... [--devlet-regex RX] [--cikti denetim/OLAY-HARITA-UYUM-2212]
                              [--esik-km 300] [--min-km2 50] [--veri data]
Çıkış: 0 ölçüldü · 2 ölçülemedi (girdi yok).
"""
import argparse
import csv
import datetime
import json
import math
import os
import re
import subprocess
import sys
import tempfile

KOK = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
sys.path.insert(0, os.path.join(KOK, "arac"))
sys.stdout.reconfigure(encoding="utf-8", errors="replace")
import esklav_tara as E                      # noqa: E402  (blok/govde/km2 yeniden kullanılır)
from paket_coz import index_kaynaklari       # noqa: E402
from shapely.geometry import Point           # noqa: E402
from shapely.ops import unary_union          # noqa: E402

GRUPLAR = {
    "rusya": r"^(rusya|moskova|sovyet-rusya|rusya-gecici-hukumet|novgorod.*|kiev.*|vladimir.*|tver.*|ryazan.*)$",
    "fransa": r"^(fransa.*|frank.*|fransiz.*|burgonya.*|bretanya.*|akitanya.*|normandiya.*|napoleon.*)$",
}


def iso(t):
    m = re.match(r"^(\d{4})-(\d{2})-(\d{2})", str(t or ""))
    if not m:
        return None
    y, mo, d = int(m.group(1)), int(m.group(2)), int(m.group(3))
    if y < 1:
        return None
    try:
        return datetime.date(y, mo, d)
    except ValueError:
        return None


def yukle_maddeler():
    kay = index_kaynaklari(KOK)
    dosyalar = [x for x in kay if re.match(r"^data/(olaylar|kronoloji_sinir)[^/]*\.js$", x)]
    if not dosyalar:
        raise SystemExit(2)
    with tempfile.NamedTemporaryFile("w", suffix=".txt", delete=False, encoding="utf-8") as f:
        f.write("\n".join(dosyalar))
        liste = f.name
    try:
        r = subprocess.run(["node", os.path.join(KOK, "arac", "olay_harita_uyum_yukle.js"), liste],
                           capture_output=True)
    finally:
        os.unlink(liste)
    if r.returncode != 0:
        sys.stderr.write(r.stderr.decode("utf-8", "replace")[:600])
        raise SystemExit(2)
    j = json.loads(r.stdout.decode("utf-8"))
    return dosyalar, j["maddeler"], j["hatalar"]


def km_nokta_geom(lat, lon, g):
    """Noktanın geometriye uzaklığı (km, yaklaşık)."""
    if g.is_empty:
        return None
    p = Point(lon, lat)
    d = g.distance(p)           # derece
    return d * 111.0 * max(0.2, math.cos(math.radians(lat)))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--grup", required=True)
    ap.add_argument("--devlet-regex", default=None)
    ap.add_argument("--cikti", default="denetim/OLAY-HARITA-UYUM-2212")
    ap.add_argument("--esik-km", type=float, default=300.0)
    ap.add_argument("--min-km2", type=float, default=50.0)
    ap.add_argument("--veri", default="data")
    a = ap.parse_args()
    rx = re.compile(a.devlet_regex or GRUPLAR.get(a.grup, "^$"))
    yol = os.path.join(a.veri, "devletler_harita.js")
    if not os.path.exists(yol):
        print("ÖLÇÜLEMEDİ: %s yok (önce coz-c)" % yol)
        raise SystemExit(2)
    _, maddeler, hatalar = yukle_maddeler()
    secili = []
    for m in maddeler:
        ids = [x for x in ([m["devlet"]] if m["devlet"] else []) + (m.get("devletler") or []) + (m.get("taraflar") or [])]
        if any(rx.match(x) for x in ids):
            secili.append(m)
    gerekli = set()
    for m in secili:
        for x in ([m["devlet"]] if m["devlet"] else []) + (m.get("devletler") or []) + (m.get("taraflar") or []):
            gerekli.add(x)
    ham = open(yol, encoding="utf-8").read()
    par, ph, dh = (E.blok(ham, "DEVLET_PARCALAR"), E.blok(ham, "DEVLET_PARCA_HALKA"), E.blok(ham, "DEVLET_HARITA"))
    del ham
    donemler = {}
    for s in dh:
        if s["id"] in gerekli:
            donemler[s["id"]] = sorted(s.get("dnm", []), key=lambda p: p["f"])
    onbellek = {}

    def govde(did, gun):
        """gun (date) anındaki dönem gövdesi: (dnm_dizin, geometri) ya da None."""
        g = gun.isoformat()
        for k, p in enumerate(donemler.get(did, [])):
            if p["f"] <= g < p["t"]:
                key = (did, k)
                if key not in onbellek:
                    polys = E.govde(p.get("g"), par, ph)
                    onbellek[key] = unary_union(polys) if polys else None
                return k, onbellek[key]
        return None

    os.makedirs(a.cikti, exist_ok=True)
    out = os.path.join(a.cikti, a.grup + ".tsv")
    sat = []
    for m in secili:
        gun = iso(m["t"])
        dev = m["devlet"] or ((m.get("devletler") or m.get("taraflar") or [""])[0])
        tur = m["tur"] or ""
        beklenen = "artis" if "kazanc" in tur else ("azalis" if "kayip" in tur else "degisim")
        ozet = {"anahtar": m["anahtar"], "kimlik": m["kimlik"] or "", "gun": m["t"], "devlet": dev,
                "tur": tur, "beklenen": beklenen}
        if gun is None:
            sat.append({**ozet, "alan": "", "yak": "", "hukum": "ÖLÇÜLEMEDİ", "not": "tarih okunamadı/MÖ"})
            continue
        onceki = gun - datetime.timedelta(days=1)
        adaylar = [dev] + [x for x in (m.get("taraflar") or m.get("devletler") or []) if x != dev]
        en = None  # (hukum, alan, yak, not)
        olculdu = False
        for did in adaylar:
            b0, b1 = govde(did, onceki), govde(did, gun)
            if b0 is None and b1 is None:
                continue
            if b0 is None or b1 is None:
                # var olma değişimi (kuruluş/son): sınır olayı sayılır
                g = (b1 or b0)[1]
                if g is None or g.is_empty:
                    continue
                olculdu = True
                alan = E.km2(g) * (1 if b1 is not None else -1)
                yak = km_nokta_geom(m["yer_kon"][0], m["yer_kon"][1], g) if m.get("yer_kon") else None
                cand = ("UYUMLU", alan, yak, "%s: dönem %s" % (did, "başladı" if b1 is not None else "bitti"))
            else:
                g0, g1 = b0[1], b1[1]
                if g0 is None or g1 is None or g0.is_empty or g1.is_empty:
                    continue
                olculdu = True
                alan = E.km2(g1) - E.km2(g0)
                if b0[0] == b1[0]:
                    fark = None
                else:
                    fark = g0.symmetric_difference(g1)
                yak = km_nokta_geom(m["yer_kon"][0], m["yer_kon"][1], fark) if (m.get("yer_kon") and fark is not None) else None
                yonok = (beklenen == "degisim" and abs(alan) >= a.min_km2) or \
                        (beklenen == "artis" and alan >= a.min_km2) or (beklenen == "azalis" and alan <= -a.min_km2)
                if fark is None:
                    cand = ("UYUMSUZ", 0.0, None, "%s: olay günü dönem sınırı yok (gövde değişmedi)" % did)
                elif not yonok:
                    cand = ("UYUMSUZ", alan, yak, "%s: alan değişimi beklenen yönde değil/<%d km²" % (did, a.min_km2))
                elif yak is not None and yak > a.esik_km:
                    cand = ("UYUMSUZ", alan, yak, "%s: değişim olay yerinden %.0f km uzakta" % (did, yak))
                else:
                    cand = ("UYUMLU", alan, yak, "%s: gövde değişti%s" % (did, "" if yak is not None else " (yer_kon yok, yakınlık ölçülmedi)"))
            if en is None or (cand[0] == "UYUMLU" and en[0] != "UYUMLU"):
                en = cand
            if en[0] == "UYUMLU":
                break
        if en is None or not olculdu:
            sat.append({**ozet, "alan": "", "yak": "", "hukum": "ÖLÇÜLEMEDİ", "not": "gövde yok (devlet kimliği harita dönemlerinde yok ya da tarih dışı)"})
        else:
            sat.append({**ozet, "alan": "%.0f" % en[1], "yak": "" if en[2] is None else "%.0f" % en[2], "hukum": en[0], "not": en[3]})
    w = csv.writer(open(out, "w", encoding="utf-8", newline=""), delimiter="\t")
    w.writerow(["anahtar", "kimlik", "gun", "devlet", "tur", "beklenen", "alan_farki_km2", "yakinlik_km", "hukum", "not"])
    for s in sat:
        w.writerow([s["anahtar"], s["kimlik"], s["gun"], s["devlet"], s["tur"], s["beklenen"], s["alan"], s["yak"], s["hukum"], s["not"]])
    from collections import Counter
    print("KOŞU ÖNCESİ · grup %s · madde %d · %s" % (a.grup, len(sat), dict(Counter(s["hukum"] for s in sat))))
    if hatalar:
        print("yüklenemeyen dosya:", len(hatalar))


if __name__ == "__main__":
    main()
