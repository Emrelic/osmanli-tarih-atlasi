# FORUM-TEYIT 19.12.2026 — forum taramasından çıkan aday konuların akademik teyidi

Kural: forum/Vikipedi/blog/köşe yazısı sayfası TEYİT sayılmaz (CLAUDE.md "TEYİTSİZ KAYNAKTAN VERİ ALINMAZ"). Madde YAZILMADI.
Yöntem: 2 Sonnet ajan, soru başına 3-4 arama; AÇILDI = sayfa okundu, ARAMA = yalnız özet (teyit sayılmaz).
**GENEL SONUÇ: 20 sorunun hiçbirinde çift teyit yok; TEYİTLİ 0.** Engel: TDV İslâm Ansiklopedisi bütün sayfalarda 403 (WebFetch), Iranica 403, De Gruyter 405, Wisconsin zaman aşımı; DergiPark/Belleten PDF'leri yerelde var ama metin çıkarma aracı (pdftotext/pypdf) yok. Bu bir "bulunamadı" değil **"okunamadı"**dır: tarayıcılı oturum (Claude in Chrome / Emre'nin oturumu) ya da PDF aracı gerekir.
Yerel PDF'ler (okunmamış): `~/.claude/projects/-Users-emregokmen-Documents-GitHub-osmanli-tarih-atlasi--claude-worktrees-pensive-ellis-be6601/1111204a-83e9-4ee4-b395-f627c37884c1/tool-results/webfetch-*.pdf` (6 dosya; Köymen/Belleten 2241 dahil).

| # | Konu | Önerilen gün | Teyit eden kaynak (dil, yazar, yıl, sayfa/URL, durum) | Çift teyit | Sonuç |
|---|---|---|---|---|---|
| 1 | Nika başlangıç/bitiş | 13 Ocak 532 başlangıç; 18 Ocak katliam (Jülyen) | Encyclopaedia Romana (penelope.uchicago.edu, Malalas XVIII.474'e atıf) 13 Ocak — ARAMA; Procopius çevirisi (Fordham) AÇILDI: günü vermiyor ("1 Ocak" editör eki), 30.000+ ölü; Greatrex JHS 117 (1997) 60-86 özet ARAMA; 18 Ocak yalnız popüler | Hayır | TEYİTSİZ |
| 2 | Baudouin seçimi/taç | 9 / 16 Mayıs 1204 (Jülyen) | yalnız Vikipedi türevi ipucu; Wolff (Wisconsin) bölümü OKUNAMADI (zaman aşımı) | Hayır | TEYİTSİZ (kronolojide taç 16 Mayıs m-006427 zaten var, o da teyit bekler) |
| 3 | Laskaris'in İznik'te taç günü | 20 Mart / 6 Nisan 1208 ya da 1207 | OrthodoxWiki 20 Mart, Vikipedi 6 Nisan, fhw.gr Paskalya 1207 — hiçbiri akademik | Hayır | ÇELİŞKİLİ (akademik teyit yok) |
| 4 | Odoaker'in öldürülmesi | 15 Mart 493 (ipucu) | Anonymus Valesianus (penelope) AÇILDI: kesin gün yok, girişten "birkaç gün sonra"; Marcellinus Comes OKUNAMADI | Hayır | TEYİTSİZ |
| 5 | II. Hüsrev devrilme/ölüm | devrilme 25 Şub 628; ölüm 23 mü 28 Şub mi | yalnız Vikipedi türevleri/blog; Iranica OKUNAMADI (403) | Hayır | ÇELİŞKİLİ (akademik teyit yok) |
| 6 | III. Yezdgerd'in ölümü | 651, Merv; ay yok | Anabasis (journals.ur.edu.pl) özeti — ARAMA; Iranica OKUNAMADI | Hayır | Yıl/yer ARAMA düzeyinde tutarlı; ay TEYİTSİZ |
| 7 | Kuruş'un ölümü | Ağustos 530 MÖ (Babil belgeleri) / 4 Aralık 530 (yalnız Vikipedi) | Cambridge Ancient Persia özeti — ARAMA; Iranica OKUNAMADI | Hayır | ÇELİŞKİLİ (gün teyidi yok) |
| 8 | Nadir Muğan kurultayı/taç | kurultay Ocak 1736; taç 8 Mart 1736 (Gregoryen) | Türk makale özetleri (DergiPark 3551357, 1743907, 1361096) ARAMA, açılmadı | Hayır | TEYİTSİZ (ipucu tutarlı; kronolojide 1736-03-08 zaten var) |
| 9 | Babil'in alınışı | 12 Ekim 539 MÖ (Sippar/Babil girişi 14/16 Tişrit) ve 29 Ekim (3 Arahsamna, Kuruş) | livius.org AÇILDI (ikincil derleme; Nabonid Kroniği metni 404) | Hayır | TEYİTSİZ (ikincil); kronolojide -0538-10-12 var |
| 10 | Nadir Şah'ın ölümü | 19 mu 20 Haz 1747 (10 Cumâdâ II 1160) | akademik kaynak yalnız ARAMA; Iranica OKUNAMADI | Hayır | ÇELİŞKİLİ (kronolojide iki kayıt var) |
| 11 | Hippo antlaşması günü | 30 Oca / 11 Şub 435 | yalnız Vikipedi türevleri; Prosper/Merrills-Miles bulunamadı | Hayır | ÇELİŞKİLİ/TEYİTSİZ |
| 12 | IV. Haçlı girişi | 12/13 Nisan 1204 | popüler/Vikipedi; Queller-Madden, Villehardouin açılmadı | Hayır | TEYİTSİZ (kronolojide 1204-04-13) |
| 13 | Pelekanon günü | 10-11 Haz 1329 (Jülyen) | Hakan Erdem gazete köşesi (akademik değil); Kyriakidis BZ 2010 özet, PDF OKUNAMADI; Vikipedi 10/15 Haz | Hayır | TEYİTSİZ |
| 14 | Osman Gazi doğum yılı | c. 1257 (dolaylı hesap) | KÜRE Ansiklopedi "Osman I" (tr, TDV-KÜRE; kureansiklopedi.com/en/detay/osman-i) AÇILDI: ölüm yaşı 69 hicrî → "1257 olmalı"; kesin yıl yok. KÜRE TDV İslâm Ansiklopedisi'nin kendisi değildir | Hayır | TEYİTSİZ (kesin yıl yok → kronoloji maddesi için uygun değil) |
| 15 | Babıâli yürüyüşü | 30 Eylül 1895 | Ermeni Etüdleri/EAC (journals.openedition.org/eac/2789) AÇILDI; ölü sayısı yok | Hayır | Gün tek kaynakla KISMEN; ölü sayısı TEYİTSİZ |
| 16 | Sason | **26 Ağu–10 Eyl 1894** (1895-96 çerçevesi yanlış) | aynı EAC makalesi AÇILDI; ölü tahminleri 900–4.000+ | Hayır | ÇELİŞKİLİ (ölü sayısı); tarih tek kaynak |
| 17 | Trabzon, Erzurum, Zeytun, Van 1895-96 | gün yok | akademik kaynak AÇILAMADI (Kieser, Deringil, Akçam, Dadrian, Georgeon bu turda erişilemedi) | - | TEYİTSİZ / OKUNAMADI |
| 18 | Urfa katliamı | 28/29 Ara 1895; ölü ~1.200–3.000 | YÖK tez özeti (acikbilim.yok.gov.tr/handle/20.500.12812/93715) ARAMA: 29 Aralık | Hayır | ÇELİŞKİLİ/TEYİTSİZ |
| 19 | Malazgirt antlaşması/fidye; Kıpçak-Peçenek taraf değişimi | tutar ve şartlar bulunamadı | Daily Sabah/worldhistory (sayılmaz); DergiPark article-file/172858 PDF OKUNAMADI; Attaleiates/Skylitzes/İbnü'l-Esir açılmadı | Hayır | TEYİTSİZ |
| 20 | Anadolu Selçuklu kuruluşu | 1075 (İznik, Azimî) / 1077 (özerklik) tartışmalı; 1078 bulgusu yok | Köymen, Belleten (belleten.gov.tr/eng/abstarct/2241/tur) özet ARAMA, PDF OKUNAMADI | Hayır | TEYİTSİZ |
| 21 | Vak'a-i Hayriye günü | ayaklanma 13 Haz akşamı; ocağın ilgası 17 Haz 1826; 15/16 Haz bilgisi yalnız özet | KÜRE "Vak'a-i Hayriyye" (kureansiklopedi.com/tr/detay/vaka-i-hayriyye) AÇILDI: 13 Haz ayaklanma, 17 Haz ilga; Beydilli TDV maddesi OKUNAMADI | Hayır | ÇELİŞKİLİ (kronolojide 1826-06-15 var; KÜRE 13/17 diyor → hakem şart) |
| 22 | Kanuni ölümü/gizleme | 6/7 Eyl 1566; gizleme 42/48 gün; İstanbul'a varış 29 Eyl? | haber/gazete yazıları (sayılmaz); TDV Sigetvar özeti ARAMA | Hayır | ÇELİŞKİLİ; gün teyidi yok |

## Özet
22 soru (20 forum-aday + 2 ek): TEYİTLİ 0 · ÇELİŞKİLİ 9 (3, 5, 7, 10, 11, 16, 18, 21, 22) · TEYİTSİZ/OKUNAMADI 13. Tek somut bulgu: **Sason 1894'tür, 1895-96 çerçevesi hatalı**; Babıâli 30 Eyl 1895 tek kaynakla; Vak'a-i Hayriye KÜRE'ye göre 13/17 Haz (kronoloji 15 Haz → kontrol).
## Öneri (karar koordinatörün)
Teyit için ajan token'ı boşa gidiyor: erişim engeli kaynak değil araç. Çözüm: ① TDV/Iranica'yı Claude in Chrome ile Emre'nin tarayıcısında açmak, ② yerel PDF'ler için pdftotext kurmak (`brew install poppler`; Emre onayı gerekir), sonra aynı 22 soru ucuz tekrarlanır.
