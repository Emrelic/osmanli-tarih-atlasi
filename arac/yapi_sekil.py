# -*- coding: utf-8 -*-
"""yapi_sekil.py — gövde ŞEKLİNDEN KORİDOR/YARIMADA (KYR) bulur (YALNIZ OKUR).

Her ayrık gövde (devlet + dönemin petek listesi) bir kez ızgaraya basılır; sonra:
  ÇIKINTI (yarımada/koridor): gövde ∖ açma(gövde, r)  — r hücre yarıçaplı açmanın silemediği ince uzantı
  GİRİNTİ (üç yanı çevrili boşluk/yabancı sokulma): kapama(gövde, r) ∖ gövde, KARA olan kısım
Bileşen ölçütleri (ızgara): ≥ MIN_HUCRE hücre, uzunluk/ortalama genişlik ≥ EN_AZ_ORAN (derinlik > ağız genişliği),
genişlik ≤ EN_COK_GENISLIK hücre. Uzunluk/genişlik bileşenin ana ekseninden (PCA) tahmin edilir.
Bilinen sınır: kıyı yarımadaları (İtalya, Florida) gerçektir ve de KYR olarak kaydedilir — doğrulama işi insana kalır;
kayıt yalnız "bu şekil var" der, "hata" demez.
"""
import os
import sys

import numpy as np
from scipy import ndimage

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from esklav_tara import govde  # noqa: E402
from gun import dizgi  # noqa: E402
from yapi_raster import Izgara, yukle, kara_maskesi  # noqa: E402

R = 2                     # açma/kapama yarıçapı (hücre) — 0,25° ızgarada ≈ 55 km
MIN_HUCRE = 8
EN_AZ_ORAN = 2.0
EN_COK_GENISLIK = 6.0     # hücre


def disk(r):
    y, x = np.ogrid[-r:r + 1, -r:r + 1]
    return (x * x + y * y) <= r * r + 1


def ozellik(jj, ii, iz):
    n = len(jj)
    if n < 3:
        return 0.0, 0.0
    c = np.cov(np.vstack([jj.astype(float), ii.astype(float)]))
    w = np.sort(np.linalg.eigvalsh(c))
    uz = 4.0 * np.sqrt(max(w[1], 1e-9))
    ge = 4.0 * np.sqrt(max(w[0], 1e-9))
    return uz, ge


def sekiller(maske, kara, iz, yap):
    """maske: bbox içi gövde maskesi (pad'li). → [(tur, jj, ii, uzunluk, genislik)]"""
    out = []
    ac = ndimage.binary_opening(maske, structure=yap)
    for tur, m in (("CIKINTI", maske & ~ac),
                   ("GIRINTI", ndimage.binary_closing(maske, structure=yap) & ~maske & kara)):
        cl, n = ndimage.label(m)
        for i in range(1, n + 1):
            jj, ii = np.nonzero(cl == i)
            if len(jj) < MIN_HUCRE:
                continue
            uz, ge = ozellik(jj, ii, iz)
            if ge <= EN_COK_GENISLIK and ge > 0 and uz / ge >= EN_AZ_ORAN:
                out.append((tur, jj, ii, uz, ge))
    return out


def tara(a, defter):
    iz = Izgara(a.adim)
    kok = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
    kara = kara_maskesi(iz, os.path.join(kok, "veri-kaynak", "motor_kara.geojson"), a.onbellek)
    par, ph, opar, oph, donem = yukle(a.veri)
    onb = {}
    yap = disk(R)
    bulunan = {}   # (devlet, tur, bolge) -> [ (f, t, uz, ge, lon, lat, km2) ]
    gorulen = {}
    for f, t, dev, fs, (tur, g) in sorted(donem, key=lambda d: (d[2], d[0])):
        anahtar = (dev, tur, tuple(g or ()))
        if anahtar in gorulen:
            sonuc = gorulen[anahtar]
        else:
            pp, hh = (par, ph) if tur == "d" else (opar, oph)
            polys = []
            for x in g or []:
                polys.extend(govde([x], pp, hh))
            if not polys:
                gorulen[anahtar] = []
                continue
            hs = np.unique(np.concatenate([iz.petek_hucre(p) for p in polys]))
            jj, ii = hs // iz.nx, hs % iz.nx
            j0, j1 = max(jj.min() - 4, 0), min(jj.max() + 5, iz.ny)
            i0, i1 = max(ii.min() - 4, 0), min(ii.max() + 5, iz.nx)
            m = np.zeros((j1 - j0, i1 - i0), bool)
            m[jj - j0, ii - i0] = True
            sonuc = []
            for sk, sj, si, uz, ge in sekiller(m, kara[j0:j1, i0:i1], iz, yap):
                lat = float(iz.ky[sj + j0].mean()); lon = float(iz.kx[si + i0].mean())
                km2 = float(iz.hucre_km2[sj + j0].sum())
                sonuc.append((sk, lon, lat, km2, uz, ge))
            gorulen[anahtar] = sonuc
        for sk, lon, lat, km2, uz, ge in sonuc:
            b = (dev, sk, (round(lon), round(lat)))
            bulunan.setdefault(b, []).append((f, t, uz, ge, lon, lat, km2))
    n = 0
    for (dev, sk, bolge), liste in bulunan.items():
        liste.sort()
        kosu = []
        for f, t, uz, ge, lon, lat, km2 in liste:
            if kosu and f <= kosu[-1]["t"] + 1:
                kosu[-1]["t"] = max(kosu[-1]["t"], t)
                if km2 > kosu[-1]["km2"]:
                    kosu[-1].update(km2=km2, lon=lon, lat=lat, uz=uz, ge=ge)
            else:
                kosu.append({"f": f, "t": t, "km2": km2, "lon": lon, "lat": lat, "uz": uz, "ge": ge})
        for k in kosu:
            defter.ekle("KYR", dev, dizgi(k["f"]), dizgi(k["t"]), k["lon"], k["lat"], round(k["km2"]),
                        sekil=("yarimada/koridor (cikinti)" if sk == "CIKINTI" else "girinti (uc yani cevrili)"),
                        uzunluk_hucre=round(k["uz"], 1), genislik_hucre=round(k["ge"], 1),
                        adim_derece=a.adim)
            n += 1
    print("KYR kayıt:", n)
    return n
