# HARİTA GERİYE — Dalga 4 (1961-1970) + Dalga 5 (1951-1960) kronoloji denetimi — EMRELIC, 15 Aralık 2026

Ölçüm: CShapes olay listesi (`origin/claude/harita-dalga0-mac-1215-823e4e`, `denetim/HARITA-CSHAPES-OLAY-TUM-1215.json`), 1951-1970 arası 52 olay; atlas kronoloji maddeleri (`data/olaylar*.js`, `data/kronoloji*.js`) 1950-1970 arası 194 madde. Eşleme ±30 gün, ad eşlemesi elle okundu. Yalnız kronoloji tarafı denetlendi; **hat/geometri işi yapılmadı** (Dalga 0 ad eşleme tablosu ve hat betikleri bu dalda yok; 2000 gövdesi onarılmadan hat yazılmaz). Veri dosyasına dokunulmadı.

## 1. Bulgu: CShapes günü ≠ gerçek olay günü (atlas doğru, ölçüt yanlış okunmamalı)
Atlas maddesi gerçek günde; CShapes kaydı kaymış. Hat yazılırken **atlas/kaynak günü esas**, CShapes yalnız "burada bir değişim var" işaretidir.

| CShapes günü | CShapes olayı | Atlas maddesi | Not |
|---|---|---|---|
| 1952-09-15 | Etiyopya sınır değişimi | 1952-09-15 Eritre federasyonu | uyumlu |
| 1954-05-01 | DVC / Vietnam Cum. oluşumu | 1954-07-20/21 Cenevre | CShapes 80 gün erken; atlas Cenevre'ye bağlı |
| 1955-12-31 / 1956-03-06 | Britanya Togolandı / Gana | 1957-03-06 Gana bağımsızlığı | CShapes ~1 yıl erken; atlas doğru |
| 1956-04-06/07 | İspanyol Fas / Fas | 1956-04-05 İspanyol himayesi sona erdi | 1-2 gün fark; atlas günü TDV'li |
| 1958-04-09/10 | Güney bölge / Fas | 1958-04-01 Cabo Juby devri | 8-9 gün; **atlas maddesinin kaynağı Vikipedi** (tek dayanak olamaz) → TDV/akademik kaynakla değişmeli |
| 1958-10-09/10 | İspanyol Batı Afrikası / İspanyol Sahrası | madde yok (yalnız Gine 1958-10-02) | ±30 gün içinde ilgili madde yok; ayrı iş |
| 1959-01-03, 1959-08-20/21 | ABD (Alaska, Hawaii) | yok | ABD iç statü değişimi, sınır değil; CShapes geometri artefaktı (not) |
| 1959-04-04 | Mali | yok (Mali Federasyonu yalnız 1960-06-20) | federasyon kuruluşu 1959 maddesi eksik; kaynak okunamadı → borç |
| 1961-10-01 | Kamerun / Nijerya | 1961-10-01 Güney Kamerun | Kuzey Kamerun'un Nijerya'ya katılışı (1961'de ayrı gün) maddesiz |
| 1962-04-03/04 | Aden / Güney Arabistan Federasyonu | yok | CShapes günü şüpheli; federasyon kuruluşu/Aden katılışı ayrı gün, madde yok |
| 1964-01-21 | Rodezya-Nyasaland sonu | 1963-12-31 feshedildi | atlas günü esas |
| 1965-08-09 | Malezya (Singapur ayrılışı) | **yok** (n=0) | **gerçek boşluk**: Singapur bağımsızlığı maddesi yok |
| 1967-06-09/10 | Gazze, Batı Şeria, Mısır, Suriye, İsrail | 1967-06-05 tek madde | **gerçek boşluk + hata** (aşağıda) |
| 1969-09-16/17 | Batı Irian / Endonezya | 1962-10-01 UNTEA, 1963-05-01 devir | CShapes 1969 (Özgür Seçim Eylemi, Temmuz-Ağustos 1969) farklı olay; atlas 1963-05-01 esas, 1969 onayı ayrı madde yok |

Uyumlu (doğrulama amaçlı): Kuveyt 1961-06-19, Ruanda/Burundi 1962-07-01, Cezayir 1962-07-05, Malezya 1963-09-16, Tanganika-Zanzibar 1964-04-26, Güney Yemen 1967-11-30, Somali 1960-06-26/07-01, Mali 1960-06-20, Fas 1956-03-02.

## 2. Gerçek boşluklar ve hatalar (yazılacaklar)
1. **Altı Gün Savaşı 1967** (m-018712, `data/kronoloji_sinir_halef_1923_2000.js`): tek madde "5 Haziran: İsrail Nablus ve Gazze/Han Yunus'u ele geçirdi". Sorunlar: (a) Nablus ve Gazze 5 Haziran'da alınmadı, madde günü aşırı sıkıştırıyor (`gun` alanı "5-10 Haziran" ama `t` 5 Haziran); (b) Sina, Doğu Kudüs ve Golan maddesiz; (c) maddenin kendi `ic_not_ham_d` alanı Gazze/Han Yunus'un Mısır idaresinde olduğunu, `kimden=urdun` zincirinin bunlar için hatalı olabileceğini zaten yazıyor. İş: bölgelere göre ayrı günlü maddeler (Sina, Gazze, Batı Şeria + Doğu Kudüs, Golan) ve ateşkes günü. Kaynak durumu: Office of the Historian "Milestones" sayfası yalnız "5-10 Haziran" penceresini veriyor, bölge başına gün ve ateşkes günü vermiyor (sayfa ayrıca "emekli" notu taşıyor). Bölge günleri için bağımsız akademik kaynak **okunmadı**; gün uydurulmaz.
2. **Singapur'un Malezya'dan ayrılışı, 1965-08-09:** madde yok. Office of the Historian ülke sayfası yalnız "1965" yazıyor (ABD tanıması 11 Ağustos 1965); **gün kaynakta yok**. Gün için ayrılma antlaşması / Independence of Singapore Agreement 1965 veya hakemli kaynak gerekir: okunmadı. Borç.
3. **Maldivler bağımsızlığı:** madde yok (atlasta yalnız 1968-11-11 cumhuriyet). Office of the Historian yalnız "1965" diyor (ABD'nin tanıması 10 Ağustos 1965). Gün (26 Temmuz 1965) için ikinci kaynak okunmadı. Borç.
4. **Kuzey Kamerun'un Nijerya'ya katılışı** (1961): ayrı madde yok; bakılan kaynak (Office of the Historian Kamerun sayfası) plebisiti ve katılışı hiç anmıyor. Borç.
5. **Çad bağımsızlığı 1960-08-11:** atlasta madde yok. Kaynak okundu: Office of the Historian, Chad — "Chad's independence from French Equatorial Africa was proclaimed" (11 Ağustos 1960). Tek kaynak, `yayin_adayi` benzeri işaretle bekler; ikinci kaynak okunmadı. Hazır satır (şema `kronoloji_sinir_halef_1923_2000.js`; `kimlik` ve `devlet` künye kimliği, `denetle` ile doğrulanarak atanmalı, bu yüzden dosyaya yazılmadı):
   `{ "t": "1960-08-11", "taraflar": ["fransa-cumhuriyet", "cad"], "b": "Fransız Ekvator Afrikası'nın Çad toprağı bağımsız Çad Cumhuriyeti oldu", "tur": "kurulus", "gun": "11 Ağustos 1960", "kaynak": "US Office of the Historian, Chad (history.state.gov/countries/chad) — «Chad's independence ... was proclaimed»", "ic_not_d": "tek kaynak; ikinci akademik kaynak okunmadı" }`
6. **1958-04-01 Cabo Juby maddesi** (`Treaty_of_Angra_de_Cintra`): kaynağı Vikipedi; tek başına dayanak olamaz. Tarih TDV «Fas» ile (TDV 1956 İspanyol himayesi sonunu veriyor, Tarfaya devri için gün vermiyor — okunmadı) teyit edilmeli.

## 3. Yapılamayan
- **Hat ve künye işi (Dalga 4-5'in asıl işi) yapılmadı:** `harita_olay_eslestir.py`, CShapes→atlas künye ad eşleme tablosu ve 2000 gövde onarımı bu dalda yok; hat geometrisi için Natural Earth/tahdit veri seti okuması yapılmadı. Sebep bütçe değil, ön koşul (Dalga 0 + eşleme tablosu MAC'ten gelmeden hat yazmak "beyansız yaklaşıklık" olur).
- Singapur, Maldivler, Kuzey Kamerun, Altı Gün Savaşı bölge günleri: kaynakta gün yok → yazılmadı.
- Hassas konu kartı açılmadı.

## 4. Sonraki adım önerisi
MAC'ten ad eşleme tablosu gelince: bu dilimin 52 olayı için hat/künye yazılır; yukarıdaki 6 madde kaynak okunduktan sonra veriye girer. Kaynak okuma için TDV'ye Chrome gerekir (yalnız bu bilgisayar).

## 5. TDV okuması (15.12, Chrome, bu bilgisayar) — Singapur, Maldivler, Kamerun, Arap-İsrail
- **Singapur:** TDV «Singapur» (islamansiklopedisi.org.tr/singapur, okundu): «1963'te Malezya Federasyonu bünyesinde bağımsızlığını kazandı; 9 Ağustos 1965'te federasyondan ayrılarak tamamen bağımsız bir devlet oldu.» Gün TDV'de var: **1965-08-09**. Çift teyit için ikinci bağımsız akademik kaynak (Singapore Independence Act 1965 / Separation Agreement metni) **okunmadı**; madde tek kaynakla `yayin_adayi:false` benzeri işaretle yazılabilir, yazılmadı (veri dosyasına dokunmuyoruz, 1-2 günlük bayat dalda).
- **Maldivler:** TDV «Maldivler» (okundu): «Temmuz 1965'te İngiltere'den tam bağımsız hale gelen Maldivler'de 1968 yılında yapılan referandumla cumhuriyet yeniden ilân edildi.» TDV yalnız ay veriyor (Temmuz 1965); gün (26 Temmuz) TDV'de yok, ikinci kaynak okunmadı ⇒ gün yazılamaz, ay hassasiyeti (1965-07-01 + beyan) geçerli.
- **Kuzey Kamerun (1961):** TDV «Kamerun» yalnız ilk sayfa parçası okundu: «…İngiliz Kamerunu'nda da bir halk oylaması yapıldı (Şubat 1961) ve kuzeyde (…» — katılış günü TDV parçasında görünmedi; devamı okunamadı (aşağı bak).
- **Altı Gün Savaşı bölge günleri:** TDV «Arap-İsrail Savaşları», «İsrail», «Golan», «Sina», «Kudüs» sayfaları **okunamadı**: TDV bu bilgisayardan Cloudflare doğrulaması ve 403 verdi (art arda çekim sonrası). Engel aşılmadı (Engel aşma yasağı); **okunmadı** olarak borca yazıldı.
