// ============================================================================
// KİŞİ KAYITLARI — ALTIN ORDA + KIRIM EK (K3, 9 Aralık 2026; 10 taslak kart)
// ============================================================================
// Şema: data/kisiler.js (KISILER) + devlet: altinorda | kirim. KISILER'e eklenmez, siteye
// bağlanmadı. Mevcut kartlara (Hacı Giray, I. Mengli Giray, Devlet Giray, Batu, Edigü) dokunulmaz.
// KAYNAK DURUMU: her kart TDV İslâm Ansiklopedisi madde sayfasından WebFetch özetiyle okundu;
// tırnak içi Türkçe ifadeler sayfa metninden alınmıştır — hepsi
// "AJAN OKUDU (WebFetch özeti; Mac teyidi bekliyor)". Vikipedi dayanak değildir.
// Gün yoksa yıl yazıldı; f/t yalnız yıl, günler `not`ta. Hicrî-mîlâdî karşılıkları TDV'nin
// kendi parantezidir (kesişim hesabı yapılmadı; TDV günü esastır).
// Okunamayan/yazılmayan: Cuci, Mamay, Murad Giray (1683), II. Devlet Giray, Kırım Giray, Kaplan
// Giray (TDV'de başlık yok), Canibek ve Şeyh Ahmed için ayrı TDV maddesi yok (Altın Orda maddesi).
// ============================================================================
window.KISI_KIRIM_EK = [
  {
    id: "kirim-kisi-berke-han", devlet: "altinorda", tur: "yabanci-hukumdar", ad: "Berke Han",
    f: "", t: "1266", donem: "Altın Orda hanı 1256–1266",
    not: "Altın Orda hanı. Doğum tarihi kaynakta yok (okunmadı). Tahta çıkış: 1256 sonu. Ölüm: 1266 (TDV başlığı: ö. 665/1266; gün okunmadı). İlk Müslüman Altın Orda hükümdarı olarak anılır; İslâm'a giriş zamanı TDV'de iki biçimde veriliyor (Hârizm'de iken / yeğenleri zamanında) — çözülmedi.",
    ilginc: "TDV: Müslümanlığa geçişinde Necmeddîn-i Kübrâ'nın müridi Seyfeddin el-Bâharzî büyük rol oynamıştır.",
    kaynak: "AJAN OKUDU (WebFetch özeti; Mac teyidi bekliyor): TDV 'Berke Han' https://islamansiklopedisi.org.tr/berke-han — «Sertak ve Ulakçı’nın kısa saltanatlarından sonra 1256 yılı sonunda Altın Orda tahtına geçti.»; «Ancak ömrü buna yetmedi; 1266’da vefat etti.»; «Büyük bir ihtimalle Müslümanlığı hükümdar olmadan önce Hârizm’de bulunduğu sıralarda kabul etmiştir.» / «Tarihe ilk müslüman Altın Orda hükümdarı olarak geçen Berke Han, İslâmiyet’i daha yeğenleri zamanında kabul etmiş.»"
  },
  {
    id: "kirim-kisi-ozbek-han", devlet: "altinorda", tur: "yabanci-hukumdar", ad: "Özbek Han",
    f: "", t: "1340", donem: "Altın Orda hükümdarı 1313–1340",
    not: "Altın Orda hükümdarı. Doğum günü yok: «Babasının katledildiği 1291’den az sonra doğduğu düşünülürse» (yaklaşık 1291 sonrası; yıl yazılmadı). Tahta çıkış yılı 1313 (TDV başlığı; gün okunmadı), Tokta Han'ın ölümünden sonraki karışıklıklar sonucu. Ölüm: 740/1340 (gün okunmadı). ÇELİŞKİ ADAYI: aynı TDV 'Altın Orda Hanlığı' maddesi saltanatı 1315–1341 verir (Altın Orda sayfasından okundu) — iki TDV maddesi arasında; çözülmedi.",
    ilginc: "TDV: Bizans prensesi Könçek Hatun'un evliliği bağlamında (1315): «Könçek Hatun bu münasebetle vaftiz edilerek Agatha adını almıştı.»",
    kaynak: "AJAN OKUDU (WebFetch özeti; Mac teyidi bekliyor): TDV 'Özbek Han' (M. Kafalı, 2007) https://islamansiklopedisi.org.tr/ozbek-han — «Tahta çıkışı Tokta Han’ın vefatının ardından baş gösteren karışıklıklar sonucu gerçekleşti.»; «Özbek Han’ın 740 (1340) yılında vefat ettiği konusunda kaynaklar birleşir.»; ve TDV 'Altın Orda Hanlığı' https://islamansiklopedisi.org.tr/altin-orda-hanligi — «Özbek Han (1315-1341) ile Canıbeg Han’ın (1342-1357) saltanatları döneminde Altın Orda’nın bütünlüğü yeniden sağlandı»"
  },
  {
    id: "kirim-kisi-canibeg-han", devlet: "altinorda", tur: "yabanci-hukumdar", ad: "Canıbeg Han (Cânibek)",
    f: "", t: "1357", donem: "Altın Orda hanı 1342–1357",
    not: "Altın Orda hanı; Özbek Han'ın oğlu olduğu ve Kefe kuşatması (1343/1346) bu turda OKUNMADI. Yalnız TDV 'Altın Orda Hanlığı' maddesinden: saltanat 1342–1357; adına 747'de (1346-47) basılmış gümüş sikke. Ayrı TDV maddesi yok (başlık taraması 0). Doğum/ölüm günü okunmadı.",
    ilginc: "Aynı madde: Özbek Han ve Canıbeg saltanatları döneminde «Altın Orda’nın bütünlüğü yeniden sağlandı».",
    kaynak: "AJAN OKUDU (WebFetch özeti; Mac teyidi bekliyor): TDV 'Altın Orda Hanlığı' https://islamansiklopedisi.org.tr/altin-orda-hanligi — «Özbek Han (1315-1341) ile Canıbeg Han’ın (1342-1357) saltanatları döneminde Altın Orda’nın bütünlüğü yeniden sağlandı»; «Altın Orda Hükümdarı Canıbeg Han adına 747’de (1346-47) basılmış gümüş sikke»"
  },
  {
    id: "kirim-kisi-toktamis-han", devlet: "altinorda", tur: "yabanci-hukumdar", ad: "Toktamış Han",
    f: "1340", t: "1405", donem: "yaklaşık 1340–1405 (Altın Orda hanı 1379–1397)",
    not: "Altın Orda hanı. Doğum: «1340 yılının sonları ile 1350 yıllarının başları arasında» (aralık; f alanı alt sınır, kesin değil). Tahta çıkış yılı 1379 (başlık; gün okunmadı). Ölüm: 807/1405, Karaton ırmağı boyunda (gün okunmadı). 1382 Moskova yağması TDV'de yıl/ayrıntı olarak anlatılıyor, gün okunmadı. Tarih çelişkisi: doğum aralığı kesin değil.",
    ilginc: "TDV Moskova 1382 hilesi: küçük bir ödemeyle kuşatmayı kaldıracağını söyledi; kapılar açılınca şehri yerle bir etti.",
    kaynak: "AJAN OKUDU (WebFetch özeti; Mac teyidi bekliyor): TDV 'Toktamış Han' https://islamansiklopedisi.org.tr/toktamis-han — «1340 yılının sonları ile 1350 yıllarının başları arasında dünyaya geldiği»; «Toktamış Han, Altın Orda tahtına çıktığı sıralarda ülkede tam bir fetret devri yaşanıyordu.»; «Karaton ırmağı boyunda atıyla birlikte uçuruma yuvarlanarak öldü.»; «Moskovalılar şehrin kapılarını açınca şehri yerle bir etti ve büyük ganimetlerle geri döndü.»"
  },
  {
    id: "kirim-kisi-seyh-ahmed-han", devlet: "altinorda", tur: "yabanci-hukumdar", ad: "Şeyh Ahmed Han",
    f: "", t: "1502", donem: "Altın Orda (Büyük Orda) hanı 1481–1502",
    not: "Ahmed Han'ın oğlu; son Altın Orda hanı sayılır. Yalnız TDV 'Altın Orda Hanlığı' maddesinden: saltanat 1481–1502; devlet 1241–1502. Doğum/ölüm/1502 gün bilgisi okunmadı; ayrı TDV maddesi yok. Ölüm yılı 1502 bu sayfada açık verilmedi, saltanat sonu olarak yazıldı.",
    ilginc: "TDV maddesi Altın Orda'yı «1241-1502 yılları arasında Deştikıpçak’ta hüküm süren bir Türk-Moğol devleti» diye tanımlar.",
    kaynak: "AJAN OKUDU (WebFetch özeti; Mac teyidi bekliyor): TDV 'Altın Orda Hanlığı' https://islamansiklopedisi.org.tr/altin-orda-hanligi — «Ahmed Han’ın ölümünden sonra yerine geçen oğlu Şeyh Ahmed Han (1481-1502)»"
  },
  {
    id: "kirim-kisi-sahib-giray", devlet: "kirim", tur: "yabanci-hukumdar", ad: "I. Sâhib Giray",
    f: "1500", t: "1551", donem: "yaklaşık 1500–1551 (Kırım hanı 1532–1551)",
    not: "Kırım hanı. Doğum: «Vefatı sırasında elli yaşlarında olduğu belirtildiğine göre 1500 yılı civarında» (yaklaşık). Tahta çıkış: 939 Rebîülevvel (Ekim 1532) — ay hassasiyeti, gün okunmadı; hicrî ay ∩ mîlâdî ay TDV parantezidir. Ölüm: 958/1551 (gün okunmadı).",
    ilginc: "TDV: «Remmâl Hoca, Sâhib Giray’ın on yedi yerinde kılıç yarası gördüğünü yazar.»",
    kaynak: "AJAN OKUDU (WebFetch özeti; Mac teyidi bekliyor): TDV 'Sâhib Giray' (2008) https://islamansiklopedisi.org.tr/sahib-giray — «Vefatı sırasında elli yaşlarında olduğu belirtildiğine göre 1500 yılı civarında doğmuştur.»; «939 Rebîülevvelinde (Ekim 1532)»; «Remmâl Hoca, Sâhib Giray’ın on yedi yerinde kılıç yarası gördüğünü yazar.»"
  },
  {
    id: "kirim-kisi-gazi-giray-ii", devlet: "kirim", tur: "yabanci-hukumdar", ad: "II. Gazi Giray",
    f: "1554", t: "1607", donem: "1554–1607 (Kırım hanı 1588–1607)",
    not: "Kırım hanı. Doğum: «1554’te doğdu.» (gün yok). Tahta çıkış: «Kırım hanlığına tayin edildi (Mayıs 1588)» (ay hassasiyeti). Ölüm: «vebaya yakalanarak vefat etti (Şâban 1016 / Kasım 1607)» (gün yok; hicrî ay-miladî ay TDV'nin kendi karşılığı).",
    ilginc: "TDV: «Tebrik için gelen Feth Giray’ı ise huzurunda öldürttü.»",
    kaynak: "AJAN OKUDU (WebFetch özeti; Mac teyidi bekliyor): TDV 'Gazi Giray II' https://islamansiklopedisi.org.tr/gazi-giray-ii — «1554’te doğdu.»; «Kırım hanlığına tayin edildi (Mayıs 1588)»; «vebaya yakalanarak vefat etti (Şâban 1016 / Kasım 1607)»; «Tebrik için gelen Feth Giray’ı ise huzurunda öldürttü.»"
  },
  {
    id: "kirim-kisi-islam-giray-iii", devlet: "kirim", tur: "yabanci-hukumdar", ad: "III. İslâm Giray",
    f: "", t: "1654", donem: "Kırım hanı 1644–1654",
    not: "Kırım hanı; Selâmet Giray'ın en büyük oğlu. Doğum tarihi kaynakta yok (okunmadı). Tahta çıkış: Haziran 1644 (ay hassasiyeti). Ölüm: «Şâban 1064’te (Haziran 1654)», oğullarının sünnet düğünü sırasında şîrpençe hastalığından (gün okunmadı).",
    ilginc: "TDV: Can Beg Giray zamanında Lehistan seferinde esir düşüp «yedi sene kadar» orada kaldı.",
    kaynak: "AJAN OKUDU (WebFetch özeti; Mac teyidi bekliyor): TDV 'İslâm Giray III' https://islamansiklopedisi.org.tr/islam-giray-iii — «Ardından da idaresizliği öne sürülen kardeşi Mehmed Giray’ın yerine Kırım hanlığına getirildi (Haziran 1644).»; «Şâban 1064’te (Haziran 1654) oğullarının sünnet düğünü sırasında şîrpençe hastalığından ölmüştür.»; «Can Beg Giray zamanında Lehistan’a yapılan seferde esir düşerek yedi sene kadar orada kaldı.»"
  },
  {
    id: "kirim-kisi-selim-giray-i", devlet: "kirim", tur: "yabanci-hukumdar", ad: "I. Selim Giray",
    f: "1631", t: "1704", donem: "1631–1704 (dört kez Kırım hanı 1671–1704)",
    not: "Kırım hanı, dört saltanat: (1) 3 Mayıs 1671 (23 Zilhicce 1081); (2) 5 Temmuz 1684 (22 Receb 1095; padişahın huzuruna çıkış günü); (3) 21 Ekim 1692 (10 Safer 1104); (4) 24 Aralık 1702 (4 Şâban 1114). Doğum: 1040/1631 Bahçesaray (gün yok). Ölüm: 14 Aralık 1704 (16 Şâban 1116). Gün karşılıkları TDV'nin kendi çevirisidir; Jülyen/Gregoryen ayrımı TDV'de belirtilmiyor — Mac teyidinde bakılmalı. Saltanatlar arası kesintilerin bitiş günleri okunmadı.",
    ilginc: "TDV: «Kosova’da Kaçanik Boğazı’nda Avusturya birliklerini hasta olmasına rağmen büyük yararlık göstererek bozdu.»",
    kaynak: "AJAN OKUDU (WebFetch özeti; Mac teyidi bekliyor): TDV 'Selim Giray' https://islamansiklopedisi.org.tr/selim-giray — «1040’ta (1631) Bahçesaray’da dünyaya geldi.»; «23 Zilhicce 1081’de (3 Mayıs 1671) onun yerine Kırım hanlığına getirildi.»; «üçüncü defa Kırım hanı oldu (10 Safer 1104 / 21 Ekim 1692).»; «Kısa bir süre sonra da vefat etti (16 Şâban 1116 / 14 Aralık 1704).»"
  },
  {
    id: "kirim-kisi-sahin-giray", devlet: "kirim", tur: "yabanci-hukumdar", ad: "Şâhin Giray",
    f: "1745", t: "1787", donem: "1745–1787 (son Kırım hanı 1777–1782, 1783)",
    not: "Son Kırım hanı. Doğum: «1158’de (1745) Edirne’de doğdu.» (gün yok). 1777 Ocak içinde Prozorovski'nin yardımıyla Taman kabileleri ve Nogaylar onu han olarak tanıdı; ikinci kez 1783. Ölüm: 1201/1787, Rodos'ta tutulduğu yerde Ağustosun ikinci haftasında idam edildi (gün okunmadı).",
    ilginc: "TDV: Çariçe Voltaire'e yazdığı mektupta onu «çok zeki, kültürlü, yakışıklı ve sevimli bir Tatar genci» diye anmıştı. (Ek okumada 'hain miydi' tartışma kartı mevcut.)",
    kaynak: "AJAN OKUDU (WebFetch özeti; Mac teyidi bekliyor): TDV 'Şâhin Giray' https://islamansiklopedisi.org.tr/sahin-giray — «1158’de (1745) Edirne’de doğdu.»; «1777 Ocak ayı içinde Prozorovski’nin de yardımıyla Taman’daki kabileler ve Nogaylar onu resmen han olarak tanıdı.»; «Ağustosun ikinci haftasında mahpus tutulduğu yerde idam edildi.»"
  }
];
