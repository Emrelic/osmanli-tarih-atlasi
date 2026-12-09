# İkinci göz çeviri denetimi: Türkçe → Ermenice (hy) ve Gürcüce (ka)

Girdi: `ornek_hy.json`, `ornek_ka.json` (her biri 20 olay [b+d] + 15 arayüz dizgesi = 35 kayıt).
Yöntem: her kaydın tamamı Türkçesiyle satır satır karşılaştırıldı; zor cümleler önce zihinden çevrildi.
Mekanik sınamalar: `#` yer tutucu sayısı (35/35 eşit, iki dilde), parantez sayısı (fark yalnız açıklayıcı
eklerde: n10 b "(Ֆեթրեթի դարաշրջան)/(ფეთრეთის ხანის)", n16 "(բարեփոխումների)/(რეფორმების)" — zararsız),
n10'daki yerleşim listesi: TR 118 ad · hy 118 · ka 118 (düşen/eklenen ad yok).

**Sınır beyanı:** Denetçi Ermenice ve Gürcücenin ana dil konuşuru değildir; web/sözlük erişimi yoktu.
Dilbilgisi ve terim hükümleri model bilgisine dayanır. "teyitsiz" işaretli bulgular hata sayılmamıştır;
ana dil konuşuru ya da yerleşik terim sözlüğüyle teyit edilmelidir. Özellikle yerleşik özel ad
biçimleri (Ermenice/Gürcüce tarih yazımındaki karşılıklar) bu denetimde kesinleştirilemedi.

## Sayım tablosu

Kayıt, en ağır bulgusunun sınıfına sayılır.

| Dil | Hatasız | AĞIR | ORTA | HAFİF | Toplam |
|---|---|---|---|---|---|
| Ermenice (hy) | 19 | 0 | 9 | 7 | 35 |
| Gürcüce (ka) | 28 | 0 | 0 | 7 | 35 |

(ka'da n35 yalnız teyitsiz not taşır, hatasız sayıldı.)

## Tekrar eden hata kalıpları

1. **hy — sözcük düzeyinde birebir çeviri, yanlış çağrışımlı terim:** "dolgu" → լցոն (yemek dolgusu),
   "seri-uydurma" → շարքային (sıradan/er), "madde" → հոդված (makale), "vali kaymakamı" → վալիի կայմակամ
   (iki makam gibi okunur). Türkçenin sözlük karşılığı alınmış, bağlamdaki anlam değil.
2. **hy — fiil yönetimi (rection) hataları:** "X'i Y ile takas etti" → փոխանակեց Y-ի հետ ("Y ile birlikte
   değiş tokuş etti" diye okunur), ապահովեց փղեր (ապահովել nesneyi -ով ister); "Bâb-ı Âli Baskını" →
   Բարձր Դռան հարձակումը (iyelik eki "Babıâli'nin yaptığı saldırı" diye de okunur).
3. **hy — özel adlarda tutarsızlık:** n5'te adların yarısı Ermeni harfine çevrilmiş, yarısı Latin kalmış;
   n20'de Özi modern ada (Օչակով) çevrilmiş, Kılburun Türkçe kalmış.
4. **hy ve ka — tarihî ad yerine modern ad (hafif):** Boğdan → Մոլդովա / მოლდოვა (tarihî beylik için
   Մոլդավիա / მოლდავეთი daha yerinde); "b." (bin) kısaltması iki dilde de okura yabancı.
5. **ka — genel olarak doğal ve sadık;** kalan bulgular üslup ve ad tercihleri düzeyinde. Arayüz
   dizgesinde "🌍 Dünya" etiketi Türkçe bırakılmış (arayüzdeki etiket çevriliyse uyumsuz — teyitsiz).

AĞIR sınıf (anlam ters, özne-nesne karışması, olgu düşmesi/eklenmesi, kaynak/belirsizlik beyanının
kaybı) **iki dilde de bulunmadı.** Kaynak beyanları korunmuş: n6 "TDV İslâm Ansiklopedisi'nin Riyad
maddesine göre" iki dilde var; n22 "(gün kaynakta yok)" iki dilde doğru; n12 tarih aralıkları ve "MÖ"
iki dilde doğru; n19'daki hicrî/mîlâdî "86/705" korunmuş.

## Bütün bulgular — Ermenice (hy)

| n | Sınıf | Mevcut ibare | Önerilen ibare | Gerekçe | Güven |
|---|---|---|---|---|---|
| 3 | ORTA | կարթագենցիները | կարթագենացիները | Ermenicede yerleşik etnonim "կարթագենացի"dir; "կարթագենցի" standart dışı görünüyor. | orta |
| 3 | HAFİF | (Ցերե) | (Կերե) | Latince Caere klasik okunuşla K ile aktarılır; teyitsiz. | düşük |
| 4 | HAFİF | մեկնում է երրորդ արշավանք | մեկնում է երրորդ արշավանքի | "Sefere çıkmak" yönelme hâli ister; mevcut hâli konuşma dilinde kabul edilebilir. | düşük |
| 5 | ORTA | Dóre (Դորի, Libtáko) → … → Hómbori → Kábara (Կաբարա) | Դորե (Դորի, Լիբտակո) → … → Հոմբորի → Կաբարա | Başlıkta Ermeni harfiyle yazılan adlar gövdede Latin bırakılmış; aynı kayıtta yarım çeviri tutarsız. | yüksek |
| 5 | HAFİF | Սեյ | Սայ | Nijer'deki Say kasabası "Sai" okunur; "Սեյ" İngilizce okunuşa benziyor; teyitsiz. | düşük |
| 6 | ORTA | Ալ Ռաշիդի (Շամմար) վալիի կայմակամին | Ալ Ռաշիդի (Շամմար) կառավարչի տեղակալին | "Vali kaymakamı" valinin vekili demektir; birebir aktarım iki ayrı makam gibi okunur (ka doğru çevirmiş: ვალის მოადგილე). | orta |
| 6 | HAFİF | քաղաքին օգնական ուժեր չկարողանալ ուղարկելը | քաղաքին օգնական ուժեր ուղարկել չկարողանալը | Adlaştırmada olumsuz yardımcı fiil sona gelir; mevcut sıra anlaşılır ama aksak. | orta |
| 6 | HAFİF | Աբդուլազիզ բ. Սաուդը | Աբդուլազիզ իբն Սաուդը | "b." Türkçe kısaltma; Ermeni okur için açık değil. | orta |
| 8 | HAFİF | Երկու հատորներն էլ | Երկու հատորն էլ | Sayı sıfatından sonra tekil daha doğal. | orta |
| 9 | HAFİF | Մամլուքների սահմանի Մալաթիան | Մամլուքների սահմանին գտնվող Մալաթիան | "Sınırdaki" anlamı iyelikle zayıf veriliyor. | orta |
| 10 | HAFİF | միջգահակալությունը | միջթագավորությունը (ya da yalnız "Ֆեթրեթի դարաշրջանը") | "Interregnum" için yerleşik terim "միջթագավորություն" olabilir; "միջգահակալություն" uydurma olabilir — teyitsiz. | düşük |
| 10 | HAFİF | Նույն ամսաթվին կորցրած այլ բնակավայրեր | Նույն ամսաթվին կորսված այլ բնակավայրեր | "Elden çıkan" edilgen/oluş anlamı "կորսված" ile daha iyi verilir. | orta |
| 11 | ORTA | Բարձր Դռան հարձակումը | Հարձակումը Բարձր Դռան վրա (ya da Բաբըալիի հեղաշրջումը) | İyelik yapısı "Babıâli'nin yaptığı saldırı" diye de okunur; saldırının hedefi belirsizleşiyor. | orta |
| 11 | HAFİF | իթթիհադականների | իթթիհատականների | Ermeni tarih yazımında "իթթիհատական" biçimi yaygındır; teyitsiz. | düşük |
| 12 | ORTA | Փուլերի շարքային հարմարեցման 14C թվագրումները | Փուլերի 14C թվագրումները՝ ըստ հաջորդականության (սերիական) մոդելավորման | "Շարքային" Ermenicede "sıradan, er" anlamı taşır; radyokarbon dizi-uydurma (wiggle-matching) yöntemi kaybolur. | orta |
| 15 | HAFİF | Նապոլեոնի հրաժարականով | Նապոլեոնի գահից հրաժարվելով | "Հրաժարական" istifa demektir; tahttan feragat için "գահից հրաժարում" daha kesin. | orta |
| 16 | HAFİF | տրվեց Մոլդովային | տրվեց Մոլդավիային | 1856'daki Boğdan beyliği için tarihî ad "Մոլդավիա" daha yerinde. | orta |
| 17 | ORTA | փոխանակեց 500 մարտական փղի հետ | փոխանակեց 500 մարտական փղի դիմաց | "-ի հետ" "biriyle (ortakla) değiş tokuş" okunur; takasın karşılığı "դիմաց/փոխարեն" ile verilir. | orta |
| 17 | ORTA | Սելևկոսին ապահովեց փղեր | Սելևկոսին ապահովեց փղերով | "Ապահովել" kişiyi + araç hâli (-ով) ister; mevcut yapı dilbilgisi hatası. | orta |
| 17 | HAFİF | Մաուրյան կայսրության | Մաուրյաների կայսրության | Hanedan adı sıfat yerinde garip duruyor. | düşük |
| 20 | ORTA | Օչակովը և Քիլբուրունը | Օչակովը և Կինբուրնը (ya da ikisi de Osmanlı adıyla: Օզին և Քըլբուրունը) | Aynı cümlede biri modern/yerleşik ada çevrilmiş, öteki Türkçe kalmış; Kinburn'ün yerleşik biçimi var. | orta |
| 27 | ORTA | յուրաքանչյուր հոդված | յուրաքանչյուր գրառում | "Madde" burada kronoloji kaydıdır; "հոդված" makale/yasa maddesi demektir (ka doğru: ჩანაწერი). | orta |
| 27 | HAFİF | ժամանակագրության մեջ է; "🌍 Աշխարհ" | ժամանակագրության մեջ է. «🌍 Աշխարհ» | Ermenicede ";" ve düz tırnak kullanılmaz; միջակետ (.) ve « » beklenir. | orta |
| 30 | ORTA | պետության լցոնի տակ | պետության լցման (գունալցման) տակ | "Լցոն" yemek dolgusu/iç anlamındadır; harita dolgusu için "լցում" kullanılır. | orta |
| 31 | HAFİF | հեռանալ այնքան | հեռացնել տեսադաշտն այնքան / փոքրացնել մասշտաբն այնքան | "Հեռանալ" "çekip gitmek" çağrışımı taşır; kamera uzaklaştırma anlamı zayıf. | düşük |

Bulgusuz ya da yalnız not düşülen (hatasız sayılan) hy kayıtları: 1, 2, 7, 13, 14, 18, 19, 21, 22, 23,
24, 25, 26, 28, 29, 32, 33, 34, 35 (19 kayıt). Notlar: n2 "Մուհամմեդ Տապար" yerine "Մուհամմադ Թափար"
düşünülebilir (teyitsiz, sayılmadı); n24 "թեք նետում" fizikteki "eğik atış"ın birebir karşılığı, kabul
edilebilir; n26 "token-ը" Latin bırakılmış, arayüz için kabul edilebilir; n33'te "Fatih" → "Մեհմեդ Ֆաթիհ"
açıklayıcı ek, olgu eklemesi değil.

## Bütün bulgular — Gürcüce (ka)

| n | Sınıf | Mevcut ibare | Önerilen ibare | Gerekçe | Güven |
|---|---|---|---|---|---|
| 5 | HAFİF | სება (Yagha) … დორი (Dóre, Libtáko) | სება (იაღა) … დორე (დორი, ლიბტაკო) | Ana ad/parantez sırası Türkçenin tersine çevrilmiş ve bir kısım ad Latin kalmış; anlam kaybı yok. | orta |
| 6 | HAFİF | დაარსების წამად ითვლება | დაარსების მომენტად ითვლება | "Წამი" saniye/an demektir; tarihî "an" için "მომენტი" daha doğal. | orta |
| 6 | HAFİF | აბდულაზიზ ბ. საუდის | აბდულაზიზ იბნ საუდის | "b." Türkçe kısaltma; Gürcü okur için açık değil. | orta |
| 14 | HAFİF | კუკს კეალაკეკუაზე კლავენ | კუკს კეალაკეკუაში კლავენ | Körfez için "-ში" (içinde) daha doğal; "-ზე" "üstünde". | düşük |
| 16 | HAFİF | მოლდოვას გადაეცა | მოლდავეთს გადაეცა | 1856'daki Boğdan beyliği için tarihî ad "მოლდავეთი" daha yerinde. | orta |
| 20 | HAFİF | ოზი და ქილბურუნი | ოჩაკოვი და კინბურნი | Yerleşik Gürcüce biçimler var; Osmanlı adının korunması atlasın tercihi olabilir, tutarlı olduğu için hafif. | orta |
| 27 | HAFİF | "🌍 Dünya" | "🌍 მსოფლიო" | Etiket Türkçe bırakılmış; arayüzdeki etiket Gürcüceye çevriliyse okur eşleştiremez — teyitsiz (arayüz dizgesi görülmedi). | düşük |
| 34 | HAFİF | მასთან ერთად მიმდინარე | მასთან ერთად მოძრავი / სინქრონულად ნაჩვენები | "Akacak" (zamanla birlikte akan) anlamı "მიმდინარე" (süregelen, güncel) ile tam karşılanmıyor. | düşük |

Bulgusuz (hatasız) ka kayıtları: 1, 2, 3, 4, 7, 8, 9, 10, 11, 12, 13, 15, 17, 18, 19, 21, 22, 23, 24,
25, 26, 28, 29, 30, 31, 32, 33, 35 (28 kayıt). Notlar: n35 "ქვენაბიჯი" sözcüğü "ქვე-" önekli olağan bir
türetme gibi görünüyor ama sözlükte teyit edilemedi (teyitsiz, sayılmadı); n2 "სელჩუკი სულთნის" yerine
"სელჩუკთა სულთნის" düşünülebilir (teyitsiz, sayılmadı); n17'de Türkçenin edilgeni ("bırakıldı") etken
yapılmış ("სელევკმა დაუტოვა"), özne doğru, anlam korunmuş.

## Çeviri dışı not (kaynak metin)

- n6 Türkçe kaynak 1902 Riyad baskınını "İkinci Suûd Devleti'nin kuruluş anı" diyor; yaygın akademik
  sınıflamada 1902 **Üçüncü** Suûd Devleti'nin başlangıcıdır (İkinci devlet 1824–1891). Çeviriler kaynağa
  sadık; düzeltme gerekiyorsa Türkçe kaynakta yapılmalı. Bu, bu denetimde kaynakla teyit edilmedi (ağ yok).

## Yayına uygunluk hükmü

- **Ermenice (hy): ŞARTLI UYGUN — düzeltmeden sonra.** AĞIR bulgu yok; olgular, tarihler, kaynak ve
  belirsizlik beyanları korunmuş. Ancak 9 kayıtta ORTA bulgu var ve bunların bir kısmı eğitim metninde
  yanlış okumaya yol açabilir (n11 saldırının hedefi, n17 takas ve "sağladı" yapısı, n12 yöntem adı,
  n6 makam adı). Kalıp sistematik (birebir sözlük karşılığı, fiil yönetimi), dolayısıyla örneklem dışı
  kayıtlarda da benzer oranda görülmesi beklenir. Öneri: ORTA bulgular düzeltilsin ve çeviri hattına
  "bağlam anlamı + fiil yönetimi" talimatı eklensin; yayından önce bir ana dil konuşurunun 20-30 kayıtlık
  ikinci örneklemi okuması.
- **Gürcüce (ka): UYGUN.** AĞIR ve ORTA bulgu yok; 7 HAFİF bulgu üslup ve ad tercihi düzeyinde,
  yayını bekletmez. Terim seçimleri (ვალის მოადგილე, ჩანაწერი, შევსება, ტახტზე უარის თქმა) Ermeniceden
  belirgin biçimde daha bağlam-duyarlı. Tek açık soru n27'deki Türkçe bırakılmış "Dünya" etiketidir;
  arayüzdeki etiketle eşleşme kontrol edilmeli.

Her iki hüküm, ana dil konuşuru olmayan bir denetçinin model bilgisine dayanır (bkz. sınır beyanı).
