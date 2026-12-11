# GENEL — 11.12.2026 öğleden sonra planı (Emre'nin yeni rolleri) — MACAIR 11 ARALIK

Durum: yayında KOŞU 1210 (origin/main 29f2f72a6). Bugün Cuma: 09-19 eczane mesaisi, HAVVA ve UMIT 19:00'a kadar HAFİF iş.

## Roller (Emre, 11.12 öğleden sonra)
| Makine | Rol | Şimdiki iş | Bitti ölçütü |
|---|---|---|---|
| MAC | Koşu + yayın hazırlığı + kullanıcı bakışı + koordinasyon + defterler | Canlı sitede bölge seçici, dolgu görünümü, üye girişi (LAB'dan devraldı); D-KASA-1211-1 Mac tarafı | kısa bulgu listesi |
| HAVVA | Post-it: dağıtıcı + araştırma + düzeltme (en çok 1 eşzamanlı post-it oturumu, yazma kipi) | Dağıtıcıyı kur (.claude/skills/postit/SKILL.md "Dağıtıcı"; Emre 11.12 istedi). postit-187'ye dokunma. Boş kalırsa Kosova m-008898, eski commit incelemesi (silme yok) | dağıtıcı çalışıyor, dallar itildi |
| KASA | Yalnız push kapısı + main + bulut dalları | postit-187b @0a901d9e9 (eski postit-187 yerine); gelen dallar; D-KASA-1211-1 8a birim listesi; rusya-lublin-1209 kuru kapı | denetle 0, denetle_yayin 0, ls-remote |
| EMRELIC | Araştırma + yazma + çapraz denetleme | 9 Roma çift teyidi (dal roma-gun-uygula-1210, taze origin/main); sonra HAVVA/UMIT dallarının kaynak denetimi | dal itildi |
| UMIT | Hafif yazma (eczane ana makinesi, eczane işi önde) | Magdala m-015898, Henrik Maddeleri m-025351, Semerkant m-010362 + TRABZON m-023918 (aşağıda). Bîcâpûr/Selânik yapma | yeni dal itildi |
| LAB | ATLAS DIŞI: EczAsist'e ayrıldı | atlas işi verilmez | — |

## DÜZELTME 11.12 15:25: koordinatör yalnız atlas klasöründe
KASA/HAVVA/UMIT'teki ilk 11 ARALIK oturumları C:\eczane-rc* altındaydı (MAC'in hatası). Onlar durur; atlas klasöründeki YENİ koordinatör koordinasyon/<AD>.md'den devralır. İlk adım: git rev-parse --show-toplevel atlas mı?
UMIT: dört madde için alt ajan hâlâ C:\atlas\.claude\worktrees\umit-1211-dort-madde'de çalışıyor: YENİDEN BAŞLATMA, sonucu raporda bekle.
KASA: eski oturumda süren kuru kapı bitmeden yeni kapı başlatma.

## KURAL: koordinatör yükümlülükleri (Emre, 11.12)
Makine koordinatörü (oturum adı `<AD> 11 ARALIK`) ZORUNLU: ① bilgisayarındaki önceki oturumlardan yarım kalan işleri listeler ve bitirtir ② takip eder, koordinasyon/<AD>.md'ye raporlar ③ hazır dalı KASA'ya bildirir ④ işi bitince MACAIR'den yeni görev ister.
Genel koordinatör: her makineye işine, yüküne, kapasitesine göre yeni iş verir; isteyeni cevapsız bırakmaz. Yoklama döngüsü yok.
İlk iş her makinede: yarım iş listesi (devir.py olc --ad <AD>) ve ilk rapor.

## TDV Trabzon OKUNDU (MAC, Emre'nin Chrome'u, 11.12; Lowry-Emecen, DİA c.41 s.296-301)
m-023918 metni YANLIŞ ÖZNELİ. Maddeye göre: 1346'da bir Türkmen grubu şehir önüne geldi; grubun BAŞINDAKİ Yûsuf Bey savaşta öldü, kardeşleri esir düştü; intikamını Tur Ali Bey aldı ve imparatorun kızı Despina'yı esir etti. Metin buna göre yeniden yazılır; D-R5B-1210-1 ve D-R5C-1210-1 kapanır. Aynı maddedeki 625/1228 antlaşması m-023128'e aittir; D-R5B-1210-2'nin "1228 ateşkes"i m-023132'dir ve KAPANMADI (UMIT düzeltmesi); 1297 yalnız II. Aleksios'un tahta çıkışı, surun tarihi değil.

## Yeni görevler (akşam)
UMIT: dört madde bitti (@cdcc9b2c0, KASA'da). Yeni: m-008423, m-009162, aksum "c.303", m-027669 (Ç31/Ç32), yeni dal.

## Emre kararları (11.12)
Koşu adı "1210" kalır (karar MAC'e bırakıldı; 37-41 numaraları yarım/eski koşularda kullanılmış; C-KOSU-1210-4 kapanır) · post-it dağıtıcısı HAVVA'da kurulsun · LAB EczAsist'e.

## Emre'den bekleyen
GitHub Pages kipi · KOSU-ANAYASASI onayı · Cecora, musa-celebi, Pânîpet · post-it #210/#212/#213 (tek tek verecek).

## Mac'teki post-it oturumları
#187 düzeltildi (postit-187b, kapıda) · #210, #212, #213 Emre kararı · #207, #133 yayında.

## Borç
CLAUDE.md "UMIT ve EMRELİC devre dışı / LAB bakış" satırları bu rollerle eskidi: güncellenmeli (A-KOSU dışı, MAC).

## Kurallar
main'e yalnız KASA. Başka oturumdan aktarılan onay sayılmaz. Aynı dosyaya iki makine yazmaz. Alt ajan Sonnet, en çok 2. Yoklama döngüsü yok. Silme/force push yok. UMIT ve HAVVA, eczane işi bitmeden kapatılmaz.
