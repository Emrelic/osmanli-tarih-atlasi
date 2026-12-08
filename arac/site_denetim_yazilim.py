# -*- coding: utf-8 -*-
"""SİTE DENETİMİ — YAZILIM (salt okur, ağ yok). LAB, 8 Aralık 2026.

index.html'in yüklediği her yerel dosyayı ölçer: ham + gzip bayt, eksik dosya,
`?v=` damgası eksik olan, index.html'e bağlı olmayan (yetim) js/css, `node --check`
sözdizimi, dış kütüphane sürümleri, 1 MiB üstü dosyalar, console.log / debugger sayısı.
Çıktı: denetim/SITE-DENETIM-1208/yazilim.json + stdout özeti.

Kullanım: py arac/site_denetim_yazilim.py [--json <yol>]
"""
import gzip, json, os, re, subprocess, sys

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MIB = 1024 * 1024


def oku(yol):
    with open(os.path.join(KOK, yol), "rb") as f:
        return f.read()


def gz(b):
    return len(gzip.compress(b, 6))


def main():
    cikti = os.path.join(KOK, "denetim", "SITE-DENETIM-1208", "yazilim.json")
    if "--json" in sys.argv:
        cikti = sys.argv[sys.argv.index("--json") + 1]
    html = oku("index.html").decode("utf-8")
    # yorum içindeki etiketler yüklenmez
    html_aktif = re.sub(r"<!--.*?-->", "", html, flags=re.S)
    refs = re.findall(r'<(?:script[^>]*\bsrc|link[^>]*\bhref)="([^"]+)"', html_aktif)
    yerel, dis, eksik, damgasiz = [], [], [], []
    for r in refs:
        if r.startswith(("http:", "https:", "//")):
            dis.append(r)
            continue
        yol = r.split("?")[0]
        if not os.path.isfile(os.path.join(KOK, yol)):
            eksik.append(r)
            continue
        if yol.endswith((".js", ".css")) and "?v=" not in r:
            damgasiz.append(r)
        b = oku(yol)
        yerel.append({"yol": yol, "ham": len(b), "gzip": gz(b)})
    yerel.sort(key=lambda x: -x["gzip"])
    satir_ici = len(re.findall(r"<script(?![^>]*\bsrc)[^>]*>", html_aktif))

    # yetim: js/ ve css/ altındaki, index.html'de geçmeyen dosyalar (dinamik yüklenenler
    # başka js içinde adıyla geçiyorsa yetim sayılmaz)
    aranan = {f"{d}/{ad}": ad for d, uz in (("js", ".js"), ("css", ".css"))
              for ad in os.listdir(os.path.join(KOK, d)) if ad.endswith(uz)}
    bulunan = set()
    kaynaklar = [os.path.join(KOK, "js", ad) for ad in os.listdir(os.path.join(KOK, "js")) if ad.endswith(".js")]
    # öteki sayfalar (devlet/, tarih/ … statik .html) ve sw.js de başvuru taşır; dosya dosya
    # tara (binlerce sayfa: birleştirmek ikinci dereceden yavaştı)
    for kok, dizinler, adlar in os.walk(KOK):
        dizinler[:] = [d for d in dizinler if d not in (".git", "node_modules", "denetim", "arsiv", ".claude", "data", "veri-kaynak")]
        kaynaklar += [os.path.join(kok, ad) for ad in adlar if ad.endswith(".html") or ad == "sw.js"]
    for y in kaynaklar:
        kalan = [k for k in aranan if k not in bulunan]
        if not kalan:
            break
        with open(y, "rb") as f:
            t = f.read().decode("utf-8", "replace")
        bulunan.update(k for k in kalan if aranan[k] in t and not y.endswith(aranan[k]))
    yetim = sorted(set(aranan) - bulunan)
    sayfa_sayisi = sum(1 for y in kaynaklar if y.endswith(".html"))

    # sözdizimi
    sozdizimi = []
    for ad in sorted(os.listdir(os.path.join(KOK, "js"))):
        if ad.endswith(".js"):
            p = subprocess.run(["node", "--check", os.path.join(KOK, "js", ad)],
                               capture_output=True, text=True, encoding="utf-8")
            if p.returncode:
                sozdizimi.append({"dosya": f"js/{ad}", "hata": (p.stderr or "").strip().splitlines()[-1:]})

    # kod sağlığı
    kod = {}
    for ad in sorted(os.listdir(os.path.join(KOK, "js"))):
        if ad.endswith(".js"):
            t = oku(f"js/{ad}").decode("utf-8", "replace")
            kod[f"js/{ad}"] = {
                "satir": t.count("\n") + 1,
                "console_log": len(re.findall(r"console\.log\(", t)),
                "debugger": len(re.findall(r"\bdebugger\b", t)),
                "innerHTML": len(re.findall(r"\.innerHTML\s*[+]?=", t)),
                "eval": len(re.findall(r"\b(?:eval|new Function)\(", t)),
            }
    surumler = sorted(set(re.findall(r"(maplibre-gl@[\d.]+|[\w.-]+@[\d.]+)", " ".join(dis))))

    # ilk yüklemede yüklenen data (paket_*) ve büyük dosyalar
    data_ilk = [y for y in yerel if y["yol"].startswith("data/")]
    buyuk = []
    for d in ("data", "js", "css", "assets"):
        p = os.path.join(KOK, d)
        if not os.path.isdir(p):
            continue
        for kok, _, adlar in os.walk(p):
            for ad in adlar:
                y = os.path.join(kok, ad)
                s = os.path.getsize(y)
                if s > MIB:
                    buyuk.append({"yol": os.path.relpath(y, KOK).replace("\\", "/"), "MiB": round(s / MIB, 1)})
    buyuk.sort(key=lambda x: -x["MiB"])

    sonuc = {
        "yerel_dosya": len(yerel),
        "dis_kaynak": dis,
        "dis_surumler": surumler,
        "satir_ici_script": satir_ici,
        "toplam_ham_MiB": round(sum(y["ham"] for y in yerel) / MIB, 2),
        "toplam_gzip_MiB": round(sum(y["gzip"] for y in yerel) / MIB, 2),
        "data_ilk_yukleme_gzip_MiB": round(sum(y["gzip"] for y in data_ilk) / MIB, 2),
        "en_buyuk_15_gzip": yerel[:15],
        "eksik_dosya": eksik,
        "damgasiz": damgasiz,
        "yetim": yetim,
        "statik_html_sayfa": sayfa_sayisi,
        "sozdizimi_hatasi": sozdizimi,
        "kod_toplam": {k: sum(v[k] for v in kod.values()) for k in ("satir", "console_log", "debugger", "innerHTML", "eval")},
        "kod_dosya": kod,
        "buyuk_dosya_1MiB": buyuk[:30],
        "buyuk_dosya_sayisi": len(buyuk),
    }
    os.makedirs(os.path.dirname(cikti), exist_ok=True)
    with open(cikti, "w", encoding="utf-8") as f:
        json.dump(sonuc, f, ensure_ascii=False, indent=1)
    ozet = {k: v for k, v in sonuc.items() if k not in ("kod_dosya", "en_buyuk_15_gzip", "buyuk_dosya_1MiB")}
    print(json.dumps(ozet, ensure_ascii=False, indent=1))
    print("en büyük 8 (gzip KiB):", [(y["yol"], y["gzip"] // 1024) for y in yerel[:8]])
    print("diskte en büyük 8:", buyuk[:8])
    return 1 if (eksik or sozdizimi) else 0


if __name__ == "__main__":
    sys.exit(main())
