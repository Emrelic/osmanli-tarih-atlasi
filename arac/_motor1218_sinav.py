# -*- coding: utf-8 -*-
"""MOTOR-TASARIM-1218 birim sınavları — `uret_petek.py` İÇE AKTARILAMAZ (import = üretim),
bu yüzden sınanan işlevler kaynak metinden `ast` ile çekilip küçük bir ad alanında koşturulur.
Ağır geometri yok; bellek < 1 GB. Kullanım: py arac/_motor1218_sinav.py [m12|sk|dolgu|hepsi]
Çıkış: 0 hepsi geçti · 1 kalan var."""
import ast, os, sys, json, time

KOK = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, KOK)
_KAYNAK = {}


def cek(dosya, adlar, ns):
    """dosyadaki üst düzey `def`/atama düğümlerini ada göre ns'e yükler."""
    if dosya not in _KAYNAK:
        _KAYNAK[dosya] = ast.parse(open(os.path.join(KOK, dosya), encoding="utf-8").read())
    agac = _KAYNAK[dosya]
    bulunan = set()
    for d in agac.body:
        ad = d.name if isinstance(d, (ast.FunctionDef, ast.ClassDef)) else (
            d.targets[0].id if isinstance(d, ast.Assign) and isinstance(d.targets[0], ast.Name) else None)
        if ad in adlar:
            exec(compile(ast.Module([d], []), dosya, "exec"), ns)
            bulunan.add(ad)
    eksik = set(adlar) - bulunan
    assert not eksik, f"{dosya}: bulunamadı {eksik}"
    return ns


HATA = []
GUNLER = ("-0508-01-01", "0001-01-01", "1078-01-01", "1281-01-01", "1923-07-24", "2000-01-01")


def bekle(kosul, ad):
    print(("  ✅ " if kosul else "  ❌ ") + ad)
    if not kosul:
        HATA.append(ad)


# ───────────────────────── M1/M2 devir ─────────────────────────
def sinav_m12():
    print("M1/M2 — devir kümesi farkı (geometri yok: `_kusatilmis` ve merkez kuralı dışarıda)")
    import girdi
    import gun as _GUNMOD
    YER = girdi.yukle(sessiz=True)
    sonuc = {}
    for olu, sah in ((0, 0), (1, 0), (1, 1)):
        ns = {"YERLER": YER, "_GUNMOD": _GUNMOD, "MOTOR_KUR_DEVIR": True,
              "MOTOR_OLU_DEVIR": bool(olu), "MOTOR_SAHIPSIZ_DEVIR": bool(sah),
              "frozenset": frozenset}
        cek("uret_petek.py", {"gn", "_GN_ONB", "_sahipli", "_devir_muaf", "_sahipli_n", "_devir_ek",
                              "_BILINEN_BOS", "_DEVIR_SAYAC", "_SAHIP_ARALIK", "_ORTUK_KUR",
                              "_ortuk_kur", "_mo_sahne_disi"}, ns)
        gn = ns["gn"]
        for g in GUNLER:
            n = gn(g)
            yazili = frozenset(
                i for i, y in enumerate(YER)
                if ((y.get("kur") and gn(y["kur"]) > n)
                    or (((y.get("kur") and gn(y["kur"]) > n) or (y.get("bit") and gn(y["bit"]) <= n))
                        and ns["_sahipli"](y, g))))
            if n < gn("1281-01-01"):        # MÖ sahnesi (MOTOR_MO_SINIR varsayılanı)
                yazili = yazili | frozenset(ns["_mo_sahne_disi"](g))
            sonuc[(olu, sah, g)] = (yazili, ns["_devir_ek"](g, yazili))
    yasak = 0
    for g in GUNLER:
        y0, e0 = sonuc[(0, 0, g)]
        _, e1 = sonuc[(1, 0, g)]
        _, e2 = sonuc[(1, 1, g)]
        bekle(not e0, f"{g}: bayraklar kapalı ⇒ ek küme boş")
        m1, m2 = e1, e2 - e1
        for i in m1 | m2:
            y = YER[i]
            if y.get("kasitli_bosluk") or y.get("bos") in ("kabile", "devletsiz", "insansiz", "col"):
                yasak += 1
        ornek1 = ", ".join(sorted(YER[i]["ad"] for i in m1)[:5])
        ornek2 = ", ".join(sorted(YER[i]["ad"] for i in m2)[:5])
        bos2 = {}
        for i in m2:
            bos2[YER[i].get("bos") or "-"] = bos2.get(YER[i].get("bos") or "-", 0) + 1
        print(f"     {g}: M1 +{len(m1)} [{ornek1}] · M2 +{len(m2)} {bos2} [{ornek2}]")
        if g == "1923-07-24":
            _B265 = ("Tirmiz", "Bactria", "Bagram", "Soğd", "Tohâristân", "Yahudiyye")
            hit = sorted(YER[i]["ad"] for i in m1 if any(b in YER[i]["ad"] for b in _B265))
            print(f"     #265 adlarından M1'e girenler (BOŞLUK beyanı veride olduğu için 0 beklenir): {hit}")
    bekle(yasak == 0, "eklenenler arasında kasitli_bosluk/kabile/devletsiz/insansiz/col yok")


if __name__ == "__main__":
    hangi = sys.argv[1] if len(sys.argv) > 1 else "hepsi"
    t0 = time.time()
    if hangi in ("m12", "hepsi"):
        sinav_m12()
    print(f"süre {time.time() - t0:.1f} sn · kalan {len(HATA)}")
    sys.exit(1 if HATA else 0)
