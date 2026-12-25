# -*- coding: utf-8 -*-
"""Hüküm tablosu + özet. Kullanım: py -X utf8 degerlendir.py [ilk-N]
D=doğru H=hatalı T=teyit edilemedi. Hükümler elle verildi (aşağıdaki tablo), mesafe ve ad
eşleşmesi geonames.json'dan. Eşik: koordinat >10 km; kuruluş farkı <=25 yıl hata sayılmaz.
Listede olmayan kayıt: devir T ("kaynak taranmadı"). Tek dayanağı Vikipedi ya da gezi/popüler
site olan bulgu hata sayılmaz (T, notta ŞÜPHELİ)."""
import os, sys, json, math, collections

B = os.path.dirname(os.path.abspath(__file__))
Y = json.load(open(os.path.join(B, "orneklem.json"), encoding="utf8"))
G = json.load(open(os.path.join(B, "geonames.json"), encoding="utf8"))

# no: (devir hükmü, güven, dayanak / not)
DEVIR = {
 1: ("D", "orta", "1991 sonrası; bugün yerleşim (GeoNames)"),
 2: ("T", "", "1764 kuruluş yalnız Vikipedi"),
 3: ("D", "yüksek", "Milbrath & Peraza, Ancient Mesoamerica 14 (2003): 1050/1100 - 15. yy ortası"),
 4: ("D", "yüksek", "UNESCO whc.unesco.org/document/152239: 11-12. yy merkez"),
 6: ("D", "orta", "italia.it/en/molise/campobasso/bojano; Amato vd.: Samnit-Roma-Orta Çağ sürekliliği"),
 7: ('T', '', "asıl metin (teyit edilemedi): Başkentte yönetici otoritesi en az 11. yy ortasına dek sürmüş; ~900 terk iddiası doğrulanmadı. 1281 öncesi tam terk için akademik metin okunamadı (ikinci kaynak Nasca'yı anlatır); devir-dogrulama.tsv"),
 9: ("D", "orta", "1991 sonrası; bugün yerleşim (GeoNames)"),
 11: ('H', 'yüksek', "asıl metin (doğrulandı): Karakol 1720'de kuruldu (iki resmî/kurumsal sayfa); 1635 kuruluş değil; devir-dogrulama.tsv"),
 12: ("D", "yüksek", "McCoy vd., Quaternary Research 2016: ~1180 anıtsal yapı"),
 14: ("D", "orta", "pleiades.stoa.org/places/797093165 (arama özeti): ED II kuruluş; Eski Babil'de gerileme"),
 16: ("D", "orta", "Haryana Panipat District Gazetteer: erken yerleşim"),
 17: ('D', 'orta', "asıl metin (yanlış alarm): Kerisik liman şehri 15.-18. yy; aynı Pattani'de Yarang erken tarihî merkez (Langkasuka olmayabilir). Kayıt noktayı yöre temsili diye beyan ediyor; 'devir hatalı' kurulamaz. Nokta adı/sahip kimliği ayrıca tartışmalı; devir-dogrulama.tsv"),
 18: ("D", "orta", "Paracas kültürü ~MÖ 800-100 (Bayes tarihleme, Radiocarbon 2023)"),
 19: ("D", "yüksek", "Theodosiopolis 415-422 (dergipark.org.tr/tr/download/article-file/33030 çevresi)"),
 23: ("D", "orta", "1992 sonrası; bugün yerleşim (GeoNames)"),
 24: ("D", "orta", "1945 sonrası; bugün yerleşim (GeoNames)"),
 25: ("D", "orta", "12. yy Novgorod iskânı; 1380 ilk yazılı anılış"),
 27: ("D", "orta", "sahris.sahra.org.za/sites/925040001: Dzata II 1700-1760"),
 28: ("T", "", "atlas 1000'den; ilk anılış 1118/1264 - yokluk kanıtı değil"),
 29: ('H', 'orta', "asıl metin (doğrulandı): Kent 14. yy başında Seyyid Harun'la; bugünkü yerde öncesine götürecek delil yetersiz (Şen s.1); taş harap 'Vervelid'den (menkıbe). Yakın çevrede antik yerleşimler var; yokluk kesin değil; devir-dogrulama.tsv"),
 33: ("D", "orta", "international.uok.ac.ir/en/sanandaj-city: 1046/1636 merkez"),
 34: ("T", "", "atlas 1281'den; Coweta kasabasının tarihçesi için erken kaynak bulunamadı"),
 35: ("D", "yüksek", "Cambridge (Rise of cities in NW Europe): Roma sonrası süreklilik"),
 38: ("D", "orta", "jurnal.fkip.unmul.ac.id yupa 569: 1668'de köy"),
 41: ("D", "orta", "kale 1819-1827 (nps.gov/places/fort-atkinson); yerleşim 1850'lerde yeniden: arada boşluk"),
 42: ("D", "yüksek", "universalis.fr Mostar; lex.dk: ilk anılış 1452"),
 45: ("D", "yüksek", "1251 Privilegio de Traslado (upv.es/cv/cashisto.html)"),
 46: ("D", "orta", "coahuila.gob.mx monclova.pdf: 1689"),
 47: ('T', '', "asıl metin (teyit edilemedi): Iranica'nın 'Safevî kuruluşu olabilir' ifadesi özetten; sayfa açılmadı. Akademik başka metin okunamadı; devir-dogrulama.tsv"),
 48: ("D", "yüksek", "apps.des.qld.gov.au heritage register 600032: 1868"),
 50: ("D", "orta", "1948 sonrası; bugün yerleşim (GeoNames)"),
 52: ("T", "", "ŞÜPHELİ: kale 1866 (yalnız Vikipedi); atlas 1794"),
 53: ("T", "", "1659 (ansiklopedi olmayan siteler); atlas 1639, fark 20 yıl"),
 54: ("D", "yüksek", "TDV 'Malatya'; dergipark 952510: 1838 Aspuzu'ya taşınma"),
 58: ("D", "orta", "San Javier misyonu 1691 (whc.unesco.org/list/529; repositorio.uca.edu.ar)"),
 60: ("D", "yüksek", "degruyterbrill.com/document/doi/10.1515/9783110690149-005: 1592"),
 62: ("T", "", "ŞÜPHELİ: terk ~MÖ 600 (yalnız Vikipedi/World History Enc.); atlas MS 499'a dek"),
 63: ("D", "orta", "1537 (eltiempo; Banrepcultural aktarımı)"),
 65: ("D", "orta", "1586 tahrir defteri anılışı (sysola-r11.gosweb.gosuslugi.ru tarih notu)"),
 67: ("D", "orta", "apps.des.qld.gov.au: Roma 1862 ilan"),
 69: ("T", "", "ŞÜPHELİ: kasaba 1818 misyoner iskânı (lnc.nc); atlas 1281; öncesinde köy olmadığını söyleyen kaynak yok"),
 70: ("T", "", "ŞÜPHELİ: kuruluş 1685/1731/1762 (yalnız Vikipedi ve gezi siteleri); atlas 1281'den yuan"),
 72: ("D", "yüksek", "whc.unesco.org/en/list/170: 789-808"),
 76: ('H', 'orta', "asıl metin (doğrulandı): 17. yy'ın ilk on yıllarından beri neredeyse boş (1619: 29 hane); 1641'de yetkiler Villahermosa'ya; sonra 'villa despoblada' (INAH s.7, s.10). Atlas 2000'e dek gösteriyor. Koordinat bugünkü Frontera; o şehrin kuruluşu ayrıca ölçülmedi; devir-dogrulama.tsv"),
 82: ('H', 'orta', "asıl metin (doğrulandı): Kalıcı köy 1906-07 St. John's misyonu; Kobuk İnyupiatların yıl boyu oturması aynı dönem. Öncesinde Koyukonlar bölgede hareketli, küçük kış kampları; 'eski Alatna' tarihsiz ticaret yeri. Bölge boş değildi, köy yoktu; devir-dogrulama.tsv"),
 83: ("D", "orta", "dded.gov.in Diu History"),
 84: ("D", "yüksek", "istanbultarihi.ist antik çağ: Byzantion ~MÖ 660"),
 85: ('H', 'yüksek', 'asıl metin (doğrulandı): Adalar Avrupalılar gelmeden ıssızdı, ilk yerleşim Ribeira Grande (s.2-3); keşif 1460-1462. Kaydın kendi boşluk beyanı da aynısını söylüyor, kur:1462 eksik. 1462 yılı bu metinden değil, kaydın kaynağından; devir-dogrulama.tsv'),
 86: ("D", "orta", "kancheepuram.nic.in history"),
 87: ("D", "yüksek", "TDV 'Adapazarı': 16. yy köy"),
 89: ("D", "yüksek", "publicera.kb.se Medeltidsstaden Örebro: 13. yy"),
 92: ("D", "orta", "IBGE florania.pdf: 1754 iskân, Flores"),
 93: ('H', 'orta', "asıl metin (doğrulandı): 'Túcume probably began about 1000'; 500'den gösterim dayanaksız. Tek başvuru kaynağı, 'probably' kaydıyla; devir-dogrulama.tsv"),
 94: ('T', '', "asıl metin (teyit edilemedi): Koloni 19 Ocak 1885; ancak 1882'de 'soba do Lubango' ve M'Huila nüfusu var (s.10): Afrika yerleşimi öncesinde mevcut. 1700 ne doğrulandı ne çürütüldü; devir-dogrulama.tsv"),
 95: ("D", "orta", "link.springer.com 10.1007/s10814-021-09167-z çevresi: 7900-4900 cal BP"),
 98: ("T", "", "ŞÜPHELİ: terk ~810-950 (Vikipedi/popüler site); atlas 1281'e dek"),
 100: ("D", "yüksek", "IBGE santamariadaboavista.pdf: 1762"),
}
EK_NOT = {
 5: "ŞÜPHE YOK; 1884 için kaynak bulunamadı", 56: "Paquimé ~1450'de sönümlendi; atlas noktası Casas Grandes'i de kapsıyor",
 75: "1912 sonrası; bugün yerleşim", 96: "8200-7400 (ikincil liste); atlas -8399",
}
DEVIR[75] = ("D", "orta", "1912 sonrası; bugün yerleşim (GeoNames)")

# koordinat: varsayılan GeoNames adayı ad eşleşmeli ve <=10 km ise D
KOORD = {
 7: ("T", "", "GeoNames adayı sit değil (Accopampa 9.9 km)"),
 14: ("D", 0.0, "Pleiades 797093165: 31.838, 45.481 (GeoNames Kaysūrā 20.2 km, ayrışıyor)"),
 27: ("T", "", "GeoNames 'Dzana Ruins' 10.1 km; aynı sit olduğu doğrulanamadı"),
 31: ("D", None, "şehir noktası 11.1 km, Lixia (tarihî şehir ilçesi) <5 km; sınırda"),
 34: ("T", "", "GeoNames'te tarihî sit yok; yalnız ilçe düzeyi (KD Russell County) uyumlu"),
 95: ("T", "", "GeoNames'te Qin'an Dadiwan yok"),
 96: ("T", "", "GeoNames'te kayıt yok"),
 98: ("T", "", "GeoNames'te Maya siti yok"),
}
AD = {
 34: ("D", "kaynakta Coweta"), 41: ("H", "kale Nebraska'daki 'Council Bluff'ta (bugünkü Fort Calhoun); 'Council Bluffs' Iowa'daki ayrı şehir (nps.gov/places/fort-atkinson)"),
 95: ("D", "Dadiwan siti literatürde"), 96: ("D", "Aşıklı Höyük literatürde"), 97: ("D", "GeoNames Verkhniy Baksan"),
 98: ("D", "Naranjo (Peabody CMHI cilt 2)"),
}

N = int(sys.argv[1]) if len(sys.argv) > 1 else 100
satir = []
for y in Y[:N]:
    no = y["no"]
    a = G[str(no)]["aday"] or {}
    km = a.get("km")
    if no in KOORD:
        kh, v, knot = KOORD[no]
        if v == 0.0:
            km = 0.0
    elif a.get("es") and km is not None:
        kh, knot = ("D" if km <= 10 else "H"), "GeoNames %s %s" % (a.get("id"), a.get("name"))
    elif km is not None and km <= 10:
        kh, knot = "D", "GeoNames %s %s (ad yazımı farklı)" % (a.get("id"), a.get("name"))
    else:
        kh, knot = "T", "GeoNames'te eşleşme yok"
    if no in AD:
        ah, anot = AD[no]
    else:
        ah, anot = ("D" if a.get("es") else "T"), ""
    dh, guven, dnot = DEVIR.get(no, ("T", "", "kaynak taranmadı ya da akademik kaynak bulunamadı"))
    if no in EK_NOT:
        dnot += " | " + EK_NOT[no]
    h = (kh, ah, dh)
    hukum = [n for n, x in (("koordinat hatalı", kh), ("ad hatalı", ah), ("devir hatalı", dh)) if x == "H"]
    hukum = " + ".join(hukum) or ("doğru" if h == ("D", "D", "D") else "teyit edilemedi")
    satir.append(dict(no=no, ad=y["ad"], bolge=y["bolge"], devir_tabaka=y["devir"], lat=y["lat"], lon=y["lon"],
                      km=km, koordinat=kh, ad_h=ah, devir_h=dh, guven=guven, hukum=hukum,
                      koordinat_dayanak=knot, ad_dayanak=anot, devir_dayanak=dnot))

sutun = list(satir[0])
with open(os.path.join(B, "sonuc.tsv"), "w", encoding="utf8", newline="\n") as f:
    f.write("\t".join(sutun) + "\n")
    for s in satir:
        f.write("\t".join("" if s[k] is None else str(s[k]) for k in sutun) + "\n")


def wilson(x, n, z=1.96):
    if not n:
        return "-"
    p = x / n
    d = 1 + z * z / n
    c = p + z * z / (2 * n)
    r = z * math.sqrt(p * (1 - p) / n + z * z / (4 * n * n))
    return "%%%.1f (%d/%d), %%95 güven aralığı %%%.1f - %%%.1f" % (100 * p, x, n, 100 * max(0, c - r) / d, 100 * (c + r) / d)


def oran(L):
    hat = sum("hatalı" in s["hukum"] for s in L)
    dog = sum(s["hukum"] == "doğru" for s in L)
    return hat, dog, len(L) - hat - dog


hat, dog, tey = oran(satir)
print("kayıt", N, "doğru", dog, "hatalı", hat, "teyit edilemedi", tey)
print("KAYIT", wilson(hat, hat + dog))
for ad, k in (("KOORDINAT", "koordinat"), ("AD", "ad_h"), ("DEVIR", "devir_h")):
    c = collections.Counter(s[k] for s in satir)
    print(ad, wilson(c["H"], c["H"] + c["D"]), "teyit edilemedi", c["T"])
yuk = sum(s["devir_h"] == "H" and s["guven"] == "yüksek" for s in satir)
print("yüksek güvenli devir hatası", yuk, "ŞÜPHELİ", [s["no"] for s in satir if "ŞÜPHELİ" in s["devir_dayanak"]])
for k in ("bolge", "devir_tabaka"):
    for v in sorted({s[k] for s in satir}):
        h, d, t = oran([s for s in satir if s[k] == v])
        print("| %s | %d | %d | %d | %s |" % (v, d, h, t, "%.0f%%" % (100 * h / (h + d)) if h + d else "-"))
