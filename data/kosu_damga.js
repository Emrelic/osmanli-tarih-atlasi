// 🏷️ KOŞU DAMGASI — yayındaki haritayı HANGİ koşunun ürettiği.
//
// 🔴 NİÇİN VAR (Emre, 5 Ekim 2026): *"bundan sonra koşu damgasını siteye uygula,
//    koşu 19 koşu 20 şeklinde butonlar bölümünde yayın numarasının yanında
//    görelim."* Ve bu bir süs değil, ÖLÇÜLMÜŞ BİR KUSURUN ÇARESİ:
//
//    `uret_petek.py:1175` yıllardır *"Bu koşunun damgasına yazılır"* diyordu —
//    ama ÖYLE BİR DAMGA YOKTU. Sonuç: 4 Ekim'de `MOTOR_YURUYUS` bayrağı KAPALI
//    koşan r11195 yayına indi, Bulgaristan sınırı Tuna'yı geçti, ve bunu
//    Emre GÖZLE fark etti. Hiçbir kapı yakalamadı, çünkü bir koşunun hangi
//    bayraklarla koştuğu SONRADAN ÖLÇÜLEMİYORDU — yalnız koşu logundan ve
//    commit mesajından çıkarılabiliyordu, ikisi de yayına inmiyor.
//    ⇒ Damga, "hangi prensiple çizildi" sorusunu MAKİNEYE SORULABİLİR yapar.
//
// ⚠️ BU DOSYA ŞU AN ELLE YAZILDI ve bu BİR İSTİSNADIR — beyan ediyorum:
//    bundan sonra `arac/uret_petek.py` koşu sonunda kendisi yazacak (yaması
//    tam inşa kuyruğunda, motor tuzuna girdiği için `§9.1 ②` gereği tek
//    seferde girecek). Aşağıdaki değerler UYDURULMADI; hepsi
//    `git show 3a34f8b0` commit gövdesinden ve `0a23dce7`den BİREBİR okundu:
//      "uret_petek: MOTOR_YURUYUS=1 · MOTOR_COL_UFUK_SAAT=56 · MOTOR_UFUK_BANT=40,56,80"
//      "KOSU 19 CIKTISI (UMIT) — temel 52222fa3 · 1 sa 53 dk 52 sn"
//    Ölçemediğim alan `null` bırakıldı, tahminle doldurulmadı.
//
// 📌 `yuruyus:true` ile `false` iki AYRI SAHİPLİK PRENSİBİdir, aynı şeyin
//    ayarı değil:
//      true   sahiplik = en ucuz YÜRÜYÜŞ (sürtünme · nehir geçişi · eğim)
//             + `yuruyus_saat` BÜTÇESİ; bütçenin ötesi SAHİPSİZ kalır
//      false  sahiplik = Voronoi (düz çizgi en yakın) + A1 200 km tavanı;
//             nehrin bir bedeli YOKTUR, karşı yaka "en yakın" diye alınır
//    Bu yüzden damgada `yuruyus` alanı EN ÖNEMLİ alandır.

window.KOSU_DAMGA = {
  // KOŞU 1216 (MacAir): ~/atlas-kosu-1216.noindex/{zaman,bayraklar,taban}.txt; bayraklar 1210 ile aynı.
  // KOŞU 25 ELLE yazıldı (HAVVA, 15 Ekim 2026). KOŞU 22-24 çıktıları da yayına indi ama bu dosya
  // GÜNCELLENMEDİ (Emre sitede "KOŞU 21" gördü, 15 Ekim). Değerler atlas-kosu25/kosu25-20261015-002715
  // -bayraklar.log ve aynı koşunun logundan birebir okundu. Çıktı commit'i: e2ca9be62 (yayın r12414).
  // KOŞU 1210 ELLE yazıldı (MacAir, 10 Aralık 2026). Değerler ~/atlas-kosu-1210.noindex/zaman.txt,
  // bayraklar.txt ve taban.txt dosyalarından birebir okundu. Sıra numarası VERİLMEDİ: Mac koşuları
  // (kosu-1203, kosu-1208, kosu-1210) numaralı diziye bağlanmadı; "1210" koşu kimliğinin gün kısmıdır.
  // KOŞU 1218 ELLE yazıldı (MacAir, 18 Aralık 2026): ~/atlas-kosu-1218.noindex/{zaman,bayraklar,taban}.txt'ten;
  // bayraklar 1216 ile aynı. İlk deneme 00:30 (kosu-1218-003000) eğim DEM'i bağı eksik diye 1 sn'de düştü, sayılmaz.
  // KOŞU 1220 ELLE yazıldı (MacAir, 21 Aralık 2026): ~/atlas-kosu-1221.noindex/{zaman,bayraklar,taban}.txt'ten;
  // bayraklar 1218 ile aynı (yalnız dizin yolları farklı). Koşu 20.12 20:53'te başladı (zaman.txt), önbellek 1218'den klonlandı (tuz değişmedi).
  // KOŞU 1222 ELLE yazıldı (MacAir, 23 Aralık 2026): ~/atlas-kosu-1222.noindex/{zaman,bayraklar,taban}.txt'ten;
  // bayraklar 1220 ile aynı (MO_SINIR/TARIH_BASI_MERKEZ eklenmedi — BORC-DEFTERI). Koşu 22.12 16:53'te başladı, önbellek 1221'den taşındı (tuz değişmedi).
  // KOŞU 1224 ELLE yazıldı (MacAir, 24 Aralık 2026): ~/atlas-kosu-1224.noindex/{zaman,bayraklar,taban}.txt'ten; bayraklar 1222 ile aynı.
  // renkler.py tuzu değişti (+3 devlet rengi) ⇒ BOŞ önbellekle TAM İNŞA; koşu 24.12 02:49'da başladı.
  // Ⓑ DOLGU 26 Aralık 2026'da YENİDEN ÜRETİLDİ (MacAir): koşu 1224 anlık görüntüsünden, MOTOR_DOLGU_DAYAMA=1
  // (hatta dayama, arac/dolgu.py 921d491e6); gövde DEĞİŞMEDİ. 162.492 kayıt (hat-dayama 5.357), 6,1 saat, tek işçi.
  // O güne dek yayındaki dolgu koşu 1216'dan kalmaydı (DOLGU_IZI.kesit 4771). Ölçüm: denetim/MOTOR-KOK-NEDEN-1225.md.
  // KOŞU 1226 ELLE yazıldı (MacAir, 27 Aralık 2026): ~/atlas-kosu-1226.noindex/{zaman,bayraklar,taban}.txt'ten;
  // bayraklar 1224 ile aynı + MOTOR_DEVIR_ETIKET=1 (#376) + MOTOR_DOLGU_DAYAMA=1 (dolgu içinde, hat-dayama). Tuz 1af25fae6dac, boş önbellek ⇒ TAM İNŞA.
  // Koşu tabanı a11b32b50 = origin/main 693126fc9 + DEVIR-ETIKET yaması; Ⓑ dolgu DUVAR aşan 0.
  // KOŞU 1228 ELLE yazıldı (MacAir, 29 Aralık 2026): ~/atlas-kosu-1228.noindex/{zaman,bayraklar,taban}.txt'ten;
  // bayraklar 1226 ile aynı (yalnız dizin yolları farklı), tuz değişmedi (1af25fae6dac). Ⓑ dolgu DUVAR aşan 0.
  // KOŞU 1231 ELLE yazıldı (MacAir, 02.01.2027): ~/atlas-kosu-1231b.noindex/{zaman,bayraklar,taban}.txt'ten; 1228'e EK bayraklar:
  // MOTOR_MERKEZ_AYNI_SAHIP=1 · MOTOR_BIT_DEVIR=1 · MOTOR_DOLGU_KBK=0 · MOTOR_KIRINTI=0 · MOTOR_DOLGU_YAY=8.
  no: "1231",                    // koşu kimliği kosu-1231-190949 (dizin 1231b) — arayüzde "KOŞU 1231"
  tarih: "2027-01-02",             // koşunun bittiği gün
  makine: "MACAIR",                // koşuyu KOŞTURAN makine
  commit: "882b728a10",            // koşu ağacı = birlesik14-3112 882b728a10
  temel: "882b728a10",             // koşunun girdi temeli
  sure: "33 sa 5 dk",             // motor 31.12 19:09→01.01 12:40 (çıkış 0) + Ⓑ dolgu →02.01 04:15 (çıkış 0)
  bayraklar: {
    yuruyus: true,                 // MOTOR_YURUYUS=1
    yuruyus_saat: 40,              // MOTOR_YURUYUS_SAAT=40
    yuruyus_16: null,              // koşu ortamında YOKTU
    col_ufuk_saat: 0,              // MOTOR_COL_UFUK_SAAT=0
    ufuk_bant: [40],               // MOTOR_UFUK_BANT=40 (tek bant, 5 gün)
    devam: true,                   // MOTOR_DEVAM=1
    surec_isci: 1,                 // MOTOR_SUREC_ISCI=1
    yaka_kilidi: true,             // MOTOR_YAKA_KILIDI=1
    kistak_kopru: true,            // MOTOR_KISTAK_KOPRU=1
    komsu_kur_bol: true,           // MOTOR_KOMSU_KUR_BOL=1
    kur_devir: true,               // MOTOR_KUR_DEVIR=1
    kusatma_bilesen: true,         // MOTOR_KUSATMA_BILESEN=1
    tohum_yaka: true,              // MOTOR_TOHUM_YAKA=1
    b_dolgu: true,                 // MOTOR_B_DOLGU=1 · MOTOR_DOLGU_UFUK_GUN=10 · MOTOR_DOLGU_KAPALI=1
    sinir_kisit: true,             // MOTOR_SINIR_KISIT=1
    puan_kapali: true,             // MOTOR_PUAN_KAPALI=1 · MOTOR_MO_PUAN_KAPISI=0 · MOTOR_MO_YURUYUS_GUN=5
    enklav_kirp_km: 10,            // MOTOR_ENKLAV_KIRP_KM=10
    devir_etiket: true,            // MOTOR_DEVIR_ETIKET=1 (KOŞU 1226'dan itibaren)
    dolgu_dayama: true,            // MOTOR_DOLGU_DAYAMA=1
    merkez_ayni_sahip: true,       // MOTOR_MERKEZ_AYNI_SAHIP=1 (KOŞU 1231'den itibaren)
    bit_devir: true,               // MOTOR_BIT_DEVIR=1
    dolgu_kbk: 0,                  // MOTOR_DOLGU_KBK=0
    kirinti: 0,                    // MOTOR_KIRINTI=0
    dolgu_yay: 8                   // MOTOR_DOLGU_YAY=8
  },
  // Koşu günlüğü: SINIR-KISIT hata 0 · Ⓑ dolgu çakışma 0 · sessiz yutma 0 · yalıtılan hata 0.
  denetim: "denetim/DEGISMEZ-0086-kor-defter.json"
};
