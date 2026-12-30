# -*- coding: utf-8 -*-
"""Birlesik'in ASAMA 3 ucu motor-pencere-3012'ye alindiktan SONRA, agacin kokunden bir kez kosulur.
Sealibe ve Venezuela (1811-1819) dilimleri + maddeleri. Beklenen dilim yoksa durur, hicbir sey yazmaz.
  python3 denetim/ARAC-VENEZUELA-SEALIBE-3012.py [--yaz]"""
import json, re, sys

def kapa(s, i):
    d, q = 0, None
    while i < len(s):
        c = s[i]
        if q:
            if c == "\\": i += 1
            elif c == q: q = None
        elif c in "\"'": q = c
        elif c == "/" and s[i + 1] == "*": i = s.index("*/", i) + 1
        elif c == "/" and s[i + 1] == "/": i = s.index("\n", i)
        elif c in "[{": d += 1
        elif c in "]}":
            d -= 1
            if d == 0: return i + 1
        i += 1
    raise ValueError

def kayit(s, ad, lat):
    c = [m.start() for m in re.finditer(r'\{\s*"?ad"?\s*:\s*"%s' % re.escape(ad), s)]
    c = [(i, kapa(s, i)) for i in c]
    c = [(a, b) for a, b in c if re.search(r'lat"?\s*:\s*%s\d*\b' % re.escape(lat), s[a:b])]
    assert len(c) == 1, (ad, len(c)); return c[0]

QA = "I. Quintero, Á. R. Almarza, Revista de Indias LXVIII/242 (2008), s. 181 ve 202"
PE = "F. L. Petre, Simon Bolivar (1910)"
KRAL = QA + ": teslimden sonra İspanyol yönetimi"
V, I, B = "venezuela-ilk-cumhuriyet", "ispanya", "BEYANLI YAKLAŞIKLIK"
bas = ("1811-07-05", V, QA + ": bağımsızlık 5 Temmuz 1811")
ES = "Caracas Cuntası dönemi; bağımsızlık henüz ilan edilmedi (" + QA + ")"
son2 = B + ": düşüş günü ABİ MERKEZ Caracas'tan (Boves 16 Temmuz 1814'te girdi, " + PE + " s. 138); yerin kendi günü okunmadı"
# yer: [(f, sahip, kaynak)...] 1810-04-19'dan sonraki kirilmalar; ilk dilim 1810-04-19 I kalir
VEN = {
 ("data/yerlesimler_amerika.js", "Caracas (Santiago", "10.4806"): [bas, ("1812-07-30", I, PE + " s. 65: Monteverde 30 Temmuz 1812'de Caracas'ta; teslim 25 Temmuz (" + QA + ")"), ("1813-08-06", V, PE + " s. 100: Bolívar 6 Ağustos 1813'te girdi (Quintero ve Almarza eyaletin denetimi için 7 Ağustos der)"), ("1814-07-16", I, PE + " s. 138: Boves 16 Temmuz 1814'te girdi; Bolívar 6 Temmuz'da çekilmişti")],
 ("data/yerlesimler_gamerika.js", "Nuestra Señora de Caraballeda", "10.61"): [bas, ("1812-07-30", I, B + ": gün ABİ MERKEZ Caracas'tan (" + PE + " s. 65)"), ("1813-08-06", V, B + ": gün ABİ MERKEZ Caracas'tan (" + PE + " s. 100)"), ("1814-07-16", I, son2)],
 ("data/yerlesimler_amerika.js", "Valencia (Venezuela)", "10.162"): [bas, ("1812-05-03", I, PE + " s. 60: 3 Mayıs 1812'de direnişsiz alındı"), ("1813-08-02", V, PE + " s. 98: Bolívar 2 Ağustos 1813'te girdi"), ("1814-07-10", I, PE + " s. 137: 9 Temmuz'da teslim, ertesi gün Boves girdi")],
 ("data/yerlesimler_a78_amerika.js", "Carora", "10.1692"): [bas, ("1812-03-23", I, PE + " s. 59: Monteverde 23 Mart 1812'de aldı. 1813-14'te kimde olduğu okunmadı (BEYANLI)")],
 ("data/yerlesimler_amerika.js", "Mérida (Venezuela)", "8.5933"): [bas, ("1812-07-25", I, B + ": gün San Mateo tesliminden (" + QA + "); şehrin kendi günü okunmadı"), ("1813-05-23", V, PE + " (1813 seferi bölümü): Bolívar 23 Mayıs 1813'te Mérida'da, cumhuriyet yönetimi geri kondu"), ("1814-07-16", I, son2)],
 ("data/yerlesimler_a78_amerika.js", "San Cristóbal (Táchira)", "7.7711"): [bas, ("1812-07-25", I, B + ": gün San Mateo tesliminden (" + QA + ")"), ("1813-05-23", V, B + ": gün ABİ MERKEZ Mérida'dan; sefer Táchira'dan geçti (La Grita'dan 17 Mayıs'ta çıkıldı, " + PE + ")"), ("1814-07-16", I, son2)],
 ("data/yerlesimler_nokta_amerika_0917.js", "Barinas (Altamira", "8.6226"): [bas, ("1812-07-25", I, B + ": eyalet teslimden önce krala döndü (" + PE + " s. 61), günü yok; teslim günü yazıldı"), ("1813-07-06", V, PE + " (1813 seferi bölümü): Bolívar 6 Temmuz 1813'te girdi"), ("1814-01-01", I, B + ": Yáñez şehri 2 Şubat 1814'ten önce geri aldı (" + PE + "); gün yok. 1813 güzündeki kısa kralcı işgal gösterilmedi")],
 ("data/yerlesimler_nokta_amerika_0917.js", "Guanare", "9.0418"): [bas, ("1812-07-25", I, B + ": gün San Mateo tesliminden (" + QA + ")"), ("1813-07-01", V, PE + " (1813 seferi bölümü): Bolívar 1 Temmuz 1813'te Guanare'de"), ("1814-01-01", I, B + ": bitiş ABİ MERKEZ Barinas'tan; gün okunmadı")],
 ("data/yerlesimler_nokta_amerika_0917.js", "Calabozo", "8.9239"): [bas, ("1812-07-25", I, B + ": Antoñanzas şehri teslimden önce aldı (" + PE + " s. 61), günü yok; teslim günü yazıldı. 1813-14'te birkaç kez el değiştirdi, gün okunmadı, gösterilmedi")],
 ("data/yerlesimler_amerika.js", "Ciudad Bolívar (Angostura)", "8.118"): [("1817-07-17", V, PE + " s. 189: La Torre 17 Temmuz 1817'de boşalttı, Bermúdez girdi")],
}
MM = "E. Mercier, Histoire de l'Afrique septentrionale II (1888), s. 388-389 ve 425-426 (Seâlibe ve şeyh Sâlim et-Tûmî)"
TT = "Tenesî, Histoire des Beni Zeiyan, çev. J. J. L. Bargès (1852), s. 131-132"
SEA = [("data/yerlesimler.js", "Cezayir", "36.753", "1516-01-01", MM + " · başlangıç: " + TT + " (2 Şevval 842); bitiş: Mercier III (1891), s. 15-18 (yıl)"),
       ("data/yerlesimler_afrika.js", "Blida", "36.47", "1517-06-01", B + ": Metîce ovası Seâlibe'nindi (" + MM + "); başlangıç günü Cezayir'den · bitiş: Mercier III (1891), s. 18 (ay)")]
D = {}
def oku(f):
    if f not in D: D[f] = open(f, encoding="utf-8", newline="").read()
    return D[f]
js = lambda x: json.dumps(x, ensure_ascii=False)
def dilim(f, t, d, k, g): return '{"f":%s,"t":%s,"d":%s,"kesinlik":%s,"kaynak":%s}' % (js(f), js(t), js(d), g, js(k))
def bul(s, a, b, f0, d):
    c = []
    for m in re.finditer(r'\{\s*"?f"?\s*:\s*"%s"' % f0, s[a:b]):
        i = a + m.start(); j = kapa(s, i)
        if re.search(r'"?d"?\s*:\s*"%s"' % d, s[i:j]): c.append((i, j, re.search(r'"?t"?\s*:\s*"([^"]+)"', s[i:j]).group(1)))
    assert len(c) == 1, (f0, d, len(c), s[a:a + 60]); return c[0]
for f, ad, lat, t, k in SEA:
    s = oku(f); i, j, t0 = bul(s, *kayit(s, ad, lat), "1439-03-18", "__BOSLUK__"); assert t0 == t, (ad, t0)
    D[f] = s[:i] + dilim("1439-03-18", t, "sealibe", k, '{"f":"gun","t":"%s"}' % ("yil" if t[:4] == "1516" else "ay")) + s[j:]
for (f, ad, lat), kr in VEN.items():
    s = oku(f); i, j, t0 = bul(s, *kayit(s, ad, lat), "1810-04-19", I); x = s[i:j]
    ilk, n = re.subn(r'("?t"?\s*:\s*")%s"' % t0, r'\g<1>%s"' % kr[0][0], x); assert n == 1
    uc = [q[0] for q in kr[1:]] + [t0]; assert all(a < b for a, b in zip([q[0] for q in kr], uc)), (ad, uc)
    yeni = [ilk] + [dilim(q[0], u, q[1], q[2], '"yil"' if q[0] == "1814-01-01" else '"gun"') for q, u in zip(kr, uc)]
    D[f] = s[:i] + ",".join(yeni) + s[j:]
# maddeler: iki eski madde sayilan dosyaya tasinir, sekiz yeni
F = "data/kronoloji_cok_guney_amerika.js"; s = oku(F); tasi = []
for k in ("m-014647", "m-014672"):
    m = re.search(r'\{\s*"kimlik"\s*:\s*"%s"' % k, s); a, b = m.start(), kapa(s, m.start()); o = json.loads(s[a:b])
    e = b + 1 if s[b] == "," else b
    while e < len(s) and s[e] in " \r\n": e += 1
    s = s[:a] + s[e:]
    o["devlet"] = V; o["taraflar"] = [V, I]; o["kesinlik"] = "gun"; o["yer_id"] = "Caracas (Santiago de León de Caracas)"; o["kaynak"] = QA
    o["odak_yer"] = ["Caracas (Santiago de León de Caracas)"]; tasi.append(o)
D[F] = s
def md(no, t, g, tur, b, d, yer, odak, k, **e):
    o = dict(kimlik="m-9462%02d" % no, toprak=True, t=t, kesinlik=g, devlet=V, taraflar=[V, I], b=b, tur=tur, onem=2, dunya=1, kapsam="ic", etiket=["siyasi", "konu-askeri"], yer_id=yer, odak_yer=odak, d=d, kaynak=k); o.update(e); return o
CA, VA, ME = "Caracas (Santiago de León de Caracas)", "Valencia (Venezuela)", "Mérida (Venezuela)"
yeni = [
 md(1, "1812-03-23", "gun", "toprak-kayip", "Kralcılar Carora'yı aldı", "Coro'dan yola çıkan Domingo de Monteverde, küçük birliğiyle Carora'yı cumhuriyetçilerden aldı. Üç gün sonraki büyük deprem cumhuriyet ordusunu sarstı ve kralcıların ilerleyişini hızlandırdı.", "Carora", ["Carora"], PE + ", s. 59"),
 md(2, "1812-05-03", "gun", "toprak-kayip", "Kralcılar Valencia'ya girdi", "Miranda'nın boşalttığı Valencia, Monteverde'nin birliklerine direnmeden geçti. Cumhuriyetin merkezi Caracas'a giden yol tehdit altına girdi.", VA, [VA], PE + ", s. 60"),
 md(3, "1813-05-23", "gun", "toprak-kazanc", "Bolívar Mérida'da cumhuriyet yönetimini geri getirdi", "Yeni Granada'dan yola çıkan Bolívar Mérida'ya ulaştı ve kralcıların kaldırdığı cumhuriyet yönetimini yeniden kurdu.", ME, [ME, "San Cristóbal (Táchira)"], PE + ", 1813 seferi bölümü"),
 md(4, "1813-07-06", "gun", "toprak-kazanc", "Bolívar Barinas'a girdi", "Bolívar 1 Temmuz'da Guanare'ye, 6 Temmuz'da Barinas'a girdi. Kralcı komutan Tízcar silah ve toplarını bırakıp güneye çekildi.", "Barinas (Altamira de Cáceres)", ["Barinas (Altamira de Cáceres)", "Guanare"], PE + ", 1813 seferi bölümü"),
 md(5, "1813-08-06", "gun", "kurulus", "Caracas'ta cumhuriyet yeniden kuruldu", "Bolívar 2 Ağustos'ta Valencia'yı aldı, 6 Ağustos'ta Caracas'a girdi. Kralcı yönetici şehri terk etmişti; Bolívar cumhuriyetin yeniden kurulduğunu duyurdu.", CA, [CA, VA, "Nuestra Señora de Caraballeda"], PE + ", s. 98-100 · " + QA + " (eyalet denetimi: 7 Ağustos)", onem=3, dunya=2),
 md(6, "1814-01-01", "yil", "toprak-kayip", "Kralcılar Barinas'ı geri aldı", "Llanos süvarileriyle güç toplayan José Yáñez, savunucuların boşalttığı Barinas'ı geri aldı.", "Barinas (Altamira de Cáceres)", ["Barinas (Altamira de Cáceres)", "Guanare"], PE + ", Şubat 1814 olayları", ic_not="Gün yok: Yáñez 2 Şubat 1814'te öldüğüne göre ondan önce. Yıl hassasiyeti."),
 md(7, "1814-07-16", "gun", "son", "Boves Caracas'a girdi: ikinci cumhuriyet düştü", "Valencia 10 Temmuz'da kralcıların eline geçti. Bolívar halkın büyük bölümüyle doğuya çekildi; Boves 16 Temmuz'da Caracas'a girdi.", CA, [CA, VA, "Nuestra Señora de Caraballeda", ME, "San Cristóbal (Táchira)"], PE + ", s. 137-138", onem=3, dunya=2),
 md(8, "1817-07-17", "gun", "toprak-kazanc", "Cumhuriyetçiler Angostura'yı aldı", "Orinoco'nun denetimini yitiren La Torre, kuşatılmış Angostura'yı boşalttı; Bermúdez'in birlikleri şehre girdi. Angostura cumhuriyetin yeni merkezi oldu.", "Ciudad Bolívar (Angostura)", ["Ciudad Bolívar (Angostura)"], PE + ", s. 189"),
]
import os, glob
G = "data/kronoloji_sinir_maddesiz3012.js"; s = oku(G)
assert not any('m-94620%d"' % i in open(x, encoding="utf-8").read() for x in glob.glob("data/*.js") for i in (1, 8) if os.path.getsize(x) < 5e6)
p = s.rindex("]"); on = s[:p].rstrip(); on += "" if on.endswith((",", "[")) else ","
D[G] = on + "\n" + ",\n".join(json.dumps(o, ensure_ascii=False) for o in tasi + yeni) + "\n" + s[p:]
print("dosya", len(D), "dilimli yer", len(SEA) + len(VEN), "madde", len(tasi) + len(yeni))
if "--yaz" in sys.argv:
    for f, s in D.items(): open(f, "w", encoding="utf-8", newline="").write(s)
