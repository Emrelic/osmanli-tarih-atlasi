# SİTE ELEŞTİRİSİ — Tarihçi ve Akademisyen şapkaları (8 Aralık 2026, LAB)

Salt okur inceleme. Depo: `lab-site-elestiri-1208` worktree'si (taban `origin/main`, 94371e823).
Yöntem: `data/olaylar*.js`, `kronoloji*.js`, `ekokuma*.js`, `padisahlar.js` düğüm betiğiyle yüklendi
(415 dizi, hata 0). Örnekler **gerçek kimlikle**. Önceki ölçümler (SITE-DENETIM-1208, ROMA-DENETIM-1208)
yeniden ölçülmedi; atıf yapılan yerde belirtildi. "Kronoloji çekirdeği" = `kapsam:"ic"` ve `t` 1299–1923
aralığı: **1.636 madde** (dosyaların toplamı 5.193 madde; `ic` 1.644).

Okunan 27 çekirdek madde (25 hedef + 2 ek): m-007851 · m-007900 · m-008594 · m-008898 · m-009096 ·
m-009375 · m-009615 · m-009734 · m-010562 · m-010641 · m-010669 · m-010813 · m-011025 · m-012828 ·
m-013049 · m-013419 · m-013887 · m-014990 · m-015294 · m-015811 · m-016104 · m-016523 · m-017050 ·
m-017064 · m-017579 · m-017718 · m-017741. Seçim rastgele değil, dönemlere ve tartışmalı konulara
yayıldı (1299'dan 1923'e, yaklaşık her 25-30 yılda bir madde). Metinler TDV ile **yeniden
karşılaştırılmadı** (ağ yok, TDV gövdesi çekilmedi); hükümler tarih yazımı bilgisine ve sitenin kendi
içindeki çelişkilere dayanır.

## Önce: sitenin güçlü yanları (sert eleştiri adil olsun diye)

- **Karşı-anlatı kartı** var: `ekokuma` içinde 36 `karsi-anlati` + 17 `dis-yankilar` (Sırp, Bulgar, Yunan,
  Arnavut, Romen, Rus, Avusturya, Hırvat, Boşnak, Arap, İran, Mısır, Ermeni, Azeri, Kosova, Makedon bakışları;
  `karsi-kosova-1389`, `karsi-mohac-1526`, `karsi-viyana-1683`, `karsi-kaynarca-1774`…). Ders kitabı
  incelemesine dayanıyor (Zolyan–Zakaryan 2008; Bozkuş 2013 gibi yazar+yayın+sayfa aralığı veriyor). Türkiye
  merkezli bir sitede nadir görülen bir olgunluk.
- **Tartışma kartı** 293 adet; `kesinlik` alanı (`tartismali` 280, `rivayet` 18…) kullanıcıya hangi bilginin
  kesin, hangisinin rivayet olduğunu söylüyor. Model örnekler: `tartisma-osman-gazi-olum-yili`
  (vakfiye ↔ kronik ayrımı), m-010669 (Ayasofya "hilâfet devri töreni" rivayeti: d'Ohsson'dan önce yok, TDV
  uydurma sayıyor, yine de şer'an gerekmediğini ekliyor), m-017741 (TBMM'nin Lozan'ı onay günü TDV içinde
  çelişir; hakemli makaleyle 23 Ağustos 1923 seçilmiş).
- **Kaynak güven damgası** arayüzde görünür (`app.js` ~20745: ✅ güvenilir · 🔵 ikincil · ❓ sınıflanmadı ·
  ⚫ bulunamadı · ⚪ bekleniyor · 🔴 güvensiz). "Kaynak yok"u saklamıyor.
- **Sınırın cinsi** lejantta anlatılıyor: "aşiret/konfederasyon — sınırı yok", "veri yok — kaynak SUSUYOR",
  "belirsiz sınır", hukukî/fiilî ayrımı, himaye için üçüncü görsel kademe.
- Her kronoloji maddesinin kalıcı statik sayfası var (`m/<yıl>-<başlık>.html`, 14.829 adet).

Aşağıdaki eleştiriler bu çıtaya göre yapılıyor: site bunu yapabilen bir ekip olduğunu göstermiş durumda;
kusurlar, çıtanın **her yerde uygulanmamasından** doğuyor.

---

# BÖLÜM 1 — TARİHÇİ

## T1. Kosova 1389: çekirdek madde "kesin zafer" diyor, sitenin kendi karşı-anlatı kartı "kazananı kimse bilmiyor" diyor
- **Gözlem.** m-008898 (`OLAYLAR[7]`): "Knez Lazar önderliğindeki Balkan ittifakı Kosova Ovası'nda **kesin yenilgiye
  uğratıldı**; Sırbistan Osmanlı yüksek hâkimiyetine girdi … **şehit edildi**." Başlıkta "şehadeti". Oysa
  `karsi-kosova-1389` ("Sırp gözünden"): "Modern tarihçiler çağdaş kaynakların kimin kazandığını açıkça söylemediğini
  vurgular"; Dubrovnik kroniği "iki taraftan hiçbirinin kazanamadığını" yazar; Konstantin Filozof yenilgiyi kabul eder.
  Statik sayfalarda aynı günde dört ayrı madde var ve hepsi Osmanlı zaferi varsayımıyla yazılmış:
  `m/1389-06-15-i-kosova-balkan-direnisi-kirildi.html`, `…-sirp-kralligi-osmanli-tabiiyetine-girdi.html`
  ("Sırp Krallığı" — 1389'da Lazar'ın unvanı knez; krallık 1346-71 Dušan/Uroš dönemi),
  `…-balkan-ittifakinin-cokusu.html`, `…-i-muradin-sehadeti.html`. Ayrıca "Yakub Çelebi boğduruldu … kardeş katlinin
  bilinen ilk örneklerinden" kesin cümle; `padisahlar.murad1.tartisma` ise olayın hangi aşamada ve kimin eliyle
  olduğunun belirsiz olduğunu söylüyor.
- **Neden önemli.** Kronoloji maddesi kullanıcının ilk okuduğu yer; karşı-anlatı kartı ikinci tık. Okuyucu çoğunlukla
  yalnız birincisini görür. Sonuç ("Sırbistan tâbi oldu") askerî zaferden değil sonraki siyasî düzenlemelerden
  (Stefan Lazarević'in vasallığı) çıkar; bu da maddede yok. "Şehit", "şehadet" Osmanlı-Müslüman kaynak dilidir;
  başlıkta nötr sözcük olmalı, kronik dili tırnakla verilmeli.
- **Öneri.** Maddenin ilk cümlesini "Osmanlı kaynakları … zafer olarak anlatır; çağdaş Batı/Sırp kaynakları sonucu
  net vermez" biçimine çevir; başlığı "I. Kosova Savaşı (15 Haziran 1389) — Sultan I. Murad'ın ölümü"; dört statik sayfayı
  tek maddede birleştir; maddeden `karsi-kosova-1389` kartına bağ koy. Sultan öldürülmesi ayrıntısını (Miloš Obilić) "rivayet
  ağırlıklı" işaretle.
- **Etki** yüksek · **Maliyet** küçük.

## T2. 1915: "tartışmalı" kelimesiyle geçiştirilen merkez olay, yanında olmayan komşu olaylar ve asimetrik çerçeve
- **Gözlem.** (i) m-017064 (`OLAYLAR_EK5[363]`, "Sevk ve İskân (Tehcir) Kanunu", 27 Mayıs 1915): cümle "Van isyanı ve Rus
  ilerleyişinin ardından" diye başlar, nedeni Osmanlı hükümetinin gerekçesiyle kurar; "nakledilmesine izin veren", "çok büyük
  can kaybı", "bugün de en tartışmalı mesele". Hiçbir sayı, hiçbir kaynak-anlaşmazlık tarifi, **hiçbir akademik literatür**
  (kaynak alanı yalnız `tehcir`, TDV slug'ı) yok. "Soykırım" sözcüğü kronoloji maddelerinde (`ic`, başlık+metin taraması)
  **0 kez** geçiyor; yalnız `bakis-ermeni` kartında "Ermeni ders kitaplarında … 'soykırım' olarak anlatılır" biçiminde,
  yani bir tarafın anlatısı olarak anılıyor. Uluslararası soykırım araştırmacıları (IAGS 2005 mektubu ve literatür) ile Türk
  resmî/revizyonist okuma yan yana verilmemiş. (ii) Aynı çekirdekte komşu olaylar **yok**: 1894-96 Hamidiye katliamları
  (taramada "Sason", "1894/1895 katliam" 0 sonuç; yalnız 1894 depremi), 1909 Adana olayları (0; `m-016755` 31 Mart Vakası
  var), 24 Nisan 1915 İstanbul tutuklamaları (0), Van 1915 savunması (yalnız d metninde "Van isyanı" olarak), Der Zor/Suriye
  yönü (0), 1919-20 Divan-ı Harb (0). Buna karşılık Ermeni eylemi **adıyla** ve **failiyle** başlıkta: m-016523
  "Osmanlı Bankası Baskını: **Taşnak eylemcilerinin** Galata eylemi" (kaynak: `abdulhamid-ii`). Çerkes sürgünü
  m-015811 ise açıkça atıflı: "TDV'ye göre çok sayıda araştırmacı … 'modern tarihin ilk etnik temizlik hareketi'".
  (iii) `padisahlar.abdulhamid2.yergi`: "1890'larda Ermeni meselesinde reform taleplerine **sert direnç gösterdi**" —
  on binlerce can kaybına yol açan katliamların yerine bir yumuşatma.
- **Neden önemli.** Site, hükümdarın olumsuz yönünü (`yergi`) ve karşı anlatıyı sistematik gösterdiğini iddia ediyor;
  tam burada ölçüyü kaçırıyor. Çerkes olayı için işleyen "TDV'ye göre araştırmacılar şöyle niteler" kalıbı 1915 için
  uygulanmamış: tutarsızlık, sessizliğin tercih olduğu izlenimini verir. Bu en yüksek itibar riski taşıyan madde.
- **Öneri.** (a) m-017064'ü yeniden yaz: kanunun metni/tarihi (Meclis-i Mebusan kapalıyken geçici kanun — yalnız TDV'den
  kontrol et), uygulama, can kaybı için **aralık** (en düşük Türk resmî tahmin ↔ akademik çoğunluk tahmini) ve tarafların
  adlandırması; iki taraftan hakemli kaynak (ör. TDV + uluslararası monografi) — hangi kaynakları yazacağın tarih
  kurulu kararı. (b) 1894-96, 1909 Adana, 24 Nisan 1915, Van, Divan-ı Harb için ayrı maddeler. (c) `abdulhamid2.yergi`
  katliamları adıyla ve "TDV/Akademik literatür tahminleri" ile yaz. (d) m-016523 başlığını "Osmanlı Bankası
  baskını (Ermeni Taşnaksutyun)" yap; fail adı serbest ama fiil sıfatı ("eylemci") her iki yönde de aynı kuralla.
- **Etki** yüksek · **Maliyet** orta (araştırma + yazım; editoryal karar gerekir).

## T3. Kuruluş: "Kayı boyundan" kesin cümle; "1299" ile TDV künyesi arasındaki çelişki kullanıcıdan saklı
- **Gözlem.** m-007851 (`OLAYLAR[0]`): "**Kayı boyundan** Osman Gazi'nin Söğüt-Domaniç çevresinde … gaza akınlarıyla hızla güç
  topladı … Şeyh Edebali ile kurduğu bağ, beyliğin manevi meşruiyetinin temeli sayılır." Gün: "1299 (gelenekselleşmiş tarih)"
  — iyi. Fakat `padisahlar.osman1.ic_not_saltanat_yil` içinde sitenin kendisi TDV `osman-i`nin "27 yıl" hükmünün 1297'ye,
  künye "1302-1324" ise 1302'ye işaret ettiğini, "ÇELİŞKİ BEYANLI, çözülmedi" diye yazıyor — ama `ic_not*` alanları arayüze
  **basılmıyor** (`app.js` 14618-14627: "ic_not_* oraya giremez"). Kayı soyunun 15. yy'da inşa edildiği, "gaza tezi" ve
  uç-beyliği yorumları (Köprülü–Wittek–Kafadar–Lindner) tartışması çekirdekte yok; `tartisma` kartlarında yalnız Osman'ın
  ölüm yılı (`tartisma-osman-gazi-olum-yili`) var. m-007902 (`OLAYLAR_EK[1]`, İznik'in ilk kuşatması) `t=1302-08-01` ama `gun`
  "1303 dolayı": yıl bile tutmuyor. m-007900 Koyunhisar 27 Temmuz 1302 gün hassasiyetli ve doğru bir bağ; ama onu "1299
  başlangıcı" ile aynı sayfada duran çelişkili iki kuruluş çizgisi olarak anlatan madde yok.
- **Neden önemli.** "Kuruluş" Osmanlı tarih yazımının en çok tartışılan konusu; "623 yıllık hanedan" (m-017718) ve "624 yıllık
  serüven" (m-017756, aynı sitede iki ayrı sayı) cümleleri tartışmayı bilmeden kesinleştiriyor.
- **Öneri.** m-007851'e iki cümle ekle: "Kayı bağı sonradan yazılmış şecereye dayanır; kuruluş tarihi 1299/1302/1297
  arasında kaynaklara göre değişir"; yeni `tartisma-kurulus-1299-1302` kartı yaz; m-017718 ve m-017756'daki yıl sayılarını
  tek ve "gelenekselleşmiş" ibareli biçime getir. m-007902'de `t` ya `1303` ya da `gun` düzeltilsin.
- **Etki** orta · **Maliyet** küçük.

## T4. Fetih/işgal sözlüğü yön ölçüsüyle seçiliyor: 1683'ten önce "fetih", sonra "işgal"
- **Gözlem.** Başlıklarda "fetih/fethi": 102 madde, bunların **95'i 1683 öncesi**. Başlıkta "işgal": 90 madde, **87'si 1683 sonrası**.
  Kayıp tarafta ("kayıp/elden çıktı/işgal") 113 başlık; "Zafer" başlığı 15. Örnekler: m-011025 Preveze "zafer", m-012828 Viyana "bozgun",
  m-013049 Karlofça "ilk büyük toprak kaybı", m-014870 "Bağdat'ın İran işgali". 1821: m-014865 "Rum isyancıların eline geçmesi",
  m-015009 "üç devlet Yunan özerkliğini **dayattı**". `kronoloji` Osmanlı'nın eylemini fiil olarak adlandırmıyor, hareketin yönü
  adı belirliyor.
- **Neden önemli.** Aynı eylem (toprağa asker sokmak, hâkimiyet kurmak) yön değiştirince başka adla anılıyor; bu, karşı-
  anlatı kartlarının eleştirdiği Osmanlı merkezli dilin ta kendisi. Okuyucu "yükseliş = fetih, düşüş = kayıp/işgal"
  teleolojisini sözlükten öğrenir.
- **Öneri.** Başlık sözlüğü kuralı: tarafsız fiil (`alındı/ele geçirildi/teslim oldu/ilhak edildi`) + gerekirse "(Osmanlı
  kaynaklarında 'fetih')". Mevcut 190 başlık için betikle liste çıkar; hepsini elle yeniden yazmak gerekmez, kuralı yeni maddelere uygula.
- **Etki** orta · **Maliyet** orta (toplu yeniden adlandırma) / küçük (kural).

## T5. Çaldıran maddesi üç yılı tek güne sıkıştırıyor; Kızılbaş boyutu yok
- **Gözlem.** m-010562 (`OLAYLAR[20]`, 23 Ağustos 1514): "Tebriz'e girildi; Doğu ve Güneydoğu Anadolu ile Musul-Diyarbakır hattı
  Osmanlı yönetimine katıldı. İdrîs-i Bitlisî'nin gayretiyle Kürt beylerinin … bağlanması …". Bu sonuçlar 1515-1518'de
  (m-010587, m-010616, m-010661, m-010671: Doğu Anadolu 1515-16, Mardin 1517, Erzurum 1518 — sitenin kendi maddeleri) gerçekleşti
  ve Tebriz'den hemen çekildi. Mezhep boyutu: `m-010513` Şahkulu (1511) "Kızılbaş ayaklanması" geçiyor; Çaldıran öncesi Osmanlı
  idaresinin Anadolu'da Kızılbaş'a yönelik tedbirleri maddede **yok**; "Safevî propagandası" ifadesi tek yönlü.
- **Neden önemli.** "Kronoloji ile harita birbirini doğrular" ilkesi: 23 Ağustos'ta haritada Diyarbakır Osmanlı'ya geçmiyor
  (geçişin 1515-16'dır), madde ise geçmiş gibi anlatıyor. Okuyucu maddeyi okuyup haritaya bakınca fark görür.
- **Öneri.** Metni "savaşın ardından Tebriz'e girildi (geçici); Doğu Anadolu'nun katılışı 1515-18 arası aşamalı oldu (bkz. …)"
  biçimine indir; mezhep ve Kızılbaş sorunu ayrı tartışma kartı. Aynı sıkıştırma kalıbını başka "ve ardından" cümlelerinde de tara
  (Ankara 1402 maddesinde "aynı tarihte elden çıkan" onlarca yerleşim adı sayılıyor — m-009096).
- **Etki** orta-yüksek · **Maliyet** küçük.

## T6. İç çelişkiler: aynı olay iki maddede iki hükümle
- **Gözlem.**
  1. `padisahlar.murad1.yergi`: "Kaynaklarda olumsuz bir değerlendirme aktarılmaz" — oysa m-008702 (`OLAYLAR_EK5[69]`,
     kaynak `murad-i`) Savcı Bey'in gözlerine mil çekilip idam edildiğini anlatıyor. Aynı kayıtta `skandal` var; `yergi` ise "yok".
  2. m-010641 (Ridaniye): "Hilâfetin Osmanlı hanedanına geçişiyle padişahlar İslam dünyasının önderliği iddiasını üstlendi" kesin
     cümle; m-010669 ise devir töreninin uydurma olduğunu ve intikalin tartışmalı olduğunu söylüyor. Kullanıcı hangisini okursa onu
     öğrenir.
  3. m-013049 Karlofça: "kalıcı olarak elden çıkıyordu" — m-013238 (1715): "Mora'nın geri alınışı".
  4. `padisahlar.hilafet` künyesi (`to:1923-11`, kaynak boş) halifeliği 1923'te bitiriyor; m-017718 "3 Mart 1924'te kaldırılacaktı"
     diyor. Atlas 1923'te kesildiği için halife künyesi yapay biçimde kısalıyor.
- **Neden önemli.** İç tutarlılık denetimi "kimlik düzeyinde" (sahipsizlik, sessiz toprak) var ama **anlam düzeyinde** yok.
- **Öneri.** Kronoloji maddeleri arasında "aynı konu, zıt hüküm" için betik: aynı kişi/yer + zıt yargı sözcükleri (`olumsuz değerlendirme
  aktarılmaz` ↔ `idam`). Bu 4 vaka elle düzeltilsin.
- **Etki** orta · **Maliyet** küçük.

## T7. Dönemsel boşluklar: zayıf yüzyıllar, askerî-siyasi ağırlık, toplum/ekonomi yok denecek kadar az
- **Gözlem (betikle, çekirdek 1.636 madde).** Yüzyıla göre: 13.: 4 · 14.: 110 · 15.: 181 · 16.: 306 · 17.: 230 · 18.: 247 ·
  19.: 339 · 20. (1900-23): **219** (yılda 9,1 madde; 14. yy'da 1,1). 25 yıllık dilimlerde en zayıflar: 1300-24: 14 · 1325-49: 18 ·
  1425-49: 27 · **1750-74: 26** (aynı sitede 1775-99: 94). Madde bulunmayan yıl: 14. yy'da 46, 18. yy'da 30. En uzun sessizlik 1337→1345
  (8 yıl); ayrıca 1305→10, 1313→20, 1346→52, 1376→81, 1433→39, 1749→54, 1757→63. Tür: `k` alanında askerî-siyasi
  (fetih 360 + savaş 187 + kayıp 281 …) 710/1.636 (%43); `konu-askeri` etiketi 1.000/1.636 (%61); toplum/ekonomi/kültür/bilim
  etiketli 201/1.636 (**%12**), `k:"ekonomi"` 18. Bölge anahtar sözcük taraması (kaba): Balkan 338 · Arap 206 · Anadolu **142** ·
  Kuzey Afrika 48 · Kuzey Karadeniz 73 · deniz 76. Zayıf bölge: **Anadolu'nun iç tarihi** (Celalî ve nüfus hareketleri `ekokuma_celali`
  kartında var, kronolojide seyrek) ve **Hicaz/Yemen/Kuzey Afrika** idaresi.
- **Neden önemli.** Okuyucu 14.-15. yüzyılı "uç beyliğinin kısa kesitleri" ve 20. yüzyılı "yoğun" olarak okur; 1750-74 sessizliği
  (Küçük Kaynarca öncesi, 1768-74 savaşı dahil) metodolojik değil kayıt eksikliği. Askerî-siyasi ağırlık "Osmanlı = savaş" imajı üretiyor.
- **Öneri.** (a) 1750-74, 1337-45, 1376-81, 1433-39 için hedefli madde listesi. (b) Toplumsal/ekonomik madde hedefi (örn.
  tımar → iltizam → malikâne geçişi, nüfus sayımları, 1580'ler fiyat devrimi, 1596-1610 Celalî göçleri, Tanzimat sonrası vergi ve
  borçlanma) — sayısal ilk hedef: askerî-siyasi payı %43'ten %35'e. (c) Yoğunluk grafiği (yıl başına madde) yönetim paneline.
- **Etki** yüksek · **Maliyet** büyük.

## T8. Tarih alanında uydurma gün riski: gün alanı yalnız yıl diyor, `t` ise belirli gün taşıyor
- **Gözlem.** Çekirdekte `gun` alanı yalnız yıl (ya da "dolayı") derken `t`'si 01-01 olmayan **181 madde**; bunların **171'inde `kesinlik`
  alanı boş.** Örnekler: m-009314 Şeyh Bedreddin `t=1416-05-01`, `gun:"1416"`; m-008511 Ankara'nın alınışı `t=1354-08-01`, `gun:"1354"`;
  m-008843 `t=1385-09-01`, `gun:"1385"`; m-008950 `t=1392-11-01`, `gun:"1392"`; m-008695 `t=1372-06-01`, `gun:"1372 dolayı"`;
  m-017066 `t=1915-06-10`, `gun:"1915 (yalnız yıl biliniyor)"`. CLAUDE.md: "Gün yoksa YYYY-01-01"; haritanın o güne gitmesi için
  istisna "sınıra bağlıysa notla kalır" — m-017066 notu `ic_not_ham_gun`'da, yani kullanıcıya gösterilmiyor; kullanıcı yalnız "(yalnız
  yıl biliniyor)" etiketini görüyor. m-009314'te etiket bile yok. Ayrıca `kesinlik` alanı: 5.193 maddenin 2.408'inde boş.
- **Neden önemli.** Sitenin vaadi "gün hassasiyeti". Haritada Bedreddin'i 1 Mayıs'a, Ankara'yı 1 Ağustos'a bağlamak ve bunu sessiz
  bırakmak, tarihçi gözünde sahte kesinlik. (Bu, T1-T6'daki içerik sorunlarından farklı bir "ölçü" sorunu.)
- **Öneri.** Bu 171 maddeye `kesinlik:"yil"` (ya da `"ay"`) ve `gun`a "(harita ayın 1'inde gösterir)" ibaresi; `kesinlikliYazi`
  (app.js:79) bunu zaten okuyor — veri girişi eksik. m-009314: kaynağa göre yaz-yıl iki aşamalı olay (Börklüce/Torlak yazı, Bedreddin'in
  idamı sonbahar-kış 1416) iki madde.
- **Etki** orta-yüksek · **Maliyet** orta (171 madde, betik + kaynak kontrolü).

## T9. Anakronizm: kaba ve çoğu savunulabilir; birkaç yerde yanıltıcı
- **Gözlem.** Çekirdekte 1923 öncesi "Türkiye": 13 madde; çoğu geriye dönük anlatım ("bugünkü Türkiye–İran sınırı", m-012393/012384)
  → savunulabilir. Sorunlu: m-014265 ve m-015004 "**Türkiye'de** modern mühendislik/tıp eğitiminin kökü" (1795, 1827 — o dönemde
  Osmanlı; "Türkiye'de" bir bölge adı gibi kullanılmış). "Yunanistan" 1830 öncesi 4 madde: m-012855 (1684) "Yunanistan içlerine" coğrafi
  anakronizm; "Arnavutluk" 1912 öncesi 14 madde (m-010070 "İstanbul Antlaşması — Arnavutluk ve İşkodra": bölge adı). "Sırbistan" 1815 öncesi 18,
  "Bulgaristan" 1878 öncesi 7 (m-008960, 1393: "Tırnova'nın düşüşü — Bulgaristan'ın ilhakı": ortaçağ Bulgar devleti anlamında, ama "Bulgaristan"
  adıyla). "Suriye", "Irak", "Filistin", "Lübnan" 1920 öncesi 30/29/13/7 madde — Osmanlı idarî birimleri (Şam/Halep/Bağdat/Basra eyaleti)
  yerine modern devlet adı. "Sırp Krallığı" 1389 (T1). Sitenin Kürdistan kullanımı 1 madde (m-011265, 1554: tarihî "Kürdistan eyaleti" için
  makul).
- **Neden önemli.** Okuyucu coğrafyayı bugünkü haritaya yapıştırır; "Osmanlı Suriye'si" gibi kalıplar siyasi iddia taşır.
- **Öneri.** Yazım kuralı: yer adı ilk geçişte dönemin idarî adı + parantezde bugünkü ülke ("Şam Eyaleti (bugünkü Suriye)"). Betikle
  1923 öncesi `Türkiye|Yunanistan|Bulgaristan|Arnavutluk|Suriye|Irak|Filistin` taraması CI'a eklensin; "bugün" ibareli cümleler
  beyaz listede.
- **Etki** düşük-orta · **Maliyet** küçük.

## T10. Yorum dengesi: ilk/tek/en cümleleri ve Osmanlı-merkezli gerekçe
- **Gözlem.** Çekirdek metinlerde "ilk", "tek", "en ağır": m-008898 "savaş meydanında ölen **tek** Osmanlı padişahıdır";
  m-013887 "**İlk kez** halkı Müslüman bir toprak Osmanlı hâkimiyetinden çıkarılıyordu"; m-013049 "**ilk kez** bu ölçekte toprak, masa
  başında"; m-012828 "büyük gerilemenin başlangıç anı olarak bu bozgun gösterilir" (gerileme paradigması, Genç Osmanlı tarihçiliği
  tarafından bırakıldı; karşı-anlatı ayrıca yok); m-009615 Varna: "Szeged antlaşmasını **bozarak** … Haçlı ordusu" (Macar tarafı
  Papa'nın yemin çözmesini ve Osmanlı'nın önceki ihlalini anlatır; Osmanlı kaynakları ihlali Macarlara yükler — iki taraf tek cümlede
  tek hükümle). m-013419 Patrona: "Lâle Devri sona erdi" (dönemlendirme Ahmed Refik'in etiketi). m-017050 Çanakkale "zafer … yaklaşık
  çeyrek milyon şehit ve kayıp" (yalnız Osmanlı kaybı; İtilaf kaybı yok). m-017741 başlık: "dayatılan barıştan **eşit barışa**" —
  değerlendirme başlıkta; Lozan'da kapitülasyonların kalkması kadar mübadele, Musul, azınlıklar ve Boğazlar rejimi de var.
- **Neden önemli.** "İlk/tek/en" iddiası çürütülebilir; bir tane istisna sitenin güvenini gölgeler. Başlıkta değer yargısı eğitim
  sitesine uymaz.
- **Öneri.** "İlk/tek/en/kesin" içeren cümleler için betik taraması (çekirdekte ~hundreds olabilir; sayı ölçülmedi) + "TDV'ye göre"
  atfı zorunluluğu. Başlıklar nötr; yorum ilk cümlede `kesinlik:"yorum"` ile.
- **Etki** orta · **Maliyet** orta.

## T11. Padişah künyeleri: yapı iyi (övgü/yergi/tartışma/tarihçiler), içerik eşitsiz
- **Gözlem (5 örnek, `padisahlar.js`).**
  1. `murad1`: `yergi` boş (bkz. T6); `skandal` "kardeş katlinin **ilk örneği**"; `ovgu` yalnızca "Osmanlı kaynakları … anar".
  2. `mehmed2` (2 kayıt): iyi — "karındaşlarını nizâm-ı âlem için katletmek câizdir" kanunnâme cümlesi, ölüm sebebi için "zehirlenme
     iddiası belgeyle desteklenmez", gayrimüslim cemaat politikası "hoşgörü mü denetim mi" tartışması; ikinci saltanat ayrı kayıt.
  3. `abdulhamid2`: `yergi` katliamları yumuşatıyor (T2); `tartisma` "Kızıl Sultan" etiketini TDV dışı diye ayırıyor — çok iyi; ama
     "modern araştırmalar … denge ustalığı" cümlesi kaynaksız genelleme.
  4. `mehmed6` (Vahideddin): iki tarafı da veriyor ("işbirlikçi mi, gerçekçi mi"); `olum_sebep:"doğal"` yeterince ayrıntılı değil
     (Sanremo, 1926 kalp). Kaynak yalnız `TDV: mehmed-vi`.
  5. `fetret` ve `hilafet` kayıtları (`ozel:true`): kaynak yok, künye yok (SITE-DENETIM #4). `hilafet.to="1923-11"` yanlış (T6.4).
  Genel: `murad2`/`mehmed2`/`mustafa1` ikişer kayıt (çift saltanat doğru; benzersiz `id` olmaması arayüzde
  karışabilir — SITE-DENETIM #1'de zaten kaydı var).
  `yergi` alanı 41 künyenin 2'sinde "aktarılmaz" (`orhan`, `murad1`) — erken dönem kaynak yoksunluğu, olumsuz yargı yokluğu olarak sunulmuş.
- **Neden önemli.** "Kaynakta yok" ≠ "olumsuzluk yok". Yapı, tarihçilik sorusunu doğru soruyor (klasik anlatı ↔ modern araştırma), cevaplar
  eşit kalitede değil.
- **Öneri.** Alan sözlüğünde "boş" için üç durum: `yok-kaynakta` / `bulunamadı` / `taranmadı`; `tarihciler` cümlelerine en az bir yazar adı.
- **Etki** orta · **Maliyet** küçük-orta.

## T12. Kronoloji–harita ilişkisi: kavramsal olarak doğru kurulmuş ama "sınır" kavramı 14-16. yy için dikkatle okunmalı
- **Gözlem.** Doğru yönler: `d:` (hükümranlık) ile `v:` (tâbi, `himaye:true` üçüncü kademe; VERI-YAPISI "himaye" bölümü, Mohaç sonrası Macaristan
  Zapolya örneği) ayrımı; lejantta hukukî/fiilî; aşiret/konfederasyon için "sınırı yok"; "veri yok" = "bilmiyoruz". Zayıf yönler (kavramsal):
  (i) **Petek motoru** (CLAUDE.md: "noktası olmayan bölge en yakın peteğe emilir ve onun sahibiyle boyanır") — Voronoi bölgeleme, sınırı
  devlet alanı olarak lineer varsayar; 14-16. yy'da Osmanlı'nın uç beyleri, yarı-bağımsız Kürt emirlikleri (Çaldıran sonrası Bitlisî düzeni —
  T5), Eflak-Boğdan haraç düzeni, Hicaz/Yemen'de pay-yetki, göçebe konfederasyonlar "alan egemenliği" değil "kişisel/bağlılık egemenliği"
  idi. Peteğe emilme, egemenlik iddiasının sessizce haritaya yazılması demek; CLAUDE.md'nin kendi hükmü ("Beyansız yaklaşıklık beyanlı
  boşluktan kötüdür") tam bu noktada. (ii) `m-007851` 1299'da "Osmanlı" diye boyanan alan: Söğüt-Domaniç çevresinde birkaç yüz kilometrekarelik uç;
  haritada devlet gibi görünür. (iii) Tâbi/himaye/vassal terimleri tek paradigmaya sıkışmış: Kırım Hanlığı (1475-1774 Osmanlı himayesi, ama
  han seçimi ve askerî yükümlülük), Dubrovnik (haraç + tam iç özerklik), Mısır 1841 sonrası (irsî valilik) aynı "tâbi" kademesinde mi? Ölçülmedi.
- **Neden önemli.** Kronoloji maddesi ("katıldı") ile haritanın dokusu aynı kavramı iki farklı kesinlikte anlatıyorsa, "birbirini doğrulama"
  vaadi görsel olarak şişirilmiş olur.
- **Öneri.** Peteğe emilen alanlar için ayrı "kontrol yoğunluğu" görseli (taramalı/yarı saydam) ve lejant açıklaması; 14-16. yy için
  "uç/serhad kuşağı" ayrı tür; `himaye` altında üç alt sınıf (haraçgüzar / himaye / irsî vali) ve her devlet için `iliski_turu` künye alanı.
  Bu bir veri yaması değil kavram kararı; ders kurulu kararı olmadan uygulanmasın.
- **Etki** yüksek · **Maliyet** büyük.

## T13. Okuyucuya Osmanlı iç çeşitliliği: azınlık, kadın, köylü, nüfus
- **Gözlem.** `ekokuma_kadin` ve `ekokuma_toplum` dosyaları var; ama çekirdek kronolojide Rum Ortodoks patrikliği, Yahudi cemaati, Aleviler/Kızılbaşlar,
  Kürtler, Araplar için ayrı madde yok denecek kadar az (taramada "Patrik/Süryani/Rum Ortodoks" 2 sonuç: İpek ve Bulgar Eksarhlığı).
  `muhacir` 1 madde (m-015663); mübadele yalnız Lozan/Sevr karşılaştırmasının içinde (m-017740/017741). Kürt/Dersim/Şeyh Said 1923 sonrası olduğu
  için kapsam dışı olabilir; ama "Kürt beylikleri 1514-1847" için tek madde (m-010562 içinde cümle).
- **Neden önemli.** Çok-etnikli bir imparatorlukta bu grupların kronolojide görünmemesi, Osmanlı'yı "padişah + savaş + devlet adamı"
  zincirine indirger.
- **Öneri.** Çekirdek kronolojiye "kimin tarihi?" etiketi (millet sistemi, tımar köylüsü, kadın, göçmen) ve her yüzyıl için en az 5 madde hedefi.
- **Etki** yüksek · **Maliyet** büyük (T7 ile birleşir).

---

# BÖLÜM 2 — AKADEMİSYEN

## A1. Kaynak gösterimi: kullanıcı yalnız "bir TDV maddesine bağlantı" görüyor; sayfa, yazar, cilt, erişim tarihi yok
- **Gözlem.** `m/1299-01-osmanli-beyliginin-kurulusu.html` Kaynakça bölümü: "**TDV İslâm Ansiklopedisi, «osman-i»**" + `islamansiklopedisi.org.tr/osman-i`
  bağı. Madde adı yerine **URL slug'ı** (`osman-i`) metin olarak gösteriliyor; yazar (İnalcık), cilt, yıl, sayfa yok. `app.js:20723-20727`: slug kalıbı
  doğrudan metne yazılıyor. Sayısal: kronoloji maddelerinde (`ic`) `kaynak` biçimi — yalın slug 1.189, serbest metin 212 uzun + 144 kısa,
  URL içeren 91 (toplam 1.636). Ek okuma (1.094): sayfa/cilt belirteci içeren **183 (%17)**, URL'li 55. Statik sayfalarda (14.829) sayfa-benzeri
  belirteç içeren 1.445 (%9,7; kaba regex), erişim tarihi içeren 5. Doğrulanabilirlik: TDV madde bağı **madde düzeyinde** (bir TDV maddesi
  20+ sayfa olabilir); kullanıcı iddianın hangi cümlede olduğunu bulamaz. Sitenin kendi `ek okuma` kartlarında bazen mükemmel örnek var:
  `savas-korfu-1716` "TDV: korfu (İdris Bostan)"; `bakis-ermeni` "Zolyan–Zakaryan 2008, 11-32 (s. 19-25)" — yani kalite tavanı kullanıcıya
  zaten açık, tabanı değil.
- **Neden önemli.** "Akademik başvuru kaynağı" (`app.js` 9740 yorumu) iddiası. Öğrenci slug'ı kaynakçaya yazamaz; öğretmen doğrulayamaz.
- **Öneri.** Tek, normalize atıf biçimi: `Yazar, "Madde adı", TDV İA, cilt, yer yıl, s. x-y, URL (erişim: tarih)`. Veri girişinde `kaynak`
  alanını yapılandırılmış nesne (`{tur:'tdv', slug, madde, yazar, cilt, yil, sayfa}`) yap; slug'dan madde başlığı ve yazar bilgisini
  TDV'den bir kez toplu çek (ağ gerekir) ve `data/kaynak_kunye.js` tablosuna yaz. Gösterimde slug yerine madde adı.
- **Etki** yüksek · **Maliyet** orta-büyük (tablo kurulumu orta; yeni maddeler için kural).

## A2. Kaynakça gösteriminde yapısal hatalar (kullanıcıya görünen)
- **Gözlem (statik sayfalar, `m/*.html`, ölçüm bu oturumda).** (i) Ham eğik tırnak `\`…\`` kodu kaynakça satırında: **1.362 sayfa**
  (`m/1389-06-15-i-kosova-savasi-sirp-kralligi-osmanli-tabiiyetine-girdi.html`: "TDV `kosova`: '…'"). (ii) Köşeli parantezli not `;` ile
  **iki `<li>`'ye bölünmüş**: "[yalnız yıl teyitli" / "gün teyitsiz]" — **69 sayfa** (`m/1389-06-15-i-kosova-savasina-katilim-balkan-ittifakinin-cokusu.html`,
  `m/1284-belgrad-ve-macva-macar-kralinca-dragutine-verildi.html`). Kök neden: `kaynakcaParcala` (`app.js:20725`) `\s*;\s+` ile bölüyor;
  statik üretici aynı düzenli ifadeyi kullanıyor görünüyor (çıktı aynı). (iii) Yalın "**el-kitabi**" satırı: **338 sayfa** — bir kod adı kaynak gibi
  duruyor. (iv) Kaynakçada "Vikipedi" geçen **161 sayfa** (`m/1051-07-05-benevento-…`: "Pandulf III of Benevento (Vikipedi, yalnız ikincil
  teyit)").
- **Neden önemli.** Biçimsel hata, güvenilirlik algısını öldürür; "el-kitabi" tek kelimesi okuyucuya hiçbir şey söylemez.
- **Öneri.** Ayırıcıyı yalnız `·` yap; `;` köşeli parantez içinde ise bölme; ham `\`` karakterini üretimde `«»` ile değiştir; kod adlarını ("el-kitabi")
  sınıf adına çevir veya gizle ("Genel el kitabı, ayrıntı: …"). Dört düzeltme tek betik; 1.400+ sayfa yeniden üretilir.
- **Etki** orta-yüksek · **Maliyet** küçük.

## A3. Belirsizlik kullanıcıya nasıl anlatılıyor? Olumlu çekirdek, gizlenen en değerli bilgi
- **Gözlem.** Olumlu: `gun` metni "1299 (gelenekselleşmiş tarih)", "1526 (yalnız yıl biliniyor)", "820 başları (1417)", hicrî çift tarih, `kesinlik` →
  `kesinlikliYazi` (`app.js:79`). Sorun: **`ic_not*` alanları arayüze hiç basılmıyor** (`app.js:14618-14627`); çekirdekte 724/1.636 maddede (%44) var. En
  değerli akademik bilgi orada: m-014990 Vak'a-i Hayriyye `gun:"15 Haziran 1826"`, `ic_not_gun`: "KAYNAKLAR ÜÇ AYRI GÜN VERİYOR … TDV `vaka-i-hayriyye` 17
  Haziran · TDV `yenicer1` …" — kullanıcı tek, kendinden emin bir gün görüyor; çelişki yalnız geliştirici notunda. m-017741: TBMM Lozan onayı çelişkisi (2 vs 23
  Ağustos 1923), `padisahlar.osman1.ic_not_*` (1297/1299/1302), m-009096 vb. Ayrıca "beyanlı yaklaşıklık" CLAUDE.md'de güçlü bir kavram; kullanıcı arayüzünde bu
  adla görünmüyor (lejantta "veri yok"/"belirsiz sınır" var, "yaklaşıklık" yok). Statik `m/` sayfalarında `kesinlik`, `güven damgası` ve `ic_not` yok:
  m-007851 sayfası güven rozeti taşımıyor (rozet yalnız uygulamada).
- **Neden önemli.** Akademik dürüstlük: kaynaklar çelişirken hüküm vermek, hükmü gizleyerek vermek demek. Sitenin en iyi yanı (çelişki ayıklama) gösterilmeden kalıyor.
- **Öneri.** `ic_not_gun`, `ic_not_d` içinden "çelişki/ÇELİŞKİ" etiketli olanları "ℹ Tarih notu" olarak göster (açılır satır); statik sayfalara aynı bölüm ve güven
  rozeti (✅/🔵/⚪). Önce `ic_not` içinde `ÇELİŞKİ` geçen kayıtları ölç (betik) — bu oturumda sayılmadı.
- **Etki** yüksek · **Maliyet** orta.

## A4. Kalıcı bağlantı ve "bu siteyi nasıl kaynak gösteririm": yok
- **Gözlem.** Statik madde sayfaları iyi (`/m/<yıl>-<başlık>.html`, `canonical`, `hreflang`, JSON-LD BreadcrumbList). Ama: (i) **başlıktan türetilmiş slug** —
  başlık düzeltilince bağlantı ölür (T1-T5 önerileri bunu tetikler; yönlendirme yok); kararlı `kimlik` (m-007851) URL'de **yok**. (ii) Uygulama bağı
  `?madde=OLAYLAR%3A1299-01%3A0&gun=…` (`app.js:9755`: "dizi adı:t:aynı t'nin sırası") — dizi sırasına bağlı, araya madde girince başka maddeye gider. (iii) Sayfalarda
  **sürüm/tarih yok**; "Yayın sürümü (git commit sayacı)" yalnız uygulamada (`index.html:302`). (iv) `LICENSE`, `CITATION.cff`, "Hakkında", "Nasıl atıf yaparım" yok;
  `README.md` bayat ("84 olaylık kronoloji", "36 padişah", "Osmanlı 1281–1923" — oysa 5.193 madde, 41 künye). Ad/etki: README "Tarih Atlası", CLAUDE.md "Osmanlı Tarih Atlası",
  sayfalar "KRONOATLAS", canonical `kronoatlas.com`, yayın GitHub Pages. Lisans yoksa hukuken "tüm hakları saklı" — öğretmen materyali yeniden kullanamaz; veri lisansı
  (CC-BY? TDV telifi) belirtilmemiş.
- **Neden önemli.** "Akademik başvuru kaynağı" olabilmek için kararlı kimlik + sürüm + öneri atıf biçimi şart.
- **Öneri.** (a) URL'ye `kimlik`: `/m/m-007851.html` (eski slug yönlendirme). (b) `?madde=m-007851`. (c) Her sayfa altına: "Atıf: *KRONOATLAS*, 'Osmanlı
  Beyliği'nin kuruluşu' (m-007851), sürüm r198846002, erişim 8 Aralık 2026, https://…/m/m-007851.html" ve BibTeX/CSL düğmesi. (d) `CITATION.cff`, `LICENSE`
  (kod MIT, veri CC-BY-SA gibi — hukukî karar Emre'nin). (e) "Hakkında" sayfası: ekip, yöntem, kapsam, sürüm geçmişi. (f) Tek ad.
- **Etki** yüksek · **Maliyet** orta.

## A5. Pedagojik değer: hedef kitle belirsiz, seviye dalgalı, öğretmen araçları yok
- **Gözlem.** Sitenin cümlesi "eğitim amaçlı" ama hedef kitle yazılı değil. Çekirdek metinler lise düzeyinde ("Hayırlı olay anlamındaki adıyla", Vak'a-i Hayriyye); tartışma/karşı-anlatı kartları lisans-ileri (`bakis-ermeni`, `karsi-kosova-1389`: Ruvarac–Kovačević, Djokić, Vuk Karadžić; medyan 400 sözcük);
  `kimdir-ahmed-cevdet-pasa` gibi kartlar hicrî-miladî çift tarihle ("1239'da (1823)") genel okur düzeyi; `magazin` (63), `sok-haberler` (4) tür etiketleri
  ("Tahttan inen II. Bayezid'in şüpheli ölümü") lise/genel. Ek okuma medyan uzunluk: sebep-sonuç 109 sözcük, antlaşma 195, tartışma 271, karşı-anlatı 400, mimari 344. İyi
  pedagojik kancalar var (`kisa` alanı soru olarak: "Cizye dört asır sürdü; onu kaldıran şey bir savaş ya da fetih değildi — peki neydi?"). Yok olanlar: öğrenme çıktısı,
  zorluk düzeyi etiketi, ön bilgi, terim sözlüğü ("tımar", "sipahi", "kul", "muaf") — `ekokuma_*` kartları terimi cümle içinde açıklıyor ama ayrı sözlük yok; ders planı, çalışma
  yaprağı, sınıf etkinliği, MEB/üniversite programı eşlemesi; öğretmen için "bu haftanın etkinliği" ya da sorgu önerisi; yazdırılabilir görünüm; erişilebilirlik (SITE-DENETIM:
  dokunma hedefi/okuyucu ölçülmedi). `dersler/` klasörü **geliştirici derslerini** içeriyor, öğretmeni değil.
- **Neden önemli.** "Eğitim amaçlı" bir sitede hedef kitle yazılı değilse içerik dengesi (kronoloji maddesi lise, karşı-anlatı lisans-ileri) tutarsız.
- **Öneri.** (1) Hedef kitleyi yazılı karar yap: **birincil lise son/üniversite ilk yıl; ikincil öğretmen**. (2) Her ek okuma kartına `seviye: temel | orta | ileri`
  ve "ön bilgi" satırı. (3) Küçük "Öğretmen odası" bölümü: 10 hazır etkinlik (örn. "Aynı olay, üç anlatı: Kosova 1389", "Sevr ve Lozan haritalarını karşılaştır", "Fetih mi işgal mi? Sözcük
  seçimi"; sitenin mevcut `karsi-anlati` kartlarından kolayca çıkar), her biri çalışma yaprağı + kaynak okuma listesi + değerlendirme ölçütü. (4) Terim sözlüğü (100 terim).
  (5) Yüzyıl başına "öğrenme çıktısı" önerisi.
- **Etki** yüksek · **Maliyet** orta-büyük.

## A6. Ek okumaların öğreticiliği: iyi çekirdek, kaynak tabanı dar
- **Gözlem.** 1.094 ek okuma kartının kaynak alanında TDV/İSAM ağırlıklı; `yalnız TDV (kısa)` kaynak alanı 229 kart; Vikipedi 1; sayfa belirteci 183. CLAUDE.md'nin
  kaynak sırası (İSAM → TTK → DergiPark → YÖK tez → Tarih Vakfı → yabancı akademik) kartların büyük bölümünde fiilen kullanılmıyor; `magazin`/`sok-haberler` kartlarında
  "Standart tarih anlatısına göre (TDV bu ayrıntıyı vermiyor)" dürüst ama zayıf: `dunya7-istanbulun-buyuk-yanginlari` kaynak alanı "Kâtib Çelebi'nin 'beşte bir' rakamı …
  TDV'de yok — akademik/tarihçilik kaynağıyla (çapraz kontrol edilmiş …" diye yarım kalıyor. 13 ek okumada `olay` bağı yok (haritaya bağlanmayan kart).
- **Neden önemli.** "TDV'de durma" kuralı (CLAUDE.md, 18 Ekim 2026) en zayıf yerde: yalnız yıl ya da yer adı veren TDV maddesiyle gün/olay iddiası kuruluyor.
- **Öneri.** `yalnız TDV` kartları için ikinci kaynak hedefi (önce `tartisma` + `karsi-anlati` + `sebep-sonuc`); kaynak alanı kesik kartlar (yukarıdaki örnek) için betik denetimi; `olay` bağı
  olmayan 13 karta bağ.
- **Etki** orta · **Maliyet** orta-büyük.

## A7. "Metinler kaynaklıdır": her statik sayfanın altbilgisi sitenin kendi ölçümüne uymuyor
- **Gözlem.** Her `m/*.html` altbilgisi: "**Metinler kaynaklıdır**; harita, kronoloji ile birbirini doğrular." SITE-DENETIM-1208 (yeniden ölçülmedi): künye kronolojisinde
  13.443 maddenin **1.888'i (%14) kaynaksız, 1.147'si yalnız Vikipedi, 1.458'i "güvensiz damgalı"**; devlet künyesinde 17 yalnız Vikipedi; kronoloji dosyalarında 30 yalnız Vikipedi,
  2.343 sınıflanmamış. Sitenin kendi politikası (`data/kaynak_guven.js:47,53`): "**Vikipedi tek dayanak olamaz**", "Teyitsiz C sitede KULLANILMAZ"; uygulama
  rozeti 🔴 "teyit edilene kadar kullanılmaz" diyor — ama bu maddeler **gösteriliyor** (kullanılıyor). Bu bir yayın etiği çelişkisi: kural yazılı, ihlali kapı dışında
  tutulmuyor. Roma denetiminde (ROMA-DENETIM-1208) yeni dalda boş/yalnız-Vikipedi 0 — yani yeni içerik standardı daha sıkı; eski içeriğin borcu kalıyor.
  `livius.org` (14), `clio.fr` (6) kişisel/eğitim siteleri olarak not edilmiş. Kaynak olarak `Wikisource/BYU`
  (m-017741 `kaynak`: "Lozan ham metni Wikisource/BYU") — politikanın kendisi "Wikisource kaynak değil, yoldur" diyor (kaynak_guven.js:47).
- **Neden önemli.** Akademik yayın etiğinde "tek ikincil derleme (Vikipedi) üzerine metin üretmek" izin verilebilir, "kaynaklıdır" diye **etiketlemek** verilemez. Etiket hem hata
  hem aldatma riskidir; yayın sorumlusu açısından en ciddi etik kalem. Üretici cümlesi ("detay metinleri kendi özetimiz", `olaylar.js` başlığı) doğru; ama özetin dayandığı kaynak
  Vikipedi ise "özet" kaynağın kendisi değil, ikincil bir kopya zincirinin özetidir.
- **Öneri.** (a) Altbilgiyi değiştir: "Metinler TDV ve akademik kaynaklara dayanır; her maddenin altında güven rozeti ve kaynakçası vardır." (b) **Yayın eşiği**: yalnız-Vikipedi,
  kaynaksız ve güvensiz damgalı künye maddeleri arayüzde "taslak/teyit bekliyor" bayrağıyla (gri) ve statik sayfada `noindex`; arama motorlarına gitmesin. (c) Öncelik sırası:
  önce Osmanlı çekirdeği ve komşu ülkeler (SITE-DENETIM'e göre çekirdek temiz), sonra Bizans (400 madde, 1888 boş kaynağın büyük kısmı `bizans#*`), Pskov, Tver.
- **Etki** yüksek · **Maliyet** (a)(b) küçük; (c) büyük.

## A8. Yapay zekâ üretimi içerik: kullanıcıya beyan yok, kural kendi içeriğine uygulanmıyor
- **Gözlem.** Depo oturumları Claude Code ile yürütülüyor (CLAUDE.md, commit satırları); CLAUDE.md "YZ metni" kaynak olarak yasak. `index.html` ve statik sayfalarda "yapay zekâ"
  geçen satır **0** (`grep`, kullanıcıya görünür metinde bulunamadı); `README.md` de yazmıyor. `ic_not` içinde `UYGULA-KRONOLOJI-0930`, `UMIT-W4-DALGA3-1006` gibi oturum etiketleri
  üretim izini veriyor ama arayüze çıkmıyor. Metinler TDV cümlelerinin yakın yeniden yazımı: m-007900 `d`: "TDV Osman I maddesi: Osman Bey 27 Temmuz 1302'de Bapheus'ta …".
- **Neden önemli.** (i) Akademik yayın etiği: üretken YZ kullanımının beyanı derginin/kurumun asgari beklentisidir; kullanıcı hangi metnin insan hakem kontrolünden geçtiğini bilmeli.
  (ii) TDV İA telifli; "kendi özetimiz" cümlesi koruma sağlamaz — yakın paraphrase ve kaynak gösterimi dengesi hukuk danışmanlığı ister (burada hüküm vermiyorum, ölçemedim).
- **Öneri.** "Hakkında" sayfasına: üretim yöntemi (YZ destekli taslak + kaynak doğrulama), hangi maddeler insan tarafından gözden geçirildi (rozet: "gözden geçirildi: <yıl>"), hata
  bildirme yolu (zaten var: post-it). TDV kullanım izni için TDV ile yazışma kaydı ya da "kısa alıntı + bağ" politikası.
- **Etki** yüksek (itibar/etik) · **Maliyet** küçük (beyan) / orta (gözden geçirme rozeti).

## A9. Statik "Yüzyıllar" dizini: iyi fikir, ama okuyucu için yönlendirme eksik
- **Gözlem.** `tarih/15.html`: "15. yüzyıl kronolojisi: 1267 tarihli, kaynaklı madde" meta açıklaması; sayfa yalnız yıl + başlık listesi (1.267 madde, tek uzun liste;
  Osmanlı/dünya ayrımı yok; çekirdek 181 madde bir binin içinde kaybolur). "kaynaklı madde" ifadesi A7 ile aynı sorun. Arama motoru görünürlüğü: 14.829 sayfa + sitemap; ama
  `noindex` olması gereken taslak içerik (A7) ayrıştırılmamış.
- **Öneri.** Yüzyıl sayfalarını "Osmanlı / Komşu / Dünya" filtreli yap; kaynaklı sayısı yerine "güvenilir kaynaklı: X, ikincil: Y, taslak: Z" göster.
- **Etki** orta · **Maliyet** küçük.

---

## En önemli 5 iş

1. **A7 + A8 — "Metinler kaynaklıdır" beyanını düzelt ve YZ/yöntem beyanı ekle; yalnız-Vikipedi/kaynaksız künye maddelerini "taslak" işaretle, `noindex` yap.** (etki yüksek, maliyet küçük)
2. **T2 — 1915 ve komşu olaylar (1894-96, 1909 Adana, 24 Nisan 1915, Van, Divan-ı Harb) ile `abdulhamid2.yergi` yeniden yazımı; "tartışmalı" kelimesi yerine tarafların adlandırması ve iki taraftan hakemli kaynak.** (yüksek, orta)
3. **A3 + T8 — `ic_not` içindeki "kaynaklar çelişiyor" notlarını kullanıcıya göster ("Tarih notu") ve 171 maddede `kesinlik` alanını doldur.** Haritanın "gün hassasiyeti" vaadini dürüstleştirir. (yüksek, orta)
4. **A1 + A2 + A4 — Atıf altyapısı: slug yerine madde adı/yazar/cilt/sayfa; kaynakça biçim hatalarını (1.362 / 69 / 338 sayfa) düzelt; kararlı `kimlik` URL'si; sürüm + "bu sayfaya nasıl atıf yapılır" bloğu; `LICENSE` ve `CITATION.cff`.** (yüksek, orta)
5. **T1 + T3 + T4 + T5 — Çekirdek maddelerin dili: Kosova/Çaldıran/kuruluş maddelerini kaynak anlaşmazlığıyla yeniden yaz, "fetih/işgal" ve "ilk/tek/en" için yazım kuralı, karşı-anlatı kartlarına maddeden bağ.** (orta-yüksek, küçük-orta)

Sonraki dilim: T7 (zayıf yüzyıllar, toplumsal/ekonomik denge), T12 (petek ve egemenlik kavramı), A5 (hedef kitle, öğretmen odası).

## Ölçülemeyen

- **TDV'ye karşı doğruluk:** 27 çekirdek maddenin tarih/ayrıntı doğruluğu TDV metniyle yeniden karşılaştırılmadı (ağ yok); T1-T6 hükümleri sitenin kendi çelişkilerine ve genel
  tarih yazımına dayanır. Murad I'in tahta çıkış ayı (Mart 1362), Mohaç/Preveze günleri, Vaka-i Hayriyye günü doğrulanmadı.
- **Harita yanı:** Petek motorunun gerçek çıktısı (hangi alanın hangi tarihte hangi devlete boyandığı, Çaldıran 1514'te Diyarbakır'ın rengi) çalıştırılıp görülmedi; T5/T12 maddenin
  yazısından ve belgelerden çıkarım. "Himaye" kademesinin Kırım/Dubrovnik/Mısır için doğru kullanılıp kullanılmadığı ölçülmedi.
- **"İlk/tek/en" cümlelerinin sayısı** ölçülmedi (yalnız örnek). **`ic_not` içinde "ÇELİŞKİ" geçen kayıt sayısı** ölçülmedi (A3 öneri adımı).
- **Bölge dağılımı** yalnız `yer` + başlık anahtar sözcüğüne dayanır; kaba (örtüşür). Madde başına gerçek `devlet`/`eyalet` alanı çekirdekte yok.
- **Ekokuma kartlarının tamamı** okunmadı; 1.094 kartın yalnız yapı-sayımı ve ~12 örneği. Sayfa belirteci regex'i kaba (1.445 statik sayfa, 183 ek okuma).
- **Statik sayfa kaynakçası** yalnız `m/` altında tarandı; İngilizce (`en/m/`) ve çeviri sayfalarında aynı hataların oranı bilinmiyor.
- **Erişilebilirlik, mobil, yük süresi** SITE-DENETIM kapsamında; bu rapor tekrar etmedi.
- **Hukukî:** TDV telifi, veri lisansı ve KVKK/GDPR (post-it girdileri GitHub Issues'ta) hakkında hüküm verilmedi.
- **Tavan:** Bu rapor tek oturumda, tek eleştirmen gözüyle yazıldı; ikinci bir tarihçinin (özellikle 1915 ve Kosova için karşı taraf kaynaklarına hâkim) bağımsız okuması şart.
