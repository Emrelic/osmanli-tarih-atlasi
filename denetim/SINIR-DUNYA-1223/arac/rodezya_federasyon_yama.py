"""Rodezya-Nyasaland Federasyonu yaması (HAVVA, 23.12.2026; MACAIR kabulü 23.12): federasyon dönemini
(1953-08-01 → 1963-12-31, `rodezya-nyasaland-federasyonu`) eksik 32 yerleşime ekler.

UYGULAMA İNİŞ SONRASI, kapıda denetle + Değişmez 1 ile. Varsayılan KURU: yalnız ne yapacağını basar.
  py -I denetim/SINIR-DUNYA-1223/arac/rodezya_federasyon_yama.py            # kuru
  py -I denetim/SINIR-DUNYA-1223/arac/rodezya_federasyon_yama.py --uygula   # yazar
Sonra: py arac/denetle.py · py arac/renk_olc.py · paketle yenile (veri değişti).

Kural (Bulavayo `yerlesimler_afrika2.js`:1932 biçimi): 1953-08-01 ile 1963-12-31'i kapsayan TEK sahip dönemi
{f:A,t:B,d:X,...} üçe bölünür: {A→1953-08-01 X} {1953-08-01→1963-12-31 federasyon} {1963-12-31→B X}.
Dönem tek parça değilse ya da alan sırası farklıysa nokta ELLE diye raporlanır, dokunulmaz.
Kaynak: Hansard HL Deb 28.7.1953 vol 183 cc953-94 (Anayasa Md.1: üç ülke) · HL Deb 17.12.1963 vol 254 cc112-23 (dağılış).
"""
import io, re, sys
DOSYA = "data/yerlesimler_afrika2.js"
ADLAR = [  # (ad başı, beklenen eski sahip) — denetim/SINIR-DUNYA-1223/HAVVA-hakem-oneri.md §3
    *[(a, "ingiliz-guney-rodezya") for a in ["Salisbury (Harare)", "Binga", "Hvange", "Umtali (Mutare)", "Gveru",
                                            "Danangombe (Rozvi)", "Khami", "Gvanda"]],
    *[(a, None) for a in ["Livingstone", "Ndola", "Mvansabombve (Kazembe)", "Kasama (Bemba)", "Mpika", "Solwezi",
                         "Serence (Serenje)", "Kasempa", "Zambezi (Balovale)", "Kabompo", "Çipata (Fort Jameson)",
                         "Kaoma (Mankoya)", "Kalabo", "Mumbva", "Lealui (Lozi)", "Senanga", "Seşeke (Sesheke)"]],
    *[(a, "ingiltere") for a in ["Zomba", "Blantyre", "Karonga", "Mbande (Ngonde)", "Nkhotakota (Cumbe)",
                                "Mankhamba (Maravi)", "Mangoçi"]],
]
KUZEY = {"ingiliz-kuzey-rodezya", "ingiltere"}
F0, F1, FED = "1953-08-01", "1963-12-31", "rodezya-nyasaland-federasyonu"
KAY = ("HAVVA SINIR-DUNYA 23.12 (CShapes 2.0 farkı; MACAIR kabulü): federasyon dönemi — Hansard HL Deb 28.7.1953 "
       "vol 183 cc953-94 (Md.1: Güney Rodezya, Kuzey Rodezya, Nyasaland) · HL Deb 17.12.1963 vol 254 cc112-23 (dağılış)")
DONEM = re.compile(r'\{f:"([0-9-]+)",t:"([0-9-]+)",d:"([a-z0-9-]+)"((?:,[a-z_]+:"(?:[^"\\]|\\.)*")*)\}')  # ek alanlar (kesinlik, kaynak…) iki parçada korunur

def main(uygula):
    t = io.open(DOSYA, encoding="utf-8").read()
    yeni, rapor, n = t, [], 0
    for ad, eski in ADLAR:
        i = yeni.find('ad:"' + ad + '"')
        if i < 0:
            rapor.append(f"YOK\t{ad}"); continue
        j = yeni.find("\n{ ad:", i + 5); j = len(yeni) if j < 0 else j
        blok = yeni[i:j]
        if FED in blok:
            rapor.append(f"ZATEN\t{ad}"); continue
        adaylar = [m for m in DONEM.finditer(blok) if m.group(1) <= F0 and m.group(2) >= F1]
        if len(adaylar) != 1:
            rapor.append(f"ELLE\t{ad}\t{len(adaylar)} kapsayan dönem"); continue
        m = adaylar[0]
        if (eski and m.group(3) != eski) or (not eski and m.group(3) not in KUZEY):
            rapor.append(f"ELLE\t{ad}\tbeklenmeyen sahip {m.group(3)}"); continue
        a, b, d, k = m.groups()
        parca = []
        if a < F0: parca.append(f'{{f:"{a}",t:"{F0}",d:"{d}"{k}}}')
        parca.append(f'{{f:"{F0}",t:"{F1}",d:"{FED}",kaynak:"{KAY}"}}')
        if b > F1: parca.append(f'{{f:"{F1}",t:"{b}",d:"{d}"{k}}}')
        blok2 = blok[:m.start()] + ",".join(parca) + blok[m.end():]
        yeni = yeni[:i] + blok2 + yeni[j:]
        n += 1
        rapor.append(f"BOL\t{ad}\t{a}→{b} {d} ⇒ {len(parca)} parça")
    print("\n".join(rapor)); print(f"bölünecek {n}/{len(ADLAR)}")
    if uygula and n:
        io.open(DOSYA, "w", encoding="utf-8", newline="").write(yeni); print("YAZILDI", DOSYA)

if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    main("--uygula" in sys.argv)
