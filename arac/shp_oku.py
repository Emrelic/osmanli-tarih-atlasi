# -*- coding: utf-8 -*-
"""Bagimliliksiz minimal shapefile okuyucu (Polygon tipi 5/15, dbf). Natural Earth admin-1 icin.
oku(yol_onek) -> [(ozellik_sozlugu, shapely geometri)]"""
import struct
from shapely.geometry import Polygon, MultiPolygon
from shapely.ops import unary_union


def _dbf(yol):
    d = open(yol + ".dbf", "rb").read()
    n, hlen, rlen = struct.unpack("<IHH", d[4:12])
    alanlar, o = [], 32
    while d[o] != 0x0D:
        ad = d[o:o + 11].split(b"\0")[0].decode("ascii")
        alanlar.append((ad, d[o + 16]))
        o += 32
    out = []
    for i in range(n):
        r = d[hlen + i * rlen: hlen + (i + 1) * rlen]
        p, kayit = 1, {}
        for ad, ln in alanlar:
            kayit[ad] = r[p:p + ln].decode("utf-8", "replace").strip("\0 ")
            p += ln
        out.append(kayit)
    return out


def _halka_alan(h):
    return sum(h[i][0] * h[i + 1][1] - h[i + 1][0] * h[i][1] for i in range(len(h) - 1)) / 2


def _shp(yol):
    d = open(yol + ".shp", "rb").read()
    o, geos = 100, []
    while o < len(d):
        ln = struct.unpack(">i", d[o + 4:o + 8])[0] * 2
        icerik = d[o + 8:o + 8 + ln]
        o += 8 + ln
        tip = struct.unpack("<i", icerik[:4])[0]
        if tip == 0:
            geos.append(None)
            continue
        nparts, npts = struct.unpack("<ii", icerik[36:44])
        parts = list(struct.unpack("<%di" % nparts, icerik[44:44 + 4 * nparts])) + [npts]
        p0 = 44 + 4 * nparts
        pts = [struct.unpack("<2d", icerik[p0 + 16 * i:p0 + 16 * i + 16]) for i in range(npts)]
        halkalar = [pts[parts[i]:parts[i + 1]] for i in range(nparts)]
        dis, ic = [], []
        for h in halkalar:
            (dis if _halka_alan(h) < 0 else ic).append(h)   # shapefile: disi saat yonu (alan<0)
        polys = [Polygon(h) for h in dis]
        for h in ic:
            pg = Polygon(h)
            for i, P in enumerate(polys):
                if P.contains(pg.representative_point()):
                    polys[i] = Polygon(P.exterior, list(P.interiors) + [h])
                    break
        geos.append(unary_union(polys) if polys else None)
    return geos


def oku(yol):
    return list(zip(_dbf(yol), _shp(yol)))
