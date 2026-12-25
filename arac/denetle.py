# -*- coding: utf-8 -*-
"""
DENETLE — üç değişmezin toplu denetimi
=======================================
CLAUDE.md §3'teki üç node tek-satırlığını tek script'te toplar. Her oturum
kendi başına kopyala-yapıştır yapmak yerine bunu çalıştırır.

Değişmez 1 — sahipsizlik yok        (data/yerlesimler.js)
Değişmez 2 — sessiz toprak değişimi yok  (yerlesimler.js × olaylar*.js)
Değişmez 3 — dört boyut çelişmez (bilinen borç, sayı artmamalı)

Kullanım:
    py arac/denetle.py            # üçünü de koştur, özet bas
    py arac/denetle.py --ayrinti  # her ihlali tek tek listele

İhlal varsa çıkış kodu sıfırdan farklıdır (Değişmez 1: sahipsiz > beklenen;
Değişmez 2: açık > 0; Değişmez 3: çelişki > beklenen üst sınır).
"""
import argparse
import bisect
import glob
import io
import json
import math
import os
import re
import sys
from collections import OrderedDict
from datetime import date, timedelta

# ⚠️ KORUMALI. İki TextIOWrapper aynı buffer'ı sararsa ilki çöp toplandığında
# buffer KAPANIR ve bu modülü İÇE AKTARAN aracın çıktısı
# "ValueError: I/O operation on closed file" ile ölür. Üç kez yaşandı.
# 🔴 DENETLE-STDOUT-1010: `redirect_stdout(io.StringIO())` altında `encoding`
# None'dır (öznitelik VAR, getattr varsayılanı devreye GİRMEZ) ve `buffer` yoktur
# ⇒ eski satır içe aktarımı AttributeError ile düşürüyordu. Buffer'ı olmayan
# akış (StringIO) zaten str taşır, sarılmaz; konsol/dosya davranışı AYNI.
if ((getattr(sys.stdout, "encoding", None) or "").lower() not in ("utf-8", "utf8")
        and hasattr(sys.stdout, "buffer")):
    sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding="utf-8", errors="replace")

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(KOK, "data")

# 🔴 ZAMAN-Z1-1008 — ufuk TEK otoriteden: `girdi.UFUK` (motor+arayüz penceresi)
#   ve `girdi.VERI_UFKU` (verinin tam yazıldığı pencere; uçları SINIR İŞARETİ).
#   Gerekçe girdi.py'de. Eskiden bu dosyada "1281-01-01"/"1923-10-29" beş
#   yerde düz yazılıydı ve motor ufkuna BAĞLI DEĞİLDİ (ONCE1281-MOTOR-UFUK-1004 §④).
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import gun as _gun                 # negatif yil sayaci (gun_no devreder)
from girdi import UFUK, VERI_UFKU, UFUK_DAMGASI, ufuk_devirleri

# 🆕 C1 · GUN-SAYACI: tarih KIYASI yalniz gun sayisiyla (dizgi MO'de ters, 3 haneli yilda yanlis).
#   Gecersiz tarihte FIRLATIR — None donup ihlali sessizce gecirmek yasak (eski _gun_farki).
_GN_ONB = {}


def gn(s):
    n = _GN_ONB.get(s)
    if n is None:
        n = _GN_ONB[s] = _gun.gun(s)
    return n


def kirilma_disi(g):
    """KIRILMA SAYILMAYAN gün: yok · UFUK'un dışı · UFUK DAMGASI (dört uç
    gün, tanımı `girdi.UFUK_DAMGASI` — el değiştirme değil, D210).
    Değişmez 2/2s/2i ve 7 aynı kapıdan sorar."""
    return (not g) or gn(g) < gn(UFUK[0]) or gn(g) > gn(UFUK[1]) or g in UFUK_DAMGASI

# Bugün doğru kabul edilen sayılar — CLAUDE.md §3 ile aynı. Sapma varsa uyar.
# 748 -> 761: hatalar 4.docx düzeltmeleri (Çerkezya 5, Dağıstan 3, Şirvan 4,
# Kaheti 1) — gerekçeleri yerlesimler.js içindeki blok yorumlarda.
# 761 -> 765: hatalar 6.docx — Podolya sancak merkezleri (Bar, Meciboj,
# Yazlofça) ve Katîf.
# 765 -> 764: mükerrer Katîf kaydı silindi (î harfiyle aranmadığı için
# olmadığı sanılmıştı; HEAD'de zaten vardı).
# 764 -> 917: data/yerlesimler_afrika.js (Oturum 14, 153 nokta) girdi.py'deki
# izin listesine eklendi. Merge provası iki kez koşturuldu: ad çakışması yok,
# 3 km'den yakın çift yok, Afrika'dan sıfır çelişki katkısı.
# 917 -> 927: başka oturumların partileri. ⚠️ 2026-07-30 gecesi merkez oturum
# 12 oturuma görev dağıttı ve yerlesimler.js'in on iki potansiyel yazarı oldu;
# bu iki sabit o gece saat başı değişti. Sapma uyarısı bilgi amaçlıdır, ihlal
# değildir — ama üretim koşturacak oturum ÖNCE girdinin donduğunu teyit etmeli.
# 927 -> 939: Oturum 14'ün Libya partisi (12 nokta).
# 951 -> 965: YAMACI'nin 8 paketi (+14).
# 965 -> 966: Podgorica.
# 966 -> 967.
# 967 -> 968.
BEKLENEN_YERLESIM = 4299   # 968 -> 4299, 6 Ekim 2026 (ÖLÇÜLDÜ, yazmadan hemen önce)
# 🔴 968 İKİ AYDIR BAYATTI ve kimse görmedi — LAB-TAVAN-TEL-1006 ölçtü: bu sabit
#   DEKORATİF (çıkış kodunu hiç değiştirmiyor), o yüzden 4,4 KAT fark hiçbir alarm
#   vermedi; her koşuda yalnız "! yerleşim sayısı beklenenden farklı (4299 ≠ 968)
#   — sadece bilgi" satırı basıldı.
# ⚠️ ASIL ZARAR SAYININ YANLIŞLIĞI DEĞİL: her koşuda "beklenenden farklı" basan bir
#   satır, okuyucuyu O SATIRI YOK SAYMAYA alıştırır. Bu sabit bir KAPI değil DEĞİŞİM
#   SEZİCİdir; yalnız gerçekten değiştiğinde konuşursa işe yarar. 4,4 kat sapmış bir
#   sezici, kapalı bir seziciden kötüdür — çünkü çalışıyor görünür.
# ⇒ Bağlanmadı, BİLGİ olarak kaldı (büyümesi kusur değil: nokta eklemek işin kendisi).
#   Ama bundan sonra her yerleşim partisinde bu sayı da güncellenir, yoksa yine bayatlar.
# 29 -> 32: Oturum 4'ün Necid noktaları (Buraydâ, Uneyze, Şakrâ) 1744
# öncesinde kasten sahipsiz — orada devlet yoktu, Riyad ve Dir'iye ile
# aynı desen (MIMARI.md §6: 'devletsiz' ile 'veri yok' ayrımı).
# 32 -> 35: Oturum 11 in col/plato dolgu noktalari (Uzboy, Ustyurt bati ve
# dogu) kasten sahipsiz — Karakum ve Rub ul Hali ile ayni desen.
# 34 -> 40: Oturum 14'ün Libya çölü dolgu noktaları. SAYIYI DEĞİL, ADLARI
# doğruladım — beklentiyi "merkez oturum 40 dedi" diye yükseltmek denetimi
# kendi kendini onaylayan bir şeye çevirirdi. Yeni altı ad ölçüldü:
#   Kufra (el-Cûf) · Rebyâne · Serîr · Tâzirbû · Vâv el-Kebîr · İdehân Murzuk
# Altısı da 1285-1920 boyunca kesintisiz sahipsiz, yani "bir dönem sahipliydi,
# sonra delik açıldı" deseni DEĞİL — mevcut 34'ün aynı deseni: Sahra ve
# Rub'ul Hâlî dolgu noktaları, orada devlet yoktu. Kufra Senûsî zâviyesiydi,
# Osmanlı idaresi ulaşmadı, İtalya 1931'de girdi (kapsam dışı).
# 40 -> 43: merkez oturumun uc col noktasi (e35b699). Yine ADLARI dogruladim:
#   Ramletul-kubra (Buyuk Kum Denizi) · Gilf el-Kebir · Selime (Nube colu batisi)
# Uc yeni ad, sifir kaybolan ad — yani mevcut 40 in hicbiri sessizce sahiplenmedi.
# Bu kontrol onemli: sayi 40 dan 43 e ciksa da icerik degisseydi (2 yeni + 1
# kaybolan gibi) fark gorunmezdi. Sayi degil KUME karsilastiriliyor.
# 43 -> 50: Oturum 14'un dokuz Libya noktasi (c7ce502), yedisi kasten sahipsiz.
# Kume karsilastirmasi: yedi YENI ad, sifir kaybolan.
#   Idehan Ubari · Ramletu Murzuk · Vadi Tanezzuft · Serir Kalansu ·
#   Ramletu Zellaf · Ma'tan es-Sarra · Tasili n'Accer
# NOT: merkez oturum "Ramletu Murzuk GB" diye bildirdi, veride "Ramletu Murzuk"
# yaziyor. Adi kumeden okudum, mesajdan degil - denetim veriye bakar.
# 50 -> 55: PETEK/NOKTA parti 2'nin bes col dolgusu (Vadi Sirhan,
# Dumetulcendel, Teyma, Necid guneybatisi, Necid guneyi). Besi de KASTEN
# sahipsiz -- Nefud/Rub'ul Hali ile ayni sinif. Bunlar delik ACMIYOR,
# petek yildizini KESIYOR: kuzey Arabistan sifir noktaydi.
# 55 -> 57: PETEK/NOKTA parti 6'nin iki KASTEN SAHIPSIZ dolgusu
# (Hamad 33,05/40,28 · Libya ic colu 29,50/21,50). Delik degil, DELIGIN
# ILACI: cevre vahalarin petegi cole uzanip orayi Osmanli boyuyordu.
# Olculmus sabit: bir sahipsiz dolgu ~46.000-54.000 km2 dondurur.
# 57 -> 86: PETEK/NOKTA PARTI 19 -- kuzey/Arktik (_ek8, 39 nokta) ve Sibirya
# (_ek9, 12 nokta) kusagi. Artis +29.
# 🔴 VE BU SAYI ONCEDEN YAZILDI, SONRA DOGRULANDI. PETEK/NOKTA kosudan ONCE
# "ek8+ek9 baglanirsa +29" dedi; kosu 9 sonrasi olculen 86-57 = TAM 29.
# Tahmin ile olcum ayni cikinca artis "kabul edildi" degil DOGRULANMIS oluyor.
# ⇒ Kural: kapsam buyutan parti, beklenen tavan degisimini ONCEDEN yazsin.
# Artisin tamami KASTEN SAHIPSIZ: 31 kaydin 31'i de kasitli_bosluk:true ve
# neden: tasiyor (PETEK/NOKTA olctu, tasimayan sifir). Arktik'te 1281-1923
# arasi devlet YOK -- Svalbard 1920 antlasmasi 1925'te yururluge giriyor,
# Franz Josef 1873'te kesfediliyor, Severnaya Zemlya 1913'te.
# ⚠️ Anakara BUNUN DISINDA: Sibirya fetihten once sahipsiz, sonra `rusya`.
# "Hepsi kasten sahipsiz olsun" onerisi REDDEDILDI, cunku Rusya'nin kuzeyinde
# 1600-1923 arasi 3,9 milyon km2'lik bir delik acardi -- Mogolistan'in
# Arktik'i boyamasinin aynadaki goruntusu.
# 86 -> 102: NOKTA EKLEME PARTI 20 (_ek13, 16 nokta) -- Amur asagisi, Ohotsk
# kiyisi, Sahalin, Orta Sibirya. Artis +16, yani partinin TAMAMI.
# 16 kaydin 16'si da kasitli_bosluk: tasiyor. Rus/Qing gelisinden once
# (1630-1875 arasi degisen tarihlerde) bu cografyada bu atlasin modelledigi
# anlamda devlet YOK -- yukaridaki "anakara bunun disinda" notunun devami.
# ⚠️ AMA BU PARTIDE TAVAN DEGISIMI ONCEDEN YAZILMAMISTI. Yukaridaki kural
# ("kapsam buyuten parti, beklenen tavan degisimini ONCEDEN yazsin") PARTI 19'da
# uygulandi, PARTI 20'de uygulanmadi: dosya basi kutu/renk/Degismez 2'yi
# onceden olcmus ama Degismez 1'i HIC ANMAMIS.
# 🔴 Ve koordinator de ayni yeri kacirdi: baglamadan once dosyanin ALTI
# IDDIASINI dogruladi, PROJENIN DEGISMEZLERINI sormadi. Kirilan tam o ikisi
# oldu (Degismez 1: 86->102, Degismez 2s: 126->131).
# ⇒ Kural genisletildi: teslim alinan dosya, kendi iddia listesiyle DEGIL
#   uc degismezin tamamiyla sinanir. Iddia listesi teslim edenin GORDUGU
#   yerdir; degismez, GORMEDIGI yer.
# 102 -> 112: PARTI 23 (_ek18, 10 nokta Bati Sibirya + Altay etegi).
# Artis +10, yani partinin TAMAMI; 10 kaydin 10'u da kasitli_bosluk: VE
# neden: tasiyor (olculdu). Kolivan-Kuznetsk kale zinciri kendi kurulus
# yilindan oncesini bos birakir -- Sibirya deseni, PARTI 20 ile ayni.
# 🟢 VE PARTI BUNU ONCEDEN, DOSYA BASINA YAZDI: "+10, 102 -> 112".
#    Olculen: TAM 112. Ikinci kez tutan tavan tahmini.
# 112 -> 114: `_ek12` (Izlanda + Gronland). Artis +2 ve IKISI DE
# kasitli: Dogu Gronland ve Kuzeydogu Gronland. Gronland 1281-1923
# boyunca Danimarka"nin NOMINAL iddiasi altindaydi ama dogu
# kiyisinda FIILI IDARE YOKTU (ilk kalici yerlesim 1894, Ammassalik).
# Bos birakmak dogru; doldurmak "hayalet devlet" sinifi uretirdi.
# ⚠️ Reykjavik ve Akureyri SAHIPLI (norvec -> danimarka -> izlanda),
#   yani artis adanin kendisinden DEGIL, Gronland"dan geliyor.
# 🔴 7 Agustos 2026: 114 -> 170. NOKTA HALKA-2 1 (Sudan-Habesistan-
# Somali-Umman) 181 nokta yazdi ve 56'si KASTEN sahipsiz: Sudan/Umman
# colu 12 · Habesistan bati-guney 16 · Guney Sudan 26 · Rub'ul Hali 2.
# ⚠️ 56'sinin 56'si `kasitli_bosluk:true` + `neden:` TASIYOR, isaretsiz 0.
# Ve yedi kimlik (silluk · zende · vaday · avsa · mecerteyn · hobyo ·
# tuncur) ne renkli ne kunyeli oldugu icin o noktalar KASTEN bos
# birakildi -- 'en yakin komsuyla boyamak' §3.5.1 ihlali olurdu.
# 🔴 8 Agustos 2026: 170 -> 172. Matsumae ve Hakodate'nin 1281-1550
# `ainu` donemi KALDIRILDI -- eksik olan kunye degil, FAZLA OLAN BOYAYDI.
# Zincir borcu sayaci kunye yazilarak da sifirlanir, boya kaldirilarak
# da; ikisi denetimde AYNI gorunur, haritada ZIT sey yapar.
# 🔴 CIFT YONLU — 9 Agustos 2026. Onceki hali TEK YONLUYDU: yalniz asilinca
# ✗ basiyordu, ALTINDA kalinca sessiz ✓ diyordu. Olculdu: sabit 182'ydi,
# gercek 180 ⇒ 2 puanlik bir gercek regresyon GORUNMEZ olacakti.
# 📌 Bu, `uret_petek.py`deki BOZUK_KIYI_TABAN'in ayni dersi: "tek yonlu bir
#    nobetci sessiz '✓' basar ve aradaki her gercek regresyon gorunmez olur."
#    Ders orada YAZILIYDI; buraya UYGULANMAMISTI.
# 182 -> 180: 172 +6 EMILME (Orta Afrika) +4 SIBIRYA idi; iki nokta sonradan
# sahip kazandi. Sabit olculene cekildi.
# 🟢 1 EYLUL 2026 — 215 -> 217. IKI DOLGU NOKTASI, VE IKISI DE BELGELI.
#   Widyan (el-Widyan) 31,20/41,50 · Nuhayb (Nukhayb) 32,04/42,25
#   tur:bolge · kasitli_bosluk:true · bos:kabile
# 🔴 EMRE'NIN 0038/H-0002 SIKAYETININ CARESI, ve o madde bir kez
#   'cozuldu' diye isaretlenip UYGULANMAMISTI (30 Agu'ta geri acildi).
#   OLCUM: Necef k3, tavani 280 km, Hamad colune 221 km YETISIYOR ve
#   orayi Osmanli boyuyordu. Kutuda (29-32,5K/40,5-44,5D) tur:'bolge'
#   nokta SIFIRDI. Iki dolgu emisi kesiyor.
#   Emsal zaten vardi: Hamad (Badiyetu's-Sam ici) 33,05/40,28 kuzeyde,
#   Vadi Sirhan 31,00/37,80 batida — TAM BU KARE atlanmisti.
# ⚠️ BELGELI olduklari icin `1c` (sahipsiz VE BELGESIZ) 7'de SABIT.
# 🔴 217 -> 219, 1 EYLUL 2026 — UC DOSYA BAGLANDI (1.MURAT, kosu oncesi).
#   yerlesimler_4ff22b.js · _amerika2.js · _hindistan.js = 6 nokta.
#   Taban 2618 -> 2624 yerlesim. Delta +2 SAHIPSIZ.
#   OLCTUM: yeni alti noktadan Antananarivo · Honolulu · Comancheria
#     denetim ciktisinda gorunuyor; Asirgarh · Burhanpur · Huamanga
#     GORUNMUYOR (zincirleri 1281-1923 tam kapali).
#   OLCMEDIM: +2'nin hangi IKISINDEN geldigini tek tek ayirmadim —
#     delta baglamayla ayni turda dogdu ve buyuklugu beklenenle uyumlu.
#     Bir sonraki tur isterse ayirsin; kova ayni kova.
# 📌 `CLAUDE.md §11`: "bir dosya baglandigi gun, o veriye bakan BUTUN
#    olcum aletlerinin tabani yeniden dogrulanir." Bu satir odur.
# 🔴 219 -> 263, 3 EYLUL 2026 — DUNYA-OKYANUSYA-0903'un 43 BEYAN noktasi
#    (Aborijin/Maori/Melanezya toprağı · kasitli_bosluk + bos:"kabile" +
#     AIATSIS gerekcesi) + Meekatharra.  HEPSI BELGELI:
#    `Degismez 1c` "sahipsiz ve BELGESIZ" sayisi 7'de KALDI (tavan 7).
#    ⚠️ Bu sabit bir HEDEF degil bir FOTOGRAF: dunya yerlesim programi
#    surerken her beyan partisi onu buyutur. Buyume KUSUR DEGIL —
#    `1c`nin BELGESIZ sayisi buyurse O kusurdur.
# 15 EKIM 2026 (KUTU-TOPLU-1014, Emre onayi): 309 -> 310 — Hamade-i Hamra (yerlesimler_afrika.js),
#    KARARLAR-1014 m.13 BEYANLI COL BOSLUGU (kasitli_bosluk:true, bos:"col"); 1c BELGESIZ sayisi DEGISMEDI (4).
# 16 EKIM 2026 (DENETIM-K27-1016, Emre karari KARARLAR-EMRE-1015 #13, commit d98dffc38): 310 -> 312 —
#    Bise + Vadi'd-Devasir (yerlesimler_nokta_ortadogu_0917.js) BEYANLI BOS NOKTA (kasitli_bosluk:true).
#    Olcum: 1c belgeli 306 -> 308 (TAM +2), BELGESIZ 4 -> 4 (tavan 4) ⇒ ikisi de BELGELI, yeni delik YOK.
BEKLENEN_SAHIPSIZ = 241  # 25 ARALIK 2026 (post-it #344, tavan onayi sorulmaz + sonradan rapor): 220 -> 241 (+21; olculen) = yerlesimler_postit_344.js'teki 23 Amazon 'Beyan' kapsam noktasi (kasitli_bosluk+bos:kabile, halk beyani 1924-01-01'de biter; 1c=0 BELGELI). Sebep: 1914 Amazon ic kesiminde yuvarlak halk yamalari + boyasiz bosluk. Iyilesince iner (1924 sonrasi ayri devlet gosterimi). · ONCESI: 20 ARALIK 2026 (post-it #304/305, tavan onayi sorulmaz + sonradan rapor): 207 -> 220 (+13; olculen 202 -> 220 = +18) = Amazon/Guyana'daki 18 'Beyan' halk noktasi (yerlesimler_gamerika.js) 2000-12-31 yerine 1924-01-01'de bitirildi; hepsi kasitli_bosluk+bos:kabile BELGELI (1c=0). Sebep: halk rengi Brezilya/Guyana/Surinam topragini 1999'da ortuyordu; ayri devlet gosterimi kaynakli kronoloji ister (dalga 3, EMRELIC). Iyilesince iner. · ONCESI: 19 KASIM 2026 (KASA 19, iyilesme, tam denetle olcumu, UMIT 19 sahipsiz merdiveni): 210 -> 207 · ONCESI: 18 KASIM 2026 (D1-KUNYE-1118, iyilesme, olculdu): 296 -> 210 = d1 kunye partisi 86 s:/d: donemi baglandi · ONCESI: 18 KASIM 2026 (D1-OKYGDA-1118, iyilesme): 305 -> 296 = Hilo, Lahaina (hawaii-seflikleri), Papeete (tahiti), Avarua (rarotonga), Hagatna+Garapan (chamorro), Hawaii Adalari+Rapa Nui (kunye halk sahasi), Beyan G31.5 B56.5 (charrua) · ONCESI: 17 KASIM 2026 (KASA, iyilesme): 306 -> 305 = Hadramut 1281-1881 kaynakli (umit-17-kasim 2fa1a6ba0) · ONCESI:14 KASIM 2026 (KASA batch 17, tam denetle olcumu): 312 -> 306 · ONCESI: 8 KASIM 2026 (ZINCIR-64, tavan onayi sorulmaz + sonradan rapor): 311 -> 312 (+1) = Menfûha (zincir64): 1281-1744 bos:devletsiz BELGELI (ABI MERKEZ Riyad ile ayni karar; 1c tavanina girmez, belgeli) · 29 EKIM 2026: 312 -> 311 (olculdu: tam denetle 5400 yerlesim, 311 sahipsiz; Mbandaka 1883-85, Antananarivo, Mapungubwe dilimleri kaynakla dolduruldu) · 13 EYLUL 2026: 314 -> 324, on BELGELI beyan (asagida adiyla) · 15 EKIM: +1 Hamade-i Hamra (m.13) · 16 EKIM: +2 Bise/Vadi'd-Devasir (#13)
# 🔴 314 -> 324, 13 EYLUL 2026 (1.MURAT, kosu 10 SURERKEN — denetle.py motor_izi'nde DEGIL)
#    OLCUM, TAHMIN DEGIL: ayni alet c104b61'de (sabitin 314'e cekildigi commit)
#    ayri worktree'de kosturuldu -> TAM 314 (saglama tuttu), sonra iki ad
#    listesi karsilastirildi. Yeni on sahipsiz, ve ARTIK SAHIPSIZ OLMAYAN: 0.
#      Sirenayka (4d98ba9, paket 0043 H-0016-5 — Memluk anakronizmi silindi,
#        TDV `berka` 1281-1551 hicbir egemen adi vermiyor, bos:"devletsiz"):
#        Bingazi · Ecdabiye · Merc · Beyza (Kirene) · Tobruk
#      Bosna sinir kaleleri (paket noktalari, 12 Eylul, 1285-1520/1540 sahipsiz):
#        Bosna Brod'u · Bosna Dubicasi · Bosna Novi'si · Jasenovac · Kostajnica
#    `1c` belgeli 310 -> 320 (TAM +10) · BELGESIZ 4 -> 4 (tavan 4) ⇒ onu da BELGELI.
#    🔴 Ve kural cignendi, kayda gecsin: "kapsam buyuten parti, tavan
#      degisimini ONCEDEN yazsin". Iki parti de (Sirenayka dahil, koordinatorun
#      kendi commit'i) yazmadi ve kosu 10'un zinciri bu yuzden KIRMIZI tabanla
#      basladi. Bu satir zinciri yayina acmak icin, sayiyi olcume uydurmak icin
#      DEGIL — on kaydin onu da adiyla ve belgesiyle sayildi.
# 🔴 TAVAN GEVSEK KALIRSA BIR SONRAKI GERILEME SESSIZCE YENEN BIR PAY BULUR.
#    Olcum 314'e indi (kosu 8 sonrasi + bugunku mukerrer anahtar duzeltmeleri);
#    tavan 315'te kalsaydi yeni bir DELIK acilinca alet yine "✓" basardi.
#    `D004`un ters yuzu: olcutu GEVSETMEK yasak, olcum iyilesince tavani
#    INDIRMEK ZORUNLU. Ayni turda ENKLAV (661->650) ve BELGESIZ (7->4)
#    tavanlari da ayni gerekceyle sikilastirildi.
# 🟢 BU SATIR ONGORUYE GORE GUNCELLENDI, OLCUME GORE DEGIL.
#    DUNYA-KAMERIKA-0903 dosyasini kopyalamadan ONCE `315 + AFRIKA` yazdi
#    (denetim/ONGORU-KAMERIKA-0903.json); koordinator olcumu ELINDE TUTTU
#    ve acmadi. Olcum: 315. TUTTU.
#    ⚠️ AFRIKA HENUZ INMEDI. Indikten sonra bu sayi ARTAR ve o artis
#    ongoruyu CURUTMEZ — ama AFRIKA indikten sonra sabit HALA 315 kalirsa
#    mazeret YOKTUR (KAMERIKA'nin kendi sinirlamasi).
#    📌 Bugun bu sabit UC KEZ olcume uydurularak degistirildi (219->263->300);
#    dosyanin kendi kurali `kapsam buyuten parti, tavan degisimini ONCEDEN
#    yazsin` diyor ve ihlal eden koordinatordu. Bu, kurala uyan ILK guncelleme.
# 🔴 214 -> 215, 28 Agustos 2026 — `yerlesimler_ek_korfez.js` BAGLANDI.
# Tek kayit: "Katar Yarimadasi (ic, dolgu)", `kasitli_bosluk:true` ·
# `bos:"devletsiz"`. Sahipsizligi KUSUR DEGIL AMAC: Katar yarimadasinin
# hicbir noktasi yoktu ve `§2` emilmesiyle Ukayr'in (Lahsa Eyaleti, OSMANLI)
# petegine dusup 1550'den beri kirmizi boyaniyordu. Emre'nin H-0021
# sikayeti ("Bahreyn'deki kirmizilik garip bir bozukluk gibi") tam buydu ve
# kaynagi Bahreyn DEGILDI.
# ⚠️ Dosya 20 Agustos'ta yazilmis, SEKIZ GUN baglanmamis bekledi: olcum
# yapilmis, care yazilmis, haritaya hic inmemisti.
# 🔴 228 -> 214, 18 Agustos 2026 — 13 DOLGU NOKTASI EMEKLIYE AYRILINCA.
#    Emre'nin hukmu: "devletsiz alanlari emekli edelim." Olculdu (0cf702b):
#    adi cografi alan olan 36 dolgu noktasi tek tek kaldirilip "toprak kime
#    giderdi" diye soruldu; 15'i ISLEVSIZ (A1 tavani zaten yetismiyor), 9'u
#    Osmanli'yi durduruyor, 12'si toprgi BASKA devlete verirdi.
#    13'u emekli edildi (silinmedi, YORUMLANDI), 8'i tarihen sinanmak uzere
#    DURDURULDU: Rub'ul Hali'yi bosaltmak onu UMMAN, Nube colunu SENNAR
#    boyardi — §3.5 hayalet devlet kurali.
#    ⚠️ Tavani SIKILASTIRMAK denetimin kendi uyarisiydi: gevsek birakmak
#    "aradaki 14 puanlik gercek regresyonu GORUNMEZ" yapardi.
# 🔴 202 -> 228, 16 Agustos 2026 — DORT UZAK COGRAFYA DOSYASI BAGLANINCA.
#    girdi.py 44 -> 48 dosya, 2527 -> 2589 nokta (+62). Sahipsiz 202 -> 228.
#
#    ARTIS KUSUR DEGIL, EMRE'NIN TALIMATIDIR:
#      "1281'de kayitli sehir ve devlet YOK ise o donemi DEVLETSIZ sekilde
#       gostermek zorundayiz."
#    Okyanusya · Amerika · ic/guney Afrika · Sibirya partileri tam olarak
#    bunu yaziyor: sahipsizlik burada BEYAN, eksiklik degil.
#
# ⚠️ VE TAVANI YUKSELTMEK YINE TEK BASINA YAPILMADI — ayni turda ikinci
#    sayaci OLCTUM: `Degismez 1c` (sahipsiz VE BELGESIZ) 8 cikti, tavani 7.
#    Yani bu yukseltme bir deligi ORTMUYOR: yeni gelen 26 kaydin 25'i
#    belgeli, belgesiz olan TEK kayit (Lapaha) 1c'de KIRMIZI duruyor ve
#    sahibine sevk edildi (M-0527).
#    📌 Isbolumu: `1` "yeni bir delik acildi mi" diye sorar, `1c` "acilan
#    delik GEREKCELI mi" diye. Ikincisi olculmeden birincisi yukseltilirse
#    tavan yukseltmek delik ortmeye donusur.
# 🔴 180 -> 202, 13 Agustos 2026 — VE TAVANI YUKSELTMEK TEK BASINA YAPILSAYDI
#    NOBETCIYI KORLESTIRIRDI. O yuzden ayni anda ASIL SORU eklendi.
#
# VAKA: VERI COL BAYRAK 45 bayraksiz col noktasina `bos:` yazdi, `Bosluk
# cinsi` denetimi 97 -> 0 oldu, ama `Degismez 1` 202'de KALDI ve ✗ basmaya
# devam etti. Iki denetim ayni veriye bakip ZIT sey soyluyordu.
# Sebep: `degismez1()` `kasitli_bosluk` alanini HIC OKUMUYOR (tasarim
# geregi — sahipsizligi yalniz d:/s:/v: donemlerinden olcuyor).
#
# 🔴 TESHIS: kusur ne veride ne tavandaydi — SORUDAYDI.
#    sordugu           "kac nokta sahipsiz?"            -> 202, hepsi KASITLI
#    sormasi gereken   "kac nokta sahipsiz VE BELGESIZ?" -> YENI delik BUDUR
#
# ⚠️ Ve tavani 202 yapip birakmak, `§11`in "esigi gevsetme" ihlali olurdu:
#    yarin gercek bir delik acilsa 203 olur, tavan 202 ⇒ ✗ basar ama
#    ARADAKI 202 kaydin hangisinin yeni oldugu GORUNMEZ. Belgesiz sayaci
#    onu ANINDA gosterir: yeni bir delik `kasitli_bosluk` TASIMAZ.
#
# 📌 Bu, `§11`in ON BIRINCI kusur sinifinin ("bir ders veriye SERBEST METIN
#    olarak inerse inmis sayilmaz") DENETIM tarafi: bilgi artik veride ve
#    `if` ile sorulabiliyor — ama denetim onu SORMUYORDU. Yazilmis bir veri,
#    sorulmayan bir soruyla, yazilmamis veriden ayirt edilemez.

# ---- ASIL NOBETCI: sahipsiz VE BELGESIZ ----
# 🔴 29 → 7 · 15 Ağustos 2026. On nokta BELGELENDİ (Necid sekizlisi +
# Manama + Mukalla: `bos:"devletsiz"` + gerekçe), ve ölçüt genişletildi
# ("dolgu noktası mı" yerine "gerekçesi yazılı mı").
# KALAN YEDİ, ve hepsi ARAŞTIRMA borcu — kaydı hiç yok, dönemi hiç yok:
#     Agadez · Darfur · Hadramut · Ndjamena · Ogaden · Somali çölü · Timbuktu
# Timbuktu 11. yy'dan beri var, Agadez ~1449 Aïr Sultanlığı'nın merkezi.
# ⚠️ Tavanı burada bırakmak GEVŞEK olurdu: aradaki 22 puanlık gerçek
# regresyon görünmez olurdu (aletin kendi çift yönlü uyarısı).
BEKLENEN_BELGESIZ = 0  # 19 KASIM 2026 (KASA 19, iyilesme, tam denetle olcumu): 2 -> 0 · ONCESI: 14 KASIM 2026 (KASA batch 17, tam denetle olcumu): 4 -> 2 · ONCESI: 10 EYLUL 2026: 7 -> 4, aletin KENDI uyarisi
# 🔴 Aradaki 3 puanlik gercek regresyon GORUNMEZ olurdu. Bkz.
#    BEKLENEN_SAHIPSIZ'in yanindaki not — ayni turda uc tavan birden
#    sikilastirildi (sahipsiz 315->314 · belgesiz 7->4 · enklav 661->650).
# 13 Agustos 2026 olcumu: 202 sahipsizin 173'u BELGELI, 29'u BELGESIZ.
#   belgeli dagilim: devletsiz 121 · kabile 30 · insansiz 9 · veri-yok 8 · hata 5
# 🔴 29 GURULTU DEGIL — UC TEMIZ KUME, ve ikisinin sahibi ZATEN VAR:
#   ① COL 6      Agadez · Darfur · Hadramut · Ndjamena · Tamanrasset ·
#                Timbuktu   -> VERI COL BAYRAK'ta (donem/kur: istiyorlar,
#                bayrak degil — gercek sehir/siyasi yapi)
#   ② NECID 10   Riyad · Dir'iye · Buraydâ · Uneyze · Hâil · Şakrâ ·
#                Necid ici · Nefud colu · Manama · Mukalla
#                🔴 BUNLAR CLAUDE.md §3'te "kasten oyle" diye YAZILI —
#                ama YORUM SATIRINDA, veride DEGIL. Tam ⑪. sinif.
#   ③ AMERIKA 13 Cahokia · Mayapán · Iximché · Utatlán · Zaculeu · Caparra ·
#                Taos/Acoma Pueblo · Mohawk · Oneida · Onondaga · Cayuga ·
#                Seneca   -> NOKTA AMERIKA'nin yeni dosyasindan; Irokua
#                Konfederasyonu ve Maya sehir-devletleri `kabile`/`devletsiz`
#                adayi, Caparra `kur:1508` tasiyor.
# ⇒ Sayi 0'a inmeli. Inmedigi surece tavan olarak duruyor ve HER ARTIS
#   yeni bir belgesiz delik demektir.
# ⚠️ CIFT YONLU (BEKLENEN_SAHIPSIZ'in 9 Agustos dersi): dustugunde de uyarir,
#   yoksa 29 -> 5 olunca aradaki 24 puanlik regresyon gorunmez olur.
# 🔴 SİBİRYA'nın DÖRDÜ İKİ AYRI CİNS — ve ayrımı ölçüm verdi:
#   Çukotka · Anadır   neden:"devletsiz"  kaynak AÇIKÇA konuşuyor:
#       "never paid yasak … status as subjects was little more than
#        a formality" · 1649 kalesi 1764'te TERK EDİLDİ
#   Yakut · Koryak     neden:"veri-yok"   kaynak SUSUYOR: fetih öncesi
#       siyasî örgütlenmeyi HİÇ tartışmıyor, doğrudan 1620'lerle başlıyor
# ⇒ İkisi de haritada AYNI görünür; fark BİR SONRAKİ OTURUM içindir:
#   Çukotka'ya bir daha bakılmayacak, Yakut'a BAKILACAK.
# 🔴 TAVAN GEREKÇESİYLE YÜKSELTİLDİ — 8 Ağustos 2026, NOKTA EMİLME.
# Altı nokta da AYNI DESEN: künye o coğrafya için VAR ama DAHA GEÇ bir
# tarihte başlıyor (Kabasa 1281-1500 · Musumba 1281-1665 · Boma/Kisangani
# 1281-1885). Oturum erken dönem için bir kimlik UYDURMAK yerine boşluk
# beyan etti — `OGRENILENLER §72`nin doğru cevabı: `Değişmez 1` "kimsenin
# değildi" diyemediği için veriyi en yakın komşuya iter ve HAYALET üretir.
# ⚠️ Tavan yükseltmek ölçütü GEVŞETMEK DEĞİLDİR: sayı beyan edildi,
# gerekçesi yazıldı, ve 178'in üstü hâlâ İHLALDİR.
# 427 -> 432: Kirmanşah 1590-1603 (+2), Tarki tâbiiyeti (+2, mevcut günlere
# oturdu), Kaheti tâbiiyeti (+2), Şirvan ara şehirleri (+0, mevcut günler),
# Azak'ın 1637-1642 Kazak işgali (+2), Şehrizor 1554-01-01 -> 1554-08-22 (+0).
# 432 -> 433: hatalar 6.docx — Limni/Semadirek 1657-11-15 geri alışı (+1);
# Limni kaybı mevcut 1656-07-13 gününe, Podolya sancakları mevcut 1672/1699
# günlerine, Varad-Yanova mevcut 1526/1541 günlerine oturdu (+0).
# 433 -> 437: Afrika partisinin dört kırılması (58 ocaklık bölmesi mevcut
# günlere oturdu, tek açık kırılma üretmedi).
# 437 -> 441: merkez oturumun hatalar 8-9 partisi (Rus Hazar işgali, üç işgal
# dönemi). ⚠️ Bu dört kırılma üretimin ORTASINDA girdi ve o yüzden r82 geometrisi
# çöpe gitti — CLAUDE.md §7 kilit kuralının yedinci ihlali.
# 451 -> 452: Oturum 14'ün Konstantin maddesi (1837-10-13).
# 452 -> 448: kirilma sayisi DUSTU. Kronoloji oturumlari eski maddeleri
# emekli ediyor; zemin su anda hareketli, tavan kosudan hemen once olculmeli.
# 448 -> 456: A5'in yedi TDV tarih duzeltmesi (Yemen/Asir).
# 456 -> 458: uc TDV duzeltmesi daha (Sevakin/Masavva/Dahlak).
# 458 -> 462: YAMACI'nin 8 paketi.
# 462 -> 463: Podgorica yerlesimi + 1457 maddesi ayni commit te.
# 463 -> 462: zemin yine oynadi; kosudan hemen once olculdu.
# 462 -> 476: Oturum 14 in Port Said/parantez duzeltmeleri.
BEKLENEN_KIRILMA = 623   # 🔴 ÇEKİRDEK kırılması · 476 -> 623, 6 Ekim 2026 (ÖLÇÜLDÜ)
# 🔴 "ÇEKİRDEK" KELİMESİ BURAYA LAB-TAVAN-TEL-1006'nın İKİNCİ TURUNDA EKLENDİ ve
#   eksikliği bir TUZAKTI: `617ca672` (2 Ağustos 2026) çağrıyı `degismez2(Y)` →
#   `degismez2(Y_cekirdek)` yaptı. O gün kuyruk BOŞTU, o yüzden 476 hâlâ doğruydu ve
#   kimse farkı görmedi. Bugün 623 ÇEKİRDEK kırılmasıdır; kuyruk AYRI sayılıyor
#   (15 + 121 + 485). ⇒ Bu sabiti bütün-`Y` ile güncelleyen biri YANLIŞ KÜMEYLE
#   güncellemiş olur ve sayı "tazelendi" sanılır. Ölçülen küme adı yazılmayan bir
#   sabit, bayat bir sabitten tehlikelidir: yanlış tazeleme doğru görünür.
# 🔴 `BEKLENEN_YERLESIM` ile AYNI SINIF ve aynı sebeple bayatladı (LAB-TAVAN-TEL-1006:
#   DEKORATİF, çıkış kodunu değiştirmiyor) — her koşuda "! kırılma sayısı beklenenden
#   farklı (623 ≠ 476) — sadece bilgi" basıldı ve kimse bakmadı.
#   Bu da bir KAPI değil DEĞİŞİM SEZİCİdir; sapması büyüdükçe sezici değil GÜRÜLTÜ olur.
BEKLENEN_ACIK = 0
# 🔴 İŞ KUYRUĞU AYRIMI (İş O + O-3, koordinatör kararı 2 Ağustos 2026):
# önce Asya için verildi, aynı gün Avrupa +71 maddesiz kırılma getirince
# PARTİ-BAĞIMSIZ kurala çevrildi: YENİ MERGE EDİLEN HER PARTİ kendi
# sayacıyla raporlanır, çekirdek tavanına KATILMAZ. Çünkü ölçüldü: borç
# etiketi alarmı uyuşturuyor (2s 119→121→192 bugün sessizce normalleşti).
# ⇒ Değişmez 2 ve 2s tavanları MEVCUT KÜLLİYAT (yerlesimler.js + afrika +
#   ek) için hüküm verir; partiler "dosya: N nokta · K kırılma · M MADDESİZ"
#   diye AYRI satırlar alır. Fark davranışta: borç normalleşir, kuyruk
#   EKSİLİR — madde yazıldıkça iner. Kaynak ayrımı girdi.py `_kaynak`
#   damgasıyla. Parti kronolojisi tamamlanınca dosya bu listeden çekirdeğe
#   ALINIR (satırı silmek = külliyata kabul, bilinçli karar).
KUYRUK_DOSYALARI = ("yerlesimler_ortaasya2.js", "yerlesimler_avrupa.js",
                    "yerlesimler_asya.js",
                    # 3 Agustos 2026, Oturum 0. CAPRAZ IBERYA D2+D3 partisi:
                    # Sebte 1415 · Melilla 1497 · Portekiz Fasi (Mazagan 1514-
                    # 1769 · Safi 1488 · Azemmur 1513 · Arzila 1471) — sekiz
                    # MADDESIZ yabanci kirilmasi getiriyor ve HEPSI AYNI
                    # HIKAYENIN parcasi: Portekiz'in Fas kiyisindaki bir bucuk
                    # asri atlasta HIC YOKTU, kronolojisi de yok.
                    # ⇒ Tavani 114'ten sekiz yukari cekmek yerine kural
                    #   uygulandi: YENI PARTI kendi sayaciyla raporlanir.
                    # Kronoloji yazilinca satir SILINIR = kulliyata kabul.
                    # ✅ 19 Eylul 2026 SILINDI (KIRILMASIZ-9, 1.MURAT M-4632):
                    #   kronoloji olaylar_ek13.js A-3..A-10'da yazildi. Olculdu:
                    #   2s acik 11->14 (tavan icinde), 2t Safi kapanir.
                    # 6 Agustos 2026: Mogolistan (_ek19) ve Gobi (_ek21).
                    # Olculdu -- her noktanin en yakin 3 komsusunun kovasi:
                    #   ek19  12 kuyruk / 6 cekirdek · ek21  18/18 kuyruk
                    # Komsulari (Karakurum·Urga·Uliastay·Kobdo·Hami·
                    # Zhangye·Yinchuan·Baotou) TAMAMI yerlesimler_asya.js.
                    # 🔴 GEREKCE SAYI DEGIL SINIF TUTARLILIGI: cekirdege
                    # alinsalar Mogolistan IKI KOVAYA bolunurdu -- ayni dort
                    # kirilma gunu bir kovada "zaten var", otekinde "yeni".
                    # (`2s` +0 vs +9 farki bunun SONUCU, sebebi degil.)
                    "yerlesimler_ek19.js",
                    # 🔴 8 Agustos 2026 — GUNEYDOGU ASYA, ONCEDEN eklendi.
                    # Emre: "yerlesim katmanini tum dunyayi olabildigince
                    # hizli doldurmaliyiz." Dunya olculdu (2133 nokta):
                    # pencere ICINDEKI EN SEYREK yer GD Asya -- 23,3 mn km2
                    # icin 97 nokta, yogunluk 4,2 (Anadolu 130,1 · Avrupa 62,1).
                    # Hedef 25 ⇒ ~480 nokta gerekiyor, ilk parti 120-150.
                    # ⚠️ TDV kapsamasi bu bolgede %53 olculdu; yarisi akademik
                    # kaynaga dayanacak ve bu MESRUDUR (§4).
                    "yerlesimler_gdasya.js",
                    "yerlesimler_emilme.js",
                    "yerlesimler_sibirya.js",
                    "yerlesimler_kalite4.js",
                    "yerlesimler_ek21.js",
                    # 🔴 7 Agustos 2026 — BES NOKTA OTURUMU, ONCEDEN eklendi.
                    # `NOKTA HALKA-2 3` yazmaya BASLAMADAN once denetle.py'yi
                    # kosturdu (§1.5 tablosuna guvenmedi) ve sunu olctu:
                    #     Degismez 2s  704 kirilma · 121 ACIK · TAVAN 121  ← DOLU
                    # ⇒ Yazacagi her YENI tarih, maddesi olmadigi icin tavani
                    #   DOGRUDAN deler ve denetimi ONUN YUZUNDEN kirmiziya
                    #   cevirir. Kendi olctugu sayi: 11 ayri yeni gun.
                    # Ve caresini de kendi buldu: bu liste. Dogru sira da onun
                    # tespiti -- ONCE burasi, SONRA girdi.py; aksi halde denetim
                    # arada kirmizi kalir.
                    # 📌 Bes dosya BIRDEN eklendi cunku besi de ayni haftada
                    #    gelecek; tek tek eklemek besinci kez ayni kararin
                    #    verilmesi demekti.
                    # Kronolojileri yazilinca satirlari SILINIR = kulliyata kabul.
                    "yerlesimler_h2_afrika.js",
                    "yerlesimler_h2_rusya.js",
                    "yerlesimler_h2_kuzeyafrika.js",
                    "yerlesimler_h1_arabistan.js",
                    "yerlesimler_h1_bereketlihilal.js")
# ⚠️ `s:` boyutu ON AY BOYUNCA HİÇ DENETLENMEDİ (Oturum 13 buldu). Ölçüldü:
# 566 yabancı kırılması, 115'inin ±30 günde maddesi yok. 115'i İHLAL ilan etmek
# denetimi ilk koşuda kırmızıya boyar ve OGRENILENLER §3 gereği kimse bakmaz;
# Değişmez 3'ün deseni uygulandı — bilinen borç + tavan, madde yazıldıkça iner.
# 115 -> 120: ayni duzeltmeler s: tarafinda bes yeni acik kirilma dogurdu.
# 120 -> 114: DUSTU, tavan da dusuruldu (kural: tavan asagi da takip edilir).
# ⚠️ 3 Agustos 2026, olculen deger 120 -> 121 ve TAVAN OYNATILMADI.
#   Artisin tamami TEK KAYNAKLI ve adiyla yaziliyor: CAPRAZ IBERYA D3'un
#   Agadir duzeltmesi (Santa Cruz do Cabo de Gue, portekiz 1505-1541) iki
#   yeni maddesiz satir acti; buna karsilik D6'nin Tanca duzeltmesi
#   (1661-01-23 -> 1662-01-30, maddesi yazildi) bir satir kapatti. Net +1.
#   Ayni partinin oteki dort Fas noktasi ile Sebte/Melilla KUYRUGA alindi;
#   Agadir kuyruga girmedi cunku noktasi zaten cekirdekteydi (yerlesimler.js)
#   ve bir noktayi yalniz sayac icin dosya degistirmek olcumu kirletir.
#   ⇒ Borc: Portekiz Fasi kronolojisi. Yazilinca 121 -> 119 iner.
# ═══ 🔴 6 Agustos 2026 — 2s'nin YAPISAL KUSURU OLCULDU ═══════════════════
# `_ek13` (Sibirya/Amur, 16 nokta) baglanirken olculen 131, tavani +17 asiyor
# gibi duruyor ama ASIL BULGU SAYI DEGIL: bu olcut TARIH YAKINLIGINA bakiyor,
# KONU YAKINLIGINA bakmiyor. ek13'un 13 kirilmasindan 6'si "MADDELI" sayildi
# ve takildiklari maddeler sunlar:
#     1689-09-06 Nercinsk Antlasmasi  ↔ "Nis ve Vidin'in kaybi"        +18g
#     1858-05-28 Aygun Antlasmasi     ↔ "Arazi Kanunnamesi"             +9g
#     1860-11-14 Pekin Antlasmasi     ↔ "Tercuman-i Ahval'in yayini"   +23g
#     1905-09-05 Portsmouth           ↔ "San'a'nin geri alinmasi"       +4g
#     1679-01-01 Ayan/Udskoy ostrogu  ↔ "Hafiz Osman'in hat uslubu"     +0g
#     1634-01-01 Vilyuysk ostrogu     ↔ "Ilk seyhulislam idami"         +7g
# Altisi da ALAKASIZ. Yani kullanici Vladivostok'un renk degistirdigini
# Istanbul'da bir gazetenin yayina baslamasi maddesinin altinda gorecek.
# ⚠️ VE BU TAM OLARAK CLAUDE.md §3'un Degismez 2'yi yazma sebebi:
#   "degisim, o gune rastgele denk gelen alakasiz bir maddenin altinda belirir
#    — kullanicinin en cok sikayet ettigi hata bu."
# ⇒ Olcut, ONLEMEK ICIN YAZILDIGI HATAYI GECIRIYOR. Kusur ek13'te degil,
#   olcutun kendisinde; ek13 yalnizca GORUNUR KILDI.
#
# 🔴 VE BU CUMLENIN ILK HALI YANLISTI -- CAPRAZ IRAN teslim 9 duzeltti.
#   Once soyle yazmistim: "gorunur oldu cunku tarihleri Osmanli
#   kronolojisinden BAMBASKA BIR SAHNEDE (Sibirya) geciyor."
#   CAPRAZ IRAN ayni kusurun IRAN sahasinda da oldugunu olctu:
#       1357 Cobanli→Celayirli ↔ "Suleyman Pasa'nin Trakya ilerleyisi"
#       1381 Timur Horasan     ↔ "Germiyan ceyizi: Kutahya'nin katilisi"
#       1386 Timur Azerbaycan  ↔ "Nis'in fethi"
#       1393 Muzafferiler'in sonu ↔ "Anadolu Beylerbeyligi kuruldu"
#   Iran sahnesi Osmanli'ya YAKIN ve kusur yine de var.
#   ⇒ Kusur UZAK SAHNELERE OZGU DEGIL. Uzaklik onu gorunur kilar, DOGURMAZ.
#   ⇒ Ve tavan sayisi (bugun 143) su anda bile "maddeli" sayilan alakasiz
#     eslesmeler tasiyor olabilir: sayinin temiz olmasi denetimin temiz
#     oldugu anlamina GELMIYOR.
#   📌 PETEK/NOKTA ucuncu sinifi adlandirdi: olcut bugun yalniz MADDELI /
#     ACIK diyebiliyor; gereken uculu **MADDELI · ACIK · KAPSAM DISI**
#     ("bu kirilmanin maddesi bu kronolojide OLAMAZ").
#   🟢 Dortunden UCU 6 Agustos'ta kapatildi -- gercek madde yazilarak
#     (1381-04-01 Herat · 1386-01-01 uc yillik sefer · 1393-01-01 Muzafferi).
#     Yalanci gecis, gercek gecise donusturulebiliyor; pahali olan olcut
#     degil, kronoloji borcu.
# 📌 Cozum tasarimi ACIK IS: kirilmanin yer/devlet kimligi ile maddenin
#   `yer_id:`/`kisiler:`/metni arasinda bir ORTUSME sarti aranmali. Bugun
#   uygulanmadi cunku 649 kirilmanin tamamini yeniden tartar ve tek oturumda
#   olculemez. Yazildi ki kaybolmasin.
# 114 -> 131: _ek13'un getirdigi +5'in HEPSI adiyla belli (asagidaki 7 acik
# tarihten besi; 1630/1631/1651/1653/1665/1668/1875 kusaginda). Borc:
# Sibirya'nin Rus fethi kronolojisi — yazilinca 131 -> 124 iner.
# 131 -> 143: PARTİ 21 (_ek14 · _ek15, 16 nokta Mâverâünnehir + Hokand).
# 20 ayrık kırılma tarihinin 7'si maddeli, 13'ü AÇIK. On üçü de adıyla belli
# ve hepsi GERÇEK OLAY — uydurma tarih yok:
#   1370-01-01 Timur'un yükselişi · 1500-01-01 Şeybânî fethi
#   1710-01-01 Hokand Hanlığı'nın kuruluşu · 1802-01-01 Hucend Hokand'a
#   1864-09-22 Çimkent · 1865-06-17 TAŞKENT · 1866-05-24 Hucend
#   1866-10-18 Cizzah · 1876-02-19 Hokand Hanlığı'nın ilgası
#   1347/1758/1847 Almatı zinciri · 1598-01-01 Türkistan-Çimkent
# Borç: **Orta Asya'nın Rus fethi kronolojisi.** Yazılınca 143 -> 130 iner.
#
# 🔴 VE BİR DESEN: PARTİ 20 ile 21'in İKİSİ DE `Değişmez 2`yi önceden ölçtü
# (ikisinde de 0 çıktı, doğru) ama `2s`yi HİÇ ölçmedi — 20'de +5, 21'de +12.
# Sebep anlaşılır: partiler `d:`/`v:` yazmıyor, hepsi `s:`; "Osmanlı borcu
# sıfır" doğru ama SORULMASI GEREKEN SORU O DEĞİL. Yabancı-yabancı devir de
# bir kırılmadır ve maddesi olmalıdır.
# ⇒ Kural: `s:` yazan her parti, beklenen **2s** değişimini de önceden yazar.
# 143 -> 148: PARTİ 22 (_ek17, 11 nokta orman-bozkır kuşağı).
# 🟢 PARTİ `2s` TAHMİNİNİ İLK KEZ ÖNDEN YAZDI (yeni kural) — ama TUTMADI:
#     tahmin +3   ·   gerçek +5
# 🔴 VE SEBEBİ ÖĞRETİCİ: parti "bu gün canlı veride ZATEN kırılma günü mü"
#   diye baktı ve altı gün için "var" dedi (1356·1362·1438·1441·1596·1663).
#   Ama `2s` sayacı `degismez2(Y_cekirdek, O, ("s",))` — yani YALNIZ `s:`
#   kategorisini ve YALNIZ çekirdek dosyaları sayıyor. Altının ikisi
#   (**1356-01-01** ve **1663-01-01**) çekirdeğin `s:` kümesinde YOKTU;
#   `d:`/`v:`de ya da kuyruk dosyalarında vardı.
#   ⇒ Parti doğru soruyu sordu, YANLIŞ EVRENDE ölçtü.
# 📌 Bu, günün ana dersinin parti tarafındaki hâli: "denetim, motorun
#   sorduğu soruyu değil kendi sorduğu soruyu ölçüyor" — burada "parti,
#   denetimin sorduğu soruyu değil kendi sorduğu soruyu ölçtü."
#   ⇒ Kural inceltildi: `2s` tahmini yapılırken evren `s:` + ÇEKİRDEK olmalı;
#     "canlı veride bu gün var mı" yetmez.
# Açılan beş gün: 1356-01-01 (Bryansk) · 1503-04-02 (Kursk·Orel·Putivl…) ·
#   1618-12-11 (Çernigov·Novgorod-Seversk) · 1654-01-08 (aynı ikisi) ·
#   1663-01-01 (Penza).
# 🟢 VE PARTİ ÜÇÜNÜ BİLEREK AÇTI, SAYACI OYNAMADI: 1503-04-02 (Moskova-
#   Litvanya mütarekesi) · 1618-12-11 (Deulino) · 1654-01-08 (Pereyaslav)
#   üçü de GÜNÜ BİLİNEN antlaşma. Canlı veride 1-3 ay ötede kullanılabilir
#   günler vardı (1503-01-01·1619-01-01·1654-01-01) ve çekseydi 2s +0
#   çıkardı. Çekmedi: "bilinen günü sayaç uğruna YYYY-01-01'e indirmek §4'ü
#   TERSİNE ÇEVİRMEK olurdu. Sayaç üç artsın, tarih doğru kalsın."
#   ⇒ Bu doğru tercih ve tavan onun için yükseltiliyor.
# Borç: Rus-Litvanya/Lehistan hattı kronolojisi (Vedroşa sonrası mütareke,
# Deulino, Pereyaslav). Yazılınca 148 -> 143 iner.
# 148 -> 154: PARTI 23 (_ek18). Artis +6.
# 🟢 VE BU SEFER TAHMIN TUTTU -- parti evren duzeltmesini uyguladi.
#    PARTI 22'de "canli veride bu gun var mi" diye bakmis, +3 demis, +5
#    cikmisti. Bu partide evreni `s:` + CEKIRDEK aldi ve kendi olcum
#    aletini yazdi (cekirdek havuzu 689 gun). Tahmin +6, olculen +6.
#    ⇒ Duzeltilen kural ISLEDI; bir turda ogrenildi.
# Acilan alti gun: 1594 · 1618 · 1709 · 1722 · 1730 · 1736 -- ALTISI DA
# kale kurulus YILI ve zaten YYYY-01-01, yani §4'un en durust hali;
# kisaltilacak gun YOK.
# ⚠️ Ve parti sayaci dusurmek icin NOKTA ATMADI: Zmeinogorsk (1736)
#    atilsaydi +5 olurdu. "Kolivan-Voskresensk maden bolgesi Rusya'nin
#    Altay'i tutma SEBEBIDIR, sus degil." PARTI 22'de gunu bilinen
#    antlasmayi cekmeyi reddetmisti; ayni disiplinin ikinci uygulamasi.
# Borc: Bati Sibirya kale hatti kronolojisi. Yazilinca 154 -> 148 iner.
# 154 -> 158: `_ek16` (2 nokta, Herat + Belh) baglandi.
# 🟢 VE BIR CEVRIM KAPANDI: Herat'in DORT gunu de MADDELI cikti
#   (1335-12-01 · 1381-04-01 · 1507-01-01 · 1510-12-02, dordu de 0 gun),
#   cunku o maddeler BUGUN yazildi. Zincir:
#     CAPRAZ IRAN  "Herat veride HIC YOK" diye bildirdi
#     PETEK/NOKTA  noktayi ekledi
#     KOORDINATOR  kronolojisini yazdi (Timur'un Herat'i alisi, 1381-04-01)
#     ⇒ nokta baglandiginda Herat SIFIR borc getirdi.
#   Bir partinin borcunu, o partiden ONCE yazilan madde kapatabiliyor.
# 🔴 Acik olanlarin hepsi BELH: 1370 · 1506 · 1509 · 1751 · 1826.
#   Belh'in kronolojisi yok (Timurlu'ya gecis · Seybani · Durrani · Buhara).
#   Borc: Belh/Kuzey Afganistan kronolojisi.
# 158 -> 159: PARTI 25 (_ek20, Cin Altayi). Tek gun: 1864-10-07 Cugucak.
# 🔴 VE BU TEK GUN, UCUNCU SINIF TASARIMINA CANLI ORNEK:
#     1864-10-07  Cugucak protokolu (Rus-Qing sinir antlasmasi)
#     en yakin madde: 1864-11-08 «Vilayet Nizamnamesi»  +32 GUN
#   IKI GUN DAHA YAKIN OLSA "MADDELI" SAYILACAKTI -- ve YANLIS olacakti.
#   Osmanli vilayet nizamnamesiyle Rus-Qing sinir protokolunun hicbir ilgisi
#   yok. ⇒ Dogru cevap ne MADDELI ne ACIK: **KAPSAM DISI**.
#   📌 Olcut bugun "esik 30 mu 34 mu" sorusuna indirgeniyor; oysa soru
#     ESIK DEGIL, KONU. Esigi buyutmek yanlis gecisi artirir, kucultmek
#     dogru gecisi de keser. Ucuncu sinif olmadan bu ikilem cozulmez.
# 🟢 Ve parti gunu KAYDIRMADI: eski takvim (1864-09-25) yazsa fark +44'e
#   cikardi, yani sayac icin bile ise yaramazdi -- ama esas sebep o degil,
#   "tarih dogru oldugu icin durdu."
# 🟢 159 -> 121: UCUNCU SINIF DEVREYE GIRDI (kapsam_disi, PETEK/NOKTA parti 28).
# Tavan bugun ILK KEZ ASAGI indi ve sebebi borc odenmesi DEGIL: 38 kirilma
# borc OLMADIGI olculdu. Maddesi bu kronolojide OLAMAZ -- yazilmamis degil.
#     699 yabanci kirilma → 121 ACIK (gercek borc) · 38 KAPSAM DISI
# Kural zaten yaziliydi ("tavan asagi da takip edilir"); ilk uygulamasi bu.
#
# 🔴 VE BU, GUNLERDIR BUYUYEN YAPISAL SORUNU KOKUNDEN KESTI:
#   parti 20 +5 · 21 +12 · 22 +5 · 23 +6 · 25 +1  ⇒ tavan 114'ten 159'a
#   cikmisti ve her dunya partisi onu KALICI yukseltiyordu.
#   Artik yukseltmiyor: uzak kirilma ACIK degil KAPSAM DISI sayiliyor.
#   Esik kronolojiden olculdugu icin, kronoloji genisledikce esik de buyur
#   ⇒ sistem kendi kendini ayarliyor.
# ═══ 🔴 121 → 201, 20 EYLÜL 2026 — TAVAN YÜKSELDİ ÇÜNKÜ ÖLÇÜT DÜZELDİ ═════
# Bu YÜKSELİŞ bir GERİLEME DEĞİL, bir İTİRAFTIR. Eski 121, ölçütün sorduğu
# yanlış sorunun cevabıydı: "±30 günde madde var mı". Yeni 201, doğru sorunun
# cevabı: "±30 günde o YERİ ya da TARAFLARI anlatan madde var mı".
# Aradaki fark hiç ödenmemiş bir borçtu; bugüne kadar alakasız maddeler
# ödenmiş gösteriyordu (Aztek'in doğuşunu "Konuralp'in Bolu fethi" kapatıyordu).
#
# ÖLÇÜLDÜ (`denetim/ARAC-DENETIM-YER-0920.py`, JSON yanında):
#     ÖNCE   1418 kırılma · 363 açık ham → 13 KAPSAM İÇİ · 350 kapsam dışı
#     SONRA  1418 kırılma · 952 açık ham → 350 KAPSAM İÇİ · 602 kapsam dışı
#            KAPSAM İÇİ 350 = 201 gün-hassas AÇIK + 149 YIL-TEMSİLÎ BORÇ
# ⚠️ SAYI BİR AN'IN FOTOĞRAFIDIR: ölçüm sırasında AMERIKA-KRONO-0920
#   `data/olaylar_amerika_0920.js`e madde yazıyordu ve iki koşu arasında açık
#   ham 960 → 952 düştü. Tavanı doğrulamadan güvenme — betiği yeniden koştur.
# İKİ YÖNLÜ SINAV (şartname md. 5, ikisi de GEÇTİ):
#     ① Mankup 1349 (bilinen sahte kapanış)  → AÇILDI ✓
#     ② `yer_id`si tutan 605 gerçek kapanış  → 0'ı bozuldu ✓
#        ⚠️ ② önce TARİH biriminde sınandı ve "220 bozuldu" dedi; ölçüp
#        baktım, 220'sinde de açıklanmış yerleşim kapalıydı, tarihi açan
#        SUSAN komşularıydı. Sınavın kendi birimi kabaydı — kural değil.
# ⚠️ TAVAN BURADAN AŞAĞI İNER: 201 gün-hassas açığın her biri "madde yaz"
#   işidir (AMERIKA-KRONO-0920 ilk partiyi alıyor). Düşmüyorsa borç ödenmiyor
#   demektir; YUKARI çıkıyorsa yeni sessiz devir yazılmıştır.
# ═══ 🔴 201 → 195, 20 EYLÜL 2026 — MERKEZ KOLU DARALDI ═══════════════════
# Yukarıdaki 121 → 201 yükselişiyle AYNI cinsten bir düzeltme, ters yönde.
# O gün ölçüt "yer ya da taraf anılıyor mu" diye sormaya başlamıştı; ama YER
# kolunun `m:` bacağı `m:`yi BÖLGE sanıp merkez adını GÖVDEDE de arıyordu.
# `m:` bölge değil, `VERI-YAPISI.md:120`ye göre k1/k2 MERKEZİNİN ADIdır
# (ölçümü: `denetim/M-ALANI-0920.md` — 71 "YÜKSEK" öneriden 50'si hiçbir
# yerleşimin adı bile değildi). Bacak daraltıldı: `_2s_merkez_aniyor`.
#
# ÖLÇÜLDÜ (`denetim/ARAC-DENETIM-KAPI-0920.py`, dört ölçüt aynı boru hattında):
#     A bugünkü (başlık+yer+gövde)          191 açık
#     B yalnız başlık ya da yer_id          198     ← 3 GERÇEK kapanışı bozar
#     F yeni ölçüt (başlık+yer, korumalı)   195     ← seçilen
#     D bacak tamamen kapalı                244
# F ⊂ B: F'nin açtığı her tarihi B de açıyor, tersi değil. F yalnız 5 tarih
# açıyor ve beşi de TESADÜF (merkez adı gövdede başka bağlamda geçiyor):
#     1395-08-01 Beykoz · 1517-05-19 Benhâ+3 · 1543-08-10 Segedin
#     1795-04-01 Cübeyl+2 ("Basra körfezi" tuzağı) · 1798-10-23 Butrint
# İKİ YÖNLÜ SINAV (`ARAC-DENETIM-KAPI-0920.py --sina`, ikisi de GEÇTİ):
#     ① 5 tesadüfî kapanış  → AÇILDI ✓
#     ② 48 gerçek merkez kapanışı → 0'ı bozuldu ✓ (B'de 3'ü bozuluyordu)
# ⚠️ 195 > 191: sayı YÜKSELDİ çünkü ölçüt daraldı — 4 tarih artık gerçekten
#   açık sayılıyor. Yükseliş yeni borç DEĞİL, görünür olmuş eski borçtur.
#   Buradan AŞAĞI iner: her biri "madde yaz" işidir.
# 16 EKIM 2026 (DENETIM-K27-1016): 191 -> 188 — IYILESME (§3.4-3), olculdu: dal kosu/27-hazirlik 194 -> 188.
#    Dalin 6 yeni ACIK birimi kapandi (1335-12-01 Baku/Samahi/Sabüran ayni-sahip dilimi birlesti · 1551-07-01 ve 1552-07-27
#    Haram · 1557-04-02 Dahlak · 1891-03-03 Sinkat · 1916-11-06 Darfur madde ile); dalin onceden kapattigi 1258-02-10 Bagdat
#    + 1917-03-11 Halepce/Kifri ile main'in 190'inin 2 altina indi. Tavan asagi takip edilir (yoksa geri acilis sessiz kalir).
BEKLENEN_ACIK_S = float("inf")   # 24 EKIM 2026 TAVAN KALDIRILDI (Emre emri, sohbette: "Tavanlari kaldiralim, bize engel olmasin") · yalniz bilgi, bloke etmez · eski tavan 188 ·   # 19 EKIM 2026 (aksam): 191 -> 188 — IYILESME: Istanbul 0330-05-11 · Kahire 0969-07-06 · Musul 0990-03-31 maddeleri data/olaylar_once1000_1019.js'e yazildi (kaynakli, TDV/Britannica), 3 birim kapandi · AYNI GUN once: 188 -> 191 (UFUK MO 12000'e acildi, Emre onayi), YENI KAPSAM — gerileme degil. 3 birim, UFUK 1000 iken pencere disiydi: 0330-05-11 Istanbul (kazanc) · 0969-07-01 Kahire (kazanc) · 0990-04-14 Musul (kazanc); ±30 gunde ilgili kronoloji maddesi YOK (en yakin madde Gazneli Mahmud/Multan, alakasiz). Tavan bunlari SUSTURMAZ, ADIYLA beyan eder; madde yazilinca iner. · 16 EKIM: 191 -> 188 (DENETIM-K27-1016) · 13 EKIM: 193 -> 191 (denetle.py olcumu, origin/main 122ae588d, KUTU paketleri dallari main'de; Emre tavan onayi) · 🔴 10 EKIM — 181 -> 193 · **YENI KAPSAM, GERILEME DEGIL** · ZAMAN-PAKET-v2 + Z6 ufku 1281-1923 -> **1000-1945** acti (girdi.UFUK). 12 yeni ACIK birim ve HEPSI 1281 ONCESI; maddeleri `kronoloji_cok_once1281_*` dosyalarinda DURUYOR ama o dosyalar KUYRUK = Degismez 2 evreninde DEGIL. ⇒ Veri eksik DEGIL, EVREN tanimi eksik. 12 birim ADIYLA (en yakin madde binlerce gun uzakta): 1084-12-12 Antakya · 1097-06-19 Iznik · 1098-06-03 Antakya+Iskenderun · 1147-03-23 Merakes · 1204-04-13 Gelibolu/Manisa/Istanbul(4) · 1204-08-12 Girit · 1207-03-05 Antalya · 1216-01-22 Antalya · 1258-02-10 Bagdat · 1260-09-03 Baalbek/Halep/Rakka · 1261-07-25 Dimetoka/Gelibolu/Kavala(4) · 1268-05-18 Antakya. 🔴 ACIK KALEM — TAVAN 181'E DONECEK: bu 12 birimin maddeleri D2 evrenine yazilinca (ya da kuyruk dosyalari evrene katilinca) sayi duser; tavan O ZAMAN indirilir (§3.4-3). Tavani yukseltmek bu 12'yi SUSTURMAK DEGIL, ADIYLA BEYAN ETMEKTIR — susturulmus borcun ne oldugunu §3.4-1 anlatiyor. 📌 UMIT'in ONGORUSU TUTMADI ve kendisi yazdi: "Z6'nin 2s katkisi 0" demisti; ufuk 1000'e acilinca Z6'nin 1000-1281 kirilmalari 2s evrenine GIRDI. Bu, tavan ailesinin 5. kez ayni dersi vermesi: **bir sayaci birden cok diff kipirdatiyorsa ongoru tutmaz** (§3.4-0). 📌 Koordinator OLCUMU BAGIMSIZ DOGRULADI: 193 · 1805 YABANCI · 793 KAPSAM DISI · 228 YIL-TEMSILI · cikis 1 — UMIT'in sayisiyla BIREBIR. · ONCESI: 9 EKIM (dalga 3): 182 -> 181 · CELAYIRLI-0085-v2 (Gence 1406-10-21 kapandi) + ANKARA-1406(KOORD+KRONO) + GORUNTU-0085-v2, BIRLIKTE olculdu — IYILESME, §3.4-3. Isci ongorusu o gun de tutmadi: CELAYIRLI "183 -> 182", ANKARA "183 sabit" demisti; ayni sayaca iki diff dokununca 181 cikti (§3.4-0) · dalga 2 183 -> 182 · dalga 1 184 -> 183 · 1 EKIM 195->191->189 · 6 EKIM 189->186->185 -> 184 · (eski not devami): 182 -> 181 · CELAYIRLI-0085-v2 (Gence 1406-10-21 kapandi) + ANKARA-1406(KOORD+KRONO) + GORUNTU-0085-v2, BIRLIKTE olculdu — IYILESME, §3.4-3. 📌 Isci ongorusu YINE tutmadi: CELAYIRLI "183 -> 182", ANKARA "183 sabit" demisti; ayni sayaca iki diff dokununca 181 cikti (§3.4-0) · ONCESI: dalga 2 183 -> 182 · dalga 1 184 -> 183 · 1 EKIM 195->191->189 · 6 EKIM 189->186->185 -> 184
# 9 EKİM: 185 -> 184 (§3.4③ iyileşince tavan İNER, §3.4② sabitle AYNI commit).
# KRONO-SENKRON-1008 MOSTAR yarısı: Hersek'in fethi 1466-01-01 maddesi indi ve
# Mostar'ın kırılmasını kapattı. Ölçüm YAZMADAN HEMEN ÖNCE koşturuldu (§3.4⓪):
# önce 1722 kırılma / 185 AÇIK · sonra 1720 / 184. 2sk 2250'de DEĞİŞMEDİ —
# 2203'ün "2251 Mostar'dan geliyor" cümlesi bir ÇIKARIMDI, ölçüm onu çürüttü.
# YIL-TEMSİLÎ de 165 -> 164 düştü; tavanı (151) zaten aşıldığı için oynatılmadı.
# 🟢 186 → 185, 6 Ekim akşamı: TEK-EKSIK-KILI. `olaylar_ek5`in Paris maddesine Kili YER
#   olarak eklendi ve TDV `kili` maddenin hükmünü Kili için ADIYLA, saydığı üç kazayla
#   AYNI CÜMLEDE söylüyor ⇒ tesadüfî kapanma DEĞİL, hak edilmiş kapanma.
#   1856-03-30 kovası KAPANDI. Tavan ölçümle birlikte iner (`§3.4(3)`): bırakılırsa
#   aradaki bir puan sessiz borç olur ve açığın geri açılması GÖRÜNMEZ.
# 🔴 6 EKİM 2026 — 189 → 186, ÖLÇÜLDÜ (yazmadan hemen önce `denetle.py` koşturuldu:
#   "186 AÇIK (tavan 189)"). Üç puanlık pay SESSİZ BORÇtu: §3.4(3) "iyileşince tavan
#   iner; iyileşmiş bir ölçümde eski tavanı bırakmak aradaki payı sessiz borç yapar."
#   Üç açığı kapatan iş: Gdansk (90c9585c) · Memel (63c78baa) · 1006c Polonya (79b1ad02).
# 📌 VE BU TAVAN, İNDİRİLMESİ İÇİN ÖLÇÜLEN BİR DENETİMDEN ÇIKTI: LAB-TAVAN-TEL-1006
#   24 `BEKLENEN_*` sabitinin kaçının gerçekten çıkış koduna BAĞLI olduğunu ölçtü
#   (16 BAĞLI · 2 YARI · 6 DEKORATİF). `ACIK_S` BAĞLI çıktı — yani bu indirme gerçek
#   bir kapıyı sıkıyor, dekoratif bir sayıyı güzelleştirmiyor.
# ⚠️ LAB'ın ÖLÇTÜĞÜ BİR YÖNTEM KUSURU, buraya not: "tavanı BİR EKSİLT" sınavı GEVŞEK
#   tavanda YANLIŞ SINIFLANDIRIR — 189'u 188 yapmak ihlal ÜRETMEZ (ölçüm 186) ve sabit
#   DEKORATİF görünür; ihlali 185 üretir. ⇒ Doğru sınav değeri TAVANDAN değil ÖLÇÜMDEN
#   türetilir: `tavan = ölçüm − 1`. Bu kusur koordinatörün verdiği talimattaydı.
# 1788 yeni madde girdi ve DORT yabanci senkron acigini KAPATTI. Tavan asagi da
# takip edilir (`§11`): indirilmezse yarinki gerileme "191 <= 195" diye sessizce
# gecer ve acigin geri acilmasi GORUNMEZ olur.
# 🔴 IKINCI INDIRME, ayni gece: tavan 191 yazildiktan SONRA iki acik daha
#   kapandi (gece nobetinde olculdu: 189). 191'de birakmak, o iki kapanisin
#   geri acilmasini "189 -> 191 <= 191" diye SESSIZ kilardi. Tavan bir hedef
#   degil OLCULMUS DURUMDUR; olcum her indiginde tavan da iner.
#   ⚠️ Ve bu indirme bir VERI degisikligi DEGIL: denetim SERTLESIR, gevsemez.
#   Yanlissa yarin ✗ otur ve hemen gorulur — gizlenen bir sey yok.

# 🟡 AYRI DEFTER — `YYYY-01-01` kırılmaları (bkz. yil_temsili_ayir).
# İhlal DEĞİL: bunların çaresi madde yazmak değil GÜNÜ BULMAKTIR; ±30 günlük
# pencere günü bilinmeyen bir kırılma için takvimsel kurgudur. Tavan aşılırsa
# uyarı basar, çıkış kodunu DEĞİŞTİRMEZ.
# 🔴 149 → 151, 20 Eylül 2026: merkez kolu daralınca `YYYY-01-01` tarihli iki
#   kırılma da kapalıdan bu deftere geçti. YENİ KIRILMA YAZILMADI — uyarının
#   "yeni `YYYY-01-01` kırılması yazılmış olabilir" cümlesi burada YANILTIR;
#   tavan bu yüzden güncellendi, yoksa sonraki oturum olmayan bir kaydı arar.
BEKLENEN_2S_YIL_BORC = 561  # 23 ARALIK 2026 (KASA, MACAIR emri; kapi olcumu 20261223-162842): 436 -> 561. KAYNAK: eski birikim — kapi loglari 18.12: 556, 21.12: 557, 22.12: 560, 23.12 yama3: 561 (yama3 payi +1); tavan 14 Kasim'dan beri guncellenmemisti. Onceki not: # 14 KASIM 2026 (KASA batch 17, tam denetle olcumu): 151 -> 436
# 🆕 ZAMAN-GENİŞ-1008 (Z1): ufuk 1000'e açılınca ölçüm 165 → 166, ADIYLA tek kalem:
#   Lapaha (Muʻa) · s:tui-tonga-imparatorlugu f:1220-01-01 (kur:1220-01-01).
#   UFUK DAMGASI DEĞİL (1220 bir uç gün değil) ⇒ kırılma evrenine girdi. Eski
#   ufukta 1220 < 1281 olduğu için hiç sorulmuyordu. Tavan YÜKSELTİLMEDİ
#   (1 Ekim kararı): 151→166 farkının öteki 14 kalemi bu commit'in değil ve
#   adıyla ölçülmedi (§3.4-0). Öneri ve seçenekler: denetim/ZAMAN-Z1-1008.md.
# 🔴 1 EKIM 2026 — BU SAYI TERS YONE GITTI: olculen 164 > tavan 151.
# Tavan YUKSELTILMEDI ve bu dogru karardi. AMA ILK YAZDIGIM GEREKCE YANLISTI;
# YAZICI KASA PC olctu ve curuttu (denetim/KASA-YILTEMSILI-1001.md).
#
# ✗ YANLIS GEREKCE (benim, ve iki kez "dogru" diye onayladim):
#   "gecenin 1281-oncesi ve Sahra-alti MADDELERINDE gun kaynakta yok,
#    D210 geregi YYYY-01-01 yazildi, borc dogru davranmanin bedeli"
# 🔴 NICIN YANLIS: bu sayac MADDE saymiyor, KIRILMA sayiyor. Bir kronoloji
#   maddesi bir kirilmayi ancak KAPATIR — borc ACAMAZ. Yani gece yazilan
#   maddeler bu sayaci BUYUTEMEZ. Buyuten sey yerlesimlerin `s:` donemleridir.
#   Mekanizmayi ters anlatan bir yorum, sonraki oturumu olmayan bir sebebin
#   pesine dusurur (`D248`in kardesi: yazdim ama OLCMEDIM).
#
# ✓ OLCULEN GERCEK (KASA; taban commit'i `git log -S` ile bulundu: 4113f793,
#   20 Eyl 15:39, o gunun kodu+verisi worktree'de kosuldu ve 151 CIKTI ⇒
#   yontem dogrulandi):
#     ORTAK 144 · YENI 20 · DUSEN 7   (net +13)
#     kod degisimi SIFIR: degismez2 · kapsam_disi · yil_temsili_ayir ·
#       _madde_yeri_aniyor · olaylari_yukle · KUYRUK_DOSYALARI ·
#       KAPSAM_ESIGI_KM  → taban ile HEAD arasinda md5 AYNI
#     ⇒ artisin TAMAMI VERIDEN.
#   YENI 20'nin sinifi: A 12 (tabanda kirilma yoktu) · B 6 (kirilma vardi,
#   YENI YER eklendi ve madde o yeri anmiyor) · C 2 (kapsam disindan girdi).
#   DUSEN 7: 3'u ODENDI (madde yazildi: 1422 · 1428 · 1457).
#   ⚠️ Tuzak: borc kayitlari yer adlarinin yalniz ilk 4'unu tasir; ad
#     duzeyinde kiyas "55 yeni / 42 dusen" diyordu, 80 birim GRUPLAMA farkiydi.
#
# 🔴 VE TAVANIN 164'E CEKILMEMESININ GERCEK SEBEBI BU: 13'un hepsi mesru DEGIL.
#   108 donemin kaynak notu okundu:
#     mesru, "YIL" beyanli      1283 · 1365 · 1369 · 1448 · 1526-Konstantin ·
#                               1535 · 1540 · 1584 · 1814-Kotor
#     🟠 yili KUNYEDEN devralmis 1330 Eflak ("bitis = kunye eflak f") ·
#        (notun KENDI cumlesi)  1359 Bogdan (+ CIKARIM) · 1526 Barito ·
#                               1836 Hail  ← veri 1836, not "TDV 1835 der"
#     not YOK (beyansiz)        1341 · 1374 · 1475 · 1505 · 1557 · 1684 ·
#                               1814-Kukava/Berens · 1836-Oyo
#   "Gun kaynakta VAR ama -01-01 yazilmis": KANITLANAN 0 (aday 1: 1330'un
#   notu Posada muharebesini aniyor, kaynak acilmadi ⇒ olculemedi).
#   ⇒ Tavani 164 yapmak, KUNYEDEN DEVRALINAN 4 ve BEYANSIZ 8 kirilmayi da
#     AFFEDERDI. Onlar "dogru davranmanin bedeli" DEGIL, beyan ve kaynak
#     eksigi — ve `kunyenin f:/t: gunu bir KAYNAK DEGILDIR` (`D207`/`D210`).
#     1836 Hail ise kaynakla acikca CELISIYOR: ayri bir veri kusuru.
# ⇒ Tavan 151'de KALIR. Uyari otmeye devam edecek ve etmeli. Kapanma yolu:
#   ① 4 kunye-devralmasi kaynaga baglanir ya da yil beyan edilir
#   ② 8 beyansiz kirilma not alir  ③ 1836 Hail kaynakla hizalanir
# 📌 Ve bu, gecenin OTEKI yedi tavanini INDIRIRKEN bunu indirMEMEnin gerekcesi:
#   tavan iki yonde de takip edilir, ama YUKSELTME bir olcum degil bir AFTIR.
# 📌 KASA'nin ongorusu de tutmadi ve o da raporda: yeni ~18/dusen ~5,
#   veri 12/kod 6, kusur 1-3 demisti; olcum 20/7, veri 20/KOD 0, kusur 0 +
#   4 kunye-devralma. "Kod 6" beklerken 0 cikmasi, aramayi dogru yere
#   cevirdi — tutmayan ongoru, olcumun bir sey OGRETTIGININ kanitidir.

# ═══ `Degismez 2i` — ISGAL kirilmasinin maddesi var mi ═══════════════════
# 🔴 VERI KRONOLOJI 3 (7 Agustos 2026) olctu ve IKI VAKAYLA dogruladi:
# `isg:` kategorisi bu denetimin taramasina HIC girmiyordu. `degismez2()`
# yalniz ("d","v") ve ("s",) ile cagriliyordu.
#     Bogurdelen 1788  maddesiyle TAM ESLESIYOR -- denetim gormuyordu
#     Kahire 1798      ayni
# Oysa isgal donemi haritada RENK DEGISTIRIYOR (tarali desen) ve kullanici
# GORUYOR. On aydir hicbir denetim "bunun maddesi var mi" diye sormadi --
# `2s`nin dogum sebebinin ayni, bir kategori otede.
# 📌 Ayni gun SEKIZINCI kez: denetim, verinin sordugu soruyu degil KENDI
#   sordugu soruyu olcuyor.
# OLCULDU: 88 isgal donemi / 82 kayit · 16 ayrik kirilma gunu · 3 ACIK
#   Nis 1737-10-01 · Semendire 1789-10-13 · Bihac 1878-09-18
# ⇒ Borc KUCUK ve kapatilabilir; tavan 3 ile giriyor ve inmesi beklenir.
BEKLENEN_ACIK_ISG = 1   # 1 EKIM 2026: 3 -> 1, olculdu (142 isgal kirilmasi, 1 acik)
# Değişmez 2'nin AYNADAKİ HÂLİ: madde var ama kırılma yok. Oturum 14'ün Girit
# bulgusu — "1830-11-01 Girit'in idaresi Mehmed Ali'ye bırakıldı" maddesi VARDI,
# beş nokta `d:` kalmıştı. Ölçüldü: 442 toprak/antlaşma maddesinin 67'sinin
# ±30 gününde hiçbir kırılma yok (antlasma 40 · kayip 20 · fetih 7).
# `antlasma` çoğunlukla meşrudur (statükoyu teyit eden barış sınır oynatmaz),
# asıl sinyal `fetih`tir; o yüzden tür dağılımı ayrıca basılıyor.
# 67 -> 65: SAYI DUSTU, tavan da DUSURULDU.
# ⚠️ Koordinator "tavana dokunma" dedi, dokunuyorum ve gerekcesi bu dosyada
# zaten yazili (BEKLENEN_BOSLUK 1->0 vakasi): tavan yalniz yukari degil ASAGI
# da takip edilir. 67'de birakilsaydi denetim "65 <= 67" diye sessizce gecer
# ve borcun GERI ACILMASINI goremezdi. Borc kapandikca tavan iner; kapanan
# borcun yeniden acilmasi yeni borctur.
# 65 -> 64: DUSTU.
# 64 -> 62: DUSTU.
# 62 → 48: payda `k:`den `etiket:`e taşındı (bkz. `_toprak_iddiasi`).
# ⚠️ SAF DARALMA DEĞİL, KÜME DEĞİŞİMİ — ve bunu ön ölçüm YANLIŞ tahmin etti.
# Elle hesapladığımda "63'ün 32'si kalır" çıkmıştı; gerçek koşu **48** verdi.
# Sebep: yeni payda, eski `k:` kümesinde HİÇ OLMAYAN 61 maddeyi de kapsıyor ve
# onların 16'sının kırılması yok. Yani 63 − 31 (düşen) + 16 (yeni giren) = 48.
# Ön ölçüme güvenip koşturmasaydım "32" diye raporlayacaktım.
#
# 48 → 49: MEŞRU ÜYE, GERİLEME DEĞİL — ve ayrımı yapan şey ÖNGÖRÜLMÜŞ OLMASI.
# YAMACI Kızıldeniz paketinde Vâdî Halfâ'yı TDV'ye uyarak 1555 → 1517-04-13'e
# taşıdı; geriye "1555-01-01 İbrim ve Nübye sınırının güneye taşınması" maddesi
# KIRILMASIZ kaldı. Madde gerçek bir olayı anlatıyor (Nûbe sınırının güneye
# kayması) ve hiçbir yerleşim el değiştirmiyor — ölçütün tanımı gereği sayılır.
#
# ⚠️ "Tavan gerilemede artmaz" duruşum burada GEÇERSİZ, ve sebebi şu:
# A3 bunu paketi teslim ederken ÖNCEDEN yazdı — *"kırılmasız madde olur,
# Değişmez 2t artar"*. Sonradan gerekçelendirilmiş bir artış değil, önceden
# ilan edilmiş bir yan etki. Ayrımı yapan şey açıklamanın kendisi değil,
# NE ZAMAN yazıldığı: koşudan önce yazılan tahmin, koşudan sonra yazılan
# gerekçeden başka bir şeydir.
#
# 📌 Ve artışın hangi üyeden geldiğini DEFTER söyledi, tahmin değil:
#     + YENİ  1555-01-01|İbrim ve Nübye sınırının güneye taşınması
# 🟢 49 -> 42: VERI KRONOLOJI 3 (7 Agustos 2026). BU DEGISMEZ BUGUN ILK KEZ
# TAVANIN ALTINA INDI -- 59'dan 42'ye, 12 etiket duzeltmesiyle.
# Ve DEGISMEZ 2 KIRILMADI: 497 kirilma, 0 acik (oturum her adimda dogruladi).
#
# YONTEM -- oturumun kendi buldugu ve en saglam olani:
#   "maddenin KENDI METNINDEN dogrulama". Zitvatorok maddesinin aciklamasi
#   "toprak kaybi YOK DENECEK KADAR AZDI" diyor ⇒ etiketi `toprak-kaybi`
#   OLAMAZ. Sirp Isyani maddesi "Sirp kuvvetleri 1806'da Belgrad'i ele
#   gecirdi" diyor ama madde 1804 baslangicini anlatiyor.
#   ⇒ Etiket, metne DEGIL veriye bakarak kaldirilir; ama metin kendi
#     etiketini CURUTUYORSA o en kesin gerekcedir.
#
# ⚠️ VE TAVAN SIFIRA INMEYECEK. Kalan 42'nin bir kismi KALICI: atlasin
# hic modellemedigi donemler var ve o maddeler toprak iddia edip harita
# oynatmayacak. Oturumun olctugu dort yapisal bosluk:
#     Fetret 1402-1413        atlasta HIC Osmanli govdesi yok
#     Iran 1501-1736          CLAUDE.md §3.5'in bilinen boslugu
#     Kavalali Suriye 1832-40 Halep/Sam'da hic modellenmemis
#     Tunus 1569/1573         gidis-gelisi modellenmemis
# ⇒ Bunlari etiketten cikarmak `2t`yi dusurur ama GERCEK BOSLUGU GIZLER --
#   ve o, olcutun onlemek icin var oldugu seydir. VERI isi, etiket isi degil.
# 15 EKIM 2026 (KUTU-TOPLU-1014, Emre onayi "tum pushlari bitir"): 1895 -> 1904. Kapinin INDIGI commit'te olculdu:
#    K2'nin 1895'i kendi tabaninda (fc76e9d30) olculmustu; KUTU A/C/D/F1/F2/K1/G5 birlesimi 1897, ustune main'e
#    inen "C grubu: eski sehirler ayri nokta" (b99a1469f) 1904 — 587/686 kirilma gunu. Iyilesince iner.
BEKLENEN_EKSKLAV = float("inf")   # 24 EKIM 2026 TAVAN KALDIRILDI (Emre emri, sohbette: "Tavanlari kaldiralim, bize engel olmasin") · yalniz bilgi, bloke etmez · eski tavan 1982 ·   # 22 EKIM 2026 (Emre onayi 22 Ekim; VERI-MS1-1281: 13 sehir [Ahlat Harran Sis Remle Misis Seyzer Kartaca Sart Kadikoy Ani Meyyafarikin Halic Preslav] yazildi: 1929 -> 1982 = +53 parca, 612/715 gun; GERCEK OLCUM, nedeni ayrica incelenecek: yeni noktalar Osmanli Delaunay komsuluklarini degistiriyor) · ONCEKI 1929:22 EKIM 2026 (Emre onayi, sohbette; IYILESME 1933 -> 1929, -4 parca, 604/710 gun; olcum: KOSU 29 sonrasi denetle) · ONCEKI 1933: POSTIT-85 19 EKIM 2026 (Emre onayi, post-it #85; ust sinir 1966): 1910 -> 1933 (+23, 604/710 gun) · Becse/Becskerek/Canad/Lippa noktalari, Lipova Ekim 1551 Osmanli cikintisi tarihsel dogru · ONCEKI 1910: 19 EKIM 2026 (Emre onayi, tavan iyilesmesi 1944 -> 1910; olcum: KOSU 28 sonrasi denetle). ONCEKI: POSTIT-89 (18 Ekim 2026, Emre onayı): Tokaj 1565-02-09 yeni kırılma günü, +7 eski kopuk parça (Tokaj'la ilgisiz) · önceki:IYILESME 16 EKIM 2026 (KUNFUZE-1016, dal t5/b-1016): 1990 -> 1941 (-49), 703 gun / 598 kopuk gunde · Kunfuze (el-Kunfuze) noktasi eklendi (data/yerlesimler.js, d: 1871-03 -> 1916-07-18; Bang s.29 + TDV asir) ⇒ Cidde-Ebha arasi Tihame kiyisi koprulendi, Asir/Yemen kiyisi 1871-1916 Hicaz parcasina baglandi · gun sayisi +6 (Kunfuze kirilma gunleri) · olcum denetle.py Degismez 7e satiri, T5-1000-B + kunye commitleri ustu · mekanizma: tavan yalniz iyilesince iner (KARARLAR-1014 #49) · ONCEKI: YUKSELTME 16 EKIM 2026 — EMRE ONAYI (KOSU 27 hazirligi, dal kosu/27-hazirlik): 1898 -> 1990, 697 gun / 592 kopuk gunde · +66 Bise + Vadi'd-Devasir beyanli bos noktalari (KARARLAR-EMRE-1015 #13) Asir-Hicaz ic baglantisini kesiyor (Yemen/Asir/Habes kiyisi 1871-1916 tek kopuk parca); asil eksik Cidde-Ebha arasi kiyi noktasi (Kunfuze/Lis) — arastirma borcu, eklenirse ~1924 · +33 sayim artigi (15 yeni Osmanli kirilma gunu, 6 dusen gun; mevcut eksklavlar yeni gunlerde yeniden sayiliyor) · -7 icerik (El-Fasir +2 gercek, Serez/Drama -8, Besni/Darende -1, Dahlak -1) · olcum DENETIM-K27-1016 eksklav_olc gun gun dokum · ONCEKI: IYILESME 15 EKIM 2026 (KUTU-H7-1015, 0080/H-0019): 1904 -> 1898, 687 gun / 587 kopuk gunde; Preveze-Vonitsa 1699-1718 Osmanli donemi (TDV karlofca + pasarofca-antlasmasi) ve Inebahti 1700 iadesi (TDV inebahti) eklendi; toplam 6 parca azaldi (gun gun dokum yapilmadi) ·olcum: arac/eksklav_olc.py, worktree agent-ababb52035fad01ad, origin/main d57fbdc90 ustu · mekanizma: tavan yalniz iyilesince iner (KARARLAR-1014 #49) · ONCEKI 1904 · ILK: 1895, 14 EKIM 2026 — Degismez 7e ILK TAVAN (KARARLAR-1014 #49, 0064/H-0010; Emre onayi bu karar): arac/eksklav_olc.py, 681 Osmanli d/v kirilma gunu, 584 gunde kopuk parca, toplam 1895 · olcum: worktree agent-adb45ab6a14bc39c0, origin/main fc76e9d30 ustu · alet denetim/ARAC-EKSKLAV-0917.py ile 5 gunde parca parca AYNI (1520/1600/1739/1830/1912)
BEKLENEN_KIRILMASIZ = float("inf")   # 24 EKIM 2026 TAVAN KALDIRILDI (Emre emri, sohbette: "Tavanlari kaldiralim, bize engel olmasin") · yalniz bilgi, bloke etmez · eski tavan 260 ·  # 24 Ekim 2026 KRON-ORTACAG (Emre onayi 23 Ekim): 200 -> 260 = KRON-ANTIK 200 tavani + olaylar_ortacag_bekleyen_acik.js (MS500-1281, toprak maddeleri yerlesim zinciri yok/yil-basi sinira dayali; 107 madde). Zincir ya da sinir gunu kaynaga cekilince iner. Onceki: 23 EKIM 2026 (Emre emri): 13 -> 200. KRON-ANTIK: MÖ12000-MS500 antik kronoloji (Misir/Yakin Dogu/Akdeniz, ~375 madde) yerlesim s: zinciri olmayan yerleri anlatiyor -> kirilmasiz sayilir; zincirler (YER-TANIMA/VERI-MO-ARKEO) gelince kuyruk EKSILIR, tavan o zaman iner. (1 EKIM 2026: 42 -> 13)
# ⚠️ Buyuk bir dusus (42 -> 13) ve bilerek SIKI baglaniyor: 29 kalemlik iyilesme
# kayda gecmezse, yarin biri 40 kirilmasiz madde yazsa denetim "40 <= 42" der ve
# GECER. Tavan bir hedef degil, o gunun FOTOGRAFIDIR.
# MIMARI.md §3.4 — bilinen borç, tavan bu. 311'den 318'e çıkarıldı: beylik
# düzeltmesiyle 19 yerleşim eklendi (567 -> 586) ve 11'i bu borcu tetikliyor.
# Ölçüldü, indirilemez: m alanının zaman boyutu yok, bir yerleşim bütün tarih
# boyunca tek merkeze bağlı. Birgi/Tire/Ayasuluk m:"İzmir" — ama İzmir 1344-1402
# arası St. Jean Şövalyeleri'nde, Birgi Osmanlı'da. Hangi merkez seçilirse
# seçilsin bir dönemde çelişiyor. Gerçek çözüm zamanlı kd: alanı (VERI-YAPISI).
# 318 -> 325: Likya kıyısı (3) ve Batı Karadeniz (7) noktaları eklendi.
# 325 -> 381: Oturum 4'ün 126 yerleşimi eklendi; m alanının zamansızlık
# borcu nokta sayısıyla doğru orantılı büyüyor. Gerçek çözüm zamanlı kd:.
# 381 -> 383: Kanina ve Oreoi eklendi.
# 383 -> 387: ⚠️ TAVAN UC AYRI SEBEPLE ARTABILIR, BU UCUNCUSU:
#   (a) GERILEME     veri kotulesti          -> tavan ARTMAMALI, duzeltilmeli
#   (b) ARAC DUZELDI korluk kalkti           -> tavan artar, veri ayni
#                    (BEKLENEN_A 68->97 boyleydi)
#   (c) SEMA SINIRI  veri DOGRULANDI ama sema yetmiyor   <- BU
# Kok sebep BAGIMSIZ OLCUMLE dogrulandi (YAMACI olctu, ben tekrar olctum,
# ikisi de +4 dedi ve AYNI dort cifti gosterdi):
#     1300-06-15  Akkirman/Kili  m:"Silistre"  bogdan <-> bulgaristan
#     1400-06-15  Akkirman/Kili  m:"Silistre"  bogdan <-> OSMANLI
# Kili/Akkirman'in m: alani TDV kaynakli olarak "Yas" -> "Silistre" oldu.
# O kesitlerde Kili hala bogdan, yeni merkezi Silistre baska devlette. AMA
# 1484 fetihinden ONCE Silistre'nin Kili uzerinde idari bagi YOKTU - bag
# fetihle kuruldu. `m:` alani ZAMANSIZ oldugu icin sema bunu ayiramiyor.
# ⇒ Bu bir gerileme DEGIL; YAPILACAKLAR'daki "k/m alanlari zamanli olmali"
#   borcunun olculmus bir vakasi. Duzeltme burada degil, semada.
# 🪦 ÖLÜ SORU — 6 Ekim 2026, LAB-TAVAN-TEL-1006 ölçtü ve koordinatör doğruladı.
#   `BEKLENEN_CELISKI_UST_SINIR = 387` SİLİNDİ. Sebep: sabit dosyada YALNIZ kendi
#   tanım satırında geçiyordu — hiçbir yerde OKUNMUYOR, ve ölçtüğü sayı çıktıda da
#   BASILMIYOR. Yani ne kapıydı ne bilgi satırı; okuyana "bu soru korunuyor" izlenimi
#   veren bir sayıdan başka bir şey değildi. `§3.4(5)`: bugün hiçbir şeyi susturmayan
#   bir eşik, yarın gerçek bir ihlali susturur.
# 🔴 AMA YUKARIDAKİ GEREKÇE BLOĞU SİLİNMEDİ — ve niçin silinmediği önemli: sabit
#   gitti, SORU tarif edilmiş olarak kaldı. `m:` alanının ZAMANSIZ olması (Kili/
#   Akkirman vakası) hâlâ açık bir şema borcudur (`YAPILACAKLAR`: "k/m alanları
#   zamanlı olmalı"). Biri yarın bu ihtiyacı yeniden keşfederse, üstteki satırlar
#   onu sıfırdan araştırmaktan kurtarır. Bugünkü INDIR-1001 emekliliğiyle aynı kalıp:
#   dosya/sabit gidince NİÇİN var olduğu da giderse, altı hafta sonra yeniden icat edilir.
#   ⇒ Soru yeniden SORULACAKSA yeni sabit BUGÜNÜN ölçümüyle yazılır (§3.4(0)),
#     387'nin kaldığı yerden DEVAM ETTİRİLMEZ: 387 iki ay boyunca ölçülmemiş bir sayıdır.

# Türkçe harf kümesi — kelime sınırı için. `denetle_eslesme.py` ile aynı;
# oradan import EDİLMİYOR (stdout sarmalayıcı çakışması, bkz. _madde_yeri_aniyor).
HARF = "a-zçğıöşüâîû"


def _yorumsuz(js):
    """JS metninden yorumları çıkarır — DİZGE FARKINDA.

    🔴 30 AĞUSTOS 2026 — bu fonksiyon bir KÖRLÜKTEN doğdu. `oku_pencere`
    yorumları şöyle siliyordu:
        "\\n".join(l for l in js.split("\\n") if not l.strip().startswith("//"))
    yani yalnız **satır BAŞINDAKİ** yorumları. `savaslar.js`in yorumları
    ise SATIR SONUNDA:
        { t:"1285-01-01", ... },  // koordinat yerlesimler.js'ten: Kulacahisar
    ve içlerinde TÜRKÇE KESME İŞARETİ var (`20'sinde` · `js'ten`).
    Her biri tarayıcının gözünde bir DİZGE AÇIYOR; gövdede 309 tek tırnak
    ölçüldü — TEK SAYI ⇒ tarayıcı hayalî bir dizgede kalıp kapanış `]`ini
    hiç görmüyordu.

    ⇒ `savaş senkronu` dalı AYLARDIR ölçmüyordu ve kimse fark etmedi,
      çünkü hata satırı yolu 60 karakterde kırpıp `"...\\data\\s"` diye
      basıyordu. **Ölçemeyen bir denetim, temiz denetim değildir.**
    🟢 Dosya SAĞLAMDI: `node --check` temiz; node okuyunca SAVASLAR 171 ·
      SERILER 16 · ANTLASMALAR 41 · SEFERLER 61.

    ⚠️ `//` ve `/*` yalnız DİZGE DIŞINDAYKEN yorumdur — yoksa
      `"https://..."` içindeki eğik çizgiler satırın kalanını yerdi.
    """
    cik = []
    dizge = None
    kacis = False
    i = 0
    n = len(js)
    while i < n:
        c = js[i]
        if kacis:
            cik.append(c)
            kacis = False
            i += 1
            continue
        if dizge:
            cik.append(c)
            if c == "\\":
                kacis = True
            elif c == dizge:
                dizge = None
            i += 1
            continue
        if c in "\"'`":
            dizge = c
            cik.append(c)
            i += 1
            continue
        if c == "/" and i + 1 < n:
            if js[i + 1] == "/":
                j = js.find("\n", i)
                if j < 0:
                    break
                i = j                      # satır sonu KORUNUR
                continue
            if js[i + 1] == "*":
                j = js.find("*/", i + 2)
                i = (j + 2) if j >= 0 else n
                continue
        cik.append(c)
        i += 1
    return "".join(cik)


def oku_pencere(yol, degisken):
    """`window.<degisken> = [ ... ];` biçimindeki dosyayı JSON'a çevirip döker.
    Yöntem uret_petek.py'nin 274-281. satırlarından birebir alınmıştır."""
    js = open(yol, encoding="utf-8").read()
    js = _yorumsuz(js)
    anahtar = f"window.{degisken} = "
    govde = js[js.index(anahtar) + len(anahtar):]
    # 🔴 ESKİDEN `govde.rindex("]")` idi: dosyanın SON köşeli parantezi.
    # Tek dizili dosyalarda (olaylar*.js) doğru çalışıyordu, ama `savaslar.js`
    # DÖRT dizi taşıyor (SAVASLAR · ANTLASMALAR · SERILER · SEFERLER) ve dilim
    # dördünü birden kapsıyordu → "Extra data" ile çöküyordu. Aracın katı
    # olduğu yer veriyi okunamaz sanmaya yol açıyordu; veri sağlamdı.
    # Şimdi EŞLEŞEN parantez bulunuyor — metin içindeki köşeli parantezler
    # sayılmasın diye dizge ve kaçış farkındalığıyla.
    # 🔴 30 AĞUSTOS 2026 — YORUM FARKINDALIĞI EKLENDİ, ve sebebi ölçüldü.
    #   Bu dal AYLARDIR "savaş senkronu ÖLÇÜLEMEDİ" diyordu ve kimse
    #   bakmadı — çünkü hata satırı yolu 60 karakterde kırpıyordu
    #   ("...\data\s") ve okunmuyordu bile.
    #
    #   TEŞHİS: yukarıdaki satır yorumları siliyor AMA yalnız satır
    #   BAŞINDAKİLERİ (`l.strip().startswith("//")`). `savaslar.js`in
    #   yorumları SATIR SONUNDA:
    #       { t:"1285-01-01", ... },  // koordinat yerlesimler.js'ten: Kulacahisar
    #   ve içlerinde TÜRKÇE KESME İŞARETİ var: `20'sinde` · `js'ten` ·
    #   `22'sinde`. Her biri tarayıcının gözünde bir DİZGE AÇIYOR.
    #   Ölçüldü: gövdede 309 tek tırnak — TEK SAYI ⇒ tarayıcı hayalî bir
    #   dizgenin içinde kalıyor ve kapanış `]`ini HİÇ görmüyor.
    #
    # 🟢 Dosya SAĞLAMDI: `node --check` temiz, node okuyunca
    #   SAVASLAR 171 · SERILER 16 · ANTLASMALAR 41 · SEFERLER 61.
    #   Kusur veride değil AYRIŞTIRICIDAYDI — ve bu, dosyanın kendi
    #   yorumunun zaten anlattığı hatanın (`rindex("]")`) kardeşi.
    #
    # ⚠️ `//` yalnız DİZGE DIŞINDAYKEN yorum sayılır — yoksa
    #   `"https://..."` içindeki çift eğik çizgi satırın kalanını yerdi.
    derinlik, i, dizge, kacis = 0, 0, None, False
    _atla = 0
    for i, c in enumerate(govde):
        if _atla:
            _atla -= 1
            continue
        if kacis:
            kacis = False
            continue
        if c == "\\":
            kacis = True
            continue
        if dizge:
            if c == dizge:
                dizge = None
            continue
        # ── dizge DIŞINDAYIZ: yorum mu?
        if c == "/" and i + 1 < len(govde):
            if govde[i + 1] == "/":
                _son = govde.find("\n", i)
                if _son < 0:
                    break
                _atla = _son - i
                continue
            if govde[i + 1] == "*":
                _son = govde.find("*/", i + 2)
                if _son < 0:
                    break
                _atla = _son + 1 - i
                continue
        if c in "\"'":
            dizge = c
        elif c == "[":
            derinlik += 1
        elif c == "]":
            derinlik -= 1
            if derinlik == 0:
                break
    if derinlik != 0:
        raise ValueError("%s içinde %s dizisi kapanmıyor" % (yol, degisken))
    govde = govde[:i + 1]

    # 🔴🔴 BİLDİRİM ≠ VERİNİN TAMAMI — 7 Eylül 2026 (`KIMLIK-1923-0907`).
    # Bu fonksiyon `window.X = [...]` BİLDİRİMİNİ okuyor. Ama veri
    # bildirim + ÇALIŞMA ZAMANI MUTASYONU ile kurulabiliyor:
    #     397-474  window.ANTLASMALAR = [ … 31 kayıt … ];
    #     479      window.ANTLASMALAR.push( 2 kayıt )
    #     489      window.ANTLASMALAR.push( 8 kayıt )
    #     ⇒ GERÇEK 41, bu fonksiyon 31 görüyor
    # Bir METİN ayrıştırıcı bunu YAPISAL OLARAK göremez; node görür
    # çünkü dosyayı ÇALIŞTIRIR. Ayrıştırıcı KUSURSUZ ve yine de eksik.
    #
    # 🔴 Ve kusur SESSİZDİ: `denetle_anakronizm.py:301` bu fonksiyonla
    # ANTLASMALAR okuyor ve her koşuda paydayı 10 EKSİK sayıyordu.
    # Bugün bir kusur SAKLAMIYOR (31 ve 41 ile aykırı 0 — ölçüldü), ama
    # `push` bloğuna anakronik bir antlaşma yazılsa HİÇ GÖRÜLMEZDİ.
    #
    # ⚠️ Ve bu fonksiyonun KENDİ YORUMU 30 Ağustos'tan beri
    # "node okuyunca ANTLASMALAR 41" diye yazıyordu. Sayı oradaydı,
    # bildirimin verdiği 31 ile YAN YANA duruyordu, ve kimse ikisini
    # karşılaştırmadı. ⇒ `§11`: bir kaydın VARLIĞI, okunduğu anlamına
    # gelmiyor.
    #
    # ÇARE: sessiz kalma. Ayrıştırılamayan bir mutasyon varsa SÖYLE —
    # *sessiz atlama, yanlış sonuçtan pahalıdır.*
    # ⚪ ÖLÇÜLMEDİ: `window.X[i] = …` gibi öteki mutasyon biçimleri
    #   aranmadı; bugün taranan yalnız `.push(`. (Ölçüm: tüm `data/`
    #   içinde `.push(` ile mutasyon 2, ikisi de ANTLASMALAR.)
    if ("window.%s.push(" % degisken) in js or ("%s.push(" % degisken) in js:
        # 🔴 BAŞTAKİ "\n" ZORUNLU — süslemesi değil. Uyarı stderr'e gider,
        # rapor stdout'a; ikisi aynı terminalde birleşir ve satır başı
        # yoksa uyarı BİR RAPOR SATIRININ ORTASINA yapışır. Ölçüldü
        # (7 Eylül 2026, C13 ateşleme sınavı): çıktı
        # `1281-01-01→1622-01-01⚠️ savaslar.js: …` oldu ve uyarı,
        # ilgisiz bir kaydın (Butuan) parçası gibi okunuyordu.
        # ⇒ Bir nöbetçinin ÖTMESİ yetmiyor; ÖTTÜĞÜNÜN ANLAŞILMASI da gerekiyor.
        sys.stderr.write(
            "\n⚠️  %s: `%s` BİLDİRİMDEN SONRA .push() ile de besleniyor — "
            "bu okuyucu MUTASYONU GÖREMEZ, sayı EKSİK olabilir. "
            "Doğru sayı için node ile okuyun.\n" % (os.path.basename(yol), degisken))
    # 🔴 DİZGE FARKINDALI ANAHTAR TIRNAKLAMA — 10 Ağustos 2026.
    # ESKİ HÂLİ tek bir regex'ti ve DİZGE İÇİNE BAKMIYORDU:
    #     re.sub(r'([{,]\s*)(\w+)\s*:', r'\1"\2":', govde)
    # Vaka (olaylar_ek16.js, KRONOLOJİ 16):
    #     kaynak:"bulunamadı — … ele almıyor, dayanak: standart akademik kaynak"
    # Regex, METNİN İÇİNDEKİ ", dayanak:" dizilimini ANAHTAR sandı ve tırnak
    # ekledi ⇒ JSON çöktü. `node --check` TEMİZ diyordu; veri sağlamdı, ARAÇ
    # KATIYDI — ve bu dosya aynı sınıfı iki satır aşağıda zaten anlatıyor
    # (olaylar_ek7.js'in fazladan virgül vakası).
    # ⚠️ Ve biçimi koordinatör dayatmıştı ("kaynak: alanına dayanak: yaz"),
    # yani kusuru doğuran talimatla onu bulan ölçüm aynı elden çıktı.
    # ⇒ Artık dizge sınırları izleniyor; yalnız DİZGE DIŞINDAKİ anahtarlar
    #   tırnaklanıyor. Kaçış (\") de doğru atlanıyor.
    def _anahtar_tirnakla(t):
        cik, i, n = [], 0, len(t)
        dizge = None
        while i < n:
            c = t[i]
            if dizge:
                cik.append(c)
                if c == "\\" and i + 1 < n:
                    cik.append(t[i + 1]); i += 2; continue
                if c == dizge:
                    dizge = None
                i += 1; continue
            if c in "\"'":
                dizge = c; cik.append(c); i += 1; continue
            if c in "{,":
                cik.append(c); i += 1
                j0 = i
                while i < n and t[i] in " \t\r\n":
                    i += 1
                cik.append(t[j0:i])
                k0 = i
                while i < n and (t[i].isalnum() or t[i] == "_"):
                    i += 1
                ad = t[k0:i]
                j1 = i
                while i < n and t[i] in " \t\r\n":
                    i += 1
                if ad and i < n and t[i] == ":":
                    cik.append('"' + ad + '"'); cik.append(t[j1:i])
                else:
                    cik.append(ad); cik.append(t[j1:i])
                continue
            cik.append(c); i += 1
        return "".join(cik)
    j = _anahtar_tirnakla(govde)
    # JS dizi/nesne sonundaki fazladan virgul gecerlidir, JSON'da degildir.
    # olaylar_ek7.js bu yuzden ceviriciyi dusuruyordu: veri saglamdi, arac katiydi.
    j = re.sub(r',(\s*[\]}])', r'\1', j)
    return json.loads(j)


# ⚠️ Yerleşim girdisi artık arac/girdi.py'den okunuyor — motorla AYNI modül,
# aynı dosya listesi. İki aracın veriyi farklı okuması bu depoda bir kez üretimi
# çökertti (sondaki virgül toleransı); tek okuma noktası bunu imkânsız kılar.
# Çok dosyalı girdi açıldığında bu fonksiyon kendiliğinden bütün partileri okur.
def yerlesimleri_yukle():
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    import girdi
    Y = girdi.yukle(sessiz=True)
    yakin = girdi.yakin_ciftler(Y)
    beyansiz, beyanli, bozuk = ikiz_ayikla(Y, yakin)
    if beyansiz:
        print(f"  i {len(beyansiz)} nokta çifti {girdi.YAKINLIK_ESIK_KM} km'den yakın "
              f"ve BEYANSIZ:")
        for d, a, b in beyansiz[:10]:
            print(f"      {d:.2f} km  {a} <-> {b}")
    # 🔴 (c) ŞARTI — beyanlı çift SESSİZCE GEÇMEZ, AYRI KOVADA SAYILIR.
    #   Gerekçe bu projenin en pahalı ders ailesi: *"ölçülemedi asla temiz
    #   diye raporlanmaz."* Beyanlı bir istisna rapordan kaybolursa GÖRÜNMEZ
    #   BORÇ olur — yarın biri yanlış beyan eder, denetim susar, ve kimse o
    #   beyanın hiç denetlenmediğini bilmez. Sayılırsa bir sonraki oturum
    #   "bu N beyanın N'i hâlâ geçerli mi" diye SORABİLİR.
    if beyanli:
        print(f"  i ikiz beyanı: {len(beyanli)} çift — 3 km altı AMA beyanlı, "
              f"ihlal DEĞİL (gözden geçirme kovası):")
        for d, a, b in beyanli:
            print(f"      {d:.2f} km  {a} <-> {b}")
    for ne in bozuk:
        print(f"  ✗ ikiz beyanı BOZUK: {ne}")
    return Y


# ---------------- `ikiz:` beyanlı istisna ----------------
# 🔴 NİÇİN VAR — iki oturum aynı duvara BİRBİRİNDEN HABERSİZ çarptı:
#     TRAKYA   Karaağaç <-> Edirne 2,6 km              → EKLENEMEDİ
#     GÜNEY    Tel Abyad / Ras al-Ayn "ikiz şehir"     → REDDEDİLDİ
#   3 km kuralı MÜKERRER yakalamak için yazıldı (Varat/Varad · Afyon /
#   Karahisâr-ı Sâhib) ama AYRI GERÇEK yerleşimleri de blokluyor — üstelik
#   sınır işinin en çok ihtiyaç duyduğu yerde: iki nokta ne kadar yakınsa
#   bisektör sınıra o kadar oturur.
#
# 🔴 VE "FARKLI SAHİPLİ ÇİFT OTOMATİK MUAF" ÖNERİSİ ÇÜRÜDÜ — kendi vakamızla:
#   "Afyon ve Karahisâr-ı Sâhib 100 m arayla ÇELİŞEN zaman çizgileriyle
#    duruyordu" (§11) ⇒ MÜKERRER KAYDIN BELİRTİSİ DE FARKLI SAHİPLİKTİR.
#   "Farklı sahip" iyi ikizi kötü mükerrerden AYIRMIYOR.
# ⇒ Fark mekanik değil: *"aynı yer mi?"* bir KAYNAK sorusudur, `if` sorusu
#   değil. O yüzden çare otomatik muafiyet değil BEYAN.
#
# Karar: 1.MURAT, 1 Eylül 2026 — `BULGU-SINIR-TRAKYA.md §9` önerisi + (c) şartı.
def ikiz_ayikla(Y, yakin):
    """(beyansiz, beyanli, bozuk) — beyan KARŞILIKLI ve KAYNAKLI olmalı."""
    ix = {}
    for y in Y:
        ix.setdefault(y.get("ad"), y)
    beyansiz, beyanli, bozuk = [], [], []
    for d, a, b in yakin:
        ya, yb = ix.get(a), ix.get(b)
        ia = (ya or {}).get("ikiz")
        ib = (yb or {}).get("ikiz")
        if not ia and not ib:
            beyansiz.append((d, a, b))
            continue
        # (a) KARŞILIKLI — tek taraflı beyan yazım hatasıdır, sessizce geçmez
        if ia != b or ib != a:
            bozuk.append(f"{a} <-> {b}: beyan TEK TARAFLI "
                         f"({a}.ikiz={ia!r} · {b}.ikiz={ib!r}) — karşılıklı olmalı")
            beyansiz.append((d, a, b))
            continue
        # (b) kaynak ZORUNLU — beyan eden "bunlar AYRI yerleşimdir" diye
        #     kaynak göstermek zorunda. Mükerrer tespiti bu yüzden hiç
        #     zayıflamaz: takma-ad çiftleri beyan EDİLEMEZ.
        eksik = [n for n, y in ((a, ya), (b, yb)) if not (y or {}).get("kaynak")]
        if eksik:
            bozuk.append(f"{a} <-> {b}: `kaynak:` YOK ({', '.join(eksik)}) — "
                         f"beyan kaynaksız geçmez")
            beyansiz.append((d, a, b))
            continue
        beyanli.append((d, a, b))
    return beyansiz, beyanli, bozuk


def olaylari_yukle():
    olaylar = []
    # 🔴 24 Eylül 2026, Emre'nin hükmü: `kronoloji_sinir*.js` EVRENE KATILDI.
    # Sebep ölçüldü (Silezya, commit f8c6d9b9): sınır oturumları kronoloji
    # maddelerini bu dosyalara yazıyordu; `index.html` onları YÜKLÜYOR yani
    # ekranda görünüyorlar, ama Değişmez 2 evreni YALNIZ `olaylar*.js`ti ⇒
    # madde de kırılma da VARDI, birbirlerini DOĞRULAYAMIYORLARDI. Projenin
    # beyan edilmiş amacı (CLAUDE.md §1) tam buydu. 10 dosya, 405 madde.
    yollar = sorted(glob.glob(os.path.join(DATA, "olaylar*.js")))
    yollar += sorted(glob.glob(os.path.join(DATA, "kronoloji_sinir*.js")))
    for yol in yollar:
        js = open(yol, encoding="utf-8").read()
        m = re.search(r"window\.(OLAYLAR\w*|KRONOLOJI_SINIR\w*)\s*=", js)
        if not m:
            continue
        olaylar.extend(oku_pencere(yol, m.group(1)))
    return olaylar


def tam(s):
    return s + "-01" if len(s) == 7 else s


def pad(s):
    """Tarih dizgisinin YIL kısmını 4 haneye tamamlar: "900-01-01" → "0900-01-01".

    🔴 GUNNO-PAD-1008 (`CLAUDE.md §4` · `D205`): `devletler.js` künye `f:`
    alanında 64, künye-içi `kronoloji[].t` alanında 47 üç haneli yıl var.
    `gun_no` `s[0:4]` keser ⇒ "900-" ile ValueError; dizgi karşılaştırması
    `"900-01-01" > "1281-01-01"` ⇒ True (YANLIŞ). Tarih karşılaştıran her yer
    bu yardımcıdan geçer. ⚠️ Negatif (MÖ) yıl DOKUNULMADAN döner: `datetime`
    MÖ yılı temsil edemez ve dizgi sırası onda da tutmaz — sessiz pad yerine
    `gun_no` ÇÖKER (yanlış cevaptan iyidir, `D205`). Bugün veride 0 negatif.
    """
    if not isinstance(s, str) or not s or s[0] == "-":
        return s
    yil, ayrac, kalan = s.partition("-")
    if yil.isdigit() and len(yil) < 4:
        return yil.zfill(4) + ayrac + kalan
    return s


def gun_no(s):
    """ISO tarih -> ordinal gun. 🔴 NEGATIF YIL icin gun.py'ye DEVREDER.

    Eski hali `int(s[0:4])` ile yil kesiyordu ve "-2333-01-01" uzerinde
    "-233" okuyordu: 2.100 YILLIK hata. `date()` yil < 1'i reddettigi
    icin cokuyordu — ve cokme bir ARMAGANDI, kusuru gosteriyordu.
    🔴 TEHLIKE C3'TE: motordan `datetime` kaldirilir da dizgi kesimi
    kalirsa COKME GIDER, SESSIZCE YANLIS YIL KALIR ve her kapiyi gecer.
    (KASA olctu, 10 Ekim 2026, K1 devir sinavi.)
    ⇒ `arac/gun.py` bu isi dogru yapiyor ve bu dosya onu HIC import
      etmiyordu — "cagirani olmayan kapi"nin bir ornegi daha.
    DENKLIK: gun.py 1970-01-01 = 0 · toordinal 719163 ⇒ + 719163.
    """
    return _gun.gun(tam(pad(s))) + 719163


# ---------------- Değişmez 1 — sahipsizlik yok ----------------
def degismez1(Y):
    def ir(periods, g):
        return bool(periods) and any(gn(p["f"]) <= gn(g) < gn(p["t"]) for p in periods)

    sahipsiz = {}
    # ⚠️ Kesitler 1300'den başlıyordu ve KURULUŞ DEVRİNİ (1281-1300) hiç
    # örneklemiyordu. İnegöl ile Bilecik'in 1281-1299 arası sahipsiz olduğu
    # bu yüzden aylarca görünmedi — Osmanlı çekirdeğinin tam ortasında iki
    # delik. Kuruluş devri seyrek örneklenemez: en hareketli dönem odur.
    # 8 KASIM 2026 (EMRELİC CUMA kararı, KASA CUMA ölçümü): kesitler 1920'de bitiyordu; 1940-2000
    # eklendi. Ölçüm (5530 yerleşim, ufuk 2000): yeni sahipsiz AD 0 — 311 → 311, tavan DEĞİŞMEDİ.
    # 2020 gibi ufuk-dışı yıl eklenmez (4690 yerleşimin son dönemi 2000'de biter ⇒ hepsi sahipsiz görünür).
    for yil in [1285, 1290, 1295] + list(range(1300, 2001, 20)):
        g = f"{yil}-06-15"
        for t in Y:
            kur = t.get("kur")
            if kur and gn(kur) > gn(g):
                continue
            # ⚠️ bit: — yerleşim ortadan kalktıysa sahipsizlik SORULMAZ. Motor
            # bu alanı 2026-07-30'da okumaya başladı (petek_epok); araç da
            # okumazsa yok olmuş nokta "sahipsiz" diye yanlış alarm üretir.
            # Örnek: Zaporijya Sıçı 1775'te yıkıldı, sonrasında sahibi olmaz.
            bit = t.get("bit")
            if bit and gn(bit) <= gn(g):
                continue
            if ir(t.get("d"), g) or ir(t.get("s"), g) or ir(t.get("v"), g):
                continue
            sahipsiz.setdefault(t["ad"], []).append(yil)
    return sahipsiz


# ---------------- Değişmez 1 — ZAMAN-GENİŞ-1008 KAPSAM DIŞI kovası ----------------
# 🔴 Koordinatör hükmü (ZAMAN-GENİŞ-1008): UFUK − VERI_UFKU (`girdi.ufuk_devirleri`)
# yıllarında noktasız/sahipsiz yerleşim DELİK SAYILMAZ — ama YOK DA SAYILMAZ.
# DÖRT ŞART (biri tutmazsa kova KURULMAZ):
#   (1) LİSTE — kalem adıyla (yerleşim · devir)
#   (2) ölçüt TARİH değil VERİ: o devire DOKUNAN tek bir s/d/v dönemi yoksa
#       kalem kovadadır; veri yazıldığı an KENDİLİĞİNDEN çıkar.
#   (3) gerçek borçla (`BEKLENEN_SAHIPSIZ`) ASLA toplanmaz, yan yana basılır.
#   (4) başında ZAMAN-GENİŞ-1008 beyanı.
# ⚠️ O devirde verisi OLAN ama örnek günde sahipsiz kalan nokta kovaya
#   GİRMEZ: o gerçek bir deliktir (ör. dönemi 1220'de başlayan nokta 1200'de)
#   ve AYRI satırda ADIYLA basılır — kovaya atmak borcu affederdi.
#   Bugün `degismez1` sayısına EKLENMEZ: tavan (BEKLENEN_SAHIPSIZ) yalnız
#   VERI_UFKU evreninde ölçülmüştür; yeni evren ayrı satırdır (§3.4).
# Örnek günler: her devirde 10 yılda bir `YYYY-06-15` (yarı açık [f, t)).
BEKLENEN_VERILI_DELIK = None   # None = TAVAN YAZILMADI ⇒ yalnız bilgi. Koordinatör yazar (§3.4-4).


def degismez1_kapsam(Y):
    """→ (kapsam_disi, verili_delik) — ikisi de [(ad, devir_adı)] LİSTESİ."""
    def dok(ps, f, t):
        return any(p.get("f") and p.get("t") and gn(p["f"]) < gn(t) and gn(p["t"]) > gn(f)
                   for p in (ps or []))
    def ir(ps, g):
        return any(gn(p["f"]) <= gn(g) < gn(p["t"]) for p in (ps or []))
    kapsam, delik = [], []
    for dad, df, dt in ufuk_devirleri():
        gunler = [_gun.dizgi(_gun.gun_sayisi(yil, 6, 15))
                  for yil in range(_gun.yil(gn(df)), _gun.yil(gn(dt)) + 1, 10)]
        gunler = [g for g in gunler if gn(df) <= gn(g) < gn(dt)]
        for y in Y:
            if not any(y.get(k) for k in ("s", "d", "v")):
                continue                  # kasten boş dolgu — zaten Değişmez 1'de
            sahnede = [g for g in gunler
                       if not (y.get("kur") and gn(y["kur"]) > gn(g))
                       and not (y.get("bit") and gn(y["bit"]) <= gn(g))]
            bos = [g for g in sahnede
                   if not (ir(y.get("d"), g) or ir(y.get("s"), g) or ir(y.get("v"), g))]
            if not bos:
                continue
            veri = any(dok(y.get(k), df, dt) for k in ("s", "d", "v"))
            (delik if veri else kapsam).append((y["ad"], dad, bos[0][:4]))
    return kapsam, delik


# ---------------- Değişmez 1b — pencere arası boşluk (ÖRNEKLEMESİZ) ----------------
# ⚠️ Değişmez 1 yukarıda KESİTLERLE ölçülüyor: 1285/1290/1295 ve sonra 20 yılda
# bir. Yirmi yıllık adım, ondan KISA sahipsiz pencereleri tamamen atlıyor.
# Yaşanmış (2026-07-30, Kuzey-Doğu Avrupa hazırlığı): Varşova'nın s: dizisi
#   {1795-10-24 → 1806-11-28 almanya}, {1815-06-09 → 1918-11-11 rusya}
# yani Varşova Dükalığı dönemi (1806-1815) hiç yazılmamış — Lehistan'ın
# başkenti dokuz yıl haritada DELİK. Kesitler 1800 ve 1820'yi örnekliyor,
# 1810'u hiç; hata bu yüzden aylarca görünmedi.
#
# Bu kontrol örnekleme yapmaz: her yerleşimin bütün s/d/v pencerelerini sıraya
# dizip aralarındaki boşluğu ARAR. Kesitli ölçüm kalıyor (kuruluş devri ve
# kasten boş noktalar için ondan okunuyor), bu onun üstüne biniyor.
#
# Penceresi HİÇ OLMAYAN noktalar buraya girmez — onlar kasten boş dolgu
# noktaları ve zaten Değişmez 1'in 34'lük sayısında görünüyorlar.
# 0 -> 1: Doha (Katar) 1913-07-29 → 1916-11-03 KASTEN açık. Osmanlı 1913'te
# çekildi, İngiliz himayesi 1916'da başladı; arada Al Sani'nin bağımsız
# şeyhliği var ve renkler.py'de Katar kimliği yok. Kuveyt ve Bahreyn ile aynı
# desen (ikisi de ilk penceresinden önce kasten sahipsiz). Diğer 19 boşluk
# kapatıldı: Bicâye ve Hacıbey s: bitişleri gerçek fetih gününe taşındı,
# Varşova Dükalığı (1806-1815) lehistan olarak yazıldı, Ankara bozgunu sonrası
# 16 Anadolu şehrine Timur hâkimiyeti (timurlu) eklendi.
# 1 -> 0: merkez oturum Doha'nın 1193 günlük deliğini kapattı (ab1df42):
# 1913-07-29 Osmanlı-İngiliz mukavelesi Osmanlı'yı Katar'dan çekiyor,
# 1916-11-03 İngiliz-Katar antlaşması himayeyi kuruyor, arada Âl Sânî
# şeyhliği kendi başına — s:{d:"katar"} yazıldı.
# ⚠️ BEKLENTİNİN TERS YÖNDE ESKİMESİ: sayı DÜŞTÜĞÜNDE de sabit güncellenmeli,
# yoksa denetim "0 <= 1" diye sessizce geçer ve deliğin geri açılmasını
# göremez. Tavan yalnız yukarı doğru değil, AŞAĞI doğru da takip edilir.
BEKLENEN_BOSLUK = 0

# 🔴 BEYAN EDİLMİŞ BOŞLUKLAR — 16 Ağustos 2026
#
# `degismez1b` yalnız `bit:`i muaf tutuyor; `kasitli_bosluk` / `bos:`
# alanlarını HİÇ OKUMUYOR. Bunu bir işçi oturum, koordinatörün verdiği
# reçeteyi UYGULAMADAN ÖNCE kodu okuyarak buldu (M-0609) — reçete
# *"boşlukları `kasitli_bosluk` ile kapat"* diyordu ve o çare `1b`yi
# KAPATMAZDI. `§11`: *aracın söylediğini yapmadan önce aracın ne
# ölçtüğünü anla.*
#
# ⇒ ÇARE YENİ BİR ALAN İCAT ETMEK DEĞİL (ölçüldü: aralık düzeyinde
#   boşluk beyanı ne şemada ne veride var; `bos:` NOKTA düzeyinde ve
#   "hangi ARALIK kasıtlı" diyemiyor). Çare, `1`/`1c` ikilisinde zaten
#   kullanılan mekanizma: BELGELENMİŞ olanı BELGESİZ olandan ayırmak.
#
# ⚠️ VE BU BİR TAVAN DEĞİL, ADLI BİR LİSTEDİR. Çıplak tavan (`<= 3`)
#   başka bir yerde doğan DÖRDÜNCÜ boşluğu üçüncüsü kapanınca gizler.
#   Liste, ADI VE UÇLARI tutmayan her boşlukta öter.
#
# Üçünün ortak sebebi tek: Songhay 1591'de Tondibi'de yıkıldı ve Nijer
# kavsinin ardılı kaynaklarda GÜN/YIL hassasiyetinde yazılı değil.
# Massina (1818-1862) ve Toucouleur (1852-1893) künyeleri yazıldı ve
# Cenne'yi kapsıyor; kalan aralıklar için kaynak SUSUYOR.
# 📌 Ve bu, Emre'nin kendi talimatının haritadaki karşılığıdır:
#   *"1281'de kayıtlı şehir ve devlet yoksa o dönemi DEVLETSİZ
#    göstermek zorundayız."* Boyanmamış Nijer kavsi bir kusur değil,
#   BEYANDIR.
BEYAN_EDILEN_BOSLUK = {
    # 18.12 KASA (post-it #265): 759 ile 1281 arasinda Kunduz icin sahip yazilmadi (okunmus kaynak yok); borc D-KASA-KUNDUZ-1218.
    ("Kunduz", "0759-01-01", "1281-01-01"),
    # 21.12 sad-hypatia (çöl sahipliği): Tibesti 1958→1960 — AEF künyesi t=1958-01-01 (yıl hassasiyeti), Çad künyesi f=1960-08-11;
    # arası Çad'ın Fransız Topluluğu'nda özerk cumhuriyet dönemi (28.11.1958, gün teyitsiz). Borç COL-1221-3.
    ("Tibesti", "1958-01-01", "1960-08-11"),
    # 18.12 KASA (post-it #259 noktalari): aralikta sahibi gosteren okunmus kaynak yok; borc D-KASA-LORIKAPAN-1218.
    ("Lori", "1101-01-01", "1281-01-01"),
    ("Kapan", "1170-01-01", "1281-01-01"),
    # 25.12 postit-371: Cebele (Jablah) 1101-1285 — TDV «Cebele» sahibi yıl düzeyinde ve çekişmeli (Ammâr/Tancred/Selâhaddîn/Templier) veriyor, tek devlete bağlanmadı; kayıtta neden: yazılı.
    ("Cebele (Jablah)", "1101-01-01", "1285-01-01"),
    # ⚠️ Bu satır İLK YAZILDIĞINDA `1700-01-01 → 1893-01-01`di ve nöbetçi
    # onu ANINDA "BAYAT BEYAN" diye bildirdi: nokta oturumu `massina`
    # (1818-1862) ve `tekrur` (1862-1893) dönemlerini yazmıştı, boşluk
    # 193 yıldan 118 yıla inmişti. ⇒ Beyan listesinin kendisi de bayatlar
    # ve bunu SÖYLEYEN bir dal olmadan bayatlığı görünmez.
    # 17.12: Tondibi günü HAKEM (HAVVA) ile 04-13 → 03-13 (Hunwick 2003; Kaba, JAH 22/4).
    ("Cenne (Djenné)", "1591-03-13", "1596-01-01"),
    # Poti (Faş Kalesi) 1640-1724 — POSTIT-104 (Emre, a seçeneği): TDV fas--gurcistan
    # kalenin 1640'ta İmereti/Guria/Megrelya birlikleriyle yıkıldığını söyler, yıkanların
    # orayı aldığını söylemez; inşa kararı 1723-12-23, yeniden inşa Mart 1724. Aralıkta
    # yerleşim YOK sayıldı (boşluk merdiveni ④), toprak komşu peteklere kalır.
    ("Poti (Faş Kalesi)", "1640-01-01", "1724-03-01"),
    # 🔴 Timbuktu 1430-1468 — TEVÂRİK (TUAREG) DÖNEMİ, 13.879 gün.
    # Beyan ZATEN YAZILMIŞTI ve kaynaklıydı; düşüren şey kayıt değil ARAÇ oldu.
    #
    # OPUS HAZIR KITA 107 yamayı `bos:"veri-yok"` + `neden:"kunye-yok — Tuareg
    # için devletler.js'te künye YOK"` alanlarıyla yazdı ve kaynağını okudu
    # (TDV `tinbuktu`: "Tinbüktü 1430'da Tevârikler'in eline geçti ve 1468
    # yılına kadar onlarda kaldı"). `_sahiplik_uygula.py` yalnız
    # d·s·v·isg·m·kaynak yazar (:318 ALAN_RX · :342 SKALER_ALANLAR) ⇒
    # `bos:` ve `neden:` HİÇBİR KÜMEDE YOK, sessizce DÜŞTÜ. `s:` ve `kaynak:`
    # indi, beyan inmedi — YAMANIN YARISI İNDİ, YARISI DÜŞTÜ.
    #
    # 🟢 Ve OK107 bunu ÖNCEDEN yazmıştı: "bu alanlar İNMEZ; dosya sahibinin
    # elle koyması gerekiyor — yoksa Timbuktu yine 'beyansız delik' sayılır."
    # Uyarı yazıldı, okunmadı, öngördüğü kusur gerçekleşti.
    #
    # Bağımsız doğrulama (OK128): devletler.js 438 künye, Tuareg/Tevârik/
    # Berber/Sanhâca/Masûfa/Iwellemmedan için 0 eşleşme ⇒ "künye yok" TUTTU.
    # İki uç komşularıyla hizalı: Valata `mali → 1430` · Gao `songhay → 1591`.
    #
    # 📌 §11'in "bir ders veriye SERBEST METİN olarak inerse inmiş sayılmaz"
    # dersinin BİR KADEME ÖTESİ: burada ders serbest metin DEĞİLDİ, doğru
    # biçimde YAPILANDIRILMIŞ bir alana yazılmıştı — ve onu düşüren şey
    # kaydın kendisi değil ARACIN ALAN KÜMESİ oldu. `grep` beyanı bulur
    # (yamada duruyor), `denetle.py` bulamaz (veride yok).
    # ⇒ BORÇ: `_sahiplik_uygula.py`ye `bos:`/`neden:` alanları eklenecek.
    #   O yapılana kadar beyan BURADA duruyor — beyanın yeri veri olmalıydı.
    # Timbuktu 1893-1894 — tekrur künyesi 1893-01-01'de bitiyor, TDV `tinbuktu`
    # Fransız ilhakını 1894 veriyor; aradaki yıl için kaynak YOK (uydurulmadı).
    # SAHRA-ALTI-AFRIKA-DENETIM 28 Ekim 2026: kayıp yama yer_yama_timbuktu_tam_0906
    # yerlesimler.js'e uygulandı; bu bir yıl BEYANDIR, eksik değil.
    ("Timbuktu", "1893-01-01", "1894-01-01"),
    # AVUSTURYA-MACAR-1027: Macaristan bölge noktası 796-895 (Avar halkasının düşüşü → Honfoglalás).
    # Karpat havzasının bu yüzyılı Frank/Bavyera marki, Avar kalıntısı (künye t=822) ve Büyük
    # Moravya arasında bölünüyor; sahip kaynakla tek kimliğe bağlanamadı (boşluk merdiveni ③).
    # 🔴 Cizre 1508-1515 — YEREL EMİRLİK, ve künyesi YOK. Beyan, kaynağın
    # kendi cümlesine dayanıyor; boşluk KAZA DEĞİL.
    #
    # `yerlesimler_ok107.js` 3 Eylül 2026'da bağlandı ve `1b` 0 → 1 oldu.
    # Kaydın kendi yorumunda TDV `cizre` (21.402 kr, okundu) alıntılı:
    #   "1508'de Cizre'yi Akkoyunlular'dan alan Emîr II. Şeref, şehirdeki
    #    MAHALLÎ YÖNETİMİ YENİDEN TESİS ETTİ."
    #   "Emîr Ali Bey döneminde KISA BİR SÜRE için Şah İsmâil'in idaresi
    #    altına giren şehir Ali Bey tarafından TEKRAR GERİ ALINDI."
    #   "Yavuz Sultan Selim … Cizre'yi de aldı."
    #
    # ⇒ 1508-1515 arası ne Akkoyunlu ne Safevî ne Osmanlı: Bohtan/Cizre
    # beyliğinin MAHALLÎ idaresi. Safevî hâkimiyeti TDV'nin kendi
    # ifadesiyle "kısa bir süre" ve gün VERİLMİYOR.
    # 🔴 İlk teşhisim `safevi` idi (komşu Nusaybin'in deseninden) ve
    # KAYDIN KENDİ YORUMU onu çürüttü — kayıt kaynağı okumuş, ben
    # emsale bakmıştım. `§11`: "rapor ne kadar iyi olursa olsun,
    # düzeltmeden önce sebebi kendin ölç" — burada sebep kayıttaydı.
    #
    # `devletler.js`te `cizre`/`bohtan`/`botan` künyesi ARANDI, YOK (ölçüldü).
    # ⇒ CİNS: `§11` sınavı — kaynak AÇIKÇA konuşuyor ("mahallî yönetim")
    # ama künye yok ⇒ `devletsiz` DEĞİL, "künye-yok". Kaynak susmuyor,
    # dizin susuyor.
    # 🟢 KAPANDI 14 Ekim 2026 (KUTU-F2-1014, 0043/H-0015): `cizre-botan` künyesi +
    #   BOYALAR rengi (ed84e4343) geldi, Cizre'ye s:cizre-botan 1508-01-01→1515-09-19
    #   yazıldı ⇒ ("Cizre", "1508-01-01", "1515-09-19") satırı SİLİNDİ (bayat beyan).
    #   Yorum tarih için bırakıldı. Cibri ikizi aşağıda, üretilmiş dosyada — ayrı iş.
    # 🔴 Katar Yarımadası (iç, dolgu) 1670-1868 — 72.317 gün, ve NİÇİN BU GECE
    # DOĞDUĞU bu satırın en öğretici yanı.
    #
    # Nokta ÖNCEDEN `s:[]` idi, yani HİÇ penceresi yoktu — ve bu dalın kendi
    # yorumu diyor: *"Penceresi HİÇ OLMAYAN noktalar buraya girmez."* 30 Eylül
    # 2026 gecesi `UYGULA-YERLESIM-0930` kayda iki pencere yazdı
    # (`s:` 1868-01-01→1871-09-20 ve 1913-07-29→1923-10-29, TDV `katar`
    # alıntılı). O an nokta `1b`nin EVRENİNE GİRDİ ve 1868 öncesi boşluğu
    # ölçülebilir hâle geldi.
    # ⇒ DERS: bir kaydın BİR KISMINI doldurmak, AYNI KAYITTA başka bir
    #   denetimi ötebilir — çünkü kayıt bir denetim evreninden başkasına
    #   taşınır. Kusur yeni doğmadı, GÖRÜNÜR oldu. (`§11` "denetim var ≠ o
    #   soruyu soruyor" ailesinin tersi: soru vardı, kayıt sorunun dışındaydı.)
    #
    # BOŞLUK KAZA DEĞİL, kaydın kendi `neden:` alanında kaynağıyla yazılı:
    #   "1559 öncesi ve 1670 sonrası … sahipsizlik KASITLI HÜKÜM DEĞİL:
    #    bağlılık BULUNAMADI (TDV katar 1559'dan 1776'ya atlıyor)"
    #   "1670 bitişi Lahsa/Ukayr benihalid geçişiyle hizalı; TDV riyad bu
    #    değişimi yalnız 'XVII. yüzyılın ikinci yarısı' diye veriyor, YILIN
    #    KENDİ KAYNAĞI BULUNAMADI"
    # Kayıtta `bos:"devletsiz"` var ve `§4` şartlı-komşu ①'in TAM
    # karşılanmadığı da beyanlı (rapor: `denetim/P06-ARAP-0914.md`).
    #
    # ⚠️ Bu nokta bir DOLGUDUR (`tur:"bolge"`, peteğin nerede biteceğini
    # belirler), şehir değil — sahipsizliği bir şehrin sahipsizliğiyle aynı
    # ağırlıkta değil. Ama `1b` dolgu/şehir ayrımı yapmıyor ve YAPMAMALI:
    # boyanmayan toprak, hangi noktadan doğduğuna bakılmaksızın boyanmıyor.
    #
    # 🔜 BORÇ: Benî Hâlid / Âl Sânî öncesi Katar için künye yazılırsa ya da
    #   TDV dışında kaynak bulunursa BU SATIR SİLİNİR. Komşu deseni hazır:
    #   Doha'nın 1193 günlük deliği (1913-1916) `s:{d:"katar"}` ile kapatıldı
    #   (ab1df42) — aynı yol buraya da açık, eksik olan kaynak.
    ("Katar Yarımadası (iç, dolgu)", "1795-04-01", "1868-01-01"),  # 1670-1795 Benî Hâlid (post-it #122)
    # (Cibri (Güçlü) 1508-1515 beyanı 29 Ekim 2026'da KALDIRILDI: dönem artık boşluk değil — BAYAT BEYAN uyarısı.)
}


def degismez1b(Y):
    """Pencereleri arasında sahipsiz aralık kalan yerleşimleri döker."""
    bulunan = []
    for y in Y:
        araliklar = []
        for kat in ("s", "d", "v"):
            for p in (y.get(kat) or []):
                if p.get("f") and p.get("t"):
                    araliklar.append((p["f"], p["t"]))
        if not araliklar:
            continue                      # kasten boş dolgu noktası
        araliklar.sort(key=lambda a: (gn(a[0]), gn(a[1])))
        # örtüşenleri birleştir (s×d/v örtüşmesi kasıtlı, bkz. dönem sağlığı)
        birlesik = [list(araliklar[0])]
        for f, t in araliklar[1:]:
            if gn(f) <= gn(birlesik[-1][1]):
                birlesik[-1][1] = max(birlesik[-1][1], t, key=gn)
            else:
                birlesik.append([f, t])
        bit = y.get("bit")
        for i in range(len(birlesik) - 1):
            bas, son = birlesik[i][1], birlesik[i + 1][0]
            # bit: sonrası boşluk BOŞLUK DEĞİLDİR — yerleşim sahneden çıkmıştır.
            if bit and gn(bit) <= gn(bas):
                continue
            gun = gun_no(son) - gun_no(bas)
            bulunan.append((gun, y["ad"], bas, son))
    bulunan.sort(reverse=True)
    return bulunan


# ---------------- Boşluk cinsi — kasıtlı boşluğun MAKİNE OKUNUR sınıfı ----------------
# BOŞLUK CİNSİ görevi (12 Ağustos 2026): `kasitli_bosluk:true` bugüne kadar
# yalnız yorumda geçiyordu, hiçbir denetim onu OKUMUYORDU (CLAUDE.md §11'in
# on birinci kusur sınıfı — "ders veriye SERBEST METİN olarak inerse inmiş
# sayılmaz"). `bosluk_cinsi` alanı bunu `if` ile sorulabilir yapar:
# devletsiz | veri-yok | kabile | insansiz | hata (SINAV: kaynağa sor —
# konuşuyorsa devletsiz, susuyorsa veri-yok; adlı ama künyesiz bir krallık/
# hanedan/şeyhlik anılıyorsa kabile; insan hiç yoksa insansiz; bayrağın
# kendisi şüpheliyse (gerçek boşluk yok ya da şema engeli) hata).
BEKLENEN_CINSSIZ = 0


def bosluk_cinsi_denetimi(Y):
    """kasitli_bosluk:true taşıyıp bosluk_cinsi'i olmayan kayıtları döker."""
    cinssiz = [y["ad"] for y in Y
               if y.get("kasitli_bosluk") is True and not y.get("bos")]
    dagilim = {}
    for y in Y:
        if y.get("kasitli_bosluk") is True:
            c = y.get("bos") or "(yok)"
            dagilim[c] = dagilim.get(c, 0) + 1
    return cinssiz, dagilim


# ---------------- Değişmez 2 — sessiz toprak değişimi yok ----------------
# ═══ 2s YER/TARAF ŞARTI — 20 Eylül 2026, DENETIM-YER-0920 ════════════════
# 🔴 ÖLÇÜLEN KUSUR (GLM taraması, 1.MURAT doğruladı — `glm/2S-YER-TARAMA.json`):
#   `2s` bir yabancı kırılmayı ±30 gün içinde HERHANGİ bir madde varsa kapalı
#   sayıyordu; maddenin o YERİ ya da TARAFLARI anlatıp anlatmadığını HİÇ
#   sormuyordu. Kapalı 1052 tarihin **343'ünde** madde ne yeri ne tarafları
#   anıyor. Vakalar, hepsi gerçek ve hepsi "kapalı" görünüyordu:
#       Mankup 1349 (Bizans→Teodoro)  ↔ "Mora Despotluğu'nun kuruluşu"
#       Tenochtitlan 1325 (Aztek doğuşu) ↔ "Konuralp'in Bolu yöresini fethi"
#       Moskova 1325 (Altınorda→Moskova) ↔ aynı madde
#       Aztek 1520-09-04              ↔ "Yavuz'un Çorlu'da vefatı"
#   ⇒ Takvim yakınlığı bir AÇIKLAMA DEĞİLDİR. `2s`nin bütün amacı "haritada
#     renk değişti, kullanıcı niçin değiştiğini okuyabiliyor mu" sorusuydu;
#     alakasız madde o soruya "evet" diyordu. Ölçüt yanlış soruyu soruyordu.
#
# 🟢 YENİ ŞART — bir maddenin kırılmayı KAPATMASI için ikisinden biri:
#   (a) YER: maddenin `yer_id`si kırılmanın yerleşimlerinden biri, YA DA
#       metninde (başlık+yer+gövde) yerleşimin ad çekirdeği ya da `m:` bölgesi
#       kelime sınırıyla geçiyor.
#   (b) TARAF: taraflardan biri madde BAŞLIĞINDA geçiyor (mevzu odur), YA DA
#       iki taraf (eski ve yeni sahip) tam metinde BİRLİKTE geçiyor (devri
#       anlatıyor).
#   ⚠️ GEVŞEK KOL KABUL EDİLMEDİ — "gövdede tek kelime devlet adı geçiyor"
#     ölçütü denendi ve ÇÜRÜDÜ: Marconi'nin radyo maddesi Nijerya'daki bir
#     kırılmayı, Mora Despotluğu maddesi de gövdesindeki "Bizans" teşhis
#     sözüyle Mankup 1349'u kapatıyordu. Teşhis sözü mevzu değildir.
#
# ⚠️ BİRİM DEĞİŞMEDİ: kapanış TARİH birimindedir (bir tarihte N yerleşim
#   kırılırsa madde birini anıyorsa tarih kapanır). Yerleşim birimine geçmek
#   ayrı ve çok daha büyük bir reformdur (7926 kırılmanın 3557'si sahte) —
#   ölçüldü, teslimde bildirildi, TEK BAŞINA YAPILMADI.
#
# ⚠️ ŞART YALNIZ `2s`DE: `d:`/`v:` (Değişmez 2) ve `isg:` (2i) kolları
#   DOKUNULMADAN eski davranışta kaldı — bu oturumun kalemi 2s'dir.
_2S_ESLEME = str.maketrans({
    "İ": "i", "I": "i", "ı": "i", "Ş": "s", "ş": "s", "Ğ": "g", "ğ": "g",
    "Ü": "u", "ü": "u", "Ö": "o", "ö": "o", "Ç": "c", "ç": "c",
    "Â": "a", "â": "a", "Î": "i", "î": "i", "Û": "u", "û": "u",
    "’": "'", "‘": "'", "”": '"', "“": '"', "–": "-", "—": "-",
})


def _2s_norm(s):
    """`denetim/ARAC-NORMAL-0903.py` norm()'unun kopyası — ve niçin KOPYA:
    o dosyanın adında tire var (import edilemez, importlib gerekir) ve
    `_madde_yeri_aniyor`ın yorumunda yazılı tuzak burada da geçerli —
    denetim modüllerini içeriden import etmek stdout sarmalayıcısını
    kapatıyor. `"İ".lower()` iki kod noktası verir; `casefold()` de çözmez."""
    import unicodedata as _u
    if not s:
        return ""
    s = s.translate(_2S_ESLEME)
    s = _u.normalize("NFKD", s)
    s = "".join(c for c in s if not _u.combining(c))
    return s.lower().strip()


# 🆕 KELIME-CAKISMA-YER-1006 — büyük/küçük harfi KORUYAN norm. `_2s_norm` ile aynı
#   dönüşüm, yalnız `lower()` YOK ⇒ iki metin karakter karakter hizalıdır (uzunluk eşit
#   değilse çağıran eski davranışa düşer). Niçin: `_2s_norm` büyük harfi silince özel ad
#   ile sıradan kelime ayırt edilemiyordu — "1351'den beri" kelimesi `Beri` yerleşimini,
#   "Ermenistan'a karşı" `Karşi (Nahşeb)`yi SAHTE YER kapanışıyla kapatıyordu (ölçüldü,
#   `denetim/KELIME-CAKISMA-YER-1006.md`).
_2S_KORU = str.maketrans({
    "İ": "I", "ı": "i", "Ş": "S", "ş": "s", "Ğ": "G", "ğ": "g",
    "Ü": "U", "ü": "u", "Ö": "O", "ö": "o", "Ç": "C", "ç": "c",
    "Â": "A", "â": "a", "Î": "I", "î": "i", "Û": "U", "û": "u",
    "’": "'", "‘": "'", "”": '"', "“": '"', "–": "-", "—": "-",
})

# 🆕 KELIME-CAKISMA-YER-1006 — adı aynı zamanda BAŞKA BİR ŞEYİN de büyük harfle yazılan
#   adı olan yerleşimler (norm kök). Büyük harf şartı bunları AYIRMAZ; ölçülen vakalar:
#     buna      ← "… antlaşması yaptı. Buna tepki gösteren Rabih …" (cümle başı zamir)
#     ordu      ← "Kızıl Ordu Azerbaycan'ı işgal etti" (ordu, Ordu şehri DEĞİL)
#     cotegipe  ← "1872 Loizaga-Cotegipe Antlaşması" (kişi/antlaşma adı)
#   Bu köklerin KÖK yolu yalnız maddenin `yer` ALANINDA geçerlidir (o alan yer listesi
#   taşır); `yer_id` ve merkez yolları etkilenmez. BEDELİ ölçülür: gövdede "Ordu'yu aldı"
#   artık kök yoluyla kapatmaz (bugün Ordu'nun gerçek kapanışı `yer_id` yolundan — ölçüldü).
#   Liste kapalıdır: yeni üye ancak BÜYÜK HARF şartının ayıramadığı, ölçülmüş bir sahte
#   kapanışla girer (`§3.4`: en iyi istisna yazılmayandır). `beri`/`karsi` bu yüzden
#   listede DEĞİL: ölçülen sahteleri küçük harfliydi, büyük harf şartı yetiyor.
_2S_ES_AD = frozenset({"buna", "cotegipe", "ordu"})

# 🆕 KELIME-CAKISMA-YER-1006b — EŞ-AD MUAFİYETİ SESSİZ OLMAZ (koordinatör şartı ③, D225).
#   `_2S_ES_AD` kökü maddede ÖZEL AD olarak (büyük harfle) geçip de YER kolunu muafiyet
#   yüzünden kapatamadığında birim ADIYLA bu kovaya düşer:
#     TARAF-KAPATTI · birim TARAF koluyla zaten kapalı — sayılır, basılır, hüküm değişmez
#     OLCULEMEDI    · başka hiçbir kol kapatmıyor ⇒ birim "açık" da "kapalı" da SAYILMAZ:
#                     `eksik`e girmez (2s AÇIK'ı büyütmez), kola sayılmaz (2sk'yı büyütmez),
#                     `olculemedi()` ile hükme girer ⇒ denetle.py ÇIKIŞ 2. "Ordu'yu aldı"
#                     diyen gerçek bir madde bu yoldan GÖRÜNÜR — sessizce açık kalmaz.
#   Kayıt: (tarih, yerleşim, durum, madde başlığı). `degismez2(yer_sarti=True)` sıfırlar.
ES_AD_MUAF_2S = []


def _2s_es_ad_gecer(o, ad, kok):
    """Eş-ad kökü maddede özel ad olarak geçiyor ama `yer` alanında / `yer_id`de DEĞİL mi?
    (= muafiyet bu maddeyi YER kolundan düşürdü)."""
    if kok not in _2S_ES_AD:
        return False
    if (o.get("yer_id") and o["yer_id"] == ad) or _2s_gecer(o.get("nrm_yer", ""), kok):
        return False
    return _2s_ozel_ad_gecer(o, kok, ad)


def _2s_es_ad_rapor():
    """2sk satırlarının altına EŞ-AD kovasını basar; OLCULEMEDI varsa hükme sokar."""
    olc = [k for k in ES_AD_MUAF_2S if k[2] == "OLCULEMEDI"]
    trf = [k for k in ES_AD_MUAF_2S if k[2] == "TARAF-KAPATTI"]
    print(f"            EŞ-AD  YER kolundan MUAF (`_2S_ES_AD`): {len(ES_AD_MUAF_2S)} birim "
          f"· TARAF-KAPATTI {len(trf)} · ÖLÇÜLEMEDİ {len(olc)}")
    for _d, _ad, _du, _b in ES_AD_MUAF_2S:
        print(f"              {_du:13} {_d}  {_ad}  ← {(_b or '')[:60]}")
    if olc:
        olculemedi("Değişmez 2sk eş-ad",
                   f"{len(olc)} birim eş-ad muafiyeti yüzünden YER kolunda sorulamadı: "
                   + ", ".join(f"{a} {d}" for d, a, _, _ in olc[:4]))


def _2s_kor(s):
    """`_2s_norm`un büyük/küçük harfi KORUYAN ikizi (bkz. `_2S_KORU`)."""
    import unicodedata as _u
    if not s:
        return ""
    s = s.translate(_2S_KORU)
    s = _u.normalize("NFKD", s)
    s = "".join(c for c in s if not _u.combining(c))
    return s.strip()


def _2s_ozel_ad_gecer(o, nrm_ad, ham_ad):
    """YER kolu kök yolu: ad kelime sınırıyla geçiyor VE ham metinde BÜYÜK harfle başlıyor mu?
    Resmî adı küçük harfle başlayan yerleşimde (`el-…`, `de …`) harf şartı aranmaz.
    `kor` yoksa ya da hizası bozuksa eski `_2s_gecer` davranışına düşer (ölçüm aracı uyumu)."""
    if not nrm_ad or len(nrm_ad) < 3:
        return False
    nrm, kor = o.get("nrm", ""), o.get("kor")
    if kor is None or len(kor) != len(nrm):
        return _2s_gecer(nrm, nrm_ad)
    kucuk_resmi = (ham_ad or "")[:1].islower()
    for esl in re.finditer(r"(?<![a-z0-9])" + re.escape(nrm_ad) + r"(?![a-z0-9])", nrm):
        if kucuk_resmi or kor[esl.start()].isupper():
            return True
    return False


def _2s_gecer(nrm_metin, nrm_ad):
    """Kelime sınırıyla geçiyor mu? (norm düzleminde, 3 harften kısa ad sayılmaz)"""
    if not nrm_ad or len(nrm_ad) < 3:
        return False
    return re.search(r"(?<![a-z0-9])" + re.escape(nrm_ad) + r"(?![a-z0-9])",
                     nrm_metin) is not None


_2S_KUNYE = {}


def _2s_kunye_adlari():
    """devlet id → norm'lu ad adayları (tam ad + yeterince uzun ilk kelime)."""
    if _2S_KUNYE:
        return _2S_KUNYE
    try:
        sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
        import girdi
        kayitlar = girdi.oku_devletler()
    except Exception:
        kayitlar = []
    for k in kayitlar:
        sid = k.get("id")
        if not sid:
            continue
        n = _2s_norm(k.get("ad") or sid.replace("-", " "))
        adaylar = [n] if len(n) >= 3 else []
        parcalar = n.split()
        if parcalar and len(parcalar[0]) >= 4 and parcalar[0] not in adaylar:
            adaylar.append(parcalar[0])
        _2S_KUNYE[sid] = adaylar
    return _2S_KUNYE


# 🆕 Taraf TAKMA ADI (ONCE1281-CISLEITHANIA-1005): künye adından türeyen aday
#   maddelerin kullandığı kısaltmayı kaçırıyor. Ölçülen vaka: Rapallo maddesi
#   "İtalya ile SHS Krallığı arasında" diyor, `yugoslavya`nın adayları yalnız
#   "sirp-hirvat-sloven …" ⇒ 8 ada birimi açık kaldı. Liste DAR tutulur: her
#   satır bir ölçülmüş kaçırma olmalı (gevşek kol çürüdü — blok başı).
_2S_TAKMA = {"yugoslavya": ["shs"]}


def _2s_taraf_adaylari(sid):
    ix = _2s_kunye_adlari()
    if sid in ix:
        return ix[sid] + [a for a in _2S_TAKMA.get(sid, []) if a not in ix[sid]]
    n = _2s_norm((sid or "").replace("-", " "))
    return [n] if len(n) >= 3 else []


# ═══════════════════════════════════════════════════════════════════════════
# 🆕 🔴 KAPANIŞIN SINIFI (5 Ekim 2026) — "kapalı" tek bir şey DEĞİL
#   ONCE1281-OK109-SUPURGE-1004 ölçtü: 2s'in kapalı kırılmalarının YARISI yer
#   düzeyinde DOĞRULANMAMIŞ.
#     kapalı 2s kırılması (yer×gün)   3160
#       YER anılarak kapanan          1558  (%49)
#       YALNIZ TARAF ile kapanan      1602  (%51)
#   Taraf kolu (`_2s_tarafi_aniyor`) bilerek kurulmuş bir kuraldır (rejim
#   değişimi: "1920 →tbmm" gibi maddeler yeri saymadan devreder) AMA ölçtüğü
#   şey *"o gün o DEVLETİN bir olayı var"*, *"bu YER o gün el değiştirdi"*
#   DEĞİL. ⇒ Künyeden devralınmış sahte günler (D207) tam bu yarıda saklanır;
#   Avusturya-109 bunun ilk yakalanan örneğiydi (109 nokta tek güne yazılmış,
#   günün kaynak desteği SIFIR, ve kapı "kapalı" diyordu).
#   En büyük taraf-kolu kovaları: 1920 →tbmm 214 · 1736 safevi→afsar 129 ·
#   1747 afsar→zend 127 · 1867 ing-kuzey-amerika→kanada 124 · 1889 Brezilya 92.
#
#   ⚠️ BU BİR GEVŞETME DEĞİL, GÖRÜNÜRLÜK: hiçbir ihlal eklenmiyor, hiçbir
#   tolerans değişmiyor. AÇIK sayısı ve hükmü BİREBİR aynı kalıyor; tek
#   değişen, 1.602 birimin artık ADIYLA sayılması ve tavanının bugünkü
#   ölçümde DONMASI (8a'da yapılanın aynısı). Tavan yalnız GERİLEMEYİ bloke
#   eder; iyileşince indirilir.
# ═══════════════════════════════════════════════════════════════════════════
KAPANIS_2S = {"yer": 0, "yalniz_taraf": 0, "acik_kovada": 0,
              "maskeli_yer": 0, "maskeli_yalniz_taraf": 0,
              "gun_yer": 0, "gun_yalniz_taraf": 0,
              "ocak1_yer": 0, "ocak1_yalniz_taraf": 0}
# 🆕 6 Ekim 2026 — OCAK-1 KOVALARI BİRİM BAŞINA (W41b ölçtü, koordinatör onayı: SENARYO B).
#   `YYYY-01-01` kırılması yıl-temsilîdir: o kovadaki yerler aynı OLAYI değil aynı YILI
#   paylaşır. Kova eşitliği bir olay iddiası taşımadığı için "kovadaki HER yer açıklanmalı"
#   (Mankup 1349) kuralı orada maske üretir: ölçüldü (47290f11) maskeli TARAF'ın %58'i
#   (348/597) ve maskeli YER'in %42'si OCAK-1 kovalarındaydı; OCAK-1 kovalarının yalnız
#   %19'u kapanıyordu (gün kovalarında %54). Uç vaka 1794-01-01: 5 Kanada noktası 126
#   alakasız taraf birimini görünmez tutuyordu.
#   ⇒ OCAK-1 kovasında AÇIKLANMIŞ her birim kendi başına GÖRÜNÜR sayılır, MASKELENMEZ.
#   🔴 YALNIZ SAYIM değişir, HÜKÜM DEĞİŞMEZ: kovanın AÇIK/KAPALI kararı (Mankup kuralı),
#   2s AÇIK sayısı, YIL-TEMSİLÎ BORÇ ve KAPSAM DIŞI aynen kalır.
#   `yer`/`yalniz_taraf` = GÜN + OCAK-1 toplamı (öteki araçlar bu anahtarları okuyor —
#   anlamları "görünür kapalı" olarak korunur). `maskeli_*` artık YALNIZ gün kovalarıdır.
#   Görünür+maskeli TARAF toplamı (tavanın sorduğu sayı) bu değişiklikle KIPIRDAMAZ:
#   OCAK-1'in maskeli birimi görünüre geçer, toplam aynı kalır (sınav:
#   `denetim/ARAC-2SK-OCAK1-SINAV-1006.py`).
# 🆕 🔴 ÜÇÜNCÜ SAYI (5 Ekim 2026, ONCE1281 ölçtü) — "acik_kovada": SAYACIN MASKESİ.
#   `degismez2` güne göre TEK KOVA kurar ve kovadaki TEK bir yer açıklanmazsa kovadaki
#   HİÇBİR birim kapalı sayılmaz (`eksik` dolu ⇒ fark 31 ⇒ AÇIK). Sonuç: büyük bir kova
#   tek bir eksik yüzünden tamamen görünmez olur.
#   ÖLÇÜLEN VAKA (5 Ekim 2026 FOTOĞRAFI — BAYATLADI, aşağıya bak): 1918-11-11 kovasında
#   123 yerleşim, kova AÇIK, eksik YALNIZ 'Gdansk' ⇒ öteki 122 birim 2sk'da SAYILMIYORDU.
#   🔴 YENİDEN ÖLÇÜLDÜ (6 Ekim 2026, makine/umit ab2c57a4, W41 maske.py, KAPANIS_2S ile
#   3/3 çapraz): 1918-11-11 kovası 28 YER + 75 TARAF açıklanmış, AÇIKLANMAMIŞ 4 —
#   Częstochowa · Gdansk · Varşova · Łódź. "Yalnız Gdansk" artık DOĞRU DEĞİL (W54 de
#   ölçtü). Bu cümle de bir fotoğraftır; tarihiyle okunur.
#   ⇒ Bugünkü `yalniz_taraf` sayısı (ve tavanı) o maskenin ARKASINDAN okunuyor. Gdańsk
#   tek başına açıklansa sayı 1602 → ~1697 olur (+95) ve **hiçbir veri kötüleşmez**.
#   📌 `D262`nin kardeşi ama AYRI: orada sensör DOYMUŞTU (tavan aşık), burada MASKELİ
#   (sayı eksik ölçülüyor). Doymuş sensör değişimi göstermez; maskeli sensör YANLIŞ
#   BÜYÜKLÜK gösterir — ikincisi daha tehlikeli, çünkü sayı güven telkin eder.
#   ⇒ Bu üçüncü sayı maskeyi GÖRÜNÜR kılar; tavan hesabına GİRMEZ, yalnız basılır.
# 🔴 1602 → 1635 (5 Ekim 2026, AVUSTURYA TAÇ YARISI indi) — ARTIŞ ÖLÇÜLDÜ, AÇIKLANDI
#   ve İNDİRİLEMEZ olduğu BİRİNCİL KAYNAĞA KARŞI sınandı:
#     34 taç noktası `s:`i antlaşma gününe (Trianon / Saint-Germain) taşıyor; o günün
#     kapanışları YER anmıyor ⇒ taraf kovasına düşüyor (+33).
#   🔴 ÇARE DENENDİ VE ÇALIŞMADI: dört antlaşmanın TAM METNİ okundu (Trianon 149 s. ·
#     Saint-Germain 137 s. · Rapallo · Büyükelçiler 1923, FOROST/Ungarisches Institut).
#     **69 noktanın 60'ı metinde HİÇ YOK** — Trianon ve SG devredilen ŞEHİRLERİ saymıyor,
#     yalnız sınır hattındaki köyleri. Geçen 9'un 5'i yalnızca DEMİRYOLU ADI olarak geçiyor
#     (reddedildi), 2'si örtülü sınır referansı (`D208` ⇒ eklenmez), 2'si gerçek devir
#     cümlesi (Zadar · Cres, Rapallo — zaten Cisleithania yarısında).
#     ⇒ `D261` çaresi (maddeye yer adı ekle) bu kalemde UYGULANAMAZ; eklemek antlaşmaya
#       söylemediğini söyletmek olurdu.
#   ⚠️ NİÇİN TAVAN YÜKSELTİLDİ, AŞIK BIRAKILMADI: `D262` bilerek aşık bırakılan tavanın
#     DEĞİŞİM SEZİCİ olmaktan çıktığını söylüyor. Buradaki artış ÖLÇÜLDÜ, SEBEBİ BİLİNİYOR
#     ve indirilemez; aşık bırakmak bir sonraki GERİLEMEYİ gizlerdi. Dondurma, susturma
#     DEĞİL — açıklanmış bir maliyeti yeni taban yapmaktır.
#   📌 Ve bu sayı HÂLÂ MASKENİN ARKASINDAN okunuyor (bugün 1665 birim açık kovalarda
#     sayılmıyor). Maske küçülünce taban YENİDEN kurulacak.
# 🔴 6 Ekim 2026 — TAVANIN ANLAMI DEĞİŞTİ (koordinatör kararı, ölçen UMIT, W41 bulgusu):
#   tavan artık GÖRÜNÜR yalnız-taraf + MASKELİ yalnız-taraf TOPLAMINI dondurur.
#   Sebep: eski tavan (1665) yalnız görünür sayıyı tutuyordu ⇒ bir kova KAPANINCA maskenin
#   arkasındaki taraf birimleri görünür olup tavanı AŞIYORDU — ölçüt İYİLEŞMEYİ cezalandırıyordu
#   (W33b: meşru bir Polonya maddesi +78 verdi). Toplam maske hareketine BAĞIŞIKTIR: kova
#   kapanınca görünür büyür, maskeli küçülür, toplam aynı kalır; GERÇEK yeni yalnız-taraf
#   kapanışı toplamı AŞAR ⇒ alarm çalar.
#   Ölçüm (yazmadan hemen önce, makine/umit ab2c57a4): görünür 1665 + maskeli 597 = 2262.
#   ⚠️ Maskeli pay AYRI SATIRDA basılır — tavanın açtığı 597'lik pay SESSİZ KALMAZ (§3.4①).
BEKLENEN_2S_YALNIZ_TARAF = 7488  # 23 ARALIK 2026 (KASA, MACAIR emri; kapi olcumu 20261223-162842, main+yama3): 7483 -> 7488 (+5). KAYNAK: 7483 HAVVA'nin yalniz kendi dalindaki olcumuydu; yama3 squash'inda 7 dal birlesti (sinir-dunya-veri-emrelic tek basina +3 olcmustu: Singapur/Sina/B.Yeni Gine; kalan +2 birlesim; F8/isg: donusumu sinir kirilmalarini yer adiyla kapatir/arttirir). Onceki not: # 23 ARALIK 2026 (HAVVA, Guneybati Afrika + Ruanda-Urundi F8 yamasi): 7495 -> 7483 (-12, IYILESME). OLCULDU (2s birim dokumu): 18 GBA + 2 Ruanda-Urundi yerlesiminin 1919-06-28 kirilmasi yeni Versay maddelerinin yer alaniyla YER olarak kapaniyor. ONCEKI: 23 ARALIK 2026 (HAVVA, Kamerun F8 yamasi): 7503 -> 7495 (-8, IYILESME). OLCULDU (2s birim dokumu): 13 Kamerun yerlesiminin 1919-06-28 kirilmasi (Versay imzasi, isg: 1914/1916) yeni Versay-Kamerun maddesinin yer alaniyla YER olarak kapaniyor; eski 1916 kirilmalari taraf ile kapaniyordu. ONCEKI: 23 ARALIK 2026 (HAVVA, MACAIR emri; olcum sinir-dunya-b-havva-1223 = main e944cd257 + Rodezya yamasi): 7439 -> 7503 (+64). OLCULDU (2s birim dokumu): +64'un TAMAMI Rodezya-Nyasaland Federasyonu yamasinin 32 yerlesimi x 2 kirilma (1953-08-01, 1963-12-31), hepsi YALNIZ TARAF ile kapaniyor (m-030194 kurulus + 1963 dagilis maddesi); ayni federasyonun onceden var olan Bulavayo ve Buyuk Zimbabve birimleri de ayni koldan kapaniyordu. Maddelere 32 yer adi yazmak metni olcer icin sisirmek olurdu, secilmedi. ONCEKI: 22 ARALIK 2026 (KASA, MACAIR/Emre emri; olcum main 00a48c3a): 5938 -> 7439 (+1501). Sayi 19.11de 5975 idi, tavan bir aydir ASILIYORDU (bilgi satiri, ihlal degil); artis harita-2000/kunye-devralma ve yeni-dunya dalgalarinin yer-duzeyi dogrulanmamis kapanislaridir, tek bir dal degil. ONCEKI: 15 KASIM 2026 (KASA, UMIT ikinci dalga birlesimi, olcum): 5927 -> 5938 (+11; yeni kunye devralmalari). ONCEKI: 15 KASIM 2026 (KASA, KOSU 38 inisi, olcum): 5892 -> 5927 (+35; iniş birleşimi tam denetle, gövde yenilendi). ONCEKI: 14 KASIM 2026 (KASA batch 17, tam denetle olcumu): 2246 -> 5892 · ONCESI: 10 EKIM (ABD-1010): 2258 -> 2246, ASAGI yon IYILESME — 11 ABD kaydindaki ODUNC SAHIP duzeltildi (Oregon 7'si 1818-46 ortak idare __BOSLUK__ beyanli, sonra abd 1846-06-15 Avalon imza gunu · Astoria ek ingiltere 1813-12-12 -> 1818-10-06 · Duluth 1793 · Grand Portage fransa/1763 ingiltere/1783 abd · Keweenaw ojibwe -> 1842-10-04 La Pointe · Pembina 1818-10-20). Aletin kendi onerisi: 'IYILESME: tavan 2258 -> 2246 (12 birim)'. KASA olctu, koordinator yazdi, AYNI COMMIT (§3.4 ②④). # 10 EKIM (KANADA-1010): 2265 -> 2258, ASAGI yon IYILESME — 85 kayitta 1867-07-01 odunc ucu gercek devir gunlerine cevrildi (RL 1870-07-15 · BC 1871-07-20 · PEI 1873-07-01 · Labrador 1923-10-29 pencere ucu), kaynak justice.gc.ca Enactment 3/4/6 BIREBIR. Aletin KENDI onerisi: '🟢 IYILESME: tavan 2265 -> 2258 yapilabilir (7 birim)'. KASA olctu, koordinator yazdi (§3.4 ④) ve KANADA diffiyle AYNI COMMIT'te (§3.4 ②). 🔴 VE BU KOORDINATORUN ONCEKI HUKMUNUN DUZELTMESI: '2sk'yi iki akis oynatiyor, tavani SON INEN yazar' demistim; YANLIS. Bosluk birakmak, INIS-A-PARTI'nin acikladigi SEBEBI olmayan +6'lik gerilemesini o 7 birimlik payin icinde GIZLERDI. Tavan iyilesmeyi ANINDA izler; bir sonraki gerileme o SIKI tavanda otmek ZORUNDA kalir. # 9 EKIM (dalga 2): 2253 -> 2265 · BOSNA-MACAR-0087 (D205 kimlik hatasi: Mohac'tan sonra 25 nokta avusturya -> macaristan-habsburg; TDV budin/hirvatistan/macaristan). YUKARI yon YENI KAPSAM: 4230 kapanisin 2115'i yalniz-taraf, TARAF kovasi 137 -> 151 adiyla olculdu. denetle.py'nin kendi ifadesi: 'IHLAL DEGIL, BORC' — ACIK sayisini ve hukmu etkilemez. 📌 Isci 2265 ONERDI ve TUTTU: bu tavana dokunan TEK diff oydu (dalga 1'de dort diff dokunuyordu, hicbiri tutmamisti) · ONCESI: dalga 1 2251 -> 2253
# AYNI commit (§3.4②). Ölçüm yazmadan hemen önce (§3.4⓪): önce 2250 · sonra 2251. Yeni kalem
# Darende'nin 1400 Dulkadir kazancı (kıtanın hipotezi; `--ayrinti` 2sk'yi tek tek BASMADIĞI için
# teşhis edilemedi — bu bir KAPI KUSURU, §3.4⑤ "liste, sayı değil"; ayrı kalem açıldı).
# ⚠️ Bu sayaç 9 Ekim gecesinin EN ÇOK OYNAYAN tavanı: MOSTAR 0 · GÜRCİSTAN 0 · ARTUKLU 0 ·
# DIVRIGI +1 · (bekleyen: HAYALET +2 · SABLON +3 · DOGU-1533 +8). Her inişte YENİDEN ölçülüyor.
# 2246 → 2250, 6 Ekim: KELIME-CAKISMA-YER-1006c eşleştirici yaması (AYNI commit, §3.4②).
#   +4 = 4 SAHTE YER kapanışının kalkması (KELİME-ÇAKIŞMASI 1006). Borç artışı DEĞİL, görünürlük kazancı.
#   ADIYLA: Karşi (Nahşeb) 1920-09-02 ("Ermenistan'a karşı") · Buna (Bouna) 1897-01-01 (cümle başı
#   zamir) · Ordu (Bayramlı) 1920-04-23 ("Kızıl Ordu") · Cotegipe 1889-11-15 ("Loizaga-Cotegipe
#   Antlaşması") — dördü de TARAF koluyla kapalı; 2s AÇIK ve 4177 kapalı aynen. Taban makine/umit
#   c53f5637: yamasız ÖLÇÜM 2246 (= tavan) · yamalı ÖLÇÜM 2250 — yazmadan hemen önce koşturuldu.
#   📌 1006 ölçümünde (62e270eb) 5. sahte Beri 1406-10-21 idi; 07cb6062'den beri YER birimi değil —
#   SEBEBİ ÖLÇÜLMEDİ. Eş-ad muafiyetinin kovası (`ES_AD_MUAF_2S`) 2sk satırının altında ADIYLA basılır.
#   → 2246 (önceki değer) — 2247 → 2246, 6 Ekim akşamı: BANAT-TRIANON maddesi.
# 🟢 İYİLEŞME, ve kalıbı kayda değer: tavan bir TAVAN ARİTMETİĞİYLE değil, EKSİK BİR
#   MADDE YAZILARAK düştü. Lugos/Temeşvar/Yanova'nın 1920-06-04 birimleri "yalnız TARAF"
#   kapanıyordu çünkü Banat'ın Trianon devrini ADIYLA anan bir madde YOKTU. Madde yazıldı,
#   birimler YER'den kapandı, ve tavan 2247'nin ALTINA indi. `§3.4(3)`ün "kapatan iş"i.
#   ⚠️ Lugos'un 1918-11-11 birimi hâlâ YER 0/TARAF 7 — yani Lugos'un yarısı açık kaldı;
#     bu madde 1920 devrini anlatıyor, 1918 Sırp işgalini değil.
# 🔴 VE BİR KOORDİNATÖR HÜKMÜ GERİ ALINDI, sebebi yazılıyor çünkü ayrım ince:
#   "Yanova `m:\"Temeşvar\"` üzerinden MERKEZ kolundan kapanıyor, bunu tesadüfî kapanma
#   sayıyorum ⇒ tavan 2248 olsun" demiştim. YANLIŞ, ve niçin: tavan ÖLÇÜMÜN KENDİSİDİR
#   (`§3.4(0)`), bir ölçüt itirazının yeri DEĞİL. 2248 yazmak, ölçüm 2246 iken iki
#   puanlık SESSİZ PAY bırakmak olurdu — `§3.4(3)`ün yasakladığı şeyin aynısı.
#   ⇒ Tavan ÖLÇÜMÜ izler: 2246. İtiraz ise ÖLÇÜTE yöneliktir ve AYRI bir kalemdir:
#     "`m:` merkez kolunun YER kapanışı sayılması tesadüfî kapanma üretiyor mu?"
#     O ölçüt değişirse tavan onunla birlikte oynar. İki soruyu bir sayıya yüklemek,
#     ikisini de ölçülemez kılar.
# 📌 Önceki hâl: 1665 (görünür) → 2262 (görünür 1665 + maskeli 597), 6 Ekim sabahı.
#   → 2247 (6 Ekim 2026, UMIT-W33-POLONYA-1006c ile AYNI commit, koordinatör kararı — SON SEÇENEK):
#     1918-11-11 "Polonya'nın bağımsızlığı" maddesi kovayı KAPATTI; +2 = ADIYLA iki YALNIZ-TARAF
#     kapanışı: Częstochowa · Łódź (Alman işgal idaresi o gün çöktü — meşru — ama madde onları
#     ANMIYOR). Önce yer düzeyinde kapatma denendi: maddenin kaynağı (Piłsudski Müzesi) iki yeri
#     1918 bağlamında ANMIYOR (Łódź yalnız ~1900 tutuklanmasında) ⇒ gövdeye eklemek YASAK
#     (Van⇐Tonga sınıfı). Gdansk bu kovadan Gdańsk düzeltmesiyle (90c9585c) çıktı.
#   → 2245 (6 Ekim 2026, YERID-IMZA-1006 ile AYNI commit, §3.4③): imza yeri düzeltilen 17
#     kırılma yalnız-taraftan YER koluna geçti — görünür 1665→1648 · maskeli 597 · toplam 2245.
#   🔴 BU EN BÜYÜK TEK SIÇRAMA — ve niçin kabul edildiğini yazıyorum, çünkü yarın
#   "neden bu kadar arttı" diye sorulacak.
#   Saint-Germain md. 91 emanet künyesi (`itilaf-emaneti`) 16 Cisleithania kaydını
#   `avusturya`dan alıp emanete, oradan halefe taşıyor. Doğan 29 yeni kırılmayı kapatan
#   maddeler ANTLAŞMAYI anıyor (Rapallo · Büyükelçiler Konferansı), tek tek YERLEŞİMİ
#   değil ⇒ taraf koluna düşüyorlar.
#   KARŞILIĞINDA ALINAN — ve bu yüzden takas doğru:
#     2s AÇIK 187 → 187   yeni açık YOK (SHS takma adı olmadan +1 olurdu; ikisi birlikte indi)
#     2sk YER  1570 → 1571  `D261`in İLK SAHİCİ UYGULAMASI: Rapallo md. 2-3'ün GERÇEK
#                            devir cümlesi (Zara/Zadar · Cherso/Cres) maddeye yazıldı
#     4c 127 · 4d 324 · D1 309  DEĞİŞMEDİ
#     MASKE 1662 → 1646     (16 birim daha görünür oldu)
#   📌 Ve asıl kazanç sayıda değil MODELDE: Avusturya-Macaristan 1918-11-11'de bitti;
#     `avusturya` künyesinin Dalmaçya'yı 1920'ye kadar tutması TARİHEN YANLIŞTI. `D205`
#     üç sınıfından ③ (ardıl yapı geçti) uygulandı — kısaltmak delik açardı.
#   ⚠️ KÜNYE ŞARTLI KABUL EDİLDİ: `tur:"emanet"` ile AÇIKÇA devlet olmadığı yazılı,
#     penceresi KAPALI (1919-09-10 → 1923-03-15), `kaynak:`ta md. 91'in birincil metni
#     alıntılı. Emsal var: `filistin-mandasi` · `suriye-lubnan-mandasi` zaten boyalı
#     kimlikler, yani atlas hukukî statüleri beyanlı olarak modelliyor.
#   ⚠️ BOYA BORCU BEYANLI: `renkler.py` yaması MOTOR TUZUNDA, tam inşa koşusuna
#     bekletiliyor (`denetim/ONCE1281-CISLEITHANIA-RENK-1005.diff`, nötr gri #9e9e9e).
#     O inene dek emanet toprakları BOYANMAZ — kusur değil, sıraya girmiş borç.
#   ⚠️ Ve ÖLÇÜM ÖNGÖRÜDEN 1 SAPTI: UFUK YER için 1572 dedi, kapı 1571 bastı. Sapma
#     muhtemelen aynı turda inen Bükreş `yer_id` düzeltmesinden; ÖLÇÜLMEDİ, ve
#     "tuttu" diye yazmıyorum.
#
# ÖNCEKİ (1635 → 1636) · EISENSTADT/ZIGETVAR (UFUK).
#   +1'in KARŞILIĞINDA 2s'de bir AÇIK KAPANDI: 188 → 187. Yani bu bir gerileme değil
#   TAKAS, ve takasın yönü doğru: `2s` ihlal sayar, `2sk` yalnız kapanışın SINIFINI
#   söyler. Bir açığı kapatmak, kapanışın taraf koluna düşmesinden önemlidir.
#   Ölçülen bütün satırlar: D1 309 · D2 623/0 · 2s 188→187 · 2i 154→161 (açık 1) ·
#   D7 727→730 (tavan 731) · 4c/mükerrer AYNI.
#   📌 UFUK bu +1'i ÖNCEDEN bildirdi ("2sk TARAF +1") ⇒ sürpriz değil, ölçülmüş bedel.
# ⚠️ AÇIK BORÇ: Eisenstadt kapanışı YER anmıyor. `D261` çaresi (maddeye yer adı
#   yazmak) burada DENENMEDİ — Burgenland devri için "Bundesheer Burgenland'a girdi
#   1921-11-13" maddesi yazılırsa kol YER'e dönebilir. Kuyrukta.


def degismez2(Y, O, kategoriler=("d", "v"), yer_sarti=False):
    """Belirtilen kategorilerin kırılmalarını ve ±30 günde maddesizleri döker.

    `yer_sarti=True` (yalnız `2s`): yakın madde ALÂKALI da olmalı — bkz.
    yukarıdaki "2s YER/TARAF ŞARTI" bloğu. Varsayılan False, yani `d:`/`v:`
    ve `isg:` kollarının davranışı BİREBİR aynı kaldı.

    ⚠️ `s:` VARSAYILANDA YOK VE BU BİR TASARIM DEĞİL, ON AYLIK BİR KÖRLÜKTÜ.
    CLAUDE.md §3'ün tek satırlığı `(y.d||[]).concat(y.v||[])` yazıyor; yani
    Değişmez 2 kurulduğundan beri **iki yabancı devlet arasındaki toprak
    değişimini hiç sormadı.** Osmanlı kazanır/kaybederse denetleniyor, Akkoyunlu
    Safevî'ye devrederse denetlenmiyordu — oysa harita ikisinde de renk
    değiştiriyor ve kullanıcı ikisini de görüyor.

    Ölçüldü (Oturum 13 buldu, burada doğrulandı): **566 `s:` kırılması, 115'inin
    ±30 günde maddesi yok.** En kötüsü 1469-01-01'de 70 kaydın Karakoyunlu'dan
    Akkoyunlu'ya geçmesi. 1503-01-01'de 37 kayıt Akkoyunlu'dan Safevî'ye geçiyor
    ve ölçütü TEKNİK OLARAK GEÇİYOR — 18 gün ötede "Osmanlı-Venedik Savaşı'nın
    sona ermesi" maddesi var. Yani `s:` eklenmesi tek başına yetmez; yanlış
    eşleşmeyi `denetle_eslesme.py` A bölümü sorar.

    `s:` ayrı çağrılıyor çünkü ayrı KADEMEDE raporlanıyor: `d:`/`v:` için açık
    sayısı 0 olmalı (İHLAL), `s:` için bilinen borç + tavan.
    """
    # 🆕 KAPANIŞIN SINIFI sayacı SIFIRLANIR (bkz. KAPANIS_2S yorumu). Yalnız
    #   `yer_sarti=True` dalı yazar, yani yalnız 2s çağrısı; d/v ve isg kolları
    #   bu sayaca DOKUNMAZ. Çağrı başına sıfırlamak şart: aynı koşuda degismez2
    #   üç kez çağrılıyor ve sayaç birikirse 2s'in sayısı yalan söyler.
    if yer_sarti:
        KAPANIS_2S["yer"] = 0
        KAPANIS_2S["yalniz_taraf"] = 0
        KAPANIS_2S["maskeli_yer"] = 0
        KAPANIS_2S["maskeli_yalniz_taraf"] = 0
        # 🔴 6 Ekim 2026 (W41b ölçtü): "acik_kovada" da çağrı başına SIFIRLANIR —
        #   sıfırlanmadığı için ikinci çağrıda 1654 → 3270 birikiyordu (ana akış tek
        #   çağrı yaptığından resmî sayı doğruydu; çoklu çağıran araç yanlış okurdu).
        KAPANIS_2S["acik_kovada"] = 0
        for _a in ("gun_yer", "gun_yalniz_taraf", "ocak1_yer", "ocak1_yalniz_taraf"):
            KAPANIS_2S[_a] = 0
        ES_AD_MUAF_2S.clear()      # 🆕 KELIME-CAKISMA-YER-1006b
    # `yer_id` da taşınıyor — aşağıdaki BERABERLİK BOZUCU için (bkz. en_yakin).
    ol = [{"g": gun_no(o["t"]), "b": o["b"],
           "yer": o.get("yer_id") or o.get("yer")} for o in O]
    if yer_sarti:
        for kayit_o, o in zip(ol, O):
            kayit_o["nrm"] = _2s_norm(" ".join([o.get("b") or "",
                                                o.get("yer") or "",
                                                o.get("d") or ""]))
            # 🆕 KELIME-CAKISMA-YER-1006: `nrm`in harf-koruyan ikizi + yalnız `yer` alanı
            kayit_o["kor"] = _2s_kor(" ".join([o.get("b") or "",
                                               o.get("yer") or "",
                                               o.get("d") or ""]))
            kayit_o["nrm_yer"] = _2s_norm(o.get("yer") or "")
            kayit_o["nrm_b"] = _2s_norm(o.get("b") or "")
            # 🔴 `nrm_y` = BAŞLIK + `yer` — GÖVDE (`d`) YOK. Merkez (`m:`) kolu
            #   yalnız bunu okur; sebebi `_2s_merkez_aniyor`da.
            kayit_o["nrm_y"] = _2s_norm(" ".join([o.get("b") or "",
                                                  o.get("yer") or ""]))
            kayit_o["yer_id"] = o.get("yer_id") or ""
        Y_KOK = {y["ad"]: _2s_norm(re.sub(r"\s*\(.*?\)", "", y["ad"] or "").strip())
                 for y in Y}
        # (ham ad, norm ad) — ham'ı `yer_id` ile TAM EŞİTLİK için tutuyoruz.
        Y_MERKEZ = {y["ad"]: (y.get("m") or "", _2s_norm(y.get("m") or ""))
                    for y in Y}
    kir = {}
    for y in Y:
        donemler = []
        for kat in kategoriler:
            donemler += (y.get(kat) or [])
        for p in donemler:
            for d, tip in ((p.get("f"), "kazanc"), (p.get("t"), "kayip")):
                if kirilma_disi(d):
                    continue
                kayit = kir.setdefault(d, {"t": tip, "ad": set(), "sahip": {}})
                kayit["ad"].add(y["ad"])
                # TARAF testi için: o gün bu yerleşimde eski/yeni sahip kim
                taraf = kayit["sahip"].setdefault(y["ad"], {"eski": "", "yeni": ""})
                taraf["yeni" if tip == "kazanc" else "eski"] = p.get("d") or ""
    acik = []
    for d in sorted(kir):
        gd = gun_no(d)
        # 🔴 BERABERLİK BOZUCU — 2 Eylül 2026, PAKET-0035-B'nin ölçümüyle.
        #
        #   Eski hâl: `min(ol, key=uzaklık)`. Aynı güne düşen BİRDEN ÇOK madde
        #   varsa hangisinin seçildiği LİSTE SIRASINA bağlıydı, yani RASTLANTI.
        #   Ölçüm (üç oturum bağımsız olarak aynı duvara çarptı):
        #       1299 Bilecik · 1417 Avlonya · 1513 Sin — ÜÇÜNDE DE doğru madde
        #       AYNI GÜN, AYNI KOVADA duruyordu ve eşleştirici onu SEÇMİYORDU.
        #   ⇒ Kusur veride değil ÖLÇÜTTE: "en yakın GÜN" bir maddeyi TEK BAŞINA
        #     belirlemiyor; gün eşitken ikinci bir ayırt edici gerekiyor.
        #
        #   ⚠️ VE BU, HÜKMÜ DEĞİŞTİRMEZ — kasten öyle kuruldu:
        #     tercih YALNIZ pencere İÇİNDEKİ (≤30 gün) maddeler arasında yapılır.
        #     Pencerede `yer_id` eşleşmesi yoksa eski davranış aynen sürer.
        #     Yani `fark > 30` kararı ve AÇIK sayısı BİREBİR aynı kalır;
        #     değişen tek şey RAPORDA HANGİ MADDENİN gösterildiği.
        #   📌 `denetle_eslesme.py`nin kendi uyarısı geçerli: A bölümünün
        #     şüphelilerinin bir kısmı DOĞRU eşleşmedir (Londra Protokolü 21
        #     noktayı adlarını saymadan devreder). O yüzden `yer_id` eşleşmesi
        #     bir ŞART değil bir TERCİH — bulunmazsa kimse suçlanmaz.
        if not ol:
            en_yakin, fark = {"g": gd, "b": "—"}, 0
        else:
            en_yakin = min(ol, key=lambda o: abs(o["g"] - gd))
            fark = abs(en_yakin["g"] - gd)
            if fark <= 30:
                adlar = kir[d]["ad"]
                yakinlar = [o for o in ol if abs(o["g"] - gd) <= 30]
                if yer_sarti:
                    # 🔴 ALÂKA ŞARTI — yakınlık artık TEK BAŞINA kapatmıyor,
                    #   VE SORU HER YERLEŞİME AYRI SORULUYOR.
                    #
                    #   🔴 NİÇİN AYRI AYRI — sınav noktası bunu mecbur etti:
                    #   1349-01-01 kovasında ÜÇ yerleşim var (Mora · Mankup ·
                    #   İnkirman) ve penceredeki tek madde "Mora Despotluğu'nun
                    #   kuruluşu" (yer_id = Mora). Mora için bu DOĞRU kapanış;
                    #   ama Mankup ile İnkirman Bizans'tan Teodoro'ya KIRIM'da
                    #   geçiyor ve maddede yokturlar. "Tarihte bir yerleşim
                    #   açıklandıysa tarih kapalıdır" ölçütü onları görünmez
                    #   yapıyordu — Mankup 1349 sahte kapanışının MEKANİZMASI
                    #   budur, kapatan maddenin alakasızlığı değil.
                    #   ⇒ Tarih ancak HER yerleşimi açıklanmışsa kapanır.
                    #
                    #   Rapora giden `adlar` artık AÇIKLANMAYANLARdır: hem satır
                    #   dürüst olur, hem `kapsam_disi` mesafeyi SUSAN noktadan
                    #   ölçer (açıklanmış komşusundan değil).
                    eksik, secim_havuz, _kol = [], [], []
                    for ad in sorted(adlar):
                        sah = {ad: kir[d]["sahip"].get(ad, {})}
                        # 🆕 KAPANIŞIN SINIFI (bkz. KAPANIS_2S yorumu): iki kol
                        #   AYRI sorulur. Hüküm DEĞİŞMEZ (`uyan` aynı küme), yalnız
                        #   hangi kolun kapattığı SAYILIR.
                        _yer_uyan = [o for o in yakinlar
                                     if _2s_yeri_aniyor(o, {ad}, Y_KOK, Y_MERKEZ)]
                        _taraf_uyan = [o for o in yakinlar
                                       if _2s_tarafi_aniyor(o, sah)]
                        uyan = _yer_uyan + [o for o in _taraf_uyan
                                            if o not in _yer_uyan]
                        # 🆕 KELIME-CAKISMA-YER-1006b: eş-ad muafiyeti SESSİZ OLMAZ
                        if not _yer_uyan:
                            _es = [o for o in yakinlar
                                   if _2s_es_ad_gecer(o, ad, Y_KOK.get(ad, ""))]
                            if _es:
                                ES_AD_MUAF_2S.append(
                                    (d, ad, "TARAF-KAPATTI" if uyan else "OLCULEMEDI",
                                     _es[0]["b"]))
                                if not uyan:
                                    continue   # ne eksik (AÇIK) ne kol (KAPALI)
                        if uyan:
                            secim_havuz += uyan
                            # 🔴 HENÜZ SAYMA: bu kırılma `eksik` yüzünden AÇIK
                            #   kalabilir ve o zaman bu birim KAPALI DEĞİLDİR.
                            #   Satırın etiketi "kapalı" diyor ⇒ yalnız kapanan
                            #   kırılmaların birimleri sayılır (ölçüldü: erken
                            #   sayınca 4814/2622/2192, doğrusu 3160/1558/1602).
                            _kol.append("yer" if _yer_uyan else "yalniz_taraf")
                        else:
                            eksik.append(ad)
                    # 🆕 OCAK-1 kovası: SAYIM birim başına (bkz. KAPANIS_2S
                    #   yorumu). Açıklanmış birim kovanın hükmünden BAĞIMSIZ
                    #   görünür sayılır; aşağıdaki hüküm (eksik ⇒ AÇIK) aynen.
                    _ocak1 = str(d)[4:] == "-01-01"
                    if _ocak1:
                        for _k in _kol:
                            KAPANIS_2S[_k] += 1
                            KAPANIS_2S["ocak1_" + _k] += 1
                    if eksik:
                        fark = 31          # açıklanmayan yerleşim VAR ⇒ AÇIK
                        kir[d]["eksik"] = eksik
                        # bu kırılma AÇIK ⇒ birimleri KAPALI sayılmaz — AMA ARTIK
                        #   ATILMIYOR, SAYILIYOR (bkz. KAPANIS_2S "acik_kovada"):
                        #   açıklanmış oldukları hâlde kovanın tek eksiği yüzünden
                        #   görünmez kalan birimler maskenin KENDİSİDİR.
                        #   (OCAK-1 kovasında maske YOK — birimler yukarıda sayıldı.)
                        if not _ocak1:
                            KAPANIS_2S["acik_kovada"] += len(_kol)
                            # 🆕 6 Ekim 2026: maske KOLA göre de sayılır — 2sk tavanı
                            #   görünür + maskeli TARAF toplamına bağlandı (bkz. tavan).
                            for _k in _kol:
                                KAPANIS_2S["maskeli_" + _k] += 1
                    elif not secim_havuz:
                        # 🆕 1006b: kırılmanın bütün birimleri eş-ad ÖLÇÜLEMEDİ ⇒ AÇIK'a
                        #   yazılmaz, KAPANIŞ'a sayılmaz; kova + çıkış 2 görünür kılar.
                        en_yakin, fark = min(yakinlar, key=lambda o: abs(o["g"] - gd)), 0
                    else:
                        en_yakin = min(secim_havuz, key=lambda o: abs(o["g"] - gd))
                        fark = abs(en_yakin["g"] - gd)
                        # 🆕 kırılma KAPANDI ⇒ birimlerin kolu ŞİMDİ sayılır
                        if not _ocak1:
                            for _k in _kol:
                                KAPANIS_2S[_k] += 1
                                KAPANIS_2S["gun_" + _k] += 1
                else:
                    esli = [o for o in yakinlar if o["yer"] and o["yer"] in adlar]
                    if esli:
                        # yer_id eşleşenler arasından yine EN YAKINI
                        en_yakin = min(esli, key=lambda o: abs(o["g"] - gd))
                        fark = abs(en_yakin["g"] - gd)
        if fark > 30:
            # açıklanmayanlar varsa rapor ONLARI gösterir (bkz. ALÂKA ŞARTI)
            gosterilecek = kir[d].get("eksik") or sorted(kir[d]["ad"])
            acik.append((d, kir[d]["t"], gosterilecek[:4], en_yakin["b"], fark))
    return kir, acik


# Merkez adının HEMEN ARDINDAN gelirse referansı DEĞİŞTİREN coğrafî cins
# isimleri (norm düzleminde: küçük harf, aksansız). "Basra körfezi" Basra
# SANCAĞI DEĞİLDİR; "İç Cezayir" Cezayir şehri değildir. Ölçüldü: bu koruma
# olmadan Cübeyl/Katîf/Ukayr 1795 kırılması "Kuveyt'te Sabah emirliği"
# maddesine "Basra körfezi" kelimesiyle bağlanıp sessizce kapanıyordu.
_2S_CINS = (r"(?:korfez|korfezi|denizi|deniz|dagi|daglari|ovasi|nehri|irmagi|"
            r"bogazi|adasi|adalari|vadisi|havzasi|yaylasi|colu|kiyisi|yolu)")


def _2s_merkez_aniyor(o, ham_m, nrm_m):
    """(a2) MERKEZ kolu — `m:` alanı üzerinden.

    🔴 20 Eylül 2026'da DARALTILDI ve sebebi ÖLÇÜLDÜ (`denetim/DENETIM-KAPI-0920.md`).
    Eski hâl `m:`yi BÖLGE sanıp tam metinde (`nrm` = başlık+yer+GÖVDE) arıyordu.
    Oysa `m:` bir bölge değil, `VERI-YAPISI.md:120`ye göre **k1/k2 MERKEZİNİN ADI**.
    Bir merkez adının gövdede geçmesi, o merkeze bağlı HER yerleşimin o maddeyle
    açıklandığı anlamına gelmez. Ölçülen vakalar:

        Beykoz (m:İstanbul)   ← "Anadolu Hisarı'nın yapımı"        (Beykoz geçmiyor)
        Segedin (m:Budin)     ← "Estergon ve İstolni Belgrad'ın fethi"
        Butrint (m:Yanya)     ← "Preveze'nin Fransızlardan alınışı"
        Benhâ + 3 (m:Kahire)  ← "İskenderiye'nin donanmayla teslim alınması"

    Dördünde de madde kırılan yeri ANMIYOR; yalnız merkezin adı gövdede
    geçiyor. Bu, `_2s_tarafi_aniyor`ın gevşek kolunun çürümesiyle AYNI kusur
    (bkz. oradaki not: *"Tek tarafın gövdede teşhis sözü olarak geçmesi
    SAYILMAZ"*) — aynı disiplin bir kol öteye uygulandı.

    YENİ ÖLÇÜT — merkez adı, maddenin YER BİLDİRDİĞİ alanlarda geçmeli:
      ① başlık ya da `yer` alanında (`nrm_y`), bileşik yer tuzağı hariç, VEYA
      ② maddenin `yer_id`si doğrudan merkezin KENDİSİ.
    ②'siz olmaz: Baf (m:Lefkoşa) ← "Kıbrıs'ın İngiliz idaresine bırakılması"
    maddesinin `yer` metni "Kıbrıs", `yer_id`si "Lefkoşa" — GERÇEK kapanış,
    yalnız ① ile kaybolurdu.

    📌 Yalnız ① (başlık) ile yetinmek ÖLÇÜLDÜ ve ÜÇ GERÇEK kapanışı bozuyordu:
    Berc Bû Areric 1838 · Cübeyl 1871 · Akīk 1885. Bu ölçüt onları korur.
    """
    if not nrm_m or len(nrm_m) < 3:
        return False
    if ham_m and o.get("yer_id") == ham_m:
        return True
    metin = o.get("nrm_y", "")
    for esl in re.finditer(r"(?<![a-z0-9])" + re.escape(nrm_m) + r"(?![a-z0-9])",
                           metin):
        kuyruk = metin[esl.end():esl.end() + 24].lstrip()
        if re.match(_2S_CINS + r"(?![a-z0-9])", kuyruk):
            continue          # bileşik yer adı — referans merkez DEĞİL
        return True
    return False


def _2s_yeri_aniyor(o, adlar, Y_KOK, Y_MERKEZ):
    """(a) YER kolu: madde kırılmanın yerleşimlerinden birini anıyor mu?

    ⚠️ İKİ AYRI KOL, İKİ AYRI GENİŞLİK — kasten:
      · yerleşimin KENDİ adı tam metinde (`nrm`) aranır — gövdede geçmesi
        güçlü delildir, çünkü kırılan yerin ta kendisidir;
      · MERKEZİN adı yalnız `nrm_y`de aranır (`_2s_merkez_aniyor`), çünkü
        merkez adı gövdede başka bağlamda kolayca geçer.
    """
    if o.get("yer_id") and o["yer_id"] in adlar:
        return True
    for ad in adlar:
        kok = Y_KOK.get(ad, "")
        # 🆕 KELIME-CAKISMA-YER-1006: kök yolu ÖZEL AD olarak geçmeli (büyük harf);
        #   eş adlı köklerde yalnız `yer` alanı sayılır (bkz. `_2S_ES_AD`).
        if kok in _2S_ES_AD:
            if _2s_gecer(o.get("nrm_yer", ""), kok):
                return True
        elif _2s_ozel_ad_gecer(o, kok, ad):
            return True
        ham_m, nrm_m = Y_MERKEZ.get(ad, ("", ""))
        if _2s_merkez_aniyor(o, ham_m, nrm_m):
            return True
    return False


def _2s_tarafi_aniyor(o, sahipler):
    """(b) TARAF kolu — Mankup 1349 sınavıyla kalibre edilmiş İKİ kol:
    ① taraflardan biri madde BAŞLIĞINDA geçiyor (maddenin mevzuu odur), ya da
    ② eski VE yeni sahip tam metinde BİRLİKTE geçiyor (madde devri anlatıyor).
    Tek tarafın gövdede teşhis sözü olarak geçmesi (ör. "Bizans İmparatoru …")
    SAYILMAZ — gevşek kol ölçüldü ve çürüdü (bkz. blok başı)."""
    for taraf in sahipler.values():
        for sid in (taraf.get("eski"), taraf.get("yeni")):
            if sid and any(_2s_gecer(o["nrm_b"], a)
                           for a in _2s_taraf_adaylari(sid)):
                return True
    for taraf in sahipler.values():
        eski, yeni = taraf.get("eski"), taraf.get("yeni")
        if eski and yeni and any(_2s_gecer(o["nrm"], a)
                                 for a in _2s_taraf_adaylari(eski)) \
                and any(_2s_gecer(o["nrm"], a)
                        for a in _2s_taraf_adaylari(yeni)):
            return True
    return False


def _madde_yeri_aniyor(baslik, adlar):
    """Bu madde, kırılmanın yerleşimlerinden BAHSEDİYOR mu?

    ⚠️ Bu Değişmez 2'yi A bölümüyle BİRLEŞTİRMEZ — ölçüldü ve birleştirmemek
    gerekiyor: `denetle_eslesme.py` A'nın 97 şüphelisinin bir kısmı DOĞRU
    eşleşmedir (Londra Protokolü 21 noktayı adlarını saymadan devreder).
    Burada yapılan yalnız RAPORU DÜRÜSTLEŞTİRMEK: Değişmez 2 hükmünü
    değiştirmiyor, "yakın madde var" cümlesinin yanına o maddenin ilgili
    olup olmadığını yazıyor. Kademe aynı, teselli kalkıyor.
    """
    # ⚠️ `denetle_eslesme`'yi IMPORT ETMİYORUM ve sebebi ölçüldü: o modül de
    # stdout'u TextIOWrapper ile sarıyor, koşan denetle.py'nin içinden import
    # edilince iki sarmalayıcı aynı buffer'ı sarıyor ve ilki çöp toplandığında
    # buffer KAPANIYOR — "ValueError: I/O operation on closed file". Bu tuzağı
    # denetle_statu.py'nin başında yazmıştım ve bugün yine düştüm. Kelime
    # sınırı ifadesi bu yüzden burada tekrarlanıyor: küçük bir kopya, ama
    # alternatifi aracı çökerten bir bağımlılık.
    m = (baslik or "").lower().replace("’", "'")
    for ad in adlar:
        kok = re.sub(r"\s*\(.*?\)", "", ad).strip().lower()
        if len(kok) >= 3 and re.search(f"(?<![{HARF}])" + re.escape(kok)
                                       + f"(?![{HARF}])", m):
            return True
    return False


# ---------------- Değişmez 2t — kırılmasız madde (aynadaki hâl) ----------------
# ═══ PAYDA `k:`DEN `etiket:`E TAŞINDI — KOORDİNATÖR kararı, ölçümle ═══
# Eski payda `k:` ∈ {fetih, kayip, antlasma} idi ve **kapanamayan** bir sınıf
# içeriyordu: ittifak antlaşmaları. Bir ittifak toprak değişimi İDDİA ETMEZ,
# dolayısıyla haritanın kıpırdamaması kusur değildir — ama eski ölçüt onu borç
# sayıyordu. Sonuç: her diplomasi maddesi tavanı bir artırıyordu.
#
# Ölçütün amacı tek cümle: **"madde toprak değişimi İDDİA EDİYOR ama harita
# kıpırdamıyor."** İddia belge TÜRÜNDEN değil, maddenin kendi etiketinden
# okunmalı. `etiket:` 1009 maddenin 1009'unda dolu (ölçüldü);
# `toprak-kazanc` 305 · `toprak-kaybi` 175.
#
# ÖLÇÜLDÜ: payda değişince 2t defteri **63 → 32**. Düşen 31'in çoğu tam
# hedeflenen sınıf — Kasr-ı Şirin, Vasvar, Amasya, Sened-i İttifak, beş ittifak
# antlaşması: statükoyu teyit eden ya da toprak devretmeyen belgeler.
#
# ⚠️ AMA İKİSİ YANLIŞ SEBEPLE DÜŞÜYOR: **Lozan** ve **Mudanya**. İkisi de toprak
# devrediyor; `etiket:` alanlarında `toprak-*` YOK. Yani ölçüt doğru, GİRDİSİ
# eksik. Bu bir etiket borcudur ve içerik oturumunun işidir — ölçütü onlara
# uydurmak (yani `k:`e geri dönmek) ittifak sınıfını geri getirirdi.
# 🔴 21 Eylül 2026 — EKO-BOLGE-0073 KÖR NOKTA ÖLÇTÜ (M-4886): bu ölçüt
# `toprak-kaybi` arıyordu, VERİ ise `toprak-kayip` yazıyor. Ham sayım:
# `toprak-kazanc` 491 · `toprak-kayip` 290 · `toprak-kaybi` 17.
# ⇒ Değişmez 2t, toprak KAYBI sınıfının 307 maddesinden yalnız 17'sini
# sınıyordu; 290 madde (%94,5) ölçütün dışında, SESSİZCE. Kazanç tarafı sağlam.
# Belge (VERI-YAPISI.md) ve denetim aynı yanlış yazımda birleşmişti — ikisi
# birbiriyle tutarlı, VERİYLE tutarsız. "Denetim var ≠ o soruyu soruyor."
#
# DÜZELTME SIRASI: önce etki ÖLÇÜLDÜ, sonra ölçüt genişletildi — defterin var
# olma sebebi bu. ÖLÇÜM (EKO-BOLGE, denetim/EKO-BOLGE-2T-YAZIM-0921.json,
# aleti denetle.py'yi MODÜL olarak yükleyip girdileri main() ile birebir kurar):
#     2t bugünkü ölçütle           =  1  (tavan 42)
#     2t `toprak-kayip` eklenince  = 11  (tavan 42 — AŞILMIYOR)
#     görünmeyen borç = 10 madde · kayıp×6 · antlaşma×2 · siyaset×1 · ?×1
# Eski yazım (`toprak-kaybi`, 17 kayıt) KABUL EDİLMEYE DEVAM EDİYOR; veriyi tek
# yazıma çekmek 290 kayda dokunmak demekti ve mükerrer riski taşıyordu.
def _toprak_iddiasi(o):
    """Madde toprak değişimi İDDİA EDİYOR mu? — `etiket:`ten okunur."""
    e = o.get("etiket") or []
    if not isinstance(e, list):
        e = [x.strip() for x in str(e).split(",")]
    return "toprak-kazanc" in e or "toprak-kaybi" in e or "toprak-kayip" in e



# ═══ `2s` UCUNCU SINIFI — KAPSAM DISI ════════════════════════════════════
# 🔴 NICIN VAR: olcut bugune kadar yalniz IKI sey diyebiliyordu, MADDELI ya
# da ACIK. Ucuncu bir hal olculdu ve ikisine de sigmiyor:
#     "bu kirilmanin maddesi bu kronolojide OLAMAZ"
# Gerceklesmis vakalar (6 Agustos 2026):
#     1689 Nercinsk    ↔ "Nis ve Vidin'in kaybi"                 +18g  MADDELI!
#     1858 Aygun       ↔ "Arazi Kanunnamesi"                      +9g  MADDELI!
#     1860 Pekin       ↔ "Tercuman-i Ahval'in yayina baslamasi"  +23g  MADDELI!
#     1905 Portsmouth  ↔ "San'a'nin geri alinmasi"                +4g  MADDELI!
#     1864 Cugucak     ↔ "Vilayet Nizamnamesi"                   +32g  ACIK
# Altisi da ALAKASIZ. Ve son satir meselenin ozeti: 1864 iki gun daha yakin
# olsa "MADDELI" sayilacakti. ⇒ Olcut "esik 30 mu 34 mu" sorusuna
# indirgeniyordu; oysa soru ESIK DEGIL, KAPSAM.
#
# ÖLÇÜT (PETEK/NOKTA parti 28): kirilmanin yerlesimi ile, O GUN `d:` ya da
# `v:` tasiyan EN YAKIN yerlesim arasindaki uzaklik. Yani "Osmanli kuresine
# uzaklik". Gerekcesi tek cumle: BU KRONOLOJI OSMANLI KRONOLOJISIDIR.
# 🟢 Ve veriden olculebiliyor: yeni alan, yeni etiket, yeni arastirma YOK.
#
# ESIK SECILMEDI, KRONOLOJIDEN OLCULDU. 413 konumlu maddenin kendi
# tarihinde Osmanli kuresine uzakligi (koordinator bagimsiz dogruladi):
#     %50 ve %75:  0 km   ← maddelerin YARISI dogrudan Osmanli topraginda
#     %90:  71 km · %95: 355 km · %99: 1.401 km · EN UZAK: 2.014 km
# ⇒ Bu kronoloji 2.014 km'den oteye HIC BAKMAMIS. Otesindeki bir kirilmanin
#   maddesi "yazilmamis" degil, YAZILAMAZ.
#
# 🟢 VE ESIK SABIT DEGIL: kronoloji dunya olaylarini kapsamaya baslarsa
#   (Boyut 7) esik KENDILIGINDEN buyur. Boylece bugunku yapisal sorun --
#   "dunya kapsamina cikan her parti 2s tavanini kalici yukseltiyor" --
#   kendiliginden cozulur, tavani elle yukseltmeye gerek kalmaz.
#
# ⚠️ SINIRLAR (parti kendi yazdi, aynen aliniyor):
#   · nokta bazli: cok noktali kirilmada EN YAKINI alinir (en muhafazakar)
#   · "uzak" ≠ "onemsiz" — Nercinsk dunya tarihi icin buyuktur, yalnizca
#     BU kronolojinin konusu degildir. Olcut ONEMI degil KAPSAMI olcer.
#   · FETRET (1402-1413): atlasta 11 yil boyunca HIC Osmanli govdesi YOK
#     (413 maddenin 8'i, aciklarin 2'si orada). Govde bossa olcum EN YAKIN
#     govdeli gune kaydirilir -- yoksa olcut orada tanimsiz kalir.
KAPSAM_ESIGI_KM = 2014.0


def _km(a, b):
    import math
    dl = math.radians(a["lon"] - b["lon"]) * math.cos(
        math.radians((a["lat"] + b["lat"]) / 2))
    return 6371 * math.hypot(math.radians(a["lat"] - b["lat"]), dl)


def _osmanli_kure(Y, g, _onbellek={}):
    if g in _onbellek:
        return _onbellek[g]
    out = []
    for y in Y:
        for alan in ("d", "v"):
            if any(gn(p["f"]) <= gn(g) < gn(p["t"]) for p in (y.get(alan) or [])):
                out.append(y)
                break
    _onbellek[g] = out
    return out


def kapsam_disi(Y, acik):
    """Acik kirilmalari (KAPSAM ICI, KAPSAM DISI) diye ayir.

    KAPSAM DISI = kirilmanin en yakin noktasi bile Osmanli kuresinden
    KAPSAM_ESIGI_KM'den uzak ⇒ maddesi bu kronolojide olamaz.
    """
    ix = {y["ad"]: y for y in Y}
    ici, disi = [], []
    for kayit in acik:
        d, tip, adlar, baslik, fark = kayit
        # DENETLE-TARIH-KALAN-1008: üç haneli yıl ("330-05-11") önce pad()'den
        # geçer — yoksa `(d+"-01-01")[:10]` "330-05-11-" verir ve FETRET dalının
        # `int(g[:4])`ü ValueError ile ÇÖKER. Dolgulu ve dört haneli girdi aynı kalır.
        g = pad(d)
        _m = re.match(r"^(-?\d{4})(?:-(\d\d))?(?:-(\d\d))?$", g)       # MÖ (negatif) yıl: [:10] kesmesi "-0549-01-0" üretirdi
        g = "%s-%s-%s" % (_m.group(1), _m.group(2) or "01", _m.group(3) or "01") if _m else g
        kure = _osmanli_kure(Y, g)
        if not kure:
            # FETRET yedegi: en yakin govdeli gune kaydir
            for kaydir in (365, 730, 1460, 2920, 4380):
                for yon in (-1, 1):
                    alt = _gun.dizgi(gn(g) + yon * kaydir)
                    kure = _osmanli_kure(Y, alt)
                    if kure:
                        break
                if kure:
                    break
        if not kure:
            ici.append(kayit)          # olculemedi ⇒ borc sayilir (muhafazakar)
            continue
        noktalar = [ix[a] for a in adlar if a in ix]
        if not noktalar:
            ici.append(kayit)
            continue
        en_yakin = min(min(_km(n, k) for k in kure) for n in noktalar)
        # 🔴 KAPSAM İÇİ kayıt ASLINDAKİ BİÇİMİYLE döner (5 alan) — aşağı akıştaki
        # raporlama onu `for d, tip, adlar, baslik, fark in ...` diye açıyor.
        # İlk yazımda mesafeyi İKİSİNE DE ekledim ve denetim `too many values
        # to unpack` ile ÇÖKTÜ. Daha kötüsü: çöküşü fark etmedim, çünkü çıktıyı
        # `grep` ile GÖRMEYİ BEKLEDİĞİM satırlara bakarak süzdüm; eksik olan
        # satırlar (konum, SONUÇ) gözüme çarpmadı ve "çalışıyor" diye raporladım.
        # 📌 Günün kendi dersi: bir aletin çıktısını süzerek okumak, ONUN
        #   ÇALIŞTIĞINI DOĞRULAMAZ. Süzgeç yalnız aradığını gösterir; koşunun
        #   BİTTİĞİNİ ancak son satır (SONUÇ) ya da çıkış kodu gösterir.
        if en_yakin > KAPSAM_ESIGI_KM:
            disi.append(kayit + (en_yakin,))     # ayrıntı için mesafe taşır
        else:
            ici.append(kayit)                    # 5 alan, dokunulmadan
    return ici, disi


# 🟡 DÖRDÜNCÜ KOVA — YIL-TEMSİLÎ BORÇ (şartname md. 3, 20 Eylül 2026)
# `YYYY-01-01` bir ÖLÇÜM DEĞERİ DEĞİL, "günü bilinmiyor" damgasıdır (CLAUDE.md
# §4). Böyle bir kırılmanın ±30 gün penceresi TAKVİMSEL BİR KURGUDUR: gerçek
# olay Haziran'da olmuş olabilir ve Ocak penceresindeki madde onu ne kapatır ne
# kapatmalıdır. Ölçüldü: yeni açılanların önemli kısmı bu sınıftan (GLM: 343
# sahtenin 53'ü) ve bunların çaresi "madde yaz" değil "GÜNÜ BUL"dur.
# ⇒ İhlal sayılmaz, AYRI DEFTERDE sayılır. Tavana katılmaz; ödenince iner.
# ⚠️ Kova YALNIZ kırılmanın kendi tarihine bakar — kapatan maddenin
#   hassasiyeti ayrı bir borçtur (`D213`) ve buraya karıştırılmadı.
def yil_temsili_ayir(acik):
    """(yil_temsili_borc, gun_hassas_acik) — `YYYY-01-01` ayrı defterde."""
    borc = [k for k in acik if str(k[0])[4:] == "-01-01"]
    gercek = [k for k in acik if str(k[0])[4:] != "-01-01"]
    return borc, gercek


def _isg_yeri_mi(o, adlar):
    """isg kırılmasının yerleşimleri maddenin KENDİ yeri mi? (yer_id ya da adı)"""
    if (o.get("yer_id") or "") in adlar:
        return True
    return _madde_yeri_aniyor((o.get("b") or "") + " " + (o.get("yer") or ""),
                              adlar)


def kirilmasiz_madde(kir_dv, kir_s, O, kir_isg=None):
    """Toprak/antlaşma maddesi var ama ±30 günde HİÇ kırılma yok.

    Değişmez 2 "kırılmanın maddesi var mı" diye sorar; bu onun aynası:
    "maddenin kırılması var mı". Girit vakası (Oturum 14): kronolojide
    "1830-11-01 Girit'in idaresi Mehmed Ali'ye bırakıldı" maddesi vardı,
    haritada beş nokta `d:` kalmıştı. Kullanıcı maddeyi okuyor, haritaya
    bakıyor, hiçbir şey olmuyor.

    Kırılma havuzuna `s:` de dahil — yabancılar arası devir de bir maddeye
    karşılık gelebilir (1797 Campo Formio gibi).

    `isg:` de haritayı kıpırdatır (KIRILMASIZ-9, 19 Eylül 2026, 1.MURAT M-4632)
    — AMA YALNIZ MADDENİN KENDİ YERİNDE: ölçüldü, yer şartı olmadan İsmâil
    1789-10-11 maddesini 2 gün ötedeki Semendire/Belgrad Avusturya işgali
    kapatıyordu (alakasız cephe). Yakınlık alaka değildir; isg kırılması
    maddeyi ancak `yer_id`'si ya da başlık/yer metninde adı geçen yerleşimse
    kapatır. d/v/s havuzu eskisi gibi yersiz kalır (davranışı değişmedi).
    """
    gunler = sorted([gun_no(d) for d in kir_dv] + [gun_no(d) for d in kir_s])
    isg = [(gun_no(d), k["ad"]) for d, k in (kir_isg or {}).items()]
    yok = []
    for o in O:
        if not _toprak_iddiasi(o):
            continue
        g = gun_no(o["t"])
        if any(abs(x - g) <= 30 for x in gunler):
            continue
        if any(abs(x - g) <= 30 and _isg_yeri_mi(o, adlar) for x, adlar in isg):
            continue
        yok.append(o)
    return yok


# ---------------- ÖRNEKLEME — A3'ün önerisi ÖLÇÜLDÜ ve UYGULANMADI ---------
# A3 şunu önerdi: *"örneklemeye devlet ömürlerinin bittiği yıllar eklensin
# (1517, 1453, 1502…) — hayalet devletler tam oralarda doğuyor."* Gerekçe
# doğru: hata "kayıt bitiş tarihini güncellemeyi unutmak"tır ve yüzyıl başları
# (1300 · 1400 · …) 1517-1557 penceresine hiç düşmez.
#
# 🔴 AMA ÖLÇTÜM VE ÖNERİ YANLIŞ DENETİME NİŞAN ALIYOR:
#   · Hayalet devletleri bulan araç `denetle_anakronizm.py` ve o **HİÇ
#     ÖRNEKLEME YAPMIYOR** — bütün `s:` dönemlerini tarıyor (958 ham taşma) ve
#     Kızıldeniz vakasını zaten yakalıyor (`memluk` 31/107 dönem).
#   · Aşağıdaki sayaç ise `m:`/egemen uyuşmazlığını sayıyor; hayalet devlet
#     ARAMIYOR. Ölüm yılları eklenince sayaç 390 → 12.953'e fırladı (33 kat) —
#     yeni bir hata sınıfı değil, aynı şeyin 33 kat daha çok örneklenmesi.
#
# ⇒ Uygulanmadı. Kazancı sıfır, bedeli sayacın kıyaslanabilirliğini yitirmesi.
# 📌 Ders: bir örnekleme önerisi, önerinin hedeflediği hatayı hangi aracın
# aradığı doğrulanmadan uygulanmamalı. Öneri doğruydu, adresi yanlıştı.

# ---------------- 2t DEFTERİ — tavan bir sayı, defter bir küme -------------
# KOORDİNATÖR onayladı. Gerekçe A ve B defterlerininkiyle birebir aynı:
# tavan aşıldığında (63 > 62) sayı **hangisinin yeni olduğunu söyleyemiyor.**
# Elimde makul bir hipotez vardı — "içerik oturumları toprak kırılması olmayan
# maddeler yazıyor (ittifak, muhasara, Sofya 1878-01-04)" — ama bugün üç kez
# makul hipotez yanlış çıktı. Defter kurulunca ölçülmüş olacak.
#
# ⚠️ Kimlik `tarih|başlık`: A defterinde başlığı KASTEN dışarıda bırakmıştım
# (madde düzeltilince kırılma "kapandı + yeni açıldı" görünürdü). Burada
# tersi geçerli — **kayıt maddenin kendisi**, kırılma değil. Maddeyi tanımlayan
# şey başlığıdır; tarih tek başına aynı gün yazılmış iki maddeyi ayıramaz.
KIRILMASIZ_DEFTERI = os.path.join(KOK, "denetim", "KIRILMASIZ-DEFTERI.json")


def kirilmasiz_defteri(ksiz, yaz=False):
    """(yeni, kapanan, defter_boyu)."""
    simdi = {"%s|%s" % (o["t"], o.get("b", "")): (o.get("k") or "?") for o in ksiz}
    eski = {}
    if os.path.exists(KIRILMASIZ_DEFTERI):
        try:
            eski = json.load(open(KIRILMASIZ_DEFTERI, encoding="utf-8"))
            eski.pop("_NOT", None)
        except Exception:
            print("  !  KIRILMASIZ-DEFTERI.json okunamadı — bozuk olabilir")
    yeni = sorted(k for k in simdi if k not in eski)
    kapanan = sorted(k for k in eski if k not in simdi)
    if yaz:
        kayit = dict(simdi)
        kayit["_NOT"] = (
            "TEMEL DEFTER, 2026-08-01. ⚠️ TAVAN AŞILMIŞ HÂLDEYKEN yazıldı "
            "(63 / tavan 62). 'Defterde var' ≠ 'incelendi ve kabul edildi'. "
            "`antlasma` türündekilerin çoğu MEŞRU: statükoyu teyit eden barış "
            "(Kasr-ı Şirin, Zitvatorok) o gün sınır oynatmaz. Defterin işlevi "
            "ileriye dönük: bundan sonraki her ekleme YENİ diye adıyla çıkar.")
        open(KIRILMASIZ_DEFTERI, "w", encoding="utf-8", newline="").write(
            json.dumps(kayit, ensure_ascii=False, indent=1, sort_keys=True))
    return yeni, kapanan, len(eski)


# ---------------- Değişmez 3 — dört boyut çelişmez ----------------
def degismez3(Y):
    ix = {y["ad"]: y for y in Y}

    def durum(y, g):
        for p in (y.get("d") or []):
            if gn(p["f"]) <= gn(g) < gn(p["t"]):
                return "OSMANLI"
        for p in (y.get("v") or []):
            if gn(p["f"]) <= gn(g) < gn(p["t"]):
                return "tabi"
        for p in (y.get("s") or []):
            if gn(p["f"]) <= gn(g) < gn(p["t"]):
                return p["d"]
        return "—"

    celiskiler = []
    for g in ("1300-06-15", "1400-06-15", "1500-06-15", "1600-06-15", "1700-06-15", "1800-06-15"):
        for y in Y:
            if not y.get("m"):
                continue
            m = ix.get(y["m"])
            if not m:
                continue
            a, b = durum(y, g), durum(m, g)
            if a == "—" or b == "—" or a == b:
                continue
            # OSMANLI ile tâbi ÇELİŞKİ DEĞİLDİR — ikisi de Osmanlı sistemi içinde.
            # Kullanıcının genel kuralı gereği voyvodalık/hanlık/ocaklık v: yazılıyor
            # (açık kırmızı) ve bunların bağlı olduğu sancak d: kalıyor: Bahçesaray
            # tâbi ama Kefe sancağı doğrudan, Boğdan tâbi ama Hotin rayası doğrudan,
            # Erdel prenslik ama Varad eyalet. Bu ayrım modelin DOĞRU çalışmasıdır;
            # çelişki saymak 28 yanlış alarm üretiyordu.
            if {a, b} == {"OSMANLI", "tabi"}:
                continue
            celiskiler.append((g, y["ad"], y["m"], a, b))
    return celiskiler


# ---------------- Değişmez 4 — HAYALET DEVLET ----------------------------
# 🔴 BU DENETİM BİR YILDIR "GİRECEK" DİYE YAZILIYDI. `CLAUDE.md §3.5`:
#     "Bu, dördüncü bir değişmez olarak araca girecek — YAPILACAKLAR.md"
# Girmedi. Ve girmediği için ÜÇ DEVLET yıllarca haritada yaşadı:
#     Batnoz (Patmos)   bizans 1537'ye kadar   gerçek son 1453-05-29   84 YIL
#     İbrim             memluk 1555'e kadar    gerçek son 1517-04-13   38 yıl
#     Tebriz + 70 kayıt iran 1501-1736         Safevî dönemi          235 YIL
# Kullanıcı bunları EKRANDA gördü: 1482 ve 1499 görüntülerinde Ege'de
# "BİZANS", 1550'de Nil'in güneyinde "MEMLÜK" yazısı.
#
# 🔴 VE ÜÇ DEĞİŞMEZİN HİÇBİRİ BU SORUYU SORMUYOR:
#     Değişmez 1  "sahibi VAR mı"        → var, hayalet de bir sahiptir
#     Değişmez 2  "maddesi VAR mı"       → olabilir
#     Değişmez 3  "merkeziyle UYUYOR mu" → uyuyor, ikisi de hayalet
# Hiçbiri **"bu devlet o tarihte YAŞIYOR mu"** demiyor. Veri denetimi
# temiz raporlarken harita var olmayan devletleri boyuyor.
#
# ⚠️ BÖLGESEL TESLİM GECİKMESİ MEŞRUDUR ve muaf tutulur: Mekke'nin memlûk
# dönemi 1517-07-06'da biter, devlet 04-13'te yıkılmıştır. Merkez düştü
# diye çevre otomatik devrolmaz (`§3.5` sonu). Ölçüt AYLAR mertebesinde
# tolerans; YILLAR mertebesi ihlaldir.
# 🔴 TAVAN = BUGÜNKÜ ÖLÇÜM, ONAY DEĞİL. İlk koşu 140 buldu ve üçü de
# BİLİNEN borç sınıfı — sıfır yazsaydım yayın kapısı kapanır, denetim
# kırmızı kalır ve bir sonraki oturum onu "bozuk alet" diye susturmaya
# çalışırdı. Projenin kurulu deseni: ölçülmüş borca TAVAN konur, borç
# ödendikçe tavan İNER. (BEKLENEN_SAHIPSIZ · BEKLENEN_ACIK_S · 2t hep böyle.)
#
# BUGÜNKÜ 140'IN DÖKÜMÜ — üç aile, üçü de KİMLİK kusuru, veri kusuru değil:
#   ① `macaristan` 1918-1923 (5 nokta)  künye 1526-08-29'da bitiyor
#      ⇒ TEK künye İKİ AYRI devleti taşıyor: ortaçağ Macar Krallığı ve
#        1918 sonrası Macaristan. TUNA HAVZASI'nın bulgusuyla AYNI KÖK,
#        ve Emre `kraliyet-macaristani`yi açmaya bugün onay verdi.
#   ② `iran` 1281-1501 (çok sayıda)     künye 1925-12-12'de KURULUYOR
#      ⇒ künye Pehlevî İran'ı; veri onu ortaçağ Persia'sı için kullanıyor.
#        `CLAUDE.md §3.5`in adıyla saydığı kusur — orada "235 yıl" deniyordu,
#        ölçüm **424 yıl** diyor.
#   ③ `romanya` 1918-1923                künye 1881-03-26'da bitiyor
#      ⇒ muhtemelen beylik→krallık geçişi ve ardıl künye var; DOĞRULANMADI.
#
# ⚠️ ÇİFT YÖNLÜ: sayı DÜŞERSE de uyarır. Tavanı gevşek bırakmak, gerçek
# bir gerilemeyi görünmez yapar (`BEKLENEN_SAHIPSIZ`in 9 Ağustos dersi).
# 🟢 140 → 136, AYNI GÜN: `romanya` künyesi 1881-03-26'da bitiyor ve
# ardılı (`romanya-kralligi`, 1881→1923) ZATEN VARDI — veri yanlış olanı
# kullanıyordu. Yedi dönem taşındı, uydurma YOK: var olan künyeye geçiş.
# ⚠️ Sınırı AŞAN 20 dönem (1881 önce başlayıp sonra biten) DOKUNULMADI —
# onları bölmek bir tarih kararıdır, mekanik iş değil.
# 🟢 136 → 8, 30 AĞUSTOS 2026. VE DÜŞÜŞÜN GERÇEK OLDUĞU ÖLÇÜLDÜ.
# Aracın kendi çift yönlü nöbetçisi *"TAVAN GEVŞEK — 128 puanlık gerçek
# regresyon GÖRÜNMEZ"* diye öttü. İndirmeden ÖNCE tek soru soruldu:
# **denetim mi sessizleşti, veri mi düzeldi?**
#   ① `degismez4` akışı okundu: iki özgün dal HÂLÂ önce koşuyor ve
#      `continue` ediyor ⇒ 4c/4d eklenmesi `ihlal` sayacını AZALTMIYOR.
#   ② veri sayıldı:  `iran`  s: dönemi  →  7   (eskiden 424 yıllık
#      ortaçağ kullanımı vardı, `§3.5`in adıyla saydığı kusur)
#      `macaristan` 60 dönem ama hayalet **0** — `macaristan-naiplik`
#      (20) açılmış · `romanya` 20 dönem, hayalet 0 — `romanya-kralligi`
#      (28) açılmış.
# ⇒ Düşüş VERİDEN. Denetim kapanmadı, borç ödendi.
#
# KALAN 9 — iki ayrı sınıf, bir sonraki oturum yeniden keşfetmesin.
#
# ⚠️ BU BLOK 5 EYLÜL 2026 MERGE'İNDE GÜNCELLENDİ, ve eski hâlinin
#    HEM SAYISI HEM BİLEŞİMİ bayatlamıştı:
#      "1 × lehistan" ÇÖZÜLDÜ — ayrı künye açıldı, tam da bu bloğun
#         önerdiği çare uygulandı ve borç ödendi
#      "7 × iran" 8 OLDU — `Derbend` kümeye katıldı
#      merge bir de `fas` getirdi
#    ⇒ Bir tavanın SAYISI kadar BİLEŞİMİ de bayatlar; ikisi BİRLİKTE
#      güncellenir, yoksa sayı tutar ama gerekçe yalan söyler.
#
#   8 × `iran`     1281→1501/1510   künye Pehlevî İran'ı (1925-12-12)
#                  Tarki · Ağraham burnu · Derbend · Hürmüz · Kişm ·
#                  Kiş · Dihistan ovası · Kızılarvat
#                  ⇒ çare: ortaçağ kimliği (akkoyunlu · timurlu · safevi)
#                  🔴 5 Eylül'de ARANDI ve ÇARE BULUNAMADI: `sirvansah`
#                     denendi, TDV `sirvan` Derbend'i AYRI eyalet sayıyor
#                     ⇒ atama KAYNAKSIZ olurdu. Beş kapsayıcı madde
#                     tüketildi; `bulunamadı` HAK EDİLMİŞ bir damgadır.
#   1 × `fas`      Şefşâven 1926-05-27 → 9999 · künye 1923-10-29'da biter
#                  🟢 KASITLI VE BEYANLI — kaydın kendi `neden:` alanı:
#                     "1923-10-29 kesitini ETKİLEMİYOR (olay 1924-1926
#                      arası) — kayıt tamlık için, atlas ufkunun dışında"
#                  ⇒ Çizilen hiçbir kesiti bozmuyor: atlas 1923-10-29'da
#                     bitiyor, bu dönem ondan SONRA başlıyor.
#                  ⇒ ÇARE KAYDI SİLMEK DEĞİL: 1923-2026 ekseni açılınca
#                     `fas` künyesi uzayacak ve hayalet KENDİLİĞİNDEN
#                     düşecek. O güne kadar tavanda, GEREKÇESİYLE.
BEKLENEN_HAYALET = 0   # 5 → 0, 5 Ekim 2026 · KUNYE-IRAN-ANAKRONIZM-1005. BORÇ KAPANDI.
#   Beş hayaletin BEŞİ de `iran` künyesiydi: künye `f:1925` (Pehlevî) ama veri onu
#   1281'den kullanıyordu — 415-424 yıllık anakronizm.
#     Tarki (Tarku) · Ağraham burnu   1281-01-01 → 1501-07-01   → altinorda
#     Derbend                          1281-01-01 → 1509-01-01   → altinorda + sirvansah
#     Dihistan ovası · Kızılarvat      1507-05-24 → 1510-12-02   → buhara (Şeybânî)
#   Kaynak TDV: ŞİRVANŞAHLAR ("Derbendî Şirvanşahları 1382-1501") · DERBEND ("Şah İsmâil
#   1509'da zaptedip") · ŞEYBÂNÎLER (1500-1507 Horasan, 1510 yenilgi). Komşu doğrulaması:
#   Nesâ/Bocnûrd/Esferâyin aynı pencerede zaten `buhara`, Terek zaten `altinorda`.
#
# 🔴 VE BU VAKANIN ASIL DERSİ, SAYIDA DEĞİL: ben bu kusuru Emre'ye *"kapı bu sınıfı
#   GÖRMÜYOR"* diye bildirmiştim (`4c`/`4d` "pencereyi aşıyor mu" sorar, "oraya hiç ait
#   miydi" sormaz — `D204`). İŞÇİ BUNU ÇÜRÜTTÜ: `degismez4` tek başına koşturuldu,
#   hayalet 5 = BEKLENEN_HAYALET 5 çıktı ve beşi TAM BU KAYITLARDI.
#   ⇒ Kusur KÖRLÜK DEĞİL, **TAVANLA SUSTURULMUŞ BORÇ**ymuş. Kapı soruyordu, cevabı
#     basıyordu, ve tavan onu "beklenen" diye yutuyordu. `D262`nin bir yüzü daha:
#     dondurulmuş bir tavan, kusuru görünmez değil GÖRÜLMEYE DEĞMEZ yapar.
#   📌 Bu yüzden tavan AYNI COMMIT'te 0'a iniyor: borç kapandıysa tavan da kapanır,
#     yoksa beş yeni hayalet sessizce aynı kapıdan girer.
# ⚠️ BEDELİ BEYANLI: YIL-TEMSİLÎ BORÇ 164 → 165 (+1, Derbend 1382-01-01 — Şirvanşah
#   devrinin günü kaynakta YOK, `D210` gereği `YYYY-01-01`). Hayalet borcunu kapatmanın
#   bedeli bir yıl-temsilî kayıt; takas doğru yönde.
HAYALET_TOLERANS_GUN = 400      # ~13 ay: teslim gecikmesi meşru, yıllar değil


def _devletler_yukle():
    """devletler.js → {id: (f, t)}. node ile ayrıştırılır.

    🔴 Kendi ayrıştırıcını YAZMA — veri zaten bir dilde yazılıysa o dilin
    yorumlayıcısını çağır. Proje bunu ÜÇ kez öğrendi (girdi.py tek tırnak ·
    bagla.py CRLF · regex yerine import).
    """
    import subprocess
    yol = os.path.join(os.path.dirname(os.path.dirname(
        os.path.abspath(__file__))), "data", "devletler.js")
    if not os.path.exists(yol):
        return None
    js = ("global.window={};eval(require('fs').readFileSync(%s,'utf8'));"
          "process.stdout.write(JSON.stringify(window.DEVLETLER||[]));"
          % json.dumps(yol))
    try:
        c = subprocess.run(["node", "-e", js], capture_output=True,
                           encoding="utf-8", timeout=90)
    except FileNotFoundError:
        return None
    if c.returncode != 0:
        return None
    ham = json.loads(c.stdout)
    global _DEVLETLER_HAM
    _DEVLETLER_HAM = ham
    return {d["id"]: (d.get("f"), d.get("t")) for d in ham if d.get("id")}


_DEVLETLER_HAM = None


TANINMA_DURUM = ("taninmadi", "kismi")
TANINMA_ALAN = {"durum", "hukuki", "f", "t", "kaynak", "ic_not"}
TANINMA_TUR = ("taninmamis-devlet", "fiili-devlet")


def degismez4t(ham):
    """Künye `taninma:[…]` dilimleri (şema VERI-YAPISI.md, post-it #260).

    Döner (hatalar, dilim sayısı, taninma'sız tanınmamış/fiilî künyeler).
    Günler ISO metin olarak karşılaştırılır: alan 1945 sonrası içindir.
    """
    import datetime
    omur = {d["id"]: (d.get("f"), d.get("t")) for d in ham if d.get("id")}
    hata, n, eksik = [], 0, []

    def gun_mu(x):
        try:
            return isinstance(x, str) and len(x) == 10 and bool(datetime.date.fromisoformat(x))
        except ValueError:
            return False

    for d in ham:
        kid = d.get("id")
        if "taninma" not in d:
            if d.get("tur") in TANINMA_TUR:
                eksik.append(kid)
            continue
        dilim = d["taninma"]
        if not isinstance(dilim, list) or not dilim or not all(isinstance(x, dict) for x in dilim):
            hata.append((kid, "taninma dolu bir dilim dizisi değil"))
            continue
        kf, kt = omur.get(kid, (None, None))
        onceki = None
        for x in sorted(dilim, key=lambda v: str(v.get("f"))):
            n += 1
            f, t, h = x.get("f"), x.get("t"), x.get("hukuki")
            ad = f"{f}→{t or 'açık'}"
            if set(x) - TANINMA_ALAN:
                hata.append((kid, f"{ad} bilinmeyen alan: {sorted(set(x) - TANINMA_ALAN)}"))
            if x.get("durum") not in TANINMA_DURUM:
                hata.append((kid, f"{ad} durum sözlük dışı: {x.get('durum')!r}"))
            if not str(x.get("kaynak") or "").strip():
                hata.append((kid, f"{ad} kaynak yok"))
            if not gun_mu(f) or ("t" in x and not gun_mu(t)):
                hata.append((kid, f"{ad} gün biçimi YYYY-AA-GG değil"))
                continue
            if t and f >= t:
                hata.append((kid, f"{ad} ters ya da sıfır uzunlukta"))
            if (kf and f < kf) or (kt and (not t or t > kt)):
                hata.append((kid, f"{ad} künye ömrünü aşıyor ({kf}→{kt or 'açık'})"))
            if "hukuki" not in x:              # tartışmalı aidiyet: boş olabilir, gerekçesi yazılır
                if "hukuki alanı bilerek boş" not in str(x.get("ic_not") or ""):
                    hata.append((kid, f"{ad} hukuki yok ve gerekçesi ic_not'ta yazılmamış"))
            elif h not in omur or h == kid:
                hata.append((kid, f"{ad} hukuki geçersiz: {h!r}"))
            else:
                hf, ht = omur[h]
                if (hf and f < hf) or (ht and (not t or t > ht)):
                    hata.append((kid, f"{ad} hukukî sahip {h} o dilimde yaşamıyor ({hf}→{ht or 'açık'})"))
            if onceki is not None and (onceki == "" or f < onceki):
                hata.append((kid, f"{ad} önceki dilimle çakışıyor"))
            onceki = t or ""
    return hata, n, eksik


def _devletler_harita():
    """`harita:` TAKMA ADI → [(f, t, id)] · bir takma ad ÇOK künyeye bakabilir.

    🔴 NİÇİN VAR (KASA ölçtü, 1 Ekim 2026 — iki aylık bir körlük):
    `degismez4` künyeyi yalnız `id` ile eşliyordu. Oysa yerleşimin `s:[].d`
    alanı künyenin **`harita:` boya anahtarını** taşıyabilir (`§8` bunu
    istiyor: "`s:` içindeki kimlik `BOYALAR`da tanımlı olmalı").
    ⇒ Denetim 1131 dönem / 23 kimliği "KÜNYESİZ" sayıp *"ölçülemedi"*
      basıyordu. ÖLÇÜLDÜ: o 23'ün **22'si** bir künyenin `harita:` alanında
      BİREBİR geçiyor (`avusturya`→`habsburg` 245 dönem ·
      `suleyman-celebi`→`fetret-*` 236 · `ceneviz`→`cenova` 24 …),
      1'i `__BOSLUK__` (kasıtlı), ve **gerçekten eksik künye 0.**
      Yani bu hiç bir veri borcu değildi, baştan sona bir ARAÇ KÖRLÜĞÜYDÜ.
    📌 Ve kural ZATEN YAZILIYDI: `js/app.js:60-75` (8 Ağustos 2026)
      *"Kimlik eşleşmesi soran her yer `id:` ∪ `harita:` okumalı."*
      Uygulama uymuş, denetim uymamış — `§11`in "kural var, araç uygulamıyor"
      ailesi.

    ⚠️ LİSTE döner, tek değer değil: iki künye aynı `harita:` anahtarını
    paylaşabilir (ölçülen aday: `sardinya`). O zaman tarihe göre seçilir ve
    seçilemezse SESSİZCE BİRİ ALINMAZ — ayrı kovaya düşer (`cok_harita`).
    """
    if _DEVLETLER_HAM is None:
        return None
    H = {}
    for d in _DEVLETLER_HAM:
        h = d.get("harita")
        if not h or h == d.get("id"):
            continue
        H.setdefault(h, []).append((d.get("f"), d.get("t"), d.get("id")))
    return H


def _harita_tarih_sec(adaylar, pf, pt):
    """Çok künyeli bir `harita:` anahtarında dönemin tarihine UYANI seç.

    Ölçüt: dönem penceresi [pf, pt] ile künye penceresi [f, t] KESİŞİYOR mu.
    TAM BİR aday kesişiyorsa o seçilir; sıfır ya da birden çok kesişiyorsa
    **None** döner ⇒ çağıran onu `cok_harita` kovasına yazar.
    🔴 "İlkini al" YAPILMAZ: yanlış künye seçmek, künyesiz saymaktan KÖTÜDÜR —
      sayı temiz görünür ve kusur ölçülemez hâle gelir (`D250`).
    """
    kesisen = []
    for f, t, kid in adaylar:
        if pt and f and _gun_farki(f, pt) is not None and _gun_farki(f, pt) > 0:
            continue                      # künye dönemden SONRA başlıyor
        if pf and t and _gun_farki(pf, t) is not None and _gun_farki(pf, t) > 0:
            continue                      # künye dönemden ÖNCE bitiyor
        kesisen.append((f, t, kid))
    return kesisen[0] if len(kesisen) == 1 else None


def _gun_farki(a, b):
    """a - b (gun). Bos/None girdi -> None (uc yok); GECERSIZ tarih FIRLATIR.
    Eski hali date() ile MO yilda None donup 'olculemedi'yi sessizce gecirirdi."""
    if not a or not b:
        return None
    return gn(a) - gn(b)


ATLAS_SONU = UFUK[1]   # ZAMAN-Z1-1008: motor ufkunun sonu
# 🔴 4c TAVANI — ÜÇÜNCÜ DALIN AYRI SAYACI. `BEKLENEN_HAYALET`e EKLENMEZ.
# Sebebi ölçülmüş bir kaygı: 136 ölçülmüş bir borç ve tavanı; üstüne bu
# dalın sayısını eklemek İKİ AYRI BORCU TEK KOVAYA koyar ve hangisinin
# indiği görünmez olur. Ayrı kova = ayrı ilerleme.
# Bugünkü ölçüm konuyor, SIFIR değil — yayın kapısı kapanmasın (`§11`:
# *"gürültü üreten denetime kimse bakmaz"* ve *"sıfır tavan meşru olanı
# ihlal sayar"*). Borç ödendikçe İNER.
# ⚠️ 590 → 275, 30 Ağustos 04:1x — VE BU BİR DÜZELTME DEĞİL, HAREKETLİ
# VERİDE ALINMIŞ BİR ANLIK GÖRÜNTÜ. Dal yazılırken sayı ON DAKİKA içinde
# 590 → 386 → 275 diye düştü: başka bir oturum `rusya`nın 315 dönemini
# (toplamın %53'ü) tam o sırada düzeltiyordu.
# ⇒ Tavan bir DOĞRULUK BEYANI değil, bir BORÇ DAMGASIDIR; hareketli veride
#   çakıldığı an bayatlar. Kendi kendini düzeltmesi `TAVAN GEVŞEK`
#   uyarısına bırakılmıştır: ölçüm tavanın ALTINA inince denetim bir
#   sonraki oturuma "bu sabiti indir" der ve borç görünür kalır.
# 275 → 277 · 31 Ağustos 2026. `girdi.py`ye üç dosya bağlandı (57 → 60);
# `yerlesimler_sinir_dogu.js` dört gerçek nokta taşıyor (Bacirge/Esendere ·
# Sero · Şemdinli · Rāzhān — Türkiye-İran hattı). Dönem zincirleri BİLİNEN
# iki kovaya düşüyor, yeni kusur DEĞİL:
#     s: ilhanli 1281-01-01 → 1340-01-01     (künye 1256 → 1353)
#     s: zend    1747-06-20 → 1796-01-01     (künye 1751 → 1794, TDV ile
#                                             birebir; YANLIŞ olan VERİ)
# 🔴 VE BURADA ÖLÇÜLEN ASIL ŞEY BU: `zend` dönemi 131 → 133.
#   30 Ağustos'ta *"129 bağımsız karar değil, BİR karar × 129 kayıt"*
#   diye ölçülmüştü; bugün o karar **kopyalanıyor.** Düzeltilmemiş bir
#   künye/veri uyuşmazlığı, sonraki oturumlar tarafından ÇOĞALTILIYOR —
#   yani borç sabit durmuyor, FAİZ İŞLİYOR.
# 🟢 1 EYLUL 2026 +1 — kosu SIRASINDA yazilan IKI SINIR KOYUNDEN:
#   Seyhrumi (Yucelen) 38,96/44,11 · Seyh Salu-yi Ulya 38,99/44,20
#   Turkiye-Iran hatti, ~7,5 km arayla SIMETRIK cift (sinir programi,
#   Emre'nin '1923 sinirlarini birebir cizelim' karari).
#   Donem zincirleri BILINEN kovalarda (ilhanli 1281-01-01 'atlasin
#   sol kenari' sinifi · kacar). YENI KUSUR DEGIL, var olan borcun
#   iki kayit buyumesi.
# 🔴 278 -> 280, 1 EYLUL 2026 — uc dosya baglandi (bkz. BEKLENEN_SAHIPSIZ).
#   Alti yeni noktanin donem zincirleri var olan kovalara dustu; YENI
#   KUSUR SINIFI DOGMADI, var olan borc iki kayit buyudu.
# 🔴🔴 280 -> 160, 5 EYLUL 2026 — FAZ 1 (Osmanli 1920-04-23'te bitiyor).
#   190 donemin `d:` ucu 1923-10-29 -> 1920-04-23'e cekildi ve o donemler
#   artik Osmanli kunyesinin OMRU ICINDE bitiyor. Yani Emre'nin (a) karari
#   bir kapsam karari degil, ayni zamanda bir KUSUR ONARIMIYDI.
#   ⚠️ TAVAN TAM OLCUME CEKILDI, pay birakilmadi — KASITLI:
#      bu sayinin YUKSELMESI artik bir SINYALDIR. Yukselirse once
#      "hangi donem, hangi kunye" diye SORULUR; tavan sonra tartisilir.
#   🔜 Kalan 21 tbmm cakismasi cozulunce bu sayi DAHA DA duser.
# 🔴 160 -> 138, 6 EYLÜL 2026 — ZEND → KAÇAR düzeltmesi (1794-01-01).
#   `zend` künyesi 1794-01-01'de bitiyor ama 14 dönem `1796-01-01`
#   kullanıyordu ⇒ künyeyi 2 YIL aşıyorlardı. Hüküm 8 ÇAKIŞAN kaydı
#   kapsıyordu; `denetle` kalan 14'ü gösterdi ve kapsam genişletildi.
#   ⚠️ Kaynak: TDV `zendler` "İran'da hüküm süren bir hânedan (1751-1794)".
#   1796 KULLANILMADI — TDV `kacarlar` onu "şehinşahlık TACINI giyerek …
#   resmen kuruldu" diye veriyor; bir TAÇ GİYME, tasarruf devri değil.
BEKLENEN_ASAN = 0  # 14 KASIM 2026 (KASA batch 17, tam denetle olcumu): 113 -> 0 · ONCESI: 13 EKIM (SUMER-2000, ufuk 1945->2000-12-31): 112 -> 113 · YENI KAPSAM, GERILEME DEGIL: Agadez noktasinin fransiz-bati-afrika donemi 1960-08-03'e (Nijer bagimsizligi) uzuyor, kunye t=1959-01-01; ufuk 1923-10-29'u damga olmaktan cikarinca gorunur oldu. Kapanis: kunyenin (ve agadez-sultanligi t=1923-10-29 ufuk-kesigi) gercek bitisini kaynakla duzeltmek. # 13 EKIM (SUMER-2000 nokta/yama dalgasi): 115 -> 112 ·13 EKIM (SUMER-2000 nokta/yama dalgasi): 115 -> 112 · IYILESME, olculdu · # 13 EKIM (UFUK-KESIGI): 118 -> 115 ·13 EKIM (UFUK-KESIGI uzatmalari: yunanistan/italya/romanya... kunye t'si gercek bitise cekildi) 118 -> 115 · ONCESI: 9 EKIM (dalga 1): 124 -> 118· HAYALET-KUNYE-1008 (KOORD+EK+K) + DOGU-SAFEVI (Kars/Ardahan/Sarikamis akkoyunlu hayaleti, Kandehar timurlu) + MISIR-SENKRON + sirvansah kunyesi t 1538-01-01 -> 1538-10-01 — IYILESME, §3.4-3 · ONCESI: 126 -> 124 HARPUT-DULKADIR-1009 + EEK-BALKAN-1009 (iki ayri kalem, birlikte olculdu)
# 1 EKIM 2026 (gece): 124 -> 127 · KAPSAM GENISLEMESI, AF DEGIL
# 🔴 +3'un sebebi YENI KUSUR DEGIL, denetimin GORMEYE BASLADIGI donemler:
#   `degismez4` artik kimligi `id:` ∪ `harita:` ile cozuyor (KASA olcumu).
#   Oncesinde `harita:` takma adi tasiyan 1052 donem "kunyesiz" kovasina
#   dusup `continue` ediyordu — yani 4/4c/4d/4s'den HIC GECMIYORDU.
#   Cozulunce ucu 4c'ye dustu: bosna -> bosna-kralligi (kunye 1463-05-01)
#     Foca 1465 · Livno 1469 · Herseknovi 1482
# 🔴 VE BU YUKSELTME, `D253`un kuraliyla AYNI COMMIT'te yapildi: duzeltme
#   ile tavan ayri commit'e girerse denetim ✗ oter ve 10 kalem "bu gece
#   yazilmis yeni kusur" sanilir. Tavani SONRADAN yukseltmek AFtir;
#   ayni commit'te beyanla yukseltmek KAPSAM GENISLEMESIDIR.
# 📌 KASA bu +3'u OLCUMDEN ONCE bildirdi ve birebir tuttu. Ucu de gercek
#   borc: Bosna kunyesi 1463'te bitiyor, uc sehir sonrasinda Osmanli'ya
#   gecerken `bosna` takma adiyla yaziliydi. Odeme yolu: ardil kunye
#   (`§3.5` ucuncu sinif) — kisaltmak delik acar.
# · 10 EYLUL: 138 -> 132, aletin KENDI uyarisi
# 1 Ekim dususunun sebebi olculdu: KUNYE-1945-0930 kunye penceresi kesik olan
# 90 kaydi sinifladi ve dordunun `t:`sini kaynakli gune cekti (yemen 1962-09-26
# · kesmir 1947-10-26 · bulgaristan 1946-09-15 · sovyet 1991-12-25) ⇒ o donemler
# artik devletin OLUMUNU ASMIYOR. Kalanlar `1945-09-02` pencere ucu (D210).
# 🔴 Aradaki 6 puanlik gercek gerileme GORUNMEZ olurdu. Ayni turda dort
#    tavan birden sikilastirildi: sahipsiz 315->314 · belgesiz 7->4 ·
#    enklav 661->650 · asan 138->132. Ucu de OLCUM IYILESTIGI icin indi,
#    olcut GEVSETILDIGI icin degil (`D004`un ters yuzu).
ATLAS_BASI = UFUK[0]   # ZAMAN-Z1-1008: motor ufkunun başı
# 🔴 4d TAVANI — DÖRDÜNCÜ BİÇİM: dönem devletin DOĞUMUNDAN ÖNCE başlıyor.
# 4c'den AYRI KOVA, ve sebebi ÇARENİN YÖNÜ:
#     4c dönem SONU künye sonundan sonra → çare: ardıl kimlik / dönemi KISALT
#     4d dönem BAŞI künye başından önce  → çare: çoğu zaman künyeyi GENİŞLET
# İki çare ZIT YÖNDE. Tek sayaçta birleşirlerse biri inerken öteki çıkar ve
# TOPLAM SABİT KALIR — borç ödendiği hâlde tablo kıpırdamaz.
# 461 → 465 · 31 Ağustos 2026, aynı dört sınır noktası.
# ⚠️ ATIF DÜZELTMESİ: sevk mesajı artışı *"ilhanli 1281-01-01 — ATLASIN
#   SOL KENARI sınıfı"*na bağlıyordu. ÖLÇÜLDÜ, TUTMUYOR: `ilhanli`nin
#   4d'ye katkısı **0** (künye 1256'da başlıyor, dönem 1281'de — yani
#   dönem künyeden SONRA başlıyor, bu dalın sorusu değil).
#   4d'de ölçülen artışın 2'si `zend` (128 → 130); kalan 2'yi kimlik
#   bazında ÖLÇMEDİM, tahmin de etmiyorum.
# ⇒ Sayı doğru, ATIF eksik. (`§11` — "ölçüm doğru, çıkarım yanlış".)
# 🟢 1 EYLUL 2026 +2 — kosu SIRASINDA yazilan IKI SINIR KOYUNDEN:
#   Seyhrumi (Yucelen) 38,96/44,11 · Seyh Salu-yi Ulya 38,99/44,20
#   Turkiye-Iran hatti, ~7,5 km arayla SIMETRIK cift (sinir programi,
#   Emre'nin '1923 sinirlarini birebir cizelim' karari).
#   Donem zincirleri BILINEN kovalarda (ilhanli 1281-01-01 'atlasin
#   sol kenari' sinifi · kacar). YENI KUSUR DEGIL, var olan borcun
#   iki kayit buyumesi.
# 🔴 467 -> 468, 1 EYLUL 2026 — uc dosya baglandi (bkz. BEKLENEN_SAHIPSIZ).
#   TEK kayit buyudu. Bu dalin kendi uyarisi gecerli: bu bir KUSUR
#   sayisi degil bir SORU sayisi — care cogu zaman kunyeyi GENISLETMEK.
# 🔴 468 -> 469, 2 EYLUL 2026 — IMADIYE (Musul sancaginin altinci kazasi).
#   OPUS HAZIR KITA 109 dosyayi BAGLAMADAN ONCE denetimden gecirdi ve
#   tavanin +1 asilacagini ONCEDEN bildirdi. Iki cikis onerdi, ikisini de
#   olctum; (b) REDDEDILDI:
#     (a) tabani yukselt                     <- SECILDI
#     (b) `celayirli` kunyesini 1335-12-01'e genislet
#   (b) NICIN REDDEDILDI: tarihen YANLIS olurdu. `CLAUDE.md 11` bu tam
#   vakayi olcmus ve yazmis: Ebu Said 30 Kasim 1335'te oldu, ILHANLI
#   fiilen bitti — ama ARDILLARIN HICBIRI o gun baslamiyor (serbedariler
#   1337-09-09 · celayirli 1340-01-01 · muzafferi 1318 · kert 1245).
#   Kunyeyi 1335'e cekmek, Celayirlilerin Ebu Said'in olum gununde
#   hukum surmeye basladigini IDDIA etmek olur. Tavani kurtarmak icin
#   kunyeye yalan yazmak, olcutu amac sanmaktir.
# ⇒ ASIL BORC BU SATIRDA DEGIL: 1335-1340 arasi Iran'da bir FETRET var ve
#   VERI ONU IFADE ETMIYOR. Ayni desen veride ZATEN 33 donemde duruyor
#   (Akra · Duhok · Zaho · Sincar · Musul · Rewandiz…); Imadiye 34'uncusu.
#   Yani bu +1 YENI bir kusur degil, BILINEN bir borcun bir kayit
#   buyumesi — ve dalin kendi uyarisi gecerli: bu bir KUSUR sayisi degil
#   bir SORU sayisidir.
#   🔜 Cozum tek kayitta DEGIL, 34'unde BIRDEN: fetret `__BOSLUK__` ile
#   ifade edilir. Bir modeli tek bir kayit icin degistirmek, o kaydi
#   kardeslerinden ayirir (ayni oturumun kendi dersi, ayni gun).
#
# 🔴🔴 469 -> 468 GERI ALINDI — AYNI GUN, ve sebebi YUKARIDAKI PARAGRAFIN
#   TAMAMEN YANLIS OLMASI. Orada "cozum 34'unde BIRDEN: fetret __BOSLUK__
#   ile ifade edilir" yaziyor. OPUS HAZIR KITA 109 kaynaga sordu ve
#   FETRET DIYE BIR SEY CIKMADI:
#     TDV `ilhanlilar` (govde okundu): "Iran'da kurulan bir Mogol devleti
#       (1256-1353)" — ve 1335 SONRASI ilhanlari TEK TEK sayiyor:
#       Arpa 1335 · Musa 1336 · Muhammed 1336 · Tuga Timur 1337 ·
#       Cihan Timur 1338 · Sati Beg 1339 · Suleyman 1340 · Nusirevan 1344-53
#     TDV `celayirliler` (govde okundu): "1340-1431 yillari arasinda…",
#       "bagimsiz bir devlet kurdu (1340)"
#   => 1335-1340 arasi SAHIPSIZ DEGILDI. Veri bir FETRET tasimyor,
#      YANLIS SINIR GUNU tasiyor.
#   📌 Ve `devletler.js` ZATEN DOGRUYU SOYLUYORDU: `ilhanli` kunyesi
#      1256-01-01 -> 1353-01-01. Veri, kunyesinden 17 YIL ERKEN kesiyordu.
#
#   ⚠️ VE KUSUR KOORDINATORDEYDI: isi "fetret var, kovalari ayir" diye
#   sevk ettim. O bir OLCUM DEGIL BIR VARSAYIMDI. Ucuncu ihtimali —
#   DOGRU KIMLIK, YANLIS TARIH — hic saymamistim, ve gercek oydu.
#   ⇒ Bir cerceve vermek, cercevenin dogrulugunu pesinen kabul ettirmektir;
#     isci oturum ucunu de olcup ucunu de curuttu.
#
#   Imadiye'nin +1'i kaynakla KALKTI ⇒ tavan gevsek kalirdi ve denetimin
#   kendi uyarisi oterdi ("TAVAN GEVSEK … aradaki 1 GORUNMEZ").
#   🔜 `data/yer_yama_ok109_fetret.js` (32 kayit) uygulaninca bu sayi
#      468 -> 436 olacak; tavan o zaman 436'ya cekilir.
# 🔴🔴 468 -> 409, 5 EYLUL 2026 — FAZ 1. Yukaridaki `BEKLENEN_ASAN` blogunun
#   ayni sebebi. Ve bu daraltma bu dosyanin KENDI ONGORUSUYDU (asagidaki
#   satir): "468 -> 436 olacak; tavan o zaman 436'ya cekilir."
#   Olcum 436 degil 409 cikti — ongoru YONU tuttu, SAYISI degil.
BEKLENEN_ONCE = 0  # 14 KASIM 2026 (KASA batch 17, tam denetle olcumu): 26 -> 0 · ONCESI: 13 KASIM (P4-ZEND/ADAL/SOMALI + KUME2, EMRELIC): olculen 234 -> 26 · IYILESME, olculdu (tam denetle kasa-1113-batch8-aday + p4-zend-r, 17 dk 59 sn: D4d 26; zend/adal/somali 160 + kume2 48 donem kunye f'ye kisaltildi, arada beyanli __BOSLUK__); tavan 325 -> 26 · ONCESI: 9 EKIM (EPOK-SAHIP): 326 -> 325 · Malta napoli kaydi duzeldi — IYILESME, §3.4-3 · ONCESI: dalga 1 324 -> 326 (DOGU-1533, yeni SORU) · 1 EKIM 317 -> 324 KAPSAM GENISLEMESI
# 🔴 +7'nin sebebi 4c ile AYNI: `degismez4` kimligi artik `id:` ∪ `harita:`
#   ile cozuyor; once `harita:` takma adli donemler bu dala HIC girmiyordu.
#   Yedisi (KASA olcumden ONCE bildirdi, birebir tuttu):
#     sardinya   -> sardinya-piyemonte (kunye 1720)  3 donem
#     arnavutluk -> iskenderbey        (kunye 1443)  2 donem
#     kaffa      -> kaffa-kralligi     (kunye 1390)  2 donem
# ⚠️ `sardinya` AYNI ZAMANDA cok-kunyeli takma ad adayi: bir `harita:`
#   anahtari, iki ayri polity olabilir (`§3.5` "kunye dar" vakasi). Oradaki
#   3 donem bu tavana girdi AMA sinifi henuz belirlenmedi — kisaltmak ya da
#   genisletmek yerine ONCE SINIFLANDIRMA gerekiyor.
# 🔴 Tavan `D253` geregi duzeltmeyle AYNI COMMIT'te yukseltildi.
# · onceki: 409 -> 317, EN BUYUK tek gecelik iyilesme (92 kalem)
# Sebep: 1281 oncesi kampanyasi 159 yeni kunye acti (kunye 704 -> 863) ve `f:`i
# 1281'den geriye cekti. Once "devletin DOGUMUNDAN ONCE baslayan donem" sayilan
# kayitlar artik kunyenin ICINDE. ⇒ Bu, kampanyanin haritaya en olculebilir
# katkisi: 92 donem artik hayalet degil.
# ⚠️ Tavan SIKI baglaniyor: 409'da kalsa, yarin 400 kalemlik bir gerileme
# "400 <= 409" diye GECERDI.
# 🔴 SARAN — İKİ UÇTAN DA aşan dönemler, yani dönem künyeyi TAMAMEN İÇİNE
# ALIYOR. `4c ∩ 4d`, yani AYRI BİR KOVA DEĞİL KESİŞİM — üçü TOPLANMAZ.
# Ayrı basılmasının sebebi teşhis: bir dönem künyeyi tamamen sarıyorsa, o
# kimlik bir DEVLET olarak değil bir BÖLGE ETİKETİ olarak kullanılıyordur.
# `CLAUDE.md §3.5`in dördüncü kurucu vakası tam bu: `iran` künyesi Pehlevî
# İran'ı, veri onu ortaçağ Persia'sı için kullanıyor.
# 140 → 142 · 31 Ağustos 2026. Kesişim de aynı iki `zend` kaydından
# büyüdü: o dönemler künyeyi İKİ UÇTAN da aşıyor (f 1747 < 1751 ve
# t 1796 > 1794), yani tek kayıt üç sayacı birden büyütüyor.
# 🟢 1 EYLUL 2026 +1 — kosu SIRASINDA yazilan IKI SINIR KOYUNDEN:
#   Seyhrumi (Yucelen) 38,96/44,11 · Seyh Salu-yi Ulya 38,99/44,20
#   Turkiye-Iran hatti, ~7,5 km arayla SIMETRIK cift (sinir programi,
#   Emre'nin '1923 sinirlarini birebir cizelim' karari).
#   Donem zincirleri BILINEN kovalarda (ilhanli 1281-01-01 'atlasin
#   sol kenari' sinifi · kacar). YENI KUSUR DEGIL, var olan borcun
#   iki kayit buyumesi.
# 🔴🔴 143 -> 28, 5 EYLUL 2026 — FAZ 1. `4s` = `4c` n `4d` KESISIMI oldugu
#   icin en cok o daraldi: kesisim, iki kumenin birden kuculmesinden
#   BILESIK olarak etkilenir. 143'ten 28'e dusus bir veri kaybi DEGIL,
#   iki kumenin de kuculmesinin carpimidir.
# 🔴 28 -> 6, 6 EYLÜL 2026 — aynı düzeltme. `4s` = `4c` ∩ `4d` KESİŞİMİ
#   olduğu için en çok o daraldı: 14 dönem `4c`den çıkınca kesişimden de
#   çıktı. Düşüşün büyüklüğü bir veri kaybı DEĞİL, kesişimin doğası.
BEKLENEN_SARAN = 2   # 9 EKIM (dalga 1): 5 -> 2 · HAYALET-KUNYE-1008 ailesi uc sarmayi kapatti — IYILESME, §3.4-3. 4s AYRI KOVA DEGIL, 4c ∩ 4d kesisimi (4c yalniz 116 · 4d yalniz 324 · ikisi birden 2) · ONCESI: 1 EKIM 6 -> 5


def degismez4(Y):
    """Bir devletin ÖMRÜ DIŞINDA yazılmış sahiplik dönemi var mı.

    Döner: (ihlaller, kunyesiz, olculdu_mu, asan)
      ihlaller  — devlet ölmüşken/doğmamışken boyanan dönemler
      kunyesiz  — `d:` kimliği devletler.js'te YOK (ayrı kova: ölçülemedi)
      asan      — dönem devletin ÖLÜMÜNÜ AŞIYOR (ÜÇÜNCÜ DAL, ayrı sayaç)
    ⚠️ `kunyesiz` bir İHLAL DEĞİL ama TEMİZ de değil — ölçülemeyeni temiz
    saymak, süzgecin en sinsi kusuru (`§11`).

    🔴🔴 ÜÇÜNCÜ DAL — 30 Ağustos 2026, ve NİÇİN GEREKTİĞİ ÖLÇÜLDÜ.
    Bu değişmez iki soru soruyordu ve ikisi de dönemin devletin ömrünün
    TAMAMEN DIŞINDA olmasını arıyordu:
        ① dönem BAŞI  künye sonundan SONRA  → devlet ölmüş, dönem sonra başlıyor
        ② dönem SONU  künye başından ÖNCE   → devlet doğmamış
    **Sormadığı hâl:** dönem devletin İÇİNDE başlayıp ölümünü AŞIYOR mu?
    Kars `rusya` 1877-11-18 → 1918-05-25: başlangıç testine takılmıyor
    (1877'de Rusya sağ), ama künye 1917-03-15'te bitiyor ⇒ Çarlık Rusyası
    haritada **14 ay fazladan** boyanıyor.
    ⇒ En sık hâl, en az sorulan hâldi: 590 dönem · 35 kimlik.

    📌 Ve bu, `§3.5`in kurucu vakalarının BİÇİMİ: *"Batnoz — `bizans`
    1537'ye kadar, gerçek son 1453"* bir dönemin devleti **AŞMASI**dır,
    sonra başlaması değil. Yani değişmez, kendisini doğuran vakanın
    biçimini yakalamıyordu.
    """
    K = _devletler_yukle()
    if K is None:
        return [], [], False, [], [], []
    H = _devletler_harita() or {}
    ihlal, kunyesiz, asan, once, cok_harita = [], [], [], [], []
    for y in Y:
        # ── `s:` VE `isg:` — ikisi de taranir (1 Ekim 2026) ────────────────
        # 🔴 NICIN: `degismez4` bugune kadar YALNIZ `s:` tariyordu; `isg:`
        #   (isgal) donemleri HIC SINANMIYORDU. Yani bir isgal donemi OLMUS
        #   bir devletin rengini boyuyor olsa hicbir denetim sormazdi.
        #   (`Degismez 2i` isgal SENKRONUNU sorar — "maddesi var mi" —
        #    hayalet devleti DEGIL. Iki ayri soru.)
        # 📌 AYNI AILENIN UCUNCU UYESI: `isg:` once `Degismez 2`ye de
        #   girmiyordu (7 Agustos 2026, bu dosyanin `Degismez 2i` yorumunda
        #   yazili: "Bogurdelen 1788 ve Kahire 1798 maddesiyle TAM ESLESIYOR,
        #   denetim GORMUYORDU"). Bir kategori bir denetime girmeyi
        #   unutulduysa, OTEKI denetimlerde de aranir.
        # 🔴 VE BU CARE 5 EYLUL 2026'DA YAZILMISTI: `YAMA-DENETLE-ISG-0905.diff`
        #   tam bunu yapiyordu ama yama BOZUKTU ("corrupt patch at line 19")
        #   ve 26 gun `denetim/` altinda bekledi. Hicbir kapi "bu .diff
        #   ayristirilabiliyor mu" diye sormuyordu.
        #   Siniflandirma: `denetim/YAMA-SINIFLANDIRMA-1001.md`
        # ✅ ONCE OLCULDU, SONRA DEGISTIRILDI: `isg:` donemi 341 · tasiyan
        #   yerlesim 249 · eklenince YENI IHLAL **0** ⇒ hicbir tavan degismedi
        #   (hayalet 5→5 · 4c 127→127 · 4d 324→324 · kunyesiz 0).
        #   Yani korluk GERCEKTI ama arkasinda saklı borc YOKTU. Tavan oyunu
        #   gerekmedi (`D253`).
        for _kat, p in ([("s", _p) for _p in (y.get("s") or [])] +
                        [("isg", _p) for _p in (y.get("isg") or [])]):
            _ad = y["ad"] if _kat == "s" else (y["ad"] or "") + " · İŞGAL"
            kim = p.get("d")
            if not kim:
                continue
            # ── KİMLİK ÇÖZÜMÜ: id ∪ harita: (KASA ölçümü, 1 Ekim 2026) ──
            # `js/app.js:60-75`in kuralı: kimlik eşleşmesi soran her yer
            # `id:` ∪ `harita:` okur. Sıra ÖNEMLİ — `id` kazanır.
            if kim in K:
                kf, kt = K[kim]
            elif kim == "__BOSLUK__":
                # 🟢 KASITLI BOŞLUK, künye aranmaz (`§1.5`de BEYAN olarak
                #   duruyor: hiçbir künyenin kapsamadığı dilim). 79 dönem.
                continue
            else:
                aday = H.get(kim) or []
                if not aday:
                    kunyesiz.append((_ad, kim))
                    continue
                if len(aday) == 1:
                    kf, kt = aday[0][0], aday[0][1]
                else:
                    sec = _harita_tarih_sec(aday, p.get("f"), p.get("t"))
                    if sec is None:
                        # 🔴 BİRLEŞİM SINAVI — kesin seçim yapılamadı AMA
                        #   dönem SIFIR sınav yerine BİR sınavdan geçer.
                        #   Fikir `denetim/arsiv-yama/YAMA-DENETLE-HARITA-0905.diff`
                        #   (5 Eylül 2026) · `_HARITA_UZAYI`: aynı `harita:`
                        #   anahtarını paylaşan künyelerin pencerelerinin
                        #   BİRLEŞİMİYLE sına. O yamanın kendi uyarısı:
                        #   *"Birleşim KASTEN geniştir — amaç ihlal ÜRETMEK
                        #     değil, bugün hiç sınanmayan dönemleri EN AZ bir
                        #     sınavdan geçirmek."*
                        # ⚠️ `cok_harita` KAYDI DURUYOR ve bu kasıtlı: iki şey
                        #   AYRI — "kesin sınav YAPILAMADI" (beyan) ve "kaba
                        #   sınav GEÇTİ" (ölçüm). Beyanı silmek, ölçülemeyeni
                        #   ölçülmüş göstermek olurdu (`D250`).
                        # ✅ ÖNCE ÖLÇÜLDÜ: 9 çok künyeli takma ad · bugün
                        #   `cok_harita` kovasında 10 dönem (hepsi `sirbistan`)
                        #   · birleşime karşı sınandı ⇒ İHLAL **0**, hiçbir
                        #   tavan değişmedi. Körlük gerçekti, saklı borç yoktu.
                        cok_harita.append((_ad, kim,
                                           [a[2] for a in aday],
                                           p.get("f"), p.get("t")))
                        kf = min((a[0] for a in aday if a[0]), default=None, key=lambda x: gn(pad(x)))
                        kt = max((a[1] for a in aday if a[1]), default=None, key=lambda x: gn(pad(x)))
                    else:
                        kf, kt = sec[0], sec[1]
            # dönem BAŞI künyenin sonundan SONRA mı (devlet ölmüş)
            g = _gun_farki(p.get("f"), kt) if kt else None
            if g is not None and g > HAYALET_TOLERANS_GUN:
                ihlal.append((_ad, kim, p.get("f"), p.get("t"),
                              "devlet %s'te bitti, dönem %.1f yıl SONRA başlıyor"
                              % (kt, g / 365.25)))
                continue
            # dönem SONU künyenin başından ÖNCE mi (devlet doğmamış)
            g2 = _gun_farki(kf, p.get("t")) if kf else None
            if g2 is not None and g2 > HAYALET_TOLERANS_GUN:
                ihlal.append((_ad, kim, p.get("f"), p.get("t"),
                              "devlet %s'te kuruldu, dönem %.1f yıl ÖNCE bitiyor"
                              % (kf, g2 / 365.25)))
                continue
            # ── ③ dönem, devletin ÖLÜMÜNÜ AŞIYOR mu (AYRI KOVA) ────────
            # ⚠️ Atlas sonuna kadar yaşayan künyeler HARİÇ: onlarda "aşma"
            #   diye bir şey yoktur, dönem atlasın kendi sınırında biter.
            if kt and gn(pad(kt)) < gn(ATLAS_SONU):
                g3 = _gun_farki(p.get("t"), kt)
                if g3 is not None and g3 > HAYALET_TOLERANS_GUN:
                    asan.append((_ad, kim, p.get("f"), p.get("t"), kt,
                                 g3 / 365.25))
            # ── ④ dönem, devletin DOĞUMUNDAN ÖNCE mi başlıyor ──────────
            # ⚠️ `continue` YOK: bir dönem ÜÇÜNE DE düşebilir (zend tam
            #   böyle — künyeyi iki uçtan da aşıyor). Kesişim AYRI basılır.
            # ⚠️ Atlasın başından önce doğan künyeler HARİÇ: orada "önce
            #   başlamak" atlasın kendi sınırıdır, veri kusuru değil.
            if kf and gn(pad(kf)) > gn(ATLAS_BASI):
                g4 = _gun_farki(kf, p.get("f"))
                if g4 is not None and g4 > HAYALET_TOLERANS_GUN:
                    once.append((_ad, kim, p.get("f"), p.get("t"), kf,
                                 g4 / 365.25))
    return ihlal, kunyesiz, True, asan, once, cok_harita


# ---------------- Değişmez 5 — HAYALET YERLEŞİM ---------------------------
# 🔴 DOĞURAN SORU (Emre, 16 Ağustos 2026): *"sonradan doğan yerleşim kendi
# bölgesini kapmalı"* — ve bu soru sorulunca görüldü ki hiçbir denetim
# **"bu yerleşim o tarihte VAR MIYDI"** diye sormuyordu.
#
# `Değişmez 4` bunun DEVLET ekseni: *"bu devlet o tarihte yaşıyor muydu"*.
# Bu, aynı sorunun YERLEŞİM ekseni ve boşluğu ölçüldü:
#     `kur:` yazılı nokta   289 / 2527   (%11,4)
#     `kur:` YOK           2238         ⇒ motor "1281'de de vardı" sayar
# 1632'de kurulmuş bir Sibirya ostrogu, `kur:` yazılmadıysa 1281'de
# sahnededir ve o günden beri komşularının toprağını oyar.
#
# 🔴 İKİ DAL, VE İKİSİ AYRI KOVADIR — birleştirmek ikisini de bozar:
#   5a ÇELİŞKİ  `kur:` VAR ve bir dönem ondan ÖNCE başlıyor.
#               Bu KESİN hata: veri kendi kendisiyle çelişiyor. Tavan 0.
#   5b ŞÜPHE    `kur:` YOK ve en erken dönem 1281'den ÇOK sonra başlıyor.
#               Bu bir İHLAL DEĞİL, bir BORÇ LİSTESİDİR — "kur: yazılmamış
#               olabilir" adayları. Çıkış kodunu ETKİLEMEZ.
# ⚠️ 5b'yi ihlal saymak yanlış olurdu: bir nokta gerçekten eski olup da
# ilk kaydı geç başlıyor olabilir (kaynak susuyordur, nokta yeni değildir).
# ⇒ `§11`in *"ölçülemedi ≠ temiz"* kuralının ters yüzü: **şüphe ≠ ihlal.**
# Ama şüpheyi SAYMAMAK da yanlış — sayılmayan borç, yarın kusur diye
# yeniden keşfedilir.
SUPHE_ESIK_YIL = 100   # 1281 + 100 = 1381'den sonra başlayan ilk dönem
BEKLENEN_HAYALET_YERLESIM = 0   # 5a tavanı — çelişki AFFEDİLMEZ
# 5a-muaf tavanı: `devir_beyani` taşıyan kayıt sayısı. DONDURULMUŞTUR
# (28 Eylül 2026, ilk ve tek kayıt Uzunköprü). Yükseltmek bir HÜKÜMDÜR:
# her yeni muaf, motorun petek devrine açılan bir kapıdır ve kaynak cümlesi
# olmadan yazılamaz. Düşerse `--yaz` ile indirilir.
BEKLENEN_DEVIR_BEYANI = 2   # 9 EKIM 2026: 1 -> 2 · HUKUM (koordinator) · EPOK-SAHIP-1009 Canakkale. Sartname yerine getirildi: devir_beyani KAYNAK CUMLESINI tasiyor — TDV canakkale 'kurulusu pek eski donemlere inmeyen ve temeli Fatih Sultan Mehmed doneminde atilmis olan bir XV. yuzyil sehri' + 'bu caminin yapimi kaleden de once 1452 yilindadir' ⇒ kur:1452, kurulusun UST siniri. 1281-1452 donemleri BOLGE vekilidir. Bugunku tek uye UZUNKOPRU (kur:1443, Ergene Koprusu) ile YAPISAL OLARAK AYNI sinif. BLANKET DEGIL: ucuncu uye yine hukum ister · ONCESI: 28 Eylul, ilk ve tek kayit Uzunkopru


# 🔴 5c — VE BU DAL, 5b YAZILDIKTAN BİR SAAT SONRA DOĞDU, ÇÜNKÜ 5b'NİN
# MENZİLİ DIŞINDA KOCA BİR SINIF VARDI. Bulan denetim değil, bir İŞÇİ
# OTURUMDU (NOKTA SİBİRYA 2, M-0121):
#   "kur: YOK ama 1281'de SAHİPLİ  →  10 nokta. Senin ölçümünün MENZİLİ
#    DIŞINDA: `kur:` alanı hiç yok, o yüzden 'kur: 1281'den sonra'
#    karşılaştırması onları HİÇ görmez. Ama 1281'de toprak boyuyorlar."
# ⇒ 5b *"kur: var ama geç"*e bakıyordu; bu sınıfın `kur:`ı **hiç yok** ve
#   ilk dönemi **1281'in kendisinde** başlıyor, yani 5b'nin eşiğine de
#   takılmıyor. İki süzgeç arasından geçiyorlardı.
# 📌 `§11`in *"denetim var ≠ o soruyu soruyor"* ailesi — ve bu sefer
#   soruyu sormayan denetim, aynı gün *"bu soruyu kimse sormuyor"* diye
#   yazılmış olanıydı.
#
# ⚠️ VE HEPSİ HAYALET DEĞİL — oturum onunu tek tek okudu ve ÜÇE ayırdı:
#   🟢 MEŞRU     TDV `sibir-hanligi` gövdesi Çimgi-Tura ve İsker'i ADIYLA
#                sayıyor — Rus ostrogu değil, fetihten ÖNCEKİ Tatar şehri
#   🟡 ALAN ADI  `Ural eteği` · `Baraba bozkırı` — yerleşim değil BÖLGE
#                dolgusu; kurulmazlar, hep vardırlar
#   🔴 ŞÜPHELİ   `Çerdın` · `Pustozersk` · `Ust-Tsilma` · `Yelabuga`
# ⇒ `tur:"bolge"` olanlar dalın DIŞINDA — ayrımı veri zaten taşıyormuş
#   (ölçüldü: 2527 kaydın 2527'sinde `tur:` var). Kalan ikisini
#   (meşru / şüpheli) ayırmak ARAŞTIRMADIR, denetimin işi değil: bu dal
#   *"nereye BAKILACAK"* der, *"ne YAZILACAK"* demez.
def degismez5(Y):
    """(celiskiler, supheliler, kursuz, muaflar) — 5a ihlal, 5b/5c borç listesi,
    5a-muaf DEVİR BEYANI kayıtları.

    🔴 `devir_beyani` MUAFİYETİ (28 Eylül 2026, KORIDOR-0081 ölçümü · hüküm
    YILDIRIM BAYEZIT). Motorun "kurulmamış-boyanmış peteği komşuya devret"
    mekanizması (`uret_petek.py` ~4603) TAM 5a'nın yasakladığı biçimle
    tetikleniyor: `kur:` + ondan ÖNCE başlayan SAHİPLİ dönem. 5a tavanı 0
    olduğu için bu biçim hiç yazılamadı ⇒ **devir bugüne dek HİÇBİR kayıtta
    çalışmadı.** Kod vardı, işlevi yoktu (`B9`nin kardeşi).

    Vaka: Uzunköprü. TDV murad-ii — Ergene Köprüsü 1443'te tamamlandı,
    ucuna mescid/imaret/hamam/pazar yapıldı; kasaba o gün DOĞDU. Ama atlasta
    `bizans 1281→1371` yazılı. İki çıkış da kapalıydı: dönemleri SİLMEK
    noktayı "kurulmamış VE sahipsiz" yapar, motor onu KASITLI BOŞLUK sayıp
    DEVRETMEZ ⇒ Ergene vadisinde yeni delik; `kur:` + eski dönem ise 5a.

    🔴 MUAFİYET BLANKET DEĞİL, İKİ KİLİTLİ — çünkü 5a'nın TEK işi bu şekli
    yakalamaktır; topluca serbest bırakmak 5a'yı emekliye ayırırdı ve gerçek
    bir anakronizm bir daha hiç görünmezdi:
      (a) kayıtta `devir_beyani` BOŞ OLMAYAN METİN (true değil — `kur:`un
          kaynak cümlesi). Kaynaksız beyan yazılamaz.
      (b) `kur:`dan önceki dönemlerin HİÇBİRİ kendi `kaynak:`ını taşımıyor.
          Taşıyorsa kasaba o gün VARDI demektir; çelişki GERÇEKTİR ve
          muafiyet onu gizlememelidir.
    Muaf sayı `BEKLENEN_DEVIR_BEYANI` ile DONDURULUR (tavan onay değil
    FREEZE — `Değişmez 8` deseni; yalnız gerileme bloke eder).
    ⚠️ Ve muafiyet KAPANIŞ KANITI DEĞİLDİR: devrin gerçekten çalıştığı
    ancak KOŞUDAN SONRA peteğin komşulara geçtiği ölçülerek görülür.
    """
    celiski, suphe, kursuz, muaf = [], [], [], []
    for y in Y:
        donemler = []
        for k in ("d", "s", "v"):
            for p in (y.get(k) or []):
                f = p.get("f")
                if f:
                    donemler.append((f, k, p.get("d") or "",
                                     (p.get("kaynak") or "").strip()))
        if not donemler:
            continue
        donemler.sort()
        ilk = donemler[0][0]
        kur = (y.get("kur") or "").strip()
        if kur:
            # 5a — dönem kuruluştan ÖNCE başlıyor mu
            # 🔴 SIRA ÖNEMLİ: `_gun_farki(a, b)` = a − b (gün).
            # İlk yazımda `_gun_farki(ilk, kur)` yazdım ve denetim
            # NORMALİ ihlal saydı: Doha kur:1825 · ilk dönem 1871 →
            # "46,7 yıl ÖNCE" diye bağırdı, oysa dönem kuruluştan SONRA.
            # Beş "ihlal"in beşi de böyleydi. ⇒ Alet öttü, ama BAŞKA BİR
            # SORUYU sordu — *"ölçüm doğru, çıkarım yanlış"* ailesinin
            # işaret yüzü, ve onu YALNIZ ÇIKTIYI OKUMAK ele verdi.
            g = _gun_farki(kur, ilk)     # kur − ilk; pozitifse dönem ÖNCE
            if g is not None and g > HAYALET_TOLERANS_GUN:
                # ── DEVİR BEYANI muafiyeti — iki kilit, ikisi de şart
                beyan = (y.get("devir_beyani") or "")
                beyan = beyan.strip() if isinstance(beyan, str) else ""
                # (b) `kur:`dan ÖNCE başlayan dönemlerden biri bile kendi
                #     `kaynak:`ını taşıyorsa kasaba o gün VARDI ⇒ muafiyet YOK
                onceki_kaynakli = any(
                    p[3] for p in donemler
                    if (_gun_farki(kur, p[0]) or 0) > HAYALET_TOLERANS_GUN)
                if beyan and not onceki_kaynakli:
                    muaf.append((y["ad"], kur, ilk, donemler[0][2],
                                 g / 365.25, beyan))
                else:
                    celiski.append((y["ad"], kur, ilk, donemler[0][2],
                                    g / 365.25))
        else:
            # 5b — kur: yok ve ilk dönem çok geç ⇒ kuruluş yazılmamış olabilir
            if gn(ilk) > _gun.gun_sayisi(_gun.yil(gn(VERI_UFKU[0])) + SUPHE_ESIK_YIL, 1, 1):
                suphe.append((y["ad"], ilk, donemler[0][2],
                              round(y.get("lat", 0), 2),
                              round(y.get("lon", 0), 2)))
            elif (y.get("tur") != "bolge"
                  and not y.get("kasitli_bosluk")
                  and gn(ilk) <= _gun.gun_sayisi(_gun.yil(gn(VERI_UFKU[0])), 12, 31)):
                # 5c — `kur:` HİÇ YOK ve 1281'de zaten SAHİPLİ.
                # Ne 5a (kur: yok) ne 5b (ilk dönem erken) görüyor.
                kursuz.append((y["ad"], ilk, donemler[0][2],
                               y.get("tur") or "", y.get("_kaynak") or "",
                               round(y.get("lat", 0), 2),
                               round(y.get("lon", 0), 2)))
    suphe.sort(key=lambda r: r[1])
    kursuz.sort(key=lambda r: (r[4], r[0]))
    muaf.sort()
    return celiski, suphe, kursuz, muaf


# ---------------- Değişmez 7 — ENKLAV SORGUSU ----------------------------
# 🔴 DOĞURAN CÜMLE (Emre, 25 Ağustos 2026 — `Değişmez 7` olarak onayladı):
#   *"Eğer bir toprak kazancı ana parçadan ada gibi enklav şekilde kopuk ise
#    veya yarımada gibi olup arada kocaman bir koridor var ise, sistem ana
#    parça ile bu kazanılan yeni topraklar arasındaki toprakların aslında
#    fethedilip fethedilmediğini SORGULAMASI lazım."*
#
# 🔴 VE BU, VAR OLAN `enklav:` ALANININ TERSİ. İkisi aynı alanı okur, TERS
# yöne bakar — karıştırmak bu denetimi anlamsız kılar:
#   BEYAN  (`uret_petek.py:1341`)  "burası bilerek adadır, EMME"
#          ⇒ motorun yetim yüz mantığını DURDURUR · 58 dönemde var
#   SORGU  (bu değişmez)           "koridor fethedilmiş mi?"
#          ⇒ EKSİK VERİYİ bulur · beyan varsa zaten cevaplanmıştır ⇒ MUAF
# 📌 `CLAUDE.md §2` emilme dersinin ters yönü: orada noktasız bölge YANLIŞ
# sahibe emiliyordu; burada kopuk bir gövde, aradaki fethin veriye HİÇ
# yazılmadığını ele veriyor.
#
# ⚠️ NUMARA: bu dosyada 6 yok, 7 var. Sebebi keyfî değil — bu denetim
# `denetim/BULGU-SORGUSUZ-ENKLAV.md`de "Değişmez 6" diye taslak yazılmıştı,
# Emre `Değişmez 7` olarak onayladı. Numarayı ONAY belirledi, sıra değil.
#
# ÖLÇÜT — GEOMETRİ YOK, KOMŞULUK VAR:
#   Aynı sahibin yerleşimleri <=D7_BAG_KM kenarlarla bağlanır (flood fill).
#   Bir dönem BAŞLANGICINDA yerleşimin bileşeni <=D7_ADA_ESIK ise ADA.
#   ⚠️ Bu bir YAKLAŞIMDIR, Voronoi DEĞİL. Voronoi 4,5 saat sürer ve bu soruyu
#   sormak için gerekmez: amaç tam gövde değil, KOPUKLUK.
#   Ölçüldü: 2606 yerleşim · 8369 dönem başlangıcı · ~2 saniye (ızgaralı
#   komşuluk). N² haversine 3,4 milyon çift ederdi; ızgara onu ~40 kat kırıyor.
#
# BEŞ MUAFİYET — HEPSİ ZORUNLU, ve dördü ÖLÇÜLEREK doğdu:
#   ① BEYAN            `enklav:true` — soru zaten cevaplanmış
#                      ya da `eksklav:true` (#151: denizaşırı/kopuk gövde —
#                      motor onu emmeden alıkoymaz, D7 için aynı beyandır)
#   ② COĞRAFİ TECRİT   150 km'de <=2 komşusu olan nokta (ada · çöl · step)
#                      🔴 EN BÜYÜK KOVA. Bu muafiyet olmadan denetim ~2100
#                      sahte alarm üretir ve okunmaz hâle gelir — `§11`in
#                      "bir ekranı bitirilecek iş sanmak" tuzağı.
#                      Jeju bir ADA, Bikaner ÇÖLDE: orada veri eksik değil,
#                      YERLEŞİM SEYREK. O `CLAUDE.md §2` yoğunluk işidir.
#   ③ ADA FETHİ        Girit · Kıbrıs · Rodos · Sakız gibi ada kümeleri —
#                      kopukluk DENİZDENDİR, eksik veriden değil.
#                      ⚠️ Bu liste EDİTORYALDİR (deniz/kara verisi burada yok)
#                      ve bugün YALNIZ 1 kaydı muaf tutuyor (Sakız 1694).
#                      Küçük olması kusur değil: ②'nin zaten elediği adalar
#                      buraya hiç gelmiyor.
#   ④ KÜÇÜK DEVLET     devletin o günkü toplamı adanın D7_KUCUK_KAT katından
#                      küçükse, "bileşen küçük" demek DEVLETİN KENDİSİ demek.
#                      Bir beylik dört yerleşimse enklav değildir.
#   ⑤ GEÇİCİ CEPHE     izolasyon D7_CEPHE_GUN içinde (ya da dönem bitmeden)
#                      kapanıyorsa bu bir SEFER CEPHESİDİR, enklav değil.
#                      Diyarbakır 1515: komşuları o gün Safevî, haftalar sonra
#                      Osmanlı. O gün ada, üç ay sonra ana gövde.
#                      🔴 SINAV GÜNÜ `min(gün+365, dönem_sonu−1)` — çünkü ON
#                      BİR AY SÜREN BİR ENKLAV DA ENKLAVDIR. İlk yazımda
#                      yalnız gün+365 vardı ve şartnamenin İKİ VAKASINI DA
#                      (Niş 1689 · Tebriz 1514) eledi: ikisinin de dönemi bir
#                      yıldan kısa. "İzolasyon bitti" ile "kayıt bitti" AYNI
#                      ŞEY DEĞİL.
#
# 🔴 VE BU DENETİM VERİ DEĞİL YÖNTEM ÖLÇER. Bir ada, veri YANLIŞ olduğu için
# de DOĞRU olduğu için de doğar. Çıktı "burada bir SORU SORULMADI" der,
# "burası YANLIŞ" DEMEZ. Bu ayrım yazılmazsa bir sonraki oturum listeyi hata
# sanıp düzeltmeye kalkar ve HAKİKİ ENKLAVLARI SİLER.
D7_BAG_KM        = 150.0   # aynı devletin iki yerleşimi bu mesafede BAĞLI
D7_ADA_ESIK      = 5       # bileşen bu kadar/daha küçükse ADA
D7_KUCUK_KAT     = 3       # devlet, adanın bu katından küçükse "küçük devlet"
D7_TECRIT_KOMSU  = 2       # bu kadar/daha az komşu ⇒ coğrafi tecrit
D7_CEPHE_GUN     = 365     # bu süre içinde kapanan izolasyon ⇒ geçici cephe
# Ada kümeleri — EDİTORYAL liste, gerekçesi yukarıda ③'te.
D7_ADA_MUAF = frozenset((
    "Kandiye", "Hanya", "Resmo", "İraklion", "Suda", "Spinalonga", "Granbosa",
    "Lefkoşa", "Magosa", "Girne", "Baf", "Limasol",
    "Rodos", "Sömbeki (Simi)", "İstanköy", "Meis", "Kalimnos",
    "Sakız", "Midilli", "Limni", "Semadirek", "Taşoz", "Bozcaada", "İmroz",
    "Malta", "Gozo", "Kalyari (Cagliari)", "Sasari (Sassari)",
    "Korfu", "Paksos (Paxos)", "Ayamavra", "Kefalonya", "Zanta", "Batnoz (Patmos)",
))
# 🔴 TAVAN = BUGÜNKÜ ÖLÇÜM, ONAY DEĞİL. Sıfır KOYULMADI ve sebebi ölçülmüş:
# kalan kayıtların bir kısmı HAKİKİ enklavdır ve çaresi `enklav:true` yazmak;
# bir kısmı koridor araştırması ister. Sıfır tavan, meşru olanı ihlal sayar ve
# `renkler.py`nin dersini tekrarlar: gürültü üreten denetime kimse bakmaz.
# Borç ödendikçe İNER — `BEKLENEN_SAHIPSIZ` · `BEKLENEN_HAYALET` ile aynı desen.
# 🔴 486 -> 485, 28 Ağustos 2026 — ve bu bir BORÇ ÖDEMESİ, tavan gevşetmesi
# değil. `_d7_komsuluk`teki dolgu düzeltmesi (yukarıda) Gode/Ogaden 1897
# vakasını kapattı: o kayıt bir dolgu noktası yüzünden tecrit muafiyetini
# kaybetmişti. Katar'ın açtığı iki kayıt da aynı düzeltmeyle kapandı.
# Ölçüldü: yamasız 488 · yamalı 485 · YENİ doğan ihlal 0.
#
# 🟡 485 -> 488, 29 Ağustos 2026 — ve bu bir BORÇ ÖDEMESİ DEĞİL, BORÇ KAYDI.
#   Yukarıdaki 486->485 hareketi bir kusur kapattığı için tavanı İNDİRİYORDU.
#   Bu hareket TERS YÖNDE ve sebebi de ters: sahiplik yaması (commit 3cf33e9 +
#   08ab66d, 25 kayıt) DOĞRU dönemler yazdı ve doğru dönemler YENİ SORU doğurdu.
#   ⇒ Sayının büyümesi bir gerileme değil; `CLAUDE.md`: *"hassasiyet yalnız
#     doğruluk değil, GÖRÜNÜRLÜK meselesidir."*
#
#   Fark tek tek ölçüldü (yamadan önceki ve sonraki `--ayrinti` listeleri
#   diff'lendi), UYDURULMADI. Yamalar 7 soru KAPATTI, aşağıdaki 6'yı AÇTI:
#     1783-04-19  Maykop · Soçi · Tuapse -> OSMANLI   165-241 km   [3]
#                 ada: Maykop+Sohum+Soçi+Tuapse
#                 🔴 Sebebi NOKTASIZLIK DEĞİL — ölçüldü: kıyı sık
#                    (Taman→Anapa 58 km · Anapa→Kuban 132 · Kuban→Tuapse 103).
#                    Anapa ve Taman Osmanlı, ama ARADAKİ KUBAN RUS elinde.
#                    Emre'nin ③. kuralı: *"arada başka devletin bölgesi varsa
#                    bu GERÇEK enklav olabilir, araştırmadan birleştirilemez."*
#                    ⇒ Nokta yazmak ÇÖZMEZ; araştırma ister. SEVK EDİLDİ.
#     1404-03-01  Ankara -> suleyman-celebi  200 km                [1]
#     1411-02-17  Ankara -> mehmed-celebi    191 km                [1]
#                 Fetret devri; Sivrihisar'ın dönemi düzelince Ankara yalnız kaldı.
#     1502-01-01  Aşkale+Erzincan+Erzurum+Kemah -> safevi          [1 net]
#                 Üç ayrı ada TEK adaya birleşti — soru sayısı azaldı, adanın
#                 kendisi büyüdü. Erzincan'ın Safevî dönemi TDV'den yazıldı.
#
# ⚠️ TAVAN SESSİZCE ÇEKİLMEDİ: altısı da `denetim/BULGU-D7-YENI.md`de adıyla
#   duruyor. Kayıtsız kapatılan borç, yarın KUSUR diye yeniden bulunur — ve
#   bu projede o iki kez oldu.
# 🟡 488 -> 494, 30 Ağustos 2026 gecesi — YİNE BORÇ KAYDI, yine doğru
#   veriden. 31 sahiplik kaydı indi (Drama · Romanya hayalet kimliği ·
#   Batı Trakya · Bağdat) ve altı yeni soru doğdu. Fark tek tek ölçüldü
#   (`--ayrinti` listeleri diff'lendi), uydurulmadı:
#
#     Manama (Bahreyn) ×4   1521 portekiz · 1602 safevi · 1717 umman ·
#                           1753 zend  — 306-491 km
#       🟢 BAHREYN BİR ADA. Gövdesi TANIM GEREĞİ kopuk; bu dört satır
#         "enklav" değil "ada". Yeni dönemler yazılınca `ada-fethi`
#         muafiyetinin dışında kaldılar.
#       ⚠️ ÖLÇÜLMEDİ: muafiyetin niçin tutmadığı. Kayıt `enklav:true`
#         taşımıyor olabilir — koşu sonrası bakılacak.
#
#     Bağdat ×2             1393 · 1401 → timurlu, 172 km
#       🟢 GERÇEK ENKLAV: Timur Bağdat'ı iki kez işgal etti (TDV `bagdat`
#         gövdesi), çevresi Celayirli kaldı. Kopukluk TARİHİN KENDİSİ.
#
#   ⇒ Altısının altısı da doğru verinin sonucu. `Değişmez 7` "burada bir
#     SORU SORULMADI" der; altı yeni soru doğdu ve ikisinin cevabı zaten
#     belli (ada · işgal), dördü kayıt altında.
# 📌 İkinci kez aynı desen: doğru dönem yazınca görünmez olan sorular
#   GÖRÜNÜR oluyor. Sayının büyümesi gerileme değil.
# ⚠️ Ve `denetim/BULGU-D7-YENI.md` bu turun kaydını da taşıyor.
# 🟢 494 → 514, 30 Ağustos 2026 · DÜNYA PENCERESİ KOŞUSUNDAN SONRA.
# Koordinatör *"20 kalem pencere açıldığı için doğdu"* dedi ve dürüstçe
# ekledi: *"tek tek doğrulamadım, 14 satırlık örneklem."* ⇒ Çıkarım bir
# SAYIYA bağlandı ve sınandı:
#
#   ESKİ PENCERE  unary_union([box(-12,-11,146,82), box(-25,60,-12,82)])
#   514 ihlalin konumu tek tek sınandı (shapely):
#       ESKİ pencere İÇİNDE : 492      ← 494'ün ALTINDA
#       ESKİ pencere DIŞINDA:  22
#       konumu bulunamayan  :   0
#
# ⇒ Eski coğrafyada ARTIŞ YOK, **2 AZALMA var.** Artışın tamamı yeni
#   çizilen dünyadan geliyor: Maní · Zaachila · Cholula · Puebla ·
#   Iximché · Utatlán (Meksika-Guatemala) · Oneida · Onondaga (İrokua).
#   Hiçbiri eski L-şeklinin içinde değil. Çıkarım DOĞRULANDI.
#
# 🔴 VE TAVANI YÜKSELTMEK BU SEFER MEŞRU, ÇÜNKÜ ÖLÇÜLDÜ. Aynı gece bir
# simülasyon REDDEDİLMİŞTİ (`zend` künyesini 1796'ya çekmek `4c`yi 590 →
# 461 yapıyordu) çünkü orada sayıyı düşüren şey YANLIŞI MEŞRULAŞTIRMAKTI.
# Buradaki fark ölçüde: orada veri yanlıştı, burada COĞRAFYA BÜYÜDÜ.
# *Tavanı yükseltmek de düşürmek de, ancak ölçüm neyin değiştiğini
#  söylediğinde meşrudur.*
#
# ⚠️ VE BİR KÖR NOKTA BIRAKIYOR — bir sonraki ölçüm bunu bilsin:
#   Tek bir 514 tavanı, ARTIK İÇERİDE BİR GERİLEMEYİ GİZLEYEBİLİR:
#   içerideki 492 → 512'ye çıkarken dışarıdaki 22 → 2'ye inerse toplam
#   yine 514 olur ve denetim TEMİZ der. ⇒ Bir sonraki tur içerideki
#   sayıyı AYRICA ölçsün; bugünkü taban **içeride 492 · dışarıda 22**.
# 🔴 514 -> 523, 1 EYLUL 2026 — uc dosya baglandi (bkz. BEKLENEN_SAHIPSIZ).
#   +9 ve bu, alti noktanin en BEKLENEN etkisi: Antananarivo (Madagaskar)
#   · Honolulu (Pasifik) · Comancheria (Buyuk Ovalar) UZAK ve YALNIZ
#   noktalar — her biri kendi adasini dogurur, ve komsusuz oldugu icin
#   birden fazla kesitte sorulur.
#   ⚠️ Yukaridaki uyari HALA GECERLI ve bu artis onu buyuttu: tek bir
#   tavan icerideki bir gerilemeyi gizleyebilir. Bugunku taban
#   OLCULMEDI (icerisi/disarisi ayrimi bu turda yapilmadi) — bir
#   sonraki tur ayirsin.
# 🔴 523 -> 537, 3 EYLUL 2026 — Okyanusya (118) + Sibirya (64) noktalari
#    baglandi. Yeni nokta = yeni petek = yeni KOPUK govde ihtimali.
#    ⚠️ `BEKLENEN_SAHIPSIZ` ile AYNI SINIF: bu sabit bir HEDEF degil bir
#    FOTOGRAF. Dunya yerlesim programi surerken her parti onu buyutur.
#    Buyume KUSUR DEGIL — kusur, bir enklavin koridoru SORULDUGU HALDE
#    cevapsiz kalmasidir, ki onu bu sayac OLCMEZ.
# 🟢 642 -> 660, 5 EYLÜL 2026 MERGE — ve büyüme TAHMİN EDİLMEDİ, SEBEBİ
#    ADIYLA YAZILDI: `_sahiplik_uygula.py` **423 sahiplik dönemi**ni 26
#    dosyaya indirdi (35 yama `denetim/` → `data/`). Yeni `s:`/`d:`
#    dönemi = yeni gövde kesiti = yeni KOPUK gövde ihtimali.
#    +18, ve dağılımı ölçülmedi (içerisi/dışarısı ayrımı bu turda da
#    yapılmadı — yukarıdaki borç DURUYOR).
#    ⚠️ Bu bloğun kendi kuralı gereği: **büyüme kusur değil**; kusur, bir
#    enklavın koridoru SORULDUĞU HÂLDE cevapsız kalmasıdır — onu bu
#    sayaç ölçmez. Tavanı yükseltmek o borcu KAPATMAZ, yalnız fotoğrafı
#    günceller.
# 🟢🟢 660 -> 661, 7 EYLÜL 2026 — VE BU KAYDIRMA, YUKARIDA İKİ KEZ
#    "DURUYOR" DİYE YAZILAN BORCU ÖDÜYOR: içerisi/dışarısı ayrımı ilk kez
#    yapıldı. Net `+1` bir büyüme DEĞİL, 41 OLAYIN NETİ:
#       YENİ 21  ↔  KAPANAN 20
#    KOVA KOMPOZİSYONU (bu sabitin tarihinde İLK KEZ ölçüldü):
#       A-koridor (EN ŞÜPHELİ)  yeni 12 · kapanan 19  ⇒  net −7  🟢
#       B-bilinmiyor            yeni  8 · kapanan  0  ⇒  net +8
#       C-hakiki                yeni  1 · kapanan  1  ⇒  net  0
#    ⇒ Net sayı, en şüpheli kovadaki YEDİ KAPANMAYI tamamen gizliyor.
#
#    12 YENİ A-KORİDORUN 12'Sİ DE TARİHÎ BİR OLAYIN GÜNÜ, ve KÜME hâlinde:
#       1899-01-19  Mavi Nil ×5   (Sudan Kondominyum antlaşması)
#       1867-07-01  Kanada ×3     (Konfederasyon)
#       1918-10-30 / 1920-07-24  Malikiye ×2  (Mondros / Fransız mandası)
#       1523-06-06  Finlandiya    (Gustav Vasa)
#       1378-01-01  Diyarbakır    (`artuklu` zinciri çalışması)
#    🔴 `Sarıkamış` imzası bunun TERSİDİR: TEK bir kayıt, komşuları
#       güncellenmediği için yalnız kalır. Bu on ikide o desen YOK.
#    🟢 Ve Diyarbakır·Harput·Hasankeyf·Siirt kümesi 1 yeni ↔ 6 KAPANAN
#       verdi — yani `artuklu` işi enklav KAPATMIŞ. NET İYİLEŞME.
#
# 🔴 AÇIK KALEM — `Mersin`, ve imzayı TAŞIYOR (kaydırma onu KAPATMAZ):
#       Mersin  s: fransa 1918-10-30→1921-10-20 · d: 1921-10-20→1923-10-29
#       ölçülen YEDİ komşunun YEDİSİ  s: tbmm-turkiye 1920-04-23→1923
#       (Tarsus·Adana·Antep·Kilis·Silifke·Karaman·Konya)
#    ⇒ 1921-10-20'den itibaren `tbmm-turkiye` denizinde bir OSMANLI adası.
#    ⚠️ AMA YÖNÜ BELİRSİZ, ve bu bloğun kendi uyarısı birebir bu:
#       *"Bir ada, veri YANLIŞ olduğu için de DOĞRU olduğu için de doğar."*
#       Fransız işgali Ocak 1922'ye kadar sürdü (Mersin'in kurtuluşu
#       1922-01-03 · Tarsus 12-27 · Adana 01-05). Komşuların 1920-04-23'te
#       `tbmm-turkiye` olması, FİİLEN İŞGAL ALTINDAKİ toprağı TBMM'ye
#       boyamak demek olabilir. ⇒ Ada, Mersin'in değil KOMŞULARIN yanlış
#       olduğunu gösteriyor olabilir. Bu bir KAPSAM/TARİHSELLİK sorusudur,
#       mekanik bir düzeltme değil; kaynağa sorulmadan karara bağlanmaz.
#    ⚠️ Ve tarihten bağımsız ikinci bir tutarsızlık: Mersin `OSMANLI`,
#       komşuları `tbmm-turkiye`. Hangisi doğru olursa olsun İKİSİ BİRDEN
#       doğru olamaz. Kuyruğa yazıldı, koşu 9'un kalemi.
#
# 🟢 VE KAYDIRMANIN MEŞRU OLMASININ ŞARTI ÖLÇÜLDÜ: bu ada BU GECE DOĞMADI
#    ve ZATEN YAYINDA. Mersin kaydının son değişimi `d60f09d` (6 Eylül
#    00:04); son yayın `567895f` (7 Eylül 07:17) ONDAN SONRA. ⇒ Kaydırma
#    yeni bir hatayı yayına SOKMUYOR; yayını durdurmak da onu DÜZELTMİYOR
#    — yalnız vassal katmanını ve kapanan 6 adayı geciktirirdi.
# 🔴 NEYİN KAYDIRMAYI ENGELLEYECEĞİ DE YAZILI: bu gece doğmuş VE açıkça
#    yanlış bir ada. Mersin ikisini de karşılamıyor. Karşılasaydı sabit
#    yerinde kalır, veri düzeltilir ve koşu 9'a bırakılırdı.
# 🔴🔴 KAMPANYA DONDURMASI — EMRE'NİN HÜKMÜ, 25 Eylül 2026
#   Emre: *"enklav tabanını dondurmayı onaylıyorum, kampanya sonunda hesapla."*
#   ⇒ BİTİR-1923-0078 kampanyası sürerken bu sayı ARTIK YÜKSELTİLMEZ. Taban
#     731'de DONDU. Aşım İHLAL sayılmaz — ama EKRANA BASILIR, sınıfı istenir ve
#     gerekçesiz kalmaz. Kampanya bitince `KAMPANYA_DONDURMA = False` yapılır ve
#     sayı BİR KEZ yeniden hesaplanır (o an `n7` ne ise o).
#   NİÇİN: taban 24 Eylül'de BİR GÜNDE DÖRT KEZ yükseldi (667→672→673→727→731).
#     Dördü de gerekçeliydi ve sınıfı ölçülmüştü — ama bir günde dört kez hedef
#     taşımak, kapıyı bir muhasebe defterine çevirir. Bu dal zaten kalite kapısı
#     DEĞİL DEĞİŞİM SEZİCİdir (aşağıdaki kendi uyarısı); kampanya boyunca her
#     teslimde nokta eklenecek ve sayı kaçınılmaz olarak oynayacak.
#   ⚠️ BU GEVŞETME DEĞİL ERTELEMEDİR, ve fark şudur: gevşetmede sayı KAYBOLUR,
#     ertelemede sayı GÖRÜNÜR kalır — yalnız hükmü kampanya sonuna bırakılır.
#     Dondurma kalkana kadar bu dal "temiz" DEMEZ, "DONDU" der. Kampanya sonunda
#     yeniden hesaplanmazsa bu gerçek bir borçtur ve `D004`e (ölçütü gevşetme)
#     dönüşür. Kampanya sonu kalemi: `YAPILACAKLAR.md`.
#   📌 9 EKİM 2026 — ARTUKLU-IKI-PARCA-1008 inince ölçüm 733 → 738 (+5). Taban 731'de DONUK KALIR
#     (Emre'nin 25 Eylül dondurması bu dosyada; koordinatörün "738'e çıkar" hükmü dondurmayla
#     çelişiyor, Emre'ye soruldu). Beş yeni ada ADIYLA (§3.4-5, liste):
#       1353 Harput (Elazığ) → artuklu · 1353 Palu → artuklu  (ada "Harput+Palu" — Emre'nin H-0002'de gördüğü kopuk parça)
#       1436 Harput (Elazığ) → dulkadir
#       1462 Siirt → akkoyunlu · 1462 Hasankeyf → akkoyunlu  (ada "Diyarbakır+Hasankeyf+Siirt")
KAMPANYA_DONDURMA = True   # BİTİR-1923-0078 sürüyor — kampanya bitince False
BEKLENEN_ENKLAV_SORGU = 3129  # 22 ARALIK 2026 (KASA, MACAIR/Emre emri; olcum main 00a48c3a; KAMPANYA_DONDURMA bayragi DEGISMEDI): 731 -> 3129. 15.11de 2505 olculmustu (bilgi satiri, ihlal degil); artis yeni-dunya / harita-2000 dalgalarinin kopuk-govde koridorsuz parcalaridir. ONCEKI: 🧊 DONDU (yukarı bak). 727→731 (24 Eylül gecesi): `lehistan` anakronizmi düzeltilirken Gdansk·Elbing·Torun·Varşova 1569'da bölündü; dördü de A-koridor (537, ada "Elbing+Gdansk+Poznan+Torun", ana gövdeye 151-239 km) — Silezya'nın birebir aynısı, ara nokta yokluğu. Çare A-AVRUPA-0078'e verildi (Bydgoszcz·Płock·Włocławek·Kalisz). 🔴 BU TABAN BUGÜN DÖRDÜNCÜ KEZ YÜKSELDİ (667→672→673→727→731) ve artık bir DESEN: her veri eklemesi bu sayıyı oynatıyor, ben her seferinde gerekçe yazıp yükseltiyorum. Bu, kapının kendi tasarımının söylediği şey (değişim sezici, kalite kapısı değil) — AMA taban kampanya boyunca her teslimde değil, KAMPANYA SONUNDA bir kez yeniden hesaplanmalı. Emre'ye bildirildi. · 🔴 673→727 (24 Eylül 2026 akşamı): BİTİR-1923-0078'in A katmanı kolu indi — beş oturum, 358 yeni nokta (3.936→4.294), 87→92 girdi dosyası. Sınıf kırılımı ÖLÇÜLDÜ: A-koridor 495→533 (+38, örnekleme eseri) · B-bilinmiyor 172→184 (+12, kaynak susuyor) · C-hakiki 5→10 (+5). C-hakiki'nin YENİLERİ okundu: Tazmanya (Hobart+Launceston+Campbell Town+Oatlands, 822-864 km) GERÇEK BİR ADA ve `cografi-tecrit` muafiyeti onu YAKALAMAMIŞ — muafiyetin kusuru, verinin değil; Khami/Danangombe (Rozvi, Zimbabve) ingiltere gövdesinden uzak; kalanlar `__BOSLUK__` adası, yani KASITLI BEYAN (kusur değil). 📌 BU TABAN BUGÜN ÜÇÜNCÜ KEZ YÜKSELDİ (667→672→673→727) ve bu bir kusur DEĞİL, bu dalın TABİATI: Değişmez 7 bir kalite kapısı değil DEĞİŞİM SEZİCİDİR — nokta eklendikçe kaçınılmaz olarak artar, her artış gerekçesiyle kayda geçer. Kalıcı çare iki kalem: ① `cografi-tecrit` muafiyeti adaları neden kaçırıyor ② ara noktalar. · 667→673 (24 Eylül 2026, A katmanı: Silezya/Sudet 8 + orta Polonya/Bohemya 7 = 15 nokta). ÖNGÖRÜ YAZILDI, SINANDI, KISMEN ÇÜRÜDÜ: Silezya 8 noktası tabanı 667→672 yaptı; "aradaki noktalar inince DÜŞECEK" demiştim. Ara noktalar indi ve ADINI VERDİĞİM İKİ ADA GERÇEKTEN YOK OLDU — "Kattowitz+Krakov" ve "Broumov+Jeseník" artık listede geçmiyor, yeni 15 noktadan HİÇBİRİ bir adada görünmüyor (ölçüldü: --ayrinti | grep, 0 satır). Ama toplam 672→673 ÇIKTI: net +1, benim noktalarımı İÇERMEYEN bir yan etki, peteğin başka yerinde. Teşhis edilmedi ⇒ 'ölçülemedi' yazılıyor, sebep UYDURULMUYOR. Hedef hâlâ 667. · 666→667: Budin/Peşte 1527-29 Habsburg dönemi (TDV süleyman-i) Zapolya vasal adasını iki pencereye böldü, aynı ada iki kez sayılıyor (GEMINI-DOGRULA 19 Eyl) · 664→666: Diyarbakır TDV zinciri (1353 celâyirli · 1394 timurlu · 1401 akkoyunlu), KRONO-2S-3 19 Eyl — +2 A-koridor, kaynaklı düzeltme; komşu kayıtlar şehir düzeyinde kaynak bekliyor
# 🟡 658 -> 664, 14 EYLUL 2026 gecesi — DALGA SINIF2 toparlamasi, koşu 11 oncesi.
#    ⚠️ KALEM KALEM OLCULMEDI (limit sonu, bilincli borc): +1 Katar dolgusu 1559-1670
#    tabi -> kopuk Lahsa adasina katildi (P06 olctu) · kalan +5 ayni aralikta inen
#    KAYNAKLI degisikliklerden: P05 yeni noktalar (Bayburt 1502 Kemah adasinda goruldu) ·
#    UYGULA-BAGDAT Kerkuk/Musul 1624-25 kisa Safevi dilimleri · P04 Sehirkoy Fetret.
#    Hicbiri gerileme degil; kosu 11 sonrasi ARAC ile kalem kalem ayrilacak (borc).
# 🟡 650 -> 658, 14 EYLUL 2026 — VERI-KIRIM (Emre karari D + YAMA-KIRIM2),
#    ve SAYI ADIYLA OLCULDU, tahmin edilmedi (denetim/VERI-KIRIM-0914.md, A/B:
#    yalniz 8 yerlesim dosyasi HEAD'e cekili kopya 650 → son 658):
#      +4  Cerkes kiyisi __BOSLUK__ 1441-1475 adalari (Anapa · Soci · Tuapse · Maykop)
#          — TDV anapa: Kirim nufuzu 1475 SONRASI; Cerkes kunyesi YOK (ara cozum)
#      +3  Soci · Tuapse · Maykop 1475-1502 gevsek himaye adasi — Kuban 1502'ye kadar
#          altinorda (TDV altin-orda-hanligi; Kuban 1441-1502 sahibi BULUNAMADI)
#      +1  Hacibey 1441-1480 litvanya-buyuk-dukalik — IEU Odesa, Vytautas kalesi
#          ⇒ HAKIKI ENKLAV ADAYI
#      +1  Yedisan 1774-07-21 kirim adasi (bagimsiz hanlik dilimi)
#      −1  Taganrog 1711 kirim adasi kalkti (__BOSLUK__, TDV prut-antlasmasi)
# 🔴 TAVAN VERIYI BUKMEK YERINE KAYDIRILDI, ve bu `D004` (olcutu gevsetme)
#    ihlali DEGIL: sekiz kalemin sekizi KAYNAKLI bir duzeltmenin sonucu, hicbiri
#    gerileme degil. Kuban'i 1475'e cekip adayi kapatmak kaynaksiz olurdu
#    (koordinator hukmu M-3912). Adalar koridor/beyan sorusu olarak ACIK kalir.
# 🟢 661 -> 650, 10 EYLUL 2026 — ENKLAV-0907'nin C YAMASI INDI.
#    `denetim/yer_yama_enklav_c_0907.js` UC GUN bekledi (kosu 8 suruyordu,
#    `§7`: kosu sirasinda `data/` DONUK). Bugun uygulandi: 8 kayit, 9 yeni
#    `enklav: true` bayragi. Sekizinin sekizinde canli `s:` yamanınkiyle
#    (enklav alani cikarildiginda) BIREBIR ayni cikti — sapma 0.
#       C-hakiki   12 -> 3      muaf.beyan  52 -> 61   (+9, TAM)
#       taban      661 -> 650   (yama 652 ongormustu)
# 🔴 VE 652 DEGIL 650 CIKTI — fark yamanin kusuru DEGIL: yama 7 Eylul'un
#    verisine gore olculdu, aradaki uc gunde inen baska duzeltmeler de iki
#    sorguyu kapatmis. ⇒ Bir yamanin ONGORDUGU sayi, uygulandigi gunun
#    tabaniyla birlikte tasinir (`D129`: esik, olculdugu tabanla tasinir).
# 🔴 TAVAN GEVSETILMEDI, SIKILASTIRILDI. `denetle.py`nin kendi uyarisi
#    bunu istedi: "TAVAN GEVSEK — aradaki 11 puanlik gercek gerileme
#    GORUNMEZ." `D004`un tersi yuzu: olcutu gevsetmek yasak, ama olcum
#    iyilesince tavani INDIRMEK ZORUNLU — yoksa bir sonraki gerileme
#    sessizce yenen bir pay bulur.
# 🟢 639 -> 642, 4 EYLUL 2026 — ve buyume TAHMIN EDILMEDI, ADIYLA OLCULDU.
#    Fotografi kaydirmadan once "hangi UC" diye soruldu ve ucu de bulundu:
#       1466-10-19  Elbing (Elbląg) -> lehistan   239 km
#       1466-10-19  Torun (Toruń)   -> lehistan   184 km
#       1920-01-18  Torun (Toruń)   -> polonya    184 km   <- Torun IKI kayit
#    Ikisi de `93eed29`de indi (yerlesim 3803 -> 3805, kosu 4 oncesi son
#    ekleme). Yani +3'un kaynagi tek bir commit ve iki nokta.
#    📌 Ve bu, yukaridaki "buyume KUSUR DEGIL" cumlesinin KULLANIM
#    talimati: sabit kaydirilabilir, ama ancak farkin NEREDEN geldigi
#    gosterildikten sonra. Gerekcesiz kaydirilan bir tavan, gercek bir
#    gerilemeyi sessizce yutar (`§11`: "tavan gevsek" dalinin aynasi).
# 🟢 IKINCI ONGORU KARSILASTIRMASI — DUNYA-AFRIKA-0903, 3 Eylul 2026 22:0x
#    Dosyasi baglanmadan ONCE yazdi: `640, bant 615-665`. Olcum: 639.
#    Merkezinden BIR govde sapti — ve bunu Voronoi komsulugunu BILMEDEN,
#    yalniz NOKTA MESAFESIYLE tahmin etti. Mazeretini de onceden yazdi
#    ("olctugum komsuluk nokta mesafesidir, PETEK TEMASI DEGIL; Voronoi
#    ancak kosudan sonra bilinir") ve KULLANMASINA GEREK KALMADI.
#    Gerekcesi: 99 yeni kimligin cogu 1-5 noktali; dagimik noktali bir
#    kimlik KOPUK GOVDE uretir ve koridor sorulmamis sayilir.
#    ⚠️ Bu sayi 574'ten geldi ve o da bir ongoruyle (KAMERIKA, 574+AFRIKA)
#    konmustu. Iki parti de kendi katkisini ONCEDEN yazdi ve ikisi de
#    tuttu — bu sabit artik bir OLCUM FOTOGRAFI degil, iki ONGORUNUN
#    dogrulanmis toplami.
# 🟢 Ayni ongoru turu: KAMERIKA `574 + AFRIKA` yazdi, olcum 574. TUTTU.
#    KISMI MAZERET onceden yazildi: +37'nin kacinin K.Amerika oldugu
#    OLCULEMEDI. Ve bir CURUTME sarti da yazildi — Arktik adalari
#    C-hakiki yerine A-koridor kovasinda cikarsa ongoru YANLIS demektir
#    ve mazereti yoktur (300 km icinde ana govde var demek olur).
#    ⚠️ AFRIKA indikten sonra TEKRAR olculecek; iki olcumun farki
#    AFRIKA'nindir. Tek olcum yapilirsa hangi partinin ne getirdigi
#    BIR DAHA BILINEMEZ (KAMERIKA'nin sira uyarisi).


def _d7_km(a, b):
    la1, lo1, la2, lo2 = map(math.radians, (a[0], a[1], b[0], b[1]))
    h = (math.sin((la2 - la1) / 2) ** 2
         + math.cos(la1) * math.cos(la2) * math.sin((lo2 - lo1) / 2) ** 2)
    return 2 * 6371.0 * math.asin(min(1.0, math.sqrt(h)))


def _d7_komsuluk(Y):
    """<=D7_BAG_KM komşu listeleri — IZGARA ile.

    ⚠️ Kaba kuvvet N² = 3,4 milyon haversine ederdi ve denetimi ~70 saniye
    yavaşlatırdı. Izgara hücresi ~BAG_KM olduğu için 3×3 hücre taranıyor.
    """
    hucre = D7_BAG_KM / 111.0
    kutu = {}
    for i, y in enumerate(Y):
        kutu.setdefault((int(y["lat"] // hucre), int(y["lon"] // hucre)),
                        []).append(i)
    kom = [[] for _ in Y]
    for i, y in enumerate(Y):
        ai, aj = int(y["lat"] // hucre), int(y["lon"] // hucre)
        p = (y["lat"], y["lon"])
        for di in (-1, 0, 1):
            for dj in (-1, 0, 1):
                for j in kutu.get((ai + di, aj + dj), ()):
                    if j != i and _d7_km(p, (Y[j]["lat"], Y[j]["lon"])) <= D7_BAG_KM:
                        kom[i].append(j)
    # 🔴 DOLGU NOKTASI KOMŞU SAYILMAZ — 28 Ağustos 2026, ÖLÇÜLEREK eklendi.
    # ② muafiyeti (`coğrafi tecrit`) şunu sorar: *"burada veri eksik değil,
    # YERLEŞİM SEYREK mi?"* Hiçbir dönemi olmayan bir nokta — `kasitli_bosluk`
    # dolgusu — tam da ORADA YERLEŞİM OLMADIĞI için konmuştur. Onu komşu
    # saymak, ölçütü kendi anlamının TERSİNE çevirir: seyrekliğin KANITI olan
    # nokta, seyreklik ölçütünde KALABALIK sayılır.
    #
    # VAKA: `yerlesimler_ek_korfez.js` bağlandı (Katar yarımadası dolgusu,
    # `d:[] s:[]`). Dolgu, Doha'nın 59,8 km'den ÜÇÜNCÜ komşusu oldu; Doha'nın
    # tecrit muafiyeti düştü ve iki kayıt ihlal göründü (486 -> 488).
    # ⚠️ Dolgu hiçbir KOPUK GÖVDE üretmedi — bir MUAFİYET DÜŞÜRDÜ. İki kayıt
    # zaten doğruydu, yalnız GÖRÜNÜR oldu. Tavanı 488'e çıkarmak, aletin
    # yanlış sorusunu kabul etmek olurdu.
    # 📌 Ve kusur Katar'la DOĞMADI, Katar'la GÖRÜNDÜ: aynı sınıfın eski bir
    # vakası da varmış — Gode (Ogaden) 1897, o da bir dolgu yüzünden muaf
    # değildi. Ölçüm: 488 -> 485, YENİ ihlal 0, kapanan eski vaka 1.
    #
    # Bu noktalar hiçbir bileşene giremez (`sahip()` onlar için hep None),
    # yani FLOOD FILL DEĞİŞMEZ — değişen tek şey ②'nin komşu sayacıdır.
    _dolgu = {i for i, y in enumerate(Y)
              if not (y.get("d") or y.get("v") or y.get("s"))}
    if _dolgu:
        kom = [[j for j in k if j not in _dolgu] for k in kom]
    return kom


# ═══════════════════════════════════════════════════════════════════════════
# 🆕 🔴 D7 AİLE TANIMI (5 Ekim 2026) — "kopuk gövde" sorusu KİMLİĞE değil AİLEye sorulur
#   Emsal zaten vardı ve hemen aşağıda duruyor: `d:`/`v:` dönemleri tek bir "OSMANLI"
#   ailesine eşleniyor — yani Osmanlı ile TÂBİSİ bu dalda AYNI sayılıyor (`CLAUDE.md §3`).
#   Sebebi açık: tâbi toprak ana gövdeden "kopuk" görünse de siyaseten kopuk DEĞİLDİR.
#
#   AYNI MANTIK HABSBURG'DA UYGULANMAMIŞTI ve bir ölçüm bunu ortaya çıkardı
#   (ONCE1281-MACAR-TAC-1005): Macar tacı toprakları `avusturya`dan `macaristan-habsburg`a
#   çevrilince D7 **727 → 736** oldu (+9 ada). Dokuzun hepsi aynı sınıf:
#     Erdel 1551 ×4   (veride ZATEN macaristan-habsburg'du; artık ana gövdesi olunca
#                      "kopuk" görünür oldu)
#     Szatmár 1526 · 1688 Lugos/Orsova/Belgrad · 1695 Lugos
#                     (savaş dönemi `avusturya` kaldı, Macar noktaları ayrı kimlik
#                      olunca Viyana'dan koptu)
#   ⇒ Kusur VERİDE DEĞİL, D7'nin aile tanımındaydı: 1526-1918 arası iki taç AYNI
#     HÜKÜMDARDAdır (Habsburg); ikisini ayrı sayan bir "kopukluk" ölçümü siyasî
#     gerçeği değil kimlik etiketini ölçer.
#   Karşı-olgusal ölçüm (işçi, bellekte): aile eklenince **736 → 727**, yani düzeltme
#   kendi doğurduğu dokuz adayı bire bir kapatıyor ve BAŞKA hiçbir şeyi oynatmıyor.
#
#   ⚠️ KAPSAM DAR TUTULDU: yalnız `degismez7` etkilenir. 4c/4d, 2s, 8a ve ötekiler
#   kimliği AYNEN okumaya devam eder — orada iki taç AYRI devlettir ve öyle olmalıdır
#   (künye pencereleri, kaynak zinciri, hat yaslanması hep kimlik düzeyinde çalışır).
#   ⚠️ Tarih şartı GEREKMEDİ: `macaristan-habsburg` künyesi zaten 1526-08-29'da başlıyor,
#   yani 1526 öncesi bir eşleme DOĞAMAZ.
# ═══════════════════════════════════════════════════════════════════════════
_D7_AILE = {
    "avusturya": "HABSBURG",
    "macaristan-habsburg": "HABSBURG",
}


def _d7_aile(kimlik):
    """D7 için kimliği AİLEsine indirger; tanımadığını AYNEN döndürür."""
    return _D7_AILE.get(kimlik, kimlik)


def degismez7(Y, isg_kova=None):
    """(ihlaller, muaf_sayaci) — kopuk gövde var ve koridor SORGULANMAMIŞ.

    ihlaller: {gun, yerlesim, sahip, ada, ana_km, ana, kova}
    kova: "A-koridor" (<=300 km) · "B-bilinmiyor" (300-800) · "C-hakiki" (>800)

    isg_kova: verilirse (dict) İŞGAL sınıfı buraya yazılır, ana sayıya KATILMAZ:
      "ihlal"  `isg:` dönemi başlangıcında ada olan işgal cepleri (aynı sütunlar,
               sahip = "isg:<işgalci ailesi>")
      "muaf"   o işgal ceplerinin muafiyet sayacı
      "egemen-isgal-altinda"  kendi egemen dönemi İŞGAL ALTINDA başlayan
               kayıt sayısı (sorulmadı: o gün haritada egemen yok)
    """
    from collections import deque as _deque
    kom = _d7_komsuluk(Y)
    DON = []
    for y in Y:
        d = []
        for kat in ("d", "v"):
            for p in (y.get(kat) or []):
                if p.get("f") and p.get("t"):
                    # OSMANLI ve tâbi AYNI AİLE (`CLAUDE.md §3`)
                    d.append((p["f"], p["t"], "OSMANLI", bool(p.get("enklav") or p.get("eksklav"))))
        for p in (y.get("s") or []):
            if p.get("f") and p.get("t") and p.get("d"):
                d.append((p["f"], p["t"], _d7_aile(p["d"]), bool(p.get("enklav") or p.get("eksklav"))))
        DON.append(d)
    # 🆕 `isg:` (6 Ekim 2026, UMIT-W8-D7ISG-1006) — İŞGAL ALTINDAKİ TOPRAK,
    #   EGEMENİNİN ADASI SAYILMAZ. O gün `isg:` altındaki kayıt `sahip()`te
    #   egemeninin kimliğini değil `isg:<işgalcinin ailesi>`ni döndürür: AYRI
    #   ad alanı — ne egemenin bileşenine ne işgalcinin EGEMEN gövdesine katılır.
    #   Niçin: bu dal `isg:`yi hiç okumuyordu; bir dönem `s:`den `isg:`ye
    #   taşınınca kayıt D7'den SESSİZCE düşüyordu (W5 Polonya: 734 → 731,
    #   üç ada görünmez oldu). İşgal cepleri ayrı kovada (`isg_kova`) sorulur.
    ISG = [[(p["f"], p["t"], _d7_aile(p["d"]))
            for p in (y.get("isg") or [])
            if p.get("f") and p.get("t") and p.get("d")] for y in Y]

    def sahip_dj(i, g):
        for f, t, s, _e in DON[i]:
            if gn(f) <= gn(g) < gn(t):
                return s
        return None

    def sahip(i, g):
        """HUKUKÎ görünüm: işgal altındaki kayıt hiçbir egemene sayılmaz."""
        for f, t, s in ISG[i]:
            if gn(f) <= gn(g) < gn(t):
                return "isg:" + s
        return sahip_dj(i, g)

    def sahip_df(i, g):
        """FİİLÎ görünüm — yalnız işgal ceplerini sorarken: işgal altındaki
        kayıt İŞGALCİYE sayılır, işgalcinin egemen gövdesine bağlanır."""
        for f, t, s in ISG[i]:
            if gn(f) <= gn(g) < gn(t):
                return s
        return sahip_dj(i, g)

    def bilesen(i, g, s, tavan, kim=sahip):
        gor, q = {i}, _deque([i])
        while q and len(gor) < tavan:
            u = q.popleft()
            for v in kom[u]:
                if v not in gor and kim(v, g) == s:
                    gor.add(v)
                    q.append(v)
        return gor

    def artir(g, gun):
        return _gun.dizgi(gn(g) + gun)

    def sor(i, y, f, t, s, enk, muaf, hedef, isg):
        # isg: soru FİİLÎ görünümle sorulur (işgal cebi işgalcinin gövdesine
        # bağlı mı?); egemen soru HUKUKÎ görünümle (işgal altı hiçbir egemene
        # sayılmaz). Kaydın kendi sahibi egemen soruda de jure okunur:
        # egemenlik işgalle el değiştirmez, "izolasyon kapandı" sayılmaz.
        kim = sahip_df if isg else sahip
        kendi = sahip_df if isg else sahip_dj
        ada = bilesen(i, f, s, D7_ADA_ESIK + 1, kim)
        if len(ada) > D7_ADA_ESIK:
            return
        if enk:
            muaf["beyan"] += 1
            return
        if len(kom[i]) <= D7_TECRIT_KOMSU:
            muaf["cografi-tecrit"] += 1
            return
        if any(Y[j]["ad"] in D7_ADA_MUAF for j in ada):
            muaf["ada-fethi"] += 1
            return
        toplam = sum(1 for j in range(len(Y)) if kim(j, f) == s)
        if toplam < D7_KUCUK_KAT * len(ada):
            muaf["kucuk-devlet"] += 1
            return
        g1 = artir(f, D7_CEPHE_GUN)
        if gn(t) <= gn(g1):
            g1 = artir(t, -1)          # kayıt YAŞARKEN ölç (yukarıdaki ⑤)
        if (kendi(i, g1) != s
                or len(bilesen(i, g1, s, D7_ADA_ESIK + 1, kim)) > D7_ADA_ESIK):
            muaf["gecici-cephe"] += 1
            return
        en, p0 = None, (y["lat"], y["lon"])
        for j in range(len(Y)):
            if j in ada or kim(j, f) != s:
                continue
            dk = _d7_km(p0, (Y[j]["lat"], Y[j]["lon"]))
            if en is None or dk < en[0]:
                en = (dk, Y[j]["ad"])
        km = en[0] if en else None
        kova = ("C-hakiki" if km is None or km > 800 else
                "A-koridor" if km <= 300 else "B-bilinmiyor")
        hedef.append({"gun": f, "yerlesim": y["ad"],
                      "sahip": ("isg:" + s) if isg else s,
                      "ada": sorted(Y[j]["ad"] for j in ada),
                      "ana_km": round(km, 1) if km is not None else None,
                      "ana": en[1] if en else None, "kova": kova})

    muaf = {"beyan": 0, "cografi-tecrit": 0, "ada-fethi": 0,
            "kucuk-devlet": 0, "gecici-cephe": 0}
    ihlal = []
    ik = isg_kova if isg_kova is not None else {}
    ik.setdefault("ihlal", [])
    ik.setdefault("muaf", {k: 0 for k in muaf})
    ik.setdefault("egemen-isgal-altinda", 0)
    for i, y in enumerate(Y):
        for f, t, s, enk in DON[i]:
            if kirilma_disi(f):
                continue
            if sahip(i, f) != sahip_dj(i, f):    # o gün işgal altında
                ik["egemen-isgal-altinda"] += 1
                continue
            sor(i, y, f, t, s, enk, muaf, ihlal, False)
        for f, t, s in ISG[i]:
            if kirilma_disi(f):
                continue
            sor(i, y, f, t, s, False, ik["muaf"], ik["ihlal"], True)
    ik["ihlal"].sort(key=lambda r: (r["kova"], -(r["ana_km"] or 99999)))
    ihlal.sort(key=lambda r: (r["kova"], -(r["ana_km"] or 99999)))
    return ihlal, muaf


# ---------------- Değişmez 3z — kd:'nin ZAMAN AYAĞI (ALTYAPI ④) ----------
# 🔴 NİÇİN AYRI BİR DAL: `degismez3` yukarıda `y["m"]`i okuyor — ZAMANSIZ
# alan. Yani çelişkiyi ölçen aletin kendisi, çelişkinin SEBEBİNİ kullanıyor.
# Bir yerleşim bütün tarih boyunca tek merkeze bağlı olduğu için 1300'de
# Söğüt Osmanlı ama m:"Bursa" ve Bursa Bizans.
#
# `kd:` (zamanlı kademe+merkez) bunu çözecek alandır ve `girdi.kd_gun(y, g)`
# ile BUGÜN okunabiliyor: kd: yoksa k:/m:'den türetiliyor.
#
# 🟢 BU DAL İKİ SAYIYI AYRI AYRI BASAR ve asıl bilgi ikincisidir:
#     ZAMANSIZ çelişki   bugünkü m: ile ölçülen (degismez3 ile aynı)
#     ZAMANLI  çelişki   kd_gun ile ölçülen
#     GERÇEK ZAMANLI kayıt sayısı  ← borcun ne kadarının ÖDENDİĞİ
# İkisi bugün EŞİT olmalı, çünkü hiçbir kayıtta gerçek kd: yok. Eşit
# DEĞİLSE ya bir kayda kd: yazılmıştır (iyi haber) ya da okuyucu bozuktur.
# ⚠️ Eşitlik bir BAŞARI değil, bir TABAN ölçümüdür: bu dal borç ödendikçe
# ayrışacak ve ayrışması BEKLENEN davranıştır.
def degismez3z(Y):
    import girdi as _g
    ix = {y["ad"]: y for y in Y}

    def durum(y, g):
        for p in (y.get("d") or []):
            if gn(p["f"]) <= gn(g) < gn(p["t"]):
                return "OSMANLI"
        for p in (y.get("v") or []):
            if gn(p["f"]) <= gn(g) < gn(p["t"]):
                return "tabi"
        for p in (y.get("s") or []):
            if gn(p["f"]) <= gn(g) < gn(p["t"]):
                return p["d"]
        return "—"

    zamanli = []
    gercek_kd = sum(1 for y in Y if y.get("kd"))
    for g in ("1300-06-15", "1400-06-15", "1500-06-15",
              "1600-06-15", "1700-06-15", "1800-06-15"):
        for y in Y:
            _, m_ad = _g.kd_gun(y, g)      # ← O GÜNKÜ merkez, bugünkü değil
            if not m_ad:
                continue
            m = ix.get(m_ad)
            if not m:
                continue
            a, b = durum(y, g), durum(m, g)
            if a == "—" or b == "—" or a == b:
                continue
            if {a, b} == {"OSMANLI", "tabi"}:
                continue
            zamanli.append((g, y["ad"], m_ad, a, b))
    return zamanli, gercek_kd



# ---------------- Ek denetim — mükerrer kronoloji maddesi ----------------
# Üç değişmezden biri DEĞİL, ama tekrar eden bir hata sınıfı: içerik oturumları
# kronolojiyi yoğunlaştırırken zaten var olan maddeleri yeniden yazıyor.
# İki temizlik turunda 26 mükerrer çıktı (Ali Kuşçu, Sefarad göçü, Çandarlı'nın
# idamı, Mondros, Tanzimat Fermanı...). Kullanıcı bunları haritada tek tek
# gördü; araç görmüyordu.
#
# Ölçüt: aynı YIL içinde başlıkların kelime kümesi benzerliği (Jaccard) >= 0.45.
# İlk denemede "başlığın ilk 40 karakteri" kullanılmıştı ve farklı sözcüklerle
# yazılmış aynı olayı kaçırıyordu ("Sefarad Yahudilerinin" / "Yahudilerin").
#
# ⚠️ İKİNCİ TUR SERTLEŞTİRME — hatalar 5.docx madde 3 ve 4 ve 5
# Kullanıcı elle on üç mükerrer daha buldu, bu araç hiçbirini görmemişti. İki
# kör noktası vardı:
#   1) YIL kutusu. Eşleştirme yalnız aynı takvim yılı içinde yapılıyordu; yılı
#      kayan çiftler tamamen görünmezdi — Selimiye (1574 / 1575), Sultanahmet
#      (1616 / 1617), Barbaros'un kaptan-ı deryalığı (1533 / 1534), Karayazıcı
#      (1596 / 1599). Artık ölçüt ±400 GÜN.
#   2) Türkçe ekler. Tam kelime karşılaştırıldığı için "Paşa'nın" ≠ "Paşa",
#      "öldürülmesi" ≠ "öldürüldü", "sadrazam" ≠ "sadrazamlığa" sayılıyordu;
#      Sokullu suikasti bu yüzden 0.25 çıkıp eşiğin altında kalmıştı. Artık
#      Türkçe harfler katlanıyor ve kelimeler 6 harflik köke indiriliyor.
# Eşik 0.45 → 0.34: yukarıdaki iki düzeltmeyle birlikte on üç mükerrerin hepsi
# yakalandı. Doğru pozitif oranını korumak için gerçekten AYRI olan çiftler
# aşağıya tek tek yazıldı — listeye eklemeden önce iki maddeyi de OKU.
BILINEN_AYRI = {
    # ==== DOGU-500-1281 BILINEN_AYRI BAŞI (denetim/dogu/istisna_yaz.py üretir; elle düzenleme) ====
    # 6 çift: DOĞU 500-1281 — aynı şablon/olay, AYRI yer ve/veya AYRI gün (her çift okundu; istisna_yaz.py docstring).
    ('Herat: Gazneli hâkimiyeti sona erdi, Selçuklu hâkimiyeti başladı', "Dandanakan Savaşı: Selçuklular Gazneli ordusunu bozguna uğrattı; Horasan Gazneliler'in elinden çıktı"),
    ('Kumbî Sâlih: Ebû Bekir b. Ömer öldü; Gāne dört küçük krallığa bölündü, devlet kimliği yok', 'Ebû Bekir b. Ömer öldü (480, 1087).'),
    ("Lahor Gazneliler'den Gurlular'a geçti (Hüsrev Melik teslim)", "Gurlular hileyle Lahor'da Hüsrev Melik'i esir alarak Gazneli Devleti'ne son verdi"),
    ('Liaoyang: sahip Jin (Curçen) → Doğu Xia (Pu-xian Wannu)', 'Liaoyang: sahip Doğu Xia (Pu-xian Wannu) → Moğol İmparatorluğu'),
    ("Phagmodrupa mezhebi iç savaşı kazanıp Tibet'in idaresini ele geçirdi", 'Tibet (Phagmodrupa · Rinpungpa · Tsangpa) egemenliğine geçti — Yarlung'),
    ('Antonio de Mendoza ilk Yeni İspanya valisi (viceroy) olarak göreve başladı — Tilantongo', 'İlk genel vali Antonio de Mendoza atanıp Yeni İspanya resmen kuruldu'),
    # ==== DOGU-500-1281 BILINEN_AYRI SONU ====
    # 🆕 21 KASIM 2026 — LAB19, EMRELİC kararı: 6 GÖRÜNÜM ÇİFTİ (olaylar_p0917taraf.js × kronoloji_sinir_*).
    # Aynı olay iki dosyada bilerek duruyor: olaylar_* küresel olay listesinde, kronoloji_sinir_* devlet künyelerinde
    # görünür (app.js çok taraflı bindirme aynı t+b'yi bir kez ekler). Biri silinirse bir görünüm kaybolur ⇒ BİRLEŞTİRİLMEZ.
    # Sınav: iki kayıt da okundu (aynı gün, aynı kaynak; p0917taraf kaydı kişiler/puan alanlı, sınır kaydı devlet/taraflar/hat alanlı).
    ("İkinci Fransız-Osmanlı düzenlemesi — Tunus-Trablusgarp sınırı Gadames'e kadar uzatıldı", "Fransız–Osmanlı düzenlemesi — Tunus–Trablusgarp sınırı Gadames'e kadar uzatıldı"),
    ('Refah Anlaşması — Osmanlı ile Mısır Hidivliği arasındaki Refah-Taba hattı tarif edildi', 'Refah Anlaşması — Osmanlı ile Mısır Hidivliği arasındaki Refah–Taba hattı tarif edildi'),
    ("İstanbul'da Türk-Bulgar Protokolü — Osmanlı Bulgaristan'ın bağımsızlığını tanıdı", "İstanbul'da Türk-Bulgar Protokolü — Osmanlı Bulgaristan'ın bağımsızlığını tanıdı"),
    ("Trablus Sözleşmesi — Tunus ile Trablusgarp vilayeti arasındaki sınır Ras Ecdir'den Gadames'e çizildi", "Trablus Sözleşmesi — Tunus ile Trablusgarp vilayeti arasındaki sınır Ras Ecdir'den Gadames'e çizildi"),
    ('İstanbul Protokolü — Türk-İran sınırının tahdidi', 'İstanbul Protokolü — Türk-İran sınırının tahdidi'),
    ('Sofya Sözleşmesi — Osmanlı-Bulgar sınırının düzeltilmesi', 'Sofya Sözleşmesi — Osmanlı-Bulgar sınırının düzeltilmesi'),
    # ⭐ DENETIM-K27-1016 — 16 Ekim 2026. İki BAŞLIK çifti, AYRI YER + AYRI GÜN (yalnız kalıp ortak: 'X'in … teslimi'):
    # Gence 1735-07-09 (TDV gence) ↔ Revan 1735-10-03 (TDV nadir-sah--iran) — Nâdir'in 1735 seferinin İKİ ayrı teslimi, 86 gün arayla;
    # Darfur 1883-12-23 (Slatin'in teslimi, TDV darfur) ↔ Tokar 1884-02-20 (Royle s.275-276) — Batı ve Doğu Sudan, 59 gün arayla.
    # Değişmez 2 her yere ayrı madde ister ⇒ birleştirilemez. Başlık DEĞİŞTİRİLMEDİ.
    ("Gence'nin Nâdir'e teslimi", "Revan'ın Nâdir Han'a teslimi"),
    ("Darfur'un Mehdî kuvvetlerine geçişi — Slatin Paşa'nın teslimi", "Tokar'ın Mehdî kuvvetlerine teslimi"),
    # ⭐ KUTU-TOPLU-1014 (KOŞU 25 öncesi birleşim) — 14 Ekim 2026. Üç çift AYRI YER, aynı gün/aynı komutan:
    # İçil (Gülek) ↔ Konya Ereğlisi, Maraş ↔ Afyon (1832-33 Mısır işgali, KUTU-K2 koridor noktaları);
    # Erzurum ↔ Hasankale/Pasinler (1918-03-12, KUTU-F2 Pasinler noktası). Değişmez 2 her yere ayrı madde
    # ister ⇒ birleştirilemez. Başlık DEĞİŞTİRİLMEDİ (ölçütü atlatmak sayacı kör eder).
    ('Gülek Boğazı düştü — İçil sahili (Mersin, Silifke) Mısır denetimine girdi',
     'Konya Ereğlisi Mısır işgalinde — Konya–Adana yolunun Toros ağzı'),
    ('Maraş Mısır işgaline uğradı',
     'Karahisâr-ı Sâhib (Afyon) Mısır işgaline uğradı — Konya–Kütahya yolu'),
    ("Kâzım Karabekir'in kış harekâtı: Erzurum ile birlikte Hasankale (Pasinler) geri alındı",
     "Erzurum'un kurtuluşu"),
    # ⭐ SUMER-2000 / KURULUŞ-BİTİŞ-DEVİR MADDELERİ (dalga 2) — 13 Ekim 2026.
    # data/kronoloji_sinir_halef_1923_2000.js 257 madde getirdi, tavan 95 → 145 oldu. Her çift TEK TEK okundu:
    # ortak olan yalnız şablon fiil ("…bağımsız oldu", "…Yüksek Sovyeti…ilan etti") ve bazen gün; ülkeler/bölgeler/
    # antlaşma yönleri AYRI (Kırgızistan↔Özbekistan, Kenya↔Malta, Lozan Yunan sınırı↔Bulgar sınırı, Aden↔Mahra sultanlığı…).
    # Başlık değiştirilmedi (ölçütü atlatmak sayacı kör eder); aynı olayın parçaları AYRI satırda kaldığı yerde burada beyan.
    ("Italya Baris Antlasmasi yururlukte: Cres (Cherso) ve Zadar (Zara) Yugoslavya'ya birakildi",
     "İtalya barış antlaşması yürürlüğe girdi, Triyeste Serbest Toprağı kuruldu; B bölgesi Yugoslav idaresinde (Koper, Umag)"),
    ("Solomon Adaları Britanya'dan bağımsız oldu",
     "Dominika Britanya'dan bağımsız oldu (Portsmouth)"),
    # ⭐ BAE 1971-12-02 kuruluş ↔ Ras el-Hayme 1972-02-10 katılım — 13 Ekim 2026 (SUMER-2000): iki AYRI olay, 70 gün ara.
    ("Birleşik Arap Emirlikleri kuruldu (Abu Dabi, Sarika; Ras el-Hayme sonradan)",
     "Ras el-Hayme (Cülfâr) Birleşik Arap Emirlikleri'ne katıldı"),
    # ⭐ SUMER-2000 / HALEF DEVİR MADDELERİ — 13 Ekim 2026.
    # data/kronoloji_sinir_halef_1923_2000.js 257 madde getirdi, tavan 95 → 145 oldu. Her çift TEK TEK okundu:
    # ortak olan yalnız şablon fiil ("…bağımsız oldu", "…Yüksek Sovyeti…ilan etti") ve bazen gün; ülkeler/bölgeler/
    # antlaşma yönleri AYRI (Kırgızistan↔Özbekistan, Kenya↔Malta, Lozan Yunan sınırı↔Bulgar sınırı, Aden↔Mahra sultanlığı…).
    # Başlık değiştirilmedi (ölçütü atlatmak sayacı kör eder); aynı olayın parçaları AYRI satırda kaldığı yerde burada beyan.
    ("Habeşistan toprakları İtalyan Doğu Afrikası'na katıldı (Addis Ababa, Gondar, Harar, Aksum, Adua vd.)",
     "İtalya'nın Eritre ve Somali sömürgeleri İtalyan Doğu Afrikası'na katıldı (Masavva, Mogadişu, Asmara, Dahlak vd.)"),
    ("Litvanya, SSCB Yüksek Sovyeti kararıyla Sovyetler Birliği'ne katıldı (Vilnius, Kaunas, Šiauliai, Klaipėda)",
     "Letonya, SSCB Yüksek Sovyeti kararıyla Sovyetler Birliği'ne katıldı (Riga, Daugavpils, Cēsis, Rēzekne)"),
    ("Litvanya, SSCB Yüksek Sovyeti kararıyla Sovyetler Birliği'ne katıldı (Vilnius, Kaunas, Šiauliai, Klaipėda)",
     "Estonya, SSCB Yüksek Sovyeti kararıyla Sovyetler Birliği'ne katıldı (Tallinn, Narva, Tartu, Pärnu)"),
    ("Letonya, SSCB Yüksek Sovyeti kararıyla Sovyetler Birliği'ne katıldı (Riga, Daugavpils, Cēsis, Rēzekne)",
     "Estonya, SSCB Yüksek Sovyeti kararıyla Sovyetler Birliği'ne katıldı (Tallinn, Narva, Tartu, Pärnu)"),
    ("İngiliz kuvvetleri Mogadişu'yu aldı; Güney Somali (Mogadişu, Merka, Baydoa vd.) İngiliz askerî idaresine girdi",
     "İngiliz ilerleyişi İtalyan Somalisi'nin kuzey ve orta kesimlerini (Obbiya, Galkayo, Bosaso, Kısmayu, Dusa Mareb vd.) askerî idareye kattı"),
    ("Japonya Kore'deki teslim belgesini imzaladı; güney Kore (Seul, Pusan, Incheon) ABD Ordu Askerî Hükümeti idaresine geçti",
     "Kore'de Japon teslimiyeti: 38. paralelin kuzeyi (Pyongyang, Kaesong, Hamhung) Sovyet idaresinde"),
    ("Malaya Birligi kuruldu; Federe olmayan Malay devletleri (Johor, Muar) birlige katildi",
     "Malaya Birligi kuruldu; Federe Malay Devletleri ile Penang ve Malaka Birlige katildi (Labuan zincirde hatali)"),
    ("Ingiliz Hindistani bolundu: Hindistan Dominyonu (Delhi, Agra, Benares, Ahmedabad, Nagpur vb.) bagimsiz oldu",
     "Meysur Racaligi Hindistan Dominyonu'na katildi (Bangalor, Seringapatam, Meysur)"),
    ("Meysur Racaligi Hindistan Dominyonu'na katildi (Bangalor, Seringapatam, Meysur)",
     "Racput devletleri (Codhpur, Caypur, Bikaner, Caysalmer, Bhuc) Hindistan'a katildi; Udaipur/Mewar katilimi 18 Nisan 1948'de"),
    ("Italya Baris Antlasmasi yururlukte: Cres (Cherso) ve Zadar (Zara) Yugoslavya'ya birakildi",
     "Italya Baris Antlasmasi uyarinca On Iki Ada (Rodos, Istankoy, Kelemez, Patmos vb.) Yunanistan'a birakildi"),
    ("Gvalyar ve Indor devletleri Madhya Bharat Birligi'ne katildi (Gvalyar, Uccayn)",
     "Indor Devleti Madhya Bharat Birligi'ne katildi (Indor)"),
    ("Kolhapur Eyaleti Bombay Eyaleti'ne katılır; Kolhapûr Hindistan Birliği'nin Bombay'ına bağlanır",
     "Baroda Eyaleti Bombay Eyaleti'ne katılır; Baroda (Vadodara) Hindistan Birliği'ne geçer"),
    ("Bhopal Devleti Hindistan Birliği'ne katılır ve Başkomiser idaresindeki Bhopal Eyaleti olur; Bhopâl",
     "Travankur ve Koçin devletleri birleşir; Travankur-Koçin Birliği Hindistan'a katılır ve Trivandrum başkent olur"),
    ("Bhopal Devleti Hindistan Birliği'ne katılır ve Başkomiser idaresindeki Bhopal Eyaleti olur; Bhopâl",
     "Manipur Devleti Hindistan Birliği'ne katılır; İmphâl Başkomiser idaresine girer"),
    ("Misir (Kahire, Iskenderiye, Port Said, Sina dahil) Suriye ile birlesip Birlesik Arap Cumhuriyeti'ne donustu",
     "Suriye (Halep, Sam, Hama, Humus, Rakka) Misir ile birlesip Birlesik Arap Cumhuriyeti'nin Suriye Bolgesi oldu"),
    ("Fransiz Togosu (Notse) bagimsiz Togo Cumhuriyeti oldu",
     "Fransiz Dahomeyi (Abomey, Nikki) bagimsiz Dahomey Cumhuriyeti oldu"),
    ("Italyan Somali Vesayeti (Mogadisu, Merka, Baydoa, Kismayo) bagimsiz Somali Cumhuriyeti oldu",
     "Somaliland (Hargeysa, Berbera, Burao) Italyan Somalisi ile birlesip Somali Cumhuriyeti'ni olusturdu"),
    ("Fransiz Nijeri (Zinder, Bilma, Tahoua, Say) bagimsiz Nijer Cumhuriyeti oldu",
     "Fransiz Bati Afrikasi'na bagli Agadez bolgesi bagimsiz Nijer'in parcasi oldu"),
    ("Tanganyika, İngiliz vesayet yönetiminden bağımsız oldu; Tanga, Bagamoyo ve Kilwa kıyı kesimi bağımsız devlete geçti.",
     "Tanganyika bağımsızlığıyla Mvanza, Mosi, Arusa, Tabora, Dodoma, Mbeya ve Lindi dahil bütün anakara toprakları İngiltere'den Tanganyika'ya geçti."),
    ("Ruanda-Urundi vesayetinin bölünmesiyle Burundi Krallığı bağımsız oldu; Bujumbura ve Gitega yeni krallığa geçti.",
     "Ruanda-Urundi vesayetinin bölünmesiyle Ruanda Cumhuriyeti bağımsız oldu; Kigali ve Nyanza yeni cumhuriyete geçti."),
    ("Jamaika, Birleşik Krallık'tan bağımsız oldu; Kingston, Spanish Town ve Port Royal bağımsız devlete geçti.",
     "Trinidad ve Tobago, Birleşik Krallık'tan bağımsız oldu; Port of Spain ve St. Joseph bağımsız devlete geçti."),
    ("Uganda, Birleşik Krallık'tan bağımsız oldu; Buganda Krallığı'nın Mengo merkezi federal devlete katıldı.",
     "Uganda bağımsızlığıyla Gulu, Lira, Cinca, Hoima, Fort Portal ve Mbarara dahil İngiliz Uganda toprakları Uganda'ya geçti."),
    ("Kuzey Borneo (Sabah: Kudat, Sandakan, Jesselton) Birlesik Krallik'tan Malezya Federasyonu'na katildi",
     "Sarawak, Kuzey Borneo ve Singapur ile birlikte Malezya Federasyonu'na katıldı; Kuching, Sibu, Bintulu ve Limbang Malezya'ya geçti."),
    ("Kenya, Birleşik Krallık'tan bağımsız oldu; Nairobi, Kisumu, Nakuru, Garissa ve Marsabit bağımsız devlete geçti.",
     "Malta, Birleşik Krallık'tan bağımsız oldu; Malta adası bağımsız devlete geçti."),
    ("Malavi (eski Nyasaland), Birleşik Krallık'tan bağımsız oldu; Blantyre, Zomba, Karonga ve Nkhotakota bağımsız devlete geçti.",
     "Malta, Birleşik Krallık'tan bağımsız oldu; Malta adası bağımsız devlete geçti."),
    ("Kuzey Rodezya, Zambiya adıyla bağımsız oldu; Kazembe (Mvansabombve) bölgesi Zambiya'ya geçti.",
     "Zambiya bağımsızlığıyla Kasama, Ndola, Livingstone, Solwezi ve Lealui dahil İngiliz Kuzey Rodezya toprakları Zambiya'ya geçti."),
    ("Guney Rodezya hukumeti tek tarafli bagimsizlik ilan etti (Umtali dahil, Rodezya-UDI)",
     "Rodezya UDI: Ingiltere'nin Rodezya uzerindeki egemenligi tanimayan rejime gecti (Salisbury, Bulavayo, Gveru, Binga vb.)"),
    ("Aden kolonisi, Mukalla ve Kamaran Guney Yemen'e (Halk Cumhuriyeti) gecti, Ingiltere cekildi",
     "Kesiri Sultanligi kaldirildi, Seyun Guney Yemen'e katildi"),
    ("Aden kolonisi, Mukalla ve Kamaran Guney Yemen'e (Halk Cumhuriyeti) gecti, Ingiltere cekildi",
     "Kuayti Sultanligi kaldirildi, Hadramut Guney Yemen'e katildi"),
    ("Aden kolonisi, Mukalla ve Kamaran Guney Yemen'e (Halk Cumhuriyeti) gecti, Ingiltere cekildi",
     "Mahra Sultanligi kaldirildi, Sokotra Guney Yemen'e katildi"),
    ("Kesiri Sultanligi kaldirildi, Seyun Guney Yemen'e katildi",
     "Kuayti Sultanligi kaldirildi, Hadramut Guney Yemen'e katildi"),
    ("Kesiri Sultanligi kaldirildi, Seyun Guney Yemen'e katildi",
     "Mahra Sultanligi kaldirildi, Sokotra Guney Yemen'e katildi"),
    ("Kuayti Sultanligi kaldirildi, Hadramut Guney Yemen'e katildi",
     "Mahra Sultanligi kaldirildi, Sokotra Guney Yemen'e katildi"),
    ("Solomon Adaları Britanya'dan bağımsız oldu",
     "Tuvalu (eski Ellice Adaları) Britanya'dan bağımsız oldu"),
    ("Solomon Adaları Britanya'dan bağımsız oldu",
     "Gilbert Adaları Kiribati adıyla Britanya'dan bağımsız oldu"),
    ("Tuvalu (eski Ellice Adaları) Britanya'dan bağımsız oldu",
     "Gilbert Adaları Kiribati adıyla Britanya'dan bağımsız oldu"),
    ("Serbest Birleşme Sözleşmesi yürürlüğe girdi; Marshall Adaları egemen devlet oldu (Jaluit)",
     "Serbest Birleşme Sözleşmesi Mikronezya Federe Devletleri için yürürlüğe girdi (Pohnpei)"),
    ("Güney Yemen (Yemen Demokratik Halk Cumhuriyeti) Yemen Cumhuriyeti'ne katıldı; Aden, Mukalla, Hadramut ve Sokotra birleşik devlete geçti",
     "Yemen Arap Cumhuriyeti (Kuzey Yemen) Güney Yemen ile birleşerek Yemen Cumhuriyeti'ne dönüştü; Sana, Taiz, Hudeyde ve Zebîd birleşik devletin parçası oldu"),
    ("Hırvatistan Sabor'u bağımsızlık bildirisini kabul etti; Zagreb, Split, Dubrovnik, Zadar ve Adriyatik adaları Hırvatistan Cumhuriyeti adına Yugoslavya'dan ayrıldı",
     "Slovenya Meclisi bağımsızlık bildirisini kabul etti; Ljubljana, Maribor, Ptuj ve Murska Sobota Slovenya Cumhuriyeti adına Yugoslavya'dan ayrıldı"),
    ("Estonya Yüksek Konseyi bağımsızlığın yeniden kurulduğunu ilan etti; Tallinn, Tartu ve Pärnu Sovyetler Birliği'nden ayrıldı",
     "Letonya Yüksek Konseyi geçiş dönemini sona erdirip tam bağımsızlığı ilan etti; Riga, Daugavpils, Cēsis ve Rēzekne Sovyetler Birliği'nden ayrıldı"),
    ("Kırgızistan Yüksek Sovyeti bağımsızlık ilan etti; Narın, Issık Göl havzası ve Alay vadisi Kırgızistan Cumhuriyeti adına SSCB'den ayrıldı",
     "Özbekistan Yüksek Sovyeti bağımsızlığı ilan etti; Taşkent, Semerkant ve Yeni Ürgenç Özbekistan Cumhuriyeti adına SSCB'den ayrıldı"),
    ("Kırgızistan Yüksek Sovyeti bağımsızlık ilan etti; Narın, Issık Göl havzası ve Alay vadisi Kırgızistan Cumhuriyeti adına SSCB'den ayrıldı",
     "Tacikistan Yüksek Sovyeti bağımsızlığını ilan etti; Hucend, Horog ve Pamir bölgesi Tacikistan Cumhuriyeti adına SSCB'den ayrıldı"),
    ("Kırgızistan Yüksek Sovyeti bağımsızlık ilan etti; Narın, Issık Göl havzası ve Alay vadisi Kırgızistan Cumhuriyeti adına SSCB'den ayrıldı",
     "Ermenistan Yüksek Konseyi referandum sonucuna dayanarak bağımsızlığı ilan etti; Gümrü ve Eçmiyadzin Ermenistan Cumhuriyeti adına SSCB'den ayrıldı"),
    ("Özbekistan Yüksek Sovyeti bağımsızlığı ilan etti; Taşkent, Semerkant ve Yeni Ürgenç Özbekistan Cumhuriyeti adına SSCB'den ayrıldı",
     "Tacikistan Yüksek Sovyeti bağımsızlığını ilan etti; Hucend, Horog ve Pamir bölgesi Tacikistan Cumhuriyeti adına SSCB'den ayrıldı"),
    ("Özbekistan Yüksek Sovyeti bağımsızlığı ilan etti; Taşkent, Semerkant ve Yeni Ürgenç Özbekistan Cumhuriyeti adına SSCB'den ayrıldı",
     "Ermenistan Yüksek Konseyi referandum sonucuna dayanarak bağımsızlığı ilan etti; Gümrü ve Eçmiyadzin Ermenistan Cumhuriyeti adına SSCB'den ayrıldı"),
    ("Tacikistan Yüksek Sovyeti bağımsızlığını ilan etti; Hucend, Horog ve Pamir bölgesi Tacikistan Cumhuriyeti adına SSCB'den ayrıldı",
     "Ermenistan Yüksek Konseyi referandum sonucuna dayanarak bağımsızlığı ilan etti; Gümrü ve Eçmiyadzin Ermenistan Cumhuriyeti adına SSCB'den ayrıldı"),
    ("Çekoslovakya'nın dağılması: Moravya (Olomouc, Brno, Jeseník) Çek Cumhuriyeti'ne kaldı",
     "Çekoslovakya'nın dağılması: Bratislava, Kassa (Košice), Eperjes, Nitra, Komárno, Uyvar dahil Slovak toprakları bağımsız Slovakya'ya geçti"),
    # ⭐ "AYNI ŞEHİR / AYNI FİİL / AYNI GÜN" — 5 Ekim 2026, KASA-POLONYA-1005.
    # 15 Polonya işgal maddesi inince tavan 112 → 115 oldu; üçü de YANLIŞ POZİTİF.
    # 🔴 VE İŞÇİ BAŞLIĞI DEĞİŞTİRMEDİ: ölçütü atlatmak için "Kielce'ye girdi"yi
    #    başka türlü yazmak maddeyi mükerrer olmaktan çıkarmaz, yalnız SAYACI
    #    kör eder. Doğrusu burada beyan etmek.
    # ⚠️ Ölçüldü, işçinin saydığına GÜVENİLMEDİ: KASA "4 çift" dedi, kapı 112→115
    #    yani ÜÇ gösterdi. Dördüncüyü yazsaydık hiçbir zaman eşleşmeyen ÖLÜ bir
    #    kural olurdu — ve ölü kural, olmayan kuraldan kötüdür (kapandı sanılır).
    #
    #   Kielce 1914-08-12 (Piłsudski girer)  ↔  1914-08-19 (Polonya birlikleri
    #          yeniden girer) — ARADA Rusların 08-13'te geri alışı var; iki AYRI giriş
    #   Kielce 1914-09-30 (Alman ordusu)     ↔  Łódź 1914-12-06 (Alman ordusu)
    #          — aynı ordu, AYRI şehir, 67 gün ara
    #   Zamość 1915-07-01 (Mackensen)        ↔  Radom 1915-07-01 (Avusturya)
    #          — aynı gün, AYRI şehir, AYRI işgalci (Alman ↔ Avusturya)
    # Ortak olan yalnız fiil kalıbı ("X şehri aldı/girdi") ve bazısında gün.
    # Bu kalıp bütün işgal kronolojisinde SİSTEMATİK üretilecek — ölçüt başlık
    # benzerliğine baktığı sürece bu aile büyür; asıl çare ölçütün ŞEHİR alanını
    # okuması olurdu (açık kalem, `ONCELIK.md`ye değil buraya not düşüyorum).
    ("Piłsudski'nin strzelcy birlikleri Kielce'ye girdi",
     "Polonya birlikleri Kielce'ye yeniden girdi"),
    ("Alman ordusu Kielce'yi aldı",
     "Alman ordusu Łódź'u aldı"),
    # 🗑 SİLİNDİ 5 Eki 2026 (UMIT-W11-OLCUT-1006b) — ÖLÜ İSTİSNA, yalnız `birlik` ile ötüyordu; özel ad ölçütünde ötmüyor:
    #    Mackensen'in birlikleri Zamość'u aldı  ↔  Radom Avusturya birliklerince işgal edildi (Temmuz 1915)
    # ⭐ "AYNI YIL İŞARETİ + ÇELEBİ MEHMED" — 5 Ekim 2026, PAKET-0076-DOBRUCA-1004 (A).
    # Dobruca'nın 1416/1419 maddeleri inince tavan 113 → 115 oldu; iki çiftin ikisi de
    # YANLIŞ POZİTİF. Ortak olan yalnız yıl damgası (YYYY-01-01) ve Çelebi Mehmed:
    #   Babadağı 1416 (Kuzey Dobruca, Mircea'ya karşı — TDV babadagi)  ↔  Torlak Kemal'in
    #          idamı 1416 (Saruhan, Bedreddin isyanı) — iki ayrı cephe, iki ayrı olay
    #   Silistre/Dobruca 1419 (TDV silistre "822 (1419) ilkbaharı")  ↔  Kayseri-Kırşehir
    #          1419 (Orta Anadolu, Karamanoğulları) — Tuna ile İç Anadolu, ayrı olaylar
    ("Babadağı ve çevresinin Osmanlı'ya geçişi — Mircea ile oğlu Mihail yenildi",
     "Torlak Kemal'in idamı — Saruhan kesin olarak Osmanlı'nın"),
    ("Silistre ve Dobruca'nın geri alınışı — Mircea'nın ölümünden sonra",
     "Orta Anadolu'nun geri alınışı: Kayseri ve Kırşehir"),
    # ⭐ "AYNI YIL İŞARETİ + 'HANEDAN X KRALLIĞI KURDU' KALIBI" — 1 Ekim 2026,
    # koordinatör (YILDIRIM BAYEZIT). Gece yazılan 1574 kronoloji maddesi
    # tavanı 114 → 115 yaptı; doğan çift YANLIŞ POZİTİF.
    #
    #   Nyiginya hânedanı (RUANDA)  ↔  Kintu hânedanı (BUGANDA)
    #   ikisi de t:"1300-01-01"  ·  ikisi de "hânedan … krallığı kurdu" kalıbı
    #
    # İki AYRI hanedan, iki AYRI krallık, Büyük Göller'in iki AYRI bölgesi.
    # Ortak olan tek şey başlık kalıbı ve `1300-01-01` — ki o bir GÜN DEĞİL,
    # `D210`un "gün bilinmiyorsa YYYY-01-01" kuralının damgası. Yıl işaretini
    # paylaşan iki olay, aynı olay değildir; bu kalıp 1281 öncesi ve Sahra
    # altı kronolojisinde SİSTEMATİK olarak üretilecek, çünkü orada gün
    # hassasiyeti kaynakta yok.
    #
    # ⚠️ ÖNCE ŞUNU ÖLÇTÜM, çünkü yanlış pozitif sanıp GERÇEK mükerreri
    # gizlemek bu kümenin tek tehlikesidir: başlıklar `data/devletler.js` VE
    # `data/paket_05.js`te ikişer kez görünüyor — ama `paket_05.js`
    # `devletler.js`in PAKETLENMİŞ KOPYASIDIR, veri mükerreri değil
    # paketleme. Kayıtların kendisi tekil.
    ("Nyiginya hânedanı krallığı kurdu", "Kintu hanedanı Buganda Krallığı'nı kurdu"),
    # Aynı kalıbın ikinci vakası: iki AYRI kıtada iki AYRI terk edilme.
    #   Cahokia (Mississippi kültürü, bugünkü Illinois)  ↔
    #   Vestribygð / Batı Yerleşimi (Grönland İskandinav kolonisi)
    # İkisi de ~1350 ve ikisi de "terk edildi" — ortak kök `terk`+`edildi`
    # 6 harflik kırpmada eşleşiyor. Kaynakları, kıtaları, halkları ayrı.
    # 🗑 SİLİNDİ 5 Eki 2026 (UMIT-W11-OLCUT-1006b) — ÖLÜ İSTİSNA, yalnız `terk`/`edildi` ile ötüyordu; özel ad ölçütünde ötmüyor:
    #    Cahokia terk edildi  ↔  Batı Yerleşimi gizemli biçimde terk edildi (radyokarbon veri
    # ⭐ "1918 İŞGAL/GERİ ALIŞ KALIBI, AYRI ŞEHİR" — 30 Eylül 2026, MUKERRER-KAPI-0930.
    # `olaylar_p0917dunya.js`e Kerkük'ün iki maddesi (TDV kerkuk) inince tavan
    # 114 → 117 oldu; üç çiftin üçü de YANLIŞ POZİTİF. Ortak olan yalnız başlık
    # kalıbı ("geri alınışı" · "İngiliz işgali"), 6 harflik kök ölçütüyle J 0,40-0,50:
    #   Batum 1918-04-14 (Brest-Litovsk sonrası, Acara)  ↔  Kerkük 1918-05-27
    #          (20 günlük İngiliz işgalinden sonra) — iki şehir, iki cephe, 43 gün
    #   Kerkük 1918-05-07 (kaynak kerkuk)  ↔  Eskişehir 1919-01-23 (kaynak eskisehir)
    #   Kerkük 1918-05-07 (kaynak kerkuk)  ↔  Maraş 1919-02-22 (kaynak kahramanmaras)
    # `yer_id`, `t`, `kaynak` üç çiftte de FARKLI ⇒ aynı şeyi anlatmıyorlar.
    ("Batum'un geri alınışı", "Kerkük'ün geri alınışı"),
    ("Kerkük'ün İngiliz işgali", "Eskişehir'in İngilizlerce işgali"),
    ("Kerkük'ün İngiliz işgali", "Maraş'ın İngilizler tarafından işgali"),
    # ⭐ "AYNI İŞGALİN İKİ TESLİM GÜNÜ" — 20 Eylül 2026, SEFER-OK-0070
    # (NAPOLYON-MISIR-0070, koordinatör hükmü M-4735). `olaylar_misir1801.js`
    # inince bir çift doğdu: aynı yıl + ortak başlık kalıbı
    # ("…'nin Fransızlardan teslim alınması — …'nun kapitülasyonu").
    # AYRI OLAYLAR ve ölçüsü var: iki ayrı şehir (Kahire · İskenderiye), iki
    # ay arayla (27 Haziran · 31 Ağustos 1801), iki ayrı kumandanın imzası
    # (Belliard · Menou) ve VERİDE İKİ AYRI `isg:` KIRILMASI — zaten o iki
    # kırılmanın maddesiz kalması (Değişmez 2i 3/3) yüzünden yazıldılar.
    # 📌 Kalıbın kendisi kusur değil: iki teslim aynı cümleyle anlatılır,
    #    çünkü aynı cinsten olaylardır. Mükerrer avcısının sorduğu soru
    #    ("aynı şeyi mi anlatıyor") burada HAYIR.
    ("Kahire'nin Fransızlardan teslim alınması — Belliard'ın kapitülasyonu",
     "İskenderiye'nin Fransızlardan teslim alınması — Menou'nun kapitülasyonu"),
    # ⭐ "İŞGAL ile KURTULUŞ · AYNI İSYANIN İKİ ŞEHRİ" — 17 Eylül 2026, KOSU13-YAMA.
    # `olaylar_p0917dunya.js` inince iki çift doğdu (başlık kalıbı + aynı yıl):
    #   Bitlis 1916-03-01 Rus İŞGALİ  ↔  1916-08-08 işgalden KURTULUŞ (TDV bitlis:
    #          "Rus işgali (1 Mart 1916 - 8 Ağustos 1916)") — bir dönemin İKİ UCU
    #   Yenbu 1916-07-27 ↔ Tâif 1916-09-17 — Arap isyanında AYRI şehirler (TDV taif)
    ("Bitlis'in Rus işgali", "Bitlis'in Rus işgalinden kurtarılması"),
    ("Yenbu'nun Şerif Hüseyin kuvvetlerine kaybı", "Tâif'in Şerif Hüseyin kuvvetlerine geçmesi"),
    # ⭐ "AYNI YIL YUVARLAMASI, AYRI KARAKOL" SINIFI — 3 Eylül 2026.
    # `DUNYA-KAMERIKA-0903`un 11 maddesi inince ALTI şüpheli çift doğdu.
    # Altısı da yanlış pozitif ve sebebi tek: gün bilinmediği için `§4`e
    # göre `YYYY-01-01` yazılıyor, ve aynı yılda kurulan kürk karakolları
    # AYNI GÜNE düşüyor. Üstüne başlık kalıbı da ortak: "Fort … kuruldu".
    #   1803  Fort William (Thunder Bay) · Fort Dearborn (Chicago) ·
    #         Fort George (Chisasibi, James Körfezi)
    #   1829  Fort Halkett (Liard) · Fort Pitt (Saskatchewan) ·
    #         Springfield (Ozark)
    # Altısı da AYRI YER, ayrı şirket, binlerce km arayla.
    # 📌 Ve bu, `§4`ün "gün bilinmiyorsa YYYY-01-01 yaz" kuralının
    #    ÖNGÖRÜLEBİLİR yan etkisi: kural doğru, ama mükerrer avcısına
    #    her yıl için sahte bir küme üretiyor. Kusur maddede DEĞİL.
    # 🗑 SİLİNDİ 26 Kasım 2026 (post-it #193): Fort George maddesinin başlığı değişti (iki girdi öldü).
    ("Fort Dearborn kuruldu — Chicago geçidinde ABD karakolu",
     "Fort William kuruldu — Kuzeybatı Şirketi'nin iç merkezi"),
    ("Fort Halkett kuruldu — Liard boyunca kürk hattı",
     "Fort Pitt kuruldu — Kuzey Saskatchewan'da bizon eti ve kürk merkezi"),
    # 🗑 SİLİNDİ 5 Eki 2026 (UMIT-W11-OLCUT-1006b) — ÖLÜ İSTİSNA, yalnız `kuruld` ile ötüyordu; özel ad ölçütünde ötmüyor:
    #    Fort Halkett kuruldu — Liard boyunca kürk hattı  ↔  Springfield kuruldu — Ozark yaylasında ilk kalıcı yerleşim
    # 🗑 SİLİNDİ 5 Eki 2026 (UMIT-W11-OLCUT-1006b) — ÖLÜ İSTİSNA, yalnız `kuruld` ile ötüyordu; özel ad ölçütünde ötmüyor:
    #    Fort Pitt kuruldu — Kuzey Saskatchewan'da bizon eti ve kürk   ↔  Springfield kuruldu — Ozark yaylasında ilk kalıcı yerleşim
    # ⭐ "ASKERÎ OLAY ile KÜLTÜR OLAYI" SINIFI — 30 Ağustos 2026.
    # 1534-12-04'te iki madde var ve ikisi AYRI CİNSTEN:
    #   "Bağdat'ın fethi — Irakeyn Seferi"                    ← ASKERÎ
    #   "Fuzûlî'nin … Kanuni'ye kaside sunması"               ← KÜLTÜR
    # Ölçüt `[kişi!]` dalıyla yakalıyor: aynı gün + ortak kişi (Kanûnî) +
    # ortak kelime ("Bağdat" · "fethi"). Ama biri bir şehrin alınması,
    # öteki bir şairin kaside takdimi — kümenin kendi sorusu ("aynı şeyi
    # mi anlatıyor, yoksa aynı şeye iki AYRI CİNSTEN mi bakıyor") bunu
    # ikinciye koyuyor.
    #
    # 🔴 VE ÇİFTİ DOĞURAN ŞEY BİR DÜZELTMEYDİ, BİR KUSUR DEĞİL.
    # ARAŞTIRMA 2S (0019/H-0067) bir ANAKRONİZM buldu: kaside maddesi
    # 1534-06-01'deydi, yani başlığındaki fetihten ALTI AY ÖNCE — madde
    # kendi başlığıyla çelişiyordu. TDV `fuzuli` (44.043 karakter okundu):
    #   "Kanûnî Bağdat'ı fethedince … padişaha beş kaside takdim etmiş."
    # TDV kaside için ayrı gün vermiyor ⇒ gün UYDURULMADI, kaynağın
    # çerçevelediği güne taşındı. Taşınınca bu çift doğdu.
    #
    # ⚠️ VE OTURUM İKİ ŞIKKI AÇIKÇA TARTIP SEÇTİ:
    #   (a) anakronizmi bırak, denetim yeşil kalsın
    #   (b) anakronizmi düzelt, reçetesi YAZILI bir alarmı aç
    # (b) seçildi. Doğru seçim: *kusuru düzeltmek, alarmı susturmaktan
    # önceliklidir* — hele alarmın çaresi belirsiz değilken.
    # 📌 Ve bu, kümenin baştaki uyarısının TERS YÜZÜ: oradaki tehlike
    # "denetimi düzeltmek değil KAPATMAK"tı; burada muafiyet bir kusuru
    # örtmüyor, düzeltilmiş bir kusurun YAN ÜRÜNÜNÜ tanıyor.
    # 🗑 SİLİNDİ 17.12 — ÖLÜ İSTİSNA: fetih maddesi 1534-11-28'e taşındı, kaside 1534-12-04'te;
    #    Irakeyn Seferi fethi ↔ Fuzûlî kasidesi artık aynı güne düşmüyor, çift ötmüyor.
    # ⭐ "OLAY ile PORTRE" SINIFI — 28 Ağustos 2026, ve TEK ÇİFT.
    # 1617-11-22'de iki madde var ve ikisi AYRI CİNSTEN:
    #   "I. Ahmed'in ölümü ve I. Mustafa'nın cülûsu — ekberiyet…"  ← OLAY
    #   "Yeni padişah I. Mustafa: solgun çehreli, dalgın bakışlı…" ← PORTRE
    # Ölçüt ikisini de "aynı gün + aynı kişi" diye mükerrer sayıyor; oysa
    # ikincisi Emre'nin AÇIKÇA istediği "ek okuma / magazin" türü, yani
    # kaldırılması bir kusuru değil BİR ÖZELLİĞİ siler.
    # ⚠️ VE BU MUAFİYET GEÇİCİ SAYILIR: Emre'ye soruldu (BEKLEYENLER.md).
    #   "İkisi birleşsin" derse muafiyet KALKAR ve maddeler birleştirilir.
    # 🔴 Aynı gece SEKİZ çift daha vardı ve SEKİZİ DE buraya YAZILMADI:
    #   altısı gerçek mükerrerdi (Kemankeş idamı ×2 · Genç Osman ×2 ·
    #   Pîrî Reis haritası ×2 · Habeş Eyaleti ×2 · Sahra seferi ×2 ·
    #   Nevşehirli sadaret ×2) ve SİLİNDİLER, ikisi `yer:` genişletmesine
    #   çevrildi. Bir işçi oturum (DENETİM AÇIK) koordinatörün
    #   "yedisi yanlış pozitif" hükmünü ÇÜRÜTTÜ ve gerekçesi şuydu:
    #   *"Onları buraya yazarsak denetim TEMİZ olur ama mükerrerler DURUR —
    #    bu, denetimi düzeltmek değil KAPATMAK olur."* Haklıydı.
    # ⇒ Buraya bir çift yazmadan önce sorulacak soru: **ikisi aynı şeyi mi
    #   anlatıyor, yoksa aynı şeye iki AYRI CİNSTEN mi bakıyor?**
    ("I. Ahmed'in ölümü ve I. Mustafa'nın cülûsu — ekberiyet usulü",
     "Yeni padişah I. Mustafa: solgun çehreli, dalgın bakışlı bir 'kafes' mahpusu tahtta"),
    # ⭐ "AYNI USTA, AYNI YIL, AYRI ESER" SINIFI — 9 Ağustos 2026.
    # Dört güçlü çiftin dördü de yanlış pozitifti ve tek bir desendi:
    # Mimar Sinan'ın aynı yıl tamamlanan eserleri, başlıklarında ortak
    # kelime taşıyor ("tamamlanması" · "Köprüsü" · mimarın adı) ve ölçüt
    # onları mükerrer sanıyor. Oysa fark tam da ÖZEL ADDA — ve özel ad,
    # benzerlik ölçütünün en zayıf gördüğü yerdir (tek kelime).
    # 🟡 `sura-yi-devlet` vakasıyla AYNI YAPISAL SINIR, ters yüzü: orada
    #    fark FİİLDEYDİ (kuruldu ↔ açılışı), burada NESNEDE (Mostar ↔
    #    Edirnekapı). İkisinde de ayırt edici bilgi TEK kelimede ve ölçüt
    #    onu çoğunluğa ezdiriyor. Ayar değil, sınır.
    ("Mostar Köprüsü'nün tamamlanması",
     "Edirnekapı (Mihrimah Sultan) Camii'nin tamamlanması"),
    ("Mostar Köprüsü'nün tamamlanması",
     "Büyükçekmece Köprüsü'nün tamamlanması"),
    ("Drina (Sokullu Mehmed Paşa) Köprüsü'nün tamamlanması",
     "Azapkapı (Sokullu Mehmed Paşa) Camii'nin yaptırılması"),
    # Patrona Halil İsyanı ↔ Sâdâbâd'ın tahribi: aynı gün, ama biri OLAY
    # öteki onun SONUCU ve ayrıca kayda değer (Lâle Devri'nin simgesel
    # sonu). "Olay ↔ sonucu" da yukarıdaki sınırın bir üyesi.
    ("Patrona Halil İsyanı",
     "Sâdâbâd'ın Patrona Halil isyanında tahrip edilmesi"),
    # ⭐ "AYNI SEFER, AYRI YERLER" SINIFI — 3 Eylül 2026.
    # 1515-09-19'da iki madde var ve ikisi AYRI YERİ anlatıyor:
    #   "Âmid'in (Diyarbekir) fethi ve Diyarbekir beylerbeyiliği"
    #   "Nusaybin, Derik ve Silopi'nin Osmanlı'ya katılması"
    # Ölçüt `[kişi!]` dalıyla eşleşiyor çünkü kişiler ORTAK (Bıyıklı
    # Mehmed Paşa · İdrîs-i Bitlisî · Yavuz) ve gün AYNI. Ama biri
    # Âmid'in teslimi, öteki Yukarı Cezîre'nin güney kolunun katılması —
    # yaklaşık 200 km ötede, ve ikincisi birincinin ARDINDAN geliyor
    # (`d:` metni bunu açıkça söylüyor: "Âmid'in teslim alınıp … ardından").
    # 📌 "Olay ↔ sonucu" sınıfının COĞRAFÎ kardeşi: aynı seferin iki
    # ayrı yerde, aynı gün kaydedilmiş iki kalemi. Bir sefer birden çok
    # yeri aynı gün alabilir; ölçüt bunu ayırt edemez, KİŞİ ortaklığı
    # onu mükerrer sanıyor.
    ("Âmid'in (Diyarbekir) fethi ve Diyarbekir beylerbeyiliğinin kuruluşu",
     "Nusaybin, Derik ve Silopi'nin Osmanlı'ya katılması — Diyarbekir'in güney kolu"),
    # ⭐ "OLAY ↔ O OLAY HAKKINDAKİ KAYNAK UYARISI" — 28 Ağustos 2026.
    # Yukarıdaki "olay ↔ sonucu" sınıfının kardeşi ve bir kademe ötesi:
    # burada ikinci madde olayın kendisini değil, KAYNAĞIN O OLAY HAKKINDA
    # SÖYLEDİĞİNİ anlatıyor. TDV `prut-antlasmasi` maddesi Baltacı–Katerina
    # rivayetinin asılsızlığını ayrıca uyarıyor; atlas o uyarıyı ayrı bir
    # madde olarak taşıyor. Aynı gün, aynı kaynak slug'ı, ortak kişi —
    # ölçüt üçünü de görüyor ve mükerrer sanıyor. J = 0,000: başlıklarda
    # TEK ortak kelime bile yok, yani ölçütü tetikleyen şey benzerlik değil
    # yalnız "aynı gün + ortak kişi + aynı kaynak" kademesi.
    ("Prut Antlaşması — Azak ve Taygan'ın geri alınması",
     "Baltacı Mehmed Paşa ve Çariçe Katerina rivayeti"),
    # 14 Eylül 2026 (PAKET-TEMIZ): başlıktaki geliştirici soneki "— TDV'nin kendi
    # uyarısı" okur metninden çıkarıldı; anahtar yeni başlığa çekildi (Emre 0050/H-0004).
    # 14 Eylül 2026 (P09-ISGAL1919, olaylar_p0057): aynı yıl, farklı şehir ve farklı gün
    # işgal/taarruz maddeleri — ayrı olaylar, başlık benzerliği kalıptan.
    ("Eskişehir'in İngilizlerce işgali", "Maraş'ın İngilizler tarafından işgali"),
    ("Antalya'nın İtalyan işgali", "Muğla'nın İtalyan işgali"),
    ("Bursa'nın Yunan işgali", "Uşak'ın Yunan işgali"),
    ("Bursa'nın Yunan işgali", "İnegöl ve Yenişehir'in Yunan işgali"),
    ("Uşak'ın Yunan işgali", "İnegöl ve Yenişehir'in Yunan işgali"),
    ("Büyük Taarruz başladı", "Büyük Taarruz ve İzmir'in kurtuluşu"),
    # ⭐ "AYNI GÜN, AYNI FİİL, AYRI CEPHE" — 28 Ağustos 2026.
    # 1737-39 savaşında Semendire (Tuna) ile Özi (Karadeniz) aynı güne
    # yazıldı. Ortak olan yalnız "geri alınış"; ayırt edici bilgi ÖZEL ADDA
    # ve kişiler bile ayrı (I. Mahmud ↔ Yeğen Mehmed Paşa, Mengli Giray II).
    # 📌 "Mostar ↔ Edirnekapı" sınırının cephe tarafı: orada ortak olan
    # USTAYDI, burada FİİL.
    # 🗑 SİLİNDİ 5 Eki 2026 (UMIT-W11-OLCUT-1006b) — ÖLÜ İSTİSNA, genel kelimeyle ötüyordu; özel ad ölçütünde ötmüyor:
    #    Semendire'nin Avusturya'dan geri alınışı — 1737-39 Savaşı  ↔  Özi'nin geri alınışı ve Kırım'ın Rus istilâsından kurtarılma
    # Tâif ve Mekke AYRI düştü, 88 gün arayla — TDV `mekke`: 30 Nisan 1803
    # Suûd birinci kez işgal. Başlık KALIBI ("Vehhâbîlerin … ele geçirmesi")
    # tetikledi, olayların benzerliği değil.
    ("Vehhâbîlerin Tâif'i ele geçirmesi",
     "Vehhâbîlerin Mekke'yi ilk kez ele geçirmesi"),
    # ⭐ "AYNI KURUM, FARKLI AŞAMA" SINIFI — ARABİSTAN'ın TDV turu kesti.
    # Önek ölçütü bunu 0,500 benzerlikle mükerrer sandı ve ben "üç gerçek
    # mükerrer" diye raporladım; üçünden biri GERÇEK DEĞİLMİŞ. TDV
    # `sura-yi-devlet`: 5 Mart 1868 irade ile kuruldu, 10 Mayıs 1868 Bâbıâli'de
    # resmî açılış — İKİSİ DE DOĞRU, gerçekten ayrı olay.
    # 🟡 Bu bir AYAR sorunu değil, YAPISAL SINIR: aynı kurumun iki aşaması
    # kelime benzerliğiyle ayrılamaz, çünkü fark tam da FİİLDE (kuruldu ↔
    # açılışı) ve fiil ikisinde de tek kelime. Jaccard 0,500 çıkması DOĞRU.
    # Aynı sınıfa düşecek başka çiftler: tayin↔azil · kuşatma↔fetih ·
    # sefer↔antlaşma. Otomatik ayırmak yerine elle elenmesi daha ucuz.
    # ⚠️ Aynı `kaynak:` slug'ını paylaşmaları AYIRT EDİCİ DEĞİL — tek TDV
    # maddesi iki olayı anlatabilir ve doğru davranış zaten budur. Bu, "kaynak
    # slug'ı güçlü sinyal" hipotezimin ölçülmüş bir karşı örneğidir.
    ("Şûrâ-yı Devlet kuruldu", "Şûrâ-yı Devlet'in açılışı: Osmanlı Danıştayı'nın kuruluşu"),
    # 🗑 SİLİNDİ 5 Eki 2026 (UMIT-W11-OLCUT-1006b) — ÖLÜ İSTİSNA, eski ölçütte de ölüydü — Halep başlığı evrende yok:
    #    Halep'in Osmanlı hâkimiyetine girişi  ↔  Şam'ın (Dımaşk) Osmanlı hâkimiyetine girişi
    ("Rodos'un İtalyan işgali", "Onikiada'nın İtalyan işgali"),
    # 🗑 SİLİNDİ 5 Eki 2026 (UMIT-W11-OLCUT-1006b) — ÖLÜ İSTİSNA, eski ölçütte de ölüydü — iki başlık da evrende yok:
    #    Erzurum Kongresi'nin toplanması  ↔  Sivas Kongresi'nin toplanması
    ("Koron'un Venedik'e kaybı", "Modon'un Venedik'e kaybı"),
    ("Ayamavra'nın (Lefkada) Venedik'e kaybı", "Koron'un Venedik'e kaybı"),
    ("Hotin Kalesi'nin Ruslara kaybı", "Bender'in Ruslara kaybı"),
    ("Alemdar Mustafa Paşa'nın ölümü", "Alemdar Mustafa Paşa ordusuyla İstanbul'a girdi"),
    # 🗑 SİLİNDİ 5 Eki 2026 (UMIT-W11-OLCUT-1006b) — ÖLÜ İSTİSNA, eski ölçütte de ölüydü:
    #    Şah Abbas'ın karşı taarruzu — Tebriz'in kaybı  ↔  Revan'ın Şah Abbas'a kaybı
    # 🗑 SİLİNDİ 26 Kasım 2026 (post-it #194) — iki başlık da değişti: «Köprühisar'ın alınışı» /
    #    «Osmanlı uç merkezinin Yenişehir'e taşınması» artık benzer değil.
    ("Tomanbay'ın Kahire'de Memlük sultanı ilân edilmesi",
     "Son Memlük sultanı Tomanbay'ın Terrûce'de yakalanması"),
    ("Oruç Ovası zaferi ve Canbolatoğlu isyanının bastırılması",
     "Alaçayır zaferi ve Kalenderoğlu isyanının bastırılması"),
    # 🗑 SİLİNDİ 5 Eki 2026 (UMIT-W11-OLCUT-1006b) — ÖLÜ İSTİSNA, eski ölçütte de ölüydü:
    #    Barbaros'un Kuzey Ege seferi: İskiros ve Kuzey Sporadlar'ın   ↔  Barbaros'un Ege seferi: Venedik'in doğrudan yönettiği adalar
    # 🗑 SİLİNDİ 5 Eki 2026 (UMIT-W11-OLCUT-1006b) — ÖLÜ İSTİSNA, eski ölçütte de ölüydü:
    #    Kadızadeliler hareketinin Köprülü Mehmed Paşa tarafından bas  ↔  Köprülü Mehmed Paşa'nın şartlı kabulle sadrazamlığa atanması
    ("Sofya'nın fethi", "Niş'in fethi"),
    ("Kudüs'ün kaybı", "Şam'ın kaybı"),

    # ⭐ "AYNI OLGU, AYNI SÖZLER" SINIFI — 7 Eylül 2026, `SINAV-KOSU8-0907`.
    # `olaylar_cukurova_0907.js`in altı maddesi inince ÜÇ şüpheli çift doğdu
    # ve üçü de yanlış pozitif: Ankara Antlaşması sonrası Fransız
    # tahliyesinin kademeleri — DÖRT AYRI ŞEHİR · dört ayrı gün · dört ayrı
    # TDV maddesi (gaziantep · tarsus · mersin · adana).
    #   1921-12-25 Antep · 1921-12-27 Tarsus · 1922-01-03 Mersin ·
    #   1922-01-05 Adana   (+ 1921-12-23 Kilis)
    #
    # 🔴 VE ÖLÇÜTÜ ELE VEREN ŞEY, EŞLEŞMEYENLER OLDU:
    #     Antep  "…Fransızların şehri boşaltması"   ┐ EŞLEŞTİ
    #     Tarsus "…Fransızların şehri boşaltması"   ├ (üç çift = bu üçlünün
    #     Adana  "…Fransızların şehri terketmesi"   ┘  kombinasyonu)
    #     Kilis  "…Fransızların tahliyesi"           → eşleşmedi
    #     Mersin "…millî kuvvetlerin şehre girişi"   → eşleşmedi
    #   Altısı da aynı olay sınıfı, aynı iki hafta, hepsi ±400 gün
    #   penceresinin İÇİNDE. Yani ayıran şey PENCERE DEĞİL, İFADE.
    # ⇒ Üç madde, İŞİ DOĞRU YAPTIKLARI İÇİN eşleşti: aynı olguyu aynı
    #   sözlerle anlattılar. Bu denetim olayı değil BAŞLIK BENZERLİĞİNİ
    #   ölçer, ve tutarlı yazım onun için bir GÜRÜLTÜ KAYNAĞIDIR.
    #
    # ⚠️ VE BURADA YANLIŞ AİLEDEN BİR ÖLÇÜT İSTENDİ (koordinatörün hatası):
    #   sevk "3 km şüphe eşiği · zaman çizgileri · `ikiz:` beyanı" diyordu ve
    #   `Anadolu Hisarı ↔ Rumeli Hisarı` emsalini veriyordu. O kural
    #   YERLEŞİM mükerrerinindir (ölçüt: mesafe + zaman çizgisi); bu denetim
    #   MADDE mükerreridir (ölçüt: ±400 gün + başlık benzerliği). Ölçen
    #   oturum o ölçütleri aramadı ve `ölçmedim` yerine SEBEBİNİ yazdı.
    #   ⇒ İki mükerrer ailesi karıştırılırsa, doğru alet yanlış evrende
    #     koşturulur. Emsalin RUHU yine de geçerli ve uygulandı:
    #     *benzerlik mükerrerlik değildir; şart, AYNI ŞEYİ anlatmalarıdır.*
    ("Antep'in kurtuluşu — Fransızların şehri boşaltması",
     "Tarsus'un kurtuluşu — Fransızların şehri boşaltması"),
    ("Antep'in kurtuluşu — Fransızların şehri boşaltması",
     "Adana'nın kurtuluşu — Fransızların şehri terketmesi"),
    ("Tarsus'un kurtuluşu — Fransızların şehri boşaltması",
     "Adana'nın kurtuluşu — Fransızların şehri terketmesi"),
    # ⭐ "AYNI YIL, AYNI KALIP BAŞLIK, AYRI DEVLET" SINIFI — 13 Eylül 2026
    #   (1.MURAT, koşu 10 sürerken — zincirin SON engeli bu ikisiydi).
    #   İki ayrı cumhuriyet ve bir anayasa, başlık kalıbı ortak ("… Halk
    #   (Sovyet) Cumhuriyeti …"), günleri ayrı:
    #     1920-04-26  Hârizm HC ilânı (Hive)  ·  1920-10-08  Buhara HSC ilânı
    #     1921-09-01  Buhara HSC'nin yeni anayasası (ilândan 11 ay sonra)
    #   Üçü de olaylar_ek8.js'te, üçü de ayrı olay. KITA 14 ve KITA 15 bu
    #   iki çifti günlerdir "baştan vardı, benimle ilgisiz" diye not
    #   ediyordu — kimseye ait değildi, o yüzden kimse kapatmadı.
    # 19 Kasım 2026 (LAB 19, mükerrer birleştirme #597): "Hârizm Halk Cumhuriyeti ilan
    # edildi" olaylar_ek8.js kaydı, kronoloji_sinir_zincir_1281sonra_1024.js'teki
    # Hârizm kaydına birleştirildi (silindi); eşi bu istisna artık ölü, çifti silindi.
    ("Buhara Halk Sovyet Cumhuriyeti ilan edildi",
     "Buhara Halk Sovyet Cumhuriyeti yeni anayasası kabul edildi"),
    # 17 Eylül 2026 · UYGULA-2 (M-4308) — 1736-39 savaşı, BAŞLIK KALIBI sınıfı:
    # ayrı kale, ayrı gün, ayrı yıl. Azak 1736-07-13 ≠ Özi 1737-07-13 (tam bir
    # yıl arayla aynı ay-gün); Niş 1737-10-16 ≠ Semendire 1738-08-01 ≠ Adakale
    # 1738-08-17. Kaynak: TDV azak · ozu · nis · semendire · adakale.
    ("Azak'ın Ruslara düşüşü",
     "Özi (Ochakov) Kalesi'nin Ruslara düşüşü"),
    ("Niş'in Avusturya'dan geri alınışı",
     "Adakale'nin Avusturya'dan alınışı"),
    # ⭐ "AYNI GÜN / AYNI FİİL KALIBI / AYRI TOPRAK" — 6 Ekim 2026, W54b MEMEL.
    # Memel maddesi inince tavan 95 → 96 oldu; çift YANLIŞ POZİTİF.
    # Ortak olan YALNIZ gün (1920-01-10, Versay'ın yürürlüğe girişi) ve kalıp
    # ("X Müttefik emanetine geçti: Almanya Y'den vazgeçti"). AYRI olanlar:
    #   Danzig → Versay md. 100-102, ŞEHİR ve çevresi; emanet 1920-11-15'te
    #            Serbest Şehir kurulmasıyla biter
    #   Memel  → Versay md. 99, Neman ırmağının kuzeyindeki BÖLGE; emanet
    #            1923-02-16'da Büyükelçiler Konf. Litvanya'ya atayınca biter
    # İki ayrı toprak, iki ayrı antlaşma maddesi, iki ayrı bitiş günü. Ortaklık
    # yalnız AYNI ANTLAŞMANIN AYNI GÜN yürürlüğe girmesinden doğuyor ve bu
    # kalıp Versay kronolojisinde SİSTEMATİKTİR: Saar (md. 49) da aynı gün ve
    # aynı kalıptadır — Saarbrücken noktası tam inşayı beklediği için maddesi
    # henüz yazılmadı, indiğinde ÜÇÜNCÜ çift doğacak ve buraya yazılacak.
    # 🔴 BAŞLIK DEĞİŞTİRİLMEDİ: listenin başındaki kural gereği, ölçütü
    #    atlatmak için başlığı yeniden yazmak maddeyi mükerrer olmaktan
    #    çıkarmaz, yalnız SAYACI kör eder. Beyan burada yapılır.
    # Danzig↔Memel çifti SİLİNDİ (KASA 23 Aralık 2026, F8): Danzig maddesi 1919-06-28'e
    # taşındı ve başlığı değişti; girdi artık hiçbir çifti bastırmıyordu (ölü istisna).
    # ⭐ "AYNI GÜN / AYNI ORDU / AYRI ŞEHİR" — 6 Ekim 2026, P84-BRASSO-TEMESVAR.
    # Temeşvar maddesi inince tavan 95 → 96 oldu; çift YANLIŞ POZİTİF ve sınıfı
    # listenin BAŞINDAKİ Kielce↔Łódź emsalinin BİREBİR AYNISI: aynı gün, aynı ordu,
    # AYRI ŞEHİR. Ortak olan yalnız fiil kalıbı ("Sırp ordusu X'i işgal etti").
    #   Pécs (Peçuy)      → Baranya'nın Sırp işgali   · yer_id Peçuy
    #   Timișoara (Temeşvar) → Banat'ın Sırp askerî idaresi · yer_id Temeşvar
    # İki ayrı şehir, iki ayrı bölge, iki ayrı idarî sonuç — aynı gün başlamaları
    # 1918 Kasım'ındaki TEK BİR ilerleyişin iki ayağı olmasından geliyor.
    # 🔴 VE BU ÇİFTİ UMIT ÖNCEDEN HABER VERDİ: "mükerrer 95→96 yanlış pozitif riski
    #    (Peçuy aynı gün) — tavan yükseltilmesin." Haberi aldım ama diff'i uygularken
    #    İŞLEMEDİM ve kapı öttü. Öngörülmüş bir ihlali önlememek, öngörülmemişinden
    #    daha ucuz değildir: ikisi de aynı turu yakıyor.
    # 📌 Ve çifti BULAN şey, bugün UMIT'e yazdırdığım kuraldı: tavan aşılınca TAM
    #    liste basılır. Eski hâlde yalnız ilk 20 çift basılıyordu ve bu çift 362.
    #    satırda, yani GÖRÜNMEZDİ. Kuralın indiği gün ilk işini yaptı.
     ("Sırp ordusu Pécs'i (Peçuy) işgal etti — Baranya'nın Sırp işgali başladı",
      "Sırp ordusu Timișoara'yı (Temeşvar) işgal etti — Banat'ın Sırp askerî idaresi başladı"),
    # ==== MUKERRER-MADDE-1223 BAŞI (HAVVA 23.12.2026, MACAIR emri; denetim/MUKERRER-MADDE-1223/) ====
    # 126 çift: denetle'nin 175 şüpheli çiftinin iki başlığı TEK TEK okundu (sonuc.tsv). Sınıflar:
    # GORUNUM = aynı olay, olaylar* × kronoloji_sinir* (LAB19/EMRELİC 21.11 emsali, birleştirilmez) ·
    # PARCA = aynı antlaşma, AYRI bölge/kesim (Değişmez 2 her yere madde ister) · AYRI = ölçütün yanlış eşleşmesi.
    # Başlık DEĞİŞTİRİLMEDİ. MUKERRER sınıfı (48) burada YOK: alanları farklı, birleştirilmedi (ELLE borcu).
    ('Şuppiluliuma I Hitit tahtına çıktı; Yeni Krallık dönemi başladı',
     'Ugarit (Ras Şamra): Ugarit Krallığı dönemi başlar'),  # no 1 AYRI: Hitit tahtı / Ugarit dönemi
    ('Sirakuza Korintli Archias tarafından kuruldu',
     'Korkyra (Kerkyra), Korintliler tarafından kuruldu'),  # no 4 AYRI: Sirakuza / Korkyra
    ('Pasargad: Ahameniş (Pers) İmparatorluğu dönemi başlar',
     "Kyros Lidya'yı yendi; Anadolu Pers İmparatorluğu'na katıldı"),  # no 6 AYRI: Pasargad dönemi / Lidya fethi
    ('Persepolis: Ahameniş (Pers) İmparatorluğu dönemi başlar',
     "Ahameniş Darius Gandhara'yı fethetti: Taksila bölgesi Gandhara krallığından Pers İmparatorluğu'na geçti"),  # no 8 AYRI: Persepolis / Gandhara
    ("Hannibal Mago Selinus ve Himera'yı yıktı: Kartaca batı Sicilya'ya yerleşti",
     "Kartacalılar Himera'yı neredeyse tamamen yıktı (MÖ 409)"),  # no 9 GORUNUM: Himera yıkımı
    ("Hannibal Mago Selinus ve Himera'yı yıktı: Kartaca batı Sicilya'ya yerleşti",
     "Kartacalılar Selinous'u yıktı (MÖ 409)"),  # no 10 GORUNUM: Selinus yıkımı
    ("Zhou Kralı Weilie Han hanedanını lord olarak tanıdı: Jin'in üç bölünmüş devletinden biri",
     "Zhou Kralı Weilie Wei hanedanını lord olarak tanıdı: Jin'in üç bölünmüş devletinden biri"),  # no 11 AYRI: Zhou: Han / Wei ayrı tanıma
    ("Zhou Kralı Weilie Han hanedanını lord olarak tanıdı: Jin'in üç bölünmüş devletinden biri",
     "Zhou Kralı Weilie Zhao hanedanını lord olarak tanıdı: Jin'in üç bölünmüş devletinden biri"),  # no 12 AYRI: Zhou: Han / Zhao
    ("Zhou Kralı Weilie Wei hanedanını lord olarak tanıdı: Jin'in üç bölünmüş devletinden biri",
     "Zhou Kralı Weilie Zhao hanedanını lord olarak tanıdı: Jin'in üç bölünmüş devletinden biri"),  # no 13 AYRI: Zhou: Wei / Zhao
    ('Capua: Roma Cumhuriyeti dönemi başlar',
     "Latium: Latium düzenlendi (Latin Savaşı sonu): bölge Roma Cumhuriyeti'ne bağlandı"),  # no 14 AYRI: Capua / Latium
    ('Babil, Uruk: Ahameniş (Pers) İmparatorluğu → Büyük İskender İmparatorluğu',
     'Ekbatana, Hemedan: Ahameniş (Pers) İmparatorluğu → Büyük İskender İmparatorluğu'),  # no 16 AYRI: Babil / Ekbatana
    ("Ahameniş İmparatorluğu / Kyros II'nin Persis krallığı: Ahameniş Devleti sona erer (III. Dareios, 330)",
     'Ekbatana, Hemedan: Ahameniş (Pers) İmparatorluğu → Büyük İskender İmparatorluğu'),  # no 17 AYRI: Ahameniş sonu / Ekbatana devri
    ('Babil, Uruk: Büyük İskender İmparatorluğu (Argead nominal) → Selevkos İmparatorluğu',
     'Pasargad, Susa: Büyük İskender İmparatorluğu (Argead nominal) → sahipsiz aralık; IV. Aleksandros öldürüldü'),  # no 18 AYRI: Babil→Selevkos / Pasargad→sahipsiz
    ('Demetrios Poliorketes Makedonya kralı ilan edildi',
     'Demetrios Poliorketes kendini Makedonya kralı ilân ettirdi (MÖ 293)'),  # no 20 GORUNUM: Demetrios kral ilanı
    ("Samnium Roma'ya katıldı: Üçüncü Samnit Savaşı sona erdi",
     'Samnium ve Sallentina: Samnit Savaşları sona erdi: Samnium Roma çevresine girdi'),  # no 21 GORUNUM: Samnium Roma'ya katıldı
    ("Roma Sardinya ve Korsika'yı Kartaca'dan aldı",
     "Sardinia: Sardinia Roma'ya geçti (Kartaca tanıdı)"),  # no 23 GORUNUM: Sardinya Roma'ya
    ('Sirakuza, Syrakusai: Sirakuza (Syrakousai) → Roma Cumhuriyeti',
     "Sicilia: Sirakuza düştü: doğu Sicilya Roma Cumhuriyeti'ne geçti"),  # no 24 GORUNUM: Sirakuza düştü
    ("Zhang Han Yong Kralı oldu, başkent Feiqiu: Feiqiu (Xingping) Yong Krallığı'na geçti",
     "Han Feiqiu'yu aldı, Zhang Han öldü: Feiqiu Yong Krallığı'ndan Han'a geçti"),  # no 26 AYRI: Feiqiu iki ayrı el değiştirme
    ("Han hanedanının kuruluşu - Liu Bang'ın imparator ilanı (MÖ 202): Batı Han hanedanı kurulur",
     "Xiang Ji öldürüldü, Batı Chu çöktü: Pengcheng Han Hanedanı'nın Chu krallığına geçti"),  # no 27 AYRI: Han kuruluşu / Pengcheng
    ('Perseus Pydna’da yenildi; Antigonid Makedonya sona erdi (MÖ 168)',
     "Pydna: Aemilius Paullus Perseus'u yendi; Antigonid krallığı sona erdi"),  # no 28 GORUNUM: Pydna
    ('Kyrene Roma eyaleti yapıldı (Cyrenaica)',
     'Bithynia et Pontus (Bithynia kısmı) eyaleti: Bursa, İznik, Mudanya, Gemlik (Kios), Bolu Roma hâkimiyetine girdi'),  # no 30 AYRI: Kyrene / Bithynia
    ("Pompeius Kommagene'yi Roma'nın dostu ve müttefiki olarak tanıdı",
     'Pompeius Seleukos Devleti’ni sona erdirdi: Şam Roma Suriye’sine katıldı'),  # no 31 AYRI: Kommagene / Seleukos sonu
    ("Pompeius Bithynia ile Pontus'un batısını birleştirip Bithynia et Pontus eyaletini kurdu",
     'Bithynia et Pontus (Bithynia kısmı) eyaleti: Karadeniz Ereğli Roma hâkimiyetine girdi'),  # no 32 PARCA: Bithynia et Pontus eyaleti (parça: Ereğli)
    ("Roma Kıbrıs'ı Ptolemaios'tan alıp ilhak etti; Cato adaya gönderildi",
     'Kıbrıs Roma hâkimiyetine girdi: Lefkoşa, Girne, Tuzla (Larnaka) Roma Cumhuriyeti’nde'),  # no 33 GORUNUM: Kıbrıs ilhakı
    ("Thapsus: Caesar Juba I'i yendi; Doğu Numidia Africa Nova eyaleti oldu",
     'Africa Nova (MÖ 46): batı Tunus şehirleri Roma Cumhuriyeti hâkimiyetine girdi'),  # no 34 GORUNUM: Africa Nova
    ("Roma Misiri'nin basi - Octavian Iskenderiye'yi alir: Roma Mısır'ı alır (Octavian)",
     'Mısır (Aegyptus) Roma hâkimiyetine girdi'),  # no 35 GORUNUM: Mısır Roma'ya
    ("Raetia ve Noricum Roma'ya katıldı: Tiberius ve Drusus Alp ötesini aldı",
     'Raetia: Roma eyaleti oldu'),  # no 36 PARCA: Raetia (parça)
    ("Raetia ve Noricum Roma'ya katıldı: Tiberius ve Drusus Alp ötesini aldı",
     "Noricum: Roma'ya boyun eğdi, Roma eyaleti oldu"),  # no 37 PARCA: Noricum (parça)
    ("Wang Mang tahta çıktı: Dunhuang ve Zhangye (Ganzhou) Batı Han'dan sahipsiz aralığa geçti",
     "Wang Mang Yüksek Tapınak'ta altın sandık vasiyetini alıp gerçek imparator oldu: Chang'an Han'dan Xin Hanedanı'na geçti"),  # no 38 GORUNUM: Wang Mang tahta çıktı
    ("Claudius Britannia'yı işgal etti",
     'Britannia: Roma eyaleti oldu'),  # no 39 GORUNUM: Britannia
    ("Roma Trakya'yı eyalet yaptı: Odris hanedanı sona erdi",
     'Thracia eyaleti: Trakya Roma İmparatorluğu’na katıldı (Claudius)'),  # no 40 GORUNUM: Thracia eyaleti
    ("Hâkimiyet değişimi — Chang'an (Xi'an): Önceki Qin (前秦) → Batı Yan (西燕, Murong Chong)",
     "Hâkimiyet değişimi — Chang'an (Xi'an): Batı Yan (西燕, Murong Chong) → Sonraki Qin (後秦, Yao hanedanı)"),  # no 41 AYRI: Chang'an iki ayrı el değiştirme
    ('Dunhuang: Kuzey Liang (北涼) → sahipsiz aralık',
     "Faxian Dunhuang'dan Taklamakan'ı geçip Hotan'a yürüyor"),  # no 42 AYRI: Dunhuang / Faxian
    ("Li Yuan'ın orduları Sui başkenti Daxing'i (Chang'an) aldı",
     "Hanedan/rejim değişimi — Chang'an (Xi'an): Sui Hanedanı → Tang Hanedanı"),  # no 44 GORUNUM: Chang'an Tang'a
    ("Ebû Tâlib vefat etti (Hatice'den yaklaşık bir ay sonra, Şevval)",
     'Hz. Hatice vefat etti (10 Ramazan / 19 Nisan 620); Ebû Tâlib ~bir ay sonra — «hüzün yılı»'),  # no 45 AYRI: Ebû Tâlib / Hatice vefatları
    ('Doğu Göktürk Devleti Çinliler tarafından ortadan kaldırıldı',
     "Xueyantuo han Yi'nan Doğu Göktürkler'in yıkılışının ardından doğuya döndü: Tola havzası (Ulan Batur) Xueyantuo ordugâhı oldu"),  # no 46 AYRI: Doğu Göktürk sonu / Xueyantuo
    ("Xuanzong Chang'an'dan Shu'ya (Sichuan) kaçtı",
     "Hâkimiyet değişimi — Chang'an (Xi'an): Tang Hanedanı → Yan (An Lushan, 大燕)"),  # no 47 GORUNUM: 756 Chang'an Yan'a
    ("Xiangji Tapınağı muharebesi: Tang-Uygur ordusu Chang'an'ı geri aldı",
     "Hâkimiyet değişimi — Chang'an (Xi'an): Yan (An Lushan, 大燕) → Tang Hanedanı"),  # no 48 GORUNUM: 757 Chang'an geri alındı
    ("Ligor (Nakhon Si Thammarat) steli: Sriwijaya kralı Malay Yarımadası'nda Ligor'a yerleşip Budist tapınaklar yaptırdı (775)",
     'Nakhon Si Thammarat: srivijaya egemenliği başladı'),  # no 50 GORUNUM: Ligor / Sriwijaya
    ('II. Jayavarman Kulen tepesinde (Mahendraparvata) kraliyet lingasını diktirip Kmer krallığını Cava üstünlüğünden kurtardı; Angkor dönemi başladı',
     "Angkor (Siem Reap): Chenla döneminin sonu; Jayavarman II'nin efektif iktidarı (802)"),  # no 51 GORUNUM: II. Jayavarman 802
    ('Han Krum Edirne’yi aldı',
     'Edirne ve Dimetoka: Krum aldı, Bizans hâkimiyetinden sonrası haritada boş'),  # no 52 GORUNUM: Krum Edirne
    ("Mon başkenti Hamsavati (Pegu), Thaton'lu ikiz kardeşler Samala ve Vimala tarafından kuruldu (kroniğe göre 825)",
     'Pegu: Hamsavati (Pegu) Mon Krallığı egemenliği başladı'),  # no 53 GORUNUM: Pegu kuruluşu
    ('Sicilia: Müslüman Sicilya fethi başladı (827), Mazara ağlebî oldu',
     "Ağlebî-Euphemios donanması Mâzere'yi (Mazara del Vallo) fethetti: Sicilya fethi başladı"),  # no 54 GORUNUM: Mazara (yıl/gün iki hassasiyet)
    ('Malamir döneminde Filibe Bulgar devletine katıldı',
     "Kuzey Trakya (Filibe, Eski Zağra): Malamir Filibe'yi aldı, Bizans hâkimiyetinden sonrası haritada boş"),  # no 56 GORUNUM: Filibe Bulgar'a
    ("Xizong Chang'an'dan kaçtı; Huang Chao'nun öncüleri şehre girdi",
     "Hâkimiyet değişimi — Chang'an (Xi'an): Tang Hanedanı → Büyük Qi (大齊, Huang Chao)"),  # no 58 GORUNUM: 881 Chang'an Huang Chao
    ('Peçenekler Ten (Don) ile Tuna arasındaki bozkırı hâkimiyetleri altına aldı (282/895)',
     "Peçenekler Bulgar Kralı Simeon'un müttefiki olarak Macarları Pannonia'ya sürdü ve Don ile Tuna arasındaki bozkıra hâkim oldu"),  # no 60 GORUNUM: Peçenekler bozkır
    ("Tang hanedanı sona erdi: Aidi tahtı Zhu Wen'e devretti",
     "Hanedan/rejim değişimi — Chang'an (Xi'an): Tang Hanedanı → Sonraki Liang (Beş Hanedan)"),  # no 61 GORUNUM: Tang sonu 907
    ('Hâkimiyet değişimi — Fuzhou: Min Krallığı → Weiwu Ordusu Rejimi (威武軍; Li Rengda, Fuzhou)',
     'Hâkimiyet değişimi — Fuzhou: Weiwu Ordusu Rejimi (威武軍; Li Rengda, Fuzhou) → Wuyue Krallığı'),  # no 63 AYRI: Fuzhou iki ayrı el değiştirme
    ('Hâkimiyet değişimi — Changsha: Chu (Ma Chu) Krallığı → Güney Tang (Nan Tang) Krallığı',
     'Hâkimiyet değişimi — Changsha: Güney Tang (Nan Tang) Krallığı → Hunan Wuping Rejimi (武平軍; Wang Kui – Zhou Xingfeng)'),  # no 65 AYRI: Changsha iki ayrı el değiştirme
    ("Nikephoros Phokas Misis ve Tarsus'u işgal etti (354/965).",
     'Bizans Tarsus’u geri aldı; Adana ve Misis Tarsus zincirini izledi'),  # no 66 GORUNUM: Tarsus-Misis 965
    ("Kral I. Henri Burgonya Dükalığı'nı kardeşi Robert'e verir; Capet Burgonya Dükalığı (ilk dük evi) başlar",
     'Dijon: Fransa Krallığı → Burgonya Dükalığı (Valois)'),  # no 68 GORUNUM: Burgonya Dükalığı 1032
    ("Dandanakan Savaşı: Selçuklular Gazneli ordusunu bozguna uğrattı; Horasan Gazneliler'in elinden çıktı",
     'Horasan, Kûmis ve Kûhistan kasabaları Selçuklu hâkimiyetine girdi'),  # no 70 AYRI: Dandanakan / Horasan kasabaları (sonuç kırılması; BILINEN_AYRI'deki Herat-Dandanakan emsali)
    ('Herat: Gazneli hâkimiyeti sona erdi, Selçuklu hâkimiyeti başladı',
     'Horasan, Kûmis ve Kûhistan kasabaları Selçuklu hâkimiyetine girdi'),  # no 71 AYRI: Herat / Horasan kasabaları (ayrı yer)
    ("Salerno şehri Robert Guiscard'a düştü; Lombard Salerno Prensliği sona erdi (kale 1077'de teslim oldu)",
     "Salerno şehri Robert Guiscard'a teslim oldu; Gisulf II kaleye çekildi (Salerno Prensliği, Apulya ve Calabria Dükalığı (Norman))"),  # no 72 GORUNUM: Salerno 1076
    ('Pekin (Hanbalık): Liao Hanedanı (Kitan / Hıtay) → Jin Hanedanı (Jurchen, Kuzey Çin)',
     'Pekin (Hanbalık): Jin Hanedanı (Jurchen, Kuzey Çin) → Song Hanedanı (Çin)'),  # no 78 AYRI: Pekin iki ayrı el değiştirme
    ("Turanşah Yemen'i fetheder, Eyyûbî Yemen kolu başlar",
     "Turanşah'ın Eyyûbî kuvvetleri Zebîd'i aldı, Mehdî Abdünnebî ile kardeşi Ahmed esir düştü."),  # no 81 PARCA: Yemen fethi (parça: Zebîd)
    ("Turanşah Yemen'i fetheder, Eyyûbî Yemen kolu başlar",
     'Sana: Yemen Hemdânîleri (San‘a) → Yemen Eyyûbîleri'),  # no 82 PARCA: Yemen fethi (parça: Sana)
    ('Meyyâfârikīn: Artukoğulları (Artuklu Beyliği) → Ahlatşahlar (Sökmenliler, Şâh-İ Ermenler)',
     'Meyyâfârikīn: Ahlatşahlar (Sökmenliler, Şâh-İ Ermenler) → Eyyûbî Sultanlığı'),  # no 83 AYRI: Meyyâfârikīn iki ayrı el değiştirme
    ("III. Bohemund, Selahaddin'in Kudüs Krallığı'nın büyük bölümünü almasından sonra prinkepslik için güvence aldı.",
     'Remle: Kudüs Haçlı Krallığı → Eyyûbî Sultanlığı'),  # no 84 AYRI: Antakya prensliği / Remle
    ('Meyyâfârikīn: Eyyûbî Sultanlığı → Artukoğulları (Artuklu Beyliği)',
     'Meyyâfârikīn: Artukoğulları (Artuklu Beyliği) → Eyyûbî Sultanlığı'),  # no 86 AYRI: Meyyâfârikīn iki ayrı el değiştirme
    ("Philippe Auguste Normandiya'yı fetheder: İngiltere ile 1106'dan beri süren birlik sona erer; Maine, Touraine, Anjou ve Poitou 1204-1205'te Fransa'ya geçer",
     'Angers, Tours: Anjou Kontluğu → Fransa Krallığı'),  # no 87 AYRI: Normandiya / Anjou (ayrı bölge)
    ('İzmit yeniden Bizans (İznik İmparatorluğu) hâkimiyetine geçti',
     'İzmit: Latin İstanbul İmparatorluğu → İznik (Laskaris) İmparatorluğu'),  # no 88 GORUNUM: İzmit 1228
    ('Ahlat: Eyyûbî Sultanlığı → Hârizmşahlar (Anuştegin Hânedanı)',
     'Ahlat: hârizmşahlar (anuştegin hânedanı) hâkimiyeti sona erdi (devralan kaynakta belirsiz)'),  # no 89 AYRI: Ahlat başlangıç / son
    ('Harran: Eyyûbî Sultanlığı → Anadolu (Türkiye) Selçuklu Devleti',
     'Harran: anadolu (türkiye) selçuklu devleti hâkimiyeti sona erdi (devralan kaynakta belirsiz)'),  # no 90 AYRI: Harran başlangıç / son
    ('Rostislav Vidin’i alıp Bulgar çarı unvanını takındı',
     'Vidin: İkinci Bulgar İmparatorluğu → Macaristan Krallığı (Bağımsız Dönem)'),  # no 92 GORUNUM: Vidin 1257
    ('Harran: ilhanlı devleti hâkimiyeti başladı (öncesi kaynakta belirsiz)',
     'Harran: ilhanlı devleti hâkimiyeti sona erdi (devralan kaynakta belirsiz)'),  # no 93 AYRI: Harran başlangıç / son
    ('Mazara del Vallo, Taormina: sicilya krallığı (norman sicilya kontluğu dahil) hâkimiyeti sona erdi (devralan kaynakta belirsiz)',
     'Mazara del Vallo, Taormina: sicilya krallığı (aragon/trinacria) hâkimiyeti başladı (öncesi kaynakta belirsiz)'),  # no 94 AYRI: Sicilya Vesprosu / Aragon başlangıcı (153 gün)
    ('Karagve krallığı kuruldu',
     "Torva krallığı Khami'de kuruldu"),  # no 99 AYRI: Karagve / Torva
    ("Tver Büyük Knezliği Moskova'ya katıldı",
     "Tver Büyük Knezliği Moskova'ya katıldı — III. İvan şehri aldı"),  # no 100 GORUNUM: Tver 1485 (gün farkı 254: ÇELİŞKİ)
    ("Portekiz'in Bahreyn'i alışı — Cebrî hâkimiyetinin sonu",
     "Ali Mugâyet Şah Portekizlilere karşı Açe Sultanlığı'nı kurdu"),  # no 102 AYRI: Bahreyn / Açe
    ("Ali Mugâyet Şah Portekizlilere karşı Açe Sultanlığı'nı kurdu",
     "Portekizliler Pasai'yi aldı, Samudra-Pasai Sultanlığı sona erdi"),  # no 103 AYRI: Açe / Pasai
    ('Bagirmi Sultanlığı kuruldu',
     'Kenkâ halkı Bagirmi sultanlığını kurdu'),  # no 104 GORUNUM: Bagirmi kuruluşu
    ('Yeni İspanya Genel Valiliği kuruldu',
     'İlk genel vali Antonio de Mendoza atanıp Yeni İspanya resmen kuruldu'),  # no 106 GORUNUM: Yeni İspanya 1535
    ('Ovambo krallıkları teşekkül etti',
     'Ngonde krallığı teşekkül etti'),  # no 109 AYRI: Ovambo / Ngonde
    ('Ovambo krallıkları teşekkül etti',
     'Luyi (Lozi) krallığı teşekkül etti'),  # no 110 AYRI: Ovambo / Lozi
    ('Ngonde krallığı teşekkül etti',
     'Luyi (Lozi) krallığı teşekkül etti'),  # no 111 AYRI: Ngonde / Lozi
    ("Yeni Cami inşaatının III. Mehmed'in ölümü üzerine durması",
     "III. Mehmed'in vefatı ve I. Ahmed'in cülûsu"),  # no 112 AYRI: Yeni Cami inşaatı / III. Mehmed vefatı
    ("Evliya Trabzon'a, oradan Anapa ve Azak seferine gitti",
     "Evliya Bahçesaray'da kışladı, Azak fethine katıldı, İstanbul'a döndü"),  # no 113 AYRI: Evliya 1641 iki aşama
    ('Karlofça Antlaşması — ilk büyük toprak kaybı',
     "Karlofça Antlaşması: Kamaniçe, Bar (Podolya) ve Sağ Yaka Ukrayna Lehistan'a döndü"),  # no 115 PARCA: Karlofça (parça: Lehistan)
    ('Ayutthaya Krallığı (Siyam) egemenliği sona erdi; yerin sahibi belirsiz — Nakhon Pathom',
     'Thonburi Krallığı (Siyam) egemenliğine geçti — Nakhon Pathom'),  # no 118 AYRI: Ayutthaya sonu / Thonburi (177 gün)
    ("Endeavour, Venüs geçişini gözlemek için Plymouth'tan ayrılıyor",
     "Tahiti'de Venüs geçişi gözlemleniyor"),  # no 119 AYRI: Endeavour çıkış / Tahiti gözlemi
    ('Habeş yaylası (Masavva – Adua – Aksum)',
     'Habeş yaylası (Aksum – Gondar)'),  # no 120 AYRI: Habeş yaylası iki güzergâh parçası
    ("İngilizler Wilmington'ı (Kuzey Karolina) işgal etti",
     "İngilizler Wilmington'ı tahliye etti"),  # no 121 AYRI: Wilmington işgal / tahliye
    ('Verdun: Fransa Krallığı → Prusya Krallığı',
     'Verdun: Prusya Krallığı → Fransa (1792 sonrası — Cumhuriyet/İmparatorluk/Restorasyon)'),  # no 123 AYRI: Verdun iki ayrı el değiştirme
    ("Osmanlı-Rus Savunma İttifakı — Fransa'ya karşı ortak savunma",
     "Osmanlı-İki Sicilya (Napoli) Savunma İttifakı — Fransa'ya karşı ortak dava"),  # no 124 AYRI: Rus ittifakı / Napoli ittifakı
    ('Tilsit Antlaşması — Prusya topraklarının yarısını kaybetti, Varşova Dukalığı kuruldu',
     "Tilsit: Prusya Doğu Frizya'yı bıraktı; bölge Hollanda Krallığı'na verildi"),  # no 125 PARCA: Tilsit (parça: Doğu Frizya)
    ("Holland Krallığı'nın Fransa'ya ilhakı (Rambouillet Kararnamesi)",
     "Doğu Frizya Hollanda ile birlikte Fransa'ya ilhak edildi"),  # no 126 PARCA: Hollanda ilhakı (parça: Doğu Frizya)
    ("Gülistan Antlaşması — Kafkasya'nın büyük kısmı kaybedildi",
     "Gülistan Antlaşması: Kafkasya'daki hanlıklar Rusya'ya bırakıldı"),  # no 127 GORUNUM: Gülistan
    ("Sugauli ile Kali'nin batısı İngiliz idaresine geçti — Kumaon'un Tibet sınırı İngiliz sınırı oldu",
     'Sugauli Antlaşması yürürlükte — Nepal ovalarını İngilizlere bıraktı'),  # no 128 PARCA: Sugauli (iki ayrı sınır kesimi)
    ('Yakutsk – Srednekolimsk – Nijnekolimsk (Cochrane, Kolıma yolu)',
     'Nijnekolimsk – Srednekolimsk – Ohotsk (Cochrane, Kolıma-Ohotsk kış/bahar yolu)'),  # no 129 AYRI: Cochrane iki güzergâh parçası
    ("Dramalı Mahmud Paşa karargâhını Argos'ta kurdu",
     "Dramalı Mahmud Paşa Argos'tan geri çekilmeye başladı"),  # no 130 AYRI: Dramalı Argos'a / Argos'tan çekiliş
    ("Rupert's Land Kanada'ya devredildi — 49. paralel sınırı Kanada'nın oldu",
     "Kuzey-Batı Toprakları Kanada'ya geçti — Alaska sınırı (141. meridyen) Kanada'nın oldu"),  # no 131 PARCA: Rupert's Land / Kuzey-Batı Toprakları (iki sınır kesimi)
    ("Brezilya'da cumhuriyet ilan edildi — 1872 Paraguay sınırı Brezilya Cumhuriyeti'ne geçti",
     "Brezilya'da cumhuriyet ilan edildi — Peru ile Tabatinga–Apaporis hattı Brezilya Cumhuriyeti'ne geçti"),  # no 135 PARCA: Brezilya Cumhuriyeti (Paraguay / Peru sınırı)
    ("Londra Sözleşmesi — Borneo'da Hollanda–İngiliz sınırı 4°10' ve 4°20' paralellerine bağlandı",
     'Londra Sözleşmesi — Sarawak ile Hollanda Borneosu arası su ayrımına bağlandı'),  # no 136 PARCA: Londra Sözleşmesi 1891 (iki kesim)
    ("İngiliz–Rus Pamir notaları — Afgan–Rus sınırı Zorkul'a ve Pamir'e uzatıldı",
     'Pamir notaları — Vahan koridorunun doğu ucu Çin sınırına dayandı'),  # no 139 PARCA: Pamir notaları (Zorkul / Vahan)
    ("İngiliz–Rus Pamir notaları — Afgan–Rus sınırı Zorkul'a ve Pamir'e uzatıldı",
     "Pamir'de Rus–Çin sınırı antlaşmasız kaldı"),  # no 140 PARCA: Pamir notaları (Rus-Çin)
    ('Formosa Cumhuriyeti ilan edildi: Taipei ve Tainan Japon sahipliğinden Cumhuriyet yönetimine geçti',
     "Japon birlikleri Taipei'ye girdi: Taipei Formosa Cumhuriyeti'nden Japonya'ya geçti"),  # no 141 AYRI: Formosa Cumhuriyeti ilanı / Japon girişi
    ("Bulgaristan'ın bağımsızlığı ve Bosna'nın ilhakı",
     'Bulgaristan bağımsızlığını ilan etti — Romanya ile sınırı artık bağımsız krallığın sınırı'),  # no 142 PARCA: Bulgar bağımsızlığı (şemsiye / Romanya sınırı)
    ("Bulgaristan'ın bağımsızlığı ve Bosna'nın ilhakı",
     'Bulgaristan bağımsızlığını ilan etti — Osmanlı-Bulgar hattı fiilen devletler arası sınır oldu'),  # no 143 PARCA: Bulgar bağımsızlığı (şemsiye / Osmanlı hattı)
    ('Bulgaristan bağımsızlığını ilan etti — Romanya ile sınırı artık bağımsız krallığın sınırı',
     'Bulgaristan bağımsızlığını ilan etti — Osmanlı-Bulgar hattı fiilen devletler arası sınır oldu'),  # no 144 PARCA: Bulgar bağımsızlığı (Romanya / Osmanlı sınırı)
    ("Uşi Antlaşması: Trablusgarp ve Bingazi'nin İtalya'ya terki",
     "Uşi Antlaşması — Libya'nın Tunus ve Cezayir sınırları Osmanlı'dan İtalya'ya geçti"),  # no 145 PARCA: Uşi (şemsiye / Tunus-Cezayir sınırı)
    ('Bükreş Antlaşması: Yunanistan–Sırbistan sınırı doğdu',
     "Bükreş Antlaşması: Yunanistan–Bulgaristan sınırı Belasica'dan Rodoplar'a çizildi"),  # no 146 PARCA: Bükreş 1913 (Yunan-Sırp / Yunan-Bulgar)
    ('İstanbul Protokolü — Türk-İran sınırının tahdidi',
     'İstanbul Protokolü: Osmanlı–İran sınırı ayrıntılı olarak çizildi (Irak kesimi)'),  # no 147 PARCA: İstanbul Protokolü 1913 (genel / Irak kesimi)
    ('İstanbul Protokolü: Osmanlı–İran sınırı ayrıntılı olarak çizildi (Irak kesimi)',
     'İstanbul Protokolü — Türk-İran sınırının tahdidi'),  # no 148 PARCA: İstanbul Protokolü 1913 (Irak kesimi / genel)
    ("Hokand'da Türkistan (Hokand) Muhtariyeti ilan edildi: Hokand Sovyet Rusya'dan ayrıldı",
     "Bolşevik kuvvetleri Türkistan (Hokand) Muhtariyeti'ni dağıttı: Hokand Sovyet Rusya'ya geçti"),  # no 149 AYRI: Hokand ilanı / dağıtılması
    ("Villa Giusti Mütarekesi — Avusturya-Macaristan silâh bıraktı, Trento ve Trieste İtalya'ya geçti",
     "Villa Giusti Ateşkesi — Güney Tirol'ün Brenner'e kadar İtalyan işgaline bırakılması"),  # no 150 PARCA: Villa Giusti (Trento-Trieste / Güney Tirol)
    ("Sırp-Hırvat-Sloven Krallığı ile Büyük Romanya'nın kuruluşu — aynı gün, iki devlet",
     "Sırp-Hırvat-Sloven Krallığı kuruldu — Yunanistan'ın kuzey sınırı yeni devlete geçti"),  # no 151 PARCA: SHS kuruluşu (şemsiye / Yunan sınırı)
    ("Direktuvar Kiev'i aldı: Hetman rejimi çöktü, UNR yeniden",
     "Bolşevikler Kiev'i yeniden aldı"),  # no 152 AYRI: Kiev 1918 Direktuvar / sonraki Bolşevik alışı
    ("Bolşevikler Kiev'i yeniden ele geçirdi",
     "Bolşevikler Kiev'i yeniden aldı"),  # no 153 AYRI: Kiev 1919 / sonraki Bolşevik alışı
    ("Saint-Germain Antlaşması yürürlüğe girdi — Güney Tirol ve Tarvis İtalya'ya",
     "Güney Tirol'le birlikte eski Avusturya–İsviçre sınırının bir kesimi İtalya–İsviçre sınırı oldu"),  # no 155 PARCA: Saint-Germain (Güney Tirol / İsviçre sınırı)
    ('Hârizm Halk Cumhuriyeti ilân edildi',
     'Buhara Halk Sovyet Cumhuriyeti ilan edildi'),  # no 157 AYRI: Hârizm / Buhara cumhuriyetleri
    ("Filistin'de İngiliz sivil manda idaresi kuruldu — Osmanlı'dan alınan topraklarda askerî yönetimin sonu",
     "Filistin'de sivil manda yönetimi — Refah (1906) hattının Filistin yakası askerî idareden çıkıyor"),  # no 158 PARCA: Filistin sivil manda (genel / Refah hattı)
    ("Milletler Cemiyeti Konseyi Güneybatı Afrika'yı Güney Afrika Birliği'ne C-tipi manda olarak verdi",
     "Milletler Cemiyeti, eski Alman Yeni Ginesi'nin C-mandasini Avustralya'ya verdi"),  # no 159 AYRI: Güneybatı Afrika / Yeni Gine mandaları
    ('Mısır Krallığı ilan edildi — Sultan Ahmed Fuâd kral unvanını aldı',
     'Mısır Krallığı ilân edildi — Sudan kondominyumunun Mısır yakası krallığa geçti'),  # no 161 PARCA: Mısır Krallığı (şemsiye / Sudan yakası)
    ('Mısır Krallığı ilan edildi — Sultan Ahmed Fuâd kral unvanını aldı',
     'Mısır Krallığı ilân edildi — Refah–Taba hattının Mısır yakası krallığa geçiyor'),  # no 162 PARCA: Mısır Krallığı (şemsiye / Refah-Taba)
    ('Mısır Krallığı ilân edildi — Sudan kondominyumunun Mısır yakası krallığa geçti',
     'Mısır Krallığı ilân edildi — Refah–Taba hattının Mısır yakası krallığa geçiyor'),  # no 163 PARCA: Mısır Krallığı (Sudan / Refah-Taba)
    ('Büyükelçiler Konferansı Çekoslovakya–Romanya sınırını karara bağladı',
     "Büyükelçiler Konferansı Polonya'nın doğu sınırlarını tanıdı: Romanya sınırı"),  # no 164 AYRI: Çekoslovakya-Romanya / Polonya doğu sınırı
    ("Büyükelçiler Konferansı Polonya'nın doğu sınırlarını tanıdı: Romanya sınırı",
     "Büyükelçiler Konferansı Vilnius'u Polonya'ya bıraktı; Litvanya tanımadı"),  # no 165 PARCA: Büyükelçiler 15.3.1923 (Polonya doğu / Vilnius)
    ("Cumhuriyet'in ilanı",
     'Türkiye Cumhuriyeti ilân edildi: TBMM hükümeti Türkiye Cumhuriyeti adını aldı'),  # no 166 GORUNUM: Cumhuriyet'in ilanı
    ('Ahlat, Meyyâfârikīn: Türkiye Büyük Millet Meclisi Hükûmeti → Türkiye Cumhuriyeti',
     "Ahlat, Harran, Kadıköy, Meyyâfârikīn, Sart, Sis: Cumhuriyet'in ilanıyla türkiye cumhuriyeti'ne geçti"),  # no 167 PARCA: Cumhuriyet ilanı yer kırılmaları (iki küme)
    ("Kaşgar'da Doğu Türkistan İslâm Cumhuriyeti ilan edildi: Kaşgar Çin Cumhuriyeti'nden ayrıldı",
     "Doğu Türkistan İslâm Cumhuriyeti Kaşgar'dan çekildi: Kaşgar Çin Cumhuriyeti yönetimine döndü"),  # no 168 AYRI: Doğu Türkistan ilanı / çekilişi
    ("Malaya Birliği kuruldu: Federe Malay Devletleri'nin Perak, Pahang, Negeri Sembilan ve Selangor (Klang) toprakları Birliğe katıldı",
     'Malaya Birligi kuruldu; Federe olmayan Malay devletleri (Johor, Muar) birlige katildi'),  # no 172 PARCA: Malaya Birliği (FMS / UMS)
    ("Malaya Birliği kuruldu: Federe Malay Devletleri'nin Perak, Pahang, Negeri Sembilan ve Selangor (Klang) toprakları Birliğe katıldı",
     'Malaya Birligi kuruldu; Federe Malay Devletleri ile Penang ve Malaka Birlige katildi (Labuan zincirde hatali)'),  # no 173 PARCA: Malaya Birliği (FMS / Penang-Malaka)
    # ==== MUKERRER-MADDE-1223 SONU ====
}

# ⚠️ DÖRDÜNCÜ TUR — "eşiği düşür" ÖLÇÜLDÜ ve REDDEDİLDİ (hatalar 11 madde 36)
# Kullanıcı Âli Paşa'nın 1871 vefatını iki madde hâlinde gördü ve merkez oturum
# "eşiği ölçüme dayanarak ayarla" dedi. Ölçüm şunu söyledi: EŞİK SUÇLU DEĞİL.
#
# Yer gerçeği: kullanıcının gözüyle bulunup silinen 27 mükerrer çift (SİLİNDİ
# yorumlarından çıkarıldı). Bu çiftlerin başlık Jaccard'ı:
#     min 0.000 · orta 0.222 · max 0.333   → HEPSİ 0.34'ün ALTINDA
# Âli Paşa çifti ("Âli Paşa vefat etti" / "Sadrazam Âlî Paşa'nın vefatı:
# Tanzimat kadrosunun sonu") = 0.125.
#
# Eşiği düşürmenin ölçülmüş bedeli (aynı veri, ±400 gün penceresi):
#     eşik 0.340 →  12 çift ·  1 gerçek · 11 yanlış
#     eşik 0.250 →  93 çift · 16 gerçek · 77 yanlış
#     eşik 0.150 → 207 çift · 25 gerçek · 182 yanlış   ← hepsini yakalamak için
#     eşik 0.125 → 315 çift · 31 gerçek · 284 yanlış
# Yani "hepsini yakalayan" eşik %88 yanlış alarm üretir; OGRENILENLER §3'ün
# "101 yanlış alarmlı denetim güvenilirliğini kaybeder" kuralına çarpar.
# EŞİK 0.34'TE KALIYOR.
#
# Asıl kusur TESPİT değil TRİYAJ: 27 gerçek çiftin 27'si zaten ZAYIF ölçütte
# (aynı kişi + ±3 gün) yakalanıyordu — ama zayıf liste 57 çiftti, ihlal
# sayılmıyordu ve --ayrinti'siz yalnız ilk 8'i basılıyordu. Araç görüyordu,
# rapor gömüyordu. Çözüm: zayıf listeyi KADEMELE (bkz. KESIN_* ölçütleri).
MUKERRER_ESIK = 0.34
MUKERRER_GUN = 400          # ±400 gün: yıl kayması olan çiftleri de yakalar

# Anlam taşımayan, her başlıkta geçen kelimeler benzerliği şişiriyordu.
_DURAK = {"osmanl", "sultan", "kalesi", "pasan", "seferi"}
_KATLA = str.maketrans({"ı": "i", "İ": "i", "ç": "c", "ğ": "g", "ö": "o",
                        "ş": "s", "ü": "u", "â": "a", "î": "i", "û": "u",
                        "Â": "a", "Î": "i", "Û": "u"})


def _kelimeler(b):
    """Türkçe ekleri yutan kaba kök kümesi: harf katla → 6 harfe kırp."""
    t = b.lower().translate(_KATLA)
    t = "".join(c if (c.isalpha() or c == " ") else " " for c in t)
    kok = {w[:6] for w in t.split() if len(w) > 3}
    return kok - _DURAK


def _gun_no(t):
    return gn(t) + 719163


# ⚠️ ÜÇÜNCÜ TUR — BAŞLIK BENZERLİĞİNİN KÖR NOKTASI (hatalar 7.docx madde 5)
# Jaccard ölçütü "aynı olayın iki yüzü zıt özneyle yazılmış" çiftleri GÖREMİYOR:
#   "IV. Mehmed'in tahttan indirilmesi"  ↔  "II. Süleyman'ın cülusu"
# tek kelime paylaşmıyor, benzerlik SIFIR — araç "0 şüpheli çift" diyor.
# "II. Mustafa'nın cülusu" ↔ "II. Mustafa tahta çıktı" ise 0.125 veriyor.
# Hal'/cülûs, ölüm/cülûs, azil/tayin çiftleri bu kör noktada yaşıyor.
#
# İkinci ölçüt: AYNI GÜN ±3 ve ORTAK KİŞİ ADI. Padişah/paşa adı iki maddede
# birlikte geçiyor ve tarih neredeyse aynıysa, başlıklar bambaşka olsa da
# aynı olayın iki yüzü olma ihtimali yüksek. Kişi adı `kisiler` alanından
# okunur; yoksa başlıktaki büyük harfle başlayan öbekler kullanılır.
MUKERRER_KISI_GUN = 3

# --- ZAYIF LİSTENİN KADEMELENMESİ — ölçülerek seçildi -----------------------
# Zayıf ölçüt (aynı kişi + ±3 gün) 57 çift üretiyordu; 27'si gerçek, 30'u
# meşru. %47 kesinlikle bir liste okunmuyor, nitekim okunmadı. Dört aday kural
# aynı yer gerçeğine karşı ölçüldü:
#
#   kural                                seçer  gerçek  diğer  kesinlik  duyarlılık
#   (mevcut) tüm zayıf liste               57      27     30      0.47      1.00
#   gün=0 VE aynı kaynak                   20      19      1      0.95      0.70
#   gün=0 VE (kaynak | J≥.10)              24      23      1      0.96      0.85
#   gün=0 VE (kaynak | J≥.10 | ortak≥3)    25      24      1      0.96      0.89  ←
#   gün≤1 VE (kaynak | J≥.10)              30      25      5      0.83      0.93
#
# Seçilen kural sonuncudan bir öncekidir: 25 seçimin 24'ü gerçek, TEK "diğer"i
# de gerçek bir mükerrer adayı (1718-07-21 Pasarofça çifti — aynı gün, aynı
# kaynak slug'ı, 6 ortak kişi). Yani ölçülen yanlış alarm SIFIR.
#
# GÜN FARKI 0 ŞARTI kritik: kaçırdığı üç çiftin üçü de 1-2 gün aralıklı, ve
# gün≤1'e gevşetmek 5 meşru çift getiriyor — hepsi Yavuz'un Mısır seferi gibi
# ardışık günlerde geçen ayrı olaylar (Halep 28/29 Ağustos, Trablusşam/Şam
# 26/27 Eylül). Bir gün gevşeklik burada tam olarak "sefer günlüğü" demek.
KESIN_JACCARD = 0.10        # zayıf ölçütü kesinleştiren minimum başlık benzerliği
KESIN_ORTAK_KISI = 3        # ya da bu kadar ortak kişi


def _kisiler_kumesi(o):
    """Maddedeki kişi adlarını normalize eder (soyad/lakap köküne indirir).

    🔴 5 Ekim 2026 (UMIT-W11-OLCUT-1006b): BAŞLIKTAN YALNIZ ÖZEL AD alınır
    (büyük harfle başlayan kelime); `kisiler` alanı eskisi gibi tamamen.
    Eskiden başlığın HER 4+ harfli kelimesi "kişi" sayılıyordu: kesin kişi
    kademesinin 68/68'i başlık kelimesine dayanıyordu (`kralli` 16 ·
    `siniri` 11 · `kurdu` · `terk` · `edildi` · `birlik` …) ve yıl damgalı
    "X krallığı kuruldu" maddelerini birbirine "kişi!" diye bağlıyordu.
    Ölçüldü (evren 2187, kesin 112):
      • başlıktan HİÇ almamak (kisiler boşsa) → 45: Lozan ×2, Bükreş ×5,
        Versay ×5, Trianon ×3 … SAHİCİ mükerrerleri de KÖR eder — REDDEDİLDİ
      • 52 kelimelik genel-kelime listesi      → 95 (17 çıkan, 0 giren)
      • YALNIZ ÖZEL AD (bu hâl)                → 95, AYNI 17 çıkan, 0 giren
    Liste gerektirmeyen yapısal çare seçildi: özel adlar (Lozan, Versay,
    Bükreş) sahici mükerreri yakalamaya devam eder, genel fiil/isim düşer.
    """
    kumesi = set()
    for ham, yalniz_ozel in ((o.get("kisiler") or "", False),
                             (o.get("b") or "", True)):
        for p in re.split(r"[,;()]", ham):
            for w in p.split():
                w = w.strip("'’.\"")
                if yalniz_ozel and not w[:1].isupper():
                    continue
                w = w.translate(_KATLA).lower()
                # sıra sayısı (I., II., IV.) ve kısa/genel kelimeler atılır
                if len(w) < 4 or w in {"sultan", "pasa", "pasanin", "bey", "han",
                                       "hanin", "efendi", "gazi", "sah", "kral"}:
                    continue
                if re.fullmatch(r"[ivxlcdm]+", w):
                    continue
                kumesi.add(w[:6])
    return kumesi


# ============================================================================
# ÖNEK ÖLÇÜTÜ — `_kelimeler`in SABİT 6 HARF kırpması ortak kökü öldürüyor
# ============================================================================
# ARABİSTAN oturumunun vakası açığa çıkardı: "katli" (5 harf) ile
# "katledilmesi"[:6] = "katled". Ortak kök `katl` VAR ama küme kesişimi BOŞ,
# çünkü kırpma SABİT uzunlukta. Kelimelerden biri kırpma boyundan kısaysa
# ortak kök sessizce kayboluyor — benzerlik olduğundan düşük ölçülüyor.
#
# ⚠️ ÖLÇÜLDÜ, VE VAKAYI YİNE DE ÇÖZMÜYOR. Önek eşleşmesiyle 1622 çiftinin
# benzerliği 0,125 → 0,286 çıkıyor ama eşik 0,34. Yakalamak için eşiği 0,28'e
# indirmek gerekirdi; bu daha önce ölçüldü ve zararlıydı (0,15 → 182 çiftin
# 207'si yanlış). Yani bu bir EŞİK sorunu değil: o iki başlık gerçekten
# dokuz kökten yalnız ikisini paylaşıyor.
# 📌 1622 çiftinin asıl kusuru başka: `1622-05` AY hassasiyetinde yazılmış
# (CLAUDE.md §8 ihlali). Gün yazılsaydı "aynı gün" kademesi devreye girerdi.
#
# ÖLÇÜLEN KAZANÇ (n=4, ortak önek uzunluğu ≥ 4 harf): bugünkü ölçütün
# GÖRMEDİĞİ 9 çift · en az 3'ü GERÇEK mükerrer —
#     Pîrî Reis'in idamı 1554-01-01  ↔  Kaptan-ı derya Pîrî Reis idam edildi 1553-12-01
#     Şûrâ-yı Devlet'in açılışı 1868-05-10  ↔  Şûrâ-yı Devlet kuruldu 1868-03-05
#     Balkan Savaşları başladı 1912-10  ↔  I. Balkan Savaşı'nın başlaması 1912-10-08
#
# ⚠️ İHLAL KADEMESİNE KOYMUYORUM. Dokuz çiftin altısı yanlış pozitif ve ana
# denetimin "temiz" hükmü başka oturumlar için taşıyıcı; bir gecede kırmızıya
# çevirmek yanlış olurdu. Mevcut "ZAYIF ölçüt" listesi gibi GÖZDEN GEÇİRME
# listesi olarak basılıyor. Kademe yükseltmesi, üç gerçek çift kapandıktan
# sonra ve ölçülerek yapılır.
ONEK_ASGARI = 4


def _onek_orani(A, B, n=ONEK_ASGARI):
    """İki kök kümesi arasında ORTAK ÖNEK eşleşmeli Jaccard.

    ⚠️ Ölçüt ortak önek UZUNLUĞUDUR, `min(len(a), len(b))` değil. İlk yazımda
    min(len) kullanılmıştı ve vakayı kaçırıyordu: "katli"(5) vs "katledilmesi"
    beş harf kıyaslanınca "katli" ≠ "katle" çıkıyor, oysa ortak önek "katl"=4.
    """
    esles, kullanildi = 0, set()
    for a in A:
        for b in B:
            if b in kullanildi:
                continue
            lcp = 0
            for x, y in zip(a, b):
                if x != y:
                    break
                lcp += 1
            if lcp >= n:
                esles += 1
                kullanildi.add(b)
                break
    return esles / max(1, len(A) + len(B) - esles)


def _tam_kokler(b):
    """Kırpma YOK — `_kelimeler`in 6 harfe kırpan hâlinin önek eşleşmeli eşi."""
    t = b.lower().translate(_KATLA)
    t = "".join(c if (c.isalpha() or c == " ") else " " for c in t)
    return {w for w in t.split() if len(w) > 3} - _DURAK


def onek_olcutu(O):
    """Bugünkü ölçütün GÖRMEDİĞİ, önek eşleşmesiyle görünen çiftler."""
    S = sorted(O, key=lambda o: gn(o["t"]))
    out = []
    for i in range(len(S)):
        gi = _gun_no(S[i]["t"])
        for j in range(i + 1, len(S)):
            if _gun_no(S[j]["t"]) - gi > MUKERRER_GUN:
                break
            istisna = _bilinen_ayri((S[i]["b"], S[j]["b"]))
            a, b = _kelimeler(S[i]["b"]), _kelimeler(S[j]["b"])
            ortak = len(a & b)
            eski = ortak / (len(a) + len(b) - ortak) if (a and b) else 0.0
            if eski >= MUKERRER_ESIK:
                continue                      # zaten bugünkü ölçüt yakalıyor
            yeni = _onek_orani(_tam_kokler(S[i]["b"]), _tam_kokler(S[j]["b"]))
            if yeni >= MUKERRER_ESIK and istisna:
                _BILINEN_AYRI_KULLANILAN.add(istisna)   # önek ötüyordu, bastırıldı
            elif yeni >= MUKERRER_ESIK:
                out.append((round(yeni, 3), S[i]["t"], S[i]["b"],
                            S[j]["t"], S[j]["b"]))
    return sorted(out, reverse=True)


# ============================================================================
# 7. DENETİM — SAVAŞ ↔ KRONOLOJİ SENKRONU (ARABİSTAN oturumu buldu)
# ============================================================================
# Değişmez 2 `yerlesimler.js` kırılmalarını kronolojiye bağlar. Ama
# `savaslar.js` kayıtları da HARİTADA GÖRÜNÜYOR — `lat/lon` ile ⚔ işareti
# çiziliyor — ve onları hiçbir denetim kronolojiye bağlamıyordu.
# Vaka: Rodos kuşatması `1522-06-26`'da kılıç beliriyor, "Rodos'un fethi"
# maddesi 178 GÜN SONRA akıyor. Kullanıcı altı ay boyunca sebebi anlatılmayan
# bir kılıç görüyor — Değişmez 2'nin tam önlemek için var olduğu şey.
#
# ⚠️ `sure:` ALANI SÜREYİ ANLATMAZ. Dosyanın kendi yorumu: "işaretin kaç gün
# görüneceği (varsayılan ~2 yıl)". Değerleri 200/300/365 gibi yuvarlak
# kovalardır — ÇİZİM parametresi, olgu değil. 170 kaydın 55'inde dolu.
# Kuşatmanın gerçek uzunluğu veride YOK; KOORDİNATÖR ikinci tarih alanına
# karar verdi, VERİ SAVAŞ yazacak. Bu alan gelene kadar denetim tek tarihe
# bakar ve KAYMAYI ölçer.
SAVAS_PENCERE = 30


# ---- HASSASİYET DÜŞÜŞÜ — "madde doğru, TARİHİ KABA" (ARABİSTAN buldu) -----
# Vaka:
#     olaylar*.js   t:"1517-01"      "Ridaniye — Mısır'ın fethi ve hilâfet"
#     savaslar.js   t:"1517-01-22"   "Ridaniye"
#     TDV ridaniye-savasi: 22 Ocak 1517
# Kronoloji AY hassasiyetinde, dizin ve TDV GÜN veriyor → 21 gün kayma.
#
# ⚠️ 7. DENETİM BUNU GÖREMEZ VE GÖRMEMESİ DOĞRU: 21 gün, ±30 penceresinin
# içinde — "maddesi var" diyor ve haklı. Ama tarih yine de kaba. Bu, "madde
# var mı ≠ doğru madde mi" ailesinin üçüncü üyesi: **madde doğru, tarihi kaba.**
#
# Ölçüt tam eşleşme ARAMIYOR, yalnız HASSASİYET DÜŞÜŞÜ arıyor: iki belge aynı
# olaydan bahsediyorsa ve biri günü biliyorsa, öteki de bilmeli. CLAUDE.md §8
# zaten "gün yaz" diyor; bu, o kuralın ölçülebilir hâli.
def hassasiyet_dususu(S, O):
    """(çift_sayısı, düşenler) — dizin günü biliyor, kronoloji bilmiyor."""
    ol = [(gun_no(tam(o["t"])), o.get("b", ""), o["t"]) for o in O]
    dusen, cift = [], 0
    for r in S:
        t = r.get("t")
        if not t or len(t) < 10:
            continue                      # dizin de gün vermiyorsa kıyas yok
        g = gun_no(t)
        yakin = [(abs(og - g), og, b, ot) for og, b, ot in ol
                 if abs(og - g) <= SAVAS_PENCERE]
        if not yakin:
            continue
        cift += 1
        yakin.sort()
        _, og, b, ot = yakin[0]
        if len(ot) < 10:                  # kronoloji ay/yıl hassasiyetinde
            dusen.append((t, r.get("ad", "")[:30], ot, b[:40], og - g))
    return cift, dusen


def savas_senkronu(S, O):
    """(toplam, aykiri) — aykiri: (tarih, ad, tur, en yakın maddeye gün, başlık)."""
    ol = [(gun_no(tam(o["t"])), o.get("b", "")) for o in O]
    aykiri = []
    for r in S:
        if not r.get("t"):
            continue
        try:
            g = gun_no(tam(r["t"]))
        except Exception:
            continue
        en = min(ol, key=lambda o: abs(o[0] - g))
        fark = en[0] - g
        if abs(fark) > SAVAS_PENCERE:
            aykiri.append((r["t"], r.get("ad", ""), r.get("tur", ""), fark, en[1]))
    return len(S), aykiri


# 🔴 ÖLÜ İSTİSNA İZİ — 5 Ekim 2026 (UMIT-W11-OLCUT-1006b). Bir `BILINEN_AYRI`
# girdisi ancak bir çifti GERÇEKTEN bastırıyorsa canlıdır: çift o gün
# ölçütlerden birine (mükerrer ya da önek) takılıyor olmalı. Hiçbir şey
# bastırmayan girdi ÖLÜDÜR ve ölü istisna zararlıdır: başlık o adla yeniden
# yazılınca ya da ölçüt kayınca İLK gerçek ihlali sessizce yutar.
# Ölçüldü (evren 2187): eski ölçütte 60 girdinin 5'i ölüydü (2'sinin başlığı
# evrende hiç yoktu); özel ad ölçütüne geçince 5'i daha öldü (yalnız genel
# kelimeyle ötüyorlardı) → 10'u silindi. ⚠️ İz İKİ işlevde tutulur, çünkü
# ikisi de BILINEN_AYRI'yı okur: yalnız mükerrere bakan ilk sayım Şûrâ-yı
# Devlet ve Tomanbay'ı "ölü" saymıştı, oysa ikisi ÖNEK ölçütünde bastırıyor.
# Sayaç `main`de basılır.
_BILINEN_AYRI_KULLANILAN = set()


def _bilinen_ayri(cift):
    """`cift` istisnadaysa listedeki YÖNÜYLE döner, değilse None."""
    if cift in BILINEN_AYRI:
        return cift
    if cift[::-1] in BILINEN_AYRI:
        return cift[::-1]
    return None


MUKERRER_YER_AYIRT = True       # sınav için kapatılabilir (eski ölçütle kıyas)


def mukerrer_maddeler(O):
    """İki ölçüt: (1) başlık benzerliği + ±400 gün, (2) ortak kişi + ±3 gün."""
    S = sorted(O, key=lambda o: gn(o["t"]))
    bulunan = []
    for i in range(len(S)):
        gi = _gun_no(S[i]["t"])
        for j in range(i + 1, len(S)):
            fark = _gun_no(S[j]["t"]) - gi
            if fark > MUKERRER_GUN:
                break                       # sıralı: bundan sonrası daha da uzak
            # 🆕 22 Ekim 2026 (Emre onaylı): iki maddenin yer_id'si İKİSİNDE DE dolu ve FARKLIysa
            # çift mükerrer sayılmaz — farklı şehirdeki aynı-gün aynı-devir maddeleri (İskender,
            # Persepolis, 1118 Irak Selçuklu, 1204-04-13 Bizans→İznik/Latin, 1097 Haçlı) sahici
            # mükerrer değil. yer_id boş/aynıysa eski ölçüt aynen geçerli.
            _yer_farkli = False
            if MUKERRER_YER_AYIRT:
                _yi, _yj = S[i].get("yer_id"), S[j].get("yer_id")
                _yer_farkli = bool(_yi and _yj and _yi != _yj)
            istisna = _bilinen_ayri((S[i]["b"], S[j]["b"]))
            a, b = _kelimeler(S[i]["b"]), _kelimeler(S[j]["b"])
            oran = 0.0
            if a and b:
                ortak = len(a & b)
                oran = ortak / (len(a) + len(b) - ortak)
            olcut = None
            if oran >= MUKERRER_ESIK:
                olcut = "başlık"
            elif fark <= MUKERRER_KISI_GUN:
                ka, kb = _kisiler_kumesi(S[i]), _kisiler_kumesi(S[j])
                ortak = ka & kb
                if ortak:
                    # Kademe: aynı GÜN + (aynı kaynak | başlık benzerliği |
                    # üç ortak kişi) → kesin sayılır, ihlaldir. Gerekçe ve
                    # ölçüm KESIN_JACCARD'ın üstündeki blokta.
                    ayni_kaynak = (S[i].get("kaynak") or "\x00") == \
                                  (S[j].get("kaynak") or "\x01")
                    kesin = fark == 0 and (ayni_kaynak
                                           or oran >= KESIN_JACCARD
                                           or len(ortak) >= KESIN_ORTAK_KISI)
                    olcut = ("kişi!" if kesin else "kişi:") + \
                        ",".join(sorted(ortak)[:3])
            if olcut is None:
                continue
            if istisna:                     # çift ötüyordu, istisna BASTIRDI
                _BILINEN_AYRI_KULLANILAN.add(istisna)
                continue
            if _yer_farkli:                 # ölçüt çifti yakaladı ama yerler farklı: mükerrer DEĞİL
                continue                    # (istisna sayımı yukarıda eskisi gibi işlendi)
            bulunan.append((S[i]["t"][:4], oran, S[i], S[j], olcut))
    return bulunan

# ---------------- Ek denetim — dönem sağlığı ----------------
# Üç değişmezden biri DEĞİL; VERI-YAPISI.md'nin d/s/v kuralı: "Dönemler
# çakışmamalı, ters olmamalı, sıfır uzunlukta olmamalı." Tebriz'in sıfır
# uzunluklu dönemi (Çaldıran sonrası hiç Osmanlı görünmemesi) tam bu türden
# bir hataydı ve üç değişmez onu yakalayamazdı — biri o pencerede zaten
# sahipsizdi/kırılmasızdı diye değil, dönem baştan geçersizdi diye.
# ---------------- Ek denetim — KONUM (altıncı denetim) ----------------
# hatalar 2-3 oturumunun devir notu: denetim/MASKE-DISI-NOKTALAR.md
#
# Üç değişmez de VERİ TUTARLILIĞINA bakıyor; hiçbiri noktanın gerçekten KARADA
# olup olmadığına bakmıyor. Kara maskesinin dışında kalan nokta hiç toprak
# sahibi olamaz — peteği ada kuralı tarafından haklı olarak kesilir ve o
# yerleşimin BÜTÜN fetih/kayıp maddeleri haritada hiçbir değişim göstermez.
# Belirti sessizdir: denetim temiz raporlar, harita yanlış çizer.
#
# Yaşanmış: kullanıcı "Taman yarımadasının alınışı maddesinde haritada hiçbir
# değişiklik olmuyor, 1482" dedi. Tarih düzeltildi ama yarımada hâlâ 1475'te
# el değiştiriyordu; sebep Taman'ın 740 m açıkta kalmasıydı. Arama bütün kümeye
# yayılınca 36 nokta çıktı — Gelibolu dâhil (1354 fethi, 1366 kaybı, 1416 deniz
# savaşı: hiçbiri haritaya yansımıyordu). Hepsi en yakın kara hücresine
# kaydırıldı; en büyük sapma 1.39 km, yani normal yakınlaştırmada piksel altı.
#
# Maske uret_petek.py'nin kurduğunun BİREBİR aynısı olmalı: BOLGE kırpması,
# KARA_TOL sadeleştirmesi ve göl çıkarma kuralı (modern baraj gölleri hariç).
# Aksi hâlde araç ile motor farklı şey ölçer.
BEKLENEN_MASKE_DISI = 0
# 🔴 MASKE SABİTLERİ ELLE KOPYALANMAZ — MOTORUN KAYNAĞINDAN OKUNUR.
# Yukarıdaki yorumun kendisi sayıyor: maske motorunkiyle BİREBİR aynı olmalı
# ve bunu ÜÇ sabit belirliyor — BOLGE kırpması, KARA_TOL sadeleştirmesi,
# DOGAL_GOL kurtarma kümesi. Eskiden üçü de elle kopyaydı; motor tarafında
# biri değiştiği an buradaki kopya SESSİZCE çürür ve konum denetimi FARKLI
# bir maskeyle ölçerdi — denetim yeşil yanarken harita bozulur. Aynı hata
# denetle_kapsama.py'de yaşandı ve a6215ce'de kaynaktan okumaya çevrildi;
# desen oradan (denetle_kapsama.py:47-58) alındı. En sinsisi DOGAL_GOL:
# motora beşinci bir göl eklense kopya küme bilmezdi ve iki maske ayrışırdı.
# ⚠️ Ayrıştırma başarısızsa SESSİZCE eski değere düşülMEZ: ölçemeyen denetim
# temiz denetim değildir, SystemExit ile durulur.
_UP = os.path.join(KOK, "arac", "uret_petek.py")
try:
    _src = io.open(_UP, encoding="utf-8").read()
    # 🔴 BÖLGE ARTIK TEK DİKDÖRTGEN DEĞİL. Koşu 9'da pencere L şekline geçti:
    #   BOLGE = unary_union([box(-12,-11,146,82), box(-25,60,-12,82)])
    # Batı kenarı İzlanda için açıldı ama düz dikdörtgen olsaydı şeridin %77'si
    # Batı Afrika olacaktı: Timbuktu'nun d/v/s üçü de boş ⇒ Senegal-Gambiya-
    # Moritanya beyaz delik, Agadir `fas` taşıdığı için Kanarya Adaları Fas
    # boyanırdı (PETEK/NOKTA ölçtü). Çentik onu dışarıda bırakıyor.
    #
    # ⚠️ VE BURADA TEK KUTUYA İNDİRGEMEK YASAK: `box(*bounds)` çentiği de
    # kapsar ve konum denetimi Batı Afrika'daki bir noktaya "içeride" der —
    # yani ölçemediği için değil, YANLIŞ ÖLÇTÜĞÜ için hata yapar. Birleşim
    # kullanılıyor; kutu sayısı bir ise davranış eskisiyle birebir aynı.
    _satir = re.search(r"^BOLGE\s*=.*$", _src, re.M)
    if not _satir:
        raise ValueError("BOLGE satırı bulunamadı")
    _kutular = [tuple(map(float, b)) for b in re.findall(
        r"box\(\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*\)",
        _satir.group(0))]
    if not _kutular:
        raise ValueError("BOLGE satırında hiç box(...) yok")
    _m = re.search(r"^KARA_TOL\s*=\s*([0-9.eE+-]+)", _src, re.M)
    if not _m:
        raise ValueError("KARA_TOL satırı bulunamadı")
    _KARA_TOL = float(_m.group(1))
    _m = re.search(r"^DOGAL_GOL\s*=\s*(\{[^}]*\})", _src, re.M)
    if not _m:
        raise ValueError("DOGAL_GOL satırı bulunamadı")
    import ast
    _DOGAL_GOL = ast.literal_eval(_m.group(1))
    if not isinstance(_DOGAL_GOL, set):
        raise ValueError("DOGAL_GOL küme olarak ayrıştırılamadı")
except Exception as _e:
    raise SystemExit("!! Maske sabitleri uret_petek.py'den okunamadı (%s) — "
                     "konum denetimi ölçemez, düzeltilmeden "
                     "koşturulmamalı" % _e)


def konum_denetimi(Y):
    """Maske dışındaki noktaları (km, ad, lat, lon, en_yakın_lat, en_yakın_lon)
    olarak döker. shapely ya da veri-kaynak yoksa None."""
    try:
        from shapely.geometry import shape, box, Point
        from shapely.ops import unary_union, nearest_points
    except ImportError:
        return None
    kaynak = os.path.join(KOK, "veri-kaynak")
    kara_yol = os.path.join(kaynak, "ne_10m_land.geojson")
    if not os.path.exists(kara_yol):
        return None
    # L pencere: kutuların BİRLEŞİMİ (bkz. _kutular'ın yanındaki not — sınırlayıcı
    # dikdörtgene indirgemek çentiği kapsar ve yanlış "içeride" der).
    bolge = unary_union([box(*k) for k in _kutular])
    ne = json.load(io.open(kara_yol, encoding="utf-8"))
    kara = unary_union([shape(f["geometry"]).buffer(0).intersection(bolge)
                        for f in ne["features"]
                        if shape(f["geometry"]).envelope.intersects(bolge)])
    kara = kara.buffer(0).simplify(_KARA_TOL, preserve_topology=True).buffer(0)
    gol_yol = os.path.join(kaynak, "ne_10m_lakes.geojson")
    if os.path.exists(gol_yol):
        gs = []
        for f in json.load(io.open(gol_yol, encoding="utf-8"))["features"]:
            p = f["properties"]
            g = shape(f["geometry"]).buffer(0)
            if not (g.envelope.intersects(bolge) and g.area > 0.02):
                continue
            ad = p.get("name") or ""
            yil = p.get("year") or -99
            if (p.get("featurecla") == "Reservoir" and ad not in _DOGAL_GOL
                    and (yil >= 1900 or p.get("dam_name"))):
                continue                      # modern baraj gölü: kara sayılır
            g = g.intersection(bolge)
            if not g.is_empty:
                gs.append(g)
        # 🔴 TARİHÎ GÖLLER — motor bunları okuyor (uret_petek.py:314), denetim
        # OKUMUYORDU. PETEK/NOKTA maskeyi satır satır yeniden kurunca çıktı.
        # Eksik olan: `data/goller.js` → tarihî Aral, **80.522 km²**.
        # Natural Earth Aral'ı kuruma SONRASI üç artık parça olarak taşıyor;
        # 1281-1923 boyunca tek göldü. Motor farkı kapatıyor, denetim
        # kapatmıyordu ⇒ tarihî Aral'a konan bir nokta denetimden TEMİZ geçer,
        # motorda peteği SIFIRLANIRDI.
        # 📌 Bu, aynı ailenin ALTINCI hâli (PETEK/NOKTA'nın sayımı): eksik dosya
        # kümesi · eksik maske katmanı · eksik kutu · eskimiş bağlılık listesi ·
        # fazla sadeleştirme · **eksik göl katmanı**. Hepsi tek cümle:
        # *denetim, motorun sorduğu soruyu değil kendi sorduğu soruyu ölçüyor.*
        try:
            sys.path.insert(0, os.path.join(KOK, "arac"))
            import girdi as _girdi
            for _eg in _girdi.oku_goller(sessiz=True):
                _g = shape(_eg["geometry"]).buffer(0).intersection(bolge)
                if not _g.is_empty:
                    gs.append(_g)
        except Exception as _e:
            print("   ⚠️ tarihî göller okunamadı (%s) — maske motordan EKSİK" % _e)
        if gs:
            # ⚠️ SADELEŞTİRME MOTORLA AYNI OLMAK ZORUNDA (uret_petek.py:317).
            # 6 Ağustos'ta NOKTA EKLEME "motor sadeleştirmiyor, denetim
            # sadeleştiriyor" diye bir ayrışma bildirdi; ÖLÇÜLDÜ ve ayrışma
            # YOKTU — ikisi de simplify(0.01). Buradaki toleransı düşürmek
            # denetimi motordan KATI yapar: motorun sorunsuz boyadığı noktayı
            # ihlal ilan eder. Denetimin işi motoru tahmin etmek.
            goller = unary_union(gs).buffer(0).simplify(0.01, preserve_topology=True).buffer(0)
            kara = kara.difference(goller).buffer(0)
            # 🔴 AMA SINIRDA OLANI DA GÖSTER — hüküm değil, UYARI.
            # İnari vakası: eski nokta gerçek göl poligonunun 20 m İÇİNDEydi,
            # sadeleştirilmiş poligonun DIŞINDA. Yani motor da denetim de
            # "karada" der ve ikisi de haklıdır, ama nokta suyun üstündedir.
            # Sadeleştirme sonrası maske ile ham maske arasındaki 0,2°²lik
            # ince şerit tam bu vakaları saklıyor.
            _ham = unary_union(gs).buffer(0)
            _sinir = [y["ad"] for y in Y
                      if _ham.covers(Point(y["lon"], y["lat"]))
                      and not goller.covers(Point(y["lon"], y["lat"]))]
            if _sinir:
                print("   ⚠️ SINIRDA: %d nokta ham göl poligonunun içinde ama "
                      "sadeleştirilmişin dışında (ihlal DEĞİL, motor da böyle "
                      "görüyor — ama nokta suyun üstünde): %s"
                      % (len(_sinir), ", ".join(_sinir[:6])))
    # 🔴 ÖNERİLEN KOORDİNAT, KENDİ TESTİNİ GEÇMEK ZORUNDA.
    # 8 Ağustos 2026: bu denetim dört noktayı "dışarıda" dedi ve her biri için
    # "en yakın kara" koordinatı verdi. NOKTA GDASYA noktaları TAM oraya
    # taşıdı — ve denetim ÜÇÜNÜ YİNE reddetti, bu sefer "0,00 km dışarıda"
    # diye. Sebep `covers` değil (o zaten sınırı içerir), **yuvarlama**:
    # `nearest_points` kıyı çizgisinin ÜSTÜNDE bir nokta verir, dosyaya 4
    # ondalıkla (~11 m) yazılınca kıl payı dışarı düşer.
    # ⇒ Araç, uygulanınca kendi testini geçmeyen bir düzeltme öneriyordu —
    # yani "doğru teşhis, KULLANILAMAZ reçete". Öneri artık içeri doğru
    # kaydırılıyor ve **yazılacağı hassasiyette sınanıyor.**
    # 📌 Ve *"0,00 km dışarıda"* cümlesi kendi içinde çelişkilidir; bir aracın
    # ürettiği çelişkili cümle, ölçtüğü şeyin sınırına vardığının işaretidir.
    def _onerilen(p, ic):
        """Kara üzerinde, 4 ondalığa yuvarlandıktan SONRA da içeride kalan
        bir koordinat döndür. Bulunamazsa ham izdüşümü döndür (ve bunu
        çağıran ayırt edebilsin diye ikinci değer False olur)."""
        dx, dy = ic.x - p.x, ic.y - p.y
        u = (dx * dx + dy * dy) ** 0.5
        # nokta zaten kıyının üstündeyse yön yok — sekiz yöne bak
        yonler = ([(dx / u, dy / u)] if u > 1e-12 else
                  [(1, 0), (-1, 0), (0, 1), (0, -1),
                   (.7071, .7071), (-.7071, .7071), (.7071, -.7071), (-.7071, -.7071)])
        for pay in (0.0005, 0.001, 0.002, 0.005, 0.01, 0.02):   # ~55 m … ~2,2 km
            for ux, uy in yonler:
                q = Point(round(ic.x + ux * pay, 4), round(ic.y + uy * pay, 4))
                if kara.covers(q):
                    return q, True
        return ic, False

    # 🔴 İKİ AYRI KUSUR, TEK SATIRDA RAPORLANIYORDU — VE ÇARELERİ TERSTİR.
    # 8 Ağustos 2026, NOKTA EMİLME: altı nokta "kara maskesinin dışında" diye
    # bildirildi ve araç dördüne DE AYNI koordinatı önerdi (lat:-10,9995) —
    # yani Sofala'yı, Mozambik Adası'nı, Quelimane'yi ve Angoche'yi gerçek
    # yerlerinden YÜZLERCE KM uzağa taşıyacaktı. Oturum uygulamayı REDDETTİ
    # ve koordinatöre sordu; **doğru davranış buydu.**
    #
    # Sebep: `kara` zaten `bolge` ile KESİLİYOR (yukarıda). Yani pencerenin
    # dışındaki her yerde "kara" diye bir şey YOKTUR ve en yakın kara hep
    # pencerenin kenarı çıkar. Araç *"denize düşmüş nokta"* ile *"atlasın
    # penceresi burayı hiç kapsamıyor"*u aynı satırda söylüyordu.
    #
    #   KARA DIŞI     → nokta yanlış yerde   → ÇARE: koordinatı düzelt
    #   PENCERE DIŞI  → nokta DOĞRU yerde    → ÇARE: koordinata DOKUNMA;
    #                   pencere oraya açılana kadar bekleyen veridir
    #
    # ⚠️ Ve ikisini karıştırmanın bedeli tek yönlü değil: pencere dışı bir
    # noktayı "düzeltmek" DOĞRU veriyi BOZAR — ihlali kapatır, gerçeği siler.
    disarida, pencere_disi = [], []
    for y in Y:
        p = Point(y["lon"], y["lat"])
        if kara.covers(p):
            continue
        if not bolge.covers(p):
            ic, _ = nearest_points(bolge, p)
            km = 111.32 * ((ic.x - y["lon"]) ** 2 + (ic.y - y["lat"]) ** 2) ** 0.5
            pencere_disi.append((km, y["ad"], y["lat"], y["lon"]))
            continue
        ic, _ = nearest_points(kara, p)
        km = 111.32 * ((ic.x - y["lon"]) ** 2 + (ic.y - y["lat"]) ** 2) ** 0.5
        q, saglam = _onerilen(p, ic)
        disarida.append((km, y["ad"], y["lat"], y["lon"], q.y, q.x, saglam))
    disarida.sort(reverse=True)
    pencere_disi.sort(reverse=True)
    return disarida, pencere_disi


def donem_sagligi(Y):
    sifir, ters, cakisan_ayni, sd_ortusme, dv_ortusme = [], [], [], [], []

    def orusuyor(a, b):
        return gn(a["f"]) < gn(b["t"]) and gn(b["f"]) < gn(a["t"])

    for y in Y:
        # "isg" (işgal örtüsü, 043e911) BİLEREK burada: sıfır uzunluk, ters
        # dönem ve KENDİ İÇİNDE çakışma denetimleri örtü için de geçerli — iki
        # işgalci aynı yeri aynı anda işgal edemez. Ama aşağıdaki s×d/v ve d×v
        # çapraz örtüşme döngülerine GİRMEZ: örtünün altındaki de jure dönemle
        # çakışması kuralın ta kendisidir (bkz. denetle_statu.py D bölümü).
        kategoriler = {"d": y.get("d") or [], "s": y.get("s") or [],
                       "v": y.get("v") or [], "isg": y.get("isg") or []}
        for kat, donemler in kategoriler.items():
            for p in donemler:
                f, t = p.get("f"), p.get("t")
                if not f or not t:
                    continue
                if gn(f) == gn(t):
                    sifir.append((y["ad"], kat, f))
                elif gn(f) > gn(t):
                    ters.append((y["ad"], kat, f, t))
            gecerli = sorted((p for p in donemler if p.get("f") and p.get("t")), key=lambda p: gn(p["f"]))
            for i in range(len(gecerli) - 1):
                if orusuyor(gecerli[i], gecerli[i + 1]):
                    cakisan_ayni.append((y["ad"], kat, gecerli[i], gecerli[i + 1]))

        # s ile d/v çakışması İHLAL DEĞİL: uret_petek.py 551-554. satırlar bunu
        # kasıtlı kullanıyor — geniş bir yabancı egemenlik döneminin (s) içine
        # gömülü kısa bir Osmanlı fethi (d/v) deseni. Üretim, Osmanlı aktifken
        # o yerleşimi yabancı devletin gövdesinden açıkça dışlıyor
        # (`not _osm_aktif(...)`), yani d/v her zaman kazanır — tıpkı d×v için
        # VERI-YAPISI.md'de yazılı "tâbi kazanır" kuralı gibi, yalnız s'ye de
        # genelleşmiş hâli belgede yok. Bilgi olarak listelenir, ihlal sayılmaz.
        for sp in kategoriler["s"]:
            if not sp.get("f") or not sp.get("t"):
                continue
            for dp in kategoriler["d"] + kategoriler["v"]:
                if dp.get("f") and dp.get("t") and orusuyor(sp, dp):
                    sd_ortusme.append((y["ad"], sp, dp))

        # d ile v çakışması da VERI-YAPISI.md'de kasıtlı: "d ve v çakışırsa
        # tâbi kazanır (açık ton)". İhlal değil, yalnız bilgi.
        for dp in kategoriler["d"]:
            if not dp.get("f") or not dp.get("t"):
                continue
            for vp in kategoriler["v"]:
                if vp.get("f") and vp.get("t") and orusuyor(dp, vp):
                    dv_ortusme.append((y["ad"], dp, vp))

    return {"sifir": sifir, "ters": ters, "cakisan_ayni": cakisan_ayni,
            "sd_ortusme": sd_ortusme, "dv_ortusme": dv_ortusme}


# ---------------- Değişmez 8 — ŞEHİR BÖLGESİ ÜLKE SINIRINI AŞAMAZ ----------------
# Emre, H-0069 + H-0086 (27 Eylül 2026): *"bir şehrin sınırı ülke sınırını
# geçerek yabancı ülke topraklarına erişemez … genel kural olarak yazalım."*
# Kural `CLAUDE.md §3` Değişmez 8; vaka ve ölçüm `denetim/DEGISMEZ-0086.md`.
#
# 🔴 BU SORU MOTORUN ÇIKTISINI ÖLÇER, GİRDİYİ DEĞİL. Öteki değişmezler
#   `yerlesimler*.js`i okur; bu soru `devletler_harita.js` + `donemler.js` +
#   `bolgeler.js` gövdesini okur. ⇒ Veri değişikliğinin etkisi bu satıra
#   ancak BİR SONRAKİ KOŞUDAN SONRA yansır. Satır gövdenin damgasını basar.
#
# İKİ SORU, İKİ TAVAN — tek sayıya toplanırsa biri iner öbürü çıkar, tavan
# kıpırdamaz ve kayma görünmez:
#   8a PETEK × D HATTI  — gövde, o gün geçerli D hattını aşıp karşı yakaya
#                          ≥ D8_DERIN km uzanıyor mu. Kök: A katmanı (nokta).
#   8b BÖLGE × GÖVDE    — Osmanlı k1/k2 bölge poligonu kendi penceresinde
#                          yabancı gövdeye düşüyor mu. Kök: bölge üretimi.
#
# MUAFİYETLER — her biri gerekçesiyle, sessiz muafiyet YOK:
#   eksklav / deniz aşırı  hatta (≤ 1 km) DEĞMEYEN karşı parça sayılmaz:
#                          hattan kopuk toprak meşru olarak uzakta olabilir.
#   menderes               iki yanın şeridi ÇAKIŞAN yer atılır: nokta hangi
#                          yakada, hat geometrisinden karar verilemez.
#   `__BOSLUK__`           beyan, kusur değil (§3.5.1) — karşı taraf sayılmaz.
#   Osmanlı ↔ tâbi         8b'de `v` gövdesi yabancı SAYILMAZ (§3).
#   çöl / dolgu            gövdesi yoktur ⇒ hiçbir soruya girmez.
#   `isg:` işgal           YAPISAL: motor `isg:` OKUMAZ (girdi.py:177), gövde
#                          de jure'dur ⇒ işgal taşma üretemez.
D8_SERIT = 25.0      # km — hattın her iki yanında bakılan şerit
D8_DERIN = 5.0       # km — bu derinliğin altı petek/hat genelleştirme payı
D8_ALAN_8A = 5.0     # km² — 5 km'den derindeki taşma alanı en az bu kadar
D8_ALAN_8B = 50.0    # km² ve …
D8_ORAN_8B = 0.01    # … bölgenin en az %1'i
D8_DEGME = 1.0       # km — parçanın hatta değdiği sayılan uzaklık

# 🔴 TAVAN = BUGÜNKÜ ÖLÇÜM, ONAY DEĞİL (bkz. 3z, 4c). SIFIRLA GİRİLMEDİ:
#   ilk ölçüm 1611 + 83 buldu; sıfır tavan bütün yayını bloke ederdi.
#   Tavan bir DONDURMADIR — borç görünür kalır, ARTIŞI ihlaldir; iniş
#   "TAVAN GEVŞEK" uyarısı verir ve tavan da İNDİRİLİR.
# Ölçüldü: 27 Eylül 2026, DEGISMEZ-0086 · gövde = koşu 15
#   (devletler_harita.js 2026-09-25 20:55 · uret_petek c90fa6c8).
#   8a 1611 birim · 249 hatta · 479 (hat, gün) · 1022'si ≥ 24 km (şerit tavanı)
#   8b 83 (bölge, gün) · 54/80 bölgede
#   ayrı kova (bilgi): C/YOK hatlarında 985 · ölçülemeyen (hat, gün) 177
# ⚠️ BU SORU MOTOR ÇIKTISINI ÖLÇER ⇒ sayı KOŞUDAN KOŞUYA oynar. Yeni koşu
#   inince ilk iş bu satırı okumak: iniş = tavanı indir · artış = hangi
#   birimin yeni olduğu DEFTERDEN adıyla basılır (2t kalıbı).
#
# ─── 1 EKİM 2026 · KOŞU 19 (UMIT) · 1611 → 1517 ve 83 → 82 ───────────────────
# 🔴 VE ARADAKİ İKİ GÜN BU SORU HİÇ ÖLÇÜLMEDİ. `af0c78c6` (29 Eylül 10:54)
#   13 `d_sinirlar*.js` dosyasını paketlere gömdü; `_d8_d_dosyalari()` 0 dosya
#   döndürdü ⇒ `hatlar` boş ⇒ "0 birim (tavan 1611) ✓ · 0 (hat, gün) ölçüldü".
#   Koşu 18 ve 19 bu değişmezi BOŞ KÜMEYE karşı geçti. Çare `arac/paket_coz.py`
#   (`b18717ae`). Yakalayan: KOSU-UMIT, tek bir şüpheli sayıdan — tavan 1611
#   iken 0 ölçüm olmasının "temiz" değil "ölçülemedi" olduğunu söyledi.
#
# Ölçüm (gövde = koşu 19 · devletler_harita.js 2026-10-01 02:33 ·
#        uret_petek 8b6aaea5 · `paket_coz` yaması cherry-pick -n ile):
#   8a 1517 birim · 725 (hat, gün) ölçüldü        (27 Eyl: 1611 / 479)
#   8b   82 (bölge, gün)                          (27 Eyl: 83)
#   ayrı kova: C/YOK taşması 906 · ölçülemeyen (hat, gün) 175
# 📌 DİKKAT — iki sayı AYNI EVRENDE DEĞİL: 1611, 479 (hat, gün) üzerinden
#   ölçülmüştü; 1517 ise 725 üzerinden. Evren %51 BÜYÜDÜ (koşuya 21 yeni sınır
#   kaydı girdi) ve taşma buna RAĞMEN düştü. ESKİ YORUM burada "⇒ iyileşme gerçek,
#   ve 94 puanlık boşluğu bırakmak o iyileşmeyi geri gizlerdi" diyordu: 4 Ekim 2026'da
#   karşı-olgusal ölçümle DESTEKLENMEDİĞİ görüldü (aşağıdaki DÜZELTME). Sayının düşmesi
#   iyileşmeyi KANITLAMAZ; "94 puan" boşluğu gizlemek bir veri iyileşmesini gizlemek değildi.
#
# 🔴 DÜZELTME (4 Ekim 2026, LAB karşı-olgusal gövde — bu satırların KODA etkisi YOKTUR):
#   Ölçüldü (LAB, temiz ağaçta; her betiğin başında ve sonunda HEAD basılarak, bütün sayılar
#   ikinci koşuda BİREBİR aynı çıktı): eski gövde (koşu 15) `git cat-file` ile geri kurulup
#   bugünkü alet + bugünkü veri + ESKİ gövde koşturuldu → E1 = 1606 birim (defterle ortak
#   1602/1611 ⇒ yöntem doğrulandı).
#     kayıp  235 → 226'sı E1'de HÂLÂ VAR (GÖVDE farkı) · 9'u VERİ iyileşmesi
#     giren  154 → 154/154 GÖVDE · 0 veri
#   ⇒ iyileşmenin veri payı 235'te 9 birimdir; 226 kayıp ve 154 yeni taşmanın TAMAMI GÖVDE değişimidir.
#   D8 FİİLEN BİR MOTOR REGRESYON ÖLÇÜSÜDÜR: iki ayrı motorun çıktısını karşılaştırır.
#   ⇒ Bu tavan MOTOR ÇIKTISINA bağlıdır. Gövde (motor) değişen HER koşuda `--d8-defter-yaz` ile
#   defter ÜYELİKLE yeniden yazılmalı ve tavan aynı commit'te yeniden ölçülmelidir; yoksa kapanan ve
#   yeni açılan taşmalar SAYIDA TAKAS olur (sayı oynar, hangi birimin girip çıktığı görünmez) ve 8a/8b'nin
#   bir koşudan ötekine oynaması ARIZA sanılıp kök neden aranır. Oynaması beklenen davranıştır.
#   ⚠️ BULUNAMADI (LAB'ın kendi beyanı): denetle.py'nin o aralıktaki ~449 satırlık farkının D8 sayılarını
#   NİÇİN etkilemediği ölçülmedi. "Etkilemiyor" DENMEZ: bu aralıkta D8 kodu değişmemiş görünüyor,
#   DOĞRULANMADI.
#
# 🔴 BİR SONRAKİNE ŞART — "YENİ KAPSAM" ile tavan AYNI COMMIT'TE ayarlanır:
#   bu ölçümde defterde olmayan 2 hatta 4 birim var ve tavana KATILMADI.
#   `--d8-defter-yaz` onları evrene alırsa sayı 1517+4 = 1521 olur ve 1517
#   tavanı DOĞRU veride öter. ⇒ defter yazılacaksa aynı commit'te tavan
#   yeniden ölçülüp yazılır. Defteri yazıp tavana dokunmamak, tavanı
#   yükseltmekten daha sinsidir: ihlal gerçek görünür.
# ─────────────────────────────────────────────────────────────────────────────
# 🔴 4 EKİM 2026 — VERİ KOŞUSUNDAN SONRA YENİDEN ÖLÇÜLDÜ (prosedür yukarıda yazılı:
#   "defter yazılacaksa AYNI COMMIT'TE tavan yeniden ölçülüp yazılır").
#   Koşu: 4 Ekim 19:17 gövdesi · 4s 17dk · motor tuzu DEĞİŞMEDİ (git içeriğinde doğrulandı)
#   ⇒ VERİ koşusu, `§9.1` ihlali yok. Önceki tavan 1517/82 (27 Eylül gövdesi).
#   ÜYELİK KARŞILAŞTIRMASI (defter ÖNCE ↔ SONRA — net sayıya DEĞİL üyeye bakıldı):
#     hatlar (EVREN)  372 → 372   DEĞİŞMEDİ ⇒ yeni D hattı YOK, "YENİ KAPSAM" durumu YOK
#     a               1611 → 1582  net −29 · ORTAK 1562 · ÇIKAN 49 · GİREN 20
#                     ⇒ ÜYE HAREKETİ 69. Net −29 bunu SAKLIYORDU (LAB'ın dersi).
#     b                 83 → 84    net +1
#   GİREN 20 — hepsi SINIR-GÜNÜ kenar vakası, ADIYLA beyan (D253):
#     Münih ×6  (d1816-alm-ah-4 · d1844-alm-ah · d1878-de-ah · d1923-de-at — Alman/Avusturya hattı)
#     Třeboň (Wittingau) ×2 · České Budějovice (Budweis) ×2  (d1923-at-cs)
#     Norapat  (d1923-tr-sscb-ermenistan|1923-10-28)
#     Santa Rita del Cobre · Tubac · Yuma geçidi ×2  (d1923-us-mx-gadsden — 1854-06-30
#       GADSDEN'İN YÜRÜRLÜK GÜNÜ ve 1923-10-28) · Yuma geçidi ×2 (d1923-us-mx-kaliforniya)
#     8b GİREN: Bağdat|1917-03-10 (Bağdat 11 Mart 1917'de düştü — bir gün öncesi)
#               Tiflis|1735-08-11 (Gence Antlaşması)
#   ⚠️ BU BİR ONAY DEĞİL, DONDURMADIR. Giren 20 kalemin "gövde değişimi mi GERÇEK veri
#   aşımı mı" ayrımı ÖLÇÜLMEDİ — LAB'ın karşı-olgusal yöntemi (E1) bekliyor, görev
#   tahtada M-5786'da. Evrenin sabit kalması (372) ve 49 kalemin KAPANMASI gövde
#   çalkantısı lehine güçlü ipuçlarıdır ama KANIT DEĞİLDİR.
#   ⚠️ VE BİR AYRIŞMA: defter 1611 üye taşırken sabit 1517'ydi — ikisi aynı güne (27 Eylül)
#   ait olmasına rağmen EŞİT DEĞİLDİ. Sebebi ölçülmedi; ayrı kalem.
# ═══════════════════════════════════════════════════════════════════════════
# 🔴 5 EKİM 2026 — BERLİN A YAMASI SONRASI ÜYELİKLE YENİDEN ÖLÇÜLDÜ
#   Yama: denetim/PAKET-0076-BERLIN-1004.diff (A1 Köstendil · A2 İzdin · A3 Bosna×4 ·
#   A4 Sofya · A5 Niğbolu/Plevne/İhtiman · A6 Prevadi · A8 Silistre + H-0037 Romanya
#   15 nokta 1877-05-09 + 2 Değişmez 2 maddesi). İki yönde sınandı: sahiplik yama
#   sonrası 24/24 DOĞRU, yama öncesi 17/24 YANLIŞ.
#
#   ÜYELİK KARŞILAŞTIRMASI (defter ÖNCE ↔ SONRA — net sayıya DEĞİL ÜYEye bakıldı):
#     hatlar (EVREN)  372 → 372   hareket 0  ⇒ yeni D hattı YOK, "YENİ KAPSAM" durumu YOK
#     8a              1582 → 1584  net +2 · ORTAK 1581 · ÇIKAN 1 · GİREN 3 · HAREKET 4
#     8b                84 →   84  hareket 0
#
#   🔴 DÖRT HAREKETİN DÖRDÜ DE TEK HAT, TEK GÜN — g3-bg-ro-dobruca-p4 | 1913-08-09:
#     ÇIKAN  Silistre          ← yamanın A8 kalemi TAM BU NOKTAYI düzeltti
#     GİREN  Buzău · Bükreş · Yergöğü (Giurgiu)   (üçü de `sag` yaka)
#   ⇒ Sebep zinciri kapalı: A8 Silistre'nin sahipliğini düzeltti, Silistre hattı aşmaktan
#     ÇIKTI, ama aynı düzeltme Dobruca hattı çevresindeki taraf atamasını kaydırdı ve üç
#     Romanya şehrinin peteği karşı yakaya ≥5 km uzanmış göründü. 1913-08-09 = Bükreş
#     Antlaşması (II. Balkan Harbi, Güney Dobruca Romanya'ya geçiyor).
#
#   ⚠️ BU BİR ONAY DEĞİL, DONDURMADIR.
#   🔴 AMA "gövde çalkantısı mı GERÇEK aşım mı" sorusu ARTIK ÖLÇÜLDÜ (PAKET-0076-DOBRUCA-1004,
#   rapor §8) ve cevap ÜÇÜNCÜ bir şık: **ESKİ TAŞMANIN YENİDEN ADLANDIRILMASI.**
#     8a, taşan parçayı o gün KARŞI tarafa ait EN YAKIN noktaya atfeder
#     (`agac(karsi_ad, gun)` · `query_nearest`). A8 kalemi Silistre'nin Romen devrini
#     05-30 → 08-10'a çekti ⇒ 1913-08-09'da Silistre artık BULGAR ⇒ aynı taşan parça
#     en yakın ROMEN noktalarına (Buzău · Bükreş · Yergöğü) düştü. ÇIKAN 1 + GİREN 3 = +2.
#     Geometri hâlâ koşu 19'un (Silistre'yi 05-30'dan Romen sayan) çıktısıdır.
#   ⇒ Yani +2 yeni bir toprak kusuru DEĞİL, aynı kusurun yeni adresi.
#
#   📌 ÖNGÖRÜ — KOŞUDAN ÖNCE YAZILDI (işçi yazdı, koşu sınayacak):
#     tam inşa koşusunda Romanya gövdesi 1913-08-09'da Silistre'yi KAPSAMAYACAK ⇒
#     bu 3 üye DÜŞER; `g3-bg-ro-dobruca-p4|1913-08-09|sag|Köstence` (gerçek noktasızlık)
#     KALIR. Koşudan sonra bu satır okunacak: öngörü tutmazsa teşhis yanlıştır.
#
#   🔴 KÖK SEBEP DE ÖLÇÜLDÜ — çare kaynak değil NOKTA YOĞUNLUĞU:
#     Güney Dobruca'nın İÇİNDE yerleşim noktası: **0**. Bulgar yakasında tek nokta
#     Silistre ve hattın UCUNDA (0,0 km); sonraki Bulgar noktası Varna 67,0 km ·
#     Prevadi 88,8 · Şumnu 90,5. Romen yakasında Köstence 48,3 km, sonra Buzău 119,6.
#     ⇒ Hattın 48 km içinde İKİ YAKADA DA nokta yok (§2: noktası olmayan bölge en yakın
#     peteğe emilir). Gereken noktalar (Dobriç · Balçık · Tutrakan · Mangalya) Dobruca
#     zinciri kararına bağlı — nokta işi ile kaynak işi TEK İŞ.
#   🔴 VE İKİNCİ BİR BAĞIMSIZ SİNYAL AYNI HATTA İŞARET ETTİ: PAKET-0076-TASNIF, kaynak
#   tarafından "DOBRUCA DESENİ ÇELİŞKİSİ" buldu — komşu kayıtların zinciri KAYNAKSIZ ve
#   TDV 1390-93/1402-18 Eflak diyor. Biri geometriden, biri kaynaktan, ikisi aynı hatta.
#   Görev verildi: hattın GÜNEY yakasında (Bulgaristan tarafı) yerleşim noktası var mı,
#   kaç tane, en yakını kaç km — çare kaynak değil NOKTA YOĞUNLUĞU olabilir (§2: noktası
#   olmayan bölge en yakın peteğe emilir).
# ═══════════════════════════════════════════════════════════════════════════
# ═══════════════════════════════════════════════════════════════════════════
# 🔴 5 EKİM 2026 — DOBRİÇ NOKTASI İNDİ: 1584 → 1585 · GİREN 1 · ÇIKAN 0
#   Yama: denetim/PAKET-0076-DOBRIC-1004.diff — Güney Dobruca'nın İLK iç noktası
#   (Hacıoğlupazarcığı / Dobrich, TDV `hacioglupazarcigi`, Kiel).
#
#   ÜYELİK (aracın kendi `8a YENİ` satırı + aritmetik: defter 1584 · bugün 1585 · YENİ 1):
#     GİREN  g3-bg-ro-dobruca-p4|1908-10-05|sol|Hacıoğlupazarcığı (Dobrich)
#     ÇIKAN  0
#
#   🔴 VE BU, SİLİSTRE VAKASINDAN FARKLI BİR SINIF. Orada ÇIKAN 1 + GİREN 3 vardı:
#   aynı taşan parça yeni adrese atfedilmişti (YENİDEN ADLANDIRMA). Burada ÇIKAN 0 —
#   kimse yerini bırakmadı. ⇒ Nokta taşmayı YARATMADI, **GÖRÜNÜR KILDI**.
#   Sebep ölçülmüştü (PAKET-0076-DOBRUCA-1004 §8): Güney Dobruca'nın İÇİNDE nokta 0,
#   Bulgar yakasında en yakın nokta Varna 67,0 km. 8a taşan parçayı karşı yakanın EN YAKIN
#   noktasına atfeder; atfedilecek nokta olmayınca o taşma HİÇ SAYILMIYORDU.
#   ⇒ Tavanın +1'i bir GERİLEME değil, bir KÖRLÜĞÜN KAPANMASI.
#
#   📌 Ve asıl kusur DURUYOR: Romen yakasında Köstence 48,3 km uzakta, yani hattın
#   48 km'sinde hâlâ karşı nokta yok. `sag|Köstence` üyesi bu yüzden listede.
#   Kalan noktalar (Balçık · Tutrakan · Mangalya) F6/Dobrotiç kararına bağlı.
#   ⚠️ Gövde hâlâ 2026-10-04 19:17 koşusunun çıktısı; Dobriç henüz gövdede YOK.
#     Tam inşadan sonra bu üye yeniden ölçülecek — düşebilir de, kalabilir de.
# ═══════════════════════════════════════════════════════════════════════════
BEKLENEN_D8A = 2362  # 18 ARALIK 2026 (KASA 11. demet): 2302 -> 2362 (+60; defterde giren 60, kapanan 0). Kaynak: umit-hat-1217c (16 kayit, 13 hat, gun kaynagi tam okuma): u17-lao-tha, u17-idn-tls, u17-kongo-zambiya, u17-idn-mys, u17-chn-mmr, u17-cezayir-fas, u17-burkina-mali, u17-cezayir-tunus, u17-eritre-sudan vb. Tavan acildi (Emre 1 Kasim), KASA raporlar.
BEKLENEN_D8A_ONCE_2302 = 2302  # 18 ARALIK 2026 (KASA 10. demet): 2222 -> 2302 (+80; defterde giren 80, kapanan 0). Kaynak: emrelic-hat-1218b parti d,e (25 kaynakli hat kaydi): k18-ukrayna-rusya, k18-bulgaristan-romanya, k18-letonya-rusya, k18-belcika-almanya, k18-hirvatistan-sirbistan, k18-israil-urdun. Tavan acildi (Emre 1 Kasim), KASA raporlar.
BEKLENEN_D8A_ONCE_2222 = 2222  # 18 ARALIK 2026 (KASA 9. demet): 2019 -> 2222 (+203; defterde giren 223, kapanan 18). Kaynak: post-it #216 yeni Italya hatlari (it-*, itd-*; 1797-2000, Rapallo, Av-1866, Fransa-Italya 1861/1947 ve komsu hatlar); motor govdesi eski, duzeltme sonraki kosudan sonra gorunur. Tavan acildi (Emre 1 Kasim), KASA raporlar.
BEKLENEN_D8A_ONCE_2019 = 2019  # 18 ARALIK 2026 (KASA 3. demet): 2017 -> 2019 (+2; yeni noktalar post-it #269/#270, d1923-be-fr Arlon ve d2000-de-lu Vianden). Tavan acildi (Emre 1 Kasim), KASA raporlar.
BEKLENEN_D8A_ONCE_2017 = 2017  # 18 ARALIK 2026 (KASA 2. demet): 2013 -> 2017 (+4). Kaynak: yeni yerlesim noktalari (post-it #257/#259/#263) ve #268 Cezayir-Fas hatti; defterde d2000-ge-az, d2000-tm-af, s9-sscb-af-1981, cezayir-fas-1972. Tavan acildi (Emre 1 Kasim), KASA raporlar.
BEKLENEN_D8A_ONCE_2013 = 2013  # 18 ARALIK 2026 (KASA gece demeti): 1987 -> 2013 (+26; defterde giren 26, kapanan 0). Giren: h18-tr-gurcistan 10, k18-yugoslavya-yunanistan 8, k18-kongo-zambiya 6, k18-isvicre-liechtenstein 2 (yeni hatlar, motor govdesi eski). Tavan acildi (Emre 1 Kasim), KASA raporlar.
BEKLENEN_D8A_ONCE_1987 = 1987  # 17 ARALIK 2026 (KASA sinir demeti): 1899 -> 1987 (+88; defterde giren 88, kapanan 0). Giren 18 yeni hat: d_sinirlar_devam1217 + devam1217b 78 birim, _2000 6 (LI), _1914 4 (Angola-GB Afrikasi). Yeni hat kayitlari 8a evrenine ilk kez girdi (--d8-defter-yaz + --d8-kor-defter-yaz); motor govdesi eski (uret_petek 7e30df31), sonraki tam kosu duzeltir. Tavan acildi (Emre 1 Kasim: tavan onayi sorulmaz), KASA raporlar.
BEKLENEN_D8A_ONCE_1899 = 1899  # 17 ARALIK 2026 (KASA P11): 1745 -> 1899 (+154; defterde giren 154, kapanan 0). Giren: d_sinirlar_kesit1217 124, _erken_avrupa 26, _erken_osmanli 4. Yeni hat kayitlari 8a evrenine ilk kez girdi; motor govdesi eski (uret_petek 7e30df31), sonraki tam kosu duzeltir. Tavan acildi (Emre 1 Kasim: tavan onayi sorulmaz), KASA raporlar.
BEKLENEN_D8A_ONCE_1745 = 1745  # 17 ARALIK 2026 (KASA P10): 1274 -> 1745 (+471 net; defterde giren 513, kapanan 42). Giren: d_sinirlar_afrika_modern 419, _amerika2 48, _erken_avrupa 27, _erken_asya2 17, _elle1217 2. Yeni hatlar 8a evrenine ilk kez girdi (--d8-defter-yaz + --d8-kor-defter-yaz); motor govdesi eski (uret_petek 7e30df31), sonraki tam kosu duzeltir. Tavan acildi (Emre 1 Kasim: tavan onayi sorulmaz), KASA raporlar.
BEKLENEN_D8A_ONCE_1274 = 1274  # 17 ARALIK 2026 (KASA P8): 1163 -> 1274 (+111): mac-hat-bagla-1216 + hat-ciz-1216 (45 hat kaydi; 22 yeni hat / 88 birim defterde yoktu) --d8-defter-yaz + --d8-kor-defter-yaz ile 8a evrenine ILK KEZ girdi (olcum: 2692 (hat,gun), onceki 2500); hatlar yeni, motor govdesi eski (uret_petek 7e30df31) -> duvarsiz uretilmis petekler bu hatlari asiyor; sonraki tam kosu duzeltir. Tavan acildi (Emre 1 Kasim: tavan onayi sorulmaz), KASA raporlar.
BEKLENEN_D8A_ONCE_1163 = 1163  # 16 ARALIK 2026 (KOSU 1216 inisi): 2751 -> 1159 (IYILESME: 1215i kesit dosyalari motora yansidi) -> 1163 (+4): kosu taban commit'i 9367e5a62 ile inis rebase'i 367943d07 arasinda d_sinirlar/yerlesimler/arac DEGISMEDI; tek veri farki yeni-dunya-duzelt-1216-3r2 (gun duzeltmeleri) — KAYNAK KESIN OLCULMEDI, olasi neden o. Tavan acildi (Emre 1 Kasim: tavan onayi sorulmaz), KASA raporlar.
BEKLENEN_D8A_1215I_NOT = None  # 15 ARALIK 2026 (KASA kapisi, 1215i): 1183 -> 2751. Kaynak: 1215i 18 harita-geri kesit dosyasini
#   (d_sinirlar_1890…1990 + 1960gb/1965gb) index.html'e bagladi; hatlari 8a evrenine ILK KEZ girdi. --d8-defter-yaz +
#   --d8-kor-defter-yaz ayni commit'te: 'a' 1183 -> 2751 (giren 1568, kapanan 0: d1950 868, d1938 218, d1965 166,
#   d1895 44, d1910 43, d1960 40, d1990 30, d1970 28, d1980 24, d1898 22, d1925 20, d1905 18 ...), hat evreni
#   567 -> 1249, korluk defteri 158 -> 570 uye. Yine ESKI govde (uret_petek 7e30df31). 8b/8k/8m ve diger degismezler temiz.
#   ⇒ GECICI: MOTOR_SINIR_KISIT kosusundan sonra yeniden olculup INDIRILMELI.
BEKLENEN_D8A_1215H_NOT = None  # 15 ARALIK 2026 (KASA kapisi, 1215h): 294 -> 1183. Kaynak: 1215h'nin yeni/uzatilan D hatlari
#   (harita-2000 Dalga 1-3 d2000 hatlari, harita-geri D8-D12 kesitleri, 1923 uclari uzatilan d1923 hatlari) motorun
#   ESKI govdesine (uret_petek 7e30df31, bu hatlar duvar olmadan uretilmis) karsi olculuyor. --d8-defter-yaz +
#   --d8-kor-defter-yaz ayni commit'te: 'a' uyeligi 283 -> 1183 (giren 923: 2000'ler 728, 1920'ler 191, 1890'lar 2,
#   1910'lar 2; kapanan 23), hat evreni 409 -> 567, korluk defteri 158 uye. Diger tum degismezler temiz.
#   ⇒ GECICI: MOTOR_SINIR_KISIT kosusundan sonra yeniden olculup INDIRILMELI (harita oturumlari D8'i olcemedi).
#   Onceki: 294 (11 ARALIK 2026, KASA kapisi, ayni inis)
BEKLENEN_D8A_ONCEKI_NOT = None  # 11 ARALIK 2026 (KASA kapisi, ayni inis): 290 -> 294. Olcum (KASA, shapely 2.1.2 / GEOS 3.13.1): defterdeki 283 birimin 283'u duruyor, kapanan 0, yeni 11 = asagidaki 11 birimin AYNISI; KASA'da baska gerileme yok. Mac 4 eski birimi saymadi; NEDENI BULUNAMADI (esige yakinlik degil: en yakin eski birim 7,1 km, esik 5). ONCEKI: 10 ARALIK 2026 (MacAir, kosu-1210-032345 inisi): 283 -> 290. Olcum: tam denetle 8a 290; defterde olmayan 11 yeni birim: Luksemburg 7 (d1890-de-lu-lorraine 2, d1918-fr-lu-lorraine-isgal 2, d1923-fr-lu-lorraine 2... ucu de sag yaka), Vidin 1 (d1923-bg-shs-1), Locarno 2 (d1923-it-ch), Kuveyt 2 (d1923-necid-kuveyt-bati). Sebep: yeni motor soyu (225de1a30: merkez kurali istisnasi, SINIR-KISIT hat hat) + Yol B dolgu; veri degil motor ciktisi. ONCEKI: 15 KASIM 2026 (KASA, KOSU 38 inisi, ikinci olcum: evren defteri --d8-defter-yaz ile yeniden yazildi, 8m YENI KAPSAM 2 hat 6 birim evrene alindi: 277 -> 283; tam denetle 8a 283, 8k defter 109 uye ✓). ILK OLCUM: "Tavan onayi sorulmaz" + sonradan rapor): 270 -> 277 (+7) = KOSU 38 tam insa (taban 092b3b669); olcum: iniş birleşimi tam denetle 277 (HAVVA tabanda 277). YENI birimler yine Tirol/Vorarlberg hat ailesi (d1816-alm-ah-1/-4: Bregenz, Innsbruck, Salzburg) + d1856-ru-bg-prut-kuzey; Voronoi komsuluk etkisi, kok neden olculmedi. 8k defterine d1751-osm-zend-kerden eklendi. ONCEKI: 14 KASIM 2026 (KASA batch 17, tam denetle olcumu): 273 -> 270 · ONCESI: 8 KASIM 2026 (HAVVA, KOSU 35 inisi, "Tavan onayi sorulmaz" + sonradan rapor): 269 -> 273 (+4) = KOSU 35 tam insa (taban 57af6004e, tuz ef3d49e7c2d9 KOSU 34 ile ayni; motor ayni, fark veri). Olcum: kosu34 ve kosu35 agaclarinda denetle --ayrinti birim farki: YENI Ganzi+Livingstone (d1890-becuanaland-almanya-swa), Nalut+Bin Gerdan (d1910-libya-tunus-osmanli), Katima Mulilo (d1915-namrod); DUSEN Rundu, Tsabong. Livingstone noktasi 79e86095e (FAZ 2 dalga 13) ile eklendi, otekiler komsu petek kaymasi. KOSU 34 SICRAMASININ KOK NEDENI (173 -> 269) OLCULDU: YENI Afrika birimlerinin sahipleri (ingiliz-nijerya 28, fransiz-bati-afrika 25, ingiliz-becuanaland 13, fransiz-ekvator-afrikasi 13, portekiz-mozambik 8, ingiliz-kuzey-rodezya 4, ingiliz-nyasaland 4 ...) c1d7e59ba BOYALAR'inda YOKTU, RENK-1105 partisiyle (fc555104d, 70 yeni anahtar) eklendi => govdeleri ilk kez cizildi, tasmalari ilk kez OLCULDU; geometrik gerileme degil, olcum kapsami genisledi (hat kayitlari degismedi; hat yakinindaki 135 yerlesimin 5'ine yalniz kaynak metniyle dokunuldu). 8k korluk defteri KOSU 35 olcumuyle yeniden yazildi (114 -> 108 uye; YENI d1923-mozambik-svaziland 1923-10-28). ONCEKI: 6 KASIM 2026 (HAVVA, KOSU 34 inisi, CLAUDE.md "Tavan onayi sorulmaz" + sonradan rapor): 173 -> 269 (+96) = KOSU 34 tam insa (taban 7acb10c1e, tuz ef3d49e7c2d9; uret_petek 318f5183 KOSU 33 ile ayni, degisen motor dosyasi yalniz renkler.py; fark veri). Olcum: kosu34 agaci hem kendi tabaninda hem origin/main uzerine rebase halinde denetle --ayrinti 8a 269, YENI liste ikisinde birebir ayni (152 birim) => asim main'in sonraki 990 commit'inden degil KOSU 34 girdisinden. 152 YENI birimin 110'u Afrika somurge hatlari (d1923-nijer-nijerya 15, d1923-becuanaland-guney-afrika 13, d1923-nijerya-kamerun-milner-simon 10, d1923-malavi-mozambik 10, d1919-nijerya-kamerun-milner-oncesi 8...). Kok neden kayit bazinda OLCULMEDI; girdi farkinda yerlesimler_afrika/afrika2/h2_afrika degisti. 8k korluk defterine 12 (hat,gun) eklendi (6 hat: d1885-nijerya-kamerun-genel, d1890-becuanaland-almanya-swa, d1890-namrod-almanya-swa, d1913-nijerya-kamerun-almanya, d1915-namrod-guneyafrika-isgal, d1923-libya-cezayir-gadames). ONCEKI: 5 KASIM 2026 (HAVVA, KOSU 33 inisi, CLAUDE.md "Tavan onayi sorulmaz" + sonradan rapor): 172 -> 173 (+1) = KOSU 33 tam insa (taban 01d545bdb, tuz 3808bacb3a46 KOSU 32 ile ayni; motor degismedi, fark veri). Olcum: kosu33 agaci origin/main c0d4deaa6 uzerine rebase, denetle 8a 173; 8m YENI KAPSAM 1 hat 2 birim (tavana katilmadi), YENI birimler yine Tirol/Salzburg/Bregenz/Innsbruck/Lienz hat ailesi (d1816-alm-ah-*, d1844-alm-ah, d1866-it-hab-karn, d1878-de-ah); +1'in kendi birimi --ayrinti ile ayrica olculmedi. ONCEKI: 2 KASIM 2026 (HAVVA, iyilesme yonunde): 182 -> 172 (-10) = KOSU 32 tam insa (taban 58190fb50, renkler.py tuzu); olcum: kosu32 agaci origin/main 14eccbb66 uzerine rebase, denetle --d8-kor-defter-yaz. ONCEKI: 1 KASIM 2026 (Emre onayi, sohbette: "Evet, onayliyorum"): 180 -> 182 (+2) = KOSU 31 tam insa (KUR-DEVIR + KUSATMA-BILESEN + TOHUM-YAKA yamalari); yeni birimler yine Tirol/Salzburg/Bregenz/Innsbruck/Lienz hatlari. 8k korluk defterine 4 (hat,gun) eklendi (d1923-iq-necd-tarafsiz-guney, dg3-ch-baden-obersee). KOSU 30 notu: 25 EKIM 2026 (Emre onayi, sohbette: "8a tavanini 180'e cikar"): 154 -> 180 (+26) = KOSU 30 tam insa (uret_petek 7a935c02, ~1000 yeni zincir/madde + 110 boya): D hattini asan sehir petekleri artti; 15 YENI birim Tirol/Salzburg/Vorarlberg (Bregenz, Innsbruck, Salzburg, Lienz; d1816-alm-ah, d1844-alm-ah, d1866-it-hab-karn, d1878-de-ah). Veri bu sehirlere dokunmadi: Voronoi komsuluk etkisi, kok neden BULUNAMADI. KOSU 29 notu: 22 EKIM 2026 (Emre onayi, sohbette: "tavani 154'e cikar"): 153 -> 154 (+1 net; 4 YENI birim: Canad 1921, Como 1815/1859/1861 [dg4-*-ch-lombardiya]; KOSU 29 tam insa: MO katmani + KISTAK KOPRUSU + YAKA KILIDI ilk kez devrede; hipotez, nedeni ayrica olculmedi; olcum: KOSU 29 sonrasi denetle, taban 3b50f605a). ONCEKI: 19 EKIM 2026 (Emre onayi, tavan iyilesmesi 156 -> 153; olcum: KOSU 28 sonrasi denetle). ONCEKI: 17 Ekim 2026: 981 → 156, KOŞU 27 (sınır kısıtı ilk tam koşu; defter KOŞU 27 gövdesinde yeniden yazıldı, 37 YENİ KAPSAM birimi evrene alındı) · ÖNCEKİ 15 Ekim 2026 (üçüncü): 1108 → 981, Emre onayı — eşik hattın beyanlı belirsizliğini okur (D8_DERIN + kesinlik_km; null ⇒ 0). 127 birim hattın kendi payı içindeydi. Aynı gövde (KOŞU 25) · ÖNCEKİ 15 Ekim 2026 (ikinci): 1508 → 1108, Emre onayı — BİRİM TANIMI DEĞİŞTİ: (hat, gün, yan, en yakın yer) → (hat, gün, yan, taşma PARÇASI). Aynı gövde (KOŞU 25) eski ölçütle 1508, yeni ölçütle 1108; KUTU-H5 öncesi veride (59bc89d71) de 1108 ⇒ sayı artık nokta yoğunluğundan bağımsız. Defter aynı commit'te yeni anahtarlarla yazıldı, hat evreni AYNI. Sınav: denetim/ARAC-D8A-YOGUNLUK-SINAV-1015.py · ÖNCEKİ 15 Ekim 2026: 1505 → 1508, Emre onayı (KOŞU 25 gövdesi, taban b0b48774 + KUTU-H5-1015 308429b12 rebase). Taşma GEOMETRİSİ değişmedi: H5 aynı şeritlere yeni noktalar ekledi (Cortina, Locarno, Enschede, Subotica), birim = (hat, gün, yan, EN YAKIN yer) olduğundan aynı taşma daha çok ada bölündü. Sayım kusuru ayrıca düzeltilecek · ÖNCEKİ 13 Ekim: 1508 → 1505 (denetle.py ölçümü, origin/main 122ae588d; Emre tavan onayı) · 1568 → 1508, 6 Ekim 2026 (§3.4③ iyileşme; koordinatör kararı, UMIT ölçtü+yazdı).
#   🔴 ŞERH: bu sayı MAIN'İN gövdesine aittir (gövde 2026-10-04 11:37 · uret_petek 8b6aaea5,
#   makine/umit 47290f11'de ölçüldü). KOŞU 20 geometrisi yayınlanırsa (SABAH ⑳, Emre)
#   YENİDEN ölçülür — HAVVA aynı soruyu koşu gövdesinde başka sayıyla ölçtü. Aynı araç,
#   iki gövde, iki cevap. EMRELIC'te D8 ÖLÇÜLEMİYOR (yerel gövde uyuşmuyor).
# 1574 → 1568, 5 Ekim 2026 (ÜÇÜNCÜ kusur: `d1816-alm-ah-2`).
#   LAB-D8-UYE-1005, ikinci teslim. `sol_taraf` "habsburg" → "almanya" (iki kopya:
#   d_sinirlar_avrupa_orta.js:164 + paket_28.js:1226). at-cs ile AYNI DESEN ve aynı
#   kanıt türü: KARDEŞ HATLAR. `alm-ah-3` ve `-4` aynı taraflar/aynı tarihlerle
#   "almanya" diyor, yalnız `-2` "habsburg" diyordu. Ek ölçüm: hat güneye akıyor,
#   sol = doğu = Bavyera; 0,5-2 km sondada SOL 19/19 DEU · SAĞ 60/60 AUT; Habsburg
#   noktaları SAĞ yakada.
#   DÜŞEN 6, GİREN 0 — hepsi "kendi toprağı" (km≈25): 1816-05-01 ve 1844-01-29 ×
#   sag: Bregenz 492 km² · Feldkirch 212 · Landeck 180. Başka hat oynamadı.
#   📌 İki ters hattın ikisi de kardeşiyle çelişiyordu ⇒ "kardeş hat sınavı" artık
#      bir YÖNTEM: aynı sınırın ardışık parçaları ters yaka söylüyorsa biri yanlıştır,
#      ve bu dışarıdan veri GEREKTİRMEZ.
#
# ÖNCEKİ İKİ KUSUR (1585 → 1574), aynı gün:
#   ① `d1923-at-cs` sol_taraf TERS'ti. 1584 → 1578.
#      DÜŞEN 16 (hattın BÜTÜN üyeleri, hepsi km≈25 = kendi toprağı): 1920-07-16 ve
#      1923-10-28 × [sağ: Freistadt · Gmünd · Linz · Viyana | sol: Bratislava · Brno ·
#      Třeboň · České Budějovice]  —  GİREN 10 (hattın GİZLEDİĞİ gerçek taşmalar):
#      Gmünd AT→ÇS 24,9 km/1020 km² · Freistadt 16,1/400 · Linz 10,2/120 ·
#      Brno ÇS→AT 10,3/132 · Bratislava 12,5/64 (iki gün).
#      🔴 NET −6, ama ÜYELİK 26 kişi oynadı: net sayı hareketi GİZLER.
#   ② BOŞ `sol_taraf` artık ölçülemedi (yukarıda ~4713). 1578 → 1574.
#      6 hat `atlanan`a düştü ADIYLA: d1923-ca-us-bati-1 · d1923-ir-hind-BILINMIYOR ·
#      d1923-necid-kuveyt-tarafsiz-bati · d1923-necid-kuveyt-tarafsiz-guney-C ·
#      d1923-us-cu-guantanamo-2 · g4-bna-us-bati-1 (körlük defterine yazıldı).
#      ⚠️ LAB "evrende 3" demişti; ÖLÇÜM 6 çıktı — işçinin sayısı kabul edilmeden ölçüldü.
#
# ⚠️ VE BU SAYI BUGÜN BAYAT BİR GÖVDEYE KARŞI ÖLÇÜLÜYOR: `denetle.py:4547` Değişmez 8
#   için `data/donemler.js`i okur; o dosya `.gitignore:42`de, YEREL bir koşu
#   artefaktı (4 Ekim, r11195) ve SİTE onu yüklemiyor (site `donemler_on`+`donemler_ust`
#   yüklüyor, bugün KOŞU 19'a döndürüldü). ⇒ 1568 bir ONAY değil, bayat bir referansa
#   karşı alınmış bir FOTOĞRAF. Tam inşa koşusundan sonra üçü birden (8a/8b/8m)
#   yeniden ölçülecek. Aynı sebeple `8b` bugün 121 diyor (tavan 84) — bu bir İHLAL
#   DEĞİL ÖLÇÜLEMEZLİK: 1 Ekim'in `bolgeler.js`i 4 Ekim'in `donemler.js`iyle
#   kıyaslanıyor. KANIT: KOŞU 19'un kendi kaydı (`denetim/DEGISMEZ-KOSU19-UMIT.log`,
#   UMIT) **8a 1517 · 8b 82 · SONUÇ temiz** diyor.
#   ① `d1923-at-cs` sol_taraf TERS'ti (LAB-D8-UYE-1005). 1584 → 1578.
#      DÜŞEN 16 (hattın BÜTÜN üyeleri, hepsi km≈25 = kendi toprağı): 1920-07-16 ve
#      1923-10-28 × [sağ: Freistadt · Gmünd · Linz · Viyana | sol: Bratislava · Brno ·
#      Třeboň · České Budějovice]  —  GİREN 10 (hattın GİZLEDİĞİ gerçek taşmalar):
#      Gmünd AT→ÇS 24,9 km/1020 km² · Freistadt 16,1/400 · Linz 10,2/120 ·
#      Brno ÇS→AT 10,3/132 · Bratislava 12,5/64 (iki gün).
#      🔴 NET −6, ama ÜYELİK 26 kişi oynadı: net sayı hareketi GİZLER.
#   ② BOŞ `sol_taraf` artık ölçülemedi (yukarıda ~4713). 1578 → 1574.
#      6 hat `atlanan`a düştü ADIYLA: d1923-ca-us-bati-1 · d1923-ir-hind-BILINMIYOR ·
#      d1923-necid-kuveyt-tarafsiz-bati · d1923-necid-kuveyt-tarafsiz-guney-C ·
#      d1923-us-cu-guantanamo-2 · g4-bna-us-bati-1 (körlük defterine yazıldı).
#      ⚠️ LAB "evrende 3" demişti; ÖLÇÜM 6 çıktı — işçinin sayısı kabul edilmeden ölçüldü.
#   ⇒ 1574 bir ONAY değil DONDURMA: ölçülemeyen 6 hat kapandıkça sayı yine oynar.
# 🔴 82 → 84, KOŞU 24, Emre 14 Ekim 2026 (karar HAVVA koşucu oturumunda Emre'nin
#    kendi yazısıyla verildi, UMIT koordinasyon oturumuna aktarıldı). Ölçüm: KOŞU 24
#    çıktısı, taban f39458eb (H0016 sonrası Osmanlı gövdesi, ufuk 2000). YENİ 9:
#    Basra 1545-12-26 · Budin 1526-11-10 · Diyarbakır 1515-09-19 · Kahire 1517-01-24 ·
#    Karahisâr-ı Şarkî 1473-08-11 · Kefe 1774-07-20 · Temeşvar 1552-07-27 ·
#    Tiflis 1578-08-24 · Yaş 1877-05-08 (7 birim düştü, net +2).
#    ⚠️ BEYANLI BORÇ, ÖLÇÜLMEDİ: yeni 9'un çoğu FETİH GÜNÜ — bölgenin Osmanlı'ya
#    geçtiği gün yabancı gövde henüz çekilmemiş olabilir (kronoloji günü ↔ gövde
#    kırılması). Düşen 7 ile KOŞU 23 kıyası yapılmadı; iyileşince tavan iner.
# 🔴 84 → 85, KOŞU 27, Emre 17 Ekim 2026 ("tavanı yükseltmeye de onay veriyorum").
#    YENİ 4: El-Fâşir 1884-01-14 · Sevâkin 1884-02-08 · Kahire 1914-12-17 (%4) ·
#    Prizren 1455-06-20 (%2); 3 eski birim düştü, net +1. ⚠️ BEYANLI BORÇ: dördü de
#    kaynaklı veri değişikliğinin yan ürünü, gövde-kırılma uyumsuzluğu — iyileşince iner.
# 🟢 85 → 0, 17 Ekim 2026 (Emre: "bölge sınırı her gün o günkü Osmanlı gövdesiyle
#    kırpılsın … 8b tavanı 0'a insin"). 85 birimin hepsi ZAMANSIZ bölge çizgisinin
#    bölgenin ilk/son gününde o gün yabancı olan bağlı yerleşimleri kuşatmasıydı;
#    veri hatası değildi. Çare `arac/uret_bolge_pencere.py` (iniş adımı) →
#    `data/bolge_pencere.js`; site ve 8b artık pencere geometrisini okur. Sınav iki
#    yönde: pencereli 0 · `bolge_pencere.js` kaldırılınca (zamansız) 85.
BEKLENEN_D8B = 0    # 85 → 0, 17 Ekim 2026 (önceki: 84 → 85 KOŞU 27 · 82 → 84 KOŞU 24).
# DEFTER — tavan bir sayı, defter bir küme (2t'nin gerekçesiyle birebir).
#   `hatlar`: tavanın EVRENİ. Tavan yazıldıktan SONRA eklenen D hattı bu
#   evrende değildir: taşması "YENİ KAPSAM" kovasında ADIYLA ve SAYIYLA basılır,
#   tavana KATILMAZ. Gerekçe ölçüldü: ham gövde D hattını tanımaz, ölçülen
#   (hat, gün)ların %94'ünde taşma var ⇒ her yeni D kaydı tavanı delerdi ve
#   DOĞRU bir veri eklemesi yayını bloke ederdi. Kova sessiz DEĞİLDİR:
#   inceleyen `--d8-defter-yaz` ile evrene alır, tavan o gün yeniden ölçülür.
DEGISMEZ8_DEFTERI = os.path.join(KOK, "denetim", "DEGISMEZ-0086-defter.json")
# KÖRLÜK DEFTERİ (4 Ekim 2026, LAB buldu) — `olculemeyen` (hat, gün) çiftleri. Üyelik `hat¦gun`;
# `tam_kor` / `yarim` hat listeleri yalnız BİLGİdir (kapı çiftlerle karar verir).
DEGISMEZ8_KOR_DEFTERI = os.path.join(KOK, "denetim", "DEGISMEZ-0086-kor-defter.json")


def _d8_js(yol):
    """`window.X = <JSON>;` biçimli ÜRETİLMİŞ dosya → {X: değer}.
    Motor bu dosyaları `json.dumps` ile yazar ⇒ `raw_decode` yeter (65 MB'ı
    karakter karakter yorum ayıklamak dakikalar sürer). Çözülemeyen değişken
    SESSİZCE ATLANMAZ: hata fırlatır, çağıran "ÖLÇÜLEMEDİ" basar."""
    import re
    t = open(yol, encoding="utf-8").read()
    dec = json.JSONDecoder()
    cik = {}
    for m in re.finditer(r"window\.([A-Z_]+)\s*=\s*", t):
        cik[m.group(1)] = dec.raw_decode(t, m.end())[0]
    return cik


def _d8_node(dosyalar, ifade):
    """El yazısı JS'i (D hatları, devletler.js) node ile okur — kendi
    ayrıştırıcını yazma (bkz. _devletler_yukle)."""
    import subprocess
    js = ("global.window={};for(const f of %s)eval(require('fs').readFileSync(f,'utf8'));"
          "process.stdout.write(JSON.stringify(%s));" % (json.dumps(dosyalar), ifade))
    c = subprocess.run(["node", "-e", js], capture_output=True,
                       encoding="utf-8", timeout=180)
    if c.returncode != 0:
        raise RuntimeError(c.stderr.strip()[-200:])
    return json.loads(c.stdout)


def _d8_d_dosyalari():
    """index.html'in yüklediği D hattı dosyaları — liste burada TUTULMAZ.

    🔴 1 EKİM 2026 — BU İŞLEV İKİ KOŞU BOYUNCA 0 DOSYA DÖNDÜRDÜ ve Değişmez 8a
       boş küme üzerinde "0 birim (tavan 1611) ✓" bastı. Sebep: `paketle.py`
       29 Eylül 10:54'te (`af0c78c6`) 13 `d_sinirlar*.js` dosyasını paket_28 ve
       paket_29'a gömdü; eski `src="(data/d_sinirlar…)"` deseni paket adını
       göremez, orijinal adlar yalnız HTML YORUMUNDA kaldı.
       ⇒ Çözüm `arac/paket_coz.py`: aynı soruyu sorar ama PAKETİ AÇAR.
       "Liste burada tutulmaz" erdemi KORUNDU — yalnız dolaylama izlendi.
       ⚠️ Boş sonuç artık SESSİZ GEÇMEZ: çözücü `PaketCozHatasi` fırlatır,
          ve aşağıdaki eşik 0 dosyayı AÇIKÇA arıza sayar. `D204`: ölçülemedi
          ≠ yok ≠ temiz.
    """
    import sys as _sys
    _b = os.path.dirname(os.path.abspath(__file__))
    if _b not in _sys.path:
        _sys.path.insert(0, _b)
    from paket_coz import index_esleyen
    kok = os.path.dirname(DATA)
    rel = index_esleyen(kok, r"/d_sinirlar")
    if not rel:
        raise RuntimeError(
            "Değişmez 8a ÖLÇÜLEMEZ: index.html'de d_sinirlar dosyası "
            "bulunamadı (paketler çözüldükten sonra da). Bu bir ARIZADIR, "
            "'ihlal yok' DEĞİLDİR — tavan 1611 boş kümeye karşı ✓ basardı.")
    return sorted({os.path.join(kok, *m.split("/")) for m in rel})


def _d8_gun_once(g):
    # C1: date.fromisoformat yil < 1'i ve 3 haneli yili reddedip None donuyordu (gun sessizce
    # dusuyordu). Sayac 908 / -2999'u dogru okur; GECERSIZ tarih FIRLATIR.
    return _gun.dizgi(gn(g) - 1)


def _d8_gunler(f, t):
    """D8'in ölçeceği günler: (düşen, ölçülen) — ikisi de pad'li ve sıralı.

    `_d8_gun_once` her zaman dolgulu döner (`isoformat`); `f` dolgusuz kalırsa
    "0330-12-31" < "330-05-11" dizgi kıyası YANLIŞ dala düşer ve aynı gün iki
    yazımla kümeye iki kez girer. ⇒ İkisi de pad'li kıyaslanır.
    """
    f_ = pad(f or "")
    gunler = {pad(f), _d8_gun_once(t) if t else None}
    return (sorted((g for g in gunler if g and gn(g) < gn(f_)), key=gn),
            sorted((g for g in gunler if g and gn(g) >= gn(f_)), key=gn))


# 🔴 GÖVDE KİMLİK SINAVI — "ölçtüğüm gövde, SİTENİN gösterdiği gövde mi?"
#    (LAB-D8-UYE-1005 §10, 5 Ekim 2026 · iz sürerek ölçtü: Python audit hook +
#    Node --require kancası, her okumaya çağıran soru eklenerek.)
#
# ÖLÇÜLEN VAKA ve niçin sinsi: Değişmez 8, `data/donemler.js` ve
# `data/devletler_harita.js`i okur. İkisi de `.gitignore`da, YEREL koşu
# artefaktı. Site ise onları YÜKLEMEZ — kodlanmış sürümü yükler
# (`donemler_on`+`donemler_ust`+`donem_parcalar`). İkisi AYRI koşudan kalırsa
# kapı, YAYINDA OLMAYAN bir haritayı denetler:
#     site devletler 0ef2d3e23c4e (172,6 MB) ↔ yerel bc81fa2c005f (93,7 MB)
#     site donemler  6e34fd54dcfb            ↔ yerel 1f201eb7b597
#     SİTE gövdesinde 8a 1509 · 8b  82 ✓      ← yayındaki GERÇEK
#     YEREL gövdede   8a 1568 · 8b 121 ✗      ← kapının bastığı sayı
# ⇒ Yalnız yanlış sayı değil, YANLIŞ HÜKÜM: olmayan bir ihlal bağırıyor,
#   gerçek üyelik hareketini (ortak 1364 · yalnız yerel 204 · yalnız site 145)
#   gizliyor.
#
# ⚠️ VE ESKİ DAMGA BU SORUYU CEVAPLAMIYORDU: `self.damga` motor parmak izini
#   ("uret_petek 8b6aaea5") yazıyor ve İKİ GÖVDE DE AYNI parmak izini taşıyor —
#   damga KOŞUYU AYIRT ETMİYOR. Aynı motor, ayrı koşu, ayrı çıktı.
# ⇒ Tek güvenilir bağ, kodlayıcının ÖZGÜN METİN sha256'sı (`kodla.py:752`,
#   `window.__PR_SHA` / `window.__DP_SHA`). Tutmuyorsa soru SORULAMAZ:
#   `ölçülemedi ≠ yok ≠ temiz` (`CLAUDE.md §3`). Aşağıdaki `raise`,
#   `degismez8_rapor`un `except Exception` kolundan ÖLÇÜLEMEDİ'ye ve çıkış
#   kodu 2'ye düşer — sessiz "temiz" YOK.
# ⚠️ DAMGA `*_parcalar.js`TE, `*_ust.js`TE DEĞİL — bunu VARSAYDIM ve YANILDIM;
#   kapı "damga YOK" diye öttü. Doğrusu `kodla.py:752` okunarak bulundu:
#   `SHA_ADI` havuz (parça) dosyasına yazılıyor, üst dosyaya değil.
#   📌 Bu gecenin dersi bir kez daha: çareyi KURALDAN değil KODDAN tasarla.
_D8_GOVDE_DAMGA = (
    ("devletler_harita.js", "devlet_parcalar.js", "__DP_SHA"),
    ("donemler.js", "donem_parcalar.js", "__PR_SHA"),
)


def _d8_govde_kimlik():
    """Yerel gövde ↔ sitenin yüklediği kodlanmış gövde AYNI MI? Değilse RAISE."""
    import hashlib
    for kaynak, ust, damga_adi in _D8_GOVDE_DAMGA:
        y_kaynak = os.path.join(DATA, kaynak)
        y_ust = os.path.join(DATA, ust)
        if not os.path.isfile(y_ust):
            raise RuntimeError(
                "%s YOK — sitenin yüklediği gövdenin damgası okunamıyor, "
                "yerel %s'in yayındakiyle aynı olduğu DOĞRULANAMAZ" % (ust, kaynak))
        with open(y_ust, encoding="utf-8") as f:
            m = re.search(r"window\.%s\s*=\s*\"([0-9a-f]{64})\"" % damga_adi, f.read())
        if not m:
            raise RuntimeError(
                "%s içinde %s damgası YOK — gövde kimliği sınanamıyor" % (ust, damga_adi))
        if not os.path.isfile(y_kaynak):
            raise RuntimeError(
                "%s YOK (üretilmiş + gitignore'lu çıktı) — taze bir ağaçta "
                "beklenir; koşudan sonra oluşur" % kaynak)
        h = hashlib.sha256()
        with open(y_kaynak, "rb") as f:
            for blok in iter(lambda: f.read(1 << 22), b""):
                h.update(blok)
        if h.hexdigest() != m.group(1):
            raise RuntimeError(
                "GÖVDE UYUŞMUYOR — %s yereldeki koşudan, site ise kodlanmış "
                "sürümü yüklüyor (yerel %s… ↔ site %s…). Değişmez 8 YAYINDA "
                "OLMAYAN bir haritayı ölçerdi; soru SORULMADI."
                % (kaynak, h.hexdigest()[:12], m.group(1)[:12]))


def _d8_bolgeler():
    """(bölgeler, zaman pencereleri | None, damga eki) — sitenin çizdiği bölge çizgileri."""
    B = _d8_js(os.path.join(DATA, "bolgeler.js"))
    # 🔴 ZAMAN PENCERELİ BÖLGE (Emre, 17 Ekim 2026): site bölge çizgisini
    #   `bolge_pencere.js`ten çizer (arac/uret_bolge_pencere.py, iniş adımı).
    #   8b SİTENİN ÇİZDİĞİNİ ölçer ⇒ dosya varsa pencere geometrisi, yoksa
    #   eski zamansız `g` (eski ağaçlar). Hangisinin ölçüldüğü damgaya yazılır.
    _bp = os.path.join(DATA, "bolge_pencere.js")
    if not os.path.isfile(_bp):
        return B["BOLGELER"], None, " · bölge ZAMANSIZ (bolge_pencere.js yok)"
    P = _d8_js(_bp)["BOLGE_PENCERE"]
    return B["BOLGELER"], {b["ad"]: [(pad(f), pad(t), P["g"][gi]) for f, t, gi in b["p"]]
                           for b in P["b"]}, " · bölge PENCERELİ"


class _D8Govde:
    """Motor gövdesi: gün → o gün boyalı parçalar (lon/lat shapely)."""

    GEO_NOKTA = 4_000_000      # önbellekte tutulan shapely nokta sayısı (~64 MB + ek yük)

    def __init__(self, secim=None):
        """`secim`: [(gün, kutu), ...] verilirse YEREL okuma — yalnız o günlerde boyalı ve o
        kutulara değen parçaların noktaları yüklenir; `kesit` başka soruya HATA verir."""
        from shapely.geometry import Polygon
        import govde_oku
        self._Polygon = Polygon
        _d8_govde_kimlik()          # 🔴 ölçmeden ÖNCE: doğru gövde mi?
        self._secim = None if secim is None else {(g, tuple(k)) for g, k in secim}
        self._istenen = {}

        def donemler_H(H):
            return [(d["id"], dn.get("f") or "0000", dn.get("t") or "9999", dn.get("g") or [])
                    for d in H["DEVLET_HARITA"] for dn in d.get("dnm") or []]

        def donemler_D(D):
            return [(k, d.get("f") or "0000", d.get("t") or "9999", d.get(a) or [])
                    for d in D["DONEMLER"] for a, k in (("o", "OSMANLI"), ("v", "OSM-TABI"))]

        def secici(ki, halka_adi, donemler):
            if secim is None:
                return None
            gunler = sorted({gn(g) for g, _ in self._secim})

            def parcalar(cik):
                s = self._istenen[ki] = set()
                for _, f, t, ps in donemler(cik):
                    i = bisect.bisect_left(gunler, gn(f))
                    if i < len(gunler) and gunler[i] < gn(t):
                        s.update(p for p in ps if isinstance(p, int))
                return s
            return govde_oku.bolge_secici(halka_adi, parcalar, [k for _, k in self._secim])

        H = govde_oku.oku(os.path.join(DATA, "devletler_harita.js"),
                          secici(0, "DEVLET_PARCA_HALKA", donemler_H))
        D = govde_oku.oku(os.path.join(DATA, "donemler.js"),
                          secici(1, "PARCA_HALKA", donemler_D))
        # Damga: gövde dosyasının yazıldığı an + motorun parmak izi (URETIM_IZI
        # zaman taşımıyor — yalnız girdi/motor sha256'ları).
        import time as _t
        iz = (H.get("URETIM_IZI") or {}).get("motor") or {}
        self.damga = "%s · uret_petek %s" % (
            _t.strftime("%Y-%m-%d %H:%M", _t.localtime(
                os.path.getmtime(os.path.join(DATA, "devletler_harita.js")))),
            (iz.get("uret_petek.py") or "?")[:8])
        self.bolgeler, self.bolge_pencere, _ek = _d8_bolgeler()
        self.damga += _ek
        # (kaynak_havuz, kaynak_halka, dönem listesi[(id, f, t, g)])
        self.kay = [
            (H["DEVLET_PARCALAR"], H["DEVLET_PARCA_HALKA"], donemler_H(H)),
            (D["PARCALAR"], D["PARCA_HALKA"], donemler_D(D)),
        ]
        self._onb = {}              # parça → dış halkanın kutusu (küçük; hep kalır)
        self._geom = OrderedDict()  # parça → shapely; en eski kullanılan atılır (GEO_NOKTA)
        self._geom_n = 0

    def _halkalar(self, ki, p):
        """Parça → geçerli halkaları (yoksa None). Sayı = halka indeksi; liste = ham halka."""
        havuz, halka = self.kay[ki][0], self.kay[ki][1]
        if isinstance(p, int):
            if p >= len(halka):
                return None
            rings = [havuz[h] for h in halka[p] if h < len(havuz)]
        else:
            rings = [p]
        return [r for r in rings if len(r) >= 4] or None

    def _parca(self, ki, p):
        """Parçanın dış halkasının kutusu; parça boşsa (ya da yerel bölgenin dışındaysa) None."""
        anahtar = (ki, p if isinstance(p, int) else id(p))
        if anahtar in self._onb:
            return self._onb[anahtar]
        istenen = getattr(self, "_istenen", {}).get(ki)
        if istenen is not None and isinstance(p, int) and p < len(self.kay[ki][1]):
            if p not in istenen:
                raise LookupError("parça %d yerel okumada istenmedi" % p)
            r = self.kay[ki][1][p]
            if r and r[0] < len(self.kay[ki][0]) and not self.kay[ki][0].yuklu[r[0]]:
                self._onb[anahtar] = None       # dış halkası hiçbir kutuya değmiyor
                return None
        rings = self._halkalar(ki, p)
        kutu = None
        if rings:
            xs = [q[0] for q in rings[0]] if isinstance(rings[0], list) else rings[0][:, 0]
            ys = [q[1] for q in rings[0]] if isinstance(rings[0], list) else rings[0][:, 1]
            kutu = (float(min(xs)), float(min(ys)), float(max(xs)), float(max(ys))) \
                if isinstance(xs, list) else \
                (float(xs.min()), float(ys.min()), float(xs.max()), float(ys.max()))
        self._onb[anahtar] = kutu
        return kutu

    def _geo(self, ki, p):
        anahtar = (ki, p if isinstance(p, int) else id(p))
        e = self._geom.get(anahtar) if hasattr(self, "_geom") else None
        if e is not None:
            self._geom.move_to_end(anahtar)
            return e[0]
        rings = self._halkalar(ki, p)
        if rings is None:
            return None
        g = self._Polygon(rings[0], rings[1:])
        if not g.is_valid:
            g = g.buffer(0)
        if hasattr(self, "_geom"):
            n = sum(len(r) for r in rings)
            self._geom[anahtar] = (g, n)
            self._geom_n += n
            while self._geom_n > self.GEO_NOKTA and len(self._geom) > 1:
                _, (_, m) = self._geom.popitem(last=False)
                self._geom_n -= m
        return g

    def kesit(self, gun, kutu, bitis_dahil=False):
        """gun'de boyalı ve kutu ile kesişen parçalar → [(id, shapely)]."""
        if getattr(self, "_secim", None) is not None and (
                bitis_dahil or (gun, tuple(kutu)) not in self._secim):
            raise LookupError("yerel okumada istenmeyen kesit: %s %s" % (gun, kutu))
        x0, y0, x1, y1 = kutu
        cik = []
        for ki, (_, _, donem) in enumerate(self.kay):
            for gid, f, t, parcalar in donem:
                if not (gn(f) <= gn(gun) and (gn(gun) <= gn(t) if bitis_dahil else gn(gun) < gn(t))):
                    continue
                for p in parcalar:
                    k = self._parca(ki, p)
                    if k is None:
                        continue
                    if k[2] < x0 or k[0] > x1 or k[3] < y0 or k[1] > y1:
                        continue
                    g = self._geo(ki, p)
                    if g is not None and not g.is_empty:
                        cik.append((gid, g))
        return cik


def _saglam_birlesim(geoms):
    """unary_union; GEOS TopologyException verirse parçaları buffer(0) ile onarıp yeniden
    dener (INIS-1206, Mac kosu-1203: yugoslavya parça 96047 kendini kesiyor, 21.996 41.182;
    1e-7° ızgara yetmedi, buffer(0) aynı alanı verdi). Hata yoksa sonuç AYNIDIR."""
    import shapely
    from shapely.ops import unary_union as _uu
    try:
        return _uu(geoms)
    except shapely.errors.GEOSException:
        return _uu([g.buffer(0) for g in getattr(geoms, "geoms", geoms)])


def _d8_izdusum(lon0, lat0):
    """Yerel eşit-uzaklık (km) izdüşümü — 25 km şerit için yeterli."""
    import math
    a = 111.32 * math.cos(math.radians(lat0))
    e = 111.32
    return [a, 0, 0, e, -lon0 * a, -lat0 * e]


def _d8_sahip(y, gun):
    """Yerleşimin o günkü DE JURE sahibi (motorun gördüğü; `isg:` HARİÇ)."""
    for p in y.get("s") or []:
        if gn(p.get("f") or "-9999") <= gn(gun) < gn(p.get("t") or "9999"):
            return p.get("d")
    for p in y.get("v") or []:
        if gn(p.get("f") or "-9999") <= gn(gun) < gn(p.get("t") or "9999"):
            return "OSM-TABI"
    for p in y.get("d") or []:
        if gn(p.get("f") or "-9999") <= gn(gun) < gn(p.get("t") or "9999"):
            return "OSMANLI"
    return None


D8_SINIF = ("D", "E", "F")   # C = belge kaba, YOK = çizilmez ⇒ AYRI kovada (bilgi)


def _d8_hat_hazirla(r):
    """D hattı → (parçalar, izdüşüm, kutu). Kutu = hattın 25 km şeridinin baktığı bölge."""
    hat = r["hat"]
    parcalar = [p for p in (hat if isinstance(hat[0][0], list) else [hat]) if len(p) >= 2]
    if not parcalar:
        return None
    xs = [q[0] for p in parcalar for q in p]
    ys = [q[1] for p in parcalar for q in p]
    lon0, lat0 = (min(xs) + max(xs)) / 2, (min(ys) + max(ys)) / 2
    pay = D8_SERIT / 111.32 / max(0.2, math.cos(math.radians(lat0))) + 0.05
    return parcalar, _d8_izdusum(lon0, lat0), (
        min(xs) - pay, min(ys) - D8_SERIT / 111.32 - 0.05,
        max(xs) + pay, max(ys) + D8_SERIT / 111.32 + 0.05)


def _d8_yakalar(r):
    sol = r["sol_taraf"]
    sag = [t for t in r["taraflar"] if t != sol]
    return sol, (sag[0] if sag else r["taraflar"][1])


def _d8_hat_geometri(r, gv, esit, tabi_mi):
    """Bir hattın GEOMETRİ ölçümü: taşan parçalar ve içlerindeki 2 km ızgara örnekleri.

    YERLEŞİM VERİSİ GİRMEZ (17 Aralık 2026): sonuç yalnız hat kaydına, motor çıktısına ve iki
    yakanın kimlik eşlemesine bağlıdır; örneğin hangi yerleşime ait olduğu ayrı adımda
    (`degismez8`) güncel veriyle sorulur. `--yerel` bu yüzden yaklaşıklık değildir: yerleşim
    düzeltmesi geometri sonucunu değiştiremez.
    Döner: {"olculen": n, "kor": [gün], "tasma": [(gün, yan, [lon], [lat], [km])]}"""
    import numpy as np
    import shapely
    from shapely.geometry import LineString, MultiLineString
    from shapely.affinity import affine_transform
    unary_union = _saglam_birlesim

    parcalar, M, kutu = _d8_hat_hazirla(r)
    sol, sag = _d8_yakalar(r)
    R = {"olculen": 0, "kor": [], "tasma": []}
    cizgi = affine_transform(
        MultiLineString(parcalar) if len(parcalar) > 1 else LineString(parcalar[0]), M)
    SOL = unary_union([affine_transform(LineString(p), M).buffer(D8_SERIT, single_sided=True)
                       for p in parcalar])
    SAG = unary_union([affine_transform(LineString(p), M).buffer(-D8_SERIT, single_sided=True)
                       for p in parcalar])
    ortak = SOL.intersection(SAG)            # menderes: yaka belirsiz ⇒ atılır
    SOL, SAG = SOL.difference(ortak), SAG.difference(ortak)
    # 🔴 HATTIN BEYANLI BELİRSİZLİĞİ OKUNUR (15 Ekim 2026, Emre onayı): hat "±k km kesin"
    #   diyorsa (`kesinlik_km`), hattan k km içindeki taşma hattın kendi payıdır, gövdenin
    #   kusuru değil ⇒ eşik D8_DERIN + k. `null`/yok ⇒ k = 0 (eski davranış, gevşemez).
    try:
        _kes = max(0.0, float(r.get("kesinlik_km") or 0))
    except (TypeError, ValueError):
        _kes = 0.0
    derin = cizgi.buffer(D8_DERIN + _kes)
    degme = cizgi.buffer(D8_DEGME)
    for gun in _d8_gunler(r.get("f"), r.get("t"))[1]:
        govde = {"sol": [], "sag": []}
        for gid, g in gv.kesit(gun, kutu):
            if gid == "__BOSLUK__":
                continue
            if gid == "OSM-TABI" and not esit(gid, sol) and not esit(gid, sag):
                ts, tg = tabi_mi(sol, gun), tabi_mi(sag, gun)
                if ts != tg:                 # tam bir yaka tâbi ⇒ OSM-TABI o yakanındır
                    govde["sol" if ts else "sag"].append(g)
                continue
            if esit(gid, sol):
                govde["sol"].append(g)
            elif esit(gid, sag):
                govde["sag"].append(g)
        if not govde["sol"] or not govde["sag"]:
            R["kor"].append(gun)
            continue
        R["olculen"] += 1
        for yan, serit, karsi_yan in (("sol", SOL, "sag"), ("sag", SAG, "sol")):
            kes = serit.intersection(affine_transform(unary_union(govde[karsi_yan]), M))
            if kes.is_empty:
                continue
            for pc in getattr(kes, "geoms", [kes]):
                if pc.geom_type != "Polygon" or not pc.intersects(degme):
                    continue      # eksklav / deniz aşırı: hatta değmiyor
                d = pc.difference(derin)
                if d.area < D8_ALAN_8A:
                    continue
                # Gövde BİRLEŞİKTİR: tek parça birkaç peteği taşır (Malko
                # Tırnova + Mustafapaşa + Umur Fakih tek parça çıktı) ⇒ 2 km
                # ızgara, her örnek o gün karşı tarafa ait EN YAKIN yerleşime.
                x0, y0, x1, y1 = d.bounds
                gx, gy = np.meshgrid(np.arange(x0 + 1.0, x1, 2.0), np.arange(y0 + 1.0, y1, 2.0))
                gx, gy = gx.ravel(), gy.ravel()
                ic = shapely.contains_xy(d, gx, gy)
                gx, gy = gx[ic], gy[ic]
                if not len(gx):
                    continue
                km = shapely.distance(cizgi, shapely.points(np.c_[gx, gy]))
                R["tasma"].append((gun, yan, ((gx - M[4]) / M[0]).tolist(),
                                   ((gy - M[5]) / M[3]).tolist(), km.tolist()))
    return R


def _d8_poligon(g_koord):
    from shapely.geometry import Polygon
    poligonlar = []
    for pg in g_koord or []:
        try:
            g = Polygon(pg[0], pg[1:])
            poligonlar.append(g if g.is_valid else g.buffer(0))
        except Exception:
            pass
    return _saglam_birlesim(poligonlar) if poligonlar else None


def _d8_bolge_gunleri(B, pencereler):
    """8b'nin bir bölge için bakacağı [(gün, çizilen bölge geometrisi)]."""
    _dusen, _olcul = _d8_gunler(B.get("f"), B.get("t"))
    for gun in sorted(_dusen + _olcul):
        if pencereler is None:
            BG = _d8_poligon(B.get("g"))
        else:
            # Site o gün hangi pencereyi çiziyorsa onu ölç; pencere yoksa
            # o gün çizgi YOK ⇒ taşma da yok.
            aktif = [g for f, t, g in pencereler if gn(f) <= gn(gun) < gn(t)]
            if not aktif:
                continue
            BG = _d8_poligon(aktif[0])
        if BG is not None:
            yield gun, BG


def _d8_bolge_olc(B, pencereler, gv):
    """8b, TEK bölge: [(gün, kime, km², oran)] taşmaları. Yerleşim verisi girmez."""
    from shapely.affinity import affine_transform
    unary_union = _saglam_birlesim
    cik = []
    BG_zamansiz = _d8_poligon(B.get("g"))
    if BG_zamansiz is None:
        return cik
    M = _d8_izdusum(B["lon"], B["lat"])
    # Oran paydası ZAMANSIZ bölge alanıdır (pencere küçüldükçe oran şişmesin).
    alan = affine_transform(BG_zamansiz, M).area
    for gun, BG in _d8_bolge_gunleri(B, pencereler):
        parca = gv.kesit(gun, BG.bounds)
        osm = [g for gid, g in parca if gid in ("OSMANLI", "OSM-TABI")]
        yab = {}
        for gid, g in parca:
            if gid not in ("OSMANLI", "OSM-TABI", "__BOSLUK__"):
                yab.setdefault(gid, []).append(g)
        if not yab:
            continue
        O_ = unary_union(osm) if osm else None
        for gid, gs in yab.items():
            k = BG.intersection(unary_union(gs))
            if O_ is not None:
                k = k.difference(O_)
            if k.is_empty:
                continue
            km2 = affine_transform(k, M).area
            if km2 >= D8_ALAN_8B and km2 >= D8_ORAN_8B * alan:
                cik.append((gun, gid, round(km2), round(100 * km2 / alan, 1)))
    return cik


def _d8_kod_izi():
    """Yerel önbelleğin kod anahtarı: ölçümü yapan işlevler + eşikler + kütüphaneler."""
    import inspect
    import govde_oku
    import numpy
    import shapely
    kod = [inspect.getsource(x) for x in (
        _d8_gun_once, _d8_gunler, _D8Govde, _saglam_birlesim, _d8_izdusum, _d8_hat_hazirla,
        _d8_yakalar, _d8_hat_geometri, _d8_poligon, _d8_bolge_gunleri, _d8_bolge_olc, pad, gn,
        govde_oku, _gun)]
    return [kod, D8_SERIT, D8_DERIN, D8_ALAN_8A, D8_ALAN_8B, D8_ORAN_8B, D8_DEGME,
            numpy.__version__, shapely.__version__, shapely.geos_version_string]


def degismez8(Y, sadece=None, hatlar=None, gv=None, onbellek=None):
    """`onbellek` (yerel_onbellek.Onbellek, `--yerel`): girdisi değişmemiş hat/bölgenin geometri
    sonucu saklanandan okunur; kalanlar için haritanın YALNIZ o bölge ve günleri yüklenir.
    Döner: dict(a=[taşma 8a], a_kaba=[C/YOK hatlarında taşma — bilgi],
    b=[taşma 8b], olculen, olculemeyen, hat_sayisi, iki_tarafsiz, damga, sure)
    `sadece`: yalnız bu D kimlikleri (sınav) · `hatlar`: dışarıdan D kaydı
    listesi (sınavın yapay hatları) · `gv`: önceden yüklenmiş gövde."""
    import time
    import numpy as np
    import shapely
    from shapely import STRtree

    t0 = time.time()
    if gv is None and onbellek is None:
        gv = _D8Govde()
    kok = os.path.dirname(DATA)
    harita = _d8_node([os.path.join(kok, "data", "devletler.js")],
                      "Object.fromEntries((window.DEVLETLER||[]).filter(d=>d&&d.id)"
                      ".map(d=>[d.id,d.harita||d.id]))")
    # 🔴 TÂBİ YAKA (13 Ekim 2026, KAPI-0): gövde Osmanlı'ya TÂBİ bütün kimlikleri TEK `OSM-TABI`
    #    gid'inde boyar (`v:`); hattın bir yakası böyle bir tâbi ise (ör. Bulgaristan Prensliği
    #    1878-07-13..1908-10-05) `esit(gid, taraf)` o yakayı HİÇ BULAMAZDI ⇒ hat KÖR sayılırdı
    #    (g3-bg-ro-tuna-p1..p3: 6 (hat,gün)). Körlük veriden değil ÖLÇÜTÜN kimlik sözlüğündendi.
    #    Yaka o gün `devletler.js` `tabi:[{ust:"osmanli"}]` penceresindeyse `OSM-TABI` O YAKAYA
    #    yazılır; iki yaka da tâbiyse belirsizdir ⇒ hiçbirine yazılmaz (kör kalır, UYDURULMAZ).
    tabi_pen = _d8_node([os.path.join(kok, "data", "devletler.js")],
                        "Object.fromEntries((window.DEVLETLER||[]).filter(d=>d&&d.id&&Array.isArray(d.tabi))"
                        ".map(d=>[d.id,d.tabi.filter(p=>p.ust==='osmanli').map(p=>[p.f||'-9999',p.t||'9999'])]))")

    def tabi_mi(taraf, gun):
        return any(gn(f) <= gn(gun) < gn(t) for f, t in tabi_pen.get(taraf, ()))

    iki_tarafsiz = 0
    if hatlar is None:
        tum = _d8_node(_d8_d_dosyalari(),
                       "Object.values(window).filter(Array.isArray).flat()"
                       ".filter(r=>r&&r.id&&r.hat&&r.hat.length)")
        hatlar = [r for r in tum if len(r.get("taraflar") or []) == 2]
        # 🔴 SAYILIR, SESSİZCE ELENMEZ: iki taraflı olmayan kaydın "karşı
        #   yakası" tanımsızdır — bu soru onu SORAMAZ.
        iki_tarafsiz = len(tum) - len(hatlar)
    if sadece:
        hatlar = [r for r in hatlar if r["id"] in sadece]

    def anahtar(x):
        if x in ("osmanli", "OSMANLI"):
            return "OSMANLI"
        return harita.get(x, x)

    def esit(g, t):
        return g is not None and t is not None and anahtar(g) == anahtar(t)

    # Atıf dizini: anahtar → [(lon, lat, ad, f, t)] — DE JURE (`isg:` HARİÇ,
    # motor da okumaz). Osmanlı `d:` → OSMANLI, `v:` → OSM-TABI.
    aralik = {}
    for y in Y:
        if y.get("lat") is None or y.get("lon") is None:
            continue
        for kat, sabit in (("s", None), ("d", "OSMANLI"), ("v", "OSM-TABI")):
            for p in y.get(kat) or []:
                k = sabit or anahtar(p.get("d"))
                aralik.setdefault(k, []).append(
                    (y["lon"], y["lat"], y["ad"], p.get("f") or "0000", p.get("t") or "9999"))
    _agac = {}

    def agac(taraf, gun):
        k = (anahtar(taraf), gun)
        if k not in _agac:
            L = [a for a in aralik.get(k[0], ()) if gn(a[3]) <= gn(gun) < gn(a[4])]
            _agac[k] = (STRtree(shapely.points([(a[0], a[1]) for a in L])), [a[2] for a in L]) \
                if L else None
        return _agac[k]

    a_tasma, a_kaba, olculen, olculemeyen = [], [], 0, []
    a_sira = {}                     # (hat, gün, yan, yer) → kaçıncı parça (anahtar tekilliği)
    olc_hat = set()
    kor_sinif = {}                  # hat → sınıf (yalnız ölçülemeyen hatlar için; körlük raporu okur)
    atlanan = []                    # (hat, sebep) — döngüde HİÇ SAYILMADAN `continue`lenen hatlar
    dusen_gun = []                  # (hat, gün) — `g >= f` süzgecinde sessizce düşen günler

    # ── hangi hat SORULABİLİR ──
    olculecek = []
    for r in hatlar:
        hat = r["hat"]
        parcalar = hat if isinstance(hat[0][0], list) else [hat]
        if not [p for p in parcalar if len(p) >= 2]:
            atlanan.append((r["id"], "hat parçası yok: her parça <2 nokta ya da boş"))
            continue
        # 🔴 BOŞ `sol_taraf` YAZI-TURA DEĞİL, ÖLÇÜLEMEDİ (LAB-D8-UYE-1005, 5 Ekim 2026).
        # Eski satır: `sol = r.get("sol_taraf") or r["taraflar"][0]` — `sol_taraf` boşsa
        # listenin İLK tarafını sol VARSAYIYORDU. Bu bir ölçüm değil bir kura; ve yanlış
        # geldiğinde sessizce SAHTE ÜYE üretiyordu. Ölçülen vaka:
        # `d1923-necid-kuveyt-tarafsiz-bati` — sol_taraf null, kod `suud`u sol saydı,
        # Natural Earth bugünkü ülke L=KWT diyor ⇒ ters; 2 sahte 8a üyesi (sol|Kuveyt ×2).
        # ⇒ Artık ADIYLA `atlanan`a düşer: `d8_atlanan_kapi` yeni üyeyi ✗ ile ötürür, yani
        #   belirsizlik GİZLENMEZ, GÖRÜNÜR. Bir hattın yakası bilinmiyorsa "aştı/aşmadı"
        #   sorusu o hat için SORULAMAZ — `ölçülemedi ≠ yok ≠ temiz`.
        # ⚠️ `taraflar[0]`a geri dönmek CAZİP ama yanlış: iki yakadan birini seçmek
        #   %50 isabetle ölçüm üretir, ve sayı güven telkin eder (bu projenin
        #   "yanlış alanla ölçmek ölçmemekten tehlikelidir" dersi).
        if not r.get("sol_taraf"):
            atlanan.append((r["id"], "sol_taraf BOŞ: hangi yaka hangi devlet ÖLÇÜLEMEDİ "
                                     "(taraflar[0] varsayımı kaldırıldı)"))
            continue
        olculecek.append(r)

    # ── 1. GEOMETRİ (harita) — yerelde yalnız girdisi değişenler ──
    bolgeler, bolge_pencere = (gv.bolgeler, gv.bolge_pencere) if gv is not None else _d8_bolgeler()[:2]

    def pencere(B):
        return None if bolge_pencere is None else bolge_pencere.get(B["ad"], [])

    hat_geo, bolge_b, damga_ek = {}, {}, ""
    if onbellek is not None:
        esler = {}                          # çizim kimliği → o kimlikle boyanan künyeler
        for a, h in harita.items():
            esler.setdefault(h, []).append(a)
        esler = {h: sorted(v) for h, v in esler.items()}

        def kimlik_izi(taraf):
            a = anahtar(taraf)
            return [taraf, a, harita.get(a), esler.get(a), tabi_pen.get(taraf)]

        ha = [onbellek.anahtar("d8-hat", r, [kimlik_izi(x) for x in _d8_yakalar(r)])
              for r in olculecek]
        ba = [onbellek.anahtar("d8-bolge", B, pencere(B)) for B in bolgeler]
        hat_geo = {i: onbellek.al(k) for i, k in enumerate(ha) if onbellek.var(k)}
        bolge_b = {i: onbellek.al(k) for i, k in enumerate(ba) if onbellek.var(k)}
        eksik_h = [i for i in range(len(ha)) if i not in hat_geo]
        eksik_b = [i for i in range(len(ba)) if i not in bolge_b]
        if eksik_h or eksik_b:
            secim = [(gun, _d8_hat_hazirla(olculecek[i])[2]) for i in eksik_h
                     for gun in _d8_gunler(olculecek[i].get("f"), olculecek[i].get("t"))[1]]
            secim += [(gun, BG.bounds) for i in eksik_b
                      for gun, BG in _d8_bolge_gunleri(bolgeler[i], pencere(bolgeler[i]))]
            # Çoğu eksikse (ilk koşu, yeni harita) süzmek kazandırmaz: tam okuma 3b ile paylaşılır.
            gv = _D8Govde(secim if len(eksik_h) < 200 else None)
        damga_ek = " · YEREL: %d/%d hat, %d/%d bölge yeniden ölçüldü" % (
            len(eksik_h), len(ha), len(eksik_b), len(ba))
    for i, r in enumerate(olculecek):
        if i not in hat_geo:
            hat_geo[i] = _d8_hat_geometri(r, gv, esit, tabi_mi)
            if onbellek is not None:
                onbellek.koy(ha[i], hat_geo[i])
    t_a = time.time() - t0
    for i, B in enumerate(bolgeler):
        if i not in bolge_b:
            bolge_b[i] = _d8_bolge_olc(B, pencere(B), gv)
            if onbellek is not None:
                onbellek.koy(ba[i], bolge_b[i])
    damga = gv.damga if gv is not None else onbellek.damga
    gv = None

    # ── 2. AD — her örnek, o gün karşı tarafa ait EN YAKIN yerleşime (güncel veri) ──
    for i, r in enumerate(olculecek):
        G = hat_geo[i]
        sinif = r.get("sinif") or r.get("kategori") or "?"
        hedef = a_tasma if sinif in D8_SINIF else a_kaba
        sol, sag = _d8_yakalar(r)
        for g_ in _d8_gunler(r.get("f"), r.get("t"))[0]:
            dusen_gun.append((r["id"], g_))     # eskiden SESSİZCE düşerdi (davranış aynı, artık kayıtlı)
        for gun in G["kor"]:
            olculemeyen.append((r["id"], gun))
            kor_sinif[r["id"]] = sinif
        if G["olculen"]:
            olculen += G["olculen"]
            olc_hat.add(r["id"])
        for gun, yan, lon, lat, km in G["tasma"]:
            karsi_ad = sag if yan == "sol" else sol
            km = np.array(km)
            A = agac(karsi_ad, gun)
            if A is None:
                adlar = np.array(["?"] * len(km), dtype=object)
            else:
                ll = shapely.points(np.c_[lon, lat])
                adlar = np.array(A[1], dtype=object)[A[0].query_nearest(ll, all_matches=False)[1]]
            # 🔴 BİRİM = TAŞMA PARÇASI, YER DEĞİL (15 Ekim 2026, Emre onayı, KOŞU 25).
            #   Eskiden her (parça × en yakın yer) ayrı birimdi ⇒ aynı taşmanın yakınına
            #   yeni nokta eklemek (KUTU-H5: Cortina, Locarno, Enschede…) geometri hiç
            #   değişmeden sayıyı artırıyordu (1500 → 1508). Sayı artık yalnız motor
            #   çıktısına bağlı; yerler `yerler`de durur, `yer` = en büyük paylı ad
            #   (defter anahtarı ve okunurluk için).
            paylar = []
            for kim in set(adlar):
                m = adlar == kim
                km2 = 4.0 * int(m.sum())
                if km2 >= D8_ALAN_8A:
                    paylar.append((km2, kim, float(km[m].max())))
            if not paylar:
                continue
            paylar.sort(key=lambda p: (-p[0], str(p[1])))
            # Aynı (hat, gün, yan) içinde iki AYRI parçanın en büyük paylı adı aynı
            # olabilir (KOŞU 25'te 99 kez). Anahtar `yer` ile kurulursa ikisi TEK
            # birime çöker ve sayı yine nokta yoğunluğuna bağlanır ⇒ 2. parça `Ad#2`.
            _k = (r["id"], gun, yan, paylar[0][1])
            a_sira[_k] = a_sira.get(_k, 0) + 1
            hedef.append(dict(hat=r["id"], sinif=sinif, gun=gun, yan=yan,
                              kimden=karsi_ad, yer=paylar[0][1],
                              yer_anahtar=paylar[0][1] if a_sira[_k] == 1
                              else "%s#%d" % (paylar[0][1], a_sira[_k]),
                              yerler=[p[1] for p in paylar],
                              km=round(max(p[2] for p in paylar), 1),
                              km2=round(sum(p[0] for p in paylar))))
    b_tasma = [dict(bolge=B["ad"], k=B.get("k"), gun=gun, kime=gid, km2=km2, oran=oran)
               for i, B in enumerate(bolgeler) for gun, gid, km2, oran in bolge_b[i]]
    return dict(a=a_tasma, a_kaba=a_kaba, b=b_tasma, olculen=olculen,
                olculemeyen=olculemeyen, olculen_hatlar=sorted(olc_hat), kor_sinif=kor_sinif,
                atlanan=atlanan, dusen_gun=dusen_gun, hat_idleri=sorted({r["id"] for r in hatlar}),
                hat_sayisi=len(hatlar), iki_tarafsiz=iki_tarafsiz,
                damga=damga + damga_ek, sure=(round(t_a), round(time.time() - t0 - t_a)))


def _d8_a_anahtar(x):
    return "%s|%s|%s|%s" % (x["hat"], x["gun"], x["yan"], x.get("yer_anahtar", x["yer"]))


def _d8_b_anahtar(x):
    return "%s|%s" % (x["bolge"], x["gun"])


def d8_sayac(R, defter=None):
    """(8a evren içi birimler, 8a YENİ KAPSAM birimleri, 8b birimleri).
    defter None ⇒ bütün hatlar evrendedir."""
    evren = None if defter is None else set(defter.get("hatlar") or [])
    ic, dis = set(), set()
    for x in R["a"]:
        (ic if evren is None or x["hat"] in evren else dis).add(_d8_a_anahtar(x))
    return ic, dis, {_d8_b_anahtar(x) for x in R["b"]}


def degismez8_defteri(R, yaz=False):
    """Defteri okur (yaz=True ise bugünkü ölçümle yeniden yazar) → defter dict."""
    eski = None
    if os.path.exists(DEGISMEZ8_DEFTERI):
        try:
            eski = json.load(open(DEGISMEZ8_DEFTERI, encoding="utf-8"))
        except Exception:
            print("  !  DEGISMEZ-0086-defter.json okunamadı — bozuk olabilir")
    if yaz:
        ic, _, b = d8_sayac(R, None)
        eski = {"_NOT": ("Değişmez 8 defteri. `hatlar` tavanın EVRENİDİR; `a`/`b` o gün "
                         "ölçülen birimler. 'Defterde var' ≠ 'incelendi ve kabul edildi'. "
                         "Yazıldığı gövde: " + R["damga"]),
                "hatlar": R["olculen_hatlar"], "a": sorted(ic), "b": sorted(b)}
        open(DEGISMEZ8_DEFTERI, "w", encoding="utf-8", newline="").write(
            json.dumps(eski, ensure_ascii=False, indent=1))
    return eski


# ═══════════════ DEĞİŞMEZ 8 KÖRLÜĞÜ (4 Ekim 2026, LAB buldu) ═══════════════
# 🔴 `degismez8()` bir (hat, gün) için iki yakadan birinin gövdesi yoksa çifti `olculemeyen`e
#    atıp `continue`ler. Bu sayı basılıyordu ama HÜKME GİRMİYORDU: hüküm yalnız ölçülen çiftlerin
#    taşmasından (na/nb) çıkar. Sonuç: bir hat HİÇ ölçülmemeye başlarsa taşması 0'a düşer ve
#    tavan "iyileşti" der — SAYI iyileşmeyi körleşmeden AYIRT EDEMEZ (kayıtlı 1611 → 1517
#    "iyileşmesinin" en az 9 puanı, körleşen 6 hattın taşıdığı birimlerdir).
# ⇒ Körlük bir ÜYELİK defterine bağlanır (`hat¦gun`): bugünkü körlük ADIYLA kayıtlıdır ve yayını
#    DURDURMAZ; defterde OLMAYAN bir (hat, gün) ölçülemez hâle gelirse `olculemedi(...)` ⇒ ÇIKIŞ 2.
#    Tavan SAYI değil ÜYELİKTİR: tam kör sayısı sabit kalırken bir hat kapanıp öteki körleşirse
#    (net sıfır takas) sayı susardı, üyelik öter.
# 📌 Bu yama bir şeyi DÜZELTMİYOR, GÖRÜNÜR KILIYOR: kör hatlar bugün de kördü.
D8_KOR_ANAHTAR = "%s¦%s"


def d8_kor_olc(R):
    """→ (cift kümesi `hat¦gun`, tam_kor hatlar, yarim hatlar). Tam kör = hiçbir günü ölçülmemiş."""
    cift = {D8_KOR_ANAHTAR % (h, g) for h, g in R["olculemeyen"]}
    hatlar = {h for h, _ in R["olculemeyen"]}
    olc = set(R["olculen_hatlar"])
    return cift, sorted(h for h in hatlar if h not in olc), sorted(h for h in hatlar if h in olc)


def d8_kor_defteri_oku(yol):
    """→ dict ya da None (dosya yok/bozuk ⇒ çağıran ölçülemedi der)."""
    if not os.path.exists(yol):
        return None
    try:
        D = json.load(open(yol, encoding="utf-8"))
        D["cift"] = list(D["cift"])
        return D
    except Exception:
        return None


def d8_kor_defteri_yaz(R, yol):
    cift, tam, yarim = d8_kor_olc(R)
    D = {"_NOT": ("Değişmez 8 KÖRLÜK defteri: `degismez8().olculemeyen` (hat, gün) çiftleri. Üyelik "
                  "`hat¦gun`; tam_kor/yarim yalnız bilgi. 'Defterde var' ≠ 'incelendi ve kabul edildi': "
                  "bu hatlar bugün de KÖRDÜ, kimse bilmiyordu — defter körlüğü GÖRÜNÜR kılar, kapatmaz. "
                  "Yazıldığı gövde: " + R["damga"]),
         "cift": sorted(cift), "tam_kor": tam, "yarim": yarim}
    atl, dusen, disi = d8_atlanan_olc(R)
    D["atlanan"], D["dusen_gun"], D["muhasebe_disi"] = sorted(atl), sorted(dusen), sorted(disi)
    open(yol, "w", encoding="utf-8", newline="").write(json.dumps(D, ensure_ascii=False, indent=1))
    return D


def d8_atlanan_olc(R):
    """Üçüncü sessiz sınıf ve hat MUHASEBESİ. → (atlanan hat kümesi, düşen `hat¦gun` kümesi,
    MUHASEBE DIŞI hat kümesi). Her hat TAM BİR kovaya düşmelidir: ölçülen ∪ tam kör ∪ atlanan;
    dışında kalan (ör. hiç günü olmayan hat) 'muhasebe dışı'dır — adı konmamış YENİ bir sessiz yol."""
    ids = set(R.get("hat_idleri") or ())
    olc = set(R["olculen_hatlar"])
    kor = {h for h, _ in R["olculemeyen"]}
    atl = {h for h, _ in R.get("atlanan") or ()}
    dusen = {D8_KOR_ANAHTAR % (h, g) for h, g in R.get("dusen_gun") or ()}
    return atl, dusen, ids - olc - kor - atl


def d8_atlanan_kapi(R, defter):
    """Saf karar → (yeni atlanan, yeni düşen gün, yeni muhasebe-dışı, eski_defter). Defterde bu
    anahtarlar YOKSA (eski sürüm) eski_defter=True: soru ÖLÇÜLEMEDİ sayılır, 'boş' sanılmaz."""
    if not all(k in defter for k in ("atlanan", "dusen_gun", "muhasebe_disi")):
        return [], [], [], True
    atl, dusen, disi = d8_atlanan_olc(R)
    return (sorted(atl - set(defter["atlanan"])), sorted(dusen - set(defter["dusen_gun"])),
            sorted(disi - set(defter["muhasebe_disi"])), False)


def d8_kor_kapi(R, defter):
    """Saf karar işlevi (sınav bunu doğrudan çağırır) → (yeni çiftler, yeni hatlar, kapanan çift sayısı)."""
    cift, tam, yarim = d8_kor_olc(R)
    eski = set(defter["cift"])
    yeni = sorted(cift - eski)
    yeni_hat = sorted({c.split("¦")[0] for c in yeni})
    return yeni, yeni_hat, len(eski - cift)


def degismez8_kor_rapor(R, ayrinti=False, yaz=False, yol=None):
    """Körlüğü BASAR (sayısı 0 olsa bile satır görünür), defterde olmayan körleşmede olculemedi()."""
    yol = yol or DEGISMEZ8_KOR_DEFTERI
    cift, tam, yarim = d8_kor_olc(R)
    sinif = R.get("kor_sinif") or {}
    tavan_sinifi = [h for h in tam if sinif.get(h) in D8_SINIF]
    if yaz:
        d8_kor_defteri_yaz(R, yol)
    defter = d8_kor_defteri_oku(yol)
    if defter is None:
        print(f"Değişmez 8k !  körlük defteri OKUNAMADI ({os.path.basename(yol)} yok/bozuk) — "
              f"{len(tam)} tam kör · {len(yarim)} yarım hat · {len(cift)} (hat,gün). "
              f"`py arac/denetle.py --d8-kor-defter-yaz` ile BEYAN et")
        olculemedi("Değişmez 8 körlük", "körlük defteri yok/bozuk — körlüğün yeni mi eski mi olduğu bilinmiyor")
        return
    yeni, yeni_hat, kapanan = d8_kor_kapi(R, defter)
    print(f"Değişmez 8k {'✗' if yeni else '✓'}  ölçülemeyen hat: {len(tam)} TAM KÖR (hiçbir günü ölçülmedi) · "
          f"{len(yarim)} yarım · {len(cift)} (hat,gün) · defter {len(defter['cift'])} üye")
    print(f"            i D8_SINIF (D/E/F, tavan sınıfı) tam kör hat: {len(tavan_sinifi)} — bu hatlarda taşma "
          f"HİÇ SORULMADI (taşması 0 görünür); öteki sınıflar {len(tam) - len(tavan_sinifi)}")
    print( "            i körlük SAYIYLA ayırt edilemez: bir hat ölçülmemeye başlayınca tavan 'iyileşti' der")
    print(f"            i iki taraflı olmayan D kaydı (karşı yakası tanımsız, soru SORULAMAZ, SAYILIR): "
          f"{R['iki_tarafsiz']}")
    if kapanan:
        print(f"            i defterde olup artık ölçülen {kapanan} (hat,gün) — iyi haber, defteri daralt")
    if yeni:
        for k in (yeni if ayrinti else yeni[:15]):
            print(f"    8k YENİ  {k}")
        print(f"            ⇒ defterde OLMAYAN {len(yeni)} (hat,gün) ölçülemez hâle geldi ({len(yeni_hat)} hat): "
              f"körleşme iyileşme DEĞİLDİR.")
        olculemedi("Değişmez 8 körlük", "defterde olmayan %d (hat,gün) körleşti, %d hat: %s%s" % (
            len(yeni), len(yeni_hat), ", ".join(yeni_hat[:5]), " …" if len(yeni_hat) > 5 else ""))
    atl, dusen, disi = d8_atlanan_olc(R)
    yeni_atl, yeni_dusen, yeni_disi, eski_defter = d8_atlanan_kapi(R, defter)
    ids, olc = set(R.get("hat_idleri") or ()), set(R["olculen_hatlar"])
    print(f"Değişmez 8m {'✗' if (yeni_atl or yeni_dusen or yeni_disi or eski_defter) else '✓'}  hat muhasebesi: "
          f"{len(ids)} hat = {len(olc)} ölçülen + {len(tam)} tam kör + {len(atl)} atlanan + {len(disi)} muhasebe dışı"
          f" · gün süzgecinde düşen (hat,gün) {len(dusen)}")
    if eski_defter:
        print("            ⇒ körlük defteri ESKİ SÜRÜM (atlanan/dusen_gun/muhasebe_disi yok): `--d8-kor-defter-yaz`")
        olculemedi("Değişmez 8 atlanan hat", "körlük defteri eski sürüm — atlanan/muhasebe-dışı sınıfı ölçülemedi")
    for ad, yeniler in (("atlanan hat (döngüde hiç sayılmadı)", yeni_atl), ("düşen gün (hat,gün)", yeni_dusen),
                        ("MUHASEBE DIŞI hat (kovasız)", yeni_disi)):
        if yeniler:
            for k in (yeniler if ayrinti else yeniler[:15]):
                print(f"    8m YENİ  {ad}: {k}")
            olculemedi("Değişmez 8 atlanan hat", "defterde olmayan %s: %s%s" % (
                ad, ", ".join(yeniler[:5]), " …" if len(yeniler) > 5 else ""))
    if ayrinti:
        for h, sb in R.get("atlanan") or ():
            print(f"    8m ATLANAN {h:<40} {sb}")
        for h in sorted(disi):
            print(f"    8m MUHASEBE DIŞI {h}")
        for h, g in R.get("dusen_gun") or ():
            print(f"    8m düşen gün {h:<36} {g}")
    if ayrinti:
        for h in tam:
            print(f"    8k TAM KÖR {h:<40} sınıf {sinif.get(h, '?')}")
        for h in yarim:
            print(f"    8k yarım   {h:<40} sınıf {sinif.get(h, '?')}")


# ═══════════════ OLCULEMEDI KOVASI (4 Ekim 2026) ═══════════════
# 🔴 "olculemedi" ≠ "yok" ≠ "temiz" (CLAUDE.md §11). Bu kural YAZILIYDI ve
#    arac onu IHLAL EDIYORDU: "Olculemeyen soru TEMIZ DEGILDIR" cumlesini
#    basip `return False` veriyor, main() "SONUC: temiz" + cikis 0 yaziyordu.
#    Otomasyon cumleyi okumaz, CIKIS KODUNU okur.
# 🔴 Yeni topolojide LAB denetleyici: shapely'si olmayan bir LAB, olcemedigi
#    depoyu "temiz" raporlar. Kusurun bedeli makine basina degil, GUVEN basina.
# ⇒ Olculemeyen her soru buraya ADIYLA dusulur; main() uc hali ayirir:
#      0 temiz · 1 IHLAL VAR · 2 OLCULEMEDI (soru SORULAMADI)
OLCULEMEDI_KOVA = []


def olculemedi(ad, sebep):
    """Olculemeyen bir soruyu kaydet. Cagiran yine kendi satirini BASAR —
    bu islev ekrana yazmaz, yalniz HUKME girmesini saglar."""
    OLCULEMEDI_KOVA.append((ad, str(sebep)[:160]))


def degismez8_rapor(Y, ayrinti=False, defter_yaz=False, kor_defter_yaz=False, kor_defter=None,
                    onbellek=None):
    """main() için: basar, ihlal varsa True döner."""
    try:
        R = degismez8(Y, onbellek=onbellek)
    except ImportError as e:
        print(f"Değişmez 8  !  ÖLÇÜLEMEDİ — {e} (shapely/numpy yok). "
              "Ölçülemeyen soru TEMİZ DEĞİLDİR.")
        olculemedi("Değişmez 8", e)
        return False
    except Exception as e:
        print(f"Değişmez 8  !  ÖLÇÜLEMEDİ — {type(e).__name__}: {str(e)[:90]}")
        olculemedi("Değişmez 8", "%s: %s" % (type(e).__name__, e))
        return False
    defter = degismez8_defteri(R, yaz=defter_yaz)
    ic, dis, b = d8_sayac(R, defter)
    na, nb = len(ic), len(b)
    ihlal = False
    d8a = "✓" if na <= BEKLENEN_D8A else "✗"
    d8b = "✓" if nb <= BEKLENEN_D8B else "✗"
    ihlal = na > BEKLENEN_D8A or nb > BEKLENEN_D8B
    print(f"Değişmez 8a {d8a}  şehir peteği D hattını aşıyor: {na} birim (tavan {BEKLENEN_D8A})"
          f" — ≥{D8_DERIN:g} km · {R['olculen']} (hat, gün) ölçüldü · gövde {R['damga']}")
    print(f"Değişmez 8b {d8b}  Osmanlı bölgesi yabancı gövdede: {nb} (bölge, gün) "
          f"(tavan {BEKLENEN_D8B}) — ≥{D8_ALAN_8B:g} km² ve ≥%{100 * D8_ORAN_8B:g}")
    print(f"            i ayrı kovalar (ihlal DEĞİL, sayılır): C/YOK hattı taşması "
          f"{len(R['a_kaba'])} · ölçülemeyen (hat, gün) {len(R['olculemeyen'])} · "
          f"süre {R['sure'][0]}+{R['sure'][1]} sn")
    degismez8_kor_rapor(R, ayrinti=ayrinti, yaz=kor_defter_yaz, yol=kor_defter)
    if dis:
        print(f"            i YENİ KAPSAM: defterde olmayan {len({k.split('|')[0] for k in dis})} "
              f"hatta {len(dis)} birim — tavana KATILMADI. İncele, sonra "
              f"`py arac/denetle.py --d8-defter-yaz`")
    for sayi, tavan, ad in ((na, BEKLENEN_D8A, "BEKLENEN_D8A"), (nb, BEKLENEN_D8B, "BEKLENEN_D8B")):
        if sayi < tavan:
            print(f"            ⚠️ TAVAN GEVŞEK — {ad} = {sayi} yapılmalı "
                  f"(aradaki {tavan - sayi} puanlık gerileme GÖRÜNMEZ).")
    if defter:
        yeni_a = sorted(ic - set(defter.get("a") or []))
        yeni_b = sorted(b - set(defter.get("b") or []))
        if ihlal or ayrinti:
            for k in (yeni_a if ayrinti else yeni_a[:15]):
                print(f"    8a YENİ  {k}")
            for k in (yeni_b if ayrinti else yeni_b[:15]):
                print(f"    8b YENİ  {k}")
    if ayrinti:
        print("    i 8a/8b MOTOR ÇIKTISINA bağlıdır: D8 fiilen bir motor regresyon ölçüsüdür (LAB, 4 Ekim 2026, "
              "karşı-olgusal gövde: iyileşmenin veri payı 235'te 9 birim; 226 kayıp ve 154 yeni taşmanın tamamı "
              "GÖVDE değişimi). Gövde değişen her koşuda defter ÜYELİKLE yeniden yazılmalı; yoksa kapanan ve yeni "
              "açılan taşmalar SAYIDA TAKAS olur.")
        for x in sorted(R["a"], key=lambda x: -x["km"]):
            print(f"    8a  {x['gun']}  {x['hat']:<34} {x['sinif']}  {x['kimden']}→  "
                  f"{x['yer']:<24} {x['km']:5.1f} km {x['km2']:6d} km²")
        for x in R["b"]:
            print(f"    8b  {x['gun']}  {x['bolge']:<16} k{x['k']}  → {x['kime']:<24} "
                  f"{x['km2']:7d} km² %{x['oran']}")
    elif ihlal:
        print("    → `--ayrinti` bütün birimleri basar")
    return ihlal

# ═══════════════ KAYNAKSIZLIK TAVANI (4 Ekim 2026, KAYNAK-TAVAN) ═══════════════
# Ölçüm KASA-KAYNAKSIZ-1004 (koordinatör bağımsız doğruladı): 4146 `s:` taşıyan
# noktanın 2301'inde KAYIT düzeyinde `kaynak:` yok; 332'sinin `s:` dönemlerinin
# İÇİNDE kaynak var; 1969'unda HİÇBİR düzeyde yok (Van · Mardin · Ahıska ·
# Batum · İpsala dahil).
# 🔴 Bu bir BEYAN borcudur, tarihin yanlışlığı değil — çoğu `kaynak:`
#    zorunluluğundan (16 Ağustos 2026, `girdi.py` BILINEN_ALANLAR) önce yazıldı.
#    Amaç borcu kapatmak değil KANAMAYI DURDURMAK: tavan konunca YENİ kaynaksız
#    kayıt eklenemez. Tavan bugünkü ölçümdür — DONDURMA, onay DEĞİL.
# 🔴 ÖLÇÜT SAYI DEĞİL ÜYELİKTİR — KUTUP HATASI, ilk sürümde CANLI veride ateşlendi
#    (koordinatör, 4 Ekim, Akçakale `11bcae71`): ilk sürüm iki kovaya da "aşarsa
#    ihlal" tavanı koymuştu. Bir kayda dönem-içi kaynak yazmak onu hiçbiri'nden
#    dönem-içi'ne TAŞIR ⇒ 1969→1968 ve 332→333 AYNI düzeltmenin iki yüzüdür;
#    kapı İYİLEŞMEYİ ihlal saydı (çıkış 1, "YENİ kaynaksız kayıt").
#    ⚠️ Dönem-içi'ne TABAN koymak da çözmez, ters yönden kırılır: dönem-içi bir
#    kayda KAYIT düzeyinde kaynak yazılınca 332→331 düşer — o da iyileşmedir.
#    Dönem-içi sayısı iki yönde de meşru hareket eder; tek başına HİÇBİR şey
#    söylemez ⇒ yalnız BİLGİ olarak basılır.
# ⇒ Gerileme iki ÜYELİK sorusudur (defter = ölçüm anındaki `dosya|ad` listesi):
#      (a) hiçbiri'nde olup hiçbiri DEFTERİNDE olmayan kayıt
#          = yeni kaynaksız kayıt · ya da dönem kaynağı SİLİNMİŞ kayıt
#      (b) dönem-içi'nde olup HİÇBİR defterde olmayan kayıt
#          = yeni dönem-yalnız kayıt · ya da KAYIT kaynağı silinmiş kayıt
#    İyileşmenin üç yolu (hiçbiri→dönem-içi · hiçbiri→tam · dönem-içi→tam)
#    hiçbir soruyu tetiklemez. Sayılar defterin büyüklüğüdür: hiçbiri tavanı
#    = |hiçbiri defteri|, kayıt-kaynaksız tavanı = |iki defterin birleşimi|.
#    Üyelik ölçütü sayı tavanından SIKIDIR: bir kayıt kapanıp bir yenisi
#    gelirse (net sıfır takas) sayı tavanı susardı, üyelik öter.
# 🔴 YALNIZ GERİLEME BLOKE EDER ve defter YALNIZ DARALIR. `--kaynak-tavan-indir`
#    tavanı hiçbir koşulda yükseltmez; (a) ya da (b) üyesi varsa — sayı düşmüş
#    olsa bile — REDDEDER (iki kapanan + bir yeni = takas, af değil).
#    `D255`: `--tavan-yaz` bir bayrakta iki işi birleştirip tavanı yükseltmiş ve
#    203 kusuru affetmişti — yükselten bayrak bilerek YAZILMADI. Yükseltmek
#    gerekirse (ör. kapsam büyüten parti) JSON elle, gerekçesiyle ve commit
#    mesajında beyanla değiştirilir.
# 📌 Tavan JSON'da, `denetle.py`de sabit DEĞİL — gerekçe: ① indirme bayrağının
#    KOD dosyasını yeniden yazması gerekirdi (kendini düzenleyen araç kırılgan)
#    ② defter (hangi kayıt borçlu) bir LİSTEDİR; sayı aşıldığında "hangisi yeni"
#    sorusunu yalnız liste cevaplar (2t defteri dersi) ③ `ODAK-TAVAN.json`
#    emsali. Dosya yoksa/bozuksa soru ÖLÇÜLEMEDİ kovasına düşer, temiz sayılmaz.
# Sınav (üç yönde: temiz · kirli · İYİLEŞME; üçü GERÇEK koşu):
#    py denetim/ARAC-KAYNAK-TAVAN-SINAV-1004.py
# 🔴 YALANCI İYİLEŞME — PENCERE ŞARTI (9 Ekim 2026, KAYNAK-PENCERE-1009;
#    vaka KAYNAK-TAVAN-YALANCI-IYILESME-1009). ARTIK KAPI BUNU YAPIYOR; aşağısı
#    NİÇİN öyle olduğunun tarihçesidir.
#    VAKA: ZAMAN-Z5 gövdesi eklediği 1923-1945 dönemine kendi `kaynak:` metnini
#    yazıyordu; eski ölçüt ("herhangi bir `s:` döneminde kaynak var") 418 kaydı
#    "hiçbiri"nden "dönem-içi"ne taşıdı (1880 → 1462). ZAMAN-Z6'nın 1281 öncesi
#    dönem kaynakları aynı sınıftan −46 (1880 → 1834). BİRLİKTE −439 (1880 →
#    1441), −464 DEĞİL: 25 kayıt iki yamada da ufuk dışı kaynak alıyor (KAYNAK-
#    PENCERE-1009, iki gövde aynı ağaçta GERÇEK `--yaz` ile ölçüldü). O kaynaklar
#    YALNIZ ufuk DIŞINI tarihler; kaydın 1281-1923 zincirinin borcu KAPANMAMIŞTI.
#    PENCERELİ ölçüm: Z5 0 · Z6 −39 · birlikte −39 (1880 → 1841). ⚠️ Kalan 39
#    Z6'nın "f 1281-01-01'den geri çekildi" dönemleridir: dönem pencereye TAŞAR
#    (ör. İstanbul bizans [1261-07-25, 1453-05-29)) ve şart onu dönem-içi sayar,
#    ama kaynak metni yalnız 1281 öncesi `f`yi tarihler — pencere bu alt sınıfı
#    GÖRMEZ (kaynağın HANGİ ucu tarihlediği veride yazılı değil). Adları:
#    denetim/KAYNAK-PENCERE-1009.md. Düşüş
#    ölçülen şeyden değil ÖLÇME BİÇİMİNDEN geliyordu ⇒ `--kaynak-tavan-indir`
#    onu "iyileşme" diye defterden siler, borcu SESSİZLEŞTİRİRDİ (§3.4③ yalancı
#    iyileşmeye UYGULANMAZ).
#    ÇARE (kod, yorum değil): `kaynaksizlik_olc` bir kaydı "dönem-içi" saymak için
#    kaynağı dolu en az bir `s:` döneminin VERİ UFKU ile KESİŞMESİNİ şart koşar.
#    Kaynağı yalnız ufuk dışı dönemlerde olan kayıt "hiçbiri"nde kalır.
#    PENCERE = `girdi.VERI_UFKU` (verinin TAM yazıldığı pencere — borç oradadır);
#    o ad yoksa `girdi.UFUK` (ZAMAN-Z1'den önceki girdi.py'de tek ufuk oydu ve
#    aynı değeri taşır: 1281-01-01 … 1923-10-29). ⚠️ `UFUK` DEĞİL: ZAMAN-Z1
#    `UFUK`u motor/arayüz penceresi yapıp 1000-1945'e açar — onunla kesişme
#    sorulursa şart Z5/Z6 dönemlerini İÇERİ alır ve hiçbir şey çözmez (ölçüldü:
#    Z5+Z6 ağacında UFUK penceresiyle hiçbiri 1441 = penceresiz ölçümün aynısı).
#    ⚠️ VERI_UFKU GENİŞLERSE ölçüm evreni genişler: o gün yeni pencereye düşen
#    dönem kaynakları kayıtları dönem-içi'ne taşır. Bu bir KAPSAM değişimidir,
#    iyileşme DEĞİL — genişletme commit'i düşüşü adıyla beyan eder ve
#    `--kaynak-tavan-indir` o commit'te koşturulmaz (§3.4②, D255).
#    Kayıt düzeyindeki `kaynak:` mantığı DEĞİŞMEDİ (kayıt kaynağı bütün zinciri
#    tarihler — pencereyle sorgulanmaz). `isg:` kovası DEĞİŞMEDİ (ayrı soru).
#    UÇLAR: dönem `[f, t)` YARI AÇIKTIR — `girdi.kd_gun` (`f <= gun < t`) ve
#    `girdi.kd_oku`nun türetilmiş dönemi (`t` = pencerenin kapısı) ile aynı
#    sözleşme. Pencere de `[P0, P1)`: kesişme ⇔ `f < P1` ve
#    `t > P0`. ⇒ `t = 1281-01-01` ile biten dönem DIŞARIDA (Z6'nın sınırı),
#    `f = 1923-10-29` ile başlayan dönem DIŞARIDA (Z5'in sınırı). `f`/`t` yoksa
#    açık uç (`""` / `"9999"`, `kd_gun` ile aynı) — bugün 14.523 dönemin hepsi
#    `YYYY-AA-GG` taşıyor (9 Ekim ölçümü), uç kuralı yalnız sigortadır.
#    ÖLÇÜM: origin/main 9d76de1e (Z6 öncesi) pencere 0 kaydın kovasını değiştirir
#    (1880 → 1880). origin/main 85288262 (Z6 İNDİ, e54e60df) pencere 7 kaydı
#    dönem-içi→hiçbiri taşır (1834 → 1841): Kayseri · Kırşehir · Sinop · Sivas ·
#    Tokat · Van · Çankırı — kaynaklı dönemlerinin HEPSİ `t = 1281-01-01`de biter.
#    Yedisi de hiçbiri DEFTERİNDE ⇒ kapı ötmez; denetle.py çıkışı iki tabanda da
#    önce/sonra AYNI (2 — UMIT'te D8 ölçülemedi).
#    Sınav (iki yön, Z5+Z6 GERÇEK uygulanarak): py denetim/ARAC-KAYNAK-PENCERE-SINAV-1009.py
KAYNAK_TAVAN_YOL = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..",
                                "denetim", "KAYNAK-TAVAN.json")


def _kaynak_dolu(v):
    """`kaynak:` değeri dolu mu — `bulunamadı` da DOLUDUR (§4: geçerli değer)."""
    if isinstance(v, str):
        return bool(v.strip())
    return bool(v)


# Bu kapı girdi.VERI_UFKU'na dayanır (bugün 1281-1923). O sabiti değiştiren, bu ölçümü de değiştirir.
def _donem_pencerede(p, ufuk):
    """`s:` dönemi `[f, t)` ufuk penceresi `[ufuk[0], ufuk[1])` ile kesişiyor mu
    (KAYNAK_TAVAN_YOL üstündeki PENCERE ŞARTI; uç yoksa açık — `kd_gun` gibi)."""
    return gn(p.get("f") or "-9999") < gn(ufuk[1]) and gn(p.get("t") or "9999") > gn(ufuk[0])


def kaynaksizlik_olc(Y, ufuk=None):
    """`s:` taşıyan kayıtları üç kovaya ayırır. Anahtar `dosya|ad`.
    Döner: {s_tasiyan, kayit_kaynaksiz, donem_ici, hicbiri} → sıralı liste.
    dönem-içi = kaynağı dolu en az bir `s:` dönemi VERI_UFKU ile kesişiyor
    (PENCERE ŞARTI, 9 Ekim 2026); yalnız ufuk dışı dönem kaynağı → hiçbiri."""
    if ufuk is None:
        import girdi
        ufuk = getattr(girdi, "VERI_UFKU", None) or girdi.UFUK
    K = {"s_tasiyan": [], "kayit_kaynaksiz": [], "donem_ici": [], "hicbiri": []}
    for y in Y:
        if not y.get("s"):
            continue
        a = "%s|%s" % (y.get("_kaynak"), y.get("ad"))
        K["s_tasiyan"].append(a)
        if _kaynak_dolu(y.get("kaynak")):
            continue
        K["kayit_kaynaksiz"].append(a)
        if any(isinstance(p, dict) and _kaynak_dolu(p.get("kaynak"))
               and _donem_pencerede(p, ufuk) for p in y["s"]):
            K["donem_ici"].append(a)
        else:
            K["hicbiri"].append(a)
    return {k: sorted(v) for k, v in K.items()}


# 🆕 `isg:` KOVASI (6 Ekim 2026, UMIT-W8-DALGA3-1006) — AYRI sayı, `s:` ile TOPLANMAZ.
#   NİÇİN: `kaynaksizlik_olc` yalnız `s:` dönemlerini okuyordu. KASA-POLONYA'nın
#   kaynağı `s:`den `isg:`ye taşınınca hiçbiri 1930 → 1935 oldu ve `isg:`deki
#   kaynak hiçbir yerde görünmedi (D265'in 7. vakası).
#   NİÇİN AYRI: `isg:` kaynağı İŞGALİ tarihler, egemenlik zincirini DEĞİL.
#   Onu `s:` "dönem-içi" saymak (ölçüldü: 1935 → 1930) beş kaydın Rus zincirinin
#   kaynaksız olduğunu GİZLERDİ. `s:` kovaları aynen kalır; `isg:` kendi
#   sorusunu sorar: "bu işgal penceresinin dayanağı yazılı mı?"
#   ÖLÇÜT: dönemde `kaynak:` yok VE kayıt düzeyinde `kaynak:` yok ⇒ kaynaksız.
#   Kapı: `KAYNAK-TAVAN.json` `isg_defter` (dönem anahtarı listesi) varsa ÜYELİK
#   ölçütü (yeni üye = gerileme); yoksa yalnız BİLGİ basılır — tavan yazılmadı.
def kaynaksizlik_isg_olc(Y):
    """`isg:` dönemleri. Anahtar `dosya|ad|f|d`.
    Döner: {isg_donem, donem_kaynaksiz, kaynaksiz} → sıralı liste.
    donem_kaynaksiz: dönemin kendi `kaynak:`'ı yok (BİLGİ) · kaynaksiz: ne
    dönemde ne kayıtta (ÖLÇÜT)."""
    K = {"isg_donem": [], "donem_kaynaksiz": [], "kaynaksiz": []}
    for y in Y:
        for p in (y.get("isg") or []):
            if not isinstance(p, dict):
                continue
            a = "%s|%s|%s|%s" % (y.get("_kaynak"), y.get("ad"), p.get("f"), p.get("d"))
            K["isg_donem"].append(a)
            if _kaynak_dolu(p.get("kaynak")):
                continue
            K["donem_kaynaksiz"].append(a)
            if not _kaynak_dolu(y.get("kaynak")):
                K["kaynaksiz"].append(a)
    return {k: sorted(v) for k, v in K.items()}


def _kaynak_isg_rapor(Y, T, ayrinti):
    """`isg:` kovasını basar; gerileme varsa True. `isg:` yoksa ve defter de
    yoksa HİÇBİR ŞEY basmaz (isg:'siz veride eski çıktı birebir kalsın)."""
    I = kaynaksizlik_isg_olc(Y)
    Id = T.get("isg_defter") if T else None
    if not I["isg_donem"] and Id is None:
        return False
    ni, nd, nt = len(I["kaynaksiz"]), len(I["donem_kaynaksiz"]), len(I["isg_donem"])
    if Id is None:
        print(f"            i `isg:` kaynaksız dönem: {ni} (dönem+kayıt) · dönemin kendi "
              f"kaynağı yok {nd} · `isg:` dönemi {nt} — AYRI kova, `s:` ile toplanmaz")
        print(f"              tavan YOK (`isg_defter` yazılmadı) ⇒ yalnız BİLGİ, kapı ölçmüyor")
        return False
    yeni = sorted(set(I["kaynaksiz"]) - set(Id))
    print(f"            {'✗' if yeni else '✓'} `isg:` kaynaksız dönem: {ni} (tavan {len(Id)}) · "
          f"dönemin kendi kaynağı yok {nd} · `isg:` dönemi {nt} — AYRI kova")
    for k in (yeni if ayrinti else yeni[:15]):
        print(f"    İSG KAYNAKSIZ YENİ  {k}  → `isg:` dönemine `kaynak:` yaz")
    if yeni:
        print(f"            🔴 GERİLEME: {len(yeni)} yeni kaynaksız `isg:` dönemi — tavan YÜKSELTİLMEZ.")
    elif ni < len(Id):
        print(f"            ⚠️ `isg:` TAVANI GEVŞEK {len(Id)}→{ni} — `--kaynak-tavan-indir`")
    return bool(yeni)


def _kaynak_tavan_oku(yol):
    T = json.load(open(yol, encoding="utf-8"))
    for alan in ("hicbiri", "donem_ici", "hicbiri_defter", "donem_ici_defter"):
        if alan not in T:
            raise KeyError("tavan dosyasında '%s' yok" % alan)
    return T


def kaynak_tavan_rapor(Y, ayrinti=False, yol=None):
    """main() için: basar, ihlal varsa True döner."""
    yol = yol or KAYNAK_TAVAN_YOL
    K = kaynaksizlik_olc(Y)
    nh, nd, nk = len(K["hicbiri"]), len(K["donem_ici"]), len(K["kayit_kaynaksiz"])
    try:
        T = _kaynak_tavan_oku(yol)
    except Exception as e:
        print(f"Ek denetim  !  kaynaksız `s:` kaydı: {nh} · dönem-içi kaynaklı {nd} — "
              f"tavan ÖLÇÜLEMEDİ ({type(e).__name__}: {str(e)[:70]})")
        olculemedi("kaynaksızlık tavanı", "%s: %s" % (type(e).__name__, e))
        _kaynak_isg_rapor(Y, None, ayrinti)
        return False
    yeni_h, yeni_d, th, tk = _kaynak_gerileme(K, T)
    ihlal = bool(yeni_h or yeni_d)
    print(f"Ek denetim  {'✗' if ihlal else '✓'}  kaynaksız `s:` kaydı: {nh} (tavan {th}) · "
          f"kayıt-kaynaksız {nk} (tavan {tk}) — BEYAN borcu, yalnız gerileme bloke eder")
    print(f"            i dönem-içi kaynaklı {nd} (BİLGİ — iyileşmeyle iki yönde de "
          f"hareket eder) · {nk} = {nd} + {nh} · `s:` taşıyan {len(K['s_tasiyan'])}")
    # BEYANLI SINIR (KAYNAK-PENCERE-1009 § v2): tavan dosyasının `_BEYANLI_SINIR`
    # alanı yalnız BASILIR — kapının hükmüne, defterlere ve sayılara KATILMAZ.
    # Pencerenin göremediği alt sınıfın (Z6 "f geri çekildi" dönemleri) adıyla
    # beyanıdır; listenin ölçümle tutarlılığını ARAC-KAYNAK-PENCERE-SINAV-1009 sorar.
    _bs = T.get("_BEYANLI_SINIR") if isinstance(T, dict) else None
    if isinstance(_bs, dict) and isinstance(_bs.get("kayitlar"), list):
        print(f"            i BEYANLI SINIR: {len(_bs['kayitlar'])} kayıt pencerede dönem-içi "
              f"sayılır ama kaynağı yalnız 1281 öncesini tarihler (`_BEYANLI_SINIR`, "
              f"çare kaynak_f — ayrı kalem)")
    if ihlal or ayrinti:
        for k in (yeni_h if ayrinti else yeni_h[:15]):
            print(f"    KAYNAKSIZ YENİ  {k}  → kayda `kaynak:` yaz (bulunamadıysa `bulunamadı`)")
        for k in (yeni_d if ayrinti else yeni_d[:15]):
            print(f"    DÖNEM-YALNIZ YENİ  {k}  → borç defterinde yok; kaynak kayıt düzeyine yazılmalı")
    if ihlal:
        print(f"            🔴 GERİLEME: {len(yeni_h)} yeni kaynaksız · {len(yeni_d)} yeni "
              "dönem-yalnız kayıt — tavan YÜKSELTİLMEZ, kayda kaynak yazılır.")
    elif nh < th or nk < tk:
        print(f"            ⚠️ TAVAN GEVŞEK — hiçbiri {th}→{nh} · kayıt-kaynaksız {tk}→{nk} "
              f"(iyileşme) — `py arac/denetle.py --kaynak-tavan-indir`")
    if _kaynak_isg_rapor(Y, T, ayrinti):
        ihlal = True
    return ihlal


def _kaynak_gerileme(K, T):
    """ÜYELİK ölçütü (blok yorumu): (yeni_h, yeni_d, hiçbiri tavanı, kayıt-kaynaksız tavanı)."""
    Hd, Dd = set(T["hicbiri_defter"]), set(T["donem_ici_defter"])
    yeni_h = sorted(set(K["hicbiri"]) - Hd)
    yeni_d = sorted(set(K["donem_ici"]) - (Hd | Dd))
    return yeni_h, yeni_d, len(Hd), len(Hd | Dd)


def kaynak_tavan_indir(Y, yol=None):
    """Tavanı YALNIZ İNDİRİR. Sayı artmışsa ya da defterde olmayan yeni üye
    varsa hiçbir şey yazmaz, False döner. Yazdıysa True · eşitse None."""
    yol = yol or KAYNAK_TAVAN_YOL
    K = kaynaksizlik_olc(Y)
    try:
        T = _kaynak_tavan_oku(yol)
    except Exception as e:
        print(f"🔴 --kaynak-tavan-indir: tavan dosyası okunamadı ({e}) — YAZILMADI. "
              "İlk tavan elle, gerekçesiyle yazılır.")
        return False
    yeni_h, yeni_d, _, _ = _kaynak_gerileme(K, T)
    # `isg:` defteri VARSA aynı kurala bağlıdır (yalnız daralır); yoksa dokunulmaz —
    # ilk `isg_defter` elle, gerekçesiyle yazılır (yükselten bayrak yok, D255).
    I = kaynaksizlik_isg_olc(Y) if "isg_defter" in T else None
    yeni_i = sorted(set(I["kaynaksiz"]) - set(T["isg_defter"])) if I else []
    red = []
    for ad, yeni in (("hiçbiri", yeni_h), ("dönem-yalnız", yeni_d), ("isg", yeni_i)):
        if yeni:
            red.append(f"{ad}: defterde olmayan {len(yeni)} YENİ üye ({', '.join(yeni[:5])}) — "
                       "sayı düşmüş olsa bile takas affedilmez, önce onlara kaynak yazılır")
    if red:
        print("🔴 --kaynak-tavan-indir REDDETTİ, hiçbir şey yazılmadı:")
        for r in red:
            print("     • " + r)
        return False
    if set(K["hicbiri"]) == set(T["hicbiri_defter"]) and \
            set(K["donem_ici"]) == set(T["donem_ici_defter"]) and \
            (I is None or set(I["kaynaksiz"]) == set(T["isg_defter"])):
        print("i --kaynak-tavan-indir: defter bugünle aynı, yazılacak bir şey yok.")
        return None
    # Buraya gelindiyse hiçbiri ⊆ eski hiçbiri defteri ve kayıt-kaynaksız ⊆ eski
    # birleşim ⇒ iki tavan da ya iner ya aynı kalır; YÜKSELEMEZ. (Dönem-içi
    # defteri büyüyebilir — hiçbiri'nden taşınanlar — ama birleşim büyümez.)
    eski = (T["hicbiri"], T["donem_ici"])
    T["hicbiri"], T["donem_ici"] = len(K["hicbiri"]), len(K["donem_ici"])
    T["hicbiri_defter"], T["donem_ici_defter"] = K["hicbiri"], K["donem_ici"]
    if I is not None:
        T["isg_defter"] = I["kaynaksiz"]
    T.setdefault("gecmis", []).append({"tarih": date.today().isoformat(),
                                       "hicbiri": [eski[0], T["hicbiri"]],
                                       "donem_ici": [eski[1], T["donem_ici"]]})
    open(yol, "w", encoding="utf-8", newline="").write(json.dumps(T, ensure_ascii=False, indent=1))
    print(f"✓ kaynaksızlık tavanı İNDİ: hiçbiri {eski[0]} → {T['hicbiri']} · "
          f"dönem-içi {eski[1]} → {T['donem_ici']}")
    return True


# ---------------- `zincir_kaynagi:` — BAYAT KOPYA kapısı ----------------
# 🔴 NİÇİN VAR (UMIT-W6-DALGA4-1006 ölçtü, 5 Ekim 2026): 82 kayıt zincirini
#   başka bir kayıttan KOPYALAMIŞ (54 elle + 28 ARAC-TR1923-YAZ üretimi) ve
#   beyan serbest metindeydi ("ankraj Revan — zincirin birebir aynısı").
#   Kaynak sonradan düzeltildi, kopya donmuş kaldı: 12/82 bayat. Revan 30
#   Eylül'de düzeltildi; Gümrü · Eçmiyadzin sahte `sovyet-rusya 1917-1920`
#   penceresini HÂLÂ taşıyordu ve hiçbir denetim SORMUYORDU — sorulamazdı,
#   çünkü "kimden kopya" bilgisi makine-okunur değildi.
# ⇒ Alan:  zincir_kaynagi: {yer:"<kaynak kaydın adı>", pencere:["f","t"],
#                           tur:"birebir"|"birlesim"|"pencere"}
#   ya da birleşimde AYNI biçimde nesneler LİSTESİ (her parça kendi kaynağı).
#   Pencere `[f, t)` — dönem alanlarıyla aynı yarı-açık aralık.
# 🔴 SORU: kopyanın o penceredeki zinciri, kaynağın BUGÜNKÜ zinciriyle hâlâ
#   aynı mı? Karşılaştırılan iki şey: ① de jure sahip, `v:` → `d:` → `s:`
#   sırasıyla (VERI-YAPISI: ters sıra "sessizce yanlış"tır; A/B yazım
#   biçimleri aynı sahibi verir, alan alan kıyas onları SAHTE ayrı sayardı)
#   ② o günkü `isg:` örtüsünün kimlik kümesi.
# ⚠️ Kapı "kopya YANLIŞ" demez, "kopya ile kaynak AYRILDI" der: hangisinin
#   düzeleceği kaynak sorusudur (W6 vakası Lublin: kaynağa eşitlemek de yanlış
#   olabilir). Bilerek ayrılan kopya beyanını SİLER, kapıyı susturmaz.
# 📌 Alan YOKSA kapının sorusu yoktur: eski davranış birebir, tek bilgi satırı.
# 📌 D265 (hesaplandı ama basılmadı): sayı ÖZET satırında da basılır.
BEKLENEN_BAYAT_KOPYA = None   # None = TAVAN YAZILMADI ⇒ yalnız bilgi. Koordinatör yazar.
ZK_TURLER = ("birebir", "birlesim", "pencere")


def _zk_durum(y, gun):
    """Kaydın o günkü (de jure sahip, isg kümesi) çifti."""
    def ic(p):
        return gn(p.get("f") or "-9999") <= gn(gun) < gn(p.get("t") or "9999")
    taban = None
    for p in y.get("v") or []:
        if ic(p):
            taban = "tabi:" + (p.get("kid") or "OSMANLI")
            break
    if taban is None and any(ic(p) for p in y.get("d") or []):
        taban = "OSMANLI"
    if taban is None:
        for p in y.get("s") or []:
            if ic(p):
                taban = p.get("d")
                break
    isg = frozenset(p.get("d") for p in y.get("isg") or [] if ic(p))
    return taban, isg


def _zk_yaz(d):
    taban, isg = d
    return (taban or "—") + ("" if not isg else " +isg:" + ",".join(sorted(isg)))


def zincir_kopya_karsilastir(kopya, kaynak, f, t):
    """[f, t) içinde iki kaydın ayrıldığı dilimler: [(bas, son, kopya_d, kaynak_d)]."""
    kes = {f}
    for y in (kopya, kaynak):
        for kat in ("s", "d", "v", "isg"):
            for p in y.get(kat) or []:
                for u in (p.get("f"), p.get("t")):
                    if u and gn(f) < gn(u) < gn(t):
                        kes.add(u)
    kes = sorted(kes, key=gn) + [t]
    farklar = []
    for bas, son in zip(kes, kes[1:]):
        a, b = _zk_durum(kopya, bas), _zk_durum(kaynak, bas)
        if a == b:
            continue
        if farklar and farklar[-1][1] == bas and farklar[-1][2:] == (a, b):
            farklar[-1] = (farklar[-1][0], son, a, b)
        else:
            farklar.append((bas, son, a, b))
    return farklar


def zincir_kaynagi_denetimi(Y):
    """Dönüş: {beyanli, parca, bayat:[(ad, yer, f, t, tur, farklar)],
    bozuk:[(ad, sebep)], zincirleme:[(ad, yer)]}."""
    ix = {y["ad"]: y for y in Y}
    R = {"beyanli": 0, "parca": 0, "bayat": [], "bozuk": [], "zincirleme": []}
    for y in Y:
        zk = y.get("zincir_kaynagi")
        if zk is None:
            continue
        R["beyanli"] += 1
        parcalar = zk if isinstance(zk, list) else [zk]
        if not parcalar:
            R["bozuk"].append((y["ad"], "boş liste"))
            continue
        for p in parcalar:
            R["parca"] += 1
            if not isinstance(p, dict):
                R["bozuk"].append((y["ad"], f"parça nesne değil: {p!r}"[:80]))
                continue
            yer, pen, tur = p.get("yer"), p.get("pencere"), p.get("tur")
            if tur not in ZK_TURLER:
                R["bozuk"].append((y["ad"], f"tur {tur!r} — {'|'.join(ZK_TURLER)} olmalı"))
                continue
            if not (isinstance(pen, list) and len(pen) == 2
                    and all(isinstance(u, str) and len(u) == 10 for u in pen)
                    and pen[0] < pen[1]):
                R["bozuk"].append((y["ad"], f"pencere {pen!r} — [\"YYYY-MM-DD\",\"YYYY-MM-DD\"], f < t"))
                continue
            if yer == y["ad"] or yer not in ix:
                R["bozuk"].append((y["ad"], f"kaynak kayıt {yer!r} YOK (ad TAM eşleşmeli)"))
                continue
            if ix[yer].get("zincir_kaynagi") is not None:
                R["zincirleme"].append((y["ad"], yer))
            farklar = zincir_kopya_karsilastir(y, ix[yer], pen[0], pen[1])
            if farklar:
                R["bayat"].append((y["ad"], yer, pen[0], pen[1], tur, farklar))
    return R


def zincir_kaynagi_rapor(R, ayrinti=False):
    """main() için: basar, ihlal varsa True döner. R["ozet"]e ÖZET satırını koyar."""
    nb, nz, nbz = len(R["bayat"]), len(R["zincirleme"]), len(R["bozuk"])
    if not R["beyanli"]:
        print("Ek denetim  i  zincir_kaynagi: 0 kayıt beyanlı — bayat kopya sorusu "
              "SORULACAK beyan yok (serbest metin kopyaları bu kapıya GÖRÜNMEZ)")
        R["ozet"] = None
        return False
    ihlal = bool(nbz)
    if BEKLENEN_BAYAT_KOPYA is None:
        durum, tavan = ("✗" if nbz else "i"), "TAVAN YAZILMADI — yalnız bilgi"
    else:
        ihlal = ihlal or nb > BEKLENEN_BAYAT_KOPYA
        durum = "✗" if ihlal else "✓"
        tavan = f"tavan {BEKLENEN_BAYAT_KOPYA}"
    print(f"Ek denetim  {durum}  zincir_kaynagi: {R['beyanli']} kayıt / {R['parca']} parça "
          f"beyanlı · {nb} BAYAT KOPYA ({tavan}) · {nbz} bozuk beyan · {nz} zincirleme")
    if BEKLENEN_BAYAT_KOPYA is not None and nb < BEKLENEN_BAYAT_KOPYA:
        print(f"            ⚠️ TAVAN GEVŞEK — BEKLENEN_BAYAT_KOPYA = {nb} yapılmalı.")
    for ad, sebep in R["bozuk"]:
        print(f"    ✗ BOZUK BEYAN  {ad}: {sebep}")
    for ad, yer, f, t, tur, farklar in R["bayat"]:
        gun = sum(gn(s) - gn(b) for b, s, _, _ in farklar)     # pad: DENETLE-TARIH-KALAN-1008
        yalniz_isg = all(a[0] == k[0] for _, _, a, k in farklar)
        print(f"    BAYAT KOPYA  {ad} ← {yer}  [{f}, {t}) {tur} · {len(farklar)} dilim, {gun} gün ayrı"
              + (" · YALNIZ isg: örtüsü" if yalniz_isg else ""))
        for b, s, a, k in (farklar if ayrinti else farklar[:3]):
            print(f"        {b} → {s}  kopya {_zk_yaz(a)}  ≠  kaynak {_zk_yaz(k)}")
        if not ayrinti and len(farklar) > 3:
            print(f"        … {len(farklar) - 3} dilim daha (--ayrinti)")
    if nz:
        print(f"            i zincirleme (kaynak da kopya, §4): "
              + " · ".join(f"{a} ← {k}" for a, k in R["zincirleme"]))
    if nb:
        print("    → kopya ile kaynak AYRILDI. Hangisi düzelir KAYNAK sorusudur; bilerek "
              "ayrılan kopya beyanını SİLER.")
    R["ozet"] = (f"ÖZET · bayat kopya: {nb} ({tavan}) · bozuk beyan: {nbz} · "
                 f"beyanlı kayıt: {R['beyanli']}")
    return ihlal


# ═══ DEĞİŞMEZ R — HARİTA RÖTUŞU (P84-ROTUS, 6 Ekim 2026) ═══════════════════
# Kavram Emre'nin (0084/H-0019); biçim kararları ve dokuz kontrol sorusu
# `denetim/P84-ROTUS-TASARIM-1006b.md` (koordinatör onayı). Rötuş GÖRSELDİR ve
# TARAYICIDA uygulanır (`js/rotus.js`); bu kapı her kaydın HÂLÂ geçerli olup
# olmadığını HER KOŞUDA sorar — veri ve geometri değiştikçe rötuşun altı da
# değişir, onay bir kez verilip unutulmaz.
# `§3.4(5)`: rötuş listesi bir İSTİSNA LİSTESİDİR ⇒ sayı tavanı YOK, her kayıt
# ADIYLA basılır ve ÖLÜ kayıt (R3) ihlaldir — "en iyi istisna yazılmayandır".
#   R1 şema · R2 hüküm (yalnız onaylı)            → `js/rotus.js` node'da (kopya YOK)
#   R3 canlılık   rötuşsuz gövdede `kime` HÂLÂ kopuk mu, poligon ≥2 parçaya değiyor mu
#   R4 nokta      poligonda [f,t) boyunca `kime` olmayan sahipli yerleşim
#   R5 ters yön   `kimden` parçası bölünüyor/siliniyor mu · kayıt dışı sahip var mı
#   R6 kaynak     poligona düşen kaynaklı halka `kimden` lehine mi
#   R7 pencere    f/t `kime` gövdesinin dönem sınırlarına oturuyor mu
#   R8 çakışma    pencereleri kesişen iki rötuşun poligonları kesişiyor mu
#   R9 ölçülemedi node / shapely / gövde yok ⇒ ÇIKIŞ 2 (yalnız ölçülecek kayıt varsa)
# ⚠️ C (hukukî hat) bu sürümde SORULMUYOR — kontrolde K7 sorar; satırda yazılır.
# 📌 Boş liste ✓ ve gövde YÜKLENMEZ: rötuş yokken bu kapı hiçbir ağır iş yapmaz.
ROTUS_DOSYA = os.path.join(DATA, "rotus.js")
ROTUS_COZ_JS = os.path.join(KOK, "arac", "rotus_coz.js")
ROTUS_EPS = 0.005        # ≈500 m — çizimin parçaya "değdiği" pay (derece)
ROTUS_KAYIT_DISI_KM2 = 1.0   # poligonun kayıtta adı geçmeyen gövdeye taşma eşiği
ROTUS_KIYMIK_KM2 = 0.5       # kesimden kalan bundan küçük parça "bölünme" sayılmaz
ROTUS_PENCERE_DER = 3.0      # bileşen birleştirme penceresi: poligon kutusu ± bu kadar
ROTUS_BOYUN_DER = 1e-4       # ≈10 m — R5 kesiminde kıl payı boyunu kopuk say


def rotus_kayitlari(dosya=None, coz=None):
    """`arac/rotus_coz.js` → {dosya_var, kayit_sayisi, kayitlar}. node yoksa
    ya da betik ÖLÇÜLEMEDİ derse RuntimeError (çağıran ÖLÇÜLEMEDİ basar)."""
    import subprocess
    arg = ["node", ROTUS_COZ_JS, dosya or ROTUS_DOSYA]
    if coz:
        arg.append(coz)
    try:
        c = subprocess.run(arg, capture_output=True, encoding="utf-8", timeout=120)
    except FileNotFoundError:
        raise RuntimeError("node yok — rötuş kayıtları okunamadı")
    try:
        J = json.loads(c.stdout or "{}")
    except ValueError:
        raise RuntimeError("rotus_coz.js çıktısı JSON değil: %s" % (c.stderr or c.stdout)[-160:])
    if c.returncode != 0 or J.get("hata"):
        raise RuntimeError(J.get("hata") or (c.stderr or "").strip()[-160:])
    return J


def _rotus_index_yukluyor_mu():
    """index.html `data/rotus.js`i yüklüyor mu (paket açılarak)."""
    try:
        sys.path.insert(0, os.path.join(KOK, "arac"))
        from paket_coz import index_kaynaklari
        return any(os.path.basename(y) == "rotus.js" for y in index_kaynaklari(KOK))
    except Exception:
        h = open(os.path.join(KOK, "index.html"), encoding="utf-8").read()
        return bool(re.search(r'src="data/rotus\.js', h))


def _rotus_sahip_donemleri(y):
    """Yerleşim → [(f, t, boya_kimliği)] — d ⇒ OSMANLI, v ⇒ OSM-TABI, s ⇒ boya."""
    hmap = {}
    for d in (_DEVLETLER_HAM or []):
        if d.get("id"):
            hmap[d["id"]] = d.get("harita") or d["id"]
    cik = []
    for p in y.get("d") or []:
        cik.append((p.get("f") or "0000", p.get("t") or "9999", "OSMANLI"))
    for p in y.get("v") or []:
        cik.append((p.get("f") or "0000", p.get("t") or "9999", "OSM-TABI"))
    for p in y.get("s") or []:
        if p.get("d"):
            cik.append((p.get("f") or "0000", p.get("t") or "9999", hmap.get(p["d"], p["d"])))
    return cik


def _rotus_sinir_gunleri(govde, kimlikler, f, t):
    """`kimlikler` (kime + kimden) gövdelerinin [f,t) içindeki dönem başları
    (+ f) ⇒ ölçüm günleri; ve bütün dönem başı/sonu kümeleri (R7).
    ⚠️ Yalnız `kime`nin sınırları YETMEZ — ölçüldü (İbrail): kopukluğu açan
    `kimden`dir (Boğdan 1359'da belirir), `eflak` dönemi 1330'dan beri sürer.
    `govde.kay` (_D8Govde) ya da `govde.donemler(kimlik)` okunur."""
    uclar = []
    for kimlik in kimlikler:
        if hasattr(govde, "donemler"):
            uclar += list(govde.donemler(kimlik))
        else:
            for _, _, dn in govde.kay:
                uclar += [(df, dt) for gid, df, dt, _ in dn if gid == kimlik]
    gunler = sorted({f} | {df for df, dt in uclar if gn(f) < gn(df) < gn(t)}, key=gn)
    return gunler, {df for df, _ in uclar}, {dt for _, dt in uclar}


def degismez_r(Y, dosya=None, govde_fab=None, halka=None, coz=None, index_kontrol=True):
    """Döner: {dosya_var, liste:[(id, ad, durum)], ihlal:[(id, kod, ne)],
    olculemedi:[(ad, sebep)], c_sorulmadi:bool}."""
    R = {"dosya_var": False, "liste": [], "ihlal": [], "olculemedi": []}
    J = rotus_kayitlari(dosya, coz)
    R["dosya_var"] = J.get("dosya_var", False)
    kayitlar = J.get("kayitlar") or []
    if index_kontrol:
        yukler = _rotus_index_yukluyor_mu()
        if yukler and not R["dosya_var"]:
            R["ihlal"].append(("—", "R0", "index.html data/rotus.js'i yüklüyor ama dosya YOK (404)"))
        if kayitlar and not yukler:
            R["ihlal"].append(("—", "R0", "%d rötuş kaydı var ama index.html data/rotus.js'i "
                               "YÜKLEMİYOR — kapı onaylar, site uygulamaz" % len(kayitlar)))
    for k in kayitlar:
        for s in k.get("sorunlar") or []:
            R["ihlal"].append((k["id"], s["kod"], s["ne"]))
    gecerli = [k for k in kayitlar if not k.get("sorunlar")]
    if not gecerli:
        R["liste"] = [(k["id"], k.get("ad"), "GEÇERSİZ") for k in kayitlar]
        return R
    # ── geometri: yalnız ölçülecek kayıt varsa yüklenir ──
    try:
        from shapely.geometry import Polygon, Point
        from shapely.ops import unary_union
        govde = govde_fab() if govde_fab else _D8Govde()
    except Exception as e:
        R["olculemedi"].append(("Değişmez R geometri", "%s: %s" % (type(e).__name__, e)))
        R["liste"] = [(k["id"], k.get("ad"), "ÖLÇÜLEMEDİ") for k in kayitlar]
        return R
    if _DEVLETLER_HAM is None:
        _devletler_yukle()
    if halka is None:
        try:
            dosyalar = sorted(glob.glob(os.path.join(DATA, "kaynakli_halka_*.js")))
            halka = _d8_node(dosyalar, "Object.keys(window).filter(function(k){return "
                             "/^KAYNAKLI_HALKA/.test(k)}).reduce(function(a,k){return "
                             "a.concat(window[k]||[])},[])") if dosyalar else []
        except Exception as e:
            R["olculemedi"].append(("Değişmez R6 halka", e))
            halka = None
    yer_kon = {y["ad"]: (y["lon"], y["lat"]) for y in Y}
    hmap = {d["id"]: (d.get("harita") or d["id"]) for d in (_DEVLETLER_HAM or []) if d.get("id")}
    A = lambda g: g.area * 111.32 * 111.32 * 0.75      # kaba km² (orta enlem) — eşik için yeter
    P_ = {}
    for k in gecerli:
        kid, f, t = k["id"], k["f"], k["t"]
        P = Polygon(k["geo"])
        if not P.is_valid:
            P = P.buffer(0)
        P_[kid] = P
        Pe = P.buffer(ROTUS_EPS)
        kutu = Pe.bounds
        kimden = set(k.get("kimden") or [])
        ih0 = len(R["ihlal"])
        ilgili = [k["kime"]] + sorted(kimden)
        gunler, bas, son = _rotus_sinir_gunleri(govde, ilgili, f, t)
        # R7 — pencere kime/kimden gövdelerinin dönem sınırlarına oturuyor mu
        if f not in bas:
            R["ihlal"].append((kid, "R7", "f %s hiçbir `%s` gövdesinin dönem başı değil"
                               % (f, "/".join(ilgili))))
        if t not in son:
            R["ihlal"].append((kid, "R7", "t %s hiçbir `%s` gövdesinin dönem sonu değil"
                               % (t, "/".join(ilgili))))
        # 🔴 PARÇA DEĞİL BİLEŞEN. `_D8Govde.kesit` gövdeyi motorun PARÇALARI
        #    olarak verir — yan yana duran, kenar paylaşan çokgenler. İlk yazım
        #    parça sayıyordu ve GERÇEK geometride iki yönde de yanıldı (sınav ④,
        #    İbrail): Boğdan kamasını ikiye bölen şerit "temiz", bitişik iki
        #    parçaya değen çizim "canlı" çıkıyordu. ⇒ O günün gövdesi pencere
        #    içinde BİRLEŞTİRİLİR, bileşen sayılır. Pencere poligon ± ROTUS_PENCERE_DER;
        #    bir bileşen pencerenin DIŞINDAN dolanıp birleşiyorsa (halka biçimli
        #    gövde) burada kopuk görünür — bilinen sınır, ölçülmedi.
        Wk = (kutu[0] - ROTUS_PENCERE_DER, kutu[1] - ROTUS_PENCERE_DER,
              kutu[2] + ROTUS_PENCERE_DER, kutu[3] + ROTUS_PENCERE_DER)
        for g in gunler:
            govdeler = {}
            for gid, p in govde.kesit(g, Wk):
                govdeler.setdefault(gid, []).append(p)
            bil = {}

            def bilesen(gid):
                if gid not in bil:
                    u = unary_union(govdeler.get(gid) or [])
                    bil[gid] = [] if u.is_empty else [c for c in getattr(u, "geoms", [u])
                                                      if c.geom_type == "Polygon"]
                return bil[gid]
            # R3 — canlılık: rötuşsuz gövdede İKİ AYRI BİLEŞENE değmeli
            n_kime = sum(1 for c in bilesen(k["kime"]) if c.intersects(Pe))
            if n_kime < 2:
                R["ihlal"].append((kid, "R3", "%s: poligon `%s`in %d bileşenine değiyor (≥2 gerekir) "
                                   "— ÖLÜ ya da pencere taşmış" % (g, k["kime"], n_kime)))
            # R5 — ters yön (kimden bölünüyor/siliniyor mu) + kayıt dışı sahip
            for gid in govdeler:
                if gid == k["kime"]:
                    continue
                if gid not in kimden:
                    a = sum(A(c.intersection(P)) for c in bilesen(gid) if c.intersects(P))
                    if a > ROTUS_KAYIT_DISI_KM2:
                        R["ihlal"].append((kid, "R5", "%s: poligon kayıtta adı geçmeyen `%s` "
                                           "gövdesine %.1f km² taşıyor" % (g, gid, a)))
                    continue
                for c in bilesen(gid):
                    if not c.intersects(P):
                        continue
                    # 🔴 KIL PAYI BOYUN: ölçüldü (sınav ④) — uçları komşu sınırına TAM
                    #    değen bir şerit, koordinat yuvarlamasıyla 0,1 m'lik bir boyun
                    #    bırakıyor ve 510 km²'lik kopuk parça "bağlı" sayılıyordu. Gözle
                    #    bölünmüş olan topolojik olarak bağlıydı ⇒ kesim ~10 m tolere edilir.
                    kalan = c.difference(P.buffer(ROTUS_BOYUN_DER))
                    # sayısal kıymıkları sayma (kenar boyu kesim artığı)
                    par = [q for q in getattr(kalan, "geoms", [kalan])
                           if not q.is_empty and A(q) >= ROTUS_KIYMIK_KM2]
                    if not par:
                        R["ihlal"].append((kid, "R5", "%s: `%s`in bir bileşeni (%.0f km²) TAMAMEN "
                                           "siliniyor" % (g, gid, A(c))))
                    elif len(par) > 1:
                        kucuk = sorted(par, key=lambda q: -q.area)[1:]
                        R["ihlal"].append((kid, "R5", "%s: `%s` bileşeni %d'ye bölünüyor — kopan %s km² "
                                           "(YENİ ENKLAV, D206)" % (g, gid, len(par), ", ".join(
                                               "%.0f@%.2f/%.2f" % (A(q), q.centroid.x, q.centroid.y)
                                               for q in kucuk[:3]))))
        # R4 — poligondaki sahipli yerleşim [f,t) boyunca kime değilse
        for y in Y:
            if not P.contains(Point(y["lon"], y["lat"])):
                continue
            for df, dt, sahip in _rotus_sahip_donemleri(y):
                if gn(df) < gn(t) and gn(f) < gn(dt) and sahip != k["kime"]:
                    R["ihlal"].append((kid, "R4", "poligonda `%s` — %s→%s `%s`in (rötuş sahiplik "
                                       "DEĞİŞTİREMEZ)" % (y["ad"], max(df, f, key=gn), min(dt, t, key=gn), sahip)))
                    break
        # R6 — kaynaklı halka kimden lehine mi
        for h in (halka or []):
            kon = yer_kon.get(h.get("yer")) or (
                (h["yer_kon"][1], h["yer_kon"][0]) if h.get("yer_kon") else None)
            if not kon or not P.contains(Point(*kon)):
                continue
            hf, ht = h.get("f") or h.get("tarih") or "-9999", h.get("t") or h.get("tarih") or "9999"
            if not (gn(hf) <= gn(t) and gn(f) <= gn(ht)):
                continue
            dv = h.get("devlet")
            boya = ("OSM-TABI" if h.get("tur") == "tabi" else "OSMANLI") if dv == "osmanli" else hmap.get(dv, dv)
            if boya in kimden:
                R["ihlal"].append((kid, "R6", "kaynaklı halka `%s` (%s) poligondaki yeri `%s`e veriyor"
                                   % (h.get("id"), h.get("yer"), boya)))
        R["liste"].append((kid, k.get("ad"), "CANLI" if len(R["ihlal"]) == ih0 else "İHLAL"))
    # R8 — çakışma
    for i, a in enumerate(gecerli):
        for b in gecerli[i + 1:]:
            if gn(a["f"]) < gn(b["t"]) and gn(b["f"]) < gn(a["t"]) and P_[a["id"]].intersects(P_[b["id"]]) \
                    and P_[a["id"]].intersection(P_[b["id"]]).area > 0:
                R["ihlal"].append((a["id"], "R8", "`%s` ile poligon ve pencere kesişiyor" % b["id"]))
    for k in kayitlar:
        if k.get("sorunlar"):
            R["liste"].append((k["id"], k.get("ad"), "GEÇERSİZ"))
    return R


def degismez_r_rapor(Y, ayrinti=False):
    """main() için: basar, ihlal varsa True döner. Ölçülemeyen ADIYLA kovaya."""
    try:
        R = degismez_r(Y)
    except Exception as e:
        print("Değişmez R  !  ÖLÇÜLEMEDİ — %s: %s" % (type(e).__name__, str(e)[:120]))
        olculemedi("Değişmez R", "%s: %s" % (type(e).__name__, e))
        return False
    for ad, sb in R["olculemedi"]:
        olculemedi(ad, sb)
    n = len(R["liste"])
    if not n and not R["ihlal"]:
        print("Değişmez R  ✓  harita rötuşu: 0 kayıt%s"
              % ("" if R["dosya_var"] else " (data/rotus.js yok ⇒ site de 0 uygular)"))
        return False
    durum = "✗" if R["ihlal"] else ("!" if R["olculemedi"] else "✓")
    print("Değişmez R  %s  harita rötuşu: %d kayıt · %d ihlal%s · C hukukî hat SORULMADI (kontrolde K7)"
          % (durum, n, len(R["ihlal"]), " · ÖLÇÜLEMEDİ" if R["olculemedi"] else ""))
    for kid, ad, d in R["liste"]:
        print("    %-10s %-8s %s" % (kid, d, (ad or "")[:50]))
    for kid, kod, ne in (R["ihlal"] if ayrinti else R["ihlal"][:30]):
        print("    ✗ %-10s %s  %s" % (kid, kod, ne[:150]))
    return bool(R["ihlal"])


def negatif_yil_kapisi_calistir(Y, O):
    """GUN-SAYACI C1: veride yil <= 0 (MO) var + motor sayacsiz (uret_petek.py `GUN_SAYACI = True`
    yok) => harita OLCULEMEZ (motor dizgi kiyaslar: ters sirali MO donemi SESSIZ sahipsizlik uretir).
    Okunamayan tarih de olculemedi'dir. Hukum: OLCULEMEDI_KOVA => cikis 2 (temiz degildir)."""
    tarihler = []
    for y in Y:
        for kat in ("s", "d", "v"):
            for p in y.get(kat) or []:
                for a in ("f", "t"):
                    if p.get(a):
                        tarihler.append(("%s.%s.%s" % (y["ad"], kat, a), p[a]))
        for a in ("kur", "bit"):
            if y.get(a):
                tarihler.append(("%s.%s" % (y["ad"], a), y[a]))
    for o in O:
        if o.get("t"):
            tarihler.append(("olay %s" % str(o.get("b", ""))[:40], o["t"]))
    try:
        sayacli = _gun.motor_sayacli_mi(os.path.join(KOK, "arac", "uret_petek.py"))
    except OSError as e:
        olculemedi("negatif yıl kapısı", "uret_petek.py okunamadı: %s" % e)
        return
    durum, satir = _gun.negatif_yil_kapisi(tarihler, sayacli)
    print("Negatif yıl kapısı  %s  %d tarih, motor %s"
          % ("✓" if durum == "TAMAM" else "!", len(tarihler), "SAYAÇLI" if sayacli else "sayaçsız"))
    if durum != "TAMAM":
        olculemedi("negatif yıl kapısı", "%d kalem: %s" % (len(satir), " | ".join(satir[:3])))


def _binme_olc(onbellek):
    """Değişmez 3b ölçümü: (çıkış, özet) ya da istisna (basan yer hükmünü verir)."""
    try:
        import denetle_binme
        return denetle_binme.kapi(onbellek)
    except Exception as e:
        return e
    finally:
        g = sys.modules.get("govde_oku")
        if g:
            g.bosalt()


def main():
    ap = argparse.ArgumentParser(description="Üç değişmezi tek komutta denetler.")
    ap.add_argument("--ayrinti", action="store_true", help="her ihlali tek tek listele")
    ap.add_argument("--defter-yaz", action="store_true",
                    help="2t defterini bugünkü durumla güncelle (temel yazımı)")
    ap.add_argument("--d8-defter-yaz", action="store_true",
                    help="Değişmez 8 defterini (tavanın hat evreni) bugünkü ölçümle yaz")
    ap.add_argument("--d8-kor-defter-yaz", action="store_true",
                    help="Değişmez 8 KÖRLÜK defterini (ölçülemeyen hat¦gun) bugünkü ölçümle yaz")
    ap.add_argument("--d8-kor-defter", default=None, metavar="YOL",
                    help="körlük defteri yolu (varsayılan denetim/DEGISMEZ-0086-kor-defter.json; sınav için)")
    ap.add_argument("--kaynak-tavan-indir", action="store_true",
                    help="kaynaksızlık tavanını YALNIZ İNDİRİR (yükseltmez, takası affetmez) ve çıkar")
    ap.add_argument("--yerel", action="store_true",
                    help="harita ölçümlerinde (D8, 3b) yalnız girdisi değişeni yeniden ölç; "
                         "harita gerekiyorsa yalnız o bölge ve günleri yükle (arac/yerel_onbellek.py)")
    args = ap.parse_args()

    yerel = None
    if args.yerel:
        try:
            import yerel_onbellek
            yerel = yerel_onbellek.Onbellek(DATA, _d8_kod_izi())
        except Exception as e:      # önbellek kurulamadı ⇒ TAM ölçüm (kestirme değil)
            print(f"--yerel kurulamadı ({type(e).__name__}: {e}) — TAM kip koşuyor")
    print("Veri okunuyor...")
    Y = yerlesimleri_yukle()
    if args.kaynak_tavan_indir:
        sys.exit(1 if kaynak_tavan_indir(Y) is False else 0)
    O = olaylari_yukle()
    print(f"  {len(Y)} yerleşim, {len(O)} kronoloji maddesi\n")
    negatif_yil_kapisi_calistir(Y, O)

    ihlal = False

    # Değişmez 1
    sahipsiz = degismez1(Y)
    n1 = len(sahipsiz)
    durum1 = "✓" if n1 <= BEKLENEN_SAHIPSIZ else "✗"
    if n1 > BEKLENEN_SAHIPSIZ:
        ihlal = True
    print(f"Değişmez 1  {durum1}  {len(Y)} yerleşim, {n1} sahipsiz (beklenen {BEKLENEN_SAHIPSIZ})")
    if n1 < BEKLENEN_SAHIPSIZ:
        print(f"            ⚠️ TAVAN GEVŞEK — BEKLENEN_SAHIPSIZ = {n1} yapılmalı. "
              f"Aradaki {BEKLENEN_SAHIPSIZ - n1} puanlık gerçek regresyon GÖRÜNMEZ.")
    if len(Y) != BEKLENEN_YERLESIM:
        print(f"            ! yerleşim sayısı beklenenden farklı ({len(Y)} ≠ {BEKLENEN_YERLESIM}) — sadece bilgi")
    if args.ayrinti and sahipsiz:
        for ad, yillar in sahipsiz.items():
            print(f"    {ad:<28} {', '.join(str(y) for y in yillar)}")
    # ZAMAN-GENİŞ-1008 — KAPSAM DIŞI kovası: 309'la TOPLANMAZ, yan yana basılır.
    _kd, _vd = degismez1_kapsam(Y)
    if ufuk_devirleri():
        _say = {}
        for _a, _dv, _y in _kd:
            _say[_dv] = _say.get(_dv, 0) + 1
        print(f"            ⓘ ZAMAN-GENİŞ-1008 KAPSAM DIŞI: {len(_kd)} (yerleşim × devir) — "
              f"o devire hiç s/d/v verisi YOK · "
              + " · ".join(f"{d} {a}→{b}: {_say.get(d, 0)}" for d, a, b in ufuk_devirleri())
              + f" · borçla TOPLANMAZ (borç: {n1}) · liste: --ayrinti")
        _vdurum = ("ⓘ" if BEKLENEN_VERILI_DELIK is None
                   else ("✓" if len(_vd) <= BEKLENEN_VERILI_DELIK else "✗"))
        if BEKLENEN_VERILI_DELIK is not None and len(_vd) > BEKLENEN_VERILI_DELIK:
            ihlal = True
        print(f"            {_vdurum} ZAMAN-GENİŞ-1008 VERİLİ DEVİR DELİĞİ: {len(_vd)} — o devirde "
              f"verisi VAR ama örnek günde sahipsiz (GERÇEK borç, kovaya girmez)"
              + ("" if BEKLENEN_VERILI_DELIK is None else f" (tavan {BEKLENEN_VERILI_DELIK})")
              + ": " + "; ".join(f"{a} ({d}, ilk boş {y})" for a, d, y in _vd[:12]))
        if args.ayrinti:
            for _a, _dv, _y in _kd:
                print(f"    KAPSAM DIŞI  {_a:<28} {_dv} (ilk boş örnek {_y})")

    # ---- Değişmez 1c — sahipsiz VE BELGESİZ (asıl nöbetçi) ----
    # Değişmez 1 "kaç nokta sahipsiz" diye sorar ve cevabın çoğu KASITLIDIR.
    # Bu satır "kaçı BELGESİZ" diye sorar — yeni açılan bir delik, tanımı
    # gereği `kasitli_bosluk` taşımaz, yani BURADA görünür.
    _ix = {y["ad"]: y for y in Y}
    # 🔴 ÖLÇÜT GENİŞLETİLDİ — 15 Ağustos 2026, ve sebebi ölçüldü.
    # İlk hâli yalnız `kasitli_bosluk` bayrağına bakıyordu; yani "belgeli"
    # ile "DOLGU NOKTASI" aynı şey sayılıyordu. İkisi ayrı:
    #     dolgu noktası = boşluğu TEMSİL etmek için konmuş nokta
    #     gerçek şehir  = var olan yer, o dönemde devletsiz
    # Riyad · Dir'iye · Buraydâ · Hâil… gerçek şehirler ve 1744 öncesinde
    # devletsizdiler — `CLAUDE.md §3` bunu BELGELEMİŞ ("1744 öncesi Necid").
    # Onlara `kasitli_bosluk` yazmak YANLIŞ olurdu: motorda (uret_petek.py
    # :1012) DELİK DOLDURMA MUAFİYETİ veriyor ve 1744 SONRASI meşru bir
    # doldurmayı da engellerdi.
    # ⇒ Soru "dolgu noktası mı" değil, **"gerekçesi YAZILI mı"** olmalı.
    def _belgeli(y):
        return (y.get("kasitli_bosluk") is True
                or bool((y.get("neden") or "").strip())
                or bool(y.get("bos")))
    belgesiz = sorted(ad for ad in sahipsiz if not _belgeli(_ix.get(ad, {})))
    nbz = len(belgesiz)
    durum1c = "✓" if nbz <= BEKLENEN_BELGESIZ else "✗"
    if nbz > BEKLENEN_BELGESIZ:
        ihlal = True
    print(f"Değişmez 1c {durum1c}  sahipsiz ve BELGESİZ: {nbz} "
          f"(tavan {BEKLENEN_BELGESIZ}) — belgeli {n1 - nbz}")
    if nbz > BEKLENEN_BELGESIZ:
        print("            🔴 YENİ DELİK — bu noktaların hiçbir gerekçesi yok. "
              "Ya dönem/kur: yazılacak ya kasitli_bosluk + bos: bayrağı:")
        for ad in belgesiz[:12]:
            print(f"              {ad}")
        if nbz > 12:
            print(f"              … ve {nbz - 12} tane daha (--ayrinti)")
    elif nbz < BEKLENEN_BELGESIZ:
        print(f"            ⚠️ TAVAN GEVŞEK — BEKLENEN_BELGESIZ = {nbz} yapılmalı. "
              f"Aradaki {BEKLENEN_BELGESIZ - nbz} puanlık gerçek regresyon GÖRÜNMEZ.")
    if args.ayrinti and belgesiz:
        for ad in belgesiz:
            y = _ix.get(ad, {})
            print(f"    BELGESİZ  {ad:<28} kur:{y.get('kur') or '-':<12} "
                  f"tur:{y.get('tur') or '-'}")

    # Değişmez 1b — pencere arası boşluk (örneklemesiz; kesitlerin kaçırdığını yakalar)
    _hepsi1b = degismez1b(Y)
    # BEYAN EDİLMİŞ olanı BEYAN EDİLMEMİŞTEN ayır — `1`/`1c` ikilisinin
    # aynısı. Beyan listesi ADI VE İKİ UCU birlikte tutar; biri bile
    # tutmazsa boşluk BEYANSIZ sayılır ve öter.
    bosluk = [b for b in _hepsi1b
              if (b[1], b[2], b[3]) not in BEYAN_EDILEN_BOSLUK]
    _beyanli = [b for b in _hepsi1b
                if (b[1], b[2], b[3]) in BEYAN_EDILEN_BOSLUK]
    durum1b = "✓" if len(bosluk) <= BEKLENEN_BOSLUK else "✗"
    if len(bosluk) > BEKLENEN_BOSLUK:
        ihlal = True
    print(f"Değişmez 1b {durum1b}  BEYANSIZ pencere arası boşluk: "
          f"{len(bosluk)} (beklenen {BEKLENEN_BOSLUK}) · beyanlı "
          f"{len(_beyanli)}/{len(BEYAN_EDILEN_BOSLUK)} — tam tarama")
    if len(_beyanli) < len(BEYAN_EDILEN_BOSLUK):
        # 🔴 Beyan edilmiş ama ARTIK VAR OLMAYAN boşluk = BAYAT BEYAN.
        # Kapanmış bir boşluğun listede kalması, yarın aynı yerde doğacak
        # GERÇEK bir boşluğu görünmez yapar.
        _kalan = {b[1] + " " + b[2] for b in _beyanli}
        for ad, bas, son in sorted(BEYAN_EDILEN_BOSLUK):
            if ad + " " + bas not in _kalan:
                print(f"            ⚠️ BAYAT BEYAN — {ad} {bas} → {son} "
                      f"artık boşluk DEĞİL; BEYAN_EDILEN_BOSLUK'tan ÇIKAR "
                      f"(yoksa aynı yerde doğacak gerçek boşluğu gizler)")
    for gun, ad, bas, son in (_beyanli if args.ayrinti else _beyanli[:5]):
        print(f"    🟢 beyanlı  {ad:<24} {bas} → {son}  ({gun} gün)")
    for gun, ad, bas, son in (bosluk if args.ayrinti else bosluk[:15]):
        print(f"    {ad:<28} {bas} → {son}  ({gun} gün sahipsiz)")
    if bosluk:
        print("            ⚠️ BU KONTROL YENİ (2026-07-30) ve ilk koşuda 20 boşluk buldu;")
        print("               hepsi ÖLÇÜLDÜ, düzeltme Oturum 0'a ait ve sırada. Başka bir")
        print("               oturum bunları görüp yerlesimler.js'e YAZMASIN — dosya devri")
        print("               sözle yapılır (CLAUDE.md §7 kilit kuralı). Bilinen küme:")
        print("               Varşova (Varşova Dükalığı 1806-1815 hiç yazılmamış) · Doha ·")
        print("               Bicâye · Hacıbey · Ankara bozgunu sonrası 16 Anadolu şehri")
        print("               (1402-07-28 → 09-15: Timur'un elindeydi, 'timurlu' yazılacak)")

    # Boşluk cinsi — kasitli_bosluk:true taşıyıp cinsi yazılmamış kayıt var mı
    cinssiz, cinsi_dagilim = bosluk_cinsi_denetimi(Y)
    durum_bc = "✓" if len(cinssiz) <= BEKLENEN_CINSSIZ else "✗"
    if len(cinssiz) > BEKLENEN_CINSSIZ:
        ihlal = True
    print(f"Boşluk cinsi {durum_bc}  cinsi yazılmamış: {len(cinssiz)} (beklenen {BEKLENEN_CINSSIZ}) "
          f"— dağılım: {', '.join(f'{k} {v}' for k, v in sorted(cinsi_dagilim.items()))}")
    if args.ayrinti and cinssiz:
        for ad in cinssiz:
            print(f"    {ad}")

    # Değişmez 2 — çekirdek/kuyruk ayrımıyla (KUYRUK_DOSYALARI yorumu)
    Y_cekirdek = [y for y in Y if y.get("_kaynak") not in KUYRUK_DOSYALARI]
    Y_kuyruk = [y for y in Y if y.get("_kaynak") in KUYRUK_DOSYALARI]
    kir, acik = degismez2(Y_cekirdek, O)
    n2_kirilma, n2_acik = len(kir), len(acik)
    durum2 = "✓" if n2_acik <= BEKLENEN_ACIK else "✗"
    if n2_acik > BEKLENEN_ACIK:
        ihlal = True
    print(f"\nDeğişmez 2  {durum2}  {n2_kirilma} kırılma, {n2_acik} açık (beklenen {BEKLENEN_ACIK})")
    if n2_kirilma != BEKLENEN_KIRILMA:
        print(f"            ! kırılma sayısı beklenenden farklı ({n2_kirilma} ≠ {BEKLENEN_KIRILMA}) — sadece bilgi")
    if args.ayrinti and acik:
        for d, tip, adlar, baslik, fark in acik:
            # ⚠️ "31 gün uzakta bir madde var" cümlesi TESELLİ VERİYORDU.
            # Ölçülmüş üç vaka: Sevâkin'in İngiliz kontrolüne geçişi "Reji
            # İdaresi kuruldu (tütün tekeli)" ile eşleşiyor · Asmara 1889
            # "Haydarpaşa demiryolu imtiyazı" ile · Hudeyde/Moha/Zebîd 1849
            # "Baltalimanı Sözleşmesi" ile. Üçünde de madde YAKIN ama ALÂKASIZ.
            # YAKINLIK ALÂKA DEĞİLDİR — satır bunu artık söylüyor.
            alakali = _madde_yeri_aniyor(baslik, adlar)
            im = "" if alakali else "   ⚠️ madde bu yerlerden BAHSETMİYOR"
            print(f"    {d}  {tip:<7} {', '.join(adlar):<40} en yakın madde {fark} gün uzakta: {baslik}{im}")

    # ---- Değişmez 2'nin `s:` boyutu — ON AYLIK KÖRLÜK, bilinen borç olarak açıldı
    kir_s, acik_ham = degismez2(Y_cekirdek, O, ("s",), yer_sarti=True)
    # ÜÇÜNCÜ SINIF: "maddesi bu kronolojide OLAMAZ" (bkz. kapsam_disi)
    acik_kapsam, disi_s = kapsam_disi(Y, acik_ham)
    # DÖRDÜNCÜ KOVA: `YYYY-01-01` — günü bilinmeyen kırılma (bkz. yil_temsili_ayir)
    yil_borc_s, acik_s = yil_temsili_ayir(acik_kapsam)
    durum2s = "✓" if len(acik_s) <= BEKLENEN_ACIK_S else "✗"
    if len(acik_s) > BEKLENEN_ACIK_S:
        ihlal = True
    print(f"Değişmez 2s {durum2s}  {len(kir_s)} YABANCI kırılması · "
          f"{len(acik_s)} AÇIK (tavan {BEKLENEN_ACIK_S}) · "
          f"{len(disi_s)} KAPSAM DIŞI · {len(yil_borc_s)} YIL-TEMSİLÎ BORÇ")
    print( "            i AÇIK = ±30 günde maddesi olan AMA o maddenin kırılan")
    print( "              YERİ ya da TARAFLARI anmadığı kırılma (20 Eylül 2026:")
    print( "              takvim yakınlığı tek başına artık kapatmıyor).")
    # 🆕 KAPANIŞIN SINIFI (5 Ekim 2026) — bkz. KAPANIS_2S yorumu.
    _k_yer = KAPANIS_2S["yer"]
    _k_trf = KAPANIS_2S["yalniz_taraf"]
    _k_top = _k_yer + _k_trf
    _k_mtrf = KAPANIS_2S["maskeli_yalniz_taraf"]
    _k_trf_tum = _k_trf + _k_mtrf      # tavanın sorduğu sayı (6 Ekim 2026)
    _trf_asim = _k_trf_tum > BEKLENEN_2S_YALNIZ_TARAF
    print(f"Değişmez 2sk {'🧊' if not _trf_asim else '⚠️'}  kapanışın SINIFI: "
          f"{_k_top} kapalı = {_k_yer} YER anılarak + {_k_trf} YALNIZ TARAF ile "
          f"· yalnız-taraf görünür+maskeli {_k_trf_tum} (tavan {BEKLENEN_2S_YALNIZ_TARAF})")
    # 🆕 6 Ekim 2026 — GÜN / OCAK-1 AYRI SÜTUN (bkz. KAPANIS_2S yorumu): OCAK-1 birim
    #   başına sayılır, maskelenmez; maske yalnız gün kovalarındadır.
    print(f"            GÜN    YER {KAPANIS_2S['gun_yer']:5} · TARAF {KAPANIS_2S['gun_yalniz_taraf']:5}"
          f" · maskeli YER {KAPANIS_2S['maskeli_yer']} · TARAF {_k_mtrf}")
    print(f"            OCAK-1 YER {KAPANIS_2S['ocak1_yer']:5} · TARAF {KAPANIS_2S['ocak1_yalniz_taraf']:5}"
          f" · maske YOK (yıl-temsilî kova birim başına sayılır)")
    _2s_es_ad_rapor()          # 🆕 KELIME-CAKISMA-YER-1006b
    _k_mask = KAPANIS_2S["acik_kovada"]
    if _k_mask:
        print(f"            🔴 MASKE: {_k_mask} birim AÇIKLANMIŞ olduğu hâlde SAYILMIYOR "
              f"(YER {KAPANIS_2S['maskeli_yer']} · TARAF {_k_mtrf}) —")
        print(f"               maskeli TARAF: {_k_mtrf}  ← tavanın içinde, SESSİZ DEĞİL")
        print( "               kovaları TEK bir eksik yüzünden açık kaldı. `degismez2` güne")
        print( "               göre tek kova kurar; kovadaki bir yer açıklanmazsa kovadaki")
        print( "               HİÇBİR birim kapalı sayılmaz. Ölçülen vaka (6 Ekim 2026):")
        print( "               1918-11-11 kovası 28 YER + 75 TARAF açıklanmış, AÇIKLANMAMIŞ 4")
        print( "               (Częstochowa · Gdansk · Varşova · Łódź).")
        print(f"               ⇒ Görünür {_k_top} bu maskenin ARKASINDAN okunuyor. Maske")
        print( "                 kalkarsa görünür sayı BÜYÜR ama veri KÖTÜLEŞMEZ; tavan bu")
        print( "                 yüzden görünür+maskeli TOPLAMA kuruludur.")
    print( "            🔴 'YALNIZ TARAF' kapanışı YER DÜZEYİNDE DOĞRULANMAMIŞTIR:")
    print( "               ölçtüğü şey 'o gün o DEVLETİN bir olayı var', 'bu YER o gün")
    print( "               el değiştirdi' DEĞİL. Künyeden devralınmış sahte günler")
    print( "               (D207) tam bu kovada saklanır — Avusturya-109 böyle")
    print( "               yakalandı (109 nokta tek güne, günün kaynak desteği SIFIR).")
    print( "            i Bu bir İHLAL DEĞİL, BORÇtur: AÇIK sayısı ve hüküm etkilenmez.")
    print( "              Tavan yalnız GERİLEMEYİ bloke eder; iyileşince indirilir.")
    if _trf_asim:
        print(f"            ⚠️ TAVAN AŞILDI ({_k_trf_tum} > {BEKLENEN_2S_YALNIZ_TARAF}) — "
              f"yer düzeyinde doğrulanmamış kapanış ARTTI; yeni künye-devralması")
        print( "               yazılmış olabilir. İhlal değil, ama SINIFI istenir.")
    elif _k_trf_tum < BEKLENEN_2S_YALNIZ_TARAF:
        print(f"            🟢 İYİLEŞME: tavan {BEKLENEN_2S_YALNIZ_TARAF} → "
              f"{_k_trf_tum} yapılabilir ({BEKLENEN_2S_YALNIZ_TARAF - _k_trf_tum} birim).")
    if len(yil_borc_s) > BEKLENEN_2S_YIL_BORC:
        print(f"            ⚠️ YIL-TEMSİLÎ BORÇ tavanı aşıldı "
              f"({len(yil_borc_s)} > {BEKLENEN_2S_YIL_BORC}) — ihlal DEĞİL, "
              f"ama yeni `YYYY-01-01` kırılması yazılmış olabilir.")
    print(f"            i KAPSAM DIŞI = Osmanlı küresine {KAPSAM_ESIGI_KM:.0f} km'den"
          f" uzak; maddesi bu kronolojide OLAMAZ, yazılmamış DEĞİL.")
    if disi_s and args.ayrinti:
        for r in sorted(disi_s, key=lambda x: -x[5])[:10]:
            print(f"    {r[0]}  {r[5]:6.0f} km  {', '.join(r[2][:2])[:40]}")

    # ── Degismez 2i — ISGAL kirilmasi (bkz. BEKLENEN_ACIK_ISG yorumu)
    kir_i, acik_i = degismez2(Y_cekirdek, O, ("isg",))
    durum2i = "✓" if len(acik_i) <= BEKLENEN_ACIK_ISG else "✗"
    if len(acik_i) > BEKLENEN_ACIK_ISG:
        ihlal = True
    print(f"Değişmez 2i {durum2i}  {len(kir_i)} İŞGAL kırılması, {len(acik_i)} açık "
          f"(tavan {BEKLENEN_ACIK_ISG})")
    if acik_i:
        for d, tip, adlar, baslik, fark in acik_i[:5]:
            print(f"    {d}  ({len(adlar):3d}) {', '.join(adlar[:3])[:44]:44s}"
                  f" | en yakın {fark}g: {baslik[:34]}")
    print( "            i iki yabancı devlet arasındaki devir de haritada renk")
    print( "              değiştirir; Değişmez 2 bunu bugüne kadar hiç sormadı.")
    if acik_s:
        for d, tip, adlar, baslik, fark in (acik_s if args.ayrinti else
                                            sorted(acik_s, key=lambda r: -len(r[2]))[:8]):
            print(f"    {d}  ({len(adlar):3d}) {', '.join(adlar[:3])[:44]:44s}"
                  f" | en yakın {fark}g: {baslik[:38]}")
        if not args.ayrinti and len(acik_s) > 8:
            print(f"    … {len(acik_s)-8} satır daha (--ayrinti)")

    # ---- İŞ KUYRUĞU — borç DEĞİL, tavana KATILMAZ, çıkış koduna etkimez
    if Y_kuyruk:
        for dosya in KUYRUK_DOSYALARI:
            Yk = [y for y in Y_kuyruk if y.get("_kaynak") == dosya]
            if not Yk:
                continue
            k_dv, a_dv = degismez2(Yk, O)
            k_s, a_s = degismez2(Yk, O, ("s",))
            print(f"Kuyruk      i  {dosya}: {len(Yk)} nokta · "
                  f"{len(k_dv) + len(k_s)} kırılma · "
                  f"{len(a_dv) + len(a_s)} MADDESİZ — iş kuyruğu, borç değil")
        print( "            i tavana katılmaz (borç etiketi alarmı uyuşturur —")
        print( "              2s 119→192 vakası); kuyruk EKSİLİR: madde yazıldıkça")
        print( "              iner, düşmüyorsa VERİ KRONOLOJİ'ye haber ver.")

    # ---- Değişmez 2'nin AYNADAKİ HÂLİ — kırılmasız madde
    # 14 Kasım 2026 (KASA kararı, denetim/D2T-EKSIK-KIRILMA-1114.md): 2t'nin
    # kırılma havuzu KUYRUK dosyalarını da kapsar. Madde haritada kuyruk dosyasındaki
    # bir noktanın kırılmasıyla görünüyorsa (Avignon, Montpellier, Tver…) "kırılmasız"
    # değildir; çekirdek havuz onu göremediği için yanlış sayıyordu. YALNIZ 2t
    # genişler: Değişmez 2/2s/2i ve öteki sayaçlar `Y_cekirdek`te kalır (ölçüt
    # gevşetilmedi, 2t sayısı yalnız DÜŞER).
    Y_tum_2t = Y_cekirdek + Y_kuyruk
    kir_2t, _ = degismez2(Y_tum_2t, O)
    kir_s_2t, _ = degismez2(Y_tum_2t, O, ("s",), yer_sarti=True)
    kir_isg, _ = degismez2(Y_tum_2t, O, ("isg",))
    ksiz = kirilmasiz_madde(kir_2t, kir_s_2t, O, kir_isg)
    durum2t = "✓" if len(ksiz) <= BEKLENEN_KIRILMASIZ else "✗"
    if len(ksiz) > BEKLENEN_KIRILMASIZ:
        ihlal = True
    print(f"Değişmez 2t {durum2t}  kırılmasız madde: {len(ksiz)} (tavan "
          f"{BEKLENEN_KIRILMASIZ}) — bilinen borç")
    print( "            i kronoloji 'Girit Mehmed Ali'ye bırakıldı' diyor ama")
    print( "              hiçbir nokta el değiştirmiyor — madde var, kırılma yok.")
    if ksiz:
        say = {}
        for o in ksiz:
            say[o.get("k")] = say.get(o.get("k"), 0) + 1
        print("            tür dağılımı: " + ", ".join(f"{k}×{v}" for k, v in
                                                       sorted(say.items(), key=lambda x: -x[1])))
        print( "            ⚠️ `antlasma` çoğunlukla MEŞRU: statükoyu teyit eden")
        print( "               barış (Kasr-ı Şirin, Zitvatorok) o gün sınır oynatmaz.")
        yeni_k, kapanan_k, boy_k = kirilmasiz_defteri(
            ksiz, yaz="--defter-yaz" in sys.argv)
        if boy_k == 0:
            print("            i 2t defteri BOŞ — ilk kez yazmak için: --defter-yaz")
        else:
            print(f"            2t defteri: {boy_k} kayıt · YENİ {len(yeni_k)} · "
                  f"KAPANAN {len(kapanan_k)}")
            for k in yeni_k[:10]:
                print(f"              + YENİ    {k[:78]}")
            for k in kapanan_k[:6]:
                print(f"              - KAPANAN {k[:78]}")
        print( "               ASIL SİNYAL `fetih` — bir yer fethedilip hiçbir nokta")
        print( "               el değiştirmemişse ya madde ya veri yanlıştır.")
        for o in [x for x in ksiz if x.get("k") == "fetih"]:
            print(f"    {o['t']}  {o.get('b','')[:62]}")

    # Değişmez 3
    celiskiler = degismez3(Y)
    n3 = len(celiskiler)
    # 🔴 BU BİR DEĞİŞMEZ DEĞİL, SAYAÇ — ölçülerek düşürüldü (31 Temmuz 2026).
    # Koordinatör "farklı egemen olanları sayma" diye daraltma önerdi; ölçüm
    # geriye SIFIR bıraktı: 389 çelişkinin 389'u "farklı egemen", yani
    # çelişkinin TANIMI. Daraltılacak gürültü ile korunacak sinyal ayrı kümeler
    # değil — tek sebebin sonucu: `m:` alanı ZAMANSIZ.
    #
    # ⇒ §34 gereği bu bir ölçüm değil sayaçtır: hiçbir veri hatasında farklı
    #   cevap veremez, yalnız YERLEŞİM EKLENDİKÇE artar. "390 kusur var" diye
    #   okunması yanlış okumadır ve bu sunum tam olarak ona yol açıyordu.
    # ⇒ Bu yüzden ✗ YOK, tavan YOK, çıkış koduna etki YOK.
    #   Tavanı olan şey ölçüttür; sayacın tavanı olmaz.
    # ⇒ Gerçek çözüm ZAMANLI `m:` (VERI-YAPISI.md borcu). O gelene kadar bu
    #   sayı mekanik olarak artacak ve BU BİR GERİLEME DEĞİLDİR.
    print(f"\nSayaç       ·  {n3} `m:`/egemen uyuşmazlığı — ŞEMA borcu, veri kusuru DEĞİL")
    print( "               `m:` zamansız; her yeni yerleşim bu sayıyı artırır.")
    print( "               Tavanı yok, ihlal değil — bkz. MIMARI.md §3.4")
    if args.ayrinti and celiskiler:
        for g, ad, m, a, b in celiskiler:
            print(f"    {g}  {ad:<20} (m:{m})  yerleşim={a:<10} merkez={b}")

    # ── Değişmez 3z — ZAMAN AYAĞI (`ALTYAPI ④`) ──────────────────────
    # Aynı soruyu `kd:` üzerinden sorar. Asıl bilgi ÜÇÜNCÜ satırdadır:
    # borcun ne kadarı ÖDENMİŞ. Bugün 0; ödendikçe iki sayı AYRIŞACAK ve
    # ayrışma BEKLENEN davranıştır, gerileme değil.
    zamanli, gercek_kd = degismez3z(Y)
    n3z = len(zamanli)
    print(f"\nDeğişmez 3z ·  zamansız (`m:`) {n3}  |  zamanlı (`kd:`) {n3z}"
          f"  |  gerçek `kd:` yazılı kayıt: {gercek_kd}")
    if gercek_kd == 0:
        print( "               ⚠️ Hiçbir kayıtta gerçek `kd:` YOK — ikisi eşit")
        print( "               olmalı. Bu bir BAŞARI değil, TABAN ölçümüdür.")
        if n3z != n3:
            ihlal = True
            print(f"               🔴 EŞİT DEĞİL ({n3z} ≠ {n3}) — `kd_oku`")
            print( "               türetmesi BOZUK. Denetim değil OKUYUCU hatası.")
    else:
        print(f"               🟢 {gercek_kd} kayıt gerçek zaman derinliği taşıyor;")
        print( "               iki sayının AYRIŞMASI beklenen davranıştır.")

    # ── Değişmez 4 — HAYALET DEVLET ──────────────────────────────────
    hayalet, kunyesiz, olculdu, asan, once, cok_harita = degismez4(Y)
    if not olculdu:
        print("\nDeğişmez 4  ⚠️  ÖLÇÜLEMEDİ — node yok ya da devletler.js "
              "ayrıştırılamadı.")
        print("               ⚠️ 'ölçülemedi' TEMİZ DEĞİLDİR. Ayrı kova.")
        olculemedi("Değişmez 4", "node yok ya da devletler.js ayrıştırılamadı")
    else:
        t_hata, t_n, t_eksik = degismez4t(_DEVLETLER_HAM or [])
        if t_hata:
            ihlal = True
        print(f"\nDeğişmez 4t {'✗' if t_hata else '✓'}  {len(t_hata)} bozuk `taninma:` dilimi "
              f"(dilim {t_n}) — şema · ömür · çakışma")
        for kid, neden in t_hata:
            print(f"    {kid:<28} {neden}")
        if t_eksik:
            print(f"               i taninma yazılmamış tanınmamış/fiilî künye: {len(t_eksik)} "
                  f"(ihlal değil): {', '.join(t_eksik)}")
        n4 = len(hayalet)
        durum4 = "✓" if n4 <= BEKLENEN_HAYALET else "✗"
        if n4 > BEKLENEN_HAYALET:
            ihlal = True
        print(f"\nDeğişmez 4  {durum4}  {n4} hayalet dönem "
              f"(beklenen {BEKLENEN_HAYALET}) — devlet ömrü dışında boyama")
        if n4 < BEKLENEN_HAYALET:
            print(f"               ⚠️ TAVAN GEVŞEK — BEKLENEN_HAYALET = {n4} "
                  f"yapılmalı. Aradaki {BEKLENEN_HAYALET - n4} puanlık "
                  f"gerçek regresyon GÖRÜNMEZ.")
        print(f"               tolerans {HAYALET_TOLERANS_GUN} gün: bölgesel "
              f"teslim gecikmesi MEŞRU, yıllar mertebesi DEĞİL")
        for ad, kim, f, t, sebep in hayalet[:12]:
            print(f"    {ad:<24} {kim:<16} {f}→{t}  {sebep}")
        if n4 > 12:
            print(f"    … {n4 - 12} tane daha (--ayrinti)")

        # ── Değişmez 4c — DÖNEM DEVLETİN ÖLÜMÜNÜ AŞIYOR (ÜÇÜNCÜ DAL) ──
        # AYRI SAYAÇ · AYRI TAVAN: `BEKLENEN_HAYALET`e KARIŞTIRILMAZ.
        n4c = len(asan)
        durum4c = "✓" if n4c <= BEKLENEN_ASAN else "✗"
        if n4c > BEKLENEN_ASAN:
            ihlal = True
        print(f"\nDeğişmez 4c {durum4c}  {n4c} dönem devletin ÖLÜMÜNÜ AŞIYOR "
              f"(beklenen {BEKLENEN_ASAN})")
        print( "               ⚠️ 4'ten AYRI KOVA: orada dönem devletin ömrünün "
               "TAMAMEN dışında,")
        print( "                  burada İÇİNDE başlayıp ölümünü aşıyor — "
               "başlangıç testine takılmaz.")
        if n4c < BEKLENEN_ASAN:
            print(f"               ⚠️ TAVAN GEVŞEK — BEKLENEN_ASAN = {n4c} "
                  f"yapılmalı; aradaki {BEKLENEN_ASAN - n4c} GÖRÜNMEZ.")
        if asan:
            _kimlik = {}
            for _a, _k, _f, _t, _kt, _yil in asan:
                d = _kimlik.setdefault(_k, [0, 0.0, _kt])
                d[0] += 1
                d[1] = max(d[1], _yil)
            print( "               en çok aşan kimlikler "
                   "(dönem sayısı · en büyük aşma):")
            for _k, (_n, _en, _kt) in sorted(
                    _kimlik.items(), key=lambda x: -x[1][0])[:10]:
                print(f"    {_k:<26} {_n:4d} dönem · en büyük {_en:6.1f} yıl "
                      f"· künye {_kt}'te bitiyor")
            if args.ayrinti:
                for _a, _k, _f, _t, _kt, _yil in asan:
                    print(f"      {_a:<22} {_k:<18} {_f}→{_t}  "
                          f"künye {_kt}  +{_yil:.1f} yıl")
            else:
                print(f"               ({len(_kimlik)} kimlik — tamamı için "
                      f"--ayrinti)")
        print( "               🔴 DÜZELTME BİR TARİH KARARIDIR (`§3.5`): sınırı "
               "aşan dönemi BÖLMEK")
        print( "                  mekanik iş değil — ardıl künye hangi gün "
               "devraldı, kaynağa sorulur.")

        # ── Değişmez 4d — DÖNEM DEVLETİN DOĞUMUNDAN ÖNCE BAŞLIYOR ─────
        n4d = len(once)
        durum4d = "✓" if n4d <= BEKLENEN_ONCE else "✗"
        if n4d > BEKLENEN_ONCE:
            ihlal = True
        print(f"\nDeğişmez 4d {durum4d}  {n4d} dönem devletin DOĞUMUNDAN ÖNCE "
              f"başlıyor (beklenen {BEKLENEN_ONCE})")
        # 🔴 BU CÜMLE ÇIKTIDA KALACAK — sebebi ölçülmüş: bir sonraki oturum
        #   bu sayıyı BORÇ sanıp DOĞRU VERİYİ düzeltmeye kalkabilir.
        #   (`§11` — "aracın söylediğini yapmadan önce aracın ne ölçtüğünü
        #    anla": orada bir öneri altı noktayı 1020 km taşıyacaktı.)
        print( "               ⚠️ BU BİR KUSUR SAYISI DEĞİL, BİR SORU SAYISIDIR —")
        print( "                  `isvec` künyesi 1523'te (Vasa) başlıyor; veri "
               "daha erken")
        print( "                  'İsveç' diyorsa KÜNYENİN DAR olması da olabilir. "
               "Çare çoğu")
        print( "                  zaman künyeyi GENİŞLETMEKTİR, veriyi kısaltmak "
               "değil.")
        if once:
            _k2 = {}
            for _a, _k, _f, _t, _kf, _yil in once:
                d = _k2.setdefault(_k, [0, 0.0, _kf])
                d[0] += 1
                d[1] = max(d[1], _yil)
            for _k, (_n, _en, _kf) in sorted(
                    _k2.items(), key=lambda x: -x[1][0])[:10]:
                print(f"    {_k:<26} {_n:4d} dönem · en erken {_en:6.1f} yıl "
                      f"· künye {_kf}'te kuruluyor")
            if args.ayrinti:
                for _a, _k, _f, _t, _kf, _yil in once:
                    print(f"      {_a:<22} {_k:<18} {_f}→{_t}  "
                          f"künye {_kf}  −{_yil:.1f} yıl")
            else:
                print(f"               ({len(_k2)} kimlik — tamamı için "
                      f"--ayrinti)")

        # ── SARAN — dönem künyeyi İKİ UÇTAN da aşıyor (4c ∩ 4d) ────────
        _s4c = {(a, k, f, t) for a, k, f, t, _x, _y in asan}
        _s4d = {(a, k, f, t) for a, k, f, t, _x, _y in once}
        saran = _s4c & _s4d
        n4s = len(saran)
        durum4s = "✓" if n4s <= BEKLENEN_SARAN else "✗"
        if n4s > BEKLENEN_SARAN:
            ihlal = True
        print(f"\nDeğişmez 4s {durum4s}  {n4s} dönem künyeyi TAMAMEN SARIYOR "
              f"(beklenen {BEKLENEN_SARAN})")
        print( "               🔴 AYRI KOVA DEĞİL KESİŞİM — 4c ∩ 4d. ÜÇÜ "
               "TOPLANMAZ:")
        print(f"                  4c yalnız {len(_s4c) - n4s} · 4d yalnız "
              f"{len(_s4d) - n4s} · ikisi birden {n4s} · BİRLEŞİK "
              f"{len(_s4c | _s4d)}")
        print( "               📌 Bir dönem künyeyi tamamen sarıyorsa o kimlik "
               "bir DEVLET olarak")
        print( "                  değil bir BÖLGE ETİKETİ olarak kullanılıyor "
               "olabilir — `§3.5`in")
        print( "                  `iran` vakası (künye Pehlevî İran'ı, veri "
               "ortaçağ Persia'sı).")
        if saran:
            _k3 = {}
            for _a, _k, _f, _t in saran:
                _k3[_k] = _k3.get(_k, 0) + 1
            # eşitlik kırıcı ad: `saran` bir KÜME, eşit sayılılar yoksa tohuma
            # göre sıralanıyordu (YIL-DOLGU-1008 · DENETLE-TARIH-KALAN-1008)
            for _k, _n in sorted(_k3.items(), key=lambda x: (-x[1], x[0]))[:8]:
                print(f"    {_k:<26} {_n:4d} dönem")
        if kunyesiz:
            kim_say = {}
            for _, kim in kunyesiz:
                kim_say[kim] = kim_say.get(kim, 0) + 1
            print(f"               🔴 {len(kunyesiz)} dönem KÜNYESİZ kimlik "
                  f"kullanıyor ({len(kim_say)} ayrı kimlik) — ne `id:` ne "
                  f"`harita:` ile çözülüyor, GERÇEK borç")
            for kim, n in sorted(kim_say.items(), key=lambda x: -x[1])[:6]:
                print(f"                 {kim:<20} {n} dönem")
        else:
            print("               ✓ künyesiz kimlik: 0 — her `s:d` bir "
                  "künyeye çözülüyor (`id:` ∪ `harita:`)")
        if cok_harita:
            # 🔴 ÇOK KÜNYELİ TAKMA AD — tarihe göre seçilemedi, SESSİZCE
            #   BİRİ ALINMADI. `§3.5`in "künye dar" vakası olabilir: bir
            #   `harita:` anahtarı, iki ayrı polity (ölçülen aday: sardinya).
            _ch = {}
            for _a, _k, _ids, _f, _t in cok_harita:
                _ch.setdefault(_k, (_ids, 0))
                _ch[_k] = (_ids, _ch[_k][1] + 1)
            # 🔴 METİN 1 EKİM 2026'DA DÜZELTİLDİ — eskisi "ölçülemedi"
            #   diyordu ve BİRLEŞİM SINAVI eklendikten sonra bu YANLIŞ bir
            #   beyan oldu: kesin seçim yapılamıyor AMA kaba sınav KOŞUYOR.
            #   Aynı gece Altınorda'da düzeltilen kusurun aynısı: kaydın
            #   kendi beyanı kaynak hakkında yanlış şey söylüyordu.
            #   ⇒ "ölçülemedi" ile "KESİN ölçülemedi, KABA sınavı geçti"
            #     aynı şey değildir; ikincisi bir SONUÇ, birincisi bir BOŞLUK.
            print(f"               🟡 {len(cok_harita)} dönem ÇOK KÜNYELİ "
                  f"`harita:` takma adı ({len(_ch)} ad) — KESİN künye tarihe "
                  f"göre seçilemedi; BİRLEŞİM penceresiyle sınandı ve geçti")
            for _k, (_ids, _n) in sorted(_ch.items(), key=lambda x: -x[1][1]):
                print(f"                 {_k:<20} {_n} dönem → {_ids}")

    # ── Değişmez 5 — HAYALET YERLEŞİM ────────────────────────────────
    celiski, suphe, kursuz, muaf5 = degismez5(Y)
    n5 = len(celiski)
    durum5 = "✓" if n5 <= BEKLENEN_HAYALET_YERLESIM else "✗"
    if n5 > BEKLENEN_HAYALET_YERLESIM:
        ihlal = True
    print(f"\nDeğişmez 5  {durum5}  {n5} çelişki "
          f"(beklenen {BEKLENEN_HAYALET_YERLESIM}) — dönem `kur:`dan ÖNCE başlıyor")
    # 5a-muaf — DEVİR BEYANI. Tavan FREEZE'dir, onay değil: yalnız GERİLEME
    # bloke eder. Muafiyet bir kapanış kanıtı DEĞİLDİR — devrin çalıştığı
    # ancak koşudan sonra peteğin komşulara geçtiği ölçülerek görülür.
    if muaf5 or BEKLENEN_DEVIR_BEYANI:
        durum5m = "✓" if len(muaf5) <= BEKLENEN_DEVIR_BEYANI else "✗"
        if len(muaf5) > BEKLENEN_DEVIR_BEYANI:
            ihlal = True
        print(f"Değişmez 5a-muaf {durum5m}  {len(muaf5)} kayıt `devir_beyani` "
              f"ile muaf (tavan {BEKLENEN_DEVIR_BEYANI}) — motorun petek "
              f"devri BU BİÇİMLE tetikleniyor")
        for ad, kur, ilk, kim, yil, beyan in muaf5[:6]:
            print(f"    {ad:<24} kur:{kur}  ilk dönem {ilk} ({kim})  "
                  f"{yil:.1f} yıl ÖNCE  · beyan: {beyan[:60]}")
    for ad, kur, ilk, kim, yil in celiski[:12]:
        print(f"    {ad:<24} kur:{kur}  ilk dönem {ilk} ({kim})  "
              f"{yil:.1f} yıl ÖNCE")
    if n5 > 12:
        print(f"    … {n5 - 12} tane daha (--ayrinti)")
    # 5b — BORÇ LİSTESİ, ihlal DEĞİL. Çıkış kodunu etkilemez.
    print(f"Değişmez 5b i  {len(suphe)} nokta: `kur:` YOK ve ilk dönemi "
          f"{1281 + SUPHE_ESIK_YIL}'den sonra başlıyor")
    print( "               ⇒ İHLAL DEĞİL, BORÇ LİSTESİ. Bir nokta gerçekten")
    print( "                 eski olup ilk kaydı geç başlıyor OLABİLİR — ama")
    print( "                 sayılmayan borç yarın kusur diye keşfedilir.")
    if suphe:
        for ad, ilk, kim, la, lo in (suphe if args.ayrinti else suphe[:10]):
            print(f"                 {ad:<26} ilk {ilk} ({kim:<14}) "
                  f"{la:7.2f},{lo:8.2f}")
        if not args.ayrinti and len(suphe) > 10:
            print(f"                 … {len(suphe) - 10} tane daha (--ayrinti)")
    # 5c — İKİ SÜZGEÇ ARASINDAN GEÇEN SINIF (NOKTA SİBİRYA 2, M-0121)
    print(f"Değişmez 5c i  {len(kursuz)} nokta: `kur:` HİÇ YOK ve 1281'de "
          f"ZATEN SAHİPLİ")
    print( "               🔴 BU SAYI KÜRESEL OLARAK İŞE YARAMAZ ve sebebini")
    print( "                 yazıyorum: Bursa · Konya · Kahire de bu kovada,")
    print( "                 üçü de MEŞRU. 1281'de var olmak Anadolu'da")
    print( "                 normaldir, SİBİRYA'da şüphelidir — yani anlamı")
    print( "                 BÖLGEYE bağlı ve bu dal bölge bilmiyor.")
    print( "               ⇒ KULLANIMI: kendi kutunda süz. Aşağıdaki DOSYA")
    print( "                 dağılımı o yüzden basılıyor — bir araştırma")
    print( "                 partisi kendi dosyasının satırına bakar.")
    print( "               ⚠️ `tur:\"bolge\"` dolgu noktaları DIŞARIDA tutuldu")
    print( "                 (kurulmazlar, hep vardırlar). Kalanı meşru/şüpheli")
    print( "                 diye ayırmak ARAŞTIRMADIR — bu dal nereye")
    print( "                 BAKILACAĞINI söyler, ne YAZILACAĞINI değil.")
    if kursuz:
        _kay = {}
        for r in kursuz:
            _kay[r[4]] = _kay.get(r[4], 0) + 1
        for _d, _n in sorted(_kay.items(), key=lambda x: -x[1])[:8]:
            print(f"                 {_d:<34} {_n}")
        if args.ayrinti:
            for ad, ilk, kim, tur, kay, la, lo in kursuz:
                print(f"                   {ad:<28} {tur:<7} ilk {ilk} "
                      f"({kim:<14}) {la:7.2f},{lo:8.2f}")

    # ── Değişmez 7 — ENKLAV SORGUSU ──────────────────────────────────
    d7isg = {}
    d7, d7muaf = degismez7(Y, isg_kova=d7isg)
    n7 = len(d7)
    _asim = n7 > BEKLENEN_ENKLAV_SORGU
    if _asim:
        durum7 = "🧊" if KAMPANYA_DONDURMA else "✗"
    else:
        durum7 = "🧊" if KAMPANYA_DONDURMA else "✓"
    if _asim and not KAMPANYA_DONDURMA:
        ihlal = True
    print(f"\nDeğişmez 7  {durum7}  {n7} sorgusuz enklav "
          f"(beklenen {BEKLENEN_ENKLAV_SORGU}) — kopuk gövde, koridor sorulmadı")
    if KAMPANYA_DONDURMA:
        print( "            🧊 TABAN DONDU — Emre'nin hükmü (25 Eylül 2026): kampanya")
        print( "               boyunca yükseltilmez, KAMPANYA SONUNDA bir kez hesaplanır.")
        if _asim:
            print(f"               ⚠️ ŞU AN {n7 - BEKLENEN_ENKLAV_SORGU} AŞIM VAR ve bu İHLAL "
                  f"SAYILMIYOR — sayı")
            print( "                  saklanmıyor, hükmü erteleniyor. Aşımın SINIFI aşağıdaki")
            print( "                  kovalardan okunur; A-koridor ise çare ara nokta, C-hakiki")
            print( "                  ise çare `enklav:true` ya da muafiyet kusuru.")
        print( "               🔴 Kampanya bitince `KAMPANYA_DONDURMA = False` — yapılmazsa")
        print( "                  bu dondurma bir GEVŞETMEYE dönüşür (`D004`).")
    print( "            muaf: " + " · ".join(f"{k} {v}" for k, v in d7muaf.items()))
    print( "            🔴 BU DAL VERİ DEĞİL YÖNTEM ÖLÇER. Bir ada, veri YANLIŞ")
    print( "               olduğu için de DOĞRU olduğu için de doğar. Aşağıdaki")
    print( "               liste *\"burada bir SORU SORULMADI\"* der, *\"burası")
    print( "               YANLIŞ\"* DEMEZ. Kayıtları silerek kapatmak, hakiki")
    print( "               enklavları yok etmek olur.")
    if n7 < BEKLENEN_ENKLAV_SORGU:
        if KAMPANYA_DONDURMA:
            print(f"            🧊 TAVAN GEVŞEK ({BEKLENEN_ENKLAV_SORGU - n7} puan) ama "
                  f"DONDURMA yüzünden İNDİRİLMİYOR —")
            print( "               indirmek de bir oynatmadır. Kampanya sonunda tek seferde.")
        else:
            print(f"            ⚠️ TAVAN GEVŞEK — BEKLENEN_ENKLAV_SORGU = {n7} "
                  f"yapılmalı. Aradaki {BEKLENEN_ENKLAV_SORGU - n7} puanlık gerçek "
                  f"gerileme GÖRÜNMEZ.")
    _kova = {}
    for r in d7:
        _kova[r["kova"]] = _kova.get(r["kova"], 0) + 1
    _tarif = {"A-koridor":   "ana gövde ≤300 km ⇒ ARADAKİ KAYITLARA dönem yazılmalı mı?",
              "B-bilinmiyor": "300-800 km ⇒ kaynak susuyorsa KAYDET, uydurma",
              "C-hakiki":    "800 km üstü / gövdesiz ⇒ muhtemelen HAKİKİ enklav, "
                             "çare `enklav:true`"}
    for _k in ("A-koridor", "B-bilinmiyor", "C-hakiki"):
        print(f"            {_k:<13} {_kova.get(_k, 0):4d}   {_tarif[_k]}")
    for _k in ("A-koridor", "B-bilinmiyor", "C-hakiki"):
        _l = [r for r in d7 if r["kova"] == _k]
        if not _l:
            continue
        print(f"    ── {_k} ({len(_l)})")
        for r in (_l if args.ayrinti else _l[:6]):
            _ada = "+".join(r["ada"])
            _ada = _ada if len(_ada) <= 46 else _ada[:43] + "…"
            _km = f"{r['ana_km']:7.0f} km" if r["ana_km"] is not None else "  gövdesiz"
            print(f"       {r['gun']}  {r['yerlesim'][:22]:<22} → {r['sahip'][:14]:<14}"
                  f" {_km}  ada: {_ada}")
        if not args.ayrinti and len(_l) > 6:
            print(f"       … {len(_l) - 6} tane daha (--ayrinti)")
    # `isg:` — İŞGAL SINIFI (6 Ekim 2026). Ana sayıya KATILMAZ, tavanı yok:
    # bu satır yalnız "işgal kaydı D7'den sessizce düşmesin" diye var.
    _il = d7isg["ihlal"]
    print(f"            isg: {len(_il)} işgal cebi (işgalcinin fiilî gövdesinden kopuk; "
          f"ana sayıya KATILMADI) · {d7isg['egemen-isgal-altinda']} egemen "
          f"dönemi işgal altında başlıyor (sorulmadı)")
    print( "                 isg muaf: " + " · ".join(f"{k} {v}" for k, v in d7isg["muaf"].items()))
    for r in (_il if args.ayrinti else _il[:6]):
        _km = f"{r['ana_km']:7.0f} km" if r["ana_km"] is not None else "  gövdesiz"
        print(f"       {r['gun']}  {r['yerlesim'][:22]:<22} → {r['sahip'][:18]:<18}"
              f" {_km}  ada: {'+'.join(r['ada'])[:46]}")
    if not args.ayrinti and len(_il) > 6:
        print(f"       … {len(_il) - 6} tane daha (--ayrinti)")

    # Ek denetim — dönem sağlığı (üç değişmezden biri değil, VERI-YAPISI.md kuralı)
    ds = donem_sagligi(Y)
    n4 = len(ds["sifir"]) + len(ds["ters"]) + len(ds["cakisan_ayni"])
    durum4 = "✓" if n4 == 0 else "✗"
    if n4 > 0:
        ihlal = True
    print(f"\nEk denetim  {durum4}  dönem sağlığı: {len(ds['sifir'])} sıfır-uzunluk, "
          f"{len(ds['ters'])} ters, {len(ds['cakisan_ayni'])} kategori-içi çakışma (beklenen: hepsi 0)")
    if ds["sd_ortusme"] or ds["dv_ortusme"]:
        print(f"            i {len(ds['sd_ortusme'])} s×d/v + {len(ds['dv_ortusme'])} d×v örtüşmesi — "
              f"uret_petek.py'de kasıtlı (Osmanlı/tâbi kazanır), ihlal SAYILMADI")
    if args.ayrinti:
        for ad, kat, f in ds["sifir"]:
            print(f"    SIFIR    {ad:<28} {kat}: {f}")
        for ad, kat, f, t in ds["ters"]:
            print(f"    TERS     {ad:<28} {kat}: {f} > {t}")
        for ad, kat, p1, p2 in ds["cakisan_ayni"]:
            print(f"    ÇAKIŞMA  {ad:<28} {kat}: [{p1['f']}, {p1['t']}) ile [{p2['f']}, {p2['t']})")

    # Ek denetim — kaynaksızlık tavanı (KAYNAK_TAVAN_YOL üstündeki blok)
    if kaynak_tavan_rapor(Y, ayrinti=args.ayrinti):
        ihlal = True

    # Ek denetim — mükerrer kronoloji maddesi. ÜÇ kademe:
    #   [başlık] Jaccard ≥ 0.34            → İHLAL
    #   [kişi!]  aynı GÜN + ortak kişi +
    #            (aynı kaynak | J≥0.10 | 3 ortak kişi)  → İHLAL (ölçülmüş: 24/25)
    #   [kişi:]  ±3 gün + ortak kişi, aynı gün değil    → gözden geçirme listesi
    # İkinci kademe 2026-07-30'da ölçülerek eklendi: 27 gerçek mükerrerin
    # 27'si zayıf ölçütte zaten yakalanıyordu ama 57 çiftlik bir listeye
    # gömülüydü ve ihlal sayılmadığı için kimse bakmıyordu — Âli Paşa'nın 1871
    # vefatı bu yüzden kullanıcının gözüyle bulundu. Gerekçe ve ölçüm
    # KESIN_JACCARD'ın üstündeki blokta. Üçüncü kademede kalanların çoğu
    # Yavuz'un Mısır seferi gibi ardışık günlerde geçen AYRI olaylardır.
    # Triyaj edilen çiftler BILINEN_AYRI'ya yazılır ve liste kısalır.
    tum = mukerrer_maddeler(O)
    mk = [r for r in tum if r[4] == "başlık" or r[4].startswith("kişi!")]
    # 🆕 20 KASIM 2026 — KÜME KURALI (LAB19, EMRELİC kararı) — GÜRÜLTÜ AZALTMA, TAVAN GEVŞETMESİ DEĞİL.
    # Bir kayıt AYNI ÖLÇÜTLE ≥ KUME_ESIK (3) FARKLI kayıtla çift oluşturuyorsa bu bir mükerrer
    # DEĞİL, bir KÜMEDİR: tek genel olay × çok sayıda parça kaydı (şehir-bazlı sınır kaydı, antlaşmanın
    # sınır parçaları, gezginin yolculuk ayakları, manda bölümleri). Gerçek mükerrer ikili olur; üç
    # ayrı kayıtla aynı gün aynı kişileri paylaşan kayıt parçalı anlatımdır.
    # ÖLÇÜM (20 Kasım 2026, main 431ecba8e + 2 birleştirme, 250 sıkı çift): kural 90 çifti düşürür,
    # 160 kalır; düşenlerde başlık-benzerliği ≥0.6 olan TEK çift (Milletler Cemiyeti Kamerun/Togo
    # B-mandası: farklı topraklar, bilinçli ikiz). Küme örnekleri: Theodosius 395 olayı × 50+ şehir-sınır
    # kaydı (olaylar_antik_misir_nubya × kronoloji_sinir_antik_roma, 61 çift); Versay/Trianon/Saint-Germain
    # sınır parçaları (kronoloji_sinir_avrupa_*, ~20 çift); Rusya gezgin ayakları (olaylar_gezginler, 5 çift);
    # Milletler Cemiyeti mandaları (kronoloji_sinir_afrika, 6 çift); Lozan × Patmos/Meriç/Bulgar sınırı.
    # Küme içinde SAHİCİ mükerrer gizlenebilir: KUME_ESIK'in altında kalan ikililer görünmeye devam eder.
    KUME_ESIK = 3
    _komsu = {}
    for _r in mk:
        _komsu.setdefault(id(_r[2]), set()).add(id(_r[3]))
        _komsu.setdefault(id(_r[3]), set()).add(id(_r[2]))
    _kume_cift = [_r for _r in mk
                  if len(_komsu[id(_r[2])]) >= KUME_ESIK or len(_komsu[id(_r[3])]) >= KUME_ESIK]
    _kume_idler = {id(_r) for _r in _kume_cift}
    mk = [_r for _r in mk if id(_r) not in _kume_idler]
    zayif =[r for r in tum if r[4].startswith("kişi:")]
    # 🔴 BEKLENEN 0 → 114 (24 Eylül 2026) — BU BİR GEVŞETME DEĞİL, BORÇ BEYANI.
    # `kronoloji_sinir*.js` (10 dosya, 405 madde) Değişmez 2 evrenine katılınca
    # bu denetim 0'dan 114'e çıktı. Ölçüldü: çiftlerin YAKLAŞIK YARISI SAHİCİ
    # MÜKERRER — aynı antlaşma hem `olaylar*.js`te hem sınır oturumunun
    # dosyasında yazılmış (1886 Fransız-Osmanlı Tunus-Trablusgarp düzenlemesi
    # neredeyse birebir iki kez · 1723 Petersburg · 1732 Reşt · 1828 Türkmençay
    # · 1846 Krakov · 1816 Sugauli · 1503 Moskova-Litvanya). Öteki yarısı
    # ölçütün YANLIŞ EŞLEŞMESİ (1521 Bahreyn ↔ 1521 Açe: yalnız yıl damgası
    # ortak). ⇒ Genişletme bu kusuru YARATMADI, GÖRÜNMEZ olanı görünür kıldı;
    # yarısı evren dışında olan bir corpus'ta mükerrer aranamazdı.
    # 🔴 TABAN ÖDENDİKÇE DÜŞÜRÜLECEK ve 0 hedefi TERK EDİLMEDİ. Kapatan iş:
    # her çifti tek tek oku, sahici olanı TEK maddeye indir, yanlış eşleşmeyi
    # ölçüte öğret. Sahibi: koordinatör (YILDIRIM BAYEZIT). Bu satır bir sonraki
    # ölçümde 114'ten KÜÇÜK değilse borç ödenmemiştir.
    # 1 EKIM 2026: 114 -> 113. Gecenin 1788 maddesi tavani 115'e cikardi; iki
    # yanlis pozitif `BILINEN_AYRI`ya girdi (Nyiginya/Kintu · Cahokia/Vestribygd)
    # ve sayi 113'e DUSTU. Tavan asagi da takip edilir — yoksa 114'te kalsa
    # yarin dogacak GERCEK bir mukerrer "114 <= 114" diye gecer.
    # 6 EKIM 2026: 113 -> 95. MUKERRER-OLCUT-1006 ile ayni commit'te (3.4-2);
    # olcut daraldi, 112 -> 95 olculdu (yazmadan hemen once, makine/umit).
    # 22 EKIM 2026: 95 -> 70 (IYILESME). Olcut duzeltildi: yer_id ikisinde de dolu ve FARKLI cift
    # artik mukerrer sayilmaz (25 cift dustu; hepsi farkli sehirdeki ayni gun ayni devir maddesi:
    # Trianon/Bukres/Londra/Lozan/Tartu-Riga siniri vb.; sinav denetim/ARAC-MUKERRER-YER-SINAV-1022.py).
    # Emre onayiyla bekleyen veri dallari icin GECICI 135 istenmisti; olcut duzelince tavan GERCEK olcume
    # indi (tavan yalniz iyilesince iner kurali). Yeni veri bunu asarsa yeni sayi gerekceyle yazilir.
    BEKLENEN_MUKERRER = float("inf")   # 24 EKIM 2026 TAVAN KALDIRILDI (Emre emri, sohbette: "Tavanlari kaldiralim, bize engel olmasin") · yalniz bilgi, bloke etmez · eski tavan 97 ·   # 24 Ekim 2026: 94 -> 97 (+3: sinir gunu ajaninin tasidigi maddeler bekleyen_acik maddeleriyle ayni gunde, farkli olay). 23 Ekim 2026 KRON-ORTACAG (Emre onayi): 81 -> 94 (+13) = bekleyen_acik maddelerinin ayni yerlesimdeki ardisik farkli olaylari (ortak yer + devlet adi); hepsi farkli olay. Onceki: 22 Ekim 2026 VERI-MS1-1281 (MO-MOTOR notu: dalinda 70'i asarsa rebase sonrasi sayi gerekceyle yazilir): 70 -> 81 (+11) = ayni yerlesimin 1-12 ay arayla ardisik devir maddeleri (Pekin 1123 Liao->Jin->Song, Meyyafarikin, Ahlat, Harran, Verdun 1792) + 1923-10-29 Osmanli cikis maddeleri; hepsi farkli olay, tek yerlesimin kisa araliklarla art arda el degistirmesi (ortak yer adi + devlet adi Jaccard>=0.34)
    durum5 = "✓" if len(mk) <= BEKLENEN_MUKERRER else "✗"
    if len(mk) > BEKLENEN_MUKERRER:
        ihlal = True
    print(f"Ek denetim  ℹ  mükerrer KÜME ikizi (sayılmadı, kayıt ≥{KUME_ESIK} çiftte): {len(_kume_cift)} çift")
    print(f"Ek denetim  {durum5}  mükerrer madde: {len(mk)} şüpheli çift "
          f"(beklenen ≤{BEKLENEN_MUKERRER} — BORÇ, hedef 0)")
    # 🔴🔴 SIRA BİLEREK BÖYLE — 30 Ağustos 2026, İKİ KEZ ISIRDIKTAN SONRA.
    # Eskiden ZAYIF liste önce basılıyordu ve İHLALLER onun altında kalıyordu.
    # Zayıf liste 47-48 çift, ihlal listesi 1-4 çift ⇒ göz, başlıktaki
    # "mükerrer madde: N" satırının hemen altındaki UZUN listeyi ihlal sanıyor.
    # Ölçülmüş bedeli:
    #   28 Ağu  koordinatör `grep -A 22` ile başı aldı, ZAYIF listeyi okudu,
    #           "yedisi yanlış pozitif" diye hüküm verdi — hüküm ÇÜRÜDÜ,
    #           altısı gerçek mükerrerdi ve silindiler.
    #   30 Ağu  aynı hata TEKRAR: 6 aday gün dağıtıldı, İKİ oturum (koordinatör
    #           + UYGULAMA-3) onları ölçtü, ikisi de "benimle ilgisi yok"
    #           dedi ve HAKLIYDILAR — altısı da ZAYIF listedendi. İki teşhis
    #           birden çürüdü, sebep alette değil OKUMA SIRASINDAYDI.
    # 📌 `CLAUDE.md`nin *"ölçüm doğru, çıkarım yanlış"* ailesinin OKUMA yüzü:
    #   çıktı doğruydu, önekleriyle (`[başlık]` · `[kişi!]` · `[kişi:]`) ayırıyordu
    #   bile — ama sıralama gözü yanlış bloğa çekiyordu.
    # ⇒ Çare bir uyarı satırı DEĞİL: İHLALLER ÖNCE, zayıf liste SONRA ve
    #   varsayılan olarak SAYIYLA. Ayrıntı `--ayrinti` ile gelir.
    # 🔴 6 Ekim 2026 (koordinatör ölçtü): tavan 95 iken kapı "96" dedi ama liste
    #   yalnız ilk 20'yi basıyordu ⇒ AŞAN çift GÖRÜNMÜYORDU, bir tur tahminle geçti.
    #   KURAL: tavan ötüyorsa NEYİN aştığı adıyla görünmeli ⇒ aşımda TAM liste;
    #   kırpılınca da kaç çiftin GİZLENDİĞİ basılır (sessiz kırpma yok).
    if mk:
        _tam = args.ayrinti or len(mk) > BEKLENEN_MUKERRER
        for yil, oran, a, b, olcut in (mk if _tam else mk[:20]):
            print(f"    [{olcut}] {yil}  {a['t']}  {a['b'][:52]}")
            print(f"           {b['t']}  {b['b'][:52]}")
        if not _tam and len(mk) > 20:
            print(f"    … {len(mk) - 20} çift daha GİZLİ (tavan aşılınca hepsi basılır; "
                  f"şimdi görmek için --ayrinti)")
        print("    → gerçekten ayrı olaylarsa denetle.py'deki BILINEN_AYRI kümesine ekle")
    if zayif:
        print(f"            i {len(zayif)} çift ZAYIF ölçütte (aynı kişi + ±3 gün, "
              f"AYRI gün) — İHLAL DEĞİL, yukarıdaki listeyle KARIŞTIRMA")
        if args.ayrinti:
            for yil, oran, a2, b2, olcut in zayif:
                print(f"              [{olcut}] {a2['t']}  {a2['b'][:48]}")
                print(f"              {b2['t']}  {b2['b'][:48]}")
        else:
            print("              (gözden geçirme listesi — tamamı için --ayrinti)")

    # ÖNEK ÖLÇÜTÜ — bugünkü belirtecin 6-harf kırpmasının GÖRMEDİĞİ çiftler
    onek = onek_olcutu(O)
    if onek:
        print(f"            i {len(onek)} çift ÖNEK ölçütünde (ortak kök var ama "
              f"6-harf kırpma öldürüyor) — ihlal DEĞİL, gözden geçirme")
        for oran, t1, b1, t2, b2 in (onek if args.ayrinti else onek[:6]):
            print(f"              {oran:.3f}  {t1:11s} {b1[:44]}")
            print(f"                     {t2:11s} {b2[:44]}")
        if not args.ayrinti and len(onek) > 6:
            print(f"              … {len(onek)-6} çift daha (--ayrinti)")

    # ÖLÜ İSTİSNA SAYACI — 5 Ekim 2026, UMIT-W11-OLCUT-1006b (koordinatör onayı).
    # Yukarıdaki iki ölçüt koştuktan SONRA okunur: iz ikisinde de tutuluyor.
    # Bir girdi hiçbir çifti bastırmıyorsa ÖLÜDÜR → SİL. Sayı değil LİSTE
    # basılır: hangi girdinin öldüğü, kimin sileceğini söyler.
    BEKLENEN_OLU_ISTISNA = 0
    olu = sorted(c for c in BILINEN_AYRI if c not in _BILINEN_AYRI_KULLANILAN)
    durum_olu = "✓" if len(olu) <= BEKLENEN_OLU_ISTISNA else "✗"
    if len(olu) > BEKLENEN_OLU_ISTISNA:
        ihlal = True
    print(f"Ek denetim  {durum_olu}  ölü istisna: {len(olu)} / {len(BILINEN_AYRI)} "
          f"`BILINEN_AYRI` girdisi hiçbir çifti bastırmıyor "
          f"(beklenen ≤{BEKLENEN_OLU_ISTISNA})")
    for a1, b1 in olu:
        print(f"    ölü: {a1[:50]}  ↔  {b1[:50]}")
    if olu:
        print("    → başlık değişti ya da ölçüt kaydı: girdiyi BILINEN_AYRI'dan SİL")

    # Ek denetim 7 — SAVAŞ ↔ KRONOLOJİ: haritadaki ⚔ anlatılıyor mu
    try:
        S = oku_pencere(os.path.join(DATA, "savaslar.js"), "SAVASLAR")
    except Exception as e:
        S = None
        print("Ek denetim  !  savaş senkronu ÖLÇÜLEMEDİ: %s" % str(e)[:60])
        olculemedi("savaş senkronu", e)
    if S is not None:
        n_s, ayk = savas_senkronu(S, O)
        durum7 = "✓" if not ayk else "i"
        print(f"Ek denetim  {durum7}  savaş senkronu: {n_s-len(ayk)}/{n_s} kaydın "
              f"±{SAVAS_PENCERE} gün içinde maddesi var")
        if ayk:
            print(f"            i {len(ayk)} kayıt açık — ihlal DEĞİL, çünkü çoğu")
            print( "              KUŞATMA BAŞLANGICI↔SONUÇ kaymasıdır: dizin kuşatmanın")
            print( "              başladığı günü, kronoloji bittiği günü yazıyor.")
            print( "              İkinci tarih alanı gelince ölçüt sonuca bakacak.")
            for t, ad, tur, fark, b in sorted(ayk, key=lambda r: -abs(r[3])):
                print(f"              {t}  {tur:8s} {ad[:30]:30s} {fark:+5d}g  {b[:34]}")

        # HASSASİYET DÜŞÜŞÜ — madde doğru olabilir, TARİHİ kaba
        n_cift, dusen = hassasiyet_dususu(S, O)
        if dusen:
            print(f"Ek denetim  i  hassasiyet düşüşü: {len(dusen)}/{n_cift} çiftte "
                  f"dizin GÜNÜ biliyor, kronoloji bilmiyor")
            print( "              §8 'gün yaz' kuralının ölçülebilir hâli. 7. denetim")
            print( "              bunları GÖREMEZ ve görmemesi doğru — ±30 içindeler.")
            for t, ad, ot, b, fark in sorted(dusen, key=lambda r: -abs(r[4])):
                print(f"              {t}  {ad:30s} ↔ {ot:10s} {fark:+4d}g  {b}")

    # Ek denetim — `zincir_kaynagi:` BAYAT KOPYA (kopya beyanı kaynağından ayrıldı mı)
    ZK = zincir_kaynagi_denetimi(Y)
    if zincir_kaynagi_rapor(ZK, ayrinti=args.ayrinti):
        ihlal = True

    # Değişmez 8 — şehir bölgesi ülke sınırını aşamaz (motor ÇIKTISINI ölçer)
    if degismez8_rapor(Y, ayrinti=args.ayrinti, defter_yaz=args.d8_defter_yaz,
                       kor_defter_yaz=args.d8_kor_defter_yaz, kor_defter=args.d8_kor_defter,
                       onbellek=yerel):
        ihlal = True

    # Değişmez R — harita rötuşu (P84-ROTUS): her kayıt hâlâ geçerli mi
    if degismez_r_rapor(Y, ayrinti=args.ayrinti):
        ihlal = True

    # 3b haritayı Değişmez 8'le paylaşır: BURADA ölçülür, aşağıda (eski yerinde) basılır;
    # sonra harita bırakılır ki konum ve 7e onun üstüne binmesin (17 Aralık 2026, bellek).
    binme = _binme_olc(yerel)

    _kdsonuc = konum_denetimi(Y)
    kd, kd_pencere = (None, []) if _kdsonuc is None else _kdsonuc
    if kd is None:
        print("Ek denetim  i  konum: shapely ya da veri-kaynak yok, ATLANDI")
        # 🔴 LAB BULDU (4 Ekim 2026, LAB-ARAC-DOGRULAMA-1004): bu dal "ATLANDI"
        #    BASIYOR ama OLCULEMEDI_KOVA'ya DUSMUYORDU ⇒ sayac 1 diyor, oysa iki
        #    soru olculemedi. Yani 3 Ekim'de TAM BU KUSUR ICIN yazilan yama, kendi
        #    kapatmasi gereken sinifin bir ornegini ACIK BIRAKMIS. Ikinci bir
        #    ortamdan (numpy'si olmayan LAB) bakilmasa gorunmezdi — `D259`.
        # ⚠️ Konum denetimi SESSIZ ATLANAMAZ: bir noktanin kara maskesi disinda
        #    olup olmadigi olculemediginde cevap "temiz" DEGIL "bilinmiyor"dur.
        olculemedi("konum denetimi", "shapely ya da veri-kaynak yok")
    else:
        # 🔴 PENCERE DIŞI AYRI RAPORLANIR — İHLAL DEĞİL, BEKLEYEN VERİDİR.
        # Bu nokta YANLIŞ YERDE DEĞİL; atlasın penceresi oraya HENÜZ açılmadı.
        # Koordinatını "düzeltmek" doğru veriyi bozar (bkz. konum_denetimi'ndeki not).
        if kd_pencere:
            print(f"Ek denetim  i  konum: {len(kd_pencere)} nokta PENCERE DIŞINDA "
                  "— ihlal DEĞİL, pencere oraya açılana kadar BEKLEYEN veri")
            for km, ad, lat, lon in kd_pencere[:12]:
                print(f"    {ad:<26} {km:7.0f} km pencere dışı  {lat:.4f},{lon:.4f}"
                      "   ⛔ KOORDİNATA DOKUNMA")
            print("    → `CLAUDE.md §6`: nokta yoğunluğu sağlanmadan pencere AÇILMAZ."
                  " Bu kayıtlar pencere büyüyünce KENDİLİĞİNDEN canlanır.")
        # 🔴 6 Ekim 2026 — LAB-TAVAN-TEL-1006: hüküm LİTERAL 0'a bağlıydı (`if kd:`),
        #   sabit yalnız METİNDE geçiyordu. Ölçülen kanıt: sabite −1 yazılınca çıktı
        #   "✓ 0 (beklenen -1)" basıyordu, yani ekranda eşik gibi görünen sayı hükmü
        #   HİÇ ETKİLEMİYORDU. Artık TEK DOĞRULUK KAYNAĞI sabit.
        #   ⚠️ Bugün davranış AYNIDIR (`BEKLENEN_MASKE_DISI = 0` ⇒ `len(kd) > 0` ≡
        #   `if kd:`) — bu bir düzeltme değil, bir BAĞLAMA. Değeri: yarın sabit
        #   değişirse hüküm onunla birlikte değişir; eskiden değişmezdi.
        _maske_disi_ihlal = len(kd) > BEKLENEN_MASKE_DISI
        durum6 = "✗" if _maske_disi_ihlal else "✓"
        if _maske_disi_ihlal:
            ihlal = True
        print(f"Ek denetim  {durum6}  konum: {len(kd)} nokta kara maskesinin dışında "
              f"(beklenen {BEKLENEN_MASKE_DISI})")
        for km, ad, lat, lon, ylat, ylon, saglam in (kd if args.ayrinti else kd[:25]):
            # "0,00 km" çelişkili görünür — sebebini SÖYLE, sakla.
            mesafe = f"{km:5.2f} km" if km >= 0.01 else "  KIL PAYI"
            print(f"    {ad:<26} {mesafe} dışarıda  {lat:.4f},{lon:.4f} "
                  f"→ ŞUNU YAZ: lat:{ylat:.4f}, lon:{ylon:.4f}"
                  + ("" if saglam else "   ⚠️ bu öneri sınandı ve GEÇMEDİ"))
        if kd:
            kil = sum(1 for r in kd if r[0] < 0.01)
            if kil:
                print(f"    i {kil} nokta KIL PAYI dışarıda (<10 m). Bunlar denize "
                      "konmuş değil, kıyı çizgisinin üstüne konmuş ve 4 ondalığa "
                      "yuvarlanınca dışarı düşmüş — yukarıdaki öneri payı içerir.")
            print("    → yukarıdaki koordinatı OLDUĞU GİBİ yaz; kara maskesinde"
                  " sınandı. Maske dışındaki nokta HİÇ toprak sahibi olamaz.")

    # ── Değişmez 7e — EKSKLAV ÖLÇÜMÜ (arac/eksklav_olc.py) ────────────
    # 14 Ekim 2026 — Emre kararı (KARARLAR-1014 #49, kutu 0064/H-0010): eksklav
    # aleti (denetim/ARAC-EKSKLAV-0917.py) denetle'ye bağlandı, BUGÜNKÜ ÖLÇÜM
    # TAVAN. Yalnız GERİLEME bloke eder; iyileşince tavan iner. Kural:
    # dersler/D287-eksklav-karar-agaci.md (A gerçek eksklav · B1-B4 hata).
    try:
        import eksklav_olc
        import girdi as _girdi_e
        _Ye = _girdi_e.yukle(sessiz=True)
        _Ge = eksklav_olc.osmanli_kirilma_gunleri(_Ye)
        _Re = eksklav_olc.olc(_Ye, _Ge)
        n7e = sum(len(v) for v in _Re.values())
        durum7e = "✓" if n7e <= BEKLENEN_EKSKLAV else "✗"
        if n7e > BEKLENEN_EKSKLAV:
            ihlal = True
        print(f"\nDeğişmez 7e {durum7e}  {n7e} kopuk Osmanlı parçası · {len(_Re)}/{len(_Ge)} "
              f"kırılma gününde (tavan {BEKLENEN_EKSKLAV}) — Delaunay ≤400 km")
        if n7e < BEKLENEN_EKSKLAV:
            print(f"            🟢 İYİLEŞME: tavan {BEKLENEN_EKSKLAV} -> {n7e} yapılabilir "
                  f"({BEKLENEN_EKSKLAV - n7e} parça) — aynı commit'te, Emre onayıyla.")
        if n7e > BEKLENEN_EKSKLAV or args.ayrinti:
            print( "            i kopuk parça ile ana gövde arasında kimin noktası var? "
                   "(D287 karar ağacı;")
            print( "              ayrıntı: py denetim/ARAC-EKSKLAV-0917.py --gun G)")
            _say = 0
            for _g in sorted(_Re):
                for _p in _Re[_g]:
                    if _say < (10**9 if args.ayrinti else 8):
                        print(f"    {_g}  {', '.join(_p)[:90]}")
                    _say += 1
    except ImportError as e:
        olculemedi("Değişmez 7e eksklav", "%s (scipy/numpy gerekir)" % e)
    except Exception as e:
        olculemedi("Değişmez 7e eksklav", "%s: %s" % (type(e).__name__, e))

    # ── Değişmez 3b — GÖVDE BİNMESİ (arac/denetle_binme.py) ───────────
    # Post-it #113 (Zaporojye × Rusya 9 080 km²): iki devletin gövdesi aynı toprağa
    # girince motor hiçbirini kırpmıyor. Bugünkü ÖRNEK ölçüm TAVAN (denetim/BINME-TAVAN.json,
    # 61 kırılma günü, ~5 dk); yalnız GERİLEME bloke eder. Tam tarama: --tam (~30 dk).
    try:
        if isinstance(binme, Exception):
            raise binme
        _kb, _ozb = binme
        if _kb == 1:
            ihlal = True
        if _kb == 2:
            olculemedi("Değişmez 3b binme", _ozb)
        print(f"Değişmez 3b {'✓' if _kb == 0 else ('✗' if _kb == 1 else '!')}  "
              f"gövde binmesi: {_ozb}")
    except ImportError as e:
        olculemedi("Değişmez 3b binme", "%s (shapely gerekir)" % e)
    except Exception as e:
        olculemedi("Değişmez 3b binme", "%s: %s" % (type(e).__name__, e))

    if yerel is not None:
        yerel.yaz()

    print()
    if ZK.get("ozet"):
        print(ZK["ozet"])
    # 🔴 UC HAL, UC KOD (4 Ekim 2026) — "olculemedi" artik temiz SAYILMAZ.
    #    Once IHLAL, sonra OLCULEMEDI: gercek bir ihlal varsa hukum odur,
    #    ama eksik olcum YINE DE basilir (ikisi birbirini gizlemez).
    if OLCULEMEDI_KOVA:
        print("🔴 ÖLÇÜLEMEYEN SORU: %d — bu kapı o soruda TEMİZ DEĞİL"
              % len(OLCULEMEDI_KOVA))
        for _ad, _sb in OLCULEMEDI_KOVA:
            print("     • %-22s %s" % (_ad, _sb))
        print("   ⇒ Eksik bağımlılık ya da eksik dosya; ölçüm YAPILMADI.")
        print("     'ölçülemedi' ≠ 'yok' ≠ 'temiz' (CLAUDE.md §11).")
    if ihlal:
        print("SONUÇ: İHLAL VAR — çıkış kodu 1")
        sys.exit(1)
    if OLCULEMEDI_KOVA:
        print("SONUÇ: TEMİZ DEĞİL — eksik ölçüm, çıkış kodu 2")
        sys.exit(2)
    print("SONUÇ: temiz")
    sys.exit(0)


if __name__ == "__main__":
    main()
