// -*- coding: utf-8 -*-
// SEFERLER_DENIZ_1223 — DENIZ-SEFER-1223 oturumu, 24 Aralık 2026. Deniz seferi okları (kaynaklı).
// AD ALANI: data/seferler_deniz_1223.js → window.SEFERLER_DENIZ_1223 (js/app.js seferKayitlariniTopla deseni).
// KURAL: uç noktalar kaynakta adı geçen yerlerdir (koordinat atlasın yerleşim kaydından); aradaki
// "geçiş" noktaları kara üstünden kesmemek için kullanılan deniz hattıdır, durak iddiası DEĞİLDİR
// (aynı gerekçe: data/savaslar.js Kıbrıs harekâtı kaydı notu).
// Preveze 1538, Kıbrıs 1570 ve Rodos 1522 okları data/savaslar.js'te ZATEN VAR (kaynaklı); burada tekrarlanmadı.
window.SEFERLER_DENIZ_1223 = [
{ ad:"İnebahtı seferi (1571) — Osmanlı donanmasının Magosa'dan İnebahtı'ya yolu", tur:"deniz", sonuc:"yenilgi",
  f:"1571-04-26", t:"1571-10-07",
  yol:[[33.94,35.125],[33.685,34.825],[33.145,34.585],[32.815,34.495],[31.0,34.85],[29.5,35.2],[28.1,35.55],[28.227,36.443],
       [25.13,35.55],[23.335,35.975],[22.5,36.1],[21.0,37.0],[20.1,37.6],[20.15,38.1],[20.575,38.227],[21.83,38.39]],
  kaynak:"Kâtib Çelebi, Tuhfetü'l-Kibâr fî Esfâri'l-Bihâr, hzr. İdris Bostan, TÜBA Türk-İslâm Bilim Kültür Mirası 21, s.170-173: Pertev Paşa Magosa önü (26 Nisan-5 Mayıs 1571) → Rodos → Girid → Kefalonya → Körfez → İnebahtı limanı. Savaş günü 7 Ekim 1571: Korpás, Tarih Dergisi 76 (2022/1) 63-94 ve Ágoston, aynı sayı s.1-19 (güzergâh yaz boyu Girit ve Adriyatik yağması).",
  kesinlik:"Uçlar (Magosa, Rodos, Girid, Kefalonya, İnebahtı) kaynakta adlı; 'Girid' tek bir liman değil ada olarak geçer — Girit açığındaki, Matapan ve Zakintos batısındaki noktalar yalnız kara üstünden kesmeyen deniz hattıdır, durak iddiası değil. Kefalonya'dan sonra Sopot/Ülgün/Bar (Venedik kaleleri) geçer; ok onları çizmez. 1571'de İstanbul/Gelibolu çıkışı kaynakta YOK; ok Kıbrıs'tan başlar. Magosa önü 26 Nisan-5 Mayıs aralığı: f yalnız ilk gün." },
{ ad:"Hadım Süleyman Paşa'nın Hint seferi (1538) — Süveyş'ten Aden ve Diu'ya", tur:"deniz", sonuc:"yenilgi",
  f:"1538-06-18", t:"1538-08-03",
  yol:[[32.55,29.97],[32.9,29.4],[33.6,27.9],[35.5,24.0],[38.5,20.0],[41.0,16.0],[43.2,12.7],[45.03,12.79],[55.0,15.5],[71.0,20.71]],
  kaynak:"Kâtib Çelebi, Tuhfetü'l-Kibâr fî Esfâri'l-Bihâr, hzr. İdris Bostan, TÜBA Türk-İslâm Bilim Kültür Mirası 21, s.136-137: Süveyş iskelesi (çıkış 18-28 Haziran 1538) → Aden (3 Ağustos 1538) → Diu (Bender-i Dîv; yaklaşık bir ay kuşatma) → Şihr → Aden → Zebîd → Cidde (13 Mart 1539) → Süveyş.",
  kesinlik:"Uçlar kaynakta adlı (Süveyş, Aden, Diu). f çıkış aralığının ilk günü (18 Haziran); t kaynağın tek tutarlı günü olan Aden (3 Ağustos) — Diu varış günü kaynakta tutarsız (28 Temmuz Aden'den önce yazılmış), bu yüzden t Diu'ya varışı değil Aden'i gösterir. Kızıldeniz ve Arap Denizi'ndeki ara noktalar kara üstünden kesmeyen deniz hattıdır, durak iddiası değil. Dönüş bacağı (Şihr, Zebîd, Cidde, Süveyş) çizilmedi. Tek kaynak; kronolojideki Diu günü (4 Eylül) bu kaynakla doğrulanamadı." }
];
