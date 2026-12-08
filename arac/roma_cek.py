# -*- coding: utf-8 -*-
"""roma-* dallarının data/ dosyalarını denetim için tek klasöre çeker (salt okur).
Dalların kendisine dokunmaz. Her dosyanın hangi dal/commit'ten geldiğini SURUM.json'a yazar.
Kullanım: py arac/roma_cek.py <hedef-klasör>
"""
import json, os, subprocess, sys


def git(*a):
    return subprocess.run(["git", *a], capture_output=True, check=True).stdout


hedef = sys.argv[1]
os.makedirs(hedef, exist_ok=True)
git("fetch", "-q", "origin")
dallar = git("for-each-ref", "--format=%(refname:short)", "refs/remotes/origin/roma-*").decode().split()
surum = {}
for d in dallar:
    sha = git("rev-parse", "--short", d).decode().strip()
    for f in git("diff", "--name-only", f"origin/main...{d}", "--", "data/").decode().split():
        icerik = git("show", f"{d}:{f}")
        with open(os.path.join(hedef, os.path.basename(f)), "wb") as fp:
            fp.write(icerik)
        surum[os.path.basename(f)] = {"dal": d, "commit": sha}
with open(os.path.join(hedef, "SURUM.json"), "w", encoding="utf-8") as fp:
    json.dump(surum, fp, ensure_ascii=False, indent=1)
for k, v in sorted(surum.items()):
    print(f"{k}  {v['dal']} {v['commit']}")
