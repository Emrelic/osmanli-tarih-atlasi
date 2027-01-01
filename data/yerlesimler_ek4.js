// =====================================================================
// HAMÂD DOLGUSU — ölçülmüş bir kararın uygulanması
// PETEK/NOKTA oturumu · 3 Ağustos 2026
// =====================================================================
// ⚠️ HENÜZ CANLI DEĞİL — `arac/girdi.py` GIRDI_DOSYALARI'na EKLENMEDİ.
// ⚠️ Koşu 12:43:31'de girdinin anlık görüntüsünü aldı; bağlı dosyaların
//    hiçbirine dokunulmadı. Bu dosya bağlı DEĞİL, koşuyu bozmaz.
// 🔴 OTURUM 0'A: bağlarken `denetle.py` `BEKLENEN_SAHIPSIZ` **55 → 56**.
//
// ── KARAR NASIL VERİLDİ ─────────────────────────────────────────────
// Soru aylarca ikili kaldığı için cevaplanamıyordu: *"Hamâd Osmanlı
// bâdiyesi mi, devletsiz aşiret çölü mü?"* Koordinatör soruyu ölçülebilir
// hâle getirmeyi istedi; ölçüm şunu gösterdi (`ILERLEME.md` PARTİ 5):
//
//   HAMÂD kutusu 30,5-35,0K / 36,5-42,5D · 248.342 km²
//   1600'de 182.881 km² (%74) OSMANLI boyanıyor
//   — ve bunu kimse KARAR VEREREK yapmadı: çevredeki vaha kasabaları
//     (Tedmür · Âne · Hît · Deyrizor · Şam) Osmanlı olduğu için petekleri
//     ortalama 121 km, en uzağı 268 km çöle uzanıyor.
//
// 🔴 BULGUNUN KENDİSİ: **hiçbir şey yapmamak tarafsız değildi.**
//    182.881 km² için "Osmanlı bâdiyesi" demek zaten verilmiş bir karardı;
//    verilmemiş olan yalnız onun BİLİNÇLİ olmasıydı. Motor boşluğu
//    komşunun kimliğiyle doldurduğu için her ölçülmemiş boşluk sessizce
//    verilmiş bir hükümdür.
//
// ── NİÇİN TEK NOKTA, NİÇİN İKİNCİSİ DEĞİL (koordinatörün hükmü) ─────
// Osmanlı Bâdiyetü'ş-Şâm'da YOK DEĞİLDİ: emîrü'l-bâdiye vardı, Aneze ve
// Şammar'a tahsisat ödeniyordu, Hac yolu ve menzil kaleleri korunuyordu.
// Ama bu **güzergâh ve vaha denetimiydi**, iç çölün idaresi değil.
// Ölçüm bunu zaten söylüyor: Hamâd'ı yutan noktaların HEPSİ gerçek Osmanlı
// merkezleri. Bir dolgu iç çölü açar, kenarı ve güzergâhı Osmanlı bırakır.
//   %74 → %52  ← tam olarak bu tablo
//   %74 → %32  ← İKİNCİ nokta bunu verirdi ve FAZLA olurdu; Tedmür'ün ve
//                Âne'nin gerçekten yönettiği yeri de sahipsiz yapardı.
// 📌 Kuzey Arabistan'da beş dolgu kabul edildi çünkü orada güzergâh bile
//    yoktu; burada var. Aynı araç, farklı doz.
//
// ── ÖLÇÜLMÜŞ SABİT — sonraki çöl kararlarında kullanılacak ──────────
// 🔴 **Bir sahipsiz dolgu noktası ~46.000-54.000 km² döndürüyor.**
//    Konuma göre ölçülen değerler (Osmanlı'dan DÜŞEN alan):
//      Rutbe hizası  33,05/40,28   53.913 km² (%21,7)   ← seçilen
//      Hamâd kuzeyi  33,80/39,00   49.774 km² (%20,0)
//      kutu merkezi  32,75/39,50   46.121 km² (%18,6)
//      Hamâd güneyi  31,50/40,50   33.414 km² (%13,5)
//    Bu sayı artık tahmin değil; çölde nokta sevkinin birim etkisidir.
// ⚠️ `§3.5.1` öbür uç da ölçüldü: nokta toplam 63.765 km²'yi sahipsiz
//    yapar; bunun 9.852 km²'si ZATEN sahipsizdi ⇒ **net yeni boşluk
//    53.913 km²**. Suriye ile Irak arasını açıyor ama kenarları değil
//    ortayı açıyor — kasabalar ve güzergâh Osmanlı kalıyor.
//
// ── ÖN KOŞULLAR ─────────────────────────────────────────────────────
// maske ✓ içeride (33,05/40,28 ve çevresinde 25 örnek noktanın 25'i kara)
// 3 km  ✓ en yakın nokta **220,05 km** (Âne) — depodaki en izole kayıt
// renk  — gerekmiyor: hiç `s:` yok
// Değişmez 2 ✓ hiç `d:`/`v:` yok ⇒ KIRILMA ÜRETMİYOR, borç sıfır
// Değişmez 1 — KASITLI sahipsiz; `Vâdî Sirhân` · `Rub'ul Hâlî kuzeyi` ile
//   aynı sınıf. Sayaç 55 → 56.
// 📌 `kasitli_bosluk:` YAZILMADI ve sebebi ölçüldü (PARTİ 2a):
//   `denetle_bosluk.py:251` ilk süzgeci **kalıcı sahipsizliği** zaten
//   yakalıyor (`not (d or v or s)` → "KASITLI SAHİPSİZ"), bayrağa hiç
//   sıra gelmiyor. Vâdî Sirhân'da da yazılmamıştı. Bayrak yalnız DÖNEMİ
//   OLAN noktalar için gerekli.
// =====================================================================

window.YERLESIMLER_EK4 = [

{ ad:"Hamâd (Bâdiyetü'ş-Şâm içi)", tur:"bolge", lat:33.05, lon:40.28, g:0, k:0, d:[], kasitli_bosluk:true, bos:"kabile", neden:"Hamâd, Suriye Çölü'nün iç kesimidir ve bedevi aşiretlerin (Rüvele, Anize) göçer denetimindeydi, yerleşik devlet idaresi yoktu.",
  kaynak:"KAYIT: 1921+ dönemi (post-it #252) — TDV İslâm Ansiklopedisi, 'Irak' (irak--ulke): «14 Temmuz 1958’de gerçekleştirilen bir darbe ile Irak’ta krallığa son vererek cumhuriyet ilân eden General Abdülkerîm Kāsım» · BEYANLI YAKLAŞIKLIK: aynı", s:[{f:"1921-08-23",t:"1958-07-14",d:"irak-kralligi",kaynak:"TDV İslâm Ansiklopedisi, 'Irak' (irak--ulke): «İngiltere 23 Ağustos 1921’de Şerîf Hüseyin’in oğlu Faysal’ı kral sıfatıyla tahta çıkardı» · BEYANLI YAKLAŞIKLIK: çöl noktası için yerleşim tanıklığı yok; aidiyet noktanın (33,05K 40,28D) Irak sınır hattının içinde kalmasından"},{f:"1958-07-14",t:"2000-12-31",d:"irak-cumhuriyeti",kaynak:"TDV İslâm Ansiklopedisi, 'Irak' (irak--ulke): «14 Temmuz 1958’de gerçekleştirilen bir darbe ile Irak’ta krallığa son vererek cumhuriyet ilân eden General Abdülkerîm Kāsım» · BEYANLI YAKLAŞIKLIK: aynı"}],
  ic_not:"gece kararı (18 Aralık 2026, post-it #252): Osmanlı devri sahipsiz kararı AYNEN (d:[]); 1921 sonrası modern devlet sınırı çölü de kapsar, sahipsiz bırakılınca haritada Suriye-Irak hattında delik oluşuyordu (not dairesinin ızgara ölçümü: %62'sine en yakın sahnedeki nokta Hamâd). 1918-1921 arası dokunulmadı (bu nokta için kaynak aranmadı)." },

// =====================================================================
// 0038/H-0002 — NECEF'İN GÜNEYBATISI (29-32,5K / 40,5-44,5D) BOŞLUĞU
// =====================================================================
// Emre ekran görüntüsüyle sordu: kutu içinde tur:"bolge" nokta SIFIR,
// kutu merkezini (30,75/42,50) Necef'in peteği 221,3 km'den emiyor —
// aynı "noktasız bölge en yakın peteğe emilir" sınıfı (§2), Hamâd/Vâdî
// Sirhân ile birebir aynı desen, yalnız BU kare atlanmış.
// 3 km mükerrer taraması: her iki ad da (ve alternatif yazımları) 0 eşleşme
// (`_yer_ara.py`, iki yazımla da) — en yakın gerçek nokta >170 km, çakışma
// riski yok.
// 🔴 GECİKME: bu kayıt çalışan üretim koşusuna (PID 7788) girmez — girdi
// koşu başında fotoğraflandı. Bir sonraki koşuda görünür.
{ ad:"Widyân (el-Widyân)", tur:"bolge", lat:31.20, lon:41.50, g:0, k:0, d:[], s:[{"f":"1932-09-18","t":"2000-12-31","d":"suudi-arabistan","kaynak":"POSTIT-479: çağdaş egemenlik (Natural Earth 10m nokta-içinde-çokgen: SAU); modern sınır belgeli çağ (Emre çöl kuralı 21.12.2026); antlaşma metinleri OKUNMADI. BEYANLI YAKLAŞIKLIK."}], kasitli_bosluk:true, bos:"kabile",
  kaynak:"USGS Bulletin 2202-E, 'Petroleum Geology and Total Petroleum Systems of the...' (pubs.usgs.gov) — 'Widyan Basin includes the Western and Southwestern Deserts of Iraq... extends from Al-Anbar province... across the deserts of Karbala and Najaf to the borders with Saudi Arabia'",
  neden:"Necef'in güneybatısındaki bu çöl platosu (Widyan havzası) yerleşik devlet idaresi taşımaz, göçer bedevi aşiretlerin denetimindeydi — Hamâd/Vâdî Sirhân ile aynı sınıf." },
{ ad:"Nuhayb (Nukhayb)", tur:"bolge", lat:32.04, lon:42.25, g:0, k:0, d:[], s:[{f:"1923-07-24", t:"1958-07-14", d:"irak-kralligi", kaynak:"POSTIT-479: çağdaş egemenlik (Natural Earth 10m nokta-içinde-çokgen: IRQ); modern sınır belgeli çağ (Emre çöl kuralı 21.12.2026); antlaşma metinleri OKUNMADI. BEYANLI YAKLAŞIKLIK. · TOPLUKURAL-0101: başlangıç 3 Ekim 1932’den alındı: bağımsızlık günü toprak kazancı değildir. US Department of State, International Boundary Study 111, Iraq–Saudi Arabia (library.law.fsu.edu/Digital-Collections/LimitsinSeas/pdf/ibs111.pdf, okundu 01.01.2027): Irak–Necid sınırını 2 Aralık 1922 Ukayr Protokolü çizdi; Irak’ın öteki yerleriyle aynı gün, Lozan imzası · Koşu 1231b'ye yetişmedi; 1231b'den sonraki ilk tam koşuda görünür."}, {f:"1958-07-14", t:"2000-12-31", d:"irak-cumhuriyeti", kaynak:"POSTIT-479: çağdaş egemenlik (Natural Earth 10m nokta-içinde-çokgen: IRQ); modern sınır belgeli çağ (Emre çöl kuralı 21.12.2026); antlaşma metinleri OKUNMADI. BEYANLI YAKLAŞIKLIK."}], kasitli_bosluk:true, bos:"kabile",
  kaynak:"coğrafi konum: 32°02'28\"K 42°15'17\"D (genel coğrafi bilgi, tartışmasız) + Darb Zübeyde hac güzergâhı akademik literatürü (UNESCO Dünya Mirası aday listesi, whc.unesco.org) — Nuhayb bölgesi tarihen Şammar/Aneze aşiret denetimindeydi (en.wikipedia.org/wiki/Nukhayb, TEK BAŞINA dayanak SAYILMADI, yalnız tarafları doğrulamak için kullanıldı); Osmanlı dönemine ÖZGÜ doğrudan akademik kaynak BULUNAMADI",
  neden:"Necef'in peteğinin 221 km'ye kadar yetiştiği bölgede gerçek, tarihî bir vaha/kuyu; yerleşik idare yoktu, göçer aşiret denetimindeydi." },

// =====================================================================
// ZAPOROJYE SEÇİ — `zaporojye` kimliğine İLK GÖVDE
// =====================================================================
// RENK'in raporu: `renkler.py:643` `"zaporojye": ("Zaporojye Kazak
// Hetmanlığı", "#8c92fe")` tanımlı, `devletler.js` künyesi tam
// (1552-01-01 → 1775-06-16, başkent Zaporojye Seçi), ama **veride kullanım
// SIFIR** — "① EKSİK, GÖVDE BEKLENMİYOR" diye işaretlenmişti. Bu kayıt o
// bayrağı kapatıyor: ölçüldü, nokta **33.669 km²** kapıyor.
//
// 🔴 AMA KOORDİNATÖRÜN VERDİĞİ ÜÇ HÜCREYE DEĞİL — ölçüm başka yeri gösterdi.
// Sevkte "8·10·13'ü açabilirsin, zaporojye kimliği var" deniyordu. Ölçtüm:
//   hücre 8  (48-50K/38-40D, Donets)      Seç'e **317 km**
//   hücre 10 (46-48K/42-44D, aşağı Don)   Seç'e **604 km**
//   hücre 13 (48-50K/36-38D, Harkov)      Seç'e **191 km**
// TDV `ukrayna`: Seç, Dinyeper'in **çağlayanları (Porog) bölgesinde** ~1552'de
// kuruldu; **"Don Kazakları ayrı bir topluluktu, farklı coğrafî bölgede."**
// `devletler.js` özeti de aynı şeyi söylüyor: *"Dinyeper aşağısında."*
// ⇒ Üç hücreye `zaporojye` yazmak, kimliği 200-600 km uzağa taşımak olurdu —
//   Kırım'ı olmadığı yere taşımaktan farkı olmazdı. Onlar AÇILMADI (aşağıda).
//
// ── 1654 PEREYASLAV: İKİ UÇ DA GÖSTERİLDİ, KARAR YAZILMADI ──────────
// Koordinatör "benim yerime karar verme ama iki ucu da göster" dedi.
//   UÇ A — 1654'ten `s:rusya`:
//     TDV `ukrayna`: Pereyaslav ile Ukrayna "Moskova'nın hâkimiyetine girdi;
//     antlaşma sadece himaye değil TÂBİYET anlamına geliyordu."
//     ⇒ `zaporojye` gövdesi 102 yıla (1552-1654) iner.
//     ✗ Ama `devletler.js` künyesi 1775'e kadar yaşatıyor ve kendi
//       kronolojisinde *"1711 bir kesimi Osmanlı himayesine sığındı
//       (Aleşki Seçi)"* yazıyor — 1654'te bitmiş bir devlet 1711'de
//       Osmanlı'ya sığınamaz.
//   UÇ B — 1775'e kadar `zaporojye`:
//     ⇒ gövde 223 yıl; künyeyle ve `§3.5` ömür kuralıyla tam uyumlu.
//     ✓ Ve TDV'nin kendi cümlesi bunu destekliyor: 1667 Andrusova'dan sonra
//       Ukrayna ÜÇE bölünür — Sağ Yaka Lehistan, Sol Yaka Rusya, **güney
//       Kırım Hanlığı üzerinden Osmanlı nüfuzunda.** SEÇ GÜNEYDEDİR.
// 🔴 ÇELİŞKİYİ ÇÖZEN AYRIM: Pereyaslav **HETMANLIĞI** (Sol Yaka) bağladı,
//    **SEÇ'i** (aşağı Dinyeper, güney) değil. İkisi aynı adı taşıyan iki
//    ayrı şeydir. Bu kayıt SEÇ'tir ⇒ UÇ B yazıldı.
//    ⚠️ Sol Yaka Hetmanlığı için ayrı bir nokta açılırsa UÇ A geçerlidir;
//      o nokta bu kaydın zincirini KOPYALAMAMALI.
//
// ── ÖN KOŞULLAR ─────────────────────────────────────────────────────
// maske ✓ · 3 km ✓ en yakın 95,8 km (Yediçkul bozkırı)
// renk  ✓ `altinorda` · `kirim` · `zaporojye` · `rusya` — dördü de BOYALAR'da
// Değişmez 2 ✓ hiç `d:`/`v:` yok ⇒ KIRILMA ÜRETMİYOR, borç sıfır
// Değişmez 1 ✓ 1281→1923 KESİNTİSİZ (sahipsiz sayacına katkı YOK)
// 📌 1502-03-01 `Bozkır (Deşt-i Kıpçak)`tan; 1552-01-01 ve 1775-06-16
//    `devletler.js` künyesinin kendi tarihleri.
{ ad:"Zaporojye Seçi","isg":[{"f":"1941-10-04","t":"1943-10-14","d":"almanya","kaynak":"Освобождение городов: Справочник (M. L. Dudarenko ve ark., Moskova: Voyenizdat, 1985; militera.lib.ru/h/liberation), «ЗАПОРОЖЬЕ»: işgal 4 Ekim 1941, geri alınış 14 Ekim 1943."}], v:[{"f":"1502-06-01","t":"1552-01-01","k":"Kırım Hanlığı","kid":"kirim","statu":"gevsek","himaye":true,"kaynak":"Başlangıç: TDV «kirim» ve «altin-orda-hanligi» yalnız 1502 der (depodaki önbellekten okundu); A. Başer, Harvard Ukrainian Studies 36/1-2 (okundu) Saray’ın yıkılışını 1502’ye koyar. 1 Mart gün değil, sıra işaretidir · GUN-BEYAN-3112 · ÖNCEKİ: Emre kararı D (13 Eyl 2026, oturumlar/KOSU10-SONRASI.md 0043/H-0003): hanlığın bozkır/nüfuz alanı GEVŞEK HİMAYE. TDV `kirim`: 'Nogaylar'ın hana tâbiiyeti gevşek olup bunlar hanlık iddiasında bulunanlarla yahut Ruslar ve Kazaklar'la birleşerek…' (denetim/ARASTIRMA-KIRIM-0912.md ③). Pencere = s:kirim ∩ Kırım'ın Osmanlı tâbiliği 1475-06-06 (Kefe fethi, olaylar.js) → 1774-07-21 (Küçük Kaynarca, olaylar.js); dışı s:kirim kaldı.","kesinlik":{"f":"yil"}}], neden:"VERI-KIRIM 14 Eyl 2026 ③ (Emre kararı D): s:kirim ∩ 1475-06-06→1774-07-21 → v: gevşek himaye (kid kirim, statu gevsek, himaye:true).", tur:"kale", lat:47.75, lon:34.80, g:0, k:1, d:[],
  s:[{f:"1281-01-01",t:"1502-06-01",d:"altinorda",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin kapanış kırılmasını anlatan kronoloji maddesi «Altın Orda Hanlığı'nın yıkılışı ve Kırım'ın yükselişi» (1502-06-01, taraf kolu) kaynağı — TDV İslâm Ansiklopedisi: altin-orda-hanligi · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},{f:"1552-01-01",t:"1775-06-16",d:"zaporojye",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin açılış kırılmasını anlatan kronoloji maddesi «Zaporojye Kazakları Hortiça adasında ilk Seç'i kurdu» (1552-01-01, yer kolu) kaynağı — Internet Encyclopedia of Ukraine (CIUS), «Zaporozhian Sich» · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},{f:"1775-06-16",t:"1917-03-15",d:"rusya",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin açılış kırılmasını anlatan kronoloji maddesi «Rus ordusu Zaporog Seç'ini yıktı: Zaporojye Seçi, Hortiça, Bazavluk, Mıkıtın Rog (Nikopol), Çortomlık Rusya'ya» (1775-06-16, yer kolu) kaynağı — Encyclopedia of Ukraine (CIUS), 'Zaporozhian Sich' — encyclopediaofukraine.com/display.asp?linkpath=pages%5CZ%5CA%5CZaporozhianSich.htm · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},{f:"1917-03-15",t:"1917-11-07",d:"rusya-gecici-hukumet",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin açılış kırılmasını anlatan kronoloji maddesi «II. Nikolay tahttan çekildi, Rusya yönetimi Geçici Hükümet'e geçti (Mitau, Goldingen, Ani, Mestia, Zugdidi dahil)» (1917-03-15, taraf kolu) kaynağı — Abdication of Nicholas II, https://www.prlib.ru/en/node/683263 ; https://alphahistory.com/russianrevolution/abdication-of-nicholas-ii-1917/ ; Özel Transkafkasya Komitesi (Mart 1917) · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},{f:"1917-11-07",t:"1991-08-24",d:"sovyet-rusya",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin kapanış kırılmasını anlatan kronoloji maddesi «Ukrayna Yüksek Rada'sı bağımsızlık bildirgesini kabul etti; Kiev, Harkov, Hacıbey (Odessa), Poltava ve Akkirman Ukrayna …» (1991-08-24, taraf kolu) kaynağı — Verkhovna Rada, Akt proholoshennia nezalezhnosti Ukrainy (24.08.1991); Library of Congress Country Studies, Ukraine · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},{f:"1991-08-24",t:"2000-12-31",d:"ukrayna",kaynak:"DEVRALMA (DUNYA-1102 D adımı, 2 Kasım 2026): künye ukrayna f ucunun kaynağı — https://static.rada.gov.ua/site/postanova_eng/Rres_Declaration_Independence_rev12.htm (Yüksek Rada) ; https://soviethistory.msu.edu/1991/ukrainian-independence/ukrainian-independence-texts/ukrainian-rada-declares-independence/ · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil · önceki kaynak yasak listede, değiştirildi: Library of Congress Country Studies / Britannica ilgili ulke maddesi; bagimsizlik ilani gunu devletler dizini f degeri"}] },

// ── ZAPOROJYE SEÇ YERLERİ (KARAR-UYG-1015, KAYNAK-1015/G1 0088/H-0036) ───────────
// Seç'in TAŞINAN merkezleri ayrı noktalar: her biri kendi kur:/bit: penceresiyle (petek motoru
// zaman pencereli konumu desteklemiyor). Tarih EoU'dan, koordinat Wikidata'dan.
// YAZILMAYANLAR: Tomakivka (EoU iki maddede çelişiyor: «Tomakivka Sich» 'reportedly 1540-1593',
// «Zaporozhian Sich» 1558 sonrası) · Kamenka (1709-11, 1730-34; sahiplik kaynakta yok, Osmanlı
// Kızıkermen peteğini böler) · Yeni Seç / Pokrovska (koordinat ölçülemedi).
// 3 km taraması ✓ (en yakın: Hortiça→Zaporojye Seçi 21,0 km · Aleşki→Herson 11,0 km) · kara maskesi ✓
// (Bazavluk Kakhovka baraj gölünde — modern baraj gölü kara sayılır).
{ ad:"Hortiça Seçi","not":"KURBIT-0101: BIT-VEKIL: bit günü yerin sonudur; sonraki dilimler yerleşim iddiası değil, yalnız peteğin komşuya devri içindir", tur:"kale", lat:47.835, lon:35.051, g:0, k:0, m:null, kur:"1552-01-01", kesinlik:"yil", bit:"1558-01-01", neden:"kur: GERÇEK KURULUŞ — EoU «Zaporozhian Sich»: 'The first Sich was established ca 1552 by Prince Dmytro Vyshnevetsky on Mala Khortytsia Island' (ca ⇒ YIL) · bit: 'It was besieged and destroyed by Crimean Tatars in 1558' (YIL) · bit: sonrası dönemler GÖRÜNMEZ; zincir komşu `Zaporojye Seçi` noktasının mevcut günleriyle sürdürüldü (yeni kırılma günü açmamak için)",kaynak:"Internet Encyclopedia of Ukraine (CIUS) «Zaporozhian Sich» · koordinat Wikidata Q4277474 (COĞRAFÎ ölçüm, tarih dayanağı DEĞİL) · KAYNAK-1015/G1 0088/H-0036 · KARAR-UYG-1015",
  s:[{f:"1552-01-01",t:"1775-06-16",d:"zaporojye",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin açılış kırılmasını anlatan kronoloji maddesi «Zaporojye Kazakları Hortiça adasında ilk Seç'i kurdu» (1552-01-01, yer kolu) kaynağı — Internet Encyclopedia of Ukraine (CIUS), «Zaporozhian Sich» · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},{f:"1775-06-16",t:"1917-03-15",d:"rusya",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin açılış kırılmasını anlatan kronoloji maddesi «Rus ordusu Zaporog Seç'ini yıktı: Zaporojye Seçi, Hortiça, Bazavluk, Mıkıtın Rog (Nikopol), Çortomlık Rusya'ya» (1775-06-16, yer kolu) kaynağı — Encyclopedia of Ukraine (CIUS), 'Zaporozhian Sich' — encyclopediaofukraine.com/display.asp?linkpath=pages%5CZ%5CA%5CZaporozhianSich.htm · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},{f:"1917-03-15",t:"1917-11-07",d:"rusya-gecici-hukumet",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin açılış kırılmasını anlatan kronoloji maddesi «II. Nikolay tahttan çekildi, Rusya yönetimi Geçici Hükümet'e geçti (Mitau, Goldingen, Ani, Mestia, Zugdidi dahil)» (1917-03-15, taraf kolu) kaynağı — Abdication of Nicholas II, https://www.prlib.ru/en/node/683263 ; https://alphahistory.com/russianrevolution/abdication-of-nicholas-ii-1917/ ; Özel Transkafkasya Komitesi (Mart 1917) · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},{f:"1917-11-07",t:"1991-08-24",d:"sovyet-rusya",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin kapanış kırılmasını anlatan kronoloji maddesi «Ukrayna Yüksek Rada'sı bağımsızlık bildirgesini kabul etti; Kiev, Harkov, Hacıbey (Odessa), Poltava ve Akkirman Ukrayna …» (1991-08-24, taraf kolu) kaynağı — Verkhovna Rada, Akt proholoshennia nezalezhnosti Ukrainy (24.08.1991); Library of Congress Country Studies, Ukraine · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},{f:"1991-08-24",t:"2000-12-31",d:"ukrayna",kaynak:"DEVRALMA (DUNYA-1102 D adımı, 2 Kasım 2026): künye ukrayna f ucunun kaynağı — https://static.rada.gov.ua/site/postanova_eng/Rres_Declaration_Independence_rev12.htm (Yüksek Rada) ; https://soviethistory.msu.edu/1991/ukrainian-independence/ukrainian-independence-texts/ukrainian-rada-declares-independence/ · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil · önceki kaynak yasak listede, değiştirildi: Zaporojye Seçi noktasının zinciri (Library of Congress Country Studies / Britannica; bağımsızlık günü devletler dizini)"}] },
{ ad:"Bazavluk Seçi","not":"KURBIT-0101: BIT-VEKIL: bit günü yerin sonudur; sonraki dilimler yerleşim iddiası değil, yalnız peteğin komşuya devri içindir", tur:"kale", lat:47.58, lon:34.08, g:0, k:0, m:null, kur:"1593-01-01", kesinlik:"yil", bit:"1638-01-01", neden:"kur: GERÇEK KURULUŞ — EoU «Bazavluk Sich»: 'The Sich was built in 1593 after the Tatars destroyed the Tomakivka Sich' · bit: 'It stood until 1638 when it was destroyed by the Polish military expedition' (YIL) · bit: sonrası dönemler GÖRÜNMEZ; zincir komşu `Zaporojye Seçi` noktasının mevcut günleriyle sürdürüldü (yeni kırılma günü açmamak için)",kaynak:"Internet Encyclopedia of Ukraine (CIUS) «Bazavluk Sich» · koordinat Wikidata Q4075143 (COĞRAFÎ ölçüm, tarih dayanağı DEĞİL) · KAYNAK-1015/G1 0088/H-0036 · KARAR-UYG-1015",
  s:[{f:"1593-01-01",t:"1775-06-16",d:"zaporojye",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin açılış kırılmasını anlatan kronoloji maddesi «Bazavluk Seçi kuruldu» (1593-01-01, yer kolu) kaynağı — Internet Encyclopedia of Ukraine (CIUS), «Bazavluk Sich» · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},{f:"1775-06-16",t:"1917-03-15",d:"rusya",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin açılış kırılmasını anlatan kronoloji maddesi «Rus ordusu Zaporog Seç'ini yıktı: Zaporojye Seçi, Hortiça, Bazavluk, Mıkıtın Rog (Nikopol), Çortomlık Rusya'ya» (1775-06-16, yer kolu) kaynağı — Encyclopedia of Ukraine (CIUS), 'Zaporozhian Sich' — encyclopediaofukraine.com/display.asp?linkpath=pages%5CZ%5CA%5CZaporozhianSich.htm · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},{f:"1917-03-15",t:"1917-11-07",d:"rusya-gecici-hukumet",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin açılış kırılmasını anlatan kronoloji maddesi «II. Nikolay tahttan çekildi, Rusya yönetimi Geçici Hükümet'e geçti (Mitau, Goldingen, Ani, Mestia, Zugdidi dahil)» (1917-03-15, taraf kolu) kaynağı — Abdication of Nicholas II, https://www.prlib.ru/en/node/683263 ; https://alphahistory.com/russianrevolution/abdication-of-nicholas-ii-1917/ ; Özel Transkafkasya Komitesi (Mart 1917) · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},{f:"1917-11-07",t:"1991-08-24",d:"sovyet-rusya",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin kapanış kırılmasını anlatan kronoloji maddesi «Ukrayna Yüksek Rada'sı bağımsızlık bildirgesini kabul etti; Kiev, Harkov, Hacıbey (Odessa), Poltava ve Akkirman Ukrayna …» (1991-08-24, taraf kolu) kaynağı — Verkhovna Rada, Akt proholoshennia nezalezhnosti Ukrainy (24.08.1991); Library of Congress Country Studies, Ukraine · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},{f:"1991-08-24",t:"2000-12-31",d:"ukrayna",kaynak:"DEVRALMA (DUNYA-1102 D adımı, 2 Kasım 2026): künye ukrayna f ucunun kaynağı — https://static.rada.gov.ua/site/postanova_eng/Rres_Declaration_Independence_rev12.htm (Yüksek Rada) ; https://soviethistory.msu.edu/1991/ukrainian-independence/ukrainian-independence-texts/ukrainian-rada-declares-independence/ · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil · önceki kaynak yasak listede, değiştirildi: Zaporojye Seçi noktasının zinciri (Library of Congress Country Studies / Britannica; bağımsızlık günü devletler dizini)"}] },
{ ad:"Mıkıtın Rog Seçi (Nikopol)","isg":[{"f":"1941-08-17","t":"1944-02-08","d":"almanya","kaynak":"Освобождение городов: Справочник (M. L. Dudarenko ve ark., Moskova: Voyenizdat, 1985; militera.lib.ru/h/liberation), «НИКОПОЛЬ»: işgal 17 Ağustos 1941, geri alınış 8 Şubat 1944."}], tur:"kale", lat:47.552, lon:34.408, g:0, k:0, m:null, kur:"1628-01-01", kesinlik:"yil", neden:"kur: KURULUŞ DEĞİL, İLK YAZILI TANIK — görünme için ALT SINIR (Şırnak kalıbı): EoU «Zaporozhian Sich» 'it is first mentioned in 1628 and was captured by Hetman Bohdan Khmelnytsky in 1648' · Wikidata 1639-1652 der — EoU esas · bit: YOK (yer bugünkü Nikopol; Seç 1652'de Çortomlık'a taşındı, yerleşim sürdü)",kaynak:"Internet Encyclopedia of Ukraine (CIUS) «Zaporozhian Sich» · koordinat Wikidata Q4319838 (COĞRAFÎ ölçüm, tarih dayanağı DEĞİL) · KAYNAK-1015/G1 0088/H-0036 · KARAR-UYG-1015",
  s:[{f:"1628-01-01",t:"1775-06-16",d:"zaporojye",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin açılış kırılmasını anlatan kronoloji maddesi «Mıkıtın Rog Seçi ilk kez anılır» (1628-01-01, yer kolu) kaynağı — Internet Encyclopedia of Ukraine (CIUS), «Zaporozhian Sich» · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},{f:"1775-06-16",t:"1917-03-15",d:"rusya",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin açılış kırılmasını anlatan kronoloji maddesi «Rus ordusu Zaporog Seç'ini yıktı: Zaporojye Seçi, Hortiça, Bazavluk, Mıkıtın Rog (Nikopol), Çortomlık Rusya'ya» (1775-06-16, yer kolu) kaynağı — Encyclopedia of Ukraine (CIUS), 'Zaporozhian Sich' — encyclopediaofukraine.com/display.asp?linkpath=pages%5CZ%5CA%5CZaporozhianSich.htm · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},{f:"1917-03-15",t:"1917-11-07",d:"rusya-gecici-hukumet",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin açılış kırılmasını anlatan kronoloji maddesi «II. Nikolay tahttan çekildi, Rusya yönetimi Geçici Hükümet'e geçti (Mitau, Goldingen, Ani, Mestia, Zugdidi dahil)» (1917-03-15, taraf kolu) kaynağı — Abdication of Nicholas II, https://www.prlib.ru/en/node/683263 ; https://alphahistory.com/russianrevolution/abdication-of-nicholas-ii-1917/ ; Özel Transkafkasya Komitesi (Mart 1917) · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},{f:"1917-11-07",t:"1991-08-24",d:"sovyet-rusya",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin kapanış kırılmasını anlatan kronoloji maddesi «Ukrayna Yüksek Rada'sı bağımsızlık bildirgesini kabul etti; Kiev, Harkov, Hacıbey (Odessa), Poltava ve Akkirman Ukrayna …» (1991-08-24, taraf kolu) kaynağı — Verkhovna Rada, Akt proholoshennia nezalezhnosti Ukrainy (24.08.1991); Library of Congress Country Studies, Ukraine · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},{f:"1991-08-24",t:"2000-12-31",d:"ukrayna",kaynak:"DEVRALMA (DUNYA-1102 D adımı, 2 Kasım 2026): künye ukrayna f ucunun kaynağı — https://static.rada.gov.ua/site/postanova_eng/Rres_Declaration_Independence_rev12.htm (Yüksek Rada) ; https://soviethistory.msu.edu/1991/ukrainian-independence/ukrainian-independence-texts/ukrainian-rada-declares-independence/ · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil · önceki kaynak yasak listede, değiştirildi: Zaporojye Seçi noktasının zinciri (Library of Congress Country Studies / Britannica; bağımsızlık günü devletler dizini)"}] },
{ ad:"Çortomlık Seçi","not":"KURBIT-0101: BIT-VEKIL: bit günü yerin sonudur; sonraki dilimler yerleşim iddiası değil, yalnız peteğin komşuya devri içindir", tur:"kale", lat:47.576, lon:34.22, g:0, k:0, m:null, kur:"1652-01-01", kesinlik:"yil", bit:"1709-05-25", neden:"kur: GERÇEK KURULUŞ — EoU «Chortomlyk Sich»: 'established in 1652 on the Chortomlyk cape' · bit: 'It stood until 25 May 1709, when it was destroyed by the Russian army' (GÜN; EoU takvim belirtmiyor) · bit: sonrası dönemler GÖRÜNMEZ; zincir komşu `Zaporojye Seçi` noktasının mevcut günleriyle sürdürüldü (yeni kırılma günü açmamak için)",kaynak:"Internet Encyclopedia of Ukraine (CIUS) «Chortomlyk Sich» · koordinat Wikidata Q12170658 (COĞRAFÎ ölçüm, tarih dayanağı DEĞİL) · KAYNAK-1015/G1 0088/H-0036 · KARAR-UYG-1015",
  s:[{f:"1652-01-01",t:"1775-06-16",d:"zaporojye",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin açılış kırılmasını anlatan kronoloji maddesi «Çortomlık Seçi kuruldu» (1652-01-01, yer kolu) kaynağı — Internet Encyclopedia of Ukraine (CIUS), «Chortomlyk Sich» · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},{f:"1775-06-16",t:"1917-03-15",d:"rusya",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin açılış kırılmasını anlatan kronoloji maddesi «Rus ordusu Zaporog Seç'ini yıktı: Zaporojye Seçi, Hortiça, Bazavluk, Mıkıtın Rog (Nikopol), Çortomlık Rusya'ya» (1775-06-16, yer kolu) kaynağı — Encyclopedia of Ukraine (CIUS), 'Zaporozhian Sich' — encyclopediaofukraine.com/display.asp?linkpath=pages%5CZ%5CA%5CZaporozhianSich.htm · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},{f:"1917-03-15",t:"1917-11-07",d:"rusya-gecici-hukumet",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin açılış kırılmasını anlatan kronoloji maddesi «II. Nikolay tahttan çekildi, Rusya yönetimi Geçici Hükümet'e geçti (Mitau, Goldingen, Ani, Mestia, Zugdidi dahil)» (1917-03-15, taraf kolu) kaynağı — Abdication of Nicholas II, https://www.prlib.ru/en/node/683263 ; https://alphahistory.com/russianrevolution/abdication-of-nicholas-ii-1917/ ; Özel Transkafkasya Komitesi (Mart 1917) · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},{f:"1917-11-07",t:"1991-08-24",d:"sovyet-rusya",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin kapanış kırılmasını anlatan kronoloji maddesi «Ukrayna Yüksek Rada'sı bağımsızlık bildirgesini kabul etti; Kiev, Harkov, Hacıbey (Odessa), Poltava ve Akkirman Ukrayna …» (1991-08-24, taraf kolu) kaynağı — Verkhovna Rada, Akt proholoshennia nezalezhnosti Ukrainy (24.08.1991); Library of Congress Country Studies, Ukraine · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},{f:"1991-08-24",t:"2000-12-31",d:"ukrayna",kaynak:"DEVRALMA (DUNYA-1102 D adımı, 2 Kasım 2026): künye ukrayna f ucunun kaynağı — https://static.rada.gov.ua/site/postanova_eng/Rres_Declaration_Independence_rev12.htm (Yüksek Rada) ; https://soviethistory.msu.edu/1991/ukrainian-independence/ukrainian-independence-texts/ukrainian-rada-declares-independence/ · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil · önceki kaynak yasak listede, değiştirildi: Zaporojye Seçi noktasının zinciri (Library of Congress Country Studies / Britannica; bağımsızlık günü devletler dizini)"}] },
{ ad:"Aleşki Seçi", tur:"kale", lat:46.631, lon:32.759, g:0, k:0, m:null, kur:"1711-01-01", kesinlik:"yil", bit:"1728-01-01", neden:"kur: GERÇEK KURULUŞ — EoU «Oleshky Sich»: 'The second-last Zaporozhian Sich that functioned from 1711 to 1728'; 'With the permission of the Crimean khan … the Zaporozhians established their refuge on the territory belonging to the Crimean Khanate' ⇒ v: kirim (Kırım Hanlığı toprağı, hanlık Osmanlı'ya tâbi). bit 1728: Samara'dan gelen Rus yanlısı Kazakların yağması; Seç yeniden kurulmadı, Kamenka'ya dönüldü (1730-34). Kazakların Kırım himayesi 1734'e kadar sürdü (EoU «Zaporozhian Sich»: 'In 1734 they returned to Russian-controlled Ukraine') ama 1730-34 Kamenka yeri ayrı nokta olarak YAZILMADI.",kaynak:"Internet Encyclopedia of Ukraine (CIUS) «Oleshky Sich» · «Zaporozhian Sich» · koordinat Wikidata Q4063865 (COĞRAFÎ ölçüm) · KAYNAK-1015/G1 0088/H-0036 · KARAR-UYG-1015",
  d:[], s:[], v:[{f:"1711-01-01",t:"1728-01-01",k:"Kırım Hanlığı (Zaporojye Kazakları Kırım himayesinde)",kid:"kirim",statu:"vassal",kesinlik:"yil",kaynak:"EoU «Oleshky Sich»: 'on the territory belonging to the Crimean Khanate' · 1711-1728 (YIL)"}] },

// ── LİBYA İÇ ÇÖLÜ — koordinatörün kararı, tek nokta ─────────────────
// Karar gerekçesi (koordinatör): Osmanlı Libya'da **kıyı + vaha** devletiydi —
// Trablus, Bingazi, Derne, Tobruk, Cağbûb, Câlû gerçek merkezlerdi; Sirte'nin
// iç çölü değildi. Ölçüm bunu zaten gösteriyordu: kutuyu yutan dördün de
// (Cağbûb %20,8 · Câlû %18,1 · Ecdâbiye %16,2 · Tobruk) 1600'de Osmanlı.
//
// ÖLÇÜM (27,5-31,5K / 18,0-25,0D · 279.356 km² · ort. yarıçap 104 km):
//   1600'de OSMANLI boyanan 179.166 km² (%64)
//   bu nokta döndürür: 38.921 km² (%13,9)
// 📌 Marjinal kazancın Hamâd'dan düşük olması (%13,9 vs %21,7) ALEYHTE değil
//    LEHTE delil: orada zaten ÜÇ dolgu var (Sirte iç çölü · Serîr Kalanşû ·
//    Serîr, toplam %34,7) — yani atlas bu çölde "kasten boş" kararını çoktan
//    vermiş, eksik olan tek hücreydi. Yarım bırakılmış karar, hiç
//    verilmemişten kötüdür.
// ⚠️ Bu hücre PARTİ 4'te benim tarafımdan "KASTEN BOŞ, dokunulmadı" diye
//    YANLIŞ etiketlenmişti; adına bakıp ölçmemiştim (`Sirte iç çölü` dolgusu
//    400 km batıda). Ölçüm AÇ dedi, düzeltildi.
// 3 km: en yakın nokta 52,19 km (Câlû) ✓ · maske ✓ · d:/v: yok ⇒ borç sıfır
// 🔴 EMEKLİ — 18 Ağustos 2026, Emre'nin onayıyla (dolgu noktası ölçümü).
//    Kaldırılınca toprak: OSMANLI'ya gider (18p)
//    Gerekçe: A1 yarıçap tavanı (uret_petek.py:699) dolgunun işini yapısal
//    olarak yapıyor; bu nokta emilmeyi önlemek için konmuş bir HİLEYDİ ve
//    uret_petek.py:696 zaten emekli edilebileceklerini yazıyordu.
//    Ölçüm: arac/olc_ekleyici.py · scratchpad/olc_dolgu.py
//    ⚠️ SİLİNMEDİ, YORUMLANDI — araştırılmış veri geri alınabilir olmalı.
// { ad:"Libya iç çölü (Sirte ardı)", tur:"bolge", lat:29.50, lon:21.50, g:0, k:0, d:[], kasitli_bosluk:true, bos:"devletsiz", neden:"Sirte'nin ardındaki Libya iç çölü, Osmanlı Trablusgarp idaresinin kıyı-vaha ekseninin dışında kalan denetimsiz bir alandı." },

// ── SLOBODA — 🔴 `zaporojye` YAZILMADI, sebebi aşağıda ───────────────
// Koordinatör: *"Harkov çevresi (Sloboda Ukrayna) → zaporojye ekseni,
// kimlik HAZIR, aç."* **Yazmadım ve gerekçesi kaynak yokluğudur.**
//
// TDV `ukrayna` Sloboda Ukrayna hakkında **HİÇBİR ŞEY söylemiyor**: ne idarî
// yapısı, ne Harkov'un kuruluşu, ne Sloboda alaylarının kime bağlı olduğu,
// ne de 1667 bölüşümüne dahil olup olmadığı. Maddenin verdiği tek şey
// Andrusova'nın ikili bölüşümü: *"Özü nehrinin batısı (Sağ Yaka) Lehistan'ın,
// doğusu (Sol Yaka) Kiyef dahil Rusya'nın hâkimiyetine girdi."*
// ⇒ Sloboda, Seç'in idaresinde olduğuna dair TEK bir kaynak cümlesi yok.
//   `zaporojye` yazmak, Don için reddettiğim şeyin aynısı olurdu: **kimliği
//   coğrafyasının dışına taşımak.** Kimlik bir iddiadır; kaynaksız iddia
//   yazılmaz.
// 📌 Ve buna gerek de yok: `Harkov` kaydı ZATEN doğru periyotlu —
//   `altinorda 1281→1441 · kirim 1441→1654-01-01 · rusya 1654→1923` — ve bu,
//   TDV'nin "Sol Yaka Rusya'nın" cümlesiyle uyumlu. Eksik olan SAHİPLİK
//   değil ÇÖZÜNÜRLÜK'tü.
//
// ⇒ Aşağıdaki nokta YENİ BİR İDDİA TAŞIMIYOR: zinciri Harkov'un birebir
//   aynısı, tek işi hücre 13'ün çözünürlüğünü artırmak.
//   ÖLÇÜM: hücre 13 (48-50K/36-38D) ortalama yarıçap **115 km → 67 km (1,7×)**.
// 3 km: en yakın 112,7 km (Harkov) ✓ · maske ✓
// Değişmez 2: hiç `d:`/`v:` yok ⇒ kırılma üretmiyor, borç sıfır
// ⚠️ GÜN 1654-01-01 DEĞİL **1654-01-18** — koordinatörün kararı, ölçüme dayalı.
//    `Poltava` aynı olayı (Pereyaslav) zaten `1654-01-18` ile yazıyor;
//    Harkov ise `1654-01-01` yer tutucusu taşıyordu. Aynı olay iki farklı gün
//    olamaz. Harkov'u Oturum 0 taşıyacak, bu kayıt önden hizalandı.
//    📌 `s:→s:` geçişi olduğu için değişiklik hiçbir kırılma/borç üretmiyor.
{ ad:"Sloboda bozkırı","isg":[{"f":"1942-06-24","t":"1943-02-05","d":"almanya","kaynak":"Освобождение городов: Справочник (M. L. Dudarenko ve ark., Moskova: Voyenizdat, 1985; militera.lib.ru/h/liberation), «ИЗЮМ»: işgal 24 Haziran 1942, geri alınış 5 Şubat 1943. ABİ MERKEZ: İzyum — en yakın günlü şehir; BEYANLI YAKLAŞIKLIK, bu yerin kendi günü kaynakta yok."}], neden:"VERI-KIRIM 14 Eyl 2026 (YAMA-KIRIM2-0913, Emre kararı D öncesi adım ①): kirim 1441→1654 kaldırıldı, __BOSLUK__ (kuzey vahşi bozkır).", tur:"bolge", lat:49.20, lon:37.20, g:0, k:0, d:[],
  s:[{f:"1281-01-01",t:"1441-01-01",d:"altinorda"},{f:"1441-01-01",t:"1654-01-18",d:"__BOSLUK__",kaynak:"TAKVİM-1015 (Emre #10: atlas günleri Gregoryen, Jülyen gün çevrildi): Jülyen 1654-01-08 (Pereyaslav Radası; ESBE «Переяславская рада» '8 января 1654 г.', eski takvim) = Gregoryen 1654-01-18 · IEU (CIUS) 'Slobidska Ukraine' · 'Kharkiv oblast': 16. yy başına dek ıssız vahşi bozkır, Tatar akın yolları; Moskova'ya yalnız 'nominally' bağlı. Hiçbir kaynak Kırım TASARRUFU yazmıyor (akın tasarruf değil D030; nominal iddia D076) ⇒ __BOSLUK__. Kırılma günü DEĞİŞMEDİ. denetim/ARASTIRMA-KIRIM2-0913.md ① ⚠️ BİTİŞ 1654-01-18 KAYNAKLI DEĞİL (Poltava'nın Pereyaslav günü devralınmış; çekirdek Pereyaslav maddesi olaylar_ek16.js 1654-01-08) — açık soru. KUTU-P2-1015 (0082/H-0070): Pereyaslav günü 1654-01-18 (Gregoryen karşılık) → 1654-01-08, kaynağın eski takvim günü (ESBE «Переяславская рада»: '8 января 1654 г.'; KARARLAR-1014 m.28); çekirdek madde olaylar_ek16.js 1654-01-08."},{f:"1654-01-18",t:"1917-03-15",d:"rusya",kaynak:"TAKVİM-1015 (Emre #10: atlas günleri Gregoryen, Jülyen gün çevrildi): Jülyen 1654-01-08 (Pereyaslav Radası; ESBE «Переяславская рада» '8 января 1654 г.', eski takvim) = Gregoryen 1654-01-18"},{f:"1917-03-15",t:"1917-11-07",d:"rusya-gecici-hukumet",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin açılış kırılmasını anlatan kronoloji maddesi «II. Nikolay tahttan çekildi, Rusya yönetimi Geçici Hükümet'e geçti (Mitau, Goldingen, Ani, Mestia, Zugdidi dahil)» (1917-03-15, taraf kolu) kaynağı — Abdication of Nicholas II, https://www.prlib.ru/en/node/683263 ; https://alphahistory.com/russianrevolution/abdication-of-nicholas-ii-1917/ ; Özel Transkafkasya Komitesi (Mart 1917) · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},{f:"1917-11-07",t:"1991-08-24",d:"sovyet-rusya",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin kapanış kırılmasını anlatan kronoloji maddesi «Ukrayna Yüksek Rada'sı bağımsızlık bildirgesini kabul etti; Kiev, Harkov, Hacıbey (Odessa), Poltava ve Akkirman Ukrayna …» (1991-08-24, taraf kolu) kaynağı — Verkhovna Rada, Akt proholoshennia nezalezhnosti Ukrainy (24.08.1991); Library of Congress Country Studies, Ukraine · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},{f:"1991-08-24",t:"2000-12-31",d:"ukrayna",kaynak:"DEVRALMA (DUNYA-1102 D adımı, 2 Kasım 2026): künye ukrayna f ucunun kaynağı — https://static.rada.gov.ua/site/postanova_eng/Rres_Declaration_Independence_rev12.htm (Yüksek Rada) ; https://soviethistory.msu.edu/1991/ukrainian-independence/ukrainian-independence-texts/ukrainian-rada-declares-independence/ · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil · önceki kaynak yasak listede, değiştirildi: Library of Congress Country Studies / Britannica ilgili ulke maddesi; bagimsizlik ilani gunu devletler dizini f degeri"}] },

];

// =====================================================================
// 8 · 10 · 13 — AÇILMADI, ve sebep artık "kimlik yok" DEĞİL
// =====================================================================
// Koordinatör `zaporojye`nin var olduğunu gösterince engel kalktı sanıldı.
// Ölçüm başka bir engel gösterdi: **kimlik var ama COĞRAFYASI TUTMUYOR.**
//
//   hücre 8  Donets      Seç'e 317 km · içinde nokta YOK
//            yutan: Rostov (Don) 203 km · Azak 212 km · Bozkır 227 km
//   hücre 10 aşağı Don   Seç'e 604 km · içinde nokta YOK
//            yutan: Bozkır 183 km · Kalmuk bozkırı 199 km · Tsaritsyn 221 km
//   hücre 13 Harkov      Seç'e 191 km · içinde Harkov VAR
//            Harkov zaten: kirim 1441→1654-01-01, sonra rusya
//
// ⇒ 8 ve 10 **DON KAZAK ORDASI** coğrafyasıdır ve o kimlik atlasta YOK
//   (`zaporojye` var, `nogay` var, Don yok). TDV `ukrayna` ikisinin ayrı
//   topluluk olduğunu açıkça söylüyor.
// ⇒ 13 zaten periyotlanmış: Harkov 1654'te Rusya'ya geçiyor (Sloboda
//   Ukrayna'nın kuruluş yılı). Eksik olan SAHİPLİK değil ÇÖZÜNÜRLÜK —
//   ve orası `ONCELIK.md` halkasında Kırım'ın kuzeyi, acil değil.
//
// 📌 SIRADAKİ İŞ (VERİ KİMLİK'e): **Don Kazak Ordası** kimliği.
//    Gelince 8 ve 10 tek partide açılır; koordinatları ve ölçümleri burada.

