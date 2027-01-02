# Dünya: NE kara ile yayındaki OSM maskesi (data/kiyi, 72 hücre) farkı; 0,02° ızgara, göller iki yanda da aynı (NE) ⇒ fark yalnız deniz kıyısı
import base64, collections, json, math, os, re, sys
import numpy as np, shapely
from rasterio import features
from rasterio.transform import from_origin
from shapely.geometry import shape, Polygon
sys.stdout.reconfigure(encoding="utf-8")
V, KD = sys.argv[1], sys.argv[2]; A = .02; W, H = 18000, 7200; T = from_origin(-180, 84, A, A)
kose = 0; su = []
for ad in sorted(os.listdir(KD)):
    b = base64.b64decode(re.search(r'su:"([^"]+)"', open(f"{KD}/{ad}", encoding="utf-8").read()).group(1)); i = 0
    def v():
        global i
        z = k = 0
        while True:
            c = b[i]; i += 1; z |= (c & 127) << k; k += 7
            if not c & 128: return -((z + 1) >> 1) if z & 1 else z >> 1
    D = 1 << 19
    for _ in range(v()):
        hs = []
        for _ in range(v()):
            n = v(); kose += n; x = y = 0; r = []
            for _ in range(n):
                x += v(); y += v(); r.append((x / D * 360, math.degrees(math.atan(math.sinh(2 * math.pi * y / D)))))
            hs.append(r)
        su.append(Polygon(hs[0], hs[1:]))
S = features.rasterize([(g, 1) for g in su], out_shape=(H, W), transform=T, dtype="uint8").astype(bool)
ne = features.rasterize([(f["geometry"], 1) for f in json.load(open(V + "/ne_10m_land.geojson", encoding="utf-8"))["features"]], out_shape=(H, W), transform=T, dtype="uint8").astype(bool)
gl = features.rasterize([(f["geometry"], 1) for f in json.load(open(V + "/ne_10m_lakes.geojson", encoding="utf-8"))["features"]], out_shape=(H, W), transform=T, dtype="uint8").astype(bool)
lat = 84 - (np.arange(H) + .5) * A; km = (np.cos(np.radians(lat)) * (A * 111.32) ** 2)[:, None]
osm = ~S; print("OSM maske köşesi (deniz + göl, sadeleştirilmiş)", kose)
for et, m in (("kara olacak (bugün deniz)", ~ne & osm & ~gl), ("deniz olacak (bugün kara)", ne & ~osm & ~gl)):
    a = m * km; print(et, round(a.sum()), "km²")
    k = a.reshape(H // 200, 200, W // 200, 200).sum((1, 3)); s = np.argsort(k.ravel())[::-1][:9]
    print("   ", " · ".join(f"{84-4*(q//90)-4}..{84-4*(q//90)}K {-180+4*(q%90)}..{-176+4*(q%90)}D {k.ravel()[q]:.0f}" for q in s))
