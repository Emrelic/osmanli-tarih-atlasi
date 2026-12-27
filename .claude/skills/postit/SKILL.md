---
name: postit
description: Haritadaki post-it notlarından (GitHub Issues, etiket harita-notu) sahipsiz BİR notu bu oturuma alır; not arşive gidene kadar bu oturumun uhdesinde kalır. Önceki Claude yorumlarını okuyup devralır, araştırır, düzeltir, raporu ya da soruyu post-it'in altına yazar ve Emre'nin cevabını arka planda bekler (cevap gelince kendiliğinden devam eder). Emre "/postit", "/postit 12" ya da aynı oturumda "devam" yazınca çalışır. 1 not = 1 oturum; iş bitince oturum kendini emekli eder (arşivler).
---

# /postit — bir post-it, bir oturum (ya da bir GRUP, bir oturum)

## Yürütücü biçimi: `/postit havuz` (Emre, 27 Aralık 2026 — VARSAYILAN)
Args `havuz` ise ya da dağıtıcı/makine koordinatörü seni yürütücü olarak açtıysa **`koordinasyon/POSTIT-ZINCIR.md`yi oku ve
"Yürütücü oturumu" adımlarını uygula**; aşağıdaki tek not ve grup kuralları bu biçimde uygulanmaz (yazma-makinesi kipi,
model kapısı, kaynak ve cevap biçimi kuralları geçerlidir). Oturum adı: `Yürütücü <MAKİNE> · açılış GG.AA`. Bir oturum en çok 8 canlı
not taşır, işi `not.py is-bekle` ile kendisi bulur; yeni oturum açmaya bağlı değildir. Son söz sırası artık Antigravity'dedir
(`karar:emre` olanlar dışında); Antigravity'nin yorumu içerikte Emre'nin yerine geçer, itme/`main`/yayın/silme/arşiv onayı değildir.

## İki çalışma biçimi (Emre, 22 Aralık 2026)
Dağıtıcı her sahipsiz not için hangi biçimin uygun olduğuna **kendisi karar verir** (Emre'ye sormaz):
- **TEKİL:** sahipsiz tek not, başka notla ortak kök nedeni/bölgesi/dosyası yok → yeni oturum,
  `/postit <no>` (1 not = 1 oturum). Tekil biçimde oturum ikinci not almaz.
- **GRUP:** aynı işle ilgili notlar (aynı bölge, aynı kök neden, aynı veri dosyası, aynı tarih
  kümesi; en çok 8 not, `GRUP_UST`) tek oturumda toplanır: `/postit <ilk-no> --grup <ad>` ile
  başlar, oturum aynı gruptaki öteki notları `py arac/not.py al <no> --grup <ad>` ile alır.
  Grup adı küçük harf+tire (`balkan-1999`, `bosluk-1914`). Grup etiketi `grup:<ad>` ve `oturum:<id>`
  birlikte tutulur. Grup oturumu bağlamı %50'yi geçince yeni not almaz (dağıtıcı yeni oturum açar).
- **Dağıtıcının karar sırası (token tasarrufu):** ① not, daha önce bir oturuma/gruba verilmiş
  işin devamıysa (aynı bölge, aynı kök neden, o oturumun önceki notlarının yorumunda geçiyorsa) ve o
  oturumun bağlamı %50'nin altındaysa ve grubu 8'den azsa → **o oturuma/gruba ekle**
  (`al <no> --grup <aynı-ad>`; yeni oturum açma) ② yoksa, bekleyen benzer sahipsiz notlar varsa
  hepsini gruplayıp **bir yeni grup oturumu** aç ③ yoksa **tekil** yeni oturum aç. Benzerlik
  ölçütü: aynı kıta/bölge + aynı sorun türü (boşluk, üst üste binme, sınır oturmaması,
  "bu devlet var mı") ya da aynı devlet/dosya. Emin değilsen tekil aç.
- Hangi biçimde olursa olsun: sahiplik arşive kadar oturumdadır; `bekle` grup biçiminde
  `py arac/not.py bekle --grup` ile yapılır; her not için ayrı cevap, ayrı `son:` etiketi.
- Eşzamanlı oturum sayısı: en çok 2 (Emre'nin 22.12 "kaynakları kullan" emriyle 1'den 2'ye çıkarıldı);
  eczane makinesinde mesai saatinde 1 ve hafif iş.

## Tekil biçimin kuralı
Tekil oturum **tek bir notun sahibidir** ve not arşive gidene kadar sahibi kalır. Cevap yazmak notu
bırakmaz. Koordinatör yoktur, koordinasyonu etiketler yapar: `oturum:<id>` notun sahibini,
`son:claude|emre` sıranın kimde olduğunu gösterir.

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

### Dağıtıcı (yazma makinesinde TEK, uzun ömürlü oturum) — yeni post-it'e yeni oturum açar
Bu bir `/postit` oturumu DEĞİLDİR; notu kendisi çözmez, yalnız oturum açar. Döngü:
1. `py arac/not.py sahipsiz-bekle --atla "<işlenen numaralar>"` — **Bash `run_in_background: true`**
   (3-5 dk aralıkla yalnız GitHub'a bakar; model çalışmaz). Çıkış 0 ve `SAHIPSIZ #N model=…` satırı
   → uygulama dağıtıcıyı uyandırır.
2. **Eşzamanlılık: en çok 2 post-it oturumu (22.12.2026'dan beri; önceden 1).** Önce yukarıdaki
   "Dağıtıcının karar sırası"nı uygula: not mevcut bir oturumun/grubun devamıysa yeni oturum
   AÇMA, notu o oturuma gönder (`SendMessage` ile "`py arac/not.py al <no> --grup <ad>`") ya da
   benzer sahipsizleri gruplayıp tek grup oturumu aç (`prompt`: `postit skill'ini args "<no> --grup <ad>"
   ile çağır`). Aşağıdaki sayım, sınırı bu kuralla okur. `mcp__ccd_session_mgmt__list_sessions`
   `{"linked": true}` ile dağıtıcının başlattığı oturumlardan **çalışan (`isRunning`)** ya da
   notunu hâlâ işleyen (başlığı `#<no>` ile başlayan, arşivlenmemiş) var mı bak. Varsa yenisini
   açma ve o numarayı `--atla`ya EKLEME (sıra ona geri gelecek): 1. adımı
   `--gecikme 10` ile (10 dk sustuktan sonra bak) yeniden başlat — aksi hâlde sahipsiz not
   hemen yine bulunur ve dağıtıcı boşuna uyanır. (Çalışan oturumun notu `oturum:` etiketiyle
   sahipli olduğundan listeye girmez; liste yalnız sıradaki sahipsizleri gösterir.)
3. Yoksa `mcp__ccd_session__start_session` (yüklü değilse `ToolSearch`
   `select:mcp__ccd_session__start_session`): `initiation: "user_asked"` (Emre post-it
   oturumlarını açtırmayı kalıcı olarak istedi; dağıtıcı 2 Aralık 2026'dan beri HAVVA'dadır) · `context: "fresh"` ·
   `model:` not `model=opus` ise güncel Opus kimliği, değilse `claude-sonnet-5-5` ·
   `title: "#<no> post-it"` · `prompt:` `Skill aracıyla postit skill'ini args "<no>" ile çağır.
   Bu bir yazma makinesi oturumu: skill'in 0. adımındaki yazma-makinesi kipini uygula.`
   Not numarasını `--atla` listesine ekle, 1. adıma dön.
4. `start_session` **reddedilirse** (uzaktan kumandalı/Remote Control oturumunda olabilir —
   UMIT'te oldu): dağıtıcıyı masaüstü uygulaması oturumundan çalıştır; olmuyorsa KASA'ya yaz.
5. Pilot ölçüm (ilk gerçek sahipsiz notta): oturum açılmadan önce ve işin ortasında CPU / RAM /
   disk boşluğunu ölç, KASA'ya yaz.

## 1 · Notu al (ya da kendi notuna dön)

Kendi modelini bil (sistem isteminde yazar) ve `--model`e ver: `opus` ya da `sonnet`.
```bash
py arac/not.py al --model sonnet            # bu oturumun notu varsa onu, yoksa sıradaki sahipsiz not
py arac/not.py al 12 --model sonnet         # Emre numara verdiyse
py arac/not.py al 12 --zorla --model opus   # Emre "/postit 12 zorla" dediyse: başka oturumdan devral
py arac/not.py al 12 --grup balkan-1999 --model sonnet   # GRUP biçimi: aynı gruptaki notları tek oturuma al (en çok 8)
py arac/not.py bekle --grup                 # GRUP biçimi: bütün notlardan birine cevap gelene kadar bekle
```
- Args `<no> --grup <ad>` ise GRUP biçimidir: ilk notu bu komutla al, ardından grup adıyla aynı
  etiketi taşıyan öteki notları (dağıtıcı numaraları verir) `al <no> --grup <ad>` ile ekle; her
  not için ayrı oturum adı yazma, oturum adı `Grup <ad> — #<no1> #<no2> …` olsun.
- Bu oturumun zaten bir notu varsa `al` YENİ NOT ALMAZ, kendi notunu basar ("— devam"). Emre
  aynı oturumda "devam" ya da yeniden `/postit` yazdıysa yaptığın budur: notu oku, son yoruma bak.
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
- Başka oturumun notuna **dokunma**. Bu oturumda ikinci not alma.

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
