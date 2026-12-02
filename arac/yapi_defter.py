# -*- coding: utf-8 -*-
"""yapi_defter.py — YAPI KAYIT DEFTERİ (kalıcı, YALNIZ denetim/YAPI-TARAMA/DEFTER.json'a yazar).

Yapı = atlasın bir devlet gövdesindeki / çevresindeki coğrafî tuhaflık: eksklav, enklav, boşluk,
koridor, yarımada, sahipsiz toprak… Her yapıya ✦KOD✦ verilir:

    <TÜR>-<DEVLET>-<YYYYMMDD>-<BÖLGE>      örn. ESKD-qing-hanedani-17590101-N41E090

  TÜR (kısa kod)            anlamı
  ESKD  EKSKLAV-DENİZ       ana gövdeden denizle ayrılmış uzak parça (koloni/ada)
  ESKK  EKSKLAV-KARA        ana gövdeden karada kopuk parça
  EYK   EKSKLAV-YARATAN-KORİDOR  parçayı ana gövdeden ayıran araya giren BAŞKA devlet yerleşimi
  ENK   ENKLAV              devletin içinde başka devletin adacık toprağı
  BOS   BOŞLUK              devlet içinde ya da iki parça arasında SAHİPSİZ kara
  KYR   KORİDOR/YARIMADA    üç yanı çevrili girinti/çıkıntı (derinlik > ağız genişliği)
  DGB   DENİZ-GÖVDE BOŞLUĞU gövde ile deniz arasında sahipsiz kara şeridi
  IDS   İKİ-DEVLET-ARASI SAHİPSİZ  iki (ya da çok) devlet gövdesi arasında kalmış sahipsiz kara
  COL   ÇÖL/ANLAMSIZ UZANMA hiçbir devlete komşu olmayan geniş sahipsiz kara
  HTP   HAKSIZ-TOPRAK ŞÜPHESİ  bir devlete atfedilen alan komşu gövdeye/deniz payına göre aşırı
  GOL   DELİK-GÖL           iç delik göl/iç deniz (doğal; yalnız kayıt, işlem yok)

DURUM (hash/kod ile bir daha araştırılmaz — `atla_mi`):
  yeni · kaynak-bekliyor · dogrulandi (gerçek/kısmen ve işlenecek bir şey yok)
  atlas-hatasi (güçlü kaynakla doğrulandı: düzeltme gerekir) · duzeltme-hazir · uygulandi · reddedildi
  Kapalı durumlar (ATLA): dogrulandi · atlas-hatasi · duzeltme-hazir · uygulandi · reddedildi · dogal

`imza` = sha1(tür|devlet|bölge|f|t)[:12]: aynı yapı yeniden bulunursa kod ve imza aynıdır;
ölçüm değişirse (`km2`, `merkez`) kayıt güncellenir ama DURUM/DOĞRULAMA korunur.
"""
import hashlib
import json
import os

YOL = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "denetim", "YAPI-TARAMA", "DEFTER.json")
KAPALI = {"dogrulandi", "atlas-hatasi", "duzeltme-hazir", "uygulandi", "reddedildi", "dogal"}

TUR_AD = {
    "ESKD": "EKSKLAV-DENIZ", "ESKK": "EKSKLAV-KARA", "EYK": "EKSKLAV-YARATAN-KORIDOR", "ENK": "ENKLAV",
    "BOS": "BOSLUK", "KYR": "KORIDOR-YARIMADA", "DGB": "DENIZ-GOVDE-BOSLUGU",
    "IDS": "IKI-DEVLET-ARASI-SAHIPSIZ", "COL": "COL-ANLAMSIZ-UZANMA", "HTP": "HAKSIZ-TOPRAK-SUPHESI",
    "GOL": "DELIK-GOL",
}


def tarih_kod(f):
    """'1759-01-01' / '-0044-03-15' → '17590101' / 'M00440315'."""
    f = str(f)
    ek = "M" if f.startswith("-") else ""
    p = f.lstrip("-").split("-")
    y = p[0].zfill(4)
    a = p[1] if len(p) > 1 else "01"
    g = p[2] if len(p) > 2 else "01"
    return ek + y + a + g


def bolge_kod(lon, lat, adim=1.0):
    """1° hücre: N41E090 (hücrenin güneybatı köşesi)."""
    import math
    la = int(math.floor(lat / adim) * adim)
    lo = int(math.floor(lon / adim) * adim)
    return "%s%02d%s%03d" % ("N" if la >= 0 else "S", abs(la), "E" if lo >= 0 else "W", abs(lo))


def kod(tur, devlet, f, lon, lat):
    return "%s-%s-%s-%s" % (tur, str(devlet).replace(" ", "_"), tarih_kod(f), bolge_kod(lon, lat))


def imza(tur, devlet, bolge, f, t):
    return hashlib.sha1(("%s|%s|%s|%s|%s" % (tur, devlet, bolge, f, t)).encode("utf-8")).hexdigest()[:12]


class Defter:
    def __init__(self, yol=None):
        self.yol = os.path.normpath(yol or YOL)
        self.k = {}
        if os.path.exists(self.yol):
            self.k = json.load(open(self.yol, encoding="utf-8"))

    def atla_mi(self, kd):
        e = self.k.get(kd)
        return bool(e and e.get("durum") in KAPALI)

    def ekle(self, tur, devlet, f, t, lon, lat, km2, **alan):
        """Yeni kayıt ekler ya da varolanın ÖLÇÜMÜNÜ günceller; durum/doğrulamaya dokunmaz."""
        kd = kod(tur, devlet, f, lon, lat)
        b = bolge_kod(lon, lat)
        e = self.k.get(kd)
        if e is None:
            e = {"kod": kd, "tur": tur, "tur_ad": TUR_AD.get(tur, tur), "devlet": devlet, "bolge": b,
                 "f": f, "t": t, "durum": "yeni", "imza": imza(tur, devlet, b, f, t)}
            self.k[kd] = e
        e.update({"t": t, "km2": km2, "merkez": [round(lon, 3), round(lat, 3)]})
        e.update(alan)
        e["imza"] = imza(tur, devlet, b, e["f"], t)
        return e

    def kapat(self, kd, durum, **dogrulama):
        e = self.k[kd]
        e["durum"] = durum
        e.setdefault("dogrulama", {}).update(dogrulama)
        return e

    def yaz(self):
        os.makedirs(os.path.dirname(self.yol), exist_ok=True)
        gecici = self.yol + ".gecici"
        json.dump(self.k, open(gecici, "w", encoding="utf-8"), ensure_ascii=False, indent=0, sort_keys=True)
        os.replace(gecici, self.yol)

    def sayim(self):
        s = {}
        for e in self.k.values():
            a = s.setdefault(e["tur"], {})
            a[e["durum"]] = a.get(e["durum"], 0) + 1
        return s
