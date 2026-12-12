# GENEL — 11.12.2026 17:45 DEVİR NOTU — MACAIR 11 ARALIK (bağlam %84)

## Durum
- Yayında: SURUM r18349 (canlı app.js = origin/main). Parti 1211b ve 1211c indi (dolgu sınır çizgisi dahil). Haftalık kullanım %12.
- Oturumlar: KASA 11 ARALIK (kapı boş, boşta) · HAVVA 11 ARALIK (C:\atlas) · UMIT ve EMRELIC emekli · LAB EczAsist.
- KASA/HAVVA/UMIT'teki C:\eczane-rc oturumları atlas koordinatörü DEĞİL.

## Kapıda onay bekleyen / itilmemiş
- worktree-koordinator-kurali-1211 @cfd5bf6c3 (kural + uyandir.py + Ç35): KASA ekranında Emre onayı.
- ziyaretci-hata-kaynak-1211 @4452be185 (üç aşama; tiklama ve kisi-karti dallarının YERİNE, yalnız bu alınır): KASA'nın eski D:\atlas oturumu ARŞİVLİ; 21:40 civarı uyandir.py ile yeni KASA koordinatörü D:\atlas'ta açıldı, bu dalı GENEL.md'den alacak (a88c81 eczane-rc oturumudur, ona iş verme), KASA ekranında Emre onayı; damga kapıda yenilenmeli. SQL'in canlıda olduğu panel oturumunun beyanı, ölçülmedi.
- mac-defter-1211 @7429aff15 (C-KASA-1211-3/4): YEREL, .claude/worktrees/koordinator-kurali-1211 içinde; itme için Emre onayı.

## Emre'den bekleyen
1 Pages deneme koşusu (yeni hatta yonetim/ listeye eklenmeli) · 2 KOSU-ANAYASASI (üç düzeltmeyle) · 3 Cecora 17.09.1620, musa-celebi f 1410, Pânîpet 20.04.1526 (öneriler) · post-it #210/#212/#213, #207 bakış, #133 arşiv · HAVVA'da dağıtıcıyı masaüstünde açmak · Hanse m-025820 ve m-015898 mükerreri (D-UMIT-1211-1) · Venedik m-010318, Hürmüz m-010576 · panel tartışması (local_4d505c39) · eski worktree/dal silme (öneri: şimdilik hayır).

## Koordinatörün açık işi
- D-KASA-1211-1: origin/kasa-d8a-liste-1211 @f4e95d9e5 ile Mac listesini karşılaştır.
- Canlıda dolgu sınırı, bölge seçici ve üye girişine gözle bak (yapılmadı).
- koordinasyon/KASA.md'deki deftere yazılacaklar + bütün makineler için çeviri kuralı (işlenmedi).
- Origin'de main'de olmayan eski dallar (149) ölçülmedi. Mac yerel yarım işler: koordinasyon/MAC.md.

## Kurallar
Roller ve koordinatör yükümlülükleri: CLAUDE.md (kural dalında). main'e yalnız KASA. Koordinatör yalnız proje klasöründe. Yoklama yok. SSH reddinde: Emre `ssh-add --apple-use-keychain ~/.ssh/id_ed25519`.


## 11.12 gece — YENİ GENEL KOORDİNATÖR devraldı (üst düzey oturum "Yeni genel koordinatör: MACAIR 11 ARALIK devri")
- KASA kapısına yönlendirilen dal: origin/worktree-devir-bildirim-kurali-1211 @9de910600 (CLAUDE.md: devirde bildirim ve alt oturum devri kuralı). Emre KASA ekranında onaylayınca alınır.
- Bekleyenler: ziyaretci-hata-kaynak-1211 (kasa-kapi-1211d içinde), worktree-koordinator-kurali-1211, postit-187b @0a901d9e9.
- Panel SQL (gunluk_g1 3. aşama) canlıda, panel oturumunun beyanı.


## 11.12 gece — MAKİNE GÖREVLERİ (yeni genel koordinatör; Emre: "LAB'a iş verme, orada EczAsist var")
Kapsam: yalnız atlas. LAB, UMIT, EMRELIC'e iş YOK. Remote Control kapalı olduğu için görevler buraya yazıldı; oturum açılınca okuyup işe başlar, raporu GENEL'e `BORÇ:`/rapor önekiyle gönderir.

**KASA (D:\atlas) — kapı; `main` itmesi yalnız burada:**
1. kasa-kapi-1211d (ziyaretci-hata-kaynak-1211 + kasa-d8a-liste) kuru kapı sonucunu raporla; Emre KASA ekranında onaylayınca it. SQL (gunluk_g1 3. aşama) canlıda: panel oturumunun beyanı, kapı öncesi canlıda bir kez ölç.
2. Sıraya: origin/worktree-koordinator-kurali-1211, origin/worktree-devir-bildirim-kurali-1211 @9de910600, origin/postit-187b @0a901d9e9 (denetle/paketle koşulmadı: kapıdan geçir).
3. Origin'de main'de olmayan eski dalları (149) ölç: indi / eskidi / yaşıyor tablosu (silme YOK, Emre kararı).
4. KASA.md'deki deftere yazılacakları işle; çeviri kuralını bütün makinelere yaz.

**HAVVA (C:\atlas, tek yazıcı) — mesai kuralı geçerli (Pzt-Cmt 09-19 ağır iş yok; bugün Cuma, 19:00 sonrası tam kaynak):**
1. Post-it: Mac'te postit-kuyruk oturumu #214–#225 sahipsizlerini alıyor; HAVVA `py arac/not.py liste` ile bakıp yalnız Mac'in almadığı notu alır, en çok 1 eşzamanlı.
2. Ek okuma kapsamı: data/ekokuma*.js'ten devlete göre kart sayısı betiği (modelsiz) → kartı en az devletler → ilk 5'in kronolojisini ek okumayla donat (Sonnet, kaynaklı).
3. Rusya ve Almanya ülke kampanyasının durumunu ölç (birleşim kayıtlarında görünmüyor); bitmediyse envanterden devam.
4. Yazılımsal eksik/fazla analizi (arayüz, js/app.js, dolgu/bölge seçici): yalnız okuyup rapor yazar, koda dokunmaz.
Hepsi kendi dalına push, main'e değil.

**Mac:** koordinasyon, post-it kuyruğu, canlı bakış, D8a karşılaştırma, Antigravity brifi (Emre masaüstünde açar).


## 12.12 öğle — MAKİNE DAĞITIMI GÜNCELLENDİ (Emre emri; genel koordinatör)
- **Atlas makineleri: MAC · HAVVA · KASA · UMIT.** EMRELIC'e şimdilik DOKUNULMAZ (orada çocuk dersi var; arayuz-denetim-1211 işi Emre sonra açar). LAB'a iş yok (EczAsist).
- **KASA:** push kapısı olarak devam eder (`main`e yalnız burası).
- **HAVVA ve UMIT:** eczane mesaisinde (Pzt-Cmt 09-19) arka planda, makineyi kastırmayan hafif işler (≤%25 CPU, ≤2 hafif ajan, ağır koşu/indirme yok); 19:00 sonrası ve Pazar tam kaynak.
- **MAC:** bol kullanılır; **koşu şimdilik yapılmaz** (Emre: "daha bir süre koşu yapmayalım"); asıl işler burada: post-it kuyruğu (#216-#225, 1 not = 1 oturum), ek okuma/ülke kampanyaları, D8a karşılaştırma, odak dalının tarayıcı sınaması, koşu öncesi materyal (kaynak) toplama.
- UMIT atlas oturumu uyandir.py ile açılır; görevi hafif: kaynak/PDF materyali toplama (CLAUDE.md kaynak kuralı, `atlas-kaynaklar` klasörü, repoya girmez) ve ek okuma kapsam listesinden kart yazımı (kaynaklı, kendi dalına).
