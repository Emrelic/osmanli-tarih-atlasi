# -*- coding: utf-8 -*-
"""DENETİM SQLite'ı — metin kaynaktan kurulan, git'e GİRMEYEN veritabanı.

Veritabanı reformu 3. adım (`denetim/VERITABANI-REFORM-KARARI-1225.md`, karar 1).
Kaynak git'te metin kalır; bu dosya `data/`dan (canlı liste `girdi_listesi.py`,
okuyucu `girdi.py`) her seferinde SIFIRDAN kurulur.

    py arac/denetim_sqlite.py                 # kur + iki kuralı raporla
    py arac/denetim_sqlite.py --ayrinti       # her bulguyu listele
    py arac/denetim_sqlite.py --kiyas         # `denetle.degismez4` ile bulgu bulgu kıyasla (node ister)
    py arac/denetim_sqlite.py --db <yol>      # varsayılan: ./denetim.sqlite (.gitignore'da)

🔴 YALNIZ RAPORLAR. Kapıya ve `denetle.py` çıkış koduna bağlı DEĞİL.
Çıkış: 0 ölçüldü (bulgu olsa da) · 1 `--kiyas` FARK buldu · 2 ölçülemedi.

Kurallar
  omur   — sahiplik dönemi devletin künye ömrünü (`devletler.js` f/t) aşıyor.
           `s:` ve `isg:` için sınıflar ve tolerans `denetle.degismez4` ile aynı;
           `d:` (osmanli künyesi) ve `v:` (`kid`) ek olarak taranır, AYRI sayılır.
  isgal  — `isg:` işgalcisi, aynı günlerde o yerin zaten sahibi (kendi kendini işgal).
           `denetle.py`de karşılığı YOK.
"""
import argparse
import os
import sqlite3
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import girdi          # noqa: E402
import gun as _gun    # noqa: E402

for _a in (sys.stdout, sys.stderr):
    if hasattr(_a, "reconfigure"):
        _a.reconfigure(encoding="utf-8", errors="replace")

KOK = girdi.KOK
TOLERANS = 400        # = denetle.HAYALET_TOLERANS_GUN (--kiyas bunu sınar)
OSMANLI = "osmanli"

SEMA = """
CREATE TABLE devlet  (id TEXT PRIMARY KEY, ad TEXT, harita TEXT, f TEXT, t TEXT, fg INTEGER, tg INTEGER);
CREATE TABLE yerlesim(no INTEGER PRIMARY KEY, ad TEXT, dosya TEXT, lat REAL, lon REAL);
CREATE TABLE donem   (no INTEGER PRIMARY KEY, yer INTEGER REFERENCES yerlesim, kat TEXT,
                      kimlik TEXT,           -- veride yazan (s/isg: d · d: osmanli · v: kid)
                      f TEXT, t TEXT, fg INTEGER, tg INTEGER,
                      devlet TEXT,           -- çözülen künye id (id ∪ harita:), çözülemezse NULL
                      kf TEXT, kt TEXT, kfg INTEGER, ktg INTEGER,
                      cozum TEXT);           -- id | harita | birlesim | yok | bosluk
CREATE TABLE tarih_hatasi (yer TEXT, kat TEXT, deger TEXT);
CREATE INDEX donem_yer ON donem(yer, kat);
"""


def _g(x):
    return _gun.gun(x) if x else None


def _coz(kim, pf, pt, K, H):
    """(devlet, kf, kt, cozum) — `denetle.degismez4` kimlik çözümüyle aynı sıra."""
    if not kim:
        return None, None, None, "yok"
    if kim == "__BOSLUK__":
        return None, None, None, "bosluk"
    if kim in K:
        return kim, K[kim][0], K[kim][1], "id"
    aday = H.get(kim) or []
    if not aday:
        return None, None, None, "yok"
    if len(aday) == 1:
        f, t, i = aday[0]
        return i, f, t, "harita"
    kesisen = [(f, t, i) for f, t, i in aday
               if not (pt and f and _g(f) > _g(pt)) and not (pf and t and _g(pf) > _g(t))]
    if len(kesisen) == 1:
        f, t, i = kesisen[0]
        return i, f, t, "harita"
    fler = [a[0] for a in aday if a[0]]
    tler = [a[1] for a in aday if a[1]]
    return (None, min(fler, key=_g) if fler else None,
            max(tler, key=_g) if tler else None, "birlesim")


def kur(yol):
    Y = girdi.yukle(sessiz=True)
    D = girdi.oku_devletler()
    if os.path.exists(yol):
        os.remove(yol)
    db = sqlite3.connect(yol)
    db.executescript(SEMA)
    K, H = {}, {}
    for d in D:
        i = d.get("id")
        if not i:
            continue
        K[i] = (d.get("f"), d.get("t"))
        db.execute("INSERT INTO devlet VALUES (?,?,?,?,?,?,?)",
                   (i, d.get("ad"), d.get("harita"), d.get("f"), d.get("t"),
                    _g(d.get("f")), _g(d.get("t"))))
        h = d.get("harita")
        if h and h != i:
            H.setdefault(h, []).append((d.get("f"), d.get("t"), i))
    for no, y in enumerate(Y):
        db.execute("INSERT INTO yerlesim VALUES (?,?,?,?,?)",
                   (no, y["ad"], y.get("_kaynak"), y.get("lat"), y.get("lon")))
        for kat in ("s", "d", "v", "isg"):
            for p in y.get(kat) or []:
                kim = OSMANLI if kat == "d" else p.get("kid") if kat == "v" else p.get("d")
                f, t = p.get("f"), p.get("t")
                try:
                    fg, tg = _g(f), _g(t)
                    dev, kf, kt, cozum = _coz(kim, f, t, K, H)
                    kfg, ktg = _g(kf), _g(kt)
                except (ValueError, TypeError):
                    db.execute("INSERT INTO tarih_hatasi VALUES (?,?,?)",
                               (y["ad"], kat, "%r → %r" % (f, t)))
                    continue
                db.execute("INSERT INTO donem (yer,kat,kimlik,f,t,fg,tg,devlet,kf,kt,kfg,ktg,cozum) "
                           "VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)",
                           (no, kat, kim, f, t, fg, tg, dev, kf, kt, kfg, ktg, cozum))
    db.commit()
    return db, Y


# ── Kural 1: devlet ömrünü aşan dönem ────────────────────────────────────
# sonra  : dönem devlet bittikten sonra BAŞLIYOR      (denetle 4)
# once   : dönem devlet doğmadan önce BİTİYOR         (denetle 4)
# asan   : içinde başlayıp ölümünü AŞIYOR             (denetle 4c)
# erken  : doğumundan ÖNCE başlıyor                   (denetle 4d)
# 4'e düşen dönem 4c/4d'de sayılmaz; 4c ile 4d birlikte düşebilir.
OMUR_SQL = """
WITH x AS (
  SELECT donem.*, y.ad AS yad,
         (ktg IS NOT NULL AND fg IS NOT NULL AND fg - ktg > :tol) AS sonra,
         (kfg IS NOT NULL AND tg IS NOT NULL AND kfg - tg > :tol) AS once
  FROM donem JOIN yerlesim y ON y.no = donem.yer
  WHERE cozum IN ('id','harita','birlesim')
)
SELECT sinif, kat, yad, kimlik, f, t, kf, kt, gun FROM (
  SELECT 'sonra' AS sinif, kat, yad, kimlik, f, t, kf, kt, fg - ktg AS gun FROM x WHERE sonra
  UNION ALL
  SELECT 'once', kat, yad, kimlik, f, t, kf, kt, kfg - tg FROM x WHERE once AND NOT sonra
  UNION ALL
  SELECT 'asan', kat, yad, kimlik, f, t, kf, kt, tg - ktg FROM x
   WHERE NOT sonra AND NOT once AND ktg < :sonu AND tg - ktg > :tol
  UNION ALL
  SELECT 'erken', kat, yad, kimlik, f, t, kf, kt, kfg - fg FROM x
   WHERE NOT sonra AND NOT once AND kfg > :basi AND kfg - fg > :tol
) ORDER BY sinif, kat, kimlik, yad, f
"""

# ── Kural 2: kendi kendini işgal ─────────────────────────────────────────
# Aralıklar yarı açık [f, t); en az bir gün kesişmeli. `v:`de egemen Osmanlı'dır,
# tâbi devlet `kid`dir — ikisi de işgalci olamaz.
ISGAL_SQL = """
SELECT y.ad, i.kimlik, i.f, i.t, s.kat, s.kimlik, s.f, s.t
FROM donem i
JOIN donem s ON s.yer = i.yer AND s.kat IN ('s','d','v')
JOIN yerlesim y ON y.no = i.yer
WHERE i.kat = 'isg'
  AND COALESCE(i.fg, -1e12) < COALESCE(s.tg, 1e12)
  AND COALESCE(s.fg, -1e12) < COALESCE(i.tg, 1e12)
  AND ( COALESCE(i.devlet, i.kimlik) = COALESCE(s.devlet, s.kimlik)
        OR (s.kat = 'v' AND COALESCE(i.devlet, i.kimlik) = 'osmanli') )
ORDER BY y.ad, i.f
"""


def omur(db, tol=TOLERANS):
    return db.execute(OMUR_SQL, {"tol": tol, "basi": _g(girdi.UFUK[0]),
                                 "sonu": _g(girdi.UFUK[1])}).fetchall()


def isgal(db):
    return db.execute(ISGAL_SQL).fetchall()


def kiyasla(db, Y):
    """`denetle.degismez4` (s: + isg:) ile bulgu bulgu kıyas. (fark_sayısı | None)

    İki toleransla: kapının kullandığı (400 gün) ve 0 gün. İkincisi şart: bugün
    400'de her iki taraf da sıfır bulgu veriyor, sıfır=sıfır bir sınama değildir.
    """
    import denetle
    if denetle.HAYALET_TOLERANS_GUN != TOLERANS:
        print(f"  ! tolerans ayrışmış: denetle {denetle.HAYALET_TOLERANS_GUN} ≠ {TOLERANS}")

    def ad(kat, a):
        return a + " · İŞGAL" if kat == "isg" else a

    fark, asil = 0, denetle.HAYALET_TOLERANS_GUN
    for tol in (TOLERANS, 0):
        denetle.HAYALET_TOLERANS_GUN = tol
        try:
            ihlal, kunyesiz, olculdu, asan, once, _ = denetle.degismez4(Y)
        finally:
            denetle.HAYALET_TOLERANS_GUN = asil
        if not olculdu:
            print("KIYAS: ÖLÇÜLEMEDİ — denetle.degismez4 devletler.js'i okuyamadı (node?)")
            return None
        bizim = omur(db, tol)
        print(f"\nKIYAS — denetle.degismez4 (s: + isg:) ↔ SQLite · tolerans {tol} gün")
        for baslik, onun, siniflar in (("4  ömür dışı", ihlal, ("sonra", "once")),
                                       ("4c ölümünü aşan", asan, ("asan",)),
                                       ("4d doğumundan önce", once, ("erken",))):
            a = sorted((r[0], r[1], str(r[2]), str(r[3])) for r in onun)
            b = sorted((ad(k, y), kim, str(f), str(t))
                       for s, k, y, kim, f, t, *_ in bizim if s in siniflar and k in ("s", "isg"))
            esit = a == b
            fark += 0 if esit else 1
            print(f"  {baslik:<20} denetle {len(a):4d} · sqlite {len(b):4d} · "
                  f"{'AYNI' if esit else 'FARK'}")
            for r in sorted(set(a) - set(b))[:10]:
                print(f"      yalnız denetle: {r}")
            for r in sorted(set(b) - set(a))[:10]:
                print(f"      yalnız sqlite : {r}")
    bizim_yok = db.execute("SELECT count(*) FROM donem WHERE kat IN ('s','isg') "
                           "AND cozum='yok' AND kimlik IS NOT NULL").fetchone()[0]
    esit = bizim_yok == len(kunyesiz)
    fark += 0 if esit else 1
    print(f"  {'künyesiz kimlik':<20} denetle {len(kunyesiz):4d} · sqlite {bizim_yok:4d} · "
          f"{'AYNI' if esit else 'FARK'}")
    print("  kendi kendini işgal   denetle.py'de kural YOK — kıyas yapılamaz")
    return fark


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--db", default=os.path.join(KOK, "denetim.sqlite"))
    ap.add_argument("--ayrinti", action="store_true")
    ap.add_argument("--kiyas", action="store_true")
    a = ap.parse_args()
    try:
        db, Y = kur(a.db)
    except (Exception, SystemExit) as e:
        print(f"ÖLÇÜLEMEDİ — veritabanı kurulamadı: {e}")
        return 2

    say = lambda q: db.execute(q).fetchone()[0]
    print(f"{a.db}: {say('SELECT count(*) FROM devlet')} devlet · "
          f"{say('SELECT count(*) FROM yerlesim')} yerleşim · "
          f"{say('SELECT count(*) FROM donem')} dönem")
    cozulmeyen = say("SELECT count(*) FROM donem WHERE cozum='yok' AND kimlik IS NOT NULL "
                     "AND kat<>'d'")
    dsiz = say("SELECT count(*) FROM donem WHERE kat='d' AND cozum='yok'")
    kidsiz = say("SELECT count(*) FROM donem WHERE kat='v' AND kimlik IS NULL")
    print(f"  ömrü ölçülemeyen: `d:` {dsiz} (`{OSMANLI}` künyesi yok) · künyesiz kimlik "
          f"{cozulmeyen} · `kid:`siz v: {kidsiz} · "
          f"bozuk tarih {say('SELECT count(*) FROM tarih_hatasi')}")

    bulgu = omur(db)
    ham = omur(db, 0)
    print(f"\nKural `omur` — devlet ömrünü aşan dönem (tolerans {TOLERANS} gün; parantezde 0 gün)")
    for s, baslik in (("sonra", "bittikten sonra başlıyor"), ("once", "doğmadan bitiyor"),
                      ("asan", "ölümünü aşıyor"), ("erken", "doğumundan önce başlıyor")):
        parca = "  ".join(
            f"{k}: {sum(r[0] == s and r[1] == k for r in bulgu)} "
            f"({sum(r[0] == s and r[1] == k for r in ham)})" for k in ("s", "isg", "v"))
        print(f"  {baslik:<26} {parca}")
    ik = isgal(db)
    print(f"\nKural `isgal` — kendi kendini işgal: {len(ik)} çakışma · "
          f"{len({r[0] for r in ik})} yerleşim")
    for kat in ("s", "d", "v"):
        print(f"  sahip {kat}: {sum(r[4] == kat for r in ik)}")
    if a.ayrinti:
        print("\n# omur (sınıf, kat, yer, kimlik, f, t, künye f, künye t, gün)")
        for r in bulgu:
            print("  " + " | ".join(str(x) for x in r))
        print("\n# isgal (yer, işgalci, f, t, sahip katı, sahip, f, t)")
        for r in ik:
            print("  " + " | ".join(str(x) for x in r))

    if a.kiyas:
        fark = kiyasla(db, Y)
        if fark is None:
            return 2
        return 1 if fark else 0
    return 0


if __name__ == "__main__":
    sys.exit(main())
