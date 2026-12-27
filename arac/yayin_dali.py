"""YAYIN DALI — main'den `yayin` dalını üretir (26 Aralık 2026; karar: denetim/VERITABANI-REFORM-KARARI-1225.md, 3. karar).

NEDEN: Pages bugün "legacy, main, /" kipinde ve TÜM depoyu (denetim/, veri-kaynak/, arsiv/…)
yayınlıyor; depo 1,37 GB. Yayın dalı yalnız site dosyalarını taşır. Dal AYNI depoda, YETİM (üst
commit'siz) ve her yayında TEK commit'e yenilenir. Blob'lar main'dekilerle AYNI (içerik adresli)
olduğundan dal depoya ~0 bayt ekler (yalnız tree + commit + `.nojekyll`).

KULLANIM (hepsi yerel; hiçbiri push etmez, `--it` hariç):
  py arac/yayin_dali.py                 # `yayin` dalını yerelde (yeniden) kurar
  py arac/yayin_dali.py --kuru          # yalnız boyut/ölçü yaz, dal değişmez
  py arac/yayin_dali.py --cikar <klasör># site dosyalarını YENİ/BOŞ klasöre aç (yerel sunucu sınaması)
  py arac/yayin_dali.py --it --onayli   # origin/yayin'i `--force-with-lease` ile yeniler (YALNIZ yayin dalı)
  py arac/yayin_dali.py --main --it --onayli
                                        # HEAD yerine origin/main'den kurar (checkout geride olsa da).
                                        # Push kapısının çağırdığı komut ve düşen itmenin YENİDEN DENEMESİ.

TEKRARLANABİLİR: aynı main commit'i ⇒ aynı tree ⇒ "değişmedi" der, yeni commit yazmaz.
`?v=rNN` DAMGASI: dosya damgaları ve `window.SURUM` main'de push kapısı tarafından yazılmıştır;
bu betik index.html'e DOKUNMAZ, olduğu gibi taşır (`surum_damgala.py --yayin` kapıdadır).
Betik taşınan index.html'deki SURUM'u ve her `?v=` damgalı yerel dosyanın pakette varlığını sınar
(eksik ⇒ çıkış 2, dal yazılmaz).

DIŞLANANLAR (site dilim kipinde istemez; ölçüldü 26.12.2026, bkz. TAM_HAVUZ):
  data/devlet_parcalar*.js · data/donem_parcalar.js · data/dolgu_parcalar*.js  (~165 MB)
  Bedel: `?parca=0` geri dönüş yolu ve dilim indirmesi tamamen düşerse tam-havuz yedeği yayın
  dalında ÇALIŞMAZ (404). Geri dönüş: Pages kaynağını `main`e çevirmek.

ÇIKIŞ: 0 temiz · 1 sınır aşıldı · 2 ölçülemedi/eksik · 3 kullanım.
GİT GEÇMİŞİNE DOKUNMAZ: main'e yazmaz, geçmişi yeniden yazmaz. Force push yalnız `yayin` dalına ve
yalnız `--it --onayli` ile; ONAY EMRE'DEN kendi ekranında alınır (CLAUDE.md "Bildirim = onay değil").
"""
import os, re, shutil, subprocess, sys, tempfile

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import yayin_paketle as yp

DAL = "yayin"
# Bu betiğin itebileceği TEK refspec. `git()` başka her push'u reddeder (zorla itme yalnız `yayin`e).
IZINLI_REFSPEC = "refs/heads/yayin:refs/heads/yayin"
KAYNAK = "HEAD"           # `--main` ile "origin/main"
# Dilim kipinde (data/parca_manifest.js var) site bu tam havuzları İSTEMEZ; yalnız `?parca=0`
# ve manifestsiz eski düzende istenir (js/geo_coz.js TAM_DEVLET/TAM_DONEM, js/app.js DOLGU_DOSYALAR).
TAM_HAVUZ = re.compile(r"^data/(devlet_parcalar(_\d+)?|donem_parcalar|dolgu_parcalar(_\d+)?)\.js$")
SINIR_MB = 900


def git(*a, env=None, girdi=None):
    if a and a[0] == "push":
        refler = [x for x in a[1:] if not x.startswith("-") and x != "origin"]
        if refler != [IZINLI_REFSPEC]:
            raise RuntimeError("REDDEDİLDİ: bu betik yalnız `yayin` dalını iter, istenen: %s" % refler)
    e = dict(os.environ); e.update(env or {})
    r = subprocess.run(["git"] + list(a), cwd=KOK, capture_output=True, env=e, input=girdi)
    if r.returncode:
        raise RuntimeError("git %s: %s" % (" ".join(a[:2]), r.stderr.decode("utf-8", "replace")[-300:]))
    return r.stdout.decode("utf-8", "replace").strip()


def dosyalar():
    """(göreli yol, bayt) — git'in İZLEDİĞİ site dosyaları, tam havuzlar hariç; KAYNAK ağacından."""
    cikti = []
    for d in yp.KOK_DOSYALAR:
        r = subprocess.run(["git", "cat-file", "-s", KAYNAK + ":" + d], cwd=KOK, capture_output=True)
        if r.returncode == 0:
            cikti.append((d, int(r.stdout)))
    ls = git("ls-tree", "-r", "-l", "-z", KAYNAK, "--", *yp.KLASORLER)
    for s in ls.split("\0"):
        if not s.strip():
            continue
        meta, yol = s.split("\t", 1)
        bayt = int(meta.split()[3])
        if not TAM_HAVUZ.match(yol):
            cikti.append((yol, bayt))
    return cikti


def olc(liste):
    """Taşınacak kümeyi sına: zorunlu dosyalar, ?v= damgalı her dosya, SURUM, boyut."""
    adlar = {y for y, _ in liste}
    sorun = []
    for z in yp.ZORUNLU:
        if z not in adlar:
            sorun.append("EKSİK ZORUNLU: " + z)
    idx = git("show", KAYNAK + ":index.html")
    m = re.search(r'window\.SURUM\s*=\s*"(r\d+)"', idx)
    surum = m.group(1) if m else None
    if not surum:
        sorun.append("index.html'de window.SURUM yok")
    for u in sorted(set(re.findall(r'(?:src|href)="((?:js|css|data)/[^"?#]+)\?v=r\d+"', idx))):
        if u not in adlar:
            sorun.append("index.html'in istediği dosya pakette yok: " + u)
    buyuk = [(y, b) for y, b in liste if b > yp.TEK_DOSYA_MB * 1048576]
    for y, b in buyuk:
        sorun.append("TEK DOSYA > %d MB: %s" % (yp.TEK_DOSYA_MB, y))
    toplam = sum(b for _, b in liste) / 1048576
    return surum, toplam, sorun


def dal_kur(liste, surum):
    """Geçici indekste ağacı kur, yetim commit yaz, refs/heads/yayin'i güncelle. Değişmediyse False."""
    gecici = tempfile.mkdtemp(prefix="yayin-idx-")
    env = {"GIT_INDEX_FILE": os.path.join(gecici, "idx")}
    try:
        girdi = "".join("%s\0" % y for y, _ in liste).encode("utf-8")
        # KAYNAK ağacından doğrudan indekse: working tree'ye (üretilmiş/eksik dosyalara) bağımlı DEĞİL.
        git("read-tree", KAYNAK, env=env)
        tum = set(git("ls-files", "-z", env=env).split("\0")) - {""}
        tut = {y for y, _ in liste}
        cikar = sorted(tum - tut)
        if cikar:     # `git rm --cached` KAYNAK≠HEAD iken reddeder; update-index etmez
            git("update-index", "--force-remove", "-z", "--stdin", env=env,
                girdi="".join("%s\0" % y for y in cikar).encode("utf-8"))
        bos = git("hash-object", "-w", "--stdin", girdi=b"")
        git("update-index", "--add", "--cacheinfo", "100644,%s,.nojekyll" % bos, env=env)
        tree = git("write-tree", env=env)
    finally:
        shutil.rmtree(gecici, ignore_errors=True)
    try:
        eski = git("rev-parse", "--verify", "-q", "refs/heads/%s^{tree}" % DAL)
    except RuntimeError:
        eski = None
    if eski == tree:
        return False, tree
    main_sha = git("rev-parse", "--short", KAYNAK)
    msg = "yayin %s · main %s · yalnız site dosyaları (arac/yayin_dali.py)" % (surum, main_sha)
    c = git("commit-tree", tree, "-m", msg)
    git("update-ref", "refs/heads/" + DAL, c)
    return True, tree


def cikar_engeli(klasor):
    """Hedef yoksa ya da boş klasörse None. Hiçbir şey SİLİNMEZ (yanlış yol gerçek klasörü götürmesin)."""
    if os.path.lexists(klasor) and not (os.path.isdir(klasor) and not os.listdir(klasor)):
        return "--cikar: hedef var ve boş değil, silmiyorum: %s" % klasor
    return None


def cikar(klasor):
    os.makedirs(klasor, exist_ok=True)
    p = subprocess.Popen(["git", "archive", "--format=tar", "refs/heads/" + DAL], cwd=KOK, stdout=subprocess.PIPE)
    subprocess.run(["tar", "-x", "-C", klasor], stdin=p.stdout, check=True)
    p.wait()
    n = sum(len(f) for _, _, f in os.walk(klasor))
    print("açıldı: %s (%d dosya)" % (klasor, n))


def it():
    """Yerel `yayin`i origin'e iter. Beklenen uzak değer açıkça verilir: tek-dallı klonda
    `origin/yayin` izleme ref'i olmaz, yalın `--force-with-lease` orada çalışmaz."""
    uzak = git("ls-remote", "origin", "refs/heads/" + DAL).split()
    eski = uzak[0] if uzak else ""
    agac = git("rev-parse", "refs/heads/%s^{tree}" % DAL)
    if eski:
        git("fetch", "--quiet", "--no-tags", "origin", "refs/heads/" + DAL)
        if git("rev-parse", eski + "^{tree}") == agac:
            print("origin/%s zaten güncel" % DAL)
            return
    git("push", "--force-with-lease=refs/heads/%s:%s" % (DAL, eski), "origin", IZINLI_REFSPEC)
    print("origin/%s güncellendi" % DAL)


def main(arg):
    global KAYNAK
    KAYNAK = "origin/main" if "--main" in arg else "HEAD"
    kuru = "--kuru" in arg
    if "--cikar" in arg:
        i = arg.index("--cikar") + 1
        if i >= len(arg) or arg[i].startswith("--"):
            print("--cikar bir klasör ister."); return 3
        engel = cikar_engeli(arg[i])
        if engel:
            print(engel); return 3
    if KAYNAK == "HEAD" and git("status", "--porcelain", "--untracked-files=no"):
        print("UYARI: ağaç kirli; dal yine de HEAD commit'inden kurulur (kirli dosyalar girmez).")
    try:
        git("fetch", "origin", "--quiet")
        geri = int(git("rev-list", "--count", KAYNAK + "..origin/main"))
        if geri and "--serbest" not in arg:
            print("HEAD origin/main'in %d commit gerisinde; önce güncelle (ya da --serbest)." % geri)
            return 2
    except RuntimeError as e:
        print("ölçülemedi (fetch):", e); return 2
    liste = dosyalar()
    surum, mb, sorun = olc(liste)
    print("taşınacak: %d dosya · %.1f MB · SURUM %s · %s %s" % (len(liste), mb, surum, KAYNAK, git("rev-parse", "--short", KAYNAK)))
    if sorun:
        for s in sorun:
            print("✗", s)
        return 2
    if mb > SINIR_MB:
        print("YAYIN BOYUTU SINIRI AŞILDI (%d MB)" % SINIR_MB); return 1
    if kuru:
        return 0
    degisti, tree = dal_kur(liste, surum)
    print("yayin dalı: %s (tree %s)" % ("YENİLENDİ" if degisti else "değişmedi", tree[:10]))
    if "--cikar" in arg:
        cikar(arg[arg.index("--cikar") + 1])
    if "--it" in arg:
        if "--onayli" not in arg:
            print("--it için --onayli gerekir (Emre onayı kendi ekranında)."); return 3
        it()
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main(sys.argv[1:]))
    except RuntimeError as e:
        print("ölçülemedi:", e); sys.exit(2)
