# -*- coding: utf-8 -*-
"""YEREL DENETİM ÖNBELLEĞİ — `denetle.py --yerel` (Emre, 17 Aralık 2026: "denetleme yalnız ilgili
bölgenin / zamanın verisini belleğe alsın").

Motor ÇIKTISINI ölçen denetimlerin (Değişmez 8a geometri, 8b, 3b) sonucu, **girdilerinin içerik
özetiyle** saklanır. Anahtar = sha256(haritanın kodlanmış dosyaları + ölçen kod ve eşikler +
shapely/numpy sürümü + o hattın/bölgenin kaydı + yakaların kimlik eşlemesi). Girdinin tek baytı
değişirse anahtar tutmaz ve ölçüm YENİDEN yapılır; "git farkından etkilenen neresi" tahmini yoktur.

  · yerleşim / kronoloji değişti → harita hiç yüklenmez (yer adı adımı güncel veriyle koşar)
  · bir D hattı ya da bölge değişti → yalnız onun kutusu ve günleri yüklenir
  · yeni koşu (harita değişti), ölçüm kodu değişti → hepsi yeniden ölçülür

Yer: ortak git dizini `atlas_yerel_denetim.json.gz` (makineye özgü, depoya girmez). Silmek
güvenlidir: sonraki koşu tam ölçer. Yalnız ÖLÇÜLMÜŞ sonuç yazılır; ölçülemeyen (istisna) yazılmaz.
Hüküm (tavan kıyası, çıkış kodu) saklanmaz, her koşuda yeniden verilir.
"""
import gzip
import hashlib
import json
import os
import subprocess
import time

GOVDE_DESEN = ("devlet_parcalar", "devlet_harita_ust", "donem_parcalar", "donemler_ust")
OMUR = 21 * 86400            # bu kadar süredir okunmayan kayıt yazarken atılır


def _ozet(nesne):
    return hashlib.sha256(json.dumps(nesne, ensure_ascii=False, sort_keys=True)
                          .encode("utf-8")).hexdigest()


def _dosya_yolu(kok):
    d = os.environ.get("ATLAS_YEREL_ONBELLEK")
    if d:
        return d
    r = subprocess.run(["git", "rev-parse", "--git-common-dir"], cwd=kok, capture_output=True,
                       text=True, check=True)
    return os.path.join(os.path.abspath(os.path.join(kok, r.stdout.strip())),
                        "atlas_yerel_denetim.json.gz")


class Onbellek:
    def __init__(self, data, kod_izi):
        # Harita kimliği: damga SATIRI değil dosyanın kendisi özetlenir (bozuk parça yakalansın).
        iz, adlar = hashlib.sha256(), []
        for ad in sorted(os.listdir(data)):
            kok_ad = ad[:-3].rstrip("0123456789").rstrip("_")
            if ad.endswith(".js") and kok_ad in GOVDE_DESEN:
                adlar.append(kok_ad)
                iz.update(ad.encode())
                with open(os.path.join(data, ad), "rb") as f:
                    for blok in iter(lambda: f.read(1 << 22), b""):
                        iz.update(blok)
        eksik = set(GOVDE_DESEN) - set(adlar)
        if eksik:
            raise RuntimeError("kodlanmış harita dosyası yok: %s" % ", ".join(sorted(eksik)))
        self.govde = iz.hexdigest()
        self.kok_iz = _ozet([self.govde, kod_izi])
        self.damga = "%s (saklanan ölçüm)" % self.govde[:12]
        self.yol = _dosya_yolu(os.path.dirname(os.path.abspath(data)))
        self.simdi = int(time.time())
        self.kayit, self.yeni = self._oku(), 0

    def _oku(self):
        try:
            with gzip.open(self.yol, "rt", encoding="utf-8") as f:
                k = json.load(f)
            return k if isinstance(k, dict) else {}
        except FileNotFoundError:
            return {}
        except (OSError, EOFError, ValueError) as e:     # bozuk dosya ⇒ boş say, yeniden ölç
            print("--yerel: önbellek okunamadı (%s), yeniden ölçülecek" % e)
            return {}

    def anahtar(self, *girdi):
        return _ozet([self.kok_iz, girdi])

    def var(self, k):
        return k in self.kayit

    def al(self, k):
        self.kayit[k][0] = self.simdi
        return self.kayit[k][1]

    def koy(self, k, deger):
        self.kayit[k] = [self.simdi, deger]
        self.yeni += 1

    def yaz(self):
        if not self.yeni:
            return
        k = {a: v for a, v in self._oku().items() if a not in self.kayit}   # eşzamanlı oturum
        k.update(self.kayit)
        k = {a: v for a, v in k.items() if self.simdi - v[0] < OMUR}
        gecici = "%s.%d" % (self.yol, os.getpid())
        with gzip.open(gecici, "wt", encoding="utf-8", compresslevel=4) as f:
            json.dump(k, f, ensure_ascii=False)
        os.replace(gecici, self.yol)
