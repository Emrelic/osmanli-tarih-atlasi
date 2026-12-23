"""CShapes 2.0 -> Afrika olay listesi (2000 -> 1886 geriye). Geometri atilir.
Afrika: GW 400-626 + Misir 651 (iki bolge). Cikti TSV: tarih, tur, gwcode, ulke, baskent, lat, lon, onceki/sonraki."""
import csv, datetime as dt, sys
csv.field_size_limit(10**9)
sys.stdout.reconfigure(encoding="utf-8")
kaynak, cikti = sys.argv[1], sys.argv[2]
satir = []
with open(kaynak, encoding="utf-8", newline="") as f:
    for r in csv.DictReader(f):
        g = int(r["gwcode"])
        if not (400 <= g <= 626 or g == 651):
            continue
        satir.append(dict(g=g, ad=r["cntry_name"], bas=r["capname"], lat=r["caplat"], lon=r["caplong"],
                          s=r["gwsdate"], e=r["gwedate"], alan=r["area"]))
gun = lambda x: dt.date.fromisoformat(x)
by = {}
for r in satir:
    by.setdefault(r["g"], []).append(r)
olay = []
for g, rr in by.items():
    rr.sort(key=lambda r: r["s"])
    for i, r in enumerate(rr):
        onc = rr[i - 1] if i else None
        if r["s"] > "1886-01-01":
            if onc and (gun(r["s"]) - gun(onc["e"])).days <= 1:
                tur = "SINIR-DEGISIMI"
                ek = f"alan {onc['alan']} -> {r['alan']} km2"
            else:
                tur = "BASLANGIC (bagimsizlik/kurulus)" if not onc else "YENIDEN-BASLANGIC"
                ek = f"alan {r['alan']} km2"
            olay.append((r["s"], tur, g, r["ad"], r["bas"], r["lat"], r["lon"], ek))
        if r["e"] < "2019-12-31" and (i + 1 == len(rr) or (gun(rr[i + 1]["s"]) - gun(r["e"])).days > 1):
            olay.append((r["e"], "SON (ilhak/birlesme/sona erme)", g, r["ad"], r["bas"], r["lat"], r["lon"], f"alan {r['alan']} km2"))
olay = [o for o in olay if o[0] <= "2000-12-31"]
olay.sort(key=lambda o: o[0], reverse=True)
with open(cikti, "w", encoding="utf-8", newline="") as f:
    w = csv.writer(f, delimiter="\t", lineterminator="\n")
    w.writerow(["cs_tarih", "cs_tur", "gwcode", "cs_ulke", "cs_baskent", "lat", "lon", "cs_not"])
    w.writerows(olay)
print(len(by), "devlet,", len(olay), "olay (<=2000)")
