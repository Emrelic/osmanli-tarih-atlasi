# -*- coding: utf-8 -*-
"""GELİŞTİRİCİ NOTLARI — Claude tarafı. Emre'nin sitede (geliştirici kipi,
js/gelistirici.js) haritaya / kronoloji maddesine / arayüz öğesine düştüğü
notlar GitHub Issues'tadır (etiket `harita-notu`, durum `not:<anahtar>`).

    py arac/not.py liste [--durum acik] [--hepsi]     açık notlar (--hepsi: arşiv dahil)
    py arac/not.py oku 123                           not + bağlam + yorumlar
                                                     (çok bölgeli notta her bölge numarasıyla)
    py arac/not.py yanit 123 --dosya <yol> [--durum arastiriliyor]
    py arac/not.py durum 123 cozuldu
    py arac/not.py arsivle 123                       yalnız Emre isterse

DENETÇİ HÜKMÜ (Emre 30 Aralık 2026 — DENETIM-ANAYASASI.md):
    py arac/not.py denetci-hukum N --hukum dogru|yanlis|acilamadi --denetci "<oturum adı>" --model "<model>"
                                   --dosya <hüküm.md> [--kim <kimlik>] [--kuru]
      yorum "🔎 DENETÇİ (...)" + etiket denetci:<hüküm>. dogru: kapanışta mutabik gibi sayılır · yanlis: not
      araştırılıyor durumuna, sıra yazana döner · acilamadi: durum değişmez. Metinde "Kaynak:" satırı şart.
      karar:emre etiketine, sahipliğe ve arşive dokunmaz; notun sahibi kendi notuna hüküm veremez.
    py arac/not.py liste --denetlenmemis             cozuldu/dogru-bulundu olup ne mutabik ne denetci:*

POST-İT KUYRUĞU (Emre 16 Ekim 2026 — `/postit` skill'i, 1 not = 1 oturum):
    py arac/not.py al [N]                            bu oturumun notu varsa onu, yoksa sıradaki
                                                     sahipsiz notu (ya da #N'i) al, tam metnini bas
                                                     · çıkış 3 = alınacak not yok
    py arac/not.py yanit 123 --dosya <yol> --durum karar-bekliyor
    py arac/not.py birak 123                         notu bırak (Emre isterse)
    py arac/not.py al 12 --zorla                     canlı başka oturumdaki notu devral (Emre "zorla" dedi)
    py arac/not.py al --model sonnet                 `model:opus` notlarını atla
    py arac/not.py opus 123                          motor notu: `model:opus` koy ve bırak
    py arac/not.py son-doldur                        eski notlara `son:` etiketini bir kez yaz
    py arac/not.py bekle 123                         ARKA PLANDA: Emre cevap yazana kadar bekle
                                                     (0 cevap · 10 arşiv · 11 artık bu oturumda değil)
    py arac/not.py al 12 --grup <ad>                 GRUP (Emre 21 Aralık 2026): aynı işle ilgili notlar tek
                                                     oturumda; `oturum:<id>` + `grup:<ad>`. Grup dışı 1 not kuralı sürer.
    py arac/not.py bekle --grup                      oturumun bütün notlarından birine cevap gelene kadar bekle

ZİNCİR (Emre 27 Aralık 2026 — Claude yazar, Antigravity Emre'nin yerine değerlendirir, çözülene kadar sürer):
    py arac/not.py zincir                            her not kimde bekliyor (model harcamaz, yalnız okur)
    py arac/not.py is-bekle                          YÜRÜTÜCÜ, ARKA PLANDA: kendi notuna cevap gelince ya da
                                                     yer varken sahipsiz/uyuyan not çıkınca biter (0)
    py arac/not.py al N --havuz                      yürütücü birbirinden ayrı notlar da alabilir (en çok 8 canlı not)
    py arac/not.py agy-sira [--bekle]                ANTIGRAVITY: sırası ondaki notlar (boşsa çıkış 3; --bekle bekler)
    py arac/not.py agy-yanit N --dosya F [--mutabik | --emre-karari]
    py arac/not.py kaynak N --istek "TDV isa-celebi: ..."   kaynağı açamadım, okuyucu okusun
    py arac/not.py kaynak-sira [--bekle] | kaynak-yanit N --dosya F     KAYNAK OKUYUCU (Mac, Chrome)
    py arac/not.py yanit N --dosya F --durum cozuldu --kosu-bekliyor    haritada sonraki koşuda görünecek
    py arac/not.py arsivle N --haritada-gordum       koşu bekleyen not, haritada bakıldıktan sonra
KANIT ŞARTI: `cozuldu`/`dogru-bulundu` yanıtı, `--mutabik` ve `agy-coz` metninde "Kanıt:" satırı yoksa araç reddeder.
Ek etiketler: `kosu-bekliyor` · `kaynak-bekliyor` · `bakan:<model>` · `mutabik` = Antigravity çözümü kabul etti, Claude kapatır · `karar:emre` = yalnız Emre
karar verebilir (yayın, silme, arşiv, kural, görünüş) ya da TUR_UST turda anlaşılamadı.

Etiketler: `son:claude` | `son:emre` = son sözü kim söyledi (site listede gösterir) ·
`oturum:<id>` = notun sahibi oturum (id = CLAUDE_CODE_SESSION_ID'nin ilk 6 hanesi,
kilit.py'nin `oturum-xxxxxx` adıyla aynı).
UHDE (Emre 16 Ekim 2026): not ARŞİVE KADAR sahibinde kalır — cevap yazmak bırakmaz. Sahipsiz
not (yeni, eski/hiç sahiplenilmemiş, Emre'nin sitede "sahipsiz bırak"tığı) kim yazmış olursa
olsun alınabilir. Güvenlik ağı: sahip SURE_SAAT (7 gün) boyunca ne etiket koydu ne Claude yorumu
yazdıysa düşmüş sayılır.
GitHub'da kilit olmadığı için iki oturum aynı anda alabilir — `al` etiketi koyduktan sonra
olay geçmişini okur, etiketi İLK koyan kazanır, kaybeden kendi etiketini siler.

Durumlar: acik · okundu · arastiriliyor · karar-bekliyor · cozuldu · dogru-bulundu
(js/gelistirici.js `DURUM` ile AYNI liste).

Yanıt metni Bash heredoc'uyla DEĞİL, `Write` ile dosyaya yazılıp `--dosya` ile
verilir (CLAUDE.md: kabuk_nobetci). Yanıtın başına "🤖 **Claude** — " eklenir;
site bu önekle yorumu Claude'unki diye mavi gösterir.

Okuma token'sız çalışır (depo açık; saatte 60 istek). Yazma token ister:
ortam değişkeni ATLAS_GH_TOKEN (ya da GITHUB_TOKEN) veya ~/.atlas_gh_token
dosyası. Token'ı Emre koyar.

Çıkış: 0 tamam · 1 hata (yanlış kullanım, GitHub reddetti) · 2 ölçülemedi (ağ / token yok).
"""
import argparse
import http.client
import json
import os
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

DEPO = "emrelic/osmanli-tarih-atlasi"
API = "https://api.github.com/repos/" + DEPO
ETIKET = "harita-notu"
DURUMLAR = ["acik", "okundu", "arastiriliyor", "karar-bekliyor", "cozuldu", "dogru-bulundu"]
SITE = "https://emrelic.github.io/osmanli-tarih-atlasi/"
ONEK = "🤖 **Claude** — "
SON = "son:"
YENI = "yeni:claude"   # Emre'nin okumadığı Claude mesajı (js/gelistirici.js aynı ad)
OTURUM = "oturum:"
GRUP_UST = 8        # bir grup oturumunda en çok not (Emre kararı, 21 Aralık 2026)
GRUP_BAGLAM_ESIK = 50   # oturum bağlamı bu yüzdeyi geçtiyse not PASLANMAZ (dağıtıcı get_usage ile bakar)
GRUP = "grup:"     # aynı işle ilgili notlar tek yürütücüde: `oturum:<id>` + `grup:<ad>` (POSTIT-YONETIMI.md)
SURE_SAAT = 7 * 24
UYKU_SAAT = 6       # sıra Claude'dayken not bu kadar saat hiç kımıldamadıysa sahip uyuyor: not alınabilir
AGY_ONEK = "[Antigravity — Emre adına] "
MUTABIK = "mutabik"
KARAR_EMRE = "karar:emre"
KOSU = "kosu-bekliyor"        # düzeltme hazır ama haritada ancak sonraki tam koşudan sonra görünür (Emre 27.12)
KAYNAK = "kaynak-bekliyor"    # kaynağı bu oturum açamadı; Chrome'lu kaynak okuyucu okuyacak
BAKAN = "bakan:"              # nota bakan modelin izi: bakan:opus | bakan:sonnet | bakan:antigravity
TUR_UST = 4         # Emre'nin son sözünden beri Antigravity bu kadar yazdı, mutabakat yoksa karar Emre'ye çıkar
KAPALI = ("cozuldu", "dogru-bulundu")
DENETCI = "denetci:"          # denetçi hükmü etiketi: denetci:dogru | denetci:yanlis | denetci:acilamadi
DENETCI_DOGRU = DENETCI + "dogru"
DENETCI_ONEK = "🔎 DENETÇİ"
HUKUMLER = {"dogru": "DOĞRU", "yanlis": "YANLIŞ", "acilamadi": "KAYNAK AÇILAMADI"}
MODEL_OPUS = "model:opus"   # motor/geometri notu: Sonnet oturumu almaz, sitede 🧠 Opus rozeti
BOS_YOK = 3          # `al`: alınacak not yok (hata değil)


class Olculemedi(Exception):
    pass


def token():
    t = os.environ.get("ATLAS_GH_TOKEN") or os.environ.get("GITHUB_TOKEN")
    if t:
        return t.strip()
    yol = os.path.join(os.path.expanduser("~"), ".atlas_gh_token")
    if os.path.exists(yol):
        with open(yol, encoding="utf-8") as f:
            return f.read().strip() or None
    return None


def gh(yol, yontem="GET", govde=None, yazma=False):
    t = token()
    if yazma and not t:
        raise Olculemedi("yazma için token yok: ATLAS_GH_TOKEN ya da ~/.atlas_gh_token")
    h = {"Accept": "application/vnd.github+json", "User-Agent": "atlas-not"}
    if t:
        h["Authorization"] = "Bearer " + t
    veri = None
    if govde is not None:
        veri = json.dumps(govde).encode("utf-8")
        h["Content-Type"] = "application/json"
    istek = urllib.request.Request(yol if yol.startswith("http") else API + yol,
                                   data=veri, headers=h, method=yontem)
    # Yarım inen yanıt (IncompleteRead) eskiden yakalanmıyordu ve bekleme betiğini öldürüyordu
    # (27.12.2026). Okuma yeniden denenir; yazma denenmez (yorum iki kez basılmasın).
    # Tek istisna: bağlantı hiç kurulamadıysa (URLError) istek gitmemiştir, yazma da yeniden denenir.
    try:
        for k in range(4):
            try:
                with urllib.request.urlopen(istek, timeout=30) as r:
                    ham = r.read().decode("utf-8")
                    return json.loads(ham) if ham else None
            except urllib.error.HTTPError:
                raise
            except (http.client.HTTPException, OSError, ValueError) as e:   # Python 3.9: socket.timeout yalnız OSError
                gitmedi = isinstance(e, urllib.error.URLError)
                if k == 3 or not (yontem == "GET" or gitmedi):
                    raise Olculemedi("ağ: %s" % (e.reason if gitmedi else "%r — yazma ulaşmış olabilir, önce oku" % e
                                                  if yontem != "GET" else repr(e)))
                time.sleep(2 * (k + 1))
    except urllib.error.HTTPError as e:
        metin = e.read().decode("utf-8", "replace")[:300]
        if e.code in (401, 403) and "rate limit" not in metin.lower():
            raise RuntimeError("GitHub %d (token yetkisi?): %s" % (e.code, metin))
        if e.code == 403:
            raise Olculemedi("GitHub istek sınırı: " + metin)
        raise RuntimeError("GitHub %d: %s" % (e.code, metin))


def coz(issue):
    m = re.search(r"<!--\s*atlas-not v1\s*([\s\S]*?)\s*-->", issue.get("body") or "")
    v = None
    if m:
        try:
            v = json.loads(m.group(1))
        except ValueError:
            v = None
    durum = "acik"
    for l in issue.get("labels") or []:
        ad = l["name"] if isinstance(l, dict) else l
        if ad.startswith("not:") and ad[4:] in DURUMLAR:
            durum = ad[4:]
    return v, durum


# ------------------------------------------------------------- POST-İT KUYRUĞU
def etiketler(issue):
    return [l["name"] if isinstance(l, dict) else l for l in issue.get("labels") or []]


def son_yazan(issue):
    """'claude' | 'emre' | None (eski not, `son-doldur` görmemiş). Yorumsuz not Emre'nindir."""
    for ad in etiketler(issue):
        if ad.startswith(SON):
            return ad[len(SON):]
    return "emre" if not issue.get("comments") else None


def sahip_etiketleri(issue):
    return [ad for ad in etiketler(issue) if ad.startswith(OTURUM)]


def grup_etiketleri(issue):
    return [ad for ad in etiketler(issue) if ad.startswith(GRUP)]


def grup_adi(ad):
    """Etiket güvenli ad: küçük harf, rakam, tire; en çok 40 karakter."""
    t = (ad or "").strip().lower()
    for k, v in (("ı", "i"), ("ş", "s"), ("ğ", "g"), ("ü", "u"), ("ö", "o"), ("ç", "c")):
        t = t.replace(k, v)
    t = re.sub(r"[^a-z0-9]+", "-", t).strip("-")[:40]
    if not t:
        raise ValueError("--grup adı boş/geçersiz")
    return t


def ben():
    sid = os.environ.get("CLAUDE_CODE_SESSION_ID") or os.environ.get("CLAUDE_SESSION_ID") or ""
    if not sid:
        raise ValueError("oturum kimliği yok (CLAUDE_CODE_SESSION_ID) — --kim ver")
    return sid[:6]


def kim_coz(a):
    k = getattr(a, "kim", None) or ben()
    return k[len("oturum-"):] if k.startswith("oturum-") else k


def etiket_sil(no, ad):
    try:
        gh("/issues/%d/labels/%s" % (no, urllib.parse.quote(ad, safe="")), "DELETE", yazma=True)
    except RuntimeError as e:
        if "GitHub 404" not in str(e):
            raise


def son_yaz(issue, kim):
    """`son:<kim>`; Claude yazdıysa `yeni:claude` da konur (Emre'ye okunmamış mesaj —
    site notun panelini açınca siler)."""
    no = issue["number"]
    gh("/issues/%d/labels" % no, "POST",
       {"labels": [SON + kim] + ([YENI] if kim == "claude" else [])}, yazma=True)
    for ad in etiketler(issue):
        if ad.startswith(SON) and ad != SON + kim:
            etiket_sil(no, ad)


def etiket_olaylari(no):
    """{etiket adı: (son 'labeled' olay id'si, zamanı)} — yalnız `oturum:` etiketleri."""
    cik, sayfa = {}, 1
    while True:                       # uzun yazışmada 100'den çok olay olur; ilk sayfa yetmez
        l = gh("/issues/%d/events?per_page=100&page=%d" % (no, sayfa)) or []
        for o in l:
            ad = (o.get("label") or {}).get("name", "")
            if o.get("event") == "labeled" and ad.startswith(OTURUM):
                cik[ad] = (o["id"], o["created_at"])
        if len(l) < 100:
            return cik
        sayfa += 1


def yorumlar_hepsi(no):
    cik, sayfa = [], 1
    while True:
        l = gh("/issues/%d/comments?per_page=100&page=%d" % (no, sayfa)) or []
        cik += l
        if len(l) < 100:
            return cik
        sayfa += 1


def yazan(govde):
    """Yorumu kim yazdı: claude | antigravity | denetci | emre (hepsi aynı GitHub hesabından yazar)."""
    b = (govde or "").lstrip()
    if b.startswith(DENETCI_ONEK):
        return "denetci"
    if re.match(r"(🤖|\*\*Claude)", b):
        return "claude"
    if re.match(r"\[Antigravity|\*\*Önerilen grup", b):
        return "antigravity"
    return "emre"


def denetci_sessiz(govde):
    """DOĞRU / AÇILAMADI hükmü sahibi uyandırmaz (cevap beklemez); YANLIŞ uyandırır."""
    return yazan(govde) == "denetci" and "\nHüküm: " + HUKUMLER["yanlis"] not in (govde or "")


def kimde(issue):
    """Not kimi bekliyor: 'bitti' | 'emre' | 'claude' | 'antigravity' — yalnız etiketlerden."""
    et, durum = etiketler(issue), coz(issue)[1]
    son = son_yazan(issue)
    if KAYNAK in et:
        return "kaynak"
    onayli = MUTABIK in et or (DENETCI_DOGRU in et and KARAR_EMRE not in et)
    if son == "claude" and onayli and durum in KAPALI:
        if KOSU in et:
            return "kosu"
        return "bitti"                # Emre sitede arşivler
    if son == "claude" and KARAR_EMRE in et:
        return "emre"
    return "antigravity" if son == "claude" else "claude"


def uyuyor(issue):
    """Sıra Claude'da ama UYKU_SAAT boyunca notta hiçbir hareket yok: sahip oturum ölmüş/uyuyor."""
    import datetime
    if kimde(issue) != "claude" or not issue.get("updated_at"):
        return False
    t = datetime.datetime.strptime(issue["updated_at"], "%Y-%m-%dT%H:%M:%SZ")
    simdi = datetime.datetime.now(datetime.timezone.utc).replace(tzinfo=None)
    return (simdi - t).total_seconds() > UYKU_SAAT * 3600


def bayat(zaman):
    import datetime
    t = datetime.datetime.strptime(zaman, "%Y-%m-%dT%H:%M:%SZ").replace(tzinfo=datetime.timezone.utc)
    return (datetime.datetime.now(datetime.timezone.utc) - t).total_seconds() > SURE_SAAT * 3600


def son_claude_yorumu(no):
    """Notun son Claude yorumunun zamanı (yoksa '') — sahibin hâlâ çalıştığının izi."""
    zaman = ""
    for c in gh("/issues/%d/comments?per_page=100" % no) or []:
        if re.match(r"^\s*(🤖|\*\*Claude)", c.get("body") or ""):
            zaman = c["created_at"]
    return zaman


def alinabilir_mi(issue, kim, zorla=False, model=None):
    """(evet/hayır, gerekçe). UHDE: sahipsiz not her zaman alınabilir (son yazan kim olursa
    olsun); sahipli not sahibinde kalır, sahip 7 gündür sessizse düşmüş sayılır.
    zorla: Emre "/postit N zorla" dedi — canlı sahipten devral.
    model: oturumun modeli; `model:opus` etiketli notu Opus olmayan oturum almaz."""
    if model and model != "opus" and MODEL_OPUS in etiketler(issue):
        return False, "Opus ister (%s)" % MODEL_OPUS
    sahipler = [s for s in sahip_etiketleri(issue) if s != OTURUM + kim]
    if not sahipler:
        return True, ""
    if uyuyor(issue):
        return True, "%d saattir uyuyan sahip düşürülecek: %s" % (UYKU_SAAT, ", ".join(sahipler))
    if zorla:
        return True, "Emre'nin isteğiyle devralınıyor: " + ", ".join(sahipler)
    ol = etiket_olaylari(issue["number"])
    yorum = son_claude_yorumu(issue["number"])
    canli = [s for s in sahipler if s not in ol or not bayat(max(ol[s][1], yorum))]
    if canli:
        return False, "başka oturumda: " + ", ".join(canli)
    return True, "7 gündür sessiz sahip düşürülecek: " + ", ".join(sahipler)


def almaya_calis(issue, kim):
    """Etiketi koy, olay geçmişinden kazananı oku. Kazandıysa True."""
    no, ben_et = issue["number"], OTURUM + kim
    for s in sahip_etiketleri(issue):
        if s != ben_et:
            etiket_sil(no, s)               # alinabilir_mi bayat dedi
            for g in grup_etiketleri(issue):  # düşen sahibin grubu da düşer
                etiket_sil(no, g)
    gh("/issues/%d/labels" % no, "POST", {"labels": [ben_et]}, yazma=True)
    simdi = set(sahip_etiketleri(gh("/issues/%d" % no)))
    ol = etiket_olaylari(no)
    adaylar = sorted((ol.get(s, (float("inf"), ""))[0], s) for s in simdi)
    if adaylar and adaylar[0][1] == ben_et:
        return True
    etiket_sil(no, ben_et)
    return False


def notlar(hepsi=False):
    cik, sayfa = [], 1
    while True:
        l = gh("/issues?labels=%s&state=%s&per_page=30&page=%d"
               % (ETIKET, "all" if hepsi else "open", sayfa))
        cik += [i for i in l if "pull_request" not in i]
        if len(l) < 30:               # küçük sayfa: ~1 MB'lık tek yanıt ağda yarım iniyordu
            return cik
        sayfa += 1


def bolgeler(v):
    """Notun harita bölgeleri — İKİ BİÇİM (js/gelistirici.js `bolgeler()` ile AYNI):
    v1 tek bölge: hedef.geo + bolge · v2 çok bölge (surum 2): hedef.bolgeler[] +
    bolgeler[] (bağlam `no` ile eşleşir). Döner: [{no, sekil, geo, baglam, ...}]."""
    v = v or {}
    h = v.get("hedef") or {}
    if h.get("tur") != "harita":
        return []

    def gecerli(g):
        return isinstance(g, list) and len(g) > 2

    if isinstance(h.get("bolgeler"), list):
        bg = v.get("bolgeler") if isinstance(v.get("bolgeler"), list) else []
        cik = []
        for i, b in enumerate(x for x in h["bolgeler"] if isinstance(x, dict) and gecerli(x.get("geo"))):
            no = b.get("no") or i + 1
            bag = next((x for x in bg if isinstance(x, dict) and x.get("no") == no), None)
            if bag is None and i < len(bg):
                bag = bg[i]
            cik.append(dict(b, no=no, baglam=bag))
        return cik
    if gecerli(h.get("geo")):
        return [dict(h, no=1, baglam=v.get("bolge"))]
    return []


def cok_bolgeli(v):
    return isinstance(((v or {}).get("hedef") or {}).get("bolgeler"), list)


def hedef_yazi(v):
    h = (v or {}).get("hedef") or {}
    if h.get("tur") == "harita":
        if cok_bolgeli(v):
            rs = bolgeler(v)
            return "harita (%d bölge: %s)" % (len(rs), ", ".join(str(r.get("sekil")) for r in rs))
        return "harita (%s)" % h.get("sekil")
    if h.get("tur") == "madde":
        return "madde: %s" % h.get("b")
    if h.get("tur") == "oge":
        return "öğe: %s" % (h.get("metin") or h.get("secici"))
    return "?"


def k_liste(a):
    l = notlar(a.hepsi)
    satir = []
    for i in l:
        v, d = coz(i)
        if a.durum and d != a.durum:
            continue
        hukum = ",".join(x[len(DENETCI):] for x in etiketler(i) if x.startswith(DENETCI))
        if a.denetlenmemis and (d not in KAPALI or hukum or MUTABIK in etiketler(i)):
            continue
        sahip = ",".join(s[len(OTURUM):] for s in sahip_etiketleri(i)) or "-"
        g = ",".join(x[len(GRUP):] for x in grup_etiketleri(i))
        satir.append((v.get("gun") if v else "?", i["number"], d, i["state"],
                      i.get("comments", 0), son_yazan(i) or "?", sahip + (" grup:" + g if g else ""),
                      hedef_yazi(v), i["title"], " denetçi:" + hukum if hukum else ""))
    satir.sort()
    for gun, no, d, st, yc, son, sahip, hd, bas, hk in satir:
        print("#%-4d %-10s %-14s %s yorum:%d son:%-6s oturum:%s%s  %s  ·  %s" %
              (no, gun, d, "" if st == "open" else "[ARŞİV]", yc, son, sahip, hk, hd, bas))
    print("— %d not" % len(satir))


def baglam_bas(v):
    """Makine okur bağlam. v1 (tek bölge): eski çıktının AYNISI. v2: her bölge
    numarasıyla — şekli, bağlam JSON'u, geo halkası."""
    if cok_bolgeli(v):
        rs = bolgeler(v)
        print("\n[%d bölge — tek not, tek post-it]" % len(rs))
        for r in rs:
            ek = (" · r ≈ %s km" % r["yaricap_km"]) if r.get("yaricap_km") else ""
            print("\n[bölge %s · %s%s]" % (r["no"], r.get("sekil"), ek))
            if r.get("baglam"):
                bag = {k: x for k, x in r["baglam"].items() if k != "no"}
                print("[bağlam JSON — bölge %s]" % r["no"])
                print(json.dumps(bag, ensure_ascii=False, indent=1))
            else:
                print("[bağlam JSON — bölge %s] YOK" % r["no"])
            print("[geo halkası — bölge %s]" % r["no"], json.dumps(r["geo"]))
        return
    if v and v.get("bolge"):
        print("\n[bağlam JSON — bolge]")
        print(json.dumps(v["bolge"], ensure_ascii=False, indent=1))
    if v and v.get("hedef", {}).get("tur") == "harita":
        print("\n[geo halkası]", json.dumps(v["hedef"]["geo"]))


def k_oku(a):
    i = gh("/issues/%d" % a.no)
    v, d = coz(i)
    print("#%d · %s · durum: %s · %s" % (i["number"], i["title"], d, i["state"]))
    print(i["html_url"])
    print("sitede: %s?gelistirici=1&not=%d" % (SITE, i["number"]))
    print()
    print((i.get("body") or "").split("<!--")[0].rstrip())
    baglam_bas(v)
    for c in gh("/issues/%d/comments?per_page=100" % a.no):
        print("\n--- %s · %s" % (c["user"]["login"], c["created_at"]))
        print(c["body"])


def durum_yaz(no, yeni):
    if yeni not in DURUMLAR:
        raise ValueError("durum şunlardan biri olmalı: " + ", ".join(DURUMLAR))
    if not token():
        raise Olculemedi("yazma için token yok: ATLAS_GH_TOKEN ya da ~/.atlas_gh_token")
    i = gh("/issues/%d" % no)
    eski = coz(i)[1]
    etiketler = [l["name"] for l in i.get("labels") or [] if not l["name"].startswith("not:")]
    if yeni not in KAPALI:            # çözüm açıldı: DOĞRU hükmü düşer
        etiketler = [x for x in etiketler if x != DENETCI_DOGRU]
    elif eski not in KAPALI:          # yeniden çözüldü: eski hüküm bayat, yeniden denetlenir
        etiketler = [x for x in etiketler if not x.startswith(DENETCI)]
    etiketler.append("not:" + yeni)
    gh("/issues/%d/labels" % no, "PUT", {"labels": etiketler}, yazma=True)


def kanit_iste(metin):
    """İki yapay zekânın anlaşması kanıt değildir (Emre 27.12): çözüm ya da mutabakat yazan yorum dayanağını gösterir."""
    if not re.search(r"(?im)^[\W_]*Kanıt\s*:[\s*_]*\S.{14,}", metin):
        raise ValueError("'Kanıt:' satırı yok. Biçim: `Kanıt: <yazar, eser, sayfa ya da URL> — \"<kısa alıntı>\"` "
                         "ya da `Kanıt: ölçüm — <komut> → <sonuç>`. Kaynağı açamadıysan: not.py kaynak N --istek \"...\"")


def k_kaynak(a):
    """Kaynağı açamayan oturum isteğini yazar; not, okuyucu cevap verene kadar kimsenin sırasını tutmaz."""
    gh("/issues/%d/comments" % a.no, "POST", {"body": ONEK + "**KAYNAK İSTEĞİ:** " + a.istek.strip()}, yazma=True)
    gh("/issues/%d/labels" % a.no, "POST", {"labels": [KAYNAK]}, yazma=True)
    print("#%d kaynak bekliyor" % a.no)


def k_kaynak_sira(a):
    while True:
        try:
            l = [i for i in notlar() if KAYNAK in etiketler(i)]
            for i in l:
                ist = [c["body"] for c in yorumlar_hepsi(i["number"]) if "KAYNAK İSTEĞİ:" in (c.get("body") or "")]
                print("#%d %s\n    %s" % (i["number"], (i.get("title") or "")[:80],
                                          " ".join((ist[-1] if ist else "istek yazılmamış").split())[:500]))
            if l or not a.bekle:
                return 0 if l else BOS_YOK
        except (Olculemedi, RuntimeError) as e:
            if not a.bekle:
                raise
            print("geçici hata, sürüyor: %s" % e, file=sys.stderr)
        sys.stdout.flush()
        time.sleep(180)


def k_kaynak_yanit(a):
    """Okuyucunun cevabı: ne okundu, sayfa, KISA alıntı. Sıra Claude'a döner (yorum son:emre gibi uyandırır)."""
    with open(a.dosya, encoding="utf-8") as f:
        metin = f.read().strip()
    kanit_iste(metin)
    i = gh("/issues/%d" % a.no)
    gh("/issues/%d/comments" % a.no, "POST", {"body": ONEK + "**KAYNAK OKUNDU:** " + metin}, yazma=True)
    etiket_sil(a.no, KAYNAK)
    son_yaz(i, "emre")
    print("#%d kaynak cevabı yazıldı" % a.no)


def k_yanit(a):
    with open(a.dosya, encoding="utf-8") as f:
        metin = f.read().strip()
    if not metin:
        raise ValueError("yanıt dosyası boş")
    metin = re.sub(r"^\s*🤖\s*\*\*Claude\*\*\s*—\s*", "", metin)   # önek iki kez basılmasın
    if a.durum in KAPALI:
        kanit_iste(metin)
    if a.kosu_bekliyor:
        metin += "\n\n🗺️ **KOŞU BEKLİYOR:** düzeltme veride hazır; haritada ancak sonraki tam koşudan sonra görünür. " \
                 "Koşudan sonra haritada bakılmadan arşivlenmez."
    c = gh("/issues/%d/comments" % a.no, "POST", {"body": ONEK + metin}, yazma=True)
    print("yazıldı:", c["html_url"])
    if a.durum:
        durum_yaz(a.no, a.durum)
        print("durum:", a.durum)
    i = gh("/issues/%d" % a.no)
    son_yaz(i, "claude")
    if KARAR_EMRE in etiketler(i) and son_yazan(i) != "claude":
        etiket_sil(a.no, KARAR_EMRE)      # Emre cevap vermişti; yeni tur başlıyor
    if a.emre_karari:
        gh("/issues/%d/labels" % a.no, "POST", {"labels": [KARAR_EMRE]}, yazma=True)
    if a.kosu_bekliyor:
        gh("/issues/%d/labels" % a.no, "POST", {"labels": [KOSU]}, yazma=True)
    if MUTABIK in etiketler(i) and coz(i)[1] not in KAPALI:
        etiket_sil(a.no, MUTABIK)         # çözüm değişti: Antigravity yeniden baksın
    if a.birak:
        k_birak(a)


def k_agy_yanit(a):
    """Antigravity'nin Emre adına yorumu. `son:emre` → sıra Claude'a geçer, sahibin betiği uyanır.
    --emre-karari: sıra Claude'a GEÇMEZ, not Emre'yi bekler."""
    with open(a.dosya, encoding="utf-8") as f:
        metin = f.read().strip()
    if not metin:
        raise ValueError("yanıt dosyası boş")
    if a.mutabik:
        kanit_iste(metin)
    i = gh("/issues/%d" % a.no)
    if i.get("state") != "open":
        raise ValueError("#%d kapalı" % a.no)
    if kimde(i) != "antigravity":
        raise ValueError("#%d sırası Antigravity'de değil (%s bekleniyor)" % (a.no, kimde(i)))
    tur = 1
    for c in reversed(yorumlar_hepsi(a.no)):
        k = yazan(c.get("body"))
        if k == "emre":
            break
        tur += k == "antigravity"
    metin = re.sub(r"^\s*\[Antigravity[^\]]*\]\s*", "", metin)
    emre = a.emre_karari or (tur >= TUR_UST and not a.mutabik)
    c = gh("/issues/%d/comments" % a.no, "POST", {"body": AGY_ONEK + metin}, yazma=True)
    print("yazıldı:", c["html_url"], "· tur %d" % tur)
    if emre:
        gh("/issues/%d/labels" % a.no, "POST", {"labels": [KARAR_EMRE]}, yazma=True)
        print("karar Emre'ye çıktı" + ("" if a.emre_karari else " (%d turda anlaşılamadı)" % tur))
        return
    if a.mutabik:
        gh("/issues/%d/labels" % a.no, "POST", {"labels": [MUTABIK]}, yazma=True)
    son_yaz(i, "emre")


def k_denetci_hukum(a):
    """Denetçi yalnız hüküm verir: yorum + denetci: etiketi. karar:emre, sahiplik ve arşive dokunmaz."""
    with open(a.dosya, encoding="utf-8") as f:
        metin = f.read().strip()
    if not re.search(r"(?im)^[\W_]*Kaynak\s*:[\s*_]*\w", metin):
        raise ValueError("hüküm metninde 'Kaynak:' satırı yok (açılan ya da açılamayan kaynağı yaz)")
    ad, model = a.denetci.strip(), a.model.strip()
    if not ad or not model:
        raise ValueError("--denetci ve --model boş olamaz")
    # kendi notuna hüküm yok: ortam kimliği, --kim ve --denetci adı sahiple karşılaştırılır
    sid = os.environ.get("CLAUDE_CODE_SESSION_ID") or os.environ.get("CLAUDE_SESSION_ID") or ""
    if not (a.kim or sid):
        raise ValueError("oturum kimliği yok (CLAUDE_CODE_SESSION_ID) — --kim ver")
    kimlikler = {sid[:6].lower(), kim_coz(a).lower(), ad.lower()} - {""}
    i = gh("/issues/%d" % a.no)
    if i.get("state") != "open":
        raise ValueError("#%d arşivde; denetçi arşive dokunmaz" % a.no)
    for s in sahip_etiketleri(i):
        o = s[len(OTURUM):].lower()
        if o in kimlikler or re.search(r"\boturum[-:]%s\b" % re.escape(o), ad.lower()):
            raise ValueError("#%d sahibi (%s) kendi notuna hüküm veremez" % (a.no, s))
    durum, et = coz(i)[1], etiketler(i)
    if durum not in KAPALI:
        raise ValueError("#%d çözülmüş değil (durum: %s); denetlenecek evren: %s" % (a.no, durum, ", ".join(KAPALI)))
    govde = "%s (%s, %s)\nHüküm: %s\n\n%s" % (DENETCI_ONEK, ad, model, HUKUMLER[a.hukum], metin)
    yeni = DENETCI + a.hukum
    ekle, sil = [yeni], [x for x in et if x.startswith(DENETCI) and x != yeni]
    yeni_durum = None
    if a.hukum == "yanlis":           # not yazana döner
        yeni_durum = "arastiriliyor"
        # sıra yazana: Antigravity'nin elindeki not ona (son:claude), ötekiler Claude'a (son:emre)
        son = SON + ("claude" if any(s.startswith(OTURUM + AGY) for s in sahip_etiketleri(i)) else "emre")
        ekle += [son, "not:" + yeni_durum]
        sil += [x for x in et if x in ["not:" + d for d in KAPALI] or x == MUTABIK
                or (x.startswith(SON) and x != son)]
    if a.kuru:
        print("KURU — #%d'e yazılmadı.\n--- yorum ---\n%s\n--- etiket ---" % (a.no, govde))
        print("eklenecek:", ", ".join(x for x in ekle if x not in et) or "-")
        print("silinecek:", ", ".join(sil) or "-")
        print("durum:", "%s -> %s" % (durum, yeni_durum) if yeni_durum else durum + " (değişmez)")
        return
    c = gh("/issues/%d/comments" % a.no, "POST", {"body": govde}, yazma=True)
    print("yazıldı:", c["html_url"])
    if yeni_durum:
        durum_yaz(a.no, yeni_durum)   # not:* etiketini bu değiştirir
    gh("/issues/%d/labels" % a.no, "POST", {"labels": [x for x in ekle if not x.startswith("not:")]}, yazma=True)
    for x in sil:
        # durum_yaz not:* ve denetci:dogru'yu zaten düşürdü; 404 etiket_sil'de yutulur
        if not x.startswith("not:"):
            etiket_sil(a.no, x)
    print("#%d %s" % (a.no, yeni))


AGY = "agy"      # Antigravity'nin sahiplik kimliği: `oturum:agy` (Mac); kendi Antigravity'si olan makinede `oturum:agy-<ad>`
# Kendi döngüsünü kendi yürüten makineler (Emre 27.12: "her bilgisayar kendi açtığını kendi çözsün"). Bu makinelerin
# `gezi:<ad>` notlarını başka makinenin yürütücüsü ve Antigravity'si almaz. Makine eklenince ad buraya yazılır.
AYRIK_MAKINELER = ("havva", "umit", "kasa", "emrelic")
# Yalnız not açan, çözmeyen makine → notlarını çözen makine (Emre 28.12: "lab sadece postit oluştursun, çözmesini diğerleri yapsın").
COZEN = {"lab": "emrelic"}


def makine_alani(i, makine=None):
    """Bu not bu makinenin alanında mı? Ayrık makine yalnız kendi gezi notlarına, ötekiler ayrık olmayan notlara bakar."""
    ad = (makine or "").strip().lower()
    e = etiketler(i)
    if ad in AYRIK_MAKINELER:
        return any("gezi:" + m in e for m in [ad] + [a for a, c in COZEN.items() if c == ad])
    return not any("gezi:" + m in e for m in AYRIK_MAKINELER + tuple(COZEN))


def agy_kimligi(makine=None):
    ad = (makine or "").strip().lower()
    return AGY + "-" + ad if ad in AYRIK_MAKINELER else AGY


def k_agy_al(a):
    """Antigravity ÇÖZMEK için not alır (Emre 27.12): aynı anda 1 not; yalnız sırası Claude'da olan sahipsiz not."""
    hepsi = notlar()
    kimlik = agy_kimligi(a.makine)
    benim = [i for i in hepsi if OTURUM + kimlik in sahip_etiketleri(i)]
    if benim:
        no = benim[0]["number"]
        print("Elinde zaten #%d var: önce onu `agy-coz` ile teslim et." % no)
        return k_oku(argparse.Namespace(no=no))
    aday = [gh("/issues/%d" % a.no)] if a.no else sahip_sirasi([i for i in hepsi if sahip_ister(i)])
    for i in aday:
        if not makine_alani(i, a.makine):
            if a.no:
                print("#%d başka makinenin alanında." % i["number"])
            continue
        if kimde(i) != "claude" or (sahip_etiketleri(i) and not uyuyor(i)):
            print("#%d alınamaz (sahipli ya da sırası başkasında)." % i["number"])
            continue
        if almaya_calis(i, kimlik):
            gh("/issues/%d/labels" % i["number"], "POST", {"labels": [BAKAN + "antigravity"]}, yazma=True)
            print("ALINDI #%d · oturum:%s\n" % (i["number"], kimlik))
            return k_oku(argparse.Namespace(no=i["number"]))
    print("Alınacak not yok.")
    return BOS_YOK


def k_agy_coz(a):
    """Antigravity'nin ÇÖZÜM teslimi: yorum yazar, sahipliği bırakır, sırayı Claude'a verir (Claude denetler)."""
    with open(a.dosya, encoding="utf-8") as f:
        metin = f.read().strip()
    if not metin:
        raise ValueError("yanıt dosyası boş")
    kanit_iste(metin)
    i = gh("/issues/%d" % a.no)
    kimlik = agy_kimligi(a.makine)
    if OTURUM + kimlik not in sahip_etiketleri(i):
        raise ValueError("#%d sende değil; önce `agy-al`" % a.no)
    c = gh("/issues/%d/comments" % a.no, "POST", {"body": AGY_ONEK + "ÇÖZÜM (Claude denetlesin): " + metin}, yazma=True)
    print("yazıldı:", c["html_url"])
    etiket_sil(a.no, MUTABIK)
    for x in etiketler(i):
        if x.startswith(DENETCI):
            etiket_sil(a.no, x)       # yeni çözüm: eski denetçi hükmü bayat
    son_yaz(i, "emre")
    etiket_sil(a.no, OTURUM + kimlik)


def k_agy_sira(a):
    while True:
        try:
            l = sorted((i for i in notlar() if kimde(i) == "antigravity" and makine_alani(i, a.makine)),
                       key=lambda i: i.get("updated_at") or "")
            if l:
                for i in l:
                    print("#%d %s · %s" % (i["number"], coz(i)[1], (i.get("title") or "")[:80]))
                return 0
            if not a.bekle:
                print("Antigravity'nin sırasında not yok.")
                return BOS_YOK
        except (Olculemedi, RuntimeError) as e:
            if not a.bekle:
                raise
            print("geçici hata, sürüyor: %s" % e, file=sys.stderr)
        sys.stdout.flush()
        time.sleep(max(60, a.aralik))


def sahip_ister(i, model=None):
    """Bitmemiş, Emre'yi beklemeyen ve sahibi olmayan (ya da sahibi uyuyan) not."""
    if kimde(i) not in ("claude", "antigravity") or (model and model != "opus" and MODEL_OPUS in etiketler(i)):
        return False
    return not sahip_etiketleri(i) or uyuyor(i)


def sahip_sirasi(l):
    """Önce cevap bekleyen (sıra Claude'da), sonra yalnız sahipsiz kalan; içinde en eski numara."""
    return sorted(l, key=lambda i: (kimde(i) != "claude", i["number"]))


def k_zincir(a):
    k = {"claude": [], "antigravity": [], "kaynak": [], "emre": [], "kosu": [], "bitti": []}
    sahipsiz, uyuyan = [], []
    for i in notlar():
        k[kimde(i)].append(i)
        if kimde(i) in ("claude", "antigravity"):
            if not sahip_etiketleri(i):
                sahipsiz.append(i["number"])
            elif uyuyor(i):
                uyuyan.append(i["number"])
    ad = {"claude": "Claude'u bekliyor", "antigravity": "Antigravity'yi bekliyor",
          "emre": "Emre'yi bekliyor", "kaynak": "Kaynak okunmasını bekliyor", "kosu": "Koşu bekliyor (haritada)", "bitti": "Bitti, arşiv bekliyor"}
    for x, l in k.items():
        en = min((i.get("updated_at") or "" for i in l), default="-")
        print("%-26s %3d · en eski hareket %s · %s" % (ad[x], len(l), en,
              " ".join("#%d" % i["number"] for i in sorted(l, key=lambda i: i["number"]))))
    print("Sahipsiz %d: %s" % (len(sahipsiz), " ".join("#%d" % n for n in sahipsiz)))
    print("Sahibi uyuyan %d: %s" % (len(uyuyan), " ".join("#%d" % n for n in uyuyan)))


SIKISIK_UST = 2     # donanım sıkışıkken bir yürütücünün birlikte taşıdığı en çok not (olağanda GRUP_UST)


def donanim_sikisik():
    """Emre 27.12: "donanım kaldırmazsa sahiplendirmeyi yavaşlat". Yalnız macOS ölçülür; ölçülemezse False."""
    if sys.platform != "darwin":
        return False
    import subprocess
    try:
        bos = int(re.search(r"(\d+)%", subprocess.run(["memory_pressure", "-Q"], capture_output=True, text=True,
                                                     timeout=20).stdout).group(1))
        t = subprocess.run(["sysctl", "-n", "vm.swapusage"], capture_output=True, text=True, timeout=20).stdout
        top, kul = (float(re.search(k + r" = ([\d.]+)M", t).group(1)) for k in ("total", "used"))
    except (OSError, AttributeError, subprocess.SubprocessError):
        return False
    return bos < 20 or (bos < 45 and top > 0 and kul / top > 0.8)


def k_is_bekle(a):
    """YÜRÜTÜCÜ BEKLEMESİ: yeni oturum açılamasa da zincir yürür — açık yürütücü işi kendi alır.
    Bir sorguda iki şeye bakar: kendi notlarımdan sırası Claude'da olan · yer varsa alınacak not.
    Çıkış 0 iş var · 3 `--bir-kez`te iş yok."""
    kim = kim_coz(a)
    while True:
        try:
            hepsi = notlar()
            benim = [i for i in hepsi if OTURUM + kim in sahip_etiketleri(i)]
            cevap = [i for i in benim if kimde(i) == "claude"]
            canli = cevap      # sınır yalnız sırası Claude'da olanı sayar
            for i in cevap:
                et = etiketler(i)
                ek = (" [mutabik: uygula, kapat]" if MUTABIK in et else
                      " [denetçi DOĞRU: kapat]" if DENETCI_DOGRU in et else
                      " [denetçi YANLIŞ: düzelt]" if DENETCI + "yanlis" in et else "")
                print("CEVAP #%d%s · %s" % (i["number"], ek,
                                            (i.get("title") or "")[:70]))
            yeni = []
            ust = SIKISIK_UST if donanim_sikisik() else GRUP_UST
            if not a.yalniz_cevap and len(canli) < ust:
                yeni = [i for i in sahip_sirasi([i for i in hepsi if sahip_ister(i, a.model) and makine_alani(i, a.makine)])
                        if i not in benim]
                if a.makine:     # önce bu makinenin açtığı gezi notları; bitince ötekiler (sıralama kararlı)
                    benim_gezi = "gezi:" + a.makine.lower()
                    yeni.sort(key=lambda i: benim_gezi not in etiketler(i))
                    if a.yalniz_makine:
                        yeni = [i for i in yeni if benim_gezi in etiketler(i)]
            for i in yeni[:ust - len(canli)]:
                print("YENI #%d%s · %s" % (i["number"], " (sahibi uyuyor)" if sahip_etiketleri(i) else "",
                                           (i.get("title") or "")[:70]))
            if cevap or yeni:
                return 0
            if a.bir_kez:
                print("İş yok. Canlı notum: %d" % len(canli))
                return BOS_YOK
        except (Olculemedi, RuntimeError) as e:
            if a.bir_kez:
                raise
            print("geçici hata, sürüyor: %s" % e, file=sys.stderr)
        sys.stdout.flush()
        time.sleep(max(60, a.aralik))


def ad_hatirlat(no, devam=False):
    """Oturum adı unutulmasın: model kapısından ÖNCE adlandırılır (SKILL.md)."""
    if devam:
        print("\n>>> ADLANDIRMA: oturum adı '#%d …' ile başlamıyorsa şimdi düzelt "
              "(set_session_title, session_id \"self\")." % no)
    else:
        print("\n>>> ŞİMDİ ADLANDIR (model kapısından önce): set_session_title · "
              "session_id \"self\" · title \"#%d <yer/konu> <yıl> — <iş>\" (≤ 50 kar.). "
              "Araç yüklü değilse önce ToolSearch select:mcp__ccd_session_mgmt__set_session_title." % no)


def k_al(a):
    kim = kim_coz(a)
    grup = GRUP + grup_adi(a.grup) if a.grup else None
    if a.grup and not a.no:
        raise ValueError("--grup yalnız `al <no> --grup <ad>` ile kullanılır")
    if a.no:
        # Grup dışı: 1 oturum = 1 not. Grup (--grup): yalnız AYNI gruptaki notlar birlikte alınır.
        digerleri = [i for i in notlar()
                     if OTURUM + kim in sahip_etiketleri(i) and i["number"] != a.no]
        if a.havuz:                   # yürütücü havuzu: ayrı konular da alınır; biten ve Emre'yi bekleyen sayılmaz
            digerleri = [i for i in digerleri if kimde(i) == "claude" and i["number"] != a.no]
            if len(digerleri) >= GRUP_UST:
                print("Havuz dolu: %d canlı not (üst sınır %d)." % (len(digerleri), GRUP_UST))
                return BOS_YOK
        elif digerleri and not (grup and all(grup in etiketler(i) for i in digerleri)):
            d0 = digerleri[0]["number"]
            if grup:
                print("Bu oturumun #%d notu başka grupta/grupsuz — farklı grup alınmaz (yeni oturum aç)." % d0)
            else:
                print("Bu oturumun zaten notu var: #%d — ikinci not alınmaz (yeni oturum aç; "
                      "aynı işse: al %d --grup <ad>)." % (d0, a.no))
            return BOS_YOK
        if grup and len(digerleri) >= GRUP_UST and not any(i["number"] == a.no for i in digerleri):
            print("Grup dolu: %d not (üst sınır %d) — yeni oturum aç." % (len(digerleri) + 1, GRUP_UST))
            return BOS_YOK
        adaylar = [gh("/issues/%d" % a.no)]
    else:
        adaylar = notlar()
        # Bu oturumun zaten bir notu varsa "/postit" = devam: o notu bas, yenisini alma.
        benim = [i for i in adaylar if OTURUM + kim in sahip_etiketleri(i)]
        if benim:
            i = min(benim, key=lambda x: x["number"])
            if len(benim) > 1:
                print("GRUP NOTLARI (oturum:%s): %s" % (kim, ", ".join(
                    "#%d" % x["number"] for x in sorted(benim, key=lambda x: x["number"]))))
            print("#%d bu oturumun notu (oturum:%s) — devam\n" % (i["number"], kim))
            r = k_oku(argparse.Namespace(no=i["number"]))
            ad_hatirlat(i["number"], devam=True)
            return r
        adaylar = [i for i in adaylar if kimde(i) in ("claude", "antigravity")]
        # Sıra: sahipsizler önce (sahipliler yalnız 7 gün sessizse alınır); içinde Emre'nin
        # yazdıkları (son:emre) önce, sonra eski notlar; en eski önce.
        adaylar = sorted(adaylar, key=lambda i: (bool(sahip_etiketleri(i)),
                                                 son_yazan(i) != "emre", i["number"]))
    for i in adaylar:
        if OTURUM + kim in sahip_etiketleri(i):
            if grup and grup not in etiketler(i):
                gh("/issues/%d/labels" % i["number"], "POST", {"labels": [grup]}, yazma=True)
            print("#%d zaten bu oturumda (oturum:%s) — devam\n" % (i["number"], kim))
            r = k_oku(argparse.Namespace(no=i["number"]))
            ad_hatirlat(i["number"], devam=True)
            return r
        evet, neden = alinabilir_mi(i, kim, zorla=a.zorla and bool(a.no), model=a.model)
        if not evet:
            if a.no:
                print("#%d alınamadı: %s" % (i["number"], neden))
                return BOS_YOK
            continue
        if almaya_calis(i, kim):
            if grup:
                gh("/issues/%d/labels" % i["number"], "POST", {"labels": [grup]}, yazma=True)
            if a.model:
                gh("/issues/%d/labels" % i["number"], "POST", {"labels": [BAKAN + a.model]}, yazma=True)
            print("ALINDI #%d · oturum:%s%s%s\n" % (i["number"], kim, (" · " + grup) if grup else "",
                                                  (" · " + neden) if neden else ""))
            if grup:
                print(">>> GRUP SINIRI: en çok %d not; bağlamın %%%d'ini geçtiysen yeni not alma — "
                      "dağıtıcıya bildir (yeni oturum açılır)." % (GRUP_UST, GRUP_BAGLAM_ESIK))
            r = k_oku(argparse.Namespace(no=i["number"]))
            ad_hatirlat(i["number"])
            return r
        print("#%d yarışı kaybedildi, sıradakine geçiliyor" % i["number"], file=sys.stderr)
    print("Alınacak not yok (hepsi başka oturumlarda).")
    return BOS_YOK


def k_birak(a):
    etiket_sil(a.no, OTURUM + kim_coz(a))
    for g in grup_etiketleri(gh("/issues/%d" % a.no)):
        etiket_sil(a.no, g)
    print("#%d bırakıldı" % a.no)


def k_opus(a):
    """Sonnet oturumu motor/geometri notu aldıysa: işe girişmeden işaretle ve bırak.
    `--dosya` verilirse o ana kadarki bulgu yorum olarak yazılır ama `son:` DEĞİŞMEZ →
    not Opus oturumu için alınabilir kalır, Opus bulguyu yazışmada okur."""
    if a.dosya:
        with open(a.dosya, encoding="utf-8") as f:
            metin = f.read().strip()
        if metin:
            gh("/issues/%d/comments" % a.no, "POST",
               {"body": ONEK + "(ara bulgu — Opus devralacak) " + metin}, yazma=True)
    gh("/issues/%d/labels" % a.no, "POST", {"labels": [MODEL_OPUS]}, yazma=True)
    k_birak(a)
    print("#%d → %s" % (a.no, MODEL_OPUS))


def emre_cevaplari(no):
    """Son Claude yorumundan SONRA gelen Claude-dışı yorumlar (Emre'nin cevabı)."""
    yorumlar = gh("/issues/%d/comments?per_page=100" % no) or []
    son_c = max((k for k, c in enumerate(yorumlar)
                 if re.match(r"^\s*(🤖|\*\*Claude)", c.get("body") or "")), default=-1)
    return [c for c in yorumlar[son_c + 1:] if not denetci_sessiz(c.get("body"))]


def k_bekle(a):
    """OTURUM BAŞINA BEKLEME (Emre 16 Ekim 2026): `/postit` oturumu raporu yazınca bunu
    ARKA PLANDA başlatır; Emre cevap yazınca betik biter ve uygulama oturumu uyandırır.
    Beklerken model çalışmaz → token harcanmaz. Yorumları yalnız sayı değişince çeker.
    Çıkış: 0 Emre cevap yazdı (yorumlar basılır) · 10 not arşive gitti · 11 not artık
    bu oturumda değil (Emre sahipsiz bıraktı / devralındı)."""
    kim = kim_coz(a)
    if a.grup:
        return k_bekle_grup(a, kim)
    if a.no is None:
        raise ValueError("bekle <no> ya da bekle --grup")
    sayi = None
    while True:
        try:
            i = gh("/issues/%d" % a.no)
            if i.get("state") != "open":
                print("ARŞİV — #%d kapandı. Bu oturumun işi bitti." % a.no)
                return 10
            if OTURUM + kim not in sahip_etiketleri(i):
                print("SAHİPSİZ — #%d artık bu oturumda değil (oturum:%s)." % (a.no, kim))
                return 11
            if i.get("comments") != sayi:
                sayi = i.get("comments")
                yeni = emre_cevaplari(a.no)
                if yeni:
                    print("CEVAP GELDİ — #%d (%d yorum)\n" % (a.no, len(yeni)))
                    for c in yeni:
                        print("--- %s · %s\n%s\n" % (c["user"]["login"], c["created_at"], c["body"]))
                    return 0
        except (Olculemedi, RuntimeError) as e:     # ağ/GitHub geçici: beklemeye devam
            print("geçici hata, sürüyor: %s" % e, file=sys.stderr)
        sys.stdout.flush()
        time.sleep(a.aralik)


def grup_notlari(kim):
    """Bu oturumun sahip olduğu AÇIK notlar (grup ya da tek) — {no: issue}."""
    return {i["number"]: i for i in notlar() if OTURUM + kim in sahip_etiketleri(i)}


def k_bekle_grup(a, kim):
    """GRUP BEKLEMESİ: oturumun bütün notlarını izler; HERHANGİ birine Emre cevap yazınca biter.
    Çıkış: 0 cevap geldi (hangi not basılır) · 10 grubun bütün notları arşivde ·
    11 oturumun hiç notu kalmadı (sahipsiz bırakıldı/devralındı). Gruptaki notlar tek tek
    cevaplandıkça `sayilar` sayaçları her notun yorum sayısını ayrı izler."""
    sayilar, gordu = {}, False
    while True:
        try:
            benim = grup_notlari(kim)
            if benim:
                gordu = True
            elif gordu:
                print("SAHİPSİZ/ARŞİV — oturum:%s'in artık açık notu yok." % kim)
                return 10
            else:
                print("SAHİPSİZ — oturum:%s'in hiç notu yok." % kim)
                return 11
            for no, i in sorted(benim.items()):
                if i.get("comments") != sayilar.get(no):
                    ilk = no not in sayilar
                    sayilar[no] = i.get("comments")
                    yeni = emre_cevaplari(no)
                    if yeni:
                        print("CEVAP GELDİ — #%d (%d yorum)\n" % (no, len(yeni)))
                        for c in yeni:
                            print("--- %s · %s\n%s\n" % (c["user"]["login"], c["created_at"], c["body"]))
                        return 0
        except (Olculemedi, RuntimeError) as e:
            print("geçici hata, sürüyor: %s" % e, file=sys.stderr)
        sys.stdout.flush()
        time.sleep(a.aralik)


def sahipsiz_adaylar(atla=()):
    """Dağıtıcının (yazma makinesi) alacağı notlar: AÇIK, bitmemiş, Emre'nin kararını
    beklemeyen ve sahibi olmayan ya da sahibi uyuyan. 27.12.2026'ya kadar `son:claude` ve
    `karar-bekliyor` notlar burada elenirdi: 25 not sahipsiz kalıp görünmez oldu. Artık
    elenmez, yalnız arkaya düşer. `atla`: bu dağıtıcı turunda zaten işleme
    alınmış numaralar (etiket henüz düşmemiş olabilir)."""
    cik = []
    for i in notlar():
        if i["number"] not in atla and sahip_ister(i):
            cik.append(i)
    return sahip_sirasi(cik)


def acik_gruplar():
    """{grup adı: (oturum id, [not no'ları])} — dağıtıcı paslama için hangi gruplar açık görsün."""
    cik = {}
    for i in notlar():
        ses = sahip_etiketleri(i)
        for g in grup_etiketleri(i):
            o, l = cik.setdefault(g[len(GRUP):], (ses[0][len(OTURUM):] if ses else "?", []))
            l.append(i["number"])
    return cik


def k_sahipsiz_bekle(a):
    """DAĞITICI BEKLEMESİ (Emre/KASA, 13 Kasım 2026): yazma makinesinde (EMRELİC) sahipsiz
    post-it düşene kadar ARKA PLANDA bekler; model beklerken çalışmaz → token harcanmaz.
    Yeni not bulunca bir satırlık özet basıp çıkar: uygulama dağıtıcı oturumu uyandırır,
    o da `/postit <no>` için yeni oturum açar (en çok 1 eşzamanlı post-it oturumu — skill).
    Bu, yasak eski bekçi DEĞİLDİR: merkezî izleyici yok, tek bir `gh`/API sorgusu, kendi
    sıradaki bildirimini bekleyen tek süreç.
    Çıkış: 0 sahipsiz not bulundu (stdout: `SAHIPSIZ #<no> model=<opus|sonnet> son=<…> · <başlık>`)
    · 3 `--bir-kez` ile bakıldı, not yok · 2 ölçülemedi (`--bir-kez`te; döngüde geçici hata sürer)."""
    atla = set(int(x) for x in re.split(r"[,\s]+", a.atla or "") if x.strip().isdigit())
    aralik = max(60, min(a.aralik, 600))
    if a.gecikme > 0:            # meşgul dağıtıcı: önce N dk sus, sonra bak (anlık yeniden uyanma yok)
        sys.stdout.flush()
        time.sleep(min(a.gecikme, 120) * 60)
    while True:
        try:
            ad = sahipsiz_adaylar(atla)
            if ad:
                i = ad[0]
                model = "opus" if MODEL_OPUS in etiketler(i) else "sonnet"
                print("SAHIPSIZ #%d model=%s son=%s · %s" % (i["number"], model,
                      son_yazan(i) or "?", (i.get("title") or "").strip()[:80]))
                if len(ad) > 1:
                    print("SIRADA: " + ", ".join("#%d" % x["number"] for x in ad[1:8]))
                g = acik_gruplar()
                if g:
                    print("GRUPLAR: " + " · ".join("%s=%s (oturum:%s)" % (k, ",".join("#%d" % n for n in v[1]), v[0])
                                                   for k, v in sorted(g.items())))
                return 0
            if a.bir_kez:
                print("Sahipsiz (alınabilir) not yok.")
                return BOS_YOK
        except (Olculemedi, RuntimeError) as e:        # ağ/GitHub geçici: beklemeye devam
            if a.bir_kez:
                raise
            print("geçici hata, sürüyor: %s" % e, file=sys.stderr)
        sys.stdout.flush()
        time.sleep(aralik)


def k_son_doldur(a):
    n = 0
    for i in notlar():
        if son_yazan(i) is not None and any(x.startswith(SON) for x in etiketler(i)):
            continue
        yorumlar = gh("/issues/%d/comments?per_page=100" % i["number"]) or []
        kim = "emre"
        if yorumlar and re.match(r"^\s*(🤖|\*\*Claude)", yorumlar[-1].get("body") or ""):
            kim = "claude"
        son_yaz(i, kim)
        n += 1
        print("#%d son:%s" % (i["number"], kim))
    print("— %d nota `son:` yazıldı" % n)


def k_durum(a):
    durum_yaz(a.no, a.durum)
    print("#%d durum: %s" % (a.no, a.durum))


def k_arsivle(a):
    if KOSU in etiketler(gh("/issues/%d" % a.no)) and not a.haritada_gordum:
        raise ValueError("#%d koşu bekliyor: koşudan sonra haritada bak (koordinasyon/GEZI-BAK.js), sonra "
                         "`arsivle %d --haritada-gordum`" % (a.no, a.no))
    gh("/issues/%d/labels" % a.no, "POST", {"labels": ["not:arsiv"]}, yazma=True)
    gh("/issues/%d" % a.no, "PATCH", {"state": "closed", "state_reason": "completed"}, yazma=True)
    print("#%d arşive gitti" % a.no)


def main():
    try:
        sys.stdout.reconfigure(encoding="utf-8")
        sys.stderr.reconfigure(encoding="utf-8")
    except Exception:
        pass
    p = argparse.ArgumentParser(description="Geliştirici notları (GitHub Issues)")
    alt = p.add_subparsers(dest="komut", required=True)
    s = alt.add_parser("liste"); s.add_argument("--durum", choices=DURUMLAR); s.add_argument("--hepsi", action="store_true")
    s.add_argument("--denetlenmemis", action="store_true", help="çözülmüş olup mutabik / denetci:* taşımayanlar")
    s.set_defaults(f=k_liste)
    s = alt.add_parser("denetci-hukum"); s.add_argument("no", type=int)
    s.add_argument("--hukum", required=True, choices=sorted(HUKUMLER)); s.add_argument("--denetci", required=True)
    s.add_argument("--model", required=True); s.add_argument("--dosya", required=True)
    s.add_argument("--kim"); s.add_argument("--kuru", action="store_true"); s.set_defaults(f=k_denetci_hukum)
    s = alt.add_parser("oku"); s.add_argument("no", type=int); s.set_defaults(f=k_oku)
    s = alt.add_parser("yanit"); s.add_argument("no", type=int); s.add_argument("--dosya", required=True)
    s.add_argument("--durum", choices=DURUMLAR); s.add_argument("--birak", action="store_true")
    s.add_argument("--emre-karari", action="store_true", help="yalnız Emre karar verebilir (karar:emre)")
    s.add_argument("--kosu-bekliyor", action="store_true", help="sonuç haritada ancak sonraki tam koşudan sonra görünür")
    s.add_argument("--kim"); s.set_defaults(f=k_yanit)
    s = alt.add_parser("agy-yanit"); s.add_argument("no", type=int); s.add_argument("--dosya", required=True)
    g = s.add_mutually_exclusive_group()
    g.add_argument("--mutabik", action="store_true"); g.add_argument("--emre-karari", action="store_true")
    s.set_defaults(f=k_agy_yanit)
    s = alt.add_parser("agy-al"); s.add_argument("no", type=int, nargs="?"); s.add_argument("--makine")
    s.set_defaults(f=k_agy_al)
    s = alt.add_parser("agy-coz"); s.add_argument("no", type=int); s.add_argument("--dosya", required=True)
    s.add_argument("--makine")
    s.set_defaults(f=k_agy_coz)
    s = alt.add_parser("agy-sira"); s.add_argument("--bekle", action="store_true"); s.add_argument("--makine")
    s.add_argument("--aralik", type=int, default=120); s.set_defaults(f=k_agy_sira)
    s = alt.add_parser("zincir"); s.set_defaults(f=k_zincir)
    s = alt.add_parser("is-bekle"); s.add_argument("--kim"); s.add_argument("--aralik", type=int, default=120)
    s.add_argument("--yalniz-cevap", action="store_true", help="yeni not alma (bağlam doluyor)")
    s.add_argument("--makine", help="bu makinenin adı: kendi gezi notları önce gelir")
    s.add_argument("--yalniz-makine", action="store_true", help="--makine ile: yalnız o makinenin gezi notları alınır")
    s.add_argument("--model", choices=["opus", "sonnet", "haiku"]); s.add_argument("--bir-kez", action="store_true")
    s.set_defaults(f=k_is_bekle)
    s = alt.add_parser("al"); s.add_argument("no", type=int, nargs="?"); s.add_argument("--kim")
    s.add_argument("--zorla", action="store_true"); s.add_argument("--model", choices=["opus", "sonnet", "haiku"])
    s.add_argument("--grup", help="aynı işle ilgili notları bu oturumda topla (grup:<ad> etiketi)")
    s.add_argument("--havuz", action="store_true", help="yürütücü: ayrı konulu notlar da alınır (en çok 8 canlı)")
    s.set_defaults(f=k_al)
    s = alt.add_parser("opus"); s.add_argument("no", type=int); s.add_argument("--kim"); s.add_argument("--dosya")
    s.set_defaults(f=k_opus)
    s = alt.add_parser("birak"); s.add_argument("no", type=int); s.add_argument("--kim")
    s.set_defaults(f=k_birak)
    s = alt.add_parser("son-doldur"); s.set_defaults(f=k_son_doldur)
    s = alt.add_parser("bekle"); s.add_argument("no", type=int, nargs="?"); s.add_argument("--kim")
    s.add_argument("--grup", action="store_true", help="oturumun bütün notlarını bekle")
    s.add_argument("--aralik", type=int, default=60); s.set_defaults(f=k_bekle)
    s = alt.add_parser("sahipsiz-bekle"); s.add_argument("--aralik", type=int, default=240)
    s.add_argument("--atla", help="virgüllü not numaraları: bu turda zaten işleme alınmışlar")
    s.add_argument("--bir-kez", action="store_true", help="bir kez bak, bekleme (sınama)")
    s.add_argument("--gecikme", type=int, default=0, help="ilk bakıştan önce N dakika sus (en çok 120)")
    s.set_defaults(f=k_sahipsiz_bekle)
    s = alt.add_parser("durum"); s.add_argument("no", type=int); s.add_argument("durum", choices=DURUMLAR)
    s.set_defaults(f=k_durum)
    s = alt.add_parser("kaynak"); s.add_argument("no", type=int); s.add_argument("--istek", required=True)
    s.set_defaults(f=k_kaynak)
    s = alt.add_parser("kaynak-sira"); s.add_argument("--bekle", action="store_true"); s.set_defaults(f=k_kaynak_sira)
    s = alt.add_parser("kaynak-yanit"); s.add_argument("no", type=int); s.add_argument("--dosya", required=True)
    s.set_defaults(f=k_kaynak_yanit)
    s = alt.add_parser("arsivle"); s.add_argument("no", type=int)
    s.add_argument("--haritada-gordum", action="store_true", help="koşudan sonra haritada bakıldı"); s.set_defaults(f=k_arsivle)
    a = p.parse_args()
    try:
        return a.f(a) or 0
    except Olculemedi as e:
        print("ÖLÇÜLEMEDİ:", e, file=sys.stderr)
        return 2
    except (RuntimeError, ValueError, OSError) as e:
        print("HATA:", e, file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
