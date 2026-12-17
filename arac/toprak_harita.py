"""toprak:true maddenin yerleşiminde ±30 gün içinde sahip kırılması var mı? (Değişmez 2'nin ters yönü)

py arac/toprak_harita.py [--cikti denetim/TOPRAK-HARITA.tsv]
Karar: maddedeki `toprak` alanı, yoksa denetim/TOPRAK-KARAR.tsv. Yalnız okur.
"""
import collections
import contextlib
import io
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
with contextlib.redirect_stdout(io.StringIO()):
    import denetle
from toprak_isaret import KOK, kararlar, maddeler


def kirilmalar(y):
    """(gün no) listesi: s/d/v/isg dönem uçları."""
    g = []
    for kat in ("s", "d", "v", "isg"):
        for p in y.get(kat) or []:
            for u in ("f", "t"):
                if p.get(u):
                    g.append(denetle.gun_no(p[u]))
    return g


def sahip(y, gun):
    for kat in ("isg", "d", "v", "s"):
        for p in y.get(kat) or []:
            if p.get("f") and p.get("t") and denetle.gun_no(p["f"]) <= gun < denetle.gun_no(p["t"]):
                return p.get("d") or ("osmanli" if kat == "d" else "osmanli-vassal")
    return "(bos)"


def main():
    with contextlib.redirect_stdout(io.StringIO()):
        Y = denetle.yerlesimleri_yukle()
    ad = {y["ad"]: y for y in Y}
    kir = {a: kirilmalar(y) for a, y in ad.items()}
    k = kararlar()
    say = collections.Counter()
    satir = []
    for m in maddeler():
        t = m.get("toprak")
        if t is None:
            t = {"T": True, "F": False}.get(k.get(m["anahtar"]))
        if t is not True:
            continue
        yerler = m["yer_id"] if isinstance(m["yer_id"], list) else [m["yer_id"]] if m["yer_id"] else []
        if not yerler:
            say["yersiz"] += 1
            continue
        bilinen = [a for a in yerler if a in ad]
        if not bilinen:
            say["yerlesimi-yok"] += 1
            satir.append((m["t"], "yerlesimi-yok", ",".join(map(str, yerler)), "", m["anahtar"], m["b"]))
            continue
        try:
            gun = denetle.gun_no(m["t"])
        except (ValueError, IndexError):
            say["gun-okunamadi"] += 1
            continue
        if any(abs(x - gun) <= 30 for a in bilinen for x in kir[a]):
            say["uyusuyor"] += 1
        else:
            say["uyusmuyor"] += 1
            satir.append((m["t"], "uyusmuyor", ",".join(bilinen), ",".join(sahip(ad[a], gun) for a in bilinen),
                          m["anahtar"], m["b"]))
    cikti = sys.argv[sys.argv.index("--cikti") + 1] if "--cikti" in sys.argv else "denetim/TOPRAK-HARITA.tsv"
    satir.sort(key=lambda s: denetle.gun_no(s[0]) if s[0] else 0)
    with open(os.path.join(KOK, cikti), "w", encoding="utf-8", newline="\n") as f:
        f.write("gun\tdurum\tyer\tharitadaki_sahip\tanahtar\tbaslik\n")
        for s in satir:
            f.write("\t".join(str(x).replace("\t", " ") for x in s) + "\n")
    print(dict(say))


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    main()
