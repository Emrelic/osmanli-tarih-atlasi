#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Bir devlet kaydı için KARTSIZ önem 5-4 maddeleri listeler (modelsiz) — GOREV-EK-OKUMA-DEVLET-ONEM-1214.md 3. adım.

  py arac/devlet_onem_adaylar.py --kayit tang [--kayit abbasi ...] [--savas] [--dal-tara] [--en-fazla 40]

Kartsız = (a) bu dalda hiçbir kart maddeye bağlı değil VE (b) --dal-tara ile: `origin/*` dallarındaki henüz main'e girmemiş
data/ekokuma*.js dosyalarının `olay:["gün|ad"]` girdilerinde o madde günü geçmiyor (başka oturum zaten yazmış olabilir).
Savaş türü maddeler (savas, ic-savas, fetih, kusatma, sefer) `savas-kartlari` oturumunundur → varsayılan atlanır (--savas ile gösterilir).
Sıra: dunya↓ onem↓ gün↑. Gerekenler: node; arac/devlet_onem_yukle.js; madde_devlet.js yan eşlemesi (origin/claude/madde-devlet-1214-b0f97f).
"""
import json, os, re, subprocess, sys, tempfile

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SAVAS = {"savas", "ic-savas", "fetih", "kusatma", "sefer"}

def calistir(*c):
    return subprocess.run(list(c), capture_output=True, cwd=KOK)

def dal_gunleri():
    """origin/* dallarında main'de olmayan ekokuma dosyalarının olay günleri → {gün: [dal]}."""
    out = {}
    dallar = calistir("git", "for-each-ref", "--format=%(refname:short)", "refs/remotes/origin").stdout.decode().split()
    for d in dallar:
        if d in ("origin/main", "origin/HEAD") or "/main" in d: continue
        ad = calistir("git", "diff", "--name-only", "origin/main..." + d, "--", "data").stdout.decode().split()
        for f in ad:
            if not re.match(r"data/(ekokuma|merak)[^/]*\.js$", f): continue
            p = calistir("git", "show", d + ":" + f)
            if p.returncode: continue
            for g in re.findall(r"""["'](-?\d{3,4}-\d\d-\d\d)\|""", p.stdout.decode("utf-8", "replace")):
                out.setdefault(g, set()).add(d.replace("origin/", ""))
    return out

def main():
    a = sys.argv
    kayit = [a[i + 1] for i, x in enumerate(a) if x == "--kayit"]
    if not kayit: sys.exit(__doc__)
    enf = int(a[a.index("--en-fazla") + 1]) if "--en-fazla" in a else 60
    yan = calistir("git", "show", "origin/claude/madde-devlet-1214-b0f97f:data/madde_devlet.js")
    yol_yan = None
    if yan.returncode == 0:
        yol_yan = os.path.join(tempfile.mkdtemp(), "madde_devlet.js"); open(yol_yan, "wb").write(yan.stdout)
    cikti = os.path.join(tempfile.mkdtemp(), "yuk.json")
    cmd = ["node", os.path.join(KOK, "arac", "devlet_onem_yukle.js"), cikti, "--kok", KOK] + (["--yan", yol_yan] if yol_yan else [])
    p = subprocess.run(cmd, capture_output=True, text=True, cwd=KOK)
    if p.returncode: sys.exit("node: " + p.stderr[:300])
    V = json.load(open(cikti, encoding="utf-8"))
    dg = dal_gunleri() if "--dal-tara" in a else {}
    for k in kayit:
        L = [m for m in V["maddeler"] if k in m["ds"] and (m["onem"] or 0) >= int(os.environ.get("ESIK","4")) and not m["kart"]]
        sav = [m for m in L if m["tur"] in SAVAS]
        L = [m for m in L if "--savas" in a or m["tur"] not in SAVAS]
        dalda = [m for m in L if m["t"] in dg]
        L = [m for m in L if m["t"] not in dg]
        L.sort(key=lambda m: (-(m["dunya"] or 0), -(m["onem"] or 0), m["t"]))
        print(f"## {k}: kartsız önem≥4 {len(L)} (savaş atlandı {len(sav)}, başka dalda kartı olan {len(dalda)})")
        for m in L[:enf]:
            print(f"{m['t']}|{m['b'][:110]}\t[onem {m['onem']} dunya {m['dunya']} {m['tur']}]")

if __name__ == "__main__":
    main()
