# -*- coding: utf-8 -*-
"""OLAY-HARİTA UYUM DENETİMİ — kronoloji toprak olayı ↔ dönem gövdesi değişimi (YALNIZ OKAR, modelsiz).

Emre (22 Aralık 2026): bir madde okunduğunda haritada tam o değişim görünmeli (CLAUDE.md "Amaç").
Her `toprak:true` kronoloji maddesi (data/olaylar*.js + data/kronoloji_sinir*.js) için, ilgili devletin
dönem gövdesi olay gününün ±PENCERE gün içinde değişiyor mu ölçülür (Değişmez 2 ile aynı ±30 gün):
  · UYUMLU            tam olay gününde gövde değişti, yön olayın türüne uyuyor, değişim olay yerine yakın
  · UYUMLU (±N gün)   aynı, ama değişim olay gününden N gün kayık (en yakın sınır seçilir)
  · UYUMSUZ           pencerede hiç gövde değişimi yok · yön ters · alan farkı < --min-km2 ·
                      değişim olay yerinden > --esik-km uzakta
  · UYUMLU-MERKEZE-DEVİR  UYUMSUZ çıkacaktı, ama olay 1281 öncesinde, olay yeri k≥4 nokta ve zinciri (s:) pencere
                      içinde maddenin devletlerinden birini ilgilendirecek biçimde değişiyor: motor bu noktaya
                      kendi peteğini vermez, merkeze devreder (uret_petek.py MOTOR_TARIH_BASI_MERKEZ).
                      Haritada değişim GÖRÜNMEZ; tasarım sonucudur. Motorun merkez istisnaları burada okunmaz.
  · ÖLÇÜLEMEDİ        tarih okunamadı/MÖ ya da devlet kimliği harita dönemlerinde yok
Yön: toprak-kazanc → devlet alanı ↑ (ya da taraflardan biri ↓) · toprak-kayip → devlet ↓ (ya da bir taraf ↑) ·
  kuruluş/son → dönemin başlaması/bitmesi · öteki türler (isgal, antlasma, bolunme…) → herhangi bir değişim.
  devlet __BOSLUK__ ise (toprak boşluğa düştü) taraflar KAYBEDENDİR: yönleri ters çevrilmez, "azalış" beklenir.
  Maddede `devlet` YOKSA taraflar sırasından yön çıkarılmaz: olay yerinin zinciri (s:) pencerede A→B el
  değiştiriyorsa A kaybeden, B kazanandır; zincir söylemiyorsa toprak-kayip/kazanc Osmanlı bakışıdır (taraflarda
  osmanli varsa); o da yoksa yön bilinmez ("degisim").
Yer adı: aksan katlanınca çakışan adlar (Kudüs / Java'daki Kudus) zincirinde pencerede maddenin devletlerinden
  biri olan kayda bağlanır; o ayırmazsa birebir yazım, o da yoksa yer çözülmez.
Yakınlık: olay yeri `yer_kon` koordinatı; yoksa `odak_yer`/`yer` adı data/yerlesimler*.js + sehirler.js
  tablosundan koordinata çevrilir (bulunamazsa yakınlık "ölçülmedi" yazılır, hüküm yakınlığa bakmadan verilir).
Osmanlı gövdesi devletler_harita.js'te değil, data/donemler.js petek sistemindedir (`o` gövdesi, kendi parça havuzu):
  ardışık aynı gövdeli dönemler birleştirilir, penceredeki BÜTÜN Osmanlı sınırları gezilir (öteki devletlerde en
  yakın sınır). 1920'den itibaren Osmanlı maddesine tbmm-turkiye gövdesi de aynı taraf olarak aday eklenir.
Girdi : data/devletler_harita.js (ÜRETİLMİŞ; yoksa önce `py arac/kodla.py coz-c data data/devletler_harita.js`)
        + data/donemler.js (yoksa `py arac/kodla.py coz-c data data/donemler.js donem`; yoksa Osmanlı ÖLÇÜLEMEZ).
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
    # 22.12.2026 EMRELİC: devletler.js kimlik/ad/künye taramasından kuruldu (belirsizlerde kapsandı)
    "grup5": r"^(polonya.*|litvanya.*|lehistan|varsova-dukaligi|kongre-polonyasi|krakow-serbest-sehri|orta-litvanya|mazovya-dukaligi|buyuk-polonya-dukaligi|silezya-piast|gdansk-kral-sehri|kraliyet-prusyasi|kiev-knezligi-litvanya|galicya-volhinya|teuton-devleti|livonya-tarikati|prusya-dukaligi|pomeranya-dukaligi)$",
    "grup7": r"^(venedik.*|napoli.*|papalik|milano-dukaligi|floransa|toskana.*|savoya|sardinya-piyemonte|italya.*|italyan-.*|siena|ferrara|modena.*|parma.*|piombino|sicilya-.*|vatikan|amalfi-cumhuriyeti|salerno-prensligi|benevento-papalik|sardinya-aragon|lombardiya-venedik|verona-.*|montferrat-markizligi|san-marino|euboea-negroponte|kefe-gazaria|galata-pera|girit-venedik|kibris-venedik|avignon-venaissin|gaeta-dukaligi|taranto-prensligi|rimini-malatesta|urbino-dukaligi|saluzzo-markizligi|lucca-.*|aversa-kontlugu|lombard-birligi|roma-komunu|bologna-komunu)$",
    "grup9": r"^(ispanya.*|ispanyol.*|yeni-ispanya.*|portekiz.*|kastilya|aragon|navarra|granada|granada-ziriler|yeni-granada-valiligi|mayorka|murabitlar|muvahhidler|endulus-.*|leon-kralligi|barselona-kontlugu|fas-ispanyol-himayesi|toledo-zunnunler|zaragoza-hudiler|murcia-ibn-merdenis|sicilya-aragon|sardinya-aragon|sevilla-abbadiler|cid-valensiya|vizigot|valensiya-.*|makao-portekiz|gine-bissau)$",
    "grup14": r"^(song|jin-hanedani|yuan-hanedani|ming-hanedani|qing.*|kuzey-yuan|guney-ming|cin-.*|taiping|nanjing-wang-jingwei|liao-hanedani|bati-xia|dongxia|dali-kralligi|karahitay|daxi-zhang|ming-annam-idaresi|weihaiwei-ingiliz|hong-kong-ingiliz|makao-portekiz|tungning|pingnan|mancukuo|yakub-beg|dogu-turkistan.*|tibet.*|guge|sakya|tsongkha|nanzhao|xianbei|rouran|tuyuhun|gaochang|koco-uygur|kuca.*|khotan|shang|bati-zhou|dogu-zhou|qin-.*|han-devleti-zhou|zhao-devleti|wei-devleti-zhou|chu-devleti|qi-devleti|wu-devleti|bati-han|dogu-han|xin-hanedani|cao-wei|shu-han|bati-jin|dogu-jin|han-zhao|hou-zhao|sonraki-qin|xi-liang-li-gao|hou-liang-.*|guney-qi|liang-guney|chen|kuzey-wei|dogu-wei|bati-wei|kuzey-qi|kuzey-zhou|sui|tang|sonraki-.*5hanedan|sonraki-shu|heungyo-guk|japon-tayvani|formosa-cumhuriyeti|hollanda-formosa|ispanyol-formosa)$",
    "grup10": r"^(hollanda.*|isvec.*|danimarka.*|norvec.*|izlanda.*|norse-gronland|gronland-dan|feroe-adalari|batav-cumhuriyeti|habsburg-hollandasi|avusturya-hollandasi|flandre|brabant-dukaligi|liege-piskoposlugu|orange-prensligi|utrecht-piskoposlugu|frizya-ozgurlugu|friz-krallik|gelre-dukaligi|schleswig-holstein.*|danelaw|cape-hollanda|yeni-hollanda|yeni-isvec|luksemburg-hollanda-birligi)$",
}


YIL_KAYDIR = 4000  # MÖ yıllar (-0206) için: bütün tarihler aynı kaydırmayla date'e çevrilir (farklar korunur)


def iso(t):
    m = re.match(r"^(-?\d{4})-(\d{2})-(\d{2})", str(t or ""))
    if not m:
        return None
    y, mo, d = int(m.group(1)), int(m.group(2)), int(m.group(3))
    y += YIL_KAYDIR
    if y < 1:
        return None
    if y > 9999:
        return datetime.date.max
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
    dosyalar = [x for x in kay if re.match(r"^data/(yerlesimler[^/]*|sehirler)\.js$", x)]
    return node_json("olay_harita_uyum_yer.js", dosyalar)       # birebir ad → [lat, lon]


K4_BETIK = r"""
const fs = require("fs"), vm = require("vm"), path = require("path");
const window = {};
const ctx = vm.createContext({ window, console: { log() {}, warn() {}, error() {} } });
for (const rel of fs.readFileSync(0, "utf8").split("\n").filter(Boolean)) {
  try { vm.runInContext(fs.readFileSync(path.join(process.argv[1], rel), "utf8"), ctx); } catch (e) { continue; }
}
const out = {};
for (const v of Object.values(window)) {
  if (!Array.isArray(v)) continue;
  for (const m of v) {
    if (m && typeof m.ad === "string" && typeof m.lat === "number" && Array.isArray(m.s) && !out[m.ad])
      out[m.ad] = { k: m.k || 0, s: m.s.map(p => [p.f, p.t, p.d]) };
  }
}
process.stdout.write(JSON.stringify(out));
"""


def zincir_tablosu():
    """yer adı → {k, s:[[f,t,d]]} (yerlesimler*.js; SALT OKUR)."""
    dosyalar = [x for x in index_kaynaklari(KOK) if re.match(r"^data/yerlesimler[^/]*\.js$", x)]
    r = subprocess.run(["node", "-e", K4_BETIK, KOK], input="\n".join(dosyalar).encode("utf-8"), capture_output=True)
    if r.returncode != 0:
        sys.stderr.write(r.stderr.decode("utf-8", "replace")[:600])
        raise SystemExit(2)
    return json.loads(r.stdout.decode("utf-8"))                # birebir ad → kayıt


def kat_tablosu(*tablolar):
    """katlanmış ad → birebir adlar (Kudüs ve Kudus aynı kovaya düşer; ayrımı yer_coz yapar)."""
    kat = {}
    for t in tablolar:
        for ad in t:
            kova = kat.setdefault(fold(ad), [])
            if ad not in kova:
                kova.append(ad)
    return kat


def gun_ekle(gun, n):
    try:
        return gun + datetime.timedelta(days=n)
    except OverflowError:
        return datetime.date.max if n > 0 else datetime.date.min


def ilgili_devletler(m):
    x = set(([m["devlet"]] if m["devlet"] else []) + (m.get("devletler") or []) + (m.get("taraflar") or []))
    x.discard("__BOSLUK__")
    if "osmanli" in x:
        x.add("tbmm-turkiye")
    return x


def yer_coz(ad, m, gun, kat, zincirler, pencere):
    """maddedeki yer adı → yerleşimin birebir adı (ya da None)."""
    kova = kat.get(fold(ad))
    if not kova:
        return None
    if len(kova) == 1:
        return kova[0]
    ilgili = ilgili_devletler(m)
    lo, hi = gun_ekle(gun, -pencere), gun_ekle(gun, pencere)
    uyan = []
    for x in kova:
        for f_, t_, d in zincirler.get(x, {}).get("s", []):
            f_, t_ = iso(f_), iso(t_)
            if d in ilgili and f_ is not None and t_ is not None and f_ <= hi and t_ > lo:
                uyan.append(x)
                break
    if len(uyan) == 1:
        return uyan[0]
    return ad if ad in kova else None


def madde_yerleri(m):
    adlar = [m.get("yer_id")] + (m.get("odak_yer") or []) + (m.get("yer") or "").split(",")
    return list(dict.fromkeys(x.strip() for x in adlar if x and x.strip()))


def zincir_yonu(m, gun, kat, zincirler, pencere):
    """olay yerinin zincirinden (kaybeden, kazanan): maddenin devletlerini ilgilendiren en yakın el değişimi."""
    ilgili = ilgili_devletler(m)
    for ad in madde_yerleri(m):
        tam = yer_coz(ad, m, gun, kat, zincirler, pencere)
        z = zincirler.get(tam) if tam else None
        if not z:
            continue

        def sahip(g):
            for f_, t_, d in z["s"]:
                f_, t_ = iso(f_), iso(t_)
                if f_ is not None and t_ is not None and f_ <= g < t_:
                    return d
            return None

        sinir = {iso(x) for p in z["s"] for x in p[:2]} - {None, datetime.date.min}
        for sn in sorted((x for x in sinir if abs((x - gun).days) <= pencere), key=lambda x: (abs((x - gun).days), x)):
            once, sonra = sahip(sn - datetime.timedelta(days=1)), sahip(sn)
            if once != sonra and ilgili & {once, sonra}:
                return once, sonra
    return None


def merkeze_devir(m, gun, zincirler, pencere, kat):
    """1281 öncesi k≥4 olay yerinin zinciri pencerede değişiyorsa (ve merkez noktası değişmiyorsa) açıklama."""
    if gun >= iso("1281-01-01"):
        return None
    ilgili = set(([m["devlet"]] if m["devlet"] else []) + (m.get("devletler") or []) + (m.get("taraflar") or []))
    ilgili.discard("__BOSLUK__")
    devir = []
    for ad in madde_yerleri(m):
        tam = yer_coz(ad, m, gun, kat, zincirler, pencere)
        z = zincirler.get(tam) if tam else None
        if not z:
            continue

        def sahip(g):
            for f_, t_, d in z["s"]:
                f_, t_ = iso(f_), iso(t_)
                if f_ is not None and t_ is not None and f_ <= g < t_:
                    return d
            return None

        for sn in (iso(x) for p in z["s"] for x in p[:2]):
            if sn is None or abs((sn - gun).days) > pencere or sn <= datetime.date.min:
                continue
            once, sonra = sahip(sn - datetime.timedelta(days=1)), sahip(sn)
            if once != sonra and ilgili & {once, sonra}:
                if z["k"] < 4:
                    return None   # merkez derecesinde nokta da değişiyor: değişim haritada görünmeliydi
                devir.append("%s k:%d %s→%s" % (ad, z["k"], once, sonra))
                break
    return "; ".join(devir) or None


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
    yerler = yer_tablosu()
    zincirler = zincir_tablosu()
    kat = kat_tablosu(yerler, zincirler)
    secili = []
    for m in maddeler:
        ids = ([m["devlet"]] if m["devlet"] else []) + (m.get("devletler") or []) + (m.get("taraflar") or [])
        if any(rx.match(x) for x in ids):
            secili.append(m)
    gerekli = set()
    for m in secili:
        gerekli.update(([m["devlet"]] if m["devlet"] else []) + (m.get("devletler") or []) + (m.get("taraflar") or []))
    if "osmanli" in gerekli:
        gerekli.add("tbmm-turkiye")       # 1920 sonrası: Osmanlı toprağı zincirlerde tbmm-turkiye'ye geçer
    ham = open(yol, encoding="utf-8").read()
    par, ph, dh = (E.blok(ham, "DEVLET_PARCALAR"), E.blok(ham, "DEVLET_PARCA_HALKA"), E.blok(ham, "DEVLET_HARITA"))
    del ham
    donemler = {}
    for s in dh:
        if s["id"] in gerekli:
            donemler[s["id"]] = sorted(s.get("dnm", []), key=lambda p: p["f"])
    if "osmanli" in gerekli:
        yo = os.path.join(a.veri, "donemler.js")
        if os.path.exists(yo):
            ho = open(yo, encoding="utf-8").read()
            h2 = (E.blok(ho, "PARCALAR"), E.blok(ho, "PARCA_HALKA"))
            dn = E.blok(ho, "DONEMLER")
            del ho
            osm = []
            for d in sorted(dn, key=lambda p: p["f"]):
                # DONEMLER sınırı herhangi bir gövde değişince açılır: Osmanlı gövdesi aynıysa dönemi birleştir
                if osm and osm[-1]["g"] == d.get("o") and osm[-1]["t"] == d["f"]:
                    osm[-1]["t"] = d["t"]
                else:
                    osm.append({"f": d["f"], "t": d["t"], "g": d.get("o"), "_h": h2})
            donemler["osmanli"] = osm
        else:
            print("UYARI: %s yok; Osmanlı ölçülemez (önce: py arac/kodla.py coz-c data data/donemler.js donem)" % yo)
    onbellek = {}

    def govde(did, gun):
        """gun anındaki dönem gövdesi: (dönem dizini, geometri) ya da None."""
        for k, p in enumerate(donemler.get(did, [])):
            f_, t_ = iso(p["f"]), iso(p["t"])
            if f_ is not None and t_ is not None and f_ <= gun < t_:
                key = (did, k)
                if key not in onbellek:
                    h = p.get("_h") or (par, ph)        # Osmanlı: donemler.js'in kendi PARCALAR havuzu
                    polys = E.govde(p.get("g"), h[0], h[1])
                    onbellek[key] = unary_union(polys) if polys else None
                return k, onbellek[key]
        return None

    def sinirlar(did, gun):
        """gun ±pencere içindeki dönem sınır tarihleri (f/t), gunun en yakınından başlayarak."""
        try:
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
        b0, b1 = govde(did, (sinir - datetime.timedelta(days=1)) if sinir > datetime.date.min else sinir), govde(did, sinir)
        if b0 is None and b1 is None:
            return None
        if b0 is None or b1 is None:
            g = (b1 or b0)[1]
            if g is None or g.is_empty:
                return None
            return (E.km2(g) * (1 if b1 is not None else -1), g, "başladı" if b1 is not None else "bitti")
        g0, g1 = b0[1], b1[1]
        if b0[0] == b1[0] or g0 is None or g1 is None or g0.is_empty or g1.is_empty:
            return None
        return (E.km2(g1) - E.km2(g0), g0.symmetric_difference(g1), "gövde değişti")

    def konum(m, gun):
        if m.get("yer_kon"):
            return m["yer_kon"][0], m["yer_kon"][1], "yer_kon"
        for ad in (m.get("odak_yer") or []) + [m.get("yer"), m.get("yer_id")]:
            if ad:
                tam = (yer_coz(ad, m, gun, kat, zincirler, a.pencere)
                       or yer_coz(re.split(r"[(,/]", ad)[0].strip(), m, gun, kat, zincirler, a.pencere))
                v = yerler.get(tam) if tam else None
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
        kon = konum(m, gun)
        ozet["yerk"] = kon[2] if kon else "yok"
        adaylar = [dev] + [x for x in (m.get("taraflar") or m.get("devletler") or []) if x != dev]
        ardil = None
        if "osmanli" in adaylar and iso("1920-01-01") <= gun and "tbmm-turkiye" not in adaylar:
            ardil = "tbmm-turkiye"            # 1920-21 Kars/Ardahan/Batum gibi geçişler tbmm-turkiye gövdesinde
            adaylar.append(ardil)
        adaylar = [x for x in adaylar if x in donemler]
        if not adaylar:
            sat.append({**ozet, "hukum": "ÖLÇÜLEMEDİ", "not": "devlet kimliği harita dönemlerinde yok"})
            continue
        # her aday için pencere içindeki en yakın değişim; karşı taraf için beklenen yön tersine döner
        # `devlet` yoksa taraflar[0] kaybeden/kazanan SAYILMAZ: yön zincirden, o da yoksa Osmanlı bakışından
        sirasiz = not m["devlet"] and not str(dev).startswith("__")
        zy = zincir_yonu(m, gun, kat, zincirler, a.pencere) if sirasiz else None
        bakis = "osmanli" if sirasiz and "osmanli" in adaylar else None
        bulgular = []
        for did in adaylar:
            ters = {"artis": "azalis", "azalis": "artis", "degisim": "degisim"}
            # `devlet` yer tutucuysa (__BOSLUK__) taraflar ters çevrilmez; ardıl gövde Osmanlı ile aynı taraftır
            ayni = did == dev or str(dev).startswith("__") or (did == ardil and dev == "osmanli")
            bek = beklenen if ayni else ters[beklenen]
            if dev == "__BOSLUK__" and beklenen != "degisim":
                bek = "azalis"   # toprak boşluğa düştü: taraf kaybeder, yön ters çevrilmez
            if sirasiz:
                taraf = "osmanli" if did == ardil else did
                if zy:
                    kayip, kazanc = ("osmanli" if x == "tbmm-turkiye" and ardil else x for x in zy)
                    bek = "azalis" if taraf == kayip else ("artis" if taraf == kazanc else "degisim")
                elif bakis:
                    bek = beklenen if taraf == bakis else ters[beklenen]
                else:
                    bek = "degisim"
            for sn in sinirlar(did, gun):
                d = degisim(did, sn)
                if d is None:
                    continue
                alan, fark, durum = d
                kayma = (sn - gun).days
                yak = km_nokta_geom(kon[0], kon[1], fark) if kon else None
                if durum in ("başladı", "bitti"):
                    yon = True   # varoluş değişimi: tür (kuruluş/son/toprak) ne olursa dönem sınırı beklenen olaydır
                else:
                    yon = (bek == "degisim" and abs(alan) >= a.min_km2) or (bek == "artis" and alan >= a.min_km2) or \
                          (bek == "azalis" and alan <= -a.min_km2)
                bulgular.append((did, kayma, alan, yak, yon, durum))
                if did != "osmanli":
                    break  # bu aday için en yakın değişim yeter (Osmanlı: penceredeki bütün sınırlar)
        devir = merkeze_devir(m, gun, zincirler, a.pencere, kat)
        if not bulgular:
            if devir:
                sat.append({**ozet, "hukum": "UYUMLU-MERKEZE-DEVİR", "alan": "0", "not": devir})
                continue
            sat.append({**ozet, "hukum": "UYUMSUZ", "alan": "0",
                        "not": "±%d gün içinde hiçbir devletin gövdesi değişmedi (%s)" % (a.pencere, ",".join(adaylar)[:60])})
            continue
        iyi = [b for b in bulgular if b[4] and (b[3] is None or b[3] <= a.esik_km)]
        if iyi:
            b = min(iyi, key=lambda x: (abs(x[1]), x[3] if x[3] is not None else 1e9))
            hukum = "UYUMLU" if b[1] == 0 else "UYUMLU (±%d gün)" % abs(b[1])
            nt = "%s: %s%s" % (b[0], b[5], "" if b[3] is not None else " (yakınlık ölçülmedi: olay yeri koordinatı yok)")
        else:
            b = min(bulgular, key=lambda x: abs(x[1]))
            hukum = "UYUMSUZ"
            nt = "%s: %s" % (b[0], ("yön olayın türüne ters/alan farkı <%d km²" % a.min_km2) if not b[4]
                             else "değişim olay yerinden %.0f km uzakta" % b[3])
            if devir and (b[3] is None or b[3] > a.esik_km):   # değişim olay yerinde görünmüyor
                hukum, nt = "UYUMLU-MERKEZE-DEVİR", "%s (devirsiz hüküm: %s)" % (devir, nt)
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
    olc = sum(1 for s in sat if s["hukum"].startswith("UYUMLU") and "DEVİR" not in s["hukum"] and s["yak"] != "")
    print("KOŞU ÖNCESİ · grup %s · madde %d · %s · ±gün payıyla %d · yakınlığı ölçülen UYUMLU %d"
          % (a.grup, len(sat), dict(say), pay, olc))
    if hatalar:
        print("yüklenemeyen dosya:", len(hatalar))


if __name__ == "__main__":
    main()
