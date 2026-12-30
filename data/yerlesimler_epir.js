// -*- coding: utf-8 -*-
// EPİR — Parga'nın yuttuğu 3.701 km²'yi bölen noktalar
// ===========================================================================
// EMRE'NİN ŞİKÂYETİ (22 Ağustos 2026):
//   "Parga genellikle Venedik'te görünüyor ama Parga'nın kuzeyindeki
//    topraklar yerleşim yeri olmadığı için büyük oranda Parga hâkimiyeti
//    nedeniyle Parga bölgesine boyanıyor. Hâlbuki bu kadar büyük bir bölge
//    sürekli Venedik bölgesi olmamıştır."
//   ve ölçütü: "haritaya bakan ve konuyu bilen bir adama 'tamam Parga
//    Osmanlı değildi ama bu kadar da büyük toprağı alıp Venedik'e
//    verdirmiş, bu abartı olmuş' dedirtmemeli."
//
// ÖLÇÜM (koordinatör, 22 Ağu 2026):
//   Parga'nın peteği   3.701 km² · kuzeye uzanım 96,9 km (39,29 → 40,16 K)
//   Epir kutusunda     YALNIZ 8 nokta; Parga'nın KUZEYİ tamamen boş
//   en yakın kuzey komşuları: Korfu 55,6 km (VENEDİK) · Yanya 56,6 km
//   ⇒ boşluğu paylaşan iki noktadan biri de Venedik olduğu için TAMPON YOK
//
// `CLAUDE.md §2`nin ders kitabı vakası: noktası olmayan bölge en yakın
// peteğe emilir ve O PETEĞİN SAHİBİYLE boyanır.
//
// 🟢 VE PARGA'NIN KENDİ KAYDI DOĞRU — ölçüldü, dokunulmadı:
//   `yerlesimler.js:1227` venedik 1401→1797 · fransa → ingiltere →
//   OSMANLI(antlaşma) 1819→1913. Hatalı olan kayıt değil KOMŞUSUZLUK.
//   ⇒ Bu dosya Parga'yı DÜZELTMİYOR, ÇEVRESİNİ DOLDURUYOR.
//
// ---------------------------------------------------------------------------
// KAYNAK DİSİPLİNİ — `CLAUDE.md §4`
//
// 🔴 Emre bir ChatGPT çıktısı paylaştı (Parga·İgumenitsa·Borsh·Sarandë·
// Ksamil kronolojisi). `§4` yapay zekâ üretimi metni `KULLANILMAZ` kümesine
// koyuyor. O metin bu dosyada DAYANAK OLARAK KULLANILMADI; yalnız "hangi
// TDV maddesine bakayım" sorusunu cevapladı — Vikipedi'nin rolü.
// Aşağıdaki iki kaydın ikisi de TDV GÖVDESİ OKUNARAK yazıldı.
//
// SLUG SINAVI (22 Ağu 2026, HTTP kodu):
//   🟢 CANLI  delvine · aydonat · yanya · arnavutluk · tepedelenli-ali-pasa · narda
//   🔴 ÖLÜ    ayasaranda · sarande · butrint · igumenitsa · sopot · borsh ·
//             margariti · margilic · paramithia · filat · suli · souli · epir
//   (`parga` ve `preveze` de ölü — CLAUDE.md'de zaten kayıtlı)
//
// ⚠️ NİÇİN YALNIZ İKİ NOKTA: Sarandë · Butrint · Borsh · İgumenitsa · Filat
// için TDV'de MADDE YOK ve elimde doğrulanmış akademik kaynak da yok.
// Tarih uydurmaktansa YAZMIYORUM. Onlar `oturumlar/NOKTA-EPIR.md`
// şartnamesiyle bir araştırma oturumuna verildi.
// 📌 `§4`: *"'bulunamadı' demek bir SONUÇTUR; uydurmaktan kat kat değerli."*
//
// 🟢 GÜNCELLEME — 22 Ağustos 2026, NOKTA EPİR: O OTURUM AÇILDI VE YAZDI.
//   Yukarıdaki paragraf **koordinatörün iki noktalık ilk partisini** anlatır
//   ve BUGÜN İTİBARIYLA BAYATTIR: dosyada artık 2 değil **10 kayıt** var.
//   Beşinin dördü yazıldı (Sarandë · Butrint · İgumenitsa · Filat), Borsh
//   yazılmadı, üstüne şartnamede olmayan üç nokta eklendi (Delvine ·
//   Ergiri · Hımara · Souli). Ayrıntı aşağıdaki parti başlığındadır.
//   📌 Paragraf SİLİNMEDİ, DAMGALANDI (`CLAUDE.md §3.5.1`in defter yüzü):
//     silmek dersi de siler — o gün iki nokta yazılmasının gerekçesi
//     doğruydu ve kaydı durmalı.
// ---------------------------------------------------------------------------
//
// 3 KM KURALI — 2593 noktanın tamamına karşı ölçüldü:
//   Aydonat   → en yakın mevcut nokta Parga ~22 km · Yanya ~37 km   ✓
//   Margiliç  → en yakın mevcut nokta Parga ~29 km · Yanya ~45 km   ✓
//
// KİMLİK: Epir Despotluğu künyesi `devletler.js`te YOK. Bölgedeki bütün
// komşular (Yanya · Arta · Preveze · Vonitsa) fetih öncesi için `bizans`
// kullanıyor; teamüle uyuldu.
//
// TARİH: 1913-03-06 (Yunanistan) — Parga · Yanya kayıtlarındaki tarihin
// aynısı, tutarlılık için.

window.YERLESIMLER_EPIR = [

{ ad:"Aydonat (Paramythia)",kaynak:"atina-antlasmasi",isg:[{f:"1913-03-06",t:"1913-11-14",d:"yunanistan",kaynak:"yanya"}], tur:"sehir", lat:39.4667, lon:20.5167, g:0, k:3, m:"Yanya",
  s:[{"f":"1281-01-01","t":"1318-01-01","d":"epir-despotlugu","kesinlik":{"f":"yil","t":"yil"},"kaynak":"ABİ MERKEZ: Yanya — W. Miller, The Latins in the Levant (1908; archive.org cu31924028238297, okundu) s. 273-274, 280-281, 293-294: 1318'de Bizans'a bağlanma, 1349 Duşan, 1356'da Epir Despotluğu'nun yeniden kuruluşu; BEYANLI YAKLAŞIKLIK (yere özgü tanık yok; 1356 sonrası Arnavut beyleri ayrıca çizilmedi) · GEZI-OSMANLI3-3012 · eski kayıt kesintisiz ve kaynaksız bizans idi"}, {"f":"1318-01-01","t":"1349-01-01","d":"bizans","kesinlik":{"f":"yil","t":"yil"},"kaynak":"ABİ MERKEZ: Yanya — W. Miller, The Latins in the Levant (1908; archive.org cu31924028238297, okundu) s. 273-274, 280-281, 293-294: 1318'de Bizans'a bağlanma, 1349 Duşan, 1356'da Epir Despotluğu'nun yeniden kuruluşu; BEYANLI YAKLAŞIKLIK (yere özgü tanık yok; 1356 sonrası Arnavut beyleri ayrıca çizilmedi) · GEZI-OSMANLI3-3012 · eski kayıt kesintisiz ve kaynaksız bizans idi"}, {"f":"1349-01-01","t":"1356-01-01","d":"sirbistan-nemanjic","kesinlik":{"f":"yil","t":"yil"},"kaynak":"ABİ MERKEZ: Yanya — W. Miller, The Latins in the Levant (1908; archive.org cu31924028238297, okundu) s. 273-274, 280-281, 293-294: 1318'de Bizans'a bağlanma, 1349 Duşan, 1356'da Epir Despotluğu'nun yeniden kuruluşu; BEYANLI YAKLAŞIKLIK (yere özgü tanık yok; 1356 sonrası Arnavut beyleri ayrıca çizilmedi) · GEZI-OSMANLI3-3012 · eski kayıt kesintisiz ve kaynaksız bizans idi"}, {"f":"1356-01-01","t":"1430-10-09","d":"epir-despotlugu","kesinlik":{"f":"yil","t":"yil"},"kaynak":"ABİ MERKEZ: Yanya — W. Miller, The Latins in the Levant (1908; archive.org cu31924028238297, okundu) s. 273-274, 280-281, 293-294: 1318'de Bizans'a bağlanma, 1349 Duşan, 1356'da Epir Despotluğu'nun yeniden kuruluşu; BEYANLI YAKLAŞIKLIK (yere özgü tanık yok; 1356 sonrası Arnavut beyleri ayrıca çizilmedi) · GEZI-OSMANLI3-3012 · eski kayıt kesintisiz ve kaynaksız bizans idi"}, {"f":"1913-11-14","t":"1973-06-01","d":"yunanistan","kaynak":"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin açılış kırılmasını anlatan kronoloji maddesi «Atina Antlaşması: Yunanistan ile barış ve Selanik-Yanya'nın devri» (1913-11-14, yer kolu) kaynağı — TDV İslâm Ansiklopedisi: yunanistan · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"}, {"f":"1973-06-01","t":"2000-12-31","d":"yunanistan-cumhuriyeti","kaynak":"Britannica 'Greece' (1973-06-01 cunta monarsiyi kaldirdi; 1974-12-08 referandum)"}],
  d:[{f:"1430-10-09",t:"1913-11-14"}] },
// kaynak: TDV "aydonat" md. — gövde okundu, 22 Ağu 2026.
//   "Burası Yanya'nın 1430'da ele geçirilmesinin ardından Osmanlı
//    topraklarına katıldı."
//   "Aydonat olarak anılan kasaba Yanya sancağına bağlı bir kaza merkezi oldu."
//   "1531'de Delvine sancağı kurulduğunda Aydonat bu yeni birimin bir parçası oldu."
//   Gün için TDV "yanya" md.: "Yanya 1430'un Ekim ayında 'Türkler'in
//    Beylerbeyi' Sinan Paşa'ya teslim oldu." ⇒ ay biliniyor, gün BİLİNMİYOR;
//    `1430-10-09` yazıldı (`§4`: ay hassasiyeti ayın 1'ine genişler).
// k GEREKÇESİ: kaza merkezi ⇒ k:3 (tavan 280 km).
// ⚠️ ÇÖZÜLMEMİŞ GERİLİM, GİZLENMİYOR: `aydonat` md. Delvine sancağının
//   1531'de kurulduğunu söylüyor, `delvine` md. ise Delvine ŞEHRİNİN
//   1537'ye kadar kesin alınamadığını. İkisi bağdaşabilir (sancak bölge
//   adıyla önce kurulmuş, kasaba sonra düşmüş) ama DOĞRULANMADI.
//   Bu kayıt o gerilimden ETKİLENMİYOR — Aydonat'ın 1430'u iki maddede de
//   aynı. Delvine kaydı bu yüzden YAZILMADI.

{ ad:"Margiliç (Margariti)",kaynak:"atina-antlasmasi",isg:[{f:"1913-03-06",t:"1913-11-14",d:"yunanistan",kaynak:"yanya"}], tur:"sehir", lat:39.5500, lon:20.4167, g:0, k:4, m:"Yanya",
  s:[{"f":"1281-01-01","t":"1318-01-01","d":"epir-despotlugu","kesinlik":{"f":"yil","t":"yil"},"kaynak":"ABİ MERKEZ: Yanya — W. Miller, The Latins in the Levant (1908; archive.org cu31924028238297, okundu) s. 273-274, 280-281, 293-294: 1318'de Bizans'a bağlanma, 1349 Duşan, 1356'da Epir Despotluğu'nun yeniden kuruluşu; BEYANLI YAKLAŞIKLIK (yere özgü tanık yok; 1356 sonrası Arnavut beyleri ayrıca çizilmedi) · GEZI-OSMANLI3-3012 · eski kayıt kesintisiz ve kaynaksız bizans idi"}, {"f":"1318-01-01","t":"1349-01-01","d":"bizans","kesinlik":{"f":"yil","t":"yil"},"kaynak":"ABİ MERKEZ: Yanya — W. Miller, The Latins in the Levant (1908; archive.org cu31924028238297, okundu) s. 273-274, 280-281, 293-294: 1318'de Bizans'a bağlanma, 1349 Duşan, 1356'da Epir Despotluğu'nun yeniden kuruluşu; BEYANLI YAKLAŞIKLIK (yere özgü tanık yok; 1356 sonrası Arnavut beyleri ayrıca çizilmedi) · GEZI-OSMANLI3-3012 · eski kayıt kesintisiz ve kaynaksız bizans idi"}, {"f":"1349-01-01","t":"1356-01-01","d":"sirbistan-nemanjic","kesinlik":{"f":"yil","t":"yil"},"kaynak":"ABİ MERKEZ: Yanya — W. Miller, The Latins in the Levant (1908; archive.org cu31924028238297, okundu) s. 273-274, 280-281, 293-294: 1318'de Bizans'a bağlanma, 1349 Duşan, 1356'da Epir Despotluğu'nun yeniden kuruluşu; BEYANLI YAKLAŞIKLIK (yere özgü tanık yok; 1356 sonrası Arnavut beyleri ayrıca çizilmedi) · GEZI-OSMANLI3-3012 · eski kayıt kesintisiz ve kaynaksız bizans idi"}, {"f":"1356-01-01","t":"1430-10-09","d":"epir-despotlugu","kesinlik":{"f":"yil","t":"yil"},"kaynak":"ABİ MERKEZ: Yanya — W. Miller, The Latins in the Levant (1908; archive.org cu31924028238297, okundu) s. 273-274, 280-281, 293-294: 1318'de Bizans'a bağlanma, 1349 Duşan, 1356'da Epir Despotluğu'nun yeniden kuruluşu; BEYANLI YAKLAŞIKLIK (yere özgü tanık yok; 1356 sonrası Arnavut beyleri ayrıca çizilmedi) · GEZI-OSMANLI3-3012 · eski kayıt kesintisiz ve kaynaksız bizans idi"}, {"f":"1913-11-14","t":"1973-06-01","d":"yunanistan","kaynak":"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin açılış kırılmasını anlatan kronoloji maddesi «Atina Antlaşması: Yunanistan ile barış ve Selanik-Yanya'nın devri» (1913-11-14, yer kolu) kaynağı — TDV İslâm Ansiklopedisi: yunanistan · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"}, {"f":"1973-06-01","t":"2000-12-31","d":"yunanistan-cumhuriyeti","kaynak":"Britannica 'Greece' (1973-06-01 cunta monarsiyi kaldirdi; 1974-12-08 referandum)"}],
  d:[{f:"1430-10-09",t:"1913-11-14"}] },
// kaynak: TDV "aydonat" md. — gövde okundu. Margariti'nin MÜSTAKİL maddesi
//   YOK (slug `margariti` ve `margilic` ikisi de 302 = ölü); ama `aydonat`
//   maddesi "Margariti nahiyesi"ni erken İslâmlaşma merkezi olarak ANIYOR.
//   ⇒ Osmanlı idarî birimi olduğu TDV ile SABİT.
// 🔴 TARİH BİR ÇIKARIMDIR, AÇIKÇA YAZILIYOR: TDV Margariti'nin fetih
//   tarihini VERMİYOR. 1430-10-09, komşusu Aydonat'ın TDV'de belgelenmiş
//   tarihinden ve ikisinin de Yanya sancağına bağlanmasından ÇIKARILDI.
//   Doğrudan alıntı DEĞİLDİR. Araştırma oturumu bunu doğrulasın ya da
//   çürütsün. (Emsal: `yerlesimler_hindistan.js` Asîrgarh kaydı — aynı
//   biçimde işaretlenmiş çıkarım.)
// k GEREKÇESİ: nahiye ⇒ k:4 (tavan 140 km). Aydonat'tan bir kademe küçük.

// ===========================================================================
// NOKTA EPİR PARTİSİ — 22 Ağustos 2026, sekiz nokta
// ---------------------------------------------------------------------------
// 🔴 ASIL BULGU: KUSUR YALNIZ PARGA'DA DEĞİL, ASIL FAİL **KORFU**.
// Ölçüldü (2595 noktaya karşı, en yakın komşu):
//     Delvine  → en yakın nokta Korfu 39,3 km   (VENEDİK 1281-1797)
//     Sarandë  → en yakın nokta Korfu 28,8 km   (VENEDİK)
//     Butrint  → en yakın nokta Korfu 16,0 km   (VENEDİK)
//     Borsh    → en yakın nokta Korfu 47,8 km   (VENEDİK)
// ⇒ 39,67-40,30 K arası (~70 km kıyı) SIFIR nokta taşıyordu ve boşluğu
//   paylaşan noktaların en yakını Venedik'ti. Parga 1401'de Venedik oluyor;
//   **Korfu 1281'den beri** — yani fazlalık Parga'nınkinden 120 yıl DAHA ESKİ.
// 📌 Emre'nin şikâyeti Parga'yı gösteriyordu; ölçüm ikinci ve daha büyük bir
//   kaynak buldu. `CLAUDE.md §2`: kusur kayıtta değil KOMŞUSUZLUKTA.
//
// KAYNAK DİSİPLİNİ (`§4`) — bu partide üç kova var, hiçbiri gizlenmiyor:
//   🟢 TDV GÖVDESİ OKUNDU     Delvine · Butrint · Hımara · Ergiri · Souli
//   🟡 TDV'DE MADDE YOK,      Ayasaranda · İgumenitsa · Filat
//      KOMŞUSUNDAN ÇIKARIM     (her birinde AÇIKÇA "ÇIKARIM" damgası var)
//   🔴 YAZILMADI              Borsh (Sopot) — ne TDV ne akademik dayanak
//                             bulunamadı; uydurmaktansa yazılmadı (`§4`)
//
// SLUG SINAVI (22 Ağu 2026, HTTP kodu, yönlendirme İZLENMEDEN — 49 slug):
//   🟢 CANLI  delvine · aydonat · yanya · arnavutluk · narda · avlonya ·
//             korfu · tepedelenli-ali-pasa · ohri · elbasan · manastir · venedik
//   🔴 ÖLÜ    epir · parga · preveze · sarande · ayasaranda · butrint ·
//             igumenitsa · filat · filates · souli · suli · borsh · sopot ·
//             margariti · paramithia · ergiri · girokaster · vlore · himara ·
//             himare · berat · yanya-sancagi · morali · ionya-adalari · ali-pasa
//
// 🔴 VE BİR TUZAK ÖLÇÜLDÜ — `§4②`nin beşinci vakası:
//   `camlar` slug'ı HTTP 200 döndürüyor ve Thesprotia'nın Osmanlı adı
//   "Çamlık", halkı "Çamlar"dır. Gövde okundu: madde **Kamboçya ve
//   Vietnam'daki Çam halkını** anlatıyor. `cam` ise **cam sanatı**.
//   ⇒ İkisi de bu bölge için KULLANILAMAZ. Canlı slug + doğru görünen
//     başlık + TAMAMEN BAŞKA KONU. Gövde okunmasaydı ikisi de kaynak
//     diye yazılacaktı.
//
// KIRILMA GÜNLERİ — YAZMADAN ÖNCE `Değişmez 2`ye karşı sınandı (3933 madde):
//   1281-01-01 ✓0g · 1386-01-01 ✓0g · 1417-01-01 ✓0g ("Avlonya, Berat ve
//   Kanina'nın fethi") · 1430-10-09 ✓8g ("Yanya'nın teslimi") ·
//   1537-08-25 ✓0g · 1797-10-17 ✓0g ("Campo Formio") · 1798-10-23 ✓0g ·
//   1912-11-28 ✓25g · 1913-03-06 ✓0g ("Yanya'nın düşüşü — Epir'in ve
//   Parga'nın kaybı") · 1923-10-29 ✓0g
//   🔴 `1432-01-01` DENENDİ VE ELENDİ: en yakın madde 152 gün ötede
//     ("Tımar sisteminin kurumsallaşması") ⇒ AÇIK kırılma üretirdi.
//     Bu yüzden Delvine'nin tâbiiyet başlangıcı 1432 değil **1430-10-09**.
//   ⚠️ VE BİR BORÇ AÇIKÇA BİLDİRİLİYOR: `1537-08-25`i `Değişmez 2`de
//     kapatan madde **"Coimbra Üniversitesi'nin taşınması"**. Ölçüt teknik
//     olarak sağlanıyor ama bu, Değişmez 2'nin önlemek için VAR OLDUĞU
//     durumun ta kendisi: değişim alakasız bir maddenin altında belirecek.
//     ⇒ KOORDİNATÖRDEN İSTENEN: "1537 Pulya/Korfu seferi — Delvine'nin
//       alınışı ve Delvine sancağının kurulması" maddesi. Kronoloji benim
//       dosyam değil, yazamıyorum.
//
// 3 KM KURALI — sekiz noktanın sekizi de 2595 kayda karşı ölçüldü, en yakın
//   çift 10,2 km (Souli ↔ Aydonat). İHLAL YOK.
//   🔴 Ve bir aday BU KURALLA ELENDİ: **Avlonya** yazılacaktı, ölçüm
//     mevcut "Avlonya" kaydına **0,5 km** dedi — mükerrer olurdu.
//     (`§11` "yakın mükerrer yerleşim" tuzağı, ölçümle önlendi.)
//
// İKİ UÇ KURALI (`§3.5.1`) — Venedik fazlalığı kapatılırken Osmanlı
//   fazlalığı doğuyor mu? Kasten **Venedik bir nokta KAZANIYOR**: Butrint.
//   TDV Butrint'i 1797'ye kadar Venedik'in "Nevâhir-i Erbaa"sı içinde
//   sayıyor. Bütün kıyıyı Osmanlı boyamak, düzeltilen hatanın aynasını
//   üretirdi. ⇒ 8 noktanın 7'si Osmanlı, 1'i Venedik enklavı.
// ===========================================================================

{ ad:"Delvine", isg:[{f:"1913-03-14",t:"1914-03-31",d:"yunanistan",kesinlik:{"f":"ay","t":"ay"},kaynak:"D. J. Cassavetti, Hellas and the Balkan Wars (1914; archive.org cu31924028258824, okundu 30.12.2026), s. 155: Yanya’nın düşüşünden (6 Mart 1913) bir haftadan biraz uzun süre içinde Delvine, Ayasaranda, Ergiri, Premedi ve Tepedelen art arda işgal edildi · bitiş: Yunanistan 31 Mart 1914’e dek çekilmeyi üstlendi (Görice kaydındaki kaynak: Ago - Venxha 2025; bu oturumda yeniden okunmadı) · GEZI-OSMANLI8-3112",ic_not:"14 Mart hesaplanmış gündür (6 Mart + bir haftadan biraz fazla; BEYANLI YAKLAŞIKLIK). Mart 1914 sonrası Kuzey Epir özerk yönetiminin künyesi yok (borçta) · GEZI-OSMANLI8-3112"},{f:"1914-10-27",t:"1916-09-01",d:"yunanistan",kesinlik:{"f":"gun","t":"ay"},kaynak:"f: E. Begolli, AJIS 7/1 (2018), DOI 10.2478/ajis-2018-0005: Yunan hükûmeti güney Arnavutluk'un işgalini 27 Ekim 1914'te resmen ilan etti; Treccani, Enciclopedia Italiana, «Albania»: Yunan düzenli birlikleri güneyi tuttu. t: İtalyanların Eylül 1916'da gelişi (Begolli). BEYAN: şehre ait gün yok"},{f:"1916-09-01",t:"1920-05-01",d:"italya",kesinlik:{"f":"ay","t":"ay"},kaynak:"f: E. Begolli, Academic Journal of Interdisciplinary Studies 7/1 (2018), DOI 10.2478/ajis-2018-0005: İtalyan birlikleri Eylül-Ekim 1916'da Sarandë, Ergiri ve Përmet'i aldı (Delvine Sarandë-Ergiri arasındadır; şehre ait gün yok, BEYAN). t: Treccani, Enciclopedia Italiana, «Albania»: Tiran protokolüyle İtalya Arnavutluk'u boşalttı (yalnız Sazan kaldı; gün m-017578, TDV). BEYAN: iç garnizonların çekiliş günü okunmadı, protokol günü yazıldı. DÜZELTME: N. C. Guy, Ethnic nationalism, the Great powers and the question of Albanian independence, 1912-1921, doktora tezi, Durham 2008 (etheses.dur.ac.uk/1356): Mayıs 1920'de iç kesimlerdeki İtalyan müfrezeleri çekildi (karar); şehir günü yok"}], tur:"sehir", lat:39.9500, lon:20.0972, g:0, k:3, m:"Yanya",
  kaynak:"delvine",
  s:[{"f":"1281-01-01","t":"1318-01-01","d":"epir-despotlugu","kesinlik":{"f":"yil","t":"yil"},"kaynak":"ABİ MERKEZ: Yanya — W. Miller, The Latins in the Levant (1908; archive.org cu31924028238297, okundu) s. 273-274, 280-281, 293-294: 1318'de Bizans'a bağlanma, 1349 Duşan, 1356'da Epir Despotluğu'nun yeniden kuruluşu; BEYANLI YAKLAŞIKLIK (yere özgü tanık yok; 1356 sonrası Arnavut beyleri ayrıca çizilmedi) · GEZI-OSMANLI3-3012 · eski kayıt kesintisiz ve kaynaksız bizans idi"}, {"f":"1318-01-01","t":"1349-01-01","d":"bizans","kesinlik":{"f":"yil","t":"yil"},"kaynak":"ABİ MERKEZ: Yanya — W. Miller, The Latins in the Levant (1908; archive.org cu31924028238297, okundu) s. 273-274, 280-281, 293-294: 1318'de Bizans'a bağlanma, 1349 Duşan, 1356'da Epir Despotluğu'nun yeniden kuruluşu; BEYANLI YAKLAŞIKLIK (yere özgü tanık yok; 1356 sonrası Arnavut beyleri ayrıca çizilmedi) · GEZI-OSMANLI3-3012 · eski kayıt kesintisiz ve kaynaksız bizans idi"}, {"f":"1349-01-01","t":"1356-01-01","d":"sirbistan-nemanjic","kesinlik":{"f":"yil","t":"yil"},"kaynak":"ABİ MERKEZ: Yanya — W. Miller, The Latins in the Levant (1908; archive.org cu31924028238297, okundu) s. 273-274, 280-281, 293-294: 1318'de Bizans'a bağlanma, 1349 Duşan, 1356'da Epir Despotluğu'nun yeniden kuruluşu; BEYANLI YAKLAŞIKLIK (yere özgü tanık yok; 1356 sonrası Arnavut beyleri ayrıca çizilmedi) · GEZI-OSMANLI3-3012 · eski kayıt kesintisiz ve kaynaksız bizans idi"}, {"f":"1356-01-01","t":"1430-10-09","d":"epir-despotlugu","kesinlik":{"f":"yil","t":"yil"},"kaynak":"ABİ MERKEZ: Yanya — W. Miller, The Latins in the Levant (1908; archive.org cu31924028238297, okundu) s. 273-274, 280-281, 293-294: 1318'de Bizans'a bağlanma, 1349 Duşan, 1356'da Epir Despotluğu'nun yeniden kuruluşu; BEYANLI YAKLAŞIKLIK (yere özgü tanık yok; 1356 sonrası Arnavut beyleri ayrıca çizilmedi) · GEZI-OSMANLI3-3012 · eski kayıt kesintisiz ve kaynaksız bizans idi"}, {"f":"1912-11-28","t":"1939-04-07","d":"arnavutluk-bagimsiz","kaynak":"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin açılış kırılmasını anlatan kronoloji maddesi «Arnavutluk'un istiklâlinin ilânı — Avlonya'da İsmâil Kemali» (1912-11-28, yer kolu) kaynağı — TDV `arnavutluk` — AYNEN: \"28 Kasım 1912'de İsmâil Kemali, Avlonya'da Arnavutluk'un istiklâlini ilân etti\" · hassasiyet: GÜN · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"}, {"f":"1939-04-07","t":"1943-09-08","d":"arnavutluk-italyan-koruma","kaynak":"Encyclopaedia Britannica ilgili ülke/tarih maddesi; Office of the Historian, Milestones; Library of Congress Country Studies"}, {"f":"1943-09-08","t":"1944-11-29","d":"arnavutluk-alman-himayesi","kaynak":"Encyclopaedia Britannica ilgili ülke/tarih maddesi; Office of the Historian, Milestones; Library of Congress Country Studies"}, {"f":"1944-11-29","t":"1991-04-29","d":"arnavutluk-halk-cumhuriyeti","kaynak":"DEVRALMA (DUNYA-1102 D adımı, 2 Kasım 2026): künye arnavutluk-halk-cumhuriyeti f ucunun kaynağı — TDV arnavutluk (ÖZET, kelimesi kelimesine DEĞİL): 29 Kasım 1944 kurtuluş; Mart 1946 anayasa ve Halk Cumhuriyeti · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil · önceki kaynak yasak listede, değiştirildi: Encyclopaedia Britannica ilgili ülke/tarih maddesi; Office of the Historian, Milestones; Library of Congress Country Studies"}, {"f":"1991-04-29","t":"2000-12-31","d":"arnavutluk-cumhuriyeti","kaynak":"Encyclopaedia Britannica ilgili ülke/tarih maddesi; Office of the Historian, Milestones; Library of Congress Country Studies"}],
  v:[{f:"1430-10-09",t:"1537-08-25",k:"Arvanid sancağı — nominal tâbiiyet, KESİN hâkimiyet yok",kid:"arvanid-sancagi",statu:"vassal"}],
  d:[{f:"1537-08-25", t:"1912-11-28"}] },
// kaynak: TDV "delvine" md. — GÖVDE OKUNDU, 22 Ağu 2026.
//   "Şehrin Osmanlılar'la ilk teması, 1432'de Sinan Paşa'nın bu bölgeye
//    doğru yaptığı akınlar sırasında oldu. Ancak 1537'ye kadar kesin bir
//    Osmanlı hâkimiyeti sağlanamadı. Bu tarihte Kanûnî Sultan Süleyman'ın
//    Korfu (Pulya) seferi sırasında, Ayas Paşa'nın gayretiyle bölgedeki
//    Arnavut isyanı bastırıldıktan sonra Delvine de ele geçirildi. Burası
//    bir sancak haline getirilerek Osmanlı topraklarına katıldı."
//   "Şehir 15 Kasım 1912'de Osmanlı idaresinden ayrılarak yeni teşkil
//    edilen Arnavut Prensliği'ne katıldı."
//
// 🔴 KOORDİNATÖRÜN ÇÖZEMEDİĞİ ÇELİŞKİ — ÇÖZÜLDÜ, ve cevap ÜÇÜNCÜ bir maddede:
//   Soru şuydu: `aydonat` md. "1531'de Delvine sancağı kurulduğunda" diyor,
//   `delvine` md. şehrin 1537'ye kadar alınamadığını. Hangisi?
//   ⇒ İKİSİ DE DOĞRU, ve TDV "arnavutluk" md. sebebini veriyor:
//     "1416'lara ait kayıtlarda ... Osmanlılar'a bağlı olan feodal
//      ailelerin reisleri zikredilmektedir. Bunlar arasında Yuvan-ili,
//      Balşa-ili, ... **Zenebiş-ili** gibi bazı bölge adları geçmektedir.
//      Timar verilen aileler genellikle hıristiyan olup..."
//     "Arvanid sancak beyi, sancak merkezi olan **Ergirikasrı**'nda yaşardı"
//   ⇒ Bölge 1416'dan beri Osmanlı sancak teşkilâtı içinde ve yerel Arnavut
//     beyleri (Zenebiş-ili) TİMAR sahibi = TÂBİ. Ama Delvine ŞEHRİ 1537'ye
//     kadar fiilen alınamadı. Yani "sancak var, şehir yok" — birbirini
//     çürütmüyorlar, İKİ AYRI KADEMEYİ anlatıyorlar.
//   📌 Bu yüzden 1430-1537 arası `v:` (tâbi) yazıldı, `d:` DEĞİL:
//     `v:` tam olarak "dolaylı idare" demek ve TDV'nin tarif ettiği şey bu.
//   🔴 KOORDİNATÖRÜN "Zenebishi künyesi yok" TESPİTİ DE DOĞRULANDI —
//     ama künyeye GEREK KALMADI: tâbiiyet Osmanlı'ya, `v:` onu ifade ediyor.
//     Ayrı bir `zenebisi` künyesi açılırsa bu kayıt ona çevrilebilir.
// TARİH NOTU (uydurma değil, KURALDAN): TDV "15 Kasım 1912" diyor; ama
//   `devletler.js` `arnavutluk-bagimsiz` künyesi **f:1912-11-28** (Vlorë
//   ilânı) ve `§3.5` "yeni bir dönem yazarken devletin ömrünü kontrol et"
//   diyor. 11-15 yazılsaydı 13 günlük bir HAYALET DEVLET doğardı.
//   ⇒ Komşuların teamülüne (Avlonya · Kanina · Berat: 1912-11-28) uyuldu.
//   ⚠️ Kaynakla teamül ayrıştı; ayrışma GİZLENMEDİ, buraya yazıldı.
// k GEREKÇESİ: sancak merkezi. Aynı bölgedeki öteki sancak merkezi Avlonya
//   veride k:3 ⇒ teamüle uyuldu, k:2 YAZILMADI (Yanya k:2 kalsın).

{ ad:"Ergiri (Ergirikasrı)", isg:[{f:"1913-03-14",t:"1914-03-31",d:"yunanistan",kesinlik:{"f":"ay","t":"ay"},kaynak:"D. J. Cassavetti, Hellas and the Balkan Wars (1914; archive.org cu31924028258824, okundu 30.12.2026), s. 155: Yanya’nın düşüşünden (6 Mart 1913) bir haftadan biraz uzun süre içinde Delvine, Ayasaranda, Ergiri, Premedi ve Tepedelen art arda işgal edildi · bitiş: Yunanistan 31 Mart 1914’e dek çekilmeyi üstlendi (Görice kaydındaki kaynak: Ago - Venxha 2025; bu oturumda yeniden okunmadı) · GEZI-OSMANLI8-3112",ic_not:"14 Mart hesaplanmış gündür (6 Mart + bir haftadan biraz fazla; BEYANLI YAKLAŞIKLIK). Mart 1914 sonrası Kuzey Epir özerk yönetiminin künyesi yok (borçta) · GEZI-OSMANLI8-3112"},{f:"1914-10-27",t:"1916-09-01",d:"yunanistan",kesinlik:{"f":"gun","t":"ay"},kaynak:"f: E. Begolli, AJIS 7/1 (2018), DOI 10.2478/ajis-2018-0005: Yunan hükûmeti güney Arnavutluk'un işgalini 27 Ekim 1914'te resmen ilan etti; Treccani, Enciclopedia Italiana, «Albania»: Yunan düzenli birlikleri güneyi tuttu. t: İtalyanların Eylül 1916'da gelişi (Begolli). BEYAN: şehre ait gün yok"},{f:"1916-09-01",t:"1920-04-24",d:"italya",kesinlik:{"f":"ay","t":"gun"},kaynak:"f: E. Begolli, Academic Journal of Interdisciplinary Studies 7/1 (2018), DOI 10.2478/ajis-2018-0005: İtalyan birlikleri Eylül-Ekim 1916'da Sarandë, Ergiri ve Përmet'i aldı. t: Treccani, Enciclopedia Italiana, «Albania»: Tiran protokolüyle İtalya Arnavutluk'u boşalttı (yalnız Sazan kaldı; gün m-017578, TDV). BEYAN: iç garnizonların çekiliş günü okunmadı, protokol günü yazıldı. DÜZELTME: N. C. Guy, Ethnic nationalism, the Great powers and the question of Albanian independence, 1912-1921, doktora tezi, Durham 2008 (etheses.dur.ac.uk/1356): Arnavut hükûmeti kuvvetleri 24 Nisan 1920'ye dek Ergiri'yi aldı"}], kur:"1336-01-01", kesinlik:"yil", neden:"SEHIR-TARIHCE-OSM-1014 · Emre kararı 14 Ekim 2026 (Şırnak kalıbı): kur: KURULUŞ DEĞİL, İLK YAZILI TANIK — haritada görünme için ALT SINIR; yerleşim daha önce var olmuş olabilir, kaynak bunu dışlamıyor. İlk tanık: 1336 — TDV ERGİRİKASRI (M. Kiel): Ioannes Kantakuzenos, Historiae. Kesinlik yil. Öncesindeki dönemler (atlasın 1281 başlangıcı) kırpıldı. Tarihçe: data/sehir_tarihce_osm.js 'gjirokaster'.",  tur:"sehir", lat:40.0758, lon:20.1389, g:0, k:3, m:"Yanya",
  kaynak:"arnavutluk",
  s:[{"f":"1336-01-01","t":"1349-01-01","d":"bizans","kesinlik":{"f":"yil","t":"yil"},"kaynak":"ABİ MERKEZ: Yanya — W. Miller, The Latins in the Levant (1908; archive.org cu31924028238297, okundu) s. 273-274, 280-281, 293-294: 1318'de Bizans'a bağlanma, 1349 Duşan, 1356'da Epir Despotluğu'nun yeniden kuruluşu; BEYANLI YAKLAŞIKLIK (yere özgü tanık yok; 1356 sonrası Arnavut beyleri ayrıca çizilmedi) · GEZI-OSMANLI3-3012 · eski kayıt kesintisiz ve kaynaksız bizans idi"}, {"f":"1349-01-01","t":"1356-01-01","d":"sirbistan-nemanjic","kesinlik":{"f":"yil","t":"yil"},"kaynak":"ABİ MERKEZ: Yanya — W. Miller, The Latins in the Levant (1908; archive.org cu31924028238297, okundu) s. 273-274, 280-281, 293-294: 1318'de Bizans'a bağlanma, 1349 Duşan, 1356'da Epir Despotluğu'nun yeniden kuruluşu; BEYANLI YAKLAŞIKLIK (yere özgü tanık yok; 1356 sonrası Arnavut beyleri ayrıca çizilmedi) · GEZI-OSMANLI3-3012 · eski kayıt kesintisiz ve kaynaksız bizans idi"}, {"f":"1356-01-01","t":"1417-01-01","d":"epir-despotlugu","kesinlik":{"f":"yil","t":"yil"},"kaynak":"ABİ MERKEZ: Yanya — W. Miller, The Latins in the Levant (1908; archive.org cu31924028238297, okundu) s. 273-274, 280-281, 293-294: 1318'de Bizans'a bağlanma, 1349 Duşan, 1356'da Epir Despotluğu'nun yeniden kuruluşu; BEYANLI YAKLAŞIKLIK (yere özgü tanık yok; 1356 sonrası Arnavut beyleri ayrıca çizilmedi) · GEZI-OSMANLI3-3012 · eski kayıt kesintisiz ve kaynaksız bizans idi"}, {"f":"1912-11-28","t":"1939-04-07","d":"arnavutluk-bagimsiz","kaynak":"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin açılış kırılmasını anlatan kronoloji maddesi «Arnavutluk'un istiklâlinin ilânı — Avlonya'da İsmâil Kemali» (1912-11-28, yer kolu) kaynağı — TDV `arnavutluk` — AYNEN: \"28 Kasım 1912'de İsmâil Kemali, Avlonya'da Arnavutluk'un istiklâlini ilân etti\" · hassasiyet: GÜN · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"}, {"f":"1939-04-07","t":"1943-09-08","d":"arnavutluk-italyan-koruma","kaynak":"Encyclopaedia Britannica ilgili ülke/tarih maddesi; Office of the Historian, Milestones; Library of Congress Country Studies"}, {"f":"1943-09-08","t":"1944-11-29","d":"arnavutluk-alman-himayesi","kaynak":"Encyclopaedia Britannica ilgili ülke/tarih maddesi; Office of the Historian, Milestones; Library of Congress Country Studies"}, {"f":"1944-11-29","t":"1991-04-29","d":"arnavutluk-halk-cumhuriyeti","kaynak":"DEVRALMA (DUNYA-1102 D adımı, 2 Kasım 2026): künye arnavutluk-halk-cumhuriyeti f ucunun kaynağı — TDV arnavutluk (ÖZET, kelimesi kelimesine DEĞİL): 29 Kasım 1944 kurtuluş; Mart 1946 anayasa ve Halk Cumhuriyeti · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil · önceki kaynak yasak listede, değiştirildi: Encyclopaedia Britannica ilgili ülke/tarih maddesi; Office of the Historian, Milestones; Library of Congress Country Studies"}, {"f":"1991-04-29","t":"2000-12-31","d":"arnavutluk-cumhuriyeti","kaynak":"Encyclopaedia Britannica ilgili ülke/tarih maddesi; Office of the Historian, Milestones; Library of Congress Country Studies"}],
  d:[{f:"1417-01-01", t:"1912-11-28"}] },
// kaynak: TDV "arnavutluk" md. — GÖVDE OKUNDU.
//   "Arvanid sancak beyi, sancak merkezi olan Ergirikasrı'nda yaşardı;
//    ayrıca her vilâyet merkezinde bir de kadı ve subaşı bulunurdu."
//   "Ergirikasrı, Ohri ve Berat'ta bulunan subaşı ve sancak beyleri
//    mahallî kuvvetlerin yardımı ile İskender Bey'i idareleri altına
//    almaya çalışmışlar..."
//   ve TDV "yanya" md.: Yanya vilâyeti "bütün Epir'i (Ergirikasrı,
//    Delvine ve Berat)" içine alıyordu.
// 🔴 BU NOKTA ŞARTNAMEDE YOKTU — ölçüm buldurdu: 40,08 K'de, 53,6 km
//   yarıçapında hiçbir nokta yoktu ve orası **Osmanlı'nın Arnavutluk'taki
//   İLK SANCAK MERKEZİ**ydi. Yani haritada en uzun süre boyanmış olması
//   gereken yer, hiç noktası olmayan yerdi.
// 🔴 TARİH BİR ÇIKARIMDIR, DAMGALANIYOR: TDV Ergiri'nin kendi fetih gününü
//   VERMİYOR. `1417-01-01`, TDV "avlonya" md.nin belgelediği tarihten
//   alındı ("Nihayet 1417'de Osmanlılar ülkenin iç kesimindeki Berat şehri
//   ve Kanina Kalesi ile birlikte burayı hâkimiyetleri altına aldılar") ve
//   veride Avlonya · Kanina · Berat'ın üçü de aynı günü kullanıyor.
//   Kronolojide de karşılığı var: "Avlonya, Berat ve Kanina'nın fethi".
//   ⇒ Aynı fetih dalgası; ama Ergiri için DOĞRUDAN ALINTI DEĞİLDİR.
// k GEREKÇESİ: sancak merkezi ⇒ Delvine ile aynı kademe (k:3).

{"ad":"Butrint (Butrinto)","isg":[{f:"1913-03-14",t:"1914-03-31",d:"yunanistan",kesinlik:{"f":"ay","t":"ay"},kaynak:"D. J. Cassavetti, Hellas and the Balkan Wars (1914; archive.org cu31924028258824, okundu 30.12.2026), s. 155: Yanya’nın düşüşünden (6 Mart 1913) bir haftadan biraz uzun süre içinde Delvine, Ayasaranda, Ergiri, Premedi ve Tepedelen art arda işgal edildi · bitiş: Yunanistan 31 Mart 1914’e dek çekilmeyi üstlendi (Görice kaydındaki kaynak: Ago - Venxha 2025; bu oturumda yeniden okunmadı) · GEZI-OSMANLI8-3112",ic_not:"Gün komşudan: Ayasaranda. 14 Mart hesaplanmış gündür (6 Mart + bir haftadan biraz fazla; BEYANLI YAKLAŞIKLIK). Mart 1914 sonrası Kuzey Epir özerk yönetiminin künyesi yok (borçta) · GEZI-OSMANLI8-3112"},{f:"1914-10-27",t:"1916-09-01",d:"yunanistan",kesinlik:{"f":"gun","t":"ay"},kaynak:"f: E. Begolli, AJIS 7/1 (2018), DOI 10.2478/ajis-2018-0005: Yunan hükûmeti güney Arnavutluk'un işgalini 27 Ekim 1914'te resmen ilan etti; Treccani, Enciclopedia Italiana, «Albania»: Yunan düzenli birlikleri güneyi tuttu. t: İtalyanların Eylül 1916'da gelişi (Begolli). BEYAN: şehre ait gün yok"},{f:"1916-09-01",t:"1920-08-03",d:"italya",kesinlik:{"f":"ay","t":"gun"},kaynak:"f: E. Begolli, Academic Journal of Interdisciplinary Studies 7/1 (2018), DOI 10.2478/ajis-2018-0005: İtalyan birlikleri Eylül-Ekim 1916'da Sarandë, Ergiri ve Përmet'i aldı (Butrint Sarandë'nin yanıdır; şehre ait gün yok, BEYAN). t: Treccani, Enciclopedia Italiana, «Albania»: Tiran protokolüyle İtalya Arnavutluk'u boşalttı (yalnız Sazan kaldı; gün m-017578, TDV). BEYAN: iç garnizonların çekiliş günü okunmadı, protokol günü yazıldı"}],"kd":[{"f":"1281-01-01","t":"1798-10-23","k":0,"m":null},{"f":"1798-10-23","t":"1912-11-28","k":4,"m":"Yanya"},{"f":"1912-11-28","t":"1923-10-29","k":0,"m":null}],"tur":"kale","lat":39.7458,"lon":20.0206,"g":0,"k":4,"m":"Yanya","kaynak":"tepedelenli-ali-pasa","s":[{"f":"-0026-01-16","t":"0395-01-17","d":"roma-imp","kaynak":"ROMA-BALKAN-1113 (EMRELIC, 13 Kasım 2026) · eyalet Achaea (Epirus dâhil) · künye roma-imp (f -0026-01-16, t 0395-01-17): Augustus 16 Ocak MÖ 27 · Achaea (Epirus dâhil): Cassius Dio, Roman History 53.12.4 (Loeb Vol. VI, 1917; LacusCurtius, MÖ 27): halkın ve senatonun eyaletleri «Africa, Numidia, Asia, Greece with Epirus, the Dalmatian and Macedonian districts, Sicily…» ⇒ MÖ 27'de «Greece with Epirus» (Achaea) Roma eyaleti; künye roma-imp f -0026-01-16 ile örtüşür · BEYAN: MÖ 146 Korinthos yıkımı sonrası yönetim (Makedonya valisi) ve Epirus'un MÖ 167'deki yağması kaynak okunamadığından (Pausanias 7.16.10 metni alınamadı; tartışmalı) YAZILMADI, zincir MÖ 27'den başlar · eyalet geneli kaynak, şehre özgü kayıt yok ⇒ BEYANLI YAKLAŞIKLIK · varlık tanığı Pleiades 530824 «Bouthroton» (pleiades.stoa.org/places/530824, 0.0 km, Roma dönemi tanıklı; 13.11.2026 toplu JSON)"},{"f":"0395-01-17","t":"1281-01-01","d":"bizans","kaynak":"ROMA-BALKAN-1113 (EMRELIC, 13 Kasım 2026) · eyalet Achaea (Epirus dâhil) · künye bizans (f 0330-05-11; zincir 395-01-17'de başlar) · TDV İslâm Ansiklopedisi «Balkanlar» (islamansiklopedisi.org.tr/balkanlar, 13.11.2026): «I. Theodosios’un (346-395) ölümünden önce devletin topraklarını iki oğlu arasında paylaştırması» ile kuzeybatı kısım (bugünkü Hırvatistan ve Slovenya) Batı'ya gitti, «gerisi ise Doğu Roma İmparatorluğu’nda (Bizans) kalmıştır». · BEYAN (395 sonrası Bizans sürekliliği): atlas, mevcut ilk dilime dek Bizans'ı SÜREKLİ yazar; Slav (V-VI. yy, TDV Balkanlar), Avar, Bulgar (681 Asparuh, TDV Bulgaristan), Frank/Latin, Sırp vb. el değişimleri bu yerleşim için tarihli kaynakla okunmadı, gösterilmedi ⇒ BEYANLI YAKLAŞIKLIK; delik bırakmamak için (KASA kararı) mevcut ilk dilime kadar uzatıldı."},{"f":"1281-01-01","t":"1282-03-30","d":"sicilya-kralligi","kaynak":"W. Miller, The Latins in the Levant (1908), böl. V ve XV (OKUNDU 30.12.2026): Epir despotu I. Nikephoros 1279’da Butrinto’yu Anjou’lu Charles’a bıraktı · DENIZ-KOMSU-3012","ic_not":"Künye geçişi Korfu kaydıyla aynıdır · DENIZ-KOMSU-3012"},{"f":"1282-03-30","t":"1386-01-01","d":"napoli","kaynak":"W. Miller, The Latins in the Levant (1908), böl. XV (OKUNDU 30.12.2026): kale Korfu ile birlikte Anjou, sonra Venedik elinde · DENIZ-KOMSU-3012"},{"f":"1386-01-01","t":"1797-10-17","d":"venedik","ic_not":"1716: Miller (Essays) «The Turks occupied Butrinto»; Schulenburg aynı yıl geri aldı. İşgalin günleri bulunamadığı için dilim açılmadı · DENIZ-KOMSU-3012"},{"f":"1797-10-17","t":"1798-10-23","d":"fransa-cumhuriyet"},{"f":"1912-11-28","t":"1939-04-07","d":"arnavutluk-bagimsiz","kaynak":"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin açılış kırılmasını anlatan kronoloji maddesi «Arnavutluk'un istiklâlinin ilânı — Avlonya'da İsmâil Kemali» (1912-11-28, yer kolu) kaynağı — TDV `arnavutluk` — AYNEN: \"28 Kasım 1912'de İsmâil Kemali, Avlonya'da Arnavutluk'un istiklâlini ilân etti\" · hassasiyet: GÜN · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},{"f":"1939-04-07","t":"1943-09-08","d":"arnavutluk-italyan-koruma","kaynak":"Encyclopaedia Britannica ilgili ülke/tarih maddesi; Office of the Historian, Milestones; Library of Congress Country Studies"},{"f":"1943-09-08","t":"1944-11-29","d":"arnavutluk-alman-himayesi","kaynak":"Encyclopaedia Britannica ilgili ülke/tarih maddesi; Office of the Historian, Milestones; Library of Congress Country Studies"},{"f":"1944-11-29","t":"1991-04-29","d":"arnavutluk-halk-cumhuriyeti","kaynak":"DEVRALMA (DUNYA-1102 D adımı, 2 Kasım 2026): künye arnavutluk-halk-cumhuriyeti f ucunun kaynağı — TDV arnavutluk (ÖZET, kelimesi kelimesine DEĞİL): 29 Kasım 1944 kurtuluş; Mart 1946 anayasa ve Halk Cumhuriyeti · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil · önceki kaynak yasak listede, değiştirildi: Encyclopaedia Britannica ilgili ülke/tarih maddesi; Office of the Historian, Milestones; Library of Congress Country Studies"},{"f":"1991-04-29","t":"2000-12-31","d":"arnavutluk-cumhuriyeti","kaynak":"Encyclopaedia Britannica ilgili ülke/tarih maddesi; Office of the Historian, Milestones; Library of Congress Country Studies"}],"d":[{"f":"1798-10-23","t":"1912-11-28"}]},
// kaynak: TDV "tepedelenli-ali-pasa" md. — GÖVDE OKUNDU. Butrint'in
//   müstakil maddesi YOK (slug `butrint` 302 = ölü), ama Ali Paşa maddesi
//   onu ADIYLA ve KONUMUYLA anlatıyor:
//   "Venedik'in ortadan kalkmasıyla (Ekim 1797) bölgede değişen siyasî
//    durum Ali Paşa'nın konumunu önemli ölçüde güçlendirdi. Başta Korfu
//    Fransa'nın eline geçen Venedik denizindeki adalara ve Adriyatik
//    sahillerindeki bazı yerlere (Preveze, **Butrinto**, Voçina, Parga =
//    **Nevâhir-i Erbaa**) göz dikti. ... (1799) Nevâhir-i Erbaa'nın ele
//    geçirilmesi işi Ali Paşa'ya havale edildi. **Ali Paşa, Butrinto'yu
//    zaptetti** ve kendisine bu münasebetle vezâret rütbesi verildi."
//   Venedik başlangıcı: TDV "korfu" md. — "Korfu tarih boyunca Yunan,
//   Roma, Bizans ve **Venedik (1386-1797)** hâkimiyetinde kaldı." Butrint,
//   Korfu'nun karşı kıyıdaki bağlı toprağıdır (Nevâhir-i Erbaa'nın üyesi).
// 🟢 VE BU KAYIT ŞARTNAMEDEKİ ChatGPT LİSTESİNİ **BAĞIMSIZ OLARAK
//   DOĞRULUYOR**: o metin de "VENEDİK 1386→1797 · 1797 Fransa · 1798 Ali
//   Paşa" diyordu. Ama bu kaydın dayanağı o metin DEĞİL, TDV gövdesidir;
//   metin yalnız "hangi maddeye bakayım" sorusunu cevapladı (`§4`).
//   ⚠️ Tek fark: metin "1798" diyor, TDV **1799**. TDV esas alındı.
// 📌 İKİ UÇ KURALININ CANLI UYGULAMASI: bu parti Venedik'in fazlalığını
//   kesiyor, ama Venedik'in GERÇEK olan tek anakara enklavını EKLİYOR.
//   Butrint yazılmasaydı, Korfu'nun karşı kıyısı bütünüyle Osmanlı olurdu
//   ve bu, düzeltilen hatanın ayna görüntüsü olurdu (`§3.5.1`).
// 1798-10-23 GEREKÇESİ: TDV gün vermiyor, yıl veriyor ⇒ `YYYY-01-01`
//   kuralı. Ve `Değişmez 2`de karşılığı var: "Napolyon'un Mısır Seferi'ne
//   karşı Osmanlı ile ittifak kuruldu" (1798-10-23) — Butrint'i aldıran
//   Osmanlı-Rus müşterek harekâtının siyasî çerçevesi tam da budur.

{ ad:"Hımara (Himarë)", isg:[{f:"1913-03-14",t:"1914-03-31",d:"yunanistan",kesinlik:{"f":"ay","t":"ay"},kaynak:"D. J. Cassavetti, Hellas and the Balkan Wars (1914; archive.org cu31924028258824, okundu 30.12.2026), s. 155: Yanya’nın düşüşünden (6 Mart 1913) bir haftadan biraz uzun süre içinde Delvine, Ayasaranda, Ergiri, Premedi ve Tepedelen art arda işgal edildi · bitiş: Yunanistan 31 Mart 1914’e dek çekilmeyi üstlendi (Görice kaydındaki kaynak: Ago - Venxha 2025; bu oturumda yeniden okunmadı) · GEZI-OSMANLI8-3112",ic_not:"Hımara savaşın başında Binbaşı Spiromilios önderliğinde kendi başına Yunanistan’a katıldığını ilân etti (Cassavetti, s. 236-237; gün yok); işgal öteki yerlerle birlikte gösterildi. 14 Mart hesaplanmış gündür (6 Mart + bir haftadan biraz fazla; BEYANLI YAKLAŞIKLIK). Mart 1914 sonrası Kuzey Epir özerk yönetiminin künyesi yok (borçta) · GEZI-OSMANLI8-3112"},{f:"1914-10-27",t:"1916-09-01",d:"yunanistan",kesinlik:{"f":"gun","t":"ay"},kaynak:"f: E. Begolli, AJIS 7/1 (2018), DOI 10.2478/ajis-2018-0005: Yunan hükûmeti güney Arnavutluk'un işgalini 27 Ekim 1914'te resmen ilan etti; Treccani, Enciclopedia Italiana, «Albania»: Yunan düzenli birlikleri güneyi tuttu. t: İtalyanların Eylül 1916'da gelişi (Begolli). BEYAN: şehre ait gün yok"},{f:"1916-09-01",t:"1920-08-03",d:"italya",kesinlik:{"f":"ay","t":"gun"},kaynak:"f: E. Begolli, Academic Journal of Interdisciplinary Studies 7/1 (2018), DOI 10.2478/ajis-2018-0005: İtalyan birlikleri Eylül-Ekim 1916'da Sarandë, Ergiri ve Përmet'i aldı (Hımara Avlonya-Sarandë kıyısındadır; şehre ait gün yok, BEYAN). t: Treccani, Enciclopedia Italiana, «Albania»: Tiran protokolüyle İtalya Arnavutluk'u boşalttı (yalnız Sazan kaldı; gün m-017578, TDV). BEYAN: iç garnizonların çekiliş günü okunmadı, protokol günü yazıldı"}], tur:"kale", lat:40.1017, lon:19.7444, g:0, k:4, m:"Avlonya",
  kaynak:"avlonya",
  s:[{f:"1281-01-01",t:"1282-03-30",d:"sicilya-kralligi",kaynak:"POSTIT-3 · künye aşımı düzeltmesi: napoli künyesi f 1282-03-30 (Sicilya Vesperleri); öncesi aynı Anjou yönetimi sicilya-kralligi altında — Draç emsali (EPOK-SAHIP-1008)"},{f:"1282-03-30",t:"1284-01-01",d:"napoli",kesinlik:{f:"gun",t:"yil"},kaynak:"POSTIT-3 · t: TDV kruya: II. Andronikos 'Avlonya, Draç ve Kruya’yı yeniden aldı' (1284; atlas maddesi olaylar_ok104 1284-01-01) — TARİH ÇELİŞKİSİNDE TDV ESAS. ÇELİŞKİ (beyan): ABİ MERKEZ: Avlonya — Kiesewetter s. 39-40: Hımara'da son Anjou kaydı Nisan 1283 ('l’ultima notizia su un dominio angioino su Himara'), sonrasını hiçbir Anjou belgesi anmaz; garnizonun Bizans tehdidi altında Butrinto'ya çekilmiş olması 'ben possibile' (kesin değil). TDV avlonya Hımara'yı Avlonya'nın üssü olarak anar; akıbet Avlonya'ya bağlandı, BEYANLI YAKLAŞIKLIK · Kiesewetter, 'L’acquisto e l’occupazione del litorale meridionale dell’Albania da parte di re Carlo I d’Angiò (1279–1283)', Palaver 4 n.s. (2015) 255-298, doi 10.1285/i22804250v4i1p255, s. 39-40 ve n. 99: 'Durazzo, Valona e Canina caddero con ogni probabilità all’inizio del 1285 nelle mani delle truppe bizantine'; 'L’ultimo riferimento a Valona sotto la dominazione angioina risale invece al 20 dicembre 1284' (Marino Sanudo 1330: 'devenit castrum Canine et terra Valone') · t = TDV yılı 1284, gün yok"},{f:"1284-01-01",t:"1345-01-01",d:"bizans",kesinlik:{f:"yil",t:"yil"},kaynak:"POSTIT-3 · ABİ MERKEZ: Avlonya — Kiesewetter s. 39-40: Hımara'da son Anjou kaydı Nisan 1283 ('l’ultima notizia su un dominio angioino su Himara'), sonrasını hiçbir Anjou belgesi anmaz; garnizonun Bizans tehdidi altında Butrinto'ya çekilmiş olması 'ben possibile' (kesin değil). TDV avlonya Hımara'yı Avlonya'nın üssü olarak anar; akıbet Avlonya'ya bağlandı, BEYANLI YAKLAŞIKLIK · f: TDV kruya: II. Andronikos 'Avlonya, Draç ve Kruya’yı yeniden aldı' (1284; atlas maddesi olaylar_ok104 1284-01-01) — TARİH ÇELİŞKİSİNDE TDV ESAS. ÇELİŞKİ (beyan): Kiesewetter, 'L’acquisto e l’occupazione del litorale meridionale dell’Albania da parte di re Carlo I d’Angiò (1279–1283)', Palaver 4 n.s. (2015) 255-298, doi 10.1285/i22804250v4i1p255, s. 39-40 ve n. 99: 'Durazzo, Valona e Canina caddero con ogni probabilità all’inizio del 1285 nelle mani delle truppe bizantine'; 'L’ultimo riferimento a Valona sotto la dominazione angioina risale invece al 20 dicembre 1284' (Marino Sanudo 1330: 'devenit castrum Canine et terra Valone') · TDV avlonya 'Ardından Bizans' · t: Duşan yılı: TIB Kanina (tib.oeaw.ac.at/balkan/explore/entity/121851) 'In 1345 the Serbian king Stefan Uroš IV Dušan conquered the region' · TIB Belogradum/Berat 1345 · ÇELİŞKİ: TIB Valona (entity/120509) '1340 Stefan Uroš IV Dušan conquered' der — iki TIB kaydı + Berat 1345 ile 1345 seçildi"},{f:"1345-01-01",t:"1378-01-01",d:"sirbistan-nemanjic",kesinlik:{f:"yil",t:"yil"},kaynak:"POSTIT-3 · ABİ MERKEZ: Avlonya — Kiesewetter s. 39-40: Hımara'da son Anjou kaydı Nisan 1283 ('l’ultima notizia su un dominio angioino su Himara'), sonrasını hiçbir Anjou belgesi anmaz; garnizonun Bizans tehdidi altında Butrinto'ya çekilmiş olması 'ben possibile' (kesin değil). TDV avlonya Hımara'yı Avlonya'nın üssü olarak anar; akıbet Avlonya'ya bağlandı, BEYANLI YAKLAŞIKLIK · f: Duşan yılı: TIB Kanina (tib.oeaw.ac.at/balkan/explore/entity/121851) 'In 1345 the Serbian king Stefan Uroš IV Dušan conquered the region' · TIB Belogradum/Berat 1345 · ÇELİŞKİ: TIB Valona (entity/120509) '1340 Stefan Uroš IV Dušan conquered' der — iki TIB kaydı + Berat 1345 ile 1345 seçildi · t: TDV avlonya (M. Kiel): 'Ardından Bizans ve Sırplar’ın, 1378’den sonra da İskenderiyeli Balşa beylerinin eline geçti'; '1417’de Osmanlılar ülkenin iç kesimindeki Berat şehri ve Kanina Kalesi ile birlikte' (1378 alt sınırı, gün yok)"},{f:"1378-01-01",t:"1417-01-01",d:"zeta",kesinlik:{f:"yil",t:"yil"},kaynak:"POSTIT-3 · ABİ MERKEZ: Avlonya — Kiesewetter s. 39-40: Hımara'da son Anjou kaydı Nisan 1283 ('l’ultima notizia su un dominio angioino su Himara'), sonrasını hiçbir Anjou belgesi anmaz; garnizonun Bizans tehdidi altında Butrinto'ya çekilmiş olması 'ben possibile' (kesin değil). TDV avlonya Hımara'yı Avlonya'nın üssü olarak anar; akıbet Avlonya'ya bağlandı, BEYANLI YAKLAŞIKLIK · TDV avlonya (M. Kiel): 'Ardından Bizans ve Sırplar’ın, 1378’den sonra da İskenderiyeli Balşa beylerinin eline geçti'; '1417’de Osmanlılar ülkenin iç kesimindeki Berat şehri ve Kanina Kalesi ile birlikte' · ÇELİŞKİ: TIB Kanina Balşa II için '1372' der; TDV esastır (1378 alt sınırı). TIB Kanina 1395/1400 Venedik satışını anar; TDV Avlonya için Balşa→1417 der, Venedik dilimi yazılmadı."},
     {f:"1912-11-28",t:"1939-04-07",d:"arnavutluk-bagimsiz",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin açılış kırılmasını anlatan kronoloji maddesi «Arnavutluk'un istiklâlinin ilânı — Avlonya'da İsmâil Kemali» (1912-11-28, yer kolu) kaynağı — TDV `arnavutluk` — AYNEN: \"28 Kasım 1912'de İsmâil Kemali, Avlonya'da Arnavutluk'un istiklâlini ilân etti\" · hassasiyet: GÜN · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},{f:"1939-04-07",t:"1943-09-08",d:"arnavutluk-italyan-koruma",kaynak:"Encyclopaedia Britannica ilgili ülke/tarih maddesi; Office of the Historian, Milestones; Library of Congress Country Studies"},{f:"1943-09-08",t:"1944-11-29",d:"arnavutluk-alman-himayesi",kaynak:"Encyclopaedia Britannica ilgili ülke/tarih maddesi; Office of the Historian, Milestones; Library of Congress Country Studies"},{f:"1944-11-29",t:"1991-04-29",d:"arnavutluk-halk-cumhuriyeti",kaynak:"DEVRALMA (DUNYA-1102 D adımı, 2 Kasım 2026): künye arnavutluk-halk-cumhuriyeti f ucunun kaynağı — TDV arnavutluk (ÖZET, kelimesi kelimesine DEĞİL): 29 Kasım 1944 kurtuluş; Mart 1946 anayasa ve Halk Cumhuriyeti · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil · önceki kaynak yasak listede, değiştirildi: Encyclopaedia Britannica ilgili ülke/tarih maddesi; Office of the Historian, Milestones; Library of Congress Country Studies"},{f:"1991-04-29",t:"2000-12-31",d:"arnavutluk-cumhuriyeti",kaynak:"Encyclopaedia Britannica ilgili ülke/tarih maddesi; Office of the Historian, Milestones; Library of Congress Country Studies"}],
  d:[{f:"1417-01-01", t:"1912-11-28"}] },
// kaynak: TDV "avlonya" md. — GÖVDE OKUNDU. Hımara'nın müstakil maddesi
//   YOK (`himara` ve `himare` ikisi de 302), ama Avlonya maddesi onu ADIYLA
//   anıyor: "1492'de **Himara isyanının** bastırılmasında üs olarak
//   kullanıldı." ⇒ 1492'de İSYAN bastırılıyorsa, o tarihte zaten Osmanlı
//   idaresi altındadır; isyan tâbiiyetin kanıtıdır, yokluğunun değil.
//   Fetih tarihi: aynı madde, Avlonya-Kanina-Berat ile birlikte **1417**.
// ✅ POSTIT-3 (18 Eki 2026): aşağıdaki teamül KALDIRILDI — zincir artık Avlonya'nın kaynaklı
//   zinciri (Kiesewetter 2015 + TDV avlonya), abi merkez kuralıyla. Eski gerekçe tarihçe olarak:
// 🔴 1281-1417 için `napoli` SEÇİMİ BİR TEAMÜLDÜR, ÖLÇÜM DEĞİL:
//   TDV Hımara'nın Osmanlı öncesini konuşmuyor. Veride aynı kıyının iki
//   komşusu (Avlonya 40,47 · Kanina 40,42 — 41 ve 46 km) `napoli`
//   kullanıyor; Epir tarafındaki komşular (Yanya · Arta · Parga) `bizans`.
//   Hımara ikisinin ARASINDA. Avlonya sancağına bağlı olduğu için kuzey
//   teamülü seçildi. ⚠️ Bu bir HÜKÜM DEĞİL TERCİHTİR; çürütülürse
//   `bizans`a çevrilmesi tek satırlık iştir.
// ⚠️ VE BİR ŞEY YAZILMADI, ÇÜNKÜ ŞEMA İFADE EDEMİYOR: Hımara sahili
//   Osmanlı döneminde tekrar tekrar isyan eden, imtiyazlı bir kıyıdır.
//   `d:` onu "doğrudan Osmanlı" gösteriyor — de jure doğru, de facto eksik.

{ ad:"Ayasaranda (Sarandë)", isg:[{f:"1913-03-14",t:"1914-03-31",d:"yunanistan",kesinlik:{"f":"ay","t":"ay"},kaynak:"D. J. Cassavetti, Hellas and the Balkan Wars (1914; archive.org cu31924028258824, okundu 30.12.2026), s. 155: Yanya’nın düşüşünden (6 Mart 1913) bir haftadan biraz uzun süre içinde Delvine, Ayasaranda, Ergiri, Premedi ve Tepedelen art arda işgal edildi · bitiş: Yunanistan 31 Mart 1914’e dek çekilmeyi üstlendi (Görice kaydındaki kaynak: Ago - Venxha 2025; bu oturumda yeniden okunmadı) · GEZI-OSMANLI8-3112",ic_not:"14 Mart hesaplanmış gündür (6 Mart + bir haftadan biraz fazla; BEYANLI YAKLAŞIKLIK). Mart 1914 sonrası Kuzey Epir özerk yönetiminin künyesi yok (borçta) · GEZI-OSMANLI8-3112"},{f:"1914-10-27",t:"1916-09-01",d:"yunanistan",kesinlik:{"f":"gun","t":"ay"},kaynak:"f: E. Begolli, AJIS 7/1 (2018), DOI 10.2478/ajis-2018-0005: Yunan hükûmeti güney Arnavutluk'un işgalini 27 Ekim 1914'te resmen ilan etti; Treccani, Enciclopedia Italiana, «Albania»: Yunan düzenli birlikleri güneyi tuttu. t: İtalyanların Eylül 1916'da gelişi (Begolli). BEYAN: şehre ait gün yok"},{f:"1916-09-01",t:"1920-08-03",d:"italya",kesinlik:{"f":"ay","t":"gun"},kaynak:"f: E. Begolli, Academic Journal of Interdisciplinary Studies 7/1 (2018), DOI 10.2478/ajis-2018-0005: İtalyan birlikleri Eylül-Ekim 1916'da Sarandë, Ergiri ve Përmet'i aldı. t: Treccani, Enciclopedia Italiana, «Albania»: Tiran protokolüyle İtalya Arnavutluk'u boşalttı (yalnız Sazan kaldı; gün m-017578, TDV). BEYAN: iç garnizonların çekiliş günü okunmadı, protokol günü yazıldı"}], tur:"sehir", lat:39.8750, lon:20.0053, g:0, k:4, m:"Delvine",
  kaynak:"bulunamadı — TDV'de müstakil madde YOK, Delvine md. yalnız konum veriyor",
  s:[{"f":"-0026-01-16","t":"0395-01-17","d":"roma-imp","kaynak":"ROMA-BALKAN-1113 (EMRELIC, 13 Kasım 2026) · eyalet Achaea (Epirus dâhil) · künye roma-imp (f -0026-01-16, t 0395-01-17): Augustus 16 Ocak MÖ 27 · Achaea (Epirus dâhil): Cassius Dio, Roman History 53.12.4 (Loeb Vol. VI, 1917; LacusCurtius, MÖ 27): halkın ve senatonun eyaletleri «Africa, Numidia, Asia, Greece with Epirus, the Dalmatian and Macedonian districts, Sicily…» ⇒ MÖ 27'de «Greece with Epirus» (Achaea) Roma eyaleti; künye roma-imp f -0026-01-16 ile örtüşür · BEYAN: MÖ 146 Korinthos yıkımı sonrası yönetim (Makedonya valisi) ve Epirus'un MÖ 167'deki yağması kaynak okunamadığından (Pausanias 7.16.10 metni alınamadı; tartışmalı) YAZILMADI, zincir MÖ 27'den başlar · eyalet geneli kaynak, şehre özgü kayıt yok ⇒ BEYANLI YAKLAŞIKLIK · varlık tanığı Pleiades 531019 «Onchesmos» (pleiades.stoa.org/places/531019, 0.6 km, Roma dönemi tanıklı; 13.11.2026 toplu JSON)"}, {"f":"0395-01-17","t":"1281-01-01","d":"bizans","kaynak":"ROMA-BALKAN-1113 (EMRELIC, 13 Kasım 2026) · eyalet Achaea (Epirus dâhil) · künye bizans (f 0330-05-11; zincir 395-01-17'de başlar) · TDV İslâm Ansiklopedisi «Balkanlar» (islamansiklopedisi.org.tr/balkanlar, 13.11.2026): «I. Theodosios’un (346-395) ölümünden önce devletin topraklarını iki oğlu arasında paylaştırması» ile kuzeybatı kısım (bugünkü Hırvatistan ve Slovenya) Batı'ya gitti, «gerisi ise Doğu Roma İmparatorluğu’nda (Bizans) kalmıştır». · BEYAN (395 sonrası Bizans sürekliliği): atlas, mevcut ilk dilime dek Bizans'ı SÜREKLİ yazar; Slav (V-VI. yy, TDV Balkanlar), Avar, Bulgar (681 Asparuh, TDV Bulgaristan), Frank/Latin, Sırp vb. el değişimleri bu yerleşim için tarihli kaynakla okunmadı, gösterilmedi ⇒ BEYANLI YAKLAŞIKLIK; delik bırakmamak için (KASA kararı) mevcut ilk dilime kadar uzatıldı."}, {"f":"1281-01-01","t":"1318-01-01","d":"epir-despotlugu","kesinlik":{"f":"yil","t":"yil"},"kaynak":"ABİ MERKEZ: Yanya — W. Miller, The Latins in the Levant (1908; archive.org cu31924028238297, okundu) s. 273-274, 280-281, 293-294: 1318'de Bizans'a bağlanma, 1349 Duşan, 1356'da Epir Despotluğu'nun yeniden kuruluşu; BEYANLI YAKLAŞIKLIK (yere özgü tanık yok; 1356 sonrası Arnavut beyleri ayrıca çizilmedi) · GEZI-OSMANLI3-3012 · eski kayıt kesintisiz ve kaynaksız bizans idi"}, {"f":"1318-01-01","t":"1349-01-01","d":"bizans","kesinlik":{"f":"yil","t":"yil"},"kaynak":"ABİ MERKEZ: Yanya — W. Miller, The Latins in the Levant (1908; archive.org cu31924028238297, okundu) s. 273-274, 280-281, 293-294: 1318'de Bizans'a bağlanma, 1349 Duşan, 1356'da Epir Despotluğu'nun yeniden kuruluşu; BEYANLI YAKLAŞIKLIK (yere özgü tanık yok; 1356 sonrası Arnavut beyleri ayrıca çizilmedi) · GEZI-OSMANLI3-3012 · eski kayıt kesintisiz ve kaynaksız bizans idi"}, {"f":"1349-01-01","t":"1356-01-01","d":"sirbistan-nemanjic","kesinlik":{"f":"yil","t":"yil"},"kaynak":"ABİ MERKEZ: Yanya — W. Miller, The Latins in the Levant (1908; archive.org cu31924028238297, okundu) s. 273-274, 280-281, 293-294: 1318'de Bizans'a bağlanma, 1349 Duşan, 1356'da Epir Despotluğu'nun yeniden kuruluşu; BEYANLI YAKLAŞIKLIK (yere özgü tanık yok; 1356 sonrası Arnavut beyleri ayrıca çizilmedi) · GEZI-OSMANLI3-3012 · eski kayıt kesintisiz ve kaynaksız bizans idi"}, {"f":"1356-01-01","t":"1430-10-09","d":"epir-despotlugu","kesinlik":{"f":"yil","t":"yil"},"kaynak":"ABİ MERKEZ: Yanya — W. Miller, The Latins in the Levant (1908; archive.org cu31924028238297, okundu) s. 273-274, 280-281, 293-294: 1318'de Bizans'a bağlanma, 1349 Duşan, 1356'da Epir Despotluğu'nun yeniden kuruluşu; BEYANLI YAKLAŞIKLIK (yere özgü tanık yok; 1356 sonrası Arnavut beyleri ayrıca çizilmedi) · GEZI-OSMANLI3-3012 · eski kayıt kesintisiz ve kaynaksız bizans idi"}, {"f":"1912-11-28","t":"1939-04-07","d":"arnavutluk-bagimsiz","kaynak":"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin açılış kırılmasını anlatan kronoloji maddesi «Arnavutluk'un istiklâlinin ilânı — Avlonya'da İsmâil Kemali» (1912-11-28, yer kolu) kaynağı — TDV `arnavutluk` — AYNEN: \"28 Kasım 1912'de İsmâil Kemali, Avlonya'da Arnavutluk'un istiklâlini ilân etti\" · hassasiyet: GÜN · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"}, {"f":"1939-04-07","t":"1943-09-08","d":"arnavutluk-italyan-koruma","kaynak":"Encyclopaedia Britannica ilgili ülke/tarih maddesi; Office of the Historian, Milestones; Library of Congress Country Studies"}, {"f":"1943-09-08","t":"1944-11-29","d":"arnavutluk-alman-himayesi","kaynak":"Encyclopaedia Britannica ilgili ülke/tarih maddesi; Office of the Historian, Milestones; Library of Congress Country Studies"}, {"f":"1944-11-29","t":"1991-04-29","d":"arnavutluk-halk-cumhuriyeti","kaynak":"DEVRALMA (DUNYA-1102 D adımı, 2 Kasım 2026): künye arnavutluk-halk-cumhuriyeti f ucunun kaynağı — TDV arnavutluk (ÖZET, kelimesi kelimesine DEĞİL): 29 Kasım 1944 kurtuluş; Mart 1946 anayasa ve Halk Cumhuriyeti · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil · önceki kaynak yasak listede, değiştirildi: Encyclopaedia Britannica ilgili ülke/tarih maddesi; Office of the Historian, Milestones; Library of Congress Country Studies"}, {"f":"1991-04-29","t":"2000-12-31","d":"arnavutluk-cumhuriyeti","kaynak":"Encyclopaedia Britannica ilgili ülke/tarih maddesi; Office of the Historian, Milestones; Library of Congress Country Studies"}],
  v:[{f:"1430-10-09",t:"1537-08-25",k:"Arvanid sancağı — nominal tâbiiyet",kid:"arvanid-sancagi",statu:"vassal"}],
  d:[{f:"1537-08-25", t:"1912-11-28"}] },
// 🔴 BU KAYIT BİR ÇIKARIMDIR — TDV'DE SARANDË MADDESİ YOKTUR.
//   Sınanan sluglar: `sarande` · `ayasaranda` → İKİSİ DE 302 (ölü).
//   Elde olan tek TDV cümlesi konumdur: "delvine" md. — "Bugünkü
//   Arnavutluk'un güneyinde **Saranda şehri civarında** Cer dağının
//   eteklerinde yer alan ... bir kasabadır."
//   ⇒ Sarandë, Delvine'nin limanı ve aynı sancağın kıyı ayağıdır; dönem
//     zinciri **Delvine'den kopyalandı**, bağımsız kaynağı YOKTUR.
//   Emsal: koordinatörün Margiliç kaydı ve `yerlesimler_hindistan.js`
//   Asîrgarh kaydı — aynı biçimde damgalanmış çıkarım.
// NİÇİN YİNE DE YAZILDI: bu noktanın 28,8 km yakınındaki tek kayıt
//   **Korfu (VENEDİK)**. Yazılmazsa Sarandë kıyısı 1281'den 1797'ye kadar
//   Venedik boyanmaya devam eder — yani "bilmiyorum" demenin bedeli boş
//   bir harita değil, YANLIŞ BOYANMIŞ bir haritadır.
//   ⚠️ Çürütülürse silinsin; ama silinmeden önce yerine bir nokta konsun.

{ ad:"Souli (Sûli)",isg:[{f:"1913-03-06",t:"1913-11-14",d:"yunanistan",kaynak:"yanya"}], tur:"kale", lat:39.4167, lon:20.6167, g:0, k:4, m:"Yanya",
  kaynak:"aydonat",
  s:[{"f":"1281-01-01","t":"1318-01-01","d":"epir-despotlugu","kesinlik":{"f":"yil","t":"yil"},"kaynak":"ABİ MERKEZ: Yanya — W. Miller, The Latins in the Levant (1908; archive.org cu31924028238297, okundu) s. 273-274, 280-281, 293-294: 1318'de Bizans'a bağlanma, 1349 Duşan, 1356'da Epir Despotluğu'nun yeniden kuruluşu; BEYANLI YAKLAŞIKLIK (yere özgü tanık yok; 1356 sonrası Arnavut beyleri ayrıca çizilmedi) · GEZI-OSMANLI3-3012 · eski kayıt kesintisiz ve kaynaksız bizans idi"}, {"f":"1318-01-01","t":"1349-01-01","d":"bizans","kesinlik":{"f":"yil","t":"yil"},"kaynak":"ABİ MERKEZ: Yanya — W. Miller, The Latins in the Levant (1908; archive.org cu31924028238297, okundu) s. 273-274, 280-281, 293-294: 1318'de Bizans'a bağlanma, 1349 Duşan, 1356'da Epir Despotluğu'nun yeniden kuruluşu; BEYANLI YAKLAŞIKLIK (yere özgü tanık yok; 1356 sonrası Arnavut beyleri ayrıca çizilmedi) · GEZI-OSMANLI3-3012 · eski kayıt kesintisiz ve kaynaksız bizans idi"}, {"f":"1349-01-01","t":"1356-01-01","d":"sirbistan-nemanjic","kesinlik":{"f":"yil","t":"yil"},"kaynak":"ABİ MERKEZ: Yanya — W. Miller, The Latins in the Levant (1908; archive.org cu31924028238297, okundu) s. 273-274, 280-281, 293-294: 1318'de Bizans'a bağlanma, 1349 Duşan, 1356'da Epir Despotluğu'nun yeniden kuruluşu; BEYANLI YAKLAŞIKLIK (yere özgü tanık yok; 1356 sonrası Arnavut beyleri ayrıca çizilmedi) · GEZI-OSMANLI3-3012 · eski kayıt kesintisiz ve kaynaksız bizans idi"}, {"f":"1356-01-01","t":"1430-10-09","d":"epir-despotlugu","kesinlik":{"f":"yil","t":"yil"},"kaynak":"ABİ MERKEZ: Yanya — W. Miller, The Latins in the Levant (1908; archive.org cu31924028238297, okundu) s. 273-274, 280-281, 293-294: 1318'de Bizans'a bağlanma, 1349 Duşan, 1356'da Epir Despotluğu'nun yeniden kuruluşu; BEYANLI YAKLAŞIKLIK (yere özgü tanık yok; 1356 sonrası Arnavut beyleri ayrıca çizilmedi) · GEZI-OSMANLI3-3012 · eski kayıt kesintisiz ve kaynaksız bizans idi"}, {"f":"1913-11-14","t":"1973-06-01","d":"yunanistan","kaynak":"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin açılış kırılmasını anlatan kronoloji maddesi «Atina Antlaşması: Yunanistan ile barış ve Selanik-Yanya'nın devri» (1913-11-14, yer kolu) kaynağı — TDV İslâm Ansiklopedisi: yunanistan · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"}, {"f":"1973-06-01","t":"2000-12-31","d":"yunanistan-cumhuriyeti","kaynak":"Britannica 'Greece' (1973-06-01 cunta monarsiyi kaldirdi; 1974-12-08 referandum)"}],
  d:[{f:"1430-10-09",t:"1913-11-14"}] },
// 🔴 ŞARTNAMENİN HİPOTEZİ ÖLÇÜLDÜ VE **ÇÜRÜDÜ** — `devletsiz` YAZILMADI.
//   Şartname: "Souli'de kaynak konuşuyor — o hâlde `devletsiz` olmalı,
//   ama kararı kaynağı okuduktan sonra ver." Kaynak okundu; **konuşuyor,
//   ama başka bir şey söylüyor.**
//   TDV "aydonat" md.: "Kāmûsü'l-a'lâm'da, **dağlık Souli nahiyesinin**
//    cesur yerleşimcilerinin Yanya'nın güçlü veziri Tepedelenli Ali
//    Paşa'ya karşı verdikleri acı mücadeleden ... bahsedilir."
//   TDV "tepedelenli-ali-pasa" md.: "Ali Paşa, Güney Arnavutluk-Epir
//    dağlık kıyı bölgelerinde yaşayan hıristiyan **Sulyotlar**'a karşı
//    bunların tamamen imhasıyla neticelenen kanlı bir mücadeleye girişti
//    (1788-1800). Batı'da ... kahramanlar diye takdim edilen Sulyotlar'ın,
//    Adriyatik dağlık bölgelerinin denetim altında tutulmasıyla ilgili
//    **genel devlet politikası uyarınca kontrol altına alındıkları
//    açıktır**."
//   ⇒ TDV Souli'yi bir DEVLET ya da tanınmış bir özerklik olarak DEĞİL,
//     **Osmanlı nahiyesi + isyancı topluluk** olarak tarif ediyor.
//   `§11` sınavı: *"kaynak AÇIKÇA konuşuyorsa devletsiz, SUSUYORSA
//   veri-yok"* — burada kaynak konuşuyor ve **"nahiye" diyor.** Çukotka
//   vakasındaki "hiçbir zaman tâbi olmadı" cümlesinin karşılığı YOK.
//   ⇒ `kasitli_bosluk` YAZILMADI. `§4`: "TDV maddesi varsa başkasına
//     dayanma; çelişirse TDV esastır."
// ⚠️ AMA EKSİK OLAN ŞEY KAYDA GEÇİYOR: Suliot konfederasyonunun ~1600-1803
//   arası fiilî özerkliği akademik literatürde tartışılmaz. Bizim şemamız
//   "de jure Osmanlı, de facto özerk"i İFADE EDEMİYOR (`isg:` yalnız işgal
//   içindir ve motor onu okumaz). Bu bir VERİ MODELİ eksiğidir, bir kaynak
//   eksiği değil. Koordinatöre ayrıca bildirildi.
// HARİTA DEĞERİ: Souli, Parga'nın (VENEDİK) doğusundaki dağlık iç kesimde.
//   Yazılmasaydı Parga'nın peteği içeriye doğru uzanmaya devam ederdi.

{ ad:"İgumenitsa (Gomenice)",isg:[{f:"1913-03-06",t:"1913-11-14",d:"yunanistan",kaynak:"yanya"}], tur:"sehir", lat:39.5042, lon:20.2650, g:0, k:4, m:"Yanya",
  kaynak:"bulunamadı — TDV'de müstakil madde YOK (`igumenitsa` 302); Çamlık bölgesi Aydonat md.nden çıkarım",
  s:[{"f":"1281-01-01","t":"1318-01-01","d":"epir-despotlugu","kesinlik":{"f":"yil","t":"yil"},"kaynak":"ABİ MERKEZ: Yanya — W. Miller, The Latins in the Levant (1908; archive.org cu31924028238297, okundu) s. 273-274, 280-281, 293-294: 1318'de Bizans'a bağlanma, 1349 Duşan, 1356'da Epir Despotluğu'nun yeniden kuruluşu; BEYANLI YAKLAŞIKLIK (yere özgü tanık yok; 1356 sonrası Arnavut beyleri ayrıca çizilmedi) · GEZI-OSMANLI3-3012 · eski kayıt kesintisiz ve kaynaksız bizans idi"}, {"f":"1318-01-01","t":"1349-01-01","d":"bizans","kesinlik":{"f":"yil","t":"yil"},"kaynak":"ABİ MERKEZ: Yanya — W. Miller, The Latins in the Levant (1908; archive.org cu31924028238297, okundu) s. 273-274, 280-281, 293-294: 1318'de Bizans'a bağlanma, 1349 Duşan, 1356'da Epir Despotluğu'nun yeniden kuruluşu; BEYANLI YAKLAŞIKLIK (yere özgü tanık yok; 1356 sonrası Arnavut beyleri ayrıca çizilmedi) · GEZI-OSMANLI3-3012 · eski kayıt kesintisiz ve kaynaksız bizans idi"}, {"f":"1349-01-01","t":"1356-01-01","d":"sirbistan-nemanjic","kesinlik":{"f":"yil","t":"yil"},"kaynak":"ABİ MERKEZ: Yanya — W. Miller, The Latins in the Levant (1908; archive.org cu31924028238297, okundu) s. 273-274, 280-281, 293-294: 1318'de Bizans'a bağlanma, 1349 Duşan, 1356'da Epir Despotluğu'nun yeniden kuruluşu; BEYANLI YAKLAŞIKLIK (yere özgü tanık yok; 1356 sonrası Arnavut beyleri ayrıca çizilmedi) · GEZI-OSMANLI3-3012 · eski kayıt kesintisiz ve kaynaksız bizans idi"}, {"f":"1356-01-01","t":"1430-10-09","d":"epir-despotlugu","kesinlik":{"f":"yil","t":"yil"},"kaynak":"ABİ MERKEZ: Yanya — W. Miller, The Latins in the Levant (1908; archive.org cu31924028238297, okundu) s. 273-274, 280-281, 293-294: 1318'de Bizans'a bağlanma, 1349 Duşan, 1356'da Epir Despotluğu'nun yeniden kuruluşu; BEYANLI YAKLAŞIKLIK (yere özgü tanık yok; 1356 sonrası Arnavut beyleri ayrıca çizilmedi) · GEZI-OSMANLI3-3012 · eski kayıt kesintisiz ve kaynaksız bizans idi"}, {"f":"1913-11-14","t":"1973-06-01","d":"yunanistan","kaynak":"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin açılış kırılmasını anlatan kronoloji maddesi «Atina Antlaşması: Yunanistan ile barış ve Selanik-Yanya'nın devri» (1913-11-14, yer kolu) kaynağı — TDV İslâm Ansiklopedisi: yunanistan · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"}, {"f":"1973-06-01","t":"2000-12-31","d":"yunanistan-cumhuriyeti","kaynak":"Britannica 'Greece' (1973-06-01 cunta monarsiyi kaldirdi; 1974-12-08 referandum)"}],
  d:[{f:"1430-10-09",t:"1913-11-14"}] },
// 🔴 ÇIKARIM — DAMGALANIYOR. TDV'de İgumenitsa maddesi yok.
//   Dayanak: TDV "aydonat" md. bölgeyi bir bütün olarak anlatıyor —
//   "Kapalı dağ köylerinde Arnavutça hâlâ ... konuşulmakta ve bu kesime
//    halk arasında aynı zamanda 'çamlık' demek olan **Tsamouria**
//    (Chamouria) denilmektedir" · "Balkan savaşları boyunca 1913'ün
//    başlarında Yunan ordusu **bütün Çamlık (Tsamouria) bölgesini işgal
//    etti**."
//   İgumenitsa bu bölgenin limanıdır; dönem zinciri Aydonat/Margiliç ile
//   AYNI. Bağımsız kaynağı yoktur.
// ⚠️ 1913-03-06 seçimi: TDV "1913'ün başları" diyor, gün vermiyor. Veride
//   Yanya · Parga · Aydonat · Margiliç dördü de 1913-03-06 kullanıyor
//   (Yanya'nın düşüşü) ⇒ teamüle uyuldu, yeni kırılma AÇILMADI.

{ ad:"Filat (Filiates)",isg:[{f:"1913-03-06",t:"1913-11-14",d:"yunanistan",kaynak:"yanya"}], tur:"sehir", lat:39.6053, lon:20.3175, g:0, k:4, m:"Yanya",
  kaynak:"bulunamadı — TDV'de müstakil madde YOK (`filat` ve `filates` 302); Çamlık bölgesi Aydonat md.nden çıkarım",
  s:[{"f":"1281-01-01","t":"1318-01-01","d":"epir-despotlugu","kesinlik":{"f":"yil","t":"yil"},"kaynak":"ABİ MERKEZ: Yanya — W. Miller, The Latins in the Levant (1908; archive.org cu31924028238297, okundu) s. 273-274, 280-281, 293-294: 1318'de Bizans'a bağlanma, 1349 Duşan, 1356'da Epir Despotluğu'nun yeniden kuruluşu; BEYANLI YAKLAŞIKLIK (yere özgü tanık yok; 1356 sonrası Arnavut beyleri ayrıca çizilmedi) · GEZI-OSMANLI3-3012 · eski kayıt kesintisiz ve kaynaksız bizans idi"}, {"f":"1318-01-01","t":"1349-01-01","d":"bizans","kesinlik":{"f":"yil","t":"yil"},"kaynak":"ABİ MERKEZ: Yanya — W. Miller, The Latins in the Levant (1908; archive.org cu31924028238297, okundu) s. 273-274, 280-281, 293-294: 1318'de Bizans'a bağlanma, 1349 Duşan, 1356'da Epir Despotluğu'nun yeniden kuruluşu; BEYANLI YAKLAŞIKLIK (yere özgü tanık yok; 1356 sonrası Arnavut beyleri ayrıca çizilmedi) · GEZI-OSMANLI3-3012 · eski kayıt kesintisiz ve kaynaksız bizans idi"}, {"f":"1349-01-01","t":"1356-01-01","d":"sirbistan-nemanjic","kesinlik":{"f":"yil","t":"yil"},"kaynak":"ABİ MERKEZ: Yanya — W. Miller, The Latins in the Levant (1908; archive.org cu31924028238297, okundu) s. 273-274, 280-281, 293-294: 1318'de Bizans'a bağlanma, 1349 Duşan, 1356'da Epir Despotluğu'nun yeniden kuruluşu; BEYANLI YAKLAŞIKLIK (yere özgü tanık yok; 1356 sonrası Arnavut beyleri ayrıca çizilmedi) · GEZI-OSMANLI3-3012 · eski kayıt kesintisiz ve kaynaksız bizans idi"}, {"f":"1356-01-01","t":"1430-10-09","d":"epir-despotlugu","kesinlik":{"f":"yil","t":"yil"},"kaynak":"ABİ MERKEZ: Yanya — W. Miller, The Latins in the Levant (1908; archive.org cu31924028238297, okundu) s. 273-274, 280-281, 293-294: 1318'de Bizans'a bağlanma, 1349 Duşan, 1356'da Epir Despotluğu'nun yeniden kuruluşu; BEYANLI YAKLAŞIKLIK (yere özgü tanık yok; 1356 sonrası Arnavut beyleri ayrıca çizilmedi) · GEZI-OSMANLI3-3012 · eski kayıt kesintisiz ve kaynaksız bizans idi"}, {"f":"1913-11-14","t":"1973-06-01","d":"yunanistan","kaynak":"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin açılış kırılmasını anlatan kronoloji maddesi «Atina Antlaşması: Yunanistan ile barış ve Selanik-Yanya'nın devri» (1913-11-14, yer kolu) kaynağı — TDV İslâm Ansiklopedisi: yunanistan · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"}, {"f":"1973-06-01","t":"2000-12-31","d":"yunanistan-cumhuriyeti","kaynak":"Britannica 'Greece' (1973-06-01 cunta monarsiyi kaldirdi; 1974-12-08 referandum)"}],
  d:[{f:"1430-10-09",t:"1913-11-14"}] },
// 🔴 ÇIKARIM — İgumenitsa ile aynı gerekçe ve aynı damga.
//   Filat, Margiliç'in 10,5 km kuzeyinde, Çamlık'ın iç kesimindeki kaza
//   merkezidir; TDV bölgeyi anlatıyor ama bu kasabayı ADIYLA anmıyor.
// ⚠️ HARİTA DEĞERİ DÜŞÜK, VE BU AÇIKÇA YAZILIYOR: en yakın komşuları zaten
//   Osmanlı (Margiliç 10,5 km · Aydonat 23 km). Boyamayı neredeyse hiç
//   değiştirmez; yazılma sebebi Delvine ile Margiliç arasındaki 52 km'lik
//   zincirin bir halkası olmasıdır. Silinirse harita bozulmaz.

];
