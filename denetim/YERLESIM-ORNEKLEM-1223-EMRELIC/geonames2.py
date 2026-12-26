# -*- coding: utf-8 -*-
"""geonames_sorgu.py nin ikinci tur sarmalayicisi (orneklem2.json -> geonames2.json). Kullanim: py -X utf8 geonames2.py <onbellek>"""
import os
B = os.path.dirname(os.path.abspath(__file__))
kod = open(os.path.join(B, "geonames_sorgu.py"), encoding="utf8").read()
kod = kod.replace(chr(34) + "orneklem.json" + chr(34), chr(34) + "orneklem2.json" + chr(34)).replace(chr(34) + "geonames.json" + chr(34), chr(34) + "geonames2.json" + chr(34))
exec(compile(kod, "geonames_sorgu.py", "exec"))
