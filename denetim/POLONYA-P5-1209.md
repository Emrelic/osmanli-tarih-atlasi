# POLONYA P5 — ek okuma (9 Aralık 2026)

Dal `polonya-P5-1209` (taban `origin/polonya-kronoloji-1209b`). Dosya `data/ekokuma_lehistan_ek5.js` (`window.EKOKUMA_LEHISTAN_EK5`, node+vm ile yüklendi: 6 kart). Hiçbir kart yayın adayı değil: hepsi `teyit:"teyitsiz"` (WebFetch özeti; ham metin değil). Engel aşma yok, 403 yok. Denetle/paketle/koşu/push_kapisi koşturulmadı; yükleyiciye eklenmedi.

## Kartlar (6: tartışma 4, kimdir 1, magazin 1)

| tür | başlık | kaynak URL (açıldı) | durum |
|---|---|---|---|
| tartisma | Litvanya Büyük Dukalığı: Litvan mı, Rus-Slav devleti mi | encyclopediaofukraine.com (Lithuanian-Ruthenian state, Lithuania, Gediminas) · treccani.it il-granducato-di-lituania, granduca-di-lituania-gedimino | teyitsiz; Litvan akademik bakışı OKUNMADI |
| kimdir | Vytautas | treccani.it vytautas-granduca-di-lituania, vitoldo_(Enciclopedia-Italiana) | teyitsiz |
| tartisma | Hmelnitski 1648: Kırım ittifakı mı Osmanlı himayesi mi; Tatar sayısı | CIUS ZhovtiVodyBattleof, Cossack6PolishWar · TDV hatman, islam-giray-iii | teyitsiz; 4.000 ↔ 40.000 çelişkisi açık |
| tartisma | Grunwald/Tannenberg/Žalgiris | treccani.it teutonici_(Federiciana), ordine-teutonico, vitoldo, vytautas | teyitsiz; Alman/Leh kendi kaynağı OKUNMADI |
| tartisma | Liberum veto / Altın Özgürlük | treccani.it liberum-veto, il-seicento-la-polonia, l-europa-centro-orientale..., stanislaw-konarski | teyitsiz; savunucu bakış OKUNMADI |
| magazin | Sobieski'nin 13 Eylül 1683 mektubu (eşe) | wilanow-palac.pl letter-of-jan-iii-sobieski... , battle-of-vienna | teyitsiz; Lehçe özgün okunmadı |

## Yazılmayanlar
- **Gediminas kimdir:** kronolojide Gediminas maddesi yok (olay[] bağı kurulamaz); Litvanya kartına gömüldü.
- **Lublin 1569 ayrı kart:** tabanda Lublin 1569 kartı var; yalnız Litvanya kartında anıldı.
- **Töton Şövalyeleri/Kraliyet Prusyası** ayrı kart: yalnız Treccani'de Tarikat-merkezli iki cümle okundu; Grunwald kartında.
- **Encyklopedia PWN / iPSB:** açılmadı (önceki dalın notu: bot koruması/sertifika); denenmedi bu turda.

## Mükerrer atlananlar
- Henri de Valois 1574 kaçışı: `devlehistan-henri-valois-kacis` (dal ekokuma-lehistan-1125).
- Hotin 1621 / Genç Osman: `devlehistan-hotin-1621-kim-kazandi`.
- Tabandaki 33 Polonya-ilişkili kartta Lublin 1569, Hotin 1621, `tartisma-lehistan-paylasimlari-*` var; liberum veto/Kosak/Litvanya/Grunwald kartı yoktu.

## Mac teyit URL'leri (ham metinden alıntı doğrulanacak)
- https://www.encyclopediaofukraine.com/display.asp?linkpath=pages\Z\H\ZhovtiVodyBattleof.htm
- https://www.encyclopediaofukraine.com/display.asp?linkpath=pages\C\O\Cossack6PolishWar.htm
- https://www.encyclopediaofukraine.com/display.asp?linkpath=pages\L\I\Lithuanian6Ruthenianstate.htm · ...\L\I\Lithuania.htm · ...\G\E\Gediminas.htm
- https://islamansiklopedisi.org.tr/hatman · https://islamansiklopedisi.org.tr/islam-giray-iii
- https://www.treccani.it/enciclopedia/liberum-veto/ · .../il-seicento-la-polonia_(Storia-della-civilt%C3%A0-europea-a-cura-di-Umberto-Eco)/ · .../l-europa-centro-orientale-dalla-guerra-del-nord-alla-fine-della-polonia_(Storia-della-civilt%C3%A0-europea-a-cura-di-Umberto-Eco)/ · .../stanislaw-konarski/
- https://www.treccani.it/enciclopedia/teutonici_(Federiciana)/ · .../ordine-teutonico_(Enciclopedia-Italiana)/ · .../vitoldo_(Enciclopedia-Italiana)/ · .../vytautas-granduca-di-lituania/ · .../il-granducato-di-lituania_(...)/ · .../granduca-di-lituania-gedimino/
- https://wilanow-palac.pl/en/knowledge/letter-of-jan-iii-sobieski-to-maria-kazimiera-13-ix-1683 · https://wilanow-palac.pl/en/knowledge/battle-of-vienna

## Borçlar / çelişki adayı
- ÇELİŞKİ adayı: Sarı Sular'da Tatar sayısı 4.000 (CIUS Zhovti Vody) ↔ 40.000 (CIUS Cossack-Polish War); Osmanlı himayesi 1650 (TDV Hatman) ↔ "1648 sonrası vasal" (TDV Vasal, yalnız arama özeti, açılmadı).
- BORÇ: Litvan, Alman ve Leh ulusal tarihyazımının kendi hakemli kaynakları okunmadı (üç tartışma kartında karşı ucu eksik).
- BORÇ: kartların olay[] bağı `js/app.js ekKartBagliMi` ile sınanmadı (dizgiler kronoloji b alanlarıyla elle eşlendi).
