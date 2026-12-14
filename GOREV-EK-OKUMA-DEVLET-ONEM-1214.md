# GÖREV — Önem ağırlıklı ek okuma dalgaları (14 Aralık 2026)

Emre'nin isteği: en önemli devletler dört kıstakla sıralansın (① geniş yayılma ② dünyanın merkezine yakınlık ③ önemli olaylarda yer alma ④ uzun ömür); ek okuma kartları ÖNEM sırasına ve EKSİĞE göre, yani **en önemli ama en az kartlı devletten** başlayarak yazılsın. Bu dosya bir bilgisayarın tekrar tekrar uygulayacağı dalga tarifidir. Sıralama kabataslaktır: `denetim/DEVLET-ONEM-SIRALAMA-1214.md` (ağırlıklar ve vekiller orada ve `arac/devlet_onem.py` başında).

## 0. Girdiler (modelsiz; her dalga başında yeniden üret)

```bash
git fetch origin --quiet
py arac/devlet_onem.py --yaz denetim/DEVLET-ONEM-SIRALAMA-1214.md --tsv denetim/DEVLET-ONEM-TAM-1214.tsv --uye denetim/DEVLET-ONEM-UYE-1214.tsv
py arac/devlet_onem_adaylar.py --kayit <devlet-kimligi> --dal-tara --en-fazla 40
```
- `DEVLET-ONEM-TAM`: çizgi (devlet ailesi) sırası, kademe, alt puanlar. `DEVLET-ONEM-UYE`: çizgideki **kayıtlar** (Tang, Song… ayrı satır; madde, önem 5-4, kartlı).
- `devlet_onem_adaylar.py`: kayıt için **kartsız** önem 5-4 maddeler (savaş türü atlanır — `savas-kartlari` oturumunun; `--dal-tara` başka `origin/*` dalında zaten kartı yazılmış günleri de eler).
- Not: bu betikler çalışma ağacındaki `data/`yı okur; kartlı oranı yalnız **bu dala birleşmiş** kartları sayar. Dal taraması eksiği kapatır.

## 1. Önem ağırlıklı kota (ÖNERİ — Emre onayı bekler)

Kota **olayın önemine göredir; sabit 1-2 sınırı yok** (`EK-OKUMA.md`). Hedef = devletin SAVAŞSIZ önem 5-4 maddelerinin kartlı oranı:

| kademe | hedef kartlı oran (önem 5-4, savaşsız) | not |
|---|---:|---|
| K1 (ilk 25 çizgi) | %35 | önem 5 + dunya ≥4 olaylarında 3-5 kart serbest (`ek_okuma_aday.py butce`) |
| K2 (26-80) | %20 | |
| K3 (küçük devletler) | %8 | yalnız dunya ≥3 olaylar |

`açık = max(0, hedef × n − kartlı)`; `öncelik = önem puanı × açık / 100`. İlk ölçüm (savaşsız önem 5-4; kartlı sayısı bu daldaki kartlara göre): Britanya açık 66 · Çin çizgisi 55 · Rusya 50 · Fransa 45 · Almanya 41 · İspanya 35 · Moğol 18 · Roma 16 · Abbâsî 16 · Hint 15 · Cenova 17 · Papalık 14 · Bizans 14. **Uyarı:** başka dallarda yazılı ama main'e girmemiş kartlar (ör. `ek-okuma-cin-2-1214`, `ek-okuma-d1-roma-c-1213`, `buyuk_devletler_*`) açığı küçültür; her dalga `--dal-tara` ile eler, açık sıfırlanıyorsa devlet atlanır.

## 2. Dalga adımları (bir dalga = 1 devlet çizgisi, ≤ N kart)

1. **Devleti seç:** önceliği en yüksek çizgi; çizgide kayıtlardan kartsız önem 5-4'ü en çok olan kayıt. Başka oturumun işlediği devlet/dal (`git branch -r`, açık oturumlar) atlanır.
2. **Aday çıkar:** `devlet_onem_adaylar.py --kayit <id> --dal-tara`. Savaş maddeleri `savas-kartlari` oturumuna ait → atla. Aynı maddede kart varsa yazma (önce mevcut kartı eşle).
3. **Kaynak (sırayla, kaynak kuralı):** TDV → İSAM/TTK → DergiPark/TR Dizin → YÖK tez → akademik yayınevi → yabancı akademik (Iranica, EI, TIB…) → birincil belge neşri. TDV 403/sınırlı erişim verirse **UA taklidi, CAPTCHA aşma, toplu tarama YOK**; makine/oturum değiştir ya da sonra tekrar dene; bulunamayan/okunamayan "okunmadı" diye yazılır (**bulunamadı ≠ okunmadı ≠ denenmedi**).
4. **Kart yaz:** `data/ekokuma_onem_<ad>_1214.js` (ad alanı yalnız `window.EKOKUMA_ONEM_<AD>_1214`; `index.html`/`js/app.js`e dokunma). Tür dağılımı: sebep-sonuç, kimdir, tartışma, nesne-teknik; savaş-hikayesi YOK. `EK-OKUMA.md` tavanlarına (kesinlik: alanı, kısa 2-4 cümle, metin tavanı) uy. `olay:["gün|ad"]` ile kronoloji maddesine bağla.
5. **Doğrula:** `py arac/denetle.py` çıkış 0 (2 temiz değildir; worktree'de önce `py arac/kodla.py coz-c data data/devletler_harita.js` ve `… data/donemler.js donem`); `olay:` eşlemesi %100; kimlik çift 0.
6. **Teyitsiz kart:** `yayin_adayi:false` + `ic_not`; kaynaklar çelişirse `CELISKI-DEFTERI.md` satırı. Okunamayan kaynak karta "okundu" diye yazılmaz.
7. **Commit + push** dal `ek-okuma-onem-<ad>-1214` (dosyaları adıyla ekle; mesajı `Write` ile dosyaya yaz, `git commit -F`). `main`e push yok; KASA'ya dal adı. Yükleyici satırı (`index.html`) KASA'ya borç (`BORC-DEFTERI.md`).
8. **İlerleme tablosunu güncelle:** `denetim/EK-OKUMA-ONEM-ILERLEME-1214.md` (devlet × hedef × yazılan × teyitsiz).

## 3. Bütçe

- Bir dalga ≤ **12 kart** ve ≤ **%2 haftalık kullanım**. Dalga öncesi ve sonrası `get_usage` ile ölç (CLAUDE.md haftalık tavan tablosu); günün tavanı aşılacaksa başlatma, başlamış parçayı bitir, kalanı `BORC-DEFTERI.md`ye yaz.
- Alt ajan yalnız bağımsız parça için, en çok 2, Sonnet; kaynak araştırması Haiku değil. Yoklama turu yok.
- Pilotta ölçülecek: kart başı token (henüz ölçülmedi — pilot kaynak erişimi yüzünden yazılamadı, aşağıya bak).

## 4. Takip

- **Makine:** MAC (TDV açıksa; TDV bu makinede Cloudflare/oran sınırı verebilir — o gün dergi/Iranica/DergiPark ağırlıklı dalga) · HAVVA mesai sonrası (Pzt-Cmt 19:00 sonrası, Pazar) · kaynak darlığında bulut (`claude/<ad>` dalı; bulutta TDV çoğu zaman kapalıdır: kaynak okuma bilgisayara).
- **İlerleme dosyası:** `denetim/EK-OKUMA-ONEM-ILERLEME-1214.md` (ilk dalgayı yazan oturum açar; sütunlar: sıra, çizgi/kayıt, hedef kart, yazılan, teyitsiz, dal, tarih).
- **Rapor:** dalga sonu ≤8 satır (① ne ölçtüm ② ne bulamadım ③ ne istiyorum) + açık borç sayısı.
- **Emre karar noktaları:** (a) ağırlık onayı (0,30/0,30/0,25/0,15) ve ③ için elle payların (Çin +25, Hint +15, Moğol +12, Japonya +10) onayı; (b) kademe hedef oranları (%35/%20/%8); (c) çizgi birleştirmeleri (Çin, Moğol, Hint, Japonya tek çizgi; Roma/Bizans ayrı); (d) hangi makine; (e) toplu üretime geçiş (**onaysız geçilmez**).

## 5. Pilot durumu (14 Aralık 2026, MAC)

Pilot kart **yazılamadı (0 kart)**: seçilen K1 açıklı devletler Tang, Abbâsî, Roma-imp (aday listeleri `devlet_onem_adaylar.py` ile çıkarıldı: Tang 33 · Abbâsî 45 · Roma 38 kartsız savaşsız önem≥4 madde). TDV'ye bu makineden erişim engelli (curl/yerleşik tarayıcı: Cloudflare 403; Chrome eklentisi: «erişiminiz geçici olarak sınırlandı» — başka oturumların yoğun sorgusu); Iranica da Cloudflare «Just a moment». Kaynak okunmadan kart yazmak kaynak kuralını ihlal eder, bu yüzden uydurulmadı. Bkz. `BORC-DEFTERI.md` D-ONEM-1214-1.
