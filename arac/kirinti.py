# -*- coding: utf-8 -*-
"""RENK KIRINTISI SÜZGECİ (B-MP-1 · B-POSTIT464-2 · post-it #465/#470).

Kusur: petek, sınır hattı ya da komşu peteğiyle kesilince devletin gövdesinden küçük parçalar kopup
komşunun içinde kalıyor (ör. 2000-01-01, 36,96 K 42,43 D: Irak içinde 9×14 km Türkiye parçası).
Parça gövdeden silinir; yerini Ⓑ en uzun temaslı komşuya verir
(`dolgu._kirinti_dolgu`; olağan kapanış 200 km² altını hiç doldurmaz). Ⓑ kapalıysa orası boyasız kalır.

Bir parça ancak BÜTÜN bu koşullarda silinir:
  ① gövdenin en büyük parçası değil ve KOPUK: BITISIK içindeki parçalar bir küme sayılır, en büyük
    parçayla aynı kümede olan hiçbir parça silinmez;
  ② kümede o gün devletin KENDİ yerleşimi yok (NOKTA_PAY payıyla) ⇒ yerleşimli eksklav kalır;
  ③ küme küçük (≤ `km2`);
  ④ ada değil: çevresinin en az KARA_PAY'ı kara ⇒ adalar ve kıyı/göl adacıkları kalır;
  ⑤ başka devletin toprağına değiyor ⇒ sahipsiz toprağın ortasında yeni delik açılmaz.

VARSAYILAN KAPALI: çağıran (`uret_petek.py`) MOTOR_KIRINTI=1 ister. Tavan: MOTOR_KIRINTI_KM2 (500).
"""
import math

import shapely
from shapely import STRtree
from shapely.geometry import MultiPolygon, Polygon
from shapely.ops import unary_union

BITISIK = 0.02       # derece: bundan yakın iki parça kopuk sayılmaz
NOKTA_PAY = 0.03     # derece: yerleşim parçanın bu kadar yakınındaysa parçanın sayılır
CEVRE = 0.03         # derece: ada ve komşu ölçümünün parçadan uzaklığı
KARA_PAY = 0.5
ORNEK = 64           # çevrede kaç noktaya bakılır


def km2(g):
    """Yaklaşık km² (parça küçük: enlem düzeltmesi parça ortasından)."""
    x0, y0, x1, y1 = g.bounds
    return g.area * 111.32 ** 2 * math.cos(math.radians((y0 + y1) / 2))


def _kumeler(ps):
    ag, ust = STRtree(ps), list(range(len(ps)))

    def bul(i):
        while ust[i] != i:
            ust[i] = ust[ust[i]]
            i = ust[i]
        return i
    for i, j in ag.query(ps, predicate="dwithin", distance=BITISIK).T:
        a, b = bul(int(i)), bul(int(j))
        if a != b:
            ust[max(a, b)] = min(a, b)
    out = {}
    for i in range(len(ps)):
        out.setdefault(bul(i), []).append(i)
    return list(out.values())


def _kara_payi(ps, kara_hazir):
    """Parçaların CEVRE kadar dışındaki halkanın kara üstünde kalan payı (0..1)."""
    icte = say = 0
    for p in ps:
        hat = p.buffer(CEVRE).exterior
        q = shapely.line_interpolate_point(hat, [hat.length * k / ORNEK for k in range(ORNEK)])
        icte += int(shapely.contains(kara_hazir, q).sum())
        say += ORNEK
    return icte / say


def suz(g, kendi, komsular, kara_hazir, tavan_km2=500.0, silinen=None):
    """`g` − kırıntılar. Değişmediyse AYNI nesne döner.

    kendi: devletin o günkü yerleşim noktaları · komsular: kutu → [başka devletin geometrisi]
    (yalnız aday çıkınca çağrılır) · kara_hazir: `shapely.prepare` edilmiş kara maskesi ·
    silinen: liste verilirse silinen parçalar ona eklenir.
    """
    ps = [p for p in getattr(g, "geoms", [g]) if isinstance(p, Polygon) and not p.is_empty]
    if len(ps) < 2:
        return g
    buyuk = max(range(len(ps)), key=lambda i: ps[i].area)
    nk = STRtree(kendi) if len(kendi) else None
    sil = set()
    for kume in _kumeler(ps):
        if buyuk in kume:
            continue
        uy = [ps[i] for i in kume]
        alan = sum(km2(p) for p in uy)
        if alan > tavan_km2:
            continue
        if nk is not None and nk.query(uy, predicate="dwithin", distance=NOKTA_PAY).size:
            continue
        if _kara_payi(uy, kara_hazir) < KARA_PAY:
            continue
        kutu = shapely.box(*unary_union(uy).buffer(CEVRE).bounds)
        kom = komsular(kutu)
        if not any(k.dwithin(p, CEVRE) for k in kom for p in uy):
            continue
        sil.update(kume)
        if silinen is not None:
            silinen.extend(uy)
    if not sil:
        return g
    kal = [p for i, p in enumerate(ps) if i not in sil]
    return kal[0] if len(kal) == 1 else MultiPolygon(kal)
