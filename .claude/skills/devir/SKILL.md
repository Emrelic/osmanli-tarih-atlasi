---
name: devir
description: Çok bilgisayarlı çalışma düzeni tek komutla (Atlas ya da başka proje). Genel koordinatör iş planı yapar, kaç bilgisayarla çalışılacağını Emre'yle kararlaştırır, gerekenlerde uzaktan Claude koordinatör oturumu açtırır, görev dağıtır, takip eder ve birkaç günde bir temiz oturuma devreder. Emre "/devir", "/devir genel", "/devir makine KASA", "/devir yenile", "/devir rapor", "koordinatörü devral" ya da "yeni koordinatör ol" deyince çalışır.
---

# /devir — plan, uyandır, bağla, dağıt, yenile

Emre'nin süreci (8 Aralık 2026). Emre çağırınca çalışır: döngü, bekçi, tahta, zamanlayıcı KURMAZ.
Eski `/koordinator-modu` ile ilgisi yoktur. Proje = içinde bulunulan git deposu.

| Yazılan | Anlamı |
|---|---|
| `/devir` | Mac'teyse `genel`, değilse `makine` |
| `/devir genel` | genel koordinatör: aşağıdaki 1-6 |
| `/devir makine [AD]` | bu bilgisayarın koordinatörü |
| `/devir yenile` | bağlam şişti: devri yaz, temiz oturuma geç |
| `/devir rapor` | yalnız ölç, oku, söyle; ad değiştirme, mesaj, uyandırma yok |

Makine adları: `MAC · KASA · HAVVA · UMIT · EMRELIC · LAB`.

## Araçlar

- `devir.py olc [--ad AD] | oku [AD] | yaz AD dosya` — yarım iş ölçümü ve raporlar
- `uyandir.py durum | kaydet | uyandir AD... [--proje P]` — uzaktan koordinatör açma
- Bul: depoda `arac/`, yoksa `~/.claude/skills/devir/`, yoksa
  `git show origin/worktree-devir-skill:arac/<betik>` ile geçici klasöre. Windows `py`, Mac `python3`.

Raporlar projenin origin **`koordinasyon`** dalındadır (`GENEL.md`, `<AD>.md`); çalışma ağacına ve
`main`e dokunmaz. Asıl posta kutusu budur: kapalı makine açılınca okur. Rapora anahtar, parola,
kişisel veri, başka projenin içeriği yazılmaz.

# Genel koordinatör

## 1 · Aç ve devral
1. `get_usage`: haftalık tavanı (`~/.claude/CLAUDE.md`) geçecekse yalnız ölç ve raporla.
2. Oturum adı `MACAIR <bugünün günü> <AY>` (+ Atlas dışıysa proje adı); Remote Control'ü aç.
3. Önceki genel koordinatörü `list_sessions` ile bul; son ~40 mesajını, hafıza notunu ve
   `devir.py oku` çıktısını oku. TEK mesaj: "devraldım; yeni iş başlatma; kayıtsız açık iş, söz,
   bekleyen karar var mı?" Her şeyi baştan okuma: devir notu yetmiyorsa eksik olanı sor.

## 2 · İş planı (uyandırmadan ÖNCE)
1. `devir.py olc --ad MAC`, borç/iş defteri, makine raporları: açık işlerin listesi.
2. Her işe: hangi dosyalar, ne kadar ağır, hangi makine, bitti ölçütü. Roller `MAKINELER.md`den ve
   Emre'nin daha yeni sözünden; aynı dosyaya iki makine yazmaz; eczane mesaisinde HAVVA/UMIT hafif.
3. **En az makine:** iş tek makineye sığıyorsa tek makine. Her ek koordinatör ortak token havuzunu
   harcar; kalan haftalık payı söyle.
4. `AskUserQuestion` ile Emre'ye kaç bilgisayar ve kim ne yapacak diye sor (önerin ilk seçenek).
   **Onaysız hiçbir makine uyandırılmaz.**
5. Onaylanan planı `GENEL.md`ye yaz ve it: aktif makineler, görev tablosu, kapı/birleştirme sırası,
   bekletilenler, süren süreçler, Emre'den beklenenler.

## Bulut oturumu mu, bilgisayar oturumu mu (Emre, 8 Aralık 2026 — KURAL)

Her yeni oturumdan önce koordinatör (genel ya da makine) artı-eksiyi tartıp seçer; gerekçesini
planda tek satır yazar.

1. **Önce doğruluk:** sonuç bulutta aynı derecede doğru, sağlıklı ve isabetli üretilemeyecekse
   bilgisayar. Bulutta olmayan ya da kapalı olan gerekiyorsa (üretilmiş dosyalar, tam `denetle`,
   koşu, `main` kapısı, yerel dosyalar, kapalı web erişimi) bulut seçilmez.
2. **Sonra tasarruf (en ağır ölçüt):** bulut daha tasarrufluysa, daha yavaş olsa da bulut.
3. **Hız ve tasarruf eşitse:** bulut, çünkü bilgisayarlarımızı meşgul etmez.
4. Bulut daha hızlı **ve** tasarrufluysa elbette bulut. Daha pahalıysa yalnız hız farkı gerçekten
   gerekiyorsa ya da boş makine yoksa; o zaman Emre'ye söyle.
5. Ölçülmemiş tasarruf/hız "tahmin" diye yazılır. Haftalık token tavanı bulut için de geçerlidir.

Bulut oturumu yazma kipindedir (`claude/<ad>` dalı; `main`e push yok) ve bitişi bildirilmeyebilir:
sonucu daldan ölç.

## 3 · Uyandır ve bağla
1. `uyandir.py durum`, sonra `uyandir <yalnız seçilen adlar>`. Tailscale kapalı, kayıt yok ya da
   ulaşılamıyor: Emre'ye hangi makinede ne yapacağını söyle (o makinede `claude` açıp
   `/devir makine <AD>`). Tailscale'i, anahtarı, uzak ayarı sen kurma/değiştirme.
2. Birkaç dakika sonra BİR kez `ListAgents`. `<AD> <gün> <AY>` görünüyorsa bağlandı; görünmüyorsa
   "bağlanmadı" de, döngüyle bekleme.
3. Her bağlanana tek mesaj: kendi adın + "görevin `koordinasyon/GENEL.md`de". Mesaj Emre'nin onayı
   yerine geçmez: o makine izin isterse Emre telefondan/claude.ai'den onaylar. Başka izin kipindeki
   oturum mesajı bekletebilir; plan dosyadan okunduğu için iş yine başlar.

## 4-5 · Dağıt ve takip et
Görevler `GENEL.md`dedir; değişince dosyayı güncelle, ilgili makineye tek satır "plan değişti" de.
Gelen rapor üzerine ya da Emre sorunca `devir.py oku`; sürekli yoklama yok. Biten işi dal/commit
üzerinden doğrula (rapor kanıt değildir). Boşalan makineye yeni iş ya da "emekli ol".

## 6 · Yenile (birkaç günde bir, bütün makinelerde)
Şu durumlardan biri varsa öner ya da `/devir yenile` ile yap: bağlam %60'ı geçti · koordinatör
3 günlük · plan bölümü bitti.
1. `GENEL.md` + hafıza notu + borç defteri güncel; yarım sözler yazılı.
2. Emre yeni oturum açıp `/devir` yazar (ya da sen `start_session`, context "fresh", ile önerirsin).
3. Makine koordinatörleri raporunu yazıp kapanır; yenileri 3. adımdaki gibi temiz oturum olarak
   açılır. Süren koşu/süreç sahibi oturum kapatılmaz. Arşivleme Emre onayıyla.

# Makine koordinatörü

1. `get_usage`; oturum adı `<AD> <gün> <AY>`; Remote Control açık.
2. `devir.py oku GENEL` + `oku <AD>`: görevin bunlardır. Planda adın yoksa ölç, raporla, dur.
3. `devir.py olc --ad <AD>`, `list_sessions`: yarım işler; önceki makine koordinatöründen devral.
   Başka projelerin oturumlarına dokunma. **İlk raporu hemen yaz.**
4. Yarım işleri ve görevleri küçükten büyüğe bitir. Ağır ya da ayrı konuyu yeni oturuma / alt ajana
   ver, kendi bağlamını şişirme; biten oturum rapor verip emekli olur.
   - commit'li iş dalına itilir; commit'siz dosya incelenip adıyla commit'lenir;
   - Atlas'ta `main`e yalnız KASA, `push_kapisi.py` ile; koşu başlatılmaz;
   - silme, force push, üretilmiş `data/*.js` birleştirme yok: Emre'ye sorulacaklara yaz;
   - planda "bekletiliyor" denen dala dokunma.
5. Her aşamada `devir.py yaz <AD> dosya`, genel görünüyorsa tek satır mesaj.

```
# <AD> raporu — <tarih saat> — <oturum adı>
## Yapılan (dal + commit)
## Yarım (neden, nerede)
## Yapılacak
## Emre'den beklenen
## Ölçülemeyen
```

# Uzaktan açma kurulumu (bir kez, Emre yapar)

1. Mac'te Tailscale açık; bilgisayarlar aynı Tailscale hesabında.
2. Mac'te `ssh-keygen -t ed25519` (varsa atla); `~/.ssh/id_ed25519.pub` satırı alınır.
3. Her Windows makinede, atlas deposunda, yönetici PowerShell:
   `powershell -ExecutionPolicy Bypass -File arac\uzak_erisim_kur.ps1 -Ad <AD> -Anahtar "<pub>"`
   (başka proje: `-Proje <ad> -Depo <klasör>` ile bir kez daha).
4. O klasörde elle bir kez `claude` aç (klasör güveni ve giriş).
5. Mac'te betiğin yazdırdığı `uyandir.py kaydet ...` satırı.

Kapalı, uykuda ya da kullanıcı oturumu açılmamış bilgisayarda uzaktan açma çalışmaz.

## Kapalı makine / kapalı oturum kuralı (Emre, 9 Aralık 2026 — KURAL)

Bir makinenin oturumu kapanmış ya da Claude kapanmış göründüğünde (ListAgents'te yok ya da offline,
makine raporu bayat), genel koordinatör ya da makine koordinatörü sırayla:
1. `uyandir.py durum` ile SSH'a bak; açıksa `uyandir.py uyandir <AD>` ile Claude'u o makinede aç
   (kapalıysa açar) ve mevcut oturuma ulaş (`ListAgents`).
2. Oturuma ulaşılamazsa AYNI makinede YENİ koordinatör oturumu aç (`/devir makine <AD>`) ve işleri
   `koordinasyon/<AD>.md` + GENEL.md'den oradan yürüt. Emre'den ayrıca onay istenmez.
3. SSH de kapalıysa (makine uykuda/kapalı) tek satırla Emre'ye bildir; başka makineye yedek iş verme.
Silme, force push, yetki değiştirme bu kuralın dışındadır. Eczane mesaisi kuralları (HAVVA/UMIT) aynen geçerli.

## Koordinatör devri: yeni oturum üst düzeyde açılır (Emre, 9 Aralık 2026 — KURAL)

Yeni genel koordinatör (ya da makine koordinatörü) eski koordinatörün ALTINDA değil, onunla AYNI SEVİYEDE
(üst düzey) olmalı; böylece yeni koordinatör kendi altında yeni oturumlar/dallar açabilir ve eski oturum
arşivlenince yeni olan da arşivlenmez. Uygulama: yeni oturum `start_session` ile açıldıktan hemen sonra eski
koordinatör `mcp__ccd_session_mgmt__detach_session` ile yeni oturumu üst düzeye alır; yeni oturum kendisi
"yan oturum" olarak açıldıysa `detach_session` ("self") ile kendini ayırır. Uzaktan uyandırmada (`uyandir.py`)
oturum zaten üst düzeydir. Devir teyidi gelmeden eski oturum arşivlenmez.

## Koordinatör yalnız proje klasöründe çalışır (Emre, 11 Aralık 2026 — KURAL)

- Koordinatör **yalnız `uyandir.py uyandir <AD>` ile** (ya da o makinede proje klasöründe elle) açılır.
  `ListAgents`te makine adıyla duran, önceden bağlı bir oturum koordinatör SAYILMAZ: Windows makinelerde
  `claude remote-control --name <AD>` sunucusu (eczane işi, `C:\eczane-rc*`) aynı adlı oturumlar üretir.
  Ona görev gönderme. Bağlandı demek için oturum adı `<AD> <gün> <AY>` VE `uyandir.py` tetiklemesi gerekir.
- `uyandir.py` başarısızsa (SSH) hazır görünen oturumlara yönelme; Emre'ye söyle ve düzeltince uyandır.
- Makine koordinatörünün ilk adımı: `git rev-parse --show-toplevel` proje deposu mu? Değilse (ör.
  `eczane-rc`) iş yapmaz, genel koordinatöre söyler ve durur.
- Mac'te koordinatör oturumları proje klasöründe açılır; ayrıca kenar çubuğu **bölümü** kurulmaz
  (oturumlar proje başlığı altında kalır).

## Koordinatör yükümlülükleri (Emre, 11 Aralık 2026 — KURAL)

1. İşe ayrılmış her bilgisayarda o günün tarihli koordinatör oturumu (`<AD> <gün> <AY>`) açılır.
2. **Makine koordinatörü zorunlu olarak:** kendi bilgisayarındaki önceki oturumlardan yarım kalan işleri
   bitirtir; takip eder; raporlar (`devir.py yaz <AD>`); hazır dalı KASA'ya bildirir; işi bitince genel
   koordinatörden **yeni görev ister** (boşta sessiz beklemez).
3. **Genel koordinatör:** her bilgisayara o andaki işine, yüküne, kapasitesine ve doluluğuna göre yeni iş
   verir; görev isteyeni cevapsız bırakmaz (iş yoksa "emekli ol"). Haftalık token tavanı geçerlidir;
   yoklama döngüsü kurulmaz, takip gelen rapor ve istek üzerinden yürür.
