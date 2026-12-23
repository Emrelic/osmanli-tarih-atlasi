"""1900-2000 arasi D/E/F hat degisim gunleri (f veya t). Onceki kesitlerden >=180 gun uzak, en cok hat degisen 8 gun."""
import json, subprocess, glob, datetime as dt
from collections import Counter

js = ("const fs=require('fs'),vm=require('vm');const w={};w.window=w;vm.createContext(w);"
      "for(const f of process.argv.slice(1)){vm.runInContext(fs.readFileSync(f,'utf8'),w)}const o=[];"
      "for(const k of Object.keys(w)){if(!/^D_SINIRLAR/.test(k))continue;for(const d of w[k])"
      "if(d&&d.hat)o.push([d.id,d.f||'',d.t||'']);}process.stdout.write(JSON.stringify(o))")
H = json.loads(subprocess.run(["node", "-e", js] + sorted(glob.glob("data/d_sinirlar*.js")),
                              capture_output=True, check=True).stdout.decode("utf-8"))
ESKI = ("1900-06-15 1914-07-01 1917-03-15 1917-11-07 1920-04-23 1923-10-29 1923-12-31 1945-09-02 "
        "1950-06-15 1970-06-15 1990-06-15 1991-12-26 2000-06-15").split()
D = dt.date.fromisoformat
cf, ct = Counter(h[1] for h in H), Counter(h[2] for h in H)
rows = []
for g in sorted(g for g in set(cf) | set(ct) if "1900-01-01" <= g <= "2000-12-31"):
    uz = min(abs((D(g) - D(e)).days) for e in ESKI)
    rows.append((g, cf[g] + ct[g], cf[g], ct[g], uz))
rows.sort(key=lambda r: (-r[1], r[0]))
# 2000-12-31 atlas sonu nobetcisi (485 hat ayni gun BITER, 0 baslar): gercek hat degisimi degil, disarida
sec = [r for r in rows if r[4] >= 180 and r[0] != "2000-12-31"][:8]
with open("denetim/SINIR-MODERN-1223/gunler.tsv", "w", encoding="utf-8", newline="\n") as f:
    f.write("gun\tdegisen_hat\tbaslayan\tbiten\ten_yakin_eski_kesit_gun\tsecildi\n")
    for r in rows:
        f.write("\t".join(map(str, r)) + ("\tEVET\n" if r in sec else "\t\n"))
print("hat", len(H), "gun", len(rows))
for r in rows[:30]:
    print(*r, "SEC" if r in sec else "")
