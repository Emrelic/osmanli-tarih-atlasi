# -*- coding: utf-8 -*-
"""SITE DENETIM 1208 — KAYNAK + MATERYAL + KIRIK ICI BASVURU olcumu (SALT OKUR, ag yok).

KULLANIM   py arac/site_denetim_materyal.py
CIKTI      denetim/SITE-DENETIM-1208/materyal.json  +  materyal.md
CIKIS      0 olculdu · 2 olculemedi
Mevcut araclar yeniden kullanilir: arac/kaynak_guven.py (Siniflayici, tablo),
arac/paket_coz.py (index.html'in gercekte yukledigi dosyalar). Veri node `vm`
ile tarayici gibi yuklenir (regex ile degil).
"""
import collections
import glob
import json
import os
import re
import subprocess
import sys
import tempfile
from urllib.parse import urlparse

sys.stdout.reconfigure(encoding="utf-8", errors="replace")
KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(KOK, "arac"))
import kaynak_guven as KG                       # noqa: E402
from paket_coz import index_kaynaklari          # noqa: E402

CIKTI = os.path.join(KOK, "denetim", "SITE-DENETIM-1208")
OSM_F, OSM_T = 1281, 1923          # Osmanli olcut yasam suresi (atlas cekirdegi) — VARSAYIM, rapor notunda

NODE_JS = r"""
const fs=require('fs'),vm=require('vm'),path=require('path');
const KOK=process.argv[2];const liste=fs.readFileSync(process.argv[3],'utf8').split(/\r?\n/).filter(Boolean);
const window={};const ctx=vm.createContext({window,console:{log(){},warn(){},error(){}}});
const hatalar=[];
for(const rel of liste){try{vm.runInContext(fs.readFileSync(path.join(KOK,rel),'utf8'),ctx,{filename:rel})}catch(e){hatalar.push([rel,String(e.message||e)])}}
const TAM=new Set(['kaynak','gorsel_kaynak','url','lisans','id','kimlik','kisi_id','devlet','t','f','b','ad']);
const ATLA=new Set(['yol','rota','alt_kronoloji','d','metin','not','ovgu','yergi','skandal','tartisma','tarihciler']);
function kes(v,k,derin){
  if(typeof v==='string')return (v.length>300&&!TAM.has(k))?v.slice(0,300):v;
  if(Array.isArray(v)){if(derin>3)return null;return v.slice(0,60).map(x=>kes(x,k,derin+1))}
  if(v&&typeof v==='object'){if(derin>3)return null;const o={};for(const a in v){if(ATLA.has(a)&&derin===0)continue;o[a]=kes(v[a],a,derin+1)}return o}
  return v}
const cikti={hatalar,diziler:{}};const gorulen=new Set();
for(const k of Object.keys(window)){const v=window[k];if(!Array.isArray(v))continue;if(gorulen.has(v))continue;gorulen.add(v);
  cikti.diziler[k]=v.map(x=>(x&&typeof x==='object'&&!Array.isArray(x))?kes(x,'',0):x)}
fs.writeFileSync(process.argv[4],JSON.stringify(cikti));
"""


class Olculemedi(Exception):
    pass


def yukle():
    kay = index_kaynaklari(KOK)
    ekok = ["data/" + os.path.basename(p) for g_ in ("ekokuma*.js", "gorsel_madde*.js", "savas_kunye*.js") for p in glob.glob(os.path.join(KOK, "data", g_))]
    ad = re.compile(r"^data/(olaylar|kronoloji|devletler|kisiler|padisahlar|savaslar|savas_kunye|gorsel_madde|ekokuma)[^/]*\.js$")
    dosyalar = [x for x in kay if ad.match(x)]
    for e in sorted(ekok):
        if e not in dosyalar:
            dosyalar.append(e)
    d = tempfile.mkdtemp(prefix="sdm_")
    js, lst, out = (os.path.join(d, n) for n in ("y.js", "l.txt", "o.json"))
    open(js, "w", encoding="utf-8").write(NODE_JS)
    open(lst, "w", encoding="utf-8").write("\n".join(dosyalar))
    r = subprocess.run(["node", js, KOK, lst, out], capture_output=True, cwd=KOK)
    if r.returncode != 0:
        raise Olculemedi("node: " + r.stderr.decode("utf-8", "replace")[:500])
    j = json.load(open(out, encoding="utf-8"))
    for y in (js, lst, out):
        os.unlink(y)
    os.rmdir(d)
    return j, dosyalar


def sayi(n, m):
    return round(100.0 * n / m, 1) if m else None


def yil_of(t):
    m = re.match(r"^(-?\d{1,5})", str(t or ""))
    return int(m.group(1)) if m else None


# ---------------------------------------------------------------- KAYNAK
def kaynak_olc(S, kayitlar, etiket, anahtar="kaynak", tarihli=False):
    """kayitlar: [(kimlik, kayit)] — kayit[anahtar] siniflanir."""
    r = collections.Counter()
    ornek = collections.defaultdict(list)
    guvensiz_kod = collections.Counter()
    tanimayan_ornek = collections.Counter()

    def ekle(k, kim):
        r[k] += 1
        if len(ornek[k]) < 5:
            ornek[k].append(kim)

    for kim, o in kayitlar:
        r["toplam"] += 1
        if anahtar not in o or o[anahtar] is None:
            ekle("alan_yok", kim)
            ekle("bos_veya_yok", kim)
            continue
        dm = S.damgala(o[anahtar], o.get("t") if tarihli else None)
        d = dm["damga"]
        if d == "bos":
            ekle("bos", kim)
            ekle("bos_veya_yok", kim)
            continue
        ekle("damga_" + d, kim)
        kodlar = {c for p in dm["parcalar"] for c in p[2]}
        if kodlar == {"VIKIPEDI"}:
            ekle("yalniz_vikipedi", kim)
        if "VIKIPEDI" in kodlar:
            r["vikipedi_iceren"] += 1
        if "TDV" in kodlar:
            r["tdv_iceren"] += 1
        if d == "guvensiz":
            for c in kodlar:
                guvensiz_kod[c] += 1
            if not kodlar:
                guvensiz_kod["(adsiz)"] += 1
            ekle("guvensiz_ornek", kim)
        if d == "taninmayan":
            for p in dm["parcalar"]:
                if p[1] is None:
                    tanimayan_ornek[p[0][:60]] += 1
    zayif = r["damga_guvensiz"] + r["damga_taninmayan"]
    return {"etiket": etiket, "toplam": r["toplam"], "alan_yok": r["alan_yok"], "bos": r["bos"],
            "bos_veya_yok": r["bos_veya_yok"],
            "guvenli_A": r["damga_guvenli"], "ikincil_B": r["damga_ikincil"],
            "taninmayan": r["damga_taninmayan"], "guvensiz": r["damga_guvensiz"],
            "bulunamadi": r["damga_bulunamadi"],
            "yalniz_vikipedi": r["yalniz_vikipedi"], "vikipedi_iceren": r["vikipedi_iceren"],
            "tdv_iceren": r["tdv_iceren"],
            "zayif_toplam(guvensiz+taninmayan)": zayif,
            "guvensiz_kodlar": dict(guvensiz_kod.most_common(12)),
            "taninmayan_en_sik_parca": dict(tanimayan_ornek.most_common(8)),
            "ornek": {k: v for k, v in ornek.items()}}


def tarih_hassasiyet(kayitlar):
    r = collections.Counter()
    orn = collections.defaultdict(list)
    for kim, o in kayitlar:
        t = str(o.get("t") or "")
        beyan = any(k.startswith("ic_not") for k in o) or "kesinlik" in o or "aralik" in o or "kaynak_turu" in o
        gun = str(o.get("gun") or "")
        gercek_1ocak = bool(re.search(r"\b1\s+Ocak", gun))
        milat = not t.startswith("-")
        tur = None
        if re.match(r"^-?\d{4,5}-01-01$", t):
            tur = "yil_01-01"
        elif re.match(r"^-?\d{4,5}-\d{2}$", t):
            tur = "ay_YYYY-MM"
        elif re.match(r"^-?\d{4,5}$", t):
            tur = "yil_YYYY"
        r["toplam"] += 1
        if not tur:
            continue
        r[tur] += 1
        if not beyan and not (tur == "yil_01-01" and gercek_1ocak):
            r[tur + "_beyansiz"] += 1
            if milat:
                r[tur + "_beyansiz_milat"] += 1
            if len(orn[tur]) < 5:
                orn[tur].append(kim)
    return {k: v for k, v in r.items()}, dict(orn)


# ---------------------------------------------------------------- ANA
def main():
    try:
        J, dosyalar = yukle()
        T, tablo_h = KG.tablo_oku()
    except Exception as e:                       # noqa: BLE001
        print("OLCULEMEDI:", e)
        return 2
    S = KG.Siniflayici(T)
    D = J["diziler"]
    hatalar = J["hatalar"]

    # ---- evrenler
    DEVLET = D.get("DEVLETLER", [])
    dev_ids = {d["id"] for d in DEVLET}
    dev_by = {d["id"]: d for d in DEVLET}
    KISI = D.get("KISILER", [])
    PAD = D.get("PADISAHLAR", [])
    kisi_ids = {k["id"] for k in KISI} | {p["id"] for p in PAD}
    SAV = D.get("SAVASLAR", [])
    SERI = D.get("SERILER", [])
    ANT = D.get("ANTLASMALAR", [])
    SEFER = D.get("SEFERLER", [])
    KUNYE_SAV = [(n, x) for n, a in D.items() if n.startswith("SAVAS_KUNYE") for x in a]
    EKO = [(n, x) for n, a in D.items() if n.startswith("EKOKUMA") for x in a if isinstance(x, dict)]
    GM = D.get("GORSEL_MADDE", [])
    kron_diziler = {n: a for n, a in D.items() if (n.startswith("OLAYLAR") or n.startswith("KRONOLOJI_"))
                    and a and isinstance(a[0], dict)}

    dosya_madde = []                      # (dizi, i, o)
    for n, a in kron_diziler.items():
        for i, o in enumerate(a):
            if isinstance(o, dict) and "t" in o and "b" in o:
                dosya_madde.append((n, i, o))
    kunye_madde = []
    for d in DEVLET:
        for j, k in enumerate(d.get("kronoloji") or []):
            if isinstance(k, dict):
                kunye_madde.append((d["id"], j, k))

    sonuc = {"uretim": "site_denetim_materyal.py", "kaynak_guven_tablo_ozet": tablo_h,
             "yuklenen_dosya": len(dosyalar), "yukleme_hatalari": hatalar,
             "evren": {"devlet_kunye": len(DEVLET), "dosya_kronoloji": len(dosya_madde),
                       "kunye_kronoloji": len(kunye_madde), "kisi": len(KISI), "padisah": len(PAD),
                       "savas_kunye": len(KUNYE_SAV), "SAVASLAR": len(SAV), "ek_okuma": len(EKO),
                       "gorsel_madde": len(GM)}}

    # ================= A) KAYNAK
    gorsel_tek = []        # (kimlik, gorsel dict, ust id)
    for g in GM:
        if g.get("gorseller"):
            for i, x in enumerate(g["gorseller"]):
                gorsel_tek.append(("%s#%d" % (g["id"], i), x, g["id"]))
        if g.get("url") or g.get("gorsel_kaynak"):
            gorsel_tek.append((g["id"], g, g["id"]))
    A = {}
    A["kronoloji_dosya"] = kaynak_olc(S, [("%s[%d]%s" % (n, i, o.get("kimlik", "")), o) for n, i, o in dosya_madde],
                                      "Kronoloji maddesi (OLAYLAR*/KRONOLOJI_* dosyalari)", tarihli=True)
    A["kronoloji_kunye"] = kaynak_olc(S, [("%s#%d" % (i, j), o) for i, j, o in kunye_madde],
                                      "Kunye kronolojisi (devletler.js kronoloji[])", tarihli=True)
    A["devlet_kunye"] = kaynak_olc(S, [(d["id"], d) for d in DEVLET], "Devlet kunyesi (devletler.js kaynak)")
    A["kisi"] = kaynak_olc(S, [(k["id"], k) for k in KISI], "Kisi karti (kisiler.js)")
    A["padisah"] = kaynak_olc(S, [(k["id"], k) for k in PAD], "Padisah karti (padisahlar.js)")
    A["savas_kunye"] = kaynak_olc(S, [(x.get("id", n), x) for n, x in KUNYE_SAV], "Savas kunyesi (savas_kunye_*.js)")
    A["SAVASLAR_kaynak_alani"] = kaynak_olc(S, [("%s/%s" % (x.get("ad"), x.get("t")), x) for x in SAV],
                                            "SAVASLAR listesi (savaslar.js) — kaynak alani")
    A["SEFERLER_kaynak_alani"] = kaynak_olc(S, [(x.get("id") or x.get("ad"), x) for x in SEFER],
                                            "SEFERLER listesi — kaynak alani")
    A["ek_okuma"] = kaynak_olc(S, [(x.get("id", n), x) for n, x in EKO], "Ek okuma (ekokuma*.js)")
    # gorsel: lisans / kaynak URL
    gz = collections.Counter()
    gorn = collections.defaultdict(list)
    lisans_dag = collections.Counter()
    alan_dag = collections.Counter()
    for kim, x, ust in gorsel_tek:
        gz["toplam_gorsel"] += 1
        for ad, key in (("lisans_eksik", "lisans"), ("kaynak_url_eksik", "gorsel_kaynak"), ("url_eksik", "url"),
                        ("eser_bos", "eser"), ("sanatci_bos", "sanatci"), ("alt_metin_eksik", "gorsel_alt")):
            if not str(x.get(key) or "").strip():
                gz[ad] += 1
                if len(gorn[ad]) < 5:
                    gorn[ad].append(kim)
        lisans_dag[str(x.get("lisans") or "(bos)")] += 1
        gk = str(x.get("gorsel_kaynak") or "")
        if gk:
            alan_dag[urlparse(gk).netloc or "(url degil)"] += 1
            if not gk.startswith("http"):
                gz["kaynak_http_degil"] += 1
    A["gorsel"] = {"etiket": "Gorsel (gorsel_madde.js; albumlerin ic gorselleri ayri sayildi)",
                   "gorsel_madde_kaydi": len(GM), **dict(gz), "lisans_dagilimi": dict(lisans_dag.most_common(15)),
                   "kaynak_alan_adi_dagilimi": dict(alan_dag.most_common(8)), "ornek": dict(gorn)}
    # gorsel_kaynak siniflamasi (commons vb) — damga
    A["gorsel_kaynak_sinif"] = kaynak_olc(S, [(k, {"kaynak": x.get("gorsel_kaynak")}) for k, x, _ in gorsel_tek],
                                          "Gorsel kaynak URL'si siniflamasi (kaynak_guven tablosu)")
    # tarih hassasiyeti
    h_dosya, o_dosya = tarih_hassasiyet([("%s[%d]%s" % (n, i, o.get("kimlik", "")), o) for n, i, o in dosya_madde])
    h_kunye, o_kunye = tarih_hassasiyet([("%s#%d" % (i, j), o) for i, j, o in kunye_madde])
    A["tarih_hassasiyet"] = {"dosya_kronoloji": h_dosya, "kunye_kronoloji": h_kunye,
                             "ornek_dosya": o_dosya, "ornek_kunye": o_kunye,
                             "not": "beyan = herhangi bir ic_not* alani ya da kesinlik/aralik/kaynak_turu; gun metni '1 Ocak' diyorsa -01-01 gercek gun sayildi"}
    sonuc["A_kaynak"] = A

    # ================= B) MATERYAL
    # --- kronoloji devlet atamasi
    kr_devlet = collections.defaultdict(dict)       # devlet -> {anahtar: madde}
    atanamayan = collections.Counter()

    def anah(o, fb):
        return o.get("kimlik") or fb
    for i, j, o in kunye_madde:
        kr_devlet[i][anah(o, "k%s#%d" % (i, j))] = o
    for n, i, o in dosya_madde:
        if n.startswith("OLAYLAR"):
            continue
        hedef = set()
        if o.get("devlet") and o["devlet"] in dev_ids:
            hedef.add(o["devlet"])
        for tdev in (o.get("taraflar") or []):
            if tdev in dev_ids:
                hedef.add(tdev)
        if not re.match(r"^KRONOLOJI_(SINIR|COK)_", n):
            c = n[10:].lower()
            for cand in (c, c.replace("_", "-")):
                if cand in dev_ids:
                    hedef.add(cand)
                    break
        if not hedef:
            atanamayan[n] += 1
        for h in hedef:
            kr_devlet[h][anah(o, "%s[%d]" % (n, i))] = o
    # --- Osmanli
    osm_olay = [(n, i, o) for n, i, o in dosya_madde if n.startswith("OLAYLAR")]
    osm_ic = [x for x in osm_olay if x[2].get("kapsam") == "ic"]
    osm_kapsam = collections.Counter(o.get("kapsam") or "(yok)" for _, _, o in osm_olay)
    yab_tur = lambda k: str(k.get("tur", "")).startswith("yabanci")  # noqa: E731
    osm_kisi = [k for k in KISI if not k.get("devlet") and not yab_tur(k)]
    osm_sav_kunye = [x for n, x in KUNYE_SAV if any((t or {}).get("devlet_id") == "osmanli" for t in x.get("taraflar", []))]
    osm_sav = [x for x in SAV if "osmanli" in (x.get("taraf") or [])]
    osm_gorsel = len(gorsel_tek)
    OSM = {"kronoloji_toplam_OLAYLAR*": len(osm_olay), "kronoloji_kapsam_dagilimi": dict(osm_kapsam),
           "kronoloji_ic(Osmanli_kendi)": len(osm_ic), "padisah_karti": len(PAD),
           "kisi_karti_osmanli(devletsiz,yabanci-olmayan)": len(osm_kisi),
           "kisi_karti_toplam": len(KISI), "savas_kunye_osmanli_tarafli": len(osm_sav_kunye),
           "SAVASLAR_osmanli_tarafli": len(osm_sav), "SAVASLAR_toplam": len(SAV), "SEFERLER": len(SEFER),
           "ANTLASMALAR": len(ANT), "ek_okuma_toplam": len(EKO), "gorsel_toplam": osm_gorsel,
           "yasam_yil_varsayim": OSM_T - OSM_F}
    kisi_kart_osm = len(PAD) + len(osm_kisi)
    OSM["kisi+padisah_karti_osmanli"] = kisi_kart_osm
    osm_yil = OSM_T - OSM_F
    # --- devlet karsilastirmasi
    kisi_dev = collections.Counter(k.get("devlet") for k in KISI if k.get("devlet"))
    sav_kunye_dev = collections.Counter()
    for n, x in KUNYE_SAV:
        for dv in {(t or {}).get("devlet_id") for t in x.get("taraflar", [])}:
            if dv:
                sav_kunye_dev[dv] += 1
    sav_dev = collections.Counter()
    for x in SAV:
        for dv in set(x.get("taraf") or []):
            sav_dev[dv] += 1
    gorsel_dev = collections.Counter()
    kisi_by = {k["id"]: k for k in KISI}
    for g in GM:
        ki = g.get("kisi_id")
        if ki and ki in kisi_by and kisi_by[ki].get("devlet"):
            gorsel_dev[kisi_by[ki]["devlet"]] += 1
    sav_madde = collections.Counter()
    huk_madde = collections.Counter()
    for dv, ms in kr_devlet.items():
        for o in ms.values():
            tur = str(o.get("tur") or "")
            etk = o.get("etiket") or []
            if tur == "savas" or o.get("k") == "savas" or "savas" in etk:
                sav_madde[dv] += 1
            if tur == "hukumdar":
                huk_madde[dv] += 1

    def yasam(d):
        a, b = yil_of(d.get("f")), yil_of(d.get("t"))
        if a is None:
            return None
        if b is None:
            b = 2026
        return max(b - a, 1)

    def satir(dv):
        d = dev_by[dv]
        y = yasam(d)
        n = len(kr_devlet.get(dv, {}))
        s = {"id": dv, "ad": d.get("ad"), "f": d.get("f"), "t": d.get("t"), "yil": y, "kronoloji": n,
             "kisi_karti": kisi_dev.get(dv, 0), "savas_kunye": sav_kunye_dev.get(dv, 0),
             "SAVASLAR_taraf": sav_dev.get(dv, 0), "gorsel(kisi_id_uzerinden)": gorsel_dev.get(dv, 0),
             "kron_savas_maddesi": sav_madde.get(dv, 0), "kron_hukumdar_maddesi": huk_madde.get(dv, 0),
             "kron_osm_yuzde": sayi(n, len(osm_ic)),
             "kron_yilbasina": round(n / y, 3) if y else None,
             "kron_yilbasina_osm_yuzde": sayi(n / y, len(osm_ic) / osm_yil) if y else None,
             "kisi_osm_yuzde": sayi(kisi_dev.get(dv, 0), kisi_kart_osm),
             "kunye_kaynak_damga": S.damgala(d.get("kaynak"))["damga"]}
        return s
    tum = sorted((satir(dv) for dv in dev_ids), key=lambda s: -s["kronoloji"])
    ilk40 = tum[:40]
    OSM["kronoloji_yilbasina"] = round(len(osm_ic) / osm_yil, 3)
    regex_ozel = re.compile(r"(^|-)(bizans|roma|latin|iznik|nikaia|trabzon|epir|mora|atina|moreya|selanik|naksa|kefalonya|ahaya|aheen|rum)(-|$)|bizans|roma-|epir|mora|atina")
    ozel = [satir(dv) for dv in sorted(dev_ids) if regex_ozel.search(dv)]
    ozel.sort(key=lambda s: -s["kronoloji"])
    # hukumdari olup kisi karti olmayan devletler
    huk_kartsiz = sorted(({"id": dv, "ad": dev_by[dv].get("ad"), "hukumdar_maddesi": n, "kisi_karti": kisi_dev.get(dv, 0),
                           "kronoloji": len(kr_devlet.get(dv, {}))}
                          for dv, n in huk_madde.items() if n and not kisi_dev.get(dv, 0) and dv in dev_by),
                         key=lambda s: -s["hukumdar_maddesi"])
    # savasi olup savas karti olmayan devletler (kaba)
    sav_kartsiz = sorted(({"id": dv, "ad": dev_by[dv].get("ad"), "kron_savas_maddesi": n,
                           "savas_kunye": sav_kunye_dev.get(dv, 0), "SAVASLAR_taraf": sav_dev.get(dv, 0)}
                          for dv, n in sav_madde.items() if n and not sav_kunye_dev.get(dv, 0) and not sav_dev.get(dv, 0) and dv in dev_by),
                         key=lambda s: -s["kron_savas_maddesi"])
    # Osmanli: kronolojide savas maddesi olup SAVASLAR/kunye'de +-14 gun eslesmesi olmayan
    def gun_say(t):
        m = re.match(r"^(\d{4})-(\d\d)-(\d\d)", str(t or ""))
        if not m:
            return None
        y, mo, d = int(m.group(1)), int(m.group(2)), int(m.group(3))
        return y * 365.25 + (mo - 1) * 30.4 + d
    sav_gunleri = [gun_say(x.get("t")) for x in SAV if gun_say(x.get("t"))] + \
                  [gun_say(x.get("savas_t")) for n, x in KUNYE_SAV if gun_say(x.get("savas_t"))]
    sav_gunleri.sort()
    import bisect

    def yakin(g, pencere=20):
        i = bisect.bisect_left(sav_gunleri, g - pencere)
        return i < len(sav_gunleri) and sav_gunleri[i] <= g + pencere
    osm_sav_madde = [(n, i, o) for n, i, o in osm_ic if (o.get("tur") == "savas" or o.get("k") == "savas" or "savas" in (o.get("etiket") or []))]
    osm_savsiz = [(n, i, o) for n, i, o in osm_sav_madde if gun_say(o.get("t")) and not yakin(gun_say(o["t"]))]
    OSM["kron_savas_maddesi(ic)"] = len(osm_sav_madde)
    OSM["kron_savas_maddesi_SAVASLAR/kunyede_20gun_eslesmesiz"] = len(osm_savsiz)
    B = {"osmanli": OSM, "osmanli_yasam_varsayimi": "%d-%d (%d yil) — devletler.js'te 'osmanli' kunyesi YOK (kronolojisi OLAYLAR* dosyalarinda)" % (OSM_F, OSM_T, osm_yil),
         "ilk40_devlet": ilk40, "ozel_tablo_roma_bizans_vb": ozel,
         "hukumdar_maddesi_olup_kisi_karti_olmayan": {"devlet_sayisi": len(huk_kartsiz), "ilk25": huk_kartsiz[:25]},
         "savas_maddesi_olup_savas_karti_olmayan_devlet": {"devlet_sayisi": len(sav_kartsiz), "ilk25": sav_kartsiz[:25]},
         "osmanli_savas_maddesi_karti_olmayan_ornek": ["%s[%d] %s %s" % (n, i, o.get("t"), o.get("b")) for n, i, o in osm_savsiz[:10]],
         "kronolojisi_devlete_atanamayan_dizi": dict(atanamayan.most_common(20)),
         "devlet_say": {"kunye": len(DEVLET), "kronolojisi_olan": sum(1 for dv in dev_ids if kr_devlet.get(dv)),
                        "kisi_karti_olan": sum(1 for dv in dev_ids if kisi_dev.get(dv)),
                        "savas_karti_olan": sum(1 for dv in dev_ids if sav_kunye_dev.get(dv) or sav_dev.get(dv))}}
    sonuc["B_materyal"] = B

    # ================= C) KIRIK IC BASVURU
    C = {}
    kirik = collections.defaultdict(list)

    def kontrol(ad, deger, evren, kim):
        if deger in (None, ""):
            return
        if deger not in evren:
            kirik[ad].append("%s -> %r" % (kim, deger))
    for k in KISI:
        kontrol("kisiler.devlet->devletler.id", k.get("devlet"), dev_ids | {"osmanli"}, k["id"])
    for x in SAV:
        for t in x.get("taraf") or []:
            kontrol("SAVASLAR.taraf->devletler.id", t, dev_ids | {"osmanli"}, "%s/%s" % (x.get("ad"), x.get("t")))
        kontrol("SAVASLAR.galip->devletler.id", x.get("galip"), dev_ids | {"osmanli", "berabere", "belirsiz"}, "%s/%s" % (x.get("ad"), x.get("t")))
        kontrol("SAVASLAR.seri->SERILER.id", x.get("seri"), {s["id"] for s in SERI}, "%s/%s" % (x.get("ad"), x.get("t")))
    for x in ANT:
        for t in x.get("taraf") or []:
            kontrol("ANTLASMALAR.taraf->devletler.id", t, dev_ids | {"osmanli"}, x.get("ad"))
    for x in SEFER:
        kontrol("SEFERLER.devlet->devletler.id", x.get("devlet"), dev_ids | {"osmanli"}, x.get("id") or x.get("ad"))
        for t in (x.get("taraf") or []) if isinstance(x.get("taraf"), list) else []:
            kontrol("SEFERLER.taraf->devletler.id", t, dev_ids | {"osmanli"}, x.get("id") or x.get("ad"))
    eko_ids = {x.get("id") for n, x in EKO if x.get("id")}
    for n, x in KUNYE_SAV:
        for t in x.get("taraflar", []):
            kontrol("savas_kunye.taraflar.devlet_id->devletler.id", (t or {}).get("devlet_id"), dev_ids | {"osmanli"}, x.get("id"))
        b = x.get("bag_ekokuma")
        for bb in (b if isinstance(b, list) else [b]):
            kontrol("savas_kunye.bag_ekokuma->ekokuma.id", bb, eko_ids | {x2.get("id") for x2 in KUNYE_SAV and [y for _, y in KUNYE_SAV]}
                    | {d_.get("id") for a in D.values() for d_ in a if isinstance(d_, dict) and d_.get("id")}, x.get("id"))
    for g in GM:
        kontrol("gorsel_madde.kisi_id->kisiler|padisahlar.id", g.get("kisi_id"), kisi_ids, g["id"])
    # olay referanslari: "YYYY-MM-DD|etiket" — tarihte kronoloji maddesi var mi
    tum_t = {str(o.get("t")) for _, _, o in dosya_madde} | {str(o.get("t")) for _, _, o in kunye_madde}
    olay_ref = collections.Counter()
    for kaynak_ad, kayitlar in (("ekokuma", [(x.get("id"), x) for n, x in EKO]),
                                ("gorsel_madde", [(g["id"], g) for g in GM])):
        for kim, x in kayitlar:
            for ol in x.get("olay") or []:
                if isinstance(ol, str):
                    tt = ol.split("|")[0]
                elif isinstance(ol, dict):
                    tt = str(ol.get("t") or "")
                else:
                    continue
                olay_ref[kaynak_ad + ":toplam"] += 1
                if tt not in tum_t:
                    olay_ref[kaynak_ad + ":tarihte_kronoloji_maddesi_yok"] += 1
                    if len(kirik[kaynak_ad + ".olay->kronoloji.t"]) < 200:
                        kirik[kaynak_ad + ".olay->kronoloji.t"].append("%s -> %r" % (kim, ol[:60] if isinstance(ol, str) else ol))
    for k in KISI:
        pass
    # vefat_id / kimlik tekrarlari
    for ad, ids in (("kisiler.id", [k["id"] for k in KISI]), ("padisahlar.id", [k["id"] for k in PAD]),
                    ("ekokuma.id", [x.get("id") for n, x in EKO]), ("gorsel_madde.id", [g["id"] for g in GM]),
                    ("savas_kunye.id", [x.get("id") for n, x in KUNYE_SAV]), ("devletler.id", [d["id"] for d in DEVLET])):
        c = collections.Counter(ids)
        for i, n in c.items():
            if n > 1:
                kirik["MUKERRER " + ad].append("%s x%d" % (i, n))
    for o_n, _, o in dosya_madde:
        if o.get("vefat_id"):
            kontrol("olaylar.vefat_id->kisiler|padisahlar.id", o["vefat_id"], kisi_ids, "%s %s" % (o.get("kimlik"), o.get("t")))
    # gorsel dosya yolu
    yol_say = collections.Counter()
    yol_ornek = collections.defaultdict(list)
    for kim, x, ust in gorsel_tek:
        u = str(x.get("url") or "")
        if not u:
            continue
        if re.match(r"^https?://", u):
            yol_say["url_uzak(ag_denetlenmedi)"] += 1
        else:
            yol_say["yerel"] += 1
            if os.path.exists(os.path.join(KOK, u.split("?")[0])):
                yol_say["yerel_var"] += 1
            else:
                yol_say["yerel_YOK"] += 1
                if len(yol_ornek["yerel_YOK"]) < 10:
                    yol_ornek["yerel_YOK"].append("%s -> %s" % (kim, u))
    # portre dosyalari <-> padisah
    por = {os.path.splitext(f)[0] for f in os.listdir(os.path.join(KOK, "assets", "portreler"))} if os.path.isdir(os.path.join(KOK, "assets", "portreler")) else set()
    gor_dosya = [f for f in os.listdir(os.path.join(KOK, "assets", "gorseller"))] if os.path.isdir(os.path.join(KOK, "assets", "gorseller")) else []
    kullanilan = {os.path.basename(str(x.get("url") or "")) for _, x, _ in gorsel_tek}
    yetim = [f for f in gor_dosya if f not in kullanilan]
    C["kirik_basvuru"] = {k: {"adet": len(v), "ornek": v[:5]} for k, v in kirik.items()}
    C["olay_basvuru_sayilari"] = dict(olay_ref)
    C["gorsel_yol"] = {**dict(yol_say), "ornek": dict(yol_ornek), "assets_gorseller_dosya": len(gor_dosya),
                       "assets_gorseller_yetim(hicbir_kayit_kullanmiyor)": len(yetim), "yetim_ornek": yetim[:5],
                       "assets_portreler_dosya": len(por)}
    C["padisah_portre"] = {"portresi_diskte_olmayan_padisah": [p["id"] for p in PAD if p["id"] not in por],
                           "padisah_sayisi": len(PAD), "portre_dosyasi": len(por)}
    sonuc["C_kirik_basvuru"] = C

    # ================= BULGULAR
    sonuc["bulgular"] = bulgular(sonuc)

    os.makedirs(CIKTI, exist_ok=True)
    json.dump(sonuc, open(os.path.join(CIKTI, "materyal.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    open(os.path.join(CIKTI, "materyal.md"), "w", encoding="utf-8").write(md_yaz(sonuc))
    print("OK materyal.json / materyal.md yazildi;", len(sonuc["bulgular"]), "bulgu")
    return 0


def bulgular(R):
    A, B, C = R["A_kaynak"], R["B_materyal"], R["C_kirik_basvuru"]
    L = []

    def ekle(ad, olcum, etki, maliyet, ornek):
        L.append({"bulgu": ad, "olcum": olcum, "etki": etki, "maliyet": maliyet, "ornek": ornek})
    for k, ad in (("kronoloji_dosya", "kronoloji maddesi"), ("kronoloji_kunye", "kunye-kronoloji maddesi"),
                  ("devlet_kunye", "devlet kunyesi"), ("kisi", "kisi karti"), ("padisah", "padisah karti"),
                  ("savas_kunye", "savas kunyesi"), ("ek_okuma", "ek okuma")):
        a = A[k]
        if a["bos_veya_yok"]:
            ekle("%s: kaynak alani bos/yok" % ad, "%d / %d (%%%s)" % (a["bos_veya_yok"], a["toplam"], sayi(a["bos_veya_yok"], a["toplam"])),
                 "yuksek" if a["bos_veya_yok"] / max(a["toplam"], 1) > .05 else "orta", "orta" if a["bos_veya_yok"] < 500 else "buyuk",
                 a["ornek"].get("bos_veya_yok", []))
        if a["yalniz_vikipedi"]:
            ekle("%s: yalniz Vikipedi'ye dayanan" % ad, "%d / %d" % (a["yalniz_vikipedi"], a["toplam"]), "yuksek",
                 "orta" if a["yalniz_vikipedi"] < 300 else "buyuk", a["ornek"].get("yalniz_vikipedi", []))
        if a["guvensiz"]:
            ekle("%s: guvensiz/yasak damgali kaynak" % ad, "%d / %d; kodlar: %s" % (a["guvensiz"], a["toplam"], a["guvensiz_kodlar"]),
                 "yuksek", "orta" if a["guvensiz"] < 300 else "buyuk", a["ornek"].get("guvensiz_ornek", []))
        if a["taninmayan"]:
            ekle("%s: taninmayan kaynak (sinifsiz)" % ad, "%d / %d" % (a["taninmayan"], a["toplam"]), "orta", "orta",
                 list(a["taninmayan_en_sik_parca"])[:5])
    th = A["tarih_hassasiyet"]["dosya_kronoloji"]
    ekle("kronoloji: beyansiz YYYY-01-01 (yil hassasiyeti)", "%s / %s" % (th.get("yil_01-01_beyansiz"), th.get("toplam")), "orta", "buyuk",
         A["tarih_hassasiyet"]["ornek_dosya"].get("yil_01-01", []))
    ekle("kronoloji: beyansiz YYYY-MM (ayin 1'i)", "%s" % th.get("ay_YYYY-MM_beyansiz", 0), "orta", "orta",
         A["tarih_hassasiyet"]["ornek_dosya"].get("ay_YYYY-MM", []))
    g = A["gorsel"]
    ekle("gorsel: lisans eksik", "%s / %s" % (g.get("lisans_eksik", 0), g.get("toplam_gorsel")), "yuksek", "kucuk", g["ornek"].get("lisans_eksik", []))
    ekle("gorsel: kaynak URL eksik", "%s / %s" % (g.get("kaynak_url_eksik", 0), g.get("toplam_gorsel")), "yuksek", "kucuk", g["ornek"].get("kaynak_url_eksik", []))
    for ad, v in C["kirik_basvuru"].items():
        ekle("kirik basvuru: " + ad, "%d" % v["adet"], "yuksek" if "MUKERRER" in ad or "kisi_id" in ad else "orta", "kucuk", v["ornek"][:5])
    if C["gorsel_yol"].get("yerel_YOK"):
        ekle("gorsel: yerel dosya yolu diskte yok", str(C["gorsel_yol"]["yerel_YOK"]), "yuksek", "kucuk", C["gorsel_yol"]["ornek"].get("yerel_YOK", []))
    ekle("Osmanli olcutune gore ince devletler (ilk40 icinde kron<=%10)", "%d devlet" % sum(1 for s in B["ilk40_devlet"] if (s["kron_osm_yuzde"] or 0) < 10),
         "yuksek", "buyuk", [s["id"] for s in B["ilk40_devlet"] if (s["kron_osm_yuzde"] or 0) < 10][:5])
    hk = B["hukumdar_maddesi_olup_kisi_karti_olmayan"]
    ekle("hukumdar maddesi olup kisi karti olmayan devlet", "%d devlet" % hk["devlet_sayisi"], "orta", "buyuk", [x["id"] for x in hk["ilk25"][:5]])
    sk = B["savas_maddesi_olup_savas_karti_olmayan_devlet"]
    ekle("savas maddesi olup savas karti/kaydi olmayan devlet", "%d devlet" % sk["devlet_sayisi"], "orta", "buyuk", [x["id"] for x in sk["ilk25"][:5]])
    return L


def md_yaz(R):
    A, B, C = R["A_kaynak"], R["B_materyal"], R["C_kirik_basvuru"]
    o = []
    w = o.append
    w("# SITE-DENETIM-1208 — Kaynak ve Materyal Denetimi\n")
    w("Uretim: `py arac/site_denetim_materyal.py` (salt okur, ag yok). Ham sayilar: `materyal.json`. "
      "Evren: %s\n" % json.dumps(R["evren"], ensure_ascii=False))
    w("Yukleme hatalari: %s\n" % (R["yukleme_hatalari"] or "yok"))
    w("## 1. Bulgular (ozet)\n")
    w("| # | Bulgu | Olcum | Etki | Maliyet | Ornek |\n|---|---|---|---|---|---|")
    for i, b in enumerate(R["bulgular"], 1):
        w("| %d | %s | %s | %s | %s | %s |" % (i, b["bulgu"], str(b["olcum"]).replace("|", "/"), b["etki"], b["maliyet"],
                                               ", ".join(str(x).replace("|", "/")[:60] for x in b["ornek"][:5])))
    w("\n## 2. A) KAYNAK bulgulari\n")
    w("| Tur | Toplam | Bos/yok | Yalniz Vikipedi | Guvensiz | Taninmayan | Guvenli(A) | Ikincil(B) | Bulunamadi | TDV iceren |\n|---|---|---|---|---|---|---|---|---|---|")
    for k in ("kronoloji_dosya", "kronoloji_kunye", "devlet_kunye", "kisi", "padisah", "savas_kunye",
              "SAVASLAR_kaynak_alani", "SEFERLER_kaynak_alani", "ek_okuma"):
        a = A[k]
        w("| %s | %d | %d | %d | %d | %d | %d | %d | %d | %d |" % (a["etiket"], a["toplam"], a["bos_veya_yok"], a["yalniz_vikipedi"],
                                                          a["guvensiz"], a["taninmayan"], a["guvenli_A"], a["ikincil_B"], a["bulunamadi"], a["tdv_iceren"]))
    w("\nGuvensiz damgali kaynak kodlari (tur basina):\n")
    for k in ("kronoloji_dosya", "kronoloji_kunye", "devlet_kunye", "kisi", "padisah", "savas_kunye", "ek_okuma"):
        w("- %s: %s" % (k, A[k]["guvensiz_kodlar"]))
    w("\nEn sik taninmayan kaynak parcalari (kronoloji_dosya): %s\n" % A["kronoloji_dosya"]["taninmayan_en_sik_parca"])
    w("### Tarih hassasiyeti\n")
    w("```json\n%s\n```" % json.dumps({"dosya": A["tarih_hassasiyet"]["dosya_kronoloji"], "kunye": A["tarih_hassasiyet"]["kunye_kronoloji"]}, ensure_ascii=False, indent=1))
    w(A["tarih_hassasiyet"]["not"])
    w("\n### Gorseller\n")
    w("```json\n%s\n```" % json.dumps(A["gorsel"], ensure_ascii=False, indent=1))
    w("Gorsel kaynak URL'si siniflamasi: guvenli %d · ikincil %d · guvensiz %d · taninmayan %d · bos %d (toplam %d)\n" % (
        A["gorsel_kaynak_sinif"]["guvenli_A"], A["gorsel_kaynak_sinif"]["ikincil_B"], A["gorsel_kaynak_sinif"]["guvensiz"],
        A["gorsel_kaynak_sinif"]["taninmayan"], A["gorsel_kaynak_sinif"]["bos_veya_yok"], A["gorsel_kaynak_sinif"]["toplam"]))
    w("## 3. B) MATERYAL — Osmanli olcutu\n")
    w("Osmanli yasam suresi varsayimi: %s\n" % B["osmanli_yasam_varsayimi"])
    w("```json\n%s\n```" % json.dumps(B["osmanli"], ensure_ascii=False, indent=1))
    cols = ["id", "ad", "yil", "kronoloji", "kron_osm_yuzde", "kron_yilbasina", "kron_yilbasina_osm_yuzde", "kisi_karti", "kisi_osm_yuzde",
            "savas_kunye", "SAVASLAR_taraf", "gorsel(kisi_id_uzerinden)", "kron_savas_maddesi", "kron_hukumdar_maddesi", "kunye_kaynak_damga"]

    def tablo(satirlar):
        w("| " + " | ".join(cols) + " |\n|" + "---|" * len(cols))
        for s in satirlar:
            w("| " + " | ".join(str(s.get(c)) if c != "ad" else str(s.get(c))[:34] for c in cols) + " |")
    w("\n### Kronoloji sayisina gore ilk 40 devlet (Osmanli = %d 'ic' madde; yilbasina %s)\n" % (B["osmanli"]["kronoloji_ic(Osmanli_kendi)"], B["osmanli"]["kronoloji_yilbasina"]))
    tablo(B["ilk40_devlet"])
    w("\n### Roma / Bati Roma / Bizans / Latin / Iznik / Trabzon / Epir / Mora / Atina ailesi (envanter)\n")
    tablo(B["ozel_tablo_roma_bizans_vb"])
    w("\n### Hukumdar maddesi olup kisi karti olmayan devletler (ilk 25 / %d)\n" % B["hukumdar_maddesi_olup_kisi_karti_olmayan"]["devlet_sayisi"])
    for x in B["hukumdar_maddesi_olup_kisi_karti_olmayan"]["ilk25"]:
        w("- %s (%s): %d hukumdar maddesi, %d kronoloji" % (x["id"], x["ad"], x["hukumdar_maddesi"], x["kronoloji"]))
    w("\n### Savas maddesi olup savas karti/kaydi olmayan devletler (kaba; ilk 25 / %d)\n" % B["savas_maddesi_olup_savas_karti_olmayan_devlet"]["devlet_sayisi"])
    for x in B["savas_maddesi_olup_savas_karti_olmayan_devlet"]["ilk25"]:
        w("- %s (%s): %d savas maddesi" % (x["id"], x["ad"], x["kron_savas_maddesi"]))
    w("\nOsmanli 'ic' savas maddeleri SAVASLAR/savas_kunye'de +-20 gunde eslesmeyen ornekler:")
    for x in B["osmanli_savas_maddesi_karti_olmayan_ornek"]:
        w("- " + x)
    w("\nDevlete atanamayan KRONOLOJI_* dizileri (maddeler): %s\n" % B["kronolojisi_devlete_atanamayan_dizi"])
    w("Devlet sayilari: %s\n" % B["devlet_say"])
    w("## 4. C) Kirik ic basvuru\n")
    for k, v in C["kirik_basvuru"].items():
        w("- **%s**: %d — ornek: %s" % (k, v["adet"], v["ornek"][:5]))
    if not C["kirik_basvuru"]:
        w("- (yok)")
    w("\nOlay basvurulari: %s\n" % C["olay_basvuru_sayilari"])
    w("Gorsel yolu: ```%s```\n" % json.dumps(C["gorsel_yol"], ensure_ascii=False))
    w("Padisah portresi: %s\n" % json.dumps(C["padisah_portre"], ensure_ascii=False))
    w("## 5. Olculemeyen / emin olmadigim\n")
    for m in NOTLAR:
        w("- " + m)
    return "\n".join(o) + "\n"


NOTLAR = [
    "ALAN ADI TAHMINLERI: devlet-kronoloji eslemesi icin KRONOLOJI_<ID> dizi adi -> kunye id kurali (app.js derinKronolojiBindir ile ayni), madde `devlet`/`taraflar` alanlari ve kunye kronoloji[] kullanildi; KRONOLOJI_SINIR_/COK_ dizilerinin maddeleri yalniz `devlet`/`taraflar` alani varsa atandi (yoksa 'atanamayan' listesinde). Devlet basina kronoloji sayilari bu yuzden ALT SINIRDIR.",
    "Osmanli devleti devletler.js'te kunye olarak YOK; Osmanli = OLAYLAR* dizilerinden kapsam:'ic' maddeleri (dis maddeler dahil degil). Yasam suresi 1281-1923 varsayildi (kunyede f/t olmadigi icin); yil basina normalizasyon bu varsayima bagli.",
    "Osmanli kisi karti = padisahlar.js + kisiler.js'te `devlet` alani olmayan ve tur'u 'yabanci-*' olmayan kayitlar (tahmin; kisiler.js'te acik Osmanli alani yok).",
    "Ek okuma ve gorsel kayitlarinda devlet alani yok: ek okuma devlet basina ATANAMADI (yalniz Osmanli toplami verildi); gorsel yalniz kisi_id uzerinden devlete baglandi (5 kayit ancak).",
    "Savas karti eslemesi kaba: SAVASLAR'da id yok; Osmanli savas maddesi ile +-20 gun tarih yakinligina bakildi (ad eslemesi yok); `tur==savas` / k==savas / etiket savas maddeleri savas sayildi.",
    "Kaynak damgasi arac/kaynak_guven.py tablosuna (data/kaynak_guven.js) dayanir; tablo kapsamayan kaynaklar 'taninmayan' cikar, yani guvensiz sayisi ALT sinirdir. 'Yalniz Vikipedi' = tum parcalar VIKIPEDI koduna uyan kayit.",
    "Beyan (ic_not) tespiti: herhangi bir ic_not* anahtari ya da kesinlik/aralik/kaynak_turu; beyan icerigi okunmadi. gun metni '1 Ocak' yazan -01-01 maddeler gercek gun sayildi.",
    "Gorsel uzak URL'ler (http) agsiz denetimde dogrulanmadi; yalniz yerel yollar diskte sinandi. Gorsel lisans degerlerinin gecerliligi (ornek PD-old dogru mu) olculmedi.",
    "Uzun metin alanlari (d, metin, not) node yuklemede kesildi/atlandi; metin icinden savas/kisi adi taramasi YAPILMADI.",
    "ekokuma olay referanslari yalniz TARIH var mi diye sinandi (etiket/ad eslemesi yok); bag_ekokuma kontrolu tum kayitlarin id kumesine karsi yapildi.",
]

if __name__ == "__main__":
    sys.exit(main())
