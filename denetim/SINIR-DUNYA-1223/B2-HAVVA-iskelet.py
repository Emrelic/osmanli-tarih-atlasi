# -*- coding: utf-8 -*-
"""B2-HAVVA iskeleti (HAVVA 23.12.2026). Ölçülen kolonları üretir; KARAR kolonları (sinif, f8_*) boş/TEYITSIZ başlar,
elle doldurulur (B2-HAVVA-karar.tsv). Girdi: B aşaması olay tablosu (sinir-dunya-b-havva-1223 dalı, HAVVA-v2-olaylar.tsv).
atlas_d_gunu: olayın örnek yerleşimlerinin s: kırılmalarından CShapes gününe EN YAKIN olanı (bu ağaç = origin/main).
Kullanım (worktree kökü): py -I <bu> <HAVVA-v2-olaylar.tsv> <HAVVA-v2-sinif.tsv>"""
import csv, os, sys, subprocess, datetime
sys.stdout.reconfigure(encoding="utf-8")
KOK = os.getcwd()
sys.path.insert(0, os.path.join(KOK, "arac"))
src = open(os.path.join(KOK, "arac", "denetle.py"), encoding="utf-8-sig").read().replace('if __name__ == "__main__":', 'if False:')
M = {"__name__": "d", "__file__": os.path.join(KOK, "arac", "denetle.py")}
exec(compile(src, "denetle.py", "exec"), M)
Y = {y["ad"]: y for y in M["yerlesimleri_yukle"]()}
sha = subprocess.check_output(["git", "rev-parse", "--short", "HEAD"], text=True).strip()


def gun(s):
    try:
        return datetime.date.fromisoformat(s)
    except Exception:
        return None


ol = list(csv.DictReader(open(sys.argv[1], encoding="utf-8"), delimiter="\t"))
sn = {r["cs_olay"]: r for r in csv.DictReader(open(sys.argv[2], encoding="utf-8"), delimiter="\t")}
KOL = "olay_id bolge cshapes_gunu atlas_d_gunu f8_gunu f8_kaynak sinif alt_sinif otomatik_oneri guven yama_durumu olcen capraz_olcen not".split()
out = os.path.join(KOK, "denetim", "SINIR-DUNYA-1223", "B2-HAVVA-iskelet.tsv")
with open(out, "w", encoding="utf-8", newline="\n") as f:
    f.write("cs_olay\t" + "\t".join(KOL) + "\tyardim_madde_baslik\tyardim_kirilma\n")
    for r in ol:
        cg = gun(r["gun"])
        en = None
        for ad in [a.strip() for a in (r["yerlesim_ornek"] or "").split(",") if a.strip()]:
            y = Y.get(ad)
            if not y:
                continue
            ss = sorted(y.get("s") or [], key=lambda p: p.get("f") or "")
            for a, b in zip(ss, ss[1:]):
                if a.get("d") == b.get("d"):
                    continue
                g = gun(b.get("f") or "")
                if g and cg:
                    fark = abs((g - cg).days)
                    if en is None or fark < en[0]:
                        en = (fark, b["f"], ad, a.get("d"), b.get("d"))
        h = r["hukum_v2"]
        mid = r["madde_id_v2"] if r["madde_id_v2"] not in ("", "-") else "YOK"
        s = sn.get(r["cs_olay"], {})
        oto = (s.get("sinif") or ("UYUMLU" if h == "UYUMLU" else h))
        row = [mid, r["ulke"] or r["ulke_sonraki"], r["gun"], (en[1] if en and en[0] <= 3650 else "-"),
               "TEYITSIZ", "", "", "", "%s/%s" % (h, oto), "teyitsiz", "yok", "HAVVA", "",
               "olcum origin/main@%s" % sha]
        yk = ("%s %s>%s @%s (%+d g)" % (en[2], en[3], en[4], en[1], (gun(en[1]) - cg).days)) if en else "-"
        f.write(r["cs_olay"] + "\t" + "\t".join(row) + "\t" + (r["madde_baslik_v2"] or "-")[:120] + "\t" + yk + "\n")
print("satır", len(ol), "->", out)
