# Kıyı ölçümü: motor (NE − göl − goller.js) · OSM maskesi (yayındaki data/kiyi) · Esri altlık, z8 piksel ızgarası, km²
import base64, io, json, math, os, re, sys, time, urllib.request
import numpy as np, shapely
from PIL import Image
from rasterio import features
from rasterio.transform import Affine
from shapely.geometry import shape, Polygon
from shapely.ops import unary_union
sys.stdout.reconfigure(encoding="utf-8")
K = os.path.dirname(os.path.abspath(__file__)); V = sys.argv[1]; Z = 8; N = 256 * 2 ** Z
px = lambda lon: (lon + 180) / 360 * N
py = lambda lat: (1 - math.asinh(math.tan(math.radians(lat))) / math.pi) / 2 * N
KUTU = {"Hazar kuzeyi": (46.3, 44.3, 54.2, 47.6), "Aral": (57.6, 43.0, 62.3, 47.2), "Urmiye": (44.7, 36.8, 46.3, 38.6)}
def karo(x, y):
    p = f"{K}/karo_{Z}_{x}_{y}.jpg"
    if not os.path.exists(p):
        u = f"https://server.arcgisonline.com/ArcGIS/rest/services/World_Physical_Map/MapServer/tile/{Z}/{y}/{x}"
        open(p, "wb").write(urllib.request.urlopen(u, timeout=30).read()); time.sleep(.15)
    return np.asarray(Image.open(p).convert("RGB")).astype(int)
def merc(g): return shapely.transform(g, lambda c: np.column_stack([(c[:, 0] + 180) / 360 * N, (1 - np.arcsinh(np.tan(np.radians(c[:, 1]))) / math.pi) / 2 * N]))
def oku(ad): return json.load(open(f"{V}/{ad}", encoding="utf-8"))["features"]
def maske(ad):
    t = open(f"{K}/{ad}.js", encoding="utf-8").read(); b = base64.b64decode(re.search(r'su:"([^"]+)"', t).group(1)); i = 0
    def v():
        nonlocal i
        z = k = 0
        while True:
            c = b[i]; i += 1; z |= (c & 127) << k; k += 7
            if not c & 128: return -((z + 1) >> 1) if z & 1 else z >> 1
    D = 1 << 19; out = []
    for _ in range(v()):
        hs = []
        for _ in range(v()):
            x = y = 0; r = []
            for _ in range(v()):
                x += v(); y += v(); r.append((x / D * 360, math.degrees(math.atan(math.sinh(2 * math.pi * y / D)))))
            hs.append(r)
        out.append(shapely.make_valid(Polygon(hs[0], hs[1:])))
    return out
su = maske("k_7_4") + maske("k_8_4")
if os.path.exists(K + "/k_7_3.js"): su += maske("k_7_3")
land, lakes = oku("ne_10m_land.geojson"), oku("ne_10m_lakes.geojson")
DOGAL = {"Lake Il'Men'", "Ozero Kubenskoye", "Mjøsa", "Kostroma Reservoir"}
t = open(K + "/goller.js", encoding="utf-8").read(); aral = Polygon([tuple(map(float, p)) for p in re.findall(r"\[(\d+\.\d+), (\d+\.\d+)\]", t[t.index("coordinates:"):])])
NOT = {}
for n in (469, 746, 747, 748, 787):
    m = re.search(r'"geo":(\[\[.*?\]\])', open(f"{K}/{n}.md", encoding="utf-8").read()); NOT[n] = shapely.make_valid(Polygon(json.loads(m.group(1))))
print("goller.js Aral km² (kaba)", round(aral.area * 111.32 ** 2 * math.cos(math.radians(45))))
SON = {}
for ad, (a, b, c, d) in KUTU.items():
    x0, x1, y0, y1 = int(px(a)) // 256, int(px(c)) // 256, int(py(d)) // 256, int(py(b)) // 256
    im = np.concatenate([np.concatenate([karo(x, y) for x in range(x0, x1 + 1)], 1) for y in range(y0, y1 + 1)], 0)
    T = Affine(1, 0, x0 * 256, 0, 1, y0 * 256); sek = im.shape[:2]; kutu = shapely.box(a, b, c, d)
    R = lambda gs: features.rasterize([(merc(g), 1) for g in gs if not g.is_empty], out_shape=sek, transform=T, fill=0, dtype="uint8").astype(bool) if any(not g.is_empty for g in gs) else np.zeros(sek, bool)
    kes = lambda fs, al=0: [g for f in fs for g in [shape(f["geometry"]).buffer(0)] if g.intersects(kutu) and g.area > al for g in [g.intersection(kutu.buffer(1))]]
    gol = [f for f in lakes if f["properties"].get("featurecla") != "Reservoir" or f["properties"].get("name") in DOGAL]
    kutum = R([kutu]); satir = (np.arange(sek[0]) + .5 + y0 * 256) / N
    lat = np.degrees(np.arctan(np.sinh(math.pi * (1 - 2 * satir)))); km2 = np.repeat(((40075.017 / N * np.cos(np.radians(lat))) ** 2)[:, None], sek[1], 1)
    ne = R(kes(land)); g1 = R(kes(gol, .02)); g2 = R([aral]) ; motor = ne & ~g1 & ~g2
    osm = ~R([g.intersection(kutu.buffer(.5)) for g in su if g.intersects(kutu)])
    r, g, bl = im[..., 0], im[..., 1], im[..., 2]; esri = ~((bl - r > 45) & (bl > 170))          # su: mavi baskın
    SON[ad] = (motor, osm, esri)
    def yaz(et, m):
        A = lambda q: round(float(km2[q & m].sum())); t = A(np.ones(sek, bool))
        print(f"{et:22} alan {t:7} | kara: motor {A(motor):6} OSM {A(osm):6} Esri {A(esri):6} | boyasız kalan Esri karası {A(~motor & esri):6} → OSM'le {A(~osm & esri):6} | Esri suyuna taşan {A(motor & ~esri):6} → OSM'le {A(osm & ~esri):6} | motor≠OSM {A(motor ^ osm):6}")
    print("==", ad); yaz("kutu", kutum)
    for n, p in NOT.items():
        if p.intersects(kutu): yaz("#%d" % n, R([p]) & kutum)
    Image.fromarray(np.where(kutum[..., None], np.stack([np.where(motor, 230, 60), np.where(osm, 230, 60), np.where(esri, 230, 60)], -1), 0).astype("uint8")).save(f"{K}/fark-{ad.split()[0]}.png")
