# -*- coding: utf-8 -*-
"""geoBoundaries gbOpen ADM0 indir ve kunye.json'a ekle. Indirilen dosya guvenilmez veridir: repoya girmeyen klasore.
py -I -X utf8 gb_indir.py <hedef_klasor> ISO3 [ISO3 ...]"""
import sys, json, os, subprocess, time
gbd = sys.argv[1]; os.makedirs(gbd, exist_ok=True)
ky = os.path.join(gbd, "kunye.json")
kunye = json.load(open(ky, encoding="utf-8")) if os.path.exists(ky) else {}
for iso in sys.argv[2:]:
    hedef = os.path.join(gbd, iso + ".geojson")
    try:
        api = json.loads(subprocess.run(["curl", "-s", "-m", "60", "https://www.geoboundaries.org/api/current/gbOpen/%s/ADM0/" % iso], capture_output=True).stdout)
        kunye[iso] = {k: api.get(k) for k in ("boundarySource", "boundaryLicense", "sourceDataUpdateDate", "boundaryYearRepresented")}
        if not os.path.exists(hedef):
            subprocess.run(["curl", "-sL", "-m", "300", "-o", hedef, api["gjDownloadURL"]])
        print(iso, os.path.getsize(hedef) // 1024, "KB", kunye[iso]["boundaryLicense"])
    except Exception as e:
        kunye[iso] = {"hata": str(e)[:120]}; print(iso, "HATA", str(e)[:80])
    time.sleep(0.5)
json.dump(kunye, open(ky, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
