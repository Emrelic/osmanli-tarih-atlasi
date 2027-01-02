# Kullanım: py gezi_kapsam_topla.py <çıktı klasörü>
# Bütün ilgili dallardaki denetim/GEZI-* defterlerini (blob tekil) indirir: gk/<blob>.txt + gk-liste.tsv (dal, yol, blob)
import subprocess, os, re, sys
S = sys.argv[1]; G = os.path.join(S, "gk"); os.makedirs(G, exist_ok=True)
def git(*a, **k): return subprocess.run(["git", *a], capture_output=True, **k).stdout
dal = [x for x in git("for-each-ref", "--format=%(refname:short)", "refs/remotes/origin").decode().split()
       if re.search(r"^origin/(yedek-|duzelt-|birlesik|gezi|worktree-gezi|koordinasyon|main$|claude/.*gezi|postit-gezi)", x)]
print("dal", len(dal))
sat = []
for d in dal:
    for yol in ("denetim/", "denetim/gezi-bakilan-lab/", "koordinasyon/", "./"):
        for s in git("ls-tree", d, yol).decode("utf-8", "replace").splitlines():
            bilgi, ad = s.split("\t", 1); tur, blob = bilgi.split()[1:3]
            if tur == "blob" and re.search(r"GEZI", ad) and re.search(r"BAKILAN|LISTE|ELENEN|CEKILECEK|TABLO|DURUM|BRIF|SIRA|PLAN", ad):
                sat.append((d, ad, blob))
open(os.path.join(S, "gk-liste.tsv"), "w", encoding="utf-8").write("".join("\t".join(x) + "\n" for x in sat))
for b in {x[2] for x in sat}:
    p = os.path.join(G, b + ".txt")
    if not os.path.exists(p): open(p, "wb").write(git("cat-file", "blob", b))
ad = {}
for d, a, b in sat: ad.setdefault(a, set()).add(b)
print("dosya", len(ad), "blob", len({x[2] for x in sat}))
import collections
kalip = collections.Counter(re.sub(r"(BAKILAN-[A-Za-z]+|ELENEN-[A-Za-z]+).*", r"\1", a) for a in ad)
for k, n in kalip.most_common(70): print(n, k)
dc = collections.Counter(x[0] for x in sat)
for k, n in dc.most_common(40): print(n, k)
