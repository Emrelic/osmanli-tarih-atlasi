// ============================================================================
// KİŞİ KAYITLARI — HABEŞİSTAN EK (E3, 9 Aralık 2026; 6 taslak kart)
// ============================================================================
// Şema: data/kisiler.js (KISILER). KISILER'e eklenmez, siteye bağlanmadı.
// Mevcut kartlara (ahmed-gran, gelawdewos, menelik2) dokunulmaz.
// KAYNAK: yalnız TDV İslâm Ansiklopedisi «ETİYOPYA» maddesi (https://islamansiklopedisi.org.tr/etiyopya)
// WebFetch özetiyle okundu; araç alıntıyı ≤125 karakterle sınırladı, bu yüzden ayrıntı yalnız yıl düzeyindedir.
// Gün hiçbir kartta okunmadı -> yalnız yıl (uydurma yok). Doğum yılları okunmadı (f boş; Ezana/Lebna f = tahta çıkış).
// TDV «HABEŞİSTAN» maddesi yalnız «bk. ETİYOPYA» yönlendirmesidir. Lalibela, Sarsa Dengel, Kristóvão da Gama
// TDV'de bulunamadı -> yazılmadı; EI/Treccani/EAe açılmadı.
// Etiyopya takvimi/Jülyen farkı: tarih yalnız yıl olduğundan beyan edilecek gün yok.
// ============================================================================
window.KISI_HABESISTAN_EK = [
  {
    id: "habesistan-kisi-ezana", devlet: "aksum", tur: "yabanci-hukumdar", ad: "Ezana (Aksum Kralı)",
    f: "320", t: "", donem: "320'de tahta çıktı (TDV)",
    not: "Aksum kralı. TDV'ye göre 320'de tahta çıktığında putperestti; hıristiyanlığa geçişi ve Aksum'un ilk rahibinin rolü anlatılır. Ölüm yılı okunmadı. Atlas Aksum künyesinde Ezana c.303-c.350 görünür; TDV'nin 320 tarihi ayrıdır, çelişki çözülmedi, ikisi de beyan.",
    ilginc: "TDV, Etiyopya'da hıristiyanlığın Ezana'nın dönüşümüyle başladığını anlatır.",
    kaynak: "AJAN OKUDU (WebFetch özeti; Mac teyidi bekliyor): TDV 'ETİYOPYA' https://islamansiklopedisi.org.tr/etiyopya — «320’de tahta çıkan putperest Kral Ezana’yı hıristiyan yaptı ve kendisi de Aksum’un ilk rahibi oldu.» (cümlenin bir bölümü; öncesi okunmadı)"
  },
  {
    id: "habesistan-kisi-zara-yakub", devlet: "habesistan", tur: "yabanci-hukumdar", ad: "Zar'a Ya'kûb (Zara Yakub)",
    f: "1434", t: "1468", donem: "1434–1468 (saltanat)",
    not: "Habeş (Etiyopya) kralı. TDV saltanatını 1434-1468 verir ve Etiyopya Krallığı'nın en geniş topraklara onun zamanında sahip olduğunu söyler. Doğum/ölüm günü okunmadı.",
    ilginc: "Krallığın en geniş sınırları onun saltanatında (TDV).",
    kaynak: "AJAN OKUDU (WebFetch özeti; Mac teyidi bekliyor): TDV 'ETİYOPYA' https://islamansiklopedisi.org.tr/etiyopya — «Etiyopya Krallığı en geniş topraklara Zar’a Ya‘kūb (1434-1468) zamanında sahip olmuştur.»"
  },
  {
    id: "habesistan-kisi-lebna-dengel", devlet: "habesistan", tur: "yabanci-hukumdar", ad: "Lebna Dengel (II. David)",
    f: "1508", t: "1540", donem: "1508–1540 (saltanat)",
    not: "Habeş kralı (TDV: II. David, 1508-1540). Adal sultanlığının ilerleyişini durdurdu; sonra çok toprak kaybedince 1535'te Portekiz'den yardım istedi (özet; cümle okunmadı). Portekizliler 1541'de Masavva'ya kuvvet gönderdiğinde ölmüştü; yerine oğlu Galâwdêwos geçti (özet). Ölüm günü okunmadı; t = TDV saltanat sonu.",
    ilginc: "Portekiz yardımı onun ölümünden sonra, 1541'de geldi (TDV özeti).",
    kaynak: "AJAN OKUDU (WebFetch özeti; Mac teyidi bekliyor): TDV 'ETİYOPYA' https://islamansiklopedisi.org.tr/etiyopya — «Etiyopya Kralı Lebna Dengel (II. David, 1508-1540) tarafından durduruldu» (cümle parçası); «Lebna Dengel ölmüş» (1541 bağlamı, parça); «Portekizliler 1541’de kuvvetlerini Masavva‘a gönderdiklerinde» (parça); 1535 yardım isteği: özet, cümle okunmadı"
  },
  {
    id: "habesistan-kisi-tewodros2", devlet: "habesistan", tur: "yabanci-hukumdar", ad: "II. Tewodros",
    f: "", t: "1868", donem: "imparator 1855; ö. 1868",
    not: "Habeş imparatoru. TDV: kendini II. Tewodros adıyla bütün Etiyopya'nın imparatoru ilân etti (1855); iktidarı 1853'te ele geçirdi (özet). İngiliz kuvvetleri Magdala'ya ulaşınca 1868'de intihar etti (TDV). Gün okunmadı; atlas kronolojisinde Tewodros 1855-02-11 vardır, TDV yalnız yıl verdi, çelişki yok.",
    ilginc: "Magdala'da intihar etti (1868, TDV).",
    kaynak: "AJAN OKUDU (WebFetch özeti; Mac teyidi bekliyor): TDV 'ETİYOPYA' https://islamansiklopedisi.org.tr/etiyopya — «kendini II. Tewodros adıyla bütün Etiyopya’nın imparatoru ilân etti (1855).» (parça); «Tewodros intihar etti (1868).»"
  },
  {
    id: "habesistan-kisi-yohannes4", devlet: "habesistan", tur: "yabanci-hukumdar", ad: "IV. Yohannes",
    f: "1872", t: "1889", donem: "imparator 1872; ö. 1889",
    not: "Habeş imparatoru; Tigre beyiydi. TDV: askerî başarılarından dolayı 1872'de İngilizler'in de desteğiyle IV. Yohannes adıyla imparator ilân edildi; Mehdî'nin dervişleri tarafından Metemma'da öldürüldü (1889). Gün okunmadı.",
    ilginc: "Mehdî dervişleriyle Metemma'da öldü (TDV).",
    kaynak: "AJAN OKUDU (WebFetch özeti; Mac teyidi bekliyor): TDV 'ETİYOPYA' https://islamansiklopedisi.org.tr/etiyopya — «Tigre beyi askerî başarılarından dolayı 1872’de İngilizler’in de desteğiyle IV. Yohannes adıyla imparator ilân edildi.»; «Kral Yohannes Mehdî’nin dervişleri tarafından Metemma’da öldürülmüştür (1889).»"
  },
  {
    id: "habesistan-kisi-haile-selasiye", devlet: "habesistan", tur: "yabanci-hukumdar", ad: "Hâile Selâsiye (Ras Tafari)",
    f: "1930", t: "1975", donem: "tahtta 1930–1974; ö. 1975",
    not: "Habeş imparatoru. TDV: 1930'da imparatoriçe ölünce Ras Tafari Hâile Selâsiye adıyla tahta çıktı. İtalyan kuvvetleri Ekim 1935'te sınırı geçti; 1936'da ülkeyi terk etti, Mayıs 1941'de müttefik harekâtından sonra tahta döndü (özet). 1974 darbesiyle indirildi, ertesi yıl öldü (TDV). Gün okunmadı.",
    ilginc: "Tahttan indirildikten bir yıl sonra öldü (TDV).",
    kaynak: "AJAN OKUDU (WebFetch özeti; Mac teyidi bekliyor): TDV 'ETİYOPYA' https://islamansiklopedisi.org.tr/etiyopya — «1930’da imparatoriçe ölünce Ras Tafari Hâile Selâsiye adıyla tahta çıktı;» (parça); «Tahttan indirilen Hâile Selâsiye ertesi yıl öldü.»; «Ekim 1935’te İtalyan kuvvetleri sınırı geçerek...» (parça); 1936 kaçış/1941 dönüş: özet, cümle okunmadı"
  }
];
