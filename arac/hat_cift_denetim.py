# -*- coding: utf-8 -*-
"""T4 (ortak akıl 18.12): modern komşu çiftleri × D/E hat kaydı kapsaması.

Kullanım: py arac/hat_cift_denetim.py [gun=2000-12-31] [tol_km=3] [cikti.tsv]
Ölçüt: Natural Earth 10m admin-0'da (bugünkü sınırlar) kara sınırı ≥5 km olan her ülke çifti için
ortak sınırın kaç km'si, o gün geçerli (f ≤ gün ≤ t) D/E sınıfı bir hattın tol_km yakınında.
Ayrıca 2000'de başlayıp atlasın son gününden önce biten hatları listeler (#223 son gün tuzağı).
SINIRLAR: NE bugünkü sınırdır; 2000'den sonra değişen çiftler (Güney Sudan 2011, Kosova 2008,
Karadağ 2006…) yanlış alarm verebilir; sınır çizgisi atlasın devlet kimliğine eşlenmez (yalnız geometri).
Hattın sol_taraf yönü `denetle.py` tarafından ölçülür, burada ölçülmez.
"""
import ctypes, json, os, subprocess, sys
from shapely.geometry import shape, LineString
from shapely.ops import transform, unary_union
from shapely.strtree import STRtree
from shapely import make_valid
import pyproj

sys.stdout.reconfigure(encoding="utf-8")
try:  # eczane makinesi: düşük öncelik
    ctypes.windll.kernel32.SetPriorityClass(ctypes.windll.kernel32.GetCurrentProcess(), 0x40)
except Exception:
    pass
GUN = sys.argv[1] if len(sys.argv) > 1 else "2000-12-31"
TOL = float(sys.argv[2]) if len(sys.argv) > 2 else 3.0
CIKTI = sys.argv[3] if len(sys.argv) > 3 else None
DEPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
NE = os.path.join(DEPO, "veri-kaynak", "ne_10m_admin_0_countries.geojson")
if not os.path.exists(NE):  # worktree'de veri-kaynak yoksa ana checkout
    NE = os.path.join(DEPO.split(os.sep + ".claude" + os.sep)[0], "veri-kaynak", "ne_10m_admin_0_countries.geojson")

DOK = ("const fs=require('fs'),vm=require('vm');const w={};w.window=w;vm.createContext(w);"
       "for(const f of fs.readdirSync('data').filter(x=>/^d_sinirlar.*\\.js$/.test(x)))"
       "vm.runInContext(fs.readFileSync('data/'+f,'utf8'),w);const o=[];"
       "for(const k of Object.keys(w).filter(k=>/^D_SINIRLAR/.test(k)))for(const e of w[k])"
       "o.push({id:e.id,f:e.f,t:e.t,taraflar:e.taraflar,sinif:e.sinif||e.kategori,hat:e.hat});"
       "process.stdout.write(JSON.stringify(o));")
H = json.loads(subprocess.run(["node", "-e", DOK], cwd=DEPO, capture_output=True, text=True,
                              encoding="utf-8").stdout)
tr = pyproj.Transformer.from_crs(4326, 6933, always_xy=True).transform
def bit(h):  # t:null = bugüne dek sürüyor
    return h.get("t") or "9999-12-31"


gecerli = [h for h in H if h.get("hat") and len(h["hat"]) >= 2 and h["sinif"] in ("C", "D", "E", "F")
           and (h.get("f") or "") <= GUN <= bit(h)]
erken = [h for h in H if h.get("hat") and h["sinif"] in ("C", "D", "E", "F") and "2000-01-01" <= bit(h) < "2000-12-31"]
hat_tampon = unary_union([LineString([tr(x, y) for x, y in h["hat"]]) for h in gecerli]).buffer(TOL * 1000)
kesin_tampon = unary_union([LineString([tr(x, y) for x, y in h["hat"]]) for h in gecerli
                            if h["sinif"] in ("D", "E", "F")]).buffer(TOL * 1000)

d = json.load(open(NE, encoding="utf-8"))
ulke = []
for f in d["features"]:
    p = f["properties"]
    ad = p.get("NAME_TR") or p.get("NAME") or p.get("ADMIN")
    ulke.append((ad, transform(tr, make_valid(shape(f["geometry"])))))
agac = STRtree([g for _, g in ulke])
satir = []
for i, (a, ga) in enumerate(ulke):
    for j in agac.query(ga.buffer(2000)):
        j = int(j)
        if j <= i:
            continue
        b, gb = ulke[j]
        if not ga.buffer(2000).intersects(gb):
            continue
        ort = ga.boundary.intersection(gb.buffer(2000))
        L = ort.length / 1000
        if L < 5:
            continue
        k = ort.intersection(hat_tampon).length / 1000
        kk = ort.intersection(kesin_tampon).length / 1000
        satir.append((round(100 * k / L), round(L), round(k), round(kk), a, b))
satir.sort()
cikis = ["kapsama_yuzde\tsinir_km\thatli_km\tkesin_DEF_km\tulke_a\tulke_b"] + ["\t".join(map(str, s)) for s in satir]
cikis += ["", "# 2000 içinde, son günden önce biten D/E hatlar (id\tf\tt\ttaraflar)"]
cikis += [f"{h['id']}\t{h['f']}\t{h['t']}\t{','.join(h.get('taraflar') or [])}" for h in erken]
if CIKTI:
    open(CIKTI, "w", encoding="utf-8").write("\n".join(cikis) + "\n")
eksik = [s for s in satir if s[0] < 90]
print(f"gun {GUN} tol {TOL} km · gecerli C-F hat {len(gecerli)} · cift {len(satir)} · <%90 kapsanan {len(eksik)} · "
      f"toplam {sum(s[1] for s in satir)} km, hatli {sum(s[2] for s in satir)} km · erken biten {len(erken)}")
for s in eksik[:60]:
    print("\t".join(map(str, s)))
