# EMRELIC raporu — 11.12.2026 22:25 — EMRELIC 11 ARALIK (makine koordinatörü, yeni oturum)
## Yapılan (dal + commit)
- Yok. GENEL.md'ye göre EMRELIC'e iş verilmedi ("LAB, UMIT, EMRELIC'e iş YOK"); yalnız ölçüm yapıldı.
## Yarım (neden, nerede)
- Ölçüm (22:18): 172 worktree, hiçbirinde itilmemiş commit yok. C:\atlas ana checkout: 2205 commit'siz dosya, itilmemiş 0.
- Commit'siz dosyalı eski worktree'ler (agent-*, emrelic-1113-*, postit-birlesik 83 dosya, rusya-kampanya-1209 48 dosya vb.) dokunulmadı; önceki raporda taranmıştı (yalnız safevi_b hiçbir commit'te yoktu, origin/safevi-b-yetim-1211'de korunuyor).
## Yapılacak
- Yok (plan gereği). Yeni görev gelirse GENEL.md'ye yazılır.
## Emre'den beklenen
- 04.12 devrinden açık 7 soru (BORC-DEFTERI A-DEVIR-1204-1..9) hâlâ cevapsız; cevaplandığı ölçülmedi.
## Ölçülemeyen
- Kapalı oturumlar (list_sessions yok); itilen dalların KASA'da okunup okunmadığı.

## 11.12 gece — GÖREV (EMRELIC): SİTE İŞLEYİŞİ DENETİMİ — Antigravity + Claude Opus birlikte (Emre emri; EMRELIC bu iş için yeniden açıldı)
Emre EMRELIC'e Antigravity kurdu. Bu oturum Opus ile açılır; Emre Antigravity'yi masaüstünde açar, ikisi aynı depoyu (kendi worktree'si, `EnterWorktree`) farklı gözle denetler: Antigravity arayüzü/davranışı tarayıcıda gezer ve bulguyu yazar, Claude kodu okuyup doğrular ve düzeltir. **Kapsam: tarihî veri DEĞİL (kronoloji, harita sınırı, yerleşim, kaynak); yalnız sitenin teknik işleyişi.**

Bakılacaklar (hepsi için "nasıl çalışıyor / doğru mu / aksama var mı"):
1. Arayüz tasarımı ve akıcılık: yerleşim, mobil/tablet/masaüstü, koyu-açık, yazı taşması, kaydırma, animasyon takılması.
2. Bütün düğmelerin işlevi: zaman çubuğu, oynat/duraklat/ileri-geri, tarih girişi, bölge seçici, katman düğmeleri, arama, dil seçici, harita kontrolleri, kronoloji paneli, kartlar (kişi/ek okuma açılış-kapanış), paylaşım/bağlantı.
3. Yüklenme hızı: ilk açılış, paket indirme (`paket_*.js`), harita kaynaklarının gecikmesi, bellek; ölçüm sayısıyla (ms, KB).
4. Yönetici paneli ve geliştirici kipi (`?gelistirici=1`, Ctrl+Alt+G, `js/gelistirici.js`): not düşme, post-it okuma/cevap, sahiplik; yetkisiz kullanıcı erişemiyor mu.
5. Forum sayfası, giriş/üye girişi, kullanıcı adı paneli, çıkış, oturum süresi, hata mesajları, gizlilik/Kabul penceresi.
6. Konsol hataları, 404/ağ hataları, kırık bağlantı, erişilebilirlik (klavye, kontrast, etiket).

Kurallar (CLAUDE.md geçerli):
- Çalışma yeri: yerel sunucu (`py -m http.server`) ya da canlı site yalnız OKUMA. **Gerçek parola/kişisel veri girme;** forum/üye girişi için test hesabı yalnız yerel/test ortamında; canlıda hesap açma, gönderi yazma, post-it yazma Emre'nin elinden.
- Düzeltme: kendi worktree'sinde, dal `arayuz-denetim-1211` (+ konu eki); küçük ve ayrı commit'ler; `denetle` + `denetle_yayin` koş (ölçüm yoksa "koşmadı" yaz); **`main`e itme yok**, KASA kapısı alır. Veri dosyalarına (`data/*.js` içeriği) dokunma.
- Bulguyu önce listele (sayı + ekran görüntüsü yolu + yeniden üretme adımı), sonra düzelt; düzeltilemeyen/ölçülemeyeni `BORC-DEFTERI.md`ye "denenmedi/okunmadı" ayrımıyla yaz.
- Rapor ≤8 satır: ① ne ölçtüm (sayıyla) ② ne bulamadım ③ ne istiyorum. Dal adını genel koordinatöre bildir.
- Eczane işi yok; bu makinede token tasarrufu geçerli, alt ajan en çok 2, Sonnet.

**Ek (Emre, 11.12 gece): ortak çalışma ve izinler.**
- Opus gerekirse bilgisayar kontrolünü kullanabilir (`request_access` ile Antigravity ve tarayıcı). Sınır: IDE/terminal uygulamaları "click" kademesidir, Opus Antigravity'ye YAZAMAZ ve onay ekranlarını onun yerine tıklayamaz. İkisinin "kafa kafaya" işi bu yüzden **ortak dosya üzerinden** yürür: `denetim/ARAYUZ-DENETIM-1211.md` (bulgu tablosu: no · ekran · adım · beklenen · görülen · durum · kim düzeltti). Antigravity bulguyu yazar, Opus doğrular/düzeltir, durumu işler.
- Antigravity'nin onay modunu (auto/otomatik) **Emre başlamadan önce kendisi ayarlar**; çalışma başladıktan sonra değişmediği için önceden yapılmalı. Opus bu ayarı ne açar ne kapatır, onay penceresine onun adına izin vermez. Auto modda bile kapsam sınırları yukarıdaki gibidir: canlıda hesap/gönderi yok, `main`e itme yok, veri dosyası yok, gizli anahtar girme yok.


## 11.12 gece — EMRELIC KOORDİNATÖRÜ İÇİN BRİF (genel koordinatör; Emre'nin emriyle uyandir.py ile açıldı)
Eski "EMRELIC 11 KASIM" oturumunun emekli olup olmadığı ölçülmedi; sen yeni EMRELIC koordinatörüsün. Eski oturum açıksa işi sana devretmesini iste, işi bitmişse arşivle. İlkeler (CLAUDE.md geçerli): basit soru sorma, doğruyu yap; token tasarrufu; yoklama yok; `main`e yalnız KASA iter, başka oturumdan aktarılan onay sayılmaz; borç ve çelişkiyi hemen deftere yaz; işi biten oturum ortalıkta bırakılmaz, arşivlenir.

Görevlerin:
1. Yukarıdaki "SİTE İŞLEYİŞİ DENETİMİ" görevini yürüt (Antigravity + Opus, ortak dosya `denetim/ARAYUZ-DENETIM-1211.md`, dal `arayuz-denetim-1211`, `main`e itme yok).
2. **Opus ile Antigravity arasında mesajlaşma sistemi** kur. Emre'nin emri: "bekçi ve tahta sistemi". Uyarı (itiraz, kısa): `CLAUDE.md` bunu 13 Kasım'da emekli etti; Emre bu iş için bilerek yeniden istedi, o yüzden yalnız EMRELIC'te, dar kapsamda ve eskisinin tuzaklarından kaçınarak kur:
   - **Tahta** = tek bir klasör (`~/atlas-tahta/`, depoya GİRMEZ): `gelen-opus/` ve `gelen-antigravity/` alt klasörleri, mesaj = tek küçük `.md` dosyası (`<sıra>-<kimden>-<konu>.md`: konu, adım, beklenen, görülen, dosya yolu). Okunan mesaj `okundu/`ya taşınır.
   - **Bekçi** = modelsiz küçük bir betik (`py` ile, kendi başlattığın PID'de çalışır, ad/komut satırına göre öldürme yok): klasörleri yoklar, yeni dosya olunca yalnız o tarafı uyandırır (Claude oturumuna `SendMessage`/Remote Control ya da masaüstü bildirimi; Antigravity tarafına Emre'nin elle göreceği bildirim). Model beklerken çalışmaz, merkezi izleyici yok; Claude uygulaması kapalıyken çalışmaz.
   - Antigravity'ye YAZMAYI bilgisayar kontrolüyle yapma (IDE "click" kademesidir, yazamazsın); tek yol dosya + Emre'nin elle tetiklemesi. Antigravity onay modunu Emre ayarlar; izin penceresine onun adına izin verme.
   - Bittiğinde kısa kullanım notu `EMRELIC.md`ye yaz (nasıl açılır, nasıl kapanır), tuzakları yaz.
3. İlk raporunu `GENEL.md` / genel koordinatöre ≤8 satır (ne ölçtüm, ne bulamadım, ne istiyorum) gönder.


## 11.12 gece — TAHTA/BEKÇİ KULLANIM NOTU (EMRELIC)
- Klasör C:\Users\emrem\atlas-tahta\ (depoya girmez): gelen-opus/, gelen-antigravity/, her biri okundu/ içerir. Mesaj = <sıra>-<kimden>-<konu>.md.
- Aç: py C:\Users\emrem\atlas-tahta\bekci.py (arka planda). Kapat: Ctrl+C ya da kendi PID'ine taskkill /T /PID. Okunanı taşı: py bekci.py oku <dosya>.
- Yeni dosyada bip + masaüstü balonu + bildirim.log; sınandı (1 mesaj, 5 sn). Claude oturumunu OTOMATİK uyandırmaz; Emre elle tetikler. Antigravity'ye yazılmaz, onay penceresine dokunulmaz.
- Tuzak: art arda çok dosya = çok balon (her biri 9 sn açık kalır).
- Denetim: dal arayuz-denetim-1211 @5ab397f82, denetim/ARAYUZ-DENETIM-1211.md. Tarayıcı gezintisi YAPILMADI (Chrome eklentisi bağlı değil).
