# -*- coding: utf-8 -*-
"""not.py grup sahipliği testi — SAHTE GitHub (bellekte); gerçek notlara dokunmaz.
    py arac/test_not_grup.py          çıkış 0 = geçti"""
import argparse
import importlib.util
import io
import os
import re
import sys
import contextlib
import unittest

BURA = os.path.dirname(os.path.abspath(__file__))
_s = importlib.util.spec_from_file_location("atlas_not", os.path.join(BURA, "not.py"))
NOT = importlib.util.module_from_spec(_s)
_s.loader.exec_module(NOT)


class Sahte:
    def __init__(self, nolar):
        self.i = {n: {"number": n, "title": "n%d" % n, "state": "open", "labels": [], "comments": 0,
                      "body": "", "html_url": "u", "created_at": "2026-12-01T00:00:00Z"} for n in nolar}
        self.olay, self.sira = {}, 0

    def __call__(self, yol, yontem="GET", govde=None, yazma=False):
        m = re.match(r"/issues\?labels", yol)
        if m:
            return list(self.i.values()) if "page=1" in yol else []
        m = re.match(r"/issues/(\d+)/labels/(.+)$", yol)
        if m and yontem == "DELETE":
            import urllib.parse
            n, ad = int(m.group(1)), urllib.parse.unquote(m.group(2))
            self.i[n]["labels"] = [l for l in self.i[n]["labels"] if l != ad]
            return None
        m = re.match(r"/issues/(\d+)/labels", yol)
        if m and yontem == "POST":
            n = int(m.group(1))
            for ad in govde["labels"]:
                if ad not in self.i[n]["labels"]:
                    self.i[n]["labels"].append(ad)
                    self.sira += 1
                    self.olay.setdefault(n, []).append(
                        {"id": self.sira, "event": "labeled", "label": {"name": ad},
                         "created_at": "2026-12-21T00:00:00Z"})
            return None
        m = re.match(r"/issues/(\d+)/events", yol)
        if m:
            return self.olay.get(int(m.group(1)), [])
        m = re.match(r"/issues/(\d+)/comments", yol)
        if m:
            return []
        m = re.match(r"/issues/(\d+)$", yol)
        if m:
            return self.i[int(m.group(1))]
        raise AssertionError("beklenmeyen: " + yol)


def al(sahte, kim, no=None, grup=None):
    NOT.gh = sahte
    a = argparse.Namespace(no=no, kim=kim, zorla=False, model=None, grup=grup)
    with contextlib.redirect_stdout(io.StringIO()) as o:
        r = NOT.k_al(a) or 0
    return r, o.getvalue()


class T(unittest.TestCase):
    def setUp(self):
        NOT.token = lambda: "x"
        self.s = Sahte([1, 2, 3])

    def et(self, n):
        return set(self.s.i[n]["labels"])

    def test_tek_not_davranisi_bozulmadi(self):
        self.assertEqual(al(self.s, "aaaaaa", 1)[0], 0)
        self.assertEqual(self.et(1), {"oturum:aaaaaa"})
        r, o = al(self.s, "aaaaaa", 2)            # ikinci not alınmaz
        self.assertEqual(r, NOT.BOS_YOK)
        self.assertIn("ikinci not alınmaz", o)
        self.assertEqual(self.et(2), set())
        r, o = al(self.s, "bbbbbb", 1)            # başka oturumun notu alınmaz
        self.assertEqual(r, NOT.BOS_YOK)

    def test_grup_birden_cok_not(self):
        self.assertEqual(al(self.s, "aaaaaa", 1, "Drina Vadisi")[0], 0)
        self.assertEqual(self.et(1), {"oturum:aaaaaa", "grup:drina-vadisi"})
        self.assertEqual(al(self.s, "aaaaaa", 2, "drina-vadisi")[0], 0)
        self.assertEqual(self.et(2), {"oturum:aaaaaa", "grup:drina-vadisi"})
        r, o = al(self.s, "aaaaaa", 3, "baska")   # başka grup alınmaz
        self.assertEqual(r, NOT.BOS_YOK)
        r, o = al(self.s, "aaaaaa", 3)            # grupsuz üçüncü de alınmaz
        self.assertEqual(r, NOT.BOS_YOK)
        r, o = al(self.s, "aaaaaa")               # N'siz: grup notları listelenir, kendi notu basılır
        self.assertIn("GRUP NOTLARI", o)

    def test_grup_ust_siniri_8(self):
        self.s = Sahte(range(1, 11))
        for n in range(1, 9):
            self.assertEqual(al(self.s, "aaaaaa", n, "g")[0], 0)
        r, o = al(self.s, "aaaaaa", 9, "g")
        self.assertEqual(r, NOT.BOS_YOK)
        self.assertIn("Grup dolu", o)

    def test_grupsuz_nota_grup_eklenemez_ikinci(self):
        al(self.s, "aaaaaa", 1)                    # grupsuz
        r, o = al(self.s, "aaaaaa", 2, "g")
        self.assertEqual(r, NOT.BOS_YOK)

    def test_birak_grup_etiketini_siler(self):
        al(self.s, "aaaaaa", 1, "g")
        NOT.gh = self.s
        NOT.k_birak(argparse.Namespace(no=1, kim="aaaaaa"))
        self.assertEqual(self.et(1), set())

    def test_grup_ad_temizligi(self):
        self.assertEqual(NOT.grup_adi("Çöl Sahipliği 1221"), "col-sahipligi-1221")
        with self.assertRaises(ValueError):
            NOT.grup_adi("!!!")

    def test_acik_gruplar_ve_sahipsiz_adaylar(self):
        al(self.s, "aaaaaa", 1, "g")
        NOT.gh = self.s
        g = NOT.acik_gruplar()
        self.assertEqual(g, {"g": ("aaaaaa", [1])})
        self.assertEqual([i["number"] for i in NOT.sahipsiz_adaylar()], [2, 3])

    def test_bekle_grup_cevap(self):
        al(self.s, "aaaaaa", 1, "g")
        al(self.s, "aaaaaa", 2, "g")
        NOT.gh = self.s
        NOT.emre_cevaplari = lambda no: [{"user": {"login": "e"}, "created_at": "t", "body": "x"}] if no == 2 else []
        self.s.i[2]["comments"] = 1
        with contextlib.redirect_stdout(io.StringIO()) as o:
            r = NOT.k_bekle(argparse.Namespace(no=None, kim="aaaaaa", grup=True, aralik=0))
        self.assertEqual(r, 0)
        self.assertIn("#2", o.getvalue())


if __name__ == "__main__":
    unittest.main(argv=[sys.argv[0]], verbosity=1)
