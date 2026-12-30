# -*- coding: utf-8 -*-
"""DURUM-TABLOSU.md'deki "Bugün nerede duruyoruz" tablosunu ÜRETİR (12 Ekim 2026'ya
kadar CLAUDE.md §1.5'teydi).

🔴 NİÇİN VAR — elle tutulan durum tablosu İKİ KEZ bayatladı ve iki kez yanılttı:
   1 Ağustos  NOKTA EKLEME oturumu tabloyu ölçüm tabanı olarak kullanmayı REDDETTİ
              (tablo 764·433·34 diyordu, gerçek başkaydı)
   4 Ağustos  ALTI SAYI birden bayattı (976→1713 · 1009→1141 · 213→302 · 104→233)
              ve üç oturum aynı gün bayat tabandan başladı
⇒ Ders: "bugün nerede duruyoruz" bir BELGE değil bir ÖLÇÜMDÜR. Elle yazılan her
  durum satırı, yazıldığı andan itibaren çürümeye başlar.

    py arac/durum_tablosu.py            # tabloyu ekrana bas
    py arac/durum_tablosu.py --yaz      # DURUM-TABLOSU.md'yi YERİNDE güncelle

⚠️ `--yaz` yalnız §1.5'in TABLO satırlarını değiştirir; altındaki ders metnine
   ve başlığa dokunmaz.
"""
import io, os, re, sys, glob, json, subprocess, collections

sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding="utf-8", errors="replace")
KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(KOK)
sys.path.insert(0, os.path.join(KOK, "arac"))
import girdi


def _oku(y):
    return io.open(y, encoding="utf-8", newline="").read()


# ══════════════════════════════════════════════════════════════════════════
# KİŞİ KAYNAĞI — dört AYRIK kova (6 Ekim 2026, UMIT-W7-DALGA11; koordinatör
# KISI-SAYIM hükmü). Tanım W16'nınkiyle (`denetim/ARAC-KISI-ORNEKLEM-1006.py`
# `kova()`) BİREBİR; o dosya `denetim/`de ve adı tireli olduğu için buradan
# import EDİLMEZ — iki tanımın gerçek veride ve W16'nın 9 örneğinde ÜYE ÜYE
# aynı sonucu verdiği `denetim/ARAC-KISI-KAYNAK-SINAV-1006.py` ile sınanır.
#   tdv        `kaynak` "TDV:" ile BAŞLIYOR
#   beyan      `kaynak` "bulunamadı" ile BAŞLIYOR (küçük harfe çevrilerek)
#   baska      dolu, ikisiyle de başlamıyor (§4: TDV'nin kapsamadığı yerde
#              akademik kaynak meşru)
#   kaynaksiz  alan yok ya da boşluktan arınınca boş
# 🔴 Ölçüt BAŞLANGIÇ'tır, İÇERİK DEĞİL: "TDV: kemal-reis (… TDV'de
#    bulunamadı …)" bir TDV kaynağıdır. 🔴 Beyan kaynak DEĞİLDİR — "kaynak
#    dolu" diye toplanırsa beyanlı borç kapanmış görünür (D265); toplam basılmaz.
KISI_BEYAN = "bulunamadı"


def kisi_kova(k):
    s = str(k.get("kaynak") or "").strip()
    if not s:
        return "kaynaksiz"
    if s.lower().startswith(KISI_BEYAN):
        return "beyan"
    return "tdv" if s.startswith("TDV:") else "baska"


def kisi_kaynak_say(yol="data/kisiler.js"):
    """kisiler.js'i TARAYICI GİBİ yükler → dört kova; ölçülemezse {"hata"}."""
    js = ("const fs=require('fs');const W={};"
          "new Function('window',fs.readFileSync(process.argv[1],'utf8'))(W);"
          "if(!Array.isArray(W.KISILER))throw new Error('window.KISILER dizi değil');"
          "process.stdout.write(JSON.stringify(W.KISILER))")
    try:
        c = subprocess.run(["node", "-e", js, yol], capture_output=True, timeout=120)
    except (OSError, subprocess.SubprocessError) as e:
        return {"hata": "node koşturulamadı: %s" % e}
    if c.returncode != 0:
        return {"hata": "node çıkış %d: %s" % (c.returncode,
                                               c.stderr.decode("utf-8", "replace")[-160:])}
    try:
        K = json.loads(c.stdout.decode("utf-8"))
    except ValueError:
        return {"hata": "node çıktısı ayrıştırılamadı (kesik?)"}
    r = {"tdv": 0, "baska": 0, "beyan": 0, "kaynaksiz": 0}
    try:
        for k in K:
            r[kisi_kova(k)] += 1
    except Exception as e:                       # ölçülemedi ≠ 0
        return {"hata": "%s: %s" % (type(e).__name__, str(e)[:120])}
    r["toplam"] = len(K)
    return r


def kisi_kaynak_satiri(kk):
    """§1.5 'Kişi kaynağı' hücresi — ölçülemezse sayı DEĞİL, sebep."""
    if "hata" in kk:
        return "🔴 **ÖLÇÜLEMEDİ** — kişi kaynağı sayılamadı (%s)" % kk["hata"]
    return ("TDV %d · başka %d · bulunamadı BEYANI %d · kaynaksız %d"
            % (kk["tdv"], kk["baska"], kk["beyan"], kk["kaynaksiz"]))


# ══════════════════════════════════════════════════════════════════════════
# KASITLI BOŞLUK DEYİMİ — 2 Eylül 2026'da kovalandı
#
# `__BOSLUK__` bir devlet kimliği DEĞİL, bir BEYANDIR: *"bu dilimi hiçbir
# künye kapsamıyor ve en yakın kimliğe İTMİYORUZ."* `data/yer_yama_hayalet2.js`
# kendi yorumunda böyle tarif ediyor ve gerekçesi `§3.5.1`dir:
#     "hayalet yok olmadı, TARAF DEĞİŞTİRDİ" — boşluğu komşuya itmek
#     bir hayaleti kapatıp yenisini doğurmaktır.
#
# ⚠️ ÖLÇÜLDÜ (2 Eylül): deyim KASITLI ama MOTORDA KARŞILIĞI YOK.
#     `__BOSLUK__` → arac/*.py 0 eşleşme · js/*.js 0 eşleşme
#     yani boyanmaması "bilinmeyen kimlik → renk yok → çizilmez" yolundan
#     geliyor, ÖZEL BİR DAL'dan değil. Bugün doğru çalışıyor; ama biri
#     `renkler.py`ye `"__BOSLUK__"` diye bir renk yazarsa niyet SESSİZCE
#     bozulur ve hiçbir denetim ötmez.
# 📌 Bu yüzden SÜZGEÇ DEĞİL KOVA: elenirse satır 0/0 der ve deyim görünmez
#   olur; sayılırsa hem kusur sayılmaz hem de yanlış yere yazılırsa görünür.
#
# 🔴 VE TİPO KORUMASI: yalnız TANINAN dizi sarı kovaya girer. `__BOSLK__`
#   gibi deyime BENZEYEN ama tanınmayan bir kimlik KIRMIZI kovada kalır —
#   yoksa bir yazım hatası "kasıtlı" diye etiketlenip görünmez olurdu.
KASITLI_BOSLUK = {"__BOSLUK__"}


def kimlik_evreni(Y=None):
    """(kul, diz) — kullanım sayacı ve dizin kümesi. `denetle.py` KOŞMAZ.

    🔴 NİÇİN AYRI FONKSİYON — 2 Eylül 2026, yayın kapısı bağlanırken.
      Kapı (`denetle_yayin.py`) bu iki kümeye ihtiyaç duyuyor ama
      `olc()`i ÇAĞIRAMAZ: `olc()` içeride `denetle.py` koşturuyor ve
      kapıyı saniyelerden DAKİKALARA çıkarırdı.
      İlk çözüm "kapıya 15 satır kopyala" idi — REDDEDİLDİ:
      **bir bilgi iki yerde durursa biri güncellenince öteki bayatlar**
      (`§11`, bu projede üç kez ölçüldü). Kapsam bu dosyada bugün bir kez
      genişledi (`s:` → `s:`+`isg:`); kopya kalsaydı kapı ESKİ kapsamla
      ölçmeye devam ederdi ve kimse fark etmezdi.
    ⇒ Tek otorite burası. `olc()` de kapı da BURAYI çağırır.

    🔴 14 EKİM 2026 — REGEX BIRAKILDI, `girdi.yukle()` okunuyor (RENK-DELIK-1014).
      Eski sayaç `\\bs:` · `\\bisg:` · `\\bd:\\s*"…"` arıyordu; JSON biçimli girdi
      (`"s": [{"d": "andorra"}]`) ona GÖRÜNMÜYORDU. Ölçüldü: 4 dosya JSON
      (nokta2 · halef_1946 · sinir_guney · sinir_kuzey) ⇒ sayaç 0 delik derken
      `yukle()` 114 delik buldu; yayın kapısı da aynı körlüğü taşıyordu ve
      `renksiz_sessiz` o kimlikleri "hiç kullanılmıyor" diye gösteriyordu.
      Ayrıca `\\[(.*?)\\]` metindeki `]`de diziyi erken kesiyordu (celayirli
      regex 79 · gerçek 86). Ayrıştırılmış veri ikisinden de bağımsız ve daha
      hızlı (ölçüldü: regex 0,97 sn · `yukle()` 0,65 sn).
    `Y` verilirse yeniden yüklenmez (`olc()` zaten yüklemiş)."""
    d = _oku("data/devletler.js")
    # 25.12 postit-371: JSON biçimli künye ("id":"x", "harita":"y" — alevi-devleti-lazkiye,
    # oeta-bati-fransiz) eski regexe GÖRÜNMÜYORDU => dizinsiz kimlik sahte alarmı; anahtar tırnağı opsiyonel.
    diz = (set(re.findall(r'\bid"?:\s*"([^"]+)"', d))
           | set(re.findall(r'\bharita"?:\s*"([^"]+)"', d)))
    if Y is None:
        Y = girdi.yukle(sessiz=True)
    return kimlik_sayaci(Y), diz


def kimlik_sayaci(Y):
    """{kimlik: dönem} — `s:`/`isg:` dönemlerinin `d` alanı, `yerlesimler*`
    kaynaklı kayıtlardan. 🔴 SAF FONKSİYON — C13 sahte evrenle çağırabilsin."""
    kul = collections.Counter()
    for y in Y:
        if not str(y.get("_kaynak", "yerlesimler")).startswith("yerlesimler"):
            continue
        for kat in ("s", "isg"):
            for p in (y.get(kat) or []):
                if isinstance(p, dict) and p.get("d"):
                    # İşgalci Osmanlı (Teselya 1897, İran 1916-18): künyesi yok, rengi
                    # uret_devirler.py ISGALCI_RENK["osmanli"]dan gelir; BOYALAR/dizin
                    # aranmaz. `s:` içindeki "osmanli" ise HÂLÂ kusurdur ve sayılır.
                    if kat == "isg" and p["d"] == "osmanli":
                        continue
                    kul[p["d"]] += 1
    return kul


# 🔴 KATMAN EVRENİ — 20 Eylül 2026 (SAYAC-EVREN-0920 · ölçüm: KUNYE-BORC-0920 B.0).
# `kimlik_evreni()` YALNIZ `yerlesimler*.js`in `s:`/`isg:`ini okur ve DOKUNULMADI:
# yayın kapısı (`denetle_yayin`) ile `bosluk_kovalari`/`renk_kovalari` onu kullanır;
# genişletmek "dizinsiz kimlik" hükmünü de sessizce değiştirirdi. Sessiz-borç sayacı
# için AYRI bir evren kuruldu. Ölçülen sorun: künyesi olup yalnız sınır/kronoloji/
# savaş/kişi katmanında geçen devlet "veride hiç yok" diye borç sayılıyordu
# (53 sessiz borcun 38'i öyle çıktı — 20 Eylül ölçümü).
#
# HANGİ DOSYA HANGİ ALANDAN OKUNUR (kimlik taşıyan alanlar; ANLATI metni DEĞİL):
#   sinir      d_sinirlar*.js   taraflar:[..] · sol_taraf · sag_taraf
#              (`ortak_alan` DEĞİL: değeri bölge etiketi — `necid-kuveyt-tarafsiz-bolge`)
#   kronoloji  olaylar*.js +    devletler:[..] · kunye:[..] · taraflar:[..] · devlet
#              kronoloji*.js
#   savas      savaslar*.js     taraf:[..] · galip · devlet
#   kisi       kisiler.js       devlet
# ⚠️ `olaylar*`/`kronoloji*`te `d:` ANLATI metnidir (`d:"Horasan 1380'de …"`), kimlik
#   DEĞİL — sayılmaz (yerlesimler'deki `d:` de {f,t,y} dönemidir, kimlik taşımaz).
# ⚠️ `etiket:[..]` SAYILMAZ: konu etiketleriyle karışık liste. Ölçüldü (20 Eylül):
#   etiketle kurtulan ama yukarıdaki alanlarda bulunmayan sessiz borç kimliği 0.
# ⚠️ Metin taraması YOK: `kasim` gibi bir kimlik anlatıda geçip alanda geçmiyorsa
#   sayılmaz (KUNYE-BORC "9 metin" derken 1'ini bu yüzden fazla saymıştı).
# 📌 Dosya kümesi `glob`dan DEĞİL `index.html`den alınır — sitede YÜKLENEN dosya
#   canlıdır (`girdi.py` ilkesi). Yüklenmeyen `kronoloji_sinir_guney_g8.js` dışarıda.
KATMAN_ALANLARI = (
    ("sinir", ("d_sinirlar",), ("taraflar",), ("sol_taraf", "sag_taraf")),
    ("kronoloji", ("olaylar", "kronoloji"), ("devletler", "kunye", "taraflar"), ("devlet",)),
    ("savas", ("savaslar",), ("taraf",), ("galip", "devlet")),
    ("kisi", ("kisiler",), (), ("devlet",)),
)


def katman_evreni():
    """({katman: Counter(kimlik → geçiş)}, {katman: dosya sayısı}). `denetle.py` KOŞMAZ.

    Anahtar tırnaklı (`"taraflar":`, JSON) ya da tırnaksız (`taraf:`) olabilir.
    `(?<![\\w"])` + `"?ad"?\\s*:` — `devlet` alanı `devletler:` ile karışmaz
    (ad'dan hemen sonra `:` şart)."""
    # 🔴 PAKET AÇILIR — yoksa evren BOŞ görünür. Ölçüldü (30 Eylül 2026):
    # kendi regexi `src="data/..."` arıyordu, dosyalar `paket_NN.js` içine
    # girdiği için index.html'de ADIYLA geçmiyor ⇒ evren "0 sınır · 4
    # kronoloji" çıktı ve sessiz borç 14 → 54 GÖRÜNDÜ. Gerileme değil
    # ARTEFAKT. `_bagli_mi.index_dosyalari()` bunu 29 Eylül'de çözmüştü;
    # üçüncü bir liste yazmak yerine ONA bağlanıyoruz — iki tüketici
    # listesi ayrışırsa denetim kendi modelinin eksikliğini VERİYE yazar.
    from _bagli_mi import index_dosyalari as _idx
    canli = set(f for f in _idx(os.path.join(KOK, "index.html"))
                if f.endswith(".js"))
    kat, dosya = {}, {}
    for ad, onekler, dizi, dize in KATMAN_ALANLARI:
        c = collections.Counter()
        dl = sorted(f for f in canli if f.startswith(onekler))
        for f in dl:
            t = _oku(os.path.join("data", f))
            t = "\n".join(l for l in t.split("\n") if not l.lstrip().startswith("//"))
            for a in dizi:
                for m in re.finditer(r'(?<![\w"])"?%s"?\s*:\s*\[(.*?)\]' % a, t, re.S):
                    for s in re.findall(r'"([^"]+)"', m.group(1)):
                        c[s] += 1
            for a in dize:
                for m in re.finditer(r'(?<![\w"])"?%s"?\s*:\s*"([^"]+)"' % a, t):
                    c[m.group(1)] += 1
        kat[ad], dosya[ad] = c, len(dl)
    return kat, dosya


def sessiz_bol(sessiz, kat):
    """Sessiz borç adaylarını İKİYE böler: (baska, gercek).

        baska   {kimlik: [katman, …]} — `s:`/`isg:`/`v:kid`te yok ama ≥1 katmanda
                kimlik alanında geçiyor → dizin kaydı olarak ÇALIŞIYOR, borç DEĞİL
        gercek  [kimlik]              — hiçbir katmanda geçmiyor → asıl sessiz borç

    🔴 SAF FONKSİYON — dosya okumaz; C13 sahte evrenle çağırabilsin diye."""
    baska, gercek = {}, []
    for kid in sessiz:
        yer = [k for k, c in kat.items() if c.get(kid)]
        if yer:
            baska[kid] = yer
        else:
            gercek.append(kid)
    return baska, gercek


def bosluk_kovalari(kul, diz):
    """Dizinde olmayan kimlikleri İKİ KOVAYA ayırır: (eksik, kasitli).

        eksik    🔴 bilinmeyen kimlik — kusur
        kasitli  🟡 tanınan boşluk beyanı — kusur DEĞİL, ama SAYILIR

    🔴 SAF FONKSİYON — C13 dallarının zorlanabilmesi için dosya okumaz.
    """
    eksik, kasitli = {}, {}
    for k, n in kul.items():
        if k in diz:
            continue
        (kasitli if k in KASITLI_BOSLUK else eksik)[k] = n
    return eksik, kasitli


def renk_kovalari(boyalar, diz, kul):
    """RENGİ VAR + DİZİNDE YOK olan kimlikleri İKİ KOVAYA ayırır.

        boyalar : `renkler.py` BOYALAR anahtarları
        diz     : künye `id` ∪ künye `harita:` (takma adlar DÂHİL — bu şart)
        kul     : {kimlik: pencere} — veride kullanım sayacı

    dönüş: (ihlal, olu)
        ihlal  rengi var · dizinde yok · VERİDE KULLANILIYOR  → ÇİZİLİYOR ama
               dizinde görünmüyor; `Değişmez 4` ömrünü denetleyemez (`f`/`t` yok)
        olu    aynısı ama veride hiç kullanılmıyor → bugün zarar YOK, ama o
               kimliği kullanan TEK BİR nokta yazıldığı an sessizce ihlale döner

    📌 İkisini tek sayıda toplamak `§11`in *"ölçülemedi ≠ temiz"* ailesinden
      bir hata olurdu: ölü renk bir kusur değil, BEKLEYEN bir kusurdur.
    🔴 SAF FONKSİYON — dosya okumaz. C13 sınaması bunu sahte evrenle çağırır;
      ölçümü kilitli bir I/O'nun içine gömmek, dalların zorlanmasını
      imkânsız kılardı.
    """
    ihlal, olu = [], []
    for kid in sorted(boyalar):
        if kid in diz:
            continue
        (ihlal if kul.get(kid) else olu).append(kid)
    return ihlal, olu

def renksiz_kovalari(boyalar, kunye_ids, harita_map, kul, kul_v=None):
    """RENGİ OLMAYAN kimlikleri ÜÇ KOVAYA ayırır — `renk_kovalari()`in AYNASI.

        boyalar     : `renkler.py` BOYALAR anahtarları
        kunye_ids   : künye `id` kümesi
        harita_map  : {künye id: `harita:` değeri}  — boya anahtarı budur
        kul         : {kimlik: pencere} — `s:`/`isg:` kullanım sayacı
        kul_v       : {kimlik: dönem} — `v:[{kid:…}]` kullanım sayacı

    dönüş: (delik, sessiz, tabi)
        delik   `s:`/`isg:`te KULLANILIYOR · boya anahtarı BOYALAR'da YOK
                → `§8`: BOYANMIYOR = HARİTA DELİĞİ. Toprak var, renk yok.
        sessiz  künye var · veride HİÇ kullanılmıyor · rengi yok
                → bugün zarar YOK; o kimliği kullanan TEK BİR nokta
                  yazıldığı an sessizce DELİĞE döner
        tabi    künye var · YALNIZ `v:kid` ile bağlı · rengi yok
                → toprağı Osmanlı TÂBİ tonuyla çiziliyor; delik DEĞİL
                  (`app.js` himaye dolgusu BOYALAR[kid] yoksa #b2384a'ya
                  düşer), sessiz borç da DEĞİL (künye veride gövdeli).

    🔴 ÜÇÜNCÜ KOVA — 19 Eylül 2026 (SESSIZ-BORC-2, M-4619/M-4624).
      Sayaç `v:` alanını hiç okumuyordu; 2 Eylül ölçümünde `v:` kimlik
      TAŞIMIYORDU (aşağıda `olc()` yorumu), sonradan `kid:` alanı geldi
      (19 Eylül: 484 `v:` dönemi · 328'inde `kid` · 17 kimlik, 17'si de
      künyede). ⇒ `v:kid`li 6 künye "veride yok" diye SESSİZ BORÇ
      sayılıyordu (cezayir-ocagi 41 · trablusgarp-ocagi 39 · sarki-rumeli 3
      · cebel-i-lubnan · harfusogullari · lubnan-emirligi 1'er): 58 → 52.
      ⚠️ `kul` DEĞİŞMEDİ — `v:kid` ayrı parametre. `kul`ü genişletmek
      `bosluk_kovalari`/`renk_kovalari`nı ve yayın kapısını da
      (`denetle_yayin` → `kimlik_evreni()`) değiştirirdi; görev yalnız bu
      kovaydı. Öncelik: `s:`/`isg:` kullanımı VARSA `v:kid` onu delikten
      KURTARMAZ (o toprak kendi rengiyle çiziliyor, rengi yok = delik).

    🔴 NİÇİN VAR — 3 Eylül 2026. Tablonun iki renk satırı da AYNI YÖNDEN
      bakıyordu (*rengi var, künyesi yok*). Ters yön hiç sorulmuyordu ve
      o gün 1071 nokta inince **144 kimlik** (523 dönem) renksiz kaldı —
      tablo yine ✓✓ diyordu. `§11`: *denetim var ≠ o soruyu soruyor.*
    📌 Ve sayı SABİT DEĞİL: sabah 98'di. Renksiz bir künye veride gövde
      kazandığı an *sessiz borç* olmaktan çıkıp *delik* olur — bu yüzden
      iki kova AYRI sayılır, toplanmaz.
    ⚠️ `__BOSLUK__` MUAF: o bir BEYAN (`§1.5`), renk alırsa kasten boş
      bırakılan dilim BOYANIR.
    🔴 SAF FONKSİYON — dosya okumaz; C13 sahte evrenle çağırabilsin diye.
    """
    kul_v = kul_v or {}
    delik, sessiz, tabi = [], [], []
    for kid in sorted(set(kunye_ids) | set(kul)):
        if kid == "__BOSLUK__":
            continue
        if (harita_map.get(kid) or kid) in boyalar:
            continue
        if kul.get(kid):
            delik.append(kid)
        elif kul_v.get(kid):
            tabi.append(kid)
        else:
            sessiz.append(kid)
    return delik, sessiz, tabi


def harita_delikleri(Y=None):
    """{kimlik: pencere} — `renksiz_kovalari()`nın `delik` kovası. `denetle.py` KOŞMAZ.

    🔴 14 EKİM 2026 (SAYAC-BICIM-1014 devamı) — yayın kapısı bunu çağırır.
      Kapı yalnız `bosluk_kovalari()`yı (DİZİNSİZ kimlik) soruyordu; RENKSİZ
      kimliği (`BOYALAR`da yok → boyanmaz → harita deliği) HİÇ sormuyordu.
      114 deliğin künyesi vardı, yani dizinsiz değildi: sayaç JSON'u görseydi
      bile kapı 0 derdi. `§11`: *denetim var ≠ o soruyu soruyor.*
    `olc()` ile aynı parçalar (`kimlik_sayaci` · `v_kid_sayaci` ·
    `oku_devletler` · `renksiz_kovalari`) — hüküm tek yerde kalır.
    `Y` verilirse yeniden yüklenmez."""
    import contextlib
    with contextlib.redirect_stdout(io.StringIO()):
        import renkler
    if Y is None:
        Y = girdi.yukle(sessiz=True)
    kul = kimlik_sayaci(Y)
    kn = {k["id"]: (k.get("harita") or "") for k in girdi.oku_devletler()}
    delik, _, _ = renksiz_kovalari(set(renkler.BOYALAR), set(kn), kn, kul,
                                   v_kid_sayaci(Y))
    return {k: kul[k] for k in delik}


def v_kid_sayaci(Y):
    """{kimlik: dönem} — `v:[{kid:…}]` kullanımı. `girdi.yukle()` çıktısından
    (ayrıştırılmış veri; regex değil — `kaynak:` metnindeki `]` diziyi
    erken kesemesin)."""
    c = collections.Counter()
    for y in Y:
        for p in (y.get("v") or []):
            if isinstance(p, dict) and p.get("kid"):
                c[p["kid"]] += 1
    return c


def _sina():
    """C13 — dört dal, ikisi ZORLANARAK. Gerçek veride temiz hâl YOK."""
    print("C13 SINAMASI — renk_kovalari()")
    gecti = t = 0

    def dal(ad, boyalar, diz, kul, bek_i, bek_o):
        nonlocal gecti, t
        t += 1
        i, o = renk_kovalari(boyalar, diz, kul)
        ok = (len(i) == bek_i and len(o) == bek_o)
        gecti += 1 if ok else 0
        print("  %s %-42s ihlal %d/%d · olu %d/%d"
              % ("OK " if ok else "!!!", ad, len(i), bek_i, len(o), bek_o))

    # ① GEÇME — kusursuz evren. Gerçek veride BÖYLE BİR HÂL YOK ⇒ ZORLANDI.
    dal("1 GECME (kusursuz evren)", {"a", "b"}, {"a", "b"}, {"a": 3}, 0, 0)
    # ② ATEŞLEME — renk var, dizin yok, KULLANILIYOR
    dal("2 ATESLEME (ihlal)", {"a", "yetim"}, {"a"}, {"yetim": 2}, 1, 0)
    # ③ ÖLÜ RENK — aynısı ama kullanılmıyor ⇒ ihlal DEĞİL, ayrı kova
    dal("3 OLU RENK (ihlal degil)", {"a", "olu"}, {"a"}, {"a": 1}, 0, 1)
    # ④ TAKMA AD — `harita:` hedefi `diz` içinde olduğu için SESSİZ kalmalı
    dal("4 TAKMA AD (diz icinde -> sessiz)", {"a", "hicaz"}, {"a", "hicaz"},
        {"hicaz": 5}, 0, 0)
    # ④b — takma ad `diz`den ÇIKARILINCA sahte alarmın DOĞDUĞU gösteriliyor:
    #      kuralın gerekliliğini iddia değil ÖLÇÜM söylesin diye.
    dal("4b TAKMA AD (diz'den cikarilinca SAHTE ALARM)", {"a", "hicaz"},
        {"a"}, {"hicaz": 5}, 1, 0)
    print("C13 SINAMASI — renksiz_kovalari()")
    def rdal(ad, boyalar, kids, hmap, kul, bek_d, bek_s, kul_v=None, bek_t=0):
        d, s, tb = renksiz_kovalari(boyalar, kids, hmap, kul, kul_v)
        ok = (len(d) == bek_d and len(s) == bek_s and len(tb) == bek_t)
        print("   %s %-34s delik %d/%d · sessiz %d/%d · tabi %d/%d"
              % ("🟢" if ok else "🔴", ad, len(d), bek_d, len(s), bek_s,
                 len(tb), bek_t))
        return ok
    _t = []
    # ① GEÇME — her kimliğin rengi var
    _t.append(rdal("gecme: hepsi renkli", {"a", "b"}, {"a", "b"}, {},
                   {"a": 3}, 0, 0))
    # ② ATEŞLEME · delik — veride VAR, rengi YOK
    _t.append(rdal("atesleme: delik", {"a"}, {"a", "b"}, {},
                   {"a": 1, "b": 5}, 1, 0))
    # ③ ATEŞLEME · sessiz — künye var, veride YOK, rengi YOK
    _t.append(rdal("atesleme: sessiz borc", {"a"}, {"a", "b"}, {}, {"a": 1},
                   0, 1))
    # ④ `harita:` takma adı — boya anahtarı ID DEĞİL
    _t.append(rdal("harita: takma adi renkli", {"fas"}, {"merini"},
                   {"merini": "fas"}, {"merini": 9}, 0, 0))
    # ⑤ __BOSLUK__ MUAF — beyan, renk almaz
    _t.append(rdal("__BOSLUK__ muaf", set(), set(), {},
                   {"__BOSLUK__": 2}, 0, 0))
    # ⑥ künyesi olmayan ama veride kullanılan kimlik de DELİKTİR
    _t.append(rdal("kunyesiz + veride var", set(), set(), {}, {"x": 4}, 1, 0))
    # ⑦ ATEŞLEME · tabi — künye YALNIZ `v:kid` ile bağlı, rengi yok ⇒ ne
    #    delik ne sessiz. `kul_v` verilmezse AYNI evren ③ gibi sessiz sayar
    #    (⑦b) — düzeltmenin tek farkı budur, iddia değil ölçüm.
    _t.append(rdal("v:kid -> tabi-cizili", {"a"}, {"a", "b"}, {}, {"a": 1},
                   0, 0, {"b": 3}, 1))
    _t.append(rdal("v:kid, kul_v YOK -> eski sessiz", {"a"}, {"a", "b"}, {},
                   {"a": 1}, 0, 1))
    # ⑧ ÖNCELİK — `s:`te de kullanılan renksiz kimlik v:kid'e rağmen DELİK
    _t.append(rdal("s: + v:kid renksiz -> delik", set(), {"b"}, {},
                   {"b": 2}, 1, 0, {"b": 3}, 0))
    # ⑨ v:kid'li ama RENKLİ künye hiçbir kovaya girmez
    _t.append(rdal("v:kid renkli -> kovasiz", {"b"}, {"b"}, {}, {},
                   0, 0, {"b": 3}, 0))
    print("   %s renksiz_kovalari: %d/%d dal"
          % ("🟢" if all(_t) else "🔴", sum(_t), len(_t)))

    print("C13 SINAMASI — sessiz_bol()")
    _b = []

    def sdal(ad, sessiz, kat, bek_b, bek_g):
        b, g = sessiz_bol(sessiz, kat)
        ok = (len(b) == bek_b and len(g) == bek_g)
        print("   %s %-38s baska %d/%d · gercek %d/%d"
              % ("🟢" if ok else "🔴", ad, len(b), bek_b, len(g), bek_g))
        return ok
    C = collections.Counter
    # ① katman boş ⇒ hepsi GERÇEK borç (boş küme her öngörüyü doğrulamasın diye ayrı dal)
    _b.append(sdal("katman bos -> hepsi gercek", ["a", "b"], {"sinir": C()}, 0, 2))
    # ② yalnız sınırda geçen ⇒ başka-katman
    _b.append(sdal("yalniz sinirda -> baska", ["a"], {"sinir": C({"a": 3})}, 1, 0))
    # ③ karışık: biri kronolojide, biri kişide, biri hiçbir yerde
    _b.append(sdal("karisik 1/1/1", ["a", "b", "c"],
                   {"kronoloji": C({"a": 1}), "kisi": C({"b": 2})}, 2, 1))
    # ④ kimlik iki katmanda ⇒ TEK kez sayılır, iki katman listelenir
    b, _g = sessiz_bol(["a"], {"sinir": C({"a": 1}), "savas": C({"a": 1})})
    _ok = (len(b) == 1 and sorted(b["a"]) == ["savas", "sinir"] and not _g)
    print("   %s %-38s katman listesi %s" % ("🟢" if _ok else "🔴",
          "iki katmanda -> tek kayit", sorted(b.get("a", []))))
    _b.append(_ok)
    print("   %s sessiz_bol: %d/%d dal"
          % ("🟢" if all(_b) else "🔴", sum(_b), len(_b)))
    _t.extend(_b)

    print("C13 SINAMASI — bosluk_kovalari()")

    def bdal(ad, kul, diz, bek_e, bek_k):
        nonlocal gecti, t
        t += 1
        e, k = bosluk_kovalari(kul, diz)
        ok = (len(e) == bek_e and len(k) == bek_k)
        gecti += 1 if ok else 0
        print("  %s %-42s eksik %d/%d · kasitli %d/%d"
              % ("OK " if ok else "!!!", ad, len(e), bek_e, len(k), bek_k))

    # ⑤ GEÇME — her kimliğin dizin karşılığı var. Gerçek veride BU HÂL YOK
    #    (`__BOSLUK__` hep orada) ⇒ ZORLANDI.
    bdal("5 GECME (hepsi dizinde)", {"a": 2, "b": 1}, {"a", "b"}, 0, 0)
    # ⑥ ATEŞLEME — bilinmeyen kimlik KIRMIZI kovada
    bdal("6 ATESLEME (bilinmeyen kimlik)", {"yetim": 3}, set(), 1, 0)
    # ⑦ KASITLI — tanınan beyan SARI kovada, kırmızıyı KİRLETMEZ
    bdal("7 KASITLI (__BOSLUK__ -> sari)", {"__BOSLUK__": 1}, set(), 0, 1)
    # ⑧ TİPO KORUMASI — deyime BENZEYEN ama TANINMAYAN kimlik KIRMIZI kalır.
    #    Desenle (`__.*__`) süzseydim bu yazım hatası "kasıtlı" diye
    #    etiketlenip GÖRÜNMEZ olurdu; tanınan KÜME kullanmanın sebebi bu.
    bdal("8 TIPO (__BOSLK__ -> KIRMIZI kalir)", {"__BOSLK__": 1}, set(), 1, 0)

    print("C13 SINAMASI — kimlik_sayaci()")
    # ⑨ s+isg sayılır; d/v DÖNEMİ sayılmaz (`d:` {f,t,y}, `v:` kid ayrı sayaç);
    #    yerlesimler dışı kaynak sayılmaz. Gelen kayıt dosya biçiminden (JS/JSON)
    #    bağımsızdır — biçim körlüğü bu yüzden yukle()'den sonra imkânsız.
    _k = kimlik_sayaci([
        {"_kaynak": "yerlesimler_x.js", "s": [{"d": "a"}, {"d": "b"}],
         "isg": [{"d": "a"}, {"d": "osmanli"}], "d": [{"y": "z"}], "v": [{"kid": "c"}]},
        {"_kaynak": "yerlesimler_y.js", "s": [{"d": "osmanli"}]},
        {"_kaynak": "yer_yama_x.js", "s": [{"d": "yabanci"}]},
    ])
    t += 1
    ok = dict(_k) == {"a": 2, "b": 1, "osmanli": 1}
    gecti += 1 if ok else 0
    print("  %s %-42s %s" % ("OK " if ok else "!!!", "9 SAYAC (s+isg, yalniz yerlesimler)",
                              dict(_k)))
    print("SINAMA: %d/%d dal beklendigi gibi" % (gecti, t))
    # 🔴 19 Eylül 2026: `renksiz_kovalari` dalları (`_t`) bu toplama hiç
    #   girmiyordu — hepsi 🔴 olsa da çıkış kodu 0 dönüyordu. Artık girer.
    return 0 if (gecti == t and all(_t)) else 1


def kronoloji_say(dosyalar=None):
    """`arac/kronoloji_say.js` → sözlük; ölçülemezse {"hata": [...]}."""
    if dosyalar is None:
        dosyalar = sorted(glob.glob("data/olaylar*.js"))
    if not dosyalar:
        return {"hata": ["data/olaylar*.js: dosya yok"]}
    try:
        c = subprocess.run(["node", os.path.join(KOK, "arac", "kronoloji_say.js")]
                           + dosyalar, capture_output=True, timeout=300)
    except (OSError, subprocess.SubprocessError) as e:
        return {"hata": ["node koşturulamadı: %s" % e]}
    if c.returncode != 0:
        return {"hata": ["node çıkış %d: %s" % (c.returncode,
                         c.stderr.decode("utf-8", "replace")[:200])]}
    try:
        r = json.loads(c.stdout.decode("utf-8"))
    except ValueError:
        return {"hata": ["node çıktısı ayrıştırılamadı (kesik?): %r"
                         % c.stdout[-80:]]}
    if "hata" not in r and r.get("dosya") != len(dosyalar):
        return {"hata": ["dosya sayısı tutmuyor: verilen %d · sayılan %s"
                         % (len(dosyalar), r.get("dosya"))]}
    eksik = [a for a in ("madde", "duygu", "yer_id", "yer_id_bos", "vefat_id")
             if not isinstance(r.get(a), int)]
    if "hata" not in r and eksik:
        return {"hata": ["node çıktısında alan yok: %s" % ", ".join(eksik)]}
    return r


def kronoloji_satiri(k):
    """§1.5 Kronoloji hücresi — ölçülemezse sayı DEĞİL, sebep yazılır.

    `boş yer_id: N` — 5 Ekim 2026, genel koordinatör hükmü: `yer_id` evreni
    DOLU alan (1629) kabul edildi, ŞARTIYLA ki anahtarı olup değeri boş
    (`yer_id:""`) maddeler tabloda ADIYLA görünsün; aradaki fark sessizce
    yutulmasın. N `kronoloji_say.js`in `yer_id_bos`undan gelir, sabit DEĞİL.
    """
    if "hata" in k:
        return ("🔴 **ÖLÇÜLEMEDİ** — madde · duygu · `yer_id` · `vefat_id` "
                "sayılamadı (%s)" % "; ".join(k["hata"])[:300])
    return ("**%d** madde · %d duygu etiketli · %d `yer_id` (boş yer_id: %d)"
            " · %d `vefat_id`"
            % (k["madde"], k["duygu"], k["yer_id"], k["yer_id_bos"],
               k["vefat_id"]))


def kaynak_zayif_say(Y):
    """`kaynak_zayif` işaretli yerleşim kaydı sayısı — {"n","adlar"} ya da {"hata"}.

    🔴 5 Ekim 2026 (UMIT-W7-DALGA5/6-1006, genel koordinatör hükmü): alan
    Deyrülkamer'e (ek29) `dogrulanmadi:true` adıyla kasıtlı beyan olarak
    yazılmıştı ama ONU OKUYAN KOD YOKTU (D265 ailesi). Ölçülünce o ad ÜÇ
    ayrı anlam taşıyordu (kaynak yokluğu · GPS doğrulaması · sınır köşesi
    türetimi) ⇒ yerleşimde ad `kaynak_zayif` oldu; `hukuki_sinirlar.js`in
    daha eski `dogrulanmadi`sı (köşe türetimi) KALDI. Tanım VERI-YAPISI.md:
    kaynak VAR ama dayanılamıyor (zayıf/çelişkili) — `bulunamadı` DEĞİL.
    Kayıt düzeyi ya da herhangi bir `s/d/v/isg` döneminde doğruysa kayıt
    sayılır. Satır HER ZAMAN basılır (alan yoksa 0); ölçülemezse 0 DEĞİL,
    ÖLÇÜLEMEDİ.
    """
    try:
        n, adlar = 0, []
        for y in Y:
            donemler = [p for kat in ("s", "d", "v", "isg")
                        for p in (y.get(kat) or []) if isinstance(p, dict)]
            if y.get("kaynak_zayif") or any(p.get("kaynak_zayif") for p in donemler):
                n += 1
                adlar.append("%s:%s" % (y.get("_kaynak", "?"), y.get("ad", "?")))
        return {"n": n, "adlar": adlar}
    except Exception as e:                       # ölçülemedi ≠ 0
        return {"hata": "%s: %s" % (type(e).__name__, str(e)[:120])}


def kaynak_zayif_eki(kz):
    """Yerleşim hücresinin eki — HER ZAMAN basılır; ölçülemezse sayı DEĞİL."""
    if "hata" in kz:
        return " · kaynak_zayif işaretli kayıt: 🔴 ÖLÇÜLEMEDİ (%s)" % kz["hata"]
    return " · kaynak_zayif işaretli kayıt: %d" % kz["n"]


def olc():
    o = {}
    Y = girdi.yukle(sessiz=True)
    o["yerlesim"] = len(Y)
    o["girdi_dosya"] = len(girdi.GIRDI_DOSYALARI)
    o["kaynak_zayif"] = kaynak_zayif_say(Y)

    # 🔴 5 Ekim 2026 — dört sayı REGEX'ten NODE'a taşındı; regex İKİ YÖNLÜ
    #    yanlıştı (yorum/blok yorum/iç içe adım FAZLA · `{` ayrı satır/JSON
    #    anahtarı/boşluk EKSİK). Gerekçe ve evren `arac/kronoloji_say.js`te.
    #    Ölçülemezse dördü de ÖLÇÜLEMEDİ olur — eski regex'e GERİ DÜŞÜLMEZ.
    o["kronoloji"] = kronoloji_say()

    d = _oku("data/devletler.js")
    o["devlet"] = len(re.findall(r'\{\s*id:\s*"', d))
    diz = set(re.findall(r'\bid:\s*"([^"]+)"', d)) | set(re.findall(r'\bharita:\s*"([^"]+)"', d))
    # 🔴 DOSYA KÜMESİ `girdi.py`DEN ALINIR, `glob`dan DEĞİL.
    # İlk sürüm `glob("data/yerlesimler*.js")` kullanıyordu ve `ek10·ek11·ek12`yi
    # sayıyordu — o üçü renk beklediği için BAĞLI DEĞİL, yani haritada ÇİZİLMİYOR.
    # Sonuç: 47 kimlik / 365 pencere. Gerçek (boyanan): 45 / 359.
    # ⚠️ Fark küçük olduğu için "önemsiz sapma" diye geçilebilirdi — ÇAPRAZ AKDENİZ
    # geçmedi ve haklıydı: iki sayı SAPMA değil, İKİ AYRI SORUNUN cevabı.
    #     45/359  "bugün haritada boyanan kaç kimliğin dizin karşılığı yok"
    #     47/365  "ek10-12 merge edilince kaç olacak"
    # 📌 Ve bu, `CLAUDE.md §5`in ÜÇÜNCÜ vakası: desenle dosya okuyan her tarama
    # merge'e hazır olmayan partileri sessizce içeri alıyor ve sayı BÜYÜK çıkıyor.
    # Bu araç bayatlığı önlemek için yazıldı; ilk sürümü tam o kusuru taşıyordu.
    # 🔴 KAPSAM 2 EYLÜL 2026'DA GENİŞLETİLDİ — `s:` YANINA `isg:` EKLENDİ.
    # Koordinatör *"dört alanı da tara (`s`·`d`·`v`·`isg`)"* dedi; ÖLÇTÜM ve
    # ikisi TARANAMAZ, çünkü kimlik TAŞIMIYORLAR:
    #     s:    9787 dönem · anahtar {f,t,d,…}  · 9787'sinde `d:` kimlik VAR
    #     isg:    94 dönem · anahtar {f,t,d,…}  ·   94'ünde `d:` kimlik VAR  ← EKLENDİ
    #     d:    1188 dönem · anahtar {f,t,y}    ·    0 kimlik — Osmanlı İMA EDİLİR
    #     v:     407 dönem · anahtar {f,t,k}    ·    0 kimlik — `k:` bir ETİKET
    #            ("Mısır (Kavalalı)", "Eflak Voyvodalığı"…); 40 farklı değerin
    #            SIFIRI künye id'siyle eşleşiyor, yani dizin anahtarı DEĞİL.
    # ⇒ Dört değil İKİ alan taranır. `d:`/`v:` eklemek, kimlik olmayan yerde
    #   kimlik aramak olurdu — bulunmayan şeyi "temiz" diye raporlardı.
    # 📌 `§11`: aletin EVRENİ, doğruluğundan ayrı ölçülür.
    # 🔴 Evren kurulumu `kimlik_evreni()`ye TAŞINDI — yayın kapısı da onu
    #   çağırıyor. İkisi aynı yerden okuyor, yani kapsam bir daha genişlerse
    #   ikisi BİRLİKTE genişler. (Gerekçe: fonksiyonun kendi başlığında.)
    kul, _diz2 = kimlik_evreni(Y)
    assert _diz2 == diz, "kimlik_evreni() ile olc() AYRIŞTI — dizin kümesi farklı"
    eksik, kasitli = bosluk_kovalari(kul, diz)
    o["kimlik_eksik"] = len(eksik)
    o["kimlik_eksik_pencere"] = sum(eksik.values())
    o["kasitli_bosluk"] = len(kasitli)
    o["kasitli_bosluk_pencere"] = sum(kasitli.values())
    o["kimlik_eksik_ad"] = sorted(eksik)

    # 🔴 RENK SAYACI 2 EYLÜL 2026'DA DÜZELTİLDİ — REGEX 8 FAZLA SAYIYORDU.
    # Eski satır: re.findall(r'^\s*"([a-z0-9\-]+)"\s*:', renkler.py)
    # O desen `renkler.py`deki HER sözlük anahtarını yakalıyordu, yalnız
    # BOYALAR'ı değil. Ölçüldü:
    #     regex 409 · gerçek len(BOYALAR) 401 · fark 8
    #     fazladan sayılanlar: dogrudan · tabi · yabanci   (OPAKLIK sözlüğü,
    #       `app.js`in kopyası — renk DEĞİL, opaklık katsayısı)
    #       bekliyor-kunye · bekliyor-madde · bekliyor-veri · oksuz · curutuldu
    #       (iş kuyruğu listeleri — hiçbiri bir devlet rengi değil)
    # ⇒ `§1.5`teki "renk" sayısı sekiz yıldır değil ama bugüne kadar 8 FAZLAYDI.
    # 📌 Ve bunu bulan şey yeni bir denetim değil, aşağıdaki renk KOVASIYDI:
    #   sekizi "ölü renk" diye raporladı, bakıldı, hiçbiri renk değilmiş.
    #   `§11`: *"kendi yazdığın ayrıştırıcı, var olan bir ayrıştırıcıdan her
    #   zaman kötüdür"* — çare regex'i düzeltmek değil, BIRAKMAK oldu.
    # ⚠️ `renkler` içe aktarılıyor: dosyaya YAZMADIĞI ölçüldü (0 eşleşme),
    #   ama içe aktarımda TANI MESAJI BASIYOR — tabloyu kirletmesin diye
    #   stdout geçici olarak yutuluyor.
    import contextlib
    with contextlib.redirect_stdout(io.StringIO()):
        import renkler
    boyalar = set(renkler.BOYALAR)
    o["renk"] = len(boyalar)
    # ═══ RENK EKSENİ — `§8`in TERS SINIFI, 2 Eylül 2026'da eklendi ═══
    # Yukarıdaki ölçüm VERİDEN başlıyor: "kullanılan ama dizinsiz kimlik".
    # Bu ise RENKTEN başlıyor: "rengi olan ama dizinsiz kimlik".
    # İkisi AYNI SORU DEĞİL ve kümeleri de aynı değil:
    #   · renksiz + künyesiz + kullanılan  → yalnız üstteki bulur
    #   · renkli  + künyesiz + KULLANILMAYAN → yalnız buradaki bulur (🟡 ölü renk)
    # Doğuran vaka: üç dosya bağlandı, RENK kontrol edildi (`§8`: renksiz
    # kimlik boyanmaz) ama KÜNYE kontrol edilmedi ⇒ dizinde görünmeyen
    # üç kimlik çizilmeye başladı (apaci-ovalar · komanci · farukiler),
    # dördüncüsü (panama-cumhuriyeti) 16 Ağustos'tan beri açıktı.
    # ⚠️ `harita:` TAKMA ADLARI HARİÇ — `diz` kümesi onları zaten içeriyor.
    #   Hariç tutulmazsa `hicaz`/`suud` gibi kimlikler SAHTE ALARM verir:
    #   künye `id`leri yoktur ama bir künye onlara `harita:` ile işaret eder.
    #   Ölçüldü: süzgeç kapatılınca 6 sahte alarm doğuyor.
    o["renk_kunyesiz"], o["renk_olu"] = renk_kovalari(boyalar, diz, kul)
    # 🆕 AYNA KOVASI — renksiz künye (3 Eylül 2026). `girdi.oku_devletler()`
    #    kullanılıyor: `harita:` ile `id`yi EŞLEŞTİRMEK gerekiyor ve
    #    `kimlik_evreni()`nin `diz` kümesi ikisini BİRLEŞTİRİYOR, yani
    #    eşleşmeyi taşımıyor. Kendi regex'imi yazmıyorum (`§11`).
    _kn = {k["id"]: (k.get("harita") or "") for k in girdi.oku_devletler()}
    # 🆕 19 Eylül 2026: `v:kid` ayrı sayılır, üçüncü kova (`renksiz_kovalari`).
    o["renksiz_delik"], o["renksiz_sessiz"], o["renksiz_tabi"] = \
        renksiz_kovalari(boyalar, set(_kn), _kn, kul, v_kid_sayaci(Y))
    # 🆕 20 Eylül 2026 (SAYAC-EVREN-0920): sessiz kova ikiye bölünür — `katman_evreni()`
    #    (sınır/kronoloji/savaş/kişi). `kul` DEĞİŞMEDİ; `o["renksiz_sessiz"]` toplam kalır.
    _kat, o["katman_dosya"] = katman_evreni()
    o["renksiz_baska"], o["renksiz_gercek"] = sessiz_bol(o["renksiz_sessiz"], _kat)
    # 🆕 1 EKİM 2026 — `boya_gerekli:true` BEYANLI kova AYRILDI.
    #
    # 🔴 Sebep ölçülmüş bir KAYIP: 1281-öncesi ve 500-1000 kampanyaları 170
    # künye açtı ve her birine `boya_gerekli:true` yazdı — yani "bu künyenin
    # boyası YOK ve bunu BİLİYORUM, tam inşa koşusunu bekliyor" beyanı.
    # Ama bu dal o alanı okumuyordu ve 170'ini "GERÇEK SESSİZ BORÇ" sayıyordu:
    # sayı 12 → 188 diye sıçradı ve sabah bakan biri bunu ÇÖKÜŞ sanırdı.
    #
    # `CLAUDE.md §11` "boş küme her öngörüyü doğrular" ailesinin tersi:
    # burada DOLU bir beyan, okunmadığı için bir kusur gibi görünüyordu.
    # Beyanlı borç ile sessiz borç AYNI ŞEY DEĞİLDİR:
    #   beyanlı → kayda geçmiş bir BEKLEYİŞ (boya koşuyu bekliyor)
    #   sessiz  → görülmemiş bir DELİK
    # İkisini tek sayıda toplamak, ikinciyi birincinin içinde gizler.
    _beyan = set()
    try:
        for k in girdi.oku_devletler():
            if k.get("boya_gerekli"):
                _beyan.add(k["id"])
    except Exception:                                          # noqa: BLE001
        _beyan = set()
    o["renksiz_beyanli"] = sorted(i for i in o["renksiz_gercek"] if i in _beyan)
    o["renksiz_gercek"] = [i for i in o["renksiz_gercek"] if i not in _beyan]
    o["padisah"] = len(re.findall(r'\{\s*id:\s*"', _oku("data/padisahlar.js")))
    o["portre"] = len(glob.glob("assets/portreler/*.jpg"))
    o["kart"] = len(re.findall(r"\bovgu:", _oku("data/padisahlar.js") + _oku("data/kisiler.js")))
    o["kisi_kaynak"] = kisi_kaynak_say()

    m = re.search(r"^BOLGE\s*=.*$", _oku("arac/uret_petek.py"), re.M)
    o["bolge"] = m.group(0).split("=", 1)[1].strip() if m else "?"

    # denetle.py'nin kendi hükümleri — yeniden hesaplamıyoruz, ONA soruyoruz
    try:
        c = subprocess.run([sys.executable if "py" not in sys.executable else "py",
                            "arac/denetle.py"], capture_output=True, timeout=900)
        cik = (c.stdout or b"").decode("utf-8", "replace")
    except Exception:
        cik = ""
    for ad, anahtar in (("d1", r"Değişmez 1 .*?(✓|✗)\s*(.*)"),
                        ("d1b", r"Değişmez 1b\s*(✓|✗)\s*(.*)"),
                        ("d2", r"Değişmez 2 \s*(✓|✗)\s*(.*)"),
                        ("d2s", r"Değişmez 2s\s*(✓|✗)\s*(.*)"),
                        ("d2i", r"Değişmez 2i\s*(✓|✗)\s*(.*)"),
                        ("d2t", r"Değişmez 2t\s*(✓|✗)\s*(.*)"),
                        ("konum", r"konum:\s*(.*)")):
        mm = re.search(anahtar, cik)
        o[ad] = (" ".join(mm.groups())).strip() if mm else "ölçülemedi"

    try:
        o["surum"] = re.search(r'window\.SURUM\s*=\s*"(r\d+)"', _oku("index.html")).group(1)
    except Exception:
        o["surum"] = "?"
    try:
        o["commit"] = subprocess.check_output(["git", "rev-parse", "--short", "HEAD"]).decode().strip()
    except Exception:
        o["commit"] = "?"
    return o


def tablo(o):
    s = []
    s.append("| Katman | Ölçülen durum |")
    s.append("|---|---|")
    s.append("| Yerleşim (motorun okuduğu) | **%d** nokta, %d girdi dosyası%s |"
             % (o["yerlesim"], o["girdi_dosya"], kaynak_zayif_eki(o["kaynak_zayif"])))
    s.append("| Kronoloji | %s |" % kronoloji_satiri(o["kronoloji"]))
    s.append("| Değişmez 1 — sahipsizlik | %s |" % o["d1"])
    s.append("| Değişmez 1b — iç boşluk | %s |" % o["d1b"])
    s.append("| Değişmez 2 — Osmanlı senkronu | %s |" % o["d2"])
    s.append("| Değişmez 2s — yabancı senkron | %s |" % o["d2s"])
    s.append("| Değişmez 2i — işgal senkronu | %s |" % o["d2i"])
    s.append("| Değişmez 2t — kırılmasız madde | %s |" % o["d2t"])
    s.append("| Konum denetimi | %s |" % o["konum"])
    s.append("| Devletler dizini | **%d** künye · **%d** renk (`renkler.py`) |"
             % (o["devlet"], o["renk"]))
    # ⚠️ KAPSAM SATIRIN YANINDA YAZILIR. ÇAPRAZ AKDENİZ (6 Ağustos) haklı
    # olarak uyardı: bu sayı "BUGÜN HARİTADA BOYANAN" sorusunun cevabı.
    # `ek10-12` merge edilince başka bir sayı olur (47/365). İki sayı da
    # doğru, ama AYNI SORUNUN cevabı değil — kapsam yazılmazsa okuyan
    # hangisini gördüğünü bilmez.
    # 🔴 İMLEÇ ŞARTA BAĞLANDI — eskiden SABİT 🔴 idi ve o zaman doğruydu:
    # satır hiç sıfır olmamıştı. `__BOSLUK__` kendi kovasına çıkınca sayı
    # 0'a düştü ve "🔴 0 kimlik" diye okunaksız bir satır çıktı.
    # 📌 Küçük ama gerçek: bir gösterge, ölçtüğü şey sıfırlanabilir hâle
    #   gelince yalan söylemeye başlar. Kovayı ayırmak imleci de bozdu.
    s.append("| Dizinsiz harita kimliği | %s **%d** kimlik / %d pencere "
             "karşılıksız · *kapsam: `girdi.py`nin okuduğu %d dosya, `s:`+`isg:` "
             "alanları — bağlanmamış partiler HARİÇ* |"
             % ("🔴" if o["kimlik_eksik"] else "✓",
                o["kimlik_eksik"], o["kimlik_eksik_pencere"], o["girdi_dosya"]))
    # 🟡 KASITLI BOŞLUK — kusur DEĞİL ama SAYILIR. Elenirse deyim görünmez
    # olur; sayılırsa yanlış yere yazıldığında görünür.
    s.append("| Kasıtlı boşluk kimliği | %s **%d** kimlik / %d pencere · "
             "*`__BOSLUK__` — hiçbir künyenin kapsamadığı dilim; en yakın "
             "kimliğe İTİLMEDİ (`§3.5.1`). Kusur değil, BEYAN* |"
             % ("🟡" if o["kasitli_bosluk"] else "✓",
                o["kasitli_bosluk"], o["kasitli_bosluk_pencere"]))
    # KAPSAM YİNE SATIRIN YANINDA: bu ölçüm RENKTEN başlar, üstteki VERİDEN.
    # İkisi ayrı soru; tek satıra sıkıştırmak hangisinin görüldüğünü gizler.
    s.append("| Renkli-künyesiz kimlik | %s **%d** çiziliyor ama dizinsiz%s · "
             "*kapsam: `renkler.py` BOYALAR − (künye `id` ∪ `harita:`)* |"
             % ("🔴" if o["renk_kunyesiz"] else "✓",
                len(o["renk_kunyesiz"]),
                (" · 🟡 %d ölü renk (kullanılmıyor)" % len(o["renk_olu"]))
                if o["renk_olu"] else ""))
    # 🆕 AYNA: üstteki satır "rengi VAR, künyesi YOK" der; bu "künyesi ve
    # GÖVDESİ var, rengi YOK" der. İkisi ters yönlerdir ve tablo 3 Eylül
    # 2026'ya kadar YALNIZ birincisini soruyordu.
    # 🆕 20 Eylül 2026: sessiz kova ÜÇ sayıyla — haritada kullanılıyor (delik) ·
    # yalnız başka katmanda · hiçbir yerde (gerçek borç). Toplanmaz, ayrı okunur.
    kd = o["katman_dosya"]
    s.append("| Renksiz künye — HARİTA DELİĞİ | %s **%d** kimlik haritada "
             "(`s:`/`isg:`) kullanılıyor ama BOYANMIYOR%s%s%s%s · *kapsam: künye `id` ∪ "
             "veride kullanılan − BOYALAR(`harita:` varsa o) · `v:kid` ayrı kova · "
             "katman evreni: `index.html`in yüklediği %d sınır · %d kronoloji/olay · "
             "%d savaş · %d kişi dosyası (kimlik alanları `durum_tablosu.py`de) · "
             "`__BOSLUK__` muaf* |"
             % ("🔴" if o["renksiz_delik"] else "✓",
                len(o["renksiz_delik"]),
                (" · 🟡 **%d** hiçbir yerde (gerçek sessiz borç)"
                 % len(o["renksiz_gercek"])) if o["renksiz_gercek"] else "",
                (" · 🟢 %d BEYANLI boya borcu (`boya_gerekli:true` — tam inşa "
                 "koşusunu bekliyor, sessiz DEĞİL)"
                 % len(o.get("renksiz_beyanli") or [])) if o.get("renksiz_beyanli") else "",
                (" · ⚪ %d yalnız sınır/kronoloji/savaş/kişi katmanında (borç değil)"
                 % len(o["renksiz_baska"])) if o["renksiz_baska"] else "",
                (" · ⚪ %d tâbi-çizili (yalnız `v:kid`, delik değil)"
                 % len(o["renksiz_tabi"])) if o["renksiz_tabi"] else "",
                kd["sinir"], kd["kronoloji"], kd["savas"], kd["kisi"]))
    s.append("| Padişah · kartvizit | %d kayıt · %d portre · **%d** kartvizit dolu |"
             % (o["padisah"], o["portre"], o["kart"]))
    s.append("| Kişi kaynağı | %s |" % kisi_kaynak_satiri(o["kisi_kaynak"]))
    s.append("| Harita penceresi | `%s` |" % o["bolge"])
    s.append("| Yayın | **%s** · `%s` |" % (o["surum"], o["commit"]))
    return "\n".join(s)


if __name__ == "__main__":
    if "--sina" in sys.argv:          # C13 — I/O'suz, saf fonksiyon üstünde
        raise SystemExit(_sina())
    o = olc()
    t = tablo(o)
    print(t)
    if o["kimlik_eksik_ad"]:
        print("\n🔴 DİZİNSİZ KİMLİK: %s" % ", ".join(o["kimlik_eksik_ad"]))
    if o["renk_kunyesiz"]:
        print("\n🔴 RENKLİ-KÜNYESİZ (çiziliyor, dizinde yok): %s"
              % ", ".join(o["renk_kunyesiz"]))
    if o["renk_olu"]:
        print("🟡 ÖLÜ RENK (dizinsiz ama veride kullanılmıyor): %s"
              % ", ".join(o["renk_olu"][:20]))
    if o["renksiz_gercek"]:
        print("🟡 GERÇEK SESSİZ BORÇ (künye var, hiçbir katmanda yok): %s"
              % ", ".join(o["renksiz_gercek"]))
    if o["kaynak_zayif"].get("adlar"):
        print("🟡 KAYNAK_ZAYIF İŞARETLİ (kaynak var ama dayanılamıyor, beyanlı): %s"
              % ", ".join(o["kaynak_zayif"]["adlar"]))
    if "--yaz" in sys.argv:
        # 12 Ekim 2026: tablo CLAUDE.md'den DURUM-TABLOSU.md'ye taşındı (her oturumun
        # açılış bedelinden çıksın diye). Başlık deseni aynı kaldı.
        y = "DURUM-TABLOSU.md"
        h = _oku(y)
        nl = "\r\n" if "\r\n" in h else "\n"
        # §1.5 basligindan sonraki ILK tabloyu degistir
        m = re.search(r"(## 1\.5 [^\r\n]*(?:\r?\n)+)((?:\|[^\r\n]*(?:\r?\n))+)", h)
        if not m:
            raise SystemExit("!! §1.5 tablosu bulunamadi — elle bakilmali")
        yeni = m.group(1) + t.replace("\n", nl) + nl
        io.open(y, "w", encoding="utf-8", newline="").write(h[:m.start()] + yeni + h[m.end():])
        print("\nDURUM-TABLOSU.md guncellendi.")
