# HİNDİSTAN H1a: etiketsiz kronoloji maddelerini `taraflar`a bağlama (9 Aralık 2026)

Dal `hindistan-H1a-1209` (taban `babur-delhi-envanter-1209`). Yalnız `taraflar:[...]` eklendi; `t`, `d`, öteki alanlar ve dosya satır sonları (CRLF) dokunulmadı. Python, satır bazlı, kimlik başına tek eşleşme + "etiket yok" assert'li. Kimliklerin hepsi `data/devletler.js`te var, `f`/`t` aralığı madde gününe uyuyor. node+vm yüklemesi: KRONOLOJI_HINDISTAN 132, KRONOLOJI_GUNEY_ASYA 153 madde (değişmedi). Dosyalarda `devlet:` alanı kullanılmıyor (0); dosyaların kendi kuralı `taraflar`, ona uyuldu.

## Sayılar
- Etiketlenen: **45** (kronoloji_hindistan 25, kronoloji_guney_asya 20). Etiketsiz kalan: **5** (hepsi hindistan).
- Ölçüm: ölçüm öncesi etiketsiz 30 + 20 = 50; sonra 5 + 0.

## Etiketlenmeyen 5 madde ve neden
- m-010311 Guru Nanak 1499 ve m-010673 Kabîr 1518, m-011579 Tulsîdâs 1574: dinî/edebî hareket, devlet taşımıyor; hangi siyasî birimin tarafı olduğu maddede yok (`d:` "bölge — Pencap/Bhaktî").
- m-013065 Velî Deccanî 1700 (Evrengâbâd): edebî madde; Evrengzîb döneminde Bâbürlü toprağı olsa da madde devleti anmıyor, çıkarım yazılmadı.
- m-012760 Pondişeri 1674: kurucu Fransız Doğu Hindistan Şirketi (devlet değil), yer Bîcâpur/Gincî/Maratha etkisinde belirsiz; `fransa` künyesi şirket kuruluşunu karşılamıyor. Emin olunamadı.

## Devlet dağılımı (etiket sayısı)
ingiliz-hindistani 8 · sind 5 · maratha 4 · nepal 4 · manipur 4 · gucerat-sultanligi 4 · meysur 3 · sih-imparatorlugu 3 · kesmir 2 · babur-imparatorlugu 3 · sur-hanedani 3 · travankur 3 · ladak 3 · afgan-durrani 2 · delhi-sultanligi 1 · behmeni 1 · golkonda 1 · vijayanagara 1 · malva-sultanligi 1 · bengal-sultanligi 1 · sih-konfederasyonu 1 · hollanda-dogu-hint 1 (bir madde birden çok etiket alabilir).

Karar notları: Pânipat I (m-010809) `babur-imparatorlugu`+`delhi-sultanligi`; Pânipat III iki maddesi `maratha`+`afgan-durrani`/`maratha`; Lahor 1799-01-01 `sih-konfederasyonu` (künye t 1801-04-12), 1801-04-12'den sonrası `sih-imparatorlugu`; Dubba ve Miyânî `sind`+`ingiliz-hindistani`; Sind yazı düzeni 1853 yalnız `ingiliz-hindistani` (Sind künyesi 1843'te bitti); Kolaçel `travankur`+`hollanda-dogu-hint`. Yandabo 1826 yalnız `manipur` (Burma krallığı için künye bulunmadı, eklenmedi). Zorâver Singh/Ladakh 1834: Dogra-Sih bağı maddede yok, yalnız `ladak`.

## Bâbür künye t çelişkisi (yazılmadı, yalnız gösterildi)
`data/devletler.js` satır 5567: `babur-imparatorlugu` `t:"1857-09-21"`. Beyanın yeri aynı künyenin `ic_not`u (satır 5570): "GUNEY-ASYA-DENETIM-1029 ÇELİŞKİ BEYANI: TDV «baburluler» hânedanın sonunu 1858 verir (Bahadır Şah Aralık 1858'de Rangun'a sürüldü); künye t=1857-09-21 (Delhi'nin İngilizlerce geri alınması, Bahadır Şah'ın teslimi) ... hukukî son 1858, toprak hâkimiyeti sonu 1857-09". Dayanak maddesi `m-027669` (satır 5577): TDV «Bahadır Şah II», 20 Eylül'de Hümâyun türbesine sığınma; 21 Eylül günü ikinci kaynakla teyitsiz. `CELISKI-DEFTERI.md`de kayıt yok (envanter bulgusu); açılması gerekiyor.
