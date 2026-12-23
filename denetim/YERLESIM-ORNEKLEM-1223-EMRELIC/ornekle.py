# -*- coding: utf-8 -*-
"""Tabakalı yerleşim örneklemi (KALİTE kalem 4). Kullanım: py -X utf8 ornekle.py
Tabaka = bölge (koordinat kutusu) x devir (atlasta ilk görünme). Tohum 1223, n=100:
bölge başına 10, bölge içinde devir tabakaları sırayla (dengeli) doldurulur.
tur=bolge (dolgu noktası, yerleşim iddiası taşımaz) ve "Beyan Gxx Bxx" adlı halk-alanı
beyan noktaları (tur=sehir yazılı ama yerleşim değil) çerçeve dışıdır. data/ yalnız okunur."""
import os, sys, io, json, random, collections, contextlib

BURASI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(BURASI, "..", "..", "arac"))
import girdi

TOHUM, N = 1223, 100


def bolge(a, o):
    if o < -150 or (a < -11 and o >= 112) or (a < 0 and o >= 129) or (a < 20 and o >= 141):
        return "Okyanusya"
    if o < -30:
        return "Amerika-Kuzey/Orta" if a >= 8 else "Amerika-Güney"
    if (a < 36 and -20 <= o < 12) or (a < 37.6 and -2 <= o < 12):
        return "Afrika"
    if 34.5 <= a < 35.8 and 32 <= o < 36:
        return "Ortadoğu-Kafkas-İran"
    if 36.7 <= a <= 42.1 and 26 <= o <= 44.5 and not (a > 41 and o < 29):
        return "Anadolu"
    if 35 <= a <= 48 and 13 <= o < 30:
        return "Balkanlar"
    if a >= 35 and -30 <= o < 36 or a >= 45 and 36 <= o < 60:
        return "Avrupa (Balkan dışı)"
    if a >= 12 and 25 <= o < 63 and not (o < 34 and a < 31.5):
        return "Ortadoğu-Kafkas-İran"
    if -30 <= o < 52 and a < 38:
        return "Afrika"
    if a >= 35 and o >= 45:
        return "Orta/Kuzey Asya + Doğu Asya kuzeyi"
    return "Güney, GD ve Doğu Asya"


def yil(t):
    s = t[1:] if t.startswith("-") else t
    y = int(s.split("-")[0])
    return -y if t.startswith("-") else y


def ilk_gorunme(y):
    if y.get("kur"):
        return yil(y["kur"])
    f = [yil(p["f"]) for k in ("s", "d", "v") for p in (y.get(k) or []) if p.get("f")]
    return min(f) if f else -11999


def devir(y):
    v = ilk_gorunme(y)
    if v < 1:
        return "A MÖ/taban-öncesi"
    if v < 1281:
        return "B MS 1-1280"
    if v == 1281:
        return "C 1281 tabanı"
    if v <= 1700:
        return "D 1282-1700"
    return "E 1701+"


def main():
    with contextlib.redirect_stdout(io.StringIO()):
        Y = girdi.yukle()
    cerceve = collections.defaultdict(list)
    for y in Y:
        if y.get("tur") != "bolge" and not y["ad"].startswith("Beyan "):
            cerceve[(bolge(y["lat"], y["lon"]), devir(y))].append(y)
    rng = random.Random(TOHUM)
    bolgeler = sorted({b for b, _ in cerceve})
    for k in sorted(cerceve):
        cerceve[k].sort(key=lambda y: (y["ad"], y["lat"], y["lon"]))
        rng.shuffle(cerceve[k])
    kota = {b: N // len(bolgeler) for b in bolgeler}
    for b in rng.sample(bolgeler, N - sum(kota.values())):
        kota[b] += 1
    secim = []
    for b in bolgeler:
        havuz = {d: list(v) for (bb, d), v in sorted(cerceve.items()) if bb == b}
        sira = sorted(havuz)
        rng.shuffle(sira)
        i = 0
        while kota[b] > 0 and any(havuz.values()):
            d = sira[i % len(sira)]
            i += 1
            if havuz[d]:
                y = havuz[d].pop()
                secim.append((b, d, y))
                kota[b] -= 1
    rng.shuffle(secim)
    cikti = [dict(no=i + 1, bolge=b, devir=d, **y) for i, (b, d, y) in enumerate(secim)]
    with open(os.path.join(BURASI, "orneklem.json"), "w", encoding="utf8") as f:
        json.dump(cikti, f, ensure_ascii=False, indent=0)
    with open(os.path.join(BURASI, "tabakalar.tsv"), "w", encoding="utf8") as f:
        f.write("bolge\tdevir\tcerceve_N\torneklem_n\n")
        s = collections.Counter((b, d) for b, d, _ in secim)
        for k in sorted(cerceve):
            f.write("%s\t%s\t%d\t%d\n" % (k[0], k[1], len(cerceve[k]), s[k]))
    print("cerceve", sum(map(len, cerceve.values())), "toplam", len(Y), "secilen", len(cikti))


main()
