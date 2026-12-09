// =====================================================================
// ALMAN ORTA/KÜÇÜK DEVLETLER — KRONOLOJİ (Bavyera, Saksonya, Württemberg)
// =====================================================================
// window.KRONOLOJI_ALMAN_KUCUK_DEVLETLER — Almanya-A13 · 9 Aralık 2026.
// data/devletler.js'e ve index.html'e DOKUNULMADI. `kimlik` alanı YAZILMADI (araç verir).
//
// MÜKERRER TARAMASI (kronoloji_*.js, olaylar*.js, devletler.js gömülü künye kronolojileri):
// ZATEN VAR, YAZILMADI: Bavyera elektörlüğü 1623-02-25 · Bavyera krallığı 1806-01-01 ·
// Bavyera Özgür Devleti 1918-11-08 · Saksonya elektörlüğü 1423 · Leipzig bölünmesi 1485-08-26 ·
// Posen 1806-12-11 · Saksonya 1815 bölünmesi · Hannover krallığı 1814-10-12 · Hannover
// Personalunion 1714 / sonu 1837-06-20 · 1866 Hannover maddeleri (06-14, 06-17, 06-27, 06-29,
// 10-01) · Württemberg dükalığı 1495-07-21 · Württemberg krallığı 1806-01-01 · Württemberg
// anayasası 1819-09-25 · Baden 1806/1818/1918 · Thüringen 1920-05-01.
// YAZILMAYAN (kaynak okunamadı/gün teyitsiz): Hannover 1866-09-20 ilhak kanunu (DHM LeMO sayfası
// bu günü vermiyor, yalnız 1866-10-01 verir) · Dresden Mayıs Ayaklanması 1849 (yalnız arama özeti
// ve Vikipedi) · Mecklenburg-Schwerin Büyük Dükü'nün feragati 14 Kasım 1918 (yalnız popüler
// kraliyet sitesi) · Saxe-Weimar 1816 anayasası (5 Mayıs 1816: kaynak sayfası 503 verdi,
// açılamadı: publikationen.klassik-stiftung.de .../Manuskripte_2_2008_III..., HTTP 503) ·
// Hannover 1833 Staatsgrundgesetz (niedersachsen.de PDF yalnız yıl verir; gün okunmadı).
//
// KÜNYE AŞIMI NOTU: devletler.js `bavyera` künyesi t:1918-11-08'de biter; 1919 maddeleri
// (Eisner, Räterepublik, Weimar) Bavyera Özgür Devleti'ne aittir ve `devlet:"bavyera"` ile
// yazıldı (aynı polity sürüyor: künye GENİŞLETME adayı, karar künye sahibinde).
//
// KAYNAK DİSİPLİNİ: "AÇILDI/OKUNDU" = sayfa bu oturumda WebFetch ile açılıp alıntı sayfadan
// okunmuştur. Başlık/UA taklidi yapılmadı. Vikipedi kullanılmadı. Bütün günler Gregoryen
// (1582-10-15 sonrası; Bavyera/Saksonya/Württemberg Gregoryen kullanır).
// =====================================================================

window.KRONOLOJI_ALMAN_KUCUK_DEVLETLER = [

{ t:"1816-10-30", devlet:"wurttemberg", b:"I. Wilhelm Württemberg tahtına çıktı", tur:"hukumdar", onem:3, dunya:1, kapsam:"ic", yer_id:"Stuttgart",
  etiket:["siyaset","konu-siyasi"],
  d:"Württemberg Kralı I. Wilhelm 30 Ekim 1816'da, babasının ölümüyle tahta geçti.",
  kaynak:"AÇILDI/OKUNDU: Deutsche Biographie, NDB/ADB «Wilhelm I., König von Württemberg» (deutsche-biographie.de/sfz60661.html) — ADB (1898): «am 30. October brachte der Tod des Vaters W. auf den Thron»; NDB yalnız 1816 yılını verir",
  ic_not:"Gün ADB'den; NDB (28, 2024) yalnız yıl (1816) verir, çelişki yok. İkinci bağımsız kaynakla gün teyidi yapılmadı (tek kaynaklı gün; çift teyit YOK)." },

{ t:"1818-05-26", devlet:"bavyera", b:"Bavyera Krallığı Anayasası'nın çıkarılması", tur:"anayasa", onem:4, dunya:2, kapsam:"ic", yer_id:"Münih",
  etiket:["siyaset","anayasa","konu-siyasi","konu-hukuk"],
  d:"Max I. Joseph, 26 Mayıs 1818'de Bavyera Krallığı için yeni bir anayasa çıkardı. Anayasa 26 Mayıs 1818 tarihli olup 17 Haziran 1818'de kamuoyuna ilan edildi; zamana uyarlanarak monarşinin sonuna, 1918'e dek yürürlükte kaldı.",
  kaynak:"AÇILDI/OKUNDU: Historisches Lexikon Bayerns, «Verfassung des Königreichs Bayern (1818)» (historisches-lexikon-bayerns.de/Lexikon/Verfassung_des_Königreichs_Bayern_(1818)) — «Am 26. Mai 1818 erließ Max I. Joseph ... eine neue Verfassung»; «Datiert auf den 26. Mai 1818 wurde die bayerische Verfassung am 17. Juni 1818 öffentlich bekannt gemacht»",
  ic_not:"t = anayasanın tarihi (26 Mayıs); kamuoyuna ilan 17 Haziran 1818 (aynı sayfa)." },

{ t:"1831-09-04", devlet:"saksonya", b:"Saksonya Krallığı Anayasa Belgesi (Verfassungsurkunde)", tur:"anayasa", onem:4, dunya:1, kapsam:"ic", yer_id:"Dresden",
  etiket:["siyaset","anayasa","konu-siyasi","konu-hukuk"],
  d:"Kral Anton ile Friedrich August, Landstände'nin dilekleri üzerine ülkenin anayasasını Stände'nin danışma ve onayıyla düzenledi; metin «Verfassungsurkunde für das Königreich Sachsen vom 4. September 1831» başlığını taşır. 3. maddeye göre hükümet biçimi monarşiktir ve landständische Verfassung vardır.",
  kaynak:"AÇILDI/OKUNDU: Sächsische Landeszentrale für politische Bildung, «Verfassungsurkunde für das Königreich Sachsen vom 4. September 1831» (slpb.de/fileadmin/media/Themen/Staat_und_Recht/SaechsVerfassung_1831.pdf; PDF yerelde pdftotext ile okundu) — «§ 3. Die Regierungsform ist monarchisch, und es besteht dabei eine landständische Verfassung»",
  ic_not:"Tarih belgenin kendi başlığından (4 Eylül 1831). Metin imzalayan olarak Anton ve Friedrich August'ı (Herzog zu Sachsen) anar." },

{ t:"1848-03-20", devlet:"bavyera", b:"I. Ludwig'in Bavyera tahtından feragati", tur:"hukumdar", onem:4, dunya:2, kapsam:"ic", yer_id:"Münih",
  etiket:["siyaset","konu-siyasi"],
  d:"I. Ludwig 20 Mart 1848'de, devrim sonucunda oğlu II. Maximilian lehine tahttan feragat etti.",
  kaynak:"AÇILDI/OKUNDU: Historisches Lexikon Bayerns, «Regierung unter Ludwig I.» (historisches-lexikon-bayerns.de/Lexikon/Regierung_unter_Ludwig_I.) — «Am 20. März 1848 entsagte Ludwig infolge der Revolution zugunsten seines Sohnes Maximilian II. ... dem Thron»",
  ic_not:"Aynı sayfa ikinci kez «Am 20. März verzichtete er ... freiwillig auf den Thron» diyor. Arama özetinde başka bir HLB maddesinin 19 Mart dediği belirtildi; o sayfa AÇILMADI (okunmadı), çelişki doğrulanmadı." },

{ t:"1870-11-23", devlet:"bavyera", b:"Bavyera'nın Kasım Antlaşmaları ile Kuzey Alman Konfederasyonu'na katılması", tur:"antlasma", onem:4, dunya:2, kapsam:"ic", yer_id:"",
  etiket:["antlasma","diplomasi","konu-siyasi"],
  d:"Bavyera Krallığı 23 Kasım 1870'te («November-Verträge») Kuzey Alman Konfederasyonu'na katıldı. Reservatrechte olarak anılan ayrıcalıklar bu çerçevede tanındı.",
  kaynak:"AÇILDI/OKUNDU: Historisches Lexikon Bayerns, «Reservatrechte» (historisches-lexikon-bayerns.de/Lexikon/Reservatrechte) — «am 23. November 1870 ('November-Verträge') dem Norddeutschen Bund bei»",
  ic_not:"Antlaşmanın imza yeri açılan sayfada okunmadı; yer_id bu yüzden boş." },

{ t:"1871-01-21", devlet:"bavyera", b:"Bavyera Mebusan Meclisi Kasım Antlaşmaları'nı çok dar çoğunlukla onayladı", tur:"antlasma", onem:3, dunya:1, kapsam:"ic", yer_id:"Münih",
  etiket:["antlasma","siyaset","konu-siyasi"],
  d:"Kasım Antlaşmaları, Bavyera Kammer der Abgeordneten'de 21 Ocak 1871'de çok dar bir oyla kabul edildi; Kammer der Reichsräte 30 Aralık 1870'te onaylamıştı.",
  kaynak:"AÇILDI/OKUNDU: Historisches Lexikon Bayerns, «Reservatrechte» — «Dies wurde erst nach einer äußerst knappen Abstimmung in der Kammer der Abgeordneten am 21. Januar 1871 möglich»; «Die Kammer der Reichsräte hatte bereits am 30. Dezember 1870 zugestimmt»",
  ic_not:"Tek kaynaklı gün (HLB); çift teyit yok." },

{ t:"1886-06-09", devlet:"bavyera", b:"II. Ludwig'in Entmündigung'u ve naipliğin (Regentschaft) ilanı", tur:"hukumdar", onem:4, dunya:2, kapsam:"ic", yer_id:"Münih",
  etiket:["siyaset","konu-siyasi"],
  d:"Gudden 8 Haziran 1886'da, kralın iyileşmez biçimde akıl hastası ve ömür boyu hüküm sürmeye yetersiz olduğunu bildiren raporu yazdı. 9 Haziran'da Kral II. Ludwig'in Entmündigung'u ve naipliğin kurulması gerçekleşti; Prinz Luitpold naiplik bildirisini imzaladı (Prinzregent 1886-1912).",
  kaynak:"AÇILDI/OKUNDU: Historisches Lexikon Bayerns, «Königskrise (1885/86)» (historisches-lexikon-bayerns.de/Lexikon/Königskrise_(1885/86)) — «Gudden verfasste das geforderte Gutachten ... noch am 8. Juni»; bölüm başlığı «9. Juni: Entmündigung König Ludwigs II. und Regentschaftseinsetzung»; «Anschließend unterzeichnete Luitpold die Regentschaftsproklamation»",
  ic_not:"Sayfada «Absetzung» sözcüğü geçmez; Entmündigung ve Regentschaft denir. Naipliğin başlangıç yılı ve süresi (1886-1912) sayfadaki Prinzregent ifadesindendir." },

{ t:"1886-06-13", devlet:"bavyera", b:"II. Ludwig'in Starnberger See'de ölümü", tur:"hukumdar", onem:4, dunya:2, kapsam:"ic", yer_id:"Berg (Starnberg)",
  etiket:["siyaset","olum","konu-siyasi"],
  d:"Kral II. Ludwig, 12 Haziran 1886'da yakalanmasının ertesi günü, 13 Haziran 1886'da Berg am Starnberger See'de, Gudden'le birlikte gölde öldü. Ölümün seyri açıklığa kavuşmamıştır.",
  kaynak:"AÇILDI/OKUNDU: Deutsche Biographie (NDB), «Ludwig II.» (deutsche-biographie.de/gnd118574892.html) — ölüm 13.6.1886 Berg am Starnberger See; «Am folgenden Tag fand er auf ungeklärte Weise zusammen mit Gudden den Tod im See». Historisches Lexikon Bayerns, «Königskrise (1885/86)» — «Gefangennahme des Königs am 12. Juni»; «im Starnberger See am darauffolgenden Tag»",
  ic_not:"Çift teyit: NDB 13 Haziran'ı açıkça verir; HLB sayfası günü yalnız «yakalanmanın ertesi günü» olarak verir (12 Haziran + 1) — iki kaynak çelişmez." },

{ t:"1919-02-21", devlet:"bavyera", b:"Bavyera Başbakanı Kurt Eisner'in öldürülmesi", tur:"hukumdar", onem:4, dunya:2, kapsam:"ic", yer_id:"Münih",
  etiket:["siyaset","olum","konu-siyasi"],
  d:"Bavyera Başbakanı Kurt Eisner 21 Şubat 1919'da öldürüldü.",
  kaynak:"AÇILDI/OKUNDU: Historisches Lexikon Bayerns, «Revolution, 1918/1919» (historisches-lexikon-bayerns.de/Lexikon/Revolution,_1918/1919) — «Die Ermordung Eisners am 21. Februar 1919 war Folge ...»",
  ic_not:"KÜNYE AŞIMI: devletler.js bavyera t:1918-11-08; aynı polity (Bavyera Özgür Devleti) sürdüğü için id korundu. Eisner'in başbakanlık sıfatı sayfanın bölüm başlığından («Die Amtszeit des Ministerpräsidenten Kurt Eisner»)." },

{ t:"1919-04-07", devlet:"bavyera", b:"Bavyera Räterepublik'inin (Konsey Cumhuriyeti) ilanı", tur:"kurulus", onem:4, dunya:3, kapsam:"ic", yer_id:"Münih",
  etiket:["siyaset","konu-siyasi"],
  d:"Zentralrat ile Revolutionärer Arbeiterrat'ın 7 Nisan 1919'da yaptığı ortak oturumun ardından Bavyera Räterepublik'i ilan edildi; sayfa dönemi «7. April-1. Mai 1919» olarak verir.",
  kaynak:"AÇILDI/OKUNDU: Historisches Lexikon Bayerns, «Revolution, 1918/1919» — «am 7. April in einer gemeinsamen Sitzung von Zentralrat und Revolutionärem Arbeiterrat» (bölüm «Die 'Baierische' Räterepublik»); «7. April-1. Mai 1919»",
  ic_not:"KÜNYE AŞIMI (bkz. 1919-02-21). Alıntı cümlesi sayfa özetinde kesik geldi; ilan fiilinin kendisi için ikinci HLB maddesi (Räterepublik Baiern (1919)) AÇILMADI; ilan günü arama özetine de dayanır, bu yüzden tek açılan sayfanın bölüm ifadesi esas alındı." },

{ t:"1919-08-14", devlet:"bavyera", b:"Weimar Anayasası'nın yürürlüğe girmesi ve Bavyera Reservatrechte'sinin sonu", tur:"son", onem:3, dunya:1, kapsam:"ic", yer_id:"Münih",
  etiket:["siyaset","anayasa","konu-siyasi","konu-hukuk"],
  d:"Weimar Anayasası 31 Temmuz 1919'da kabul edildi ve 14 Ağustos 1919'da yürürlüğe girdi; sayfaya göre bu, Bavyera Reservatrechte'sinin sonu anlamına geldi.",
  kaynak:"AÇILDI/OKUNDU: Historisches Lexikon Bayerns, «Reservatrechte» — «Die Weimarer Verfassung wurde am 31. Juli 1919 mit großer Mehrheit angenommen und trat am 14. August 1919 in Kraft»; «Sie bedeutete das Ende der bayerischen Reservatrechte»",
  ic_not:"KÜNYE AŞIMI (bkz. 1919-02-21). Tek kaynaklı gün." }

];
