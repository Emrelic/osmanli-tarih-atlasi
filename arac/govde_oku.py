# -*- coding: utf-8 -*-
"""ÜRETİLMİŞ GÖVDE OKUYUCU — `devletler_harita.js` / `donemler.js` az bellekle (17 Aralık 2026).

NİÇİN: iki dosyanın nokta havuzu Python listesi olarak açılınca (`json`) tek nokta ~130 bayt
tutuyordu; `denetle.py` aynı haritayı iki kez (Değişmez 8 ve 3b) açıp 6 GB'a çıkıyordu (ölçüm:
Mac, 17.12; KASA'nın push kapısı bellekten üç kez kesildi). Burada havuz int32 numpy dizisidir:
nokta başına 8 bayt, dosya metni belleğe alınmaz (pencereyle okunur), iki denetim aynı kopyayı paylaşır.

DEĞER AYNIDIR: motor koordinatı 3 haneye yuvarlar ⇒ değer = tamsayı / 1000 ve bölme, metindeki
ondalığın okunduğu double'ın AYNISINI verir. Bu varsayılmaz, her dilimde sınanır; tutmayan
havuz float64 saklanır (yavaşlamaz, yalnız iki kat yer tutar). Tek fark `-0.0` → `0.0`.

    H = oku(yol)                      # {"DEVLET_PARCALAR": Havuz, "DEVLET_HARITA": [...], ...}
    H = oku(yol, sec=işlev)           # YEREL: yalnız istenen bölge/zamanın halkaları (aşağıda)
"""
import json
import os
import re

OLCEK = 1000.0
DILIM = 4 << 20          # metin bu boyda parçalarla ayrıştırılır (tepe = birkaç dilim)
HAVUZLAR = ("DEVLET_PARCALAR", "PARCALAR")


class _Metin:
    """Dosyayı belleğe almadan `find` + dilim. mmap KULLANILMAZ: dokunulan sayfalar sürecin
    belleğinde sayılır (484 MB), bellek sınırında ilk ölen süreç yine bu olurdu."""

    def __init__(self, f):
        self.f = f
        self.n = os.fstat(f.fileno()).st_size

    def __len__(self):
        return self.n

    def __getitem__(self, d):
        a = d.start or 0
        b = self.n if d.stop is None else min(d.stop, self.n)
        self.f.seek(a)
        return self.f.read(max(0, b - a))

    def find(self, x, a=0, b=None):
        b = self.n if b is None else min(b, self.n)
        boy = 1 << 16
        while a < b:
            k = self[a:min(a + boy + len(x) - 1, b)].find(x)
            if k >= 0:
                return a + k
            a += boy
            boy = min(boy * 4, DILIM)
        return -1


class Havuz:
    """Halka havuzu: `h[i]` → (n, 2) float64 dizi. Seçilmeyen halkaya erişim HATADIR
    (sessizce boş dönseydi eksik yüklenen bölge 'temiz' görünürdü)."""

    def __init__(self, xy, son, tam, yuklu=None):
        self.xy, self.son, self.tam, self.yuklu = xy, son, tam, yuklu

    def __len__(self):
        return len(self.son) - 1

    def __getitem__(self, i):
        if self.yuklu is not None and not self.yuklu[i]:
            raise LookupError("halka %d bu yerel okumada YÜKLENMEDİ" % i)
        a = self.xy[self.son[i]:self.son[i + 1]]
        return a / OLCEK if self.tam else a

    @property
    def bayt(self):
        return self.xy.nbytes + self.son.nbytes


def _dilimler(m, bas):
    """Havuz metnini halka sınırlarında keser → ('[[..],[..]]' bayt dizgisi, ..., havuz sonu)."""
    # `]]]` yalnız havuzun sonunda, `]],[[` yalnız iki halka arasında geçer (3 düzey iç içe).
    son = m.find(b"]]]", bas)
    if son < 0 or m[bas:bas + 3] != b"[[[":
        raise ValueError("havuz biçimi beklenmedik")
    i = bas + 1
    while i < son + 2:
        j = i + DILIM
        if j >= son + 2:
            yield b"[" + m[i:son + 2] + b"]", son + 3
            return
        j = m.find(b"]],[[", j, son + 2)
        if j < 0:
            yield b"[" + m[i:son + 2] + b"]", son + 3
            return
        yield b"[" + m[i:j + 2] + b"]", son + 3
        i = j + 3


def _havuz_oku(m, bas, tut=None):
    """(Havuz, metindeki bitiş). `tut(ilk_halka_no, kutular)` → bool dizisi: hangisi saklansın."""
    import numpy as np
    parcalar, uzun, yuklu = [], [], []
    tam, no, bitis = True, 0, None
    for metin, bitis in _dilimler(m, bas):
        hs = json.loads(metin)
        del metin
        n = np.fromiter((len(h) for h in hs), dtype=np.int64, count=len(hs))
        if not n.all():
            raise ValueError("boş halka")
        xy = np.array([p for h in hs for p in h], dtype=np.float64)
        del hs
        if tut is not None:
            s = np.concatenate(([0], np.cumsum(n)[:-1]))
            kutu = np.c_[np.minimum.reduceat(xy, s), np.maximum.reduceat(xy, s)]
            kal = tut(no, kutu)
            yuklu.append(kal)
            xy = xy[np.repeat(kal, n)]
            no += len(n)
            n = np.where(kal, n, 0)
        q = np.rint(xy * OLCEK)
        if tam and not (np.array_equal(q / OLCEK, xy) and (np.abs(q) < 2 ** 31).all()):
            tam = False
            parcalar = [p / OLCEK for p in parcalar]
        parcalar.append(q.astype(np.int32) if tam else xy)
        uzun.append(n)
    n = np.concatenate(uzun)
    # Önce yer ayır, sonra dilimleri tek tek boşaltarak kopyala: concatenate ikinci kopyayı
    # bütün dilimler yaşarken kurardı.
    xy = np.empty((int(n.sum()), 2), dtype=np.int32 if tam else np.float64)
    k = 0
    parcalar.reverse()
    while parcalar:
        p = parcalar.pop()
        xy[k:k + len(p)] = p
        k += len(p)
    return Havuz(xy, np.concatenate(([0], np.cumsum(n))), tam,
                 np.concatenate(yuklu) if tut is not None else None), bitis


def _degerler(m, sec):
    """Dosyadaki `window.X = <JSON>;` değerleri. Havuz en sona bırakılır: `sec` önce
    ötekileri (parça→halka dizini, dönemler) görüp hangi halkaların gerektiğini söyler."""
    cik, havuz, i = {}, [], 0
    dec = json.JSONDecoder()
    desen = re.compile(rb"window\.([A-Z_]+)\s*=\s*")
    while True:
        i = m.find(b"window.", i)
        if i < 0:
            break
        e = desen.match(m[i:i + 200])
        if not e:
            i += 7
            continue
        ad, bas = e.group(1).decode(), i + e.end()
        if ad in HAVUZLAR and m[bas:bas + 3] == b"[[[":
            havuz.append((ad, bas))
            i = m.find(b"]]]", bas) + 3
            if i < 3:
                raise ValueError("%s kapanmıyor" % ad)
            continue
        # değer tek satırdır (motor `json.dumps` yazar); satır sonu yoksa dosya sonu
        s = m.find(b"\n", bas)
        s = len(m) if s < 0 else s
        t = m[bas:s].decode("utf-8")
        try:
            cik[ad], k = dec.raw_decode(t)
        except json.JSONDecodeError:              # değer satırlara bölünmüş ⇒ dosyanın kalanı
            t = m[bas:].decode("utf-8")
            cik[ad], k = dec.raw_decode(t)
        i = bas + len(t[:k].encode("utf-8"))
        del t
    for ad, bas in havuz:
        cik[ad], _ = _havuz_oku(m, bas, sec(ad, cik) if sec else None)
    return cik


_ONB = {}


def oku(yol, sec=None):
    """Dosyadaki bütün küreseller; havuz `Havuz` olarak. Tam okuma süreç içinde paylaşılır
    (Değişmez 8 + 3b aynı kopyayı kullanır); dosya değişirse yeniden okunur."""
    st = os.stat(yol)
    k = (os.path.abspath(yol), st.st_mtime_ns, st.st_size)
    if sec is None and k in _ONB:
        return _ONB[k]
    with open(yol, "rb") as f:
        H = _degerler(_Metin(f), sec)
    if sec is None:
        for e in [e for e in _ONB if e[0] == k[0]]:
            del _ONB[e]
        _ONB[k] = H
    return H


def bosalt():
    """Paylaşılan kopyaları bırak (harita isteyen denetimler bitti)."""
    _ONB.clear()


def bolge_secici(halka_adi, parcalar, kutular):
    """`oku(sec=...)` için YEREL seçici. `parcalar(cik)` = zaman süzgeci (o günlerde boyalı
    parçalar). Onlardan: dış halkası `kutular`dan birine değenin dış halkası + HER BİRİNİN
    delikleri yüklenir. Delikler bölgeye göre süzülmez: motor halkaları paylaşır ve delik,
    dış halkadan önce yazılmış olabilir (ölçüldü: 11.599 parça) ⇒ tek geçişte karar verilemez;
    fazla yüklemek sonucu değiştirmez, eksik yüklemek değiştirirdi."""
    import numpy as np
    kutular = np.unique(np.asarray(kutular, dtype=np.float64).reshape(-1, 4), axis=0)

    def sec(_ad, cik):
        ph = cik[halka_adi]
        n = 1 + max((max(h) for h in ph if h), default=-1)
        dis, delik = np.zeros(n, dtype=bool), np.zeros(n, dtype=bool)
        for p in parcalar(cik):
            if p < len(ph) and ph[p]:
                dis[ph[p][0]] = True
                for h in ph[p][1:]:
                    delik[h] = True

        def tut(ilk, kutu):
            son = min(ilk + len(kutu), n)
            kal = np.zeros(len(kutu), dtype=bool)
            kal[:max(0, son - ilk)] = delik[ilk:son]
            for j in np.flatnonzero(dis[ilk:son]):
                k = kutu[j]
                if not kal[j]:
                    kal[j] = ((k[2] >= kutular[:, 0]) & (k[0] <= kutular[:, 2]) &
                              (k[3] >= kutular[:, 1]) & (k[1] <= kutular[:, 3])).any()
            return kal
        return tut
    return sec
