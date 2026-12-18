# -*- coding: utf-8 -*-
"""data/d_sinirlar_umit1217.js üretici (HAT-EKSIK, UMIT payı).

hat_kesit1217.py ile aynı yöntem: geometri yalnız veri-kaynak/d_bugunku_sinirlar.geojson'dan,
gün yalnız okunan kaynaktan. Fark: çiftin bütün parçaları yazılır; yüklü bir hatla aynı
taraf çifti + çakışan tarih varsa kayıt atlanır.
Girdi: arac/hat_umit1217_spec.json, arac/hat_umit1217_gunler.json
Koşum: py arac/hat_umit1217.py
"""
import glob
import json
import os
import re
import subprocess

from hat_kesit1217 import KOK, _oku, km, parcalar, kunyeler, yan


def yuklu():
    """Öteki d_sinirlar dosyalarındaki (taraflar, f, t) kayıtları, node ile okunur."""
    js = ("const fs=require('fs'),vm=require('vm');const c={window:{}};vm.createContext(c);"
          "for(const f of fs.readdirSync('data'))if(/^d_sinirlar.*\\.js$/.test(f)&&f!=='d_sinirlar_umit1217.js')"
          "vm.runInContext(fs.readFileSync('data/'+f,'utf8'),c);"
          "console.log(JSON.stringify(Object.values(c.window).filter(Array.isArray).flat()"
          ".map(r=>[r.id,r.taraflar||[],r.f,r.t||null])))")
    return json.loads(subprocess.check_output(["node", "-e", js], cwd=KOK).decode("utf-8"))


def main():
    sinir = _oku("veri-kaynak", "d_bugunku_sinirlar.geojson")["features"]
    spec = _oku("arac", "hat_umit1217_spec.json")
    gunler = {g["gun"]: g for g in _oku("arac", "hat_umit1217_gunler.json")}
    ids, var = kunyeler(), yuklu()
    kayit, atlanan = [], []
    for s in spec:
        parca = [f for f in sinir if f["properties"]["cift"] == s["cift"]]
        if not parca:
            atlanan.append((s["kok"], s["cift"], "", "", "geometri yok"))
        for a, b, f, t in s["donemler"]:
            def atla(neden):
                atlanan.append((s["kok"], "%s~%s" % (a, b), f, t or "null", neden))
            if a not in ids or b not in ids:
                atla("kunye yok")
                continue
            if f not in gunler or (t and t not in gunler):
                atla("uc gunu kaynaksiz")
                continue
            if any(gunler[x].get("okuma") != "tam" or not gunler[x].get("yer") or not gunler[x].get("alinti")
                   for x in (f, t) if x):
                atla("uc gunu tam okuma + yer + alinti degil")
                continue
            if t and not f < t:
                atla("ters ya da sifir uzunluk")
                continue
            cakisan = [r[0] for r in var if a in r[1] and b in r[1]
                       and r[2] < (t or "9999") and (r[3] or "9999") > f]
            if cakisan:
                atla("mukerrer: " + ", ".join(cakisan[:4]))
                continue
            dayanak = [{k: x.get(k, "") for k in ("ad", "url", "yer", "not")} for x in s["kaynak"]]
            tarih = ["%s=%s: %s <%s> %s \"%s\" (%s okuma)" % (ad, v, g["ad"], g["url"], g.get("yer", ""), g.get("alinti", ""), g.get("okuma", "?"))
                     for ad, v, g in (("f", f, gunler[f]), ("t", t, gunler.get(t))) if v]
            for no, ft in enumerate(parca, 1):
                h = []
                for p in parcalar(ft["geometry"]):
                    h += p
                h = [[round(p[0], 4), round(p[1], 4)] for p in h]
                kayit.append({
                    "id": "%s-%s-%s" % (s["kok"], no, f), "taraflar": [a, b], "f": f, "t": t,
                    "kategori": "E", "sinif": "E", "sinif_not": "E: " + s.get("sinif_not", ""),
                    "sol_taraf": a if yan(h, s["ref"]) == "sol" else b,
                    "hat": h, "uzunluk_km": round(sum(km(h[i], h[i + 1]) for i in range(len(h) - 1)), 1),
                    "geometri_kaynagi": "Natural Earth 10m admin-0 (bugünkü sınır, kamu malı) - veri-kaynak/d_bugunku_sinirlar.geojson",
                    "kesinlik_km": None,
                    "kesinlik_not": "ÖLÇÜLMEDİ: bugünkü hat, kaynağın andığı sınırın vekilidir (~1:10M).",
                    "dayanak": dayanak, "tarih_dayanak": " | ".join(tarih),
                })
    assert len({k["id"] for k in kayit}) == len(kayit)
    bas = ["// data/d_sinirlar_umit1217.js - kaynakli sinir hatlari (17.12.2026, UMIT)",
           "// Üretici: arac/hat_umit1217.py - ELLE DÜZENLEME, yeniden üret.",
           "window.D_SINIRLAR_UMIT1217 = ["]
    govde = ",\n".join(json.dumps(k, ensure_ascii=False, separators=(",", ":")) for k in kayit)
    with open(os.path.join(KOK, "data", "d_sinirlar_umit1217.js"), "w", encoding="utf-8", newline="\n") as fh:
        fh.write("\n".join(bas) + "\n" + govde + "\n];\n")
    with open(os.path.join(KOK, "denetim", "HAT-UMIT1217-ATLANAN.tsv"), "w", encoding="utf-8", newline="\n") as fh:
        fh.write("hat\ttaraflar\tf\tt\tneden\n" + "".join("\t".join(x) + "\n" for x in atlanan))
    print(len(kayit), "kayit;", len(atlanan), "atlanan;", len({k["id"].rsplit("-", 4)[0] for k in kayit}), "hat")


if __name__ == "__main__":
    main()
