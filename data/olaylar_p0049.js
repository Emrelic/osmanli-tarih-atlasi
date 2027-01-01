// =====================================================================
// PAKET 0049 — PAKET-A3 KRONOLOJİ (13 Eylül 2026, 1.MURAT sevki,
// denetim/OLCUM-PAKET-SINIF-0913.md "A3 · KRONOLOJİ" + A1'den iki devir)
// Oturum: PAKET-A3 · rapor denetim/PAKET-A3-KRONOLOJI-0913.md
//
// KALEMLER
//   0042/H-0004  Katalan seferinin başı ............ 1303-01-01
//   0020/H-0013  Ahıska'nın Osmanlı idaresine girişi  1578-08-09 (gün KOMŞUDAN, §4 şartlı)
//   A1 devri ②   1595 Tuna kalelerine akınlar ........ 1595-01-01
//   0035/H-0090  savaş başlangıçları (ilk parti) ..... 1711-04-09 · 1787-07-27
//   0039/H-0004  1918-1923 doğu/güney cephesi (10) ... 1919-04-12 … 1921-06-01
//
// 🔴 D147 HER GÜN İÇİN ÖNCEDEN ÖLÇÜLDÜ (denetim/ARAC-A3-KIRILMA-0913.py ③):
//   bu dosyadaki 15 günün 15'inde "bu güne madde yazılırsa kapanacak maddesiz
//   kırılma günü" = 0. Elenen aday: 1853-07-03 (Rus ordusunun Prut'u geçişi)
//   — ±30 günde 1853-07-28 Ak-Meçit (hokand→rusya) kırılmasını SAHTE kapatırdı,
//   üstelik TDV gün vermiyor ⇒ yazılmadı.
// KAYNAK: hepsi TDV, gövdeleri okundu (ARAC-A6A-TDV-0913.py ile çekildi).
//   Kaynağın gün vermediği yerde YYYY-01-01 ve `ic_not_gun` (§4).
//   Atlas dönemleri, savaslar.js sefer f/t ve künye günleri DAYANAK DEĞİLDİR.
// AD ALANI (§7): data/olaylar_p0049.js → window.OLAYLAR_P0049
// 🔴 index.html satırı BAĞLI DEĞİL (o dosya başka işçide) — bağlanmadan CANLI
//   DEĞİLDİR (D099). denetle.py olaylar*.js glob'uyla okur, Değişmez 2 evrenine
//   BUGÜN girer.
// =====================================================================

window.OLAYLAR_P0049 = [

// ── 0042/H-0004 — Katalan seferinin başı ───────────────────────────
{ kimlik:"m-007919", toprak:false, onem:5, dunya:2, bolge_onem:4, puan_s:"v2", kapsam:"dis", bolge:2, t:"1303-09-01", kesinlik:"ay", k:"sefer", etiket:["savas", "diplomasi", "konu-askeri", "konu-diplomasi", "askeri", "ittifak", "konu-siyasi"], b:"Katalan Kumpanyası Bizans hizmetine girdi — Anadolu seferinin başlangıcı", gun:"Eylül 1303", ic_not_gun:"W52b/1006: AY kaynaklı (GEC + Bilkent tezi, kaynak alanında) → 1303-09-01 + kesinlik:ay; gün bulunamadı. Önceki not: TDV bizans yıl verir, gün vermez; savaslar.js sefer f:1303-09-01 ve kronoloji_katalan.js 1303-09-01 atlas kaydıdır, DAYANAK DEĞİLDİR (bu değişiklik onlara değil yukarıdaki iki kaynağa dayanır). ⚠️ js/app.js sefer kırpması çapayı seferin t'sine (1305-06-01) bağlıyor; bu madde okun görünür başlangıcını tek başına öne çekmez (rapor §0042/H-0004).", yer:"İstanbul ve Batı Anadolu (Alaşehir)", yer_id:"Alaşehir", kisiler:"Roger de Flor, II. Andronikos", d:"Batı Anadolu'da Türk beylikleri karşısında toprak kaybeden Bizans İmparatorluğu, Roger de Flor kumandasındaki yaklaşık 6500 kişilik Katalan birliğini ücretli asker olarak hizmetine aldı. Birlik 1303'te imparatorluğun yardımına geldi ve ertesi yıl Germiyanoğulları'nın kuşattığı Alaşehir'i kurtardı. Ancak kumpanya kısa sürede geçtiği yerleri yağmalamaya başladı; Bizans onu Trakya'ya geçirdi ve 1305'te Roger de Flor'u öldürttü. Birlik, Sicilya savaşlarından işsiz kalmış askerlerden oluşan, şirket gibi örgütlenmiş bir orduydu; Ege'de daha sonra kuracağı devletin çekirdeği buydu.", ic_not_d:"TDV alasehir Katalanların Germiyan kuşatmasını kaldırdığını yazar, yıl vermez; TDV germiyanogullari aynı kuşatmayı 1306'ya koyar — TDV bizans'ın 1304'üyle iki yıllık ayrışma, bildirildi (§4⑥).", kaynak:"bizans · alasehir · Gran Enciclopèdia Catalana, \"expedició dels almogàvers a Orient\" (enciclopedia.cat): \"Trenta-sis vaixells partiren del port de Messina a l'estiu del 1303, i arribaren a Constantinoble pel setembre\" · Yunus Doğan, \"The Transformation of an Itinerant Army: From the Catalan Company to the Catalan Duchy of Athens and Neopatras (1303-1388)\", yüksek lisans tezi, İhsan Doğramacı Bilkent Üniv. Tarih Bölümü (danışman Luca Zavagno), 2019: \"The Catalan Company arrived at Constantinople in September 1303\" · TDV bizans (yalnız yıl)", tur:"ittifak", ic_not_ikiz:"IKIZ-3112: kronoloji_bizans.js 1303-09-01 «Katalan Kumpanyası hizmete alındı» kaydı bu maddeyle aynı olaydı, buraya birleştirildi. Birleşen kaydın kaynağı: TDV bizans (yalnız yıl) ic_not_gun: W52b/1006: 1303-01-01 → 1303-09-01 + kesinlik:ay — kronoloji_katalan.js ve olaylar_p0049.js ile aynı olay, aynı ay; gün bulunamadı. Kaynaklar İstanbul'a VARIŞI tarihler. | İKİZ6-0101: aynı olayı anlatan maddeler birleştirildi. «Katalan Kumpanyası'nın Bizans hizmetine girmesi» (m-007918, kronoloji_katalan.js, 1303-09-01) metni: «Sicilya savaşlarından işsiz kalan Roger de Flor kumandasındaki Katalan paralı askerleri, Türk beyliklerine karşı savaşmak üzere Bizans hizmetine alındı. Kumpanya Anadolu'da birkaç başarı kazandı ama disiplinsizliği ve talepleriyle imparatorluğu bunalttı. Ege tarihinin en tuhaf devletlerinden birinin çekirdeği budur: bir şirket olarak örgütlenmiş bir ordu.» notu: Kaynaklar AY verir (Eylül 1303), gün vermez; -09-01 'ayın 1'i' DEĞİL, kesinlik:\"ay\" okunur (D213). Cümleler kumpanyanın İstanbul'a VARIŞINI tarihler; sözleşme daha önce (Ağustos 1302 Caltabellotta barışı sonrası) yapıldı. TDV `bizans` yalnız yıl verir: \"Bizans'ın yardımına koştu (1303)\" — önceki notun 'TDV kapsamıyor' ifadesi bu yüzden düşürüldü. Setton 1975 bu turda da OKUNAMADI — dayanak sayılmadı. Önceki nottan korunan: \"devletler.js künye kronolojisi\" atfı kaldırıldı (D207) ve künyedeki 1303-01-01 maddesi mükerrer olarak silindi (KRONO-CELISKI-1006 §2 #26). W52b/1006", kunye_disi:true, taraflar:["osmanli", "bizans", "katalan"] },

// ── 0020/H-0013 — Ahıska ───────────────────────────────────────────
{ taraflar: ["osmanli"], kimlik:"m-011653","toprak":true,  onem:3, dunya:2, bolge_onem:3, puan_s:"v2", kapsam:"ic", t:"1578-08-09", k:"fetih", etiket:["toprak-kazanc","konu-askeri"],
  b:"Ahıska atabegliğinin Osmanlı idaresine girmesi — Altunkale, Hırtıs ve Ahılkelek",
  gun:"Ağustos 1578, Çıldır zaferinin hemen ardından",
  ic_not_b:"denetle.py mükerrer denetimi ilk yazımda bu maddeyi olaylar_ek2.js 'Çıldır Zaferi — doğu savaşı başladı' (aynı gün) ile eşleştirdi: ortak 'Çıldır zaferi' başlık kelimeleri + 'Mustafa' (Lala Mustafa Paşa ↔ Menûçihr'in sonraki adı Mustafa Paşa). İki olay AYRI: biri meydan savaşı, öteki savaşın ardından atabeg ülkesinin itaati (TDV cildir-eyaleti). YALNIZ başlık konuya indirildi ('Çıldır zaferinin ardından' gun alanında duruyor); kişi alanı KORUNDU, çift bu yüzden denetle.py ZAYIF (ihlal olmayan gözden geçirme) listesinde [kişi:mustaf] olarak görünür — bilerek. Ayrılık beyanı (BILINEN_AYRI) arac/denetle.py sahibinin kararı — rapora yazıldı.",
  ic_not_gun:"TDV ahiska: atabegler 'Çıldır Savaşı (1578) sonunda' Osmanlı idaresine girdi — gün yok. TDV cildir-eyaleti: atabeg ülkesinin geri kalanının fethi savaşın 'hemen ardından' tamamlandı. GÜN KOMŞUDAN (§4 şartlı komşu günü, dört şart): Çıldır Savaşı 9 Ağustos 1578 — kendi kaynağı TDV lala-mustafa-pasa (5 Cemâziyelâhir 986) ve cildir-eyaleti; hedef için kaynakta gün yok; aynı sefer; açıkça yazıldı. Yerleşim tarafı: Ahıska d.f 1578-08-01 savaştan 8 gün ÖNCE — B önerisi denetim/YAMA-A3-0913.json.",
  yer:"Ahıska, Altunkale, Hırtıs, Ahılkelek", yer_id:"Ahıska",
  kisiler:"Menûçihr (sonra Mustafa Paşa), Dedis İmedi, Ardahan Sancak Beyi Abdurrahman Bey",
  d:"Lala Mustafa Paşa'nın Çıldır'da Safevî öncü kuvvetlerini yenmesinin hemen ardından Gürcü atabeglerinin elindeki topraklar da Osmanlı idaresine geçti. Altunkale ve çevresini tutan Dedis İmedi ile oğulları itaatlerini bildirdiler; Ardahan sancak beyi Çıldır ve Tümük'ü, başka Osmanlı birlikleri de Hırtıs ile Ahılkelek'i aldı. Menûçihr'e ve kardeşine birer sancak bırakıldı, atabeglik ülkesinin geri kalanı doğrudan idareye bağlandı. Ahıska bundan sonra yeni kurulan Çıldır eyaletinin merkezi olacak; İstanbul'a gelip müslüman olan ve Mustafa adını alan Menûçihr 1 Temmuz 1579'da bu eyaletin başına getirilecekti.",
  kaynak:"ahiska · cildir-eyaleti · lala-mustafa-pasa" },

// ── POSTIT-96 — Megrelya (Dadyan) Amasya'da Osmanlı nüfuz bölgesine bırakıldı ──
{ taraflar: ["osmanli"], kimlik:"m-011282","toprak":true,  onem:3, dunya:1, bolge_onem:3, puan_s:"v2", tur:"antlasma", kapsam:"ic", t:"1555-05-29", k:"antlasma", etiket:["diplomasi","konu-diplomasi"],
  b:"Megrelya (Dadyan) beyliği Osmanlı nüfuz bölgesine bırakıldı",
  gun:"29 Mayıs 1555 (Amasya Antlaşması günü)",
  ic_not_gun:"Gün Amasya Antlaşması'nın günüdür (olaylar.js); TDV gurcistan Dadyan'ın Amasya ile Osmanlı'ya bırakıldığını söyler, ayrı gün vermez. GÜN KOMŞUDAN değil, aynı belgenin günü.",
  yer:"Zugdidi (Megrelya), Batı Gürcistan", yer_id:"Zugdidi (Megrelya/Odişi merkezi)",
  kisiler:"",
  d:"Amasya Antlaşması'nın Gürcistan'ı bölen hükümleriyle Batı Gürcistan'daki Dadyan (Megrel ve Svanet) beyliği, İmereti ve Güryel ile birlikte Osmanlı nüfuz bölgesine bırakıldı. Merkezi Zugdidi olan Megrelya bu günden itibaren Osmanlı'ya tâbi bir beylik sayıldı; fiilî itaat bildirimi ise 1578'de gelecekti.",
  kaynak:"gurcistan (TDV: 'Dadian (Megrel ve Svanet), Güryel, Daveli/Tao-eli Osmanlı Devleti'ne' — Amasya, 1555)" },

// ── A1 devri ② (0021/H-0030) — 1595 Tuna kaleleri ───────────────────
//   Ayaklanmanın başı ZATEN VAR: olaylar_ek10.js 1594-10-05 (üç voyvodalık)
//   ve 1594-11-13 (Bükreş, Tuna kalelerine saldırı). Eksik olan, kaynakta
//   ADIYLA geçen kale olaylarıydı.
{ taraflar: ["osmanli"], kimlik:"m-011870","toprak":false,  onem:3, dunya:1, bolge_onem:3, puan_s:"v2", tur:"savas", kapsam:"ic", t:"1595-01-01", k:"savas", etiket:["isyan","savas","konu-askeri","konu-isyan"],
  b:"Cesur Mihail'in Tuna kalelerine akınları — Rusçuk yakıldı, İbrâil alındı, Silistre yağmalandı",
  gun:"Ocak – ilkbahar 1595",
  ic_not_gun:"Kaynaklar ay/mevsim veriyor, gün vermiyor → yıl kodu 1595-01-01 (§4). TDV murad-iii İbrâil kalesinin yakılmasını 'Ocak 1595', TDV ibrail zaptını '1595 Martında' verir — iki TDV maddesi ayrışıyor, bildirildi. TDV ruscuk 'Şubat 1595', TDV silistre '1595 ilkbaharı'. D147: 1595-01-01 ±30 günde maddesiz kırılma YOK (ölçüldü). Yerleşim tarafı: İbrail'in 1595-1601 Mihail idaresi atlasta yok (d 1538→1829) — B önerisi YAMA-A3-0913.json.",
  yer:"Rusçuk, İbrâil, Silistre", yer_id:"İbrail",
  kisiler:"Eflak Voyvodası Cesur Mihail (Mihai Viteazul), III. Murad",
  d:"Kutsal İttifak'a katılan Eflak Voyvodası Cesur Mihail, 1594-95 kışında Tuna boyunda doğrudan Osmanlı idaresindeki kale ve şehirlere yüklendi. TDV'nin Rusçuk maddesine göre Şubat 1595'te kaleyi alamasa da şehri ele geçirip yaktı. İbrâil maddesine göre Tuna'nın sol kıyısındaki İbrâil'i zaptetti ve şehir 1601'e kadar onun elinde kaldı; III. Murad maddesi de Eflak ordusunun İbrâil kalesini yakıp Silistre'ye kadar uzandığını yazar. Silistre maddesinde anılan bir tahrir kaydına göre Eflak ordusu 1595 ilkbaharında Tuna'yı geçerek Silistre'yi yağmaladı; şehrin kalesi yıkıldı ve uzun süre kullanılamadı. Aynı yaz Koca Sinan Paşa Eflak üzerine sefere çıkacaktı.",
  kaynak:"ruscuk · ibrail · silistre · murad-iii · koca-sinan-pasa" },

// ── 0035/H-0090 — savaş başlangıçları, ilk parti ───────────────────
//   Plan ve mevcut başlangıç maddelerinin dökümü raporda. Bu partide yalnız
//   TDV'nin GÜNÜYLE verdiği iki başlangıç adımı yazıldı.
{ taraflar: ["osmanli"], kimlik:"m-013185","toprak":false,  onem:4, dunya:2, bolge_onem:4, puan_s:"v2", tur:"savas", kapsam:"ic", t:"1711-04-09", k:"sefer", etiket:["savas","sefer","konu-askeri"],
  b:"Prut Seferi başladı — 1710-1711 Osmanlı-Rus Savaşı'nda ordu İstanbul'dan çıktı",
  gun:"9 Nisan 1711",
  yer:"İstanbul", yer_id:"İstanbul",
  kisiler:"III. Ahmed, Baltacı Mehmed Paşa, Çar I. Petro, Kırım Hanı Devlet Giray",
  d:"Rusya'nın Osmanlı topraklarına saldırması, Çar Petro'nun 1700 İstanbul Antlaşması'nın hükümlerine uymaması ve Kırım Hanı Devlet Giray'ın teşvikleri III. Ahmed'i Rusya'ya savaş ilan etmeye götürmüştü. TDV'nin III. Ahmed maddesine göre sonradan Prut Seferi adıyla anılacak bu savaş, Osmanlı ordusunun 9 Nisan 1711'de İstanbul'dan hareketiyle fiilen başladı. Baltacı Mehmed Paşa kumandasındaki ordu Kırım kuvvetleriyle birleşerek Prut nehrine doğru ilerledi; sefer Temmuz'da Rus ordusunun Prut kıyısında sıkıştırılmasıyla sonuçlanacaktı.",
  kaynak:"ahmed-iii" },

{ taraflar: ["osmanli"], kimlik:"m-014063","toprak":false,  onem:4, dunya:2, bolge_onem:4, puan_s:"v2", tur:"savas", kapsam:"ic", t:"1787-07-27", k:"diplomasi", etiket:["diplomasi","savas","konu-askeri","konu-diplomasi"],
  b:"Rus elçisine ültimatom — 1787-1792 Osmanlı-Rus Savaşı'na giden son adım",
  gun:"27 Temmuz 1787",
  yer:"İstanbul", yer_id:"İstanbul",
  kisiler:"I. Abdülhamid, Reîsülküttâb Süleyman Feyzi Efendi, Koca Yûsuf Paşa, II. Katerina",
  d:"Kırım'ın 1783'te Rusya'ya ilhakından sonra süren gerginlik, Rusya'nın İskenderiye konsolosluğunun Mısır'daki kölemen beylerini Osmanlı'ya karşı kışkırttığının anlaşılmasıyla koptu. TDV'nin I. Abdülhamid maddesine göre Reîsülküttâb Süleyman Feyzi Efendi 27 Temmuz 1787'de İstanbul'daki Rus elçisine yedi maddelik bir ültimatom verdi. Rusya'nın cevabı beklenmeden savaş kararı alındı ve birkaç hafta içinde ilan edildi; savaşın hedefi Kırım'ın geri alınmasıydı.",
  kaynak:"abdulhamid-i · yas-antlasmasi" },

// ── 0039/H-0004 — 1918-1923 doğu ve güney cephesi, ilk parti (10) ────
//   Mevcut çekirdek maddeler DOKUNULMADI: Brest-Litovsk · Batum 1918 · Elviye-i
//   Selâse · Gümrü Antlaşması · Ankara İtilâfnâmesi · Kars Antlaşması ·
//   Çukurova dosyası (Maraş işgali 1919, Kilis · Antep · Tarsus · Mersin ·
//   Adana kurtuluşları).
//   ⚠️ Beş maddede harita KIPIRDAMAZ: atlas Kars · Ardahan · Artvin · Antalya
//   için 1919-1921 işgal/Ermeni dönemini taşımıyor — madde kaynaklı, eksik
//   olan yerleşim tarafı (B, YAMA-A3-0913.json).

{ taraflar: ["osmanli"], kimlik:"m-943420","toprak":true,  onem:3, dunya:1, bolge_onem:2, kapsam:"ic", t:"1918-12-21", k:"kayip", etiket:["isgal","toprak-kayip","konu-askeri"],
  b:"Adana'nın Fransız işgali",
  gun:"21 Aralık 1918",
  ic_not_gun:"KASA3-3012: çift teyit (Günay, TÜBA ch09; Bozkurt 2018). T. İdem, Atatürk Araştırma Merkezi Dergisi S. 102 (2020) kendi içinde iki gün verir: girişte 19 Aralık, ileride 21 Aralık. · OSMANLI-0101-3 (01.01.2027): Çelişki açık (Ç-ADANA-1918-2): TDV «Adana» 24 Aralık; Günay (TÜBA böl. 9, okundu) 21 Aralık; Bozkurt 2018’in alıntısı kayıtta yok, ikinci tanık sayılmaz. Madde ve harita isg: katmanı 21 Aralık’ta kaldı; m-017683 metni 24 Aralık der.",
  yer:"Adana", yer_id:"Adana", kisiler:"",
  d:"Mondros Mütarekesi'nin ardından Fransız komutasındaki birlikler, Ermeni lejyon taburlarıyla birlikte 21 Aralık 1918'de Adana'ya girdi.",
  kaynak:"N. Günay, «Adana’nın İşgali ve Kurtuluşu», Millî Mücadele’nin Yerel Tarihi (TÜBA), doi 10.53478/TUBA.978-625-8352-66-5.ch09 (OKUNDU) · İ. Bozkurt, «İşgal Yıllarında Mersin (1918-1922)», Atatürk Üniversitesi Sosyal Bilimler Enstitüsü Dergisi 22/1 (2018), s. 407-435 (dergipark article-file/456082, OKUNDU)" },

{ taraflar: ["osmanli"], kimlik:"m-943410","toprak":true,  onem:3, dunya:1, bolge_onem:2, kapsam:"ic", t:"1919-03-24", k:"kayip", etiket:["isgal","konu-askeri"],
  b:"Urfa'nın İngiliz işgali",
  gun:"24 Mart 1919",
  yer:"Urfa", yer_id:"Urfa", kisiler:"",
  d:"İngiliz kuvvetleri 24 Mart 1919'da Urfa'yı işgal etti.",
  kaynak:"Mustafa Can, «Urfa’nın İşgali ve Kurtuluşu», Millî Mücadele’nin Yerel Tarihi (TÜBA), c.4 ch03, doi 10.53478/TUBA.978-625-8352-66-5.ch03 (OKUNDU)" },

{ taraflar: ["osmanli"], kimlik:"m-943411","toprak":true,  onem:3, dunya:1, bolge_onem:2, kapsam:"ic", t:"1919-10-30", k:"kayip", etiket:["isgal","konu-askeri"],
  b:"Urfa'da İngilizlerin yerini Fransız işgali aldı",
  gun:"30 Ekim 1919",
  yer:"Urfa", yer_id:"Urfa", kisiler:"",
  d:"15 Eylül 1919 tarihli Suriye İtilâfnamesi uyarınca İngilizler Urfa'dan çekildi; Fransız birlikleri 30 Ekim 1919'da şehri işgal etti.",
  kaynak:"Mustafa Can, «Urfa’nın İşgali ve Kurtuluşu», Millî Mücadele’nin Yerel Tarihi (TÜBA), c.4 ch03, doi 10.53478/TUBA.978-625-8352-66-5.ch03 (OKUNDU)" },

{ taraflar: ["osmanli"], kimlik:"m-943412","toprak":true,  onem:3, dunya:1, bolge_onem:2, kapsam:"ic", t:"1921-07-05", k:"siyaset", etiket:["kurtulus","konu-askeri"],
  b:"İtalyanlar Antalya'yı boşalttı",
  gun:"5 Temmuz 1921",
  yer:"Antalya", yer_id:"Antalya", kisiler:"",
  d:"İtalyan kuvvetleri 5 Temmuz 1921'de geride küçük bir birlik bırakarak Antalya'dan ayrıldı.",
  kaynak:"Mevlüt Çelebi, «Millî Mücadele Döneminde Antalya», Millî Mücadele’nin Yerel Tarihi (TÜBA), doi 10.53478/TUBA.978-625-8352-64-1.ch04 (OKUNDU)" },

{ taraflar:["osmanli", "italya", "antalya-italyan"], kimlik:"m-017455", toprak:true, onem:4, dunya:3, bolge_onem:3, puan_s:"v2", kapsam:"ic", t:"1919-03-28", k:"kayip", etiket:["isgal", "toprak-kayip", "konu-askeri", "italya-birlik", "kolonyalizm", "konu-siyasi"], b:"Antalya'nın İtalyan işgali", gun:"28 Mart 1919", ic_not_gun:"KASA3-3012: 1919-04-29 → 1919-03-28 (hakemli karar: Çelebi, Belleten 62/233 ve TÜBA ch04; TDV antalya 29.04 der). Aynı olayın kronoloji_italya maddesi m-017454 ile mükerrer adayı, silinmedi. Eski not: Gün TDV antalya. Atlas Antalya'yı 1920-04-23'e kadar OSMANLI gösteriyor, İtalyan işgal dönemi yok — yerleşim tarafı B.", yer:"Antalya", yer_id:"Antalya", kisiler:"", d:"Mondros Mütarekesi'nin ardından İtilaf devletleri Anadolu'da işgal bölgelerine yerleşirken, Londra Antlaşması'nda vaat edilenin Paris Barış Konferansı'nda tam karşılığını bulamayan İtalya güneybatı Anadolu'ya yöneldi. İtalyanlar Yunan çıkarmasından önce davranıp 28 Mart 1919'da Antalya'ya asker çıkardı, şehri ve çevresini tek taraflı işgal etti. İşgal, Millî Mücadele'nin güneybatı cephelerinden birini oluşturdu; yaklaşık iki yıl sürecek ve 1921'de İtalyan-Türk anlaşmasıyla sona erecekti.", kaynak:"antalya · Mevlüt Çelebi, «Millî Mücadele Döneminde Antalya», Millî Mücadele’nin Yerel Tarihi (TÜBA), doi 10.53478/TUBA.978-625-8352-64-1.ch04 (OKUNDU) · Çeltikci, O., İstiklal Harbinde Antalya ve Havalisinde Kurulan Müdafaa-i Hukuk Cemiyeti ve Faaliyetleri (DergiPark), https://dergipark.org.tr/en/download/article-file/90164 (19.12.2026 okundu): 28 Mart 1919 · Önceki: Mevlüt Çelebi, 'Atatürk Dönemi ve Sonrasında Türkiye-İtalya İlişkilerini Etkileyen Faktörler' (Bahar 2015), https://dergipark.org.tr/en/download/article-file/675385 (19.12.2026 okundu). Kaynağın verdiği: 28 Mart 1919 (Regina Elena'dan çıkarma) · Önceki: Enciclopedia Italiana (1929), «Adalia», Treccani, https://www.treccani.it/enciclopedia/adalia_(Enciclopedia-Italiana)/ (19.12.2026 okundu). Kaynağın verdiği: 1919 (gün verilmedi) · 30.12.2026 gün teyidi: Atatürk Araştırma Merkezi Dergisi, https://atamdergi.gov.tr/tam-metin/41/tur — 28 Mart 1919 Antalya'nın işgali · Belleten, 'Millî Mücadele Döneminde Türk-İtalyan İlişkileri', https://belleten.gov.tr/tam-metin/2451/tur (Bölüm I, dn. 37); ikinci kaynak: TÜBA, Millî Mücadele Döneminde Antalya, https://www.tuba.gov.tr/files/yayinlar/tarih-serisi/TUBA-978-625-8352-64-1_ch04.pdf", odak_yer:["Antalya"], ic_not_ikiz:"İKİZ-0101: aynı olayı anlatan maddeler birleştirildi. «Antalya ve çevresinin işgali» (m-017454, kronoloji_italya.js, 1919-03-28) notu: Hakemli karar 19.12.2026 (HAVVA, #193): 1919-04-28 → 1919-03-28. Iki akademik kaynak (Çelebi 2015, Çeltikci) 28 Mart 1919 verir; künye ve harita da bu gündedir. ‖ «Antalya ve çevresini işgal etti (Millî Mücadele cephelerinden biri)» (m-029113, devletler.js, 1919-03-28) notu: Hakemli karar 19.12.2026 (HAVVA, #193): 1919-04-28 → 1919-03-28. İki akademik kaynak (Çelebi 2015, Çeltikci) 28 Mart 1919 verir; künye ve harita da bu gündedir. ‖ «İtalyan birlikleri Antalya'yı işgal etti.» (m-029097, devletler.js, 1919-03-28)" },

{ taraflar:["osmanli", "kilikya-fransiz"], kimlik:"m-017534", toprak:true, onem:3, dunya:1, bolge_onem:2, puan_s:"v2", tur:"savas", kapsam:"ic", t:"1920-02-11", k:"savas", etiket:["savas", "kurtulus", "toprak-kazanc", "konu-askeri"], b:"Maraş'ın kurtuluşu — Fransızlar şehri boşalttı", gun:"11-12 Şubat 1920", yer:"Maraş", yer_id:"Maraş", kisiler:"Sütçü İmam, Doktor Mustafa Bey, General Queratte", d:"İngilizlerin 22 Şubat 1919'da işgal ettiği Maraş, iki devlet arasındaki anlaşmayla 29 Ekim 1919'da Fransızlara bırakılmıştı. Fransız birlikleri içindeki Ermenilerin tutumu ve kaledeki Türk bayrağının indirilmesi halkı ayaklandırdı; şehirde Müdâfaa-i Hukuk Cemiyeti ve Kuvâ-yi Milliye örgütlendi. Çatışmaların sonunda Fransızlar 11 Şubat 1920'de şehri boşaltıp İslâhiye yönüne çekilmeye başladı ve Maraş 11-12 Şubat'ta kurtuldu. Şehre 1925'te İstiklâl madalyası verildi.", kaynak:"kahramanmaras · Belleten 'Turco-French struggle for mastery in Cilicia' (TTK)", odak_yer:["Maraş"], ic_not_ikiz:"İKİZ6-0101: aynı olayı anlatan maddeler birleştirildi. önceki metin: «İngilizlerin 22 Şubat 1919'da işgal ettiği Maraş, iki devlet arasındaki anlaşmayla 29 Ekim 1919'da Fransızlara bırakılmıştı. Fransız birlikleri içindeki Ermenilerin tutumu ve kaledeki Türk bayrağının indirilmesi halkı ayaklandırdı; şehirde Müdâfaa-i Hukuk Cemiyeti ve Kuvâ-yi Milliye örgütlendi. TDV'nin Kahramanmaraş maddesine göre çatışmaların sonunda Fransızlar 11 Şubat 1920'de şehri boşaltıp İslâhiye yönüne çekilmeye başladı ve Maraş 11-12 Şubat'ta kurtuldu. Şehre 1925'te İstiklâl madalyası verildi.» ‖ «Fransızlar 22 günlük çatışmadan sonra Maraş'ı boşalttı.» (m-029171, devletler.js, 1920-02-11) kaynak sayılmayan atıf: Franco-Turkish War (Wikipedia, ikincil)" },

{ taraflar: ["osmanli"], kimlik:"m-017542","toprak":true,  onem:3, dunya:1, bolge_onem:2, puan_s:"v2", tur:"savas", kapsam:"ic", t:"1920-04-11", k:"savas", etiket:["savas","kurtulus","toprak-kazanc","konu-askeri"],
  b:"Urfa'nın kurtuluşu — Fransız garnizonu şehri terk etti",
  gun:"11 Nisan 1920 (anlaşma 10 Nisan)",
  ic_not_gun:"TDV sanliurfa: Fransızlar 10 Nisan 1920'de anlaşmayla boşaltmayı kabul etti, ertesi gün şehri terk etti. Atlasın Urfa Fransız isg dönemi 1920-04-11'de biter (KASA3-3012; M. Can, TÜBA ch03).",
  yer:"Urfa", yer_id:"Urfa", kisiler:"",
  d:"Mart 1919'da İngilizlerin, yedi ay kadar sonra da Fransızların işgal ettiği Urfa'da halk 7 Şubat 1920'de işgal kuvvetlerine karşı ayaklandı. TDV'nin Şanlıurfa maddesine göre iki ay süren çarpışmaların ardından Fransızlar 10 Nisan 1920'de anlaşma şartlarıyla Urfa'yı boşaltmayı kabul etti ve ertesi gün şehirden çıktı.",
  kaynak:"sanliurfa" },

{ taraflar: ["osmanli"], kimlik:"m-017590","toprak":false,  onem:4, dunya:1, bolge_onem:4, puan_s:"v2", tur:"savas", kapsam:"ic", t:"1920-09-28", k:"savas", etiket:["savas","konu-askeri"],
  b:"Doğu Cephesi harekâtı başladı — Kâzım Karabekir Ermenistan'a karşı taarruza geçti",
  gun:"28 Eylül 1920",
  yer:"Soğanlı dağı geçitleri, Sarıkamış", yer_id:"Sarıkamış", kisiler:"Kâzım Karabekir Paşa",
  d:"Sevr Antlaşması'nın Erzurum, Trabzon, Van, Bitlis ve Bingöl'ü Ermenistan'a bırakması ve bölgedeki Ermeni saldırılarının artması üzerine TBMM hükümeti 20 Eylül 1920'de harekâta izin verdi. TDV'nin Kâzım Karabekir maddesine göre Şark Cephesi Kumandanı Karabekir, Soğanlı dağı geçitlerini tutan birliklerine taarruz emri vererek 28 Eylül'de doğu harekâtını başlattı. Sarıkamış, Göle ve Kağızman alındı; harekât bir ay sonra Kars'ın kurtarılmasıyla sürecekti.",
  kaynak:"kazim-karabekir" },

{ taraflar: ["osmanli"], kimlik:"m-017598","toprak":true,  onem:3, dunya:1, bolge_onem:3, puan_s:"v2", kapsam:"ic", t:"1920-10-30", k:"fetih", etiket:["savas","kurtulus","toprak-kazanc","konu-askeri"],
  b:"Kars'ın kurtuluşu — Doğu Cephesi Kars'a girdi",
  gun:"30 Ekim 1920",
  ic_not_gun:"Gün TDV kars ve kazim-karabekir (iki madde uyuşuyor). Yerleşim tarafı 13 Ekim 2026'da indi: Kars grubu 1919-04-30→1920-10-30 ermenistan-demokratik-cumhuriyeti, 1920-10-30'dan tbmm-turkiye.",
  yer:"Kars, Sarıkamış, Digor, Arpaçay, Küçükperveli", yer_id:"Kars", kisiler:"Kâzım Karabekir Paşa",
  d:"TDV'nin Kars maddesine göre Kâzım Karabekir Paşa 30 Ekim 1920'de Kars'a girdi ve şehir, İngilizlerin 1919'da denetimini bıraktığı Ermeni idaresinden kurtarıldı. Karabekir maddesi bunun Kars'ın ikinci kurtuluşu olduğunu vurgular: şehir ilk kez Nisan 1918'de Ermenilerden alınmıştı. Doğu Cephesi ilerleyerek 7 Kasım'da Gümrü'yü aldı; savaş 3 Aralık 1920'deki Gümrü Antlaşması ile sona erdi.",
  kaynak:"kars · kazim-karabekir" },

{"taraflar":["osmanli","tbmm-turkiye","ermenistan-demokratik-cumhuriyeti"],"kimlik":"m-017600","toprak":true,"onem":3,"dunya":1,"bolge_onem":3,"puan_s":"v2","tur":"savas","kapsam":"ic","t":"1920-11-07","k":"savas","etiket":["savas","konu-askeri"],"b":"Gümrü'nün alınışı — Doğu Cephesi Ermenistan içlerine ilerledi","gun":"7 Kasım 1920","yer":"Gümrü (Aleksandropol)","yer_id":"Gümrü (Aleksandropol)","kisiler":"Kâzım Karabekir Paşa","d":"Kars'ın kurtarılmasından sonra harekâta devam eden Kâzım Karabekir Paşa'nın birlikleri 7 Kasım 1920'de Gümrü'yü aldı. Ateşkese razı olan Ermenilerle görüşmeler Gümrü'de yürütüldü ve savaş 3 Aralık 1920'de imzalanan Gümrü Antlaşması ile sona erdi.","kaynak":"kazim-karabekir · kars · Ö. Erden, «Türk-Ermeni İlişkileri Sürecinde Gümrü Müzakereleri», MANAS Sosyal Araştırmalar Dergisi 4/3 (2015), s. 96 (dergipark 577233)","ic_not_d":"KUTU-E-1014 (Emre 0039/H-0004 ikinci parti). TDV kazim-karabekir birebir: 'Harekâta devam ederek 7 Kasım'da Gümrü'yü ve 12 Kasım'da Iğdır'ı aldı.' Haritada Türk işgali isg: olarak 7 Kasım 1920 – 23 Nisan 1921 arasında gösterilir.","odak_yer":["Gümrü (Aleksandropol)","Kars"],"ic_not":"Koşu 1228'e yetişmedi; 1228'den sonraki ilk tam koşuda görünür. · duzelt-leh-3112", "ic_not_ikiz":"LAB2-3112 birleştirme: ermenistan-demokratik-cumhuriyeti künyesindeki 1920-11-07 «Türk kuvvetleri Gümrü'yü (Aleksandropol) aldı.» kaydı aynı olaydı, buraya alındı. Birleşen kaydın kaynağı: TDV İslâm Ansiklopedisi, «KÂZIM KARABEKİR» https://islamansiklopedisi.org.tr/kazim-karabekir — «Harekâta devam ederek 7 Kasım’da Gümrü’yü ve 12 Kasım’da Iğdır’ı aldı».", "ic_not_kaynak":"LAB2-3112: kaynak alanından iç notlar ayıklandı; önceki: kazim-karabekir · kars · Ö. Erden, «Türk-Ermeni İlişkileri Sürecinde Gümrü Müzakereleri», MANAS Sosyal Araştırmalar Dergisi 4/3 (2015), s. 96 (dergipark 577233, 30.12.2026 okundu)"},

{ taraflar: ["osmanli"], kimlik:"m-017603","toprak":true,  onem:2, dunya:1, bolge_onem:2, puan_s:"v2", kapsam:"ic", t:"1920-11-12", k:"fetih", etiket:["savas","toprak-kazanc","konu-askeri"],
  b:"Iğdır'ın alınışı",
  gun:"12 Kasım 1920",
  yer:"Iğdır", yer_id:"Iğdır", kisiler:"Kâzım Karabekir Paşa",
  d:"Doğu Cephesi Gümrü'yü aldıktan beş gün sonra, 12 Kasım 1920'de Iğdır'ı da aldı. Iğdır, 3 Aralık 1920 Gümrü Antlaşması ile Türkiye'ye bırakıldı.",
  kaynak:"kazim-karabekir",
  ic_not_d:"KUTU-E-1014. TDV kazim-karabekir birebir: '… 12 Kasım'da Iğdır'ı aldı.' ⚠️ Haritada Iğdır 1920-12-03'te (Gümrü Antlaşması) tbmm-turkiye'ye geçiyor; fiilî alınış 12 Kasım — s: sınırının 1920-11-12'ye çekilmesi ayrı VERI işi (yerlesimler_ek26.js)." },

{ taraflar: ["osmanli"], kimlik:"m-017621","toprak":true,  onem:3, dunya:1, bolge_onem:2, puan_s:"v2", tur:"savas", kapsam:"ic", t:"1921-02-09", k:"kayip", etiket:["savas","konu-askeri"],
  b:"Antep savunmasının sonu — şehir on ay direndikten sonra Fransızlara bırakıldı",
  gun:"7-9 Şubat 1921",
  yer:"Antep", yer_id:"Antep", kisiler:"Şâhin Bey",
  d:"İngilizlerin 17 Aralık 1918'de girdiği Antep, 5 Kasım 1919'da Fransızlara bırakılmıştı; Antep-Kilis hattındaki ilk direnişi Şâhin Bey yönetti. TDV'nin Gaziantep maddesine göre şehir halkı 1 Nisan 1920'den 7 Şubat 1921'e kadar Fransız kuvvetlerine karşı direndi; direniş kırılınca savunmadaki kuvvetler geri çekildi ve Fransızlar 9 Şubat'ta şehre hâkim oldu. TBMM, işgale on ay dayanan şehre bundan üç gün önce, 6 Şubat 1921'de gazilik unvanı vermişti. Antep, Ankara Antlaşması'nın ardından 25 Aralık 1921'de boşaltılacaktı.",
  kaynak:"gaziantep" },

{ taraflar: ["osmanli"], kimlik:"m-017624","toprak":true,  onem:3, dunya:1, bolge_onem:3, puan_s:"v2", kapsam:"ic", t:"1921-02-23", k:"fetih", etiket:["kurtulus","toprak-kazanc","konu-askeri"],
  b:"Ardahan ve Artvin'in kurtuluşu",
  gun:"23 Şubat 1921",
  ic_not_gun:"Gün TDV ardahan ve kazim-karabekir. Yerleşim tarafı 13 Ekim 2026'da indi: Ardahan grubu gurcistan-demokratik-cumhuriyeti 1919-04-20→1921-02-23, Artvin grubu 1920-04→1921-02-23; ikisi de bu günden tbmm-turkiye.",
  yer:"Ardahan, Artvin", yer_id:"Ardahan", kisiler:"Kâzım Karabekir Paşa",
  d:"Gümrü Antlaşması'ndan sonra Doğu Cephesi, elviye-i selâsenin Gürcistan elindeki kısmına yöneldi. TDV'nin Ardahan maddesine göre Gürcü ve Ermeni çeteleriyle süren mücadelenin sonunda 23 Şubat 1921'de Artvin ile birlikte Ardahan sancağı da kurtarıldı. Kâzım Karabekir maddesi bu hamleyle Çürüksu, Acara ve Batum kazaları dışında kalan elviye-i selâse topraklarının geri alındığını yazar.",
  kaynak:"ardahan · kazim-karabekir" },

{ "taraflar": ["osmanli", "tbmm-turkiye", "sovyet-rusya"], "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Yer teyidi (DUNYA-1102 D(b), 3 Kasım 2026): TDV İslâm Ansiklopedisi, 'Batum' ve 'Ahıska'", kimlik:"m-017631", "ic_not_birlesim":"MUKERRER-1227, silinen mükerrer: m-017629 «Moskova Antlaşması — Türk-Sovyet sınırının tahdidi» — TDV kars: 'Moskova (16 Mart 1921) ve Kars (13 Ekim 1921) antlaşmalarıyla yapılan son sınır tashihleri' · IBS No. 29 Turkey–U.S.S.R. (1964) s.4-6: 'The Treaty of Moscow (1921) delimited the boundary as it exists today'","toprak":true,  onem:4, dunya:2, bolge_onem:4, puan_s:"v2", tur:"antlasma", kapsam:"ic", t:"1921-03-16", k:"antlasma", etiket:["antlasma","diplomasi","konu-diplomasi"],
  b:"Moskova Antlaşması — TBMM ile Sovyet Rusya doğu sınırını belirledi",
  gun:"16 Mart 1921",
  yer:"Moskova; Kars, Ahıska", yer_id:"Kars", kisiler:"",
  d:"TBMM hükümeti ile Sovyet Rusya arasında 16 Mart 1921'de Moskova Antlaşması imzalandı. Bu antlaşma ile 13 Ekim 1921'deki Kars Antlaşması'nın sınır düzenlemeleri sonucunda Kars yeni Türk devletinin sınırları içinde kaldı. Ahıska ise bu antlaşmayla Gürcistan Sovyet Sosyalist Cumhuriyeti'nin Tiflis vilâyetine bağlandı. Doğu sınırı, yedi ay sonra Güney Kafkasya cumhuriyetleriyle imzalanan Kars Antlaşması'yla kesinleşecekti. Bu antlaşmayla Batum ve Acara (Hulo, Sarp, Murvaneti, Makhalak'auri) Sovyet Gürcistanı'na bırakıldı. Sınır Arpaçay-Aras hattında belirlendi. Sovyet Rusya Misak-ı Millî'yi fiilen tanıdı ve Ankara hükûmetine malî ve askerî yardımın yolunu açtı.", "ic_not_d": "LAB-3112 d’den taşındı: TDV'nin Kars maddesine göre bu … maddesine göre … Ahıska",
  kaynak:"kars · ahiska · Yer teyidi: TDV İslâm Ansiklopedisi, 'Batum' ve 'Ahıska' · TDV İslâm Ansiklopedisi, 'Kars' maddesi, Tufan Gündüz (islamansiklopedisi.org.tr/kars): \"Moskova (16 Mart 1921) ve Kars (13 Ekim 1921) antlaşmalarıyla yapılan son sınır tashihleri sayesinde...\" (Kars Türkiye sınırında kaldı); Kürê Ansiklopedi, 'Moskova Antlaşması (1921)' (kureansiklopedi.com/tr/detay/moskova-antlasmasi-1921-a3f1e): \"16 Mart 1921 tarihinde imzalanmıştır\", hat Aras-Arpaçay-Çıldır-Karadeniz, Kars/Ardahan/Artvin Türkiye'de, Batum Gürcistan'a", ic_not_ikiz:"IKIZ-3112: kronoloji_rusya_sscb.js 1921-03-16 «Ankara hükûmeti ile Sovyet Rusya arasında Moskova Antlaşması imzalandı» kaydı bu maddeyle aynı olaydı, buraya birleştirildi. ic_not: DOĞRULANDI 16 Mart 1921 (TDV Kars + Kürê + DergiPark adamakademi/449827 Türkçe özeti). TDV'de bağımsız 'Moskova Antlaşması' maddesi bulunamadı; Kars maddesi kullanıldı." },

{ taraflar:["osmanli", "antalya-italyan"], kimlik:"m-017642", toprak:true, onem:2, dunya:1, bolge_onem:2, puan_s:"v2", kapsam:"ic", t:"1921-06-01", k:"siyaset", etiket:["kurtulus", "toprak-kazanc", "konu-askeri", "konu-siyasi"], b:"İtalyanlar Antalya'yı boşaltmaya başladı", gun:"1 Haziran 1921", ic_not_gun:"Gün TDV antalya (boşaltmanın başlangıcı). Yerleşim: yerlesimler.js Antalya isg:italya 1919-03-28 → 1921-07-05 (KASA3-3012; Çelebi, TÜBA ch04); harita 1 Haziran'da değil 5 Temmuz 1921'de değişir (m-943412).", yer:"Antalya", yer_id:"Antalya", kisiler:"", d:"İtalyan komutan 31 Mayıs'ta Antalya mutasarrıfına şehrin boşaltılacağını bildirdi; İtalyanlar 1 Haziran 1921'de şehri boşaltmaya başladı; 5 Temmuz 1921'de küçük bir birlik dışında şehir boşaltıldı. Antalya ve çevresi böylece Millî Mücadele'nin askerî sonucunu beklemeden işgalden kurtuldu.", kaynak:"antalya · Mevlüt Çelebi, «Millî Mücadele Döneminde Antalya», Millî Mücadele’nin Yerel Tarihi (TÜBA), doi 10.53478/TUBA.978-625-8352-64-1.ch04 (OKUNDU) · Belleten, https://belleten.gov.tr/tam-metin/2451/tur (Bölüm IX)", odak_yer:["Antalya"], ic_not_ikiz:"İKİZ5-0101: aynı olayı anlatan maddeler birleştirildi. önceki metin: «TDV'nin Antalya maddesine göre İtalyanlar 1 Haziran 1921'de şehri boşaltmaya başladı; 5 Temmuz 1921'de küçük bir birlik dışında şehir boşaltıldı. Antalya ve çevresi böylece Millî Mücadele'nin askerî sonucunu beklemeden işgalden kurtuldu.» ‖ «İtalyan komutan Antalya mutasarrıfına şehrin boşaltılacağını bildirdi.» (m-029282, devletler.js, 1921-05-31)" },
// =====================================================================
// KUTU-A-1014 — Doğu grubu kutu maddeleri (14 Ekim 2026). Her madde bir
// yerleşim kırılmasını (d:/v:) kronolojiye bağlar (Değişmez 2) ve kaynağı
// TDV'dir; kaynak dışı ayrıntı yazılmadı.
// =====================================================================
{ taraflar: ["osmanli","kesiri-sultanligi"], "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] m-011007 ile birleşti: TDV hadramut «Hadramut Yemen'e bağlı bir sancak olarak teşkilâtlandırıldı … idareyi ellerinde bulunduranlar Kesîrî kabilesi reisleri idi» ¦ gezi-arap7 30.12.2026", kimlik:"m-011032","toprak":true,  onem:3, dunya:1, bolge_onem:3, puan_s:"v2", tur:"vassal", kapsam:"ic", t:"1538-11-27", k:"vassal", etiket:["toprak-kazanc"],
  b:"Hadramut ve Şihr hâkimi Osmanlı hâkimiyetini tanıdı — Hadım Süleyman Paşa'nın Hint seferi dönüşü",
  gun:"27 Kasım 1538",
  ic_not_gun:"TDV suleyman-pasa-hadim: '27 Kasım 1538'de Şihr Limanı'na uğradı' — itaatin kendi günü yok, gün Şihr'e uğramanındır (en erken sınır). Yerleşim: Seyûn v:'Kesîrî reisleri (tâbi)' 1538-11-27 (eski 1538-01-01 seferin çıkışından önceydi). KUTU-A-1014 (0088/H-0048).",
  yer:"Şihr, Hadramut, Seyûn", yer_id:"Seyûn (Sayvan)", kisiler:"Hadım Süleyman Paşa",
  d:"Diu kuşatmasından dönen Hadım Süleyman Paşa 27 Kasım 1538'de Şihr Limanı'na uğradı; Hadramut ve Şihr hâkimi Osmanlı hâkimiyetini kabul edince Aden'e geçti. Hadramut Yemen'e bağlı bir sancak olarak teşkilâtlandırıldı, ama bölgede idareyi Kesîrî kabilesinin reisleri elinde tutmayı sürdürdü. Bu tâbilik, Osmanlıların 1635'te Yemen'den çekilmesine kadar sürdü.",
  kaynak:"TDV hadramut «Hadramut Yemen'e bağlı bir sancak olarak teşkilâtlandırıldı … idareyi ellerinde bulunduranlar Kesîrî kabilesi reisleri idi» · önceki: suleyman-pasa-hadim" },
{ taraflar:["osmanli", "kartli-kralligi"], kimlik:"m-011999", toprak:true, onem:4, dunya:1, bolge_onem:3, puan_s:"v2", kapsam:"ic", t:"1603-01-01", k:"kayip", etiket:["toprak-kayip"], b:"Şah Abbas Tiflis'i geri aldı — Kartli'de Osmanlı idaresinin sonu", gun:"1603", ic_not_gun:"TDV tiflis '1603'te Tiflis Şah Abbas'ın eline geçti' · TDV gurcistan '1603'te Şah I. Abbas Tiflis şehrini Osmanlılar'dan geri alıp Kartli'yi hanlık olarak ilân etti' — YIL, ay/gün yok. ⚠️ YYYY-01-01 kuralı bu maddeyi Abbas'ın 1603 sonbahar seferinden (Tebriz 21 Ekim 1603) önceye düşürür; sıra beyanlıdır. Eski yerleşim ucu 1606, TDV'deki II. Luarsab'ın tahta çıkışı / Lori-Tumanıs yılıydı, Tiflis'in değil. Yerleşim: Tiflis, Gori, Lori ve Vanadzor d; Kaheti yerleri m-949045’te. KUTU-A-1014 (0081/H-0051).", yer:"Tiflis, Gori, Lori, Vanadzor (Karakilise)", yer_id:"Tiflis", kisiler:"I. Abbas", d:"Şah I. Abbas 1603'te Tiflis'i Osmanlılar'dan geri aldı ve Kartli'yi hanlık olarak ilân etti. Kaheti 1605'te Safevî tâbiliğine geçti. 1578'de Lala Mustafa Paşa'nın seferiyle başlayan Osmanlı'nın Doğu Gürcistan'daki idaresi böylece sona erdi; Tiflis ancak 1723'te yeniden Osmanlı eline geçecekti.", kaynak:"tiflis · Ali Sinan Bilgili, «Osmanlı ve Safevi Hâkimiyetlerinde Tiflis (XVIII. Yüzyıl)», Türk Kültürü İncelemeleri Dergisi 21 (2009), s. 29 · TDV 'Gürcistan' https://islamansiklopedisi.org.tr/gurcistan", ic_not:"#582 literatür farkı (Ç-TIFLIS-1603, AÇIK): Bilgili s.29 ve TDV 1603; Ö. Küpeli (Cihannüma I/1, 2015, s.99) Tiflis'in 1606 başında Gence'den sonra elden çıktığını yazar. A. Soofizadeh (OTAM 43, 2018, s.173) Tiflis için yıl vermez; 1606’sı Kartli kralının Safevî hâkimiyetine geçişidir. 1603 tutuldu.", odak_yer:["Tiflis"], ic_not_ikiz:"İKİZ4-0101: aynı olayı anlatan maddeler birleştirildi. «Şah Abbas Tiflis'i geri aldı ve Kartli'yi Safevî hanlığı ilan etti.» (m-025469, devletler.js, 1603-01-01)" },
{ taraflar: ["osmanli"], kimlik:"m-011765","toprak":true,  onem:3, dunya:1, bolge_onem:3, puan_s:"v2", kapsam:"ic", t:"1587-01-01", k:"idari", etiket:["toprak-kazanc"],
  b:"Gori eyaleti kuruldu — Kartli'nin batısında doğrudan Osmanlı idaresi",
  gun:"1587",
  ic_not_gun:"TDV gurcistan: 'batı bölgesinde Gori eyaletini (1587) kurmuş' — YIL. Yerleşim: Gori v (1578 itaat) → d 1587. KUTU-A-1014 (0080/H-0020).",
  yer:"Gori", yer_id:"Gori", kisiler:"",
  d:"1578'de Gori ve Muhran kesimlerindeki Gürcü beyleri Osmanlılar'a itaat etmişti. 1587'de Kartli'nin batısında Gori eyaleti kuruldu ve bölge doğrudan Osmanlı idaresine bağlandı. Gürcü Simon'un isyanı sırasında elden çıkan Gori Kalesi 1601'de geri alındı; Osmanlı idaresi 1603'te Şah Abbas'ın seferiyle sona erdi.",
  kaynak:"gurcistan" },
{ taraflar: ["osmanli"], kimlik:"m-011673","toprak":true,  onem:3, dunya:1, bolge_onem:2, puan_s:"v2", kapsam:"ic", t:"1579-07-26", k:"fetih", etiket:["toprak-kazanc"],
  b:"Kılıç Ali Paşa Faş (Poti) Kalesi'ni inşa etti — Rioni ağzında Osmanlı üssü",
  gun:"26 Temmuz 1579",
  ic_not_gun:"TDV fas--gurcistan (M. Aydın 2020): '26 Temmuz 1579'da Faş Kalesi'ni inşa etti' · TDV kilic-ali-pasa 987/1579. Yerleşim: Poti (Faş Kalesi) d. KUTU-A-1014 (0074/H-0014).",
  yer:"Poti (Faş Kalesi)", yer_id:"Poti (Faş Kalesi)", kisiler:"Kılıç Ali Paşa",
  d:"Kaptan-ı derya Kılıç Ali Paşa, Rioni (Faş) ırmağının Karadeniz'e döküldüğü yerde 26 Temmuz 1579'da Faş Kalesi'ni inşa etti.",
  kaynak:"fas--gurcistan" },
{ taraflar: ["osmanli"], kimlik:"m-012399","toprak":true,  onem:2, dunya:1, bolge_onem:2, puan_s:"v2", kapsam:"ic", t:"1640-01-01", k:"kayip", etiket:["toprak-kayip"],
  b:"Faş (Poti) Kalesi İmereti, Guria ve Megrelya birliklerince yıkıldı",
  gun:"1640",
  ic_not_gun:"TDV fas--gurcistan: '1640'ta Faş Kalesi, Gürya ve Mingrelli prenslerin katılımıyla İmeretiya birlikleri tarafından yerle bir edildi' — YIL. 1640-1724 sahibi ADIYLA yok ⇒ yerleşimde __BOSLUK__. KUTU-A-1014 (0074/H-0014).",
  yer:"Poti (Faş Kalesi)", yer_id:"Poti (Faş Kalesi)", kisiler:"",
  d:"Faş Kalesi 1640'ta Guria ve Megrelya prenslerinin katıldığı İmereti birliklerince yerle bir edildi. Rioni ağzındaki Osmanlı varlığı, kalenin 1724'te yeniden kurulmasına kadar kesildi.",
  kaynak:"fas--gurcistan" },
{ taraflar: ["osmanli"], kimlik:"m-013366","toprak":false,  onem:2, dunya:1, bolge_onem:2, puan_s:"v2", kapsam:"ic", t:"1724-03-01", k:"fetih", etiket:["toprak-kazanc"],
  b:"Faş (Poti) Kalesi'nin yeniden inşasına başlandı",
  gun:"Mart 1724",
  ic_not_gun:"TDV fas--gurcistan: inşa kararı 23 Aralık 1723 · 'Kalenin inşasına Mart 1724'te başlandı' (AY hassasiyeti; 1724-03-01 ayın ilk günüdür) · inşaat 1729'da bitti. KUTU-A-1014 (0074/H-0014).",
  yer:"Poti (Faş Kalesi)", yer_id:"Poti (Faş Kalesi)", kisiler:"",
  d:"23 Aralık 1723'te alınan kararla yıkık Faş Kalesi'nin yeniden inşasına Mart 1724'te başlandı; inşaat 1729'da tamamlandı.",
  kaynak:"fas--gurcistan" },
{ taraflar: ["osmanli"], kimlik:"m-014606","toprak":true,  onem:3, dunya:1, bolge_onem:2, puan_s:"v2", kapsam:"ic", t:"1809-11-27", k:"kayip", etiket:["toprak-kayip"],
  b:"Rus kuvvetleri Faş (Poti) Kalesi'ni aldı — Rioni ağzı elden çıktı",
  gun:"27 Kasım 1809",
  ic_not_gun:"TDV fas--gurcistan: Mayıs 1809 saldırısı başarısız; 'Bu defa 27 Kasım 1809'da' kale Ruslara teslim edildi. KUTU-A-1014 (0074/H-0014).",
  yer:"Poti (Faş Kalesi)", yer_id:"Poti (Faş Kalesi)", kisiler:"",
  d:"1806-1812 Osmanlı-Rus savaşı sırasında Mayıs 1809'daki Rus saldırısı başarısız oldu; ancak kale 27 Kasım 1809'da Ruslara teslim edildi.",
  kaynak:"fas--gurcistan" },
{ taraflar: ["osmanli"], kimlik:"m-014679","toprak":true,  onem:2, dunya:1, bolge_onem:2, puan_s:"v2", tur:"antlasma", kapsam:"ic", t:"1812-12-19", k:"antlasma", etiket:["toprak-kazanc","antlasma"],
  b:"Bükreş Antlaşması gereğince Faş (Poti) Kalesi Osmanlı'ya geri verildi",
  gun:"19 Aralık 1812",
  ic_not_gun:"TDV fas--gurcistan: '1812 Bükreş Antlaşması gereğince Faş Kalesi … Osmanlı Devleti'ne verildi (19 Aralık 1812)' — teslim günü (antlaşmanın imzası değil). KUTU-A-1014 (0074/H-0014).",
  yer:"Poti (Faş Kalesi)", yer_id:"Poti (Faş Kalesi)", kisiler:"",
  d:"1812 Bükreş Antlaşması gereğince Faş Kalesi 19 Aralık 1812'de Osmanlı Devleti'ne teslim edildi.",
  kaynak:"fas--gurcistan" },
{ taraflar: ["osmanli"], kimlik:"m-015038","toprak":true,  onem:3, dunya:1, bolge_onem:3, puan_s:"v2", kapsam:"ic", t:"1828-06-26", k:"kayip", etiket:["toprak-kayip"],
  b:"Faş (Poti) Kalesi ikinci kez Rus eline geçti — Edirne Antlaşması'yla Rusya'da kaldı",
  gun:"26 Haziran 1828",
  ic_not_gun:"TDV fas--gurcistan: '26 Haziran 1828'de Ruslar'a teslim edildi' · TDV edirne-antlasmasi: 'Ahıska, Ahılkelek, Anapa, Poti gibi kalelerle' (14 Eylül 1829). Yerleşim: s:rusya 1828-06-26'dan (Kars deseni). KUTU-A-1014 (0074/H-0014).",
  yer:"Poti (Faş Kalesi)", yer_id:"Poti (Faş Kalesi)", kisiler:"",
  d:"1828-1829 Osmanlı-Rus savaşının başında Faş Kalesi 26 Haziran 1828'de Ruslara teslim edildi. 14 Eylül 1829 Edirne Antlaşması'yla Ahıska, Ahılkelek ve Anapa ile birlikte Poti de Rusya'ya bırakıldı.",
  kaynak:"fas--gurcistan" },
{ taraflar: ["osmanli"], kimlik:"m-013446","toprak":true,  onem:3, dunya:1, bolge_onem:3, puan_s:"v2", kapsam:"ic", t:"1734-08-29", k:"kayip", etiket:["toprak-kayip"],
  b:"Nâdir Şemâhî'ye girdi — Şirvan'ın merkezi Osmanlı'dan çıktı",
  gun:"29 Ağustos 1734",
  ic_not_gun:"Gün: 29 Ağustos 1734 (Gregoryen) = 29 Rebîülevvel 1147, Mirza Mehdi Han (Jones Fr. çevirisi, 1770): sancaklar o gün Şamahı kalesinin yanında. Çevrim: tablo (medenî) hicrî takvim, JDN = gün + yukarı(29,5×(ay−1)) + (yıl−1)×354 + taban((3+11×yıl)/30) + 1948439; 29.03.1147 → 29.08.1734 (±1 gün). Lockhart, Nadir Shah (1938), s. 83: Nâdir Kura’ya 21 Ağustos’ta vardı, Şamahı’yı sonra aldı; 17 Ağustos bu yüzden olamaz. Mirza Mehdi Han ve Lockhart bağımsız denetçi okumasından aktarıldı (denetim/ORNEK-CELISKI-3012.md, dal ornek-gda3-3012). Bakihanov, Gülistan-i İrem (Rusça neşir): «17 ağustos 1147 (1734)»; bu gün eski takvimse Jülyen 17 = Gregoryen 28 Ağustos eder (ÇIKARIM, neşrin takvim notu görülmedi). Öteki gün: Yörük-Valiyev, SUTAD 40 (2016) ve Adıgüzel-Yıldırım (2017) 24 Ağustos 1734. TDV sirvan «17 Ağustos 1733» der: yıl ve gün tutmuyor. 1146/1733 Bağdat uzlaşması (Bakihanov) ayrı olaydır: iade şartı, fiilî alış değil. Yerleşim: Şamahı d 1724-06-24→1734-08-29 (İstanbul Muahedesi’yle Osmanlı payı). KUTU-A-1014 (0063/H-0001). CELISKI-3012 (30.12.2026, Ç-SAMAHI-3012).",
  yer:"Şamahı", yer_id:"Şamahı", kisiler:"Nâdir",
  d:"24 Haziran 1724 İstanbul Muahedesi'yle Şirvan'ın merkezî kesimiyle birlikte Osmanlı payına düşen Şemâhî'ye Nâdir 29 Ağustos 1734'te girdi. Kafkasya'daki Osmanlı idaresi bundan sonra hızla çözüldü; Gence ve Tiflis 1735'te elden çıktı.",
  kaynak:"sirvan" },
{ taraflar: ["osmanli"], kimlik:"m-017074","toprak":true,  onem:3, dunya:1, bolge_onem:2, puan_s:"v2", kapsam:"ic", t:"1915-07-25", k:"kayip", etiket:["toprak-kayip","savas"],
  b:"İngilizler Nâsıriye'yi işgal etti — Fırat cephesi",
  gun:"25 Temmuz 1915",
  ic_not_gun:"F. J. Moberly, History of the Great War: The Campaign in Mesopotamia 1914-1918, c. I (London: HMSO, 1923), bölüm XI içindekiler: 'Action of 24th July: defeat of the Turks' · 'Occupation of Nasiriya, 25th July'. TDV'de nasiriye maddesi yok. Yerleşim: Nâsıriye d.t/s.f 1914-11-22 (Basra'nın toptan günü) → 1915-07-25. KUTU-A-1014 (0077/H-0004).",
  yer:"Nâsıriye", yer_id:"Nâsıriye", kisiler:"",
  d:"Basra'dan Fırat boyunca ilerleyen İngiliz kuvvetleri 24 Temmuz 1915'te Osmanlı birliklerini yendi ve ertesi gün Nâsıriye'yi işgal etti. Basra 1914 Kasımında düşmüştü; Nâsıriye ise yaklaşık sekiz ay daha Osmanlı elinde kalmıştı.",
  kaynak:"Moberly, The Campaign in Mesopotamia I (1923), bölüm XI" },
{ taraflar: ["osmanli"], kimlik:"m-013367","toprak":true,  onem:2, dunya:1, bolge_onem:2, puan_s:"v2", kapsam:"ic", t:"1724-05-06", k:"fetih", etiket:["toprak-kazanc"],
  b:"Hoy, Kapan ve Karadağ yöresi yeniden Osmanlı idaresine geçti",
  gun:"6 Mayıs 1724",
  ic_not_gun:"Bilgili & Beşe 2009 (Türk Kültürü ve Hacı Bektaş Velî Araştırma Dergisi 50): bölge '6 Mayıs 1724'de tekrar Osmanlı idaresine geçmiştir'; TD 911 (1140/1728) tahriri · TDV hoy '(1724)' YIL. Yerleşim: Hoy d.f 1724-09-28 → 1724-05-06. KUTU-A-1014 (0035/H-0076).",
  yer:"Hoy", yer_id:"Hoy", kisiler:"",
  ic_not_ham_d:"1723'te başlayan İran seferi sırasında Hoy ile Kapan ve Karadağ yöresi 6 Mayıs 1724'te yeniden Osmanlı idaresine geçti ve 1728'de Osmanlı tahririne kaydedildi. Atlas, Hoy'un 40 km güneybatısındaki Kotur'u da bu günde Safevî'den Osmanlı'ya geçmiş sayar (zincir Hoy'dan devralındı: Uluerler 2015, Turkish Studies 10/5, s. 6; Kotur'a özgü gün kaynakta yok — beyanlı yaklaşıklık).", ic_not_ham2_d:"1723'te başlayan İran seferi sırasında Hoy ile Kapan ve Karadağ yöresi 6 Mayıs 1724'te yeniden Osmanlı idaresine geçti ve 1728'de Osmanlı tahririne kaydedildi. Haritada, Hoy'un 40 km güneybatısındaki Kotur'u da bu günde Safevî'den Osmanlı'ya geçmiş gösterilir (Hoy'un tarihi esas alındı: Uluerler 2015, Turkish Studies 10/5, s. 6; Kotur'a özgü gün kaynakta yok — yaklaşık bilgi).", d:"1723'te başlayan İran seferi sırasında Hoy ile Kapan ve Karadağ yöresi 6 Mayıs 1724'te yeniden Osmanlı idaresine geçti ve 1728'de Osmanlı tahririne kaydedildi. Hoy'un 40 km güneybatısındaki Kotur'un da yaklaşık olarak bu günde Safevî'den Osmanlı'ya geçtiği kabul edilir.",
  kaynak:"hoy" },
{"kimlik":"m-967009","taraflar":["osmanli","tbmm-turkiye","sovyet-rusya"],"toprak":true,"onem":3,"dunya":2,"bolge_onem":3,"kapsam":"ic","t":"1921-04-23","k":"diplomasi","etiket":["isgal","konu-askeri","konu-diplomasi"],"b":"Türk ordusu Gümrü'yü boşalttı","gun":"23 Nisan 1921","yer":"Gümrü (Aleksandropol)","yer_id":"Gümrü (Aleksandropol)","odak_yer":["Gümrü (Aleksandropol)","Kars"],"d":"Kasım 1920'den beri Türk ordusunun elinde olan Gümrü, Moskova Antlaşması'nda Türkiye sınırlarının dışında bırakılmıştı. 11. Kızıl Ordu komutanı Gekker nisan başında Kâzım Karabekir'den şehrin boşaltılmasını istedi. Karabekir önce Ermenistan'ın antlaşmayı tanımasını şart koştu, sonra çekilmeyi kabul etti. Boşaltma için 23 Nisan 1921'i bildirdi.","kaynak":"H. Demirci, Ermeni Araştırmaları 51 (2015), s. 322 (dergipark 638642, 30.12.2026 okundu)","ic_not":"KASA bulgusu 126. Demirci'nin cümlesi: «Karabekir Paşa, 23 Nisan'da Gümrü'yü boşaltacağını bildirdi» (Karabekir, İstiklâl Harbimiz, s. 1054-1057'ye dayanır). BEYANLI YAKLAŞIKLIK: gün, bildirilen boşaltma günüdür; fiilî çekilişi ayrıca anlatan hakemli kaynak okunmadı. Hakemsiz bir kurum sitesinde (aniarc.am) görülen 22 Nisan dayanak alınmadı. Koşu 1228'e yetişmedi; 1228'den sonraki ilk tam koşuda görünür. · duzelt-leh-3112"}
];
