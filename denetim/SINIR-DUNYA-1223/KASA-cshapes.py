# -*- coding: utf-8 -*-
"""CShapes 2.0 (Avrupa + SSCB/Rusya + Balkanlar) x atlas kiyasi. YALNIZ OKUR.

Kullanim (depo kokunden):
    py -I denetim/SINIR-DUNYA-1223/KASA-cshapes.py <CShapes-2.0.csv>
CShapes verisi repoya girmez (resmi kaynak: https://icr.ethz.ch/data/cshapes/).
Cikti: ayni klasore KASA-olaylar.tsv, KASA-esleme.tsv, KASA-sayim.json
"""
import collections
import csv
import json
import math
import os
import re
import subprocess
import sys
from datetime import date, timedelta

BURA = os.path.dirname(os.path.abspath(__file__))
KOK = os.path.dirname(os.path.dirname(BURA))
sys.path.append(os.path.join(KOK, "arac"))
import denetle as D  # noqa: E402
from shapely import wkt  # noqa: E402
from shapely.geometry import Point  # noqa: E402
from shapely.prepared import prep  # noqa: E402
from shapely.validation import make_valid  # noqa: E402

SON = date(2000, 12, 31)
ILK = date(1886, 1, 1)


# ELLE INCELEME (23 Aralik 2026): otomatik eslestiricinin sectigi madde basliklari
# okundu. (gw, gun) -> (madde_id ya da None = ilgili madde yok, not)
INCELEME = {
    (310, "1947-02-10"): (None, "secilen madde 1945 SSCB-Cekoslovakya devri; 10.02.1947 Paris Barisi (Bratislava koprubasi) maddesi yok"),
    (315, "1947-02-10"): (None, "secilen madde 1945 SSCB-Cekoslovakya devri; 10.02.1947 Paris Barisi maddesi yok"),
    (360, "1920-10-28"): (None, "1920 Paris Besarabya Antlasmasi maddesi yok; atlas fiili 1918 birlesmesini kullaniyor (m-017298)"),
    (365, "1920-10-28"): (None, "1920 Paris Besarabya Antlasmasi maddesi yok; atlas fiili 1918 birlesmesini kullaniyor (m-017298)"),
    (340, "1915-10-02"): (None, "CShapes isgal kodluyor (statu); secilen madde ilgisiz"),
    (341, "1915-07-02"): (None, "CShapes statu satiri; secilen madde ilgisiz"),
    (352, "1914-11-05"): (None, "Britanya'nin Kibris'i ilhaki (05.11.1914) icin madde bulunamadi; secilen madde Togo"),
    (365, "1914-04-17"): (None, "Tuva himayesi icin madde secilemedi; secilen madde 1915 Horgos sinirlandirmasi"),
    (345, "1920-06-04"): ("m-017557", "Trianon gunu maddesi"),
    (310, "1918-12-01"): ("m-017413", "SHS Kralligi kurulus maddesi (taraflar bos)"),
    (310, "1919-09-10"): ("m-017497", "Saint-Germain gunu maddesi (yalniz Avusturya tarafli)"),
    (360, "1919-09-10"): ("m-017497", "Saint-Germain gunu maddesi (yalniz Avusturya tarafli)"),
    (345, "1919-09-10"): ("m-017497", "Saint-Germain gunu maddesi (yalniz Avusturya tarafli)"),
    (290, "1919-09-10"): ("m-017497", "Saint-Germain gunu maddesi (yalniz Avusturya tarafli)"),
}


def bolgede(g):
    return 200 <= g < 400 or g == 365 or g == 640 or 701 <= g <= 705


# GW kodu -> (atlas id adaylari, madde metni deseni [D._2s_norm duzleminde])
# Adaylar devletler.js'ten secildi; yerlesim-cogunlugu ile betikte SINANIR.
E = {
    200: ("ingiltere", r"ingiltere|britanya|birlesik krallik"),
    205: ("irlanda-serbest-devlet irlanda-cumhuriyeti irlanda-dail-cumhuriyeti", r"irlanda"),
    210: ("hollanda luksemburg-hollanda-birligi", r"hollanda"),
    211: ("belcika", r"belcika"),
    212: ("luksemburg luksemburg-hollanda-birligi", r"luksemburg"),
    220: ("fransa-cumhuriyet vichy-fransasi", r"fransa|fransiz"),
    225: ("isvicre", r"isvicre"),
    230: ("ispanya ispanya-cumhuriyet-2 ispanya-milliyetci", r"ispanya"),
    235: ("portekiz portekiz-cumhuriyet", r"portekiz"),
    255: ("almanya", r"almanya|alman|prusya"),
    260: ("almanya-federal-cumhuriyeti-bati almanya-birlesik almanya-muttefik-isgali", r"almanya|alman"),
    265: ("almanya-demokratik-cumhuriyeti almanya-muttefik-isgali", r"dogu almanya|demokratik almanya|almanya"),
    290: ("polonya polonya-halk polonya-iii-cumhuriyet polonya-genel-hukumeti", r"polonya|leh"),
    291: ("danzig-serbest-sehri", r"danzig|gdansk"),
    300: ("habsburg macaristan-habsburg avusturya", r"avusturya|habsburg|macaristan"),
    305: ("avusturya-cumhuriyet avusturya-ikinci-cumhuriyet", r"avusturya"),
    310: ("macaristan-halk-cumhuriyeti macar-sovyet-cumhuriyeti macaristan-naiplik macaristan-halk macaristan-cumhuriyeti", r"macar"),
    315: ("cekoslovakya bohemya-moravya-protektorasi", r"cekoslovak|cek |sudet"),
    316: ("cekya", r"cek cumhuriyet|cekya|cekoslovak"),
    317: ("slovakya", r"slovak"),
    325: ("italya italya-cumhuriyeti", r"italya|italyan"),
    338: ("malta-ingiliz malta-kolonisi malta", r"malta"),
    339: ("arnavutluk-bagimsiz arnavutluk-halk-cumhuriyeti arnavutluk-cumhuriyeti arnavutluk-italyan-koruma arnavutluk-osmanli", r"arnavut"),
    340: ("sirbistan-kralligi", r"sirbistan|sirp"),
    341: ("karadag", r"karadag"),
    343: ("makedonya", r"makedonya"),
    344: ("hirvatistan", r"hirvat"),
    345: ("yugoslavya yugoslavya-federal yugoslavya-federal-cumhuriyeti shs-devleti", r"yugoslav|sirp.hirvat"),
    346: ("bosna-hersek", r"bosna"),
    347: ("unmik-kosova kosova-golge-cumhuriyeti", r"kosova"),
    349: ("slovenya", r"sloven"),
    350: ("yunanistan yunanistan-cumhuriyeti", r"yunan"),
    352: ("kibris-ingiliz-kolonisi kibris-ingiliz kibris-cumhuriyeti ingiltere", r"kibris"),
    355: ("bulgaristan-prensligi bulgaristan-kralligi bulgaristan-halk bulgaristan-cumhuriyeti", r"bulgar"),
    359: ("moldova", r"moldova|moldav"),
    360: ("romanya-kralligi romanya-halk romanya-cumhuriyeti", r"romanya|romen|rumen"),
    365: ("rusya rusya-gecici-hukumet sovyet-rusya rusya-federasyonu", r"rusya|rus |sovyet|sscb"),
    366: ("estonya estonya-cumhuriyeti-yeniden", r"estonya"),
    367: ("letonya letonya-cumhuriyeti-yeniden", r"letonya"),
    368: ("litvanya litvanya-cumhuriyeti-yeniden", r"litvanya"),
    369: ("ukrayna", r"ukrayna"),
    370: ("belarus", r"belarus|beyaz rus"),
    371: ("ermenistan-cumhuriyeti", r"ermenistan|ermeni"),
    372: ("gurcistan-cumhuriyeti", r"gurcistan|gurcu"),
    373: ("azerbaycan-cumhuriyeti", r"azerbaycan"),
    375: ("finlandiya finlandiya-buyuk-dukaligi", r"finlandiya|fin "),
    380: ("isvec norvec-isvec-birligi", r"isvec"),
    385: ("norvec", r"norvec"),
    390: ("danimarka", r"danimarka"),
    395: ("izlanda izlanda-norvec-danimarka", r"izlanda"),
    640: ("osmanli tbmm-turkiye turkiye-cumhuriyeti", r"osmanli|turkiye|turk "),
    701: ("turkmenistan", r"turkmen"),
    702: ("tacikistan", r"tacik"),
    703: ("kirgizistan", r"kirgiz"),
    704: ("ozbekistan", r"ozbek"),
    705: ("kazakistan", r"kazak"),
    # bolge disi (yalniz taraf olarak)
    7351: ("meiji-japonya", r"japon|sahalin|karafuto"),
    7030: ("hive", r"hive|harezm"),
    7020: ("buhara", r"buhara"),
    620: ("italya osmanli", r"libya|trablus|bingazi"),
    678: ("osmanli", r"yemen"),
    630: ("kacar iran", r"iran"),
    615: ("fransa-cumhuriyet", r"cezayir"),
    616: ("fransa-cumhuriyet", r"tunus"),
    710: ("qing-hanedani cin-cumhuriyeti cin-halk-cumhuriyeti", r"cin |cin'|mancurya"),
    712: ("mogolistan mogolistan-halk-cumhuriyeti", r"mogol"),
    740: ("meiji-japonya japonya-devleti", r"japon"),
    730: ("japon-kore", r"kore"),
    700: ("afganistan", r"afgan"),
    750: ("ingiliz-hindistani hindistan-cumhuriyeti", r"hindistan"),
}


# v2: kimlik "m-..." tasiyan HER nesne (butun data/*.js; paket_* uretilmis kopya, atlanir).
# Kunyeye gomulu maddede sahip = kunye id'si.
NODE_TOPLA = r"""
const fs=require("fs"),path=require("path"),vm=require("vm");
const dir=process.argv[1], out=[], hata=[];
for(const f of fs.readdirSync(dir).sort()){
  if(!f.endsWith(".js")||f.startsWith("paket_")) continue;
  const m=fs.readFileSync(path.join(dir,f),"utf8");
  if(!/kimlik["']?\s*:\s*["']m-/.test(m)) continue;
  const W={console:{log(){},warn(){},error(){}}}; W.window=W; vm.createContext(W);
  try{vm.runInContext(m,W,{filename:f});}catch(e){hata.push(f+": "+e.message);continue;}
  const gor=new Set();
  const gez=(v,ad,sahip)=>{
    if(!v||typeof v!=="object"||gor.has(v)) return; gor.add(v);
    if(typeof v.kimlik==="string"&&v.kimlik.startsWith("m-"))
      out.push({dosya:"data/"+f,ad,sahip,o:v});
    if(Array.isArray(v)) v.forEach(x=>gez(x,ad,sahip));
    else for(const k of Object.keys(v))
      gez(v[k],ad,(ad==="DEVLETLER"&&k==="kronoloji")?v.id:sahip);
  };
  for(const k of Object.keys(W)) if(k!=="window"&&k!=="console") gez(W[k],k,null);
}
process.stdout.write(JSON.stringify({out,hata}));
"""


def madde_topla():
    r = subprocess.run(["node", "-e", NODE_TOPLA, os.path.join(KOK, "data")],
                       capture_output=True, encoding="utf-8", check=True)
    j = json.loads(r.stdout)
    if j["hata"]:
        sys.exit("madde dosyasi okunamadi: %s" % j["hata"])
    l, gorulen, atlanan = [], set(), 0
    for x in j["out"]:
        o = x["o"]
        if o["kimlik"] in gorulen:
            continue
        try:
            g = D.gun_no(D.pad(str(o["t"])))
        except (ValueError, KeyError, TypeError):
            atlanan += 1
            continue
        gorulen.add(o["kimlik"])
        taraf = set()
        for v in (o.get("taraflar"), o.get("devletler"), o.get("devlet"), x["sahip"]):
            taraf.update(v if isinstance(v, list) else [v] if v else [])
        l.append(dict(g=g, t=o["t"], kimlik=o["kimlik"], yer=o.get("yer_id") or "",
                      taraf={i for i in taraf if isinstance(i, str)},
                      metin=D._2s_norm("%s %s" % (o.get("b") or "", o.get("yer") or "")) + " ",
                      toprak=bool(o.get("toprak")) or str(o.get("tur") or "").startswith("toprak")
                      or o.get("tur") == "antlasma",
                      b=o.get("b") or "", dosya="%s:%s" % (x["dosya"], x["ad"])
                      + (":%s" % x["sahip"] if x["sahip"] else "")))
    print("madde_topla", len(l), "tarihi okunamayan", atlanan)
    return l


def gn(d):
    return D.gun_no(d.isoformat())


def yukle_cs(yol):
    csv.field_size_limit(10 ** 9)
    R = collections.defaultdict(list)
    for r in csv.DictReader(open(yol, encoding="utf-8")):
        g = int(r["gwcode"])
        geo = wkt.loads(r["the_geom"].split(";", 1)[1])
        if not geo.is_valid:
            geo = make_valid(geo)
        R[g].append(dict(g=g, ad=r["cntry_name"], f=date.fromisoformat(r["gwsdate"]),
                         t=date.fromisoformat(r["gwedate"]), cap=r["capname"],
                         geo=geo.simplify(0.01)))
    for v in R.values():
        v.sort(key=lambda x: x["f"])
    return R


def km2(geo):
    if geo.is_empty:
        return 0.0
    parts = getattr(geo, "geoms", [geo])
    return sum(p.area * 12364 * math.cos(math.radians(p.representative_point().y))
               for p in parts if p.area > 0)


def cekirdek(geo):
    """Sinir cizgisi gurultusunu (kiymik) atar."""
    if geo.is_empty:
        return geo
    b = geo.buffer(-0.08)
    return b if km2(b) > 100 else b.__class__()


def main():
    R = yukle_cs(sys.argv[1])
    Y = D.yerlesimleri_yukle()
    O = D.olaylari_yukle()
    K = D._devletler_yukle()
    K["osmanli"] = ("1299-01-01", "1922-11-01")  # devletler.js'te kunyesi yok

    def kun(i):
        f, t = K[i]
        def c(s, v):
            try:
                return D.gun_no(str(s)) if s else v
            except ValueError:
                return v
        return c(f, -10 ** 9), c(t, 10 ** 9)

    # "avusturya": yerlesim s: verisinde kullanilan, devletler.js'te kunyesi olmayan kimlik
    K.setdefault("avusturya", (None, "1918-11-12"))
    yok_id = sorted({i for v, _ in E.values() for i in v.split() if i not in K})
    ids_of = {g: [i for i in v.split() if i in K] for g, (v, _) in E.items()}

    donem = []
    for y in Y:
        l = []
        for kat in ("d", "v", "s"):
            for p in y.get(kat) or []:
                try:
                    l.append((D.gun_no(p["f"]), D.gun_no(p["t"]),
                              p.get("d") if kat == "s" else "osmanli"))
                except (ValueError, KeyError, TypeError):
                    pass
        donem.append(l)

    def sahip(i, g):
        return next((s for f, t, s in donem[i] if f <= g < t), None)

    P = [Point(y["lon"], y["lat"]) for y in Y]
    from shapely.strtree import STRtree
    agac = STRtree(P)

    def icinde(geo):
        if geo.is_empty:
            return []
        return sorted(int(i) for i in agac.query(geo, predicate="intersects"))

    madde = []
    for o in O:
        try:
            g = D.gun_no(o["t"])
        except (ValueError, KeyError, TypeError):
            continue
        madde.append(dict(g=g, t=o["t"], kimlik=o.get("kimlik") or "?",
                          yer=o.get("yer_id") or "", taraf=set(o.get("taraflar") or []),
                          metin=D._2s_norm((o.get("b") or "") + " " + (o.get("yer") or "")) + " ",
                          toprak=bool(o.get("toprak")), b=o.get("b") or ""))

    tum = madde_topla()

    def var(g, gun):
        return next((r for r in R.get(g, []) if r["f"] <= gun <= r["t"]), None)

    # olay listesi
    olaylar = []
    for g, rows in R.items():
        if not bolgede(g):
            continue
        for k, r in enumerate(rows):
            once = rows[k - 1] if k and rows[k - 1]["t"] + timedelta(1) == r["f"] else None
            if ILK < r["f"] <= SON:
                olaylar.append((r["f"], g, once, r, "degisim" if once else "dogus"))
            sonra = k + 1 < len(rows) and rows[k + 1]["f"] == r["t"] + timedelta(1)
            bitis = r["t"] + timedelta(1)
            if not sonra and bitis <= SON:
                # CShapes gwedate = son gun; olay gunu ertesi gun
                olaylar.append((bitis, g, r, None, "yokolus"))
    olaylar.sort(key=lambda x: (-x[0].toordinal(), x[1]))

    satir, esleme = [], {}
    for gun, g, once, yeni, tip in olaylar:
        ad = (yeni or once)["ad"]
        G = gn(gun)
        bos = (yeni or once)["geo"].__class__()
        if tip == "degisim":
            kazanc = cekirdek(yeni["geo"].difference(once["geo"]))
            kayip = cekirdek(once["geo"].difference(yeni["geo"]))
            alan = kazanc.union(kayip)
            if alan.is_empty:
                tip = "baskent" if once["cap"] != yeni["cap"] else "statu"
            else:
                tip = "sinir"
        elif tip == "dogus":
            kazanc, kayip = yeni["geo"], bos
            alan = cekirdek(kazanc)
        else:
            kazanc, kayip = bos, once["geo"]
            alan = cekirdek(kayip)

        # yerlesim aramasi: kiymik suzgeci kiyi kentlerini dusurmesin diye ham
        # alan, cekirdegin 0.15 derece cevresiyle sinirlanir
        if tip == "sinir":
            ham = yeni["geo"].difference(once["geo"]).union(once["geo"].difference(yeni["geo"]))
            ara = ham.intersection(alan.buffer(0.15))
        elif tip in ("dogus", "yokolus", "statu"):
            ara = (yeni or once)["geo"].buffer(0.03)
        else:
            ara = bos

        # karsi taraflar (geometri kesisimi)
        ortak = {}
        for h, rows in R.items():
            if h == g:
                continue
            for parca, ne in ((kazanc, gun - timedelta(1)), (kayip, gun)):
                if parca.is_empty:
                    continue
                x = var(h, ne)
                if x is None or not x["geo"].intersects(parca):
                    continue
                a = km2(cekirdek(x["geo"].intersection(parca)))
                if a > 500:
                    ortak[h] = ortak.get(h, 0) + a
        ortaklar = sorted(ortak, key=lambda h: -ortak[h])
        adlar_o = [R[h][0]["ad"] for h in ortaklar]

        # yerlesimler
        yer_idx = icinde(ara)
        degisen = [i for i in yer_idx if sahip(i, G - 31) != sahip(i, G + 31)]
        deg_ad = {Y[i]["ad"] for i in degisen}
        yer_ad = {Y[i]["ad"] for i in yer_idx}

        # esleme
        aday = ids_of.get(g, [])
        aktif = [i for i in aday if kun(i)[0] - 31 <= G <= kun(i)[1] + 31]
        yakin_id = [i for i in aday if kun(i)[0] - 731 <= G <= kun(i)[1] + 731]
        ref = yeni or once
        orn = min((yeni["f"] + timedelta(31), yeni["t"])) if yeni else max((once["t"] - timedelta(31), once["f"]))
        say = collections.Counter(sahip(i, gn(orn)) for i in icinde(ref["geo"]))
        say.pop(None, None)
        top = sum(say.values())
        cogunluk, pay = (say.most_common(1)[0][0], say.most_common(1)[0][1] / top) if top else (None, 0)
        aday_pay = sum(say[i] for i in aday) / top if top else 0
        esleme[(g, ref["f"])] = (g, ref["ad"], ref["f"], ref["t"], " ".join(aday), orn,
                                 cogunluk or "-", "%.2f" % pay, "%.2f" % aday_pay, top)

        sonra_say = collections.Counter(sahip(i, G + 730) for i in icinde(ref["geo"]))
        sonra_say.pop(None, None)
        sonra_top = sum(sonra_say.values())
        sonra_pay = sum(sonra_say[i] for i in aday) / sonra_top if sonra_top else 0

        ids_s = set(aday)
        ids_p = {i for h in ortaklar for i in ids_of.get(h, [])} - ids_s
        rx_s = E[g][1] if g in E else None
        rx_p = [E[h][1] for h in ortaklar if h in E]

        def guc(m):
            """2 = guclu, 1 = zayif, 0 = ilgisiz."""
            yer = m["yer"] in (deg_ad or yer_ad)
            ts = bool(m["taraf"] & ids_s)
            tp = bool(m["taraf"] & ids_p)
            ms = bool(rx_s and re.search(r"\b(?:%s)" % rx_s, m["metin"]))
            mp = any(re.search(r"\b(?:%s)" % x, m["metin"]) for x in rx_p)
            s, p = ts or ms, tp or mp
            if yer and (s or p or m["yer"] in deg_ad):
                return 2
            if s and m["toprak"] and abs(m["g"] - G) <= 3:
                return 2  # ayni gun (+-3), ana tarafin toprak maddesi
            if ortaklar and tip == "sinir":
                return 2 if (s and p) else (1 if s or p or yer else 0)
            return 2 if (s and (m["toprak"] or tip != "sinir")) else (1 if s or yer else 0)

        puanli = [(guc(m), m) for m in madde if abs(m["g"] - G) <= 730]
        guclu = [m for p, m in puanli if p == 2]
        zayif = [m for p, m in puanli if p == 1 and abs(m["g"] - G) <= 30]

        def sira(m):
            return (abs(m["g"] - G) > 30, abs(m["g"] - G) > 3, m["yer"] not in deg_ad,
                    not (m["taraf"] & ids_s), not m["toprak"], abs(m["g"] - G))

        en = min(guclu, key=sira) if guclu else None
        if en:
            m_id, m_gun, fark = en["kimlik"], en["t"], en["g"] - G
        elif zayif:
            z = min(zayif, key=lambda m: abs(m["g"] - G))
            m_id, m_gun, fark = z["kimlik"] + " (zayif)", z["t"], z["g"] - G
        else:
            m_id, m_gun, fark = "-", "-", None

        aciklama = ""
        anahtar = (g, gun.isoformat())
        if anahtar in INCELEME:
            kimlik, aciklama = INCELEME[anahtar]
            en = next((m for m in madde if m["kimlik"] == kimlik), None) if kimlik else None
            if en:
                m_id, m_gun, fark = en["kimlik"], en["t"], en["g"] - G
            else:
                m_id, m_gun, fark = "-", "-", None

        # en yakin kirilma (degisen alan icinde, +-2 yil)
        yakin = None
        for i in yer_idx:
            for f, t, s in donem[i]:
                for u in (f, t):
                    if abs(u - G) <= 730 and sahip(i, u - 1) != sahip(i, u):
                        if yakin is None or abs(u - G) < abs(yakin):
                            yakin = u - G

        if tip == "baskent":
            kir = "GEREKMEZ(yalniz baskent)"
        elif not yer_idx:
            kir = "YERLESIM-YOK"
        elif degisen:
            kir = "EVET %d/%d" % (len(degisen), len(yer_idx))
        else:
            kir = "HAYIR 0/%d" % len(yer_idx)

        # kunye
        if not aktif:
            kunye = "AKTIF-ID-YOK"
        elif tip in ("dogus", "yokolus"):
            u = 0 if tip == "dogus" else 1
            enf = min((kun(i)[u] - G, i) for i in aday if abs(kun(i)[u]) < 10 ** 8) \
                if False else min(((kun(i)[u] - G, i) for i in aday if abs(kun(i)[u]) < 10 ** 8),
                                  key=lambda x: abs(x[0]), default=None)
            if enf is None:
                kunye = "UYUMSUZ(uc yok)"
            elif abs(enf[0]) <= 30:
                kunye = "UYUMLU(%s %+d)" % (enf[1], enf[0])
            else:
                kunye = "UYUMSUZ(%s %s %+d g)" % (enf[1], "f" if u == 0 else "t", enf[0])
        else:
            kunye = "AKTIF(%s)" % ",".join(aktif)

        atlas_id = ",".join(aktif) or "-"
        if ids_p:
            atlas_id += " | taraf: " + ",".join(
                i for i in sorted(ids_p) if kun(i)[0] - 31 <= G <= kun(i)[1] + 31)

        if tip == "baskent":
            hukum = "UYUMLU" if aktif else "DEVLET-YOK"
        elif not aday:
            hukum = "ESLEME-BELIRSIZ"
        elif not yakin_id:
            hukum = "DEVLET-YOK"
        elif top and max(aday_pay, sonra_pay) < 0.5:
            hukum = "ESLEME-BELIRSIZ"
        elif en is None:
            hukum = "MADDE-YOK"
        elif abs(en["g"] - G) > 30 or not aktif:
            hukum = "GUN-FARK"
        elif kir.startswith("HAYIR"):
            hukum = "KIRILMA-YOK"  # en yakin kirilma: yakin_kirilma_fark sutunu
        else:
            hukum = "UYUMLU"

        # --- v2: butun madde kaynaklari; +-30 gun + ilgili devlet/yer adi ---
        adlar_rx = [re.compile(r"\b%s" % re.escape(D._2s_norm(a.split(" (")[0])))
                    for a in deg_ad if len(a.split(" (")[0]) >= 4]

        def puan2(m):
            yer = m["yer"] in deg_ad or any(x.search(m["metin"]) for x in adlar_rx)
            s = bool(m["taraf"] & ids_s) or bool(rx_s and re.search(r"\b(?:%s)" % rx_s, m["metin"]))
            p = bool(m["taraf"] & ids_p) or any(re.search(r"\b(?:%s)" % x, m["metin"]) for x in rx_p)
            return s, p, yer

        yakinlar = []
        for m in tum:
            if abs(m["g"] - G) <= 30:
                s, p, yer = puan2(m)
                # karsi taraf tek basina yalniz ayni gunun toprak/antlasma maddesinde yeter
                if s or yer or (p and m["g"] == G and m["toprak"]):
                    anahtar2 = (abs(m["g"] - G) > 3, -(s + p + yer), not m["toprak"],
                                abs(m["g"] - G), m["kimlik"])
                    yakinlar.append((anahtar2, m, s, p, yer))
        en2, sinyal = None, ""
        if yakinlar:
            _, en2, s2, p2, y2 = min(yakinlar, key=lambda x: x[0])
            sinyal = "+".join(n for n, v in (("devlet", s2), ("taraf", p2), ("yer", y2)) if v)
        else:
            uzak = []
            for m in tum:
                if abs(m["g"] - G) <= 730:
                    s, p, yer = puan2(m)
                    if s and (p or yer or (tip != "sinir" and m["toprak"])):
                        uzak.append(m)
            if uzak:
                en2 = min(uzak, key=lambda m: (not m["toprak"], abs(m["g"] - G), m["kimlik"]))
                sinyal = "uzak"

        if tip == "baskent" or hukum in ("ESLEME-BELIRSIZ", "DEVLET-YOK"):
            hukum2 = hukum
        elif en2 is None:
            hukum2 = "MADDE-YOK"
        elif abs(en2["g"] - G) > 30 or not aktif:
            hukum2 = "GUN-FARK"
        elif kir.startswith("HAYIR"):
            hukum2 = "KIRILMA-YOK"
        else:
            hukum2 = "UYUMLU"

        # o gune +-3 gundeki butun ilgili maddeler (elle secim icin)
        aynigun = sorted(x[1]["kimlik"] for x in yakinlar if not x[0][0])

        turk = 640 in ([g] + ortaklar)
        disi = [h for h in ortaklar if not bolgede(h)]
        satir.append(dict(
            cs_olay="%d-%s-%s" % (g, gun.isoformat(), tip), gun=gun.isoformat(),
            ulke_onceki=once["ad"] if once else ("(yeni) <- " + "; ".join(adlar_o) if adlar_o else "(yeni)"),
            ulke_sonraki=yeni["ad"] if yeni else ("(yok) -> " + "; ".join(adlar_o) if adlar_o else "(yok)"),
            atlas_devlet_id=atlas_id, madde_id=m_id, madde_gun=m_gun,
            gun_fark="-" if fark is None else str(fark), kirilma_var=kir, kunye_uyum=kunye,
            hukum=hukum, sinir_ortak="SINIR-ORTAK" if turk or disi else "",
            ulke=ad, taraf="; ".join(adlar_o),
            alan_km2="%d" % round(km2(alan)),
            yakin_kirilma_fark="-" if yakin is None else str(yakin),
            cogunluk="%s %.2f (aday payi %.2f, n=%d)" % (cogunluk, pay, aday_pay, top),
            yerlesim_ornek=", ".join(sorted(deg_ad or yer_ad)[:6]),
            madde_baslik=(en["b"] if en else "")[:90],
            inceleme_notu=aciklama,
            gunfark_sinif="", gunfark_not="",
            hukum_v2=hukum2, madde_id_v2=en2["kimlik"] if en2 else "-",
            madde_gun_v2=en2["t"] if en2 else "-",
            gun_fark_v2=str(en2["g"] - G) if en2 else "-",
            madde_kaynak_dosya=en2["dosya"] if en2 else "-",
            sinyal_v2=sinyal or "-",
            madde_baslik_v2=(en2["b"] if en2 else "")[:90],
            aday_ayni_gun_v2=" ".join(aynigun) or "-"))

    # elle yazilan gunfark_* sutunlari yeniden kosuda korunur
    eski_yol = os.path.join(BURA, "KASA-olaylar.tsv")
    if os.path.exists(eski_yol):
        with open(eski_yol, encoding="utf-8") as f:
            bas = f.readline().rstrip("\n").split("\t")
            eski = {x[0]: dict(zip(bas, x)) for x in (l.rstrip("\n").split("\t") for l in f)}
        for s in satir:
            for k in ("gunfark_sinif", "gunfark_not"):
                s[k] = eski.get(s["cs_olay"], {}).get(k, "")

    kol = list(satir[0])
    with open(os.path.join(BURA, "KASA-olaylar.tsv"), "w", encoding="utf-8", newline="\n") as f:
        f.write("\t".join(kol) + "\n")
        for s in satir:
            f.write("\t".join(str(s[k]).replace("\t", " ").replace("\n", " ") for k in kol) + "\n")
    with open(os.path.join(BURA, "KASA-esleme.tsv"), "w", encoding="utf-8", newline="\n") as f:
        f.write("gwcode\tcs_ad\tcs_f\tcs_t\taday_idler\tornek_gun\tyerlesim_cogunluk\tpay\taday_payi\tn\n")
        for k in sorted(esleme):
            f.write("\t".join(str(x) for x in esleme[k]) + "\n")
    kunyesiz = collections.Counter(s for l in donem for _, _, s in l if s and s not in K)
    print("v2", collections.Counter(s["hukum_v2"] for s in satir), "madde_v2", len(tum))
    print("gecis", sorted(collections.Counter("%s>%s" % (s["hukum"], s["hukum_v2"]) for s in satir).items()))
    print("sinama kalan", sina(satir))
    print("kunyesiz s: kimlikleri", kunyesiz.most_common(10))
    json.dump(dict(olay=len(satir), hukum=collections.Counter(s["hukum"] for s in satir),
                   tip=collections.Counter(s["cs_olay"].rsplit("-", 1)[1] for s in satir),
                   hukum_v2=collections.Counter(s["hukum_v2"] for s in satir),
                   gecis=collections.Counter("%s>%s" % (s["hukum"], s["hukum_v2"]) for s in satir),
                   madde_v2=len(tum),
                   sinir_ortak=sum(1 for s in satir if s["sinir_ortak"]),
                   kunyesiz=kunyesiz), open(os.path.join(BURA, "KASA-sayim.json"), "w", encoding="utf-8"),
              ensure_ascii=False, indent=1)
    print("olay", len(satir), "yok_id", yok_id, "madde", len(madde), "yer", len(Y))
    for alanad in ("hukum",):
        print(collections.Counter(s[alanad] for s in satir))
    print(collections.Counter(s["cs_olay"].rsplit("-", 1)[1] for s in satir))


# v2 sinamasi: onceki elle bulunan maddeler betikte de cikmali
SINAMA = {"m-017310": "1918-05-07", "m-017013": "1914-11-05",
          "m-029740": "1944-06-17", "m-029931": "1947-02-10"}


def sina(satir):
    kaldi = 0
    for kimlik, gun in SINAMA.items():
        l = [s for s in satir if s["gun"] == gun]
        sec = [s["cs_olay"] for s in l if s["madde_id_v2"] == kimlik]
        adayda = [s["cs_olay"] for s in l if kimlik in s["aday_ayni_gun_v2"].split()]
        print("SINAMA", kimlik, "secildi:", sec, "aday:", adayda, "satir:", len(l))
        kaldi += not sec
    return kaldi


if __name__ == "__main__":
    main()
