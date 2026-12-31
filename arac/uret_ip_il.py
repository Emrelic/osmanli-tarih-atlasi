# -*- coding: utf-8 -*-
"""uret_ip_il.py — Supabase `ip_il` tablosunun CSV'sini üretir (internet adresi aralığı → Türkiye ili).

Kaynak: DB-IP City Lite (CC BY 4.0; sonucu gösteren sayfada db-ip.com bağlantısı ŞART, yonetim/index.html'de var).
Aylık dosya: https://db-ip.com/db/download/ip-to-city-lite → dbip-city-lite-YYYY-AA.csv.gz

  py arac/uret_ip_il.py <dbip-city-lite.csv.gz> <cikti.csv>

Yalnız Türkiye ve yalnız İL sütunu alınır: "şehir" sütunu İstanbul'da semt verir (Acıbadem, Esenyurt…), semt SAKLANMAZ.
Tanınmayan il adında durur (çıkış 1): sessizce atlanan il, o ilin ziyaretçisini boş bırakırdı.
Yükleme: supabase/gunluk_g1.sql koşar → Table Editor → ip_il → Insert → Import data from CSV.
Yenilerken önce SQL Editor'de `truncate public.ip_il;`. Çıktı depoya girmez.
"""
import csv
import gzip
import ipaddress
import sys

ILLER = set("""Adana Adıyaman Afyonkarahisar Ağrı Aksaray Amasya Ankara Antalya Ardahan Artvin Aydın Balıkesir Bartın Batman
Bayburt Bilecik Bingöl Bitlis Bolu Burdur Bursa Çanakkale Çankırı Çorum Denizli Diyarbakır Düzce Edirne Elazığ Erzincan Erzurum
Eskişehir Gaziantep Giresun Gümüşhane Hakkâri Hatay Iğdır Isparta İstanbul İzmir Kahramanmaraş Karabük Karaman Kars Kastamonu
Kayseri Kırıkkale Kırklareli Kırşehir Kilis Kocaeli Konya Kütahya Malatya Manisa Mardin Mersin Muğla Muş Nevşehir Niğde Ordu
Osmaniye Rize Sakarya Samsun Siirt Sinop Sivas Şanlıurfa Şırnak Tekirdağ Tokat Trabzon Tunceli Uşak Van Yalova Yozgat
Zonguldak""".split())
AD_DUZELT = {"Istanbul": "İstanbul", "Canakkale": "Çanakkale", "Izmir": "İzmir"}


def il_adi(ham):
    ad = ham.strip()
    if ad.endswith(" Province"):
        ad = ad[:-len(" Province")]
    return AD_DUZELT.get(ad, ad)


def main(girdi, cikti):
    assert len(ILLER) == 81, len(ILLER)
    araliklar, bilinmeyen = [], set()
    with gzip.open(girdi, "rt", encoding="utf-8", newline="") as f:
        for r in csv.reader(f):
            if r[3] != "TR":
                continue
            il = il_adi(r[4])
            if il not in ILLER:
                bilinmeyen.add(r[4])
                continue
            a, b = ipaddress.ip_address(r[0]), ipaddress.ip_address(r[1])
            araliklar.append((a.version, int(a), int(b), il))
    if bilinmeyen:
        print("🔴 tanınmayan il adı:", sorted(bilinmeyen))
        return 1
    araliklar.sort()
    birlesik = []
    for v, a, b, il in araliklar:
        s = birlesik[-1] if birlesik else None
        if s and s[0] == v and a <= s[2]:
            print("🔴 çakışan aralık:", v, a)
            return 1
        if s and s[0] == v and s[2] + 1 == a and s[3] == il:
            s[2] = b
        else:
            birlesik.append([v, a, b, il])
    adres = {4: ipaddress.IPv4Address, 6: ipaddress.IPv6Address}
    with open(cikti, "w", encoding="utf-8", newline="") as f:
        w = csv.writer(f, lineterminator="\n")
        w.writerow(["bas", "son", "il"])
        for v, a, b, il in birlesik:
            w.writerow([adres[v](a), adres[v](b), il])
    print("satır:", len(birlesik), "· il:", len({x[3] for x in birlesik}), "→", cikti)
    return 0


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    if len(sys.argv) != 3:
        print(__doc__)
        sys.exit(2)
    sys.exit(main(sys.argv[1], sys.argv[2]))
