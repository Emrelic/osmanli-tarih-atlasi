# -*- coding: utf-8 -*-
"""Prototip ortak parçalar: yerleşim okuma, DEM sürtünmesi, Dijkstra (motorun aynası), PNG yazıcı.
Motor dosyalarına DOKUNMAZ; kendi başına çalışır (scratchpad)."""
import re, glob, math, heapq, zlib, struct, os
import numpy as np

REPO = "/Users/emregokmen/Documents/GitHub/osmanli-tarih-atlasi/.claude/worktrees/motor-kok-neden-1225-febd73"
DEM = "/Users/emregokmen/Documents/GitHub/osmanli-tarih-atlasi/veri-kaynak/yukseklik/etopo2022_30s_atlas.tif"

def eslesen_koseli(s, i):
    """s[i]=='[' ise kapanan ']' indeksini döndür (tırnak içini atlar)."""
    d = 0; q = False
    for k in range(i, len(s)):
        c = s[k]
        if c == '"': q = not q
        elif not q:
            if c == '[': d += 1
            elif c == ']':
                d -= 1
                if d == 0: return k
    return -1

def yerlesim_oku(kutu, gun):
    """kutu=(lat0,lat1,lon0,lon1). Döner: [(ad,lat,lon,sahip|None)]  (s: zincirinden o günkü sahip)"""
    out = []
    for f in sorted(glob.glob(REPO + "/data/yerlesimler*.js")):
        t = open(f, encoding="utf8").read()
        for m in re.finditer(r'\{\s*ad:"([^"]+)"', t):
            a = m.start()
            n = t.find('{ ad:"', m.end())
            blok = t[a: n if n > 0 else a + 20000]
            la = re.search(r'\blat:(-?[\d.]+)', blok); lo = re.search(r'\blon:(-?[\d.]+)', blok)
            if not la or not lo: continue
            lat, lon = float(la.group(1)), float(lo.group(1))
            if not (kutu[0] <= lat <= kutu[1] and kutu[2] <= lon <= kutu[3]): continue
            sahip = None
            si = blok.find(' s:[')
            if si >= 0:
                sj = eslesen_koseli(blok, si + 3)
                for x in re.finditer(r'\{f:"([^"]+)",t:"([^"]+)",d:"([^"]+)"', blok[si:sj + 1]):
                    if x.group(1) <= gun < x.group(2): sahip = x.group(3); break
            kur = re.search(r'\bkur:"([\d-]+)"', blok)
            if kur and kur.group(1) > gun: sahip = None
            out.append((m.group(1), lat, lon, sahip))
    return out

def dem_surt(kutu, adim, carpan=0.005):
    """Motorun _kvsurt'unu aynalar: 0.05° ortalama DEM -> np.gradient -> 1+0.005*|grad| (m/hücre).
    Daha ince adımda motorun 0.05 kalibrasyonunu KORUMAK için eğim 0.05'e göre ölçeklenir (m/0.05° birimi)."""
    import rasterio
    from rasterio.windows import from_bounds
    lat0, lat1, lon0, lon1 = kutu
    ny = int(round((lat1 - lat0) / adim)); nx = int(round((lon1 - lon0) / adim))
    with rasterio.open(DEM) as ds:
        w = from_bounds(lon0, lat0, lon1, lat1, transform=ds.transform)
        z = ds.read(1, window=w, out_shape=(ny, nx), resampling=rasterio.enums.Resampling.average).astype("float32")
    z = np.flipud(z)                      # satır0 = güney
    gy, gx = np.gradient(z)
    egim = np.hypot(gx, gy) * (0.05 / adim)   # m / (0.05° hücre) — motorun birimi
    return z, 1.0 + carpan * egim

def dijkstra(surt, lat0, lon0, adim, tohum, yon16=False):
    """Çok kaynaklı Dijkstra, motorun adım bedeli: hypot(dx*di, dy*dj) * surt[hedef]. tohum={hücre:(etiket)}.
    Döner (uzak[ny,nx], etiket[ny,nx])"""
    ny, nx = surt.shape
    dy = adim * 111.32
    uzak = np.full(ny * nx, np.inf); et = np.full(ny * nx, -1, dtype=np.int32)
    yon = [(1,0),(-1,0),(0,1),(0,-1),(1,1),(1,-1),(-1,1),(-1,-1)]
    if yon16: yon += [(2,1),(1,2),(-1,2),(-2,1),(-2,-1),(-1,-2),(1,-2),(2,-1)]
    q = []
    for (j, i), e in tohum.items():
        h = j * nx + i
        if uzak[h] > 0: uzak[h] = 0.0; et[h] = e; heapq.heappush(q, (0.0, h))
    sf = surt.ravel().tolist()
    cosl = [math.cos(math.radians(lat0 + (j + 0.5) * adim)) for j in range(ny)]
    while q:
        d, h = heapq.heappop(q)
        if d > uzak[h]: continue
        j, i = divmod(h, nx)
        dx = dy * cosl[j]
        for di, dj in yon:
            a, b = i + di, j + dj
            if not (0 <= a < nx and 0 <= b < ny): continue
            k = b * nx + a
            nd = d + math.hypot(dx * di, dy * dj) * sf[k]
            if nd < uzak[k]:
                uzak[k] = nd; et[k] = et[h]; heapq.heappush(q, (nd, k))
    return uzak.reshape(ny, nx), et.reshape(ny, nx)

def png_yaz(yol, rgb):
    """rgb: (H,W,3) uint8. Saf zlib PNG."""
    h, w, _ = rgb.shape
    raw = b"".join(b"\x00" + rgb[r].tobytes() for r in range(h))
    def ck(t, d):
        c = struct.pack(">I", len(d)) + t + d
        return c + struct.pack(">I", zlib.crc32(t + d) & 0xffffffff)
    open(yol, "wb").write(b"\x89PNG\r\n\x1a\n" + ck(b"IHDR", struct.pack(">IIBBBBB", w, h, 8, 2, 0, 0, 0)) + ck(b"IDAT", zlib.compress(raw, 6)) + ck(b"IEND", b""))

def km(lat1, lon1, lat2, lon2):
    return math.hypot((lat2 - lat1) * 111.32, (lon2 - lon1) * 111.32 * math.cos(math.radians((lat1 + lat2) / 2)))
