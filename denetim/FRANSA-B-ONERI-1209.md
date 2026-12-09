# FRANSA-B öneri dosyası (9 Aralık 2026, dal fransa-B-1209)

Bu dosya yalnız ÖNERİDİR; devletler.js ve yerleşim dosyalarına dokunulmadı. Ölçüm: ana ağaç `origin/main` kopyası, 9 Aralık 2026.

## 1. `fransa` s: ucu 1793-08-23 > künye t 1792-09-22 (aşım — ÖLÇÜLDÜ)

- Künye: `data/devletler.js` satır 896: `fransa` f 0987-07-03, t 1792-09-22 (TDV "Fransa": 22 Eylül'de cumhuriyet ilân edildi).
- Aşan kayıt (tek): `data/yerlesimler_asya.js` Pondişeri `s:` satır 1503 `{f:"1785-01-01", t:"1793-08-23", d:"fransa", enklav:true}`. Pondişeri Fransız Hindistanı'nın başkentidir; dosyadaki yorum 1793 İngiliz, 1816 iade der. Başka `d:"fransa"` ucu >1792-09-22 olan kayıt bu turda taranmadı (yalnız 1793-08-23 arandı; tam tarama `denetle.py` işidir).
- Sınıflama (CLAUDE.md künye aşımı): devlet öldü (krallık 22 Eylül 1792'de bitti), aynı yer sürüyor, ardıl yapı geçti → ARDIL KÜNYE. Öneri: Pondişeri'nde dönemi böl: `1785-01-01 → 1792-09-22 d:"fransa"`, `1792-09-22 → 1793-08-23 d:"fransa-cumhuriyet"`.
- `1816-12-04 d:"fransa-cumhuriyet"` (satır 1505) 1816'da krallıktır (Restorasyon); `fransa-cumhuriyet` künyesinin f/t sınırı bu turda ÖLÇÜLMEDİ. Öneri: `fransa-cumhuriyet` künyesinin ömrü kontrol edilsin; 1814-1830 Bourbon dönemi için künye/ardıl kararı borç (Emre/hakem).
- 1793-08-23 günü (İngiliz kuşatması sonrası teslim) bu turda kaynakla teyit EDİLMEDİ; mevcut kayıt DEVRALMA'dır (dosya yorumuna göre belgeli ama ben okumadım).

## 2. Anglo-Burgonya Fransa'sı 1420-1436 (künye önerisi)

- Okundu: Lavisse IV/2 (Petit-Dutaillis): Verneuil 17 Ağustos 1424'te Bedford; Compiègne 1430'da "Anglo-Burgonyalılar"; Troyes 1420 atlasta var.
- Öneri: `anglo-burgonya-fransa` (ya da `ingiliz-fransa-1420`) — f 1420-05-21 (Troyes; atlas maddesi var, KAYNAK OKUNMADI bu turda), t: Paris'in Charles VII'ye geçişi (1436, GÜN OKUNMADI → borç). Kapsam: Paris, Normandiya, Île-de-France'ın bir kısmı. `fransa` künyesi içinde mi yoksa ayrı polity mi? Mantova ilkesi ("hanedan değişimi polity değişimi değildir") uyarınca bu bir ardıl künye DEĞİL, aynı Fransa tâcının ikili yönetimidir; önerim: ayrı künye YERİNE `fransa`da dönem dilimlemesi + Paris/Normandiya peteklerine `d:"ingiltere"` (Bedford naibliği) yazılması. Karar Emre/hakem; her iki yol için tam kaynak borcu: Troyes + Paris 1436 günleri.
- Not: Burgonya (`burgonya` künye f 1032, t 1482-03-27) Compiègne'e 1430'da saldırdı; Philippe le Bon'un kendi topraklarının sahipliği ayrı konudur.

## 3. Armagnac ve Bourbonnais eksik künyeleri

- Armagnac: Lavisse IV/2, Compiègne bölümü şehrin "Armagnaclar ile Anglo-Burgonyalılar arasında 15 yıl el değiştirdiğini" yazar; `devletler.js`'te `armagnac` kimliği bu turda ARANMADI (yalnız burgonya/fransa/ingiltere bakıldı) → eksik/var ölçülmedi. Armagnac kontluğu/hizbi 1410-1435 dönemi için Valois-karşıtı Burgonya'ya karşı Valois taraftarı grup; ayrı polity değil, Fransa krallığı içi hizip (Mantova ilkesi). Öneri: künye YAZILMASIN; hizip bilgisi kronoloji maddeleriyle verilsin.
- Bourbonnais: Bourbon Dükalığı (Connétable de Bourbon 1527 el konulması) bu turda OKUNMADI → öneri yok, borç.

## 4. monako / guadeloupe / martinik f=t şüphesi (ÖLÇÜLDÜ)

- `monako`: f 1297-01-08, t 1297-01-08 (devletler.js satır 16577). Künye kaynağı: "globalsecurity.org ve pilotguides.com — ZAYIF KAYNAK, egemen polity başlangıcı karar işi" (künyenin kendi kaynak alanı). Monako 1297'den sonra da vardır; `t = f` açıkça şüpheli (sıfır uzunluk kuralı: "sıfır uzunlukta olmaz").
- `guadeloupe`: f 1635-01-01, t 1635-01-01 (satır 16894); `martinik`: f 1635-01-01, t 1635-01-01 (satır 16901). İkisinin özetleri 19 Mart 1946'da département olduklarını söyler (kendi `ozet`i). Yani yaşamları 1635'ten sonra sürüyor; `t = f` künyenin yanlış/eksik kapanışıdır.
- Kaynak okuması: bu turda bu üç devletin bağımsız akademik kaynağı OKUNMADI (Lavisse/CMH bu bölgeleri kapsamadı). Öneri: `t` boş bırakılsın ya da gerçek kapanış (Guadeloupe/Martinik için 1946-03-19 département geçişi — künyenin kendi özetinde yazılı, ikinci kaynak borç; Monako için kaynak bulunmadı).

## 5. Çelişkiler (CELISKI-DEFTERI önerisi)

1. Bicocca günü: Cambridge Modern History II 27 Nisan 1522; Lavisse V/1 (Lemonnier) 29 Nisan 1522. Üçüncü bağımsız akademik kaynak OKUNMADI; hakem çıkmadı; geçici t=27 Nisan (data/kronoloji_cok_fransa_b.js, ic_not'ta).
2. VIII. Charles ölüm günü: atlas 7 Nisan 1498; Lavisse V/1 8 Nisan 1498. Hakem için ikinci kaynak okunmadı; atlas kaydı değiştirilmedi. **9 Ara ek — EI teyitli:** Enciclopedia Italiana (Treccani), "Carlo VIII re di Francia" (MACAIR 9.5, Mac tarayıcısı, birebir): "il 7 aprile 1498, per aver violentemente dato del capo in una porta bassa, moriva dopo nove ore di agonia" → 7 Nisan 1498 atlasla uyumlu; Lavisse'in 8 Nisan'ına karşı bağımsız teyit. Atlas günü kalır.
3. Marengo/Friedland gün çiftleri (14 Haziran): çelişki YOK, aynı gün iki ayrı olay (1800 ve 1807) — karışmasın diye ic_not'a yazıldı.
4. Rosebeke (27 Kasım 1382): Lavisse OCR'ı "SI NOVEMBRE" verdi, gün okunamadı; YAZILMADI (borç).

## 6. Okunamayan / borç özeti

- Lavisse VI/1 (1559-1598) archive.org indirmesi hata verdi → Din Savaşları günleri CMH II/III'ten; Barikatlar Günü (12 Mayıs 1588) yalnız Lavisse dizininden.
- Cambridge Medieval History c. VII-VIII (1285-1500) ödünç kilitli: OKUNMADI.
- Persée ve Gallica birincil neşirleri bu turda AÇILMADI; TDV'de "Napolyon" ve "Kapitülasyonlar" slug'ları arama sayfasına döndü (madde okunmadı).
- Kişi kartlarında birçok doğum/ölüm/saltanat yılı okunmadığı için f/t yazılmadı (data/kisiler_fransa_b.js `ic_not`ta işaretli).
- Savaş kayıtlarında lat/lon YAZILMADI.

## 7. Sayım

Künye/yerleşim bulgusu: 4 başlık (1 ölçülü aşım: Pondişeri; 1 künye öneri: Anglo-Burgonya; 1 eksik künye taraması: Armagnac/Bourbonnais; 3 f=t şüphesi: monako/guadeloupe/martinik) + 4 çelişki kaydı.
