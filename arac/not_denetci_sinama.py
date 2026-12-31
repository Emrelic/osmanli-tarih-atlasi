# -*- coding: utf-8 -*-
"""not.py denetci-hukum sınaması — gh taklit edilir, ağa ve GitHub'a dokunulmaz.
    python3 arac/not_denetci_sinama.py
"""
import contextlib
import importlib.util
import io
import os
import sys
import tempfile
import unittest
import urllib.parse

_s = importlib.util.spec_from_file_location("atlas_not", os.path.join(os.path.dirname(os.path.abspath(__file__)), "not.py"))
NOT = importlib.util.module_from_spec(_s)
_s.loader.exec_module(NOT)


class Taklit:
    def __init__(self, etiket, durum_state="open"):
        self.et, self.state, self.yorum, self.yazma = list(etiket), durum_state, [], 0

    def __call__(self, yol, yontem="GET", govde=None, yazma=False):
        if yontem != "GET":
            self.yazma += 1
        if "/comments" in yol:
            if yontem == "POST":
                self.yorum.append(govde["body"])
                return {"html_url": "x"}
            return [{"body": b, "created_at": "2026-12-30T00:00:00Z", "user": {"login": "e"}} for b in self.yorum]
        if "/labels" in yol:
            if yontem == "DELETE":
                ad = urllib.parse.unquote(yol.rsplit("/", 1)[1])
                if ad not in self.et:
                    raise RuntimeError("GitHub 404: yok")
                self.et.remove(ad)
            elif yontem == "PUT":
                self.et = list(govde["labels"])
            else:
                self.et += [x for x in govde["labels"] if x not in self.et]
            return None
        i = {"number": 7, "title": "t", "state": self.state, "body": "", "comments": len(self.yorum),
             "labels": [{"name": x} for x in self.et]}
        return [i] if yol.startswith("/issues?") else i


COZUK = ["harita-notu", "not:cozuldu", "son:claude", "oturum:abc123"]


class Sinama(unittest.TestCase):
    def setUp(self):
        os.environ["CLAUDE_CODE_SESSION_ID"] = "fff999-den"
        os.environ["ATLAS_GH_TOKEN"] = "sahte"

    def kur(self, et, metin="Bulgu.\nKaynak: TDV x", state="open"):
        self.t = Taklit(et, state)
        NOT.gh = self.t
        f = tempfile.NamedTemporaryFile("w", suffix=".md", delete=False, encoding="utf-8")
        f.write(metin)
        f.close()
        self.dosya = f.name
        self.addCleanup(os.unlink, f.name)

    def kos(self, *arg):
        eski, sys.argv = sys.argv, ["not.py"] + list(arg)
        cik = io.StringIO()
        try:
            with contextlib.redirect_stdout(cik), contextlib.redirect_stderr(cik):
                return NOT.main(), cik.getvalue()
        finally:
            sys.argv = eski

    def hukum(self, h, *ek):
        return self.kos("denetci-hukum", "7", "--hukum", h, "--denetci", "DENETCI 30", "--model", "opus",
                        "--dosya", self.dosya, *ek)

    def test_dogru(self):
        self.kur(COZUK + ["denetci:acilamadi"])
        self.assertEqual(self.hukum("dogru")[0], 0)
        self.assertEqual(sorted(self.t.et), sorted(COZUK + ["denetci:dogru"]))
        self.assertTrue(self.t.yorum[0].startswith("🔎 DENETÇİ (DENETCI 30, opus)\nHüküm: DOĞRU\n\n"))
        self.assertEqual(NOT.kimde(self.t("/issues/7")), "bitti")
        self.assertEqual(NOT.yazan(self.t.yorum[0]), "denetci")
        self.assertEqual(NOT.emre_cevaplari(7), [])

    def test_dogru_karar_emre_bitmez(self):
        self.kur(COZUK + ["karar:emre"])
        self.assertEqual(self.hukum("dogru")[0], 0)
        self.assertIn("karar:emre", self.t.et)
        self.assertEqual(NOT.kimde(self.t("/issues/7")), "emre")

    def test_yanlis(self):
        self.kur(COZUK + ["mutabik", "karar:emre", "denetci:dogru"])
        kod, cik = self.hukum("yanlis")
        self.assertEqual(kod, 0, cik)
        self.assertEqual(sorted(self.t.et), sorted(["harita-notu", "not:arastiriliyor", "son:emre", "oturum:abc123",
                                                    "karar:emre", "denetci:yanlis"]))
        self.assertEqual(NOT.kimde(self.t("/issues/7")), "claude")
        self.assertEqual(len(NOT.emre_cevaplari(7)), 1)
        NOT.durum_yaz(7, "cozuldu")          # yeniden çözüm: eski hüküm bayat
        self.assertNotIn("denetci:yanlis", self.t.et)

    def test_yanlis_antigravity(self):
        self.kur(["not:dogru-bulundu", "son:emre", "oturum:agy-umit"])
        self.assertEqual(self.hukum("yanlis")[0], 0)
        self.assertEqual(sorted(self.t.et), sorted(["not:arastiriliyor", "son:claude", "oturum:agy-umit",
                                                    "denetci:yanlis"]))

    def test_acilamadi(self):
        self.kur(COZUK)
        self.assertEqual(self.hukum("acilamadi")[0], 0)
        self.assertEqual(sorted(self.t.et), sorted(COZUK + ["denetci:acilamadi"]))

    def test_redler(self):
        for kur, ek in ((dict(et=COZUK, metin="kaynaksız"), ()),
                        (dict(et=COZUK, metin="Kaynak:   "), ()),
                        (dict(et=COZUK), ("--kim", "abc123")),
                        (dict(et=COZUK, state="closed"), ()),
                        (dict(et=["not:acik"]), ())):
            self.kur(**kur)
            self.assertEqual(self.hukum("dogru", *ek)[0], 1, (kur, ek))
            self.assertEqual(self.t.yazma, 0)
        self.kur(COZUK)
        os.environ["CLAUDE_CODE_SESSION_ID"] = "abc123-sahip"
        self.assertEqual(self.hukum("dogru", "--kim", "baska1")[0], 1)     # --kim ortam kimliğini örtemez
        self.assertEqual(self.t.yazma, 0)

    def test_kuru(self):
        self.kur(COZUK)
        kod, cik = self.hukum("yanlis", "--kuru")
        self.assertEqual((kod, self.t.yazma), (0, 0))
        self.assertIn("cozuldu -> arastiriliyor", cik)
        self.assertEqual(self.t.et, COZUK)

    def test_liste_denetlenmemis(self):
        for ek, gorunur in (([], True), (["mutabik"], False), (["denetci:acilamadi"], False)):
            self.kur(COZUK + ek)
            cik = self.kos("liste", "--denetlenmemis")[1]
            self.assertEqual("#7" in cik, gorunur, (ek, cik))
        self.assertIn("denetçi:acilamadi", self.kos("liste")[1])


if __name__ == "__main__":
    unittest.main()
