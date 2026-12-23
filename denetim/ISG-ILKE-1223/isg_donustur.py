"""Tanınmayan fiilî yönetimi s:'den isg:'ye taşır (Emre tek ölçüt, MACAIR 23.12.2026).
kullanım: py -I isg_donustur.py <kurallar.json> [--kuru]
kurallar.json: [{"dosya": "data/x.js", "adlar": ["A", ...], "fiili": {"X": "ANA", ...},
                 "beyan": "metin", "kaynak_s": "metin"}]
- s: içindeki d:X dönemleri d:ANA olur; aynı d: komşu dönemler birleşir (ilk dönemin metni kalır,
  t uzar, kaynak'a beyan eklenir); her X dönemi isg:[{f,t,d:X,kaynak:<eski kaynak>+beyan}] olur.
"""
import io, json, re, sys

def dizgi_atla(t, i):
    q = t[i]; i += 1
    while t[i] != q:
        if t[i] == "\\": i += 1
        i += 1
    return i

def kapanis(t, i):  # t[i] '[' ya da '{'
    ac = t[i]; kap = "]" if ac == "[" else "}"; d = 0
    while True:
        c = t[i]
        if c in "\"'": i = dizgi_atla(t, i)
        elif c in "[{": d += 1
        elif c in "]}":
            d -= 1
            if d == 0: return i
        i += 1

def nesneler(t, a, b):  # [a,b] dizi içi üst düzey {...}
    out = []; i = a
    while i < b:
        c = t[i]
        if c in "\"'": i = dizgi_atla(t, i)
        elif c == "{":
            j = kapanis(t, i); out.append(t[i:j + 1]); i = j
        i += 1
    return out

def alan(o, k):
    m = re.search(r'(?<![a-z_])' + k + r':"((?:[^"\\]|\\.)*)"', o)
    return m.group(1) if m else None

def alan_yaz(o, k, v):
    return re.sub(r'(?<![a-z_])' + k + r':"(?:[^"\\]|\\.)*"', lambda m: k + ':"' + v + '"', o, count=1)

def kaynak_ekle(o, ek):
    if alan(o, "kaynak") is not None:
        return re.sub(r'(?<![a-z_])kaynak:"((?:[^"\\]|\\.)*)"', lambda m: 'kaynak:"' + m.group(1) + ek + '"', o, count=1)
    return o[:-1].rstrip() + ',kaynak:"' + ek.lstrip(" ·") + '"}'

def kac(s):
    return s.replace("\\", "\\\\").replace('"', '\\"')

def donustur(t, ad, fiili, beyan, kaynak_s):
    m = re.search(r'ad:"' + re.escape(ad) + '"', t)
    assert m, ad
    assert len(re.findall(r'ad:"' + re.escape(ad) + '"', t)) == 1, ("çift ad", ad)
    bas = t.rfind("{", 0, m.start()); son = kapanis(t, bas)
    kay = t[bas:son + 1]
    ms = re.search(r'(?<![a-z_])s:\[', kay); assert ms, ad
    sa = ms.end() - 1; sb = kapanis(kay, sa)
    don = nesneler(kay, sa + 1, sb)
    yeni = []; isg = []
    for o in don:
        d = alan(o, "d")
        if d in fiili:
            isg.append('{f:"%s",t:"%s",d:"%s",kaynak:"%s"}' % (alan(o, "f"), alan(o, "t"), d,
                       (alan(o, "kaynak") or "") + (" · " if alan(o, "kaynak") else "") + kac(beyan)))
            o = alan_yaz(o, "d", fiili[d])
            o = '{f:"%s",t:"%s",d:"%s",kaynak:"%s"}' % (alan(o, "f"), alan(o, "t"), fiili[d], kac(kaynak_s))
        if yeni and alan(yeni[-1], "d") == alan(o, "d") and alan(yeni[-1], "t") == alan(o, "f"):
            ek = " · BİRLEŞTİ (İSG İLKESİ): %s..%s aynı de jure sahip" % (alan(o, "f"), alan(o, "t"))
            if alan(o, "kaynak") and kac(kaynak_s) not in alan(o, "kaynak"):
                ek += " · sonraki dönem kaynağı: " + alan(o, "kaynak")
            yeni[-1] = kaynak_ekle(alan_yaz(yeni[-1], "t", alan(o, "t")), ek)
        else:
            yeni.append(o)
    assert isg, ("fiili dönem yok", ad)
    yeni_s = "s:[" + ",".join(yeni) + "]"
    kay2 = kay[:ms.start()] + yeni_s + kay[sb + 1:]
    mi = re.search(r'(?<![a-z_])isg:\[', kay2)
    if mi:
        ia = mi.end() - 1; ib = kapanis(kay2, ia)
        eski = nesneler(kay2, ia + 1, ib)
        hep = sorted(eski + isg, key=lambda o: alan(o, "f"))
        kay2 = kay2[:ia] + "[" + ",".join(hep) + "]" + kay2[ib + 1:]
    else:
        p = ms.start() + len(yeni_s)
        kay2 = kay2[:p] + ", isg:[" + ",".join(isg) + "]" + kay2[p:]
    return t[:bas] + kay2 + t[son + 1:], len(isg)

def main():
    kur = json.load(io.open(sys.argv[1], encoding="utf-8"))
    kuru = "--kuru" in sys.argv
    for k in kur:
        p = k["dosya"]; t = io.open(p, encoding="utf-8").read(); n = 0
        for ad in k["adlar"]:
            t, c = donustur(t, ad, k["fiili"], k["beyan"], k["kaynak_s"]); n += c
        if not kuru:
            io.open(p, "w", encoding="utf-8", newline="").write(t)
        print(p, len(k["adlar"]), "kayıt", n, "isg")

main()
