---
name: postit
description: Haritadaki post-it notlarından (GitHub Issues, etiket harita-notu) sahipsiz BİR notu ya da aynı işle ilgili bir GRUP notu (al N --grup ad) bu oturuma alır; notlar arşive gidene kadar bu oturumun uhdesinde kalır. Önceki Claude yorumlarını okuyup devralır, araştırır, düzeltir, raporu ya da soruyu post-it'in altına yazar ve Emre'nin cevabını arka planda bekler (cevap gelince kendiliğinden devam eder). Emre "/postit", "/postit 12" ya da aynı oturumda "devam" yazınca çalışır. 1 grup = 1 oturum (grupsuz: 1 not = 1 oturum); iş bitince oturum kendini emekli eder (arşivler).
---

# /postit — bir grup, bir oturum

Bu oturum **tek bir notun ya da aynı işle ilgili bir grup notun sahibidir** (Emre, 21 Aralık 2026;
tasarım: `koordinasyon/POSTIT-YONETIMI.md`) ve notlar arşive gidene kadar sahibi kalır. Cevap yazmak
notu bırakmaz. Koordinatör yoktur, koordinasyonu etiketler yapar: `oturum:<id>` notun sahibini,
`grup:<ad>` notun grubunu, `son:claude|emre` sıranın kimde olduğunu gösterir. Grup oturumunda her
not ayrı ayrı cevaplanır, ayrı `durum` alır.

## 0 · Yazma-makinesi kipi (HAVVA / EMRELİC / UMIT — 13 Kasım 2026; 2 Aralık 2026'da post-it sahibi HAVVA)

Post-it oturumları **yazma-makinesi kipinde** çalışır (dağıtıcı/yürütücü HAVVA, 2 Aralık 2026; EMRELİC ve UMIT mesai dışı da açabilir), `main` onlarındır
değil KASA'nındır. Oturumun ilk mesajı ya da `args`ı bu makinede açılmışsa (CLAUDE.md "Makineler
ve roller") aşağıdaki kip geçerlidir; 2. ve 4. adımlardaki "denetle/paketle/push" satırlarının
YERİNE şunlar uygulanır:
- **KOŞTURMA:** `denetle.py` · `denetle_yayin.py` · `renk_olc.py` · `paketle.py yenile|topla` ·
  `surum_damgala.py` · `push_kapisi.py`. (Ağırdırlar; paketleme/damga/kapı KASA'nın işidir.)
- Düzeltmeyi **kendi worktree'nde** (`postit-<no>`) commit'le (dosya adıyla, `git add -- <ad>`).
- Dalı origin'e it — `main`e DEĞİL: `git push origin HEAD:refs/heads/postit-<no>`.
- Post-it cevabına (3. adım) **dal adını ve commit kısa kimliğini** yaz; ayrıca KASA'ya
  `SendMessage` (to: güncel KASA kapı oturumu; genel koordinatör MAC oturumu "MACBOOK AIR 29 KASIM"; dal sormadan yönlendirilir) ile tek
  satır: `#<no> → postit-<no> (<commit>) · <ne düzeltildi> · denetle koşmadı`.
- Cevap beklemesi (4. adım `bekle`) AYNEN sürer; sahiplik arşive kadar bu oturumdadır.
- Veri değiştiyse raporda "denetle/paketle KASA kapısında ölçülecek" yaz; haritaya yansıması yine
  MAC koşusunu (yedekte HAVVA) bekler.

### Dağıtıcı (bilgisayar başına TEK, uzun ömürlü oturum) — gruplar, paslama, emeklilik
Bu bir `/postit` oturumu DEĞİLDİR; notu kendisi çözmez, yalnız yönetir. Tam tasarım:
`koordinasyon/POSTIT-YONETIMI.md`. Döngü:
1. `py arac/not.py sahipsiz-bekle --atla "<işlenen numaralar>"` — **Bash `run_in_background: true`**
   (3-5 dk aralıkla yalnız GitHub'a bakar; model çalışmaz). Çıkış 0 ve `SAHIPSIZ #N model=…`
   (+ `GRUPLAR: <ad>=#a,#b (oturum:<id>)` satırı: açık gruplar) → uygulama dağıtıcıyı uyandırır.
2. **Gruplama (betik):** `py arac/postit_grupla.py` açık/sahipsiz notları gün + merkez koordinat +
   sınır kutusu + alan sahipleri + anahtar kelimeye göre kümeler ve öneri basar (≤~500 km, aynı sorun
   sınıfı). Öneriyi kısa model kararıyla onayla/böl.
   **Grup kuralları (Emre, 21 Aralık 2026):** ① aynı bölge + aynı sorun türü tek oturumda, **en çok 8 not**
   (`al` dokuzuncuyu reddeder) · ② oturumun bağlamı **%50'yi geçtiyse** (`get_usage` `context.percentUsed`)
   yeni not PASLANMAZ, yeni oturum açılır (gerekirse kısa devir notuyla) · ③ konu/bölge değişince yeni
   oturum; ilgisiz iş aynı oturuma yığılmaz · ④ grup bitince oturum rapor verip emekli olur · ⑤ paslama
   kararını dağıtıcı verir: önce notun bölge+sorunu oturumun mevcut işiyle aynı mı, sonra oturumun bağlam
   yüzdesi <%50 mi.
3. **Paslama:** önce AÇIK ve yaşayan yürütücülerin gruplarına bak (`GRUPLAR:` satırı +
   `list_sessions {"linked": true}`). Yeni not bir grubun meselesiyse (aynı bölge+sorun ya da kök neden)
   o oturuma `SendMessage` ile pasla: `py arac/not.py al <no> --grup <ad>` komutunu o oturum koşturur.
   Aynı olay için yeni oturum AÇMA. `--zorla` yalnız Emre dediyse.
4. **Yeni oturum:** hiçbir gruba uymuyorsa `mcp__ccd_session__start_session` (yüklü değilse `ToolSearch`
   `select:mcp__ccd_session__start_session`): `initiation: "user_asked"` · `context: "fresh"` ·
   `model:` motor notu (`model=opus`) ise Opus, değilse `claude-sonnet-5-5` ·
   `title: "#<no>[+N] <grup> post-it"` · `prompt:` notlar + ortak kök neden varsayımı + `Skill aracıyla
   postit skill'ini args "<no> --grup <ad>" ile çağır. Bu bir yazma makinesi oturumu: skill'in
   0. adımındaki yazma-makinesi kipini uygula.` Numaraları `--atla` listesine ekle.
5. **Emeklilik:** yürütücü iş bitirip rapor verince (grubun bütün notları cevaplandı/çözüldü) o oturum
   arşivlenir; Emre'nin cevabını bekleyen not için oturum açık kalmaz — cevap gelince `bekle` uyandırır
   ya da yeni oturum alır.
6. **Kaynak ve token sınırı:** eşzamanlı yürütücü ≤2 (MAC dahil toplam); mesai (Pzt-Cmt 09-19) HAVVA'da
   en çok 1, UMIT'te hiç (yalnız ≤%25 CPU ve boş RAM ≥4 GB ise 1 hafif); mesai sonrası/Pazar HAVVA 2,
   UMIT 1; eczane programı açıksa öncelik ona. Başlamadan `uyandir.py durum` + RAM/CPU ölç. Ağır iş
   (coz-c, denetle, koşu) HAVVA/UMIT'e verilmez. Haftalık token tavanı: başlamadan kullanım ölç; aşılacaksa
   başlatma, kalanı `BORC-DEFTERI.md`ye yaz. `list_sessions` yalnız gerekince.
7. `start_session` **reddedilirse** (uzaktan kumandalı oturumda olabilir): dağıtıcıyı masaüstü uygulaması
   oturumundan çalıştır; olmuyorsa KASA'ya yaz. Her dönüşte tek satır durum: kaç grup, kaç yürütücü,
   kaç sahipsiz not.

## 1 · Notu al (ya da kendi notuna dön)

Kendi modelini bil (sistem isteminde yazar) ve `--model`e ver: `opus` ya da `sonnet`.
```bash
py arac/not.py al --model sonnet            # bu oturumun notu varsa onu, yoksa sıradaki sahipsiz not
py arac/not.py al 12 --model sonnet         # Emre numara verdiyse
py arac/not.py al 12 --zorla --model opus   # Emre "/postit 12 zorla" dediyse: başka oturumdan devral
py arac/not.py al 12 --grup drina-1912      # GRUP: aynı işle ilgili notlar bu oturumda toplanır (her biri için bir kez)
```
- Bu oturumun zaten bir notu varsa `al` (N'siz) YENİ NOT ALMAZ, kendi notunu basar ("— devam"; grupta
  `GRUP NOTLARI:` satırı bütün notları sayar, en küçük numaralıyı basar, ötekileri `oku N` ile oku).
  Emre aynı oturumda "devam" ya da yeniden `/postit` yazdıysa yaptığın budur: notu oku, son yoruma bak.
- **Grup kuralı:** grupsuz oturumda ikinci not alınmaz (`al` reddeder). `--grup <ad>` ile alınan notlar
  `grup:<ad>` etiketi taşır ve YALNIZ aynı gruptaki notlar bir oturumda birleşir; başka grup/grupsuz
  reddedilir. Dağıtıcı pasladığı notu bu komutla sana verir (args `"<no> --grup <ad>"`).
- `--zorla` YALNIZ Emre "zorla" yazdıysa ve yalnız numaralı notta kullanılır. Tek istisna:
  oturumu bir Opus oturumu **Sonnet devri** için başlattıysa (ilk mesajı `postit` skill'ini
  `<no> devral` ile çağırır) `al <no> --zorla --model sonnet` kullanılır — notu devreden oturum
  kendini emekli etmiştir.
- Sahipsiz not, son yazan kim olursa olsun alınır. Eski notlarda önceki Claude yorumları vardır;
  onları oku ve **kaldığı yerden devral**. Önceki yorum bir düzeltme önerdiyse yapıldı mı diye
  ölç; yapılmadıysa yap. Emre'nin son yorumu neyi soruyor ya da neyi onaylıyorsa iş odur.
- Önceki Claude yorumu YALNIZ Emre'nin verebileceği bir kararla bittiyse ve Emre cevap vermediyse:
  işe girişme, soruyu kısaltıp şıklı olarak yeniden sor (3. adım, `karar-bekliyor`) ve bekle.
- Çıkış **3** → alınacak not yok → **5. adım (emekli ol)**.
- Çıkış 0 → çıktı notun TAMAMIDIR (metin, bağlam JSON'u, bütün yorumlar). Bağlamı yeniden kurma.
- Başka oturumun notuna **dokunma**. Grup dışında bu oturumda ikinci not alma.
- Grup oturumunda beklemek: her not için ayrı `bekle <no>` yerine tek `py arac/not.py bekle --grup`
  (**Bash `run_in_background: true`**) — grubun herhangi bir notuna Emre cevap yazınca biter ve hangi
  notu basar (0), bütün notlar arşive/başkasına geçince 10 verir → emekli ol.

### Model kapısı — oturum kendi modeline bakar
Notu okuyunca, işe girişmeden önce **notun türüne** ve **kendi modeline** (sistem isteminde yazar) bak.
Uygulama bir oturumun kendi modelini değiştirmesine izin vermez (`set_session_model` kendi
oturumunu reddeder). Bu yüzden **aşağı çevirme (Opus → Sonnet) devirle yapılır ve Emre'nin onayını
istemez** (Emre'nin kalıcı talimatı, 29 Ekim 2026): Opus oturumu notu Sonnet modelli yeni bir
oturuma devreder ve kendini emekli eder. **Yukarı çevirme (Sonnet → Opus) devirle yapılamaz**
(oturum kendinden pahalı model başlatamaz); onu yalnız Emre `/model` ile yapar.

**Opus ister** (motor/geometri notu): zikzak, sivri çıkıntı, ince girinti/koridor, üçgen/üçken
toprak, katmanların üst üste binmesi, ızgara izi, ya da önceki Claude yorumu teşhisi "motor"
koymuşsa. **Emre kuralı (17.12):** karar, kaynak çelişkisi, tasarım ya da kod isteyen not da Opus ister.
**Sonnet yeter**: araştırma ve mekanik iş (tek yönlü tarih/sahiplik/kaynak sorusu, yerleşim
eksikliğinden doğan boşluk). Notu her alışta bu değerlendirmeyi yap; Sonnet isen ve Opus gerekiyorsa
işe girişmeden **Opus'a çevirmeyi öner** (aşağıdaki tablo). İş sırasında çelişki ya da karar çıkarsa
aynı öneriyi o anda yap.

| Oturum | Not | Ne yap |
|---|---|---|
| Opus | motor | uyuyor, devam et |
| Sonnet | Sonnet yeter | uyuyor, devam et |
| **Sonnet** | **motor** | dur. Emre'ye tek satır: `#<no> motor notu, bu oturumu Opus'a çevir: /model opus yaz, sonra "devam" yaz.` 3 beep, bitir. |
| **Opus** | **Sonnet yeter** | **Sonnet devri** (aşağıda) — sormadan. |

- Uyuşmazlıkta araştırmaya, yoruma ya da `yanit`e **girişme**. `not.py opus` KULLANMA (o notu
  bırakır ve `model:opus` koyar).
- **Sonnet → motor:** not bu oturumda kalır. Emre modeli çevirip "devam" yazınca bu oturum notunu
  `al --model opus` ile geri alır, kapı bu kez uyuşur ve iş başlar. Konuşma geçmişi korunur.

#### Sonnet devri (Opus oturumu + Sonnet'e yeter not)
1. Oturumu adlandırmış olmalısın (aşağıdaki adım). Not sahipliği şimdilik bu oturumda kalır.
2. `mcp__ccd_session__start_session` (yüklü değilse `ToolSearch`
   `select:mcp__ccd_session__start_session`):
   `initiation: "user_asked"` (Emre bu skill'de kalıcı olarak istedi) · `context: "fresh"` ·
   `model: "claude-sonnet-5-5"` (sistem istemindeki güncel Sonnet kimliği; yoksa sonuçtaki listeden) ·
   `title: "#<no> <yer/konu> <yıl> — <iş>"` · `prompt:` `Skill aracıyla postit skill'ini
   args "<no> devral" ile çağır. Bu oturum #<no> notunun Sonnet devridir; notu
   "py arac/not.py al <no> --zorla --model sonnet" ile al ve skill'i baştan uygula.` ·
   `background:` notun bir cümlelik özeti + "Opus oturumu kapıda Sonnet'e yeter hükmü verdi;
   araştırma yapılmadı."
3. Başlatma **reddedilirse** (ör. tur bir bekleme betiğiyle uyandıysa uygulama yeni oturuma izin
   vermez) eski yola dön: Emre'ye tek satır `#<no> Sonnet'e yeter, bu oturumu Sonnet'e çevir:
   /model sonnet yaz, sonra "devam" yaz.` 3 beep, bitir (not bu oturumda kalır).
4. Başladıysa: Emre'ye tek satır `#<no> Sonnet'e yeter → Sonnet oturumuna devrettim: [<başlık>](#local_<id>).`
   ve **5. adım (emekli ol)** — tek satırı `#<no> → Sonnet'e devredildi. Kendimi emekli ediyorum.`
   olur. Yeni oturum notu `--zorla` ile alır; sen notu bırakma.
- Emre "bu modelde kal" / "Opus'ta devam" gibi bir şey yazarsa kapıyı bir daha sorma, devam et.
- İşin ortasında Sonnet motora dayandığını görürse de aynısı: bulguyu bir cümleyle söyle, Opus'a
  çevirmesini iste, `yanit` yazma.
- Emin değilsen (not iki türe de benziyor) Opus'ta sorma, devam et; kapı yalnız net uyuşmazlık içindir.


### Oturumun adını göreve göre değiştir
🔴 **Notu okur okumaz, model kapısından ÖNCE** oturumu yeniden adlandır (uyuşmazlıkta da — Emre
modeli çevirmeden önce bile adı görsün). `al` çıktısının sonundaki ">>> ŞİMDİ ADLANDIR" satırı bu
adımın hatırlatmasıdır; atlama. Emre kenar çubuğunda hangi oturumun hangi notta olduğunu adından görsün:
`mcp__ccd_session_mgmt__set_session_title` · `session_id: "self"` ·
`title: "#<no> <yer/konu> <yıl> — <iş>"` (≤ 50 karakter, Türkçe), örn.
`#3 Berat 1281 — sahibi kim` · `#16 Karesi–Saruhan arası boşluk 1334` · `#13 Harita yazıları büyük`.
Araç yüklü değilse önce `ToolSearch` (`select:mcp__ccd_session_mgmt__set_session_title`).
Uygulama onay isterse ya da reddederse ısrar etme, işe devam et. "Devam" turunda yalnız ad hâlâ
`#<no>` ile başlamıyorsa (ilk tur atlandıysa ya da reddedildiyse) bir kez adlandır; başlıyorsa dokunma.
Kalıp sabittir: `#<no> <yer/konu> <yıl> — <iş>`; kendi yorumunu katma.

## 2 · Araştır ve düzelt

CLAUDE.md kuralları aynen geçerlidir (kaynak kuralı, değişmezler, worktree, kilit, push kapısı).
- Dosya değiştireceksen önce `EnterWorktree` (ad: `postit-<no>`). Yalnız araştırıp cevap
  vereceksen worktree açma.
- "Harita yanlış" notunda ilk soru: *orada yerleşim noktası var mı?* (petek motoru)
- Veri değiştiyse: `denetle.py` → `renk_olc.py` → `paketle.py yenile` → `surum_damgala.py` →
  `push_kapisi.py --kim "oturum-<id>"`. Haritaya yansıması MAC koşusunu (yedekte HAVVA) bekler, raporda söyle.
- Motor dosyalarına (`uret_petek.py`, `renkler.py`, `girdi.py`, `motor_onbellek.py`) dokunma;
  motor çaresi gerekiyorsa öner ve sor.
- Token tasarrufu: geniş tarama yok, alt ajan yok (gerçekten gerekmedikçe), dosyanın yalnız ilgili
  kısmını oku.

## 3 · Raporu / soruyu post-it'e yaz

Metni `Write` ile scratchpad'e yaz (heredoc yasak), sonra:
```bash
py arac/not.py yanit <no> --dosya <yol> --durum <durum>
```
`--durum`: `cozuldu` (düzelttim) · `dogru-bulundu` (harita doğruymuş) · `karar-bekliyor` (sana sorum var).
`son:claude` etiketi kendiliğinden konur, sıra Emre'ye geçer. **`--birak` KULLANMA**: not
arşive kadar bu oturumdadır.

Rapor kısa, okur dilinde:
1. **Ne buldum** — kaynakla (TDV bağlantısı), sayıyla.
2. **Ne yaptım** — dosya + commit kısa kimliği; haritada ne zaman görünür (koşu gerekiyorsa söyle).
   Hiçbir şey değiştirmediysen "değişiklik yok" yaz.
3. **Sorum** (varsa) — TEK soru, şıklı (a/b), önerin hangisi. Soru yoksa bu bölümü yazma.

**En altta HER ZAMAN özet** (Emre yalnız bunu okuyup ne yapacağını anlamalı). Üç satır,
her biri tek kısa cümle; teknik terim, dosya adı, kod yok:
```
---
**ÖZET**
- **Hüküm:** Doğru · Yanlış · Kısmen doğru · Belirsiz — <işaret ettiğin yer hakkında bir cümle>.
- **Senden beklenen:** <verilecek karar, tek cümle> · ya da "Yok."
  - **a)** <seçenek — ne olur, tek cümle> **(önerim)**
  - **b)** <seçenek — ne olur, tek cümle>
- **Bilgi:** <ne yapıldı / ne zaman görünür / senin yapman gereken tek iş> · ya da "Yok."
```
Karar Emre'ye kalıyorsa seçenekler özette MUTLAKA tek tek yazılır (2–3 şık, her biri
sonucuyla birlikte tek cümle, önerin işaretli); Emre cevabında yalnız "a" yazabilmeli.
Karar yoksa şık satırlarını yazma.
Örnek: `Hüküm: Yanlış — 1281'de Üsküp Sırp değil Bizans toprağıydı.` ·
`Senden beklenen: Yok.` · `Bilgi: Düzelttim; haritada bir sonraki koşudan sonra görünecek.`

## 4 · Turu bitir ve bekle

- `py arac/kilit.py birak-hepsi --kim "oturum-<id>"` · worktree açtıysan push kapısından geçtikten
  sonra `ExitWorktree` `remove` · arka planda süreç bırakma. (Bunlar her turun sonunda yapılır;
  notun sahipliği ise sürer.)
- 3 beep. Emre'ye tek satır:
  - soru sorduysan: `#<no> → sorum post-it'te. Sitede cevap yazınca kendiliğimden devam ederim.`
  - çözdüysen: `#<no> → <durum>. Uygunsa sitede "Kaldır (arşivle)"e bas; arşivlenince kendimi emekli ederim.`
- **Sonra beklemeye geç** (her iki durumda da): Bash aracıyla, `run_in_background: true`:
  ```bash
  py arac/not.py bekle <no>
  ```
  Beklerken hiçbir şey yapma, poll etme, `sleep` kurma — betik bitince uygulama seni uyandırır.
  Uyandığında çıkış koduna bak:
  - **0** → Emre cevap yazdı; çıktı yeni yorumlarıdır. Notu yeniden `al` ile çekme, çıktıyı oku
    ve 2. adımdan devam et (rapor → `yanit` → yine `bekle`).
  - **10** → not arşive gitti → **5. adım (emekli ol)**.
  - **11** → not artık bu oturumda değil → **5. adım (emekli ol)**.
  - Başka bir çıkış (betik çöktü) → bir kez yeniden başlat; yine çökerse Emre'ye söyle.
- Emre bu oturuma kendisi yazarsa (betik hâlâ çalışırken) önce onun mesajına bak; işin bitince
  bekleme betiği zaten çalışıyorsa ikincisini başlatma.

Arşivi yalnız Emre yapar (`arsivle`'yi yalnız o isterse çağır). Oturum silinir ya da takılırsa Emre
sitede "🔓 Sahipsiz bırak"a basar; 7 gün hiç ses vermeyen oturumun notu da kendiliğinden düşer.

## 5 · Emekli ol (iş bittiyse oturum kendini arşivler)

Emre'nin kalıcı talimatı (16 Ekim 2026): **işi biten oturum kendini emekli eder.** İş bitti demek:
`bekle` 10 (not arşivlendi) ya da 11 (not başka oturuma geçti) verdi · `al` 3 verdi (alınacak not
yok) · Sonnet notu `opus` ile bıraktı · Opus notu Sonnet oturumuna devretti. Sırayla:
1. Kilitleri bırak (`py arac/kilit.py birak-hepsi --kim "oturum-<id>"`); worktree açıksa ve
   push edilmemiş iş yoksa `ExitWorktree` `remove`. Push edilmemiş iş varsa EMEKLİ OLMA, Emre'ye söyle.
2. Arka planda süreç kalmasın (bekleme betiği bitmiş olmalı; çalışan varsa `TaskStop`).
3. 3 beep ve tek satır: `#<no> → <arşivlendi | başka oturuma geçti | Opus'a bırakıldı | not yok>. Kendimi emekli ediyorum.`
4. **Son araç çağrısı:** `mcp__ccd_session_mgmt__archive_session` · `session_id: "self"` ·
   `reason: "#<no> bitti"` (yüklü değilse önce `ToolSearch`
   `select:mcp__ccd_session_mgmt__archive_session`). Bu çağrıdan sonra hiçbir şey yazma.
   Uygulama reddederse ya da onay isterse ısrar etme: "Bu oturumu arşivleyebilirsin." de, bitir.
Arşivlenen oturum silinmez; Emre isterse Arşiv listesinden geri açar.
