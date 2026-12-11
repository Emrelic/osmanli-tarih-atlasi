# EMRELIC raporu — 11.12.2026 — EMRELIC 11 ARALIK (makine koordinatörü)

## Biten (dal + commit)
- 9 Roma çift teyidi (C-ROMA-1210-5): origin/roma-gun-uygula-1210 @519555f1d, KASA'ya bildirildi (okuduğu doğrulanmadı).
  - 6 madde güne indi: m-001259 (0293-03-01) · m-001270 (0303-02-24) · m-001274 (0305-05-01) · m-001281 (0312-10-28) · m-001284 (0313-04-30) · m-001324 (0363-06-26).
  - 3 aday UYGULANMADI, gün maddedeki olayı tarihlemiyor (yalnız ic_not): m-001133 (105: Traianus'un yola çıkışı) · m-001174 (198: unvan günü) · m-001297 (325: konsil açılışı; ayrı madde m-001298 var).
  - Kaynak sayfaları yeniden açılmadı; alıntılar denetim/ROMA-GUN-1210.md'den. m-001270 tek bağımsız tanığa (Lactantius) dayanıyor, "çift teyit" sayılmamalı.
  - denetle öncesi/sonrası birebir aynı (çıkış 1, tabanda da 1) · ceviri.py denetim 0 · paketle/damga/kronoloji_sira koşmadı.
  - BORC-DEFTERI C-ROMA-1210-5 satırı güncellenmedi (deftere yazan güncellesin).
- Koruma: origin/safevi-b-yetim-1211 @01bffdb8b: hiçbir commit'te olmayan data/kronoloji_safevi_b.js (4 madde, 9 Aralık). İNCELENMEDİ; Iranica günleri arama özetinden. Doğrudan main'e alınmasın.

- HAVVA/UMIT dallarının kaynak denetimi: origin/kaynak-denetim-emrelic-1211 @66f9388ca (denetim/KAYNAK-DENETIM-EMRELIC-1211.md). 14 satır: 8 doğru · 1 yanlış · 2 belirsiz · 3 okunamadı (TDV bu makinede 403; engel aşılmadı).
  - YANLIŞ: kosova-1389-1211 m-008898 ic_not_d "Gregoryen karşılığı 28 Haziran" (hesap: 23 Haziran; t ve metin etkilenmiyor). → HAVVA
  - BELİRSİZ: umit-1211-roma-teyit m-023132 (ateşkes okunan kaynaklarda yok; Brienne'in naiplik yılı çelişkisi ic_not'ta yok) → UMIT · ingiltere-ek-b3-1211 Boer kartının ilk cümlesi kaynaklarda yok → HAVVA
- MACAIR'in ikinci görevi: origin/emrelic-semerkant-1211 @ceffaf475 (umit-1211-roma-teyit @c05334949 üstünde; o dal umit-1211-dort-madde'yi içerir).
  - m-023132: "Bulgaristan'la ateşkes" başlıktan çıkarıldı; naiplik yılı çelişkisi ic_not'ta.
  - Semerkant: s: zincirine Bâbür dönemi 1500-11-01 → 1501-07-17 (timurlu). Yeni madde m-033099; m-010362 olaylar_2s_0919'a taşındı. İki gün de TEMSİLÎ (kaynak: Bâbürnâme, tek tanık olayın faili; TDV okunmadı). Haritada koşudan sonra görünür.
  - İki olay metni 29 dile çevrildi (bu oturumun çevirisi, ikinci göz yok). ceviri denetim 0 · denetle: yalnız +2 kapalı kırılma.
  - paketle/damga/kronoloji_sira koşmadı (KASA).
- Son görev: origin/emrelic-lublin-metin-1211 @a8db85af2: m-011508 metni daraltıldı + 29 dil. rusya-lublin-1209 ile birlikte ya da ondan sonra inmeli. ceviri denetim 0 · denetle yalnız-taraf +1 (Braslav; o dal inince taşınır, sonrası ölçülmedi). paketle/damga koşmadı.
- EMRELIC 11 ARALIK oturumu EMEKLİ: açtığım worktree'ler kaldırıldı, süren ajan/süreç yok. İtilen dallar KASA'yı bekliyor: roma-gun-uygula-1210 · emrelic-semerkant-1211 · emrelic-lublin-metin-1211 · kaynak-denetim-emrelic-1211 (rapor) · safevi-b-yetim-1211 (yalnız koruma).

## Süren
- Bu makinede süren atlas süreci 0; ListAgents'ta bu makineye ait başka oturum görünmedi (list_sessions aracı yok, kapalı oturumlar ölçülemedi).

## Yarım (ölçüm)
- origin/main 29f2f72a6. Yerelde kalıp origin'e itilmemiş commit: 0.
- 174 worktree; commit'siz dosyaların içeriği tarandı (geçici AppData worktree'leri hariç). Hiçbir commit'te olmayanlar: safevi_b (yukarıda korundu) · oturumlar/defter.json (eski kayıt defteri) · eski koşu klasörlerinin üretilmiş çıktı/logları (atlas-kosu13/14/15/17/18, sinav, yuk-bolme) · postit-9 üretilmiş paketleri · roma-R1R2-1208'de iki denetim özetinin yerel hâli (konunun commit'li hâli 4ef54ee39, bebb53f4d) · zincir-64-devam'da iki indirilmiş PDF.
- roma-r1r2-1210 worktree'si kilitli (pid 9880 çalışmıyor); içindeki 14 commit'siz dosya main'dekiyle birebir aynı.
- C:\atlas ana checkout 3325 commit geride, 2205 "commit'siz" dosya (yalnız defter.json hiçbir commit'te yok). Dokunulmadı.
- Stash 1 (11.11, yalnız oturumlar/defter.json).
- Main'de olmayan eski EMRELIC dalları: rusya-lublin-1209 (1 commit; KASA kuru kapı sırasında) · ceviri-ekokuma-1125 (64 commit; İngilizce 1.094 kart).

## Yapılacak
- Bu oturuma verilen görevlerin hepsi bitti; yeni EMRELIC işi için yeni oturum açılır.
- Roma gün araması: 16 madde denenmedi (verim düşük: ikinci partide 25'te 0 çift teyit). Öneri: sürdürmeyelim.
- Post-it: 11 not sahipsiz (#214-#224). Dağıtıcı HAVVA'da; bu makinede almıyorum.

## Emre'den beklenen
04.12 devrinden deftere AÇIK duran sorular (sonradan cevaplanıp cevaplanmadığı ölçülmedi; ayrıntı BORC-DEFTERI A-DEVIR-1204-1..9):
1. Venedik ek okuma: yalnız ilgili bölümü okunan 30 kayıt yayında kalsın mı?
2. Ek okuma çevirisi: kalan 20 dil (≈1,2-1,6 haftalık pay) ve yayın kipi.
3. Uçuş ayarları penceresi: 12 bulgudan dört düzeltme yapılsın mı?
4. Eksik portreler: doldurmaya başlansın mı?
5. Yeni motor prototipi: 4 yorum sorusu + Bacirge + 16 yön.
6. Telefon dikey görünüm: kesilen alt yazılar gizlensin mi?
7. denetim/DEVIR-KOORDINATOR-1126.md'deki 15 maddelik liste.
Ayrıca 09.12 raporundan: açılamayan (403) kaynak sayfaları listesi; Dinefwr kuruluş tarihi kaynağı.

## Ölçülemeyen
- get_usage ve oturum adlandırma/arşiv araçları bu oturumda yok: oturum adı `EMRELIC 11 ARALIK` yapılamadı (şu an "Atlas çok bilgisayarlı çalışma düzeni").
- ~/.claude/scheduled-tasks altında iki eski görev tanımı var (atlas-0340-devam, atlas-saatlik-durtme); etkin olup olmadıkları ölçülmedi.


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
