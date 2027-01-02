# -*- coding: utf-8 -*-
"""MOTOR-KIYI-NOKTA-0201 birim sınaması: `mp_koord` ile `v_parcalar` aynı parçaları mı veriyor?

Ayrışırlarsa motor saatler sonra "vk uzunluğu v ile uyuşmuyor" ile durur. İşlevler motorun
kaynağından kesilir (motor içe aktarılınca koşar). Çıkış: 0 geçti, 1 kaldı.
Kullanım: py denetim/ARAC-KIYI-NOKTA-SINAV-0201.py
"""
import io
import os
import sys

from shapely import STRtree
from shapely.geometry import MultiPolygon, Point, Polygon, box

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
s = io.open(os.path.join(KOK, "arac", "uret_petek.py"), encoding="utf-8").read()
kesit = s[s.index("def mp_koord("):s.index("# ---------------- Bölge (2. kademe merkez)")]

ADA = Point(-4.301, 35.173)                      # v: taşıyan nokta, adası eşiğin altında
TOZ = Point(-5.0001, 35.5001)                    # noktası var ama 3 ondalıkta halkası çöküyor
anakara = box(-4, 34, -3, 35)
ada, noktasiz = ADA.buffer(0.004), Point(-4.6, 35.3).buffer(0.004)
toz = TOZ.buffer(0.0001)
govde = MultiPolygon([anakara, ada, noktasiz, toz])
assert ada.area < 0.0002 and noktasiz.area < 0.0002

kaldi = 0
for bayrak, beklenen in ((False, 1), (True, 2)):
    n = dict(Polygon=Polygon, MultiPolygon=MultiPolygon, KIYI_NOKTA=bayrak, _nokta_agaci=STRtree([ADA, TOZ]))
    exec(compile(kesit, "uret_petek.py[kesit]", "exec"), n)
    k, v = n["mp_koord"](govde), n["v_parcalar"](govde)
    vk = n["v_kid_ata"](v, [("fas", anakara), ("rif", ada.buffer(0.01))])
    tamam = len(k) == len(v) == len(vk) == beklenen and vk == ["fas", "rif"][:beklenen]
    kaldi += not tamam
    print(f"{'GECTI' if tamam else 'KALDI'}  MOTOR_KIYI_NOKTA={int(bayrak)}: mp_koord {len(k)}, "
          f"v_parcalar {len(v)}, vk {vk}, beklenen {beklenen}")
sys.exit(1 if kaldi else 0)
