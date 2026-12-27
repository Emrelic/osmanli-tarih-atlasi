// TARİHLİ YER ADI (post-it #486, 27 Aralık 2026) — haritadaki şehir ETİKETİ o günün adını yazar.
// Yerleşimin `ad:` alanı DEĞİŞMEZ: o ad kronolojide, künyede ve araçlarda anahtardır.
// Biçim: "yerleşimin ad: alanı": [[günden itibaren, etiket], …] · gün sırasıyla.
//   etiket "" ise yer o günden sonra haritada işaretlenmez (terk edilmiş yerleşim; toprağı kalır).
// Okuyan: js/app.js yerAdiTarihte(). Yeni satır akademik ya da resmî kaynakla yazılır.
window.YER_AD_DONEM = {
  // Teslim 1664: NPS, "The Rise and Fall of New Netherland" (nps.gov/mava) — yalnız yıl. Gün atlasın sahiplik
  // gününden; NYC Municipal Archives "New Amsterdam records" 8 Eylül 1664 der (arama özeti; sayfa 403, okunmadı).
  "New Amsterdam (New York)": [["1664-09-08", "New York"]],
  // Forbes'un Pitt'e mektubu, 27 Kasım 1758, "Pittsburgh" (Heinz History Center / Fort Pitt Museum,
  // heinzhistorycenter.org/blog/fort-pitt-museum-happy-thanksgiving-happy-birthday-pittsburgh)
  "Fort Duquesne (Pittsburgh)": [["1758-11-27", "Pittsburgh"]],
  // Canada.ca, "History of Parliament Hill": 1 Ocak 1855'te şehir oldu ve Ottawa adını aldı.
  "Bytown (Ottawa)": [["1855-01-01", "Ottawa"]],
  // City of Toronto (toronto.ca): York kasabası 6 Mart 1834'te City of Toronto oldu.
  "York (Toronto)": [["1834-03-06", "Toronto"]],
  // Kesin ad günü yok: ad 1847 dolaylarında yaygınlaştı (Alaska DNR, Castle Hill Archaeological Project).
  // Etiket ABD'ye devir gününde değişir — BEYANLI YAKLAŞIKLIK.
  "Novoarkhangelsk (Sitka)": [["1867-10-18", "Sitka"]],
  // Powhatan 1609'da Werowocomoco'dan ayrıldı (NPS Ulusal Tarihî Yerler dosyası 036-5049,
  // powhatan.wm.edu) — yalnız yıl biliniyor.
  "Werowocomoco (Powhatan Konfederasyonu Başkenti)": [["1609-01-01", ""]]
};
