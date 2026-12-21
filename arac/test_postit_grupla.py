# -*- coding: utf-8 -*-
"""postit_grupla.py testi — kayıtlı sahte issue'larla; ağ yok.   py arac/test_postit_grupla.py"""
import importlib.util
import json
import os
import sys
import unittest

BURA = os.path.dirname(os.path.abspath(__file__))
_s = importlib.util.spec_from_file_location("grupla", os.path.join(BURA, "postit_grupla.py"))
G = importlib.util.module_from_spec(_s)
_s.loader.exec_module(G)


def issue(no, baslik, lon, lat, gun="1500-01-01", sahipler=(), etiket=(), comments=0):
    ring = None if lon is None else [[lon - .1, lat - .1], [lon + .1, lat - .1], [lon + .1, lat + .1], [lon - .1, lat + .1]]
    v = {"gun": gun, "hedef": {"tur": "harita", "sekil": "alan", "geo": ring} if lon is not None else
         {"tur": "madde", "b": "x"},
         "bolge": {"sahipler": [{"id": s} for s in sahipler]}}
    body = "açıklama\n<!-- atlas-not v1 %s -->" % json.dumps(v)
    return {"number": no, "title": baslik, "state": "open", "comments": comments, "body": body,
            "labels": [{"name": e} for e in etiket]}


class T(unittest.TestCase):
    def test_kume_ve_pasla(self):
        l = [issue(1, "Sınır hattı kaymış", 19.0, 44.0, sahipler=["osmanli"], etiket=["oturum:aaaaaa", "grup:drina", "son:emre"]),
             issue(2, "Drina sınırı yanlış", 19.5, 44.2, gun="1510-01-01", sahipler=["osmanli"], etiket=["son:emre"]),
             issue(3, "Sınır Mısır'da", 31.0, 30.0, sahipler=["osmanli"], etiket=["son:emre"]),
             issue(4, "Boşluk var burada", 19.2, 44.1, sahipler=["osmanli"], etiket=["son:emre"])]
        k = G.kumele([G.ozet(i) for i in G.adaylar(l, True)])
        kume = next(g for g in k if g[0]["no"] == 1)
        self.assertEqual([o["no"] for o in kume], [1, 2])          # 3 uzak, 4 sınıfı farklı
        on = G.oneri(kume)
        self.assertEqual(on["tur"], "PASLA")
        self.assertEqual(on["grup"], "drina")
        self.assertEqual(on["notlar"], [2])

    def test_sahipsiz_filtre_ve_yeni_grup(self):
        l = [issue(1, "Sınır kayması A", 20.0, 40.0, etiket=["oturum:aaaaaa", "son:emre"]),
             issue(2, "Sınır kayması B", 20.2, 40.1, etiket=["son:emre"]),
             issue(3, "Sınır kayması C", 20.3, 40.0, etiket=["son:emre"])]
        k = G.kumele([G.ozet(i) for i in G.adaylar(l, False)])   # sahipli #1 girmez
        self.assertEqual([[o["no"] for o in g] for g in k], [[2, 3]])
        self.assertEqual(G.oneri(k[0])["tur"], "YENI-GRUP")

    def test_km_ve_yil_siniri(self):
        a = G.ozet(issue(1, "Sınır a", 10.0, 45.0, gun="1400-01-01", etiket=["son:emre"]))
        b = G.ozet(issue(2, "Sınır b", 10.5, 45.0, gun="1600-01-01", etiket=["son:emre"]))
        self.assertFalse(G.yakin(a, b, 500, 25))                   # yakın ama 200 yıl, ortak sahip yok
        a["sahipler"], b["sahipler"] = ["x"], ["x"]
        self.assertTrue(G.yakin(a, b, 500, 25))                    # ortak sahip yıl farkını aşar
        self.assertAlmostEqual(G.km([0, 0], [1, 0]), 111.2, delta=0.5)

    def test_konumsuz(self):
        l = [issue(1, "Kronoloji maddesi tarih yanlış", None, None, gun="1500-01-01", etiket=["son:emre"]),
             issue(2, "Kronoloji günü senkron", None, None, gun="1510-01-01", etiket=["son:emre"])]
        k = G.kumele([G.ozet(i) for i in G.adaylar(l, False)])
        self.assertEqual(len(k), 1)

    def test_sinif(self):
        self.assertEqual(G.sinif("Haritada delik var"), "bosluk")
        self.assertEqual(G.sinif("Nehir sınırı"), "sinir")
        self.assertEqual(G.sinif("Zürafa"), "diger")


if __name__ == "__main__":
    unittest.main(argv=[sys.argv[0]], verbosity=1)
