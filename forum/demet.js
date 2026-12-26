/* FORUM DEMETİ — ELLE YAZILAN. Aynı olayı farklı ülkelerin gözünden anlatan kronoloji maddeleri
   forumda TEK ana başlıkta toplanır: { ana kimlik: [öteki kimlikler] }.
   Okuyanlar: js/forum_kopru.js (atlas), forum/forum.js, arac/forum_dizin.js (sınar).
   Aday listesi: node arac/forum_dizin.js --oner
   KURAL: bir kimlik yalnız bir demette bulunur; ana kimlik başka demetin üyesi olamaz.
   Ana kimlik, atlasın ana (Osmanlı) listesindeki maddedir: "Haritada göster" doğrudan onu açar.
   Bir başlık açıldıktan sonra ANA kimlik değiştirilmez (konular ona bağlıdır). */
window.FORUM_DEMET = {
  // İstanbul'un Fethi, 29 Mayıs 1453 (Kadıköy m-009728 ayrı olaydır, demete girmez)
  "m-009724": ["m-009725", "m-009726", "m-009729", "m-009730", "m-009731", "m-009732", "m-009733"],
  // Mohaç, 29 Ağustos 1526
  "m-010813": ["m-010814", "m-010815", "m-010816"],
  // II. Viyana Kuşatması / Kahlenberg, 12 Eylül 1683
  "m-012828": ["m-012829", "m-012830", "m-012831", "m-012832"],
  // Lozan Antlaşması, 24 Temmuz 1923
  "m-017740": ["m-017741", "m-017742", "m-017743", "m-017744", "m-017745", "m-017746", "m-017747", "m-017748"]
};
window.forumAnaKimlik = function (kimlik) {
  var d = window.FORUM_DEMET;
  for (var ana in d) if (d[ana].indexOf(kimlik) >= 0) return ana;
  return kimlik;
};
