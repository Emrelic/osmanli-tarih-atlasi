# -*- coding: utf-8 -*-
"""origin'de son 7 gunun main'de olmayan dallarini tarar; sonucu tara.json'a yazar (yalniz okur)."""
import json, os, subprocess, sys

KOK = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
BURA = os.path.dirname(os.path.abspath(__file__))
BAS = "2026-12-16"
ANA = "origin/main"


def git(*a, kod=False):
    r = subprocess.run(["git", "-c", "core.quotepath=false", *a], cwd=KOK,
                       capture_output=True, encoding="utf-8", errors="replace")
    if kod:
        return r.returncode, r.stdout
    if r.returncode:
        sys.exit("git %s: %s" % (" ".join(a), r.stderr))
    return r.stdout


def main():
    ana_agac = git("rev-parse", ANA + "^{tree}").strip()
    dallar = {}
    ref = git("for-each-ref", "--format=%(committerdate:short)|%(refname:short)|%(objectname)|%(subject)",
              "refs/remotes/origin")
    for s in ref.splitlines():
        tarih, ad, uc, konu = s.split("|", 3)
        if tarih < BAS or ad in ("origin", "origin/HEAD", ANA, "origin/kapi-sirasi-kasa-1223"):
            continue
        if git("merge-base", "--is-ancestor", uc, ANA, kod=True)[0] == 0:
            continue
        if git("merge-base", ANA, uc, kod=True)[0]:
            continue  # ortak atasi yok (koordinasyon)
        ch = git("cherry", ANA, uc).split("\n")
        arti = sum(1 for x in ch if x.startswith("+"))
        dosyalar = [x for x in git("diff", "--name-only", ANA + "..." + uc).splitlines() if x]
        k, cikti = git("merge-tree", "--write-tree", "--name-only", "--no-messages", ANA, uc, kod=True)
        satir = cikti.splitlines()
        agac = satir[0] if satir else ""
        catisan = [x for x in satir[1:] if x] if k == 1 else []
        dallar[ad[len("origin/"):]] = dict(
            tarih=tarih, uc=uc, konu=konu, arti=arti, dosyalar=dosyalar,
            ana_catisma=catisan, agac=agac, icerik_mainde=(arti == 0 or (k == 0 and agac == ana_agac)))
    # atalik ve icerik kapsama
    canli = {a: d for a, d in dallar.items() if not d["icerik_mainde"]}
    blob = {}
    for a, d in canli.items():
        b = {}
        for i in range(0, len(d["dosyalar"]), 100):
            for s in git("ls-tree", "-r", d["uc"], "--", *d["dosyalar"][i:i + 100]).splitlines():
                meta, yol = s.split("\t", 1)
                b[yol] = meta.split()[2]
        blob[a] = b
    atalar = {}
    for a, d in canli.items():
        ust = git("for-each-ref", "--contains", d["uc"], "--format=%(refname:short)", "refs/remotes/origin").splitlines()
        atalar[a] = [u[7:] for u in ust if u[7:] in canli and u[7:] != a]
    def oncelik(a):
        return (a.startswith("yedek-") or a == "koordinasyon", a)
    for a, d in canli.items():
        ust = []
        for u in atalar[a]:
            if canli[u]["uc"] == d["uc"] and oncelik(u) > oncelik(a):
                continue  # ayni uc: biri asil kalir
            ust.append(u)
        d["atasi_oldugu"] = sorted(ust, key=oncelik)
        esit = []
        for u, e in canli.items():
            if u == a or u.startswith("yedek-") or u == "koordinasyon" or not d["dosyalar"]:
                continue
            if set(d["dosyalar"]) <= set(e["dosyalar"]) and all(blob[a].get(f) == blob[u].get(f) for f in d["dosyalar"]):
                if blob[a] == blob[u] and oncelik(u) > oncelik(a):
                    continue
                esit.append(u)
        d["icerik_kapsayan"] = sorted(esit)
    json.dump(dict(ana=git("rev-parse", "--short", ANA).strip(), dallar=dallar),
              open(os.path.join(BURA, "tara.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=0)
    print("main'de olmayan:", len(dallar), "icerigi mainde:", len(dallar) - len(canli), "canli:", len(canli))
    for a, d in sorted(canli.items(), key=lambda x: (x[1]["tarih"], x[0]), reverse=True):
        if a.startswith("yedek-") or a == "koordinasyon":
            continue
        kaps = d["atasi_oldugu"] or d["icerik_kapsayan"]
        dd = [f for f in d["dosyalar"] if not f.startswith("denetim/")]
        print(d["tarih"][5:], a, d["uc"][:9], d["arti"], len(d["dosyalar"]), len(dd),
              ("KAPS:" + kaps[0]) if kaps else "", ("MC:%d" % len(d["ana_catisma"])) if d["ana_catisma"] else "",
              ",".join(dd[:4]))


main()
