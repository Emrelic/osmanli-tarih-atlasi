---
name: devir
description: Atlas koordinatör devri ve organizasyonu tek komutla. Mac'te genel koordinatör, öteki bilgisayarlarda makine koordinatörü açar - önceki koordinatörden devralır, yarım işleri ölçer, raporlatır, bitirtir ve yeni görev bölüşümü yapar. Emre "/devir", "/devir genel", "/devir makine KASA", "/devir rapor", "koordinatörü devral" ya da "yeni koordinatör ol" deyince çalışır.
---

# /devir — koordinatör devri ve organizasyon

Emre'nin isteği (8 Aralık 2026): birkaç günde bir her bilgisayarda bir koordinatör, Mac'te bir genel
koordinatör açılır; yarım işler bitirilip raporlanır, görevler yeniden bölüşülür. Emre çağırınca
çalışır: döngü, bekçi, tahta, zamanlayıcı KURMAZ. Eski `/koordinator-modu` ile ilgisi yoktur.

## Kip

| Yazılan | Anlamı |
|---|---|
| `/devir` | Mac'teyse `genel`, değilse `makine` |
| `/devir genel` | genel koordinatör (olağan yeri Mac) |
| `/devir makine [AD]` | bu bilgisayarın koordinatörü |
| `/devir rapor` | yalnız durum: ölç, raporları oku, söyle; oturum adı değiştirme, mesaj gönderme |

Makine adları: `MAC · KASA · HAVVA · UMIT · EMRELIC · LAB`. Ad `git config atlas.makine`de saklanır;
yoksa ve bilgisayar adından kesin anlaşılmıyorsa Emre'ye BİR kez sor.

## Betik

`arac/devir.py` (Windows `py`, Mac `python3`). Ağaçta yoksa (henüz `main`e girmediyse):
`git fetch origin worktree-devir-skill` sonra `git show origin/worktree-devir-skill:arac/devir.py`
çıktısını geçici klasöre yazıp oradan, depo klasöründeyken çalıştır.

- `devir.py olc [--ad AD]` — yarım worktree, stash, süren süreç, `main` dışı yeni dal
- `devir.py oku [AD]` — raporlar · `devir.py yaz AD <dosya>` — rapor yaz

Raporlar origin'deki **`koordinasyon`** dalında durur (`GENEL.md`, `KASA.md` …). Makine kapalıyken
de okunur: asıl posta kutusu budur, `SendMessage` yalnız "bak" demek içindir. Depo herkese açık
olabilir: rapora anahtar, parola, kişisel veri ve başka projelerin (EczAsist) içeriği yazılmaz.

## 0 · Her kipte önce

1. `get_usage`: haftalık tavanı (`~/.claude/CLAUDE.md` tablosu) geçecekse yalnız ölç ve raporla,
   yeni iş ya da oturum başlatma.
2. Oturum adı (`set_session_title` self): makinede `<MAKİNE> <gün> <AY>` (ör. `KASA 8 ARALIK`),
   genelde `MACAIR <gün> <AY>`. Gün ve ay BUGÜNÜN tarihidir.
3. Oturumlar birbirini görsün: bu oturumda Remote Control'ü aç (`set_remote_control` self).
   `get_settings`te Remote Control varsayılanı kapalıysa Emre'ye açmayı ÖNER (onaysız değiştirme).

## Genel koordinatör

1. **Devral:** `list_sessions` ile önceki genel koordinatörü bul; `list_events` ile son ~40 mesajını,
   hafızadaki en yeni koordinatör notunu ve `devir.py oku` çıktısını oku. Ona TEK mesaj gönder:
   "devraldım; yeni iş başlatma; kayıtlarda olmayan açık iş, söz, bekleyen karar var mı?"
2. **Ölç:** `devir.py olc --ad MAC` + borç defterinin en yeni hâli (`main` ya da en yeni borç dalı).
3. **Makineleri uyandır:** `python3 arac/uyandir.py durum`, sonra `uyandir` (açık bilgisayarlarda
   `Claude-RC-Bekci` görevini SSH ile tetikler; yalnız bu komut, başka uzak komut çalıştırma).
   Çıkış 2 (Tailscale kapalı) ya da kayıtsız makine: Emre'ye söyle, devam et. Tailscale'i, SSH
   anahtarını ve uzak makine ayarını sen kurma/değiştirme: kurulum aşağıda, Emre yapar.
   **Çağır:** `ListAgents`. Her makinenin en yeni oturumuna aşağıdaki emri gönder.
   Çevrimdışıysa mesaj kuyrukta bekler: "ulaştı" deme. Emre'ye kesin yolu söyle: **o bilgisayarda
   yeni oturum açıp `/devir makine <AD>` yazmak** (başka oturumun mesajı Emre'nin onayı sayılmaz,
   o makinede kendiliğinden oturum açtıramaz).
4. **Görev bölüşümü:** `GENEL.md` yaz ve it. Bölümler: tarih ve koordinatör oturumu · makine
   başına görev tablosu (görev, dal/dosya, bitti ölçütü) · `main` kapısı sırası · bekletilen dallar
   ve neden · süren koşu · Emre'den beklenen kararlar. Roller `MAKINELER.md`den ve Emre'nin daha
   yeni sözünden; aynı dosyaya iki makine yazmaz; eczane mesai kuralları geçerli.
5. **Raporları işle:** gelen/okunan her makine raporunu yarım işlerle eşle, `GENEL.md`yi güncelle.
6. **Kapat:** hafıza notu (öncekinin yerine geçtiğini yaz) · borç defteri · biten eski
   koordinatörleri arşivlemeyi öner (süren koşu/süreç sahibi oturum arşivlenmez) · sonraki
   `/devir` için 3 gün sonrasını öner.

### Makinelere emir (tek mesaj)

```
<AD> için emir: Emre /devir ile istedi. Bu bilgisayarda yeni bir oturumda `/devir makine <AD>`
çalıştırılsın (kendin açamıyorsan kart koy, Emre onaylasın). Skill ağaçta yoksa:
git fetch origin worktree-devir-skill && git show origin/worktree-devir-skill:.claude/skills/devir/SKILL.md
Görevin: origin `koordinasyon` dalında GENEL.md. Gönderen: <genel oturum adı>.
```

### Uzaktan uyandırma kurulumu (bir kez, Emre yapar)

1. Mac'te Tailscale açık; her bilgisayar aynı Tailscale hesabında.
2. Mac'te anahtar: `ssh-keygen -t ed25519` (varsa atla); `~/.ssh/id_ed25519.pub` satırı alınır.
3. Her Windows makinede yönetici PowerShell:
   `powershell -ExecutionPolicy Bypass -File arac\uzak_erisim_kur.ps1 -Anahtar "<pub satırı>"`
4. Mac'te betiğin sonunda yazdığı `uyandir.py kaydet ...` satırı (kayıt depoya girmez).

Kapalı ya da uykudaki bilgisayar uyandırılamaz. Bekçi görevi yalnız Remote Control'ü ayağa
kaldırır; `/devir makine` yine o makinenin oturumunda (telefondan/claude.ai'den) yazılır.

## Makine koordinatörü

1. `devir.py oku GENEL` ve kendi önceki raporun (`devir.py oku <AD>`).
2. `devir.py olc --ad <AD>` + `list_sessions` ile bu makinedeki atlas oturumları; önceki makine
   koordinatörü varsa ondan devral. Başka projelerin oturumlarına dokunma.
3. **İlk raporu hemen yaz** (yarım işler listesi), sonra işe başla.
4. **Yarım işleri bitir,** küçükten büyüğe, her parçadan sonra dur/devam kararı:
   - commit'li ama itilmemiş iş dalına itilir; commit'siz dosya önce incelenir, adıyla commit'lenir;
   - `main`e yalnız KASA, yalnız `push_kapisi.py` ile; koşu BAŞLATILMAZ;
   - silme (dal, worktree, dosya, oturum), force push ve üretilmiş `data/*.js` birleştirme yok:
     Emre'ye sorulacaklar listesine yaz;
   - `GENEL.md`de "bekletiliyor" denen dala dokunma.
5. **Rapor:** `devir.py yaz <AD> <dosya>`; sonra genel koordinatör görünüyorsa tek satır mesaj.

```
# <AD> raporu — <tarih saat> — <oturum adı>
## Yapılan (dal + commit)
## Yarım (neden, nerede)
## Yapılacak
## Emre'den beklenen
## Ölçülemeyen
```

6. İş bitince biten oturumları emekli etmeyi öner; kendi oturumun rapordan sonra kapanabilir.
