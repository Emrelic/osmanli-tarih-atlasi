# Kronoloji maddesi önerisi: kart yazılamayan 7 antik ve ortaçağ savaşı (EMRELİC, 23.12.2026)

Liste: `origin/savas-anlati-emrelic-t3-1223` dalı, `BORC-DEFTERI.md`, `B-EMRELIC-1223-SAVAS-KRON1..7`.
Bu belge yalnız öneridir; `data/` altında hiçbir dosya değişmedi.

## Yokluk kontrolü (ölçüm: `origin/main` 1ec8ef30e)

`data/olaylar*.js` ve `data/kronoloji*.js` dosyaları savaş, yer ve kişi adlarının farklı yazımlarıyla
(Khaironeia/Chaeronea/Heronea, Asculum/Ausculum/Ascoli, Margus/Margum/Carinus, Adrianopolis/324,
Frigidus/Vipava/Eugenius, Faesulae/Fiesole/Radagaisus, Poimanenon/Pimanen) ve tarih aralığıyla tarandı.
**Yedisinin de kendi maddesi yok.** Yalnız adı geçen komşu maddeler:

| Savaş | Komşu madde | İlişki |
|---|---|---|
| Khaironeia MÖ 86 | `m-000677` (Khaironeia MÖ 338), `m-000937` (Sulla Atina'yı aldı) | ayrı olaylar |
| Asculum | `m-000758` (MÖ 280 Herakleia; `d` içinde "279'da Asculum'da yeniden kazandı") | kendi maddesi yok |
| Margus | `m-001466` (Margus Antlaşması 434) | ayrı olay |
| Adrianopolis 324 | `m-001296` (Chrysopolis 18.09.324; `d` içinde anılıyor) | kendi maddesi yok |
| Poimanenon | `m-032464` (1225 antlaşması; `d` "Poimanenon yenilgisinin ardından") | kendi maddesi yok |

## Okuma düzeyi

İlk yazımda sayfalar `WebFetch` özetiyle okunmuştu. 23.12.2026'da atıf yapılan 19 sayfa `curl` ile
(varsayılan kimlik, sertifika denetimi açık) kaydedilip **asıl metinden** karşılaştırıldı; taşınmış iki
sayfada (Livius, The Latin Library) sitenin kendi yönlendirmesi izlendi. Her maddenin altındaki
"Asıl metin denetimi" satırı sonucu verir. Koordinatların hiçbiri bu kaynaklarda yok: **doğrulanamadı**
(yaklaşık değer; ekleyen oturum ölçmeli). "Sınır değişimi" satırları atlas ölçümüdür, bu denetimin dışındadır.

Açılamayanlar (dolanılmadı): LacusCurtius/penelope (sertifikanın süresi dolmuş: Plutarkhos),
data.perseus.org (sertifika uyuşmazlığı), roman-emperors.org ve Project MUSE (tarayıcı doğrulaması).
CAH ciltleri, Camp vd. (1992), Gardner, Akropolites/Macrides, Consularia Constantinopolitana,
*Epitome de Caesaribus*: **okunmadı**.

Kimlik (`m-…`) verilmedi; ekleyen oturum atar. Hepsinde öneri `tur: "savas"`, `toprak: false`,
`etiket: ["savas","konu-askeri"]` (antik olanlara ayrıca `antik-roma`).
Tarih biçimi atlastaki gibidir: astronomik yıl (MÖ 86 = `-0085`). 1582 öncesi gün kaynaktaki gibi yazıldı.

## 1. Khaironeia (MÖ 86)

- **t:** `-0085-01-01`, `gun`: "MÖ 86 (yalnız yıl)"
- **Başlık:** Khaironeia: Sulla, Mithridates'in komutanı Arkhelaos'u yendi
- **Metin:** Sulla, Boiotia'da Khaironeia yakınında sayıca üstün Pontus ordusunun komutanı Arkhelaos'u ağır yenilgiye uğrattı. Arkhelaos Khalkis'e kaçtı.
- **Taraflar:** `roma-cumhuriyeti`, `pontus`. **Yer:** Khaironeia (Boiotia), 38.49, 22.84.
- **Kaynak (okundu):** M. A. Levi, "Mitridate VI Eupatore", *Enciclopedia Italiana* (1934), https://www.treccani.it/enciclopedia/mitridate-vi-eupatore-re-del-ponto_(Enciclopedia-Italiana)/ (Khaironeia zaferi; aynı anlatıda 1 Mart 86 Atina) · Appianos, *Mithridateios* 42-45, https://www.livius.org/sources/content/appian/appian-the-mithridatic-wars/appian-the-mithridatic-wars-9/ (yer, komutanlar, Khalkis'e kaçış).
- **Hassasiyet:** yalnız yıl. Okunan kaynaklarda savaşın ayı bulunamadı.
- **Sınır değişimi:** yok. Ölçüm: 120 km içinde MÖ 86±1 kırılmaları yalnız Atina (01.03) ve Eleusis; Atina'nınki `m-000937` ile karşılanıyor.
- **Yan bulgu:** Khaironeia, Tebai ve Livadya noktalarında MÖ 26 öncesi `s:` dönemi yok. Savaştan doğan bir kırılma değildir; ayrı incelenebilir.
- **Asıl metin denetimi:** **doğrulandı** (yıl, yer, taraflar, metin cümleleri): Levi, Treccani (Atina 1° marzo 86, ardından "Presso Cheronea"; Asyalıların sayı üstünlüğü, tam zafer) · Appianos 12.42-45 (Chaeronea, Arkhelaos, Khalkis'te toplanma); 86 yılı 12.41'deki yayımcı notunda ("86 BCE"). Koordinat: doğrulanamadı.

## 2. Asculum (MÖ 279)

- **t:** `-0278-01-01`, `gun`: "MÖ 279 (yalnız yıl)"
- **Başlık:** Asculum: Pyrrhos Romalıları ikinci kez yendi
- **Metin:** Epir Kralı Pyrrhos, Apulia'daki Asculum (Ascoli di Puglia) yakınında Roma ordusunu yendi. Roma ordusunun ana kütlesi dağılmadı ve zafer Pyrrhos'u sonuca götürmedi.
- **Taraflar:** `epir`, `roma-cumhuriyeti`. **Yer:** Asculum (Ascoli di Puglia), 41.21, 15.55 (yaklaşık).
- **Kaynak (okundu):** G. De Sanctis, "Pirro", *Enciclopedia Italiana* (1935), https://www.treccani.it/enciclopedia/pirro_(Enciclopedia-Italiana)/ ("presso Ascoli di Puglia (279)"). Plutarkhos, *Pyrrhos* 21: **okunmadı** (sertifika).
- **Hassasiyet:** yalnız yıl.
- **Sınır değişimi:** yok (120 km içinde MÖ 279±1 kırılması yok).
- **Not:** `m-000758`in `d` metnindeki Asculum cümlesi kalabilir; çakışan madde değildir.
- **Asıl metin denetimi:** **doğrulandı** (279, ikinci zafer, Roma ana kütlesinin sağlam kalması): De Sanctis, "Pirro". **düzeltildi:** "Ascoli Satriano" eşlemesi kaynakta yok, kaynağın adı "Ascoli di Puglia" yazıldı. Koordinat: doğrulanamadı.

## 3. Margus (285)

- **t:** `0285-01-01`, `gun`: "285 (yalnız yıl; ilkbahar)"
- **Başlık:** Margus Savaşı: Carinus öldü, Diocletianus tek imparator kaldı
- **Metin:** Carinus ile Diocletianus'un orduları Morava kıyısında, Margus yakınında karşılaştı. Carinus kendi adamlarınca öldürüldü ve Diocletianus her iki orduca imparator tanındı.
- **Taraflar:** `roma-imp` (iç savaş). **Yer:** Margus, 44.7, 21.1 (yaklaşık).
- **Kaynak (okundu):** R. B. Motzo, A. Segrè, "Diocleziano", *Enciclopedia Italiana* (1931), https://www.treccani.it/enciclopedia/gaio-aurelio-valerio-diocleziano_(Enciclopedia-Italiana)/ ("nella primavera del 285 al fiume Margo") · Aurelius Victor, *Caes.* 39, https://www.thelatinlibrary.com/victor.caes.html (Carinus'un kendi adamlarının darbesiyle ölümü) · G. Traina, "Geografia dell'impero", *Enciclopedia Costantiniana* (2013), https://www.treccani.it/enciclopedia/geografia-dell-impero_(Enciclopedia-Costantiniana)/.
- **Çelişki:** Traina'ya göre bugün *Epitome de Caesaribus* 39,11'in Carinus'u galip gösteren rivayetine ağırlık veriliyor. Victor 39,11 de Carinus'un yenilenleri kovalarken kendi adamlarınca öldürüldüğünü, Motzo-Segrè ilk çarpışmayı Carinus'un kazandığını yazar. Bu yüzden metin "Diocletianus yendi" demiyor.
- **Hassasiyet:** yalnız yıl (mevsim tek kaynaktan).
- **Sınır değişimi:** yok (iç savaş; 120 km içinde 285±1 kırılması yok).
- **Asıl metin denetimi:** **doğrulandı** (285 ilkbaharı, Morava/Margus, öldürülme, iki ordunun tanıması): Motzo-Segrè, "Diocleziano" · Victor 39.11 · Traina. **düzeltildi:** çelişki notu (Traina'nın güncel tercih kaydı eklendi). Koordinat: doğrulanamadı.

## 4. Adrianopolis (324)

- **t:** `0324-07-03`, `gun`: "3 Temmuz 324"
- **Başlık:** Adrianopolis Savaşı: Konstantin Licinius'u yendi
- **Metin:** Konstantin, Adrianopolis (Edirne) yakınında Licinius'un büyük ordusunu yendi ve kendisi de uyluğundan hafifçe yaralandı. İç savaş 18 Eylül'de Chrysopolis'te sonuçlandı.
- **Taraflar:** `roma-imp` (iç savaş). **Yer:** Adrianopolis, 41.68, 26.55.
- **Kaynak (okundu):** U. Roberto, "La carriera di un imperatore", *Enciclopedia Costantiniana* (2013), https://www.treccani.it/enciclopedia/la-carriera-di-un-imperatore-dal-fallimento-della-tetrarchia-alla-monarchia-carismatica_(Enciclopedia-Costantiniana)/ ("Il 3 luglio…") · "Licinio", Treccani, https://www.treccani.it/enciclopedia/licinio/ (3 Temmuz) · *Origo Constantini* 5 (Anonymus Valesianus), https://www.thelatinlibrary.com/valesianus1.html (yer, sonuç, yara).
- **Hassasiyet:** gün. İki Treccani metni aynı günü veriyor; aynı yayınevi olduğu için "çift teyit" sayılmamalı.
- **Sınır değişimi:** yok (44 noktanın kırılması yok; atlasta iki taraf da `roma-imp`).
- **Asıl metin denetimi:** **doğrulandı**: 3 Temmuz (Roberto: "Il 3 luglio… presso Adrianopoli"; "Licinio": "Adrianopoli (3 luglio)"); büyük ordu, yenilgi, uyluk yarası (*Origo* 5); 18 Eylül Chrysopolis ("Licinio"). Koordinat: doğrulanamadı.

## 5. Frigidus (394)

- **t:** `0394-09-06`, `gun`: "6 Eylül 394 (savaşın ikinci günü; 5 Eylül'de başladı)"
- **Başlık:** Frigidus Savaşı: Theodosius, Eugenius ve Arbogast'ı yendi
- **Metin:** Vipava (Frigidus) kıyısındaki iki günlük savaşı, karşı taraftan bir birliğin saf değiştirmesi ve şiddetli borayla Theodosius kazandı. Eugenius öldürüldü, Arbogast kaçtıktan sonra canına kıydı.
- **Taraflar:** `roma-imp` (iç savaş). **Yer:** Vipava Vadisi, 45.85, 14.0 (yaklaşık).
- **Kaynak (okundu):** A. Olivetti, "Frigido", *Enciclopedia Italiana* (1932), https://www.treccani.it/enciclopedia/frigido_(Enciclopedia-Italiana)/ (5-6 Eylül, Aquileia'ya 36 mil) · Sokrates, *HE* V.25, https://www.newadvent.org/fathers/26015.htm (6 Eylül; rüzgâr; Eugenius'un idamı) · "Frigido", Treccani, https://www.treccani.it/enciclopedia/frigido/ (ikinci gün saf değiştirme ve bora). Arbogast'ın iki gün sonra canına kıyması Olivetti'de ve Sokrates'te var.
- **Hassasiyet:** gün; iki bağımsız kaynak (Olivetti, Sokrates).
- **Sınır değişimi:** yok. Bölgedeki `roma-imp → bati-roma` kırılmaları 17.01.395 paylaşımına aittir ve kendi maddeleri vardır.
- **Asıl metin denetimi:** **doğrulandı**: 5-6 Eylül, 36 mil, Arbizio'nun saf değiştirmesi, bora, Eugenius'un öldürülmesi, Arbogast'ın intiharı (Olivetti) · 6 Eylül, rüzgâr, baş kesme, intihar (Sokrates V.25) · ikinci gün ("Frigido"). **düzeltildi:** intihar ayrıntısının kaynak atfı. Koordinat: doğrulanamadı.

## 6. Faesulae (406)

- **t:** `0406-08-23`, `gun`: "23 Ağustos 406 (Radagaisus'un esir alındığı gün)"
- **Başlık:** Radagaisus Fiesole tepelerinde esir alındı: Stilicho istilayı kırdı
- **Metin:** Floransa'yı kuşatan Got kralı Radagaisus, Stilicho'nun baskısıyla Fiesole tepelerine çekilmek zorunda kaldı. Kaçmaya çalışırken yakalandı ve başı kesildi.
- **Taraflar:** `bati-roma` (Radagaisus'un topluluğunun atlas kimliği yok). **Yer:** Faesulae (Fiesole), 43.81, 11.3.
- **Kaynak (okundu):** G. B. Picotti, "Radagasio", *Enciclopedia Italiana* (1935), https://www.treccani.it/enciclopedia/radagasio_(Enciclopedia-Italiana)/ ("fu fatto prigioniero (23 agosto 406)") · "Radagàiso", Treccani, https://www.treccani.it/enciclopedia/radagaiso/ (Floransa kuşatması, Fiesole tepeleri, kaçış denemesi, idam) · "Stilicone", *Dizionario di Storia*, https://www.treccani.it/enciclopedia/stilicone_(Dizionario-di-Storia)/ (Fiesole, 406) · Orosius VII.37.13-16, https://www.thelatinlibrary.com/orosius/orosius7.shtml (tepelere sıkıştırma; meydan savaşı dizilmedi).
- **Hassasiyet:** gün tek kaynaklı ve çarpışmayı değil **esareti** tarihliyor. İkinci teyit istenirse `0406-01-01`e inilir.
- **Tartışma:** J. W. P. Wijnendaele, "Stilicho, Radagaisus, and the So-Called 'Battle of Faesulae' (406 CE)", *Journal of Late Antiquity* 9.1 (2016) 267-284: **okunmadı** (yalnız künye ve arama özeti).
- **Savaş kaydıyla fark:** `savaslar_roma_r2b.js` `0406-01-01` ve `tur: meydan` diyor; öneri kabul edilirse gün ve tür gözden geçirilmeli.
- **Sınır değişimi:** yok.
- **Asıl metin denetimi:** **doğrulandı**: "fu fatto prigioniero (23 agosto 406)" (Picotti); Floransa kuşatması, Fiesole tepeleri, kaçış, idam (Picotti, "Radagàiso"); Fiesole 406 ("Stilicone"); meydan savaşı olmadan yenilgi ve ele geçirilme (Orosius VII.37.13-16). **düzeltildi:** Orosius bölüm aralığı. Koordinat: doğrulanamadı.

## 7. Poimanenon (1224)

- **t:** `1224-01-01`, `gun`: "1224 (yalnız yıl; ilkbahar)"
- **Başlık:** Poimanenon Savaşı: III. İoannis Vatatzes Latinleri yendi
- **Metin:** Vatatzes, Poimanenon'da Latin ordusunu dağıttı ve Latinlerin safındaki sevastokrator Laskaris kardeşleri esir alıp kör ettirdi. Zaferle Latinler, İzmit çevresi dışında Anadolu topraklarının neredeyse tamamını yitirdi.
- **Taraflar:** `iznik-imparatorlugu`, `latin-imparatorlugu`. **Yer:** Poimanenon (Manyas Gölü güneyi), 40.05, 27.95 (yaklaşık).
- **Kaynak (okundu):** *Pravoslavnaya Entsiklopediya* t. 23, s. 592-595, "Иоанн III Дука Ватац", https://www.pravenc.ru/text/469756.html (1224 ilkbaharı, esirler) · "Латинская империя", https://www.pravenc.ru/text/2463171.html (sonuç) · "Giovanni III Duca Vatatze", *Federiciana* (2005), https://www.treccani.it/enciclopedia/giovanni-iii-duca-vatatze-imperatore-d-oriente-a-nicea_(Federiciana)/ (1224). Esirlerin İmparator Theodoros'un kardeşleri sevastokrator Aleksios ve İsaakios olduğu Pravoslavnaya Entsiklopediya "Иоанн III" maddesinde açıkça yazılı.
- **Hassasiyet:** yalnız yıl. Savaş kaydı `ic_not`u fhw.gr ve Borghese'de 1225 verildiğini bildiriyor (bu oturumda yeniden okunmadı).
- **Sınır değişimi:** kaynaklar toprak kaybı anlatıyor (antlaşma `m-032464`, `toprak: true`), ama atlasta karşılığı **yok**: 150 km içinde 1224±1 kırılması ölçüldü, sıfır. Yakın Mysia noktaları (Ulubat, Kirmastı, Mihaliç, Gölyazı) 1204'ten beri `iznik-imparatorlugu`; Biga (Pegai) ve Erdek 1071-1281 arasında `__BOSLUK__`. Bu nedenle madde `toprak: false` önerilir; Pegai'nin Latin dönemi (1204-1225) ayrı bir veri işidir.
- **Asıl metin denetimi:** **doğrulandı**: 1224 ilkbaharı, Latin ordusunun dağıtılması, sevastokratorların esir alınıp kör edilmesi ("Иоанн III", s. 592-595); İzmit çevresi dışında Anadolu'nun hemen tamamının yitirilmesi ("Латинская империя"); 1224 (Federiciana). **düzeltildi:** "Laskaris kardeşler" dayanağı. Koordinat ve "Manyas Gölü güneyi": doğrulanamadı.
- **Yan bulgu:** aynı "Иоанн III" maddesi Pegai'yi İznik'e veren barışı **1224 sonbaharına** koyuyor; atlasta `m-032464` `1225-01-01`. Ayrıca incelenmeli (bu öneri onu değiştirmez).

## Özet

| # | Savaş | Önerilen t | Hassasiyet | Sınır kırılması |
|---|---|---|---|---|
| 1 | Khaironeia | -0085-01-01 | yalnız yıl | yok |
| 2 | Asculum | -0278-01-01 | yalnız yıl | yok |
| 3 | Margus | 0285-01-01 | yalnız yıl | yok |
| 4 | Adrianopolis | 0324-07-03 | gün | yok |
| 5 | Frigidus | 0394-09-06 | gün | yok |
| 6 | Faesulae | 0406-08-23 | gün (tek kaynak, esaret) | yok |
| 7 | Poimanenon | 1224-01-01 | yalnız yıl | atlasta yok (Pegai boşluk) |

TDV bu olaylar için savaş kaydındaki ve `kronoloji_cok_roma_savas_r1r2.js` başlığındaki beyana göre
madde taşımıyor; bu oturumda yeniden aranmadı.
