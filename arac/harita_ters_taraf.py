# -*- coding: utf-8 -*-
"""HARİTA TERS TARAF TARAMASI (modelsiz) — 16 Aralık 2026 (Emre: bir şehir/köy/dağ/tepe/dere yanlış tarafta kalmamalı).

Her D/E/F kesit tarihinde (varsayılan: her yıl 06-15 kesitleri), o gün geçerli (f <= g < t) her hat için,
hattın <= --menzil km (varsayılan 25) çevresindeki atlas yerleşim noktalarının o gün sahibini (d/s/v dönemi)
alır; sahip hattın iki tarafından biriyse noktanın hattın hangi yanında kaldığını (yerel düzlem, en yakın parça)
bulur ve beklenen yanla (kayıttaki `sol_taraf`) karşılaştırır.
  TERS   : nokta hattın sahibinin olmayan yanında
  YON?   : hatta uyan nokta yok, ≥2 ters: `sol_taraf` yönü ters yazılmış olabilir (önce hattı kontrol et)
  HATTA  : nokta hatta --esik km'den (varsayılan 2) yakın (iki yanda da hata payı)
Çıktı: denetim/HARITA-TERS-TARAF-1216.tsv. Düzeltme listeden KAYNAKLA yapılır; betik veri DEĞİŞTİRMEZ.
Kullanım:  py -I -X utf8 arac/harita_ters_taraf.py [--gun 1960-06-15 ...] [--menzil 40] [--esik 2] [--cikti dosya.tsv]
Geometri: hat dosyasındaki [lon,lat] dizisi (Natural Earth/geoBoundaries); CShapes gerekmez.
"""
import sys, os, io, json, math, glob, subprocess, contextlib
from collections import Counter

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
a = sys.argv
def arg(ad, vars_=None):
    return a[a.index(ad) + 1] if ad in a else vars_
MENZIL = float(arg("--menzil", 25)); ESIK = float(arg("--esik", 2))
CIKTI = arg("--cikti", os.path.join(KOK, "denetim", "HARITA-TERS-TARAF-1216.tsv"))
GUNLER = [a[i + 1] for i, x in enumerate(a) if x == "--gun"] or [
    "%d-06-15" % y for y in (1890, 1895, 1898, 1900, 1905, 1910, 1922, 1925, 1938, 1950, 1955, 1960, 1965, 1970, 1975, 1980, 1985, 1990, 2000)]
os.chdir(KOK); sys.path.insert(0, os.path.join(KOK, "arac"))
with contextlib.redirect_stdout(io.StringIO()):
    import girdi
    Y = girdi.yukle()
Y = Y[0] if isinstance(Y, tuple) else Y

def sahip(y, g):
    for p in y.get("d") or []:
        if p["f"] <= g < p["t"]: return "osmanli"
    for p in y.get("s") or []:
        if p["f"] <= g < p["t"]: return p.get("d", "?")
    return None

js = ("const fs=require('fs'),vm=require('vm');const w={};w.window=w;vm.createContext(w);"
      "for(const f of process.argv.slice(1)){try{vm.runInContext(fs.readFileSync(f,'utf8'),w)}catch(e){}}const o=[];"
      "for(const k of Object.keys(w)){if(!/^D_SINIRLAR/.test(k))continue;const v=w[k];if(Array.isArray(v))for(const d of v)"
      "if(d&&d.taraflar&&d.hat&&d.hat.length>1)o.push([d.id,d.taraflar,d.f,d.t,d.sol_taraf||null,d.hat]);}"
      "process.stdout.write(JSON.stringify(o))")
dosyalar = sorted(glob.glob("data/d_sinirlar*.js"))
HAT = json.loads(subprocess.run(["node", "-e", js] + dosyalar, capture_output=True, cwd=KOK).stdout.decode("utf-8"))
print("hat kaydı:", len(HAT), "yerleşim:", len(Y), "kesit:", len(GUNLER), file=sys.stderr)

R = 6371.0088
def en_yakin(lon, lat, hat):
    """(mesafe_km, yan) — yan: +1 sol, -1 sağ (hattın gidiş yönüne göre); yerel düzlem, en yakın parça."""
    k = math.cos(math.radians(lat)); en = (1e18, 0, False)
    n = len(hat) - 1
    for i in range(n):
        ax, ay = (hat[i][0] - lon) * k, hat[i][1] - lat
        bx, by = (hat[i + 1][0] - lon) * k, hat[i + 1][1] - lat
        dx, dy = bx - ax, by - ay; L2 = dx * dx + dy * dy
        t = 0.0 if L2 == 0 else max(0.0, min(1.0, -(ax * dx + ay * dy) / L2))
        px, py = ax + t * dx, ay + t * dy
        d2 = px * px + py * py
        if d2 < en[0]:
            cr = dx * (0 - ay) - dy * (0 - ax)      # (b-a) x (nokta-a): >0 sol
            uc = (i == 0 and t == 0.0) or (i == n - 1 and t == 1.0)   # hattın ucunda: yan belirsiz
            en = (d2, 1 if cr > 0 else -1, uc)
    return math.sqrt(en[0]) * math.radians(1) * R, en[1], en[2]

yer = [(y, y["lon"], y["lat"]) for y in Y if y.get("lon") is not None and y.get("lat") is not None]
satir = []; say = Counter(); UYUM = Counter()   # (kesit, hat) -> yan beklenenle uyan nokta sayısı
for g in GUNLER:
    sah = {}
    for y, lo, la in yer:
        s = sahip(y, g)
        if s and s != "__BOSLUK__": sah[id(y)] = s
    aktif = {}
    for hid, tar, f, t, sol, hat in HAT:
        if f <= g < t: aktif.setdefault(frozenset(tar), []).append((hid, tar, sol, hat))
    say["hat-kesit"] += sum(len(v) for v in aktif.values())
    for ciftt, grup in aktif.items():
        pad = MENZIL / 111.0 + 0.05
        kutu = []
        for hid, tar, sol, hat in grup:
            xs = [p[0] for p in hat]; ys = [p[1] for p in hat]
            kutu.append((min(xs) - pad * 2, max(xs) + pad * 2, min(ys) - pad, max(ys) + pad))
        for y, lo, la in yer:
            s = sah.get(id(y))
            if s not in ciftt: continue
            en = None
            for (hid, tar, sol, hat), (lo0, lo1, la0, la1) in zip(grup, kutu):
                if not (lo0 <= lo <= lo1 and la0 <= la <= la1): continue
                dkm, yan, uc = en_yakin(lo, la, hat)
                if en is None or dkm < en[0]: en = (dkm, yan, uc, hid, tar, sol)
            if en is None: continue
            dkm, yan, uc, hid, tar, sol = en
            if dkm > MENZIL: continue
            if uc: say["uçta-atlandı"] += 1; continue
            beklenen = None
            if sol: beklenen = 1 if s == sol else -1
            durum = []
            if beklenen is not None and yan == beklenen: UYUM[(g, hid)] += 1
            if beklenen is not None and yan != beklenen and dkm >= 0.05: durum.append("TERS")
            if dkm < ESIK: durum.append("HATTA<%gkm" % ESIK)
            if durum:
                satir.append((g, hid, y["ad"], round(lo, 4), round(la, 4), s, "|".join(tar), "sol" if beklenen == 1 else "sag" if beklenen == -1 else "?",
                              "sol" if yan == 1 else "sag", round(dkm, 2), "+".join(durum), y.get("_kaynak", "")))
                say["TERS" if "TERS" in durum else "HATTA"] += 1
# Bir hatta uyan nokta HİÇ yoksa ve ters ≥2 ise hattın sol_taraf yönü ters yazılmış olabilir: TERS yerine YON?
TERS_SAY = Counter((r[0], r[1]) for r in satir if "TERS" in r[10])
for i, r in enumerate(satir):
    if "TERS" in r[10] and UYUM[(r[0], r[1])] == 0 and TERS_SAY[(r[0], r[1])] >= 2:
        satir[i] = r[:10] + (r[10].replace("TERS", "YON?"),) + r[11:]
        say["TERS"] -= 1; say["YON?"] += 1
satir.sort(key=lambda r: (0 if "TERS" in r[10] else 1, r[0], r[1], r[9]))
os.makedirs(os.path.dirname(CIKTI), exist_ok=True)
with open(CIKTI, "w", encoding="utf-8", newline="") as fh:
    fh.write("kesit\that_id\tyerlesim\tlon\tlat\tsahip\ttaraflar\tbeklenen_yan\tbulunan_yan\tmesafe_km\tdurum\tdosya\n")
    for r in satir: fh.write("\t".join(str(x) for x in r) + "\n")
print("uçta-atlandı:", say["uçta-atlandı"], "· YON?:", say["YON?"], "· TERS:", say["TERS"], "· HATTA(<%g km):" % ESIK, say["HATTA"], "· hat-kesit çifti:", say["hat-kesit"], "· satır:", len(satir), "→", CIKTI)
