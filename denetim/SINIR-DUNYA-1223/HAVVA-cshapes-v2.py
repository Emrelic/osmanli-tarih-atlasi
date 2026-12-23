# -*- coding: utf-8 -*-
"""KASA CShapes v2 eşlemesinin (origin/sinir-dunya-kasa-1223 78b41eec2, KASA-cshapes.py) AFRİKA sarmalayıcısı.
YALNIZ OKUR. KASA betiği değiştirilmez; kaynağı git'ten okunur ve şu üç şey yerine konur:
  bolgede  → GW 400-626 + 651 (Mısır)
  E        → GW başına atlas id adayları, ELLE DEĞİL yerleşim çoğunluğundan: her CShapes satırının orta gününde
             poligon içindeki yerleşimlerin sahibi sayılır, payı ≥ %20 olan her sahip aday olur. Metin deseni: sömürgeci
             kimlikler için KASA'nın Avrupa desenleri, öteki kimlikler için kimliğin sözcükleri (D._2s_norm).
  INCELEME → boş (Avrupa elle incelemesi Afrika'ya uymaz)
Çıktı: HAVVA-v2-olaylar.tsv, HAVVA-v2-esleme.tsv, HAVVA-v2-sayim.json (aynı klasör).
Kullanım (depo kökünden): py -I denetim/SINIR-DUNYA-1223/HAVVA-cshapes-v2.py <CShapes-2.0.csv>
Bilinen zaaf: aday listesi atlasın kendi boyamasından türer (atlas referans değildir); yalnız eşleme içindir,
hüküm değildir. "(zayif)" satırlar elle doğrulanmadan kullanılmaz (KASA uyarısı 23.12).
"""
import collections, os, re, subprocess, sys
BURA = os.path.dirname(os.path.abspath(__file__))
KOK = os.path.dirname(os.path.dirname(BURA))
kaynak = subprocess.run(["git", "-C", KOK, "show", "78b41eec2:denetim/SINIR-DUNYA-1223/KASA-cshapes.py"],
                        capture_output=True, encoding="utf-8", check=True).stdout
kaynak = kaynak.replace('"KASA-olaylar.tsv"', '"HAVVA-v2-olaylar.tsv"').replace(
    '"KASA-esleme.tsv"', '"HAVVA-v2-esleme.tsv"').replace('"KASA-sayim.json"', '"HAVVA-v2-sayim.json"')
M = {"__file__": os.path.join(BURA, "KASA-cshapes.py"), "__name__": "kasa_v2"}
exec(compile(kaynak, "KASA-cshapes.py@78b41eec2", "exec"), M)
D, gn = M["D"], M["gn"]

def afrika(g):
    return 400 <= g <= 626 or g == 651

def e_kur(R):
    Y = D.yerlesimleri_yukle()
    from shapely.geometry import Point
    from shapely.strtree import STRtree
    agac = STRtree([Point(y["lon"], y["lat"]) for y in Y])
    donem = []
    for y in Y:
        l = []
        for p in y.get("s") or []:
            try:
                l.append((D.gun_no(p["f"]), D.gun_no(p["t"]), p.get("d")))
            except (ValueError, KeyError, TypeError):
                pass
        donem.append(l)
    avrupa = {i: rx for v, rx in M["E"].values() for i in v.split()}
    E = {}
    for g, rows in R.items():
        if not afrika(g):
            continue
        ids = []
        for r in rows:
            orta = r["f"] + (r["t"] - r["f"]) / 2
            G = gn(orta)
            say = collections.Counter(next((s for f, t, s in donem[i] if f <= G < t), None)
                                      for i in agac.query(r["geo"], predicate="intersects"))
            say.pop(None, None); say.pop("__BOSLUK__", None)
            top = sum(say.values())
            ids += [s for s, n in say.most_common() if top and n / top >= 0.2 and s not in ids]
        rx = sorted({avrupa.get(i) or re.escape(D._2s_norm(i.replace("-", " ")).strip()) for i in ids} - {""})
        E[g] = (" ".join(ids), "|".join(rx) or r"(?!x)x")
    return E

R0 = M["yukle_cs"](sys.argv[1])
M["yukle_cs"] = lambda yol: R0
M["E"] = e_kur(R0)
M["bolgede"] = afrika
M["INCELEME"] = {}
with open(os.path.join(BURA, "HAVVA-v2-E.tsv"), "w", encoding="utf-8", newline="\n") as f:
    f.write("gwcode\tcs_ad\tatlas_id_adaylari\tdesen\n")
    for g in sorted(M["E"]):
        f.write("%d\t%s\t%s\t%s\n" % (g, R0[g][0]["ad"], M["E"][g][0], M["E"][g][1]))
M["main"]()
