# -*- coding: utf-8 -*-
"""yapi_raster.py — TÜM tarihleri tarar: sahipsiz KARA bileşenleri → BOS / DGB / IDS / COL / HTP.

Yöntem (YALNIZ OKUR; atlas verisine, motora, üretilmiş dosyalara dokunmaz):
  1. Dönem gövdeleri (devletler_harita.js + Osmanlı donemler.js `o`,`b`,`e`) ızgaraya (varsayılan 0,25°)
     basılır: her hücre o günkü sahibin kimliğini taşır (petek köşe/merkez hücreleri de işaretlenir —
     küçük petek kaçmasın diye).
  2. Her değişim gününde (tüm dönem başlangıçları) sahipsiz kara = kara maskesi ∧ sahip yok.
     3×3 açma (≤2 hücre genişlikli kıyı/şerit gürültüsünü atar; ~50-60 km altı ince boşluk GÖRÜNMEZ).
  3. Bileşen halkasındaki sahipler ve deniz payı sınıfı verir:
       komşu yok               → COL (çöl/anlamsız uzanma / atlasın kapsamadığı yer)
       tek komşu, deniz yok    → BOS (devlet içi boşluk)
       tek komşu, deniz var    → DGB (gövde-deniz boşluğu); alan > HTP_ORAN × gövde → HTP (haksız toprak şüphesi)
       ≥2 komşu                → IDS (iki-devlet-arası); alan ≤ PAYLASTIR_ORAN × küçük komşu ise
                                  Öklid en-yakın (sürtünmesiz YAKLAŞIM) paylaştırma ÖNERİSİ, değilse "paylaştırma yok"
  4. Ardışık günlerdeki aynı yapı (tür, komşu kümesi, 1° bölge) tek kayıt olur; kod = tür-devlet-başlangıç-bölge.
ÖNERİ üretir; hiçbir toprak atamasını UYGULAMAZ.

Bilinen sınırlar: kara maskesi motor_kara.geojson (kıyıdan 0,25° hata); Osmanlı `b`/`e` alanları tâbi/ek kabul
edildi; gövde alanı = ızgara hücresi sayısı × hücre alanı (yaklaşık km²).
"""
import json
import math
import os
import sys
import time

import numpy as np
import shapely
from scipy import ndimage
from shapely.geometry import shape
from shapely.ops import unary_union

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from esklav_tara import blok, govde  # noqa: E402
from gun import gun as gun_say, dizgi  # noqa: E402
from yapi_defter import Defter  # noqa: E402

HTP_ORAN = 0.25
PAYLASTIR_ORAN = 0.10
MIN_HUCRE = 8


class Izgara:
    def __init__(self, adim):
        self.a = adim
        self.nx = int(360 / adim)
        self.ny = int(145 / adim)            # +85 … -60
        self.lat0 = 85.0
        self.kx = -180 + adim * (np.arange(self.nx) + 0.5)
        self.ky = self.lat0 - adim * (np.arange(self.ny) + 0.5)
        self.hucre_km2 = (adim * 111.32 * np.cos(np.radians(self.ky)) * adim * 110.574)  # satır başına

    def ix(self, lon):
        return np.clip(((np.asarray(lon) + 180) / self.a).astype(int), 0, self.nx - 1)

    def iy(self, lat):
        return np.clip(((self.lat0 - np.asarray(lat)) / self.a).astype(int), 0, self.ny - 1)

    def petek_hucre(self, p):
        if p.geom_type == "MultiPolygon":
            return np.unique(np.concatenate([self.petek_hucre(q) for q in p.geoms]))
        if p.geom_type != "Polygon" or p.is_empty:
            return np.empty(0, int)
        x0, y0, x1, y1 = p.bounds
        i0, i1 = self.ix(x0), self.ix(x1)
        j0, j1 = self.iy(y1), self.iy(y0)
        xs = self.kx[i0:i1 + 1]
        ys = self.ky[j0:j1 + 1]
        gx, gy = np.meshgrid(xs, ys)
        m = shapely.contains_xy(p, gx.ravel(), gy.ravel())
        jj, ii = np.meshgrid(np.arange(j0, j1 + 1), np.arange(i0, i1 + 1), indexing="ij")
        ids = (jj.ravel() * self.nx + ii.ravel())[m]
        ek = []
        c = np.asarray(p.exterior.coords)
        ek.append(self.iy(c[:, 1]) * self.nx + self.ix(c[:, 0]))
        cn = p.representative_point()
        ek.append(np.array([self.iy(cn.y) * self.nx + self.ix(cn.x)]))
        return np.unique(np.concatenate([ids] + ek))


def yukle(veri):
    ham = open(os.path.join(veri, "devletler_harita.js"), encoding="utf-8").read()
    par, ph, dh = blok(ham, "DEVLET_PARCALAR"), blok(ham, "DEVLET_PARCA_HALKA"), blok(ham, "DEVLET_HARITA")
    del ham
    hamo = open(os.path.join(veri, "donemler.js"), encoding="utf-8").read()
    opar, oph, odon = blok(hamo, "PARCALAR"), blok(hamo, "PARCA_HALKA"), blok(hamo, "DONEMLER")
    del hamo
    donem = []
    for s in dh:
        for p in s.get("dnm", []):
            donem.append((gun_say(p["f"]), gun_say(p["t"]), s["id"], p["f"], ("d", p.get("g"))))
    for d in odon:
        for alan in ("o", "b", "e"):
            if d.get(alan):
                donem.append((gun_say(d["f"]), gun_say(d["t"]), "OSMANLI", d["f"], ("o", d[alan])))
    return par, ph, opar, oph, donem


def kara_maskesi(iz, yol, onbellek):
    ny = os.path.join(onbellek, "kara_%s.npy" % iz.a)
    if os.path.exists(ny):
        return np.load(ny)
    gj = json.load(open(yol, encoding="utf-8"))
    kara = unary_union([shape(f["geometry"]) for f in gj["features"]]).buffer(0)
    gx, gy = np.meshgrid(iz.kx, iz.ky)
    m = shapely.contains_xy(kara, gx.ravel(), gy.ravel()).reshape(iz.ny, iz.nx)
    os.makedirs(onbellek, exist_ok=True)
    np.save(ny, m)
    return m


def tara(a, defter):
    t0 = time.time()
    iz = Izgara(a.adim)
    kok = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
    kara = kara_maskesi(iz, os.path.join(kok, "veri-kaynak", "motor_kara.geojson"), a.onbellek)
    print("kara hücre:", int(kara.sum()), "· %.0f sn" % (time.time() - t0), flush=True)
    par, ph, opar, oph, donem = yukle(a.veri)
    b0 = gun_say(a.baslangic) if a.baslangic else None
    b1 = gun_say(a.bitis) if a.bitis else None
    donem = [d for d in donem if (b1 is None or d[0] <= b1) and (b0 is None or d[1] > b0)]
    print("dönem:", len(donem), "· %.0f sn" % (time.time() - t0), flush=True)
    kimlik = {}
    onb = {}

    def hucreler(tur, g):
        pp, hh = (par, ph) if tur == "d" else (opar, oph)
        out = []
        for x in g or []:
            k = (tur, x)
            if k not in onb:
                polys = govde([x], pp, hh)
                onb[k] = (np.unique(np.concatenate([iz.petek_hucre(p) for p in polys]))
                          if polys else np.empty(0, int))
            out.append(onb[k])
        return np.concatenate(out) if out else np.empty(0, int)

    dh = []
    for f, t, dev, fs, (tur, g) in donem:
        dh.append((f, t, kimlik.setdefault(dev, len(kimlik) + 1), hucreler(tur, g)))
    ters = {v: k for k, v in kimlik.items()}
    print("petek hücreleri hazır: %d dönem · %.0f sn" % (len(dh), time.time() - t0), flush=True)
    F = np.array([d[0] for d in dh]); T = np.array([d[1] for d in dh])
    gunler = sorted({d[0] for d in dh})
    if a.yil_adim:
        ince, son = [], None
        for g in gunler:
            if son is None or g - son >= a.yil_adim * 365:
                ince.append(g); son = g
        gunler = ince
    if a.baslangic is not None:
        gunler = [g for g in gunler if g >= gun_say(a.baslangic)]
    if a.bitis is not None:
        gunler = [g for g in gunler if g <= gun_say(a.bitis)]
    print("taranacak gün:", len(gunler), flush=True)
    yap = np.ones((3, 3), bool)
    acik = {}      # anahtar -> koşu
    biten = []

    def anahtar_oku(lab, gun):
        gov = np.bincount(lab.ravel(), minlength=len(kimlik) + 2)
        un = kara & (lab == 0)
        un = ndimage.binary_opening(un, structure=yap)
        cl, n = ndimage.label(un)
        if not n:
            return []
        objs = ndimage.find_objects(cl)
        out = []
        for i, sl in enumerate(objs, 1):
            m = cl[sl] == i
            hs = int(m.sum())
            if hs < MIN_HUCRE:
                continue
            j0, i0 = sl[0].start, sl[1].start
            jj, ii = np.nonzero(m)
            jj += j0; ii += i0
            km2 = float(iz.hucre_km2[jj].sum())
            lat = float(iz.ky[jj].mean()); lon = float(iz.kx[ii].mean())
            # halka
            y0, y1 = max(j0 - 2, 0), min(sl[0].stop + 2, iz.ny)
            x0, x1 = max(i0 - 2, 0), min(sl[1].stop + 2, iz.nx)
            alt = np.zeros((y1 - y0, x1 - x0), bool)
            alt[j0 - y0:j0 - y0 + m.shape[0], i0 - x0:i0 - x0 + m.shape[1]] = m
            halka = ndimage.binary_dilation(alt, iterations=2) & ~alt
            lab_alt = lab[y0:y1, x0:x1]
            kara_alt = kara[y0:y1, x0:x1]
            hv = lab_alt[halka]
            toplam = max(int(halka.sum()), 1)
            sahipler = {}
            for v in hv[hv > 0]:
                sahipler[int(v)] = sahipler.get(int(v), 0) + 1
            nbr = sorted(k for k, c in sahipler.items() if c >= 2)
            deniz = float((~kara_alt[halka] & (hv == 0)).sum()) / toplam
            pay = None
            if len(nbr) >= 2:
                kucuk = min(gov[k] for k in nbr) * float(iz.hucre_km2.mean())
                if km2 <= PAYLASTIR_ORAN * kucuk:
                    M = 30
                    ya, yb = max(j0 - M, 0), min(sl[0].stop + M, iz.ny)
                    xa, xb = max(i0 - M, 0), min(sl[1].stop + M, iz.nx)
                    sub = lab[ya:yb, xa:xb]
                    d, ix = ndimage.distance_transform_edt(sub == 0, return_indices=True)
                    sahip = sub[ix[0][jj - ya, ii - xa], ix[1][jj - ya, ii - xa]]
                    sah, say = np.unique(sahip[sahip > 0], return_counts=True)
                    tp = float(say.sum()) or 1.0
                    pay = {int(s): round(100.0 * c / tp) for s, c in zip(sah, say)}
                else:
                    pay = "BUYUK"
            elif len(nbr) == 1:
                kk = gov[nbr[0]] * float(iz.hucre_km2.mean())
                pay = {"gov_km2": round(kk)}
            out.append({"km2": km2, "lat": lat, "lon": lon, "nbr": nbr, "deniz": deniz, "hs": hs,
                        "jj": jj, "ii": ii, "pay": pay})
        return out

    toplam_kayit = 0
    for n, g in enumerate(gunler):
        akt = (F <= g) & (g < T)
        lab = np.zeros((iz.ny, iz.nx), np.int32)
        for i in np.nonzero(akt)[0]:
            lab.ravel()[dh[i][3]] = dh[i][2]
        bil = anahtar_oku(lab, g)
        gor = set()
        for b in bil:
            nb = b["nbr"]
            if not nb:
                tur = "COL"
            elif len(nb) == 1:
                tur = "BOS" if b["deniz"] < 0.15 else "DGB"
                gv = b["pay"]["gov_km2"]
                if tur == "DGB" and gv > 0 and b["km2"] > HTP_ORAN * gv:
                    tur = "HTP"
            else:
                tur = "IDS"
            bolge = (round(b["lon"]), round(b["lat"]))
            anah = (tur, tuple(nb), bolge)
            gor.add(anah)
            e = acik.get(anah)
            if e is None:
                acik[anah] = {"tur": tur, "nbr": nb, "f": g, "son": g, "km2": b["km2"], "lon": b["lon"],
                              "lat": b["lat"], "deniz": b["deniz"], "ornek": (None, None, g), "pay": b["pay"]}
            else:
                e["son"] = g
                if b["km2"] > e["km2"]:
                    e["km2"], e["lon"], e["lat"], e["ornek"], e["pay"] = (
                        b["km2"], b["lon"], b["lat"], (None, None, g), b["pay"])
        # kapananlar
        for anah in [k for k in acik if k not in gor]:
            biten.append(acik.pop(anah))
        if n % 250 == 0:
            print("gün %d/%d · açık %d · biten %d · %.0f sn" % (n, len(gunler), len(acik), len(biten),
                                                                time.time() - t0), flush=True)
    biten.extend(acik.values())
    sonraki = {gunler[i]: gunler[i + 1] for i in range(len(gunler) - 1)}
    yazilan = 0
    for e in biten:
        f = dizgi(e["f"]); t = dizgi(sonraki.get(e["son"], e["son"] + 365))
        nbr_ad = [ters[i] for i in e["nbr"]]
        devlet = "+".join(nbr_ad[:3]) if nbr_ad else "yok"
        alan = {"komsular": nbr_ad, "deniz_payi": round(e["deniz"], 2), "adim_derece": a.adim,
                "ornek_gun": dizgi(e["ornek"][2])}
        oneri = None
        if e["tur"] == "IDS":
            p = e["pay"]
            if isinstance(p, dict) and p:
                oneri = ("PAYLAŞTIRMA ÖNERİSİ (en-yakın gövde, sürtünmesiz YAKLAŞIM; kaynakla doğrulanmadan uygulanmaz): "
                         + ", ".join("%s %%%d" % (ters.get(k, k), v) for k, v in sorted(p.items(), key=lambda z: -z[1])))
            else:
                oneri = "PAYLAŞTIRMA YOK: sahipsiz alan komşu gövdelere oranla büyük (%d km²)" % e["km2"]
        elif e["tur"] in ("DGB",) and len(nbr_ad) == 1:
            oneri = "KATMA ÖNERİSİ: %s'e (yaklaşık %d km²) — gövde ile deniz arası küçük şerit" % (nbr_ad[0], e["km2"])
        elif e["tur"] == "HTP":
            oneri = "İNCELE: %s gövdesine göre aşırı büyük sahipsiz/atfedilmiş kara (%d km²); katma değil, kaynak sorgusu" % (
                nbr_ad[0], e["km2"])
        if oneri:
            alan["oneri"] = oneri
        defter.ekle(e["tur"], devlet, f, t, e["lon"], e["lat"], round(e["km2"], 0), **alan)
        yazilan += 1
    print("yazılan yapı:", yazilan, "· %.0f sn" % (time.time() - t0))
    return yazilan


def paylastir(iz, e, ters, par_hucre=None):
    """Sürtünmesiz YAKLAŞIM: bileşen hücrelerini en yakın komşu gövdeye böler (örnek günde)."""
    return None
