# -*- coding: utf-8 -*-
"""B GÖRÜNÜMÜ — A + DOLGU katmanı (B-GORUNUM-0072, 20 Eylül 2026).

Emre'nin tanımı (`oturumlar/GORUNUM-ABCD-0916.md` ## B):
    A = sürtünmeli yürüyüş haritası — DOKUNULMAMIŞ yazılır
    B = A + DOLGU: boşluk · koridor · enklav bağı · sahipsiz toprağın paylaşımı
    Arayüz anahtarı: dolgu A'nın ÜSTÜNE o devletin rengiyle çizilir; kapalıysa
    çizilmez. Geçiş anlık — YENİ KOŞU GEREKMEZ.

🔴 A'YA HİÇ DOKUNULMAZ — ve bu bir niyet değil, YAPISAL bir garanti:
   bu modül A boru hattının hiçbir satırını çağırmaz, hiçbir A değişkenini
   değiştirmez. Girdisi "bir kesitteki BÜTÜN A gövdeleri" sözlüğüdür; çıktısı
   AYRI bir dosyadır. `uret_petek.py` bunu A yazıldıktan SONRA çağırır
   (aynı koşuda — Emre'nin "TEK KOŞU" şartı), ya da bu dosya tek başına
   `py arac/dolgu.py` ile koşturulup yazılmış `data/*.js`ten okur (dar dilim
   sınavı; B-4 maliyet ölçümü bu yolla yapıldı).

🔴 ENKLAV KURALI (Emre'nin 16 Eylül düzeltmesi) YAPISAL OLARAK SAĞLANIR:
   her devletin talebinden BÜTÜN devletlerin A toprağı çıkarılır. İki parçanın
   arasında başka devletin toprağı varsa köprü o toprağa ÇARPAR ve durur —
   birleşme kendiliğinden olmaz. O vaka `rapor["engellendi"]`e yazılır
   ("incelenecek"), örtülmez.

YÖNTEM — niçin "kapanış" (closing), niçin bileşen analizi DEĞİL:
   İlk tasarım "KARA − bütün A gövdeleri → boş toprağın bağlı bileşenleri"
   idi. ÇÜRÜDÜ: Avrasya+Afrika'nın boş toprağı TEK bağlı bileşendir —
   Osmanlı'nın iki parçası arasındaki 80 km'lik boşluk, Sibirya ve Sahra ile
   aynı bileşenin içindedir. O bileşene "sahip" atanamaz.
   ⇒ Ölçüt YERELLEŞTİRİLDİ: her gövdenin kendi morfolojik kapanışı
     (`buffer(+r).buffer(-r)`) alınır. Kapanış TANIM GEREĞİ yalnız 2r'den dar
     boşluk/koridor/girintiyi doldurur ve sınırlıdır; dünyanın geri kalanı
     hiç aday olmaz. `r` tek ayar düğmesidir ve anlamı tek cümledir:
     "2r'den dar boşluklar kapanır".
"""

import hashlib as _hlo
import io
import json
import math
import os
import sys
import time

import shapely
from shapely import STRtree

# UFUK-BANT-1117 (madde 3): bu modülün `except Exception` kollarının SESSİZ yutması
# sayılır ve koşu sonunda raporlanır (`uret_petek.py` basar). Anahtar = yutma yeri.
YUTMA = {}


def _yut(yer):
    YUTMA[yer] = YUTMA.get(yer, 0) + 1


# DOLGU-HATA-1203 — TEK HATA BÜTÜN DOLGUYU DÜŞÜRMEZ. KUSUR (ölçüldü, Mac koşusu 02.12 13:58): tek aralığın
# geometrisi (sirbistan 1918, parça 4784) `unary_union`ı patlattı ve BÜTÜN Ⓑ atlandı; ayrı süreçte de bir
# devletin hesabı patlasa ısıtma işçisi düşer, son geçiş aynı kesidi yeniden hesaplar, yine patlar ve
# dolgu.js HİÇ yazılmazdı. Artık hata en dar yerde (kapanış · devlet · kesit · bağlam) yakalanır:
#   · ADIYLA basılır (`🔴 [DOLGU HATA] yer · tarih · kim: hata`) ve `HATA`ya yazılır — sessiz yutma değil;
#   · o birimin sonucu BOŞ sayılır (o gün o devletin dolgusu yok) ve ÖNBELLEĞE YAZILMAZ (yarım sonuç
#     sonraki koşuya miras kalmasın; son geçiş onu yeniden dener, aynı hatayı yine sayar);
#   · dolgu sonunda sayılırsa çıkış kodu 7: dolgu.js yazılır ama EKSİKTİR, iniş yapılmaz.
# Hata yoksa hiçbir yol değişmez (çıktı bit bit aynı — 400 kesit sınavı).
HATA = []            # [(yer, tarih, kim, "Tür: ileti")] — ilk 500'ü
HATA_SAY = {}        # yer → sayı


def _hata(yer, kim, e):
    HATA_SAY[yer] = HATA_SAY.get(yer, 0) + 1
    _AKTIF["hata"] = _AKTIF.get("hata", 0) + 1
    tarih = _AKTIF.get("tarih", "?")
    ileti = "%s: %s" % (type(e).__name__, str(e)[:200])
    if len(HATA) < 500:
        HATA.append((yer, tarih, str(kim), ileti))
    _n = HATA_SAY[yer]
    if _n <= 50 or _n % 100 == 0:
        print("      🔴 [DOLGU HATA] %s · %s · %s: %s%s" % (
            yer, tarih, kim, ileti, "" if _n <= 50 else " (bu yerde %d. hata; arası basılmadı)" % _n),
            flush=True)


def hata_ozeti():
    """Kabul satırı: yalıtılan hataların sayısı (0 da basılır) ve ilk örnekleri."""
    if not HATA_SAY:
        return "  Ⓑ dolgu YALITILAN HATA (kabul: 0): 0"
    s = "  Ⓑ dolgu YALITILAN HATA (kabul: 0): %d · %s" % (
        sum(HATA_SAY.values()), ", ".join("%s=%d" % kv for kv in sorted(HATA_SAY.items())))
    for h in HATA[:20]:
        s += "\n      %s · %s · %s: %s" % h
    return s
from shapely.geometry import (MultiPoint, MultiPolygon, Polygon, box, mapping,
                              shape)
from shapely.ops import unary_union, voronoi_diagram

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import motor_onbellek as _mob        # noqa: E402
import gun as _gun                       # noqa: E402 — TEK tarih otoritesi (dizge karşılaştırması YASAK)
from functools import lru_cache as _lru       # noqa: E402
_gk = _lru(maxsize=None)(_gun.gun)            # tarih dizgisi → gün sayısı (önbellekli)

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASEMAPS = os.path.join(KOK, "veri-kaynak")

# ═══════════════════════════════════════════════════════════════════════════
# AYARLAR — hepsi ortam değişkeniyle çevrilebilir (koşu ortasında kod
# düzenlemeden kapatabilmek için; `B23_ACIK`ın gerekçesinin aynısı).
# ═══════════════════════════════════════════════════════════════════════════
# UFUK = Emre'nin 5/7/10 günlük yürüyüş ayarı (18 Ekim 2026 kararı §1 b/d/e:
# "en çok 400 km ya da ayardaki 5/7/10 günlük yürüyüşün karşılığı").
# 🔴 KARŞILIK ÖLÇÜLÜ, uydurma değil: motorun yürüyüş hızı 5,04 km/sa x 8 sa =
#    40,32 km/gün (`B-GORUNUM-0072-UFUK.md` §1: 80 sa = 403,2 km, 56 sa =
#    282,2 km, 40 sa = 201,6 km). 10 gün => 403 km ~ Emre'nin "400 km".
#    VARSAYILAN 10 = üst sınır; 5 ve 7 aynı kurallarla daha dar dolgu verir.
UFUK_GUN = float(os.environ.get("MOTOR_DOLGU_UFUK_GUN", "10"))
KM_GUN = 40.32
UFUK_KM = UFUK_GUN * KM_GUN
# Kapanış yarıçapı. Kapanış 2r'den dar boşluğu kapattığı için r = UFUK_KM/2:
# "ayardaki günün yürüyüşünden dar boşluk kapanır, ondan geniş (401 km)
# kapanmaz" (Emre b/d/e). Açık yazılırsa (MOTOR_DOLGU_YARICAP_KM) ayarı ezer —
# eski 120 km davranışına dönmek için.
YARICAP_KM = (float(os.environ.get("MOTOR_DOLGU_YARICAP_KM", "0") or "0")
              or UFUK_KM / 2.0)
# Deniz kuralı (e): yalnız BÜYÜK su kütleleri "deniz" sayılır; kara maskesi
# küçük gölleri de delik olarak taşır ve onlar sayılsaydı Afrika'nın ortasındaki
# bir göl yüzünden 400 km kara devlete yazılırdı.
DENIZ_ESIK_KM2 = float(os.environ.get("MOTOR_DOLGU_DENIZ_ESIK_KM2", "100000"))
# Deniz kuralını kapatma düğmesi (A/B hesabı için); varsayılan AÇIK.
DENIZ_KURALI = os.environ.get("MOTOR_DOLGU_DENIZ", "1") != "0"
# Koridor kuralı (c): derinlik <= ağız genişliği; varsayılan AÇIK.
KORIDOR_KURALI = os.environ.get("MOTOR_DOLGU_KORIDOR", "1") != "0"
# Deniz kuralının (e) KENDİ yarıçapı — her tarihte (post-it #226, Emre 17 Aralık 2026: "a"). `YARICAP_KM`
# (201 km) ile iki deniz arasındaki 403 km'den dar kara, yarımadaya değen devlete yazılıyordu; 50 km ile yalnız
# 100 km'den dar şerit kapanır. Gövdeler arası kapanış `YARICAP_KM`de kalır.
DENIZ_YARICAP_KM = float(os.environ.get("MOTOR_DOLGU_DENIZ_YARICAP_KM", "50"))
# Bundan küçük parça yazılmaz — ekranda görünmez, dosyayı şişirir.
ESIK_KM2 = float(os.environ.get("MOTOR_DOLGU_ESIK_KM2", "200"))
# Kapanış hesabı ÖNCESİ gövdeyi kabalaştırma toleransı (derece). ~0,05° ≈ 5 km:
# 120 km ölçekli bir kapanış için 5 km'lik kıyı ayrıntısı gürültüdür.
# 0 yazılırsa kabalaştırma kapanır (ham gövdeyle tamponlanır — ÇOK YAVAŞ,
# bkz. `_talep` içindeki ölçüm notu).
KABA_TOL = float(os.environ.get("MOTOR_DOLGU_KABA", "0.05"))
# Sadeleştirme toleransı (derece). A'nın örtü sadeleştirmesiyle aynı mertebe.
SADE_TOL = float(os.environ.get("MOTOR_DOLGU_SADE", "0.01"))
# "Çekişmeli" alanı paylaştırırken kaç km'de bir sınır noktası örneklenir.
PAYLASIM_ADIM_KM = float(os.environ.get("MOTOR_DOLGU_PAYLASIM_ADIM_KM", "25"))
# Bir çekişmeli bileşen için en çok kaç örnek nokta (maliyet tavanı).
PAYLASIM_NOKTA_TAVAN = int(os.environ.get("MOTOR_DOLGU_NOKTA_TAVAN", "400"))
# Temas ölçümü toleransı (derece) — ~2 km. `uret_petek.py` B2_TEMAS ile aynı
# gerekçe: `difference` ile üretilen parça gövdeye DEĞMEZ, tampon şart.
TEMAS = 0.02

# MÖ DOLGU KISITI (post-it #226, Emre 17 Aralık 2026: "b"). KUSUR (ölçüldü, MÖ 753): deniz kuralı (e) iki
# deniz arasında 2r'den (403 km) dar karayı, yarımadaya değen devlete yazıyor. Roma gövdesi 12.088 km² iken
# dolgusu 131.360 km² (bütün İtalya). ÇARE: MÖ günlerinde kapanış yarıçapı küçülür (100 km'den dar boşluk
# kapanır) ve ince yarıklar da yazılsın diye parça eşiği iner. MS günleri, kodu ve önbelleği aynen kalır
# (`kesit_dolgu`ya dokunulmaz; yarıçap anahtarda olduğu için MÖ kayıtları ayrı yazılır). 0 = kısıt kapalı.
MO_YARICAP_KM = float(os.environ.get("MOTOR_DOLGU_MO_YARICAP_KM", "50"))
MO_ESIK_KM2 = float(os.environ.get("MOTOR_DOLGU_MO_ESIK_KM2", "10"))

# ═══════════════════════════════════════════════════════════════════════════
# MOTOR-YAMA-5GUN-B-1118 (Emre 18 Kasım 2026) — üç yeni girdi, hepsi çağıran
# tarafın `kosudan(...)` ile verdiği KESİT BAĞLAMIDIR (modül sabiti değil):
#   izgara : sürtünmeli paylaşım — `_YR_SAHIP` ızgarası + o günün yerleşim→devlet haritası
#   duvar  : {kim: geometri} — C/D/E/F antlaşma hattının KARŞI yakası; o devletin dolgusu oraya geçmez
#   engel  : MultiPoint — sahnede kabile/devletsiz yerleşimler; içlerinde olan devlet-içi delik DOLDURULMAZ
# Üçü de None ise davranış YAMADAN ÖNCEKİ ile aynıdır (Voronoi paylaşım · duvarsız · yalnız kapanış).
# Bağlam `kesit_dolgu` girişinde yazılır (tek iş parçacıklı); önbellek anahtarına GİRER.
# ═══════════════════════════════════════════════════════════════════════════
# DOLGU-YEREL-1127: parça, sadeleştirmeden önce kanonik biçime getirilir (bkz. `_devlet_hesap`).
# `DOLGU_KANONIK=0` YALNIZ eşitlik sınavı içindir: kanonik adım kapalıyken yeni kod, eski kodla
# sadeleştirme öncesinde BİT DÜZEYİNDE aynı geometriyi vermelidir (komşuluk daraltmasının kanıtı).
KANONIK = os.environ.get("DOLGU_KANONIK", "1") != "0"
# DOLGU-GOVDE-KIRP-1209 (Emre, post-it #207: "iki bölgenin katmanının üstüste binmesi… buna sebep olan kodu
# düzeltelim, böyle bir durum yaşanmamalı"): dolgu parçası SADE_TOL ile sadeleştirilince kenarı komşu (ya da
# kendi) A gövdesinin içine ≤ ~1 km taşıyordu; yarı saydam boyada iki katman üst üste koyu şerit verir
# (ölçüldü, Mac koşusu 0001-01-01: Şam 6,7 · Hama 8,6 · Beyrut 3,1 km² roma-imp gövde × roma-imp bosluk).
# Sadeleştirmeden SONRA parça yerel A gövdelerinden yeniden kesilir. `DOLGU_GOVDE_KIRP=0` eski davranış.
GOVDE_KIRP = os.environ.get("DOLGU_GOVDE_KIRP", "1") != "0"
SURTUNME = os.environ.get("MOTOR_DOLGU_SURTUNME", "1") != "0"
DELIK_KURALI = os.environ.get("MOTOR_DOLGU_DELIK", "1") != "0"
_CTX = {"izgara": None, "duvar": None, "engel": None, "kara_hazir": None, "kara": None}
# Koşu sonunda uret_petek.py basar. `duvar_gecen_*` = duvar uygulandıktan sonra HÂLÂ duvarın içinde
# kalan dolgu (kabul ölçütü: 0). `surtunme`/`voronoi` = paylaşımın hangi yoldan çıktığı.
SAYAC = {"duvar_kesilen_km2": 0.0, "duvar_gecen_n": 0, "duvar_gecen_km2": 0.0,
         "delik_km2": 0.0, "delik_n": 0, "delik_engelli_n": 0, "surtunme": 0, "voronoi": 0,
         # DOLGU-PAYLASIM-1130: kesit sonu dolgu × dolgu denetimi (kabul: 0) — iki parçanın ortak alanı
         # ≥ 1 km² VE 1,5×SADE_TOL içe tamponlandıktan sonra da kalıyorsa (sadeleştirme kırıntısı değil).
         "cakisma_n": 0, "cakisma_km2": 0.0,
         # DOLGU-HAYALET-1204: `_paylas_hucre` kırpmasında GEOS'un kıymık yüz parçasından yüzün DIŞINA
         # ürettiği hayalet parça (onarıldı) — sayı ve km².
         "hayalet_n": 0, "hayalet_km2": 0.0,
         # DOLGU-OLCUM-1202: düzeltme ④'ün gerçek veride ilk ölçümü — `_paylas_hucre`ye giren yüz sayısı ve
         # hücrelerin kaçı ① sahibine (sürtünmeli ızgara), kaçı ② EN YAKIN aday gövdeye gitti. Kesit
         # raporuyla taşınır ⇒ ısıtma işçisinin hesapladığı ve önbellekten gelen kesit de sayılır.
         "yuz_n": 0, "hucre_sahip": 0, "hucre_en_yakin": 0}
_AKTIF = {}   # o an hesaplanan kesidin `rapor`u (`kesit_dolgu` koyar; `_paylas_hucre` sayaçlarını ona yazar)

CINSLER =("bosluk", "koridor", "enklav-bag", "paylasim")
# B-EKSKLAV-KOPRU-1228 (post-it #592): devletin İKİ ayrı gövde parçasını birleştiren dolgu, iki ucu açık
# olduğu için "koridor" sayılıp ağızlarından kırpılıyor ve bütünüyle siliniyordu. Bayrak açıkken böyle
# parça `enklav-bag`dir, kırpılmaz. VARSAYILAN KAPALI (MOTOR_DOLGU_KOPRU=1 açar).
KOPRU = os.environ.get("MOTOR_DOLGU_KOPRU") == "1"
# B-587 (post-it #587): kapanış yayı çeyrek dairede 2 kenarla çiziliyor; 201,6 km yarıçapta her kenar
# 2·r·sin(22,5°) = 154 km'ye varan DÜMDÜZ bir kiriştir ("cetvelle çizilmiş gibi"). MOTOR_DOLGU_YAY=8
# kirişi en çok 40 km'ye indirir. VARSAYILAN 2 = eski sonuç bit bit. Açılınca bütün kapanışlar yeniden
# hesaplanır (önbellek tuzu değişir). Düz köşe sayısını azaltır; kenarı sırta/nehre YASLAMAZ.
YAY = int(os.environ.get("MOTOR_DOLGU_YAY", "2") or "2")
# Hesap yolu: "devlet" (birim = tek devlet + 1 sıçrama, ÖNBELLEKLİ) ·
# "butun" (eski tek parça hesap). İkincisi üretim için DEĞİL, bit bit
# aynılık sınavının karşı tarafı içindir (M-4848 ②. şart).
# ⚠️ AD `MOTOR_BDOLGU_YOL` — `MOTOR_DOLGU_YOL` ZATEN ALINMIŞ:
#    `uret_petek.py:5630` onu kendi petek düzeyindeki dolgusu için
#    ("satir"/"matris"/"sina") okuyor. Aynı adı kullansaydım bu modülü
#    "butun"a almak motorun BAŞKA bir hesabını sessizce bozardı.
YOL = os.environ.get("MOTOR_BDOLGU_YOL", "devlet")

# ═══════════════════════════════════════════════════════════════════════════
# KAPANIŞ ÖNBELLEĞİ — ölçümle bulunan TEK BÜYÜK kazanç
# ═══════════════════════════════════════════════════════════════════════════
# 🔴 B-4'ÜN İLK ÖLÇÜMÜ: kesit başına 586 sn · kesit başına 234 gövde ·
#    1883 kesit ⇒ tam koşu ≈ 307 SAAT (12,8 gün). Yani "pahalı" değil,
#    İMKÂNSIZ. Ve sayı, kusurun nerede olduğunu da söylüyordu: sürenin
#    neredeyse tamamı `_talep` (kapanış tamponu) idi.
# 🟢 ÇARE ÖLÇÜMDEN ÇIKTI: kapanış YALNIZ GÖVDENİN FONKSİYONUDUR, tarihin
#    değil. Bir devletin gövdesi kendi DÖNEMİ boyunca birebir aynıdır —
#    A çıktısının şeması zaten böyle (her kayıt bir f–t aralığı).
#    Evren: 4.453 aralık, ama 1883 kesit × 234 gövde = 440.000 gövde-gün.
#    ⇒ Aynı kapanış ortalama 99 KEZ yeniden hesaplanıyordu.
#    Önbellek anahtarı ARALIK İNDEKSİdir (tarih değil) — bu yüzden "aynı
#    sonuç" bir iddia değil, tanım.
# ⚠️ BELLEK TAVANI VAR ve bilerek: bu makinede 20 Eylül'de boş RAM 0,7 GB'a
#    düştü ve `denetle.py` DAHİL birkaç iş `bad allocation` ile düştü
#    (1.MURAT'ın M-4789 ölçümü). Sınırsız önbellek o kuyruğa katılırdı.
_TALEP_ONB = {}
_TALEP_SIRA = []
# 29.11.2026: `DOLGU_TALEP_ONB` aynı tavanı `MOTOR_` öneki olmadan ayarlar (nöbetçi `--ortam MOTOR_*`ı
# tuz korkusuyla reddeder; bu tavan yalnız bellek/hız ayarıdır, sonucu ve Ⓑ tuzunu etkilemez).
_TALEP_TAVAN = int(os.environ.get("DOLGU_TALEP_ONB") or os.environ.get("MOTOR_DOLGU_ONBELLEK", "1200"))
_TALEP_SAYAC = {"istek": 0, "isabet": 0}
# Çözülmüş gövde geometrisi de aynı anahtarla önbelleğe alınır — `_coz`
# (halka havuzundan poligon kurma) da kesit başına 234 kez koşuyordu.
_GEO_ONB = {}
_GEO_SIRA = []
# Yalnız SINAV için: bu kimliğe sahip devletin gövdesi 100 m oynatılır
# (bkz. `_ana` içindeki gerekçe). Üretimde boş.
_SINA_KAYDIR = os.environ.get("MOTOR_DOLGU_SINA_KAYDIR", "")

# ═══════════════════════════════════════════════════════════════════════════
# KOŞULAR ARASI ÖNBELLEK — Emre'nin "lego" ilkesi (1.MURAT, 20 Eylül 2026)
# ═══════════════════════════════════════════════════════════════════════════
# Emre: *"B 1281'den itibaren bir kez hesaplanmalı; sonra yalnız değişen bölge
# ve yalnız değişen dilim için A, ona bağlı olarak da yalnız o bölgenin B
# dolgusu yeniden hesaplanmalı."*
#
# 🔴 İÇERİK ADRESLİ — "bu değişiklik şunu etkiler mi" diye KARAR VERİLMEZ.
#    `motor_onbellek.py`nin ilkesi aynen geçerli: anahtar, hesabın OKUDUĞU
#    girdinin sha256'sıdır. Girdi değişirse anahtar değişir, eski kayıt HİÇ
#    BULUNMAZ. Bayat sonuç okumak yapısal olarak imkânsızdır — ANAHTAR EKSİK
#    GİRDİ TAŞIMADIĞI SÜRECE. Bu yüzden iki katmanın kapsamı burada AÇIKÇA
#    yazılıyor:
#
#   ① "dolgu2_talep" — BİR GÖVDENİN kapanış talebi.
#      Okuduğu girdi: o gövdenin geometrisi · kara/göl maskesi · kural sürümü.
#      Komşuları OKUMAZ (kapanış komşuya bakmaz), bu yüzden anahtarında da
#      yoktur. Süre bu katmandadır (B-4: kesit süresinin ~%99'u).
#      ⇒ Bir devletin gövdesi değişirse YALNIZ onun kapanışı ıskalar.
#
#   ② "dolgu2_kesit" — BİR KESİTİN bütün dolgu parçaları.
#      Okuduğu girdi: o kesitteki BÜTÜN gövdelerin özetleri (sıralı) · kara ·
#      kural sürümü. Paylaşım ve engelleme kararları komşulara baktığı için
#      anahtar da KOMŞULARIN HEPSİNİ taşır — 1.MURAT'ın ②. şartı budur.
#      Dar kapsamlı bir anahtar (yalnız kendi gövdesi) sessizce bayat
#      paylaşım üretirdi.
#
# 🔴 KANONİK SIRA (gövde katmanının dersi, burada da geçerli): `kesit_dolgu`
#    gövdeleri `kim`e göre SIRALAR. Girdi sırası kayarsa (bir yerleşim
#    eklenince indeksler kayar) `difference` zincirinin kayan nokta sonucu
#    değişebilirdi ⇒ önbellekten okunan ile yeniden hesaplanan AYRIŞIRDI.
#    Sıralama bunu yapısal olarak kapatıyor.
KURAL_SURUM = "dolgu-kural-5"      # 1130 (DOLGU-PAYLASIM-1130): hücre başına tek bölme · duvar ve delik
#                                    talebi bölmeden önce · duvar sadeleştirmeden sonra yeniden.
#                                    1118: sürtünmeli paylaşım · hat duvarı · devlet-içi delik
#                                    1127 (DOLGU-YEREL): komşuluk kutuyla değil gerçek yakınlıkla;
#                                    engel anahtarda yerel; devlet parçaları kanonik sırada. KURAL
#                                    değişmedi (aynı dolgu), anahtarın KAPSAMI ve parça SIRASI değişti.
_KURAL = {"yaricap_km": YARICAP_KM, "esik_km2": ESIK_KM2,
          "ufuk_gun": UFUK_GUN, "deniz": DENIZ_KURALI,
          "deniz_esik_km2": DENIZ_ESIK_KM2, "deniz_yaricap_km": DENIZ_YARICAP_KM, "koridor": KORIDOR_KURALI,
          "kaba_tol": KABA_TOL, "sade_tol": SADE_TOL, "temas": TEMAS,
          "paylasim_adim_km": PAYLASIM_ADIM_KM,
          "paylasim_nokta_tavan": PAYLASIM_NOKTA_TAVAN,
          "surtunme": SURTUNME, "delik": DELIK_KURALI}
if KOPRU:
    _KURAL["kopru"] = 1
if YAY != 2:
    _KURAL["yay"] = YAY
# ── TUZUN KAPSAMI = İŞİN OKUDUĞU KOD (DOLGU-YEREL-1127) ─────────────────────────────────────
# Eskiden tuz BÜTÜN DOSYANIN özetiydi: dosyaya tek yorum satırı ya da bir ilerleme sayacı eklemek
# bütün Ⓑ kayıtlarını çöpe atıyordu ⇒ "koşuyu durdur, küçük bir şeyi düzelt, kaldığı yerden sürdür"
# imkânsızdı. Artık her katmanın tuzu yalnız O KATMANIN OKUDUĞU işlevlerin KAYNAK METNİDİR (dosyadan
# `ast` ile, evrensel satır sonuyla ⇒ satır sonu biçiminden ve yükleme yolundan bağımsız).
# ⚠️ Aşağıdaki listelere girmeyen bir işlev hesaba katılırsa (yeni yardımcı yazılırsa) LİSTEYE EKLE;
#    eklenmezse o işlev değişince eski kayıt bayat kalır. Listede olmayan ad koşuyu başta durdurur.
_TALEP_ADLAR = ("_km_derece", "_derece", "_km2", "_parcalar", "_temiz", "KaraIndeks",
                "_deniz_kapanisi", "_talep")
_DEVLET_ADLAR = ("_yut", "_oz", "_km_derece", "_derece", "_km2", "_parcalar", "_temiz", "KaraIndeks",
                 "_paylas_surtunme", "_paylas", "_koridor_kirp", "_cins", "_delikler",
                 "_engel_kuresel_oz", "_engel_yerel_oz", "_ctx_oz", "_yerel_baglam", "_yol_devlet",
                 "_devlet_hesap", "_delik_talebi", "_kesit_coz", "kesit_dolgu",
                 "_poli", "_agiz", "_delik_birlesim", "_govde_sade", "_sinir_agac",
                 "_en_yakin_govde", "_paylas_hucre_tek", "_paylas_hucre",
                 "_cakisma_denetle")
_KAYNAK_PARCA = {}


def _kaynak_ozeti(yol, adlar):
    """`yol`daki Python dosyasının üst düzey `adlar` tanımlarının kaynak metni özeti (sha256)."""
    parca = _KAYNAK_PARCA.get(yol)
    if parca is None:
        import ast as _ast
        with io.open(yol, "r", encoding="utf-8", newline=None) as f:
            src = f.read()
        parca = {}
        for dugum in _ast.parse(src).body:
            ad = getattr(dugum, "name", None)
            if ad:
                parca[ad] = _ast.get_source_segment(src, dugum)
        _KAYNAK_PARCA[yol] = parca
    eksik = [a for a in adlar if a not in parca]
    if eksik:
        raise RuntimeError("kaynak özeti: tanım bulunamadı: %r" % eksik)
    return _hlo.sha256("\n".join(parca[a] for a in adlar).encode("utf-8")).hexdigest()


_TALEP_KAYNAK = _kaynak_ozeti(os.path.abspath(__file__), _TALEP_ADLAR)
_DEVLET_KAYNAK = _kaynak_ozeti(os.path.abspath(__file__), _DEVLET_ADLAR)
_ONB_TUZ = json.dumps({
    "surum": KURAL_SURUM, "kaynak": _DEVLET_KAYNAK, "talep_kaynak": _TALEP_KAYNAK,
    "kural": _KURAL, "kanonik": KANONIK, "govde_kirp": GOVDE_KIRP,
}, sort_keys=True, ensure_ascii=False)
_ONB_YOL =os.path.join(os.environ.get("MOTOR_ONBELLEK_DIZIN")
                        or os.path.join(KOK, "_motor_onbellek"),
                        "motor_onbellek.sqlite")
_ONB_ACIK = os.environ.get("MOTOR_ONBELLEK_KAPALI") != "1"
_ONB = _mob.Onbellek(_ONB_YOL, _ONB_TUZ, acik=_ONB_ACIK)
# `_ONB_TALEP` (kapanış katmanının KENDİ tuzu) ve `_ONB_MIRAS` aşağıda, `_talep`ten sonra kurulur.

from collections import OrderedDict as _OD0
_OZ_ONB = _OD0()
_OZ_TAVAN = int(os.environ.get("DOLGU_OZ_ONB", "50000"))


def _oz(g):
    """Geometrinin içerik özeti (WKB sha256) — LRU tavanlı (`_OZ_TAVAN`): nesne önbellekteyken
    CANLI tutulur ki `id()` yeniden kullanılıp yanlış özet dönmesin; tavan aşılınca en eski düşer."""
    k = id(g)
    v = _OZ_ONB.get(k)
    if v is not None and v[0] is g:
        _OZ_ONB.move_to_end(k)
        return v[1]
    ham = (b"BOS" if g is None or g.is_empty
           else shapely.to_wkb(g, output_dimension=2))
    d = _hlo.sha256(ham).hexdigest()
    _OZ_ONB[k] = (g, d)
    if len(_OZ_ONB) > _OZ_TAVAN:
        _OZ_ONB.popitem(last=False)
    return d


def _km_derece(lat):
    """Bir boylam derecesinin o enlemdeki km karşılığı."""
    return 111.32 * max(0.15, math.cos(math.radians(lat)))


def _derece(km, lat):
    return km / _km_derece(lat)


def _km2(g):
    """Kaba alan (km²) — enlem düzeltmeli. Tam eşalan izdüşümü DEĞİL;
    yalnız eşik karşılaştırması için, ve eşik de kaba."""
    if g.is_empty:
        return 0.0
    lat = g.centroid.y
    return abs(g.area) * 111.32 * _km_derece(lat)


def _parcalar(g):
    if g.is_empty:
        return []
    if isinstance(g, Polygon):
        return [g]
    return [p for p in getattr(g, "geoms", []) if isinstance(p, Polygon)
            and not p.is_empty]


def _temiz(g):
    """Geçersiz geometriyi sessizce değil, GÖRÜNÜR biçimde onarır."""
    if g is None or g.is_empty:
        return Polygon()
    if not g.is_valid:
        g = g.buffer(0)
    return g


# ═══════════════════════════════════════════════════════════════════════════
# ① TALEP — her devletin kapanışından kendi dolgu isteği
# ═══════════════════════════════════════════════════════════════════════════
class KaraIndeks(object):
    """Kara maskesini PARÇA PARÇA indeksler ve yalnız gerekeni keser.

    🔴 BU SINIF BİR ÖLÇÜMDEN DOĞDU, tasarımdan değil. İlk hâl dolgu talebini
       doğrudan bütün dünya karasıyla kesiyordu (`t.intersection(KARA)`).
       Sınav: 3 kesitlik dar dilim **6,5 dakikada tek satır bile basamadı**;
       süreç %60 CPU yakıyor, bellek 100 MB'de duruyordu — yani JSON'da
       değil GEOMETRİDE takılmıştı. Kara maskesi dünyanın bütün kıyısıdır
       (~6 MB); her gövde için bir kez, her kesitte ~40 gövde ⇒ kesit başına
       40 dünya çapında kesişim.
    ⇒ Çare indeks: kara bir kez parçalarına ayrılır, STRtree'ye konur, ve
      bir talep yalnız KENDİ KUTUSUNA düşen parçalarla kesilir. Aynı sonuç,
      ölçülebilir biçimde ucuz.
    ⚠️ "Aynı sonuç" bir iddia değil YAPISAL: kutusuna değmeyen bir parça
       kesişime hiçbir şey katamaz.
    """

    def __init__(self, kara):
        from shapely import STRtree
        self.parcalar = _parcalar(kara) or [kara]
        self.agac = STRtree(self.parcalar)
        # Koşular arası önbelleğin anahtarına giren KARA/GÖL sürümü.
        # Maske değişirse (yeni göl, yeni kıyı) bütün dolgu anahtarları
        # değişir ⇒ tam yeniden hesap, kendiliğinden.
        self.oz = _oz(kara)

    def kes(self, g):
        if g.is_empty:
            return g
        try:
            ix = self.agac.query(g)
        except Exception:
            _yut("kes:sorgu (g aynen döndü)")
            return g
        if len(ix) == 0:
            return Polygon()
        try:
            yerel = unary_union([self.parcalar[int(q)] for q in ix])
            return _temiz(g.intersection(yerel))
        except Exception:
            _yut("kes:kesişim (boş döndü)")
            return Polygon()


def _deniz_kapanisi(g, kaba, kara_hazir, r):
    """(e) Gövdenin büyük su kütleleriyle arasındaki <=2r'lik kara şeridi.

    Kapanış (gövde ∪ deniz) üzerinde alınır; denizin kendisi ve gövde çıkarılır,
    geriye yalnız aradaki şerit kalır. `r` DERECE. Yerel deniz = kutu - yerel
    kara; kutu 2,05r pay taşır ki kutu kenarı kapanışı etkilemesin."""
    kutu = kaba.envelope.buffer(2.05 * r)
    try:
        ix = kara_hazir.agac.query(kutu)
    except Exception:
        _yut("deniz_kapanisi:sorgu (boş döndü)")
        return Polygon()
    yerel = (unary_union([kara_hazir.parcalar[int(q)] for q in ix])
             if len(ix) else Polygon())
    deniz = _temiz(kutu.difference(yerel))
    buyuk = [p for p in _parcalar(deniz) if _km2(p) >= DENIZ_ESIK_KM2]
    if not buyuk:
        return Polygon()
    deniz = unary_union(buyuk)
    if KABA_TOL > 0:
        deniz = _temiz(deniz.simplify(KABA_TOL, preserve_topology=True))
    birlesik = _temiz(unary_union([kaba, deniz]))
    kap = _temiz(birlesik.buffer(r, quad_segs=2, join_style=1).buffer(
        -r, quad_segs=2, join_style=1))
    serit = _temiz(kap.difference(birlesik))
    # Kapanış deniz-deniz boğazlarını da (yarımada, Apenin…) doldurur; bunlar
    # gövdeyle ilgisiz. Yalnız GÖVDEYE DEĞEN bileşenler ve gövdeden en çok 2r
    # uzaktaki kesim kalır (ölçüldü: bu süzgeç olmadan 1000-01-01'de deniz
    # kuralı 4,0 milyon km2 yazdı, gövde alanı 0,57 milyon km2 idi).
    degen = g.buffer(TEMAS)
    tut = [c for c in _parcalar(serit) if c.intersects(degen)]
    if not tut:
        return Polygon()
    return _temiz(unary_union(tut).intersection(g.buffer(2.0 * r)))


def _talep(g, kara_hazir, kara, r_km):
    """Bir gövdenin morfolojik kapanışından A'nın kendisi çıkarılmış hâli.

    Kara maskesi BURADA uygulanır: kapanış bir körfezi ya da boğazı
    kapatabilir, ve denizi boyamak boşluğu doldurmaktan daha kötü bir
    kusurdur (Emre'nin "iki gösterim birbirine girmeyecek" kuralı).
    """
    if g.is_empty:
        return Polygon()
    r = _derece(r_km, g.centroid.y)
    # 🔴 KABA HÂLİ ÜZERİNDE TAMPONLA — ve bu bir hız hilesi DEĞİL, ölçülmüş
    #    bir zorunluluk. Sınav (3 kesitlik dar dilim, 20 Eylül): ham gövdeler
    #    üzerinde tamponlama İLK KESİTİ BİLE bitiremedi (4 dakikada tek satır
    #    yok). Sebep basit: kapanış 120 km ölçeğinde bir işlemdir, gövdeler
    #    ise kıyıyı metre metre izleyen on binlerce köşe taşır — tampon o
    #    köşelerin HER BİRİ için yay üretir.
    # ⚠️ NİÇİN SONUCU BOZMAZ, yapısal olarak: kaba hat yalnız TAMPONU
    #    besliyor. Çıkarma (`difference(g)` ve aşağıda `difference(a_hep)`)
    #    HAM gövdelerle yapılıyor ⇒ sadeleştirmenin dışa taştığı hiçbir
    #    yer A'nın üstünde kalamaz. Eksik kalabilir (içe kaçmışsa), fazla
    #    OLAMAZ — ve dolgunun A'yı örtmemesi bu işin kırmızı çizgisiydi.
    kaba = g
    if KABA_TOL > 0:
        try:
            kaba = _temiz(g.simplify(KABA_TOL, preserve_topology=True))
            if kaba.is_empty:
                kaba = g
        except Exception:
            _yut("kapanis:sadelestirme (sadeleştirmesiz devam)")
            kaba = g
    try:
        kap = kaba.buffer(r, quad_segs=2, join_style=1).buffer(
            -r, quad_segs=2, join_style=1)
    except Exception:
        _yut("kapanis:buffer (boş döndü)")
        return Polygon()
    kap = _temiz(kap)
    if kap.is_empty:
        kap = Polygon()
    if DENIZ_KURALI and kara_hazir is not None:
        # (e) gövde ile DENİZ arasındaki boşluk da kapanış sayılır: kapanış
        # (gövde ∪ yakın deniz) üzerinde alınır (bkz. _deniz_kapanisi).
        try:
            kap = _temiz(unary_union([kap, _deniz_kapanisi(
                g, kaba, kara_hazir, min(r, _derece(DENIZ_YARICAP_KM, g.centroid.y)))]))
        except Exception:
            _yut("kapanis:deniz_kapanisi (eklenmedi)")
    if kap.is_empty:
        return Polygon()
    t = _temiz(kap.difference(g))
    if t.is_empty:
        return Polygon()
    if kara_hazir is not None:
        # `kara_hazir` = KaraIndeks. Dünya çapında kesişim YOK — yalnız
        # talebin kutusuna düşen kara parçaları (bkz. KaraIndeks gerekçesi).
        t = kara_hazir.kes(t)
    elif kara is not None:
        t = _temiz(t.intersection(kara))
    return t


# ═══════════════════════════════════════════════════════════════════════════
# DOLGU-YEREL-1127 — KAPANIŞ KATMANININ KENDİ TUZU ("tuzun kapsamı, işin okuduğu kadar")
# ═══════════════════════════════════════════════════════════════════════════
# Kapanış (`dolgu2_talep`) koşunun en pahalı YENİDEN KULLANILABİLİR ürünüdür (Koşu 40: 6.659 kapanış,
# yalnız 4 sn'yi aşanları 3,9 saat). Eskiden tuzu BÜTÜN DOSYANIN özetiydi: dosyaya tek yorum satırı
# eklemek bütün kapanışları çöpe atıyordu. Kapanışın okuduğu kod yalnız aşağıdaki işlevlerdir; tuzu da
# yalnız onların KAYNAK METNİ ve okuduğu dört sabittir. Paylaşım/cins/anahtar kodundaki bir değişiklik
# artık kapanışlara dokunmaz. (Kaynak metni dosyadan `ast` ile, evrensel satır sonuyla alınır ⇒ satır
# sonu biçiminden ve modülün nasıl yüklendiğinden bağımsız.) `_TALEP_ADLAR` ve `_TALEP_KAYNAK`
# dosyanın başında, `_ONB_TUZ` ile birlikte kurulur.
if YAY != 2:
    # İki işlevin kaynak metni kapanış önbelleğinin tuzudur (yukarıda): `quad_segs` metinde değiştirilseydi
    # bayrak KAPALIYKEN de bütün kapanışlar çöpe giderdi. Onun için yalnız bayrak açıkken yeniden derlenir.
    for _ya in ("_deniz_kapanisi", "_talep"):
        _yk = _KAYNAK_PARCA[os.path.abspath(__file__)][_ya]
        if _yk.count("quad_segs=2") != 2:
            raise RuntimeError("MOTOR_DOLGU_YAY: %s içinde 2 yay bekleniyordu" % _ya)
        exec(compile(_yk.replace("quad_segs=2", "quad_segs=%d" % YAY), "dolgu:%s:yay" % _ya, "exec"), globals())
_TALEP_TUZ = json.dumps({
    "surum": "talep-1" if YAY == 2 else "talep-1-yay%d" % YAY, "kaynak": _TALEP_KAYNAK,
    "kural": {"deniz": DENIZ_KURALI, "deniz_esik_km2": DENIZ_ESIK_KM2, "deniz_yaricap_km": DENIZ_YARICAP_KM,
              "kaba_tol": KABA_TOL, "temas": TEMAS},
}, sort_keys=True, ensure_ascii=False)
_ONB_TALEP = _mob.Onbellek(_ONB_YOL, _TALEP_TUZ, acik=_ONB_ACIK)
# MİRAS: eski tuzla (bütün dosyanın özeti) yazılmış kapanışlar, kapanış kodu AYNI kaldıysa geçerlidir.
# İki ayar birlikte verilirse eski kayıtlar da aranır (bulunan, yeni tuzla yeniden yazılır):
#   DOLGU_MIRAS_MODUL        = o kayıtları yazan `dolgu.py` dosyasının sha256'sı (eski tuzun "modul"ü)
#   DOLGU_MIRAS_TALEP_KAYNAK = o dosyanın kapanış işlevlerinin `_TALEP_KAYNAK` özeti
# İkincisi bugünkü `_TALEP_KAYNAK` ile AYNI değilse miras KAPALI kalır ve söylenir — kapanış kodu
# değişmişse eski kapanış bayattır.
_ONB_MIRAS = None
_mm, _mk = os.environ.get("DOLGU_MIRAS_MODUL", ""), os.environ.get("DOLGU_MIRAS_TALEP_KAYNAK", "")
if _mm and _ONB_ACIK:
    if _mk == _TALEP_KAYNAK:
        _ONB_MIRAS = _mob.Onbellek(_ONB_YOL, json.dumps({
            "surum": os.environ.get("DOLGU_MIRAS_SURUM", "dolgu-kural-3"), "modul": _mm, "kural": _KURAL,
        }, sort_keys=True, ensure_ascii=False), acik=True)
        print("  Ⓑ dolgu: kapanış MİRASI açık (eski modül %s…)" % _mm[:12], flush=True)
    else:
        print("  ⚠️ Ⓑ dolgu: kapanış mirası KAPALI — kapanış kodu değişmiş (%s… ≠ %s…)" % (
            _mk[:12], _TALEP_KAYNAK[:12]), flush=True)


# ═══════════════════════════════════════════════════════════════════════════
# ② PAYLAŞIM — birden çok devletin istediği alan
# ═══════════════════════════════════════════════════════════════════════════
def _paylas_surtunme(alan, adaylar, izg):
    """SÜRTÜNMELİ paylaşım (MOTOR-YAMA-5GUN-B-1118). `izg` = {"sahip": ny×nx int32 (satır 0 GÜNEY;
    Dijkstra sahibi yerleşim indeksi, −1 karar yok), "x0","y0","adim", "kim": {yerleşim: devlet}}.

    Her ızgara hücresi, sürtünmeli en yakın yerleşiminin DEVLETİ iki adaydan biriyse o adaya gider.
    Sahibi üçüncü devlet / sahipsiz olan hücre, en yakın ETİKETLİ hücrenin (iki aday arasından)
    etiketini alır — "aday yalnız temas eden iki devlet". Bölme tek ızgaradan türediği için iki
    taraf (i ve j) aynı çizgiyi üretir; parçalar ortak kenarı bit bit paylaşır (boşluk/bindirme yok).
    Döner: [(kim, parça)] ya da None (hiç etiketli hücre yoksa → çağıran Voronoi'ye düşer)."""
    import numpy as np
    import rasterio.features as rfe
    from rasterio.transform import Affine
    from scipy import ndimage as ndi
    sahip = izg["sahip"]
    x0, y0, ad, kimj = izg["x0"], izg["y0"], izg["adim"], izg["kim"]
    ny, nx = sahip.shape
    bx0, by0, bx1, by1 = alan.bounds
    i0 = max(0, int(math.floor((bx0 - x0) / ad)) - 1)
    i1 = min(nx, int(math.ceil((bx1 - x0) / ad)) + 1)
    b0 = max(0, int(math.floor((by0 - y0) / ad)) - 1)
    b1 = min(ny, int(math.ceil((by1 - y0) / ad)) + 1)
    if i1 <= i0 or b1 <= b0:
        return None
    win = np.flipud(sahip[b0:b1, i0:i1])           # rasterio: satır 0 KUZEY
    k1, k2 = adaylar[0][0], adaylar[1][0]
    u = np.unique(win)
    lut = np.array([(1 if kimj.get(int(j)) == k1 else 2 if kimj.get(int(j)) == k2 else 0)
                    if j >= 0 else 0 for j in u], dtype=np.uint8)
    lab = lut[np.searchsorted(u, win)]
    bilinen = lab > 0
    if not bilinen.any():
        return None
    if not bilinen.all():
        idx = ndi.distance_transform_edt(~bilinen, return_distances=False, return_indices=True)
        lab = lab[idx[0], idx[1]]
    tr = Affine(ad, 0.0, x0 + i0 * ad, 0.0, -ad, y0 + b1 * ad)
    kova = {1: [], 2: []}
    for _gj, v in rfe.shapes(lab, transform=tr, connectivity=4):
        kova[int(v)].append(shape(_gj))
    out = []
    if kova[1] and kova[2]:
        # POSTIT-232: hücre kenarları haritada basamak (testere dişi) olarak görünüyordu. Ayrım
        # çizgisi 1,2 hücre toleransla düzlenir; ikinci pay `alan − birinci` olduğundan iki parça
        # arasında boşluk/bindirme yine oluşmaz. Kayma en çok 1,2 hücre.
        g1 = _temiz(unary_union(kova[1]).simplify(ad * 1.2, preserve_topology=True))
        paylar = ((k1, alan.intersection(g1)), (k2, alan.difference(g1)))
    else:
        paylar = tuple((kim, unary_union(kova[v]).intersection(alan))
                       for v, kim in ((1, k1), (2, k2)) if kova[v])
    for kim, par in paylar:
        par = _temiz(par)
        if not par.is_empty:
            out.append((kim, par))
    return out or None


def _paylas(alan, adaylar):
    """`alan`ı, `adaylar` = [(kim, govde), ...] arasında EN YAKIN GÖVDE
    ölçütüyle böler.

    🔴 NİÇİN VORONOI, NİÇİN "merkeze en yakın" DEĞİL: çekişmeli bir şerit
    iki devletin arasında uzanır; merkezine bakıp tümünü birine vermek,
    şeridin öbür ucunu yanlış devlete yazar. Ölçüt her NOKTA için ayrı
    sorulmalı — sınır noktalarının Voronoi'si bunu ucuza verir ve motorun
    kendi petek mantığıyla da aynı cümledir ("en yakın sahibe düşer").

    Döner: [(kim, parça)] — boş liste, bölünemediyse.
    """
    if len(adaylar) == 1:
        return [(adaylar[0][0], alan)]
    # MOTOR-YAMA-5GUN-B-1118 (karar 8): iki devlet arası sahipsiz toprak SÜRTÜNMELİ bölüşülür —
    # her hücre `_YR_SAHIP` ızgarasındaki (sürtünmeli en yakın yerleşim) sahibine gider; aday
    # YALNIZ temas eden iki devlettir. Izgara yoksa / etiket bulunamazsa eski kuşuçuşu Voronoi.
    _izg = _CTX.get("izgara")
    if SURTUNME and _izg is not None and len(adaylar) == 2:
        try:
            _r = _paylas_surtunme(alan, adaylar, _izg)
        except Exception:
            _yut("paylas:surtunme (Voronoi'ye düştü)")
            _r = None
        if _r:
            SAYAC["surtunme"] += 1
            return _r
        SAYAC["voronoi"] += 1
    lat = alan.centroid.y
    adim = _derece(PAYLASIM_ADIM_KM, lat)
    # 🔴 BELLEK: `alan` ham kıyı ayrıntısıyla (on binlerce köşe) 200 km tamponlanınca
    #    shapely tek çağrıda >8 GB yedi (21 Ekim, 1281 kesiti, yığın izi `_paylas`
    #    → buffer). `cevre` yalnız "gövde sınırının hangi kesimi alana yakın"
    #    süzgecidir; kaba hat + az segmentle SÜPERSET kalır, sonucu bozmaz.
    #    İkinci ölçüm: kaba hat + quad_segs=2 ile bile `buffer` 6 GB'ı aştı
    #    (çekişmeli alan kıtalar boyu uzanabiliyor). Tampon HİÇ alınmaz:
    #    süzgeç = alanın sınır kutusu + r. Kutu tampondan GENİŞTİR (süperset),
    #    örnek nokta sayısı zaten PAYLASIM_NOKTA_TAVAN ile sınırlı.
    _x0, _y0, _x1, _y1 = alan.bounds
    _rx = _derece(YARICAP_KM, lat) * 1.05
    _ry = YARICAP_KM / 111.32 * 1.05
    cevre = box(_x0 - _rx, _y0 - _ry, _x1 + _rx, _y1 + _ry)
    pts, sahip = [], []
    for kim, g in adaylar:
        try:
            hat = g.boundary.intersection(cevre)
        except Exception:
            _yut("kopru:sinir_kesisimi (aday atlandı)")
            continue
        if hat.is_empty:
            continue
        hatlar = list(getattr(hat, "geoms", [hat]))
        for h in hatlar:
            uz = getattr(h, "length", 0.0)
            if uz <= 0:
                continue
            n = max(1, min(PAYLASIM_NOKTA_TAVAN, int(uz / adim) + 1))
            for i in range(n + 1):
                p = h.interpolate(i / float(n), normalized=True)
                pts.append(p)
                sahip.append(kim)
    if len(set(sahip)) < 2:
        # Ölçemedik ⇒ EN YAKIN GÖVDEYE ver (tek cümlelik, belirlenimli geri düşüş).
        en = min(adaylar, key=lambda kg: kg[1].distance(alan))
        return [(en[0], alan)]
    try:
        # `uret_petek.py` ile AYNI çağrı biçimi (:1909) — bu depoda sınanmış
        # olan budur; `shapely.voronoi_polygons` üst düzey işlevi DEĞİL.
        hucreler = [h for h in voronoi_diagram(
            MultiPoint(pts), envelope=alan.envelope).geoms
            if isinstance(h, Polygon)]
    except Exception:
        en = min(adaylar, key=lambda kg: kg[1].distance(alan))
        return [(en[0], alan)]
    kova = {}
    for h in hucreler:
        # Hücre sırası girdiyle AYNI DEĞİLDİR (shapely sözleşmesi) — hücrenin
        # hangi noktayı içerdiği AYRICA sorulur. Sessiz eşleştirme yapılmaz.
        sahibi = None
        for p, kim in zip(pts, sahip):
            if h.covers(p):
                sahibi = kim
                break
        if sahibi is None:
            continue
        kova.setdefault(sahibi, []).append(h)
    if not kova:
        en = min(adaylar, key=lambda kg: kg[1].distance(alan))
        return [(en[0], alan)]
    out = []
    for kim, hs in kova.items():
        try:
            par = _temiz(unary_union(hs).intersection(alan))
        except Exception:
            continue
        if not par.is_empty:
            out.append((kim, par))
    return out or [(min(adaylar, key=lambda kg: kg[1].distance(alan))[0], alan)]


# ═══════════════════════════════════════════════════════════════════════════
# ③ CİNS — B-2: her parça ne tür bir dolgu?
# ═══════════════════════════════════════════════════════════════════════════
def _agiz(parca, a_tampon, dis_sinir=None):
    """Parça sınırının hiçbir A toprağına değmeyen kısmı. DOLGU-PAYLASIM-1130: `dis_sinir` (talebin dış
    sınırı, ince tamponlu) verilirse yalnız onun üstündeki kısım ağızdır — talep içindeki paylaşım kesim
    çizgisi (komşunun payıyla sınır) "açık dünyaya bakan yüz" DEĞİLDİR. Çekişmesiz talepte parçanın
    sınırı zaten talebin sınırıdır ⇒ sonuç eskisiyle aynı."""
    agiz = parca.boundary.difference(a_tampon)
    if dis_sinir is not None and not agiz.is_empty:
        agiz = agiz.intersection(dis_sinir)
    return agiz


def _koridor_kirp(parca, a_tampon, dis_sinir=None):
    """(c) Koridorun ağıza yakın `ağız uzunluğu` kadar kesimi boş bırakılır.

    Ağız = parça sınırının hiçbir A toprağına değmeyen kısmı (`_cins`teki ile
    aynı tanım). Ağızdan <= ağız uzunluğu uzaktaki kesim çıkarılır; derin kesim
    kalır. Ağız ölçülemezse parça AYNEN döner (kırpma uydurulmaz).
    ⚠️ Yalnız kapanışın zaten ürettiği (ağzı < 2r) girintilere uygulanır;
    ağzı 2r'den geniş derin girintiler bu kodda HENÜZ YOK (rapora yazıldı)."""
    try:
        agiz = _agiz(parca, a_tampon, dis_sinir)
        w = getattr(agiz, "length", 0.0)
        if w <= 0:
            return parca
        return _temiz(parca.difference(agiz.buffer(w)))
    except Exception:
        return parca


def _cins(parca, govde, a_tampon, dis_sinir=None):
    """`bosluk` · `koridor` · `enklav-bag`. (`paylasim` çağıran tarafta.)

    AĞIZ = parçanın sınırının, hiçbir A toprağına DEĞMEYEN bölümü; yani
    parçanın "açık denize / boş dünyaya bakan" yüzü.
      ağız yok   → parça kapalı bir cep. İki ayrı gövde parçasını
                   birleştiriyorsa `enklav-bag`, değilse `bosluk`.
      ağız var   → girinti. Emre'nin ölçütü: *"koridorun DERİNLİĞİ
                   GENİŞLİĞİNİ GEÇMEYECEK"* ⇒ derinlik > ağız genişliği
                   olan girinti KORİDOR'dur.
    """
    try:
        agiz = _agiz(parca, a_tampon, dis_sinir)
    except Exception:
        agiz = None
    agiz_uz = getattr(agiz, "length", 0.0) if agiz is not None else 0.0
    lat = parca.centroid.y
    if agiz_uz * _km_derece(lat) < 1.0:        # 1 km'den kısa ağız = yok sayılır
        try:
            # Yalnız parçaya değen gövde bileşenleri sınanır — tüm kıtayı birleştirmenin
            # matematiksel eşdeğeri (değmeyen bileşen sayısı değişmez), 100-500x hızlı.
            _pb = parca.bounds
            degen = [q for q in _parcalar(govde)
                     if not (q.bounds[2] < _pb[0] or q.bounds[0] > _pb[2]
                             or q.bounds[3] < _pb[1] or q.bounds[1] > _pb[3])
                     and q.intersects(parca)]
            if len(degen) >= 2:
                sonra = len(_parcalar(_temiz(unary_union(degen + [parca]))))
                if sonra < len(degen):
                    return "enklav-bag"
        except Exception:
            pass
        return "bosluk"
    # Derinlik: parçanın ağızdan en uzak noktası.
    # DOLGU-CINS-KANONIK-1209 / DOLGU-CINS-DERIN-1210: derinlik = parçanın ağızdan EN UZAK noktası. Eskiden yalnız
    # halka üstünde 25 örnek noktasına bakılıyordu ve örnekler halkanın BAŞLANGIÇ köşesinden sayılıyordu ⇒ aynı
    # parça, farklı köşe sırasıyla farklı derinlik veriyordu (ölçüldü 10.12: sibir-hanligi 1568, 11.125 km², ağız
    # 1,8416°: derinlik 1,7876 → bosluk / 1,8527 → koridor; peru 1867, 7.852 km², ağız 0,9554°: 0,9629 / 0,9272;
    # Batı Roma 0433/0455 7,4 bin km²). Şimdi: kanonik halkada 25 örnek + halkanın BÜTÜN köşeleri + temsil noktası;
    # sonuç köşe sırasından bağımsızdır ve eski ölçümün her hâlinden ≥'dir (alttan sınır sıkılaşır).
    try:
        import numpy as _np
        _dh = shapely.normalize(Polygon(parca.exterior)).exterior
        _nok = [_dh.interpolate(i / 24.0, normalized=True) for i in range(25)]
        _nok.append(Polygon(parca.exterior).representative_point())
        _kose = shapely.points(shapely.get_coordinates(_dh))
        derin = max(float(_np.max(shapely.distance(agiz, _kose))) if len(_kose) else 0.0,
                    max(agiz.distance(q) for q in _nok))
    except Exception:
        derin = 0.0
    if derin > agiz_uz:
        if KOPRU:
            _uc = [q for q in _parcalar(govde) if q.intersects(parca) and _km2(q) >= ESIK_KM2]
            if len(_uc) >= 2:
                return "enklav-bag"
        return "koridor"
    return "bosluk"


# ═══════════════════════════════════════════════════════════════════════════
# ④ KESİT — B-1'in çekirdeği
# ═══════════════════════════════════════════════════════════════════════════
# ═══════════════════════════════════════════════════════════════════════════
# BÖLGE BİRİMİ — "tek devlet + 1 sıçrama" (M-4848, 1.MURAT'ın ①. şartı)
# ═══════════════════════════════════════════════════════════════════════════
# Şart: *"Bölge biriminin TANIMINI ölçüyle seç, coğrafî sezgiyle değil…
# bir boşluk bileşeni İKİ bölgeye birden değiyorsa anahtarı hangi bölgeye
# ait?"*
#
# 🔴 ÜÇ ADAY ÖLÇÜLDÜ (`denetim/ARAC-B-GORUNUM-BOLGE-0072.py`, 12 kesit,
#    kesit başına 238,2 gövde). Öngörü ölçümden önce yazıldı
#    (`denetim/B-GORUNUM-0072-BOLGE-ONGORU.md`):
#      A) bağlı bileşen (transitif) : birim %90,8 · tek devlet değişince %90,8
#      B) 1 sıçrama                 : birim  %3,8 · tek devlet değişince %14,9
#      C) 2 sıçrama                 : birim %14,9 · tek devlet değişince %31,7
#    ⇒ A ÇÜRÜDÜ ve öngörüm bunu ÖNCEDEN yazmıştı: 13 bileşen var ama en
#      büyüğü gövdelerin %91'ini yutuyor (Avrasya+Afrika kesintisiz kara).
#      Bileşen bölge birimi OLAMAZ — bugünkü kesit anahtarının neredeyse
#      aynısıdır.
#
# 🔴 "İKİ BÖLGEYE BİRDEN DEĞEN PARÇA" SORUSU BURADA SORULMUYOR, çünkü
#    birim coğrafî bir KUTU değil, bir DEVLETTİR. Her dolgu parçasının
#    tek bir sahibi vardır (`kim`) ve o parçayı yalnız sahibinin birimi
#    üretir. Paylaşım parçaları bile öyle: çekişmeli alan iki tarafta da
#    AYNI kanonik sırayla bölünür (`_paylas` çifti `kim`e göre sıralı
#    alır) ve her taraf YALNIZ KENDİ payını yazar. ⇒ ne boşluk ne mükerrer.
#
# 🔴 NİÇİN 1 SIÇRAMA YETİYOR — ve bu sezgi değil CEBİR:
#    ham_i = kapanış(i) − gövde_i (komşuya bakmaz) · B_i = ham_i'nin
#    kutusuna değen gövdelerin birleşimi · t_i = ham_i − B_i.
#      ① t_i ∩ t_j = (ham_i ∩ ham_j) − B_i
#         çünkü ham_i∩ham_j'ye değen HER gövde ham_i'ye de değer ⇒ B_i'de.
#      ② t_i − t_j = t_i − ham_j
#         çünkü t_i ∩ B_j = ∅ (t_i'ye değen gövdeler zaten B_i'de çıkarıldı).
#    ⇒ İkisi de yalnız ham_j'yi (yani gövde_j'yi) okuyor, B_j'yi DEĞİL.
#      2. sıçrama gereksiz; ölçülen %31,7 yerine %14,9.
#    ⚠️ Bu denklikler yazılı duruyor ki biri kodu değiştirince neyin
#      bozulduğunu bilsin: ①/② kırılırsa anahtar EKSİK girdi taşır ve
#      önbellek SESSİZCE bayat sonuç verir.
def _delikler(g):
    """`g`nin iç halkaları poligon olarak (`_delik_talebi` ile AYNI kuruluş: `_temiz(Polygon(r))`)."""
    out = []
    for p in _parcalar(g):
        for r in p.interiors:
            try:
                h = _temiz(Polygon(r))
            except Exception:
                continue
            if not h.is_empty:
                out.append(h)
    return out


def _engel_kuresel_oz(en):
    """Kesitin BÜTÜN engel noktalarının özeti. `_oz` KULLANILMAZ: o, özeti alınan nesneyi sonsuza
    dek canlı tutar ve engel her kesitte yeni bir nesnedir (4.000+ kesit ⇒ 4.000+ ölü `MultiPoint`).
    Tek gözlü ezber: aynı kesit içinde yeniden sorulursa hesaplanmaz."""
    if en is None:
        return "-"
    if _ENGEL_KURESEL[0] is not en:
        _ENGEL_KURESEL[0] = en
        _ENGEL_KURESEL[1] = _hlo.sha256(
            b"BOS" if en.is_empty else shapely.to_wkb(en, output_dimension=2)).hexdigest()
    return _ENGEL_KURESEL[1]


def _poli(g):
    """Yalnız poligon parçaları (kesişimden kalan çizgi/nokta artığı, ≤ `_YUZ_TOL` kıymık
    poligon/delik halkaları ve sıfır-alanlı kılcal dikenler atılır); boşsa boş Polygon.

    KÖK NEDEN (9 Aralık 2026, GEOS 3.13.1 OverlayNG):
      ① `ham.difference(B)` ve `G.intersection(c)` alanı ~1e-17…1e-12 derece² olan doğrusal/dejenere
        kıymık üçgenler bırakıyordu; bunlar bir sonraki `intersection`da karşı tarafın bütün bir
        poligonunu hayalet olarak üretiyordu (afgan-durrani × kacar 3.143 km², badajoz × sevilla
        1.633 km², tikal × yaxchilan 94,8 km²).
      ② `tp.difference(c)` bazen ana poligona bitişik `~1e-15` kalınlığında ama `0,1–0,8°` uzunluğunda
        sıfır-alanlı kılcal dikenler bırakıyordu (`is_valid=True`); bunlar `_agiz` uzunluğunu ve
        `simplify` ankrajını bozuyordu (bati-roma, antandroy, kanem-tubu).
    Çözüm: ≤ `_YUZ_TOL` kıymıklar ayıklanır; `set_precision(p, 1e-10)` yalnızca çevre uzunluğu
    `> 1e-4°` (~11 m) düşerken alanı korunuyor (`≤ max(1e-8, çevre·1e-9)`) ve poligon bölünmüyorsa
    uygulanır ⇒ dikensiz poligonların tek bir koordinatına bile dokunulmaz."""
    if g is None or g.is_empty:
        return Polygon()
    g = _temiz(g)
    if g.is_empty:
        return Polygon()
    tol = _YUZ_TOL

    def _tek_temiz(p):
        if p.area <= tol:
            return None
        if p.interiors:
            icler = [r for r in p.interiors if Polygon(r).area > tol]
            if len(icler) != len(p.interiors):
                p = _temiz(Polygon(p.exterior, icler))
                if p.is_empty or p.area <= tol:
                    return None
        return p

    def _diken_at(p):
        try:
            q = _temiz(shapely.set_precision(p, 1e-10))
            if q.is_empty:
                return p
            if q.geom_type == "Polygon":
                q2 = _tek_temiz(q)
            else:
                qps = [x for x in (_parcalar(q) if q.geom_type != "GeometryCollection"
                                   else [y for z in q.geoms for y in _parcalar(z)])
                       if x.area > tol]
                q2 = _tek_temiz(qps[0]) if len(qps) == 1 else None
            if (q2 is not None
                and (p.length - q2.length) > 1e-4
                and abs(p.area - q2.area) <= max(1e-8, p.length * 1e-9)):
                return q2
        except Exception:
            pass
        return p

    if g.geom_type == "Polygon":
        p = _tek_temiz(g)
        return Polygon() if p is None else _diken_at(p)
    ham_ps = ([p for x in getattr(g, "geoms", [g]) for p in _parcalar(x)]
              if g.geom_type == "GeometryCollection" else _parcalar(g))
    ps = []
    for p in ham_ps:
        p = _tek_temiz(p)
        if p is not None:
            ps.append(_diken_at(p))
    if not ps:
        return Polygon()
    return ps[0] if len(ps) == 1 else MultiPolygon(ps)


def _delik_birlesim(g):
    """`g`nin deliklerinin (hazırlanmış) birleşimi ya da None (deliksiz). Gövde özetiyle ezberli."""
    oz_g = _oz(g)
    du = _DELIK_ONB.get(oz_g, 0)
    if du == 0:
        dl = _delikler(g)
        du = unary_union(dl) if dl else None
        if du is not None:
            shapely.prepare(du)
        _DELIK_ONB[oz_g] = du
        while len(_DELIK_ONB) > _DELIK_TAVAN:
            _DELIK_ONB.popitem(last=False)
    else:
        _DELIK_ONB.move_to_end(oz_g)
    return du


def _engel_yerel_oz(g):
    """DOLGU-YEREL-1127: delik engelinin YALNIZ bu gövdeyi ilgilendiren payının özeti.

    🔴 ÖLÇÜLEN KUSUR (Koşu 40, `denetim/KOSU-SORUSTURMA-1127.md` §2.4-N2): engel (o gün sahnedeki
       BÜTÜN dünyanın kabile/devletsiz noktaları) her devletin anahtarına BÜTÜN OLARAK giriyordu;
       dünyanın herhangi bir yerinde tek nokta değişince bütün devletler ıskalıyordu.
    ⇒ Engeli okuyan TEK yer `_delik_talebi`dir ve yalnız `h.intersects(engel)` sorar (h = g'nin
       deliği). Sonuç, deliklere DÜŞEN noktaların kümesiyle belirlenir — anahtar da yalnız onu taşır.
       Deliği olmayan gövde engeli hiç okumaz ("-")."""
    en = _CTX.get("engel")
    if en is None or en.is_empty:
        return "-"
    try:
        import numpy as _np
        du = _delik_birlesim(g)         # gövdenin delik birleşimi BİR KEZ kurulur ve hazırlanır
        if du is None:
            return "-"
        if _ENGEL_NOKTA[0] is not en:   # kesitin engel noktaları BİR KEZ diziye açılır
            _ENGEL_NOKTA[0] = en
            _ENGEL_NOKTA[1] = shapely.get_parts(en)
            _ENGEL_NOKTA[2] = shapely.get_coordinates(en)
        m = shapely.intersects(du, _ENGEL_NOKTA[1])
        if not m.any():
            return "bos"
        xy = _ENGEL_NOKTA[2][m]
        xy = xy[_np.lexsort((xy[:, 1], xy[:, 0]))]
        return _hlo.sha256(_np.ascontiguousarray(xy).tobytes()).hexdigest()
    except Exception:
        _yut("engel_yerel:kesisim (küresel özete düştü)")
        return _engel_kuresel_oz(en)    # ölçemedik ⇒ ESKİ (küresel) özet: güvenli taraf


def _ctx_oz(kim, adlar, g=None, adaylar=()):
    """MOTOR-YAMA-5GUN-B-1118: devlet düzeyi önbellek anahtarının KESİT-BAĞLAMI payı. Sonuç; ızgara
    (paylaşımın sahipleri: bu devlet + 1 sıçrama komşunun o günkü yerleşim kümesi), kendi hat
    duvarı ve delik engelleri (sahnedeki kabile/devletsiz noktalar) ile değişir — üçü de anahtarda.
    `g` verilirse (devlet anahtarı) engel YEREL özetle girer (`_engel_yerel_oz`); verilmezse (kesit
    anahtarı) küresel özetle — kesit bütün dünyayı kapsar.
    DOLGU-PAYLASIM-1130: `adaylar` = [(kim_j, gövde_j)] — paylaşımda talebi okunan adaylar. Adayın
    talebi KENDİ duvarına ve KENDİ deliklerindeki engel noktalarına bağlı ⇒ ikisi de anahtara girer."""
    izg, dv, en = _CTX.get("izgara"), _CTX.get("duvar"), _CTX.get("engel")
    iz = ""
    if izg is not None:
        d_oz = izg.get("devlet_oz") or {}
        iz = izg.get("grid_oz", "") + ":" + ",".join(
            "%s=%s" % (d, d_oz.get(d, "-")) for d in sorted(set(adlar) | {kim}))
    du = _oz(dv.get(kim)) if dv and dv.get(kim) is not None else "-"
    if g is not None:
        eo = _engel_yerel_oz(g)
    else:
        eo = _engel_kuresel_oz(en)
    ad = ""
    if adaylar:
        ad = "|ad:" + ",".join(
            "%s=%s/%s" % (kj, _oz(dv[kj]) if dv and dv.get(kj) is not None else "-", _engel_yerel_oz(gj))
            for kj, gj in adaylar)
    return "ctx|%s|%s|%s%s" % (iz, du, eo, ad)


def _yerel_baglam(kara_oz, r_km):
    """Gövde özetiyle anahtarlı süreç içi ezberler (bölge · çift yakınlığı · çift kesişimi) ham
    talebe bağlıdır; ham talep de KARA ve YARIÇAPIN fonksiyonudur. İkisinden biri değişirse (aynı
    süreçte ikinci bir bant, başka bir kara maskesi) o ezberler BAYATTIR ⇒ boşaltılır. `_TALEP_ONB`
    de aynı sebeple: anahtarı aralık indeksidir, yarıçapı taşımaz."""
    bag = (kara_oz, "%.4f" % r_km)
    if _YEREL_BAGLAM[0] != bag:
        _YEREL_BAGLAM[0] = bag
        _BOLGE_ONB.clear()
        _CIFT_G.clear()
        _CIFT_T.clear()
        _TALEP_ONB.clear()
        del _TALEP_SIRA[:]


# ═══════════════════════════════════════════════════════════════════════════
# DOLGU-YEREL-1127 — süreç içi devlet ezberi (LRU)
# ═══════════════════════════════════════════════════════════════════════════
# Devlet sonucu isabet etse bile her kesitte SQLite'tan okunup `pickle.loads` ediliyordu
# (kesit başına ~350 okuma). Anahtar içerik adresli olduğu için aynı anahtarın sonucu aynıdır;
# bellekte tutulan son `_DEVLET_TAVAN` sonuç diske hiç gitmeden döner. Yalnız hız; sonucu etkilemez.
from collections import OrderedDict as _OD      # noqa: E402
_DEVLET_ONB = _OD()
# ⚠️ Ayar adları BİLEREK `MOTOR_` ile başlamıyor: `uret_petek.py` işletim listesinde olmayan her
#    `MOTOR_*` değişkenini önbellek tuzuna katar (:655) ⇒ bu düğmelerden biri verilseydi A'nın
#    bütün önbelleği ıskalardı. Bunlar yalnız hız/görünürlük düğmesidir, sonucu etkilemez.
_DEVLET_TAVAN = int(os.environ.get("DOLGU_DEVLET_ONB", "6000"))
_IZ_SN = float(os.environ.get("DOLGU_IZ_SN", "20") or "20")
ILERLEME = {"devlet_hesap": 0, "devlet_bellek": 0, "devlet_disk": 0,
            "kapanis_hesap": 0, "kapanis_miras": 0, "kapanis_disk": 0, "kesit_disk": 0}
# Gövde başına bir kez kurulan yardımcılar ve ÇİFT bazlı komşuluk ezberi (içerik özetiyle anahtarlı):
# bir gövdenin ham talebi yalnız o gövdenin fonksiyonudur ⇒ (gövde_i, gövde_j) çiftinin yakınlık ve
# kesişim cevabı ikisi de değişmedikçe aynıdır. Kesitten kesite çiftlerin çoğu değişmez; gerçek
# geometri sorgusu yalnız YENİ çift için yapılır.
_DELIK_ONB = _OD()              # gövde özeti → deliklerin (hazırlanmış) birleşimi | None (LRU, `_DELIK_TAVAN`)
# BELLEK-TEKIL-1130: eskiden 20.000 hazırlanmış geometriye kadar büyüyüp topluca boşalıyordu (kusur
# tablosu satır 31'in aday kaynaklarından); bir kesitte ~350 gövde canlı ⇒ LRU 2.400 yeter. Yalnız hız.
_DELIK_TAVAN = int(os.environ.get("DOLGU_DELIK_ONB", "2400"))
_ENGEL_NOKTA = [None, None, None]
_ENGEL_KURESEL = [None, None]
_YEREL_BAGLAM = [None]
_BOLGE_ONB = _OD()              # gövde özeti → bölge (ham ∪ delikler), hazırlanmış
# bir kesitte ~350 gövde canlıdır; `_TALEP_TAVAN` ile aynı mertebe. Ad BİLEREK `DOLGU_` (bkz. `_DEVLET_TAVAN`
# notu). 29.11.2026: çok işçide (6 × 1200 hazırlanmış bölge + 1200 kapanış) bellek 1,5–2 saatte makineyi
# dolduruyordu ⇒ tavan ortamdan ayarlanır. Yalnız hız/bellek; sonucu ve tuzu etkilemez.
_BOLGE_TAVAN = int(os.environ.get("DOLGU_BOLGE_ONB", "1200"))
_CIFT_G = {}                    # (özet_i, özet_j) → gövde_j bölge_i'ye TEMAS içinde mi
_CIFT_T = {}                    # (özet_a, özet_b) sıralı → ham_a ∩ ham_b ≠ ∅ mi
# BELLEK-TEKIL-1130: çift ezberlerinin tavanı ortamdan ayarlanır (iki sözlük × 3 M girdi ≈ 0,5-1 GB/işçi
# [HESAP: girdi başına ~100-160 B]; kusur tablosu satır 31'in aday kaynağı). Yalnız hız; sonucu etkilemez.
_CIFT_TAVAN = int(os.environ.get("DOLGU_CIFT_ONB", "400000"))


def _yol_devlet(govdeler, ham, rapor, kara_oz, r_km, g_agac, g_liste):
    """Her devletin dolgu parçalarını AYRI AYRI ve önbellekli üretir."""
    n = len(govdeler)
    ham_var = [i for i in range(n)
               if not ham[i].is_empty
               or (DELIK_KURALI and _delik_birlesim(govdeler[i][1]) is not None)]
    if not ham_var:
        return [], []              # (eski kod `[]` döndürüyordu ⇒ çağıranın ikili açılımı ValueError verirdi)

    # 🔴 DOLGU-YEREL-1127 — KOMŞULUK SINIR KUTUSUYLA DEĞİL, GERÇEK YAKINLIKLA.
    #    ÖLÇÜLEN KUSUR (Koşu 40, `denetim/KOSU-SORUSTURMA-1127.md` §2.4-N1): yüklemsiz
    #    `STRtree.query` kutu kesişimi verir; dünyaya yayılmış gövdelerin (1760: ispanya 234°×88°,
    #    ingiltere 206°×77°) kutusuna dünyanın çoğu girer. Sonuç: kesit başına ortalama 2,7 gövde
    #    değişirken 50,7 devlet yeniden hesaplandı; tek hesabı ingiltere 458 sn, fransa 347 sn.
    #    Ⓑ 183 saatte yarıya gelebildi.
    # ⇒ B_i = bölge_i'ye `TEMAS` kadar yakın gövdeler; bölge_i = ham_i ∪ g_i'nin delikleri.
    #    NİÇİN YETER — `_devlet_hesap`ın gövde okuyan DÖRT yeri de bu kümenin içinde kalır:
    #      ① engel = t ∩ B · t − B       → yalnız ham_i'ye DEĞEN gövde bir şey katar (t ⊆ ham_i)
    #      ② `_delik_talebi(g, B)`        → yalnız g_i'nin bir deliğine değen gövde (delik ⊆ bölge_i)
    #      ③ `yakin(p)` → `_cins` ağzı    → p ⊆ bölge_i; ağız = p.sınırı − tampon(TEMAS) ⇒ p'ye TEMAS'tan
    #      ④ `_koridor_kirp(p2, yakin)`     uzak gövdenin tamponu p'nin sınırına HİÇ değmez
    #    Kutuya değip bölgeye TEMAS'tan uzak kalan gövde bu dördünün hiçbirine bir şey katamaz.
    #    Talep komşuluğu da aynı: `_devlet_hesap` yalnız t_i ∩ ham_j ≠ ∅ olanı kullanır (t_i ⊆ ham_i).
    # ⚠️ Sorgu düşerse ESKİ davranışa (kutu) dönülür ve sayılır — eksik komşu sessizce yanlış
    #    dolgu üretir, fazla komşu yalnız yavaşlatır.
    ozl = [_oz(g) for _k, g in govdeler]

    def _bolge(i):
        z = _BOLGE_ONB.get(ozl[i])
        if z is not None:
            _BOLGE_ONB.move_to_end(ozl[i])
            return z
        dl = _delikler(govdeler[i][1])
        z = ham[i] if not dl else _temiz(unary_union([ham[i]] + dl))
        shapely.prepare(z)
        _BOLGE_ONB[ozl[i]] = z
        while len(_BOLGE_ONB) > _BOLGE_TAVAN:
            _BOLGE_ONB.popitem(last=False)
        return z

    def komsu_govde(i):
        """bölge_i'ye `TEMAS` kadar yakın gövdeler (kendisi hariç) — B_i'nin indeksleri.
        Aday = kutusu (TEMAS payıyla) değenler; gerçek yakınlık çift ezberinden ya da bir kez ölçülerek."""
        try:
            z = _bolge(i)
            x0, y0, x1, y1 = z.bounds
            out = []
            for q in g_agac.query(box(x0 - TEMAS, y0 - TEMAS, x1 + TEMAS, y1 + TEMAS)):
                q = int(q)
                if q == i:
                    continue
                ck = (ozl[i], ozl[q])
                v = _CIFT_G.get(ck)
                if v is None:
                    v = bool(shapely.dwithin(z, g_liste[q], TEMAS))
                    if len(_CIFT_G) > _CIFT_TAVAN:
                        _CIFT_G.clear()
                    _CIFT_G[ck] = v
                if v:
                    out.append(q)
            return sorted(out)
        except Exception:
            _yut("yerel:govde_sorgu (kutu komşuluğuna düştü)")
            try:
                ix = [int(q) for q in g_agac.query(ham[i])]
            except Exception:
                ix = list(range(n))
            return sorted(q for q in ix if q != i)

    # DOLGU-PAYLASIM-1130: talep komşuluğu BÖLGE ile (ham ∪ delikler) — adayın talebi delik talebini de
    # içerir; eskiden yalnız `ham` bakılıyordu ve delik talebi komşuya GÖRÜNMÜYORDU (LAB 1800 vakası).
    # Bağıntı simetrik (j ∈ aday(i) ⇔ i ∈ aday(j)) — iki tarafın aynı aday kümesini görmesinin şartı.
    b_liste = [_bolge(i) for i in ham_var]
    b_agac = STRtree(b_liste)

    def komsu_talep(i):
        """`bölge_i` ile GERÇEKTEN kesişen öteki bölgeler (çift ezberli) — paylaşım adayları."""
        try:
            out = []
            zi = _bolge(i)
            for q in b_agac.query(zi):
                j = ham_var[int(q)]
                if j == i:
                    continue
                ck = (ozl[i], ozl[j]) if ozl[i] <= ozl[j] else (ozl[j], ozl[i])
                v = _CIFT_T.get(ck)
                if v is None:
                    v = bool(shapely.intersects(zi, _bolge(j)))
                    if len(_CIFT_T) > _CIFT_TAVAN:
                        _CIFT_T.clear()
                    _CIFT_T[ck] = v
                if v:
                    out.append(j)
            return sorted(out)
        except Exception:
            _yut("yerel:talep_sorgu (kutu komşuluğuna düştü)")
            try:
                ix = [int(q) for q in b_agac.query(_bolge(i))]
            except Exception:
                ix = list(range(len(ham_var)))
            return sorted(ham_var[int(q)] for q in ix if ham_var[int(q)] != i)

    def delik_engel(j):
        """j'nin deliklerine değen öteki gövdeler — j'nin delik talebinin okuduğu gövdeler (anahtara girer)."""
        du = _delik_birlesim(govdeler[j][1])
        if du is None:
            return []
        try:
            return [int(q) for q in g_agac.query(du, predicate="intersects") if int(q) != j]
        except Exception:
            _yut("yerel:delik_engel (bütün gövdeler)")
            return [q for q in range(n) if q != j]

    parcalar = []
    anlar = []                  # kesit kaydı parçaları değil, bu anahtarları saklar (bkz. `_kesit_coz`)
    for i in ham_var:
        kim, g = govdeler[i]
        kb = komsu_govde(i)
        kt = komsu_talep(i)
        # ── ANAHTAR: kendisi + 1 SIÇRAMA komşuluğu (gövde ∪ talep) ──────
        # Kapsam TAM: yukarıdaki ①/② cebirine göre hesaba giren her gövde
        # bu iki kümededir. Dar tutulursa sessizce bayat sonuç doğar.
        # DOLGU-PAYLASIM-1130: + adayların deliklerine değen gövdeler (adayın delik talebi onları okur)
        _ek = set()
        for j in kt:
            _ek.update(delik_engel(j))
        _cevre = sorted((set(kb) | set(kt) | _ek) - {i})
        an = _ONB.anahtar(
            "dolgu2_devlet", kara_oz, "%.4f" % r_km,
            "%s=%s" % (kim, _oz(g)),
            "|".join("%s=%s" % (govdeler[j][0], _oz(govdeler[j][1]))
                     for j in _cevre),
            _ctx_oz(kim, [govdeler[j][0] for j in _cevre], g, [govdeler[j] for j in kt]))
        anlar.append(an)
        deger = None if _AKTIF.get("onb_atla") else _DEVLET_ONB.get(an)
        if _AKTIF.get("onb_atla"):
            var = False                     # DOLGU-HAYALET-1204: çakışmalı kesit — ezber/önbellek okunmaz
        elif deger is not None:
            _DEVLET_ONB.move_to_end(an)
            ILERLEME["devlet_bellek"] += 1
            var = True
        else:
            var, deger = _ONB.oku("dolgu2_devlet", an)
            if var:
                ILERLEME["devlet_disk"] += 1
        if var:
            _DEVLET_ONB[an] = deger
            while len(_DEVLET_ONB) > _DEVLET_TAVAN:
                _DEVLET_ONB.popitem(last=False)
            ps, eng, km2t, kes = deger
            parcalar.extend(ps)
            rapor["engellendi"].extend(eng)
            rapor["talep_km2"] += km2t
            SAYAC["duvar_kesilen_km2"] += kes
            continue

        _t0, _c0, _k0 = time.time(), rapor["sn_cekisme"], rapor["sn_cins"]
        ILERLEME["devlet_hesap"] += 1
        try:
            ps, eng, km2t, kes = _devlet_hesap(i, kim, g, ham, govdeler, kb, kt,
                                               g_liste, rapor, g_agac)
        except Exception as e:
            # DOLGU-HATA-1203: bu devletin bu kesitteki dolgusu YOK sayılır; ezbere/önbelleğe YAZILMAZ
            # (kesit kaydı da yazılmaz ⇒ son geçiş yeniden dener ve hatayı yine sayar).
            _hata("devlet", kim, e)
            continue
        # YAVAŞ DEVLET SESSİZ KALMAZ (kapanıştaki `[yavas]` satırının eşi): `DOLGU_IZ_SN` saniyeyi aşan
        # her devlet hesabı adıyla, komşu sayısıyla ve sürenin dökümüyle basılır. Varsayılan 20 sn.
        if time.time() - _t0 >= _IZ_SN:
            print("      [yavas] %-28s %.1f sn (devlet: çekişme %.1f · cins %.1f · kalan %.1f) · komşu "
                  "gövde %d · talep %d · parça %d" % (
                      kim, time.time() - _t0, rapor["sn_cekisme"] - _c0, rapor["sn_cins"] - _k0,
                      (time.time() - _t0) - (rapor["sn_cekisme"] - _c0) - (rapor["sn_cins"] - _k0),
                      len(kb), len(kt), len(ps)), flush=True)
        # KANONİK SIRA: çıkarılan komşu kümesi daraldığı için GEOS'un parça sırası değişebilir;
        # çıktı sırası (dolayısıyla havuz indeksleri) komşu kümesine değil İÇERİĞE bağlı olsun.
        ps.sort(key=lambda d: (d["cins"], d["g"].bounds, shapely.to_wkb(d["g"], output_dimension=2)))
        _DEVLET_ONB[an] = (ps, eng, km2t, kes)
        while len(_DEVLET_ONB) > _DEVLET_TAVAN:
            _DEVLET_ONB.popitem(last=False)
        SAYAC["duvar_kesilen_km2"] += kes
        if os.environ.get("MOTOR_DOLGU_IZ") == "1":
            import psutil
            print("      [devlet] %-30s %6.1f sn · komşu gövde %3d talep %3d · "
                  "RSS %.1f GB" % (kim, time.time() - _t0, len(kb), len(kt),
                                   psutil.Process().memory_info().rss / 2**30),
                  flush=True)
        _ONB.yaz("dolgu2_devlet", an, (ps, eng, km2t, kes))
        parcalar.extend(ps)
        rapor["engellendi"].extend(eng)
        rapor["talep_km2"] += km2t
    return parcalar, anlar


def _kesit_coz(deger):
    """Kesit kaydını (parçalar, rapor) ikilisine açar; açılamazsa None (çağıran yeniden hesaplar).

    Kayıt `("ref-1", [devlet anahtarı…], rapor)` biçimindedir: parçalar `dolgu2_devlet` kayıtlarında
    ZATEN durur, kesit yalnız onlara işaret eder. Eskiden her kesit bütün parçalarını ikinci kez
    saklıyordu (ölçüldü, Koşu 40: kayıt başına 0,8–1,2 MB; 4.000+ kesitte ~4 GB mükerrer yazı ve her
    okumada ~1.600 geometrinin yeniden kurulması). İşaret edilen devlet sonuçları süreç içi ezberde
    durduğu için art arda kesitler AYNI parça nesnelerini paylaşır.
    `("butun" yolu eski ikili biçimi yazar; o da aynen döner.)`"""
    if isinstance(deger, tuple) and len(deger) == 2:
        return deger
    if not (isinstance(deger, tuple) and len(deger) == 3 and deger[0] == "ref-1"):
        return None
    _et, anlar, rapor = deger
    parcalar = []
    for an in anlar:
        v = _DEVLET_ONB.get(an)
        if v is not None:
            _DEVLET_ONB.move_to_end(an)
        else:
            var, v = _ONB.oku("dolgu2_devlet", an)
            if not var:
                return None
            _DEVLET_ONB[an] = v
            while len(_DEVLET_ONB) > _DEVLET_TAVAN:
                _DEVLET_ONB.popitem(last=False)
        parcalar.extend(v[0])
    return parcalar, rapor


def _devlet_hesap(i, kim, g, ham, govdeler, kb, kt, g_liste, rapor, g_agac=None):
    """TEK devletin parçaları. Okuduğu gövdeler: `kb` · `kt` · `kt`nin deliklerine değenler (anahtar üçünü taşır).

    DOLGU-PAYLASIM-1130 — ÇEKİŞMELİ TOPRAK HÜCRE BAŞINA BİR KEZ BÖLÜNÜR.
    KUSUR (ölçüldü, LAB 30.11: 2.514 nokta n·(n−1)/2 kuralına uydu): toprak devlet ÇİFTİ başına bölünüyordu
    (`t_i ∩ ham_j` için ayrı `_paylas`); n devletin istediği nokta n(n−1)/2 kez boyanıyordu (candar +
    candar + osmanli). Duvar paylaşımdan SONRA kesiliyordu (kazanan duvar yüzünden kaybedince hücre boş
    kalıyordu); delik talebi komşunun gördüğü `ham`da yoktu (iki taraf da boyuyordu).
    ÇARE:
      ① Kendi talebim t = (ham − B) ∪ delik talebi − KENDİ DUVARIM (duvar artık bölmeden ÖNCE).
      ② Her adayın talebi c_j = (ham_j ∪ delik_j) − duvar_j. (t içinde bir nokta ham_j'deyse j'nin
         gerçek talebindedir: o noktaya değen her gövde B_i'de olduğu için B_j de onu dışlamaz.)
      ③ t, aday kümesine göre YÜZLERE ayrılır (her yüzde her nokta aynı adaylar tarafından istenir).
      ④ Adaysız yüz bana (özel); adaylı yüz `_paylas_hucre` ile — kural yalnız hücreye ve aday
         kümesine bağlı ⇒ yüzü hangi aday hesaplarsa hesaplasın AYNI hücre AYNI devlete gider:
         boşluk da bindirme de yok. Ben yalnız kendi payımı yazarım.
      ⑤ Sadeleştirmeden sonra duvar BİR KEZ DAHA çıkarılır (KUSUR: 28.11 koşusunda 491 parça / 15.164 km²
         duvarı aştı; sadeleştirme 0,01° parçayı hattın öte yakasına taşırıyordu)."""
    t = ham[i]
    eng_liste = []
    # B_i — ham talebin her bileşenine YALNIZ ona değen komşu gövdeler çıkarılır (kıta boyu
    # tek `unary_union(B)` + tüm kıta `difference` yerine bileşen ölçeğinde, matematiksel eşdeğer).
    if kb and not t.is_empty:
        _kb_gs = [g_liste[j] for j in kb]
        _kb_agac = STRtree(_kb_gs)
        _t_kalan, _eng_parca = [], []
        for _hp in _parcalar(t):
            try:
                _hx = _kb_agac.query(_hp, predicate="intersects")
            except Exception:
                _hx = list(range(len(_kb_gs)))
            if len(_hx) == 0:
                _t_kalan.append(_hp)
                continue
            try:
                _bl = _kb_gs[int(_hx[0])] if len(_hx) == 1 else _temiz(unary_union([_kb_gs[int(q)] for q in _hx]))
                _e = _temiz(_hp.intersection(_bl))
                if not _e.is_empty:
                    _eng_parca.append(_e)
                _d = _temiz(_hp.difference(_bl))
                if not _d.is_empty:
                    _t_kalan.append(_d)
            except Exception:
                _yut("devlet:B_fark (bileşen aynen kaldı)")
                _t_kalan.append(_hp)
        if _eng_parca:
            _eng_km2 = sum(_km2(e) for e in _eng_parca)
            if _eng_km2 >= ESIK_KM2:
                eng_liste.append((kim, round(_eng_km2, 1)))
        t = _poli(unary_union(_t_kalan)) if _t_kalan else Polygon()
    # MOTOR-YAMA-5GUN-B-1118 (karar 8): devlet içi delik BOYUTTAN BAĞIMSIZ kapanır. Kapanış (`_talep`)
    # yalnız ≤2r (≈403 km) boşluğu kapatır; gövdenin kendi iç halkası (delik) ondan büyükse açık
    # kalırdı. Şart: delikte başka devlet gövdesi (B) ve sahnede kabile/devletsiz yerleşim YOK.
    def _engel_govde(h, haric):
        """`h`ye değen öteki gövdelerin birleşimi (`haric` dışında) — delik talebinin engeli."""
        if g_agac is None:
            return _temiz(unary_union([g_liste[j] for j in kb])) if (haric == i and kb) else Polygon()
        ix = [int(q) for q in g_agac.query(h, predicate="intersects") if int(q) != haric]
        return _temiz(unary_union([g_liste[q] for q in ix])) if ix else Polygon()

    # _ADAY_DELIK kesit başına (hem kendi i hem aday j için ortak ezber)
    if _ADAY_DELIK.get("agac") is not g_agac:
        _ADAY_DELIK.clear()
        _ADAY_DELIK["agac"] = g_agac
    if DELIK_KURALI:
        _dl = _ADAY_DELIK.get(i) if g_agac is not None else None
        if _dl is None:
            _dl = _delik_talebi(g, lambda h: _engel_govde(h, i), sayac=True)
            if g_agac is not None:
                _ADAY_DELIK[i] = _dl
        elif not _dl.is_empty:
            SAYAC["delik_n"] += 1
            SAYAC["delik_km2"] += _km2(_dl)
        if not _dl.is_empty:
            t = _temiz(unary_union([t, _dl])) if not t.is_empty else _dl
    # ① KENDİ DUVARIM — bölmeden ÖNCE (sonra kesilseydi kazandığım hücre boş kalırdı)
    _duvar = _CTX.get("duvar") or {}
    _dv = _duvar.get(kim)
    _kesilen = 0.0
    if _dv is not None and not _dv.is_empty and not t.is_empty:
        try:
            if t.intersects(_dv):
                _t2 = _poli(t.difference(_dv))
                _kesilen = max(0.0, _km2(t) - _km2(_t2))
                t = _t2
        except Exception:
            _yut("duvar:talep (duvarsız devam)")
    t = _poli(t)
    if t.is_empty:
        return [], eng_liste, 0.0, _kesilen
    km2t = _km2(t)

    # ── ② ADAY TALEPLERİ · ③ YÜZLER ───────────────────────────────────
    _sn = time.time()
    iddia = []
    # DOLGU-HIZ-1202 — adayın delik talebi kesit başına bir kez hesaplanır (yukarıda başlatıldı).
    for j in kt:
        kj, gj = govdeler[j]
        c = ham[j]
        if DELIK_KURALI and _delik_birlesim(gj) is not None:
            dj = _ADAY_DELIK.get(j) if g_agac is not None else None   # ağaçsız çağrıda ezber yok (kesit kimliği yok)
            if dj is None:
                try:
                    dj = _delik_talebi(gj, lambda h, _j=j: _engel_govde(h, _j))
                except Exception:
                    _yut("paylasim:aday_delik (deliksiz)")
                    dj = Polygon()
                _ADAY_DELIK[j] = dj
            if not dj.is_empty:
                c = _temiz(unary_union([c, dj])) if not c.is_empty else dj
        dvj = _duvar.get(kj)
        try:
            if dvj is not None and not dvj.is_empty and not c.is_empty and c.intersects(dvj):
                c = _poli(c.difference(dvj))
            else:
                c = _poli(c)
            if c.is_empty or not c.intersects(t):
                continue
        except Exception:
            _yut("paylasim:aday_talep (aday atlandı)")
            continue
        iddia.append((j, c))
    # BİLEŞEN ÖLÇEĞİNDE YÜZ BÖLME (9 Aralık 2026):
    # ① ESIK_KM2 altındaki (200 km², emniyet paylı 195 km²) `t` bileşenleri ve bölünmüş alt yüzler
    #    çıktı eşiğinden (satır 1393: `_km2(p) < ESIK_KM2`) ASLA geçemez ⇒ yüz bölme ve `_paylas_hucre`
    #    bu binlerce küçük kırıntı için HİÇ çağrılmaz (Rusya'da 4.475 → ~90 çağrı, 10x+ hız).
    # ② Her `t` bileşeni yalnız kendisine değen aday poligon bileşenleriyle bölünür (kırpma YOK).
    # ③ `_dis_ince`/`_dis_sade` (ağız dış sınırı) tüm kıta `t` için değil YALNIZ bölünen bileşenin
    #    kendi dış sınırı için kurulur (Rusya'da 2,85 sn + 1,62 sn → <0,05 sn).
    _esik_on = max(0.0, ESIK_KM2 * 0.85)
    _t_buyuk = [tp for tp in _parcalar(t) if _km2(tp) >= _esik_on]
    yuz = []        # [(G, S, ana_tp_veya_None)] — ana_tp yalnız bölünmüş bileşenlerde dolu
    if not _t_buyuk:
        pass
    elif not iddia:
        yuz = [(tp, (), None) for tp in _t_buyuk]
    else:
        _c_parca = []
        for j, c in iddia:
            _cps = _parcalar(c)
            if _cps:
                _c_parca.append((j, _cps, STRtree(_cps)))
        for _tp in _t_buyuk:
            _yerel_id = []
            for j, _cps, _cag in _c_parca:
                _ixc = _cag.query(_tp, predicate="intersects")
                if len(_ixc) == 0:
                    continue
                _cl = _cps[int(_ixc[0])] if len(_ixc) == 1 else MultiPolygon([_cps[int(q)] for q in _ixc])
                _yerel_id.append((j, _cl))
            if not _yerel_id:
                yuz.append((_tp, (), None))
                continue
            _py = [(_tp, ())]
            _bolundu = False
            for j, _cl in _yerel_id:
                yeni = []
                for G, S in _py:
                    try:
                        if not G.intersects(_cl):
                            yeni.append((G, S))
                            continue
                        ic, dis = _poli(G.intersection(_cl)), _poli(G.difference(_cl))
                        # GEOS hayalet sigortası (Claude 003 §4A özdeşliği): G = (G∩c) ⊔ (G\c)
                        # alan korunumu; bozulursa (hayalet taşma/kayıp) grid_size=1e-9 ile onarılır.
                        _tol_g = 1e-8 + 1e-10 * G.area
                        if abs(G.area - ic.area - dis.area) > _tol_g:
                            _ic2 = _poli(shapely.intersection(G, _cl, grid_size=1e-9))
                            _dis2 = _poli(shapely.difference(G, _cl, grid_size=1e-9))
                            if abs(G.area - _ic2.area - _dis2.area) < abs(G.area - ic.area - dis.area):
                                _r0 = _AKTIF.get("rapor")
                                if _r0 is not None:
                                    _r0["hayalet_n"] = _r0.get("hayalet_n", 0) + 1
                                    _r0["hayalet_km2"] = _r0.get("hayalet_km2", 0.0) + abs(_km2(ic) - _km2(_ic2))
                                ic, dis = _ic2, _dis2
                            if abs(G.area - ic.area - dis.area) > _tol_g:
                                # Sessiz kalmaz: onarım tutmadıysa yutulan hata sayılır (kesit önbelleğe yazılmaz).
                                _yut("paylasim:yuz_hayalet (onarılamadı)")
                    except Exception:
                        _yut("paylasim:yuz (aday bu yüzde atlandı)")
                        yeni.append((G, S))
                        continue
                    if not ic.is_empty and ic.area > _YUZ_TOL:
                        _bolundu = True
                        if _km2(ic) >= _esik_on:
                            yeni.append((ic, S + (j,)))
                    if not dis.is_empty and dis.area > _YUZ_TOL and _km2(dis) >= _esik_on:
                        yeni.append((dis, S))
                _py = yeni
            _ana = _tp if _bolundu else None
            for G, S in _py:
                yuz.append((G, S, _ana))
    # ── ④ BÖLME ──────────────────────────────────────────────────────
    atamalar = []
    for G, S, _ana in yuz:
        if not S:
            atamalar.append((G, None, _ana))
            continue
        rapor["cekismeli_km2"] += _km2(G)
        try:
            pay = _paylas_hucre(G, sorted((i,) + S), govdeler)
        except Exception:
            _yut("paylasim:hucre (bu yüz yazılmadı)")
            continue
        par = pay.get(i)
        if par is not None and not par.is_empty:
            atamalar.append((par, "paylasim", None))
    rapor["sn_cekisme"] += time.time() - _sn
    _dis_onb = {}

    def _dis_sinirlar(ana_tp):
        if ana_tp is None:
            return None, None
        _k = id(ana_tp)
        _v = _dis_onb.get(_k)
        if _v is None:
            try:
                _ts = ana_tp.boundary
                _v = (_ts.buffer(1e-7), _ts.buffer(1.5 * SADE_TOL))
            except Exception:
                _yut("cins:dis_sinir (eski ağız tanımı)")
                _v = (None, None)
            _dis_onb[_k] = _v
        return _v

    # ── CİNS ──────────────────────────────────────────────────────────
    _sn = time.time()
    # Parça ölçeğinde yerel tampon (9 Aralık 2026): `_agiz(p, a_tampon)` yalnız `p.boundary`nin
    # TEMAS (0,02°) çevresini okur. Tüm kıtayı (Rusya/SSCB/Kanada) her parça için tamponlamak yerine
    # yalnız `p`nin kutusu ± 2,5·TEMAS içine düşen A gövde kesimleri kırpılıp tamponlanır — aynı ağız,
    # 50–200x hızlı.
    _yerel_parcalar = _parcalar(g) + [pp for j in kb for pp in _parcalar(g_liste[j])]
    _yerel_agac = STRtree(_yerel_parcalar) if _yerel_parcalar else None

    def yakin_ham(p):
        """`p`nin kutusu ± 2,5·TEMAS içindeki A gövde kesimlerinin (kendi gövdesi dahil) birleşimi, tamponsuz."""
        if _yerel_agac is None:
            return Polygon()
        px0, py0, px1, py1 = p.bounds
        pay = 2.5 * TEMAS
        kutu = box(px0 - pay, py0 - pay, px1 + pay, py1 + pay)
        try:
            ix = _yerel_agac.query(kutu, predicate="intersects")
        except Exception:
            ix = list(range(len(_yerel_parcalar)))
        if len(ix) == 0:
            return Polygon()
        par = []
        for q in ix:
            gp = _yerel_parcalar[int(q)]
            try:
                ck = gp.intersection(kutu)
                if not ck.is_empty:
                    par.append(ck)
            except Exception:
                par.append(gp)
        if not par:
            return Polygon()
        try:
            return unary_union(par)
        except Exception:
            return g.intersection(kutu)

    def yakin(p):
        """`p`nin sınırına TEMAS içinde değebilecek A gövdelerinin yerel tamponu."""
        u = yakin_ham(p)
        if u.is_empty:
            return Polygon()
        try:
            return _temiz(u.buffer(TEMAS))
        except Exception:
            return _temiz(g.buffer(TEMAS))

    ps = []
    # MOTOR-YAMA-5GUN-B-1118 (karar 7): antlaşma hattı (C/D/E/F) DUVARDIR — bu devletin dolgusu hattın
    # KARŞI yakasına geçmez. DOLGU-PAYLASIM-1130: duvar talepten bölmeden ÖNCE çıkarıldı (①); burada
    # yalnız sadeleştirmenin geri taşırdığı kısım yeniden kesilir (⑤).
    for alan, zorla, _ana_tp in atamalar:
        _dis_ince, _dis_sade = _dis_sinirlar(_ana_tp) if zorla is None else (None, None)
        for p in _parcalar(alan):
            if _km2(p) < ESIK_KM2:
                continue
            # DOLGU-YEREL-1127: sadeleştirme halkanın BAŞLANGIÇ KÖŞESİNE duyarlıdır (Douglas-Peucker
            # oradan demirler) ve o köşe, çıkarılan komşu kümesinin bileşimine göre değişir — aynı
            # geometri, farklı köşe sırası, ~1 km'lik farklı kırıntı (ölçüldü: 0800 kesiti, silla).
            # Önce KANONİK biçime getirilir ki sonuç yalnız geometriye bağlı olsun.
            p2 = _temiz((shapely.normalize(p) if KANONIK else p).simplify(
                SADE_TOL, preserve_topology=True))
            if p2.is_empty:
                continue
            if _dv is not None and not _dv.is_empty:            # ⑤ sadeleştirme taşırdıysa
                try:
                    if p2.intersects(_dv):
                        p2 = _poli(p2.difference(_dv))
                except Exception:
                    _yut("duvar:sade_sonrasi (kesilmedi)")
                if p2.is_empty or _km2(p2) < ESIK_KM2:
                    continue
            if GOVDE_KIRP:                                      # ⑥ sadeleştirme A gövdesine taşırdıysa
                try:
                    _ga = yakin_ham(p)
                    if not _ga.is_empty and p2.intersects(_ga):
                        p2 = _poli(p2.difference(_ga))
                except Exception:
                    _yut("govde:sade_sonrasi (kesilmedi)")
                if p2.is_empty or _km2(p2) < ESIK_KM2:
                    continue
            # DOLGU-PAYLASIM-1130: talep paylaşım yüzlerine bölündüyse ağız yalnız talebin DIŞ sınırında
            # aranır (bkz. `_agiz`); çekişmesizse None ⇒ eski davranış.
            c = zorla or _cins(p, g, yakin(p), _dis_ince)
            if c == "koridor" and KORIDOR_KURALI:
                # (c) girinti en çok ağız genişliği kadar derin KALABİLİR:
                # ağıza o kadar yakın kesim boş bırakılır, derindeki doldurulur.
                p2 = _koridor_kirp(p2, yakin(p), _dis_sade)
                if p2.is_empty or _km2(p2) < ESIK_KM2:
                    continue
            rapor["yazilan_km2"] += _km2(p2)
            ps.append({"kim": kim, "cins": c, "g": p2})
    rapor["sn_cins"] += time.time() - _sn
    return ps, eng_liste, km2t, _kesilen


def _delik_talebi(g, engel_govde, sayac=False):
    """`g`nin iç halkaları (delikleri) — boyutu SORULMAZ. Atlanan delik: içinde başka devlet gövdesi
    (`engel_govde(h)` = deliğe değen öteki gövdelerin birleşimi, kesişim alanı ≥ ESIK_KM2) ya da
    sahnede kabile/devletsiz yerleşim (`_CTX["engel"]`) olan. Kara maskesi uygulanır (göl/deniz
    deliği dolmaz); `g`nin kendisi çıkarılır.
    DOLGU-PAYLASIM-1130: engel artık deliğin KENDİSİNE değen gövdelerden kurulur (eskiden devletin
    bütün komşu birleşimi B; aynı kesişim alanı) ⇒ aday devletin delik talebi de aynı işlevle,
    aynı girdiyle hesaplanır. ESIK altı gövde deliği engellemez ama talepten ÇIKARILIR (dolgu A'yı
    örtmez). `sayac`: yalnız devletin KENDİ hesabı sayar (aday hesabı aynı deliği ikinci kez saymasın)."""
    adaylar, cik = [], []
    engel = _CTX.get("engel")
    for p in _parcalar(g):
        for r in p.interiors:
            try:
                h = _temiz(Polygon(r))
            except Exception:
                _yut("delik:halka (atlandı)")
                continue
            if h.is_empty:
                continue
            try:
                Bh = engel_govde(h)
            except Exception:
                _yut("delik:engel_govde (delik atlandı)")
                continue
            if not Bh.is_empty:
                try:
                    if h.intersects(Bh) and _km2(_temiz(h.intersection(Bh))) >= ESIK_KM2:
                        if sayac:
                            SAYAC["delik_engelli_n"] += 1
                        continue
                except Exception:
                    _yut("delik:B_kesisim (delik atlandı)")
                    continue
                cik.append(Bh)
            if engel is not None and not engel.is_empty and h.intersects(engel):
                if sayac:
                    SAYAC["delik_engelli_n"] += 1
                continue
            adaylar.append(h)
    if not adaylar:
        return Polygon()
    try:
        d = _temiz(unary_union(adaylar))
        d = _temiz(d.difference(g))
        if cik:
            d = _temiz(d.difference(unary_union(cik)))
        if d.is_empty:
            return Polygon()
        kh, kr = _CTX.get("kara_hazir"), _CTX.get("kara")
        if kh is not None:
            d = kh.kes(d)
        elif kr is not None:
            d = _temiz(d.intersection(kr))
    except Exception:
        _yut("delik:birlesim (delikler atlandı)")
        return Polygon()
    if d.is_empty:
        return Polygon()
    if sayac:
        SAYAC["delik_n"] += 1
        SAYAC["delik_km2"] += _km2(d)
    return d


# ═══════════════════════════════════════════════════════════════════════════
# DOLGU-PAYLASIM-1130 — HÜCRE BAŞINA TEK BÖLME
# ═══════════════════════════════════════════════════════════════════════════
_YUZ_TOL = 1e-10            # derece² (~1 m²): bundan küçük yüz kayan nokta artığıdır, bölünmez
_KIRP_PAY = 0.01            # derece: aday talebi t kutusunun bu kadar dışından kırpılır (DOLGU-HIZ-1202)
_CAKISMALI_YENIDEN = os.environ.get("DOLGU_CAKISMALI_YENIDEN") == "1"   # DOLGU-HAYALET-1204 (kesit_dolgu)
_KIRP_ACIK = os.environ.get("DOLGU_ADAY_KIRP") == "1"   # varsayılan KAPALI: çıktıyı değiştirdi (02.12 HAVVA)
_ADAY_DELIK = {}            # kesit başına aday delik talebi ezberi {"agac": g_agac, j: parça} (DOLGU-HIZ-1202)
_RIO_ENV = []               # süreç başına TEK rasterio ortamı (DOLGU-HIZ-1202: defenv 23.094 kez kuruluyordu)


def _rio_ortam():
    """rasterio `ensure_env` her geometry_mask/shapes çağrısında yeni ortam kurar (HAVVA cProfile +58 sn
    payının içinde). Açık bir ortam varsa kurmaz ⇒ süreçte bir kez, `ensure_env`in kurduğu varsayılanlarla aç."""
    if not _RIO_ENV:
        import rasterio
        e = rasterio.Env.from_defaults()
        e.__enter__()
        _RIO_ENV.append(e)
_IZGARASIZ = (-180.0, -90.0, 0.05)      # sürtünme ızgarası yoksa aynı kurallı küresel ızgara
_UZAK_PAY = 12.0            # derece: en yakın gövde ölçümünde gövde pencere + bu payla kırpılır (bkz. aşağısı)
_SADE_ONB = _OD()
_SINIR_AGAC_ONB = _OD()


def _govde_sade(g):
    """En yakın gövde ölçümü için sadeleştirilmiş gövde (SADE_TOL) — yalnız gövdeye bağlı, ezberli."""
    k = _oz(g)
    v = _SADE_ONB.get(k)
    if v is not None:
        _SADE_ONB.move_to_end(k)
        return v
    v = _poli(g.simplify(SADE_TOL, preserve_topology=True))
    _SADE_ONB[k] = v
    while len(_SADE_ONB) > _BOLGE_TAVAN:
        _SADE_ONB.popitem(last=False)
    return v


def _sinir_agac(g):
    """Gövdenin sadeleştirilmiş sınır parçalarının STRtree'si (gövde başına BİR KEZ kurulur, LRU).
    Eskiden `_en_yakin_govde` her yüz çağrısında (3,3 M kez) gövdeyi kırpıp tüm LineString ve
    STRtree'yi sıfırdan kuruyordu."""
    k = _oz(g)
    v = _SINIR_AGAC_ONB.get(k)
    if v is not None:
        _SINIR_AGAC_ONB.move_to_end(k)
        return v
    import numpy as np
    gk = _govde_sade(g)
    if gk.is_empty:
        v = (gk, None)
    else:
        segs = []
        for ring in shapely.get_rings(shapely.get_parts(gk)):
            c = shapely.get_coordinates(ring)
            if len(c) >= 2:
                segs.append(shapely.linestrings(np.stack([c[:-1], c[1:]], axis=1)))
        ag = STRtree(np.concatenate(segs)) if segs else None
        shapely.prepare(gk)
        v = (gk, ag)
    _SINIR_AGAC_ONB[k] = v
    while len(_SINIR_AGAC_ONB) > _BOLGE_TAVAN:
        _SINIR_AGAC_ONB.popitem(last=False)
    return v


def _en_yakin_govde(px, py, adaylar, govdeler, kutu):
    """Her (px, py) noktası için EN YAKIN aday gövdenin indeksi (içindeyse uzaklık 0; eşitlikte
    küçük indeks). Gövde başına önbellekli sınır STRtree'si kullanır — her yüzde yeniden kırpma ve
    ağaç kurulumu YOK; >12° deliklerde bile tam uzaklık verir."""
    import numpy as np
    out = np.full(len(px), -1, dtype=np.int64)
    haz = []
    for ix in adaylar:
        gk, ag = _sinir_agac(govdeler[ix][1])
        haz.append((ix, gk, ag))
        if not gk.is_empty:
            m = (out < 0) & shapely.contains_xy(gk, px, py)
            out[m] = ix
    kalan = np.nonzero(out < 0)[0]
    if len(kalan) == 0:
        return out
    pts = shapely.points(px[kalan], py[kalan])
    en_uz = np.full(len(kalan), np.inf, dtype=np.float64)
    en_ix = np.full(len(kalan), -1, dtype=np.int64)
    for ix, _gk, ag in haz:                     # adaylar zaten artan indeks sırasındadır
        if ag is None:
            continue
        (qi, _si), dist = ag.query_nearest(pts, return_distance=True, all_matches=False)
        # Artan `ix` sırası + kesin `<` ⇒ eşit uzaklıkta küçük indeks korunur.
        daha = dist < en_uz[qi]
        if daha.any():
            q2 = qi[daha]
            en_uz[q2] = dist[daha]
            en_ix[q2] = ix
    out[kalan] = en_ix
    return out


def _paylas_hucre_tek(alan, adaylar, govdeler):
    """Tek bir (yerel) yüzü küresel ızgarada `adaylar` arasında böler."""
    import numpy as np
    import rasterio.features as rfe
    from rasterio.transform import Affine
    _rio_ortam()
    izg = _CTX.get("izgara")
    if izg is not None:
        sahip, x0, y0, ad, kimj = izg["sahip"], izg["x0"], izg["y0"], izg["adim"], izg["kim"]
        SAYAC["surtunme"] += 1
    else:
        sahip, kimj = None, {}
        x0, y0, ad = _IZGARASIZ
        SAYAC["voronoi"] += 1
    bx0, by0, bx1, by1 = alan.bounds
    i0 = int(math.floor((bx0 - x0) / ad))
    i1 = max(i0 + 1, int(math.ceil((bx1 - x0) / ad)))
    b0 = int(math.floor((by0 - y0) / ad))
    b1 = max(b0 + 1, int(math.ceil((by1 - y0) / ad)))
    nxw, nyw = i1 - i0, b1 - b0
    dok = rfe.geometry_mask([alan], out_shape=(nyw, nxw), all_touched=True, invert=True,
                            transform=Affine(ad, 0.0, x0 + i0 * ad, 0.0, -ad, y0 + b1 * ad))
    if not dok.any():
        return {}
    lab = np.full((nyw, nxw), -1, dtype=np.int32)
    kim_ix = {}
    for ix in adaylar:
        kim_ix.setdefault(govdeler[ix][0], []).append(ix)
    if sahip is not None:
        ny, nx = sahip.shape
        ra, rb, ca, cb = max(0, b0), min(ny, b1), max(0, i0), min(nx, i1)
        if ra < rb and ca < cb:
            win = np.full((nyw, nxw), -1, dtype=np.int32)
            win[(ra - b0):(rb - b0), (ca - i0):(cb - i0)] = sahip[ra:rb, ca:cb]
            win = np.flipud(win)                          # ızgara satır 0 GÜNEY → pencere satır 0 KUZEY
            u = np.unique(win)
            lut = np.array([(kim_ix[kimj.get(int(j))][0]
                             if j >= 0 and len(kim_ix.get(kimj.get(int(j)), ())) == 1 else -1)
                            for j in u], dtype=np.int32)
            lab = lut[np.searchsorted(u, win)]
    bil = dok & (lab < 0)
    _r = _AKTIF.get("rapor")
    if _r is not None:
        _ey = int(bil.sum())
        _r["yuz_n"] = _r.get("yuz_n", 0) + 1
        _r["hucre_en_yakin"] = _r.get("hucre_en_yakin", 0) + _ey
        _r["hucre_sahip"] = _r.get("hucre_sahip", 0) + int(dok.sum()) - _ey
    if bil.any():
        rr, cc = np.nonzero(bil)
        px = x0 + (i0 + cc + 0.5) * ad
        py = y0 + (b1 - rr - 0.5) * ad
        lab[rr, cc] = _en_yakin_govde(px, py, adaylar, govdeler,
                                      (x0 + i0 * ad, y0 + b0 * ad, x0 + i1 * ad, y0 + b1 * ad))
    lab[~dok] = -1
    kova = {}
    for gj, v in rfe.shapes(lab, mask=dok, connectivity=4,
                            transform=Affine(1.0, 0.0, float(i0), 0.0, -1.0, float(b1))):
        if int(v) >= 0:
            kova.setdefault(int(v), []).append(shape(gj))
    out = {}
    _u_map = {}
    for v, hs in kova.items():
        u = shapely.transform(unary_union(hs),
                              lambda c: np.column_stack((x0 + c[:, 0] * ad, y0 + c[:, 1] * ad)))
        _u_map[v] = u
        par = _poli(u.intersection(alan))
        if not par.is_empty:
            out[v] = par
    # Genel GEOS hayalet sigortası (Claude 003 §4A bölümleme özdeşliği): tüm aday paylarının
    # alan toplamı `alan.area`ya eşit olmalıdır; saparsa `grid_size=1e-9` ile yeniden kesilir.
    _top_alan = sum(p.area for p in out.values())
    if _u_map and abs(_top_alan - alan.area) > 1e-8 + 1e-10 * alan.area:
        out2 = {}
        try:
            for v, u in _u_map.items():
                p2 = _poli(shapely.intersection(u, alan, grid_size=1e-9))
                if not p2.is_empty:
                    out2[v] = p2
            if abs(sum(p.area for p in out2.values()) - alan.area) < abs(_top_alan - alan.area):
                if _r is not None:
                    _r["hayalet_n"] = _r.get("hayalet_n", 0) + 1
                    _r["hayalet_km2"] = _r.get("hayalet_km2", 0.0) + abs(
                        sum(_km2(p) for p in out.values()) - sum(_km2(p) for p in out2.values()))
                out = out2
        except Exception:
            _yut("paylasim:hayalet_onarim (onarılmadı)")
    return out


def _paylas_hucre(alan, adaylar, govdeler):
    """Çekişmeli bir YÜZÜ `adaylar` arasında hücre başına BİR KEZ böler. Döner {indeks: parça}.
    Dağınık MultiPolygon yüzler bileşen bileşen bölünür ki kıta boyu boş numpy dizileri ayrılmasın."""
    if alan.geom_type == "MultiPolygon" and len(alan.geoms) > 1:
        bx0, by0, bx1, by1 = alan.bounds
        kutu_alan = (bx1 - bx0) * (by1 - by0)
        parca_kutu = sum((p.bounds[2] - p.bounds[0]) * (p.bounds[3] - p.bounds[1]) for p in alan.geoms)
        if kutu_alan > 4.0 and kutu_alan > 4.0 * max(1e-9, parca_kutu):
            birles = {}
            for p in alan.geoms:
                if p.area <= _YUZ_TOL:
                    continue
                for v, g in _paylas_hucre_tek(p, adaylar, govdeler).items():
                    birles.setdefault(v, []).append(g)
            return {v: (gs[0] if len(gs) == 1 else _poli(unary_union(gs))) for v, gs in birles.items()}
    return _paylas_hucre_tek(alan, adaylar, govdeler)


def _cakisma_denetle(parcalar, govdeler=None):
    """Kesit sonu dolgu × dolgu VE (verilirse) dolgu × A-gövde denetimi.
    İki parçanın (ya da dolgu ile herhangi bir A gövdesinin) ortak alanı ≥ 1 km² VE
    1,5×SADE_TOL içe tamponlandıktan sonra da kalıyorsa ÇAKIŞMA sayılır (sadeleştirme kırıntısı
    ayıklanır) ve adıyla basılır. Döner (sayı, km²). SINIR: içe tamponda kaybolan uzun ince
    bindirme (≲ 3×SADE_TOL en) sayılmaz."""
    gs = [p["g"] for p in parcalar]
    n, km = 0, 0.0
    if len(gs) >= 2:
        try:
            a_ix, b_ix = STRtree(gs).query(gs, predicate="intersects")
        except Exception:
            _yut("cakisma:sorgu (denetlenemedi)")
            a_ix, b_ix = (), ()
        for a, b in zip(a_ix, b_ix):
            a, b = int(a), int(b)
            if a >= b:
                continue
            try:
                x = _poli(gs[a].intersection(gs[b]))
                if x.is_empty:
                    continue
                k = _km2(x)
                if k < 1.0 or x.buffer(-1.5 * SADE_TOL).is_empty:
                    continue
            except Exception:
                _yut("cakisma:kesisim (çift sayılamadı)")
                continue
            n += 1
            km += k
            print("      [DOLGU ÇAKIŞMA] %s %s × %s %s %.1f km²" % (
                parcalar[a]["kim"], parcalar[a]["cins"], parcalar[b]["kim"], parcalar[b]["cins"], k), flush=True)
    # Dolgu × A-gövde değişmezi (9 Aralık 2026): dolgu hiçbir A gövdesini örtemez
    # (afgan-durrani vakasında 1.653 km² hayalet doğrudan kendi A gövdesinin üstüne binmişti).
    if govdeler and gs:
        ags = [g for _k, g in govdeler]
        try:
            p_ix, g_ix = STRtree(ags).query(gs, predicate="intersects")
        except Exception:
            _yut("cakisma:a_sorgu (denetlenemedi)")
            p_ix, g_ix = (), ()
        for pi, gi in zip(p_ix, g_ix):
            pi, gi = int(pi), int(gi)
            try:
                x = _poli(gs[pi].intersection(ags[gi]))
                if x.is_empty:
                    continue
                k = _km2(x)
                if k < 1.0 or x.buffer(-1.5 * SADE_TOL).is_empty:
                    continue
            except Exception:
                _yut("cakisma:a_kesisim (çift sayılamadı)")
                continue
            n += 1
            km += k
            print("      [DOLGU×A ÇAKIŞMA] %s %s × A:%s %.1f km²" % (
                parcalar[pi]["kim"], parcalar[pi]["cins"], govdeler[gi][0], k), flush=True)
    return n, km


# ═══════════════════════════════════════════════════════════
# 🧭 HAT-DAYAMA-1225 (Emre 25 Aralık 2026, "Ç1 dolguda") — denetim/MOTOR-KOK-NEDEN-1225.md
# ═══════════════════════════════════════════════════════════
# KUSUR (ölçüldü, koşu-1224): A'nın sınır kısıtı hattı aşan gövdeyi KESER ama hatta ulaşmayan gövdeyi
# hatta kadar DOLDURMAZ. 1999-12-10'da hat-yaka uzunluğunun %18,5'inde (A+B) boya hatta gelmiyor.
# ÇARE: o gün geçerli C/D/E/F hattının bir yakasında, hatta DEĞEN ve o yakanın devletinin gövdesine
# (ya da dolgusuna) DEĞEN sahipsiz kara parçası o devlete verilir. Cins: "hat-dayama".
#   • Yalnız SAHİPSİZ toprağa yazar: A gövdelerine ve öteki dolgu parçalarına dokunmaz.
#   • Derinlik tavanı `MOTOR_DOLGU_DAYAMA_KM` (varsayılan 250 = dolgu duvarı tamponu).
#   • Devletin TARAF olduğu hiçbir hattın karşı yakasına geçmez.
#   • Kabile/devletsiz engel noktası taşıyan parça verilmez (sayılır).
#   • İki hattın şeridi aynı toprağı isterse parça, HATTI DAHA YAKIN olana gider (parça bütün verilir).
# Hat kaynağı ve yaka geometrisi motorun `_dg_duvar_hazirla`sıyla AYNI (d_sinirlar*, node okuması,
# km uzayında tek yanlı tampon, tâbi süzgeci). Burada yeniden kuruluyor çünkü motor dosyası tuzdur;
# iki kopya ayrışırsa dayama ile duvar farklı hat görür — bir sonraki tam inşada tek yere indirilmeli.
# 🔴 VARSAYILAN KAPALI (`MOTOR_DOLGU_DAYAMA=1`). Kapalıyken bu bloğun hiçbir satırı koşmaz ⇒ çıktı
#    BİT BİT eski. Kesit önbelleğine GİRMEZ (önbellekten dönen kesidin üstüne her seferinde hesaplanır).
DAYAMA = os.environ.get("MOTOR_DOLGU_DAYAMA") == "1"
DAYAMA_KM = float(os.environ.get("MOTOR_DOLGU_DAYAMA_KM", "250") or "250")
DAYAMA_SINIF = ("C", "D", "E", "F")
DAYAMA_CINS = "hat-dayama"
# DAYAMA YAPILMAYAN HAT-YAKA (DOLGU-KUSUR-0201): devletin ÖTEKİ komşusuyla o güne hattı yoksa 250 km'lik şerit
# komşunun toprağına taşar. Ölçülen iki vaka: Nepal-Hindistan hattı Nepal'i Tibet'te 53.000 km² (1885), Sikkim-Tibet
# hattı Tibet'i Nepal'de 5.200 km² (1930) boyuyordu. Nepal-Tibet hattı veriye girince satırlar kaldırılır.
DAYAMA_ATLA = {("d1923-ih-np-BILINMIYOR", "nepal"), ("d1923-ih-tb-sikkim", "tibet-ganden-phodrang")}
if DAYAMA and DAYAMA_CINS not in CINSLER:
    CINSLER = CINSLER + (DAYAMA_CINS,)      # yalnız açıkken: kapalı koşunun özet satırı aynen kalır
_DY_HATLAR = None
_DY_EZBER = {}        # (hat, yaka, şeride değen gövde/dolgu özetleri, taraf hatları, engel, eşik) → parçalar
_DY_SAYAC = {"kesit": 0, "hat_gun": 0, "parca": 0, "km2": 0.0, "engel_n": 0, "cekisme_n": 0,
             "govdesiz_yaka": 0, "hata": 0}


def _dy_pad(s):
    if not isinstance(s, str) or not s or s[0] == "-":
        return s
    y, ayr, kal = s.partition("-")
    return (y.zfill(4) + ayr + kal) if (y.isdigit() and len(y) < 4) else s


def _dayama_hatlar():
    """Hatları BİR KEZ kurar: [{id,f,t,ks,kg,hat,yaka:{ks:…,kg:…},tabi:[…]}]. Elenen sebebiyle basılır."""
    global _DY_HATLAR
    if _DY_HATLAR is not None:
        return _DY_HATLAR
    import subprocess
    from shapely.affinity import affine_transform
    from shapely.geometry import LineString, MultiLineString
    import girdi
    from paket_coz import index_esleyen
    from renkler import BOYALAR
    _DY_HATLAR = []
    # DOLGU-KUSUR-0201 (K2): etiketi düz aramak paketlere gömülü 13 dosyayı görmüyordu; liste motorla aynı
    # çözücüden gelir. Künyede olmayan paket varsa çözücü istisna fırlatır: kısmi liste olmaz.
    dos = sorted({os.path.join(KOK, *m.split("/")) for m in index_esleyen(KOK, r"/d_sinirlar")})
    if not dos:
        raise SystemExit("MOTOR_DOLGU_DAYAMA=1 ama index.html'de d_sinirlar dosyası YOK")
    js = ("global.window={};for(const f of %s)eval(require('fs').readFileSync(f,'utf8'));"
          "process.stdout.write(JSON.stringify(Object.values(window).filter(Array.isArray).flat()"
          ".filter(r=>r&&r.id&&r.hat&&r.hat.length)));" % json.dumps(dos))
    c = subprocess.run(["node", "-e", js], capture_output=True, encoding="utf-8", timeout=300)
    if c.returncode != 0 or not c.stdout.strip():
        raise SystemExit("MOTOR_DOLGU_DAYAMA=1: d_sinirlar okunamadı (node): " + (c.stderr or "").strip()[-300:])
    ham = json.loads(c.stdout)
    # künye: boya anahtarı ve Osmanlı'ya tâbi pencereler. Motor koşusunda `girdi.DATA` anlık görüntüye
    # çevrilmiştir ve devletler.js orada yoktur ⇒ gerçek data/ ile okunur, sonra geri konur.
    _eski = girdi.DATA
    girdi.DATA = os.path.join(KOK, "data")
    try:
        kunye = girdi.oku_devletler()
    finally:
        girdi.DATA = _eski
    alt, tabi = {}, {}
    for k in kunye:
        if k.get("id") and k.get("harita"):
            alt[k["id"]] = k["harita"]
        if k.get("id") and isinstance(k.get("tabi"), list):
            pp = [(_dy_pad(p.get("f") or "-9999"), _dy_pad(p.get("t") or "9999"))
                  for p in k["tabi"] if isinstance(p, dict) and p.get("ust") == "osmanli"]
            if pp:
                tabi[k["id"]] = pp

    def bk(p):
        if p in ("osmanli", "OSMANLI"):
            return "OSMANLI"
        if p in BOYALAR:
            return p
        a = alt.get(p)
        return a if a in BOYALAR else p

    atla = {}
    for r in ham:
        sn = r.get("sinif") or r.get("kategori") or "?"
        if sn not in DAYAMA_SINIF:
            atla["sınıf kısıt değil"] = atla.get("sınıf kısıt değil", 0) + 1
            continue
        tf = r.get("taraflar") or []
        sol = r.get("sol_taraf")
        if len(tf) != 2 or not sol or sol not in tf or tf[0] == tf[1]:
            atla["iki taraflı değil / sol_taraf boş"] = atla.get("iki taraflı değil / sol_taraf boş", 0) + 1
            continue
        sag = tf[1] if tf[0] == sol else tf[0]
        ks, kg = bk(sol), bk(sag)
        if ks == kg:
            atla["aynı taraf"] = atla.get("aynı taraf", 0) + 1
            continue
        f, t = _dy_pad(r.get("f") or "-9999"), _dy_pad(r.get("t") or "9999")
        try:
            if _gk(t) <= _gk(f):
                atla["ters pencere"] = atla.get("ters pencere", 0) + 1
                continue
        except Exception:
            atla["tarih okunamadı"] = atla.get("tarih okunamadı", 0) + 1
            continue
        h = r["hat"]
        p = h if isinstance(h[0][0], list) else [h]
        p = [q for q in p if len(q) >= 2]
        if not p:
            atla["geometri yok"] = atla.get("geometri yok", 0) + 1
            continue
        xs = [q[0] for pp in p for q in pp]
        ys = [q[1] for pp in p for q in pp]
        lon0, lat0 = (min(xs) + max(xs)) / 2, (min(ys) + max(ys)) / 2
        ka = 111.32 * math.cos(math.radians(lat0))
        M = [ka, 0, 0, 111.32, -lon0 * ka, -lat0 * 111.32]
        Mi = [1 / M[0], 0, 0, 1 / M[3], -M[4] / M[0], -M[5] / M[3]]
        try:
            def tp(w):
                return _temiz(unary_union([_temiz(affine_transform(LineString(q), M).buffer(w, single_sided=True))
                                           for q in p]))
            sy = _temiz(affine_transform(tp(DAYAMA_KM), Mi))        # SOL yaka (sol_taraf'ın)
            gy = _temiz(affine_transform(tp(-DAYAMA_KM), Mi))       # SAĞ yaka
        except Exception as e:
            atla["geometri hatası"] = atla.get("geometri hatası", 0) + 1
            print("  ⚠️ HAT-DAYAMA: %s KURULAMADI (%s: %s)" % (r.get("id"), type(e).__name__, str(e)[:80]))
            continue
        _DY_HATLAR.append({"id": r.get("id"), "f": f, "t": t, "ks": ks, "kg": kg,
                           "hat": MultiLineString(p) if len(p) > 1 else LineString(p[0]),
                           "yaka": {ks: sy, kg: gy},
                           "tabi": tabi.get(sol, []) + tabi.get(sag, [])})
    print("  🧭 HAT-DAYAMA: AÇIK · %d hat dosyası · %d hat (%s) · derinlik %g km · elenen: %s" % (
        len(dos), len(_DY_HATLAR), "+".join(DAYAMA_SINIF), DAYAMA_KM,
        " · ".join("%s %d" % kv for kv in sorted(atla.items())) or "yok"), flush=True)
    return _DY_HATLAR


def _hatta_dayama(tarih, govdeler, parcalar, kara_hazir, engel=None):
    """`tarih` günü geçerli hatlar için dayama parçaları: [{"kim", "cins": "hat-dayama", "g"}].
    `govdeler` = [(kim, g, …)] A gövdeleri · `parcalar` = bu kesidin öteki dolgu parçaları (YALNIZ okunur)."""
    hl = _dayama_hatlar()
    ag = _gk(tarih)
    ak = [L for L in hl if _gk(L["f"]) <= ag < _gk(L["t"])
          and not any(_gk(f) <= ag < _gk(t) for f, t in L["tabi"])]
    if not ak:
        return []
    _DY_SAYAC["kesit"] += 1
    _DY_SAYAC["hat_gun"] += len(ak)
    # dolu toprak: A gövdeleri + bu kesidin dolgu parçaları; kim → kendi geometrileri
    dolu, dolu_kim, kimin = [], [], {}
    for x in govdeler:
        g = x[1]                              # nesne AYNEN: `_oz` ezberi kimlikle çalışır
        if g is not None and not g.is_empty:
            dolu.append(g)
            dolu_kim.append(x[0])
            kimin.setdefault(x[0], []).append(g)
    for pc in parcalar:
        if not pc["g"].is_empty:
            dolu.append(pc["g"])
            dolu_kim.append(pc["kim"])
            kimin.setdefault(pc["kim"], []).append(pc["g"])
    if not dolu:
        return []
    d_agac = STRtree(dolu)
    k_agac = {k: (STRtree(v), v) for k, v in kimin.items()}
    _eng_oz = _oz(engel) if engel is not None else "-"
    _taraf_hat = {}
    for L in ak:
        for _k in (L["ks"], L["kg"]):
            _taraf_hat.setdefault(_k, []).append(str(L["id"]))
    _taraf_hat = {k: tuple(sorted(v)) for k, v in _taraf_hat.items()}
    # devletin TARAF olduğu hatların karşı yakası (geçilmez)
    karsi = {}
    for L in ak:
        karsi.setdefault(L["ks"], []).append(L["yaka"][L["kg"]])
        karsi.setdefault(L["kg"], []).append(L["yaka"][L["ks"]])
    istek = []                               # (kim, hat sırası, parça)
    for hi, L in enumerate(sorted(ak, key=lambda L: str(L["id"]))):
        for kim in (L["ks"], L["kg"]):
            if kim not in k_agac:
                _DY_SAYAC["govdesiz_yaka"] += 1
                continue
            if (L["id"], kim) in DAYAMA_ATLA:
                continue
            try:
                y = L["yaka"][kim]
                if y.is_empty:
                    continue
                ka_, kl = k_agac[kim]
                # ucuz eleme: şeride değen kendi gövdesi yoksa bu yakada iş yok
                if len(ka_.query(y, predicate="intersects")) == 0:
                    continue
                # şeridin KARA kesimi tarihten bağımsızdır: hat-yaka başına BİR KEZ
                _kr = L.setdefault("kara", {})
                bos = _kr.get(kim)
                if bos is None:
                    bos = _kr[kim] = (kara_hazir.kes(y) if kara_hazir is not None else y)
                if bos.is_empty:
                    continue
                ix = sorted(int(q) for q in d_agac.query(bos, predicate="intersects"))
                # EZBER: aynı hat-yaka, şeride değen AYNI gövde/dolgu kümesi, AYNI taraf hatları ⇒ aynı parçalar
                _an = (str(L["id"]), kim, tuple(sorted((dolu_kim[q], _oz(dolu[q])) for q in ix)),
                       _taraf_hat.get(kim, ()), _eng_oz, ESIK_KM2)
                _ps = _DY_EZBER.get(_an)
                if _ps is None:
                    _ps = []
                    if ix:
                        bos = _poli(bos.difference(unary_union([dolu[q] for q in ix])))
                    # kendi öteki hatlarının karşı yakası (bu hattın kendi karşı yakası `y`nin zaten dışında)
                    eng = [w for w in karsi.get(kim, ()) if w.intersects(bos)]
                    if eng:
                        bos = _poli(bos.difference(unary_union(eng)))
                    kendi = [dolu[q] for q in ix if dolu_kim[q] == kim]
                    for p in _parcalar(bos):
                        if p.geom_type != "Polygon" or _km2(p) < ESIK_KM2:
                            continue
                        if p.distance(L["hat"]) > TEMAS:
                            continue                          # hatta değmiyor: "hat ile gövde arası" değil
                        if not any(p.distance(g) <= TEMAS for g in kendi):
                            continue                          # kendi gövdesine/dolgusuna değmiyor
                        if engel is not None and not engel.is_empty and p.intersects(engel):
                            _DY_SAYAC["engel_n"] += 1
                            continue
                        _ps.append(p)
                    if len(_DY_EZBER) > 40000:
                        _DY_EZBER.clear()
                    _DY_EZBER[_an] = _ps
                else:
                    _DY_SAYAC["ezber"] = _DY_SAYAC.get("ezber", 0) + 1
                for p in _ps:
                    istek.append((kim, hi, L, p))
            except Exception as e:
                _DY_SAYAC["hata"] += 1
                _hata("hat-dayama", "%s · %s" % (kim, L["id"]), e)
    if not istek:
        return []
    # çekişme: iki istek aynı toprağı kapsıyorsa ortak kısım, hattı daha yakın olana (parça bütün)
    out = []
    verilen = []                              # [(kim, g)]
    i_agac = STRtree([x[3] for x in istek])
    for n, (kim, hi, L, p) in enumerate(istek):
        g = p
        try:
            for m in sorted(int(q) for q in i_agac.query(p, predicate="intersects")):
                if m == n:
                    continue
                k2, _h2, L2, p2 = istek[m]
                ort = _poli(g.intersection(p2))
                if ort.is_empty or _km2(ort) < 1.0:
                    continue
                if k2 == kim:
                    if m < n:                 # aynı devletin iki hattı: ilki alır (çift yazma olmasın)
                        g = _poli(g.difference(p2))
                    continue
                _DY_SAYAC["cekisme_n"] += 1
                kalan = []
                for o in _parcalar(ort):
                    rp = o.representative_point()
                    d1, d2 = rp.distance(L["hat"]), rp.distance(L2["hat"])
                    if d1 < d2 or (d1 == d2 and (kim, str(L["id"])) < (k2, str(L2["id"]))):
                        kalan.append(o)
                g = _poli(g.difference(ort))
                if kalan:
                    g = _poli(unary_union([g] + kalan))
            for q in _parcalar(g):
                if q.geom_type == "Polygon" and _km2(q) >= ESIK_KM2:
                    out.append({"kim": kim, "cins": DAYAMA_CINS, "g": _temiz(q)})
                    _DY_SAYAC["parca"] += 1
                    _DY_SAYAC["km2"] += _km2(q)
        except Exception as e:
            _DY_SAYAC["hata"] += 1
            _hata("hat-dayama çekişme", "%s · %s" % (kim, L["id"]), e)
    # KAPALI DELİK (Emre 21.12.2026 çöl kuralı ③): dayamadan sonra devletin (gövde + dolgu + dayama)
    # toprağıyla TAMAMEN çevrili kalan, içinde başka devlet toprağı ve engel noktası olmayan sahipsiz
    # delik o devlete verilir. Şeritlerin 250 km'de bıraktığı iç adacıkları kapatır.
    try:
        per = {}
        for x in out:
            per.setdefault(x["kim"], []).append(x["g"])
        o_agac = STRtree([x["g"] for x in out]) if out else None
        ek = []
        for kim in sorted(per):
            ka_, kl = k_agac[kim]
            yakin = {int(q) for g in per[kim] for q in ka_.query(g.buffer(TEMAS), predicate="intersects")}
            # EZBER: bu devletin dayama parçaları + zarfına değen bütün dolu toprak ve öteki dayama parçaları
            # aynıysa delikler de aynıdır (zarf = ihtiyatlı anahtar; birleşim ancak ıskada hesaplanır).
            _b = [g.bounds for g in per[kim]] + [kl[q].bounds for q in yakin]
            _zarf = box(min(b[0] for b in _b), min(b[1] for b in _b), max(b[2] for b in _b), max(b[3] for b in _b))
            _dan = ("delik", kim, tuple(sorted(_oz(g) for g in per[kim])),
                    tuple(sorted((dolu_kim[int(q)], _oz(dolu[int(q)])) for q in d_agac.query(_zarf))),
                    tuple(sorted(_oz(out[int(q)]["g"]) for q in o_agac.query(_zarf) if out[int(q)]["kim"] != kim)),
                    _eng_oz, ESIK_KM2)
            _dv = _DY_EZBER.get(_dan)
            if _dv is not None:
                _DY_SAYAC["ezber"] = _DY_SAYAC.get("ezber", 0) + 1
                ek.extend({"kim": kim, "cins": DAYAMA_CINS, "g": g} for g in _dv)
                continue
            _ek0 = len(ek)
            _DY_EZBER[_dan] = _dv = []
            U = unary_union(per[kim] + [kl[q] for q in sorted(yakin)]).buffer(TEMAS).buffer(-TEMAS)
            for pg in _parcalar(U):
                if pg.geom_type != "Polygon":
                    continue
                for halka in pg.interiors:
                    d = Polygon(halka)
                    if _km2(d) < ESIK_KM2:
                        continue
                    ix = [int(q) for q in d_agac.query(d, predicate="intersects")]
                    if any(dolu_kim[q] != kim and _km2(_poli(d.intersection(dolu[q]))) >= 1.0 for q in ix):
                        continue                              # içinde başka devlet var: enklav, dokunma
                    if any(out[int(q)]["kim"] != kim and _km2(_poli(d.intersection(out[int(q)]["g"]))) >= 1.0
                           for q in o_agac.query(d, predicate="intersects")):
                        continue
                    if engel is not None and not engel.is_empty and d.intersects(engel):
                        _DY_SAYAC["engel_n"] += 1
                        continue
                    b = kara_hazir.kes(d) if kara_hazir is not None else d
                    cik = [dolu[q] for q in ix] + [out[int(q)]["g"] for q in o_agac.query(d, predicate="intersects")]
                    if cik:
                        b = _poli(b.difference(unary_union(cik)))
                    for q in _parcalar(b):
                        if q.geom_type == "Polygon" and _km2(q) >= ESIK_KM2:
                            ek.append({"kim": kim, "cins": DAYAMA_CINS, "g": _temiz(q)})
                            _DY_SAYAC["delik_n"] = _DY_SAYAC.get("delik_n", 0) + 1
                            _DY_SAYAC["delik_km2"] = _DY_SAYAC.get("delik_km2", 0.0) + _km2(q)
            _dv.extend(x["g"] for x in ek[_ek0:])
        out.extend(ek)
    except Exception as e:
        _DY_SAYAC["hata"] += 1
        _hata("hat-dayama delik", "-", e)
    return out


def dayama_ozeti():
    """Koşu sonu tek satır (çağıran basar). Kapalıysa None."""
    if not DAYAMA:
        return None
    s = _DY_SAYAC
    return ("🧭 HAT-DAYAMA: %d kesit · %d hat-gün · %d parça · %.0f km² · engelli %d · çekişme %d · "
            "gövdesiz yaka %d · kapalı delik %d (%.0f km²) · ezber isabeti %d · hata %d" % (
                s["kesit"], s["hat_gun"], s["parca"], s["km2"], s["engel_n"], s["cekisme_n"],
                s["govdesiz_yaka"], s.get("delik_n", 0), s.get("delik_km2", 0.0), s.get("ezber", 0), s["hata"]))


# ═══════════════════════════════════════════════════════════════════════════
# YÜRÜYÜŞ — dolgunun alıcısı KARADAN en yakın devlettir (DOLGU-YURUYUS-0201; Emre, 2 Ocak 2027)
# ═══════════════════════════════════════════════════════════════════════════
# Ölçüt: boyanan yer, boyayan devlete sürtünmeli yürüyüşle öteki devletlerden daha yakın olmalı.
# Bir hücrenin devleti (`_yurut`), sırayla:
#   ① motorun sahip ızgarası: hücrenin en yakın yerleşimi o gün sahipliyse onun devleti (boğaz yasağı,
#      nehir ve eğim motorun hesabındadır);
#   ② değilse o gün SAHİPLİ yerleşimlerden çok kaynaklı yürüyüş (aynı 0,05° ızgara, 8 komşu, aynı eğim
#      çarpanı, kara maskesinden çıkmaz). Motor ızgarası 180° boylamında KESİKTİR; burası sarar.
#      `__BOSLUK__` ve kabile noktaları kaynak değildir; karadan ulaşılamayan hücre etiketsiz kalır.
#   ③ antlaşma hattı: kazanan yerleşimden hücreye çekilen doğru, o devletin o gün geçerli hatlarını tek sayıda
#      kesiyorsa hücre öteki tarafındır. (`_dg_duvar`ın tek yanlı tamponları kıvrımlı hatta iki yakayı birden
#      örter; Şili-Arjantin'de ölçüldü, burada kullanılmaz.)
KARA_YAKIN = os.environ.get("MOTOR_DOLGU_KARA_YAKIN") == "1"   # olağan dolgunun deniz aşan parçası
YUR_ACIK = 0.9               # "açıkça yakın": hücrelerin bu payı
YUR_COGUN = 0.6              # tek komşunun kendisine verilmesi için yeten pay
YUR_KAT = 5.0                # denizin ötesindeki boyayan, karadan alıcının en az bu katı uzakta olmalı (ölçüm:
#                              Çukotka ∞ · Paria-Trinidad 12-16 kat; Papua 3,6 ve Norveç adaları 1,4 kat kalır)
YUR_KOPRU = 1.0              # derece: aynı hattın kırıkları arasındaki en büyük köprülenen boşluk
YUR_UCUNCU = 1.5             # üçüncü devlet alıcının en az bu katı uzakta olmalı
YUR_EGIM = 0.005             # uret_petek.EGIM_CARPANI ile aynı
ISITMA = False               # ısıtma işçisi yalnız önbelleği doldurur: yürüyüş kuralları orada koşmaz
_YUR = {}                    # ızgara sabitleri + graf (süreçte bir kez)
_KY_SAYAC = {"devredilen": 0, "km2": 0.0, "hata": 0}


def _yur_girdi(sahip, x0, y0, ad):
    """Yerleşimler [(satır, sütun, boylam, enlem)] + eğim DEM'inin yolu. Yerleşim sırası ızgaranınkiyle aynı
    değilse (görüntüden sonra veri değişmişse) ya da DEM yoksa istisna: yanlış alıcı, duran koşudan kötüdür."""
    import girdi
    ny, nx = sahip.shape
    if abs(nx * ad - 360.0) > 1e-6:
        raise RuntimeError("yürüyüş: ızgara dünyayı sarmıyor (%d sütun)" % nx)
    yer, uyan, bakilan = [], 0, 0
    for i, y in enumerate(girdi.yukle(sessiz=True)):
        a, b = int((y["lat"] - y0) / ad), int((y["lon"] - x0) / ad)
        yer.append((a, b, y["lon"], y["lat"]))
        if 0 <= a < ny and 0 <= b < nx and sahip[a, b] >= 0:
            bakilan += 1
            uyan += int(sahip[a, b]) == i
    if not bakilan or uyan < 0.95 * bakilan:
        raise RuntimeError("yürüyüş: yerleşim sırası ızgarayla uyuşmuyor (%d/%d), veri değişmiş" % (uyan, bakilan))
    for a in ("etopo2022_30s_dunya.tif", "etopo2022_30s_atlas.tif"):
        yol = os.path.join(KOK, "veri-kaynak", "yukseklik", a)
        if os.path.exists(yol):
            return yer, yol
    raise RuntimeError("yürüyüş: eğim DEM'i yok (veri-kaynak/yukseklik)")


def _yur_onkontrol(dizin):
    """Ayrı süreç saatler süren hesaba girmeden ÖNCE: yürüyüş kuralları açıksa girdileri tam mı?"""
    if not (KBK or KARA_YAKIN):
        return
    import pickle
    import numpy as np
    with open(os.path.join(dizin, "meta.pkl"), "rb") as f:
        sabit = pickle.load(f)["sabit"]
    if sabit is None:
        raise SystemExit("yürüyüş kuralları açık ama anlık görüntüde ızgara yok")
    try:
        _yur_girdi(np.load(os.path.join(dizin, "izgara.npy"), mmap_mode="r"), *sabit[:3])
    except RuntimeError as e:
        raise SystemExit("DOLGU BAŞLAMADI: %s" % e)


def _yur_graf(izg, kara):
    """Kara hücreleri + 180°'de sarılı komşuluk + yerleşim hücreleri. Süreçte BİR KEZ (~13 sn, ~1 GB)."""
    if "graf" in _YUR:
        return _YUR
    import numpy as np
    import rasterio
    import scipy.sparse as sp
    from rasterio.windows import from_bounds
    sahip, x0, y0, ad = izg["sahip"], izg["x0"], izg["y0"], izg["adim"]
    ny, nx = sahip.shape
    yer, yol = _yur_girdi(sahip, x0, y0, ad)
    shapely.prepare(kara)
    xs = x0 + (np.arange(nx) + 0.5) * ad
    m = np.stack([shapely.contains_xy(kara, xs, np.full(nx, y0 + (j + 0.5) * ad)) for j in range(ny)])
    with rasterio.open(yol) as d:
        ust = min(y0 + ny * ad, float(d.bounds.top))
        sat = int(round((ust - y0) / ad))
        z = np.zeros((ny, nx), "f4")
        z[:sat] = d.read(1, window=from_bounds(x0, y0, x0 + nx * ad, ust, transform=d.transform),
                         out_shape=(sat, nx), resampling=rasterio.enums.Resampling.average)[::-1]
    gy, gx = np.gradient(z)
    surt = (1.0 + YUR_EGIM * np.hypot(gx, gy)).astype("f4")
    no = np.full((ny, nx), -1, "i4")
    n = int(m.sum())
    no[m] = np.arange(n, dtype="i4")
    dy = ad * 111.32
    dx = dy * np.cos(np.radians(y0 + (np.arange(ny) + 0.5) * ad))
    yon = ((1, 0), (0, 1), (1, 1), (-1, 1))
    def kenar(di, dj):
        a, h = no[:ny - dj], np.roll(no, -di, 1)[dj:]                 # roll: 180° boylamı bitişik
        return a, h, (a >= 0) & (h >= 0)
    top = 2 * sum(int(np.count_nonzero(kenar(*q)[2])) for q in yon)
    R, C, W, b = np.empty(top, "i4"), np.empty(top, "i4"), np.empty(top, "f8"), 0    # tek seferlik yer: tepe bellek
    for di, dj in yon:
        a, h, ok = kenar(di, dj)
        uz = np.broadcast_to(np.hypot(di * dx[:ny - dj], dj * dy)[:, None], a.shape)[ok]
        for p, q, f in ((a[ok], h[ok], np.roll(surt, -di, 1)[dj:][ok]), (h[ok], a[ok], surt[:ny - dj][ok])):
            e = b + len(p)
            R[b:e], C[b:e], W[b:e], b = p, q, uz * f, e
    graf = sp.csr_matrix((W, (R, C)), shape=(n, n))    # f8: dijkstra her çağrıda kopyalamasın
    del R, C, W
    tohum = {}
    for i, (a, b, _x, _y) in enumerate(yer):           # kıyı yerleşimi en yakın kara hücresine (≤3 hücre)
        en = None
        for q in range(-3, 4):
            for w in range(-3, 4):
                if 0 <= a + q < ny and no[a + q, (b + w) % nx] >= 0 and (en is None or q * q + w * w < en[0]):
                    en = (q * q + w * w, int(no[a + q, (b + w) % nx]))
        if en is not None:
            tohum[i] = en[1]
    _YUR.update(no=no, graf=graf, tohum=tohum, yer=yer, kume=None,
                nokta=shapely.points([(q[2], q[3]) for q in yer]))
    return _YUR


def _yur_zincir(ix):
    """Aynı iki devletin hat kırıkları (`ix`: _DY_HATLAR sıraları) → doğru parçaları. Veride hat parça parçadır ve
    aralarında onlarca km boşluk kalır; en yakın açık uçlar YUR_KOPRU dereceye kadar doğruyla birleştirilir."""
    ezb = _YUR.setdefault("zincir", {})
    if ix not in ezb:
        kir = [[q[:2] for q in cz.coords] for i in ix
               for cz in getattr(_DY_HATLAR[i]["hat"], "geoms", [_DY_HATLAR[i]["hat"]])]
        par = [(p, q) for k in kir for p, q in zip(k, k[1:]) if p != q]
        uc = [(u, n) for n, k in enumerate(kir) for u in (k[0], k[-1])]
        aday = sorted((math.hypot((a[0] - b[0]) * math.cos(math.radians(a[1])), a[1] - b[1]), i, j)
                      for i, (a, m) in enumerate(uc) for j, (b, n) in enumerate(uc) if i < j and m != n)
        kok, dolu = list(range(len(kir))), set()
        for d, i, j in aday:
            if d > YUR_KOPRU:
                break
            a, b = kok[uc[i][1]], kok[uc[j][1]]
            if i in dolu or j in dolu or a == b:
                continue
            dolu |= {i, j}
            kok = [a if q == b else q for q in kok]
            if d > 0:
                par.append((uc[i][0], uc[j][0]))
        ezb[ix] = par
    return ezb[ix]


def _yur_hatlar(ag):
    """O gün geçerli antlaşma hatları: {devlet: (ağaç, doğru parçaları, [öteki devlet])}."""
    v = _YUR.setdefault("hat", {})
    ak = tuple(i for i, L in enumerate(_dayama_hatlar()) if _gk(L["f"]) <= ag < _gk(L["t"])
               and not any(_gk(f) <= ag < _gk(t) for f, t in L["tabi"]))
    if ak not in v:
        v.clear()
        per, cift = {}, {}
        for i in ak:
            cift.setdefault(tuple(sorted((_DY_HATLAR[i]["ks"], _DY_HATLAR[i]["kg"]))), []).append(i)
        for (k1, k2), ix in cift.items():
            for p in _yur_zincir(tuple(ix)):
                per.setdefault(k1, []).append((p, k2))
                per.setdefault(k2, []).append((p, k1))
        v[ak] = {}
        for k, ps in per.items():
            cz = shapely.linestrings([p[0] for p in ps])
            v[ak][k] = (STRtree(cz), cz, [p[1] for p in ps])
    return v[ak]


def _yur_karsi(k, x, y, sx, sy, hat):
    """Her (x, y) noktası için: `k`nin (sx, sy) yerleşiminden noktaya çekilen doğru, k'nin hatlarını TEK sayıda
    kesiyorsa nokta hattın öte yakasındadır; son kesilen hattın öteki devleti döner. Çift ya da sıfır ⇒ None.
    (Yaka, hattın yönünden okunmaz: parçalı ve kıvrımlı hatta en yakın parçanın işareti yanıltıyordu.)"""
    import numpy as np
    out = [None] * len(x)
    if k not in hat or not len(x):
        return out
    agac, cz, oteki = hat[k]
    x = sx + (x - sx + 180.0) % 360.0 - 180.0          # 180° boylamını kısa yoldan aş
    yol = shapely.linestrings(np.stack([np.stack([sx, sy], 1), np.stack([x, y], 1)], 1))
    a, b = agac.query(yol, predicate="intersects")
    say = np.bincount(a, minlength=len(x))
    for c in np.flatnonzero(say % 2):
        bs = b[a == c]
        son = bs[int(np.argmin(shapely.distance(shapely.intersection(yol[c], cz[bs]), shapely.Point(x[c], y[c]))))]
        out[c] = oteki[int(son)]
    return out


def _yur_hucre(g, izg):
    """`g`nin ızgara hücreleri (j, i). Merkez düşmeyen kırıntıda temsil noktasının hücresi."""
    import numpy as np
    x0, y0, ad = izg["x0"], izg["y0"], izg["adim"]
    ny, nx = izg["sahip"].shape
    a, b, c, d = g.bounds
    I, J = np.meshgrid(np.arange(max(0, int((a - x0) / ad)), min(nx - 1, int((c - x0) / ad)) + 1),
                       np.arange(max(0, int((b - y0) / ad)), min(ny - 1, int((d - y0) / ad)) + 1))
    shapely.prepare(g)
    o = shapely.contains_xy(g, x0 + (I + 0.5) * ad, y0 + (J + 0.5) * ad)
    I, J = I[o], J[o]
    if not len(I):
        p = g.representative_point()
        I, J = np.array([min(nx - 1, int((p.x - x0) / ad))]), np.array([min(ny - 1, int((p.y - y0) / ad))])
    if len(I) > 4000:                                  # büyük boşlukta düzenli örneklem yeter
        s = len(I) // 2000
        I, J = I[::s], J[::s]
    return J, I


def _yurut(j, i, izg, kara, ag):
    """(j, i) ızgara hücrelerinin devletleri (liste; None = hiçbir devletten karadan ulaşılamıyor)."""
    import numpy as np
    from scipy.sparse.csgraph import dijkstra
    Y, kim = _yur_graf(izg, kara), izg["kim"]
    ev = np.array(izg["sahip"][j, i])
    sahipli = np.zeros(len(Y["yer"]) + 1, bool)        # son göz: −1
    sahipli[[q for q, d in kim.items() if d != "__BOSLUK__"]] = True
    bos = ~sahipli[ev]
    if bos.any():
        kume = sahipli.tobytes()
        if Y["kume"] != kume:                          # en yakın YERLEŞİM yalnız sahipli küme değişince değişir
            kok = {}
            for q in np.flatnonzero(sahipli):
                if int(q) in Y["tohum"]:
                    kok.setdefault(Y["tohum"][int(q)], int(q))
            _d, _o, s = dijkstra(Y["graf"], indices=np.fromiter(kok, "i4"), min_only=True,
                                 return_predecessors=True)
            lut = np.full(Y["graf"].shape[0] + 1, -1, "i4")
            lut[np.fromiter(kok, "i4")] = np.fromiter(kok.values(), "i4")
            Y["en_yakin"], Y["kume"] = lut[np.where(s >= 0, s, -1)], kume
        nn = Y["no"][j[bos], i[bos]]
        ev[bos] = np.where(nn >= 0, Y["en_yakin"][nn], -1)
    out = [kim.get(int(q)) if q >= 0 else None for q in ev]
    hat = _yur_hatlar(ag)
    x, y = izg["x0"] + (i + 0.5) * izg["adim"], izg["y0"] + (j + 0.5) * izg["adim"]
    ham = list(out)                                    # devredilen hücre ikinci kez sınanmaz
    for k in {q for q in ham if q in hat}:
        ix = [c for c, q in enumerate(ham) if q == k]
        s = np.array([Y["yer"][int(ev[c])][2:] for c in ix])
        for c, o in zip(ix, _yur_karsi(k, x[ix], y[ix], s[:, 0], s[:, 1], hat)):
            if o is not None:
                out[c] = o
    return out


def _yur_pay(g, izg, kara, ag):
    """{devlet: hücre payı} — `g`nin yürüyüş etiketleri."""
    et, pay = _yurut(*_yur_hucre(g, izg), izg, kara, ag), {}
    for k in et:
        pay[k] = pay.get(k, 0) + 1.0 / len(et)
    return pay


def _yur_bedel(j, i, izg, kara):
    """(j, i) hücrelerinin ORTASINDAKİ kara hücresinden BÜTÜN yerleşimlere yürüyüş bedeli (km eşdeğeri;
    ulaşılamayan inf). Kenar hücresi alınmaz: büyük parçada bir ucun yakınlığı bütünü temsil etmez (Papua).
    Sonuç günden ve sahiplikten bağımsızdır ⇒ hücre başına bir kez hesaplanır, her kesitte kullanılır."""
    import numpy as np
    from scipy.sparse.csgraph import connected_components, dijkstra
    Y = _yur_graf(izg, kara)
    if "ada" not in Y:
        Y["ada"] = connected_components(Y["graf"], directed=False)[1]
        Y["t_ix"] = np.array([Y["tohum"].get(q, -1) for q in range(len(Y["yer"]))])
        Y["dolu_ada"] = set(Y["ada"][Y["t_ix"][Y["t_ix"] >= 0]].tolist())
    ezb = Y.setdefault("bedel", {})
    var = np.flatnonzero(Y["no"][j, i] >= 0)
    if not len(var):
        return np.full(len(Y["yer"]), np.inf, "f4")
    j, i = j[var], i[var]
    o = int(np.argmin((j - j.mean()) ** 2 + ((i - i.mean()) * math.cos(math.radians(izg["y0"] + j.mean()
                                                                                   * izg["adim"]))) ** 2))
    an = int(Y["no"][j[o], i[o]])
    if an not in ezb:
        if len(ezb) > 4000:
            ezb.clear()
        v = np.full(len(Y["yer"]), np.inf, "f4")
        if int(Y["ada"][an]) in Y["dolu_ada"]:
            _KY_SAYAC["yuruyus"] = _KY_SAYAC.get("yuruyus", 0) + 1
            d = dijkstra(Y["graf"], indices=[an], min_only=True)
            v = np.where(Y["t_ix"] >= 0, d[Y["t_ix"]], np.inf).astype("f4")
        ezb[an] = v
    return ezb[an]


def _yur_gercek(govdeler, izg, kara):
    """{devlet: (ağaç, parçalar)} — yalnız içinde o devletin yerleşimi olan (GERÇEK) gövde parçaları."""
    Y, nok, gv, out = _yur_graf(izg, kara), {}, {}, {}
    for q, k in izg["kim"].items():
        nok.setdefault(k, []).append(q)
    for x in govdeler:
        if x[1] is not None:
            gv.setdefault(x[0], []).append(x[1])
    eski, yeni = Y.get("gercek", {}), {}
    for k, gs in gv.items():
        an = (k, tuple(sorted(nok.get(k, ()))), tuple(id(g) for g in gs))
        r = eski.get(an)
        if r is None:                                  # r[0] gövdeleri canlı tutar ⇒ id() kararlı
            p = [q for g in gs for q in _parcalar(g)]
            ic = sorted({int(z) for z in STRtree(p).query(Y["nokta"][nok.get(k, [])], predicate="dwithin",
                                                          distance=0.03)[1]}) if p else []
            r = (gs, (STRtree([p[z] for z in ic]), [p[z] for z in ic]) if ic else None)
        yeni[an] = r
        if r[1] is not None:
            out[k] = r[1]
    Y["gercek"] = yeni
    return out


def _yur_devir(k, hucre, deniz, izg, kara, ag):
    """`k`nin boyadığı parça başka devletin mi? Alıcı devlet ya da None. Yalnız iki hâlde alıcı döner:
      deniz — (parça k'nin gerçek gövdesinden denizle ayrıysa çağrılır) karadan en yakın yerleşim başka
              devletinse; k karadan en az YUR_KAT katı uzaksa ya da hiç ulaşamıyorsa; üçüncü bir devlet en az
              YUR_UCUNCU katı uzaksa. Karadan kimsenin ulaşmadığı ada değişmez.
      hat   — hücrelerin YUR_ACIK'ı k'nin antlaşma hattının öte yakasındaysa. Alıcı hattın öteki devletidir,
              ancak alıcının yerleşiminden bakınca parça onun yakasındaysa ve en yakın yerleşim onunsa ya da
              k'ninse (araya üçüncü devlet girmiyorsa)."""
    import numpy as np
    hat, Y, kim = _yur_hatlar(ag), _yur_graf(izg, kara), izg["kim"]
    if Y.get("gun_kim") is not kim or Y.get("gun") != ag:
        sahipli = np.array(sorted(q for q, d in kim.items() if d != "__BOSLUK__"))
        Y.update(gun_kim=kim, gun=ag, sahipli=sahipli, dev=np.array([kim[q] for q in sahipli], dtype=object), nok={})
    sahipli, dev, nok = Y["sahipli"], Y["dev"], Y["nok"]
    j, i = hucre
    x, y = izg["x0"] + (i + 0.5) * izg["adim"], izg["y0"] + (j + 0.5) * izg["adim"]

    def yaka(d):                                       # d'nin kuş uçuşu en yakın yerleşiminden hücrelere
        if d not in nok:
            v = Y["nokta"][sahipli[dev == d]]
            nok[d] = (STRtree(v), shapely.get_coordinates(v))
        s = nok[d][1][nok[d][0].nearest(shapely.points(x, y))]
        return _yur_karsi(d, x, y, s[:, 0], s[:, 1], hat)

    yeni = None
    if k in hat and (dev == k).any():
        oteki = yaka(k)
        yeni = max(set(oteki), key=lambda q: (oteki.count(q), str(q)))
        # iki taraftan da sorulur: alıcının yerleşiminden bakınca parça alıcının yakasında kalmalı
        if yeni is not None and (oteki.count(yeni) < YUR_ACIK * len(oteki) or not (dev == yeni).any()
                                 or yaka(yeni).count(None) < YUR_ACIK * len(oteki)):
            yeni = None
    if yeni is None and not deniz:
        return None
    b = _yur_bedel(j, i, izg, kara)[sahipli]
    q = int(np.argmin(b))
    w, c = dev[q], float(b[q])
    if not math.isfinite(c):
        return None
    if yeni is not None and w in (k, yeni):
        return yeni
    if not deniz or w == k or b[dev == k].min(initial=np.inf) < YUR_KAT * max(c, 1.0) or (
            b[(dev != k) & (dev != w)].min(initial=np.inf) < YUR_UCUNCU * max(c, 1.0)):
        return None
    s = Y["yer"][int(sahipli[q])]
    ote = _yur_karsi(w, x, y, np.full(len(x), s[2]), np.full(len(x), s[3]), hat)
    return w if len(ote) - ote.count(None) <= (1 - YUR_ACIK) * len(ote) else None


def _kara_yakin(tarih, govdeler, parcalar, kara, izg):
    """Olağan dolgunun alıcısını düzeltir: denizi aşan ya da antlaşma hattını geçen parça, `_yur_devir`in verdiği
    devlete geçer; öteki parçalara dokunulmaz. Girdiler YALNIZ okunur."""
    import numpy as np
    ag, gercek, out = _gk(tarih), _yur_gercek(govdeler, izg, kara), None
    hat, Y = _yur_hatlar(ag), _yur_graf(izg, kara)
    ezb, yeni_ezb = Y.setdefault("deniz", {}), {}
    for n, p in enumerate(parcalar):
        k, g = p["kim"], p["g"]
        if k not in gercek or p["cins"] in (DAYAMA_CINS, KIRINTI_CINS):
            continue
        t, ps = gercek[k]
        an = (id(g), id(t))
        r = ezb.get(an)
        if r is None:                                  # (canlı nesneler, deniz ötesi mi, hücreler)
            deniz = False
            if not len(t.query(g, predicate="dwithin", distance=TEMAS)):
                cz = shapely.shortest_line(g, ps[int(t.nearest(g))])
                # hazırlanmış karada örnek noktalar: kesişim uzunluğundan ~100 kat hızlı, aynı karar
                nk = shapely.line_interpolate_point(cz, np.linspace(0.02, 0.98, 49), normalized=True)
                deniz = np.count_nonzero(shapely.contains_properly(kara, nk)) < 25
            r = (g, t, deniz, _yur_hucre(g, izg) if deniz or k in hat else None)
        elif r[3] is None and k in hat:
            r = r[:3] + (_yur_hucre(g, izg),)
        yeni_ezb[an] = r
        if r[3] is None:
            continue
        w = _yur_devir(k, r[3], r[2], izg, kara, ag)
        if w is None:
            continue
        if out is None:
            out = list(parcalar)
        out[n] = dict(p, kim=w)
        _KY_SAYAC["devredilen"] += 1
        _KY_SAYAC["km2"] += _km2(g)
    Y["deniz"] = yeni_ezb
    return parcalar if out is None else out


# ═══════════════════════════════════════════════════════════════════════════
# KAPALI BOŞLUK (KBK) — post-it #350/#351 · CLAUDE.md çöl kuralı ③ (Emre, 21 Aralık 2026)
# ═══════════════════════════════════════════════════════════════════════════
# Çevresi TEK devletle (ve denizle) kapalı, içinde başka devlet toprağı ya da sahipsiz yerleşim
# bulunmayan boşluk o devlete boyanır; 403 km kapanış tavanı burada aranmaz.
#   • TEK KOMŞU YETMEZ (DOLGU-YURUYUS-0201): alıcı, karadan sürtünmeli yürüyüşle en yakın devlettir
#     (`_yurut`). Hücrelerin en az YUR_COGUN'u komşununsa komşu; en az YUR_ACIK'ı başka TEK devletinse o;
#     ikisi de değilse boşluk BOŞ kalır. Yerleşimsiz olup `_yur_devir`in başkasına verdiği gövde/dolgu parçası
#     (Bering'i aşan ABD şeridi) komşu sayılmaz. 180° boylamının iki yakası bitişiktir.
#   • Yalnız belgeli çağda (`MOTOR_DOLGU_KBK_GUN`, varsayılan 1884-01-01; tasarım
#     denetim/DOLGU-KAPALI-BOSLUK-TASARIM-1221.md §2-3). Öncesinde 5 günlük menzil kuralı aynen kalır.
#   • Engel: çağıranın verdiği kabile/devletsiz noktalar + o gün dilimi `__BOSLUK__` olan yerleşimler.
#   • Kesit önbelleğinden SONRA eklenir (hat dayama gibi) ⇒ önbellek anahtarı etkilenmez.
# VARSAYILAN KAPALI: MOTOR_DOLGU_KBK=1 açar.
KBK = os.environ.get("MOTOR_DOLGU_KBK") == "1"
KBK_GUN = os.environ.get("MOTOR_DOLGU_KBK_GUN", "1884-01-01")
KBK_CINS = "kapali-bosluk"
# İSTİSNA — GRÖNLAND: ana adanın boş kısmı KBK ile BOYANMAZ. Çöl kuralı ① belgeli egemenlik ister;
# Danimarka'nın 1914'te adanın BÜTÜNÜ üzerindeki egemenliğini gösteren belge OKUNMADI (borç B-MP-4).
# İstisna 5 Nisan 1933'te biter: Uluslararası Daimî Adalet Divanı, Doğu Grönland kararı (Series A/B No. 53,
# m-017898). Nokta, adayı kara maskesinde tanımaya yarar; gövde ve olağan (403 km) dolgu etkilenmez.
KBK_ISTISNA_ADA = {"Grönland": (-42.0, 72.0, "1933-04-05")}      # boylam, enlem, istisnanın bittiği gün
KBK_BOYUN = 0.01             # derece: bundan (×2) dar yarık iki boşluğu tek boşluk yapmaz
# ÇOK KOMŞULU BOŞLUK (K4, DOLGU-KUSUR-0201): `MOTOR_DOLGU_COK_KOMSU=1` ise birden çok devlete değen boşluk o gün
# geçerli antlaşma hatlarıyla bölünür (`_kbk_bol`). Varsayılan kapalı: böyle boşluk boş kalır.
COK_KOMSU = os.environ.get("MOTOR_DOLGU_COK_KOMSU") == "1"
if KBK:
    CINSLER = CINSLER + (KBK_CINS,)
_KBK_BOS = None
_KBK_EZBER = {}
_KBK_ADA = {}                # kara adası sırası → (değen parçaların özeti, boşluk geometrileri): son kesit
_KBK_SAYAC = {"kesit": 0, "parca": 0, "km2": 0.0, "engelli_n": 0, "cok_komsulu_n": 0,
              "istisna_n": 0, "baskasina_n": 0, "belirsiz_n": 0, "hata": 0}


def _kbk_bos_noktalar(ag):
    """`ag` günü dilimi beyanlı boşluk (`__BOSLUK__`) olan yerleşimlerin konumları."""
    global _KBK_BOS
    if _KBK_BOS is None:
        import girdi
        _KBK_BOS = [(_gk(r["f"]), _gk(r["t"]), (y["lon"], y["lat"]))
                    for y in girdi.yukle(sessiz=True) for r in (y.get("s") or [])
                    if r.get("d") == "__BOSLUK__"]
    return [k for f, s, k in _KBK_BOS if f <= ag < s]


def _kbk_bol(c, kim, izg, kara, ag):
    """Çok komşulu boşluk `c`yi, değdiği devletlerin (`kim`) ARALARINDAKİ hatlarla böler: [(devlet, parça)].
    Hattın yönü (`sol_taraf`) ve tek yanlı tampon KULLANILMAZ: ters yazılmış ve kapalı halka hatta yanılırlar.
    Yüzün devleti hücrelerinin yürüyüş etiketidir (`_yurut`: en yakın yerleşim + hattı kesme sayısı); etiketin
    YUR_ACIK'ı tek devletinse ve o devlet yüzü çevreleyen hattın tarafıysa yüz onundur, değilse BOŞ kalır."""
    from shapely.ops import polygonize
    hat = _yur_hatlar(ag)
    cz = []                                            # [(doğru parçası, {iki devlet})]
    for k in sorted(kim):
        if k in hat:
            agac, ps, oteki = hat[k]
            cz += [(ps[int(q)], {k, oteki[int(q)]}) for q in agac.query(c, predicate="dwithin", distance=TEMAS)
                   if oteki[int(q)] in kim and k < oteki[int(q)]]
    if not cz:
        return []
    h_agac = STRtree([q for q, _t in cz])
    per = {}
    for y in polygonize(unary_union([c.boundary] + [q for q, _t in cz])):
        if not c.contains(y.representative_point()):
            continue
        taraf = set().union(*(cz[int(q)][1] for q in h_agac.query(y, predicate="dwithin",
                                                                      distance=TEMAS)))
        pay = _yur_pay(y, izg, kara, ag)
        k = max(pay, key=lambda q: (pay[q], str(q)))
        if k in taraf and pay[k] >= YUR_ACIK:
            per.setdefault(k, []).append(y)
    return [(k, _poli(unary_union(per[k]))) for k in sorted(per)]


def _kapali_bosluk(tarih, govdeler, parcalar, kara, engel=None, izg=None):
    """[{"kim", "cins": "kapali-bosluk", "g"}]. Girdiler YALNIZ okunur."""
    if kara is None or izg is None or _gk(tarih) < _gk(KBK_GUN):
        return []                                      # ızgara yoksa alıcı ölçülemez ⇒ boyanmaz
    ag = _gk(tarih)
    dolu = [(x[0], x[1]) for x in govdeler if x[1] is not None and not x[1].is_empty]
    dolu += [(p["kim"], p["g"]) for p in parcalar if not p["g"].is_empty]
    if not dolu:
        return []
    bos = _kbk_bos_noktalar(_gk(tarih))
    eng = list(shapely.points(bos)) if bos else []
    if engel is not None and not engel.is_empty:
        eng += list(getattr(engel, "geoms", [engel]))
    anahtar = (tuple(sorted((k, _oz(g)) for k, g in dolu)), tuple(sorted(q.wkb for q in eng)),
               tuple(sorted(izg["kim"].items())), id(_yur_hatlar(ag)))
    if anahtar in _KBK_EZBER:
        return _KBK_EZBER[anahtar]
    _KBK_SAYAC["kesit"] += 1
    # tek parçalara ayır: yoksa her küçük ada, değdiği devletin bütün gövdesini birleştirir (kesit 46 sn)
    dolu = [(k, q) for k, g in dolu for q in _parcalar(g)]
    agac, e_agac = STRtree([g for _k, g in dolu]), (STRtree(eng) if eng else None)
    istisna = [shapely.Point(x, y) for x, y, bit in KBK_ISTISNA_ADA.values() if ag < _gk(bit)]
    gercek = {q.wkb for _t, ps in _yur_gercek(govdeler, izg, kara).values() for q in ps}
    sahte = {}

    def komsular(c):
        t = c.buffer(0.05)
        ix = {int(q) for q in agac.query(t, predicate="intersects")}
        for dx, uc in ((360.0, t.bounds[0] < -180.0), (-360.0, t.bounds[2] > 180.0)):    # 180° sarması
            if uc:
                ix |= {int(q) for q in agac.query(shapely.transform(t, lambda a: a + [dx, 0.0]),
                                                  predicate="intersects")}
        kim = set()
        for q in ix:
            if q not in sahte:
                k, g = dolu[q]
                # ucuzdan pahalıya: yerleşimi var mı · etiketleri kendisinin mi · `_yur_devir` başkasına veriyor mu
                sahte[q] = (g.wkb not in gercek and _yur_pay(g, izg, kara, ag).get(k, 0) < 1 - YUR_ACIK
                            and _yur_devir(k, _yur_hucre(g, izg), True, izg, kara, ag) is not None)
            if not sahte[q]:
                kim.add(dolu[q][0])
        return kim

    out = []
    wkb = shapely.to_wkb([g for _k, g in dolu])
    for n, ada in enumerate(_YUR.setdefault("kbk_ada", [q for q in _parcalar(kara) if _km2(q) >= ESIK_KM2])):
        ix = [int(q) for q in agac.query(ada, predicate="intersects")]
        if not ix:
            continue                                   # hiçbir devletin değmediği ada: komşu yok
        if any(ada.covers(q) for q in istisna):
            _KBK_SAYAC["istisna_n"] += 1
            continue
        # boşluğun GEOMETRİSİ yalnız adaya değen parçalara bağlı: dokunulmayan ada yeniden hesaplanmaz
        an = hash(tuple(sorted(wkb[ix])))
        if _KBK_ADA.get(n, (None,))[0] != an:
            cs, b = [], _poli(ada.difference(unary_union([dolu[q][1] for q in ix])))
            for c in _parcalar(_poli(b.buffer(-KBK_BOYUN))):
                if _km2(c) >= ESIK_KM2:
                    c = c.buffer(KBK_BOYUN * 1.5)
                    cs.append(_poli(c.intersection(_poli(shapely.clip_by_rect(b, *c.bounds)))))
            _KBK_ADA[n] = (an, cs)
        for c in _KBK_ADA[n][1]:
            kim = komsular(c)
            if len(kim) > 1:
                _KBK_SAYAC["cok_komsulu_n"] += 1
                if COK_KOMSU and not (e_agac is not None and len(e_agac.query(c, predicate="intersects"))):
                    for k, g in _kbk_bol(c, kim, izg, kara, ag):
                        for q in _parcalar(g):
                            if _km2(q) >= ESIK_KM2:
                                out.append({"kim": k, "cins": KBK_CINS, "g": q})
                                _KBK_SAYAC["bolunen_n"] = _KBK_SAYAC.get("bolunen_n", 0) + 1
                                _KBK_SAYAC["bolunen_km2"] = _KBK_SAYAC.get("bolunen_km2", 0.0) + _km2(q)
                continue
            if e_agac is not None and len(e_agac.query(c, predicate="intersects")):
                _KBK_SAYAC["engelli_n"] += 1
                continue
            pay = _yur_pay(c, izg, kara, ag)
            alici = max(pay, key=lambda q: (pay[q], str(q)))
            if kim and pay.get(next(iter(kim)), 0) >= YUR_COGUN:
                alici = next(iter(kim))
            elif alici is None or pay[alici] < YUR_ACIK:
                _KBK_SAYAC["belirsiz_n"] += 1
                continue
            else:
                _KBK_SAYAC["baskasina_n"] += 1
            for q in _parcalar(c):
                if _km2(q) >= ESIK_KM2:
                    out.append({"kim": alici, "cins": KBK_CINS, "g": q})
                    _KBK_SAYAC["parca"] += 1
                    _KBK_SAYAC["km2"] += _km2(q)
    _KBK_EZBER.clear()                                 # yalnız son kesit: ardışık kesitler çoğu zaman aynı
    _KBK_EZBER[anahtar] = out
    return out


# ── KIRINTI-2912 (B-MP-1): A gövdesinden silinen kırıntı (arac/kirinti.py) `aralıklar`da KIRINTI_KIM adıyla
# gelir. Gövde SAYILMAZ; her kesitte o gün en uzun temaslı komşuya verilir. Kırıntı yoksa (MOTOR_KIRINTI
# kapalı) bu yol hiç çalışmaz.
KIRINTI_KIM = "__KIRINTI__"
KIRINTI_CINS = "kirinti"
KIRINTI_PAY = 0.004          # derece: seyreltmenin bıraktığı kılcal yarık bu payla kapanır
if os.environ.get("MOTOR_KIRINTI") == "1":
    CINSLER = CINSLER + (KIRINTI_CINS,)
_KIRINTI_SAYAC = {"verilen": 0, "km2": 0.0, "komsusuz": 0, "hata": 0}


def _kirinti_dolgu(kirintilar, govdeler, parcalar, kara):
    """[{"kim", "cins": "kirinti", "g"}] — kırıntının boş kalan yeri, en uzun temaslı komşunun."""
    dolu = [(x[0], x[1]) for x in govdeler if x[1] is not None and not x[1].is_empty]
    dolu += [(p["kim"], p["g"]) for p in parcalar]
    dolu = [(k, q) for k, g in dolu for q in _parcalar(g)]
    if not dolu:
        return []
    agac, out = STRtree([g for _k, g in dolu]), []
    bekleyen = [q for kr in kirintilar for q in _parcalar(kr)]
    while bekleyen:                       # yalnız başka kırıntıya değen kırıntı, o devredilince sırasını alır
        kalan = []
        for q in bekleyen:
            cev = q.buffer(0.035)           # kirinti.CEVRE'den (0,03) geniş: silinen her parçanın komşusu bulunur
            yer = [(k, _poli(shapely.clip_by_rect(g, *cev.bounds)))
                   for k, g in (dolu[int(i)] for i in agac.query(cev, predicate="intersects"))]
            yer += [(o["kim"], o["g"]) for o in out if o["g"].intersects(cev)]
            temas = {}
            for k, g in yer:
                temas[k] = temas.get(k, 0.0) + g.intersection(cev).area
            if not temas:
                kalan.append(q)
                continue
            bos = q.buffer(KIRINTI_PAY).difference(unary_union([g for _k, g in yer]))
            if kara is not None:
                bos = bos.intersection(_poli(shapely.clip_by_rect(kara, *cev.bounds)))
            for b in _parcalar(_poli(bos)):
                if _km2(b) >= 0.1:
                    out.append({"kim": min(temas, key=lambda k: (-temas[k], k)), "cins": KIRINTI_CINS, "g": b})
                    _KIRINTI_SAYAC["verilen"] += 1
                    _KIRINTI_SAYAC["km2"] += _km2(b)
        if len(kalan) == len(bekleyen):
            _KIRINTI_SAYAC["komsusuz"] += len(kalan)
            break
        bekleyen = kalan
    return out


def kesit_dolgu_cagli(tarih, govdeler, kara=None, kara_hazir=None, r_km=None, **kw):
    """`_kesit_dolgu_dayamali` + (bayrakla) kırıntının devri + (bayrakla) kapalı boşluk."""
    kirintilar = [x[1] for x in govdeler if x[0] == KIRINTI_KIM]
    if kirintilar:
        govdeler = [x for x in govdeler if x[0] != KIRINTI_KIM]
    parcalar, rapor = _kesit_dolgu_dayamali(tarih, govdeler, kara, kara_hazir, r_km=r_km, **kw)
    if kirintilar:
        try:
            parcalar = list(parcalar) + _kirinti_dolgu(kirintilar, govdeler, parcalar, kara)
        except Exception as e:
            _KIRINTI_SAYAC["hata"] += 1
            _hata("kirinti", "-", e)
    if ISITMA:
        return parcalar, rapor
    if KARA_YAKIN and kara is not None and kw.get("izgara") is not None:
        try:
            parcalar = _kara_yakin(tarih, govdeler, parcalar, kara, kw["izgara"])
        except Exception as e:
            _KY_SAYAC["hata"] += 1
            _hata("kara-yakin", "-", e)
    if not KBK:
        return parcalar, rapor
    try:
        ek = _kapali_bosluk(tarih, govdeler, parcalar, kara, kw.get("engel"), kw.get("izgara"))
    except Exception as e:
        _KBK_SAYAC["hata"] += 1
        _hata("kapali-bosluk", "-", e)
        ek = []
    return (list(parcalar) + ek if ek else parcalar), rapor


def _kesit_dolgu_dayamali(tarih, govdeler, kara=None, kara_hazir=None, r_km=None, **kw):
    """`kesit_dolgu` + MÖ kısıtı (bkz. `MO_YARICAP_KM`) + (bayrakla) hatta dayama."""
    if not DAYAMA or ISITMA:             # ısıtma işçisi sonucu atar; dayama önbelleğe yazılmaz, hesabı boşa gider
        return _kesit_dolgu_cagli(tarih, govdeler, kara, kara_hazir, r_km=r_km, **kw)
    parcalar, rapor = _kesit_dolgu_cagli(tarih, govdeler, kara, kara_hazir, r_km=r_km, **kw)
    ek = _hatta_dayama(tarih, govdeler, parcalar, kara_hazir, kw.get("engel"))
    if ek:
        parcalar = list(parcalar) + ek        # önbellekten gelen liste YERİNDE değiştirilmez
        rapor = dict(rapor)
        rapor["dayama_n"] = len(ek)
        rapor["dayama_km2"] = sum(_km2(x["g"]) for x in ek)
    return parcalar, rapor


def _kesit_dolgu_cagli(tarih, govdeler, kara=None, kara_hazir=None, r_km=None, **kw):
    """`kesit_dolgu` + MÖ kısıtı (bkz. `MO_YARICAP_KM`). MS günlerinde birebir `kesit_dolgu`."""
    global ESIK_KM2
    if not (MO_YARICAP_KM > 0 and _gk(tarih) < _gk("0001-01-01")):
        return kesit_dolgu(govdeler, kara, kara_hazir, r_km=r_km, **kw)
    eski = ESIK_KM2
    ESIK_KM2 = MO_ESIK_KM2
    try:
        return kesit_dolgu(govdeler, kara, kara_hazir,
                           r_km=min(YARICAP_KM if r_km is None else r_km, MO_YARICAP_KM), **kw)
    finally:
        ESIK_KM2 = eski


def kesit_dolgu(govdeler, kara=None, kara_hazir=None, r_km=None, izgara=None, duvar=None, engel=None):
    """Bir kesitteki (tek tarih) bütün A gövdelerinden dolgu parçaları üretir.

    govdeler : [(kim, shapely geometrisi)] — kim = devlet kimliği (boya anahtarı)
    Döner    : (parcalar, rapor)
        parcalar = [{"kim":…, "cins":…, "g": geometri}]
        rapor    = {"engellendi": [(kim, km2)], "talep_km2": …, "yazilan_km2": …}
    """
    r_km = YARICAP_KM if r_km is None else r_km
    # MOTOR-YAMA-5GUN-B-1118: kesit bağlamı (bkz. modül başındaki blok). `izgara` yoksa Voronoi,
    # `duvar` yoksa duvarsız, `engel` yoksa her delik adaydır.
    _CTX["izgara"], _CTX["duvar"], _CTX["engel"] = izgara, duvar, engel
    _CTX["kara_hazir"], _CTX["kara"] = kara_hazir, kara
    # Girdi ikili (kim, g) ya da üçlü (kim, g, önbellek_anahtarı) olabilir.
    _gir = [(x[0], _temiz(x[1]), (x[2] if len(x) > 2 else None))
            for x in govdeler]
    _gir = [x for x in _gir if not x[1].is_empty]
    # 🔴 KANONİK SIRA — önbellekten okunan ile yeniden hesaplananın BİT BİT
    #    aynı olması bu satıra bağlı (bkz. KURAL_SURUM başlığı).
    _gir.sort(key=lambda x: (x[0], _oz(x[1])))
    govdeler = [(k, g) for k, g, _a in _gir]
    anahtarlar = [a for _k, _g, a in _gir]
    # 🔴 SÜRE ÜÇ KOVAYA AYRI AYRI YAZILIR. Sebebi bir hata: "sürenin %99'u
    #    kapanıştır" diye yazmıştım, ölçüm çürüttü (gerçek ~%10). Toplam
    #    süre hangi adımın pahalı olduğunu SÖYLEMİYOR; ayrı ayrı ölçülmeyen
    #    bir maliyet, yanlış yere yapılan bir iyileştirme demektir.
    rapor = {"engellendi": [], "talep_km2": 0.0, "yazilan_km2": 0.0,
             "cekismeli_km2": 0.0,
             "sn_kapanis": 0.0, "sn_cekisme": 0.0, "sn_cins": 0.0}
    _AKTIF["rapor"] = rapor
    _hata0 = _AKTIF.get("hata", 0)          # DOLGU-HATA-1203: bu kesitte hata olduysa kesit kaydı yazılmaz
    if not govdeler:
        return [], rapor

    # ── KOŞULAR ARASI ÖNBELLEK ②: bütün kesit ──────────────────────────
    # Anahtar KESİTTEKİ HER GÖVDEYİ taşır (kim + içerik özeti, sıralı) —
    # paylaşım ve engelleme komşulara baktığı için kapsam bu olmak zorunda.
    _kara_oz = getattr(kara_hazir, "oz", "kara-yok")
    # 🔴 YOL ANAHTARA GİRER. İki yol AYNI sonucu vermeli — ama bunu SINAV
    #    ispatlar, anahtar VARSAYMAZ. Yol anahtarda olmasaydı "butun"un
    #    yazdığı kesidi "devlet" okur ve aynılık sınavı kendi kendini
    #    doğrulardı (boş küme her öngörüyü doğrular ailesinin yeni üyesi).
    _kesit_an = _ONB.anahtar(
        "dolgu2_kesit", YOL, _kara_oz, "%.4f" % r_km,
        "|".join("%s=%s" % (k, _oz(g)) for k, g in govdeler),
        _ctx_oz("", sorted({k for k, _g in govdeler})),
        "|".join("%s=%s" % (k, _oz(v)) for k, v in sorted((duvar or {}).items())))
    _yerel_baglam(_kara_oz, r_km)
    _var, _deger = _ONB.oku("dolgu2_kesit", _kesit_an)
    _AKTIF["onb_atla"] = False
    if _var:
        _c = _kesit_coz(_deger)
        if _c is not None:
            # DOLGU-HAYALET-1204: önbellekteki kesit ÇAKIŞMALIYSA (kabul dışı sonuç) ve
            # DOLGU_CAKISMALI_YENIDEN=1 ise kesit — devlet ezberi ve devlet önbelleği OKUNMADAN — yeniden
            # hesaplanır ve kayıtların üstüne yazılır. Çakışmasız kesitlere dokunmaz (bit bit aynı kalır).
            if _CAKISMALI_YENIDEN and (_c[1] or {}).get("cakisma_n", 0) > 0:
                ILERLEME["kesit_yeniden"] = ILERLEME.get("kesit_yeniden", 0) + 1
                print("      [DOLGU YENİDEN] %s: önbellekteki kesit çakışmalı (%d çift) → yeniden hesap" % (
                    _AKTIF.get("tarih", "?"), _c[1]["cakisma_n"]), flush=True)
                _AKTIF["onb_atla"] = True
            else:
                ILERLEME["kesit_disk"] += 1
                return _c

    # 🔴 `a_hep` (bütün dünyanın o günkü sahipli toprağı) ARTIK TEK PARÇA
    #    OLARAK KULLANILMIYOR — ve sebebi ölçüldü, tahmin edilmedi:
    #    `a_hep.difference(g)` her gövde için bir kez koşuyordu ve shapely
    #    **`GEOSException: bad allocation`** ile düştü (20 Eylül, 3 kesitlik
    #    dar dilim, kesit 1'de 40+ gövde). Yani kusur yavaşlık değil, ÇÖKME.
    # ⇒ Aynı sorunun aynı çaresi: İNDEKS. Gövdeler bir STRtree'ye konur;
    #   bir talep yalnız KENDİ KUTUSUNA değen gövdelerle karşılaştırılır.
    #   Sonuç birebir aynıdır — kutusuna değmeyen gövde ne engelleyebilir
    #   ne de çıkarılacak bir şey katabilir.
    from shapely import STRtree
    _g_liste = [g for _, g in govdeler]
    _g_agac = STRtree(_g_liste)

    # 🔴 KOMŞU BİRLEŞİMİ EZBERLENİR. Ölçüldü (20 Eylül, adım adım karne):
    #    `cins` adımı kesit başına ~200 sn yiyordu ve içinde 635 parça için
    #    635 ayrı `unary_union` vardı. Oysa yan yana duran parçaların KOMŞU
    #    KÜMESİ çoğu zaman AYNIDIR — birleşim de aynı. Anahtar komşu indeks
    #    demeti; aynı demet ikinci kez birleştirilmez.
    _yakin_onb = {}

    def _yakin(alan, haric_ix=None):
        """`alan`ın kutusuna değen gövdelerin birleşimi (kendisi hariç)."""
        try:
            ix = [int(q) for q in _g_agac.query(alan)]
        except Exception:
            ix = list(range(len(_g_liste)))
        ix = tuple(sorted(q for q in ix if q != haric_ix))
        if not ix:
            return Polygon()
        v = _yakin_onb.get(ix)
        if v is None:
            try:
                v = _temiz(unary_union([_g_liste[q] for q in ix]))
            except Exception:
                v = Polygon()
            _yakin_onb[ix] = v
        return v

    # ── ① HAM TALEPLER — komşuya BAKMAYAN kapanışlar ───────────────────
    # Bu adım her iki yolun da ortağıdır ve tamamen YERELDİR: bir gövdenin
    # ham talebi yalnız o gövdeye, karaya ve kural sürümüne bağlıdır.
    ham = []
    talepler = []
    for _ix, (kim, g) in enumerate(govdeler):
        # 🔴 YAVAŞ GÖVDE SESSİZ KALMAZ. Bu işin ilk sınavı "hangi adımda
        #    takıldığı" bilinmediği için iki kez boşa koştu; artık eşiği aşan
        #    her gövde ADIYLA basılıyor. Ölçülemeyen yavaşlık, düzeltilemez.
        _an = anahtarlar[_ix]
        _TALEP_SAYAC["istek"] += 1
        t = _TALEP_ONB.get(_an) if _an is not None else None
        if t is not None:
            _TALEP_SAYAC["isabet"] += 1          # süreç içi (aynı koşu)
        else:
            # ── KOŞULAR ARASI ÖNBELLEK ①: tek gövdenin kapanışı ────────
            # Kapanış komşuya BAKMAZ ⇒ anahtarında komşu YOK. Bir devletin
            # gövdesi değişirse yalnız onun kapanışı ıskalar; ötekiler
            # bütün koşular boyunca isabet eder. Emre'nin lego ilkesinin
            # süreyi taşıyan yarısı budur.
            _tan = _ONB_TALEP.anahtar("dolgu2_talep", _kara_oz, "%.4f" % r_km, _oz(g))
            _v, _t = _ONB_TALEP.oku("dolgu2_talep", _tan)
            if _v:
                t = _t
                ILERLEME["kapanis_disk"] += 1
            else:
                _mv = False
                if _ONB_MIRAS is not None:
                    _mv, _mt = _ONB_MIRAS.oku("dolgu2_talep", _ONB_MIRAS.anahtar(
                        "dolgu2_talep", _kara_oz, "%.4f" % r_km, _oz(g)))
                if _mv:
                    t = _mt
                    ILERLEME["kapanis_miras"] += 1
                else:
                    _tb = time.time()
                    try:
                        t = _talep(g, kara_hazir, kara, r_km)
                    except Exception as e:           # DOLGU-HATA-1203: bu devletin bu gün kapanışı yok
                        _hata("kapanis", kim, e)
                        ham.append(Polygon())
                        continue                     # önbelleğe YAZILMAZ
                    _gec = time.time() - _tb
                    rapor["sn_kapanis"] += _gec
                    ILERLEME["kapanis_hesap"] += 1
                    if _gec > 4.0:
                        print("      [yavas] %-28s %.1f sn (kapanis)" % (kim, _gec),
                              flush=True)
                _ONB_TALEP.yaz("dolgu2_talep", _tan, t)
            if _an is not None:
                _TALEP_ONB[_an] = t
                _TALEP_SIRA.append(_an)
                while len(_TALEP_SIRA) > _TALEP_TAVAN:
                    _TALEP_ONB.pop(_TALEP_SIRA.pop(0), None)
        ham.append(t)

    # ── YOL AYRIMI ─────────────────────────────────────────────────────
    # "devlet" (varsayılan): birim TEK DEVLET + 1 SIÇRAMA komşuluğu.
    # "butun": eski tek parça hesap — BİT BİT AYNILIK SINAVININ karşı tarafı.
    if YOL == "devlet":
        parcalar, _anlar = _yol_devlet(govdeler, ham, rapor, _kara_oz, r_km,
                                       _g_agac, _g_liste)
        # MOTOR-YAMA-5GUN-B-1118 KABUL SAYACI: duvar uygulandıktan sonra hâlâ duvarın içinde kalan
        # dolgu. Sıfır olmalı; sıfır değilse parça ADIYLA basılır (sessiz geçmez). Bu sayaç `rapor`da
        # taşınır ⇒ önbellekten gelen kesitte de sayılır.
        rapor["duvar_gecen_n"], rapor["duvar_gecen_km2"] = 0, 0.0
        if duvar:
            for pc in parcalar:
                dv = duvar.get(pc["kim"])
                if dv is None or dv.is_empty:
                    continue
                try:
                    ic = _km2(_temiz(pc["g"].intersection(dv))) if pc["g"].intersects(dv) else 0.0
                except Exception:
                    _yut("duvar:sayac (sayılamadı)")
                    continue
                if ic >= 1.0:
                    rapor["duvar_gecen_n"] += 1
                    rapor["duvar_gecen_km2"] += ic
                    print("      [DUVAR AŞILDI] %s %s %.1f km²" % (pc["kim"], pc["cins"], ic),
                          flush=True)
        # DOLGU-PAYLASIM-1130 KABUL SAYACI: dolgu × dolgu ve dolgu × A-gövde çakışması (0 olmalı).
        rapor["cakisma_n"], rapor["cakisma_km2"] = _cakisma_denetle(parcalar, govdeler)
        if _AKTIF.get("hata", 0) == _hata0:
            _ONB.yaz("dolgu2_kesit", _kesit_an, ("ref-1", _anlar, rapor))
        return parcalar, rapor

    for _ix, (kim, g) in enumerate(govdeler):
        t = ham[_ix]
        if t.is_empty:
            continue
        # 🔴 ENKLAV KURALI: BÜTÜN devletlerin A toprağı çıkarılır. Kapanışın
        #    başka devletin toprağına denk gelen bölümü DOLGU OLMAZ; orada
        #    köprü kurulmadığı için parça gerçek enklav olarak raporlanır.
        _oteki = _yakin(t, _ix)
        if not _oteki.is_empty:
            engel = _temiz(t.intersection(_oteki))
            if not engel.is_empty:
                km2 = _km2(engel)
                if km2 >= ESIK_KM2:
                    rapor["engellendi"].append((kim, round(km2, 1)))
            t = _temiz(t.difference(_oteki))
        if t.is_empty:
            continue
        rapor["talep_km2"] += _km2(t)
        talepler.append((kim, g, t))

    if not talepler:
        return [], rapor

    # ── ÇEKİŞME: aynı alanı birden çok devlet istiyor mu? ───────────────
    # 🔴 BU DÖNGÜ O(n²) İDİ ve ÖLÇÜM onu kusurun ASIL yeri olarak gösterdi.
    #    Koşu C (20 Eylül): kapanışların %97,7'si önbellekten geldiği hâlde
    #    kesit HÂLÂ 257 sn sürdü. Yani daha önce yazdığım "sürenin %99'u
    #    kapanıştır" hükmü ÇÜRÜDÜ — kapanış kesitin ancak ~%10'uymuş.
    #    Kalanı buydu: 234 talep × 234 talep = 54.756 çift, her biri için
    #    `envelope.intersects` ve çoğu için gerçek `intersection`.
    # ⇒ Aynı ailenin aynı çaresi (KaraIndeks · gövde ağacı): İNDEKS.
    #   Bir talep yalnız KENDİ KUTUSUNA değen taleplerle karşılaştırılır.
    #   Sonuç birebir aynı — kutusu değmeyen talep zaten kesişemezdi, eski
    #   döngü de onu `envelope.intersects` ile eliyordu.
    _t_liste = [t for _k, _g, t in talepler]
    _t_agac = STRtree(_t_liste)
    _sn_c = time.time()
    atamalar = []       # (kim, geometri, cins_zorla)
    for i, (kim, g, t) in enumerate(talepler):
        ozel = t
        cekisme = []
        try:
            _komsu = [int(q) for q in _t_agac.query(t) if int(q) != i]
        except Exception:
            _komsu = [j for j in range(len(talepler)) if j != i]
        _cik = []
        for j in _komsu:
            kim2, g2, t2 = talepler[j]
            ort = _temiz(t.intersection(t2))
            if ort.is_empty or _km2(ort) < ESIK_KM2:
                continue
            cekisme.append((kim2, g2, ort))
            _cik.append(t2)
        # 🔴 TEK ÇIKARMA, k tane değil. Eskiden her çekişen komşu için ayrı
        #    `ozel = ozel.difference(t2)` koşuyordu; her adım yeni bir
        #    geometri kuruyor ve bir sonrakine girdi oluyordu. Birleşimi bir
        #    kez alıp BİR KEZ çıkarmak aynı sonucu verir (küme cebiri:
        #    A−B−C = A−(B∪C)) ve ara geometrileri hiç kurmaz.
        if _cik:
            try:
                ozel = _temiz(ozel.difference(unary_union(_cik)))
            except Exception:
                for _x in _cik:
                    ozel = _temiz(ozel.difference(_x))
        if not ozel.is_empty:
            atamalar.append((kim, g, ozel, None))
        for kim2, g2, ort in cekisme:
            if kim2 < kim:
                continue            # her çift BİR KEZ işlensin (belirlenim)
            rapor["cekismeli_km2"] += _km2(ort)
            for k3, par in _paylas(ort, [(kim, g), (kim2, g2)]):
                if not par.is_empty:
                    g3 = g if k3 == kim else g2
                    atamalar.append((k3, g3, par, "paylasim"))

    rapor["sn_cekisme"] = time.time() - _sn_c
    _sn_k = time.time()
    parcalar = []
    for kim, g, alan, zorla in atamalar:
        for p in _parcalar(alan):
            if _km2(p) < ESIK_KM2:
                continue
            p2 = _temiz(p.simplify(SADE_TOL, preserve_topology=True))
            if p2.is_empty:
                continue
            # `_cins` AĞIZ ölçüyor: parçanın hiçbir A toprağına değmeyen yüzü.
            # Tampon PARÇA ÖLÇEĞİNDE kurulur (dünya ölçeğinde değil) — aynı
            # cevap, `bad allocation` riski yok.
            c = zorla or _cins(p, g, _temiz(_yakin(p).union(g).buffer(TEMAS)))
            rapor["yazilan_km2"] += _km2(p2)
            parcalar.append({"kim": kim, "cins": c, "g": p2})
    rapor["sn_cins"] = time.time() - _sn_k
    # Kesit sonucu koşular arası önbelleğe. Değer pickle'dır ⇒ shapely
    # geometrisi WKB olarak birebir geri döner (`motor_onbellek` sözleşmesi:
    # "okunan sonuç hesaplananla BİT BİT aynı").
    if _AKTIF.get("hata", 0) == _hata0:
        _ONB.yaz("dolgu2_kesit", _kesit_an, (parcalar, rapor))
    return parcalar, rapor


# ═══════════════════════════════════════════════════════════════════════════
# ⑤ HAVUZLAMA — A ile BİREBİR AYNI iki kademeli şema (js/app.js parcaCoz)
# ═══════════════════════════════════════════════════════════════════════════
def _halka_koord(p, ondalik=5):
    def h(cs):
        out, son = [], None
        for x, y in cs:
            k = [round(x, ondalik), round(y, ondalik)]
            if k != son:
                out.append(k)
            son = k
        return out
    return [h(p.exterior.coords)] + [h(i.coords) for i in p.interiors]


class Havuz(object):
    """`uret_petek.py` `havuza()` ile aynı sözleşme: halka havuzu + parça
    havuzu. `js/app.js` `parcaCoz` bu ikisini bekler — "ya tam ya hiç"."""

    def __init__(self):
        self.halka, self.halka_ix = [], {}
        self.parca, self.parca_ix = [], {}

    def ekle(self, p):
        ks = []
        for halka in _halka_koord(p):
            k = _hlo.blake2b(json.dumps(halka, separators=(",", ":")).encode("ascii"), digest_size=16).digest()
            j = self.halka_ix.get(k)
            if j is None:
                j = len(self.halka)
                self.halka.append(halka)
                self.halka_ix[k] = j
            ks.append(j)
        pk = json.dumps(ks, separators=(",", ":"))
        j = self.parca_ix.get(pk)
        if j is None:
            j = len(self.parca)
            self.parca.append(ks)
            self.parca_ix[pk] = j
        return j


def _birlestir(kayitlar, acik, yeni, a, bitis, cins_sayac):
    """KAYIT BAZLI dönem birleştirme. Anahtar = (devlet, cins, halka dizisi).

    🔴 Eski hâl "kesidin TÜM imzası aynıysa uzat, değilse BÜTÜN kesidi yeniden
       yaz"dı: dünyanın herhangi bir yerinde bir gövde değişince o kesidin 880
       kaydı topluca tekrarlanıyordu (3.007 kesit × ~880 ≈ yüzlerce MB, 100 MiB
       eşiğinin çok üstü). Şimdi yalnız DEĞİŞEN parçanın kaydı açılır; aynı
       parça önceki kesitten (`t == a`) sürüyorsa kaydın `t`si uzatılır."""
    for r in yeni:
        key = (r["k"], r["c"], tuple(r["p"]))
        onc = acik.get(key)
        if onc is not None and onc["t"] == a:
            onc["t"] = bitis
        else:
            kayitlar.append(r)
            acik[key] = r
            cins_sayac[r["c"]] = cins_sayac.get(r["c"], 0) + 1


def js_yaz(yol, kayitlar, havuz, izi=None, ek_yorum=""):
    """data/dolgu.js — ad alanı `window.DOLGU_*` (D225: dosya verilirken
    değişken adı da verilir)."""
    s = ("// Otomatik üretildi — elle düzenlemeyin. Betik: arac/dolgu.py\n"
         "// B GÖRÜNÜMÜ dolgu katmanı: A'nın ÜSTÜNE çizilen boşluk/koridor/\n"
         "// enklav bağı/paylaşım parçaları. A'ya HİÇ DOKUNULMAZ.\n"
         "// DOLGU[].p, DOLGU_PARCA_HALKA havuzuna indekstir; o da\n"
         "// DOLGU_PARCALAR (halka havuzu) indeksleri taşır — donemler.js ile\n"
         "// AYNI şema, js/app.js parcaCoz birebir çözer.\n"
         "// cins: bosluk · koridor · enklav-bag · paylasim\n")
    if ek_yorum:
        s += ek_yorum
    s += ("window.DOLGU_PARCALAR = "
          + json.dumps(havuz.halka, separators=(",", ":")) + ";\n")
    s += ("window.DOLGU_PARCA_HALKA = "
          + json.dumps(havuz.parca, separators=(",", ":")) + ";\n")
    s += ("window.DOLGU = "
          + json.dumps(kayitlar, ensure_ascii=False,
                       separators=(",", ":")) + ";\n")
    if izi is not None:
        s += ("window.DOLGU_IZI = "
              + json.dumps(izi, separators=(",", ":"), sort_keys=True) + ";\n")
    io.open(yol, "w", encoding="utf-8").write(s)
    return os.path.getsize(yol)


# ═══════════════════════════════════════════════════════════════════════════
# ⑥ KOŞU İÇİNDEN ÇAĞRI — Emre'nin "TEK KOŞU" şartı
# ═══════════════════════════════════════════════════════════════════════════
def kosudan(araliklar, kara, cikti, ilerleme=None, kesit_sinir=0, ufuk_gun=None,
            izgara_fn=None, duvar_fn=None, engel_fn=None):
    """`uret_petek.py` A çıktısını yazdıktan SONRA bunu çağırır.

    ufuk_gun (UFUK-BANT-1117, Emre kararı: dolgu bantla değişir): verilirse kapanış yarıçapı
    `r = ufuk_gun × 40,32 / 2` km olur (5 → 100,8 · 7 → 141,1 · 10 → 201,6). Önbellek anahtarına
    `r_km` girdiği için üç yarıçap birbirini bozmaz. None ⇒ modül varsayılanı (UFUK_GUN).

    izgara_fn / duvar_fn / engel_fn (MOTOR-YAMA-5GUN-B-1118): kesit günü `a` verilince sırasıyla
      sürtünmeli paylaşım ızgarası · {kim: hat duvarı} · delik engeli (MultiPoint) döndüren işlevler
      (`uret_petek.py` verir). None ⇒ o kural kapalı (yamadan önceki davranış).
    araliklar : [(f, t, kim, geometri)] — A'nın BELLEKTEKİ gövdeleri.
                Dosyadan okumaz: aynı koşudur, geometri zaten elde.
    🔴 A'YA HİÇ DOKUNMAZ: girdi salt okunur, çıktı AYRI dosyadır. Bu işlev
       patlasa bile A yazılmıştır (çağıran tarafta try/except — `gosterim_
       duzelt`in "süs patlarsa koşuyu öldürmesin" deseninin aynısı).
    Döner: (kayit_sayisi, dosya_boyutu, cins_sayac, sure)
    """
    t0 = time.time()
    tarihler = sorted({a[0] for a in araliklar}, key=_gk)
    if kesit_sinir:
        tarihler = tarihler[:kesit_sinir]
    if os.environ.get("DOLGU_AYRI_SUREC") == "1":
        # ── AYRI SÜREÇ (DOLGU-YEREL-1127; tasarım: oturumlar/TASARIM-B-DOLGU-AYRI-SUREC-1125.md) ──
        # Koşu 40'ta Ⓑ, motorun 16 GB'lık belleği içinde 183 saat koştu ve A'nın çıktıları
        # (`donemler.js`, `petek_govde.js`) Ⓑ'den SONRA yazıldığı için hiç yazılamadı. Burada Ⓑ'nin
        # okuduğu her şey (gövdeler · kara · kesit bağlamı) diske bir ANLIK GÖRÜNTÜ olarak yazılır ve
        # işlev hemen döner: motor A çıktılarını yazıp biter, belleğini iade eder. Dolgu sonra küçük,
        # durdurulup sürdürülebilir bir süreçte hesaplanır: `py arac/dolgu.py --anlik <dizin>`.
        # Hata olursa İSTİSNA yükselir (süreç içi hesaba DÖNÜLMEZ): çağıran yakalar, A yazılır.
        dizin = os.environ.get("DOLGU_ANLIK_DIZIN") or os.path.join(
            os.path.dirname(os.path.dirname(os.path.abspath(cikti))), "_dolgu_anlik")
        boy = anlik_yaz(dizin, araliklar, kara, cikti, tarihler, ufuk_gun,
                        izgara_fn, duvar_fn, engel_fn)
        print("  Ⓑ dolgu: AYRI SÜREÇ — anlık görüntü yazıldı: %s (%.0f MB, %d aralık, %d kesit, "
              "%.0f sn). `%s` BU SÜREÇTE YAZILMADI; hesap: py arac/dolgu.py --anlik \"%s\"" % (
                  dizin, boy / 2.0 ** 20, len(araliklar), len(tarihler), time.time() - t0,
                  os.path.basename(cikti), dizin), flush=True)
        return 0, 0, {c: 0 for c in CINSLER}, time.time() - t0

    def _baglam(n, a):
        return (izgara_fn(a) if izgara_fn else None, duvar_fn(a) if duvar_fn else None,
                engel_fn(a) if engel_fn else None)
    return _kesit_dongusu(araliklar, kara, cikti, tarihler, ufuk_gun, _baglam, ilerleme, t0)


def _kesit_dongusu(araliklar, kara, cikti, tarihler, ufuk_gun, baglam_fn, ilerleme=None, t0=None):
    """Kesit kesit dolgu + `cikti` yazımı. `baglam_fn(n, a)` → (izgara, duvar, engel).
    Hem süreç içi yol (`kosudan`) hem ayrı süreç (`anlik_kos`) BU döngüyü koşturur."""
    t0 = time.time() if t0 is None else t0
    _ug = UFUK_GUN if ufuk_gun is None else float(ufuk_gun)
    _r_km = (YARICAP_KM if ufuk_gun is None else _ug * KM_GUN / 2.0)
    kara_hazir = KaraIndeks(kara) if kara is not None else None
    havuz, kayitlar = Havuz(), []
    cins_sayac = {c: 0 for c in CINSLER}
    acik = {}
    _ar_gun = [(_gk(f), _gk(t)) for f, t, _k, _g in araliklar]
    # Parça → havuz indeksleri ezberi. Art arda kesitlerde parçaların ~%99'u AYNI nesnedir (devlet
    # sonucu süreç içi ezberden gelir); eskiden her kesitte her parçanın bütün köşeleri yeniden
    # yuvarlanıp JSON metnine çevriliyordu (4.000+ kesit × ~1.600 parça).
    _pix = {}
    # DOLGU-YEREL-1127 — SAYAÇSIZ AŞAMA OLMAZ. Koşu 40'ta Ⓑ 183 saat koştu ve kaçıncı kesitte olduğu,
    # ne kadar kaldığı HİÇBİR YERDE yazmıyordu; "takıldı mı, yavaş mı" 6 gün ölçülemedi. Artık en geç
    # `DOLGU_ILERLEME_SN` (300) saniyede bir satır basılır: kesit n/N, tarih, geçen süre, son
    # dilimin hızıyla tahminî kalan, hesabın nereden geldiği (hesap / bellek / disk) ve bellek.
    _il_sn = float(os.environ.get("DOLGU_ILERLEME_SN", "300") or "300")
    _il_son, _il_n, _il_h = time.time(), 0, 0
    try:
        import psutil as _ps
        _surec = _ps.Process()
    except Exception:
        _surec = None
    print("  Ⓑ dolgu: %d kesit (%s … %s) · yarıçap %.1f km" % (
        len(tarihler), tarihler[0] if tarihler else "-", tarihler[-1] if tarihler else "-", _r_km),
        flush=True)
    for n, a in enumerate(tarihler, 1):
        if time.time() - _il_son >= _il_sn:
            _simdi = time.time()
            _hiz = (_simdi - _il_son) / max(1, n - 1 - _il_n)          # sn/kesit, son dilim
            try:
                _bel = " · bellek %.1f GB" % (_surec.memory_info().rss / 2.0 ** 30) if _surec else ""
            except Exception:
                _bel = ""
            print("    Ⓑ kesit %d/%d (%s) · geçen %.1f sa · son dilim %.1f sn/kesit · tahminî kalan "
                  "%.1f sa · devlet: hesap %d (son dilimde %d) / bellekten %d / diskten %d · "
                  "kapanış: hesap %d / miras %d / diskten %d · hazır kesit %d · kayıt %d%s" % (
                      n - 1, len(tarihler), a, (_simdi - t0) / 3600.0, _hiz,
                      _hiz * (len(tarihler) - n + 1) / 3600.0, ILERLEME["devlet_hesap"],
                      ILERLEME["devlet_hesap"] - _il_h, ILERLEME["devlet_bellek"],
                      ILERLEME["devlet_disk"], ILERLEME["kapanis_hesap"],
                      ILERLEME["kapanis_miras"], ILERLEME["kapanis_disk"],
                      ILERLEME["kesit_disk"], len(kayitlar), _bel), flush=True)
            _il_son, _il_n, _il_h = _simdi, n - 1, ILERLEME["devlet_hesap"]
        # Önbellek anahtarı = aralık indeksi (bkz. `_TALEP_ONB` başlığı).
        _ag = _gk(a)
        govdeler = [(araliklar[_ai][2], araliklar[_ai][3], _ai)
                    for _ai, (_gf, _gt) in enumerate(_ar_gun) if _gf <= _ag < _gt]
        _izg, _dv, _en = baglam_fn(n, a)
        _AKTIF["tarih"] = a
        try:
            parcalar, _rapor = kesit_dolgu_cagli(
                a, govdeler, kara, kara_hazir, r_km=_r_km, izgara=_izg, duvar=_dv, engel=_en)
        except Exception as e:              # DOLGU-HATA-1203: bu günün dolgusu YOK; döngü sürer
            _hata("kesit", "%d gövde" % len(govdeler), e)
            parcalar, _rapor = [], {}
        SAYAC["duvar_gecen_n"] += _rapor.get("duvar_gecen_n", 0)
        SAYAC["duvar_gecen_km2"] += _rapor.get("duvar_gecen_km2", 0.0)
        SAYAC["cakisma_n"] += _rapor.get("cakisma_n", 0)
        SAYAC["cakisma_km2"] += _rapor.get("cakisma_km2", 0.0)
        for _k in ("yuz_n", "hucre_sahip", "hucre_en_yakin", "hayalet_n", "hayalet_km2"):
            SAYAC[_k] += _rapor.get(_k, 0)
        bitis = tarihler[n] if n < len(tarihler) else "9999-12-31"
        yeni = []
        for pc in parcalar:
            _v = _pix.get(id(pc))
            if _v is None or _v[0] is not pc:
                if len(_pix) > 300000:
                    _pix.clear()
                _v = (pc, [havuz.ekle(x) for x in _parcalar(pc["g"])])
                _pix[id(pc)] = _v
            yeni.append({"f": a, "t": bitis, "k": pc["kim"], "c": pc["cins"], "p": _v[1]})
        _birlestir(kayitlar, acik, yeni, a, bitis, cins_sayac)
        if ilerleme is not None:
            ilerleme(n, len(tarihler), a, len(parcalar))
    boy = js_yaz(cikti, kayitlar, havuz,
                 izi={"ufuk_gun": _ug, "yaricap_km": _r_km,
                      "esik_km2": ESIK_KM2,
                      "kesit": len(tarihler)})
    if DAYAMA:
        print("  " + dayama_ozeti(), flush=True)
    if KIRINTI_CINS in CINSLER:
        print("  🧹 KIRINTI devri: %s" % _KIRINTI_SAYAC, flush=True)
    if KBK:
        print("  🧭 KAPALI BOŞLUK: %s" % _KBK_SAYAC, flush=True)
    if KARA_YAKIN:
        print("  🧭 KARA YAKIN (olağan dolgu devri): %s" % _KY_SAYAC, flush=True)
    return len(kayitlar), boy, cins_sayac, time.time() - t0


# ═══════════════════════════════════════════════════════════════════════════
# ⑥b ANLIK GÖRÜNTÜ — Ⓑ'nin motordan AYRI süreçte koşması (DOLGU-YEREL-1127)
# ═══════════════════════════════════════════════════════════════════════════
# İlke (`KOSU-ANAYASASI.md`): "hiçbir çıktı sonraki aşamanın rehinesi olmaz" · "bitirdiğini bırak".
# Görüntü, `kesit_dolgu`nun okuduğu HER ŞEYİ taşır; ayrı süreç motorun hiçbir değişkenine erişmez:
#   govde.pkl   başlık (sürüm · kural · kara · tarihler · çıktı yolu) + aralıklar (f, t, kim, gövde)
#   izgara.npy  sürtünmeli paylaşım ızgarası (bütün kesitlerde AYNI dizi)
#   kesit.pkl   kesit sırasıyla: yerleşim→devlet haritası (ilk kesit tam, sonrakiler FARK) ·
#               o günün duvarı (aynı duvar bir kez yazılır) · o günün engel noktaları
#   meta.pkl    ızgara sabitleri · TAMAM işareti (yarım görüntü hesaplanmaz)
# Geometriler pickle ile (WKB) gider ⇒ köşe köşe aynı; önbellek anahtarları da aynı çıkar ve iki yol
# AYNI kayıtları paylaşır. Eşitlik sınavı: `denetim/KOSU-SORUSTURMA-1127/anlik_esitlik.py`.
ANLIK_SURUM = "dolgu-anlik-1"
_YOK = object()


def anlik_yaz(dizin, araliklar, kara, cikti, tarihler, ufuk_gun, izgara_fn, duvar_fn, engel_fn):
    """Ⓑ'nin bütün girdisini `dizin`e yazar. Döner: toplam bayt. Hata ⇒ istisna (TAMAM yazılmaz)."""
    import pickle
    import numpy as np
    os.makedirs(dizin, exist_ok=True)
    tamam = os.path.join(dizin, "TAMAM")
    if os.path.exists(tamam):
        os.remove(tamam)
    with open(os.path.join(dizin, "govde.pkl"), "wb") as f:
        pickle.dump({"surum": ANLIK_SURUM, "n": len(araliklar), "cikti": os.path.abspath(cikti),
                     "ufuk_gun": ufuk_gun, "tarihler": list(tarihler), "kural": _KURAL,
                     "kara": kara}, f, protocol=4)
        for ar in araliklar:
            pickle.dump(tuple(ar), f, protocol=4)
    # DOLGU-BELLEK-1203 — TEPE DÜŞÜRME. Gövdeler diske yazıldı; bu süreçte (motor) bir daha okunmazlar:
    # `kosudan` ayrı süreç yolunda bu işlevden sonra yalnız `len(araliklar)` basar, motor `_b_ar`a hiç
    # dönmez. Listenin GEOMETRİLERİ burada bırakılır (aralık başına (f, t, kim) kalır) ⇒ ızgara/duvar/
    # engel bağlamı kurulurken ve motorun kalan aşamalarında ~1 GB [ölçüm: rapor] daha az bellek.
    # Yazılan dosya AYNIDIR (bırakma yazımdan SONRA). `DOLGU_ANLIK_BIRAK=0` eski davranış.
    if isinstance(araliklar, list) and os.environ.get("DOLGU_ANLIK_BIRAK", "1") != "0":
        for _i in range(len(araliklar)):
            araliklar[_i] = tuple(araliklar[_i][:3]) + (None,)
        import gc
        gc.collect()
    sabit, sabit_sahip, onceki = None, None, None
    duvar_ix, duvar_tut = {}, []                    # `duvar_tut` nesneleri canlı tutar ⇒ id() kararlı
    _il = time.time()
    with open(os.path.join(dizin, "kesit.pkl"), "wb") as f:
        for n, a in enumerate(tarihler, 1):
            _AKTIF["tarih"] = a
            izg = izgara_fn(a) if izgara_fn else None
            # DOLGU-HATA-1203: duvar ve engel motorun geometri işlemleridir (`_dg_duvar` unary_union kurar);
            # biri tek günde patlarsa BÜTÜN görüntü düşmesin: o gün duvarsız/engelsiz yazılır, ADIYLA
            # sayılır ve `meta.pkl`e geçer ⇒ dolgu süreci çıkış 7 verir (iniş yapılmaz).
            try:
                dv = duvar_fn(a) if duvar_fn else None
            except Exception as e:
                _hata("anlik:duvar (o gün duvarsız)", "kesit %d" % n, e)
                dv = None
            try:
                en = engel_fn(a) if engel_fn else None
            except Exception as e:
                _hata("anlik:engel (o gün engelsiz)", "kesit %d" % n, e)
                en = None
            ip = None
            if izg is not None:
                s = (izg["x0"], izg["y0"], izg["adim"], izg.get("grid_oz", ""))
                if sabit is None:
                    sabit, sabit_sahip = s, izg["sahip"]
                    np.save(os.path.join(dizin, "izgara.npy"), sabit_sahip)
                elif s != sabit or izg["sahip"] is not sabit_sahip:
                    raise RuntimeError("ızgara kesitten kesite değişiyor (%s) — görüntü bunu taşımaz" % a)
                kim = izg["kim"]
                if onceki is None:
                    ip = ("tam", dict(kim), izg.get("devlet_oz"))
                else:
                    ip = ("fark", {j: d for j, d in kim.items() if onceki.get(j, _YOK) != d},
                          [j for j in onceki if j not in kim], izg.get("devlet_oz"))
                onceki = kim
            elif sabit is not None:
                raise RuntimeError("ızgara %s kesitinde yok, öncekilerde vardı" % a)
            di = None
            if dv is not None:
                di = duvar_ix.get(id(dv))
                if di is None:
                    di = len(duvar_tut)
                    duvar_ix[id(dv)] = di
                    duvar_tut.append(dv)
                    pickle.dump(("D", di, dv), f, protocol=4)
            pickle.dump(("K", a, ip, di, en), f, protocol=4)
            if time.time() - _il >= 300.0:
                _il = time.time()
                print("    Ⓑ anlık görüntü: kesit bağlamı %d/%d (%s)" % (n, len(tarihler), a), flush=True)
    with open(os.path.join(dizin, "meta.pkl"), "wb") as f:
        # "hata": motor sürecinde yalıtılan hatalar (`_coz` + bağlam) — dolgu süreci sayar, çıkış 7.
        pickle.dump({"sabit": sabit, "kesit": len(tarihler), "duvar": len(duvar_tut),
                     "hata": list(HATA), "hata_say": dict(HATA_SAY)}, f, protocol=4)
    with io.open(tamam, "w", encoding="utf-8") as f:
        f.write("%s\n%d aralık · %d kesit\n" % (ANLIK_SURUM, len(araliklar), len(tarihler)))
    return sum(os.path.getsize(os.path.join(dizin, x)) for x in os.listdir(dizin))


def _anlik_ac(dizin, kesit_sinir=0):
    """Anlık görüntüyü açar ve doğrular. Döner: (başlık, aralıklar, meta, ızgara sahip dizisi, tarihler)."""
    import pickle
    import numpy as np
    if not os.path.exists(os.path.join(dizin, "TAMAM")):
        raise SystemExit("anlık görüntü TAMAMLANMAMIŞ (TAMAM yok): %s" % dizin)
    with open(os.path.join(dizin, "govde.pkl"), "rb") as f:
        bas = pickle.load(f)
        if bas.get("surum") != ANLIK_SURUM:
            raise SystemExit("anlık görüntü sürümü %r, beklenen %r" % (bas.get("surum"), ANLIK_SURUM))
        if bas["kural"] != _KURAL:
            _f = sorted(k for k in set(bas["kural"]) | set(_KURAL) if bas["kural"].get(k) != _KURAL.get(k))
            raise SystemExit("ORTAM FARKLI — görüntüyü yazan süreçle bu sürecin dolgu ayarları aynı değil: "
                             + ", ".join("%s görüntü=%r burada=%r" % (k, bas["kural"].get(k), _KURAL.get(k))
                                         for k in _f))
        araliklar = [pickle.load(f) for _ in range(bas["n"])]
    with open(os.path.join(dizin, "meta.pkl"), "rb") as f:
        meta = pickle.load(f)
    sahip = np.load(os.path.join(dizin, "izgara.npy"), mmap_mode="r") if meta["sabit"] is not None else None
    tarihler = bas["tarihler"][:kesit_sinir] if kesit_sinir else bas["tarihler"]
    return bas, araliklar, meta, sahip, tarihler


def _anlik_baglam(dizin, meta, sahip):
    """`kesit.pkl` akışını okuyan bağlam işlevi. Döner: (dosya, `_baglam(n, a)` → (ızgara, duvar, engel)).

    Akış FARK zinciridir (yerleşim→devlet haritası ilk kesitte tam, sonra fark; duvar ilk geçtiği yerde):
    `_baglam` kesitleri SIRAYLA, atlamadan ister. Bir kesidi hesaplamadan geçmek isteyen (ısıtma işçisi)
    yine çağırır, dönen bağlamı kullanmaz."""
    import pickle
    kf = open(os.path.join(dizin, "kesit.pkl"), "rb")
    durum = {"kim": None, "duvar": {}}

    def _baglam(n, a):
        while True:
            r = pickle.load(kf)
            if r[0] != "D":
                break
            durum["duvar"][r[1]] = r[2]
        _et, a2, ip, di, en = r
        if a2 != a:
            raise RuntimeError("kesit sırası uyuşmuyor: görüntü %s, döngü %s" % (a2, a))
        izg = None
        if ip is not None:
            if ip[0] == "tam":
                durum["kim"] = dict(ip[1])
            else:
                durum["kim"].update(ip[1])
                for j in ip[2]:
                    durum["kim"].pop(j, None)
            x0, y0, ad, goz = meta["sabit"]
            izg = {"sahip": sahip, "x0": x0, "y0": y0, "adim": ad, "kim": durum["kim"],
                   "grid_oz": goz, "devlet_oz": ip[-1]}
        return izg, (durum["duvar"][di] if di is not None else None), en
    return kf, _baglam


def anlik_kos(dizin, cikti=None, kesit_sinir=0):
    """Anlık görüntüden dolguyu hesaplar ve `cikti`yi (verilmezse görüntüdeki yolu) yazar."""
    t0 = time.time()
    bas, araliklar, meta, sahip, tarihler = _anlik_ac(dizin, kesit_sinir)
    cikti = cikti or bas["cikti"]
    print("  Ⓑ dolgu (ayrı süreç): %d aralık · %d kesit · görüntü %s (%.0f sn'de okundu) → %s" % (
        len(araliklar), len(tarihler), dizin, time.time() - t0, cikti), flush=True)
    # DOLGU-HATA-1203: görüntüyü yazan motor sürecinde yalıtılan hatalar bu sürecin sayacına katılır.
    for yer, k in (meta.get("hata_say") or {}).items():
        HATA_SAY["motor:" + yer] = HATA_SAY.get("motor:" + yer, 0) + k
    for h in meta.get("hata") or []:
        if len(HATA) < 500:
            HATA.append(("motor:" + h[0],) + tuple(h[1:]))
    if meta.get("hata_say"):
        print("      🔴 [DOLGU HATA] görüntüyü yazan motor sürecinde %d yalıtılan hata (ayrıntı: özet satırı)" %
              sum(meta["hata_say"].values()), flush=True)
    kf, _baglam = _anlik_baglam(dizin, meta, sahip)
    try:
        sonuc = _kesit_dongusu(araliklar, bas["kara"], cikti, tarihler, bas["ufuk_gun"], _baglam, None, t0)
    finally:
        kf.close()
    _n, _boy, _cins, _sn = sonuc
    print("  Ⓑ dolgu → %s (%d KB, %d kayıt, %.0f sn) · %s" % (
        cikti, _boy // 1024, _n, _sn, " · ".join("%s %d" % (c, _cins.get(c, 0)) for c in CINSLER)))
    print("  Ⓑ dolgu DUVAR: aşan %d parça / %.0f km² (kabul: 0) · duvarın kestiği %.0f km² · paylaşım: "
          "sürtünmeli %d / Voronoi'ye düşen %d · devlet-içi delik: %d devlet-kesit / %.0f km² (engelli "
          "delik %d)  [ezberden gelen hesaplarda son üçü sayılmaz]" % (
              SAYAC["duvar_gecen_n"], SAYAC["duvar_gecen_km2"], SAYAC["duvar_kesilen_km2"],
              SAYAC["surtunme"], SAYAC["voronoi"], SAYAC["delik_n"], SAYAC["delik_km2"],
              SAYAC["delik_engelli_n"]))
    print("  Ⓑ dolgu ÇAKIŞMA (dolgu × dolgu, kabul: 0): %d çift / %.0f km²" % (
        SAYAC["cakisma_n"], SAYAC["cakisma_km2"]))
    _hs, _he = SAYAC["hucre_sahip"], SAYAC["hucre_en_yakin"]
    print("  Ⓑ dolgu YÜZ BÖLME (düzeltme ④): %d yüz · hücre sahibine %d / en yakın gövdeye %d (%%%.1f)  "
          "[devlet ezberinden gelen hesaplar sayılmaz]" % (
              SAYAC["yuz_n"], _hs, _he, 100.0 * _he / max(1, _hs + _he)))
    print("  Ⓑ dolgu HAYALET (GEOS kıymık kırpması, onarıldı): %d · %.0f km²  [ezberden gelenler sayılmaz]" % (
        SAYAC["hayalet_n"], SAYAC["hayalet_km2"]))
    print("  Ⓑ dolgu SESSİZ YUTMA: " + (", ".join("%s=%s" % kv for kv in sorted(YUTMA.items()))
                                        if YUTMA else "0 (hiçbiri tetiklenmedi)"))
    print(hata_ozeti())
    print("  Ⓑ dolgu sayaçları: " + " · ".join("%s %d" % kv for kv in sorted(ILERLEME.items())), flush=True)
    return sonuc


def kabul_kodu():
    """DOLGU-PAYLASIM-1130: kabul ölçütleri (duvar aşımı 0 · çakışma 0) tutmuyorsa 6, tutuyorsa 0.
    Çıktı YAZILDIKTAN sonra sorulur — sorun sayılıp geçilmez, iniş zinciri durur."""
    if SAYAC["duvar_gecen_n"] or SAYAC["cakisma_n"]:
        print("🔴 Ⓑ dolgu KABUL DIŞI: duvar aşımı %d · çakışma %d — dolgu.js yazıldı ama İNİŞ YAPILMAZ "
              "(çıkış kodu 6)" % (SAYAC["duvar_gecen_n"], SAYAC["cakisma_n"]), flush=True)
        return 6
    if HATA_SAY:                                    # DOLGU-HATA-1203
        print("🔴 Ⓑ dolgu EKSİK: %d yalıtılan hata (DOLGU HATA satırları) — dolgu.js yazıldı ama o devlet/günler "
              "dolgusuz; İNİŞ YAPILMAZ (çıkış kodu 7)" % sum(HATA_SAY.values()), flush=True)
        return 7
    return 0


# ═══════════════════════════════════════════════════════════════════════════
# ⑥c ÇOK İŞÇİ — Ⓑ'nin birden çok çekirdekte koşması (Emre, 28.11.2026: "Ⓑ'yi 4 çekirdeğe böl")
# ═══════════════════════════════════════════════════════════════════════════
# ÖLÇÜLEN KUSUR (28.11 22:26, HAVVA): mesai dışında makinenin 4 çekirdeğinden 1'i çalışıyordu; Ⓑ ayrı
# süreci de tek çekirdekti.
# TASARIM — hesap bölünür, YAZIM bölünmez:
#   · Kesit sonucu yalnız o kesidin girdisinin fonksiyonudur ve içerik adresli önbelleğe yazılır
#     (`dolgu2_kesit` → `dolgu2_devlet` → `dolgu2_talep`; SQLite WAL, birden çok yazar süreç güvenli:
#     Koşu 40'ın işçileri aynı depoya böyle yazdı).
#   · N ISITMA işçisi kesitleri `blok`luk ardışık dilimler hâlinde paylaşır (dilimi dosya yaratarak alır:
#     atomik, iki işçi aynı dilimi alamaz), her kesit için `kesit_dolgu`yu çağırır ve sonucu ATAR;
#     geriye yalnız önbellek kayıtları kalır. İşçiler çıktı dosyasına DOKUNMAZ.
#   · Sonra `anlik_kos` — DEĞİŞMEMİŞ tek süreçli yol — baştan sona bir kez koşar: bütün kesitleri
#     önbellekte hazır bulur, havuzu ve `dolgu.js`i kendi sırasıyla yazar.
#   ⇒ Çıktının tek süreçli koşuyla AYNI olması, önbelleğin zaten dayandığı sözleşmeye ("okunan sonuç
#     hesaplananla bit bit aynı") indirgenir; ayrı bir birleştirme mantığı yoktur. Bir işçi düşerse ya da
#     bir dilim yarım kalırsa son geçiş eksik kesidi kendisi hesaplar: yavaşlar, YANLIŞ olmaz.
#   Sınav: `denetim/KOSU-SORUSTURMA-1127/anlik_esitlik.py` (D bacağı: A = D bayt bayt).
# İŞÇİ YENİLEME (DOLGU-ISCI-YENILE-1202): ısıtma işçisinin belleği kesitten kesite büyüyor (29.11 HAVVA: 1,5–2
# saatte makineyi dolduruyordu; kusur tablosu 31). İşçi her dilim sonunda rss'ine bakar; sınırı aştıysa dilim
# sınırında düzgünce çıkar (yarım dilim bırakmaz), eşgüdümcü boşta dilim kaldıkça yerine yenisini başlatır.
# Çıktıya etkisi YOK: son geçiş her kesidi önbellekten okur (yukarıdaki sözleşme). 0 = kapalı (eski davranış).
# Ad BİLEREK `DOLGU_` (bkz. `_DEVLET_TAVAN` notu).
_ISCI_BELLEK_GB = float(os.environ.get("DOLGU_ISCI_BELLEK_GB", "2.0") or "0")


def _bellek_gb(pid=None):
    """Sürecin gerçek bellek ayak izi (GB). macOS'ta `rss` sıkıştırılmış/takaslı sayfaları
    saymadığı için `proc_pid_rusage(RUSAGE_INFO_V4).ri_phys_footprint` okunur (`uret_petek.py`
    ile aynı ölçüm); öteki sistemlerde ya da hata hâlinde `psutil` RSS'e düşer."""
    pid = os.getpid() if pid is None else int(pid)
    if sys.platform == "darwin":
        try:
            import ctypes
            _lib = ctypes.CDLL("/usr/lib/libSystem.dylib")
            _buf = (ctypes.c_uint64 * 64)()          # struct rusage_info_v4 (296+ bayt)
            if _lib.proc_pid_rusage(pid, 4, _buf) == 0:
                return _buf[9] / 2.0 ** 30           # ri_phys_footprint (offset 72 = 9 * 8)
        except Exception:
            pass
    try:
        import psutil as _ps
        return _ps.Process(pid).memory_info().rss / 2.0 ** 30
    except Exception:
        return 0.0


def _blok_al(is_dizin, b):
    """`b` numaralı dilimi BU süreç için ayırır; başka işçi almışsa False."""
    try:
        fd = os.open(os.path.join(is_dizin, "blok_%05d.al" % b), os.O_CREAT | os.O_EXCL | os.O_WRONLY)
    except FileExistsError:
        return False
    try:
        os.write(fd, ("%d\n" % os.getpid()).encode("ascii"))
    finally:
        os.close(fd)
    return True


def anlik_isit(dizin, is_dizin, blok=20, kesit_sinir=0):
    """ISITMA işçisi: boşta bulduğu kesit dilimlerini hesaplar, sonucu önbelleğe bırakır. Çıktı YAZMAZ."""
    global ISITMA
    ISITMA = True
    t0 = time.time()
    bas, araliklar, meta, sahip, tarihler = _anlik_ac(dizin, kesit_sinir)
    # `_kesit_dongusu` ile AYNI yarıçap: farklı olsaydı kesit anahtarı tutmaz, son geçiş her şeyi yeniden
    # hesaplardı (sınavın "son geçişte hazır kesit = kesit sayısı" şartı bunu yakalar).
    _ug = UFUK_GUN if bas["ufuk_gun"] is None else float(bas["ufuk_gun"])
    _r_km = (YARICAP_KM if bas["ufuk_gun"] is None else _ug * KM_GUN / 2.0)
    kara = bas["kara"]
    kara_hazir = KaraIndeks(kara) if kara is not None else None
    _ar_gun = [(_gk(f), _gk(t)) for f, t, _k, _g in araliklar]
    try:
        import psutil as _ps
        _surec = _ps.Process()
    except Exception:
        _surec = None
    n_top = len(tarihler)
    n_blok = (n_top + blok - 1) // blok
    print("  Ⓑ ısıtma işçisi PID %d: %d aralık · %d kesit · %d dilim (%d'lik) · görüntü %.0f sn'de okundu" % (
        os.getpid(), len(araliklar), n_top, n_blok, blok, time.time() - t0), flush=True)
    kf, _baglam = _anlik_baglam(dizin, meta, sahip)
    okunan, yapilan_blok, yapilan_kesit = 0, 0, 0
    try:
        for b in range(n_blok):
            if not _blok_al(is_dizin, b):
                continue
            lo, hi = b * blok, min(n_top, (b + 1) * blok)
            _tb, _h0, _d0 = time.time(), ILERLEME["devlet_hesap"], ILERLEME["kesit_disk"]
            while okunan < lo:                      # atlanan kesitlerin bağlam farkları yine uygulanır
                _baglam(okunan + 1, tarihler[okunan])
                okunan += 1
            for n0 in range(lo, hi):
                a = tarihler[n0]
                _izg, _dv, _en = _baglam(n0 + 1, a)
                okunan += 1
                _ag = _gk(a)
                govdeler = [(araliklar[_ai][2], araliklar[_ai][3], _ai)
                            for _ai, (_gf, _gt) in enumerate(_ar_gun) if _gf <= _ag < _gt]
                _AKTIF["tarih"] = a
                try:
                    kesit_dolgu_cagli(a, govdeler, kara, kara_hazir, r_km=_r_km, izgara=_izg, duvar=_dv, engel=_en)
                except Exception as e:      # DOLGU-HATA-1203: işçi düşmez; son geçiş bu kesidi yeniden dener
                    _hata("kesit (ısıtma)", "%d gövde" % len(govdeler), e)
            yapilan_blok += 1
            yapilan_kesit += hi - lo
            with io.open(os.path.join(is_dizin, "blok_%05d.tamam" % b), "w", encoding="utf-8") as f:
                f.write("%d %d %.1f %d\n" % (lo, hi, time.time() - _tb, os.getpid()))
            try:
                _rss = _bellek_gb()
                _bel = " · bellek %.2f GB" % _rss if _rss > 0 else ""
            except Exception:
                _rss, _bel = 0.0, ""
            print("    Ⓑ ısıtma dilim %d/%d (kesit %d–%d, %s … %s) %.0f sn · devlet hesap %d · hazır kesit %d"
                  " · bu işçi toplam %d kesit, geçen %.2f sa%s" % (
                      b + 1, n_blok, lo + 1, hi, tarihler[lo], tarihler[hi - 1], time.time() - _tb,
                      ILERLEME["devlet_hesap"] - _h0, ILERLEME["kesit_disk"] - _d0, yapilan_kesit,
                      (time.time() - t0) / 3600.0, _bel), flush=True)
            if _ISCI_BELLEK_GB > 0 and _rss >= _ISCI_BELLEK_GB:
                print("  Ⓑ ısıtma işçisi PID %d: bellek %.1f GB ≥ %.1f GB (DOLGU_ISCI_BELLEK_GB) — dilim sınırında "
                      "ÇIKIYOR; eşgüdümcü yerine yenisini başlatır" % (os.getpid(), _rss, _ISCI_BELLEK_GB),
                      flush=True)
                break
    finally:
        kf.close()
    print("  Ⓑ ısıtma işçisi PID %d BİTTİ: %d dilim · %d kesit · %.0f sn" % (
        os.getpid(), yapilan_blok, yapilan_kesit, time.time() - t0))
    print("  Ⓑ ısıtma SESSİZ YUTMA: " + (", ".join("%s=%s" % kv for kv in sorted(YUTMA.items()))
                                         if YUTMA else "0 (hiçbiri tetiklenmedi)"))
    print(hata_ozeti().replace("Ⓑ dolgu", "Ⓑ ısıtma", 1))
    print("  Ⓑ ısıtma sayaçları: " + " · ".join("%s %d" % kv for kv in sorted(ILERLEME.items())), flush=True)
    return yapilan_blok, yapilan_kesit


def anlik_cok(dizin, isci, cikti=None, kesit_sinir=0, blok=20):
    """`isci` ısıtma işçisini başlatır, bitmelerini bekler, sonra `anlik_kos` ile çıktıyı yazar."""
    import pickle
    import subprocess
    t0 = time.time()
    if not os.path.exists(os.path.join(dizin, "TAMAM")):
        raise SystemExit("anlık görüntü TAMAMLANMAMIŞ (TAMAM yok): %s" % dizin)
    with open(os.path.join(dizin, "meta.pkl"), "rb") as f:
        n_top = pickle.load(f)["kesit"]
    if kesit_sinir:
        n_top = min(n_top, kesit_sinir)
    n_blok = (n_top + blok - 1) // blok
    is_dizin = os.path.join(dizin, "_isit", "%s-%d" % (time.strftime("%m%d-%H%M%S"), os.getpid()))
    os.makedirs(is_dizin)
    komut = [sys.executable, "-u", os.path.abspath(__file__), "--anlik", dizin, "--isit", is_dizin,
             "--blok", str(blok)] + (["--kesit", str(kesit_sinir)] if kesit_sinir else [])
    def _baslat(k, kusak):
        _ek = "" if not kusak else "_y%d" % kusak
        so = open(os.path.join(is_dizin, "isci_%d%s.out" % (k, _ek)), "w", encoding="utf-8", errors="replace")
        se = open(os.path.join(is_dizin, "isci_%d%s.err" % (k, _ek)), "w", encoding="utf-8", errors="replace")
        p = subprocess.Popen(komut, env=dict(os.environ, PYTHONIOENCODING="utf-8"),
                             stdin=subprocess.DEVNULL, stdout=so, stderr=se)
        return (k, p, so, se)

    alt = [_baslat(k, 0) for k in range(isci)]
    biten = []                                      # yerine yenisi başlatılan (çıkmış) işçiler
    kusak = [0] * isci
    yenilenen = 0
    print("  Ⓑ dolgu ÇOK İŞÇİ: %d işçi (PID %s) · %d kesit · %d dilim (%d'lik) · iş dizini %s" % (
        isci, " ".join(str(p.pid) for _k, p, _o, _e in alt), n_top, n_blok, blok, is_dizin), flush=True)
    _il_sn = float(os.environ.get("DOLGU_ILERLEME_SN", "300") or "300")
    _il_son = time.time()
    try:
        import psutil as _ps
    except Exception:
        _ps = None
    try:
        while True:
            time.sleep(5.0)
            # İŞÇİ YENİLEME: düzgün çıkan (0) işçinin yerine, alınmamış dilim kaldıkça yenisi başlar.
            if _ISCI_BELLEK_GB > 0:
                _alinan = sum(1 for x in os.listdir(is_dizin) if x.endswith(".al"))
                for _i, (k, p, so, se) in enumerate(alt):
                    if p.poll() == 0 and _alinan < n_blok:
                        so.close()
                        se.close()
                        biten.append((k, p, so, se))
                        kusak[k] += 1
                        yenilenen += 1
                        alt[_i] = _baslat(k, kusak[k])
                        print("    Ⓑ ısıtma: işçi %d yenilendi (kuşak %d, PID %d → %d) · alınan dilim %d/%d" % (
                            k, kusak[k], p.pid, alt[_i][1].pid, _alinan, n_blok), flush=True)
            canli = [p for _k, p, _o, _e in alt if p.poll() is None]
            if canli and time.time() - _il_son < _il_sn:
                continue
            _il_son = time.time()
            adlar = os.listdir(is_dizin)
            tamam = sum(1 for x in adlar if x.endswith(".tamam"))
            alinan = sum(1 for x in adlar if x.endswith(".al"))
            gecen = time.time() - t0
            kalan = (gecen / tamam * (n_blok - tamam) / 3600.0) if tamam else float("nan")
            bel = 0.0
            for p in canli:
                bel += _bellek_gb(p.pid)
            print("    Ⓑ ısıtma: dilim %d/%d tamam (alınan %d) ≈ kesit %d/%d · canlı işçi %d/%d · geçen %.2f sa"
                  " · dilim hızıyla tahminî kalan %.1f sa · işçi belleği toplam %.1f GB" % (
                      tamam, n_blok, alinan, min(n_top, tamam * blok), n_top, len(canli), isci,
                      gecen / 3600.0, kalan, bel), flush=True)
            if not canli:
                break
    except BaseException:
        for _k, p, _o, _e in alt:                   # eşgüdümcü düşerse işçiler yetim kalmasın
            if p.poll() is None:
                try:
                    p.terminate()
                except Exception:
                    pass
        raise
    finally:
        for _k, _p, so, se in alt:
            so.close()
            se.close()
    kodlar = [p.returncode for _k, p, _o, _e in biten + alt]
    tamam = sum(1 for x in os.listdir(is_dizin) if x.endswith(".tamam"))
    print("  Ⓑ ısıtma BİTTİ: işçi çıkış kodları %s · yenilenen işçi %d (DOLGU_ISCI_BELLEK_GB %.1f) · dilim %d/%d"
          " · %.2f sa%s" % (
        kodlar, yenilenen, _ISCI_BELLEK_GB, tamam, n_blok, (time.time() - t0) / 3600.0,
        "" if (tamam == n_blok and not any(kodlar)) else
        " · ⚠️ EKSİK/DÜŞEN VAR (ayrıntı: %s\\isci_*.err) — eksik kesitleri son geçiş kendisi hesaplar" % is_dizin),
        flush=True)
    return anlik_kos(dizin, cikti, kesit_sinir)


# ═══════════════════════════════════════════════════════════════════════════
# ⑦ TEK BAŞINA KOŞU — dar dilim sınavı (B-4). A'YA HİÇ DOKUNMAZ.
# ═══════════════════════════════════════════════════════════════════════════
def _js_oku(yol, adlar):
    """`window.AD = <json>;` satırlarını okur. Dosyalar 60–75 MB; satır satır
    okunur ki bütün dosya iki kez bellekte durmasın."""
    bulunan = {}
    with io.open(yol, "r", encoding="utf-8") as f:
        for satir in f:
            for ad in adlar:
                onek = "window." + ad + " = "
                if satir.startswith(onek):
                    bulunan[ad] = json.loads(satir[len(onek):].rstrip()[:-1])
    eksik = [a for a in adlar if a not in bulunan]
    if eksik:
        raise SystemExit("EKSİK: %s → %s" % (", ".join(eksik), yol))
    return bulunan


def _coz(idx_dizi, halka, parca_halka):
    """`parcaCoz`un Python karşılığı -> shapely geometri."""
    ps, pno = [], []
    for p in idx_dizi or []:
        if not isinstance(p, int):
            continue
        ph = parca_halka[p]
        dis = halka[ph[0]]
        icler = [halka[h] for h in ph[1:]]
        try:
            poly = Polygon(dis, icler)
        except Exception as e:
            _hata("coz:parca kurulamadı (atlandı)", "parça %d" % p, e)
            continue
        if not poly.is_valid:
            poly = poly.buffer(0)
            # DOLGU-COZ-1202 — KUSUR (ölçüldü, Mac koşusu 02.12 13:58): sirbistan-kralligi 1918-11-11 ve
            # yugoslavya 1918-12-01…1920-07-16 (5 aralık) parça 4784 kendini kesiyor (21.996 41.182) ve
            # buffer(0) ONARAMIYOR (geçersiz kalıyor) ⇒ unary_union "side location conflict" verdi,
            # istisna `kosudan`ın girdisi kurulurken yükseldi ve BÜTÜN Ⓑ atlandı (8,5 saatlik koşu dolgusuz
            # bitti). buffer(0) yetmezse make_valid'in ALAN parçaları alınır; sayılır (SESSİZ YUTMA
            # satırında görünür). Geçerli ya da buffer(0)'la onarılan parçada yol AYNEN kalır.
            if not poly.is_valid:
                _yut("coz:parca (buffer(0) onaramadı → make_valid)")
                poly = _poli(shapely.make_valid(poly))
        if not poly.is_empty:
            ps.append(poly)
            pno.append(p)
    if not ps:
        return Polygon()
    try:
        return _temiz(unary_union(ps))
    except Exception:
        pass
    # DOLGU-HATA-1203: parçalar tek tek geçerli göründüğü hâlde birleşim patladı. ① Bütün parçalar
    # make_valid'den geçirilip yeniden denenir (alan korunur; YUTMA'da sayılır). ② O da patlarsa parça
    # parça birleştirilir; birleşmeyen parça ADIYLA atlanır (HATA — alan kaybı, iniş durur).
    _yut("coz:birlesim (unary_union patladı → make_valid ile yeniden)")
    try:
        return _temiz(unary_union([_poli(shapely.make_valid(q)) for q in ps]))
    except Exception:
        pass
    acc = Polygon()
    for q, p in zip(ps, pno):
        try:
            acc = acc.union(_poli(shapely.make_valid(q)))
        except Exception as e:
            _hata("coz:birlesim (parça atlandı)", "parça %d" % p, e)
    return _temiz(acc)


def _kara_yukle():
    """Kara maskesi — `uret_petek.py` ile AYNI kaynak ve AYNI iki adım
    (ne_10m_land − ne_10m_lakes). Önbelleğe alınır: dar dilim sınavı
    tekrar tekrar koşacak."""
    import pickle
    onb_dizin = (os.environ.get("MOTOR_ONBELLEK_DIZIN")
                 or os.path.join(KOK, ".onbellek"))
    try:
        os.makedirs(onb_dizin, exist_ok=True)
    except Exception:
        pass
    onb = os.path.join(onb_dizin, "dolgu_kara.pkl")
    if os.path.exists(onb):
        try:
            with open(onb, "rb") as f:
                return pickle.load(f)
        except Exception:
            pass
    from shapely.geometry import box
    bolge = box(-180, -60, 180, 85)
    with io.open(os.path.join(BASEMAPS, "ne_10m_land.geojson"),
                 "r", encoding="utf-8") as f:
        gj = json.load(f)
    kara = unary_union([shape(x["geometry"]).buffer(0).intersection(bolge)
                        for x in gj["features"]])
    kara = kara.buffer(0).simplify(0.002, preserve_topology=True).buffer(0)
    try:
        with io.open(os.path.join(BASEMAPS, "ne_10m_lakes.geojson"),
                     "r", encoding="utf-8") as f:
            gl = json.load(f)
        goller = unary_union([shape(x["geometry"]).buffer(0)
                              for x in gl["features"]])
        goller = goller.buffer(0).simplify(0.01, preserve_topology=True).buffer(0)
        kara = _temiz(kara.difference(goller))
    except Exception as e:
        print("  UYARI göller çıkarılamadı:", e)
    try:
        with open(onb, "wb") as f:
            pickle.dump(kara, f, protocol=4)
    except Exception:
        pass
    return kara


def _kesitler():
    """Yazılmış A çıktısından kesit listesi: her tarihte hangi devletin
    hangi gövdesi canlı. A DOSYALARI YALNIZ OKUNUR."""
    # A dosyalarının dizini: varsayılan bu ağacın data/'sı; başka bir koşunun
    # çıktısı (örn. C:\atlas-kosu29\data) MOTOR_DOLGU_VERI_DIZIN ile okunur.
    # YALNIZ OKUNUR — bu dizine hiçbir şey yazılmaz.
    vd = os.environ.get("MOTOR_DOLGU_VERI_DIZIN") or os.path.join(KOK, "data")
    d = _js_oku(os.path.join(vd, "donemler.js"),
                ["DONEMLER", "PARCALAR", "PARCA_HALKA"])
    y = _js_oku(os.path.join(vd, "devletler_harita.js"),
                ["DEVLET_HARITA", "DEVLET_PARCALAR", "DEVLET_PARCA_HALKA"])
    # (tarih) → [(kim, kaynak, idx_dizi)]
    araliklar = []
    for r in d["DONEMLER"]:
        idx = (r.get("o") or []) + (r.get("v") or [])
        if idx:
            araliklar.append((r["f"], r["t"], "OSMANLI", "o", idx))
    for dev in y["DEVLET_HARITA"]:
        for p in dev.get("dnm", []):
            if p.get("g"):
                araliklar.append((p["f"], p["t"], dev["id"], "y", p["g"]))
    tarihler = sorted({a[0] for a in araliklar}, key=_gk)
    return araliklar, tarihler, d, y


def _ana():
    t0 = time.time()
    sinir = int(os.environ.get("MOTOR_DOLGU_KESIT", "0") or "0")
    cikti = os.environ.get("MOTOR_DOLGU_CIKTI") or os.path.join(
        KOK, "data", "dolgu.js")
    print("B GÖRÜNÜMÜ dolgu — yarıçap %.0f km · eşik %.0f km² · kesit sınırı %s"
          % (YARICAP_KM, ESIK_KM2, sinir or "yok"))

    print("  kara maskesi yükleniyor…", flush=True)
    kara = _kara_yukle()
    kara_hazir = KaraIndeks(kara)
    print("    kara + STRtree indeksi hazır: %d parça (%.1f sn)"
          % (len(kara_hazir.parcalar), time.time() - t0), flush=True)

    print("  A çıktısı okunuyor (donemler.js + devletler_harita.js)…", flush=True)
    t1 = time.time()
    araliklar, tarihler, d, y = _kesitler()
    print("    %d aralık · %d kesit tarihi (%.1f sn)"
          % (len(araliklar), len(tarihler), time.time() - t1), flush=True)

    # Tek kesit / dar dilim üretimi (tam koşu DEĞİL): MOTOR_DOLGU_TARIH_BAS=<gün>
    # o günden başlayan kesitleri alır, MOTOR_DOLGU_KESIT=<n> n tanesiyle keser.
    _bas = os.environ.get("MOTOR_DOLGU_TARIH_BAS", "")
    if _bas:
        tarihler = [t for t in tarihler if _gk(t) >= _gk(_bas)]
    # MOTOR_DOLGU_TARIH_SON=<gün>: bu günden ÖNCEKİ kesitler (dışlayıcı) — 1281 öncesi
    # ayrı dosya üretimi için (`MOTOR_DOLGU_TARIH_SON=1281-01-01`). Son kayıt `t`si
    # bu günle kapanır (sonraki kesit ayrı koşuda üretilir).
    _son = os.environ.get("MOTOR_DOLGU_TARIH_SON", "")
    _bitis_son = _son or "9999-12-31"
    if _son:
        tarihler = [t for t in tarihler if _gk(t) < _gk(_son)]
    if sinir:
        tarihler = tarihler[:sinir]

    havuz = Havuz()
    kayitlar = []
    cins_sayac = {c: 0 for c in CINSLER}
    engel_top, sure_top, olcum = 0, 0.0, []
    engelli = []          # (tarih, kim, km2) — "gerçek enklav, incelenecek"
    # Dönem birleştirme: ardışık kesitte dolgu BİREBİR aynıysa yeni kayıt
    # açılmaz, öncekinin `t`si uzatılır — `donemler.js`in kendi deseni.
    acik = {}
    for n, a in enumerate(tarihler, 1):
        t2 = time.time()
        # 🔴 ÖNBELLEK ANAHTARI = ARALIK İNDEKSİ. Aynı devletin aynı dönemi
        #    ortalama 99 kesitte canlıdır; geometrisi de kapanışı da o 99
        #    kesitte BİREBİR aynıdır (bkz. _TALEP_ONB başlığındaki ölçüm).
        canli = {}
        for _ai, (f, t, kim, kaynak, idx) in enumerate(araliklar):
            if _gk(f) <= _gk(a) < _gk(t):
                canli.setdefault((kim, kaynak), [[], []])
                canli[(kim, kaynak)][0].extend(idx)
                canli[(kim, kaynak)][1].append(_ai)
        govdeler = []
        for (kim, kaynak), (idx, ailer) in canli.items():
            _an = (kim, tuple(ailer))
            g = _GEO_ONB.get(_an)
            if g is None:
                if kaynak == "o":
                    g = _coz(idx, d["PARCALAR"], d["PARCA_HALKA"])
                else:
                    g = _coz(idx, y["DEVLET_PARCALAR"], y["DEVLET_PARCA_HALKA"])
                _GEO_ONB[_an] = g
                _GEO_SIRA.append(_an)
                while len(_GEO_SIRA) > _TALEP_TAVAN:
                    _GEO_ONB.pop(_GEO_SIRA.pop(0), None)
            if not g.is_empty:
                govdeler.append((kim, g, _an))
        # 🔴 SINAV DÜĞMESİ — "bir yerleşimin sahipliği değişti"nin vekili.
        #    Motoru koşturmadan geçersizleşmeyi ölçmenin tek yolu: bir
        #    devletin gövdesini KASTEN oynatmak. ~0,001° ≈ 100 m — haritada
        #    görünmez, ama WKB'si (yani önbellek anahtarı) DEĞİŞİR.
        #    Ölçülen soru: bu tek değişiklik kaç kesiti ve kaç gövdeyi
        #    yeniden hesaplatıyor? Üretimde KULLANILMAZ.
        if _SINA_KAYDIR:
            govdeler = [((k, _temiz(g.buffer(0.001)), an) if k == _SINA_KAYDIR
                         else (k, g, an)) for k, g, an in govdeler]
        parcalar, rapor = kesit_dolgu_cagli(a, govdeler, kara, kara_hazir)
        sure = time.time() - t2
        sure_top += sure
        engel_top += len(rapor["engellendi"])
        for kim, km2 in rapor["engellendi"]:
            engelli.append((a, kim, km2))
        olcum.append((a, len(govdeler), len(parcalar), round(sure, 2)))
        bitis = tarihler[n] if n < len(tarihler) else _bitis_son
        yeni = []
        for pc in parcalar:
            yeni.append({"f": a, "t": bitis, "k": pc["kim"], "c": pc["cins"],
                         "p": [havuz.ekle(x) for x in _parcalar(pc["g"])]})
        _birlestir(kayitlar, acik, yeni, a, bitis, cins_sayac)
        print("    %3d/%d  %s  gövde %3d -> dolgu %3d parça · engellenen %d "
              "· %.1f sn (kapanış %.0f · çekişme %.0f · cins %.0f)"
              % (n, len(tarihler), a, len(govdeler), len(parcalar),
                 len(rapor["engellendi"]), sure, rapor.get("sn_kapanis", 0),
                 rapor.get("sn_cekisme", 0), rapor.get("sn_cins", 0)),
              flush=True)

    boy = js_yaz(cikti, kayitlar, havuz,
                 izi={"ufuk_gun": UFUK_GUN, "yaricap_km": YARICAP_KM,
                      "esik_km2": ESIK_KM2,
                      "kesit": len(tarihler)})
    print("\n--- B-4 MALİYET ÖLÇÜMÜ ---")
    print("  1) kesit başına ek süre : %.2f sn (toplam %.1f sn / %d kesit)"
          % (sure_top / max(1, len(tarihler)), sure_top, len(tarihler)))
    _is = _TALEP_SAYAC["isabet"]
    _st = max(1, _TALEP_SAYAC["istek"])
    print("     süreç içi kapanış önbelleği: %d/%d isabet (%%%.0f) — tavan %d"
          % (_is, _st, 100.0 * _is / _st, _TALEP_TAVAN))
    # 🔴 KOŞULAR ARASI ÖNBELLEK KARNESİ — "ölçülemedi ≠ temiz". Katman
    #    satırları basılmazsa önbelleğin HİÇ çalışmadığı ile HİÇ gerekmediği
    #    hâl ayırt edilemez; boş kova da BASILIR.
    print("     koşular arası önbellek: %s"
          % (_ONB.yol if _ONB.acik else "KAPALI (MOTOR_ONBELLEK_KAPALI=1)"))
    _oz_satir = _ONB.ozet() if _ONB.acik else []
    if _oz_satir:
        for _s in _oz_satir:
            print("       " + _s)
    else:
        print("       (katman satırı yok — hiç okuma/yazma olmadı)")
    print("       depo %.1f MB" % _ONB.boyut_mb())
    print("  2) çıktı boyutu         : %.1f KB (%d kayıt, %d halka, %d parça)"
          % (boy / 1024.0, len(kayitlar), len(havuz.halka), len(havuz.parca)))
    print("  3) A çıktısı            : OKUNDU, YAZILMADI — bu betik data/"
          "donemler.js ve data/devletler_harita.js dosyalarına HİÇ yazmaz")
    print("  cins dağılımı          : "
          + " · ".join("%s %d" % (c, cins_sayac.get(c, 0)) for c in CINSLER))
    print("  engellenen (gerçek enklav adayı, incelenecek): %d" % engel_top)
    # 🔴 "İNCELENECEK" LİSTESİ DOSYAYA YAZILIR — ekrana basılıp kaybolmaz.
    #    Emre'nin kuralı: gerçek enklav ÖRTÜLMEZ, RAPORLANIR.
    if engelli:
        ryol = os.path.join(KOK, "denetim", "B-GORUNUM-0072-ENGELLENEN.json")
        try:
            io.open(ryol, "w", encoding="utf-8").write(json.dumps(
                [{"gun": g, "kim": k, "km2": m} for g, k, m in engelli],
                ensure_ascii=False, indent=1))
            print("     -> " + os.path.relpath(ryol, KOK))
        except Exception as e:
            print("     UYARI rapor yazılamadı:", e)
    print("  toplam %.1f sn" % (time.time() - t0))
    return olcum


if __name__ == "__main__":
    if "--anlik" in sys.argv:
        import argparse
        try:
            sys.stdout.reconfigure(encoding="utf-8", errors="replace")
        except Exception:
            pass
        _ap = argparse.ArgumentParser(description="Ⓑ dolguyu motorun yazdığı anlık görüntüden hesaplar")
        _ap.add_argument("--anlik", required=True, help="anlık görüntü dizini (`kosudan` yazar)")
        _ap.add_argument("--cikti", default="", help="dolgu.js yolu (boşsa görüntüdeki yol)")
        _ap.add_argument("--kesit", type=int, default=0, help="yalnız ilk N kesit (sınama)")
        # Ad BİLEREK `DOLGU_` (bkz. `_DEVLET_TAVAN` notu): `MOTOR_*` olsaydı A'nın önbellek tuzuna girerdi.
        _ap.add_argument("--isci", type=int, default=int(os.environ.get("DOLGU_ISCI", "1") or "1"),
                         help="ısıtma işçisi sayısı (1 = tek süreç, eski davranış)")
        _ap.add_argument("--blok", type=int, default=int(os.environ.get("DOLGU_BLOK", "20") or "20"),
                         help="işçilerin paylaştığı ardışık kesit dilimi")
        _ap.add_argument("--isit", default="", help="(iç kullanım) ısıtma işçisi kipi: iş dizini")
        _a = _ap.parse_args()
        if not _a.isit:
            _yur_onkontrol(_a.anlik)
        if _a.isit:
            anlik_isit(_a.anlik, _a.isit, max(1, _a.blok), _a.kesit)
        elif _a.isci > 1:
            anlik_cok(_a.anlik, _a.isci, _a.cikti or None, _a.kesit, max(1, _a.blok))
            sys.exit(kabul_kodu())
        else:
            anlik_kos(_a.anlik, _a.cikti or None, _a.kesit)
            sys.exit(kabul_kodu())
    else:
        _ana()
