# -*- coding: utf-8 -*-
"""KAPSAMA (GÜN): verilen günde sahipli hiçbir yerleşime TAVAN km'den yakın olmayan kara.

Post-it #302 ("bir daha olmasın"). Motor her peteği TAVAN_KM (200 km) yarıçapla sınırlar
(arac/uret_petek.py); sahipli noktaya bundan uzak kara boyasız kalır. `denetle_kapsama.py`
bütün yerleşimlere uzaklığı ölçer, GÜNE ve SAHİBE bakmaz; bu araç o eksiği kapatır.
Motora, denetle.py'ye ve veriye DOKUNMAZ; yalnız ölçer.

Kullanım:
    py arac/kapsama_gun.py --gun 1999-12-10
    py arac/kapsama_gun.py --gun 1999-12-10 --kutu 34,12,60,33 --adim 0.25
    py arac/kapsama_gun.py --gun 1999-12-10 --tavan-hucre 40      # aşılırsa çıkış 1
Ülke adı Natural Earth 10m (bugünkü sınır) iledir: yalnız "nerede" demek için, sahiplik iddiası değil.
SINIR: uzaklık kuş uçuşudur; motorun duvarı (deniz, sırt, nehir) ve B dolgusu hesaba katılmaz.
Çıkış: 0 ölçüldü · 1 tavan aşıldı · 2 ölçülemedi. Boyasız kara her zaman hata değildir
(CLAUDE.md "Çöl/bozkır/ıssız alan sahipliği": eski devirlerde ötesi boş kalabilir).
"""
import argparse
import io
import json
import os
import sys

import numpy as np
import shapely
from shapely.geometry import shape

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
R = 6371.0088

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import girdi  # noqa: E402 — motorun okuyucusu; liste ve ayrıştırma BURADA KOPYALANMAZ
import gun as _gun  # noqa: E402


def sahipli_yerlesimler(gun):
    """[(ad, lon, lat, sahip)] — o gün s:/d:/v: dönemi olanlar; __BOSLUK__ sahip sayılmaz."""
    G = _gun.gun(gun)

    def ic(p):
        return (not p.get("f") or _gun.gun(p["f"]) <= G) and (not p.get("t") or _gun.gun(p["t"]) > G)

    o = []
    for y in girdi.yukle(sessiz=True):
        if (y.get("kur") and _gun.gun(y["kur"]) > G) or (y.get("bit") and _gun.gun(y["bit"]) <= G):
            continue
        sahip = "osmanli" if any(ic(p) for k in ("d", "v") for p in y.get(k) or []) else next(
            (p["d"] for p in y.get("s") or [] if ic(p) and p.get("d") and p["d"] != "__BOSLUK__"), None)
        if sahip:
            o.append((y["ad"], y["lon"], y["lat"], sahip))
    return o


def birim(lon, lat):
    a, b = np.radians(lon), np.radians(lat)
    return np.column_stack([np.cos(b) * np.cos(a), np.cos(b) * np.sin(a), np.sin(b)])


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("--gun", required=True)
    p.add_argument("--km", type=float, default=200.0, help="motorun TAVAN_KM'i (varsayılan 200)")
    p.add_argument("--adim", type=float, default=0.5, help="ızgara adımı, derece")
    p.add_argument("--kutu", help="lon0,lat0,lon1,lat1 (varsayılan: dünya, 60G-80K)")
    p.add_argument("--tavan-hucre", type=int, help="boş hücre sayısı bunu aşarsa çıkış 1")
    p.add_argument("--json", help="boş hücreleri bu dosyaya yaz")
    a = p.parse_args()

    try:
        Y = sahipli_yerlesimler(a.gun)
    except Exception as e:  # okunamayan girdi "temiz" sayılmaz
        print("ÖLÇÜLEMEDİ: yerleşim verisi okunamadı:", e)
        return 2
    if not Y:
        print("ÖLÇÜLEMEDİ: %s gününde sahipli yerleşim bulunamadı" % a.gun)
        return 2

    kutu = [float(x) for x in a.kutu.split(",")] if a.kutu else [-180.0, -60.0, 180.0, 80.0]
    lon, lat = np.meshgrid(np.arange(kutu[0] + a.adim / 2, kutu[2], a.adim),
                           np.arange(kutu[1] + a.adim / 2, kutu[3], a.adim))
    lon, lat = lon.ravel(), lat.ravel()
    ulke = np.full(lon.size, "", dtype=object)
    with io.open(os.path.join(KOK, "veri-kaynak", "ne_10m_admin_0_countries.geojson"), encoding="utf-8") as f:
        for ft in json.load(f)["features"]:
            g = shape(ft["geometry"])
            x0, y0, x1, y1 = g.bounds
            aday = np.flatnonzero((lon >= x0) & (lon <= x1) & (lat >= y0) & (lat <= y1) & (ulke == ""))
            if aday.size:
                shapely.prepare(g)
                ulke[aday[shapely.contains_xy(g, lon[aday], lat[aday])]] = ft["properties"].get("ADMIN") or "?"
    kara = ulke != ""
    lon, lat, ulke = lon[kara], lat[kara], ulke[kara]

    S = birim(np.array([x[1] for x in Y]), np.array([x[2] for x in Y]))
    H = birim(lon, lat)
    uz, en = np.empty(lon.size), np.empty(lon.size, dtype=int)
    for i in range(0, lon.size, 2000):
        # macOS Accelerate matmul'u sahte taşma uyarısı basar; sonuç aşağıda sonluluk denetiminden geçer
        with np.errstate(all="ignore"):
            c = H[i:i + 2000] @ S.T
        en[i:i + 2000] = c.argmax(1)
        uz[i:i + 2000] = R * np.arccos(np.clip(c.max(1), -1, 1))
    if not np.isfinite(uz).all():
        print("ÖLÇÜLEMEDİ: uzaklık hesabı sonlu değil")
        return 2
    bos = uz > a.km
    alan = (a.adim * 111.195) ** 2 * np.cos(np.radians(lat))

    print("gün %s · sahipli yerleşim %d · kara hücresi %d (%.2f°) · %g km'den uzak %d hücre, ~%d bin km²"
          % (a.gun, len(Y), lon.size, a.adim, a.km, int(bos.sum()), round(alan[bos].sum() / 1000)))
    for u in sorted(set(ulke[bos]), key=lambda u: -alan[bos & (ulke == u)].sum()):
        m = np.flatnonzero(bos & (ulke == u))
        k = m[uz[m].argmax()]
        print("  %-28s %5d hücre  ~%5d bin km²  en uzak %4d km @ %.2fK %.2fD (en yakın: %s, %s)"
              % (u, m.size, round(alan[m].sum() / 1000), round(uz[k]), lat[k], lon[k], Y[en[k]][0], Y[en[k]][3]))
    if a.json:
        with io.open(a.json, "w", encoding="utf-8") as f:
            json.dump([[float(lon[i]), float(lat[i]), round(float(uz[i]), 1), ulke[i]] for i in np.flatnonzero(bos)],
                      f, ensure_ascii=False)
    if a.tavan_hucre is not None and bos.sum() > a.tavan_hucre:
        print("TAVAN AŞILDI: %d > %d" % (bos.sum(), a.tavan_hucre))
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
