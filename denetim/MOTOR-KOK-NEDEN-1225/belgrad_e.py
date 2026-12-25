import sys, json
sys.path.insert(0, "/private/tmp/claude-501/s/066746116904/scratchpad")
from proto_ortak import *
from scipy import ndimage as ndi
from scipy.spatial import cKDTree

SP = "/private/tmp/claude-501/s/066746116904/scratchpad/"
GUN = "1453-05-29"
KUTU = (43.6, 45.9, 19.2, 22.4)
ADIM = 0.05
Y = yerlesim_oku(KUTU, GUN)
ok = {"macaristan": 1, "sirp-despotlugu": 2}
# ölçüm penceresi + ince ölçüm ızgarası
W = (44.30, 44.95, 20.00, 20.95); MA = 0.01
mny = int(round((W[1] - W[0]) / MA)); mnx = int(round((W[3] - W[2]) / MA))
mla = W[0] + (np.arange(mny) + .5) * MA; mlo = W[2] + (np.arange(mnx) + .5) * MA
MLO, MLA = np.meshgrid(mlo, mla)

def kaba_to_olcum(L):          # 0.05° hücre etiketini 0.01° ölçüm ızgarasına (en yakın hücre) taşı
    j = np.clip(((MLA - KUTU[0]) / ADIM).astype(int), 0, L.shape[0] - 1)
    i = np.clip(((MLO - KUTU[2]) / ADIM).astype(int), 0, L.shape[1] - 1)
    return L[j, i]

z, surt = dem_surt(KUTU, ADIM)
ny, nx = surt.shape
def tohumlar(sadece_sahipli):
    t = {}; so = {}
    for n, (ad, la, lo, s) in enumerate(Y):
        if sadece_sahipli and s not in ok: continue
        i = int((lo - KUTU[2]) / ADIM); j = int((la - KUTU[0]) / ADIM)
        if 0 <= i < nx and 0 <= j < ny and (j, i) not in t: t[(j, i)] = n; so[n] = s
    return t, so
def etiket(et, so):
    lab = np.zeros_like(et, dtype=np.uint8)
    for n, s in so.items():
        if s in ok: lab[et == n] = ok[s]
    return lab

# V0 mevcut emülasyon
t0, so0 = tohumlar(False); _, e0 = dijkstra(surt, KUTU[0], KUTU[2], ADIM, t0)
l0 = etiket(e0, so0); idx = ndi.distance_transform_edt(~(l0 > 0), return_distances=False, return_indices=True); V0 = l0[idx[0], idx[1]]
# V1 yalnız sahipli tohum
t1, so1 = tohumlar(True); _, e1 = dijkstra(surt, KUTU[0], KUTU[2], ADIM, t1); V1 = etiket(e1, so1)
# V2 gerçek bisektör: sahipli tohumlara DÜZ km mesafe (vektör Voronoi eşdeğeri, ızgara yok) — ölçüm ızgarasında kesin
sd = [(la, lo, ok[s]) for ad, la, lo, s in Y if s in ok]
kx = lambda la, lo: np.column_stack([(lo - 20.5) * 111.32 * math.cos(math.radians(44.6)), (la - 44.6) * 111.32])
tree = cKDTree(kx(np.array([a for a, b, c in sd]), np.array([b for a, b, c in sd])))
_, ii = tree.query(kx(MLA.ravel(), MLO.ravel()))
lab_sd = np.array([c for a, b, c in sd])
V2 = lab_sd[ii].reshape(MLA.shape)
# V3 sürtünmeli maliyet ALANI + alt-hücre bisektör: sahip başına ayrı Dijkstra (0.05), fark alanı bilineer, sıfır geçişi
def alan(s_id):
    t = {k: 1 for k, n in t1.items() if so1[n] == s_id}
    u, _ = dijkstra(surt, KUTU[0], KUTU[2], ADIM, t); return u
dM, dS = alan("macaristan"), alan("sirp-despotlugu")
fark = np.clip(dS - dM, -2000, 2000)                # >0 : Macar daha ucuz
def bil(F):
    jj = (MLA - KUTU[0]) / ADIM - 0.5; ii_ = (MLO - KUTU[2]) / ADIM - 0.5
    return ndi.map_coordinates(F, [jj, ii_], order=1, mode="nearest")
V3 = np.where(bil(fark) > 0, 1, 2).astype(np.uint8)
# V4 = V3 ama sürtünme tavanı: yürüyüş bedeli çarpanı en çok 1.15 (dar yamaç etkisi bölgeyi yönetmesin)
surt_t = np.minimum(surt, 1.15)
def alan_t(s_id):
    t = {k: 1 for k, n in t1.items() if so1[n] == s_id}
    u, _ = dijkstra(surt_t, KUTU[0], KUTU[2], ADIM, t); return u
V4 = np.where(bil(np.clip(alan_t("sirp-despotlugu") - alan_t("macaristan"), -2000, 2000)) > 0, 1, 2).astype(np.uint8)

V = {"V0 mevcut (sahipsiz tohum + EDT, 0.05 hucre)": kaba_to_olcum(V0),
     "V1 yalniz sahipli tohum, 0.05 hucre": kaba_to_olcum(V1),
     "V2 duz-km bisektor (vektor Voronoi esdegeri)": V2,
     "V3 surtunmeli maliyet alani + alt-hucre bisektor": V3,
     "V4 V3 + surtunme tavani 1.15": V4}
km2 = (MA * 111.32) ** 2 * math.cos(math.radians(44.6))
ref = V2
print(f"olcum penceresi {W}, piksel ~{MA*111.32:.1f} km, {mny}x{mnx}")
for ad, L in V.items():
    # (a) kenar sayisi (merdiven) = etiket degisen 4-komsu cift; (b) bilesen sayisi; (c) V2'den fark km2; (d) 1-3 pikselik yama
    kenar = int((L[:, 1:] != L[:, :-1]).sum() + (L[1:, :] != L[:-1, :]).sum())
    lab_c = 0; yama = 0
    for v in (1, 2):
        m = L == v; cl, n = ndi.label(m); lab_c += n
        if n:
            sz = ndi.sum(m, cl, range(1, n + 1)); yama += int((sz <= 30).sum())
    fark_km2 = float((L != ref).sum() * km2)
    # en-uzun dil: Macar bolgesinin guney ucu (min enlem) — Belgrad 44.82'den km
    mm = np.where(L == 1); gu = mla[mm[0]].min() if len(mm[0]) else float("nan")
    print(f"{ad:52s} kenar={kenar:5d} bilesen={lab_c:3d} kucuk_yama(<=30px)={yama:3d} V2'den_fark={fark_km2:7.0f}km2 Macar_en_guney={gu:.3f} ({(44.82-gu)*111.32:.0f} km guney)")
# görsel
renk = {0: (200, 200, 200), 1: (230, 120, 30), 2: (30, 170, 170)}
tile = []
for ad, L in V.items():
    img = np.zeros((mny, mnx, 3), np.uint8)
    for v, c in renk.items(): img[L == v] = c
    img = np.flipud(img)
    # sahip noktalari beyaz
    for a, b, c in sd:
        jj = int((a - W[0]) / MA); ii2 = int((b - W[2]) / MA)
        if 0 <= jj < mny and 0 <= ii2 < mnx: img[mny - 1 - jj - 1:mny - 1 - jj + 2, max(ii2 - 1, 0):ii2 + 2] = (255, 255, 255)
    img = np.kron(img, np.ones((3, 3, 1), np.uint8))
    tile.append(img); tile.append(np.full((img.shape[0], 6, 3), 0, np.uint8))
png_yaz(SP + "belgrad_onceki_sonraki.png", np.concatenate(tile[:-1], axis=1))
print("PNG:", SP + "belgrad_onceki_sonraki.png", "paneller:", list(V))
