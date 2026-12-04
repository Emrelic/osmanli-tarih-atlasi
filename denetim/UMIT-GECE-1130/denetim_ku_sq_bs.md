# İkinci göz çeviri denetimi — ku / sq / bs

Girdi: `ornek_ku.json`, `ornek_sq.json`, `ornek_bs.json` (her biri 35 kayıt: 20 olay [b+d] + 15 arayüz).
Yöntem: her kaydın tamamı Türkçesiyle satır satır karşılaştırıldı; zor cümleler önce kafadan çevrildi, sonra mevcut metinle kıyaslandı. 10 numaralı kayıttaki 118 adlık yer listesi betikle sayıldı: üç dilde de 118/118, liste elemanı düşmemiş, eklenmemiş.

**Sınır beyanı:** Denetçi bu üç dilin hiçbirinin ana dil konuşuru değildir. Kurmancîde güven en düşüktür (sözlük ve standart yazım tartışmalı; ağız farkları büyük). Dilbilgisi ve terim hükümlerinin bir bölümü "teyitsiz" işaretlidir; bunlar yayından önce ana dil konuşurunca bakılacak adaylardır, kesin hata değildir. Web ve sözlük kullanılmadı.

## 1. Sayım tablosu (kayıt başına en ağır bulgu)

| Dil | Kayıt | Hatasız | AĞIR | ORTA | HAFİF |
|---|---|---|---|---|---|
| ku (Kurmancî) | 35 | 18 | 0 | 9 | 8 |
| sq (Arnavutça) | 35 | 28 | 0 | 3 | 4 |
| bs (B/H/S ortak) | 35 | 25 | 0 | 1 | 9 |

Hiçbir dilde AĞIR bulgu yok: anlam ters dönmesi, özne-nesne karışması, olgu düşmesi/eklenmesi, kaynak beyanı ("TDV İslâm Ansiklopedisi'nin Riyad maddesine göre", "Ammianus ... hazır bulunmuştu", "md. 6", "fiilî yönetime geçişi 1816") kaybı görülmedi. Tarihler, sayılar (73 gün, 500 fil, 65 minyatür, 14C aralıkları), `#` yer tutucuları üç dilde de eksiksiz.

## 2. Tekrar eden kalıplar

**ku**
- Türkçe yazım harflerinin (ı, ğ, ö, ü, İ, ş) Kurmancî Latin alfabesine geçirilmeden kalması ve aynı listede yarı yarıya uyarlanması (Kirşehîr ama Çankırı, Kirklareli ama Balıkesir, Girava İmralıyê). Kurmancî alfabesinde ı/ğ/ö/ü yoktur.
- Türkçe kalıp çevirileri (calque): "paşve girt" (geri aldı), "jimartina paşverû" (geri sayım; *paşverû* Kurmancîde "gerici" anlamı da taşır), "Xuyanga kûreyê" (küre), "nexşeya rast" (düz harita → "doğru harita" diye okunabilir).
- Edat/yön hataları: "li Boxdanê hat dayîn" (Boğdan'a değil Boğdan'da), "gihîşt peravê" (kenar → kıyı).
- Ergatif yapı tutarsızlığı (3. kayıt başlığında öznenin bir yarısı eğik halde, öteki yalın).

**sq**
- Türkçe harfli özel ad sızıntısı: "Kılburuni" (ı), listede ü'lü adlar (Lüleburgaz, Karamürsel, Këprühisar) ile y'ye uyarlananlar (Kytahja, Sëgyt) yan yana.
- Yerleşik biçimden sapan özel ad: "Mexh Dabik" (beklenen "Marxh Dabik").
- Üslup: Türkçe "kapısını araladı" inceliği "i hapi derën" ile düzleşmiş (ku'da da aynı).

**bs**
- Adların yarı uyarlanması: Malatye (tamlayan) / Malatya (yalın); Rašidida / Al Rešid; Čandraguptom Mauryom / Maurijskog carstva; Antalija ama Konya.
- Arayüzde Türkçe etiket kalmış: "🌍 Dünya" (ku ve sq çevirmiş).
- "pohod" (askerî sefer) keşif yolculuğu için kullanılmış.

**Üç dilde ortak:** 1. kayıttaki "Almanya'dan II. Cumhuriyet'e döner" ku "vedigere", sq "kthehet" ile "geri döner" anlamına kaymaya açık; Türkçedeki anlam "değişir/geçer". bs ("mijenja se") doğru.

## 3. Kaynak metin notu (çeviri hatası değil, Türkçe metinde)

- **6. kayıt:** Türkçe "İkinci Suûd Devleti'nin kuruluş anı" diyor. Yaygın akademik sayıma göre 1902 Riyad baskını **Üçüncü** Suûd Devleti'nin (bugünkü Suudi Arabistan) başlangıcıdır (Birinci 1744/1727–1818, İkinci 1824–1891). Çeviriler Türkçeyi sadakatle izlemiş. Güven: yüksek (genel bilgi; TDV maddesi bu denetimde okunmadı). Türkçe metnin kaynağıyla kontrolü önerilir.

## 4. Bütün bulgular

Sütunlar: n · sınıf · mevcut ibare → önerilen ibare · gerekçe · güven.

### ku (Kurmancî)

| n | Sınıf | Mevcut | Önerilen | Gerekçe | Güven |
|---|---|---|---|---|---|
| 1 | ORTA | gihîşt peravê rojava yê Viyanayê | gihîşt kenarê rojavayî yê Viyanayê | *perav* kıyı/sahil demektir, şehrin batı kenarı değil. | orta |
| 1 | HAFİF | ji Almanyayê vedigere Komara II. | ji Almanyayê derbasî Komara Duyem dibe | *vedigere* "geri döner" diye okunur; Türkçede kast edilen "geçer". | orta |
| 3 | ORTA | Etrûsk û Kartacayiyan Phokaiayî ... derxistin | Etrûskan û Kartacayiyan Phokaiayiyan ... derxistin | Geçişli geçmiş zamanda iki özne de eğik halde olmalı; ilki yalın kalmış. | orta |
| 3 | HAFİF | vekişiya Eleaya Îtalyaya Başûr | vekişiyan Eleayê, li Îtalyaya Başûr | "Güney İtalya'da Elea'ya" ilişkisi tamlamayla bulanıklaşmış; çoğul özneyle fiil uyumu. | düşük (teyitsiz) |
| 6 | ORTA | Riyad ... paşve girt | Riyad ... ji nû ve girt / vegirt | *paşve girtin* Türkçe "geri almak" kalıbı; Kurmancîde "geri çekmek" anlamına da gelebilir. | orta (teyitsiz) |
| 6 | ORTA | Li gorî xala Riyad a Ansîklopediya Îslamê | Li gorî gotara "Riyad" ya Ansîklopediya Îslamê | *xal* "nokta/madde (bent)" demektir; ansiklopedi maddesi *gotar*. | orta |
| 6 | HAFİF | di sî salên piştî de | di sî salên paşê de | *piştî* edattır, sıfat gibi kullanılmış. | orta |
| 8 | HAFİF | berhemên herî biha ... ji aliyê belgekirinê ve | berhemên herî hêja ... ji aliyê belgeyî ve | *biha* daha çok "pahalı"; "belgesel açıdan" için *belgekirin* (belgeleme) kayık. | orta |
| 9 | HAFİF | li ser sînorê Memlûk | li ser sînorê Memlûkan | Devlet adı halk adı olarak çoğul tamlayan ister. | düşük |
| 10 | ORTA | Aydın, Bartın, Çankırı, Balıkesir, Akyazı, Söğüt, Tatarpazarcığı, İpsala, İhtiman, Girava İmralıyê, Gölyazı … | Aydin, Bartin, Çankiri, Balikesir, Akyazî, Sogût, Tatarpazarcixê/Tatarpazarcik, Îpsala, Îhtiman, Girava Îmraliyê, Golyazî … (tek kural) | Kurmancî alfabesinde ı/ğ/ö/ü/İ yok; aynı listede kimi adlar uyarlanmış, kimi bırakılmış. Ya hepsi Türkçe resmî yazımda bırakılmalı ya hepsi uyarlanmalı. | yüksek (tutarsızlık), orta (önerilen biçimler) |
| 10 | HAFİF | Skopje (Üsküp) | Üsküp (Skopje) ya da Skopje | Listenin geri kalanında ana ad Türkçe, parantez modern ad; burada sıra ters. | yüksek |
| 10 | HAFİF | di bîra Osmaniyan de neqişand | di bîra Osmaniyan de neqiş kir / nexşand | *neqişand* olumsuzluk eki *ne-* ile karıştırılabilir. | düşük (teyitsiz) |
| 11 | HAFİF | bi êrişa çekdar ... hat xistin; Wezîrê Herbê | ... hat rûxandin / ji desthilatê hat xistin; Wezîrê Şer | *hat xistin* tek başına "düşürüldü" için belirsiz; *Herb* Arapça alıntı. | düşük (teyitsiz) |
| 12 | ORTA | Niştecihbûna tîpîk a çanda Erlitou | Cihê tîp (cihê nimûne) yê çanda Erlitou | Arkeolojide "tip yerleşimi" (type site) "tipik yerleşim" değildir; terim kaymış. | orta |
| 12 | HAFİF | Dîrokên 14C yên rêz-lihevanînê | Dîrokên 14C yên bi modela rêzê hatine hesibandin | Uydurma bileşik; Türkçesi de belirsiz. | düşük (teyitsiz) |
| 13 | ORTA | jimartina paşverû ya çar hefteyî | hejmartina berevajî ya çar hefteyî | *paşverû* Kurmancîde "gerici, geriye dönük" anlamı taşır; geri sayım için yanıltıcı. | orta |
| 15 | ORTA | Bi dev ji textberdana Napolyon | Piştî ku Napolyon dev ji text berda / Bi dest ji text berdana Napolyon | İki kalıp (*dev jê berdan* + *textberdan*) birbirine karışmış, cümle dilbilgisel değil. | orta |
| 15 | HAFİF | rêveberiya kiryarî | rêveberiya fiîlî / ya rastîn | *kiryarî* "uygulamalı/eylemsel"; "fiilî" karşılığı zayıf. | düşük |
| 16 | ORTA | başûrê Besarabyayê ... li Boxdanê hat dayîn | ... ji Boxdanê re hat dayîn / dayîn Boxdanê | *li* "-de" bulunma edatıdır; "Boğdan'a verildi" yerine "Boğdan'da verildi" diye okunur. | orta |
| 16 | HAFİF | taahhudeke navneteweyî; deriyê ... vekir | sozekî navneteweyî; deriyê ... nîvvekirî kir / qelişand | Türkçe/Arapça alıntı; "araladı" inceliği kaybolmuş. | düşük |
| 17 | HAFİF | Chandragupta, Arakhosia, Gedrosia, Paropamisadae | Çandragûpta, Arakosya, Gedrosya, Paropamîsad | İngilizce/Latince yazım; Kurmancî alfabesine uyarlanmamış. | orta |
| 24 | HAFİF | dûr û nêz dibe | dûr dikeve û nêz dibe | "uzaklaşıp yaklaşır" sırası ve hareket fiili. | düşük |
| 25 | ORTA | Xuyanga kûreyê ... li şûna nexşeya rast | Xuyanga gogê ... li şûna nexşeya pehn | *kûre* Türkçe "küre"; *rast* "doğru" diye de okunur, "düz (yassı)" değil. | orta |
| 26 | HAFİF | Moda pêşdebir bigire | Moda pêşdebiran bigire | Tamlama eki eksik. | düşük |
| 31 | HAFİF | dûr biçe | dûr bixe (zoom) / nexşeyê dûr bike | "Uzaklaş" kamera yakınlaştırma anlamında; *dûr biçe* "uzağa git". | düşük |
| 35 | HAFİF | bingav HAT JÊBIRIN | gava jêrîn HAT DERXISTIN / ELÎMÎNE BÛ | *bingav* uydurma görünüyor; "elendi" silinmekten çok "eleme dışı kaldı". | düşük (teyitsiz) |

Hatasız (18): 2, 4, 5, 7, 14, 18, 19, 20, 21, 22, 23, 27, 28, 29, 30, 32, 33, 34. Soranî karışması görülmedi.

### sq (Arnavutça)

| n | Sınıf | Mevcut | Önerilen | Gerekçe | Güven |
|---|---|---|---|---|---|
| 1 | HAFİF | kthehet nga Gjermania te Republika II | kalon nga Gjermania te Republika e Dytë | *kthehet* "geri döner" çağrıştırır; "Republika II" yerine sıra sayısı tam yazılır. | orta |
| 6 | HAFİF | ua merr rashididëve Riadin | ua rimerr Riadin rashididëve | "geri alma" kaybolmuş (*rimerr*); ayrıca metinde "rashididë" / "Al Rashid" tutarsızlığı. | orta |
| 8 | HAFİF | me 65 miniaturat | me 65 miniaturat e tij / me 65 miniatura | Belirlilik eki bağlamsız kalmış. | düşük |
| 10 | ORTA | e ngulit në kujtesën osmane | e nguliti në kujtesën osmane | Türkçe geçmiş zaman (kazıdı); *ngulit* şimdiki zaman biçimi gibi görünüyor. | orta (teyitsiz) |
| 10 | HAFİF | Lüleburgaz, Karamürsel, Këprühisar, Karaçepüsh ↔ Kytahja, Sëgyt, Gjymylxhinë | tek kural (ya ü→y hepsinde ya hiçbirinde) | Aynı listede ü korunmuş ve uyarlanmış adlar yan yana. | yüksek |
| 13 | ORTA | drejt Mexh Dabikut | drejt Marxh Dabikut | Mercidâbık / Marj Dabiq'in Arnavutça yerleşik yazımı beklenen biçim değil; "Mexh" büyük olasılıkla bozulma. | orta |
| 16 | HAFİF | i hapi derën edhe ndërhyrjes | e la derën gjysmë të hapur edhe për ndërhyrjen | "Aralamak" (yarı açmak) inceliği kaybolmuş. | düşük |
| 20 | ORTA | Kılburuni | Kinburni (ya da Këllburuni) | Türkçe ı harfi Arnavutçada yok; aynı cümlede Özi doğru biçimde "Oçakovi" olmuş, Kılburun'un karşılığı Kinburn'dur. | yüksek |

Hatasız (28): 2, 3, 4, 5, 7, 9, 11, 12, 14, 15, 17, 18, 19, 21–35. Arayüz dizgeleri dilbilgisi ve terim açısından temiz.

### bs (Boşnakça/Hırvatça/Sırpça ortak metin)

| n | Sınıf | Mevcut | Önerilen | Gerekçe | Güven |
|---|---|---|---|---|---|
| 3 | HAFİF | etrurska (cerska) vlast | etrurska vlast (Caere) | "cerska" sıfatı okura Caere'yi hatırlatmıyor; kaynaktaki ad korunmalı. | orta |
| 3 | HAFİF | na ostrvu (3) ↔ Kanarskih otoka (4), otok İmralı (10) | tek seçim: ostrvo ya da otok | Aynı metinde iki standart sözcüğü karışık. | yüksek |
| 4 | HAFİF | kreće na treći pohod | kreće na treće putovanje | *pohod* askerî sefer çağrıştırır; Kolomb'un yolculukları için yerleşik terim *putovanje*. | orta |
| 6 | HAFİF | Rašidida ↔ porodice Al Rešid | Rašidida ↔ porodice Al Rašid | Aynı ailenin adı iki biçimde. | yüksek |
| 8 | HAFİF | Dovršen II tom Hunername | Dovršen II tom Hunernamea / „Hunername“ | Eser adı çekimsiz bırakılmış, cümlede yalın hal gibi duruyor. | düşük (teyitsiz) |
| 9 | HAFİF | Zauzimanje Malatye ↔ Zauzeta je Malatya | Malatije / Malatija (ya da Malatye / Malatya ama tek kural) | Tamlayanda uyarlanmış, yalında Türkçe yazım kalmış. | orta |
| 10 | HAFİF | na polju Çubuk; Antalija ↔ Konya, Kayseri | na polju Čubuk; tek kural | Anadolu adları Türkçe, Balkan adları Slavca: bilinçli tercih olabilir, ama Antalija tek istisna. | orta |
| 17 | HAFİF | Čandraguptom Mauryom; Mauryama ↔ Maurijskog carstva | Čandraguptom Maurjom; Maurjama | Aynı hanedan adı iki yazımla. | orta |
| 24 | HAFİF | kosi hitac | kosi let / kosi prelet | *hitac* atış (silah) anlamında; kamera hareketi için *let* daha doğal. | düşük |
| 27 | ORTA | oni s oznakom "🌍 Dünya" | oni s oznakom "🌍 Svijet" | Arayüz etiketi Türkçe bırakılmış (ku ve sq çevirmiş); arayüzdeki gerçek etiketle eşleşmesi kontrol edilmeli. | orta |
| 33 | HAFİF | (smrt Osvajača) | (smrt Mehmeda Osvajača) / (smrt Fatiha) | Lakap tek başına çevrilince kişi tanınmıyor. | orta |

Hatasız (25): 1, 2, 5, 7, 11, 12, 13, 14, 15, 16, 18, 19, 20, 21, 22, 23, 25, 26, 28, 29, 30, 31, 32, 34, 35.

**Üç standarda uygunluk (bs):**
- **İjekavica:** tutarlı ve eksiksiz (dvije, rijeke, prije/poslije, svijet, cijelo, mjeseci, djela, Njemačka, vrijednijih). Ekavî sızıntı yok.
- **Sözcük seçimi:** metin fiilen **Boşnakça standardındadır**: aylar (april, januar, decembar), sedmica, hronologija, historiografija, evropski, sistem, lista, karta. Hırvatça karşılıkları (travanj, tjedan, kronologija, europski, sustav, popis) yok, yalnız birkaç Hırvatça-eğilimli sözcük var (otok, preglednik, odaberi). Sırpçaya göre de "historiografija", "karta" (sr. "istoriografija", "mapa") Boşnakçaya yakın.
- **Sonuç:** Boşnakça okur için doğal; Hırvat okur aylar ve "sedmica/hronologija" yüzünden yabancı bulur; ijekavian Sırp (Bosna Sırpları, Karadağ) okur için kabul edilebilir. "Ortak metin" olarak sunulacaksa etiket "bs" kalmalı, Hırvatça standart iddiası taşımamalı. otok/ostrvo tek seçime indirilmeli.

## 5. Yayına uygunluk hükmü

- **sq — yayına uygun (küçük düzeltmeyle).** 28/35 hatasız; 3 ORTA bulgunun ikisi özel ad (Kılburun, Mercidâbık), biri tek fiil zamanı. Akış doğal, terimler (Porta e Lartë, Komiteti Bashkim e Përparim, vendbanim tip, p.e.s.) yerinde. Üç düzeltme yayından önce yapılmalı.
- **bs — yayına uygun.** 25/35 hatasız; tek ORTA bulgu Türkçe kalan arayüz etiketi. Kalan bulgular ad tutarlılığı ve üslup. İjekavica tutarlı. Etiket/ad tutarlılığı bir geçişte düzeltilebilir.
- **ku — koşullu: ana dil konuşuru gözden geçirmeden yayına uygun değil.** AĞIR bulgu yok, anlam genelde korunmuş, ama 35 kayıttan 9'unda ORTA bulgu var: Türkçe kalıp çevirileri (paşve girt, paşverû, kûre), edat hataları (li Boxdanê), bir bozuk cümle (15), terim kayması (tip yerleşimi) ve yer adlarında Kurmancî alfabesine aykırı karışık yazım. Örneklemdeki oran (yaklaşık dörtte bir) bütün korpusa yayılırsa okurun güvenini sarsar. Ayrıca denetçinin Kurmancî güveni en düşük olduğundan "teyitsiz" işaretli bulgular ana dil konuşurunca doğrulanmalı. Öneri: yer adı yazım kuralı (Türkçe resmî yazım mı, Kurmancî uyarlama mı) önce karara bağlanmalı, ardından ku çevirisi bu kuralla ve kalıp çeviri listesiyle yeniden geçirilmeli.
