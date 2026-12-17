// ─────────────────────────────────────────────────────────────────────
// ④ KATALAN DUKALIĞI — Atina-Neopatras Kumpanyası  (1311-03-15 → 1388)
// ─────────────────────────────────────────────────────────────────────
// 🔴 KOORDİNATÖRE SORULDU (M-1060), CEVAP BEKLENİYOR. Bu künye
//    M-1044'teki üç kalemde YOKTU; `devletler.js` taramamda çıktı ve
//    Atina Dukalığı'nın 1311-1388 arası devrinin ta kendisi olduğu için
//    ayrı bir oturuma verilirse Atina'nın 77 yılı İKİ DOSYAYA bölünür.
//    Yazdım, ama AYRI ad alanında duruyor: bağlamak koordinatörün kararı.
// ⚠️ `katalan` künyesi TİRESİZDİR — yani app.js deseni bunu düzeltme
//    yapılmadan da eşler. Dosyadaki dört addan TEK bağlanacak olan budur.
window.KRONOLOJI_KATALAN = [

{ kimlik:"m-007918","toprak":false,  t:"1303-09-01", kesinlik:"ay", b:"Katalan Kumpanyası'nın Bizans hizmetine girmesi", tur:"kurulus", onem:5, dunya:2, kapsam:"dis", yer_id:"İstanbul",
  etiket:["askeri","ittifak","konu-askeri","konu-siyasi","konu-diplomasi"],
  d:"Sicilya savaşlarından işsiz kalan Roger de Flor kumandasındaki Katalan paralı askerleri, Türk beyliklerine karşı savaşmak üzere Bizans hizmetine alındı. Kumpanya Anadolu'da birkaç başarı kazandı ama disiplinsizliği ve talepleriyle imparatorluğu bunalttı. Ege tarihinin en tuhaf devletlerinden birinin çekirdeği budur: bir şirket olarak örgütlenmiş bir ordu.",
  kaynak:"Gran Enciclopèdia Catalana, \"expedició dels almogàvers a Orient\" (enciclopedia.cat): \"Trenta-sis vaixells partiren del port de Messina a l'estiu del 1303, i arribaren a Constantinoble pel setembre\" · Yunus Doğan, \"The Transformation of an Itinerant Army: From the Catalan Company to the Catalan Duchy of Athens and Neopatras (1303-1388)\", yüksek lisans tezi, İhsan Doğramacı Bilkent Üniv. Tarih Bölümü (danışman Luca Zavagno), 2019: \"The Catalan Company arrived at Constantinople in September 1303\" · TDV bizans (yalnız yıl)",
  ic_not_gun:"Kaynaklar AY verir (Eylül 1303), gün vermez; -09-01 'ayın 1'i' DEĞİL, kesinlik:\"ay\" okunur (D213). Cümleler kumpanyanın İstanbul'a VARIŞINI tarihler; sözleşme daha önce (Ağustos 1302 Caltabellotta barışı sonrası) yapıldı. TDV `bizans` yalnız yıl verir: \"Bizans'ın yardımına koştu (1303)\" — önceki notun 'TDV kapsamıyor' ifadesi bu yüzden düşürüldü. Setton 1975 bu turda da OKUNAMADI — dayanak sayılmadı. Önceki nottan korunan: \"devletler.js künye kronolojisi\" atfı kaldırıldı (D207) ve künyedeki 1303-01-01 maddesi mükerrer olarak silindi (KRONO-CELISKI-1006 §2 #26). W52b/1006" },

{ kimlik:"m-007941","toprak":false,  t:"1305-04-30", b:"Roger de Flor'un öldürülmesi ve 'Katalan İntikamı'nın başlaması", tur:"kriz", onem:5, dunya:2, kapsam:"dis", yer_id:"Edirne",
  etiket:["kriz","askeri","isyan","konu-askeri","konu-siyasi","konu-kisiler","konu-isyan"],
  d:"Roger de Flor, Bizans ortak imparatoru IX. Mihail'in adamlarınca Edirne'de öldürüldü. Kumpanya buna karşılık Trakya ve Makedonya'yı iki yıl boyunca sistemli biçimde yağmaladı; bu yağma Katalan kaynaklarında 'Katalan İntikamı' diye anılır. Bölgenin uğradığı tahribat, Osmanlı'nın kırk yıl sonra Trakya'ya girişini kolaylaştıran şartlardan biri sayılır.",
  kaynak:"Setton, Catalan Domination of Athens 1311-1388 · Ramon Muntaner, Crònica (14. yy birincil kaynak, standart neşir)", ic_not_kaynak:"devletler.js künye kronolojisi" },

{ kimlik:"m-007999","toprak":true,  t:"1311-03-15", b:"Katalanlar Atina Düklüğü'nü ele geçirdi", tur:"kurulus", onem:5, dunya:2, kapsam:"dis", yer_id:"Livadya",
  etiket:["askeri","kurulus","toprak-kazanc","konu-askeri","konu-siyasi"],
  d:"Halmyros (Kifisos) Savaşı'nda Kumpanya, kendisini ücretini ödemeden dağıtmak isteyen Atina Dukası Brienne'li Gautier V'i ve ağır süvarisini imha etti. Katalanlar dukalığı ele geçirip yetmiş yedi yıl ellerinde tuttular. Bir paralı asker şirketinin işvereninin devletini devralması, Orta Çağ'da eşi az bulunur bir vakadır.",
  kaynak:"Setton, Catalan Domination of Athens 1311-1388, rev. ed. (Variorum, 1975)", ic_not_kaynak:"`dunya:2` ve başlık `data/kronoloji_bizans.js` ile BİREBİR aynı" },

{ kimlik:"m-008009","toprak":true,  t:"1312-01-01", b:"Sicilya Aragon hanedanının hükümranlığının kabulü", tur:"vassal", onem:5, dunya:1, kapsam:"dis", yer_id:"Atina",
  etiket:["siyaset","vassal","idari","konu-siyasi","konu-idari","konu-hanedan"],
  d:"Kumpanya, meşruiyet arayışıyla Sicilya Kralı II. Federico'nun oğlu Manfred'i duka olarak tanıdı ve Aragon hanedanının hükümranlığını kabul etti. Böylece dukalık, uzaktan atanan bir genel vekil (vicar general) eliyle yönetilen bir Aragon uydusu oldu. İdare Katalan usulü belediye meclisleriyle yürütüldü — Yunanistan'daki en özgün Latin idarî düzenidir.",
  kaynak:"Setton, Catalan Domination of Athens 1311-1388 · gün bilinmiyor" },

{ kimlik:"m-008071","toprak":true,  t:"1319-01-01", b:"Neopatras Dukalığı'nın ilhakı", tur:"toprak-kazanc", onem:4, dunya:1, kapsam:"dis", yer_id:"İzdin (Lamia)",
  etiket:["toprak-kazanc","askeri","konu-askeri"],
  d:"Katalanlar, kuzeydeki Tesalya topraklarını ele geçirerek Neopatras Dukalığı'nı kurdu ve iki dukalık aynı idare altında birleşti. Bu, Katalan hâkimiyetinin en geniş sınırıdır. Aragon kralları bundan sonra 'Atina ve Neopatras Dukası' unvanını taşıdılar; unvan İspanya kraliyet unvanları arasında yüzyıllarca kaldı.",
  kaynak:"Setton, Catalan Domination of Athens 1311-1388 · gün bilinmiyor" },

{ kimlik:"m-008195","toprak":false,  t:"1331-08-01", b:"Brienne'li Gautier VI'nın geri alma seferinin başarısızlığı", tur:"savas", onem:4, dunya:1, kapsam:"dis", yer_id:"Atina",
  etiket:["askeri","konu-askeri"],
  d:"Halmyros'ta ölen dukanın oğlu, papalık desteğiyle ordu toplayıp babasının dukalığını geri almaya geldi ve Katalan kalelerini alamadan çekildi. Katalan hâkimiyeti bu sınavdan sonra kalıcı sayıldı. Sefer, Latin Yunanistan'ın iç hesaplaşmalarının Batı Avrupa'da hâlâ yankı bulduğunu gösterir.",
  kaynak:"Setton, Catalan Domination of Athens 1311-1388 · gün yaklaşıktır" },

{ kimlik:"m-008670","toprak":false,  t:"1370-01-01", b:"Katalan idaresinde Atina için imtiyaz fermanları (Capitula Athenarum)", tur:"kanun", onem:4, dunya:2, kapsam:"ic", yer_id:"Atina",
  etiket:["kanun","idari","sosyal","konu-idari","konu-sosyal","konu-hukuk"],
  d:"Atina şehri, Aragon kralına başvurarak yerel imtiyazlarının onaylanmasını sağladı; belgeler Katalanca kaleme alındı ve şehrin kendi meclisinin yetkilerini tanıdı. Yunan asıllı sakinlerin Katalanlarla evlenmesine izin verilmesi de bu belgelerdedir. Ortaçağ Yunanistan'ında bir şehrin haklarını yazılı olarak güvenceye aldığı ender vesikalardandır.",
  kaynak:"Setton, Catalan Domination of Athens 1311-1388, rev. ed. (Variorum, 1975) — 'Capitula Athenarum' neşri · yıl yaklaşıktır" },

{ kimlik:"m-008752","toprak":true,  t:"1379-01-01", b:"Navarra Kumpanyası'nın Tebai'yi alması — çöküşün başlaması", tur:"toprak-kayip", onem:5, dunya:1, kapsam:"dis", yer_id:"İstefe (Tebai)",
  etiket:["askeri","toprak-kayip","konu-askeri"],
  d:"Rakip bir paralı asker topluluğu olan Navarra Kumpanyası, Katalanlar'ın idarî merkezi Tebai'yi ele geçirdi. Katalan hâkimiyeti Atina ve birkaç kaleye sıkıştı. Bir paralı asker devletinin bir başka paralı asker şirketi tarafından yıkılması, bu devletin doğuşuyla simetrik bir sondur.",
  kaynak:"Setton, Catalan Domination of Athens 1311-1388 · gün bilinmiyor" },

{ kimlik:"m-008887","toprak":true,  t:"1388-05-02", b:"Nerio Acciaiuoli'nin Akropolis'i alması — Katalan devrinin sonu", tur:"son", onem:5, dunya:2, kapsam:"dis", yer_id:"Atina",
  etiket:["son","toprak-kayip","konu-askeri","konu-siyasi"],
  d:"Floransalı Nerio Acciaiuoli uzun bir kuşatmanın ardından Akropolis'i teslim aldı ve Katalanlar'ın Atina'daki yetmiş yedi yıllık hâkimiyeti sona erdi. Neopatras kolu kuzeyde birkaç yıl daha sürdü. Aragon kralları unvanı korudular ama toprakla bağları kesildi.",
  kaynak:"TDV 'atina' md.: \"1311-1387: Katalanlar hâkimiyeti\" · Setton, Catalan Domination of Athens 1311-1388 · `dunya:2` — atina-dukaligi dosyasındaki AYNI olayla BİREBİR aynı değer" },

];
