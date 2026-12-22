# -*- coding: utf-8 -*-
"""OLAY-HARİTA UYUM DENETİMİ — kronoloji toprak olayı ↔ dönem gövdesi değişimi (YALNIZ OKAR, modelsiz).

Emre (22 Aralık 2026): bir madde okunduğunda haritada tam o değişim görünmeli (CLAUDE.md "Amaç").
Her `toprak:true` kronoloji maddesi (data/olaylar*.js + data/kronoloji_sinir*.js) için, ilgili devletin
dönem gövdesi olay gününün ±PENCERE gün içinde değişiyor mu ölçülür (Değişmez 2 ile aynı ±30 gün):
  · UYUMLU            tam olay gününde gövde değişti, yön olayın türüne uyuyor, değişim olay yerine yakın
  · UYUMLU (±N gün)   aynı, ama değişim olay gününden N gün kayık (en yakın sınır seçilir)
  · UYUMSUZ           pencerede hiç gövde değişimi yok · yön ters · alan farkı < --min-km2 ·
                      değişim olay yerinden > --esik-km uzakta
  · ÖLÇÜLEMEDİ        tarih okunamadı/MÖ ya da devlet kimliği harita dönemlerinde yok
Yön: toprak-kazanc → devlet alanı ↑ (ya da taraflardan biri ↓) · toprak-kayip → devlet ↓ (ya da bir taraf ↑) ·
  kuruluş/son → dönemin başlaması/bitmesi · öteki türler (isgal, antlasma, bolunme…) → herhangi bir değişim.
Yakınlık: olay yeri `yer_kon` koordinatı; yoksa `odak_yer`/`yer` adı data/yerlesimler*.js + sehirler.js
  tablosundan koordinata çevrilir (bulunamazsa yakınlık "ölçülmedi" yazılır, hüküm yakınlığa bakmadan verilir).
Girdi : data/devletler_harita.js (ÜRETİLMİŞ; yoksa önce `py arac/kodla.py coz-c data data/devletler_harita.js`).
Çıktı : <cikti>/<grup>.tsv — anahtar, kimlik, gun, devlet, tur, beklenen, alan_farki_km2, kayma_gun,
        yakinlik_km, yer_kaynagi, hukum, not.  Damga: KOŞU ÖNCESİ (veri son koşu çıktısıdır).
Kullanım:
  py -I arac/olay_harita_uyum.py --grup rusya|fransa  |  --grup <ad> --devlet-regex RX
         [--cikti denetim/OLAY-HARITA-UYUM-2212] [--esik-km 300] [--min-km2 50] [--pencere 30]
Çıkış: 0 ölçüldü · 2 ölçülemedi (girdi yok).
"""
import argparse
import csv
import datetime
import json
import math
import os
import re
import subprocess
import sys
import tempfile
import unicodedata
from collections import Counter

KOK = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
sys.path.insert(0, os.path.join(KOK, "arac"))
sys.stdout.reconfigure(encoding="utf-8", errors="replace")
import esklav_tara as E                      # noqa: E402  (blok/govde/km2 yeniden kullanılır)
from paket_coz import index_kaynaklari       # noqa: E402
from shapely.geometry import Point           # noqa: E402
from shapely.ops import unary_union          # noqa: E402

GRUPLAR = {
    "rusya": r"^(rusya|moskova|sovyet-rusya|rusya-gecici-hukumet|novgorod.*|kiev.*|vladimir.*|tver.*|ryazan.*)$",
    "fransa": r"^(fransa.*|frank.*|fransiz.*|burgonya.*|bretanya.*|akitanya.*|normandiya.*|napoleon.*)$",
}


def iso(t):
    m = re.match(r"^(\d{4})-(\d{2})-(\d{2})", str(t or ""))
    if not m:
        return None
    y, mo, d = int(m.group(1)), int(m.group(2)), int(m.group(3))
    if y < 1:
        return None
    try:
        return datetime.date(y, mo, d)
    except ValueError:
        return None


def fold(s):
    s = (s or "").replace("İ", "i").replace("I", "ı").lower().replace("ı", "i")
    s = unicodedata.normalize("NFKD", s)
    return re.sub(r"\s+", " ", "".join(c for c in s if not unicodedata.combining(c))).strip()


def node_json(betik, dosyalar):
    with tempfile.NamedTemporaryFile("w", suffix=".txt", delete=False, encoding="utf-8") as f:
        f.write("\n".join(dosyalar))
        liste = f.name
    try:
        r = subprocess.run(["node", os.path.join(KOK, "arac", betik), liste], capture_output=True)
    finally:
        os.unlink(liste)
    if r.returncode != 0:
        sys.stderr.write(r.stderr.decode("utf-8", "replace")[:600])
        raise SystemExit(2)
    return json.loads(r.stdout.decode("utf-8"))


def yukle_maddeler():
    kay = index_kaynaklari(KOK)
    dosyalar = [x for x in kay if re.match(r"^data/(olaylar|kronoloji_sinir)[^/]*\.js$", x)]
    if not dosyalar:
        raise SystemExit(2)
    j = node_json("olay_harita_uyum_yukle.js", dosyalar)
    return j["maddeler"], j["hatalar"]


def yer_tablosu():
    kay = index_kaynaklari(KOK)
    dosyalar = [x for x in kay if re.match(r"^data/(yerlesimler[^/]*|sehirler|devletler)\.js$", x)]
    ham = node_json("olay_harita_uyum_yer.js", dosyalar)
    ham["yer_tam"] = dict(ham["yer"])          # aksanlı tam ad önceliği: Kudüs (Kudüs) ≠ Kudus (Java), fold ikisini birleştirir
    ham["yer"] = {fold(ad): v for ad, v in ham["yer"].items()}
    ham["devlet_adlari"] = {fold(x) for x in ham["devlet_adlari"]}
    return ham


def km_nokta_geom(lat, lon, g):
    """Noktanın geometriye uzaklığı (km, yaklaşık; içindeyse 0)."""
    if g is None or g.is_empty:
        return None
    return g.distance(Point(lon, lat)) * 111.0 * max(0.2, math.cos(math.radians(lat)))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--grup", required=True)
    ap.add_argument("--devlet-regex", default=None)
    ap.add_argument("--cikti", default="denetim/OLAY-HARITA-UYUM-2212")
    ap.add_argument("--esik-km", type=float, default=300.0)
    ap.add_argument("--min-km2", type=float, default=50.0)
    ap.add_argument("--pencere", type=int, default=30)
    ap.add_argument("--veri", default="data")
    a = ap.parse_args()
    rx = re.compile(a.devlet_regex or GRUPLAR.get(a.grup, "^$"))
    yol = os.path.join(a.veri, "devletler_harita.js")
    if not os.path.exists(yol):
        print("ÖLÇÜLEMEDİ: %s yok (önce coz-c)" % yol)
        raise SystemExit(2)
    maddeler, hatalar = yukle_maddeler()
    tablo = yer_tablosu()
    yerler, hmap, ulke_adlari = tablo["yer"], tablo["harita"], tablo["devlet_adlari"]
    kirilim = tablo["kirilim"]
    yer_tam = tablo.get("yer_tam", {})
    secili = []
    for m in maddeler:
        ids = ([m["devlet"]] if m["devlet"] else []) + (m.get("devletler") or []) + (m.get("taraflar") or [])
        if any(rx.match(x) for x in ids):
            secili.append(m)
    gerekli = set()
    for m in secili:
        gerekli.update(([m["devlet"]] if m["devlet"] else []) + (m.get("devletler") or []) + (m.get("taraflar") or []))
    gerekli |= {hmap[x] for x in list(gerekli) if x in hmap}      # öneri 2: habsburg → harita kimliği (avusturya)
    if "osmanli" in gerekli:
        gerekli.add("tbmm-turkiye")       # 1920 sonrası: Osmanlı toprağı zincirlerde tbmm-turkiye'ye geçer
    ham = open(yol, encoding="utf-8").read()
    par, ph, dh = (E.blok(ham, "DEVLET_PARCALAR"), E.blok(ham, "DEVLET_PARCA_HALKA"), E.blok(ham, "DEVLET_HARITA"))
    del ham
    donemler = {}
    for s in dh:
        if s["id"] in gerekli:
            donemler[s["id"]] = sorted(s.get("dnm", []), key=lambda p: p["f"])
    for x in gerekli:
        if x not in donemler and hmap.get(x) in donemler:
            donemler[x] = donemler[hmap[x]]
    if "osmanli" in gerekli:
        # EMRELIC bulgusu: Osmanlı sınırı devletler_harita.js'te değil, data/donemler.js petek sisteminde (`o` gövdesi)
        yo = os.path.join(a.veri, "donemler.js")
        if os.path.exists(yo):
            ho = open(yo, encoding="utf-8").read()
            h2 = (E.blok(ho, "PARCALAR"), E.blok(ho, "PARCA_HALKA"))
            dn = E.blok(ho, "DONEMLER")
            del ho
            donemler["osmanli"] = sorted(({"f": d["f"], "t": d["t"], "g": d.get("o"), "_h": h2} for d in dn),
                                         key=lambda p: p["f"])
        else:
            print("UYARI: %s yok; Osmanlı ölçülemez (önce: py arac/kodla.py coz-c data data/donemler.js donem)" % yo)
    onbellek = {}

    def govde(did, gun):
        """gun anındaki dönem gövdesi: (dönem dizini, geometri) ya da None."""
        g = gun.isoformat()
        for k, p in enumerate(donemler.get(did, [])):
            if p["f"] <= g < p["t"]:
                key = (did, k)
                if key not in onbellek:
                    h = p.get("_h") or (par, ph)        # Osmanlı: donemler.js'in kendi PARCALAR havuzu
                    polys = E.govde(p.get("g"), h[0], h[1])
                    onbellek[key] = unary_union(polys) if polys else None
                return k, onbellek[key]
        return None

    def sinirlar(did, gun):
        """gun ±pencere içindeki dönem sınır tarihleri (f/t), gunun en yakınından başlayarak."""
        try:                                    # EMRELIC yaması: yıl ~1'de date OverflowError
            lo = gun - datetime.timedelta(days=a.pencere)
        except OverflowError:
            lo = datetime.date.min
        try:
            hi = gun + datetime.timedelta(days=a.pencere)
        except OverflowError:
            hi = datetime.date.max
        ks = set()
        for p in donemler.get(did, []):
            for key in ("f", "t"):
                d = iso(p[key])
                if d and lo <= d <= hi:
                    ks.add(d)
        return sorted(ks, key=lambda d: (abs((d - gun).days), d))

    def degisim(did, sinir):
        """sinir günündeki geçiş: (alan_farki, fark_geom, durum) ya da None."""
        b0 = govde(did, (sinir - datetime.timedelta(days=1)) if sinir > datetime.date.min else sinir)
        b1 = govde(did, sinir)
        if b0 is None and b1 is None:
            return None
        if b0 is None or b1 is None:
            g = (b1 or b0)[1]
            if g is None or g.is_empty:
                return None
            return (E.km2(g) * (1 if b1 is not None else -1), g, "başladı" if b1 is not None else "bitti", 0.0)
        g0, g1 = b0[1], b1[1]
        if b0[0] == b1[0] or g0 is None or g1 is None or g0.is_empty or g1.is_empty:
            return None
        return (E.km2(g1) - E.km2(g0), g0.symmetric_difference(g1), "gövde değişti", E.km2(g0))

    def zincir_kirilmasi(kon, gun, adlar):
        """öneri 4: olay yerinin ≤150 km çevresinde, ±pencere içinde `s:`/`isg:` sahip değişimi olan yerleşim var mı?
        (gövde değişmediyse bile zincirde kırılma = D sınıfı: motor/petek yan etkisi, yeni koşuda yeniden ölç)."""
        if not kon:
            return None
        lat, lon = kon[0], kon[1]
        dl = 150.0 / (111.0 * max(0.2, math.cos(math.radians(lat))))
        lo, hi = gun - datetime.timedelta(days=a.pencere), gun + datetime.timedelta(days=a.pencere)
        ad_set = set(adlar) | {hmap.get(x) for x in adlar if hmap.get(x)}
        if "osmanli" in ad_set and gun >= datetime.date(1920, 1, 1):
            ad_set.add("tbmm-turkiye")
        for la, lo_, br in kirilim:
            if abs(la - lat) > 1.4 or abs(lo_ - lon) > dl:
                continue
            for f, d in br:
                dt = iso(f)
                if dt and lo <= dt <= hi and (d in ad_set or hmap.get(d) in ad_set):
                    return (la, lo_, f, d)
        return None

    def konum(m):
        if m.get("yer_kon"):
            return m["yer_kon"][0], m["yer_kon"][1], "yer_kon"
        for ad in (m.get("odak_yer") or []) + [m.get("yer"), m.get("yer_id")]:
            if ad and fold(ad) not in ulke_adlari:     # öneri 5: ülke/devlet adı olan odak_yer yakınlık için kullanılmaz
                ilk = re.split(r"[(,/]", ad)[0].strip()
                v = (yer_tam.get(ad) or yer_tam.get(ilk) or yerler.get(fold(ad)) or yerler.get(fold(ilk)))
                if v:
                    return v[0], v[1], "ad:" + ad[:30]
        return None

    os.makedirs(a.cikti, exist_ok=True)
    out = os.path.join(a.cikti, a.grup + ".tsv")
    sat = []
    for m in secili:
        gun = iso(m["t"])
        dev = m["devlet"] or ((m.get("devletler") or m.get("taraflar") or [""])[0])
        tur = m["tur"] or ""
        beklenen = "artis" if "kazanc" in tur else ("azalis" if "kayip" in tur or tur == "tahliye" else "degisim")
        ozet = {"anahtar": m["anahtar"], "kimlik": m["kimlik"] or "", "gun": m["t"], "devlet": dev,
                "tur": tur, "beklenen": beklenen, "kayma": "", "yak": "", "alan": "", "yerk": ""}
        if gun is None:
            sat.append({**ozet, "hukum": "ÖLÇÜLEMEDİ", "not": "tarih okunamadı/MÖ"})
            continue
        kon = konum(m)
        ozet["yerk"] = kon[2] if kon else "yok"
        adaylar = [dev] + [x for x in (m.get("taraflar") or m.get("devletler") or []) if x != dev]
        if "osmanli" in adaylar and gun >= datetime.date(1920, 1, 1) and "tbmm-turkiye" not in adaylar:
            adaylar.append("tbmm-turkiye")    # 1920-21 Kars/Iğdır/Ardahan/Batum gibi geçişler osmanli değil tbmm-turkiye gövdesinde
        adaylar = [x for x in adaylar if x in donemler]
        if not adaylar:
            sat.append({**ozet, "hukum": "ÖLÇÜLEMEDİ", "not": "devlet kimliği harita dönemlerinde yok"})
            continue
        # her aday için pencere içindeki en yakın değişim; karşı taraf için beklenen yön tersine döner
        bulgular = []
        for did in adaylar:
            ters = {"artis": "azalis", "azalis": "artis", "degisim": "degisim"}
            # `devlet` __BOSLUK__ gibi yer tutucuysa (Sicilya 440): taraflar kayıp tarafı doğrudan gösterir, ters çevrilmez
            bek = beklenen if (did == dev or str(dev).startswith("__")) else ters[beklenen]
            for sn in sinirlar(did, gun):          # öneri 3: pencerenin TÜM sınırları gezilir
                d = degisim(did, sn)
                if d is None:
                    continue
                alan, fark, durum, once_alan = d
                kayma = (sn - gun).days
                yak = km_nokta_geom(kon[0], kon[1], fark) if kon else None
                esik = max(5.0, min(a.min_km2, 0.02 * once_alan)) if once_alan else a.min_km2   # öneri 6: enklav eşiği
                buyuk = abs(alan) >= esik
                if durum in ("başladı", "bitti"):
                    yon = True   # varoluş değişimi: tür (kuruluş/son/toprak) ne olursa dönem sınırı beklenen olaydır
                else:
                    yon = (bek == "degisim" and buyuk) or (bek == "artis" and alan >= esik) or (bek == "azalis" and alan <= -esik)
                bulgular.append((did, kayma, alan, yak, yon, durum, buyuk))
        yakin = lambda b: b[3] is None or b[3] <= a.esik_km
        iyi = [b for b in bulgular if b[4] and yakin(b)]
        yonters = [b for b in bulgular if not b[4] and b[6] and yakin(b)]     # öneri 1: büyük değişim var, yalnız yön etiketi ters
        if iyi:
            b = min(iyi, key=lambda x: (abs(x[1]), x[3] if x[3] is not None else 1e9))
            hukum = "UYUMLU" if b[1] == 0 else "UYUMLU (±%d gün)" % abs(b[1])
            nt = "%s: %s%s" % (b[0], b[5], "" if b[3] is not None else " (yakınlık ölçülmedi: olay yeri koordinatı yok)")
        elif yonters:
            b = min(yonters, key=lambda x: (abs(x[1]), x[3] if x[3] is not None else 1e9))
            hukum = "UYUMLU (yön ters etiketli)"
            nt = "%s: gövde %+.0f km² değişti ama tür=%s; `devlet`/`tur` taraf eşlemesi gözden geçirilmeli" % (b[0], b[2], tur)
        else:
            zk = zincir_kirilmasi(kon, gun, adaylar)
            if zk:
                b = min(bulgular, key=lambda x: abs(x[1])) if bulgular else (adaylar[0], 0, 0.0, None, False, "", False)
                hukum = "ZİNCİR-VAR (gövde değişmedi)"
                nt = "yerleşim zincirinde %s günü %s kırılması var (%.2f,%.2f); gövde ölçütü sağlamıyor: yeni koşuda yeniden ölç" % (zk[2], zk[3], zk[0], zk[1])
            elif not bulgular:
                sat.append({**ozet, "hukum": "UYUMSUZ", "alan": "0",
                            "not": "±%d gün içinde hiçbir devletin gövdesi değişmedi, zincirde de kırılma yok (%s)" % (a.pencere, ",".join(adaylar)[:60])})
                continue
            else:
                b = min(bulgular, key=lambda x: abs(x[1]))
                hukum = "UYUMSUZ"
                nt = "%s: %s" % (b[0], ("alan farkı eşiğin altında" if not b[6] else "değişim olay yerinden %.0f km uzakta" % b[3]))
        sat.append({**ozet, "alan": "%.0f" % b[2], "kayma": str(b[1]), "yak": "" if b[3] is None else "%.0f" % b[3],
                    "hukum": hukum, "not": nt})
    w = csv.writer(open(out, "w", encoding="utf-8", newline=""), delimiter="\t")
    w.writerow(["anahtar", "kimlik", "gun", "devlet", "tur", "beklenen", "alan_farki_km2", "kayma_gun",
                "yakinlik_km", "yer_kaynagi", "hukum", "not"])
    for s in sat:
        w.writerow([s["anahtar"], s["kimlik"], s["gun"], s["devlet"], s["tur"], s["beklenen"], s["alan"],
                    s["kayma"], s["yak"], s["yerk"], s["hukum"], s["not"]])
    say = Counter(re.sub(r" \(.*", "", s["hukum"]) for s in sat)
    pay = sum(1 for s in sat if s["hukum"].startswith("UYUMLU (±"))
    olc = sum(1 for s in sat if s["hukum"].startswith("UYUMLU") and s["yak"] != "")
    print("KOŞU ÖNCESİ · grup %s · madde %d · %s · ±gün payıyla %d · yakınlığı ölçülen UYUMLU %d"
          % (a.grup, len(sat), dict(say), pay, olc))
    if hatalar:
        print("yüklenemeyen dosya:", len(hatalar))


if __name__ == "__main__":
    main()
