# Tasarımcı + Site Tasarımcısı/UX şapkası — KRONOATLAS eleştirisi

Kaynak: `ekran/*.png` (masaüstü 1440x900, telefon 390x844 @2x; 15 görüntünün hepsine bakıldı), `tikla_ozet.md`, `index.html`, `css/style.css`, `css/telefon.css`, önceki ölçüm `SITE-DENETIM-1208/arayuz.md` (yeniden ölçülmedi). Gerçek kullanıcı, gerçek cihaz ve renk körlüğü benzetimi yok; renk yorumları ekran görüntüsünden "göz kararı"dır.
Not: ekran görüntülerinde lejant paneli ve "Tam ekran gezmek ister misiniz?" kutusu, tıklama betiğinin önceki adımlarından kalma. Kullanıcının ilk görüşü değil. Ama "kapanmadan kalan katman" sorununu (UX-9) gösteriyor.

---

## BÖLÜM 1 — TASARIMCI ŞAPKASI

### T1. Marka dili tutarsız: ciddi atlas mı, oyun arayüzü mü?
- Gözlem: Üst çubuk koyu şarap rengi + altın (`masaustu-00`), yan panel krem/parşömen, pencereler iki ayrı dilde: Beta/Yapım penceresi koyu bordo (`masaustu-02`), Tanıtım/Dizin/Ayarlar krem (`masaustu-03/04/05`), devlet seçici kırmızı başlıklı (`masaustu-09`). Düğme dili de üçe bölünmüş: dolgulu kırmızı (Kişiler), kenarlıklı beyaz (Geç), gri-bej (Butonlar menüsü).
- Neden önemli: "bu tek bir ürün" hissi zayıflıyor; her pencere farklı bir yerden gelmiş gibi. Hedef kitle öğrenci/öğretmen; güven için tutarlılık gerekir.
- Öneri: tek pencere kabuğu (başlık şeridi, kapat düğmesi konumu, birincil/ikincil düğme stili) ve 3 düğme düzeyi tanımla. Beta penceresi de krem kabuğa geçsin.
- Etki orta · Maliyet orta.

### T2. Renk paleti: sıcak, tutarlı ama çok "bordo-altın ağır"; devlet renkleri ayırt etmede riskli
- Gözlem: `--osmanli-kirmizi:#b3122f`, `--altin:#b8860b`, panel `#f7f1e3` (`style.css:4-9`). Haritada Osmanlı kırmızı (`masaustu-02`), komşular yeşil (Eflak, Karaman), turuncu-hardal (Macaristan), mor/pembe (Lehistan, Bizans-pembe), mavi (Venedik). Lejantta "Doğrudan idare" ile "Osmanlı'ya tâbi devletler" iki koyu-açık kırmızı (`masaustu-06`), "İşgal altında" gri-kırmızı da aynı aileden: yan yana üç kırmızı tonu.
- Renk körlüğü (kaba): Osmanlı kırmızısı ile komşu yeşilleri (Eflak/Karaman/Boğdan, `masaustu-02`, `masaustu-03`) kırmızı-yeşil körlüğünde (deuteranopi) benzer koyu-olive tonlara düşer; asıl sınır bilgisi renk ile veriliyor, desen/kontur yok. "Sınır çizgileri" var ama ince. Lejanttaki 3 kırmızı ton (doğrudan/tâbi/işgal) da yalnız doygunluk farkıyla ayrışıyor — gri tonda neredeyse aynı.
- Neden önemli: sitenin ana vaadi "haritada tam o değişimi gör"; değişim rengin farkıyla algılanıyorsa körlüğü olan %5-8 erkek kullanıcı kaybolur ve projeksiyon/ekranda tâbi/doğrudan farkı okunmaz.
- Öneri: (a) tâbi ve işgal için renk yerine desen (çizgili/noktalı dolgu) ya da kalın kesikli sınır; (b) bir renk körlüğü benzetimiyle (Chrome DevTools "Emulate vision deficiencies") kontrol ve komşu devlet paletinden kırmızı-yeşil çiftlerinin biri turuncu/mavi eksenine alınsın; (c) lejantta aynı gri tonda sınama.
- Etki yüksek · Maliyet orta (palet verinin fonksiyonu: `arac/renk_olc.py` ve HAVVA koşusu gerekir; bu yüzden desen çözümü daha ucuz).

### T3. Harita etiketleri: yoğun, çakışan, öncelik belirsiz
- Gözlem: `masaustu-00` — İstanbul çevresinde 40+ etiket, hepsi aynı ağırlıkta küçük gri-siyah; "İstanbul", "Edirne", "Bursa" (devlet merkezleri) ile "Ahtapolu (Ahtapol)" gibi köy ölçeği neredeyse aynı görünür. Etiketlerin üstüne gölge/bölge adı ("Edirne bölgesi", "Bursa bölgesi") soluk şekilde biniyor (`masaustu-00`, `telefon-00`: "Bursa bölgesi / Adranos (Orhaneli)" üst üste; "Söğüt/Söğüt bölgesi" okunmuyor). Telefonda "CANDAR" büyük bölge adı ile "Karadeniz Ereğli" çakışıyor (`telefon-00`).
- Çift dilli etiketler "Ahtapolu (Ahtapol)", "Eski Zağra (Stara Zagora)", "Kiril... (Chisinau)" etiket uzunluğunu iki katlıyor; çakışmanın bir nedeni bu.
- Neden önemli: çakışan etiket = okunmayan etiket; eğitim aracında yer adı ana içerik.
- Öneri: etiket önemine göre 3 boyut/ağırlık (başkent kalın+büyük, merkez orta, küçük yerleşim ancak yeterince yakınlaşınca), bölge adlarını yerleşim etiketinden ayrı ve daha soluk katman yap, çakışma gidermeyi (collision) bölge adlarına da uygula; çift dilli ad yalnız hover/seçili iken ya da yakınlaşınca gelsin.
- Etki yüksek · Maliyet orta.

### T4. Tipografi: iki ailenin yarı çalışması, çok küçük punto yaygın
- Gözlem: Aileler `Segoe UI` (arayüz) ve `Georgia` (başlıklar) (`index.html:64,68`, `style.css` font-family sayımı: 6 farklı yığın, 2 monospace). Web fontu yüklenmiyor (`index.html`'de font bağlantısı yok): Windows dışında (Mac/Android/Linux) `Segoe UI` yok, geriye generic sans-serif/serif düşer; marka tipografisi platforma göre değişir. Mac'te ekran görüntüsündeki kimlik tutmaz.
- Boyut ölçeği düzensiz: `style.css`'te 299 `font-size` bildirimi; en sık 12px (52), 11px (47), 13px (33), 12.5px (21), 11.5px (21), 10.5px (20), 10px (19), ayrıca 9px, 9.5px, 7px, 6px. Yani ölçek değil, yığılma: 15'ten fazla yarım-piksel adım. Önceki ölçümde 12px altı metin ~2300 düğüm (harita etiketleri dahil).
- Ekran görüntüsü kanıtı: ayar penceresindeki yardım metinleri küçük altın renk (`masaustu-05`: "(masaüstü ya da telefon düzeni; otomatik = cihaza göre)") krem üstünde altın düşük kontrast (tahminen ~3:1); kronoloji maddesinde tarih etiketi soluk altın/gri üstüne gri (`masaustu-00`: "Haziran-Temmuz 1453"); geçmiş/gelecek maddeler zaten soluk.
- Türkçe karakter: İ, ı, ş, ğ, ç doğru basılıyor, `Segoe UI` ile sorun yok. Ancak aralıklı yazılan metin ("Harekât", "Kuşatmayla" harf aralığı düzensiz) `masaustu-00` sol alt kutuda ve telefon dizinde "Çandarlı Hayreddi Paşa" biçiminde bozuk satır sonu var (aşağıda U-13).
- Öneri: 5 basamaklı ölçek (11/12/14/16/20), yarım pikseller sil; en küçük gövde metni 12px, hedef 13px; yardım metni için kontrastı 4,5:1'e çek; ya sistem yığınını bilinçli seç ya bir sunucu-kendi (self-host) font ekle.
- Etki orta · Maliyet orta (299 bildirim tek tek elden geçer; CSS değişkenine toplamak ucuzlatır).

### T5. Görsel hiyerarşi: göz nereye gidiyor?
- Gözlem (`masaustu-00`, modal kapalıyken): Göz önce parlak altın "1453" ve kırmızı-bordo başlık çubuğuna, sonra sağ paneldeki vurgulu sarı kart "29 Mayıs 1453 İstanbul'un Fethi"ne gidiyor — bu doğru. Ama harita üzerindeki değişimin kendisi (yeni sınır) için ayrı bir görsel çıpa yok; harita yoğun etiketlerle dolu.
- Üst çubuk 8 öğeyle (+, −, Butonlar, BETA, tarih, olay başlığı kesik "İstanbul'un F…", katılım listesi kesik, 1453, Daralt, Türkçe, Giriş) kalabalık; olay başlığı yarım kesilip (`masaustu-00`) ana bilgiyi taşıyamıyor. Kısıtlı alanda "Katılım: İstanbul, Limni, İm…" gibi küçük kesik metin değer katmıyor.
- Alt çubukta 9 kontrol (geri/oynat/ileri, akış, hız, tarihe git, şehir yaz, Uçuş ayarları) aynı ağırlıkta; birincil işlev (Oynat) ikincilden ayırt edilmiyor.
- Öneri: başlıkta olay adı tam görünsün (bir satır/iki satır), katılım listesini harita üstü bir rozete taşı; Oynat düğmesine birincil stil; fetih gibi seçili olayda haritada kısa süreli vurgu (sınır halkası ışıması).
- Etki orta-yüksek · Maliyet orta.

### T6. Panel/harita oranı
- Gözlem: masaüstünde harita ~64%, panel ~36% (`clamp(420px, 36vw, 570px)`, `style.css:926`). 1440 genişlikte harita 920px; üst çubuğa 2 şerit (üst + alt) ve panel başlığı eklenince haritanın dikey alanı 1440x900'de ~800px. Makul. Panel "Daralt" ile 24vw'ye iner (`masaustu-06` panel dar değil ama arayüz değişiyor); modal pencereler (Dizin, Ayarlar) harita alanına ortalanmış ama panel de bu kadar koyulaşıyor.
- Telefon (`telefon-00`): dikeyde harita ~45%, kontrol şeridi, hükümdar kartı, sekmeler, liste. Harita kısmında hem üstte 4 düğme hem altta lejant bindirmesi var; harita okunabilir alanı küçük.
- Öneri: telefonda panel ikili durum (küçük/büyük) yerine çekmece (bottom sheet) ile sürükle-yükselt; harita ilk açılışta daha büyük.
- Etki orta · Maliyet büyük (telefon düzeni değişir).

### T7. İkonografi tutarsız
- Gözlem: karışık stil — renkli sistem emojileri (🚧, 📜, 👤, ⚔, 🌍, 🧭, 😊) ile tek renkli Unicode simgeleri (⚙, ℹ, ☰, ⏮ ▶ ⏭, ⛶) bir arada (`masaustu-00b`, `masaustu-04`, `masaustu-05`). "Siteyi tanı" ℹ, "Kaynaklar" ⓘ, "Kaynakça" 📖, "Kaynaklar" 📖 (dizin sekmesi) — farklı simgeler/adlar. Emoji görünümü platforma göre değişir (Windows/Apple/Google farkı); marka bir tasarım değil işletim sistemi tarafından çizilir.
- Öneri: tek çizgi-simge seti (ör. inline SVG) ile ~25 simge; emojiyi yalnız içerik tonunda (kronoloji emojileri) bırak.
- Etki orta · Maliyet orta.

### T8. Karanlık/aydınlık
- Gözlem: arayüz zaten çift ton: koyu şarap şeritler + krem paneller; `prefers-color-scheme` yalnız statik sayfada (`css/statik.css:3`), ana arayüzde yok. Harita üstünde krem lejant ve krem pencereler karanlık sistem temasında parlama yapar; harita altlığı ("Esri fotoğrafı") koyu bölgelerde etiket kontrastını düşürür (`masaustu-00`: koyu yeşil/kahve üstüne siyah etiket).
- Öneri: etiket "halo" (açık dış çizgi) ya da altlığı bir tık aç; tam karanlık tema ikinci öncelik (yoğun iş).
- Etki düşük-orta · Maliyet orta-büyük.

### T9. Marka: KRONOATLAS adı yeterince görünür değil
- Gözlem: `<title>` "KRONOATLAS — Etkileşimli Tarih Atlası" (`index.html:6`), ama ekranda marka yalnız küçük "BETA" rozeti ve bir yerde "KRONOATLAS'a hoş geldiniz". Üst çubukta logo/ad yok (`masaustu-00`); yayın adresi `osmanli-tarih-atlasi`, sayfa başlığı KRONOATLAS, `CLAUDE.md` "Osmanlı Tarih Atlası": üç ad. İlk bakışta "bu site ne?" sorusu üst çubukta yanıtlanmıyor.
- Öneri: üst çubuğun soluna küçük wordmark; tek bir kullanıcıya dönük ad kararı (kronoatlas / Osmanlı Tarih Atlası) ve alt başlık: "1281–1923 gün gün Osmanlı".
- Etki orta · Maliyet küçük.

---

## BÖLÜM 2 — SİTE TASARIMCISI / UX ŞAPKASI

### U1. İlk 10 saniye: iki üst üste engel, ikisi de içerik değil
- Gözlem: ilk açılışta masaüstünde önce "Yapım aşamasındadır" penceresi (`masaustu-00`), "Tamam" sonrası Tanıtım turu 1/24 (`masaustu-03`). Telefonda ikisi aynı anda, üst üste (`telefon-00`: tur kartı arkada görünüyor "1 / 18" ve ön planda yapım penceresi; `telefon-00b`: Butonlar menüsü açıkken tur kartı üstünde). Beta penceresi ayrıca "BETA" rozetinden de açılıyor (`masaustu-02`) ve içeriği ilkiyle aynı bilgi.
- Neden önemli: kullanıcı haritayı görmeden iki pencereyi kapatmak zorunda; ilk izlenim "yapım aşaması, hatalı olabilir" olumsuz karşılama. Telefonda üst üste iki modal erişilebilirlik ve odak tuzağı hatası.
- Öneri: tek karşılama (beta notunu turun ilk karesine ya da üst çubukta ince bir şeride taşı); tur kendiliğinden değil, haritada olay seçili iken küçük "Turu başlat (60 sn)" çağrısı olsun; beta bildirimi ilk ziyarette tek sefer, kapatınca bir daha. 24 adım tur (telefonda 18) çok uzun: 5-6 adımlık çekirdek tur + "daha fazlası".
- Etki yüksek · Maliyet küçük.

### U2. Tanıtım turu: yardım mı engel mi?
- Gözlem: `masaustu-03` — metin iyi ("zaman ilerledikçe devlet sınırlarının nasıl değiştiğini gösterir…bir madde okuduğunuzda haritada tam o değişimi görürsünüz"; sitenin vaadi doğru anlatılıyor, takdiri hak ediyor). Ama kart haritanın ortasında, vurguladığı parçanın yanında değil (ilk adım genel, sonrakiler için 23 adım var). "Geç" düğmesi "İleri"den büyük ve vurgulu kenarlı (`masaustu-03`: Geç dev kırmızı kenarlı, İleri küçük dolu): birincil eylem "Geç" gibi görünüyor — niyet tersine. "Bu bilgisayarda bir daha gösterme" işaretli geliyor (varsayılan işaretli), bu iyi.
- Öneri: İleri birincil (dolu, büyük), Geç ikincil (metin düğmesi); adımlarda hedef öğenin çevresinde spot ışığı; ilerleme "3/24" yerine nokta çubuğu.
- Etki orta · Maliyet küçük.

### U3. "☰ Butonlar" menüsü: önemli araçlar gizli
- Gözlem: `masaustu-00b`, `telefon-00b` — `Butonlar` tıklanınca 5 başlıklı (HESAP, KEŞFET, HARİTA GÖSTERİMİ, GEZİNTİ, TOPLULUK VE BİLGİ) bir panel; içinde 13 işaret kutusu/seçici, Dizin, Kaynakça, Yüzyıllar, Forum, İletişim, Ayarlar, Tam ekran. Yani Dizin (kişi/savaş/antlaşma), Yüzyıllar, Kaynakça, "Bölgeye yakınlaş" gibi atlasın en değerli ikinci katmanı bir hamburger arkasında. Menü adı "Butonlar" (araç düğmeleri) kullanıcı dili değil, geliştirici dili; ipucu "Araç düğmelerini göster/gizle".
- Menünün kendisi de bir ayar sayfası: işaret kutuları ("Küre görünüm", "Altlık", "Yerleşim yerleri", "Siyasî yapılar", "Yumuşak renk", "Sınır çizgileri", "Sınır türü", "Harekât okları", "Menzil yolları", "Kaynaklı sahiplik halkaları") yan yana "gizli 282 / 584 / 29" sayaçlarıyla — sayaçların ne dediği belli değil (gizli 282 neyin sayısı?).
- Neden önemli: keşfedilebilirlik düşük; araç ile ayar karışmış; ilk kullanıcı "Katmanlar" ile "Araçlar"ı ayırt edemez.
- Öneri: ad "Menü" ya da "Araçlar"; ikiye böl: görünür üst çubukta Dizin + Ara + Yüzyıllar (birinci düzey), "Katmanlar" (harita üzerinde bir düğme, sağ üstte yaygın harita katman denetimi gibi) ve "Ayarlar"; sayaçları "282 gizli" yerine anlamlı etiket veya kaldır.
- Etki yüksek · Maliyet orta.

### U4. Ayar sayısı ve karmaşıklığı
- Gözlem: Genel ayarlar (`masaustu-05`/`telefon-03`) 5 ayar: Görünüm (Otomatik/Masaüstü/Telefon), Emojiler, Dünya olayları (8. boyut, "deneysel"), Bölgesel olaylar (açılır "gösterme"), Devletlerin dünya kronolojilerini göster (açılır). Her birinin altında 3-4 satır teknik açıklama ("bölge puanı 1-5", "puansız dış maddeler yalnız 'hepsi'de görünür — şu an 3514 dış madde gizli · 21 istisna görünür"). Uçuş ayarları (`masaustu-08`): 3 kip + "Görüş alanı" (kamera yüksekliği, yakın↔uzak kaydırıcı, görüş genişliği km, genişlik kipi, otomatik odaklama "ZİPLASIN mı — sıçramalıdır, adaptif genişlik bunun yumuşak hâlidir") + "Yerleşim" (ortala/kenardan, kenar payı %, imparatorluk görünümü pay px) + "Devlet toprağı görünsün…" — kaydırınca daha fazla. Yani kamera mühendisliği parametreleri son kullanıcıya açık.
- Kim kullanır: yalnız geliştirici/Emre. Öğrenci "Kamera yüksekliği, Genişlik kipi, İmparatorluk görünümü payı (px)" hiç anlamaz; yanlış ayar haritayı bozabilir (varsayılana dönüş düğmesi görünmüyor).
- Dil: "ZİPLASIN mı", "deneysel", "puansız dış maddeler", "8. boyut", "ARTIK" gibi dahili terimler (`masaustu-05`, `masaustu-08`).
- Öneri: Uçuş ayarlarını "Gelişmiş" arkasına al; ana yüzeyde yalnız Pasif/Ani/Uçuş seçimi + "Hız"; "Varsayılana dön" ekle; ayar metinlerini 1 cümleye indir, teknik ayrıntıyı bilgi (i) ikonuna al.
- Etki yüksek · Maliyet orta.

### U5. Kronoloji listesi: okunur ama yorucu
- Gözlem: sağ panelde (`masaustu-06`) tarih (altın küçük), başlık, sağda emoji, altı çizgi; geçmiş-gelecek maddeler soluk gri. Hoş yanlar: seçili madde sarı kart; günlü maddelerle "Haziran-Temmuz 1453" gibi yaklaşık olanlar etiketle ayrışıyor; "(1455 Sırbistan seferinin hemen ardından; gün bilinmiyor)" gibi dürüst belirtmeler güven verir. Sorunlar: (1) en üstte "Dünyada 1453-05-29 · İstanbul'un fethi — Bizans İmparatorluğu sona erdi" kartı ile seçili madde aynı olayı iki kez gösteriyor (`masaustu-00`); (2) tarih biçimi karışık: "1453-05-29" (ISO, o kartta) ile "29 Mayıs 1453"; (3) madde numarası simgeleri ①②③ ve ⓘ saat simgesi kafa karıştırıyor (neyi sayıyor?); (4) üstteki "2868 / 5182 başlık · 3514 gizli" ve "5300 / 5303 başlık · 3470 gizli" (`masaustu-09`) — sayı sürekli değişiyor ve ne olduğu belli değil; (5) devlet etiket rozetleri (`masaustu-08`: "Sovyet Rusya / SSCB +4", "Dünya", "Doğu Avrupa") üç ayrı yarı-yarıya önemsiz rozet, satırı gürültülü yapıyor.
- Neden önemli: kronoloji sitenin kalbi; her satır tek taramada okunmalı.
- Öneri: tarih biçimini tekilleştir (yalnız "29 Mayıs 1453"); numara/ikon anlamını lejantla (veya kaldır); "Dünyada" kartını kronolojinin içine eritme ya da başka başlıkla; sayaçlar yerine "Kronoloji · 5.182 madde" ve filtre aktifse "(3.514 gizli — göster)" bağlantısı; rozetleri en çok 2'ye düşür.
- Etki orta-yüksek · Maliyet orta.

### U6. Arama: üç ayrı arama, birbirinden ayırt edilmiyor
- Gözlem: aynı ekranda (a) "Kronolojide ara" (panel, `masaustu-00`), (b) "şehir yaz ve git" (alt çubuk) ve "tarihe git" (alt çubuk), (c) Dizin içi "Ara" (`masaustu-04`), (d) devlet seçici "Devlet ara" (`masaustu-09`). "Bu günde haritada olan yeri ara" ipucu var ama alanın görünen etiketi "şehir yaz ve git" — ad farklı. Dizin içindeki arama gövde metni de arıyor mu belli değil. Telefonda (`telefon-04`) arama alanı "Kronolojid…" diye kesik. Tarihe-git örnek formatı ("Örnek: 1453 · 29 Mayıs 1453 · 29.05.1453") ipucuda gizli, alanın yer tutucusu yalnız "tarihe git".
- Neden önemli: kullanıcı "İstanbul'u ara" dediğinde hangi kutuya yazacağını bilmez; hiçbiri genel arama değil.
- Öneri: tek evrensel arama kutusu (yer + kişi + olay + devlet; sonuç tipleriyle: 📍Yer, 👤Kişi, 📜Olay), tarihe git ayrı kalsın ama yer tutucusu "Tarihe git: 29.05.1453".
- Etki yüksek · Maliyet orta-büyük.

### U7. Devlet seçici: güçlü ama yoğun; mantık iki kavramlı
- Gözlem: `masaustu-09` — başlık "Kronoloji seçimi / Bir ODAK devlet ve istersen birlikte akacak EK devletler seç". İki sütun (ODAK yuvarlak, EK kare), "Yuvarlak = odak: tek devlet; harita ve kamera onu izler. Kare = ek: istediğin kadar", 2283 devlet alfabetik, "Arkeoloji" ve "21. Hanedan (Tanis)" gibi devlet olmayanlar ve çok eski/ilgisiz kayıtlar listenin başında; Osmanlı seçili üstte. "Görünenlerin hepsini ekle (2283)" tehlikeli bir toplu düğme gibi duruyor. Alfabetik sıralamada "Abbâdîler" "Abbâsî" "Abdâlî"… Osmanlı öğrencisi için uygun değil.
- İyi yan: ODAK/EK ayrımı ve renkli nokta açıklaması açık, "Ayarlar hemen uygulanır" notu doğru.
- Öneri: varsayılan sıralama "seçili çağa göre ilgili devletler" (haritada o tarihte var olanlar önce), "Önerilen" sekmesi (Osmanlı + komşuları), alt başlık: "Şu an haritada: 41 devlet"; "hepsini ekle" onay iste; ana toolbar'da neden 2283 devlet olduğu açıklansın.
- Etki orta · Maliyet orta.

### U8. Dil seçimi
- Gözlem: `masaustu-07`, `telefon-04` — "Türkçe ▾" açılır menü 14 dil (Türkçe, English, العربية, Español, Français, Русский, 中文, हिन्दी, Português, Deutsch, 日本語, فارسی, Italiano, Polski), her biri kendi yazı sistemiyle: doğru yöntem. Kusurlar: (a) önceki ölçüm `?dil=en`'de 554 Türkçe-harfli düğüm (çoğu yer adı ama arayüz sızıntısı da var), `?dil=ar`'da tarih biçimi sızıntısı; yani menü vaat ettiğini tam sağlamıyor; (b) dil seçiciye "Dil" etiketi yok, yalnız dilin kendi adı (Latin okumayan biri "Türkçe ▾"'yu bulamaz; globe simgesi koymak yeter); (c) telefonda 9 dil görünür, kalanı kaydırma ile (`telefon-04`) fark edilmeyen sınır.
- Öneri: 🌐 simgesi + kod ("TR ▾"); eksik çeviri için "Bu dilde yarım çeviri" notu.
- Etki orta · Maliyet küçük.

### U9. Mobil yerleşim ve dokunma hedefleri
- Gözlem: telefonda harita üstte, kontrol şeridi, hükümdar kartı, sekmeler, liste dikey akıyor (`telefon-00`); kronoloji düğmesiyle liste gizlenip harita büyüyor. İyi: temel düğmeler 36px yükseklikte (tikla_ozet: `#btn-tanitim 70x36`, `Dil 66x36`). Kötü: tıklama denetimi telefonda dokunma düğmelerinin bir kısmını 20x20 / 13x13 ölçüyor: işaret kutuları 13x13, lejant kapat 20x20, "#gorunum-sec 140x20", "#dunya-esik 132x20", `#btn-yuzyillar 90x25`, `#dizin-kapat 15x25`; masaüstünde 24px altı 52 hedef (Kapat (Esc) 12x20, #btn-beta 40x18, #btn-hesap 99x21, #btn-tanitim 70x21, #btn-kaynakca 84x21). WCAG 2.2 hedef boyutu (en az 24x24, Apple/Google tavsiyesi 44-48 dp): telefon için 13x13 işaret kutuları ve 20px kapat düğmesi başarısız. `telefon-03`: ayar penceresinde onay kutuları ~28px görünür (devredilmiş), ama `telefon-00b` menüsünde "Siteyi tanı/Dizin/Kaynakça/Yüzyıllar" farklı yükseklikte (ikincisi 36, sonuncusu 25), düğme satırı düzensiz.
- Ayrıca: açık Butonlar menüsü telefonda ekranın yarısını örtüyor; kapatma biçimi belirsiz. Lejant haritanın üstünde açık kalıyor, kapatma düğmesi küçük (`telefon-03`).
- Öneri: `min-height:44px` dokunma hedefi (CSS `@media (pointer:coarse)`), onay kutusu için tüm satırı etiket yap, kapat düğmelerini 40x40; Butonlar menüsünü alttan çekmece yap.
- Etki yüksek · Maliyet küçük-orta.

### U10. Klavye / erişilebilirlik
- Gözlem: `index.html:62` "atla" bağlantısı var (iyi); `lang="tr"` var, `alt`'sız `img` 0 (arayuz.md). Tur metninde "sağ ok tuşu" belirtilmiş. Ama: `index.html`'de yalnızca 13 `aria-` ifadesi (JS ile eklenenler ölçülmedi); `style.css`'te `:focus-visible` yalnız 3 kural (`style.css:2568`, `3964`, + `auth.css`); varsayılan odak halkası bordo/krem zeminlerde yeterince belirgin mi, ölçülemedi. Önceki ölçüm: "etiketsiz button/input/select" sayısı gizliler dahil olduğu için güvenilmez. Tıklama denetiminde "Map marker" adlı 4 öğe: harita işaretleri düğme olarak ama erişilebilir ad yok (hepsi "Map marker"). Renk tek bilgi taşıyıcı (T2). `prefers-reduced-motion` var (iyi) ama "Uçuş" kipi varsayılan.
- Tam ekran düğmesi hata veriyor: `#btn-tamekran TypeError: not granted` (tikla_ozet, hem masaüstü hem telefon) — kullanıcıya hata iletisi/yönlendirme yok.
- Öneri: modallara `role="dialog" aria-modal` ve odak tuzağı + kapatınca odağı tetikleyiciye döndür (sınama gerek); harita işaretlerine anlamlı ad ("Bursa, merkez"); tüm `button` ve `select` için görünür odak halkası; tam ekran hatasını yakala.
- Etki yüksek · Maliyet orta.

### U11. Tutarsız adlandırma (aynı şeye farklı ad)
- Gözlem (ekran görüntülerinden birebir):
  - **Kaynak**: "Kaynakça" (Keşfet), "Kaynaklar" (Topluluk ve Bilgi, ⓘ simgesi), "Kaynakça indeksi" (ipucu), "Kaynaklar" (Dizin sekmesi) — dört ad, iki farklı simge (`masaustu-00b`, `masaustu-04`).
  - **Katman/Gösterim/Ayar**: "Harita gösterimi", "Ayarlar" (⚙ genel), "Uçuş ayarları", "Genel ayarlar" (kodda `btn-genel-ayar`), "Ayar"; Butonlar menüsündeki "Ayarlar" aslında 5 satırlık Görünüm/olay filtresi.
  - **Kip adı**: "Olay olay" / "Zaman akışı" (açılır liste); kodda `akis-modu`; "Uçuş / Ani / Pasif" kamera kipi; "Otomatik" üç yerde farklı anlamda (Görünüm, Kamera yüksekliği, Oto zoom düğmesi "Oto").
  - **Zaman çubuğu**: "tarihe git" ve "Tarihe git" ve ipucu "Çağ bölmeli ölçek".
  - **Panel**: "Daralt" (masaüstü) / "Kronoloji" (telefon) / "Kronolojiyi gizle (haritayı büyüt)" (ipucu) aynı düğme (`#btn-panel`).
  - **Yüzyıllar**: ipucu "Bütün kronoloji maddeleri yüzyıllara göre, ok…" ama etiket "Yüzyıllar"; Dizin içinde de "Yüzyıllar".
  - **Giriş**: "Giriş" (üst çubuk), "Giriş / Üye ol" (menü), ipucu "Giriş yap ya da üye ol".
  - **Forum**: "Forum" (menü) ↔ "Kahvehane — tarih forumu" (ipucu). Bir gün ikisi de aynı şeye işaret ediyor, kullanıcı için tek ad olmalı.
  - **Tur**: "Siteyi tanı" ↔ "tanıtım turu" ↔ "Bu site nasıl gezilir".
  - **Beta pencereleri**: "Yapım aşamasındadır" ve "Beta sürümü" aynı mesaj iki başlıkla (`masaustu-00`, `masaustu-02`).
- Neden önemli: tutarlı terim öğrenilebilirliğin temelidir.
- Öneri: bir terim sözlüğü (10 satır) ve tek-sefer çeviri; ipucu = etiket + açıklama.
- Etki orta · Maliyet küçük.

### U12. Hata durumları ve boş durumlar
- Gözlem: ölçümde 9-10 `console.error` açılışta (arayuz.md, kullanıcıya görünmez), `Tam ekran` istisnası sessiz; tıklama denetimi "ETKİSİZ" 23 (masaüstü), 13 (telefon) — kullanıcı için bunların bir kısmı "tıkladım, bir şey olmadı" (ör. `#altlik-sec`, `#ayar-genislik-kip` ayar değişimi bir sonraki uçuşta etkili): geri bildirim yok. Boş durum: devlet seçicide "Ek devlet yok — aşağıdan işaretleyin…" (`masaustu-09`): iyi bir boş durum örneği; Dizin "Ara"da sonuç yoksa ne olduğu görüntülenmedi (ölçülemedi). Kronoloji süzgeci "Konu süzgeci" bir şey gizleyince "2868 / 5182 başlık" yazıyor ama "süzgeç etkin" rozeti/temizle düğmesi görünmüyor.
- Yük: ~20 MiB, ~400 istek, telefonda dahi aynı (arayuz.md bulgu 1); yükleme sırasında ilerleme göstergesi ölçülmedi.
- Öneri: ayar değişince "Bir sonraki olayda etkili olur" mikro metni; "Süzgeç açık · temizle" düğmesi; yüklenirken iskelet ekran; hata durumunda dostça uyarı şeridi.
- Etki orta · Maliyet küçük-orta.

### U13. Dizin penceresinde yerleşim hatası
- Gözlem: `masaustu-04` ve `telefon-02` — "Çandarlı Hayreddin Paşa (Kara Halil)" adı ile "1364–1387" tarih sütunu üst üste biniyor ("Çandarlı Hayreddin Paşa (Ka 1364–1387"), "Mahmud Paşa (Veli)" ile "1456–1466" aynı satırda çakışıyor. Açıklama metni sağa yaslı, dar sütunda tek tek satırlara bölünmüş; telefonda dev bir metin bloğu. Sütun genişlikleri sabit; uzun ad taşıyor. Bu bir görsel hata, kullanıcıya doğrudan görünür.
- Neden önemli: Dizin iyi bir özellik ve ilk satırlarında kırık görünüyor.
- Öneri: ad sütunu `overflow-wrap:anywhere` ve minimum genişlik; metin sola yaslı; satır içi iki satırlı (ad üstte, tarih altta) kart düzeni.
- Etki orta · Maliyet küçük.

### U14. Lejant
- Gözlem: lejant "Harita işaretleri" düğmesinden açılan, tüm harita alanını kaplayan, 6 gruplu dev panel (`masaustu-06`: Doğrudan idare… Boşluğun cinsi… Yerleşim noktaları… Fetih sonrası edinilmiş simgesi…). Harita üstüne yarı saydam biniyor ve haritanın arkası görünüyor, okunması zor; kapatma yalnız küçük × (20x20). Ayarlar penceresinde açıkken lejant kapanmıyor (`masaustu-05` her şey üst üste). Tek bakışta "mavi/kırmızı ne demek?" sorusunun cevabı yok; renk anahtarı devlet bazında değil kategoriler bazında (doğrudan idare/tâbi/işgal).
- Öneri: lejantı harita köşesinde 3-5 satırlık kompakt kart yap ("Şu an haritada: …"), ayrıntıyı "Daha fazla" ile aç; haritadaki devlet rengine tıklayınca isim görünsün (hover kartı).
- Etki orta · Maliyet orta.

### U15. Sitenin vaadi ile arayüz arasındaki bağ (ana kriter)
- Gözlem: vaat "madde okununca haritada o değişim görünmeli". Arayüz bunu fiilen yapıyor (Uçuş kipi, `masaustu-02`: İstanbul'a kamera iniyor, "İstanbul seferi" yayı çiziliyor). İyi. Ama bağı gösteren bir geri bildirim yok: seçili maddenin haritada neyi değiştirdiği (ör. "Bu maddeyle Bizans toprağı → Osmanlı") etiketlenmiyor; kullanıcı sınırın nerede değiştiğini kendisi bulmalı. Sınır değişimi için "önce/sonra" kıyası ya da kısa vurgu animasyonu yok.
- Öneri: madde seçilince değişen bölgenin 2 sn yanıp sönen kenarlığı + haritada "Bu madde: Bizans (İstanbul) → Osmanlı" mini etiketi; "önce/sonra" kaydırıcısı.
- Etki yüksek · Maliyet büyük (ürünün asıl farkı olduğu için ilk 7'ye giriyor).

---

## Tasarım ve UX için en önemli 7 iş

| # | İş | Etki | Maliyet | Gerekçe |
|---|---|---|---|---|
| 1 | İlk açılışı tek karşılamaya indir: beta+tur birleşsin, telefonda üst üste modal yok, İleri birincil, tur 5-6 adım (U1, U2) | yüksek | küçük | İlk 10 sn'de haritaya ulaşmadan 2 pencere; en ucuz ve en görünür düzeltme |
| 2 | Dokunma hedefleri ≥44px (`pointer:coarse`), kapat düğmeleri 40x40, onay kutusu tam satır etiketi (U9) | yüksek | küçük-orta | 52 masaüstü, çok sayıda telefon hedefi 24px altında (13x13, 15x25) |
| 3 | Butonlar menüsünü yeniden düşün: Dizin/Ara/Yüzyıllar öne, Katmanlar ayrı, ad "Menü" (U3, U11) | yüksek | orta | En değerli araçlar gizli ve adlar tutarsız |
| 4 | Uçuş ayarlarını "Gelişmiş"e taşı, varsayılana dön ekle, ayar dilini sadeleştir (U4) | yüksek | orta | Kullanıcı ayarı anlamaz, bozabilir; her şey tek ekranda |
| 5 | Haritada renk ayrımı: renk körlüğü sınaması, tâbi/işgal için desen, etiket önceliği ve çakışma azaltma (T2, T3) | yüksek | orta | Ürünün çekirdeği sınır okumak; renk tek taşıyıcı, etiketler çakışıyor |
| 6 | Maddeyle haritanın bağını görünür kıl: değişen bölgeye vurgu + "önce→sonra" mini etiketi (U15) | yüksek | büyük | Sitenin tek cümlelik vaadi; şimdi bunu kullanıcı kendisi çıkarıyor |
| 7 | Tek arama + terim sözlüğü + Dizin düzen hatası (U6, U11, U13) | orta-yüksek | orta | 4 ayrı arama, "Kaynakça/Kaynaklar" gibi 4 ad, Dizinde çakışan metin |

(Ucuz hızlı kazanımlar, ilk 7 dışı: T9 marka adı/wordmark, U8 dil simgesi, U13 Dizin taşması, Tam ekran hatasını yakalama.)

## Ölçülemeyen
- Gerçek kullanıcı davranışı: ilk 10 saniyede kaç kişi tur/beta penceresini kapatıp çıkıyor (analitik yok), tur tamamlama oranı.
- Renk körlüğü: yalnız göz kararı değerlendirme; DevTools benzetimi ve kontrast oranı (WCAG) hesaplanmadı. Altın-krem yardım metni için "~3:1" tahmindir.
- Tüm sayfanın ekran okuyucu ve klavye gezinmesi (Tab sırası, modal odak tuzağı): bu turda test edilmedi; yalnız `index.html`/CSS'ten ipucu alındı.
- Gerçek telefon (iOS Safari/Android Chrome), yavaş ağda ilk yükleme hissi, 20 MiB'ın mobil veride etkisi.
- Dizin içi arama sonuçsuz durumu, kronoloji süzgeci etkin durumu, hata iletileri: ekran görüntüsü alınmadı.
- Yatay (landscape) telefon ve tablet kırılma noktaları (`style.css:106,1155,1173,1706`) görsel olarak görülmedi.
- Karanlık sistem temasında arayüz: ana arayüzde `prefers-color-scheme` kuralı yok; çıktısı görülmedi.
- Ekran görüntüleri tıklama betiğinin ardışık adımlarından alındı; lejant ve "Tam ekran" kutusunun açık kalması betik yan etkisi olabilir, kullanıcı akışı değil.
