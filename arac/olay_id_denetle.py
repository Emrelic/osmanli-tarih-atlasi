# -*- coding: utf-8 -*-
"""`olay_id` DENETİMİ — yalnız YENİ toprak değişimlerinde zorunlu, UYARI düzeyinde.

Veritabanı reformu 4. adım (karar 5). Şema: VERI-YAPISI.md «`olay_id`».

    py arac/olay_id_denetle.py              # uyarıları say ve listele (ilk 20)
    py arac/olay_id_denetle.py --ayrinti    # hepsini listele
    py arac/olay_id_denetle.py --taban <commit>
    py arac/olay_id_denetle.py --sinav      # kendi sınavı (iki yönlü, veri okumaz)

🔴 YALNIZ UYARIR. Kapıya ve `denetle.py`ye bağlı değil; Değişmez 2 (±30 gün) aynen sürer.
Çıkış: 0 ölçüldü (uyarı olsa da) · 2 ölçülemedi · 1 yalnız `--sinav` düşerse.

"Yeni" = TABAN commit'indeki veride o yerleşimin o gün hiç kırılması yok
(ad değişirse koordinattan tanınır). Eskilere geriye dönük eşleme YAPILMAZ.
Ama yazılmış HER `olay_id` (eski kayıtta da) sınanır.
"""
import argparse
import io
import os
import re
import subprocess
import sys
import tempfile

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import girdi          # noqa: E402
import gun as _gun    # noqa: E402

for _a in (sys.stdout, sys.stderr):
    if hasattr(_a, "reconfigure"):
        _a.reconfigure(encoding="utf-8", errors="replace")

# `olay_id` zorunluluğunun ilan tabanı (origin/main, 26 Aralık 2026). DEĞİŞTİRİLMEZ:
# ileri almak, arada eklenen kayıtları sessizce affeder.
TABAN = "693126fc99c4acee7ac101190e26d2d24cbf327c"
KIMLIK = re.compile(r"^m-\d{6}$")
PENCERE_GUN = 30
KATLAR = ("s", "d", "v", "isg")


def _grup(kat):
    """Sahiplik (s/d/v) tek zincirdir; işgal örtüsü ayrı."""
    return "isgal" if kat == "isg" else "sahip"


def _konum(y):
    return (round(y.get("lat") or 0, 3), round(y.get("lon") or 0, 3))


def sinirlar(Y):
    """{ad: {(grup, gün)}} ve {konum: …} — bir veri hâlindeki bütün dönem uçları."""
    adla, konumla = {}, {}
    for y in Y:
        kume = set()
        for kat in KATLAR:
            for p in y.get(kat) or []:
                for uc in ("f", "t"):
                    if p.get(uc):
                        kume.add((_grup(kat), p[uc]))
        adla.setdefault(y["ad"], set()).update(kume)
        konumla.setdefault(_konum(y), set()).update(kume)
    return adla, konumla


def _olay_idleri(p):
    """Dönemin `olay_id`si → {uc: değer}. Skaler = `f` kırılması."""
    o = p.get("olay_id")
    if o is None:
        return {}
    return dict(o) if isinstance(o, dict) else {"f": o}


def denetle(Y, taban, olay_gunu, tum_kimlik, kirilma_disi):
    """[(sınıf, yer, grup, gün, açıklama)]
    taban: `sinirlar()` çıktısı · olay_gunu: {kimlik: t} (Değişmez 2 evreni) ·
    tum_kimlik: atlasın bütün madde kimlikleri."""
    adla, konumla = taban
    uyari = []
    for y in Y:
        eski = adla.get(y["ad"])
        if eski is None:
            eski = konumla.get(_konum(y), set())
        uclar = {}      # (grup, gün) → [olay_id…]
        for kat in KATLAR:
            for p in y.get(kat) or []:
                ids = _olay_idleri(p)
                for yanlis in sorted(set(ids) - {"f", "t"}):
                    uyari.append(("bicim", y["ad"], _grup(kat), p.get("f"),
                                  f"olay_id içinde bilinmeyen anahtar {yanlis!r}"))
                for uc in ("f", "t"):
                    g = p.get(uc)
                    if not g:
                        if uc in ids:
                            uyari.append(("bicim", y["ad"], _grup(kat), None,
                                          f"olay_id.{uc} var ama dönemde `{uc}:` yok"))
                        continue
                    liste = uclar.setdefault((_grup(kat), g), [])
                    if uc in ids:
                        liste.append(ids[uc])
        for (grup, g), ids in sorted(uclar.items()):
            for i in sorted(set(map(str, ids))):
                if not KIMLIK.match(i):
                    uyari.append(("bicim", y["ad"], grup, g, f"olay_id biçimi m-000000 değil: {i!r}"))
                elif i not in tum_kimlik:
                    uyari.append(("yok", y["ad"], grup, g, f"{i} hiçbir kronolojide yok"))
                elif i not in olay_gunu:
                    uyari.append(("evren-disi", y["ad"], grup, g,
                                  f"{i} Değişmez 2 evreninde değil (olaylar*/kronoloji_sinir*)"))
                else:
                    try:
                        fark = _gun.gun(olay_gunu[i]) - _gun.gun(g)
                    except (ValueError, TypeError):
                        uyari.append(("bicim", y["ad"], grup, g, f"{i} ile tarih kıyaslanamadı"))
                        continue
                    if abs(fark) > PENCERE_GUN:
                        uyari.append(("uzak", y["ad"], grup, g,
                                      f"{i} günü {olay_gunu[i]}: fark {fark:+d} gün"))
            if not ids and (grup, g) not in eski and not kirilma_disi(g):
                uyari.append(("eksik", y["ad"], grup, g, "yeni kırılma, olay_id yok"))
    return uyari


def _git(*a):
    return subprocess.run(["git", "-C", girdi.KOK] + list(a), capture_output=True)


def taban_oku(commit):
    """TABAN commit'indeki yerleşim dosyaları. (kayıtlar, okunamayan dosyalar)"""
    if _git("cat-file", "-e", commit + "^{commit}").returncode:
        raise RuntimeError(f"taban commit {commit[:9]} yerelde yok — `git fetch origin main`")
    r = _git("ls-tree", "--name-only", commit, "data/")
    adlar = [os.path.basename(s) for s in r.stdout.decode("utf-8").splitlines()]
    adlar = [a for a in adlar if re.match(r"yerlesimler.*\.js$", a)]
    Y, okunamayan, asil = [], [], girdi.DATA
    with tempfile.TemporaryDirectory(prefix="olayid_taban_") as gecici:
        for ad in adlar:
            r = _git("show", f"{commit}:data/{ad}")
            if r.returncode:
                raise RuntimeError(f"taban dosyası okunamadı: {ad}")
            with open(os.path.join(gecici, ad), "wb") as f:
                f.write(r.stdout)
        girdi.DATA = gecici
        try:
            for ad in adlar:
                try:
                    Y += girdi.oku_dosya(ad)
                except (ValueError, KeyError) as e:
                    if ad in girdi.GIRDI_DOSYALARI:
                        raise RuntimeError(f"taban {ad} ayrıştırılamadı: {e}")
                    okunamayan.append(ad)     # bağlanmamış dosya
        finally:
            girdi.DATA = asil
    return Y, okunamayan


def olaylar_oku():
    """(Değişmez 2 evreni {kimlik: t}, bütün kimlikler)"""
    import denetle as D
    evren = {o["kimlik"]: o.get("t") for o in D.olaylari_yukle() if o.get("kimlik")}
    tum = set(evren)
    for ad in os.listdir(girdi.DATA):
        if re.match(r"(olaylar|kronoloji|devletler).*\.js$", ad):
            with io.open(os.path.join(girdi.DATA, ad), encoding="utf-8") as f:
                tum.update(re.findall(r"""["']?\bkimlik["']?\s*:\s*["'](m-\d{6})["']""", f.read()))
    return evren, tum, D.kirilma_disi


def sinav():
    """İki yönlü: her uyarı sınıfı doğar; temiz kayıt ve eski kayıt susar."""
    eski = {"ad": "A", "lat": 1, "lon": 1, "s": [{"f": "1300-05-05", "t": "1400-03-03", "d": "x"}]}
    taban = sinirlar([eski])
    olay = {"m-000001": "1350-01-01"}
    tum = set(olay) | {"m-000002"}
    hayir = lambda g: False

    def siniflar(*donemler, ad="A"):
        y = {"ad": ad, "lat": 1, "lon": 1, "s": list(donemler)}
        return sorted(u[0] for u in denetle([y], taban, olay, tum, hayir))

    def don(f, oid=None):
        p = {"f": f, "d": "x"}
        if oid is not None:
            p["olay_id"] = oid
        return p

    vakalar = [
        ("eski kayıt susar", siniflar(*eski["s"]), []),
        ("ad değişti, konum aynı: susar", siniflar(*eski["s"], ad="B"), []),
        ("yeni kırılma olay_id'siz", siniflar(don("1350-01-10")), ["eksik"]),
        ("yeni kırılma olay_id'li", siniflar(don("1350-01-10", "m-000001")), []),
        ("nesne biçimi t ucu", siniflar({"t": "1350-01-10", "d": "x", "olay_id": {"t": "m-000001"}}), []),
        ("komşu dönem aynı günü bağlar",
         siniflar({"t": "1350-01-10", "d": "x"}, don("1350-01-10", "m-000001")), []),
        ("biçim bozuk", siniflar(don("1350-01-10", "m-1")), ["bicim"]),
        ("bilinmeyen kimlik", siniflar(don("1350-01-10", "m-999999")), ["yok"]),
        ("evren dışı", siniflar(don("1350-01-10", "m-000002")), ["evren-disi"]),
        ("30 günden uzak", siniflar(don("1360-01-01", "m-000001")), ["uzak"]),
        ("eski kayıttaki yanlış olay_id de sınanır", siniflar(don("1300-05-05", "m-000001")), ["uzak"]),
    ]
    dusen = [(a, b, c) for a, b, c in vakalar if b != c]
    for a, b, c in dusen:
        print(f"  ✗ {a}: {b} ≠ {c}")
    print(f"sınav: {len(vakalar) - len(dusen)}/{len(vakalar)}")
    return 1 if dusen else 0


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--taban", default=TABAN)
    ap.add_argument("--ayrinti", action="store_true")
    ap.add_argument("--sinav", action="store_true")
    a = ap.parse_args()
    if a.sinav:
        return sinav()
    try:
        eski, okunamayan = taban_oku(a.taban)
        Y = girdi.yukle(sessiz=True)
        evren, tum, kirilma_disi = olaylar_oku()
        uyari = denetle(Y, sinirlar(eski), evren, tum, kirilma_disi)
    except (Exception, SystemExit) as e:
        print(f"ÖLÇÜLEMEDİ — {e}")
        return 2
    yazili = sum(len(_olay_idleri(p)) for y in Y for k in KATLAR for p in y.get(k) or [])
    print(f"`olay_id` — taban {a.taban[:9]}: {len(eski)} kayıt · şimdi {len(Y)} · "
          f"yazılı olay_id {yazili} · evrende {len(evren)} kimlikli madde")
    if okunamayan:
        print(f"  tabanda okunamayan bağlanmamış dosya: {', '.join(okunamayan)}")
    say = {}
    for u in uyari:
        say[u[0]] = say.get(u[0], 0) + 1
    print(f"  UYARI {len(uyari)}: " + (" · ".join(f"{k} {v}" for k, v in sorted(say.items())) or "yok"))
    for u in uyari if a.ayrinti else uyari[:20]:
        print(f"    {u[0]:<10} {u[1]} · {u[2]} · {u[3]} · {u[4]}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
