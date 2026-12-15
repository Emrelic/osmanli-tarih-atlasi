# LAB TEYİT T3 pilot — önem-5 maddeler, ikinci teyit (15.12.2026)

Kuyruk: `koordinasyon/TEYIT-KUYRUK-1215.md` T3. Betikle (modelsiz) ölçüm, origin/main @7161cdd7e:
32.574 madde · önem-5: 1.435 · `ic_not`unda çift teyit izi olmayan önem-5: **1.418**. Dünya etkisine göre (dünya 5 → 1)
sıralanınca ilk 40 madde pilot olarak seçildi.

Yöntem iki geçiş:
1. Geçiş — iki Sonnet ajan, WebFetch. TDV, Iranica ve Britannica 403 verdi ya da engelliydi. 40 maddeden 1 çift teyit
   çıktı. Bir ajan engelli sitelere curl ile girmeyi denedi; sistem reddetti, ajan bıraktı.
2. Geçiş — LAB Chrome'unda TDV açılıyor. Bir ajan TDV'yi madde başına tek sayfa, yavaş okudu; ilk geçişte sayfası
   açılmış DergiPark/Belleten makaleleriyle birleştirdi.

## Sonuç (40)
| sonuç | sayı |
|---|---:|
| ÇİFT TEYİT (sıkı) | **3** — Hıttîn 1187-07-04 (m-006160), Aynicâlût 1260-09-03 (m-007352), Akkâ 1291-05-18 (m-007770) |
| TDV-TEK | 19 (17 + bağımsızlığı şüpheli 2: m-001197 Hürmüzgân, m-009106 Ankara 1402 — ikinci kaynak TDV ile aynı çizgiye dayanıyor) |
| YIL-YALNIZ | 11 (TDV yalnız yıl/ay veriyor, atlas gün yazıyor: ör. Ömer'in Kudüs'ü alışı 0638-01-23, Yezdicerd 651, Târık 711, Otrar 1219, Talas ×3, Seffâh biatı ×2) |
| TDV-KAPSAMIYOR | 4 (Saint-Clair 911, Hastings 1066, Sicilya Akşamı 1282, Gutenberg 1440) |
| ÇELİŞKİ | 3 (aşağıda) |

Çift teyitler 3 maddenin `ic_not_gun` alanına yazıldı; **gün değiştirilmedi.**

## Çelişki
- **m-003399 Ubeydullah el-Mehdî** (Ç-LAB-1215-4): TDV'nin iki maddesi ayrışıyor (hicrî 29 / 20 Rebîülâhir 297).
  - FÂTIMÎLER: 15 Ocak 910, giriş ve ilân aynı gün.
  - UBEYDULLAH el-MEHDÎ: 6 Ocak 910 varış ve biat; Yazılıtaş da 6 Ocak diyor.
  - Atlas 15 Ocak'ı tek maddeye dayandırıyor. Karar Emre'nin.
- **m-009727 Galata** (Ç-LAB-1215-5): Madde Galata'nın bağlanmasını anlatıyor ama günü fetih günü (29 Mayıs). TDV GALATA
  ahidnâmeyi "1453 Haziran başları" diye tarihliyor.
- **m-003874 Cevher es-Sıkıllî:** Atlas doğru (17 Şaban 358 = 6 Temmuz 969, Salı; TDV İHŞÎDÎLER). Hata ikinci kaynakta:
  Cengiz (İhya) aynı hicrî günü "5 Ağustos 969" diye çevirmiş. Deftere yazılmadı (atlası etkilemez).

## Gün uydurma riski (YIL-YALNIZ)
Atlas 11 maddede gün yazıyor ama TDV yalnız yıl ya da ay veriyor. CLAUDE.md "Tarih uydurma" kuralına göre bu maddeler ya
kaynaklı güne bağlanmalı ya `YYYY-01-01`e inmeli. Örnek: Talas'ta TDV "Zilhicce 133 (Temmuz 751)" diyor; Zilhicce 133
tablo hesabıyla yaklaşık 14 Temmuz – 12 Ağustos 751 arasına yayılıyor. Liste ekte.

## Mükerrer madde adayları (silme/birleştirme yazıcı işi)
| olay | maddeler |
|---|---|
| Talas Savaşı | m-002632 (0751-01-01) · m-002639 · m-002640 (0751-07-01) |
| Seffâh'a biat | m-002600 · m-002601 (0749-11-28) |
| Muizzüddevle Bağdat'a girdi | m-003695 · m-003696 (0945-12-19) |
| Abbâsî ihtilâlinin başı (siyah bayrak) | m-002586 (0747-01-01) · m-002590 (0747-06-15; TDV ABBÂSÎLER 15 Haziran 747) |
| Hz. Peygamber'in vefatı / Sakîfe biatı | m-002082 · m-002083 (0632-06-08; TDV "vefat ettiği gün", ayrı olay ama aynı güne bağlı) |

## Düzeltme (LAB'in önceki raporu)
`origin/lab-denetim-ekokuma-1214` C4 raporunda (onem-abbasi-bir-gunluk-halife satırı) 12 Zilkade 295 için "14 Ağustos 908
Jülyen" yazılmıştı. Doğrusu: tablo hesabının Jülyen karşılığı **13 Ağustos 908**. Kartın `olay` günü 0908-08-14, ±1 gün
payı içinde kalıyor.

## Ölçüm sınırları
- TDV okumaları tek sayfa kuralıyla yapıldı. Bazı maddelerde TDV'nin aynı ciltteki başka maddesi okundu, ör. Akkâ
  maddesi yerine HALÎL b. KALAVUN.
- Batı tarihi maddeleri (TDV kapsamıyor) bu turda okunmadı. Gerekli: Britannica dışı akademik kaynak.
- 1.378 önem-5 madde kuyrukta. Pilot verimine göre TDV'li geçişte madde başına yaklaşık %8 çift teyit, %48 TDV-tek.

## Ek — 40 madde, TDV geçişi sonucu
| kimlik | atlas | sonuç | TDV maddesi | TDV alıntı | ikinci kaynak | not |
|---|---|---|---|---|---|---|
| m-001078 | 0030-04-07 | TDV-TEK | TDV, ÎSÂ (bölüm: Ömer Faruk Harman), DİA c.22 (İstanbul 2000) s.465-47 | 30 yılı 6 Nisan son akşam yemeği, 30 yılı 7 Nisan Îsâ'nın ölümü, 30 yılı 9 Nisan dirilişi (DBS, Cazelles, Cothenet'ye dayanan kronoloji) | H. K. Bond, NTS 2013 (ilk geçiş: PDF'de rakamlar düşmüş) | TDV tarihi hesaplı kronolojiden veriyor ('30 yılı ... en yakın olanı'); ikinci kaynak rakam silik olduğundan çift teyide sayılmadı. Atlas başlığındaki |
| m-001197 | 0224-04-28 | CIFT-TEYIT | TDV, ERDEŞÎR, Tahsin Yazıcı, DİA c.11 (İstanbul 1995) s.284-285 | Erdeşîr, 28 Nisan 224'te Medler ülkesinde (Medya) Hürmüzcân'da yapılan savaşı kazanır ve aynı yıl hükümdarlığını ilân eder. | JUHIS 2024 "Sasani Devleti'nin Kuruluşu: Hürmüzgân Muharebesi" (DergiPark 3746168, ilk geç | Uyarı: iki metin de dipnotta Wiesehöfer/EIr çizgisine dayanıyor (TDV: Wiesehöfer-Luschey, EIr II); TDV'yi kaynak göstermiyor, ama tam bağımsızlık tart |
| m-001201 | 0226-01-01 | YIL-YALNIZ | TDV, SÂSÂNÎLER, Esko Naskali, DİA c.36 (İstanbul 2009) s.174-176 | Erdeşîr 224'te Hürmüzdegân'da ... Erdevân'ı yenilgiye uğrattı ... zaferin ardından 226 yılında İran'ın mutlak hükümdarı olarak taç giydi ... Medâin'e  | JUHIS 2024 (DergiPark 3746168) | Yıl iki bağımsız kaynakta teyitli; gün hiçbirinde yok (atlas 01-01 yıl yer tutucusu). TDV ERDEŞÎR de 'bazı kaynaklarda resmen 226'da Medâin'de tahta ç |
| m-001283 | 0313-01-01 | YIL-YALNIZ | TDV, HIRİSTİYANLIK (bölüm: Kürşat Demirci), DİA c.17 (İstanbul 1998) s | 306'da imparator ilân edilen Konstantin, 313 yılında yayımladığı Milan [Fermanı ...] (yalnız yıl) |  | TDV yalnız yıl veriyor; ay (Şubat 313) TDV'de yok. İkinci akademik kaynak bu geçişte aranmadı. |
| m-001302 | 0330-05-11 | TDV-TEK | TDV, BİZANS, Işın Demirkent, DİA c.6 (İstanbul 1992) s.230-244 | ... 11 Mayıs 330 tarihinde resmî açılışı törenlerle kutlandı. Başşehir Yeni Roma, İkinci Roma veya ... Konstantinopolis adıyla tanındı. |  | Atlas başlığı Batı tarihi; TDV kapsıyor. Bağımsız ikinci kaynak yok (ilk geçişte yalnız arama özeti). |
| m-001352 | 0395-01-01 | YIL-YALNIZ | TDV, MISIR (bölüm: Suna Doğaner), DİA c.29 (Ankara 2004) s.553-555 | İmparator I. Theodosios'un ölümünden (395) sonra imparatorluk Doğu ve Batı olarak ikiye ayrılınca Mısır Doğu Roma'ya (Bizans) bağlı kaldı. |  | Yalnız yıl; TDV BİZANS (c.6) de Theodosios 379-395 der. Gün yok (atlas 01-01 yer tutucu). |
| m-001998 | 0622-09-24 | TDV-TEK | TDV, MUHAMMED (bölüm: Mustafa Fayda), DİA c.30 (Ankara 2020) s.406-421 | 12 Rebîülevvel 1 (24 Eylül 622) Cuma günü Yesrib'e hareket ettiler. + kronoloji tablosu: "12 Rebîülevvel / 24 Eylül ... aynı gün Medine'ye ulaşması" |  | Hesap (tablo, Jülyen): 12 Rebîülevvel 1 H = 24 Eylül 622 Cuma, tutarlı (±1-2 gün payı). Not: TDV varışı 12 Rebîülevvel'e koyuyor; Kubâ'ya varış 8 Rebî |
| m-002068 | 0630-01-11 | TDV-TEK | TDV, MUHAMMED (bölüm: Mustafa Fayda), DİA c.30 (Ankara 2020) s.406-421 | ... Safâ tepesinde buluştu (20 Ramazan / 11 Ocak). Kronoloji: "Hz. Peygamber'in Mekke fethi için yola çıkması 20 Ramazan / 11 Ocak; Mekke'nin fethi" ( |  | Hesap: 20 Ramazan 8 H = 11 Ocak 630 Perşembe (±1-2). TDV fetihe giriş gününü 20 Ramazan verir; yola çıkış tablosunda aynı satıra yazılmış (satır karış |
| m-002082 | 0632-06-08 | TDV-TEK | TDV, MUHAMMED (bölüm: Mustafa Fayda), DİA c.30 (Ankara 2020) s.406-421 | ... ruhunu teslim etti (13 Rebîülevvel 11 / 8 Haziran 632 Pazartesi). |  | Hesap: 13 Rebîülevvel 11 H = 8 Haziran 632 Pazartesi (±1-2). Tablo satırı 'Pazar' yazıyor, anlatı cümlesi Pazartesi. |
| m-002083 | 0632-06-08 | TDV-TEK | TDV, HULEFÂ-yi RÂŞİDÎN, Mustafa Fayda, DİA c.18 (İstanbul 1998) s.324- | Hz. Peygamber'in vefat ettiği gün Medineli Evs ve Hazrec kabilelerinin ileri gelenlerinden bazı kimseler Sakīfetü Benî Sâide denilen hurmalıkta toplan |  | Gün vefat gününe bağlı (TDV MUHAMMED: 13 Rebîülevvel 11 / 8 Haziran 632); Sakîfe toplantısı 'vefat ettiği gün' diye yazılı, biat ayrıca gün almıyor. B |
| m-002129 | 0638-01-23 | YIL-YALNIZ | TDV, HULEFÂ-yi RÂŞİDÎN, Mustafa Fayda, DİA c.18 (İstanbul 1998) s.324- | Halife Ömer 17 (638) yılında bizzat gelerek şehri Patrik Sophronios'tan teslim aldı. | TDV KUDÜS (Ömer Faruk Harman, DİA c.26 s.323-327) | İki TDV maddesi de yalnız 17/638; atlasın 01-23'ü TDV'de yok. Hicrî 17: 638 Ocak-Aralık arası; ay/gün yok. |
| m-002217 | 0651-01-01 | YIL-YALNIZ | TDV, SÂSÂNÎLER, Esko Naskali, DİA c.36 (İstanbul 2009) s.174-176 | 651 yılında düşmanları tarafından Merv'de öldürülen Yezdicerd'in sülâlesine mensup olanlar ... |  | /yezdicerd-iii slug'ı yok (arama sayfasına düştü); SÂSÂNÎLER maddesi yalnız yıl. Başka TDV maddesi (Bâvendîler arama özeti) '30/651' der; gün yok. |
| m-002262 | 0661-07-29 | TDV-TEK | TDV, HULEFÂ-yi RÂŞİDÎN, Mustafa Fayda, DİA c.18 (İstanbul 1998) s.324- | Hz. Hasan'ı, babası Hz. Ali'nin ölümünden (40/661) hilâfeti Muâviye b. Ebû Süfyân'a bıraktığı güne kadar (25 Rebîülevvel 41/29 Temmuz 661) geçen süre  |  | Hesap: 25 Rebîülevvel 41 H = 29 Temmuz 661 Perşembe (±1-2). Tarih Sünnî âlimlerin saymasına dair cümlede geçer ama bırakma gününü verir. |
| m-002449 | 0711-01-01 | YIL-YALNIZ | TDV, VELÎD I, Mevlüt Koyuncu, DİA c.43 (İstanbul 2013) s.30-31 | Mûsâ b. Nusayr, 92 (711) yılı ilkbaharında kendisine bağlı Tanca Valisi Târık b. Ziyâd'ı İspanya'ya gönderdi. |  | Yıl+mevsim; ay/gün yok. Târık b. Ziyâd maddesi (/tarik-b-ziyad) bu geçişte ayrıca okunmadı (madde başına tek sayfa kuralı). |
| m-002586 | 0747-01-01 | YIL-YALNIZ | TDV, EBÛ MÜSLİM-i HORASÂNÎ, Hakkı Dursun Yıldız, DİA c.10 (İstanbul 19 | ... 747 Haziranında Süleyman b. Kesîr el-Huzâî'nin köyü olan Sifezenç'te ... siyah bayrak ve sancak açılarak ihtilâl hareketi resmen başlatıldı. |  | TDV ay veriyor (Haziran 747), atlas ay hassasiyeti uyumlu; gün TDV ABBÂSÎLER'de (15 Haziran 747, bkz. m-002590). Atlas t=01-01 ay yer tutucusu. |
| m-002590 | 0747-06-15 | TDV-TEK | TDV, ABBÂSÎLER, Hakkı Dursun Yıldız, DİA c.1 (İstanbul 1988) s.31-48 | Nihayet 15 Haziran 747 tarihinde Süleyman b. Kesîr'in taraftarlarının toplu halde bulundukları Sifezenç'te İmam İbrâhim'in gönderdiği siyah bayrak açı | TDV EBÛ MÜSLİM-i HORASÂNÎ (Yıldız, aynı yazar) | İkinci TDV maddesi aynı yazar, ay uyumlu; bağımsız değil. |
| m-002595 | 0748-01-15 | TDV-TEK | TDV, EBÛ MÜSLİM-i HORASÂNÎ, Hakkı Dursun Yıldız, DİA c.10 (İstanbul 19 | Yemânî kabilelerin lideri Ali b. Kirmânî ile anlaştıktan sonra 9 Cemâziyelevvel 130 (15 Ocak 748) tarihinde Horasan eyaletinin merkezi Merv'i ele geçi |  | Hesap: 9 Cemâziyelevvel 130 = 15 Ocak 748 Pazartesi (±1-2). |
| m-002600 | 0749-11-28 | TDV-TEK | TDV, ABBÂSÎLER, Hakkı Dursun Yıldız, DİA c.1 (İstanbul 1988) s.31-48 | 28 Kasım 749 Cuma günü Kûfe Camii'nde Ebü'l-Abbas'a biat edildi. |  | Hesap: 12 Rebîülâhir 132 = 28 Kasım 749 Cuma (±1-2), atlasın hicrî ucu da tutuyor. Açılan DergiPark kaynakları yalnız yıl (132/750). |
| m-002601 | 0749-11-28 | TDV-TEK | TDV, ABBÂSÎLER, Hakkı Dursun Yıldız, DİA c.1 (İstanbul 1988) s.31-48 | 28 Kasım 749 Cuma günü Kûfe Camii'nde Ebü'l-Abbas'a biat edildi. |  | m-002600 ile aynı olay ve aynı bulgu. |
| m-002617 | 0750-01-25 | TDV-TEK | TDV, ZAP SUYU SAVAŞI, İsmail Yiğit, DİA c.44 (İstanbul 2013) s.126-127 | Asıl savaş o günün sabahında 11 Cemâziyelâhir 132 (25 Ocak 750) tarihinde Büyük Zap suyunun sol yakasında cereyan etti. |  | Hesap: 11 Cemâziyelâhir 132 = 25 Ocak 750 Pazar (±1-2). İlk çatışmalar 2 Cemâziyelâhir/16 Ocak 750; ayrı olay. Atlas 'Cumartesi' demiş; hesap Pazar. |
| m-002626 | 0750-08-05 | TDV-TEK | TDV, EMEVÎLER (bölüm: İsmail Yiğit), DİA c.11 (İstanbul 1995) s.87-104 | Mervân en sonunda Mısır'da öldürüldü (26 Zilhicce 132 / 5 Ağustos 750). Onun ölümüyle Emevîler tarihe karışmış oluyordu. |  | Hesap: 26 Zilhicce 132 = 5 Ağustos 750 Çarşamba (±1-2). |
| m-002632 | 0751-01-01 | YIL-YALNIZ | TDV, TALAS SAVAŞI, Ahmet Taşağıl, DİA c.39 (İstanbul 2010) s.501 | Zilhicce 133'te (Temmuz 751) Talas nehri kıyısındaki Atlah mevkiinde cereyan eden savaş beş gün sürdü. | DergiPark Mevzu 13 (2025) (ilk geçiş: gün yok) | TDV ay veriyor (Zilhicce 133/Temmuz 751), gün vermiyor; savaş 5 gün sürdü. Atlas t=01-01 yıl yer tutucusu; ay doğru yöne bakıyor. |
| m-002640 | 0751-07-01 | YIL-YALNIZ | TDV, TALAS SAVAŞI, Ahmet Taşağıl, DİA c.39 (İstanbul 2010) s.501 | Zilhicce 133'te (Temmuz 751) ... savaş beş gün sürdü. ve İbnü'l-Esîr atfı: "savaşın Zilhicce 133 (Temmuz 751) tarihinde meydana geldiğini" |  | TDV yalnız ay. Atlasın 07-01'i ayın 1'i yer tutucusu: hicrî Zilhicce 133 hesapla ~14 Temmuz-12 Ağustos 751 arası yayılır, yani 'Temmuz' kesin değil (a |
| m-002639 | 0751-07-01 | YIL-YALNIZ | TDV, TALAS SAVAŞI, Ahmet Taşağıl, DİA c.39 (İstanbul 2010) s.501 | Zilhicce 133'te (Temmuz 751) Talas nehri kıyısındaki Atlah mevkiinde cereyan eden savaş beş gün sürdü. |  | m-002640 ile aynı bulgu. |
| m-003399 | 0910-01-15 | CELISKI | TDV, FÂTIMÎLER (bölüm: Eymen Fuâd Seyyid), DİA c.12 (İstanbul 1995) s. | 29 Rebîülâhir 297 (15 Ocak 910) tarihinde Ubeydullah ile birlikte Rakkāde'ye girdi. Ubeydullah 'Mehdî-Lidînillâh' ve 'Emîrü'l-mü'minîn' lakaplarıyla h | TDV UBEYDULLAH el-MEHDÎ, Mustafa Öz, DİA c.42 (İstanbul 2012) s.23-25 (/ubeydullah-el-mehd | AYRIM: TDV'nin iki maddesi AYNI olaylar zincirini (Rakkâde'ye varış + biat + halife ilânı) iki farklı güne koyuyor: FÂTIMÎLER 29 Rebîülâhir/15 Ocak (v |
| m-003404 | 0911-01-01 | TDV-KAPSAMIYOR |  |  |  | Batı tarihi; TDV kapsamıyor (bu geçişte başka kaynak aranmadı). |
| m-003695 | 0945-12-19 | TDV-TEK | TDV, BÜVEYHÎLER, Erdoğan Merçil, DİA c.6 (İstanbul 1992) s.496-500 | Nihayet kardeşlerden Ahmed 19 Aralık 945 tarihinde davet üzerine karışıklıklar içindeki Bağdat'a girdi ve Abbâsî Halifesi Müstekfî-Billâh kendisini em | Akyol (ilk geçiş, yalnız yıl) | Gün tek akademik kaynakta. /muizzuddevle slug'ı okunmadı (bu madde yerine BÜVEYHÎLER, tek sayfa). |
| m-003696 | 0945-12-19 | TDV-TEK | TDV, BÜVEYHÎLER, Erdoğan Merçil, DİA c.6 (İstanbul 1992) s.496-500 | Nihayet kardeşlerden Ahmed 19 Aralık 945 tarihinde ... Bağdat'a girdi ... emîrü'l-ümerâ tayin ederek ona Muizzüddevle ... lakabını verdi. |  | m-003695 ile aynı bulgu. |
| m-003874 | 0969-07-06 | CELISKI | TDV, İHŞÎDÎLER, Ahmet Ağırakça, DİA c.21 (İstanbul 2000) s.551-553 | ... bağlılıklarını bildirdiler (17 Şâban 358 / 6 Temmuz 969). Cevher aynı gün Fustat'a girdi. Böylece İhşîdîler Devleti sona erdi. | E. Cengiz, DergiPark İhya (ilk geçiş) | Hicrî gün iki kaynakta aynı (17 Şaban 358 Salı). Milâdî karşılık farklı: TDV 6 Temmuz, Cengiz 5 Ağustos. Hesap: 17 Şaban 358 = 6 Temmuz 969 Salı (±1-2 |
| m-004704 | 1066-10-14 | TDV-KAPSAMIYOR |  |  |  | Batı tarihi; TDV kapsamıyor. |
| m-006160 | 1187-07-04 | CIFT-TEYIT | TDV, KUDÜS (bölüm: Ömer Faruk Harman), DİA c.26 (Ankara 2002) s.323-32 | Selâhaddin, 4 Temmuz 1187'de Hittîn mevkiinde yapılan savaşta Kudüs krallık ordusunu yok etti. | Belleten 52/205 (1988), I. Demirkent, "Hittîn Zaferi ve Kudüs'ün Müslümanlarca Fethinin Ba | Bağımsız yazarlar (Harman / Demirkent). |
| m-006165 | 1187-10-02 | TDV-TEK | TDV, KUDÜS (bölüm: Ömer Faruk Harman), DİA c.26 (Ankara 2002) s.323-32 | Mi'rac kandiline denk düşen 27 Receb 583 (2 Ekim 1187) Cuma günü Selâhaddin Kudüs'e girdi. |  | Hesap: 27 Receb 583 = 2 Ekim 1187 Cuma, tutarlı (tablo; ±1-2). |
| m-006644 | 1219-01-01 | YIL-YALNIZ | TDV, MUHAMMED b. TEKİŞ, Abdülkerim Özaydın, DİA c.30 (Ankara 2020) s.5 | Cengiz Han Otrar üzerine yürüdü ve birkaç ay içinde şehri zaptetti (616/1219). |  | Yalnız yıl; 'birkaç ay' kuşatma. Atlas 01-01 yıl yer tutucusu. (Başlangıç 'Moğol istilâsı' için TDV Otrar/Moğollar maddesi okunmadı.) |
| m-007284 | 1258-01-22 | TDV-TEK | TDV, MÜSTA'SIM-BİLLÂH, Hacı Ahmet Özdemir, DİA c.32 (İstanbul 2006) s. | ... Moğollar başka bir engelle karşılaşmadan Bağdat önlerine indiler ve şehri kuşattılar (15 Muharrem 656 / 22 Ocak 1258). |  | Hesap: 15 Muharrem 656 = 22 Ocak 1258 Salı (±1-2). Savaş hazırlığı: 10 Muharrem 656 (17 Ocak 1258) Enbâr. Kuşatma başlangıcı = 22 Ocak; teslim 4 Safer |
| m-007352 | 1260-09-03 | CIFT-TEYIT | TDV, AYNİCÂLÛT SAVAŞI, Abdülkerim Özaydın, DİA c.4 (İstanbul 1991) s.2 | Öğleye kadar devam eden savaş sonunda Moğollar ... ağır bir mağlûbiyete uğradı. ... el-Melikü's-Saîd de öldürüldü (25 Ramazan 658 / 3 Eylül 1260). | Belleten 67/250 (2003) 781-800, Y. Arslantaş | TDV tarihi savaş sonu cümlesine bağlı parantezde veriyor (savaş günü). Hesap: 25 Ramazan 658 = 3 Eylül 1260 Cuma (±1-2). |
| m-007675 | 1282-03-30 | TDV-KAPSAMIYOR |  |  |  | Batı tarihi; TDV kapsamıyor. |
| m-007770 | 1291-05-18 | CIFT-TEYIT | TDV, HALÎL b. KALAVUN, Abdülkerim Özaydın, DİA c.15 (İstanbul 1997) s. | 17 Cemâziyelevvel 690 (18 Mayıs 1291) akşamı Templier şövalyelerinin tarikat binası dışında Akkâ'nın tamamı müslümanların eline geçti. 28 Mayıs'ta bur | Belleten, A. Aktan, "Memlûk-Haçlı Münasebetleri"; Cumhuriyet Ü. İlahiyat Fak. Dergisi XIV/ | Hesap: 17 Cemâziyelevvel 690 = 18 Mayıs 1291 Cuma (Aktan 'Salı' diyor; haftagünü uyumsuz, gün sayısı aynı). Templier binası 28 Mayıs ayrı olay. Atlas  |
| m-009106 | 1402-07-28 | CIFT-TEYIT | TDV, ANKARA SAVAŞI, Yusuf Halaçoğlu, DİA c.3 (İstanbul 1991) s.210-211 | Savaş büyük bir ihtimalle 28 Temmuz 1402 Cuma günü vuku bulmuştur. | Belleten, M. Ç. Keskin, "Çağdaş Kaynaklarda Ankara Savaşı Sonrası Bursa Sarayı'nın Yağmala | TDV 'büyük bir ihtimalle' çekince koyuyor. Keskin'in tarihi kesin yazması TDV'ye dayanıyor olabilir; bağımsızlık kısmi. |
| m-009567 | 1440-01-01 | TDV-KAPSAMIYOR |  |  |  | Batı tarihi; TDV kapsamıyor. |
| m-009727 | 1453-05-29 | CELISKI | TDV, İSTANBUL (bölüm: Işın Demirkent), DİA c.23 (İstanbul 2001) s.205- | İSTANBUL: "II. Mehmed 29 Mayıs 1453'te İstanbul'u fethederek Bizans hâkimiyetine son verdi." GALATA: "Cenevizliler'e tanınan hakları belirten ve Fâtih | Philippides, YILLIK: Annual of Istanbul Studies 2 (2020) 197-199 (ilk geçiş) | Fetih günü (29 Mayıs 1453) TDV İSTANBUL + Philippides ile teyitli. Ama atlas maddesi Galata'nın bağlanmasını anlatıyor: TDV GALATA fethi değil ahidnâm |
