---
name: devir
description: Çok bilgisayarlı çalışma düzeni tek komutla (Atlas ya da başka proje). Yeni genel koordinatör eski koordinatörün işini devralır, alt oturumları emekli eder ya da üstlenir, bütün bilgisayarlarda koordinatör oturumu açtırır/bağlar, içtima alıp durum raporu ve toplu iş planı çıkarır. Emre "/devir", "/devir genel", "/devir makine KASA", "/devir yenile", "/devir rapor", "/devir içtima", "/devir tam", "tam devir", "koordinatörü devral" ya da "yeni koordinatör ol" deyince çalışır.
---

# /devir — devral, topla, bağla, içtima, plan

Emre'nin süreci (8 Aralık 2026; 15 Aralık 2026'da 10 maddeye genişletildi). Emre çağırınca çalışır:
döngü, bekçi, tahta, zamanlayıcı KURMAZ. Proje = içinde bulunulan git deposu.

| Yazılan | Anlamı |
|---|---|
| `/devir` | Mac'teyse `genel`, değilse `makine` |
| `/devir genel` | genel koordinatör: aşağıdaki A-J adımları |
| `/devir tam` | A-J + **bütün bilgisayarlarda bugünün tarihli yeni oturum**: aç, bağla, topla, emekli et, yarım işi başlat (aşağıda "Tam devir") |
| `/devir makine [AD]` | bu bilgisayarın koordinatörü (aşağıda) |
| `/devir içtima` | yalnız H-J: içtima al, rapor ver, toplu plan |
| `/devir yenile` | bağlam şişti: devri yaz, temiz oturuma geç |
| `/devir rapor` | yalnız ölç, oku, söyle; mesaj, uyandırma, arşiv yok |

Makine adları: `MAC · KASA · HAVVA · UMIT · EMRELIC · LAB`.

## Araçlar
- `devir.py olc [--ad AD] | oku [AD] | yaz AD dosya` — yarım iş ölçümü ve raporlar (koordinasyon dalı).
- `uyandir.py durum | kaydet | uyandir AD... [--proje P] [--kuru]` — uzaktan koordinatör açma.
- Oturum araçları (hepsi yüklü değilse `ToolSearch select:` ile): `list_sessions`, `get_session`, `get_usage`,
  `set_session_title`, `set_remote_control`, `detach_session`, `archive_session`, `send_message`, `ListAgents`, `SendMessage`.
- Betikler: depoda `arac/`, yoksa `~/.claude/skills/devir/`, yoksa `git show origin/worktree-devir-skill:arac/<betik>`.
  Windows `py`, Mac `python3`.
- Raporlar projenin origin **`koordinasyon`** dalındadır (`GENEL.md`, `<AD>.md`). Anahtar, parola, kişisel veri yazılmaz.

# Genel koordinatör (Mac) — A-J

## A · Üst düzey ol (madde 4) — İLK İŞ
Koordinatör **hesabın en üst seviyesinde** çalışır, kimsenin alt oturumu olmaz.
1. `get_session self` / `list_sessions`: satırda `nestedUnder` ya da `startedBy` var mı?
2. Varsa `detach_session self`; olmadıysa eski koordinatör `detach_session <yeni id>` yapsın diye ona söyle. Teyit: tekrar `list_sessions`.
3. Ad: `MACAIR <gün> <AY>` (aynı gün ikinciyse `-B`) + `· genel koordinatör · açılış GG.AA` (`set_session_title`). Atlas dışıysa proje adı eklenir.
4. Remote Control AÇ (`set_remote_control self true`); "connecting" → bir kez daha bak, bağlanmadıysa Emre'ye söyle.
5. `get_usage`: haftalık tavanı (`~/.claude/CLAUDE.md`) geçecekse yalnız ölç ve raporla (`/devir rapor` gibi).

## B · Eski koordinatörün işini devral (madde 1)
1. Önceki genel koordinatörü bul: `list_sessions` (başlıkta "genel koordinatör", en yeni, boşta) + `devir.py oku GENEL` + `oku MAC` + hafıza notu + borç defteri.
2. Ona TEK mesaj: "devralıyorum; yeni iş başlatma; kayıtsız açık iş, söz, bekleyen karar, süren süreç var mı? ≤8 satır cevapla, rapor verip emekli ol." Cevap yoksa yeniden sormak yerine kayıtlardan (GENEL.md, devir dosyası, son ~40 mesaj) devral.
3. Her şeyi baştan okuma: eksik olanı sor. Koşu/kapı sahibi oturum, süren süreç bitene kadar kapatılmaz.

## C · Alt oturumları ayıkla (madde 3)
Eski koordinatörün altındaki (`nestedUnder`/`startedBy` = o) ve boşta duran **bu bilgisayardaki** her oturum için, `list_sessions` + gerekirse `get_usage` ile:
- **İşi bitmiş** (rapor verilmiş, dalı itilmiş/`main`de, süreç yok, itilmemiş commit yok) → `archive_session` (emekli). Önce `devir.py olc` ile itilmemiş iş yok mu bak; **yedeklenmeden hiçbir worktree silinmez**, yalnız oturum arşivlenir.
- **İşi bitmemiş / emin değilsin** → kendi altına al: araç yeniden bağlamıyorsa o oturuma "bundan sonra yeni genel koordinatör <ad> [ref]; raporunu ona ver, işini bitir" mesajı gönder, listede "bana bağlı" diye yaz. Bitirmesini sağla (kısa brif, gerekirse ek iş).
- Eski koordinatörün kendisini, altında süren iş varken arşivleme. Altındaki hepsi bitince arşivle (idle çocuklar onunla gider; yeni koordinatör üst düzeyde olduğu için etkilenmez, A'yı yaptıysan).
- Silme/arşiv Emre'nin açık kuralına aykırıysa (ör. sakladığı oturum) listele, sorma-yorma: CLAUDE.md "biten iş = emeklilik" gereği arşivle; şüpheli olanı Emre'ye bildir.
- 🔴 **ZORUNLU KAPANIŞ ÇİZELGESİ (Emre, 17 Aralık 2026):** eski koordinatörün **her** alt oturumu (canlı olmayan `live:false` dahil) tek tek bir sonuca bağlanır: **emekli edildi** (arşiv sonucu görüldü) · **üstlenildi** (devir mesajı gönderildi, süren işi ve bitiş koşulu yazıldı) · **arşivlenemedi** (aracın verdiği sebep; Emre'ye oturum adıyla bildirilir, sonraki turda bir kez daha denenir). Sonuçsuz satır kalamaz. Çizelge Emre'ye raporda verilmeden **devir bitmiş sayılmaz** (D, H-J'ye geçilmez). "Sonra bakarım" ve yalnız bir oturuma mesaj atmak yetmez.

## D · Brifing (madde 2)
`*yyy` biçimi, ölçülü (sayı + kısa commit kodu; ölçülmeyen "ölçülmedi"):
① **Yapılanlar** (`main`de · yalnız dalda) ② **Yapılmakta** (çalışan oturumlar, kapıda bekleyen) ③ **Yapılacak / sırada bekleyen** (başlamayan, planda sıra bekleyen, Emre'den bekleyen karar).
Kaynak: `GENEL.md`, `devir.py olc`, makine raporları, borç defteri, `list_sessions`. Brifingi kısa ver, yeni iş başlatma.

## E · Makineleri bul ve aç (madde 5)
Her makine (`MAC · KASA · HAVVA · UMIT · EMRELIC · LAB`) için sırayla:
1. `ListAgents`/`list_sessions`: o makinede **bugünün** koordinatör oturumu (`<AD> <gün> <AY>`, çevrimiçi, proje klasöründe) var mı? Varsa ona git (F'ye).
2. Yok ya da kapalıysa: `uyandir.py durum` → `uyandir.py uyandir <AD>` ile o makinede Claude'u aç ve yeni koordinatör oturumu açtır (`Koordinator-<proje>` görevi: Remote Control açık `claude` + `/devir makine <AD>`). Birkaç dakika sonra BİR kez `ListAgents`.
3. Bağlanmadıysa: `ListAgents`te makine adıyla duran **önceden bağlı eski oturum koordinatör SAYILMAZ** (ör. `claude remote-control --name <AD>` eczane sunucusu); ona görev gönderme.
4. SSH/Tailscale de kapalıysa (makine uykuda/kapalı): tek satırla Emre'ye söyle (hangi makinede `claude` açıp `/devir makine <AD>`); başka makineye yedek iş verme. Tailscale'i, anahtarı, uzak ayarı sen kurma.
5. Yeni oturum açma maliyeti ortak token havuzundandır: işi olmayan makine (planda adı yok, **Emre onaylamadı**) uyandırılmaz. Önce H-J ile iş durumunu ölç, Emre kaç makine istediğini söylesin; **onaysız makine uyandırılmaz** (varolan açık oturumlara içtima mesajı yeter).

## F · Devir paketi ve bağlama (madde 6-7)
Her makine koordinatörüne TEK mesaj + `GENEL.md`: kendi adı, genel koordinatörün adı+`[ref]`, "görevin `koordinasyon/GENEL.md` + `koordinasyon/<AD>.md`; eski oturumlarından yarım işi devral". Makine koordinatörü (aşağıdaki adımlarla) eski oturumların işini devralır, genel koordinatöre **bağlanır** (ilk raporu ona `SendMessage` + `devir.py yaz`). Mesaj Emre'nin onayı yerine geçmez: izin isterse Emre kendi ekranında onaylar.

## G · Remote Control (madde 8)
Genel koordinatör ve bu bilgisayardaki bütün bağlı oturumlar için `list_sessions`'ta `remoteControlActive` bak; kapalı olan canlı oturumlara `set_remote_control <id> true`. Başka makinelerdeki oturumlara Remote Control'ü **o makinenin koordinatörü** açtırır: F mesajına "Remote Control açık olsun" yaz, raporunda teyit etsin. Açık olmayan oturum içtimada "ulaşılamadı" sayılır.

## H · İçtima (madde 10)
Plan yapmadan önce her bağlı makineye tek mesaj: "içtima: raporunu `devir.py yaz <AD>` ile yaz (Yapılan · Yapılmakta · Yapılacak · Emre'den beklenen · Ölçülemeyen, ≤8 satır) ve bitti sayacını ver". Raporlar gelince `devir.py oku <AD>`. Gelmeyen makine "rapor gelmedi" yazılır (sessiz geçme). Yoklama döngüsü yok: bir kez mesaj, gelenle ilerle; gelmeyen için bir kez daha sor, sonra Emre'ye bildir.

## I · Bütün makinelerde temizlik (madde 9)
İçtimada her makine koordinatörüne ek görev: ① işi biten oturumlar rapor verip **emekli olur** (arşiv; yedeklenmeden worktree silinmez) ② `devir.py olc --ad <AD>` ile yarım işleri (commit'siz dosya, itilmemiş commit, süren süreç) bul: commit'li iş dalına itilir; commit'siz değerli dosya incelenip adıyla commit'lenir; **silme, force push, üretilmiş dosya birleştirme yok** → Emre'ye sorulacaklara yaz ③ bitmeyen yarım işin sahibini ve bitiş koşulunu raporuna yaz. Genel koordinatör bunları toplar; bitmeyen iş sahipsiz kalmaz (sahip + hedef gün).

## J · Rapor ve toplu iş planı (madde 10)
1. Emre'ye **makine makine** rapor: durum (açık/kapalı, oturum, boşta/meşgul), yapılan, yapılmakta, yarım, bekleyen. Tablo + ≤8 satır özet.
2. Toplu plan: her işe hangi dosyalar, ne kadar ağır, hangi makine, bitti ölçütü. Roller `MAKINELER.md` ve Emre'nin yeni sözü; aynı dosyaya iki makine yazmaz; eczane mesaisinde HAVVA/UMIT hafif; **en az makine**: iş tek makineye sığıyorsa tek makine. Kalan haftalık payı söyle.
3. `AskUserQuestion`: kaç bilgisayar, kim ne yapacak (önerin ilk seçenek). Onaylanan planı `GENEL.md`ye yaz, `devir.py yaz GENEL`.
4. Görev değişince dosyayı güncelle, ilgili makineye tek satır "plan değişti". Biten işi dal/commit üzerinden doğrula (rapor kanıt değildir). Boşalan makineye yeni iş ya da "emekli ol". Sürekli yoklama yok.

## Bulut oturumu mu, bilgisayar mı (Emre, 8 Aralık 2026 — KURAL)
Her yeni oturumdan önce artı-eksi tart, gerekçeyi planda tek satır yaz: ① **doğruluk önce:** bulutta aynı derecede doğru üretilemeyecekse (üretilmiş dosyalar, tam `denetle`, koşu, `main` kapısı, kapalı kaynak siteleri) bilgisayar ② **tasarruf** (en ağır ölçüt): bulut daha tasarrufluysa yavaş da olsa bulut ③ eşitse bulut ④ bulut hem hızlı hem tasarrufluysa elbette bulut; pahalıysa yalnız hız gerçekten gerekiyorsa. Ölçülmeyen "tahmin" yazılır. Bulut yazma kipindedir (`claude/<ad>` dalı, `main`e push yok) ve bitişi bildirilmeyebilir: sonucu daldan ölç.

## Yenile (birkaç günde bir, bağlam %60'ı ya da 3 gün geçince)
1. `GENEL.md` + hafıza notu + borç defteri güncel; yarım sözler yazılı. 2. Yeni oturum **üst düzeyde** açılır (Emre `/devir` yazar ya da `start_session` "fresh" + hemen `detach_session`). 3. Eski koordinatör ancak A-C tamamlanıp devir teyidi gelince arşivlenir; süren kapı/koşu sahibi kapatılmaz.

# Tam devir (`/devir tam`) — Emre, 17 Aralık 2026

A-J'nin hepsi yürür; ek olarak **var olan eski oturumlar koordinatör sayılmaz**, her bilgisayarda bugünün tarihli
yeni oturum açılır. Emre'nin `/devir tam` yazması bütün makineleri uyandırma onayıdır (E-5'teki "onaysız makine
uyandırılmaz" bu kipte uygulanmaz). Haftalık tavan yine geçerlidir: aşılacaksa açma, söyle.

1. **Aç:** `uyandir.py durum`, sonra her kayıtlı makine için `uyandir.py uyandir <AD>` (`KASA HAVVA UMIT EMRELIC LAB`).
   Süren kapı/koşu sahibi eski oturum kapatılmaz; yeni oturum o iş bitince devralır. Eczane makinelerinde
   (HAVVA, UMIT, LAB) mesaide hafif iş, eczane önce.
2. **Doğrula (görevin "tetiklendi" demesi oturum açıldı DEMEK DEĞİL):** birkaç dakika sonra BİR kez `ListAgents`;
   `<AD> <gün> <AY>` adlı oturum görünmüyorsa Emre'ye makine adıyla tek liste ver: o bilgisayarda proje
   klasöründe Claude açılır, `/devir makine <AD>` yazılır. (17.12'de `uyandir` üç makinede görünür oturum
   açmadı.) Görünmeyen makine raporda "açılamadı" yazılır, eski oturumu çalışmayı sürdürür.
3. **Bağla ve emir ver:** açılan her oturuma TEK mesaj gönder. Mesaj kendi başına yeterli olmalı (öteki
   makinedeki beceri eski olabilir):
   > Sen <AD> koordinatörüsün; genel koordinatör "<ad>" [ref]. Sırayla: ① ad `<AD> <gün> <AY> · açılış GG.AA`,
   > üst düzey ol, Remote Control AÇ ② bu bilgisayardaki oturumları listele; işi biteni emekli et, biteni
   > olmayanı üstlen (her biri emekli / üstlenildi / arşivlenemedi diye kapanır) ③ commit'siz ve itilmemiş işi
   > ölç, yarım iş listesini `devir.py yaz <AD>` ile yaz ④ yarım işleri küçükten büyüğe İŞLEMEYE BAŞLA
   > (silme, force push, `main`e push yok; itme onayı Emre'den kendi ekranında) ⑤ bana ≤8 satır rapor ver;
   > boşalınca görev iste, emir beklerken yoklama yapma.
4. **Remote Control:** genel koordinatör kendisinde ve bu bilgisayardaki canlı oturumlarda açar (G); öteki
   makinelerde açıldığını rapordan teyit eder. `ListAgents`te görünmeyen makine "bağlanmadı"dır.
5. **Eskileri kapat:** yeni oturum ilk raporunu verince eski makine oturumuna "devredildi, rapor ver, emekli ol"
   yaz (koşan işi varsa bitirince). Genel koordinatör kendi makinesinde C'nin kapanış çizelgesini uygular.
6. **Rapor:** J'deki tablo + makine başına: açıldı mı · bağlandı mı · Remote Control · emekli edilenler ·
   yarım işler ve kim başladı.

# Makine koordinatörü

1. `get_usage`; ad `<AD> <gün> <AY>` (+ `· açılış GG.AA`); **üst düzey** (alt oturum değil, `detach_session self`); **Remote Control AÇIK**. `git rev-parse --show-toplevel` proje deposu değilse (ör. `eczane-rc`) iş yapmaz, genel koordinatöre söyler, durur.
2. `devir.py oku GENEL` + `oku <AD>`: görev bunlardır. Planda adın yoksa ölç, raporla, dur. Genel koordinatörün adını+`[ref]`ini GENEL'den al.
3. **Bu makinedeki eski oturumları devral** (C gibi): `list_sessions` ile bu bilgisayarın oturumları; işi bitmiş olanı emekli et; bitmemiş olanın işini üstlen (ya da ona rapor vermesini söyle) ve bitir. Başka projelerin oturumlarına dokunma. **İlk raporu hemen yaz, genel koordinatöre bağlan** (tek satır mesaj).
4. `devir.py olc --ad <AD>`: yarım işleri küçükten büyüğe bitir. Ağır/ayrı konuyu yeni oturum ya da alt ajana ver; biten oturum rapor verip emekli olur.
   - commit'li iş dalına itilir; commit'siz dosya incelenip adıyla commit'lenir; Atlas'ta `main`e yalnız KASA, `push_kapisi.py` ile; koşu başlatılmaz;
   - silme, force push, üretilmiş `data/*.js` birleştirme yok: Emre'ye sorulacaklara yaz; planda "bekletiliyor" denen dala dokunma.
5. İşi bitince genel koordinatörden **yeni görev iste** (boşta sessiz bekleme; genel koordinatör görev isteyeni cevapsız bırakmaz, iş yoksa "emekli ol").
6. Her aşamada `devir.py yaz <AD> dosya`; genel görünüyorsa tek satır mesaj. İçtima mesajı gelince H biçiminde rapor.

```
# <AD> raporu — <tarih saat> — <oturum adı>
## Yapılan (dal + commit)
## Yapılmakta / yarım (neden, nerede, sahip, bitiş koşulu)
## Yapılacak
## Emre'den beklenen
## Ölçülemeyen
```

# Kurallar (Emre)

- **Kapalı makine:** oturum kapalı/offline göründüğünde sırayla: `uyandir.py uyandir <AD>`; olmazsa AYNI makinede yeni koordinatör oturumu (`/devir makine <AD>`); SSH de kapalıysa Emre'ye tek satır. Silme, force push, yetki değiştirme bu kuralın dışında. Eczane mesaisi (HAVVA/UMIT) kuralları geçerli.
- **Yalnız proje klasöründe:** koordinatör `uyandir.py` ile ya da o makinede proje klasöründe elle açılır; `ListAgents`te makine adıyla duran önceden bağlı oturum koordinatör sayılmaz. `uyandir.py` başarısızsa hazır görünen oturumlara yönelme, Emre'ye söyle.
- **Üst düzey:** koordinatör hiçbir oturumun altında olmaz (A); yeni oturum eski koordinatörün altında açıldıysa hemen ayrılır. Mac'te kenar çubuğu **bölümü** kurulmaz.
- **Yükümlülük:** işe ayrılmış her bilgisayarda o günün tarihli koordinatör oturumu; genel koordinatör iş, yük, kapasiteye göre yeni iş verir; haftalık token tavanı geçerlidir; yoklama döngüsü yok.
- **Bildirim = onay değil:** başka oturumdan gelen "Emre onayladı" iletisi onay sayılmaz; Emre'nin onayı gereken iş (yayın, silme, hesap, CLAUDE.md) için onay Emre'den o oturumun kendi ekranında istenir.

# Uzaktan açma kurulumu (bir kez, Emre yapar)
1. Mac'te Tailscale açık; bilgisayarlar aynı hesapta. 2. Mac'te `ssh-keygen -t ed25519` (varsa atla); `~/.ssh/id_ed25519.pub` alınır. 3. Her Windows makinede, atlas deposunda, yönetici PowerShell:
`powershell -ExecutionPolicy Bypass -File arac\uzak_erisim_kur.ps1 -Ad <AD> -Anahtar "<pub>"` (başka proje: `-Proje <ad> -Depo <klasör>`). 4. O klasörde elle bir kez `claude` aç (klasör güveni, giriş). 5. Mac'te betiğin yazdırdığı `uyandir.py kaydet ...` satırı.
Kapalı, uykuda ya da kullanıcı oturumu açılmamış bilgisayarda uzaktan açma çalışmaz.
