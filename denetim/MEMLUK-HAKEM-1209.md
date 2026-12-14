# Hakemli karar: Eyyûbî/Memlûk gün çelişkileri (6 madde)

Yöntem: kaynaklar açılıp ham metinden okundu (archive.org djvu metni: Lane-Poole *Saladin* 1898, Lane-Poole *History of Egypt in the Middle Ages* 1901, Muir *The Mameluke or Slave Dynasty* 1896, Conder çev. Beha ed-Din *The Life of Saladin* PPTS 1897, Quatremère çev. Makrîzî *Histoire des sultans mamlouks*, İbn Tağrîberdî *en-Nücûmü'z-zâhire* Arapça baskı OCR'ı; TDV maddeleri WebFetch ile). Atlas dosyalarına dokunulmadı.
Ham metinler: `C:\Users\emrem\AppData\Local\Temp\claude\s\273179737246\scratchpad\mk\` (sal.txt, egy.txt, muir.txt, bah.txt, mq1.txt, mq2.txt, nuj3.txt; h.py = hicrî-miladî tablo betiği).
Hicrî-miladî sınaması: tablo (Hicrî 1 Muharrem 1 = Cuma 16 Temmuz 622 Jülyen) + haftanın günü. Tablo gözleme dayalı gerçek ay başından en çok ±1 gün şaşar; kaynakta haftanın günü varsa o belirler. 1582 öncesi bütün günler **Jülyen** (kaynak günü; çevrilmedi).
Okunmadı: İbn Furât (Cook çev., Routledge 2020: archive.org 403, ödünç kitap, aşılmadı); Amitai-Preiss *Mongols and Mamluks* 1995 (Cambridge yalnız "Rajab 680/October 1281" gösterdi, gün yok); Ouerfelli HAL pdf (Access Denied); Dorar.net (403); Setton/Runciman/Richards-İbn el-Esîr (erişilemedi); Makrîzî *Sulûk* ve İbn Tağrîberdî'nin Barsbay'ın kendi vefat maddesi (OCR'da bulunamadı); EI² (okunmadı; yalnız arama özetinde var).

## ÖZET TABLO
| # | Madde | Karar | Durum |
|---|---|---|---|
| 1 | Şîrkûh ölümü | **23 Mart 1169**; 26 Mart = Selâhaddin'in vezirliği (ayrı olay) | çelişki aslında iki ayrı olay; TDV + Lane-Poole aynı gün |
| 2 | Akkâ önünde Haçlı ordugâhı/kuşatma başı 1189 | **28 Ağustos 1189** (Pazartesi) | Beha ed-Din (haftanın günü) + Lane-Poole (Aziz Augustinus bayramı); TDV 26 Ağustos'a karşı |
| 3 | II. Humus | **30 Ekim 1281** (Perşembe) | Makrîzî neşri (Perşembe 14 Receb) + Lane-Poole; TDV'de 29 Ekim doğrulanamadı (bağımsızlık sınırlı) |
| 4 | Baybars ölümü | **1 Temmuz 1277** (Perşembe) | Makrîzî (Perşembe 27 Muharrem) + Muir; TDV 20 Haziran (Pazar) hatalı; atlas devletler.js günü doğru |
| 5 | Barsbay ölümü | **7 Haziran 1438** (Cumartesi, 13 Zilhicce 841) | TDV + İbn Tağrîberdî (Yûsuf Cumartesi 13 Zilhicce'de sultan); Muir 1 Haziran hatalı |
| 6 | Künye çakışması (Memlûk f / Eyyûbî t) | yalnız gözlem | 120 günlük çakışma ölçüldü |

---

## 1) Şîrkûh'un ölümü: 23 mü 26 Mart 1169 mu

Çelişen: Lane-Poole 23 Mart; atlas 26 Mart (`devletler.js` m-022734/m-022735, kaynak TDV "Nûreddin Zengî" maddesi).
Okunan:
- TDV, "ŞÎRKÛH el-MANSÛR" (Mustafa Kılıç): "22 Cemâziyelâhir 564'te (23 Mart 1169) Kahire'de vefat etti." (islamansiklopedisi.org.tr/sirkuh-el-mansur, WebFetch).
- S. Lane-Poole, *Saladin and the Fall of the Kingdom of Jerusalem* (1898), s. 97: "died suddenly on the 23rd of March, 1169"; devamı: "on the 26th of March, 1169, three days after Shirkuh's death, he [Saladin] was invested with the mantle of vezir and decorated with the title el-Melik en-Nasir".
- Hicrî sınaması: 22 Cemâziyelâhir 564 = 23 Mart 1169 Jülyen (Pazar), tablo tam tutuyor.
Atlas kaydındaki 26 Mart, Selâhaddin'in vezirliğe tayin günüdür (Lane-Poole'un da 26'sı). Yani çelişki değil: iki ayrı olay. `devletler.js` kayıtlarının metni zaten "Şîrkûh'un ölümü üzerine Selâhaddîn ... vezirliğine tayin edildi" (26 Mart) olduğundan o kayıt doğru. Yalnız Şîrkûh'un ölümü ayrı madde olarak yazılacaksa gün 23 Mart.
Karar: ölüm 23 Mart 1169 (TDV + Lane-Poole + hicrî sınama; bağımsız iki kaynak). Vezirlik 26 Mart 1169 (Lane-Poole; TDV Nûreddin).
Öneri: `kronoloji_memluk_a.js` dosya sonu çelişki notu kapatılır; ölüm maddesi eklenirse t:"1169-03-23"; atlasın 26 Mart kayıtlarına dokunma (başlıkta "vezirlik" kelimesi açık olsun).
ic_not metni:
"ÇELİŞKİ KAPANDI (hakemli karar): Şîrkûh'un ölümü 22 Cemâziyelâhir 564 = 23 Mart 1169 (TDV 'Şîrkûh', M. Kılıç; S. Lane-Poole, Saladin, 1898, s. 97: 'died suddenly on the 23rd of March, 1169'; 22 Cemâziyelâhir 564 Jülyen 23 Mart Pazar'dır). 26 Mart 1169 ölüm değil Selâhaddin'in vezirlik tayinidir (Lane-Poole s. 97: 'three days after Shirkuh's death'; TDV 'Nûreddin Zengî'). Konu bir daha araştırılmaz."

## 2) Akkâ kuşatmasının başı 1189: 26 mı 28 Ağustos mu

Çelişen: atlas `devletler.js` m-022872 t=1189-08-26 (kaynak TDV "Begteginliler", Coşkun Alptekin: "26 Ağustos 1189 tarihinde Philippe Auguste ve Arslan Yürekli Rişar (Richard) kumandasındaki Haçlılar Akkâ'yı kuşattılar." — cümle ayrıca anakronik: Philippe/Richard 1191'de geldi, 1189'da Lüzinyanlı Guy kuşattı); Lane-Poole 28 Ağustos.
Okunan:
- Beha ed-Din (İbn Şeddâd), *The Life of Saladin*, Conder çev., PPTS 1897, bölüm LVI: "On the evening of the 12th of Rejeb (August 26, 1189), a courier came in with the tidings that the Franks were on the march, and had just halted at 'Ain Bassa ... By the morning of the next day, the 13th of Rejeb, he was on his way to Acre ... On the following morning, the 14th of the month, we reached a place called Minya. There we heard that the Franks had taken up their position before Acre on Monday, the 13th (August 27)." (parantez içi tarihler Conder'in editör çevirisi.)
- Lane-Poole, *Saladin* (1898), s. 257-258: "it was not till the 27th of August, after hearing that the Franks were actually on their way, that he [Saladin] finally gave orders for the march to Acre ... King Guy had arrived there two days earlier, on the 28th, the feast of St. Augustine, and had established his camp on 'Mount Turon'..." (metindeki "two days earlier" ifadesi Selâhaddin'in ordusunun varış günüyle ilgilidir; Guy'un varışı 28 Ağustos).
- Hicrî/haftanın günü sınaması: 28 Ağustos 1189 Jülyen Pazartesi'dir; Beha ed-Din "Pazartesi, 13 Receb" der; Aziz Augustinus bayramı (28 Ağustos) bağımsız Hıristiyan takvim çapasıdır. Tablo 13 Receb 585'i 27 Ağustos (Pazar) verir (±1; Pazartesi'yi dikkate alınca gözlemsel 13 Receb = 28 Ağustos). Conder'in "Aug 27"si kendi haftanın gününe uymaz (27 Ağustos Pazar); 26 Ağustos = 12 Receb (kurye haberi günü) olup Haçlıların Akkâ önüne varış günü değildir.
Karar: 28 Ağustos 1189 (Haçlı ordusunun Akkâ önünde ordugâh kurduğu gün = kuşatmanın başı). 26 Ağustos Haçlıların 'Ain Bassa'da konakladığı akşam haberi (Beha ed-Din'de 12 Receb) ya da TDV'nin çevirme farkıdır.
Güven: Beha ed-Din (birincil, Conder neşri) ile Lane-Poole'un Aziz Augustinus anlatısı Hıristiyan takvimle bağımsız örtüşür; Lane-Poole ayrıca Beha ed-Din'i kullanır (tam bağımsız değil). Üçüncü kaynak (Runciman, Richards-İbn el-Esîr, Itinerarium Peregrinorum) okunamadı.
Öneri: `devletler.js` m-022872 günü 1189-08-26 → 1189-08-28; `kronoloji_memluk_a.js` içindeki "Akkâ kuşatma başlangıcı" maddesi varsa 28 Ağustos. (Değişmez 2: ±30 gün içinde komşu madde 1189-10-04 var.)
ic_not metni:
"ÇELİŞKİ KAPANDI (hakemli karar): TDV 'Begteginliler' (C. Alptekin) 26 Ağustos 1189 yazar. Beha ed-Din (Conder çev., PPTS 1897, bölüm LVI): 12 Receb 585'te (kurye) Franklar 'Ain Bassa'da konaklamıştır; Haçlılar 'Pazartesi 13 Receb' günü Akkâ önünde mevzilendi; S. Lane-Poole (Saladin, 1898, s. 257-258): Guy 'on the 28th, the feast of St. Augustine' Akkâ'ya vardı. 28 Ağustos 1189 Jülyen Pazartesi'dir. Seçilen gün 28 Ağustos 1189. 26 Ağustos Haçlıların 'Ain Bassa konak haberi günüdür. Konu bir daha araştırılmaz."

## 3) II. Humus savaşı: 29 mu 30 Ekim 1281 mi

Çelişen: Lane-Poole 30 Ekim (Perşembe); atlas `kronoloji_memluk.js` m-007666 t=1281-10-29 ("TDV 29 Ekim" notu). TDV'de okunan: "Kalavun" (yalnız "Second Battle of Homs (1281)", gün yok), "Hıms" ("bk. HUMUS"), "Humus" (savaş yok), "Abaka" (F. Sümer: "Ağustos 1281" — ay hatalı, gün yok). TDV'nin 29 Ekim dediği madde bu turda bulunamadı: "TDV 29 Ekim" doğrulanamadı.
Okunan:
- Makrîzî, *Histoire des sultans mamlouks de l'Égypte*, Quatremère çev., II (archive.org al-maqrizi-...-v-2), s. 35-36 ("VI. Melik-Mansour-Kelaoun" bölümü): "Les Musulmans passèrent la nuit sans descendre de cheval. Le jeudi, quatorzième jour de Redjeb, au point du jour, le sultan monta à cheval, et rangea son armée en bataille." Aynı kitap: "Le jeudi, vingt et unième jour de Redjeb" (zafer haberi güvercin postası: 7 gün sonra, Perşembe tutarlı); ekte (Kalavun'un mektubu): "la défaite des Mongols ... sous les murs de Hems, le quatorzième jour de Redjeb" (680).
- Lane-Poole, *A History of Egypt in the Middle Ages* (1901), X. bölüm: "The two armies met near Hims, and the decisive battle was fought on Thursday, 30 Oct., 1281." (sayfa numarası OCR'da yok.)
- Muir (1896), s. 36: yalnız "Oct. 1281", gün yok.
- Amitai-Preiss, *Mongols and Mamluks* (1995), bölüm başlığı: "Rajab 680/October 1281" (gün yok).
Sınama: tablo 14 Receb 680'i 29 Ekim 1281 (Çarşamba) verir; Makrîzî "Perşembe 14 Receb" diyor; Perşembe Jülyen 30 Ekim'e düşer (29 Ekim Çarşamba, 28 Ekim Salı). TDV/atlasın 29'u büyük olasılıkla tabloyla yapılmış çevirme (hafta günü yok sayılmış). ±1 sapma tablonun doğal sınırı; haftanın günü bunu 30'a sabitler. 21 Receb de Perşembe (6 Kasım) tutarlı.
Karar: 30 Ekim 1281. Bağımsızlık notu: Makrîzî (birincil, hakemli neşir) ile Lane-Poole aynı Makrîzî/Ebü'l-Fidâ geleneğine yaslanır; Kalavun/Mengü Timur için TDV günü okunamadığından "TDV'ye karşı iki akademik kaynak" koşulu kısmen sağlanıyor: TDV'nin gün vermediği/doğrulanamadığı için karar haftanın günüyle çapalıdır.
Öneri: `kronoloji_memluk.js` m-007666 t:1281-10-29 → 1281-10-30 ve `ic_not`a hicrî/hafta günü beyanı (14 Receb 680 Perşembe; kaynak TDV'ye atfedilen "29 Ekim" çıkarılır ya da "TDV günü verilmiyor" yazılır). Bu madde gün değiştirir; kırılma ve madde birlikte taşınır (Değişmez 2).
ic_not metni:
"ÇELİŞKİ KAPANDI (hakemli karar): II. Humus savaşı, 14 Receb 680 Perşembe sabahı (Makrîzî, Quatremère çev., II, s. 35-36: 'Le jeudi, quatorzième jour de Redjeb, au point du jour'); S. Lane-Poole (History of Egypt in the Middle Ages, 1901, X. bölüm): 'Thursday, 30 Oct., 1281'. 29 Ekim 1281 Çarşamba'dır (tabloyla 14 Receb çevirisi, hafta günü gözetilmemiş). TDV 'Kalavun', 'Hıms/Humus' ve 'Abaka' maddelerinde (Abaka'da 'Ağustos 1281') gün verilmez. Seçilen gün 30 Ekim 1281 (Jülyen, Perşembe). Konu bir daha araştırılmaz."

## 4) Baybars'ın ölümü: 20 Haziran mı 1 Temmuz 1277 mi

Çelişen: TDV "Baybars I" (K. Y. Kopraman, 1992): "on dört gün sonra da 20 Haziran 1277'de vefat etti" (hicrî gün yok); Muir + Lane-Poole 1 Temmuz; atlas `devletler.js` m-023430 t=1277-07-01 (20 Haziran alternatif notu). Not: `kronoloji_anadolu.js` m-007606 t=1277-06-20 başlığı "Karamanoğlu Mehmed Bey'in öldürülmesi"dir; Baybars'ın ölümü değil (farklı olay; dosya sonu notundaki "ikisi de var" ifadesi bu açıdan yanıltıcı).
Okunan:
- Makrîzî, Quatremère çev., *Histoire des sultans mamlouks*, I (archive.org al-maqrizi-...-v-1), "IV. Melik-Dâher-Bibars" s. 148-151: kımız ziyafeti sonrası hastalık, "Cet événement tragique eut lieu le jeudi, vingt-septième jour du mois de Moharrem, un peu après le coucher du soleil; la maladie avait duré treize jours. Bibars était âgé de plus de cinquante ans, et avait régné dix-sept ans, deux mois et douze jours." Aynı eserde, ertesi yıl: "Le vingt-septième jour du mois de Moharrem, jour anniversaire de la mort de Melik-Dâher, on célébra la pompe funèbre".
- Muir (1896), s. 31-32 (III. bölüm sonu): "An over-draught [of Cumiz] brought on fever, and 1st July 1277 about a fortnight after he died." (kenar notu 1st July 1277.)
- Lane-Poole, *History of Egypt* (1901), ch. IX: ölüm günü OCR'da bulunamadı (okunmadı); cenaze Şam'a gömüldü bilgisi var.
- TDV'nin 20 Haziran'ı: 20 Haziran 1277 Jülyen Pazar'dır (Cuma/Perşembe değil) ve tabloda 17 Muharrem'e düşer; Makrîzî'nin Perşembe 27 Muharrem'i (tablo 28 Muharrem = 1 Temmuz Perşembe, ±1 tutar) ile uyuşmaz. TDV "on dört gün" hastalık süresi ayrıca Makrîzî'nin 13 gününe yakındır; başlangıç (hastalık) günü 20 Haziran'a bağlanmışsa kaynak karışıklığı olabilir.
- Uyarı: Makrîzî metninde (OCR) kımız günü "Perşembe, ayın 14'ü" de yazıyor; 14 ile 27 aynı haftanın günü olamaz (13 gün fark). Bu iç tutarsızlık ölüm günü Perşembe'yi değil, ziyafet gününün sayısını kuşkulu yapar (OCR/kopya hatası). Ölüm günü haftanın günü + Muir'in 1 Temmuz'u ile iki yerden tutuyor.
Karar: 1 Temmuz 1277 (Perşembe, 27/28 Muharrem 676, güneş batışından sonra). Çift teyit: Makrîzî (birincil neşir) + Muir (1896); TDV 20 Haziran haftanın günüyle ve Makrîzî ile çelişir. Güven kısmi: Muir kaynaksız kenar tarihi veriyor (büyük olasılıkla Makrîzî'den); üçüncü bağımsız kaynak (İbn Furât/Cook, Cahen, Amitai) okunamadı. Atlas günü (1277-07-01) zaten doğru; `devletler.js` ic_not "ÇELİŞKİ-1113 MEMLUK — AÇIK" kapatılır.
ic_not metni:
"ÇELİŞKİ KAPANDI (hakemli karar): TDV 'Baybars I' (K. Y. Kopraman) 20 Haziran 1277 yazar (hicrî gün yok; 20 Haziran 1277 Jülyen Pazar'dır). Makrîzî (Quatremère çev., I, s. 150: 'le jeudi, vingt-septième jour du mois de Moharrem, un peu après le coucher du soleil; la maladie avait duré treize jours') ve W. Muir (The Mameluke or Slave Dynasty of Egypt, 1896, s. 32: '1st July 1277') 1 Temmuz 1277'yi verir (1 Temmuz 1277 Jülyen Perşembe'dir; 27/28 Muharrem 676). Seçilen gün 1 Temmuz 1277. Konu bir daha araştırılmaz."

## 5) Barsbay'ın ölümü: 7 mi 1 Haziran 1438 mi

Çelişen: TDV "Barsbay" 7 Haziran 1438 (yalnız hicrî yıl 841 verir, hicrî gün yok), atlas `kronoloji_memluk.js` m-009554 t=1438-06-07; Muir 1 Haziran.
Okunan:
- TDV "Barsbay": "7 Haziran 1438" (WebFetch özeti; alıntı: hastalanıp o gün öldü).
- İbn Tağrîberdî, *en-Nücûmü'z-zâhire* (Arapça baskı, archive.org 1505p.d.f1393, OCR): Yûsuf için: "تسلطن بعد موت أبيه بعهدٍ منه إليه في آخر يوم السبت ثالث عشر ذي الحجة قبل غروب الشمس بنحو ساعة" (babasının ölümünden sonra, ondan gelen veliahtlıkla, Cumartesi 13 Zilhicce günü gün batımına bir saat kala sultan oldu); başka yerde "وتسلطن العزيز هذا بعد عصر نهار السبت ثالث عشر ذي الحجة سنة إحدى وأربعين وثمانمائة". Ayrıca: "فاتفق موت الملك الأشرف برسباي وهو [Karkmas] مسافر". (Barsbay'ın kendi vefat maddesindeki "يوم السبت" cümlesi OCR'da bulunamadı: **okunmadı**; ölüm günü, halefin sultan olduğu 13 Zilhicce Cumartesi'den önce ya da aynı gün, "babasının ölümünden sonra".)
- Muir (1896), s. 148: kenar notu "1st June" (aynı "1st June" notu XV. bölüm başında Yûsuf için de tekrarlanıyor, yani tek bir tarih iki olay için kullanılmış).
- Sınama: 13 Zilhicce 841 tablo = 7 Haziran 1438 Jülyen, **Cumartesi** (İbn Tağrîberdî ile tam tutuyor). 1 Haziran 1438 Pazar'dır ve 7 Zilhicce'ye düşer; İbn Tağrîberdî'nin 13 Zilhicce Cumartesi halef sultanlığıyla (ölümden sonra) çelişmez ama ölüm günü olarak desteği yok.
Karar: 7 Haziran 1438 (TDV + İbn Tağrîberdî Cumartesi 13 Zilhicce 841 çapası). Güven: ölüm günü doğrudan İbn Tağrîberdî cümlesiyle değil, halefin sultan olma günüyle çapalı (ölüm aynı gün öğleden sonrasından önce ya da hemen önce olmalı); atlas günü doğru, tutulur. Muir 1 Haziran kenar tarihi kaynaksız, haftanın günüyle ve Ibn Tağrîberdî ile uyumsuz: reddedilir.
ic_not metni:
"ÇELİŞKİ KAPANDI (hakemli karar): TDV 'Barsbay' 7 Haziran 1438 yazar; W. Muir (1896, s. 148) kenar notunda 1 Haziran yazar. İbn Tağrîberdî (en-Nücûmü'z-zâhire, Arapça baskı) oğlu Yûsuf'un babasının ölümünden sonra 'Cumartesi 13 Zilhicce 841, gün batımına bir saat kala' sultan olduğunu yazar; 13 Zilhicce 841 Jülyen 7 Haziran 1438 Cumartesi'dir, 1 Haziran Pazar'dır. Seçilen gün 7 Haziran 1438 (ölümün kendi cümlesi okunamadı; halef günüyle çapalı). Konu bir daha araştırılmaz."

## 6) Künye gözlemi: `memluk f=1250-01-01` / `eyyubi t=1250-04-30`

Yalnız gözlem (karar yok): `devletler.js`'de Eyyûbî t=1250-04-30, Memlûk f=1250-01-01; iki künye 1 Ocak–30 Nisan 1250 arasında 120 gün çakışıyor (CLAUDE.md: "dönemler çakışmaz").
Okunan: TDV "Eyyûbîler" (R. Şeşen; atlas ic_not_t'den): Turanşah'ın öldürülmesi 30 Nisan 1250, Mısır'da Eyyûbîler devri sona erdi. Lane-Poole, *History of Egypt* (1901), bölüm IX başlığı "The First Mamluks 1250-1279"; metin: "After the murder of Turanshah it was inevitable that the mamluks should seize the throne ... electing Salih's widow, Sheger-ed-durr, as their queen" (yani Memlûk hanedanı Turanşah'ın ölümünden sonra başlar; 1250 yılı, gün yok). Muir de Eybek/Şecerü'd-dür'e geçişi aynı sırayla anlatır. Memlûk f=1250-01-01 yalnız yıl bilgisinden doldurulmuş yer tutucudur ("Tarih uydurma" kuralı: yıl-gün yok → `YYYY-01-01`).
Gözlem: Memlûk künyesinin f'si Turanşah'ın öldürülmesinden (30 Nisan 1250, TDV; Lane-Poole'un günü okunmadı) önce olamaz; mantıklı eşleme: Eyyûbî t=1250-04-30 kalır, Memlûk f=1250-05-01 (ya da Şecerü'd-dür'ün sultan ilanı günü kaynaktan bulunursa o). Şecerü'd-dür'ün ilan günü bu turda **okunmadı**. İsteğe bağlı: Eyyûbî Suriye kolları 1260'a dek sürdüğü için t=1250-04-30 yalnız Mısır kolu için doğrudur (`ic_not_t` bunu zaten beyan ediyor).
Öneri (karar koordinatörde): f=1250-05-01 yapılırsa `denetle.py` Değişmez 3 ve renk/dönem (devletler_harita) etkisi için `kodla`/koşu gerekir; künye değişikliği 'motor dondurma' kapsamında değildir ama sınır kırılmaları (1250-04-30/05-01) ±30 gün kronoloji maddesi ister (mevcut Memlûk/Eyyûbî maddeleri var).
ic_not önerisi (Memlûk künyesi):
"GÖZLEM (hakem, çözülmedi): Memlûk f=1250-01-01 yalnız yıl yer tutucudur; Eyyûbî t=1250-04-30 (TDV 'Eyyûbîler': Turanşah'ın öldürülmesi). Lane-Poole (History of Egypt, 1901, IX): Memlûk sultanlığı Turanşah'ın öldürülmesinden sonra, Şecerü'd-dür'ün tahta çıkarılmasıyla başlar. 120 gün çakışma; Şecerü'd-dür ilan günü okunmadı."

---

## 5 satır özet
1. Atlas günü doğru kalanlar: Baybars ölümü 1 Temmuz 1277 (Makrîzî Perşembe 27 Muharrem + Muir; TDV 20 Haziran hatalı, Pazar'a düşer); Barsbay ölümü 7 Haziran 1438 (TDV + İbn Tağrîberdî Cumartesi 13 Zilhicce; Muir 1 Haziran hatalı). Şîrkûh: çelişki yok (ölüm 23 Mart, vezirlik 26 Mart; atlasın 26 Mart kayıtları vezirlik olayıdır, doğru).
2. Düzeltilecekler: Akkâ Haçlı ordugâhı/kuşatma başı 26 → **28 Ağustos 1189** (`devletler.js` m-022872); II. Humus 29 → **30 Ekim 1281** (`kronoloji_memluk.js` m-007666; Makrîzî "Perşembe 14 Receb"; TDV'de 29 Ekim bulunamadı, Abaka maddesi "Ağustos 1281" der).
3. Zayıf noktalar: Humus ve Akkâ kararları haftanın günü çapasına dayanır; ikinci bağımsız akademik kaynak (Amitai, Richards-İbn el-Esîr, Runciman, İbn Furât) okunamadı. Barsbay'ın kendi ölüm cümlesi OCR'da bulunamadı (halef günüyle çapalı). Makrîzî Baybars metnindeki "14 Muharrem Perşembe" ile "27 Muharrem Perşembe" iç tutarsız.
4. Künye gözlemi: Memlûk f=1250-01-01 yer tutucu; Eyyûbî t=1250-04-30 ile 120 gün çakışma; Şecerü'd-dür ilan günü okunmadı (karar koordinatörde).
5. Okunamayan: İbn Furât/Cook (403), Amitai (Cambridge yalnız ay), Ouerfelli (Access Denied), Dorar (403), EI², Setton/Runciman; Lane-Poole *History of Egypt* içinde Baybars'ın ölüm günü OCR'da çıkmadı.
