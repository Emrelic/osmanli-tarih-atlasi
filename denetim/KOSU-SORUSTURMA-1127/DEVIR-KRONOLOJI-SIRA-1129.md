# DEVİR — Kronoloji mantıksal sıralaması (29 Kasım 2026)

Bu belge, kronoloji maddelerine mantıksal sıra verecek oturumun görev tanımıdır. Yazan: HAVVA'daki koşu
soruşturması oturumu ("Koşu kodu analizi"). Dal: `origin/motor-b-dolgu-yerel-1127`.

## Emre'nin talimatı (29.11.2026 gece, kendi sözleri)

Amaç: "dünya kronolojisinin en başından beri tüm kronoloji maddelerine birer tarihi sıralamayı bozmayacak
şekilde bir id numarası vermeliyiz." · "aynı gün aynı tarihteki kronoloji maddelerini de sistem mantıksal
olarak sıraya koymalıdır" · "sadece ay belirtilmiş olan olaylarda mantıksal sıralamayı sistem buna göre ölçüp
numaralandırarak sıralayacaktır" · "aynı yıl olan ve ay ve günü belli olmayan maddeleri sistemimiz bir oturum
açarak mantıksal olarak belli bir sıralamaya tabi tutsun. Yani … A devleti B devletini savaşta yendi kronoloji
maddesi A devleti B devletine savaş açtı kronoloji maddesinden daha önce olamaz" · "eski dönemlerde bazı
olayların sene tarihleri bile net belli değil. 3. yüzyılda ya da MÖ 400-450 arası gibi tarihlerde mantıken
çelişki olmayan ortalama tarihlere ilgili maddelerin yazılması lazımdır" · araya madde: "4000,5 gibi bir rakam
ile yazılabilir".

Karar (Emre, 29.11.2026 gece, 23:12'den önce; sorum: "tarih alanı kaynaktaki gibi kalsın, mantıksal sıra ayrı alanda mı
tutulsun, yoksa ortalama gün doğrudan tarihe mi yazılsın?"): **"MANTIKSAL SIRA AYRI ALANDA TUTULSUN TARİH
ALANI KAYNAKDAKİ GİBİ KALSIN. BU SIRALAMAYI ARAŞTIRMAK VE TAYİN ETMEK İÇİN DE BİR OTURUM GÖREVLENDİR."**

## Ne yapılacak

1. **Şema önerisi (önce bu, Emre'ye kısa teyit):**
   - Tarih alanı (`t`, `gun`) kaynaktaki hâliyle kalır; uydurma gün YAZILMAZ ("Tarih uydurma" kuralı sürer).
   - Mantıksal sıra ayrı alandadır. Bugün yalnız gün içi sıra var: **`gs`** (`VERI-YAPISI.md`, "`data/olaylar*.js`
     — kronoloji" tablosu; 18 Eylül 2026; tamsayı, 10'ar aralık; `app.js` önce `t`, eşitse `gs`). Öneri: aynı
     fikri "aynı ay", "aynı yıl", "aynı yüzyıl/aralık" öbeklerine genişlet (`gs` mi genişler, yeni alan mı,
     oturum önerir). Hassasiyet için belgedeki `kesinlik` (🔜; `gun`·`ay`·`yil`·`onyil`·`yuzyil`·`belirsiz`)
     taslağına bak; kronoloji maddesinde bugün hassasiyet yalnız `gun` metninden okunuyor.
   - Her maddeye **hiç değişmeyen kimlik** (elle ya da betikle bir kez verilir) ile **küresel sıra numarası**
     (betik üretir, elle yazılmaz, araya madde girince yeniden üretilir) ayrı tutulur. Benim önerim budur
     (Emre'nin "4000,5" küsurat fikri de çalışır; hangisi olacağını oturum iki örnekle gösterip Emre'ye sorar).
   - Motorun/haritanın gün isteyen yerinde kullanılacak "türetilmiş gün" sıradan hesaplanır ve yaklaşık diye
     beyan edilir; tarih alanına yazılmaz.
2. **Ölçüm:** kaç madde var (fotoğraf `DURUM-TABLOSU.md`: 4.732; güncel sayı `py arac/durum_tablosu.py` ile
   ölçülür; `origin/main` f3cddadc5'te `data/olaylar*` 153, `data/kronoloji*` 167 dosya), kaçı gün / ay / yıl /
   daha kaba hassasiyetli, kaç öbekte (aynı gün, aynı ay, aynı yıl) birden çok madde var, kaçında `gs` yazılı.
3. **Çelişki denetimi (betik, iki yönde sınanmış):** aynı öbekte mantık sırası bozuk çiftler — savaş açma <
   muharebe < antlaşma; kuruluş < fetih < yıkılış; doğum < cülûs < ölüm; devletin künye ömrü (`devletler.js`
   `f`/`t`) dışında kalan olay; aynı yerin ardışık el değiştirmeleri. Çıktı: bozuk çift listesi (sayıyla).
4. **Sıralama:** öbek öbek, bölge/devlet zinciri sırasıyla (aynı dosyaya dokunanlar tek elden). Sıra kaynaktan
   çıkıyorsa kaynak `ic_not`a yazılır (CLAUDE.md "Kaynak kuralı": TDV ilk başvuru, yalnız yıl veriyorsa
   sıradaki basamak zorunlu); kaynak sıra vermiyorsa sıra "mantıksal (kaynaksız)" diye beyan edilir.
   Araştırma sırasında gün bulunursa tarih de düzelir (ayrı commit, kaynağıyla).
5. **Kabul:** denetim betiği 0 bozuk çift (ya da kalanlar gerekçeli liste) · `py arac/denetle.py` gerilemedi ·
   sıra alanı yazılmış öbek sayısı / toplam öbek sayısı raporda · `VERI-YAPISI.md` güncel.

## Bilinmesi gerekenler

- **Değişmez 2** (kırılmanın ±30 gün içinde madde) ölçütü gevşetilmez; bu iş tarih alanını değiştirmediği için
  ölçüm aynı kalmalı. Türetilmiş günün Değişmez 2'ye bağlanıp bağlanmayacağı AYRI karardır (Emre'ye sorulur).
- **Olay tablosu tasarımı** (16 Ekim 2026, `oturumlar/OLAY-TABLOSU-1016.md`, dal `olay/tablo-1016`; origin'de
  bu dal YOK — 29.11'de `git ls-remote origin "refs/heads/olay/*"` boş döndü, yalnız o oturumun makinesinde
  olabilir): tek OLAYLAR tablosu fikri bu işle örtüşür; önce o şartnameyi bul/oku, çelişme.
- **Motor yeniden yazımı** bu sıraya dayanacak: harita "önceki durum + maddenin farkı" olarak ilerleyecek
  (Emre 29.11: "her kronoloji maddesinde haritamızın sadece ilgili bölümünü hesaplayarak güncellersek…").
  Bu yüzden sıra TAM olmalı (iki madde eşit sırada kalmamalı) ve kimlik hiç değişmemeli.
- Çok dosyaya dokunur (olay/kronoloji dosyaları): başka yazma oturumlarıyla çakışmamak için dosya dosya,
  küçük commit'lerle ve kendi worktree'sinde; push kapısı KASA'da. Alt ajan: araştırma/mekanik işte Sonnet.
- HAVVA'da Ⓑ dolgu koşusu sürüyor (Emre 29.11: 30.11 09:00'a kadar bütün işlemci ve bellek koşuya); bu iş
  HAVVA'da açılmaz.

## Bulunamayan / ölçülmeyen

Güncel madde sayısı ve hassasiyet dağılımı ölçülmedi (yalnız fotoğraf okundu). `gs` yazılı madde sayısı
ölçülmedi. Olay tablosu şartnamesinin güncel yeri doğrulanmadı.
