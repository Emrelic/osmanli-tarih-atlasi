# -*- coding: utf-8 -*-
"""TDV İslâm Ansiklopedisi — madde sayfasını DOĞRUDAN okur, aranan kelimeyi geçen cümleleri
ve o cümlenin bölümünün künyesini (yazar, cilt, yıl, sayfa) basar. SALT OKUR; depoya yazmaz.

KULLANIM
    py -X utf8 arac/tdv_oku.py <slug> <kelime> [<kelime> ...]   # örn: bulgaristan "9 Haziran" 1923
    --onbellek <klasör>   sayfa önbelleği (varsayılan: TEMP\\tdv_onbellek)

KURALLAR (CLAUDE.md "Engel aşma yasağı"): tek, sabit, dürüst kimlik dizgisi kullanılır;
403/429/5xx alınırsa kimlik DEĞİŞTİRİLMEZ, yeniden denenmez, "OKUNAMADI" basılır (çıkış 3).
İstekler arası ≥2 sn; her sayfa önbelleğe yazılır, aynı sayfa ikinci kez çekilmez.
Eşleştirme büyük/küçük harf ve şapka duyarsızdır (İ/i/ı/I, â/a, î/i, û/u aynı sayılır); HTML varlıkları çözülür.
Kelimeler önce aynı cümlede, bulunamazsa ardışık 3 cümlelik pencerede aranır ("[komşu cümleler]").
ÇIKIŞ 0 bulundu · 1 sayfada geçmeyen kelime var · 3 okunamadı · 4 hepsi sayfada ama aynı yerde değil
"""
import html
import os
import re
import unicodedata
import sys
import time
import urllib.parse
import urllib.request

KIMLIK = "OsmanliTarihAtlasi-kaynak-kontrol/1.0 (egitim amacli statik atlas; github.com/Emrelic/osmanli-tarih-atlasi)"
KOK = "https://islamansiklopedisi.org.tr/"
_son = [0.0]


def sayfa_al(slug, onbellek):
    os.makedirs(onbellek, exist_ok=True)
    yol = os.path.join(onbellek, re.sub(r"[^\w\-]", "_", slug) + ".html")
    if os.path.exists(yol):
        return 200, open(yol, "rb").read().decode("utf-8", "replace")
    bekle = 2.0 - (time.time() - _son[0])
    if bekle > 0:
        time.sleep(bekle)
    _son[0] = time.time()
    istek = urllib.request.Request(KOK + urllib.parse.quote(slug), headers={"User-Agent": KIMLIK})
    try:
        with urllib.request.urlopen(istek, timeout=40) as f:
            h = f.read().decode("utf-8", "replace")
            durum = f.status
    except Exception as e:  # noqa: BLE001
        return getattr(e, "code", 0), str(e)
    if durum == 200:
        open(yol, "w", encoding="utf-8").write(h)
    return durum, h


def temizle(h):
    h = re.sub(r"<script.*?</script>|<style.*?</style>", " ", h, flags=re.S)
    h = html.unescape(re.sub(r"<[^>]+>", " ", h))
    return re.sub(r"\s+", " ", unicodedata.normalize("NFC", h))


def katla(s):
    """Eşleştirme anahtarı: İ/I/ı/i ve şapkalı harfler tek biçime ("İ".lower() iki kod noktası verir)."""
    s = unicodedata.normalize("NFC", s).replace("İ", "i").replace("I", "ı").lower().replace("ı", "i")
    s = "".join(c for c in unicodedata.normalize("NFD", s) if not unicodedata.combining(c))
    return re.sub(r"[’‘`´]", "'", s)


YAZAR = re.compile(r'<span class="part-authors"[^>]*>(.*?)</span>', re.S)
# Çok bölümlü maddede "Maddenin bu bölümü ...", tek bölümlüde "Bu madde ..." (ör. kazan-hanligi).
BOLUM = re.compile(r"(?:Maddenin bu bölümü|Bu madde) TDV İslâm Ansiklopedisi’nin (\d{4}) yılında ([^\s]+?)’da basılan (\d+)\. cildinde, ([\d\-–]+) numaralı sayfalarda")


def ad_duzelt(ad):
    """NAZİF KUYUCUKLU -> Nazif Kuyucuklu (Türkçe büyük/küçük harf)."""
    sozler = []
    for w in re.sub(r"\s+", " ", ad).strip().split(" "):
        w = w.replace("İ", "i").replace("I", "ı").lower()
        sozler.append((w[:1].replace("i", "İ").upper() if w[:1] == "i" else w[:1].upper()) + w[1:])
    return " ".join(sozler)


def kunye_listesi(h):
    """[(konum, yazar, yil, yer, cilt, sayfa)] — her bölüm sonundaki künye cümlesi, yazar spanleri sırayla."""
    yazarlar = [(m.start(), re.sub(r"\s+", " ", re.sub(r"<[^>]+>", "", m.group(1))).strip()) for m in YAZAR.finditer(h)]
    govde = re.sub(r"<script.*?</script>|<style.*?</style>", " ", h, flags=re.S)
    out = []
    for m in BOLUM.finditer(re.sub(r"<[^>]+>", " ", govde)):
        out.append(m)
    return yazarlar, out


def main(a):
    onb = os.path.join(os.environ.get("TEMP", "."), "tdv_onbellek")
    if "--onbellek" in a:
        i = a.index("--onbellek")
        onb = a[i + 1]
        del a[i:i + 2]
    if len(a) < 2:
        print(__doc__)
        return 2
    slug, kelimeler = a[0], a[1:]
    durum, h = sayfa_al(slug, onb)
    if durum != 200:
        print(f"OKUNAMADI: {KOK}{slug} durum={durum} (kimlik değiştirilmedi, yeniden denenmedi)")
        return 3
    baslik = re.search(r"<title>(.*?)</title>", h, re.S)
    print("MADDE:", re.sub(r"\s+", " ", baslik.group(1)).strip() if baslik else slug)
    govde = re.sub(r"<script.*?</script>|<style.*?</style>", " ", h, flags=re.S)
    bloklar = re.findall(r'<span class="part-authors"[^>]*>(.*?)</span>\s*</span>', govde, flags=re.S)
    yazarlar = [" – ".join(ad_duzelt(x) for x in re.findall(r"<b>(.*?)</b>", bl, flags=re.S)) for bl in bloklar]
    metin = temizle(h)
    bolumler = list(BOLUM.finditer(metin))
    print("YAZARLAR (sayfa sırasıyla):", "; ".join(yazarlar) or "-")
    print("BÖLÜM KÜNYELERİ:", "; ".join(f"c. {m.group(3)}, {m.group(2)} {m.group(1)}, s. {m.group(4)}" for m in bolumler) or "-")
    kk = [katla(k) for k in kelimeler]
    yok = [k for k, a in zip(kelimeler, kk) if a not in katla(metin)]
    if yok:
        print("KELİME GEÇMEDİ:", yok, "(sayfanın tamamında; katlanmış eşleştirme)")
        return 1
    cumleler = re.split(r"(?<=[.!?])\s+(?=[A-ZÇĞİÖŞÜÂÎÛ“\"(0-9])", metin)
    konum, pos = [], 0
    for c in cumleler:
        i = metin.find(c, pos)
        konum.append(i)
        pos = max(pos, i)

    def kunye(i):
        sonraki = next((m for m in bolumler if m.start() >= i), None)
        k = bolumler.index(sonraki) if sonraki else -1
        yz = yazarlar[k] if (sonraki and len(yazarlar) == len(bolumler)) else "yazar eşleşmedi"
        return f"{yz}, c. {sonraki.group(3)}, {sonraki.group(2)} {sonraki.group(1)}, s. {sonraki.group(4)}" if sonraki else "bölüm künyesi bulunamadı"

    bulundu = False
    for c, i in zip(cumleler, konum):
        if all(a in katla(c) for a in kk):
            print(f"- [{kunye(i)}] {c[:300]}")
            bulundu = True
    if not bulundu and len(kk) > 1:
        for j in range(len(cumleler)):
            pencere = " ".join(cumleler[j:j + 3])
            if all(a in katla(pencere) for a in kk) and not all(a in katla(" ".join(cumleler[j + 1:j + 3])) for a in kk):
                print(f"- [{kunye(konum[j])}] [komşu cümleler] {pencere[:450]}")
                bulundu = True
    if not bulundu:
        print("HEPSİ SAYFADA AMA AYNI YERDE DEĞİL:", kelimeler)
        for k, a in zip(kelimeler, kk):
            j = katla(metin).find(a)
            print(f"  {k}: …{metin[max(0, j - 80):j + 120]}…")
        return 4
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
