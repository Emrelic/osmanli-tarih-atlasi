# -*- coding: utf-8 -*-
"""
DENETLE_YAYIN — index.html'in istediği her dosya gerçekten yayınlanıyor mu?
============================================================================

Bu araç bir vakadan doğdu. 2026-07-30'da `data/olaylar_ek8.js` şu durumdaydı:

    index.html    <script src="data/olaylar_ek8.js?v=r70"></script>   ✓ commit'li
    data/olaylar_ek8.js                                               ✗ UNTRACKED

Yayın o dosyada 404 alıyordu. `js/app.js` `window.OLAYLAR_EK8 || []` kalıbını
kullandığı için sayfa ÇÖKMÜYORDU — beş kronoloji maddesi (Şehrizor 1554, Fizan
1577, Nahçıvan 1585, Azak 1637, Limni 1657) canlıda sessizce yoktu. Dört commit
boyunca kimse görmedi.

Kök sebep bir yazım hatası değil, PARALEL OTURUM tuzağı: bir oturum
`arac/surum_damgala.py` çalıştırıp `index.html`'i commit ediyor, ama o dosya
başka oturumun eklediği yeni `<script>` satırını da taşıyor ve o oturumun
veri dosyası henüz untracked. `git add index.html` masum görünüyor.

Aynı sınıf o gün üç kez vurdu:
  1. Başka oturumun 13 yerleşim eklemesi benim commit'ime karıştı (mesaj
     sayıları yanlış kaldı)
  2. Benim düzenlemem koşan üretimin ortasına düştü (üretim çöpe gitti)
  3. Bu: index.html satırı commit'li, veri dosyası değil

Bu araç üçüncüsünü yakalar. Birinci ve ikincisinin karşılığı CLAUDE.md §7'deki
kilit kuralıdır — onlar disiplinle, bu ise ölçümle çözülür.

Kullanım:
    py arac/denetle_yayin.py           # özet
    py arac/denetle_yayin.py --ayrinti # her varlığı tek tek listele

İhlal varsa çıkış kodu 1. Commit ETMEDEN ÖNCE koşturulmalı.
"""
import argparse
import io
import json
import os
import re
import subprocess
import sys
import tempfile

# ⚠️ KORUMALI. İki TextIOWrapper aynı buffer'ı sararsa ilki çöp toplandığında
# buffer KAPANIR ve bu modülü İÇE AKTARAN aracın çıktısı
# "ValueError: I/O operation on closed file" ile ölür. Üç kez yaşandı.
# 🔴 ARAC-STDOUT-A-1010 (DENETLE-STDOUT-1010'un aynısı, denetle.py 65b8965d):
# `redirect_stdout(io.StringIO())` altında `encoding` None'dır (öznitelik VAR,
# getattr varsayılanı devreye GİRMEZ) ve `buffer` yoktur ⇒ eski satır içe
# aktarımı AttributeError ile düşürüyordu. Buffer'ı olmayan akış (StringIO)
# zaten str taşır, sarılmaz; konsol/dosya davranışı AYNI.
if ((getattr(sys.stdout, "encoding", None) or "").lower() not in ("utf-8", "utf8")
        and hasattr(sys.stdout, "buffer")):
    sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding="utf-8", errors="replace")

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# index.html'in çektiği yerel varlıklar: src= ve href=
VARLIK = re.compile(r'(?:src|href)\s*=\s*"([^"]+)"')


def yerel_mi(yol):
    return not (yol.startswith("http://") or yol.startswith("https://")
                or yol.startswith("//") or yol.startswith("data:")
                or yol.startswith("#") or yol.startswith("mailto:"))


# ---------------------------------------------------------------------------
# SÜRÜM DAMGASI — kod yayına gitti, tarayıcı eskisini gösteriyor
# ---------------------------------------------------------------------------
# Vaka (ölçüldü, 2026-07-30): damga r83'te dört commit boyunca takılı kaldı.
# `591a5c6` css+js değiştirdi, damga r83 kaldı; `b8e4794` js/app.js değiştirdi,
# damga yine r83. Kod GitHub Pages'e gitti ama tarayıcılar `?v=r83` ile
# önbelleğe alınmış eski dosyayı sunmaya devam etti — kullanıcı "değişmemiş"
# dedi, oturum "yaptım" dedi, ikisi de haklıydı.
#
# ⚠️ EŞİK YOK, SAYIM VAR. Bu denetimin öznel bir eşiği yok: bir commit js/ ya da
# css/ değiştirmişse damga sayısı ARTMIŞ olmalı, o kadar. Son 30 commit üzerinde
# ölçüldü: 6 commit js/css değiştirmiş, 3'ünde damga artmamış, ÜÇÜ DE GERÇEK
# (591a5c6, b8e4794, cbbc0b9). Yanlış alarm sıfır.
#
# İki ayrı soru sorulur — ikincisi daha değerlidir, çünkü commit'ten ÖNCE uyarır:
#   1) geçmişte hangi commit damgayı unuttu (tarihsel, düzeltilemez)
#   2) ŞU AN çalışma ağacında js/css değişmiş ama damga HEAD'dekiyle aynı mı
SURUM_GENEL = re.compile(r'window\.SURUM\s*=\s*"r(\d+)"')
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import surum_damgala as _sd          # dosya_damgasi(): damgayı üreten ve sınayan AYNI işlev


def _git(*a):
    try:
        c = subprocess.run(["git"] + list(a), cwd=KOK, capture_output=True,
                           text=True, encoding="utf-8", errors="replace", check=True)
        return c.stdout
    except (subprocess.CalledProcessError, FileNotFoundError):
        return None


def _damga_no(metin):
    """index.html içindeki GENEL damga (window.SURUM) sayısı; yoksa None.
    (Eskiden en büyük ?v=rNN idi; etiket damgaları artık içerik özeti, sürüm numarası değil.)"""
    if metin is None:
        return None
    m = SURUM_GENEL.search(metin)
    return int(m.group(1)) if m else None


def damga_denetimi(gecmis=30, taban="origin/main"):
    """(gecmis_ihlaller, calisma_agaci_ihlali) — ikisi de listedir.

    DOSYA BAŞINA DAMGA (13 Ekim 2026): ① kapsam `js/ css/` + `data/*.js`e genişledi — `index.html`de
    ETİKETİ olmayan tembel yüklenen veri dosyaları (kaynaklı halka, ek okuma, petek gövde…)
    yalnız GENEL damgayla (window.SURUM) önbellek kırar; değişince o da artmalı.
    ② `taban..HEAD` arasındaki commit'ler henüz yayında değil — genel damgayı push kapısı
    SONRADAN yazar ⇒ bunlar atlanır (yoksa her oturumda yanlış alarm). ③ Eski "çalışma ağacında
    js/css değişmiş, damga aynı" uyarısı KALKTI: etiket damgası artık içerikten türediği için
    aynı hata (kod değişti, damga eski) ana denetimde diskteki dosyayla DOĞRUDAN yakalanır."""
    log = _git("log", "--format=%H", "-n", str(gecmis + 1))
    if log is None:
        print("UYARI: git log çalıştırılamadı — damga denetimi ATLANDI")
        return None, None
    commitler = log.split()
    bekleyen = set((_git("rev-list", taban + "..HEAD") or "").split())
    ihlal = []
    for i in range(len(commitler) - 1):
        c, p = commitler[i], commitler[i + 1]
        if c in bekleyen:
            continue
        dokunan = [l.strip() for l in (_git("show", "--name-only", "--format=", c) or "").splitlines()
                   if l.strip().startswith(("js/", "css/")) or
                   (l.strip().startswith("data/") and l.strip().endswith(".js"))]
        if not dokunan:
            continue
        yeni = _damga_no(_git("show", c + ":index.html"))
        eski = _damga_no(_git("show", p + ":index.html"))
        if yeni is None or eski is None:
            continue
        if yeni <= eski:
            # kaç commit sonra düzeldi? (0 = HEAD'e kadar hâlâ takılı)
            bekleme = 0
            for j in range(i - 1, -1, -1):
                bekleme += 1
                if (_damga_no(_git("show", commitler[j] + ":index.html")) or 0) > eski:
                    break
            else:
                bekleme = -1        # hiç artmadı
            ihlal.append((c[:7], eski, dokunan, bekleme))

    return ihlal, []


# ============================================================================
# YAYIN BAYAT MI? — sekiz denetimin ORTAK körlüğü
# ============================================================================
# Ölçüldü (31 Temmuz 2026): yayındaki harita girdiden DOKUZ YERLEŞİM geride.
# Fizan'a dokuz Libya noktası eklendi, r176 o eklemeden önce koştu — ve
# **sekiz denetimin sekizi de "temiz" dedi.** Sebep tek cümle:
#
#     Hepsi çıktının KENDİ İÇİNDE tutarlı olup olmadığına bakıyor,
#     hiçbiri çıktının GÜNCEL olup olmadığına bakmıyor.
#
# ⚠️⚠️ BU ÖLÇÜT EKSİKTİR VE BUNU BİLEREK YAZIYORUM — "denetim var" diye
# güvenilmesin. Ad kümesi karşılaştırması DÖRT hata yüzünden üçünü kaçırır:
#   1. yerleşim SİLİNİRSE      → PETEKLER'de fazlalık kalır  ← BU YAKALANIR
#      (⊖ simetrik yazıldı, iki yön ayrı satır olarak raporlanıyor)
#   2. yerleşim TAŞINIRSA      → ad kümesi aynı, hücre yanlış yerde  ✗ KAÇAR
#   3. `d:`/`v:`/`s:` DEĞİŞİRSE → geometri güncel, boyama bayat      ✗ KAÇAR
#   4. üretimin ORTASINDA veri değişirse → ad kümesi aynı            ✗ KAÇAR
#      (CLAUDE.md §7 kilit kuralı; bu depoda yedi kez yaşandı)
#
# DOĞRU ÇÖZÜM ve geçici olmasının sebebi: çıktı kendi GİRDİ PARMAK İZİNİ
# taşımalı. `girdi.parmak_izi()` zaten var; motor bir sonraki koşuda
#     window.URETIM_IZI = {girdi:"<sha256>", motor:{...}}
# yazacak ve denetim tek soru soracak: *çıktıdaki iz = bugünkü girdinin izi mi?*
# O geldiğinde aşağıdaki fonksiyon tek satıra iner ve DÖRT yüzü birden kapatır.
def bayat_mi():
    """(yalnız_girdide, yalnız_ciktida, yöntem, BAYAT) — son değer üç durumlu:
    True = bayat · False = taze · None = ölçülemedi.

    🔴 DÖRDÜNCÜ DEĞER SONRADAN EKLENDİ, ÇÜNKÜ YOKLUĞU HATAYA YOL AÇTI.
    `URETIM_IZI` yöntemi bu fonksiyona sonradan eklendi ve hükmü YALNIZ
    `yöntem` metnine yazıldı; çağıran ise kararını hâlâ eski ad-kümesi
    listelerine (`eksik or fazla`) bakarak veriyordu. İz yöntemi boş liste
    döndürdüğü için çıktı şunu bastı:

        ✓  yayın tazeliği: girdi ile harita aynı (🔴 İZ UYUŞMUYOR — YAYIN BAYAT)

    Yani araç bayatlığı GÖRDÜ, doğru teşhis etti, ekrana yazdı — ve ✓ verdi.
    Güçlü yöntemin cevabı MESAJ kanalına konup KARAR kanalına bağlanmayınca
    ölçüm bir sayaca dönüşmüştü. Ders: yeni bir yöntem eklerken hükmün
    nereden okunduğu da taşınmalı, yoksa eski yöntem sessizce hükmetmeye
    devam eder.
    """
    yol = os.path.join(KOK, "data", "donemler.js")
    if not os.path.exists(yol):
        return None, None, "donemler.js YOK", None
    metin = open(yol, encoding="utf-8").read()
    # URETIM_IZI geldiyse ONU kullan — ad kümesi karşılaştırmasına düşme.
    m = re.search(r'window\.URETIM_IZI\s*=\s*(\{.*?\})\s*;', metin, re.S)
    try:
        sys.path.insert(0, os.path.join(KOK, "arac"))
        import girdi as _g
        Y = _g.yukle(sessiz=True)
    except Exception as e:
        return None, None, "girdi okunamadı: %s" % e, None
    if m:
        try:
            iz = json.loads(m.group(1))
            # `parmak_izi()` DÜZ sözlük döndürür: {dosya: sha256}. Çıktıdaki iz
            # ise kümelenmiştir: {"girdi": {...}, "motor": {...}}.
            # 🔴 Burada `bugun.get("girdi")` yazılıydı ve düz sözlükte o anahtar
            # olmadığı için HER ZAMAN None geliyordu → karşılaştırma HER ZAMAN
            # eşitsiz → denetim üretimden bir saniye sonra bile "BAYAT" derdi.
            # Eski hâlinde görünmüyordu çünkü hüküm ✓ dalına düşüyordu; yani iki
            # hata birbirini örtüyordu. Yakalandı çünkü elle alınan sha256 ile
            # aracın söylediği ÇELİŞTİ: el "1 dosya değişti" dedi, araç "3".
            eski = iz.get("girdi") or {}
            yeni = _g.parmak_izi() or {}
            if not isinstance(yeni, dict) or not yeni:
                return None, None, "parmak_izi() boş/beklenmedik döndü", None
            if set(eski) != set(yeni):
                # Girdi dosyası kümesi değişmiş: kıyas anlamlı değil, ama bu da
                # bir bulgudur — sessizce "taze" deme.
                return [], [], ("girdi DOSYA KÜMESİ değişmiş: %s"
                                % ", ".join(sorted(set(eski) ^ set(yeni)))), True
            if eski == yeni:
                return [], [], "sha256 izi", False
            # Hangi dosyanın değiştiğini SÖYLE — "bayat" tek başına iş görmez,
            # üretimi kimin bozduğu bilinmezse kilit protokolü uygulanamaz.
            degisen = sorted(set(eski) | set(yeni))
            fark = [a for a in degisen if eski.get(a) != yeni.get(a)]
            return [], [], "sha256 izi — değişen: %s" % (", ".join(fark) or "?"), True
        except Exception:
            pass
    i = metin.find("window.PETEKLER = ")
    if i < 0:
        return None, None, "PETEKLER bulunamadı", None
    j = metin.index("];", i) + 1
    petekler = json.loads(metin[i + len("window.PETEKLER = "):j])
    cikti = {p.get("a") for p in petekler}
    girdi_adlar = {y["ad"] for y in Y}
    _e, _f = sorted(girdi_adlar - cikti), sorted(cikti - girdi_adlar)
    return _e, _f, "ad kümesi (GEÇİCİ — 3 hata sınıfını kaçırır)", bool(_e or _f)


# ============================================================================
# ÜRETİM İZİ KAPSAMI (İş G, 2 Ağustos) — "✓ tazelik" HANGİ dosyalar için?
# ============================================================================
# Ölçüldü: 7 üretilen çıktının 6'sında URETIM_IZI yoktu. bayat_mi() hükmü
# YALNIZ izi taşıyan dosya için geçerli (yukarıdaki kendi yorumu söylüyor) —
# yani tek dosya için "taze" deyip gerisi hakkında HİÇBİR ŞEY bilmeden ✓
# basıyorduk. Bugün üçüncü kez çıkan sınıf: araç yeşil veriyor, KAPSAMINI
# söylemiyor. Bu bölüm kapsamı sayar ve izsizleri ADIYLA yazar.
URETILENLER = {
    "data/donemler.js":         "uret_petek.py",
    "data/bolgeler.js":         "uret_petek.py",
    "data/devletler_harita.js": "uret_petek.py",
    "data/petek_govde.js":      "uret_petek.py",
    "data/altlik.js":           "uret_altlik.py",
    "data/devirler.js":         "uret_devirler.py",
    "data/bekleyenler.js":      "uret_bekleyenler.py",
}


# 🔴 KOŞU ÜRETİCİLERİ — `D229`un kapsamı (Emre onayı, 1 Ekim 2026).
#   Bu ikisinin ürünü KOŞU SIRASINDA bayatlar: koşu saatlerce sürer, girdi
#   o sırada ilerler. Yapısaldır, ihmal değil ⇒ yayını DURDURMAZ.
#   ⚠️ Liste DAR tutulur: buraya bir üretici eklemek, o ürünün bayatlığını
#     kalıcı olarak görünmez kılar. Ucuz üreticiler (altlik · bekleyenler)
#     BURAYA GİRMEZ — onlar tek komutla tazelenir, bayat kalmaları ihmaldir.
KOSU_URETICILERI = {"uret_petek.py", "uret_devirler.py"}


# ============================================================================
# 🧪 SINAMA KAPISI — sınama ilanıyla koşmuş motorun çıktısı YAYINA GİDEMEZ
# ============================================================================
# Koordinatör hükmü (6 Ekim 2026): `kaynak_durum.py kapi` (SINAMA) bekçi
# yasağı koymadan koşu ilanı verir; bedeli, o koşunun çıktısının yayına
# GİDEMEMESİDİR. Motor ilanın kodunu damgaya geçirir:
#     window.URETIM_IZI = {"girdi":…, "kapi":{"kod":"SINAMA", "durum":…}, "motor":…}
# (B kuyruğu, `uret_petek.py` tuzda — UMIT-W10-KAPI-HUKUM-1006). Bu kapı onu okur.
# ⚠️ BUGÜN `kapi` ALANI HİÇBİR ÇIKTIDA YOK: B kuyruğu yaması inmedi. Alan yoksa
#    çıktı "kapı öncesi" sayılır: SINAMA mı KOSU mu ÖLÇÜLEMEZ, basılır, BLOKE
#    ETMEZ. Bloke etseydi bugünkü her yayın dururdu. Yama inince bu açık kapanmalı:
#    `KAPI_ALANI_ZORUNLU = True` ⇒ alanı olmayan çıktı da DURUR (tek satır).
KAPI_ALANI_ZORUNLU = False
SINAMA_KODU = "SINAMA"


def kapi_damgasi():
    """{"sinama": [...], "kapisiz": [...], "kosu": [...], "okunamadi": [...]} —
    `data/*.js` içindeki HER `URETIM_IZI`den motor ürünü olanların `kapi.kod`u.

    🔴 EVREN `URETILENLER` DEĞİL, YAYIN YÜZEYİ (ölçüldü, 6 Ekim 2026): motorun
    kaynak çıktıları (`donemler.js` · `devletler_harita.js` · `petek_govde.js`)
    `.gitignore`dadır; yayına `kodla.py`nin `*_ust.js` + `*_parca.js` eserleri
    gider ve damga satırı `*_ust.js`e AYNEN taşınır. Kaynağa bakan kapı yayın
    makinesinde KÖR kalırdı. Motor ürünü = iz'in `motor` sözlüğünde
    `uret_petek.py` var (altlik/devirler/bekleyenler kendi üreticisini taşır).
    Bir dosyada birden çok iz olabilir (paketler kaynakları uç uca ekler) ⇒
    hepsi okunur. Bedel ölçüldü: 569 dosya · 149 MB · ~14 sn."""
    import glob
    out = {"sinama": [], "kapisiz": [], "kosu": [], "okunamadi": []}
    for tam in sorted(glob.glob(os.path.join(KOK, "data", "*.js"))):
        yol = os.path.relpath(tam, KOK).replace(os.sep, "/")
        try:
            metin = open(tam, encoding="utf-8").read()
        except (OSError, UnicodeDecodeError):
            out["okunamadi"].append(yol)
            continue
        if "window.URETIM_IZI" not in metin:
            continue
        for m in re.finditer(r'window\.URETIM_IZI\s*=\s*(\{.*?\})\s*;', metin, re.S):
            try:
                iz = json.loads(m.group(1))
            except ValueError:
                out["okunamadi"].append(yol)
                continue
            if "uret_petek.py" not in (iz.get("motor") or {}):
                continue                              # motor ürünü değil
            kapi = iz.get("kapi")
            if not isinstance(kapi, dict):
                out["kapisiz"].append(yol)
            elif kapi.get("kod") == SINAMA_KODU:
                out["sinama"].append("%s (ilan %s)" % (yol, kapi.get("ilan", "?")))
            else:
                out["kosu"].append(yol)
    return out


def kapi_hukmu(k=None):
    """(ihlal, satırlar) — main() bunu basar ve kararına bağlar."""
    k = k if k is not None else kapi_damgasi()
    s = []
    if k["sinama"]:
        s.append("✗  SINAMA DAMGALI ÇIKTI — yayına GİDEMEZ: %d" % len(k["sinama"]))
        s += ["     %s   ← `kaynak_durum.py kapi` ile ilan edilmiş koşunun ürünü" % y for y in k["sinama"]]
    else:
        s.append("✓  SINAMA damgalı çıktı yok")
    if k["okunamadi"]:
        s.append("✗  kapı damgası AYRIŞTIRILAMADI: %s" % ", ".join(k["okunamadi"]))
    if k["kapisiz"]:
        s.append("%s  kapı alanı YOK (B kuyruğu motor yaması öncesi çıktı — SINAMA mı ÖLÇÜLEMEDİ): %s"
                 % ("✗" if KAPI_ALANI_ZORUNLU else "⚪", ", ".join(k["kapisiz"])))
    if k["kosu"]:
        s.append("✓  KOSU damgalı çıktı: %d" % len(k["kosu"]))
    ihlal = bool(k["sinama"] or k["okunamadi"] or (KAPI_ALANI_ZORUNLU and k["kapisiz"]))
    return ihlal, s


def iz_kapsami():
    """(izsiz, bayatlar, taze, diskte_yok, kosu_bayat, olculemedi) — üretilen
    her çıktının izi var mı, varsa kayıtlı girdi özetleri BUGÜNKÜ dosyalarla
    tutuyor mu?

    Hüküm yalnız `girdi` eksenindedir; `motor` ekseni koşu SIRASINDA
    motor_izi_dogrula ile korunuyor ve kod her düzenlendiğinde bütün
    çıktıları kırmızıya boyamak ayrı bir karar ister (bayat_mi de yalnız
    girdiye bakar). İz anahtarı "/" içeriyorsa KÖK'e göre yoldur; içermiyorsa
    önce data/, sonra KÖK denenir (uret_petek izleri data-adlarıyla,
    bekleyenler izi "BEKLEYENLER.md" ile yazar)."""
    import hashlib
    izsiz, bayatlar, taze, yok = [], [], [], []
    kosu_bayat, olculemedi = [], []
    for yol, uretici in sorted(URETILENLER.items()):
        tam = os.path.join(KOK, yol)
        if not os.path.exists(tam):
            yok.append(yol)
            continue
        metin = open(tam, encoding="utf-8").read()
        m = re.search(r'window\.URETIM_IZI\s*=\s*(\{.*?\})\s*;', metin, re.S)
        if not m:
            izsiz.append((yol, uretici))
            continue
        try:
            iz = json.loads(m.group(1))
            kayitli = iz.get("girdi") or {}
        except ValueError:
            izsiz.append((yol, uretici + " — iz VAR ama AYRIŞTIRILAMADI"))
            continue
        fark = []
        # uret_petek izleri girdi.parmak_izi() kümesidir; KÜME değişmişse
        # anahtar-anahtar kıyas kör kalır (yeni dosya eski izde hiç yok —
        # ortaasya2 vakası). bayat_mi'nin küme kıyası buraya da uygulanır.
        if uretici == "uret_petek.py":
            try:
                sys.path.insert(0, os.path.join(KOK, "arac"))
                import girdi as _g
                simdiki = set(_g.parmak_izi())
                if set(kayitli) != simdiki:
                    fark.append("girdi DOSYA KÜMESİ değişmiş: %s"
                                % ", ".join(sorted(set(kayitli) ^ simdiki)))
            except Exception:
                pass
        for ad, ozet in sorted(kayitli.items()):
            if "/" in ad:
                kyol = os.path.join(KOK, ad)
            else:
                kyol = os.path.join(KOK, "data", ad)
                if not os.path.exists(kyol):
                    kyol = os.path.join(KOK, ad)
            if not os.path.exists(kyol):
                fark.append(ad + " (girdi diskte YOK)")
                continue
            _b = open(kyol, "rb").read()
            simdi = hashlib.sha256(_b).hexdigest()
            # 🔴 12 Kasım 2026 (KRON-ETIKET, ölçüldü): iz özeti HAM BAYTtır; LF makinede yazılan iz
            #   (e6e71892c) CRLF çalışma kopyalı makinede (EMRELİC, core.autocrlf) bütün girdileri
            #   "değişmiş" sayıyordu — içerik aynı, yalnız satır sonu. Site dosyası değiştiren her push
            #   bu yüzden düşüyordu. Ham tutmazsa CRLF→LF özeti de denenir; içerik değiştiyse yine bayat.
            if simdi != ozet and b"\r\n" in _b:
                simdi = hashlib.sha256(_b.replace(b"\r\n", b"\n")).hexdigest()
            # 🔴 30 Kasım 2026 (MacBook, ölçüldü): TERS yön — iz CRLF makinede (Windows) yazılmış,
            #   girdi LF çalışma kopyasında (Mac). bekleyenler.js'teki BEKLEYENLER.md izi 94eb9cfd…
            #   LF dosyanın LF→CRLF özetiyle birebir tutuyor; içerik aynı, yalnız satır sonu.
            if simdi != ozet and b"\r\n" not in _b and b"\n" in _b:
                if hashlib.sha256(_b.replace(b"\n", b"\r\n")).hexdigest() == ozet:
                    simdi = ozet
            if simdi != ozet:
                fark.append(ad)
        # ─── ÜÇ KOVA (Emre onayı, 1 Ekim 2026) — eskiden hepsi "BAYAT"tı ──────
        #
        # 🔴 Eski hâlde bu dal ÜÇ AYRI ŞEYİ tek kovaya atıyordu ve üçü de
        #    yayını bloke ediyordu. 1 Ekim'de ölçülünce ayrıştı:
        #
        #   ① ÖLÇÜLEMEDİ — kayıtlı girdinin KENDİSİ diskte yok.
        #      `devirler.js`in 98 girdisinden 3'ü (`devletler_harita.js` ·
        #      `donemler.js` · `petek_govde.js`) `.gitignore`lu HAM ÇIKTIdır;
        #      yayıncı makinede hiç bulunmaz. Bunlara "bayat" demek `D204`ün
        #      ihlalidir: **ölçülemedi ≠ yok ≠ temiz.** Bloke ETMEZ ama
        #      TEMİZ de SAYILMAZ — ayrı satırda, adıyla basılır.
        #
        #   ② KOŞU BAYATI — `uret_petek.py` / `uret_devirler.py` ürünü.
        #      `D229` (Emre, 17 Eylül): *"Koşu çıktısı her zaman bayattır —
        #      yine de yayınlanır."* Koşu N saat sürer, girdi o sırada
        #      ilerler; bu YAPISALDIR, kusur değil. Bloke ETMEZ.
        #
        #   ③ GERÇEK BAYAT — ucuz üreticinin ürünü (`altlik.py`,
        #      `bekleyenler.py`). Bunlar tek komutla tazelenir ⇒ bayat
        #      kalmaları bir İHMALDİR. BLOKE EDER.
        #      📌 Vaka: `altlik.js` 29 Eylül'de üretilmiş, üreticisi 30 Eylül'de
        #        değişmişti; 1 Ekim'de `uret_altlik.py` koşturuldu ve kapandı.
        #        Üç kova olmasaydı bu gerçek kalem, iki yapısal kalemin
        #        arkasında GÖRÜNMEZ olurdu.
        #
        # ⚠️ Sıra önemli: önce ÖLÇÜLEMEDİ bakılır (daha kesin bir ifade),
        #    sonra koşu ürünü mü. `devirler.js` ikisine de girer; doğru yanıt
        #    "ölçemedim"dir, "bayat"tan daha dürüst olanı odur.
        if fark:
            olcülemeyen = [f for f in fark if f.endswith("(girdi diskte YOK)")]
            gercek = [f for f in fark if not f.endswith("(girdi diskte YOK)")]
            if olcülemeyen and not gercek:
                olculemedi.append((yol, olcülemeyen))
            elif uretici in KOSU_URETICILERI:
                kosu_bayat.append((yol, fark))
            else:
                bayatlar.append((yol, fark))
        else:
            taze.append(yol)
    return izsiz, bayatlar, taze, yok, kosu_bayat, olculemedi


# ============================================================================
# ÜRETİLİYOR AMA ÇİZİLMİYOR  (OGRENILENLER §40)
# ============================================================================
# Bugünün en sık kusur sınıfı ve HİÇBİR DENETİM YAKALAMADI — çünkü bütün
# denetimlerimiz verinin DOĞRULUĞUNA bakıyor, TÜKETİLDİĞİNE değil.
# Dört ölçülmüş vaka:
#   ISGALLER        tüketicisi vardı, ÜRETİCİSİ yoktu → canlıda length === 0
#   serbest-hale    üç koşudur üretiliyordu, HİÇ çizilmiyordu
#   KAYNAK-LICENSE  içeriği "404: Not Found"
#   237 madde       `k:` değeri var, CSS sınıfı yok → renksiz
#
# Üç soru sorulur; biri bile eksikse ⚠️:
#   (a) X tanımlı ve DOLU mu
#   (b) js/app.js X'i OKUYOR mu
#   (c) index.html X'in dosyasını YÜKLÜYOR mu
#
# ⚠️ BEKLENEN DEĞER SIFIR DEĞİL. Kasıtlı istisnalar var ve listelenmeli —
# aksi hâlde denetim doğru veriye ihlal der (bugün `k:`↔`etiket:`de aynı
# tuzaktan eşiği 0 yerine ölçülen 5'e çekmiştik).
CIZILMEYEN_MUAF = {
    # 🟡 GEÇİCİ MUAFİYET — 22 Ağustos 2026, ve SÜRESİ BELLİ.
    # NEHİR GEÇİT oturumu 63 geçit noktası teslim etti (köprü · feribot ·
    # sığ-geçit · kale-çifti; 62'si TDV atıflı, 0 Vikipedi). Veri HAZIR ama
    # onu okuyacak MOTOR TARAFI HENÜZ YAZILMADI: `uret_petek.py`de nehir
    # sürtünmesi diye bir şey yok (tek sürtünme EĞİM, satır 1710).
    # ⇒ Bugün bağlansaydı kapı HAKLI olarak "üretiliyor ama çizilmiyor"
    #   diye öterdi. Muafiyet, o günü BEKLEDİĞİMİZİ kaydediyor.
    # 🔴 KALDIRILACAK: nehir bedeli motora girdiği gün bu satır SİLİNİR ve
    #   `data/gecitler.js` hem `girdi.py`ye hem `index.html`e bağlanır.
    #   (`§11`: kabul edilmiş bir borç KAYITSIZ kalırsa yarın kusur diye
    #   yeniden bulunur — bu satır o kaydın kendisidir.)
    "GECITLER": "63 geçit noktası — motor tarafı yazılmadı, BEKLİYOR (22 Ağu 2026)",

    # 🟡 29 AĞUSTOS 2026 — 8. BOYUT, ve muafiyetin sebebi bir KARAR.
    # `olaylar_ek19.js` Fransız Devrimi maddesini taşıyor (UYGULAMA-0035,
    # paket 0035/H-0043 + H-0091). Emre'nin ② kararı (`oturumlar/
    # EMRE-KARARLARI-29AGU.md`): *"8. boyut açılsın ama AYARA BAĞLI olsun,
    # kapatılabilsin açılabilsin kullanıcı ayarlarından"* — **varsayılan
    # KAPALI.**
    # 🔴 ŞİMDİ BAĞLANSAYDI KARARI ÇİĞNERDİ: madde kronolojide KOŞULSUZ
    #   görünür, oysa kullanıcı onu açmamış olacak. Yani kapı "çizilmiyor"
    #   diye ötüyordu ve HAKLIYDI — ama çare bağlamak değil, BEKLEMEK.
    # ⚠️ Ve bekleyen şey ölçülmüş: ARAYÜZ süzgecinin `kapsam:"konu"` mü
    #   `boyut:8` mi okuyacağı HENÜZ KESİNLEŞMEDİ (M-1518'de iki öneri de
    #   duruyor). Süzgeç kararı verilmeden bağlamak, sonra geri almak olur.
    # 🔴 KALDIRILACAK: ARAYÜZ süzgeci + ayar indiği gün bu satır SİLİNİR ve
    #   `data/olaylar_ek19.js` `index.html`e bağlanır.
    "OLAYLAR_EK19": "8. boyut (Fransız Devrimi) — ARAYÜZ süzgeci ve ayarı "
                    "inmeden bağlanmaz; Emre'nin ② kararı varsayılanı KAPALI "
                    "istiyor (29 Ağu 2026)",

    # 🟡 29 AĞUSTOS 2026 — ÜÇ BAĞLANMAMIŞ DOSYA, ve üçü de TUTARLI durumda.
    # Kapı "index.html YÜKLEMİYOR" diye öttü ve HAKLIYDI; ama ölçüldü:
    # üçü `girdi.py`de de YOK. Yani motor da okumuyor, tarayıcı da —
    # yarım bağlama DEĞİL, hiç bağlanmamış.
    # 📌 Ayrım önemli: bu gece DÖRT yarım-bağlama vakası çıktı (bir dosya
    #   girdiye bağlı ama index'te yok, ya da tersi) ve HİÇBİR DENETİM
    #   ötmüyordu. Bu üçü o sınıftan DEĞİL.
    "YERLESIMLER_AMERIKA2":
        "2 nokta · girdi.py'de de YOK — Amerika penceresi açılmadan anlamsız; "
        "DÜNYA PENCERE oturumu bekliyor (29 Ağu 2026)",
    "YERLESIMLER_HINDISTAN":
        "2 nokta · girdi.py'de de YOK — Hindistan'da 143 nokta zaten var, "
        "bu ikisi mükerrer mi ayrı mı ÖLÇÜLMEDİ (29 Ağu 2026)",
    "YERLESIMLER_4FF22B":
        "2 nokta · girdi.py'de de YOK · hash adlı üretilmiş dosya, kaynağı "
        "belirsiz — kim yazdı ve niçin bağlanmadı ÖLÇÜLMEDİ (29 Ağu 2026)",

    # 🟢 YANLIŞ ALARM — ölçüldü ve kapının kendi ölçütü dar çıktı.
    # `index.html` `bekleyenler.js`i YÜKLÜYOR (1 satır) ve `js/app.js`
    # `BEKLEYENLER`i OKUYOR (1 atıf) — yani kullanıcı onu GÖRÜYOR.
    # Kapının "app.js OKUMUYOR" demesinin sebebi ölçüldü: atıf, aracın
    # aradığı biçimde değil (muhtemelen `window.BEKLEYENLER` yerine
    # kısaltılmış ya da koşullu bir erişim).
    # ⚠️ Bu bir MUAFİYET değil, aracın DAR ÖLÇÜTÜNÜN kaydı. Ölçütü
    #   genişletmek ayrı bir iş; burada susturmak yanlış olurdu ama
    #   yayını da bekletmemeli — ikisinin arasındaki yol bu satır.
    "BEKLEYENLER":
        "YANLIŞ ALARM — index.html YÜKLÜYOR (1) ve app.js OKUYOR (1); "
        "kapının atıf deseni dar. Ölçüt genişletilecek (29 Ağu 2026)",
    # 🔴 Bu üçüncüsü ötekilerden AYRI CİNS ve bağlanması KOŞUYU ÖLDÜRÜR:
    #   adı `yerlesimler_` ile başlıyor ama içeriği bir YAMA (19 kayıt,
    #   `ad:` + düzeltilecek dönemler). `girdi.py` onu yerleşim dizisi
    #   sanıp yükleme anında `ValueError` atar.
    # ⇒ Çare bağlamak değil YENİDEN ADLANDIRMAK: `data/yama_kafkas_1590.js`.
    #   İçeriği FERHAT PAŞA oturumuna sınatıldı (Iranica ile), hükmü gelince
    #   koordinatör uygular ve bu satır SİLİNİR.
    "YERLESIMLER_KAFKAS_DUZELTME":
        "19 kayıtlık YAMA, adı yanıltıcı · bağlanırsa girdi.py ValueError atar · "
        "yeniden adlandırılacak, hükmü FERHAT PAŞA'dan bekleniyor (29 Ağu 2026)",
    "PETEK_GOVDE": "motor ara çıktısı — index.html'e BİLEREK yüklenmiyor",
    "PETEK_GOVDE_PARCA": "aynı, PETEK_GOVDE'nin parça havuzu",
    "PARCALAR": "DONEMLER'in parça havuzu — app.js DONEMLER üzerinden çözer",
    "DEVLET_PARCALAR": "DEVLET_HARITA'nın parça havuzu, aynı desen",
    "DEVIRLER_KAYNAK_OZET": "üretim raporu, arayüz tüketicisi yok (bilerek)",
    # ⚠️ URETIM_OLCU'nun tüketicisi BU DOSYANIN KENDİSİ — `URETIM_IZI` ile aynı
    # sınıf ve o zaten muaf. Arayüzde görünmesi beklenmiyor; koşudan koşuya
    # çıktı kıyası için yazılıyor (koşu 9: Osmanlı 9/9 kesitte +0, yabancı
    # 1700-1900 arası +8…+10,7% — Rusya Sibirya'yı, İsveç Lapland'i alıyor).
    "URETIM_OLCU": "çıktı kıyası künyesi — tüketicisi denetle_yayin.py'nin kendisi",
    # ── YAMA DOSYALARI · 16 Ağustos 2026 ─────────────────────────────
    # 🔴 Bunlar VERİ DEĞİL, VERİYE UYGULANAN YAMALARDIR. Bir oturum
    # araştırmasını ayrı bir dosyaya yazar, sahip oturum onu asıl dosyaya
    # işler, yama TÜKETİLMİŞ olur. Tarayıcının onları yüklemesi YANLIŞ
    # olurdu: aynı bilgi iki kez girer ve hangisinin canlı olduğu
    # sorulamaz hâle gelir.
    # ⚠️ Muafiyet "boş ver" demek DEĞİL — uygulanıp uygulanmadığı ayrı
    # ölçülüyor: kademe yamaları 245 `k:` + 187 `kd:` olarak indi (0
    # atlanan), künye yaması 32 kayıt olarak `devletler.js`e girdi
    # (392 → 424). Uygulanmamış bir yama bu satırın arkasına saklanamaz.
    "KADEME_YAMA": "yama dosyası — sahibi asıl veriye işler, tarayıcı OKUMAZ",
    "KUNYE_YAMA": "yama dosyası — devletler.js'e işlendi (392 → 424), tüketildi",
    # `yerlesimler_8beb2b.js` DOSYA olarak var ama kayıt dizisi BOŞ (0 nokta,
    # node ile ölçüldü) ve bu yüzden `girdi.py`ye de BİLEREK bağlanmadı.
    # Yüklemek hiçbir şey eklemez; "bağlı" görünmesi sahibinin işini BİTMİŞ
    # gösterir. Sahibi yazınca hem buradan hem MUAF'tan çıkar.
    "YERLESIMLER_8BEB2B": "dosya BOŞ (0 kayıt) — girdi.py'ye de bağlanmadı",
    # 🔴 EK10·EK11·EK12 — BAĞLANMADI, ÇÜNKÜ RENKLERİ YOK. Bağlanırlarsa
    # kimliksiz devlet uyarısı üretir ve haritada renksiz kalırlar. Bekleyen
    # üç kimlik: `sibir-hanligi` · `estonya` · `izlanda` (PETEK/NOKTA PARTİ 19,
    # her biri için gerekçe ve TDV durumu ILERLEME.md'de). RENK oturumu açılıp
    # üçü yazıldığında bu üç satır SİLİNİR ve dosyalar index.html'e bağlanır.
    # ⚠️ Muafiyet KALICI DEĞİL — bir sonraki koşuda kapanması beklenen borç.
    # 🔴 KORİDOR — 13 Ağustos 2026, GEÇİCİ MUAFİYET ve gerekçesi ölçülmüş.
    # Veri HAZIR ve DOĞRU: 65 boğum düğümü · 64 kenar · 39/65 durak mevcut
    # yerleşimlerle eşleşti · kaynak SAK–ÇETİN (DergiPark, 43 s., Konya
    # Şer'iye Sicili + Mühimme). `index.html` 13 Ağu'da BAĞLANDI — yani veri
    # tarayıcıya İNİYOR; eksik olan yalnız `js/app.js`in ÇİZİM kodu ve o iş
    # ARAYÜZ oturumunun kuyruğunda.
    # ⚠️ BU BİR TASARIM TERCİHİ DEĞİL, BİR BORÇTUR. `EK10/11/12` ile aynı
    # sınıf: "bir sonraki koşuda kapanması beklenen". Kalıcı muafiyet,
    # kapatılmış borç gibi görünür ve unutulur — o yüzden tarih ve şart
    # yazılı: ARAYÜZ koridoru çizdiğinde BU İKİ SATIR SİLİNİR.
    # 📌 Ve muafiyetin bedeli ölçülü: koridor verisinin değeri çizimden
    # BAĞIMSIZ — ③ (bölge ataması) ve ④ (zaman ayağı) altyapı maddeleri onu
    # VERİ olarak kullanacak, ekranda görünmesini beklemeden.
    "KORIDOR_DUGUM": "65 düğüm — index.html BAĞLI, app.js çizimi ARAYÜZ'de, GEÇİCİ",
    "KORIDOR_KENAR": "64 kenar — aynı, ARAYÜZ çizince bu satır SİLİNİR, GEÇİCİ",
    # 🔴 HALKA 2 — 16 Ağustos 2026, YUKARIDAKİYLE AYNI SINIF AMA BİR FARKLA:
    # bunlar `index.html`e daha BAĞLANMADI bile (yukarıdakiler bağlıydı,
    # yalnız çizimi yoktu). Yani borç bir kademe daha derin ve iki adım
    # gerekiyor: ① index.html satırı ② app.js çizimi. İkisi de ARAYÜZ'ün.
    # Veri ölçüldü ve DOĞRU: NOKTA MENZİL'in Avusturya kolu, 11 düğüm ·
    # 10 kenar · Belgrad→Viyana, TDV `menzil--osmanli` ile zaman çerçevesi
    # (1539-1839) ve saat aralığı (3-28 saat) DOĞRULANMIŞ. Güzergâhın
    # kendisi `kesinlik:3 · kaynak:"bulunamadı"` damgalı — TDV kolları
    # sayıyor ama duraklarını saymıyor, o yüzden duraklar SEÇİLDİ (uydurulmadı).
    # ⚠️ Ve bu veri çizilmeden de iş görür: maliyet-mesafe motorunun
    # doğrulama kümesi. Değeri ekranda değil ÖLÇÜMDE.
    "KORIDOR_HALKA2_DUGUM": "11 düğüm (Belgrad→Viyana) — index.html'e HENÜZ "
                            "BAĞLANMADI, ARAYÜZ bağlayınca SİLİNİR, GEÇİCİ",
    "KORIDOR_HALKA2_KENAR": "10 kenar — aynı, GEÇİCİ",
    "YERLESIMLER_EK10": "12 noktanın 4'ü — `sibir-hanligi` rengi bekliyor, geçici",
    "YERLESIMLER_EK11": "4 nokta — `estonya` rengi bekliyor, geçici",
    "YERLESIMLER_EK12": "4 nokta — `izlanda` rengi bekliyor, geçici",
    # ⚠️ ESKİ GEREKÇE ÇÜRÜKTÜ VE BİR BOŞLUĞU GİZLEDİ (3 Ağustos 2026):
    # burada "app.js üretilmiş geometriyi okur, HAM NOKTAYI DEĞİL" yazıyordu.
    # ÖLÇÜM tersini söylüyor: app.js ham noktayı İKİ yerde okur —
    # app.js:1022 (ISARET_KAYNAK: harita işaretleri) ve app.js:2162 (yer
    # dizini). O çürük cümle yüzünden 789 nokta (afrika·asya·avrupa·ek·
    # ortaasya2) toprağı çizilirken ADI GÖRÜNMEZ kaldı ve denetim eşikte
    # yakaladı. Yorumdaki gerekçe ölçüm değildir — bu satırlar artık ölçümle
    # yazılıyor. Çözüm: index.html:190-195 beş parti dosyasını TEK yerde
    # `window.YERLESIMLER`e birleştirir; app.js yalnız birleşik diziyi okur.
    "YERLESIMLER": "app.js HAM noktayı OKUR (app.js:1022 işaretler, :2162 "
                   "yer dizini) ve index.html yükler — muafiyet aslında "
                   "gereksiz; kayıt, eski 'okumaz' gerekçesinin geri "
                   "yazılmaması için ölçümüyle duruyor",
    "YERLESIMLER_AFRIKA": "index.html:190-195'te window.YERLESIMLER'e "
                          "BİRLEŞTİRİLİR; app.js birleşik diziyi okur "
                          "(adıyla okumaz, bu yüzden muaf)",
    "YERLESIMLER_AVRUPA": "aynı — index.html'de birleştirilir, app.js "
                          "birleşik diziyi okur (app.js:1022, :2162)",
    "YERLESIMLER_ASYA": "aynı — index.html'de birleştirilir",
    "YERLESIMLER_EK": "aynı — index.html'de birleştirilir",
    "YERLESIMLER_ORTAASYA2": "aynı — index.html'de birleştirilir",
    "KIMLIKLER": "EMEKLİ dosya (0408bca, İş F) — okunmaması/yüklenmemesi "
                 "KASITLI: harita: değerleri devletler.js'e taşındı, tek "
                 "otorite o (EMEKLI sözlüğüyle tutarlı)",
    "GOLLER": "motor girdisi — girdi.oku_goller(), uret_petek.py doğrudan okur",
    "URETIM_IZI": "üretim parmak izi — tüketicisi denetle_yayin.py'nin kendisi",
}


_DINAMIK_ONBELLEK = {}


def _dinamik_topluyor(ad):
    """`window.<ad>` bir DİNAMİK TOPLAYICI tarafından okunuyor mu?

    🔴 11 Ağustos 2026 — `C14`ün bu araçtaki vakası: *bir aletin EVRENİ
    değişince, alet DEĞİŞMEDEN sessizce yanılır.*

    §40 kontrolü, adı `app.js`/`index.html` metninde HARFİYEN arıyordu. Ama
    10 Ağustos'ta `app.js`teki elle tutulan `OLAYLAR` concat zinciri dinamik
    toplamaya çevrildi (`Object.keys(window).filter(/^OLAYLAR(_EK\\d*)?$/)`),
    11 Ağustos'ta `index.html`teki `YERLESIMLER` zinciri de. ⇒ Adlar artık
    metinde HİÇ GEÇMİYOR ve araç **41 SAHTE ALARM** vermeye başladı — hepsi
    gerçekte okunan dosyalar (`OLAYLAR_EK2..EK14`, `YERLESIMLER_EK13..`).

    📌 Ve iki zincirin ikisi de aynı sebeple kaldırılmıştı: elle tutulan liste
    bir kez unutulunca 58 madde + 59 nokta kullanıcıya GÖRÜNMEMİŞTİ. Yani
    doğru düzeltme, onu denetleyen aleti kör etti. **Kusur ne düzeltmede ne
    alette — ARALARINDAKİ sözleşmede** (`MIMARI.md §2.9`).

    Çare: dosyalardaki `^`-çıpalı JS düzenli ifade sabitleri sökülür ve ad
    onlara karşı sınanır. Toplayıcı deseni değişirse bu da kendiliğinden
    değişir — ikinci bir elle liste doğmaz.
    """
    if not _DINAMIK_ONBELLEK:
        desenler = []
        for dosya in (os.path.join(KOK, "js", "app.js"),
                      os.path.join(KOK, "index.html")):
            try:
                m = open(dosya, encoding="utf-8").read()
            except Exception:
                continue
            # /^BIRSEY(...)?$/  biçimli JS regex sabitleri
            for ham in re.findall(r"/(\^[A-Za-z0-9_()\\\[\]{}?*+|$.-]+)/", m):
                try:
                    desenler.append(re.compile(ham))
                except re.error:
                    pass
            # 🔴 ÖNEK DEYİMLERİ — 22 Ağustos 2026, `C14`ün ÜÇÜNCÜ vakası.
            # Bu yardımcı 11 Ağustos'ta regex toplayıcılar için yazıldı ve
            # doğru çalıştı. Ama `js/app.js:5263` kronolojileri REGEXLE DEĞİL
            # DİLİM KARŞILAŞTIRMASIYLA topluyor:
            #     if (anahtar.slice(0, 10) !== "KRONOLOJI_") return;
            # ⇒ Aynı iş, başka deyim. Alet 26 SAHTE ALARM verdi (bütün
            # `KRONOLOJI_*` dosyaları "app.js OKUMUYOR" diye işaretlendi).
            #
            # ⚠️ Ve zararı "gürültü" değil KÖRLÜK: 26 sahte satırın arasında
            # GERÇEK bir bulgu (5 `YERLESIMLER_*` dosyası) duruyordu ve
            # okunmuyordu. Bir denetim, kurt masalı anlattığı ölçüde susar.
            #
            # 📌 Ders, yardımcının kendi başlığındakinin bir kademe ötesi:
            # orada *"toplayıcı DESENİ değişirse bu da kendiliğinden
            # değişir"* deniyor — ama yalnız DESEN değişirse. **DEYİM
            # değişince (regex → slice) alet yine kör kaldı.**
            for onek in re.findall(
                    r'\.slice\(\s*0\s*,\s*\d+\s*\)\s*[!=]==?\s*"([A-Z0-9_]+)"', m):
                desenler.append(re.compile(re.escape(onek)))
            for onek in re.findall(r'\.startsWith\(\s*"([A-Z0-9_]+)"\s*\)', m):
                desenler.append(re.compile(re.escape(onek)))
        _DINAMIK_ONBELLEK["d"] = desenler
    return any(d.match(ad) for d in _DINAMIK_ONBELLEK.get("d", []))


def _yorumsuz_html(s):
    """HTML yorumlarını (`<!-- … -->`) siler.

    ⚠️ Dize içindeki `<!--` diye bir şey pratikte yok; bu yüzden basit
    tarama YETERLİ ve `§11`in "kendi ayrıştırıcını yazma" uyarısı burada
    ölçülü olarak esnetiliyor: tam bir HTML ayrıştırıcısı çağırmak, YALNIZ
    yorum elemek için orantısız. Kapsam dar tutuldu, gerekçe yazıldı.
    """
    return re.sub(r"<!--.*?-->", " ", s, flags=re.S)


def _yorumsuz_js(s):
    """JS yorumlarını siler — `/* … */` ve satır sonu `//`.

    🔴 DİZE FARKINDA: `kaynak:"https://…"` içindeki `//` KORUNUR. Bu tam
    olarak `arac/yorum_temizle.py`nin öğrendiği ders (13 Ağustos): naif bir
    "ilk `//`den sonrasını at" kuralı projenin BÜTÜN kaynak bağlantılarını
    sessizce yok ederdi.
    """
    s = re.sub(r"/\*.*?\*/", " ", s, flags=re.S)
    cikti = []
    for sat in s.split("\n"):
        ic = False
        kacis = False
        kes = len(sat)
        for i, ch in enumerate(sat):
            if kacis:
                kacis = False
                continue
            if ch == "\\":
                kacis = True
                continue
            if ch in "\"'":
                ic = not ic
                continue
            if not ic and ch == "/" and i + 1 < len(sat) and sat[i + 1] == "/":
                kes = i
                break
        cikti.append(sat[:kes])
    return "\n".join(cikti)


# -----------------------------------------------------------------------------
# 🆕 UFUK EŞİTLİĞİ (ZAMAN-GENİŞ-1008 · koordinatör hükmü, gerekçe H-0008)
# -----------------------------------------------------------------------------
# Ufuk İKİ yerde yaşar: `arac/girdi.py` (UFUK · VERI_UFKU — motorun ve denetimin
# otoritesi) ve `js/app.js` (BASLANGIC · BITIS · VERI_UFKU — arayüzün kopyası).
# H-0008'de bir yamanın motor yarısı indi, arayüz yarısı geri alınmış kaldı ve
# hiçbir kapı SORMADI. Bu soru ikisini YAYINDAN ÖNCE karşılaştırır.
# Okunan ÜÇ literal (Z2'nin sözleşmesi, `ZAMAN-Z2-1008.md §R2`):
#     var BASLANGIC = gunIdx("…");   var BITIS = gunIdx("…");
#     var VERI_UFKU = ["…", "…"];
# Yorumlar silinerek okunur (yorumdaki bir örnek eşleşmesin). Her literal
# TAM BİR KEZ bulunmalı: yok ya da çift ⇒ ÖLÇÜLEMEDİ ⇒ ihlal (temiz DEĞİL).
# Sınav (iki yön): `py denetim/ARAC-ZAMAN-Z1-SINAV-1008.py`.
_UFUK_RX = {
    "BASLANGIC": re.compile(r'^\s*var\s+BASLANGIC\s*=\s*gunIdx\(\s*"([^"]+)"\s*\)', re.M),
    "BITIS": re.compile(r'^\s*var\s+BITIS\s*=\s*gunIdx\(\s*"([^"]+)"\s*\)', re.M),
    "VERI_UFKU": re.compile(r'^\s*var\s+VERI_UFKU\s*=\s*\[\s*"([^"]+)"\s*,\s*"([^"]+)"\s*\]', re.M),
}


def ufuk_esitligi(app_yol=None):
    """→ (ihlal: bool, satırlar: [str]). app.js ↔ girdi.py ufuk sabitleri."""
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    import girdi as _g
    yol = app_yol or os.path.join(KOK, "js", "app.js")
    try:
        s = _yorumsuz_js(io.open(yol, encoding="utf-8").read())
    except OSError as e:
        return True, ["✗  UFUK EŞİTLİĞİ ÖLÇÜLEMEDİ: app.js okunamadı (%s)" % str(e)[:60]]
    bul = {}
    for ad, rx in _UFUK_RX.items():
        m = rx.findall(s)
        if len(m) != 1:
            return True, ["✗  UFUK EŞİTLİĞİ ÖLÇÜLEMEDİ: app.js'te `var %s` literal'i %d kez "
                          "(tam 1 olmalı) — sözleşme bozuk ya da arayüz yarısı inmemiş" % (ad, len(m))]
        bul[ad] = m[0]
    app_ufuk = (bul["BASLANGIC"], bul["BITIS"])
    app_veri = tuple(bul["VERI_UFKU"])
    fark = []
    if app_ufuk != tuple(_g.UFUK):
        fark.append("UFUK app.js %s→%s ≠ girdi.py %s→%s" % (app_ufuk + tuple(_g.UFUK)))
    if app_veri != tuple(_g.VERI_UFKU):
        fark.append("VERI_UFKU app.js %s→%s ≠ girdi.py %s→%s" % (app_veri + tuple(_g.VERI_UFKU)))
    if fark:
        return True, ["✗  UFUK EŞİTLİĞİ BOZUK — motor ile arayüz FARKLI pencere çiziyor: "
                      + " · ".join(fark)]
    return False, ["✓  UFUK EŞİTLİĞİ: app.js = girdi.py (UFUK %s→%s · VERI_UFKU %s→%s)"
                   % (tuple(_g.UFUK) + tuple(_g.VERI_UFKU))]


def cizilmiyor_mu():
    """(bulgular, muaf_sayisi) — üretilen her `window.X` tüketiliyor mu?"""
    import glob as _g
    try:
        app = open(os.path.join(KOK, "js", "app.js"), encoding="utf-8").read()
        html = open(os.path.join(KOK, "index.html"), encoding="utf-8").read()
    except Exception as e:
        return None, 0
    bulgular = []
    for yol in sorted(_g.glob(os.path.join(KOK, "data", "*.js"))):
        dosya = "data/" + os.path.basename(yol)
        try:
            metin = open(yol, encoding="utf-8").read()
        except Exception:
            continue
        yukleniyor_dosya = os.path.basename(yol) in html
        for m in re.finditer(r"^window\.(\w+)\s*=", metin, re.M):
            ad = m.group(1)
            # 🔴 MUAFİYET BOŞLUK TESTİNİ YUTAMAZ.
            # Kural (koordinatör, 31 Temmuz): *index.html'in YÜKLEDİĞİ üretilmiş
            # bir dosya BOŞ OLAMAZ.* Muafiyet listesi yalnız "yüklenmez" diyenler
            # içindir. İkisi zıt yönde:
            #     petek_govde.js  index.html YÜKLEMEZ → muaf, doğru
            #     sirt.js         index.html YÜKLER    → muaf DEĞİL, boşsa İHLAL
            # Sebebi ölçüldü: COĞRAFYA'nın başarısız koşusu `data/sirt.js`'i
            # 299 bayt, `window.SIRTLAR = []` olarak yazdı. Commit edilseydi
            # "üretiliyor" görünecek, okuyan sessizce BOŞ veri alacaktı — §40.
            # COĞRAFYA kaynağı da kapattı (çıktı boşsa dosya hiç yazılmıyor);
            # bu ikinci savunma, çünkü iki savunma bir savunmadan iyi.
            # 🟢 29 AĞUSTOS 2026 — `YER_YAMA_*` AİLESİ TOPTAN MUAF, ve sebebi
            # tasarımın kendisi: bunlar VERİ DEĞİL YAMA. Var olan bir kaydı
            # `ad:` ile bulup dönemini düzeltirler; koordinatör uygular,
            # tarayıcı HİÇ görmez. `index.html`e bağlanmaları YANLIŞ olurdu.
            # ⚠️ Tek tek listelemek denendi ve yanlış olurdu: aile büyüyor
            #   (bugün 26 dosya), her yeni yama kapıyı öttürür ve muafiyet
            #   listesi bir "bakım borcu"na dönüşürdü — kapının kendisi
            #   gürültü kaynağı olurdu. Desen muafiyeti bakım istemiyor.
            # 🔴 AMA BU MUAFİYET BİR ŞEYİ ÖRTMESİN: bir yamanın UYGULANMIŞ
            #   olup olmadığını bu kapı ZATEN SORMUYOR (hiçbir denetim
            #   sormuyor). Bu gece dört yama dosyası RAPOR/NESNE biçiminde
            #   yazıldığı için sessizce uygulanamaz kaldı ve bir oturum
            #   onları kurtarmakla uğraştı. O ayrı bir nöbetçinin işi.
            # Aile üç önekte birden yaşıyor — ölçüldü, hepsi aynı cins:
            #   YER_YAMA_*   yerleşim dönemi düzeltmesi (26 dosya)
            #   YAMA_*       kronoloji-yer eşleştirme yaması
            #   YER_KRON_*   yer↔kronoloji bağı çalışma verisi
            # ve `YER_YAMA` (öneksiz, tek dosya) da bu ailenin üyesi.
            # 🔴 VE BU DESEN BİR KUSURU ÖRTMEDİ — kapı ONU DA yakaladı:
            #   `OLAYLAR_EK20` (4 madde) `index.html`de YOKTU. ARAŞTIRMA 2S
            #   yazmıştı, koordinatör "index satırını BEN eklerim" demiş ve
            #   UNUTMUŞTU. Bu gecenin BEŞİNCİ yarım-bağlama vakası.
            # ⇒ Muafiyeti aileye vermek gürültüyü kesti ve GERÇEK bulguyu
            #   görünür kıldı. Bir kapının değeri neyi ötürdüğü kadar
            #   NEYİ SUSTURDUĞUYLA da ölçülür.
            _YAMA_AILESI = ("YER_YAMA_", "YAMA_", "YER_KRON_",
                            "ETIKET_YAMA", "KADEME_YAMA", "KORIDOR_YAMA",
                            "KORIDOR_OWTRAD", "KADEME_", "DONEM_YAMA_")
            muaf = (ad in CIZILMEYEN_MUAF
                    or ad == "YER_YAMA"
                    or ad.startswith(_YAMA_AILESI))
            # (a) dolu mu — ilk 200 karaktere bak, boş dizi/nesne mi
            kuyruk = metin[m.end():m.end() + 200].strip()
            bos = kuyruk.startswith("[]") or kuyruk.startswith("{}")
            # (b) app.js okuyor mu
            # ⚠️ İLK YAZIMDA \b BACKSPACE OLDU (ham dize değildi) ve regex
            # HİÇBİR ŞEYE eşleşmedi: araç 37 bulgu verdi, PETEKLER ve DONEMLER
            # dahil - app.js onları apaçık okuyor. Sayı MAKUL GÖRÜNÜYORDU.
            # Bugünün dördüncü "yanlış ayrıştırma, makul sayı" vakası.
            # p2/H-0010 (koordinatör, 3 Ağustos) — EN SON YANLIŞ ALARM:
            # YERLESIMLER_EK2/EK3/KIRIM/SEYREK eklendiğinde araç dördünü de
            # "çizilmiyor" diye işaretledi; hepsi index.html:216-225'teki
            # concat zincirinde GERÇEKTEN tüketiliyordu, araç yalnız app.js'e
            # bakıyordu. Önceki beş parti (AFRIKA/AVRUPA/ASYA/EK/ORTAASYA2)
            # için çözüm CIZILMEYEN_MUAF'a elle satır eklemekti — ama bu HER
            # yeni parti dosyasında AYNI yanlış alarmı tekrarlıyordu (tam da
            # bu koşuda oldu). Kalıcı çözüm: index.html'in KENDİSİ de aranır
            # — merge bloğu adı ('window.YERLESIMLER_EK2 || []') OLDUĞU GİBİ
            # taşıyor, aynı kelime-sınırı testi ona da uygulanabilir.
            AD_DESENI = r"(?<![A-Za-z0-9_])" + re.escape(ad) + r"(?![A-Za-z0-9_])"
            # 🔴 YORUMLAR ELENİR — 14 Ağustos 2026, ölçülmüş bir KÖR NOKTA.
            # VAKA: `BEKLEYENLER` üretiliyor, index.html YÜKLÜYOR, ama
            # `js/app.js` onu HİÇ okumuyor — tek tüketicisi olan "Hakkında"
            # modalı p2/H-0010 ile kaldırılmıştı. Kapı yine de "üretilen her
            # window.X tüketiliyor" dedi. Sebep: `BEKLEYENLER` kelimesi
            # index.html'de İKİ YORUM SATIRINDA geçiyor —
            #     <!-- BEKLEYENLER.md'den uretilir; elle duzenlenmez. -->
            #     "Hakkında (… + BEKLEYENLER tablosu) TAMAMEN kaldırıldı"
            # ⇒ Kapı, KALDIRILDIĞINI ANLATAN CÜMLEYİ tüketim kanıtı saydı.
            #
            # 📌 Ve kusur, bir DÜZELTMENİN yan etkisi: html araması 3 Ağustos'ta
            # concat zincirini görebilmek için EKLENMİŞTİ (doğru bir genişletme),
            # ama genişleme YORUMLARI da kapsama aldı ve testi zayıflattı.
            # Bir denetimin KAPSAMINI büyütmek, DOĞRULUĞUNU düşürebilir.
            #
            # ⚠️ Bedeli ölçüldü: Emre'nin 7 açık kararı GÜNLERDİR ekranda
            # görünmüyordu ve kapı bunu hiç bildirmedi. Kullanıcı sordu:
            # "sende 7 karar diyorsun ama ben bunları kutuda göremiyorum."
            _app = _yorumsuz_js(app)
            _html = _yorumsuz_html(html)
            okunuyor = (re.search(AD_DESENI, _app) is not None
                        or re.search(AD_DESENI, _html) is not None
                        or _dinamik_topluyor(ad))
            # (c) index.html dosyayı yüklüyor mu
            yukleniyor = os.path.basename(yol) in html
            # MUAFİYET yalnız "okunmuyor/yüklenmiyor" testlerini susturur.
            # BOŞLUK testini SUSTURAMAZ — yüklenen bir dosya boş olamaz.
            if muaf:
                if bos and yukleniyor:
                    bulgular.append((ad, dosya, True, okunuyor, yukleniyor))
                continue
            if bos or not okunuyor or not yukleniyor:
                bulgular.append((ad, dosya, bos, okunuyor, yukleniyor))
    return bulgular, len(CIZILMEYEN_MUAF)



def inline_sozdizimi():
    """index.html'in inline <script> bloklarini `node --check` ile ayristir.

    🔴 6 Agustos 2026, GERCEK VAKA -- ve bu denetim onun icin dogdu:
    Koordinator `YERLESIMLER` zincirinden uc partiyi geri cekerken kalibi
    `;` ile biten satiri KACIRDI, sonra bir onceki satira `;` geri koydu:

        .concat(window.YERLESIMLER_EK20 || []);   <- ifade BITTI
        // ...yirmi satir gerekce yorumu...
        .concat(window.YERLESIMLER_EK22 || []);   <- BASIBOS IFADE

    Araya giren yorum blogu hatayi GOZDEN GIZLEDI. Sonuc: blogun TAMAMI
    ayristirilamiyor, `window.YERLESIMLER` HIC atanmiyor, yerlesim
    etiketleri ve dizin pencereleri komple dusuyor. Ve bu hal COMMIT'LENIP
    PUSH EDILDI (dbe636b) -- PETEK/NOKTA `node --check` ile yakaladi.

    📌 Kusur listesinin DOKUZUNCU hali ve ilk sekizinden farkli:
       §40 "yukleniyor ama birlestirilmiyor" diyebiliyordu;
       "birlestirme satirinin SOZDIZIMI bozuk" diyen HICBIR ALET YOKTU.
       Butun denetimler VERIYE bakiyordu, KODA bakan yoktu.
    """
    h = io.open(os.path.join(KOK, "index.html"), encoding="utf-8").read()
    # 🔴 YORUMLAR ÖNCE ELENİR — 22 Ağustos 2026, ÖLÇÜLMÜŞ YANLIŞ ALARM.
    # `index.html:563` bir HTML YORUMUNUN İÇİNDE `<script>` kelimesi taşıyor
    # ("Yeni bir devlet eklerken YALNIZ buraya bir `<script>`…"). Çıkarıcı onu
    # GERÇEK bir inline blok sandı ve `(.*?)` bir sonraki `</script>`e kadar
    # her şeyi yuttu — araya giren `<script src="…kronoloji_habsburg.js">`
    # satırları dâhil. Sonuç: `node --check` haklı olarak sözdizimi hatası
    # verdi ve kapı GÜNLERDİR "window.YERLESIMLER HİÇ atanmıyor olabilir"
    # diye ötüyordu. Gerçek blok (satır 701) TERTEMİZDİ.
    #
    # 📌 VE DERS BU DOSYADA ZATEN YAZILIYDI: `_yorumsuz_html` tam bu sebeple
    # 14 Ağustos'ta yazılmış (`BEKLEYENLER` bir yorumda geçtiği için tüketim
    # kanıtı sayılmıştı) — ama YALNIZ ad aramasına uygulanmış, blok
    # çıkarıcıya UYGULANMAMIŞ. Aynı kör nokta, aynı dosyada, iki yerde:
    # biri kapatıldı, öteki açık kaldı.
    # ⇒ Bir dersin BİR ÇAĞRI YERİNDE uygulanması, ÖĞRENİLDİĞİ anlamına
    #   gelmiyor. Çare yazıldığında "bu kusur BAŞKA NEREDE olabilir?" diye
    #   sorulmadıkça, düzeltme kendi satırında hapis kalıyor.
    # SEO-STATIK-1117 (18 Kasım 2026): `<script type="application/ld+json">` JSON-LD'dir, JS
    # değil — tarayıcı koşturmaz; `node --check` onu `"@context":` satırında haksız düşürüyordu.
    # JS olmayan `type`lı bloklar elenir (type yok / text/javascript / module = JS).
    bloklar = [g for a, g in re.findall(r"<script(?![^>]*\bsrc=)([^>]*)>(.*?)</script>",
                                        _yorumsuz_html(h), re.S)
               if not re.search(r'\btype\s*=\s*"(?!\s*(?:text/javascript|application/javascript|module)\s*")',
                                a, re.I)]
    gec = os.path.join(tempfile.gettempdir(), "_yayin_blok.js")
    bulgular = []
    for i, b in enumerate(bloklar, 1):
        io.open(gec, "w", encoding="utf-8").write(b)
        r = subprocess.run(["node", "--check", gec], capture_output=True)
        if r.returncode:
            ilk = r.stderr.decode("utf-8", "replace").strip().splitlines()
            bulgular.append((i, " ".join(ilk[:3])[:160]))
    return len(bloklar), bulgular


# id'den okunduğunda etiketi ŞART koşan özellikler (DOM sözleşmesi)
_DOM_OZELLIK_ETIKET = {
    "options": {"select"}, "selectedIndex": {"select"}, "checked": {"input"},
    "value": {"input", "select", "textarea", "option", "button", "output"},
}


def dom_sozlesmesi(rev=None):
    """js/'nin `getElementById` ile aldığı ve `.options/.value/.checked…`
    okuduğu her id, index.html'de O ÖZELLİĞİ TAŞIYAN bir etikette mi?

    🔴 30 Eylül 2026, GERÇEK VAKA — bu denetim onun için doğdu
    (ARAYUZ-MADDE-0930, UFUK-DUGME-0930 teşhisi): 2ddede3d yeni `index.html`i
    commitledi, eşi olan `js/app.js` commitlenmedi. Yeni HTML'de `#ufuk-sec`
    bir `<span>`, eski JS onu `<select>` sanıp `sec.options` okuyor →
    "Array.prototype.map called on null or undefined", `haritaHazir`dan önce
    ve `try`sız ⇒ açılış perdesi hiç kalkmadı, geri alınana kadar YAYINDA.
    📌 "index.html'in beklediği global js/'de tanımlı mı?" sorusu bunu
       YAKALAMAZDI — ölçüldü: 2ddede3d'de o soru 0 bulgu veriyor (kırılma
       JS→HTML yönünde, HTML→JS yönünde değil). Bu soru yakalıyor, İKİ YÖNDE
       sınandı (denetim/ARAYUZ-MADDE-0930-OLC-KAPI.py): kırık 2ddede3d ve
       9a956026 → 2 uyumsuz; sağlam 17cd2f98 · 7f790990 · HEAD → 0.
    🔴 `rev` verilirse dosyalar `git show <rev>:` ile okunur: yarım commit'in
       zararı ÇALIŞMA AĞACINDA görünmez (orada üçlü tutarlıdır, tarayıcıda
       sınanan odur) — yalnız YAYINLANAN ağaçta görünür.
    Döner: (js dosyası, beklenti taşıyan id, [uyumsuzluk], [okunamayan])
    """
    def oku(yol):
        if rev is None:
            try:
                return io.open(os.path.join(KOK, yol), encoding="utf-8").read()
            except (IOError, OSError):
                return None
        r = subprocess.run(["git", "show", "%s:%s" % (rev, yol)], cwd=KOK,
                           capture_output=True)
        return r.stdout.decode("utf-8", "replace") if r.returncode == 0 else None

    html = oku("index.html")
    if html is None:
        return 0, 0, [], ["index.html"]
    h = _yorumsuz_html(html)
    idler = {m.group(2): m.group(1).lower() for m in
             re.finditer(r"<([a-zA-Z0-9]+)\b[^>]*\bid=\"([^\"]+)\"", h)}
    jsler = re.findall(r'<script[^>]+src="(js/[^"?]+)', h)
    okunamayan, bek = [], {}
    for j in jsler:
        js = oku(j)
        if js is None:
            okunamayan.append(j)
            continue
        js = _yorumsuz_js(js)
        for m in re.finditer(r'([A-Za-z_$][\w$]*)\s*=\s*document\.getElementById\("([^"]+)"\)', js):
            deg, id_ = m.group(1), m.group(2)
            pencere = js[m.end(): m.end() + 1500]
            for oz in _DOM_OZELLIK_ETIKET:
                if re.search(r"\b" + re.escape(deg) + r"\." + oz + r"\b", pencere):
                    bek.setdefault(id_, set()).add(oz)
    uyumsuz = []
    for id_, ozler in sorted(bek.items()):
        et = idler.get(id_)
        if et is None:
            continue            # yok olan id: kod `if (!x) return` ile korunuyor olabilir
        for oz in sorted(ozler):
            if et not in _DOM_OZELLIK_ETIKET[oz]:
                uyumsuz.append("#%s <%s> ama js .%s okuyor" % (id_, et, oz))
    return len(jsler), len(bek), uyumsuz, okunamayan


def git_izlenen():
    """Depoda git tarafından İZLENEN dosyaların kümesi."""
    try:
        c = subprocess.run(["git", "ls-files"], cwd=KOK, capture_output=True,
                           text=True, encoding="utf-8", check=True)
    except (subprocess.CalledProcessError, FileNotFoundError) as e:
        print("UYARI: git ls-files çalıştırılamadı (%s) — yalnız disk kontrolü yapılıyor" % e)
        return None
    return {l.strip().replace("\\", "/") for l in c.stdout.splitlines() if l.strip()}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--ayrinti", action="store_true")
    ap.add_argument("--gecmis", type=int, default=30,
                    help="damga denetiminin tarayacağı commit sayısı")
    args = ap.parse_args()

    html = io.open(os.path.join(KOK, "index.html"), encoding="utf-8").read()
    izlenen = git_izlenen()

    yoklar, izlenmeyenler, tamam = [], [], []
    for ham in VARLIK.findall(html):
        if not yerel_mi(ham):
            continue
        yol = ham.split("?")[0].split("#")[0].lstrip("./")
        if not yol:
            continue
        # SEO-STATIK-1117 (18 Kasım 2026): `href="tarih/"` bir KLASÖR bağlantısıdır; sunucu
        # `tarih/index.html`i döner. Klasörün kendisi git'te "izlenen dosya" olamaz — sorulacak
        # olan index.html'in izlenip izlenmediğidir (yoksa yayında gerçekten 404).
        if yol.endswith("/"):
            yol += "index.html"
        tam = os.path.join(KOK, yol.replace("/", os.sep))
        if not os.path.exists(tam):
            yoklar.append(ham)
        elif izlenen is not None and yol not in izlenen:
            izlenmeyenler.append(ham)
        else:
            tamam.append(ham)

    print("index.html'in çektiği yerel varlık: %d" % (len(yoklar) + len(izlenmeyenler) + len(tamam)))
    print("  diskte VAR ve git'te izlenen : %d" % len(tamam))

    durum1 = "✓" if not yoklar else "✗"
    print("\n%s  diskte HİÇ YOK: %d" % (durum1, len(yoklar)))
    for y in yoklar:
        print("     %s" % y)

    durum2 = "✓" if not izlenmeyenler else "✗"
    print("%s  diskte var ama GIT'TE İZLENMİYOR: %d" % (durum2, len(izlenmeyenler)))
    for y in izlenmeyenler:
        print("     %s   ← yayında 404 verir, sayfa sessizce eksik çalışır" % y)

    # --- TERS YÖN: diskte veri var ama index.html onu istemiyor ---------------
    # Oturum 14'ün bulgusu (2026-07-30): araç yalnız "index.html'in istediği
    # dosya var mı" diye soruyordu. Tersini sormuyordu ve o yüzden
    # `data/olaylar_ek9.js` araca HİÇ GÖRÜNMEDİ: 13 madde diskte duruyor,
    # denetle.py `data/olaylar*.js` deseniyle okuduğu için onları sayıyor ve
    # TEMİZ diyor, yayın ise göstermiyor. `olaylar_ek8.js` 404'ünün AYNADAKİ hâli.
    # Yani iki araç birbirini doğrulamak yerine ikisi de yanlış cevap veriyordu.
    # ⚠️ İlk sürüm 5 YANLIŞ ALARM verdi ve sebebi öğretici: `data/` altındaki her
    # .js dosyası tarayıcı girdisi DEĞİL. İki ayrı tüketici var:
    #   MOTOR girdisi   → uret_petek.py, arac/girdi.py'nin izin listesinden okur
    #                     (yerlesimler_afrika.js böyle; tarayıcı onu hiç yüklemez,
    #                      tarayıcı ÜRETİLMİŞ donemler.js'i yükler)
    #   TARAYICI girdisi → index.html'in <script> satırları
    # Bir dosya bu ikisinden HİÇBİRİNDE değilse gerçekten yetimdir.
    istenen = {y.split("?")[0].split("#")[0].lstrip("./") for y in VARLIK.findall(html)
               if yerel_mi(y)}
    # 🔴 DÖRDÜNCÜ YOL — PAKET (29 Eylül 2026). index.html'in 279 <script src>
    # etiketi 57'ye indirildi; `data/olaylar_ek5.js` artık index.html'de ADIYLA
    # GEÇMİYOR, içeriği `data/paket_12.js`e konmuş durumda. Tarayıcı onu
    # gerçekten yüklüyor — ama bu regex'e görünmüyor.
    # Bu satır olmadan kapı 156 dosyayı "yetim" sayar ve HEPSİ YANLIŞ ALARMDIR
    # (ölçüldü: bu düzeltmeden önce yetim 1 → 156'ya çıktı). Kusur verinin
    # değil ARACIN modelinde olurdu — yukarıdaki `goller.js` vakasının aynısı,
    # üçüncü kez. ⇒ Paketin künyesi, index.html'in bir uzantısı gibi okunur.
    try:
        sys.path.insert(0, os.path.join(KOK, "arac"))
        import paketle as _pkt
        _paket_ici = set(_pkt.kaynaklar())
        istenen |= _paket_ici
        istenen |= {p["paket"] for p in (_pkt._kunye_oku() or {}).get("paketler", [])}
    except Exception:                                       # noqa: BLE001
        _paket_ici = set()   # paketleme kurulu değilse eski düzen geçerlidir
    motor_girdisi = set()
    try:
        sys.path.insert(0, os.path.join(KOK, "arac"))
        import girdi
        motor_girdisi = {"data/" + f for f in girdi.GIRDI_DOSYALARI}
        # ⚠️ ÜÇÜNCÜ YOL — girdi.py'nin İZİN LİSTESİ motorun okuduklarının
        # TAMAMI DEĞİL. `data/goller.js` bu yüzden 'yetim' raporlanıyordu:
        # uret_petek.py onu girdi.oku_goller() ile DOĞRUDAN okuyor, izin
        # listesinden değil. Yanlış alarmın sebebi verinin değil ARACIN
        # modeliydi — dosya bağlıydı, benim haritam eksikti.
        # Aynı sınıftaki her fonksiyon buraya eklenmeli; kaynak koddan
        # okunuyor ki yeni bir oku_*() eklendiğinde elle güncelleme gerekmesin.
        try:
            gk = open(os.path.join(KOK, "arac", "girdi.py"), encoding="utf-8").read()
            for m in re.finditer(r'["\'](\w+\.js)["\']', gk):
                motor_girdisi.add("data/" + m.group(1))
        except Exception:
            pass
    except Exception as e:
        print("UYARI: arac/girdi.py okunamadı (%s) — motor girdisi ayrımı yapılamıyor" % e)

    # Henüz aktif olmayan, gerekçesi belgeli partiler. Buraya bir dosya
    # eklenirken NEDEN aktif olmadığı yazılır, yoksa liste çöplüğe döner.
    # (yerlesimler_ortaasya2.js buradan ÇIKTI: İş A/27e234c ile canlıya
    #  alındı, artık girdi.py izin listesinde. Sayılar 2 Ağustos ölçümü.)
    BEKLEYEN = {
        # ══ 2 EYLÜL 2026 BAĞLAMA KUYRUĞU — SEKİZ DOSYA, TEK ÖN KOŞUL ══
        # Sekizi de `arac/_baglama_onsinav.py`den GEÇTİ (ad alanı 8/8 · ad
        # çakışması 0 · 3 km mükerrer 0 · node ayrıştırma 8/8) ve altısı
        # 10:5x'te BAĞLANDI — sonra GERİ ALINDI.
        # 🔴 Sebep: yayın kapısı "YAYIN BAYAT" dedi ve HAKLIYDI. Koşu
        #   22:51'de bu dosyalar OLMADAN başladı, 10:30'da bitti; koşudan
        #   sonra bağlamak `donemler.js`in 36 noktayı HİÇ görmemesi demek
        #   — nokta ekranda belirir, PETEĞİ OLMAZ.
        # 📌 `oturumlar/BAGLAMA-KUYRUGU.md` bunu ADIYLA yazıyordu:
        #   "DOĞRU AN: bir sonraki koşu BAŞLAMADAN HEMEN ÖNCE."
        #   Koordinatör A-sırasını "koşu biter → bağla → yayınla" diye
        #   kurdu; doğrusu "koşu biter → YAYINLA → bağla → yeni koşu".
        #   ⇒ Kural yazılıydı, sıra yanlış kuruldu, ve yakalayan İNSAN
        #     DEĞİL KAPI oldu.
        # ⚠️ İKİSİ AYRICA BİR MÜKERRER TAŞIYOR: `el-Ulâ` (ok102) ile
        #   `Ulâ (el-Ulâ)` (ok107) arasında 0,10 km = 100 METRE. Tek tek
        #   sınavda görünmüyordu (adlar farklı yazılmış, ikisi de bağlı
        #   değildi); yalnız KUYRUĞUN TAMAMI üstünde yakalandı. Sahipleri
        #   birleştirecek — o ikisi ötekilerden bir tur SONRA bağlanır.
        "data/yerlesimler_ok101.js":     "1 nokta (el-Vech) — yayın sonrası bağlanacak",
        "data/yerlesimler_ok104.js":     "6 nokta (Hasankeyf dâhil; rengi A3'te yazıldı) — yayın sonrası",
        "data/yerlesimler_ok106.js":     "11 nokta (Sloboda/Kırım hattı) — yayın sonrası",
        "data/yerlesimler_ok109.js":     "2 nokta (İmâdiye · Şırnak) — yayın sonrası",
        "data/yerlesimler_ok110.js":     "1 nokta (Darende) — yayın sonrası",
        "data/yerlesimler_p0037.js":     "15 nokta (Bolgrad · Kahul · Zamość) — yayın sonrası",
        "data/bekleyen_yerlesim_ok102.js": "3 nokta — AYRICA `el-Ulâ` mükerreri (ok107 ile 100 m), önce birleşme",
        "data/yerlesimler_ok107.js":     "14 nokta — AYRICA `Ulâ (el-Ulâ)` mükerreri (ok102 ile 100 m), önce birleşme",

        # ══ 9 ARALIK 2026 — ÜLKE KAMPANYASI KİŞİ/HÜKÜMDAR TASLAKLARI (KASA) ══
        # Kendi şartnameleri "KISILER'e EKLENMEZ / siteye bağlanmadı" der:
        # ülke kartları (kisiler_*) bağlandı, bu ek taslaklar ayrı karar
        # bekliyor (mükerrer: ör. kisi_memluk_ek 11 özneyi kisiler_memluk ile
        # paylaşır). Silmek içeriği kaybettirir, bağlamak şartnameyi çiğner.
        # Bağlama ya da birleştirme kararı verilince buradan ÇIKAR.
        "data/hukumdar_cin.js":          "Çin hükümdar taslağı (ekokuma-cin-1126) — bağlama kararı bekliyor",
        "data/hukumdar_japonya.js":      "Japonya hükümdar taslağı (ekokuma-japonya-1126) — bağlama kararı bekliyor",
        "data/hukumdar_venedik.js":      "Venedik hükümdar taslağı (venedik dalları) — bağlama kararı bekliyor",
        "data/kisi_cin.js":              "Çin kişi taslağı; şartname: KISILER'e eklenmez",
        "data/kisi_japonya.js":          "Japonya kişi taslağı; şartname: KISILER'e eklenmez",
        "data/kisi_habesistan_ek.js":    "Habeşistan E3 kişi taslağı; kisiler_habesistan ile mükerrer taraması bekliyor",
        "data/kisi_hindistan_ek.js":     "Hindistan H3/H4 kişi taslağı; bağlama kararı bekliyor",
        "data/kisi_lehistan_ek3a.js":    "Lehistan kişi taslağı; bağlama kararı bekliyor",
        "data/kisi_lehistan_ek3b.js":    "Lehistan kişi taslağı; bağlama kararı bekliyor",
        "data/kisi_memluk_ek.js":        "Memlük M3 kişi taslağı; 11 özne kisiler_memluk ile mükerrer — birleştirme bekliyor",
        "data/kisi_venedik.js":          "Venedik kişi taslağı; şartname: siteye bağlanmaz",
        "data/kisi_venedik_ek.js":       "Venedik kişi taslağı; şartname: siteye bağlanmaz",
        "data/kisi_venedik_ek18a.js":    "Venedik kişi taslağı; şartname: siteye bağlanmaz",
        "data/kisi_venedik_ek18b.js":    "Venedik kişi taslağı; şartname: siteye bağlanmaz",

        # ══ 1 EKİM 2026 — KRONOLOJİ ÖNKOŞULU BEKLİYOR ══════════════════════
        # 🔴 Bu dosya "bağlanmayı bekliyor" değil, "bağlanMAMALI"dır — ve
        #    sebebini KENDİ BAŞLIĞINDA yazmış (NOKTA-KAFKAS-0077, 27 Eylül):
        #      "bu iki noktanın 1916/1918 kırılmalarının ±30 gün içinde
        #       olaylar*.js'te madde YOK … Bağlanmadan önce o maddeler
        #       yazılmazsa Değişmez 2 açık verir."
        #    ⇒ Bağlamak Değişmez 2'yi (sessiz toprak değişimi) BOZAR, ve o
        #      ölçüt gevşetilemez (`CLAUDE.md §3`). Önce kronoloji maddeleri
        #      (Rize 1916-03-08 · Bayburt/Gümüşhane 1916-07-16/19 · geri alış
        #      1918-02/03 — liste `denetim/NOKTA-KAFKAS-0077.md §5`), SONRA bağlama.
        # 📌 Kapı ayrıca bu dosya için AD UYARISI veriyor ve o da haklı:
        #    `yerlesimler*` adı "motorun okuduğu girdi" demektir, bu dosya ise
        #    henüz girdi DEĞİL. İki çareden biri gerekir — ya kronoloji yazılıp
        #    bağlanır, ya adı `yer_yama_`ya döner. İkisi de SAHİBİNİN işi;
        #    burada BEYAN ediliyor ki yayın tek bir bilinen kalem için durmasın.
        "data/yerlesimler_p77_kafkas.js": "2 nokta (Çayeli · Gümüşhane) — ÖNKOŞUL: 1916/1918 kronoloji maddeleri yazılmadan bağlanırsa Değişmez 2 açık verir (dosyanın kendi başlığı söylüyor)",

        # ══ 2 EYLÜL GECESİ DOĞAN ÇALIŞMA DOSYALARI ══
        # Üçü de bu gece açılan kolların ÜRÜNÜ ve hiçbiri tarayıcıya
        # gitmez: ikisi bir ARACIN girdisi, biri henüz yarım.
        # 🔴 28 Eylül 2026 — KODLAMAYA GEÇTİ, YAYINA GİTMİYOR (Emre kararı).
        # Koşu 17b'de yürüyüş ilk kez açılınca 85,3 → 169,1 MB oldu ve
        # GitHub'ın 100 MB/dosya SERT sınırını geçti. Depoya artık kodlanmış
        # iki dosya giriyor (`data/devlet_parcalar.js` + `devlet_harita_ust.js`,
        # delta+varint+base64, 34,98 MB) ve `index.html` ONLARI yüklüyor.
        # ⚠️ Bu dosya SİLİNMEDİ ve kaybolmadı: `.gitignore`da, YERELDE duruyor
        #   ve tek komutla BİREBİR geri üretiliyor —
        #       py arac/kodla.py coz-c data data/devletler_harita.js
        #   `denetle.py` · `uret_devirler.py` · `motor_esitlik.py` ·
        #   `renk_cikti.py` ve `olc_enklav/` altındaki 5 alet onu okumaya
        #   devam ediyor (17 alet, en az BEŞ ayrı ayrıştırıcı).
        # ⇒ Yani "yetim" değil, YAYINA GİTMEYEN ARAÇ GİRDİSİ. Doğruluğu
        #   ayrı bir kapı sınıyor: `kodla.kapi()` iki dosyadan özgün metni
        #   kurar ve `__DP_SHA` damgasıyla kıyaslar; tutmazsa yayın DURUR.
        "data/devletler_harita.js":      "kodlandı — yayına devlet_parcalar.js + devlet_harita_ust.js gidiyor; bu dosya ARAÇ girdisi, yerelde `kodla.py coz-c` ile üretilir",
        "data/donemler.js":              "kodlandı (29 Eyl 2026) — yayına donem_parcalar.js + donemler_ust.js gidiyor (54,79 → 10,94 MB, ×5,03, gidiş-dönüş BİREBİR); bu dosya ARAÇ girdisi, yerelde `py arac/kodla.py coz-c data data/donemler.js donem` ile üretilir",
        "data/petek_govde.js":           "kodlandı (29 Eyl 2026) — yayına petek_govde_parca.js + petek_govde_ust.js gidiyor (11,06 → 2,12 MB, ×5,2, gidiş-dönüş BİREBİR); açılışta değil, antlaşma farkı kutusu açılınca yükleniyor; `uret_devirler.py` girdisi, yerelde `py arac/kodla.py coz-c data data/petek_govde.js govde` ile üretilir",
        "data/ad_esanlam.js":            "eşanlamlı ad sözlüğü — ARAÇ girdisi (Budin↔Buda, Üsküp↔Skopje); tarayıcıya gitmez",
        "data/ekokuma_kart_1216_2a.js":  "EMRELIC 16 Ara 2026: ek okuma kartları (ikinci kaynak turu); siteye BAĞLI DEĞİL — js/app.js _EKOKUMA_DOSYA_ADLARI'na eklemek Mac işi (kart görünürlüğü yayin_adayi işaretlerine bağlı)",
        "data/ekokuma_kart_1216_2b.js":  "EMRELIC 16 Ara 2026: ek okuma kartları (yeni önem-5); siteye BAĞLI DEĞİL — js/app.js _EKOKUMA_DOSYA_ADLARI'na eklemek Mac işi (yayin_adayi işaretleri önce gözden geçirilecek)",
        "data/ekokuma_tartisma_1216m1.js": "UMIT 16 Ara 2026: Hollanda/Danimarka tartışma kartları (hepsi yayin_adayi:false); siteye bağlama sonraki parti",
        "data/ekokuma_tartisma_1216m2.js": "UMIT 16 Ara 2026: Hollanda/Danimarka tartışma kartları (hepsi yayin_adayi:false); siteye bağlama sonraki parti",
        "data/ekokuma_tartisma_1216k.js": "UMIT 16 Ara 2026: 7 kapalı tartışma kartı (yayin_adayi:false); siteye bağlama sonraki parti",
        "data/ekokuma_tartisma_1216u1.js": "UMIT 16 Ara 2026: U1 tartışma kartları (yayin_adayi:false); siteye bağlama sonraki parti",
        "data/ekokuma_tartisma_1216u2.js": "UMIT 16 Ara 2026: U2 tartışma kartları (yayin_adayi:false); siteye bağlama sonraki parti",
        "data/ekokuma_tartisma_1216u3.js": "UMIT 16 Ara 2026: U3 tartışma kartları (yayin_adayi:false); siteye bağlama sonraki parti",
        "data/ekokuma_tartisma_1216u4.js": "UMIT 16 Ara 2026: U4 tartışma kartları (yayin_adayi:false); siteye bağlama sonraki parti",
        "data/ekokuma_tartisma_1216u5.js": "UMIT 16 Ara 2026: U5 tartışma kartları (yayin_adayi:false); siteye bağlama sonraki parti",
        "data/ekokuma_tartisma_1216u6.js": "UMIT 16 Ara 2026: U6 tartışma kartları (yayin_adayi:false); siteye bağlama sonraki parti",
        "data/ekokuma_tartisma_1216u7.js": "UMIT 16 Ara 2026: U7 tartışma kartları (yayin_adayi:false); siteye bağlama sonraki parti",
        "data/ekokuma_tartisma_1216u8.js": "UMIT 16 Ara 2026: U8 tartışma kartları (yayin_adayi:false); siteye bağlama sonraki parti",
        "data/ekokuma_tartisma_1216u9.js": "UMIT 16 Ara 2026: U9 tartışma kartları (yayin_adayi:false); siteye bağlama sonraki parti",
        "data/ekokuma_tartisma_1216u10.js": "UMIT 16 Ara 2026: U10 tartışma kartları (yayin_adayi:false); siteye bağlama sonraki parti",
        "data/devletler_bk_ok106.js":    "`bk:` zamanlı başkent yaması — koordinatör işler, tarayıcıya gitmez",
        "data/gecitler.js":              "geçit verisi — motor/araç girdisi, tarayıcıya gitmez",

        # ══ YAMA DOSYALARI — TASARIM GEREĞİ YETİM ══
        # Bunlar bir UYGULAYICI BETİĞİN girdisi; `yerlesimler*.js`e ya da
        # `olaylar*.js`e işlenirler ve tarayıcıya HİÇ gitmezler. Adları
        # zaten `yama`/`kron` taşıyor — `§7`nin "adı yanıltan dosya"
        # dalının tam tersi: ad DOĞRU söylüyor.
        "data/olay_yama_ok104.js":       "YAMA — olaylar*.js'e işlenir, tarayıcıya gitmez",
        "data/yama_kronoloji_eslesme.js": "YAMA — kronoloji eşleme, uygulayıcı girdisi",
        "data/yama_p0037_bekleyen.js":   "YAMA — p0037'nin bekleyen kalemleri, uygulayıcı girdisi",
        "data/yer_kron_anadolu.js":      "YAMA — yerleşim×kronoloji eşleme, uygulayıcı girdisi",
        "data/yer_kron_dogu.js":         "YAMA — yerleşim×kronoloji eşleme, uygulayıcı girdisi",
        "data/etiket_yama.js":           "YAMA — etiket düzeltmeleri, uygulayıcı girdisi",
        "data/etiket_sozluk.js":         "etiket sözlüğü — ARAÇ girdisi, tarayıcıya gitmez",
        "data/ekokuma_sh104.js":         "ek okuma partisi — ARAYÜZ kuyruğunda (11 türün 7'si tanımsız, Emre 2 Eylül'de tanımlanmasına karar verdi)",
        "data/merak_sh104.js":           "merak/ek okuma partisi — ARAYÜZ kuyruğunda, ekokuma_sh104 ile aynı kol",
        "data/yerlesimler_avrupa.js":    "237 nokta, 15 kimlik renkler.py'de tanımsız",
        "data/yerlesimler_asya.js":      "344 nokta, 135 kimlik tanımsız + harita penceresi 62°D'de bitiyor",
        # PETEK/NOKTA parti 12, 3 Agustos 2026. Gyula (Gole) -- CLAUDE.md
        # 3.5.1 onu ACIKCA sayiyordu ama dort nokta eklenirken ATLANMISTI;
        # MOTOR 3 bugun okudu, TDV timisvar maddesi dogruladi. Kosu 15:00'da
        # girdinin anlik goruntusunu aldiktan SONRA yazildi; simdi baglamak
        # YAYIN BAYAT verir.
        "data/yerlesimler_ek5.js":       "1 nokta (Gyula), yayin sonrasi baglanacak",
        # PETEK/NOKTA parti 19, kosu 9 (4 Agustos 2026). Uc dosya da BAGLANMADI
        # ve sebebi TEK: renkleri yok. Baglanirlarsa haritada renksiz kalir ve
        # motor "bilinmeyen devlet kimligi" uyarisi basar.
        # 🔴 BUNLAR GERCEK BEKLEYEN, emekli DEGIL: onkosul acik ve adi belli --
        # RENK oturumu acilip uc kimlik yazilacak, sonra ucu de baglanacak.
        # PETEK/NOKTA odunc renk VERMEDI ve gerekcesi olculmustu: estonya'yi
        # 1923'e kadar Rus boyamak, harita 1919'da Letonya ve Finlandiya'yi
        # bagimsiz gosterirken aradaki Estonya'yi Rus gosterirdi.
        # ⇒ Oduncun olcusu SURE degil, komsusuyla CELISIP CELISMEDIGI.
        # ── r772 KOSUSU SIRASINDA DOGDULAR — 6 Agustos 2026 ─────────────
        # Ucu de PETEK/NOKTA'nin partisi ve UCU DE HAZIR: renk yok, kunye yok,
        # denetim temiz. Baglanmama sebepleri TEK: girdi anlik goruntusu
        # 05:20:03'te alindi, bu dosyalar SONRA yazildi.
        # 🔴 Simdi baglamak `URETIM_IZI`i bozar ve YAYIN BAYAT verir --
        #   uretilen harita 23 dosyalik girdiden, girdi.py 26 derdi.
        # ⇒ Anlik goruntu "YAZABILIRSIN" der, "BAGLAYABILIRSIN" demez.
        #   r772 yayinlandiktan HEMEN SONRA uculu birden baglanacak.
        # ── HALKA 2 KORIDORU — 16 Agustos 2026, NOKTA MENZIL yazdi ────────
        # Yukaridakilerden FARKLI bir onkosul: renk de beklemiyor, anlik
        # goruntu de beklemiyor. Bekledigi sey ARAYUZ isi -- `index.html`e
        # <script> satiri ve `js/app.js`e cizim kodu. Ikisi de Oturum 1'in
        # dosyalari; koordinator oraya YAZMAZ (`CLAUDE.md §7`).
        # 🔴 Ve bu dosya cizilmeden de is goruyor, o yuzden "yetim" degil:
        # maliyet-mesafe motorunun DOGRULAMA kumesi. Deger ekranda degil
        # olcumde -- ayni gerekce KORIDOR_DUGUM/KENAR icin de yazilmisti.
        "data/koridor_halka2.js":        "11 dugum + 10 kenar (Belgrad→Viyana); "
                                         "onkosul ARAYUZ (index.html satiri + "
                                         "app.js cizimi), renk/anlik goruntu DEGIL",
        # ── 14 EKIM 2026 — SEHIR TARIHCESI (Emre karari, 13 Ekim) ─────────────
        # KASITLI OLARAK yuklenmez: 1900 kat 1-3 sehirlerin ilk anilisi + sahiplik
        # zinciri + kronolojisi ARASTIRMA BIRIKIMIDIR. MO tarih motorda henuz
        # yazilamiyor (C4) ve yeni nokta zincirsiz eklenemiyor (Degismez 1);
        # aktarim (yerlesimler s:/d:/kur:/bit: + olaylar) ayri istir.
        # Sema VERI-YAPISI.md son bolum · denetci arac/sehir_tarihce.py.
        # ── 21 EKIM 2026 — KURULUS-GERI: k<=3 sehirlerin 1281 oncesi tarihcesi (sehir_tarihce_osm.js ile AYNI statu) ──
        "data/sehir_tarihce_k3_g1.js": "k<=3 sehir tarihcesi grup 1 (KURULUS-GERI, 21 Ekim 2026); "
                                         "kasitli YUKLENMEZ: sehir_tarihce semasi, motor/site okumaz; onkosul AKTARIM (s:/olaylar) + Emre",
        "data/sehir_tarihce_k3.js": "k=3 sehir tarihcesi birlesik dosya (KURULUS-GERI, 23 Ekim 2026; dalga dalga yeniden uretilir); "
                                         "kasitli YUKLENMEZ: sehir_tarihce semasi, motor/site okumaz; onkosul AKTARIM (s:/olaylar) + Emre",
        "data/sehir_tarihce_k12.js": "k1-2 sehir tarihcesi birlesik dosya (KURULUS-GERI, 21 Ekim 2026; dalga dalga yeniden uretilir); "
                                         "kasitli YUKLENMEZ: sehir_tarihce semasi, motor/site okumaz; onkosul AKTARIM (s:/olaylar) + Emre",
        "data/sehir_tarihce_k3_g2.js": "k<=3 sehir tarihcesi grup 2 (KURULUS-GERI, 21 Ekim 2026); "
                                         "kasitli YUKLENMEZ: sehir_tarihce semasi, motor/site okumaz; onkosul AKTARIM (s:/olaylar) + Emre",
        # ── 20 EKIM 2026 — ARKEOLOJI KATMANI (MO) yerlesim birikimi: sehir_tarihce_osm.js ile AYNI statu ──
        "data/sehir_tarihce_arkeoloji.js": "MO arkeoloji katmani yerlesim birikimi (VERI-MO-ARKEO, 20 Ekim 2026); "
                                         "kasitli YUKLENMEZ: sehir_tarihce semasi, motor/site okumaz; onkosul AKTARIM (MO-MOTOR) + Emre", 
        "data/sehir_tarihce_arkeoloji_afrika-iran.js": "MO arkeoloji katmani yerlesim birikimi (VERI-MO-ARKEO, 20 Ekim 2026); "
                                         "kasitli YUKLENMEZ: sehir_tarihce semasi, motor/site okumaz; onkosul AKTARIM (MO-MOTOR) + Emre", 
        "data/sehir_tarihce_arkeoloji_amerika.js": "MO arkeoloji katmani yerlesim birikimi (VERI-MO-ARKEO, 20 Ekim 2026); "
                                         "kasitli YUKLENMEZ: sehir_tarihce semasi, motor/site okumaz; onkosul AKTARIM (MO-MOTOR) + Emre", 
        "data/sehir_tarihce_arkeoloji_avrupa.js": "MO arkeoloji katmani yerlesim birikimi (VERI-MO-ARKEO, 20 Ekim 2026); "
                                         "kasitli YUKLENMEZ: sehir_tarihce semasi, motor/site okumaz; onkosul AKTARIM (MO-MOTOR) + Emre", 
        "data/sehir_tarihce_arkeoloji_cin.js": "MO arkeoloji katmani yerlesim birikimi (VERI-MO-ARKEO, 20 Ekim 2026); "
                                         "kasitli YUKLENMEZ: sehir_tarihce semasi, motor/site okumaz; onkosul AKTARIM (MO-MOTOR) + Emre", 
        "data/sehir_tarihce_arkeoloji_hint.js": "MO arkeoloji katmani yerlesim birikimi (VERI-MO-ARKEO, 20 Ekim 2026); "
                                         "kasitli YUKLENMEZ: sehir_tarihce semasi, motor/site okumaz; onkosul AKTARIM (MO-MOTOR) + Emre", 
        "data/sehir_tarihce_arkeoloji_levant-anadolu.js": "MO arkeoloji katmani yerlesim birikimi (VERI-MO-ARKEO, 20 Ekim 2026); "
                                         "kasitli YUKLENMEZ: sehir_tarihce semasi, motor/site okumaz; onkosul AKTARIM (MO-MOTOR) + Emre", 
        "data/sehir_tarihce_arkeoloji_mezopotamya.js": "MO arkeoloji katmani yerlesim birikimi (VERI-MO-ARKEO, 20 Ekim 2026); "
                                         "kasitli YUKLENMEZ: sehir_tarihce semasi, motor/site okumaz; onkosul AKTARIM (MO-MOTOR) + Emre", 
        "data/sehir_tarihce_arkeoloji_misir-nil-sahra.js": "MO arkeoloji katmani yerlesim birikimi (VERI-MO-ARKEO, 20 Ekim 2026); "
                                         "kasitli YUKLENMEZ: sehir_tarihce semasi, motor/site okumaz; onkosul AKTARIM (MO-MOTOR) + Emre", 
        # ── 20 EKIM 2026 — ARKEOLOJI KATMANI (MO) yerlesim birikimi: sehir_tarihce_osm.js ile AYNI statu ──
        "data/sehir_tarihce_arkeoloji_d2-afrika-amerika.js": "MO arkeoloji katmani yerlesim birikimi (VERI-MO-ARKEO, 20 Ekim 2026); "
                                         "kasitli YUKLENMEZ: sehir_tarihce semasi, motor/site okumaz; onkosul AKTARIM (MO-MOTOR) + Emre", 
        "data/sehir_tarihce_arkeoloji_d2-anadolu-ege.js": "MO arkeoloji katmani yerlesim birikimi (VERI-MO-ARKEO, 20 Ekim 2026); "
                                         "kasitli YUKLENMEZ: sehir_tarihce semasi, motor/site okumaz; onkosul AKTARIM (MO-MOTOR) + Emre", 
        "data/sehir_tarihce_arkeoloji_d2-cin-dogu-asya.js": "MO arkeoloji katmani yerlesim birikimi (VERI-MO-ARKEO, 20 Ekim 2026); "
                                         "kasitli YUKLENMEZ: sehir_tarihce semasi, motor/site okumaz; onkosul AKTARIM (MO-MOTOR) + Emre", 
        "data/sehir_tarihce_arkeoloji_d2-hint-guneydogu.js": "MO arkeoloji katmani yerlesim birikimi (VERI-MO-ARKEO, 20 Ekim 2026); "
                                         "kasitli YUKLENMEZ: sehir_tarihce semasi, motor/site okumaz; onkosul AKTARIM (MO-MOTOR) + Emre", 
        "data/sehir_tarihce_arkeoloji_d2-italya-avrupa.js": "MO arkeoloji katmani yerlesim birikimi (VERI-MO-ARKEO, 20 Ekim 2026); "
                                         "kasitli YUKLENMEZ: sehir_tarihce semasi, motor/site okumaz; onkosul AKTARIM (MO-MOTOR) + Emre", 
        # ── 20 EKIM 2026 — ARKEOLOJI KATMANI (MO) yerlesim birikimi: sehir_tarihce_osm.js ile AYNI statu ──
        "data/sehir_tarihce_arkeoloji_d2-iran-orta-asya.js": "MO arkeoloji katmani yerlesim birikimi (VERI-MO-ARKEO, 20 Ekim 2026); "
                                         "kasitli YUKLENMEZ: sehir_tarihce semasi, motor/site okumaz; onkosul AKTARIM (MO-MOTOR) + Emre", 
        # ── 20 EKIM 2026 — ARKEOLOJI KATMANI (MO) yerlesim birikimi: sehir_tarihce_osm.js ile AYNI statu ──
        "data/sehir_tarihce_arkeoloji_d3-amerika-pasifik.js": "MO arkeoloji katmani yerlesim birikimi (VERI-MO-ARKEO, 20 Ekim 2026); "
                                         "kasitli YUKLENMEZ: sehir_tarihce semasi, motor/site okumaz; onkosul AKTARIM (MO-MOTOR) + Emre", 
        "data/sehir_tarihce_arkeoloji_d3-anadolu-ege.js": "MO arkeoloji katmani yerlesim birikimi (VERI-MO-ARKEO, 20 Ekim 2026); "
                                         "kasitli YUKLENMEZ: sehir_tarihce semasi, motor/site okumaz; onkosul AKTARIM (MO-MOTOR) + Emre", 
        "data/sehir_tarihce_arkeoloji_d3-hint-cin.js": "MO arkeoloji katmani yerlesim birikimi (VERI-MO-ARKEO, 20 Ekim 2026); "
                                         "kasitli YUKLENMEZ: sehir_tarihce semasi, motor/site okumaz; onkosul AKTARIM (MO-MOTOR) + Emre", 
        "data/sehir_tarihce_arkeoloji_d3-italya-avrupa.js": "MO arkeoloji katmani yerlesim birikimi (VERI-MO-ARKEO, 20 Ekim 2026); "
                                         "kasitli YUKLENMEZ: sehir_tarihce semasi, motor/site okumaz; onkosul AKTARIM (MO-MOTOR) + Emre", 
        "data/sehir_tarihce_arkeoloji_d3-misir-afrika.js": "MO arkeoloji katmani yerlesim birikimi (VERI-MO-ARKEO, 20 Ekim 2026); "
                                         "kasitli YUKLENMEZ: sehir_tarihce semasi, motor/site okumaz; onkosul AKTARIM (MO-MOTOR) + Emre", 
        "data/sehir_tarihce_osm.js":     "241 sehir arastirma birikimi (OSM bolgesi); "
                                         "onkosul AKTARIM (MO motor destegi C4 + "
                                         "Emre kararlari, denetim/SEHIR-TARIHCE-OSM-1014)",
        # ── 14 EKIM 2026 — YERLESIM KADEMESI (Emre karari) ─────────────────────
        # KASITLI OLARAK yuklenmez: kat 1-4 tanik birikimi (silsile halka 4).
        # Sema VERI-YAPISI.md 'yer_kat.js' · ilk doldurma denetim/YER-KAT-1014.
        "data/yer_kat.js":               "kademe tanik birikimi (silsile halka 4); "
                                         "onkosul OLCUM (silsile_olc.py) + arayuz karari",
        # ── 16 AGUSTOS GECE PARTISI — SEKIZ DOSYA, HEPSI AYNI ONKOSULDA ──
        # Sekiz oturum es zamanli calisti ve her biri KENDI dosyasina yazdi
        # (adlandirma: scratchpad UUID'inin ilk 6 hanesi — cakisma YAPISAL
        # OLARAK imkansiz). Hicbiri girdi.py'ye BAGLI DEGIL ve bu KASITLI.
        #
        # 🔴 SIRA KISITI — bagli olmamalari bir eksiklik degil, bir KAPI:
        #     nokta  →  kunye  →  renk  →  BAGLAMA
        # Bagli olmayan dosya haritaya HIC girmez ⇒ eksik kunye/renk zarar
        # veremez. Delik ancak BAGLAMA aninda dogar, ve bagi koordinator
        # atar — ucunu de olcerek.
        # 📌 `kuba` dersi bunu destekliyor: noktasi olmayan kimlik
        # `renk_olc`ta engel bile kuramiyordu. Renk ve kunye, nokta
        # INDIKTEN SONRA daha dogru seciliyor. Beklemek gecikme degil kazanc.
        "data/yerlesimler_ek30.js":      "Okyanusya-Avustralya-YZ; onkosul: kunye "
                                         "(tui-tonga) + renk, sonra BAGLAMA",
        "data/yerlesimler_ek31.js":      "Ural-B.Sibirya-Irkutsk; onkosul BAGLAMA",
        "data/yerlesimler_8beb2b.js":    "Yakutistan-Kamcatka-Cukotka; onkosul BAGLAMA",
        "data/yerlesimler_e9353f.js":    "Bati-Orta-Guney Afrika ici; onkosul: 10 "
                                         "renksiz kimlik (mali·songhay·oyo…), sonra BAGLAMA",
        "data/kademe_4ff22b.js":         "YAMA dosyasi (Arap-Iran kademe/kd:) — "
                                         "mevcut yerlesimler*.js'e KOORDINATOR isler, "
                                         "tarayiciya HIC gitmez",
        "data/kademe_8beb2b.js":         "YAMA dosyasi (Anadolu-Rumeli kademe/kd:), ayni",
        "data/koridor_f5c9a5.js":        "4 kol · 37 dugum · 33 kenar; onkosul ARAYUZ "
                                         "(index.html satiri + app.js cizimi)",
        "data/olaylar_7a4170.js":        "4 kirilmaya kronoloji maddesi; onkosul "
                                         "index.html satiri — YAYINA GIRECEK",
        # ── DORDUNCU KOSU SONRASI · 16 Agustos 2026, 21:00 ──────────────
        # Uc ayri onkosul, uc ayri kova. Karistirilmamalari SART: birincisi
        # HIC baglanmayacak, ikincisi ARAYUZ bekliyor, ucuncusu BIR SONRAKI
        # KOSUYU bekliyor. "Yetim" tek kelime, sebepleri UC AYRI SEY.
        #
        # ① YAMA DOSYALARI — tarayiciya HIC gitmez, gitmemeli
        # Uygulandilar (245 k: + 187 kd: + 32 kunye) ve KAPALILAR. Tarayici
        # yuklerse ayni bilgi IKI KEZ girer ve hangisinin canli oldugu
        # sorulamaz hale gelir.
        "data/kademe_d48240.js":         "YAMA (Dunya kademe) — UYGULANDI, kapali",
        "data/kademe_e9353f.js":         "YAMA (Afrika ici kademe) — UYGULANDI, kapali",
        "data/kademe_f5c9a5.js":         "YAMA (Asya kademe) — UYGULANDI, kapali",
        "data/kunye_9d907c.js":          "YAMA (32 Amerika kunyesi) — devletler.js'e "
                                         "islendi (392→424), kapali",
        "data/kunye_9d907c_2.js":        "YAMA (tui-tonga kunyesi) — islendi, kapali",
        #
        # ② ARAYUZ BEKLIYOR — app.js suzgeci HAZIR, index.html satiri yok
        # `js/app.js` KORIDOR_YAMA_<6hane> sekline gore genisletildi ve
        # olculdu (cizilen parca 17 → 4). Kalan tek sey <script> satiri, ve
        # o Oturum 1'in dosyasi — koordinator oraya YAZMAZ (§7).
        "data/koridor_yama_e9353f.js":   "Bogaz kenari (istanbul↔uskudar); onkosul "
                                         "index.html <script> satiri — ARAYUZ'de",
        "data/koridor_yama_f5c9a5.js":   "23 dugum koordinati (parca 17→5); onkosul "
                                         "index.html <script> satiri — ARAYUZ'de",
        #
        # ③ BIR SONRAKI KOSUYU BEKLIYOR — bagliysa harita YALAN soyler
        # Ikisi de dorduncu kosu BASLADIKTAN SONRA yazildi. Simdi index.html'e
        # baglanirlarsa yerlesim katmaninda NOKTA gorunur ama o noktanin
        # PETEGI olmaz — kullanici sahipsiz bir isaret gorur.
        # 🔴 Anlik goruntu "YAZABILIRSIN" der, "BAGLAYABILIRSIN" demez.
        # 🔴 VAAT BAYATLADI VE BUNU KAYDEDIYORUM — 17 Agustos 2026.
        # Asagidaki iki satir "5. kosuda baglanacak" diyordu. BESINCI KOSU
        # 17 Agu 11:05'te BITTI ve ikisi de BAGLANMADI: girdi.py olculdu,
        # ucu de (amerika2 · hindistan · 4ff22b) GIRDI_DOSYALARI'nda YOK.
        # ⇒ Kosu onlarsiz uretildi. Simdi baglamak yayini BAYAT yapar
        #   (cikti 48 dosyalik girdiden, girdi.py 51 derdi).
        # 📌 Ve ders: bir BEKLEYEN kaydi "hangi kosuda" diye SIRA yazarsa,
        #   o sira gelip gectiginde kayit kendi kendini yalanlar. Vaadi
        #   yazan, vaadin BAYATLADIGINI da yazmali — yoksa bir sonraki
        #   okuyan onu hala gecerli bir plan saniyor.
        "data/yerlesimler_amerika2.js":  "And + K.Amerika ici; 5. kosuda "
                                         "BAGLANAMADI (girdi.py'ye hic girmedi) "
                                         "⇒ 6. kosunun ILK isi",
        "data/yerlesimler_hindistan.js": "Hindistan ici; ayni — 5. kosuda "
                                         "BAGLANAMADI ⇒ 6. kosunun ILK isi",
        "data/yerlesimler_4ff22b.js":    "Arap-Iran nokta partisi; girdi.py'ye "
                                         "hic baglanmadi ⇒ 6. kosunun ILK isi",
        # 15 Aralık 2026 (KASA 1215i): harita-geri kesit hatları (d_sinirlar_1890…1990, 16 dosya)
        # koşu öncesi index.html'e BAĞLANDI; buradaki bekleme kayıtları kaldırıldı.
    }
    # 17 KASIM 2026 (KASA 16 KASIM, DUNYA SEHIR KRONOLOJISI): data/sehir_tarihce_*.js
    # TOPLU muafiyet. Her dosya 'sehir_tarihce semasi' arastirma birikimidir: motor,
    # denetle.py ve site OKUMAZ (VERI-YAPISI.md son bolum; denetci arac/sehir_tarihce.py);
    # onkosul AKTARIM + Emre. 5 makinede dalga dalga yeni dosya geliyor (11 dosya tek
    # birlesimde) — her biri icin satir yazmak yerine kural: bu desende olan HER dosya
    # kasitli yuklenmez. Zaten yazilmis satirlar (k3, k12, arkeoloji...) kendi metinlerini korur.
    for _f in sorted(os.listdir(os.path.join(KOK, "data"))):
        if _f.startswith("sehir_tarihce_") and _f.endswith(".js"):
            BEKLEYEN.setdefault("data/" + _f,
                "sehir tarihcesi (DUNYA SEHIR KRONOLOJISI, 17 Kasim 2026); kasitli YUKLENMEZ: "
                "sehir_tarihce semasi, motor/site okumaz; onkosul AKTARIM + Emre")

    # 🔴 EMEKLİ ≠ BEKLEYEN. Bekleyen "önkoşul kapanınca BAĞLANACAK" vaadi
    # taşır; emekli "HİÇ bağlanmayacak" hükmü. kimlikler.js bir dönem
    # BEKLEYEN'de "arayüz henüz kullanmıyor" diye duruyordu — "henüz" yanlış
    # umut veriyordu: VERİ KİMLİK 2 dosyayı EMEKLİ etti (0408bca), 4 harita:
    # değeri devletler.js'e taşındı, tek otorite artık devletler.js
    # (okuyucusu: girdi.oku_devletler). Satır buraya gerekçesiyle taşındı;
    # gerekçesiz satır bir sonraki oturuma "bu neden burada" diye sorar.
    EMEKLI = {
        "data/kimlikler.js": "EMEKLİ (0408bca) — harita: değerleri "
                             "devletler.js'e taşındı, tek otorite o; "
                             "arayüz HİÇ kullanmayacak",
    }

    # ARA ÇIKTI — yetim DEĞİL: tarayıcı yüklemez, girdi.py okumaz ama bir
    # ÜRETİM aracı tüketir. petek_govde.js 3 Ağustos yayın eşiğinde yetim
    # sanılıyordu; ölçüm: uret_devirler.py:294-296 onu okuyor (işgal örtüsü
    # gövdeleri oradan kurulur) ve kendi başlığı "index.html BU DOSYAYI
    # YÜKLEMEZ, yalnız üretim betikleri okur" diye zaten söylüyor.
    ARA_CIKTI = {
        # TEMBEL YUKLEME — <script> etiketi YOK ve olmamali. index.html:125
        # kendisi yaziyor: "data/ekokuma.js + data/merak.js ana yuke
        # KATILMAZ, ilk gerektiginde yuklenir." ARAYUZ 2 canli dogruladi:
        # ekOkumaMerakYukle() dosyayi kod DOKUNULMADAN yakaladi, 8 kart
        # yuklendi ve gercek bir olaya baglandi. ⇒ Yetim DEGIL, TEMBEL.
        "data/merak.js": "index.html:125 — tembel yukleme, ekOkumaMerakYukle() ilk gerektiginde ceker",
        "data/ekokuma.js": "index.html:125 — tembel yukleme, ayni mekanizma",
        "data/kaynakca.js": "js/kaynakca.js tembel yükler (app.js kaynakcaModulYukle, ilk tıklamada) — "
                            "üretici arac/kaynakca_uret.js; index.html'e bilerek EKLENMEZ",
        "data/petek_govde.js": "uret_devirler.py:294-296 okur — motor ara "
                               "çıktısı, tarayıcıya bilerek gitmez",
    }

    # ── ARA ÇIKTI, DESEN TABANLI ve KANITA BAĞLI ─────────────────────────
    # 🔴 29 Ağustos 2026: bu dal 45 dosyayı "yetim" sayıyordu ve KIRKI
    #   `yer_yama_*` YAMA DOSYASIYDI. Soru yanlış kurulmuştu: *"index.html
    #   ya da girdi.py okuyor mu"* diye soruyordu, oysa bir YAMA dosyasının
    #   doğru sorusu *"UYGULAYICISI var mı"*dır. Tarayıcı onu hiçbir zaman
    #   yüklemeyecek, motor hiçbir zaman okumayacak — bu tasarım.
    #
    # 🟢 AMA MUAFİYET ELLE LİSTE DEĞİL, KANITA BAĞLI: aşağıdaki uygulayıcı
    #   dosyanın VAR OLMASI ve içinde dizin taraması deseninin BULUNMASI
    #   şart. Uygulayıcı silinirse muafiyet de ölür ve dosyalar yeniden
    #   "yetim" diye öter.
    #   ⇒ `CLAUDE.md`: *"kabul edilmiş bir borç kayıtsız kalırsa yarın
    #     kusur diye yeniden bulunur"* — bunun tersi de doğru: gerekçesi
    #     ortadan kalkmış bir muafiyet, sessizce YALAN söylemeye başlar.
    #
    # ⚠️ VE YALNIZ BU AİLE MUAF. Aynı taramada tüketicisi HİÇ OLMAYAN altı
    #   dosya bulundu ve muaf EDİLMEDİ — onlar gerçek bulgudur:
    #     etiket_sozluk · etiket_yama · gecitler ·
    #     yama_kronoloji_eslesme · yer_kron_anadolu · yer_kron_dogu
    _ARA_DESENLER = []
    for _uyg, _iz, _ac in (
            ("arac/yama_uygula.js", "yer_yama", "kronoloji eşleşmesini uygular"),
            ("arac/_sahiplik_uygula.py", "yer_yama", "sahiplik yamasını uygular")):
        _y = os.path.join(KOK, _uyg)
        try:
            _m = io.open(_y, encoding="utf-8", errors="replace").read()
        except Exception:
            continue
        if "yer_yama" in _m and "readdir" in _m.replace("listdir", "readdir"):
            _ARA_DESENLER.append((re.compile(r"^data/yer_yama.*\.js$"),
                                  "%s tarar — %s" % (_uyg, _ac)))
            break      # bir kanıt yeter; ikisi de aynı aileyi tarıyor

    # 🟢 13 EYLÜL 2026 — DİNAMİK YÜKLENEN EK OKUMA DOSYALARI (KANITA BAĞLI)
    #   `js/app.js` ek okuma dosyalarını <script> ile değil, çalışma anında
    #   `_EKOKUMA_DOSYA_ADLARI` dizisinden yükler: "data/" + ad + ".js".
    #   Bu dosyalar index.html'de YOK ama kullanıcı onları GÖRÜR.
    #   ⚠️ DESEN DEĞİL, DOSYA DOSYA KANIT: muafiyet yalnız (a) dizi app.js'te
    #     okunabiliyor, (b) yol kurucusu `"data/" + ad + ".js"` app.js'te
    #     geçiyor, (c) dosyanın adı dizide TIRNAK İÇİNDE geçiyorsa verilir.
    #     Dizi silinirse ya da ad çıkarılırsa dosya yeniden YETİM öter.
    #   ⚠️ `_dinamik_topluyor` BU İŞİ YAPMAZ — o yalnız §40 uyarısında.
    #     (13 Eylül'de koordinatör öyle sandı, KITA 20 ölçüp çürüttü.)
    _DINAMIK_ADLAR = set()
    try:
        _app = io.open(os.path.join(KOK, "js", "app.js"), encoding="utf-8",
                       errors="replace").read()
        # 🆕 13 Eylül 2026 (C-HALKA-ALTYAPI): İKİNCİ liste — kaynaklı sahiplik
        #   halkası dosyaları (`_KAYNAKLI_HALKA_DOSYA_ADLARI`). Aynı kanıt
        #   şartları; biri silinirse yalnız o listenin dosyaları yetim öter.
        if re.search(r'"data/"\s*\+\s*ad\s*\+\s*"\.js"', _app):
            for _liste in ("_EKOKUMA_DOSYA_ADLARI", "_KAYNAKLI_HALKA_DOSYA_ADLARI"):
                _dz = re.search(_liste + r"\s*=\s*\[(.*?)\];", _app, re.S)
                if not _dz:
                    continue
                _govde = re.sub(r"//[^\n]*", "", _dz.group(1))
                _DINAMIK_ADLAR |= {"data/%s.js" % a
                                   for a in re.findall(r'"([a-z0-9_]+)"', _govde)}
    except Exception:
        _DINAMIK_ADLAR = set()
    # 🆕 29 Eylül 2026 (TEMBEL YÜKLEME): ÜÇÜNCÜ yol — bir JS dosyası çalışma
    # anında <script> kurup `src`ine doğrudan bir `data/...js` yolu yazıyor.
    # `js/geo_coz.js` tam bunu yapıyor: `devlet_parcalar.js` (17,69 MB telde)
    # artık index.html'de DEĞİL, ilk boyamadan sonra arka planda iniyor.
    # Bu satır olmadan kapı onu "yetim" sayar ve YANLIŞ ALARM verir (ölçüldü:
    # yetim 1 → 2). Kusur verinin değil ARACIN modelinde olurdu — bugün üçüncü
    # kez aynı ders. ⚠️ Kanıt şartı yukarıdakiyle aynı: ad KAYNAKTA düz metin
    # olarak geçmeli; değişkenle kurulan yol SAYILMAZ, çünkü doğrulanamaz.
    try:
        import glob as _gg
        for _jy in _gg.glob(os.path.join(KOK, "js", "*.js")):
            _js = io.open(_jy, encoding="utf-8", errors="replace").read()
            # ⚠️ 29 Eylül, İKİNCİ TUR: önce yalnız `.src = "data/x.js"` kalıbını
            # arıyordum. `app.js`in petek gövde yükleyicisi iki dosyayı bir
            # DİZİDEN sırayla yüklüyor (`var kuyruk = ["data/…","data/…"]`;
            # `sc.src = kuyruk[i]`), yani ad kaynakta DURUYOR ama o kalıpta
            # değil — kapı ikisini birden yetim saydı (1 → 3).
            # ⇒ Ölçüt "şu kalıpta geçiyor mu" DEĞİL, "adı kaynakta TIRNAK
            #   İÇİNDE geçiyor mu" olmalı. Tırnak şartı korunuyor: yorumda
            #   tırnaksız geçen ad (bu paragraftaki gibi) SAYILMAZ, çünkü
            #   yorum bir referans değildir.
            _DINAMIK_ADLAR |= set(
                re.findall(r'"(data/[A-Za-z0-9_]+\.js)"', _js))
    except Exception:                                       # noqa: BLE001
        pass
    # 🆕 14 Ekim 2026 (BANT-BOLME-1014 ↔ KOŞU 24 inişi): DÖRDÜNCÜ yol — bölünmüş
    # havuzun ek dilimleri. `app.js` `ufukYukle` ana parçadan sonra
    # `"data/ufuk_bant_parcalar_" + k + ".js"` ile _2.._N'i yükler; ad kaynakta
    # TAM geçmez, yalnız ÖNEKİ geçer ⇒ yukarıdaki tırnak ölçütü onları yetim
    # sayıyordu (KOŞU 24: yetim 3/591, ikisi bu dilimler — alet boşluğu).
    # ⚠️ KANIT ÜÇ ŞARTLI, desen muafiyeti DEĞİL: `data/X_N.js` dinamik sayılır
    #   ancak ① JS kaynağında `"data/X_" +` yol kurucusu tırnak içinde geçiyor
    #   ② ana dosya `data/X.js` zaten yükleniyor (istenen ya da dinamik)
    #   ③ ana dosya `…_PARCA=M;` yazıyor ve N ≤ M. Fazla kalmış eski bir dilim
    #   (N > M) ya da PARCA satırı silinmiş bir ana dosya ⇒ dilim YETİM öter.
    try:
        _onekler = set()
        for _jy in _gg.glob(os.path.join(KOK, "js", "*.js")):
            _js = io.open(_jy, encoding="utf-8", errors="replace").read()
            _onekler |= set(re.findall(r'"(data/[A-Za-z0-9_]+_)"\s*\+', _js))
        for _on in _onekler:
            _ana = _on[:-1] + ".js"
            if _ana not in istenen and _ana not in _DINAMIK_ADLAR:
                continue
            _ay = os.path.join(KOK, _ana)
            if not os.path.isfile(_ay):
                continue
            _m = re.search(r"(?m)^window\.\w+_PARCA=(\d+);$",
                           io.open(_ay, encoding="utf-8", errors="replace").read())
            if _m:
                _DINAMIK_ADLAR |= {"%s%d.js" % (_on, k)
                                   for k in range(2, int(_m.group(1)) + 1)}
    except Exception:                                       # noqa: BLE001
        pass
    # 🆕 5 Kasım 2026 (KASA PAZAR, toplama dalı — CEVIRI-1103 ilk kez kapıdan geçiyor): ALTINCI
    #   yol — çok dillilik. `js/ceviri.js` seçili dil Türkçe değilse `data/ceviri_dizin.js`teki
    #   `CEVIRI_DIZIN.dosyalar[dil]` listesini `'<script src="data/' + liste[i][0]` ile
    #   document.write eder. Ad JS kaynağında geçmez, DİZİN dosyasında geçer ⇒ tırnak ölçütü
    #   49 çeviri dosyasını yetim sayıyordu (alet boşluğu, veri değil).
    #   ⚠️ KANIT ÜÇ ŞARTLI, desen muafiyeti DEĞİL: ① `data/ceviri_dizin.js` index.html'de
    #   yükleniyor ② `js/ceviri.js` hem `CEVIRI_DIZIN`i okuyor hem `'<script src="data/' +`
    #   yol kurucusunu taşıyor ③ dosyanın adı dizinin "dosyalar" gövdesinde TIRNAK İÇİNDE
    #   geçiyor. Dizinden çıkarılan ya da dizin/yükleyici silinen dosya yeniden YETİM öter.
    try:
        _cz = os.path.join(KOK, "data", "ceviri_dizin.js")
        _cj = os.path.join(KOK, "js", "ceviri.js")
        if "data/ceviri_dizin.js" in istenen and os.path.isfile(_cz) and os.path.isfile(_cj):
            _cjs = io.open(_cj, encoding="utf-8", errors="replace").read()
            if "CEVIRI_DIZIN" in _cjs and re.search(r"""['"]<script src="data/['"]\s*\+""", _cjs):
                _czs = io.open(_cz, encoding="utf-8", errors="replace").read()
                _dg = _czs.split('"dosyalar"', 1)
                if len(_dg) == 2:
                    _DINAMIK_ADLAR |= {"data/" + a for a in
                                       re.findall(r'"(ceviri_[a-z]{2,3}_[a-z0-9_]+\.js)"', _dg[1])}
    except Exception:                                       # noqa: BLE001
        pass
    dinamik_bulunan = []
    # 🆕 14 Ekim 2026 (KOŞU 24 inişi, Emre): BEŞİNCİ kova — GITIGNORE'LU HAM ÇIKTI.
    #   `data/ufuk_bantlari.js` (.gitignore) koşucunun ağacında DURUR ama hiçbir
    #   zaman yayına gitmez ⇒ "yetim" değildir. Kanıt `git check-ignore`dan gelir
    #   (izlenen dosyayı ASLA saymaz): `-f` ile zorla eklenmiş bir dosya izlenir ve
    #   yine yetim öter. Push kapısının temiz ölçüm ağacında bu dosyalar zaten yok.
    _yoksay = set()
    _vd = os.path.join(KOK, "data")
    if os.path.isdir(_vd):
        _aday = ["data/" + f for f in os.listdir(_vd) if f.endswith(".js")]
        _cik = _git("check-ignore", *_aday) if _aday else None
        _yoksay = {s.strip().replace("\\", "/") for s in (_cik or "").splitlines() if s.strip()}
    yoksay_bulunan = []

    diskte, kayitsiz, bekleyen_bulunan, emekli_bulunan = [], [], [], []
    ara_bulunan = []
    veri_dizini = os.path.join(KOK, "data")
    if os.path.isdir(veri_dizini):
        for f in sorted(os.listdir(veri_dizini)):
            if not f.endswith(".js"):
                continue
            yol = "data/" + f
            diskte.append(yol)
            if yol in istenen or yol in motor_girdisi:
                continue
            if yol in BEKLEYEN:
                bekleyen_bulunan.append(yol)
            elif yol in EMEKLI:
                emekli_bulunan.append(yol)
            elif yol in ARA_CIKTI:
                ara_bulunan.append(yol)
            elif any(rx.match(yol) for rx, _ in _ARA_DESENLER):
                ara_bulunan.append(yol)
            elif yol in _DINAMIK_ADLAR:
                dinamik_bulunan.append(yol)
            elif yol in _yoksay:
                yoksay_bulunan.append(yol)
            else:
                kayitsiz.append(yol)

    durum4 = "✓" if not kayitsiz else "✗"
    print("%s  yetim veri dosyası: %d / %d  (ne index.html ne girdi.py okuyor)"
          % (durum4, len(kayitsiz), len(diskte)))
    for y in kayitsiz:
        print("     %s   ← yayında yüklenmez; denetle.py sayar, kullanıcı görmez" % y)
    if yoksay_bulunan:
        print("  i %d dosya .gitignore'lu ham çıktı (yayına gitmez, yetim SAYILMAZ): %s"
              % (len(yoksay_bulunan), " · ".join(y[5:] for y in yoksay_bulunan)))
    if dinamik_bulunan:
        print("  i %d dosya app.js _EKOKUMA_DOSYA_ADLARI / _KAYNAKLI_HALKA_DOSYA_ADLARI ile ÇALIŞMA ANINDA yükleniyor"
              " (adıyla, kanıtlı): %s" % (len(dinamik_bulunan),
              " · ".join(y[5:-3] for y in dinamik_bulunan)))
    if kayitsiz:
        print("     → ya index.html'e <script> satırı, ya girdi.py izin listesine,")
        print("       ya BEKLEYEN sözlüğüne gerekçesiyle, ya arsiv/ altına")
    if bekleyen_bulunan:
        print("  i %d parti bilerek bekliyor:" % len(bekleyen_bulunan))
        for y in bekleyen_bulunan:
            print("      %-34s %s" % (y, BEKLEYEN[y]))
    if emekli_bulunan:
        print("  i %d dosya EMEKLİ (bağlanmayacak — bekleyen DEĞİL):"
              % len(emekli_bulunan))
        for y in emekli_bulunan:
            print("      %-34s %s" % (y, EMEKLI[y]))
    if ara_bulunan:
        print("  i %d dosya ARA ÇIKTI (üretim aracı tüketir, tarayıcı "
              "bilerek yüklemez):" % len(ara_bulunan))
        for y in ara_bulunan:
            # 🔴 30 AĞUSTOS 2026 — BURASI ÇÖKÜYORDU: `ARA_CIKTI[y]`.
            # Yukarıda (satır ~1058) bir dosya İKİ yoldan bu listeye
            # girebiliyor: ① `ARA_CIKTI` sözlüğünde adıyla yazılıysa
            # ② `_ARA_DESENLER`den bir REGEX'e uyuyorsa. Ama basım yalnız
            # ①'i varsayıyordu ⇒ desenle giren ilk dosyada `KeyError`.
            # Vaka: `data/yer_yama.js` (332 KB, 23 Ağustos) — `yer_yama_*`
            # ailesinin SONEKSİZ üyesi. Kardeşlerinin hepsi (43 dosya)
            # aynı desene uyuyordu; çöken, alfabetik olarak İLK gelendi.
            # ⚠️ Ve çöküş YAYIN KAPISINI komple durdurdu: dosya dökümü
            # basılıyor, sürüm damgası ve kalan denetimler HİÇ koşmuyordu.
            # 📌 Bir süzgeci iki girişli yapıp çıkışı tek girişli bırakmak
            # — `§11`in "ölçemediğini eleyen süzgeç" ailesinin basım yüzü.
            _ac = ARA_CIKTI.get(y)
            if _ac is None:
                for _rx, _neden in _ARA_DESENLER:
                    if _rx.match(y):
                        _ac = _neden
                        break
            print("      %-34s %s" % (y, _ac or "desen eşleşmesi (gerekçe yazılmamış)"))

    # sürüm damgası tutarlılığı (DOSYA BAŞINA damga, 13 Ekim 2026 prototip):
    #   ① GENEL damga `window.SURUM="rNNNN"` tam bir kez ·
    #   ② her yerel js/css etiketinin ?v=si o DOSYANIN İÇERİĞİNDEN türeyen değere eşit
    #      (eski "hepsi aynı damga" sınamasının yerine; r83 vakasını — kod değişti, damga
    #      kaldı — DOĞRUDAN yakalar: bayat damga = içerikten türeyenle uyuşmayan damga)
    _yh = _yorumsuz_html(html)
    genel_damga = SURUM_GENEL.findall(_yh)
    damga_bayat, damga_yok = [], []
    for _m in re.finditer(r'(?:src|href)="((?:js|data|css)/[^"?]+\.(?:js|css))(?:\?v=(r\d+))?"', _yh):
        _yol, _mevcut = _m.group(1), _m.group(2)
        _olmasi = _sd.dosya_damgasi(_yol, KOK)
        if _olmasi is None:
            continue                       # dosya diskte yok — başka denetimler (yoklar) söyler
        if _mevcut is None:
            damga_yok.append(_yol)
        elif _mevcut != _olmasi:
            damga_bayat.append(_yol)
    damga_tutarsiz = len(genel_damga) != 1 or bool(damga_bayat) or bool(damga_yok)
    print("%s  sürüm damgası: genel %s · dosya damgası %d bayat, %d eksik" % (
        "✗" if damga_tutarsiz else "✓", ",".join("r" + x for x in genel_damga) or "YOK",
        len(damga_bayat), len(damga_yok)))
    if len(genel_damga) != 1:
        print("     `window.SURUM=\"rNNNN\"` %d kez var — tam 1 olmalı (surum_damgala.py --yayin)" % len(genel_damga))
    for _y in (damga_bayat + damga_yok)[:8]:
        print("     %s damgası içerikle uyuşmuyor → py arac/surum_damgala.py" % _y)

    # --- sürüm damgası ARTTI MI (r83 vakası) ---------------------------------
    gecmis_ihlal, _ = damga_denetimi(args.gecmis)
    damga_ihlali = False
    if gecmis_ihlal is not None:
        takili = [x for x in gecmis_ihlal if x[3] == -1]
        durum5 = "✓" if not takili else "✗"
        print("%s  damga artışı: son %d commit'te (yayında olan) js/css/data-js değiştiren %d commit "
              "genel damgayı arttırmamış" % (durum5, args.gecmis, len(gecmis_ihlal)))
        for c, eski, dokunan, bekleme in gecmis_ihlal:
            nasil = ("HÂLÂ TAKILI" if bekleme == -1 else
                     "%d commit sonra düzeldi" % bekleme)
            print("     %s  r%-3d %-24s ← %s" % (c, eski, ",".join(
                sorted({d.split("/")[0] for d in dokunan})), nasil))
        if takili:
            damga_ihlali = True
            print("     → yayında genel damga hâlâ eski: push kapısı `surum_damgala.py --yayin` yazar "
                  "(kapıyı atlayıp itildiyse: py arac/surum_damgala.py --yayin)")

    if args.ayrinti:
        print("\nizlenen varlıklar:")
        for y in sorted(tamam):
            print("     %s" % y)

    print()
    # ---- YAYIN BAYAT MI (sekiz denetimin ortak körlüğü)
    eksik, fazla, yontem, _bayat = bayat_mi()
    bayat = bool(_bayat)
    # ═══════════════════════════════════════════════════════════════════════
    # 🆕 🔴 BAYATLIĞIN YAŞI (Emre, 5 Ekim 2026) — "1-2 günlük bayatlık bayatlık
    #   sayılmaz" · "yayın en son verilere göre yapılmalı · zaten koşu yapılırken
    #   çalışmaya devam ediyoruz · gidip eski veriler yanlışlıkla önüne düşerse
    #   orada sistem izin vermesin"
    #
    #   NİÇİN GEREKTİ (ölçüldü 5 Ekim): kapı, Emre'nin "DURDURMAZ" dediği bir
    #   koşul için ✗ basıp ÇIKIŞ 1 veriyordu. Bütün çıktıda tek ✗ YAYIN BAYAT'tı;
    #   sürüm damgası ✓, üretim izi 7/7 ✓, paketleme TAZE ✓. Yani kural "yayınla"
    #   derken araç "ihlal" diyordu ⇒ kapının çıkış kodu yayın kararı için TEK
    #   BAŞINA kullanılamaz hâle gelmişti. Bu, 4 Ekim'de `denetle.py`de kapatılan
    #   kusurun AYNASI (orada araç "temiz" deyip 0 veriyordu).
    #
    #   ÖLÇÜ: çıktının girdiden KAÇ GÜN geride olduğu — git commit tarihleriyle.
    #   Dosya mtime'ı KULLANILMAZ: `git checkout` onu sıfırlar ve "bayatlık yok"
    #   yalanı söyler. Commit tarihi paylaşılan ağaçta da dürüsttür.
    #
    #   EŞİK 2 GÜN: Emre'nin "1-2 günlük" ifadesinin ÜST ucu. İki günü aşan
    #   bayatlık DURDURUR — "eski veriler yanlışlıkla önüne düşerse sistem izin
    #   vermesin" cümlesinin karşılığı budur.
    # ═══════════════════════════════════════════════════════════════════════
    # GEÇİCİ İSTİSNA (Emre, 19 Kasım 2026): "1 YAYINA BAYAT EŞİĞİ İÇİN İSTİSNA
    # VERİLSİN" — koşu 40 inişine kadar 4.0; iniş main'e girince 2.0'a GERİ AL
    # (ayrı commit, BORÇ-DEFTERİ).
    # 24 Kasım 2026 (Emre): "BAYAT eşiğini aç, dalları indir; Koşu 40 3,5 gündür sürüyor" → 10.0.
    # Koşu 40 inişi main'e girince 2.0'a GERİ AL (ayrı commit, BORC-DEFTERI).
    BAYAT_TAZE_GUN = 10.0
    bayat_gun = None
    if _bayat:
        try:
            _gi = (_git("log", "-1", "--format=%ct", "--",
                        "data/yerlesimler.js") or "").strip()
            _co = (_git("log", "-1", "--format=%ct", "--",
                        "data/donemler_on.js") or "").strip()
            if _gi and _co:
                bayat_gun = (int(_gi) - int(_co)) / 86400.0
        except Exception:
            bayat_gun = None       # ölçülemedi ⇒ DURDURUCU say (aşağıda)
    # Durdurucu mu? Ölçülemediyse EVET — "ölçülemedi" taze SAYILMAZ.
    bayat_durdurucu = bool(_bayat) and (bayat_gun is None
                                        or bayat_gun > BAYAT_TAZE_GUN)
    print()
    if _bayat is None:
        print("!  yayın tazeliği ÖLÇÜLEMEDİ: %s" % yontem)
    elif _bayat and not bayat_durdurucu:
        print("ℹ️  yayın bayat ama TAZE SAYILIYOR — çıktı girdiden %.2f gün geride "
              "(eşik %.0f gün)" % (bayat_gun, BAYAT_TAZE_GUN))
        print("     Emre'nin hükmü (5 Ekim 2026): \"yayın en son verilere göre")
        print("     yapılmalı; 1-2 günlük bayatlık bayatlık sayılmaz.\" Koşu")
        print("     sürerken çalışmaya devam ediliyor ⇒ çıktı her zaman biraz")
        print("     geride olur ve bu YAYINI DURDURMAZ.")
        print("     ⚠️ Ama harita bu aralıkta kronolojiyi DOĞRULAMAZ: aşağıdaki")
        print("     fark listesi o borcun kendisidir, gizlenmiyor.")
    elif _bayat:
        _yas = ("%.2f gün" % bayat_gun) if bayat_gun is not None else "ÖLÇÜLEMEDİ"
        print("✗  YAYIN BAYAT — üretim girdiden geride (%s) · YAŞ: %s > eşik %.0f gün"
              % (yontem, _yas, BAYAT_TAZE_GUN))
        print("     🔴 DURDURUCU: iki günü aşan bayatlık 'eski verinin yanlışlıkla")
        print("        önüne düşmesi' sayılır (Emre, 5 Ekim). Koşu gerekiyor.")
        print("     data/donemler.js ve devletler_harita.js GİRDİYİ TEMSİL ETMİYOR;")
        print("     bu geometri üzerinde alınan HER ölçüm bayat sayı üretir.")
        if eksik:
            print("     girdide VAR, haritada YOK: %d" % len(eksik))
            for a in eksik[:10]:
                print("       %s" % a)
            if len(eksik) > 10:
                print("       … +%d" % (len(eksik) - 10))
        if fazla:
            print("     haritada VAR, girdide YOK: %d  ← silinmiş nokta hâlâ boyanıyor" % len(fazla))
            for a in fazla[:10]:
                print("       %s" % a)
        print("     → py arac/uret_petek.py  (girdi DONDURULDUKTAN sonra)")
    else:
        print("✓  yayın tazeliği: girdi ile harita aynı (%s)" % yontem)
    if "GEÇİCİ" in (yontem or ""):
        print("   ⚠️ BU ÖLÇÜT EKSİK — yalnız ad kümesine bakıyor. Yerleşim TAŞINIRSA,")
        print("      `d:`/`v:`/`s:` DEĞİŞİRSE ya da üretimin ORTASINDA veri değişirse")
        print("      TEMİZ der. Kesin çözüm window.URETIM_IZI (motorda sırada).")

    # ---- ÜRETİM İZİ KAPSAMI (İş G) — tazelik hükmü KAÇAK dosyayı sayar
    izsiz, iz_bayat, iz_taze, iz_yok, iz_kosu, iz_olculemedi = iz_kapsami()
    n_var = len(URETILENLER) - len(izsiz) - len(iz_yok)
    # 🔴 Hüküm yalnız GERÇEK bayata bakar (Emre onayı, 1 Ekim 2026):
    #   koşu ürünü (`D229`) ve ölçülemeyen (`D204`) kovaları BLOKE ETMEZ,
    #   ama ikisi de SESSİZ DEĞİLDİR — altta adıyla ve sayısıyla basılır.
    durum_iz = "✓" if not izsiz and not iz_bayat else "✗"
    print()
    print("%s  üretim izi: %d/%d üretilen çıktı iz taşıyor · taze %d · "
          "bayat %d · izsiz %d%s"
          % (durum_iz, n_var, len(URETILENLER), len(iz_taze), len(iz_bayat),
             len(izsiz), (" · diskte yok %d" % len(iz_yok)) if iz_yok else ""))
    for yol, uretici in izsiz:
        print("     İZSİZ  %-28s üretici: %s" % (yol, uretici))
    for yol, fark in iz_bayat:
        print("     BAYAT  %-28s değişen: %s"
              % (yol, ", ".join(fark[:4]) + ("…" if len(fark) > 4 else "")))
    for yol, fark in iz_kosu:
        # 🔴 İKİ SAYI AYRI BASILIR. `devirler.js` HEM koşu ürünüdür HEM de
        #   girdilerinin bir kısmı ölçülemez (ham çıktı, .gitignore'lu). Tek
        #   sayıya indirmek ikinci olguyu gizlerdi: "3 girdi ölçülemedi" bir
        #   BİLGİ EKSİĞİdir ve kovanın adı onu söylemiyor.
        _olc = [f for f in fark if f.endswith("(girdi diskte YOK)")]
        _deg = [f for f in fark if not f.endswith("(girdi diskte YOK)")]
        print("     i KOŞU BAYATI  %-22s değişen %d: %s"
              % (yol, len(_deg), ", ".join(_deg[:3]) + ("…" if len(_deg) > 3 else "")))
        if _olc:
            print("                    %-22s ⚠ AYRICA %d girdi ÖLÇÜLEMEDİ (diskte yok): %s"
                  % ("", len(_olc),
                     ", ".join(f.replace(" (girdi diskte YOK)", "") for f in _olc[:3])))
    if iz_kosu:
        print("       → `D229` (Emre, 17 Eylül): koşu çıktısı HER ZAMAN bayattır,")
        print("         koşu saatlerce sürerken girdi ilerler. YAPISAL, ihmal DEĞİL")
        print("         ⇒ yayını DURDURMAZ. Kapanması tam inşa koşusunu bekler.")
    for yol, fark in iz_olculemedi:
        print("     ⚠ ÖLÇÜLEMEDİ  %-23s girdisi diskte YOK: %s"
              % (yol, ", ".join(f.replace(" (girdi diskte YOK)", "") for f in fark[:3])
                 + ("…" if len(fark) > 3 else "")))
    if iz_olculemedi:
        print("       → bu girdiler `.gitignore`lu HAM ÇIKTIdır (devletler_harita ·")
        print("         donemler · petek_govde); yayıncı makinede HİÇ bulunmaz.")
        print("         🔴 'bayat' DEĞİL 'ölçemedim' — `D204`: ölçülemedi ≠ yok ≠ TEMİZ.")
        print("         Ölçmek isteyen, ham çıktının durduğu makinede koşturur.")
    if izsiz:
        print("     → izsiz çıktı tazelik hükmünün KAPSAMI DIŞINDA — 'hakkında")
        print("       hiçbir şey bilinmiyor' demek, 'taze' demek DEĞİL. Üretici")
        print("       bir sonraki koşuda izi yazar (İş G, 2 Ağustos).")

    # ---- ÜRETİLİYOR AMA ÇİZİLMİYOR (§40)
    cizilmiyor, muaf_n = cizilmiyor_mu()
    print()
    if cizilmiyor is None:
        print("!  §40 denetimi ÖLÇÜLEMEDİ (js/app.js ya da index.html okunamadı)")
    elif not cizilmiyor:
        print("✓  üretilen her window.X tüketiliyor (%d kasıtlı muaf hariç)" % muaf_n)
    else:
        print("⚠️  ÜRETİLİYOR AMA ÇİZİLMİYOR: %d  (%d kasıtlı muaf hariç)"
              % (len(cizilmiyor), muaf_n))
        for ad, dosya, bos, okunuyor, yukleniyor in cizilmiyor:
            eksik = []
            if bos:
                eksik.append("BOŞ")
            if not okunuyor:
                eksik.append("app.js OKUMUYOR")
            if not yukleniyor:
                eksik.append("index.html YÜKLEMİYOR")
            print("     %-22s %-28s %s" % (ad, dosya, " · ".join(eksik)))
        print("     → §40: veri doğru olabilir ama kullanıcı GÖRMÜYOR.")
        print("       Kasıtlıysa CIZILMEYEN_MUAF'a gerekçesiyle eklensin.")

    # ── inline <script> sözdizimi (6 Ağustos 2026'da doğdu, bkz. fonksiyon) ──
    _n, _sz = inline_sozdizimi()
    if _sz:
        print("\n✗  inline SÖZDİZİMİ: %d blokta %d HATA — "
              "window.YERLESIMLER HİÇ atanmıyor olabilir" % (_n, len(_sz)))
        for _i, _m in _sz:
            print("     blok %d: %s" % (_i, _m))
    else:
        print("\n✓  inline sözdizimi: %d <script> bloğu "
              "`node --check` ile temiz" % _n)

    # ── DOM SÖZLEŞMESİ: js/ ↔ index.html (30 Eylül 2026, bkz. fonksiyon) ──
    # İki ağaçta sorulur: ÇALIŞMA AĞACI (tarayıcıda sınanan) ve HEAD
    # (yayınlanan). Yarım commit yalnız HEAD'de görünür.
    _dom_ihlali = False
    for _etiket, _rev in (("çalışma ağacı", None), ("HEAD", "HEAD")):
        try:
            _nj, _nb, _uy, _ok = dom_sozlesmesi(_rev)
        except Exception as _e:                               # noqa: BLE001
            _dom_ihlali = True          # ÖLÇÜLEMEDİ asla TEMİZ sayılmaz
            print("\n✗  DOM sözleşmesi (%s) ÖLÇEMEDİ: %s" % (_etiket, str(_e)[:90]))
            continue
        if _uy or _ok or not _nb:
            _dom_ihlali = True
            print("\n✗  DOM sözleşmesi (%s): %d js · %d beklenti · %d UYUMSUZ%s%s" % (
                _etiket, _nj, _nb, len(_uy),
                (" · okunamayan: " + ", ".join(_ok)) if _ok else "",
                " · 🔴 beklenti evreni 0 — ÖLÇÜLEMEDİ" if not _nb else ""))
            for _u in _uy:
                print("     %s   ← yarım yayın: HTML ile JS farklı sürümlerden" % _u)
        else:
            print("\n✓  DOM sözleşmesi (%s): %d js · %d id beklentisi · uyumsuz 0" % (
                _etiket, _nj, _nb))
    # KAPSAM BEYANI (koordinatör şartı, 6 Ekim 2026): "uyumsuz 0" yalnız
    # aşağıdaki kalıbı kapsar; dışı ÖLÇÜLMEZ, temiz DEĞİL.
    print("   ⓘ kapsam: yalnız `x = document.getElementById(\"id\")` + sonraki 1500 "
          "karakterde x.%s okuması; querySelector · zincirli erişim · "
          "index.html'de OLMAYAN id ÖLÇÜLMEZ" % "/".join(sorted(_DOM_OZELLIK_ETIKET)))

    # ── İKİ KAPI: girdi.py ↔ index.html (DENETİM AÇIK, 29 Ağustos 2026) ──
    # Bir veri dosyasının İKİ kapısı var ve ikisi AYRI listeden okunuyor:
    #   MOTOR     `arac/girdi.py`  → GIRDI_DOSYALARI
    #   TARAYICI  `index.html`     → <script src="data/...">
    # Biri yazılıp öteki yazılmazsa motor noktayı görür, kullanıcı görmez —
    # ve 28 Ağustos gecesi bunun DÖRT vakası oldu (olaylar_ek17 ·
    # yerlesimler_ek_korfez · serhat · kdmacar), hiçbiri ötmedi.
    # 🔴 `main()` DEĞİL `denetle()` çağrılıyor ve sebebi ÖLÇÜLDÜ: `main()`
    # `argparse` kurar, BU DOSYANIN argümanlarını (`--gecmis 30`) tanımaz ve
    # SystemExit(2) ile KAPIYI ÖLDÜRÜR. Nöbetçiyi eklemek kapıyı kıracaktı.
    try:
        from _bagli_mi import denetle as _bagli_denetle
        _bagli = bool(_bagli_denetle())
    except Exception as _e:
        # ÖLÇÜLEMEDİ asla TEMİZ sayılmaz (`CLAUDE.md §11`).
        _bagli = True
        print("\n✗  bağlılık nöbetçisi ÖLÇEMEDİ: %s" % str(_e)[:70])

    # ── DİZİNSİZ HARİTA KİMLİĞİ (2 Eylül 2026, PAKET-0033'ün ölçümüyle) ──
    # Çizilen bir gövdenin dizinde karşılığı yoksa iki şey birden olur:
    #   ① kullanıcı gövdeyi görür ama ADINI öğrenemez
    #   ② `Değişmez 4` (hayalet dönem) o kimliğin ÖMRÜNÜ denetleyemez
    #      ⇒ hayalet taraması SESSİZCE EKSİK koşar
    # ②'si durdurmayı hak ettiriyor: bir denetimin kapsamı sessizce
    # daralıyorsa, temiz raporu artık bir şey ifade etmez.
    # 🔴 VE BU BOŞLUK 17 GÜN AÇIK KALDI: `panama-cumhuriyeti` 16 Ağustos'ta
    #   `devletler.js` YORUMUNDA kaydedilmişti — *"kayıt VARDI, SORAN
    #   YOKTU."* Kapı, o soruyu soran şeydir.
    #
    # ⚠️ YALNIZ "dizinsiz kimlik" BAĞLANDI — üçü de değil, ve gerekçesi ÖLÇÜM:
    #   renkli-künyesiz  tek gerçek örnekte dizinsizle BİREBİR AYNI küme
    #                    (4/4, A\B ve B\A boş) ⇒ bağlamak AYNI kusuru İKİ KEZ
    #                    saydırırdı. Tabloda rapor olarak kalıyor.
    #   ölü renk         bugün zarar YOK, bir BEKLEYEN kusur ⇒ uyarı, kapı değil
    #   kasıtlı boşluk   bir BEYAN, kusur değil ⇒ kapıya hiç girmez
    # 📌 Ve bir sahte alarmdan dönüldü: kullanılan 400 kimliğin 9'unun rengi
    #   yok ama SEKİZİ `harita:` ile renkli bir anahtara düşüyor
    #   (`bulgaristan-kralligi`→`bulgaristan` gibi), dokuzuncusu `__BOSLUK__`.
    #   *"8 devlet boyanmıyor"* denecekti; ölçüm çürüttü.
    #
    # 🔴 `durum_tablosu.olc()` ÇAĞRILMIYOR — içeride `denetle.py` koşuyor ve
    #   kapıyı dakikalara çıkarırdı. Saf fonksiyon çağrılıyor. Bu, hemen
    #   yukarıdaki `_bagli_mi` dersinin aynısı: kapıya alet eklerken aletin
    #   MALİYETİ ve YAN ETKİSİ de ölçülür.
    try:
        sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
        # 🔴 IMPORT STDOUT'U ÖLDÜRÜYOR — ölçüldü, ve bu YUKARIDAKİ `argparse`
        #   DERSİNİN KARDEŞİ. `durum_tablosu.py:20` MODÜL DÜZEYİNDE
        #       sys.stdout = io.TextIOWrapper(sys.stdout.buffer, ...)
        #   yapıyor. İçe aktarılınca stdout YENİ bir sarmalayıcıya döner;
        #   eskisi çöpe gidince ALTTAKİ TAMPONU KAPATIR ve kapının bundan
        #   sonraki her `print`i `ValueError: I/O operation on closed file`
        #   ile patlar — kapı ÖLÜR.
        #   İlk yazımımda tam bu oldu; sınamasaydım kapı sessizce çökecekti.
        # ⇒ stdout korunuyor: yeni sarmalayıcı `detach()` ile tamponu BIRAKIR
        #   (kapatmadan), sonra eski stdout geri konur.
        # 📌 Ders: bir modülü TEK BİR FONKSİYON için içe aktarmak, o modülün
        #   BÜTÜN modül düzeyi yan etkilerini de içeri alır.
        _eski_stdout = sys.stdout
        try:
            import durum_tablosu as _dt
        finally:
            if sys.stdout is not _eski_stdout:
                try:
                    sys.stdout.detach()
                except Exception:
                    pass
                sys.stdout = _eski_stdout
        _Y = girdi.yukle(sessiz=True)
        _kul, _diz = _dt.kimlik_evreni(_Y)
        _eksik, _kasitli = _dt.bosluk_kovalari(_kul, _diz)
        _dizinsiz = len(_eksik)
        if _dizinsiz:
            print("\n✗  DİZİNSİZ HARİTA KİMLİĞİ: %d kimlik / %d pencere — "
                  "çiziliyor ama dizinde YOK"
                  % (_dizinsiz, sum(_eksik.values())))
            for _k, _n in sorted(_eksik.items())[:10]:
                print("     %-28s %d pencere" % (_k, _n))
        else:
            print("\n✓  dizinsiz harita kimliği: 0"
                  + ("  (kasıtlı boşluk: %d — BEYAN, kusur değil)" % len(_kasitli)
                     if _kasitli else ""))
    except Exception as _e:
        # ÖLÇÜLEMEDİ asla TEMİZ sayılmaz — `_bagli` ile aynı desen.
        _dizinsiz = 1
        print("\n✗  dizinsiz kimlik nöbetçisi ÖLÇEMEDİ: %s" % str(_e)[:70])

    # -----------------------------------------------------------------------
    # 🆕 HARİTA DELİĞİ NÖBETÇİSİ — RENKSİZ kimlik (14 Ekim 2026, SAYAC-BICIM-1014)
    # -----------------------------------------------------------------------
    # Üstteki nöbetçi DİZİNSİZ kimliği sorar (künye yok). Bu RENKSİZİ sorar:
    # `s:`/`isg:`te kullanılan ama boya anahtarı `BOYALAR`da olmayan kimlik
    # boyanmaz = toprak var, renk yok = HARİTA DELİĞİ (`CLAUDE.md` Veri kuralları).
    # Ölçülen kayıp: 14 Ekim'de `girdi.yukle()` 114 delik bulurken kapı 0 dedi —
    # iki körlük üst üste: sayaç JSON girdiyi görmüyordu (`kimlik_evreni` regex'i)
    # VE kapı renksizliği hiç sormuyordu (114'ünün künyesi vardı, dizinsiz değildi).
    # Tavan 0: bugünkü ölçüm (`DURUM-TABLOSU` "harita deliği 0").
    try:
        _delik = _dt.harita_delikleri(_Y)
        _renksiz = len(_delik)
        if _renksiz:
            print("\n✗  HARİTA DELİĞİ (renksiz kimlik): %d kimlik / %d pencere — "
                  "veride kullanılıyor ama renkler.py BOYALAR'da YOK"
                  % (_renksiz, sum(_delik.values())))
            for _k, _n in sorted(_delik.items())[:10]:
                print("     %-28s %d pencere" % (_k, _n))
        else:
            print("✓  harita deliği (renksiz kimlik): 0")
    except Exception as _e:
        _renksiz = 1
        print("\n✗  harita deliği nöbetçisi ÖLÇEMEDİ: %s" % str(_e)[:70])

    # -----------------------------------------------------------------------
    # 🆕 ODAK NÖBETÇİSİ — kronoloji maddesinin KAMERA ODAĞI (27 Eylül 2026)
    # -----------------------------------------------------------------------
    # Emre: *"denetimi yayın kapısına bağla."*
    #
    # 🔴 NİÇİN BURADA — denetim boşluğu ölçüldü: `denetle_kronoloji.py` ⑤
    #    yalnız *"`yer_id` DOLUYSA çözülüyor mu"* diye sorar ve o soruyu GENİŞ
    #    havuza (`girdi.yukle()`) yöneltir. Oysa `js/app.js:3101` `sehirler`
    #    havuzunu `d`/`v`/`s` taşıyanlara SÜZER ⇒ sahipsiz bir noktaya yazılan
    #    `yer_id` denetimden GEÇER ama app.js onu BULAMAZ. `odak_yer` ve
    #    `odak_kimlik` adlarını ise HİÇBİR denetim sormuyordu; çözülemeyen ad
    #    yalnız tarayıcı KONSOLUNA düşüyordu ve kimse konsola bakmıyor.
    #    Ölçüm ilk koşuda böyle bir kaydı yakaladı (Ogaden 1897).
    #
    # İKİ AYRI SERTLİK, kasıtlı:
    #   ① kırık atıf  → YENİSİNE 0 tolerans. `bilinen_kusur` LİSTESİ beyanlıdır
    #      (sayı değil liste: borç kapanırken yenisi yerine geçemez).
    #   ② sayı tavanı → her kova bugünkü ölçümde DONDURULDU. Yalnız GERİLEME
    #      bloke eder. `Değişmez 2s`/`8` ile aynı desen: tavan bir ONAY değil
    #      bir DONDURMADIR.
    #      🔴 KOVALAR BURADA SAYILMAZ: tek otorite `odak_olc.py`dir
    #      (`kapi_olcumu()` hangi kovayı ölçüyorsa o) ve değerleri
    #      `denetim/ODAK-TAVAN.json`un anahtarlarıdır. Çıktı her kovayı kendi
    #      satırında BASAR — kova listesi yayın çıktısından okunur, bu yorumdan
    #      değil. (Burada elle tutulan "ODAKSIZ / BEYANLI→yabancı" listesi sekme
    #      kovaları gelince bayatladı — 6 Ekim 2026, gecenin altıncı bayat belgesi.)
    #
    # ⚠️ `odak_olc` MODÜL DÜZEYİNDE stdout'a DOKUNMAZ — yukarıdaki
    #    `durum_tablosu` dersi (satır ~1350) bu modülü yazarken bilinçle
    #    uygulandı, o yüzden burada `detach()` dansı GEREKMEZ. Yine de
    #    içe aktarma try/except içindedir: ÖLÇÜLEMEDİ asla TEMİZ sayılmaz.
    try:
        sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
        import odak_olc as _oo
        _odak = _oo.kapi_olcumu()
        _odak_ihlali = bool(_odak.get("ihlal"))
        print()
        for _s in _odak["satirlar"]:
            print(_s)
    except Exception as _e:                                 # noqa: BLE001
        _odak_ihlali = True
        print("\n✗  odak nöbetçisi ÖLÇEMEDİ: %s" % str(_e)[:90])

    # -----------------------------------------------------------------------
    # 🆕 KODLAMA KAPISI — kodlanmış koordinat havuzu (28 Eylül 2026)
    # -----------------------------------------------------------------------
    # Emre kararı: koşu 17b'de devletler_harita.js 169 MB olup GitHub'ın
    # 100 MB sınırını geçti; depoya artık `data/devlet_parcalar.js` +
    # `data/devlet_harita_ust.js` (delta+varint+base64, 34,98 MB) giriyor.
    #
    # 🔴 NİÇİN KAPIYA BAĞLI — bu değişiklik YENİ BİR SESSİZ HATA YOLU açıyor:
    #    çözücüdeki ya da eserlerdeki bir bozulma haritayı ÇİZER ama YANLIŞ
    #    çizer, ve hiçbir denetim ötmez. Üstelik `motor_esitlik.py`nin koşu
    #    kıyası da sessizce bozulur. Ölçüt "harita doğru görünüyor" OLAMAZ:
    #    üretim sırasında iki gerçek hata yakalandı (`.0` kırpma 55.961
    #    yerde, negatif sıfır 38 yerde) ve İKİSİ DE haritayı doğru çizerdi.
    #    ⇒ Kapı, iki dosyadan ÖZGÜN METNİ yeniden kurar ve eserin içinde
    #      saklı `__DP_SHA` damgasıyla kıyaslar. Uyuşmazsa yayın DURUR.
    # ⚠️ Kurma işi ~90 sn sürer. Yayın seyrek, sessiz bozulma kalıcıdır —
    #    takas bilinçli. Eserler yoksa (henüz geçilmediyse) kapı SESSİZ geçer,
    #    çünkü eski düzen de geçerlidir; ama VAR ve BOZUKSA durdurur.
    try:
        sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
        import kodla as _kd
        _dp = os.path.join(KOK, "data", _kd.DP_JS)
        if os.path.isfile(_dp):
            _kod_ihlali, _kod_satir = _kd.kapi(os.path.join(KOK, "data"))
            print()
            for _s in _kod_satir:
                print(_s)
        else:
            _kod_ihlali = False
            print("\n⚪ kodlama kapısı: %s yok — eski düzen, atlandı" % _kd.DP_JS)
    except Exception as _e:                                 # noqa: BLE001
        _kod_ihlali = True
        print("\n✗  kodlama kapısı ÖLÇEMEDİ: %s" % str(_e)[:90])

    # -----------------------------------------------------------------
    # PAKET KAPISI — birleştirilmiş betikler kaynağıyla aynı mı?
    # -----------------------------------------------------------------
    # 29 Eylül 2026: index.html'in 279 <script src> etiketi 57'ye indirildi
    # (ölçüm: ağdan betik etiketi başına 56,3 ms ⇒ 279 × 56,3 ≈ 15,7 sn, ve o
    # 279 dosyanın 263'ü 200 KB'ın ALTINDA — yük baytlarda değil İSTEK
    # SAYISINDAydı). Paketler `data/paket_NN.js`, kaynakların uç uca
    # eklenmişidir.
    # 🔴 YENİ VE SESSİZ TEHLİKE: paket kaynağın KOPYASIDIR. Biri
    # `data/olaylar_ek5.js`i düzeltip paketi yenilemezse site ESKİ VERİYİ
    # sunar ve hiçbir şey ötmez — yavaş olmaktan KÖTÜDÜR, çünkü yavaşlık
    # görünür, bayat veri görünmez. Bu yüzden kapı iki şeyi birden sorar:
    #   ① künyedeki her kaynağın sha256'sı bugünkü dosyayla aynı mı
    #   ② paketin İÇERİĞİ kaynaklardan yeniden kurulanla BİREBİR aynı mı
    # ②'siz ① yetmez: künye "kaynak değişmemiş" derken paket elle bozulmuş
    # olabilir. Çare tek satır: py arac/paketle.py yenile
    try:
        sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
        import paketle as _pk
        print()
        _paket_ihlali = bool(_pk.sina())
    except Exception as _e:                                 # noqa: BLE001
        _paket_ihlali = True
        print("\n✗  paket kapısı ÖLÇEMEDİ: %s" % str(_e)[:90])

    # 🆕 UFUK EŞİTLİĞİ — app.js ↔ girdi.py (ZAMAN-GENİŞ-1008, yukarıdaki işlev)
    try:
        _ufuk_ihlali, _ufuk_satir = ufuk_esitligi()
        print()
        for _s in _ufuk_satir:
            print(_s)
    except Exception as _e:                                 # noqa: BLE001
        _ufuk_ihlali = True
        print("\n✗  UFUK EŞİTLİĞİ ÖLÇEMEDİ: %s" % str(_e)[:90])

    # -----------------------------------------------------------------
    # 🧪 SINAMA KAPISI — `kaynak_durum.py kapi` ile koşmuş motorun ürünü yayına gitmez
    # -----------------------------------------------------------------
    try:
        _kapi_ihlali, _kapi_satir = kapi_hukmu()
        print()
        for _s in _kapi_satir:
            print(_s)
    except Exception as _e:                                 # noqa: BLE001
        _kapi_ihlali = True
        print("\n✗  sınama kapısı ÖLÇEMEDİ: %s" % str(_e)[:90])

    # 🆕 ÇEVİRİ TAVANI (EMRELİC 4 Kasım 2026): Türkçe madde/devlet/arayüz metni eklenince ya da
    # değişince bütün aktif dillerde karşılığı olmalı; eksik/bayat sayısı BEKLENEN_CEVIRI_*
    # tavanını aşarsa (gerileme) yayın durur. Çare: py arac/ceviri.py kuyruk → çevir → uygula.
    try:
        import ceviri as _cv
        _cv_kod, _cv_satir = _cv.denetim_hukmu(_cv.denetim_olc())
        _ceviri_ihlali = _cv_kod != 0
        print()
        print("%s  ÇEVİRİ TAVANI (eksik+bayat, dil × tür):" % ("✗" if _ceviri_ihlali else "✓"))
        for _s in _cv_satir:
            print("     " + _s)
    except (Exception, SystemExit) as _e:                   # noqa: BLE001
        _ceviri_ihlali = True
        print("\n✗  ÇEVİRİ TAVANI ÖLÇÜLEMEDİ: %s" % str(_e)[:90])

    # 🆕 ANTLAŞMA VERİ SÖZLEŞMESİ (EMRELIC 13 Kasım 2026): data/antlasma_madde_*.js şema/kaynak/kronoloji
    # bağı. Çıkış 0 temiz · 1 ihlal · 2 ölçülemedi (ikisi de yayını durdurur; 2 temiz değildir).
    try:
        _ant = subprocess.run([sys.executable, os.path.join(KOK, "arac", "antlasma_dogrula.py")],
                              cwd=KOK, capture_output=True, timeout=300)
        _antlasma_ihlali = _ant.returncode != 0
        _ant_son = (_ant.stdout.decode("utf-8", "replace").strip().splitlines() or ["(çıktı yok)"])[-1]
        print()
        print("%s  ANTLAŞMA VERİ SÖZLEŞMESİ (çıkış %d): %s" % ("✗" if _antlasma_ihlali else "✓", _ant.returncode, _ant_son))
    except Exception as _e:                                 # noqa: BLE001
        _antlasma_ihlali = True
        print("\n✗  ANTLAŞMA DOĞRULAMA ÖLÇÜLEMEDİ: %s" % str(_e)[:90])

    if (_kapi_ihlali or _ceviri_ihlali or _antlasma_ihlali or yoklar or izlenmeyenler or kayitsiz or damga_tutarsiz
            # 🔴 `iz_kosu` ve `iz_olculemedi` BİLEREK YOK (Emre onayı, 1 Ekim
            #   2026): biri `D229`un yapısal koşu bayatı, öteki `D204`ün
            #   ölçülemeyeni. İkisi de basılır, ikisi de BLOKE ETMEZ. Bloke
            #   eden yalnız `iz_bayat` — ucuz üreticinin tazelenmemiş ürünü.
            # 🆕 5 Ekim 2026: `bayat` DEĞİL `bayat_durdurucu` — iki günden taze
            #   bayatlık Emre'nin hükmüyle yayını DURDURMAZ (yukarı bak).
            or damga_ihlali or bayat_durdurucu or izsiz or iz_bayat or _sz
            or _bagli or _dizinsiz or _renksiz or _odak_ihlali or _kod_ihlali
            or _paket_ihlali or _dom_ihlali or _ufuk_ihlali):
        print("SONUÇ: İHLAL VAR — çıkış kodu 1")
        return 1
    print("SONUÇ: temiz")
    return 0


if __name__ == "__main__":
    sys.exit(main())
