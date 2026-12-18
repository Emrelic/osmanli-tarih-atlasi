# -*- coding: utf-8 -*-
"""T1 (ortak akıl 18.12): sınır hattı iki yakası × en yakın yerleşim sahibi taraması.

Kullanım: py arac/sinir_tasma_tara.py [gun=2000-12-31] [cikti.tsv]
Her o gün geçerli C/D/E/F hattı boyunca ~10 km'de bir, hattın iki yakasına 5 ve 15 km dik örnek
nokta alınır. Örnek noktanın EN YAKIN sahnedeki yerleşiminin boya anahtarı, hattın o yakasının
(`sol_taraf` / öteki taraf) boya anahtarına eşit değilse "taşma" sayılır. Ardışık taşmalar
kesim olarak birleştirilir ve kesim için "hangi nokta taşıyor, eksik nokta nerede" yazılır.

Bu, koşu gerektirmeyen ön taramadır: motorun duvarlarını, dolgu kurallarını ve d_katman
yaslamasını BİLMEZ (gerçek boyamadan fazla alarm verebilir). Amacı tek tek post-it yerine
eksik/sahipsiz nokta adaylarını topluca listelemektir. Sahne kuralı (yaklaşık):
  · gün o yerleşimin bir s: dönemi içinde → sahibi d (`__BOSLUK__` = boyasız)
  · dönem yok, bit yok ya da bit > gün → boyasız delik (sahipsiz yaşayan nokta, K2)
  · dönem yok, bit ≤ gün, yazılı dönemi var → sahneden çıkar (motor devir_kumesi)
  · dönem yok, bit ≤ gün, hiç dönem yazılmamış → boyasız delik (#253 türü ölü nokta)
"""
import ctypes, io, json, math, os, subprocess, sys
from contextlib import redirect_stdout

sys.stdout.reconfigure(encoding="utf-8")
try:
    ctypes.windll.kernel32.SetPriorityClass(ctypes.windll.kernel32.GetCurrentProcess(), 0x40)
except Exception:
    pass
import numpy as np
from scipy.spatial import cKDTree

DEPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(DEPO, "arac"))
os.chdir(DEPO)
import girdi  # noqa: E402

GUN = sys.argv[1] if len(sys.argv) > 1 else "2000-06-15"  # son gün (12-31) dönem bitişine denk gelir
CIKTI = sys.argv[2] if len(sys.argv) > 2 else None
ADIM_KM, OFSET_KM = 10.0, (5.0, 15.0)

with redirect_stdout(io.StringIO()):
    Y = girdi.yukle(sessiz=True)
    DV = girdi.oku_devletler()
BOYA = {d["id"]: (d.get("harita") or d["id"]) for d in DV}
AD = {d["id"]: d.get("ad") or d["id"] for d in DV}


def sahne(y):
    """(durum, sahip) ya da None (sahnede değil)."""
    ss = y.get("s") or []
    for p in ss:
        if (p.get("f") or "") <= GUN < (p.get("t") or "9999"):
            return ("bosluk" if p.get("d") == "__BOSLUK__" else "sahip", p.get("d"))
    kur, bit = y.get("kur"), y.get("bit")
    if kur and kur > GUN:
        return None
    if bit and bit <= GUN:
        return None if ss else ("olu", None)
    return ("sahipsiz", None)


N = []
for y in Y:
    if y.get("lat") is None or y.get("lon") is None:
        continue
    s = sahne(y)
    if s:
        N.append((y["ad"], y["lat"], y["lon"], s[0], s[1]))
lat0 = np.radians([n[1] for n in N])
XYZ = np.c_[np.cos(lat0) * np.cos(np.radians([n[2] for n in N])),
            np.cos(lat0) * np.sin(np.radians([n[2] for n in N])), np.sin(lat0)]
agac = cKDTree(XYZ)

DOK = ("const fs=require('fs'),vm=require('vm');const w={};w.window=w;vm.createContext(w);"
       "for(const f of fs.readdirSync('data').filter(x=>/^d_sinirlar.*\\.js$/.test(x)))"
       "vm.runInContext(fs.readFileSync('data/'+f,'utf8'),w);const o=[];"
       "for(const k of Object.keys(w).filter(k=>/^D_SINIRLAR/.test(k)))for(const e of w[k])"
       "o.push({id:e.id,f:e.f,t:e.t,taraflar:e.taraflar,sol:e.sol_taraf,sinif:e.sinif||e.kategori,hat:e.hat});"
       "process.stdout.write(JSON.stringify(o));")
H = json.loads(subprocess.run(["node", "-e", DOK], capture_output=True, text=True, encoding="utf-8").stdout)
H = [h for h in H if h.get("hat") and len(h["hat"]) >= 2 and h["sinif"] in ("C", "D", "E", "F")
     and (h.get("f") or "") <= GUN <= (h.get("t") or "9999") and h.get("sol") and len(h.get("taraflar") or []) == 2]


def km_ofset(lon, lat, dx_km, dy_km):
    return lon + dx_km / (111.32 * math.cos(math.radians(lat))), lat + dy_km / 110.574


def en_yakin(lon, lat):
    la, lo = math.radians(lat), math.radians(lon)
    d, i = agac.query([math.cos(la) * math.cos(lo), math.cos(la) * math.sin(lo), math.sin(la)])
    return N[i], d * 6371.0


kesimler = []
kesim_ix = {}
olcum = 0
for h in H:
    sol = h["sol"]
    sag = [t for t in h["taraflar"] if t != sol]
    if not sag:
        continue
    sag = sag[0]
    sonraki = 0.0  # bir sonraki örneğin bu parçadaki uzaklığı (adım köşeler boyunca taşınır)
    pts = h["hat"]
    for k in range(len(pts) - 1):
        (x1, y1), (x2, y2) = pts[k], pts[k + 1]
        dx = (x2 - x1) * 111.32 * math.cos(math.radians((y1 + y2) / 2))
        dy = (y2 - y1) * 110.574
        L = math.hypot(dx, dy)
        if L == 0:
            continue
        nx, ny = -dy / L, dx / L  # sola dik birim
        orn = np.arange(sonraki, L, ADIM_KM)
        sonraki = (orn[-1] + ADIM_KM - L) if len(orn) else (sonraki - L)
        for u in orn:
            mx, my = km_ofset(x1, y1, dx * u / L, dy * u / L)
            for yaka, bek, isaret in (("sol", sol, 1), ("sag", sag, -1)):
                for o in OFSET_KM:
                    px, py = km_ofset(mx, my, isaret * nx * o, isaret * ny * o)
                    (ad, nlat, nlon, durum, d), mes = en_yakin(px, py)
                    olcum += 1
                    tamam = durum == "sahip" and BOYA.get(d, d) == BOYA.get(bek, bek)
                    if not tamam:
                        anahtar = (h["id"], yaka, ad)
                        if anahtar in kesim_ix:
                            kesimler[kesim_ix[anahtar]]["n"] += 1
                            kesimler[kesim_ix[anahtar]]["son"] = (round(py, 3), round(px, 3))
                        else:
                            kesim_ix[anahtar] = len(kesimler)
                            kesimler.append({"anahtar": anahtar, "hat": h["id"], "yaka": yaka, "beklenen": bek,
                                             "nokta": ad, "durum": durum, "boyayan": d, "mesafe": round(mes),
                                             "bas": (round(py, 3), round(px, 3)), "son": (round(py, 3), round(px, 3)),
                                             "n": 1})
# kesim uzunluğu ≈ n örnek × adım / 2 ofset
for k in kesimler:
    k["km"] = round(k["n"] * ADIM_KM / len(OFSET_KM))
kesimler = [k for k in kesimler if k["km"] >= 10]
kesimler.sort(key=lambda k: -k["km"])
tur = {}
for k in kesimler:
    tur[k["durum"]] = tur.get(k["durum"], 0) + k["km"]
satirlar = ["km\tdurum\that\tyaka\tbeklenen\tboyayan_nokta\tnokta_sahibi\tmesafe_km\tbas_latlon\tson_latlon"]
for k in kesimler:
    satirlar.append(f"{k['km']}\t{k['durum']}\t{k['hat']}\t{k['yaka']}\t{AD.get(k['beklenen'], k['beklenen'])}\t"
                    f"{k['nokta']}\t{AD.get(k['boyayan'], k['boyayan'] or '-')}\t{k['mesafe']}\t"
                    f"{k['bas'][0]},{k['bas'][1]}\t{k['son'][0]},{k['son'][1]}")
delik, hat_top = {}, {}
for k in kesimler:
    if k["durum"] != "sahip":
        delik[(k["nokta"], k["durum"])] = delik.get((k["nokta"], k["durum"]), 0) + k["km"]
    else:
        hat_top[k["hat"]] = hat_top.get(k["hat"], 0) + k["km"]
ozet = ["", "# K2 — delik bırakan noktalar (nokta\tdurum\tkm)"]
ozet += [f"{a}\t{d}\t{v}" for (a, d), v in sorted(delik.items(), key=lambda x: -x[1])]
ozet += ["", "# K1 — en çok taşan hatlar (hat\tkm)"]
ozet += [f"{a}\t{v}" for a, v in sorted(hat_top.items(), key=lambda x: -x[1])]
if CIKTI:
    open(CIKTI, "w", encoding="utf-8").write("\n".join(satirlar + ozet) + "\n")
print(f"K2 delik bırakan nokta: {len(delik)} · K1 taşan hat: {len(hat_top)}")
print(f"gun {GUN} · sahnede nokta {len(N)} · hat {len(H)} · örnek {olcum} · kesim(≥10 km) {len(kesimler)} · "
      f"toplam {sum(k['km'] for k in kesimler)} km · türe göre km {tur}")
for s in satirlar[:41]:
    print(s)
